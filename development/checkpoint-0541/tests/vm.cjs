const fs=require('fs'),vm=require('vm'),assert=require('assert');
const source=fs.readFileSync(process.argv[2],'utf8').split('<script>')[1].split('</script>')[0];
const stub=new Proxy(function(){return stub},{get(t,k){if(k===Symbol.iterator)return function*(){};if(k===Symbol.toPrimitive)return ()=>'';if(k==='length')return 0;return stub}});
const data=new Map(),ctx={console,atob,btoa,URL,scrollTo:stub,document:stub,navigator:stub,MutationObserver:stub,localStorage:{getItem:k=>data.get(k)||null,setItem:(k,v)=>data.set(k,v),removeItem:k=>data.delete(k)},location:stub,addEventListener:stub,setTimeout:stub,setInterval:stub,clearTimeout:stub,requestAnimationFrame:stub,matchMedia:stub,performance,URLSearchParams,Image:stub,fetch:async()=>({ok:false}),alert:stub};
ctx.window=ctx;vm.createContext(ctx);vm.runInContext(source,ctx,{timeout:8000});

const mode=process.argv[3];ctx.mode=mode;
const checks=vm.runInContext(`(()=>{
 const a=(x,m)=>{if(!x)throw Error(m)};
 let count=0;
 const n={},c={ask:230,min:170};let r=offerResult541(n,c,190);n.cnt45=r.counter;let next=offerResult541(n,{ask:900,min:800},200);a(next.counter<=r.counter,'counter stable');a(offerResult541(n,c,n.cnt45).accepted,'counter accepted');a(amount541('15000000')===150,'actual money');count+=3;
 if(mode.includes('fm')){
 fmDraw=()=>{};fmSave=()=>true;page='fm';fmNew(0);
 const p=own()[0];a(chip26(p).includes(p.name),'name');a(playerFit541({name:'Jhon Arias',role:'ATA',pos40:'PD'},'MD')===1,'Arias MD');a(playerFit541({name:'Teste VOL',role:'MEI',pos40:'VOL'},'MD')===0,'VOL MD');
 const oldCash=fm.cash;world13().trial=-1;world13().academy=[];a(trial13('MEI'),'trial');a(fm.cash===oldCash,'no fee');const y=world13().academy[0];a(academyPanel13().includes('fm-youth-p-'+y.id),'PNG field');a(targetSaved8('fm-youth-p-'+y.id)[0]===y,'PNG target');a(table27().includes('roster541'),'club lookup');count+=8;
 }
 if(mode.includes('cs')){
 const all=organizations541();a(all.length>=50,'coverage');a(new Set(all.map(x=>x.name)).size===all.length,'unique');
 for(const extra of all.filter(x=>x.extra)){const r=esBuild('cs',extra.index);a(r.rosters[r.team].name===extra.name,'extra selection '+extra.name);a(r.rosters[r.team].players.map(x=>x.name).join()===extra.players.join(),'roster '+extra.name);count+=2;}
 }
 if(mode.includes('portal')){
 D36.g='dado';D36.s=newDado36(seed17('test'));D36.s.phase='draft';D36.s.re=0;const s=D36.s;const saved=squad42;
 const target=s.deck[1];s.deck[0]='fake-missing';squad42=function(n){return n===target?[{id:'test',skill:80,name:'Test',club:'X',positions:[slots42(s)[0]]}]:[]};draw36=()=>{};
 a(dado36().includes('Trocar seleção sem custo'),'free reroll button');d42roll();a(nat42(s)===target&&s.re===0,'free roll');squad42=()=>[];a(dado36().includes('Reiniciar seleção'),'impossible restart');squad42=saved;count+=3;
 }
 return {count};
})()`,ctx,{timeout:25000});
console.log(process.argv[2],checks);
