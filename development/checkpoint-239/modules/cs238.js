/* CS Manager: escolha de torneio. Cada janela do calendário tem de um a dois torneios grandes e um circuito de acesso.
   Datas, nomes e prêmios de 2027: calendário publicado (esports.gg e HLTV, consultados em 28/12/2026). */
(function(){
if(typeof S055==='undefined'||typeof regionalGroups067!=='function')return;
const el=(name,date,pool,weight)=>({name,date,kind:'elite',pool,weight,tier:'S'}),cct=(n,date)=>({name:'CCT · Etapa '+n,date,kind:'regional',pool:40,weight:.4,tier:'B'}),old=S055.map(x=>({...x,tier:x.kind==='regional'?'B':'S'}));
const OPT=[[el('IEM Kraków 2027','27/01–07/02',1250,1.2),el('PGL Cluj-Napoca 2027','13–21/02',1000,1.1),old[0]],
 [el('IEM USA 2027','05–11/04',1000,1.15),el('PGL Ulan Bator 2027','16–25/04',1000,1.1),old[1]],
 [old[2],el('BLAST Open Ulan Bator','10–23/05',1250,1.15),cct(1,'maio')],
 [old[3],cct(2,'junho')],
 [old[4],el('PGL de Setembro 2027','02–12/09',1000,1.1),cct(3,'setembro')],
 [old[5],el('PGL Singapura 2027','09–17/10',1000,1.1),cct(4,'outubro')],
 [old[6],cct(5,'dezembro')]];
const O=k=>window.nac239&&es?.home239?[...OPT[k],nac239(k)]:OPT[k];
const on=()=>is055()&&es.team>=0,key=k=>es.season+':'+k,big=k=>O(k).map((o,j)=>j).filter(j=>/elite|major/.test(O(k)[j].kind)),reg=k=>O(k).findIndex(o=>o.kind==='regional'),nat=k=>O(k).findIndex(o=>o.kind==='nacional');
/* status de tier: vale a temporada inteira, então uma fase ruim não tira a equipe dos grandes */
function tiers(){if(es.tr238?.s!==es.season)es.tr238={s:es.season,S:table28().slice(0,16).map(x=>x.name)};return es.tr238.S}
const isS=i=>tiers().includes(es.rosters[i]?.name)||rankOf(i)<=16,rankOf=i=>table28().findIndex(x=>x.i===i)+1;
window.tier238=()=>isS(es.team)?'S':rankOf(es.team)<=45?'A':rankOf(es.team)<=B0?'B':'C';
const Q0=56,B0=85,berth=k=>es.bz238===key(k);window.vaga238=berth;
const direct=()=>rankOf(es.team)<=24||isS(es.team);
function played(k){if(es.t28&&es.t28.ev===k)return O(k).findIndex(o=>es.t28.name.startsWith(o.name));const h=circ28().history;return O(k).findIndex(o=>h.some(x=>x.season===es.season&&x.ev===o.name))}
function basic(){ // vagas do Major pela regra de região que já existia
 return k=>{const o=S055[k];S055[k]=OPT[k][0];try{return base(k).direct}finally{S055[k]=o}}}
const base=eventPlan055,major=basic();
function status(k,j){const o=O(k)[j];return o.kind==='nacional'?'in':o.kind==='regional'?(!es.home239||rankOf(es.team)<=B0||berth(k)?'in':'out'):o.kind==='major'?(major(k).includes(es.team)?'in':'out'):direct()?'in':rankOf(es.team)<=Q0?'q':'out'}
function menor(k){return status(k,reg(k))==='in'?reg(k):nat(k)}
function best(k){return status(k,0)==='in'?0:menor(k)}
function pick(k){const p=played(k);if(p>=0)return p;const c=es.esc238?.[key(k)];return c!=null?c:best(k)}
const sync0=syncCircuit055;syncCircuit055=function(){if(on())try{OPT.forEach((o,k)=>S055[k]=O(k)[pick(k)])}catch(e){console.error('torneios 238',e)}else OPT.forEach((o,k)=>S055[k]=old[k]);return sync0.apply(this,arguments)};
window.need238=()=>on()&&!es.t28&&!es.match&&!es.csSeries15&&!es.c54pend&&es.esc238?.[key(circ28().next)]==null&&!eventRecord055(circ28().next);
/* quem joga o quê */
function plans(k){const me=es.team,p=pick(k),R=table28().map(x=>x.i),out={},B=big(k);
 if(OPT[k][0].kind==='major'){let d=major(k);if(p!==0&&d.includes(me)){d=d.filter(i=>i!==me);d.push(R.find(i=>i!==me&&!d.includes(i)))}out[0]={direct:R.filter(i=>d.includes(i)),groups:[]};return out}
 const L=R.filter(i=>i!==me||B.includes(p)&&direct()),D=B.map(()=>[]);
 for(let q=0;q<24;q+=2){let a=L[q],b=L[q+1];if(hash055(es.rosters[a].name+key(k))%2)[a,b]=[b,a];if(a===me&&p===1||b===me&&p===0)[a,b]=[b,a];D[0].push(a);D[1].push(b)}
 if(B.includes(p)&&direct()&&!D[p].includes(me))D[p][11]=me;
 const used=new Set(D.flat()),rest=R.filter(i=>!used.has(i)&&i!==me);
 B.forEach(j=>{const c=rest.filter((_,x)=>x%2===j).slice(0,16);if(p===j&&!direct())c[15]=me;c.sort((a,b)=>R.indexOf(a)-R.indexOf(b));const g=[[],[],[],[]];c.forEach((i,x)=>g[x%4].push(i));out[j]={direct:R.filter(i=>D[j].includes(i)),groups:g}});
 return out}
function natField(k,busy){const o=O(k)[nat(k)],T=table28().map((x,q)=>[x.i,q]).filter(x=>x[0]!==es.team&&!busy.has(x[0])),me=T.length&&rankOf(es.team)-1,mine=pick(k)===nat(k),perto=x=>o.top?x[1]:Math.abs(x[1]-me),nv=x=>cena239(x[0],o.cena);
 return [...(mine?[es.team]:[]),...T.sort((a,b)=>nv(a)-nv(b)||perto(a)-perto(b)).slice(0,mine?15:16).map(x=>x[0])]}
function fields(k){const C=es.fd238??={},id=key(k);if(C[id])return C[id];for(const x in C)if(!x.startsWith(es.season+':'))delete C[x];
 const P=plans(k),r={f:{},log:[]};for(const j in P){const win=[];for(let g of P[j].groups){g=g.slice();while(g.length>1){const nx=[];while(g.length){const a=g.shift();if(!g.length){nx.push(a);break}const b=g.pop(),s=series28(a,b);nx.push(s.win);if(a===es.team||b===es.team)r.log.push({a,b,win:s.win,score:s.score})}g=nx}if(g.length)win.push(g[0])}r.f[j]=[...P[j].direct,...win]}
 if(nat(k)>=0)r.f[nat(k)]=natField(k,new Set(Object.values(r.f).flat()));
 return C[id]=r}
/* circuito de acesso: todos os que ficaram fora dos grandes, em divisões por região e nível */
let pool=null;const rg0=regionalGroups067;regionalGroups067=function(){if(!pool)return rg0();const T0=table28;table28=()=>[...Array(12).fill({i:-1}),...T0().filter(x=>pool.includes(x.i))];try{return rg0()}finally{table28=T0}};
function groups(k){const c=es.fd238?.[key(k)],P=c?null:plans(k),busy=new Set(c?Object.values(c.f).flat():Object.values(P).flatMap(p=>[...p.direct,...p.groups.map(g=>g[0])]));if(!c&&nat(k)>=0)natField(k,busy).forEach(i=>busy.add(i));if(pick(k)===reg(k))busy.delete(es.team);
 pool=es.rosters.map((_,i)=>i).filter(i=>!busy.has(i));try{return regionalGroups067()}finally{pool=null}}
eventPlan055=function(k){if(!on()||!OPT[k])return base(k);const j=pick(k);if(j===reg(k)){const g=groups(k),d=g.find(x=>x.field.includes(es.team))||g[0];return {direct:d.field,groups:[],division:d,regionalGroups:g}}if(j===nat(k)){const c=es.fd238?.[key(k)];return {direct:c?c.f[j]:natField(k,new Set(Object.values(plans(k)).flatMap(p=>[...p.direct,...p.groups.map(g=>g[0])]))),groups:[]}}return plans(k)[j]};
const rs0=resolveField055;resolveField055=function(k){if(!on()||eventRecord055(k))return rs0(k);const j=pick(k),F=fields(k);es.qual055??={};
 if(j===reg(k)){const g=groups(k),d=g.find(x=>x.field.includes(es.team));return es.qual055[key(k)]={field:d.field.slice(),direct:d.field.slice(),log:[],groups067:g}}
 return es.qual055[key(k)]={field:F.f[j],log:F.log,direct:eventPlan055(k).direct}};
const rf0=regionalField065;regionalField065=function(k,u=es.team){if(!on()||S055[k]?.kind!=='regional')return rf0(k,u);const g=(eventRecord055(k)?.groups067||groups(k)).find(x=>x.field.includes(u));return g?{...g,reg:g.region}:null};
/* escolha */
function set(k,j){const a=S055[k].name;(es.esc238??={})[key(k)]=j;syncCircuit055();const b=S055[k].name;if(a!==b)for(const m of w47().inbox||[])for(const f of ['title','body'])if(typeof m[f]==='string')m[f]=m[f].split(esc(a)).join(esc(b))}
window.pick238=j=>{const k=circ28().next;if(!on()||es.t28||es.match||es.csSeries15||eventRecord055(k)||!O(k)?.[j]||es.lq238===key(k)||status(k,j)==='out')return;set(k,j);es.tc238=0;esSave();esDraw();scrollTo(0,0)};
/* perdeu a classificatória: ainda joga o circuito de acesso da mesma janela */
const q0=qual48;qual48=function(){const k=circ28().next;if(!on()||S055[k]?.kind!=='elite'||es.t28||es.match||es.csSeries15||w47().prep>0||pend47()||inv48(k))return q0.apply(this,arguments);
 const nome=S055[k].name,r=resolveField055(k),ms=r.log,won=r.field.includes(es.team);esPlayers().forEach(p=>{p.energy=clamp(p.energy-5*ms.length,25,100);p.form=clamp(p.form+(won?4:-3),40,100)});
 for(const m of ms)esNews('Classificatória · '+es.rosters[m.a].name+' '+m.score.join('–')+' '+es.rosters[m.b].name);
 if(!won){es.lq238=key(k);delete es.qual055[key(k)];set(k,menor(k))}
 w47().note={ok:won,t:won?'Vaga garantida':'Fora na classificatória',ev:nome,ms:[...ms.map(m=>{const me=m.a===es.team;return (m.win===es.team?'Vitória':'Derrota')+' contra '+es.rosters[me?m.b:m.a].name+' ('+(me?m.score:[...m.score].reverse()).join(' a ')+')'}),...(won?[]:['Vocês jogam '+art(sh(S055[k].name))+sh(S055[k].name)+' nesta mesma janela.'])],ch:''};esSave();esDraw()};
/* torneios da janela em que a equipe não está: acontecem de verdade, contam no ranking, no caixa dos rivais e nas notícias */
const sh=n=>String(n).replace(/ 20\d\d$/,'').replace(/ · Copas regionais (I+)/,' $1').replace('ESL Challenger League 53','Challenger').replace(/ Season \d+$/,'').replace(/^ESL Pro League.*/,'Pro League').replace(/^FiReMAJOR/,'Major').replace(/^Perfect World Shanghai Major/,'Major de Xangai');window.sh238=sh;
const art=n=>/^(ESL|BLAST|CCT|Chall|Pro)/.test(n)?'a ':'o ';window.art238=n=>art(sh(n))+sh(n);
function others(k){const id=key(k);if(es.pr238?.id===id||!es.fd238?.[id]&&eventRecord055(k))return;const mine=pick(k),F=fields(k),o0=S055[k],G=mine===reg(k)?null:groups(k),P=es.pr238={id,p:{},m:{},c:[]},pts=rank28().pts;
 try{O(k).forEach((o,j)=>{if(j===mine)return;S055[k]=o;const Ts=j===reg(k)?G.map(g=>regionalTournament067(k,g)):[makeEvent055(k,F.f[j],-1)];
  Ts.forEach((T,n)=>{if(advance28(T)!=='done')throw Error('torneio paralelo incompleto: '+o.name);for(const i of T.ids){const row=prize28(T.place[i]);P.p[i]=T.place[i];P.m[i]=o.pool;if(row)(pts[es.rosters[i].name]??=[]).push({s:es.season,ev:o.name,pts:Math.round(row[2]*o.weight)})}
   if(!n){const ch=es.rosters[Object.keys(T.place).find(i=>T.place[i]===1)]?.name;P.c.push([o.name,ch]);const f=[...T.log].reverse().find(m=>m.st!=='swiss'),w=f&&es.rosters[f.win]?.name===ch,s=w&&(f.win===f.a?f.score:[...f.score].reverse()),v=w&&es.rosters[f.win===f.a?f.b:f.a].name;
    if(j!==reg(k))P.n=(P.n||[]).concat({k:'circuito',ev:o.name,h:ch+' vence '+art(o.name)+sh(o.name),d:w?'Na final, '+s.join(' a ')+' contra '+v+'.':'A equipe terminou em primeiro lugar.',a:w?{A:ch,B:v,x:s[0],y:s[1]}:{A:ch}})}})})}finally{S055[k]=o0}
 (es.ch238??={})[id]=P.c}
window.pool238=(prev,i)=>es.pr238?.id===prev.season+':'+prev.event?es.pr238.m[i]:undefined;
const rw0=rivalWindow51;rivalWindow51=function(prev){const P=es.pr238;return rw0(P&&prev&&P.id===prev.season+':'+prev.event?{...prev,places:{...P.p,...prev.places}}:prev)};
const around=f=>function(){const k=circ28().next,go=on()&&OPT[k];if(go)try{others(k)}catch(e){console.error('torneios 238',e)}const s=es.season,r=f.apply(this,arguments);if(go)try{const P=es.pr238;(P?.n||[]).forEach(x=>cs236.put({...x,s}));if(P)delete P.n;const h=circ28().history[0];const o=h&&O(k).find(o=>o.name===h.ev);if(o&&/[BC]/.test(o.tier))h.b238=1;if(o?.kind==='nacional'&&+h.place<=2){es.bz238=key(circ28().next);if(rankOf(es.team)>B0)esNews('Vaga no circuito de acesso: a campanha no '+sh(o.name)+' garantiu lugar na próxima janela.')}window.depois239?.(o,h);syncCircuit055();esSave();if(page==='es'&&!es.match)esDraw()}catch(e){console.error('torneios 238',e)}return r};
finish28=around(finish28);miss48=around(miss48);
window.peso238=ev=>{for(const L of OPT)for(const o of L)if(o.name===ev)return o.weight;return window.pesoNac239?.(ev)};
/* tela da escolha */
const M=usd33,ST={in:['ok','Vaga garantida'],q:['mid','Precisa da classificatória'],out:['no','Sem vaga']};
function card(k,j,cur){const o=O(k)[j],s=status(k,j),B=j===reg(k),N=j===nat(k),R=table28(),F=B||N?null:(()=>{const e=es.esc238?.[key(k)];(es.esc238??={})[key(k)]=j;try{return plans(k)[j]}finally{if(e==null)delete es.esc238[key(k)];else es.esc238[key(k)]=e}})();
 const riv=F?F.direct.filter(i=>i!==es.team).slice(0,6):[],mj=o.kind==='major',nr=mj&&s==='out'?R.filter(x=>region055(es.rosters[x.i])===region055(esOwn())).findIndex(x=>x.i===es.team)+1:0;
 const d=N?(o.top?'16 equipes: as melhores da cena que estiverem livres. ':'16 equipes da sua cena, perto do seu nível. ')+'Os dois finalistas ganham vaga no circuito de acesso da próxima janela.':B&&s==='out'?'Entram equipes até o '+B0+'º lugar. Vocês estão em '+rankOf(es.team)+'º; ser finalista em um torneio nacional também dá vaga.':!mj&&!B&&s==='out'?'A classificatória aceita equipes até o '+Q0+'º lugar. Vocês estão em '+rankOf(es.team)+'º.':mj?(s==='in'?'32 equipes. Quanto melhor o ranking, mais tarde vocês entram.':'As vagas saem pelo ranking da região. Vocês são o '+nr+'º da sua.'):B?'Quem está fora dos grandes, em divisões por nível. Quatro séries, sem eliminação.':s==='in'?'16 equipes. Três vitórias levam ao mata-mata; três derrotas eliminam.':'Vençam duas séries para entrar. Se perderem, ainda jogam '+art(sh(O(k)[menor(k)].name))+sh(O(k)[menor(k)].name)+'.';
 return '<article class="tp238 '+(cur===j?'on ':'')+(s==='out'?'off':'')+'"><header><span class="tr238 t'+o.tier+'">'+(mj?'Major':N?'Nacional':'Tier '+o.tier)+'</span><small>'+(es.season===1?esc(o.date):'')+'</small></header><h2>'+esc(sh(o.name))+'</h2><strong>'+M(o.pool)+'<small> em prêmios</small></strong><p class="ps238 '+ST[s][0]+'">'+ST[s][1]+'</p><p>'+d+'</p>'+(s==='out'?'':window.viaTxt239?.(o)||'')+(riv.length?'<div class="rv238"><small>Já confirmados</small><span>'+riv.map(i=>crest28(i,'rc2')).join('')+'</span></div>':'<div class="rv238"></div>')
 +(s==='out'?'':btn35(cur===j?'Escolhido':s==='q'?'Tentar a vaga':'Jogar este','pick238('+j+')',j===best(k)?'primary':''))+'</article>'}
window.vPick238=function(){const k=circ28().next,cur=es.esc238?.[key(k)];return '<div class="wh2"><h1>Qual torneio vocês vão jogar?</h1></div><p class="lead238">O calendário tem sete janelas por temporada, e vocês jogam um torneio em cada uma.'+(tier238()==='S'?' Como equipe de tier S, vocês têm vaga garantida nos grandes até o fim da temporada.':direct()?' O ranking de vocês dá vaga direta nos grandes.':rankOf(es.team)>Q0?' Subam no ranking para abrir os torneios maiores.':' As 24 melhores do ranking entram direto nos grandes.')+'</p><div class="ps238g">'+O(k).map((_,j)=>[j,status(k,j)==='out'?1:0]).sort((a,b)=>a[1]-b[1]||(b[0]===best(k))-(a[0]===best(k))).map(x=>card(k,x[0],cur)).join('')+'</div>'};
window.can238=()=>on()&&!es.t28&&!es.match&&!es.csSeries15&&!eventRecord055(circ28().next)&&!need238()&&es.lq238!==key(circ28().next);
window.opt238=k=>on()?O(k).map((o,j)=>({n:sh(o.name),t:o.tier,mj:o.kind==='major',on:j===pick(k),st:status(k,j)})):null;
window.cham238=k=>es.ch238?.[key(k)]||[];
/* tutorial: a escolha vem antes das decisões */
try{const i=TUT57.findIndex(t=>t.sel==='.t35n');if(i>=0)TUT57.splice(i+1,0,{tab:'Semana',sel:'.ps238g',t:'Escolha o torneio',x:'Cada janela do calendário tem torneios de níveis diferentes. O botão amarelo é o indicado para a sua equipe.',done:()=>!need238()});const a=TUT57.find(t=>t.sel==='.ac47');if(a){a.x='A comissão já deixa um plano pronto para a semana. Se quiser, troque uma atividade nesta lista.';delete a.done;a.ok=1}}catch(e){}
window.t238={OPT,O,reg,nat,rankOf,pick,status,fields,plans,groups,best};
})();
