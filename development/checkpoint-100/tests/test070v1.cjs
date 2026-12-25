// 0.70: abas exclusivas, save da 0.69 carregado na 0.70 e temporada completa.
// Uso: node test070.cjs <0.69 index.html> <0.70 index.html>
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',headless:true,args:['--no-sandbox']});
const ctx=await b.newContext({viewport:{width:1366,height:900}});await ctx.route('http*://**/*',r=>r.abort());
let errors=[];const open=async f=>{const p=await ctx.newPage();p.on('pageerror',e=>errors.push(e.message));p.on('dialog',d=>d.accept());await p.goto('file://'+f,{waitUntil:'domcontentloaded'});await p.waitForTimeout(1200);return p};
// 1) save criado na 0.69 com 3 rodadas jogadas
let p=await open(process.argv[2]);
const before=await p.evaluate(()=>{page='fm';coachDraft059={name:'Treinador Antigo',photo:'',pre:false,guide:false};fmNew(0);for(let i=0;fm.round<3&&i<12;i++){if(fm.line.length!==11)fmAuto();launchPrep057=true;try{fm.cups16?.pending19?startCup19(true):startLive(true)}finally{launchPrep057=false}}fmSave();return {round:fm.round,slot,cash:fm.cash,club:fm.teams[fm.club].name,coach:fm.coach059?.name,n:own().length}});
await p.close();
// 2) mesmo armazenamento aberto na 0.70
p=await open(process.argv[3]);
const after=await p.evaluate(s=>{launch(s.slot);return {round:fm.round,cash:fm.cash,club:fm.teams[fm.club].name,coach:fm.coach059?.name,n:own().length,ver:/(0\.[789]\d|1\.\d+)\.\d/.test(document.body.innerHTML)}},before);
const {slot:_s,...b0}=before,{ver:_v,...a0}=after;assert.deepEqual(a0,b0);assert.ok(before.round===3,'0.69 jogou 3 rodadas');assert.ok(after.ver);
// 3) cada tela: uma navegação, sem vazamentos
const check=async()=>p.evaluate(()=>{let bad=[];for(const k of KEYS070){go070(k);
 if(view.querySelectorAll('.nav070').length!==1)bad.push(k+': navegação');if(view.querySelector('.menu069'))bad.push(k+': menu antigo');
 const txt=view.textContent;if(/Uma atividade por rodada/.test(txt))bad.push(k+': treino antigo');
 if(k!=='Gestão:Diretoria'&&view.querySelector(':scope > p button[onclick*="fmSave"]'))bad.push(k+': saves vazando');
 if(k!=='Clube'&&view.querySelector(':scope > .payroll056'))bad.push(k+': finanças vazando');
 if(k!=='Gestão:Carreira'&&view.querySelector(':scope > .s52-menu'))bad.push(k+': cenas vazando');
 if(k==='Treino'&&view.querySelector('.panel')&&/Diretoria|Patrocín/.test([...view.querySelectorAll(':scope > .panel h2')].map(h=>h.textContent).join()))bad.push('Treino: diretoria');
 {let w=document.createTreeWalker(view,NodeFilter.SHOW_TEXT),n;while(n=w.nextNode())if(/\d\.\d{5,}/.test(n.nodeValue)){bad.push(k+': número cru '+n.nodeValue.slice(0,40));break}}}
 ft='Gestão';S27['Gestão']='Treino';fmDraw();if(ft!=='Treino')bad.push('redirecionamento Gestão>Treino');
 ft='Inexistente';fmDraw();if(ft!=='Elenco')bad.push('aba desconhecida');return bad});
assert.deepEqual(await check(),[]);
// 4) temporada completa
const season=await p.evaluate(()=>{let guard=0;while((fm.round<38||fm.cups16?.pending19)&&guard++<200){if(fm.line.length!==11)fmAuto();launchPrep057=true;try{fm.cups16?.pending19?startCup19(true):startLive(true)}finally{launchPrep057=false}}for(let i=0;i<20;i++){ft='Elenco';fmDraw();if(!view.querySelector('.fmhead button[onclick*="startCup19"]'))break;launchPrep057=true;try{startCup19(true)}finally{launchPrep057=false}}go070('Liga');return {round:fm.round,guard,pos:fmTable().findIndex(t=>t.id===fm.club)+1}});
assert.equal(season.round,38);
assert.deepEqual(await check(),[]);
const next=await p.evaluate(()=>{page='fm';ft='Elenco';try{for(let i=0;i<12&&fm.season===1;i++){fmSeason();while(fm.cups16?.pending19&&i++<40){launchPrep057=true;try{startCup19(true)}finally{launchPrep057=false}}page='fm'}}catch(e){return 'erro '+e.message}return {season:fm.season,round:fm.round}});assert.equal(next.season,2,'nova temporada');assert.deepEqual(await check(),[]);
console.log({before,after,season,next});
assert.deepEqual(errors,[]);console.log('OK 0.70: save 0.69 preservado, 18 telas exclusivas, temporada completa');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
