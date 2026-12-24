/* 0.70.0 · Roteador explícito do Sacasfoot.
   Uma tela por aba: navegação própria em dois níveis (grupo > tela), sem menu suspenso,
   sem conteúdo de uma aba vazando em outra e sem sistemas antigos duplicados.
   Não altera saves: usa apenas ft (aba) e S27['Gestão'] (sub-aba já existente). */
const NAV070=[
 ['Time','M4 20v-1a5 5 0 0 1 10 0v1M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7M16 4a3.5 3.5 0 0 1 0 7M20 20v-1a5 5 0 0 0-3-4.6',[['Elenco','Elenco'],['Treino','Treino'],['Mensagens','Mensagens']]],
 ['Competições','M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0zM7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4',[['Liga','Liga'],['Copas','Copas'],['Prêmios','Prêmios'],['Calendário','Calendário']]],
 ['Mercado','M3 7h18M6 7l1.5 12h9L18 7M9 7a3 3 0 0 1 6 0',[['Mercado','Transferências'],['Rivais','Rivais']]],
 ['Clube','M4 21V9l8-5 8 5v12M9 21v-6h6v6',[['Clube','Visão do clube'],['Gestão:Contratos','Contratos'],['Gestão:Diretoria','Diretoria'],['Comissão','Comissão'],['Base','Base'],['Gestão:Carreira','Carreira']]],
 ['Notícias','M5 4h12v16H6a2 2 0 0 1-2-2V7M17 8h3v10a2 2 0 0 1-2 2M8 8h6M8 12h6M8 16h4',[['Notícias','Notícias']]],
 ['Seleção','M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.4 6.8 19.1l1-5.8L3.5 9.2l5.9-.9z',[['Seleção','Seleção']]]];
const KEYS070=new Set(NAV070.flatMap(g=>g[2].map(x=>x[0])));
let last070={},badge070={};
function b070(keys){let n=keys.reduce((a,k)=>a+(+badge070[k]||0),0);return n?'<i class="bd070">'+n+'</i>':''}
function key070(){return ft==='Gestão'?'Gestão:'+((typeof S27==='object'&&S27['Gestão'])||'Contratos'):ft}
function group070(k){return NAV070.find(g=>g[2].some(x=>x[0]===k))||NAV070[0]}
function go070(k){if(!fm||fm.half)return;neg=null;if(k.startsWith('Gestão:')){ft='Gestão';S27['Gestão']=k.slice(7)}else ft=k;last070[group070(k)[0]]=k;fmDraw();try{scrollTo({top:0})}catch(e){}}
function goGroup070(n){let g=NAV070.find(x=>x[0]===n);if(!g)return;let k=last070[n];go070(g[2].some(x=>x[0]===k)?k:g[2][0][0])}
function save070(){let ok=false;try{ok=fmSave()!==false}catch(e){}toast070(ok?'Carreira salva neste aparelho.':'Não foi possível salvar aqui.')}
function toast070(t){let d=document.createElement('div');d.className='toast070';d.textContent=t;document.body.append(d);setTimeout(()=>d.remove(),2400)}
function navHtml070(){const k=key070(),g=group070(k);
 const ico=p=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+p+'"/></svg>';
 return '<nav class="nav070" aria-label="Seções do clube"><div class="prim070">'+NAV070.map(([n,p])=>'<button class="'+(n===g[0]?'on':'')+'" aria-current="'+(n===g[0]?'page':'false')+'" onclick="goGroup070(\''+n+'\')">'+ico(p)+'<span>'+n+'</span>'+(n===g[0]?'':b070(NAV070.find(x=>x[0]===n)[2].map(x=>x[0])))+'</button>').join('')
 +'<span class="act070"><button onclick="save070()" title="Salvar carreira">'+ico('M5 3h11l3 3v15H5zM8 3v6h8V3M8 21v-7h8v7')+'<span>Salvar</span></button><button onclick="go(\'saves\')" title="Gerenciar carreiras">'+ico('M4 6h16M4 12h16M4 18h10')+'<span>Carreiras</span></button></span></div>'
 +(g[2].length>1?'<div class="sec070">'+g[2].map(([v,n])=>'<button class="'+(v===k?'on':'')+'" onclick="go070(\''+v+'\')">'+n+b070([v])+'</button>').join('')+'</div>':'')+'</nav>'}
