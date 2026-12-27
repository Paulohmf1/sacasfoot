"""packm.py <g.json (com liga em r[6])> <drops.json {clube-prefixo:[idx]}> <c.json>... : empacota lote com várias ligas"""
import json,sys,subprocess
G=json.load(open(sys.argv[1]));LG={r[0]+r[2]:r[6] for r in G};D=json.load(open(sys.argv[2]));B={}
for f in sys.argv[3:]:
  c={}
  for r in json.load(open(f)):
    i=c.get(r[2],0);c[r[2]]=i+1
    if any(r[2].startswith(k) and (v=='*' or i in v) for k,v in D.items()):continue
    B.setdefault(LG[r[0]+r[2]],[]).append(r)
json.dump({},open('/tmp/t/d0.json','w'))
for lg,R in B.items():
  json.dump(R,open(f'/tmp/t/x_{lg}.json','w'));o=subprocess.run(['python3','/tmp/t/pack.py',lg,f'x_{lg}.json','d0.json'],capture_output=True,text=True);print(o.stdout.strip() or o.stderr[-300:])
