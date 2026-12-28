// Tá de Sacas — portal oficial na Cloudflare Pages (modo avançado).
// Serve o hub (lido do GitHub), a API de saves/ranking e o download direto dos instaladores Windows.
// O código secreto (64 hex) nunca é gravado: guardamos apenas o SHA-256 dele.
// Revisão de segurança 0.88: cabeçalhos de segurança, limite de requisições por IP, validação mais rígida do ranking,
// checagem de tamanho antes de ler o corpo e download servido pelo próprio domínio.
const MAX = 1_500_000;
const REPO = 'Paulohmf1/sacasfoot';
const WRITES_PER_MIN = 20;
const SEC = {
  'x-content-type-options': 'nosniff',
  'referrer-policy': 'strict-origin-when-cross-origin',
  'permissions-policy': 'camera=(), microphone=(), geolocation=(), payment=()',
  'strict-transport-security': 'max-age=31536000; includeSubDomains',
  'cross-origin-opener-policy': 'same-origin-allow-popups'
};
// O jogo usa handlers inline e new Function: script-src precisa de 'unsafe-inline' e 'unsafe-eval'.
// O ganho aqui é bloquear plugins, <base> injetado, envio de formulários para fora e o site dentro de iframe de terceiros.
const CSP = "default-src 'self' https: data: blob:; connect-src 'self' https: data: blob: wss://tadesacas-salas.nossavi.workers.dev; script-src 'self' 'unsafe-inline' 'unsafe-eval' https://accounts.google.com/gsi/client; style-src 'self' 'unsafe-inline' https:; img-src * data: blob:; media-src * data: blob:; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'self' https://claude.ai https://*.claude.ai";
const withSec = (h = {}) => ({ ...SEC, ...h });
const json = (v, s = 200) => new Response(JSON.stringify(v), { status: s, headers: withSec({ 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' }) });
const fail = (m, s = 400) => json({ error: m }, s);
class HttpError extends Error { constructor(m, s) { super(m); this.status = s; } }
async function idOf(req) {
  const k = (req.headers.get('authorization') || '').replace(/^Bearer\s+/i, '').trim().toLowerCase();
  if (!/^[0-9a-f]{64}$/.test(k)) return null;
  const h = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('sacas:' + k));
  return [...new Uint8Array(h)].map(b => b.toString(16).padStart(2, '0')).join('');
}
async function body(req) {
  const len = +(req.headers.get('content-length') || 0);
  if (len > MAX) throw new HttpError('Backup acima de 1,5 MB.', 413);
  const t = await req.text(); if (t.length > MAX) throw new HttpError('Backup acima de 1,5 MB.', 413);
  try { return JSON.parse(t || '{}'); } catch { throw new HttpError('JSON inválido.', 400); }
}
const int = (v, max) => Number.isFinite(v) && v >= 0 && v <= max ? Math.round(v) : null;
const clean = s => String(s).replace(/[<>\u0000-\u001f\u007f]/g, '').trim();
let ready = false;
async function limit(db, req) {
  if (!ready) { await db.prepare('CREATE TABLE IF NOT EXISTS rl (k TEXT PRIMARY KEY, n INTEGER NOT NULL, t INTEGER NOT NULL)').run(); ready = true; }
  const ip = req.headers.get('cf-connecting-ip') || 'x', min = Math.floor(Date.now() / 60000), k = ip + ':' + min;
  const r = await db.prepare('INSERT INTO rl(k,n,t) VALUES(?,1,?) ON CONFLICT(k) DO UPDATE SET n=n+1 RETURNING n').bind(k, min).first();
  if (Math.random() < 0.02) await db.prepare('DELETE FROM rl WHERE t<?').bind(min - 5).run();
  if (r && r.n > WRITES_PER_MIN) throw new HttpError('Muitas tentativas. Aguarde um minuto.', 429);
}
// 1.0: canal de bugs e sugestões (site, aplicativos e minigames). Só grava; a leitura é feita pelo painel da Cloudflare (D1), sem código no site.
const CORS = { 'access-control-allow-origin': '*', 'access-control-allow-methods': 'POST, OPTIONS', 'access-control-allow-headers': 'content-type', 'access-control-max-age': '86400' };
let fbReady = false;
async function feedback(req, db) {
  if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: withSec(CORS) });
  if (req.method !== 'POST') return fail('Método não suportado.', 405);
  await limit(db, req);
  const b = await body(req);
  const kind = ['bug', 'sugestao', 'opiniao'].includes(b.kind) ? b.kind : 'bug';
  const text = clean(b.text || '').slice(0, 4000);
  if (text.length < 4) return fail('Escreva o que aconteceu ou a sua sugestão.');
  let img = null;
  if (typeof b.img === 'string' && b.img) { if (!/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(b.img) || b.img.length > 1_200_000) return fail('Imagem inválida ou acima de 900 KB.'); img = b.img; }
  const f = k => clean(b[k] || '').slice(0, 160);
  if (!fbReady) { await db.prepare('CREATE TABLE IF NOT EXISTS feedback (id INTEGER PRIMARY KEY AUTOINCREMENT, created TEXT NOT NULL, kind TEXT, game TEXT, version TEXT, screen TEXT, platform TEXT, contact TEXT, text TEXT NOT NULL, img TEXT, status TEXT DEFAULT \'novo\')').run(); fbReady = true; }
  const now = new Date().toISOString();
  const r = await db.prepare('INSERT INTO feedback(created,kind,game,version,screen,platform,contact,text,img) VALUES(?,?,?,?,?,?,?,?,?) RETURNING id').bind(now, kind, f('game'), f('version'), f('screen'), f('platform'), f('contact'), text, img).first();
  return new Response(JSON.stringify({ ok: true, id: r?.id ?? null }), { status: 200, headers: withSec({ ...CORS, 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' }) });
}
async function api(req, env, path) {
  const db = env.DB, now = new Date().toISOString();
  if (path === 'feedback') return feedback(req, db);
  if (path === 'ranking' && req.method === 'GET') {
    const r = await db.prepare('SELECT name,pts,gf,ga,card,updated FROM ranking ORDER BY pts DESC, (gf-ga) DESC, gf DESC LIMIT 50').all();
    return json({ rows: r.results.map(x => { let c = {}; try { c = JSON.parse(x.card) || {}; } catch {} return { ...c, name: x.name, pts: x.pts, gf: x.gf, ga: x.ga, updated: x.updated }; }) });
  }
  if (req.method !== 'GET' && req.method !== 'POST') return fail('Método não suportado.', 405);
  const id = await idOf(req); if (!id) return fail('Código inválido.', 401);
  if (req.method === 'POST') await limit(db, req);
  if (path === 'save') {
    if (req.method === 'GET') {
      const r = await db.prepare('SELECT backup,updated FROM saves WHERE id=?').bind(id).first();
      return r ? json({ backup: JSON.parse(r.backup), updated: r.updated }) : fail('Nenhum backup para este código.', 404);
    }
    const b = await body(req);
    if (!b || b.format !== 'SACAS-SAVE-1' || !b.data || typeof b.data !== 'object' || Array.isArray(b.data)) return fail('Backup inválido.');
    await db.prepare('INSERT INTO saves(id,backup,updated) VALUES(?,?,?) ON CONFLICT(id) DO UPDATE SET backup=excluded.backup, updated=excluded.updated').bind(id, JSON.stringify(b), now).run();
    return json({ ok: true, updated: now });
  }
  if (path === 'delete-save' && req.method === 'POST') { await db.prepare('DELETE FROM saves WHERE id=?').bind(id).run(); return json({ ok: true }); }
  if (path === 'ranking' && req.method === 'POST') {
    const b = await body(req), name = clean(b.name || '').slice(0, 24);
    const pts = int(b.pts, 114), gf = int(b.gf, 400), ga = int(b.ga, 400);
    if (!name || pts === null || gf === null || ga === null) return fail('Resultado inválido.');
    const card = {}; let n = 0;
    for (const [k, v] of Object.entries(b)) {
      if (['name', 'pts', 'gf', 'ga'].includes(k) || !/^[a-zA-Z0-9_]{1,24}$/.test(k) || n >= 16) continue;
      if (typeof v === 'number' && Number.isFinite(v)) { card[k] = v; n++; }
      else if (typeof v === 'string' && v.length < 200) { card[k] = clean(v); n++; }
    }
    await db.prepare('INSERT INTO ranking(id,name,pts,gf,ga,card,updated) VALUES(?,?,?,?,?,?,?) ON CONFLICT(id) DO UPDATE SET name=excluded.name,pts=excluded.pts,gf=excluded.gf,ga=excluded.ga,card=excluded.card,updated=excluded.updated').bind(id, name, pts, gf, ga, JSON.stringify(card), now).run();
    return json({ ok: true, updated: now });
  }
  if (path === 'delete-ranking' && req.method === 'POST') { await db.prepare('DELETE FROM ranking WHERE id=?').bind(id).run(); return json({ ok: true }); }
  return fail('Rota inexistente.', 404);
}
// Download direto: o arquivo é transmitido por este domínio (o visitante não é levado ao GitHub).
const APPS = { sacasfoot: /^Sacasfoot-Setup-[\d.]+\.exe$/, 'cs-manager': /^CS-Manager-Setup-[\d.]+\.exe$/ };
async function latestAsset(app) {
  const r = await fetch(`https://api.github.com/repos/${REPO}/releases?per_page=30`, { headers: { 'user-agent': 'tadesacas-portal', accept: 'application/vnd.github+json' }, cf: { cacheTtl: 900, cacheEverything: true } });
  if (!r.ok) return null;
  const list = await r.json();
  for (const rel of list) { if (rel.draft || rel.prerelease) continue; const a = (rel.assets || []).find(x => APPS[app].test(x.name)); if (a) return a; }
  return null;
}
async function download(app, method) {
  if (!APPS[app]) return null;
  const a = await latestAsset(app);
  if (!a) return new Response('Instalador indisponível no momento. Tente novamente em instantes.', { status: 503, headers: withSec({ 'content-type': 'text/plain; charset=utf-8' }) });
  const h = withSec({ 'content-type': 'application/octet-stream', 'content-disposition': `attachment; filename="${a.name}"`, 'cache-control': 'public, max-age=600', 'x-sacas-versao': a.name });
  if (method === 'HEAD') return new Response(null, { status: 200, headers: { ...h, 'content-length': String(a.size) } });
  const f = await fetch(a.browser_download_url, { headers: { 'user-agent': 'tadesacas-portal' }, cf: { cacheTtl: 86400, cacheEverything: true } });
  if (!f.ok || !f.body) return new Response('Falha ao obter o instalador. Tente novamente.', { status: 502, headers: withSec({ 'content-type': 'text/plain; charset=utf-8' }) });
  return new Response(f.body, { status: 200, headers: { ...h, 'content-length': f.headers.get('content-length') || String(a.size) } });
}
export default {
  async fetch(req, env) {
    const u = new URL(req.url);
    if (u.pathname.startsWith('/api/')) {
      try { return await api(req, env, u.pathname.slice(5).replace(/\/$/, '')); }
      catch (e) { return e instanceof HttpError ? fail(e.message, e.status) : fail('Serviço indisponível.', 500); }
    }
    const dl = u.pathname.match(/^\/download\/([a-z-]+)\/?$/);
    if (dl && (req.method === 'GET' || req.method === 'HEAD')) { const r = await download(dl[1], req.method); if (r) return r; }
    if (req.method !== 'GET' && req.method !== 'HEAD') return new Response('Método não suportado.', { status: 405, headers: withSec() });
    // O jogo vem direto do GitHub: publicar = atualizar a branch do canal. Cache de borda de 5 minutos.
    const canal = u.pathname.replace(/\/+$/, '') === '/beta' ? 'portal-beta' : (u.pathname === '/' || u.pathname === '/index.html') ? 'portal' : null;
    if (!canal) return Response.redirect(u.origin + '/', 302);
    // 1.4: busca a versão pelo commit exato do canal (muda na hora em que se publica); se a API do GitHub falhar, usa a branch com cache de 60 s.
    let sha = null;
    try { const r = await fetch(`https://api.github.com/repos/${REPO}/commits/${canal}`, { headers: { 'user-agent': 'tadesacas-portal', accept: 'application/vnd.github.sha' }, cf: { cacheTtl: 60, cacheEverything: true } }); if (r.ok) { const t = (await r.text()).trim(); if (/^[0-9a-f]{40}$/.test(t)) sha = t; } } catch {}
    const src = `https://raw.githubusercontent.com/${REPO}/${sha || canal}/app/index.html`;
    const g = await fetch(src, { cf: { cacheTtl: sha ? 86400 : 60, cacheEverything: true } });
    if (!g.ok) return new Response('Portal temporariamente indisponível. Tente novamente em instantes.', { status: 503, headers: withSec({ 'content-type': 'text/plain; charset=utf-8' }) });
    return new Response(g.body, { status: 200, headers: withSec({ 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-cache', 'content-security-policy': CSP, 'x-sacas-canal': canal }) });
  }
};
