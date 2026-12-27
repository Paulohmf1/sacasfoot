import json,sys;sys.path.insert(0,'/tmp/t')
import gen2
F='/home/claude/paulohmf1/wfotos/';A=[]
import os
for l in open(sys.argv[1]):
  r=json.loads(l)
  if r['best']<11:continue
  p=F+r['lg']+'.json';J=json.load(open(p)) if os.path.exists(p) else {}
  A+=[x+[r['lg']] for x in gen2.run(r['lg'],{r['c']:r['url']}) if x[0] not in J]
json.dump(A,open(sys.argv[2],'w'),ensure_ascii=False);print(len(A))
