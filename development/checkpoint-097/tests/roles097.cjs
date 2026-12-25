const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',headless:true,args:['--no-sandbox']});const p=await b.newPage({viewport:{width:1366,height:900}});const er=[];p.on('pageerror',e=>er.push(e.message));p.on('dialog',d=>d.accept());
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(1500);
const info=await p.evaluate(()=>{page='fm';coachDraft059={name:'P',pre:false,guide:false};fmNew(0);fmNew(fm.teams.findIndex(x=>x.name==='Atlético Mineiro'));const xi=own().filter(x=>fm.line.includes(x.id));roles22().cor=xi.find(x=>x.role==='ATA').id;const mid=xi.find(x=>['MC','MEI'].includes((fit40(starters(),fm.formation,false)[x.id]||[])[0]));fm.false9081=mid?.id;go070('Elenco');return {mid:mid?.name,html:view.querySelector('.tk30')?.outerHTML.slice(0,400),n:view.querySelectorAll('.rm097').length}});
console.log(JSON.stringify(info));
const box=await p.evaluate(()=>{const t=document.querySelector('.tk30').parentElement.getBoundingClientRect();return {x:t.x,y:t.y+scrollY,w:t.width,h:t.height+90}});await p.screenshot({path:'o/rm.png',clip:{x:box.x,y:box.y,width:box.w,height:box.h},fullPage:true});
await p.evaluate(()=>{const id=fm.false9081;const tk=document.querySelector('.tk30[data-id="'+id+'"]');tk.dispatchEvent(new MouseEvent('contextmenu',{bubbles:true,clientX:300,clientY:300}))});
console.log(await p.evaluate(()=>[...document.querySelectorAll('#menu081 button')].map(b=>b.textContent+(b.disabled?'(x)':'')).join(' | ')));console.log(er);await b.close()})();
