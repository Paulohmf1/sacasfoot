/* 0.68 — calendário único para partidas do usuário. */
function continentalGame068(comp,s){
 const C=CONT27[comp.key],me=userName17();if(comp.champion)return null;
 const gi=C.g.indexOf(s);if(gi>=0&&comp.md===gi)for(let [i,g] of comp.groups.entries()){
  let pair=mdPairs27(g,gi).find(p=>p.includes(me));if(pair)return {home:pair[0],away:pair[1],label:comp.name+' · Grupo '+String.fromCharCode(65+i)+' · '+(gi+1)+'ª rodada'};
 }
 for(let st=0;st<4;st++){let d=C.k[st],li=d.indexOf(s);if(li<0||comp.stage!==st)continue;let t=comp.ties.find(t=>[t.a,t.b].includes(me)&&t.legs.length<=li);if(t)return {home:li?t.b:t.a,away:li?t.a:t.b,label:comp.name+' · '+KO27[st]+(d.length===2?(li?' (volta)':' (ida)'):'')};}
 return null;
}
runCont27=function(to,silent){
 let c=fm.cont27,dom=fm.cups16;if(!c||!dom||dom.pending19)return [];
 let L=[];to=Math.min(38,to);while(true){
  let comp=[c.lib,c.sula].filter(x=>x.done<to).sort((a,b)=>a.done-b.done)[0];if(!comp)break;
  let slot=comp.done,g=continentalGame068(comp,slot);
  if(g){dom.pending19={slot,...g,continental068:comp.key};break;}
  stepCont27(comp,slot,L,silent);comp.done++;
 }
 return L;
};
const domesticRun068=run17;run17=function(to,silent){if(fm.cups16?.pending19?.continental068||fm.cups16?.pending19?.world068)return [];return domesticRun068(to,false)};
function appendMid068(lines,games){if(lines.length){let x=fm.midweek16;if(x?.after!==fm.round)x=fm.midweek16={after:fm.round,lines:[]};x.lines.push(...lines)}if(games.length){let x=fm.midweekLive17;if(x?.after!==fm.round)x=fm.midweekLive17={after:fm.round,games:[],seen:true};x.games.push(...games);x.seen=true;}}
function queueContinental068(){if(!cont27On()||fm.cups16?.pending19)return;let c=cont27();if(!c)return;C18={label:'',games:[]};let lines=[];try{lines=runCont27(fm.round,false)}finally{let g=C18.games;C18=null;appendMid068(lines,g)}}
const domesticResolve068=resolve19;resolve19=function(res){
 let p=fm.cups16?.pending19;if(!p)return;
 if(p.world068){resolveWorld068(p,res);return;}
 if(!p.continental068){domesticResolve068(res);queueContinental068();return}
 let comp=fm.cont27?.[p.continental068];if(!comp||comp.done!==p.slot)return;
 fm.cups16.pending19=null;C18={label:p.label,games:[]};F19=res?{a:p.home,b:p.away,res}:null;let L=[];
 try{stepCont27(comp,p.slot,L,false);comp.done++}finally{let g=C18.games;C18=null;F19=null;appendMid068(L,g)}
 queueContinental068();
};
function queueWorld068(){
 let c=fm.cont27,ch=c?.lib?.champion;if(!c||ch!==userName17()||c.world.some(x=>x.season===fm.season))return false;
 let r=c.world068;if(!r||r.season!==fm.season){let sd=WORLD27.semi[Math.floor(seed17('ws'+fm.season)()*WORLD27.semi.length)],fd=WORLD27.final[Math.floor(seed17('wf'+fm.season)()*WORLD27.final.length)];for(let [n,cty,l] of [sd,fd]){c.extra[n]=foreign27(n,l,cty);c.cty[n]=cty}r=c.world068={season:fm.season,club:ch,semiOpp:sd[0],finalOpp:fd[0],semi:null,final:null,champion:null}}
 fm.cups16.pending19={slot:38,home:ch,away:r.semi?r.finalOpp:r.semiOpp,label:'Mundial de Clubes · '+(r.semi?'Final':'Semifinal'),world068:true};return true;
}
function resolveWorld068(p,res){
 let c=fm.cont27,r=c.world068;if(!r)return;
 let score=res||play17(p.home,p.away,true),pens=score[0]===score[1]?pens17():null,won=pens?pens[0]>pens[1]:score[0]>score[1];
 fm.cups16.pending19=null;
 if(!r.semi){r.semi={opp:p.away,score,pens};if(won){queueWorld068();return;}r.champion=p.away;}
 else{r.final={opp:p.away,score,pens};r.champion=won?r.club:p.away;}
 c.world.unshift({season:r.season,club:r.club,semi:r.semi,final:r.final,champion:r.champion});delete c.world068;
 if(r.champion===r.club){fm.cups16.trophies.unshift({season:fm.season,name:'Mundial de Clubes'});ledger('Mundial de Clubes · título',200)}else ledger('Mundial de Clubes · participação',60);
 worldNews13(r.champion+' é campeão do Mundial de Clubes.','competição');
}
const season068=fmSeason;fmSeason=function(){if(fm?.round===38&&!fm.challenge&&!fm.unemployed14&&cupsOn17()){
 if(fm.cups16?.pending19){startCup19(false);return;}
 if(fm.cups16.done<38){run17(38,false);if(fm.cups16.pending19){fmSave();fmDraw();return;}}
 queueContinental068();if(fm.cups16.pending19||queueWorld068()){fmSave();fmDraw();return;}
 }if(fm?.round===38)archiveAwards068();return season068.apply(this,arguments)};

