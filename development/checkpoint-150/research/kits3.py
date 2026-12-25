import sys,json,re
code=open('/tmp/t/kits.py').read();exec(code.split("alltit=sorted")[0])
_,_,T=json.load(open('/tmp/t/wiki.json'))
exec(code[code.index('def pull'):code.index("pull('en',alltit)")])
M={'br|Athletico-PR':'Club Athletico Paranaense','br|Criciúma':'Criciúma Esporte Clube','br|Operário-PR':'Operário Ferroviário Esporte Clube','br|Ponte Preta':'Associação Atlética Ponte Preta','br|Floresta':'Floresta Esporte Clube','br|Maranhão':'Maranhão Atlético Clube','br|Ypiranga-RS':'Ypiranga Futebol Clube','br|ASA':'Agremiação Sportiva Arapiraquense','br|Gama':'Sociedade Esportiva do Gama','br|ABC':'ABC Futebol Clube','br|Nacional-AM':'Nacional Futebol Clube','br|São José-RS':'Esporte Clube São José','br|Ceilândia':'Ceilândia Esporte Clube','br|Capital-DF':'Capital Clube de Futebol','br|Operário-MT':'Clube Esportivo Operário Várzea-Grandense','br|São Raimundo-RR':'São Raimundo Esporte Clube (RR)','br|Bangu':'Bangu Atlético Clube','br|Novo Hamburgo':'Esporte Clube Novo Hamburgo','br|Aparecidense':'Associação Atlética Aparecidense','br|Goianésia':'Goianésia Esporte Clube','br|Juazeirense':'Sociedade Desportiva Juazeirense','br|Central':'Central Sport Club','br|Maguary':'Associação Atlética Maguary','br|Iguatu':'Associação Desportiva Iguatu','br|Cametá':'Cametá Sport Club','br|Bragantino-PA':'Bragantino Clube do Pará','br|Princesa do Solimões':'Princesa do Solimões Esporte Clube','br|Manauara':'Manauara Esporte Clube','br|Sobradinho':'Sobradinho Esporte Clube','br|Sergipe':'Club Sportivo Sergipe','br|Sousa':'Sousa Esporte Clube','br|Serra Branca':'Serra Branca Esporte Clube','br|IAPE':'Instituto de Administração de Projetos Educacionais Futebol Clube','br|Imperatriz':'Sociedade Imperatriz de Desportos','br|Galvez':'Galvez Esporte Clube','br|GAS':'Grêmio Atlético Sampaio','br|Rio Negro-RR':'Atlético Rio Negro Clube (RR)','br|Náutico-RR':'Náutico Futebol Clube (Roraima)'}
A={}
for k,c,n in clubs:
  g=[M[k]] if k in M else []
  b=n[0];A[k]=g+C_ if False else g
  C=None
C={k:cand(c,n) for k,c,n in clubs}
first={}
def kit(w):
  f={k.strip().lower():re.sub(r'<!--.*?-->|<ref.*','',v).strip() for k,v in re.findall(r'\|\s*([\w ]+?)\s*=[ \t]*([^\n|}]*)',w)};o=[]
  hx=lambda s:(s.lstrip('#').strip()[:6] if re.fullmatch(r'[0-9A-Fa-f]{6,7}',s.lstrip('#').strip()) else '')
  for n in '123':
    p=f.get('pattern_b'+n,'');b=hx(f.get('body'+n,''))
    if b or p:o.append([b or 'FFFFFF',p,hx(f.get('leftarm'+n,'')) or b or 'FFFFFF',f.get('pattern_la'+n,''),hx(f.get('rightarm'+n,'')) or b or 'FFFFFF',f.get('pattern_ra'+n,'')])
    else:o.append(None)
  return o
ib=lambda w:re.search(r'infobox (association )?football club|infobox club de football|pattern_b1',w,re.I)
G={}
for k,c,n in clubs:
  if any(ib(T.get('en:'+t,'')) and kit(T['en:'+t])[0] for t in C[k][:6]):continue
  b=n[0];s=re.sub(r'\s+(FC|SC|CF|F\.C\.)$','',b);x=[M[k]] if k in M else []
  for y in {b,s}:x+=[y,y+' FC',y+' F.C.',y+' SC',y+' CF','FC '+y,'Club '+y,'CD '+y,y+' FK','AC '+y,'Al-'+y[3:]+' FC' if y[:3]=='Al ' else y+' S.K.',y+' (football club)',y+' F.K.','Deportivo '+y,'Club Atlético '+y]
  if c=='Brasil' and k not in M:x+=[b.split('-')[0]+' Esporte Clube',b.split('-')[0]+' Futebol Clube']
  G[k]=list(dict.fromkeys(x));C[k]=G[k]+C[k]
