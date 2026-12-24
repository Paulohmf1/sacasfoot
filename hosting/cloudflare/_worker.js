// Tá de Sacas — portal oficial na Cloudflare Pages (modo avançado).
// Serve o hub estático e a mesma API do portal anterior: /api/save, /api/delete-save, /api/ranking, /api/delete-ranking.
// O código secreto (64 hex) nunca é gravado: guardamos apenas o SHA-256 dele.
const MAX = 1_500_000;
const REPO = 'Paulohmf1/sacasfoot';
const json = (v, s = 200) => new Response(JSON.stringify(v), { status: s, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });
const fail = (m, s = 400) => json({ error: m }, s);
async function idOf(req) {
  const k = (req.headers.get('authorization') || '').replace(/^Bearer\s+/i, '').trim().toLowerCase();
  if (!/^[0-9a-f]{64}$/.test(k)) return null;
  const h = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('sacas:' + k));
  return [...new Uint8Array(h)].map(b => b.toString(16).padStart(2, '0')).join('');
}
async function body(req) { const t = await req.text(); if (t.length > MAX) throw Error('Backup acima de 1,5 MB.'); return JSON.parse(t || '{}'); }
const int = v => Number.isFinite(v) && Math.abs(v) < 1e6 ? Math.round(v) : null;
async function api(req, env, path) {
  const db = env.DB, now = new Date().toISOString();
  if (path === 'ranking' && req.method === 'GET') {
    const r = await db.prepare('SELECT name,pts,gf,ga,card,updated FROM ranking ORDER BY pts DESC, (gf-ga) DESC, gf DESC LIMIT 50').all();
    return json({ rows: r.results.map(x => ({ ...JSON.parse(x.card), name: x.name, pts: x.pts, gf: x.gf, ga: x.ga, updated: x.updated })) });
  }
  if (req.method !== 'GET' && req.method !== 'POST') return fail('Método não suportado.', 405);
  const id = await idOf(req); if (!id) return fail('Código inválido.', 401);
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
    const b = await body(req), name = String(b.name || '').replace(/[<>\u0000-\u001f]/g, '').trim().slice(0, 24);
    const pts = int(b.pts), gf = int(b.gf), ga = int(b.ga);
    if (!name || pts === null || gf === null || ga === null) return fail('Resultado inválido.');
    const card = {}; for (const [k, v] of Object.entries(b)) if (!['name', 'pts', 'gf', 'ga'].includes(k) && (typeof v === 'number' || (typeof v === 'string' && v.length < 200))) card[k] = v;
    await db.prepare('INSERT INTO ranking(id,name,pts,gf,ga,card,updated) VALUES(?,?,?,?,?,?,?) ON CONFLICT(id) DO UPDATE SET name=excluded.name,pts=excluded.pts,gf=excluded.gf,ga=excluded.ga,card=excluded.card,updated=excluded.updated').bind(id, name, pts, gf, ga, JSON.stringify(card), now).run();
    return json({ ok: true, updated: now });
  }
  if (path === 'delete-ranking' && req.method === 'POST') { await db.prepare('DELETE FROM ranking WHERE id=?').bind(id).run(); return json({ ok: true }); }
  return fail('Rota inexistente.', 404);
}
export default {
  async fetch(req, env) {
    const u = new URL(req.url);
    if (u.pathname.startsWith('/api/')) {
      try { return await api(req, env, u.pathname.slice(5).replace(/\/$/, '')); }
      catch (e) { return fail(e.message && e.message.length < 120 ? e.message : 'Serviço indisponível.', 500); }
    }
    // O jogo vem direto do GitHub: publicar = atualizar a branch do canal. Cache de borda de 5 minutos.
    const canal = u.pathname.replace(/\/+$/, '') === '/beta' ? 'portal-beta' : (u.pathname === '/' || u.pathname === '/index.html') ? 'portal' : null;
    if (!canal) return Response.redirect(u.origin + '/', 302);
    const src = `https://raw.githubusercontent.com/${REPO}/${canal}/app/index.html`;
    const g = await fetch(src, { cf: { cacheTtl: 300, cacheEverything: true } });
    if (!g.ok) return new Response('Portal temporariamente indisponível. Tente novamente em instantes.', { status: 503, headers: { 'content-type': 'text/plain; charset=utf-8' } });
    return new Response(g.body, { status: 200, headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-cache', 'x-sacas-canal': canal } });
  }
};