/* UI: visible, independent competition pages and compact tactical presets. */
function setCup068(k){fm.cupView068=k;if(['lib','sula','world'].includes(k)){fm.cupTab063=contTab27=k}fmSave();fmDraw()}
function cupsView068(){
 let tabs=[['state','Estadual'],['cdb','Copa do Brasil'],...(cont27On()?[['lib','Libertadores'],['sula','Sul-Americana'],['world','Mundial']]:[]),['history','Troféus']];let k=fm.cupView068||fm.cupTab063||'state';if(!tabs.some(x=>x[0]===k))k='state';fm.cupView068=k;
 return '<section class="nav068"><h2>Competições</h2><nav>'+tabs.map(([v,n])=>'<button class="'+(v===k?'active':'')+'" onclick="setCup068(\''+v+'\')">'+n+'</button>').join('')+'</nav></section>'+(['lib','sula','world'].includes(k)?(fm.cupTab063=contTab27=k,contPanel27()):cupsPanel2727())+leaderPanel068(k)
}
let tacticsTab068='coletiva',trainTab068='individual',trainRole068='Todos',newsFilter068='Todas';
function tacticsMode068(k){tacticsTab068=k;fmDraw()}
function tacticPanel068(h){let i=h.indexOf('<div class="individual063">');if(i<0)return h;return '<div class="tactical068"><nav><button class="'+(tacticsTab068==='coletiva'?'active':'')+'" onclick="tacticsMode068(\'coletiva\')">Coletiva</button><button class="'+(tacticsTab068==='individual'?'active':'')+'" onclick="tacticsMode068(\'individual\')">Individual</button></nav>'+(tacticsTab068==='coletiva'?h.slice(0,i):h.slice(i))+'</div>'}
const tactic068=tactic;tactic=function(){let h=tactic068();return fm.half?h:tacticPanel068(h)};
const preset068=presetPanel063;presetPanel063=function(prep){return '<div class="saved068">'+preset068(prep)+'</div>'};
function toggleTrain068(k){trainTab068=k;fmDraw()}
function filterTrain068(k){trainRole068=k;fmDraw()}
function trainingCenter068(){
 const S=trainState064(),st=st32(),p=st.plan, nav='<section class="nav068"><h2>Centro de treinamento</h2><nav>'+[['individual','Atletas'],['coletivo','Plano semanal'],['staff','Comissão']].map(([v,n])=>'<button class="'+(trainTab068===v?'active':'')+'" onclick="toggleTrain068(\''+v+'\')">'+n+'</button>').join('')+'</nav></section>';
 if(trainTab068!=='individual'){let h=train32(),i=h.indexOf('<section class="tr32">',1);return nav+(trainTab068==='coletivo'?h.slice(0,i):h.slice(i))}
 return nav+'<section class="training068"><header><div><h3>Desenvolvimento individual</h3><p>Foco por atleta · evolução semanal</p></div><button onclick="delegateTrain064()">'+(S.delegate?'Comissão responsável':'Delegar à comissão')+'</button></header><nav>'+['Todos','GOL','DEF','MEI','ATA'].map(k=>'<button class="'+(k===trainRole068?'active':'')+'" onclick="filterTrain068(\''+k+'\')">'+k+'</button>').join('')+'</nav><div class="tablewrap"><table><thead><tr><th>Atleta</th><th>OVR</th><th>Potencial</th><th>Energia</th><th>Foco</th><th>Último treino</th></tr></thead><tbody>'+own().filter(p=>trainRole068==='Todos'||p.role===trainRole068).map(p=>{let v=S.report.find(x=>x.id===p.id);return '<tr><td><div class="ath068">'+marker8(p,'fm-photo')+'<span><b>'+esc(p.name)+'</b><small>'+esc(pos40(p))+' · '+p.age13+' anos</small></span></div></td><td><b>'+p.skill+'</b></td><td>'+cap9(p)+'</td><td>'+Math.round(p.energy)+'%</td><td><select aria-label="Foco de '+esc(p.name)+'" '+(S.delegate?'disabled':'')+' onchange="setTrain064('+p.id+',this.value)">'+FOCUS064.map(k=>'<option '+(focus064(p)===k?'selected':'')+'>'+k+'</option>').join('')+'</select></td><td>'+(v?'+'+Math.max(0,v.xp)+' XP':'—')+'</td></tr>'}).join('')+'</tbody></table></div></section>'
}
function newsFilterSet068(k){newsFilter068=k;fmDraw()}
function newsView068(){
 let items=world13().news||[],kinds=['Todas',...new Set(items.map(x=>x.kind))],t=fm.teams[fm.club],pool=allTeams26().flatMap(t=>t.players),sorted=items.filter(x=>newsFilter068==='Todas'||x.kind===newsFilter068);let cards=sorted.map((x,i)=>{let text=String(x.text),matches=pool.filter(p=>p.name.length>4&&text.includes(p.name)),p=matches.length===1?matches[0]:null,club=allTeams26().filter(t=>t.name.length>3&&text.includes(t.name)).sort((a,b)=>b.name.length-a.name.length)[0];let visual=p?marker8(p,'newsphoto068'):club?clubBadge8(club,'newsphoto068'):'';return '<article class="newsCard068 '+(i===0?'lead068':'')+'"><div class="newsArt068">'+visual+'<span>'+esc(x.kind)+'</span></div><div><small>Temporada '+x.season+' · rodada '+x.round+'</small><h3>'+esc(text)+'</h3></div></article>'}).join('');
 return '<section class="news068"><header><h2>Notícias</h2><span>'+esc(t.name)+'</span></header><nav>'+kinds.map(k=>'<button class="'+(newsFilter068===k?'active':'')+'" data-kind="'+esc(k)+'" onclick="newsFilterSet068(this.dataset.kind)">'+esc(k)+'</button>').join('')+'</nav><div class="newsGrid068">'+(cards||'<p>As notícias serão publicadas conforme os acontecimentos da carreira.</p>')+'</div>'+pressPanel059()+'</section>'
}
const clubPanel068=club25Panel;club25Panel=function(){let t=fm.teams[fm.club],s=st25(),c=fm.conf32||{},h=clubPanel068();return '<section class="clubHero068">'+clubBadge8(t)+'<div><small>Administração</small><h2>'+esc(t.name)+'</h2><span>'+esc(fm.coach059?.name||t.coach||'Treinador')+'</span></div><div><small>Caixa</small><b>'+money27(fm.cash)+'</b></div><div><small>Estádio</small><b>'+esc(s.name)+'</b></div><div><small>Confiança da torcida</small><b>'+(c.fans??'—')+'%</b></div></section>'+h};
/* Competition statistics: live match ledger and deterministic player events for simulated fixtures.
 * Records begin at the upgrade date; no invented retrospective stats. */
