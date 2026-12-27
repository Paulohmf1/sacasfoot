import sys,json;sys.path.insert(0,'/tmp/t')
import crop;from crop import *
import seg;crop.USESEG=1
R=json.load(open('c4.json'));M={str(r[0]):r for r in json.load(open('m4.json'))}
E=[(r[0],r[1],r[2],M[r[0]][3].replace('/plantel/images','/images'),None) for r in R if r[2]=='Estoril' and not r[4]]
N={r[0]:r for r in many(E)};R=[N.get(r[0],r) for r in R];print('falhas',[(r[1],r[5]) for r in R if not r[4]]);R=[r for r in R if r[4]];json.dump(R,open('c5.json','w'),ensure_ascii=False)
cl=[];[cl.append(r[2]) for r in R if r[2] not in cl];print([(c,sum(r[2]==c for r in R)) for c in cl])
from PIL import ImageDraw
for part,cs in enumerate((cl[:10],cl[10:])):
  im=Image.new('RGB',(16*96+70,sum(((sum(r[2]==c for r in R)+15)//16)*108 for c in cs)),'#111');d=ImageDraw.Draw(im);y=0
  for c in cs:
    L=[r for r in R if r[2]==c];d.text((2,y+40),c[:11],fill='#fc6')
    for i,r in enumerate(L):
      a=Image.open(io.BytesIO(base64.b64decode(r[4]))).convert('RGB').resize((94,94));x=70+i%16*96;yy=y+i//16*108;im.paste(a,(x,yy));d.text((x,yy+95),f'{i} {r[1].split()[-1][:12]}'.encode('latin1','ignore').decode('latin1'),fill='white')
    y+=((len(L)+15)//16)*108
  im.save(f'c5_{part}.png');print(im.size)
