"""Descarta foto cuja camisa não combina com a de nenhum companheiro (camisa do clube anterior)."""
import sys;sys.path.insert(0,'/tmp/t')
from crop import *
LG=json.load(open('/tmp/t/lg2.json'));GK={str(p['id']) for l in LG['leagues'] for t in l['teams'] for p in t['players'] if str(p.get('pos') or p.get('role') or '')[:1] in 'G'}
def feat(b):
  a=np.array(Image.open(io.BytesIO(base64.b64decode(b))).convert('RGB')).astype(int);r=a[90:112];m=(np.abs(r-np.array([38,40,47])).sum(2)>26)
  hs=cv2.cvtColor(r.astype(np.uint8),cv2.COLOR_RGB2HSV).astype(int)
  # pele: tira tom alaranjado de saturação média
  sk=(hs[:,:,0]<17)&(hs[:,:,1]>55)&(hs[:,:,1]<165)&(hs[:,:,2]>70);m&=~sk;h=hs[m];H=np.zeros(16)
  if len(h)<60:return None
  for hh,s,v in h[::2]:
    i=0 if v<62 else 1 if s<52 and v>175 else 2 if s<52 else 3+min(11,hh//15)
    H[i]+=1
  return H/H.sum()
def filt(L):
  T={};F={r[0]:feat(r[4]) for r in L}
  for r in L:T.setdefault(r[2],[]).append(r)
  bad=[]
  for t,R in T.items():
    for r in R:
      f=F[r[0]]
      if f is None:continue
      n=sum(1 for q in R if q is not r and F[q[0]] is not None and np.minimum(f,F[q[0]]).sum()>.5)
      if r[0] not in GK and n<max(3,round(len(R)*.2)):bad.append(r[0])
  return bad
if __name__=='__main__':
  print(len(GK))
  for c in sys.argv[1:]:
    L=json.load(open(f'/tmp/t/w_{c}.json'));b=set(filt(L));print(c,len(L),'descartadas',len(b));json.dump(sorted(b),open(f'/tmp/t/bad_{c}.json','w'));show([r for r in L if r[0] in b],f'/tmp/t/bad_{c}.png',26,58);show([r for r in L if r[0] not in b],f'/tmp/t/ok_{c}.png',29,52)
