/* 0.97 — Sacasfoot: funções marcadas no campo (C, F, E, P, F9), legenda das cores de posição e falso 9 também para o meia central. */
(function(){
const NAMES={C:'Capitão',F:'Faltas',E:'Escanteios',P:'Pênaltis',F9:'Falso 9'};
function marks(p){if(!fm)return [];const xi=own().filter(x=>fm.line.includes(x.id)),r=roles22(),out=[];
 const t=k=>{try{return taker22(xi.filter(x=>x.role!=='GOL'||k==='cap'),k,true)?.id}catch(e){return null}};
 [['cap','C'],['fk','F'],['cor','E'],['pen','P']].forEach(([k,l])=>{if(t(k)===p.id)out.push([l,r[k]===p.id])});
 if(fm.false9081===p.id)out.push(['F9',true]);return out}
const tk=tok30;tok30=function(p,live){let h=tk.apply(this,arguments);try{const m=marks(p);if(m.length){const b='<span class="rm097">'+m.map(([l,mine])=>'<i class="'+(mine?'on':'')+'" title="'+NAMES[l]+(mine?' (escolhido por você)':' (automático)')+'">'+l+'</i>').join('')+'</span>';h=h.replace(/(<div[^>]*class="[^"]*tk30[^"]*"[^>]*>)/,'$1'+b);if(!h.includes('rm097'))h=b+h}}catch(e){}return h};
const bd=board30;board30=function(live){let h=bd.apply(this,arguments);if(live)return h;return h+'<div class="lg097"><span><i class="g"></i>posição natural</span><span><i class="y"></i>adaptada · perde um pouco</span><span><i class="r"></i>fora de posição · perde bastante</span><span><b>C</b> capitão <b>F</b> faltas <b>E</b> escanteios <b>P</b> pênaltis <b>F9</b> falso 9 · contorno = escolha automática</span></div>'};
/* falso 9: atacantes, meias ofensivos e quem joga no meio central (MC/MEI) */
const om=openMenu081;openMenu081=function(ev,id){om.apply(this,arguments);try{const d=document.getElementById('menu081');if(!d)return;const p=own().find(x=>x.id===id),slot=(fit40(starters(),fm.formation,false)[id]||[])[0]||pos40(p);
 if(['MEI','MC','CA','SA'].includes(slot)||['CA','SA','PE','PD','MEI','MC'].includes(positionList056(p)[0])){const b=[...d.querySelectorAll('button')].find(x=>/Falso 9/.test(x.textContent));if(b){b.disabled=false;b.removeAttribute('title')}}}catch(e){}};
})();
