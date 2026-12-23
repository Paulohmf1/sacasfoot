from pathlib import Path
import sys
root=Path(__file__).resolve().parent
base=Path(sys.argv[1]) if len(sys.argv)>1 else root.parent/'checkpoint0581/output'
out=Path(sys.argv[2]) if len(sys.argv)>2 else root/'output'
def rep(s,a,b):
 assert s.count(a)==1,(a[:110],s.count(a));return s.replace(a,b,1)
for rel in ['app/index.html','channel-preview/football/game.html','cs/app/index.html']:
 s=(base/rel).read_text();js=''
 if not rel.startswith('cs/'):
  js+=(root/'modules/football.js').read_text()
  a="let receiver=selectWeighted10(active.filter(x=>x.id!==attacker.id),x=>fmSpatialWeight53(m,x,s,'receive',({GOL:.1,DEF:m.build6<2?3:1,MEI:4,ATA:m.build6>2?5:2})[x.cover||x.role],lookup(s,attacker.id),positions));"
  b="let from059={x:m.zone6,y:m.y6}, receiver=selectWeighted10(active.filter(x=>x.id!==attacker.id),x=>passWeight059(m,s,x,from059,lookup(s,x.id),positions,fmSpatialWeight53(m,x,s,'receive',({GOL:.12,DEF:m.build6<2?3:1,MEI:4,ATA:m.build6>2?5:2})[x.cover||x.role],from059,positions),pace,ownBall?p.width:1));let laneInfo059=lane059(from059,lookup(s,receiver?.id),positions[o]);"
  s=rep(s,a,b)
  s=rep(s,"if(chance6(pass)){m.complete6[s]++","pass=clamp(pass-laneInfo059.intercept*.10-laneInfo059.pressure*.045-Math.max(0,laneInfo059.distance-28)*.002,.30,.96);\n if(chance6(pass)){m.complete6[s]++")
  a="m.zone6=clamp(m.zone6+clamp((to?.x??m.zone6)-m.zone6,-16,16)*.5+direction*(8+pace*2),8,92);m.y6=clamp(to?.y??50,8,92);"
  b="m.zone6=clamp(to?.x??m.zone6,8,92);m.y6=clamp(to?.y??m.y6,8,92);m.pass059={side:s,from:[from059.x,from059.y],to:[m.zone6,m.y6],receiver:m.carrier10,min:m.min};"
  s=rep(s,a,b)
  # shooter must be near the ball and in attacking territory; the receiver is the actual shooter.
  a="let eligible=team(s).filter(x=>(x.cover||x.role)!=='GOL'&&(s===0?(lookup(s,x.id)?.x??0):100-(lookup(s,x.id)?.x??100))>=55);if(!eligible.length)eligible=team(s).filter(x=>(x.cover||x.role)!=='GOL');let shooter=selectWeighted10(eligible,x=>fmSpatialWeight53(m,x,s,'shot',(({GOL:.01,DEF:1,MEI:3,ATA:8})[x.cover||x.role])*(x.id===receiver?.id?2.2:1)*(x.skill/75),null,positions))||attacker;"
  s=rep(s,a,"let shooter=receiver||attacker;")
  s=rep(s,"m.build6>=3&&(s===0?m.zone6:100-m.zone6)>=65&&chance6","m.build6>=2&&(receiver?.cover||receiver?.role||attacker.role)!=='GOL'&&(s===0?m.zone6:100-m.zone6)>=65&&chance6")
  s=rep(s,"chance6(.29+style*.055+(pace-1)*.035)","chance6(.52+style*.085+(pace-1)*.055)")
  s=rep(s,"+(profile(shooter)[0][1]-75)*.002-","+(profile(shooter)[0][1]-75)*.002+(Math.abs(m.zone6-50)-20)*.0015-Math.abs(m.y6-50)*.001-laneInfo059.pressure*.013-")
 if rel!='channel-preview/football/game.html':
  js+='\n'+(root/'modules/cs.js').read_text()
  s=rep(s,"const support=planted?nearest(def,guards.filter(i=>i!==retaker),v.bomb):null;","""const support=planted?nearest(def,guards.filter(i=>i!==retaker),v.bomb):null;
  if(planted&&!v.save059&&guards.length){let decision=retakeDecision059(grid,guards,cells,def,bomb,d.loadout[def],v.fuse,progress,defuser);if(decision.save){
   v.save059={at:elapsed,fuse:v.fuse,best:decision.best,side:def};progress=0;defuser=-1;
   const enemies=up.map(i=>v.xy[id(atk,i)]);v.save059.dest=guards.map(i=>[i,savePosition059(grid,cells[id(def,i)],bomb,enemies)]);
   logEs10(m,'Retomada sem tempo: defesa tenta guardar equipamento');
  }}""")
  s=rep(s,"if(i===defuser&&s===def)dest=cells[k];","if(s===def&&v.save059)dest=v.save059.dest.find(z=>z[0]===i)?.[1]??cells[k];\n   if(i===defuser&&s===def)dest=cells[k];")
  s=rep(s,"const near=alive(def).filter(i=>dist", "const near=(v.save059?[]:alive(def)).filter(i=>dist")
  s=rep(s,"v.label=contest?'Retomada · C4 contestada':progress?", "v.label=v.save059?'Defesa · guardando equipamento':contest?'Retomada · C4 contestada':progress?")
  # defenders only see source if neither smoke nor flash blocks vision
  s=rep(s,"const visible=alive(1-s).some(j=>dist(v.xy[k]", "const visible=blind[s][i]===0&&alive(1-s).some(j=>dist(v.xy[k]")
  # avoid grouping at same cell by keeping cover support at offset
  s=rep(s,"}else if(planted){dest=i===retaker||i===defuser||i===support?bomb:cover[k]}","}else if(planted){dest=i===retaker||i===defuser?bomb:cover[k]}")
  # record actual decisions on match history
  s=rep(s,"seconds:elapsed,orders53:m.orderLog53.slice()","seconds:elapsed,orders53:m.orderLog53.slice(),save059:!!v.save059,rotated059:!!v.rotation058")
 s=rep(s,'const initialManager12=',js+'\nconst initialManager12=')
 s=s.replace('0.58.1','0.59.0')
 f=out/rel;f.parent.mkdir(parents=True,exist_ok=True);f.write_text(s);print(rel,f.stat().st_size)
