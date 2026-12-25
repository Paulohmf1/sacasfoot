"""Escudos 1.6: BR (TheSportsDB, conferidos um a um) embutidos; mundo por id ESPN. Entradas em /tmp/t (ver HANDOFF)."""
import sys;sys.path.insert(0,'/tmp/t')
from bdg import *
def enc(f,s=80):
  p=Image.open(f).convert('RGBA');a=np.array(p)[:,:,3];ys,xs=np.where(a>20);p=p.crop((xs.min(),ys.min(),xs.max()+1,ys.max()+1));p.thumbnail((s,s),Image.LANCZOS);b=io.BytesIO();p.save(b,'WEBP',quality=78,method=6);return base64.b64encode(b.getvalue()).decode()
N=json.load(open('/tmp/t/brb.json'));br={c:enc(g(v[0])) for c,v in N.items()}
E=json.load(open('/tmp/t/espnlogo.json'));I=json.load(open('/tmp/t/inv.json'));BR={b[0] for b in I['bd']}
M=json.load(open('/tmp/t/miss.json'));names={}
for k in E:names.setdefault(k.split('|')[1],[]).append(k.split('|')[0])
miss=dict(zip([k for k,v in E.items() if v[1]!=200],[]))
K=['Cancún FC','Atletico La Paz','Alacranes de Durango','Piratas','Tapatío','Tepatitlán','Tlaxcala','Churchill Brothers','Inter Kashi','Sporting Club Delhi','Barau','Bayelsa United','Bendel Insurance','Ikorodu City','Katsina United','Kun Khalifat','Remo Stars','Rivers United','Warri Wolves','Wikki Tourists']
ms=[k for k,v in E.items() if v[1]!=200];used={};w={}
nz=lambda s:set(re.sub('[^a-z ]','',unicodedata.normalize('NFD',s.lower())).split())-{'fc','club'}
import re,unicodedata
for k in ms:
  n=k.split('|')[1];q=max(K,key=lambda q:len(nz(q)&nz(n)));print(n,'<-',q);r=M[q][0]
  if r[3]:br[n]=enc(g(r[3]));used[n]=r[0]
  else:print('  sem imagem',n)
for k,v in E.items():
  if v[1]!=200:continue
  c,n=k.split('|')
  if c[:3]=='bra' or n not in w and c=='eng.1':w[n]=v[0]
  if c[:3]=='bra':continue
  w[n+'@'+c if n in BR and c!='bra.1' and c!='bra.2' or len(names[n])>1 else n]=v[0]
for k in [k for k in w if k.split('|')[0] in BR]:pass
# nomes do jogo para os clubes que já tinham escudo
for b in I['bd']:
  m=re.search(r'/500/(\d+)\.png',b[1] or '')
  if m:w[b[0]]=m.group(1)
  elif b[1]:print('outra fonte',b[0],b[1][:70])
D={'br':br,'w':w,
 'dark':['367','110','109','4794','119','318','318','3841']}
D['dark']=[E[k][0] for k in E if k.split('|')[1] in('Tottenham Hotspur','Swansea City','Juventus','Hellas Verona','OH Leuven','Central Norte','Central Coast Mariners','Internazionale','Inter Miami CF')]
D['glow']=[E[k][0] for k in E if k.split('|')[1] in('Liverpool','Nottingham Forest','Bolton Wanderers','Metz','Lausanne Sports','Randers FC','Lyngby Boldklub','Pumas UNAM','Saprissa','Al Hilal','Auckland FC','Neom SC','Preston North End','Queens Park Rangers','F.C. København','Athletico-PR','Modena','Helmond Sport','Zulte-Waregem','Millwall','Stade de Reims','Sekhukhune United','Al Qadsiah','Portsmouth','Union St.-Gilloise','NorthEast United','KAA Gent')]
print(len(D['dark']),len(D['glow']));json.dump(D,open('/home/claude/paulohmf1/w160/development/checkpoint-170/modules/badge170.json','w'),ensure_ascii=False,separators=(',',':'))
print(len(br),len(w),[k for k in w if '@' in k],os.path.getsize('/home/claude/paulohmf1/w160/development/checkpoint-170/modules/badge170.json')//1024,'KB')
sheet([(n,'mis '+u,g(M[max(K,key=lambda q:len(nz(q)&nz(n)))][0][3])) for n,u in used.items()],'/tmp/t/m0.png')
