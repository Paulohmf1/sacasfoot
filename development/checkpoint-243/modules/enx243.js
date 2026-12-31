/* enx243 — "ver mais" nas listas encurtadas */
(()=>{
const liga=(sel,filho,tx,cls)=>view.querySelectorAll(sel).forEach(e=>{if(e.dataset.v243||!e.querySelector(filho))return;e.dataset.v243=1;const b=document.createElement('button');b.className='ver243';b.textContent=tx;b.onclick=()=>{e.classList.add(cls);b.remove()};e.append(b)});
const mais=()=>{try{liga('.leaders068','.awardrow068:nth-of-type(n+6)','Ver os 10 primeiros','todos243');
 const n=view.querySelector('.nw236 .gr236');if(n&&n.children.length>6&&!n.dataset.v243){n.dataset.v243=1;const b=document.createElement('button');b.className='ver243';b.textContent='Mais '+(n.children.length-6)+' notícias';b.onclick=()=>{n.closest('.nw236').classList.add('tudo243');b.remove()};n.after(b)}
 const l=view.querySelector('.fi2 .ld2');if(l&&l.children.length>12&&!l.dataset.v243){l.dataset.v243=1;const b=document.createElement('button');b.className='ver243';b.textContent='Ver todas';b.onclick=()=>{l.classList.add('tudo243');b.remove()};l.after(b)}}catch(e){console.warn('enx243',e)}};
const a=fmDraw;fmDraw=function(){const r=a.apply(this,arguments);mais();return r};
const b=esDraw;esDraw=function(){const r=b.apply(this,arguments);mais();return r};
})();
