/* 2.0.35 — mercado dos rivais com uma regra só: o clube precisa ter caixa e folha para pagar, e o jogador precisa querer ir. */
(function(){
const BASE={0:60,2:12,3:2,4:.6},MULT={0:1,2:.55,3:.3,4:.18},RANK={0:0,2:1,3:2,4:3},XI={GOL:1,DEF:4,MEI:4,ATA:2},MIN={GOL:2,DEF:6,MEI:6,ATA:4};
const br=()=>!!fm?.pyramid16,div=t=>fm.teams.includes(t)?fm.division:+(Object.entries(fm.pyramid16?.tiers||{}).find(([k,v])=>v.teams.includes(t))||[fm.division])[0];
/* dinheiro na escala da divisão em que o clube joga (eco32 usava sempre a divisão do usuário) */
function eco(t,d=div(t)){const r=CLUB32[t.name];if(r)return {tv:r[0],soc:r[1],cash:r[2]};if(!(d in BASE)||!br())return eco32(t);const f=clamp(factor25(t),.6,1.4),b=BASE[d];return {tv:b*f,soc:b*.25*f,cash:b*.4*f}}
const wg=(p,d)=>br()&&d in MULT?wage32(p,MULT[d]):Math.max(+p.wage||0,wage32(p)),pay=(t,d=div(t))=>t.players.reduce((s,p)=>s+wg(p,d),0),month=(t,d)=>{const e=eco(t,d);return (e.tv+e.soc*.8)*10/12};
function purse(t){if(fm.teams.includes(t))return world13().clubs[t.id];for(const v of Object.values(fm.pyramid16?.tiers||{}))if(v.teams.includes(t))return v.funds[t.id];return null}
const move=(t,v)=>{const c=purse(t);if(c)c.cash=Math.round((c.cash+v)*10)/10};
/* caixas antigos das outras divisões (todos perto de R$ 50 mi ou no teto) voltam ao tamanho do clube, uma vez */
function norm(){if(!fm||fm.challenge||!br()||fm.mk233)return;fm.mk233={v:1,w:'',sold:{},buy:{},no:-9};for(const [d,v] of Object.entries(fm.pyramid16.tiers))for(const t of v.teams){const c=v.funds?.[t.id];if(c)c.cash=Math.min(c.cash,Math.max(1,Math.round(eco(t,+d).cash*100)/10))}}
const M=()=>{norm();return fm.mk233??={v:1,w:'',sold:{},buy:{},no:-9}};
/* renda por rodada das outras divisões: antes eram R$ 7,5 mi para qualquer clube */
const round0=aiRound14;aiRound14=function(teams,round,funds){norm();const was=funds?teams.map(t=>funds[t.id]?.cash??0):null,out=round0.apply(this,arguments);
 if(was&&br()&&out.length&&teams!==fm.teams){const d=div(teams[0]);teams.forEach((t,i)=>{const c=funds[t.id];if(!c)return;const inc=month(t,d)*12/38,g=inc-pay(t,d)*12/38;c.cash=clamp(Math.round((was[i]+Math.max(g,inc*.06))*10)/10,0,3000)})}return out};

const grp=p=>{try{return grp40(p)}catch(e){return p.role}},level=t=>{const a=t.players.map(p=>p.skill).sort((x,y)=>y-x).slice(0,11);return a.reduce((s,x)=>s+x,0)/(a.length||1)};
const kth=(t,g,k)=>t.players.filter(p=>grp(p)===g).map(p=>p.skill).sort((x,y)=>y-x)[k-1]??40;
/* vontade do jogador, na mesma escala da sua negociação */
function will(S,B,p){const g=grp(p),dS=div(S),dB=div(B),d=strength25(B)-strength25(S),why=[],st=p.skill>=kth(B,g,XI[g])+1;let i=55+clamp(d*3,-36,30);
 const add=(n,t)=>{i+=n;if(t)why.push([n,t])};
 if(br()&&dS!==dB){const k=(RANK[dS]-RANK[dB])*14;add(k,k>0?'vai jogar uma divisão acima':'teria de descer de divisão')}
 if(d>=3)why.push([d*3,'vai para um time mais forte']);else if(d<=-3)why.push([d*3,'iria para um time mais fraco']);
 if(st)add(12,'chega para ser titular');else if(p.skill<kth(B,g,XI[g])-3)add(-12,'seria reserva');
 if(p.skill<kth(S,g,XI[g]))add(10,'era reserva no clube atual');
 const a=p.age13??26;if(a>=31)add(a>=33?10:6,'busca um contrato mais longo no fim da carreira');
 if(p.mv170===fm.season-1)add(-22,'acabou de chegar ao clube');
 if((p.morale7??76)<60)add(9,'andava insatisfeito');if((p.term7??114)<=38)add(6,'tem contrato perto do fim');
 const L=[...(fm.cont27?.lib?.teams||[])];if(L.includes(B.name)&&!L.includes(S.name))add(6,'quer jogar a Libertadores');
 i+=(h45(p.id,fm.season+B.id*3)-.5)*14;return {i:clamp(Math.round(i),2,97),why:why.sort((x,y)=>Math.abs(y[0])-Math.abs(x[0]))}}
/* quanto custa e se o clube aguenta */
function price(S,B,p){const q=quote(S,p),key=[...S.players].sort((a,b)=>b.skill-a.skill).slice(0,3).includes(p),t=p.term7??114;return Math.max(1,Math.round((key?q.ask*1.1:q.floor)*(t<=57?clamp(t/57,.3,1):1)))}
const ask=(S,B,p,i)=>Math.max(wg(p,div(S)),wg(p,div(B)))*(1.05+Math.max(0,60-i)/150);
function can(B,fee,wage){const c=purse(B);if(!c)return false;const m=month(B),after=pay(B)+wage;return fee<=c.cash*.6&&(after<=m*.8||(after-m*.8)*12<=(c.cash-fee)*.3)&&wage<=Math.max(m*.12,(c.cash-fee)/40)}
window.mercado233={will,can,price,ask,purse,eco,div,pay,month,norm,level};

function locked(){const s=new Set();(world13().loans||[]).forEach(l=>s.add(l.id));(fm.offers27||[]).forEach(o=>s.add(o.id));if(typeof neg!=='undefined'&&neg?.id!=null)s.add(neg.id);return s}
function sign(S,B,p,fee,wage,w){S.players=S.players.filter(x=>x!==p);B.players.push(p);Object.assign(p,{energy:100,mv170:fm.season,term7:114,morale7:85});delete p.bon26;if(fm.teams.includes(B))p.wage=Math.round(wage*10)/10;move(B,-fee);move(S,fee);
 const m=M();m.sold[S.name]=(m.sold[S.name]||0)+1;m.buy[B.name]=(m.buy[B.name]||0)+1;
 worldNews13('Mercado: '+p.name+' deixa o '+S.name+' e assina com o '+B.name+' por cerca de '+money27(fee)+'.','mercado');const pos=w.why.filter(x=>x[0]>0)[0];if(pos)world13().news[0].why226='Por que aceitou: '+pos[1]+'.';
 (fm.aimkt096??=[]).unshift({s:fm.season,r:fm.round,n:p.name,pos:(()=>{try{return pos40(p)}catch(e){return p.role}})(),sk:p.skill,from:S.name,to:B.name,fee,back:null});fm.aimkt096=fm.aimkt096.slice(0,60)}
/* um clube procura reforço para o setor mais fraco */
function shop(B,lock,teams){const me=fm.teams[fm.club],m=M(),lv=level(B),dB=div(B),cash=purse(B)?.cash||0;if(B===me||B.players.length>=29||(m.buy[B.name]||0)>=4||cash<1)return false;
 const gaps=Object.keys(XI).map(g=>[g,lv-kth(B,g,XI[g])+(B.players.filter(p=>grp(p)===g).length<=MIN[g]?2:0)]).sort((a,b)=>b[1]-a[1]);
 for(const [g,gap] of gaps.slice(0,2)){if(gap<1)continue;const base=kth(B,g,XI[g]),C=[];
  for(const S of teams){if(S===B||S===me||S.players.length<=20||(m.sold[S.name]||0)>=3||S.players.filter(p=>grp(p)===g).length<=MIN[g])continue;
   for(const p of S.players){if(grp(p)!==g||p.skill<base+2||p.skill>lv+9||lock.has(p.id)||p.loan13||p.mv170===fm.season||(p.age13??26)>35||p.until>fm.round)continue;const fee=price(S,B,p);if(fee>cash*.6)continue;const w=will(S,B,p);if(w.i<16)continue;const wage=ask(S,B,p,w.i);if(!can(B,fee,wage))continue;C.push({S,p,fee,wage,w,v:(p.skill-base)*2-fee/cash*8+w.i*.12+Math.random()*6-Math.max(0,(p.age13??26)-29)})}}
  C.sort((a,b)=>b.v-a.v);for(const c of C.slice(0,3)){
   /* clube bem maior não vende titular para rival menor sem motivo */
   if([...c.S.players].sort((a,b)=>b.skill-a.skill).slice(0,3).includes(c.p)&&Math.random()<.75)continue;/* craque do time raramente está à venda */
   if(eco(c.S).tv>eco(B,dB).tv*1.4&&c.p.skill>=kth(c.S,g,XI[g])&&Math.random()<.6)continue;
   if(Math.random()*55<c.w.i-22){sign(c.S,B,c.p,c.fee,c.wage,c.w);return true}
   if(c.p.skill>=72&&fm.season*100+fm.round-m.no>=2){m.no=fm.season*100+fm.round;worldNews13(c.p.name+' recusa proposta do '+B.name+' e fica no '+c.S.name+'.','mercado');const n=c.w.why.filter(x=>x[0]<0).slice(0,2).map(x=>x[1]).join(' e ');world13().news[0].why226='A oferta era de '+money27(c.fee)+(n?', mas ele '+n:'')+'.';return false}}}
 return false}
/* sem clube: vai para quem precisa, pode pagar e o convence */
function freeAgents(teams){for(const p of [...(fm.free057||[])].slice(0,3)){const g=grp(p),B=teams.filter(t=>t.players.length<29&&p.skill>=kth(t,g,XI[g])-3&&p.skill<=level(t)+8&&can(t,0,wg(p,div(t)))).map(t=>[strength25(t)-RANK[div(t)]*2+(p.skill>=kth(t,g,XI[g])?6:0)+Math.random()*5,t]).sort((a,b)=>b[0]-a[0])[0]?.[1]||(Math.random()<.2?teams.filter(t=>t.players.length<27).sort((a,b)=>Math.abs(level(a)-p.skill)-Math.abs(level(b)-p.skill))[0]:null);if(!B)continue;
 fm.free057=fm.free057.filter(x=>x!==p);Object.assign(p,{term7:114,morale7:76});delete p.bon26;delete p.release057;B.players.push(p);worldNews13(p.name+' acertou com '+B.name+' como agente livre.','mercado');return true}return false}
rivalMarket13=()=>false;backgroundTransfers069=()=>false;rivalFree057=()=>false;
/* o que passa de três caixas iniciais vai para custos do clube; ninguém fica no vermelho para sempre */
function upkeep(){const k=fm.season+':'+fm.round,m=M();if(m.up===k)return;m.up=k;for(const t of allTeams26()){if(t===fm.teams[fm.club])continue;const c=purse(t);if(!c)continue;const top=Math.max(20,eco(t).cash*30);if(c.cash>top)c.cash=Math.round((c.cash-(c.cash-top)*.1)*10)/10;if(c.cash<1)c.cash=1}}
window.market233=function(){if(!fm||fm.challenge||fm.half)return;window.aiMarket096.fill?.();norm();upkeep();if(!windowOpen())return;
 const key=fm.season+':'+fm.round;if(fm.aimkt096k===key)return;fm.aimkt096k=key;const m=M(),wk=fm.season+(fm.round<14?'a':'b');if(m.w!==wk)Object.assign(m,{w:wk,sold:{},buy:{}});
 const me=fm.teams[fm.club],all=allTeams26().filter(t=>t?.players?.length&&t!==me),mine=fm.teams.filter(t=>t!==me),oth=all.filter(t=>!fm.teams.includes(t)),lock=locked(),pick=a=>a[Math.floor(Math.random()*a.length)];
 let ok=0;for(let n=0;n<9&&ok<2;n++)if(shop(pick(mine),lock,all))ok++;for(let n=0,k=0;n<12&&k<3&&oth.length;n++)if(shop(pick(oth),lock,all))k++;freeAgents(all)};

/* ---------- propostas pelos seus jogadores ---------- */
makeOffer27=function(){if(!fm||fm.challenge||fm.unemployed14||fm.round>=37||!windowOpen()&&Math.random()>.35)return;norm();const list=offers27(),S=fm.teams[fm.club];if(list.length>=3||Math.random()>.5||own().length<=17)return;
 const gk=own().filter(p=>p.role==='GOL').length,P=own().filter(p=>!p.loan13&&!list.some(o=>o.id===p.id)&&(p.role!=='GOL'||gk>2)&&!(p.no233>fm.season*100+fm.round)),C=[];
 for(const p of P){const g=grp(p),v=quote(S,p).value;for(const B of allTeams26()){if(B===S||B.players.length>=30||p.skill<kth(B,g,XI[g])-1||p.skill>level(B)+9)continue;const fee=Math.max(1,Math.round(v*(.85+Math.random()*.45))),w=will(S,B,p);if(w.i<14||!can(B,fee,ask(S,B,p,w.i)))continue;C.push({p,B,fee,w,k:Math.pow(Math.max(1,p.skill-level(S)+8),1.5)*(w.i/50)*(fm.teams.includes(B)?1.3:1)})}}
 if(!C.length)return;let r=Math.random()*C.reduce((s,x)=>s+x.k,0);const c=C.find(x=>(r-=x.k)<=0)||C[0];
 fm.offers27=[...list,{id:c.p.id,club:c.B.name,cid:c.B.id,fee:c.fee,until:abs25()+2,counter:0}];letter25('proposta','Proposta por '+c.p.name,'O '+c.B.name+' oferece '+money27(c.fee)+'. '+mood(c.w)+' Responda no Mercado.')};
const mood=w=>{const p=w.why.find(x=>x[0]>0),n=w.why.find(x=>x[0]<0);return w.i>=60?'O jogador quer ir'+(p?': '+p[1]:'')+'.':w.i>=28?'O jogador aceita conversar'+(p?': '+p[1]:'')+'.':'O jogador prefere ficar'+(n?': '+n[1]:'')+'.'};
window.offer233=(o,p,t)=>p&&t?'<p class="will233">'+esc(mood(will(fm.teams[fm.club],t,p)))+'</p>':'';
const sell0=sell27;sell27=function(i,mode){const o=offers27()[i],p=o&&own().find(x=>x.id===o.id),t=o&&allTeams26().find(x=>x.name===o.club);if(!o||fm.half||!p||!t)return;
 if(mode==='counter'&&!o.counter&&!can(t,Math.round(o.fee*1.15),1)){o.counter=1;o.msg='O '+o.club+' não tem caixa para subir a proposta.';fmSave();return fmDraw()}
 if(mode==='yes'){if(will(fm.teams[fm.club],t,p).i<28){fm.offers27=fm.offers27.filter(x=>x!==o);p.no233=fm.season*100+fm.round+6;toast070(p.name+' não quis ir para o '+o.club+' e fica no clube.');fmSave();return fmDraw()}
  if((purse(t)?.cash??0)<o.fee){fm.offers27=fm.offers27.filter(x=>x!==o);toast070('O '+o.club+' retirou a proposta: não tem mais o dinheiro.');fmSave();return fmDraw()}}
 return sell0.apply(this,arguments)};
window.pay233=move;
/* venda iniciada por você: só aparece comprador que o jogador aceita */
const buy0=buyer;buyer=function(p){const S=fm.teams[fm.club],l=bids13(p).filter(b=>will(S,b.t,p).i>=28);return l[0]||buy0(p)};
const new0=fmNew;fmNew=function(){const r=new0.apply(this,arguments);try{if(fm&&!fm.challenge&&br()&&!fm.mk233){norm();fmSave()}}catch(e){console.warn('mercado 233',e)}return r};
})();
