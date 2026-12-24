const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',headless:true,args:['--no-sandbox']});
const p=await b.newPage({viewport:{width:1366,height:900}});let e=[];p.on('pageerror',x=>e.push(x.message));p.on('dialog',d=>d.accept());
await p.goto('file://'+process.argv[2],{waitUntil:'load'});await p.waitForTimeout(1500);
const r=await p.evaluate(()=>{page='fm';coachDraft059={name:'T',photo:'',pre:false,guide:false};fmNew(0);
 for(let i=0;(fm.round<38||fm.cups16?.pending19)&&i<200;i++){document.getElementById('press074')?.remove();if(fm.line.length!==11)fmAuto();launchPrep057=true;try{fm.cups16?.pending19?startCup19(true):startLive(true)}finally{launchPrep057=false}}
 document.getElementById('press074')?.remove();fm.press064=pressContext064()?.key;
 const led=(fm.ledger||[]).filter(x=>/Premiação do campeonato/.test(x.text)).map(x=>x.text+' '+x.delta);const fins=fm.teams.filter(t=>t.fin079!=null).map(t=>t.name+':'+t.fin079+(t.ban079?' BAN':'')).slice(0,6);
 // transfer ban
 fm.cash=-5000;for(let i=0;i<6;i++)finances({side:0,goals:[1,1]});const ban=!!fm.ban079;go070('Mercado');const banner=!!view.querySelector('.ban079');const t=fm.teams.find(x=>x.id!==fm.club);begin(t.players[0].id);const blocked=/Transfer ban/.test(notice);
 go070('Mundo');return {led,fins,ban,banner,blocked,news:world13().news.slice(0,4).map(n=>n.text),leagues:wLeagues079().length}});
console.log(JSON.stringify(r,null,1));await p.waitForTimeout(2500);await p.screenshot({path:'o/w79.png'});await p.evaluate(()=>{wtab079='Rodadas';fmDraw()});await p.waitForTimeout(1500);await p.screenshot({path:'o/w79b.png'});
await p.setViewportSize({width:390,height:844});await p.evaluate(()=>fmDraw());await p.waitForTimeout(800);await p.screenshot({path:'o/w79m.png'});
console.log(e);await b.close()})();
