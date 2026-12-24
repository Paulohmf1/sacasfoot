/* 0.79.0 · Sacasfoot: competições do mundo navegáveis, premiação por posição, finanças dos rivais e transfer ban. */

/* ---------- Mundo ---------- */
NAV070.find(g=>g[0]==='Competições')[2].push(['Mundo','Mundo']);KEYS070.add('Mundo');
let wl079=null,wr079=null,wtab079='Classificação',wq079='';
function wLeagues079(){return fm.world059?Object.values(fm.world059.leagues):[]}
function wResults079(l,r){const sched=rr059(l.teams.length);if(r<0||r>=sched.length)return [];return sched[r].map(([i,j])=>{const x=l.teams[i],y=l.teams[j],key=l.code+'|'+l.season+'|'+r+'|'+i+'|'+j;const done=r<l.round;return {x,y,g:done?backgroundGoal059(key+'a',x.base,y.base,true):null,h:done?backgroundGoal059(key+'b',y.base,x.base,false):null}})}
function crest079(t){return /^https:\/\//.test(t.logo||'')?'<img class="wc079" src="'+esc(t.logo)+'" alt="" loading="lazy" referrerpolicy="no-referrer">':'<span class="wc079 txt">'+esc((t.name||'?').slice(0,2).toUpperCase())+'</span>'}
function mundo079(){
 const L=wLeagues079();if(!L.length)return '<section class="mundo079"><p class="hint">Ligas do mundo indisponíveis nesta carreira.</p>'+(typeof enableWorld059==='function'&&!fm.world059?'<button class="primary" onclick="enableWorld059()">Ativar ligas do mundo</button>':'')+'</section>';
 const l=L.find(x=>x.code===wl079)||L.find(x=>x.code===fm.leagueChoice063)||L[0];wl079=l.code;const total=rr059(l.teams.length).length;if(wr079==null||wr079>=total)wr079=Math.max(0,l.round-1);
 const regions=[...new Set(L.map(leagueRegionOf063))].sort(),reg=leagueRegionOf063(l);
 const side='<div class="ls079" role="navigation" aria-label="Ligas"><input type="search" placeholder="Buscar liga" value="'+esc(wq079)+'" oninput="wq079=this.value;document.querySelectorAll(\'.ls079 [data-n]\').forEach(b=>b.hidden=!norm(b.dataset.n).includes(norm(wq079)))">'+regions.map(r=>'<div class="rg079"><small>'+esc(r)+'</small>'+L.filter(x=>leagueRegionOf063(x)===r).sort((a,b)=>a.name.localeCompare(b.name)).map(x=>'<button data-n="'+esc(x.name)+'" class="'+(x===l?'on':'')+'" '+(wq079&&!norm(x.name).includes(norm(wq079))?'hidden ':'')+'onclick="wl079=\''+esc(x.code)+'\';wr079=null;fmDraw()">'+esc(x.name)+'</button>').join('')+'</div>').join('')+'</div>';
 const head='<div class="lh079"><div><small>'+esc(reg)+'</small><h2>'+esc(l.name)+'</h2><span>Rodada '+l.round+' de '+total+(l.lastChampion?' · último campeão: '+esc(l.lastChampion):'')+'</span></div><div class="chips072">'+['Classificação','Rodadas'].map(t=>'<button class="'+(wtab079===t?'on':'')+'" onclick="wtab079=\''+t+'\';fmDraw()">'+t+'</button>').join('')+'</div></div>';
 let body;
 if(wtab079==='Rodadas'){const res=wResults079(l,wr079);body='<div class="rd079"><button '+(wr079<=0?'disabled':'')+' onclick="wr079--;fmDraw()" aria-label="Rodada anterior">‹</button><b>Rodada '+(wr079+1)+'</b><button '+(wr079>=total-1?'disabled':'')+' onclick="wr079++;fmDraw()" aria-label="Próxima rodada">›</button></div><div class="ms079">'+res.map(m=>'<div class="m079"><span class="t079 r">'+esc(m.x.name)+crest079(m.x)+'</span><b>'+(m.g==null?'×':m.g+' – '+m.h)+'</b><span class="t079">'+crest079(m.y)+esc(m.y.name)+'</span></div>').join('')+'</div>'}
 else{const rk=rankBackground059(l),n=rk.length;body='<div class="tablewrap"><table class="tb079"><thead><tr><th>#</th><th>Clube</th><th>J</th><th>V</th><th>E</th><th>D</th><th>SG</th><th>PTS</th></tr></thead><tbody>'+rk.map((t,i)=>'<tr class="'+(i<4?'top':i>=n-3?'low':'')+'"><td>'+(i+1)+'</td><td><span class="t079">'+crest079(t)+esc(t.name)+'</span></td><td>'+t.j+'</td><td>'+t.w+'</td><td>'+t.d+'</td><td>'+t.l+'</td><td>'+signed(t.gf-t.ga)+'</td><td><b>'+t.pts+'</b></td></tr>').join('')+'</tbody></table></div>'}
 return '<section class="mundo079">'+side+'<div class="lv079">'+head+body+'<p class="hint">Campeonatos simulados em paralelo à sua carreira.</p></div></section>'}

/* ---------- Premiação e finanças dos clubes ---------- */
function ranked079(){return fmTable()}
function seasonEnd079(){const T=ranked079(),n=T.length,div=fm.division||0,me=T.findIndex(t=>t.id===fm.club)+1;
 const wages=T.map(t=>t.players.reduce((a,p)=>a+(p.wage||0),0)),aw=avg(wages)||1,banned=[];
 T.forEach((t,i)=>{if(t.id===fm.club)return;const f=clamp(((n-1-i)/(n-1)-.5)+(aw-wages[i])/aw*.5+(Math.random()-.5)*.3,-1,1);t.fin079=Math.round(f*100)/100;if(f<-.45){t.ban079=fm.season+1;banned.push(t.name)}else if(t.ban079&&t.ban079<=fm.season)delete t.ban079});
 for(const b of banned.slice(0,3))worldNews13('FIFA proíbe o '+b+' de registrar reforços por dívidas não pagas. O clube pode vender, mas não contratar.','mercado');
}
if(typeof finances==='function'){const fin079=finances;finances=function(m){const r=fin079.apply(this,arguments);try{if(fm&&!fm.challenge){
 if(fm.round===38&&fm.prize079!==fm.season){fm.prize079=fm.season;seasonEnd079()}
 if(fm.cash<0){fm.debt079=(fm.debt079||0)+1;if(fm.debt079>=6&&!fm.ban079){fm.ban079={s:fm.season,r:fm.round};try{letter25('aviso','Transfer ban','O clube está há 6 rodadas sem quitar dívidas. A FIFA proibiu novos registros: dá para vender, mas não contratar, até regularizar o caixa.')}catch(e){}worldNews13('FIFA aplica transfer ban ao '+fm.teams[fm.club].name+' por dívidas em atraso.','mercado')}}
 else{fm.debt079=0;if(fm.ban079){fm.ban079.clear=(fm.ban079.clear||0)+1;if(fm.ban079.clear>=2){fm.ban079=null;try{letter25('ok','Transfer ban encerrado','Dívidas regularizadas. O clube pode voltar a contratar.')}catch(e){}}}}
}}catch(e){console.error('fin079',e)}return r}}
/* Clube endividado vende mais barato; clube rico pede mais. */
if(typeof quote==='function'){const q079=quote;quote=function(t,p){const q=q079.apply(this,arguments);if(!t||t.id===fm?.club||t.fin079==null)return q;const f=t.fin079;if(f<-.2)return {...q,ask:Math.round(q.ask*.85),floor:Math.round(q.floor*.85),why:q.why+' · clube precisa vender'};if(f>.4)return {...q,ask:Math.round(q.ask*1.08),floor:Math.round(q.floor*1.05),why:q.why+' · clube sem pressa de vender'};return q}}
/* Bloqueio de contratações. */
if(typeof begin==='function'){const b079=begin;begin=function(id){const own079=own().some(p=>p.id===id);if(!own079&&fm?.ban079){notice='Transfer ban ativo: o clube não pode contratar até quitar as dívidas. Vendas continuam liberadas.';fmDraw();return}return b079.apply(this,arguments)}}
const draw079=fmDraw;
fmDraw=function(){const r=draw079.apply(this,arguments);try{if(fm&&!fm.half&&!fm.challenge&&page==='fm'){
 if(ft==='Mundo'){[...view.children].forEach(n=>{const nav=view.querySelector('.nav070');if(nav&&n!==nav&&!n.matches('.fmhead')&&nav.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_FOLLOWING)n.remove()});view.insertAdjacentHTML('beforeend',mundo079())}
 if(ft==='Mercado'&&fm.ban079&&!view.querySelector('.ban079')){const at=view.querySelector('.markethead058');at?.insertAdjacentHTML('afterend','<div class="ban079"><b>Transfer ban</b><span>Dívidas em atraso: contratações bloqueadas. Vender continua permitido. Fica o caixa positivo por 2 rodadas para liberar.</span></div>')}
}}catch(e){console.error('world079',e)}return r};

{const f079=fmt074;fmt074=function(t){return f079(String(t).replace(/ \(liga simulada\)\./,' · Brasileirão Sub-20.'))}}
