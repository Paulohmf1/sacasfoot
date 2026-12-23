()=>{
 const assert=(x,msg)=>{if(!x)throw Error(msg)};
 es.match=null;es.event=-1;es.csSeries15=null;
 esDraw=()=>{};esSave=()=>{};
 addTeams55();
 const own=JSON.stringify(esPlayers()),n=es.rosters.length,series=[];
 assert(n===70,'times: '+n);
 for(let i=0;i<200;i++){
  const a=i%n,b=(i+1+i%17)%n,r=series28(a,b);
  assert(r.score.includes(2)&&r.maps.length===r.mapNames.length,'série');
  assert(new Set(r.mapNames).size===r.mapNames.length,'mapas repetidos');
  assert(r.maps.every(ended50),'placar inválido');
  series.push(r.maps.length);
 }
 let transfers=0;
 for(let s=1;s<=3;s++)for(let k=0;k<7;k++){
  es.season=s;es.week=k*2+1;
  const places=Object.fromEntries(es.rosters.map((_,i)=>[i,i+1]));
  transfers+=rivalWindow51({season:s,event:k,places});
  const snap=JSON.stringify(es.ai51);
  assert(rivalWindow51({season:s,event:k,places})===0&&snap===JSON.stringify(es.ai51),'janela duplicada');
  assert(JSON.stringify(esPlayers())===own,'IA alterou clube do usuário');
  assert(es.rosters.every(t=>t.players.length===5),'elenco');
  assert(Object.values(es.ai51).every(r=>r.cash>=0&&r.cash<=1800),'saldo');
  const roster=es.rosters.flatMap(t=>t.players.map(p=>p.name));
  assert(new Set(roster).size===roster.length,'duplicidade de atleta');
 }
 // Offers are rejected if player/role changes.
 es.of31=[];for(let k=0;k<80&&!offers31().length;k++)makeOffer31();
 if(offers31().length){let o=offers31()[0],q=es.rosters[o.t].players[o.i],original=q.name;q.name='temporario';assert(!offers31().includes(o),'oferta desatualizada');q.name=original;
  const cash=es.cash,away=rival51(o.t).cash;
  answer31(0,true);assert(esPlayers()[o.i].name===original,'transferência não aplicada');
  assert(es.cash===cash+o.fee&&rival51(o.t).cash===away-o.fee,'liquidação divergente');
 }
 return {teams:n,series:series.length,maps:series.reduce((a,b)=>a+b,0),windows:21,transfers,activeOffers:offers31().length};
}
