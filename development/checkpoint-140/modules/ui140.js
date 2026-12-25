/* 1.4 — tema claro/escuro e marca das telas do site/minigames (html.mg140). O tema fica salvo em sacas.tema. */
(function(){const MG=['home','s100','s89','r140'],root=document.documentElement;
 const mark=()=>{try{root.classList.toggle('mg140',MG.includes(typeof page==='string'?page:'home'))}catch(e){}};
 const icon=()=>root.dataset.tema==='claro'?'☾':'☀';
 window.tema140=function(){const v=root.dataset.tema==='claro'?'escuro':'claro';root.dataset.tema=v;try{localStorage.setItem('sacas.tema',v)}catch(e){}document.querySelectorAll('.th140').forEach(b=>{b.textContent=icon();b.setAttribute('aria-label',v==='claro'?'Usar tema escuro':'Usar tema claro')})};
 const addBtn=()=>{const rt=document.querySelector('.bar92 .rt92');if(rt&&!rt.querySelector('.th140'))rt.insertAdjacentHTML('afterbegin','<button class="th140" onclick="tema140()" title="Tema claro ou escuro" aria-label="'+(root.dataset.tema==='claro'?'Usar tema escuro':'Usar tema claro')+'">'+icon()+'</button>')};
 const rd=window.render;if(typeof rd==='function'){window.render=function(){const r=rd.apply(this,arguments);mark();addBtn();return r}}
 new MutationObserver(()=>{mark();addBtn()}).observe(document.body,{childList:true,subtree:false});
 setInterval(mark,1000);mark();addBtn();requestAnimationFrame(()=>root.classList.add('ok140'))})();
