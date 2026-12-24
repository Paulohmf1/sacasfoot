/* 0.69 — explicit development, newsroom, awards and background management. */
for(const [name,record] of Object.entries(CREST069)){MEDIA["crest:"+name]=record.data;}
for(const x of MEDIA069.items){portraitIndex061.set('fm:'+x.key,x);OFFLINE061['fm:'+x.key]=MEDIA069.offline['fm:'+x.key]}
const GROUP069={GOL:'Reflexos',DEF:'Marcação',MEI:'Passe',ATA:'Finalização'};
const SKILL069={'Reflexos':['REF','POS','SAI'],'Marcação':['MAR','DES','POS'],'Passe':['PAS','VIS','CRU'],'Finalização':['FIN','CHL','CAB'],'Físico':['RES','FOR','VEL'],'Tática':['POS','LID','MAR'],'Técnica':['DRI','PAS','FIN']};
FOCUS064.push('Reflexos','Marcação','Passe','Finalização');
function actualFocus069(p){let f=focus064(p);if(f!=='Automático')return f;if(p.energy<72||unavailable(p))return 'Recuperação';return GROUP069[p.role]||'Técnica'}
function workload069(){return st32().plan.int}
trainingWeek064=function(){
 if(fm.challenge||fm.unemployed14)return;let s=trainState064(),key=fm.season+':'+fm.round;if(s.last===key)return;s.last=key;
 let intensity=workload069(),factor=intensity==='Intensa'?1.25:intensity==='Leve'?.75:1;
 s.report=own().map(p=>{let f=actualFocus069(p),before=p.skill,old=p.xp9||0,energy=p.energy,change=0;
 if(!unavailable(p)){if(f==='Recuperação')p.energy=clamp(p.energy+(intensity==='Leve'?7:5),0,100);else{
 let growth=Math.round(((p.age13??25)<=23?8:4)*factor*(p.energy>=65?1:.5));if(p.skill<cap9(p))develop9(p,growth);
 let a=p.train069??={},keys=SKILL069[f]||[];for(let k of keys){let prior=a[k]||0;a[k]=Math.min(3,Math.round((prior+growth/100)*100)/100);change+=a[k]-prior}
 p.energy=clamp(p.energy-(intensity==='Intensa'?3: intensity==='Leve'?0:1),0,100);
 }}return {id:p.id,focus:f,delta:p.skill-before,xp:Math.max(0,(p.xp9||0)-old+(p.skill-before)*100),energy:p.energy-energy,attribute:Math.round(change*100)/100}})
 let history=s.history069??=[];history.unshift({season:fm.season,round:fm.round,intensity,up:s.report.filter(x=>x.delta>0).length,xp:s.report.reduce((a,x)=>a+x.xp,0),energy:Math.round(avg(own().map(p=>p.energy)))});s.history069=history.slice(0,12);
};
const attrs069=attrs22;attrs22=function(p){let v=attrs069(p);if(!v||!p?.train069)return v;let a={...v.a};for(let k of Object.keys(a))a[k]=Math.min(99,a[k]+Math.round(Math.min(3,Math.max(0,Number(p.train069[k])||0))));return {...v,a}};
function trainBatch069(f){let s=trainState064();if(s.delegate||!FOCUS064.includes(f)||fm.half)return;for(let p of own())if(trainRole068==='Todos'||p.role===trainRole068)s.focus[p.id]=f;fmSave();fmDraw()}
const training069=trainingCenter068;trainingCenter068=function(){
 let s=trainState064(),h=training069(),p=own(),r=s.report||[],hist=s.history069||[];
 if(trainTab068!=='individual')return h;
 const top='<section class="summary069"><div><small>Energia média</small><strong>'+Math.round(avg(p.map(x=>x.energy)))+'%</strong></div><div><small>Em recuperação</small><strong>'+p.filter(x=>actualFocus069(x)==='Recuperação').length+'</strong></div><div><small>OVR evoluído no último treino</small><strong>'+r.filter(x=>x.delta>0).length+'</strong></div><div><small>XP no último treino</small><strong>'+r.reduce((a,x)=>a+x.xp,0)+'</strong></div></section>';
 const batch='<div class="batch069"><span>Aplicar foco à seleção: <b>'+esc(trainRole068)+'</b></span>'+['Automático','Passe','Finalização','Marcação','Reflexos','Recuperação'].map(f=>'<button '+(s.delegate?'disabled':'')+' onclick="trainBatch069(\''+f+'\')">'+f+'</button>').join('')+'</div>';
 let table=h.replace('<div class="tablewrap">',batch+'<div class="tablewrap">').replace('<th>Último treino</th>','<th>Último treino</th><th>Foco efetivo</th>');
 // Existing table remains compatible; append effective training and progress in each row.
 let ids=p.filter(x=>trainRole068==='Todos'||x.role===trainRole068),i=0;table=table.replace(/<\/tr>/g,(x,offset)=>{if(offset<table.indexOf('</thead>'))return x;let a=ids[i++];if(!a)return x;return '<td><b>'+actualFocus069(a)+'</b><small class="progress069">'+(a.xp9||0)+'/100 XP · '+(a.skill>=cap9(a)?'no potencial':'para próximo OVR')+'</small></td>'+x});
 return top+table+'<section class="history069"><h3>Histórico de desenvolvimento</h3><div class="tablewrap"><table><thead><tr><th>Temporada / rodada</th><th>Intensidade</th><th>Atletas +OVR</th><th>XP do grupo</th><th>Energia</th></tr></thead><tbody>'+hist.map(x=>'<tr><td>'+x.season+' / '+x.round+'</td><td>'+x.intensity+'</td><td>'+x.up+'</td><td>'+x.xp+'</td><td>'+x.energy+'%</td></tr>').join('')+'</tbody></table></div>'+(!hist.length?'<p class="muted">O primeiro relatório aparece após avançar uma rodada.</p>':'')+'<p class="muted">O foco altera atributos específicos (até +3), o potencial limita o OVR e a carga afeta a energia. A comissão seleciona o foco conforme a posição e o cansaço.</p></section>';
};
/* Background divisions — real roster movement with budgets and protected user roster. */
function rivals069(){return fm.rivals069??(fm.rivals069={last:'',events:[]})}
function recordRival069(kind,team,text,division){let S=rivals069();S.events.unshift({kind,team,text,division,season:fm.season,round:fm.round});S.events=S.events.slice(0,60);worldNews13(text,kind)}
function backgroundTransfers069(tier,d){let teams=tier.teams,funds=tier.funds;if(!funds||!teams?.length)return false;
 let candidates=[];for(let b of teams){let budget=funds[b.id]?.cash||0;if(budget<60||b.players.length>=29)continue;
 for(let s of teams){if(s===b)continue;for(let p of s.players){if(p.loan13||!canMove(s,p)||b.players.some(x=>x.id===p.id))continue;let peers=b.players.filter(x=>x.role===p.role);if(!peers.length)continue;let need=p.skill-avg(peers.map(x=>x.skill))+(5-peers.length)*2,fee=Math.max(12,Math.round((p.skill-35)*1.3+(p.age13<=23?12:0)));if(need>=5&&fee<=budget-50)candidates.push({b,s,p,fee,need})}}}
 if(!candidates.length)return false;let {b,s,p,fee}=candidates.sort((x,y)=>y.need-x.need||x.fee-y.fee)[0];s.players=s.players.filter(x=>x!==p);b.players.push(p);p.term7=114;p.morale7=85;funds[b.id].cash-=fee;funds[s.id].cash+=fee;recordRival069('mercado',b.name,p.name+' · '+s.name+' → '+b.name+' · '+money27(fee),d);return true
}
function rivalTick069(){if(!fm||fm.challenge||fm.unemployed14||fm.half||!fm.pyramid16)return;
 let S=rivals069(),key=fm.season+':'+fm.round;if(S.last===key)return;S.last=key;
 for(let [d,tier] of Object.entries(fm.pyramid16.tiers||{})){if(tier.teams===fm.teams||!tier.funds)continue;
 if(fm.round%3===0&&windowOpen())backgroundTransfers069(tier,d);
 if(fm.round%8===0&&fm.round>0)for(let t of tier.teams){let f=tier.funds[t.id];if(!f)continue;let due=t.players.filter(p=>p.term7>0&&p.term7<=12).sort((a,b)=>a.term7-b.term7)[0];if(due&&f.cash>Math.max(20,due.wage*3)){f.cash-=Math.max(3,due.wage*2);due.term7=114;recordRival069('contratos',t.name,t.name+' renova com '+due.name,d)}
 if(t.l>=Math.ceil(fm.round*.6)&&f.changed069!==fm.season){let old=t.coach;t.coach='Interino (simulado)';delete t.coachPhoto8;f.manager=t.coach;f.changed069=fm.season;f.changes=(f.changes||0)+1;recordRival069('técnicos',t.name,t.name+' substitui '+old+' por um interino.',d)}}
 }}