function drop070(sel,root=view){root.querySelectorAll(sel).forEach(n=>n.remove())}
function route070(){
 view.classList.add('football070');
 const k=key070();
 /* navegação: substitui a barra plana de 15 botões */
 let old=view.querySelector('.filters.menu069')||view.querySelector('.filters.clubnav581')||[...view.querySelectorAll(':scope > .filters')][0];
 if(old){badge070={};old.querySelectorAll('button').forEach(b=>{let m=(b.getAttribute('onclick')||'').match(/ft='([^']+)'/);let n=(b.textContent.match(/(\d+)\s*$/)||[])[1];if(m&&n&&!/\d/.test(m[1]))badge070[m[1]]=n});old.insertAdjacentHTML('beforebegin',navHtml070());old.remove();view.querySelectorAll('.nav070 button.on').forEach(b=>{let r=b.parentElement;if(r.scrollWidth>r.clientWidth)r.scrollLeft=Math.max(0,b.offsetLeft-r.clientWidth/2+b.offsetWidth/2)})}
 /* sub-abas de Gestão agora vivem na navegação principal */
 if(ft==='Gestão')view.querySelectorAll(':scope > .sub27').forEach(n=>{if([...n.querySelectorAll('button')].some(b=>/S27\['Gestão'\]/.test(b.getAttribute('onclick')||'')))n.remove()});
 /* blocos que pertencem a uma única tela */
 if(ft!=='Clube')drop070(':scope > .payroll056');
 if(k!=='Gestão:Carreira')drop070(':scope > .s52-menu');
 if(k==='Gestão:Diretoria'){[...view.children].forEach(n=>{if(n.tagName==='H2'&&/^Histórico$/.test(n.textContent.trim()))n.remove();if(n.tagName==='P'&&n.querySelector('button[onclick*="fmSave"]'))n.remove()})}
 /* Perfil do treinador sai do Elenco e vai para Carreira */
 view.querySelectorAll('.clubextras581 details.hub059').forEach(d=>{if(/Perfil do treinador/.test(d.querySelector('summary')?.textContent||''))d.remove()});
 view.querySelectorAll('.clubextras581').forEach(w=>{if(!w.children.length)w.remove()});
 if(k==='Gestão:Carreira'&&typeof coachPanel059==='function'&&!view.querySelector('.coach070')){view.insertAdjacentHTML('beforeend','<div class="coach070">'+coachPanel059().replace('<details class="hub059">','<details class="hub059" open>')+'</div>')}
 /* Comissão: delegação + contratação da equipe técnica num só lugar */
 if(ft==='Comissão'&&typeof train32==='function'&&!view.querySelector('.tr32')){let h=train32(),i=h.indexOf('<section class="tr32">',1);if(i>0)view.insertAdjacentHTML('beforeend',h.slice(i))}
 /* Treino: comissão sai daqui (fica na aba Comissão) */
 if(ft==='Treino'){view.querySelectorAll('.nav068 button[onclick*="toggleTrain068(\'staff\')"]').forEach(b=>b.remove());}
 /* números crus */
 view.querySelectorAll('.metric6 b, .metrics b, .metrics strong').forEach(b=>{if(/^-?\d+\.\d{3,}$/.test(b.textContent.trim()))b.textContent=money27(+b.textContent)});
 {let w=document.createTreeWalker(view,NodeFilter.SHOW_TEXT),n,fix=[];while(n=w.nextNode())if(/\d\.\d{4,}/.test(n.nodeValue))fix.push(n);fix.forEach(n=>n.nodeValue=n.nodeValue.replace(/(\d+)\.(\d{4,})/g,(m)=>(Math.round(+m*10)/10).toLocaleString('pt-BR')))}
}
if(typeof trainTab068!=='undefined'){const t070=toggleTrain068;toggleTrain068=function(k){if(k==='staff'){go070('Comissão');return}return t070(k)}}
const draw070=fmDraw;
fmDraw=function(){
 if(fm&&!fm.challenge){
  if(typeof trainTab068!=='undefined'&&trainTab068==='staff')trainTab068='individual';
  if(ft==='Gestão'&&S27['Gestão']==='Treino'){ft='Treino'}
  if(!KEYS070.has(key070())&&ft!=='Gestão')ft='Elenco';
  if(ft==='Gestão'&&!KEYS070.has(key070()))S27['Gestão']='Contratos';
 }
 let r=draw070.apply(this,arguments);
 if(!fm||fm.half||fm.challenge||fm.unemployed14||page!=='fm')return r;
 try{route070()}catch(e){console.error('route070',e)}
 return r};

/* 0.70.0 · Da Base ao Topo: rótulo pela competição gravada na temporada, adversário pelo nome gravado. */
function comp070(team,e){return (team<8?['Copa do Brasil','Brasileirão Série A','CONMEBOL Libertadores','Copa Intercontinental da FIFA']:['FA Cup','Premier League','UEFA Champions League','Copa Intercontinental da FIFA'])[e]}
qEvent11=function(p,e,r){let c=QUICK11[p.mode];let label=e.competition152||(p.mode==='fm'&&r&&Number.isInteger(r.team)?comp070(r.team,e.event):p.mode==='fm'?'Competição '+(e.event+1):c.events[e.event]);
 return '<details class="q11-event"><summary>'+esc(label)+'<b>'+(e.won?'Campeão':e.qualified?e.games.filter(x=>x.wins).length+'/'+e.games.length+' vitórias':'Não classificado')+'</b></summary>'+e.games.map(g=>'<div class="q11-result">'+qBadge11(p.mode,g.opp)+'<span>'+esc(g.oppName070||c.teams()[g.opp])+'</span><strong>'+g.u+' – '+g.v+'</strong></div>').join('')+'</details>'};

/* 0.70.0 · Hub: minigames pausados para reformulação (código e saves preservados). */
const PAUSED070=['dado','trajetoria'];
if(typeof fixedCards52==='function'&&typeof FIXED52!=='undefined'){const all070=FIXED52.slice(),fc070=fixedCards52;
 fixedCards52=function(){FIXED52.length=0;FIXED52.push(...all070.filter(x=>!PAUSED070.includes(x[0])));let h;try{h=fc070.apply(this,arguments)}finally{FIXED52.length=0;FIXED52.push(...all070)}
  return h.replace('<h2>Minigames</h2><span>Disponíveis a qualquer momento</span>','<h2>Carreira individual</h2><span>Minigames em reformulação · voltam em breve</span>').replace('class="fixed52"','class="fixed52 solo070"')}}
/* A primeira tela é desenhada antes deste módulo: redesenha o início para aplicar o catálogo pausado. */
try{if(typeof page!=='undefined'&&page==='home'&&typeof render==='function')render()}catch(e){}
