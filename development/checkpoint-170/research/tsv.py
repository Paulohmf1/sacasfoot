import sys;sys.path.insert(0,'/tmp/t')
import crop;crop.USESEG=1
from crop import *
R=json.load(open('tsw.json'));Q=[(k,v[0],v[1],v[4].replace('/small',''),None) for k,v in R.items() if v and v[2]==sys.argv[1]]
c='/tmp/t/w_'+sys.argv[1]+'.json';O={r[0]:r for r in json.load(open(c))} if os.path.exists(c) else {}
N=many([q for q in Q if q[0] not in O])
for r in N:
  if r[4]:O[r[0]]=r
  else:print('falha',r[1:3],r[5])
json.dump(list(O.values()),open(c,'w'),ensure_ascii=False)
L=[O[q[0]] for q in Q if q[0] in O];print(len(L));T=sorted({r[2] for r in L})
from PIL import ImageDraw,ImageFont
show(L[:260],f'/tmp/t/v_{sys.argv[1]}_0.png',26,58)
if len(L)>260:show(L[260:520],f'/tmp/t/v_{sys.argv[1]}_1.png',26,58)
print([(t,sum(r[2]==t for r in L)) for t in T])
