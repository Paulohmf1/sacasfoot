"""cg.py <g.json> <saida.json> <prefixo folha>: baixa, recorta rosto, padroniza fundo e desenha folhas por clube"""
import sys,json;sys.path.insert(0,'/tmp/t');A=sys.argv[:]
import crop;from crop import *
import seg;crop.USESEG=1
from PIL import ImageDraw
import concurrent.futures as F
BG=(38,40,47)
def get1(u):
  try:return dl(u)
  except Exception as e:return e
def one(r):
  try:
    a=Image.open(dl(r[3]))
    if a.mode in('P','LA'):a=a.convert('RGBA')
    if a.mode=='RGBA':b=Image.new('RGBA',a.size,(150,150,150,255));b.alpha_composite(a);a=b
    a=a.convert('RGB');k=min(1,900/max(a.size));s=a.resize((int(a.width*k),int(a.height*k)),Image.LANCZOS);best=None
    for bx in ((0,0,s.width,s.height),(0,0,s.width,int(s.height*.55)),(int(s.width*.2),0,int(s.width*.8),int(s.height*.45))):
      for f in seg.faces(s.crop(bx)):
        if f[3]>.55:
          v=(f[0]+bx[0],f[1]+bx[1],f[2],f[3])
          if not best or v[2]*v[3]>best[2]*best[3]*1.15:best=v
      if best and best[3]>.8:break
    if not best:return r,None,'sem rosto'
    cx,cy,w=[v/k for v in best[:3]];L=int(w*2.24);L=max(8,min(L,int((a.height-cy)/.53)));im=Image.new('RGB',(L,L),(150,150,150));im.paste(a,(int(L/2-cx),int(L*.47-cy)));lowres=w<34
    im=im.resize((448,448),Image.LANCZOS);c=seg.cut(im);o=Image.new('RGB',c.size,BG);o.paste(c,mask=c.split()[3]);b=io.BytesIO();o.resize((112,112),Image.LANCZOS).save(b,'WEBP',quality=74,method=6)
    cov=np.array(c.split()[3])[336:].mean()/255
    return r,base64.b64encode(b.getvalue()).decode(),('baixa' if lowres else '')+(' semtorso' if cov<.25 else '')
  except Exception as e:return r,None,str(e)[:60]
G=json.load(open(A[1]))
with F.ThreadPoolExecutor(6) as x:list(x.map(get1,[r[3] for r in G]))
O=[];bad=[]
for r in G:
  r,b,m=one(r)
  if b:O.append([r[0],r[1],r[2],r[3],b,m])
  if m:bad.append((r[2][:10],r[1],m))
json.dump(O,open(A[2],'w'),ensure_ascii=False);print(len(G),len(O),bad)
cl=list(dict.fromkeys(r[2] for r in O));W=17;pg=[];h=0
for c in cl:
  n=(sum(r[2]==c for r in O)+W-1)//W*98
  if not pg or h+n>1950:pg.append([]);h=0
  pg[-1].append(c);h+=n
for k,cs in enumerate(pg):
  im=Image.new('RGB',(W*86+70,sum((sum(r[2]==c for r in O)+W-1)//W*98 for c in cs)),'#111');d=ImageDraw.Draw(im);y=0
  for c in cs:
    L=[r for r in O if r[2]==c];d.text((2,y+40),c.encode('latin1','ignore').decode('latin1')[:11],fill='#fc6')
    for i,r in enumerate(L):
      x=70+i%W*86;yy=y+i//W*98;im.paste(Image.open(io.BytesIO(base64.b64decode(r[4]))).convert('RGB').resize((84,84)),(x,yy));d.text((x,yy+85),f'{i} {r[1].split()[-1][:11]}'.encode('latin1','ignore').decode('latin1'),fill='white')
    y+=(len(L)+W-1)//W*98
  im.save(f'{A[3]}_{k}.png');print(f'{A[3]}_{k}.png',im.size)
