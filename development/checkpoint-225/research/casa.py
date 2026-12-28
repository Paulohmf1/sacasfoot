import json,unicodedata,subprocess,urllib.parse as q,re,concurrent.futures as F
from listas import L,X
from base2 import ID
n=lambda s:re.sub(r'[^a-z ]','',unicodedata.normalize('NFD',s.lower()).encode('ascii','ignore').decode().replace('-',' ')).split()
E=json.load(open('espn.json'))
def J(u):
  try:return json.loads(subprocess.run(['curl','-s','--compressed','-m','25',u],capture_output=True).stdout)
  except Exception:return {}
S={'GOL':'G','LD':'D','LE':'D','ZAG':'D','VOL':'M','MC':'M','MEI':'M','PD':'F','PE':'F','CA':'F'}
def casa(nm,c,pos):
  a=n(nm);r=[]
  for p in E[c]:
    if not p['n']:continue
    for v in(p['n'],p['full']or''):
      b=n(v)
      if a and all(any(x==y or(len(x)>4 and y.startswith(x)) for y in b) for x in a) and (len(a)>1 or b[0]==a[0] or b==a or a[0] in b):
        ok=p['pos']==S[pos];r.append((0 if b==a else 1,0 if ok else 1,p));break
  r.sort(key=lambda x:(x[1],x[0]));g=[x for x in r if x[1]==0] or [x for x in r if S[pos]!='G' and x[2]['pos']!='G' and len(a)>1]
  return g
def busca(nm,pos,age):
  o=[]
  for x in J('https://site.web.api.espn.com/apis/search/v2?limit=12&type=player&query='+q.quote(nm)).get('results',[]):
    for c in x['contents']:
      if c.get('sport')!='soccer':continue
      if not all(t in n(c['displayName']) for t in n(nm)):continue
      i=c['uid'].split('a:')[-1];a=J(f'https://site.web.api.espn.com/apis/common/v3/sports/soccer/athletes/{i}').get('athlete',{})
      if a.get('citizenship') not in(None,'Brazil','Colombia','Argentina','Uruguay','Venezuela'):continue
      o.append((i,c['displayName'],a.get('age'),(a.get('position')or{}).get('abbreviation'),(a.get('team')or{}).get('displayName')))
  g=[x for x in o if (x[3] in(None,'-') or x[3]==S[pos]) and (not age or not x[2] or abs(x[2]-age)<=1)]
  return g
R={};T=[]
for c,v in L.items():
  t,ps=v.split('|');R[c]=dict(tec=t,p=[])
  for s in ps.split(','):
    a=s.split(':');T.append((c,a[0],a[1],int(a[2]) if len(a)>2 else None))
def um(x):
  c,nm,pos,age=x;g=casa(nm,c,pos)
  if len(g)>=1:p=g[0][2];return x,dict(id=p['id'],age=age or p['age'],src='clube',cand=len(g),en=p['n'],num=p['num'])
  b=busca(nm,pos,age) if len(n(nm))>1 or age else []
  if len(b)==1:return x,dict(id=b[0][0],age=age or b[0][2],src='busca',cand=1,en=b[0][1]+' / '+str(b[0][4]),num=None)
  return x,dict(id=None,age=age,src='-',cand=len(b),en=str(b[:3]),num=None)
with F.ThreadPoolExecutor(6) as ex:
  for (c,nm,pos,age),d in ex.map(um,T):R[c]['p'].append(dict(name=nm,pos=pos,**d))
json.dump(R,open('casa.json','w'),ensure_ascii=False)
for c in R:
  P=R[c]['p'];print('##',c,len(P),'sem id',sum(not p['id'] for p in P),'sem idade',sum(not p['age'] for p in P));print('  ',' | '.join(f"{p['name']}={p['en']} {p['age']} [{p['src']}{p['cand']}]" for p in P if p['src']!='-' ));print('   SEM:',[(p['name'],p['age'],p['en'][:110]) for p in P if p['src']=='-'])
