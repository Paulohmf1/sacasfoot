const fs=require('fs'),vm=require('vm'),assert=require('assert');
const source=fs.readFileSync(process.argv[2],'utf8').split('<script>')[1].split('</script>')[0];
const stub=new Proxy(function(){return stub},{get(t,k){if(k===Symbol.iterator)return function*(){};if(k===Symbol.toPrimitive)return ()=>'';if(k==='length')return 0;return stub}});
const data=new Map(),ctx={console,atob,btoa,URL,scrollTo:stub,document:stub,navigator:stub,MutationObserver:stub,localStorage:{getItem:k=>data.get(k)||null,setItem:(k,v)=>data.set(k,v),removeItem:k=>data.delete(k)},location:stub,addEventListener:stub,setTimeout:stub,setInterval:stub,clearTimeout:stub,requestAnimationFrame:stub,matchMedia:stub,performance,URLSearchParams,Image:stub,fetch:async()=>({ok:false}),alert:stub};
ctx.window=ctx;vm.createContext(ctx);vm.runInContext(source,ctx,{timeout:8000});

const result=vm.runInContext(`(()=>{
 const ok=(x,m)=>{if(!x)throw Error(m)};
 const all=organizations541();
 ok(all.length===70,'70 teams '+all.length);
 ok(NEW055.length===20,'20 new');
 ok(new Set(all.map(x=>norm(x.name))).size===70,'unique organizations');
 const verified=all.filter(x=>x.verified).length;
 let c=0;
 for(let x of all){
   const r=esBuild('cs',x.index);ok(r.team===x.index,'stable index '+x.name);ok(r.rosters.length===70,'world count');
   ok(r.rosters[r.team].players.map(p=>p.name).join()===x.players.join(),'source selection '+x.name);
   ok(r.csOrg15.map.every(x=>x>=0&&x<=99),'maps range');
   c++;
 }
 const idx=all.find(x=>x.name==='Nemesis').index;
 es=esBuild('cs',idx);page='es';syncCircuit055();
 ok(CIRC28[3][0].includes('Buenos Aires')&&CIRC28[6][0].includes('Shanghai'),'two majors');
 const raw=sample055(esOwn(),'Inferno');ok(raw.join()=== '12,0,1','HLTV raw values');
 ok(csOrg15().map[1]===initialMap055(esOwn(),'Inferno'),'map initialization');
 ok(mapPanel055().includes('92%')&&mapPanel055().includes('13 mapas'),'real sample rendered');
 const old=csOrg15().map[1];csOrg15().map[1]+=4;ok(csPref15(esOwn(),'Inferno')===old+4,'trained map kept');
 const rivalIndex=all.find(x=>x.name==='BESTIA').index,rv=rival51(rivalIndex);rv.map[1]=94;
 ok(csPref15(es.rosters[rivalIndex],'Inferno')===94,'rival training is used');
 ok(JSON.parse(JSON.stringify(es)).csOrg15.map[1]===old+4,'map saved');
 for(let k=0;k<7;k++){
  let p=eventPlan055(k),flat=[...p.direct,...p.groups.flat()];ok(flat.length===new Set(flat).size,'unique slots');
  if(S055[k].kind==='major'){ok(p.direct.length===32&&p.groups.length===0,'major strict slots');ok(!p.direct.includes(es.team),'low rank no major');}
  else{ok(p.direct.length===12&&p.groups.length===4&&p.groups.every(g=>g.length),'qualifying groups');if(S055[k].kind==='regional')ok(!flat.includes(table28()[0].i),'top 12 excluded');}
 }
 const f=resolveField055(0);ok(f.field.length===16&&new Set(f.field).size===16,'regional bracket unique');ok(resolveField055(0)===f,'locked field');ok(f.log.length>0,'matches logged');
 // Major full bracket without a user; all 32 teams placed. No artificial rank points to non-participants.
 for(const k of [3,6]){
  const direct=eventPlan055(k).direct;
  const T=makeEvent055(k,direct,-1);ok(advance28(T)==='done','complete 32-team major '+k);
  ok(Object.keys(T.place).length===32&&Object.values(T.place).filter(p=>p===1).length===1,'major placements');
  ok(Object.values(T.place).every(p=>!!prize28(p)),'major prizes defined');
 }
 circ28().next=3;const before=total28(esOwn().name);const current=es.team;const field=eventPlan055(3).direct;ok(!field.includes(current),'excluded team');
 ok(!inv48(3),'no invite');
 miss48(3);ok(circ28().next===4&&total28(esOwn().name)===before,'skip without earning points');
 ok(es.last28.ids.length===32,'actual tournament simulated');
 // qualified user advances via actual series, not forced inclusion
 es=esBuild('cs',all.find(x=>x.name==='FURIA').index);syncCircuit055();
 ok(!eventPlan055(0).direct.includes(es.team),'elite excluded from regional');ok(inv48(3),'elite major');
 const elite=newEvent28(3);ok(elite.mj.all.includes(es.team)&&elite.mj.all.length===32,'legitimate entry');
 // old save keeps calendar and current roster/rank; expansion deliberately opt-in and paused in tournament.
 es=esBuild33('cs',0);addTeams55();delete es.circuit055;syncCircuit055();
 const saved=JSON.stringify(es.rosters),prior=es.rosters.length;
 esDraw=()=>{};esSave=()=>true;
 es.event=0;ok(!expandLegacy055()&&es.rosters.length===prior,'active tournament safe');
 es.event=-1;ok(expandLegacy055(),'old save expansion');ok(es.rosters.length===70&&JSON.stringify(es.rosters.slice(0,prior).map(t=>t.players))===JSON.stringify(JSON.parse(saved).map(t=>t.players)),'no roster overwrite');
 ok(!expandLegacy055(),'idempotent');ok(CIRC28[0][0]===oldCirc055[0][0],'legacy calendar untouched');
 return {teams:c,verified,newTeams:NEW055.length,profileStats:DATA055.filter(d=>Object.keys(d.maps).length).length,majorSimulation:'two complete',legacyExpansion:'passed'};
})()`,ctx,{timeout:40000});console.log(process.argv[2],result);
