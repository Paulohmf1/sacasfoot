import json,hashlib,os,time,urllib.request,urllib.error
from lp import UA
info=json.load(open('lpinfo.json'));out=json.load(open('lpneed.json'));logo=json.load(open('lplogo.json'))
OLD={'1eeR','H4SAN4TOR','clax','sowalio','z1k4'}
W=[v[2] for n,v in out.items() if v[2] and n not in OLD]+sorted({x for v in logo.values() for x in v.values() if x})
EST={k for k,v in json.load(open('est.json')).items() if v};H={x[0] for x in json.load(open('cslogos.json'))}
LL=[]
for t,v in logo.items():
  if t in EST or t in H:continue
  x=v.get('imagedark') or v.get('image')
  if x:LL.append(x)
W=LL+[x for x in W if x in {v[2] for v in out.values()}]
M=json.load(open('lpfiles.json')) if os.path.exists('lpfiles.json') else {}
os.makedirs('lpimg',exist_ok=True);bad=0
for k in W:
  if k in M or not info.get(k):continue
  u=info[k][0];f='lpimg/'+hashlib.md5(k.encode()).hexdigest()[:12]
  try:
    b=urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':UA}),timeout=40).read();open(f,'wb').write(b);M[k]=f
  except urllib.error.HTTPError as e:
    print(k,e.code,e.headers.get('Retry-After'),flush=True);bad+=1
    if e.code==429:time.sleep(int(e.headers.get('Retry-After') or 90))
    if bad>25:break
  except Exception as e:print(k,e)
  json.dump(M,open('lpfiles.json','w'),ensure_ascii=False);time.sleep(15)
print('baixados',len(M),'de',len(set(W)))
