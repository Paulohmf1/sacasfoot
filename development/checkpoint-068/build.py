from pathlib import Path
import sys
d=Path(__file__).resolve().parent
base=Path(sys.argv[1]) if len(sys.argv)>1 else d.parent/'checkpoint067/output'
out=Path(sys.argv[2]) if len(sys.argv)>2 else d/'output'
def one(s,a,b):
 assert s.count(a)==1,(a[:120],s.count(a))
 return s.replace(a,b)
for rel in ['app/index.html','channel-preview/football/game.html','cs/app/index.html']:
 s=(base/rel).read_text()
 if not rel.startswith('cs/'):
  s=one(s,"cupsPanel17=function(){return contPanel27()+cupsPanel2727()};","cupsPanel17=function(){return cupsView068()};")
  s=one(s,"+panel7('Estadual',stateHtml)+panel7('Copa do Brasil',cdbHtml)","+((fm.cupView068==='state')?panel7('Estadual',stateHtml):fm.cupView068==='cdb'?panel7('Copa do Brasil',cdbHtml):'')")
  s=one(s,"+panel7('Sala de troféus',trophies+", "+(fm.cupView068==='history'?panel7('Sala de troféus',trophies+")
  s=one(s,"+'</details>':''))\n}\nfunction results17", "+'</details>':'')):'')\n}\nfunction results17")
  s=one(s,"+newsPanel059()+coachPanel059()","+coachPanel059()")
  s=one(s,"if(ft==='Treino')view.insertAdjacentHTML('beforeend',train32()+trainingPanel064());","if(ft==='Treino')view.insertAdjacentHTML('beforeend',trainingCenter068());")
  s=one(s,"let gk=def.find(x=>(x.cover||x.role)==='GOL')||def[0],A=x=>attrs22(x).a,r=Math.random();","let gk=def.find(x=>matchRole067(m,x,1-s)==='GOL')||def[0],A=x=>attrs22(x).a,r=Math.random();")
  s=one(s,"teams=[liveTeam(),m.ai||[]],s=m.attack058","teams=[liveTeam(),(m.ai||[]).filter(p=>!m.red.includes(p.id)&&!m.hurt.includes(p.id))],s=m.attack058")
  s=one(s,"fm={...REAL,teams:REAL.teams.map((t,i)=>i===o?", "fm={...REAL,round:Math.min(REAL.round,37),teams:REAL.teams.map((t,i)=>i===o?")
  s=one(s,"if(!liveMode){h=h.replace('</section>',presetPanel063(false)+'</section>')","if(!liveMode){h=h.replace('<div class=\"pbg30\">',presetPanel063(false)+'<div class=\"pbg30\">')")
  s=one(s,"+pitch+'</div>'+presetPanel063(true)","+pitch+'</div>'")
  s=one(s,"+'<div class=\"board058\"><div><div class=\"boardtools058\">'", "+presetPanel063(true)+'<div class=\"board058\"><div><div class=\"boardtools058\">'")
  s=one(s,"const initialManager12=",(d/'modules/football.js').read_text()+'\nconst initialManager12=')
  s=s.replace('</head>','<style>'+ (d/'modules/style.css').read_text()+'</style></head>',1)
 s=s.replace('0.67.0','0.68.0')
 p=out/rel;p.parent.mkdir(parents=True,exist_ok=True);p.write_text(s)
