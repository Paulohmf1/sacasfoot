// Shared player: rendering only, no game writes; each event is a snapshot, not a pending transaction.
const SacasScenes52=(()=>{
 const KEY='sacas.cinematics52',DURATION=6500,cache={};let active=null;
 const safe=s=>String(s??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
 const initials=s=>String(s||'?').trim().split(/\s+/).slice(0,2).map(x=>x[0]?.toUpperCase()).join('');
 const browser=()=>typeof document!=='undefined'&&typeof HTMLElement!=='undefined'&&document.body instanceof HTMLElement;
 let reduced=false;try{reduced=matchMedia('(prefers-reduced-motion: reduce)').matches===true}catch{}
 function settings(){try{const raw=JSON.parse(localStorage.getItem(KEY)||'{}');return {enabled:typeof raw.enabled==='boolean'?raw.enabled:!reduced,speed:[1,2,4].includes(raw.speed)?raw.speed:1}}catch{return {enabled:!reduced,speed:1}}}
 function set(patch){const next={...settings(),...patch};try{localStorage.setItem(KEY,JSON.stringify(next))}catch{}return next}
 function fallback(name){return '<span class="s52-fallback">'+safe(initials(name))+'<small>SEM FOTO</small></span>'}
 function photo(p){return p.photo||fallback(p.name)}
 function stageHTML(e){
  const lineup=e.kind==='lineup',cs=e.mode==='cs';
  return '<div class="s52-stage '+(cs?'s52-cs':'s52-fm')+(lineup?' s52-lineup':'')+'"><div class="s52-lines"></div><div class="s52-beam"></div><div class="s52-wall">'+(cs?'ROSTER':'WELCOME')+'</div><div class="s52-copy"><div class="s52-kicker">'+(cs?'CS MANAGER':'SACASFOOT')+'</div><div class="s52-title">'+safe(e.title)+'</div><div class="s52-player">'+safe(e.name)+'</div><div class="s52-club">'+(e.logo||'')+safe(e.club)+(e.subtitle?' · '+safe(e.subtitle):'')+'</div></div>'+(lineup?'<div class="s52-line">'+e.players.map(p=>'<div class="s52-member">'+photo(p)+'<b>'+safe(p.name)+'</b><small class="s52-role">'+safe(p.role)+'</small></div>').join('')+'</div>':'<div class="s52-portrait-slot">'+photo(e)+'</div><div class="s52-prop">'+(e.prop||'')+'<div>'+safe(e.detail||'')+'<small>'+safe(e.detailSub||'')+'</small></div></div>')+'<div class="s52-footer-line"><span>SIMULAÇÃO · CARREIRA</span><span>TÁ DE SACAS</span></div></div>';
 }
 const ease=(t)=>{t=Math.min(1,Math.max(0,t));return t*t*(3-2*t)};
 function pose(el,t,motion=true){const a=(start,end)=>motion?ease((t-start)/(end-start)):1;el.style.setProperty('--copy',a(100,1200));el.style.setProperty('--portrait',a(650,2200));el.style.setProperty('--prop',a(2300,3400));el.style.setProperty('--sweep',a(200,2300))}
 function scope(mode){return mode==='fm'?(typeof fm==='undefined'?null:fm):(typeof es==='undefined'?null:es)}
 function recent(mode){const item=cache[mode];return item&&item.scope===scope(mode)?item.event:undefined}
 function saveEvent(e){if(!e||!['fm','cs'].includes(e.mode))return false;cache[e.mode]={event:e,scope:scope(e.mode)};if(browser())document.querySelectorAll('.s52-menu').forEach(m=>{if(m.dataset.mode===e.mode){const b=m.querySelector('[data-s52=recent]');if(b)b.disabled=false}});return true}
 function close(){if(!active)return;const a=active;active=null;cancelAnimationFrame(a.frame);a.root.remove();document.body.style.overflow=a.overflow;document.removeEventListener('keydown',a.keys);a.focus?.focus?.()}
 function show(e,manual=false){
  if(!browser()||!e||(!manual&&!settings().enabled))return false;
  close();
  const root=document.createElement('div');root.className='s52-overlay';root.innerHTML='<section role="dialog" aria-modal="true" aria-label="Apresentação da carreira" class="s52-dialog"><header class="s52-toolbar"><strong>APRESENTAÇÃO</strong><button data-s52="skip" class="s52-primary">Fechar / pular</button></header>'+stageHTML(e)+'<footer class="s52-bottom"><progress max="'+DURATION+'" value="0" aria-label="Progresso"></progress><span class="s52-time">0:00 / 0:06</span><button data-s52="play">Pausar</button><button data-s52="replay">Rever</button><select aria-label="Velocidade"><option value="1">1×</option><option value="2">2×</option><option value="4">4×</option></select><label><input type="checkbox"> Cenas automáticas</label></footer></section>';
  const a={root,focus:document.activeElement,t:0,last:null,playing:true,frame:null,overflow:document.body.style.overflow};
  active=a;document.body.append(root);document.body.style.overflow='hidden';
  const stage=root.querySelector('.s52-stage'),progress=root.querySelector('progress'),time=root.querySelector('.s52-time'),play=root.querySelector('[data-s52=play]'),speed=root.querySelector('select'),check=root.querySelector('input');
  // Load failures show honest identification — never a substitute photo.
  root.querySelectorAll('.s52-portrait-slot img,.s52-member img').forEach(img=>{const fail=()=>{const t=document.createElement('template');t.innerHTML=fallback(img.alt||e.name);img.replaceWith(t.content)};img.addEventListener('error',fail,{once:true});if(img.complete&&!img.naturalWidth)fail()});
  speed.value=String(settings().speed);check.checked=settings().enabled;
  function draw(){pose(stage,a.t,!reduced);progress.value=a.t;time.textContent='0:0'+Math.floor(a.t/1000)+' / 0:06';play.textContent=a.t>=DURATION?'Rever':a.playing?'Pausar':'Continuar'}
  function tick(now){if(active!==a)return;if(a.last!==null&&a.playing)a.t=Math.min(DURATION,a.t+Math.min(100,now-a.last)*Number(speed.value));a.last=now;if(a.t>=DURATION)a.playing=false;draw();a.frame=requestAnimationFrame(tick)}
  play.onclick=()=>{if(a.t>=DURATION)a.t=0;a.playing=!a.playing;draw()};root.querySelector('[data-s52=replay]').onclick=()=>{a.t=0;a.playing=true;draw()};
  root.querySelector('[data-s52=skip]').onclick=close;speed.onchange=()=>set({speed:Number(speed.value)});check.onchange=()=>set({enabled:check.checked});
  a.keys=ev=>{if(ev.key==='Escape'){ev.preventDefault();ev.stopPropagation();close()}else if(ev.key==='Tab'){const els=[...root.querySelectorAll('button,input,select')],i=els.indexOf(document.activeElement);if((!ev.shiftKey&&i===els.length-1)||(ev.shiftKey&&i===0)){ev.preventDefault();els[ev.shiftKey?els.length-1:0].focus()}}};
  document.addEventListener('keydown',a.keys);root.querySelector('[data-s52=skip]').focus();draw();a.frame=requestAnimationFrame(tick);return true;
 }
 function emit(e,auto=true){if(!saveEvent(e))return false;if(auto)show(e);return true}
 function menu(mode,host){if(!browser()||!host||host.querySelector('.s52-menu'))return;const m=document.createElement('section');m.className='s52-menu';m.dataset.mode=mode;m.innerHTML='<b>Cenas da carreira</b><button data-s52="toggle"></button><button data-s52="recent">Rever última cena</button>';const t=m.querySelector('[data-s52=toggle]'),r=m.querySelector('[data-s52=recent]');function update(){t.textContent=settings().enabled?'Automáticas: sim':'Automáticas: não';r.disabled=!recent(mode)}t.onclick=()=>{set({enabled:!settings().enabled});update()};r.onclick=()=>show(recent(mode),true);update();host.append(m)}
 return {emit,show,close,menu,settings,set,stageHTML,pose,last:recent,duration:DURATION};
})();
