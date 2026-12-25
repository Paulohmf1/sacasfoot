/* 0.96 — CS Manager: emblema próprio (gerado pelo nome) para toda organização sem logo verificado, em vez de “—” ou “?”. Logos reais verificados continuam onde existem. */
(function(){
const PAL=[['#ffc400','#111'],['#e11d48','#fff'],['#2563eb','#fff'],['#16a34a','#fff'],['#7c3aed','#fff'],['#f97316','#111'],['#0891b2','#fff'],['#e4e4e7','#111'],['#be123c','#ffd166'],['#0f766e','#e6fffb'],['#1d4ed8','#ffc400'],['#a21caf','#fff']];
const SH=['M50 4 92 26v48L50 96 8 74V26z','M50 4c18 8 30 8 42 6v40c0 26-18 40-42 46C26 90 8 76 8 50V10c12 2 24 2 42-6z','M14 10h72l6 18-6 58H14L8 28z','M50 4 96 50 50 96 4 50z'];
function h(s){let x=2166136261;for(const c of String(s))x=Math.imul(x^c.charCodeAt(0),16777619);return x>>>0}
function ini(n){n=String(n||'?').replace(/[^\p{L}\p{N} ]/gu,' ').trim();const w=n.split(/\s+/).filter(Boolean);let t=w.length>1?w.slice(0,3).map(x=>x[0]).join(''):(n.match(/[A-Z0-9]/g)||[]).join('').slice(0,3);if(t.length<2)t=n.slice(0,3);return t.toUpperCase()}
window.emblem096=function(name,cls){const k=h(name),[bg,fg]=PAL[k%PAL.length],sh=SH[(k>>>4)%SH.length],t=ini(name),fs=t.length>2?30:38,stripe=(k>>>8)%3;
 return '<svg class="em096 '+(cls||'')+'" viewBox="0 0 100 100" role="img" aria-label="Emblema de '+String(name).replace(/[<>"&]/g,'')+'"><defs><clipPath id="c'+k+'"><path d="'+sh+'"/></clipPath></defs><path d="'+sh+'" fill="'+bg+'"/>'+
  (stripe===1?'<rect x="0" y="62" width="100" height="10" fill="'+fg+'" opacity=".22" clip-path="url(#c'+k+')"/>':stripe===2?'<path d="M0 100 100 0v22L22 100z" fill="'+fg+'" opacity=".14" clip-path="url(#c'+k+')"/>':'')+
  '<path d="'+sh+'" fill="none" stroke="'+fg+'" stroke-opacity=".35" stroke-width="4"/><text x="50" y="'+(50+fs*.36)+'" text-anchor="middle" font-family="Inter,system-ui,sans-serif" font-weight="900" font-size="'+fs+'" fill="'+fg+'" letter-spacing="-1">'+t.replace(/[<>&]/g,'')+'</text></svg>'};
const isCS=()=>typeof es!=='undefined'&&es&&es.mode==='cs'&&typeof page!=='undefined'&&page!=='fm'&&page!=='home';
const tv96=teamVisual;teamVisual=function(n,cls='team-logo'){const r=tv96.apply(this,arguments);try{if(isCS()&&(!r||!/<img/.test(r)))return emblem096(n,cls)}catch(e){}return r};
function nameNear(el){const t=(el.getAttribute('title')||'').split(' · ')[0].trim();if(t&&t!=='Imagem')return t;const box=el.closest('button,article,section,.card,div');const b=box&&box.querySelector('b,strong,h3');return b?b.textContent.trim():''}
function fix(){if(!isCS()||!view)return;view.querySelectorAll('.missing055,.s61-missing').forEach(el=>{const tx=el.textContent.trim();if(tx!=='—'&&tx!=='?')return;const n=nameNear(el);if(!n)return;el.outerHTML=emblem096(n,el.className.replace(/missing055|s61-missing/g,''))});
 view.querySelectorAll('.badge541').forEach(b=>{if(b.children.length||b.textContent.trim())return;const n=b.parentElement?.querySelector('b')?.textContent.trim();if(n)b.innerHTML=emblem096(n,'pkl39')})}
const rd=render;render=function(){const r=rd.apply(this,arguments);try{fix()}catch(e){}return r};
let q=0;new MutationObserver(()=>{if(q)return;q=1;requestAnimationFrame(()=>{q=0;try{fix()}catch(e){}})}).observe(document.getElementById('view')||document.body,{childList:true,subtree:true});
if(typeof esDraw==='function'){const ed=esDraw;esDraw=function(){const r=ed.apply(this,arguments);try{fix()}catch(e){}return r}}
})();
