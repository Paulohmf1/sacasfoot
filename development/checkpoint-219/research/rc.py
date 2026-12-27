import json,sys,io,base64,os;sys.path.insert(0,'/tmp/t');os.chdir('/tmp/t')
import crop;from crop import *
import seg;crop.USESEG=1
import numpy as np
G=json.load(open('p27/g1.json'));c1=json.load(open('p27/cand1.json'));OK='Ricardo Silva,Renan Henrique,Gabriel Mesquita,Sávio,Fernandinho,Ricardo Graça,Kauan Lindes,Guilherme Sityá,Igor Inocêncio,André Bava,Matheus Albino,Thiago Coelho,Igor Morais,Bernardo,Juninho,Lucas Lovat,Júlio Rodrigues,Raí Natalino,Ronald Carvalho,Nassom,Miguel Bianconi,Getúlio'.split(',')
O=[];S=Image.new('RGB',(8*170,3*190),'#111')
for r in G:
  if r[1] not in OK:continue
  if r[1]=='Lucas Lovat':r[0]='225857';r[3]=next(o['img'] for o in c1 if 'IMG_2105' in o['img'])
  a=Image.open(dl(r[3])).convert('RGBA');b=Image.new('RGBA',a.size,(150,150,150,255));b.alpha_composite(a);a=b.convert('RGB');W,H=a.size
  k=min(1,1400/max(W,H));s=a.resize((int(W*k),int(H*k)));F=[f for f in seg.faces(s) if f[3]>.5]
  if r[1]=='Lucas Lovat' or not F:
    F+=[(f[0]+s.width*.2,f[1],f[2],f[3]) for f in seg.faces(s.crop((int(s.width*.2),0,int(s.width*.8),int(s.height*.4)))) if f[3]>.5]
  if r[1]=='Ronald Carvalho':
    q=s.crop((int(s.width*.3),0,int(s.width*.66),int(s.height*.8)));F=[(f[0]+s.width*.3,f[1],f[2],f[3]) for f in seg.faces(q) if f[3]>.4];print(F,s.size)
  cx,cy,w=[v/k for v in max(F,key=lambda f:f[2]*f[3])[:3]]
  L=2.24*w
  if r[2]=='Santa Cruz':L=max(1.8*w,min(L,2*(W-cx)))
  if r[1] in('Ronald Carvalho','Miguel Bianconi'):L=1.95*w
  x0=cx-L/2
  if x0+L>W:x0=W-L
  y0=cy-L*(.53 if r[2]=='Santa Cruz' else .47);L=int(L)
  im=Image.new('RGB',(L,L),(150,150,150));im.paste(a,(int(-x0),int(-y0)));im=im.resize((448,448),Image.LANCZOS);c=seg.cut(im);al=np.array(c.split()[3])
  if r[1]=='Miguel Bianconi':
    al[:372,:192]=0;al[:22]=0
  if r[1]=='Ronald Carvalho':al[:330,:88]=0;al[:330,345:]=0
  if r[1]=='Jaderson':
    from PIL import ImageEnhance;z=ImageEnhance.Brightness(c.convert('RGB')).enhance(1.35);z=z.convert('RGBA');c=z
  c=c.convert('RGBA');c.putalpha(Image.fromarray(al));o=Image.new('RGB',c.size,(38,40,47));o.paste(c,mask=c.split()[3]);o=o.resize((112,112),Image.LANCZOS);bb=io.BytesIO();o.save(bb,'WEBP',quality=74,method=6);i=len(O);S.paste(o.resize((165,165)),(i%8*170,i//8*190));O.append(r[:4]+[base64.b64encode(bb.getvalue()).decode(),''])
json.dump(O,open('p27/ok.json','w'),ensure_ascii=False);S.save('p27/ok.png');print(len(O),[r[1] for r in O])
