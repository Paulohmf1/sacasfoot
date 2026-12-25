/* 0.92 — navegação no topo: substitui o menu lateral (desktop) e a barra fixa de baixo (celular). Os botões reaproveitam os do menu antigo, que continua no DOM, escondido. */
(function(){
const aside=document.querySelector('aside');if(!aside)return;
document.body.classList.add('top92');
const items=()=>[...aside.querySelectorAll('button')].filter(b=>b.id!=='pin21'&&getComputedStyle(b).display!=='none');
const bar=document.createElement('div');bar.className='bar92';
bar.innerHTML='<div class="in92"><button class="br92" type="button" aria-label="Início"><b>//</b> TÁ DE SACAS</button><nav class="nv92" aria-label="Principal"></nav><div class="rt92"><button class="sh92" type="button">Compartilhar</button><button class="mb92" type="button" aria-label="Abrir menu" aria-expanded="false"><span></span><span></span><span></span></button></div></div>';
document.body.insertBefore(bar,document.body.firstChild);
const nv=bar.querySelector('.nv92'),mb=bar.querySelector('.mb92');
function build(){nv.innerHTML='';items().forEach(b=>{const x=document.createElement('button');x.type='button';x.textContent=b.textContent.trim();x.onclick=()=>{close();b.click();sync()};nv.appendChild(x)});sync()}
function sync(){const its=items(),btns=[...nv.children];if(its.length!==btns.length||its.some((b,i)=>b.textContent.trim()!==btns[i].textContent)){build();return}const pg=typeof page==='string'?page:'',own=its.some(b=>b.dataset.page===pg);its.forEach((b,i)=>btns[i].classList.toggle('on',own?b.dataset.page===pg:(pg&&pg!=='home'?b.dataset.page==='managers':b.classList.contains('active'))))}
function close(){bar.classList.remove('open');mb.setAttribute('aria-expanded','false')}
mb.onclick=()=>{const o=!bar.classList.contains('open');bar.classList.toggle('open',o);mb.setAttribute('aria-expanded',String(o))};
bar.querySelector('.br92').onclick=()=>{close();const h=aside.querySelector('[data-page="home"]');h?h.click():go('home');sync()};
bar.querySelector('.sh92').onclick=()=>{try{shareGame()}catch(e){}};
document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
document.addEventListener('click',e=>{if(bar.classList.contains('open')&&!bar.contains(e.target))close()});
build();
function steppers(){view.querySelectorAll('select[data-chip072]').forEach(sel=>{const row=sel.nextElementSibling;if(!row||!row.classList.contains('chips072')||sel.options.length<=12||row.dataset.st92)return;row.dataset.st92=1;row.style.display='none';
 const st=document.createElement('div');st.className='step092';const i=sel.selectedIndex,n=sel.options.length;
 st.innerHTML='<button type="button" aria-label="Anterior"'+(i<=0?' disabled':'')+'>‹</button><b>'+sel.options[i].text+'</b><small>'+(i+1)+' de '+n+'</small><button type="button" aria-label="Próximo"'+(i>=n-1?' disabled':'')+'>›</button>';
 const goTo=k=>{if(k<0||k>=n)return;sel.selectedIndex=k;sel.dispatchEvent(new Event('change',{bubbles:true}))};
 const [a,b]=st.querySelectorAll('button');a.onclick=()=>goTo(i-1);b.onclick=()=>goTo(i+1);row.after(st)})}
function fixPages(){if(typeof page==='undefined'||!view)return;steppers();if(page==='managers'){const h=view.querySelector('h1,h2');if(h&&/Managers/.test(h.textContent))h.textContent='Carreira';view.querySelectorAll('.tile b').forEach(b=>{if(b.textContent.trim()==='Football Manager'){b.textContent='Sacasfoot';const sm=b.parentElement.querySelector('small:not(.status)');if(sm)sm.textContent='Manager de futebol'}else if(b.textContent.trim()==='CS Manager'){const sm=b.parentElement.querySelector('small:not(.status)');if(sm)sm.textContent='Manager de Counter-Strike 2'}})}}
const r92=render;render=function(){const r=r92.apply(this,arguments);try{sync();fixPages()}catch(e){}return r};try{fixPages()}catch(e){}
new MutationObserver(()=>{try{sync()}catch(e){}}).observe(aside,{subtree:true,attributes:true,attributeFilter:['class']});
})();
