"""Acha a página de elenco a partir da home. Uso: disc.py <saida.json> url..."""
import sys,re,html,json,concurrent.futures as F;sys.path.insert(0,'/tmp/t')
from urllib.parse import urljoin,urlparse
import harv
from harv import imgs
def get(u):
  import urllib.request,os
  f='/tmp/t/pg/u'+re.sub(r'\W+','_',u)[-150:]
  if os.path.exists(f):return open(f).read()
  r=urllib.request.urlopen(urllib.request.Request(u,headers=harv.UA),timeout=25);b=r.read().decode('utf8','ignore');open(f,'w').write(b);return b
WD=r'plantel|selectie|squad|roster|kader|kadro|jugadores|primer-equipo|equipo-varonil|1e-elftal|eerste-elftal|/teams?/|a-takim|players|oyuncular|effectif|spelers|futbolistas|varonil|masculino'
NO=r'femen|vrouw|women|jeugd|academy|academ|sub-?\d|u-?\d\d|o\d\d|fuerzas|esport|noticia|/news|nieuws|ticket|shop|tienda|staf|programma|stand|wedstrijd|\.(css|js|png|jpg|ico|xml)|feed|wp-json|facebook|instagram|twitter|youtube|tiktok'
def score(u,b):return sum(1 for a,i,n in imgs(b,u) if (len(a.split()) in(1,2,3,4) or re.match(r'\d+ \w+',n)))
def one(home):
  try:b=get(home)
  except Exception as e:return home,str(e)[:45],[]
  L=[]
  for x in re.findall(r'href="([^"#]*)"',b):
    x=html.unescape(x)
    try:u=urljoin(home,x)
    except Exception:continue
    if re.search(WD,x,re.I) and not re.search(NO,x,re.I) and urlparse(u).netloc.split('.')[-2:]==urlparse(home).netloc.split('.')[-2:] and u not in L:L.append(u)
  L.sort(key=len);R=[]
  for u in L[:7]:
    try:p=get(u);R.append((score(u,p),u,len(p)))
    except Exception as e:R.append((0,u,str(e)[:25]))
  R.sort(key=lambda r:-r[0]);return home,len(b),R[:3]
if __name__=='__main__':
  with F.ThreadPoolExecutor(8) as x:O=list(x.map(one,sys.argv[2:]))
  json.dump(O,open(sys.argv[1],'w'))
  for h,n,R in O:print(h,n,*R)
