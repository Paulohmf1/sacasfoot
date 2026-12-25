import json,urllib.request,urllib.parse,time,ssl,gzip
UA='TaDeSacas/1.3 (https://github.com/Paulohmf1/sacasfoot)'
def get(u,raw=False,t=30,tries=9):
  for k in range(tries):
    try:
      r=urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':UA}),timeout=t);b=r.read();return b if raw else json.loads(b)
    except urllib.error.HTTPError as e:
      if e.code in(429,503): time.sleep(int(e.headers.get('Retry-After') or 0) or 12*(k+1)); continue
      if e.code==404: return None
      raise
    except Exception: time.sleep(3)
  raise RuntimeError('fail '+u)
