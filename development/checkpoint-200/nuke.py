"""Nuke em dois andares: monta uma grade única com o andar de cima à esquerda e o de baixo à direita, ligados por acessos.
Uso: python3 nuke.py <map34.json> <radar de cima.png> <radar de baixo.png> <saída.json>"""
import json,sys
from PIL import Image
d=json.load(open(sys.argv[1]))['Nuke'];up=Image.open(sys.argv[2]).convert('RGBA');lo=Image.open(sys.argv[3]).convert('RGBA')
w,h=d['w'],d['h'];x0,y0,x1,y1=d['crop'];cx=(x1-x0)/w;cy=(y1-y0)/h
o=[];k=0;s=d['rle']
while k<len(s):o+=[int(s[k])]*int(s[k+1:k+3],36);k+=3
def px(im,c,r,fx=None):
  X=int((x0+(c+.5)*cx)*1024);Y=int((y0+(r+.5)*cy)*1024);return im.getpixel((min(1023,X),min(1023,Y)))
lum=lambda p:(p[0]*3+p[1]*6+p[2])/10
U=[0]*(w*h)
for r in range(h):
  for c in range(w):
    v=o[r*w+c];
    if v==4:
      p=px(up,c,r);v=0 if p[3]<200 or lum(p)<70 else 3 if lum(p)>150 else 2
    U[r*w+c]=v
# andar de baixo: recorte em células
C0=int((490/1024-x0)/cx);C1=int((738/1024-x0)/cx);R0=int((392/1024-y0)/cy);R1=int((764/1024-y0)/cy)
gap=12;W=w+gap+(C1-C0);dx=w+gap-C0;dy=max(0,(h-(R1-R0))//2)-R0;out=[0]*(W*h)
for r in range(h):out[r*W:r*W+w]=U[r*w:r*w+w]
n=0
for r in range(R0,R1):
  for c in range(C0,C1):
    p=px(lo,c,r)
    if p[3]>250 and lum(p)>75:
      out[(r+dy)*W+c+dx]=4 if lum(p)<140 else 5;n+=1
def rle(a):
  t='';i=0
  while i<len(a):
    j=i
    while j<len(a) and a[j]==a[i] and j-i<1295:j+=1
    m=j-i;D='0123456789abcdefghijklmnopqrstuvwxyz';t+=str(a[i])+D[m//36]+D[m%36];i=j
  return t
def near(cell,floor):
  c,r=cell;b=None
  for R in range(h):
    for C in range(*floor):
      if out[R*W+C]:
        q=(C-c)**2+(R-r)**2
        if b is None or q<b[0]:b=(q,C,R)
  return b[2]*W+b[1],b[0]**.5
cell=lambda X,Y:((X/1024-x0)/cx,(Y/1024-y0)/cy);low=lambda X,Y:(cell(X,Y)[0]+dx,cell(X,Y)[1]+dy)
L=[('Rampa',(583,384),(583,398)),('Secret',(702,757),(712,752)),('Duto',(604,470),(602,488))]
links=[]
for t,a,b in L:
  A=near(cell(*a),(0,w));B=near(low(*b),(w,W));print(t,A,B);links.append([A[0],B[0],t])
F=lambda X,Y:[round(x0+low(X,Y)[0]*cx,4),round(y0+low(X,Y)[1]*cy,4)]
calls=[c for c in d['calls'] if c[2] not in('Secret','Rampa')]
calls+=[F(583,600)[:1]+[F(583,600)[1],'Bomb B']] if 0 else []
calls+=[[*F(540,480),'Janela'],[*F(670,486),'Sala de controle'],[*F(655,590),'Túnel'],[*F(560,645),'Decon'],[*F(690,682),'Secret']]
R=d['routes'];
json.dump({'crop':[x0,y0,x0+W*cx,y1],'w':W,'h':h,'rle':rle(out),'T':d['T'],'CT':d['CT'],'A':d['A'],'B':F(583,570),'routes':R,'calls':calls,'links':links,'split':w+gap//2,'lowY':[R0+dy,R1+dy]},open(sys.argv[4],'w'),ensure_ascii=False)
print('W',W,'h',h,'células de baixo',n,'desloc',dx,dy)
C=[(10,10,12),(120,130,140),(150,160,170),(190,200,205),(96,150,190),(150,185,130)]
im=Image.new('RGB',(W,h));im.putdata([C[v] for v in out])
for a,b,t in links:
  for q in(a,b):
    for i in(-2,-1,0,1,2):
      for j in(-2,-1,0,1,2):
        X=q%W+i;Y=q//W+j
        if 0<=X<W and 0<=Y<h:im.putpixel((X,Y),(255,60,60))
im.resize((W*3,h*3),0).save('/tmp/t/nk/new.png')
