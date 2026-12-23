import re,json,unicodedata,concurrent.futures,urllib.request,urllib.parse,io
from html.parser import HTMLParser
from pathlib import Path
from PIL import Image
root=Path(__file__).parent
rosters=json.loads((root/'rosters.json').read_text())
norm=lambda s:''.join(c for c in unicodedata.normalize('NFD',s.casefold()) if not unicodedata.combining(c)).strip()
teams={t['name']:{norm(p['name']):p for p in t['players']} for t in rosters['teams']}
cs={norm(t['name']):{norm(n):n for n in t['roster']} for t in rosters['cs']}
candidates=[]
def add(mode,key,name,team,url,page):
 candidates.append(dict(mode=mode,key=key,name=name,team=team,url=url,page=page))
palm='https://www.palmeiras.com.br/elenco/'
for u,n in re.findall(r'<a href="[^"]*jogador=[^"]+">\s*<img src="([^"]+)".*?<h6>(.*?)</h6>',(root/'palmeiras.html').read_text(),re.S):
 p=teams['Palmeiras'].get(norm(n))
 if norm(n)=='lopez':p=teams['Palmeiras'].get(norm('José Manuel López'))
 if p and p['id']:add('fm',str(p['id']),p['name'],'Palmeiras',u,palm)
class Img(HTMLParser):
 def __init__(self):super().__init__();self.images=[]
 def handle_starttag(self,t,a):
  if t=='img':self.images.append(dict(a))
for file,team,page in [('navi','Natus Vincere','https://navi.gg/en/teams/cs2'),('vitality','Team Vitality','https://vitality.gg/en/pages/teams/counter-strike-2'),('furia-team','FURIA','https://us.furia.gg/teams/cs2')]:
 parser=Img();parser.feed((root/(file+'.html')).read_text()); roster=cs.get(norm(team),cs.get('navi',{}))
 for a in parser.images:
  name=a.get('alt','');url=urllib.parse.urljoin(page,a.get('src',''))
  if file=='furia-team':name=(re.search(r'\(([^()]+)\)$',name) or [None,''])[1]
  if norm(name) in roster and (file!='vitality' or a.get('class')=='roster-img') and (file!='navi' or '/players/' in url):
   add('cs',norm(roster[norm(name)]),roster[norm(name)],team,url,page)
def validate(c):
 try:
  req=urllib.request.Request(c['url'],headers={'User-Agent':'Mozilla/5.0','Accept':'image/*'})
  with urllib.request.urlopen(req,timeout=12) as f:
   b=f.read(4000001)
   if len(b)>4000000 or 'image/' not in f.headers.get('Content-Type',''):raise ValueError('invalid response')
  im=Image.open(io.BytesIO(b));im.verify();im=Image.open(io.BytesIO(b));w,h=im.size
  if min(w,h)<160:raise ValueError('too small')
  return {**c,'width':w,'height':h,'bytes':len(b),'format':im.format,'status':'verified'}
 except Exception as e:return {**c,'status':'unavailable','reason':str(e)[:100]}
with concurrent.futures.ThreadPoolExecutor(max_workers=8) as p:out=list(p.map(validate,candidates))
(root.parent/'modules'/'portraits.json').write_text(json.dumps({'date':'2026-12-23','items':out},ensure_ascii=False,indent=2))
print('candidates',len(out),'verified',sum(x['status']=='verified' for x in out));print([(x['team'],x['name'],x['status'],x.get('width')) for x in out])
