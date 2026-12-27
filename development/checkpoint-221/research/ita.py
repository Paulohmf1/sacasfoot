import json,subprocess,urllib.parse as q,re
UA='Mozilla/5.0 (compatible; TaDeSacas/2.0; +https://github.com/Paulohmf1/sacasfoot)'
def M(t,after='2026-03-01'):
  r=subprocess.run(['curl','-s','-m','25','-A',UA,'https://admin.itatiaia.com.br/wp-json/wp/v2/media?per_page=30&after='+after+'T00:00:00&_fields=date,source_url,title,caption,alt_text&search='+q.quote(t)],capture_output=True,text=True).stdout
  try:J=json.loads(r)
  except Exception:return[]
  return [(m['date'][:10],m['source_url'],re.sub('<[^>]+>','',m['title']['rendered']+' | '+m['caption']['rendered']).strip()[:110]) for m in J] if isinstance(J,list) else []
C=[];seen=set()
for n in 'Diogo Batista,Dixon Vera,Fabrício Isidoro,Lucas Belezi,Philipe Sampaio,Ronaldo Tavares,Wilinton Aponz,Zeca,Jhonathan,Jhonatan,Jhan Pool,Jhan Torres,Gian Cabezas,Gustavinho,Felipe Negrucci,Max Athletic,Jota Athletic,Verutti,Douglas Athletic,Enzo Athletic,Erick Athletic,Polli,Luiz Eduardo Athletic,Cauã Athletic,Antônio Athletic,Sidimar'.split(','):
  for d,u,t in M(n):
    if re.search('thletic(?!o)|jhonathan|SaveClip|saveclip|Aponz|Zeca|ZECA',t+u) and u not in seen:seen.add(u);C.append(dict(club='A',name=n,title=t,cap='',img=u));print(n,d,t)
for n in 'Cássio,Rafael Barcelos,Fábio,Heitor,Luidy,Gabriel Domingos,Felipe Amaral,Alê,Elizari,Júlio César,Murilo,Jorge Roa,Paulo Victor,Italo'.split(','):
  for d,u,t in M(n+' América')+M(n):
    if re.search('América|Coelho',t) and n.split()[-1].lower() in t.lower() and u not in seen:seen.add(u);C.append(dict(club='M',name=n,title=t,cap='',img=u));print(n,d,t)
json.dump(C,open('v3/cand.json','w'),ensure_ascii=False)
