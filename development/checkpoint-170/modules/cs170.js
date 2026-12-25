/* 1.7 — CS Manager: fotos e escudos embutidos. O endereço antigo (HLTV) não abre dentro de outro site, então nada aparecia: nem escudo, nem foto.
   CSIMG170.p = nick → webp 168×168 recortado; .t = organização → webp. Sem imagem: silhueta limpa (jogador) ou emblema próprio (organização). */
(function(){const D=window.CSIMG170;if(!D)return;const P={},T={};for(const k in D.p)P[k.toLowerCase()]='data:image/webp;base64,'+D.p[k];for(const k in D.t)T[k.toLowerCase()]='data:image/webp;base64,'+D.t[k];
const on=()=>typeof es!=='undefined'&&es?.mode==='cs'&&typeof page!=='undefined'&&(page==='es'||page==='csSaves49');let n=0;
const pic=x=>P[String(x||'').trim().toLowerCase()]||'',logo=x=>T[String(x||'').trim().toLowerCase()]||'';
function bust(name,cls){return '<span class="sil170 '+esc(cls||'')+'" role="img" aria-label="'+esc(name||'Jogador')+'"><svg viewBox="0 0 64 64" aria-hidden="true"><path d="M5 66c0-17 9-23 20-25 3 3 11 3 14 0 11 2 20 8 20 25z" fill="#2b323d"/><path d="M25 41c3 5 11 5 14 0l2 1c-3 7-15 7-18 0z" fill="#ffc400"/><path d="M27 33h10v9c-2 4-8 4-10 0z" fill="#8d95a1"/><ellipse cx="32" cy="23" rx="10.5" ry="12.5" fill="#aab1bc"/><path d="M20 22c0-9 5-14 12-14s12 5 12 14" fill="none" stroke="#1a1e25" stroke-width="3"/><rect x="17.5" y="20" width="5" height="9" rx="2.5" fill="#1a1e25"/><rect x="41.5" y="20" width="5" height="9" rx="2.5" fill="#1a1e25"/></svg></span>'}
const img=(u,name,cls)=>'<img class="'+esc(cls||'')+' cs170" src="'+u+'" alt="'+esc(name)+'">';
const isP=h=>/<img/.test(h||'')&&!/hltv\.org/.test(h);
/* jogador */
const p0=person8;person8=function(p,cls='person-photo'){if(!p||!on()||p.photo8||customPerson8(p)&&p.photo8)return p0.apply(this,arguments);const u=pic(p.name);if(u)return img(u,p.name,cls);const h=p0.apply(this,arguments);return isP(h)&&!/person-marker8/.test(h)?h:bust(p.name,cls)};
const f0=face;face=function(name,cls='person-photo'){if(!on())return f0.apply(this,arguments);const u=pic(name);if(u)return img(u,name,cls);const h=f0.apply(this,arguments);return isP(h)?h:bust(name,cls)};
const m0=marker8;marker8=function(p,cls='person-photo'){if(!p||!on()||p.photo8)return m0.apply(this,arguments);const u=pic(p.name);return u?img(u,p.name,cls):bust(p.name,cls)};
if(typeof photoVisual==='function'){const v0=photoVisual;photoVisual=function(name,cls){if(!on())return v0.apply(this,arguments);const u=pic(name);if(u)return img(u,name,cls);const h=v0.apply(this,arguments);return isP(h)?h:bust(name,cls)}}
if(typeof esPortrait541==='function'){const e0=esPortrait541;esPortrait541=function(p){if(!p||p.photo8)return e0.apply(this,arguments);const u=pic(p.name);return u?img(u,p.name,'fm-photo'):bust(p.name,'fm-photo')}}
if(typeof csPhoto54==='function'){const c0=csPhoto54;csPhoto54=function(x){const u=pic(x);if(u)return u;const h=c0.apply(this,arguments);return /hltv\.org/.test(h||'')?'':h}}
/* organização */
const cust=x=>es?.rosters?.find(t=>t.name===x)?.custom8;
const t0=teamVisual;teamVisual=function(x,cls='team-logo'){if(!on()||cust(x))return t0.apply(this,arguments);const u=logo(x);if(u)return img(u,x,cls);const h=t0.apply(this,arguments);return /hltv\.org/.test(h||'')&&typeof emblem096==='function'?emblem096(x,cls):h};
const b0=clubBadge8;clubBadge8=function(t,cls='realcrest'){if(!t||!on()||t.custom8||t.custom)return b0.apply(this,arguments);const u=logo(t.name);return u?img(u,t.name,cls):b0.apply(this,arguments)};
/* qualquer imagem que ainda aponte para o endereço que não abre é trocada antes de aparecer quebrada */
function sweep(root){for(const im of root.querySelectorAll?.('img[src*="hltv.org"]')||[]){const a=im.alt||'',L=/teamlogo/.test(im.src),u=L?logo(a):pic(a);if(u){im.src=u;im.removeAttribute('onerror');im.classList.add('cs170')}else if(!L){const s=document.createElement('span');s.innerHTML=bust(a,im.className);im.replaceWith(s.firstChild)}}}
new MutationObserver(l=>{if(!on())return;for(const m of l)for(const x of m.addedNodes)if(x.nodeType===1){if(x.matches('img[src*="hltv.org"]'))sweep(x.parentNode||document);else sweep(x)}}).observe(document.documentElement,{childList:true,subtree:true});
/* a dica de uma aba não fica na frente dos botões de outra */
if(typeof esDraw==='function'){const d0=esDraw;esDraw=function(){const r=d0.apply(this,arguments);try{const t=document.querySelector('.tip57');if(t){if(t.dataset.tab170&&t.dataset.tab170!==esTab)t.remove();else t.dataset.tab170=esTab}}catch(e){}return r}}
window.CS170={pic,logo,bust}})();
