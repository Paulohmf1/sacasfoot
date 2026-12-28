/* CS Manager: equipe fundada entra como mais uma no mundo, no fim do ranking, com torneios do país de origem.
   Elencos: ranking regional da Valve de 07/12/2026. Torneios nacionais: edições de 2026 (Liquipedia, Gamers Club, tips.gg). */
(function(){
if(!window.t238)return;
const NOVAS=/*CENAS*/[];
const on=()=>is055()&&es.team>=0,R=Math.round,M=usd33,E=esc;
/* países: [nome, cena, continente do ranking] */
const PAIS={BR:['Brasil','sa'],AR:['Argentina','sa'],CL:['Chile','sa'],UY:['Uruguai','sa'],US:['Estados Unidos','na'],CA:['Canadá','na'],PT:['Portugal','ib'],ES:['Espanha','ib'],DE:['Alemanha','eu'],FR:['França','eu'],GB:['Reino Unido','eu'],TR:['Turquia','eu'],RO:['Romênia','eu'],CZ:['Tchéquia','eu'],PL:['Polônia','pl'],SE:['Suécia','no'],DK:['Dinamarca','no'],FI:['Finlândia','no'],NO:['Noruega','no'],RU:['Rússia','ru'],UA:['Ucrânia','ru'],KZ:['Cazaquistão','ru'],CN:['China','as'],MN:['Mongólia','as'],AU:['Austrália','oc']};
const CONT={sa:'americas',na:'americas',as:'asia',oc:'asia'},cont=c=>CONT[c]||'europe',VIZ={sa:['na'],na:['sa'],ib:['eu','pl'],pl:['eu','no'],no:['eu','pl'],eu:['pl','ib'],ru:['eu'],as:['oc'],oc:['as']};
const BASE={sa:'FURIA|Legacy|MIBR|Imperial|DENDELE|paiN|BESTIA|Galorys|BARCA|9z|Fluxo|KOI',na:'Liquid|M80|NRG|LAG',ib:'SAW|RBLS',no:'Astralis|HEROIC|Metizport|BBL|STATE|JiJieHao|Ninjas in Pyjamas',pl:'Betclic',ru:'Spirit|BETBOOM|1win|PARIVISION|Nemiga|Natus Vincere|B8|PRIVATE|K27|Nemesis|Nuclear TigeRES|WBT|WBT Academy|LUNTIKI|Omega|Hype Tech|33',oc:'FlyQuest'},CB={};for(const c in BASE)BASE[c].split('|').forEach(n=>CB[n]=c);for(const x of NOVAS)CB[x[3]]=x[0];
const cenaDe=t=>CB[t.name]||({americas:'sa',asia:'as'}[region055(t)]||'eu');
/* 0: mesma cena; 1: vizinha; 2: mesmo continente; 3: resto */
window.cena239=(i,c)=>{const t=es.rosters[i],x=cenaDe(t);return x===c?0:VIZ[c]?.includes(x)?1:cont(x)===cont(c)?2:3};
/* torneios nacionais de cada janela: [nome, mês, prêmio em US$ mil, 1 = os melhores da cena] */
const EPL=n=>['European Pro League · Etapa '+n,'',20,0],T21=n=>['United21 · Etapa '+n,'',10,0];
const NAC={
 sa:[['Gamers Club Liga Série A · Fevereiro','fevereiro',2,0],['Odyssey Cup','abril',31,1],['Gamers Club Liga Série A · Maio','maio',2,0],['Aorus League','junho',9,0],['Circuit X Curitiba · Etapa 1','setembro',20,1],['Circuit X Curitiba · Etapa 2','outubro',15,0],['Gamers Club Masters','novembro',30,1]],
 na:[1,2,3,4,5,6,7].map(n=>['Eagle Masters Series · Etapa '+n,'',10,n===4||n===7?1:0]),
 ib:[1,2,3,4,5,6,7].map(n=>['Roman Imperium Cup · Etapa '+n,'',[14,14,12,12,14,14,15][n-1],n%2?0:1]),
 no:[EPL(1),EPL(2),EPL(3),['Dust2.dk Ligaen','junho',15,1],EPL(4),EPL(5),['Svenska Cupen','dezembro',28,1]],
 pl:[['arrmy.gg Rising League · Etapa 1','',2,0],EPL(1),['arrmy.gg Rising League · Etapa 2','',2,0],EPL(2),['arrmy.gg Rising League · Etapa 3','',2,0],EPL(3),EPL(4)],
 ru:[T21(1),T21(2),EPL(1),T21(3),T21(4),EPL(2),T21(5)],
 eu:[EPL(1),EPL(2),EPL(3),EPL(4),EPL(5),EPL(6),EPL(7)],
 as:[1,2,3,4,5,6,7].map(n=>['Copa da Ásia ECL · Etapa '+n,'',20,n%3?0:1]),oc:[1,2,3,4,5,6,7].map(n=>['Copa da Oceania ECL · Etapa '+n,'',20,n%3?0:1])};
const DACH=n=>['DACH CS Masters · Etapa '+n,'',6,0],UKIC=n=>['UKIC Masters · Etapa '+n,'',3,0];
const PROPRIO={DE:[DACH(1),EPL(1),DACH(2),EPL(2),DACH(3),EPL(3),DACH(4)],GB:[UKIC(1),EPL(1),UKIC(2),EPL(2),UKIC(3),EPL(3),UKIC(4)]};
const MES=['fevereiro','abril','maio','junho','setembro','outubro','dezembro'],cache={};
const casa=()=>es.home239?es.home239.c:cenaDe(esOwn()),base=()=>es.base239?.r||casa(),naEuropa=()=>es.base239?.r==='eu';window.base239=base;
window.nac239=k=>{const c=base(),p=es.home239?.p,id=c+(c==='eu'?p:'')+k;return cache[id]??=(L=>({name:L[0],date:L[1]||MES[k],kind:'nacional',pool:L[2],weight:.3,tier:'C',top:!!L[3],cena:c}))((c===casa()&&PROPRIO[p]||NAC[c])[k])};
const NOMES=new Set([...Object.values(NAC),...Object.values(PROPRIO)].flat().map(x=>x[0]));window.pesoNac239=ev=>NOMES.has(ev)?.3:undefined;
/* equipe nova sobe (ou cai) mais rápido no ranking, enquanto ainda tem pouco histórico */
window.gan239=(n,r)=>es.home239&&n===esOwn().name&&r<1300?2.4:1;

/* ---------- fundação ---------- */
const dv0=esDraftView8;esDraftView8=function(){const r=dv0.apply(this,arguments),d=esDraft8;if(d?.mode!=='cs')return r;d.pais??='BR';
 const sel=[...view.querySelectorAll('label')].find(l=>/^Vaga no circuito/.test(l.textContent));if(sel)sel.outerHTML='<label>País de origem<select onchange="esDraft8.pais=this.value;esDraftView8()">'+Object.entries(PAIS).map(([k,x])=>'<option value="'+k+'" '+(k===d.pais?'selected':'')+'>'+x[0]+'</option>').join('')+'</select></label>';
 const h=view.querySelector('.hint'),c=PAIS[d.pais][1],L=[...new Set((PROPRIO[d.pais]||NAC[c]).map(x=>x[0].replace(/ · .*/,'')))];if(h)h.innerHTML='Sua equipe entra no mundo como uma nova, em último no ranking, com pouco dinheiro e jogadores jovens. Ninguém sai para dar lugar. O caminho começa em '+E(L.slice(0,4).join(', ').replace(/, ([^,]*)$/,' e $1'))+'.';
 return r};
const joga=(n,i,sk,pot,x)=>({name:n,role:['IGL','Entry','Rifler','Suporte','AWP'][i],skill:sk,potential:pot,form:76,energy:100,wage:wage33({skill:sk}),contract:12,played:0,wins:0,...x});
const fd0=foundEs8;foundEs8=function(){const d=esDraft8;if(d?.mode!=='cs')return fd0.apply(this,arguments);if(uploadPending8)return false;
 const n=cleanName(d.club),c=cleanName(d.coach),nk=d.players.map(p=>cleanName(p.name)),N=x=>norm(x),reais=new Set([...orgsMeta055().map(t=>N(t.name)),...NOVAS.map(x=>N(x[3]))]);
 const erro=!n||!c||nk.some(x=>!x)?'Preencha a organização, o técnico e todos os nicks.':new Set(nk.map(N)).size!==5?'Os nicks precisam ser diferentes.':reais.has(N(n))?'Use um nome diferente das organizações reais.':'';if(erro){document.getElementById('es-create-error8').textContent=erro;return false}
 const pais=d.pais||'BR',cena=PAIS[pais][1],foto=x=>isPhoto8(x)?x:'';es=esBuild('cs',0);
 const tem=new Set(es.rosters.map(t=>N(t.name))),pts=rank28().pts,add=x=>{if(tem.has(N(x[3])))return;tem.add(N(x[3]));const b=43+(x[2]-360)/62;es.rosters.push({name:x[3],region055:cont(x[0]),players:x[4].map((q,i)=>{const sk=clamp(R(b+(hash055(q)%7)-3),40,60);return {...joga(q,i,sk,Math.min(90,sk+6+hash055(q+'p')%14)),roleEstimated055:true}})});pts[x[3]]=[{s:0,ev:'Ranking da Valve 07/12/2026',pts:x[2]}]};
 NOVAS.filter(x=>x[0]===cena).forEach(add);let falta=20-NOVAS.filter(x=>x[0]===cena).length;for(const v of VIZ[cena]){if(falta<=0)break;const L=NOVAS.filter(x=>x[0]===v).slice(-falta);L.forEach(add);falta-=L.length}
 const ultimo=Math.min(...Object.values(pts).map(l=>l[0].pts).filter(x=>x>200)),t={name:n,coach:c,custom8:true,region055:cont(cena),mapSeed055:rnd(1,2147483646),baseVerified055:false,crest8:foto(d.crest8),coachPhoto8:foto(d.coachPhoto8),players:nk.map((q,i)=>{const sk=rnd(45,51);return joga(q,i,sk,rnd(74,92),{custom8:true,photo8:foto(d.players[i].photo8)})})};
 es.rosters.push(t);es.team=es.rosters.length-1;pts[n]=[{s:0,ev:'Nova organização',pts:Math.max(250,ultimo-15)}];
 es.custom8=true;es.home239={p:pais,c:cena};es.synergy=61;for(const k of ['csOrg15','vr236','ob190','g48','tr238','w47','sponsorSet'])delete es[k];es.sponsor=-1;csOrg15().map=CS_MAPS15.map(m=>50+hash055(n+m+t.mapSeed055)%18);es.cash=40;es.ledger=[];
 es.news=['Organização fundada: '+PAIS[pais][0]+'. O caminho começa no circuito nacional.'];page='es';esTab='Central';syncCircuit055();if(!esSave())alert('O navegador não conseguiu gravar o save completo.');esDraw();try{csScene52(null,'lineup')}catch(e){}return true};

/* ---------- depois de cada torneio: os jovens da equipe fundada evoluem jogando ---------- */
function cresce(f){for(const p of esPlayers()){const alvo=p.potential??p.skill;if(p.skill>=alvo)continue;p.g239=(p.g239||0)+(alvo-p.skill)*f;const n=Math.floor(p.g239);if(n>0){p.g239-=n;p.skill=Math.min(alvo,p.skill+n)}}}
window.depois239=(o,h)=>{if(es.home239)cresce(+h.place<=4?.055:.035);const x=es.home239;if(x){const r=t238.rankOf(es.team),M0=[[85,'Vocês chegaram ao circuito de acesso'],[56,'Vocês já podem disputar as classificatórias dos grandes'],[24,'Vocês têm vaga direta nos grandes'],[16,'Vocês são uma equipe de tier S']];for(const [q,txt] of M0)if(r<=q&&!(x.m||=[]).includes(q)){x.m.push(q);msg47('info',txt,esc(esOwn().name)+' está em '+r+'º no ranking mundial.'+(q===16&&casa()!=='eu'&&cont(casa())!=='europe'?' Muitas equipes deste nível montam base na Europa. Veja em Organização.':''),[]);cs236.put({k:'equipe',h:txt,d:esOwn().name+' está em '+r+'º no ranking mundial.',a:{A:esOwn().name}})}}};

/* bônus da diretoria do tamanho da equipe */
window.bon239=x=>{if(!es.home239)return x;const r=t238.rankOf(es.team);return Math.max(5,R(x*(r<=24?1:r<=56?.4:.12)/5)*5)};

/* ---------- vontade do jogador: craque não entra em projeto pequeno ---------- */
const in0=intr46;intr46=function(p,t){const r=in0.apply(this,arguments);if(on()){const d=(p.skill||0)-avg(esPlayers().map(x=>x.skill)),rk=t238.rankOf(es.team);if(rk>45&&d>7){r.i=clamp(r.i-R((d-7)*5),2,95);r.why.unshift(['−','Acha o projeto pequeno para o nível dele'])}
 if(naEuropa()){r.i=clamp(r.i+7,2,95);r.why.push(['+','A equipe mora na Europa'])}}return r};

/* mercado de quem está embaixo: primeiro quem cabe no caixa e toparia o projeto */
const mk0=mk35list;mk35list=function(){const L=mk0.apply(this,arguments);if(!on()||t238.rankOf(es.team)<=45)return L;const m=avg(esPlayers().map(x=>x.skill))+9,cabe=x=>x.p.skill<=m&&x.cost<=es.cash?0:1;return L.map((x,i)=>[x,i]).sort((a,b)=>cabe(a[0])-cabe(b[0])||a[1]-b[1]).map(x=>x[0])};

/* ---------- viagens e base ---------- */
const LOC=[['IEM Kraków','eu'],['PGL Cluj','eu'],['IEM USA','na'],['PGL Ulan','as'],['IEM Rio','sa'],['BLAST Open Ulan','as'],['FiReMAJOR','sa'],['BLAST Open Season','na'],['PGL de Setembro','eu'],['ESL Pro League','eu'],['PGL Singapura','as'],['Perfect World','as']];
const zona=c=>cont(c)==='europe'?'eu':c==='oc'?'as':c,DIST={'eu>na':2,'eu>sa':2,'as>eu':2,'na>sa':2,'as>sa':3,'as>na':3},dist=(a,b)=>a===b?0:DIST[[a,b].sort().join('>')]||2;
function viagem(o){if(!o||!/elite|major/.test(o.kind))return null;const l=LOC.find(x=>o.name.startsWith(x[0]))?.[1];if(!l)return null;const d=dist(zona(base()),l);return {d,c:[4,8,14,20][d],e:[0,3,6,9][d]}}
window.viaTxt239=o=>{const v=viagem(o);return v?'<p class="via239">Viagem: '+M(v.c)+(v.e?', energia −'+v.e:', sem cansaço')+'</p>':/nacional|regional/.test(o.kind)?'<p class="via239">Sem custo de viagem</p>':''};
const en0=enter28;enter28=function(){const antes=es.t28,r=en0.apply(this,arguments);if(on()&&!antes&&es.t28){const v=viagem(S055[es.t28.ev]);if(v){esCost(-v.c,'Viagem: '+sh238(S055[es.t28.ev].name));if(v.e)esPlayers().forEach(p=>p.energy=clamp(p.energy-v.e,25,100));esSave();esDraw()}}return r};
const MUDA=120,ALUGUEL=6,VOLTA=30,pode=()=>t238.rankOf(es.team)<=45,livre=()=>!es.match&&!es.csSeries15&&!es.t28;
const co0=esCost;esCost=function(x,d){const r=co0.apply(this,arguments);if(on()&&naEuropa()&&/^Salários/.test(String(d)))co0(-ALUGUEL,'Casa da equipe na Europa');return r};
window.mudar239=function(v){if(!on()||!livre()||cont(casa())==='europe')return;if(v==='eu'){if(naEuropa()||!pode()||es.cash<MUDA)return;if(!confirm('Mudar a base para a Europa por '+M(MUDA)+'? Depois são '+M(ALUGUEL)+' por semana'+(es.home239?', e vocês deixam de jogar os torneios do país de origem':'')+'.'))return;esCost(-MUDA,'Mudança para a Europa');es.base239={r:'eu',s:es.season};es.synergy=clamp(es.synergy-8,30,100);esPlayers().forEach(p=>p.form=clamp(p.form-3,40,100));esNews('A equipe agora mora na Europa.');cs236.put({k:'equipe',h:esOwn().name+' muda a base para a Europa',d:'A equipe fica mais perto dos principais rivais de treino.',a:{A:esOwn().name}})}
 else{if(!naEuropa()||es.cash<VOLTA)return;if(!confirm('Voltar para casa por '+M(VOLTA)+'?'))return;esCost(-VOLTA,'Volta para casa');delete es.base239;esNews('A equipe voltou para o país de origem.')}
 const k=circ28().next;if(!eventRecord055(k)&&es.esc238)delete es.esc238[es.season+':'+k];syncCircuit055();esSave();esDraw()};
const av0=advance47;advance47=function(){const w=es.w47?.wk,r=av0.apply(this,arguments);if(on()&&naEuropa()&&es.w47?.wk!==w){es.synergy=clamp(es.synergy+1,30,100);esPlayers().forEach(p=>p.form=clamp(p.form+1,40,100));cresce(.008);esSave();esDraw()}return r};
const or0=V35['Organização'];V35['Organização']=function(){const h=or0.apply(this,arguments);if(!on()||cont(casa())==='europe')return h;const eu=naEuropa(),rk=t238.rankOf(es.team),pn=es.home239?PAIS[es.home239.p][0]:({sa:'América do Sul',na:'América do Norte',as:'Ásia',oc:'Oceania'})[casa()];
 const L=eu?['Treinos com rivais mais fortes: sincronia e forma +1 por semana, e os jovens evoluem mais','Jogadores de fora aceitam melhor o convite','Aluguel e estrutura: '+M(ALUGUEL)+' por semana']:['Treinos com rivais mais fortes: sincronia e forma +1 por semana, e os jovens evoluem mais','Jogadores de fora aceitam melhor o convite','Viagens mais curtas para os torneios europeus e asiáticos; mais longas para os do seu continente','Custa '+M(MUDA)+' e depois '+M(ALUGUEL)+' por semana. A sincronia cai 8 na mudança'].concat(es.home239?['Vocês trocam os torneios nacionais pelos da Europa']:[]);
 const bt=eu?btn35('Voltar para casa por '+M(VOLTA),"mudar239('casa')",'',!livre()||es.cash<VOLTA):btn35(!pode()?'Disponível a partir do 45º lugar':'Mudar para a Europa por '+M(MUDA),"mudar239('eu')",pode()&&es.cash>=MUDA&&livre()?'primary':'',!pode()||es.cash<MUDA||!livre());
 const i=h.indexOf('<i class="mapstats055"');return h.slice(0,i)+'<section class="bx2 ba239"><div class="bh2"><h2>Base da equipe</h2><span class="mt2">Hoje: <b>'+(eu?'Europa':pn)+'</b></span></div><ul>'+L.map(x=>'<li>'+x+'</li>').join('')+'</ul>'+bt+(!eu&&pode()&&es.cash<MUDA?'<small class="wr2">Falta caixa</small>':'')+(livre()?'':'<small class="mt2">Só fora de torneio.</small>')+'</section>'+h.slice(i)};
/* equipe sem logo: escudo com a cor dela e uma mira, nunca iniciais */
const MIRA='<g fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"><circle cx="50" cy="46" r="15"/><path d="M50 24v12M50 56v12M28 46h12M60 46h12"/></g>',cs=()=>page==='es'&&es?.mode==='cs',semLetra=h=>h.replace(/<text[\s\S]*?<\/text>/g,MIRA);
if(window.emblem096){const e0=emblem096;window.emblem096=function(){const h=e0.apply(this,arguments);return cs()?semLetra(h):h};
 const c0=clubBadge8;clubBadge8=function(t,cls='realcrest'){return cs()&&t?.custom8&&!t.crest8?emblem096(t.name,cls):c0.apply(this,arguments)};
 const t0=teamVisual;teamVisual=function(n,cls='team-logo'){return cs()&&es.rosters?.some(t=>t.name===n&&t.custom8&&!t.crest8)?emblem096(n,cls):t0.apply(this,arguments)}}
window.cs239={PAIS,NAC,cenaDe,casa,base,viagem,cresce,NOVAS};
})();
