// Leilão online com o servidor de salas rodando localmente: reposicionar no leilão, tática enviada ao servidor,
// rodada ao vivo (quadro, intervalo, pênaltis no mata-mata) e eliminado assistindo aos outros jogos.
const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('fs');
(async()=>{
const src=fs.readFileSync(__dirname+'/../../../hosting/salas/worker.js','utf8').replace('import { DurableObject } from "cloudflare:workers";','class DurableObject{constructor(c,e){this.ctx=c;this.env=e}}');
fs.writeFileSync('/tmp/w_leion.mjs',src);const {Sala}=await import('/tmp/w_leion.mjs');
const store=new Map(),ctx={storage:{get:async k=>store.get(k),put:async(k,v)=>store.set(k,v),setAlarm:async()=>{},deleteAll:async()=>store.clear()},blockConcurrencyWhile:f=>f()};
const D=new Sala(ctx,{});await D.ready;await D.criar('leilao','LEILAO');
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
async function mk(name){const c=await b.newContext({viewport:{width:1366,height:900}});
 await c.route(/tadesacas-salas.*\/salas$/,r=>r.fulfill({status:200,contentType:'application/json',headers:{'Access-Control-Allow-Origin':'*'},body:JSON.stringify({code:'LEILAO'})}));
 await c.route(/tadesacas-salas.*\/info$/,r=>r.fulfill({status:200,contentType:'application/json',headers:{'Access-Control-Allow-Origin':'*'},body:JSON.stringify({exists:true,jogo:'leilao',phase:D.S.phase})}));
 await c.routeWebSocket(/tadesacas-salas/,ws=>{const u=new URL(ws.url()),pid=u.searchParams.get('pid'),nome=u.searchParams.get('nome');const S=D.S;let me=S.people.find(p=>p.pid===pid);if(!me){me={pid,nome};S.people.push(me);if(!S.host)S.host=pid}me.on=true;
  const sock={send:s=>{try{ws.send(s)}catch(e){}},close(){}};D.socks.set(sock,pid);ws.onMessage(m=>{try{D.onMsg(pid,JSON.parse(m))}catch(e){console.log('srv',e.message)}});ws.onClose(()=>{D.socks.delete(sock);me.on=false});D.push()});
 const p=await c.newPage();const er=[];p.on('pageerror',e=>er.push(e.message));await p.addInitScript(n=>{localStorage.setItem('sacas.nome',n)},name);await p.goto('file://'+process.argv[2]);await p.waitForTimeout(1500);return {p,er}}
const A=await mk('Paulo'),B=await mk('Amigo');
await A.p.evaluate(()=>{s100.open();s100.create()});await A.p.waitForTimeout(800);
await B.p.evaluate(()=>{s100.open();s100.join('LEILAO')});await B.p.waitForTimeout(600);
await A.p.evaluate(()=>{s100.ocfg('size',11);s100.ocfg('format','ambos');s100.ocfg('bots',4)});await A.p.waitForTimeout(200);
await A.p.evaluate(()=>s100.oform('4-3-3|Defensivo'));await A.p.waitForTimeout(200);
await A.p.evaluate(()=>s100.ostart());await A.p.waitForTimeout(1500);
assert.equal(D.S.phase,'auction','leilão começou');clearInterval(D.timer);
// reposicionar durante o leilão: dá 2 jogadores ao Paulo e troca de vaga
const pi=D.S.parts.findIndex(p=>p.pid&&p.name==='Paulo');const me=D.S.parts[pi];const cand=D.S.lots.filter(p=>p.g!=='G').slice(0,2);
cand.forEach((p,i)=>{const k=D.open(me,p)[0];if(k!=null)me.xi[k]={...p,paid:1}});D.push();await A.p.waitForTimeout(400);
const ks=me.xi.map((x,k)=>x?k:-1).filter(k=>k>=0);
await A.p.click(`.lp110.mov .sl110[data-k="${ks[0]}"]`);await A.p.waitForTimeout(150);
const emptyK=me.xi.findIndex((x,k)=>!x&&k>0);await A.p.click(`.lp110.mov .sl110[data-k="${emptyK}"]`);await A.p.waitForTimeout(400);
const moved=!!me.xi[emptyK];
D.endAuction();const resOn=D.S.mkt.filter(x=>x.res).length;D.closeMarket&&D.S.phase==='market'&&D.closeMarket();await A.p.waitForTimeout(400);
await A.p.evaluate(()=>{s100.ta('lat');s100.tm('alta')});await A.p.waitForTimeout(300);const tacOk=me.tac&&me.tac.a==='lat'&&me.tac.m==='alta';
D.startCup();clearTimeout();await A.p.waitForTimeout(200);
// joga as rodadas na mão, rápido
let sawPre=false,sawBoard=false,sawHT=false,sawPK=false,sawSpec=false;
for(let r=0;r<30&&D.S.phase==='cup';r++){D.round();clearInterval(D.timer);if(D.S.phase!=='cup')break;
 for(let t=0;t<400;t++){const R=D.S.rounds[D.S.ri];if(!R||!R.live||R.done)break;if(R.live.pre){if(!sawPre&&R.games.some(g=>g.includes(pi))){await A.p.waitForTimeout(120);sawPre=await A.p.evaluate(()=>/a bola rola em/.test(document.querySelector('.pv110')?.textContent||''))}R.live.preEnd=0}if(R.live.ht){R.live.htEnd=0}D.liveTick();
  if(t%15===0){await A.p.waitForTimeout(30);const v=await A.p.evaluate(()=>({b:!!document.querySelector('.qd110 .qb110'),ht:/intervalo/.test(document.getElementById('lvm110')?.textContent||''),pk:!!document.querySelector('.pk110'),spec:!!document.querySelector('.wt110')}));
   if(v.b)sawBoard=true;if(v.pk)sawPK=true;if(v.spec)sawSpec=true}
  if(R.live.ht&&!sawHT){await A.p.waitForTimeout(60);sawHT=await A.p.evaluate(()=>/intervalo/.test(document.getElementById('lvm110')?.textContent||''));if(sawHT)await A.p.screenshot({path:'/tmp/shot/leion_ht.png',fullPage:true})}
  if(R.live.games.some(g=>g.pk)&&!sawPK){await A.p.waitForTimeout(80);if(await A.p.evaluate(()=>!!document.querySelector('.pk110'))){sawPK=true;await A.p.screenshot({path:'/tmp/shot/leion_pk.png',fullPage:true})}}}
}
await A.p.waitForTimeout(500);await A.p.screenshot({path:'/tmp/shot/leion_end.png',fullPage:true});
const awOn=await A.p.evaluate(()=>({a:document.querySelector('.aw2110')?.innerText||'',as:!!document.querySelector('.as110')}));if(D.S.phase==='done')assert.ok(/CRAQUE/.test(awOn.a),'prêmios online');
const histOn=await A.p.evaluate(()=>{const H=JSON.parse(localStorage.getItem('sacas.leilao100.hist')||'[]');return H.filter(h=>h.on).length});
const pk=D.S.rounds.some(r=>r.ko&&r.res&&r.res.some(x=>x[2]));
console.log(JSON.stringify({histOn,sawPre,resOn,moved,tacOk,sawBoard,sawHT,sawPK,pkHappened:pk,sawSpec,phase:D.S.phase,er:[...A.er,...B.er]}));
assert.ok(sawPre,"leitura do rival online");if(D.S.phase==='done')assert.equal(histOn,1,"histórico online");assert.ok(resOn>0,'reservas no mercado online');assert.ok(moved,'reposicionou no leilão');assert.ok(tacOk,'tática chegou ao servidor');assert.ok(sawBoard,'quadro ao vivo');assert.ok(sawHT,'intervalo');if(pk)assert.ok(sawPK,'pênaltis na tela');assert.equal(D.S.phase,'done');assert.deepEqual([...A.er,...B.er],[]);
console.log('OK leilão online ao vivo');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
