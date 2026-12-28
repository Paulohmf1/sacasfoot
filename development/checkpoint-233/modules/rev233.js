/* 2.0.35 — revisão geral: uniformes pela cor que aparece em campo, próximos jogos de copa, Rivais, técnicos demitidos voltam a trabalhar e prêmios de peso */
(function(){
/* ---------- uniformes ---------- */
const COR=__CORES__,h2=c=>[0,2,4].map(i=>parseInt(c.slice(i,i+2),16));
const look=(t,n)=>{const c=!isCustom062(t)&&!t?.kitAway057&&COR[t?.name]?.[n-1];return c?h2(c):rgb057(teamKit057(t,n).c1)};
const gap=(a,b)=>Math.hypot(...a.map((v,i)=>v-b[i]));
window.kitGap233=(A,a,B,b)=>gap(look(A,a),look(B,b));
/* mandante de camisa 1; o visitante muda quando confunde */
selectKits057=function(me,opp,home){const N=t=>[1,2,3].filter(n=>kitAvailable062(t,n)),H=home?me:opp,A=home?opp:me,l=[];
 for(const a of N(H))for(const b of N(A)){const g=kitGap233(H,a,A,b);l.push([Math.min(g,190)-(a-1)*70-(b-1)*12,a,b])}
 const [,a,b]=l.sort((x,y)=>y[0]-x[0])[0];return home?{us:a,them:b}:{us:b,them:a}};
/* ---------- copas: o que vem pela frente ---------- */
const NOME={lib:'Libertadores',sula:'Sul-Americana',cdb:'Copa do Brasil'};
const next0=next17;next17=function(){const out=next0.apply(this,arguments);try{const me=userName17(),ev=typeof events32==='function'?events32():{},today=key32(dateOf32(fm.round)),day=c=>Object.keys(ev).sort().find(k=>k>=today&&ev[k].some(e=>e.kind==='mid'&&!e.played&&e.comps?.includes(c))),has=n=>out.some(x=>x.includes(n));
 const add=(c,fase)=>{const k=day(c);if(!has(NOME[c]))out.push(NOME[c]+', '+fase+(k?' · '+k.split('-').reverse().slice(0,2).join('/'):''))};
 for(const c of ['lib','sula']){const q=fm.cont27?.[c];if(!q||q.champion||!q.teams?.includes(me))continue;const R=q.rounds?.at(-1);if(!R){const g=q.groups?.findIndex(g=>g.includes(me));if(g>=0)add(c,'fase de grupos (grupo '+'ABCDEFGH'[g]+')')}else if(R.ties?.some(t=>t.win===me)||q.ties?.some(t=>!t.win&&(t.a===me||t.b===me)))add(c,'mata-mata')}
 const q=fm.cups16?.cdb;if(q&&!q.champion&&!q.out&&(q.alive?.includes(me)||q.wait?.includes(me)||q.ties?.some(t=>!t.win&&(t.a===me||t.b===me))))add('cdb',q.wait?.includes(me)&&!q.alive?.includes(me)?'entra na próxima fase':'próxima fase')}catch(e){console.warn('copas 233',e)}return out};
/* ---------- Rivais: negócios e caixa ---------- */
let alc='Todos';window.alc233=k=>{alc=k;fmDraw()};
rivalsView069=function(){const N=fm.teams.map(t=>t.name),L=(fm.aimkt096||[]).filter(x=>alc==='Todos'||N.includes(x.from)||N.includes(x.to)).slice(0,30),b=n=>clubBadge8(allTeams26().find(t=>t.name===n)||{name:n},'realcrest'),X=window.mercado233,C=fm.teams.filter(t=>t.id!==fm.club).map(t=>[X.purse(t)?.cash||0,t]).sort((a,b)=>b[0]-a[0]);
 return '<section class="rivals069 rv233"><div class="panel"><div class="hd233"><h2>Transferências dos rivais</h2><div class="chips072">'+['Todos','Sua divisão'].map(k=>'<button class="'+(k===alc?'on':'')+'" onclick="alc233(\''+k+'\')">'+k+'</button>').join('')+'</div></div>'+(L.length?'<ul class="tr233">'+L.map(x=>'<li><b>'+esc(x.n)+'</b><small>'+esc(x.pos)+', força '+x.sk+'</small><span>'+b(x.from)+esc(x.from)+'</span><i>→</i><span>'+b(x.to)+esc(x.to)+'</span><em>'+(x.fee?money27(x.fee):'livre')+'</em><small>T'+x.s+', R'+x.r+'</small></li>').join('')+'</ul>':'<p>'+(windowOpen()?'Ninguém fechou negócio ainda nesta janela.':'A janela está fechada. Os negócios aparecem aqui na reabertura.')+'</p>')+'</div><div class="panel"><div class="hd233"><h2>Caixa dos rivais</h2></div><ul class="cx233">'+C.map(([v,t])=>'<li>'+clubBadge8(t,'realcrest')+'<span>'+esc(t.name)+'</span><b>'+money27(v)+'</b></li>').join('')+'</ul></div></section>'};
worldFeed13=()=>'';
/* ---------- técnicos: demitido volta ao mercado e o interino dura poucas rodadas ---------- */
const news0=worldNews13;worldNews13=function(t){const r=news0.apply(this,arguments);try{const m=String(t).match(/^(.+?) (?:demite (.+?) e nomeia|substitui (.+?) por) um interino/),n=m&&(m[2]||m[3]);if(m&&fm.mk233){const l=fm.mk233.co??=[];if(n&&!/Interino|A definir|Você/.test(n)&&!l.some(x=>x[0]===n))l.push([n,m[1],fm.season*38+fm.round])}}catch(e){}return r};
const tick0=rivalTick069;rivalTick069=function(){const r=tick0.apply(this,arguments);try{const l=fm.mk233?.co;if(l?.length&&fm.round%2===0){let k=0;for(const t of allTeams26().sort((a,b)=>strength25(b)-strength25(a))){if(k>=3||t===fm.teams[fm.club]||!/^Interino/.test(t.coach||''))continue;const i=l.findIndex(x=>x[1]!==t.name&&fm.season*38+fm.round-x[2]>=2);if(i<0)continue;t.coach=l.splice(i,1)[0][0];delete t.coachPhoto8;const c=world13().clubs?.[t.id];if(c&&fm.teams.includes(t))c.manager=t.coach;worldNews13(t.coach+' é o novo técnico '+(/^(Ponte Preta|Chapecoense|Ferroviária|Inter de Limeira|Portuguesa|Tombense|Aparecidense|Azuriz)$/.test(t.name)?'da ':'do ')+t.name+'.','técnicos');k++}}}catch(e){console.warn('técnicos 233',e)}return r};
/* ---------- negociação: primeiro o jogador, depois a forma de pagar ---------- */
const mk0=market;market=function(){const h=mk0.apply(this,arguments);if(!neg)return h;try{const d=document.createElement('div');d.innerHTML=h;d.querySelectorAll('.window057,.mk096').forEach(x=>x.remove());for(const p of d.querySelectorAll('p.hint'))if(/^Moeda local/.test(p.textContent))p.remove();const pay=d.querySelector('.payterms057'),box=d.querySelector('.nl45')?.closest('.panel')||d.querySelector('.nc45')?.closest('section,.panel');if(pay&&box)box.after(pay);return d.innerHTML}catch(e){return h}};
const draw0=fmDraw;fmDraw=function(){const r=draw0.apply(this,arguments);if(page==='fm'&&neg&&ft==='Mercado')view.querySelectorAll('.mk096').forEach(x=>x.remove());return r};
})();
