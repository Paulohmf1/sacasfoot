/* 0.60: reference calendar, international contracts, academy competition, match broadcast. */
const BRA060=['01-27','02-03','02-10','02-17','03-10','03-13','03-20','03-31','04-03','04-10','04-17','04-24','05-01','05-08','05-15','05-22','05-29','06-05','06-16','07-28','07-31','08-04','08-07','08-14','08-25','09-01','09-04','09-11','09-18','10-06','10-09','10-16','10-23','10-27','11-03','11-20','11-27','12-01'];
const CBF060='https://www.cbf.com.br/futebol-brasileiro/noticias/campeonato-brasileiro/a/cbf-oficializa-calendario-do-futebol-profissional-masculino-de-2027';
const CBFTable060='https://www.cbf.com.br/futebol-brasileiro/noticias/campeonato-brasileiro/a/cbf-divulga-tabela-do-campeonato-brasileiro-serie-a-2027';
function calendarOn060(){return !!(fm&&!fm.challenge&&Number.isFinite(fm.calendar060From)&&fm.season>=fm.calendar060From)}
const historicWindows060=windows057;
windows057=function(year=year32(),code=league057()){
 if(calendarOn060()&&year>=2027&&/^bra\./.test(code)&&code!=='bra.4')return [{a:year+'-01-04',b:year+'-03-02',title:'Primeira janela',source:'CBF 2027'},{a:year+'-07-19',b:year+'-09-10',title:'Segunda janela',source:'CBF 2027'}];
 return historicWindows060(year,code);
};
const oldDate060=dateOf32;
function leagueDates060(y,code){
 if(code==='bra.1')return BRA060.map(d=>y+'-'+d);
 if(code!=='bra.2')return null;
 // A 38-round adapted Serie B, not official fixtures. Exclude the host tournament break.
 let make=(a,b,n)=>Array.from({length:n},(_,i)=>key32(new Date(Date.parse(y+a+'T00:00:00Z')+Math.round(i*(Date.parse(y+b+'T00:00:00Z')-Date.parse(y+a+'T00:00:00Z'))/(n-1)/86400000)*86400000)));
 return [...make('-03-20','-06-20',19),...make('-07-28','-11-20',19)];
}
dateOf32=function(r,mid){
 let dates=calendarOn060()?leagueDates060(year32(),league057()):null;
 if(!dates||!dates[r])return oldDate060(r,mid);
 let base=new Date(dates[r]+'T00:00:00Z');
 if(mid){let next=dates[r+1]?Date.parse(dates[r+1]+'T00:00:00Z'):Infinity;let offset=Math.min(3,Math.max(1,(next-base.getTime())/86400000-1));base.setUTCDate(base.getUTCDate()+offset)}
 return base;
};
const calendarOld060=calendar32;
calendar32=function(){let code=league057();return (calendarOn060()&&['bra.1','bra.2'].includes(code)?'<section class="calendar060"><b>'+ (code==='bra.1'?'Série A · datas-base CBF 2027':'Série B · intervalo de datas CBF 2027')+'</b><span>Calendário por rodada; confrontos e copas simulados. Pausa nacional no meio do ano. '+(code==='bra.2'?'38 rodadas adaptadas, sem playoff oficial. ':'')+'<a href="'+CBFTable060+'" target="_blank" rel="noopener">Tabela-base</a></span></section>':'')+calendarOld060()};
const seasonRule060=fmSeason;
fmSeason=function(){let s=fm?.season;if(fm&&fm.round===38&&!fm.calendar060From)fm.calendar060From=s+1;let r=seasonRule060.apply(this,arguments);if(fm&&fm.season!==s){fmSave()}return r};

