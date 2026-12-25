import sys;sys.path.insert(0,'/tmp/t')
from crop import *
P=json.load(open('/home/claude/paulohmf1/w160/development/checkpoint-150/modules/photo150.json'));I=json.load(open('/tmp/t/inv.json'));O={b[2]:b for b in json.load(open('/tmp/t/off3.json'))};Q=[]
for x in I['pl']:
  e=str(x[2])
  if not x[2] or (x[1],x[0]) in {('Marcelo','Cruzeiro')}:continue
  if e in O:Q.append((e,x[1],x[0],O[e][4],O[e][5]))
  elif e in P['url']:Q.append((e,x[1],x[0],P['url'][e].replace('/small','') ,None))
  elif x[3] and x[3].startswith('http'):Q.append((e,x[1],x[0],x[3],None))
  elif x[3]:Q.append((e,x[1],x[0],'data',None))
R=many([q for q in Q if q[3]!='data']);bad=[r for r in R if not r[4]];print(len(R),'falhas',[(b[1],b[2],b[5]) for b in bad][:20],'data',[q[1:3] for q in Q if q[3]=='data'][:5])
R=[r for r in R if r[4]];json.dump(R,open('/tmp/t/crops.json','w'),ensure_ascii=False);print('KB',sum(len(r[4]) for r in R)//1024,'sem rosto',sum(r[5]!=1 for r in R));show([r for r in R if r[5]!=1 or r[2] in('Santos','Botafogo-SP','Ponte Preta','Grêmio','Bahia','Fluminense')],'/tmp/t/k2.png')
