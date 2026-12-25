import sys,json,re,collections,unicodedata,time;sys.path.insert(0,'/tmp/t')
src=open('/tmp/t/sq4.py').read();exec(src.split("print({c:len(v)")[0])
K=json.load(open('/tmp/t/kits4b.json'))
for c in Z:
  for w in Z[c]:
    for no,n in re.findall(r'\{\{football squad2 player\s*\|\s*no\s*=\s*(\d*)\s*\|\s*name\s*=\s*(.*?)\}\}',w):
      a,t=nm(n);S[c].append((a,t,no,''))
cl=[];[cl.append(x[0]) for x in P if x[3] and x[0] not in cl];tt={K['br|'+c][0]:c for c in cl};E=collections.defaultdict(list)
for i in range(0,len(tt),20):
  j=get('https://en.wikipedia.org/w/api.php?action=query&prop=revisions&rvprop=content&rvslots=main&redirects=1&format=json&formatversion=2&titles='+urllib.parse.quote('|'.join(list(tt)[i:i+20])),t=60);q=j['query'];r={x['to']:x['from'] for x in q.get('normalized',[])+q.get('redirects',[])}
  for p in q['pages']:
    w=p.get('revisions',[{}])[0].get('slots',{}).get('main',{}).get('content','');c=tt[r.get(p['title'],p['title'])]
    for m in re.findall(r'\{\{\s*(?:[Ff]s player|[Ff]ootball squad player|[Ff]s2? player)\s*\|(.*?)\}\}(?=\s*(?:\n|\{\{|$))',w):
      m=re.sub(r'\{\{.*','',m);f=dict((a.strip(),b.strip()) for a,b in re.findall(r'(\w+)\s*=\s*((?:\[\[[^\]]*\]\]|[^|])*)',m))
      if f.get('name'):a,t=nm(f['name']);E[c].append((a,t,f.get('no',''),f.get('pos','')))
print({c:len(v) for c,v in E.items()})
def match(S):
  A={}
  for x in P:
    if not x[3]:continue
    L=S.get(x[0],[]);n=nz(x[1]);t=set(n.split());num=str(x[5] or '')
    c=[y for y in L if nz(y[0])==n or (y[1] and nz(re.sub(r'\(.*','',y[1]))==n)]
    if not c:c=[y for y in L if nz(y[0]) and (set(nz(y[0]).split())<=t or t<=set(nz(y[0]).split()) or (y[1] and t<=set(nz(y[1]).split())))]
    if len(c)>1:d=[y for y in c if y[2]==num];c=d or [y for y in c if y[3]] or c
    if not c:c=[y for y in L if y[2]==num and num and set(nz((y[1] or '')+' '+y[0]).split())&t]
    if c:A[str(x[3])]=c[0]
  return A
A=match(S);B=match(E);print('pt',len(A),'en',len(B),'uniao',len(set(A)|set(B)))
def box(lang,tt):
  I={}
  for i in range(0,len(tt),50):
    j=get(f'https://{lang}.wikipedia.org/w/api.php?action=query&prop=revisions&rvprop=content&rvslots=main&rvsection=0&redirects=1&format=json&formatversion=2&titles='+urllib.parse.quote('|'.join(tt[i:i+50])),t=60);q=j.get('query',{});r=collections.defaultdict(list)
    for x in q.get('normalized',[])+q.get('redirects',[]):r[x['to']].append(x['from'])
    for p in q.get('pages',[]):
      w=p.get('revisions',[{}])[0].get('slots',{}).get('main',{}).get('content','');m=re.search(r'\|\s*(?:posi[cç][aã]o|position)\s*=\s*(.*?)(?=\n\s*\||\n\}\})',w,re.S|re.I)
      if m:
        g=[p['title']]+r[p['title']]
        for z in list(g):g+=r.get(z,[])
        for z in g:I[z]=clean(re.sub(r'<br\s*/?>','/',m.group(1)))[:300]
    time.sleep(1)
  return I
I=box('pt',sorted({v[1].split('#')[0] for v in A.values() if v[1]}));J=box('en',sorted({v[1].split('#')[0] for v in B.values() if v[1]}))
json.dump([A,I,B,J],open('/tmp/t/sq5.json','w'),ensure_ascii=False);print(len(I),len(J));import random
print(random.sample(list(J.items()),25))
