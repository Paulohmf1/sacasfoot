import json,sys;sys.path.insert(0,'/tmp/t')
import crop;from crop import *
from PIL import ImageDraw,ImageFont
import time
R=json.load(open('tsm.json'));ids='303328 414769 254032 381149 113352 340596 231324 182187 130372 270486 182522 259879 205448 194929 226787 304659 250059 250143 319530 245291 297056 176733 196849 202374 319270 202554 121921 317377 314545 186507 204133 224674 218965 199061 216847 201807 277436 233238 268694 301543 198389 237136 187396 203206 304817 323125 199789 145146 202294 292036 189900'.split()
from harv import nz
al={'athletico pr':'athletico','rb bragantino':'red','sport':'sport'};Q=[]
for e in ids:
  v=R[e];k=al.get(nz(v[1]),nz(v[1])).split()[0]
  for r in v[2]:
    if k in nz(r[1] or '').split() and (r[2] or r[3]):Q.append((e,v[0],v[1],r[2] or r[3],None));break
json.dump(Q,open('tscq.json','w'),ensure_ascii=False);W=17;s=112;im=Image.new('RGB',(W*s,3*165),'#333');d=ImageDraw.Draw(im);F=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',9)
for i,q in enumerate(Q):
  try:a=Image.open(dl(q[3])).convert('RGBA')
  except Exception as e:print(q[1],e);continue
  if a.height>a.width*1.4:a=a.crop((0,0,a.width,int(a.width*1.35)))
  a.thumbnail((s-3,138));x,y=i%W*s,i//W*165;im.paste(a,(x,y),a);d.text((x,y+139),f'{i} {q[1][:15]}',fill='#fff',font=F);d.text((x,y+150),q[2][:16],fill='#fc6',font=F);time.sleep(.3)
im.save('tsc.png')
