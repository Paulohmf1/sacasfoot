// 2.0.28: os três minigames novos contra o bot e a grade do dia. Uso: node mg228.cjs <html>
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const p=await b.newPage({viewport:{width:1366,height:900}});await p.route('**/velha?**',r=>r.request().method()==='POST'?r.fulfill({status:200,contentType:'application/json',body:'{"ok":true,"total":1,"top":[{"pos":1,"nome":"Teste","n":1,"g":9,"me":true}]}'}):r.continue());const er=[];p.on('pageerror',e=>er.push(e.message));
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(2500);
const cards=await p.$$eval('.c228 b',x=>x.map(y=>y.textContent));console.log('cards',cards);
// grade do dia: resposta certa na casa 0
await p.evaluate(()=>{localStorage.removeItem('sacas.mg228');mg228.open('velha')});await p.waitForTimeout(300);
const t0=Date.now();const gtest=await p.evaluate(()=>{const ok=[];for(let i=0;i<30;i++){const g=mg228._grid('2027-01-'+String(i+1).padStart(2,'0'),4);ok.push(!!g)}return ok.every(Boolean)});console.log('grades ok',gtest,(Date.now()-t0)+'ms');
await p.evaluate(()=>mg228.dia());await p.waitForTimeout(200);
const ans=await p.evaluate(()=>{const G=mg228._g(),v=G.E.view(),I=mg228._ix(),R=v.rows[0],C=v.cols[0];const e=I.L.find(e=>I.has(e,R)&&I.has(e,C));return [R.n,C.n,e&&e.n]});console.log('casa 0',ans);
await p.click('.gv228 .c >> nth=0');await p.fill('#an228',ans[2].slice(0,4));await p.waitForTimeout(100);const sg=await p.$$eval('.sug228 button',x=>x.length);
await p.fill('#an228',ans[2]);await p.click('.row228 .b228.p');await p.waitForTimeout(200);
console.log('sugestões',sg,'acertou',await p.$$eval('.gv228 .c.ok',x=>x.length),'tentativas',await p.evaluate(()=>mg228._g().E.view().left));
await p.screenshot({path:'/tmp/shot/v228_dia.png'});
// erra 8 vezes para fechar o dia
for(let i=0;i<8;i++){await p.evaluate(()=>{const v=mg228._g().E.view();const k=v.b.findIndex(x=>!x);mg228.cell(k)});await p.fill('#an228','Fulano Inexistente');await p.press('#an228','Escape');await p.click('.row228 .b228.p');}
await p.waitForTimeout(1500);console.log('fim dia',await p.textContent('.pn228 h2'),'|',(await p.textContent('#vr228')).slice(0,80));
// velha contra o bot
await p.evaluate(()=>{mg228.open('velha');mg228.bot()});await p.waitForTimeout(500);
for(let k=0;k<60;k++){const st=await p.evaluate(()=>{const v=mg228._g().E.view();return {fim:v.fim,turn:v.turn,me:v.players.findIndex(p=>p.id==='me')}});if(st.fim)break;
 if(st.turn===st.me){await p.evaluate(()=>{const G=mg228._g(),v=G.E.view(),I=mg228._ix();const k=v.b.findIndex(x=>!x);const e=I.L.find(e=>I.has(e,v.rows[Math.floor(k/3)])&&I.has(e,v.cols[k%3])&&!v.b.some(b=>b&&b.n===e.n));mg228.cell(k);document.getElementById('an228').value=e?e.n:'x';mg228.send()})}
 await p.waitForTimeout(600)}
