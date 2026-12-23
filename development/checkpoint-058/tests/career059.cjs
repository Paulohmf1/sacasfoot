const fs=require('fs'),vm=require('vm');
const source=fs.readFileSync(process.argv[2],'utf8').split('<script>')[1].split('</script>')[0];
const stub=new Proxy(function(){return stub},{get(t,k){if(k===Symbol.iterator)return function*(){};if(k===Symbol.toPrimitive)return ()=>'';if(k==='length')return 0;return stub}});
const data=new Map(),ctx={console,atob,btoa,URL,scrollTo:stub,document:stub,navigator:stub,MutationObserver:stub,localStorage:{getItem:k=>data.get(k)||null,setItem:(k,v)=>data.set(k,v),removeItem:k=>data.delete(k)},location:stub,addEventListener:stub,setTimeout:stub,setInterval:stub,clearTimeout:stub,requestAnimationFrame:stub,matchMedia:stub,performance,URLSearchParams,Image:stub,fetch:async()=>({ok:false}),alert:stub,confirm:()=>true};
ctx.window=ctx;vm.createContext(ctx);vm.runInContext(source,ctx,{timeout:8000});
console.log(vm.runInContext(`(()=>{
const ok=(x,m)=>{if(!x)throw Error(m)};fmDraw=()=>{};fmSave=()=>true;live=()=>{};page='fm';
coachDraft059={name:'Paulo Teste',photo:'',pre:true,guide:true};fmNew(0);let c=fm.teams[fm.club];ok(c.coach==='Paulo Teste'&&fm.coach059.name===c.coach,'coach selected');ok(SacasScenes52.last('fm').kind==='coach','scene');
ok(fm.preseason059.opponents.length===2&&fm.round===0,'preseason');let old=c.pts;ok(friendly059()&&friendly059()&&!friendly059(),'friendly once per opponent');ok(fm.round===0&&c.pts===old,'friendly does not count');
ok(Object.keys(fm.world059.leagues).length>=1,'background leagues');for(let n of [4,5,20]){let r=rr059(n);let pairs=r.flat();ok(pairs.length===n*(n-1),'round robin length');ok(new Set(pairs.map(x=>x.join('|'))).size===pairs.length,'unique directed fixtures');}
fm.round=1;syncWorld059();let l=Object.values(fm.world059.leagues)[0];ok(l.round>=1&&l.teams.every(t=>t.j===t.w+t.d+t.l),'background advances');let twice=JSON.stringify(fm.world059);syncWorld059();ok(twice===JSON.stringify(fm.world059),'idempotent');let sum=l.teams.reduce((x,t)=>x+t.gf-t.ga,0);ok(sum===0,'goals balance');
ok(COP059.length===32&&new Set(COP059.flat()).size===128,'official groups distinct');ok(copRun059(),'copinha auto');let cup=fm.copinha059;ok(cup.groups.length===32&&cup.groups.every(g=>g.games.length===6&&g.teams.every(t=>t.j===3)),'group stage');ok(cup.stages.map(x=>x.length).join(',')==='32,16,8,4,2,1','knockout bracket');ok(!copRun059(),'once per season');ok(cup.champion===cup.stages.at(-1)[0].winner,'champion');ok(copPanel059().includes(cup.champion),'UI actual champion');
let moral=own()[0].morale7||76;ok(pressAnswer059('team')&&!pressAnswer059('team'),'press once');ok(own()[0].morale7===Math.min(100,moral+1),'choice effect');
ok(validFootball7(fm),'save compatible');let json=JSON.stringify(fm);ok(json.length<1500000,'save size reasonable');ok(tutorial059().includes('Primeiros passos'),'tutorial');
fm=JSON.parse(json);ok(fm.coach059.name==='Paulo Teste'&&fm.copinha059.champion===''+cup.champion,'save round trip');
return {coach:true,friendlies:2,background:Object.keys(fm.world059.leagues).length,groups:32,groupGames:192,knockout:63,press:true,saveBytes:json.length}
})()`,ctx,{timeout:60000}));
