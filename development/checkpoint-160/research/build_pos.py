import json,re,unicodedata,sys
import os
H=os.path.dirname(os.path.abspath(__file__))
d=json.load(open(H+'/wiki_posicoes.json'))['backup']['data'];T,P=d['T'],d['P']
T2,P2={}, {}
try:
  e=json.load(open(H+'/wiki_posicoes_en_brasil.json'));T2,P2=e['T'],e['P']
except Exception:pass
pool=json.load(open(H+'/pool_leilao.json'))
nz=lambda s:''.join(c for c in unicodedata.normalize('NFKD',s) if not unicodedata.combining(c)).lower()
GRP={'GOL':'G','ZAG':'D','LD':'D','LE':'D','VOL':'M','MC':'M','MEI':'M','MD':'M','ME':'M','PD':'F','PE':'F','CA':'F'}
RULES=[ # (regex, codes or generic marker)
 (r'goleiro|goalkeeper|guarda-redes',['GOL']),
 (r'right[ -]?wing[ -]?back|ala[- ]direit',['LD','MD']),(r'left[ -]?wing[ -]?back|ala[- ]esquerd',['LE','ME']),(r'wing[ -]?back|\bala\b',['LD','LE']),
 (r'right[ -]?back|lateral[- ]?direit|lateral-direto',['LD']),(r'left[ -]?back|lateral[- ]?esquerd',['LE']),(r'full[ -]?back|\blateral\b',['LD','LE']),
 (r'cent(re|er|ral)[ -]?(back|defender)|zagueiro|defesa central|sweeper|libero',['ZAG']),
 (r'defensive[ -]?midfield|volante|médio defensivo|holding',['VOL']),
 (r'attacking[ -]?midfield|meia[- ]?(armador|atacante|ofensivo)|médio[- ]ofensivo|playmaker|meia-armador',['MEI']),
 (r'right[ -]?midfield|meia[- ]direit',['MD']),(r'left[ -]?midfield|meia[- ]esquerd',['ME']),(r'wide[ -]?midfield',['MD','ME']),
 (r'cent(re|er|ral)[ -]?midfield|box[- ]to[- ]box|meio[- ]campista central',['MC']),
 (r'right[ -]?wing(er)?\b|ponta[- ]direit|extremo[- ]direit',['PD']),(r'left[ -]?wing(er)?\b|ponta[- ]esquerd|extremo[- ]esquerd',['PE']),(r'\bwinger\b|\bponta\b|ponteiro|extremo',['PE','PD']),
 (r'second striker|segundo atacante|shadow striker',['CA','MEI']),
 (r'cent(re|er)[ -]?forward|striker|centroavante|centro-avante|avançado-centro|ponta de lança',['CA']),
 (r'\bmeia\b',['MC','MEI']),
 (r'midfielder|meio[- ]?campista|meio-campo|médio',['*M']),(r'forward|atacante|avançado',['*F']),(r'defender|defensor|zagueiro',['*D']),
]
def parse(txt):
  txt=re.sub(r'<ref[^>]*?/>|<ref.*?(</ref>|$)','',txt or '',flags=re.S);parts=[]
  links=re.findall(r'\[\[(?:[^|\]]*\|)?([^\]]+)\]\]',txt)
  chunks=links if links else re.split(r',|/| e | ou | and | or ',re.sub(r"[{}\[\]']",'',txt))
  out=[]
  for ch in chunks:
    c=nz(ch.strip())
    for rx,codes in RULES:
      if re.search(rx,c):
        for x in codes:
          if x not in out:out.append(x)
        break
  return out
def resolve(codes,pos,g):
  spec=[c for c in codes if not c.startswith('*')]
  res=list(spec)
  for c in codes:
    if c.startswith('*'):
      grp=c[1]
      if any(GRP[x]==grp for x in spec):continue
      if pos and GRP.get(pos)==grp:res.append(pos)
      else:res+={'M':['MC','VOL','MEI'],'F':['CA','PE','PD'],'D':['ZAG','LD','LE']}[grp]
  if pos and pos not in res and res and GRP.get(pos)==GRP.get(res[0]) and len(res)<3:res.append(pos)
  out=[];[out.append(x) for x in res if x not in out]
  return out[:4]
OUT={};stat={'data':0,'none':0}
for lg,v in pool.items():
  for x in v:
    key=x['n']+'|'+x['t'].strip()
    if x['g']=='G':continue
    codes=[]
    for TT,PP in ((T,P),(T2,P2)):
      t=TT.get(x['n']+'|'+x['t'].strip()) or TT.get(x['n']+'|'+x['t'])
      if t:codes+= [c for c in parse(PP.get(t[0]+':'+t[1],'')) if c not in codes]
    codes=[c for c in codes if c!='GOL']
    # prefer specific from any language; generic markers only if no specific in that group
    # se a Wikipédia não tem nenhuma posição do setor do jogador (G/D/M/F do elenco), a página casada provavelmente é outra pessoa: descarta;
    # e corta posições a dois setores de distância (zagueiro para quem é atacante e vice-versa)
    O='DMF'
    if x['g'] in O and codes:
      gs=[(c[1] if c.startswith('*') else GRP.get(c)) for c in codes]
      if x['g'] not in gs:codes=[]
      else:codes=[c for c,g in zip(codes,gs) if g is None or abs(O.index(g)-O.index(x['g']))<2]
    r=resolve(codes,x.get('pos'),x['g'])
    if r:OUT[key]=r;stat['data']+=1
    else:stat['none']+=1
json.dump(OUT,open(sys.argv[1],'w'),ensure_ascii=False,separators=(',',':'))
print(stat)
for k in ['Alan Patrick|Internacional','Bruno Henrique|Flamengo','Gerson|Cruzeiro','Bukayo Saka|Arsenal','Pedri|Barcelona','Giorgian de Arrascaeta|Flamengo','Kylian Mbappé|Real Madrid']:print(k,OUT.get(k))
