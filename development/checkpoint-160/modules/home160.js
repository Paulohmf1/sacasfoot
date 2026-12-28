/* 1.6 — página inicial: faixa com a versão atual (lida do próprio site) e menu do topo marca Início nos minigames */
(function(){
const ver=(document.querySelector('meta[name="sacas-versao"]')||{}).content||'';
const MG={s89:1,s100:1,r140:1,p170:1,v228:1,k228:1,e228:1};
function fix(){try{
 if(typeof page==='undefined'||!view)return;
 if(page==='home'){const v=view.querySelector('.v100');if(v&&!v.dataset.v160){v.dataset.v160=1;const b=v.querySelector('b'),sp=v.querySelector('span');
   if(b)b.textContent='Versão '+ver;
   if(sp)sp.textContent='Achou um erro ou tem uma ideia para algum dos jogos? Conte para a gente, com print se puder.'}}
 const nv=document.querySelector('.bar92 .nv92');
 if(nv&&MG[page]){const hasM=[...nv.children].some(x=>x.textContent.trim()==='Minigames');[...nv.children].forEach((x,i)=>x.classList.toggle('on',hasM?x.textContent.trim()==='Minigames':i===0))}
}catch(e){}}
const rd=render;render=function(){const r=rd.apply(this,arguments);fix();setTimeout(fix,0);return r};
fix();
try{const nv=document.querySelector('.bar92 .nv92');if(nv)new MutationObserver(()=>{if(typeof page!=='undefined'&&MG[page]){const c=[...nv.children];const w=c.findIndex(x=>x.textContent.trim()==='Minigames'),k=w<0?0:w;if(c.length&&(!c[k].classList.contains('on')||c.some((x,i)=>i!==k&&x.classList.contains('on'))))fix()}}).observe(nv,{subtree:true,childList:true,attributes:true,attributeFilter:['class']})}catch(e){}
})();
