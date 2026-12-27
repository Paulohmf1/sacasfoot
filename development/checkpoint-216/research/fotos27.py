import json,re
N=json.load(open('novo27.json'));s=open('/tmp/t/n215/game.html').read();i=s.index('window.PHOTO170={');P=json.loads(s[i+16:s.index('}',i)+1]);CF=json.load(open('cf26.json'))
W={x:t['name'] for d in(0,2) for t in CF[d] for r in t['espnIds'] for x in r};o=[];rem=[]
for c,L in N.items():
  for p in L:
    mud=p['id'] in W and W[p['id']]!=c
    if p.get('img') and (p['id'] not in P or mud):o.append([p['id'],p['name'],c,p['img'],5,None,'bra'])
    if mud and p['id'] in P:rem.append((p['id'],p['name'],W[p['id']],c))
ren=[(k,W[p['id']],p['name']) for c,L in N.items() for p in L for k in [p['id']] if k in W and p['name'] not in [n for d in(0,2) for t in CF[d] for r in t['players'] for n in r]]
print(len(o),'fotos a buscar; mudaram de clube com foto antiga',rem,'\nrenomeados',[(a[1],a[2]) for a in ren])
for x in o:
  m=re.search(r'_next/image\?url=([^&]+)',x[3])
  if m:
    from urllib.parse import unquote,urljoin
    x[3]=urljoin(x[3],unquote(m[1]))
json.dump(o,open('g_f27.json','w'),ensure_ascii=False);json.dump([r[0] for r in rem],open('rem27.json','w'))
