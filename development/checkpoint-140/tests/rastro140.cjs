// 1.4: Rastro contra o bot (regras: anula se os dois acertam, ponto de quem acerta sozinho, próximo clube se ninguém) e telas.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
for(const w of [1366,390]){const p=await b.newPage({viewport:{width:w,height:900}});const er=[];p.on('pageerror',e=>er.push(e.message));await p.goto('file://'+process.argv[2]);await p.waitForTimeout(1500);
const home=await p.evaluate(()=>!!document.querySelector('.ras140'));await p.evaluate(()=>r140.open());await p.screenshot({path:'o/r140_set_'+w+'.png',fullPage:true});
await p.evaluate(()=>r140.solo());await p.waitForTimeout(400);
const r=await p.evaluate(async()=>{const V=r140.st(),DB=r140.db;const log=[];
 // 1) chute errado no primeiro escudo, sem o bot: tempo acaba -> próximo clube
 r140.go('Fulano de Tal');await new Promise(r=>setTimeout(r,200));log.push(['errado',V.cur.g.me.ok]);
 // força a resolução sem esperar 20 s
 r140._op('Ninguém Sabe');await new Promise(r=>setTimeout(r,900));log.push(['passo',V.cur.step,V.cur.done]);
 // 2) acerto sozinho -> ponto
 const nome=DB.players[V.cur.pi][0];r140.go(nome);if(!V.cur.g.op)r140._op('Outro Nome');await new Promise(r=>setTimeout(r,1000));
 return {log,pts:{...V.pts},res:V.cur.res,input:!!document.getElementById('rg140')}});
console.log(w,'casa',home,JSON.stringify(r));await p.screenshot({path:'o/r140_play_'+w+'.png',fullPage:true});
assert.ok(home);assert.equal(r.pts.me,1);assert.deepEqual(er,[]);await p.close()}
console.log('OK rastro');await b.close()})();
