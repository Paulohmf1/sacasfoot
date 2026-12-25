const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',headless:true,args:['--no-sandbox']});const p=await b.newPage();const er=[];p.on('pageerror',e=>er.push(e.message));p.on('dialog',d=>d.accept());
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(1500);
console.log(await p.evaluate(()=>{page='fm';coachDraft059={name:'P',pre:false,guide:false};fmNew(0);fmNew(fm.teams.findIndex(x=>x.name==='Corinthians'));const t=fm.teams[fm.club];t.players=t.players.slice(0,16);fm.line=fm.line.filter(id=>t.players.some(p=>p.id===id));const log=[];
 for(let r=0;r<4;r++){if(fm.line.length!==11)fmAuto();const before=own().length;launchPrep057=true;try{fm.cups16?.pending19?startCup19(true):startLive(true)}finally{launchPrep057=false}try{pressAnswer059('skip')}catch(e){}log.push([fm.round,before,own().length,own().filter(x=>x.free098).length])}
 return JSON.stringify(log)}));console.log(er.slice(0,3));await b.close()})();
