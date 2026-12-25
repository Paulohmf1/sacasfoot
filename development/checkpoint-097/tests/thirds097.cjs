const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',headless:true,args:['--no-sandbox']});const p=await b.newPage({viewport:{width:1366,height:900}});const er=[];p.on('pageerror',e=>er.push(e.message));
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(1500);
await p.evaluate(()=>{s89.open();s89.setup('copa48');s89.start();s89.roll()});await p.screenshot({path:'o/pp97a.png'});
await p.evaluate(()=>{let k=0;while(k++<60){if(document.querySelectorAll('.sl089.on').length===11)break;if(document.querySelector('.roll089')){s89.roll();continue}const bt=[...document.querySelectorAll('.pl089:not(:disabled)')];bt[0].click();const c=document.querySelector('.sl089.can');if(c)c.click()}s89.speed('instant');s89.sim()});
const th=await p.evaluate(()=>!!document.querySelector('.th097'));console.log('thirds',th,er);
const el=await p.$('.th097');if(el){await el.scrollIntoViewIfNeeded();await p.screenshot({path:'o/pp97b.png'})}
await b.close()})();
