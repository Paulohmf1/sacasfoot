import json,re,html
exec(open('col3.py').read().split('S=json')[0])
seen={}
for q in ('vila nova contratação','vila nova anuncia','vila nova renova','vila nova saída','vila nova elenco 2027','Kaká vila nova','Lourenço vila nova','César Martins vila nova','Eduardo Ribeiro vila nova','Lucas Rodrigues vila nova'):
  for p in json.loads(get('https://esportegoiano.com.br/wp-json/wp/v2/posts?per_page=30&_embed=wp:featuredmedia&after=2026-11-29T00:00:00&_fields=id,date,title,content,_links,_embedded&search='+U.quote(q))):
    seen[p['id']]=p
R=[]
for p in sorted(seen.values(),key=lambda p:p['date']):
  t=html.unescape(p['title']['rendered']);fm=(p.get('_embedded',{}).get('wp:featuredmedia') or [{}])[0];b=html.unescape(re.sub(r'\s+',' ',re.sub('<[^>]+>',' ',p['content']['rendered'])));b=re.sub(r'Mais do Tigrão:.*?(?=[A-Z][a-zà-ú]+ [a-zà-ú]+ [a-zà-ú]+)','',b)
  if 'Vila' not in t+b[:300]:continue
  R.append((p['date'][:10],t,fm.get('source_url'),b));print(p['date'][:10],t,'|',(fm.get('source_url')or'').split('/')[-1],'|',re.sub('<[^>]+>','',(fm.get('caption')or{}).get('rendered',''))[:60])
json.dump(R,open('vn.json','w'),ensure_ascii=False)
for r in R:
  if re.search('novidades no elenco|sai: entenda|aposentadoria|Rafa Silva|Kaká|Lourenço|César Martins|Eduardo Ribeiro|Lucas Rodrigues|lista|dispensa|deixa|despede',r[1]):print('\n###',r[0],r[1],'\n',r[3][:1300])
