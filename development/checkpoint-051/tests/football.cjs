const fs=require('fs'),vm=require('vm');
const src=fs.readFileSync((process.argv[2]||'output/channel-preview/football/game.html'),'utf8').split('<script>')[1].split('</script>')[0];
const stub=new Proxy(function(){return stub},{get(t,k){if(k===Symbol.iterator)return function*(){};if(k===Symbol.toPrimitive)return ()=>'';if(k==='length')return 0;return stub}});
const data=new Map();
const ctx={console,scrollTo:stub,document:stub,navigator:stub,MutationObserver:stub,localStorage:{getItem:k=>data.get(k)||null,setItem:(k,v)=>data.set(k,v),removeItem:k=>data.delete(k)},location:stub,addEventListener:stub,setTimeout:stub,setInterval:stub,clearTimeout:stub,requestAnimationFrame:stub,matchMedia:stub,performance,URLSearchParams,Image:stub,fetch:async()=>({ok:false}),alert:stub};
ctx.window=ctx;vm.createContext(ctx);vm.runInContext(src,ctx,{timeout:6000});
console.log(vm.runInContext(`(()=>{
 const assert=(x,m)=>{if(!x)throw Error(m)};
 const p=[{id:1,num22:'9'},{id:2,num22:10},{id:3,num22:9},{id:4,num22:null}];
 const d=numberDraft51(p);assert(validateNumbers51(p,d),'validade');assert(d[1]===9&&d[2]===10,'camisa real');
 assert(swapNumber51(d,1,10)&&d[1]===10&&d[2]===9,'troca');assert(!swapNumber51(d,1,100),'limite');assert(!swapNumber51(d,1,0),'zero');assert(!swapNumber51(d,1,2.4),'decimal');
 assert(swapNumber51(d,4,99)&&d[4]===99,'99');
 p.forEach(x=>x.num22=d[x.id]);const before={...d};
 p.unshift({id:5,num22:10});const z=numberDraft51(p,before);assert(z[1]===10&&z[5]!==10,'contratação');assert(validateNumbers51(p,z),'novo elenco');
 fm={teams:[{players:p}],club:0,round:1,numbers51:true,numberOwner51:before};assert(fmSave(),'salvar');assert(own()[1].num22===10,'persistente');
 const persisted=JSON.parse(localStorage.getItem(prefix+slot));assert(persisted.teams[0].players[1].num22===10,'save real');
 const html=shirt37({name:'Flamengo'},own()[1],true);assert(html.includes('>10<'),'número no uniforme');
 clubDraft={players:[{age:17,role:'GOL'},{age:31,role:'ATA'},{age:null,role:'MEI'},{age:45,role:'DEF'}]};
 clubDraftView=()=>{};
 const ages=clubDraft.players.map(p=>p.age);
 for(let j=0;j<100;j++){
  rollAll46();assert(JSON.stringify(clubDraft.players.map(p=>p.age))===JSON.stringify(ages),'idade no sorteio em lote');
  rollOne46(0);assert(clubDraft.players[0].age===17,'idade personagem');
  assert(clubDraft.players[0].pot46>=clubDraft.players[0].skill46,'potencial');
  assert(clubDraft.players[3].pot46===clubDraft.players[3].skill46,'veterano');
  clear46();assert(JSON.stringify(clubDraft.players.map(p=>p.age))===JSON.stringify(ages),'idade ao limpar');
  assert(clubDraft.players.every(p=>p.skill46===undefined),'limpeza');
 }
 return {numbersChecks:12,ageChecks:600,nums:own().map(x=>x.num22),ages};
})()`,ctx));
