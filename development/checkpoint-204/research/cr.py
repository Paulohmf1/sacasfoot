import sys,json;sys.path.insert(0,'/tmp/t')
import crop
from crop import *
try:
  import seg;crop.USESEG=1
except Exception as e:print('seg',e)
Q=json.load(open(sys.argv[1]));R=many(Q);print('falhas',[(r[1],r[2],r[5]) for r in R if not r[4]]);R=[r for r in R if r[4]];json.dump(R,open(sys.argv[2],'w'),ensure_ascii=False);print(len(R),'sem rosto',[r[1] for r in R if r[5]!=1]);show(R,sys.argv[3],14,110)
