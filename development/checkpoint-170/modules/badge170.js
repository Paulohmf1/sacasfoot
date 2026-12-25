/* 1.7 — escudos reais em todos os clubes. BADGE170.br = imagem embutida (não depende de internet); .w = id ESPN; .dark = usa a versão clara do escudo; .glow = contorno claro.
   Escudo que não abre ou não existe vira um brasão desenhado com as cores do clube, nunca iniciais num quadrado. */
(function(){const D=window.BADGE170;if(!D||typeof clubBadge8!=='function')return;const dark=new Set(D.dark.map(String));let n=0;
const foot=()=>typeof page!=='undefined'&&page==='fm';
function src(t){const c=t.league23||(foot()&&fm?.world23?.teams?.find(x=>x.name===t.name)?.league23)||'';const own=!c||/^bra\./.test(c);
 if(own&&D.br[t.name])return ['data:image/webp;base64,'+D.br[t.name],''];
 const id=c&&D.w[t.name+'@'+c]||D.w[t.name];if(id)return ['https://a.espncdn.com/combiner/i?img=/i/teamlogos/soccer/500'+(dark.has(String(id))?'-dark':'')+'/'+id+'.png&w=160&h=160',''];
 return D.br[t.name]?['data:image/webp;base64,'+D.br[t.name],'']:null}
const lum=h=>{const m=/^#?([0-9a-f]{6})/i.exec(h||'');if(!m)return 120;const v=parseInt(m[1],16);return .3*(v>>16)+.59*(v>>8&255)+.11*(v&255)};
/* brasão com as cores da camisa 1 */
function draw(t,cls){let k=null;try{k=t&&(realKit062(t,1)||baseKit057(t))}catch(e){}let a=k?.c1||'#2b3440',b=k?.c2||'#e8e8e8';if(k?.k150)a='#'+k.k150[0];if(!/^#[0-9a-f]{6}$/i.test(b)||Math.abs(lum(a)-lum(b))<45)b=lum(a)>140?'#1b1d22':'#f2f2f2';
 const w=String(t.name||'').replace(/[-–].*$/,'').split(/\s+/).filter(x=>!/^(d[aeo]s?|e|fc|cf|ec|sc|ac)$/i.test(x)),s=(w.length>1?w.map(x=>x[0]).join('').slice(0,3):(w[0]||'?').slice(0,3)).toUpperCase(),id='b170'+(n++);
 return '<svg class="'+esc(cls||'realcrest')+' crest170" viewBox="0 0 64 72" role="img" aria-label="'+esc(t.name)+'"><defs><clipPath id="'+id+'"><path d="M6 6c9 3 17 3 26-2 9 5 17 5 26 2v30c0 16-12 26-26 33C18 62 6 52 6 36z"/></clipPath></defs><g clip-path="url(#'+id+')"><path fill="'+a+'" d="M0 0h64v72H0z"/><path fill="'+b+'" d="M0 25h64v21H0z"/></g><path d="M6 6c9 3 17 3 26-2 9 5 17 5 26 2v30c0 16-12 26-26 33C18 62 6 52 6 36z" fill="none" stroke="'+b+'" stroke-width="3"/><path d="M4 4c10 4 19 3 28-2 9 5 18 6 28 2v32c0 17-13 28-28 35C17 64 4 53 4 36z" fill="none" stroke="#0007" stroke-width="1.5"/><text x="32" y="41" text-anchor="middle" font-family="Arial,sans-serif" font-weight="800" font-size="'+(s.length>2?15:18)+'" fill="'+a+'">'+esc(s)+'</text></svg>'}
function find(name){try{return allTeams26().find(t=>t.name===name)||null}catch(e){return null}}
window.bad170=function(el){try{const s=document.createElement('span'),nm=el.alt;s.innerHTML=draw(find(nm)||{name:nm},el.className.replace(/bd170/,''));el.replaceWith(s.firstChild)}catch(e){el.style.visibility='hidden'}};
function badge(t,cls){const s=src(t);return s?'<img class="'+esc(cls||'realcrest')+' bd170" src="'+esc(s[0])+'" alt="'+esc(t.name)+'" '+(s[0][0]==='d'?'':'decoding="async" loading="lazy" referrerpolicy="no-referrer" ')+'onerror="bad170(this)">':''}
const c0=clubBadge8;clubBadge8=function(t,cls='realcrest'){if(!t||!foot()||t.custom||t.custom8||t.crest8||t.patch27)return c0.apply(this,arguments);
 const b=badge(t,cls);if(b)return b;const h=c0.apply(this,arguments);return /<img/.test(h||'')?h:draw(t,cls)};
const get=n=>{n=String(n);const t=foot()&&fm?.teams?.find(t=>t.name===n);return t||{name:n.split(' (')[0]}};
const v0=teamVisual;teamVisual=function(n,cls='team-logo'){if(!foot())return v0.apply(this,arguments);const t=get(n);if(t.custom||t.custom8)return v0.apply(this,arguments);return badge(t,cls)||v0.apply(this,arguments)};
const r0=crest;crest=function(n){if(!foot())return r0.apply(this,arguments);const t=get(n);if(t.custom||t.custom8)return r0.apply(this,arguments);return badge(t,'realcrest')||r0.apply(this,arguments)};
/* endereço leve (e versão clara quando o escudo é escuro) para as telas que usam o link direto */
window.L170=u=>{const m=/teamlogos\/soccer\/500(?:-dark)?\/(\d+)\.png/.exec(u||'');return m?'https://a.espncdn.com/combiner/i?img=/i/teamlogos/soccer/500'+(dark.has(m[1])?'-dark':'')+'/'+m[1]+'.png&w=96&h=96':u};
window.W170=(t,cls)=>{const b=badge({name:t.name,league23:t.league23||'x'},cls);return b||(t.logo?'<img class="'+cls+'" src="'+esc(L170(t.logo))+'" alt="'+esc(t.name)+'" loading="lazy" onerror="bad170(this)">':draw(t,cls))};
window.BADGE170.badge=badge;window.BADGE170.draw=draw})();
