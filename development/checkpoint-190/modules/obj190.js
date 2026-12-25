/* 1.9 — metas: diretoria (toda temporada, com ambição escolhida pelo treinador) e investidor (cobra em troca do dinheiro).
   fm.ob190 = {s,club,amb,goal,list:[{k,txt,sub,w,tgt,st}]} · fm.iv190 = {v,s,trust,list,h} · st: 0 em aberto, 1 cumprida, -1 perdida */
(function(){if(typeof club25Panel!=='function'||typeof boardGoal!=='function')return;
const me=()=>fm.teams[fm.club],N=v=>Math.round(v).toLocaleString('pt-BR'),brA=()=>fm.division===0,foreign=()=>!cupsOn17();
const on=()=>typeof page!=='undefined'&&page==='fm'&&fm&&!fm.challenge&&!fm.unemployed14&&fm.teams?.[fm.club];
const rankIn=(T,n)=>[...T].sort((a,b)=>strength25(b)-strength25(a)).findIndex(t=>t.name===n)+1;
/* ---------- meta da liga pela força do elenco ---------- */
const STEP={A:[[1,2,'Brigar pelo título'],[3,4,'Ir à Libertadores direto'],[6,7,'Classificar para a Libertadores'],[12,13,'Classificar para a Sul-Americana'],[16,99,'Ficar na Série A']],
 B:[[2,2,'Subir entre os dois primeiros'],[4,6,'Conseguir o acesso'],[8,12,'Terminar na parte de cima'],[16,99,'Evitar o rebaixamento']],
 W:[[1,1,'Brigar pelo título'],[4,5,'Vaga continental'],[8,10,'Terminar na parte de cima'],[12,14,'Meio da tabela'],[17,99,'Evitar o rebaixamento']]};
function league(amb){const r=rankIn(fm.teams,me().name),L=STEP[brA()?'A':[2,3,4].includes(fm.division)?'B':'W'];let i=L.findIndex(x=>r<=x[1]);if(i<0)i=L.length-1;i=clamp(i-(amb||0),0,L.length-1);let [t,,txt]=L[i];if(fm.division===4&&t===16)txt='Fazer uma temporada segura';return {tgt:t,txt}}
/* ---------- leitura das campanhas ---------- */
const CDB=()=>CDB17.phases.map(x=>x[0]),KO=['Oitavas de final','Quartas de final','Semifinal','Final'];
function cdbAt(){const c=fm.cups16?.cdb,n=me().name;if(!c)return {at:-1,over:false};if(c.champion===n)return {at:7,over:true};const P=CDB();let at=-1;for(const m of c.mine||[])at=Math.max(at,P.findIndex(x=>String(m.phase).startsWith(x)));return {at,over:!!c.out||!!c.champion}}
function contAt(k){const h=fm.cont27,c=h?.[k],n=me().name;if(!c)return {in:false,at:-1,over:false};const inn=(c.teams||[]).includes(n);if(c.champion===n)return {in:inn,at:5,over:true};let at=inn?0:-1;for(const m of c.mine||[]){const s=String(m.phase),i=/^Semi/.test(s)?3:/^Final/.test(s)?4:/^Quartas/.test(s)?2:/^Oitavas/.test(s)?1:0;at=Math.max(at,i)}return {in:inn,at,over:!!c.out||!!c.champion}}
function stateAt(){const s=fm.cups16?.state,n=me().name;if(!s)return null;const fin=s.final;return {champ:s.champion===n,final:!!fin&&(fin[0]===n||fin[3]===n),over:!!s.champion,pos:sortState17(s).indexOf(n)+1}}
const youth=()=>own().filter(p=>(p.age13??30)<=21).reduce((a,p)=>a+(p.season10?.games||0),0);
/* estado de uma meta: [situação, texto do andamento, 0–100] */
const em=x=>(/^(Oitavas|Quartas)/i.test(x)?'nas ':'na ')+x.toLowerCase();
function read(o){const end=fm.round>=38,r=fm.round?rank20():0;
 switch(o.k){
  case 'liga':return [end?(r<=o.tgt?1:-1):0,fm.round?r+'º lugar hoje':'começa na 1ª rodada',fm.round?clamp(100-(r-o.tgt)*9,6,100):0];
  case 'est':{const s=stateAt();if(!s)return [0,'ainda não começou',0];const ok=o.tgt===1?s.champ:s.final||s.champ;return [ok?1:s.over||s.final&&!ok&&o.tgt===2?-1:0,s.champ?'campeão':s.over?(s.final?'vice':'terminou em '+s.pos+'º'):s.final?'na final':s.pos+'º na fase de grupos',ok?100:s.over?100:clamp(100-(s.pos-2)*14,8,90)]}
  case 'cdb':{const c=cdbAt(),P=CDB(),ok=c.at>=o.tgt;return [ok?1:c.over?-1:0,c.at<0?'ainda não estreou':c.at===7?'campeão':(c.over?'caiu ':'está ')+em(P[c.at]),clamp((c.at+1)/(o.tgt+1)*100,4,100)]}
  case 'lib':case 'sula':{const c=contAt(o.k),ok=c.at>=o.tgt;return [ok?1:c.over?-1:0,c.at<0?'ainda não estreou':c.at===5?'campeão':c.at===0?(c.over?'caiu na fase de grupos':'na fase de grupos'):(c.over?'caiu ':'está ')+em(KO[c.at-1]),clamp((c.at+1)/(o.tgt+1)*100,4,100)]}
  case 'cx':return [end?(fm.cash>=o.tgt?1:-1):0,'caixa de '+money27(fm.cash),clamp(fm.cash/Math.max(1,o.tgt)*100,0,100)];
  case 'base':{const y=youth();return [y>=o.tgt?1:end?-1:0,y+' de '+o.tgt+' jogos',clamp(y/o.tgt*100,0,100)]}
  case 'cont':{const top=brA()?12:fm.division>=5||fm.division===1?4:4;return [end?(r<=top?1:-1):0,fm.round?r+'º lugar hoje':'começa na 1ª rodada',fm.round?clamp(100-(r-top)*9,6,100):0]}
 }return [0,'',0]}
/* ---------- sorteio das metas do ano ---------- */
function cupGoals(d,deep){const L=[],n=me().name;if(foreign())return L;const all=teams17().flat(),R=rankIn(all,n);
 try{cont27()}catch(e){}const C=fm.cont27;for(const k of ['lib','sula'])if(C?.season===fm.season&&(C[k]?.teams||[]).includes(n)){const t=clamp((k==='lib'?(R<=2?3:R<=6?2:1):(R<=4?3:2))+d,1,4);L.push({k,w:25,tgt:t,txt:(k==='lib'?'Libertadores':'Sul-Americana')+': chegar '+(t===3?'à semifinal':t===4?'à final':'às '+KO[t-1].toLowerCase())})}
 const t=clamp((R<=2?5:R<=9?4:R<=22?3:R<=40?2:1)+d,1,6),P=CDB();L.push({k:'cdb',w:20,tgt:t,txt:'Copa do Brasil: chegar '+(t===5?'à semifinal':t===6?'à final':t<=2?'à '+P[t].toLowerCase():'às '+P[t].toLowerCase())});
 if(deep){const s=(fm.cups16?.season===fm.season?fm.cups16:cups17())?.state;if(s&&!s.champion){const T=all.filter(x=>s.teams.includes(x.name)),r=rankIn(T,n);if(r<=1+d||r===1)L.push({k:'est',w:10,tgt:1,txt:'Ganhar o '+s.name});else if(r<=4+d)L.push({k:'est',w:10,tgt:2,txt:'Chegar à final do '+s.name})}}
 return L}
function make(amb=0){const g=league(amb),wage=monthlyWage056(),L=[{k:'liga',w:40,tgt:g.tgt,txt:g.txt,sub:'terminar até o '+g.tgt+'º lugar'},...cupGoals(amb,true)];
 const cx=Math.max(1,Math.round(Math.max(wage*1.5,Math.min(fm.cash*.5,wage*8))*(amb>0?.6:amb<0?1.3:1)));L.push({k:'cx',w:15,tgt:cx,txt:'Fechar o ano com dinheiro em caixa',sub:'pelo menos '+money27(cx)});
 const few=own().filter(p=>(p.age13??30)<=21).length<2,b=few?12:amb<0?18:amb>0?30:24;L.push({k:'base',w:10,tgt:b,txt:'Dar espaço aos jovens',sub:b+' jogos somados de atletas até 21 anos'});
 return {s:fm.season,club:me().name,amb,goal:g.tgt,list:L.map(o=>({...o,st:0})),late:fm.round>5,full:!foreign()}}
function ob(){if(!on())return null;let o=fm.ob190;if(!o||o.s!==fm.season||o.club!==me().name||!o.full&&!foreign()&&fm.round<=2&&!o.paid){const pend=o&&o.club===me().name;o=fm.ob190=make(0);o.fresh=pend?1:0;for(const x of o.list){const r=read(x);if(r[0]&&fm.round>0)x.st=r[0]}}return o}
const bg0=boardGoal;boardGoal=function(){try{if(on()&&fm.ob190?.s===fm.season&&fm.ob190.club===me().name)return fm.ob190.goal;if(on()&&fm.round<38)return league(0).tgt}catch(e){}return bg0()};
/* verba: metas mais altas liberam mais dinheiro agora; metas leves liberam menos no fim */
const extra=()=>Math.max(1,Math.round(eco32().tv*10*.06)),AMB=[[-1,'Cauteloso','metas menores, sem verba extra'],[0,'Equilibrado','o que o elenco permite'],[1,'Ambicioso','metas maiores']];
function amb(v){if(!on()||fm.half||fm.round>2)return;const o=ob();if(o.amb===v||o.paid)return;const n=make(v);if(v===1){const x=extra();if(!confirm('Metas ambiciosas: a diretoria coloca '+money27(x)+' no caixa agora e cobra mais no fim do ano. Não dá para voltar atrás. Confirmar?'))return;ledger('Verba da diretoria por metas ambiciosas',x);n.paid=x}fm.ob190=n;letter25('ok','Metas da temporada acertadas',(v>0?'A diretoria topou sonhar alto. ':v<0?'A diretoria aceitou um ano de construção. ':'')+'Na liga: '+n.list[0].txt.toLowerCase()+'.');fmSave();fmDraw()}
/* ---------- investidor ---------- */
function lvl(v){const r=v/Math.max(10,eco32().tv*10);return r<.2?1:r<.7?2:3}
function ivGoals(v){const l=lvl(v),g=league(l-1),L=[{k:'liga',w:50,tgt:g.tgt,txt:g.txt,sub:'terminar até o '+g.tgt+'º lugar'}];
 if(l>=2){const c=cupGoals(l-1,false);const x=c[0];if(x)L.push(x);else L.push({k:'cont',w:25,tgt:1,txt:'Garantir vaga em copa continental',sub:'terminar até o 4º lugar'})}
 if(l>=2&&!foreign()&&brA()&&g.tgt>12)L.push({k:'cont',w:20,tgt:1,txt:'Classificar para uma copa sul-americana',sub:'terminar até o 12º lugar'});
 if(l>=3){const c=cupGoals(1,false).slice(-1)[0];if(c&&!L.some(x=>x.k===c.k))L.push(c);const cx=Math.round(monthlyWage056()*2);L.push({k:'cx',w:15,tgt:cx,txt:'Não queimar o investimento',sub:'fechar o ano com '+money27(cx)+' em caixa'})}
 return L.map(o=>({...o,st:0}))}
function ivStart(v,first){fm.iv190={v,s:fm.season,club:me().name,trust:60,list:ivGoals(v),h:fm.iv190?.h||[]};const L=fm.iv190.list;letter25('ok','O que o investidor espera','Em troca de '+money27(v)+': '+L.map(x=>x.txt.toLowerCase()).join('; ')+'. Cumprindo, ele coloca mais dinheiro. Falhando, retira parte e pode ir embora.')}
function iv(){if(!on())return null;let x=fm.iv190;if(!x&&fm.inj150>0&&fm.round<=12)ivStart(fm.inj150);x=fm.iv190;if(x?.v&&x.club===me().name&&x.s!==fm.season){x.s=fm.season;x.list=ivGoals(x.v)}return x?.v&&x.club===me().name?x:null}
const offers=()=>[.12,.4,.9].map(f=>Math.max(5,Math.round(eco32().tv*10*f/5)*5));
let pickIv=null;
function sign(k){if(!on()||fm.half||iv()||fm.round>5)return;const v=offers()[k];if(!v)return;if(!confirm('Fechar com o investidor? Entram '+money27(v)+' no caixa e ele passa a cobrar as metas mostradas.'))return;ledger('Aporte do investidor',v);fm.inj150=(fm.inj150||0)+v;ivStart(v);worldNews13(me().name+' fecha com investidor e recebe '+money27(v)+'.','mercado');pickIv=null;fmSave();fmDraw()}
function leave(){const x=iv();if(!x||fm.half)return;const c=Math.round(x.v*1.1);if(fm.cash<c)return alert('Para desfazer o acordo é preciso pagar '+money27(c)+' (valor investido mais 10%).');if(!confirm('Pagar '+money27(c)+' e encerrar o acordo com o investidor?'))return;ledger('Saída do investidor',-c);x.h.unshift({s:fm.season,t:'Acordo encerrado por você'});fm.iv190={v:0,h:x.h};fmSave();fmDraw()}
/* ---------- a cada rodada: metas decididas mexem na confiança ---------- */
function tick(final){if(!on())return;const o=ob();for(const [who,L] of [['d',o.list],['i',iv()?.list||[]]])for(const x of L){if(x.st)continue;const r=read(x);if(!r[0])continue;if(!final&&fm.round>=38&&['liga','cx','cont'].includes(x.k))continue;x.st=r[0];
  if(who==='d'){if(fm.conf32&&x.k!=='liga')fm.conf32.board=clamp(fm.conf32.board+x.st*(x.w>=20?5:3),5,100);if(!final)letter25(x.st>0?'ok':'aviso',x.st>0?'Meta cumprida':'Meta perdida',x.txt+'. '+(x.st>0?'A diretoria gostou.':'A confiança da diretoria caiu.'))}
  else{const v=fm.iv190;v.trust=clamp(v.trust+x.st*8,0,100);if(!final)letter25(x.st>0?'ok':'aviso',x.st>0?'Investidor satisfeito':'Investidor incomodado',x.txt+(x.st>0?': feito.':': não deu.'))}}}
const fin0=finances;finances=function(){const r=fin0.apply(this,arguments);try{tick(false)}catch(e){console.warn('ob190',e)}return r};
function score(L){const t=L.reduce((a,x)=>a+x.w,0)||1;return L.reduce((a,x)=>a+(x.st>0?x.w:0),0)/t}
const fs0=fmSeason;fmSeason=function(){if(!on()||fm.round!==38)return fs0.apply(this,arguments);let snap=null;const s0=fm.season,name=me().name;try{ob();iv();tick(true);snap={o:JSON.parse(JSON.stringify(fm.ob190)),v:fm.iv190?.v?JSON.parse(JSON.stringify(fm.iv190)):null,e:eco32().tv*10,cash:fm.cash}}catch(e){console.warn('ob190 fim',e)}
 const r=fs0.apply(this,arguments);try{if(!snap||!fm||fm.season===s0||fm.unemployed14||me()?.name!==name)return r;
  const h=(fm.cont27?.history||[]).find(x=>x.season===s0);for(const x of snap.o.list)if((x.k==='lib'||x.k==='sula')&&h?.[x.k]===name)x.st=1;
  const sc=score(snap.o.list),bonus=sc>=.5?Math.round(snap.e*.05*sc*(snap.o.amb>0?1.4:1)):0;if(bonus)ledger('Bônus por metas da temporada '+s0,bonus);
  if(fm.conf32)fm.conf32.board=clamp(Math.round(fm.conf32.board*.6+(35+sc*60)*.4),5,100);
  (fm.obh190??=[]).unshift({s:s0,club:name,sc:Math.round(sc*100),bonus,list:snap.o.list.map(x=>[x.txt,x.st])});fm.obh190=fm.obh190.slice(0,8);
  letter25(sc>=.5?'ok':'aviso','Balanço da temporada '+s0,snap.o.list.filter(x=>x.st>0).length+' de '+snap.o.list.length+' metas cumpridas. '+(bonus?'Bônus de '+money27(bonus)+' para o clube.':'Sem bônus neste ano.'));
  const v=snap.v;if(v?.v&&v.club===name){fm.iv190=v;for(const x of v.list)if((x.k==='lib'||x.k==='sula')&&h?.[x.k]===name)x.st=1;const vs=score(v.list);let t;
   if(vs>=.75){const m=Math.max(1,Math.round(v.v*.25));ledger('Novo aporte do investidor',m);v.trust=clamp(v.trust+20,0,100);t='Metas cumpridas: novo aporte de '+money27(m)}
   else if(vs>=.4){v.trust=clamp(v.trust-6,0,100);t='Parte das metas: sem novo aporte'}
   else{const m=Math.min(Math.round(v.v*.15),Math.max(0,Math.round(fm.cash*.35)));v.trust=clamp(v.trust-30,0,100);if(m>0)ledger('Investidor retira parte do dinheiro',-m);t=m>0?'Metas perdidas: retirou '+money27(m):'Metas perdidas: só não retirou dinheiro porque o caixa está vazio'}
   v.h.unshift({s:s0,t});v.h=v.h.slice(0,8);letter25(vs>=.4?'ok':'aviso','Investidor · temporada '+s0,t+'.');
   if(v.trust<20){letter25('aviso','O investidor deixou o clube','Sem confiança no projeto, ele encerrou o acordo.');fm.iv190={v:0,h:v.h}}}
  ob();iv();fmSave();fmDraw()}catch(e){console.warn('ob190 virada',e)}return r};
/* clubes de fora: o custo fixo da 1.5 passava de duas vezes a TV e quebrava qualquer um. Agora fecha perto do equilíbrio pelo porte do clube.
   A folha de referência é a do começo da temporada: contratar mais continua custando mais. */
const cs0=window.COST150;window.COST150=function(){try{if(!(fm.division>=5||fm.division===1))return cs0();const e=eco32(),tv=Math.max(1,e.tv*10);let w=fm.wr190;if(!w||w.s!==fm.season||w.c!==fm.club)w=fm.wr190={s:fm.season,c:fm.club,v:Math.round(monthlyWage056()*10)/10};
 const r=rankIn(fm.teams,me().name),q=r<=3?.42:r<=8?.28:.2;return clamp(1+(e.soc*10+550+tv*q-w.v*12-tv*.16-170)/tv,1,2)}catch(e){return cs0()}};
/* ---------- tela da Diretoria ---------- */
const ST={1:['ok190','Cumprida'],'-1':['no190','Perdida'],0:['','Em andamento']};
function row(x){const r=read(x),st=x.st||0,[c,l]=ST[st];return '<li class="'+c+'"><div class="t190"><b>'+esc(x.txt)+'</b><small>'+esc(x.sub||'')+(x.sub?' · ':'')+esc(r[1])+'</small></div><span class="p190"><i style="width:'+Math.round(st>0?100:r[2])+'%"></i></span><em>'+l+'</em></li>'}
function panel(){const o=ob(),v=iv(),b=board20(),sc=o.list.filter(x=>x.st>0).length,H=fm.obh190||[],edit=fm.round<=2&&!o.paid;
 let h='<div class="ob190"><section class="cd190"><div class="h190"><div><h3>Metas da diretoria</h3><p>Temporada '+(typeof year32==='function'?year32():fm.season)+' · '+sc+' de '+o.list.length+' cumpridas</p></div><div class="cf190"><small>Confiança da diretoria</small><b>'+b+'%</b><span class="p190"><i style="width:'+b+'%"></i></span></div></div><ul class="ls190">'+o.list.map(row).join('')+'</ul>'
 +(edit?'<div class="am190"><div><b>Quer negociar as metas?</b><small>Vale até a 2ª rodada.</small></div><div class="sg190">'+AMB.map(([k,n,d])=>'<button aria-pressed="'+(o.amb===k)+'" onclick="ob190.amb('+k+')"><b>'+n+'</b><small>'+(k===1?'metas maiores e '+money27(extra())+' de verba já':d)+'</small></button>').join('')+'</div></div>':'<p class="nt190">'+(o.amb>0?'Você pediu metas ambiciosas. O bônus no fim do ano é maior.':'Quanto mais metas cumpridas, maior o bônus e a confiança no fim do ano.')+'</p>')+'</section>';
 h+='<section class="cd190"><div class="h190"><div><h3>Investidor</h3><p>'+(v?money27(v.v)+' investidos no clube':'Dinheiro agora em troca de resultado')+'</p></div>'+(v?'<div class="cf190"><small>Confiança do investidor</small><b>'+v.trust+'%</b><span class="p190"><i style="width:'+v.trust+'%"></i></span></div>':'')+'</div>';
 if(v)h+='<ul class="ls190">'+v.list.map(row).join('')+'</ul><p class="nt190">Tudo cumprido: ele coloca mais '+money27(Math.round(v.v*.25))+'. Quase nada cumprido: retira até '+money27(Math.round(v.v*.15))+' e perde a confiança.</p><button class="gh190" onclick="ob190.leave()">Encerrar acordo por '+money27(Math.round(v.v*1.1))+'</button>';
 else if(fm.round<=5){const O=offers();h+='<div class="sg190 iv190">'+O.map((x,k)=>'<button aria-pressed="'+(pickIv===k)+'" onclick="ob190.pick('+k+')"><b>'+money27(x)+'</b><small>'+['cobra pouco','cobra desempenho','cobra resultado grande'][k]+'</small></button>').join('')+'</div>'+(pickIv!=null?'<ul class="ls190 pv190">'+ivGoals(O[pickIv]).map(x=>'<li><div class="t190"><b>'+esc(x.txt)+'</b><small>'+esc(x.sub||'')+'</small></div></li>').join('')+'</ul><button class="primary" onclick="ob190.sign('+pickIv+')">Fechar por '+money27(O[pickIv])+'</button>':'<p class="nt190">Toque numa proposta para ver o que ele vai cobrar antes de fechar.</p>')}
 else h+='<p class="nt190">Novas conversas com investidores abrem no começo da próxima temporada, até a 5ª rodada.</p>';
 const X=[...H.map(x=>[x.s,x.club+': '+x.list.filter(y=>y[1]>0).length+' de '+x.list.length+' metas'+(x.bonus?' · bônus de '+money27(x.bonus):'')]),...((v?.h||fm.iv190?.h||[]).map(x=>[x.s,'Investidor: '+x.t]))].sort((a,b)=>b[0]-a[0]);
 h+='</section>'+(X.length?'<section class="cd190 wd190"><div class="h190"><h3>Temporadas anteriores</h3></div><ul class="hs190">'+X.map(x=>'<li><b>T'+x[0]+'</b><span>'+esc(x[1])+'</span></li>').join('')+'</ul></section>':'')+'</div>';return h}
const dr0=fmDraw;fmDraw=function(){const r=dr0.apply(this,arguments);try{if(on()&&!fm.half&&fm.teams.length){ob();if(ft==='Gestão'&&S27['Gestão']==='Diretoria'&&!view.querySelector('.ob190')){for(const n of [...view.children]){const t=n.querySelector?.('h2,h3')?.textContent.trim();if(/^(Diretoria|Panorama de gestão)$/.test(t||''))n.remove()}view.insertAdjacentHTML('beforeend',panel())}}}catch(e){console.error('ob190',e)}return r};
/* aviso no painel lateral do elenco e na escolha do aporte ao criar a carreira */
if(typeof side20==='function'){const s0=side20;side20=function(){const h=s0.apply(this,arguments);try{const o=ob();return h.replace(/<small>Meta da diretoria<\/small><b>[^<]*<\/b>/,'<small>Metas da diretoria</small><b>'+o.list.filter(x=>x.st>0).length+' de '+o.list.length+' · até '+o.goal+'º</b>')}catch(e){return h}}}
window.ob190={amb,sign,leave,pick:k=>{pickIv=pickIv===k?null:k;fmDraw()},read,ob,iv,make,ivGoals,score,tick}})();
