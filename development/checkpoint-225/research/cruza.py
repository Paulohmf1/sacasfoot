import json,re,unicodedata
from listas import L,X
nn=lambda s:re.sub(r'[^a-z ]','',unicodedata.normalize('NFD',s.lower()).encode('ascii','ignore').decode().replace('-',' ').replace("'",' ')).split()
FS=json.load(open('fs.json'));E=json.load(open('espn.json'));C=json.load(open('casa.json'))
for c in FS:FS[c]=[p for p in FS[c] if p['n']!='MIN' and p['age']>14]
R4=lambda pos:{'GOL':0,'LD':1,'LE':1,'ZAG':1,'VOL':2,'MC':2,'MEI':2}.get(pos,3)
def m(a,b):
  a,b=nn(a),nn(b)
  if not a or not b:return 0
  f=lambda x,y:x==y or(len(x)>=4 and len(y)>=4 and (x.startswith(y[:5]) and y.startswith(x[:5])))or (len(x)==1 and y[0]==x)
  s,l=(a,b) if len(a)<=len(b) else (b,a)
  if all(any(f(x,y) for y in l) for x in s):return 3 if a==b else 2 if len(s)>1 else 1
  return 0
# grafias diferentes entre as fontes: (clube, nome) -> nome na fonte
AL={('Botafogo-PB','Leandro Nink'):'Leandro Mathias',('Botafogo-PB','Dudu Hatamoto'):'Eduardo Hatamoto',('Botafogo-PB','Léo Pereira'):'Leonardo Pereira',('Paysandu','Hinkel'):'Kaua Hinkel',('Paysandu','Nico Schiappacasse'):'Nicolás Schiappacase',('Paysandu','Brian'):'Brian Macapá',('Ypiranga-RS','Maticoli'):'Lucas Anselmo',('Ypiranga-RS',"Dudu Dall'Agnol"):'Dudu',('Ypiranga-RS','Eduardo Araújo'):'Edu Araújo',('Guarani','Mateus Claus'):'Claus',('Guarani','Caíque França'):'Caíque',('Guarani','Guilherme Cachoeira'):'Cachoeira',('Figueirense','Dudu Feitosa'):'Dudu',('Figueirense','Pablo Diogo'):'Pablo',('Figueirense','Anderson Conceição'):'Anderson',('Figueirense','Jean Mangabeira'):'Jean',('Figueirense','Felipe Santiago'):'Santiago',('Maranhão','Negueba'):'Rodrigo Neguaba',('Maranhão','Guthierres'):'Guthierres Sales De Oliveira',('Maranhão','Igor Nunes'):'Igor',('Maranhão','Júlio Nascimento'):'Júlio',('Amazonas','Kauê Fernandes'):'Kauê',('Caxias','Omar'):'Omar Constante Reis Santos',('Caxias','Vidal'):'Cristiano Da Silva Vidal',('Caxias','Jhonatan Ribeiro'):'Jhonatan Araújo',('Ituano','Guilherme Xavier'):'Xavier',('Ituano','Kauan Richard'):'Richard',('Ituano','Vini Oliveira'):'Vinicius Oliveira',('Volta Redonda','Jean Victor'):'Jean',('Volta Redonda','Fabrício Dornellas'):'Fabrício',('Barra','Raimar'):'Raimar Rodrigues Lopes',('Barra','Pedro Peçanha'):'Peçanha',('Anápolis','Batista'):'Gabriel Lourenço Batista',('Anápolis','Cristian'):'Cristian De Lima',('Anápolis','Zé Henrique'):'José Henrique Carvalho De Oliveira',('Uberlândia','Marcos Calazans'):'Marquinhos Calazans',('Uberlândia','Jefferson Luis'):'Jefferson',('Uberlândia','Igor Bolt'):'Igor',('ASA','Yohan'):'Yohan',('ASA','Warley Júnior'):'Warley Armentano Dos Santos',('ASA','Gabriel Oliveira'):'Gabriel',('Floresta','Jhony Douglas'):'Jhony',('Brusque','Álvaro'):'Álvaro'}
BLOQ={('Volta Redonda','Adriano'),('Guarani','Felipe Garcia'),('Uberlândia','Douglas Silva'),('Brusque','Robinho'),('Paysandu','Raphael Rodrigues'),('Anápolis','Iago Hass')} # busca trouxe homônimo
R={}
for c in L:
  R[c]=[]
  for p in C[c]['p']:
    nm,pos=p['name'],p['pos'];al=AL.get((c,nm));r=R4(pos);q=dict(name=nm,pos=pos,id=p['id'],age=p['age'],num=None,min=None)
    if p['src']=='busca' and (c,nm) in BLOQ:q['id']=None
    if p['src']!='clube':
      h=[e for e in E[c] if al and e['n']==al] or ([e for e in E[c] if m(nm,e['n'])>=2] if not al else [])
      if len(h)==1:q['id']=h[0]['id'];q['age']=q['age'] or h[0]['age']
    g=[(max(m(nm,f['n']),m(al,f['n']) if al else 0),f) for f in FS.get(c,[]) if (f['r']==0)==(r==0)];g=[x for x in g if x[0]];g.sort(key=lambda x:(-x[0],abs(x[1]['r']-r),-x[1]['min']))
    if g and (g[0][0]>1 or len(g)==1 or g[1][0]<g[0][0] or abs(g[0][1]['r']-r)<abs(g[1][1]['r']-r)) and (not q['age'] or abs(q['age']-g[0][1]['age'])<=1):
      f=g[0][1];q.update(num=f['num'],min=f['min'],fs=f['n']);q['age']=q['age'] or f['age']
    if not q['age'] or q['min'] is None:
      o=[(k,f) for k in FS if k!=c for f in FS[k] if m(nm,f['n'])>=(2 if len(nn(nm))>1 else 3) and f['r'] in(r,r-1,r+1) and (f['r']==0)==(r==0) and (not q['age'] or abs(q['age']-f['age'])<=1)]
      if len(o)==1:q['age']=q['age'] or o[0][1]['age'];q['min']=o[0][1]['min'];q['de']=o[0][0]+'/'+o[0][1]['n']
    R[c].append(q)
json.dump(R,open('cruz.json','w'),ensure_ascii=False)
if __name__=='__main__':
  for c in R:
    S=[p for p in R[c] if not p['age']];print(c,len(R[c]),'sem idade:',[p['name'] for p in S],'| de fora:',[(p['name'],p['de']) for p in R[c] if p.get('de')]);
    us={p.get('fs') for p in R[c]};print('    sobra:',[(f['n'],f['r'],f['age'],f['min']) for f in FS.get(c,[]) if f['n'] not in us])
