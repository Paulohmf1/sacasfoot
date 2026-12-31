/* 2.0.28 — três minigames novos, pedidos pelo Paulo (27/12/2026):
   Jogo da Velha do Futebol (grade do dia igual para todos + 1x1 online/contra bot), Pênaltis 1x1 e Escalação Misteriosa (online/contra bot).
   Online: quem cria a sala roda o jogo no próprio navegador (o "motor") e manda o estado público para o servidor de salas, que repassa as jogadas dos outros.
   Dados: jogadores do Placar Perfeito (PP90: Copas e clubes) e titulares de mata-mata das Copas 1970–2022 (ESC228, Fjelstul World Cup Database). */
(function(){
if(typeof PP90==='undefined')return;
const SRV='https://tadesacas-salas.nossavi.workers.dev',WC=PP90.wc.cups,CL=PP90.cl,KEY='sacas.mg228';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const nz=s=>String(s||'').normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/-/g,' ').replace(/[^a-z0-9 ]/g,'').replace(/\s+/g,' ').trim();
const mul=a=>function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const hash=s=>{let h=2166136261;for(const c of String(s))h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0};
const today=()=>new Date(Date.now()-3*3600e3).toISOString().slice(0,10);
const shuf=(a,r)=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const pid=()=>{let p='';try{p=localStorage.getItem('sacas.pid')||''}catch(e){}if(!/^[a-f0-9]{16}$/.test(p)){p=[...crypto.getRandomValues(new Uint8Array(8))].map(b=>b.toString(16).padStart(2,'0')).join('');try{localStorage.setItem('sacas.pid',p)}catch(e){}}return p};
const nome=()=>{try{return localStorage.getItem('sacas.nome')||''}catch(e){return ''}};
const setNome=v=>{try{localStorage.setItem('sacas.nome',String(v||'').trim().slice(0,18))}catch(e){}};
const ld=()=>{try{return JSON.parse(localStorage.getItem(KEY)||'{}')||{}}catch(e){return {}}};
const sv=o=>{try{localStorage.setItem(KEY,JSON.stringify(o))}catch(e){}};
const crest=(n,flag)=>{const u=(window.CRESTS_PP||{})[n];return u?'<img src="'+esc(u)+'" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.remove()">':(flag?'<span style="font-size:24px">'+esc(flag)+'</span>':'')};
const toastM=m=>{try{typeof toast==='function'?toast(m):0}catch(e){}};

/* ================= índice de jogadores (para o Jogo da Velha) ================= */
let IX=null;
function index(){if(IX)return IX;const P=new Map(),get=(n)=>{const k=nz(n);let e=P.get(k);if(!e){e={n,k,cl:new Set(),nat:new Set(),cup:new Set(),g:new Set()};P.set(k,e)}return e};
 const CLUBS=new Map(),NATS=new Map();
 for(const [comp,C] of Object.entries(CL.comps))for(const c of C.clubs){const ck=nz(c.n);if(!CLUBS.has(ck))CLUBS.set(ck,{t:'cl',k:ck,n:c.n,f:c.a});for(const rows of Object.values(c.s))for(const [pi] of rows){const P0=CL.players[pi];if(!P0)continue;const e=get(P0[0]);e.cl.add(ck);e.g.add(P0[1])}}
 for(const [y,T] of Object.entries(WC))for(const t of T){const tk=nz(t[0]);if(!NATS.has(tk))NATS.set(tk,{t:'nat',k:tk,n:t[0],f:t[1]});for(const p of t[3]){const e=get(p[2]);e.nat.add(tk);e.cup.add(+y);e.g.add(p[1])}}
 const L=[...P.values()];
 const C=[];const BIG=new Set(['flamengo','corinthians','palmeiras','sao paulo','santos','vasco da gama','fluminense','gremio','internacional','cruzeiro','atletico mineiro','botafogo','real madrid','barcelona','milan','inter de milao','internazionale','juventus','bayern de munique','manchester united','liverpool','chelsea','arsenal','boca juniors','river plate','paris saint germain','atletico de madrid','manchester city','borussia dortmund','ajax','porto','benfica','napoli','roma','lazio','tottenham hotspur','valencia','sevilla','penarol','nacional'].map(nz));
 const has=(e,c)=>c.t==='cl'?e.cl.has(c.k):c.t==='nat'?e.nat.has(c.k):c.t==='cup'?e.cup.has(c.k):e.g.has(c.k);
 const cnt=c=>L.filter(e=>has(e,c)).length;
 for(const c of CLUBS.values()){const n=cnt(c);if(n>=40){c.w=(BIG.has(c.k)?8:.6)*Math.log(n);C.push(c)}}
 for(const c of NATS.values()){const n=cnt(c);if(n>=60){c.w=(['brasil','argentina','alemanha','italia','franca','inglaterra','espanha','holanda','uruguai','portugal'].includes(c.k)?2.5:.8)*Math.log(n);C.push(c)}}
 for(const y of Object.keys(WC).map(Number))if(y>=1958&&y<=2022)C.push({t:'cup',k:y,n:'Copa '+y,w:y>=1982?4:2.5});
 C.push({t:'pos',k:'G',n:'Goleiro',w:1.5},{t:'pos',k:'D',n:'Defensor',w:4},{t:'pos',k:'M',n:'Meio-campista',w:4},{t:'pos',k:'F',n:'Atacante',w:4});
 IX={P,L,C,has};return IX}
const SUBN={cl:'clube',nat:'seleção',cup:'jogou essa Copa',pos:'posição'};
function cellAns(I,a,b){return I.L.filter(e=>I.has(e,a)&&I.has(e,b))}
/* sorteia 3 linhas e 3 colunas em que toda casa tem pelo menos "min" respostas */
function makeGrid(seed,min){const I=index(),r=mul(hash('vel'+seed));for(let tries=0;tries<4000;tries++){
  const pool=I.C.map(c=>[c,Math.pow(r(),1/(c.w||1))]).sort((a,b)=>b[1]-a[1]).map(x=>x[0]),rows=[],cols=[];let pos=0,nat=0,ncl=0;
  const ok=(c,side)=>{if(c.t==='pos'&&pos)return false;if(c.t==='nat'&&nat>=2)return false;if(c.t==='cl'&&ncl>=4)return false;return ![...rows,...cols].some(x=>x.t===c.t&&x.k===c.k)};
  for(const c of pool){if(rows.length===3&&cols.length===3)break;const side=rows.length<=cols.length&&rows.length<3?rows:cols;if(!ok(c))continue;
   // nada de seleção com seleção, posição com posição, Copa com Copa do mesmo lado oposto inválido
   const other=side===rows?cols:rows;if(other.some(o=>(o.t==='nat'&&c.t==='nat')||(o.t==='pos'&&c.t==='pos')))continue;
   if(other.some(o=>cellAns(I,o,c).length<min))continue;side.push(c);if(c.t==='pos')pos++;if(c.t==='nat')nat++;if(c.t==='cl')ncl++}
  if(rows.length===3&&cols.length===3&&rows.every(a=>cols.every(b=>cellAns(I,a,b).length>=min)))return {rows,cols}}
 return null}
const crit=c=>({t:c.t,k:c.k,n:c.n,f:c.f||''});
function sugs(q){const I=index(),k=nz(q);if(k.length<3)return [];const out=[];for(const e of I.L){if(e.k.includes(k)){out.push(e);if(out.length>40)break}}
 return out.sort((a,b)=>(b.k.startsWith(k)-a.k.startsWith(k))||(a.k.split(' ').some(w=>w.startsWith(k))?-1:0)||a.n.length-b.n.length).slice(0,8)}
const LINES=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];

