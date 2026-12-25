"""Texturas de uniforme das Séries A e B embutidas (KITIMG170: b|l|r + nome → png). Baixadas uma a uma do Commons (respeitar 429)."""
import json,hashlib,os,base64,io,sys
sys.path.insert(0,'/tmp/cv4')
from PIL import Image
K=json.load(open('/home/claude/paulohmf1/w160/development/checkpoint-150/modules/kits150.json'));I=json.load(open('/tmp/t/inv.json'));O={};n=m=0
def gola(im,base):
  '''o branco de fora, na abertura do pescoço, vira o lado de dentro da gola'''
  px=im.load();w,h=im.size;st=[(w//2,0)];seen=set();wh=lambda c:min(c[:3])>246 and c[3]>200
  if not wh(px[w//2,0]):return im
  while st:
    x,y=st.pop()
    if (x,y) in seen or not(0<=x<w and 0<=y<h) or not wh(px[x,y]):continue
    seen.add((x,y));st+=[(x+1,y),(x-1,y),(x,y+1),(x,y-1)]
    if len(seen)>260 or y>17:return im
  v=int(base,16);c=tuple(int(q*.42+18) for q in(v>>16,v>>8&255,v&255))+(255,)
  for q in seen:px[q]=c
  return im
AB=list(dict.fromkeys(x[0] for x in I['pl'] if x[2]))
for c in AB:
  for k in K.get(c,[]):
    if k:
      for i,p in ((1,'body'),(3,'left_arm'),(5,'right_arm')):
        if k[i]:
          f=('Kit_'+p+k[i]+'.png').replace(' ','_');q='/tmp/t/kit/'+hashlib.md5(f.encode()).hexdigest()
          if os.path.exists(q):
            im=Image.open(q).convert('RGBA');im=gola(im,k[0]) if p=='body' else im;b=io.BytesIO();im.quantize(64,method=2).save(b,'PNG');r=open(q,'rb').read();d=b.getvalue();O[p[0]+k[i]]=base64.b64encode(d).decode();n+=1
          else:m+=1
json.dump(O,open('/home/claude/paulohmf1/w160/development/checkpoint-170/modules/kitimg170.json','w'),separators=(',',':'));print('embutidas',len(O),'faltam',m,sum(map(len,O.values()))//1024,'KB')
