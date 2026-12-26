import json,time,os,sys;sys.path.insert(0,'/tmp/t')
from harv import nz
import urllib.request,urllib.parse
I=json.load(open('/tmp/t/inv.json'));done={q[0] for q in json.load(open('/tmp/t/mh3.json'))};o='/tmp/t/tsm.json';R=json.load(open(o)) if os.path.exists(o) else {}
for t in I['teams'][:40]:
  for p in t['pl']:
    if p['ph'] or 'data:' in p['h'] or 'http' in p['h'] or p['e'] in done or p['e'] in R:continue
    try:j=json.loads(urllib.request.urlopen(urllib.request.Request('https://www.thesportsdb.com/api/v1/json/123/searchplayers.php?p='+urllib.parse.quote(p['n']),headers={'User-Agent':'TaDeSacas/2.0 (https://github.com/Paulohmf1/sacasfoot)'}),timeout=25).read())
    except Exception as e:print(e,flush=True);time.sleep(20);continue
    R[p['e']]=[p['n'],t['name'],[[r['strPlayer'],r['strTeam'],r.get('strCutout'),r.get('strThumb'),r.get('strRender'),r.get('dateBorn'),r.get('strNumber')] for r in (j.get('player') or []) if r.get('strSport')=='Soccer']]
    json.dump(R,open(o,'w'),ensure_ascii=False);time.sleep(2.5)
print('fim',len(R))
