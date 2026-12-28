"""2.0.34 — Escalação Misteriosa: finais (Champions, Libertadores, Copa do Brasil, Copa América) com os titulares das súmulas da Wikipédia (en),
lidas pelo navegador do Paulo em 28/12/2026 (research/finais_wiki.json). Junta ao esc228.json (Copas) com o campo c = competição."""
import json
from pathlib import Path
R=Path(__file__).resolve().parent
F=json.load(open(R/'finais_wiki.json'));E=json.load(open(R.parent/'modules/esc228.json'))
PT={'Bayern Munich':'Bayern de Munique','Inter Milan':'Inter de Milão','Atlético Madrid':'Atlético de Madrid','Tottenham Hotspur':'Tottenham','Marseille':'Olympique de Marseille',
 'Atlético Paranaense':'Athletico Paranaense','Estudiantes LP':'Estudiantes','Tigres UANL':'Tigres','Vasco da Gama':'Vasco','Atlético Nacional':'Atlético Nacional',
 'BRA':'Brasil','ARG':'Argentina','URU':'Uruguai','BOL':'Bolívia','CHI':'Chile','PER':'Peru','COL':'Colômbia'}
FL={'Brasil':'🇧🇷','Argentina':'🇦🇷','Uruguai':'🇺🇾','Bolívia':'🇧🇴','Chile':'🇨🇱','Peru':'🇵🇪','Colômbia':'🇨🇴'}
CN={'ucl':'Final da Champions League','lib':'Final da Libertadores','cdb':'Final da Copa do Brasil','ca':'Final da Copa América'}
SEC={'GK':'G','DF':'D','CB':'D','SW':'D','RB':'D','LB':'D','RWB':'D','LWB':'D','MF':'M','DM':'M','CM':'M','AM':'M','RM':'M','LM':'M','FW':'F','CF':'F','SS':'F','ST':'F','RW':'F','LW':'F','RF':'F','LF':'F'}
SIDE={'RB':0,'RWB':0,'RM':0,'RW':0,'RF':0,'LB':2,'LWB':2,'LM':2,'LW':2,'LF':2}
out=[]
for c,y,t,vs,sc,pen,X in F:
  t=PT.get(t,t);vs=PT.get(vs,vs);two=(c=='lib' and y<2019) or c=='cdb'
  st=CN[c]+(' (jogo de volta)' if two else '')
  x=[[no,SEC[p],nm,SIDE.get(p,1)]+([alt] if len(r)>3 else []) for r in X for (no,p,nm,*rest) in [r] for alt in [rest[0] if rest else None]]
  out.append({'k':c+str(y)+t,'c':c,'y':y,'st':st,'t':t,'f':FL.get(t,''),'vs':vs,'vf':FL.get(vs,''),'sc':(sc+(' ('+pen+' nos pênaltis)' if pen else '')) if sc else '','x':x})
for m in E['m']:m.setdefault('c','wc')
E['m']=[m for m in E['m'] if m['c']=='wc']+out
E['src']='Copas: Fjelstul World Cup Database (CC BY-SA 4.0), mata-mata 1970–2022. Finais de Champions, Libertadores, Copa do Brasil e Copa América: súmulas da Wikipédia (en), CC BY-SA 4.0, lidas em 28/12/2026.'
json.dump(E,open(R.parent/'modules/esc228.json','w'),ensure_ascii=False,separators=(',',':'))
import collections;print(len(E['m']),collections.Counter(m['c'] for m in E['m']))
