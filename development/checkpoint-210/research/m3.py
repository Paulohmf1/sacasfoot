import re,html,json,sys;sys.path.insert(0,'/tmp/t')
from urllib.parse import urljoin,unquote
from harv import get,imgs as I0,nz
import harv
W=lambda s:nz(s).split()
S={'FC Famalicao':['https://www.fcfamalicao.pt/equipa-principal/plantel/'],'Rio Ave':['https://rioavefc.pt/futebol-profissional/equipa-principal/'],'Gil Vicente':['https://gilvicentefc.pt/equipa-a/'],'Moreirense':['https://moreirensefc.pt/equipa-principal/'],'Estoril':['https://www.estorilpraia.pt/plantel/equipa-principal'],'Casa Pia':['https://casapiaac.pt/plantel'],'C.D. Nacional':['https://www.cdnacional.pt/'],'Maritimo':['https://csmaritimo.pt/plantel'],'Arouca':['https://fcarouca.eu/plantel/'],'Vitória de Guimaraes':['https://vitoriasc.pt/equipa-principal/'],
'River Plate':['https://www.riverplate.com/futbol/futbol-profesional/masculino/plantel'],'Racing Club':['https://www.racingclub.com.ar/futbol/primer-equipo/plantel/'],'Independiente':['https://clubaindependiente.com.ar/futbol/plantel'],'Talleres (Córdoba)':['https://www.clubtalleres.com.ar/plantel-profesional/'],'Banfield':['https://clubabanfield.org/plantel-profesional-masculino/'],'Barracas Central':['https://www.barracascentral.com/plantel/'],'Platense':['https://cap.org.ar/plantel-profesional-torneo-clausura-2026/'],'Rosario Central':['https://rosariocentral.com/plantel-profesional/'],'San Lorenzo':['https://sanlorenzo.com.ar/futbol-profesional/plantel'],"Newell's Old Boys":['https://www.newellsoldboys.com.ar/plantel']}
SUB={'Talleres (Córdoba)':r'/jugadores/[^/]+/$','San Lorenzo':r'/futbol-profesional/plantel/perfil/',"Newell's Old Boys":r'^/plantel/[^/]+$'}
BAD=re.compile(r'logo|escudo|sponsor|px\.gif|/3_g\.png|avatar|label-team|fondo-|trama|favicon|/news/|/shop/products|/images/shop|/teams/|placeholder|\.svg|flag|bandera|banner',re.I)
def cand(c):
  O=[]
  for u in S[c]:
    b=get(u);b=re.sub(r'src="[^"]*px\.gif"','',b)
    P=[(u,b,'')]
    if c in SUB:
      for l in sorted({urljoin(u,html.unescape(x)) for x in re.findall(r'href="([^"]*)"',b) if re.search(SUB[c],x)}):
        try:P.append((l,get(l),nz(unquote(l.rstrip('/').split('/')[-1]))))
        except Exception as e:print(l,str(e)[:40])
    for l,p,slug in P:
      pos=0
      for m in re.finditer(r'<img[^>]*>|background(?:-image)?:\s*url\(([^)]+)\)',p):
        t=m[0];L=[m[1].strip('"\'&; quot')] if m[1] else re.findall(r'(?:data-original|data-src|data-lazy-src|src)="([^"]+)"',t);L=[x for x in L if not x.startswith('data:')]
        if not L or BAD.search(L[0]):continue
        a=re.search(r'alt="([^"]*)"',t);txt=lambda s:re.sub(r'\s+',' ',html.unescape(re.sub(r'<(script|style|noscript)[\s\S]*?</\1>|<[^>]*>|<[^>]*$|^[^<]*>',' ',s))).strip()
        O.append({'u':urljoin(l,html.unescape(L[0])),'a':nz(a[1]) if a else '','f':nz(re.sub(r'(-\d+x\d+)?(-scaled)?\.\w+$','',unquote(L[0].split('/')[-1].split('?')[0]))),'n':nz(txt(p[m.end():m.end()+700]))[:70],'b':nz(txt(p[max(0,m.start()-5000):m.start()]))[-60:],'s':slug})
  return O
if __name__=='__main__':
  D=json.load(open('lg2.json'));T={t['name']:t for l in D['leagues'] if l['code'] in('por.1','arg.1') for t in l['teams']};out=[]
  for c in S:
    try:C=cand(c)
    except Exception as e:print('##',c,'ERRO',str(e)[:60]);continue
    hit=[];un=[]
    for p in T[c]['players']:
      n=W(p['name']);best=(0,)
      for x in C:
        for key,w in (('a',5),('f',5),('s',5),('n',3)):
          t=x[key].split();
          if key=='n':t=t[:7]
          if not t:continue
          full=all(k in t for k in n);last=len(n)>1 and n[-1] in t and (n[0] in t or any(z==n[0][0] for z in t));sh=[z for z in t if len(z)>2 and not z.isdigit()]
          sub=key!='n' and sh and all(z in n for z in sh)
          s=w+3 if full else w+2 if last else w+1 if sub and len(sh)>1 else w if sub and (sh[-1]==n[-1] or sh[0]==n[0]) else 0
          if key=='s' and s and x['f'] in('',):s-=2
          if s>best[0]:best=(s,x)
      if best[0]:hit.append((p,best))
      else:un.append(p['name'])
    print('##',c,len(T[c]['players']),'imgs',len(C),'casou',len(hit),'| fora:',', '.join(un)[:400])
    for p,(s,x) in hit:out.append([p['id'],p['name'],c,x['u'],s,p.get('num'),x['a'],x['f'],x['n'][:40],x['s']])
  json.dump(out,open('m3.json','w'),ensure_ascii=False);print(len(out))
