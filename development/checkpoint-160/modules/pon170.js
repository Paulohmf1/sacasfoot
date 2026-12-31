/* 1.7 — Placar Perfeito online: sala de 2 a 8 pessoas no servidor de salas. Todos recebem a mesma semente (mesmos sorteios),
   cada um monta o XI no próprio navegador (s89.online) e o resultado volta para a sala, que mostra a classificação. */
(function(){
if(!window.s89)return;
const SRV='https://tadesacas-salas.nossavi.workers.dev';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const CN={copa48:'Copa do Mundo 2026',copa:'Copa do Mundo até 2022',ucl:'Champions League',lib:'Libertadores',mun:'Mundial de Clubes',bra:'Brasileirão',eng:'Premier League',esp:'La Liga',ger:'Bundesliga',arg:'Campeonato Argentino'};
const MODES=[['classic','Clássico','vê a força de cada jogador'],['almanaque','Almanaque','às cegas: só nome e posição']],DIFFS=[['facil','Fácil','5 re-sorteios'],['normal','Normal','3 re-sorteios'],['dificil','Difícil','1 re-sorteio']];
let V=null,E={err:''},PEND=null;
const pid=()=>{let p='';try{p=localStorage.getItem('sacas.pid')||''}catch(e){}if(!/^[a-f0-9]{16}$/.test(p)){p=[...crypto.getRandomValues(new Uint8Array(8))].map(b=>b.toString(16).padStart(2,'0')).join('');try{localStorage.setItem('sacas.pid',p)}catch(e){}}return p};
const nome=()=>{try{return localStorage.getItem('sacas.nome')||''}catch(e){return ''}};
const setNome=v=>{try{localStorage.setItem('sacas.nome',String(v||'').trim().slice(0,18))}catch(e){}};
const send=o=>{const w=V?.ws;if(w&&w.readyState===1){w.send(JSON.stringify(o));return true}return false};
const key=st=>'sala:'+st.code+':'+st.seed;
const cmp=(x,y)=>(y.perfect-x.perfect)||(y.champ-x.champ)||(y.w-x.w)||(x.l-y.l)||((y.gf-y.ga)-(x.gf-x.ga))||(y.ovr-x.ovr);
function rank(people){return people.filter(p=>p.res).slice().sort((a,b)=>cmp(a.res,b.res))}
function connect(code,t=0){const old=V?.ws;if(old){old.onclose=null;try{old.close()}catch(e){}}
 const ws=new WebSocket(SRV.replace('https','wss')+'/salas/'+code+'/ws?pid='+pid()+'&nome='+encodeURIComponent(nome()||'Técnico'));ws.addEventListener('open',()=>{const t=window.CT224&&CT224.tok();if(t)try{ws.send(JSON.stringify({t:'auth',tok:t}))}catch(e){}});
 V={ws,code,st:V&&V.code===code?V.st:null,tries:t};draw();
 ws.onmessage=e=>{let m;try{m=JSON.parse(e.data)}catch(x){return}if(m.t==='msg'){typeof toast==='function'?toast(m.msg):alert(m.msg);return}if(m.t==='st')apply(m)};
 ws.onopen=()=>{V.tries=0;try{history.replaceState(null,'',location.pathname+'?sala='+code)}catch(e){}};
 ws.onclose=()=>{if(!V||V.ws!==ws||V.left)return;const n=(V.tries||t)+1;if(n>8||!V.st){E.err=V.st?'Conexão perdida com a sala.':'Sala não encontrada, cheia ou já começou.';V=null;draw();return}V.tries=n;setTimeout(()=>{if(V&&V.code===code)connect(code,n)},1500*n)};
 clearInterval(V.hb);V.hb=setInterval(()=>send({t:'ping'}),25000)}
function apply(st){const prev=V.st;V.st=st;
 if(PEND&&PEND.k===key(st)&&st.phase==='play'){const me=st.people.find(p=>p.pid===st.me);if(me&&!me.res)send({t:'res',res:PEND.res});PEND=null}
 const me=st.people.find(p=>p.pid===st.me);
 // rodada nova: quem está na sala vai direto montar o time
 if(st.phase==='play'&&(!prev||prev.phase!=='play'||prev.round!==st.round)&&me&&!me.res&&typeof page!=='undefined'&&page==='p170'){go();return}
 draw()}
function go(){const st=V?.st;if(!st||st.phase!=='play')return;const cur=s89.cur&&s89.cur();if(cur&&cur.daily===key(st)&&cur.phase!=='done'){s89.resume();return}s89.online(st.cfg,st.seed,st.code)}
function seg(k,list,cur,host){return '<div class="sg110">'+list.map(([v,n,d])=>'<button class="'+(cur===v?'on':'')+'" '+(host?'':'disabled')+' onclick="p170.cfg(\''+k+'\',\''+v+'\')"><b>'+n+'</b>'+(d?'<small>'+d+'</small>':'')+'</button>').join('')+'</div>'}
function resTxt(r){return r.perfect?'Placar perfeito':r.champ?'Campeão':(r.pos?r.pos+'º lugar':'Eliminado')}
function entryView(){return '<section class="p170"><div class="lh110"><button class="bk089" onclick="s89.open()">← Placar Perfeito</button><div><small class="ey091">PLACAR PERFEITO · ONLINE</small><h1 class="lg090">Jogar com amigos</h1><p>Todo mundo da sala recebe os mesmos sorteios. Cada um monta o seu XI e simula; no fim, a sala mostra quem fez a melhor campanha. De 2 a 8 pessoas.</p></div></div>'+
 '<div class="rm140 pe170"><div class="mk110"><h3>Criar sala</h3><input id="pn170" aria-label="Seu nome" maxlength="18" placeholder="Seu nome" value="'+esc(nome())+'" onchange="p170.nome(this.value)"><button class="go089" onclick="p170.create()">Criar sala</button></div>'+
 '<div class="mk110"><h3>Entrar com código</h3><form class="rj140" onsubmit="event.preventDefault();p170.join(this.c.value)"><input name="c" aria-label="Código da sala" maxlength="6" placeholder="CÓDIGO" autocapitalize="characters"><button>Entrar</button></form><p class="hs090">O código tem 6 letras. Quem criou a sala pode mandar o link também.</p></div></div>'+
 (E.err?'<p class="hn110">'+esc(E.err)+'</p>':'')+'</section>'}
function roomView(){const st=V.st;if(!st)return '<section class="p170"><div class="cd089"><h2>Conectando…</h2></div></section>';
 const host=st.host===st.me,me=st.people.find(p=>p.pid===st.me),link=location.origin+location.pathname+'?sala='+st.code,c=st.cfg,R=rank(st.people);
 const ppl='<div class="pl170">'+st.people.map(p=>{const r=p.res;return '<div class="'+(p.pid===st.me?'me':'')+'"><b>'+esc(p.nome)+(window.SEL228?SEL228(p.sel):'')+(p.pid===st.host?' <small>dono</small>':'')+(p.pid===st.me?' <small>você</small>':'')+'</b><span>'+(st.phase==='lobby'?(p.on?'na sala':'saiu'):r?esc(resTxt(r))+' · '+r.w+'-'+r.l:(p.on?'montando o time…':'saiu'))+'</span></div>'}).join('')+'</div>';
 const table=R.length?'<h3>Classificação'+(st.phase==='play'?' parcial':'')+'</h3><div class="rk170">'+R.map((p,i)=>{const r=p.res;return '<div class="'+(i===0&&st.phase==='done'?'w':'')+(p.pid===st.me?' me':'')+'"><strong>'+(i+1)+'º</strong><span><b>'+esc(p.nome)+(window.SEL228?SEL228(p.sel):'')+'</b><small>'+esc(resTxt(r))+' · '+r.w+'V '+r.d+'E '+r.l+'D · gols '+r.gf+'–'+r.ga+' · overall '+r.ovr+'</small>'+(r.xi&&r.xi.length?'<em>'+r.xi.map(esc).join(', ')+'</em>':'')+'</span></div>'}).join('')+'</div>':'';
 const top='<div class="lh110"><button class="bk089" onclick="p170.leave()">← Sair da sala</button><div><small class="ey091">PLACAR PERFEITO · SALA ONLINE</small><h1 class="lg090 on110c">'+esc(st.code)+'</h1><p>'+(st.phase==='lobby'?'Mande o código ou o link para quem vai jogar. '+(host?'Você escolhe a competição e começa.':'Quem criou a sala escolhe a competição e começa.'):st.phase==='play'?esc(CN[c.ck]||c.ck)+' · rodada '+st.round+'. Monte o seu time; a classificação fecha quando todos terminarem.':'Rodada '+st.round+' encerrada.')+'</p><button class="ps110" onclick="s100.copy(\''+esc(link)+'\')">Copiar link da sala</button></div></div>';
 let body='';
 if(st.phase!=='play'){
  if(st.phase==='done'&&R.length){try{const kk=st.code+':'+st.round;if(window.MG230&&window.__p230!==kk&&R.some(p=>p.pid===st.me)){window.__p230=kk;const tie=R[1]&&!cmp(R[0].res,R[1].res),top=R.filter(p=>!cmp(p.res,R[0].res)).some(p=>p.pid===st.me);MG230.rec('p170',{r:top?(tie?'d':'w'):'l',on:true})}}catch(e){}}if(st.phase==='done'&&R.length)body+='<div class="wn170"><small>'+(R[1]&&!cmp(R[0].res,R[1].res)?'EMPATE NA RODADA '+st.round:'VENCEDOR DA RODADA '+st.round)+'</small><b>'+(R[1]&&!cmp(R[0].res,R[1].res)?R.filter(p=>!cmp(p.res,R[0].res)).map(p=>esc(p.nome)).join(' e '):esc(R[0].nome))+'</b><span>'+esc(resTxt(R[0].res))+' · '+R[0].res.w+'-'+R[0].res.l+'</span></div>'+table;
  body+='<div class="rx140"><div><h3>Competição</h3><div class="sg110 cp170">'+Object.entries(CN).map(([k,n])=>'<button class="'+(c.ck===k?'on':'')+'" '+(host?'':'disabled')+' onclick="p170.cfg(\'ck\',\''+k+'\')"><b>'+n+'</b></button>').join('')+'</div><h3>Modo</h3>'+seg('mode',MODES,c.mode,host)+'<h3>Dificuldade</h3>'+seg('diff',DIFFS,c.diff,host)+
   (host?'<button class="go089" '+(st.people.length<2?'disabled':'')+' onclick="p170.start()">'+(st.phase==='done'?'Jogar outra rodada →':'Começar →')+'</button>'+(st.people.length<2?'<p class="hs090">Precisa de pelo menos mais uma pessoa na sala.</p>':''):'<p class="hs090">Esperando o dono da sala começar.</p>')+'</div><div><h3>Na sala</h3>'+ppl+'</div></div>'+(st.phase==='done'?'':table)}
 else{body+='<div class="rx140"><div>'+(me&&!me.res?'<div class="mk110"><h3>Sua vez</h3><p class="hs090">Os mesmos sorteios para todo mundo. Escolha formação e estilo, monte o XI e simule.</p><button class="go089" onclick="p170.go()">Montar meu time →</button></div>':'<div class="mk110"><h3>Você terminou</h3><p class="hs090">Esperando os outros terminarem.</p>'+(host?'<button onclick="p170.fim()">Encerrar a rodada agora</button>':'')+'</div>')+table+'</div><div><h3>Na sala</h3>'+ppl+'</div></div>'}
 return '<section class="p170">'+top+body+'</section>'}
function draw(){if(typeof page==='undefined'||page!=='p170'||!view)return;view.innerHTML=V?roomView():entryView()}
window.p170={open(){page='p170';document.querySelectorAll('[data-page]').forEach(b=>b.classList.remove('active'));scrollTo(0,0);E.err='';draw()},
 nome(v){setNome(v);if(V)send({t:'nome',nome:nome()})},
 async create(){const i=document.getElementById('pn170');if(i)setNome(i.value);E.err='';if(!nome()){E.err='Escreva seu nome primeiro.';draw();return}
  try{const r=await fetch(SRV+'/salas',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({jogo:'placar'})});const j=await r.json();if(!j.code)throw new Error(j.error||'erro');connect(j.code)}catch(e){E.err='Não deu para criar a sala ('+e.message+').';draw()}},
 join(c){const i=document.getElementById('pn170');if(i)setNome(i.value);c=String(c||'').toUpperCase().replace(/[^A-Z0-9]/g,'');E.err='';if(!nome()){page='p170';E.err='Escreva seu nome e entre de novo com o código '+c+'.';draw();return}if(c.length!==6){E.err='O código tem 6 letras.';draw();return}page='p170';connect(c)},
 cfg(k,v){send({t:'cfg',cfg:{[k]:v}})},start(){send({t:'start'})},fim(){send({t:'fim'})},go,
 leave(){if(V){V.left=true;clearInterval(V.hb);try{V.ws.close()}catch(e){}}V=null;try{history.replaceState(null,'',location.pathname)}catch(e){}draw()},
 /* chamado pelo Placar quando a campanha da sala termina */
 result(S,o){const res={...o,xi:(S.xi||[]).filter(Boolean).map(p=>p.n),card:''};const k=S.daily;if(V&&V.st&&key(V.st)===k&&send({t:'res',res}))return;
  PEND={k,res};const code=String(k).split(':')[1];if(!V||V.code!==code||!V.ws||V.ws.readyState>1)connect(code)},
 st(){return V&&V.st},_pend(){return PEND},ok:false};
/* o cartão "Online com amigos" só aparece quando o servidor de salas já tem o Placar */
fetch(SRV+'/saude').then(r=>r.json()).then(j=>{if((j.jogos||[]).includes('placar')){p170.ok=true;try{if(typeof page!=='undefined'&&page==='s89'&&document.querySelector('.day090')&&!document.querySelector('.on170'))s89.lobby()}catch(e){}}}).catch(()=>{});
})();
