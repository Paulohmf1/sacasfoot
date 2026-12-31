/* 1.1 — Leilão refeito pela mecânica do jogo de referência (100pracada), com visual e regras de dados do Tá de Sacas.
   Sala → Leilão ao vivo (10 s por lote, lance no fim devolve 3 s, "dou-lhe uma, duas, três") → Escalação → Campeonato ao vivo (tática durante o jogo).
   Lance digitado (pedido do Paulo) + atalhos +1/+5/+10/Tudo/Passar e teclas 1, 2, 3, T, P, Enter. Uma liga por vez, só elencos atuais. */
(function(){
const K=()=>window.PPK,esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const LEAGUES=[{k:'bra',n:'Brasileirão Série A',c:'#15803d',d:'Elencos atuais dos 20 clubes da Série A.'},{k:'eng.1',n:'Premier League',c:'#581c87',d:'Elencos atuais da liga inglesa.'},{k:'esp.1',n:'La Liga',c:'#c2410c',d:'Elencos atuais da liga espanhola.'},{k:'ita.1',n:'Serie A (Itália)',c:'#1d4ed8',d:'Elencos atuais da liga italiana.'},{k:'ger.1',n:'Bundesliga',c:'#b91c1c',d:'Elencos atuais da liga alemã.'},{k:'fra.1',n:'Ligue 1',c:'#0f766e',d:'Elencos atuais da liga francesa.'},{k:'arg.1',n:'Liga Argentina',c:'#2563eb',d:'Elencos atuais da liga argentina.'}];
const BOTN=['Bot Catimba','Bot Chapéu','Bot Caneta','Bot Lençol','Bot Trivela','Bot Elástico','Bot Carretilha','Bot Pedalada','Bot Letra','Bot Cavadinha','Bot Rabona','Bot Bicicleta','Bot Peixinho','Bot Voleio','Bot Folha Seca','Bot Lambreta','Bot Chaleira','Bot Drible da Vaca','Bot Gaúcha'];
const MINT={liga:4,ambos:6,mata:2},nLots=c=>(c.bots+1)*c.size+Math.ceil((c.bots+1)*1.5);
const F5={'1-1-2':['GOL','DEF','MEI','ATA','ATA'],'1-2-1':['GOL','DEF','MEI','MEI','ATA'],'1-3':['GOL','DEF','ATA','ATA','ATA'],'2-0-2':['GOL','DEF','DEF','ATA','ATA'],'2-1-1':['GOL','DEF','DEF','MEI','ATA'],'3-1':['GOL','DEF','DEF','DEF','ATA']};
const F5N={'1-3':'Tudo ou nada','3-1':'Retranca'};
const L5={'1-1-2':[[50,90],[50,66],[50,44],[32,18],[68,18]],'1-2-1':[[50,90],[50,68],[30,44],[70,44],[50,18]],'1-3':[[50,90],[50,64],[25,24],[50,16],[75,24]],'2-0-2':[[50,90],[30,66],[70,66],[32,22],[68,22]],'2-1-1':[[50,90],[30,68],[70,68],[50,44],[50,18]],'3-1':[[50,90],[22,64],[50,70],[78,64],[50,22]]};
const SEC={GOL:'G',DEF:'D',MEI:'M',ATA:'F'},GN={G:'GOL',D:'DEF',M:'MEI',F:'ATA'},GMAP={GOL:'G',DEF:'D',MEI:'M',ATA:'F'};
const OKSEC={GOL:'G',LD:'D',ZAG:'D',LE:'D',VOL:'M',MC:'M',MEI:'M',MD:'M',ME:'M',PD:'F',PE:'F',CA:'F'};
const POSN={GOL:'Goleiro',LD:'Lateral-direito',ZAG:'Zagueiro',LE:'Lateral-esquerdo',VOL:'Volante',MC:'Meia central',MEI:'Meia ofensivo',MD:'Meia direita',ME:'Meia esquerda',PD:'Ponta-direita',PE:'Ponta-esquerda',CA:'Centroavante'};
const ESPN='https://a.espncdn.com/i/headshots/soccer/players/full/';
/* 1.10 — posições: cada jogador tem posições naturais (campo "posição" da Wikipédia + trocas naturais de lado: ponta joga de meia do mesmo lado,
   meia ofensivo de meia central e vice-versa). Fora delas ele joga improvisado: mesmo setor −6, setor vizinho −12, longe não pode. */
const ADJ={PE:['ME'],PD:['MD'],ME:['PE','MC'],MD:['PD','MC'],MEI:['MC'],MC:['MEI','VOL'],VOL:['MC'],LD:[],LE:[],ZAG:[],CA:[],GOL:[]};
const GALL={G:['GOL'],D:['ZAG','LD','LE'],M:['VOL','MC','MEI','MD','ME'],F:['PD','PE','CA']};
function natPos(p){if(p._ps)return p._ps;if(p.g==='G')return p._ps=['GOL'];let a=(((window.POS160||{})[p.n+'|'+String(p.t||'').trim()])||[]).filter(c=>OKSEC[c]&&c!=='GOL');
 if(!a.length&&p.pos&&p.pos!=='GOL')a=[p.pos];if(!a.length){p._gen=1;return p._ps=GALL[p.g]||GALL.M}
 const ex=[];a.forEach(c=>(ADJ[c]||[]).forEach(x=>{if(!a.includes(x)&&!ex.includes(x))ex.push(x)}));return p._ps=[...a,...ex].slice(0,4)}
const ORD='DMF';
let POOL={},S=null,TICK=null,MT=null;const KEY='sacas.leilao100';
const load=()=>{try{return JSON.parse(localStorage.getItem(KEY)||'{}')}catch(e){return {}}},saveR=x=>{try{localStorage.setItem(KEY,JSON.stringify(x))}catch(e){}};
const rnd=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.floor(Math.random()*a.length)];
/* ---------- elencos atuais ---------- */
function poolBra(){if(POOL.bra)return POOL.bra;const snaps=(typeof CURRENT_FOOTBALL26!=='undefined'&&CURRENT_FOOTBALL26[0])||[],out=[];const old=typeof division!=='undefined'?division:0;
 try{if(typeof division!=='undefined')division=0;snaps.forEach((s,i)=>{let pl=[];try{pl=makeTeam(i,s)}catch(e){}pl.forEach(p=>{let slot=null;try{slot=pos40(p)}catch(e){}out.push({n:p.name,g:GMAP[p.role]||'M',r:p.skill,pos:slot||null,t:s.name,age:p.age13,ph:p.espn14?ESPN+Number(p.espn14)+'.png':null})})})}finally{if(typeof division!=='undefined')division=old}
 return POOL.bra=out}
function poolWorld(code){if(POOL[code])return POOL[code];const lg=WORLD23.leagues.find(x=>x.code===code);if(!lg)return [];const out=[];
 for(const t of lg.teams){let s=null;try{s=teamSnap23({t,lg})}catch(e){}if(!s)continue;let seed=0;for(const c of s.name)seed=(seed*31+c.charCodeAt(0))>>>0;const r=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296};
  ['GOL','DEF','MEI','ATA'].forEach((role,ri)=>s.players[ri].forEach((name,j)=>{const starter=j<[1,4,4,2][ri],age=s.ages[ri][j]??27;let sk=Math.round(s.base+(starter?2:-3)-j*.5-Math.max(0,age-32)*1.5-Math.max(0,21-age)*2+(r()-.5)*4);sk=Math.max(45,Math.min(92,sk));
   const pid=s.espnIds?.[ri]?.[j],pp=s.photos?.[ri]?.[j];out.push({n:name,g:GMAP[role],r:sk,pos:null,t:t.short||t.name,age,ph:pp||(pid?ESPN+Number(pid)+'.png':null)})}))}
 return POOL[code]=out}
async function ensure(code){if(code==='bra')return poolBra().length>0;if(typeof WORLD23!=='undefined'&&WORLD23)return poolWorld(code).length>0;S.loading=true;draw();try{await loadWorld23()}catch(e){}S.loading=false;return typeof WORLD23!=='undefined'&&!!WORLD23&&poolWorld(code).length>0}
/* ---------- regras ---------- */
/* 11 em campo: o estilo muda as funções (defensivo = volante a mais; ofensivo = meia/ponta no lugar). Online a chave é 'formação|estilo'. */
const fkey=pt=>String(pt.form||'').split('|'),slotsOf=pt=>{if(S.cfg.size===5)return F5[pt.form];const [f,st]=fkey(pt);return (K().FS?K().FS(f,st||pt.style||'Equilibrado'):K().FORMS[f])};
function secs(p){if(p.g!=='G'&&S.cfg.size===11){const z=new Set(natPos(p).map(c=>OKSEC[c]));z.add(p.g);return z}const s=new Set([p.g]);if(p.pos&&OKSEC[p.pos])s.add(OKSEC[p.pos]);if(p.g==='M')s.add('F');if(p.g==='F'&&S.cfg.size===5)s.add('M');return s}
function pen(slot,p){if(!p)return 99;if(slot==='GOL')return p.g==='G'?0:99;if(p.g==='G')return 99;
 if(S.cfg.size===5){const z=secs(p);if(z.has(SEC[slot]))return 0;return 8}
 const ps=natPos(p);if(ps.includes(slot))return 0;const gs=OKSEC[slot],pg=[...new Set(ps.map(c=>OKSEC[c]))];if(pg.includes(gs))return 6;const d=Math.min(...pg.map(g=>Math.abs(ORD.indexOf(g)-ORD.indexOf(gs))));return d===1?12:20}
function fitsSlot(slot,p){return pen(slot,p)===0}
const canSlot=(slot,p)=>pen(slot,p)<=12;
const posTxt=p=>p.g==='G'?'Goleiro':S.cfg.size===5?({D:'Defensor',M:'Meio-campista',F:'Atacante'})[p.g]:natPos(p).filter((c,i)=>i<2||!p._gen).map(c=>POSN[c]).slice(0,p._gen?1:4).join(' · ')+(p._gen?' (setor)':'');
const open=(pt,p)=>slotsOf(pt).map((s,k)=>!pt.xi[k]&&canSlot(s,p)?k:-1).filter(k=>k>=0).sort((a,b)=>pen(slotsOf(pt)[a],p)-pen(slotsOf(pt)[b],p)||a-b);
const left=pt=>pt.xi.filter(x=>!x).length,maxBid=pt=>Math.max(0,pt.budget-Math.max(0,left(pt)-1));
function buildLots(){const all=POOL[S.cfg.league].slice().sort((a,b)=>b.r-a.r),n=nLots(S.cfg);
 if(S.cfg.size===11){/* 1.10: sorteio por vaga — se alguém joga com meia-direita, aparecem meias-direitas */
  const need={};S.parts.forEach(pt=>slotsOf(pt).forEach(sl=>need[sl]=(need[sl]||0)+1));const got=new Set(),lots=[];const key=p=>p.n+'|'+p.t;
  Object.entries(need).sort((a,b)=>a[1]-b[1]).forEach(([sl,c])=>{const cand=all.filter(p=>!got.has(key(p))&&fitsSlot(sl,p)&&(sl==='GOL'||!p._gen||Math.random()<.5));const top=cand.slice(0,Math.max(c*2,c+4)).sort(()=>Math.random()-.5).slice(0,c);top.forEach(p=>{got.add(key(p));lots.push(p)})});
  const rest=all.filter(p=>!got.has(key(p))&&p.g!=='G').slice(0,Math.max(0,(n-lots.length)*3)).sort(()=>Math.random()-.5).slice(0,Math.max(0,n-lots.length));lots.push(...rest);
  return lots.sort(()=>Math.random()-.5)}
 /* necessidade real por setor: soma das formações de todos os técnicos; o que sobra do total é distribuído entre linha */
 const need={G:0,D:0,M:0,F:0};S.parts.forEach(pt=>slotsOf(pt).forEach(sl=>{const g=S.cfg.size===5?SEC[sl]:(K().POS[sl]==='G'?'G':'GD'.includes(K().POS[sl])||sl==='VOL'?'D':K().POS[sl]==='M'?'M':'F');need[g]=(need[g]||0)+1}));
 const extra=n-Object.values(need).reduce((a,b)=>a+b,0),want={...need};for(let i=0;i<extra;i++)want[['F','M','D','F','M','D','G'][i%7]]++;
 const lots=[];for(const g of ['G','D','M','F']){const c=all.filter(p=>p.g===g),top=c.slice(0,Math.max(want[g]*2,want[g]+6));lots.push(...top.sort(()=>Math.random()-.5).slice(0,want[g]))}
 return lots.sort(()=>Math.random()-.5)}
/* ---------- leilão ao vivo ---------- */
function nextLot(){S.place=null;if(S.li>=S.lots.length||S.parts.every(pt=>!left(pt))){return endAuction()}
 const p=S.lots[S.li];S.lot={p,price:0,leader:null,log:[],end:Date.now()+10000,sold:false,out:new Set()};S.li++;
 if(!S.parts[0].xi.some(x=>!x)||!open(S.parts[0],p).length)S.lot.out.add(0);draw()}
function bidBy(i,v){const L=S.lot,pt=S.parts[i];if(!L||L.sold||v<=L.price||v>maxBid(pt)||!open(pt,L.p).length)return false;L.price=v;L.leader=i;L.log.unshift([i,v]);L.log=L.log.slice(0,6);L.out.delete(i);if(L.end-Date.now()<3000)L.end=Date.now()+3000;if(L.bp){const now=Date.now(),late=(L.end-now)<2600;Object.entries(L.bp).forEach(([j,o])=>{if(+j!==i)o.next=Math.max(o.next,now+(late?rnd(250,900):rnd(600,2200)))})}return true}
/* bots: cada um tem um estilo (craque, equilibrado, econômico), valoriza escassez de posição e dá lance com tempo de reação de gente.
   Só os mais interessados disputam: abrem com um lance de verdade, respondem quando são cobertos e desistem no próprio teto. */
function botValue(i,p){const pt=S.parts[i],l=left(pt);if(!l)return 0;const pool=S.lots,avg=pool.reduce((a,x)=>a+x.r,0)/pool.length,per=pt.budget/l;
 let v=per*Math.pow(1.13,(p.r-avg))*(pt.taste||1);const star=p.r>=avg+6;
 if(pt.kind==='craque')v*=star?1.55:.8;else if(pt.kind==='economico')v*=star?.75:1.05;
 const ks=open(pt,p);if(ks.length){const sl=slotsOf(pt),rest=S.lots.slice(S.li).filter(x=>ks.some(k=>fitsSlot(sl[k],x))).length;if(rest<ks.length+1)v*=1.6;else if(rest<ks.length*2+2)v*=1.2}
 const bp=ks.length?pen(slotsOf(pt)[ks[0]],p):99;if(bp>=12)v*=.4;else if(bp>=6)v*=.68;
 if(l===1)v=Math.max(v,pt.budget*.9);return Math.max(1,Math.min(maxBid(pt),Math.round(v)))}
