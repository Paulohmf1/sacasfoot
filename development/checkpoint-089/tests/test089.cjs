const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',headless:true,args:['--no-sandbox']});
for(const [w,n] of [[1366,'d'],[390,'m']]){const p=await b.newPage({viewport:{width:w,height:900}});let e=[];p.on('pageerror',x=>e.push(x.message));
await p.goto('file://'+process.argv[2],{waitUntil:'load'});await p.waitForTimeout(1200);
const home=await p.evaluate(()=>!!document.querySelector('.card089'));
await p.evaluate(()=>{localStorage.removeItem('sacas.sonhos089');s89.open();s89.roll()});await p.waitForTimeout(200);await p.screenshot({path:'o/s89'+n+'1.png'});
const r=await p.evaluate(()=>{let k=0,log=[];while(document.querySelector('.roll089')||document.querySelector('.pl089')){if(k++>40)break;if(document.querySelector('.roll089')){s89.roll();continue}
 const btns=[...document.querySelectorAll('.pl089:not(:disabled)')];if(!btns.length){s89.roll('team');continue}btns.sort((a,b)=>(+b.querySelector('strong').textContent)-(+a.querySelector('strong').textContent))[0].click();const can=document.querySelector('.sl089.can');if(can)can.click()}
 return {k,full:document.querySelectorAll('.sl089.on').length,box:document.querySelector('.bxh089 b')?.textContent}});
await p.screenshot({path:'o/s89'+n+'2.png',fullPage:true});
await p.evaluate(()=>{s89.speed('instant');s89.sim()});await p.waitForTimeout(500);
const o=await p.evaluate(()=>({card:!!document.querySelector('.cd089'),title:document.querySelector('.cd089 small')?.textContent,rec:document.querySelector('.cd089 h2')?.textContent,n:document.querySelectorAll('.mt089').length}));
await p.screenshot({path:'o/s89'+n+'3.png',fullPage:true});console.log(n,home,JSON.stringify(r),JSON.stringify(o),e)}
await b.close()})();
