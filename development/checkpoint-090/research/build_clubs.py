"""0.90 — elencos históricos de clubes para o Placar Perfeito, a partir da Wikidata (passagens por clube P54 com início/fim, posição P413,
data de nascimento P569 e número de sitelinks como medida de notoriedade). Lidos em 24/12/2026 pelo navegador do Paulo.
Força: modelo do jogo = notoriedade (log dos sitelinks) + idade naquela temporada + peso do clube. Subjetivo e ajustável."""
import json, math
from pathlib import Path
D = Path(__file__).parent
raw = json.load(open(D / 'clubs_raw.json'))
clubs = json.load(open(D / 'clubs.json'))
FLAG = {'bra':'🇧🇷','eng':'🏴󠁧󠁢󠁥󠁮󠁧󠁿','esp':'🇪🇸','ger':'🇩🇪','arg':'🇦🇷','ucl':'🇪🇺','lib':'🌎'}
def slots_of(pos):
  s = set(); g = None
  for p in pos:
    p = p.lower()
    if 'goalkeeper' in p: s |= {'GOL'}; g = g or 'G'; continue
    if 'left' in p and ('back' in p or 'defender' in p): s |= {'LE'}; g = g or 'D'
    elif 'right' in p and ('back' in p or 'defender' in p): s |= {'LD'}; g = g or 'D'
    elif 'full-back' in p or 'fullback' in p or 'wing-back' in p or 'wing back' in p: s |= {'LD','LE'}; g = g or 'D'
    elif 'centre-back' in p or 'center back' in p or 'central defender' in p or 'sweeper' in p or 'libero' in p or 'stopper' in p: s |= {'ZAG'}; g = g or 'D'
    elif 'defender' in p or 'defence' in p: s |= {'ZAG','LD','LE'}; g = g or 'D'
    elif 'defensive midfielder' in p or 'holding' in p: s |= {'VOL','MC'}; g = g or 'M'
    elif 'attacking midfielder' in p or 'playmaker' in p or 'number 10' in p: s |= {'MEI','MC'}; g = g or 'M'
    elif 'left winger' in p or 'left midfielder' in p or 'left wing' in p: s |= {'PE','ME'}; g = g or ('F' if 'wing' in p else 'M')
    elif 'right winger' in p or 'right midfielder' in p or 'right wing' in p: s |= {'PD','MD'}; g = g or ('F' if 'wing' in p else 'M')
    elif 'winger' in p or 'wide midfielder' in p: s |= {'PD','PE','MD','ME'}; g = g or 'F'
    elif 'midfielder' in p or 'midfield' in p: s |= {'VOL','MC','MEI'}; g = g or 'M'
    elif 'forward' in p or 'striker' in p or 'centre-forward' in p or 'center forward' in p or 'attacker' in p: s |= {'CA'} | ({'PD','PE'} if p.strip() == 'forward' else set()); g = g or 'F'
  return g, ','.join(sorted(s))
