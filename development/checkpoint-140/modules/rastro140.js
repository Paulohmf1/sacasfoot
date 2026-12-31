/* 1.4 — Rastro: descubra o jogador pelos clubes da carreira. 1x1, primeiro a 5. A cada escudo, 20 s para os dois chutarem ao mesmo tempo:
   os dois acertam = anulado; só um acerta = ponto dele; ninguém = aparece o próximo clube. Contra um bot (aqui mesmo) ou online (servidor de salas). */
(function(){
const DB=window.RASTRO_DB;if(!DB)return;
const SRV='https://tadesacas-salas.nossavi.workers.dev',GOAL=5,STEP=20000;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const nz=s=>String(s||'').normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/-/g,' ').replace(/[^a-z0-9 ]/g,'').replace(/\s+/g,' ').trim();
const CM=(f,w)=>'https://commons.wikimedia.org/wiki/Special:FilePath/'+encodeURIComponent(f)+'?width='+w;
const LV={facil:{n:'Fácil',min:90,d:'Os craques que todo mundo conhece.'},medio:{n:'Médio',min:65,d:'Mais nomes e carreiras mais longas.'},dificil:{n:'Difícil',min:0,d:'Todo o banco: '+DB.players.length+' jogadores.'}};
const NAMES=DB.players.map((p,i)=>({i,n:p[0],k:nz(p[0]),f:p[1]})).sort((a,b)=>b.f-a.f);
let V=null,BT=null,RT=null,TIMERS=[];const clearT=()=>{TIMERS.forEach(clearTimeout);TIMERS=[]};
const pick=a=>a[Math.floor(Math.random()*a.length)];
function hue(s){let h=0;for(const c of s)h=(h*31+c.charCodeAt(0))%360;return h}
function crest(c,big){const [n,logo,y]=c,ini=n.split(/\s+/).filter(w=>w.length>2||/^[A-Z]/.test(w)).slice(0,2).map(w=>w[0]).join('').toUpperCase()||n.slice(0,2).toUpperCase();
 return '<div class="cr140'+(big?' big':'')+'"><span class="cb140" style="--h:'+hue(n)+'">'+(logo?'<img src="'+esc(/^https:\/\//.test(logo)?logo:CM(logo,big?160:112))+'" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.remove()">':'')+'<i>'+esc(ini)+'</i></span><b>'+esc(n)+'</b>'+(y?'<small>desde '+esc(y)+'</small>':'')+'</div>'}
/* 1.6 — rastro de exemplo (um craque do nível fácil, troca a cada dia) para a página inicial e a tela de entrada */
function sample(){const L=DB.players.map((p,i)=>[p,i]).filter(([p])=>p[1]>=90&&p[6].filter(c=>DB.clubs[c]&&DB.clubs[c][1]).length>=4);if(!L.length)return null;const d=Math.floor(Date.now()/864e5);const [p]=L[d%L.length];return p[6].map((c,j)=>[DB.clubs[c][0],DB.clubs[c][1],p[7][j]]).filter(c=>c[1]).slice(0,4)}
const logoUrl=(l,w)=>/^https:\/\//.test(l)?l:CM(l,w);
function artHTML(){const t=sample();if(!t)return '<i></i><i></i><i></i><b>?</b>';return t.slice(0,3).map(c=>'<i><img src="'+esc(logoUrl(c[1],80))+'" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.remove()"></i><em>›</em>').join('')+'<b>?</b>'}
function sideHTML(){const t=sample();if(!t)return '';return '<div class="sd140"><h3>Como fica na partida</h3><div class="sdt140">'+t.map((c,j)=>'<div class="sdr140" style="--d:'+(j*.12)+'s">'+crest(c)+'</div>').join('')+'</div><p class="hs090">Cada escudo abre na ordem da carreira, com 20 segundos para os dois chutarem. Você não vê o palpite do rival até o escudo fechar.</p></div>'}
/* ---------- estado local (contra o bot) ---------- */
function deckOf(lvl){const min=LV[lvl].min;return DB.players.map((p,i)=>[p,i]).filter(([p])=>p[1]>=min).map(x=>x[1]).sort(()=>Math.random()-.5)}
function solo(lvl){clearT();V={mode:'bot',phase:'play',lvl,deck:deckOf(lvl),pts:{me:0,op:0},names:{me:'Você',op:'Bot Matador'},round:0,cur:null,winner:null};next()}
function next(){const S=V;clearT();if(!S.deck.length)S.deck=deckOf(S.lvl);S.round++;const pi=S.deck.shift();S.cur={pi,step:0,end:Date.now()+STEP,g:{},done:false,res:null};botPlan();draw();TIMERS.push(setTimeout(resolve,STEP))}
/* o bot decide uma vez por escudo (chance cresce a cada clube e com a fama do jogador); o mesmo sorteio vale quando você pula o tempo */
function botPlan(){const S=V,c=S.cur,P=DB.players[c.pi],len=P[6].length,fame=Math.min(1,P[1]/160),skill={facil:.85,medio:.75,dificil:.65}[S.lvl];
 const p=Math.min(.92,(.08+.6*(c.step+1)/len+.28*fame)*skill),t=2500+Math.random()*14500,r=Math.random();
 c.bot={step:c.step,act:()=>{if(!V||V!==S||c.done||c.g.op||c.step!==c.bot.step)return;if(r<p)guess('op',P[0]);else if(r<p+.35)guess('op',NAMES[Math.floor(Math.random()*Math.min(400,NAMES.length))].n);else c.g.op={txt:'(não chutou)',ok:false,pass:1}}};
 TIMERS.push(setTimeout(()=>c.bot.act(),t))}
function skip(){const c=V?.cur;if(!V||V.mode!=='bot'||!c||c.done)return;
 /* 1.9.1: o que estiver escrito no campo conta como chute antes de pular (antes o texto não enviado era descartado) */
 const inp=document.getElementById('rg140'),t=inp&&inp.value.trim();if(t&&!c.g.me)guess('me',t);
 clearT();if(!c.g.op&&c.bot)c.bot.act();clearT();if(!c.done){draw();TIMERS.push(setTimeout(resolve,650))}}
function guess(who,txt){const c=V.cur;if(!c||c.done||c.g[who])return;txt=String(txt||'').trim().slice(0,60);if(!txt)return;c.g[who]={txt,ok:DB.players[c.pi][8].includes(nz(txt))};
 if(c.g.me&&c.g.op){clearT();TIMERS.push(setTimeout(resolve,700))}draw()}
function resolve(){const S=V,c=S.cur;if(!c||c.done)return;const P=DB.players[c.pi],right=['me','op'].filter(k=>c.g[k]?.ok);c.prev=c.prev||[];c.prev.push({step:c.step,g:{...c.g}});
 if(right.length===2)c.res={kind:'anulado',txt:'Os dois acertaram no mesmo escudo: ponto anulado.'};
 else if(right.length===1){S.pts[right[0]]++;c.res={kind:'ponto',who:right[0],txt:(right[0]==='me'?'Você acertou':S.names.op+' acertou')+' e marca o ponto.'}}
 else if(c.step+1<P[6].length){c.step++;c.g={};c.end=Date.now()+STEP;botPlan();draw();TIMERS.push(setTimeout(resolve,STEP));return}
 else c.res={kind:'ninguem',txt:'Ninguém acertou.'};
 c.done=true;const w=Object.entries(S.pts).find(([,v])=>v>=GOAL);if(w){S.winner=w[0];S.phase='over'}else TIMERS.push(setTimeout(next,6500));draw()}
/* 2.0.18 — sem cola: sair da tela (outra aba, outra janela, app minimizado) durante um escudo conta como erro naquele escudo */
let AW=null;
function awayHit(){try{if(typeof page==='undefined'||page!=='r140'||!V||V.phase!=='play')return;const m=model(),c=m&&m.cur;if(!c||c.done||c.my)return;
 if(V.mode==='bot'){const cc=V.cur;if(!cc||cc.g.me)return;cc.g.me={txt:'(saiu da tela)',ok:false,away:1};if(cc.g.op){clearT();TIMERS.push(setTimeout(resolve,700))}draw()}else ON.send({t:'away'})}catch(e){}}
document.addEventListener('visibilitychange',()=>{if(document.hidden)awayHit()});
window.addEventListener('blur',()=>{clearTimeout(AW);AW=setTimeout(()=>{if(!document.hasFocus())awayHit()},1500)});
window.addEventListener('focus',()=>clearTimeout(AW));
/* modelo de tela comum aos dois modos */
function model(){if(!V)return null;if(V.mode==='bot'){const c=V.cur,P=c&&DB.players[c.pi];return {phase:V.phase,names:V.names,pts:V.pts,round:V.round,winner:V.winner,
  cur:c&&{step:c.step,end:c.end,done:c.done,res:c.res,clubs:P[6].slice(0,c.done?99:c.step+1).map((k,i)=>[...DB.clubs[k],P[7][i]]),more:!c.done&&c.step+1<P[6].length,ans:c.done?{n:P[0],img:P[5],pos:P[3],c:P[4]}:null,my:c.g.me||null,op:c.g.op?(c.done||c.g.me?c.g.op:(c.g.op.pass?null:{hid:1})):null}}}
 return V.view}
/* ---------- online ---------- */
const ON={pid(){let p='';try{p=localStorage.getItem('sacas.pid')||''}catch(e){}if(!/^[a-f0-9]{16}$/.test(p)){p=[...crypto.getRandomValues(new Uint8Array(8))].map(b=>b.toString(16).padStart(2,'0')).join('');try{localStorage.setItem('sacas.pid',p)}catch(e){}}return p},
 nome(){try{return localStorage.getItem('sacas.nome')||''}catch(e){return ''}},
 send(o){const w=V?.ws;if(w&&w.readyState===1)w.send(JSON.stringify(o))},
 async create(){const n=ON.nome();if(!n){V0.err='Escreva seu nome primeiro.';draw();return}try{const r=await fetch(SRV+'/salas',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({jogo:'rastro'})});const j=await r.json();if(!j.code)throw new Error(j.error||'erro');ON.connect(j.code)}catch(e){V0.err='Não deu para criar a sala ('+e.message+').';draw()}},
 connect(code,t=0){clearT();const old=V?.ws;if(old){old.onclose=null;try{old.close()}catch(e){}}const ws=new WebSocket(SRV.replace('https','wss')+'/salas/'+code+'/ws?pid='+ON.pid()+'&nome='+encodeURIComponent(ON.nome()||'Jogador'));ws.addEventListener('open',()=>{const t=window.CT224&&CT224.tok();if(t)try{ws.send(JSON.stringify({t:'auth',tok:t}))}catch(e){}});
  V={mode:'on',ws,code,phase:'lobby',view:null,st:null};draw();
  ws.onmessage=e=>{let m;try{m=JSON.parse(e.data)}catch(x){return}if(m.t==='msg'){typeof toast==='function'&&toast(m.msg);return}if(m.t==='st')ON.apply(m)};
  ws.onopen=()=>{V.tries=0;try{history.replaceState(null,'',location.pathname+'?sala='+code)}catch(e){}};
  ws.onclose=()=>{if(!V||V.ws!==ws||V.left)return;const n=(V.tries||t)+1;if(n>8||!V.st){V0.err=V.st?'Conexão perdida com a sala.':'Sala não encontrada ou cheia (o Rastro é 1x1).';V=null;draw();return}V.tries=n;setTimeout(()=>{if(V&&V.mode==='on')ON.connect(code,n)},1500*n)};
  clearInterval(ON.hb);ON.hb=setInterval(()=>ON.send({t:'ping'}),25000)},
 apply(st){const off=st.now-Date.now(),me=st.me,op=st.people.find(p=>p.pid!==me),cur=st.cur;V.st=st;V.phase=st.phase;
  V.view={phase:st.phase,names:{me:'Você',op:op?.nome||'Aguardando…'},pts:{me:st.pts?.[me]||0,op:op?st.pts?.[op.pid]||0:0},round:st.round,winner:st.winner?(st.winner===me?'me':'op'):null,
   cur:cur&&{step:cur.step,end:cur.end-off,done:cur.done,res:cur.res&&{...cur.res,who:cur.res.who?(cur.res.who===me?'me':'op'):null,txt:cur.res.kind==='ponto'?((cur.res.who===me?'Você':op?.nome||'Rival')+' acertou e marca o ponto.'):cur.res.txt},clubs:cur.clubs,more:cur.more,ans:cur.ans,my:cur.g[me]||null,op:op&&cur.g[op.pid]?(cur.g[op.pid].hid?{hid:1}:cur.g[op.pid]):null}};
  const ae=document.activeElement,typing=ae&&ae.id==='rg140';if(typing&&V.lastStep===cur?.step+'|'+st.round&&!cur?.done){paintSoft();return}V.lastStep=cur?.step+'|'+st.round;draw()}};
const V0={err:''};
/* ---------- telas ---------- */
function ring(){const el=document.querySelector('.tm140');const m=model();if(!el||!m?.cur)return;const c=m.cur,left=c.done?0:Math.max(0,(c.end-Date.now())/1000),s=Math.ceil(left),fg=el.querySelector('.fg'),t=el.querySelector('strong');
 if(fg){fg.style.strokeDashoffset=(327*(1-Math.min(1,left/20))).toFixed(1);fg.classList.toggle('hot',s<=5)}const tx=c.done?'✓':String(s).padStart(2,'0');if(t&&t.textContent!==tx)t.textContent=tx}
(function loop(){try{if(typeof page!=='undefined'&&page==='r140')ring()}catch(e){}requestAnimationFrame(loop)})();
function sugg(q){q=nz(q);if(q.length<2)return [];const a=[],b=[];for(const x of NAMES){if(x.k.startsWith(q)||x.k.split(' ').some(w=>w.startsWith(q)))a.push(x);else if(x.k.includes(q))b.push(x);if(a.length>=6)break}return [...a,...b].slice(0,6)}
function paintSoft(){const m=model(),el=document.getElementById('st140');if(el&&m)el.innerHTML=status(m)}
function status(m){const c=m.cur;if(!c)return '';const mine=c.my?'<span class="'+(c.done||c.op?(c.my.ok?'ok':'no'):'')+'">Você: '+esc(c.my.txt)+(c.done||c.op&&!c.op.hid?(c.my.ok?' ✓':' ✗'):'')+'</span>':'<span class="wt">Você ainda não chutou</span>';
 const op=c.op?(c.op.pass&&(c.done||c.my)?'<span class="wt">'+esc(m.names.op)+' não chutou</span>':c.op.hid?'<span class="wt">'+esc(m.names.op)+' já chutou</span>':'<span class="'+(c.op.ok?'ok':'no')+'">'+esc(m.names.op)+': '+esc(c.op.txt)+(c.op.ok?' ✓':' ✗')+'</span>'):'<span class="wt">'+esc(m.names.op)+' pensando…</span>';return mine+op}
function setupView(){const lv=V0.lvl||'facil',nome=ON.nome();
 return '<section class="r140">'+'<div class="lh110"><button class="bk089" onclick="r140.exit()">← Início</button><div><small class="ey091">MINIGAME</small><h1 class="lg090">Rastro</h1><p>Os escudos aparecem um por vez, na ordem da carreira. A cada clube, 20 segundos para chutar quem é o jogador, ao mesmo tempo que o rival. Os dois acertaram no mesmo escudo? Anula. Só um acertou? Ponto dele. Ninguém? Vem o próximo clube. Quem fizer '+GOAL+' primeiro vence.</p><p class="ac140">Sem cola: trocar de aba ou de janela, ou minimizar, durante um escudo conta como erro naquele escudo.</p></div></div>'+
 '<div class="rx140"><div><h3>Nível</h3><div class="sg110">'+Object.entries(LV).map(([k,l])=>'<button class="'+(lv===k?'on':'')+'" onclick="r140.lvl(\''+k+'\')"><b>'+l.n+'</b><small>'+l.d+'</small></button>').join('')+'</div>'+
 '<div class="rm140"><div class="mk110"><h3>Contra o bot</h3><p class="hs090">Treine aqui mesmo contra o Bot Matador. Ele demora mais nos nomes difíceis e erra às vezes.</p><button class="go089" onclick="r140.solo()">Jogar contra o bot</button></div>'+
 '<div class="mk110"><h3>Online, 1x1 com um amigo</h3><input id="rn140" aria-label="Seu nome" maxlength="18" placeholder="Seu nome" value="'+esc(nome)+'" onchange="r140.nome(this.value)"><button class="go089" onclick="r140.create()">Criar sala</button><form class="rj140" onsubmit="event.preventDefault();r140.join(this.c.value)"><input name="c" aria-label="Código da sala" maxlength="6" placeholder="CÓDIGO" autocapitalize="characters"><button>Entrar</button></form></div></div>'+
 (V0.err?'<p class="hn110">'+esc(V0.err)+'</p>':'')+'</div>'+sideHTML()+'</div><p class="hs090 rf140">Trajetórias montadas a partir do Wikidata (clubes com data de início, sem seleções nem categorias de base); escudos dos clubes pelo Wikimedia Commons e pela Wikipédia.</p></section>'}
function lobbyView(){const st=V.st;if(!st)return '<section class="r140"><div class="cd089"><h2>Conectando…</h2></div></section>';const host=st.host===st.me,link=location.origin+location.pathname+'?sala='+st.code;
 return '<section class="r140"><div class="lh110"><button class="bk089" onclick="r140.leave()">← Sair da sala</button><div><small class="ey091">RASTRO · SALA ONLINE</small><h1 class="lg090 on110c">'+esc(st.code)+'</h1><p>Mande o código ou o link para o seu adversário. '+(host?'Você escolhe o nível e começa.':'Quem criou a sala escolhe o nível e começa.')+'</p><button class="ps110" onclick="s100.copy(\''+esc(link)+'\')">Copiar link da sala</button><p class="ac140">Sem cola: trocar de aba ou de janela, ou minimizar, durante um escudo conta como erro naquele escudo.</p></div></div>'+
 '<div class="rx140"><div><h3>Nível</h3><div class="sg110">'+Object.entries(LV).map(([k,l])=>'<button class="'+(st.cfg.lvl===k?'on':'')+'" '+(host?'':'disabled')+' onclick="r140.olvl(\''+k+'\')"><b>'+l.n+'</b><small>'+l.d+'</small></button>').join('')+'</div></div>'+
 '<div class="rs110"><b>Jogadores</b>'+st.people.map(p=>'<span><small>'+(p.pid===st.host?'★ ':'')+(p.on?'● ':'○ ')+'</small><em>'+esc(p.nome)+(window.SEL228?SEL228(p.sel):'')+(p.pid===st.me?' (você)':'')+'</em></span>').join('')+(st.people.length<2?'<span><small>○</small><em>esperando o rival…</em></span>':'')+(host?'<button class="go089" '+(st.people.length<2?'disabled':'')+' onclick="r140.ostart()">Começar</button>':'<p class="hs090">Esperando quem criou a sala começar…</p>')+'</div></div></section>'}
function playView(){const m=model(),c=m.cur;if(!c)return '<section class="r140"><div class="cd089"><h2>Sorteando o jogador…</h2></div></section>';
 const sc='<div class="sc140"><div class="'+(c.res?.who==='me'?'up':'')+'"><small>'+esc(m.names.me)+'</small><strong>'+m.pts.me+'</strong></div><em>primeiro a '+GOAL+'</em><div class="'+(c.res?.who==='op'?'up':'')+'"><small>'+esc(m.names.op)+'</small><strong>'+m.pts.op+'</strong></div></div>';
 const trail='<div class="tr140">'+c.clubs.map((x,i)=>(i?'<span class="ar140">→</span>':'')+crest(x,i===c.clubs.length-1&&!c.done)).join('')+(c.more?'<span class="ar140">→</span><div class="cr140 q"><span class="cb140"><i>?</i></span><b>próximo clube</b></div>':'')+'</div>';
 const box=c.done?'<div class="rv140">'+'<div><small>ERA</small><h2>'+esc(c.ans?.n||'')+'</h2><p>'+esc([c.ans?.pos,c.ans?.c].filter(Boolean).join(' · '))+'</p><p class="rr140 '+(c.res?.kind||'')+'">'+esc(c.res?.txt||'')+'</p>'+(m.phase==='over'?'':(V.mode==='bot'?'<button class="ps110 nx140" onclick="r140.next()">Próximo jogador →</button>':'<small class="hs090">Próximo jogador em instantes…</small>'))+'</div></div>'
  :(c.my?'':'<form class="gf140" onsubmit="event.preventDefault();r140.go(this.q.value)"><input id="rg140" name="q" autocomplete="off" placeholder="Quem é o jogador?" oninput="r140.sg(this.value)" autofocus><button class="primary">Chutar</button></form><div class="sgl140" id="sg140"></div>');
 if(m.phase==='over'&&V&&!V.rc230&&window.MG230){V.rc230=1;try{MG230.rec('r140',{r:m.winner==='me'?'w':'l',op:m.pts.op,score:m.pts.me,on:V.mode!=='bot'})}catch(e){}}const over=m.phase==='over'?'<div class="cd089 ov140"><small>FIM DE JOGO</small><h2>'+(m.winner==='me'?'Você venceu!':esc(m.names.op)+' venceu')+'</h2><p class="sc140s">'+m.pts.me+' × '+m.pts.op+'</p><button class="go089" onclick="r140.again()">Jogar de novo</button><button class="ps110" onclick="r140.home()">Voltar</button></div>':'';
 return '<section class="r140 pl140"><div class="tp140"><button class="bk089" onclick="'+(V.mode==='on'?'r140.leave()':'r140.home()')+'">← Sair</button><b>RASTRO · Jogador '+m.round+'</b></div>'+sc+over+
  (V.mode==='bot'&&!c.done?'<div class="sk140"><button onclick="r140.skip()" title="Encerra o tempo deste escudo agora; o bot ainda dá o chute dele">⏩ Pular tempo</button></div>':'')+'<div class="bd140"><div class="tm140 tm110"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="52" class="bg"/><circle cx="60" cy="60" r="52" class="fg"/></svg><div><strong>20</strong><small>segundos</small></div></div>'+trail+'</div>'+box+'<div class="st140" id="st140">'+status(m)+'</div></section>'}
function draw(){if(typeof page==='undefined'||page!=='r140'||!view)return;const ae=document.activeElement,keep=ae&&ae.id==='rg140'?ae.value:null;
 view.innerHTML=!V?setupView():V.mode==='on'&&V.phase==='lobby'?lobbyView():playView();ring();if(keep!=null){const i=document.getElementById('rg140');if(i){i.value=keep;i.focus();r140.sg(keep)}}}
window.r140={open(){page='r140';V=V&&V.mode==='on'?V:null;scrollTo(0,0);draw()},home(){clearT();if(V?.mode==='on')return r140.leave();V=null;draw()},exit(){r140.leave(true);page='home';render()},
 lvl(k){V0.lvl=k;draw()},nome(v){try{localStorage.setItem('sacas.nome',String(v||'').trim().slice(0,18))}catch(e){}},
 solo(){solo(V0.lvl||'facil')},again(){if(V?.mode==='on')return ON.send({t:'start'});solo(V.lvl)},
 go(t){if(!V)return;if(V.mode==='bot')guess('me',t);else ON.send({t:'guess',txt:t})},
 sg(q){const el=document.getElementById('sg140');if(!el)return;el.innerHTML=sugg(q).map(x=>'<button onclick="r140.go(\''+esc(x.n).replace(/'/g,"\\'")+'\')">'+esc(x.n)+'</button>').join('')},
 create(){const i=document.getElementById('rn140');if(i)r140.nome(i.value);V0.err='';ON.create()},
 join(c){const i=document.getElementById('rn140');if(i)r140.nome(i.value);c=String(c||'').toUpperCase().replace(/[^A-Z0-9]/g,'');V0.err='';if(!ON.nome()){V0.err='Escreva seu nome primeiro.';draw();return}if(c.length!==6){V0.err='O código tem 6 letras.';draw();return}page='r140';ON.connect(c)},
 olvl(k){ON.send({t:'cfg',cfg:{lvl:k}})},ostart(){ON.send({t:'start'})},
 _op(t){guess('op',t)},_away(){awayHit()},skip(){skip()},next(){if(V?.mode==='bot'&&V.cur?.done&&V.phase!=='over')next()},_res(){resolve()},leave(silent){clearT();if(V?.mode==='on'){V.left=true;try{V.ws.close()}catch(e){}try{history.replaceState(null,'',location.pathname)}catch(e){}}clearInterval(ON.hb);V=null;if(!silent)draw()},st(){return V},db:DB};
/* cartão na página inicial */
const rd=render;render=function(){const r=rd.apply(this,arguments);try{if(page==='home'){const mg=view.querySelector('.mg91');if(mg&&!mg.querySelector('.ras140')){
 mg.insertAdjacentHTML('beforeend','<button class="m91 ras140" onclick="r140.open()"><span class="mv91"><span class="rt140a">'+artHTML()+'</span></span><span class="mt91"><small>MINIGAME · 1x1</small><b>Rastro</b><span>Escudo por escudo, descubra o jogador pela carreira antes do bot ou de um amigo. Primeiro a 5.</span></span></button>')}}}catch(e){}return r};
try{if(typeof page!=='undefined'&&page==='home')render()}catch(e){}
})();
