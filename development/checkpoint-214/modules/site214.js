/* 2.1.4 — revisão do site (pedido do Paulo, 27/12): guia atualizado, menu com Managers e Minigames,
   página Managers com os dois jogos, Saves sem LoL/Valorant nem recado técnico, textos da página inicial,
   versão abre as atualizações. Só mexe na casca do site; os jogos ficam como estão. */
(function(){
if(typeof render!=='function'||typeof view==='undefined')return;
const aside=document.querySelector('aside');

/* ---------- guia "Como jogar" ---------- */
try{
 HELP56.inicio.s=[
  ['O que é o Tá de Sacas','Dois managers, o <b>Sacasfoot</b> (futebol) e o <b>CS Manager</b> (Counter-Strike 2), e quatro jogos rápidos de futebol. Roda no navegador e tem instalador para Windows.'],
  ['Menu do topo','<b>Início</b> mostra todos os jogos. <b>Managers</b> abre o Sacasfoot e o CS Manager. <b>Minigames</b> reúne os jogos rápidos. <b>Saves</b> guarda as carreiras e o backup. No celular, o menu abre pelo botão ☰. Para ver se há versão nova, toque no número da versão, na página inicial.'],
  ['Onde ficam os saves','Tudo é salvo automaticamente neste navegador, ou no computador se você usa o instalador. O site e o instalador têm saves separados. Limpar os dados do navegador apaga as carreiras, então baixe um backup em <b>Saves</b> antes.'],
  ['Instaladores','O Sacasfoot e o CS Manager têm instalador próprio para Windows, que se atualiza sozinho ao abrir, sem perder os saves. Na primeira instalação pode aparecer “O Windows protegeu o computador”: clique em <b>Mais informações</b> e depois em <b>Executar assim mesmo</b>.']];
 HELP56.mini.s=[
  ['Placar Perfeito','Craques de todas as épocas saem no sorteio e você monta o XI. A meta é vencer todos os jogos da competição escolhida: Copa do Mundo, Champions, Libertadores, Mundial de Clubes ou uma liga. Numa sala com amigos, todos recebem o mesmo sorteio. Cada jogador mostra as posições em que jogou naquela Copa (ou na carreira, nos clubes). Viu uma posição faltando? Em Relatar › Posição de jogador você vota, e ela entra no jogo quando 5 pessoas diferentes concordam e elas são pelo menos metade de quem votou naquele jogador. Para mudar alguém de vaga, toque nele e depois numa vaga amarela. Na tela do Placar ficam o desafio do dia com o ranking de hoje, o seu álbum, a artilharia e os recordes.'],
  ['Leilão','Antes de começar, escolha a liga, a formação e a variante (defensiva, equilibrada ou ofensiva). Cada técnico tem R$ 100 para disputar o elenco atual da liga lance a lance, contra bots ou com amigos. Depois vem o campeonato ao vivo: o jeito de atacar (laterais, meio, bola longa ou contra-ataque) e de marcar (pressão alta, bloco médio ou bloco baixo) pesa no resultado. Pênaltis só no mata-mata. As campanhas terminadas ficam no seu histórico, na tela inicial do Leilão.'],
  ['Rastro','Os escudos da carreira de um jogador aparecem um por vez. Quem acertar o nome marca o ponto; se os dois acertarem no mesmo escudo, o ponto é anulado. Vence quem chegar a 5, contra o bot ou contra um amigo. Trocar de aba ou de janela, ou minimizar, durante um escudo conta como erro naquele escudo.'],
  ['Da Base ao Topo','Crie um atleta de futebol, Counter-Strike ou basquete, escolha entre as propostas dos clubes e jogue a carreira temporada a temporada.'],
  ['Salas online','No Placar Perfeito, no Leilão e no Rastro, toque em <b>Criar sala</b> e mande o código de 6 letras para os amigos. Quem recebe digita o código para entrar. A sala fica aberta por 6 horas.']];
 const sf=HELP56.fm&&HELP56.fm.s&&HELP56.fm.s[0];if(sf)sf[1]=sf[1].replace('Em <b>Carreira</b>','Em <b>Managers</b>').replace('Em Carreira','Em Managers');
 const h56=help56;help56=function(){const r=h56.apply(this,arguments);try{syncNav();view.querySelectorAll('.hg56 button').forEach(b=>{if(/Abrir a Carreira/.test(b.textContent))b.textContent='Abrir o Sacasfoot'});view.querySelector('.hh56 p')&&(view.querySelector('.hh56 p').textContent='Escolha o jogo:');mark()}catch(e){}return r};
}catch(e){}

/* ---------- menu: Managers, Minigames; Atualizações sai do menu e fica no número da versão ---------- */
let upd=null;
function navFix(){try{if(!aside)return;
 const mgr=aside.querySelector('button[data-page="managers"]');if(mgr&&mgr.textContent!=='Managers')mgr.textContent='Managers';
 if(mgr&&!aside.querySelector('button[data-page="mg214"]')){const b=document.createElement('button');b.dataset.page='mg214';b.textContent='Minigames';b.onclick=()=>mg214();mgr.after(b)}
 [...aside.querySelectorAll('button')].forEach(b=>{if(b.textContent.trim()==='Atualizações'&&b.style.display!=='none'){upd=b;b.style.display='none'}});
 const sig=[...aside.querySelectorAll('button')].filter(b=>b.style.display!=='none').map(b=>b.textContent).join('|');if(sig!==navFix.sig){navFix.sig=sig;aside.classList.toggle('n214')}
}catch(e){}}
window.upd214=function(){if(upd)upd.click()};

/* páginas da casca com o visual do site (fonte, tema claro/escuro) */
const SHELL={managers:1,saves:1,help56:1,mg214:1};
function mark(){try{const pg=typeof page==='string'?page:'';document.documentElement.classList.toggle('pg214',!!SHELL[pg]);if(SHELL[pg])document.documentElement.classList.add('mg140')}catch(e){}}

/* pega um pedaço da página inicial já montada (cartões dos jogos ou dos minigames) */
function fromHome(sel){const keep=page;page='home';let node=null;try{RD.call(window);home();node=view.querySelector(sel)}catch(e){}page=keep;return node}

window.mg214=function(){try{if(typeof esStop==='function')esStop()}catch(e){}
 const mg=fromHome('.mg91');page='mg214';
 view.innerHTML='<div class="h91 p214"><div class="hd214"><h1>Minigames</h1><p>Partidas rápidas de futebol, sozinho ou com amigos numa sala online.</p></div></div>';
 if(mg)view.querySelector('.p214').appendChild(mg);
 view.querySelector('.p214').insertAdjacentHTML('beforeend','<p class="nt214">Para jogar com amigos, abra o jogo, toque em <b>Criar sala</b> e mande o código de 6 letras. <button class="lk214" onclick="help56(\'mini\')">Como funciona cada um</button></p>');
 navFix();mark();syncNav();window.scrollTo(0,0)};

function managers(){if(view.querySelector('.p214m'))return;
 const gg=fromHome('.gg91');page='managers';
 view.innerHTML='<div class="h91 p214 p214m"><div class="hd214"><h1>Managers</h1><p>As carreiras ficam salvas no aparelho, com três espaços de save em cada jogo.</p></div></div>';
 if(gg)view.querySelector('.p214').appendChild(gg);
 view.querySelector('.p214').insertAdjacentHTML('beforeend','<p class="nt214"><button class="lk214" onclick="go(\'saves\')">Ver carreiras salvas e backup</button> · <button class="lk214" onclick="help56(\'fm\')">Guia do Sacasfoot</button> · <button class="lk214" onclick="help56(\'cs\')">Guia do CS Manager</button></p>')}

function saves(){try{
 view.querySelectorAll('button').forEach(b=>{const oc=b.getAttribute('onclick')||'';const lv=oc.match(/esOpen\('(lol|val)'\)/);if(lv){let has=false;try{has=!!localStorage.getItem('sacas.05.es.'+lv[1])}catch(e){}if(has){b.classList.add('kp214');b.textContent=lv[1]==='lol'?'LoL Manager':'Valorant Manager'}else b.remove()}else if(/esOpen\('cs'\)/.test(oc)&&b.textContent.trim()==='CS2')b.textContent='CS Manager'});
 view.querySelectorAll('h2').forEach(h=>{if(h.textContent.trim()==='E-sports e carreira individual')h.textContent='Outras carreiras';
  if(h.textContent.trim()==='Resultados'){const pn=h.nextElementSibling;if(pn&&/Nenhuma partida concluída/.test(pn.textContent)){pn.remove();h.remove()}else h.textContent='Histórico dos desafios antigos'}});
 view.querySelectorAll('p.hint').forEach(p=>{if(/armazenamento anterior/.test(p.textContent))p.textContent='As carreiras ficam guardadas neste navegador. Antes de limpar os dados do navegador, baixe um backup logo abaixo.'});
}catch(e){}}

function home(){try{const h=view.querySelector('.h91');if(!h||h.dataset.s214)return;h.dataset.s214=1;
 const p=h.querySelector('.hl91>p');if(p)p.textContent='Dois managers, de futebol e de Counter-Strike 2, e minigames para jogar sozinho ou com amigos numa sala online. Grátis, no navegador ou no Windows.';
 const cs=[...h.querySelectorAll('.gg91>*')].find(x=>/CS Manager/.test(x.textContent));
 if(cs){const li=cs.querySelectorAll('li');const T=['7 torneios por temporada, do CCT Europe ao Major','Semanas de treino, scrim e bootcamp entre os torneios','Papéis de IGL, Entry e AWP e química entre os jogadores'];if(li.length===3)li.forEach((x,i)=>{const t=[...x.childNodes].reverse().find(n=>n.nodeType===3&&n.textContent.trim());if(t)t.textContent=T[i];else x.textContent=T[i]})}
 const sm=[...h.querySelectorAll('.sh91 small')].find(x=>/Partidas curtas/.test(x.textContent));if(sm)sm.textContent='Sozinho ou com amigos numa sala online';
 const db=[...h.querySelectorAll('.m91')].find(x=>/Da Base ao Topo/.test(x.textContent));const ds=db&&db.querySelector('.mt91>span');if(ds)ds.textContent='Crie um atleta de futebol, Counter-Strike ou basquete, escolha entre as propostas dos clubes e jogue a carreira temporada a temporada.';
 const d=h.querySelector('.d91>div>span');if(d)d.innerHTML='<span>Instalador próprio, que se atualiza sozinho. Windows 10 ou 11, cerca de 85 MB.</span><span>Se aparecer “O Windows protegeu o computador”, clique em “Mais informações” e depois em “Executar assim mesmo”.</span><span>Os saves do site e do aplicativo ficam separados. Para levar a carreira, use Saves › Baixar backup.</span>';
 if(d)d.classList.add('dl214');
}catch(e){}}

function verHook(){try{const h=view.querySelector('.h91');if(!h||!upd)return;
 const vb=h.querySelector('.v100 b');if(vb&&upd){vb.classList.add('vb214');vb.setAttribute('role','button');vb.tabIndex=0;vb.title='Ver atualizações';vb.onclick=upd214;vb.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();upd214()}}}
 const fv=h.querySelector('.f91>span');if(fv&&upd&&!fv.querySelector('button')){const t=fv.textContent;fv.innerHTML='<button class="lk214" onclick="upd214()" title="Ver atualizações">'+t+'</button>'}

}catch(e){}}
function syncNav(){try{const nv=document.querySelector('.bar92 .nv92');if(!nv)return;const pg=typeof page==='string'?page:'';
 const want=pg==='home'?'Início':pg==='saves'?'Saves':pg==='help56'?'Como jogar':/^(s89|s100|r140|p170|mg214|v228|k228|e228)$/.test(pg)?'Minigames':pg?'Managers':'Início';
 [...nv.children].forEach(x=>{const on=x.textContent.trim()===want;if(x.classList.contains('on')!==on)x.classList.toggle('on',on)})}catch(e){}}
