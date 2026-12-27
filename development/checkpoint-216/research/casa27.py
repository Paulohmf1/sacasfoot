import json,re,sys,time,urllib.request as u,urllib.parse as q,os;sys.path.insert(0,'/tmp/t')
from oficial import nz
from urllib.parse import unquote
R=json.load(open('oficial_raw.json'));E=json.load(open('espn27.json'));CF=json.load(open('cf26.json'));LON=json.load(open('lon.json'))
NM={'Athletico-PR':'Athletico-PR','Atlético-MG':'Atlético Mineiro','Red Bull Bragantino':'RB Bragantino','Vasco da Gama':'Vasco','América Mineiro':'América-MG','Athletic':'Athletic-MG','Atlético Goianiense':'Atlético-GO','Operário PR':'Operário-PR'}
UA={'User-Agent':'Mozilla/5.0 (compatible; TaDeSacas/2.0; +https://github.com/Paulohmf1/sacasfoot)'}
def J(url):
  f='/tmp/t/pg/es_'+re.sub(r'\W+','_',url)[-150:]
  if not os.path.exists(f):
    time.sleep(.35);b=u.urlopen(u.Request(url,headers=UA),timeout=30).read();open(f,'wb').write(b)
  return json.load(open(f))
# elencos 2026 da ESPN (os vazios têm que ser pedidos com a temporada)
ES={}
for k,e in E.items():
  a=e['ath']
  if not a:
    for y in('?season=2026',):
      try:
        r=J(f"https://site.api.espn.com/apis/site/v2/sports/soccer/{e['lg']}/teams/{k}/roster{y}");a=[dict(id=x['id'],name=x['displayName'],full=x.get('fullName'),num=x.get('jersey'),pos=x.get('position',{}).get('abbreviation'),age=x.get('age'),nat=x.get('citizenship')) for x in r.get('athletes',[])]
      except Exception as x:print(e['name'],x)
  ES[NM.get(e['name'],e['name'])]=a
# base do jogo entra junto
G={}
for d in(0,2):
  for t in CF[d]:
    G[t['name']]=[dict(id=t['espnIds'][r][j],name=n,full=n,num=t['nums'][r][j],pos='GDMF'[r],age=t['ages'][r][j],sk=t['skills30'][r][j]) for r,row in enumerate(t['players']) for j,n in enumerate(row)]
    I={a['id'] for a in ES.get(t['name'],[])};ES.setdefault(t['name'],[]).extend(p for p in G[t['name']] if p['id'] not in I)
