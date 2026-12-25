// 0.94: o rascunho nunca trava — 12 campanhas por competição, gastando todos os re-sorteios e escolhendo jogadores ao acaso.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',headless:true,args:['--no-sandbox']});const p=await b.newPage();const er=[];p.on('pageerror',e=>er.push(e.message));
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(1500);
const r=await p.evaluate(()=>{s89.open();const out={};for(const ck of ['copa48','copa','ucl','lib','mun','bra','eng','esp','ger','arg']){let ok=0,stuck=0,free=0;for(let t=0;t<12;t++){s89.setup(ck);s89.so('diff','dificil');s89.start();let k=0;
 while(k++<200){if(document.querySelectorAll('.sl089.on').length===11)break;if(document.querySelector('.roll089')){if(/grátis/.test(document.querySelector('.roll089').textContent))free++;document.querySelector('.roll089').click();continue}
  const rb=[...document.querySelectorAll('.rb089 button:not(:disabled)')];if(rb.length&&Math.random()<.5){rb[0].click();continue}
  const bt=[...document.querySelectorAll('.pl089:not(:disabled)')];if(!bt.length){stuck++;break}bt[Math.floor(Math.random()*bt.length)].click();const can=[...document.querySelectorAll('.sl089.can')];if(can.length)can[Math.floor(Math.random()*can.length)].click()}
 if(document.querySelectorAll('.sl089.on').length===11)ok++}out[ck]={ok,stuck,free}}return out});
console.log(JSON.stringify(r));for(const v of Object.values(r)){assert.equal(v.stuck,0);assert.equal(v.ok,12)}assert.deepEqual(er,[]);console.log('OK: nenhum rascunho travou');await b.close()})();