SHORT={'Clube de Regatas do Flamengo':'Flamengo','Sociedade Esportiva Palmeiras':'Palmeiras','Sport Club Corinthians Paulista':'Corinthians','São Paulo FC':'São Paulo','Santos FC':'Santos','CR Vasco da Gama':'Vasco','Fluminense FC':'Fluminense','Botafogo de Futebol e Regatas':'Botafogo','Grêmio Foot-Ball Porto Alegrense':'Grêmio','Sport Club Internacional':'Internacional','Cruzeiro Esporte Clube':'Cruzeiro','Clube Atlético Mineiro':'Atlético-MG','Club Athletico Paranaense':'Athletico-PR','Esporte Clube Bahia':'Bahia','Coritiba Foot Ball Club':'Coritiba','Sport Club do Recife':'Sport','Fortaleza Esporte Clube':'Fortaleza','Esporte Clube Vitória':'Vitória','Goiás Esporte Clube':'Goiás','Guarani FC':'Guarani','Manchester United F.C.':'Manchester United','Liverpool F.C.':'Liverpool','Arsenal F.C.':'Arsenal','Chelsea F.C.':'Chelsea','Manchester City F.C.':'Manchester City','Tottenham Hotspur F.C.':'Tottenham','Everton F.C.':'Everton','Newcastle United F.C.':'Newcastle','Aston Villa F.C.':'Aston Villa','Leeds United F.C.':'Leeds','West Ham United F.C.':'West Ham','Nottingham Forest F.C.':'Nottingham Forest','Blackburn Rovers F.C.':'Blackburn','Leicester City F.C.':'Leicester','Wolverhampton Wanderers F.C.':'Wolves','Sunderland A.F.C.':'Sunderland','Southampton F.C.':'Southampton','Ipswich Town F.C.':'Ipswich','Derby County F.C.':'Derby County','Burnley F.C.':'Burnley','Real Madrid CF':'Real Madrid','FC Barcelona':'Barcelona','Atlético Madrid':'Atlético de Madrid','Athletic Bilbao':'Athletic Bilbao','Valencia CF':'Valencia','Sevilla FC':'Sevilla','Real Sociedad':'Real Sociedad','Real Betis':'Betis','Deportivo de La Coruña':'Deportivo La Coruña','Villarreal CF':'Villarreal','RC Celta de Vigo':'Celta','RCD Espanyol':'Espanyol','Real Zaragoza':'Zaragoza','Real Valladolid':'Valladolid','Racing de Santander':'Racing Santander','RCD Mallorca':'Mallorca','CA Osasuna':'Osasuna','Sporting de Gijón':'Sporting Gijón','Málaga CF':'Málaga','Getafe CF':'Getafe','FC Bayern Munich':'Bayern de Munique','Borussia Dortmund':'Borussia Dortmund','Borussia Mönchengladbach':"Borussia M'gladbach",'Hamburger SV':'Hamburgo','SV Werder Bremen':'Werder Bremen','FC Schalke 04':'Schalke 04','1. FC Köln':'Colônia','VfB Stuttgart':'Stuttgart','Bayer 04 Leverkusen':'Bayer Leverkusen','1. FC Kaiserslautern':'Kaiserslautern','Eintracht Frankfurt':'Eintracht Frankfurt','VfL Wolfsburg':'Wolfsburg','Hertha BSC':'Hertha Berlim','1. FC Nürnberg':'Nuremberg','RB Leipzig':'RB Leipzig','SC Freiburg':'Freiburg','Hannover 96':'Hannover','VfL Bochum':'Bochum','Boca Juniors':'Boca Juniors','Club Atlético River Plate':'River Plate','Club Atlético Independiente':'Independiente','Racing Club de Avellaneda':'Racing','San Lorenzo de Almagro':'San Lorenzo','Estudiantes de La Plata':'Estudiantes','Club Atlético Vélez Sarsfield':'Vélez Sarsfield',"Newell's Old Boys":"Newell's Old Boys",'Rosario Central':'Rosario Central','Club Atlético Huracán':'Huracán','Club Atlético Lanús':'Lanús','Argentinos Juniors':'Argentinos Juniors','Club Atlético Banfield':'Banfield','Gimnasia y Esgrima La Plata':'Gimnasia LP','Club Atlético Talleres':'Talleres','Club Atlético Colón':'Colón','Club Atlético Unión':'Unión','Club Atlético Belgrano':'Belgrano','Ferro Carril Oeste':'Ferro Carril Oeste','Club Atlético Platense':'Platense','Juventus FC':'Juventus','AC Milan':'Milan','Inter Milan':'Inter de Milão','AFC Ajax':'Ajax','PSV Eindhoven':'PSV','S.L. Benfica':'Benfica','FC Porto':'Porto','Celtic F.C.':'Celtic','Olympique de Marseille':'Olympique de Marseille','Paris Saint-Germain F.C.':'PSG','Red Star Belgrade':'Estrela Vermelha','FCSB':'Steaua Bucareste','Feyenoord':'Feyenoord','SSC Napoli':'Napoli','AS Roma':'Roma','Olympique Lyonnais':'Lyon','AS Monaco FC':'Monaco','Sporting CP':'Sporting','Rangers F.C.':'Rangers','Galatasaray S.K.':'Galatasaray','Peñarol':'Peñarol','Club Nacional de Football':'Nacional (URU)','Club Olimpia':'Olimpia','Colo-Colo':'Colo-Colo','Atlético Nacional':'Atlético Nacional','LDU Quito':'LDU Quito','Cerro Porteño':'Cerro Porteño','Club Universitario de Deportes':'Universitario','Once Caldas':'Once Caldas','Club Libertad':'Libertad','Barcelona S.C.':'Barcelona de Guayaquil','Club Sporting Cristal':'Sporting Cristal','Club América':'América (MEX)','Club Deportivo Universidad Católica':'Universidad Católica','Millonarios F.C.':'Millonarios','Club Bolívar':'Bolívar','Deportivo Cali':'Deportivo Cali','Danubio F.C.':'Danubio','Emelec':'Emelec','Independiente del Valle':'Independiente del Valle'}
players, pidx = [], {}
out = {}
for ck, c in clubs.items():
  comp = {'name': c['name'], 'clubs': []}
  for rank, name in enumerate(c['clubs']):
    rows = raw.get(name)
    if not rows: continue
    label = SHORT.get(name) or raw['__q'].get(name, [None, name])[1] or name
    seasons = {}
    for qid, pname, sy, ey, pos, sl, birth in rows:
      if not sy or not pname or pname.startswith('Q'): continue
      g, ok = slots_of(pos)
      if not g: continue
      if not ey: ey = 2025 if sy >= 2022 else sy + 3
      last = max(sy, ey - 1 if ey > sy else sy)
      for y in range(max(sy, c['from']), min(last, c['to']) + 1):
        age = (y - birth) if birth else None
        f = math.log2(sl + 1)
        r = 50 + 5.2 * f + (2 if rank < 6 else 0)
        if age is not None:
          r += -4 if age <= 19 else -2 if age <= 21 else 1 if 25 <= age <= 30 else -2 if 33 <= age <= 34 else -5 if age >= 35 else 0
        seasons.setdefault(y, {})[qid] = (pname, g, ok, max(55, min(99, round(r))))
    S = {}
    for y, ps in seasons.items():
      L = sorted(ps.items(), key=lambda kv: -kv[1][3])
      cnt = {k: sum(1 for _, v in L if v[1] == k) for k in 'GDMF'}
      if len(L) < 16 or cnt['G'] < 1 or cnt['D'] < 4 or cnt['M'] < 3 or cnt['F'] < 2: continue
      L = L[:26]; row = []
      for qid, (pname, g, ok, r) in L:
        if qid not in pidx: pidx[qid] = len(players); players.append([pname, g, ok])
        row.append([pidx[qid], r])
      S[str(y)] = row
    if len(S) >= 3: comp['clubs'].append({'n': label, 'a': FLAG[ck], 's': S})
  out[ck] = comp
res = {'v': 1, 'src': 'Wikidata (P54/P413/P569/sitelinks), 24/12/2026. Força: modelo do jogo.', 'players': players, 'comps': out}
json.dump(res, open(D.parent / 'modules' / 'clubs090.json', 'w'), ensure_ascii=False, separators=(',', ':'))
for ck, c in out.items(): print(ck, len(c['clubs']), 'clubes', sum(len(x['s']) for x in c['clubs']), 'temporadas')
print('jogadores', len(players), 'bytes', (D.parent / 'modules' / 'clubs090.json').stat().st_size)
