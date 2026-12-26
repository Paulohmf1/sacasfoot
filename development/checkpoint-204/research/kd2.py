import json,hashlib,os,time,urllib.request,urllib.parse,urllib.error
W='/home/claude/paulohmf1/w160/development/';K=json.load(open(W+'checkpoint-150/modules/kits150.json'));T=json.load(open(W+'checkpoint-170/modules/kitimg170.json'));I=json.load(open('/tmp/t/inv.json'));N=[t['name'] for t in I['teams'][:40]]
Q=[]
for grp in (N[:20],N[20:]):
  for i in range(3):
    for c in grp:
      k=(K.get(c) or [])
      if i<len(k) and k[i]:
        for j,p in((1,'body'),(3,'left_arm'),(5,'right_arm')):
          if k[i][j] and p[0]+k[i][j] not in T:Q.append(('Kit_'+p+k[i][j]+'.png').replace(' ','_'))
Q=list(dict.fromkeys(Q));os.makedirs('/tmp/t/kit',exist_ok=True);print(len(Q),flush=True)
for f in Q:
  h=hashlib.md5(f.encode()).hexdigest();o='/tmp/t/kit/'+h
  if os.path.exists(o):continue
  while 1:
    try:
      b=urllib.request.urlopen(urllib.request.Request(f'https://upload.wikimedia.org/wikipedia/commons/{h[0]}/{h[:2]}/{urllib.parse.quote(f)}',headers={'User-Agent':'TaDeSacas/2.0 (https://github.com/Paulohmf1/sacasfoot)'}),timeout=30).read();open(o,'wb').write(b);print('ok',f,flush=True);break
    except urllib.error.HTTPError as e:
      print(f,e.code,e.headers.get('Retry-After'),flush=True)
      if e.code!=429:break
      time.sleep(int(e.headers.get('Retry-After') or 600)+10)
    except Exception as e:print(e,flush=True);time.sleep(60)
  time.sleep(62)
print('fim',flush=True)
