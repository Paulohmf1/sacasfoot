// 1.0: percorre as abas do CS (desktop e celular) procurando erros e estouro horizontal.
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',headless:true,args:['--no-sandbox']});
for(const [w,n] of [[1366,'d'],[390,'m']]){const p=await b.newPage({viewport:{width:w,height:900}});const er=[];p.on('pageerror',e=>er.push(e.message.slice(0,140)));p.on('dialog',d=>d.accept());
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(1500);
await p.evaluate(()=>{esOpen('cs')});await p.click('text=Novo jogo');await p.waitForTimeout(600);await p.evaluate(()=>{esChoose(4);es.tutDone57=true;try{document.querySelectorAll('[class*=tut]').forEach(e=>e.remove())}catch(e){}});await p.waitForTimeout(500);
const tabs=await p.evaluate(()=>[...document.querySelectorAll('.t35n button')].map(b=>b.textContent.trim()));
for(const t of tabs){await p.evaluate(t=>{const b=[...document.querySelectorAll('.t35n button')].find(x=>x.textContent.trim()===t);b&&b.click()},t);await p.waitForTimeout(500);
 const o=await p.evaluate(()=>{const W=document.documentElement.clientWidth;const bad=[...document.querySelectorAll('#view *')].filter(e=>{const r=e.getBoundingClientRect();return r.width>0&&r.right>W+2&&getComputedStyle(e).position!=='fixed'&&!e.closest('[style*=overflow],.scroll072,canvas')}).slice(0,4).map(e=>e.tagName+'.'+String(e.className).slice(0,30)+'@'+Math.round(e.getBoundingClientRect().right));return {h:document.body.scrollHeight,bad}});
 console.log(n,t.padEnd(14),'h='+o.h,o.bad.length?'OVER '+o.bad.join(','):'');await p.screenshot({path:'o/csa_'+n+'_'+t.replace(/\W+/g,'')+'.png',fullPage:true})}
console.log(n,'ERRS',er)}
await b.close()})();
