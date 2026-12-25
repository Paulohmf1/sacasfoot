// 0.98: N temporadas no automático, recarregando a página entre temporadas (evita estourar a memória). Mede caixa, elencos, força, idade, gols e mercado da IA.
const {chromium}=require('playwright');
(async()=>{const N=+process.argv[3]||5,F='file://'+process.argv[2];const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',headless:true,args:['--no-sandbox','--js-flags=--max-old-space-size=4096']});
const ctx=await b.newContext();let p=await ctx.newPage();let errs=[];const hook=pg=>{pg.on('pageerror',x=>errs.push(x.message));pg.on('dialog',d=>d.accept())};hook(p);
await p.goto(F,{waitUntil:'load'});await p.waitForTimeout(1500);
let slot=await p.evaluate(()=>{page='fm';coachDraft059={name:'Paulo',pre:false,guide:false};fmNew(0);fmNew(fm.teams.findIndex(x=>x.name==='Corinthians'));fmSave();return slot});
for(let s=0;s<N;s++){
 const r=await p.evaluate(()=>{const snap=()=>{const T=fm.teams;const sk=T.map(t=>t.players.reduce((a,x)=>a+x.skill,0)/Math.max(1,t.players.length));const ages=T.flatMap(t=>t.players.map(x=>x.age13??27));const all=allTeams26();return {sq:[Math.min(...all.map(t=>t.players.length)),Math.max(...all.map(t=>t.players.length))],skill:+(sk.reduce((a,b)=>a+b,0)/sk.length).toFixed(1),skMin:+Math.min(...sk).toFixed(1),skMax:+Math.max(...sk).toFixed(1),age:+(ages.reduce((a,b)=>a+b,0)/ages.length).toFixed(1),cash:Math.round(fm.cash),me:own().length,meSkill:+(own().reduce((a,x)=>a+x.skill,0)/own().length).toFixed(1)}};
  const st=snap();let guard=0;const t0=Date.now();
  while((fm.round<38||fm.cups16?.pending19)&&guard++<260){if(fm.line.length!==11)fmAuto();launchPrep057=true;try{fm.cups16?.pending19?startCup19(true):startLive(true)}finally{launchPrep057=false}try{pressAnswer059('skip')}catch(e){}}
  const tb=fmTable();let goals=0,games=0;tb.forEach(t=>{goals+=t.gf;games+=t.w+t.d+t.l});
  return {season:fm.season,ms:Date.now()-t0,start:st,end:snap(),champ:tb[0].name+' '+tb[0].pts,last:tb[19].pts,myPos:tb.findIndex(t=>t.id===fm.club)+1,myPts:tb.find(t=>t.id===fm.club).pts,gpg:games?+(goals/games).toFixed(2):null,aiDeals:(fm.aimkt096||[]).filter(x=>x.s===fm.season).length}});
 console.log(JSON.stringify(r));
 const n=await p.evaluate(()=>{try{for(let i=0;i<12&&fm.round>=38;i++){fmSeason();let k=0;while(fm.cups16?.pending19&&k++<40){launchPrep057=true;try{startCup19(true)}finally{launchPrep057=false}}}fmSave()}catch(e){return 'erro '+e.message}return {season:fm.season,round:fm.round,sq:own().length,cash:Math.round(fm.cash)}});console.log('->',JSON.stringify(n));
 await p.close();p=await ctx.newPage();hook(p);await p.goto(F,{waitUntil:'load'});await p.waitForTimeout(1500);await p.evaluate(s=>{page='fm';launch(s);try{pressAnswer059('skip')}catch(e){}},slot);
}
console.log('ERRS',[...new Set(errs)].slice(0,8));await b.close()})();
