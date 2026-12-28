import json,subprocess,concurrent.futures as F,datetime
ID={'Botafogo-PB':'17317','Brusque':'18428','Floresta':'18958','Paysandu':'15424','Ypiranga-RS':'4935','Guarani':'3448','Figueirense':'3461','Maranhão':'9303','Amazonas':'21888','Caxias':'17131','Ituano':'4774','Volta Redonda':'4806','Barra':'131708','Anápolis':'18424','Uberlândia':'9460','ASA':'6196'}
def J(u):
  for _ in range(2):
    try:return json.loads(subprocess.run(['curl','-s','--compressed','-m','25',u.replace('http:','https:')],capture_output=True).stdout)
    except Exception:pass
  return {}
C='https://sports.core.api.espn.com/v2/sports/soccer/'
def at(r):
  a=J(r);p=a.get('position') or {};return dict(id=a.get('id'),n=a.get('displayName'),full=a.get('fullName'),b=(a.get('dateOfBirth')or'')[:10],age=a.get('age'),pos=p.get('abbreviation'),num=a.get('jersey'),tm=((a.get('defaultTeam')or{}).get('$ref','').split('/teams/')[-1].split('?')[0]))
R={}
for k,i in ID.items():
  it=J(C+f'leagues/all/seasons/2026/teams/{i}/athletes?limit=200').get('items',[])
  with F.ThreadPoolExecutor(6) as x:R[k]=[a for a in x.map(at,[q['$ref'] for q in it]) if a['n']]
  cur=[a for a in R[k] if a['tm']==i];print(k,len(R[k]),'atuais',len(cur),[ (a['n'],a['pos'],a['age']) for a in cur][:5])
json.dump(R,open('espn.json','w'),ensure_ascii=False)
