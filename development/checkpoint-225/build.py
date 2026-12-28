"""Uso: build.py <app base> <saída> <versão antiga> <versão nova>. Elencos reais dos 16 clubes da Série C que tinham jogadores inventados (elencos225.json: [nome,id,idade,número,força,posição,setor])."""
from pathlib import Path
import sys,json,collections
d=Path(__file__).resolve().parent;src,out,old,V=sys.argv[1:5];s=Path(src).read_text();N=json.loads((d/'elencos225.json').read_text());f=d/'photos225.json';F=json.loads(f.read_text()) if f.exists() else {}
D=lambda x:json.dumps(x,ensure_ascii=False,separators=(',',':'));J=json.JSONDecoder().raw_decode;Q=('players','espnIds','ages','nums','skills30')
K='const CURRENT_FOOTBALL26=';i=s.index(K)+len(K);C,n=J(s[i:]);K='CURRENT_FOOTBALL26.push(...';i2=s.index(K)+len(K);G,n2=J(s[i2:]);assert i2>i+n
T={t['name']:t for L in(C[0],C[2],*G) for t in L};novos={x[1] for L in N.values() for r in L for x in r}
TID={'Botafogo-PB':'17317','Brusque':'18428','Floresta':'18958','Paysandu':'15424','Ypiranga-RS':'4935','Guarani':'3448','Figueirense':'3461','Maranhão':'9303','Amazonas':'21888','Caxias':'17131','Ituano':'4774','Volta Redonda':'4806','Barra':'131708','Anápolis':'18424','Uberlândia':'9460','ASA':'6196'}
sai=set()
for c,t in T.items():
  if c in N or 'espnIds' not in t:continue
  for r in range(4):
    for j in reversed(range(len(t['players'][r]))):
      if t['espnIds'][r][j] in novos:print('sai de',c,t['players'][r][j]);sai.add(t['espnIds'][r][j]);[t[q][r].pop(j) for q in Q]
  z=[len(r) for r in t['players']];assert z[0]>1 and min(z[1:])>3,(c,z)
for c,L in N.items():
  t=T[c];t.pop('generated16');t['teamId']=TID[c]
  t.update({q:[[x[k] for x in r] for r in L] for q,k in zip(Q,(0,1,2,3,4))})
  u=[x[3] for r in L for x in r];assert len(u)==len(set(u)) and len(L[0])>1 and min(map(len,L[1:]))>3,c
ids=[x for t in T.values() for r in t.get('espnIds',[]) for x in r];dup=[k for k,v in collections.Counter(ids).items() if v>1 and k in novos];assert not dup,dup
s=s[:i]+D(C)+s[i+n:i2]+D(G)+s[i2+n2:]
K='window.PHOTO170=';i=s.index(K)+len(K);P,n=J(s[i:]);a=len(P);[P.pop(x,None) for x in sai];assert set(F)<=novos;P.update(F);s=s[:i]+D(P)+s[i+n:];print('fotos',a,'→',len(P))
i=s.index('window.POS150=')+14;P,n=J(s[i:]);P.update({x[1]:x[5] for L in N.values() for r in L for x in r});s=s[:i]+D(P)+s[i+n:]
for p in['content="%s"','Tá de Sacas · %s','"version":"%s"','Versão %s ·']:s=s.replace(p%old,p%V)
assert 'sacas-versao" content="'+V+'"' in s
Path(out).write_text(s);print(out,len(s))
