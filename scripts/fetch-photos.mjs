// Robô de fotos do Sacasfoot: procura fotos de licença livre dos jogadores.
// Futebol: retrato atual da ESPN; senão, foto do Wikimedia Commons tirada no clube atual (data após a chegada ou clube citado no arquivo).
// E-sports: Liquipedia (imagem principal da página do jogador) e Wikidata como reserva.
// Grava out/data/photos.json. Roda depois do robô de ligas no GitHub Actions.
import { readFile, writeFile } from 'node:fs/promises';

const UA = 'SacasfootDataBot/1.0 (https://github.com/Paulohmf1/sacasfoot; robô de dados do jogo)';
const FOOT_LEAGUES = ['bra.1', 'bra.2', 'eng.1', 'esp.1', 'ita.1', 'ger.1', 'fra.1', 'por.1', 'ned.1', 'arg.1', 'mex.1', 'usa.1'];
const sleep = ms => new Promise(r => setTimeout(r, ms));
const norm = s => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim();

async function getJson(url, tries = 3) {
  for (let k = 0; k < tries; k++) {
    try {
      const r = await fetch(url, { headers: { 'User-Agent': UA, 'Accept': 'application/json', 'Accept-Encoding': 'gzip' } });
      if (r.status === 429) { await sleep(5000 * (k + 1)); continue; }
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return await r.json();
    } catch (e) { if (k === tries - 1) { console.warn('falhou', url.slice(0, 120), e.message); return null; } await sleep(1500); }
  }
  return null;
}
const fileUrl = img => {
  const f = decodeURIComponent(String(img).split('/Special:FilePath/')[1] || '');
  return f ? 'https://commons.wikimedia.org/wiki/Special:FilePath/' + encodeURIComponent(f) + '?width=240' : null;
};

async function clubQid(name) {
  for (const q of [name, name + ' FC', name + ' football club']) {
    for (const lang of ['pt', 'en', 'es']) {
      const j = await getJson(`https://www.wikidata.org/w/api.php?action=wbsearchentities&format=json&type=item&limit=8&language=${lang}&uselang=${lang}&search=${encodeURIComponent(q)}`);
      await sleep(250);
      const hit = (j?.search || []).find(x => /football|soccer|futebol|fútbol|calcio|fußball|voetbal|club/i.test(x.description || '') && !/women|feminin|femenin|youth|reserve|sub-|under-|basket|volley|futsal|handball/i.test(x.description || ''));
      if (hit) return hit.id;
    }
  }
  return null;
}
async function clubPlayers(qid) {
  // membros atuais do clube com foto, data de chegada (P580) e o arquivo da foto
  const q = `SELECT ?p ?label ?alt ?img ?start WHERE { ?p p:P54 ?st. ?st ps:P54 wd:${qid}. FILTER NOT EXISTS { ?st pq:P582 ?end } ?p wdt:P18 ?img.
    OPTIONAL { ?st pq:P580 ?start } OPTIONAL { ?p rdfs:label ?label FILTER(lang(?label) IN ("pt","en","es")) } OPTIONAL { ?p skos:altLabel ?alt FILTER(lang(?alt) IN ("pt","en","es")) } }`;
  const j = await getJson('https://query.wikidata.org/sparql?format=json&query=' + encodeURIComponent(q));
  await sleep(1000);
  const out = new Map();
  for (const b of j?.results?.bindings || []) {
    const file = decodeURIComponent(String(b.img?.value || '').split('/Special:FilePath/')[1] || ''); if (!file) continue;
    const rec = { file, start: b.start?.value ? b.start.value.slice(0, 10) : null };
    for (const n of [b.label?.value, b.alt?.value]) if (n) out.set(norm(n), rec);
  }
  return out;
}
function matchName(name, map) {
  const n = norm(name); if (map.has(n)) return map.get(n);
  const parts = n.split(' ');
  if (parts.length > 1) { for (const [k, v] of map) { const kp = k.split(' '); if (kp[0] === parts[0] && kp.at(-1) === parts.at(-1)) return v; } }
  return null;
}
const thumb = f => 'https://commons.wikimedia.org/wiki/Special:FilePath/' + encodeURIComponent(f) + '?width=240';
const clubTokens = t => [...new Set([t.name, t.short, t.abbr].filter(Boolean).map(norm).flatMap(x => [x, ...x.split(' ').filter(w => w.length >= 4 && !['club', 'clube', 'esporte', 'sport', 'futebol', 'football', 'united', 'city', 'real', 'atletico', 'athletic', 'sporting', 'deportivo', 'calcio'].includes(w))]))];
// metadados do Commons: data da foto, categorias e descrição, em lotes de 40 arquivos
async function commonsMeta(files) {
  const meta = new Map();
  for (let i = 0; i < files.length; i += 40) {
    const batch = files.slice(i, i + 40).map(f => 'File:' + f);
    const j = await getJson('https://commons.wikimedia.org/w/api.php?action=query&format=json&prop=imageinfo|categories&iiprop=extmetadata|timestamp&iiextmetadatafilter=DateTimeOriginal|ImageDescription&cllimit=max&clshow=!hidden&titles=' + encodeURIComponent(batch.join('|')));
    await sleep(400);
    const back = new Map(); for (const r of j?.query?.normalized || []) back.set(r.to, r.from);
    for (const pg of Object.values(j?.query?.pages || {})) {
      const ii = pg.imageinfo?.[0] || {}, md = ii.extmetadata || {};
      const raw = String(md.DateTimeOriginal?.value || '').replace(/<[^>]+>/g, ' ');
      const m = raw.match(/(19|20)\d\d(-\d\d)?(-\d\d)?/);
      const date = m ? m[0] : null;
      const text = norm([pg.title, String(md.ImageDescription?.value || '').replace(/<[^>]+>/g, ' '), ...(pg.categories || []).map(c => c.title)].join(' '));
      meta.set((back.get(pg.title) || pg.title).replace(/^File:/, ''), { date, text });
    }
  }
  return meta;
}
// foto vale se foi tirada depois da chegada ao clube ou se o próprio arquivo cita o clube atual
function current(rec, md, toks) {
  if (!md) return false;
  if (toks.some(k => md.text.includes(k))) return true;
  if (/\b(national|selecao|seleccion|nationalmannschaft|world cup|copa do mundo|copa america|olympic|olimpic|u ?20|u ?23| v [a-z]+ \d|nt)\b/.test(md.text)) return false;
  if (rec.start && md.date && md.date >= rec.start.slice(0, md.date.length)) return true;
  return false;
}
async function espnHead(id) {
  if (!id) return null;
  const url = `https://a.espncdn.com/i/headshots/soccer/players/full/${id}.png`;
  try { const r = await fetch(url, { method: 'HEAD', headers: { 'User-Agent': UA } }); return r.ok && /image/.test(r.headers.get('content-type') || '') ? url : null } catch { return null }
}
async function pool(items, n, fn) { let i = 0; await Promise.all(Array.from({ length: n }, async () => { while (i < items.length) { const k = i++; await fn(items[k], k) } })) }

