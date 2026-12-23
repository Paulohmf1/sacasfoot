const fs=require('fs'),vm=require('vm');
const source=fs.readFileSync(process.argv[2],'utf8').split('<script>')[1].split('</script>')[0];
const stub=new Proxy(function(){return stub},{get(t,k){if(k===Symbol.iterator)return function*(){};if(k===Symbol.toPrimitive)return ()=>'';if(k==='length')return 0;return stub}});
const data=new Map(),ctx={console,atob,btoa,URL,scrollTo:stub,document:stub,navigator:stub,MutationObserver:stub,localStorage:{getItem:k=>data.get(k)||null,setItem:(k,v)=>data.set(k,v),removeItem:k=>data.delete(k)},location:stub,addEventListener:stub,setTimeout:stub,setInterval:stub,clearTimeout:stub,requestAnimationFrame:stub,matchMedia:stub,performance,URLSearchParams,Image:stub,fetch:async()=>({ok:false}),alert:stub,confirm:()=>true};
ctx.window=ctx;vm.createContext(ctx);vm.runInContext(source,ctx,{timeout:8000});
console.log(vm.runInContext(`(()=>{
const ok=(x,m)=>{if(!x)throw Error(m)};fmDraw=()=>{};fmSave=()=>true;live=()=>{};page='fm';fmNew(0);let base=JSON.stringify(fm),rndSeed=0,goals=0,shots=0;
Math.random=()=>((rndSeed=(Math.imul(rndSeed,1664525)+1013904223)>>>0)/4294967296);
for(let seed=1;seed<=40;seed++){rndSeed=seed;fm=JSON.parse(base);fm.half=initial();const m=fm.half;
for(let i=0;i<89;i++){const prior=m.goals.slice();minute(true);if(m.goals.some((n,s)=>n>prior[s])){let side=m.goals.findIndex((n,s)=>n>prior[s]);ok(m.shot058?.kind==='Gol'&&m.shot058.side===side,'goal action');ok(m.ball6===side&&m.action10.side===side,'goal possession');ok(side===0?m.zone6>=90:m.zone6<=10,'goal target');ok(m.restart058?.side===1-side,'kickoff');goals++;}if(m.shot058?.min===m.min){ok(m.shot058.side===m.ball6,'shot possession');ok(m.shot058.side===0?m.shot058.to>90:m.shot058.to<10,'shot end');shots++;}}
}
ok(goals>10&&shots>30,'enough real goals and shots');
fm=JSON.parse(base);fm.half=null;ok(matchPreview057('league',false),'prep');renderPrep057=()=>{};let x=PRE057.line[0],y=PRE057.line[1];prepPlayer057(0,y);ok(PRE057.line[1]===x&&new Set(PRE057.line).size===11,'click swap');
let d=market();ok(d.includes('markethead058')&&d.includes('markettable058'),'market compact');fm.round=12;ok(market().includes('FECHADA')&&market().includes('markettable058'),'browse closed');let p=fm.teams.find(t=>t.id!==fm.club).players[0];marketSelected058=p.id;ok(marketAthlete058().includes('Negociação indisponível'),'closed profile');
ok(competitionOverview058().includes('Artilheiro'),'competition overview');ok(table14(fm.teams,fm.division).includes('<th>GP</th>'),'standings');
return {matches:40,minutes:3560,goals,shots,swap:true,market:true,competitions:true}
})()`,ctx,{timeout:60000}));
