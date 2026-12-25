import sys
sys.path.insert(0,'/tmp/cv4')
import json,os,io,sys,hashlib,base64,urllib.request,urllib.parse,concurrent.futures as cf
import cv2,numpy as np
from PIL import Image,ImageOps
import threading
TL=threading.local()
def det():
  if not hasattr(TL,'d'):TL.d=[cv2.CascadeClassifier(cv2.data.haarcascades+n) for n in('haarcascade_frontalface_default.xml','haarcascade_frontalface_alt2.xml')]
  return TL.d
S=112
USESEG=0
def dl(u):
  f='/tmp/t/img/k'+hashlib.md5(u.encode()).hexdigest()[:14]
  if not os.path.exists(f):
    b=urllib.request.urlopen(urllib.request.Request(urllib.parse.quote(u,safe=':/?&=%#,+@!$;~*()[]'),headers={'User-Agent':'Mozilla/5.0 Chrome/130 TaDeSacas'}),timeout=40).read();open(f,'wb').write(b)
  return f
def head(im):
  """caixa (cx, topo, lado) do rosto; usa alfa/fundo p/ achar o topo da cabeça se o detector falhar"""
  if USESEG:
    import seg
    b=Image.new('RGB',im.size,(120,120,120));b.paste(im,mask=im.split()[3]);F=[x for x in seg.faces(b) if x[3]>.5]
    if F:return F[0][0],F[0][1]-F[0][2]*.06,F[0][2]*1.12,1
  w,h=im.size;k=600/max(w,h);sm=im.resize((max(1,int(w*k)),max(1,int(h*k))));bg=Image.new('RGB',sm.size,(128,128,128));bg.paste(sm,mask=sm.split()[3]);g=cv2.cvtColor(np.array(bg),cv2.COLOR_RGB2GRAY)
  tall=h>1.35*w;H,W=g.shape
  for lim,mn in ((.30,.17),(.5,.13)) if tall else ((.55,.13),):
    for D in det():
      fs=[f for f in D.detectMultiScale(g,1.05,5,minSize=(34,34)) if f[1]+f[3]/2<H*lim and f[2]>W*mn]
      if fs:
        x,y,a,b=max(fs,key=lambda f:f[2]);return (x+a/2)/k,(y+b/2)/k,a/k,1
  # corpo inteiro ou plano aberto: tenta de novo so na parte de cima, ampliada
  t=im.crop((0,0,w,int(h*.6)));q=1100/max(t.size);t2=t.resize((int(t.width*q),int(t.height*q)));bg=Image.new('RGB',t2.size,(128,128,128));bg.paste(t2,mask=t2.split()[3]);g=cv2.cvtColor(np.array(bg),cv2.COLOR_RGB2GRAY);g=cv2.createCLAHE(2.0,(8,8)).apply(g)
  for D in det():
    fs=[f for f in D.detectMultiScale(g,1.04,6,minSize=(60,60)) if abs(f[0]+f[2]/2-g.shape[1]/2)<g.shape[1]*.25]
    if fs:
      x,y,a,b=min(fs,key=lambda f:f[1]);return (x+a/2)/q,(y+b/2)/q,a/q,1
  return w/2,0,0,0
def nobg(im):
  '''fundo claro e liso vira transparente (preenche a partir das bordas de cima)'''
  a=np.array(im)
  if a[:,:,3].min()<250:return im
  g=a[:,:,:3].copy();h,w=g.shape[:2];top=g[:max(2,h//40)].reshape(-1,3)
  if np.median(top)<205:return im
  sm=cv2.GaussianBlur(g,(0,0),1.2);m=np.zeros((h+2,w+2),np.uint8)
  pts=[(x,1) for x in range(1,w-1,max(1,w//24))]+[(1,y) for y in range(1,int(h*.6),max(1,h//16))]+[(w-2,y) for y in range(1,int(h*.6),max(1,h//16))]
  for p in pts:
    if m[p[1]+1,p[0]+1]==0 and sm[p[1],p[0]].min()>195:cv2.floodFill(sm.copy(),m,p,0,(3,3,3),(3,3,3),4|cv2.FLOODFILL_MASK_ONLY|(255<<8))
  k=m[1:-1,1:-1]
  if not .12<(k>0).mean()<.85:return im
  k=cv2.dilate(k,np.ones((3,3),np.uint8),iterations=max(1,w//400));al=255-cv2.GaussianBlur(k,(0,0),max(1,w/500));a[:,:,3]=al;return Image.fromarray(a)
MAN={('Álvaro Barreal','Santos'):(.5,.17,.16),('Thaciano','Santos'):(.468,.165,.17),('Neymar','Santos'):(.455,.17,.17),('Francis Amuzu','Grêmio'):(.493,.236,.32),('Yuri','Botafogo-SP'):(.5,.156,.115),('Élvis','Ponte Preta'):(.487,.24,.27)}
def crop(f,cut=None,who=None):
  im=ImageOps.exif_transpose(Image.open(f)).convert('RGBA');a=np.array(im)[:,:,3];mb=MAN.get(who)
  if a.min()<250 and not mb:
    ys,xs=np.where(a>40);im=im.crop((xs.min(),ys.min(),xs.max()+1,ys.max()+1))
  if not who or who[1]!='Botafogo-SP':im=nobg(im)
  a=np.array(im)[:,:,3]
  w,h=im.size;cx,cy,fw,ok=(mb[0]*w,mb[1]*h,mb[2]*w,1) if mb else head(im)
  if ok:L=fw*2.0;x0=cx-L/2;y0=cy-L*.45
  else:
    al=np.array(im)[:,:,3];row=al[:max(1,int(h*.12))];xs=np.where(row.max(0)>40)[0] if a.min()<250 else [];cx=(xs.min()+xs.max())/2 if len(xs) else w/2;L=min(w*.62,h*.34) if h>1.35*w else h*.62;x0=cx-L/2;y0=0-L*.06
  L=int(L);bgc=(38,40,47)
  if a.min()>=250:
    p=np.array(im.convert('RGB'));bgc=tuple(int(v) for v in np.median(np.concatenate([p[:6].reshape(-1,3)]),0))
  o=Image.new('RGB',(L,L),bgc);o.paste(im,(int(-x0),int(-y0)),im);o=o.resize((S,S),Image.LANCZOS);b=io.BytesIO();o.save(b,'WEBP',quality=70,method=6);return b.getvalue(),ok
def many(items):  # [(id,nome,clube,url,arq|None)]
  def one(x):
    try:b,ok=crop(x[4] or dl(x[3]),who=(x[1],x[2]));return [*x[:4],base64.b64encode(b).decode(),ok]
    except Exception as e:return [*x[:4],None,str(e)[:50]]
  with cf.ThreadPoolExecutor(1 if USESEG else 4) as ex:return list(ex.map(one,items))
def show(R,o,W=20,s=76):
  from PIL import ImageDraw,ImageFont
  F=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',9);im=Image.new('RGB',(W*s,((len(R)+W-1)//W)*(s+14)),'#111');d=ImageDraw.Draw(im)
  for i,r in enumerate(R):
    x,y=i%W*s,i//W*(s+14);im.paste(Image.open(io.BytesIO(base64.b64decode(r[4]))).resize((s-3,s-3)),(x,y));d.text((x+1,y+s-2),f'{i} {r[1][:11]}',fill='#fff' if r[5]==1 else '#f88',font=F)
  im.save(o)