/* ================= motores ================= */
/* cada motor: players [{id,nome,bot}], act(id,a), tick(), view() (público), done */
function VelhaEngine(players,seed,lvl){const g=makeGrid(seed,2);const E={jogo:'velha',players,rows:g.rows.map(crit),cols:g.cols.map(crit),b:Array(9).fill(null),used:[],turn:0,end:Date.now()+30000,log:[],win:null,line:null,moves:0,fim:false,lvl:lvl||'medio'};
 const pl=i=>players[i];
 function next(){E.turn=1-E.turn;E.end=Date.now()+30000;E.moves++;check();if(!E.fim&&pl(E.turn).bot)botPlan()}
 function check(){for(const L of LINES){const a=E.b[L[0]];if(a&&L.every(i=>E.b[i]&&E.b[i].w===a.w)){E.win=a.w;E.line=L;E.fim=true;E.log.unshift(pl(a.w).nome+' fez três em linha!');return}}
  const n0=E.b.filter(x=>x&&x.w===0).length,n1=E.b.filter(x=>x&&x.w===1).length;
  if(E.b.every(Boolean)||E.moves>=24){E.fim=true;E.win=n0>n1?0:n1>n0?1:-1;E.log.unshift(E.win<0?'Empate.':'Fim: '+pl(E.win).nome+' tem mais casas.')}}
 let bt=null;function botPlan(){clearTimeout(bt);bt=setTimeout(()=>{if(E.fim||!pl(E.turn).bot)return;const I=index(),me=E.turn,free=E.b.map((x,i)=>x?-1:i).filter(i=>i>=0);
  const score=i=>{let s=Math.random();for(const L of LINES)if(L.includes(i)){const o=L.map(j=>E.b[j]);if(o.filter(x=>x&&x.w===me).length===2&&o.filter(x=>!x).length===1)s+=10;if(o.filter(x=>x&&x.w!==me).length===2&&o.filter(x=>!x).length===1)s+=5}return s+(i===4?1:0)};
  const cell=free.sort((a,b)=>score(b)-score(a))[0];const p={facil:.45,medio:.65,dificil:.85}[E.lvl]||.65;const opts=cellAns(I,E.rows[Math.floor(cell/3)],E.cols[cell%3]).filter(e=>!E.used.includes(e.k));
  if(Math.random()<p&&opts.length){const e=opts[Math.floor(Math.random()*opts.length)];E.act(pl(me).id,{t:'mark',c:cell,n:e.n})}else E.act(pl(me).id,{t:'mark',c:cell,n:'(errou)'})},2200+Math.random()*3500)}
 E.act=(id,a)=>{if(E.fim||!a)return;const i=players.findIndex(p=>p.id===id);if(i!==E.turn)return;if(a.t==='pass'){E.log.unshift(pl(i).nome+' passou a vez.');next();return}
  if(a.t!=='mark')return;const c=a.c|0;if(c<0||c>8||E.b[c])return;const I=index(),k=nz(a.n),e=I.P.get(k),R=E.rows[Math.floor(c/3)],C=E.cols[c%3];
  if(e&&E.used.includes(k)){E.log.unshift(pl(i).nome+': '+e.n+' já foi usado.');next();return}
  if(e&&I.has(e,R)&&I.has(e,C)){E.b[c]={w:i,n:e.n};E.used.push(k);E.log.unshift(pl(i).nome+' acertou: '+e.n+' ('+R.n+' + '+C.n+')')}
  else E.log.unshift(pl(i).nome+' errou'+(a.n&&a.n!=='(errou)'?': '+String(a.n).slice(0,40):'')+' — perdeu a vez.');
  E.log=E.log.slice(0,8);next()};
 E.tick=()=>{if(!E.fim&&Date.now()>E.end){E.log.unshift(pl(E.turn).nome+': tempo esgotado.');next();return true}return false};
 E.view=()=>({jogo:'velha',players:players.map(p=>({id:p.id,nome:p.nome,bot:!!p.bot,sel:p.sel||null})),rows:E.rows,cols:E.cols,b:E.b,turn:E.turn,end:E.end,log:E.log,win:E.win,line:E.line,fim:E.fim,hn:Date.now()});
 if(pl(0).bot)botPlan();return E}

/* pênaltis: time de cada lado sorteado entre as seleções das Copas */
function pkTeam(r){const ys=Object.keys(WC);for(;;){const y=ys[Math.floor(r()*ys.length)],T=WC[y],t=T[Math.floor(r()*T.length)];const gk=t[3].filter(p=>p[1]==='G').sort((a,b)=>b[3]-a[3])[0],out=t[3].filter(p=>p[1]!=='G').sort((a,b)=>('FMD'.indexOf(a[1])-'FMD'.indexOf(b[1]))||b[3]-a[3]).slice(0,5);
 if(gk&&out.length===5){const o=out.sort((a,b)=>b[3]-a[3]);return {n:t[0],f:t[1],y:+y,gk:{n:gk[2],r:gk[3]},sh:[o[1],o[2],o[3],o[4],o[0]].map(p=>({n:p[2],r:p[3]}))}}}}
const ZN=['alto esquerdo','alto meio','alto direito','baixo esquerdo','baixo meio','baixo direito'];
/* faixas da barra para um batedor e um canto (o mesmo cálculo no motor e na tela) */
/* 2.0.33: o verde muda de lugar a cada cobrança (g0 sorteado pelo motor no começo da cobrança e mostrado a todos) e a marca corre mais rápido no meio da barra */
function pkBand(r,z,g0){const w=Math.max(.06,Math.min(.14,.075+(r-70)*.0035))*(z<3?.75:1);g0=g0==null?.34:g0;return {g0,g1:g0+w,per:Math.round(Math.max(650,Math.min(1100,650+(r-60)*12)))}}
function PkEngine(players,seed,lvl){const r=mul(hash('pk'+seed+Date.now()));const bl=typeof lvl==='number'?lvl:0,strong=()=>{let best=null;for(let k=0;k<1+Math.floor(bl/2);k++){const t=pkTeam(r),m=t.sh.reduce((a,b)=>a+b.r,0)+t.gk.r;if(!best||m>best.m)best={t,m}}return best.t};
 const E={jogo:'penaltis',blvl:bl,bg0:.3+r()*.3,players,teams:[players[0].bot&&bl?strong():pkTeam(r),players[1].bot&&bl?strong():pkTeam(r)],k:[],n:0,ph:'pick',ch:[null,null],end:Date.now()+12000,last:null,fim:false,win:null};
 const side=()=>E.n%2,keeper=()=>1-side();
 function over(){const a=E.k.filter(x=>x.s===0),b=E.k.filter(x=>x.s===1),ga=a.filter(x=>x.g).length,gb=b.filter(x=>x.g).length;
  if(E.n<10){const ra=5-a.length,rb=5-b.length;if(ga>gb+rb||gb>ga+ra)return ga>gb?0:1;return null}if(E.n%2===0&&ga!==gb)return ga>gb?0:1;return null}
 /* 2.0.30 — sem sorteio: o resultado sai só das escolhas.
    Barra de força: cinza = fraco, verde = no ponto, vermelho = para fora. O verde é mais largo para batedor melhor e mais estreito no alto.
    Goleiro: no canto exato, defende sempre. Parado no meio, cobre o meio alto e o meio baixo. Chute fraco: alcança também no mesmo lado, alto ou baixo. */
 function resolve(){const s=side(),kp=keeper(),T=E.teams[s],sh=T.sh[Math.floor(E.n/2)%5],gk=E.teams[kp].gk,c=E.ch[s]||{z:4,p:.1,auto:1},d=E.ch[kp]||{z:4,auto:1};
  const pw=Math.max(0,Math.min(1,+c.p||0)),z=c.z|0,dz=d.z|0,B=pkBand(sh.r,z,E.bg0),f=pw<B.g0?'fraco':pw<B.g1?'ponto':'fora';let res,why;
  if(f==='fora'){res='f';why='Força no vermelho: '+(z<3?'por cima do travessão':'para fora')+'.'}
  else if(dz===z){res='d';why=gk.n+' pulou no canto certo.'}
  else if(z%3===1&&dz%3===1){res='d';why=gk.n+' ficou no meio e pegou.'}
  else if(f==='fraco'&&dz%3===z%3){res='d';why='Chute fraco: '+gk.n+' alcançou do mesmo lado.'}
  else{res='g';why=dz%3===z%3?gk.n+' foi para o lado certo, mas na altura errada.':gk.n+' foi para o outro lado.'}
  if(c.auto)why='Tempo esgotado: chute fraco no meio. '+why;
  if(E.blvl){try{const D=ld(),hu=players.findIndex(x=>!x.bot);if(hu===s&&!c.auto)D.pkSh=[...(D.pkSh||[]),z].slice(-30);if(hu===kp&&!d.auto)D.pkDv=[...(D.pkDv||[]),dz].slice(-30);sv(D)}catch(e){}}
  E.k.push({s,n:sh.n,g:res==='g'});E.last={s,z,dz,p:pw,f,res,why,n:sh.n,gk:gk.n,t:Date.now()};E.n++;E.ch=[null,null];
  E.bg0=.3+r()*.3;const w=over();if(w!=null){E.fim=true;E.win=w;E.ph='fim'}else{E.ph='show';E.end=Date.now()+3800}}
 /* bot: quanto maior o nível, mais ele usa o histórico da pessoa (cantos em que ela mais chuta e para onde mais pula) e mais preciso é na barra */
 const HZ=()=>{const D=ld();return {sh:D.pkSh||[],dv:D.pkDv||[]}};
 function fav(L){if(!L.length)return -1;const c=[0,0,0,0,0,0];L.slice(-20).forEach((z,k,a)=>c[z]+=1+k/a.length);return c.indexOf(Math.max(...c))}
 function botPick(){players.forEach((p,i)=>{if(p.bot&&!E.ch[i]){setTimeout(()=>{if(E.ph!=='pick'||E.ch[i])return;const L=E.blvl||1,q=Math.min(.85,.1+.075*L),H=HZ();
  if(i===side()){const W=[3,1,3,4,1.5,4];const avoid=fav(H.dv);if(avoid>=0&&Math.random()<q){W[avoid]=0;if(avoid%3===1){W[1]=0;W[4]=0}}const t=W.reduce((a,b)=>a+b,0);let x=Math.random()*t,z=0;for(;z<5;z++){x-=W[z];if(x<=0)break}
   const sh=E.teams[side()].sh[Math.floor(E.n/2)%5],B=pkBand(sh.r,z,E.bg0),err=Math.max(.012,.075-.0065*L);E.act(p.id,{t:'shot',z,p:Math.max(0,Math.min(1,(B.g0+B.g1)/2+(Math.random()*2-1)*err))})}
  else{const f=fav(H.sh);E.act(p.id,{t:'dive',z:f>=0&&Math.random()<q?f:Math.floor(Math.random()*6)})}},700+Math.random()*1800)}})}
 E.act=(id,a)=>{const i=players.findIndex(p=>p.id===id);if(i<0||E.ph!=='pick'||!a)return;if(E.ch[i]&&!(i===keeper()&&a.t==='dive'))return;if(i===side()&&a.t==='shot')E.ch[i]={z:Math.max(0,Math.min(5,a.z|0)),p:+a.p||.5};else if(i===keeper()&&a.t==='dive')E.ch[i]={z:Math.max(0,Math.min(5,a.z|0))};else return;if(E.ch[0]&&E.ch[1])resolve()};
 E.tick=()=>{const now=Date.now();if(E.ph==='pick'&&now>E.end){resolve();return true}if(E.ph==='show'&&now>E.end){E.ph='pick';E.end=now+12000;botPick();return true}return false};
 E.view=()=>({jogo:'penaltis',players:players.map(p=>({id:p.id,nome:p.nome,bot:!!p.bot,sel:p.sel||null})),teams:E.teams,k:E.k,n:E.n,ph:E.ph,ready:E.ch.map(Boolean),bg0:E.bg0,end:E.end,last:E.last,fim:E.fim,win:E.win,hn:Date.now()});
 botPick();return E}

