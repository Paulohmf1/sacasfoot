"""0.89 — base das Copas do Mundo (1950–2026) para o minigame Seleção dos Sonhos.
Elencos: Wikipédia em inglês, páginas "YYYY FIFA World Cup squads" (lidas em 24/12/2026 pelo navegador do Paulo).
Força: modelo próprio do jogo, não copiado de outro site. Combina a força da seleção naquela Copa (campanha), a hierarquia do elenco
(convocações), a idade, os gols dos atacantes e uma lista própria de craques históricos (estrelas). Valores subjetivos e ajustáveis."""
import json, re, unicodedata
from pathlib import Path
D = Path(__file__).parent
wc = json.load(open(D / 'wc_squads.json'))
PT = {'Algeria':('Argélia','🇩🇿'),'Angola':('Angola','🇦🇴'),'Argentina':('Argentina','🇦🇷'),'Australia':('Austrália','🇦🇺'),'Austria':('Áustria','🇦🇹'),'Belgium':('Bélgica','🇧🇪'),'Bolivia':('Bolívia','🇧🇴'),'Bosnia and Herzegovina':('Bósnia','🇧🇦'),'Brazil':('Brasil','🇧🇷'),'Bulgaria':('Bulgária','🇧🇬'),'Cameroon':('Camarões','🇨🇲'),'Canada':('Canadá','🇨🇦'),'Cape Verde':('Cabo Verde','🇨🇻'),'Chile':('Chile','🇨🇱'),'China PR':('China','🇨🇳'),'Colombia':('Colômbia','🇨🇴'),'Costa Rica':('Costa Rica','🇨🇷'),'Croatia':('Croácia','🇭🇷'),'Curaçao':('Curaçao','🇨🇼'),'Czech Republic':('Tchéquia','🇨🇿'),'Czechoslovakia':('Tchecoslováquia','🇨🇿'),'DR Congo':('RD Congo','🇨🇩'),'Denmark':('Dinamarca','🇩🇰'),'East Germany':('Alemanha Oriental','🇩🇪'),'Ecuador':('Equador','🇪🇨'),'Egypt':('Egito','🇪🇬'),'El Salvador':('El Salvador','🇸🇻'),'England':('Inglaterra','🏴󠁧󠁢󠁥󠁮󠁧󠁿'),'FR Yugoslavia':('Iugoslávia','🇷🇸'),'France':('França','🇫🇷'),'Germany':('Alemanha','🇩🇪'),'West Germany':('Alemanha','🇩🇪'),'Ghana':('Gana','🇬🇭'),'Greece':('Grécia','🇬🇷'),'Haiti':('Haiti','🇭🇹'),'Honduras':('Honduras','🇭🇳'),'Hungary':('Hungria','🇭🇺'),'Iceland':('Islândia','🇮🇸'),'Iran':('Irã','🇮🇷'),'Iraq':('Iraque','🇮🇶'),'Israel':('Israel','🇮🇱'),'Italy':('Itália','🇮🇹'),'Ivory Coast':('Costa do Marfim','🇨🇮'),'Jamaica':('Jamaica','🇯🇲'),'Japan':('Japão','🇯🇵'),'Jordan':('Jordânia','🇯🇴'),'Kuwait':('Kuwait','🇰🇼'),'Mexico':('México','🇲🇽'),'Morocco':('Marrocos','🇲🇦'),'Netherlands':('Holanda','🇳🇱'),'New Zealand':('Nova Zelândia','🇳🇿'),'Nigeria':('Nigéria','🇳🇬'),'North Korea':('Coreia do Norte','🇰🇵'),'Northern Ireland':('Irlanda do Norte','🇬🇧'),'Norway':('Noruega','🇳🇴'),'Panama':('Panamá','🇵🇦'),'Paraguay':('Paraguai','🇵🇾'),'Peru':('Peru','🇵🇪'),'Poland':('Polônia','🇵🇱'),'Portugal':('Portugal','🇵🇹'),'Qatar':('Catar','🇶🇦'),'Republic of Ireland':('Irlanda','🇮🇪'),'Romania':('Romênia','🇷🇴'),'Russia':('Rússia','🇷🇺'),'Saudi Arabia':('Arábia Saudita','🇸🇦'),'Scotland':('Escócia','🏴󠁧󠁢󠁳󠁣󠁴󠁿'),'Senegal':('Senegal','🇸🇳'),'Serbia':('Sérvia','🇷🇸'),'Serbia and Montenegro':('Sérvia e Montenegro','🇷🇸'),'Slovakia':('Eslováquia','🇸🇰'),'Slovenia':('Eslovênia','🇸🇮'),'South Africa':('África do Sul','🇿🇦'),'South Korea':('Coreia do Sul','🇰🇷'),'Soviet Union':('União Soviética','🇷🇺'),'Spain':('Espanha','🇪🇸'),'Sweden':('Suécia','🇸🇪'),'Switzerland':('Suíça','🇨🇭'),'Togo':('Togo','🇹🇬'),'Trinidad and Tobago':('Trinidad e Tobago','🇹🇹'),'Tunisia':('Tunísia','🇹🇳'),'Turkey':('Turquia','🇹🇷'),'Ukraine':('Ucrânia','🇺🇦'),'United Arab Emirates':('Emirados Árabes','🇦🇪'),'United States':('Estados Unidos','🇺🇸'),'Uruguay':('Uruguai','🇺🇾'),'Uzbekistan':('Uzbequistão','🇺🇿'),'Wales':('País de Gales','🏴󠁧󠁢󠁷󠁬󠁳󠁿'),'Yugoslavia':('Iugoslávia','🇷🇸'),'Zaire':('Zaire','🇨🇩')}
# campanha: campeão, vice, 3º, 4º (fonte: histórico das Copas; 2026 conferido na imprensa em 24/12/2026)
TOP = {1950:['Uruguay','Brazil','Sweden','Spain'],1954:['West Germany','Hungary','Austria','Uruguay'],1958:['Brazil','Sweden','France','West Germany'],1962:['Brazil','Czechoslovakia','Chile','Yugoslavia'],1966:['England','West Germany','Portugal','Soviet Union'],1970:['Brazil','Italy','West Germany','Uruguay'],1974:['West Germany','Netherlands','Poland','Brazil'],1978:['Argentina','Netherlands','Brazil','Italy'],1982:['Italy','West Germany','Poland','France'],1986:['Argentina','West Germany','France','Belgium'],1990:['West Germany','Argentina','Italy','England'],1994:['Brazil','Italy','Sweden','Bulgaria'],1998:['France','Brazil','Croatia','Netherlands'],2002:['Brazil','Germany','Turkey','South Korea'],2006:['Italy','France','Germany','Portugal'],2010:['Spain','Netherlands','Germany','Uruguay'],2014:['Germany','Argentina','Netherlands','Brazil'],2018:['France','Croatia','Belgium','England'],2022:['Argentina','France','Croatia','Morocco'],2026:['Spain','Argentina','England','France']}
TIER = {**{k:78 for k in ['Brazil','Germany','West Germany','Italy','Argentina','France','Spain','England','Netherlands','Uruguay']},**{k:74 for k in ['Portugal','Belgium','Croatia','Sweden','Hungary','Czechoslovakia','Yugoslavia','Soviet Union','Poland','Mexico','Colombia','Chile','Denmark','Austria','Romania','Bulgaria','Switzerland','Serbia','Russia','Nigeria','Cameroon','Senegal','Morocco','Japan','South Korea','United States','Paraguay','Peru','Scotland','Turkey','Czech Republic','Ukraine','Norway','Ecuador']}}
def nrm(s): return re.sub(r'[^a-z ]', '', unicodedata.normalize('NFD', s).encode('ascii', 'ignore').decode().lower()).strip()
# craques (lista própria): nome (como aparece no elenco), seleção, primeiro e último ano, força
STARS = [l.split('|') for l in (D / 'stars.txt').read_text().strip().splitlines() if l and not l.startswith('#')]
def star_of(name, team, y):
  n = nrm(name)
  for nm, tm, a, b, r in STARS:
    if tm and tm != team and not (tm == 'Germany' and team == 'West Germany'): continue
    if not (int(a) <= y <= int(b)): continue
    k = nrm(nm)
    if n == k or n.endswith(' ' + k) or (len(k) > 5 and (' ' + k + ' ') in (' ' + n + ' ')): return int(r)
  return None
