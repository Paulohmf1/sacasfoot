/* Tá de Sacas · servidor de salas online (um Durable Object por sala).
   Um único servidor atende todos os minigames online: cada sala sabe qual jogo roda (GAMES[jogo]).
   Rotas: POST /salas {jogo} → {code}; GET /salas/CODE/ws?pid=&nome= (WebSocket). */
import { DurableObject } from "cloudflare:workers";
const ORIGINS=['https://tadesacas.pages.dev'],okOrigin=o=>!o||o==='null'||ORIGINS.includes(o)||/^https:\/\/[a-z0-9-]+\.tadesacas\.pages\.dev$/.test(o)||/^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(o);
const cors=o=>({'Access-Control-Allow-Origin':okOrigin(o)?(o||'*'):'https://tadesacas.pages.dev','Access-Control-Allow-Methods':'GET,POST,OPTIONS','Access-Control-Allow-Headers':'Content-Type','Vary':'Origin'});
const J=(x,s,o)=>new Response(JSON.stringify(x),{status:s||200,headers:{'Content-Type':'application/json',...cors(o)}});
const ABC='ABCDEFGHJKLMNPQRSTUVWXYZ23456789',mkCode=()=>Array.from(crypto.getRandomValues(new Uint8Array(6)),b=>ABC[b%ABC.length]).join('');
/* IP vira um código (hash com sal) e nunca é guardado; IPv6 conta pelo bloco /64 para a mesma pessoa não votar de vários endereços */
async function ipHash(req){let ip=req.headers.get('CF-Connecting-IP')||'?';if(ip.includes(':'))ip=ip.split(':').slice(0,4).join(':');const d=await crypto.subtle.digest('SHA-256',new TextEncoder().encode('tds-votos-2026|'+ip));return [...new Uint8Array(d)].slice(0,12).map(b=>b.toString(16).padStart(2,'0')).join('')}
const SLOTS=['GOL','LD','ZAG','LE','VOL','MC','MEI','MD','ME','PD','CA','PE'],SECT={GOL:'G',LD:'D',ZAG:'D',LE:'D',VOL:'M',MC:'M',MEI:'M',MD:'M',ME:'M',PD:'F',CA:'F',PE:'F'},NEAR={G:'G',D:'DM',M:'DMF',F:'MF'};
let PPN=null;async function ppNomes(){if(PPN)return PPN;for(const b of ['portal']){try{const r=await fetch('https://raw.githubusercontent.com/Paulohmf1/sacasfoot/'+b+'/hosting/salas/ppnomes.json',{cf:{cacheTtl:600}});if(r.ok){PPN=await r.json();return PPN}}catch(e){}}throw new Error('lista de jogadores indisponível')}
/* regra: a posição entra quando 5 pessoas diferentes votaram nela e elas são pelo menos metade de quem votou naquele jogador */
const VMIN=5,VFRAC=.5;function votoRegra(v){const n=Object.keys(v.ips).length,c={};Object.values(v.ips).forEach(L=>L.forEach(p=>c[p]=(c[p]||0)+1));return {n,c,ok:Object.entries(c).filter(([,x])=>x>=VMIN&&x>=n*VFRAC).map(([p])=>p)}}
const HITS=new Map();function limited(ip){const now=Date.now(),a=(HITS.get(ip)||[]).filter(t=>now-t<600000);a.push(now);HITS.set(ip,a);return a.length>20}
export default{async fetch(req,env){const u=new URL(req.url),o=req.headers.get('Origin');
 if(req.method==='OPTIONS')return new Response(null,{status:204,headers:cors(o)});
 if(!okOrigin(o))return J({error:'origem não permitida'},403,o);
 if(u.pathname==='/'||u.pathname==='/saude')return J({ok:true,jogos:Object.keys(GAMES)},200,o);
 if(u.pathname==='/salas'&&req.method==='POST'){if(limited(req.headers.get('CF-Connecting-IP')||'?'))return J({error:'muitas salas criadas; espere alguns minutos'},429,o);
  let b={};try{b=await req.json()}catch{}if(!GAMES[b.jogo])return J({error:'jogo desconhecido'},400,o);
  for(let i=0;i<5;i++){const code=mkCode(),st=env.SALAS.get(env.SALAS.idFromName(code));const r=await st.criar(b.jogo,code);if(r.ok)return J({code},200,o)}return J({error:'tente de novo'},503,o)}
 /* 2.0.23 — votos de posição do Placar: um voto por IP por jogador e posição; a posição entra quando passa da regra em votoRegra() */
 if(u.pathname==='/posicoes'){const st=env.SALAS.get(env.SALAS.idFromName('votos:posicoes'));
  if(req.method==='GET'){const k=u.searchParams.get('k');return J(k?await st.votoVer(String(k).slice(0,80),await ipHash(req)):await st.votoAprovados(),200,o)}
  if(req.method==='POST'){const ip=await ipHash(req);if(limited('v'+ip))return J({error:'muitos votos seguidos; espere alguns minutos'},429,o);let b={};try{b=await req.json()}catch{}return J(await st.votoPut(b,ip),200,o)}}
 /* 2.0.20 — ranking do desafio do dia do Placar Perfeito: um objeto por dia (rank:AAAA-MM-DD), apelido sem login */
 if(u.pathname==='/ranking'){const dia=(u.searchParams.get('dia')||'').slice(0,10),hoje=new Date(Date.now()-3*3600e3).toISOString().slice(0,10),ontem=new Date(Date.now()-27*3600e3).toISOString().slice(0,10);
  if(!/^\d{4}-\d{2}-\d{2}$/.test(dia))return J({error:'dia inválido'},400,o);const st=env.SALAS.get(env.SALAS.idFromName('rank:'+dia));
  if(req.method==='GET')return J(await st.rankGet(u.searchParams.get('pid')||''),200,o);
  if(req.method==='POST'){if(dia!==hoje&&dia!==ontem)return J({error:'o desafio desse dia já fechou'},400,o);if(limited('r'+(req.headers.get('CF-Connecting-IP')||'?')))return J({error:'muitas tentativas; espere alguns minutos'},429,o);let b={};try{b=await req.json()}catch{}return J(await st.rankPut(b),200,o)}}
 const m=u.pathname.match(/^\/salas\/([A-Z0-9]{6})\/(ws|info)$/);if(m){const st=env.SALAS.get(env.SALAS.idFromName(m[1]));
  if(m[2]==='info')return J(await st.info(),200,o);
  if(req.headers.get('Upgrade')!=='websocket')return J({error:'precisa de websocket'},426,o);return st.fetch(req)}
 return J({error:'não encontrado'},404,o)}};

