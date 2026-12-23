/* 0.55.0-preview.1 – independent CS data & circuit; legacy careers stay compatible. */
const DATA055=__DATA055__;
const DB055=new Map(DATA055.map(d=>[d.name,d]));
const NEW055=DATA055.filter(d=>d.added&&d.agree);
const REG055={europe:'Europa',americas:'Américas',asia:'Ásia/Oceania'};
const oldOrgs055=organizations541,oldBuild055=esBuild,oldPref055=csPref15,oldOrg055=csOrg15;
const oldCirc055=CIRC28.map(x=>x.slice()),oldCut055=CUT48.slice();
const S055=[
 {name:'ESL Challenger League 53 · Copas regionais I',date:'07–27/02',kind:'regional',pool:40,weight:.35},
 {name:'ESL Challenger League 53 · Copas regionais II',date:'abril (previsão)',kind:'regional',pool:40,weight:.35},
 {name:'IEM Rio 2027',date:'03–09/05',kind:'elite',pool:1000,weight:1.2},
 {name:'FiReMAJOR Buenos Aires 2027',date:'31/05–20/06',kind:'major',pool:1250,weight:2},
 {name:'BLAST Open Season 3',date:'05–12/09',kind:'elite',pool:1250,weight:1.15},
 {name:'ESL Pro League 26',date:'25/09–03/10',kind:'elite',pool:1000,weight:1.25},
 {name:'Perfect World Shanghai Major 2027',date:'22/11–12/12',kind:'major',pool:1250,weight:2}
];
const is055=()=>es?.mode==='cs'&&es.circuit055===1;
const hash055=s=>{let h=2166136261;for(const c of String(s))h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0};
const sameRoster055=(arr,d)=>!!d&&arr.map(n=>String(n).toLowerCase()).sort().join('|')===d.roster.map(n=>n.toLowerCase()).sort().join('|');
function region055(t){return t?.region055||DB055.get(t?.name)?.region||'unknown'}
function info055(t){const d=DB055.get(t?.name);return t?.custom8?null:d}
function tier055(r){return r<=16?1:r<=45?2:3}
function makePlayer055(d,n,i,old){
 if(old)return {...old,name:n};
 let rt=d.ratings?.[n],sk=clamp(Math.round(88-17*Math.log10(Math.max(1,d.rank))+(Number.isFinite(rt)?(rt-1)*11:(hash055(n)%7)-3)),54,91);
 let role=['IGL','Entry','Rifler','Suporte','AWP'][i];
 return {name:n,role,skill:sk,potential:Math.min(96,sk+4+hash055(n+'pot')%7),form:76,energy:100,wage:wage33({skill:sk}),contract:12,played:0,wins:0,source055:'HLTV/Valve',roleEstimated055:true};
}
function orgsMeta055(){
 const base=oldOrgs055().map(x=>{let d=DB055.get(x.name),p=d?.agree?d.roster:x.players;return {...x,players:p,rank:d?.rank??x.rank,region:d?.region||'unknown',verified:!!d?.agree,extra:x.extra}});
 for(let d of NEW055)if(!base.some(x=>norm(x.name)===norm(d.name)))base.push({name:d.name,players:d.roster,rank:d.rank,region:d.region,verified:true,extra:d.roster.map((n,i)=>[n,['IGL','Entry','Rifler','Suporte','AWP'][i],70]),index:base.length});
 return base;
}
organizations541=orgsMeta055;
function syncCircuit055(){
 const c=is055()?S055.map(e=>[e.name,e.weight,e.pool]):oldCirc055;
 CIRC28.splice(0,CIRC28.length,...c.map(e=>e.slice()));
 CUT48.splice(0,CUT48.length,...(is055()?[16,16,12,32,12,12,32]:oldCut055));
}
function append055(r,refresh){
 let seen=new Set(r.rosters.map(t=>norm(t.name)));
 for(const d of NEW055){if(seen.has(norm(d.name)))continue;
  r.rosters.push({name:d.name,region055:d.region,players:d.roster.map((n,i)=>makePlayer055(d,n,i))});seen.add(norm(d.name));
 }
 for(const t of r.rosters){const d=DB055.get(t.name);if(!d||t.custom8)continue;
  t.region055=d.region;
  if(refresh && d.agree){const previous=new Map(t.players.map(p=>[p.name.toLowerCase(),p]));t.players=d.roster.map((n,i)=>makePlayer055(d,n,i,previous.get(n.toLowerCase())));const seenRoles=new Set();const spare=['IGL','Entry','Rifler','Suporte','AWP'].filter(role=>!t.players.some(p=>p.role===role));for(const p of t.players){if(seenRoles.has(p.role)&&spare.length){p.role=spare.shift();p.roleEstimated055=true}seenRoles.add(p.role)}}
  t.baseVerified055=!!d.agree&&sameRoster055(t.players.map(p=>p.name),d);
  if(refresh||!rank28().pts[t.name])rank28().pts[t.name]=[{s:0,ev:d.agree?'Referência VRS 07/12/2026':'Referência VRS anterior (elenco pendente)',pts:d.points}];
 }
 r.expanded055=1;
}
function sample055(t,map){
 const d=info055(t);
 // Statistical reference is the source team, not a fabricated current win rate.
 return d?.maps?.[map]||null;
}
function initialMap055(t,map){
 if(t?.custom8)return 48+hash055(t.name+'|'+map+'|'+(t.mapSeed055||0))%25;
 const a=sample055(t,map);
 if(!a)return 60+hash055(t?.name+'|'+map)%9-4;
 const n=a.reduce((x,y)=>x+y,0);
 return clamp(Math.round(40+50*((a[0]+a[1]/2+5)/(n+10))),45,85);
}
csPref15=function(t,m){if(!is055())return oldPref055(t,m);const i=CS_MAPS15.indexOf(m);if(t===esOwn()&&es.csOrg15?.map)return es.csOrg15.map[i];return es.ai51?.[t.name]?.map?.[i]??initialMap055(t,m)};
csOrg15=function(){const has=!!es.csOrg15;const o=oldOrg055();if(is055()&&!has)o.map=CS_MAPS15.map(m=>initialMap055(esOwn(),m));return o};
esBuild=function(mode,i){
 if(mode!=='cs')return oldBuild055.apply(this,arguments);
 const selected=orgsMeta055()[i];if(!selected)throw Error('Organização inválida');
 // Avoid index changes in the old build: original universe then append in original order.
 const r=esBuild33('cs',0),prev=es;es=r;
 try{addTeams55();r.circuit055=1;append055(r,true);r.team=r.rosters.findIndex(t=>t.name===selected.name);if(r.team<0)throw Error('Organização ausente');
  // Rank points are a seed for the simulated world; the official snapshots remain separate.
  r.baseDate26='2026-12-22 (VRS 07/12; HLTV 21/12)';
  r.csOrg15=undefined;csOrg15();r.cash=110;delete r.eco33;eco33();r.news=['Carreira iniciada · circuito 2027. Rankings e resultados posteriores são simulados.'];r.map055Init=1;
 }finally{es=prev;syncCircuit055()}
 return r;
};
// Creation keeps PNGs and rolls map potential separately from real-team statistics.
const oldFound055=foundEs8;
foundEs8=function(){
 const d=esDraft8;
 if(d?.mode==='cs'&&orgsMeta055().some(t=>norm(t.name)===norm(cleanName(d.club)))){document.getElementById('es-create-error8').textContent='Use um nome diferente das organizações reais.';return false}
 const old=es,oldName=d?.mode==='cs'?ES_CURRENT26.cs[d.replaces]?.[0]:null;
 const r=oldFound055.apply(this,arguments);
 if(es!==old&&is055()&&esOwn()?.custom8){
  const t=esOwn();t.region055=DB055.get(oldName)?.region||'europe';t.mapSeed055=rnd(1,2147483646);t.baseVerified055=false;
  csOrg15().map=CS_MAPS15.map(m=>initialMap055(t,m));const pts=rank28().pts;if(oldName&&oldName!==t.name)delete pts[oldName];pts[t.name]=[{s:0,ev:'Nova organização (simulação)',pts:80}];
  esSave();esDraw();
 }
 return r;
};
// Legacy saves are not silently expanded or switched to another calendar.
function expandLegacy055(){
 if(es?.mode!=='cs'||es.team<0||es.match||es.csSeries15||es.t28||es.event>=0||es.expanded055)return false;
 const oldNames=new Set(es.rosters.map(t=>t.name));addTeams55();append055(es,false);
 let points=rank28().pts;for(const t of es.rosters){const d=DB055.get(t.name);if(!oldNames.has(t.name)&&d)points[t.name]=[{s:0,ev:'Expansão VRS 07/12/2026',pts:d.points}]}
 esSave();esDraw();return true;
}
// Existing safe loader and verified identity only; missing assets never borrow a different team.
const badgeOld055=teamVisual,personOld055=person8,faceOld055=face;
function missing055(n,cls,kind){return '<span class="missing055 '+esc(cls)+'" title="'+esc(n)+' · '+esc(kind)+' indisponível">'+(kind==='Escudo'?'—':'S/F')+'</span>'}
function missingAsset055(img){const fallback=document.createElement('span');fallback.className='missing055 '+img.className;fallback.title=img.alt+' · imagem indisponível';fallback.textContent=img.dataset.missing055;img.replaceWith(fallback)}
function realImage055(url,n,cls,kind){
 if(!validRemote54(url))return missing055(n,cls,kind);
 return '<img class="'+esc(cls)+' asset055" src="'+esc(url)+'" alt="'+esc(n)+'" loading="lazy" referrerpolicy="no-referrer" data-missing055="'+(kind==='Escudo'?'—':'S/F')+'" onerror="missingAsset055(this)">';
}
teamVisual=function(n,cls='team-logo'){
 if(page==='es'&&es?.mode==='cs'){
  let t=es.rosters?.find(x=>x.name===n),d=DB055.get(n);
  if(t?.custom8)return badgeOld055(n,cls);
  if(d?.logo)return realImage055(d.logo,n,cls,'Escudo');
  if(d?.added)return missing055(n,cls,'Escudo');
 }
 return badgeOld055(n,cls);
};
function findPhoto055(n){for(const d of DATA055){if(d.photos?.[n])return d.photos[n]}return null}
person8=function(p,cls='person-photo'){
 if(!p||p.custom8||page!=='es'||es?.mode!=='cs')return personOld055(p,cls);
 let u=findPhoto055(p.name);if(u)return realImage055(u,p.name,cls,'Foto');
 if(p.source055==='HLTV/Valve'&&!csPhoto54(p.name))return missing055(p.name,cls,'Foto');
 return personOld055(p,cls);
};
face=function(n,cls='person-photo'){
 if(page==='es'&&es?.mode==='cs'){
  let u=findPhoto055(n);if(u)return realImage055(u,n,cls,'Foto');
 }
 return faceOld055(n,cls)
};
const oldRosterPhoto055=esPortrait541;
esPortrait541=function(p){if(p?.photo8)return oldRosterPhoto055(p);const u=findPhoto055(p?.name);return u?realImage055(u,p.name,'fm-photo','Foto'):oldRosterPhoto055(p)};
let filterRegion055='all',filterQuery055='';
function filter055(){let q=norm(filterQuery055);for(const e of document.querySelectorAll('[data-org055]')){const x=orgsMeta055()[+e.dataset.org055];e.hidden=!( (filterRegion055==='all'||x.region===filterRegion055)&&(filter541==='all'||tier055(x.rank)===+filter541)&&(!q||norm(x.name+' '+x.players.join(' ')).includes(q)) );}}
function pickFilter055(region){filterRegion055=region;esDraw()}
pick39=function(){
 const all=orgsMeta055(),q=norm(filterQuery055);
 return '<div class="pk39"><div class="pkh39"><div><small>CS2 Manager · base de dezembro de 2026</small><h1>Escolha sua organização</h1><p>'+all.length+' organizações · elencos cruzados com Valve e HLTV; divergências sinalizadas.</p></div><div class="row35">'+btn35('Fundar organização','createEs8()','primary')+btn35('Voltar',"go(\'managers\')")+'</div></div><div class="filter541">'+[['all','Todas'],['1','Tier 1'],['2','Tier 2'],['3','Tier 3']].map(([v,l])=>'<button class="'+(filter541===v?'primary':'')+'" onclick="filterOrg541(\''+v+'\')">'+l+'</button>').join('')+'</div><div class="filter541">'+[['all','Todas as regiões'],...Object.entries(REG055),['unknown','Sem região verificada']].map(([v,l])=>'<button class="'+(filterRegion055===v?'primary':'')+'" onclick="pickFilter055(\''+v+'\')">'+l+'</button>').join('')+'<input aria-label="Buscar organização ou jogador" placeholder="Buscar equipe ou nick" value="'+esc(filterQuery055)+'" oninput="filterQuery055=this.value;filter055()"></div><div class="pkg39 org541 org055">'+all.slice().sort((a,b)=>a.rank-b.rank).map(x=>{
 const show=(filter541==='all'||tier055(x.rank)===+filter541)&&(filterRegion055==='all'||x.region===filterRegion055)&&(!q||norm(x.name+' '+x.players.join(' ')).includes(q));
 return '<button type="button" data-org055="'+x.index+'" '+(show?'':'hidden')+' onclick="esChoose('+x.index+')"><span class="badge541">'+teamVisual(x.name,'pkl39')+'</span><span class="pkn39"><b>'+esc(x.name)+'</b><small>'+x.players.map(esc).join(' · ')+'</small><small>'+esc(REG055[x.region]||'Região pendente')+' · Tier '+tier055(x.rank)+' · '+(DB055.has(x.name)?'VRS #'+x.rank:'Ranking não verificado')+'</small><small class="'+(x.verified?'ok055':'pending055')+'">'+(x.verified?'Elenco confirmado':'Base anterior · revisão pendente')+'</small></span></button>'
 }).join('')+'</div></div>';
};
// Competition selection. The regional cup is a combined simulated 16-team circuit,
// not a claim that ESL runs one global cup. Regional quotas and qualification brackets are game rules.
function eventPlan055(k){
 const e=S055[k],R=table28().map(x=>x.i);if(!e)return {direct:[],groups:[]};
 if(e.kind==='major'){
  const direct=[];
  for(const [reg,num] of [['europe',20],['americas',8],['asia',4]])direct.push(...R.filter(i=>region055(es.rosters[i])===reg).slice(0,num));
  // Do not mislabel an unknown region. Fill any undersubscribed quota by overall simulated rank.
  for(const i of R)if(direct.length<32&&!direct.includes(i))direct.push(i);
  return {direct:R.filter(i=>direct.includes(i)),groups:[]};
 }
 if(e.kind==='regional'){
  const eligible=R.slice(12),direct=[],groups=[];
  for(const [reg,num] of [['europe',7],['americas',3],['asia',2]]){
   let ids=eligible.filter(i=>region055(es.rosters[i])===reg);
   direct.push(...ids.slice(0,num));
  }
  for(const i of eligible)if(direct.length<12&&!direct.includes(i))direct.push(i);
  let candidates=eligible.filter(i=>!direct.includes(i));
  // Four qualifying slots; interregional final field adapted to the game.
  for(let j=0;j<4;j++)groups.push([]);
  for(let j=0;j<candidates.length;j++)groups[j%4].push(candidates[j]);
  return {direct,groups};
 }
 let direct=R.slice(0,12),groups=[[],[],[],[]];R.slice(12).forEach((i,j)=>groups[j%4].push(i));return {direct,groups};
}
function eventRecord055(k){return es.qual055?.[es.season+':'+k]}
function resolveField055(k){
 const key=es.season+':'+k;es.qual055??={};if(es.qual055[key])return es.qual055[key];
 const p=eventPlan055(k),log=[],win=[];
 for(const group of p.groups){
  let g=group.slice();
  while(g.length>1){
   let nx=[];while(g.length){const a=g.shift();if(!g.length){nx.push(a);break}const b=g.pop(),r=series28(a,b);nx.push(r.win);log.push({a,b,win:r.win,score:r.score})}g=nx;
  }
  if(g.length)win.push(g[0]);
 }
 const result={field:[...p.direct,...win],log,direct:p.direct.slice()};es.qual055[key]=result;
 return result;
}
const legacyInv055=inv48,legacyQual055=qual48,legacyOpp055=qualOpp48,legacyEvent055=newEvent28,legacyMiss055=miss48,legacyPrize055=prize28;
function eligibility055(k){
 const rec=eventRecord055(k);if(rec)return rec.field.includes(es.team)?'Classificado':'Fora do evento';
 const p=eventPlan055(k);return p.direct.includes(es.team)?'Convite pelo ranking':p.groups.some(g=>g.includes(es.team))?'Classificatória MD3':'Sem vaga pelo ranking';
}
inv48=function(k){if(!is055())return legacyInv055(k);let r=eventRecord055(k);return r?r.field.includes(es.team):eventPlan055(k).direct.includes(es.team)};
qualOpp48=function(k){if(!is055())return legacyOpp055(k);let g=eventPlan055(k).groups.find(g=>g.includes(es.team));return g?.find(i=>i!==es.team)??table28().find(x=>x.i!==es.team)?.i};
prize28=function(place){if(place>=17&&place<=32)return [17,32,place<=24?20:10,0];return legacyPrize055(place)};
function makeEvent055(k,field,user=es.team){
 const ranked=table28().map(x=>x.i).filter(i=>field.includes(i));
 if(S055[k].kind!=='major')return mkT55(k,ranked,S055[k].name);
 if(ranked.length!==32)throw Error('Major precisa de 32 organizações');
 const s1=ranked.slice(16,32),s2=ranked.slice(8,16),s3=ranked.slice(0,8),elim={};
 const pos=ranked.indexOf(user),entry=pos<0?1:pos<8?3:pos<16?2:1;let adv=[];
 if(entry>1){let r=swissOnly55(s1,k);r.out.forEach(([id,w])=>elim[id]=25+(2-w)*3);adv=r.adv}
 if(entry>2){let r=swissOnly55([...s2,...adv],k);r.out.forEach(([id,w])=>elim[id]=17+(2-w)*3);adv=r.adv}
 let ids=entry===1?s1:entry===2?[...s2,...adv]:[...s3,...adv];
 let T=mkT55(k,ids,S055[k].name);T.mj={st:entry,s2,s3,elim,all:ranked};return T;
}
newEvent28=function(k){if(!is055())return legacyEvent055(k);let f=resolveField055(k).field;if(!f.includes(es.team))throw Error('Equipe não classificada');return makeEvent055(k,f)};
miss48=function(k){
 if(!is055())return legacyMiss055(k);
 const c=circ28(),s=es.season,name=S055[k].name,field=resolveField055(k).field;
 if(field.includes(es.team))throw Error('Não é possível pular um torneio já classificado');
 let T=makeEvent055(k,field,-1);if(advance28(T)!=='done')throw Error('Simulação do evento incompleta');
 let r=rank28(),wgt=CIRC28[k][1];for(const id of T.ids){const row=prize28(T.place[id]);if(row)(r.pts[es.rosters[id].name]??=[]).push({s,ev:name,pts:Math.round(row[2]*wgt)})}
 const champ=es.rosters[Object.keys(T.place).find(id=>T.place[id]===1)]?.name;
 c.history.unshift({season:s,ev:name,place:'Q',champion:champ,money:0,pts:0});c.history=c.history.slice(0,40);
 es.last28=T;c.next++;let w=w47();w.prep=1;w.n=1;w.boot=false;w.sum=null;
 rivalWindow51({season:s,event:k,places:T.place});if(c.next>=CIRC28.length)season48();
 esNews(name+' · equipe não classificada. Campeão: '+champ+'.');
 if(c.next===COPA_AT54)trigger54();if(c.next===2&&!es.nt54&&!es.c54pend)offer54();
};
qual48=function(){
 if(!is055())return legacyQual055();
 const k=circ28().next;if(es.match||es.t28||es.csSeries15||es.event>=0||w47().prep>0||pend47()||inv48(k))return;
 const result=resolveField055(k),matches=result.log.filter(x=>x.a===es.team||x.b===es.team),won=result.field.includes(es.team);
 if(matches.length){esPlayers().forEach(p=>{p.energy=clamp(p.energy-5*matches.length,25,100);p.form=clamp(p.form+(won?4:-4),40,100)});for(const m of matches)esNews('Classificatória · '+es.rosters[m.a].name+' '+m.score.join('–')+' '+es.rosters[m.b].name);}
 if(!won)miss48(k);else esNews('Vaga conquistada em '+CIRC28[k][0]+'.');
 esSave();esDraw();
};
const oldWeek055=V35.Semana,oldCal055=V35['Calendário'],oldHero055=hero57,oldCi055=circ48;
circ48=function(){if(!is055())return oldCi055();let c=circ28();return '<div class="ci48">'+S055.map((e,k)=>{let h=c.history.find(x=>x.season===es.season&&x.ev===e.name);return '<span class="'+(k===c.next?'now':k<c.next?'done':'')+'"><b>'+esc(e.name)+'</b><em>'+(h?(h.place==='Q'?'Fora':h.place+'º'):k===c.next?eligibility055(k):'A definir')+'</em></span>'}).join('')+'</div>'};
hero57=function(){let h=oldHero055();if(!is055()||es.t28||es.match||es.csSeries15)return h;const k=circ28().next,e=S055[k];return h.replace('convite garantido',eligibility055(k)).replace('precisa do qualificatório',eligibility055(k)).replace('16 equipes',e?.kind==='major'?'32 equipes em três Stages':'16 equipes').replace('Jogar o qualificatório','Ver classificação')};
V35.Semana=function(){let h=oldWeek055();if(!is055())return h;const k=circ28().next,e=S055[k];h=h.replace('A Copa acontece depois do IEM Rio.','A Copa acontece no meio da temporada.');if(!es.t28&&!es.match&&w47().prep<=0&&!inv48(k)){
 const p=eventPlan055(k),can=p.groups.some(g=>g.includes(es.team));
 const q='<div class="qu48"><small>'+esc(eligibility055(k))+'</small><b>'+esc(e.name)+'</b><span>'+(can?'Vença todas as séries MD3 da sua chave por uma das quatro vagas.':'Sem vaga pelas regras de acesso deste evento. O campeonato será simulado entre as equipes classificadas.')+'</span><button class="primary" onclick="qual48()">'+(can?'Disputar classificatória':'Avançar evento')+'</button></div>';
 h=h.replace(/<div class="qu48">[\s\S]*?<\/div>/,q);
 }return h};
