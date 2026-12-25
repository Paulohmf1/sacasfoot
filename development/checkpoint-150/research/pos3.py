import json,sys,time;sys.path.insert(0,'/tmp/t')
from net import *
K=json.load(open('/tmp/t/kits4.json'));P=json.load(open('/tmp/t/o/players.json'))
cl=[];[cl.append(x[0]) for x in P if x[3] and x[0] not in cl]
def sp(q):
  for a in range(4):
    try:return get('https://query.wikidata.org/sparql?format=json&query='+urllib.parse.quote(q),t=75)['results']['bindings']
    except Exception as e:time.sleep(5)
OPT='OPTIONAL{?p wdt:P413 ?po} OPTIONAL{?p wdt:P569 ?b} OPTIONAL{?p wdt:P3681 ?e} OPTIONAL{?p rdfs:label ?l FILTER(LANG(?l)="en")} OPTIONAL{?p rdfs:label ?lp FILTER(LANG(?lp)="pt")} OPTIONAL{?p skos:altLabel ?al FILTER(LANG(?al) IN("pt","en","es"))} OPTIONAL{?en schema:about ?p; schema:isPartOf <https://en.wikipedia.org/>} OPTIONAL{?pt schema:about ?p; schema:isPartOf <https://pt.wikipedia.org/>}'
H='SELECT ?p ?b ?e ?l ?lp ?en ?pt (GROUP_CONCAT(DISTINCT ?al;separator="|") AS ?als) (GROUP_CONCAT(DISTINCT ?po;separator="|") AS ?ps) WHERE{ %s '+OPT+'} GROUP BY ?p ?b ?e ?l ?lp ?en ?pt'
out={}
for c in cl:
  q=(K.get('br|'+c)or[0,0,None])[2]
  if not q:
    r=sp('SELECT ?c WHERE{?a schema:about ?c; schema:name "%s"@en; schema:isPartOf <https://en.wikipedia.org/>}'%K['br|'+c][0]) if 'br|'+c in K else None
    q=r[0]['c']['value'].split('/')[-1] if r else None
  if not q:print('sem q',c);continue
  r=sp(H%('?p wdt:P54 wd:%s; wdt:P569 ?bb. FILTER(YEAR(?bb)>1983)'%q));out[c]=[{k:v['value'] for k,v in b.items()} for b in r or []];print(c,len(out[c]),flush=True)
r=sp(H%'?p wdt:P3681 ?ee.');out['*']=[{k:v['value'] for k,v in b.items()} for b in r or []];print('*',len(out['*']))
json.dump(out,open('/tmp/t/wdbr.json','w'),ensure_ascii=False)
