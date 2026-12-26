import json,re,sys;sys.path.insert(0,'/tmp/t')
from harv import nz
H=json.load(open('/tmp/t/harv.json'));I=json.load(open('/tmp/t/inv.json'))
T={'Atlético Mineiro':{'Ángelo Preciado':'preciado','Reiner':'reinier','Alan Minda':'minda','Wallysson Da Silva':'indio','Luís Gustavo':'g s'},
'Corinthians':{k:v for k,v in [('Gabriel Paulista','=gabriel paulista'),('Pedro Milans','=pedro milans'),('João Pedro','=joao pedro'),('Allan','=allan'),('Alex Santana','=alex santana'),('Vitinho','=vitinho'),('Pedro Raúl','=pedro raul'),('Kaio','=kaio cesar'),('Mateuzinho','=matheuzinho'),('Jesse Lingard','=lingard')]},
'Vitória':{'Fintelman':'fintelman','Yuri Sena':'=yuri','Emanuel Britez':'britez','Darlan Silva Dutra':'=darlan','Diego Tarzia':'tarzia','Kauan Santos':'=kauan','Cacá':'=caca','Tomás Pochettino':'pochettino','Matheus':'=matheuzinho','Walace':'=walace','Rúben Ismael':'=ismael','Dudu':'=dudu','Edenilson':'=edenilson','Emmanuel Martínez':'martinez','Wendell Sacramento':'wendel','Marinho':'=marinho','Alex Bruno Da Costa Lima':'alex bruno','Lucas':'lucas silva','Anderson Bispo Dos Santos':'anderson pato'},
'Remo':{'José Welison':'ze welison'},
'Novorizontino':{'João Vitor Indalecio Scapin':'joao scapin','César':'=cesar','Mádson':'madson','Patrick':'=patrick','Sander':'=sander','Eduardo Brock':'brock','Gabriel':'gabriel bahia','Matheus Bianqui':'=matheus bianqui','Leo Naldi':'=leo naldi','Diego Galo':'=diego galo','Juninho':'=juninho','Ronald Barcellos':'=ronald barcellos','Christian Ortíz':'titi ortiz','Robson':'=robson','Tavinho':'=tavinho'},
'Juventude':{'Pedro':'=pedro rocha'},
'Fortaleza':{'Kaio Henrique Diogo Domingos':'=kaio henrique','Maílton dos Santos':'=mailton','Ronald Falkoski':'=ronald','Rodrigo Santos':'=rodrigo'},
'Criciúma':{'Luciano Castan':'=castan','Willean Lepu':'=willean lepo','Rómulo Otero':'=otero','Lucas Vinicius Bugs':'=x'},
'Goiás':{'Ezequiel':'=ezequiel','Jean Carlos Alves Ferreira':'=jean carlos'},
'Sport':{'Thiago Couto':'t couto','Marcelo':'ajul','Marcelo Benevenuto':'benevenuto','Felipinho':'=felipinho','Biel':'=biel','Patrick de Paula':'=patrick','Fernando Sobral':'=fernando sobral','Chrystian':'barletta'},
'Cuiabá':{'David Miguel De Souza Arcanjo':'david site','Pedro Carminatti Jacomin':'0w7a2892'},
'Náutico':{'Nikollas Alves Portella':'nikollas','Índio':'=indio','Halan':'halanzinho','Everson Luis Santana Dos Santos':'=everson'},
'Avaí':{'Vinicius Miguel Immig':'immig','Kauã Fernandes':'cauan','Mateus Quaresma':'quares','Pedro Henrique Franklim Martins':'pedrao','Jean Lucas Figueiredo':'jean l'}}
AG={'Kauã Henrique Dos Santos':'kaua henrique','Ewerton':'ewerthon','Henrique':'henrique freitas','José Domingo Moraes Neto':'netinho','Matheuzinho':'matheusinho','Brenno Das Chagas Gomes':'brenno','Léo Tocantins':'leo tocantins'}
O=[]
for t in I['teams'][:40]:
  c=t['name'];M=dict(T.get(c,{}));M.update(AG if c=='Atlético-GO' else {})
  for p in t['pl']:
    k=M.get(p['n'])
    if not k or p['ph'] or 'data:' in p['h'] or 'http' in p['h']:continue
    if c=='Juventude' and p['r']!='GOL':continue
    hit=None
    for a,u,n,tt in H[c]:
      f=u.split('/')[-1].split('?')[0];fn=nz(re.sub(r'(-scaled.*|-\d+x\d+)?\.\w+$','',f));fn0=re.sub(r'( \d)+$| site$','',fn);nr=' '.join(w for w in n.split() if not w.isdigit())
      if re.search(r'/articles/|/noticia|/video|_k\.jpg|_c\.jpg|commission|ogimage|whatsapp',u,re.I):continue
      if c=='Atlético-GO':ok=nr.startswith(k+' ') and 'JOGADORES' in u
      elif c in('Remo',):ok=nr.startswith(k+' ')
      elif k[0]=='=':ok=a==k[1:] or fn0==k[1:]
      else:ok=k in a or k in fn
      if ok:hit=u;break
    if hit:hit=re.sub(r'-\d+x\d+(?=\.\w+$)','',hit);O.append((p['e'],p['n'],c,hit,None))
    else:print('nao achou',c,p['n'],k)
json.dump(O,open('/tmp/t/mh2.json','w'),ensure_ascii=False);print(len(O))
