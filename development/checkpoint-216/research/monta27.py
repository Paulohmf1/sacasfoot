import json,re,sys,io,contextlib,statistics as st;sys.path.insert(0,'/tmp/t')
with contextlib.redirect_stdout(io.StringIO()):
  from casa27 import J,nz,GR,sc
OFF=json.load(open('casa2.json'));D=json.load(open('casa1.json'));ES,SK=D['es'],D['sk'];CF=json.load(open('cf26.json'))
MAN={('Novorizontino','Miguel Contiero'):'394675',('Novorizontino','Hélio Borges'):'319904',('Ceará','Igor Bohn'):'256088',('Ceará','Luan Polli'):'189787',('Ceará','Kaique Rocha'):'283147',('Ceará','Rodrigo Ferreira'):'198808',('Ceará','Marlon'):None,('Ceará','Lucas Marques'):'204245',('Ceará','Nicolas Careca'):'212417',('Ceará','Berto'):'227228',('Ceará','Carlinhos'):'246711',('Goiás','Igor Cariús'):'235539',('Goiás','Fábio Alemão'):'155116',('Goiás','Kadu Sousa'):'418241',('Goiás','Jean Lucas'):'265250',('Náutico','Caio Dantas'):'198283',('Náutico','Tiago Massa'):'5339211',('Cuiabá','Kauan Cristtyan'):'382994',('Mirassol','Cauã Victor'):'418795',('Fortaleza','Gabriel Fuentes'):'272847',('Fortaleza','Kauã Rocha'):'418532',('Operário-PR','Vagner'):'44189',('Operário-PR','Diego Monteiro'):'304698',('Operário-PR','Índio'):'287803',('Coritiba','Renato Marques'):'338053',('Botafogo-SP','Yuri Felipe'):'398854',('Vasco','Cuiabano'):'334756',('Atlético Mineiro','Tomás Perez'):'361299',('Juventude','Alan Ruschel'):'130645',('São Paulo','Artur'):'236596',('São Paulo','Felipe Preis'):'380459',('Athletico-PR','Luan Cândido'):'266676',('Athletico-PR','Léo Derik'):'338881'}
MAN['Ceará','Marlon']=[p['id'] for p in ES['Remo'] if p['name']=='Marlon Lopes'][0]
MAN['Goiás','Moraes Jr']=[o['id'] for o in OFF['Operário-PR'] if o['name']=='Moraes Jr'][0]
MAN['Botafogo-SP','Derek']=[p['id'] for p in ES['Náutico'] if p['name']=='Derek'][0]
det={}
def info(i):
  if i not in det:
    a=J(f'https://site.web.api.espn.com/apis/common/v3/sports/soccer/athletes/{i}').get('athlete',{});det[i]=(a.get('displayName'),a.get('fullName'),a.get('age'),a.get('position',{}).get('abbreviation'),(a.get('team') or {}).get('displayName'),a.get('displayDOB'))
  return det[i]
for (c,n),i in MAN.items():
  o=[o for o in OFF[c] if o['name']==n]
  if not o:print('??',c,n);continue
  d=info(i);print(c,n,o[0]['pos'],i,d);o[0].update(id=i,eage=d[2],epos=d[3],como='manual',enome=d[0])
json.dump(OFF,open('casa3.json','w'),ensure_ascii=False)
# conflitos: mesmo id em dois sites
import collections
W=collections.defaultdict(list)
for c,L in OFF.items():
  for o in L:
    if 'id' in o:W[o['id']].append((c,o['name'],o['num'],o['img'][-60:]))
print()
for i,l in W.items():
  if len(l)>1:print(i,info(i)[4],l)