window.sync214=syncNav;

const RD=render;
render=function(){const r=RD.apply(this,arguments);try{navFix();
 if(page==='managers')managers();else if(page==='saves')saves();else if(page==='home'){home();verHook()}
 mark();syncNav();setTimeout(syncNav,0)}catch(e){console.warn('site214',e)}return r};
navFix();mark();try{render()}catch(e){}
let lastP='',lastN=0;setInterval(()=>{try{const n=aside?aside.querySelectorAll('button').length:0;if(n!==lastN){lastN=n;const had=!!upd;navFix();if(!had&&upd&&page==='home'){render()}}
 const pg=typeof page==='string'?page:'';if(pg!==lastP){lastP=pg;mark()}syncNav();if(pg==='home')verHook()}catch(e){}},400);
try{const nv=document.querySelector('.bar92 .nv92');if(nv)new MutationObserver(()=>{if(typeof page==='string'&&(page==='mg214'||page==='managers'||page==='help56'||/^(s89|s100|r140|p170|v228|k228|e228)$/.test(page))){const want=page==='managers'?'Managers':page==='help56'?'Como jogar':'Minigames';const on=[...nv.children].filter(x=>x.classList.contains('on')).map(x=>x.textContent.trim());if(on.length!==1||on[0]!==want)syncNav()}}).observe(nv,{subtree:true,childList:true,attributes:true,attributeFilter:['class']})}catch(e){}
})();
/* 2.0.23 — Relatar › Posição de jogador: busca o jogador do Placar, mostra as posições que o jogo usa e deixa votar nas que faltam.
   Regra no servidor: um voto por IP por jogador e posição; a posição entra com 5 pessoas diferentes e pelo menos metade de quem votou no jogador.
   Goleiro só vira goleiro; jogador de linha nunca vira goleiro; só setores vizinhos (defesa↔meio↔ataque). */
