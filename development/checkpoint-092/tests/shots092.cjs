const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',headless:true,args:['--no-sandbox']});
for(const [w,n] of [[1920,'x'],[1366,'d'],[390,'m']]){const p=await b.newPage({viewport:{width:w,height:900}});const er=[];p.on('pageerror',e=>er.push(e.message));await p.goto('file://'+process.argv[2]);await p.waitForTimeout(1500);await p.screenshot({path:'o/t'+n+'.png'});
if(n==='m'){await p.click('.mb92');await p.waitForTimeout(200);await p.screenshot({path:'o/tmo.png'});await p.click('.nv92 button:nth-child(2)');await p.waitForTimeout(300);await p.screenshot({path:'o/tm2.png'})}
console.log(n,er)}
await b.close()})();
