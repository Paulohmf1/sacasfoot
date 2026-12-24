// Simula N temporadas com o Corinthians no automático e mede economia, IA, tabela e elencos.
const {chromium}=require('playwright');
(async()=>{const N=+process.argv[3]||3;const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',headless:true,args:['--no-sandbox']});
const p=await b.newPage();let errs=[];p.on('pageerror',x=>errs.push(x.message));p.on('dialog',d=>d.accept());
await p.goto('file://'+process.argv[2],{waitUntil:'load'});await p.waitForTimeout(1500);
await p.evaluate(()=>{page='fm';coachDraft059={name:'Paulo',pre:false,guide:false};fmNew(0);fmNew(fm.teams.findIndex(x=>x.name==='Corinthians'));window.__S=[]});
for(let s=0;s<N;s++){
 const r=await p.evaluate(()=>{const snap=()=>{const T=fm.teams;const sk=T.map(t=>t.players.reduce((a,x)=>a+x.skill,0)/Math.max(1,t.players.length));const ages=T.flatMap(t=>t.players.map(x=>x.age13??x.age??27));return {sq:T.map(t=>t.players.length),skill:+(sk.reduce((a,b)=>a+b,0)/sk.length).toFixed(1),skMin:+Math.min(...sk).toFixed(1),skMax:+Math.max(...sk).toFixed(1),age:+(ages.reduce((a,b)=>a+b,0)/ages.length).toFixed(1),old:ages.filter(a=>a>=36).length,cash:Math.round(fm.cash),me:own().length,meSkill:+(own().reduce((a,x)=>a+x.skill,0)/own().length).toFixed(1)}};
  const st=snap();let guard=0,goals=0,games=0;const t0=Date.now();
  while((fm.round<38||fm.cups16?.pending19)&&guard++<260){if(fm.line.length!==11)fmAuto();launchPrep057=true;try{fm.cups16?.pending19?startCup19(true):startLive(true)}finally{launchPrep057=false}try{pressAnswer059('skip')}catch(e){}}
  const tb=fmTable();const res=Object.values(rec32?.().res||{}).flat();res.forEach(x=>{if(x&&x.length>=3){goals+=x[1]+x[2];games++}});
  const out={season:fm.season,round:fm.round,guard,ms:Date.now()-t0,start:st,end:snap(),champ:tb[0].name+' '+tb[0].pts,second:tb[1].pts,rel:tb[16].pts,last:tb[19].pts,myPos:tb.findIndex(t=>t.id===fm.club)+1,myPts:tb.find(t=>t.id===fm.club).pts,gpg:games?+(goals/games).toFixed(2):null,ledger:(fm.ledger||[]).length,news:(fm.news13||fm.world13?.news||[]).length};
  return out});
 console.log(JSON.stringify(r));
 const n=await p.evaluate(()=>{try{for(let i=0;i<12&&fm.round>=38;i++){fmSeason();let k=0;while(fm.cups16?.pending19&&k++<40){launchPrep057=true;try{startCup19(true)}finally{launchPrep057=false}}}page='fm'}catch(e){return 'erro '+e.message}return {season:fm.season,round:fm.round,sq:own().length}});console.log('->',JSON.stringify(n));
}
console.log('ERRS',errs.slice(0,8));await b.close()})();
