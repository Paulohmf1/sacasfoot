// Robô de dados do Sacasfoot: baixa da ESPN os clubes e elencos de cada liga e grava data/leagues.json.
// Roda no GitHub Actions (todo dia). Ligas que a ESPN não cobrir são registradas em "missing" e puladas.
import { writeFile, mkdir } from 'node:fs/promises';
import { createHash } from 'node:crypto';

const LEAGUES = [
  // Europa
  ['eng.1','Premier League','Inglaterra','Europa',1],['eng.2','Championship','Inglaterra','Europa',2],
  ['esp.1','LaLiga','Espanha','Europa',1],['esp.2','LaLiga 2','Espanha','Europa',2],
  ['ita.1','Serie A','Itália','Europa',1],['ita.2','Serie B','Itália','Europa',2],
  ['ger.1','Bundesliga','Alemanha','Europa',1],['ger.2','2. Bundesliga','Alemanha','Europa',2],
  ['fra.1','Ligue 1','França','Europa',1],['fra.2','Ligue 2','França','Europa',2],
  ['por.1','Liga Portugal','Portugal','Europa',1],['por.2','Liga Portugal 2','Portugal','Europa',2],
  ['ned.1','Eredivisie','Holanda','Europa',1],['ned.2','Eerste Divisie','Holanda','Europa',2],
  ['bel.1','Pro League','Bélgica','Europa',1],['tur.1','Süper Lig','Turquia','Europa',1],
  ['sco.1','Premiership','Escócia','Europa',1],['gre.1','Super League','Grécia','Europa',1],
  ['aut.1','Bundesliga','Áustria','Europa',1],['sui.1','Super League','Suíça','Europa',1],
  ['den.1','Superliga','Dinamarca','Europa',1],['nor.1','Eliteserien','Noruega','Europa',1],
  ['swe.1','Allsvenskan','Suécia','Europa',1],['rus.1','Premier Liga','Rússia','Europa',1],
  // América do Sul
  ['bra.1','Brasileirão Série A','Brasil','América do Sul',1],['bra.2','Brasileirão Série B','Brasil','América do Sul',2],
  ['arg.1','Liga Profesional','Argentina','América do Sul',1],['arg.2','Primera Nacional','Argentina','América do Sul',2],
  ['col.1','Liga BetPlay','Colômbia','América do Sul',1],['chi.1','Primera División','Chile','América do Sul',1],
  ['uru.1','Primera División','Uruguai','América do Sul',1],['ecu.1','LigaPro','Equador','América do Sul',1],
  ['par.1','Primera División','Paraguai','América do Sul',1],['per.1','Liga 1','Peru','América do Sul',1],
  ['bol.1','División Profesional','Bolívia','América do Sul',1],['ven.1','Liga FUTVE','Venezuela','América do Sul',1],
  // América do Norte e Central
  ['mex.1','Liga MX','México','América do Norte',1],['mex.2','Liga de Expansión MX','México','América do Norte',2],
  ['usa.1','MLS','Estados Unidos','América do Norte',1],['usa.usl.1','USL Championship','Estados Unidos','América do Norte',2],
  ['crc.1','Primera División','Costa Rica','América do Norte',1],
  // Ásia e Oceania
  ['jpn.1','J1 League','Japão','Ásia',1],['jpn.2','J2 League','Japão','Ásia',2],
  ['kor.1','K League 1','Coreia do Sul','Ásia',1],['chn.1','Super League','China','Ásia',1],
  ['ksa.1','Saudi Pro League','Arábia Saudita','Ásia',1],['ind.1','Indian Super League','Índia','Ásia',1],
  ['aus.1','A-League','Austrália','Oceania',1],
  // África
  ['rsa.1','Premiership','África do Sul','África',1],['egy.1','Premier League','Egito','África',1],
  ['mar.1','Botola Pro','Marrocos','África',1],['nga.1','NPFL','Nigéria','África',1]
];
const API = 'https://site.api.espn.com/apis/site/v2/sports/soccer';
const POS = { G: 'GOL', D: 'DEF', M: 'MEI', F: 'ATA' };
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function get(url, tries = 3) {
  for (let i = 0; i < tries; i++) {
    try { const r = await fetch(url, { headers: { 'user-agent': 'sacasfoot-data/1.0' } }); if (r.ok) return await r.json(); if (r.status === 404) return null; } catch {}
    await sleep(800 * (i + 1));
  }
  return null;
}
async function pool(items, n, fn) { const out = new Array(items.length); let k = 0; await Promise.all(Array.from({ length: n }, async () => { while (k < items.length) { const i = k++; out[i] = await fn(items[i], i); } })); return out; }

const leagues = [], missing = [];
for (const [code, name, country, continent, tier] of LEAGUES) {
  const j = await get(`${API}/${code}/teams`);
  const L = j?.sports?.[0]?.leagues?.[0];
  const teams = (L?.teams || []).map(t => t.team).filter(Boolean);
  if (!teams.length) { missing.push(code); console.log('sem dados', code); continue; }
  const full = await pool(teams, 4, async t => {
    const r = await get(`${API}/${code}/teams/${t.id}/roster`);
    const players = (r?.athletes || []).filter(a => a?.displayName).map(a => ({
      id: String(a.id), name: a.displayName, num: a.jersey ?? null,
      pos: POS[a.position?.abbreviation?.[0]] || 'MEI', age: a.age ?? null,
      nat: a.citizenship || null, photo: a.headshot?.href || null
    }));
    return { id: String(t.id), name: t.displayName, short: t.shortDisplayName || t.displayName, abbr: t.abbreviation || '',
      color: t.color ? '#' + t.color : null, alt: t.alternateColor ? '#' + t.alternateColor : null,
      logo: t.logos?.[0]?.href || null, players };
  });
  const st = await get(`https://site.api.espn.com/apis/v2/sports/soccer/${code}/standings`);
  const table = {};
  for (const grp of (st?.children || (st?.standings ? [st] : []))) for (const e of (grp.standings?.entries || [])) {
    const v = n => e.stats?.find(x => x.name === n || x.type === n)?.value;
    table[String(e.team?.id)] = { rank: v('rank') ?? null, gp: v('gamesPlayed') ?? null, pts: v('points') ?? null, gd: v('pointDifferential') ?? null };
  }
  for (const t of full) Object.assign(t, table[t.id] || {});
  leagues.push({ code, name, espnName: L.name, country, continent, tier, season: L.season?.displayName || null, teams: full });
  console.log(code, full.length, 'clubes', full.reduce((s, t) => s + t.players.length, 0), 'jogadores');
}
const updated = new Date().toISOString();
const body = JSON.stringify({ updated, source: 'ESPN (site.api.espn.com)', leagues, missing });
await mkdir('out/data', { recursive: true });
await writeFile('out/data/leagues.json', body);
const sha256 = createHash('sha256').update(body).digest('hex');
await writeFile('out/data/manifest.json', JSON.stringify({ dataVersion: updated, sha256, size: Buffer.byteLength(body), leagues: leagues.map(l => [l.code, l.teams.length]), missing }, null, 1));
console.log('ok', leagues.length, 'ligas; faltaram', missing.join(', ') || 'nenhuma');
