import re,sys,json;sys.path.insert(0,'/tmp/t')
import gen2
S={}
for f in sys.argv[2:]:
  for l in open(f):
    m=re.match(r'(\S+) (.+) (\d+) (https?://\S+) (\d+)$',l.strip())
    if m and int(m[3])>=11:S.setdefault(m[1],{})[m[2]]=m[4]
A=json.load(open(sys.argv[1])) if False else {}
for lg,c in S.items():A[lg]=gen2.run(lg,c,f'/tmp/t/h_{lg}.json')
print({k:len(v) for k,v in A.items()})
