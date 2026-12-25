const {chromium}=require('/opt/npm-tools/node_modules/playwright'),fs=require('fs');
(async()=>{const N=process.argv[2],b=await chromium.launch({executablePath:'/usr/bin/google-chrome',headless:true,args:['--no-sandbox']});
const W=fs.readFileSync('/tmp/t/lg2.json','utf8');
for(const [club,div] of JSON.parse(process.argv[3]||'[["Corinthians",0],["Londrina",2],["W",9]]')){const p=await b.newPage({viewport:{width:1366,height:900}});const er=[],al=[];p.on('pageerror',e=>er.push(e.message));p.on('console',m=>{if(m.type()==='error'||/190/.test(m.text()))er.push(m.text().slice(0,160))});p.on('dialog',d=>{al.push(d.message().slice(0,120));d.accept()});await p.route('**/fotos/**',r=>r.abort());await p.goto('file://'+N);await p.waitForTimeout(1000);
await p.evaluate(([club,div,w])=>{window.play=n=>{let g=0;while(fm.round<n&&g++<140){if(fm.line.length!==11||starters().some(unavailable))fmAuto();launchPrep057=true;try{fm.cups16?.pending19?startCup19(true):startLive(true)}finally{launchPrep057=false}try{pressAnswer059('skip')}catch(e){}}return fm.round};page='fm';coachDraft059={name:'P',pre:false,guide:false};WORLD23=JSON.parse(w);WSTATE23='ok';if(club==='W')startWorld23('eng.1',9);else{division=div;fmNew(0);fmNew(fm.teams.findIndex(x=>x.name===club))}fmAuto()},[club,div,W]);
const S=async(k,f)=>{await p.evaluate(k=>{go070(k)},k);await p.waitForTimeout(500);await p.screenshot({path:'/tmp/t/ea/'+club+'_'+f+'.png',fullPage:true})};
console.log('=====',club,await p.evaluate(()=>JSON.stringify([ob190.ob().list.map(x=>x.txt+' ['+x.tgt+']'),[0,1,2].map(k=>{ob190.pick(k);return 0}).length])));
await p.evaluate(()=>{ob190.pick(1)});await S('Gestão:Diretoria','dir0');
await p.evaluate(()=>{ob190.sign(1);ob190.amb(1);scout190.hire(0);scout190.hire(1);scout190.F.prof='jov';scout190.send();scout190.F.prof='pro';scout190.F.reg=fm.pyramid16?'pais':'eur';scout190.send()});
console.log(await p.evaluate(()=>[fm.cash,fm.iv190.list.map(x=>x.txt).join('; '),fm.ob190.list.map(x=>x.txt+x.tgt).join('; '),JSON.stringify(plan190.ideas().map(x=>[x[0].name,x[1]]))]));
await p.evaluate(()=>{const i=plan190.ideas()[0];if(i)startLearn073(i[0].id,i[1])});
await S('Olheiros','sc0');await p.evaluate(()=>play(5));
console.log('relatorios',await p.evaluate(()=>[fm.round,fm.sc190.rep.length,windowOpen(),fm.sc190.rep.slice(0,6).map(r=>{const q=scout190.live(r);return [q.p.name,q.t.name,q.p.skill,r.src]})]));
await p.evaluate(()=>{const p=[...own()].sort((a,b)=>b.skill-a.skill)[13];p.morale7=48;p.hist32=[0,0,0,0,0];const m=talk190.open(p,false);ft='Mensagens';fmDraw()});await p.waitForTimeout(300);await p.screenshot({path:'/tmp/t/ea/'+club+'_talk0.png',fullPage:true});
console.log('conversa',await p.evaluate(()=>{const m=mb32().list[0];answer32(m.id,'tk:ouvir');const a=m.opts.map(x=>x[0]);answer32(m.id,'tk:p_min');return [a,m.done,m.result,mb32().prom.length]}));await p.screenshot({path:'/tmp/t/ea/'+club+'_talk1.png',fullPage:true});
await S('Olheiros','sc1');await S('Treino','tr');await S('Gestão:Diretoria','dir1');
console.log('proposta',await p.evaluate(async()=>{const r=fm.sc190.rep.find(x=>x.src!=='l');if(!r)return 'nenhum de fora';if(!windowOpen()){play(windowOpen()?fm.round:19)}const n=own().length;let t=0;while(own().length===n&&t++<20&&fm.sc190.rep.includes(r)){r.no=null;fm.cash=Math.max(fm.cash,900);if(fm.conf32)fm.conf32.board=95;scout190.deal(r.key);if(!document.querySelector('.dl190'))return 'sem janela '+windowOpen()+own().length;scout190.set('w',1.4);scout190.go()}const p=own().slice(-1)[0];return [own().length-n,p.name,p.skill,p.wage,positionList056(p),fm.round]}));
console.log('fim',await p.evaluate(()=>{play(38);return [fm.round,rank20(),Math.round(fm.cash),fm.ob190.list.map(x=>x.txt.slice(0,28)+':'+ob190.read(x)[1]+'='+x.st).join(' | '),mb32().list.filter(m=>m.type==='talk').length]}));await S('Gestão:Diretoria','dir2');
console.log('virada',await p.evaluate(()=>{const s=fm.season;let g=0;while(fm.season===s&&g++<6){launchPrep057=true;try{fm.cups16?.pending19?startCup19(true):fmSeason()}finally{launchPrep057=false}}return [fm.season,JSON.stringify(fm.obh190),JSON.stringify(fm.iv190).slice(0,500),fm.ob190?.list.length,Math.round(fm.cash),fm.unemployed14]}));
console.log('treino log',await p.evaluate(()=>JSON.stringify([ts073().log073.slice(0,3),ts073().learn073])));
if(!await p.evaluate(()=>!!fm.unemployed14)){console.log('2a temp',await p.evaluate(()=>{play(12);return [fm.round,JSON.stringify(fm).length]}))}
console.log('alertas',al.slice(0,6),'ERR',er.slice(0,8));await p.close()}
await b.close()})();
