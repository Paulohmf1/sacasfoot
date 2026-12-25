/* 1.9.1 — revisão geral das telas: conteúdo no lugar certo em cada aba */
(function(){
if(typeof fmDraw!=='function')return;
const d0=fmDraw;
fmDraw=function(){const r=d0.apply(this,arguments);
 try{if(page==='fm'&&fm&&!fm.half&&!fm.challenge&&ft==='Elenco'&&view.querySelector('.nav070')){
  const cur=S27.Elenco,sub=view.querySelector('.sub27');
  if(cur!=='Escalação')view.querySelectorAll(':scope>.strip082,:scope>.lg097').forEach(e=>e.remove());
  if(cur==='Funções'&&sub&&!view.querySelector('.roles23'))sub.insertAdjacentHTML('afterend',roles22Panel());
 }}catch(e){console.error('rev191',e)}
 return r};
})();
