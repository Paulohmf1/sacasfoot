/* 0.72.0 · Sacasfoot: correções de jogo, layout e organização. */

/* Ao vivo: marcadores dos dois times não ficam mais empilhados.
   As duas listas de posição são calculadas em sequência; a segunda é afastada da primeira (marcação do lado do gol). */
let pos072=null;
if(typeof fmPositions10==='function'){const fp072=fmPositions10;fmPositions10=function(m,team,s){
 const res=fp072.apply(this,arguments);
 try{const now=Date.now();
  if(pos072&&pos072.m===m&&pos072.s!==s&&now-pos072.t<40){
   const other=pos072.list,goal=s===0?-1:1;
   for(let pass=0;pass<3;pass++)for(const r of res){for(const q of other){
    const dx=r.x-q.x,dy=r.y-q.y;
    if(Math.abs(dx)<4.2&&Math.abs(dy)<6.2){r.x=clamp(r.x+goal*2.6,5,95);r.y=clamp(r.y+(dy>=0?1:-1)*3.4,7,93)}
   }}
   for(let i=0;i<res.length;i++)for(let j=i+1;j<res.length;j++){const a=res[i],b=res[j];if(Math.abs(a.x-b.x)<3.5&&Math.abs(a.y-b.y)<5){b.y=clamp(b.y+(b.y>=a.y?1:-1)*4,7,93)}}
  }
  pos072={m,s,list:res,t:now};
 }catch(e){}
 return res}}

/* Menus suspensos viram botões (o select continua por baixo, para a lógica existente). */
function chips072(root){
 if(!root?.querySelectorAll)return;
 root.querySelectorAll('select:not([data-chip072])').forEach(sel=>{
  if(sel.closest('table')||sel.closest('.train068,.training068'))return;
  if(sel.options.length<2)return;
  sel.dataset.chip072='1';
  const box=document.createElement('div');box.className='chips072'+(sel.options.length>8?' scroll072':'');
  box.setAttribute('role','radiogroup');if(sel.getAttribute('aria-label'))box.setAttribute('aria-label',sel.getAttribute('aria-label'));
  [...sel.options].forEach(o=>{const b=document.createElement('button');b.type='button';b.textContent=o.textContent.split(' — ')[0];if(b.textContent!==o.textContent)b.title=o.textContent;b.className=o.selected?'on':'';b.setAttribute('role','radio');b.setAttribute('aria-checked',o.selected?'true':'false');
   if(o.disabled)b.disabled=true;
   b.onclick=()=>{if(sel.value===o.value)return;sel.value=o.value;box.querySelectorAll('button').forEach(x=>{x.className='';x.setAttribute('aria-checked','false')});b.className='on';b.setAttribute('aria-checked','true');sel.dispatchEvent(new Event('input',{bubbles:true}));sel.dispatchEvent(new Event('change',{bubbles:true}))};
   box.append(b)});
  sel.style.display='none';sel.after(box);
  const on=box.querySelector('.on');if(on&&box.scrollWidth>box.clientWidth)box.scrollLeft=Math.max(0,on.offsetLeft-40);
 });
}

/* Cartas da diretoria e propostas: saem do Clube e passam a viver em Mensagens. */
function letters072(){let c=typeof c25==='function'?c25():null;if(!c)return '';
 const L=c.letters||[];
 return '<section class="letters072"><header><h2>Diretoria e propostas</h2><span>'+L.length+' recebidas</span></header>'+(L.length?L.slice(0,12).map(l=>'<article class="'+esc(l.kind||'')+'"><small>T'+l.s+' · Rodada '+l.r+'</small><b>'+esc(l.title)+'</b><p>'+esc(l.text)+'</p></article>').join(''):'<p class="hint">As cartas da diretoria e as propostas por jogadores aparecem aqui.</p>')+'</section>'}

function tidy072(){
 if(!view?.querySelector)return;
 const k=key070();
 /* Liga: sua competição primeiro; outras ligas do mundo recolhidas no fim; sem artilharia repetida. */
 if(ft==='Liga'){
  const w=view.querySelector(':scope > .league063');
  if(w){const d=document.createElement('details');d.className='world072';d.innerHTML='<summary>Outras ligas do mundo</summary>';w.remove();d.append(w);view.append(d);
   if(typeof world072open!=='undefined'&&world072open)d.open=true;d.addEventListener('toggle',()=>{world072open=d.open})}
  if(view.querySelector('.leaders068'))[...view.querySelectorAll(':scope > details')].forEach(d=>{if(/Artilharia/.test(d.querySelector('summary')?.textContent||''))d.remove()});
 }
 /* Coletiva fica só em Notícias até ganhar tela própria. */
 if(ft!=='Notícias')view.querySelectorAll('.press059').forEach(n=>{const box=n.closest('.clubextras581,.hub059');n.remove();if(box&&!box.textContent.trim())box.remove()});
 view.querySelectorAll('.clubextras581').forEach(w=>{if(!w.children.length)w.remove()});
 /* Clube: sem medidores repetidos e sem cartas (foram para Mensagens). */
 if(ft==='Clube'){view.querySelectorAll('.box25').forEach(b=>{if(/Diretoria e torcida/.test(b.querySelector('h2')?.textContent||'')){b.querySelector('.gg25')?.remove();b.querySelector('.letters25')?.remove()}})}
 if(ft==='Mensagens'&&!view.querySelector('.letters072'))view.insertAdjacentHTML('beforeend',letters072());
 chips072(view);
}
var world072open=false;
const draw072=fmDraw;
fmDraw=function(){const r=draw072.apply(this,arguments);if(fm&&!fm.half&&!fm.challenge&&!fm.unemployed14&&page==='fm')try{tidy072()}catch(e){console.error('tidy072',e)}return r};
if(typeof renderPrep057==='function'){const rp072=renderPrep057;renderPrep057=function(){const r=rp072.apply(this,arguments);try{chips072(document.getElementById('preflight057'))}catch(e){}return r}}
if(typeof live==='function'){const lv072=live;live=function(){const r=lv072.apply(this,arguments);try{if(fm?.half)chips072(view)}catch(e){}return r}}
