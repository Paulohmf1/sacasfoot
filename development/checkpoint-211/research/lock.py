"""tira foto cujo arquivo traz nome de outra pessoa, em clube que nomeia arquivos"""
import sys,json,re;sys.path.insert(0,'/tmp/t')
from urllib.parse import unquote
from harv import nz
for f in sys.argv[1:]:
  R=json.load(open(f));K=[]
  for c in dict.fromkeys(r[2] for r in R):
    q=[r for r in R if r[2]==c]
    def st(r):
      fn=re.sub(r'([a-z])(\d)',r'\1 \2',nz(unquote(r[3].split('?')[0].split('/')[-1]).rsplit('.',1)[0]));me=[m for m in nz(r[1]).split() if len(m)>2];j=fn.replace(' ','')
      return any(m in j or (len(m)>5 and m[:5] in j) for m in me),[z for z in fn.split() if len(z)>4 and z.isalpha()]
    S=[st(r) for r in q];ok=sum(s[0] for s in S)
    com={}
    for s in S:
      for z in set(s[1]):com[z]=com.get(z,0)+1
    for r,s in zip(q,S):
      if ok>=.6*len(q) and not s[0] and [z for z in s[1] if com[z]==1]:print('fora',c,r[1],r[3].split('/')[-1][:50]);continue
      K.append(r)
  json.dump(K,open(f,'w'),ensure_ascii=False);print(f,len(R),'→',len(K))
