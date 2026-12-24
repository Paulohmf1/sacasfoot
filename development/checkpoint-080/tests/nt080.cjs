const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',headless:true,args:['--no-sandbox']});
const p=await b.newPage({viewport:{width:1366,height:900}});let e=[];p.on('pageerror',x=>e.push(x.message));p.on('dialog',d=>d.accept());
await p.goto('file://'+process.argv[2],{waitUntil:'load'});await p.waitForTimeout(1500);
await p.evaluate(()=>{page='fm';coachDraft059={name:'T',photo:'',pre:false,guide:false};fmNew(0);go070('Seleção')});await p.waitForTimeout(800);await p.screenshot({path:'o/nt80a.png'});
const r=await p.evaluate(()=>{fm.ntOff40='Brazil';add32(null,'nt40','Convite: Seleção Brasileira','A CBF quer você.',[['Aceitar o convite','nt40yes'],['Recusar','nt43no:Brazil']]);fmDraw();const off=!!view.querySelector('.offer080');ntAnswer080(true);const ins=!!nt40();go070('Mercado');const leak=view.querySelectorAll('.nt40b,.nt080,section.nt40').length;go070('Seleção');const club=!!view.querySelector('.fmhead');return {off,ins,leak,club}});
await p.waitForTimeout(2500);await p.screenshot({path:'o/nt80b.png'});await p.evaluate(()=>{ntTab080='Titulares';fmDraw()});await p.waitForTimeout(1500);await p.screenshot({path:'o/nt80c.png'});
await p.evaluate(()=>{fm.round=8;ntPlay40();ntTab080='Jogos';fmDraw()});await p.waitForTimeout(500);await p.screenshot({path:'o/nt80d.png'});
console.log(JSON.stringify(r),e);await b.close()})();
