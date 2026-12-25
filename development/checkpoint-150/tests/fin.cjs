const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',headless:true,args:['--no-sandbox','--js-flags=--max-old-space-size=3000']});
for(const [club,div] of JSON.parse(process.argv[3]||'[["Flamengo",0],["Mirassol",0],["Londrina",2],["Ituano",3],["Humaitá",4]]')){const p=await b.newPage();const er=[];p.on('pageerror',e=>er.push(e.message));p.on('dialog',d=>d.accept());await p.goto('file://'+process.argv[2]);await p.waitForTimeout(1000);
 const st=await p.evaluate(([club,div])=>{page='fm';division=div;coachDraft059={name:'P',pre:false,guide:false};try{fmNew(0)}catch(e){}
  let i=fm.teams.findIndex(x=>x.name===club);if(i<0)return {no:fm.teams.map(t=>t.name).slice(0,20),d:fm.division};fmNew(i);
  window.LG={};const L=ledger;ledger=function(t,d){const c0=fm.cash;const r=L.apply(this,arguments);const k=String(t).split('·')[0].replace(/\d.*/,'').trim();LG[k]=(LG[k]||0)+(fm.cash-c0);return r};
  window.fmSave=fmSave=()=>{};window.C0=fm.cash;return {club:fm.teams[fm.club].name,div:fm.division,cash:fm.cash,wage:monthlyWage056(),bal:monthlyBalance056(),skill:Math.round(own().reduce((a,x)=>a+x.skill,0)/own().length),value:own().reduce((a,x)=>a+value32(x),0)}},[club,div]);
 console.log('\n=====',club,JSON.stringify(st));if(st.no){await p.close();continue}
 let g=0,series=[];while(g++<90){const r=await p.evaluate(()=>{if(fm.round>=38)return null;for(let k=0;k<2&&fm.round<38;k++){if(fm.line.length!==11||starters().some(unavailable))fmAuto();launchPrep057=true;try{fm.cups16?.pending19?startCup19(true):startLive(true)}catch(e){return ['err',e.message]}finally{launchPrep057=false}try{pressAnswer059('skip')}catch(e){}if(fm.unemployed14)return null}return [fm.round,Math.round(fm.cash)]}).catch(e=>['x',e.message.slice(0,100)]);if(!r)break;if(typeof r[0]!=='number'){console.log(r);break}series.push(r)}
 console.log('caixa por rodada',series.filter((x,i)=>i%6===0||i===series.length-1).map(x=>x.join(':')).join(' '));
 console.log(await p.evaluate(()=>{const e=Object.entries(LG).sort((a,b)=>b[1]-a[1]).map(([k,v])=>k+' '+Math.round(v));return 'delta '+Math.round(fm.cash-C0)+' lançado '+Math.round(Object.values(LG).reduce((a,x)=>a+x,0))+' | '+e.join(' · ')+' | demitido '+!!fm.unemployed14}));
 if(er.length)console.log(er.slice(0,3));await p.close()}
await b.close()})();
