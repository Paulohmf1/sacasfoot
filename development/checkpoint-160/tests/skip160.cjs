// 1.6: Rastro contra o bot — "Pular tempo" fecha o escudo na hora, mas o bot ainda responde (chuta ou passa) antes.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const p=await b.newPage({viewport:{width:1366,height:900}});const er=[];p.on('pageerror',e=>er.push(e.message));await p.goto('file://'+process.argv[2]);await p.waitForTimeout(1500);
await p.evaluate(()=>{r140.open();r140.solo()});await p.waitForTimeout(300);
const out=[];
for(let k=0;k<12;k++){
 const r=await p.evaluate(async()=>{const V=r140.st();if(V.winner)return {end:1};const btn=!!document.querySelector('.sk140');const t0=Date.now(),step=V.cur.step,pi=V.cur.pi;
  r140.skip();await new Promise(r=>setTimeout(r,900));const c=V.cur;
  const res={btn,ms:Date.now()-t0,done:c.pi!==pi||c.step!==step||c.done,op:c.g.op?(c.g.op.pass?'passou':c.g.op.ok?'acertou':'errou'):(c.pi!==pi||c.step!==step?'novo':'nada'),nx:!!document.querySelector('.nx140'),pts:{...V.pts}};
  if(document.querySelector('.nx140'))r140.next();await new Promise(r=>setTimeout(r,150));return res});
 out.push(r);if(r.end)break}
console.log(JSON.stringify(out));
assert.ok(out[0].btn,'botão de pular');assert.ok(out.filter(x=>!x.end).every(x=>x.done),'escudo fecha ao pular');
assert.ok(out.some(x=>x.op==='acertou'||x.op==='errou'||x.op==='passou'),'bot responde');
await p.screenshot({path:'/tmp/shot/skip160.png'});assert.deepEqual(er,[]);console.log('OK pular tempo');await b.close()})();