const leagues = JSON.parse(await readFile('out/data/leagues.json', 'utf8')).leagues;
const foot = {}; let fFound = 0, fTotal = 0, fEspn = 0, fCommons = 0, fRejected = 0;
const T0 = Date.now();
for (const code of FOOT_LEAGUES) {
  const L = leagues.find(l => l.code === code); if (!L) continue;
  foot[code] = {};
  for (const t of L.teams) {
    const got = {};
    // 1) retrato oficial atual da ESPN, quando existe
    await pool(t.players, 12, async p => { const u = p.photo || await espnHead(p.id); if (u) { got[p.name] = u; fEspn++; } });
    // 2) Wikimedia Commons, só com foto tirada no clube atual
    const missing = t.players.filter(p => !got[p.name]);
    if (missing.length && Date.now() - T0 < 30 * 60e3) {
      const qid = await clubQid(t.name);
      const map = qid ? await clubPlayers(qid) : new Map();
      const cand = missing.map(p => [p, matchName(p.name, map)]).filter(x => x[1]);
      const meta = await commonsMeta([...new Set(cand.map(x => x[1].file))]);
      const toks = clubTokens(t);
      for (const [p, rec] of cand) { if (current(rec, meta.get(rec.file), toks)) { got[p.name] = thumb(rec.file); fCommons++; } else fRejected++; }
    }
    fTotal += t.players.length; fFound += Object.keys(got).length;
    foot[code][t.name] = got;
    console.log(code, t.name, Object.keys(got).length + '/' + t.players.length);
  }
}
console.log('ESPN', fEspn, '· Commons no clube atual', fCommons, '· descartadas (clube antigo)', fRejected);

const es = JSON.parse(await readFile('scripts/esports.json', 'utf8'));
const WIKI = { cs: 'counterstrike', lol: 'leagueoflegends', val: 'valorant' };
const esOut = {}; let eFound = 0, eTotal = 0;
for (const [mode, teams] of Object.entries(es)) {
  esOut[mode] = {};
  const names = [...new Set(teams.flatMap(t => t.players))]; eTotal += names.length;
  for (let i = 0; i < names.length; i += 40) {
    const batch = names.slice(i, i + 40);
    const j = await getJson(`https://liquipedia.net/${WIKI[mode]}/api.php?action=query&format=json&redirects=1&prop=pageimages&piprop=thumbnail&pithumbsize=300&titles=${encodeURIComponent(batch.join('|'))}`);
    await sleep(2500);
    const back = new Map();
    for (const r of j?.query?.normalized || []) back.set(r.to, r.from);
    for (const r of j?.query?.redirects || []) back.set(r.to, back.get(r.from) || r.from);
    for (const pg of Object.values(j?.query?.pages || {})) {
      const src = pg.thumbnail?.source; if (!src) continue;
      const original = back.get(pg.title) || pg.title;
      const key = batch.find(n => norm(n) === norm(original)) || batch.find(n => norm(n) === norm(pg.title));
      if (key) { esOut[mode][key] = src; eFound++; }
    }
  }
  console.log(mode, Object.keys(esOut[mode]).length + '/' + names.length);
}

const body = JSON.stringify({ updated: new Date().toISOString(), sources: ['ESPN', 'Wikimedia Commons (só fotos no clube atual)', 'Liquipedia'], football: foot, esports: esOut, stats: { football: [fFound, fTotal], espn: fEspn, commons: fCommons, rejected: fRejected, esports: [eFound, eTotal] } });
await writeFile('out/data/photos.json', body);
console.log('fotos futebol', fFound, '/', fTotal, '· e-sports', eFound, '/', eTotal);
