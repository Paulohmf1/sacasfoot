// Leilão online de ponta a ponta contra o servidor real: duas pessoas, sala, leilão, mercado com troca, escalação, campeonato.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',headless:true,args:['--no-sandbox']});
const mk=async(w,nome)=>{const c=await b.newContext({viewport:{width:w,height:900}});const p=await c.newPage();p.er=[];p.on('pageerror',e=>p.er.push(e.message));await p.goto('file://'+process.argv[2]);await p.waitForTimeout(1500);await p.evaluate(n=>{localStorage.setItem('sacas.nome',n);s100.open();s100.tab('online')},nome);return p};
const A=await mk(1366,'Paulo'),B=await mk(390,'Amigo');await A.screenshot({path:'o/on_entry.png'});
await A.evaluate(()=>s100.create());await A.waitForFunction(()=>s100.st().on?.st?.code,null,{timeout:15000});const code=await A.evaluate(()=>s100.st().on.st.code);console.log('sala',code);
await B.evaluate(c=>s100.join(c),code);await A.waitForFunction(()=>s100.st().on.st.people.length===2,null,{timeout:15000});
await A.evaluate(()=>{s100.ocfg('format','mata')});await A.waitForTimeout(500);await A.evaluate(()=>{s100.ocfg('bots',0)});await A.waitForTimeout(800);
await A.screenshot({path:'o/on_lobby_A.png',fullPage:true});await B.screenshot({path:'o/on_lobby_B.png',fullPage:true});
console.log('lobby B vê',await B.evaluate(()=>s100.st().on.st.people.map(p=>p.nome)+' '+JSON.stringify(s100.st().on.st.cfg)));
await A.evaluate(()=>s100.ostart());await A.waitForFunction(()=>s100.st().phase==='auction',null,{timeout:20000});await B.waitForFunction(()=>s100.st().phase==='auction',null,{timeout:20000});
await A.waitForTimeout(1200);await A.screenshot({path:'o/on_auc_A.png'});await B.screenshot({path:'o/on_auc_B.png',fullPage:true});
/* Paulo dá lance digitando; Amigo cobre; depois os dois passam o resto */
await A.evaluate(()=>{const i=document.getElementById('bv110');if(i){i.value=4;i.form.requestSubmit()}});await A.waitForTimeout(700);
const seen=await B.evaluate(()=>s100.st().lot&&[s100.st().lot.price,s100.st().lot.log.map(x=>x.join(':'))]);console.log('B vê o lance',JSON.stringify(seen));
let g=0;while(g++<120){const ph=await A.evaluate(()=>s100.st().phase);if(ph!=='auction')break;await A.evaluate(()=>{const L=s100.st().lot;if(L&&!L.sold&&!L.out.has(0))s100.pass()});await B.evaluate(()=>{const L=s100.st().lot;if(L&&!L.sold&&!L.out.has(0))s100.pass()});await A.waitForTimeout(600)}
const after=await A.evaluate(()=>({ph:s100.st().phase,t:s100.st().parts.map(p=>[p.name,p.budget,p.xi.filter(Boolean).length])}));console.log('depois do leilão',JSON.stringify(after));
await A.screenshot({path:'o/on_mk_A.png',fullPage:true});
/* troca entre pessoas: Paulo propõe, Amigo aceita */
const prop=await A.evaluate(()=>{const S=s100.st(),me=S.parts[0],op=S.parts[1];for(let k=0;k<me.xi.length;k++){if(me.xi[k]&&op.xi[k]&&me.xi[k].g===op.xi[k].g){S.tr={m:k,o:[1,k],cash:0,msg:''};s100.prop();return k}}return -1});
await B.waitForTimeout(1500);const offers=await B.evaluate(()=>(s100.st().offers||[]).map(o=>o.txt));console.log('proposta recebida',offers);await B.screenshot({path:'o/on_offer_B.png',fullPage:true});
await B.evaluate(()=>{const o=(s100.st().offers||[])[0];if(o)s100.oans(o.id,true)});await A.waitForTimeout(1200);console.log('negócios',await A.evaluate(()=>s100.st().deals.slice(0,2)));
await A.evaluate(()=>s100.mdone());await B.evaluate(()=>s100.mdone());await A.waitForFunction(()=>s100.st().phase==='lineup',null,{timeout:10000});
await A.evaluate(()=>s100.sty('Ofensivo'));await A.evaluate(()=>s100.cup());await B.evaluate(()=>s100.cup());await A.waitForFunction(()=>s100.st().phase==='cup',null,{timeout:10000});
await A.waitForFunction(()=>s100.st().phase==='done',null,{timeout:60000});await A.waitForTimeout(500);await A.screenshot({path:'o/on_done_A.png',fullPage:true});
const fin=await A.evaluate(()=>({champ:s100.st().champ,rounds:s100.st().rounds.map(r=>r.label+' '+r.res.map(x=>x[0]+'-'+x[1]+(x[2]?' ('+x[2].join('-')+')':'')).join(','))}));console.log('fim',JSON.stringify(fin),A.er,B.er);
assert.deepEqual(A.er,[]);assert.deepEqual(B.er,[]);assert.ok(after.t.every(x=>x[2]===5));console.log('OK online');await b.close()})();