function botPlan(L){const now=Date.now();L.bp={};S.parts.forEach((pt,i)=>{if(pt.me||pt.pid)return;const v=open(pt,L.p).length?botValue(i,L.p):0;L.bp[i]={v,next:now+rnd(900,3200)}});
 Object.entries(L.bp).sort((a,b)=>b[1].v-a[1].v).forEach(([i,b],k)=>{if(k>=3||b.v<2)b.quit=now+rnd(1500,4500)})}
function botsAct(L){const now=Date.now();if(!L.bp)botPlan(L);
 for(const [k,b] of Object.entries(L.bp)){const i=+k,pt=S.parts[i];if(L.out.has(i)||L.leader===i)continue;
  if(b.quit){if(now>=b.quit)L.out.add(i);continue}
  if(!open(pt,L.p).length||maxBid(pt)<=L.price||b.v<=L.price){b.gone??=now+rnd(600,1800);if(now>=b.gone)L.out.add(i);continue}
  if(now<b.next)continue;
  const gap=b.v-L.price,late=(L.end-now)<2600,inc=L.price===0?Math.max(1,Math.round(b.v*rnd(.25,.45))):gap>8?Math.max(2,Math.round(gap*rnd(.25,.45))):gap>3?pick([1,2,2,3]):1;
  if(!bidBy(i,Math.min(b.v,maxBid(pt),L.price+inc)))b.next=now+800}}
function tick(){if(!S||S.phase!=='auction')return;if(S.on){paintLot();return}const L=S.lot;if(!L)return;const now=Date.now();
 if(!L.sold){botsAct(L);
  if(now>=L.end){L.sold=true;sell();if(!S.place)setTimeout(()=>{if(S&&S.phase==='auction'&&!S.place)nextLot()},1300)}}
 paintLot()}
function sell(){const L=S.lot;if(L.leader==null){L.res='Ninguém deu lance';return}const pt=S.parts[L.leader],ks=open(pt,L.p);pt.budget-=L.price;L.res=(pt.me?'Você':pt.name)+' leva por R$ '+L.price;
 /* 1.10: quando o jogador serve em mais de uma vaga sua (ou só improvisado), você escolhe onde ele joga */
 pt.xi[ks[0]]={...L.p,paid:L.price};if(pt.me&&(ks.length>1||pen(slotsOf(pt)[ks[0]],L.p)>0))S.hint=L.p.n}
function placeHtml(){const P=S.place,me=S.parts[0],sl=slotsOf(me);return '<div class="pl110"><h3>Onde '+esc(P.p.n)+' vai jogar?</h3><p class="hs090">'+esc(posTxt(P.p))+'. Fora da posição ele joga improvisado e rende menos; dá para mudar depois na escalação.</p><div class="plo110">'+P.ks.map(k=>{const pn=pen(sl[k],P.p);return '<button class="'+(pn?'imp':'nat')+'" onclick="s100.place('+k+')"><b>'+sl[k]+'</b><small>'+POSN[sl[k]]+'</small><em>'+(pn?'improvisado −'+pn:'posição dele')+'</em></button>'}).join('')+'</div></div>'}
function endAuction(){clearInterval(TICK);TICK=null;S.lot=null;
 /* vagas que sobraram: completadas com jogadores que ninguém levou (de graça), como no jogo de referência */
 const owned=new Set(S.parts.flatMap(pt=>pt.xi.filter(Boolean).map(x=>x.n+'|'+x.t)));const rest=POOL[S.cfg.league].filter(p=>!owned.has(p.n+'|'+p.t)).sort((a,b)=>a.r-b.r);S.filled=[];
 S.parts.forEach((pt,i)=>slotsOf(pt).forEach((sl,k)=>{if(pt.xi[k])return;const j=rest.findIndex(p=>fitsSlot(sl,p)&&p.r<(S.lots.reduce((a,x)=>a+x.r,0)/S.lots.length));const j2=j>=0?j:rest.findIndex(p=>fitsSlot(sl,p));const jj=j2>=0?j2:rest.findIndex(p=>canSlot(sl,p));if(jj>=0){pt.xi[k]={...rest[jj],paid:0,sobra:1};owned.add(rest[jj].n+'|'+rest[jj].t);if(i===0)S.filled.push(rest[jj].n);rest.splice(jj,1)}}));
 if(S.cfg.market==='sim')return startMarket();S.phase='lineup';draw()}
/* ---------- mercado pós-leilão: compra direta das sobras e propostas de troca (um negócio por vez, sem leilões simultâneos) ---------- */
const kk=p=>p.n+'|'+p.t,price=p=>Math.max(1,Math.round(Math.pow(1.16,p.r-72)*3));
function startMarket(){const owned=new Set(S.parts.flatMap(pt=>pt.xi.filter(Boolean).map(kk)));S.mkt=S.lots.filter(p=>!owned.has(kk(p)));
 /* 1.10: para toda vaga das formações da sala entram 3 reservas dos clubes que jogam naquela posição (nota mais baixa, preço baixo) */
 const inM=new Set([...owned,...S.mkt.map(kk)]),avg=S.lots.reduce((a,x)=>a+x.r,0)/S.lots.length,all=POOL[S.cfg.league].filter(p=>!inM.has(kk(p))&&p.r<avg).sort((a,b)=>b.r-a.r);
 [...new Set(S.parts.flatMap(pt=>slotsOf(pt)))].forEach(sl=>{let c=0;for(const p of all){if(c>=3)break;if(!inM.has(kk(p))&&fitsSlot(sl,p)&&(sl==='GOL'||!p._gen)){inM.add(kk(p));S.mkt.push({...p,res:1});c++}}});
 S.mkt.sort((a,b)=>b.r-a.r);S.mslot=null;S.phase='market';S.buyP=null;S.tr={m:null,o:null,ok:null,cash:0,msg:''};S.deals=[];clearInterval(TICK);TICK=null;draw()}
const worstFor=(pt,p)=>{let best=-1,br=999;slotsOf(pt).forEach((s,k)=>{const x=pt.xi[k];const v=x?x.r-pen(s,x):0;if(canSlot(s,p)&&(!x||v<br)&&(p.r-pen(s,p))>(x?v:-1)){br=x?v:-1;best=k}});return best};
function buyDirect(i,j,k){const pt=S.parts[i],p=S.mkt[j];if(!p||k<0||!canSlot(slotsOf(pt)[k],p)||price(p)>pt.budget)return false;const out=pt.xi[k];pt.budget-=price(p);pt.xi[k]={...p,paid:price(p)};S.mkt.splice(j,1);if(out){const {paid,sobra,...o}=out;S.mkt.push(o);S.mkt.sort((a,b)=>b.r-a.r)}
 S.deals.unshift((pt.me?'Você':pt.name)+' comprou '+p.n+' por R$ '+price(p)+(out?' ('+out.n+' saiu)':''));return true}
function judge(){const T=S.tr,me=S.parts[0];if(T.m==null||!T.o)return {ok:false,why:'Escolha um jogador seu e um do rival.'};const [oi,ok]=T.o,op=S.parts[oi],give=me.xi[T.m],get=op.xi[ok];if(!give||!get)return {ok:false,why:'Escolha um jogador seu e um do rival.'};
 if(!canSlot(slotsOf(op)[ok],give))return {ok:false,why:op.name+' não tem onde usar '+give.n+': a vaga de '+get.n+' é de outra posição.'};
 if(!canSlot(slotsOf(me)[T.m],get))return {ok:false,why:get.n+' não encaixa na vaga de '+give.n+'.'};
 const gain=(give.r-get.r)*3+T.cash*1.1-(op.taste>1?2:1);return gain>=0?{ok:true,why:op.name+' aceitou.'}:{ok:false,why:op.name+' recusou: quer '+(T.cash<me.budget?'mais dinheiro ou um jogador melhor':'um jogador melhor')+'.'}}
function botsMarket(){S.parts.forEach((pt,i)=>{if(pt.me)return;let g=0;while(g++<3){let bestJ=-1,bestK=-1,bestGain=1;S.mkt.forEach((p,j)=>{if(price(p)>pt.budget)return;const k=worstFor(pt,p);if(k<0)return;const gn=(p.r-pen(slotsOf(pt)[k],p))-(pt.xi[k].r-pen(slotsOf(pt)[k],pt.xi[k]));if(gn>bestGain){bestGain=gn;bestJ=j;bestK=k}});if(bestJ<0)break;buyDirect(i,bestJ,bestK)}})}
function mkPlayer(p,act,tag){return '<div class="mk110">'+'<div class="pc110 sm">'+photo(p,'mid')+'<div><span class="nt110">'+(hideR()?'?':p.r)+'</span><h4>'+esc(p.n)+(p.res?' <small class="rs110t">reserva</small>':'')+'</h4><p>'+crestI(p.t)+esc(p.t)+' · '+esc(posTxt(p))+'</p>'+(tag||'')+'</div></div>'+act+'</div>'}
function market(){const me=S.parts[0],T=S.tr,J=S.buyP!=null?S.mkt[S.buyP]:null;
 const msl=S.mslot!=null?slotsOf(me)[S.mslot]:null,cur=S.mslot!=null?me.xi[S.mslot]:null;
 const idx=S.mkt.map((p,j)=>j).filter(j=>msl?canSlot(msl,S.mkt[j]):true).sort((a,b)=>msl?(pen(msl,S.mkt[a])-pen(msl,S.mkt[b])||S.mkt[b].r-S.mkt[a].r):0).slice(0,msl?40:30);
 const list=idx.map(j=>{const p=S.mkt[j],pn=msl?pen(msl,p):0,ok=msl?true:worstFor(me,p)>=0,can=ok&&price(p)<=me.budget;
  return mkPlayer(p,'<div class="mkt110"><strong>R$ '+price(p)+'</strong><button class="'+(can?'primary':'')+'" '+(can?'':'disabled')+' onclick="s100.buy('+j+')">'+(!ok?'Sem vaga':price(p)>me.budget?'Sem dinheiro':msl?(cur?'Trocar por '+esc(cur.n.split(' ').slice(-1)[0]):'Contratar'):'Comprar')+'</button></div>',msl?'<i class="pn110 '+(pn?'imp':'nat')+'">'+(pn?msl+' improvisado −'+pn:'joga de '+POSN[msl])+'</i>':'')}).join('')||'<p class="hs090">'+(msl?'Ninguém no mercado joga nem improvisado nessa vaga.':'Nenhum jogador sobrou do leilão.')+'</p>';
 const field='<div class="mf110">'+pitch(me,false,true)+'<p class="hs090">Toque num jogador e depois noutra vaga para mudar a posição.</p></div>';
 const need='<div class="nd110"><small>Escolha a vaga que quer reforçar</small><div>'+slotsOf(me).map((sl,k)=>{const x=me.xi[k];return '<button class="'+(S.mslot===k?'on':'')+(x&&pen(sl,x)?' imp':'')+'" onclick="s100.ms('+k+')"><b>'+sl+'</b><small>'+(x?esc(x.n.split(' ').slice(-1)[0])+(hideR()?'':' '+x.r)+(pen(sl,x)?' −'+pen(sl,x):''):'vazia')+'</small></button>'}).join('')+(S.mslot!=null?'<button class="ps110" onclick="s100.ms(-1)">Ver todos</button>':'')+'</div></div>';
 const out=J?'<div class="sw110 mkq110"><h3>Quem sai para '+esc(J.n)+' entrar?</h3><div class="swo110">'+slotsOf(me).map((sl,k)=>({sl,k,x:me.xi[k]})).filter(o=>o.x&&canSlot(o.sl,J)).map(o=>'<button onclick="s100.buyOut('+o.k+')">'+photo(o.x,'sm')+'<b>'+esc(o.x.n)+'</b><small>'+o.sl+(hideR()?'':' · '+o.x.r)+'</small></button>').join('')+'</div><button class="ps110" onclick="s100.buy(-1)">Cancelar</button></div>':'';
 const chips=(pt,i)=>'<div class="out110">'+pt.xi.map((x,k)=>x?'<button class="'+((i===0?T.m===k:T.o&&T.o[0]===i&&T.o[1]===k)?'on':'')+'" onclick="s100.tp('+i+','+k+')">'+slotsOf(pt)[k]+' · '+esc(x.n.split(' ').slice(-1)[0])+(hideR()?'':' '+x.r)+'</button>':'').join('')+'</div>';
 const J2=judge();
 const trade='<div class="mk110 tr110"><h3>Propor troca</h3><small>Seu jogador</small>'+chips(me,0)+'<small>Jogador de um rival</small>'+S.parts.slice(1).map((pt,i)=>'<div class="trr110"><b>'+esc(pt.name)+' <em>R$ '+pt.budget+'</em></b>'+chips(pt,i+1)+'</div>').join('')+
  '<div class="st110"><div><b>Dinheiro junto</b><small>Você põe até R$ '+me.budget+' para convencer.</small></div><div class="sp110"><button onclick="s100.tc(-1)">−</button><strong>'+T.cash+'</strong><button onclick="s100.tc(1)">+</button></div></div>'+
  '<button class="go089" '+(T.m==null||!T.o?'disabled':'')+' onclick="s100.prop()">Enviar proposta</button>'+(T.msg?'<p class="hn110">'+esc(T.msg)+'</p>':'')+'</div>';
 return '<section class="le110">'+phases()+'<div class="mh110x"><h2>Mercado</h2><p class="hs090">O time continua com '+S.cfg.size+': quem entra precisa de alguém para sair. Compre direto os jogadores que sobraram do leilão ou proponha uma troca a um rival; dinheiro que sobrar não vale nada no campeonato.</p><b class="mkb110">Seu dinheiro: <span>R$ '+me.budget+'</span></b></div>'+(S.on?ON.offersHtml():'')+out+'<div class="mfg110">'+field+need+'</div>'+
  '<div class="mkw110"><div><h3>'+(msl?'Quem joga de '+esc(POSN[msl]):'Compra direta · sobras do leilão e reservas dos clubes')+'</h3><div class="mkg110">'+list+'</div></div>'+trade+'</div>'+(S.deals.length?'<div class="rr110"><small>Negócios</small>'+S.deals.slice(0,6).map(d=>'<span>'+esc(d)+'</span>').join('')+'</div>':'')+(S.on?ON.readyBtn('Terminei o mercado'):'<button class="go089" onclick="s100.mdone()">Fechar mercado e escalar →</button>')+'</section>'}
