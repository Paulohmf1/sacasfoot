import sys,json,re;sys.path.insert(0,'/tmp/t')
import crop;from crop import *
from harv import get
import seg;crop.USESEG=1
Q={q[0]:q for q in json.load(open('mh3.json'))};R={r[0]:r for r in json.load(open('mh3c.json'))}
I=json.load(open('inv.json'));N={(t['name'],p['n']):p['e'] for t in I['teams'] for p in t['pl']}
bgc=(38,40,47)
def man(e,f,box=None,opaque=True):
  im=Image.open(f).convert('RGBA');a=np.array(im)
  if box:im=im.crop(box);a=np.array(im)
  if a[:,:,3].min()>250:im=nobg(im);a=np.array(im)
  if opaque:a[:,:,3]=np.clip((a[:,:,3].astype(int)-40)*255//110,0,255).astype(np.uint8);im=Image.fromarray(a)
  ys,xs=np.where(a[:,:,3]>90);im=im.crop((xs.min(),ys.min(),xs.max()+1,ys.max()+1));b=Image.new('RGB',im.size,(120,120,120));b.paste(im,mask=im.split()[3]);top=b.crop((0,0,b.width,int(min(b.height,b.width*1.1))))
  F=[x for x in seg.faces(top) if x[3]>.45];F.sort(key=lambda x:-x[3]);cx,cy,w=F[0][:3];L=int(w*2.24);o=Image.new('RGB',(L,L),bgc);o.paste(im,(int(L/2-cx),int(L*.45-(cy-w*.06))),im);b=io.BytesIO();o.resize((112,112),Image.LANCZOS).save(b,'WEBP',quality=70,method=6);return base64.b64encode(b.getvalue()).decode()
for e,q in Q.items():
  if q[2]=='Vitória':R[e][4]=man(e,dl(q[3]))
for c,n in (('Novorizontino','Ronald Barcellos'),):
  a=Image.open(dl(Q[N[c,n]][3]));R[N[c,n]][4]=man(N[c,n],'/tmp/t/img/nv'+N[c,n]+'.png',opaque=False)
e=N['Avaí','Pedro Henrique Franklim Martins'];im=Image.open(dl(Q[e][3]));im.crop((0,0,im.width,int(im.height*.3))).save('/tmp/t/img/pd.png');R[e][4]=man(e,'/tmp/t/img/pd.png')
b=get('https://internacional.com.br/equipes/masculino').replace('\\"','"');L=[r for r in json.load(open('intc.json'))]
for s,n in (('alerrandro','Alerrando'),('sanabria','Antonio Sanabria')):
  u=re.search(r'"href":"masculino/'+s+r'".{0,140}?"src":"([^"]+)"',b)[1];x=many([(N['Internacional',n],n,'Internacional',u,None)])[0];L.append(x)
A=list(R.values())+L+json.load(open('brag.json'));json.dump(A,open('new.json','w'),ensure_ascii=False);print(len(A),[x[1] for x in A if not x[4]])
show([r for r in A if r[2] in('Vitória','Internacional') or r[1] in('Ronald Barcellos','Pedro Henrique Franklim Martins')],'v.png',14,110)
for r in A:
  if r[1] in('Matheus Bahia','Paulinho') and r[2]=='Internacional':r[4]=man(r[0],dl(r[3]),opaque=False)
json.dump(A,open('new.json','w'),ensure_ascii=False);show([r for r in A if r[1] in('Matheus Bahia','Paulinho')],'v2.png',4,110)
