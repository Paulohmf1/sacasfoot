import re,subprocess,html,json,time
UA='Mozilla/5.0 (compatible; TaDeSacas/2.0; +https://github.com/Paulohmf1/sacasfoot)'
def g(u):time.sleep(6);return subprocess.run(['curl','-sL','--compressed','-m','30','-A',UA,u],capture_output=True,text=True).stdout
T=json.load(open('fst.json'))
for r in re.split('~AA÷',g('https://www.flashscore.com.br/futebol/brasil/serie-d/')):
  for a,b,w in(('AE','PX','WU'),('AF','PY','WV')):
    n,i,s=[re.search(k+'÷([^¬]*)¬',r) for k in(a,b,w)]
    if n and i and s:T.setdefault(n.group(1),(i.group(1),s.group(1)))
W={'Botafogo-PB':'Botafogo-PB','Brusque':'Brusque','Floresta':'Floresta','Paysandu':'Paysandu','Ypiranga-RS':'Ypiranga','Guarani':'Guarani','Figueirense':'Figueirense','Maranhão':'Maranhão','Amazonas':'Amazonas','Caxias':'Caxias','Ituano':'Ituano','Volta Redonda':'Volta Redonda','Barra':'Barra-SC','Anápolis':'Anápolis','Uberlândia':'Uberlândia','ASA':'ASA'}
R={}
for c,k in W.items():
  if k not in T:print('sem',c,[x for x in T if 'ASA' in x or 'Uber' in x]);continue
  i,sl=T[k];s=g(f'https://www.flashscore.com.br/equipe/{sl}/{i}/elenco/')
  t=html.unescape(re.sub(r'\s+',' ',re.sub('<[^>]+>',' | ',re.sub(r'<(script|style).*?</\1>',' ',s,flags=re.S))));t=re.sub(r'(\| )+','| ',t);sec=None;P={}
  toks=[x.strip() for x in t.split('|')];r=None
  for j,x in enumerate(toks):
    if x in('Goleiros','Defensores','Meio-campistas','Atacantes'):r=['Goleiros','Defensores','Meio-campistas','Atacantes'].index(x)
    if x=='Técnico':r=None
    if r is not None and re.fullmatch(r'\d\d',x) and re.search('[A-Za-zÀ-ÿ]{2}',toks[j-1]) and toks[j-1] not in('Nome','Idade'):
      m=toks[j+1:j+3];n=toks[j-2] if re.fullmatch(r'\d{1,2}',toks[j-2]) else None
      mi=int(toks[j+2]) if re.fullmatch(r'\d+',toks[j+2]) else 0;k2=(toks[j-1],r)
      if k2 not in P or mi>P[k2]['min']:P[k2]=dict(n=toks[j-1],r=r,age=int(x),num=n,min=mi,j=toks[j+1])
  R[c]=list(P.values());print(c,len(P),[(p['n'],p['r'],p['age'],p['min']) for p in P.values()][:3],flush=True)
json.dump(R,open('fs.json','w'),ensure_ascii=False)
