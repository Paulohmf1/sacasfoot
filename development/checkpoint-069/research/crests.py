import json,urllib.request,concurrent.futures,subprocess,base64
from pathlib import Path
d=Path(__file__).parent
C=json.loads((d.parent.parent/'checkpoint066/modules/crest-index.json').read_text())
M=json.loads((d.parent.parent/'assetwork/media-final.json').read_text())
# Existing identity-verified ESPN club IDs, priority international opponents and lower divisions.
keys=[x for x in C if not ('team:'+x in M or 'crest:'+x in M)]
priority=['River Plate','Boca Juniors','Racing Club','Nacional','Peñarol','Cerro Porteño','Alianza Lima','Barcelona SC','Libertad','Estudiantes','Independiente','Sporting Cristal','Talleres','Huracán','Colo-Colo','LDU Quito','Olimpia','Millonarios','The Strongest','Bolívar']
keys=sorted(keys,key=lambda k:(0 if k in priority else 1,list(C).index(k)))[:48]
def fetch(n):
 try:
  u='https://a.espncdn.com/i/teamlogos/soccer/500/'+C[n]+'.png'
  with urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'Mozilla/5.0'}),timeout=14) as r:b=r.read(2000000)
  if not b.startswith(b'\x89PNG'):return
  dims=subprocess.run(['magick','identify','-format','%w %h','-'],input=b,stdout=subprocess.PIPE,stderr=subprocess.PIPE,check=True,timeout=8).stdout.decode().split()
  if len(dims)!=2 or min(map(int,dims))<100:return
  z=subprocess.run(['magick','-','-resize','160x160>','-strip','-quality','90','webp:-'],input=b,stdout=subprocess.PIPE,stderr=subprocess.PIPE,check=True,timeout=8).stdout
  if len(z)<1300:return
  print(n,len(z),flush=True);return n,{'id':C[n],'source':u,'data':'data:image/webp;base64,'+base64.b64encode(z).decode()}
 except Exception as e:print(n,'FAIL',str(e)[:70],flush=True)
with concurrent.futures.ThreadPoolExecutor(max_workers=12) as p:r=dict(x for x in p.map(fetch,keys) if x)
(d.parent/'modules/crests.json').write_text(json.dumps(r,ensure_ascii=False,separators=(',',':')))
print('TOTAL',len(r))
