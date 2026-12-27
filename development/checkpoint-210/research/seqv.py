import json,re,html,sys;sys.path.insert(0,'/tmp/t')
from urllib.parse import urljoin
import disc
from harv import nz
U={'Feyenoord Rotterdam':('g_nl','https://www.feyenoord.com/nl/teams/feyenoord-1/selectie'),'Guadalajara':('g_mx','https://www.chivasdecorazon.com.mx/es/jugadores'),'Pumas UNAM':('g_mx','https://pumas.mx/pumas/plantel'),'Necaxa':('g_mx','http://www.clubnecaxa.mx/jugadores'),'Atlético de San Luis':('g_mx','https://www.atleticodesanluis.mx/jugadores'),'Monterrey':('g_mx','https://www.rayados.com/es/plantel'),'Goztepe':('g_tr','https://www.goztepe.org.tr/Futbol/erkek-a-takim/sporcular'),'Audax Italiano':('g_cl','https://audaxitaliano.cl/plantel/2/0/masculino'),'Karlsruher SC':('g_g2','https://www.ksc.de/teams/profis/kader'),'St. Gallen':('g_ch','https://www.fcsg.ch/pages/kader/gallus'),'1. FC Nürnberg':('g_g2','https://www.fcn.de/clubmaenner/team/spieler/'),'Atlético Nacional':('g_co','https://atlnacional.com.co/categorias-de-equipo-profesional-masculino/plantel-profesional-masculino/')}
for c,(f,u) in U.items():
  b=disc.get(u);R=[r for r in json.load(open(f+'.json')) if r[2]==c];E=[]
  low=b
  for r in R:
    raw=r[3].split('?')[0].split('/')[-1];i=b.find(raw) if len(raw)>4 else b.find(r[3].split('/')[-2]+'/'+raw)
    # menor bloco de link/cartao: nome visivel mais proximo antes/depois
    last=r[1].split()[-1];ps=[m.start() for m in re.finditer(re.escape(html.escape(last,quote=False)),b)]+[m.start() for m in re.finditer(re.escape(last.upper()),b)]
    if i<0 or not ps:continue
    n=min(ps,key=lambda p:abs(p-i));lo,hi=sorted((i,n));seg=b[lo:hi];others=len(set(re.findall(r'(?:src|data-src|url)\W{1,3}[^"\')]+\.(?:png|jpe?g|webp)',seg)))
    E.append((n-i,seg.count('</li>')+seg.count('</article>')+len(re.findall(r'</a>\s*</div>\s*</div>',seg)),others))
  if E:
    E.sort();m=E[len(E)//2];print(c,len(R),'verificados',len(E),'dist mediana',m[0],'| cruza cartão em',sum(e[1]>0 for e in E),'| antes/depois',sum(e[0]<0 for e in E),sum(e[0]>0 for e in E))
  first=min((b.find(r[3].split('?')[0].split('/')[-1]) for r in R if b.find(r[3].split('?')[0].split('/')[-1])>0),default=0);print('    ',re.sub(r'\s+',' ',re.sub(r'(srcset|style|class|sizes)="[^"]*"','',b[first-260:first+520]))[:620])