/* ---------- campeonato ---------- */
function teamStr(pt,style){const sl=slotsOf(pt),xs=sl.map((s,k)=>{const x=pt.xi[k];const pn=x?pen(s,x):0;return {s,r:x?(pn>=99?x.r-25:x.r-pn):38}});const by=sec=>xs.filter(x=>SEC[x.s]===sec||(S.cfg.size===11&&K().POS[x.s]===sec[0]));
 const avg=a=>a.length?a.reduce((t,x)=>t+x.r,0)/a.length:45,g=xs[0].r;
 let att,def;if(S.cfg.size===5){att=avg(xs.slice(1).filter(x=>x.s!=='DEF'))*.75+avg(xs.slice(1))*.25;def=g*.4+avg(xs.slice(1).filter(x=>x.s!=='ATA'))*.6}
 else{const P=K().POS,a=xs.filter(x=>'MF'.includes(P[x.s])),d=xs.filter(x=>'GD'.includes(P[x.s])||x.s==='VOL');att=avg(a);def=avg(d)}
 const st=style==='Ofensivo'?[2.5,-2.5]:style==='Defensivo'?[-2.5,2.5]:[0,0];return {att:(att||50)+st[0],def:(def||50)+st[1],ovr:Math.round(avg(xs))}}
function lam(a,b){const base=S.cfg.size===5?1.9:1.3;return Math.max(base*.18,Math.min(base*2.6,base*Math.exp((a.att-b.def)/16)))}
/* 1.10 — tática de jogo (não mexe na formação): como ataca e como marca. Cada ataque depende dos jogadores das vagas certas
   e rende mais ou menos contra cada marcação; a marcação muda a sua defesa e o seu ataque. É um duelo: dá para ler o rival e mudar no intervalo. */
const ATQ=[['lat','Pelas laterais','Laterais, alas e pontas cruzam e vão à linha de fundo. Rende contra bloco baixo.'],['meio','Toque pelo meio','Posse e tabelas com os meias. Rende contra bloco médio, sofre com pressão alta.'],['longa','Bola longa','Lançamento direto para o centroavante. Rende contra pressão alta, morre no bloco baixo.'],['contra','Contra-ataque','Espera e sai rápido com pontas e centroavante. Mata quem pressiona alto.']];
const MAR=[['alta','Pressão alta','Rouba no campo do rival e ataca mais; deixa espaço nas costas.'],['media','Bloco médio','Equilíbrio: nada sobra, nada falta.'],['baixa','Bloco baixo','Fecha a área e o meio; ataca bem menos.']];
const MX={lat:{alta:1,media:1.04,baixa:1.18},meio:{alta:.82,media:1.12,baixa:.9},longa:{alta:1.2,media:.97,baixa:.84},contra:{alta:1.22,media:1,baixa:.78}};
const TN=Object.fromEntries([...ATQ,...MAR].map(x=>[x[0],x[1]]));
function tq(pt,plan){const sl=slotsOf(pt),v=[];sl.forEach((s,k)=>{const x=pt.xi[k];v.push({s,r:x?x.r-Math.min(25,pen(s,x)):38})});const A=f=>{const a=v.filter(f);return a.length?a.reduce((t,x)=>t+x.r,0)/a.length:null};
 const W=S.cfg.size===5?{lat:['MEI','ATA'],meio:['MEI'],longa:['ATA'],contra:['ATA'],sup:['DEF','MEI']}:{lat:['LD','LE','MD','ME','PD','PE'],meio:['VOL','MC','MEI'],longa:['CA'],contra:['PD','PE','CA'],sup:['ZAG','GOL','VOL']};
 const main=A(x=>W[plan].includes(x.s)),fin=A(x=>S.cfg.size===5?x.s==='ATA':x.s==='CA'||x.s==='PD'||x.s==='PE'),sup=A(x=>W.sup.includes(x.s)),all=A(x=>x.s!=='GOL'&&x.s!=='DEF'&&!['ZAG','LD','LE'].includes(x.s))||50;
 const m=main==null?all-5:main,f=fin==null?all-3:fin;return plan==='longa'?m*.6+(sup??all)*.15+f*.25:plan==='contra'?m*.7+(sup??all)*.3:m*.6+f*.4}
function tac(pt){return pt.tac||(pt.tac={a:'meio',m:'media'})}
function strT(pt,opp){const b=teamStr(pt,'Equilibrado'),t=tac(pt),o=tac(opp);let att=tq(pt,t.a)+(t.m==='alta'?2:t.m==='baixa'?-5:0),def=b.def+(t.m==='baixa'?3:t.m==='alta'?-1:0);
 /* variante: volante a mais protege a defesa; meia/ponta a mais dá ataque (além de quem joga em cada vaga) */
 if(S.cfg.size===11){const sl=slotsOf(pt),eq=K().FORMS[fkey(pt)[0]]||sl,n=(L,cs)=>L.filter(x=>cs.includes(x)).length,AT=['MEI','PD','PE','CA'];def+=1.5*(n(sl,['VOL'])-n(eq,['VOL']));att+=1.5*(n(sl,AT)-n(eq,AT))}return {att,def,mx:MX[t.a][o.m]}}
function lamT(A,B){const base=S.cfg.size===5?1.9:1.3;return Math.max(base*.15,Math.min(base*2.8,base*Math.exp((A.att-B.def)/16)*A.mx))}
/* bots: escolhem o ataque que os jogadores deles fazem melhor e, no intervalo, respondem ao que o rival está fazendo */
function botTac(pt){const best=ATQ.map(x=>[x[0],tq(pt,x[0])]).sort((a,b)=>b[1]-a[1]);pt.tac={a:Math.random()<.7?best[0][0]:best[1][0],m:pick(['alta','media','media','baixa'])}}
function botAdjust(pt,opp,losing){const o=tac(opp);if(!losing&&Math.random()<.6)return;const ma=Object.entries(MX[o.a]).sort((a,b)=>a[1]-b[1])[0][0];
 const aa=ATQ.map(x=>[x[0],tq(pt,x[0])*MX[x[0]][o.m]]).sort((a,b)=>b[1]-a[1])[0][0];pt.tac={a:Math.random()<.75?aa:tac(pt).a,m:Math.random()<.7?ma:tac(pt).m}}
function pois(l){let L=Math.exp(-l),k=0,p=1;do{k++;p*=Math.random()}while(p>L);return k-1}
function quick(a,b){const pa=S.parts[a],pb=S.parts[b];if(!pa.me)botTac(pa);if(!pb.me)botTac(pb);const A=strT(pa,pb),B=strT(pb,pa);return [pois(lamT(A,B)),pois(lamT(B,A))]}
/* 1.10: disputa de pênaltis cobrança por cobrança (5 alternadas e depois uma a uma) */
function shoot(a,b){const tk=i=>S.parts[i].xi.filter(x=>x&&x.g!=='G').sort((x,y)=>('FMD'.indexOf(x.g)-'FMD'.indexOf(y.g))||y.r-x.r),gk=i=>(S.parts[i].xi.find(x=>x&&x.g==='G')||{r:60}).r;
 const T=[tk(a),tk(b)],G=[gk(b),gk(a)],K=[],sc=[0,0];let n=0;const done=()=>{const r=Math.floor(n/2),ka=Math.ceil(n/2),kb=Math.floor(n/2);if(n<10){const la=5-ka,lb=5-kb;return sc[0]>sc[1]+lb||sc[1]>sc[0]+la}return n%2===0&&sc[0]!==sc[1]};
 while(!done()&&n<40){const s=n%2,L=T[s],x=L[Math.floor(n/2)%Math.max(1,L.length)]||{n:'—',r:60},p=Math.max(.55,Math.min(.9,.74+(x.r-G[s])/250)),ok=Math.random()<p;if(ok)sc[s]++;K.push([s,x.n,ok]);n++}return {K,sc}}
function pens(n){let a=0,b=0;for(let i=0;i<n;i++){if(Math.random()<.74)a++;if(Math.random()<.74)b++}while(a===b){if(Math.random()<.74)a++;if(Math.random()<.74)b++}return [a,b]}
function makeFixtures(){const n=S.parts.length,ids=S.parts.map((_,i)=>i),rr=[];const arr=n%2?[...ids,-1]:ids.slice();const R=arr.length-1;
 for(let r=0;r<R;r++){const round=[];for(let i=0;i<arr.length/2;i++){const a=arr[i],b=arr[arr.length-1-i];if(a>=0&&b>=0)round.push(r%2?[b,a]:[a,b])}rr.push(round);arr.splice(1,0,arr.pop())}
 return rr}
function startCup(){S.phase='cup';S.parts.forEach(pt=>{pt.p=0;pt.w=0;pt.d=0;pt.l=0;pt.gf=0;pt.ga=0;pt.style=pt.style||'Equilibrado'});const f=S.cfg.format;
 S.rounds=[];if(f!=='mata'){const rr=makeFixtures();S.rounds=f==='liga'?[...rr,...rr.map(r=>r.map(([a,b])=>[b,a]))]:rr;S.rounds=S.rounds.map((r,i)=>({label:'Rodada '+(i+1),games:r,ko:false}))}
 S.ri=0;S.koPending=f!=='liga';S.played=[];playRound()}
function bracket(seeds){let s=seeds.slice();const games=[];while(s.length>1){games.push([s.shift(),s.pop()])}return games}
function koRound(){const f=S.cfg.format;let alive=S.alive;if(!alive){const tab=table();alive=f==='mata'?tab.map(t=>t.i):tab.slice(0,S.parts.length>=6?4:2).map(t=>t.i);if(f==='mata'){let p=1;while(p*2<=alive.length)p*=2;alive=alive.slice(0,Math.max(2,p))}}S.alive=alive;
 if(alive.length===1){S.champ=alive[0];return finish()}
 const games=bracket(alive),label=alive.length===2?'Final':alive.length===4?'Semifinal':alive.length===8?'Quartas':'Mata-mata';S.rounds.push({label,games,ko:true});playRound()}
function playRound(){const R=S.rounds[S.ri];if(!R){if(S.koPending)return koRound();S.champ=table()[0].i;return finish()}
 const mine=R.games.findIndex(([a,b])=>a===0||b===0);
 R.res=R.games.map(([a,b],k)=>{if(k===mine)return null;const [x,y]=quick(a,b);let pz=null;if(R.ko&&x===y)pz=shoot(a,b).sc;return [x,y,pz,gl(a,x,b,y)]});
 /* sem jogo seu nesta rodada (eliminado, folga): você assiste ao jogo que quiser ou só vê os resultados */
 const gi=mine>=0?mine:(S.watch==='fast'?-1:(S.watchG!=null&&S.watchG<R.games.length?S.watchG:0));
 if(gi>=0){const [a,b]=R.games[gi];if(mine<0){R.res[gi]=null}const pa=S.parts[a],pb=S.parts[b];if(!pa.me)botTac(pa);if(!pb.me)botTac(pb);
  S.live={ri:S.ri,gi,min:0,score:[0,0],ev:[],a,b,spec:mine<0,pre:mine>=0};S.speed=S.speed||1;draw();clearInterval(MT);if(mine<0)MT=setInterval(liveTick,Math.round(140/S.speed))}
 else{applyRound();S.ri++;draw();setTimeout(playRound,700)}}
function liveTick(){const L=S.live;if(!L||L.ht||L.pre)return;const k=S.cfg.size===5?40:90;
 if(L.pk){/* pênaltis ao vivo: uma cobrança a cada poucos passos */L.pkt=(L.pkt||0)+1;if(L.pkt%6)return;L.pki++;if(L.pki>=L.pk.K.length){clearInterval(MT);const R=S.rounds[L.ri];R.res[L.gi]=[L.score[0],L.score[1],L.pk.sc,evg(L)];L.done=true;applyRound();draw();return}paintLive();return}
 L.min+=1;const pa=S.parts[L.a],pb=S.parts[L.b],A=strT(pa,pb),B=strT(pb,pa);
 if(Math.random()<lamT(A,B)/k){L.score[0]++;L.ev.unshift([L.min,L.a,scorer(L.a)])}if(Math.random()<lamT(B,A)/k){L.score[1]++;L.ev.unshift([L.min,L.b,scorer(L.b)])}
 if(L.min===Math.floor(k/2)&&!L.htDone){L.ht=true;L.htDone=true;clearInterval(MT);
  [[pa,pb,L.score[0]<L.score[1]],[pb,pa,L.score[1]<L.score[0]]].forEach(([x,y,los])=>{if(!x.me){const o=JSON.stringify(tac(x));botAdjust(x,y,los);if(JSON.stringify(tac(x))!==o)L.ev.unshift([L.min,-1,x.name+' muda: '+TN[tac(x).a]+' · '+TN[tac(x).m]])}});draw();return}
 if(L.min>=k){const R=S.rounds[L.ri];if(R.ko&&L.score[0]===L.score[1]){L.pk=shoot(L.a,L.b);L.pki=0;L.ev.unshift([L.min,-1,'Empate: vamos para os pênaltis']);draw();return}
  clearInterval(MT);R.res[L.gi]=[L.score[0],L.score[1],null,evg(L)];L.done=true;applyRound();draw();return}paintLive()}
