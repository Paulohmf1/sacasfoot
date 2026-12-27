import json,subprocess,hashlib,os,sys,time
from PIL import Image,ImageDraw
C=json.load(open('cand.json'));only=sys.argv[1].split(',');C=[o for o in C if o['club'] in only];W=230;H=250;ims=[]
for o in C:
  f='img_'+hashlib.md5(o['img'].encode()).hexdigest()
  if not os.path.exists(f):subprocess.run(['curl','-sL','-m','60','-A','Mozilla/5.0 (compatible; TaDeSacas/2.0; +https://github.com/Paulohmf1/sacasfoot)','-o',f,o['img']]);time.sleep(.4)
  try:a=Image.open(f).convert('RGB');s=a.size;a.thumbnail((W-6,H-34));ims.append((o,a,s))
  except Exception:print('ruim',o['name'],o['img'][:100])
n=7
for p in range(0,len(ims),28):
  S=Image.new('RGB',(n*W,(min(28,len(ims)-p)+n-1)//n*H),'#111');d=ImageDraw.Draw(S)
  for i,(o,a,s) in enumerate(ims[p:p+28]):
    x,y=i%n*W,i//n*H;S.paste(a,(x+3,y+3));d.text((x+3,y+H-30),f"{C.index(o)} {o['name'].encode('latin1','ignore').decode('latin1')} {s[0]}",fill='yellow')
  S.save(f'{sys.argv[2]}{p//28}.png');print(f'{sys.argv[2]}{p//28}.png')
for i,o in enumerate(C):print(i,o['name'],'|',o['title'][:60],'|',o['cap'][:70],'|',o['img'][-60:])
