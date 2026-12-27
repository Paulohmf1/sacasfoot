"""Posições (P413) dos jogadores de cada Copa na Wikidata, via 'participou de' (P1344) da edição. Lido em 27/12/2026."""
import json,sys,time,urllib.request,urllib.parse
ED={'1950':'Q132515','1954':'Q131075','1958':'Q132533','1962':'Q160813','1966':'Q134202','1970':'Q132664','1974':'Q166121','1978':'Q46943','1982':'Q46934','1986':'Q46938','1990':'Q132529','1994':'Q101751','1998':'Q101730','2002':'Q47735','2006':'Q37285','2010':'Q176883','2014':'Q79859','2018':'Q170645','2022':'Q284163','2026':'Q5020214'}
def q(s):
  u='https://query.wikidata.org/sparql?format=json&query='+urllib.parse.quote(s)
  r=urllib.request.Request(u,headers={'User-Agent':'TaDeSacas/1.0 (minigame data; github Paulohmf1/sacasfoot)'})
  return json.load(urllib.request.urlopen(r,timeout=180))['results']['bindings']
import os
out=json.load(open('wd_copas.json')) if os.path.exists('wd_copas.json') else {}
for y,e in ED.items():
  if y in out: continue
  for tr in range(4):
    try:
      R=q('''SELECT ?p ?pl (GROUP_CONCAT(DISTINCT ?al;separator="|") AS ?alt) (GROUP_CONCAT(DISTINCT ?posl;separator="|") AS ?pos) WHERE { ?p wdt:P1344 wd:%s . ?p wdt:P106 wd:Q937857 .
   OPTIONAL{?p wdt:P413 ?po . ?po rdfs:label ?posl FILTER(lang(?posl)='en')} ?p rdfs:label ?pl FILTER(lang(?pl)='en') OPTIONAL{?p skos:altLabel ?al FILTER(lang(?al)='en')} } GROUP BY ?p ?pl'''%e);break
    except Exception as ex: print('retry',y,ex,flush=True);time.sleep(10)
  out[y]=[[x['p']['value'].split('/')[-1],x['pl']['value'],[a for a in x.get('alt',{}).get('value','').split('|') if a],[a for a in x.get('pos',{}).get('value','').split('|') if a]] for x in R]
  print(y,len(out[y]),flush=True);json.dump(out,open('wd_copas.json','w'),ensure_ascii=False);time.sleep(2)
json.dump(out,open('wd_copas.json','w'),ensure_ascii=False)
