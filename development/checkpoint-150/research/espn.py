import json,http.client,threading,queue,sys
d=json.load(open('/tmp/t/leagues.json'));P=json.load(open('/tmp/t/o/players.json'))
ids={str(p['id']) for l in d['leagues'] for t in l['teams'] for p in t['players']}|{str(x[3]) for x in P if x[3]}
q=queue.Queue();[q.put(i) for i in sorted(ids)];R={}
import urllib.request
def w():
  while 1:
    try:i=q.get_nowait()
    except queue.Empty:return
    for k in range(4):
      try:
        r=urllib.request.urlopen(urllib.request.Request(f'https://a.espncdn.com/i/headshots/soccer/players/full/{i}.png',method='HEAD'),timeout=20);R[i]=[200,r.headers.get('Last-Modified'),r.headers.get('Content-Length')];break
      except urllib.error.HTTPError as e:
        R[i]=[e.code]; 
        if e.code in(404,403):break
      except Exception as e:R[i]=[0]
T=[threading.Thread(target=w) for _ in range(24)];[t.start() for t in T];[t.join() for t in T]
json.dump(R,open('/tmp/t/espn.json','w'));import collections;print(collections.Counter(v[0] for v in R.values()))
print(collections.Counter((v[1] or '')[12:16] for v in R.values() if v[0]==200))
