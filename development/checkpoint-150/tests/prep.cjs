const {chromium}=require('playwright'),fs=require('fs');
(async()=>{const O=process.argv[3]||'/tmp/t/o';fs.mkdirSync(O,{recursive:true});const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',headless:true,args:['--no-sandbox']});
const p=await b.newPage({viewport:{width:1366,height:768}});const er=[];p.on('pageerror',e=>er.push(e.message));p.on('dialog',d=>d.accept());
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(1500);
await p.evaluate(()=>{page='fm';coachDraft059={name:'Paulo',pre:false,guide:false};fmNew(0);fmNew(fm.teams.findIndex(x=>x.name==='Flamengo'));fmAuto()});
console.log(await p.evaluate(()=>{const r=matchPreview057('league',false);return [r,!!PRE057,!!document.getElementById('preflight057'),fm.round,fm.half?1:0,fm.unemployed14||0,!!renderPrep057]}));
for(const [w,h] of [[1366,768],[1920,1080],[1536,864],[1536,730],[1280,720],[1366,650],[1400,840],[900,600],[390,844]]){await p.setViewportSize({width:w,height:h});
 await p.evaluate(()=>{const d=document.getElementById('preflight057');if(!d){try{matchPreview057('league',false);renderPrep057()}catch(e){console.log(e)}}});await p.waitForTimeout(400);
 console.log(w+'x'+h,JSON.stringify(await p.evaluate(()=>{const d=document.getElementById('preflight057');if(!d)return null;const R=e=>{const q=e.getBoundingClientRect();return [q.top,q.bottom,q.left,q.right].map(Math.round)};const pt=d.querySelector('.pitch058');return {dlg:R(d),sh:d.scrollHeight,ch:d.clientHeight,sw:d.scrollWidth,cw:d.clientWidth,pitch:pt&&R(pt),slots:[...d.querySelectorAll('.pitchslot058')].map(R).reduce((a,r)=>[Math.min(a[0],r[0]),Math.max(a[1],r[1]),Math.min(a[2],r[2]),Math.max(a[3],r[3])],[9e9,0,9e9,0]),kids:[...d.children].map(e=>[e.tagName+'.'+e.className,...R(e)])}})));
 await p.screenshot({path:O+`/prep_${w}x${h}.png`})}
console.log(er);await b.close()})();
