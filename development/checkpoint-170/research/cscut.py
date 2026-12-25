import sys;sys.path.insert(0,'/tmp/t')
import seg
from crop import *
S2=168
def bust(f,who=None,ev=False):
  im=ImageOps.exif_transpose(Image.open(f)).convert('RGBA')
  if ev:
    # corta em volta do rosto antes de recortar a pessoa
    F=seg.faces(im);F=[x for x in F if x[3]>.45]
    if not F:return None,0
    cx,cy,fw,_=F[0]
    w,h=im.size;r=fw*2.4;im=im.crop((X:=int(max(0,cx-r)),Y:=int(max(0,cy-fw*1.7)),int(min(w,cx+r)),int(min(h,cy+fw*2.6))));cx-=X;cy-=Y;im=seg.cut(im);L=int(fw*2.5);o=Image.new('RGBA',(L,L),(0,0,0,0));o.paste(im,(int(L/2-cx),int(L*.42-cy)));o=o.resize((S2,S2),Image.LANCZOS);b=io.BytesIO();o.save(b,'WEBP',quality=66,alpha_quality=70,method=6);return b.getvalue(),1
  a=np.array(im)[:,:,3]
  if a.min()<250:
    ys,xs=np.where(a>40);im=im.crop((xs.min(),ys.min(),xs.max()+1,ys.max()+1))
  cx,cy,fw,ok=head(im);w,h=im.size
  if not ok:cx,cy,fw=w/2,h*.13,h*.13
  L=int(fw*2.7);o=Image.new('RGBA',(L,L),(0,0,0,0));o.paste(im,(int(L/2-cx),int(L*.40-cy)));o=o.resize((S2,S2),Image.LANCZOS);b=io.BytesIO();o.save(b,'WEBP',quality=66,alpha_quality=70,method=6);return b.getvalue(),ok
def sheet2(R,o,W=16,s=92):
  from PIL import ImageDraw,ImageFont
  F=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',9);im=Image.new('RGB',(W*s,((len(R)+W-1)//W)*(s+12)),'#2a3040');d=ImageDraw.Draw(im)
  for i,(n,t,b,ok) in enumerate(R):
    x,y=i%W*s,i//W*(s+12)
    if b:p=Image.open(io.BytesIO(b)).resize((s-2,s-2));im.paste(p,(x,y),p)
    d.text((x+1,y+s-1),f'{n} {t}'[:16],fill='#fff' if ok else '#f66',font=F)
  im.save(o)
if __name__=='__main__':
  OLD={'1eeR','H4SAN4TOR','clax','sowalio','z1k4'};V={'apEX','flameZ','ropz','mezii','ZywOo'}
  Q=json.load(open('/tmp/t/csq.json'));N=json.load(open('/tmp/t/lpneed.json'));M=json.load(open('/tmp/t/lpfiles.json'));R=[]
  A=[] if len(sys.argv)>1 else [(q[1],q[2],q[4],False) for q in Q if q[1] not in V];B=[(n,v[0],'/tmp/t/'+M[v[2]],True) for n,v in N.items() if v[2] in M and n not in OLD]
  for n,t,f,ev in A+B:
    try:b,ok=bust(f,None,ev)
    except Exception as e:print(n,e);b,ok=None,0
    R.append((n,t,b,ok))
  A and sheet2(R[:len(A)],'/tmp/t/x0.png');sheet2(R[len(A):],'/tmp/t/x1.png');import pickle;pickle.dump(R,open('/tmp/t/csb'+('2' if len(sys.argv)>1 else '')+'.pkl','wb'))
  print(len(A),len(B),sum(len(r[2] or b'') for r in R)//1024,'KB')
