const fs=require('fs'),vm=require('vm');
const source=fs.readFileSync(process.argv[2],'utf8').split('<script>')[1].split('</script>')[0];
const stub=new Proxy(function(){return stub},{get(t,k){if(k===Symbol.iterator)return function*(){};if(k===Symbol.toPrimitive)return ()=>'';if(k==='length')return 0;return stub}});
const data=new Map(),ctx={console,atob,btoa,URL,scrollTo:stub,document:stub,navigator:stub,MutationObserver:stub,localStorage:{getItem:k=>data.get(k)||null,setItem:(k,v)=>data.set(k,v),removeItem:k=>data.delete(k)},location:stub,addEventListener:stub,setTimeout:stub,setInterval:stub,clearTimeout:stub,requestAnimationFrame:stub,matchMedia:stub,performance,URLSearchParams,Image:stub,fetch:async()=>({ok:false}),alert:stub,confirm:()=>true};
ctx.window=ctx;vm.createContext(ctx);vm.runInContext(source,ctx,{timeout:8000});
console.log(vm.runInContext(`(()=>{
const ok=(x,m)=>{if(!x)throw Error(m)};
fmDraw=()=>{};fmSave=()=>true;live=()=>{};page='fm';coachDraft059={name:'Teste',photo:'',pre:false,guide:false};fmNew(0);
let checkDraft={kit32:{model:'faixa',c1:'#123456',c2:'#abcdef'},kitAway057:{model:'lisa',c1:'#ffffff',c2:'#112233'}};
let ks=customKits062(checkDraft);ok(ks.length===3&&ks[0].c1==='#123456'&&ks[1].c2==='#112233','existing kits preserved');
ks[2].model='peito';ks[2].c1='#0f0f0f';let saved=JSON.parse(JSON.stringify(checkDraft));ok(customKits062(saved)[2].model==='peito','third saved');
ok(KITS32.length===13,'13 patterns');
for (const [n,k] of Object.entries(KITS_REAL062)){ok(k.length===3&&k.every(x=>x.source.startsWith('https://')),'real references');ok(teamKit057({name:n},3)===k[2],'real third');}
ok(!kitAvailable062({name:'Unknown'},3),'no fabricated third');ok(kitOptions062({name:'Unknown'},1).includes('não verificada'),'unverified third marked');
ok(kitOptions062({name:'Time',custom:true},3).includes('value="3" selected'),'custom third selectable');
ok(Object.values(TI24).every(x=>x===''),'no tactic emojis');
let m={min:30,pair:[fm.club,1],goals:[1,0],events:[]};let ts=performance.now();goalEvents060.set(m,{name:own()[0].name,p:own()[0],team:fm.teams[fm.club],minute:30,score:[1,0],at:ts});SacasScenes52.set({enabled:true});
for (let sp of [1,2,4,8]){speed=sp;ok(goalCard060(m,ts+3500).includes('4200ms'),'fixed wall clock at '+sp);ok(!goalCard060(m,ts+4300),'expires')}
ok(validFootball7(fm),'save valid');
let H={innerHTML:'',open:true};document={getElementById:()=>H};ok(matchPreview057('league',false),'preview');renderPrep057();let html=H.innerHTML;let ids=[...html.matchAll(/class="candidate058"[^>]*data-pid="([^"]+)"/g)].map(x=>x[1]);ok(ids.length>0,'reserve nonempty');ok(ids.every(x=>!PRE057.line.map(String).includes(x)),'no starters in reserve list');let previous=PRE057.line[0];prepPlayer057(0,ids[0]);ok(PRE057.line[0]===Number(ids[0]),'replacement');ok(H.innerHTML.includes('data-pid="'+previous+'"'),'former starter available');
let groupHtml=contPanel27();ok(!groupHtml||groupHtml.includes('clubname62'),'uniform group row markup');
return {patterns:KITS32.length,verifiedClubs:Object.keys(KITS_REAL062).length,reserves:ids.length,duration:4200,save:true};
})()`,ctx,{timeout:60000}));
