// Auditoria: percorre todas as telas e subabas; uso: node audit.cjs <index.html> <largura> <prefixo>
const {chromium}=require('/opt/npm-tools/node_modules/playwright');const fs=require('fs');
(async()=>{const W=+process.argv[3]||1366,P=process.argv[4]||'d';const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',headless:true,args:['--no-sandbox']});
const p=await b.newPage({viewport:{width:W,height:900}});let errs=[];p.on('pageerror',x=>errs.push(x.message));p.on('dialog',d=>d.accept());
await p.goto('file://'+process.argv[2],{waitUntil:'load'});await p.waitForTimeout(1500);
if(fs.existsSync('/tmp/wd/leagues.json'))await p.evaluate(w=>{WORLD23=JSON.parse(w);WSTATE23='ok'},fs.readFileSync('/tmp/wd/leagues.json','utf8'));
await p.evaluate(()=>{page='fm';coachDraft059={name:'Paulo',pre:false,guide:false};fmNew(0);fmNew(fm.teams.findIndex(x=>x.name==='Corinthians'));let g=0;while(fm.round<6&&g++<30){if(fm.line.length!==11)fmAuto();launchPrep057=true;try{fm.cups16?.pending19?startCup19(true):startLive(true)}finally{launchPrep057=false}try{pressAnswer059('skip')}catch(e){}}});
const keys=await p.evaluate(()=>{const out=[];for(const g of NAV070)for(const [k] of g[2]){out.push(k);const base=k.split(':')[0];if(SUBS27[base]&&!k.includes(':'))for(const s of SUBS27[base])out.push(base+'>'+s)}return out});
const rep=[];
for(const k of keys){try{await p.evaluate(k=>{try{pressAnswer059('skip')}catch(e){}if(k.includes('>')){const [a,s]=k.split('>');go070(a);S27[a]=s;fmDraw()}else go070(k);scrollTo(0,0)},k);await p.waitForTimeout(250);
 const m=await p.evaluate(W=>{const v=document.querySelector('#view')||document.body;const over=[...v.querySelectorAll('*')].filter(e=>{const r=e.getBoundingClientRect();return r.width>0&&r.right>W+2&&getComputedStyle(e).position!=='fixed'}).slice(0,4).map(e=>e.tagName+'.'+String(e.className).slice(0,30)+'@'+Math.round(e.getBoundingClientRect().right));
  const sel=v.querySelectorAll('select').length,small=[...v.querySelectorAll('button')].filter(b=>{const r=b.getBoundingClientRect();return r.width>0&&r.height>0&&(r.height<28)}).length,btn=v.querySelectorAll('button').length;
  const h=document.documentElement.scrollHeight,txt=(v.innerText||'').length,emp=[...v.querySelectorAll('section,article')].filter(e=>e.offsetHeight>0&&!(e.innerText||'').trim()).length;
  const undef=/undefined|NaN|\[object Object\]/.exec(v.innerText||'');return {over,sel,small,btn,h,txt,emp,undef:undef?undef[0]+':'+(v.innerText.slice(Math.max(0,undef.index-40),undef.index+20)).replace(/\s+/g,' '):null}},W);
 rep.push([k,m]);await p.screenshot({path:'o/aud/'+P+'_'+k.replace(/[^\wÀ-ú]/g,'_')+'.png',fullPage:true})}catch(e){rep.push([k,{err:e.message.slice(0,120)}])}}
fs.writeFileSync('o/aud/'+P+'.json',JSON.stringify(rep,null,1));
for(const [k,m] of rep)console.log(k.padEnd(22),m.err||('h='+m.h+' sel='+m.sel+' small='+m.small+'/'+m.btn+' emp='+m.emp+(m.over.length?' OVER '+m.over.join(','):'')+(m.undef?' !! '+m.undef:'')));
console.log('ERRS',errs.slice(0,10));await b.close()})();
