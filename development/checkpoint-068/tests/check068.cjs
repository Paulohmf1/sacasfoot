const fs=require('fs'),vm=require('vm');
const src=fs.readFileSync(process.argv[2],'utf8').split('<script>')[1].split('</script>')[0];
const stub=new Proxy(function(){return stub},{get(t,k){if(k===Symbol.iterator)return function*(){};if(k===Symbol.toPrimitive)return ()=>'';if(k==='length')return 0;return stub}});
const data=new Map(),ctx={console,atob,btoa,URL,scrollTo:stub,document:stub,navigator:stub,MutationObserver:stub,localStorage:{getItem:k=>data.get(k)||null,setItem:(k,v)=>data.set(k,v),removeItem:k=>data.delete(k)},location:stub,addEventListener:stub,setTimeout:stub,setInterval:stub,clearTimeout:stub,requestAnimationFrame:stub,matchMedia:stub,performance,URLSearchParams,Image:stub,fetch:async()=>({ok:false}),alert:stub,confirm:()=>true};ctx.window=ctx;vm.createContext(ctx);vm.runInContext(src,ctx,{timeout:10000});
console.dir(vm.runInContext(`(()=>{
const ok=(v,m)=>{if(!v)throw Error(m)};
fmDraw=()=>{};fmSave=()=>true;live=()=>{};page='fm';coachDraft059={name:'Treinador',photo:'',pre:false,guide:false};
fmNew(0);let c=cont27(),C=cups17();let name=c.sula.teams.find(n=>fm.teams.some(t=>t.name===n));ok(name,'sula entry');fm.club=fm.teams.findIndex(t=>t.name===name);fmAuto();
C.done=38;C.pending19=null;fm.round=4;c.lib.done=4;c.sula.done=3;let prior=c.sula.mine.length;
queueContinental068();let p=C.pending19;ok(p&&p.continental068==='sula','continental pending');ok(c.sula.mine.length===prior,'not simulated');queueContinental068();ok(C.pending19===p,'queue stable');
let report=[2,1];resolve19(report);ok(c.sula.mine.length===prior+1,'played');let r=c.sula.mine.at(-1);ok(r.score.join(':')==='2:1','actual home away result');ok(c.sula.done===4,'step committed');
fm.round=7;C.pending19={slot:4,home:name,away:c.sula.teams.find(n=>n!==name),label:'Estadual'};let d=c.sula.done;queueContinental068();ok(c.sula.done===d,'domestic priority');C.pending19=null;queueContinental068();ok(C.pending19?.continental068==='sula','next continental scheduled');C.pending19=null;
fm.round=38;c.lib.champion=name;ok(queueWorld068(),'world scheduled');let w=C.pending19;ok(w.world068&&w.label.includes('Semifinal'),'world semi');resolve19([3,0]);ok(C.pending19?.world068&&C.pending19.label.includes('Final'),'world final');resolve19([2,0]);ok(!C.pending19&&c.world[0].champion===name,'world played both matches');
// Run actual 2D engine path at final calendar slot (not just injected scores).
c.world=[];fm.round=38;fmAuto();ok(queueWorld068(),'world replay setup');let old=JSON.stringify(fm);launchPrep057=true;try{startCup19(true)}finally{launchPrep057=false}
ok(!fm.cup19&&!fm.half&&fm.round===38,'final slot real engine returns to career');
ok(fm.cupReport19?.label.includes('Mundial'),'actual match report');ok(Object.keys(fm.stats068.comps['Mundial de Clubes']||{}).length>0,'actual stats logged');
fm.round=8;for(let [key,expected] of [['state','Estadual'],['cdb','Copa do Brasil'],['sula','Sul-Americana'],['world','Mundial de Clubes']]){fm.cupView068=key;let h=cupsView068();ok(h.includes(expected),'competition nav');if(key==='sula'||key==='world')ok(!h.includes('<h2>Estadual</h2>'),'no domestic panel');}
let t=fm.teams[fm.club],a=own().find(x=>x.role==='ATA'),b=own().find(x=>x.role==='MEI');statPlayer068(fm,'Teste',a,t.name,{goals:2,assists:0,rating:8.8});statPlayer068(fm,'Teste',b,t.name,{goals:0,assists:2,rating:9.1});let W=currentAwards068();ok(W.comps.Teste.gold.n===a.name&&W.comps.Teste.assist.n===b.name&&W.comps.Teste.mvp.n===b.name,'award correctness');ok(awardsPanel068(W).includes('Chuteira de Ouro mundial'),'award panel');
ok(trainingCenter068().includes('Desenvolvimento individual'),'training table');worldNews13(a.name+' marcou dois gols.','partida');ok(newsView068().includes(a.name),'news');ok(presetPanel063(false).includes('Salvar nova'),'tactic access');ok(club25Panel().includes('clubHero068'),'club view');
ok(validSaveValue7('sacas.034.0',JSON.parse(JSON.stringify(fm))),'save validation');return {continental:'ok',world:'ok',awards:'ok',news:'ok',training:'ok',club:'ok',presets:'ok',size:JSON.stringify(fm).length};
})()`,ctx,{timeout:120000}),{depth:5});