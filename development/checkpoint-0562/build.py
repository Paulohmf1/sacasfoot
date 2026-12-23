from pathlib import Path
import sys,re
root=Path(__file__).resolve().parent
base=Path(sys.argv[1]).resolve() if len(sys.argv)>1 else root.parent/'checkpoint0561/output'
out=Path(sys.argv[2]).resolve() if len(sys.argv)>2 else root/'output'
def replace(s,a,b):
 assert s.count(a)==1,(a[:130],s.count(a))
 return s.replace(a,b,1)
for rel in ['app/index.html','channel-preview/football/game.html','cs/app/index.html']:
 s=(base/rel).read_text()
 if not rel.startswith('cs/'):
  s=replace(s,"let restart=false;\n if(a.length>7", """let restart=false;
 m.attack058=null;
 if(m.restart058){let z=m.restart058;m.ball6=z.side;m.zone6=z.x;m.y6=z.y;m.carrier10=z.id??null;m.build6=0;delete m.restart058;}
 if(a.length>7""")
  beg=s.index(' if(!m.build6){let edge=(rate(i,')
  end=s.index(' m.pos[s]++;',beg)
  s=s[:beg]+""" if(!m.build6){m.build6=1;if(![0,1].includes(s)){s=i;o=1-s;m.ball6=s}ownBall=s===i}
"""+s[end:]
  s=replace(s,"m.carrier10=receiver?.id??attacker.id;matchAction10(m,attacker,s,'Passe',receiver);m.build6++;m.zone6=s===0?Math.min(88,26+m.build6*17):Math.max(12,74-m.build6*17);m.y6=clamp((ownBall&&p.width===2?chooseOne([18,82]):50)+rnd(-12,12),8,92);",
  """m.carrier10=receiver?.id??attacker.id;matchAction10(m,attacker,s,'Passe',receiver);m.build6++;let to=lookup(s,m.carrier10),direction=s===0?1:-1;m.zone6=clamp(m.zone6+clamp((to?.x??m.zone6)-m.zone6,-16,16)*.5+direction*(8+pace*2),8,92);m.y6=clamp(to?.y??50,8,92);m.attack058={side:s,x:m.zone6,y:m.y6,minute:m.min};
""")
  s=replace(s,"if(m.build6>=3&&chance6(.22+style*.055+(pace-1)*.035)){","if(m.build6>=3&&(s===0?m.zone6:100-m.zone6)>=65&&chance6(.29+style*.055+(pace-1)*.035)){")
  s=replace(s,"let eligible=team(s).flatMap(x=>Array(({GOL:0,DEF:1,MEI:3,ATA:8})[x.cover||x.role]).fill(x));let shooter=selectWeighted10(team(s),","let eligible=team(s).filter(x=>(x.cover||x.role)!=='GOL'&&(s===0?(lookup(s,x.id)?.x??0):100-(lookup(s,x.id)?.x??100))>=55);if(!eligible.length)eligible=team(s).filter(x=>(x.cover||x.role)!=='GOL');let shooter=selectWeighted10(eligible,")
  s=replace(s,"m.shots[s]++;m.xg6[s]+=xg;sv.shots++;sv.xg+=xg;m.zone6=s===0?91:9;","m.shots[s]++;m.xg6[s]+=xg;sv.shots++;sv.xg+=xg;m.attack058=null;let shotFrom=m.zone6;m.zone6=s===0?94:6;m.y6=50;m.shot058={side:s,from:shotFrom,to:m.zone6,min:m.min};")
  s=replace(s,"m.build6=0;m.ball6=o;m.carrier10=null;\n   }else if(m.build6>=5)","m.shot058.kind=m.action10?.kind;m.restart058={side:o,x:m.action10?.kind==='Gol'?50:(o===0?10:90),y:50,id:m.action10?.kind==='Gol'?null:keeper?.id};m.build6=0;m.ball6=s;m.carrier10=shooter.id;\n   }else if(m.build6>=5)")
  s=replace(s,"m.build6=0;m.ball6=o;m.zone6=50;m.carrier10=blocker?.id??null}","m.build6=0;m.ball6=o;let rec=lookup(o,blocker?.id);if(rec){m.zone6=clamp(rec.x,6,94);m.y6=rec.y}m.carrier10=blocker?.id??null;m.attack058=null}")
  s=replace(s,"s=Math.random()<(m.pos[0]+1)/(m.pos[0]+m.pos[1]+2)?0:1,att=teams[s===i?0:1]","s=m.attack058?.side,att=teams[s===i?0:1]")
  s=replace(s,"mine=s===i;if(!att.length||!def.length)return;","mine=s===i;if(![0,1].includes(s)||m.attack058.minute!==m.min||(s===0?m.attack058.x:100-m.attack058.x)<66||!att.length||!def.length)return;")
  s=replace(s,"let v=typeof playerLine10==='function'?playerLine10(m,p,s):null;","matchAction10(m,p,s,'Gol');m.shot058={side:s,from:m.attack058?.x??(s===0?80:20),to:s===0?94:6,min:m.min,kind:'Gol'};m.zone6=m.shot058.to;m.y6=50;m.ball6=s;m.carrier10=p.id;m.build6=0;m.restart058={side:1-s,x:50,y:50};m.attack058=null;let v=typeof playerLine10==='function'?playerLine10(m,p,s):null;")
  s=replace(s,"q=Math.random();m.shots[s]++;\n  if(q<conv)goal22","q=Math.random();\n  if(q<conv)goal22")
  s=replace(s,"else if(q<conv+.35){m.saves[1-s]++;note('Falta perigosa","else if(q<conv+.35){m.shots[s]++;m.saves[1-s]++;note('Falta perigosa")
  s=replace(s,"}else note(esc(t.name)+' cobra falta por cima do gol.')}","}else {m.shots[s]++;note(esc(t.name)+' cobra falta por cima do gol.')}}")
  ui=(root/'modules/football-ui.js').read_text()
  s=replace(s,'const initialManager12=',ui+'\nconst initialManager12=')
  s=s.replace('</style>',(root/'modules/football.css').read_text()+'\n</style>',1)
 if rel!='channel-preview/football/game.html':
  s=replace(s,'let elapsed=0,carrier=2,bomb=cells[id(atk,carrier)],plant=0,planted=false,defuser=-1,progress=0,known=false,ordered=-1;', 'let elapsed=0,carrier=2,bomb=cells[id(atk,carrier)],plant=0,planted=false,defuser=-1,progress=0,known=false,ordered=-1,rotated058=false,pressure058=0;')
  s=replace(s,"if(planted)v.fuse--;else v.time--;","if(planted)v.fuse--;else v.time--;\n  if(v.result)return;")
  s=replace(s,"const runner=carrier<0?nearest(atk,up,v.bomb):carrier;", """const runner=carrier<0?nearest(atk,up,v.bomb):carrier;
  // Rotate once when the current entry is genuinely held and enough travel time remains.
  const smoke058=v.zones.filter(z=>!z.fire),gp058=grid.point(goal);
  const pressureNow058=up.filter(i=>guards.some(j=>dist(v.xy[id(atk,i)],v.xy[id(def,j)])<120&&grid.clear(v.xy[id(atk,i)],v.xy[id(def,j)],smoke058))).length;
  const held058=guards.filter(j=>dist(v.xy[id(def,j)],gp058)<120).length;
  pressure058=pressureNow058?pressure058+1:Math.max(0,pressure058-1);
  if(!planted&&!rotated058&&carrier>=0&&plant===0&&elapsed>24&&pressure058>=8&&held058>=2&&up.length>=2&&v.time>42&&dist(v.xy[id(atk,carrier)],gp058)>45&&(held058>=up.length||pressureNow058>=2&&up.length<5)){
   const otherZone=2-zone,alt=grid.sites[otherZone],route=grid.path(alt);let cursor=cells[id(atk,carrier)],count=0;
   while(cursor!==alt&&route[cursor]&&route[cursor]!==cursor&&count<900){cursor=route[cursor];count++}
   const defendersThere=guards.filter(j=>dist(v.xy[id(def,j)],grid.point(alt))<130&&up.some(i=>grid.clear(v.xy[id(atk,i)],v.xy[id(def,j)],smoke058))).length;
   if(cursor===alt&&count/Math.max(1,Math.round(10/grid.S))+12<v.time&&defendersThere<pressureNow058){
    zone=otherZone;goal=alt;site=zone===0?'A':'B';target=zone===0?24:76;d.site=site;known=false;rotated058=true;pressure058=0;assignCover();v.rotation058={from:zone===0?'B':'A',to:site,at:elapsed};logEs10(m,'Ataque recua e rotaciona para '+site);
   }
  }""")
  s=replace(s,"const support=planted&&ctOrder===1?nearest(def,guards.filter(i=>i!==retaker),v.bomb):null;","const support=planted?nearest(def,guards.filter(i=>i!==retaker),v.bomb):null;")
  s=replace(s,"else if((elapsed>24&&!(atk===0&&ordered===1&&i!==runner&&elapsed<42))||lane===zone)dest=cover[k];","else if(rotated058||(elapsed>24&&!(atk===0&&ordered===1&&i!==runner&&elapsed<42))||lane===zone)dest=cover[k];")
  s=replace(s,"else if(known&&s===1&&elapsed>12||lane===zone)dest=cover[k];","else if((known&&elapsed>12)||lane===zone)dest=cover[k];")
  s=replace(s,"if(visible&&!(s===atk&&!planted&&i===runner)&&!(planted&&s===def&&(i===retaker||i===defuser||i===support)))dest=cells[k];","if(visible&&!(s===atk&&!planted&&(i===runner||rotated058))&&!(planted&&s===def&&(i===retaker||i===defuser||i===support)))dest=cells[k];")
  s=replace(s,"const {i,j,range}=pairs[rnd(0,pairs.length-1)];","const direct=planted&&defuser>=0?pairs.filter(p=>(def===0?p.i:p.j)===defuser):[];const {i,j,range}=(direct.length?direct:pairs)[rnd(0,(direct.length?direct:pairs).length-1)];")
  s=replace(s,"if(o===def&&defuser===j){defuser=-1;progress=0}","if(o===def&&defuser===j){defuser=-1;progress=0}")
  s=replace(s,"if(defuser>=0)progress++;\n   const need=defuseNeed52(d.loadout[def][defuser]);","""const contest=defuser>=0&&alive(atk).some(i=>dist(v.xy[id(atk,i)],v.xy[id(def,defuser)])<180&&grid.clear(v.xy[id(atk,i)],v.xy[id(def,defuser)],v.zones.filter(z=>!z.fire))&&blind[atk][i]===0);
   if(contest){if(progress>0)logEs10(m,'Desarme interrompido: C4 contestada');progress=0;v.contested058=true;}
   else if(defuser>=0){progress++;v.contested058=false;}
   const need=defuseNeed52(d.loadout[def][defuser]);v.defuse058={progress,need,contested:contest,player:defuser};""")
  s=replace(s,"v.label=progress?'Desarmando · '+progress+'/'+need:'Retomada em '+site;","v.label=contest?'Retomada · C4 contestada':progress?'Desarmando · '+progress+'/'+need:'Retomada em '+site;")
 s=replace(s,'"version":"0.56.1-preview.1"','"version":"0.56.2"')
 s=s.replace('0.49.0</title>','0.56.2</title>').replace('Tá de Sacas · 0.49.0</small>','Tá de Sacas · 0.56.2 experimental</small>').replace('Versão 0.49.0 · Progresso','Versão 0.56.2 experimental · Progresso')
 dest=out/rel;dest.parent.mkdir(parents=True,exist_ok=True);dest.write_text(s);print(rel,dest.stat().st_size)
