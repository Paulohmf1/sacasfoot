"""pack.py <liga> <c.json,...> <drop.json> : soma ao pacote da liga e atualiza index"""
import sys,json,hashlib,os
F='/home/claude/paulohmf1/wfotos/';lg=sys.argv[1];D=json.load(open(sys.argv[3])) if len(sys.argv)>3 else {}
I=json.load(open(F+'index.json'));p=F+lg+'.json';P=json.load(open(p)) if os.path.exists(p) else {};a=len(P);S=json.load(open('/tmp/t/fontes_all.json')) if os.path.exists('/tmp/t/fontes_all.json') else {}
for f in sys.argv[2].split(','):
  R=json.load(open('/tmp/t/'+f));c={}
  for r in R:
    i=c.get(r[2],0);c[r[2]]=i+1
    if any(r[2].startswith(k) and i in v for k,v in D.items()):continue
    P[r[0]]=r[4];S[r[0]]=[r[1],r[2],r[3]]
s=json.dumps(P,separators=(',',':'));open(p,'w').write(s);I[lg]=hashlib.sha1(s.encode()).hexdigest()[:8];json.dump(I,open(F+'index.json','w'));json.dump(S,open('/tmp/t/fontes_all.json','w'),ensure_ascii=False,indent=0);print(lg,a,'→',len(P),len(s)//1024,'KB')
