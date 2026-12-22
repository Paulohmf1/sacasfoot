 function stageHTML(e){
  const lineup=e.kind==='lineup',cs=e.mode==='cs';
  const variant=e.kind==='academy'?' s53-academy':e.kind==='mvp'?' s53-mvp':'';
  const portrait=(p)=>'<div class="s54-media">'+photo(p)+'</div>';
  return '<div class="s52-stage s54-stage '+(cs?'s52-cs':'s52-fm')+(lineup?' s52-lineup':'')+variant+'"><div class="s54-set"><div class="s54-architecture"></div><div class="s54-lamps"></div><div class="s54-floor"></div></div><div class="s54-top"><span>'+(cs?'CS MANAGER':'SACASFOOT')+'</span><span>CARREIRA SIMULADA</span></div><div class="s52-copy"><div class="s52-kicker">'+(cs?(e.kind==='mvp'?'PÓS-JOGO':'CENTRAL DA EQUIPE'):(e.kind==='academy'?'CATEGORIAS DE BASE':'CENTRAL DE IMPRENSA'))+'</div><div class="s52-title">'+safe(e.title)+'</div><div class="s52-player">'+safe(e.name)+'</div><div class="s52-club">'+(e.logo||'')+'<span>'+safe(e.club)+(e.subtitle?'<small>'+safe(e.subtitle)+'</small>':'')+'</span></div>'+(!lineup?'<div class="s52-prop">'+(e.prop||'')+'<div>'+safe(e.detail||'')+'<small>'+safe(e.detailSub||'')+'</small></div></div>':'')+'</div>'+(lineup?'<div class="s52-line">'+e.players.map(p=>'<div class="s52-member">'+portrait(p)+'<div class="s54-member-label"><b>'+safe(p.name)+'</b><small class="s52-role">'+safe(p.role)+'</small></div></div>').join('')+'</div>':'<div class="s52-portrait-slot">'+portrait(e)+'</div>')+'<div class="s52-footer-line"><span>TÁ DE SACAS</span><span>'+(cs?'COUNTER-STRIKE':'FUTEBOL')+'</span></div></div>';
 }
 // An original low-resolution image is intentionally not enlarged. Preserve its pixels
 // rather than using a synthetic face or stretching the player.
 function preparePortraits54(root,e){
  root.querySelectorAll('.s54-media').forEach(slot=>{
   const img=slot.querySelector('img');
   if(!img)return;
   const miss=()=>{if(slot.querySelector('img:not([hidden])'))return;slot.innerHTML=fallback(img.alt||e.name)};
   const size=()=>{if(!img.naturalWidth)return;slot.style.setProperty('--native-w',img.naturalWidth+'px');slot.style.setProperty('--native-h',img.naturalHeight+'px');slot.classList.toggle('s54-small',img.naturalWidth<250||img.naturalHeight<250)};
   img.loading='eager';img.addEventListener('load',size);img.addEventListener('sacas-photo-missing',miss);img.addEventListener('error',()=>{if(img.hidden)miss();else if(!img.dataset.offline54&&!img.naturalWidth&&!img.getAttribute('onerror')){img.hidden=true;miss()}});
   if(img.complete){if(img.naturalWidth)size();else if(img.getAttribute('src')){if(img.dataset.offline54&&typeof photoError54==='function')photoError54(img);else {img.hidden=true;miss()}}}
  });
 }
