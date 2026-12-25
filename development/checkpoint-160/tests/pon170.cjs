// 1.7: Placar online de ponta a ponta com o servidor de salas rodando localmente (o WebSocket do navegador é ligado à classe Sala).
// Duas pessoas: criar sala, entrar pelo código, dono configura, começa, os dois montam o XI com os MESMOS sorteios, simulam e a sala fecha a classificação.
const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('fs');
(async()=>{
const src=fs.readFileSync(__dirname+'/../../../hosting/salas/worker.js','utf8').replace('import { DurableObject } from "cloudflare:workers";','class DurableObject{constructor(c,e){this.ctx=c;this.env=e}}');
fs.writeFileSync('/tmp/w_pon.mjs',src);const {Sala}=await import('/tmp/w_pon.mjs');
const store=new Map(),ctx={storage:{get:async k=>store.get(k),put:async(k,v)=>store.set(k,v),setAlarm:async()=>{},deleteAll:async()=>store.clear()},blockConcurrencyWhile:f=>f()};
const D=new Sala(ctx,{});await D.ready;await D.criar('placar','QWERTY');
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
async function mk(name){const c=await b.newContext({viewport:{width:1366,height:900}});
 await c.route(/tadesacas-salas.*\/salas$/,r=>r.fulfill({status:200,contentType:'application/json',headers:{'Access-Control-Allow-Origin':'*'},body:JSON.stringify({code:'QWERTY'})}));
 await c.route(/tadesacas-salas.*\/saude$/,r=>r.fulfill({status:200,contentType:'application/json',headers:{'Access-Control-Allow-Origin':'*'},body:JSON.stringify({ok:true,jogos:['leilao','rastro','placar']})}));
 await c.routeWebSocket(/tadesacas-salas/,ws=>{const u=new URL(ws.url()),pid=u.searchParams.get('pid'),nome=u.searchParams.get('nome');const S=D.S;let me=S.people.find(p=>p.pid===pid);if(!me){me={pid,nome};S.people.push(me);if(!S.host)S.host=pid}me.on=true;
  const sock={send:s=>{try{ws.send(s)}catch(e){}},close(){}};D.socks.set(sock,pid);ws.onMessage(m=>D.onMsg(pid,JSON.parse(m)));ws.onClose(()=>{D.socks.delete(sock);me.on=false;D.push()});D.push()});
 const p=await c.newPage();const er=[];p.on('pageerror',e=>er.push(e.message));await p.addInitScript(n=>{localStorage.setItem('sacas.nome',n)},name);await p.goto('file://'+process.argv[2]);await p.waitForTimeout(1500);return {p,er}}
const A=await mk('Paulo'),B=await mk('Amigo');
await A.p.evaluate(()=>{s89.open()});await A.p.waitForTimeout(500);const card=await A.p.evaluate(()=>!!document.querySelector('.on170'));
await A.p.evaluate(()=>p170.open());await A.p.screenshot({path:'/tmp/shot/pon_entry.png'});
await A.p.evaluate(()=>p170.create());await A.p.waitForTimeout(400);
await B.p.evaluate(()=>p170.join('qwerty'));await B.p.waitForTimeout(400);
await B.p.evaluate(()=>p170.cfg('ck','copa'));await A.p.waitForTimeout(200);assert.equal(D.S.cfg.ck,'bra','convidado não configura');
await A.p.evaluate(()=>{p170.cfg('ck','copa');p170.cfg('diff','facil')});await A.p.waitForTimeout(300);
await A.p.screenshot({path:'/tmp/shot/pon_lobby.png',fullPage:true});
await A.p.evaluate(()=>p170.start());await A.p.waitForTimeout(600);
const where=await Promise.all([A,B].map(x=>x.p.evaluate(()=>[page,document.querySelector('.sth090 small')?.textContent])));
const draft=async x=>x.p.evaluate(()=>{s89.start();const S=s89.cur();const rolls=[];let k=0;while(k++<80){if(document.querySelector('.go089')&&document.querySelectorAll('.sl089.on').length===11)break;if(document.querySelector('.roll089')){s89.roll();rolls.push(S.roll&&(S.roll.t||S.roll.y||JSON.stringify(S.roll).slice(0,40)));continue}const bt=[...document.querySelectorAll('.pl089:not(:disabled)')];if(!bt.length){s89.roll('team');continue}bt.sort((a,c)=>(+c.querySelector('strong').textContent)-(+a.querySelector('strong').textContent))[0].click();const can=document.querySelector('.sl089.can');if(can)can.click()}
 s89.speed('instant');s89.sim();return {rolls:rolls.slice(0,3),seed:S.daily,on:S.on,card:document.querySelector('.cd089 small')?.textContent,back:!!document.querySelector('[onclick="p170.open()"]')}});
const ra=await draft(A);await A.p.waitForTimeout(300);assert.equal(D.S.phase,'play','espera o outro');
await A.p.evaluate(()=>p170.open());await A.p.waitForTimeout(200);await A.p.screenshot({path:'/tmp/shot/pon_wait.png',fullPage:true});
const rb=await draft(B);await B.p.waitForTimeout(500);
await A.p.waitForTimeout(300);const fin=await A.p.evaluate(()=>[document.querySelector('.wn170 b')?.textContent,document.querySelectorAll('.rk170>div').length]);
await A.p.screenshot({path:'/tmp/shot/pon_done.png',fullPage:true});
console.log(JSON.stringify({card,where,ra,rb,phase:D.S.phase,res:D.S.people.map(p=>[p.nome,p.res&&p.res.w+'-'+p.res.l]),fin,daily:await A.p.evaluate(()=>Object.keys(JSON.parse(localStorage.getItem('sacas.placar090')||'{}').daily||{}))}));
assert.ok(card);assert.ok(where.every(w=>w[0]==='s89'&&/SALA ONLINE/.test(w[1])),'os dois vão para a montagem');
assert.equal(ra.seed,rb.seed);assert.deepEqual(ra.rolls.slice(0,1),rb.rolls.slice(0,1),'mesmo primeiro sorteio');assert.ok(ra.back);
assert.equal(D.S.phase,'done');assert.equal(fin[1],2);assert.ok(fin[0]);
assert.ok(!(await A.p.evaluate(()=>Object.keys(JSON.parse(localStorage.getItem('sacas.placar090')||'{}').daily||{}).some(k=>k.startsWith('sala')))),'sala não entra no desafio do dia');
assert.deepEqual([...A.er,...B.er],[]);console.log('OK placar online');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
