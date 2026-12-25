/* 0.91 — página inicial refeita: hero com a carreira atual, jogos lado a lado, minigames e download compacto. */
(function(){
const BASE='https://tadesacas.pages.dev',inApp=()=>/Electron/i.test(navigator.userAgent);
const href=a=>(location.hostname.endsWith('tadesacas.pages.dev')?'':BASE)+'/download/'+a;
const ic={fm:'<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"><rect x="5" y="9" width="38" height="30" rx="3"/><path d="M24 9v30"/><circle cx="24" cy="24" r="5.5"/><path d="M5 18h6v12H5M43 18h-6v12h6"/></svg>',
 cs:'<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="24" cy="24" r="14"/><circle cx="24" cy="24" r="3" fill="currentColor"/><path d="M24 4v9M24 35v9M4 24h9M35 24h9"/></svg>',
 dl:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>',
 ar:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>'};
const e=s=>typeof esc==='function'?esc(s):String(s);
function heroSide(){const t=fm&&!fm.unemployed14?fm.teams?.[fm.club]:null;
 if(t){const r=fm.round||0,crest=typeof clubBadge8==='function'?clubBadge8(t,'feature-crest'):'';
  let pos='';try{pos=(fmTable().findIndex(x=>x.id===fm.club)+1)+'º'}catch(_){}
  return '<div class="hs91 cont"><small>CONTINUE DE ONDE PAROU</small><div class="hc91">'+crest+'<div><b>'+e(t.name)+'</b><span>Temporada '+e(fm.season)+'</span></div></div><div class="hm91"><span><strong>'+(pos||'—')+'</strong><small>posição</small></span><span><strong>'+(t.pts||0)+'</strong><small>pontos</small></span><span><strong>'+r+'/38</strong><small>rodada</small></span></div><div class="hb91"><i style="width:'+Math.min(100,r/38*100).toFixed(1)+'%"></i></div><button class="primary" onclick="launch(slot)">Continuar carreira '+ic.ar+'</button></div>'}
 return '<div class="hs91 art" aria-hidden="true"><svg viewBox="0 0 300 200"><rect x="10" y="10" width="280" height="180" rx="10" fill="#141416" stroke="#2f2f35" stroke-width="2"/><path d="M150 10v180M10 70h40v60H10M290 70h-40v60h40" stroke="#2f2f35" stroke-width="2" fill="none"/><circle cx="150" cy="100" r="28" stroke="#2f2f35" stroke-width="2" fill="none"/>'+
  [[60,100],[105,55],[105,145],[150,75],[150,125],[200,100],[240,60],[240,140]].map(([x,y],i)=>'<circle cx="'+x+'" cy="'+y+'" r="7" fill="'+(i===5?'#ffc400':'#e4e4e7')+'"/>').join('')+
  '<path d="M150 75 L200 100 L240 60" stroke="#ffc400" stroke-width="2.5" stroke-dasharray="5 5" fill="none"/></svg></div>'}
function game(k,n,sub,feats,play,label){return '<article class="g91"><div class="gt91"><i>'+ic[k]+'</i><div><h3>'+n+'</h3><small>'+sub+'</small></div></div><ul>'+feats.map(f=>'<li>'+f+'</li>').join('')+'</ul><div class="ga91"><button class="primary" onclick="'+play+'">'+label+' '+ic.ar+'</button>'+(inApp()?'':'<a class="dl91" href="'+href(k==='fm'?'sacasfoot':'cs-manager')+'" download rel="noopener">'+ic.dl+' Baixar .exe</a>')+'</div></article>'}
function mini(img){const pp='<button class="m91 pp" onclick="s89.open()"><span class="mv91"><span class="lb91"><span><small>VOCÊ</small><b>7</b></span><em>×</em><span><small>RIVAL</small><b>0</b></span></span></span><span class="mt91"><small>MINIGAME</small><b>Placar Perfeito</b><span>Sorteie craques de todas as épocas, monte o XI e vença todos os jogos da Copa, Champions, Libertadores ou de uma liga inteira.</span></span></button>';
 const db='<button class="m91" onclick="quickOpen11()"><span class="mv91">'+(img?'<img src="'+img+'" alt="" loading="lazy">':'')+'</span><span class="mt91"><small>CARREIRA DE ATLETA</small><b>Da Base ao Topo</b><span>Comece na base e leve um jogador até o topo, temporada após temporada.</span></span></button>';
 return pp+db}
function home91(){if(typeof page==='undefined'||page!=='home'||!view||view.querySelector('.h91'))return;
 const img=view.querySelector('.fixed52 img')?.getAttribute('src')||'',ver=(document.title.match(/\d+\.\d+\.\d+/)||[''])[0];
 const t=fm&&!fm.unemployed14?fm.teams?.[fm.club]:null;
 view.innerHTML='<div class="h91"><section class="hh91"><div class="hl91"><small>FUTEBOL E E-SPORTS</small><h1>Monte o time.<br><span>Tome as decisões.</span></h1><p>Managers de futebol e de Counter-Strike 2 com carreira completa, e minigames rápidos para quando sobra só um tempinho. Grátis, no navegador ou no Windows.</p><div class="hx91"><button class="primary" onclick="launch(slot)">'+(t?'Continuar carreira':'Jogar Sacasfoot')+' '+ic.ar+'</button>'+(inApp()?'<button onclick="go(\'saves\')">Carreiras salvas</button>':'<a class="ghost91" href="#baixar">'+ic.dl+' Baixar para Windows</a>')+'</div></div>'+heroSide()+'</section>'+
 '<section class="s91"><div class="sh91"><h2>Jogos</h2><button class="lk91" onclick="go(\'saves\')">Carreiras salvas '+ic.ar+'</button></div><div class="gg91">'+
 game('fm','Sacasfoot','Manager de futebol',['Brasil das Séries A a D e 45 ligas do mundo','Partida em 2D com as suas decisões em campo','Crie o seu próprio clube'],'launch(slot)',t?'Continuar':'Jogar')+
 game('cs','CS Manager','Manager de Counter-Strike 2',['Organização, line-up e contratos','Calendário de campeonatos','Carreira competitiva'],"esOpen('cs')",'Jogar')+'</div></section>'+
 '<section class="s91"><div class="sh91"><h2>Minigames</h2><small>Partidas curtas, sem compromisso</small></div><div class="mg91">'+mini(img)+'</div></section>'+
 (inApp()?'':'<section class="d91" id="baixar"><div><b>Jogue no Windows</b><span>Instalador próprio que se atualiza sozinho a cada versão oficial. Windows 10 ou 11, cerca de 85 MB. Se o Windows avisar sobre aplicativo desconhecido, clique em “Mais informações” e depois em “Executar assim mesmo”. Os saves do site e do aplicativo ficam separados: use Saves › Baixar backup para levar a carreira.</span></div><div class="dd91"><a href="'+href('sacasfoot')+'" download rel="noopener">'+ic.dl+' Sacasfoot</a><a href="'+href('cs-manager')+'" download rel="noopener">'+ic.dl+' CS Manager</a></div></section>')+
 '<footer class="f91"><span>Tá de Sacas '+ver+'</span><button onclick="go(\'saves\')">Saves e backup</button><button onclick="assetSources()">Dados e fontes</button><span>Progresso salvo no aparelho, com backup opcional.</span></footer></div>'}
const r91=render;render=function(){const r=r91.apply(this,arguments);try{home91()}catch(x){console.warn('home091',x)}return r};
try{home91()}catch(x){}
})();
