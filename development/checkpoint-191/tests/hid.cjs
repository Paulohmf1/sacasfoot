const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',headless:true,args:['--no-sandbox']});const p=await b.newPage({viewport:{width:+process.argv[3]||1366,height:900}});p.on('dialog',d=>d.accept());await p.goto('file://'+process.argv[2]);await p.waitForTimeout(1200);
console.log(await p.evaluate(()=>{page='fm';coachDraft059={name:'Paulo',pre:false,guide:false};fmNew(0);fmNew(fm.teams.findIndex(x=>x.name==='Corinthians'));let g=0;while(fm.round<6&&g++<30){if(fm.line.length!==11)fmAuto();launchPrep057=true;try{fm.cups16?.pending19?startCup19(true):startLive(true)}finally{launchPrep057=false}try{pressAnswer059('skip')}catch(e){}}
const o=[];const L=[];for(const g of NAV070)for(const [k] of g[2]){L.push([k]);const b=k.split(':')[0];if(SUBS27[b]&&!k.includes(':'))SUBS27[b].forEach(s=>L.push([b,s]))}
for(const [k,s] of L){if(s)S27[k]=s;go070(k);for(const e of view.querySelectorAll('header,aside,footer')){const h=getComputedStyle(e);o.push(k+(s?'>'+s:'')+' <'+e.tagName+'> pai .'+e.parentElement.className+' '+h.display+' h'+e.offsetHeight+' txt:'+e.textContent.slice(0,90))}}
const rules=[];for(const sh of document.styleSheets)try{for(const r of sh.cssRules){if(r.selectorText&&/(^|[ ,>])(header|aside)\b/.test(r.selectorText)&&/display/.test(r.cssText))rules.push(r.cssText.slice(0,200))}}catch(e){}
go070('Clube');o.push('estado '+(typeof clubTab066!=='undefined'?clubTab066:'?')+' · seções: '+[...view.querySelectorAll('[data-club066]')].map(e=>e.dataset.club066+':'+e.offsetHeight).join(' '));
return [...new Set(o)].join('\n')+'\n\n'+rules.join('\n')}));
for(const t of ['Estádio','Finanças']){await p.evaluate(t=>{selectClub066(t);scrollTo(0,0)},t);await p.waitForTimeout(300);await p.screenshot({path:'/tmp/t/rev/club_'+t[0]+'.png',fullPage:true})}
await p.evaluate(()=>{selectClub066('Visão geral')});await p.screenshot({path:'/tmp/t/rev/club_V.png',fullPage:true});
await b.close()})();
