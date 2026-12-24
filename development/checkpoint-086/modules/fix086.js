/* 0.86 — organização: textos desatualizados e duplicações */
(function(){
/* foto que não abre vira iniciais no mesmo lugar (não quebra a linha da tabela) */
window.ini086=function(img){try{const s=document.createElement('span');s.className=img.className+' ini086';s.textContent=(img.alt||'').split(' ').filter(Boolean).map(w=>w[0]).slice(0,2).join('').toUpperCase()||'•';img.replaceWith(s)}catch(e){img.style.visibility='hidden'}};
const d086=fmDraw;fmDraw=function(){const r=d086.apply(this,arguments);try{if(fm&&page==='fm'&&!fm.half){
 /* uma só faixa de táticas salvas por tela */
 const st=[...view.querySelectorAll('.strip082')];st.slice(1).forEach(e=>e.remove());
 /* Liga: a lista de outras ligas mora em Competições › Mundo */
 if(ft==='Liga')view.querySelectorAll(':scope > details.world072').forEach(e=>e.remove());
 /* texto antigo: jogos de copa já são jogáveis ao vivo */
 view.querySelectorAll('p.hint').forEach(p=>{if(p.textContent.includes('Por enquanto o jogo de copa é simulado'))p.textContent=p.textContent.replace(/ ?Por enquanto o jogo de copa é simulado; a partida narrada chega na próxima etapa\./,' Seus jogos de copa podem ser jogados ao vivo ou em simulação rápida.')});
}}catch(e){console.warn('fix086',e)}return r};
})();
