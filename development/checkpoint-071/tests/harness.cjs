// Harness headless do CS: roda rounds completos e mede realismo. Uso: node harness.cjs <html> [rounds] [seed]
const fs=require('fs'),vm=require('vm');
module.exports=function load(file,seed=20261224){
const html=fs.readFileSync(file,'utf8');
const scripts=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(x=>x[1]);
const stub=new Proxy(function(){return stub},{get(t,k){if(k===Symbol.iterator)return function*(){};if(k===Symbol.toPrimitive)return ()=>'';if(k==='length')return 0;return stub}});
const ctx={console,scrollTo:stub,document:stub,navigator:stub,MutationObserver:stub,localStorage:stub,location:stub,addEventListener:stub,setTimeout:stub,setInterval:stub,clearTimeout:stub,requestAnimationFrame:stub,matchMedia:stub,performance,URLSearchParams,Image:stub,fetch:async()=>({ok:false}),alert:stub,confirm:()=>true};
ctx.window=ctx;vm.createContext(ctx);
vm.runInContext(`let seed50=${seed};Math.random=()=>((seed50=(Math.imul(seed50,1664525)+1013904223)>>>0)/4294967296)`,ctx);
for(const s of scripts){try{vm.runInContext(s,ctx,{timeout:20000})}catch(e){if(!/stub|not a function|Cannot read/.test(e.message))console.error('script',e.message.slice(0,120))}}
vm.runInContext(`esDraw=()=>{};esSave=()=>{};page='es';es=esBuild('cs',0);esTab='Partida';es.event=0;es.fixtures=[1];es.results=[];es.csSeries15={opp:1,side:0,step:3,results:[],maps:['Mirage','Inferno','Nuke'],bans:[],score:[0,0],ready48:true};csBeginMap15();var Q71=[];window.setTimeout=f=>{Q71.push(f);return f};window.clearTimeout=f=>{Q71=Q71.filter(x=>x!==f)};`,ctx);
return ctx};
if(require.main===module){
 const ctx=module.exports(process.argv[2],+(process.argv[4]||20261224));
 const N=+(process.argv[3]||3);
 console.log(JSON.stringify(vm.runInContext(`(()=>{
  const stats={maps:0,rounds:0,reasons:{},backToBase:0,backRounds:0,timeNoPlant:0,timeManyAlive:0,plants:0,avgSec:0,eco:[],rotations:0,saves:0,winsAtk:0};
  const orig=JSON.stringify(es.match);
  for(let g=0;g<${N};g++){es.match=JSON.parse(orig);let m=es.match;m.map=CS_MAPS15[g%CS_MAPS15.length];stats.maps++;let r=0;
   while(!m.done&&r<40){const atk=csSideRound15(m);csRound15(r%3,2);let grid=arena50(m.map);
    let near=new Set(),back=new Set(),max=400,seen=null,planted=false;
    const spawnPt=grid.spawn[0].map(c=>grid.point(c));
    while(Q71.length&&max--){Q71.shift()();let v=live50.get(m);if(!v)continue;seen=v;if(v.fuse!=null)planted=true;
     for(let i=0;i<5;i++){if(m.dead[atk].includes(i))continue;const p=v.xy[atk*5+i];const dSite=Math.min(...[0,2].map(z=>Math.hypot(...[0,1].map(a=>p[a]-grid.point(grid.sites[z])[a]))));const dSp=Math.min(...spawnPt.map(q=>Math.hypot(p[0]-q[0],p[1]-q[1])));
      if(dSite<90)near.add(i);if(near.has(i)&&dSp<70&&!v.rotation058)back.add(i)}}
    r++;const last=m.cs15.rounds.at(-1);stats.rounds++;stats.reasons[last.reason]=(stats.reasons[last.reason]||0)+1;stats.avgSec+=last.seconds;
    if((last.winner===atk))stats.winsAtk++;
    if(back.size){stats.backToBase+=back.size;stats.backRounds++}
    if(planted)stats.plants++;if(last.rotated059)stats.rotations++;if(last.save059)stats.saves++;
    if(last.reason==='C4 desarmada'){stats.defuseAtkAlive=(stats.defuseAtkAlive||0)+m.alive[atk];stats.defuseN=(stats.defuseN||0)+1}if(last.reason==='C4 detonada'){stats.detDefAlive=(stats.detDefAlive||0)+m.alive[1-atk]}
    if(last.reason==='Tempo esgotado'){stats.timeNoPlant++;if(m.alive[atk]>=3)stats.timeManyAlive++}
    stats.eco.push([m.turn,...m.cs15.credits.map(c=>Math.round(c.reduce((a,b)=>a+b,0)/5))].join(':'));
   }}
  stats.avgSec=Math.round(stats.avgSec/stats.rounds);stats.defuseAtkAlive=(stats.defuseAtkAlive/(stats.defuseN||1)).toFixed(2);stats.eco=stats.eco.slice(0,26).join(' ');return stats})()`,ctx,{timeout:600000}),null,1));
}