/* ---------- jogos ---------- */
const GAMES={leilao:true,rastro:true,placar:true};
const PCK=['copa48','copa','ucl','lib','mun','bra','eng','esp','ger','arg'],PMAX=8;
const rnd=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.floor(Math.random()*a.length)],avg=a=>a.length?a.reduce((x,y)=>x+y,0)/a.length:0;
const BOTN=['Bot Catimba','Bot Chapéu','Bot Caneta','Bot Lençol','Bot Trivela','Bot Elástico','Bot Carretilha','Bot Pedalada','Bot Letra','Bot Cavadinha','Bot Rabona','Bot Bicicleta','Bot Peixinho','Bot Voleio','Bot Folha Seca','Bot Lambreta','Bot Chaleira','Bot Drible da Vaca','Bot Gaúcha'];
const MINT={liga:4,ambos:6,mata:2},MAXT=20;
/* tática de jogo (igual ao jogo contra bots): como ataca × como marca */
const TATQ=['lat','meio','longa','contra'],TMAR=['alta','media','baixa'],TN={lat:'Pelas laterais',meio:'Toque pelo meio',longa:'Bola longa',contra:'Contra-ataque',alta:'Pressão alta',media:'Bloco médio',baixa:'Bloco baixo'};
const MX={lat:{alta:1,media:1.04,baixa:1.18},meio:{alta:.82,media:1.12,baixa:.9},longa:{alta:1.2,media:.97,baixa:.84},contra:{alta:1.22,media:1,baixa:.78}};

