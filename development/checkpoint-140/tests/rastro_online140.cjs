// Rastro online no servidor real: sala, os dois chutam, anulado/ponto/próximo clube, placar até 5.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const mk=async(w,n)=>{const c=await b.newContext({viewport:{width:w,height:900}});const p=await c.newPage();p.er=[];p.on('pageerror',e=>p.er.push(e.message));await p.goto('file://'+process.argv[2]);await p.waitForTimeout(1500);await p.evaluate(n=>{localStorage.setItem('sacas.nome',n);r140.open()},n);return p};
const A=await mk(1366,'Paulo'),B=await mk(390,'Amigo');
await A.evaluate(()=>r140.create());await A.waitForFunction(()=>r140.st()?.st?.code,null,{timeout:15000});const code=await A.evaluate(()=>r140.st().st.code);
await B.evaluate(c=>r140.join(c),code);await A.waitForFunction(()=>r140.st().st.people.length===2,null,{timeout:15000});
await A.evaluate(()=>r140.olvl('facil'));await A.waitForTimeout(400);await A.screenshot({path:'o/ro_lobby.png'});
await A.evaluate(()=>r140.ostart());await A.waitForFunction(()=>r140.st().phase==='play'&&r140.st().view?.cur,null,{timeout:20000});await B.waitForFunction(()=>r140.st().view?.cur,null,{timeout:20000});
await A.waitForTimeout(500);await A.screenshot({path:'o/ro_play_A.png'});await B.screenshot({path:'o/ro_play_B.png',fullPage:true});
const leak=await B.evaluate(()=>JSON.stringify(r140.st().st.cur).includes('"ans":{'));console.log('nome vaza antes?',leak);
/* rodada 1: A chuta errado, B chuta errado -> próximo clube */
await A.evaluate(()=>r140.go('Nome Errado'));const seen=await B.evaluate(async()=>{await new Promise(r=>setTimeout(r,800));return r140.st().view.cur.op});console.log('B vê o chute de A:',JSON.stringify(seen));
await B.evaluate(()=>r140.go('Outro Errado'));await A.waitForFunction(()=>r140.st().view.cur.step===1,null,{timeout:8000});console.log('passou para o 2º clube');
/* A acerta sozinho (usa o banco local para saber o nome só no teste) */
const ans=await A.evaluate(()=>{const cl=r140.st().view.cur.clubs.map(c=>c[0]).join('>');const P=r140.db.players.find(p=>p[6].slice(0,2).map(k=>r140.db.clubs[k][0]).join('>')===cl);return P&&P[0]});
await A.evaluate(n=>r140.go(n),ans);await B.evaluate(()=>r140.go('Errei'));await A.waitForFunction(()=>r140.st().view.cur.done,null,{timeout:8000});
const r1=await A.evaluate(()=>({pts:r140.st().view.pts,res:r140.st().view.cur.res,ans:r140.st().view.cur.ans?.n}));console.log('rodada 1',JSON.stringify(r1),'(resposta',ans,')');
await A.screenshot({path:'o/ro_reveal_A.png'});
assert.equal(r1.pts.me,1);assert.deepEqual(A.er,[]);assert.deepEqual(B.er,[]);console.log('OK rastro online');await b.close()})();