function scorer(i){const xi=S.parts[i].xi.filter(Boolean),w=xi.map(x=>x.g==='F'?5:x.g==='M'?2.5:x.g==='D'?.8:0),t=w.reduce((a,b)=>a+b,0);let r=Math.random()*t;for(let k=0;k<xi.length;k++){r-=w[k];if(r<=0)return xi[k].n}return xi[0]?.n||'—'}
/* 2.0.19 — gols, assistências e notas: cada resultado guarda quem marcou ([time,nome]); assistências e notas saem de um sorteio com semente da sala, então todo mundo vê os mesmos números */
function gl(a,x,b,y){const o=[];for(let i=0;i<x;i++)o.push([a,scorer(a)]);for(let i=0;i<y;i++)o.push([b,scorer(b)]);return o}
function evg(L){return L.ev.filter(e=>e[1]>=0).map(e=>[e[1],e[2]]).reverse()}
function hsh(t){let h=2166136261;for(const c of String(t))h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0}
function mlb(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function pstats(){const seed=(S.on&&S.on.st&&S.on.st.code)||(S.sseed??=String(Math.random()).slice(2,10)),P={};
 (S.rounds||[]).forEach((R,ri)=>{if(!R.res)return;R.games.forEach(([a,b],gi)=>{const r=R.res[gi];if(!r)return;const rng=mlb(hsh(seed+'|'+ri+'|'+gi)),sc=Array.isArray(r[3])?r[3]:[];
  [[a,r[0],r[1]],[b,r[1],r[0]]].forEach(([i,gf,ga])=>{const pt=S.parts[i];if(!pt||!pt.xi)return;const xi=pt.xi.filter(Boolean);if(!xi.length)return;const g={},as={};
   sc.filter(e=>e[0]===i).forEach(([,n])=>{g[n]=(g[n]||0)+1;if(rng()<.72){const c=xi.filter(x=>x.n!==n),w=c.map(x=>x.g==='M'?4:x.g==='F'?3:x.g==='D'?1.5:.1),t=w.reduce((p,q)=>p+q,0);let z=rng()*t;for(let k=0;k<c.length;k++){z-=w[k];if(z<=0){as[c[k].n]=(as[c[k].n]||0)+1;break}}}});
   xi.forEach(x=>{const o=P[i+'|'+x.n]??={i,n:x.n,t:x.t,pos:x.g,g:0,a:0,j:0,ns:0,cs:0},df=x.g==='G'||x.g==='D';let nt=6.1+(gf>ga?.5:gf<ga?-.45:0)+(g[x.n]||0)+(as[x.n]||0)*.6+(df&&ga===0?.7:0)-(df?Math.max(0,ga-1)*.3:0)+(x.r-75)*.03+(rng()-.5)*.9;
    nt=Math.max(3,Math.min(10,nt));o.g+=g[x.n]||0;o.a+=as[x.n]||0;o.j++;o.ns+=nt;if(x.g==='G'&&ga===0)o.cs++})})})});
 return Object.values(P).map(o=>({...o,nota:o.j?o.ns/o.j:0}))}
function awards(){const L=pstats();if(!L.length)return null;const mj=Math.max(1,Math.ceil(Math.max(...L.map(o=>o.j))/2)),q=L.filter(o=>o.j>=mj),f=v=>v.toFixed(1).replace('.',',');
 const art=L.slice().sort((a,b)=>b.g-a.g||b.a-a.a||b.nota-a.nota)[0],gar=L.slice().sort((a,b)=>b.a-a.a||b.g-a.g)[0],cra=q.slice().sort((a,b)=>b.nota-a.nota)[0],gk=q.filter(o=>o.pos==='G').sort((a,b)=>b.cs-a.cs||b.nota-a.nota)[0];
 return {L,art,gar,cra,gk,f}}
function topScorers(n){return pstats().filter(o=>o.g).sort((a,b)=>b.g-a.g||b.a-a.a).slice(0,n)}
function statsBox(){const T=topScorers(5);if(!T.length)return '';return '<div class="as110"><b>Artilharia</b>'+T.map(o=>'<span class="'+(o.i===0?'me':'')+'"><em>'+esc(o.n)+'</em><small>'+esc(nm(o.i))+'</small><strong>'+o.g+'</strong></span>').join('')+'</div>'}
function awardsHtml(){const A=awards();if(!A)return '';const {L,art,gar,cra,gk,f}=A,who=o=>esc(o.n)+'<span>'+esc(S.parts[o.i].me?'seu time':S.parts[o.i].name)+'</span>';
 const mine=L.filter(o=>o.i===0).sort((a,b)=>b.nota-a.nota);
 return '<div class="aw110 aw2110">'+(art&&art.g?'<div><small>ARTILHEIRO</small><b>'+who(art)+'</b><span>'+art.g+' gol'+(art.g>1?'s':'')+' em '+art.j+' jogo'+(art.j>1?'s':'')+'</span></div>':'')+(gar&&gar.a?'<div><small>GARÇOM</small><b>'+who(gar)+'</b><span>'+gar.a+' assistência'+(gar.a>1?'s':'')+'</span></div>':'')+
  (cra?'<div><small>CRAQUE DO CAMPEONATO</small><b>'+who(cra)+'</b><span>nota média '+f(cra.nota)+'</span></div>':'')+(gk?'<div><small>MELHOR GOLEIRO</small><b>'+who(gk)+'</b><span>'+gk.cs+' jogo'+(gk.cs===1?'':'s')+' sem sofrer gol · nota '+f(gk.nota)+'</span></div>':'')+'</div>'+
  (mine.length?'<div class="ms110"><b>Seu time no campeonato</b><table><thead><tr><th>Jogador</th><th>J</th><th>G</th><th>A</th><th>Nota</th></tr></thead><tbody>'+mine.map(o=>'<tr><td>'+esc(o.n)+'</td><td>'+o.j+'</td><td>'+(o.g||'–')+'</td><td>'+(o.a||'–')+'</td><td class="'+(o.nota>=7.5?'hi':o.nota<5.5?'lo':'')+'">'+f(o.nota)+'</td></tr>').join('')+'</tbody></table></div>':'')}
function applyRound(){const R=S.rounds[S.ri];R.games.forEach(([a,b],k)=>{const res=R.res[k];if(!res)return;const [x,y,pz]=res,A=S.parts[a],B=S.parts[b];
 if(!R.ko){A.gf+=x;A.ga+=y;B.gf+=y;B.ga+=x;if(x>y){A.p+=3;A.w++;B.l++}else if(y>x){B.p+=3;B.w++;A.l++}else{A.p++;B.p++;A.d++;B.d++}}
 else{const aw=x>y||(x===y&&pz&&pz[0]>pz[1]);S.alive=S.alive.filter(t=>t!==(aw?b:a))}});R.done=true}
function nextAfterLive(){const L=S.live;if(L&&!L.done){/* espectador pulando: resolve na hora */clearInterval(MT);const R=S.rounds[L.ri];const [x,y]=quick(L.a,L.b);R.res[L.gi]=[x,y,R.ko&&x===y?shoot(L.a,L.b).sc:null,gl(L.a,x,L.b,y)];applyRound()}S.live=null;S.ri++;playRound()}
function table(){return S.parts.map((pt,i)=>({i,name:pt.me?'Você':pt.name,me:!!pt.me,p:pt.p||0,w:pt.w||0,d:pt.d||0,l:pt.l||0,sg:(pt.gf||0)-(pt.ga||0),gf:pt.gf||0})).sort((a,b)=>b.p-a.p||b.sg-a.sg||b.gf-a.gf)}
function finish(){clearInterval(MT);S.phase='done';try{if(window.MG230)MG230.rec('s100',{r:S.champ===0?'w':'l',on:typeof mode!=='undefined'&&mode==='on'})}catch(e){}const st=load(),r=st[S.cfg.league]??={played:0,wins:0};r.played++;if(S.champ===0)r.wins++;saveR(st);
 const eff=S.parts.map((pt,i)=>({i,v:teamStr(pt).ovr/Math.max(1,100-pt.budget)})).sort((a,b)=>b.v-a.v);S.bestSpender=eff[0].i;
 const buys=S.parts.flatMap((pt,i)=>pt.xi.filter(Boolean).map(x=>({...x,by:i}))).sort((a,b)=>(b.r/Math.max(1,b.paid))-(a.r/Math.max(1,a.paid)));S.steal=buys[0];rec('bot');draw()}
/* 2.0.18 — histórico das campanhas (contra bots e online), guardado só neste aparelho */
const HK='sacas.leilao100.hist';
const hLoad=()=>{try{const h=JSON.parse(localStorage.getItem(HK)||'[]');return Array.isArray(h)?h:[]}catch(e){return []}};
function campaign(){const R=S.rounds||[],ko=R.filter(r=>r.ko&&r.games.some(g=>g.includes(0)));if(S.champ===0)return {res:'Campeão',pos:1};
 const last=ko[ko.length-1];if(last){if(last.label==='Final')return {res:'Vice',pos:2};return {res:'Caiu: '+last.label,pos:null}}
 const t=table(),i=t.findIndex(x=>x.i===0);if(S.cfg.format==='ambos')return {res:(i+1)+'º na tabela, fora do mata-mata',pos:i+1};return {res:(i+1)+'º de '+t.length,pos:i+1}}
function rec(mode,id){try{const me=S.parts&&S.parts[0];if(!me||!me.xi)return;const H=hLoad();if(id&&H.some(h=>h.id===id))return;
 const xs=me.xi.filter(Boolean),paid=xs.filter(x=>x.paid>0).sort((a,b)=>(b.r/b.paid)-(a.r/a.paid))[0],star=xs.slice().sort((a,b)=>b.r-a.r)[0],c=campaign();
 let tsc=null;try{const m=pstats().filter(o=>o.i===0&&o.g).sort((a,b)=>b.g-a.g)[0];if(m)tsc={n:m.n,g:m.g}}catch(e){}
 H.unshift({id:id||null,d:Date.now(),tsc,on:mode==='on'?1:0,lg:S.cfg.league,sz:S.cfg.size,n:S.parts.length,champ:S.champ===0?1:0,res:c.res,pos:c.pos,ovr:teamStr(me).ovr,spent:100-me.budget,
  buy:paid?{n:paid.n,r:paid.r,p:paid.paid}:null,star:star?{n:star.n,r:star.r}:null});localStorage.setItem(HK,JSON.stringify(H.slice(0,60)))}catch(e){}}
function histHtml(){const H=hLoad();if(!H.length)return '<div class="hi110"><h3>Seu histórico</h3><p class="hs090">As campanhas terminadas aparecem aqui, contra bots e online. Fica guardado só neste aparelho.</p></div>';
 const lg=k=>(LEAGUES.find(l=>l.k===k)||{n:k}).n,dt=t=>{const d=new Date(t);return String(d.getDate()).padStart(2,'0')+'/'+String(d.getMonth()+1).padStart(2,'0')};
 const tit=H.filter(h=>h.champ).length,best=H.slice().sort((a,b)=>(a.pos||99)-(b.pos||99)||b.n-a.n||b.ovr-a.ovr)[0],steal=H.filter(h=>h.buy).sort((a,b)=>(b.buy.r/b.buy.p)-(a.buy.r/a.buy.p))[0],top=H.slice().sort((a,b)=>b.ovr-a.ovr)[0];
 const byL={};H.forEach(h=>{const x=byL[h.lg]??={c:0,t:0};x.c++;x.t+=h.champ});
 const card=(k,v,d)=>'<div><small>'+k+'</small><b>'+v+'</b>'+(d?'<em>'+d+'</em>':'')+'</div>';
 return '<div class="hi110"><h3>Seu histórico</h3><div class="hk110">'+card('Campanhas',H.length,H.filter(h=>h.on).length+' online')+card('Títulos',tit,H.length?Math.round(tit*100/H.length)+'% das campanhas':'')+
  card('Melhor elenco',top.ovr+' de overall',esc(lg(top.lg))+' · '+dt(top.d))+(steal?card('Maior pechincha',esc(steal.buy.n),steal.buy.r+' de overall por R$ '+steal.buy.p):'')+card('Melhor campanha',esc(best.res),esc(lg(best.lg))+' · '+best.n+' técnicos')+'</div>'+
  '<div class="hl110">'+Object.entries(byL).sort((a,b)=>b[1].t-a[1].t||b[1].c-a[1].c).map(([k,x])=>'<span><b>'+esc(lg(k))+'</b> '+x.t+' título'+(x.t===1?'':'s')+' em '+x.c+'</span>').join('')+'</div>'+
  '<table class="ht110"><thead><tr><th>Data</th><th>Campeonato</th><th>Resultado</th><th>Overall</th><th>Gasto</th><th></th></tr></thead><tbody>'+H.slice(0,8).map(h=>'<tr class="'+(h.champ?'ch':'')+'"><td>'+dt(h.d)+'</td><td>'+esc(lg(h.lg))+' · '+h.sz+'</td><td>'+esc(h.res)+'</td><td>'+h.ovr+'</td><td>R$ '+h.spent+'</td><td>'+(h.on?'online':'bots')+'</td></tr>').join('')+'</tbody></table>'+
  '<p class="hs090">Guardado só neste aparelho; as últimas 60 campanhas.</p></div>'}
/* ---------- telas ---------- */
const ini=n=>String(n).split(/\s+/).filter(Boolean).slice(0,2).map(x=>x[0]).join('').toUpperCase();
/* 1.6 — fotos pela regra do Paulo: só as revisadas (rosto, atual, no clube atual: PHOTO150 do Sacasfoot); sem foto aprovada, silhueta limpa. */
let P150,U150,OK150,DR150;const p150=()=>{if(P150)return;P150=window.PHOTO150||{};U150=P150.url||{};OK150=new Set(String(P150.espn||'').split(','));DR150=new Set((P150.drop||[]).map(String))},espnId=u=>{const m=String(u||'').match(/\/full\/(\d+)\.png/);return m&&m[1]};
const SIL='<svg class="sil110" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="25" r="12"/><path d="M8 64c0-14 10-22 24-22s24 8 24 22z"/></svg>';
/* fotos com defeito vistas no Leilão (Renan Lodi: recorte só da camisa) */
const DROPL=new Set([]);
const photoUrl=p=>{p150();const id=espnId(p.ph);if(!id||DR150.has(id)||DROPL.has(id))return '';const ph7=window.PHOTO170&&PHOTO170[id];if(ph7)return 'data:image/webp;base64,'+ph7;if(U150[id])return U150[id];
 const PK=window.PACK170;if(PK){if(PK.P[id])return 'data:image/webp;base64,'+PK.P[id];try{const lg=S&&S.cfg&&S.cfg.league;if(lg&&lg!=='bra')PK.load(lg)}catch(e){}}
 return (window.PHOTOTS160||{})[id]||(OK150.has(id)?p.ph:'')};
const photo=(p,cls)=>{const u=photoUrl(p);return '<span class="ph110 '+(cls||'')+'">'+SIL+(u?'<img src="'+esc(u)+'" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.remove()">':'')+'</span>'};
/* escudo do clube: o mesmo do Sacasfoot para o Brasil; ligas do mundo pela base de ligas */
let CR110=null;const crestUrl=n=>{try{const v=typeof crestSource54==='function'?crestSource54(n,false):'';if(v)return v}catch(e){}
 try{if(!CR110&&typeof WORLD23!=='undefined'&&WORLD23){CR110={};(WORLD23.leagues||[]).forEach(l=>(l.teams||[]).forEach(t=>{if(t.logo){CR110[t.name]=t.logo;if(t.short)CR110[t.short]=t.logo}}))}}catch(e){}return CR110&&CR110[n]||''};
const crestI=n=>{const u=crestUrl(n);return u?'<img class="cr110" src="'+esc(u)+'" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.remove()">':''};

const hideR=()=>S.cfg.overall==='hide'&&S.phase!=='done';
function pitch(pt,big,mine){const sl=slotsOf(pt),pos=S.cfg.size===5?L5[pt.form]:K().posOf(sl,pt.style||'Equilibrado');
 return '<div class="pt089 pv091 lp110'+(big?' big':'')+(mine||big?' mov':'')+'">'+K().MARK+sl.map((s,k)=>{const x=pt.xi[k];return '<span class="sl110'+(x?' on':'')+(x&&pen(s,x)?(pen(s,x)<=6?' py':' pr'):'')+'" data-k="'+k+'" style="left:'+pos[k][0]+'%;top:'+pos[k][1]+'%">'+(x?photo(x,'sm')+'<b>'+esc(x.n.split(' ').slice(-1)[0]).slice(0,11)+'</b>'+(hideR()?'':'<i>'+x.r+'</i>'):'<em>+</em><small>'+s+'</small>')+'</span>'}).join('')+'</div>'}
const formsRow=(pt,act)=>'<div class="fm110">'+Object.keys(S.cfg.size===5?F5:K().FORMS).map(f=>'<button class="'+(fkey(pt)[0]===f?'on':'')+'" onclick="'+act+'(\''+f+'\')">'+f+(F5N[f]&&S.cfg.size===5?'<small>'+F5N[f]+'</small>':'')+'</button>').join('')+'</div>';
function phases(){const P=[['setup','Sala'],['auction','Leilão'],['market','Mercado'],['lineup','Escalação'],['cup','Campeonato']],cur=S.phase==='done'?'cup':S.phase==='lobby'?'setup':S.phase,ix=P.findIndex(x=>x[0]===cur);return '<div class="ph110s">'+P.map(([k,n],i)=>'<span class="'+(i<ix?'ok':i===ix?'on':'')+'">'+(i<ix?'✓ ':'')+n+'</span>').join('')+'</div>'}
function setup(){const c=S.cfg,st=load(),seg=(k,list)=>'<div class="sg110">'+list.map(([v,n,d])=>'<button class="'+(c[k]===v?'on':'')+'" onclick="s100.o(\''+k+'\','+(typeof v==='number'?v:"'"+v+"'")+')"><b>'+n+'</b>'+(d?'<small>'+d+'</small>':'')+'</button>').join('')+'</div>';
 const step=(k,min,max,lab,help)=>'<div class="st110"><div><b>'+lab+'</b><small>'+help+'</small></div><div class="sp110"><button onclick="s100.o(\''+k+'\','+Math.max(min,c[k]-1)+')" aria-label="Menos">−</button><strong>'+c[k]+'</strong><button onclick="s100.o(\''+k+'\','+Math.min(max,c[k]+1)+')" aria-label="Mais">+</button></div></div>';
 const n=c.bots+1,lots=nLots(c),rounds=c.format==='liga'?(n%2?n:n-1)*2:c.format==='mata'?Math.ceil(Math.log2(n)):(n%2?n:n-1)+(n>=6?2:1);
 return '<section class="le110">'+'<div class="lh110"><button class="bk089" onclick="s100.exit()">← Início</button><div><small class="ey091">MINIGAME</small><h1 class="lg090">Leilão</h1><p>Cada técnico entra com R$ 100. Os jogadores vão a leilão um por vez, por 10 segundos; quem dá o maior lance leva. O que sobrar no bolso não vale nada no campeonato.</p></div></div>'+ON.tabs()+
 '<div class="sg110wrap"><div class="cl110"><h3>Campeonato</h3><div class="lg110">'+LEAGUES.map(l=>{const r=st[l.k];return '<button class="'+(c.league===l.k?'on':'')+'" style="--c:'+l.c+'" onclick="s100.o(\'league\',\''+l.k+'\')"><b>'+l.n+'</b><small>'+l.d+(r?' · '+r.wins+' título(s)':'')+'</small></button>'}).join('')+'</div>'+
 '<h3>Tamanho do time</h3>'+seg('size',[[5,'5 em campo','Um goleiro e quatro de linha. Leilão rápido.'],[11,'11 em campo','Time completo, leilão mais longo.']])+
 '<h3>Formato</h3>'+seg('format',[['liga','Pontos corridos','Todos contra todos, ida e volta.'],['mata','Mata-mata','Perdeu, está fora. Empate: 5 pênaltis e, se seguir igual, alternadas.'],['ambos','Pontos corridos + mata-mata','Primeiro a tabela, depois os melhores decidem.']])+
 step('bots',MINT[c.format]-1,19,'Bots adversários','Você contra '+c.bots+' bot'+(c.bots>1?'s':'')+'. '+({liga:'Pontos corridos pede no mínimo 4 técnicos.',ambos:'Pontos corridos + mata-mata pede no mínimo 6 técnicos.',mata:'Mata-mata a partir de 2 técnicos.'})[c.format]+'')+'<h3>Mercado depois do leilão</h3>'+seg('market',[['sim','Sim','Compre as sobras do leilão direto e proponha trocas aos rivais'],['nao','Não','Vai direto para a escalação']])+'<h3>Overall dos jogadores</h3>'+seg('overall',[['show','À mostra','Todo mundo vê a nota'],['hide','Escondido','Leilão no olho: as notas só aparecem no fim']])+
 '<h3>Sua formação</h3><p class="hs090">Fica fixa do leilão ao fim do campeonato. Durante os jogos você muda a tática (como ataca e como marca), não a formação.</p>'+formsRow({form:c.form},'s100.of')+(c.size===11?'<h3>Variante</h3>'+seg('style',[['Defensivo','Defensiva','Um volante a mais'],['Equilibrado','Equilibrada','A formação clássica'],['Ofensivo','Ofensiva','Meias e pontas no lugar de volante']])+'<div class="fp110">'+pitch({form:c.form,style:c.style||'Equilibrado',xi:[]})+'</div>':'')+'</div>'+
 '<div class="rs110"><b>Sua sala</b>'+[['Campeonato',LEAGUES.find(l=>l.k===c.league).n],['Time',c.size+' em campo'],['Formato',{liga:'Pontos corridos',mata:'Mata-mata',ambos:'Pontos corridos + mata-mata'}[c.format]],['Técnicos',n+' (você + '+c.bots+' bot'+(c.bots>1?'s':'')+')'],['Campeonato','~'+rounds+' rodadas']].map(([a,b])=>'<span><small>'+a+'</small><em>'+esc(b)+'</em></span>').join('')+
 (S.loading?'<p class="hs090">Carregando elencos…</p>':'')+'<button class="go089" onclick="s100.start()">Começar leilão</button></div></div>'+histHtml()+'</section>'}
function oppCard(pt,i){const L=S.lot;return '<div class="op110'+(L&&L.leader===i?' lead':'')+'"><div class="oph110"><b>'+esc(pt.name)+'</b><span>R$ '+pt.budget+'</span></div><div class="opx110">'+slotsOf(pt).map((s,k)=>{const x=pt.xi[k];return '<i class="'+(x?'on':'')+'" title="'+(x?esc(x.n):s)+'">'+(x?esc(ini(x.n)):s[0])+'</i>'}).join('')+'</div><small>'+(slotsOf(pt).length-left(pt))+'/'+slotsOf(pt).length+(L&&L.leader===i?' · lidera com R$ '+L.price:L&&L.out.has(i)?' · passou':'')+'</small></div>'}
function auction(){const me=S.parts[0];return '<section class="le110 au110">'+phases()+'<div class="ah110"><b>Jogador <span id="lix110">'+S.li+'</span></b><span class="ln110">'+esc(LEAGUES.find(l=>l.k===S.cfg.league).n)+' · '+S.cfg.size+' em campo</span></div>'+
 '<div class="ag110"><div class="mine110"><div class="mh110"><b>Você</b><span>R$ '+me.budget+'</span></div><small>R$ '+me.budget+' para '+left(me)+' vaga'+(left(me)===1?'':'s')+(left(me)?' · média de R$ '+Math.floor(me.budget/Math.max(1,left(me)))+' por vaga':'')+'</small>'+pitch(me,false,true)+(S.hint?'<p class="hn110 ht110">'+esc(S.hint)+' entrou na vaga mais parecida. Toque nele e depois na vaga onde quer que ele jogue.</p>':'')+'<p class="hs090 fx110">'+esc(fkey(me)[0])+(S.cfg.size===11?' · '+({Defensivo:'defensiva',Equilibrado:'equilibrada',Ofensivo:'ofensiva'})[me.style||'Equilibrado']:'')+' · formação fixa</p></div>'+
 '<div class="lot110" id="lot110"></div><div class="ops110">'+S.parts.slice(1).map((pt,i)=>oppCard(pt,i+1)).join('')+'</div></div></section>'}
function lotHtml(){const L=S.lot;if(!L)return '';const p=L.p,me=S.parts[0],left_=Math.max(0,(L.end-Date.now())/1000),secs_=Math.ceil(left_),mx=maxBid(me),can=!L.sold&&!L.out.has(0)&&open(me,p).length&&mx>L.price;
 const call=L.sold?(L.res||'Vendido'):secs_<=1?'Dou-lhe três…':secs_<=2?'Dou-lhe duas…':secs_<=3?'Dou-lhe uma…':'segundos';
 const ring=Math.max(0,Math.min(1,left_/10));
 return '<div class="tm110"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="52" class="bg"/><circle cx="60" cy="60" r="52" class="fg'+(secs_<=3?' hot':'')+'" style="stroke-dashoffset:'+(327*(1-ring)).toFixed(1)+'"/></svg><div><strong>'+(L.sold?'✓':String(secs_).padStart(2,'0'))+'</strong><small>'+esc(call)+'</small></div></div>'+
 '<div class="pc110">'+photo(p,'big')+'<div class="pci110">'+(hideR()?'<span class="nt110">? <small>NOTA</small></span>':'<span class="nt110">'+p.r+' <small>NOTA</small></span>')+'<h3>'+esc(p.n)+'</h3><p>'+esc(posTxt(p))+', '+crestI(p.t)+esc(p.t)+(p.age?' · '+p.age+' anos':'')+'</p><div class="chips110">'+(S.cfg.size===11&&p.g!=='G'?natPos(p).map(c=>'<span>'+c+'</span>').join('')+(p._gen?'<span>setor</span>':''):[...secs(p)].map(g=>'<span>'+({G:'GOLEIRO',D:'DEFENSOR',M:'MEIO-CAMPISTA',F:'ATACANTE'})[g]+'</span>').join(''))+'</div></div></div>'+
 '<div class="bl110">'+(L.log.length?L.log.map(([i,v],k)=>'<div class="'+(k===0?'top':'')+'"><span>'+(i===0?'Você':esc(S.parts[i].name))+(k===0?' lidera':'')+'</span><b>R$ '+v+'</b></div>').join(''):'<div><span>Lance inicial</span><b>R$ 1</b></div>')+'</div>'+
 (L.sold?'':(can?'<form class="bf110" onsubmit="event.preventDefault();s100.bid(+this.v.value)"><label><span>R$</span><input id="bv110" name="v" type="number" inputmode="numeric" min="'+(L.price+1)+'" max="'+mx+'" placeholder="'+(L.price+1)+'" aria-label="Valor do lance"></label><button class="primary">Dar lance</button></form>'+
  '<div class="bq110"><button onclick="s100.bid('+(L.price+1)+')">+1 <kbd>1</kbd></button><button onclick="s100.bid('+(L.price+5)+')" '+(L.price+5>mx?'disabled':'')+'>+5 <kbd>2</kbd></button><button onclick="s100.bid('+(L.price+10)+')" '+(L.price+10>mx?'disabled':'')+'>+10 <kbd>3</kbd></button><button onclick="s100.bid('+mx+')">Tudo R$ '+mx+' <kbd>T</kbd></button><button class="ps110" onclick="s100.pass()">Passar <kbd>P</kbd></button></div><small class="hn110">Você pode ir até R$ '+mx+'. Lance no fim devolve 3 segundos ao relógio.</small>':
  '<p class="hn110">'+(L.leader===0?'Você lidera. Segure até o fim do relógio.':!open(me,p).length?'Nenhuma vaga sua serve para este jogador, nem improvisado.':L.out.has(0)?'Você passou este jogador.':'Sem dinheiro para cobrir.')+'</p>'))}
function ring(){const L=S?.lot,el=document.querySelector('#lot110 .tm110');if(!L||!el)return;const left=Math.max(0,(L.end-Date.now())/1000),secs=Math.ceil(left),fg=el.querySelector('.fg'),st=el.querySelector('strong'),sm=el.querySelector('small');
 if(fg){fg.style.strokeDashoffset=(327*(1-Math.min(1,left/10))).toFixed(1);fg.classList.toggle('hot',secs<=3)}const t=L.sold?'✓':String(secs).padStart(2,'0');if(st&&st.textContent!==t)st.textContent=t;const c=L.sold?(L.res||'Vendido'):secs<=1?'Dou-lhe três…':secs<=2?'Dou-lhe duas…':secs<=3?'Dou-lhe uma…':'segundos';if(sm&&sm.textContent!==c)sm.textContent=c}
(function loop(){try{if(S&&S.phase==='auction')ring()}catch(e){}requestAnimationFrame(loop)})();
function paintLot(){const el=document.getElementById('lot110');if(!el||!S.lot)return;const act=document.activeElement,typing=act&&act.id==='bv110',val=typing?act.value:null;
 if(typing){const bl=el.querySelector('.bl110');const tmp=document.createElement('div');tmp.innerHTML=lotHtml();const nb=tmp.querySelector('.bl110');if(bl&&nb&&bl.outerHTML!==nb.outerHTML)bl.replaceWith(nb);ring();return}
 const key=S.li+'|'+S.lot.p.n,tmp=document.createElement('div');tmp.innerHTML=lotHtml();
 if(el.dataset.k===key&&el.children.length===tmp.children.length){[...tmp.children].forEach((c,k)=>{const o=el.children[k];if((c.classList.contains('pc110')&&o.classList.contains('pc110'))||(c.classList.contains('tm110')&&o.classList.contains('tm110')))return;if(o.outerHTML!==c.outerHTML)o.replaceWith(c.cloneNode(true))})}else{el.innerHTML=tmp.innerHTML;el.dataset.k=key}
 ring();document.querySelectorAll('.op110').forEach((o,k)=>{const h=oppCard(S.parts[k+1],k+1);if(o.outerHTML!==h){const n=document.createElement('div');n.innerHTML=h;o.replaceWith(n.firstChild)}});const lix=document.getElementById('lix110');if(lix)lix.textContent=S.li}
function lineup(){const me=S.parts[0],o=teamStr(me);return '<section class="le110">'+phases()+'<div class="ln110g"><div><h2>Sua escalação</h2><p class="hs090">'+esc(fkey(me)[0])+(S.cfg.size===11?' '+({Defensivo:'defensiva',Equilibrado:'equilibrada',Ofensivo:'ofensiva'})[me.style||'Equilibrado']:'')+' (fixa). Toque num jogador e depois noutra vaga para trocar; quem joga fora da posição aparece marcado e rende menos. Vaga vazia joga como um reserva fraco.</p>'+pitch(me,true)+'</div>'+
 '<div class="rs110"><b>Resumo</b><span><small>Força do time</small><em>'+(hideR()?'?':o.ovr)+'</em></span><span><small>Gasto</small><em>R$ '+(100-me.budget)+'</em></span><span><small>Sobra (não vale no campeonato)</small><em>R$ '+me.budget+'</em></span><span><small>Vagas</small><em>'+(slotsOf(me).length-left(me))+'/'+slotsOf(me).length+'</em></span>'+
 '<h3>Tática para a estreia</h3>'+tacHtml(true)+(S.on?ON.readyBtn('Estou pronto para o campeonato'):'<button class="go089" onclick="s100.cup()">Confirmar e começar o campeonato</button>')+'</div></div></section>'}
function tacHtml(pre){const t=tac(S.parts[0]),me=S.parts[0];return '<div class="tq110"><small>Como ataca</small><div class="tqa110">'+ATQ.map(([k,n,d])=>'<button class="'+(t.a===k?'on':'')+'" onclick="s100.ta(\''+k+'\')" title="'+esc(d)+'"><b>'+n+'</b><small>'+esc(d)+'</small>'+(hideR()?'':'<em>força '+Math.round(tq(me,k))+'</em>')+'</button>').join('')+'</div><small>Como marca</small><div class="tqm110">'+MAR.map(([k,n,d])=>'<button class="'+(t.m===k?'on':'')+'" onclick="s100.tm(\''+k+'\')" title="'+esc(d)+'"><b>'+n+'</b><small>'+esc(d)+'</small></button>').join('')+'</div></div>'}
const nm=i=>S.parts[i].me?'Você':S.parts[i].name;
function boardSide(i,goals){const pt=S.parts[i],sl=slotsOf(pt);return '<div class="qs110"><b>'+esc(nm(i))+'</b>'+sl.map((s,k)=>{const x=pt.xi[k];if(!x)return '<span class="vz"><i>'+s+'</i><em>vaga vazia</em></span>';const g=goals.filter(e=>e[1]===i&&e[2]===x.n).length;return '<span class="'+(pen(s,x)?(pen(s,x)<=6?'py':'pr'):'')+'"><i>'+s+'</i><em>'+esc(x.n)+'</em>'+(g?'<strong>'+'⚽'.repeat(Math.min(g,4))+'</strong>':'')+'</span>'}).join('')+'</div>'}
/* antes do seu jogo: leitura do rival (formação, variante e os ataques que o time dele faz melhor) para você escolher a tática */
function preHtml(L){const o=L.a===0?L.b:L.a,pt=S.parts[o],fk=fkey(pt),top=ATQ.map(x=>[x[1],tq(pt,x[0])]).sort((a,b)=>b[1]-a[1]).slice(0,2);return '<div class="pv110"><b>Antes do jogo</b><p>'+esc(nm(o))+' joga no '+esc(fk[0])+(S.cfg.size===11?' '+({Defensivo:'defensivo',Equilibrado:'equilibrado',Ofensivo:'ofensivo'})[pt.style||fk[1]||'Equilibrado']:'')+'. O elenco dele rende mais '+top.map(([n,v])=>esc(n.toLowerCase())+(hideR()?'':' ('+Math.round(v)+')')).join(' e ')+'. '+(L.on?'Escolha a sua tática: a bola rola em '+Math.max(0,Math.ceil((L.preEnd-(Date.now()+(S.on&&S.on.off||0)))/1000))+' s.</p></div>':'Escolha a sua tática e comece.</p><button class="go089" onclick="s100.kick()">Começar o jogo →</button></div>')}
function cupView(){if(S.on)S.live=ON.liveView();const tab=table(),L=S.live,_cd=(L&&L.on&&(L.pre||L.ht)&&!L.done)?(clearTimeout(window.CD110),window.CD110=setTimeout(()=>{if(S.phase==='cup'&&S.on)draw()},1000)):0,elim=S.alive&&!S.alive.includes(0)||(S.cfg.format==='liga'?false:false);
 let liveH='';if(L){const k=S.cfg.size===5?40:90,R=S.rounds[L.ri],ta=tac(S.parts[L.a]),tb=tac(S.parts[L.b]),showT=L.min>=10||L.spec||L.done;
  const pk=L.pk?'<div class="pk110"><b>Pênaltis</b><div>'+[0,1].map(sd=>'<p><span>'+esc(nm(sd?L.b:L.a))+'</span>'+L.pk.K.slice(0,L.pki+1).filter(x=>x[0]===sd).map(x=>'<i class="'+(x[2]?'ok':'no')+'" title="'+esc(x[1])+'">'+(x[2]?'●':'✕')+'</i>').join('')+'</p>').join('')+'</div>'+(L.pk.K[L.pki]?'<small>'+esc(L.pk.K[L.pki][1])+' '+(L.pk.K[L.pki][2]?'converte':'perde')+' ('+esc(nm(L.pk.K[L.pki][0]?L.b:L.a))+')</small>':'')+'</div>':'';
  const pks=L.pk?' <small>('+L.pk.K.slice(0,L.pki+1).filter(x=>x[0]===0&&x[2]).length+'–'+L.pk.K.slice(0,L.pki+1).filter(x=>x[0]===1&&x[2]).length+' pên.)</small>':'';
  liveH='<div class="lv110 qd110"><div class="lvh110"><span>'+esc(R.label)+(L.spec?' · você assiste':'')+'</span><b>'+esc(nm(L.a))+' <strong id="lvs110">'+L.score[0]+' – '+L.score[1]+'</strong>'+pks+' '+esc(nm(L.b))+'</b><em id="lvm110">'+(L.pk?'pênaltis':L.ht?'intervalo'+(L.on&&L.htEnd?' · volta em '+Math.max(0,Math.ceil((L.htEnd-(Date.now()+(S.on.off||0)))/1000))+' s':''):L.min+"'")+'</em></div>'+
  (L.pre?preHtml(L):'')+'<div class="pr110"><i style="width:'+Math.min(100,L.min/k*100)+'%"></i></div>'+
  '<div class="tqv110"><span>'+esc(nm(L.a))+': '+(showT||S.parts[L.a].me?TN[ta.a]+' · '+TN[ta.m]:'lendo o jogo…')+'</span><span>'+esc(nm(L.b))+': '+(showT||S.parts[L.b].me?TN[tb.a]+' · '+TN[tb.m]:'lendo o jogo…')+'</span></div>'+pk+
  '<div class="qb110">'+boardSide(L.a,L.ev)+'<div class="lve110" id="lve110">'+evHtml(L)+'</div>'+boardSide(L.b,L.ev)+'</div>'+
  (L.ht&&!L.on?'<div class="lvc110"><button class="go089" onclick="s100.go2()">Começar o 2º tempo →</button></div>':'')+((L.a===0||L.b===0)&&!L.done&&!L.pk?'<div class="tqw110"><b>'+(L.pre?'Sua tática para este jogo':L.ht?'Intervalo: ajuste a tática':'Tática (vale na hora)')+'</b>'+tacHtml()+'</div>':'')+
  '<div class="lvc110">'+(L.on?'':'<div class="spd110">'+[[1,'1×'],[2,'2×'],[4,'4×']].map(([v,n])=>'<button class="'+(S.speed===v?'on':'')+'" onclick="s100.spd('+v+')">'+n+'</button>').join('')+'</div>')+
  (L.on?'':(L.done?'<button class="go089" onclick="s100.next()">Continuar →</button>':L.spec?'<button class="ps110" onclick="s100.next()">Pular este jogo</button>':''))+'</div>'+
  (L.spec?'<div class="wt110"><small>Outros jogos da rodada</small>'+R.games.map(([a,b],gi)=>gi===L.gi?'':'<button onclick="s100.watch('+gi+')">'+esc(nm(a))+' x '+esc(nm(b))+'</button>').join('')+'<button onclick="s100.watch(-1)">Só resultados até o fim</button><button onclick="'+(S.on?'s100.leave()':'s100.open()')+'">Sair da sala</button></div>':'')+'</div>'}
 const res=S.rounds.filter(r=>r.done).slice(-3).reverse().map(r=>'<div class="rr110"><small>'+esc(r.label)+'</small>'+r.games.map(([a,b],k)=>{const x=r.res[k];if(!x)return '';return '<span class="'+(a===0||b===0?'me':'')+'">'+esc(nm(a))+' <b>'+x[0]+'–'+x[1]+(x[2]?' ('+x[2][0]+'–'+x[2][1]+' pên.)':'')+'</b> '+esc(nm(b))+'</span>'}).join('')+'</div>').join('');
 const out=S.alive&&!S.alive.includes(0)&&!S.on?'<p class="hn110">Você está fora do mata-mata, mas pode acompanhar até a final: escolha o jogo para assistir ou veja só os resultados.</p>':'';
 return '<section class="le110">'+phases()+'<div class="cg110"><div>'+(S.on?ON.cupHead():'')+out+liveH+res+'</div><div class="rs110 tb110">'+(S.cfg.format==='mata'?'<b>Mata-mata</b>':'<b>Tabela</b>'+K().tableHtml(tab,[['P','p'],['V','w'],['E','d'],['D','l'],['SG','sg']]))+(S.alive?'<p class="hs090">No mata-mata: '+S.alive.map(i=>esc(nm(i))).join(', ')+'</p>':'')+statsBox()+'</div></div></section>'}
function evHtml(L){return L.ev.slice(0,8).map(([m,i,n])=>i<0?'<p class="tx110"><b>'+m+"'</b> "+esc(n)+'</p>':'<p><b>'+m+"'</b> ⚽ "+esc(n)+' <small>('+esc(nm(i))+')</small></p>').join('')||'<p class="hs090">Bola rolando…</p>'}
function paintLive(){const L=S.live;if(L.pk||!document.getElementById('lvs110')){draw();return}const n=L.ev.length;if(n!==L._n){L._n=n;draw();return}document.getElementById('lvm110').textContent=L.min+"'";const pr=document.querySelector('.pr110 i');if(pr)pr.style.width=Math.min(100,L.min/(S.cfg.size===5?40:90)*100)+'%';const tv=document.querySelector('.tqv110');if(tv&&L.min===10)draw()}
function done(){const tab=table(),c=S.parts[S.champ],me=tab.findIndex(t=>t.me)+1,bs=S.parts[S.bestSpender],st=S.steal;
 return '<section class="le110">'+phases()+'<div class="cd089 dn110"><small>'+esc(LEAGUES.find(l=>l.k===S.cfg.league).n).toUpperCase()+' · '+(S.champ===0?'VOCÊ É CAMPEÃO':'CAMPEÃO: '+esc(c.name).toUpperCase())+'</small><h2>'+(S.champ===0?'🏆':me+'º')+'</h2>'+
 '<div class="aw110"><div><small>QUEM GASTOU MELHOR</small><b>'+esc(bs.me?'Você':bs.name)+'</b><span>força '+teamStr(bs).ovr+' por R$ '+(100-bs.budget)+'</span></div>'+(st?'<div><small>PECHINCHA DO LEILÃO</small><b>'+esc(st.n)+'</b><span>nota '+st.r+' por R$ '+st.paid+' · '+esc(S.parts[st.by].me?'você':S.parts[st.by].name)+'</span></div>':'')+'</div>'+awardsHtml()+
 (S.cfg.format==='mata'?S.rounds.filter(r=>r.res).map(r=>'<div class="rr110"><small>'+esc(r.label)+'</small>'+r.games.map(([x,y],k)=>{const q=r.res[k];return q?'<span>'+esc(S.parts[x].me?'Você':S.parts[x].name)+' <b>'+q[0]+'–'+q[1]+(q[2]?' ('+q[2][0]+'–'+q[2][1]+' pên.)':'')+'</b> '+esc(S.parts[y].me?'Você':S.parts[y].name)+'</span>':''}).join('')+'</div>').join(''):K().tableHtml(tab,[['P','p'],['V','w'],['E','d'],['D','l'],['SG','sg']]))+'<div class="gr099">'+S.parts.map(pt=>'<div><b>'+esc(pt.me?'Seu time':pt.name)+' · R$ '+(100-pt.budget)+' gastos · força '+teamStr(pt).ovr+'</b>'+pitch(pt)+'</div>').join('')+'</div><div class="cb089"><button class="go089" onclick="'+(S.on?'s100.leave()':'s100.open()')+'">↻ Nova sala</button></div></div></section>'}
function draw(){if(typeof page==='undefined'||page!=='s100'||!view||!S)return;view.innerHTML=S.phase==='lobby'?ON.lobby():S.phase==='setup'?setup():S.phase==='auction'?auction():S.phase==='market'?market():S.phase==='lineup'?lineup():S.phase==='cup'?cupView():done();if(S.phase==='auction')paintLot();try{markSel()}catch(e){}}
function markSel(){if(SEL==null)return;const box=document.querySelector('.lp110.mov');if(!box||!['auction','market','lineup'].includes(S.phase)){SEL=null;return}const me=S.parts[0],x=me.xi[SEL],ss=slotsOf(me);if(!x){SEL=null;return}box.querySelectorAll('.sl110').forEach(o=>{const q=+o.dataset.k;if(q===SEL){o.classList.add('sel');return}const pn=pen(ss[q],x);o.classList.add(pn===0?'tg-n':pn>=99?'tg-x':pn<=6?'tg-y':'tg-r')})}
/* trocar jogadores de vaga (escalação) */
let SEL=null;document.addEventListener('click',e=>{const sl=e.target.closest?.('.lp110.mov .sl110');if(!sl||!S||!['auction','market','lineup'].includes(S.phase))return;const me=S.parts[0],k=+sl.dataset.k,ss=slotsOf(me),box=sl.parentElement;
 if(SEL==null){if(!me.xi[k])return;SEL=k;sl.classList.add('sel');const x=me.xi[k];box.querySelectorAll('.sl110').forEach(o=>{const q=+o.dataset.k;if(q===k)return;const pn=pen(ss[q],x);o.classList.add(pn===0?'tg-n':pn>=99?'tg-x':pn<=6?'tg-y':'tg-r')});return}
 const a=SEL;SEL=null;S.hint=null;if(a!==k){if(pen(ss[k],me.xi[a])>=99||(me.xi[k]&&pen(ss[a],me.xi[k])>=99)){typeof toast==='function'&&toast('Só goleiro joga no gol.');draw();return}
  if(S.on)ON.send({t:'swap',a,b:k});const t=me.xi[a];me.xi[a]=me.xi[k];me.xi[k]=t}
 if(S.phase==='auction'){const m=document.querySelector('.mine110');if(m){const h=document.createElement('div');h.innerHTML=auction();const nm2=h.querySelector('.mine110');if(nm2)m.replaceWith(nm2)}}else draw()});
document.addEventListener('keydown',e=>{if(!S||page!=='s100'||S.phase!=='auction'||!S.lot||S.lot.sold)return;if(e.target&&e.target.id==='bv110'){if(e.key==='Enter')return;return}
 const L=S.lot,me=S.parts[0],m={'1':L.price+1,'2':L.price+5,'3':L.price+10,t:maxBid(me),T:maxBid(me)};if(m[e.key]!=null){e.preventDefault();s100.bid(m[e.key])}else if(e.key==='p'||e.key==='P'){e.preventDefault();s100.pass()}});

/* ---------- online: salas com amigos (servidor tadesacas-salas; o servidor é dono do relógio, dos lances e do campeonato) ---------- */
const SRV='https://tadesacas-salas.nossavi.workers.dev';
const ON={tab:'solo',
 pid(){let p='';try{p=localStorage.getItem('sacas.pid')||''}catch(e){}if(!/^[a-f0-9]{16}$/.test(p)){p=[...crypto.getRandomValues(new Uint8Array(8))].map(b=>b.toString(16).padStart(2,'0')).join('');try{localStorage.setItem('sacas.pid',p)}catch(e){}}return p},
 nome(){try{return localStorage.getItem('sacas.nome')||''}catch(e){return ''}},setNome(v){v=String(v||'').trim().slice(0,18);try{localStorage.setItem('sacas.nome',v)}catch(e){}if(S?.on?.ws)ON.send({t:'nome',nome:v})},
 tabs(){return '<div class="on110t"><button class="'+(ON.tab==='solo'?'on':'')+'" onclick="s100.tab(\'solo\')">Contra bots</button><button class="'+(ON.tab==='online'?'on':'')+'" onclick="s100.tab(\'online\')">Online com amigos</button></div>'+(ON.tab==='online'?ON.entry():'')},
 entry(){return '<div class="on110e"><div><b>Seu nome na sala</b><input id="on110n" aria-label="Seu nome na sala" maxlength="18" value="'+esc(ON.nome())+'" placeholder="Como os amigos vão te ver" onchange="s100.nome(this.value)"></div><div class="on110b"><button class="go089" onclick="s100.create()">Criar sala</button><span>ou</span><form onsubmit="event.preventDefault();s100.join(this.c.value)"><input name="c" aria-label="Código da sala" maxlength="6" placeholder="CÓDIGO" autocapitalize="characters" style="text-transform:uppercase"><button>Entrar</button></form></div>'+(ON.err?'<p class="hn110">'+esc(ON.err)+'</p>':'')+'<p class="hs090">Quem cria a sala escolhe a liga e as regras; quem entra só precisa do código ou do link. Cadeiras vazias viram bots, e quem ficar parado é conduzido por um bot até voltar.</p></div>'},
 send(o){const w=S?.on?.ws;if(w&&w.readyState===1)w.send(JSON.stringify(o))},
 async create(){ON.err='';if(!ON.nome()){ON.err='Escreva seu nome primeiro.';draw();return}try{const r=await fetch(SRV+'/salas',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({jogo:'leilao'})});const j=await r.json();if(!j.code)throw new Error(j.error||'erro');ON.connect(j.code)}catch(e){ON.err='Não deu para criar a sala agora ('+e.message+').';draw()}},
 join(c){c=String(c||'').toUpperCase().replace(/[^A-Z0-9]/g,'');ON.err='';if(!ON.nome()){ON.err='Escreva seu nome primeiro.';draw();return}if(c.length!==6){ON.err='O código tem 6 letras.';draw();return}ON.connect(c)},
 connect(code,tries=0){const pid=ON.pid();clearInterval(TICK);const old=S?.on?.ws;if(old){old.onclose=null;try{old.close()}catch(e){}}
  const ws=new WebSocket(SRV.replace('https','wss')+'/salas/'+code+'/ws?pid='+pid+'&nome='+encodeURIComponent(ON.nome()||'Técnico'));ws.addEventListener('open',()=>{const t=window.CT224&&CT224.tok();if(t)try{ws.send(JSON.stringify({t:'auth',tok:t}))}catch(e){}});
  S.on={ws,code,pid,st:null,off:0};if(S.phase==='setup'){S.phase='lobby';S.parts=[];draw()}
  ws.onmessage=e=>{let m;try{m=JSON.parse(e.data)}catch(x){return}if(m.t==='st')ON.apply(m);else if(m.t==='lv')ON.lv(m);else if(m.t==='msg'||m.t==='erro'){if(S.tr)S.tr.msg=m.msg;typeof toast==='function'&&toast(m.msg);draw()}};
  ws.onopen=()=>{S.on.tries=0;try{history.replaceState(null,'',location.pathname+'?sala='+code)}catch(e){}};
  ws.onclose=ev=>{if(!S?.on||S.on.ws!==ws)return;if(S.on.left)return;const t=(S.on.tries||tries)+1;if(t>8||!S.on.st){ON.err=S.on.st?'Conexão perdida com a sala.':'Sala não encontrada, cheia ou já começada.';S.on=null;S.phase='setup';ON.tab='online';draw();return}S.on.tries=t;setTimeout(()=>{if(S?.on)ON.connect(code,t)},1500*t)};
  clearInterval(ON.hb);ON.hb=setInterval(()=>ON.send({t:'ping'}),25000)},
 /* o servidor numera os técnicos; aqui o seu time vira o índice 0 para reaproveitar as telas */
 apply(st){const O=S.on;O.st=st;O.off=st.now-Date.now();const my=st.parts.findIndex(p=>p.pid===st.me),order=my<0?st.parts.map((_,i)=>i):[my,...st.parts.map((_,i)=>i).filter(i=>i!==my)],L=x=>x==null?x:order.indexOf(x);O.order=order;
  S.cfg={...S.cfg,...st.cfg};if(st.phase==='lobby'){S.phase='lobby';draw();return}
  S.parts=order.map(i=>({...st.parts[i],me:i===my?1:0,name:i===my?'Você':st.parts[i].name+(st.parts[i].pid?'':'')}));
  S.lots={length:st.nlots};S.li=st.li;
  if(st.lot){const l=st.lot;S.lot={p:l.p,price:l.price,leader:L(l.leader),log:l.log.map(([i,v])=>[L(i),v]),end:l.end-O.off,sold:l.sold,res:l.res,out:new Set(l.out.map(L))}}else S.lot=null;
  S.mkt=st.mkt;S.deals=st.deals;S.offers=st.offers;S.tr=S.tr||{m:null,o:null,cash:0,msg:''};if(S.buyP!=null&&!S.mkt[S.buyP])S.buyP=null;
  S.rounds=(st.rounds||[]).map(r=>({...r,games:r.games.map(g=>g.map(L)),res:r.res?r.res.map(x=>x&&Array.isArray(x[3])?[x[0],x[1],x[2],x[3].map(([t,n])=>[L(t),n])]:x):r.res}));S.ri=st.ri;S.alive=st.alive?st.alive.map(L):null;S.champ=L(st.champ);S.bestSpender=L(st.best);S.steal=st.steal?{...st.steal,by:L(st.steal.by)}:null;S.live=null;
  const prev=S.phase;S.phase=st.phase;if(st.phase==='done'&&prev!=='done')rec('on',st.code+'|'+(st.rounds||[]).length+'|'+(st.champ??''));
  if(S.phase==='auction'){if(!TICK)TICK=setInterval(tick,200);if(prev!=='auction')draw();else{const lix=document.getElementById('lix110');if(!document.getElementById('lot110'))draw();else{paintLot();const mine=document.querySelector('.mine110');if(mine&&ON.mineKey!==JSON.stringify(S.parts[0].xi.map(x=>x&&x.n))+S.parts[0].form){draw()}}}ON.mineKey=JSON.stringify(S.parts[0].xi.map(x=>x&&x.n))+S.parts[0].form}
  else{clearInterval(TICK);TICK=null;const ae=document.activeElement;if(ae&&ae.tagName==='INPUT'&&prev===S.phase)return;draw()}},
 lobby(){const st=S.on?.st;if(!st)return '<section class="le110"><div class="cd089"><h2>Conectando à sala…</h2></div></section>';const host=st.host===st.me,c=st.cfg,me=st.people.find(p=>p.pid===st.me)||{},n=st.people.length+c.bots;
  const seg=(k,list)=>'<div class="sg110">'+list.map(([v,nm,d])=>'<button class="'+(c[k]===v?'on':'')+'" '+(host?'':'disabled')+' onclick="s100.ocfg(\''+k+'\','+(typeof v==='number'?v:"'"+v+"'")+')"><b>'+nm+'</b>'+(d?'<small>'+d+'</small>':'')+'</button>').join('')+'</div>';
  const link=location.origin+location.pathname+'?sala='+st.code;
  return '<section class="le110">'+phases()+'<div class="lh110"><button class="bk089" onclick="s100.leave()">← Sair da sala</button><div><small class="ey091">SALA ONLINE</small><h1 class="lg090 on110c">'+esc(st.code)+'</h1><p>Mande o código ou o link para os amigos. '+(host?'Você criou a sala: escolha as regras e comece quando todos entrarem.':'Quem criou a sala escolhe as regras e começa o leilão.')+'</p><button class="ps110" onclick="s100.copy(\''+esc(link)+'\')">Copiar link da sala</button></div></div>'+
  '<div class="sg110wrap"><div class="cl110"><h3>Campeonato</h3><div class="lg110">'+LEAGUES.map(l=>'<button class="'+(c.league===l.k?'on':'')+'" style="--c:'+l.c+'" '+(host?'':'disabled')+' onclick="s100.ocfg(\'league\',\''+l.k+'\')"><b>'+l.n+'</b><small>'+l.d+'</small></button>').join('')+'</div>'+
  '<h3>Tamanho do time</h3>'+seg('size',[[5,'5 em campo'],[11,'11 em campo']])+'<h3>Formato</h3>'+seg('format',[['liga','Pontos corridos','mínimo 4 técnicos'],['mata','Mata-mata','5 pênaltis e alternadas'],['ambos','Pontos corridos + mata-mata','mínimo 6 técnicos']])+
  '<div class="st110"><div><b>Bots</b><small>'+st.people.length+' pessoa'+(st.people.length>1?'s':'')+' + '+c.bots+' bot'+(c.bots===1?'':'s')+' = '+n+' técnicos</small></div>'+(host?'<div class="sp110"><button onclick="s100.ocfg(\'bots\','+(c.bots-1)+')">−</button><strong>'+c.bots+'</strong><button onclick="s100.ocfg(\'bots\','+(c.bots+1)+')">+</button></div>':'<strong>'+c.bots+'</strong>')+'</div>'+
  '<h3>Mercado depois do leilão</h3>'+seg('market',[['sim','Sim'],['nao','Não']])+'<h3>Overall</h3>'+seg('overall',[['show','À mostra'],['hide','Escondido']])+
  '<h3>Sua formação</h3>'+formsRow({form:String(me.form||S.cfg.form).split('|')[0]},'s100.oform')+(c.size===11?'<h3>Variante</h3><div class="sg110">'+[['Defensivo','Defensiva'],['Equilibrado','Equilibrada'],['Ofensivo','Ofensiva']].map(([v,n])=>'<button class="'+((String(me.form||'').split('|')[1]||'Equilibrado')===v?'on':'')+'" onclick="s100.oform(\''+String(me.form||S.cfg.form).split('|')[0]+'|'+v+'\')"><b>'+n+'</b></button>').join('')+'</div>':'')+'</div>'+
  '<div class="rs110"><b>Técnicos na sala</b>'+st.people.map(p=>'<span><small>'+(p.pid===st.host?'★ ':'')+(p.on?'● ':'○ ')+'</small><em>'+esc(p.nome)+(window.SEL228?SEL228(p.sel):'')+(p.pid===st.me?' (você)':'')+'</em></span>').join('')+(c.bots?'<span><small>+</small><em>'+c.bots+' bot'+(c.bots>1?'s':'')+'</em></span>':'')+
  (host?'<button class="go089" onclick="s100.ostart()">Começar leilão</button>':'<p class="hs090">Esperando quem criou a sala começar…</p>')+'</div></div></section>'},
 readyBtn(lab){const st=S.on.st,me=st.people.find(p=>p.pid===st.me),ok=st.people.filter(p=>p.ready).length,on=st.people.filter(p=>p.on).length;return '<div class="on110r"><button class="go089" onclick="s100.oready('+(!me?.ready)+')">'+(me?.ready?'Esperando os outros ('+ok+'/'+on+') · desfazer':lab)+'</button>'+(st.host===st.me?'<button class="ps110" onclick="s100.oready(true,true)">Seguir sem esperar</button>':'')+'</div>'},
 offersHtml(){const st=S.on.st,mine=(S.offers||[]).filter(o=>o.to===st.me);return mine.length?'<div class="rr110 of110"><small>Propostas para você</small>'+mine.map(o=>'<span>'+esc(o.txt)+' <button onclick="s100.oans(\''+o.id+'\',true)">Aceitar</button><button onclick="s100.oans(\''+o.id+'\',false)">Recusar</button></span>').join('')+'</div>':''},
 lv(m){const O=S.on;if(!O||!O.order)return;const R=S.rounds[O.order?m.ri:m.ri];if(!R)return;R.live=m.live;(m.tacs||[]).forEach((t,i)=>{const k=O.order.indexOf(i);if(k>=0&&S.parts[k]&&t&&!(k===0&&O.tacLocal&&Date.now()-O.tacLocal<1500))S.parts[k].tac=t});if(S.phase==='cup'){const ae=document.activeElement;draw()}},
 liveView(){const R=S.rounds[S.ri]||S.rounds[S.ri-1];if(!R||!R.live||R.live.end&&S.rounds[S.ri]!==R&&false)return null;const Lv=R.live;if(S.watch==='fast')return null;const L2=x=>x==null?x:S.on.order.indexOf(x);
  const mine=R.games.findIndex(([a,b])=>a===0||b===0);let gi=mine>=0?mine:(S.watchG!=null&&S.watchG<R.games.length?S.watchG:0);const [a,b]=R.games[gi],g=Lv.games[gi];if(!g)return null;
  return {ri:S.rounds.indexOf(R),gi,min:Lv.min,score:g.sc,ev:g.ev.map(([mn,i,n])=>[mn,i<0?-1:L2(i),n]),a,b,spec:mine<0,pk:g.pk,pki:g.pki,ht:Lv.ht,htEnd:Lv.htEnd,pre:!!Lv.pre&&mine>=0,preEnd:Lv.preEnd,done:!!Lv.end,on:1}},
 cupHead(){const R=S.rounds[S.ri],live=R&&R.live&&!R.live.end;return live?'':'<div class="lv110"><div class="lvh110"><span>Campeonato ao vivo para a sala toda</span><b>'+(S.rounds.filter(r=>r.done).length?'Rodada '+S.rounds.filter(r=>r.done).length+' concluída':'Começando…')+'</b><em>próxima rodada em alguns segundos</em></div>'+(S.watch==='fast'?'<div class="lvc110"><button class="ps110" onclick="s100.watch(0)">Voltar a assistir ao vivo</button></div>':'')+'</div>'}};