/* escalação misteriosa */
const ESC=()=>(window.ESC228||{m:[]}).m;
/* 2.0.34: competições escolhidas pela pessoa (Copas por época, finais de Champions, Libertadores, Copa do Brasil e Copa América) */
const ECOMP=[['bra','Brasileirão: campeões e elencos marcantes'],['wc2','Copa do Mundo 2002 para cá'],['wc1','Copa do Mundo 1982–1998'],['wc0','Copa do Mundo 1970–1978'],['lib','Finais da Libertadores'],['cdb','Finais da Copa do Brasil'],['ucl','Finais da Champions'],['ca','Finais da Copa América']];
const EDEF=['bra','wc2','lib','cdb','ucl'];
const ckey=m=>(m.c||'wc')==='wc'?(m.y>=2002?'wc2':m.y>=1982?'wc1':'wc0'):m.c;
const BRC=new Set(['Flamengo','Palmeiras','Corinthians','São Paulo','Santos','Grêmio','Internacional','Cruzeiro','Atlético Mineiro','Fluminense','Botafogo','Vasco','Athletico Paranaense','São Caetano']);
const inC=(m,C)=>C.includes(ckey(m))||!!(m.b&&C.includes('bra'));
function ePick(r,n,comps){comps=comps&&comps.length?comps:EDEF;const M=ESC().filter(m=>inC(m,comps)),w=m=>(m.st==='Final'?4:m.st==='Semifinal'?2.5:1.3)*(m.t==='Brasil'||BRC.has(m.t)?2.2:['Argentina','Alemanha','Itália','França','Holanda','Inglaterra','Espanha','Alemanha Ocidental','Uruguai'].includes(m.t)?1.4:1)*(m.y>=1990?1.3:1);
 const out=[];const used=new Set();for(let k=0;k<n*30&&out.length<n;k++){const tot=M.reduce((a,m)=>a+(used.has(m.k+m.t)?0:w(m)),0);let x=r()*tot;for(const m of M){if(used.has(m.k+m.t))continue;x-=w(m);if(x<=0){used.add(m.k+m.t);out.push(m);break}}}return out}
function eTok(n,alt){return nz(n+(alt?' '+alt:'')).split(' ').filter(w=>w.length>=3&&!['dos','das','del','van','von','der','los','las','de'].includes(w))}
function mask(n,st){const w=String(n).split(' ');if(st<2)return '';if(st===2)return w.map(x=>x[0]+' '+'_ '.repeat(Math.max(0,x.length-1)).trim()).join('   ');return w.map(x=>[...x].map((c,i)=>i%2===0?c:'_').join(' ')).join('   ')}
function EscEngine(players,seed,rounds,lvl,comps){const r=mul(hash('esc'+seed+Date.now()));const P=ePick(r,rounds||5,comps);const E={jogo:'escalacao',players,R:P,ri:0,st:0,t0:Date.now(),found:{},pts:Object.fromEntries(players.map(p=>[p.id,0])),log:[],ph:'play',fim:false,nextAt:0};
 const STEP=15000;
 function cur(){return E.R[E.ri]}
 function startRound(){E.st=0;E.t0=Date.now();E.found={};E.ph='play';botPlan()}
 function endRound(){E.ph='rev';E.nextAt=Date.now()+6000}
 function hit(i,id){const m=cur();if(E.found[i])return;E.found[i]=id;E.ver=(E.ver||0)+1;const pts=[100,75,50,25][E.st]||25;E.pts[id]=(E.pts[id]||0)+pts;const p=players.find(x=>x.id===id);E.log.unshift((p?p.nome:'?')+' achou '+m.x[i][2]+' (+'+pts+')');E.log=E.log.slice(0,10);if(Object.keys(E.found).length===11){const hp=players.find(x=>x.id===id);if(hp&&!hp.bot&&Object.values(E.found).every(v=>v===id))E.full=1;endRound()}}
 let bts=[];function botPlan(){bts.forEach(clearTimeout);bts=[];players.forEach(p=>{if(!p.bot)return;const n=({facil:[1,2],medio:[2,4],dificil:[4,6]}[lvl]||[2,4]),nn=n[0]+Math.floor(Math.random()*(n[1]-n[0]+1));for(let j=0;j<nn;j++)bts.push(setTimeout(()=>{if(E.ph!=='play')return;const free=cur().x.map((x,i)=>E.found[i]?-1:i).filter(i=>i>=0);if(free.length)hit(free[Math.floor(Math.random()*free.length)],p.id)},6000+Math.random()*50000))})}
 E.act=(id,a)=>{if(E.ph!=='play'||!a||a.t!=='guess')return;const q=nz(a.txt);if(q.length<3)return;const m=cur();let ok=false;
  m.x.forEach((x,i)=>{if(ok||E.found[i])return;const full=nz(x[2]),T=eTok(x[2],x[4]);const uniq=w=>m.x.filter(y=>eTok(y[2],y[4]).includes(w)).length===1;
   if(q===full||q===nz(x[4]||'')||(T.includes(q)&&uniq(q))||(T.length&&q===T[T.length-1]))ok=true,hit(i,id)});
  if(!ok){const p=players.find(x=>x.id===id);if(p&&!p.bot){E.miss=E.miss||{};E.miss[id]=(E.miss[id]||0)+1}}};
 E.tick=()=>{const now=Date.now();if(E.ph==='play'){const st=Math.min(3,Math.floor((now-E.t0)/STEP));if(st!==E.st){E.st=st;return true}if(now-E.t0>STEP*4+5000){endRound();return true}}
  if(E.ph==='rev'&&now>E.nextAt){if(E.ri+1>=E.R.length){E.ph='fim';E.fim=true}else{E.ri++;startRound()}return true}return false};
 E.view=()=>{const m=cur(),st=E.ph==='play'?E.st:4;return {jogo:'escalacao',players:players.map(p=>({id:p.id,nome:p.nome,bot:!!p.bot,sel:p.sel||null})),ri:E.ri,nr:E.R.length,ph:E.ph,st:E.st,t0:E.t0,step:STEP,pts:E.pts,log:E.log,fim:E.fim,
  m:{y:m.y,st:m.st,t:m.t,f:m.f,vs:m.vs,vf:m.vf,c:m.c||'wc',sc:m.sc||'',tb:m.tb?1:0,nn:m.x.every(x=>x[0]==null)?1:0},x:m.x.map((x,i)=>({no:st>=1?x[0]:null,g:x[1],sd:x[3],n:E.found[i]||st===4?x[2]:mask(x[2],m.x.every(y=>y[0]==null)&&st>=1?Math.min(3,st+1):st),ok:!!E.found[i],by:E.found[i]?((players.find(p=>p.id===E.found[i])||{}).nome||''):''})),hn:Date.now()}};
 botPlan();return E}

