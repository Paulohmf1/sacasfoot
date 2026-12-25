import re,json
from lp import q
D=json.load(open('csinv.json'));P=[x[1] for x in D['p']];T=[x[0] for x in D['t']]
TN={'BETBOOM':'BetBoom Team','magic':'MAGIC','Envy':'Team Envy','HOTU':'HOTU','M80':'M80','B8':'B8','BIG':'BIG','PRIVATE':'PRIVATE','SAW':'SAW (team)','KOI':'Movistar KOI','BBL':'BBL Esports','K27':'K27','NRG':'NRG','1win':'1win'}
def pages(ts):
  import os
  O=json.load(open('lpcache.json')) if os.path.exists('lpcache.json') else {}
  ts=[t for t in ts if t not in O]
  for i in range(0,len(ts),40):
    j=q(action='query',prop='revisions',rvprop='content',rvslots='main',titles='|'.join(ts[i:i+40]),redirects='1')['query']
    mp={}
    for k in ('normalized','redirects'):
      for r in j.get(k,[]):mp[r['from']]=r['to']
    c={p['title']:(p.get('revisions') or [{}])[0].get('slots',{}).get('main',{}).get('content') for p in j['pages']}
    for t in ts[i:i+40]:
      u=t
      for _ in range(4):u=mp.get(u,u)
      O[t]=(u,c.get(u))
    json.dump(O,open('lpcache.json','w'),ensure_ascii=False);print(len(O),flush=True)
  return O
def f(c,k):
  m=re.search(r'\|\s*'+k+r'\s*=\s*([^\n]*)',c or '');return m.group(1).strip() if m else ''
if __name__=='__main__':
  R=pages(P);json.dump(R,open('lpp.json','w'),ensure_ascii=False)
  tm=pages([TN.get(t,t) for t in T]);json.dump({t:tm[TN.get(t,t)] for t in T},open('lpt.json','w'),ensure_ascii=False)
  bad=[]
  for t,n,*_ in D['p']:
    u,c=R[n]
    if not c or 'nfobox player' not in c:bad.append((t,n,u,(c or 'NADA')[:60].replace('\n',' ')))
  print(len(bad),bad)
  print('times',[ (t,v[0],(v[1] or 'NADA')[:40]) for t,v in json.load(open('lpt.json')).items() if not v[1] or 'nfobox team' not in v[1].lower()])
  print('sem imagem',[n for t,n,*_ in D['p'] if R[n][1] and 'nfobox player' in R[n][1] and not f(R[n][1],'image')])
  print('time difere',[(t,n,f(R[n][1],'team')) for t,n,*_ in D['p'] if R[n][1] and 'nfobox player' in R[n][1] and re.sub('[^a-z0-9]','',f(R[n][1],'team').lower()).replace('team','').replace('esports','')!=re.sub('[^a-z0-9]','',t.lower()).replace('team','').replace('esports','')])