function newCfg(){const o=S?.cfg,c={league:o?.league||'bra',size:o?.size||5,format:o?.format||'ambos',bots:o?.bots||3,overall:o?.overall||'show',market:o?.market||'sim',form:o?.form||'2-1-1',style:o?.style||'Equilibrado'};c.bots=Math.max(MINT[c.format]-1,c.bots);return c}
window.s100={open(){clearInterval(TICK);clearInterval(MT);page='s100';S={phase:'setup',cfg:newCfg()};scrollTo(0,0);draw()},lobby(){s100.open()},
 o(k,v){S.cfg[k]=v;if(k==='size')S.cfg.form=v===5?'2-1-1':'4-3-3';S.cfg.bots=Math.max(MINT[S.cfg.format]-1,Math.min(19,S.cfg.bots));draw()},of(f){S.cfg.form=f;draw()},
 async start(){const ok=await ensure(S.cfg.league);if(!ok){typeof toast==='function'&&toast('Não foi possível carregar os elencos desta liga agora.');return}
  const names=BOTN.slice().sort(()=>Math.random()-.5);const n=S.cfg.size;const forms=Object.keys(n===5?F5:K().FORMS);
  S.parts=[{me:1,name:'Você',budget:100,form:S.cfg.form,xi:Array(n).fill(null),style:S.cfg.style||'Equilibrado',tac:{a:'meio',m:'media'}},...Array.from({length:S.cfg.bots},(_,i)=>{const f=pick(forms);return {name:names[i%names.length],budget:100,form:f,xi:Array(n).fill(null),taste:.85+Math.random()*.3,kind:pick(['craque','equilibrado','equilibrado','economico']),style:pick(['Defensivo','Equilibrado','Equilibrado','Ofensivo'])}})];
  S.parts.forEach(pt=>pt.xi=Array(slotsOf(pt).length).fill(null));S.place=null;S.watch=null;S.watchG=null;S.lots=buildLots();S.li=0;S.phase='auction';clearInterval(TICK);TICK=setInterval(tick,200);nextLot();draw();scrollTo(0,0)},
 bid(v){if(!S.lot||S.lot.sold)return;const me=S.parts[0],L=S.lot;v=Math.floor(+v);if(!(v>L.price)){typeof toast==='function'&&toast('O lance precisa passar de R$ '+L.price+'.');return}if(v>maxBid(me)){typeof toast==='function'&&toast('Seu máximo neste lote é R$ '+maxBid(me)+'.');return}if(bidBy(0,v))paintLot()},
 pass(){if(!S.lot||S.lot.sold)return;S.lot.out.add(0);if(S.lot.leader===0)return;paintLot();const L=S.lot;if(S.parts.every((pt,i)=>i===L.leader||L.out.has(i)||!open(pt,L.p).length))L.end=Math.min(L.end,Date.now()+900)},
 f(form){const me=S.parts[0],old=me.xi.filter(Boolean);me.form=form;const sl=slotsOf(me);me.xi=Array(sl.length).fill(null);old.sort((a,b)=>b.r-a.r).forEach(x=>{const k=sl.findIndex((s,i)=>!me.xi[i]&&fitsSlot(s,x));if(k>=0)me.xi[k]=x;else{const j=me.xi.findIndex(v=>!v);if(j>=0)me.xi[j]=x}});draw()},
 sty(s){const me=S.parts[0];me.style=s;if(S.cfg.size===11){s100.f(me.form);return}if(S.phase==='cup'){document.querySelectorAll('.lvc110 .sg110 button').forEach(b=>b.classList.toggle('on',b.textContent===s))}else draw()},
 buy(j){if(j>=0&&S.mslot!=null){if(S.on){ON.send({t:'buy',j,k:S.mslot});return}buyDirect(0,j,S.mslot);draw();return}S.buyP=j>=0?j:null;draw()},buyOut(k){if(buyDirect(0,S.buyP,k))S.buyP=null;draw()},
 tp(i,k){const T=S.tr;if(i===0)T.m=T.m===k?null:k;else T.o=T.o&&T.o[0]===i&&T.o[1]===k?null:[i,k];T.msg='';draw()},tc(d){const T=S.tr;T.cash=Math.max(0,Math.min(S.parts[0].budget,T.cash+d));draw()},
 prop(){const T=S.tr,j=judge();if(j.ok){const me=S.parts[0],[oi,ok]=T.o,op=S.parts[oi],a=me.xi[T.m],b=op.xi[ok];me.xi[T.m]=b;op.xi[ok]=a;me.budget-=T.cash;op.budget+=T.cash;S.deals.unshift('Troca: '+a.n+(T.cash?' + R$ '+T.cash:'')+' por '+b.n+' ('+op.name+')');S.tr={m:null,o:null,cash:0,msg:j.why}}else T.msg=j.why;draw()},
 mdone(){botsMarket();S.phase='lineup';draw()},
 cup(){S.parts.forEach(pt=>{if(!pt.me)botTac(pt)});startCup()},next(){nextAfterLive()},
 place(k){const P=S.place;if(!P)return;const me=S.parts[0];if(!P.ks.includes(k))return;me.xi[k]=P.p;S.place=null;draw();setTimeout(()=>{if(S&&S.phase==='auction'&&!S.place)nextLot()},500)},
 ms(k){S.mslot=k>=0?k:null;S.buyP=null;draw()},
 ta(a){tac(S.parts[0]).a=a;if(S.on){S.on.tacLocal=Date.now();ON.send({t:'tac',a})}draw()},tm(m){tac(S.parts[0]).m=m;if(S.on){S.on.tacLocal=Date.now();ON.send({t:'tac',m})}draw()},
 kick(){const L=S.live;if(!L||!L.pre)return;L.pre=false;draw();clearInterval(MT);MT=setInterval(liveTick,Math.round(140/(S.speed||1)))},
 go2(){const L=S.live;if(!L||!L.ht)return;L.ht=false;draw();clearInterval(MT);MT=setInterval(liveTick,Math.round(140/(S.speed||1)))},
 watch(g){if(S.on){if(g<0)S.watch='fast';else{S.watch=null;S.watchG=g}draw();return}const L=S.live;if(g<0){S.watch='fast'}else S.watchG=g;if(L&&L.spec&&!L.done){clearInterval(MT);const R=S.rounds[L.ri];const [x,y]=quick(L.a,L.b);R.res[L.gi]=[x,y,R.ko&&x===y?shoot(L.a,L.b).sc:null,gl(L.a,x,L.b,y)];
   if(g>=0&&g!==L.gi){R.res[g]=null;const [a,b]=R.games[g];S.live={ri:L.ri,gi:g,min:0,score:[0,0],ev:[],a,b,spec:true};draw();MT=setInterval(liveTick,Math.round(140/(S.speed||1)));return}
   applyRound();S.live=null;S.ri++;draw();setTimeout(playRound,400);return}draw()},spd(v){S.speed=v;if(S.live&&!S.live.done&&!S.live.ht){clearInterval(MT);MT=setInterval(liveTick,Math.round(140/v))}draw()},
 skipAuction(){/* para testes */while(S.phase==='auction'&&S.lot){S.lot.end=0;tick();if(S.lot&&S.lot.sold)nextLot()}},
 pool(c){return c==='bra'?poolBra():poolWorld(c)},_sim(a,b,ta,tb,n){/* testes de equilíbrio da tática */const pa=S.parts[a],pb=S.parts[b],oa=pa.tac,ob=pb.tac;pa.tac=ta;pb.tac=tb;let g=[0,0],w=[0,0,0];for(let i=0;i<n;i++){const A=strT(pa,pb),B=strT(pb,pa),x=pois(lamT(A,B)),y=pois(lamT(B,A));g[0]+=x;g[1]+=y;w[x>y?0:x===y?1:2]++}pa.tac=oa;pb.tac=ob;return {ga:g[0]/n,gb:g[1]/n,w}},_t(){tick()},_lv(){liveTick()},st(){return S},
 exit(){clearInterval(TICK);clearInterval(MT);page='home';render()}};

