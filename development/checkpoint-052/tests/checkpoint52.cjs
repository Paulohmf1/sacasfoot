const fs=require('fs'),vm=require('vm'),assert=require('assert');
const source=fs.readFileSync(process.argv[2],'utf8').split('<script>')[1].split('</script>')[0],mode=process.argv[3];
const stub=new Proxy(function(){return stub},{get(t,k){if(k===Symbol.iterator)return function*(){};if(k===Symbol.toPrimitive)return ()=>'';if(k==='length')return 0;return stub}});
const data=new Map();
const ctx={console,atob,btoa,scrollTo:stub,document:stub,navigator:stub,MutationObserver:stub,localStorage:{getItem:k=>data.get(k)||null,setItem:(k,v)=>data.set(k,v),removeItem:k=>data.delete(k)},location:stub,addEventListener:stub,setTimeout:stub,setInterval:stub,clearTimeout:stub,requestAnimationFrame:stub,matchMedia:stub,performance,URLSearchParams,Image:stub,fetch:async()=>({ok:false}),alert:stub};
ctx.window=ctx;vm.createContext(ctx);vm.runInContext(source,ctx,{timeout:6000});
const check=(test)=>console.log(vm.runInContext(test,ctx,{timeout:6000}));
if(mode.includes('cs'))check(`(()=>{
 const a=(x,m)=>{if(!x)throw Error(m)};
 const base={kit:0,armor:false,utility:[false,false,false,false]};
 a(csCost15({...base,kitDefuse:true})===400,'custo kit');a(defuseNeed52(base)===10,'sem kit');a(defuseNeed52({...base,kitDefuse:true})===5,'kit 5s');
 const x={attackers:0,defenders:1,planted:true,time:0,fuse:12,defuse:5};
 a(result50({...x,need:5})?.[1]==='C4 desarmada'&&result50(x)===null,'contrafactual kit');
 for(let ct of [false,true]){let r=buyRival50([5000,5000,5000,5000,5000],[0,0,0,0,0],0,[0,0],ct);a(r.every(v=>csCost15(v)<=5000),'orçamento');a(r.some(v=>v.kitDefuse)===ct,'somente CT')}
 for(let side of [0,1]){const m={turn:0,cs15:{side,credits:matrix10(5000),carry:matrix10(0),loadout:matrix10(()=>({...base}))}};csAutoLoad15(m,2);a(m.cs15.loadout[0].some(v=>v.kitDefuse)===Boolean(side),'auto somente CT');a(m.cs15.loadout[0].every(v=>csCost15(v)<=5000),'orçamento user')}
 for(let map of CS_MAPS15){const g=arena50(map),p=g.point(g.sites[0]);a(g.clear(p,p),'ponto visível');a(!g.clear(p,[-10000,p[1]]),'limite fora');a(!g.clear(p,p,[{x:p[0],y:p[1],r:10}]),'smoke inclusive final')}
 es=esBuild('cs',0);let p=esPlayers()[0];csScene52(p,'sign',false);let scene=SacasScenes52.last('cs');a(scene.name===p.name&&scene.club===esOwn().name,'snapshot CS');csScene52(null,'lineup',false);scene=SacasScenes52.last('cs');a(scene.players.length===5,'lineup');a(SacasScenes52.stageHTML(scene).includes('s52-lineup'),'layout cinco cartões');
 p.custom8=true;p.photo8='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+a4V0AAAAASUVORK5CYII=';csScene52(p,'sign',false);a(SacasScenes52.stageHTML(SacasScenes52.last('cs')).includes(p.photo8),'PNG CS');es=esBuild('cs',1);a(!SacasScenes52.last('cs'),'cenas não vazam entre carreiras');
 return {kitChecks:10,radarChecks:CS_MAPS15.length*3,csScenes:5}
})()`);
if(mode.includes('fm'))check(`(()=>{
 const a=(x,m)=>{if(!x)throw Error(m)};
 const players=Array.from({length:16},(_,i)=>({id:i+1,name:'Atleta '+i,role:i===0?'GOL':i<3?'DEF':i<11?'MEI':'ATA',skill:65+i,energy:100,goals:0,until:i===1?5:0}));
 fm={club:0,round:1,season:1,teams:[{id:0,name:'A',players:[]},{id:1,name:'B',players}]};
 const xi=aiXI40(fm.teams[1]);a(xi.length===11,'onze disponíveis');a(new Set(xi.map(p=>p.id)).size===11,'sem duplicados');a(!xi.some(p=>p.id===2),'sem lesionado');a(xi.filter(p=>(p.cover||p.role)==='DEF').length===4,'cobertura de defesa');a(players.every(p=>!p.cover),'não muda posição do elenco');
 credit([]);const gk={role:'GOL',goals:0};credit([gk]);a(gk.goals===1,'crédito sem atacante');
 const p=players[10];p.loan13={from:0,end:38};const world={loans:[{id:p.id,from:0,end:38},{id:999,from:9,end:38}]};world13=()=>world;worldNews13=()=>{};fmAuto=()=>{};fm.club=2;fm.teams.push({id:2,name:'C',players:[]});
 returnLoans13();a(fm.teams[0].players[0]===p&&!fm.teams[1].players.includes(p),'devolve mesmo técnico em terceiro clube');a(!p.loan13&&world.loans.length===1&&world.loans[0].id===999,'não apaga empréstimo inconsistente');returnLoans13();a(fm.teams[0].players.length===1,'idempotente');
 const png='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+a4V0AAAAASUVORK5CYII=';
 fm.club=0;p.name='Atleta <Teste>';p.custom8=true;p.photo8=png;p.num22=27;fm.teams[0].custom8=true;fm.teams[0].crest8=png;
 footballEvent52(p);let event=SacasScenes52.last('fm'),markup=SacasScenes52.stageHTML(event);a(event.name===p.name&&event.club==='A','snapshot');a(markup.includes(png)&&markup.includes('Camisa 27'),'foto personalizada e camisa');a(markup.includes('&lt;Teste&gt;')&&!markup.includes('Atleta <Teste>'),'nome escapado');SacasScenes52.set({enabled:false,speed:4});a(SacasScenes52.settings().enabled===false&&SacasScenes52.settings().speed===4,'preferência persistente');
 fm={...fm};a(!SacasScenes52.last('fm'),'cenas não vazam entre carreiras');return {footballChecks:9,sceneChecks:5}
})()`);