/* ================= estado da tela ================= */
let G=null;      // {jogo, mode:'bot'|'on'|'dia', E (motor local ou do anfitrião), vw (último estado), me}
let ON=null;     // {ws,code,st,jogo,host}
let UI={};       // escolhas de interface (célula, força...)
let TK=null;
const PAGES={velha:'v228',penaltis:'k228',escalacao:'e228'},NOMES={velha:'Jogo da Velha do Futebol',penaltis:'Pênaltis 1x1',escalacao:'Escalação Misteriosa'};
function vw(){return G?(G.E?G.E.view():G.vw):null}
function wrapE(E){const a0=E.act;E.ver=0;E.act=(...x)=>{a0(...x);E.ver++};return E}
function loop(){clearInterval(TK);G.dv=-1;TK=setInterval(()=>{if(!G)return clearInterval(TK);let ch=false;if(G.E){ch=G.E.tick();if(G.E.ver!==G.dv){G.dv=G.E.ver;ch=true}if(ch&&G.mode==='on')pub()}
 
 if(ch)draw();else upClock()},60)}
function upClock(){const v=vw();if(!v)return;document.querySelectorAll('[data-clk]').forEach(el=>{const off=G.mode==='on'&&!G.E?(G.off||0):0,end=+el.dataset.clk,s=Math.max(0,Math.ceil((end+off-Date.now())/1000));el.textContent='⏱ 0:'+String(s).padStart(2,'0');el.classList.toggle('lo',s<=5)})}
function pub(){if(!G||!G.E||!ON)return;const s=G.E.view();sendOn({t:'state',s,fim:!!s.fim})}
function act(a){if(!G)return;if(G.E){G.E.act(G.me,a);if(G.mode==='on')pub();draw();if(G.mode==='dia')dayAct();return}sendOn({t:'act',a})}

/* ================= online ================= */
function sendOn(o){const w=ON&&ON.ws;if(w&&w.readyState===1){w.send(JSON.stringify(o));return true}return false}
function connect(jogo,code,t=0){const old=ON&&ON.ws;if(old){old.onclose=null;try{old.close()}catch(e){}}
 const ws=new WebSocket(SRV.replace('https','wss')+'/salas/'+code+'/ws?pid='+pid()+'&nome='+encodeURIComponent(nome()||'Técnico'));ws.addEventListener('open',()=>{const t=window.CT224&&CT224.tok();if(t)try{ws.send(JSON.stringify({t:'auth',tok:t}))}catch(e){}});
 ON={ws,code,jogo,st:ON&&ON.code===code?ON.st:null,tries:t,err:''};page=PAGES[jogo];draw();
 ws.onmessage=e=>{let m;try{m=JSON.parse(e.data)}catch(x){return}if(m.t==='msg'){toastM(m.msg);return}if(m.t==='act'){if(G&&G.E&&G.mode==='on'){G.E.act(m.from,m.a);pub();draw()}return}if(m.t==='st')onSt(m)};
 ws.onopen=()=>{ON.tries=0;try{history.replaceState(null,'',location.pathname+'?sala='+code)}catch(e){}};
 ws.onclose=()=>{if(!ON||ON.ws!==ws||ON.left)return;const n=(ON.tries||t)+1;if(n>6||!ON.st){const msg=ON.st?'Conexão perdida com a sala.':'Sala não encontrada, cheia ou já começou.';ON=null;G=null;E0.err=msg;draw();return}ON.tries=n;setTimeout(()=>{if(ON&&ON.code===code)connect(jogo,code,n)},1500*n)};
 clearInterval(ON.hb);ON.hb=setInterval(()=>sendOn({t:'ping'}),25000)}
function onSt(st){ON.st=st;const me=st.me,host=st.host===me;
 if(st.phase==='play'){
  if(host){if(!G||G.mode!=='on'||!G.E){const pl=st.people.filter(p=>p.on).map(p=>({id:p.pid,nome:p.nome,sel:p.sel||null}));const seed=st.code+Date.now();G={jogo:st.jogo,mode:'on',me,E:wrapE(st.jogo==='velha'?VelhaEngine(pl,seed):st.jogo==='penaltis'?PkEngine(pl,seed):EscEngine(pl,seed,5,'medio',ld().escC||EDEF))};UI={};pub();loop()}}
  else if(st.gs){if(!G||G.mode!=='on')UI={};G={jogo:st.jogo,mode:'on',me,E:null,vw:st.gs,off:(st.gs.hn||Date.now())-Date.now()};loop()}
 }else if(G&&G.mode==='on'&&st.phase==='lobby'){G=null}
 if(typeof page!=='undefined'&&page===PAGES[st.jogo])draw()}
let E0={err:''};
async function create(jogo){const i=document.getElementById('nm228');if(i)setNome(i.value);if(!nome()){E0.err='Escreva seu nome primeiro.';draw();return}E0.err='';
 try{const r=await fetch(SRV+'/salas',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({jogo})});const j=await r.json();if(!j.code)throw new Error(j.error||'erro');connect(jogo,j.code)}catch(e){E0.err='Não deu para criar a sala ('+e.message+').';draw()}}
function join(jogo,c){const i=document.getElementById('nm228');if(i)setNome(i.value);c=String(c||'').toUpperCase().replace(/[^A-Z0-9]/g,'');if(!nome()){E0.err='Escreva seu nome primeiro.';draw();return}if(c.length!==6){E0.err='O código tem 6 letras.';draw();return}E0.err='';connect(jogo,c)}
function leave(){if(ON){ON.left=true;clearInterval(ON.hb);try{ON.ws.close()}catch(e){}}ON=null;G=null;clearInterval(TK);try{history.replaceState(null,'',location.pathname)}catch(e){}}

/* ================= telas ================= */
let CUR='velha',VIEW='menu';
function open(jogo){leave();CUR=jogo;VIEW='menu';E0.err='';page=PAGES[jogo];scrollTo(0,0);draw()}
function draw(){if(typeof page==='undefined'||!Object.values(PAGES).includes(page))return;const j=Object.keys(PAGES).find(k=>PAGES[k]===page);CUR=j;
 let h='<div class="w228">';
 if(ON&&(!G||G.mode!=='on'))h+=lobby();
 else if(G)h+=(ON&&ON.st&&!G.E&&!(ON.st.people.find(p=>p.pid===ON.st.host)||{}).on?'<div class="pn228 er228">Quem criou a sala saiu ou perdeu a conexão. O jogo continua quando a pessoa voltar.</div>':'')+(j==='velha'?vDraw():j==='penaltis'?kDraw():eDraw());
 else h+=menu(j);
 view.innerHTML=h+'</div>';afterDraw();try{fx228(j)}catch(e){}}
/* 2.0.42 — sons, vibração e registro no MG230 (estatísticas e conquistas) */
let FX={};
function fx228(j){const M=window.MG230;if(!M||!G)return;const v=vw();if(!v)return;const meI=(v.players||[]).findIndex(p=>p.id===G.me);
 if(j==='penaltis'&&v.last&&v.last.t!==FX.pk){if(FX.pk)M.sfx(v.last.res==='g'?'gol':'defesa');FX.pk=v.last.t}
 if((j==='escalacao'||j==='velha')&&v.log){const l=v.log[0]||'';if(l!==FX.lg){if(FX.lg!=null&&l)M.sfx(/errou|perdeu a vez|não serve|já foi/i.test(l)?'erro':'ok');FX.lg=l}}
 if(!v.fim||G.rec230)return;G.rec230=1;FX={};const on=G.mode==='on';
 if(G.mode==='dia'){const n=v.n||0;const sq=(v.b||[]).map(x=>x?'🟩':'⬛'),rows=[0,3,6].map(i=>sq.slice(i,i+3).join('')).join('\n');
  M.rec('v228',{r:n>=5?'w':'l',dia:true,n,score:n,daily:'velha',share:'Tá de Sacas · Jogo da Velha '+today().split('-').reverse().join('/')+'\n'+rows+'\n'+n+' de 9'});return}
 const w=v.win,r=(w==null||w<0)?'d':w===meI?'w':'l';
 if(j==='velha')return M.rec('v228',{r,on});
 if(j==='penaltis'){const ga=(v.k||[]).filter(x=>x.s!==meI&&x.g).length;return M.rec('k228',{r,on,ga,lvl:G.E&&G.E.blvl?G.E.blvl:0})}
 if(j==='escalacao'){const P=v.pts||{},mine=P[G.me]||0,best=Math.max(0,...Object.entries(P).filter(([k])=>k!==G.me).map(([,x])=>x));return M.rec('e228',{r:mine>best?'w':mine===best?'d':'l',on,score:mine,full:!!(G.E&&G.E.full)})}}

