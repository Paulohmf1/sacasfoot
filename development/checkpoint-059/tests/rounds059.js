()=>{
 function assert(x,msg){if(!x)throw Error(msg)}
 const combinations=[
 [{attackers:0,defenders:1,planted:true,time:0,fuse:20,defuse:0},null],
 [{attackers:0,defenders:1,planted:true,time:0,fuse:20,defuse:10},[1,'C4 desarmada']],
 [{attackers:0,defenders:1,planted:true,time:0,fuse:0,defuse:10},[0,'C4 detonada']],
 [{attackers:5,defenders:0,planted:false,time:50},[0,'Defesa eliminada']],
 [{attackers:0,defenders:5,planted:false,time:60},[1,'Ataque eliminado']],
 [{attackers:1,defenders:5,planted:false,time:0},[1,'Tempo esgotado']],
 [{attackers:1,defenders:5,planted:false,time:1},null]
 ];
 for(const [x,y] of combinations)assert(JSON.stringify(result50(x))===JSON.stringify(y),'regra '+JSON.stringify(x));
 for(const [score,done] of [[[13,11],true],[[12,12],false],[[13,12],false],[[15,15],false],[[16,14],true],[[16,15],false],[[19,17],true]])assert(ended50(score)===done,'OT '+score);
 assert(side50(0,11)===0&&side50(0,12)===1&&side50(1,24)===1&&side50(1,27)===0,'lados');
 const orig=JSON.stringify(es.match),results={};
 let q=[],count=0,orders=0,postPlant=0,rotations=0,contestedTicks=0,desarmes=0,saves=0;
 window.setTimeout=f=>{q.push(f);return f};window.clearTimeout=f=>q=q.filter(x=>x!==f);
 esDraw=()=>{};esSave=()=>{};
 for(let map of CS_MAPS15)for(let side=0;side<2;side++)for(let r=0;r<6;r++){
  let m=es.match=JSON.parse(orig),d=m.cs15;m.map=map;d.side=side;
  d.credits=matrix10(r%2?5000:800);
  csRound15(r%3,2);
  let limit=180,plant=false,last=0,rotated=false,saved=false;
  while(q.length&&limit--){
   if(m.window&&r%2){esIntervene((r+1)%3);orders++}else q.shift()();
   let v=live50.get(m);
   if(v){
    assert(v.elapsed>=last,'tempo retrocedeu');last=v.elapsed;
    if(v.fuse!=null)plant=true;
    if(plant&&m.alive[side]===0&&m.alive[1-side]>0&&!v.result)postPlant++;
    assert(v.xy.every(p=>p.every(Number.isFinite)),map+' posição');
    assert(v.travel?.every(path=>path.every((pt,i)=>!i||arena50(map).clear(path[i-1],pt)))??true,map+' rota');
    if(v.result==='Tempo esgotado')assert(v.time===0&&!plant,'tempo');
    if(v.result==='C4 detonada')assert(v.fuse===0,'C4');
    if(v.save059&&!saved){saved=true;saves++;assert(v.save059.best>=v.save059.fuse,'save only infeasible');assert(v.fuse!=null,'save after plant');}if(v.save059)assert(!v.defuse058||v.defuse058.progress===0,'no desarme during save');if(v.rotation058&&!rotated){rotated=true;rotations++;assert(v.rotation058.from!==v.rotation058.to,'site rotation');}
    if(v.defuse058?.contested){contestedTicks++;assert(v.defuse058.progress===0,'contested desarme progress');}
    if(v.result==='C4 desarmada'){desarmes++;assert(v.fuse>0&&v.defuse058&&!v.defuse058.contested&&v.defuse058.progress>=v.defuse058.need,'desarme completo protegido');}
   }
  }
  assert(m.turn===1&&m.score[0]+m.score[1]===1,map+' placar');
  assert(d.credits.flat().every(x=>x>=0&&x<=16000),map+' créditos');
  assert(m.kills.reduce((a,b)=>a+b,0)===m.dead[1].length,map+' K');
  assert(m.deaths.reduce((a,b)=>a+b,0)===m.dead[0].length,map+' D');
  assert(m.alive.every((n,s)=>n===5-new Set(m.dead[s]).size),map+' vivos');
  count++;let k=d.rounds[0].reason;results[k]=(results[k]||0)+1;
 }
 // Full map with MR12, side switch, overtime if reached.
 es.match=JSON.parse(orig);let rounds=0;
 while(!es.match.done&&rounds<60){let m=es.match;csRound15(rounds%3,2);let max=180;while(q.length&&max--)q.shift()();rounds++;assert(m.turn===rounds,'mapa completo');assert(m.score[0]+m.score[1]===rounds,'placar completo')}
 assert(es.match.done,'mapa sem fim');
 assert(rotations>0,"real rotations");assert(contestedTicks>0,"real contests");assert(saves>0,"real saves");return {count,saves,rotations,contestedTicks,desarmes,orders,postPlant,results,fullMap:es.match.score,rounds,rules:combinations.length+8};
}
