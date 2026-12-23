const fs=require('fs'),vm=require('vm');
const source=fs.readFileSync(process.argv[2],'utf8').split('<script>')[1].split('</script>')[0];
const stub=new Proxy(function(){return stub},{get(t,k){if(k===Symbol.iterator)return function*(){};if(k===Symbol.toPrimitive)return ()=>'';if(k==='length')return 0;return stub}});
const data=new Map(),ctx={console,atob,btoa,URL,scrollTo:stub,document:stub,navigator:stub,MutationObserver:stub,localStorage:{getItem:k=>data.get(k)||null,setItem:(k,v)=>data.set(k,v),removeItem:k=>data.delete(k)},location:stub,addEventListener:stub,setTimeout:stub,setInterval:stub,clearTimeout:stub,requestAnimationFrame:stub,matchMedia:stub,performance,URLSearchParams,Image:stub,fetch:async()=>({ok:false}),alert:stub,confirm:()=>true};
ctx.window=ctx;vm.createContext(ctx);vm.runInContext(source,ctx,{timeout:8000});
console.log(vm.runInContext(`(()=>{
const ok=(x,m)=>{if(!x)throw Error(m)};fmDraw=()=>{};fmSave=()=>true;live=()=>{};page='fm';fmNew(0);tab='Buscar';marketRole='Todos';query='';cap=false;
let rows=marketRows581();ok(rows.length>100,'market populated');let r=rows[0],c=club45(r.t,r.p);ok(r.price===Math.max(c.ask,c.min),'price matches negotiation');ok(marketProfile581(r).includes(exactMoney057(r.price)),'profile same price');
let html=market();ok(html.includes('marketfilters581')&&html.includes('marketTab581')&&html.includes('Verba para contratações'),'new workspace rendered');
marketClub581=String(r.t.id);ok(marketRows581().every(x=>x.t.id===r.t.id),'club filter');marketClub581='all';marketAge581='young';ok(marketRows581().every(x=>x.p.age13<=21),'age filter');marketAge581='all';marketRole=positionList056(r.p)[0];ok(marketRows581().every(x=>positionList056(x.p).includes(marketRole)||x.p.role===marketRole),'position filter');
marketRole='Todos';cap=true;ok(marketRows581().every(x=>x.price<=Math.min(fm.cash,budget32())),'budget filter');cap=false;
let a=own()[0];open26(a.id);let prior=N26.w;ok(contractInput581('',0)===null&&contractInput581(' ',0)===null&&contractInput581('-1',0)===null&&contractInput581('0',.001)===null,'invalid');ok(contractInput581('0',0)===0,'optional zero');ok(!contractNumber057('w','')&&N26.w===prior,'blank unchanged');ok(contractNumber057('w','275000')&&N26.w===2.75,'exact salary');ok(desk26().includes('cost581')&&desk26().includes('data-renew581'),'live renewal preview');
fm.round=12;ok(!begin(r.p.id),'closed window protected');ok(validFootball7(fm),'save compatible');
return {players:rows.length,price:true,filters:4,contract:true,closed:true}
})()`,ctx,{timeout:60000}));