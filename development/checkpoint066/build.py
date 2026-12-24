from pathlib import Path
d=Path(__file__).resolve().parent
for rel in ['app/index.html','channel-preview/football/game.html','cs/app/index.html']:
 s=(d.parent/'checkpoint065/output'/rel).read_text()
 if not rel.startswith('cs/'):
  # Rival slots use the same positional geometry as the user's formation.
  s=s.replace("let anchor=ownSide?fm.pos30?.[v.id]:null,base=anchor?100-anchor.y:[10,29,52,74][k]","let anchor=ownSide?fm.pos30?.[v.id]:aiAnchor066(m,v,team),base=anchor?100-anchor.y:[10,29,52,74][k]")
  s=s.replace("s===i?(m.used[x.id]||0)/4:m.min/5","s===i?(m.used[x.id]||0)/4:m.min*.28")
  s=s.replace("Math.min(.075,Math.max(0,(m.pattern7?.[p.width]??0)-1)*.025)","Math.min(.025,Math.max(0,(m.pattern7?.[p.width]??0)-1)*.008)")
  # opponent should not automatically defend with a scouting bonus absent in its own game
  s=s.replace("(pace-1)*.045-(press-1)*.045","(pace-1)*.035-(press-1)*.028")
  # actual strength matters in attack construction and shot quality, not a forced goal
  s=s.replace("let pass=clamp(.80+(rate(s,'MEI')-rate(o,'DEF'))*.004","let pass=clamp(.81+(rate(s,'MEI')-rate(o,'DEF'))*.005")
  s=s.replace("let xg=clamp(.116+(rate(s,'ATA')-rate(o,'DEF'))*.0025","let xg=clamp(.132+(rate(s,'ATA')-rate(o,'DEF'))*.004")

  module=(d/'modules/football.js').read_text().replace('__CREST_INDEX__',(d/'modules/crest-index.json').read_text())
  s=s.replace('const initialManager12=',module+'\nconst initialManager12=',1)
 if rel!='channel-preview/football/game.html':
  s=s.replace("(power(a)-power(b))*.025+(bought[0]-bought[1])*.12","(power(a)-power(b))*.0055+(bought[0]-bought[1])*.045").replace("clamp(.5+advantage,.12,.88)","clamp(.5+advantage,.25,.75)")
  s=s.replace("+(p.potential-p.skill||0)*.25","").replace("(p.energy-75||0)*.08","(p.energy-75||0)*.15").replace("(r.chemistry-68)*.1","(r.chemistry-68)*.12")
 s=s.replace('</head>','<style>'+ (d/'modules/style.css').read_text()+'</style></head>',1).replace('0.65.0','0.66.0')
 p=d/'output'/rel;p.parent.mkdir(parents=True,exist_ok=True);p.write_text(s)
