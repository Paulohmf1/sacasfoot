import json,re,sys;sys.path.insert(0,'/tmp/t')
import io,contextlib
with contextlib.redirect_stdout(io.StringIO()):
  from casa27 import *
D=json.load(open('casa1.json'));OFF=D['off'];ES=D['es']
OFF['São Paulo']=[o for o in OFF['São Paulo'] if o['num']];OFF.pop('Londrina')
ALIAS={('Ceará','Vina'):('29',),('Cruzeiro','Néiser Villarreal'):('22',),('Operário-PR','Moraes Jr'):('6',),('Mirassol','Fernandinho'):('17',),('Athletico-PR','Felipinho'):('5',),('Grêmio','Tiago'):('39',),('Atlético Mineiro','Reinier'):('19',),('Atlético Mineiro','Cassierra'):('9',),('Mirassol','Japa'):('5',)}
def S(n):
  r=J('https://site.web.api.espn.com/apis/search/v2?limit=8&type=player&query='+q.quote(n));o=[]
  for x in r.get('results',[]):
    for c in x.get('contents',[]):
      if c.get('sport')=='soccer':o.append((c['uid'].split('a:')[-1],c['displayName'],c.get('subtitle','')))
  return o
for c,L in OFF.items():
  got={o['id'] for o in L if 'id' in o}
  for o in L:
    if 'id' in o:continue
    if (c,o['name']) in ALIAS:
      m=[p for p in ES[c] if str(p.get('num'))==ALIAS[c,o['name']][0] and p['id'] not in got and {'GK':'G','G':'G'}.get(p.get('pos'),p.get('pos'))==GR[o['pos'] or 'ATA']] or [p for p in ES[c] if str(p.get('num'))==ALIAS[c,o['name']][0] and p['id'] not in got]
      if len(m)==1:o.update(id=m[0]['id'],eage=m[0].get('age'),como='alias',enome=m[0]['name'],epos=m[0].get('pos'));got.add(o['id']);continue
    print('\n##',c,o['name'],o['full'],o['pos'],o['num'],o['age'],end=' | ')
    h=[(x,p['name'],p.get('full'),p.get('pos'),p.get('age'),p['id']) for x,P in ES.items() if x!=c for p in P if sc(o,p,False)>=(3 if ' ' in o['name'] or o['full'] else 3)]
    print('OUTRO',[(a,b,d,e) for a,b,_,d,e,_ in h][:5],end=' | ')
    r=[]
    for n in dict.fromkeys([o['name'],o['full']]):
      if n:
        try:r+=S(n)
        except Exception as e:pass
    print('BUSCA',list(dict.fromkeys(r))[:6],end='')
json.dump(OFF,open('casa2.json','w'),ensure_ascii=False)
