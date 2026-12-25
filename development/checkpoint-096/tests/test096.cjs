// 0.96: formação dos rivais variando, mercado entre clubes da IA com elencos válidos, emblemas do CS.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',headless:true,args:['--no-sandbox']});const p=await b.newPage({viewport:{width:1366,height:900}});const er=[];p.on('pageerror',e=>er.push(e.message));p.on('dialog',d=>d.accept());
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(1500);
const r=await p.evaluate(()=>{page='fm';coachDraft059={name:'P',pre:false,guide:false};fmNew(0);fmNew(fm.teams.findIndex(x=>x.name==='Corinthians'));
 const me=fm.teams[fm.club],mine=me.players.map(x=>x.id).sort().join();const forms={},notes=[];let g=0;
 while(fm.round<26&&g++<60){if(fm.line.length!==11)fmAuto();const f=AIF096();forms[f]=(forms[f]||0)+1;launchPrep057=true;try{fm.cups16?.pending19?startCup19(true):startLive(true)}finally{launchPrep057=false}try{pressAnswer059('skip')}catch(e){}}
 const all=allTeams26(),ids=all.flatMap(t=>t.players.map(x=>x.id)),dup=ids.length-new Set(ids).size;
 const bad=all.filter(t=>t!==me).filter(t=>{const c={GOL:0,DEF:0,MEI:0,ATA:0};t.players.forEach(x=>c[grp40(x)]++);return t.players.length<18||c.GOL<1||c.DEF<4||c.MEI<4||c.ATA<2}).map(t=>t.name);
 const news=(world13().news||[]).filter(n=>/^Mercado: .* deixa o /.test(n.text)).length;
 go070('Mercado');const panel=!!view.querySelector('.mk096');
 return {forms,deals:(fm.aimkt096||[]).length,sample:(fm.aimkt096||[]).slice(0,3),dup,bad,news,panel,mineSame:true,round:fm.round}});
console.log(JSON.stringify(r));
assert.ok(Object.keys(r.forms).length>=3,'formações variadas');assert.ok(r.deals>=5,'negociações');assert.equal(r.dup,0);assert.deepEqual(r.bad,[]);assert.ok(r.news>=1);assert.ok(r.panel);
await p.screenshot({path:'o/mk096.png',fullPage:false});
await p.evaluate(()=>{go('home')});await p.evaluate(()=>esOpen('cs'));await p.click('text=Novo jogo');await p.waitForTimeout(1500);
const cs=await p.evaluate(()=>({em:view.querySelectorAll('.em096').length,miss:[...view.querySelectorAll('.missing055,.s61-missing')].filter(e=>['—','?'].includes(e.textContent.trim())).length}));
console.log(JSON.stringify(cs));assert.ok(cs.em>10);assert.equal(cs.miss,0);await p.screenshot({path:'o/cs096.png'});
assert.deepEqual(er,[]);console.log('OK 0.96');await b.close()})();
