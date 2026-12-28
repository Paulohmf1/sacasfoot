import sys,json,re
sys.path.insert(0,'/home/claude/paulohmf1/w160/development/checkpoint-170/research');from lp import q
T=json.load(open('/home/claude/paulohmf1/w160/development/checkpoint-239/modules/cenas239.json'));ok=json.load(open('ok.json'))
A={'ALKA':['alka gaming','alka esports','alka'],'Grêmio':['grêmio esports','gremio esports','gremio'],'NAOCOPULAS':['não copulas','nao copulas','naocopulas'],'BESTIA Academy':['bestia academy'],'QUINTESSÊNCIA':['quintessência','quintessencia'],'Sementes do Mal':['sementes do mal'],'LOS NINOS':['los ninos','los niños'],'Mansão Maromba':['mansão maromba','mansao maromba'],'OG':['og'],'BERG':['esport berg','berg'],'Azuolas':['ąžuolas','azuolas'],'PCIFIC':['pcific espor','pcific','pcific esports'],'NT':['nt'],'Lavked':['lavked'],'Illyrians':['illyrians esports','illyrians'],'XI':['xi esport','xi'],'Iowa Stormboar':['iowa stormboar'],'KUUSAMO':['kuusamo.gg','kuusamo'],'LVLT':['lvlt']}
L=[(x[3],a) for x in T if x[3] not in ok for a in A.get(x[3],[])or[x[3].lower(),x[3].lower()+' esports',x[3].lower()+' gaming','team '+x[3].lower()]]
res={}
for i in range(0,len(L),90):
  txt='\n'.join('@@%d@@{{Team|%s}}'%(n,a) for n,(t,a) in enumerate(L[i:i+90],i))
  j=q(action='expandtemplates',prop='wikitext',text=txt);w=j['expandtemplates']['wikitext']
  for m in re.finditer(r'@@(\d+)@@(.*?)(?=@@\d+@@|\Z)',w,re.S):res[int(m[1])]=m[2].strip()
for n,(t,a) in enumerate(L):
  r=res.get(n,'')
  if 'File:' in r or '.png' in r:print(t,'|',a,'|',re.findall(r'(?:File:)?([^\[\]|=/]+\.png)',r)[:3],'|',re.findall(r'data-highlightingclass="([^"]+)',r)[:1])
json.dump([L,res],open('tt.json','w'));print(len(res),res.get(0,'')[:300])
