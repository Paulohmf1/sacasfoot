// 1.0: modal de relato (envio simulado) e editor de mapas do CS.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',headless:true,args:['--no-sandbox']});
for(const [w,n] of [[1366,'d'],[390,'m']]){const p=await b.newPage({viewport:{width:w,height:900}});const er=[];p.on('pageerror',e=>er.push(e.message));p.on('dialog',d=>d.accept());let posted=null;
await p.route('**/api/feedback',r=>{posted=JSON.parse(r.request().postData()||'{}');r.fulfill({status:200,contentType:'application/json',body:'{"ok":true,"id":42}'})});
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(1500);
await p.click('.rp100');await p.fill('#fbx100','Teste de relato: tela do mercado ficou em branco.');await p.screenshot({path:'o/fb100'+n+'.png'});await p.click('#fbs100');await p.waitForTimeout(400);
const ok=await p.evaluate(()=>!!document.querySelector('.fbok100'));console.log(n,'enviado',ok,posted&&{game:posted.game,screen:posted.screen,version:posted.version,platform:posted.platform});assert.ok(ok);assert.equal(posted.version,'1.0.0');
await p.evaluate(()=>fb100.close());
await p.evaluate(()=>{page='es';es=esBuild('cs',0);es.tutDone57=true;mapx100.open('Mirage')});await p.waitForTimeout(300);
const cv=await p.$('#mxcv100');const bx=await cv.boundingBox();await p.mouse.move(bx.x+bx.width*.45,bx.y+bx.height*.5);await p.mouse.down();await p.mouse.move(bx.x+bx.width*.55,bx.y+bx.height*.52,{steps:8});await p.mouse.up();
await p.evaluate(()=>mapx100.tool('blind'));await p.mouse.click(bx.x+bx.width*.3,bx.y+bx.height*.3);
await p.screenshot({path:'o/mx100'+n+'.png',fullPage:true});
const st=await p.evaluate(()=>{mapx100.save();const L=JSON.parse(localStorage.getItem('sacas.mapx100')||'{}');return {cover:L.Mirage?.cover?.length||0,blind:L.Mirage?.blind?.length||0}});console.log(n,'editor',st);assert.ok(st.cover>0);
assert.deepEqual(er,[]);await p.close()}
console.log('OK fb+mapas');await b.close()})();
