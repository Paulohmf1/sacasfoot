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
 const want=pg==='home'?'Início':pg==='saves'?'Saves':pg==='help56'?'Como jogar':/^(s89|s100|r140|p170|mg214)$/.test(pg)?'Minigames':pg?'Managers':'Início';
 [...nv.children].forEach(x=>{const on=x.textContent.trim()===want;if(x.classList.contains('on')!==on)x.classList.toggle('on',on)})}catch(e){}}
window.sync214=syncNav;

const RD=render;
render=function(){const r=RD.apply(this,arguments);try{navFix();
 if(page==='managers')managers();else if(page==='saves')saves();else if(page==='home'){home();verHook()}
 mark();syncNav();setTimeout(syncNav,0)}catch(e){console.warn('site214',e)}return r};
navFix();mark();try{render()}catch(e){}
let lastP='',lastN=0;setInterval(()=>{try{const n=aside?aside.querySelectorAll('button').length:0;if(n!==lastN){lastN=n;const had=!!upd;navFix();if(!had&&upd&&page==='home'){render()}}
 const pg=typeof page==='string'?page:'';if(pg!==lastP){lastP=pg;mark()}syncNav();if(pg==='home')verHook()}catch(e){}},400);
try{const nv=document.querySelector('.bar92 .nv92');if(nv)new MutationObserver(()=>{if(typeof page==='string'&&(page==='mg214'||page==='managers'||page==='help56'||/^(s89|s100|r140|p170)$/.test(page))){const want=page==='managers'?'Managers':page==='help56'?'Como jogar':'Minigames';const on=[...nv.children].filter(x=>x.classList.contains('on')).map(x=>x.textContent.trim());if(on.length!==1||on[0]!==want)syncNav()}}).observe(nv,{subtree:true,childList:true,attributes:true,attributeFilter:['class']})}catch(e){}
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
 '<p class="fbi100">Uma posição entra no jogo quando <b>5 pessoas diferentes</b> votam nela e elas são <b>pelo menos metade</b> de quem votou naquele jogador. Cada pessoa vota uma vez por posição, contada pela conexão (IP), e marca até 4 posições por jogador. Goleiro só vira goleiro, e só valem setores vizinhos.</p></div>'}
async function pick(k){const e=idx().get(k);if(!e)return;SEL=e;const box=document.getElementById('pvs223');document.getElementById('pvl223').innerHTML='';document.getElementById('pvq223').value=e.n;
 box.innerHTML='<p class="fbi100">Carregando votos…</p>';let t={votos:{},votantes:0,aprovadas:[],meus:[]};try{t=await (await fetch(API+'?k='+encodeURIComponent(k))).json()}catch(x){}
 const cur=[...e.ok].sort((a,b)=>SL.indexOf(a)-SL.indexOf(b)),A=allow(e),mine=new Set(t.meus||[]);
 box.innerHTML='<div class="pvc223"><b>'+esc(e.n)+'</b><small>'+esc(e.ctx.join(' · '))+'</small><p>No jogo hoje: '+(cur.length?cur.map(x=>'<i class="pt220">'+x+'</i>').join(' '):esc([...e.g].map(g=>SN[g]).join(' / ')))+((t.aprovadas||[]).length?' · aprovadas pelos votos: '+t.aprovadas.map(x=>'<i class="pt220 ap223">'+x+'</i>').join(' '):'')+'</p>'+
  '<p class="fbl100">Em que posições ele realmente jogava? <small>(marque as que faltam)</small></p><div class="pvp223">'+A.map(s=>{const v=(t.votos||{})[s]||0,m=mine.has(s);return '<button type="button" class="'+(m?'on dn':'')+'" '+(m?'disabled title="Você já votou nessa"':'')+' data-s="'+s+'" onclick="fb223.t(this)"><b>'+s+'</b><small>'+NOME[s]+'</small>'+(v?'<em>'+v+' voto'+(v>1?'s':'')+'</em>':'')+'</button>'}).join('')+'</div>'+
  '<p class="fbi100">'+(t.votantes||0)+' pessoa'+((t.votantes||0)===1?'':'s')+' já votaram neste jogador.</p></div>'}
async function send(){const m=document.querySelector('#fb100 .fbm100'),b=document.getElementById('fbs100');if(!SEL){m.textContent='Escolha o jogador na lista.';return}
 const pos=[...document.querySelectorAll('.pvp223 button.on:not(.dn)')].map(x=>x.dataset.s);if(!pos.length){m.textContent='Marque pelo menos uma posição.';return}
 b.disabled=true;m.textContent='Enviando…';try{const r=await fetch(API,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({k:SEL.k,pos})});const j=await r.json();
  if(j.ok){document.querySelector('#fb100 .fbb100').innerHTML='<div class="fbok100"><b>Voto registrado, obrigado!</b><p>'+esc(SEL.n)+': '+pos.join(', ')+'. '+(j.aprovadas&&j.aprovadas.length?'Já aprovadas pelos votos: '+j.aprovadas.join(', ')+'.':'Ainda não bateu a regra (5 pessoas e metade dos votos no jogador).')+'</p><button type="button" class="primary" onclick="fb100.close()">Fechar</button></div>'}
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
