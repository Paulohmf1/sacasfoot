const fs=require('fs'),vm=require('vm');
const source=fs.readFileSync(process.argv[2],'utf8').split('<script>')[1].split('</script>')[0];
const stub=new Proxy(function(){return stub},{get(t,k){if(k===Symbol.iterator)return function*(){};if(k===Symbol.toPrimitive)return ()=>'';if(k==='length')return 0;return stub}});
const data=new Map(),ctx={console,atob,btoa,URL,scrollTo:stub,document:stub,navigator:stub,MutationObserver:stub,localStorage:{getItem:k=>data.get(k)||null,setItem:(k,v)=>data.set(k,v),removeItem:k=>data.delete(k)},location:stub,addEventListener:stub,setTimeout:stub,setInterval:stub,clearTimeout:stub,requestAnimationFrame:stub,matchMedia:stub,performance,URLSearchParams,Image:stub,fetch:async()=>({ok:false}),alert:stub,confirm:()=>true};
ctx.window=ctx;vm.createContext(ctx);vm.runInContext(source,ctx,{timeout:8000});
console.log(vm.runInContext(`(()=>{
 const ok=(x,m)=>{if(!x)throw Error(m)};fmDraw=()=>{};fmSave=()=>true;page='fm';fmNew(0);
 for(let [code,dates] of Object.entries(WINDOW057)){
  for(let w of windows057(2026,code)){ok(windowStatus057(w.a,code).open&&windowStatus057(w.b,code).open,'inclusive '+code);let day=new Date(w.b+'T00:00:00Z');day.setUTCDate(day.getUTCDate()+1);if(!(code==='bra.4'&&w.b.endsWith('12-31')))ok(!windowStatus057(key32(day),code).open,'closed after '+code)}
 }
 ok(windowOpen()&&dateMarket057().endsWith('01-05'),'new preseason open');
 fm.round=12;ok(!windowOpen(),'after first window closed');let r=fm.teams.find(t=>t.id!==fm.club),p=r.players.find(q=>canMove(r,q));
 neg=null;ok(begin(p.id)===false&&neg===null,'block begin');ok(loanOffer13(p.id,8)===false,'block loans');ok(import152(p.id)===false,'block import');ok(rivalMarket13()===false,'block rivals');
 neg={id:p.id,st45:'player',v:9999};ok(terms45()===false&&findPlayer(p.id).t===r,'block pending agreement');neg=null;
 fm.round=0;ok(windowOpen(),'open again');
 let html=contracts7();ok(html.includes('contractrows057')&&html.includes('Vencimento')&&html.includes('Salário / mês'),'new contracts');contractSearch057=own()[0].name;ok(filteredContracts057().some(p=>p.id===own()[0].id),'search');contractSearch057='';contractFilter057='expired';ok(filteredContracts057().every(p=>p.term7<=0),'filter');contractFilter057='all';
 ok(matchPreview057('league',false)&&prepReady057(),'preflight');const a=PRE057;
 const p1=prepXI057().find(p=>p.role!=='GOL');let i=a.line.indexOf(p1.id),s=prepSlot057(i);ok(orderOptions057(s).length>=5,'contextual orders');a.orders[p1.id]=orderOptions057(s).at(-1);a.roles.cap=p1.id;
 let captured=false,orig=startLive;startLive=function(){captured=true;fm.half=initial();return true};confirmPrep057();startLive=orig;ok(captured&&fm.half.orders53[p1.id]>0&&fm.roles22.cap===p1.id,'confirmed setup enters engine');
 let m=fm.half;ok(m.kits057&&[1,2].includes(m.kits057.us),'kit in match');ok(fmOrderFactor53(m,p1,m.side,'recover')!==1||fmOrderFactor53(m,p1,m.side,'shot')!==1,'instruction affects events');
 m.ball6=m.side;let pos= fmPositions10(m,starters(),m.side).find(z=>z.v.id===p1.id);m.orders53={};let neutral=fmPositions10(m,starters(),m.side).find(z=>z.v.id===p1.id);ok(pos.x!==neutral.x||pos.y!==neutral.y,'instruction affects movement');
 fm.half=null;let split=splitFee057(123.4,6,25,'2027-01-05');ok(Math.abs(split.first+split.schedule.reduce((a,x)=>a+x.amount,0)-123.4)<.001,'exact installments');ok(split.schedule.length===6,'6 installments');
 fm.cash=100000;fm.ledger=[];let oldCash=fm.cash,seller=world13().clubs[r.id];let oldSeller=seller.cash;let q=quote(r,p);let fee=Math.max(q.ask,q.floor);neg={id:p.id,v:fee,w:Math.max(q.salary,p.wage),term9:114,months057:3,upfront057:25,release057:fee*2};let actual=splitFee057(fee,3,25);
 closeDeal();ok(own().some(x=>x.id===p.id),'actual player moved');ok(Math.abs((oldCash-fm.cash)-actual.first)<.11,'only entry paid');ok(Math.abs(seller.cash-oldSeller-actual.first)<.11,'seller only receives entry');ok(fm.debts057.length===1&&outstanding057()>0,'future debt saved');ok(p.release057===fee*2,'release clause saved');
 let due=fm.debts057[0].schedule[0],before=fm.cash;settleDebt057(due.due);ok(Math.abs(before-fm.cash-due.amount)<.11,'monthly installment debited');let after=fm.cash;settleDebt057(due.due);ok(fm.cash===after,'no double charge');
 const c={cash:1000},team={...r,players:r.players.slice()};fm.round=1;rivalPay057(team,c,false);fm.round=2;rivalPay057(team,c,false);ok(c.pay057.accrued>=0,'rival accrual');
 ok(Object.keys(FOOT057).length===22,'source identity catalog');let invented={name:'Invented',espn14:'276741',role:'MEI',custom8:true,positions056:['VOL']};ok(positionList056(invented)[0]==='VOL','manual overrides preserved');
 return {leagues:Object.keys(WINDOW057).length,contracts:filteredContracts057().length,preflight:true,installments:3,roles:true,officialPositions:Object.keys(FOOT057).length};
})()`,ctx,{timeout:25000}));