function head(j,lead){return '<button class="bk" onclick="mg228.back()">← Minigames</button><h1>'+{velha:'Jogo da <em>Velha</em> do Futebol',penaltis:'<em>Pênaltis</em> 1x1',escalacao:'Escalação <em>Misteriosa</em>'}[j]+'</h1><p class="lead">'+lead+'</p>'}
const LEAD={velha:'Cada casa cruza dois critérios (clube, seleção, Copa ou posição). Diga um jogador que cumpra os dois e marque a casa. Três em linha vence.',
 penaltis:'Cinco cobranças para cada lado. Quem bate escolhe o canto e a força; quem defende escolhe para onde pular. Os dois escolhem ao mesmo tempo.',
 escalacao:'Um time titular de um jogo decisivo aparece escondido: Copa do Mundo ou finais de Libertadores, Copa do Brasil, Champions e Copa América (você escolhe abaixo). As pistas saem aos poucos: números, iniciais e letras. Quem acerta primeiro leva mais pontos.'};
function menu(j){const D=ld(),d=today(),day=j==='velha'?(D.vd&&D.vd.d===d?D.vd:null):null;
 let h=head(j,LEAD[j])+'<div class="md228">';
 if(j==='velha')h+='<button onclick="mg228.dia()"><span class="tg">Grade do dia</span><b>Desafio de hoje</b><small>'+(day&&day.fim?'Você fez '+day.n+' de 9. Veja o ranking do dia.':'A mesma grade para todo mundo, 9 tentativas, ranking do dia. Uma por dia.')+'</small></button>';
 h+='<button onclick="mg228.bot()"><b>Contra o bot</b><small>'+(j==='escalacao'?'Você e 2 bots, 5 rodadas.':'Uma partida rápida contra o computador.')+'</small></button>';
 h+='<button onclick="mg228.v(\'on\')"><b>Online com amigos</b><small>'+(j==='escalacao'?'Sala de 2 a 8 pessoas com código.':'Sala 1x1 com código para mandar ao amigo.')+'</small></button></div>';
 if(j==='penaltis'){const L=D.pkL||1;h+='<div class="pn228"><h2>Bot: nível '+L+' de 10</h2><p class="mu228">Ganhou do bot, sobe de nível. A cada nível ele fica mais preciso na barra, ganha um time mais forte e passa a ler os cantos em que você mais chuta e para onde você mais pula.'+(L>1?' <button class="b228" style="min-height:30px;margin-left:8px" onclick="mg228.pkReset()">Voltar ao nível 1</button>':'')+'</p></div>'}
 if(j!=='penaltis')h+='<div class="pn228"><h2>Nível do bot</h2><div class="seg228">'+['facil','medio','dificil'].map(x=>'<button class="'+((D.lvl||'medio')===x?'on':'')+'" onclick="mg228.lvl(\''+x+'\')">'+{facil:'Fácil',medio:'Médio',dificil:'Difícil'}[x]+'</button>').join('')+'</div></div>';
 if(VIEW==='on')h+=onPanel(j);
 if(j==='velha'&&day&&day.fim)h+='<div class="pn228"><h2>Ranking de hoje</h2><div id="vr228" class="rk228 mu228">Carregando…</div></div>';
 if(j==='escalacao'){const C=D.escC||EDEF;h+='<div class="pn228"><h2>Que jogos entram</h2><p class="mu228" style="margin:0 0 10px">Escolha uma ou mais. Online, vale a escolha de quem cria a sala.</p><div class="row228">'+ECOMP.map(([k,n])=>'<button class="b228'+(C.includes(k)?' p':'')+'" onclick="mg228.ec(\''+k+'\')">'+(C.includes(k)?'✓ ':'')+n+' <small style="opacity:.7">('+ESC().filter(m=>inC(m,[k])).length+')</small></button>').join('')+'</div></div>';
  h+='<p class="mu228">Copas: Fjelstul World Cup Database (CC BY-SA 4.0). Finais: súmulas da Wikipédia (CC BY-SA 4.0).</p>'}
 return h}
function onPanel(j){return '<div class="pn228"><h2>Online com amigos</h2><div class="row228"><input id="nm228" aria-label="Seu nome" maxlength="18" placeholder="Seu nome" value="'+esc(nome())+'"><button class="b228 p" onclick="mg228.create()">Criar sala</button></div>'+
 '<div class="row228" style="margin-top:10px"><input id="cd228" aria-label="Código da sala" maxlength="6" placeholder="Código da sala" style="text-transform:uppercase;width:170px"><button class="b228" onclick="mg228.join(document.getElementById(\'cd228\').value)">Entrar</button></div>'+(E0.err?'<p class="er228">'+esc(E0.err)+'</p>':'')+'</div>'}
function lobby(){const st=ON.st,j=ON.jogo;let h=head(j,'Sala online');if(!st)return h+'<div class="pn228">Conectando…</div>';const host=st.host===st.me,on=st.people.filter(p=>p.on);
 h+='<div class="pn228"><h2>Código da sala</h2><div class="code228">'+esc(st.code)+'</div><p class="mu228">Mande o código ou o link para quem vai jogar: <b>'+esc(location.origin+location.pathname+'?sala='+st.code)+'</b></p>'+
  '<div class="ppl228">'+st.people.map(p=>'<span class="'+(p.on?'':'off')+'">'+(p.pid===st.host?'★ ':'')+esc(p.nome)+(window.SEL228?SEL228(p.sel):'')+'</span>').join('')+'</div>'+
  (host?'<button class="b228 p" '+(on.length<2?'disabled':'')+' onclick="mg228.start()">Começar</button> <span class="mu228">'+(on.length<2?'Esperando outra pessoa entrar…':(j==='escalacao'?on.length+' na sala (até 8)':'Pronto para começar'))+'</span>':'<p class="mu228">Esperando quem criou a sala começar…</p>')+
  ' <button class="b228" onclick="mg228.leave()">Sair da sala</button></div>';return h}
function endBar(v){const host=G.mode==='on'&&G.E,again=G.mode==='bot'?'<button class="b228 p" onclick="mg228.bot()">Jogar de novo</button>':host?'<button class="b228 p" onclick="mg228.again()">Revanche</button>':G.mode==='on'?'<span class="mu228">Esperando quem criou a sala…</span>':'';
 return '<div class="row228" style="margin-top:14px">'+again+'<button class="b228" onclick="mg228.back()">Sair</button></div>'}

