from pathlib import Path
d=Path(__file__).resolve().parent
def one(s,a,b):
 assert s.count(a)==1,(a[:80],s.count(a))
 return s.replace(a,b)
for rel in ['app/index.html','channel-preview/football/game.html']:
 s=(d.parent/'checkpoint063/output'/rel).read_text()
 s=one(s,"let a=liveTeam(),b=m.ai||(m.ai=roles.flatMap((r,k)=>rival().players.filter(x=>x.role===r).sort((x,y)=>y.skill-x.skill).slice(0,[1,4,4,2][k])));","let a=liveTeam(),b=(m.ai||(m.ai=roles.flatMap((r,k)=>rival().players.filter(x=>x.role===r).sort((x,y)=>y.skill-x.skill).slice(0,[1,4,4,2][k])))).filter(x=>!m.red.includes(x.id)&&!m.hurt.includes(x.id));")
 s=one(s,"if(a.length>7&&chance6(.021)){let x=chooseOne(a.filter(x=>x.role!=='GOL'));restart=incident(x,chance6(.12));if(quick&&m.hurt.includes(x.id)&&replacement(x).length)subIn(x.id,replacement(x)[0].id)}","restart=matchIncident064(m,a,b,quick);")
 s=s.replace("Math.random()<.007){let a=liveTeam().filter(x=>x.role!=='GOL'&&!m.red.includes(x.id));if(a.length>7)incident(chooseOne(a),false)","Math.random()<.003){let a=liveTeam().filter(x=>x.role!=='GOL'&&!m.red.includes(x.id));if(a.length>7){let x=chooseOne(a);if(chance6(disciplineRisk064(x,m)))incident(x,false)}")
 s=s.replace("Math.max(.02,.1-lvl32('fis')*.016)","Math.max(.008,.035-lvl32('fis')*.005)")
 s=s.replace("p.name+' se machucou", "p.name+' se machucou")
 s=s.replace('const initialManager12=',(d/'modules/football.js').read_text()+'\nconst initialManager12=',1).replace('</head>','<style>'+ (d/'modules/style.css').read_text()+'</style></head>',1).replace('0.63.0','0.64.0')
 p=d/'output'/rel;p.parent.mkdir(parents=True,exist_ok=True);p.write_text(s)
