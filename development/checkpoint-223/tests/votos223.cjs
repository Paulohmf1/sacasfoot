// 2.0.23: Relatar › Posição de jogador (busca, posições permitidas, envio) e Placar sem a palavra "genérico". O POST é simulado (não grava voto real).
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
for(const [w,h,tg] of [[1366,900,'d'],[390,844,'m']]){const p=await b.newPage({viewport:{width:w,height:h}});const er=[];p.on('pageerror',e=>er.push(e.message));let sent=null;
await p.route(/\/posicoes$/,r=>{if(r.request().method()==='POST'){sent=JSON.parse(r.request().postData());return r.fulfill({contentType:'application/json',headers:{'access-control-allow-origin':'*'},body:JSON.stringify({ok:true,aprovadas:[],votantes:1})})}return r.continue()});
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(2000);
await p.evaluate(()=>fb100.open());await p.waitForTimeout(200);await p.click('[data-k223]');await p.fill('#pvq223','gullit');await p.waitForTimeout(300);
const L=await p.evaluate(()=>[...document.querySelectorAll('.pvl223 button')].map(x=>x.innerText.replace(/\n/g,' | ')));
await p.click('.pvl223 button');await p.waitForTimeout(1500);
const chips=await p.evaluate(()=>[...document.querySelectorAll('.pvp223 button')].map(x=>x.dataset.s));
await p.screenshot({path:'/tmp/v223_'+tg+'.png'});
await p.click('.pvp223 button[data-s="MEI"]');await p.click('#fbs100');await p.waitForTimeout(500);
const ok=await p.evaluate(()=>document.querySelector('.fbok100')?.innerText||document.querySelector('.fbm100')?.textContent);
// goleiro: só GOL
await p.evaluate(()=>fb100.open('posicao'));await p.fill('#pvq223','barbosa');await p.waitForTimeout(300);await p.click('.pvl223 button');await p.waitForTimeout(1200);
const gk=await p.evaluate(()=>[...document.querySelectorAll('.pvp223 button')].map(x=>x.dataset.s));
await p.evaluate(()=>fb100.close());
// Placar: sem "genérico"
await p.evaluate(()=>{s89.open();s89.setup('copa');s89.start();s89.roll()});await p.waitForTimeout(300);const gen=await p.evaluate(()=>/genérico/i.test(document.body.innerText));
console.log(tg,JSON.stringify({L:L.slice(0,3),chips,sent,ok:(ok||'').slice(0,60),gk,gen,er}));
assert.ok(L.some(x=>/Gullit/.test(x)));assert.ok(chips.includes('MEI')&&!chips.includes('GOL'));assert.deepEqual(sent,{k:'ruud gullit',pos:['MEI']});assert.ok(/Voto registrado/.test(ok));assert.deepEqual(gk,['GOL']);assert.equal(gen,false);assert.deepEqual(er,[])}
console.log('OK votos de posição');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
