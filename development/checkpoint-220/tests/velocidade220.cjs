const {chromium}=require('playwright');(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
for(const [w,h,tg] of [[1366,900,'d'],[390,844,'m']]){const p=await b.newPage({viewport:{width:w,height:h}});const er=[];p.on('pageerror',e=>er.push(e.message));await p.goto('file://'+process.argv[2]);await p.waitForTimeout(2000);
await p.evaluate(()=>{localStorage.removeItem('sacas.placar090');s89.open();s89.setup('copa48');s89.so('diff','facil');s89.start();let k=0;while(k++<80){if(document.querySelector('.go089')&&document.querySelectorAll('.sl089.on').length===11)break;if(document.querySelector('.roll089')){s89.roll();continue}const bt=[...document.querySelectorAll('.pl089:not(:disabled)')];if(!bt.length){s89.roll('team');continue}bt.sort((a,c)=>(+c.querySelector('strong').textContent)-(+a.querySelector('strong').textContent))[0].click();const can=document.querySelector('.sl089.can,.sl089.cx');if(can)can.click()}s89.sim()});
await p.waitForTimeout(2500);
// clica em "Lento" de verdade pelo mouse
const t0=await p.evaluate(()=>s89.cur().speed);await p.click('.sp220 button:nth-child(1)');await p.waitForTimeout(400);const t1=await p.evaluate(()=>s89.cur().speed);
await p.click('.sp220 button:nth-child(3)');await p.waitForTimeout(300);const t2=await p.evaluate(()=>s89.cur().speed);
await p.screenshot({path:'/tmp/pp6_'+tg+'_sim.png',fullPage:false});
await p.click('.sp220 button:nth-child(4)');await p.waitForTimeout(1500);
await p.screenshot({path:'/tmp/pp6_'+tg+'_done.png',fullPage:true});
console.log(tg,{t0,t1,t2,phase:await p.evaluate(()=>s89.cur().phase),er})}
await b.close()})();