/* ---------- Jogo da Velha: tela ---------- */
function vDraw(){const v=vw();if(!v)return '';const meI=v.players.findIndex(p=>p.id===G.me),day=G.mode==='dia';
 let h='<button class="bk" onclick="mg228.back()">← Sair</button><h1>Jogo da <em>Velha</em> do Futebol</h1>';
 if(day)h+='<div class="top228"><span><b>Grade de '+today().split('-').reverse().join('/')+'</b> · igual para todo mundo</span><span class="tr228" title="tentativas">'+Array.from({length:9},(_,i)=>'<i class="'+(i<v.left?'':'u')+'"></i>').join('')+'</span><span class="mu228">'+v.left+' tentativa(s)</span></div>';
 else h+='<div class="top228"><span class="sc228"><span class="x">X '+esc(v.players[0].nome)+(window.SEL228?SEL228(v.players[0].sel):'')+'</span> · '+v.b.filter(x=>x&&x.w===0).length+'</span>'+(v.fim?'':'<span class="clk228" data-clk="'+v.end+'"></span><span><b>'+(v.turn===meI?'Sua vez':'Vez de '+esc(v.players[v.turn].nome))+'</b></span>')+'<span class="sc228"><span class="o">O '+esc(v.players[1].nome)+(window.SEL228?SEL228(v.players[1].sel):'')+'</span> · '+v.b.filter(x=>x&&x.w===1).length+'</span></div>';
 const myTurn=day?!v.fim:(!v.fim&&v.turn===meI);
 h+='<div class="lay228"><div><div class="gv228"><div></div>'+v.cols.map(c=>'<div class="h">'+(c.t==='cl'||c.t==='nat'?crest(c.n,c.f):'')+esc(c.n)+'<small>'+SUBN[c.t]+'</small></div>').join('');
 v.rows.forEach((R,ri)=>{h+='<div class="h">'+(R.t==='cl'||R.t==='nat'?crest(R.n,R.f):'')+esc(R.n)+'<small>'+SUBN[R.t]+'</small></div>';
  v.cols.forEach((C,ci)=>{const k=ri*3+ci,b=v.b[k],win=v.line&&v.line.includes(k);
   if(b)h+='<button class="c '+(day?'ok':b.w===0?'x':'o')+(win?' win':'')+'" disabled>'+(day?'<strong style="font-size:28px;color:#4ade80">✓</strong>':'<strong>'+(b.w===0?'X':'O')+'</strong>')+'<em>'+esc(b.n)+'</em></button>';
   else h+='<button class="c'+(UI.cell===k?' sel':'')+'" '+(myTurn?'':'disabled')+' onclick="mg228.cell('+k+')">'+esc(R.n)+'<br>+ '+esc(C.n)+'</button>'})});
 h+='</div>';
 if(myTurn&&UI.cell!=null){const R=v.rows[Math.floor(UI.cell/3)],C=v.cols[UI.cell%3];h+='<div class="row228" style="margin-top:12px;max-width:720px;flex-wrap:nowrap;align-items:flex-start"><div class="ans228" style="flex:1;margin:0"><input id="an228" aria-label="Nome do jogador" autocomplete="off" placeholder="Jogador de '+esc(R.n)+' e '+esc(C.n)+'" oninput="mg228.sug(this.value)" onkeydown="mg228.key(event)"><div class="sug228" id="sg228" hidden></div></div><button class="b228 p" style="min-height:48px" onclick="mg228.send()">Responder</button>'+(day?'':'<button class="b228" style="min-height:48px" onclick="mg228.pass()">Passar</button>')+'</div>'}
 else if(myTurn)h+='<p class="mu228" style="margin-top:12px">Toque numa casa vazia para responder.</p>';
 if(v.fim){h+='<div class="pn228" style="margin-top:14px;max-width:720px"><h2>'+(day?'Você fez '+v.n+' de 9':v.win<0?'Empate!':v.win===meI?'Você venceu!':esc(v.players[v.win].nome)+' venceu')+'</h2>'+(day?'<div id="vr228" class="rk228 mu228">Enviando para o ranking…</div>':'')+'</div>'+endBar(v)}
 h+='</div><div><div class="pn228"><h2>Lance a lance</h2><div class="lg228">'+(v.log.length?v.log.map(x=>'<div>'+esc(x)+'</div>').join(''):'Cada jogador só pode ser usado uma vez. Errou, perde a vez. 30 segundos por jogada.')+'</div></div>'+
  (day?'':'<div class="pn228"><h2>Regras</h2><div class="lg228">Três em linha vence. Se a grade encher (ou passar de 24 jogadas), ganha quem tiver mais casas.</div></div>')+'</div></div>';
 return h}
let SG=[],SGI=-1;
function sugPaint(){const el=document.getElementById('sg228');if(!el)return;if(!SG.length){el.hidden=true;return}el.hidden=false;el.innerHTML=SG.map((e,i)=>'<button type="button" class="'+(i===SGI?'on':'')+'" onclick="mg228.pick('+i+')">'+esc(e.n)+'</button>').join('')}

/* grade do dia: motor solo com 9 tentativas */
function DayEngine(){const d=today(),g=makeGrid(d,4),D=ld();const sv0=D.vd&&D.vd.d===d?D.vd:null;
 const E={rows:g.rows.map(crit),cols:g.cols.map(crit),b:sv0?sv0.b:Array(9).fill(null),left:sv0?sv0.left:9,used:sv0?sv0.used:[],log:sv0?sv0.log:[],fim:sv0?!!sv0.fim:false,t0:sv0?sv0.t0:Date.now(),sent:sv0?!!sv0.sent:false};
 const save=()=>{const D=ld();D.vd={d,b:E.b,left:E.left,used:E.used,log:E.log,fim:E.fim,t0:E.t0,sent:E.sent,n:E.b.filter(Boolean).length,sec:E.sec||0};sv(D)};
 E.act=(id,a)=>{if(E.fim||!a||a.t!=='mark')return;const c=a.c|0;if(E.b[c])return;const I=index(),k=nz(a.n),e=I.P.get(k),R=E.rows[Math.floor(c/3)],C=E.cols[c%3];
  if(e&&E.used.includes(k)){E.log.unshift(e.n+' já foi usado.');save();return}E.left--;
  if(e&&I.has(e,R)&&I.has(e,C)){E.b[c]={w:0,n:e.n};E.used.push(k);E.log.unshift('Acertou: '+e.n)}else E.log.unshift('Errou'+(a.n?': '+String(a.n).slice(0,40):''));
  E.log=E.log.slice(0,9);if(E.left<=0||E.b.every(Boolean)){E.fim=true;E.sec=Math.round((Date.now()-E.t0)/1000)}save()};
 E.give=()=>{E.fim=true;E.sec=Math.round((Date.now()-E.t0)/1000);save()};
 E.tick=()=>false;E.view=()=>({players:[{id:'me',nome:'Você'}],rows:E.rows,cols:E.cols,b:E.b,left:E.left,log:E.log,fim:E.fim,n:E.b.filter(Boolean).length,turn:0});E.save=save;save();return E}
async function dayAct(){const E=G&&G.E;if(!E||!E.fim)return;if(!E.sent){E.sent=true;E.save();try{const h={'content-type':'application/json'};if(window.CT224&&CT224.tok())h.Authorization='Bearer '+CT224.tok();
  await fetch(SRV+'/velha?dia='+today(),{method:'POST',headers:h,body:JSON.stringify({pid:pid(),nome:nome()||'Técnico',n:E.b.filter(Boolean).length,g:9-E.left,sec:E.sec||0})})}catch(e){}}
 rank()}
async function rank(){const el=()=>document.getElementById('vr228');if(!el())return;try{const j=await (await fetch(SRV+'/velha?dia='+today()+'&pid='+pid())).json();if(!el())return;
 el().innerHTML=(j.top||[]).length?'<p class="mu228">'+j.total+' pessoa(s) jogaram hoje.</p>'+j.top.map(x=>'<div class="'+(x.me?'me':'')+'"><span>'+x.pos+'º '+esc(x.nome)+(window.SEL228?SEL228(x.sel):'')+'</span><span>'+x.n+' de 9 · '+x.g+' tentativas</span></div>').join('')+(j.eu&&j.eu.pos>20?'<div class="me"><span>'+j.eu.pos+'º você</span><span>'+j.eu.n+' de 9</span></div>':''):'Ninguém mandou a grade de hoje ainda.'}catch(e){if(el())el().textContent='Ranking indisponível agora.'}}

