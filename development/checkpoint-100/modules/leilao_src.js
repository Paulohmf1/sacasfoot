/* 1.00 — Leilão: minigame próprio. Uma liga por vez, só o elenco atual dela; R$ 100 para montar os 11, lance a lance; depois, liga entre os participantes. */
(function(){
const K=()=>window.PPK,esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const LEAGUES=[{k:'bra',n:'Brasileirão Série A',c:'#15803d',src:'sf'},{k:'eng.1',n:'Premier League',c:'#581c87'},{k:'esp.1',n:'La Liga',c:'#c2410c'},{k:'ita.1',n:'Serie A (Itália)',c:'#1d4ed8'},{k:'ger.1',n:'Bundesliga',c:'#b91c1c'},{k:'fra.1',n:'Ligue 1',c:'#0f766e'},{k:'arg.1',n:'Liga Argentina',c:'#2563eb'}];
const BOTN=['Bot Catimba','Bot Chapéu','Bot Caneta','Bot Lençol','Bot Trivela'],GMAP={GOL:'G',DEF:'D',MEI:'M',ATA:'F'};
let AU=null,POOL={},STATE='idle';const KEY='sacas.leilao100';
const load=()=>{try{return JSON.parse(localStorage.getItem(KEY)||'{}')}catch(e){return {}}},save=x=>{try{localStorage.setItem(KEY,JSON.stringify(x))}catch(e){}};
function seasonLabel(){const y=(typeof CURRENT_FOOTBALL26!=='undefined'&&CURRENT_FOOTBALL26?2026:2026);return 'elencos atuais · temporada '+y}
/* ---------- elencos atuais ---------- */
function poolBra(){if(POOL.bra)return POOL.bra;const snaps=CURRENT_FOOTBALL26[0]||[],out=[];const old=typeof division!=='undefined'?division:0;
 try{if(typeof division!=='undefined')division=0;snaps.forEach((s,i)=>{let pl=[];try{pl=makeTeam(i,s)}catch(e){}pl.forEach(p=>{let slot=null;try{slot=pos40(p)}catch(e){}out.push({n:p.name,g:GMAP[p.role]||'M',r:p.skill,ok:slot||null,t:s.name,age:p.age13,ph:p.espn14?'https://a.espncdn.com/i/headshots/soccer/players/full/'+Number(p.espn14)+'.png':null})})})}finally{if(typeof division!=='undefined')division=old}
 return POOL.bra=out}
function poolWorld(code){if(POOL[code])return POOL[code];const lg=WORLD23.leagues.find(x=>x.code===code);if(!lg)return [];const out=[];
 for(const t of lg.teams){let s=null;try{s=teamSnap23({t,lg})}catch(e){}if(!s)continue;let seed=0;for(const c of s.name)seed=(seed*31+c.charCodeAt(0))>>>0;const r=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296};
  ['GOL','DEF','MEI','ATA'].forEach((role,ri)=>s.players[ri].forEach((name,j)=>{const starter=j<[1,4,4,2][ri],age=s.ages[ri][j]??27;let sk=Math.round(s.base+(starter?2:-3)-j*.5-Math.max(0,age-32)*1.5-Math.max(0,21-age)*2+(r()-.5)*4);sk=Math.max(45,Math.min(92,sk));const pid=s.espnIds?.[ri]?.[j],pp=s.photos?.[ri]?.[j];out.push({n:name,g:GMAP[role],r:sk,ok:null,t:t.short||t.name,age,ph:pp||(pid?'https://a.espncdn.com/i/headshots/soccer/players/full/'+Number(pid)+'.png':null)})}))}
 return POOL[code]=out}
async function ensure(code){if(code==='bra')return poolBra().length>0;if(typeof WORLD23!=='undefined'&&WORLD23)return poolWorld(code).length>0;STATE='loading';draw();try{await loadWorld23()}catch(e){}STATE='idle';return typeof WORLD23!=='undefined'&&!!WORLD23&&poolWorld(code).length>0}
/* ---------- leilão ---------- */
const aval=r=>Math.max(1,Math.round(Math.pow(Math.max(0,r-55)/30,1.6)*40));
const F=()=>K().FORMS[AU.form];
function aOpen(pt,p){return F().map((s,k)=>!pt.xi[k]&&K().fits(s,p)?k:-1).filter(k=>k>=0)}
const aLeft=pt=>pt.xi.filter(x=>!x).length,aMax=pt=>Math.max(0,pt.budget-(aLeft(pt)-1));
const sold=new Set();
function aLot(){const pool=POOL[AU.league],need=AU.parts.filter(pt=>aLeft(pt)>0);if(!need.length)return null;const onlyMe=need.length===1&&need[0].me;
 const c=pool.filter(p=>!AU.sold.has(p.n+'|'+p.t)&&need.some(pt=>aOpen(pt,p).length)&&(!onlyMe||aOpen(need[0],p).length));if(!c.length)return null;
 const top=c.filter(p=>p.r>=c.reduce((a,x)=>a+x.r,0)/c.length);const p=Math.random()<.65&&top.length?K().pick(top):K().pick(c);AU.sold.add(p.n+'|'+p.t);return {p,price:0,leader:null,out:[]}}
function aBots(){const L=AU.lot;let ch=true,g=0;while(ch&&g++<60){ch=false;for(const [i,pt] of AU.parts.entries()){if(pt.me||L.leader===i||L.out.includes(i))continue;
  if(!aOpen(pt,L.p).length||aMax(pt)<=L.price){L.out.push(i);continue}
  const left=aLeft(pt),scale=Math.min(1.6,Math.max(.45,pt.budget/(left*9.1))),v=Math.max(1,Math.round(aval(L.p.r)*scale*pt.taste+(left===1?pt.budget:0)));
  if(v>L.price){const inc=L.price<5?1:L.price<20?(Math.random()<.5?1:2):(Math.random()<.5?2:5);L.price=Math.min(aMax(pt),L.price+inc);L.leader=i;ch=true;AU.log.unshift(pt.name+' dá R$ '+L.price+' em '+L.p.n)}else L.out.push(i)}}}
function aSell(){const L=AU.lot;if(L.leader!=null){const pt=AU.parts[L.leader],k=aOpen(pt,L.p)[0];pt.xi[k]={...L.p,slot:F()[k],paid:L.price};pt.budget-=L.price;AU.log.unshift((pt.me?'Você':pt.name)+' leva '+L.p.n+' por R$ '+L.price)}else AU.log.unshift(L.p.n+' não teve lance');AU.log=AU.log.slice(0,8)}
function aClose(){aSell();for(let g=0;g<600;g++){AU.lot=aLot();if(!AU.lot)return finish();const me=AU.parts[0];if(aLeft(me)>0&&aOpen(me,AU.lot.p).length)return;AU.lot.out.push(0);aBots();aSell()}finish()}
function tStr(pt){return K().strength({players:pt.xi.filter(Boolean).map(x=>({g:K().POS[x.slot],r:x.r}))})}
function finish(){AU.phase='done';const P=AU.parts,T=P.map(pt=>({name:pt.me?'Seu time':pt.name,me:!!pt.me,p:0,w:0,d:0,l:0,sg:0,gf:0})),st=P.map(tStr),res=[];
 for(let r=0;r<2;r++)for(let a=0;a<P.length;a++)for(let b=a+1;b<P.length;b++){const [x,y]=K().game(st[a],st[b],r===0),A=T[a],B=T[b];A.gf+=x;B.gf+=y;A.sg+=x-y;B.sg+=y-x;if(x>y){A.p+=3;A.w++;B.l++}else if(y>x){B.p+=3;B.w++;A.l++}else{A.p++;B.p++;A.d++;B.d++}if(P[a].me||P[b].me)res.push([T[a].name,x,y,T[b].name])}
 T.sort((a,b)=>b.p-a.p||b.sg-a.sg||b.gf-a.gf);AU.table=T;AU.res=res;AU.pos=T.findIndex(t=>t.me)+1;const st0=load();const r=st0[AU.league]??={played:0,wins:0};r.played++;if(AU.pos===1)r.wins++;save(st0)}
/* ---------- telas ---------- */
const ini=n=>String(n).split(/\s+/).filter(Boolean).slice(0,2).map(x=>x[0]).join('').toUpperCase();
const photo=(p,cls)=>'<span class="ph100 '+(cls||'')+'"><b>'+esc(ini(p.n))+'</b>'+(p.ph?'<img src="'+esc(p.ph)+'" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.remove()">':'')+'</span>';
function pitch(pt){const f=F(),pos=K().posOf(f,'Equilibrado');return '<div class="pt089 pv091 ap099">'+K().MARK+f.map((s,k)=>{const x=pt.xi[k];return '<span class="dt091'+(x?' on':' em')+'" style="left:'+pos[k][0]+'%;top:'+pos[k][1]+'%">'+(x?photo(x,'sm')+esc(x.n.split(' ').slice(-1)[0]).slice(0,10)+'<small>'+(AU.mode==='almanaque'?s:x.r)+'</small>':s)+'</span>'}).join('')+'</div>'}
function lobby(){const st=load(),o=AU;const row=(k,list)=>'<div class="so090">'+list.map(([v,n,d])=>'<button class="'+(o[k]===v?'on':'')+'" onclick="s100.o(\''+k+'\','+(typeof v==='number'?v:"'"+v+"'")+')"><b>'+n+'</b>'+(d?'<small>'+d+'</small>':'')+'</button>').join('')+'</div>';
 return '<section class="pp90 st090 le100"><button class="bk089" onclick="s100.exit()">← Início</button><small class="ey091">MINIGAME</small><h1 class="lg090">Leilão</h1><p class="hs090">Escolha uma liga. Só entram os jogadores do elenco atual dela. Cada um tem R$ 100 para montar os 11, lance a lance.</p>'+
  '<h3>Liga</h3><div class="lgs100">'+LEAGUES.map(l=>{const r=st[l.k];return '<button class="'+(o.league===l.k?'on':'')+'" style="--c:'+l.c+'" onclick="s100.o(\'league\',\''+l.k+'\')"><b>'+l.n+'</b><small>'+(r?r.wins+' título'+(r.wins===1?'':'s')+' em '+r.played:'elenco atual')+'</small></button>'}).join('')+'</div>'+
  '<h3>Adversários</h3>'+row('bots',[[1,'1 bot'],[2,'2 bots'],[3,'3 bots']])+'<h3>Modo</h3>'+row('mode',[['classic','Clássico','vê a força'],['almanaque','Almanaque','às cegas']])+
  '<div class="fs091"><div><h3>Formação</h3>'+row('form',Object.keys(K().FORMS).map(f=>[f,f]))+'</div>'+K().board91(o.form,'Equilibrado')+'</div>'+
  (STATE==='loading'?'<p class="hs090">Carregando elencos…</p>':'')+'<button class="go089" onclick="s100.start()">Começar o leilão →</button><p class="hs090">Quem der o maior lance leva. Sobra sempre pelo menos R$ 1 para cada vaga aberta. No fim, todos se enfrentam em turno e returno. Jogar com amigos: em breve.</p></section>'}
function game(){const me=AU.parts[0],L=AU.lot,hideR=AU.mode==='almanaque',lg=LEAGUES.find(l=>l.k===AU.league);
 const head='<div class="hd089"><button class="bk089" onclick="s100.lobby()">← Leilão</button><div class="lg089"><b>R$ '+me.budget+'</b><span>LEILÃO<small>'+esc(lg.n)+' · '+AU.form+'</small></span></div><small>'+(11-aLeft(me))+'/11 no seu time</small></div>';
 const parts='<div class="ap099p">'+AU.parts.map((pt,i)=>'<div class="'+(pt.me?'me':'')+(L&&L.leader===i?' lead':'')+'"><b>'+(pt.me?'Você':esc(pt.name))+'</b><span>R$ '+pt.budget+'</span><small>'+(11-aLeft(pt))+'/11</small></div>').join('')+'</div>';
 if(AU.phase==='done')return '<section class="g089">'+head+parts+'<div class="cd089 au099"><small>LIGA DO LEILÃO · '+esc(lg.n).toUpperCase()+' · '+(AU.pos===1?'CAMPEÃO':AU.pos+'º LUGAR')+'</small><h2>'+AU.pos+'º</h2>'+K().tableHtml(AU.table,[['P','p'],['V','w'],['E','d'],['D','l'],['SG','sg']])+'<div class="ar099">'+AU.res.map(r=>'<span>'+esc(r[0])+' <b>'+r[1]+'–'+r[2]+'</b> '+esc(r[3])+'</span>').join('')+'</div><div class="gr099">'+AU.parts.map(pt=>'<div><b>'+(pt.me?'Seu time':esc(pt.name))+' · R$ '+(100-pt.budget)+' gastos</b>'+pitch(pt)+'</div>').join('')+'</div><div class="cb089"><button class="go089" onclick="s100.lobby()">↻ Novo leilão</button></div></div></section>';
 const p=L.p,can=aOpen(me,p).length&&aMax(me)>L.price&&L.leader!==0;
 const minB=L.price+1,mx=aMax(me),sug=Math.min(mx,L.price<5?L.price+1:L.price+2);
 const lot='<div class="lt099"><div class="lh100">'+photo(p,'big')+'<div><small>LOTE · '+esc(p.t)+'</small><h3>'+esc(p.n)+'</h3><div class="lp099"><span>'+(p.ok?esc(p.ok):({G:'GOL',D:'DEF',M:'MEI',F:'ATA'})[p.g])+'</span>'+(p.age?'<em>'+p.age+' anos</em>':'')+(hideR?'':'<strong>'+p.r+'</strong>')+'</div></div></div>'+
  '<div class="pr099"><small>LANCE ATUAL</small><b>R$ '+L.price+'</b><span>'+(L.leader==null?'sem lances':(L.leader===0?'seu lance':esc(AU.parts[L.leader].name)))+'</span></div>'+(aOpen(me,p).length?'':'<p class="hs090">Nenhuma vaga sua serve para este jogador.</p>')+
  (can?'<form class="bf100" onsubmit="event.preventDefault();s100.bidTo(+this.v.value)"><label><span>R$</span><input name="v" type="number" inputmode="numeric" min="'+minB+'" max="'+mx+'" value="'+sug+'" aria-label="Valor do lance"></label><button class="primary">Dar lance</button></form>'+
   '<div class="bq100"><button type="button" onclick="s100.bidTo('+minB+')">+1</button><button type="button" '+(L.price*2>mx||L.price<1?'disabled':'')+' onclick="s100.bidTo('+Math.max(minB,L.price*2)+')">Dobrar</button><button type="button" onclick="s100.bidTo('+mx+')">Tudo (R$ '+mx+')</button></div>':'')+
  '<button class="ps100" onclick="s100.pass()">'+(L.leader===0?'Confirmar meu lance':'Passar')+'</button><small class="mx099">Seu máximo neste lote: R$ '+mx+' · você precisa guardar R$ 1 por vaga aberta.</small></div>';
 return '<section class="g089">'+head+parts+'<div class="gr099m"><div>'+lot+'<div class="lg099">'+AU.log.map(x=>'<p>'+esc(x)+'</p>').join('')+'</div></div><div>'+pitch(me)+'</div></div></section>'}
function draw(){if(typeof page==='undefined'||page!=='s100'||!view)return;view.innerHTML=AU.phase==='setup'?lobby():game()}
window.s100={open(){page='s100';AU={phase:'setup',league:AU?.league||'bra',bots:AU?.bots||3,mode:AU?.mode||'classic',form:AU?.form||'4-3-3'};scrollTo(0,0);draw()},lobby(){s100.open()},o(k,v){AU[k]=v;draw()},
 async start(){const ok=await ensure(AU.league);if(!ok){typeof toast==='function'&&toast('Não foi possível carregar os elencos desta liga agora.');return}
  AU.parts=[{me:1,name:'Você',budget:100,xi:Array(11).fill(null)},...BOTN.slice().sort(()=>Math.random()-.5).slice(0,AU.bots).map(n=>({name:n,budget:100,xi:Array(11).fill(null),taste:.85+Math.random()*.35}))];AU.sold=new Set();AU.log=[];AU.phase='bid';AU.lot=aLot();
  if(!aOpen(AU.parts[0],AU.lot.p).length){AU.lot.out.push(0);aBots();aClose()}draw();scrollTo(0,0)},
 bid(n){s100.bidTo(AU.lot.price+n)},
 bidTo(v){const L=AU.lot,me=AU.parts[0];v=Math.floor(+v);if(!L||!aOpen(me,L.p).length||!(v>L.price)||v>aMax(me)){typeof toast==='function'&&toast(v>aMax(me)?'Acima do seu máximo neste lote (R$ '+aMax(me)+').':'O lance precisa ser maior que R$ '+L.price+'.');return}L.price=v;L.leader=0;L.out=[];AU.log.unshift('Você dá R$ '+L.price+' em '+L.p.n);aBots();if(L.leader===0&&AU.parts.every((pt,i)=>i===0||L.out.includes(i)))aClose();draw()},
 pass(){const L=AU.lot;if(!L)return;if(L.leader!==0&&!L.out.includes(0))L.out.push(0);aBots();if(AU.parts.every((pt,i)=>i===L.leader||L.out.includes(i)))aClose();draw()},
 exit(){page='home';render()}};
/* cartão na página inicial + arte nova do Placar Perfeito (campanha perfeita: vitórias, empates, derrotas) */
const rd=render;render=function(){const r=rd.apply(this,arguments);try{if(page==='home'){const mg=view.querySelector('.mg91');if(mg&&!mg.querySelector('.lei100')){
  const pp=mg.querySelector('.m91.pp .mv91');if(pp)pp.innerHTML='<span class="rec100"><span><b>7</b><small>V</small></span><span class="z"><b>0</b><small>E</small></span><span class="z"><b>0</b><small>D</small></span></span>';
  const d=mg.querySelector('.m91.pp .mt91>span');if(d)d.textContent='Sorteie craques de todas as épocas, monte o XI e busque a campanha perfeita: todas as vitórias, nenhum empate, nenhuma derrota.';
  mg.insertAdjacentHTML('beforeend','<button class="m91 lei100" onclick="s100.open()"><span class="mv91"><span class="gav100"><b>R$ 100</b><small>LANCE ATUAL</small></span></span><span class="mt91"><small>MINIGAME</small><b>Leilão</b><span>Escolha uma liga e dispute o elenco atual dela lance a lance. R$ 100 para montar os 11 e vencer a liga do leilão.</span></span></button>')}}}catch(e){}return r};
try{if(page==='home')render()}catch(e){}
})();