function ledgerStats068(raw=fm){let a=raw.stats068;if(!a||a.season!==raw.season)a=raw.stats068={season:raw.season,from:raw.round,comps:{}};return a}
function leagueId068(d=fm.division){return 'Liga · '+(leagues[d]||d)}
function statPlayer068(raw,comp,p,club,v){
 let a=ledgerStats068(raw),L=a.comps[comp]??={},id=String(p.id)+':'+p.name,st=L[id]??={n:p.name,t:club,r:p.role,j:0,g:0,a:0,s:0,m:0};st.t=club;st.j++;st.g+=v.goals||0;st.a+=v.assists||0;st.s=Math.round((st.s+v.rating)*10)/10;st.m=Math.max(st.m,v.rating)
}
function compLabel068(label){let s=String(label||'');if(s.startsWith('Libertadores'))return 'Libertadores';if(s.startsWith('Sul-Americana'))return 'Sul-Americana';if(s.startsWith('Copa do Brasil'))return 'Copa do Brasil';if(s.startsWith('Mundial'))return 'Mundial de Clubes';return fm.cups16?.state?.name||s.split(' · ')[0]||'Copa'}
function simStat068(t,g,h,comp,key,names=[],delta=null){
 if(!t?.players?.length||t.extra17)return;
 let xi=roles.flatMap((r,i)=>t.players.filter(p=>p.role===r).sort((a,b)=>b.skill-a.skill).slice(0,[1,4,4,2][i]));
 if(!xi.length)return;let R=seed17(comp+'|'+key+'|'+t.name),V=new Map(xi.map(p=>[p.id,{goals:0,assists:0,rating:0}]));
 let scorers=xi.filter(p=>p.role!=='GOL'),w=scorers.flatMap(p=>Array(p.role==='ATA'?6:p.role==='MEI'?3:1).fill(p));
 for(let n=0;n<g;n++){let scorer=scorers.find(p=>p.name===names[n])||(delta&&scorers.find(p=>(delta[p.id]||0)>V.get(p.id).goals))||w[Math.floor(R()*w.length)];if(!scorer)continue;V.get(scorer.id).goals++;let eligible=xi.filter(p=>p.id!==scorer.id&&p.role!=='GOL');if(eligible.length&&R()<.72)V.get(eligible[Math.floor(R()*eligible.length)].id).assists++}
 for(let p of xi){let v=V.get(p.id);v.rating=clamp(Math.round((6.0+(p.skill-70)*.035+(g-h)*.12+v.goals*.9+v.assists*.55+(R()-.5)*.8+(p.role==='GOL'&&h===0?.35:0))*10)/10,4,10);statPlayer068(fm,comp,p,t.name,v)}
}
const oldAIStats068=aiRound14;aiRound14=function(teams,round,funds){
 let out=oldAIStats068(teams,round,funds);if(fm&&!fm.challenge){let d=Object.entries(fm.pyramid16?.tiers||{}).find(([k,v])=>v.teams===teams)?.[0];if(teams===fm.teams)d=fm.division;if(d!=null)for(let [a,x,y,b] of out){simStat068(teams[a],x,y,leagueId068(d),round);simStat068(teams[b],y,x,leagueId068(d),round)}}return out
};
const playStats068=play17;play17=function(a,b,silent){
 let forced=!!(F19&&F19.a===a&&F19.b===b),r=playStats068(a,b,silent);if(!fm||fm.challenge||forced)return r;
 let game=C18?.games?.at(-1),label=C18?.label||'',comp=label?compLabel068(label):null;if(!comp)return r;
 let t=team17(a),u=team17(b);simStat068(t,r[0],r[1],comp,fm.season+':'+fm.round+':'+label+':'+b,game?.goals?.filter(x=>x[1]===0).map(x=>x[2]));simStat068(u,r[1],r[0],comp,fm.season+':'+fm.round+':'+label+':'+a,game?.goals?.filter(x=>x[1]===1).map(x=>x[2]));return r
};
const statsSettle068=settle;settle=function(){
 let m=fm?.half,raw=fm?.cup19?.real||fm;if(!m||fm.challenge)return statsSettle068.apply(this,arguments);let cup=fm.cup19,comp=cup?compLabel068(cup.label):leagueId068(),round=raw.round,old={};
 if(!cup)for(let t of fm.teams)old[t.id]=Object.fromEntries(t.players.map(p=>[p.id,p.goals||0]));
 for(const v of Object.values(m.player10||{})){if(!v.mins)continue;let t=fm.teams[m.pair[v.side]],p=t?.players?.find(p=>p.id===v.id);if(p&&!t.extra17)statPlayer068(raw,comp,p,t.name,{goals:v.goals,assists:v.assists,rating:matchRating10(v)})}
 let res=statsSettle068.apply(this,arguments);
 if(fm===raw){let post=raw.post064;if(post){let star=post.player067,who=star?' · destaque: '+star:'';worldNews13(post.name+' '+post.us+' × '+post.them+' '+post.opp+' · '+comp+who,'partida')}}
 if(!cup&&fm===raw&&fm.round===round+1)for(let [a,x,y,b] of fm.last||[]){if([a,b].includes(fm.club))continue;for(let [i,g,h] of [[a,x,y],[b,y,x]]){let t=fm.teams[i],delta=Object.fromEntries(t.players.map(p=>[p.id,Math.max(0,(p.goals||0)-(old[i]?.[p.id]||0))]));simStat068(t,g,h,comp,round,[],delta)}}
 if(fm===raw){fmSave();if(!fm.half&&page==='fm')fmDraw()}return res
};
function awardSet068(list){let ranked=list.filter(x=>x.j>0),eligible=ranked.filter(x=>x.j>=Math.max(1,Math.min(5,Math.floor(Math.max(...ranked.map(x=>x.j),1)*.35)))),score=x=>x.s/x.j,byGoal=[...ranked].filter(x=>x.g>0).sort((a,b)=>b.g-a.g||b.a-a.a||score(b)-score(a)),byRating=[...eligible].sort((a,b)=>score(b)-score(a)||b.j-a.j),byAssist=[...ranked].filter(x=>x.a>0).sort((a,b)=>b.a-a.a||b.g-a.g||score(b)-score(a));return {gold:byGoal[0],mvp:byRating[0],assist:byAssist[0],goals:byGoal.slice(0,10),ratings:byRating.slice(0,10),assists:byAssist.slice(0,10),xi:['GOL','DEF','MEI','ATA'].flatMap((r,i)=>byRating.filter(x=>x.r===r).slice(0,[1,4,3,3][i]))}}
function currentAwards068(){let a=ledgerStats068(),global={},comps={};for(let [k,L] of Object.entries(a.comps)){comps[k]=awardSet068(Object.values(L));for(let [id,p] of Object.entries(L)){let t=global[id]??={...p,j:0,g:0,a:0,s:0,m:0};t.j+=p.j;t.g+=p.g;t.a+=p.a;t.s+=p.s;t.m=Math.max(t.m,p.m)}}let groups={};for(let p of Object.values(global)){let g=groups[p.t]??={name:p.t,j:0,s:0,players:0};g.j+=p.j;g.s+=p.s;g.players++}let bestClub=Object.values(groups).filter(g=>g.players>=11).sort((a,b)=>b.s/b.j-a.s/a.j||b.j-a.j)[0];return {season:a.season,from:a.from,comps,world:awardSet068(Object.values(global)),bestClub}}
function archiveAwards068(){if(!fm||fm.challenge)return;let a=currentAwards068();fm.awards068??=[];if(!fm.awards068.some(x=>x.season===a.season)){fm.awards068.unshift(a);fm.awards068=fm.awards068.slice(0,8)}}
function leaderboard068(title,list,metric){return '<article><h3>'+title+'</h3>'+(list.length?list.slice(0,10).map((p,i)=>'<div class="awardrow068"><b>'+(i+1)+'º</b><span>'+esc(p.n)+'<small>'+esc(p.t)+' · '+p.j+' J</small></span><strong>'+metric(p)+'</strong></div>').join(''):'<p>Sem registros.</p>')+'</article>'}
function leaderPanel068(key){let a=ledgerStats068(),comp=key==='state'?fm.cups16?.state?.name:key==='cdb'?'Copa do Brasil':key==='lib'?'Libertadores':key==='sula'?'Sul-Americana':key==='world'?'Mundial de Clubes':key==='league'?leagueId068():null;if(!comp)return '';let w=awardSet068(Object.values(a.comps[comp]||{}));return '<section class="leaders068"><header><h2>Estatísticas individuais</h2><small>'+esc(comp)+(a.from?' · registros a partir da rodada '+(a.from+1):'')+'</small></header><div>'+leaderboard068('Artilharia',w.goals,x=>x.g)+leaderboard068('Assistências',w.assists,x=>x.a)+leaderboard068('Melhor nota média',w.ratings,x=>(x.s/x.j).toFixed(2))+'</div></section>'}
function awardCard068(label,p,value){return '<article><small>'+label+'</small>'+(p?'<h3>'+esc(p.n)+'</h3><p>'+esc(p.t)+'</p><b>'+value(p)+'</b>':'<p>Sem dados suficientes.</p>')+'</article>'}
function awardsPanel068(a){let w=a.world;return '<section class="awards068"><header><h2>Prêmios da temporada '+a.season+'</h2><p>Universo com estatísticas individuais registradas'+(a.from?' · a partir da rodada '+(a.from+1):'')+'. Ligas sem elencos individuais não participam.</p></header><div class="awardsGrid068">'+awardCard068('Chuteira de Ouro mundial',w.gold,p=>p.g+' gols')+awardCard068('Melhor jogador do mundo',w.mvp,p=>(p.s/p.j).toFixed(2)+' de nota')+awardCard068('Líder de assistências',w.assist,p=>p.a+' assistências')+(a.bestClub?'<article><small>Melhor elenco por nota média</small><h3>'+esc(a.bestClub.name)+'</h3><b>'+(a.bestClub.s/a.bestClub.j).toFixed(2)+'</b></article>':'')+'</div><h3>Seleção do ano</h3><div class="xi068">'+w.xi.map(p=>'<span><small>'+esc(p.r)+'</small><b>'+esc(p.n)+'</b><small>'+esc(p.t)+'</small></span>').join('')+'</div><h3>Premiações por competição</h3><div class="tablewrap"><table><thead><tr><th>Competição</th><th>Chuteira de ouro</th><th>Melhor jogador</th><th>Assistências</th></tr></thead><tbody>'+Object.entries(a.comps).map(([k,v])=>'<tr><td>'+esc(k)+'</td><td>'+(v.gold?esc(v.gold.n)+' · '+v.gold.g:'—')+'</td><td>'+(v.mvp?esc(v.mvp.n)+' · '+(v.mvp.s/v.mvp.j).toFixed(2):'—')+'</td><td>'+(v.assist?esc(v.assist.n)+' · '+v.assist.a:'—')+'</td></tr>').join('')+'</tbody></table></div></section>'}
const cer068=cer29;cer29=function(){if(fm.cups16?.pending19||queueWorld068()){page='fm';ft='Copas';fmSave();fmDraw();return}let r=cer068.apply(this,arguments);view.insertAdjacentHTML('beforeend',awardsPanel068(currentAwards068()));return r};
const draw068=fmDraw;fmDraw=function(){
 let r=draw068.apply(this,arguments);if(!fm||fm.half||fm.challenge||fm.unemployed14||page!=='fm')return r;
 let nav=view.querySelector('.filters');if(nav&&!nav.querySelector('[data-news068]'))nav.insertAdjacentHTML('beforeend','<button data-news068 class="'+(ft==='Notícias'?'active':'')+'" onclick="ft=\'Notícias\';fmDraw()">Notícias</button><button data-awards068 class="'+(ft==='Prêmios'?'active':'')+'" onclick="ft=\'Prêmios\';fmDraw()">Prêmios</button>');
 if(ft==='Notícias')view.insertAdjacentHTML('beforeend',newsView068());
 if(ft==='Prêmios')view.insertAdjacentHTML('beforeend',awardsPanel068(fm.awards068?.[0]||currentAwards068()));
 if(ft==='Liga')view.insertAdjacentHTML('beforeend',leaderPanel068('league'));
 if(fm.cups16?.pending19){let h=view.querySelector('.fmhead');if(h){let p=fm.cups16.pending19;h.innerHTML='<div><small>'+esc(p.label)+'</small><h2>'+esc(p.home)+' × '+esc(p.away)+'</h2><small>Partida pendente · confirme a escalação para continuar</small></div><div class="actions"><button class="primary" onclick="startCup19(false)">Preparar partida</button><button onclick="startCup19(true)">Simulação rápida</button></div>'}}
 if(ft==='Elenco'&&!view.querySelector('.saved068'))view.insertAdjacentHTML('beforeend',presetPanel063(false));
 return r
};
