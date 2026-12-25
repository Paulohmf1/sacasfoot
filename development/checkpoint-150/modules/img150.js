/* 1.5 — fotos: só entram as revisadas (rosto, atual, no clube). PHOTO150.url = id ESPN → foto; PHOTO150.espn = ids com foto da ESPN que abre e é recente.
   Sem foto aprovada: silhueta limpa com a camisa do clube. Foto que falha ao abrir vira a mesma silhueta, nunca iniciais nem ícone quebrado. */
(function(){const D=window.PHOTO150;if(!D||typeof person8!=='function')return;const OK=new Set(String(D.espn||'').split(',')),U=D.url||{},DROP=new Set(D.drop||[]);let n=0;
let tm=new Map(),key='';
function teamOf(p){if(!p||!window.fm&&typeof fm==='undefined')return null;try{const k=fm.season+':'+fm.round+':'+fm.club;if(k!==key||!tm.has(p.id)){tm=new Map();key=k;for(const t of allTeams26())for(const x of t.players)tm.set(x.id,t)}return tm.get(p.id)||null}catch(e){return null}}
function bust(t){let k=null;try{k=t&&(isCustom062(t)?customKits062(t)[0]:realKit062(t,1)||baseKit057(t))}catch(e){}k=k||{c1:'#4a4e58',c2:'#6b707c'};const id='ph150'+(n++),S='M6 66c0-15 9-21 19-23 2 4 12 4 14 0 10 2 19 8 19 23z';
 return '<svg viewBox="0 0 64 64" aria-hidden="true"><defs><clipPath id="'+id+'"><path d="'+S+'"/></clipPath></defs><g clip-path="url(#'+id+')"><rect y="36" width="64" height="30" fill="'+k.c1+'"/>'+(k.k150?'<rect y="36" width="64" height="30" fill="#'+k.k150[0]+'"/>'+(k.k150[1]?'<image href="'+KIT150.url('body',k.k150[1])+'" x="8" y="39" width="48" height="74" preserveAspectRatio="none" onerror="this.remove()"/>':''):'<path d="M0 44h14v22H0zM50 44h14v22H50z" fill="'+k.c2+'"/>')+'</g><path d="M27 34h10v9c-2 4-8 4-10 0z" fill="#9aa0ab"/><ellipse cx="32" cy="24" rx="10.5" ry="12.5" fill="#b4bac4"/><path d="'+S+'" fill="none" stroke="#0005"/></svg>'}
function ph(name,cls,t){return '<span class="ph150 '+esc(cls||'person-photo')+'" role="img" aria-label="'+esc(name||'Atleta')+'">'+bust(t)+'</span>'}
const foot=()=>typeof page!=='undefined'&&page==='fm'&&typeof fm!=='undefined'&&fm;
const img=(p,u,cls)=>'<img class="'+esc(cls)+'" src="'+esc(u)+'" alt="'+esc(p.name)+'" decoding="async" loading="lazy" onerror="ini086(this)">';
/* devolve a foto aprovada ou '' */
let inP=0;const p0=person8;person8=function(p,cls='person-photo'){if(!p||!foot()||customPerson8(p)||p.custom8||p.photo8)return p0.apply(this,arguments);
 const id=String(p.espn14??'');if(!id)return '';
 if(U[id])return img(p,U[id],cls);if(DROP.has(id))return '';
 let h='';inP++;try{h=p0.apply(this,arguments)||''}finally{inP--}const m=/src="([^"]+)"/.exec(h);if(!m)return OK.has(id)?img(p,'https://a.espncdn.com/i/headshots/soccer/players/full/'+id+'.png',cls):'';
 const s=m[1];if(s.startsWith('data:'))return h;if(/espncdn/.test(s))return OK.has(id)?h:'';if(/wikimedia|wikipedia|\/thumb\//.test(s))return OK.has(id)?img(p,'https://a.espncdn.com/i/headshots/soccer/players/full/'+id+'.png',cls):'';return h};
const m0=marker8;marker8=function(p,cls='person-photo'){if(!p||!foot()||customPerson8(p)&&(p.photo8||p.custom8))return m0.apply(this,arguments);return person8(p,cls)||ph(p.name,cls,teamOf(p))};
const f0=footballPhoto54;footballPhoto54=function(p){if(inP)return f0(p);const m=/src="([^"]+)"/.exec(p?person8(p)||'':'');return m&&!m[1].startsWith('data:')?m[1].replace(/&amp;/g,'&'):foot()?'':f0(p)};
function byName(a){try{for(const t of [fm.teams[fm.club],...allTeams26()])if(t.players.some(x=>x.name===a))return t}catch(e){}return null}
function swap(el){try{const s=document.createElement('span');s.innerHTML=ph(el.alt,el.className.replace(/\bini086\b/g,''),byName(el.alt));el.replaceWith(s.firstChild)}catch(e){el.style.visibility='hidden'}}
const i0=window.ini086;window.ini086=function(el){if(foot())return swap(el);return i0?.(el)};
const e0=photoError54;photoError54=function(el){if(!foot()||el.dataset.offline54)return e0(el);swap(el)};
window.IMG150={ph,bust,teamOf};})();
