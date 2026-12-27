import json,re,sys;sys.path.insert(0,'/tmp/t')
import m3;from m3 import *
m3.BAD=re.compile(BAD.pattern+'|icon-select|select-arrow',re.I)
R=[r for r in json.load(open('m3.json')) if r[2] not in('Rio Ave','Talleres (Córdoba)','Rosario Central')]
DROP={('Moreirense','Rodrigo Bernardino Soares'),('Racing Club','Bautista Perez'),('Racing Club','Ezequiel Pérez')}
R=[r for r in R if (r[2],r[1]) not in DROP]
D=json.load(open('lg2.json'));T={t['name']:t for l in D['leagues'] if l['code'] in('por.1','arg.1') for t in l['teams']}
C=cand('Rio Ave')
for p in T['Rio Ave']['players']:
  n=nz(p['name']);h=[x for x in C if re.search(r'(^| )'+n+r' (guarda redes|defesa|medio|avancado)( \w+)?$',x['b'])]
  if h:R.append([p['id'],p['name'],'Rio Ave',h[0]['u'],9,p.get('num'),'',h[0]['f'],h[0]['b'][-30:],''])
C=cand('Talleres (Córdoba)');seen={}
for x in C:
  if x['s']:seen.setdefault(x['s'],[]).append(x['u'])
print({k:[u.split('/uploads/')[-1][-40:] for u in v[:5]] for k,v in list(seen.items())[:4]})
for p in T['Talleres (Córdoba)']['players']:
  n=nz(p['name'])
  for s,v in seen.items():
    if s==n:
      f=[u for u in v if re.search(r'frent',u,re.I)] or v[:1];R.append([p['id'],p['name'],'Talleres (Córdoba)',f[0],9,p.get('num'),'',f[0].split('/')[-1],'',s])
bad=[]
for r in R:
  k=[int(x) for x in re.findall(r'\b\d{1,2}\b',r[7][:3]+' '+(r[8] if r[2] not in('Rio Ave',) else ''))]
  if r[5] and k and int(r[5]) not in k:bad.append((r[2][:9],r[1],r[5],r[7][:20],r[8][:22]))
print(len(R),'número diferente:',bad)
json.dump(R,open('m4.json','w'),ensure_ascii=False)
