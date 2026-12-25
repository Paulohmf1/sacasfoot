// 0.99: leilão completo — você dá lances, todos completam 11, ninguém estoura o orçamento, liga final.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',headless:true,args:['--no-sandbox']});
for(const [w,n] of [[1366,'d'],[390,'m']]){const p=await b.newPage({viewport:{width:w,height:900}});const er=[];p.on('pageerror',e=>er.push(e.message));
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(1500);
await p.evaluate(()=>{s89.open();s89.auc()});await p.screenshot({path:'o/au_set'+n+'.png',fullPage:true});
await p.evaluate(()=>{s89.ao('ck','bra');s89.aStart()});await p.screenshot({path:'o/au_bid'+n+'.png',fullPage:true});
const r=await p.evaluate(()=>{let g=0,bids=0;while(g++<2000){if(!document.querySelector('.lt099'))break;const bt=[...document.querySelectorAll('.bt099 button:not(:disabled)')];const up=bt.find(x=>/\+R\$ 1$/.test(x.textContent.trim()));const r=+(document.querySelector('.lp099 strong')?.textContent||0);if(up&&r>=76&&Math.random()<.7){up.click();bids++}else document.querySelector('.ps099').click()}
 const pos=document.querySelector('.au099 h2')?.textContent;const parts=[...document.querySelectorAll('.ap099p>div')].map(d=>d.textContent);return {g,bids,pos,parts,table:document.querySelectorAll('.au099 tr').length}});
console.log(n,JSON.stringify(r),er);assert.ok(r.pos);assert.ok(r.parts.every(x=>/11\/11/.test(x)));assert.ok(r.parts.every(x=>!/R\$ -/.test(x)));assert.deepEqual(er,[]);
await p.screenshot({path:'o/au_end'+n+'.png',fullPage:true})}
console.log('OK 0.99');await b.close()})();