SK={p['id']:p['sk'] for L in G.values() for p in L}
print({c:len(v) for c,v in ES.items()})
GR={'GOL':'G','LD':'D','LE':'D','LAT':'D','ZAG':'D','VOL':'M','MEI':'M','CA':'F','PON':'F','ATA':'F',None:None}
OFF={}
bad=re.compile(r'massoterap|mordomo|designer|videomaker|goleira|zagueira|patroc')
for c,L in R.items():
  o=[];seen=set()
  for x in L:
    if x['staff'] and c!='Remo':continue
    t=x['t'];al=x['alt'];n=nz(t+' '+al)
    if bad.search(n):
      if 'goleira' in n and c=='Juventude':break
      continue
    if x['pos'] is None and c!='Cruzeiro' and c!='Fortaleza':continue
    if c in('Sport','Avaí','Ponte Preta','Vitória','Remo'):continue
    f=unquote(x['img'].split('?')[0]).split('/')[-1];num=None;full=''
    if 'squad-member' in f:full=re.sub(r'-\d{9,}.*','',f).replace('-',' ')
    if c=='São Bernardo':name=al;m=re.search(r'(\d+) Camisa',t);num=m and m[1];age=re.search(r'(\d+) Anos',t);age=age and int(age[1])
    else:
      age=None
      if c=='Botafogo-SP':
        m=re.match(r'([A-ZÀ-Ú ]+?) ([A-ZÀ-Ú][a-zà-ú].*?) [A-ZÀ-Ú-]{4,}',t);name=m[1].title() if m else t;full=m[2] if m else '';d=re.search(r'(\d\d)/(\d\d)/(\d{4})',t);age=d and (2026-int(d[3]))
      else:
        z=re.sub(r'Sobre o jogador.*|★|⭐|#','',t);m=re.match(r'\s*0?(\d{1,2})\b\.?\s',z);num=m and m[1]
        if c=='Criciúma':m=re.search(r'(\d+)\s*$',z);num=m and str(int(m[1]))
        z=re.sub(r'\d+\.?','',z)
        z=re.sub(r'(?i)\b(goleiros?|zagueiros?|lateral|laterais|volantes?|meio[s]?|meia|atacantes?|centroavante|centro-avante|extremo|campista[s]?|campo|direit[oa]s?|esquerd[oa]s?|DM|C)\b|(?<=\s)-+(?=\s)|-(?=\s|$)|^\s*-|-atacante|Centro-avante','',z);name=' '.join(z.split()).strip(' -/')
        if c=='Goiás' and name.startswith('Igor Cari'):name='Igor Cariús';num='16'
    if not name or len(name)>32:continue
    k=(nz(name),num)
    if k in seen:continue
    seen.add(k);o.append(dict(name=name.title() if name.isupper() else name,num=num,pos=x['pos'],full=full,age=age,img=x['img']))
  if len(o)>=14:OFF[c]=o
PL={'Goleiro':'GOL','Lateral Direito':'LD','Lateral Esquerdo':'LE','Zagueiro':'ZAG','Volante':'VOL','Meia':'MEI','Atacante':'ATA'}
OFF['Londrina']=[dict(name=a.split(' - ')[0].strip(),num=None,pos=PL.get(a.split(' - ')[-1].strip()),full=a.split(' - ')[0].strip(),age=None,img=i) for a,i in LON if a.split(' - ')[-1].strip() in PL]
def sc(o,p,same):
  a=nz(o['name']).split();b=nz(p['name']).split();f=set(nz(p.get('full') or '').split())|set(b);of=set(nz(o['full']).split());g=GR[o['pos']];pg={'GK':'G','G':'G','D':'D','M':'M','F':'F'}.get(p.get('pos'))
  a=[w for w in a if len(w)>1]
  if not a:return 0
  hit=sum(w in f for w in a);s=0
  if hit==len(a):s=3 if len(a)>1 or a==b else 2
  elif of and len(of&f-{'da','de','dos','silva','santos','souza','oliveira'})>=2:s=3
  elif hit and same and o['num'] and str(p.get('num'))==str(o['num']):s=1.5
  if s and same and o['num'] and str(p.get('num'))==str(o['num']):s+=2
  if of and len(of&f)>=2 :s+=1
  if s and g and pg and g!=pg:s-=.8 if {g,pg}=={'M','F'} or {g,pg}=={'D','M'} else 3
  return s
OUT={};U=[]
used={}
for c,L in OFF.items():
  P=[(sc(o,p,True),i,p) for i,o in enumerate(L) for p in ES[c]];P=[x for x in P if x[0]>=1.5];P.sort(key=lambda x:-x[0]);ti=set();tp=set()
  for s,i,p in P:
    if i in ti or p['id'] in tp:continue
    # ambíguo?
    ti.add(i);tp.add(p['id']);L[i].update(id=p['id'],eage=p.get('age'),como='clube',s=s,enome=p['name'],epos=p.get('pos'))
  print(c,len(L),'casados no clube',len(ti),'| faltam',[(o['name'],o['full'][:30],o['pos']) for i,o in enumerate(L) if i not in ti])
json.dump(dict(off=OFF,es=ES,sk=SK),open('casa1.json','w'),ensure_ascii=False)
