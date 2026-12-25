/* 0.98 — CS Manager: calendário mais claro (sua divisão e o próximo evento destacados) e emblema próprio quando o logo de uma organização não carrega. */
(function(){
const isCS=()=>typeof es!=='undefined'&&es&&es.mode==='cs'&&es.team>=0;
function polish(){if(!isCS()||!view)return;const me=esOwn()?.name;if(!me)return;
 const divs=view.querySelector('.divisions067');if(divs&&!divs.dataset.p98){divs.dataset.p98=1;[...divs.children].forEach(c=>{if(c.textContent.includes(me)){c.classList.add('me098');c.insertAdjacentHTML('afterbegin','<em class="tag098">SUA DIVISÃO</em>');
   }});if(!divs.querySelector('.me098'))divs.insertAdjacentHTML('beforebegin','<p class="el098"><b>'+me.replace(/[<>&]/g,'')+'</b> está na elite: não disputa o circuito de acesso e entra nos eventos pelo ranking.</p>')}
 const ev=view.querySelector('.events055');if(ev&&!ev.dataset.p98){ev.dataset.p98=1;const cards=[...ev.children],i=Number.isInteger(es.event)&&es.event>=0&&es.event<cards.length?es.event:0;const c=cards[i];if(c){c.classList.add('next098');c.insertAdjacentHTML('afterbegin','<em class="tag098">PRÓXIMO</em>')}}}
document.addEventListener('error',e=>{const im=e.target;if(!(im instanceof HTMLImageElement)||!isCS())return;if(!/t35logo|rk35/.test(im.className))return;const sp=im.nextElementSibling;if(!sp||sp.tagName!=='SPAN'||sp.dataset.e98)return;
 const li=im.closest('li,.t35id');const name=im.classList.contains('t35logo')?esOwn()?.name:(li?.querySelector('b,strong')?.textContent||[...li.childNodes].map(n=>n.textContent).join(' ').replace(sp.textContent,'').replace(/^\s*\d+\s*/,'').trim().split(/\s{2,}|\d{3,}/)[0]);
 if(name&&typeof emblem096==='function'){sp.dataset.e98=1;sp.innerHTML=emblem096(name.trim(),'em098');sp.classList.add('emw098')}},true);
const ed=esDraw;esDraw=function(){const r=ed.apply(this,arguments);try{polish()}catch(e){}return r};
const rd=render;render=function(){const r=rd.apply(this,arguments);try{polish()}catch(e){}return r};
})();
