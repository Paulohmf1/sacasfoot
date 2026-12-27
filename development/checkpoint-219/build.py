"""Uso: build.py <html base> <saída> <versão antiga> <versão nova>
22 fotos de Santa Cruz, Ferroviária, Maringá e Inter de Limeira; Renan Henrique chega ao Santa Cruz e Lucas Lovat troca o CRB pela Ferroviária."""
from pathlib import Path
import sys,json
d=Path(__file__).resolve().parent;src,out,old,V=sys.argv[1:5];s=Path(src).read_text();F=json.loads((d/'photos219.json').read_text());D=lambda x:json.dumps(x,ensure_ascii=False,separators=(',',':'));Q=('players','espnIds','ages','nums','skills30')
K='const CURRENT_FOOTBALL26=';i=s.index(K)+len(K);C,n=json.JSONDecoder().raw_decode(s[i:]);T={t['name']:t for L in C for t in L}
j=T['CRB']['espnIds'][1].index('225857');lov=[T['CRB'][k][1].pop(j) for k in Q]
def poe(c,r,v):
  t=T[c];u={x for a in t['nums'] for x in a}
  if v[3] in u or not v[3]:v[3]=next(x for x in range(2,99) if x not in u)
  j=next((k for k,x in enumerate(t['skills30'][r]) if x<v[4]),len(t['skills30'][r]))
  for k,x in zip(Q,v):t[k][r].insert(j,x)
poe('Ferroviária',1,lov);poe('Santa Cruz',3,['Renan Henrique','9900150',29,None,65])
s=s[:i]+D(C)+s[i+n:]
K='window.PHOTO170=';i=s.index(K)+len(K);P,n=json.JSONDecoder().raw_decode(s[i:]);a=len(P);P.pop('225857',None);P.update(F);s=s[:i]+D(P)+s[i+n:];print('fotos',a,'→',len(P))
i=s.index('window.POS150=')+14;P,n=json.JSONDecoder().raw_decode(s[i:]);P.setdefault('9900150','CA/PE');s=s[:i]+D(P)+s[i+n:]
for p in ['content="%s"','Tá de Sacas · %s','"version":"%s"','Versão %s ·']:s=s.replace(p%old,p%V)
assert 'sacas-versao" content="'+V+'"' in s
o=Path(out);o.parent.mkdir(parents=True,exist_ok=True);o.write_text(s);print(o,len(s))
