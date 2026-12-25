import json,sys,os,re,random,urllib.request,concurrent.futures as cf
src=open('/tmp/t/sheet.py').read();J=json.load(open('/tmp/t/vet.json'));cut=[j for j in J if j[3]=='cut']
b0={22,25,27,53,55,57,59,68,70,75,79,83,85,88,93,94,97,100,117,118,119,121,122,129,137,139}
k1={0,1,3,5,6,7,8,9,11,12,14,15,16,19,21,23,24,26,27,28,29,33,34,35,37,38,39,40,42,43,49,51,53,54,56,58,61,62,63,64,66,68,69,70,74,76,77,78,81,83,84,85,116,117}
keep={};drop=[]
for i,j in enumerate(cut):
  ok=(i not in b0) if i<143 else (i-143) in k1
  if ok:keep[j[2]]=j[4]
  else:drop.append(j[2])
drop+=[j[2] for j in J if j[3]=='thumb'];json.dump([keep,drop],open('/tmp/t/vet1.json','w'));print(len(keep),len(drop))
E=json.load(open('/tmp/t/espn.json'));P=json.load(open('/tmp/t/o/players.json'));D=json.load(open('/tmp/t/leagues.json'))
yr=lambda e:int((E.get(e,[0])[1] or '0'*16)[12:16]) if E.get(e,[0])[0]==200 else 0
br=[(x[1],x[0],str(x[3]),'e','') for x in P if x[3] and str(x[3]) not in keep and yr(str(x[3])) and not any(h in (x[4] or '') for h in('palmeiras.com','saopaulofc','gremio'))]
w=[(p['name'],t['name'],p['id'],'e','') for l in D['leagues'] for t in l['teams'] for p in t['players'] if yr(p['id'])>=2022 and p['id'] not in {b[2] for b in br}];print(len(br),len(w));random.seed(3);W=random.sample(w,min(130,len(w)))
def g(x):
  f='/tmp/t/img/e'+x[2]
  if not os.path.exists(f):open(f,'wb').write(urllib.request.urlopen(f'https://a.espncdn.com/i/headshots/soccer/players/full/{x[2]}.png',timeout=20).read())
  return (x[0],x[1]+' '+str(yr(x[2])),x[2],'e','',f)
with cf.ThreadPoolExecutor(12) as ex:B=list(ex.map(g,br));V=list(ex.map(g,W))
json.dump([[b[2] for b in B],[b[2] for b in V],[x[2] for x in w]],open('/tmp/t/vet2.json','w'))
exec(src[src.index('F=ImageFont'):src.index("c=[j for j")].join(["from PIL import Image,ImageDraw,ImageFont\n",""]));sheet(B,'/tmp/t/sh_eb.png');sheet(V,'/tmp/t/sh_ew.png')
