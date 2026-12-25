const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',headless:true,args:['--no-sandbox']});
for(const [w,n] of [[1366,'d'],[390,'m']]){const p=await b.newPage({viewport:{width:w,height:900}});let e=[];p.on('pageerror',x=>e.push(x.message));
await p.goto('file://'+process.argv[2],{waitUntil:'load'});await p.waitForTimeout(1200);
await p.evaluate(()=>{localStorage.removeItem('sacas.placar090');s89.open()});await p.waitForTimeout(200);await p.screenshot({path:'o/pp'+n+'0.png',fullPage:true});
const comps=await p.evaluate(()=>[...document.querySelectorAll('.fg090 .fgt091 b')].map(x=>x.textContent));
const out=[];for(const ck of (n==="d"?["copa","copa48","bra","ucl","lib"]:["copa48"])){
 const r=await p.evaluate(ck=>{s89.setup(ck);s89.so('diff','facil');s89.start();let k=0;while(k++<60){if(document.querySelector('.go089')&&document.querySelectorAll('.sl089.on').length===11)break;if(document.querySelector('.roll089')){s89.roll();continue}const bt=[...document.querySelectorAll('.pl089:not(:disabled)')];if(!bt.length){s89.roll('team');continue}bt.sort((a,c)=>(+c.querySelector('strong').textContent)-(+a.querySelector('strong').textContent))[0].click();const can=document.querySelector('.sl089.can');if(can)can.click()}
  s89.speed('instant');s89.sim();return {ck,k,card:document.querySelector('.cd089 small')?.textContent,rec:document.querySelector('.cd089 h2')?.textContent,n:document.querySelectorAll('.mt089').length+document.querySelectorAll('.lgr090 span').length}},ck);out.push(r);
 if(ck==='bra'||ck==='copa'||ck==='copa48')await p.screenshot({path:'o/pp'+n+ck+'.png',fullPage:true})}
await p.evaluate(()=>s89.lobby());await p.screenshot({path:'o/pp'+n+'1.png'});
console.log(n,JSON.stringify(comps),JSON.stringify(out),e)}
await b.close()})();
