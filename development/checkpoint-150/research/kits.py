import sys,json,re,unicodedata;sys.path.insert(0,'/tmp/t')
from net import *
W=json.load(open('/tmp/t/wdclubs.json'));D=json.load(open('/tmp/t/leagues.json'))
def nz(s):
  s=unicodedata.normalize('NFKD',s.replace('ø','o').replace('ß','ss').replace('ı','i'));s=''.join(c for c in s if not unicodedata.combining(c)).lower();return re.sub(r'[^a-z0-9 ]',' ',s)
G={'fc','cf','ac','sc','ec','cd','ca','club','de','do','da','del','la','el','the','football','futebol','clube','futbol','association','calcio','afc','sk','fk','if','bk','ff','sv','as','ss','us','cs','ud','sd','rc','esporte','sport','sports','atletico','deportivo','al','y','e','and','ssc','ks','jk'}
def key(s):return ' '.join(nz(s).split())
def core(s):
  t=[x for x in nz(s).split() if x not in {'fc','cf','ac','sc','ec','cd','ca','club','de','do','da','del','the','football','futebol','clube','futbol','afc','fk','sk','if','ff','cf','calcio','sv','as'}];return ' '.join(t)
bad=re.compile(r"women|femin|reserve|\bB\b|\bII\b|U\d\d|academy|ladies|futsal|youth",re.I)
idx={}
for c,m in W.items():
  a={};b={}
  for t,al in m.items():
    if bad.search(t):continue
    for s in [t]+al:
      a.setdefault(key(s),set()).add(t);b.setdefault(core(s),set()).add(t)
  idx[c]=(a,b)
def cand(c,names):
  a,b=idx[c];o=[]
  for n in names:
    for t in a.get(key(n),[]):
      if t not in o:o.append(t)
  for n in names:
    for t in b.get(core(n),[]):
      if t not in o:o.append(t)
  return o
clubs=[];P=json.load(open('/tmp/t/o/players.json'));br=[]
[br.append(x[0]) for x in P if x[0] not in br]
s=open('/tmp/an/013.js').read();i=s.index('const STATE17=');st=s[i:s.index('};',i)]
reg=re.findall(r"(\w\w):\['[^']*',\[([^\]]*)\]",st);regc=[(uf,x) for uf,l in reg for x in re.findall(r"'([^']+)'",l)]
UF=dict((a or b,c) for a,b,c in re.findall(r"(?:'([^']+)'|(\w+)):'([A-Z]{2})'",s[i-9000:i]))
json.dump([regc,UF],open('/tmp/t/reg.json','w'),ensure_ascii=False)
for n in br:clubs.append(('br|'+n,'Brasil',[n]))
for uf,n in regc:clubs.append(('br|'+n,'Brasil',[n]))
for l in D['leagues']:
  for t in l['teams']:clubs.append((l['code']+'|'+t['name'],l['country'],[t['name'],t.get('short') or '']))
print(len(clubs));C={k:cand(c,n) for k,c,n in clubs}
alltit=sorted({t for v in C.values() for t in v[:6]});print('titles',len(alltit),'sem cand',sum(1 for v in C.values() if not v))
T={}
def pull(lang,tt):
  for i in range(0,len(tt),40):
    j=get(f'https://{lang}.wikipedia.org/w/api.php?action=query&prop=revisions&rvprop=content&rvslots=main&redirects=1&format=json&formatversion=2&titles='+urllib.parse.quote('|'.join(tt[i:i+40])),t=60)
    q=j['query'];nm={x['to']:x['from'] for x in q.get('normalized',[])+q.get('redirects',[])}
    for p in q['pages']:
      w=p.get('revisions',[{}])[0].get('slots',{}).get('main',{}).get('content','')
      T[lang+':'+nm.get(p['title'],p['title'])]=w[:14000]
pull('en',alltit)
json.dump([clubs,C,T],open('/tmp/t/wiki.json','w'),ensure_ascii=False)
def kit(w):
  f={k.strip().lower():re.sub(r'<!--.*?-->|<ref.*','',v).strip() for k,v in re.findall(r'\|\s*([\w ]+?)\s*=[ \t]*([^\n|}]*)',w)}
  o=[]
  for n in '123':
    b=f.get('body'+n,'').lstrip('#');
    if re.fullmatch(r'[0-9A-Fa-f]{6}',b) : o.append([b,f.get('pattern_b'+n,''),f.get('leftarm'+n,b).lstrip('#') or b,f.get('pattern_la'+n,''),f.get('rightarm'+n,b).lstrip('#') or b,f.get('pattern_ra'+n,'')])
    else:o.append(None)
  return o
K={};miss=[]
for k,c,n in clubs:
  best=None
  for t in C[k][:6]:
    w=T.get('en:'+t,'');
    if not re.search(r'infobox football club',w,re.I):continue
    kt=kit(w);sc=sum(1 for x in kt if x)*2-C[k].index(t)*1.0+(2 if kt[0] and re.search('2[67]',kt[0][1]) else 0)
    if kt[0] and (best is None or sc>best[0]):best=(sc,t,kt)
  if best:K[k]=[best[1],best[2]]
  else:miss.append(k)
json.dump(K,open('/tmp/t/kits.json','w'),ensure_ascii=False)
import collections
print('ok',len(K),'3 camisas',sum(1 for v in K.values() if all(v[1])),'2',sum(1 for v in K.values() if v[1][1]),'temporada 26/27',sum(1 for v in K.values() if re.search('2[67]',v[1][0][1])))
print('MISS',len(miss),miss)
print('BR 3a ausente',[k for k in K if k.startswith('br|') and not all(K[k][1])])
