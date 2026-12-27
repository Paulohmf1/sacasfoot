const {chromium}=require('playwright');(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const p=await b.newPage({viewport:{width:1366,height:900}});const er=[];p.on('pageerror',e=>er.push(e.message));
// file:// manda Origin null; o servidor aceita
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(2000);await p.evaluate(()=>{localStorage.removeItem('sacas.placar090');s89.open()});await p.waitForTimeout(2500);
console.log(await p.evaluate(()=>document.getElementById('rk220')?.innerText));await p.screenshot({path:'/tmp/rk.png'});console.log(er);await b.close()})();
