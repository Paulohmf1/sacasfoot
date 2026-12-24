const fs=require('fs'),vm=require('vm');
const src=fs.readFileSync(process.argv[2],'utf8').split('<script>')[1].split('</script>')[0];
const stub=new Proxy(function(){return stub},{get(t,k){if(k===Symbol.iterator)return function*(){};if(k===Symbol.toPrimitive)return ()=>'';if(k==='length')return 0;return stub}});
const data=new Map(),ctx={console,atob,btoa,URL,scrollTo:stub,document:stub,navigator:stub,MutationObserver:stub,localStorage:{getItem:k=>data.get(k)||null,setItem:(k,v)=>data.set(k,v),removeItem:k=>data.delete(k)},location:stub,addEventListener:stub,setTimeout:stub,setInterval:stub,clearTimeout:stub,requestAnimationFrame:stub,matchMedia:stub,performance,URLSearchParams,Image:stub,fetch:async()=>({ok:false}),alert:stub,confirm:()=>true};ctx.window=ctx;vm.createContext(ctx);vm.runInContext(src,ctx,{timeout:10000});
console.dir(vm.runInContext(`(()=>{
 const ok=(c,m)=>{if(!c)throw Error(m)};let seed=1263;Math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 fmDraw=()=>{};fmSave=()=>true;live=()=>{};page='fm';coachDraft059={name:'Teste',photo:'',pre:false,guide:false};fmNew(0);let t=cont27().sula.teams.find(n=>fm.teams.some(t=>t.name===n));let index=fm.teams.findIndex(x=>x.name===t);fmNew(index);fmAuto();let league=0,cups=0,cont=0,logs=[];
 for(let i=0;i<100;i++){
  let p=fm.cups16?.pending19,r=fm.round;if(r===38&&!p){if(queueWorld068())p=fm.cups16.pending19;else break;}
  fmAuto();if(fm.line.length!==11){for(let p of own())p.until=0;fmAuto()}
  launchPrep057=true;try{if(p)startCup19(true);else startLive(true)}finally{launchPrep057=false}
  ok(!fm.half&&!fm.cup19,'completed');
  if(p){cups++;if(p.continental068)cont++;ok(fm.round===r,'cup does not advance league');ok(fm.cupReport19?.label===p.label,'cup report matches fixture');logs.push(p.label)}else{league++;ok(fm.round===r+1,'league advanced');}
 }
 ok(league===38,'league completed '+league);ok(cont>=6,'continental group fixtures all played '+cont);
 let W=currentAwards068();ok(W.comps['Sul-Americana']?.gold||W.comps['Sul-Americana']?.mvp,'continental awards');ok(W.world.xi.length===11,'eleven');ok(validSaveValue7('sacas.034.0',JSON.parse(JSON.stringify(fm))),'full season save valid');let size=JSON.stringify(fm).length;archiveAwards068();ok(fm.awards068.length===1,'archive');return {league,cups,cont,logs,records:Object.values(fm.stats068.comps).reduce((n,x)=>n+Object.keys(x).length,0),size};
})()`,ctx,{timeout:180000}),{depth:5});