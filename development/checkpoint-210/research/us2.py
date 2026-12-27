import sys,json;sys.path.insert(0,'/tmp/t')
import disc
from gen import run
from harv import imgs
S=json.load(open('s_us.json'));B={'Minnesota United FC':'mnufc.com','New England Revolution':'revolutionsoccer.net','Real Salt Lake':'rsl.com','San Jose Earthquakes':'sjearthquakes.com','Seattle Sounders FC':'soundersfc.com','Sporting Kansas City':'sportingkc.com','Vancouver Whitecaps':'whitecapsfc.com','San Diego FC':'sandiegofc.com','Inter Miami CF':'intermiamicf.com','Red Bull New York':'newyorkredbulls.com','CF Montréal':'cfmontreal.com'};N={}
for c,d in B.items():
  best=(8,None)
  for p in ('/club/roster','/roster/players','/en/club/roster','/team/roster','/roster/first-team','/club/players','/club/equipe','/en/roster'):
    u='https://www.'+d+p
    try:k=disc.score(u,disc.get(u))
    except Exception:continue
    if k>best[0]:best=(k,u)
  print(c,best)
  if best[1]:N[c]=[best[1]]
A=[r for r in json.load(open('g_us.json')) if r[2] not in N];A+=run('usa.1',N,'g_us2.json');json.dump(A,open('g_us.json','w'),ensure_ascii=False);print(len(A))
import collections;print(collections.Counter(r[4] for r in A));print([(r[1],r[6],r[7],r[8]) for r in A if r[4]<=6][:40])
print([r[3] for r in A[::60]])
