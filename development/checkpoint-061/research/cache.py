import json,urllib.request,concurrent.futures,subprocess,base64
from pathlib import Path
root=Path(__file__).parent.parent
data=json.loads((root/'modules/portraits.json').read_text())
def cache(c):
 if c['status']!='verified':return
 try:
  with urllib.request.urlopen(urllib.request.Request(c['url'],headers={'User-Agent':'Mozilla/5.0'}),timeout=12) as f:b=f.read(4000001)
  if len(b)>4000000:raise ValueError('too large')
  # Technical thumbnail encoding only: preserve entire frame and transparency.
  out=subprocess.run(['magick','-','-auto-orient','-resize','400x460>','-strip','-quality','86','webp:-'],input=b,stdout=subprocess.PIPE,stderr=subprocess.PIPE,check=True,timeout=8).stdout
  if len(out)>180000:raise ValueError('thumb too large')
  return [c['mode']+':'+c['key'],'data:image/webp;base64,'+base64.b64encode(out).decode()]
 except Exception as e: print(c['name'],str(e)[:100])
with concurrent.futures.ThreadPoolExecutor(max_workers=8) as p:out=dict(x for x in p.map(cache,data['items']) if x)
(root/'modules/offline.json').write_text(json.dumps(out,separators=(',',':')))
print('offline',len(out),sum(len(v) for v in out.values()))
