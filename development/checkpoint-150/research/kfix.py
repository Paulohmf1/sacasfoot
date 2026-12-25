import sys,json,re,time;sys.path.insert(0,'/tmp/t')
from net import *
K=json.load(open('/tmp/t/kits4.json'));T={}
s=open('/tmp/t/kits.py').read();exec(s[s.index('def pull'):s.index("pull('en',alltit)")])
c3=open('/tmp/t/kits3.py').read();exec(c3[c3.index('def kit(w)'):c3.index('ib=lambda')])
F={'br|Vitória':'Esporte Clube Vitória','br|Botafogo':'Botafogo de Futebol e Regatas','br|Ferroviário':'Ferroviário Atlético Clube (CE)','br|Laguna':'Laguna Sociedade Anônima do Futebol','br|Santa Cruz-AC':'Santa Cruz Futebol Clube (AC)','br|Bahia de Feira':'Associação Desportiva Bahia de Feira'}
pull('en',list(F.values()))
for k,t in F.items():
  w=T.get('en:'+t,'');x=kit(w) if w else [None]
  if x[0]:K[k]=[t,x,None];print(k,x)
  else:K.pop(k,None);print('sem',k)
for k in ('bra.1|Vitória','bra.1|Botafogo'):
  if k in K and 'br|'+k.split('|')[1] in K:K[k]=K['br|'+k.split('|')[1]]
json.dump(K,open('/tmp/t/kits5.json','w'),ensure_ascii=False)
pre={1:'Kit_body',3:'Kit_left_arm',5:'Kit_right_arm'};U=set()
for v in K.values():
  for kt in v[1]:
    if kt:
      for i in(1,3,5):
        if kt[i]:U.add('File:'+(pre[i]+kt[i].strip()+'.png').replace('_',' '))
U=sorted(U);ok={};print(len(U),flush=True)
for i in range(0,len(U),50):
  j=get('https://commons.wikimedia.org/w/api.php?action=query&prop=imageinfo&iiprop=size&format=json&formatversion=2&titles='+urllib.parse.quote('|'.join(U[i:i+50])),t=60)
  q=j.get('query',{});nm={x['to']:x['from'] for x in q.get('normalized',[])}
  for p in q.get('pages',[]):ok[nm.get(p['title'],p['title'])]=0 if p.get('missing') else p.get('imageinfo',[{}])[0].get('width',1)
  if i%1000==0:print(i,len(ok),flush=True);json.dump(ok,open('/tmp/t/kitok.json','w'),ensure_ascii=False)
  time.sleep(1.5)
json.dump(ok,open('/tmp/t/kitok.json','w'),ensure_ascii=False);print('done',len(ok),sum(1 for v in ok.values() if not v))
