"""Uso: build.py <html base> <saída> <versão antiga> <versão nova>
50 fotos (CRB, América-MG, Vila Nova, Athletic-MG) e elencos de Vila Nova e América-MG conforme anúncios de dezembro de 2026."""
from pathlib import Path
import sys,json
d=Path(__file__).resolve().parent;src,out,old,V=sys.argv[1:5];s=Path(src).read_text();F=json.loads((d/'photos221.json').read_text());D=lambda x:json.dumps(x,ensure_ascii=False,separators=(',',':'));Q=('players','espnIds','ages','nums','skills30');J=json.JSONDecoder().raw_decode
K='const CURRENT_FOOTBALL26=';i=s.index(K)+len(K);C,n=J(s[i:])
K='CURRENT_FOOTBALL26.push(...';i2=s.index(K)+len(K);G,n2=J(s[i2:]);assert i2>i+n
T={t['name']:t for L in C+G for t in L}
def tira(c,id):
  t=T[c]
  for r in range(4):
    if id in t['espnIds'][r]:
      j=t['espnIds'][r].index(id);return r,[t[k][r].pop(j) for k in Q]
  raise SystemExit(f'{id} não está em {c}')
def poe(c,r,v):
  t=T[c];v=list(v);u={x for a in t['nums'] for x in a}
  if v[3] in u or not v[3]:v[3]=next(x for x in range(2,99) if x not in u)
  j=next((k for k,x in enumerate(t['skills30'][r]) if x<v[4]),len(t['skills30'][r]))
  for k,x in zip(Q,v):t[k][r].insert(j,x)
def move(a,b,id,sk=None):
  r,v=tira(a,id);v[4]=sk or v[4];poe(b,r,v)
VN,AM='Vila Nova','América-MG'
for x in('222200','237998','266663'):tira(VN,x)          # André Luis (saiu), Rafael Silva (aposentou), Lincoln (não renovou)
for x in('285398','145146','202294','292036','198968','250824','290025','172266','119170','289868'):tira(AM,x)
move(VN,'Náutico','361376');move('Athletic-MG','Náutico','201498');move(AM,'Chapecoense','225172')
move('Mirassol',VN,'205448');move('Criciúma',VN,'182303',67);move('Ferroviária',AM,'9900105');move('Santa Cruz',AM,'357912')
for c,r,*v in[
 (VN,1,'Eduardo Ribeiro','357389',25,None,65),(VN,2,'Lourenço','9900157',29,None,69),(VN,3,'Kaká','9900158',22,None,65),
 (AM,0,'Marcão','9900151',34,None,64),(AM,1,'Zulu','9900152',28,None,63),(AM,1,'Bruno Bispo','9900153',30,None,64),(AM,1,'Vitor Ricardo','9900159',26,None,63),
 (AM,2,'Yann Rolim','9900154',31,None,65),(AM,2,'Pablo Alcântara','9900156',23,None,63),
 (AM,3,'Dentinho','9900155',29,None,63),(AM,3,'Thayllon','301221',25,None,64),(AM,3,'Lucca','9900160',36,None,64)]:poe(c,r,v)
ids=[x for t in T.values() for r in t.get('espnIds',[]) for x in r]
import collections;dup=[k for k,v in collections.Counter(ids).items() if v>1 and k in F];assert not dup,dup
for c in(VN,AM,'Náutico','Athletic-MG','Chapecoense','Mirassol','Criciúma','Ferroviária','Santa Cruz'):
  t=T[c];u=[x for r in t['nums'] for x in r];z=[len(r) for r in t['players']];print(c,z,sum(z));assert len(u)==len(set(u)) and z[0]>1 and min(z[1:])>3 and all(len({len(t[k][r]) for k in Q})==1 for r in range(4))
s=s[:i]+D(C)+s[i+n:i2]+D(G)+s[i2+n2:]
K='window.PHOTO170=';i=s.index(K)+len(K);P,n=J(s[i:]);a=len(P)
for x in('201498','361376','225172'):P.pop(x,None)
assert set(F)<=set(ids),set(F)-set(ids)
P.update(F);s=s[:i]+D(P)+s[i+n:];print('fotos',a,'→',len(P))
i=s.index('window.POS150=')+14;P,n=J(s[i:])
P.update({'357389':'LD','9900157':'VOL/MC','9900158':'CA','9900151':'GOL','9900152':'ZAG','9900153':'ZAG','9900159':'LD','9900154':'MC/MEI','9900156':'MEI','9900155':'PD/PE','301221':'PE/ME','9900160':'CA/PE'});s=s[:i]+D(P)+s[i+n:]
for p in ['content="%s"','Tá de Sacas · %s','"version":"%s"','Versão %s ·']:s=s.replace(p%old,p%V)
assert 'sacas-versao" content="'+V+'"' in s
o=Path(out);o.parent.mkdir(parents=True,exist_ok=True);o.write_text(s);print(o,len(s))