/* External purchases: quoted in euros; payment and wages converted at the simulated exchange rate. */
let international060=null, extMsg060='';
function extMoney060(e){return '€ '+Math.round(e*100000).toLocaleString('pt-BR')}
function abroadRows060(){
 return abroad152().filter(({p,team})=>p.age13>=18&&!fm.imported060?.includes(p.id)&&(marketRole==='Todos'||positionList056(p).includes(marketRole)||p.role===marketRole)&&norm(p.name+' '+team).includes(norm(query))).sort((a,b)=>order==='Preço'?a.ask-b.ask:order==='Salário'?a.wage-b.wage:order==='Potencial'?cap9(b.p)-cap9(a.p):b.p.skill-a.p.skill);
}
function internationalBalance060(){return (fm?.intlDebts060||[]).filter(d=>d.club===fm.teams[fm.club]?.name).reduce((n,d)=>n+d.schedule.filter(p=>!p.paid).reduce((a,p)=>a+p.amount,0),0)}
const outstandingBase060=outstanding057;
outstanding057=function(club=fm.teams[fm.club]?.name){return outstandingBase060(club)+(club===fm.teams[fm.club]?.name?internationalBalance060():0)};
function internationalStart060(id){
 if(!windowGuard057()||fm.half)return false;
 let r=abroadRows060().find(x=>x.p.id===id);if(!r||own().length>=30)return false;
 international060={owner:fm,id,club:r.team,rate:rate152(),date:dateMarket057(),fee:r.ask,wage:r.wage,years:3,months:0,upfront:50,release:0,luvas:0};
 extMsg060='';fmDraw();return true;
}
function internationalSet060(k,v){
 let n=international060;if(!n||n.owner!==fm)return;
 if(['fee','wage','release','luvas'].includes(k))n[k]=String(v).trim()===''?null:Math.round(Number(v)/1000)/100;
 else if(['years','months','upfront'].includes(k))n[k]=Number(v);
 extMsg060='';fmDraw();
}
function internationalPlan060(n){
 if(!n||n.owner!==fm||![n.fee,n.wage,n.release,n.luvas,n.rate].every(Number.isFinite)||n.fee<=0||n.wage<=0||n.release<0||n.luvas<0||n.rate<=0||![1,2,3,4,5].includes(n.years)||![0,3,6,12].includes(n.months)||![25,50,75].includes(n.upfront))return null;
 return splitFee057(n.fee*n.rate,n.months,n.upfront,n.date);
}
function internationalCommit060(){
 let n=international060, row=n&&abroadRows060().find(x=>x.p.id===n.id&&x.team===n.club),plan=internationalPlan060(n);
 const fail=m=>{extMsg060=m;fmDraw();return false};
 if(!n||!row||!plan)return fail('Confira os valores e os dados da proposta.');
 if(fm.half||!windowOpen()||n.date!==dateMarket057()||n.rate!==rate152()||own().length>=30||findPlayer(row.p.id))return fail('O mercado mudou. Abra uma nova proposta.');
 const floor=Math.round(row.ask*.90*10)/10;
 if(n.fee<floor)return fail('O clube recusou. Contraproposta: '+extMoney060(floor)+'.');
 if(n.wage<row.wage)return fail('O atleta exige '+exactMoney057(row.wage)+' por mês.');
 if(plan.total+n.luvas>budget32()||plan.first+n.luvas>fm.cash)return fail('Verba da diretoria ou caixa insuficiente.');
 let p={...row.p,wage:n.wage,term7:n.years*38,release057:n.release,luvas26:n.luvas};
 own().push(p);fm.imported060=[...(fm.imported060||[]),p.id];ledger('Compra internacional · '+p.name+' · '+extMoney060(n.fee)+' (entrada)',-plan.first);
 if(n.luvas)ledger('Luvas · '+p.name,-n.luvas);
 if(plan.schedule.length)(fm.intlDebts060??=[]).push({club:fm.teams[fm.club].name,creditor:row.team,player:p.name,eur:n.fee,rate:n.rate,schedule:plan.schedule});
 fm.transfers9=[{name:p.name,from:row.team,to:fm.teams[fm.club].name,fee:plan.total,season:fm.season,round:fm.round},...(fm.transfers9||[])].slice(0,80);
 worldNews13(p.name+' contratado de '+row.team+' por '+extMoney060(n.fee)+'.','mercado');
 international060=null;extMsg060='';fmSave();fmDraw();return true;
}
function settleInternational060(date){let key=typeof date==='string'?date:key32(date);
 for(let d of fm.intlDebts060||[]){if(d.club!==fm.teams[fm.club]?.name)continue;for(let x of d.schedule){if(!x.paid&&x.due<=key){x.paid=true;ledger('Parcela internacional: '+d.player+' · '+x.due,-x.amount)}}}
}
const financeInternational060=finances;finances=function(m){let r=financeInternational060(m);if(!fm.challenge)settleInternational060(dateOf32(Math.max(0,fm.round-1)));return r};
const payInternational060=payPanel056;
payPanel056=function(){let items=(fm.intlDebts060||[]).filter(d=>d.club===fm.teams[fm.club]?.name&&d.schedule.some(x=>!x.paid));return payInternational060()+(items.length?'<section class="calendar060"><b>Parcelas internacionais</b>'+items.map(d=>'<span>'+esc(d.player)+' · '+esc(d.creditor)+' · '+exactMoney057(d.schedule.filter(x=>!x.paid).reduce((a,x)=>a+x.amount,0))+'</span>').join('')+'</section>':'')};
function internationalDesk060(row){
 let n=international060,plan=internationalPlan060(n);
 let field=(k,l)=>'<label>'+l+'<input type="number" min="0" step="1000" value="'+(Number.isFinite(n[k])?Math.round(n[k]*100000):'')+'" onchange="internationalSet060(\''+k+'\',this.value)"></label>';
 let select=(k,l,opts)=>'<label>'+l+'<select onchange="internationalSet060(\''+k+'\',this.value)">'+opts.map(([v,title])=>'<option value="'+v+'" '+(v===n[k]?'selected':'')+'>'+title+'</option>').join('')+'</select></label>';
 return '<section class="panel intl060"><div class="intlh060">'+marker8(row.p,'contractphoto057')+'<div><h3>'+esc(row.p.name)+'</h3><small>'+esc(row.team)+' · '+row.p.skill+' OVR</small></div><button onclick="international060=null;fmDraw()">Fechar</button></div><p>Pedido inicial: '+extMoney060(row.ask)+' · salário mensal: '+exactMoney057(row.wage)+'</p><div class="intlgrid060">'+field('fee','Oferta (€)')+field('wage','Salário mensal ('+local152()+')')+select('years','Contrato',[1,2,3,4,5].map(x=>[x,x+' anos']))+select('months','Pagamento',[[0,'À vista'],[3,'3 meses'],[6,'6 meses'],[12,'12 meses']])+select('upfront','Entrada',[[25,'25%'],[50,'50%'],[75,'75%']])+field('luvas','Luvas ('+local152()+')')+field('release','Cláusula ('+local152()+')')+'</div>'+(plan?'<div class="intlcost060"><span>Total: <b>'+exactMoney057(plan.total)+'</b></span><span>Entrada: <b>'+exactMoney057(plan.first+n.luvas)+'</b></span><span>Futuro: <b>'+exactMoney057(plan.total-plan.first)+'</b></span></div>':'<p>Preencha valores válidos.</p>')+'<p role="status">'+esc(extMsg060)+'</p><button class="primary" '+(!plan||!windowOpen()?'disabled':'')+' onclick="internationalCommit060()">Enviar proposta</button></section>';
}
abroadList152=function(){
 let rows=abroadRows060(),selected=international060?.owner===fm&&rows.find(x=>x.p.id===international060.id);
 if(cap)rows=rows.filter(r=>forex152(r.ask)<=Math.min(fm.cash,budget32()));
 return '<section class="calendar060"><b>Mercado internacional</b><span>€ 1 = '+local152()+' '+rate152().toFixed(2)+' · câmbio simulado. Negociações com a base disponível Brasil/Inglaterra; somente maiores de 18 anos. Verba: '+exactMoney057(budget32())+'</span></section>'+(selected?internationalDesk060(selected):'')+'<div class="tablewrap"><table><thead><tr><th>Atleta / clube</th><th>Pos.</th><th>OVR</th><th>Pedido</th><th>Em moeda local</th><th></th></tr></thead><tbody>'+rows.slice(0,marketLimit9).map(r=>'<tr><td><div class="athlete057">'+marker8(r.p,'contractphoto057')+'<div><b>'+esc(r.p.name)+'</b><small>'+esc(r.team)+'</small></div></div></td><td>'+esc(positionList056(r.p).join(' / '))+'</td><td>'+r.p.skill+'</td><td>'+extMoney060(r.ask)+'</td><td>'+exactMoney057(forex152(r.ask))+'</td><td><button '+(!windowOpen()||fm.half||own().length>=30?'disabled':'')+' onclick="internationalStart060('+r.p.id+')">Negociar</button></td></tr>').join('')+'</tbody></table></div>'+(rows.length>marketLimit9?'<button onclick="marketLimit9+=36;fmDraw()">Mais atletas</button>':'')+(!rows.length?'<p>Nenhum atleta disponível.</p>':'');
};
import152=internationalStart060;
const oldMarketTab060=marketTab581;marketTab581=function(v){international060=null;extMsg060='';return oldMarketTab060(v)};

