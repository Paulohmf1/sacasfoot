import sys,json,time,os,re,unicodedata;sys.path.insert(0,'/tmp/t')
from net import *
P=json.load(open('/tmp/t/o/players.json'));keep,_=json.load(open('/tmp/t/vet1.json'));A,I,B,J=json.load(open('/tmp/t/sq5.json'));C=json.load(open('/tmp/t/cartola.json'));MB=json.load(open('/tmp/t/matchbr.json'))
nz=lambda s:re.sub('[^a-z0-9 ]','',''.join(c for c in unicodedata.normalize('NFKD',s or '') if not unicodedata.combining(c)).lower().replace('-',' ')).strip()
sl={'Flamengo':'flamengo','Palmeiras':'palmeiras','Cruzeiro':'cruzeiro','Fluminense':'fluminense','Bahia':'bahia','Athletico-PR':'atletico-pr','Santos':'santos','RB Bragantino':'bragantino','Vasco':'vasco','Atlético Mineiro':'atletico-mg','São Paulo':'sao-paulo','Corinthians':'corinthians','Coritiba':'coritiba','Vitória':'vitoria','Mirassol':'mirassol','Grêmio':'gremio','Botafogo':'botafogo','Internacional':'internacional','Remo':'remo','Chapecoense':'chapecoense'}
cs={v['id']:v['slug'] for v in C['clubes'].values()};ca={}
for a in C['atletas']:ca.setdefault(cs.get(a['clube_id']),[]).append((nz(a['apelido']),a['nome']))
Q=[]
for x in P:
  e=str(x[3]);u=x[4] or ''
  if not x[3] or e in keep or any(h in u for h in('palmeiras.com','saopaulofc','gremio')):continue
  N=[]
  if e in A and A[e][1]:N.append(re.sub(r' ?\(.*','',A[e][1].split('#')[0]))
  c=[n for a,n in ca.get(sl.get(x[0]),[]) if a==nz(x[1])] or [n for a,n in ca.get(sl.get(x[0]),[]) if set(nz(x[1]).split())<=set(nz(n).split()) and len(nz(x[1]).split())>1]
  if len(c)==1:N.append(c[0])
  if e in MB:N+=[MB[e].get('lp'),MB[e].get('l')]
  if e in B and B[e][1]:N.append(re.sub(r' ?\(.*','',B[e][1]))
  N=[n for n in dict.fromkeys(N) if n and nz(n)!=nz(x[1]) and len(n.split())>1][:3]
  if N:Q.append((e,x[1],x[0],N))
print(len(Q),sum(len(q[3]) for q in Q),flush=True);out='/tmp/t/tsdb3.json';R=json.load(open(out)) if os.path.exists(out) else {}
st={'fc','ec','sc','ac','de','do','da'}
for i,(e,n,c,N) in enumerate(Q):
  if e in R:continue
  R[e]=None;tt=set(nz(c.split('-')[0]).split())-st
  for q in N:
    t0=time.time()
    try:j=get('https://www.thesportsdb.com/api/v1/json/123/searchplayers.php?p='+urllib.parse.quote(q))
    except Exception:j=None
    time.sleep(max(0,2.05-(time.time()-t0)));hit=None
    for r in ((j or {}).get('player') or []):
      T=set(nz(r['strTeam']).split());ok='mineiro' in T if c=='Atlético Mineiro' else tt<=T
      if r['strSport']=='Soccer' and ok:hit=[n,c,r['strPlayer'],r['strTeam'],r.get('strCutout'),r.get('strPosition')];break
    if hit:R[e]=hit;break
  if i%15==0:json.dump(R,open(out,'w'),ensure_ascii=False);print(i,sum(1 for v in R.values() if v and v[4]),flush=True)
json.dump(R,open(out,'w'),ensure_ascii=False);print('done',len(R),sum(1 for v in R.values() if v and v[4]),flush=True)
