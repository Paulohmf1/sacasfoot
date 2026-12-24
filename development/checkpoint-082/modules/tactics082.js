/* 0.82 — Táticas salvas com aba própria em Time › Elenco */
(function(){
 if(!SUBS27.Elenco.includes('Táticas'))SUBS27.Elenco.splice(1,0,'Táticas');
 const name082=id=>{const p=own().find(x=>x.id===id);return p?String(p.name):'—'};
 const styleName082=s=>({balanced:'Equilibrada',attack:'Ofensiva',defense:'Defensiva'})[s]||s||'';
 function mini082(p){return '<div class="mini082">'+p.slots.map(s=>{const y=s.y??50,x=s.x??50;return '<i style="left:'+x+'%;top:'+y+'%" title="'+esc(name082(s.id))+'"><b>'+esc(String(s.s||'').slice(0,3))+'</b><em>'+esc(name082(s.id))+'</em></i>'}).join('')+'</div>'}
 window.tacticsTab082=function(){
  const list=presets063(),act=fm.activePreset063,locked=!!fm.half;
  const b=(l,a,k,cls='')=>'<button type="button" class="'+cls+'" '+(locked&&/load|replace|new/.test(a)?'disabled ':'')+'onclick="presetAction063(\''+a+'\',\''+k+'\',false)">'+l+'</button>';
  return '<section class="tt082"><div class="tth082"><div><h2>Táticas salvas</h2><p>Guarde escalação, esquema, posições no campo, estilo, plano de jogo, funções e cobradores. Aplique com um clique antes de cada jogo.</p></div>'+b('Salvar escalação atual','new','','pri082')+'</div>'+
   (list.length?'<div class="ttg082">'+list.map(p=>'<article class="'+(p.key===act?'on082':'')+'">'+mini082(p)+'<div class="tti082"><b>'+esc(p.name)+'</b><small>'+esc(p.formation)+(p.custom?' · personalizada':'')+' · '+esc(styleName082(p.style))+(p.key===act?' · <span>em uso</span>':'')+'</small></div><div class="tta082">'+b('Aplicar','load',p.key,'pri082')+b('Atualizar','replace',p.key)+b('Renomear','rename',p.key)+b('Duplicar','copy',p.key)+b('Excluir','delete',p.key,'del082')+'</div></article>').join('')+'</div>'
   :'<div class="tte082"><b>Nenhuma tática salva ainda.</b><p>Monte o time em <a href="#" onclick="S27.Elenco=\'Escalação\';fmDraw();return false">Escalação</a> e volte aqui para salvar. Você pode ter quantas quiser: titular, poupando, contra-ataque, jogo fora…</p></div>')+'</section>'};
 /* na Escalação: faixa compacta com atalhos */
 const panel082=presetPanel063;
 presetPanel063=function(prep){if(prep)return panel082(prep);const list=presets063(),act=fm.activePreset063;
  return '<div class="strip082"><span>Táticas salvas</span>'+list.slice(0,6).map(p=>'<button type="button" class="'+(p.key===act?'on082':'')+'" '+(fm.half?'disabled ':'')+'onclick="presetAction063(\'load\',\''+p.key+'\',false)">'+esc(p.name)+'</button>').join('')+'<button type="button" class="add082" '+(fm.half?'disabled ':'')+'onclick="presetAction063(\'new\',\'\',false)">+ Salvar atual</button><button type="button" class="go082" onclick="S27.Elenco=\'Táticas\';fmDraw();scrollTo({top:0})">Gerenciar ›</button></div>'};
 const draw082=fmDraw;fmDraw=function(){const r=draw082.apply(this,arguments);try{if(ft==='Elenco'&&S27.Elenco==='Táticas'){const sub=view.querySelector('.sub27');if(sub&&!view.querySelector('.tt082'))sub.insertAdjacentHTML('afterend',tacticsTab082())}}catch(e){console.warn(e)}return r};
})();
