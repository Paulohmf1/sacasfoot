// 2.0.28: os três jogos online com duas pessoas, no servidor de salas real. Uso: node on228.cjs <url>
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const U=process.argv[2];const er=[];
async function pg(n){const c=await b.newContext({viewport:{width:1280,height:860}});const p=await c.newPage();p.on('pageerror',e=>er.push(n+': '+e.message));await p.goto(U);await p.waitForTimeout(2500);await p.evaluate(x=>{localStorage.setItem('sacas.nome',x)},n);return p}
const A=await pg('Ana'),B=await pg('Beto');
for(const jogo of ['velha','penaltis','escalacao']){
 await A.evaluate(j=>{mg228.open(j);mg228.v('on')},jogo);await A.evaluate(()=>mg228.create());await A.waitForTimeout(2500);
 const code=await A.evaluate(()=>document.querySelector('.code228')?.textContent);console.log(jogo,'sala',code);
 await B.evaluate(([j,c])=>{mg228.open(j);mg228.join(c)},[jogo,code]);await B.waitForTimeout(2500);
 await A.evaluate(()=>mg228.start());await A.waitForTimeout(3000);
 const gv=await B.evaluate(()=>{const g=mg228._g();return g&&g.vw?{jogo:g.vw.jogo,pl:g.vw.players.map(p=>p.nome)}:null});console.log(' convidado vê',JSON.stringify(gv));
 if(jogo==='velha'){ // quem tiver a vez responde certo
  for(let k=0;k<4;k++){for(const P of [A,B]){await P.evaluate(()=>{const g=mg228._g(),v=g.E?g.E.view():g.vw,me=v.players.findIndex(p=>p.id===g.me);if(v.fim||v.turn!==me)return;const I=mg228._ix(),c=v.b.findIndex(x=>!x);const e=I.L.find(e=>I.has(e,v.rows[Math.floor(c/3)])&&I.has(e,v.cols[c%3])&&!v.b.some(b=>b&&b.n===e.n));mg228.cell(c);document.getElementById('an228').value=e.n;mg228.send()});await P.waitForTimeout(1500)}}
  console.log(' casas marcadas (A,B):',await A.evaluate(()=>mg228._g().E.view().b.filter(Boolean).length),await B.evaluate(()=>mg228._g().vw.b.filter(Boolean).length),'log B:',await B.evaluate(()=>mg228._g().vw.log[0]))}
 if(jogo==='penaltis'){for(let k=0;k<4;k++){for(const P of [A,B]){await P.evaluate(()=>{const z=document.querySelector('.pk228 .z:not([disabled])');if(z)z.click()});await P.waitForTimeout(400);await P.evaluate(()=>mg228.kick())}await A.waitForTimeout(4500)}
  console.log(' cobranças:',await A.evaluate(()=>mg228._g().E.view().k.length),await B.evaluate(()=>mg228._g().vw.k.length));await B.screenshot({path:'/tmp/shot/k228_on.png'})}
 if(jogo==='escalacao'){const names=await A.evaluate(()=>mg228._g().E.view&&mg228._g().E.R[0].x.map(x=>x[2]));
  await B.evaluate(n=>{const e=document.getElementById('es228');e.value=n;mg228.guess()},names[0]);await B.waitForTimeout(1500);
  await A.evaluate(n=>{const e=document.getElementById('es228');e.value=n;mg228.guess()},names[1]);await A.waitForTimeout(1500);
  console.log(' pontos vistos pelo convidado:',await B.evaluate(()=>JSON.stringify(mg228._g().vw.pts)),'achados',await B.$$eval('.pt228 .p.ok',x=>x.length));await B.screenshot({path:'/tmp/shot/e228_on.png'})}
 await A.evaluate(()=>mg228.back());await B.evaluate(()=>mg228.back());await A.waitForTimeout(800)}
console.log('errs',er);await b.close()})();