/* ---------- Pênaltis: tela ---------- */
function kDraw(){const v=vw();if(!v)return '';const meI=v.players.findIndex(p=>p.id===G.me),s=v.n%2,kp=1-s,last=v.last;
 const dots=i=>{const L=v.k.filter(x=>x.s===i);return '<div class="dots228">'+Array.from({length:Math.max(5,L.length)},(_,j)=>'<i class="'+(L[j]?(L[j].g?'g':'m'):'')+'"></i>').join('')+'</div>'};
 const gl=i=>v.k.filter(x=>x.s===i&&x.g).length;
 let h='<button class="bk" onclick="mg228.back()">← Sair</button><h1><em>Pênaltis</em> 1x1</h1><div class="pk228">';
 h+='<div class="tm228"><div><b style="color:var(--act,#ffc400)">'+esc(v.players[0].nome)+(window.SEL228?SEL228(v.players[0].sel):'')+'</b> · '+esc(v.teams[0].f+' '+v.teams[0].n+' '+v.teams[0].y)+dots(0)+'</div><div class="big">'+gl(0)+' × '+gl(1)+'</div><div class="r"><b style="color:#60a5fa">'+esc(v.players[1].nome)+(window.SEL228?SEL228(v.players[1].sel):'')+'</b> · '+esc(v.teams[1].f+' '+v.teams[1].n+' '+v.teams[1].y)+dots(1)+'</div></div>';
 const sh=v.teams[s].sh[Math.floor(v.n/2)%5],gk=v.teams[kp].gk,iShoot=meI===s,iKeep=meI===kp;
 if(!v.fim&&v.ph!=='pick')h+='<div class="top228"><span>&nbsp;</span></div>';
 if(!v.fim&&v.ph==='pick')h+='<div class="top228"><span>'+(v.n<10?(Math.floor(v.n/2)+1)+'ª cobrança':'Morte súbita')+' · bate <b>'+esc(sh.n)+'</b> ('+sh.r+') · defende <b>'+esc(gk.n)+'</b> ('+gk.r+')</span>'+(v.ph==='pick'?'<span class="clk228" data-clk="'+v.end+'"></span>':'')+'</div>';
 const showing=v.ph!=='pick'&&last,mine=UI.n===v.n?UI:null;
 let msg='';if(showing)msg='<div class="res '+last.res+'">'+(last.res==='g'?'GOL de '+esc(last.n)+'!':last.res==='d'?esc(last.gk)+' DEFENDEU!':'PARA FORA!')+'</div><p class="mu228" style="text-align:center;margin:-4px 0 8px">'+esc(last.why||'')+'</p>';
 else if(iShoot)msg='<div class="res" style="font-size:22px">'+(mine&&mine.sent?'Chute escolhido. Esperando o goleiro…':mine&&mine.pz!=null?'Agora toque em <b>Chutar</b> para parar a força':'Você bate: escolha o canto')+'</div><p class="mu228" style="text-align:center;margin:-4px 0 8px">'+(mine&&mine.pz!=null?'Canto escolhido: '+ZN[mine.pz]+' (não dá para trocar)':'&nbsp;')+'</p>';
 else if(iKeep)msg='<div class="res" style="font-size:22px">'+(mine&&mine.pz!=null?'Pulo: '+ZN[mine.pz]+'. Pode trocar até o batedor chutar.':'Você defende: escolha para onde pular')+'</div><p class="mu228" style="text-align:center;margin:-4px 0 8px">&nbsp;</p>';
 else msg='<div class="res" style="font-size:22px">Esperando…</div><p class="mu228" style="text-align:center;margin:-4px 0 8px">&nbsp;</p>';
 h+=msg+'<div class="goal">';
 ZN.forEach((z,i)=>{const on=showing?(last.z===i?' on':last.dz===i?' kp':''):mine&&mine.pz===i?(iShoot?' on':' kp'):'';h+='<button class="z'+on+'" style="left:'+(i%3*33.333)+'%;top:'+(i<3?0:50)+'%" '+(!showing&&!v.fim&&v.ph==='pick'&&(iKeep||(iShoot&&!(mine&&mine.pz!=null)))?'':'disabled')+' onpointerdown="mg228.zone('+i+');event.preventDefault()" onclick="mg228.zone('+i+')">'+z+'</button>'});
 const zx=i=>(i%3)*33.333+16.6,zy=i=>i<3?25:72;
 let gs='',bs='';if(showing){gs='left:'+(zx(last.dz)-5)+'%;bottom:'+(last.dz<3?'40%':'0')+';';bs=last.res==='f'?'left:'+(zx(last.z)+(last.z%3===2?14:last.z%3===0?-18:0))+'%;top:'+(last.z<3?-18:-14)+'%;':'left:'+(zx(last.z)-3)+'%;top:'+(zy(last.z)-6)+'%;'}
 const anim=showing&&UI.anim!==last.t;h+='<div class="gk" id="gk228" data-to="'+gs+'" style="'+(anim?'':gs)+'"></div><div class="ball" id="bl228" data-to="'+bs+'" style="'+(anim?'':bs)+'"></div></div><div class="grass"></div>';if(anim)UI.anim=last.t,UI.doAnim=1;
 if(!showing&&!v.fim&&iShoot&&mine&&mine.pz!=null&&!mine.sent){const B=pkBand(sh.r,mine.pz,v.bg0);UI.band=B;h+='<div class="pw228"><span>Força</span><div class="bar" id="pb228"><span class="fz" style="width:'+(B.g0*100)+'%"></span><span class="ok" style="left:'+(B.g0*100)+'%;width:'+((B.g1-B.g0)*100)+'%"></span><span class="out" style="left:'+(B.g1*100)+'%"></span><i id="pm228"></i></div><button class="b228 p" onpointerdown="mg228.kick();event.preventDefault()" onclick="mg228.kick()">Chutar</button></div><p class="mu228" style="text-align:center">Pare no <b style="color:#4ade80">verde</b>: ele muda de lugar a cada cobrança e a marca corre mais no meio. Cinza é chute fraco (o goleiro alcança do mesmo lado); <b style="color:#f87171">vermelho vai para fora</b>. O verde é maior para batedor melhor e menor no alto. Espaço também chuta.</p>'}
 h+='<div class="ord228">'+v.teams[meI<0?0:meI].sh.map((p,i)=>{const L=v.k.filter(x=>x.s===(meI<0?0:meI)),k=L[i];return '<div class="'+(!v.fim&&s===meI&&Math.floor(v.n/2)%5===i&&v.n<10?'now':'')+'">'+(i+1)+'º<b>'+esc(p.n)+(k?k.g?' ✓':' ✗':'')+'</b>'+p.r+'</div>'}).join('')+'</div>';
 let up='';if(v.fim&&G.mode==='bot'&&G.E&&G.E.blvl&&!G.E.cnt){G.E.cnt=1;const D=ld(),L=D.pkL||1;if(v.win===meI&&L<10){D.pkL=L+1;sv(D);G.E.up='Subiu para o nível '+(L+1)+'!'}else if(v.win===meI)G.E.up='Nível 10 vencido. Você é o rei das cobranças!';else G.E.up='Continua no nível '+L+'.'}if(v.fim&&G.E&&G.E.up)up='<p class="mu228" style="font-size:16px"><b>'+esc(G.E.up)+'</b></p>';
 if(v.fim)h+='<div class="pn228" style="margin-top:14px"><h2>'+(v.win===meI?'Você venceu nos pênaltis!':esc(v.players[v.win].nome)+' venceu')+' ('+gl(0)+' × '+gl(1)+')</h2>'+up+'</div>'+endBar(v);
 return h+'</div>'}

/* ---------- Escalação: tela ---------- */
const PY={G:90,D:72,M:47,F:20};
function eDraw(){const v=vw();if(!v)return '';const m=v.m;
 let h='<button class="bk" onclick="mg228.back()">← Sair</button><h1>Escalação <em>Misteriosa</em></h1>';
 h+='<div class="top228"><span><b>'+esc((m.f?m.f+' ':'')+m.t)+'</b> · '+(m.c==='wc'?'Copa '+m.y+' · '+esc(m.st):esc(m.st)+' '+m.y)+(m.vs?' contra '+esc((m.vf?m.vf+' ':'')+m.vs)+(m.sc?' ('+esc(m.sc)+')':''):'')+(m.tb?' · time-base: os 11 mais usados na temporada':'')+'</span><span class="clk228">Rodada '+(v.ri+1)+' de '+v.nr+(v.ph==='play'?' · <span data-clk="'+(v.t0+v.step*(v.st+1))+'"></span> p/ próxima pista':'')+'</span></div>';
 // posições no campo: por setor, da direita para a esquerda (lado 0 = direita)
 const by={G:[],D:[],M:[],F:[]};v.x.forEach((x,i)=>by[x.g].push([x,i]));
 let pts='';for(const g of 'GDMF'){const L=by[g].sort((a,b)=>b[0].sd-a[0].sd);L.forEach(([x,i],k)=>{const left=L.length===1?50:12+76*k/(L.length-1),top=PY[g]+(L.length>4&&k%2?6:0);
  pts+='<div class="p'+(x.ok?' ok':v.ph!=='play'?' rv':'')+'" style="left:'+left+'%;top:'+top+'%"><div class="s">'+(x.no??'')+'</div><div class="nm">'+(x.n?esc(x.n):'?')+'</div>'+(x.ok&&x.by?'<small>'+esc(x.by)+'</small>':'')+'</div>'})}
 h+='<div class="lay228"><div><div class="pt228">'+pts+'</div>';
 h+='<div class="cl228">'+(v.m.nn?['posições','iniciais','metade das letras','reta final']:['posições','número da camisa','iniciais','metade das letras']).map((n,i)=>'<div class="'+(v.ph!=='play'?'dn':i<v.st?'dn':i===v.st?'on':'')+'">Pista '+(i+1)+(i<=v.st?' ✓':'')+'<br>'+n+'</div>').join('')+'</div>';
 if(v.ph==='play')h+='<div class="ans228"><input id="es228" aria-label="Nome de um titular" autocomplete="off" placeholder="Digite o nome ou o sobrenome de um titular" oninput="mg228.et(this.value)" onkeydown="if(event.key===\'Enter\')mg228.guess()"></div><div class="row228" style="margin-top:8px"><button class="b228 p" onclick="mg228.guess()">Chutar nome</button><span class="mu228">Acertos agora valem '+([100,75,50,25][v.st]||25)+' pontos</span></div>';
 else if(!v.fim)h+='<p class="mu228">Fim da rodada. Próximo time em instantes…</p>';
 const R=v.players.slice().sort((a,b)=>(v.pts[b.id]||0)-(v.pts[a.id]||0));
 if(v.fim)h+='<div class="pn228" style="margin-top:14px"><h2>'+(R[0].id===G.me?'Você venceu!':esc(R[0].nome)+' venceu')+'</h2></div>'+endBar(v);
 h+='</div><div><div class="pn228"><h2>Pontos</h2><div class="rk228">'+R.map((p,i)=>'<div class="'+(p.id===G.me?'me':'')+'"><span>'+(i+1)+'º '+esc(p.nome)+(window.SEL228?SEL228(p.sel):'')+(p.bot?' 🤖':'')+'</span><span>'+(v.pts[p.id]||0)+'</span></div>').join('')+'</div></div><div class="pn228"><h2>Lances</h2><div class="fl228">'+(v.log.map(x=>'<div>'+esc(x)+'</div>').join('')||'Vale o nome completo, o sobrenome ou o apelido.')+'</div></div></div></div>';
 return h}

