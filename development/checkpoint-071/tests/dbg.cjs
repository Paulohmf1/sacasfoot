const vm=require('vm'),load=require('./harness.cjs');const ctx=load(process.argv[2]);
console.log(vm.runInContext(`(()=>{const out=[];const orig=JSON.stringify(es.match);es.match=JSON.parse(orig);let m=es.match;let r=0;
 while(!m.done&&r<30&&out.length<6){const atk=csSideRound15(m),def=1-atk;csRound15(r%3,2);const grid=arena50(m.map);let max=400,prev=null;
  while(Q71.length&&max--){Q71.shift()();let v=live50.get(m);if(!v)continue;
   if(v.defuse058&&v.defuse058.progress>0&&!v.result){const p=v.defuse058.player,dp=v.xy[def*5+p];
     prev=[0,1,2,3,4].filter(i=>!m.dead[atk].includes(i)).map(i=>{const a=v.xy[atk*5+i];return 'd'+Math.round(Math.hypot(a[0]-dp[0],a[1]-dp[1]))+(grid.clear(a,dp)?'L':'-')+(grid.clear(a,dp,v.zones.filter(z=>!z.fire))?'':'S')+'b'+v.bomb.map(Math.round)}).join(' ')+' prog'+v.defuse058.progress+' post'+(v.post071||[]).length}}
  r++;const last=m.cs15.rounds.at(-1);if(last.reason==='C4 desarmada')out.push(prev)}
 return out.join('\\n')})()`,ctx,{timeout:600000}));