const vv=await p.evaluate(()=>{const v=mg228._g().E.view();return {fim:v.fim,win:v.win,log:v.log.slice(0,3)}});console.log('velha bot',JSON.stringify(vv));await p.screenshot({path:'/tmp/shot/v228_bot.png'});
// pênaltis: regras sem sorteio
const reg=await p.evaluate(()=>{const out=[];const cases=[[0,'mid',0,'d'],[0,'mid',2,'g'],[0,'mid',3,'g'],[0,.99,0,'f'],[3,.05,0,'d'],[3,.05,5,'g'],[1,'mid',4,'d'],[4,'mid',4,'d'],[5,'mid',5,'d'],[5,'mid',2,'g']];
 for(const [z,pp,dz,exp] of cases){const E=mg228._pk([{id:'a',nome:'A'},{id:'b',nome:'B'}],'t');const sh=E.teams[0].sh[0],B=mg228._band(sh.r,z,E.bg0);const pw=pp==='mid'?(B.g0+B.g1)/2:pp;E.act('b',{t:'dive',z:(dz+1)%6});E.act('b',{t:'dive',z:dz});E.act('a',{t:'shot',z,p:pw});E.act('a',{t:'shot',z:(z+1)%6,p:pw});out.push(E.last.res===exp?'ok':'FALHOU '+[z,pp,dz,exp,E.last.res].join(' '))}const E2=mg228._pk([{id:'a',nome:'A'},{id:'b',nome:'B'}],'t');E2.act('a',{t:'shot',z:0,p:.5});out.push(E2.ch[0]&&!E2.last?'ok':'FALHOU chute antes do goleiro');return out});
console.log('regras pênaltis',reg.join(','));
// pênaltis contra o bot
await p.evaluate(()=>{mg228.open('penaltis');mg228.bot()});await p.waitForTimeout(400);await p.screenshot({path:'/tmp/shot/k228_0.png'});
for(let k=0;k<200;k++){const st=await p.evaluate(()=>{const v=mg228._g().E.view();return {fim:v.fim,ph:v.ph,n:v.n}});if(st.fim)break;
 if(st.ph==='pick'){const z=await p.$('.pk228 .z:not([disabled])');if(z){await z.click({force:true}).catch(()=>{});await p.waitForTimeout(350);await p.evaluate(()=>mg228.kick())}}
 await p.waitForTimeout(400);if(k===6)await p.screenshot({path:'/tmp/shot/k228_1.png'})}
const kv=await p.evaluate(()=>{const v=mg228._g().E.view();return {fim:v.fim,win:v.win,k:v.k.length,last:v.last&&v.last.res}});console.log('pênaltis',JSON.stringify(kv));await p.screenshot({path:'/tmp/shot/k228_fim.png'});
// escalação contra o bot: acerta 3 da rodada
await p.evaluate(()=>{mg228.open('escalacao');mg228.bot()});await p.waitForTimeout(400);
const nm=await p.evaluate(()=>{const E=mg228._g().E;return E.R[0].x.slice(0,3).map(x=>x[2])});
for(const n of nm){await p.fill('#es228',n.split(' ').slice(-1)[0]);await p.press('#es228','Enter');await p.waitForTimeout(150)}
await p.waitForTimeout(300);console.log('escalação',nm,'achados',await p.$$eval('.pt228 .p.ok',x=>x.length),'pontos',await p.evaluate(()=>mg228._g().E.view().pts.me));
await p.screenshot({path:'/tmp/shot/e228.png'});
// 2.0.36: só Brasileirão (campeões, marcantes, vices) — todas as rodadas vêm do chip e o placar mostra time-base quando não há súmula
const bra=await p.evaluate(()=>{const D=JSON.parse(localStorage.getItem('sacas.mg228')||'{}');D.escC=['bra'];localStorage.setItem('sacas.mg228',JSON.stringify(D));mg228.open('escalacao');const btn=[...document.querySelectorAll('.b228')].find(b=>/Brasileirão/.test(b.textContent));mg228.bot();const E=mg228._g().E;return {chip:btn&&btn.textContent,r:E.R.map(m=>m.t+' '+m.y+' '+m.c+(m.tb?' tb':'')),ok:E.R.every(m=>m.b)}});
console.log('brasileirão',JSON.stringify(bra));if(!bra.ok)throw new Error('rodada fora do chip bra');
for(let k=0;k<12;k++){const t=await p.evaluate(()=>{mg228.open('escalacao');mg228.bot();return !!mg228._g().E.R[0].tb});if(t)break}await p.waitForTimeout(300);
console.log('topo',await p.textContent('.top228 span'));await p.screenshot({path:'/tmp/shot/e228_bra.png'});
// tema claro
await p.evaluate(()=>{document.documentElement.dataset.tema='claro'});await p.screenshot({path:'/tmp/shot/e228_claro.png'});
await p.evaluate(()=>{page='home';render()});await p.waitForTimeout(300);await p.screenshot({path:'/tmp/shot/home228.png',fullPage:false});
console.log('errs',er);await b.close()})();