/* Academy: persistent youth competition, simulated with the current universe's clubs. */
function academyLeague060(){
 let w=world13(),state=w.youthLeague060;
 if(!state||state.season!==fm.season||state.club!==fm.teams[fm.club].name){
  let teams=fm.teams.map(t=>({name:t.name,base:Math.round(avg(t.players.map(p=>p.skill))-13),j:0,w:0,d:0,l:0,gf:0,ga:0,pts:0}));
  state=w.youthLeague060={season:fm.season,club:fm.teams[fm.club].name,round:0,teams,results:[],code:'academy'+fm.division};
 }
 return state;
}
function youthAdvance060(){
 if(!fm||fm.challenge||fm.unemployed14)return;
 academyInit13();let l=academyLeague060(),target=Math.min(19,Math.floor(fm.round/2)),sched=rr059(l.teams.length),youth=world13().academy.filter(p=>p.age13<=20&&p.age13>=16);
 while(l.round<target){
  let games=sched[l.round],res=null,me=fm.club;
  for(let [a,b] of games){
   let A=l.teams[a],B=l.teams[b],power=(t,i)=>i===me&&youth.length?clamp(avg(youth.map(p=>p.skill))+7,40,85):t.base,key='academy060|'+fm.season+'|'+l.round+'|'+a+'|'+b;
   let x=backgroundGoal059(key+'a',power(A,a),power(B,b),true),z=backgroundGoal059(key+'b',power(B,b),power(A,a),false);
   for(let [t,g,h] of [[A,x,z],[B,z,x]]){t.j++;t.w+=+(g>h);t.d+=+(g===h);t.l+=+(g<h);t.gf+=g;t.ga+=h;t.pts+=g>h?3:g===h?1:0}
   if(a===me||b===me){let goals=a===me?x:z,opp=a===me?B:A;res={round:l.round+1,opp:opp.name,home:a===me,gf:goals,ga:a===me?z:x};let players=youth.slice().sort((a,b)=>b.skill-a.skill).slice(0,11);
    for(let p of players){let st=p.youth060;if(!st||st.season!==fm.season)st=p.youth060={season:fm.season,j:0,g:0};st.j++;develop9(p,goals>res.ga?15:9)}
    let attackers=players.filter(p=>p.role!=='GOL');for(let i=0;i<goals&&attackers.length;i++){let p=attackers[Math.floor(seed17(key+'goal'+i)()*attackers.length)];p.youth060.g++}
   }
  }
  if(res){l.results.unshift(res);if(res.round%5===0||res.round===19)worldNews13('Sub-20: '+l.club+' '+res.gf+' × '+res.ga+' '+res.opp+' (liga simulada).','base')}
  l.round++;
 }
}
const academyStep060=universeStep13;universeStep13=function(){let r=academyStep060();youthAdvance060();return r};
const academyView060=academyPanel13;
academyPanel13=function(){let h=academyView060();if(fm.challenge)return h;let l=academyLeague060(),a=world13().academy,rank=rankBackground059(l),me=rank.findIndex(t=>t.name===l.club),last=l.results[0];return '<section class="panel academy060"><h3>Liga de desenvolvimento Sub-20</h3><p>Competição simulada · '+l.round+'/19 rodadas · '+(me+1)+'º lugar</p>'+(last?'<b>'+esc(l.club)+' '+last.gf+' × '+last.ga+' '+esc(last.opp)+'</b>':'<small>Primeira rodada após dois jogos profissionais.</small>')+'<details><summary>Classificação e atuações</summary><div class="tablewrap"><table><thead><tr><th>Clube</th><th>J</th><th>SG</th><th>PTS</th></tr></thead><tbody>'+rank.map(t=>'<tr><td>'+esc(t.name)+'</td><td>'+t.j+'</td><td>'+signed(t.gf-t.ga)+'</td><td>'+t.pts+'</td></tr>').join('')+'</tbody></table></div>'+a.map(p=>'<p>'+esc(p.name)+' · '+(p.age13>20?'Acima da idade Sub-20':(p.youth060?.season===fm.season?p.youth060.j:0)+' jogos · '+(p.youth060?.season===fm.season?p.youth060.g:0)+' gols')+'</p>').join('')+'</details><small>Utiliza jovens da sua academia e forças estimadas dos adversários, não elencos oficiais.</small></section>'+h};

