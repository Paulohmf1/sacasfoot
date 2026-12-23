const fs=require('fs'),vm=require('vm');
const source=fs.readFileSync(process.argv[2],'utf8').split('<script>')[1].split('</script>')[0];
const stub=new Proxy(function(){return stub},{get(t,k){if(k===Symbol.iterator)return function*(){};if(k===Symbol.toPrimitive)return ()=>'';if(k==='length')return 0;return stub}});
const data=new Map(),ctx={console,atob,btoa,URL,scrollTo:stub,document:stub,navigator:stub,MutationObserver:stub,localStorage:{getItem:k=>data.get(k)||null,setItem:(k,v)=>data.set(k,v),removeItem:k=>data.delete(k)},location:stub,addEventListener:stub,setTimeout:stub,setInterval:stub,clearTimeout:stub,requestAnimationFrame:stub,matchMedia:stub,performance,URLSearchParams,Image:stub,fetch:async()=>({ok:false}),alert:stub,confirm:()=>true};
ctx.window=ctx;vm.createContext(ctx);vm.runInContext(source,ctx,{timeout:8000});
console.log(JSON.stringify(vm.runInContext(`(()=>{page='fm';fmDraw=()=>{};fmSave=()=>{};coachDraft059={name:'Test',pre:false,guide:false};fmNew(0);return {teams:fm.teams.map(t=>({name:t.name,players:t.players.map(p=>({name:p.name,id:p.espn14,photo:footballPhoto54(p)}))})),cs:DB055?[...DB055.values()].map(t=>({name:t.name,roster:t.roster})):[]}})()`,ctx)))
