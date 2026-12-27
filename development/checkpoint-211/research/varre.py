import sys,json,re,base64,io;sys.path.insert(0,'/tmp/t')
import seg;from PIL import Image,ImageDraw
s=open('/home/claude/paulohmf1/w160/app/index.html').read();P={}
i=s.index('window.PHOTO170={');j=s.index('}',i)
for k,v in json.loads(s[i+16:j+1]).items():P['dentro '+k]=v
F='/home/claude/paulohmf1/wfotos/'
for k in json.load(open(F+'index.json')):
  if k!='kits':
    for a,b in json.load(open(F+k+'.json')).items():P[k+' '+a]=b
print(len(P));B=[]
for k,v in P.items():
  im=Image.open(io.BytesIO(base64.b64decode(v.split(',')[-1]))).convert('RGB').resize((224,224));f=[x for x in seg.faces(im) if x[3]>.5]
  if not f or max(x[2] for x in f)<45:B.append(k)
print(len(B));W=16;im=Image.new('RGB',(W*96,((len(B)-1)//W+1)*112),'#111');d=ImageDraw.Draw(im)
for n,k in enumerate(B):im.paste(Image.open(io.BytesIO(base64.b64decode(P[k].split(',')[-1]))).convert('RGB').resize((92,92)),(n%W*96,n//W*112));d.text((n%W*96,n//W*112+94),k,fill='white')
im.save('varre.png');json.dump(B,open('varre.json','w'))
