// Robô de fotos do Sacasfoot: procura fotos de licença livre dos jogadores.
// Futebol: Wikidata (propriedade P18, arquivos do Wikimedia Commons) para os elencos atuais de cada clube.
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
  const q = `SELECT ?p ?label ?alt ?img WHERE { ?p p:P54 ?st. ?st ps:P54 wd:${qid}. FILTER NOT EXISTS { ?st pq:P582 ?end } ?p wdt:P18 ?img.
    OPTIONAL { ?p rdfs:label ?label FILTER(lang(?label) IN ("pt","en","es")) } OPTIONAL { ?p skos:altLabel ?alt FILTER(lang(?alt) IN ("pt","en","es")) } }`;
  const j = await getJson('https://query.wikidata.org/sparql?format=json&query=' + encodeURIComponent(q));
  await sleep(1000);
  const out = new Map();
  for (const b of j?.results?.bindings || []) {
    const url = fileUrl(b.img?.value); if (!url) continue;
    for (const n of [b.label?.value, b.alt?.value]) if (n) out.set(norm(n), url);
  }
  return out;
}
function matchName(name, map) {
  const n = norm(name); if (map.has(n)) return map.get(n);
  const parts = n.split(' ');
  if (parts.length > 1) { for (const [k, v] of map) { const kp = k.split(' '); if (kp[0] === parts[0] && kp.at(-1) === parts.at(-1)) return v; } }
  return null;
}

const leagues = JSON.parse(await readFile('out/data/leagues.json', 'utf8')).leagues;
const foot = {}; let fFound = 0, fTotal = 0;
for (const code of FOOT_LEAGUES) {
  const L = leagues.find(l => l.code === code); if (!L) continue;
  foot[code] = {};
  for (const t of L.teams) {
    const qid = await clubQid(t.name);
    const map = qid ? await clubPlayers(qid) : new Map();
    const got = {};
    for (const p of t.players) { fTotal++; const u = matchName(p.name, map); if (u) { got[p.name] = u; fFound++; } }
    foot[code][t.name] = got;
    console.log(code, t.name, qid, Object.keys(got).length + '/' + t.players.length);
  }
}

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

const body = JSON.stringify({ updated: new Date().toISOString(), sources: ['Wikidata / Wikimedia Commons', 'Liquipedia'], football: foot, esports: esOut, stats: { football: [fFound, fTotal], esports: [eFound, eTotal] } });
await writeFile('out/data/photos.json', body);
console.log('fotos futebol', fFound, '/', fTotal, '· e-sports', eFound, '/', eTotal);