tt=sorted({t for v in G.values() for t in v if 'en:'+t not in T});print('tentar',len(G),'clubes',len(tt),'titulos',flush=True)
pull('en',tt)
EN={'Brasil':'Brazil','Inglaterra':'England','Espanha':'Spain','Itália':'Italy','Alemanha':'German','França':'France','Holanda':'Netherlands','Bélgica':'Belgi','Turquia':'Turk','Escócia':'Scot','Grécia':'Greece','Áustria':'Austria','Suíça':'Swi','Dinamarca':'Denmark','Noruega':'Norw','Suécia':'Swed','Rússia':'Russia','Colômbia':'Colombia','Uruguai':'Uruguay','Equador':'Ecuador','Paraguai':'Paraguay','Bolívia':'Bolivia','México':'Mexic','Estados Unidos':'United States','Japão':'Japan','Arábia Saudita':'Saudi','Índia':'India','Austrália':'Australia','África do Sul':'South Africa','Nigéria':'Nigeria'}
yr=lambda x:max([int(y) for y in re.findall(r'(2[0-9])(?=\D|2[0-9]|$)',(x or ['',''])[1])]+[0])
K={};miss=[]
for k,c,n in clubs:
  best=None;L=C[k][:40]
  for i,t in enumerate(L):
    w=T.get('en:'+t,'')
    if not ib(w):continue
    if k in G and EN.get(c,c)[:6] not in w[:6000]:continue
    kt=kit(w)
    if not kt[0]:continue
    sc=sum(1 for x in kt if x)*2-min(i,6)+(2 if yr(kt[0])>=26 else 0)+(5 if k in M and t==M[k] else 0)
    if best is None or sc>best[0]:best=(sc,t,kt)
  if best:K[k]=[best[1],best[2]]
  else:miss.append(k)
print('ok',len(K),'MISS',len(miss),miss,flush=True)
tt=sorted({v[0] for v in K.values()});PT={}
for i in range(0,len(tt),45):
  j=get('https://en.wikipedia.org/w/api.php?action=query&prop=langlinks|pageprops&ppprop=wikibase_item&lllang=pt&lllimit=500&redirects=1&format=json&formatversion=2&titles='+urllib.parse.quote('|'.join(tt[i:i+45])));q=j['query'];r={x['to']:x['from'] for x in q.get('normalized',[])+q.get('redirects',[])}
  for p in q['pages']:PT[r.get(p['title'],p['title'])]=[(p.get('langlinks')or[{}])[0].get('title'),p.get('pageprops',{}).get('wikibase_item')]
pull('pt',sorted({v[0] for v in PT.values() if v[0]}))
k2=open('/tmp/t/kits2.py').read();exec(k2[k2.index('def ptkit'):k2.index('need=[k')].replace("if re.fullmatch('[0-9A-Fa-f]{6}',b):","if re.fullmatch('[0-9A-Fa-f]{6}',b) or f.get('skin'+n):\n      b=b if re.fullmatch('[0-9A-Fa-f]{6}',b) else 'FFFFFF'"))
ad=0
for k in K:
  p=PT.get(K[k][0]);w=T.get('pt:'+(p[0] or ''),'') if p else '';K[k]=[K[k][0],K[k][1],p and p[1]]
  if not w:continue
  pk=ptkit(w)
  if pk[0] and yr(pk[0])>yr(K[k][1][0]):K[k][1]=[pk[0],pk[1] or K[k][1][1],pk[2] or K[k][1][2]];ad+=1
  for i in(1,2):
    if not K[k][1][i] and pk[i]:K[k][1][i]=pk[i];ad+=1
print('pt melhorou',ad)
json.dump(K,open('/tmp/t/kits2.json','w'),ensure_ascii=False)
print(len(K),'com 3:',sum(1 for v in K.values() if all(v[1])),'2+:',sum(1 for v in K.values() if v[1][1]),'BR',sum(k[:3]=='br|' for k in K),'BR com 3',sum(1 for k,v in K.items() if k[:3]=='br|' and all(v[1])))
