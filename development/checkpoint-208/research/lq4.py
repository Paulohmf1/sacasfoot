import json,sys,time,os,urllib.request;sys.path.insert(0,'/tmp/t')
from lp import q
I=json.load(open('lqi.json'));N=['Fear at Stake Pulse Beat I.jpg','Brain at Journey Winter 2026.jpg','PRIVATE darkmode.png','PRIVATE lightmode.png','KOI 2024 blue allmode.png']
j=q(action='query',prop='imageinfo',iiprop='url|timestamp|size',iiurlwidth='600',titles='|'.join('File:'+x for x in N))['query']
for p in j['pages']:
  v=(p.get('imageinfo') or [{}])[0];I[p['title'][5:]]=[v.get(k) for k in('thumburl','timestamp','width','height','url')];print(p['title'],v.get('timestamp'),v.get('width'),v.get('height'))
json.dump(I,open('lqi.json','w'),ensure_ascii=False)
for k in N+['Dav1g at Roman Imperium Cup VIII.jpg','CacaNito at Esports World Cup 2026 LCQ.jpg','Alex at Roman Imperium Cup VIII.jpg']:
  o='lpn/'+k.replace(' ','_')
  if os.path.exists(o) or not I[k][0]:continue
  time.sleep(35)
  try:open(o,'wb').write(urllib.request.urlopen(urllib.request.Request(I[k][0],headers={'User-Agent':'TaDeSacas/2.0 (https://github.com/Paulohmf1/sacasfoot)'}),timeout=60).read())
  except Exception as e:print(k,e);time.sleep(60)
