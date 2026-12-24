// uso: node test084.cjs <index.html> <leagues.json>
const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',headless:true,args:['--no-sandbox']});
const p=await b.newPage({viewport:{width:1366,height:900}});let e=[];p.on('pageerror',x=>e.push(x.message));p.on('dialog',d=>d.accept());
await p.goto('file://'+process.argv[2],{waitUntil:'load'});await p.waitForTimeout(1500);
const W=fs.readFileSync(process.argv[3],'utf8');await p.evaluate(w=>{WORLD23=JSON.parse(w);WSTATE23='ok'},W);
const all=await p.evaluate(()=>WORLD23.leagues.filter(l=>!/^bra\./.test(l.code)).map(l=>{const c=compose23(l.code);const snaps=c?c.picks.map(teamSnap23):[];return [l.code,!!c&&snaps.every(Boolean)&&snaps.length===20,c?.note?.slice(0,90)||'']}));
console.log(all.filter(x=>!x[1]).length+' falhas de '+all.length);for(const x of all)if(x[2])console.log(' ',x[0],x[2]);
const r=await p.evaluate(()=>{page='fm';fm=null;coachDraft059={name:'P',pre:false,guide:false};startWorld23('sco.1',0);let g=0;while(fm.round<3&&g++<20){if(fm.line.length!==11)fmAuto();launchPrep057=true;try{fm.cups16?.pending19?startCup19(true):startLive(true)}finally{launchPrep057=false}}
 return {club:fm.teams[fm.club].name,round:fm.round,teams:fm.teams.map(t=>t.name).slice(10),n:own().length,code:fm.world23.code}});
console.log(JSON.stringify(r));
const r2=await p.evaluate(()=>{fm=null;page='fm';createClub();draftCont084('Europa');clubDraftView();draftWorld084('aut.1');draftSlot084(5);clubDraft.club='Tá de Sacas FC';clubDraft.coach='Paulo';clubDraft.players.forEach((x,i)=>x.name='Atleta '+i);const ok=foundClub();return {ok,club:fm?.teams[fm.club].name,code:fm?.world23?.code,league:leagues[fm?.division],replaced:fm?.club}});
console.log(JSON.stringify(r2));
await p.evaluate(()=>{fm=null;page='fm';createClub();draftCont084('Europa');draftWorld084('ger.2')});await p.waitForTimeout(300);await p.screenshot({path:'o/cc84.png',fullPage:true});
await p.evaluate(()=>{fm=null;page='fm';reg34='Europa';wleague23='sco.1';choose()});await p.waitForTimeout(300);await p.screenshot({path:'o/ch84.png',fullPage:true});
console.log(e);await b.close()})();
