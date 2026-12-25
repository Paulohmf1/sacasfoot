/* 1.7 — ajustes que apareceram ao revisar todas as telas com as imagens novas. */
(function(){if(typeof fmDraw!=='function')return;
/* posições conferidas que faltavam na base 1.5 */
if(window.POS150)Object.assign(POS150,{272533:'LD/MD',252800:'LE/ME',253010:'ZAG',370814:'CA/PE',196873:'VOL/MC'});
const small=n=>{const t=fm?.teams?.find(t=>t.name===n)||(typeof allTeams26==='function'?allTeams26().find(t=>t.name===n):null)||{name:n};return clubBadge8(t,'mini170')};
window.mini170=n=>{try{return small(n)}catch(e){return ''}};
/* rostos nas tabelas de artilharia, assistências e notas */
let K='',IX=null;window.face170=(p,c)=>{try{const k=fm.season+':'+fm.round+':'+fm.club;if(k!==K||!IX){K=k;IX=new Map();for(const t of allTeams26())for(const x of t.players)IX.set(x.name+'|'+t.name,x),IX.has(x.name)||IX.set(x.name,x)}const x=IX.get(p.n+'|'+p.t)||IX.get(p.n);return x?marker8(x,c||'face170'):''}catch(e){return ''}};
/* garoto da base sem foto: silhueta com a camisa do clube no lugar das iniciais */
const m0=marker8;marker8=function(p,cls='person-photo'){const h=m0.apply(this,arguments);return p&&typeof page!=='undefined'&&page==='fm'&&/person-marker8/.test(h||'')&&window.IMG150?IMG150.ph(p.name,cls,IMG150.teamOf(p)||fm?.teams?.[fm.club]):h};
/* confronto da próxima partida com escudo dos dois lados */
function match(){try{for(const e of view.querySelectorAll('h2,h3,strong,b')){if(e.children.length||e.dataset.x170)continue;const m=/^(.{3,40}) × (.{3,40})$/.exec(e.textContent.trim());if(!m||parseFloat(getComputedStyle(e).fontSize)<19)continue;const T=allTeams26(),a=T.find(t=>t.name===m[1]),b=T.find(t=>t.name===m[2]);if(!a||!b)continue;e.dataset.x170=1;e.classList.add('vs170');e.innerHTML=clubBadge8(a,'mini170')+'<span>'+esc(a.name)+'</span><i>×</i><span>'+esc(b.name)+'</span>'+clubBadge8(b,'mini170')}}catch(e){}}
const d0=fmDraw;fmDraw=function(){const r=d0.apply(this,arguments);if(page==='fm'&&fm&&!fm.half)match();return r};
/* adversário de Libertadores, Sul-Americana e Mundial também aparece com escudo na notícia */
if(typeof team074==='function'){const t1=team074;team074=function(n,all){return t1.apply(this,arguments)||(n&&window.BADGE170&&BADGE170.badge({name:String(n)},'x')?{name:String(n),players:[]}:null)}}
/* moeda da liga em todos os valores (antes, proposta e movimentações saíam em R$ numa carreira em libras) */
const w1=money27;money27=function(){const s=w1.apply(this,arguments);if(typeof page==='undefined'||page!=='fm'||!fm)return s;try{const l=local152();return l&&l!=='R$'?s.replace('R$',l):s}catch(e){return s}};
if(typeof rs40==='function'){const w2=rs40;rs40=function(){const s=w2.apply(this,arguments);if(page!=='fm'||!fm)return s;try{const l=local152();return l&&l!=='R$'?s.replace('R$',l):s}catch(e){return s}}}
/* previsão que ajuda a decidir: o caixa no fim da temporada, em vez do saldo fixo sem bilheteria */
if(typeof side20==='function'){const s0=side20;side20=function(){let h=s0.apply(this,arguments);try{if(window.HEALTH170){const v=HEALTH170();h=h.replace(/<small>Saldo fixo mensal estimado<\/small><b>[^<]*<\/b>/,'<small>Previsão no fim do ano</small><b class="'+(v<0?'neg170':'')+'">'+money27(v)+'</b>')}}catch(e){}return h}}
/* créditos das imagens */
if(typeof assetSources==='function'){const a0=assetSources;assetSources=function(){const r=a0.apply(this,arguments);try{view.insertAdjacentHTML('beforeend','<div class="panel"><h2>Fotos, escudos e uniformes</h2><p>Futebol: sites oficiais dos clubes, TheSportsDB e ESPN; uniformes pelas predefinições da Wikipédia (Wikimedia Commons). Counter-Strike: HLTV, TheSportsDB e Liquipedia (fotógrafos dos eventos de 2026). Marcas e imagens pertencem aos seus donos; projeto de fã, sem fins lucrativos.</p></div>')}catch(e){}return r}}
})();