(function(){
if(!window.fb100)return;
const API='https://tadesacas-salas.nossavi.workers.dev/posicoes',SL=['GOL','LD','ZAG','LE','VOL','MC','MEI','MD','ME','PD','CA','PE'],SEC={GOL:'G',LD:'D',ZAG:'D',LE:'D',VOL:'M',MC:'M',MEI:'M',MD:'M',ME:'M',PD:'F',CA:'F',PE:'F'},NEAR={G:'G',D:'DM',M:'DMF',F:'MF'};
const NOME={GOL:'Goleiro',LD:'Lateral direito',ZAG:'Zagueiro',LE:'Lateral esquerdo',VOL:'Volante',MC:'Meia central',MEI:'Meia ofensivo',MD:'Meia direita',ME:'Meia esquerda',PD:'Ponta direita',CA:'Centroavante',PE:'Ponta esquerda'},SN={G:'Goleiro',D:'Defesa',M:'Meio-campo',F:'Ataque'};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const nz=s=>String(s).normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
let IDX=null,SEL=null;
function idx(){if(IDX)return IDX;IDX=new Map();let D;try{D=PP90}catch(e){return IDX}
 const add=(n,g,ok,ctx)=>{const k=nz(n);if(!k)return;let e=IDX.get(k);if(!e){e={k,n,g:new Set(),ok:new Set(),ctx:[]};IDX.set(k,e)}e.g.add(g);if(ok&&ok[0]!=='~')ok.split(',').forEach(x=>x&&e.ok.add(x));if(ctx&&!e.ctx.includes(ctx)&&e.ctx.length<4)e.ctx.push(ctx)};
 try{for(const [y,ts] of Object.entries(D.wc.cups))for(const t of ts)for(const p of t[3])add(p[2],p[1],p[5],t[0]+' '+y)}catch(e){}
 try{const P=D.cl.players,club=new Map();for(const c of Object.values(D.cl.comps))for(const cl of c.clubs)for(const [y,row] of Object.entries(cl.s))for(const [pi] of row){const L=club.get(pi)||[];if(!L.includes(cl.n)&&L.length<3){L.push(cl.n);club.set(pi,L)}}
  P.forEach((p,i)=>add(p[0],p[1],p[2],(club.get(i)||[]).join(', ')))}catch(e){}
 return IDX}
function search(q){q=nz(q);if(q.length<2)return [];const a=[],b=[];for(const e of idx().values()){if(e.k.startsWith(q)||e.k.split(' ').some(w=>w.startsWith(q)))a.push(e);else if(e.k.includes(q))b.push(e);if(a.length>=8)break}return [...a,...b].slice(0,8)}
function allow(e){const g=[...e.g].join('');return SL.filter(s=>g.includes('G')?(g==='G'?s==='GOL':true):s!=='GOL').filter(s=>[...g].some(x=>NEAR[x].includes(SEC[s])))}
function body(){return '<div class="pv223"><label class="fbl100">Qual jogador?<input id="pvq223" maxlength="60" autocomplete="off" placeholder="Digite o nome, ex.: Ruud Gullit" oninput="fb223.q(this.value)"></label><div class="pvl223" id="pvl223"></div><div id="pvs223"></div>'+
 '<p class="fbi100">Votam contas Ouro, Platina e Diretoria. Uma posição entra no jogo quando <b>5 contas diferentes</b> votam nela e elas são <b>pelo menos metade</b> de quem votou naquele jogador. Cada conta vota uma vez por posição e marca até 4 por jogador; uma conexão (IP) só vale por uma conta em cada jogador. Goleiro só vira goleiro, e só valem setores vizinhos.</p></div>'}
async function pick(k){const e=idx().get(k);if(!e)return;SEL=e;const box=document.getElementById('pvs223');document.getElementById('pvl223').innerHTML='';document.getElementById('pvq223').value=e.n;
 box.innerHTML='<p class="fbi100">Carregando votos…</p>';let t={votos:{},votantes:0,aprovadas:[],meus:[]};try{t=await (await fetch(API+'?k='+encodeURIComponent(k),{headers:window.CT224&&CT224.tok()?{Authorization:'Bearer '+CT224.tok()}:{}})).json()}catch(x){}
 const cur=[...e.ok].sort((a,b)=>SL.indexOf(a)-SL.indexOf(b)),A=allow(e),mine=new Set(t.meus||[]);
 box.innerHTML='<div class="pvc223"><b>'+esc(e.n)+'</b><small>'+esc(e.ctx.join(' · '))+'</small><p>No jogo hoje: '+(cur.length?cur.map(x=>'<i class="pt220">'+x+'</i>').join(' '):esc([...e.g].map(g=>SN[g]).join(' / ')))+((t.aprovadas||[]).length?' · aprovadas pelos votos: '+t.aprovadas.map(x=>'<i class="pt220 ap223">'+x+'</i>').join(' '):'')+'</p>'+
  '<p class="fbl100">Em que posições ele realmente jogava? <small>(marque as que faltam)</small></p><div class="pvp223">'+A.map(s=>{const v=(t.votos||{})[s]||0,m=mine.has(s);return '<button type="button" class="'+(m?'on dn':'')+'" '+(m?'disabled title="Você já votou nessa"':'')+' data-s="'+s+'" onclick="fb223.t(this)"><b>'+s+'</b><small>'+NOME[s]+'</small>'+(v?'<em>'+v+' voto'+(v>1?'s':'')+'</em>':'')+'</button>'}).join('')+'</div>'+
  '<p class="fbi100">'+(t.votantes||0)+' pessoa'+((t.votantes||0)===1?'':'s')+' já votaram neste jogador'+(Object.keys(t.sugestoes||{}).length?' · '+Object.values(t.sugestoes).reduce((a,b)=>a+b,0)+' sugestão(ões)':'')+'.</p>'+acc223()+'</div>'}
function acc223(){const c=window.CT224&&CT224.conta();if(!c)return '<p class="fbi100 wn223">Para votar, <button type="button" class="lk214" onclick="fb100.close();CT224.open(\'entrar\')">entre na sua conta</button>.</p>';if(c.vota)return '<p class="fbi100">Seu nível: '+esc(c.nivel)+'. O seu voto conta.</p>';const b=document.getElementById('fbs100');if(b)b.textContent='Enviar sugestão';return '<p class="fbi100 wn223">Seu nível: '+esc(c.nivel)+'. Só Ouro, Platina e Diretoria votam; a sua marcação vai como sugestão para a administração.</p>'}
async function send(){const m=document.querySelector('#fb100 .fbm100'),b=document.getElementById('fbs100');if(!SEL){m.textContent='Escolha o jogador na lista.';return}
 const pos=[...document.querySelectorAll('.pvp223 button.on:not(.dn)')].map(x=>x.dataset.s);if(!pos.length){m.textContent='Marque pelo menos uma posição.';return}
 b.disabled=true;m.textContent='Enviando…';try{const r=await fetch(API,{method:'POST',headers:{'content-type':'application/json',...(window.CT224&&CT224.tok()?{Authorization:'Bearer '+CT224.tok()}:{})},body:JSON.stringify({k:SEL.k,pos})});const j=await r.json();
  if(j.ok){document.querySelector('#fb100 .fbb100').innerHTML='<div class="fbok100"><b>'+(j.sugestao?'Sugestão enviada, obrigado!':'Voto registrado, obrigado!')+'</b><p>'+esc(SEL.n)+': '+pos.join(', ')+'. '+(j.aprovadas&&j.aprovadas.length?'Já aprovadas pelos votos: '+j.aprovadas.join(', ')+'.':'Ainda não bateu a regra (5 pessoas e metade dos votos no jogador).')+'</p><button type="button" class="primary" onclick="fb100.close()">Fechar</button></div>'}
  else{m.textContent=j.error||'Não deu para votar agora.';b.disabled=false}}catch(e){m.textContent='Sem conexão com o servidor. Tente de novo quando estiver online.';b.disabled=false}}
window.fb223={q(v){const el=document.getElementById('pvl223');if(!el)return;SEL=null;document.getElementById('pvs223').innerHTML='';el.innerHTML=search(v).map(e=>'<button type="button" onclick="fb223.pick(\''+e.k.replace(/'/g,"\\'")+'\')"><b>'+esc(e.n)+'</b><small>'+esc(e.ctx.slice(0,3).join(' · '))+'</small></button>').join('')||(nz(v).length>=2?'<p class="fbi100">Nenhum jogador do Placar com esse nome.</p>':'')},pick,t(b){b.classList.toggle('on')},send};
const O=fb100.open,K=fb100.kind,S=fb100.send;let MODE='';
fb100.open=function(kind){O.call(this,kind==='posicao'?'bug':kind);const g=document.querySelector('#fb100 .fbk100');if(g&&!g.querySelector('[data-k223]'))g.insertAdjacentHTML('beforeend','<button type="button" role="radio" data-k223="1" aria-checked="false" onclick="fb100.kind(\'posicao\')">Posição de jogador</button>');MODE='';if(kind==='posicao')fb100.kind('posicao')};
fb100.kind=function(k){const box=document.querySelector('#fb100 .fbb100');if(!box)return;
 if(k==='posicao'){MODE='p';K.call(this,'__');box.querySelectorAll('.fbk100 button').forEach(x=>{const on=!!x.dataset.k223;x.classList.toggle('on',on);x.setAttribute('aria-checked',on)});
  box.querySelectorAll('.fbl100,.fbp100,.pv100,.fbb100>.fbi100').forEach(x=>{if(!x.closest('.pv223'))x.style.display='none'});if(!box.querySelector('.pv223'))box.querySelector('.fbk100').insertAdjacentHTML('afterend',body());const s=document.getElementById('fbs100');if(s)s.textContent='Votar';setTimeout(()=>document.getElementById('pvq223')?.focus(),30)}
 else{MODE='';box.querySelector('.pv223')?.remove();box.querySelectorAll('.fbl100,.fbp100,.pv100,.fbb100>.fbi100').forEach(x=>x.style.display='');const s=document.getElementById('fbs100');if(s)s.textContent='Enviar';box.querySelector('[data-k223]')?.classList.remove('on');K.call(this,k)}};
fb100.send=function(){return MODE==='p'?send():S.apply(this,arguments)};
})();
/* 2.0.24 — contas: e-mail e senha (com código de recuperação) ou Google; níveis Bronze/Prata/Ouro/Platina; painel da administração.
   O token da sessão fica só neste aparelho (sacas.conta). Senha nunca fica no aparelho nem vai para o servidor das salas em texto guardado. */
(function(){
const API='https://tadesacas-salas.nossavi.workers.dev',GID='760824975479-1sfp4shiin4nodjqtneqj05e7pmio8en.apps.googleusercontent.com',K='sacas.conta';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let C=null;try{C=JSON.parse(localStorage.getItem(K)||'null')}catch(e){}
const save=()=>{try{C?localStorage.setItem(K,JSON.stringify(C)):localStorage.removeItem(K)}catch(e){}};
async function req(path,body,method){const h={'Content-Type':'application/json'};if(C&&C.token)h.Authorization='Bearer '+C.token;const r=await fetch(API+path,{method:method||(body?'POST':'GET'),headers:h,body:body?JSON.stringify(body):undefined});const j=await r.json().catch(()=>({error:'resposta inválida'}));if(j.error&&/entre na sua conta/.test(j.error)&&C){C=null;save();btn()}return j}
const COR={Bronze:'#b0793f',Prata:'#9ca3af',Ouro:'#ffc400',Platina:'#7dd3fc',Diretoria:'#a78bfa',Fundador:'#a78bfa',Bloqueado:'#f87171'};
const badge=n=>'<span class="nv224" style="--c:'+(COR[n]||'#888')+'">'+esc(n)+'</span>';
function btn(){const rt=document.querySelector('.bar92 .rt92');if(!rt)return;let b=rt.querySelector('.ct224');if(!b){rt.insertAdjacentHTML('afterbegin','<button type="button" class="ct224" onclick="CT224.open()"></button>');b=rt.querySelector('.ct224')}
 b.innerHTML=C&&C.conta?esc(C.conta.apelido)+' '+badge(C.conta.nivel):'Entrar'}
/* 2.0.30 — selo da Diretoria (fundadores do Tá de Sacas), visível para todos ao lado do nome */
window.SEL228=sel=>sel==='Diretoria'?' <span class="nv224 sl230" style="--c:#a78bfa" title="Diretoria do Tá de Sacas">Diretoria</span>':'';
window.CT224={tok:()=>C&&C.token||'',conta:()=>C&&C.conta||null,open,close,req,refresh};
async function refresh(){if(!C||!C.token)return null;const j=await req('/conta/eu');if(j&&j.id){C.conta=j;save();btn()}return C&&C.conta}
let V='entrar',MSG='',RC='';
function close(){document.getElementById('ct224m')?.remove()}
function open(v){close();V=v||(C&&C.token?'conta':'entrar');MSG='';const d=document.createElement('div');d.id='ct224m';d.className='fb100 ct224m';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');
 d.addEventListener('click',e=>{if(e.target===d)close()});document.body.appendChild(d);paint();if(C&&C.token&&V==='conta')refresh().then(paint)}
function head(t){return '<div class="fbt100"><h2>'+t+'</h2><button type="button" class="x100" aria-label="Fechar" onclick="CT224.close()">×</button></div>'}
function google(){return '<div class="gg224" id="gg224"><small>Carregando o botão do Google…</small></div>'}
function loadG(){const el=document.getElementById('gg224');if(!el)return;const go=()=>{try{const G=window.google;G.accounts.id.initialize({client_id:GID,callback:r=>CT224.g(r.credential),ux_mode:'popup'});el.innerHTML='';G.accounts.id.renderButton(el,{theme:'outline',size:'large',text:'continue_with',locale:'pt-BR',width:300})}catch(e){el.innerHTML='<small>Login com Google indisponível agora.</small>'}};
 if(window.google&&window.google.accounts)return go();const s=document.createElement('script');s.src='https://accounts.google.com/gsi/client';s.async=true;s.onload=go;s.onerror=()=>{el.innerHTML='<small>Login com Google indisponível agora.</small>'};document.head.appendChild(s)}
const PRIV='<details class="pr224"><summary>Privacidade</summary><p>Guardamos só o necessário para a conta funcionar: apelido, e-mail (se você cadastrar), a senha embaralhada (hash forte, nunca o texto), a data de criação e o que conta para o nível (dias com partida, desafios do dia, partidas online e votos de posição). A conexão (IP) vira um código embaralhado e serve só para evitar votos repetidos. Não vendemos nem compartilhamos dados. Você pode apagar a conta a qualquer momento em Minha conta; tudo dela é removido do servidor.</p><p><button type="button" class="lk214" onclick="CT224.doc(\'privacidade\')">Política de privacidade</button> · <button type="button" class="lk214" onclick="CT224.doc(\'termos\')">Termos de uso</button></p></details>';
const REQN={idade:'dias de conta',dias:'dias jogados',desafios:'desafios do dia',partidas:'partidas online até o fim',rivais:'pessoas diferentes enfrentadas',verificado:'login Google ou e-mail confirmado',votos:'votos decididos',acerto:'acerto nos votos'};
function reqLine(k,need,have){const pct=k==='acerto'?Math.min(100,have/need*100):Math.min(100,have/need*100),ok=have>=need,val=k==='acerto'?Math.round(have*100)+'% de '+Math.round(need*100)+'%':k==='verificado'?(have?'sim':'não'):Math.min(have,need)+' de '+need;
 return '<div class="rq224'+(ok?' ok':'')+'"><span>'+REQN[k]+'</span><em>'+val+'</em><i><b style="width:'+pct.toFixed(0)+'%"></b></i></div>'}
function paint(){const d=document.getElementById('ct224m');if(!d)return;let h='';const m=MSG?'<p class="fbm100 ms224">'+esc(MSG)+'</p>':'';
 if(V==='entrar')h=head('Entrar')+'<p class="fbi100">Conta para votar nas posições do Placar e subir de nível. Jogar continua igual sem conta.</p>'+google()+'<p class="or224">ou com e-mail</p><label class="fbl100">E-mail<input id="ce224" type="email" autocomplete="email" maxlength="200"></label><label class="fbl100">Senha<input id="cs224" type="password" autocomplete="current-password" maxlength="200"></label>'+m+'<div class="fba100"><button type="button" onclick="CT224.v(\'criar\')">Criar conta</button><button type="button" class="primary" onclick="CT224.entrar()">Entrar</button></div><p class="lk224"><button type="button" class="lk214" onclick="CT224.v(\'recuperar\')">Esqueci a senha</button></p>'+PRIV;
 else if(V==='criar')h=head('Criar conta')+google()+'<p class="or224">ou com e-mail</p><label class="fbl100">Apelido<input id="ca224" maxlength="18" autocomplete="nickname"></label><label class="fbl100">E-mail<input id="ce224" type="email" autocomplete="email" maxlength="200"></label><label class="fbl100">Senha <small>(pelo menos 8 caracteres)</small><input id="cs224" type="password" autocomplete="new-password" maxlength="200"></label><p class="fbi100">Você recebe um código de recuperação na hora. Guarde: é ele que troca a senha se você esquecer, até o site poder mandar e-mails.</p>'+m+'<div class="fba100"><button type="button" onclick="CT224.v(\'entrar\')">Já tenho conta</button><button type="button" class="primary" onclick="CT224.criar()">Criar conta</button></div>'+PRIV;
 else if(V==='recuperar')h=head('Trocar a senha')+'<label class="fbl100">E-mail<input id="ce224" type="email" maxlength="200"></label><label class="fbl100">Código de recuperação<input id="cr224" maxlength="20" autocapitalize="characters"></label><label class="fbl100">Nova senha<input id="cs224" type="password" autocomplete="new-password" maxlength="200"></label>'+m+'<div class="fba100"><button type="button" onclick="CT224.v(\'entrar\')">Voltar</button><button type="button" class="primary" onclick="CT224.rec()">Trocar a senha</button></div>';
 else if(V==='codigo')h=head('Guarde o seu código')+'<p class="fbi100">Este é o seu código de recuperação. Ele só aparece agora. Anote ou guarde num lugar seguro: com ele e o seu e-mail você troca a senha.</p><p class="rc224">'+esc(RC)+'</p><div class="fba100"><button type="button" onclick="navigator.clipboard&&navigator.clipboard.writeText(\''+esc(RC)+'\')">Copiar</button><button type="button" class="primary" onclick="CT224.v(\'conta\')">Já guardei</button></div>';
 else if(V==='conta'){const a=C&&C.conta;if(!a){V='entrar';return paint()}const me=a.medidas||{},nx=a.proximo;
  h=head('Minha conta')+'<div class="cc224"><div><b>'+esc(a.apelido)+'</b> '+badge(a.nivel)+(a.fundador&&a.nivel!=='Diretoria'?' '+badge('Diretoria'):'')+'<small>'+esc(a.email||'')+(a.google?' · Google':'')+(a.verificado?' · verificado':'')+'</small></div></div>'+
   '<p class="fbi100">'+(a.vota?'Você vota nas posições dos jogadores do Placar.':'Só Ouro, Platina e Diretoria votam nas posições. No seu nível, a sua marcação vai como sugestão para a administração.')+'</p>'+
   (nx?'<h3 class="h224">Para chegar a '+badge(nx.nome)+'</h3>'+Object.entries(nx.req).map(([k,v])=>reqLine(k,v,me[k]||0)).join(''):'<p class="fbi100">Você está no nível mais alto.</p>')+
   '<details class="pr224"><summary>Como funcionam os níveis</summary><p>Contam só coisas que o servidor confere: idade da conta, dias diferentes com partida real (desafio do dia fechado ou partida online), desafios do dia fechados, partidas online até o fim contra pessoas diferentes e, na Platina, o acerto dos seus votos. Partida offline não conta.</p>'+(a.niveis||[]).filter(x=>Object.keys(x.req).length).map(x=>'<p>'+badge(x.nome)+' '+Object.entries(x.req).map(([k,v])=>(k==='acerto'?Math.round(v*100)+'% de ':k==='verificado'?'':v+' ')+REQN[k]).join(' · ')+'</p>').join('')+'</details>'+
   '<label class="fbl100">Apelido<input id="ca224" maxlength="18" value="'+esc(a.apelido)+'"></label>'+m+
   '<div class="fba100 wr224"><button type="button" onclick="CT224.apelido()">Salvar apelido</button>'+(a.email?'<button type="button" onclick="CT224.codigo()">Novo código de recuperação</button>':'')+(a.admin?'<button type="button" onclick="CT224.v(\'adm\')">Painel da administração</button>':'')+'<button type="button" onclick="CT224.sair()">Sair</button></div>'+
   (a.google?'':'<p class="fbi100">Ligue sua conta Google para conferir a identidade (conta para o Ouro):</p>'+google())+
   '<details class="pr224"><summary>Apagar minha conta</summary><p>Remove a conta e tudo dela do servidor. Escreva APAGAR para confirmar.</p><input id="cx224" maxlength="10"><button type="button" class="dg224" onclick="CT224.apagar()">Apagar conta</button></details>'+PRIV}
 else if(V==='adm')h=head('Administração')+'<div class="fbk100"><button type="button" class="'+(ADM.t==='s'?'on':'')+'" onclick="CT224.at(\'s\')">Sugestões e votos</button><button type="button" class="'+(ADM.t==='c'?'on':'')+'" onclick="CT224.at(\'c\')">Contas</button></div>'+m+'<div id="ad224">Carregando…</div><div class="fba100"><button type="button" onclick="CT224.v(\'conta\')">Voltar</button></div>';
 d.innerHTML='<div class="fbb100 cb224">'+h+'</div>';if(document.getElementById('gg224'))loadG();if(V==='adm')adm()}
const ADM={t:'s'};
async function adm(){const el=document.getElementById('ad224');if(!el)return;
 if(ADM.t==='s'){const j=await req('/adm/sugestoes');if(j.error){el.textContent=j.error;return}el.innerHTML=(j.lista||[]).length?j.lista.map(x=>{const all=[...new Set([...Object.keys(x.votos||{}),...Object.keys(x.sugestoes||{}),...(x.aprovadas||[])])];
  return '<div class="as224"><b>'+esc(x.k)+'</b><small>'+x.votantes+' votante(s)</small><div>'+all.map(p=>'<span class="'+((x.aprovadas||[]).includes(p)?'ok':'')+'">'+p+' <em>'+((x.votos||{})[p]||0)+' voto · '+((x.sugestoes||{})[p]||0)+' sug.</em><button onclick="CT224.ap(\''+esc(x.k)+'\',\''+p+'\',\'add\')">aprovar</button><button onclick="CT224.ap(\''+esc(x.k)+'\',\''+p+'\',\'del\')">tirar</button></span>').join('')+(x.manual?'<button onclick="CT224.ap(\''+esc(x.k)+'\',\'\',\'limpar\')">voltar ao voto</button>':'')+'</div></div>'}).join(''):'<p class="fbi100">Nenhum voto ou sugestão ainda.</p>'}
 else{el.innerHTML='<input id="aq224" placeholder="Buscar apelido ou e-mail" oninput="clearTimeout(window.AQ224);window.AQ224=setTimeout(()=>CT224.ac(this.value),300)"><div id="al224"></div>';CT224.ac('')}}
async function act(fn){MSG='';try{await fn()}catch(e){MSG=String(e.message||e)}paint()}
Object.assign(CT224,{v(x){V=x;MSG='';paint()},
 async entrar(){await act(async()=>{const j=await req('/conta/entrar',{email:val('ce224'),senha:val('cs224')});if(j.error)throw new Error(j.error);C={token:j.token,conta:j.conta};save();btn();V='conta'})},
 async criar(){await act(async()=>{const j=await req('/conta/registrar',{apelido:val('ca224'),email:val('ce224'),senha:val('cs224')});if(j.error)throw new Error(j.error);C={token:j.token,conta:j.conta};save();btn();RC=j.recuperacao;V='codigo'})},
 async rec(){await act(async()=>{const j=await req('/conta/recuperar',{email:val('ce224'),codigo:val('cr224'),senha:val('cs224')});if(j.error)throw new Error(j.error);C={token:j.token,conta:j.conta};save();btn();RC=j.recuperacao;V='codigo'})},
 async g(cred){await act(async()=>{const j=await req('/conta/google',{credential:cred});if(j.error)throw new Error(j.error);C={token:j.token,conta:j.conta};save();btn();V='conta'})},
 async apelido(){await act(async()=>{const j=await req('/conta/apelido',{apelido:val('ca224')});if(j.error)throw new Error(j.error);C.conta=j;save();btn();MSG='Apelido salvo.'})},
 async codigo(){await act(async()=>{const j=await req('/conta/novo-codigo',{});if(j.error)throw new Error(j.error);RC=j.recuperacao;V='codigo'})},
 async sair(){try{await req('/conta/sair',{})}catch(e){}C=null;save();btn();V='entrar';MSG='';paint()},
 async apagar(){await act(async()=>{const j=await req('/conta/apagar',{confirmar:val('cx224')});if(j.error)throw new Error(j.error);C=null;save();btn();V='entrar';MSG='Conta apagada.'})},
 at(t){ADM.t=t;paint()},async ap(k,p,a){const j=await req('/adm/posicao',{k,pos:p,acao:a});MSG=j.error||('Feito. Aprovadas: '+((j.aprovadas||[]).join(', ')||'nenhuma'));paint()},
 async ac(q){const el=document.getElementById('al224');if(!el)return;const j=await req('/adm/contas?q='+encodeURIComponent(q||''));el.innerHTML=(j.lista||[]).map(x=>'<div class="as224"><b>'+esc(x.apelido)+'</b> '+badge(x.bloqueado?'Bloqueado':x.nivel)+(x.fundador?badge('Diretoria'):'')+'<small>'+esc(x.email)+' · '+x.partidas+' partidas · '+x.dias+' dias</small><div><button onclick="CT224.ad(\''+x.id+'\',{fundador:'+(!x.fundador)+'})">'+(x.fundador?'tirar da Diretoria':'pôr na Diretoria')+'</button><button onclick="CT224.ad(\''+x.id+'\',{bloqueado:'+(!x.bloqueado)+'})">'+(x.bloqueado?'desbloquear':'bloquear')+'</button></div></div>').join('')||esc(j.error||'Nenhuma conta.')},
 async ad(id,o){const j=await req('/adm/conta',{id,...o});MSG=j.error||'Feito.';const q=document.getElementById('aq224');CT224.ac(q?q.value:'')}});
const val=id=>(document.getElementById(id)?.value||'').trim();
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.getElementById('ct224m'))close();if(e.key==='Enter'&&document.getElementById('ct224m')&&e.target.matches('#ct224m input')){const p=document.querySelector('#ct224m .primary');if(p)p.click()}});
btn();const rd=render;render=function(){const r=rd.apply(this,arguments);try{btn()}catch(e){}return r};
if(C&&C.token)refresh();
/* páginas de política de privacidade e termos de uso (links pedidos pelo Google para o login) */
const DOCS={privacidade:['Política de privacidade',[
 ['Quem somos','Tá de Sacas (tadesacas.pages.dev) é um site de jogos de futebol feito por fãs, sem fins lucrativos. Jogar não exige conta; a conta serve para votar nas posições dos jogadores do Placar Perfeito e acompanhar o seu nível.'],
 ['O que guardamos','Apelido; e-mail, se você criar a conta com e-mail ou entrar com o Google; a senha em forma embaralhada (hash PBKDF2 com sal, nunca o texto da senha); o código de recuperação, também embaralhado; a data de criação da conta; e o que conta para o nível: dias com partida, desafios do dia fechados, partidas online terminadas e os votos de posição.'],
 ['Login com o Google','Quando você entra com o Google, recebemos só o seu nome, o seu e-mail, se ele está confirmado e um identificador da conta Google. Não recebemos a sua senha do Google nem acessamos Gmail, Drive, contatos ou qualquer outro dado.'],
 ['Conexão (IP)','O endereço da sua conexão é transformado num código embaralhado e usado só para impedir votos repetidos e para conferir que uma partida online teve pessoas diferentes. O endereço em si não é guardado.'],
 ['No seu aparelho','O jogo guarda no navegador os seus saves, as preferências e a sessão da conta (um código de acesso). Nada disso sai do aparelho, exceto o código de acesso, enviado ao nosso servidor para dizer que é você.'],
 ['Com quem compartilhamos','Com ninguém. Não vendemos dados, não mostramos anúncios e não usamos rastreadores de publicidade. Os dados ficam no servidor do site na Cloudflare.'],
 ['Apagar a conta','Em Minha conta, use "Apagar minha conta": a conta e tudo dela são removidos do servidor na hora. Votos que você já deu deixam de ter o seu nome ligado a eles.'],
 ['Contato','Use o botão Relatar, no rodapé do site, para qualquer pergunta sobre os seus dados.'],
 ['Atualização','Última atualização: 27/12/2026.']]],
 termos:['Termos de uso',[
 ['O serviço','Tá de Sacas é um site gratuito de jogos de futebol, feito por fãs, oferecido como está, sem garantia de funcionamento contínuo. Jogos, regras e dados podem mudar a qualquer momento.'],
 ['Conta','A conta é pessoal. Use um apelido sem ofensas e não crie contas para votar mais de uma vez. Guarde a sua senha e o código de recuperação; o site não manda e-mails por enquanto.'],
 ['Votos e salas online','Vote só no que você acredita ser verdade sobre o jogador. Tentativas de burlar votos, níveis, rankings ou salas online (contas repetidas, robôs, combinação de resultados) podem levar ao bloqueio da conta pela administração.'],
 ['Conteúdo','Nomes de jogadores, clubes e seleções são usados só para identificação. Os jogos copiam apenas mecânicas; visuais e textos são próprios. Dados de posições vêm de fontes públicas citadas no site e dos votos da comunidade.'],
 ['Responsabilidade','O site não se responsabiliza por perda de saves no navegador; use a exportação de saves para guardar uma cópia.'],
 ['Encerrar','Você pode apagar a sua conta quando quiser, em Minha conta.'],
 ['Contato','Use o botão Relatar, no rodapé do site.'],
 ['Atualização','Última atualização: 27/12/2026.']]]};
function doc(k){const D=DOCS[k];if(!D)return;close();const d=document.createElement('div');d.id='ct224m';d.className='fb100 ct224m';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');d.addEventListener('click',e=>{if(e.target===d)close()});
 d.innerHTML='<div class="fbb100 cb224 dc224">'+head(D[0])+D[1].map(([t,p])=>'<h3 class="h224">'+esc(t)+'</h3><p>'+esc(p)+'</p>').join('')+'<p class="lk224"><button type="button" class="lk214" onclick="CT224.doc(\''+(k==='termos'?'privacidade':'termos')+'\')">'+(k==='termos'?'Política de privacidade':'Termos de uso')+'</button></p></div>';document.body.appendChild(d)}
CT224.doc=doc;
try{const m=location.search.match(/[?&](privacidade|termos)\b/);if(m)setTimeout(()=>doc(m[1]),600)}catch(e){}
})();
