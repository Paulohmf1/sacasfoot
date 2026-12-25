const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',headless:true,args:['--no-sandbox']});const p=await b.newPage({viewport:{width:1366,height:900}});const er=[];p.on('pageerror',e=>er.push(e.message));p.on('dialog',d=>d.accept());
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(1500);
await p.evaluate(()=>esOpen('cs'));await p.click('text=Novo jogo');await p.waitForTimeout(800);await p.evaluate(i=>esChoose(i),+process.argv[3]||9);await p.waitForTimeout(800);
try{await p.click('text=Pular tutorial',{timeout:2000})}catch(e){}
for(const t of ['Calendário']){try{await p.click('button:has-text("'+t+'")',{timeout:2000});await p.waitForTimeout(500);await p.screenshot({path:'o/cs_'+t+'.png',fullPage:true})}catch(e){console.log('x',t,e.message.slice(0,80))}}
console.log(await p.evaluate(()=>JSON.stringify({keys:Object.keys(es).slice(0,80),circ:typeof CIRC28!=='undefined'?CIRC28.map(c=>c.name||c[0]).slice(0,30):null})));
console.log(er);await b.close()})();
