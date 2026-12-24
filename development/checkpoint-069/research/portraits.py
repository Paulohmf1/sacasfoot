import re,json,urllib.request,concurrent.futures,subprocess,base64
from pathlib import Path
d=Path(__file__).parent
roster=json.loads((d.parent.parent/'checkpoint061/research/rosters.json').read_text())['teams']
sp=dict(re.findall(r'<a href="https://www.saopaulofc.net/atleta/([^"]+)"><img src="([^"]+)"',(d/'spfc.html').read_text()))
gr={n.strip():url for url,n in re.findall(r"background:url\('([^']+)'\);\"> <span class=\"numero\">.*?</span> <span class=\"nome\">([^<]+)<br", (d/'gremio.html').read_text())}
spkeys={'Rafael':'rafael','Carlos Coronel':'coronel','Robert Arboleda':'arboleda','Enzo Díaz':'enzo','Rafael Tolói':'rafael-toloi','Cédric':'cedric','Iago':'iago','Wendell':'wendell','Lucas Ramon':'lucas-ramon','Buta':'buta','Domingos Duarte':'domingos-duarte','Marcos Antonio':'marcos-antonio','Damián Bobadilla':'bobadilla','Newton':'newton-jr','Pablo Maia':'pablo-maia','Cauly':'cauly','Danielzinho':'danielzinho','Lucas Moura':'lucas','Jonathan Calleri':'calleri','Luciano':'luciano','Ferreira':'ferreira','André Silva':'andre-silva'}
grkeys={'Weverton':'Weverton','Gabriel Grando':'Gabriel Grando','Wálter Kannemann':'Kannemann','João Pedro':'João Pedro','Fabián Balbuena':'Fabián Balbuena','Wagner Leonardo':'Wagner Leonardo','Marcos Rocha':'Marcos Rocha','Marlon':'Marlon','Caio Paulista':'Caio Paulista','Juan Nardoni':'Juan Nardoni','Dodi':'Dodi','Erick Noriega':'Erick Noriega','Mathías Villasanti':'Villasanti','Martin Braithwaite':'Braithwaite','Cristian Pavón':'Pavon','Francis Amuzu':'Amuzu','Mateus Tetê':'Tetê'}
tasks=[]
for t in roster:
 if t['name'] not in ['São Paulo','Grêmio']:continue
 for p in t['players']:
  name=p['name'];spfc=t['name']=='São Paulo'
  slug=(spkeys if spfc else grkeys).get(name)
  if not slug:continue
  url=sp.get(slug+'/') if spfc else gr.get(slug)
  if url:tasks.append(dict(mode='fm',key=p['id'],name=name,team=t['name'],url=url,page='https://www.saopaulofc.net/esporte/futebol-masculino-profissional/' if spfc else 'https://gremio.net/futebol/profissional'))
def get(x):
 try:
  with urllib.request.urlopen(urllib.request.Request(x['url'],headers={'User-Agent':'Mozilla/5.0'}),timeout=16) as f: b=f.read(6000001)
  if len(b)>6000000:raise ValueError('large')
  dims=subprocess.run(['magick','identify','-format','%w %h','-'],input=b,stdout=subprocess.PIPE,stderr=subprocess.PIPE,check=True,timeout=8).stdout.decode().split()
  if len(dims)!=2 or min(map(int,dims))<180:raise ValueError('too small')
  out=subprocess.run(['magick','-','-resize','340x400>','-strip','-quality','83','webp:-'],input=b,stdout=subprocess.PIPE,stderr=subprocess.PIPE,check=True,timeout=8).stdout
  if not 3000<len(out)<180000:raise ValueError('invalid thumbnail')
  x.update(status='verified',width=int(dims[0]),height=int(dims[1]),bytes=len(b))
  print(x['name'],len(out),flush=True)
  return x,'data:image/webp;base64,'+base64.b64encode(out).decode()
 except Exception as e:print(x['name'],'FAIL',str(e)[:100],flush=True)
with concurrent.futures.ThreadPoolExecutor(max_workers=10) as p: res=[x for x in p.map(get,tasks) if x]
(d.parent/'modules/portraits.json').write_text(json.dumps({'items':[x[0] for x in res],'offline':{'fm:'+x[0]['key']:x[1] for x in res}},separators=(',',':'),ensure_ascii=False))
print('TOTAL',len(res),'of',len(tasks))