function afterDraw(){upClock();if(document.getElementById('pm228'))barRun();if(UI.doAnim){UI.doAnim=0;requestAnimationFrame(()=>requestAnimationFrame(()=>{['gk228','bl228'].forEach(id=>{const el=document.getElementById(id);if(el)el.style.cssText+=el.dataset.to})}))}if(page==='v228'&&!G&&document.getElementById('vr228'))rank();if(G&&G.mode==='dia'&&G.E.fim&&document.getElementById('vr228'))dayAct();
 const a=document.getElementById('an228');if(a&&UI.cell!=null){a.value=UI.txt||'';a.focus({preventScroll:true});SG=[];SGI=-1}const e=document.getElementById('es228');if(e&&!UI.nf){e.value=UI.etxt||'';e.focus({preventScroll:true})}}

/* barra de força: posição calculada pelo relógio (não pelo último quadro desenhado), desenhada a cada quadro da tela */
function barPos(t){const per=(UI.band&&UI.band.per)||1000,x=((t-UI.t0)%(per*2))/per,l=x<1?x:2-x;return (1-Math.cos(Math.PI*l))/2}
function barRun(){cancelAnimationFrame(UI.raf);const f=t=>{const m=document.getElementById('pm228');if(!m||UI.sent){return}m.style.transform='translateX('+(barPos(t)*m.parentNode.clientWidth)+'px)';UI.raf=requestAnimationFrame(f)};UI.raf=requestAnimationFrame(f)}
document.addEventListener('keydown',e=>{if(e.code==='Space'&&page==='k228'&&UI.pz!=null&&!UI.sent&&document.getElementById('pm228')){e.preventDefault();mg228.kick()}});
/* ================= API ================= */
window.mg228={open,
 back(){leave();VIEW='menu';page='mg214';if(typeof mg214==='function')mg214();else{page='home';render()}},
 v(x){VIEW=x;draw()},lvl(x){const D=ld();D.lvl=x;sv(D);draw()},
 create(){create(CUR)},join(c){join(CUR,c)},start(){sendOn({t:'start'})},leave(){leave();VIEW='on';draw()},
 again(){sendOn({t:'lobby'});setTimeout(()=>sendOn({t:'start'}),400);G=null},
 bot(){leave();const me={id:'me',nome:nome()||'Você'},lvl=ld().lvl||'medio',seed=String(Date.now());UI={};
  if(CUR==='velha')G={jogo:'velha',mode:'bot',me:'me',E:wrapE(VelhaEngine(Math.random()<.5?[me,{id:'bot',nome:'Bot Catimba',bot:1}]:[{id:'bot',nome:'Bot Catimba',bot:1},me],seed,lvl))};
  else if(CUR==='penaltis')G={jogo:'penaltis',mode:'bot',me:'me',E:wrapE(PkEngine([me,{id:'bot',nome:'Bot Paradinha · nível '+(ld().pkL||1),bot:1}],seed,ld().pkL||1))};
  else{const E=EscEngine([me,{id:'b1',nome:'Bot Chapéu',bot:1},{id:'b2',nome:'Bot Trivela',bot:1}],seed,5,lvl,ld().escC||EDEF);G={jogo:'escalacao',mode:'bot',me:'me',E:wrapE(E)}}
  loop();draw()},
 ec(k){const D=ld(),C=new Set(D.escC||EDEF);C.has(k)?C.delete(k):C.add(k);if(!C.size)return;D.escC=[...C];sv(D);draw()},
 pkReset(){const D=ld();D.pkL=1;sv(D);draw()},
 dia(){leave();UI={};G={jogo:'velha',mode:'dia',me:'me',E:wrapE(DayEngine())};loop();draw()},
 cell(k){UI.cell=k;UI.txt='';draw()},
 sug(q){UI.txt=q;SG=sugs(q);SGI=-1;sugPaint()},
 pick(i){const e=SG[i];if(!e)return;const a=document.getElementById('an228');if(a)a.value=e.n;UI.txt=e.n;SG=[];sugPaint();mg228.send()},
 key(ev){if(ev.key==='ArrowDown'){SGI=Math.min(SG.length-1,SGI+1);sugPaint();ev.preventDefault()}else if(ev.key==='ArrowUp'){SGI=Math.max(-1,SGI-1);sugPaint();ev.preventDefault()}else if(ev.key==='Enter'){ev.preventDefault();if(SGI>=0)mg228.pick(SGI);else mg228.send()}else if(ev.key==='Escape'){SG=[];sugPaint()}},
 send(){const a=document.getElementById('an228'),t=(a?a.value:UI.txt||'').trim();if(UI.cell==null||!t)return;const c=UI.cell;UI.cell=null;UI.txt='';act({t:'mark',c,n:t})},
 pass(){UI.cell=null;act({t:'pass'})},
 zone(i){const v=vw();if(!v||v.ph!=='pick')return;const meI=v.players.findIndex(p=>p.id===G.me),s=v.n%2;if(UI.n!==v.n)UI={n:v.n};
  if(meI===s){if(UI.pz!=null)return;UI.pz=i;UI.t0=performance.now();draw();barRun()}else if(meI===1-s){if(UI.pz===i)return;UI.pz=i;act({t:'dive',z:i});draw()}},
 kick(){const v=vw();if(!v||UI.n!==v.n||UI.pz==null||UI.sent)return;const p=barPos(performance.now());UI.sent=true;act({t:'shot',z:UI.pz,p})},
 et(t){UI.etxt=t},
 guess(){const e=document.getElementById('es228');if(!e)return;const t=e.value.trim();e.value='';UI.etxt='';if(t)act({t:'guess',txt:t})},
 link(jogo,c){if(!PAGES[jogo])return false;CUR=jogo;page=PAGES[jogo];if(nome())join(jogo,c);else{VIEW='on';E0.err='Escreva seu nome e toque em Entrar para entrar na sala '+String(c).toUpperCase()+'.';draw();setTimeout(()=>{const f=document.getElementById('cd228');if(f)f.value=String(c).toUpperCase()},50)}return true},
 _g:()=>G,_ix:index,_grid:makeGrid,_pk:PkEngine,_band:pkBand};
/* cartões na página inicial e na página Minigames */
const ART={velha:'<span class="av228 vg">'+['X','','O','','X','','O','','X'].map(x=>'<i class="'+(x==='X'?'x':x==='O'?'o':'')+'">'+x+'</i>').join('')+'</span>',
 penaltis:'<span class="av228 pg"><span class="gl"></span><span class="kp"></span><span class="bl"></span></span>',
 escalacao:'<span class="av228 eg">'+[[50,82],[20,62],[40,62],[60,62],[80,62],[30,40],[50,40],[70,40],[25,18],[50,14],[75,18]].map(([x,y],i)=>'<i style="left:'+x+'%;top:'+y+'%" class="'+(i===9||i===6?'ok':'')+'">'+(i===9||i===6?'':'?')+'</i>').join('')+'</span>'};
const CARDS=[['velha','#','MINIGAME · DIÁRIO E 1x1','Jogo da Velha do Futebol','Cada casa cruza clube, seleção, Copa ou posição. Grade do dia para todos e duelo online.'],
 ['penaltis','⚽','MINIGAME · 1x1','Pênaltis 1x1','Você escolhe o canto e a força; o amigo escolhe o pulo. Cinco cobranças e morte súbita.'],
 ['escalacao','?','MINIGAME · ATÉ 8','Escalação Misteriosa','Descubra o time titular de uma final ou jogo de Copa antes dos outros, pista por pista.']];
function cards(){const mg=view.querySelector('.mg91');if(mg&&!mg.querySelector('.c228'))mg.insertAdjacentHTML('beforeend',CARDS.map(([k,ic,tg,n,d])=>'<button class="m91 c228" onclick="mg228.open(\''+k+'\')"><span class="mv91">'+ART[k]+'</span><span class="mt91"><small>'+tg+'</small><b>'+n+'</b><span>'+d+'</span></span></button>').join(''))}
const rd=render;render=function(){const r=rd.apply(this,arguments);try{if(page==='home'||page==='mg214')cards();else if(Object.values(PAGES).includes(page))draw()}catch(e){}return r};
if(typeof window.mg214==='function'){const m0=window.mg214;window.mg214=function(){const r=m0.apply(this,arguments);try{cards()}catch(e){}return r}}
try{if(typeof page!=='undefined'&&page==='home')render()}catch(e){}
})();
