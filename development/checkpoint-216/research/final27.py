import json,re,sys,statistics as st,collections;sys.path.insert(0,'/tmp/t')
import io,contextlib
with contextlib.redirect_stdout(io.StringIO()):
  import monta27 as M
OFF=json.load(open('casa3.json'));CF=M.CF;ES=M.ES;info=M.info
for c,n in(('Goiás','Fábio Alemão'),('Atlético Mineiro','Tomás Perez'),('Náutico','Tiago Massa')):
  for o in OFF[c]:
    if o['name']==n:o.pop('id',None)
for old,i in(('São Bernardo','198808'),('Operário-PR','237485'),('Operário-PR','198283')):OFF[old]=[o for o in OFF[old] if o.get('id')!=i]
OFF['Operário-PR']=[o for o in OFF['Operário-PR'] if o['name']!='Hildeberto Pereira']
ROLE={'GOL':0,'LD':1,'LE':1,'LAT':1,'ZAG':1,'VOL':2,'MEI':2,'CA':3,'PON':3,'ATA':3};EP={'G':0,'GK':0,'D':1,'M':2,'F':3}
G={};
for d in(0,2):
  for t in CF[d]:G[t['name']]=[dict(id=t['espnIds'][r][j],name=n,r=r,num=t['nums'][r][j],age=t['ages'][r][j],sk=t['skills30'][r][j]) for r,row in enumerate(t['players']) for j,n in enumerate(row)]
SK={p['id']:p for L in G.values() for p in L};WHERE={p['id']:c for c,L in G.items() for p in L}
import difflib
usado={o['id'] for L in OFF.values() for o in L if 'id' in o}
for c,L in OFF.items():
  for o in L:
    if 'id' in o:continue
    if o['name']=='Calleri':continue
    a=M.nz(o['name']).split();r=ROLE.get(o['pos'])
    h=[p for p in G[c] if p['id'] not in usado and (r is None or p['r']==r) and (set(M.nz(p['name']).split())<=set(a) or difflib.SequenceMatcher(None,M.nz(p['name']),M.nz(o['name'])).ratio()>.86 or M.nz(o['name']).startswith(M.nz(p['name'])) or M.nz(o['full']).split()[-1:]==M.nz(p['name']).split())]
    if (c,o['name'])==('Fortaleza','Maurício Mucuri'):h=[p for p in G[c] if p['name']=='Maurício Júnior']
    if (c,o['name'])==('Fortaleza','Vinícius Silvestre'):h=[p for p in G[c] if p['name']=='Vinicius' and p['r']==0]
    if len(h)==1:o['id']=h[0]['id'];usado.add(o['id']);o['eage']=h[0]['age'];print('alias',c,o['name'],'=',h[0]['name'],h[0]['num'],o['num'],h[0]['r'])
    elif h:print('ambíguo',c,o['name'],[p['name'] for p in h])
claim={o['id']:c for c,L in OFF.items() for o in L if 'id' in o}
MAX=[4,10,10,8];MIN=[3,8,7,5];sid=9900001;N={};rep={};semid=[];FOTO=[];POSN={}
ACC=lambda n:n
for c,g in G.items():
  base=[st.median([p['sk'] for p in g if p['r']==r]) for r in range(4)];lo=min(p['sk'] for p in g);out=[]
  if c in OFF:
    pre={p['id']:p for p in g}
    for o in OFF[c]:
      if 'id' not in o:
        if o.get('age') and o['pos']:o['id']=str(sid);sid+=1;o['eage']=o['age']
        else:semid.append((c,o['name']));continue
      i=o['id'];r=ROLE.get(o['pos']);r=EP.get(o.get('epos')) if r is None else r
      if i in SK:r0=SK[i]['r'];r=r if o['pos'] and o['pos']!='LAT' and abs(r-r0)>1 else r0
      if r is None:semid.append((c,o['name']));continue
      age=(SK[i]['age'] if i in SK else None) or o.get('eage') or info(i)[2]
      if not age:semid.append((c,o['name'],'sem idade'));continue
      if i in SK:sk=SK[i]['sk'];nm=SK[i]['name'];on=o['name'];nm=on if len(on.split())>1 and not re.search(r'[.()]',on) and (' ' not in nm or not set(M.nz(nm).split()[1:])&set(M.nz(on).split()) and M.nz(nm).split()[0]==M.nz(on).split()[0] and c=='Palmeiras') else nm
      else:
        sk=round(base[r]-3-max(0,21-age)*1.5-max(0,age-34)*.7);sk=max(lo-6,min(sk,int(base[r])));nm=o.get('enome') if '.' in o['name'] and o.get('enome') else o.get('enome') if ' ' in (o.get('enome') or '') and len(o['enome'])<22 and ' ' not in o['name'] else o['name']
      out.append(dict(id=i,name=nm,r=r,num=int(o['num']) if o['num'] else None,age=age,sk=sk,pre=i in pre,novo=i not in WHERE or WHERE[i]!=c,img=o['img'],pos=o['pos'],on=o['name']))
    # repetidos por id
    S=set();out=[p for p in out if not(p['id'] in S or S.add(p['id']))]
    sai=[p for p in g if p['id'] not in S]
    for r in range(4):
      L=[p for p in out if p['r']==r]
      if len(L)<MIN[r]:
        extra=sorted([p for p in sai if p['r']==r and p['id'] not in claim],key=lambda p:-p['sk'])[:MIN[r]-len(L)]
        for p in extra:out.append(dict(p,pre=True,novo=False,ficou=True))
      elif len(L)>MAX[r]:
        L.sort(key=lambda p:(not p['pre'],p['num'] is None and not p['novo'],-p['sk'],-min(p['age'],24)));kill={p['id'] for p in L[MAX[r]:]};out=[p for p in out if p['id'] not in kill]
  else:
    out=[dict(p,pre=True,novo=False) for p in g if p['id'] not in claim or claim[p['id']]==c]
  out.sort(key=lambda p:(p['r'],-p['sk'],p['num'] or 99));u=set()
  for p in out:
    if p['num'] in u:p['num']=None
    if p['num']:u.add(p['num'])
  for p in out:
    if not p['num']:p['num']=next(x for x in range(2 if p['r'] else 12,100) if x not in u);u.add(p['num'])
  N[c]=out;a={p['id'] for p in g};b={p['id'] for p in out}
  rep[c]=(c in OFF,len(g),len(b),[p['name'] for p in out if p['id'] not in a],[p['name'] for p in g if p['id'] not in b],[p['name'] for p in out if p.get('ficou')],[sum(p['r']==r for p in out) for r in range(4)],round(st.mean(sorted([p['sk'] for p in g])[-16:]),1),round(st.mean(sorted([p['sk'] for p in out])[-16:]),1))
if __name__=='__main__':
  for c,x in rep.items():
    if x[3] or x[4]:print(('*' if x[0] else ' '),c,f'{x[1]}→{x[2]}',x[6],'força',x[7],x[8],'\n    CHEGAM',', '.join(x[3]),'\n    SAEM',', '.join(x[4]),'\n    MANTIDOS p/ completar',', '.join(x[5]))
  print(len(semid),semid)
  ids=[p['id'] for L in N.values() for p in L];print('ids',len(ids),len(set(ids)),[i for i,n in collections.Counter(ids).items() if n>1])
  json.dump(N,open('novo27.json','w'),ensure_ascii=False)
