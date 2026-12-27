import json,re,hashlib,os
s=open('/home/claude/paulohmf1/w160/channel-preview/football/game.html').read()
i=s.index('const CURRENT_FOOTBALL26=')+25;i=s.index('[',i);C,_=json.JSONDecoder().raw_decode(s[i:])
i=s.index('"Maringá":[["000000"');j=s.rfind('{"',0,i)
D,_=json.JSONDecoder().raw_decode(s[j:])
T=set()
for m in re.finditer(r'KITIMG170(?:=|\|\|\(window\.KITIMG170=\{\}\),)(\{")',s):
  try:T|=set(json.JSONDecoder().raw_decode(s[m.start(1):])[0])
  except Exception as e:print(e)
T|=set(json.load(open('/home/claude/paulohmf1/wfotos/kits.json')))
Q=[];
for d in(2,0):
  for t in C[d]:
    k=D.get(t['name']) or [];o=[]
    for v in range(3):
      a=k[v] if v<len(k) else None
      if not a:o.append('—');continue
      m=[p+a[x] for x,p in((1,'body'),(3,'left_arm'),(5,'right_arm')) if a[x] and p[0]+a[x] not in T];o.append('ok' if not m else str(len(m)));Q+=[(v,d,'Kit_'+f+'.png') for f in m]
    print(d,t['name'],o)
Q=list(dict.fromkeys(f.replace(' ','_') for v,d,f in sorted(Q,key=lambda q:(q[1]==0,q[0]))))
json.dump(Q,open('/tmp/t/falta.json','w'));print(len(Q),sum(os.path.exists('/tmp/t/kit/'+hashlib.md5(f.encode()).hexdigest()) for f in Q))
