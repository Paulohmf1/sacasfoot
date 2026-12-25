import json,sys
sys.path.insert(0,'/tmp/m110')
from match import nz,toks
d=json.load(open('/tmp/m110/br.json'))['backup']['data'];br=d['br'];pi=d['pi']
A=json.load(open('/tmp/brall.json'));o=json.load(open('/home/claude/h70/development/checkpoint-110/modules/photos110.json'))
idx={}
for ns,cl,img in br:
  for n in set(ns.split('|')):idx.setdefault(nz(n),[]).append((toks(cl),img))
add=0;per=[0]*5;tot=[0]*5
for n,t,dv in A:
  k=n+'|'+t;tot[dv]+=1
  if k not in o:
    c=idx.get(nz(n),[]);tt=toks(t);good=[i for ct,i in c if ct&tt]
    pick=good[0] if good else (c[0][1] if len(c)==1 and len(nz(n).split())>=2 else None) or pi.get(n)
    if pick:o[k]=pick;add+=1
  if k in o:per[dv]+=1
print('added',add,[f'{a}/{b}' for a,b in zip(per,tot)],len(o))
json.dump(o,open('/home/claude/h70/development/checkpoint-110/modules/photos110.json','w'),ensure_ascii=False,separators=(',',':'))