export class Sala extends DurableObject{
 constructor(ctx,env){super(ctx,env);this.socks=new Map();this.S=null;this.timer=null;this.ready=ctx.blockConcurrencyWhile(async()=>{this.S=await ctx.storage.get('S')||null})}
 async criar(jogo,code){await this.ready;if(this.S)return {ok:false};this.S={jogo,code,created:Date.now(),phase:'lobby',host:null,people:[],cfg:jogo==='rastro'?{lvl:'facil'}:jogo==='placar'?{ck:'bra',mode:'classic',diff:'normal'}:{league:'bra',size:5,format:'ambos',bots:5,market:'sim',overall:'show'},parts:[],v:0};await this.save();await this.ctx.storage.setAlarm(Date.now()+6*3600e3);return {ok:true}}
 async votoPut(b,ip){await this.ready;const N=await ppNomes(),k=String(b.k||'').slice(0,80),g=N[k];if(!g)return {error:'jogador não encontrado'};
  const allow=new Set(SLOTS.filter(s=>g.includes('G')?(g==='G'?s==='GOL':true):s!=='GOL').filter(s=>[...g].some(x=>NEAR[x].includes(SECT[s]))));
  const pos=[...new Set((Array.isArray(b.pos)?b.pos:[]).map(String))].filter(p=>SLOTS.includes(p));if(!pos.length)return {error:'escolha pelo menos uma posição'};
  const bad=pos.filter(p=>!allow.has(p));if(bad.length)return {error:'posição impossível para esse jogador: '+bad.join(', ')};
  const key='v:'+k,v=(await this.ctx.storage.get(key))||{ips:{}},mine=new Set(v.ips[ip]||[]);const novos=pos.filter(p=>!mine.has(p));
  if(!novos.length)return {error:'você já votou nessas posições para esse jogador',...this.votoTally(k,v,ip)};
  novos.forEach(p=>mine.add(p));if(mine.size>4)return {error:'no máximo 4 posições por jogador',...this.votoTally(k,v,ip)};
  v.ips[ip]=[...mine];await this.ctx.storage.put(key,v);const t=this.votoTally(k,v,ip);
  const ap=(await this.ctx.storage.get('ap'))||{};if(t.aprovadas.length)ap[k]=t.aprovadas;else delete ap[k];await this.ctx.storage.put('ap',ap);return {ok:true,...t}}
 votoTally(k,v,ip){const r=votoRegra(v);return {k,votantes:r.n,votos:r.c,aprovadas:r.ok,meus:v.ips[ip]||[],regra:{minimo:VMIN,fracao:VFRAC}}}
 async votoVer(k,ip){await this.ready;return this.votoTally(k,(await this.ctx.storage.get('v:'+k))||{ips:{}},ip)}
 async votoAprovados(){await this.ready;return {ap:(await this.ctx.storage.get('ap'))||{}}}
 async rankPut(b){await this.ready;const R=(await this.ctx.storage.get('R'))||[];const pid=String(b.pid||'').slice(0,40);if(!/^[a-z0-9-]{8,40}$/i.test(pid))return {error:'pid inválido'};
  const n=x=>Math.max(0,Math.min(99,x|0)),nome=String(b.nome||'').replace(/[<>]/g,'').trim().slice(0,18)||'Técnico';
  if(R.some(x=>x.pid===pid))return {error:'você já mandou o resultado de hoje',...this.rankView(R,pid)};
  const w=n(b.w),d=n(b.d),l=n(b.l);if(w+d+l>8||w+d+l<3)return {error:'resultado inválido'};
  R.push({pid,nome,w,d,l,gf:Math.min(99,Math.max(0,b.gf|0)),ga:Math.min(99,Math.max(0,b.ga|0)),champ:!!b.champ&&w+d>=5,perfect:!!b.perfect&&w===8,ovr:n(b.ovr),t:Date.now()});
  if(R.length>3000)R.length=3000;await this.ctx.storage.put('R',R);if(!(await this.ctx.storage.getAlarm()))await this.ctx.storage.setAlarm(Date.now()+4*86400e3);return {ok:true,...this.rankView(R,pid)}}
 async rankGet(pid){await this.ready;return this.rankView((await this.ctx.storage.get('R'))||[],String(pid).slice(0,40))}
 rankView(R,pid){const L=R.slice().sort((a,b)=>(b.perfect-a.perfect)||(b.champ-a.champ)||(b.w-a.w)||(a.l-b.l)||((b.gf-b.ga)-(a.gf-a.ga))||(b.gf-a.gf)||(a.t-b.t));const me=L.findIndex(x=>x.pid===pid);
  const row=(x,i)=>({pos:i+1,nome:x.nome,w:x.w,d:x.d,l:x.l,gf:x.gf,ga:x.ga,champ:x.champ,perfect:x.perfect,me:x.pid===pid});return {total:L.length,top:L.slice(0,20).map(row),eu:me>=0?row(L[me],me):null}}
 async info(){await this.ready;const S=this.S;if(!S)return {exists:false};return {exists:true,jogo:S.jogo,phase:S.phase,people:S.people.length,cfg:S.cfg}}
 async alarm(){/* salas somem 6 h depois de criadas */for(const ws of this.socks.keys()){try{ws.close(1000,'sala encerrada')}catch{}}this.S=null;await this.ctx.storage.deleteAll()}
 async save(){if(this.S)await this.ctx.storage.put('S',this.S)}
 async fetch(req){await this.ready;const u=new URL(req.url),S=this.S;if(!S)return new Response('sala não existe',{status:404});if(S.jogo==='rastro'&&S.r){try{await this.rDB()}catch(e){}}
  const pid=(u.searchParams.get('pid')||'').slice(0,40),nome=(u.searchParams.get('nome')||'Técnico').replace(/[<>]/g,'').trim().slice(0,18)||'Técnico';if(!/^[a-z0-9-]{8,40}$/i.test(pid))return new Response('pid inválido',{status:400});
  let me=S.people.find(p=>p.pid===pid);
  if(!me){if(S.phase!=='lobby')return new Response('a sala já começou',{status:409});if(S.people.length>=(S.jogo==='rastro'?2:S.jogo==='placar'?PMAX:MAXT))return new Response('sala cheia',{status:409});me={pid,nome,seat:null};S.people.push(me);if(!S.host)S.host=pid}
  else me.nome=nome;
  const [c,s]=Object.values(new WebSocketPair());s.accept();this.socks.set(s,pid);me.on=true;me.away=false;
  s.addEventListener('message',e=>{try{if(typeof e.data!=='string'||e.data.length>300000)return;this.onMsg(pid,JSON.parse(e.data))}catch(err){this.send(s,{t:'erro',msg:String(err.message||err).slice(0,200)})}});
  const bye=()=>{this.socks.delete(s);if(![...this.socks.values()].includes(pid)){const p=S.people.find(x=>x.pid===pid);if(p)p.on=false;if(S.phase==='lobby'&&p){S.people=S.people.filter(x=>x!==p);if(S.host===pid)S.host=S.people[0]?.pid||null}this.push()}};
  s.addEventListener('close',bye);s.addEventListener('error',bye);
  this.push();return new Response(null,{status:101,webSocket:c})}
 send(ws,o){try{ws.send(JSON.stringify(o))}catch{}}
 /* estado para cada um: o lote vem com relógio do servidor */
 view(pid){const S=this.S;if(S.jogo==='rastro')return this.rView(pid);if(S.jogo==='placar')return this.pView(pid);return {t:'st',now:Date.now(),me:pid,host:S.host,code:S.code,phase:S.phase,cfg:S.cfg,people:S.people.map(p=>({pid:p.pid,nome:p.nome,on:!!p.on,seat:p.seat,ready:!!p.ready})),
  parts:S.parts,lot:S.lot?{...S.lot,out:[...(S.lot.out||[])],vals:undefined,bp:undefined}:null,li:S.li||0,mkt:S.mkt||[],deals:(S.deals||[]).slice(0,12),offers:(S.offers||[]).filter(o=>o.to===pid||o.from===pid),
  rounds:S.rounds||[],ri:S.ri||0,alive:S.alive||null,champ:S.champ??null,best:S.best??null,steal:S.steal||null,v:++S.v}}
 push(){const S=this.S;if(!S)return;for(const [ws,pid] of this.socks)this.send(ws,this.view(pid));this.dirty=true;if(!this.saving){this.saving=setTimeout(()=>{this.saving=null;this.save()},1500)}}
 seatOf(pid){return this.S.parts.findIndex(p=>p.pid===pid)}
 onMsg(pid,m){const S=this.S;if(S.jogo==='rastro')return this.rMsg(pid,m);if(S.jogo==='placar')return this.pMsg(pid,m);const isHost=S.host===pid,si=this.seatOf(pid),P=S.parts[si];
  switch(m.t){
  case 'cfg':if(!isHost||S.phase!=='lobby')return;{const c=S.cfg,n=m.cfg||{};if(['bra','eng.1','esp.1','ita.1','ger.1','fra.1','arg.1'].includes(n.league))c.league=n.league;if([5,11].includes(n.size))c.size=n.size;if(MINT[n.format])c.format=n.format;if(['sim','nao'].includes(n.market))c.market=n.market;if(['show','hide'].includes(n.overall))c.overall=n.overall;
   const humans=S.people.length;c.bots=Math.max(0,Math.min(MAXT-humans,Math.round(+n.bots||0)));if(humans+c.bots<MINT[c.format])c.bots=MINT[c.format]-humans;this.push();return}
  case 'nome':{const p=S.people.find(x=>x.pid===pid);if(p)p.nome=String(m.nome||'').replace(/[<>]/g,'').trim().slice(0,18)||p.nome;this.push();return}
  case 'form':{if(S.phase==='lobby'){const p=S.people.find(x=>x.pid===pid);if(p&&typeof m.form==='string')p.form=m.form.slice(0,24);this.push();return}
   /* formação e variante só antes de começar */return}
  case 'start':if(!isHost||S.phase!=='lobby')return;return this.start(m);
  case 'bid':if(S.phase!=='auction'||!P)return;P.idle=0;P.auto=false;this.bidBy(si,Math.floor(+m.v));this.push();return;
  case 'pass':if(S.phase!=='auction'||!P||!S.lot||S.lot.sold)return;P.idle=0;P.auto=false;if(!S.lot.out.includes(si))S.lot.out.push(si);this.maybeFast();this.push();return;
  case 'buy':if(S.phase!=='market'||!P)return;this.buy(si,m.j|0,m.k|0);this.push();return;
  case 'offer':if(S.phase!=='market'||!P)return;return this.offer(si,m);
  case 'answer':if(S.phase!=='market')return;return this.answer(pid,m);
  case 'swap':if(!P||!['auction','lineup','cup','market'].includes(S.phase))return;{const a=m.a|0,b=m.b|0;if(P.xi[a]===undefined||P.xi[b]===undefined)return;[P.xi[a],P.xi[b]]=[P.xi[b],P.xi[a]];this.push();return}
  case 'style':if(!P||!['Defensivo','Equilibrado','Ofensivo'].includes(m.s))return;P.style=m.s;this.push();return;
  case 'tac':if(!P||!['lineup','cup'].includes(S.phase))return;{const t=P.tac||(P.tac={a:'meio',m:'media'});if(TATQ.includes(m.a))t.a=m.a;if(TMAR.includes(m.m))t.m=m.m;this.push();return}
  case 'ready':{const p=S.people.find(x=>x.pid===pid);if(!p)return;p.ready=!!m.v;if(S.phase==='market'&&(S.people.every(x=>x.ready||!x.on)||isHost&&m.force))this.closeMarket();else if(S.phase==='lineup'&&(S.people.every(x=>x.ready||!x.on)||isHost&&m.force))this.startCup();else this.push();return}
  case 'ping':return;
  }}
 /* ---------- leilão ---------- */
 fits(slot,p){return Array.isArray(p.fit)&&p.fit.includes(slot)}
 slots(pt){return this.S.forms[pt.form]||[]}
 open(pt,p){return this.slots(pt).map((s,k)=>!pt.xi[k]&&this.fits(s,p)?k:-1).filter(k=>k>=0)}
 left(pt){return pt.xi.filter(x=>!x).length}
 maxBid(pt){return Math.max(0,pt.budget-Math.max(0,this.left(pt)-1))}
 refit(pt){const sl=this.slots(pt),old=pt.xi.filter(Boolean).sort((a,b)=>b.r-a.r);pt.xi=Array(sl.length).fill(null);old.forEach(x=>{const k=sl.findIndex((s,i)=>!pt.xi[i]&&this.fits(s,x));if(k>=0)pt.xi[k]=x;else{const j=pt.xi.findIndex(v=>!v);if(j>=0)pt.xi[j]=x}})}
 start(m){const S=this.S,c=S.cfg;if(!m||!Array.isArray(m.lots)||!m.forms||!m.pos)throw new Error('dados do leilão incompletos');
  const clean=p=>({n:String(p.n).slice(0,60),t:String(p.t||'').slice(0,40),g:'GDMF'.includes(p.g)?p.g:'M',r:Math.max(30,Math.min(99,p.r|0)),pos:p.pos?String(p.pos).slice(0,4):null,age:p.age|0||null,ph:typeof p.ph==='string'&&/^https:\/\//.test(p.ph)?p.ph.slice(0,300):null,fit:Array.isArray(p.fit)?p.fit.map(x=>String(x).slice(0,4)).slice(0,20):[],nat:Array.isArray(p.nat)?p.nat.map(x=>String(x).slice(0,4)).slice(0,20):null});
  S.forms={};for(const [k,v] of Object.entries(m.forms).slice(0,40))if(Array.isArray(v)&&v.length===c.size)S.forms[String(k).slice(0,24)]=v.map(x=>String(x).slice(0,4));S.pos={};for(const [k,v] of Object.entries(m.pos).slice(0,40))S.pos[String(k).slice(0,4)]='GDMF'.includes(v)?v:'M';
  const fk=Object.keys(S.forms);if(!fk.length)throw new Error('formações inválidas');
  S.lots=m.lots.slice(0,400).map(clean);S.filler=(m.filler||[]).slice(0,400).map(clean);S.resv=(Array.isArray(m.res)?m.res:[]).slice(0,200).map(clean);
  const names=BOTN.slice().sort(()=>Math.random()-.5);
  const pf=f=>S.forms[f]?f:S.forms[f+'|Equilibrado']?f+'|Equilibrado':fk[0],sty=f=>String(f).split('|')[1]||pick(['Defensivo','Equilibrado','Equilibrado','Ofensivo']);
  S.parts=[...S.people.map(p=>({pid:p.pid,name:p.nome,budget:100,form:pf(p.form),xi:[],style:'Equilibrado',taste:1,idle:0})),...Array.from({length:c.bots},(_,i)=>{const f=pick(fk);return {bot:1,name:names[i%names.length],budget:100,form:f,xi:[],taste:.85+Math.random()*.3,kind:pick(['craque','equilibrado','equilibrado','economico']),style:sty(f)}})];
  S.parts.forEach(pt=>pt.xi=Array(this.slots(pt).length).fill(null));S.people.forEach((p,i)=>{p.seat=i;p.ready=false});
  S.phase='auction';S.li=0;this.nextLot();clearInterval(this.timer);this.timer=setInterval(()=>this.tick(),250)}
 nextLot(){const S=this.S;if(S.li>=S.lots.length||S.parts.every(pt=>!this.left(pt)))return this.endAuction();
  const p=S.lots[S.li++];S.lot={p,price:0,leader:null,log:[],end:Date.now()+10000,sold:false,out:[]};
  S.parts.forEach((pt,i)=>{if(!this.open(pt,p).length)S.lot.out.push(i)});
  /* técnico humano parado em 2 lotes seguidos passa para o bot até voltar */
  S.parts.forEach((pt,i)=>{if(pt.pid&&!S.lot.out.includes(i)){pt.idle=(pt.idle||0)+1;const on=S.people.find(x=>x.pid===pt.pid)?.on;if(pt.idle>3||!on)pt.auto=true}});this.push()}
 bidBy(i,v){const S=this.S,L=S.lot,pt=S.parts[i];if(!L||L.sold||!(v>L.price)||v>this.maxBid(pt)||!this.open(pt,L.p).length)return false;L.price=v;L.leader=i;L.log.unshift([i,v]);L.log=L.log.slice(0,6);L.out=L.out.filter(x=>x!==i);if(L.end-Date.now()<3000)L.end=Date.now()+3000;if(L.bp){const now=Date.now(),late=(L.end-now)<2600;Object.entries(L.bp).forEach(([j,o])=>{if(+j!==i)o.next=Math.max(o.next,now+(late?rnd(250,900):rnd(600,2200)))})}return true}
 botValue(i,p){const S=this.S,pt=S.parts[i],l=this.left(pt);if(!l)return 0;const a=avg(S.lots.map(x=>x.r)),per=pt.budget/l;let v=per*Math.pow(1.13,p.r-a)*(pt.taste||1);const star=p.r>=a+6;
  if(pt.kind==='craque')v*=star?1.55:.8;else if(pt.kind==='economico')v*=star?.75:1.05;
  const ks=this.open(pt,p);if(ks.length){const sl=this.slots(pt),rest=S.lots.slice(S.li).filter(x=>ks.some(k=>this.fits(sl[k],x))).length;if(rest<ks.length+1)v*=1.6;else if(rest<ks.length*2+2)v*=1.2}
  if(l===1)v=Math.max(v,pt.budget*.9);return Math.max(1,Math.min(this.maxBid(pt),Math.round(v)))}
 /* bots: só os 3 mais interessados disputam; abrem com lance de verdade e respondem com tempo de reação de gente */
 botPlan(L){const S=this.S,now=Date.now();L.bp={};S.parts.forEach((pt,i)=>{if(pt.pid&&!pt.auto)return;const v=this.open(pt,L.p).length?this.botValue(i,L.p):0;L.bp[i]={v,next:now+rnd(900,3200)}});
  Object.entries(L.bp).sort((a,b)=>b[1].v-a[1].v).forEach(([i,b],k)=>{if(k>=3||b.v<2)b.quit=now+rnd(1500,4500)})}
 maybeFast(){const S=this.S,L=S.lot;if(L&&!L.sold&&S.parts.every((pt,i)=>i===L.leader||L.out.includes(i)))L.end=Math.min(L.end,Date.now()+900)}
 tick(){const S=this.S;if(!S||S.phase!=='auction'||!S.lot)return;const L=S.lot,now=Date.now();if(L.sold)return;let ch=false;if(!L.bp)this.botPlan(L);
  /* humano que virou "auto" entra no plano do bot */
  S.parts.forEach((pt,i)=>{if(pt.auto&&!L.bp[i])L.bp[i]={v:this.open(pt,L.p).length?this.botValue(i,L.p):0,next:now+rnd(900,2500)}});
  for(const [k,b] of Object.entries(L.bp)){const i=+k,pt=S.parts[i];if((pt.pid&&!pt.auto)||L.out.includes(i)||L.leader===i)continue;
   if(b.quit){if(now>=b.quit){L.out.push(i);ch=true}continue}
   if(!this.open(pt,L.p).length||this.maxBid(pt)<=L.price||b.v<=L.price){b.gone??=now+rnd(600,1800);if(now>=b.gone){L.out.push(i);ch=true}continue}
   if(now<b.next)continue;const gap=b.v-L.price,inc=L.price===0?Math.max(1,Math.round(b.v*rnd(.25,.45))):gap>8?Math.max(2,Math.round(gap*rnd(.25,.45))):gap>3?pick([1,2,2,3]):1;
   if(this.bidBy(i,Math.min(b.v,this.maxBid(pt),L.price+inc)))ch=true;else b.next=now+800}
  this.maybeFast();
  if(now>=L.end){L.sold=true;if(L.leader==null)L.res='Ninguém deu lance';else{const pt=S.parts[L.leader],nat=L.p.nat||[],sl=this.slots(pt),k=this.open(pt,L.p).sort((a,b)=>(nat.includes(sl[b])-nat.includes(sl[a]))||a-b)[0];pt.xi[k]={...L.p,paid:L.price};pt.budget-=L.price;L.res=pt.name+' leva por R$ '+L.price}
   ch=true;setTimeout(()=>{if(this.S?.phase==='auction')this.nextLot()},1500)}
  if(ch)this.push()}
 endAuction(){const S=this.S;clearInterval(this.timer);this.timer=null;S.lot=null;const key=p=>p.n+'|'+p.t,owned=new Set(S.parts.flatMap(pt=>pt.xi.filter(Boolean).map(key)));
  const rest=[...S.lots,...S.filler].filter(p=>!owned.has(key(p))).sort((a,b)=>a.r-b.r);const seen=new Set();
  S.parts.forEach(pt=>this.slots(pt).forEach((sl,k)=>{if(pt.xi[k])return;const j=rest.findIndex(p=>!seen.has(key(p))&&this.fits(sl,p));if(j>=0){seen.add(key(rest[j]));pt.xi[k]={...rest[j],paid:0,sobra:1}}}));
  S.mkt=[...S.lots.filter(p=>!owned.has(key(p))&&!seen.has(key(p))),...(S.resv||[]).filter(p=>!owned.has(key(p))&&!seen.has(key(p))).map(p=>({...p,res:1}))].sort((a,b)=>b.r-a.r);S.deals=[];S.offers=[];S.people.forEach(p=>p.ready=false);
  S.phase=S.cfg.market==='sim'?'market':'lineup';this.push()}
 /* ---------- mercado ---------- */
 price(p){return Math.max(1,Math.round(Math.pow(1.16,p.r-72)*3))}
 worst(pt,p){let b=-1,br=999;this.slots(pt).forEach((s,k)=>{const x=pt.xi[k];if(x&&this.fits(s,p)&&x.r<br){br=x.r;b=k}});return b}
 buy(i,j,k){const S=this.S,pt=S.parts[i],p=S.mkt[j];if(!p||!this.fits(this.slots(pt)[k],p)||this.price(p)>pt.budget)return false;const out=pt.xi[k];pt.budget-=this.price(p);pt.xi[k]={...p,paid:this.price(p)};S.mkt.splice(j,1);if(out){const {paid,sobra,...o}=out;S.mkt.push(o);S.mkt.sort((a,b)=>b.r-a.r)}S.deals.unshift(pt.name+' comprou '+p.n+' por R$ '+this.price(p)+(out?' ('+out.n+' saiu)':''));return true}
 tradeOk(a,ka,b,kb){const S=this.S,A=S.parts[a],B=S.parts[b],x=A.xi[ka],y=B.xi[kb];if(!x||!y)return 'Escolha os dois jogadores.';if(!this.fits(this.slots(B)[kb],x))return B.name+' não tem onde usar '+x.n+'.';if(!this.fits(this.slots(A)[ka],y))return y.n+' não encaixa na vaga de '+x.n+'.';return ''}
 doTrade(o){const S=this.S,A=S.parts[o.a],B=S.parts[o.b],x=A.xi[o.ka],y=B.xi[o.kb];A.xi[o.ka]=y;B.xi[o.kb]=x;A.budget-=o.cash;B.budget+=o.cash;S.deals.unshift('Troca: '+x.n+(o.cash?' + R$ '+o.cash:'')+' ('+A.name+') por '+y.n+' ('+B.name+')')}
 offer(si,m){const S=this.S,b=m.b|0,ka=m.ka|0,kb=m.kb|0,cash=Math.max(0,Math.min(S.parts[si].budget,m.cash|0)),B=S.parts[b];if(!B||b===si)return;const err=this.tradeOk(si,ka,b,kb),pid=S.parts[si].pid;
  const tell=msg=>{for(const [ws,p] of this.socks)if(p===pid)this.send(ws,{t:'msg',msg})};if(err)return tell(err);
  const o={id:crypto.randomUUID().slice(0,8),a:si,ka,b,kb,cash,from:pid,to:B.pid||null,txt:S.parts[si].name+' oferece '+S.parts[si].xi[ka].n+(cash?' + R$ '+cash:'')+' por '+B.xi[kb].n};
  if(B.bot||B.auto&&!B.pid){const gain=(S.parts[si].xi[ka].r-B.xi[kb].r)*3+cash*1.1-(B.taste>1?2:1);if(gain>=0){this.doTrade(o);tell(B.name+' aceitou.')}else tell(B.name+' recusou: quer mais dinheiro ou um jogador melhor.');this.push();return}
  S.offers=(S.offers||[]).filter(x=>!(x.from===pid&&x.to===o.to));S.offers.push(o);tell('Proposta enviada para '+B.name+'.');this.push()}
 answer(pid,m){const S=this.S,o=(S.offers||[]).find(x=>x.id===m.id&&x.to===pid);if(!o)return;S.offers=S.offers.filter(x=>x!==o);
  if(m.ok){const err=this.tradeOk(o.a,o.ka,o.b,o.kb);if(!err&&S.parts[o.a].budget>=o.cash)this.doTrade(o);else S.deals.unshift('Troca cancelada: '+(err||'sem dinheiro'))}else S.deals.unshift(S.parts[o.b].name+' recusou a proposta de '+S.parts[o.a].name);this.push()}
 closeMarket(){const S=this.S;S.parts.forEach((pt,i)=>{if(!pt.bot)return;for(let g=0;g<3;g++){let bj=-1,bk=-1,bg=1;S.mkt.forEach((p,j)=>{if(this.price(p)>pt.budget)return;const k=this.worst(pt,p);if(k<0)return;const d=p.r-pt.xi[k].r;if(d>bg){bg=d;bj=j;bk=k}});if(bj<0)break;this.buy(i,bj,bk)}});
  S.offers=[];S.people.forEach(p=>p.ready=false);S.phase='lineup';this.push()}
 /* ---------- campeonato (rodadas a cada 7 s para todos) ---------- */
 str(pt){const S=this.S,sl=this.slots(pt),xs=sl.map((s,k)=>{const x=pt.xi[k];return {s,g:S.pos[s]||'M',r:x?(!this.fits(s,x)?x.r-12:Array.isArray(x.nat)&&!x.nat.includes(s)?x.r-6:x.r):38}}),A=a=>a.length?avg(a.map(x=>x.r)):45;
  let att,def;if(S.cfg.size===5){att=A(xs.slice(1).filter(x=>x.g!=='D'))*.75+A(xs.slice(1))*.25;def=xs[0].r*.4+A(xs.slice(1).filter(x=>x.g!=='F'))*.6}else{att=A(xs.filter(x=>'MF'.includes(x.g)));def=A(xs.filter(x=>'GD'.includes(x.g)))}
  const st=pt.style==='Ofensivo'?[2.5,-2.5]:pt.style==='Defensivo'?[-2.5,2.5]:[0,0];return {att:att+st[0],def:def+st[1],ovr:Math.round(A(xs))}}
 lam(a,b){const base=this.S.cfg.size===5?1.9:1.3;return Math.max(base*.18,Math.min(base*2.6,base*Math.exp((a.att-b.def)/16)))}
 pois(l){let L=Math.exp(-l),k=0,p=1;do{k++;p*=Math.random()}while(p>L);return k-1}
 pens(){let a=0,b=0;for(let i=0;i<5;i++){if(Math.random()<.74)a++;if(Math.random()<.74)b++}while(a===b){if(Math.random()<.74)a++;if(Math.random()<.74)b++}return [a,b]}
 scorer(i){const xi=this.S.parts[i].xi.filter(Boolean),w=xi.map(x=>x.g==='F'?5:x.g==='M'?2.5:x.g==='D'?.8:0),t=w.reduce((a,b)=>a+b,0);let r=Math.random()*t;for(let k=0;k<xi.length;k++){r-=w[k];if(r<=0)return xi[k].n}return xi[0]?.n||'—'}
 startCup(){const S=this.S,n=S.parts.length;S.parts.forEach(pt=>{pt.p=pt.w=pt.d=pt.l=pt.gf=pt.ga=0;if(!pt.tac)pt.tac={a:'meio',m:'media'}});const ids=S.parts.map((_,i)=>i),arr=n%2?[...ids,-1]:ids.slice(),R=arr.length-1,rr=[];
  for(let r=0;r<R;r++){const g=[];for(let i=0;i<arr.length/2;i++){const a=arr[i],b=arr[arr.length-1-i];if(a>=0&&b>=0)g.push(r%2?[b,a]:[a,b])}rr.push(g);arr.splice(1,0,arr.pop())}
  const f=S.cfg.format;S.rounds=f==='mata'?[]:(f==='liga'?[...rr,...rr.map(r=>r.map(([a,b])=>[b,a]))]:rr).map((g,i)=>({label:'Rodada '+(i+1),games:g,ko:false}));S.ri=0;S.alive=null;S.ko=f!=='liga';S.people.forEach(p=>p.ready=false);S.phase='cup';this.push();clearInterval(this.timer);this.timer=null;setTimeout(()=>this.round(),2500)}
 table(){return this.S.parts.map((pt,i)=>({i,p:pt.p||0,sg:(pt.gf||0)-(pt.ga||0),gf:pt.gf||0})).sort((a,b)=>b.p-a.p||b.sg-a.sg||b.gf-a.gf)}
 /* força para a tática: posição natural 0, improvisado −6, fora −12 */
 pen(s,x){return !x?0:!this.fits(s,x)?12:Array.isArray(x.nat)&&!x.nat.includes(s)?6:0}
 tq(pt,plan){const S=this.S,sl=this.slots(pt),v=sl.map((s,k)=>({s,r:pt.xi[k]?pt.xi[k].r-this.pen(s,pt.xi[k]):38})),A=f=>{const a=v.filter(f);return a.length?avg(a.map(x=>x.r)):null};
  const W=S.cfg.size===5?{lat:['MEI','ATA'],meio:['MEI'],longa:['ATA'],contra:['ATA'],sup:['DEF','MEI']}:{lat:['LD','LE','MD','ME','PD','PE'],meio:['VOL','MC','MEI'],longa:['CA'],contra:['PD','PE','CA'],sup:['ZAG','GOL','VOL']};
  const main=A(x=>W[plan].includes(x.s)),fin=A(x=>S.cfg.size===5?x.s==='ATA':['CA','PD','PE'].includes(x.s)),sup=A(x=>W.sup.includes(x.s)),all=A(x=>!['GOL','DEF','ZAG','LD','LE'].includes(x.s))||50;
  const m=main==null?all-5:main,f=fin==null?all-3:fin;return plan==='longa'?m*.6+(sup??all)*.15+f*.25:plan==='contra'?m*.7+(sup??all)*.3:m*.6+f*.4}
 strT(pt,opp){const b=this.str({...pt,style:'Equilibrado'}),t=pt.tac||{a:'meio',m:'media'},o=opp.tac||{a:'meio',m:'media'};let att=this.tq(pt,t.a)+(t.m==='alta'?2:t.m==='baixa'?-5:0),def=b.def+(t.m==='baixa'?3:t.m==='alta'?-1:0);
  if(this.S.cfg.size===11){const sl=this.slots(pt),eq=this.S.forms[String(pt.form).split('|')[0]+'|Equilibrado']||sl,n=(L,cs)=>L.filter(x=>cs.includes(x)).length,AT=['MEI','PD','PE','CA'];def+=1.5*(n(sl,['VOL'])-n(eq,['VOL']));att+=1.5*(n(sl,AT)-n(eq,AT))}
  return {att,def,mx:MX[t.a][o.m]}}
 lamT(A,B){const base=this.S.cfg.size===5?1.9:1.3;return Math.max(base*.15,Math.min(base*2.8,base*Math.exp((A.att-B.def)/16)*A.mx))}
 botTac(pt){const best=TATQ.map(a=>[a,this.tq(pt,a)]).sort((x,y)=>y[1]-x[1]);pt.tac={a:Math.random()<.7?best[0][0]:best[1][0],m:pick(['alta','media','media','baixa'])}}
 botAdjust(pt,opp,losing){const o=opp.tac||{a:'meio',m:'media'};if(!losing&&Math.random()<.6)return false;const ma=Object.entries(MX[o.a]).sort((a,b)=>a[1]-b[1])[0][0],aa=TATQ.map(a=>[a,this.tq(pt,a)*MX[a][o.m]]).sort((x,y)=>y[1]-x[1])[0][0];
  const old=pt.tac.a+pt.tac.m;pt.tac={a:Math.random()<.75?aa:pt.tac.a,m:Math.random()<.7?ma:pt.tac.m};return old!==pt.tac.a+pt.tac.m}
 shoot(a,b){const S=this.S,tk=i=>S.parts[i].xi.filter(x=>x&&x.g!=='G').sort((x,y)=>('FMD'.indexOf(x.g)-'FMD'.indexOf(y.g))||y.r-x.r),gk=i=>(S.parts[i].xi.find(x=>x&&x.g==='G')||{r:60}).r;
  const T=[tk(a),tk(b)],G=[gk(b),gk(a)],K=[],sc=[0,0];let n=0;const done=()=>{if(n<10){const ka=Math.ceil(n/2),kb=Math.floor(n/2);return sc[0]>sc[1]+(5-kb)||sc[1]>sc[0]+(5-ka)}return n%2===0&&sc[0]!==sc[1]};
  while(!done()&&n<40){const sd=n%2,L=T[sd],x=L[Math.floor(n/2)%Math.max(1,L.length)]||{n:'—',r:60},ok=Math.random()<Math.max(.55,Math.min(.9,.74+(x.r-G[sd])/250));if(ok)sc[sd]++;K.push([sd,x.n,ok]);n++}return {K,sc}}
 /* rodada ao vivo para a sala: minuto a minuto, intervalo de 12 s para mexer na tática, pênaltis cobrança a cobrança no mata-mata */
 round(){const S=this.S;if(!S||S.phase!=='cup')return;let R=S.rounds[S.ri];
  if(!R){if(S.ko){let al=S.alive;if(!al){const t=this.table();al=S.cfg.format==='mata'?t.map(x=>x.i).sort(()=>Math.random()-.5):t.slice(0,S.parts.length>=6?4:2).map(x=>x.i);if(S.cfg.format==='mata'){let p=1;while(p*2<=al.length)p*=2;al=al.slice(0,Math.max(2,p))}S.alive=al}
    if(S.alive.length>1){const s2=S.alive.slice(),g=[];while(s2.length>1)g.push([s2.shift(),s2.pop()]);S.rounds.push({label:S.alive.length===2?'Final':S.alive.length===4?'Semifinal':S.alive.length===8?'Quartas':'Mata-mata',games:g,ko:true});R=S.rounds[S.ri]}
    else{S.champ=S.alive[0];return this.finish()}}else{S.champ=this.table()[0].i;return this.finish()}}
  R.games.forEach(([a,b])=>[a,b].forEach(i=>{const pt=S.parts[i];if(pt.bot||(pt.auto&&!S.people.find(p=>p.pid===pt.pid)?.on))this.botTac(pt)}));
  R.live={min:0,pre:true,preEnd:Date.now()+10000,ht:false,htEnd:0,games:R.games.map(()=>({sc:[0,0],ev:[],pk:null,pki:0,done:false}))};this.push();clearInterval(this.timer);this.timer=setInterval(()=>this.liveTick(),350)}
 lv(){const S=this.S,R=S.rounds[S.ri];if(!R||!R.live)return;const msg={t:'lv',ri:S.ri,live:R.live,tacs:S.parts.map(pt=>pt.tac||null)};for(const [ws] of this.socks)this.send(ws,msg)}
 liveTick(){const S=this.S;if(!S||S.phase!=='cup')return clearInterval(this.timer);const R=S.rounds[S.ri],L=R&&R.live;if(!L)return;const k=S.cfg.size===5?40:90,now=Date.now();
  if(L.pre){if(now<L.preEnd)return;L.pre=false;this.lv();return}if(L.ht){if(now<L.htEnd)return;L.ht=false;this.lv();return}
  if(L.min<k){L.min++;R.games.forEach(([a,b],gi)=>{const g=L.games[gi],pa=S.parts[a],pb=S.parts[b],A=this.strT(pa,pb),B=this.strT(pb,pa);
    if(Math.random()<this.lamT(A,B)/k){g.sc[0]++;g.ev.unshift([L.min,a,this.scorer(a)])}if(Math.random()<this.lamT(B,A)/k){g.sc[1]++;g.ev.unshift([L.min,b,this.scorer(b)])}g.ev=g.ev.slice(0,14)});
   if(L.min===Math.floor(k/2)){L.ht=true;L.htEnd=now+12000;R.games.forEach(([a,b],gi)=>{const g=L.games[gi];[[a,b,g.sc[0]<g.sc[1]],[b,a,g.sc[1]<g.sc[0]]].forEach(([x,y,los])=>{const pt=S.parts[x];if((pt.bot||pt.auto)&&this.botAdjust(pt,S.parts[y],los))g.ev.unshift([L.min,-1,pt.name+' muda: '+TN[pt.tac.a]+' · '+TN[pt.tac.m]])})})}
   if(L.min===k)R.games.forEach(([a,b],gi)=>{const g=L.games[gi];if(R.ko&&g.sc[0]===g.sc[1]){g.pk=this.shoot(a,b);g.pki=0;g.ev.unshift([k,-1,'Empate: pênaltis'])}else g.done=true});
   this.lv();return}
  /* pênaltis */
  L.pt=(L.pt||0)+1;if(L.pt%2)return;let more=false;L.games.forEach(g=>{if(g.pk&&!g.done){if(g.pki<g.pk.K.length-1){g.pki++;more=true}else g.done=true}});
  if(more){this.lv();return}
  if(L.games.every(g=>g.done)){clearInterval(this.timer);this.timer=null;
   R.res=R.games.map(([a,b],gi)=>{const g=L.games[gi];return [g.sc[0],g.sc[1],g.pk?g.pk.sc:null,g.ev.filter(e=>e[1]>=0).map(e=>[e[1],e[2]])]});
   R.games.forEach(([a,b],kk)=>{const [x,y,pz]=R.res[kk],A=S.parts[a],B=S.parts[b];if(!R.ko){A.gf+=x;A.ga+=y;B.gf+=y;B.ga+=x;if(x>y){A.p+=3;A.w++;B.l++}else if(y>x){B.p+=3;B.w++;A.l++}else{A.p++;B.p++;A.d++;B.d++}}else{const aw=x>y||(x===y&&pz[0]>pz[1]);S.alive=S.alive.filter(t=>t!==(aw?b:a))}});
   R.done=true;R.live.end=true;S.ri++;this.push();setTimeout(()=>this.round(),7000)}}
 finish(){const S=this.S;clearInterval(this.timer);this.timer=null;S.phase='done';const eff=S.parts.map((pt,i)=>({i,v:this.str(pt).ovr/Math.max(1,100-pt.budget)})).sort((a,b)=>b.v-a.v);S.best=eff[0].i;
  S.steal=S.parts.flatMap((pt,i)=>pt.xi.filter(Boolean).map(x=>({n:x.n,r:x.r,paid:x.paid,by:i}))).sort((a,b)=>(b.r/Math.max(1,b.paid))-(a.r/Math.max(1,a.paid)))[0]||null;this.push();this.save()}
 /* ---------- Rastro: quem é o jogador pelos clubes, 1x1, primeiro a 5 ---------- */
 async rDB(){if(RDB)return RDB;for(const b of ['portal','claude-140']){try{const r=await fetch('https://raw.githubusercontent.com/Paulohmf1/sacasfoot/'+b+'/hosting/salas/rastro.json',{cf:{cacheTtl:600}});if(r.ok){RDB=await r.json();return RDB}}catch(e){}}throw new Error('banco do Rastro indisponível')}
 rView(pid){const S=this.S,R=S.r,cur=R?.cur,DB=RDB,step=cur?cur.step:-1;
  const clubs=cur&&DB?DB.players[cur.pi][6].slice(0,cur.done?99:step+1).map((c,k)=>[...DB.clubs[c],DB.players[cur.pi][7][k]]):[];
  const ans=cur&&cur.done&&DB?{n:DB.players[cur.pi][0],img:DB.players[cur.pi][5],pos:DB.players[cur.pi][3],c:DB.players[cur.pi][4]}:null;
  return {t:'st',jogo:'rastro',now:Date.now(),me:pid,host:S.host,code:S.code,phase:S.phase,cfg:S.cfg,people:S.people.map(p=>({pid:p.pid,nome:p.nome,on:!!p.on,ready:!!p.ready})),
   pts:R?R.pts:{},goal:5,round:R?R.n:0,cur:cur?{step,end:cur.end,done:!!cur.done,clubs,more:!cur.done&&step+1<DB.players[cur.pi][6].length,ans,res:cur.res||null,
    g:Object.fromEntries(Object.entries(cur.g).map(([k,v])=>[k,cur.stepDone?v:k===pid?{txt:v.txt}:{hid:1}])),hist:cur.hist}:null,winner:R?.winner||null,v:++S.v}}
 rNorm(s){return String(s||'').normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/-/g,' ').replace(/[^a-z0-9 ]/g,'').replace(/\s+/g,' ').trim()}
 rMsg(pid,m){const S=this.S,isHost=S.host===pid;
  switch(m.t){
  case 'cfg':if(!isHost||S.phase!=='lobby')return;if(['facil','medio','dificil'].includes(m.cfg?.lvl))S.cfg.lvl=m.cfg.lvl;this.push();return;
  case 'nome':{const p=S.people.find(x=>x.pid===pid);if(p)p.nome=String(m.nome||'').replace(/[<>]/g,'').trim().slice(0,18)||p.nome;this.push();return}
  case 'start':if(!isHost||(S.phase!=='lobby'&&S.phase!=='over'))return;if(S.people.length<2){this.tellPid(pid,'Espere o outro jogador entrar na sala.');return}this.rStart().catch(e=>this.tellPid(pid,'Não deu para começar: '+e.message));return;
  case 'guess':return this.rGuess(pid,m.txt);
  case 'away':return this.rGuess(pid,'',true);
  case 'ping':return;}}
 tellPid(pid,msg){for(const [ws,p] of this.socks)if(p===pid)this.send(ws,{t:'msg',msg})}
 async rStart(){const S=this.S,DB=await this.rDB(),min={facil:90,medio:65,dificil:0}[S.cfg.lvl]??90;
  const idx=DB.players.map((p,i)=>[p,i]).filter(([p])=>p[1]>=min).map(x=>x[1]).sort(()=>Math.random()-.5);
  S.r={pts:Object.fromEntries(S.people.map(p=>[p.pid,0])),deck:idx,n:0,cur:null,winner:null};S.phase='play';this.rNext()}
 rNext(){const S=this.S,R=S.r;clearTimeout(this.rt);if(!R.deck.length)R.deck=RDB.players.map((_,i)=>i).sort(()=>Math.random()-.5);
  R.n++;R.cur={pi:R.deck.shift(),step:0,end:Date.now()+20000,g:{},hist:[],done:false};this.push();this.rt=setTimeout(()=>this.rResolve(),20000)}
 rGuess(pid,txt,away){const S=this.S,cur=S.r?.cur;if(S.phase!=='play'||!cur||cur.done||cur.g[pid]||!S.r.pts.hasOwnProperty(pid))return;const t=away?'(saiu da tela)':String(txt||'').slice(0,60).trim();if(!t)return;
  const ok=!away&&RDB.players[cur.pi][8].includes(this.rNorm(t));cur.g[pid]=away?{txt:t,ok:false,away:1}:{txt:t,ok};this.push();if(S.people.every(p=>cur.g[p.pid]||!p.on)){clearTimeout(this.rt);this.rt=setTimeout(()=>this.rResolve(),700)}}
 rResolve(){const S=this.S,R=S.r,cur=R?.cur;if(!cur||cur.done)return;const P=RDB.players[cur.pi],right=Object.entries(cur.g).filter(([,v])=>v.ok).map(([k])=>k);
  cur.stepDone=true;cur.hist.push({step:cur.step,g:{...cur.g}});const name=p=>S.people.find(x=>x.pid===p)?.nome||'?';
  if(right.length>=2){cur.res={kind:'anulado',txt:'Os dois acertaram no mesmo escudo: ponto anulado.'}}
  else if(right.length===1){R.pts[right[0]]++;cur.res={kind:'ponto',who:right[0],txt:name(right[0])+' acertou e marca o ponto.'}}
  else if(cur.step+1<P[6].length){cur.step++;cur.g={};cur.stepDone=false;cur.end=Date.now()+20000;this.push();this.rt=setTimeout(()=>this.rResolve(),20000);return}
  else cur.res={kind:'ninguem',txt:'Ninguém acertou. Era '+P[0]+'.'};
  cur.done=true;const win=Object.entries(R.pts).find(([,v])=>v>=5);if(win){R.winner=win[0];S.phase='over'}this.push();if(!win)this.rt=setTimeout(()=>this.rNext(),6500)}
 /* ---------- Placar Perfeito online: mesma semente para todos; cada um monta o XI no navegador e manda o resultado ---------- */
 pView(pid){const S=this.S;return {t:'st',jogo:'placar',now:Date.now(),me:pid,host:S.host,code:S.code,phase:S.phase,cfg:S.cfg,seed:S.phase==='lobby'?null:S.seed,round:S.pn||0,
  people:S.people.map(p=>({pid:p.pid,nome:p.nome,on:!!p.on,res:p.res||null})),v:++S.v}}
 pMsg(pid,m){const S=this.S,isHost=S.host===pid,me=S.people.find(x=>x.pid===pid);
  switch(m.t){
  case 'cfg':if(!isHost||S.phase==='play')return;{const n=m.cfg||{},c=S.cfg;if(PCK.includes(n.ck))c.ck=n.ck;if(['classic','almanaque'].includes(n.mode))c.mode=n.mode;if(['facil','normal','dificil'].includes(n.diff))c.diff=n.diff;if(S.phase==='done')S.phase='lobby';this.push();return}
  case 'nome':{if(me)me.nome=String(m.nome||'').replace(/[<>]/g,'').trim().slice(0,18)||me.nome;this.push();return}
  case 'start':if(!isHost||S.phase==='play')return;if(S.people.length<2){this.tellPid(pid,'Espere pelo menos mais uma pessoa entrar na sala.');return}
   S.seed=Math.random().toString(36).slice(2,10);S.pn=(S.pn||0)+1;S.people.forEach(p=>p.res=null);S.phase='play';this.push();return;
  case 'res':{if(S.phase!=='play'||!me||me.res)return;const r=m.res||{},n=x=>Math.max(0,Math.min(99,x|0));
   me.res={w:n(r.w),d:n(r.d),l:n(r.l),gf:Math.min(999,Math.max(0,r.gf|0)),ga:Math.min(999,Math.max(0,r.ga|0)),champ:!!r.champ,perfect:!!r.perfect,pos:r.pos==null?null:n(r.pos),ovr:n(r.ovr),
    xi:Array.isArray(r.xi)?r.xi.slice(0,11).map(x=>String(x||'').replace(/[<>]/g,'').slice(0,60)):[],card:String(r.card||'').replace(/[<>]/g,'').slice(0,60)};
   if(S.people.every(p=>p.res||!p.on))S.phase='done';this.push();return}
  case 'fim':if(!isHost||S.phase!=='play')return;S.phase='done';this.push();return;
  case 'ping':return;}}
}
let RDB=null;
