const fs=require('fs'),vm=require('vm');
const src=fs.readFileSync(process.argv[2],'utf8').split('<script>')[1].split('</script>')[0];
const stub=new Proxy(function(){return stub},{get(t,k){if(k===Symbol.iterator)return function*(){};if(k===Symbol.toPrimitive)return ()=>'';if(k==='length')return 0;return stub}});
const data=new Map(),ctx={console,atob,btoa,URL,scrollTo:stub,document:stub,navigator:stub,MutationObserver:stub,localStorage:{getItem:k=>data.get(k)||null,setItem:(k,v)=>data.set(k,v),removeItem:k=>data.delete(k)},location:stub,addEventListener:stub,setTimeout:stub,setInterval:stub,clearTimeout:stub,requestAnimationFrame:stub,matchMedia:stub,performance,URLSearchParams,Image:stub,fetch:async()=>({ok:false}),alert:stub,confirm:()=>true};ctx.window=ctx;vm.createContext(ctx);vm.runInContext(src,ctx,{timeout:10000});
let mode=process.argv[3];
console.dir(vm.runInContext(`(()=>{const ok=(v,m)=>{if(!v)throw Error(m)};let seed=123;Math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);

if('${mode}'==='cs'){
 esDraw=()=>{};esSave=()=>{};page='es';
 let all=organizations541(),count=0,signatures=new Set();for(let x of all){
  es=esBuild('cs',x.index);syncCircuit055();let p=eventPlan055(0),flat=p.regionalGroups.flatMap(g=>g.field);let rank=table28().map(x=>x.i);
  ok(flat.length===rank.length-12&&new Set(flat).size===flat.length&&flat.every(i=>rank.indexOf(i)>=12),'disjoint complete world');
  if(rank.indexOf(es.team)>=12){count++;ok(p.direct.includes(es.team),'eligible');let r=resolveField055(0),T=newEvent28(0);ok(T.regional067&&T.ids.includes(es.team),'actual competition');let pairs=T.regional067.schedule.flat();ok(new Set(pairs.map(p=>p.slice().sort().join(':'))).size===pairs.length,'no repeat opponents');ok(pairs.some(p=>p.includes(es.team)),'series guaranteed');}
 }
 let results=[];for(let team of [all.at(-1),all[0]]){
 es=esBuild('cs',team.index);syncCircuit055();let rank=table28().map(x=>x.i);let initial=rank.slice(12);let record=resolveField055(0),main=record.field.slice();
 if(record.field.includes(es.team)){
  let T=es.t28=newEvent28(0);es.event=0;es.fixtures=[];let st=advance28(T),n=0;
  while(st==='wait'&&n++<8){let p=userPair28(T);ok(p,'user pair');let r=series28(p[0],p[1]);rec28(T,p[0],p[1],r);p.done=true;p.win=r.win;st=advance28(T)}
  ok(st==='done','regional finishes');ok(Object.keys(T.place).length===main.length,'all main placed');let logCount=T.log.length;finish28();ok(circ28().next===1,'next event');results.push({team:team.name,main:main.length,played:logCount});
 }else{miss48(0);ok(circ28().next===1,'top team skips regional');results.push({team:team.name,skipped:true});}
 let h=es.regionalHistory067['1:0'];ok(h&&Object.keys(h.places).length===initial.length-main.length,'every parallel team placed');
 let pts=rank28().pts;ok(initial.every(i=>pts[es.rosters[i].name].filter(p=>p.s===1&&p.ev===S055[0].name).length===1),'one ranking award per eligible club');
 let old=JSON.stringify(pts);parallelRegional067(0,main,1);ok(old===JSON.stringify(rank28().pts),'no duplicate points');
 ok(validSaveValue7('sacas.05.es.cs',JSON.parse(JSON.stringify(es))),'CS save valid');results.at(-1).parallel=Object.keys(h.places).length;
 for(let k of [3,6])ok(eventPlan055(k).direct.length===32,'major unchanged');
 }
 return {eligible:count,results};
}
fmDraw=()=>{};fmSave=()=>true;live=()=>{};page='fm';fmNew(0);let base=JSON.stringify(fm),result={};
function setup(diff,i,mirror){
 fm=JSON.parse(base);let rounds=schedule().map((pairs,j)=>[j,pairs.find(p=>p.includes(fm.club))]).filter(x=>x[1]?.indexOf(fm.club)===i%2);fm.round=rounds[Math.floor(i/2)%rounds.length][0];
 let opp=rival();let home=own();fm.style='Equilíbrio';fm.formation='4-4-2';fm.manual30=false;fm.pos30={};fm.plan6={pace:1,width:1,press:1};fm.orders063={};
 if(mirror){opp.players=home.map((p,j)=>({...JSON.parse(JSON.stringify(p)),id:600000+j,cover:undefined,photo8:''}));opp.coach='Teste';}
 home.forEach(p=>{p.skill=72+diff;p.energy=100;p.form6=70;p.morale7=76;p.until=0;p.yellow064=0});opp.players.forEach(p=>{p.skill=72;p.energy=100;p.form6=70;p.morale7=76;p.until=0;p.yellow064=0});
 fmAuto();fm.half=initial();let m=fm.half;m.aiTactic7=1;m.mode=1;return m
}
for(let mode of ['mirror','real']){
 let cases={};for(let diff of [-8,0,8]){
 let n=mode==='mirror'?80:45,stats={W:0,D:0,L:0,goals:[0,0],shots:[0,0],xg:[0,0],home:[0,0,0],away:[0,0,0]};
 for(let i=0;i<n;i++){seed=123+i*104729;let m=setup(diff,i,mode==='mirror');for(let j=0;j<89;j++)minute(false);
 let a=m.goals[m.side],b=m.goals[1-m.side];stats.W+=a>b;stats.D+=a===b;stats.L+=a<b;stats[m.side===0?'home':'away'][a>b?0:a===b?1:2]++;stats.goals[0]+=a;stats.goals[1]+=b;stats.shots[0]+=m.shots[m.side];stats.shots[1]+=m.shots[1-m.side];stats.xg[0]+=m.xg6[m.side];stats.xg[1]+=m.xg6[1-m.side];
 ok(m.ai.length<=11&&new Set(m.ai.map(p=>p.id)).size===m.ai.length,'unique rival XI '+mode+' '+diff+' '+i+' '+m.ai.map(p=>p.id).join(','));ok(m.ai.every(p=>m.anchors066[p.id]||m.hurt.includes(p.id)),'assigned rival roles');}
 stats.xg=stats.xg.map(x=>Math.round(x));cases[diff]=stats
 }ok(cases[-8].W<cases[8].W&&cases[8].L<cases[-8].L,'strength matters');result[mode]=cases;
}
fm=JSON.parse(base);ok(validFootball7(fm),'old save valid');return result;
})()`,ctx,{timeout:180000}),{depth:null});
