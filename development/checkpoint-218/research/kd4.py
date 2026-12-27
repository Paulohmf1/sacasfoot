import json,hashlib,os,time,urllib.request,urllib.parse,urllib.error,sys
P=float(sys.argv[1]);t0=time.time();L=float(sys.argv[2]);n=0
for f in json.load(open('/tmp/t/falta.json')):
  h=hashlib.md5(f.encode()).hexdigest();o='/tmp/t/kit/'+h
  if os.path.exists(o) or os.path.exists(o+'.404'):continue
  while 1:
    if time.time()-t0>L:print('tempo',n);sys.exit()
    try:open(o,'wb').write(urllib.request.urlopen(urllib.request.Request(f'https://upload.wikimedia.org/wikipedia/commons/{h[0]}/{h[:2]}/{urllib.parse.quote(f)}',headers={'User-Agent':'TaDeSacas/2.0 (https://github.com/Paulohmf1/sacasfoot)'}),timeout=30).read());n+=1;break
    except urllib.error.HTTPError as e:
      print(f,e.code,e.headers.get('Retry-After'),'após',n,flush=True)
      if e.code!=429:open(o+'.404','w').close();break
      time.sleep(int(e.headers.get('Retry-After') or 600)+5)
    except Exception as e:print(e);time.sleep(20)
  time.sleep(P)
print('fim',n)
