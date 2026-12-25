/* 1.0 — ajustes gerais: faixa "Versão 1.0" na página inicial com atalho para relatar, e pequenos consertos de layout. */
(function(){
const rd=render;render=function(){const r=rd.apply(this,arguments);try{if(page==='home'&&view&&!view.querySelector('.v100')){const hh=view.querySelector('.hh91');if(hh)hh.insertAdjacentHTML('afterend','<section class="v100"><b>Versão 1.0</b><span>Nova versão de tudo: Sacasfoot, CS Manager, Placar Perfeito e Leilão. Achou um erro ou tem uma ideia? Conte para a gente, com print se puder.</span><button type="button" onclick="fb100&&fb100.open()">⚑ Relatar bug ou sugestão</button></section>')}}catch(e){}return r};
try{if(page==='home')render()}catch(e){}
})();
