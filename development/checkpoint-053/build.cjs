const fs=require('fs'),path=require('path'),crypto=require('crypto');
const root=__dirname,input=process.argv[2]||path.join(root,'../checkpoint052/output'),out=process.argv[3]||path.join(root,'output');
const read=n=>fs.readFileSync(path.join(root,'modules',n),'utf8');
const files=[
 ['app/index.html','608559c7dfe4e2092f03722e8847af2f3fc0dff80cc7e460fda1ad67ed2cd880',true,true],
 ['cs/app/index.html','ca9efd1f76642da280496edd405d6e826ee1f416be1c3e277cb3d52c78ef20eb',true,false],
 ['channel-preview/football/game.html','b0dfa0c5b9a13619814b11b8bc453549c0d28b61685c0e54c6c88cb5f314e040',false,true]
];
for(const [file,sha,cs,fm] of files){
 let h=fs.readFileSync(path.join(input,file),'utf8');
 if(crypto.createHash('sha256').update(h).digest('hex')!==sha)throw Error('Base divergente '+file);
 const rep=(a,b)=>{if(h.split(a).length!==2)throw Error(file+': ocorrência inválida '+a.slice(0,120)+' '+(h.split(a).length-1));h=h.replace(a,()=>b)};
 rep('"version":"0.52.0-preview.1"','"version":"0.53.0-preview.1"');
 if(fm){
  rep("(0.75+p.pace*.20+p.press*.14+(fm.style==='Ataque'?.19:0));","(0.75+p.pace*.20+p.press*.14+(fm.style==='Ataque'?.19:0)+fmOrderFatigue53(m,x,i));");
  rep("let active=team(s),attacker=active.find(x=>x.id===m.carrier10)||selectWeighted10(active,x=>({GOL:m.build6===1?1:.08,DEF:m.build6<=2?3:1,MEI:4,ATA:m.build6>=3?4:1})[x.cover||x.role])||active[0];let receiver=selectWeighted10(active.filter(x=>x.id!==attacker.id),x=>({GOL:.1,DEF:m.build6<2?3:1,MEI:4,ATA:m.build6>2?5:2})[x.cover||x.role]);let av=playerLine10(m,attacker,s);av.passes++;let defending=team(o);let blocker=selectWeighted10(defending.filter(x=>x.role!=='GOL'),x=>({DEF:4,MEI:3,ATA:1})[x.cover||x.role]);",
   "let active=team(s);if(!active.length){m.ball6=o;m.build6=0;m.carrier10=null;if(m.min>=90){note('Fim de jogo.');settle();return true}return m.min===45}\n const positions=[fmPositions10(m,team(0),0),fmPositions10(m,team(1),1)],lookup=(side,id)=>positions[side].find(z=>z.v.id===id);\n let attacker=active.find(x=>x.id===m.carrier10)||selectWeighted10(active,x=>fmSpatialWeight53(m,x,s,'carry',({GOL:m.build6===1?1:.08,DEF:m.build6<=2?3:1,MEI:4,ATA:m.build6>=3?4:1})[x.cover||x.role],null,positions))||active[0];\n let receiver=selectWeighted10(active.filter(x=>x.id!==attacker.id),x=>fmSpatialWeight53(m,x,s,'receive',({GOL:.1,DEF:m.build6<2?3:1,MEI:4,ATA:m.build6>2?5:2})[x.cover||x.role],lookup(s,attacker.id),positions));let av=playerLine10(m,attacker,s);av.passes++;let defending=team(o);let blocker=selectWeighted10(defending.filter(x=>(x.cover||x.role)!=='GOL'),x=>fmSpatialWeight53(m,x,o,'recover',({DEF:4,MEI:3,ATA:1})[x.cover||x.role],lookup(s,receiver?.id??attacker.id),positions));");
  rep("x=>(({GOL:.01,DEF:1,MEI:3,ATA:8})[x.cover||x.role])*(x.id===receiver?.id?2.2:1)*(x.skill/75))","x=>fmSpatialWeight53(m,x,s,'shot',(({GOL:.01,DEF:1,MEI:3,ATA:8})[x.cover||x.role])*(x.id===receiver?.id?2.2:1)*(x.skill/75),null,positions))");
 }
 if(cs){
  rep("const v={xy:cells.map(grid.point),bomb:grid.point(bomb),carrier:id(atk,carrier),zones:[],time:115,fuse:null,label:'Abertura',elapsed:0};","const v={xy:cells.map(grid.point),bomb:grid.point(bomb),carrier:id(atk,carrier),zones:[],time:115,fuse:null,label:'Abertura',elapsed:0,postDecision53:false};m.postOrder53=null;m.orderLog53=[];");
  rep("const retaker=planted?(guards.includes(defuser)?defuser:nearest(def,guards,v.bomb)):null;","const ctOrder=def===0?m.postOrder53:null,trOrder=atk===0?m.postOrder53:null;\n  const retaker=planted?pickRetaker53(guards,i=>v.xy[id(def,i)],v.bomb,d.loadout[def],defuser,ctOrder,v.fuse):null;\n  const support=planted&&ctOrder===1?nearest(def,guards.filter(i=>i!==retaker),v.bomb):null;");
  rep("else if(planted){dest=cover[k];if(visible)dest=cells[k]}","else if(planted){dest=cover[k];if(trOrder===1&&dist(v.xy[k],v.bomb)<135)dest=cells[k];else if(trOrder===0||trOrder===2){const angle=k*2.4,r=postRadius53(trOrder);dest=grid.snap(v.bomb[0]+r*Math.cos(angle),v.bomb[1]+r*Math.sin(angle))}if(visible)dest=cells[k]}");
  rep("dest=i===retaker||i===defuser?bomb:cover[k]","dest=i===retaker||i===defuser||i===support?bomb:cover[k]");
  rep("i===retaker||i===defuser)))dest=cells[k]","i===retaker||i===defuser||i===support)))dest=cells[k]");
  rep("if(!near.includes(defuser)){defuser=near[0]??-1;progress=0}","if(!near.includes(defuser)){defuser=near.includes(retaker)?retaker:pickRetaker53(near,i=>v.xy[id(def,i)],v.bomb,d.loadout[def],-1,ctOrder,v.fuse)??-1;progress=0}");
  rep("if(elapsed===8||elapsed===35&&!planted){\n   m.window=true;","if(elapsed===8||elapsed===35&&!planted||planted&&!v.postDecision53&&m.alive[0]>0){\n   if(planted)v.postDecision53=true;\n   m.window=true;");
  rep("d.rounds.push({n:m.turn,winner:w,reason,seconds:elapsed});","d.rounds.push({n:m.turn,winner:w,reason,seconds:elapsed,orders53:m.orderLog53.slice()});");
 }
 // Distinct visual variants, not alternate player portraits.
 rep("(lineup?' s52-lineup':'')+'\"><div class=\"s52-lines\">","(lineup?' s52-lineup':'')+(e.kind==='academy'?' s53-academy':e.kind==='mvp'?' s53-mvp':'')+'\"><div class=\"s52-lines\">");
 rep("(cs?'ROSTER':'WELCOME')+'</div>","(e.kind==='academy'?'BASE':e.kind==='mvp'?'MVP':cs?'ROSTER':'WELCOME')+'</div>");
 const addition=[...(fm?['football.js','scenes.js']:[]),...(cs?['cs.js','cs-scenes.js']:[])].map(read).join('\n');
 rep('const initialManager12=SACAS12.target',addition+'\nconst initialManager12=SACAS12.target');
 rep('</head>','<style>'+read('style.css')+'</style></head>');
 fs.mkdirSync(path.dirname(path.join(out,file)),{recursive:true});fs.writeFileSync(path.join(out,file),h);
 console.log(file,crypto.createHash('sha256').update(h).digest('hex'));
}
