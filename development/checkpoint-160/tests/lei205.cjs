// 2.0.5 Leilão: formação/variante só na sala; posições múltiplas e escolha da vaga; mercado por vaga com reservas; tática no jogo;
// pênaltis ao vivo só no mata-mata; eliminado assiste aos outros jogos.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const p=await b.newPage({viewport:{width:1366,height:900}});const er=[];p.on('pageerror',e=>er.push(e.message));
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(1500);const shot=n=>p.screenshot({path:'/tmp/shot/l202_'+n+'.png',fullPage:true});
await p.evaluate(()=>{s100.open();s100.o('size',11);s100.o('format','mata');s100.o('bots',3);s100.of('4-4-2');s100.o('style','Ofensivo')});await p.waitForTimeout(200);
const setup=await p.evaluate(()=>({variante:!!document.querySelector('.fp110 .lp110'),slots:[...document.querySelectorAll('.fp110 .sl110 small')].map(x=>x.textContent).join(',')}));await shot('setup');
await p.evaluate(()=>s100.start());await p.waitForTimeout(800);
const au=await p.evaluate(()=>({formRow:!!document.querySelector('.mine110 .fm110'),fixed:document.querySelector('.fx110')?.textContent,slots:s100.st().parts[0].xi.length}));
// joga o leilão: dá lance em tudo que serve e escolhe a vaga quando pedir
let placed=0,asked=0;
for(let k=0;k<4000;k++){const r=await p.evaluate(()=>{const S=s100.st();if(S.phase!=='auction')return 'fim';if(S.place){const k=S.place.ks[S.place.ks.length-1];const n=S.place.ks.length;s100.place(k);return 'place'+n}
 const L=S.lot;if(!L)return 'x';if(!L.sold&&L.leader!==0&&!L.out.has(0)){const me=S.parts[0];const mx=Math.max(0,me.budget-Math.max(0,me.xi.filter(x=>!x).length-1));if(mx>L.price&&document.querySelector('.bf110'))s100.bid(Math.min(mx,L.price+3))}L.end=Math.min(L.end,Date.now()+50);s100._t();return 't'});
 if(r==='fim')break;if(r.startsWith('place')){asked++;await p.waitForTimeout(600);if(asked===1)await shot('place')}else await p.waitForTimeout(60)}
const mk=await p.evaluate(()=>{const S=s100.st();return {phase:S.phase,mkt:S.mkt.length,res:S.mkt.filter(x=>x.res).length,me:S.parts[0].xi.map((x,k)=>x?x.n:'-')}});
await p.evaluate(()=>{const S=s100.st(),sl=document.querySelectorAll('.nd110 button');s100.ms(S.parts[0].xi.findIndex(x=>x)) });await p.waitForTimeout(200);
const filt=await p.evaluate(()=>({h:document.querySelector('.mkw110 h3')?.textContent,tags:[...document.querySelectorAll('.pn110')].slice(0,4).map(x=>x.textContent)}));await shot('market');
await p.evaluate(()=>s100.mdone());await p.waitForTimeout(200);
const ln=await p.evaluate(()=>({formRow:!!document.querySelector('.ln110g .fm110'),tac:!!document.querySelector('.tq110')}));await shot('lineup');
await p.evaluate(()=>{s100.ta('lat');s100.tm('alta');s100.spd(4);s100.cup()});
let sawHT=false,sawPK=false,spec=false,leaguePk=false;
for(let k=0;k<3000;k++){const r=await p.evaluate(()=>{const S=s100.st();if(S.phase==='done')return 'done';const L=S.live;if(!L)return 'w';if(L.pre){s100.kick();return 'k'}if(L.ht){s100.go2();return 'ht'}if(L.pk)return 'pk';if(L.done){const sp=L.spec;s100.next();return sp?'specdone':'next'}for(let i=0;i<10;i++)s100._lv();return L.spec?'spec':'t'});
 if(r==='done')break;if(r==='ht')sawHT=true;if(r==='pk'){if(!sawPK)await shot('pk');sawPK=true;await p.evaluate(()=>{for(let i=0;i<8;i++)s100._lv()})}if(r==='spec'&&!spec){spec=true;await shot('spec')}await p.waitForTimeout(r==='w'?150:5)}
const fin=await p.evaluate(()=>{const S=s100.st();return {phase:S.phase,rounds:S.rounds.map(r=>r.label+':'+r.res.map(x=>x&&x.join('/')).join(' ')),champ:S.champ}});
await shot('done');
const aw=await p.evaluate(()=>({aw:document.querySelector('.aw2110')?.innerText||'',rows:document.querySelectorAll('.ms110 tbody tr').length}));console.log('awards',JSON.stringify(aw));assert.ok(/CRAQUE DO CAMPEONATO/.test(aw.aw),'prêmios');assert.equal(aw.rows,11);
const hist=await p.evaluate(()=>{const H=JSON.parse(localStorage.getItem('sacas.leilao100.hist')||'[]');return {n:H.length,h:H[0]}});assert.equal(hist.n,1,'histórico gravado');assert.ok(hist.h.res&&hist.h.ovr>0);
await p.evaluate(()=>{localStorage.setItem('sacas.leilao100.hist',JSON.stringify([...JSON.parse(localStorage.getItem('sacas.leilao100.hist')),{d:Date.now()-864e5,on:1,lg:'bra',sz:5,n:4,champ:1,res:'Campeão',pos:1,ovr:81,spent:97,buy:{n:'Fulano',r:80,p:2},star:{n:'Fulano',r:80}}]));page='home';s100.open()});await p.waitForTimeout(300);
const hv=await p.evaluate(()=>document.querySelector('.hi110')?.innerText||'');assert.ok(/Seu histórico/.test(hv)&&/Campeão/.test(hv)&&/Fulano/.test(hv),hv);await shot('hist');
console.log(JSON.stringify({setup,au,asked,mk,filt,ln,sawHT,sawPK,spec,fin,er},null,0).slice(0,3000));
assert.ok(setup.variante);assert.ok(setup.slots.includes('MD')&&setup.slots.includes('ME'));assert.equal(au.formRow,false);assert.equal(ln.formRow,false);assert.ok(ln.tac);
assert.equal(mk.phase,'market');assert.ok(mk.res>0,'reservas no mercado');assert.ok(/Quem joga de/.test(filt.h||''));assert.ok(sawHT);assert.equal(fin.phase,'done');assert.deepEqual(er,[]);
console.log('OK leilão 2.0.5');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