/* Live UI — goal celebration is tied to the real score event, in a compact sidebar. */
const goalEvents060=new WeakMap();
const minuteGoal060=minute;
minute=function(quick){
 let m=fm?.half,old=m?.goals?.slice(),r=minuteGoal060(quick);
 if(m&&old&&!quick){let s=m.goals.findIndex((v,i)=>v>old[i]);if(s>=0){
  let a=m.action10,team=fm.teams[m.pair[s]],p=a?.kind==='Gol'&&a.side===s?team?.players.find(x=>x.id===a.id):null;
  goalEvents060.set(m,{side:s,name:a?.kind==='Gol'&&a.side===s?a.name:'',p,team,minute:m.min,score:m.goals.slice(),at:performance.now()});
 }}
 return r;
};
function goalCard060(m,now=performance.now()){
 let g=goalEvents060.get(m);if(!g||!SacasScenes52.settings().enabled)return '';let elapsed=now-g.at,duration=Math.max(580,1500/Math.sqrt(speed||1));if(elapsed>=duration)return '';
 let photo=g.p?person8(g.p,'goalportrait060'):'';
 return '<div class="goalscene060" role="status" aria-label="Gol de '+esc(g.name||g.team?.name||'')+'" style="--goal-time:'+duration+'ms;--goal-delay:-'+Math.max(0,elapsed)+'ms"><div class="goalflash060"></div>'+photo+'<div class="goaltext060"><small>'+g.minute+'′ · '+esc(g.team?.name||'')+'</small><strong>GOL!</strong><b>'+esc(g.name||g.team?.name||'')+'</b><span>'+g.score.join(' – ')+'</span></div>'+clubBadge8(g.team,'goalcrest060')+'</div>';
}
function liveFeed060(m){
 let a=m.action10,t=a&&fm.teams[m.pair[a.side]],events=(m.events||[]).slice(0,4);
 return '<section class="livefeed060"><div class="livefeedhead060"><h3>Ao vivo</h3><span>'+m.min+'′</span></div>'+goalCard060(m)+'<div class="liveaction060"><small>'+esc(t?.name||'Em partida')+'</small><b>'+esc(a?.name||'Bola rolando')+'</b><span>'+esc(a?.kind||'Preparação')+(a?.receiver?' · '+esc(a.receiver):'')+'</span></div><div class="liveevents060">'+events.map(([n,x])=>'<div class="event '+(String(x).startsWith('GOL')?'goalevent060':'')+'"><b>'+n+'′</b><span>'+x+'</span></div>').join('')+'</div></section>';
}
const matchBroadcast060=footballLiveBoard;
footballLiveBoard=function(m){return '<div class="broadcast060"><div class="pitch060">'+matchBroadcast060(m)+'</div>'+liveFeed060(m)+'</div>'};
