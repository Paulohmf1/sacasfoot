"""disc2.py <liga> <saida> : lê sites_<liga>.json {clube:home}, tenta menu + caminhos comuns e mede quantos nomes do elenco do jogo aparecem perto de imagens"""
import sys,json,re,html,concurrent.futures as F;sys.path.insert(0,'/tmp/t')
from urllib.parse import urljoin,urlparse
import disc,time
from harv import nz,imgs
D=json.load(open('/tmp/t/lg2.json'))
P={'dk':['/hold/superliga','/superliga/truppen','/truppen','/spillertrup','/hold/truppen','/trup','/holdet','/spillere','/teams/1-hold'],'se':['/truppen','/trupp','/herr/trupp','/lag/herr','/spelare','/a-lag','/herrar/trupp','/herr/spelare','/laget'],'no':['/spillere','/tropp','/a-lag/spillere','/stall','/laget','/lag/a-lag','/spillerstall'],'jp':['/player/','/players/','/team/','/topteam/','/club/player/','/team/player/','/profile/','/topteam/player/'],'sa':['/en/teams/first-team','/en/players','/teams/first-team','/en/first-team','/first-team','/squad'],'es':['/plantilla','/primer-equipo/plantilla','/equipo/plantilla','/primer-equipo','/es/plantilla','/equipos/primer-equipo','/plantel','/plantel-profesional','/futbol/plantel'],'it':['/prima-squadra','/squadra','/rosa','/teams/prima-squadra','/prima-squadra/rosa','/la-rosa','/squadre/prima-squadra','/team/prima-squadra'],'fr':['/effectif','/equipe-pro/effectif','/equipe-professionnelle','/equipe-pro','/pros/effectif','/equipe/effectif','/equipe-premiere/effectif'],'nl':['/selectie','/teams/1e-elftal','/eerste-elftal','/eerste-elftal/selectie','/teams/selectie','/1e-elftal/selectie'],'en':['/squad','/teams/first-team','/players','/first-team','/team','/teams/mens-first-team','/roster','/squad/first-team','/teams/a-league-men'],'de':['/kader','/teams/profis','/profis/kader','/teams/profis/kader','/mannschaft','/profis/team','/teams/kader'],'pt':['/plantel','/equipa-principal','/elenco']}
def names(lg,c):return [nz(p['name']).split() for l in D['leagues'] if l['code']==lg for t in l['teams'] if t['name']==c for p in t['players']]
def sc(b,N):
  t=nz(re.sub(r'<(script|style)[\s\S]*?</\1>|<[^>]+>',' ',b));al=' '+' '.join([nz(a) for a in re.findall(r'(?:alt|title)="([^"]*)"',b)])+' '+t+' ';ni=len(re.findall(r'<img|background-image',b))
  return min(sum(1 for n in N if n and (' '+' '.join(n)+' ' in al or (len(n)>1 and ' '+n[-1]+' ' in al and ' '+n[0]+' ' in al))),ni)
def one(a):
  lg,c,home,lang=a;N=names(lg,c)
  try:b=disc.get(home)
  except Exception as e:return c,0,str(e)[:40]
  L=[]
  for x in re.findall(r'href="([^"#]*)"',b):
    try:u=urljoin(home,html.unescape(x))
    except Exception:continue
    if re.search(disc.WD+r'|trup|spiller|spelare|spillere|kader|rosa\b|prima-squadra|plantilla|effectif|player|herr|a-lag|superliga|1e-equipe',x,re.I) and not re.search(disc.NO+r'|dame|frau|damer|kvinn|femin',x,re.I) and urlparse(u).netloc.split('.')[-2:]==urlparse(home).netloc.split('.')[-2:] and u not in L:L.append(u)
  L.sort(key=len);best=(sc(b,N),home);T=L[:9]+[urljoin(home,p) for p in P[lang]];k=0
  for u in T:
    if u in(home,):continue
    try:p=disc.get(u)
    except Exception as e:
      if '429' in str(e) or '403' in str(e):k+=1
      if k>2:break
      continue
    s=sc(p,N)
    if s>best[0]:best=(s,u)
    if s>=len(N)*.65:break
    time.sleep(.4)
  return c,best[0],best[1],len(N)
if __name__=='__main__':
  S=json.load(open(sys.argv[1]));A=[(lg,c,h,v['lang']) for lg,v in S.items() for c,h in v['clubs'].items()];O={}
  with F.ThreadPoolExecutor(10) as x:
    for a,r in zip(A,x.map(one,A)):
      O.setdefault(a[0],{})[r[0]]=r[1:];print(a[0],*r,flush=True)
  json.dump(O,open(sys.argv[2],'w'))
