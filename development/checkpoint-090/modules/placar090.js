/* 0.90 — Placar Perfeito (antes "Seleção dos Sonhos"). Mecânica do jogo de referência que o Paulo enviou (7a0.com.br), com visual e nome próprios.
   Fluxo: Competições (figurinhas e álbum) → Configuração (modo, dificuldade, formação, estilo) → Draft (rolar, re-sortear, escalar) → Simulação → Cartão.
   Competições: Copa do Mundo 7–0 ou 8–0 na Copa, Champions 15–0, Libertadores 13–0, Mundial de Clubes 7–0, Brasileirão/Premier/La Liga/Argentino 38–0, Bundesliga 34–0.
   Desafio do dia: mesma sequência de sorteios para todos (semente pela data de Brasília), uma tentativa por dia.
   Dados: Copas pela Wikipédia; clubes pela Wikidata (passagens por clube com datas, posições e notoriedade). Força: modelo do jogo. */
(function(){
const WC=PP90.wc.cups,CL=PP90.cl,KEY='sacas.placar090',OLD='sacas.sonhos089';
const ACC_G={GOL:'G',LD:'D',ZAG:'D',LE:'D',VOL:'DM',MC:'M',MEI:'MF',MD:'M',ME:'M',PD:'FM',PE:'FM',CA:'F'};
const POS={GOL:'G',LD:'D',ZAG:'D',LE:'D',VOL:'M',MC:'M',MEI:'M',MD:'M',ME:'M',PD:'F',CA:'F',PE:'F'};
const FORMS={'4-3-3':['GOL','LD','ZAG','ZAG','LE','VOL','MC','MEI','PD','CA','PE'],'4-4-2':['GOL','LD','ZAG','ZAG','LE','MD','VOL','MC','ME','CA','CA'],'4-2-3-1':['GOL','LD','ZAG','ZAG','LE','VOL','VOL','MD','MEI','ME','CA'],'4-2-4':['GOL','LD','ZAG','ZAG','LE','VOL','MC','PD','CA','CA','PE'],'3-5-2':['GOL','ZAG','ZAG','ZAG','MD','VOL','MC','MEI','ME','CA','CA'],'5-3-2':['GOL','LD','ZAG','ZAG','ZAG','LE','VOL','MC','MEI','CA','CA'],'4-5-1':['GOL','LD','ZAG','ZAG','LE','MD','VOL','MC','MEI','ME','CA'],'3-4-3':['GOL','ZAG','ZAG','ZAG','MD','VOL','MC','ME','PD','CA','PE']};
const ROWY={GOL:90,LD:70,ZAG:76,LE:70,VOL:62,MC:48,MD:45,ME:45,MEI:34,PD:19,PE:19,CA:12},SIDE={LE:12,ME:12,PE:16,LD:88,MD:88,PD:84};
const DIFF={facil:['Fácil',5],normal:['Normal',3],dificil:['Difícil',1]};
const COMPS=[
  {k:'copa48',n:'Copa do Mundo 2026',f:'cup',fmt:'g3k11111',goal:8,c:'#166534',tag:'48 seleções · 12 grupos'},
{k:'copa',n:'Copa do Mundo até 2022',f:'cup',fmt:'g3k1111',goal:7,c:'#1f6f43',tag:'32 seleções · 8 grupos'},
 {k:'ucl',n:'Champions League',f:'club',pool:['ucl','eng','esp','ger'],fmt:'g6k2222f',goal:15,c:'#1e3a8a',tag:'clubes da Europa'},
 {k:'lib',n:'Libertadores',f:'club',pool:['lib','bra','arg'],fmt:'g6k222f',goal:13,c:'#a16207',tag:'clubes da América do Sul'},
 {k:'mun',n:'Mundial de Clubes',f:'club',pool:['ucl','eng','esp','ger','lib','bra','arg'],fmt:'g3k1111',goal:7,c:'#7c2d12',tag:'o mundo inteiro'},
 {k:'bra',n:'Brasileirão',f:'club',pool:['bra'],fmt:'L',goal:38,c:'#15803d',tag:'pontos corridos'},
 {k:'eng',n:'Premier League',f:'club',pool:['eng'],fmt:'L',goal:38,c:'#581c87',tag:'pontos corridos'},
 {k:'esp',n:'La Liga',f:'club',pool:['esp'],fmt:'L',goal:38,c:'#c2410c',tag:'pontos corridos'},
 {k:'ger',n:'Bundesliga',f:'club',pool:['ger'],fmt:'L',goal:34,c:'#b91c1c',tag:'pontos corridos'},
 {k:'arg',n:'Campeonato Argentino',f:'club',pool:['arg'],fmt:'L',goal:38,c:'#2563eb',tag:'pontos corridos'}].filter(c=>c.f==='cup'||c.pool.reduce((a,p)=>a+(CL.comps[p]?.clubs||[]).reduce((x,cl)=>x+Object.keys(cl.s).length,0),0)>=40);
let S=null,A=null,rng=Math.random,TIMER=null;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function mul(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function hash(s){let h=2166136261;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0}
const pick=a=>a[Math.floor(rng()*a.length)];
const today=()=>new Date(Date.now()-3*3600e3).toISOString().slice(0,10);
const comp=k=>COMPS.find(c=>c.k===k)||COMPS[0];
/* ---------- unidades (seleção-Copa ou clube-temporada) ---------- */
let UNITS={};
function units(ck){if(UNITS[ck])return UNITS[ck];const c=comp(ck),out=[];
 if(c.f==='cup'){for(const y of Object.keys(WC))WC[y].forEach((t,i)=>out.push({src:'wc',y:+y,i,name:t[0],flag:t[1]}))}
 else for(const p of c.pool){const C=CL.comps[p];if(!C)continue;C.clubs.forEach((cl,ci)=>{for(const y of Object.keys(cl.s))out.push({src:p,y:+y,i:ci,name:cl.n,flag:cl.a})})}
 return UNITS[ck]=out}
function team(u){if(u.src==='wc'){const t=WC[u.y][u.i];return {...u,players:t[3].map(p=>({no:p[0],g:p[1],n:p[2],r:p[3],s:p[4],ok:p[5]||null}))}}
 const cl=CL.comps[u.src].clubs[u.i],row=cl.s[u.y];return {...u,players:row.map(([pi,r])=>{const P=CL.players[pi];return {no:null,g:P[1],n:P[0],r,s:r>=90?1:0,ok:P[2]}}).sort((a,b)=>'GDMF'.indexOf(a.g)-'GDMF'.indexOf(b.g)||b.r-a.r)}}
function fits(slot,p){return p.ok?p.ok.split(',').includes(slot)||(p.ok==='*'):ACC_G[slot].includes(p.g)}
const label=u=>u.src==='wc'?'Copa '+u.y:(u.y)+(String(u.y).length===4?'':'');
function strength(t){const b=g=>t.players.filter(p=>p.g===g).map(p=>p.r).sort((a,c)=>c-a),avg=a=>a.length?a.reduce((x,y)=>x+y,0)/a.length:62;const g=b('G')[0]||62,d=b('D').slice(0,4),m=b('M').slice(0,3),f=b('F').slice(0,3);
 return {att:avg(f)*.6+avg(m)*.4,def:avg(d)*.6+g*.25+avg(m)*.15,ovr:(g+[...d,...m,...f].reduce((a,c)=>a+c,0))/(1+d.length+m.length+f.length)}}
let STR={};function strU(u){const k=u.src+u.y+'|'+u.i;return STR[k]??=strength(team(u))}
/* ---------- estado ---------- */
function loadA(){try{A=JSON.parse(localStorage.getItem(KEY)||'null')}catch(e){}if(A)A.run=null;if(!A){A={v:1,album:{},daily:{},run:null};try{const o=JSON.parse(localStorage.getItem(OLD)||'null');if(o?.best)A.album.copa={best:Math.max(...Object.values(o.best).filter(Number.isFinite),0)}}catch(e){}}}
function save(){if(!A)loadA();A.run=S;try{localStorage.setItem(KEY,JSON.stringify({...A,run:null}))}catch(e){}}
function newRun(ck,o){const c=comp(ck);return {ck,mode:o.mode,diff:o.diff,form:o.form,style:o.style,daily:o.daily||null,rerolls:DIFF[o.diff][1],roll:null,xi:Array(11).fill(null),sel:null,mv:null,phase:'draft',res:[],speed:c.fmt==='L'?'rapido':'normal',calls:0}}
function rngFor(){if(S.daily){const r=mul(hash('pp'+S.daily+'#'+S.calls));S.calls++;return r}return Math.random}
const slots=()=>FORMS[S.form];
function openFor(p){return slots().map((s,k)=>!S.xi[k]&&fits(s,p)?k:-1).filter(k=>k>=0)}
function used(p,u){return S.xi.some(x=>x&&x.n===p.n)}
function okU(u){const t=team(u);return t.players.some(p=>!used(p,t)&&openFor(p).length)}
function pickOk(list,fb){for(let k=0;k<300&&list.length;k++){const u=pick(list);if(okU(u))return u}const all=fb||[];for(let k=0;k<600&&all.length;k++){const u=pick(all);if(okU(u))return u}return list.find(okU)||all.find(okU)||pick(list.length?list:all)}
function roll(kind){if(S.phase!=='draft'||S.xi.every(Boolean))return;rng=rngFor();const U=units(S.ck);let u;
 if(kind==='team'&&S.roll){if(S.rerolls<=0)return;const o=U.filter(x=>x.src===S.roll.src&&x.y===S.roll.y&&x.i!==S.roll.i);const o2=o.length?o:U.filter(x=>Math.abs(x.y-S.roll.y)<=1&&!(x.i===S.roll.i&&x.src===S.roll.src));u=pickOk(o2,U);S.rerolls--}
 else if(kind==='cup'&&S.roll){if(S.rerolls<=0)return;const o=U.filter(x=>x.name===S.roll.name&&x.y!==S.roll.y).filter(okU);if(!o.length)return toast('Esse time não tem outro ano com jogador para as vagas abertas.');u=pick(o);S.rerolls--}
 else u=pickOk(U);
 S.roll={src:u.src,y:u.y,i:u.i,name:u.name,flag:u.flag};S.sel=null;save();draw()}
function cur(){return S.roll?team(S.roll):null}
function choose(i){const t=cur(),p=t.players[i];if(!p||used(p,t))return;const op=openFor(p);if(!op.length)return;if(op.length===1)return place(op[0],i);S.sel=i;draw()}
function place(k,i){i=i??S.sel;const t=cur(),p=t.players[i];if(!p||S.xi[k]||!fits(slots()[k],p))return;S.xi[k]={no:p.no,g:p.g,n:p.n,r:p.r,s:p.s,ok:p.ok,y:t.y,t:t.name,f:t.flag,src:t.src};S.sel=null;S.roll=null;save();draw()}
function move(k){if(S.phase!=='draft')return;if(S.mv==null){if(S.xi[k])S.mv=k}else{const a=S.mv,b=k,F=slots(),pa=S.xi[a],pb=S.xi[b];if(a!==b&&fits(F[b],pa)&&(!pb||fits(F[a],pb))){S.xi[b]=pa;S.xi[a]=pb}S.mv=null}save();draw()}
function setForm(v){const old=S.xi.filter(Boolean),nx=Array(11).fill(null),F=FORMS[v];for(const p of old){let k=F.findIndex((s,j)=>!nx[j]&&fits(s,p));if(k<0)k=F.findIndex((s,j)=>!nx[j]&&(s==='GOL')===(p.g==='G'));if(k>=0)nx[k]=p}S.xi=nx;S.form=v}
function box(){const xi=S.xi.filter(Boolean),F=slots(),avg=a=>a.length?Math.round(a.reduce((x,y)=>x+y,0)/a.length):0;
 const att=S.xi.map((p,k)=>p&&'MF'.includes(POS[F[k]])?p.r:null).filter(x=>x!=null),def=S.xi.map((p,k)=>p&&('GD'.includes(POS[F[k]])||F[k]==='VOL')?p.r:null).filter(x=>x!=null);
 return {ovr:avg(xi.map(p=>p.r)),att:avg(att),def:avg(def),n:xi.length}}
/* ---------- simulação ---------- */
function pois(l){let L=Math.exp(-l),k=0,p=1;do{k++;p*=rng()}while(p>L);return k-1}
function game(a,b,home){const l1=1.32*Math.exp((a.att-b.def)/8.5)*(home?1.08:1),l2=1.32*Math.exp((b.att-a.def)/8.5)*(home?.94:1);return [pois(l1),pois(l2)]}
function mine(b){const st={Defensivo:[.84,.78],Equilibrado:[1,1],Ofensivo:[1.18,1.14]}[S.style],nf=slots().filter(s=>POS[s]==='F').length;return {att:b.att+(nf-3)*1.2,def:b.def,mu:st[0],mt:st[1]}}
function myGame(me,o,home){const l1=1.32*Math.exp((me.att-o.def)/8.5)*me.mu*(home===false?.94:home?1.08:1),l2=1.25*Math.exp((o.att-me.def)/8.5)*me.mt*(home===false?1.06:home?.94:1);return [pois(l1),pois(l2)]}
function scorer(list){const w=list.map(p=>({p,w:({F:6,M:2.4,D:.6,G:0}[p.g]||1)*Math.pow(1.06,p.r-70)}));const tot=w.reduce((a,b)=>a+b.w,0);let x=rng()*tot;for(const o of w){x-=o.w;if(x<=0)return o.p}return w[0].p}
function goals(gu,gt,ou){const ot=team(ou).players.slice().sort((a,b)=>b.r-a.r).slice(0,14),G=[];for(let i=0;i<gu;i++)G.push({m:1+Math.floor(rng()*90),us:1,n:scorer(S.xi).n});for(let i=0;i<gt;i++)G.push({m:1+Math.floor(rng()*90),us:0,n:scorer(ot).n});return G.sort((a,b)=>a.m-b.m)}
const PCT=[[.1,.55],[.25,.75],[.45,.9],[.6,.96],[.75,1],[.85,1]],DOFF={facil:-1,normal:0,dificil:1};let SORTED={};
function opp(lv,usedO){const U=units(S.ck),srt=SORTED[S.ck]??=U.slice().sort((a,b)=>strU(a).ovr-strU(b).ovr),[a,b]=PCT[Math.max(0,Math.min(lv+(DOFF[S.diff]||0),PCT.length-1))];let P=srt.slice(Math.floor(a*srt.length),Math.max(Math.floor(a*srt.length)+4,Math.ceil(b*srt.length))).filter(u=>!usedO.has(u.src+u.y+u.i));if(!P.length)P=U.filter(u=>!usedO.has(u.src+u.y+u.i));const u=pick(P);usedO.add(u.src+u.y+u.i);return u}
function pens(gk){let a=0,c=0;for(let i=0;i<5;i++){if(rng()<.76-(gk-75)/200)c++;if(rng()<.76)a++}while(a===c){if(rng()<.75)a++;if(rng()<.75-(gk-75)/200)c++}return [a,c]}
function M(round,u,gu,gt,extra){return {round,opp:{name:u.name,flag:u.flag,y:u.y,src:u.src},gu,gt,goals:goals(gu,gt,u),...extra}}
function simulate(){const b=box();if(b.n<11)return;rng=rngFor();const me=mine(b),c=comp(S.ck),usedO=new Set(),res=[];
 if(c.fmt==='L'){const n=c.goal===34?17:19,ops=[];const U=units(S.ck);while(ops.length<n){const u=opp(1+Math.floor(rng()*3),usedO);ops.push(u)}
  const tab=[{name:'Seu time',me:1,p:0,w:0,d:0,l:0,gf:0,ga:0},...ops.map(u=>({u,name:u.name+' '+u.y,p:0,w:0,d:0,l:0,gf:0,ga:0}))];const rec=(T,g1,g2)=>{T.gf+=g1;T.ga+=g2;if(g1>g2){T.w++;T.p+=3}else if(g1===g2){T.d++;T.p++}else T.l++};
  for(let leg=0;leg<2;leg++)ops.forEach((u,i)=>{const o=strU(u),home=leg===0?(i%2===0):(i%2===1);const [g1,g2]=myGame(me,o,home);rec(tab[0],g1,g2);rec(tab[i+1],g2,g1);res.push(M('Rodada '+(res.length+1),u,g1,g2,{home,win:g1>g2,draw:g1===g2}))});
  for(let i=1;i<tab.length;i++)for(let j=1;j<tab.length;j++)if(i!==j){const [g1,g2]=game(strU(tab[i].u),strU(tab[j].u),true);rec(tab[i],g1,g2);rec(tab[j],g2,g1)}
  tab.sort((x,y)=>y.p-x.p||(y.gf-y.ga)-(x.gf-x.ga)||y.gf-x.gf);S.table=tab.map(t=>({name:t.name,me:t.me,p:t.p,w:t.w,d:t.d,l:t.l,sg:t.gf-t.ga}));S.res=res}
 else{const m=c.fmt.match(/^g(\d)k([\df]+)$/),gn=+m[1],kos=m[2].replace('f','1').split('').map(Number),gopp=[opp(0,usedO),opp(0,usedO),opp(1,usedO)];
  const gt=[{me:1,p:0,gd:0},...gopp.map(u=>({u,p:0,gd:0}))];const add=(T,a,b)=>{T.gd+=a-b;T.p+=a>b?3:a===b?1:0};
  for(let r=0;r<gn;r++){const k=r%3,u=gopp[k],home=gn===6?r<3:null;const [g1,g2]=myGame(me,strU(u),home);add(gt[0],g1,g2);add(gt[k+1],g2,g1);res.push(M('Grupos',u,g1,g2,{home,win:g1>g2,draw:g1===g2}))}
  for(let rep=0;rep<gn/3;rep++)for(let i=1;i<4;i++)for(let j=i+1;j<4;j++){const [a,b2]=game(strU(gt[i].u),strU(gt[j].u),false);add(gt[i],a,b2);add(gt[j],b2,a)}
  const rank=[...gt].sort((x,y)=>y.p-x.p||y.gd-x.gd||(y.me?1:0)-(x.me?1:0));S.group=rank.map(t=>({name:t.me?'Seu time':t.u.name+' '+t.u.y,me:t.me,p:t.p,sg:t.gd}));const myPos=rank.findIndex(t=>t.me),myT=rank[myPos];let alive=myPos<2;S.third=null;S.thirds=null;if(c.k==='copa48'){const U=units(S.ck),th=[];for(let gi=0;gi<11;gi++){const G=[0,1,2,3].map(()=>{const u=pick(U);return {u,p:0,gd:0,gf:0}});for(let a=0;a<4;a++)for(let b=a+1;b<4;b++){const [x,y]=game(strU(G[a].u),strU(G[b].u),false);G[a].gd+=x-y;G[b].gd+=y-x;G[a].gf+=x;G[b].gf+=y;G[a].p+=x>y?3:x===y?1:0;G[b].p+=y>x?3:x===y?1:0}G.sort((a,b)=>b.p-a.p||b.gd-a.gd||b.gf-a.gf);th.push({name:G[2].u.name+' '+G[2].u.y,p:G[2].p,sg:G[2].gd})}
  const mine=rank[2];th.push({name:mine.me?'Seu time':mine.u.name+' '+mine.u.y,p:mine.p,sg:mine.gd,me:!!mine.me});th.sort((a,b)=>b.p-a.p||b.sg-a.sg||(b.me?1:0)-(a.me?1:0));th.forEach((t,i)=>t.q=i<8);S.thirds=th;
  if(myPos===2){S.third=th.find(t=>t.me).q;alive=S.third}}
  const NAMES={4:['Oitavas','Quartas','Semi','Final'],5:['16-avos','Oitavas','Quartas','Semi','Final']}[kos.length]||(kos.length===5?['Playoff','Oitavas','Quartas','Semi','Final']:['Oitavas','Quartas','Semi','Final']);
  const kn=c.k==='ucl'?['Playoff','Oitavas','Quartas','Semi','Final']:NAMES;
  kos.forEach((legs,ix)=>{if(!alive)return;const u=opp(1+ix,usedO),o=strU(u);let ag=0,at=0;for(let l=0;l<legs;l++){const home=legs===2?l===1:null;const [g1,g2]=myGame(me,o,home);ag+=g1;at+=g2;const last=l===legs-1;let pz=null;if(last&&ag===at)pz=pens(S.xi[0]?.r||70);const win=last?(ag>at||(pz&&pz[0]>pz[1])):g1>g2;res.push(M(kn[ix]+(legs===2?(l?' (volta)':' (ida)'):''),u,g1,g2,{home,win:legs===2&&!last?g1>g2:win,draw:legs===2&&!last&&g1===g2,pens:pz,agg:legs===2&&last?[ag,at]:null,tieWin:last?win:null}));if(last&&!win)alive=false}});
  S.res=res}
 S.phase='sim';S.shown=0;save();draw();reveal()}
function reveal(){clearInterval(TIMER);if(S.phase!=='sim')return;const sp={lento:140,normal:60,rapido:12,instant:0}[S.speed]??60;if(!sp||S.shown>=S.res.length){S.shown=S.res.length;return finish()}
 S.clock=0;TIMER=setInterval(()=>{S.clock+=comp(S.ck).fmt==='L'?6:2;if(S.clock>=90){clearInterval(TIMER);S.shown++;save();draw();setTimeout(reveal,sp>20?500:60)}else draw()},sp)}
function finish(){clearInterval(TIMER);const c=comp(S.ck);S.phase='done';S.shown=S.res.length;const w=S.res.filter(m=>m.win).length,d=S.res.filter(m=>m.draw).length,l=S.res.length-w-d;
 let champ;if(c.fmt==='L')champ=S.table[0].me;else{const last=S.res[S.res.length-1];champ=last&&/^Final/.test(last.round)&&last.tieWin}
 const perfect=!!champ&&w===c.goal;S.out={w,d,l,champ:!!champ,perfect,pos:c.fmt==='L'?S.table.findIndex(t=>t.me)+1:null};
 const al=A.album[S.ck]??={};if(champ)al.champ=(al.champ||0)+1;if(perfect)al.perfect=(al.perfect||0)+1;al.best=Math.max(al.best||0,w);al.played=(al.played||0)+1;
 if(S.daily)A.daily[S.daily]={w,l,champ:!!champ,perfect,ovr:box().ovr};save();draw()}
function toast(t){const n=document.createElement('div');n.className='t089';n.textContent=t;document.body.append(n);setTimeout(()=>n.remove(),2200)}
async function share(){const o=S.out,c=comp(S.ck),txt='Placar Perfeito · '+c.n+' · '+(o.perfect?c.goal+'–0!':o.w+'-'+o.l+(o.pos?' ('+o.pos+'º)':''))+'\n'+S.xi.map(p=>p.n+' ('+p.t+' '+p.y+')').join(', ')+'\nhttps://tadesacas.pages.dev/';try{if(navigator.share)await navigator.share({text:txt});else{await navigator.clipboard.writeText(txt);toast('Resultado copiado.')}}catch(e){}}
/* ---------- telas ---------- */
let VIEW='lobby',SETUP=null;const hide=()=>S?.mode==='almanaque';
function lobby(){const d=today(),dd=A.daily[d];
 return '<section class="pp90"><div class="pph90"><button class="bk089" onclick="s89.exit()">← Início</button><small class="ey091">MINIGAME</small><h1 class="lg090">Placar Perfeito</h1><p>Role o dado, monte o seu XI com craques de todas as épocas e vença <b>todos</b> os jogos.</p></div>'+
 (A.run&&A.run.phase!=='done'?'<button class="cont090" onclick="s89.resume()"><span>Continuar campanha</span><b>'+esc(comp(A.run.ck).n)+' · '+A.run.xi.filter(Boolean).length+'/11 escalados</b></button>':'')+
 '<div class="day090"><div><small>DESAFIO DO DIA · '+d.split('-').reverse().join('/')+'</small><h3>Copa do Mundo 2026 · mesmos sorteios para todos</h3><p>Modo Clássico, dificuldade Normal, uma tentativa por dia.</p></div>'+(dd?'<b class="dd090">'+(dd.perfect?'8–0 ✓':dd.w==null?(A.run&&A.run.daily===d&&A.run.phase!=='done'?'Em disputa':'Não concluído'):dd.w+'-'+dd.l)+'</b>':'<button onclick="s89.daily()">Jogar o desafio →</button>')+'</div>'+
 '<button class="au090" onclick="s89.auc()"><i>'+ico91({k:'auc'})+'</i><span><small>NOVO MODO</small><b>Leilão</b><em>R$ 100 para montar o XI, lance a lance contra bots. Depois, liga entre todos.</em></span><strong>'+(A.auc?A.auc.wins+' título'+(A.auc.wins===1?'':'s'):'Jogar')+' →</strong></button>'+
 '<h2 class="hc090">Competições</h2><p class="hs090">Escolha onde buscar a campanha perfeita.</p><div class="fig090">'+COMPS.filter(c=>!c.alt).map(card91).join('')+'</div>'+
 '<p class="src089">Elencos: Copas pela Wikipédia; clubes pela Wikidata (passagens por clube). Força calculada pelo jogo. Sem afiliação com FIFA, Conmebol, UEFA, ligas ou clubes.</p></section>'}
const ICO91={copa:'<circle cx="12" cy="6.5" r="3.6"/><path d="M8.6 8.5c.6 3 1.8 4.6 2.2 6.5h2.4c.4-1.9 1.6-3.5 2.2-6.5M9.5 15h5l1 3.2h-7zM7.5 20.5h9"/><path d="M10.2 4.2c1 1.2 1 3.6 0 4.6M13.8 4.2c-1 1.2-1 3.6 0 4.6" stroke-width="1.2"/>',
 ucl:'<path d="M8.5 4h7v4.5a3.5 3.5 0 0 1-7 0z"/><path d="M8.5 5.2C3.5 4.5 3.2 11.5 9 11M15.5 5.2c5-.7 5.3 6.3-.5 5.8M12 12v4.5M9 20.5h6M10 16.5h4v4h-4z"/>',
 lib:'<circle cx="12" cy="11" r="4"/><path d="M12 7l1.5 2.5-1.5 1.5-1.5-1.5zM5.5 6c-2.5 4-1.5 9.5 3 12.5M18.5 6c2.5 4 1.5 9.5-3 12.5"/><path d="M4.6 9.5l1.9.4M4.5 13.2l2-.1M6 16.4l1.8-.7M19.4 9.5l-1.9.4M19.5 13.2l-2-.1M18 16.4l-1.8-.7M10 20.5h4" stroke-width="1.4"/>',
 mun:'<circle cx="12" cy="12" r="6.5"/><path d="M5.5 12h13M12 5.5c2.2 2.4 2.2 10.6 0 13M12 5.5c-2.2 2.4-2.2 10.6 0 13"/><ellipse cx="12" cy="12" rx="10.5" ry="3.6" transform="rotate(-25 12 12)" stroke-width="1.3"/>',
 bra:'<path d="M12 3l7.5 2.8v5.7c0 4.6-3.2 7.9-7.5 9.5-4.3-1.6-7.5-4.9-7.5-9.5V5.8z"/><path d="M5.2 14.6L18.6 8.2"/><path d="M9.2 8.3l.7 1.4 1.5.2-1.1 1 .3 1.5-1.4-.7-1.3.7.3-1.5-1.1-1 1.5-.2z" stroke-width="1"/>',
 eng:'<path d="M4 17.5L5.6 8l4.2 4.3L12 5.5l2.2 6.8L18.4 8l1.6 9.5z"/><path d="M4 20.5h16"/><circle cx="5.6" cy="7" r=".9"/><circle cx="12" cy="4.4" r=".9"/><circle cx="18.4" cy="7" r=".9"/>',
 esp:'<path d="M5.5 20.5V9.5h2.3V6.5h2.1v3h4.2v-3h2.1v3h2.3v11z"/><path d="M10.3 20.5v-3.8a1.7 1.7 0 0 1 3.4 0v3.8M8 12.5h1.6M14.4 12.5H16"/>',
 ger:'<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="5.6"/><circle cx="12" cy="12" r="2.4"/><path d="M12 3.5v2.9M12 17.6v2.9M3.5 12h2.9M17.6 12h2.9" stroke-width="1.2"/>',
 arg:'<circle cx="12" cy="12" r="4"/><path d="M12 2.8v3.4M12 17.8v3.4M2.8 12h3.4M17.8 12h3.4M5.5 5.5l2.4 2.4M16.1 16.1l2.4 2.4M5.5 18.5l2.4-2.4M16.1 7.9l2.4-2.4"/>'};
const icoOf=c=>c.k==='copa48'?'copa':c.k;ICO91.auc='<path d="M14 4l6 6-3 3-6-6z"/><path d="M11.5 7.5l-7 7 3 3 7-7M4 20h10"/>';
function ico91(c){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+(ICO91[icoOf(c)]||ICO91.copa)+'</svg>'}
function alb91(c){if(true)return A.album[c.k]||{};const x=A.album.copa48||{},y=A.album.copa||{};return {perfect:(x.perfect||0)+(y.perfect||0),champ:(x.champ||0)+(y.champ||0),played:(x.played||0)+(y.played||0),best:Math.max(x.best||0,Math.round((y.best||0)*8/7))}}
function card91(c){const al=alb91(c),live=A.run&&A.run.ck===c.k&&A.run.phase!=='done',best=Math.min(al.best||0,c.goal),cls=al.perfect?' perfect':al.champ?' champ':'';
 const st=live?['live','Em disputa']:al.perfect?['perfect','Placar perfeito ×'+al.perfect]:al.champ?['champ','Você foi campeão ×'+al.champ]:al.played?['best','Melhor: '+best+' de '+c.goal]:['none','Falta no seu álbum'];
 return '<button class="fg090'+cls+(live?' live':'')+'" style="--c:'+c.c+'" onclick="s89.setup(\''+c.k+'\')"><span class="fgt091"><i>'+ico91(c)+'</i><b>'+esc(c.n)+'</b></span><span class="fgs091"><strong>'+c.goal+'</strong><small>vitórias<br>sem perder</small></span><span class="fgp091"><i style="width:'+(100*best/c.goal).toFixed(1)+'%"></i></span><span class="fgf091"><small>'+esc(c.tag)+'</small><em class="'+st[0]+'">'+st[1]+'</em></span></button>'}
function setupView(){const c=comp(SETUP.ck),o=SETUP;const row=(k,list)=>'<div class="so090">'+list.map(([v,n,d])=>'<button class="'+(o[k]===v?'on':'')+'" onclick="s89.so(\''+k+'\',\''+v+'\')"><b>'+n+'</b>'+(d?'<small>'+d+'</small>':'')+'</button>').join('')+'</div>';
 return '<section class="pp90 st090"><button class="bk089" onclick="s89.lobby()">← Competições</button><div class="sth090" style="--c:'+c.c+'"><i>'+ico91(c)+'</i><div><small>'+(o.daily?'DESAFIO DO DIA':'NOVA CAMPANHA')+'</small><h2>'+esc(c.n)+'</h2></div><span><strong>'+c.goal+'</strong><small>vitórias para o placar perfeito</small></span></div>'+
 '<h3>Modo</h3>'+(o.daily?'<p class="hs090">Clássico (fixo no desafio do dia).</p>':row('mode',[['classic','Clássico','vê a força de cada jogador'],['almanaque','Almanaque','às cegas: só nome e posição']]))+
 '<h3>Dificuldade</h3>'+(o.daily?'<p class="hs090">Normal · 3 re-sorteios.</p>':row('diff',Object.entries(DIFF).map(([k,[n,r]])=>[k,n,r+' re-sorteio'+(r>1?'s':'')])))+
 '<div class="fs091"><div><h3>Formação</h3>'+row('form',Object.keys(FORMS).map(f=>[f,f]))+'<h3>Estilo</h3>'+row('style',[['Defensivo','Defensivo','time mais recuado'],['Equilibrado','Equilibrado','padrão'],['Ofensivo','Ofensivo','time mais adiantado']])+'</div>'+board91(o.form,o.style)+'</div>'+
 '<button class="go089" onclick="s89.start()">Começar →</button><p class="hs090">'+(c.k==='copa48'?'Formato 2026: 48 seleções em 12 grupos de 4. Avançam os 2 primeiros e os 8 melhores terceiros. Depois: 16 avos, oitavas, quartas, semi e final. Placar perfeito é vencer as 8 partidas (pênaltis contam como vitória).':c.k==='copa'?'Formato de 1998 a 2022: 32 seleções em 8 grupos de 4. Avançam os 2 primeiros. Depois: oitavas, quartas, semi e final. Placar perfeito é vencer as 7 partidas (pênaltis contam como vitória).':c.fmt==='L'?'Você enfrenta '+(c.goal/2)+' times em turno e returno. Ser campeão é terminar em 1º; placar perfeito é vencer as '+c.goal+' partidas.':'Fase de grupos e mata-mata. Placar perfeito é vencer as '+c.goal+' partidas (pênaltis contam como vitória).')+'</p></section>'}
const LAY={'4-3-3':[[50,90],[84,71],[62,75],[38,75],[16,71],[50,58],[31,45],[69,45],[82,22],[50,16],[18,22]],
 '4-4-2':[[50,90],[84,71],[62,75],[38,75],[16,71],[84,46],[38,50],[62,50],[16,46],[38,18],[62,18]],
 '4-2-3-1':[[50,90],[84,71],[62,75],[38,75],[16,71],[38,58],[62,58],[82,36],[50,38],[18,36],[50,16]],
 '4-2-4':[[50,90],[84,71],[62,75],[38,75],[16,71],[38,52],[62,52],[85,24],[38,17],[62,17],[15,24]],
 '3-5-2':[[50,90],[73,74],[50,76],[27,74],[86,46],[50,60],[33,45],[67,45],[14,46],[38,18],[62,18]],
 '5-3-2':[[50,90],[88,64],[70,74],[50,76],[30,74],[12,64],[50,57],[30,44],[70,44],[38,18],[62,18]],
 '4-5-1':[[50,90],[84,71],[62,75],[38,75],[16,71],[86,44],[50,58],[33,46],[67,40],[14,44],[50,16]],
 '3-4-3':[[50,90],[73,74],[50,76],[27,74],[86,48],[38,52],[62,52],[14,48],[82,22],[50,16],[18,22]]};
const SHIFT={Defensivo:5,Equilibrado:0,Ofensivo:-5};
function posOf(F,style){const key=Object.keys(FORMS).find(k=>FORMS[k]===F)||S?.form,L=LAY[key]||LAY['4-3-3'],d=SHIFT[style]||0;
 return L.map(([x,y],k)=>k===0?[x,y]:[x,Math.max(10,Math.min(80,y+d*(y>65?.5:1)))])}
const MARK='<svg class="mk091" viewBox="0 0 68 90" preserveAspectRatio="none" aria-hidden="true"><g fill="none" stroke="#ffffff38" stroke-width=".45"><rect x="2" y="2" width="64" height="86" rx="1"/><path d="M2 45h64"/><circle cx="34" cy="45" r="8.5"/><rect x="17" y="2" width="34" height="13"/><rect x="25.5" y="2" width="17" height="5"/><rect x="17" y="75" width="34" height="13"/><rect x="25.5" y="83" width="17" height="5"/><path d="M28 15a7 7 0 0 0 12 0M28 75a7 7 0 0 1 12 0"/></g><circle cx="34" cy="45" r=".7" fill="#ffffff55"/></svg>';
function board91(form,style){const F=FORMS[form],pos=posOf(F,style),tag=style==='Ofensivo'?'Linhas adiantadas':style==='Defensivo'?'Linhas recuadas':'Linhas no meio';
 return '<div class="bd091"><div class="bdh091"><b>'+form+'</b><span>'+style+'</span></div><div class="pt089 pv091">'+MARK+F.map((s,k)=>'<span class="dt091" style="left:'+pos[k][0]+'%;top:'+pos[k][1]+'%">'+s+'</span>').join('')+'</div><p class="bdf091">'+tag+' · o campo do rascunho segue esta formação</p></div>'}
function gnote(){if(S.ck!=='copa48')return '<p class="gn091">Os 2 primeiros avançam às oitavas.</p>';return '<p class="gn091">Os 2 primeiros e os 8 melhores terceiros (de 12 grupos) avançam aos 16 avos.'+(S.third===true?' <b>Você passou entre os melhores terceiros.</b>':S.third===false?' <b>Seu 3º lugar não bastou.</b>':'')+'</p>'+(S.thirds?'<div class="th097"><small>RANKING DOS TERCEIROS · 8 AVANÇAM</small>'+tableHtml(S.thirds.map(t=>({...t,name:(t.q?'✓ ':'✗ ')+t.name})),[['P','p'],['SG','sg']])+'</div>':'')}
function pitch(){const F=slots(),pos=posOf(F,S.style);
 const sel=S.sel!=null&&S.roll?cur().players[S.sel]:null;
 return '<div class="pt089">'+MARK+F.map((s,k)=>{const p=S.xi[k],can=sel&&!p&&fits(s,sel);return '<button class="sl089'+(p?' on':'')+(can?' can':'')+(p?.s?' st':'')+(S.mv===k?' mv':'')+'" style="left:'+pos[k][0]+'%;top:'+pos[k][1]+'%" onclick="'+(can?'s89.place('+k+')':'s89.move('+k+')')+'"><i>'+(p?(p.no||p.n[0]):s)+'</i>'+(p?'<b>'+esc(p.n.split(' ').slice(-1)[0])+'</b>':'')+'</button>'}).join('')+'</div>'}
function boxHtml(){const b=box();return '<div class="bx089"><div class="bxh089"><small>BOX SCORE · '+b.n+'/11</small><b>'+(b.n?(hide()?'?':b.ovr):'—')+'</b></div><div class="bxa089"><span><i class="a"></i>ATAQUE <b>'+(b.n&&!hide()?b.att||'—':'—')+'</b></span><span><i class="d"></i>DEFESA <b>'+(b.n&&!hide()?b.def||'—':'—')+'</b></span></div>'+
 slots().map((s,k)=>{const p=S.xi[k];return '<div class="bxr089'+(p?.s?' st':'')+'"><small>'+s+'</small><span>'+(p?esc(p.n)+' <em>'+esc(p.f)+' '+p.y+'</em>':'—')+'</span><b>'+(p&&!hide()?p.r:'')+'</b></div>'}).join('')+'</div>'}
function leftHtml(){const c=comp(S.ck);if(S.xi.every(Boolean))return '<div class="rc089 ok"><small>ESCALAÇÃO COMPLETA</small><h3>11/11</h3><button class="go089" onclick="s89.sim()">'+(c.fmt==='L'?'Simular a temporada →':'Simular a competição →')+'</button><p>Toque num jogador e depois noutra vaga para trocar de posição.</p></div>';
 if(!S.roll)return '<div class="rc089"><p>Role para sortear '+(c.f==='cup'?'uma seleção e uma Copa.':'um clube e uma temporada.')+'</p><button class="roll089" onclick="s89.roll()">ROLAR 🎲</button><small>'+(11-box().n)+' vagas · '+S.rerolls+' re-sorteios</small></div>';
 const t=cur();let list=t.players.map((p,i)=>({p,i}));if(S.sort&&!hide())list.sort((a,b)=>b.p.r-a.p.r);const G={G:'GOL',D:'DEF',M:'MEI',F:'ATA'};
 if(!t.players.some(p=>!used(p,t)&&openFor(p).length))return '<div class="rc089"><small>SAIU</small><h3>'+esc(t.flag)+' '+esc(t.name)+'</h3><p class="rr089">Nenhum jogador deste time serve para as vagas abertas.</p><button class="roll089" onclick="s89.roll(\'free\')">Sortear outro (grátis) 🎲</button></div>';
 return '<div class="rc089"><small>SAIU</small><h3>'+esc(t.flag)+' '+esc(t.name)+'</h3><em>'+(c.f==='cup'?'Copa '+t.y:'Temporada '+t.y)+'</em><p class="rr089">Não curtiu? Re-sorteie · <b>'+S.rerolls+'</b> restantes</p><div class="rb089"><button '+(S.rerolls?'':'disabled')+' onclick="s89.roll(\'team\')">↺ '+(c.f==='cup'?'Outra seleção':'Outro clube')+'</button><button '+(S.rerolls?'':'disabled')+' onclick="s89.roll(\'cup\')">↺ '+(c.f==='cup'?'Outra Copa':'Outra temporada')+'</button></div></div>'+
  '<div class="ls089"><div class="lsh089"><small>ESCOLHA UM JOGADOR</small>'+(hide()?'':'<button onclick="s89.sortT()">↑↓ força</button>')+'</div>'+list.map(({p,i})=>{const ok=openFor(p).length&&!used(p,t);return '<button class="pl089'+(S.sel===i?' sel':'')+(p.s&&!hide()?' st':'')+'" '+(ok?'':'disabled ')+'onclick="s89.choose('+i+')"><span>'+(p.no?'#'+p.no:'')+'</span><b>'+esc(p.n)+'</b><small>'+(p.ok&&p.ok!=='*'?p.ok.split(',').slice(0,2).join('/'):G[p.g])+'</small><strong>'+(hide()?'':p.r)+'</strong></button>'}).join('')+'</div>'}
function tableHtml(rows,cols){return '<div class="tb090"><table><tr><th>#</th><th>Time</th>'+cols.map(c=>'<th>'+c[0]+'</th>').join('')+'</tr>'+rows.map((r,i)=>'<tr class="'+(r.me?'me':'')+'"><td>'+(i+1)+'</td><td>'+esc(r.name)+'</td>'+cols.map(c=>'<td>'+r[c[1]]+'</td>').join('')+'</tr>').join('')+'</table></div>'}
function matchHtml(m,i){const live=S.phase==='sim'&&i===S.shown,clk=live?S.clock:90,gs=m.goals.filter(g=>g.m<=clk),a=gs.filter(g=>g.us).length,b=gs.length-a,done=!live;
 return '<div class="mt089'+(done?(m.win?' w':m.draw?' d':' l'):' live')+'"><small>'+esc(m.round).toUpperCase()+(m.home===true?' · casa':m.home===false?' · fora':'')+'</small><span class="op089">'+esc(m.opp.flag)+' '+esc(m.opp.name)+' <em>'+m.opp.y+'</em></span><b>'+a+' – '+b+(done&&m.pens?' <i>pên '+m.pens[0]+'–'+m.pens[1]+'</i>':'')+(done&&m.agg?' <i>agr. '+m.agg[0]+'–'+m.agg[1]+'</i>':'')+'</b><span class="ck089">'+(live?clk+"'":(m.win?'✓':m.draw?'=':'✕'))+'</span>'+(comp(S.ck).fmt!=='L'&&gs.length?'<p>'+(gs.some(g=>g.us)?'GOLS '+esc(gs.filter(g=>g.us).map(g=>g.n.split(' ').slice(-1)[0]+' '+g.m+"'").join(', ')):'')+(gs.some(g=>!g.us)?' · SOFREU '+esc(gs.filter(g=>!g.us).map(g=>g.n.split(' ').slice(-1)[0]+' '+g.m+"'").join(', ')):'')+'</p>':'')+'</div>'}
function leagueGrid(){return '<div class="lgr090">'+S.res.slice(0,S.phase==='done'?S.res.length:S.shown).map(m=>'<span class="'+(m.win?'w':m.draw?'d':'l')+'" title="'+esc(m.opp.name+' '+m.opp.y)+'">'+m.gu+'–'+m.gt+'</span>').join('')+'</div>'}
function cardHtml(){const o=S.out,c=comp(S.ck),gf=S.res.reduce((a,m)=>a+m.gu,0),ga=S.res.reduce((a,m)=>a+m.gt,0),sc={};S.res.forEach(m=>m.goals.filter(g=>g.us).forEach(g=>sc[g.n]=(sc[g.n]||0)+1));const top=Object.entries(sc).sort((a,b)=>b[1]-a[1]);
 return '<div class="cd089'+(o.perfect?' gold':'')+'"><small>'+esc(c.n).toUpperCase()+' · '+(o.perfect?'PLACAR PERFEITO':o.champ?'CAMPEÃO':(o.pos?o.pos+'º LUGAR':'ELIMINADO'))+'</small><h2>'+o.w+'-'+o.l+(o.d&&c.fmt==='L'?'<sup>'+o.d+'E</sup>':'')+'</h2>'+
  '<div class="cds089"><span><b>'+gf+'</b>gols pró</span><span><b>'+ga+'</b>sofridos</span><span><b>'+box().ovr+'</b>overall</span><span><b>'+o.w+'</b>vitórias</span></div>'+
  (top.length?'<div class="cdc089"><small>ARTILHEIRO DO SEU TIME</small><b>'+esc(top[0][0])+' '+top[0][1]+'</b><span>'+top.slice(1,3).map(x=>esc(x[0].split(' ').slice(-1)[0])+' '+x[1]).join(' · ')+'</span></div>':'')+
  '<div class="cdl089">'+S.xi.map(p=>'<div class="'+(p.s?'st':'')+'"><span>'+(p.no||'')+'</span><b>'+esc(p.n)+'</b><em>'+esc(p.f)+' '+esc(p.t)+' '+p.y+'</em><strong>'+p.r+(p.s?' ★':'')+'</strong></div>').join('')+'</div>'+
  '<div class="cdb089"><button class="go089" onclick="s89.setup(\''+S.ck+'\')">↻ Jogar de novo</button><button onclick="s89.share()">Compartilhar</button></div><button class="lk090" onclick="s89.lobby()">Ver todas as competições</button></div>'}
function draw(){if(page!=='s89')return;if(VIEW==='auction'){view.innerHTML=aucView();return}if(VIEW==='lobby'){view.innerHTML=lobby();return}if(VIEW==='setup'){view.innerHTML=setupView();return}
 const c=comp(S.ck),top='<div class="hd089"><button class="bk089" onclick="s89.lobby()">← Competições</button><div class="lg089"><b>'+c.goal+'–0</b><span>'+esc(c.n).toUpperCase()+'<small>Placar Perfeito'+(S.daily?' · Desafio do dia':'')+'</small></span></div><small>'+S.form+' · '+S.style+' · '+(S.mode==='classic'?'Clássico':'Almanaque')+' · '+DIFF[S.diff][0]+'</small></div>';
 if(S.phase==='draft')view.innerHTML='<section class="g089">'+top+'<div class="gr089"><div class="l089">'+leftHtml()+'</div><div class="c089">'+pitch()+'<p class="hn089">Toque num jogador escalado e depois noutra vaga para trocar.</p><div class="cf089"><small>FORMAÇÃO</small><div>'+Object.keys(FORMS).map(f=>'<button class="'+(S.form===f?'on':'')+'" onclick="s89.form(\''+f+'\')">'+f+'</button>').join('')+'</div><small>ESTILO</small><div>'+['Defensivo','Equilibrado','Ofensivo'].map(f=>'<button class="'+(S.style===f?'on':'')+'" onclick="s89.style(\''+f+'\')">'+f+'</button>').join('')+'</div></div></div><div class="r089">'+boxHtml()+'</div></div></section>';
 else{const L=c.fmt==='L';view.innerHTML='<section class="g089">'+top+'<div class="sm089"><div class="spd089">'+[['lento','Lento'],['normal','Normal'],['rapido','Rápido'],['instant','Instantâneo']].map(([v,n])=>'<button class="'+(S.speed===v?'on':'')+'" onclick="s89.speed(\''+v+'\')">'+n+'</button>').join('')+'</div>'+
  (L?leagueGrid()+(S.phase==='sim'&&S.shown<S.res.length?matchHtml(S.res[S.shown],S.shown):'')+(S.phase==='done'?tableHtml(S.table,[['P','p'],['V','w'],['E','d'],['D','l'],['SG','sg']]):''):
   S.res.slice(0,S.phase==='done'?S.res.length:S.shown+1).map((m,i)=>(i===3&&S.group&&(S.phase==='done'||S.shown>=3)?'<div class="gp090"><small>GRUPO</small>'+tableHtml(S.group,[['P','p'],['SG','sg']])+gnote()+'</div>':'')+matchHtml(m,i)).join('')+(S.phase==='done'&&S.res.length===3&&S.group?'<div class="gp090"><small>GRUPO</small>'+tableHtml(S.group,[['P','p'],['SG','sg']])+gnote()+'</div>':''))+
  (S.phase==='done'?cardHtml():'')+'</div></section>'}}
/* ---------- 0.99: Leilão — R$ 100 para montar o XI, lance a lance contra bots; depois, liga entre os participantes ---------- */
let AU=null;const BOTN=['Bot Catimba','Bot Chapéu','Bot Caneta','Bot Lençol','Bot Trivela'];
const aval=r=>Math.max(1,Math.round(Math.pow(Math.max(0,r-55)/30,1.6)*40));
function aOpen(pt,p){const F=FORMS[AU.form];return F.map((s,k)=>!pt.xi[k]&&fits(s,p)?k:-1).filter(k=>k>=0)}
function aLeft(pt){return pt.xi.filter(x=>!x).length}
function aMax(pt){return Math.max(0,pt.budget-(aLeft(pt)-1))}
function aUsed(p){return AU.parts.some(pt=>pt.xi.some(x=>x&&x.n===p.n))}
function aLot(){const U=units(AU.ck),need=AU.parts.filter(pt=>aLeft(pt)>0);if(!need.length)return null;const mustMe=need.length===1&&need[0].me;
 for(let k=0;k<500;k++){const u=pick(U),t=team(u),c=t.players.filter(p=>!aUsed(p)&&need.some(pt=>aOpen(pt,p).length)&&(!mustMe||aOpen(need[0],p).length));if(!c.length)continue;
  c.sort((a,b)=>b.r-a.r);const p=rng()<.6?c[Math.floor(rng()*Math.min(3,c.length))]:pick(c);return {p:{...p,t:t.name,y:t.y,f:t.flag,src:t.src},price:0,leader:null,out:[]}}return null}
function aBots(){const L=AU.lot;let changed=true,guard=0;while(changed&&guard++<40){changed=false;for(const [i,pt] of AU.parts.entries()){if(pt.me||L.leader===i||L.out.includes(i))continue;
  if(!aOpen(pt,L.p).length||aMax(pt)<=L.price){L.out.push(i);continue}
  const slotsLeft=aLeft(pt),scale=Math.min(1.6,Math.max(.45,pt.budget/(slotsLeft*9.1))),v=Math.max(1,Math.round(aval(L.p.r)*scale*pt.taste*(L.p.s?1.15:1)+(slotsLeft===1?pt.budget:0)));
  if(v>L.price){const inc=L.price<5?1:L.price<20?(rng()<.5?1:2):(rng()<.5?2:5);L.price=Math.min(aMax(pt),L.price+inc);L.leader=i;changed=true;AU.log.unshift(pt.name+' dá R$ '+L.price+' em '+L.p.n)}else L.out.push(i)}}}
function aSell(){const L=AU.lot;if(L.leader!=null){const pt=AU.parts[L.leader],k=aOpen(pt,L.p)[0];pt.xi[k]={...L.p,slot:FORMS[AU.form][k],paid:L.price};pt.budget-=L.price;AU.log.unshift((pt.me?'Você':pt.name)+' leva '+L.p.n+' por R$ '+L.price)}else AU.log.unshift(L.p.n+' não teve lance');AU.log=AU.log.slice(0,8)}
function aClose(){aSell();for(let g=0;g<400;g++){AU.lot=aLot();if(!AU.lot){AU.phase='done';aLeague();return}
  const me=AU.parts[0];if(aLeft(me)>0&&aOpen(me,AU.lot.p).length)return;AU.lot.out.push(0);aBots();aSell()}AU.phase='done';aLeague()}
function aTeam(pt){const ps=pt.xi.filter(Boolean).map(x=>({g:POS[x.slot],r:x.r}));return strength({players:ps})}
function aLeague(){const P=AU.parts,T=P.map((pt,i)=>({name:pt.me?'Seu time':pt.name,me:!!pt.me,i,p:0,w:0,d:0,l:0,sg:0,gf:0})),st=P.map(aTeam),res=[];
 for(let r=0;r<2;r++)for(let a=0;a<P.length;a++)for(let b=a+1;b<P.length;b++){const [x,y]=game(st[a],st[b],r===0);const A=T[a],B=T[b];A.gf+=x;B.gf+=y;A.sg+=x-y;B.sg+=y-x;if(x>y){A.p+=3;A.w++;B.l++}else if(y>x){B.p+=3;B.w++;A.l++}else{A.p++;B.p++;A.d++;B.d++}if(P[a].me||P[b].me)res.push([P[a].me?'Seu time':P[a].name,x,y,P[b].me?'Seu time':P[b].name])}
 T.sort((a,b)=>b.p-a.p||b.sg-a.sg||b.gf-a.gf);AU.table=T;AU.res=res;const pos=T.findIndex(t=>t.me)+1;AU.pos=pos;const al=A.auc??={played:0,wins:0,best:99};al.played++;if(pos===1)al.wins++;al.best=Math.min(al.best,pos);try{localStorage.setItem(KEY,JSON.stringify({...A,run:null}))}catch(e){}}
function aPitch(pt){const F=FORMS[AU.form],pos=posOf(F,'Equilibrado');return '<div class="pt089 pv091 ap099">'+MARK+F.map((s,k)=>{const x=pt.xi[k];return '<span class="dt091'+(x?' on':' em')+'" style="left:'+pos[k][0]+'%;top:'+pos[k][1]+'%">'+(x?esc(x.n.split(' ').slice(-1)[0]).slice(0,9)+'<small>'+(AU.mode==='almanaque'?s:x.r)+'</small>':s)+'</span>'}).join('')+'</div>'}
function aucSetup(){const o=AU;const row=(k,list)=>'<div class="so090">'+list.map(([v,n,d])=>'<button class="'+(o[k]===v?'on':'')+'" onclick="s89.ao(\''+k+'\','+JSON.stringify(v).replace(/"/g,"'")+')"><b>'+n+'</b>'+(d?'<small>'+d+'</small>':'')+'</button>').join('')+'</div>';
 return '<section class="pp90 st090"><button class="bk089" onclick="s89.lobby()">← Competições</button><div class="sth090" style="--c:#a16207"><i>'+ico91({k:'auc'})+'</i><div><small>NOVO LEILÃO</small><h2>Leilão</h2></div><span><strong>R$ 100</strong><small>para montar os 11</small></span></div>'+
  '<h3>Jogadores de</h3>'+row('ck',COMPS.filter(c=>!c.alt).map(c=>[c.k,c.n.replace('Copa do Mundo ','Copa ')]))+
  '<h3>Adversários</h3>'+row('bots',[[1,'1 bot'],[2,'2 bots'],[3,'3 bots']])+'<h3>Modo</h3>'+row('mode',[['classic','Clássico','vê a força'],['almanaque','Almanaque','às cegas']])+
  '<div class="fs091"><div><h3>Formação</h3>'+row('form',Object.keys(FORMS).map(f=>[f,f]))+'</div>'+board91(o.form,'Equilibrado')+'</div>'+
  '<button class="go089" onclick="s89.aStart()">Começar o leilão →</button><p class="hs090">Cada lote é um jogador. Dê lances ou passe; quem der o maior lance leva. Sobra sempre pelo menos R$ 1 para cada vaga aberta. No fim, todos se enfrentam em turno e returno.</p></section>'}
function aucView(){if(AU.phase==='setup')return aucSetup();const me=AU.parts[0],L=AU.lot,hideR=AU.mode==='almanaque';
 const head='<div class="hd089"><button class="bk089" onclick="s89.lobby()">← Competições</button><div class="lg089"><b>R$ '+me.budget+'</b><span>LEILÃO<small>'+esc(comp(AU.ck).n)+' · '+AU.form+'</small></span></div><small>'+(11-aLeft(me))+'/11 no seu time</small></div>';
 const parts='<div class="ap099p">'+AU.parts.map((pt,i)=>'<div class="'+(pt.me?'me':'')+(L&&L.leader===i?' lead':'')+'"><b>'+(pt.me?'Você':esc(pt.name))+'</b><span>R$ '+pt.budget+'</span><small>'+(11-aLeft(pt))+'/11</small></div>').join('')+'</div>';
 if(AU.phase==='done'){const pos=AU.pos;return '<section class="g089">'+head+parts+'<div class="cd089 au099"><small>LIGA DO LEILÃO · '+(pos===1?'CAMPEÃO':pos+'º LUGAR')+'</small><h2>'+pos+'º</h2>'+tableHtml(AU.table,[['P','p'],['V','w'],['E','d'],['D','l'],['SG','sg']])+'<div class="ar099">'+AU.res.map(r=>'<span>'+esc(r[0])+' <b>'+r[1]+'–'+r[2]+'</b> '+esc(r[3])+'</span>').join('')+'</div><div class="gr099">'+AU.parts.map(pt=>'<div><b>'+(pt.me?'Seu time':esc(pt.name))+'</b>'+aPitch(pt)+'</div>').join('')+'</div><div class="cb089"><button class="go089" onclick="s89.auc()">↻ Novo leilão</button></div></div></section>'}
 const can=L&&aOpen(me,L.p).length&&aMax(me)>L.price&&L.leader!==0,p=L.p;
 const lot='<div class="lt099"><small>LOTE · '+esc(p.f||'')+' '+esc(p.t)+' '+p.y+'</small><h3>'+esc(p.n)+(p.s&&!hideR?' ★':'')+'</h3><div class="lp099"><span>'+(p.ok&&p.ok!=='*'?p.ok.split(',').slice(0,3).join(' / '):({G:'GOL',D:'DEF',M:'MEI',F:'ATA'})[p.g])+'</span>'+(hideR?'':'<strong>'+p.r+'</strong>')+'</div>'+
  '<div class="pr099"><small>LANCE ATUAL</small><b>R$ '+L.price+'</b><span>'+(L.leader==null?'sem lances':(L.leader===0?'seu lance':esc(AU.parts[L.leader].name)))+'</span></div>'+
  (aOpen(me,p).length?'':'<p class="hs090">Nenhuma vaga sua serve para este jogador.</p>')+
  '<div class="bt099">'+[1,5,10].map(n=>'<button '+(can&&L.price+n<=aMax(me)?'':'disabled')+' onclick="s89.bid('+n+')">+R$ '+n+'</button>').join('')+'<button class="ps099" onclick="s89.pass()">'+(L.leader===0?'Confirmar':'Passar')+'</button></div><small class="mx099">Seu máximo neste lote: R$ '+aMax(me)+'</small></div>';
 return '<section class="g089">'+head+parts+'<div class="gr099m"><div>'+lot+'<div class="lg099">'+AU.log.map(x=>'<p>'+esc(x)+'</p>').join('')+'</div></div><div>'+aPitch(me)+'</div></div></section>'}
const AUAPI={auc(){AU={phase:'setup',ck:'copa48',bots:3,mode:'classic',form:'4-3-3'};VIEW='auction';draw();scrollTo(0,0)},ao(k,v){AU[k]=v;draw()},
 aStart(){rng=Math.random;AU.parts=[{me:1,name:'Você',budget:100,xi:Array(11).fill(null)},...BOTN.slice().sort(()=>rng()-.5).slice(0,AU.bots).map(n=>({name:n,budget:100,xi:Array(11).fill(null),taste:.85+rng()*.35}))];AU.log=[];AU.phase='bid';AU.lot=aLot();draw();scrollTo(0,0)},
 bid(n){const L=AU.lot,me=AU.parts[0];if(!L||!aOpen(me,L.p).length||L.price+n>aMax(me))return;L.price+=n;L.leader=0;L.out=L.out.filter(i=>i===0);AU.log.unshift('Você dá R$ '+L.price+' em '+L.p.n);aBots();if(L.leader===0&&AU.parts.every((pt,i)=>i===0||L.out.includes(i)))aClose();draw()},
 pass(){const L=AU.lot;if(!L)return;if(L.leader!==0&&!L.out.includes(0))L.out.push(0);aBots();if(AU.parts.every((pt,i)=>i===L.leader||L.out.includes(i)))aClose();draw()}};

window.s89={open(){try{stop()}catch(e){}loadA();page='s89';VIEW='lobby';document.querySelectorAll('[data-page]').forEach(b=>b.classList.remove('active'));scrollTo(0,0);draw()},
 lobby(){clearInterval(TIMER);VIEW='lobby';draw();scrollTo(0,0)},resume(){S=A.run;if(S.phase==='sim')finish();VIEW='game';draw()},
 setup(k,daily){SETUP={ck:k,mode:'classic',diff:'normal',form:'4-3-3',style:'Equilibrado',daily:daily||null};VIEW='setup';draw();scrollTo(0,0)},
 daily(){const d=today();if(A.daily[d])return toast('Você já jogou o desafio de hoje.');s89.setup('copa48',d)},
 so(k,v){SETUP[k]=v;draw()},start(){S=newRun(SETUP.ck,SETUP);if(S.daily&&!A.daily[S.daily])A.daily[S.daily]={started:1};VIEW='game';save();draw();scrollTo(0,0)},
 roll,choose,place,move,form(v){setForm(v);save();draw()},style(v){S.style=v;save();draw()},sortT(){S.sort=!S.sort;draw()},
 sim:simulate,share,speed(v){S.speed=v;save();if(S.phase==='sim')reveal();draw()},exit(){clearInterval(TIMER);page='home';render()},...AUAPI};
})();
/* entrada na página inicial */
(function(){const r90=render;render=function(){const r=r90.apply(this,arguments);try{if(page==='home'){const g=view.querySelector('.fixed52');if(g&&!g.querySelector('.card089')){g.querySelectorAll('span').forEach(s=>{if(/Minigames em reformulação/.test(s.textContent))s.textContent='Minigames'});const grid=g.querySelector('.fixed-grid52')||g;grid.insertAdjacentHTML('afterbegin','<button class="card089" onclick="s89.open()"><span class="c89a"><b>7–0</b><small>38–0</small></span><span class="c89b"><small>MINIGAME</small><strong>Placar Perfeito</strong><em>Role o dado, monte o seu XI com craques de todas as épocas e vença todos os jogos: Copa do Mundo, Champions, Libertadores, Brasileirão e mais.</em></span><span class="c89c">Jogar →</span></button>')}}}catch(e){console.warn('pp90 home',e)}return r};try{if(page==='home')render()}catch(e){}})();
