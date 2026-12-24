const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',headless:true,args:['--no-sandbox']});
const p=await b.newPage({viewport:{width:1366,height:900}});let e=[];p.on('pageerror',x=>e.push(x.message));p.on('dialog',d=>d.accept());
await p.goto('file://'+process.argv[2],{waitUntil:'load'});await p.waitForTimeout(1500);
const r=await p.evaluate(()=>{page='fm';coachDraft059={name:'Paulo',pre:false,guide:false};fmNew(0);const t=fm.teams.find(x=>x.name==='Corinthians');fmNew(t.id);go070('Calendário');
 const c=fm.cups16;return {from:fm.cal083From,sd:c?.stateDates,done:c?.done,dates:c?.sd083,days:c?.state.days.length,pending:c?.pending19,cdb:CDB17.dates.slice(0,3),next:next17()}});
console.log(JSON.stringify(r));await p.screenshot({path:'o/c83.png',fullPage:true});
// joga a pré-temporada
const steps=[];for(let i=0;i<14;i++){const s=await p.evaluate(()=>{const c=fm.cups16;if(c.pending19){const lab=c.pending19.label;launchPrep057=true;startCup19(true);return 'cup:'+lab}return 'none r'+fm.round});steps.push(s);if(s.startsWith('none'))break;await p.waitForTimeout(400);
 for(let k=0;k<60;k++){const busy=await p.evaluate(()=>!!fm.half||!!fm.cup19);if(!busy)break;await p.evaluate(()=>{try{if(fm.half){fm.half.min=90;}}catch(e){}});await p.waitForTimeout(250)}
 await p.evaluate(()=>{try{if(typeof endCup19==='function'&&fm.cup19&&!fm.half)endCup19()}catch(e){}});}
console.log(steps.join(' | '));
console.log(await p.evaluate(()=>JSON.stringify({done:fm.cups16.done,day:fm.cups16.state.day,round:fm.round,busy:!!fm.half,cup:!!fm.cup19})));
await b.close();console.log(e)})();
