"""CS 1.6: junta recortes (HLTV oficiais + eventos 2026 da Liquipedia) e escudos num JSON só."""
import sys,pickle,re,colorsys;sys.path.insert(0,'/tmp/t')
from crop import *
P={}
for f in('csb.pkl','csb2.pkl'):
  if os.path.exists('/tmp/t/'+f):
    for n,t,b,ok in pickle.load(open('/tmp/t/'+f,'rb')):
      if b and (ok or f=='csb.pkl') and n not in P:P[n]=base64.b64encode(b).decode()
info=json.load(open('/tmp/t/lpfiles.json'));lg=json.load(open('/tmp/t/lplogo.json'));H={x[0]:x[2] for x in json.load(open('/tmp/t/cslogos.json'))};D=json.load(open('/tmp/t/csinv.json'));T={};S=[]
from bdg import g,sheet
ES={k:v[0][3] for k,v in json.load(open('/tmp/t/est.json')).items() if v}
RAW={'Natus Vincere','Liquid','FURIA','Nemesis','G2 Esports','BETBOOM','JiJieHao','5star','LUNTIKI','1win','Sangal','Nuclear TigeRES'}
def prep(f,wide=0,raw=0,inv=0):
  p=Image.open(f).convert('RGBA');a=np.array(p).astype(np.float32);A=a[:,:,3]
  if A.min()>250:return None
  ys,xs=np.where(A>25);p=p.crop((xs.min(),ys.min(),xs.max()+1,ys.max()+1));
  if p.width>p.height*2.2 and wide:p=p.crop((0,0,int(p.height*(.74 if wide==1 else 1.02)),p.height))
  a=np.array(p).astype(np.float32);m=a[:,:,3]>120;c=a[:,:,:3][m];L=c@np.array([.3,.59,.11]);sat=c.max(1)-c.min(1)
  dark=(L<70).mean();mono=(sat<40).mean()
  mm=(a[:,:,3]>120).astype(np.uint8);e=(np.pad(mm,3)-cv2.erode(np.pad(mm,3),np.ones((5,5),np.uint8)))[3:-3,3:-3]>0;edge=((a[:,:,:3]@np.array([.3,.59,.11],np.float32))[e]<70).mean()
  if raw:pass
  elif inv:a[:,:,:3]=232
  elif dark>.8 and mono>.8:
    q=(a[:,:,:3].max(2)-a[:,:,:3].min(2))<45;a[:,:,:3][q]=255-a[:,:,:3][q]            # escudo preto num fundo escuro: vira branco
  elif dark>.35 and edge>.6:                                  # parte preta clareia, cor fica
    LL=a[:,:,:3]@np.array([.3,.59,.11],np.float32);SS=a[:,:,:3].max(2)-a[:,:,:3].min(2);k=(LL<70)&(SS<45);a[:,:,:3][k]=235-a[:,:,:3][k]*.6
  p=Image.fromarray(a.clip(0,255).astype(np.uint8));p.thumbnail((128,128),Image.LANCZOS);b=io.BytesIO();p.save(b,'WEBP',quality=80,method=6);return b.getvalue()
for t,*_ in D['t']:
  v=lg.get(t,{});c=[v.get('imagedark'),v.get('image')];f=next(('/tmp/t/'+info[x] for x in c if x and x in info),None);src='LP' if f else 'HLTV'
  if t in H and (not f or 'allmode' not in str(c)):f=H[t];src='HLTV'
  if t in ES:f=g(ES[t]);src='TSDB'
  b=None
  try:b=prep(f,{'BIG':1,'HOTU':2}.get(t,0),t in RAW,t=='33') if f else None
  except Exception as e:print(t,e)
  if b:T[t]=base64.b64encode(b).decode();open('/tmp/t/bd/cs_'+re.sub(r'\W','_',t),'wb').write(b);S.append((t,src,'/tmp/t/bd/cs_'+re.sub(r'\W','_',t)))
  else:print('sem escudo',t,c)
from bdg import sheet
sheet(S,'/tmp/t/cl1.png');o='/home/claude/paulohmf1/w160/development/checkpoint-170/modules/cs170.json';json.dump({'p':P,'t':T},open(o,'w'),ensure_ascii=False,separators=(',',':'));print(len(P),len(T),os.path.getsize(o)//1024,'KB')
