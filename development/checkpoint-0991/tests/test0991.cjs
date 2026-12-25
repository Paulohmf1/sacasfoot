// 0.99.1: leilão como minigame próprio, por liga (elenco atual), e Placar sem leilão.
const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('fs');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',headless:true,args:['--no-sandbox']});
for(const [w,n] of [[1366,'d'],[390,'m']]){const p=await b.newPage({viewport:{width:w,height:900}});const er=[];p.on('pageerror',e=>er.push(e.message));
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(1500);
if(fs.existsSync('/tmp/wd/leagues.json'))await p.evaluate(w=>{WORLD23=JSON.parse(w);WSTATE23='ok'},fs.readFileSync('/tmp/wd/leagues.json','utf8'));
const home=await p.evaluate(()=>{go('home');return {lei:!!view.querySelector('.lei100'),rec:!!view.querySelector('.rec100')}});await p.screenshot({path:'o/h0991'+n+'.png',fullPage:true});
const pp=await p.evaluate(()=>{s89.open();return !!view.querySelector('.au090')});
for(const lg of (n==='d'?['bra','eng.1','esp.1']:['bra'])){
 await p.evaluate(lg=>{s100.open();s100.o('league',lg)},lg);if(lg==='bra')await p.screenshot({path:'o/le_set'+n+'.png',fullPage:true});
 await p.evaluate(()=>s100.start());await p.waitForTimeout(300);if(lg==='bra')await p.screenshot({path:'o/le_bid'+n+'.png',fullPage:true});
 const r=await p.evaluate(lg=>{let g=0;const teams=new Set();while(g++<2000){if(!document.querySelector('.lt099'))break;teams.add(document.querySelector('.lt099>small').textContent);const bt=[...document.querySelectorAll('.bt099 button:not(:disabled)')];const up=bt.find(x=>/\+R\$ 1$/.test(x.textContent.trim()));const r=+(document.querySelector('.lp099 strong')?.textContent||0);if(up&&r>=74&&Math.random()<.7)up.click();else document.querySelector('.ps099').click()}
  return {g,pos:document.querySelector('.au099 h2')?.textContent,parts:[...document.querySelectorAll('.ap099p>div')].map(d=>d.textContent),teams:[...teams].slice(0,6)}},lg);
 console.log(n,lg,JSON.stringify(r));assert.ok(r.pos);assert.ok(r.parts.every(x=>/11\/11/.test(x)))}
console.log(n,JSON.stringify(home),'leilão no placar:',pp,er);assert.ok(home.lei&&home.rec);assert.equal(pp,false);assert.deepEqual(er,[]);await p.screenshot({path:'o/le_end'+n+'.png',fullPage:true})}
console.log('OK 0.99.1');await b.close()})();
