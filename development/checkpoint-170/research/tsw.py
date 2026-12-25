import sys,json,time,os,re,unicodedata;sys.path.insert(0,'/tmp/t')
from net import *
nz=lambda s:re.sub('[^a-z0-9 ]','',''.join(c for c in unicodedata.normalize('NFKD',(s or '').replace('ø','o')) if not unicodedata.combining(c)).lower().replace('-',' ')).strip()
D=json.load(open('/tmp/t/lg2.json'));out='/tmp/t/tsw.json';R=json.load(open(out)) if os.path.exists(out) else {}
st={'fc','cf','afc','de','the','ac','as','rc','sc','club','united','city','real'}
Q=[]
for code in 'eng.1 esp.1 ita.1 ger.1 fra.1 por.1'.split():
  for l in D['leagues']:
    if l['code']==code:
      for t in l['teams']:
        for p in t['players']:Q.append((p['id'],p['name'],t['name'],code))
print(len(Q),flush=True);n=0
for e,name,team,code in Q:
  if e in R:continue
  t0=time.time()
  try:j=get('https://www.thesportsdb.com/api/v1/json/123/searchplayers.php?p='+urllib.parse.quote(name))
  except Exception:continue
  tk=set(nz(team).split());core=tk-st or tk;hit=None
  for r in ((j or {}).get('player') or []):
    T=set(nz(r['strTeam']).split())
    if r['strSport']=='Soccer' and r.get('strCutout') and (core<=T or (T-st and (T-st)<=tk)):hit=[name,team,code,r['strTeam'],r['strCutout']];break
  R[e]=hit;n+=1
  if n%25==0:json.dump(R,open(out,'w'),ensure_ascii=False);print(n,sum(1 for v in R.values() if v),flush=True)
  time.sleep(max(0,2.05-(time.time()-t0)))
json.dump(R,open(out,'w'),ensure_ascii=False);print('done',flush=True)
