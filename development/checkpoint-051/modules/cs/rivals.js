// Rival organizations live in the current save, independent of the player organization.
// Money values use the existing game's units (thousands of USD).
function rival51(i){
 const team=es.rosters[i],all=es.ai51||(es.ai51={}),key=team.name;
 if(!Object.hasOwn(all,key)){
  const power=avg(team.players.map(p=>p.skill)),tier=power>=82?1:power>=76?2:3;
  Object.defineProperty(all,key,{value:{cash:tier===1?500:tier===2?225:95,rep:power,chemistry:68,tier,last:'',map:CS_MAPS15.map(m=>csPref15(team,m)),moves:0},writable:true,enumerable:true,configurable:true});
 }
 return all[key];
}
function roleValue51(p){
 return (p.skill||65)+(p.form-75||0)*.12+(p.energy-75||0)*.08+(p.potential-p.skill||0)*.25;
}
function rivalStrength51(i){
 const t=es.rosters[i],r=rival51(i);
 return avg(t.players.map(roleValue51))+(r.chemistry-68)*.1;
}
function mapSkill51(i,map){
 const j=CS_MAPS15.indexOf(map);
 return i===es.team?(es.csOrg15?.map?.[j]??65):rival51(i).map[j];
}
function mapAI51(a,b,map){
 const power=i=>(i===es.team?str28(i):rivalStrength51(i))+(mapSkill51(i,map)-65)*.14;
 const s=[0,0],bank=[800,800],loss=[0,0];
 while(!ended50(s)){
  const turn=s[0]+s[1];
  if(turn===12){bank.fill(800);loss.fill(0)}
  if(turn>=24&&(turn-24)%3===0){bank.fill(10000);loss.fill(0)}
  const bought=bank.map((x,i)=>{const k=x>=3700?2:x>=2000&&turn%3===0?1:0;bank[i]-=[200,1800,3450][k];bank[i]=Math.max(0,bank[i]);return k});
  const advantage=(power(a)-power(b))*.025+(bought[0]-bought[1])*.12;
  const w=chance6(clamp(.5+advantage,.12,.88))?0:1;s[w]++;
  loss[w]=0;loss[1-w]++;
  for(let i=0;i<2;i++)bank[i]=Math.min(16000,bank[i]+(i===w?3250:Math.min(3400,1400+500*(loss[i]-1))));
 }
 return s;
}
function series51(a,b){
 const pool=CS_MAPS15.slice(),bans=[],picked=[];
 function choose(i,high){
  const k=pool.slice().sort((x,y)=>(mapSkill51(i,y)-mapSkill51(i,x))*(high?1:-1))[0];
  pool.splice(pool.indexOf(k),1);return k;
 }
 bans.push(choose(a,false),choose(b,false));picked.push(choose(a,true),choose(b,true));
 bans.push(choose(a,false),choose(b,false));picked.push(pool[0]);
 const score=[0,0],maps=[];
 for(const map of picked){const m=mapAI51(a,b,map);maps.push(m);score[m[0]>m[1]?0:1]++;if(score.includes(2))break}
 return {win:score[0]>score[1]?a:b,score,maps,mapNames:picked.slice(0,maps.length),bans};
}
function rivalWindow51(previous){
 if(!previous)return 0;
 const key=previous.season+':'+previous.event,ids=es.rosters.map((_,i)=>i).filter(i=>i!==es.team);
 if(es.ai51window===key)return 0;es.ai51window=key;
 for(const i of ids){
  const r=rival51(i),t=es.rosters[i],rank=rank46(i),place=previous.places[i];
  const prize=place?Math.round(CIRC28[previous.event][2]*(prize28(place)?.[3]||0)):0;
  const revenue=r.tier===1?120:r.tier===2?65:36;
  const wages=Math.round(t.players.reduce((sum,p)=>sum+wage33(p),0)*2);
  r.cash=Math.max(0,Math.min(1800,r.cash+revenue+prize-wages));
  r.rep=clamp(r.rep+(place===1?2:place&&place<=8?1:-.4),45,95);
  r.chemistry=clamp(r.chemistry+2,35,95);
  const m=(previous.event+i)%CS_MAPS15.length;r.map[m]=Math.min(92,r.map[m]+1);
  for(const p of t.players){
   p.form=clamp((p.form??75)+(place===1?3:place&&place<=8?1:-2),50,95);
   p.energy=clamp((p.energy??80)+15,50,100);
   p.contract=Math.max(0,(p.contract??12)-2);
   if(p.contract===0){
    // Until a replacement is available, simulate a short continuity extension.
    p.contract=r.cash>60?12:4;
   }
  }
 }
 let moves=0;
 // Look for a role-compatible improvement. Maintain five players and conserve fees.
 const available=fa31();
 const buyers=ids.slice().sort((a,b)=>rival51(b).cash-rival51(a).cash);
 const moved=new Set();
 for(const i of buyers){
  if(moves>=5)break;
  const t=es.rosters[i],r=rival51(i);
  if(r.last===key||r.cash<20)continue;
  const slot=t.players.map((p,k)=>({p,k})).filter(x=>!moved.has(x.p)).sort((a,b)=>roleValue51(a.p)-roleValue51(b.p))[0];
  if(!slot)continue;
  const old=slot.p,need=roleValue51(old)+3;
  let free=available.filter(p=>!moved.has(p)&&p.role===old.role&&roleValue51(p)>need).sort((a,b)=>roleValue51(b)-roleValue51(a))[0];
  const cost=free?Math.max(3,Math.round(esFee(free)*.4)):Infinity;
  if(free&&cost<r.cash*.25){
   r.cash-=cost;t.players[slot.k]={...free,contract:12,energy:100,fa31:undefined};available.splice(available.indexOf(free),1,{...old,contract:0,fa31:true});
   moved.add(free);moved.add(old);log46(t.name+' contrata '+free.name+' como agente livre · US$ '+cost+' mil');
  }else{
   const candidates=[];
   for(const j of ids){if(j===i)continue;const offer=es.rosters[j].players.find(p=>p.role===old.role&&roleValue51(p)>need&&!moved.has(p));
    if(!offer)continue;const seller=rival51(j),fee=Math.max(8,Math.round(esFee(offer)*1.5-esFee(old)*.45));
    if(fee>r.cash*.24||seller.last===key||r.rep+5<seller.rep||roleValue51(offer)-roleValue51(old)>8&&seller.cash>80)continue;
    candidates.push({j,offer,fee,score:roleValue51(offer)-fee*.045});
   }
   candidates.sort((a,b)=>b.score-a.score);
   const best=candidates[0];if(!best)continue;
   const other=es.rosters[best.j],seller=rival51(best.j),ix=other.players.indexOf(best.offer);
   r.cash-=best.fee;seller.cash=Math.min(1800,seller.cash+best.fee);seller.chemistry=Math.max(35,seller.chemistry-4);seller.last=key;
   t.players[slot.k]={...best.offer,contract:16,energy:100};other.players[ix]={...old,contract:12,energy:100};
   moved.add(best.offer);moved.add(old);
   log46(t.name+' contrata '+best.offer.name+' da '+other.name+' · '+old.name+' + US$ '+best.fee+' mil');
  }
  r.chemistry=Math.max(35,r.chemistry-6);r.moves++;r.last=key;moves++;
 }
 return moves;
}
const oldStr51=str28;str28=function(i){return es?.mode==='cs'&&i!==es.team?rivalStrength51(i):oldStr51(i)};
const oldSeries51=series28;series28=function(a,b){return es?.mode==='cs'?series51(a,b):oldSeries51(a,b)};
// The legacy wrapper still calls aiMoves46; replace its random swaps with the window ledger.
aiMoves46=function(){if(es?.last28)return rivalWindow51({season:es.last28.ev===CIRC28.length-1?es.season-1:es.season,event:es.last28.ev,places:es.last28.place})};
const oldMiss51=miss48;miss48=function(k){
 const season=es.season;const r=oldMiss51(k);
 // A missed tournament still advances the rival economy.
 rivalWindow51({season,event:k,places:{}});return r;
};
// Offers keep exact parties and season so rival moves cannot silently change a deal.
const originalOffers51=offers31,originalMake51=makeOffer31;offers31=function(){
 if(es?.mode!=='cs')return originalOffers51();
 return (es.of31||[]).filter(o=>{
  const q=es.rosters[o.t]?.players[o.i],p=esPlayers()[o.i];
  return o.s51===es.season&&o.until>=es.week&&p?.name===o.p51&&q?.name===o.q51&&q.role===p.role&&rival51(o.t).cash>=o.fee;
 });
};
makeOffer31=function(){
 if(es?.mode!=='cs')return originalMake51();
 if(es.team<0||es.match||es.event>=0)return;
 const current=offers31();if(current.length>=2||!chance6(.45))return;
 const options=[];
 for(let i=0;i<esPlayers().length;i++){
  const p=esPlayers()[i];if(current.some(o=>o.i===i))continue;
  for(let t=0;t<es.rosters.length;t++){
   if(t===es.team)continue;
   const q=es.rosters[t].players[i];if(!q||q.role!==p.role||p.skill-q.skill<3)continue;
   const r=rival51(t),fee=Math.max(5,Math.round(esFee(p)*1.25-esFee(q)*.5));
   if(fee<r.cash*.27)options.push({t,i,fee,until:es.week+2,s51:es.season,p51:p.name,q51:q.name,n:p.skill-q.skill});
  }
 }
 options.sort((a,b)=>b.n-a.n);if(!options.length)return;const o=options.slice(0,4)[rnd(0,Math.min(4,options.length)-1)];
 if(!o)return;es.of31=[...current,o];
 esNews(es.rosters[o.t].name+' deseja '+o.p51+' · '+o.q51+' + US$ '+o.fee+' mil.');
};
const oldAnswer51=answer31;answer31=function(k,yes){
 if(es?.mode!=='cs')return oldAnswer51(k,yes);
 const offer=offers31()[k];if(!offer||es.match||es.event>=0)return;
 if(yes&&rival51(offer.t).cash<offer.fee)return;
 const v=oldAnswer51(k,yes);
 if(yes&&esPlayers()[offer.i]?.name===offer.q51){const r=rival51(offer.t);r.cash-=offer.fee;r.chemistry=Math.max(35,r.chemistry-5)}
 esSave();return v;
};
const originalCounter51=counter46;counter46=function(k,pct){
 if(es?.mode==='cs'){
  const o=offers31()[k];if(!o)return;
  o.max=Math.min(o.max||Math.round(o.fee*1.25),rival51(o.t).cash);
  if(Math.round(o.fee*(1+pct/100))>o.max){o.msg='A organização não tem orçamento para essa contraproposta.';esSave();esDraw();return}
 }
 return originalCounter51(k,pct);
};
const originalDone51=done46;done46=function(){
 if(es?.mode!=='cs')return originalDone51();
 const n=N46;if(!n||es.match||es.event>=0)return;
 const outgoing=esPlayers()[n.slot],seller=n.fa?null:es.rosters[n.t];
 const valid=n.fa?fa31().includes(n.p):seller?.players.includes(n.p);
 if(!valid){say46('m','A situação do jogador mudou. Abra uma nova negociação.');esDraw();return}
 if(!n.fa&&n.out==='swap'&&outgoing.role!==n.p.role){say46('m','A organização exige um jogador da mesma função na troca.');esDraw();return}
 if(!n.fa&&n.out==='free'&&outgoing.role!==n.p.role&&!fa31().some(f=>f.role===n.p.role)){say46('m','A organização não encontrou substituto para essa função.');esDraw();return}
 if(es.cash<(n.fee||0))return;
 const amount=n.fee||0,idx=n.t,slot=n.slot,name=n.p.name;
 const r=originalDone51();
 if(!n.fa&&esPlayers()[slot]?.name===name){const sellerLedger=rival51(idx);sellerLedger.cash=Math.min(1800,sellerLedger.cash+amount);sellerLedger.chemistry=Math.max(35,sellerLedger.chemistry-5);esSave()}
 return r;
};
