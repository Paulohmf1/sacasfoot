/* 0.88 — página inicial: Sacasfoot primeiro, CS Manager, downloads diretos para Windows e a carreira individual no fim. */
(function(){
const BASE088='https://tadesacas.pages.dev';
const inApp=()=>/Electron/i.test(navigator.userAgent)||false;
function dl088(){const href=a=>(location.hostname.endsWith('tadesacas.pages.dev')?'':BASE088)+'/download/'+a;
 return '<section class="dl088" id="baixar"><div class="dlh088"><div><small>WINDOWS</small><h2>Baixe e jogue no computador</h2><p>Instalador próprio. O jogo se atualiza sozinho a cada versão oficial; não precisa baixar de novo.</p></div></div><div class="dlg088">'+
  [['sacasfoot','Sacasfoot','Manager de futebol · Brasil e 45 ligas do mundo','FM'],['cs-manager','CS Manager','Manager de Counter-Strike 2','CS']].map(([k,n,d,i])=>'<a class="dla088" href="'+href(k)+'" download rel="noopener"><span class="dli088">'+i+'</span><span><b>'+n+'</b><small>'+d+'</small></span><em>Baixar .exe</em></a>').join('')+'</div><p class="dln088">Windows 10 ou 11 · ~85 MB · se o Windows avisar sobre aplicativo desconhecido, clique em “Mais informações” › “Executar assim mesmo”. Saves do site e do aplicativo ficam separados: use Saves › Baixar backup / Restaurar para levar a carreira.</p></section>'}
function fixHome088(){if(typeof page==='undefined'||page!=='home'||!view)return;
 const hero=view.querySelector('.career-hero'),fixed=view.querySelector('.fixed52'),hint=[...view.children].find(e=>e.matches('p.hint'));
 if(hero){hero.innerHTML=hero.innerHTML.replace('Séries A a D · 100 clubes · Crie seu próprio clube','Brasil (Séries A a D) e 45 ligas do mundo · Crie seu próprio clube').replace('FUTEBOL · MODO CARREIRA','SACASFOOT · MANAGER DE FUTEBOL')}
 if(fixed&&hint)hint.before(fixed);
 if(hint)hint.innerHTML=hint.innerHTML.replace(/ experimental/,'');
 if(!inApp()&&!view.querySelector('.dl088')){const es=view.querySelector('.es-home');(es||hero)?.insertAdjacentHTML('afterend',dl088())}}
const r088=render;render=function(){const r=r088.apply(this,arguments);try{fixHome088()}catch(e){console.warn('home088',e)}return r};
try{fixHome088()}catch(e){}
})();
