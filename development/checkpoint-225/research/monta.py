import json,random
from cruza import m,R4,nn
from jogo import G
R=json.load(open('cruz.json'));E=json.load(open('espn.json'));FS=json.load(open('fs.json'))
ALVO={t['name']:sum(sorted((x for r in t['skills30'] for x in r),reverse=True)[:11])/11 for t in G[0]}
# decisões à mão: fora (outro clube ou negociando saída) e correções de idade, posição e identificação
FORA={('Botafogo-PB','Igor Morais'),('Ypiranga-RS','Nicolas Schultz'),('Guarani','Rodrigo Souza'),('Figueirense','Ruan Carneiro'),('Brusque','Biel Fonseca')}
FIX={('Botafogo-PB','PK'):dict(age=32,id='218935',min=1433),('Botafogo-PB','Igor Maduro'):dict(id=None),('Botafogo-PB','Júnior Dindê'):dict(age=31),('Brusque','Cauari'):dict(age=23),('Brusque','Lucas Eduardo'):dict(id=None),('Brusque','José Vinícius'):dict(age=20),
('Paysandu','Rafael Santos'):dict(age=37,id='171811'),('Paysandu','Marcão'):dict(age=23,id='421924'),('Paysandu','Natan Costa'):dict(age=31,id='252309'),('Paysandu','Juninho'):dict(age=22,min=1800),('Paysandu','Raphael Rodrigues'):dict(id='237508',min=1800),
('Guarani','Thiaguinho'):dict(age=29),('Guarani','Emerson Vagalume'):dict(age=27,min=1470),('Guarani','Júnior Todinho'):dict(age=33),('Guarani','Alysson Silva'):dict(age=24,id='289904'),('Guarani','Ericson'):dict(id='268695'),('Guarani','Felipe Garcia'):dict(id='216593'),('Guarani','Dudu'):dict(min=1500),
('Figueirense','Antônio'):dict(pos='GOL',age=23),('Figueirense','Jorginho'):dict(),('Ituano','Isaque'):dict(age=None,id=None,min=None),('Ituano','Luketa'):dict(age=27),('Ituano','Guilherme Xavier'):dict(age=32,id='217131',min=1266),('Ituano','Neto Berola'):dict(age=39),
('Volta Redonda','Alexandre Souza'):dict(age=25,id='379274'),('Volta Redonda','Pato Núñez'):dict(age=27),('Volta Redonda','Vitinho Lopes'):dict(age=25),('Volta Redonda','Adriano'):dict(id=None),
('Barra','Rafael Costa'):dict(id=None),('Caxias','Mateus Quaresma'):dict(id='216096'),('Caxias','Gabriel Bispo'):dict(age=29),('Anápolis','Morbeck'):dict(id='270444'),('Anápolis','Emerson'):dict(age=None,id=None,min=None),('Uberlândia','Igor Bolt'):dict(id='314567'),('ASA','Vitão'):dict(age=24,id='338969',min=900),('ASA','Vinícius Tsumita'):dict(age=28)}
# completam o grupo: jogadores de 2026 do próprio clube sem saída noticiada
MAIS={'Brusque':'Bernardo:VOL:24:2040,Ítalo:ZAG:21:0','Floresta':'João Victor:ZAG:24:2160,Islan:LE:30:1745,Eliandro:ZAG:28:1415,Danrley:VOL:25:878,Matheus Lima:PD:24:207','Guarani':'Yan Henrique:ZAG:21:0,Kewen:MEI:21:0','Ypiranga-RS':'Kauan Bruno:MC:21:0,Nathan Zamith:PE:21:111,Marcelinho:PD:30:773',
'Figueirense':'Lucas Dias:ZAG:31:1485,Renan Areias:VOL:28:849,Choco:MC:25:138,Emerson Galego:PE:27:1045','Amazonas':'Iury:LD:34:1328,Ítalo Henrique:ZAG:35:729,Kauan Firmo:LE:20:369,Raylison Pacheco:LE:20:199,Riquelme:MC:24:0,Mena Yaider:VOL:22:73,Carlinhos:VOL:20:45,Bernardo Daciolo:CA:20:292,Adrien Graffin:PE:22:165',
'Volta Redonda':'Alan:ZAG:25:1882,Juninho:LD:27:680,Lucas Rocha:ZAG:31:1048,Bruno Barra:VOL:40:1326,Wagninho:MC:26:1856,Caetano:MC:21:427,Marquinhos:PD:28:1155,Wendel:PE:23:210','Uberlândia':'Thiago Lenza:GOL:21:0,Max Miller:LD:28:900,Samuel:ZAG:22:900,Ben-Hur:ZAG:30:1300,Marcelo Augusto:ZAG:33:900,Nathan Mendes:LE:28:1200,Luis Felipe:LE:24:500,Diego Fumaça:VOL:32:900,Jonatas Paulista:VOL:32:1300,Arthur Longatto:MC:21:500,Rafael Conceição:MC:22:500,Rafinha:MEI:30:900,Pablo Thomaz:CA:27:1200,Tchê Tchê:PD:29:900,Luizão:CA:20:300',
'ASA':'Alysson Dutra:ZAG:27:900,Wesley Costa:LE:22:300'}
AE={'Raylison Pacheco':'Raylison','Bernardo Daciolo':'Bernardo Dutra Daciolo Fonseca Dos Santos','Adrien Graffin':'Adrien Graffin','Kauan Firmo':'Kauan Do Nascimento Firmo','Mena Yaider':'Yaider Mena Martinez','Ben-Hur':'Thomas Ben-Hur','Marcelo Augusto':'Marcelo','Nathan Mendes':'Nathan Mendes Da Silva','Emerson Galego':'Émerson Galego','Renan Areias':'Renan','Lucas Dias':None,'Nathan Zamith':'Nathan','Yan Henrique':'Yan','Ítalo Henrique':'Italo Henrique Juvino da Silva','Lucas Rocha':'Lucas Rocha','Islan':None}
OUT={};N=161;est=[];U=set();random.seed(225);MOVE=[]
for c in R:
  L=[]
  for p in R[c]:
    if (c,p['name']) in FORA:continue
    p={**p,**FIX.get((c,p['name']),{})};L.append((p,1))
  for x in MAIS.get(c,'').split(','):
    if not x:continue
    n,pos,a,mi=x.split(':');h=[e for e in E[c] if e['n']==AE.get(n,n)] ;h=[e for e in h if e['id'] not in {q['id'] for q,_ in L}]
    f=next((f for f in FS.get(c,[]) if f['n'] in(n,n.split()[0]) and f['age']==int(a)),None)
    L.append((dict(name=n.replace('Mena Yaider','Yaider Mena'),pos=pos,id=h[0]['id'] if len(h)==1 else None,age=int(a),min=int(mi),num=f and f['num']),0))
  base=ALVO[c];O=[]
  for p,novo in L:
    a=p['age']
    if not a:a=21 if p['pos']=='GOL' else 24;est.append((c,p['name']))
    mi=p.get('min');b=-2.2 if mi is None else -5+min(mi,1900)/1900*6.5
    b+= -4 if a<20 else -2 if a<22 else 0 if a<34 else -1 if a<37 else -2.5
    i=str(p['id']) if p['id'] else None
    if not i or i in U:i='9900'+str(N);N+=1
    U.add(i);O.append([p['name'],i,int(a),int(p['num']) if p.get('num') else None,b+random.uniform(-.8,.8),p['pos'],R4(p['pos'])])
  # força média dos 11 melhores igual à que o clube já tinha
  t=sum(sorted((x[4] for x in O),reverse=True)[:11])/11
  for x in O:x[4]=round(x[4]-t+base)
  S=set();O.sort(key=lambda x:-x[4])
  for x in O:
    if x[3] in S or not x[3]:x[3]=None
    else:S.add(x[3])
  for x in O:
    if not x[3]:
      pref=[1,12,22,33] if x[6]==0 else [2,3,4,6,13,14,15,16] if x[6]==1 else [5,8,10,17,18,20,21,25] if x[6]==2 else [7,9,11,19,23,27,28,29]
      x[3]=next(k for k in pref+list(range(30,99)) if k not in S);S.add(x[3])
  OUT[c]=[[[y for y in O if y[6]==r][k] for k in range(sum(y[6]==r for y in O))] for r in range(4)]
  print(c,[len(r) for r in OUT[c]],sum(len(r) for r in OUT[c]),'top11',round(sum(sorted((x[4] for x in O),reverse=True)[:11])/11,1),'min',min(x[4] for x in O),[(x[0],x[4]) for x in sorted(O,key=lambda x:-x[4])[:3]])
json.dump(OUT,open('/home/claude/paulohmf1/w160/development/checkpoint-225/elencos225.json','w'),ensure_ascii=False,separators=(',',':'))
print('jogadores',sum(len(r) for t in OUT.values() for r in t),'idade estimada',len(est),'último id',N-1);json.dump(est,open('est.json','w'),ensure_ascii=False)
