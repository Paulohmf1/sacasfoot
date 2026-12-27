"""Casador por cartão (DOM). gen2.run(liga,{clube:url}) → [id,nome,clube,url,prova,...]"""
import sys,re,json,html;sys.path.insert(0,'/tmp/t')
from urllib.parse import urljoin,unquote
from lxml import html as LH
import disc
from harv import nz
D=json.load(open('/tmp/t/lg2.json'))
BAD=re.compile(r'logo|escudo|sponsor|partner|px\.gif|favicon|placeholder|\.svg|flag|bandera|banner|avatar|silhou|no-?photo|no-?image|dummy|default|icon|spinner|loader|crest|badge',re.I)
def srcs(e):
  o=[]
  for a in('data-src','data-lazy-src','data-original','data-lazy','data-image','data-bg','data-background-image','src'):
    v=e.get(a)
    if v and not v.startswith('data:') and len(v)>6:o.append(v)
  for a in('data-srcset','srcset'):
    v=e.get(a)
    if v and not v.startswith('data:'):
      q=[x.strip().split(' ') for x in re.split(r',\s+(?=http|/|\w)',v) if x.strip()]
      w=[(int(re.sub(r'\D','',x[1]) or 0) if len(x)>1 else 0,x[0]) for x in q];w=[x for x in w if x[0]<=1200] or w
      if w:o.insert(0,max(w)[1])
  m=re.search(r'url\((["\']?)([^)"\']+)\1\)',e.get('style') or '')
  if m and not m[2].startswith('data:'):o.append(m[2])
  return o
def who(text,N,U):
  """jogadores citados em um texto normalizado"""
  t=' '+text+' ';h=set()
  for i,n in enumerate(N):
    if not n:continue
    j=' '+' '.join(n)+' '
    if j in t or (len(n)>2 and f' {n[0]} {n[-1]} ' in t) or (len(n)>1 and f' {n[-1]} {n[0]} ' in t):h.add(i)
  if h:return h
  for i,n in enumerate(N):
    if len(n)>1 and len(n[-1])>3 and U.get(n[-1])==1 and f' {n[-1]} ' in t:
      w=t.split();k=w.index(n[-1]);prev=w[k-1] if k else ''
      if not prev or prev[0]==n[0][0] or prev.isdigit() or len(prev)<3 or k==0:h.add(i)
  return h
def club(lg,c,u):
  P=[p for l in D['leagues'] if l['code']==lg for t in l['teams'] if t['name']==c for p in t['players']];N=[nz(p['name']).split() for p in P];U={}
  for n in N:
    for w in set(n):U[w]=U.get(w,0)+1
  b=disc.get(u);T=LH.fromstring(re.sub(r'<noscript>|</noscript>','',b));cand={}
  for e in T.iter():
    if not isinstance(e.tag,str) or e.tag not in('img','div','a','span','figure','source','li','article'):continue
    S=[s for s in srcs(e) if not BAD.search(s.split('?')[0].split('/')[-1]) and not re.search(r'/(flags?|logos?|sponsors?|teams?/logo)/',s,re.I)]
    if not S:continue
    s=S[0];att=nz(' '.join(e.get(a) or '' for a in('alt','title')));fn=nz(re.sub(r'(-\d+x\d+)?(-scaled)?\.\w+$','',unquote(s.split('?')[0].split('/')[-1])))
    fn=re.sub(r'([a-z])(\d)',r'\1 \2',fn)
    pa=who(att,N,U);pf=who(fn,N,U);x=e;d=0;pc=set()
    while x is not None and d<9:
      txt=nz(' '.join(t for t in x.itertext() if t.strip()))
      if len(txt)<6000:
        h=who(txt,N,U)
        if h:pc=h;break
      else:break
      x=x.getparent();d+=1
    card=pc if len(pc)==1 else set()
    v={}
    for q,w in((pa,3),(pf,3),(card,2)):
      if len(q)==1:v[next(iter(q))]=v.get(next(iter(q)),0)+w
    if len(v)!=1:continue  # sem prova ou provas em conflito
    i,w=next(iter(v.items()));cand.setdefault(i,[]).append((w-(d*.01),s))
  O=[];seen={}
  for i,L in cand.items():
    L.sort(key=lambda z:-z[0]);s=urljoin(u,html.unescape(L[0][1]));seen.setdefault(s,[]).append(i);O.append([str(P[i]['id']),P[i]['name'],c,s,round(L[0][0],2),P[i].get('num')])
  dup={i for s,I in seen.items() if len(I)>1 for i in I};ids=[str(P[i]['id']) for i in dup];O=[o for o in O if o[0] not in ids]
  print(f'{lg} {c}: {len(O)}/{len(P)} prova dupla {sum(o[4]>=4.8 for o in O)} | exemplo {O[0][1:2]+[O[0][3][-50:]] if O else ""}',flush=True)
  return O
def run(lg,S,out=None):
  A=[]
  for c,u in S.items():
    try:A+=club(lg,c,u)
    except Exception as e:print(lg,c,'ERRO',str(e)[:80])
  if out:json.dump(A,open(out,'w'),ensure_ascii=False)
  return A
