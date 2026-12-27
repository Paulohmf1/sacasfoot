// 1.1: leilão completo com relógio simulado (lances seus e dos bots), mercado, escalação e campeonato ao vivo.
const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('fs');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',headless:true,args:['--no-sandbox']});
for(const [w,n,cfg] of [[1366,'d',{size:5,league:'bra',format:'ambos',bots:5}],[1366,'d11',{size:11,league:'eng.1',format:'liga'}],[390,'m',{size:5,league:'bra',format:'mata',bots:1}]]){
const cfgSize=cfg.size;const p=await b.newPage({viewport:{width:w,height:900}});const er=[];p.on('pageerror',e=>er.push(e.message));
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(1500);
if(fs.existsSync('/tmp/wd/leagues.json'))await p.evaluate(w=>{WORLD23=JSON.parse(w);WSTATE23='ok'},fs.readFileSync('/tmp/wd/leagues.json','utf8'));
await p.evaluate(c=>{s100.open();for(const [k,v] of Object.entries(c))s100.o(k,v)},cfg);await p.screenshot({path:'o/l110_set_'+n+'.png',fullPage:true});
await p.evaluate(()=>s100.start());await p.waitForTimeout(400);
// relógio simulado
await p.evaluate(()=>{window.__T=Date.now();const real=Date.now.bind(Date);Date.now=()=>window.__T});
let shot=false;
const r=await p.evaluate(async()=>{const S=s100.st();let g=0,mine=0;while(S.phase==='auction'&&g++<20000){window.__T+=200;s100._t();if(S.place)s100.place(S.place.ks[0]);const L=S.lot;
  if(L&&!L.sold&&L.leader!==0&&!L.out.has(0)&&L.p.r>=78&&L.price<14&&Math.random()<.3){const inp=document.getElementById('bv110');s100.bid(L.price+1+Math.floor(Math.random()*3));mine++}
  if(L&&L.sold){window.__T+=1400;await new Promise(r=>setTimeout(r,1350))}}
 return {phase:S.phase,lots:S.lots.length,mine,parts:S.parts.map(pt=>[pt.name,pt.budget,pt.xi.filter(Boolean).length,pt.xi.filter(x=>x&&x.sobra).length])}});
console.log(n,'leilão',JSON.stringify(r));
await p.screenshot({path:'o/l110_mk_'+n+'.png',fullPage:true});
const m=await p.evaluate(()=>{const S=s100.st();if(S.phase!=='market')return {phase:S.phase};const me=S.parts[0],before=me.xi.map(x=>x&&x.n).join();let bought=0,trade=null;
 const j=S.mkt.findIndex(p=>{const k=me.xi.findIndex((x,i)=>x);return true});for(let j=0;j<S.mkt.length&&!bought;j++){s100.buy(j);const b=document.querySelector('.mkq110 .swo110 button');if(b){b.click();bought=1}else s100.buy(-1)}
 /* proposta: melhor jogador seu por um pior do rival, deve aceitar */
 const ki=me.xi.map((x,k)=>[x.r,k]).sort((a,b)=>b[0]-a[0])[0][1];let done=false;for(let oi=1;oi<S.parts.length&&!done;oi++){const op=S.parts[oi];op.xi.forEach((x,k)=>{if(done||!x)return;s100.tp(0,ki);s100.tp(oi,k);s100.prop();if(/aceitou/.test(S.tr.msg)){done=true;trade=S.tr.msg}else{S.tr={m:null,o:null,cash:0,msg:''}}})}
 const sizes=S.parts.map(pt=>pt.xi.filter(Boolean).length),bud=S.parts.map(pt=>pt.budget);s100.mdone();return {phase:S.phase,bought,trade,sizes,bud,deals:S.deals.length,after:S.parts.map(pt=>pt.xi.filter(Boolean).length)}});
console.log(n,'mercado',JSON.stringify(m));
await p.screenshot({path:'o/l110_ln_'+n+'.png',fullPage:true});
await p.evaluate(()=>s100.cup());
const c=await p.evaluate(async()=>{const S=s100.st();let g=0;while(S.phase==='cup'&&g++<20000){if(S.live&&S.live.pre){s100.kick()}else if(S.live&&S.live.ht){s100.go2()}else if(S.live&&!S.live.done){s100._lv()}else if(S.live&&S.live.done){s100.next()}else await new Promise(r=>setTimeout(r,800))}
 return {phase:S.phase,champ:S.parts[S.champ]?.name,rounds:S.rounds.length,table:document.querySelectorAll('.dn110 tr').length}});
console.log(n,'campeonato',JSON.stringify(c),er);assert.equal(c.phase,'done');assert.ok(m.after.every(x=>x===cfgSize));assert.deepEqual(er,[]);
await p.screenshot({path:'o/l110_end_'+n+'.png',fullPage:true});await p.close()}
console.log('OK 1.1 leilão');await b.close()})();
