const fs=require('fs'),vm=require('vm'),assert=require('assert');
const source=fs.readFileSync(process.argv[2],'utf8').split('<script>')[1].split('</script>')[0];
const stub=new Proxy(function(){return stub},{get(t,k){if(k===Symbol.iterator)return function*(){};if(k===Symbol.toPrimitive)return ()=>'';if(k==='length')return 0;return stub}});
const data=new Map(),ctx={console,atob,btoa,URL,scrollTo:stub,document:stub,navigator:stub,MutationObserver:stub,localStorage:{getItem:k=>data.get(k)||null,setItem:(k,v)=>data.set(k,v),removeItem:k=>data.delete(k)},location:stub,addEventListener:stub,setTimeout:stub,setInterval:stub,clearTimeout:stub,requestAnimationFrame:stub,matchMedia:stub,performance,URLSearchParams,Image:stub,fetch:async()=>({ok:false}),alert:stub};
ctx.window=ctx;vm.createContext(ctx);vm.runInContext(source,ctx,{timeout:8000});

const result=vm.runInContext(`(()=>{
 const ok=(x,m)=>{if(!x)throw Error(m)};
 fmDraw=()=>{};fmSave=()=>true;page='fm';fmNew(0);
 let count=0,original=own().map(p=>({id:p.id,age:p.age13,num:p.num22}));
 for(const f of Object.keys(SHAPES24)){fm.formation=f;fm.line=bestXI40();layout30();let S=formationSlots056(f),F=fit40(starters(),f,false),G=slotAssignment056(starters(),f,false);ok(S.length===11&&Object.keys(F).length===11,'11 positions '+f);ok(new Set(fm.line).size===11,'unique XI '+f);
  for(let {slot:s,player:p} of G){ok(p&&F[p.id][0]===s.s,'render mapping '+f);ok(fm.pos30[p.id].x===s.x&&fm.pos30[p.id].y===s.y,'physical mapping '+f);ok(F[p.id][1]===fitNatural056(p,s.s),'same aptitude '+f);ok(tok30(p,false).includes('>'+s.s+'</em>'),'slot label '+f);count++}
 }
 let p=own().find(x=>x.role==='MEI');let prev={age:p.age13,num:p.num22,skill:p.skill};ok(setPositions056(p,'MEI',['MD']),'edit');ok(fitNatural056(p,'MD')===1&&fitNatural056(p,'VOL')<1,'secondary');ok(prev.age===p.age13&&prev.num===p.num22&&prev.skill===p.skill,'editor immutable age/number/skill');ok(!setPositions056(p,'GOL',['MD']),'no mixed goalkeeper');
 ok(fitNatural056({name:'Test',role:'MEI',pos40:'VOL'},'MD')===0,'VOL cannot MD');
 const p2={name:'Test',role:'ATA',positions:['PD','MD'],pos40:'CA'};ok(pos40(p2)==='PD'&&fitNatural056(p2,'MD')===1,'source positions override guess');
 const rival= fm.teams.find(t=>t.id!==fm.club);let xi=aiXI40(rival);ok(xi.length===11&&new Set(xi.map(p=>p.id)).size===11,'rival XI');
 fm.formation='4-2-3-1';fm.line=bestXI40();layout30();const F=fit40(starters(),fm.formation,false),a=starters()[0],b=starters().find(q=>F[q.id][0]!==F[a.id][0]);
 const c=fm.pos30[a.id];fm.pos30[a.id]=fm.pos30[b.id];fm.pos30[b.id]=c;apply30();let swapped=fit40(starters(),fm.formation,false);ok(swapped[a.id][0]===F[b.id][0]&&swapped[b.id][0]===F[a.id][0],'switch screen / motor');
 // Payroll: migration initializes with no retroactive charge; repeated round within same month never debits.
 fm.pay056=null;fm.cash=100000;fm.ledger=[];const w=monthlyWage056();initPay056(new Date(Date.UTC(2026,3,1)));let initial=fm.cash;processPay056(new Date(Date.UTC(2026,3,15)));ok(fm.cash===initial&&fm.pay056.players>0,'in month accrual only');
 processPay056(new Date(Date.UTC(2026,4,1)));let entries=fm.ledger.filter(x=>x.text.startsWith('Folha salarial mensal'));ok(entries.length===1&&Math.abs(entries[0].delta+w)<.011,'one monthly debit');
 processPay056(new Date(Date.UTC(2026,4,1)));ok(fm.ledger.filter(x=>x.text.startsWith('Folha salarial mensal')).length===1,'idempotent same date');
 processPay056(new Date(Date.UTC(2026,6,1)));ok(fm.ledger.filter(x=>x.text.startsWith('Folha salarial mensal')).length===3,'missed months paid');
 let pre=fm.cash;financeScope056=true;ledger('Folha salarial',-400);ledger('Comissão técnica',-200);financeScope056=false;ok(fm.cash===pre,'legacy bills intercepted');
 ok(payPanel056().includes('Folha de atletas / mês'),'monthly UI');ok(side20().includes('Saldo fixo mensal estimado'),'panel projected monthly');
 return {formations:Object.keys(SHAPES24).length,slots:count,swap:'passed',salaryPeriods:3,oldPerMatchSuppressed:true};
})()`,ctx,{timeout:20000});console.log(result);
const actual=vm.runInContext(`(()=>{
 fmDraw=()=>{};fmSave=()=>true;page='fm';fmNew(0);fm.cash=100000;fm.ledger=[];fm.pay056=null;
 for(let i=0;i<6;i++){fm.round=i+1;finances({side:0,goals:[1,0],used:{}})}
 const old=fm.ledger.filter(x=>x.text==='Folha salarial'||x.text==='Comissão técnica');
 const monthly=fm.ledger.filter(x=>x.text.startsWith('Folha salarial mensal'));
 if(old.length||monthly.length!==1)throw Error('actual finance bills: '+JSON.stringify({old,monthly}));
 return {actualFinanceCalls:6,oldBills:old.length,monthlyBills:monthly.length};
})()`,ctx,{timeout:20000});console.log(actual);
