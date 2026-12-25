/* 1.2 CS: leitura do round — depois de cada round, uma linha no log explica por que ele foi ganho ou perdido,
   a partir do que o motor realmente fez (primeiro abate, trocas, cover, parede, clutch, C4, compra, rotação). */
(function(){if(typeof finishStep10!=='function'||typeof csRound15!=='function')return;
const avg=a=>a.reduce((x,y)=>x+y,0)/(a.length||1);
const oldR=csRound15;csRound15=function(plan,buy){const m=es?.match,d=m?.cs15,was=m?.phase;const before=d?d.credits.map(r=>avg(r)):null;
 const out=oldR.apply(this,arguments);
 try{if(d&&was==='prepare'&&m.phase==='playing'){const after=d.credits.map(r=>avg(r));d.buy120=[0,1].map(s=>Math.max(0,Math.round(before[s]-after[s])));
   d.kit120=[0,1].map(s=>avg(d.loadout[s].map(l=>{try{return csCost15(l,-1)||0}catch(e){return 0}})))}}catch(e){}
 return out};
function names(){const o={};for(let s=0;s<2;s++)for(let i=0;i<5;i++){try{o[unitName10(s,i)]=s}catch(e){}}return o}
function read(m,win){const d=m.cs15,r=d.rounds?.at(-1);if(!r||r.read120)return null;const n=m.turn,pre='R'+n+' · ';
 const lines=(m.log||[]).filter(x=>x.startsWith(pre)).map(x=>x.slice(pre.length)).reverse(),side=names(),w=win?0:1,l=1-w;
 const K=[];lines.forEach(t=>{const k=t.match(/^(.+?) elimina (.+?) · ([^(·]+?)(?: \((.+?)\))?$/);if(k&&side[k[1]]!=null)K.push({a:k[1],v:k[2],sa:side[k[1]],how:k[4]||''})});
 const by=s=>K.filter(k=>k.sa===s),parts=[],W=w===0?'seu time':'o rival',L=w===0?'o rival':'seu time';
 if(K.length){const f=K[0];parts.push(f.sa===w?W+' abriu com o primeiro abate ('+f.a+')':W+' virou depois de perder o primeiro duelo ('+f.a+' abriu)')}
 let tr=[0,0];K.forEach((k,j)=>{const nx=K.slice(j+1,j+3).find(x=>x.v===k.a&&x.sa!==k.sa);if(nx)tr[nx.sa]++});
 if(tr[w]>=1)parts.push(tr[w]===1?'trocou um abate na hora':'trocou '+tr[w]+' abates na hora');
 const cov=by(w).filter(k=>/cover/.test(k.how)).length,wb=by(w).filter(k=>/parede/.test(k.how)).length;
 if(cov>=2)parts.push('segurou ângulo no cover ('+cov+' abates)');if(wb)parts.push(wb===1?'um abate varando parede':wb+' abates varando parede');
 const cl=lines.find(t=>/ · clutch!$/.test(t));if(cl)parts.push('clutch de '+cl.replace(/ · clutch!$/,''));
 const b=d.buy120,kt=d.kit120;if(kt&&kt[w]>0&&kt[l]>0){if(kt[w]<kt[l]*.6)parts.push(W+' venceu com equipamento mais fraco');else if(kt[l]<kt[w]*.6)parts.push(L+' vinha de compra fraca')}
 if(r.rotated059)parts.push('a rotação decidiu a retomada');if(r.save059&&w===0)parts.push('o rival guardou as armas');if(r.save059&&w===1)parts.push('seu time guardou as armas');
 if(/explod/i.test(r.reason||''))parts.push('C4 explodiu');else if(/desarm/i.test(r.reason||''))parts.push('C4 desarmada');
 if(K.length&&parts.length<4)parts.push('abates '+by(w).length+' a '+by(l).length);if(!parts.length)parts.push('round decidido no detalhe');
 const txt='Leitura · '+(win?'round ganho':'round perdido')+' — '+parts.slice(0,4).join('; ');r.read120=txt;return txt}
const oldF=finishStep10;finishStep10=function(m,win){try{if(es?.mode==='cs'&&m?.cs15){const t=read(m,win);if(t){m.log.unshift('R'+m.turn+' · '+t);m.log=m.log.slice(0,100)}}}catch(e){}return oldF.apply(this,arguments)};
window.CSREAD120={read};
})();
