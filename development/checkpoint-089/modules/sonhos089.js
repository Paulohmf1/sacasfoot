/* 0.89 — Seleção dos Sonhos (7 a 0 / 8 a 0): minigame no formato pedido por Paulo, com a mesma mecânica do jogo de referência e visual próprio.
   Role: sorteia uma seleção e uma Copa (1950–2026). Monte: escale um jogador daquele elenco numa vaga compatível. 3 re-sorteios no total:
   "Outra seleção" (mesma Copa) e "Outra Copa" (mesma seleção, outro ano). Formação, estilo, modo Clássico (vê a força) ou Almanaque (às cegas).
   Simule: 7 jogos (Copa clássica: 3 de grupo + oitavas, quartas, semi e final) ou 8 jogos (Copa de 48: + 16-avos), contra elencos reais de outras Copas.
   Placar perfeito: vencer todos os jogos. Elencos: Wikipédia; força: modelo do jogo (ver research/build_data.py). */
(function(){
const DB=S89DATA.cups,KEY='sacas.sonhos089';
const POS={GOL:'G',LD:'D',ZAG:'D',LE:'D',VOL:'M',MC:'M',MEI:'M',MD:'M',ME:'M',PD:'F',CA:'F',PE:'F'};
const ACC={GOL:'G',LD:'D',ZAG:'D',LE:'D',VOL:'DM',MC:'M',MEI:'MF',MD:'M',ME:'M',PD:'FM',PE:'FM',CA:'F'};
const FORMS={'4-3-3':['GOL','LD','ZAG','ZAG','LE','VOL','MC','MEI','PD','CA','PE'],'4-4-2':['GOL','LD','ZAG','ZAG','LE','MD','VOL','MC','ME','CA','CA'],'4-2-3-1':['GOL','LD','ZAG','ZAG','LE','VOL','VOL','MD','MEI','ME','CA'],'4-2-4':['GOL','LD','ZAG','ZAG','LE','VOL','MC','PD','CA','CA','PE'],'3-5-2':['GOL','ZAG','ZAG','ZAG','MD','VOL','MC','MEI','ME','CA','CA'],'5-3-2':['GOL','LD','ZAG','ZAG','ZAG','LE','VOL','MC','MEI','CA','CA'],'4-5-1':['GOL','LD','ZAG','ZAG','LE','MD','VOL','MC','MEI','ME','CA'],'3-4-3':['GOL','ZAG','ZAG','ZAG','MD','VOL','MC','ME','PD','CA','PE']};
const ROWY={GOL:90,LD:70,ZAG:76,LE:70,VOL:62,MC:48,MD:45,ME:45,MEI:34,PD:19,PE:19,CA:12};
const SIDE={LE:12,ME:12,PE:16,LD:88,MD:88,PD:84};
const YEARS=Object.keys(DB).map(Number).sort();
const ROUNDS={7:['Grupos','Grupos','Grupos','Oitavas','Quartas','Semi','Final'],8:['Grupos','Grupos','Grupos','16-avos','Oitavas','Quartas','Semi','Final']};
const TARGET={Grupos:[68,80],'16-avos':[74,80],Oitavas:[76,82],Quartas:[78,84],Semi:[80,87],Final:[82,90]};
let S=null,rng=Math.random;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pick=a=>a[Math.floor(rng()*a.length)];
function team(y,i){const t=DB[y][i];return {y,i,name:t[0],flag:t[1],players:t[3]}}
function strength(t){const ps=t.players,best=g=>ps.filter(p=>g.includes(p[1])).map(p=>p[3]).sort((a,b)=>b-a);const g=best('G')[0]||65,d=best('D').slice(0,4),m=best('M').slice(0,3),f=best('F').slice(0,3),avg=a=>a.length?a.reduce((x,y)=>x+y,0)/a.length:65;
 return {att:avg(f)*.6+avg(m)*.4,def:avg(d)*.6+g*.25+avg(m)*.15,ovr:(g+d.reduce((a,b)=>a+b,0)+m.reduce((a,b)=>a+b,0)+f.reduce((a,b)=>a+b,0))/(1+d.length+m.length+f.length)}}
let POOL=null;function pool(){if(!POOL){POOL=[];for(const y of YEARS)DB[y].forEach((t,i)=>{const tm=team(y,i);POOL.push({y,i,name:tm.name,flag:tm.flag,...strength(tm)})})}return POOL}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
function load(){try{return JSON.parse(localStorage.getItem(KEY)||'null')}catch(e){return null}}
function fresh(keep){const k=keep||{};return {v:1,mode:k.mode||7,diff:k.diff||'classic',form:k.form||'4-3-3',style:k.style||'Equilibrado',rerolls:3,roll:null,xi:Array(11).fill(null),sel:null,phase:'draft',res:[],speed:k.speed||'normal',best:k.best||{},sort:false}}
function slots(){return FORMS[S.form]}
function fits(slot,p){return ACC[slot].includes(p[1])}
function openFor(p){return slots().map((s,k)=>!S.xi[k]&&fits(s,p)?k:-1).filter(k=>k>=0)}
function used(p,y){return S.xi.some(x=>x&&x.n===p[2]&&x.y===y)}
function roll(kind){if(S.phase!=='draft'||S.xi.every(Boolean))return;let y,i;
 if(kind==='team'&&S.roll){if(S.rerolls<=0)return;y=S.roll.y;const opts=DB[y].map((t,k)=>k).filter(k=>k!==S.roll.i);i=pick(opts);S.rerolls--}
 else if(kind==='cup'&&S.roll){if(S.rerolls<=0)return;const nm=DB[S.roll.y][S.roll.i][0];const opts=YEARS.filter(yy=>yy!==S.roll.y&&DB[yy].some(t=>t[0]===nm));if(!opts.length)return toast('Esta seleção só jogou essa Copa.');y=pick(opts);i=DB[y].findIndex(t=>t[0]===nm);S.rerolls--}
 else{y=pick(YEARS);i=Math.floor(rng()*DB[y].length)}
 S.roll={y,i};S.sel=null;save();draw()}
function choose(idx){const t=team(S.roll.y,S.roll.i),p=t.players[idx];if(!p||used(p,t.y))return;const op=openFor(p);if(!op.length)return;
 if(op.length===1){place(op[0],idx);return}S.sel=idx;draw()}
function place(k,idx){idx=idx??S.sel;const t=team(S.roll.y,S.roll.i),p=t.players[idx];if(!p||S.xi[k]||!fits(slots()[k],p))return;
 S.xi[k]={no:p[0],g:p[1],n:p[2],r:p[3],s:p[4],y:t.y,t:t.name,f:t.flag};S.sel=null;S.roll=null;save();draw()}
function setOpt(k,v){if(k==='form'){if(S.xi.some(Boolean)){const old=S.xi.filter(Boolean);const nx=Array(11).fill(null);const F=FORMS[v];for(const p of old){const k2=F.findIndex((s,j)=>!nx[j]&&ACC[s].includes(p.g));if(k2>=0)nx[k2]=p;else{const k3=F.findIndex((s,j)=>!nx[j]&&!(s==='GOL')===(p.g!=='G'));if(k3>=0)nx[k3]=p}}S.xi=nx}S.form=v}else S[k]=v;save();draw()}
function move(k){/* troca de vaga: toca num jogador e depois noutra vaga compatível */if(S.phase!=='draft')return;if(S.mv==null){if(S.xi[k])S.mv=k}else{const a=S.mv,b=k,F=slots(),pa=S.xi[a],pb=S.xi[b];if(a!==b&&ACC[F[b]].includes(pa.g)&&(!pb||ACC[F[a]].includes(pb.g))){S.xi[b]=pa;S.xi[a]=pb}S.mv=null}save();draw()}
function box(){const xi=S.xi.filter(Boolean),F=slots(),avg=a=>a.length?Math.round(a.reduce((x,y)=>x+y,0)/a.length):0;
 const att=S.xi.map((p,k)=>p&&'MF'.includes(POS[F[k]])?p.r:null).filter(x=>x!=null),def=S.xi.map((p,k)=>p&&'GD'.includes(POS[F[k]])||p&&F[k]==='VOL'?p.r:null).filter(x=>x!=null);
 return {ovr:avg(xi.map(p=>p.r)),att:avg(att),def:avg(def),n:xi.length}}
/* ---------- simulação ---------- */
function pois(l){let L=Math.exp(-l),k=0,p=1;do{k++;p*=rng()}while(p>L);return k-1}
function oppFor(round,usedOpp){const [a,b]=TARGET[round],P=pool().filter(t=>t.ovr>=a&&t.ovr<=b&&!usedOpp.has(t.y+'|'+t.i));return pick(P.length?P:pool())}
function scorer(list){const w=list.map(p=>({p,w:({F:6,M:2.4,D:.6,G:0}[p.g]||1)*Math.pow(1.06,p.r-70)}));const tot=w.reduce((a,b)=>a+b.w,0);let x=rng()*tot;for(const o of w){x-=o.w;if(x<=0)return o.p}return w[0].p}
function playMatch(round,opp,b){const st={Defensivo:[.84,.78],Equilibrado:[1,1],Ofensivo:[1.18,1.14]}[S.style],F=slots(),nf=F.filter(s=>POS[s]==='F').length;
 const lu=1.35*Math.exp((b.att+(nf-3)*1.2-opp.def)/8.5)*st[0],lt=1.15*Math.exp((opp.att-b.def-(nf<3?1:0))/8.5)*st[1];
 let gu=pois(lu),gt=pois(lt),pens=null;const ko=round!=='Grupos';
 if(ko&&gu===gt){const gk=S.xi[0]?.r||70;let a=0,c=0;for(let i=0;i<5;i++){if(rng()<.76-(gk-75)/200)c++;if(rng()<.76)a++}while(a===c){if(rng()<.75)a++;if(rng()<.75-(gk-75)/200)c++}pens=[a,c]}
 const ot=team(opp.y,opp.i).players.map(p=>({n:p[2],g:p[1],r:p[3]})).sort((x,y)=>y.r-x.r).slice(0,14);
 const goals=[];for(let i=0;i<gu;i++)goals.push({m:1+Math.floor(rng()*90),us:1,n:scorer(S.xi).n});for(let i=0;i<gt;i++)goals.push({m:1+Math.floor(rng()*90),us:0,n:scorer(ot).n});goals.sort((a,b)=>a.m-b.m);
 const win=gu>gt||(pens&&pens[0]>pens[1]);return {round,opp:{y:opp.y,name:opp.name,flag:opp.flag},gu,gt,pens,goals,win,draw:!ko&&gu===gt}}
function simulate(){const b=box();if(b.n<11)return;const R=ROUNDS[S.mode],usedOpp=new Set(),res=[];let pts=0,alive=true;
 for(let k=0;k<R.length&&alive;k++){const opp=oppFor(R[k],usedOpp);usedOpp.add(opp.y+'|'+opp.i);const m=playMatch(R[k],opp,b);res.push(m);
  if(R[k]==='Grupos'){pts+=m.win?3:m.draw?1:0;if(k===2&&pts<4)alive=false}else if(!m.win)alive=false}
 S.res=res;S.phase='sim';S.shown=0;save();draw();reveal()}
let TIMER=null;
function reveal(){clearInterval(TIMER);if(S.phase!=='sim')return;const i=S.shown;if(i>=S.res.length){finish();return}
 const sp={lento:140,normal:60,rapido:18,instant:0}[S.speed]??60;if(!sp){S.shown=S.res.length;S.clock=90;finish();return}
 S.clock=0;TIMER=setInterval(()=>{S.clock+=2;if(S.clock>=90){S.clock=90;clearInterval(TIMER);S.shown++;save();draw();setTimeout(reveal,sp?600:0)}else draw()},sp)}
function finish(){clearInterval(TIMER);S.phase='done';S.shown=S.res.length;const w=S.res.filter(m=>m.win).length,l=S.res.length-w,R=ROUNDS[S.mode],champ=S.res.length===R.length&&S.res[R.length-1].win;
 S.out={w,l,champ,perfect:champ&&l===0,clean:champ&&S.res.every(m=>m.gt===0)};const k=S.mode+'-'+S.diff;S.best[k]=Math.max(S.best[k]||0,w)+0;if(S.out.perfect)S.best['p'+k]=(S.best['p'+k]||0)+1;save();draw()}
function again(){S=fresh(S);save();draw()}
function toast(t){const n=document.createElement('div');n.className='t089';n.textContent=t;document.body.append(n);setTimeout(()=>n.remove(),2200)}
async function share(){const o=S.out,txt='Seleção dos Sonhos · '+(o.perfect?S.mode+' a 0!':o.w+'-'+o.l)+'\n'+S.xi.map(p=>p.n+' ('+p.t+' '+p.y+')').join(', ')+'\nhttps://tadesacas.pages.dev/';try{if(navigator.share)await navigator.share({text:txt});else{await navigator.clipboard.writeText(txt);toast('Resultado copiado.')}}catch(e){}}
/* ---------- tela ---------- */
const hide=()=>S.diff==='almanaque';
function pitch(){const F=slots(),cols={};F.forEach((s,k)=>{const y=ROWY[s];(cols[y]??=[]).push(k)});const one=x=>F.filter(z=>z===x).length===1,pair=one('MC')&&one('MEI')&&one('VOL');const pos=F.map((s,k)=>{if(pair&&s==='MC')return [32,46];if(pair&&s==='MEI')return [68,42];if(SIDE[s]!=null)return [SIDE[s],ROWY[s]];const row=cols[ROWY[s]].filter(j=>SIDE[F[j]]==null),n=row.length,ix=row.indexOf(k);return [n===1?50:30+ix*(40/(n-1)),ROWY[s]]});
 const sel=S.sel!=null&&S.roll?team(S.roll.y,S.roll.i).players[S.sel]:null;
 return '<div class="pt089">'+F.map((s,k)=>{const p=S.xi[k],can=sel&&!p&&fits(s,sel),mv=S.mv===k;return '<button class="sl089'+(p?' on':'')+(can?' can':'')+(p?.s?' st':'')+(mv?' mv':'')+'" style="left:'+pos[k][0]+'%;top:'+pos[k][1]+'%" onclick="'+(can?'s89.place('+k+')':'s89.move('+k+')')+'"><i>'+(p?p.no||'•':s)+'</i>'+(p?'<b>'+esc(p.n.split(' ').slice(-1)[0])+'</b>':'')+'</button>'}).join('')+'</div>'}
function boxHtml(){const b=box();return '<div class="bx089"><div class="bxh089"><small>BOX SCORE · '+b.n+'/11</small><b>'+(b.n?(hide()?'?':b.ovr):'—')+'</b></div><div class="bxa089"><span><i class="a"></i>ATAQUE <b>'+(b.n?(hide()?'?':b.att||'—'):'—')+'</b></span><span><i class="d"></i>DEFESA <b>'+(b.n?(hide()?'?':b.def||'—'):'—')+'</b></span></div>'+
 slots().map((s,k)=>{const p=S.xi[k];return '<div class="bxr089'+(p?.s?' st':'')+'"><small>'+s+'</small><span>'+(p?esc(p.n)+' <em>'+p.f+' '+p.y+'</em>':'—')+'</span><b>'+(p&&!hide()?p.r:'')+'</b></div>'}).join('')+'</div>'}
function leftHtml(){if(S.xi.every(Boolean))return '<div class="rc089 ok"><small>ESCALAÇÃO COMPLETA</small><h3>11/11</h3><button class="go089" onclick="s89.sim()">Simular a Copa →</button><p>Toque num jogador e depois noutra vaga para trocar de posição.</p></div>';
 if(!S.roll)return '<div class="rc089"><p>Role para sortear uma seleção e uma Copa do Mundo.</p><button class="roll089" onclick="s89.roll()">ROLAR 🎲</button><small>'+(11-box().n)+' vagas · '+S.rerolls+' re-sorteios</small></div>';
 const t=team(S.roll.y,S.roll.i);let list=t.players.map((p,i)=>({p,i}));if(S.sort&&!hide())list.sort((a,b)=>b.p[3]-a.p[3]);
 const G={G:'GOL',D:'DEF',M:'MEI',F:'ATA'};
 return '<div class="rc089"><small>SAIU</small><h3>'+t.flag+' '+esc(t.name)+'</h3><em>Copa '+t.y+'</em><p class="rr089">Não curtiu? Re-sorteie · <b>'+S.rerolls+'</b> restantes</p><div class="rb089"><button '+(S.rerolls?'':'disabled')+' onclick="s89.roll(\'team\')">↺ Outra seleção</button><button '+(S.rerolls?'':'disabled')+' onclick="s89.roll(\'cup\')">↺ Outra Copa</button></div></div>'+
  '<div class="ls089"><div class="lsh089"><small>ESCOLHA UM JOGADOR</small>'+(hide()?'':'<button onclick="s89.opt(\'sort\','+!S.sort+')">↑↓ força</button>')+'</div>'+list.map(({p,i})=>{const ok=openFor(p).length&&!used(p,t.y);return '<button class="pl089'+(S.sel===i?' sel':'')+(p[4]?' st':'')+'" '+(ok?'':'disabled ')+'onclick="s89.choose('+i+')"><span>#'+(p[0]||'')+'</span><b>'+esc(p[2])+'</b><small>'+G[p[1]]+'</small><strong>'+(hide()?'':p[3])+'</strong></button>'}).join('')+'</div>'}
function setup(){const dis=S.xi.some(Boolean)&&false;return '<div class="cf089"><small>FORMATO</small><div>'+[[7,'Copa clássica · 7 a 0'],[8,'Copa de 48 · 8 a 0']].map(([v,n])=>'<button class="'+(S.mode===v?'on':'')+'" onclick="s89.opt(\'mode\','+v+')">'+n+'</button>').join('')+'</div>'+
 '<small>FORMAÇÃO</small><div>'+Object.keys(FORMS).map(f=>'<button class="'+(S.form===f?'on':'')+'" onclick="s89.opt(\'form\',\''+f+'\')">'+f+'</button>').join('')+'</div>'+
 '<small>ESTILO</small><div>'+['Defensivo','Equilibrado','Ofensivo'].map(f=>'<button class="'+(S.style===f?'on':'')+'" onclick="s89.opt(\'style\',\''+f+'\')">'+f+'</button>').join('')+'</div>'+
 '<small>MODO</small><div>'+[['classic','Clássico'],['almanaque','Almanaque (às cegas)']].map(([v,n])=>'<button class="'+(S.diff===v?'on':'')+'" '+(S.xi.some(Boolean)&&S.diff!==v?'disabled title="Escolha o modo antes do primeiro jogador"':'')+' onclick="s89.opt(\'diff\',\''+v+'\')">'+n+'</button>').join('')+'</div></div>'}
function matchHtml(m,i){const live=S.phase==='sim'&&i===S.shown,clk=live?S.clock:90,gs=m.goals.filter(g=>g.m<=clk),a=gs.filter(g=>g.us).length,b=gs.length-a,done=!live;
 return '<div class="mt089'+(done?(m.win?' w':m.draw?' d':' l'):' live')+'"><small>'+m.round.toUpperCase()+'</small><span class="op089">'+m.opp.flag+' '+esc(m.opp.name)+' <em>'+m.opp.y+'</em></span><b>'+a+' – '+b+(done&&m.pens?' <i>pên '+m.pens[0]+'–'+m.pens[1]+'</i>':'')+'</b><span class="ck089">'+(live?clk+"'":(m.win?'✓':m.draw?'=':'✕'))+'</span>'+(gs.length?'<p>'+(gs.filter(g=>g.us).length?'GOLS '+esc(gs.filter(g=>g.us).map(g=>g.n.split(' ').slice(-1)[0]+' '+g.m+"'").join(', ')):'')+(gs.some(g=>!g.us)?' · SOFREU '+esc(gs.filter(g=>!g.us).map(g=>g.n.split(' ').slice(-1)[0]+' '+g.m+"'").join(', ')):'')+'</p>':'')+'</div>'}
function cardHtml(){const o=S.out,gf=S.res.reduce((a,m)=>a+m.gu,0),ga=S.res.reduce((a,m)=>a+m.gt,0),sc={};S.res.forEach(m=>m.goals.filter(g=>g.us).forEach(g=>sc[g.n]=(sc[g.n]||0)+1));const top=Object.entries(sc).sort((a,b)=>b[1]-a[1]);
 return '<div class="cd089'+(o.perfect?' gold':'')+'"><small>'+(o.perfect?'PLACAR PERFEITO':o.champ?'CAMPEÃO':'ELIMINADO')+'</small><h2>'+o.w+'-'+o.l+'</h2>'+(o.clean?'<em class="cl089">sem sofrer gol</em>':'')+
  '<div class="cds089"><span><b>'+gf+'</b>gols pró</span><span><b>'+ga+'</b>sofridos</span><span><b>'+box().ovr+'</b>overall</span><span><b>'+o.w+'</b>vitórias</span></div>'+
  (top.length?'<div class="cdc089"><small>CHUTEIRA DE OURO</small><b>'+esc(top[0][0])+' '+top[0][1]+'</b><span>'+top.slice(1,3).map(x=>esc(x[0].split(' ').slice(-1)[0])+' '+x[1]).join(' · ')+'</span></div>':'')+
  '<div class="cdl089">'+S.xi.map((p,k)=>'<div class="'+(p.s?'st':'')+'"><span>'+(p.no||'')+'</span><b>'+esc(p.n)+'</b><em>'+p.f+' '+esc(p.t)+' '+p.y+'</em><strong>'+p.r+(p.s?' ★':'')+'</strong></div>').join('')+'</div>'+
  '<div class="cdb089"><button class="go089" onclick="s89.again()">↻ Jogar de novo</button><button onclick="s89.share()">Compartilhar</button></div></div>'}
function draw(){if(page!=='s89')return;const top='<div class="hd089"><button class="bk089" onclick="s89.exit()">← Início</button><div class="lg089"><b>'+S.mode+'–0</b><span>SELEÇÃO DOS SONHOS<small>Monte · Simule · '+S.mode+' a 0</small></span></div><small>'+S.form+' · '+S.style+' · '+(S.diff==='classic'?'Clássico':'Almanaque')+'</small></div>';
 if(S.phase==='draft')view.innerHTML='<section class="g089">'+top+'<div class="gr089"><div class="l089">'+leftHtml()+'</div><div class="c089">'+pitch()+'<p class="hn089">Toque num jogador escalado e depois noutra vaga para trocar.</p>'+setup()+'</div><div class="r089">'+boxHtml()+'</div></div><p class="src089">Elencos das Copas de 1950 a 2026 pela Wikipédia · força calculada pelo jogo, sem afiliação com a FIFA.</p></section>';
 else view.innerHTML='<section class="g089">'+top+'<div class="sm089"><div class="spd089">'+[['lento','Lento'],['normal','Normal'],['rapido','Rápido'],['instant','Instantâneo']].map(([v,n])=>'<button class="'+(S.speed===v?'on':'')+'" onclick="s89.speed(\''+v+'\')">'+n+'</button>').join('')+'</div>'+S.res.slice(0,S.phase==='done'?S.res.length:S.shown+1).map(matchHtml).join('')+(S.phase==='done'?cardHtml():'')+'</div></section>'}
window.s89={open(){if(typeof stop==='function')try{stop()}catch(e){}S=load()||fresh();if(S.phase==='sim'){S.phase='done';finish()}page='s89';document.querySelectorAll('[data-page]').forEach(b=>b.classList.remove('active'));window.scrollTo(0,0);draw()},
 roll,choose,place,move,opt(k,v){if(k==='diff'&&S.xi.some(Boolean))return;setOpt(k,v)},sim:simulate,again,share,speed(v){S.speed=v;save();if(S.phase==='sim'){reveal()}draw()},exit(){clearInterval(TIMER);page='home';render()}};
})();
/* entrada na página inicial */
(function(){const r89=render;render=function(){const r=r89.apply(this,arguments);try{if(page==='home'){const g=view.querySelector('.fixed52');if(g&&!g.querySelector('.card089')){const h=g.querySelector('h2')?.parentElement;g.querySelectorAll('span').forEach(s=>{if(/Minigames em reformulação/.test(s.textContent))s.textContent='Minigames · novos formatos em breve'});const grid=g.querySelector('.fixed-grid52')||g;grid.insertAdjacentHTML('afterbegin','<button class="card089" onclick="s89.open()"><span class="c89a"><b>7–0</b><small>8–0</small></span><span class="c89b"><small>MINIGAME · COPAS DO MUNDO</small><strong>Seleção dos Sonhos</strong><em>Role o dado, escale craques de todas as Copas (1950–2026) e tente vencer todos os jogos.</em></span><span class="c89c">Jogar →</span></button>')}}}catch(e){console.warn('s89 home',e)}return r};try{if(page==='home')render()}catch(e){}})();
