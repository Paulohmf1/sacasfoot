"""Uso: build.py <html base> <saída> <versão antiga> <versão nova>
Elencos das Séries A e B conferidos nos sites oficiais em 27/12/2026 (elencos216.json) e fotos (photos216.json; saem216.json = fotos com camisa do clube antigo)."""
from pathlib import Path
import sys,re,json
d=Path(__file__).resolve().parent;src,out,old,V=sys.argv[1:5];s=Path(src).read_text();N=json.loads((d/'elencos216.json').read_text());F=json.loads((d/'photos216.json').read_text());R=json.loads((d/'saem216.json').read_text())
K='const CURRENT_FOOTBALL26=';i=s.index(K)+len(K);C,n=json.JSONDecoder().raw_decode(s[i:]);ren={}
for dv in(0,2):
  for t in C[dv]:
    ant={x:n for a,b in zip(t['espnIds'],t['players']) for x,n in zip(a,b)};L=N[t['name']]
    for p in L:
      if p['id'] in ant and ant[p['id']]!=p['name']:ren[ant[p['id']]+'|'+t['name']]=p['name']+'|'+t['name']
    g=lambda k:[[p[k] for p in L if p['r']==r] for r in range(4)]
    t.update(players=g('name'),espnIds=g('id'),ages=g('age'),nums=g('num'),skills30=g('sk'))
s=s[:i]+json.dumps(C,ensure_ascii=False,separators=(',',':'))+s[i+n:]
def f(m):
  P=json.loads(m[1]);a=len(P);[P.pop(x,None) for x in R];P.update(F);print('fotos',a,'→',len(P));return 'window.PHOTO170='+json.dumps(P,separators=(',',':'))+';</script>'
s,k=re.subn(r'window\.PHOTO170=(\{.*?\});</script>',f,s,count=1,flags=re.S);assert k==1
S={'GOL':'GOL','LD':'LD','LE':'LE','ZAG':'ZAG','VOL':'VOL','MEI':'MEI','CA':'CA','PON':'PE/PD'}
def h(m):
  P=json.loads(m[1]);a=len(P)
  for L in N.values():
    for p in L:
      if p['id'] not in P and S.get(p.get('pos')):P[p['id']]=S[p['pos']]
  print('posições',a,'→',len(P));return 'window.POS150='+json.dumps(P,ensure_ascii=False,separators=(',',':'))+m[2]
s,k=re.subn(r'window\.POS150=(\{[^}]*\})(;|<)',h,s,count=1);assert k==1
K='window.POS160=';i=s.index(K)+len(K);P,n=json.JSONDecoder().raw_decode(s[i:])
for a,b in ren.items():
  if a in P:P[b]=P[a]
s=s[:i]+json.dumps(P,ensure_ascii=False,separators=(',',':'))+s[i+n:]
a='baseDate26:ROSTER_DATE26,version:2,club:c';assert s.count(a)==1;s=s.replace(a,'baseDate26:division===1?ROSTER_DATE26:"2026-12-27",version:2,club:c')
for p in ['content="%s"','Tá de Sacas · %s','"version":"%s"','Versão %s ·']:s=s.replace(p%old,p%V)
assert 'sacas-versao" content="'+V+'"' in s
o=Path(out);o.parent.mkdir(parents=True,exist_ok=True);o.write_text(s);print(o,len(s))