const settle069=settle;settle=function(){let raw=fm?.cup19?.real||fm,r=raw?.round;let v=settle069.apply(this,arguments);if(fm===raw&&fm?.round===r+1){rivalTick069();fmSave();if(page==='fm'&&!fm.half)fmDraw()}return v};
function rivalsView069(){let s=rivals069(),entries=s.events;return '<section class="rivals069"><header><h2>Movimentações dos rivais</h2><p>Negociações dentro das divisões com elenco, conforme orçamento e janela de mercado.</p></header>'+(!entries.length?'<p>Nenhuma movimentação registrada nesta carreira ainda.</p>':'')+entries.map(e=>{let t=allTeams26().find(t=>t.name===e.team);return '<article>'+ (t?clubBadge8(t):'')+'<div><small>'+esc(leagues[e.division]||e.division)+' · T'+e.season+' / R'+e.round+'</small><b>'+esc(e.text)+'</b></div><small>'+esc(e.kind)+'</small></article>'}).join('')+'</section>'}
/* News metadata derives from actual events. Interview choices affect morale/confidence modestly. */
const worldNews069=worldNews13;worldNews13=function(text,kind='clube'){worldNews069(text,kind);let e=world13().news[0],q=fm.post064;if(kind==='partida'&&q&&text.includes(q.opp)&&text.includes(q.us+' × '+q.them))e.match069={...q};if(kind==='coletiva'&&q)e.match069={...q};};
pressContext064=function(){let q=fm.post064;if(!q)return null;let win=q.us>q.them,lose=q.us<q.them,base=[
 'O '+q.name+' finalizou '+q.shots+' vezes contra '+q.opp+'. O que você avalia da criação de chances?',
 'O resultado de '+q.us+' × '+q.them+' em '+q.competition+' muda a preparação para o próximo compromisso?',
 ...(q.player067?['Como você avalia a atuação de '+q.player067+' nesta partida?']:[]),
 win?'O que o grupo fez bem para superar '+q.opp+'?':lose?'Como você pretende corrigir os problemas vistos contra '+q.opp+'?':'O que faltou para sair com a vitória contra '+q.opp+'?',
 q.them===0?'A defesa não sofreu gols. Como manter essa consistência?':'O time sofreu '+q.them+' gol'+(q.them===1?'':'s')+'. Como pretende ajustar a defesa?',
 'Qual é a prioridade do trabalho após esta partida de '+q.competition+'?'];
 return {...q,question:base[q.serial%base.length]}
};
function newsView069(){let items=world13().news||[],kinds=['Todas',...new Set(items.map(x=>x.kind))],pool=allTeams26().flatMap(t=>t.players.map(p=>({p,t}))),all=allTeams26(),list=items.filter(x=>newsFilter068==='Todas'||x.kind===newsFilter068);
 return '<section class="news068 newsroom069"><header><h2>Notícias</h2><span>'+esc(fm.teams[fm.club].name)+'</span></header><nav>'+kinds.map(k=>'<button class="'+(newsFilter068===k?'active':'')+'" data-kind="'+esc(k)+'" onclick="newsFilterSet068(this.dataset.kind)">'+esc(k)+'</button>').join('')+'</nav>'+pressPanel059()+'<div class="newsGrid068">'+list.map((x,i)=>{let q=x.match069,text=String(x.text),matches=pool.filter(({p})=>p.name.length>4&&text.includes(p.name)),person=matches.length===1?matches[0]:q?.player067?pool.find(({p})=>p.name===q.player067):null,club=all.filter(t=>t.name.length>3&&text.includes(t.name)).sort((a,b)=>b.name.length-a.name.length)[0],home=q&&all.find(t=>t.name===q.name),away=q&&all.find(t=>t.name===q.opp);
 let art=q?'<div class="score069">'+(home?clubBadge8(home):'')+'<strong>'+q.us+' : '+q.them+'</strong>'+(away?clubBadge8(away):'')+'</div>':person?marker8(person.p,'newsphoto068'):club?clubBadge8(club,'newsphoto068'):'';
 return '<article class="newsCard068 '+(i===0?'lead068':'')+'"><div class="newsArt068">'+art+'<span>'+esc(x.kind)+'</span></div><div><small>Temporada '+x.season+' · rodada '+x.round+'</small><h3>'+esc(text)+'</h3>'+(q?'<p>'+esc(q.competition)+' · '+q.shots+' finalizações'+(q.player067?' · Destaque: '+esc(q.player067):'')+'</p>':'')+'</div></article>'}).join('')+'</div>'+(!list.length?'<p>As notícias surgem conforme os acontecimentos da carreira.</p>':'')+'</section>'
}
newsView068=newsView069;
const pressAnswer069=pressAnswer059;pressAnswer059=function(choice){let q=pressContext064(),ok=pressAnswer069(choice);if(ok&&q&&choice!=='skip'){let s=fm.conf32;if(s&&Number.isFinite(s.fans)&&choice==='confidence')s.fans=clamp(s.fans+(q.us>=q.them?1:0),0,100);fmSave()}return ok};
/* Season awards: optional scene per category, using identity from ledger. */
function winner069(p){if(!p)return null;let t=allTeams26().find(t=>t.name===p.t),hits=t?.players?.filter(x=>x.name===p.n)||[];return hits.length===1?hits[0]:null}
function awardScenes069(a){let w=a.world;return [['Chuteira de Ouro mundial',w.gold,p=>p.g+' gols'],['Melhor jogador do mundo',w.mvp,p=>(p.s/p.j).toFixed(2)+' de nota média'],['Líder de assistências',w.assist,p=>p.a+' assistências']].filter(x=>x[1]).map(([label,p,metric])=>({label,name:p.n,club:p.t,detail:metric(p),player:winner069(p)})).concat(a.bestClub?[{label:'Melhor elenco',name:a.bestClub.name,club:a.bestClub.name,detail:(a.bestClub.s/a.bestClub.j).toFixed(2)+' de nota média'}]:[])}
let ceremony069=[],cerIndex069=0;
function openAwards069(season){let a=(fm.awards068||[]).find(x=>x.season===season)||(fm.round===38&&fm.season===season?currentAwards068():null);if(!a)return;ceremony069=awardScenes069(a);cerIndex069=0;showAward069()}
function closeAward069(){let el=document.getElementById('awardScene069');if(el)el.remove();document.removeEventListener('keydown',awardKey069)}
function awardKey069(e){if(e.key==='Escape')closeAward069();if(e.key==='ArrowRight')nextAward069(1);if(e.key==='ArrowLeft')nextAward069(-1)}
function nextAward069(d){cerIndex069+=d;if(cerIndex069>=ceremony069.length){closeAward069();return}cerIndex069=Math.max(0,cerIndex069);showAward069()}
function showAward069(){closeAward069();let x=ceremony069[cerIndex069];if(!x)return;let el=document.createElement('div'),team=allTeams26().find(t=>t.name===x.club);el.id='awardScene069';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.innerHTML='<section><button class="sceneClose069" onclick="closeAward069()">Fechar</button><small>'+esc(x.label)+' · '+(cerIndex069+1)+'/'+ceremony069.length+'</small><div class="awardVisual069">'+(x.player?marker8(x.player,'awardPortrait069'):team?clubBadge8(team,'awardPortrait069'):'')+'</div><h2>'+esc(x.name)+'</h2><p>'+esc(x.club)+'</p><strong>'+esc(x.detail)+'</strong><footer><button '+(cerIndex069===0?'disabled':'')+' onclick="nextAward069(-1)">Anterior</button><button class="primary" onclick="nextAward069(1)">'+(cerIndex069===ceremony069.length-1?'Concluir':'Próximo prêmio')+'</button></footer></section>';document.body.appendChild(el);document.addEventListener('keydown',awardKey069);el.querySelector('.sceneClose069')?.focus()}
const awardPanel069=awardsPanel068;awardsPanel068=function(a){let h=awardPanel069(a),completed=fm.round===38&&fm.season===a.season||fm.awards068?.some(x=>x.season===a.season);return h.replace('</header>',(completed&&awardScenes069(a).length?'<button class="primary" onclick="openAwards069('+a.season+')">Assistir à premiação</button>':'<small>Prêmios parciais · cerimônia ao final da temporada</small>')+'</header>')};
const draw069=fmDraw;fmDraw=function(){let r=draw069.apply(this,arguments);if(!fm||fm.half||fm.challenge||fm.unemployed14||page!=='fm')return r;view.classList.add('football069');let nav=view.querySelector('.filters');if(nav&&!nav.querySelector('[data-rivals069]')){nav.classList.add('menu069');nav.insertAdjacentHTML('beforeend','<button data-rivals069 class="'+(ft==='Rivais'?'active':'')+'" onclick="ft=\'Rivais\';fmDraw()">Rivais</button>')}if(ft==='Rivais')view.insertAdjacentHTML('beforeend',rivalsView069());return r};

const render069=render;render=function(){view.classList.remove('football069');return render069.apply(this,arguments)};
const remote069=validRemote54;validRemote54=function(u){if(remote069(u))return true;try{let x=new URL(u);return x.protocol==='https:'&&!x.username&&!x.password&&((x.hostname==='cdn.saopaulofc.net'&&/\.png$/i.test(x.pathname))||(x.hostname==='gremio.blob.core.windows.net'&&x.pathname.startsWith('/imgs-site/md-jogador-acao-')&&/\.png$/i.test(x.pathname)))}catch{return false}};
