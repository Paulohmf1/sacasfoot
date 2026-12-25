const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',headless:true,args:['--no-sandbox']});const p=await b.newPage({viewport:{width:1366,height:900}});p.on('dialog',d=>d.accept());
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(1500);
const keys=await p.evaluate(()=>{page='fm';coachDraft059={name:'P',pre:false,guide:false};fmNew(0);fmNew(fm.teams.findIndex(x=>x.name==='Atlético Mineiro'));return BASE_FORMS063});console.log(keys.join(','));
let i=0;for(const f of ['4-4-2','4-3-3','3-5-2','5-3-2','4-2-3-1','4-5-1','3-6-1','4-1-2-3']){await p.evaluate(f=>{fm.formation=f;try{layout30()}catch(e){}go070('Elenco')},f);const el=await p.$('.tk30');const box=await p.evaluate(()=>{const t=document.querySelector('.tk30').parentElement.getBoundingClientRect();return {x:t.x,y:t.y+scrollY,w:t.width,h:t.height}});await p.screenshot({path:'o/f'+(i++)+'.png',clip:{x:box.x,y:box.y,width:box.w,height:box.h},fullPage:true})}
await b.close()})();
