import sys,json,re
sys.path.insert(0,'/home/claude/paulohmf1/w160/development/checkpoint-170/research');from lp import q
T=json.load(open('/home/claude/paulohmf1/w160/development/checkpoint-239/modules/cenas239.json'))
ALT={'Bounty Hunters':['Bounty Hunters Esports'],'ALKA':['ALKA GAMING','Alka Esports'],'Grêmio':['Grêmio Esports'],'Procyon':['Procyon Gaming','Procyon Team'],'NAOCOPULAS':['Não Copulas','NAOCOPULAS'],'Isurus':['Isurus Gaming','Isurus'],'RUSH':['RUSH Esports','RUSH'],'Martians':['Martians Esports'],'LOS NINOS':['Los Niños'],'Low Cortisol':['Low Cortisol'],
'Voca':['Team Voca'],'Omega':['Omega Esports'],'NT':['Nemesis Team','NT Esports'],'Butterfly':['Butterfly Esports'],'STATE':['STATE Esports'],'XI':['XI Esports'],'EAC':['EAC'],'The Huns':['The Huns Esports'],'Alter Ego':['Alter Ego Esports'],'OG':['OG'],'Misa':['Misa Esports'],'HAVU':['HAVU Gaming'],'Honvéd':['Budapest Honvéd Esport','Honvéd Esports'],'BERG':['Esport BERG','BERG'],'Nexus':['Nexus Gaming'],'FaZe Up Next':['FaZe Clan Up Next','FaZe Up Next'],'Falcons Force':['Team Falcons Force','Falcons Force'],'Spirit Academy':['Team Spirit Academy'],'Prestige':['Prestige Esports'],'Rooster':['Rooster'],'Leo':['Leo Team'],'FOKUS':['FOKUS','Fokus Clan'],'QUAZAR':['QUAZAR'],'Lavked':['Lavked'],'Kaleido':['Kaleido'],'EYEBALLERS':['EYEBALLERS'],'LAG':['LAG Gaming'],'BIG Academy':['BIG Academy','BIG. OMEN Academy']}
want={}
for c,r,p,n,pl in T:
  for t in dict.fromkeys(ALT.get(n,[])+[n,n+' Esports',n+' Gaming','Team '+n]):want.setdefault(t,[]).append(n)
L=list(want);out={}
for i in range(0,len(L),50):
  j=q(action='query',prop='revisions',rvprop='content',rvslots='main',titles='|'.join(L[i:i+50]),redirects='1');Q=j['query'];rd={x['to']:x['from'] for k in('redirects','normalized') for x in Q.get(k,[])}
  back={}
  for x in Q.get('normalized',[]):back.setdefault(x['to'],[]).append(x['from'])
  for x in Q.get('redirects',[]):back.setdefault(x['to'],[]).extend(back.get(x['from'],[])+[x['from']])
  for p in Q['pages']:
    if p.get('missing'):continue
    w=p['revisions'][0]['slots']['main']['content'];out[p['title']]={'de':[p['title']]+back.get(p['title'],[]),'w':w}
  print(i,len(out),flush=True)
json.dump([want,out],open('w.json','w'),ensure_ascii=False)