V35['Calendário']=function(){
 let h=oldCal055();if(!is055())return h;
 const c=circ28();return '<section class="c35 circuit055"><div class="ch35"><h3>Circuito '+(2026+es.season)+'</h3></div><p class="mut35">'+(es.season===1?'Agenda anunciada de 2027; datas provisórias e formatos adaptados.':'Temporada simulada; datas não oficiais.')+' O ranking do jogo determina vagas. Majors: 32 equipes; cotas regionais e copas combinadas adaptadas. Valores dos Majors e copas são estimativas de jogo.</p><div class="events055">'+S055.map((e,k)=>'<article><small>'+esc(es.season===1?e.date:'Etapa '+(k+1))+'</small><b>'+esc(e.name.replace(/ 2027/g,es.season===1?' 2027':''))+'</b><span>'+(e.kind==='major'?'Major · ranking regional':e.kind==='regional'?'Regional · fora do top 12':'Elite · 12 convites + 4 vagas')+'</span><em>'+(k===c.next?esc(eligibility055(k)):k<c.next?'Encerrado':'A definir')+'</em></article>').join('')+'</div></section>'+h.replace(/Qº lugar/g,'Não classificado');
};
function mapPanel055(){
 const t=esOwn(),o=csOrg15(),d=info055(t);
 return '<section class="c35 mapstats055"><div class="ch35"><h3>Desempenho por mapa</h3></div><p class="mut35">Domínio é uma habilidade do jogo (0–99), não a porcentagem de vitórias. '+(d?.profile?'Histórico HLTV, últimos três meses, consultado em 22/12/2026.':'Sem histórico verificado; domínio inicial simulado.')+'</p><div class="stats055">'+CS_MAPS15.map((m,i)=>{const a=sample055(t,m),n=a?.reduce((x,y)=>x+y,0);return '<div><b>'+esc(m)+'</b><strong>'+o.map[i]+' <small>/ 99</small></strong><span>'+(n?Math.round(100*a[0]/n)+'% vitórias · '+n+' mapas ('+a.join('/')+' V/E/D)'+(n<5?' · amostra pequena':''):'Sem amostra verificada')+'</span></div>'}).join('')+'</div>'+(d?.profile?'<p><a href="'+esc(d.profile)+'" target="_blank" rel="noopener noreferrer">Fonte dos mapas e elenco: HLTV</a></p>':'')+'</section>';
}
const oldDraw055=esDraw;
esDraw=function(){
 syncCircuit055();const r=oldDraw055.apply(this,arguments);
 if(page!=='es'||es?.mode!=='cs'||es.team<0||es.match||typeof document==='undefined')return r;
 if(is055()&&!es.t28){const iv=view.querySelector('.iv48');if(iv)iv.textContent=eligibility055(circ28().next)}
 if(is055()&&['Central','Semana','Mapas','Treino','Treinos'].includes(esTab)){
  const host=view.querySelector('.b35m')||view;if(!host.querySelector('.mapstats055')){const elem=document.createElement('div');elem.innerHTML=mapPanel055();host.append(elem)}
 }
 if(!is055()&&!es.expanded055&&!es.t28&&!es.csSeries15&&es.event<0&&esTab==='Calendário'){
  const host=view.querySelector('.b35m')||view;if(!host.querySelector('.expand055')){const el=document.createElement('div');el.className='expand055 c35';el.innerHTML='<b>Expansão de organizações</b><p>Adicionar as 20 equipes verificadas ao save, sem substituir jogadores existentes ou alterar o calendário.</p><button onclick="expandLegacy055()">Adicionar equipes</button>';host.append(el)}
 }
 return r;
};
