/* 2.0.24 — nome da escalação em janela própria (prompt() não existe no aplicativo do Windows: salvar nunca funcionou lá), atalhos, topo compacto, rodada e dica do CS */
(function(){
 function ask(title,val,hint,done){
  const d=document.createElement('dialog');d.className='nm224';
  d.innerHTML='<form method="dialog"><label>'+esc(title)+'<input maxlength="48" autocomplete="off" placeholder="Ex.: Titular, Poupando, Jogo fora" value="'+esc(val)+'"></label><p>'+esc(hint)+'</p><div><button type="button" value="no">Cancelar</button><button class="primary" value="ok">Salvar</button></div></form>';
  d.querySelector('[value=no]').onclick=()=>d.close('');d.onclose=()=>{const v=d.returnValue==='ok'?d.querySelector('input').value:null;d.remove();if(v!==null)done(v)};
  document.body.append(d);d.showModal();d.querySelector('input').select()}
 const say=t=>{toast070(t);const d=[...document.querySelectorAll('dialog[open]')].pop();if(d)d.append(document.querySelector('body>.toast070:last-child'))};
 const act0=presetAction063;
 presetAction063=function(a,k,prep){
  const p=presets063().find(x=>x.key===k),up=()=>prep?renderPrep057():fm.half?live():fmDraw();
  if(a==='new')return ask('Nome da escalação','','Guarda titulares, formação, estilo, plano de jogo, funções e cobradores.',n=>{
   if(!storePreset063(n,prep))return say('Complete os 11 titulares, com um goleiro, antes de salvar.');
   const l=presets063();up();say('Escalação “'+l[l.length-1].name+'” salva.')});
  if(a==='rename')return p&&ask('Novo nome',p.name,'A escalação continua a mesma.',n=>{renamePreset063(k,n);up()});
  const was=prep?PRE057?.activePreset063:fm.activePreset063;act0.apply(this,arguments);
  if(a==='load'&&p&&((prep?PRE057?.activePreset063:fm.activePreset063)===k))say('Escalação “'+p.name+'” aplicada.')};
 window.presetAction063=presetAction063;
 /* preparação da partida: salvar e aplicar ao lado do campo */
 const prep0=renderPrep057;
 renderPrep057=function(){const r=prep0.apply(this,arguments),d=document.getElementById('preflight057'),b=d&&[...d.querySelectorAll('button')].find(x=>/^(Escalar automático|Automático)/.test(x.textContent.trim()));
  if(b&&!d.querySelector('.sv224')){const l=presets063(),s=document.createElement('span');s.className='sv224';
   s.innerHTML=(l.length?'<select aria-label="Aplicar escalação salva"><option value="">Escalações salvas</option>'+l.map(p=>'<option value="'+esc(p.key)+'"'+(p.key===PRE057.activePreset063?' selected':'')+'>'+esc(p.name)+'</option>').join('')+'</select>':'')+'<button type="button" title="Salvar esta escalação">Salvar</button>';b.textContent='Automático';
   const q=s.querySelector('select');if(q)q.onchange=()=>q.value&&presetAction063('load',q.value,true);s.querySelector('button').onclick=()=>presetAction063('new','',true);b.before(s)}
  return r};
 const draw0=fmDraw;
 fmDraw=function(){const r=draw0.apply(this,arguments);try{if(page==='fm'&&fm&&!fm.half)tidy()}catch(e){console.warn('224',e)}return r};
 function tidy(){
  const n=view.querySelector(':scope>.nav070'),t=view.querySelector(':scope>.team-id');
  if(n&&t){const h=document.createElement('div');h.className='hd224';const s=t.previousElementSibling,m=t.nextElementSibling;t.before(h);
   if(s?.matches('small')){s.textContent=s.textContent.replace(/ · Base .*/,'');h.append(s)}h.append(t);if(m?.matches('p.muted'))h.append(m)}
  if(ft==='Liga')for(const x of [...view.childNodes])if(x.nodeType===3&&x.textContent.trim()==='Nenhuma partida')x.remove();
  if(ft==='Liga'&&S27.Liga==='Rodada'){
   view.querySelector(':scope>.leaders068')?.remove();
   const g=schedule()[fm.round];
   if(g&&!view.querySelector('.nx224')){const c=i=>{const t=fm.teams[i];return {b:clubBadge8(t,'t170'),n:'<span'+(i===fm.club?' class="me224"':'')+'>'+esc(t.name)+'</span>'}};
    view.insertAdjacentHTML('beforeend','<section class="panel"><h2>'+(fm.round+1)+'ª rodada</h2><ul class="nx224">'+g.map(([a,b])=>{const A=c(a),B=c(b);return '<li>'+A.n+A.b+'<b>×</b>'+B.b+B.n+'</li>'}).join('')+'</ul></section>')}}}
 if(typeof tip57==='function'){const t0=tip57;tip57=function(){t0.apply(this,arguments);const d=document.querySelector('body>.tip57'),h=view.querySelector('.t35');if(d&&h&&innerWidth>860){d.classList.add('in224');h.after(d)}}}
})();
if(SACAS12.target==='cs')document.body.classList.add('cs224');
