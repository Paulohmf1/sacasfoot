import sys,re,json;sys.path.insert(0,'/tmp/t')
import gen2
# (liga, clube, url) dos roteiros anteriores
S={};LG=None
import ast
for f in('nlmx.py','r3.py','r4.py','r5.py','r6.py','nm2.py','r7.py'):
  t=open(f).read()
  D={t2['name']:l['code'] for l in gen2.D['leagues'] for t2 in l['teams'] if l['code'] in('ned.1','mex.1','tur.1','bel.1','sco.1','chi.1','col.1','gre.1','per.1','eng.2','ger.2','sui.1','aut.1')}
  for c,u in re.findall(r"""['"]([^'"]*(?:'[^'"]*)?)['"]:\['(https?://[^']+)'""",t):
    if c in D and not re.search('players/|teams/men|/gallus0',u):S.setdefault(D[c],{})[c]=u
U=json.load(open('s_us.json'))
for r in json.load(open('g_us.json')):pass
S['usa.1']={c:u[0] for c,u in U.items()};S['usa.1'].update({'Real Salt Lake':'https://www.rsl.com/club/roster','San Jose Earthquakes':'https://www.sjearthquakes.com/club/roster','Vancouver Whitecaps':'https://www.whitecapsfc.com/club/roster','San Diego FC':'https://www.sandiegofc.com/roster/players','Inter Miami CF':'https://www.intermiamicf.com/club/roster','Red Bull New York':'https://www.newyorkredbulls.com/club/roster'})
t=open('m3.py').read();P={x['name']:l['code'] for l in gen2.D['leagues'] for x in l['teams'] if l['code'] in('por.1','arg.1')}
for c,u in re.findall(r"""['"]([^"']+(?:'s Old Boys)?)['"]:\['(https?://[^']+)'""",t):
  if c in P:S.setdefault(P[c],{})[c]=u
F='/home/claude/paulohmf1/wfotos/'
for lg,c in S.items():
  J=json.load(open(F+lg+'.json'));A=[r for r in gen2.run(lg,c) if r[0] not in J];json.dump(A,open(f'/tmp/t/n_{lg}.json','w'),ensure_ascii=False);print('>>>',lg,'novos',len(A),flush=True)
