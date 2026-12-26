import re,sys,json;sys.path.insert(0,'/tmp/t')
from harv import get,nz
b=get('https://internacional.com.br/equipes/masculino').replace('\\"','"');P=re.findall(r'"href":"masculino/([^"]+)".{0,140}?"src":"([^"]+)","alt":"([^"]*)"',b);print(len(P),[(a,u.split('/')[-1][:40]) for a,u,n in P])
I=json.load(open('inv.json'));O=[]
for t in I['teams']:
  if t['name']=='Internacional':
    for p in t['pl']:
      if p['ph'] or 'data:' in p['h'] or 'http' in p['h']:continue
      n=nz(p['n']);h=[x for x in P if nz(x[2])==n or nz(x[0])==n] or [x for x in P if n in nz(x[2]).split() or nz(x[2]).endswith(' '+n) or n.startswith(nz(x[2])+' ')]
      print(p['n'],p['num'],p['r'],[x[2] for x in h])
      if len(h)==1:O.append((p['e'],p['n'],'Internacional',h[0][1],None))
json.dump(O,open('int.json','w'),ensure_ascii=False)