{const B={...window.s100};const s=window.s100;
 s.tab=t=>{ON.tab=t;ON.err='';draw()};s.nome=v=>ON.setNome(v);s.create=()=>{const i=document.getElementById('on110n');if(i)ON.setNome(i.value);ON.create()};s.join=c=>{const i=document.getElementById('on110n');if(i)ON.setNome(i.value);ON.join(c)};
 s.copy=l=>{try{navigator.clipboard.writeText(l);typeof toast==='function'&&toast('Link copiado.')}catch(e){prompt('Copie o link:',l)}};
 s.ocfg=(k,v)=>{const c={...S.on.st.cfg,[k]:v};ON.send({t:'cfg',cfg:c})};s.oform=f=>{const st=S.on.st,me=st.people.find(p=>p.pid===st.me);if(S.cfg.size===11&&!String(f).includes('|'))f=f+'|'+(String(me&&me.form||'').split('|')[1]||'Equilibrado');S.cfg.form=f;ON.send({t:'form',form:f});if(me)me.form=f;draw()};
 s.ostart=async()=>{const st=S.on.st,c={...S.cfg,...st.cfg};S.cfg=c;const ok=await ensure(c.league);if(!ok){typeof toast==='function'&&toast('Não foi possível carregar os elencos desta liga agora.');return}
  const base=c.size===5?F5:K().FORMS,forms=c.size===5?F5:Object.fromEntries(Object.keys(base).flatMap(f=>['Defensivo','Equilibrado','Ofensivo'].map(st=>[f+'|'+st,K().FS(f,st)]))),fk=Object.keys(forms),kf=f=>c.size===5?f:(String(f).includes('|')?f:f+'|Equilibrado');S.parts=[...st.people.map(p=>({form:forms[kf(p.form)]?kf(p.form):fk[0],xi:[]})),...Array.from({length:c.bots},()=>({form:pick(fk),xi:[]}))];S.parts.forEach(pt=>pt.xi=Array(slotsOf(pt).length).fill(null));
  const lots=buildLots(),labels=[...new Set(Object.values(forms).flat())],fitOf=p=>labels.filter(l=>canSlot(l,p)),natOf=p=>labels.filter(l=>fitsSlot(l,p)),inL=new Set(lots.map(p=>p.n+'|'+p.t));
  const P=c.size===5?SEC:Object.fromEntries(labels.map(l=>[l,K().POS[l]==='G'?'G':'GD'.includes(K().POS[l])?'D':K().POS[l]==='M'?'M':'F']));
  const filler=['G','D','M','F'].flatMap(g=>POOL[c.league].filter(p=>p.g===g&&!inL.has(p.n+'|'+p.t)).sort((a,b)=>a.r-b.r).slice(0,(st.people.length+c.bots)*(g==='G'?1:3)));
  const pack=p=>({n:p.n,t:p.t,g:p.g,r:p.r,pos:p.pos,age:p.age,ph:p.ph,fit:fitOf(p),nat:natOf(p)});/* 2.0.11: reservas dos clubes para o mercado online (3 por vaga, nota abaixo da média dos lotes) */
  const inF=new Set([...inL,...filler.map(p=>p.n+'|'+p.t)]),avgL=lots.reduce((t,x)=>t+x.r,0)/Math.max(1,lots.length),resv=[];labels.forEach(sl=>{let n=0;for(const p of POOL[c.league].filter(q=>q.r<avgL).sort((a,b)=>b.r-a.r)){if(n>=3)break;const k=p.n+'|'+p.t;if(!inF.has(k)&&fitsSlot(sl,p)&&(sl==='GOL'||!p._gen)){inF.add(k);resv.push(p);n++}}});
  ON.send({t:'start',lots:lots.map(pack),filler:filler.map(pack),res:resv.map(pack),forms,pos:P})};
 s.oready=(v,force)=>ON.send({t:'ready',v:!!v,force:!!force});s.oans=(id,ok)=>ON.send({t:'answer',id,ok});
 s.leave=()=>{if(S?.on){S.on.left=true;try{S.on.ws.close()}catch(e){}}clearInterval(ON.hb);try{history.replaceState(null,'',location.pathname)}catch(e){}S.on=null;ON.tab='online';B.open()};
 const wrap=(k,f)=>{s[k]=function(){if(S?.on)return f.apply(this,arguments);return B[k].apply(this,arguments)}};
 wrap('bid',v=>{const L=S.lot,me=S.parts[0];v=Math.floor(+v);if(!L||L.sold)return;if(!(v>L.price)){typeof toast==='function'&&toast('O lance precisa passar de R$ '+L.price+'.');return}if(v>maxBid(me)){typeof toast==='function'&&toast('Seu máximo neste lote é R$ '+maxBid(me)+'.');return}ON.send({t:'bid',v})});
 wrap('pass',()=>ON.send({t:'pass'}));wrap('f',f=>ON.send({t:'form',form:S.cfg.size===5?f:f+'|'+(S.parts[0].style||'Equilibrado')}));wrap('sty',v=>{S.parts[0].style=v;ON.send({t:'style',s:v});if(S.cfg.size===11)ON.send({t:'form',form:fkey(S.parts[0])[0]+'|'+v});draw()});
 wrap('buyOut',k=>{ON.send({t:'buy',j:S.buyP,k});S.buyP=null});
 wrap('prop',()=>{const T=S.tr;if(T.m==null||!T.o)return;ON.send({t:'offer',b:S.on.order[T.o[0]],ka:T.m,kb:T.o[1],cash:T.cash});S.tr={m:null,o:null,cash:0,msg:'Enviando…'};draw()});
 wrap('mdone',()=>ON.send({t:'ready',v:true}));wrap('cup',()=>ON.send({t:'ready',v:true}));wrap('exit',()=>{s.leave();B.exit()});wrap('open',()=>{s.leave()});
 /* link com ?sala=CÓDIGO abre direto a sala */
 setTimeout(()=>{try{const c=new URLSearchParams(location.search).get('sala');if(c&&/^[A-Z0-9]{6}$/i.test(c)){fetch(SRV+'/salas/'+c.toUpperCase()+'/info').then(r=>r.json()).then(j=>{if(window.mg228&&mg228.link(j.jogo,c))return;if(j.jogo==='placar'&&window.p170){p170.join(c);return}if(j.jogo==='rastro'&&window.r140){page='r140';if((localStorage.getItem('sacas.nome')||''))r140.join(c);else{r140.open();typeof toast==='function'&&toast('Escreva seu nome e entre com o código '+c.toUpperCase()+'.')}return}leilaoLink(c)}).catch(()=>leilaoLink(c))}function leilaoLink(c){if(!c)return;s.open();ON.tab='online';if(ON.nome())ON.join(c);else{ON.pending=c;ON.err='Escreva seu nome e toque em Entrar para entrar na sala '+c.toUpperCase()+'.';draw();setTimeout(()=>{const f=document.querySelector('.on110b form input');if(f)f.value=c.toUpperCase()},50)}}}catch(e){}},600)}
const rd=render;render=function(){const r=rd.apply(this,arguments);try{if(page==='home'){const mg=view.querySelector('.mg91');if(mg&&!mg.querySelector('.lei100')){
  const pp=mg.querySelector('.m91.pp .mv91');if(pp)pp.innerHTML='<span class="rec100"><span><b>7</b><small>V</small></span><span class="z"><b>0</b><small>E</small></span><span class="z"><b>0</b><small>D</small></span></span>';
  const d=mg.querySelector('.m91.pp .mt91>span');if(d)d.textContent='Craques de todas as épocas saem no sorteio. Monte o XI e tente vencer todos os jogos da Copa, da Champions, da Libertadores ou de uma liga.';
  mg.insertAdjacentHTML('beforeend','<button class="m91 lei100" onclick="s100.open()"><span class="mv91"><span class="gav100"><b>R$ 100</b><small>DOU-LHE UMA…</small></span></span><span class="mt91"><small>MINIGAME</small><b>Leilão</b><span>Com R$ 100, dispute o elenco atual de uma liga lance a lance, contra bots ou amigos. Depois vem o campeonato ao vivo, e a tática pesa no resultado.</span></span></button>')}}}catch(e){}return r};
try{if(page==='home')render()}catch(e){}
})();
