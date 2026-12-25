import json,urllib.error,urllib.request,urllib.parse,gzip,time
UA='TaDeSacas/1.6 (https://github.com/Paulohmf1/sacasfoot; projeto de fa, contato via GitHub)'
last=0
def q(**k):
  global last
  time.sleep(max(0,32-(time.time()-last)));last=time.time()
  k.update(format='json',formatversion='2');d=urllib.parse.urlencode(k)
  for a in range(4):
   try:
    r=urllib.request.urlopen(urllib.request.Request('https://liquipedia.net/counterstrike/api.php?'+d,headers={'User-Agent':UA,'Accept-Encoding':'gzip'}),timeout=60);b=r.read();break
   except urllib.error.HTTPError as e:
    if e.code!=429:raise
    w=int(e.headers.get('Retry-After') or 0) or 90*(a+1);print('espera',w,flush=True);time.sleep(w)
  else:raise SystemExit('limite')
  return json.loads(gzip.decompress(b) if r.headers.get('Content-Encoding')=='gzip' else b)
if __name__=='__main__':
  j=q(action='query',prop='revisions',rvprop='content',rvslots='main',titles='Boombl4|BetBoom Team',redirects='1')
  for p in j['query']['pages']:print(p['title'],(p.get('revisions') or [{}])[0].get('slots',{}).get('main',{}).get('content','')[:900],'\n')
