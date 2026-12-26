import json,re,sys,time;sys.path.insert(0,'/tmp/t')
from lp import q
from lpp import f
O=json.load(open('lq.json'));print(O['KOI'][:700]);print(O['1eeR'][-900:]);print([re.findall(r'\|\s*image[^\n]*',O[n])[:4] for n in('Fnatic','KOI')])
F=sorted({f(c,'image') for c in O.values() if c and f(c,'image') and not f(c,'image').startswith('|')})
j=q(action='query',prop='imageinfo',iiprop='url|timestamp|size',iiurlwidth='700',titles='|'.join('File:'+x for x in F))['query']
I={p['title'][5:]:[(p.get('imageinfo') or [{}])[0].get(k) for k in('thumburl','timestamp','width','height','url')] for p in j['pages']}
json.dump(I,open('lqi.json','w'),ensure_ascii=False);[print(k,v[1:4],v[0]) for k,v in I.items()]
for s in ('fEAR Ukraine fnatic player','Brain47','PRIVATE team Clax 1eeR H4SAN4TOR','sh1nejezzz','gtw paiN'):
  r=q(action='query',list='search',srsearch=s,srlimit='6')['query']['search'];print(s,[x['title'] for x in r])
