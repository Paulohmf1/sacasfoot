import sys,json;sys.path.insert(0,'/tmp/t')
import crop;from crop import *
from harv import *
import seg;crop.USESEG=1
Q=[tuple(q) for q in json.load(open('mh2.json'))];H=json.load(open('harv.json'));DROP={'Luís Gustavo','Wallysson Da Silva','Lucas Vinicius Bugs','Patrick de Paula','Kauã Fernandes'};N=[]
for e,n,c,u,_ in Q:
  if n in DROP:continue
  if (n,c)==('Índio','Náutico'):
    u=[r[1] for r in H[c] if 'LEO-INDIO' in r[1]][0];u=re.sub(r'-\d+x\d+(?=\.\w+$)','',u)
  f=None
  if c=='Novorizontino':
    a=Image.open(dl(u)).convert('RGB');f='/tmp/t/img/nv'+e+'.png';a.crop((0,0,a.width//2,a.height)).save(f)
  if n.startswith('Pedro Henrique Fr'):
    a=Image.open(dl(u));f='/tmp/t/img/pd.png';a.crop((0,0,a.width,int(a.height*.42))).save(f)
  N.append((e,n,c,u,f))
I=json.load(open('inv.json'))
for t in I['teams']:
  if t['name']=='Náutico':
    for p in t['pl']:
      if p['n']=='Gabriel Índio':N.append((p['e'],p['n'],'Náutico',[re.sub(r'-\d+x\d+(?=\.\w+$)','',r[1]) for r in H['Náutico'] if '/INDIO' in r[1]][0],None))
json.dump(N,open('mh3.json','w'),ensure_ascii=False)
