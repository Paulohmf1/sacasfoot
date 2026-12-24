const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',headless:true,args:['--no-sandbox']});
const p=await b.newPage({viewport:{width:1366,height:900}});let e=[];p.on('pageerror',x=>e.push(x.message));p.on('dialog',d=>d.accept());
await p.goto('file://'+process.argv[2],{waitUntil:'load'});await p.waitForTimeout(1500);
if(process.argv[3])await p.evaluate(w=>{WORLD23=JSON.parse(w);WSTATE23='ok'},fs.readFileSync(process.argv[3],'utf8'));
const r=await p.evaluate(()=>{page='fm';coachDraft059={name:'Paulo',pre:false,guide:false};fmNew(0);fmNew(fm.teams.findIndex(x=>x.name==='Corinthians'));let g=0;while(fm.round<12&&g++<40){if(fm.line.length!==11)fmAuto();launchPrep057=true;try{fm.cups16?.pending19?startCup19(true):startLive(true)}finally{launchPrep057=false}}
 try{pressAnswer059('skip')}catch(e){}go070('Prêmios');return {round:fm.round,cards:view.querySelectorAll('.ac085').length,with:view.querySelectorAll('.acw085').length,leagues:Object.keys(fm.world059?.leagues||{}).length}});
console.log(JSON.stringify(r));
const shot=async n=>{await p.evaluate(()=>document.querySelectorAll('body > *').forEach(x=>{const s=getComputedStyle(x);if(s.position==='fixed'&&x.offsetHeight>300&&!x.matches('aside'))x.remove()}));await p.screenshot({path:'o/'+n+'.png',fullPage:true})};
await shot('aw85a');
for(const [s,n] of [['ESPN · Bola de Prata / CBF · Prêmio Brasileirão','aw85b'],['Seleção do ano','aw85c']]){await p.evaluate(s=>aw085('sec',s),s);await p.waitForTimeout(300);await shot(n)}
await p.evaluate(()=>go070('Mundo'));await p.waitForTimeout(300);await shot('mw85');
await p.evaluate(()=>mwFind085('liverpool'));await p.waitForTimeout(200);await p.screenshot({path:'o/mw85b.png'});
console.log(e);await b.close()})();
