"""2.0.28 — Escalação Misteriosa: titulares de jogos de mata-mata das Copas 1970–2022 (Fjelstul World Cup Database, CC BY-SA 4.0),
com os nomes e as bandeiras do Placar (wc089.json) quando o jogador é encontrado pela camisa e pelo sobrenome."""
import csv,json,unicodedata,re,collections
from pathlib import Path
R=Path(__file__).resolve().parents[2]
W=json.load(open(R/'checkpoint-090/modules/wc089.json'))['cups']
def nz(s):s=unicodedata.normalize('NFKD',s or '').encode('ascii','ignore').decode().lower();return re.sub(r'[^a-z ]',' ',s).split()
ST={'final':'Final','semi-finals':'Semifinal','third-place match':'Disputa do 3º lugar','quarter-finals':'Quartas de final','round of 16':'Oitavas de final','second group stage':'Segunda fase'}
M=collections.OrderedDict()
for r in csv.DictReader(open(R/'checkpoint-220/research/fjelstul_player_appearances.csv')):
  if not r['tournament_name'].endswith("Men's World Cup") or r['stage_name'] not in ST or r['starter']!='1':continue
  k=(r['match_id'],r['team_name']);e=M.setdefault(k,{'y':r['tournament_id'][3:],'st':r['stage_name'],'date':r['match_date'],'mn':r['match_name'],'team':r['team_name'],'p':[]})
  e['p'].append((r['shirt_number'],r['family_name'],r['given_name'],r['position_code']))
# time do Placar que mais casa por camisa+sobrenome
def match_team(y,ps):
  best=None;bs=0
  for t in W.get(y,[]):
    sc=0
    for no,fam,giv,pc in ps:
      f=[w for w in nz(fam) if w not in('not','applicable')]
      for q in t[3]:
        if str(q[0])==str(no) and (not f or all(w in nz(q[2]) for w in f)):sc+=1;break
    if sc>bs:bs,best=sc,t
  return best,bs
SEC={'GK':'G','DF':'D','CB':'D','SW':'D','RB':'D','LB':'D','RWB':'D','LWB':'D','MF':'M','DM':'M','CM':'M','AM':'M','RM':'M','LM':'M','FW':'F','CF':'F','SS':'F','RW':'F','LW':'F','RF':'F','LF':'F'}
SIDE={'RB':0,'RWB':0,'RM':0,'RW':0,'RF':0,'LB':2,'LWB':2,'LM':2,'LW':2,'LF':2}
PSIDE={'LD':0,'MD':0,'PD':0,'LE':2,'ME':2,'PE':2}
out=[];names={}
for k,e in M.items():
  if len(e['p'])!=11:continue
  t,sc=match_team(e['y'],e['p'])
  if not t or sc<7:continue
  opp=[x for x in e['mn'].split(' vs ') if x!=e['team']]
  # nome do adversário em português: o outro time do mesmo jogo
  XI=[]
  for no,fam,giv,pc in e['p']:
    f=[w for w in nz(fam) if w not in('not','applicable')];q=next((q for q in t[3] if str(q[0])==str(no) and (not f or all(w in nz(q[2]) for w in f))),None)
    nm=q[2] if q else (fam if giv in('not applicable','') else (giv.split()[0]+' '+fam))
    g=SEC.get(pc,q[1] if q else 'M')
    sd=SIDE.get(pc)
    if sd is None and q and q[5] and not q[5].startswith('~'):
      L=q[5].split(',');sd=PSIDE.get(L[0])
    XI.append([int(no) if no.isdigit() else 0,g,nm,1 if sd is None else sd])
  out.append({'k':k[0],'y':int(e['y']),'st':ST[e['st']],'t':t[0],'f':t[1],'vsEN':opp[0] if opp else '','x':XI})
# adversário em português: o time do Placar do outro lado do mesmo jogo
byk=collections.defaultdict(list)
for o in out:byk[o['k']].append(o)
for o in out:
  oth=[x for x in byk[o['k']] if x is not o];o['vs']=oth[0]['t'] if oth else o['vsEN'];o['vf']=oth[0]['f'] if oth else ''
  del o['vsEN']
json.dump({'src':'Fjelstul World Cup Database (CC BY-SA 4.0), titulares de mata-mata 1970–2022; nomes do Placar Perfeito.','m':out},open(R/'checkpoint-228/modules/esc228.json','w'),ensure_ascii=False,separators=(',',':'))
print(len(out),collections.Counter(o['st'] for o in out))
ex=[o for o in out if o['y']==1994 and o['st']=='Final'];print(json.dumps(ex,ensure_ascii=False)[:900])
