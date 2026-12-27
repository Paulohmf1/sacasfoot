import sys,re,json,html;sys.path.insert(0,'/tmp/t')
from harv import get,nz
import crop;from crop import *
import seg;crop.USESEG=1
b=get('https://www.bocajuniors.com.ar/futbol-masculino');P=[]
ms=list(re.finditer(r'deporte_card-name"><div>([^<]*)</div><div class="deporte_card-title">([^<]*)</div></div><div class="deporte_numero">(\d*)',b))
for i,m in enumerate(ms):
  lo=ms[i-1].end() if i else max(0,m.start()-9000);hi=ms[i+1].start() if i+1<len(ms) else m.end()+9000
  B=re.findall(r'<img[^>]*?src="([^"]*obs[^"]*)"',b[lo:m.start()]);A=re.findall(r'<img[^>]*?src="([^"]*obs[^"]*)"',b[m.end():hi]);P.append((nz(html.unescape(m[1]+' '+m[2])),m[3],B,A))
print(len(P),[(p[0],p[1],len(p[2]),len(p[3])) for p in P[:4]],len(P[-1][3]))
D=json.load(open('lg2.json'));T=[t for l in D['leagues'] if l['code']=='arg.1' for t in l['teams'] if t['name']=='Boca Juniors'][0];Q=[];un=[]
for p in T['players']:
  n=nz(p['name']).split();h=[x for x in P if set(n)<=set(x[0].split())] or [x for x in P if n[-1] in x[0].split() and x[0][0]==n[0][0]]
  if len(h)==1 and h[0][3]:Q.append((str(p['id']),p['name'],'Boca Juniors',h[0][3][0] ,None));print(p['name'],p.get('num'),h[0][:2],end=' ; ')
  else:un.append(p['name'])
print('\nfora',un);R=[r for r in many(Q)];print([(r[1],r[5]) for r in R if not r[4]]);R=[r for r in R if r[4]];json.dump(R,open('bocac.json','w'));show(R,'boca.png',14,110)
