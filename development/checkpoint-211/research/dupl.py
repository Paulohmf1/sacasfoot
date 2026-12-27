import json,collections
S=json.load(open('/tmp/t/fontes_all.json'));F='/home/claude/paulohmf1/wfotos/';I=json.load(open(F+'index.json'))
W={k:json.load(open(F+k+'.json')) for k in I if k!='kits'};print('total',sum(map(len,W.values())))
D=json.load(open('/tmp/t/lg2.json'))['leagues'];c=collections.defaultdict(list)
for l in D:
  for t in l['teams']:
    for p in t['players']:c[str(p['id'])].append((l['code'],t['name'],p['name']))
for i,L in c.items():
  if len({x[1] for x in L})>1 and any(i in W.get(x[0],{}) for x in L):print(i,L,'foto de',S.get(i,['?','?'])[1],[k for k in W if i in W[k]])