out = {}
for y, teams in wc.items():
  y = int(y); top = TOP.get(y, [])
  for team, t in teams.items():
    pt, flag = PT.get(team, (team, '🏳️'))
    if team in top: base = [80, 78, 77, 76][top.index(team)]
    else: base = {78:74,74:71}.get(TIER.get(team, 0), 66) - (1 if y >= 1998 else 0)
    ps = t['p']; caps = sorted([p[4] or 0 for p in ps], reverse=True); c11 = caps[min(10, len(caps) - 1)] if caps else 0
    rows = []
    for no, pos, name, age, cp, gl, cap in ps:
      if pos not in ('GK', 'DF', 'MF', 'FW') or not name: continue
      cp = cp or 0; r = base + (4 if cp >= c11 and cp > 0 else -2) + min(3, cp // 30) + (1 if cap else 0)
      if age: r += 1 if 25 <= age <= 30 else (-2 if age >= 34 else (-2 if age <= 20 else 0))
      if pos == 'FW' and gl: r += min(3, gl // 10)
      r = min(r, 88)
      s = star_of(name, team, y)
      if s: r = max(r, s - (2 if age and (age >= 34 or age <= 19) else 0))
      r = max(55, min(99, round(r)))
      rows.append([no, pos[0], name, r, 1 if s and r >= 90 else 0])
    rows.sort(key=lambda x: ({'G':0,'D':1,'M':2,'F':3}[x[1]], x[0] or 99))
    out.setdefault(str(y), []).append([pt, flag, team in ('West Germany',), rows])
json.dump({'v': 1, 'src': 'Elencos: Wikipédia (en), "YYYY FIFA World Cup squads", 24/12/2026. Força: modelo do jogo.', 'cups': out}, open(D.parent / 'modules' / 'wc089.json', 'w'), ensure_ascii=False, separators=(',', ':'))
n = sum(len(t[3]) for c in out.values() for t in c); st = sum(p[4] for c in out.values() for t in c for p in t[3])
print('jogadores', n, 'estrelas', st, 'tamanho', (D.parent / 'modules' / 'wc089.json').stat().st_size)
