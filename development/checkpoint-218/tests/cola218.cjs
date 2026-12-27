// Rastro sem cola (2.0.18): sair da tela durante um escudo vira erro naquele escudo. Bot local e, com "online", servidor real.
// Uso: node cola218.cjs <app/index.html> [online]
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const F='file://'+process.argv[2];
const mk=async(n)=>{const c=await b.newContext({viewport:{width:1366,height:900}});const p=await c.newPage();p.er=[];p.on('pageerror',e=>p.er.push(e.message));await p.goto(F);await p.waitForTimeout(1500);await p.evaluate(n=>{localStorage.setItem('sacas.nome',n);r140.open()},n);return p};
const A=await mk('Paulo');
assert.ok(await A.evaluate(()=>/Sem cola/.test(document.body.innerText)),'regra visível');
await A.evaluate(()=>r140.solo());await A.waitForTimeout(300);
await A.evaluate(()=>document.dispatchEvent(new Event('visibilitychange')));// visível: nada muda
assert.equal(await A.evaluate(()=>r140.st().cur.g.me),undefined);
await A.evaluate(()=>{Object.defineProperty(document,'hidden',{configurable:true,get:()=>true});document.dispatchEvent(new Event('visibilitychange'));delete document.hidden});
const g=await A.evaluate(()=>r140.st().cur.g.me);assert.equal(g&&g.away,1,'bot: saiu da tela conta como erro');
assert.ok(await A.evaluate(()=>/saiu da tela/.test(document.getElementById('st140').textContent)));
await A.evaluate(()=>r140.skip());await A.waitForTimeout(1200);const c=await A.evaluate(()=>r140.st().cur);assert.ok(!c.g.me||c.step>0||c.done,'segue o jogo');
let on='';
if(process.argv[3]==='online'){await A.evaluate(()=>r140.home());const B=await mk('Amigo');
 await A.evaluate(()=>r140.create());await A.waitForFunction(()=>r140.st()?.st?.code,null,{timeout:15000});const code=await A.evaluate(()=>r140.st().st.code);
 await B.evaluate(c=>r140.join(c),code);await A.waitForFunction(()=>r140.st().st.people.length===2,null,{timeout:15000});
 await A.evaluate(()=>r140.ostart());await B.waitForFunction(()=>r140.st().view?.cur&&!r140.st().view.cur.done,null,{timeout:20000});
 await B.evaluate(()=>r140._away());await A.evaluate(()=>r140.go('zzzz nome errado'));
 await A.waitForFunction(()=>{const h=r140.st().st?.cur?.hist||[];return h.some(x=>Object.values(x.g).some(v=>v.away))},null,{timeout:15000});on=' + online';
 assert.deepEqual(B.er,[]);}
assert.deepEqual(A.er,[]);console.log('OK sem cola'+on);await b.close()})().catch(e=>{console.error(e);process.exit(1)});
