import sys;sys.path.insert(0,'/tmp/t')
from crop import *
from net import get
from PIL import ImageDraw,ImageFont
I=json.load(open('inv.json'));a=json.load(open('tsbadge.json'));b=json.load(open('tsbadge2.json'))
REJ={'Ypiranga-RS','Santa Cruz-AC','Rio Branco-AC','Náutico-RR','Juventude Samas','Nacional-AM'}
N={}
for c,u,*_ in I['bd']:
  if u or c in REJ:continue
  L=b.get(c)
  if L:
    p=[x for x in L if x[0] in('Botafogo-PB','Capital CF','Bragantino-PA','Santa Cruz de Natal','Operário Várzea-Grandense','Central SC','América de Propriá','América de Natal')] or L;N[c]=(p[0][2],p[0][0]+'|'+(p[0][1] or ''))
  elif a.get(c):N[c]=(a[c][0][4],a[c][0][0]+'|'+(a[c][0][3] or ''))
json.dump(N,open('brb.json','w'),ensure_ascii=False)
F=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',9)
def sheet(L,o,W=18,s=84):
  im=Image.new('RGB',(W*s,((len(L)+W-1)//W)*(s+22)),'#1c2230');d=ImageDraw.Draw(im)
  for i,(n,sub,f) in enumerate(L):
    x,y=i%W*s,i//W*(s+22)
    try:
      p=Image.open(f).convert('RGBA');p.thumbnail((s-10,s-10));im.paste(p,(x+5+(s-10-p.width)//2,y+2),p)
    except Exception as e:d.text((x+5,y+30),'ERRO',fill='red',font=F)
    d.text((x+1,y+s-6),n[:15],fill='#fff',font=F);d.text((x+1,y+s+5),sub[:15],fill='#8af',font=F)
  im.save(o)
def g(u):
  f='/tmp/t/bd/'+hashlib.md5(u.encode()).hexdigest()[:12]
  if not os.path.exists(f):
    try:
      r=get(u,raw=True,tries=4)
      if r:open(f,'wb').write(r)
    except Exception as e:print(u,e)
  return f
if __name__=='__main__':
  sheet([(c,v[1].split('|')[1] or v[1],g(v[0])) for c,v in N.items()],'b0.png')
  print(len(N),[c[0] for c in I['bd'] if not c[1] and c[0] not in N])
  E=json.load(open('espnlogo.json'));W=[]
  for k,v in E.items():
    if v[1]==200:W.append((k.split('|')[1],k.split('|')[0],v[0]))
  with cf.ThreadPoolExecutor(8) as ex:fs=list(ex.map(lambda w:g(f'https://a.espncdn.com/combiner/i?img=/i/teamlogos/soccer/500/{w[2]}.png&w=96&h=96'),W))
  L=[(w[0],w[1],f) for w,f in zip(W,fs)]
  for i in range(0,len(L),234):sheet(L[i:i+234],f'w{i//234}.png')
  print(len(L),sum(os.path.getsize(f) for f in fs if os.path.exists(f))//1024,'KB')
