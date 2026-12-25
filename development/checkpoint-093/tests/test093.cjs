// 0.93: campanha do Placar Perfeito não sobrevive ao recarregar; álbum sim; desafio do dia conta a tentativa.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',headless:true,args:['--no-sandbox']});const p=await b.newPage();const er=[];p.on('pageerror',e=>er.push(e.message));
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(1500);
// save antigo (0.90-0.92) com campanha gravada
await p.evaluate(()=>{localStorage.setItem('sacas.placar090',JSON.stringify({v:1,album:{copa:{best:5,played:2}},daily:{},run:{ck:'copa',phase:'draft',xi:Array(11).fill(null)}}))});
await p.reload();await p.waitForTimeout(1500);
let r=await p.evaluate(()=>{s89.open();return {cont:!!document.querySelector('.cont090'),best:JSON.parse(localStorage.getItem('sacas.placar090')).album.copa.best}});
assert.equal(r.cont,false);assert.equal(r.best,5);
await p.evaluate(()=>{s89.setup('ucl');s89.start();s89.roll()});
r=await p.evaluate(()=>{s89.lobby();return {cont:!!document.querySelector('.cont090'),stored:JSON.parse(localStorage.getItem('sacas.placar090')).run}});
assert.equal(r.cont,true);assert.equal(r.stored,null);
await p.evaluate(()=>s89.daily());await p.evaluate(()=>s89.start());
await p.reload();await p.waitForTimeout(1500);
r=await p.evaluate(()=>{s89.open();return {cont:!!document.querySelector('.cont090'),day:document.querySelector('.dd090')?.textContent,btn:!!document.querySelector('.day090 button')}});
assert.equal(r.cont,false);assert.equal(r.day,'Não concluído');assert.equal(r.btn,false);
assert.deepEqual(er,[]);console.log('OK 0.93: recarregar zera a campanha; álbum preservado; desafio do dia conta a tentativa');await b.close()})();
