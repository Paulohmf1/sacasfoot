import json,time,urllib.request,urllib.parse,unicodedata,re,os
T=json.load(open('teams.json'))
st={l.split(' ',1)[1].strip():l.split(' ',1)[0] for l in open('allstatus.txt')}
def norm(s): return re.sub(r'[^a-z0-9 ]','',unicodedata.normalize('NFKD',s or '').encode('ascii','ignore').decode().lower()).strip()
def get(u):
  for i in range(4):
    try:
      with urllib.request.urlopen(u,timeout=15) as r: return json.load(r)
    except Exception as e:
      time.sleep(5*(i+1))
  return None
out=json.load(open('tsdbp.json')) if os.path.exists('tsdbp.json') else {}
alias={'Athletico-PR':'athletico','RB Bragantino':'bragantino','Atlético Mineiro':'atletico mineiro','Vasco':'vasco','Atlético-GO':'atletico goianiense','América-MG':'america mineiro','Botafogo-SP':'botafogo sp'}
todo=[(t['team'],p) for t in T[:40] for p in t['players'] if not (p['url'] and st.get(p['url'])=='200')]
print('todo',len(todo),flush=True)
for team,p in todo:
  k=team+'|'+p['name']
  if k in out: continue
  d=get('https://www.thesportsdb.com/api/v1/json/123/searchplayers.php?p='+urllib.parse.quote(p['name'].replace(' ','_')))
  res=[x for x in (d or {}).get('player') or [] if x.get('strSport')=='Soccer']
  tn=norm(alias.get(team,team))
  hit=[x for x in res if tn and (tn in norm(x.get('strTeam')) or norm(x.get('strTeam')) in tn) and norm(x['strPlayer'])==norm(p['name'])]
  if not hit: hit=[x for x in res if (tn in norm(x.get('strTeam')) or norm(x.get('strTeam')) in tn)]
  if not hit and len(res)==1 and norm(res[0]['strPlayer'])==norm(p['name']) and res[0].get('strNationality') : hit=[]  # homônimo sem time: não arrisca
  x=hit[0] if len(hit)==1 else None
  out[k]={'c':x.get('strCutout'),'t':x.get('strThumb'),'team':x.get('strTeam'),'n':x['strPlayer']} if x else None
  if len(out)%20==0: json.dump(out,open('tsdbp.json','w'));print(len(out),sum(1 for v in out.values() if v and (v['c'] or v['t'])),flush=True)
  time.sleep(1.3)
json.dump(out,open('tsdbp.json','w'));print('done',len(out),sum(1 for v in out.values() if v and (v['c'] or v['t'])),flush=True)
