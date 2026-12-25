import json,hashlib,os,time,urllib.request,urllib.parse,urllib.error,sys
K=json.load(open('/home/claude/paulohmf1/w160/development/checkpoint-150/modules/kits150.json'));I=json.load(open('inv.json'))
pl=[];[pl.append(x[0]) for x in I['pl'] if x[0] not in pl]
AB=[c for c in pl if any(y[0]==c and y[2] for y in I['pl'])][:44];W=[]
for c in AB:
  for k in K.get(c,[]):
    if k:
      for i,p in ((1,'body'),(3,'left_arm'),(5,'right_arm')):
        if k[i]:W.append(('Kit_'+p+k[i]+'.png').replace(' ','_'))
W=list(dict.fromkeys(W));print(len(AB),len(W),[c for c in AB if c not in K],flush=True);os.makedirs('kit',exist_ok=True);n=0
for f in W:
  o='kit/'+hashlib.md5(f.encode()).hexdigest()
  if os.path.exists(o):continue
  h=hashlib.md5(f.encode()).hexdigest();u=f'https://upload.wikimedia.org/wikipedia/commons/{h[0]}/{h[:2]}/{urllib.parse.quote(f)}'
  for a in range(5):
    try:
      b=urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'TaDeSacas/1.6 (https://github.com/Paulohmf1/sacasfoot)'}),timeout=30).read();open(o,'wb').write(b);n+=1;break
    except urllib.error.HTTPError as e:
      print(f,e.code,e.headers.get('Retry-After'),flush=True)
      if e.code==429:time.sleep(int(e.headers.get('Retry-After') or 60)+5)
      else:break
  time.sleep(11)
json.dump(W,open('kitw.json','w'));print('fim',n,flush=True)
