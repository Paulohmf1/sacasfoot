/* 2.0.36 — revisão do CS Manager: ranking estável, renovação com preço real e interesse, mercado dos rivais, notícias do circuito */
(function(){
const on=()=>es?.mode==='cs'&&es.team>=0,R1=x=>Math.round(x*10)/10,num=(n,a,b)=>n+' '+(n===1?a:b);
/* ---------- ranking ----------
   Antes, os pontos das últimas seis provas se somavam (de 1.900 a 7.000) e um torneio de US$ 40 mil valia 15 posições.
   Agora cada torneio compara a colocação com a esperada: quem vai melhor que o esperado sobe, quem vai pior desce. A soma não muda. */
const CURVE=[1959,1938,1863,1846,1845,1790,1762,1740,1716,1678,1643,1626,1600,1574,1567,1557,1554,1541,1528,1503,1488,1478,1453,1453,1452,1450,1438,1404,1400,1393,1383,1363,1357,1357,1338,1337,1328,1325,1310,1308,1263,1255,1250,1242,1236,1232,1231,1224,1219,1214,1212,1205,1204,1187,1174,1140,1127,1125,1108,1102,1099,1081,1076,1074,1071,1053,1028,1028,1017],K=140;
const tot0=total28,ent=()=>{const g={};for(const [n,l] of Object.entries(rank28().pts))for(const x of l)if(x.s>0&&!/Nova organização/.test(x.ev))(g[x.s+'|'+x.ev]??=[]).push([n,x.pts]);return g};
function vr(){const P=rank28().pts;let V=es.vr236;
 if(!V){const g=ent(),names=es.rosters.map(t=>t.name);V=es.vr236={r:{},n:0,done:{}};
  if(!Object.keys(g).length)for(const n of names){const v=tot0(n)||300;V.r[n]=v<1000&&!(P[n]||[]).some(x=>/Nova organização/.test(x.ev))?1000:v}
  else{names.map(n=>[tot0(n),n]).sort((a,b)=>b[0]-a[0]).forEach(([,n],i)=>V.r[n]=CURVE[i]??1000);for(const k in g)V.done[k]=1}}
 let n=0;for(const k in P)n+=P[k].length;if(n===V.n)return V;V.n=n;
 for(const t of es.rosters)V.r[t.name]??=(P[t.name]||[]).find(x=>!x.s||/Nova organização/.test(x.ev))?.pts||800;
 for(const [k,l] of Object.entries(ent())){if(V.done[k])continue;V.done[k]=1;const ev=k.split('|')[1],w=CIRC28.find(c=>c[0]===ev)?.[1]||1,A=l.filter(x=>V.r[x[0]]!=null);
  const seed=[...A].sort((a,b)=>V.r[b[0]]-V.r[a[0]]),val=A.map(x=>x[1]/w).sort((a,b)=>b-a);
  const d=seed.map((x,i)=>[x[0],K*w*(x[1]/w-val[i])/1000]);for(const [nm,v] of d)V.r[nm]=Math.max(100,V.r[nm]+v)}
 return V}
total28=function(name){return on()?Math.round(vr().r[name]??800):tot0(name)};

/* ---------- renovação ---------- */
const comp=p=>{const n=nat49(p.name)?.[0];return n?esPlayers().filter(x=>x!==p&&nat49(x.name)?.[0]===n).length:0},lastH=()=>circ28().history.filter(h=>+h.place>0).slice(0,2);
function stay(p){let i=52;const why=[],rk=rk48(),av=avg(esPlayers().map(x=>x.skill)),add=(n,t)=>{i+=n;why.push([n,t])};
 if(rk<=5)add(14,'o time está no top 5');else if(p.skill>=av+4&&rk>15)add(-18,'acha que merece um time mais bem colocado');
 const L=lastH();if(L.some(h=>+h.place===1))add(14,'vocês foram campeões há pouco');else if(L.length&&L.every(h=>+h.place>8))add(-10,'os últimos resultados foram ruins');
 if(comp(p)>=2)add(8,'joga com compatriotas');if((es.synergy||60)>=75)add(6,'gosta do grupo');else if((es.synergy||60)<50)add(-10,'o grupo não se entende');
 if((p.form??75)<60)add(-6,'está em má fase');if(es.cash<0)add(-18,'os salários estão em risco');
 return {i:clamp(i,5,95),why:why.sort((a,b)=>Math.abs(b[0])-Math.abs(a[0]))}}
const LUV={8:2,12:3,16:4};
window.ren236=function(p,n=12){const s=stay(p),m=wage33(p),w=R1(clamp(Math.max(m,Math.min(+p.wage||0,m*1.25))*clamp(1+(55-s.i)/110,.95,1.35),.3,999));return {w,fee:Math.max(1,Math.round(w*LUV[n])),...s}};
window.renTxt236=function(p){const r=ren236(p),g=r.why.find(x=>x[0]>0),b=r.why.find(x=>x[0]<0);return (r.i>=60?'Quer ficar'+(g?': '+g[1]:''):r.i>=38?'Aceita ficar'+(g?': '+g[1]:''):'Está em dúvida'+(b?': '+b[1]:''))+'. Pede '+usd33(r.w)+' por semana.'};
renew35=function(i,n){const p=esPlayers()[i];if(!p||es.match||!LUV[n])return;const r=ren236(p,n);if(es.cash<r.fee){toast070?.('Caixa insuficiente para as luvas de '+usd33(r.fee)+'.');return}
 esCost(-r.fee,'Novo contrato: '+p.name);p.wage=r.w;p.contract=n;esNews(p.name+' renovou por '+n+' semanas, por '+usd33(r.w)+' por semana.');esSave();esDraw()};
renewCost39=()=>esPlayers().filter(p=>(p.contract??12)<=4).reduce((a,p)=>a+ren236(p,16).fee,0);
/* salário que passou muito do mercado (assédio somava 30% sem limite) volta a um teto alto */
window.teto236=p=>(+p.wage||0)>=wage33(p)*1.5;
function fixW(){if(!on()||es.fx236)return;es.fx236=1;for(const p of esPlayers()){const m=wage33(p);if(p.wage>m*2)p.wage=R1(m*1.8)}}

/* ---------- vontade do jogador ---------- */
const intr0=intr46;intr46=function(p,t){const r=intr0.apply(this,arguments);if(!on())return r;const add=(n,s)=>{r.i=clamp(r.i+n,5,95);r.why.push([n>0?'+':'−',s])};
 if(t!=null){const me=rank46(es.team),th=rank46(t),q=es.rosters[t].players,top=q.every(x=>x.skill<=p.skill);if(me-th>=15)add(-14,'A diferença entre as equipes é grande');if(top&&th<me+3)add(-10,'É a estrela do time atual')}
 if(lastH().some(h=>+h.place===1))add(8,'Vocês foram campeões há pouco');if(es.cash<0)add(-15,'O caixa de vocês está negativo');return r};
/* rivais: cada jogador só muda de novo depois de um ano de circuito, e só vai se for bom para ele */
let rkC={k:'',m:null};const rkOf=i=>{const k=es.season+':'+circ28().next+':'+circ28().history.length;if(rkC.k!==k||rkC.es!==es)rkC={k,es,m:new Map(table28().map((x,j)=>[x.i,j+1]))};return rkC.m.get(i)??70};
const now=()=>es.season*7+circ28().next;window.now236=now;
window.ok236=function(p,from,to){if(p.mv236&&now()-p.mv236<7)return false;const d=rkOf(from)-rkOf(to);return 55+clamp(d*1.3,-45,30)+((p.contract??12)<=4?10:0)+(seed48(p.name+to+es.season)%100-50)/5>=38};
/* proposta por jogador seu: ele também decide */
function go(p,t){const d=rank46(es.team)-rank46(t),i=clamp(55+clamp(d*1.3,-45,30)+(52-stay(p).i)*.5+(seed48(p.name+t+es.season)%100-50)/6,2,97);return {i,t:i>=60?'quer ir':i>=28?'aceita conversar':'prefere ficar'}}
const mk0=makeOffer31;makeOffer31=function(){const n=es.of31?.length||0,r=mk0.apply(this,arguments);if(on())for(const o of es.of31||[])if(!o.w236){const p=esPlayers()[o.i];if(p){o.w236=1;o.msg=p.name+' '+go(p,o.t).t+'.'}}return r};
const an0=answer31;answer31=function(k,yes){if(on()&&yes){const o=offers31()[k],p=o&&esPlayers()[o.i];if(p&&!es.match&&!(es.event>=0)&&go(p,o.t).i<28){es.of31=es.of31.filter(x=>x!==o);esNews(p.name+' recusou ir para a '+es.rosters[o.t].name+' e fica na equipe.');toast070?.(p.name+' não quis ir para a '+es.rosters[o.t].name+'.');esSave();return esDraw()}}return an0.apply(this,arguments)};

/* ---------- notícias ---------- */
const NW=()=>es.nw236??=[],put=x=>{NW().unshift({s:es.season,...x});es.nw236=es.nw236.slice(0,48)},nm=i=>es.rosters[i]?.name||'',ix=n=>es.rosters.findIndex(t=>t.name===n);
let MV=[];window.mov236=x=>MV.push(x);
const short=n=>String(n).replace(/ · Copas regionais.*/,'').replace(/ 20\d\d$/,'');
function ranks(){return new Map(table28().map((x,i)=>[x.name,i+1]))}
function story(T,before,ev,hist){const champ=Object.keys(T.place||{}).find(i=>T.place[i]===1),me=esOwn().name,log=T.log||[],fin=[...log].reverse().find(m=>m.st!=='swiss'),after=ranks();
 if(champ!=null){const c=nm(+champ),f=fin&&(fin.a===+champ||fin.b===+champ)?fin:null,w=f&&(f.a===+champ?f.score:[f.score[1],f.score[0]]),v=f&&nm(f.a===+champ?f.b:f.a);
  put({k:'circuito',ev,top:1,h:c+' vence '+(/^(ESL|BLAST|Pro)/.test(ev)?'a ':'o ')+short(ev),d:f?'Na final, '+w[0]+' a '+w[1]+' contra '+v+'.':'A equipe terminou em primeiro lugar.',a:f?{A:c,B:v,x:w[0],y:w[1]}:{A:c}})}
 const zb=log.map(m=>{const l=m.win===m.a?m.b:m.a;return [(before.get(nm(m.win))||70)-(before.get(nm(l))||70),m,l]}).filter(x=>x[0]>=12).sort((a,b)=>b[0]-a[0])[0];
 if(zb){const [,m,l]=zb,s=m.win===m.a?m.score:[m.score[1],m.score[0]];put({k:'circuito',ev,h:'Zebra: '+nm(m.win)+' derruba '+nm(l),d:'A equipe era a '+before.get(nm(m.win))+'ª do ranking, e o rival, o '+before.get(nm(l))+'º. Placar: '+s[0]+' a '+s[1]+'.',a:{A:nm(m.win),B:nm(l),x:s[0],y:s[1]}})}
 const one=[...after].find(x=>x[1]===1)?.[0],o1=[...before].find(x=>x[1]===1)?.[0];if(one&&one!==o1)put({k:'circuito',ev,h:one+' é a nova número 1 do mundo',d:'A equipe passou a '+o1+' depois '+(/^(ESL|BLAST|Pro)/.test(ev)?'da ':'do ')+short(ev)+'.',a:{A:one}});
 const up=[...after].map(([n,r])=>[(before.get(n)||r)-r,n,r]).filter(x=>x[2]<=30&&x[0]>=4&&x[1]!==one&&x[1]!==nm(+champ)).sort((a,b)=>b[0]-a[0])[0];if(up)put({k:'circuito',ev,h:up[1]+' sobe '+up[0]+' posições no ranking',d:'Agora é a '+up[2]+'ª equipe do mundo.',a:{A:up[1]}});
 const pl=hist&&+hist.place;if(pl>0&&pl>1)put({k:'equipe',ev,h:me+' termina em '+pl+'º '+(/^(ESL|BLAST|Pro)/.test(ev)?'na ':'no ')+short(ev),d:'Prêmio de '+usd33(hist.money||0)+'. Vocês estão em '+after.get(me)+'º no ranking.',a:{A:me}})}
function market(){const L=MV.filter(x=>x.n).sort((a,b)=>b.sk-a.sk);MV=[];L.slice(0,2).filter(x=>x.sk>=72).forEach(x=>put({k:'mercado',h:x.to+' contrata '+x.n+(x.from?', ex-'+x.from:', que estava livre'),d:'Custo de '+usd33(x.fee)+(x.from?', com '+x.out+' no caminho inverso.':'. '+x.out+' perde a vaga.'),a:{A:x.from||'',B:x.to,p:x.n}}));
 const r=L.filter((x,i)=>i>=2||x.sk<72);if(r.length)put({k:'mercado',h:r.length===1?r[0].to+' contrata '+r[0].n:'Mercado: mais '+r.length+' trocas de equipe',d:r.length===1?'Custo de '+usd33(r[0].fee)+'.':r.slice(0,4).map(x=>x.n+' ('+x.to+')').join(', ')+(r.length>4?' e outros':'')+'.',a:{A:r[0].from||'',B:r[0].to}})}
function around(fn){return function(){if(!on())return fn.apply(this,arguments);let b=null,h=circ28().history[0];try{b=ranks();MV=[]}catch(e){}const r=fn.apply(this,arguments);try{const h1=circ28().history[0];if(b&&h1!==h&&es.last28){const s=es.season;market();story(es.last28,b,h1.ev,h1);NW().forEach(x=>{if(x.ev===h1.ev&&x.s===s)x.s=h1.season});esSave();if(page==='es'&&!es.match)esDraw()}}catch(e){console.error('notícias 236',e)}return r}}
finish28=around(finish28);miss48=around(miss48);
const prg0=progress28;progress28=function(res){let o=null,T=es?.t28,me='';try{if(on()&&T){const u=userPair28(T);o=u&&u.find(x=>x!==es.team);me=esOwn().name}}catch(e){}
 if(o!=null&&res?.score)try{const s=res.score,w=res.won,n=nm(o);put({k:'equipe',ev:T.name,h:me+(w?' vence ':' perde para ')+n+' por '+Math.max(...s)+' a '+Math.min(...s),d:short(T.name)+', '+stageName28(T).toLowerCase()+'.',a:{A:me,B:n,x:s[0],y:s[1]}})}catch(e){console.error('notícias 236',e)}
 return prg0.apply(this,arguments)};
const crest=(n,c)=>{const i=ix(n);return i<0?'':crest28(i,c)},find=n=>{for(const t of es.rosters)for(const p of t.players)if(p.name===n)return p};
function art(a){if(a.p){const p=find(a.p);return '<div class="ar236 pl">'+(p?'<span class="ph236">'+pc35(p,1)+'</span>':'')+'<span class="to236">'+(a.A?crest(a.A,'lg236')+'<i>→</i>':'')+crest(a.B,'lg236')+'</span></div>'}
 if(a.x!=null)return '<div class="ar236">'+crest(a.A,'lg236')+'<b class="'+(a.x>a.y?'w':'')+'">'+a.x+'</b><i>×</i><b class="'+(a.y>a.x?'w':'')+'">'+a.y+'</b>'+crest(a.B,'lg236')+'</div>';
 return '<div class="ar236 one">'+(a.A?crest(a.A,'lg236'):'')+(a.B?(a.A?'<i>→</i>':'')+crest(a.B,'lg236'):'')+'</div>'}
const F=[['Todas'],['Circuito','circuito'],['Mercado','mercado'],['Minha equipe','equipe']];let cur='Todas';window.nf236=k=>{cur=k;esDraw()};
const goto="esTab='Notícias';UI35.ov=null;esDraw();scrollTo(0,0)";
const card=(x,c)=>'<article class="nc236 '+c+'">'+art(x.a)+'<div><small>'+esc(x.ev?short(x.ev):'Mercado')+'</small><h3>'+esc(x.h)+'</h3><p>'+esc(x.d)+'</p></div></article>';
window.home236=function(){const L=[],c={};for(const x of NW()){if((c[x.k]=(c[x.k]||0)+1)>(x.k==='equipe'?1:2))continue;L.push(x);if(L.length===4)break}
 return L.length?'<ul class="nh236">'+L.map(x=>'<li><span>'+(x.a.x!=null||x.a.A?crest(x.a.A,'sm236'):crest(x.a.B,'sm236'))+'</span><div><b>'+esc(x.h)+'</b><small>'+esc(x.d)+'</small></div></li>').join('')+'</ul>':'<p class="mt2">As primeiras notícias saem quando o primeiro torneio terminar.</p>'};
V35['Notícias']=function(){const k=F.find(f=>f[0]===cur)?.[1],L=NW().filter(x=>!k||x.k===k),lead=L.find(x=>x.top)||L[0],r=L.filter(x=>x!==lead);
 return '<div class="cv2 nw236"><div class="hd236"><h1>Notícias</h1><div class="sb2">'+F.map(f=>'<button aria-pressed="'+(f[0]===cur)+'" onclick="nf236(\''+f[0]+'\')">'+f[0]+'</button>').join('')+'</div></div>'
 +(lead?card(lead,'big')+'<div class="gr236">'+r.slice(0,24).map(x=>card(x,'')).join('')+'</div>':'<section class="bx2"><p class="mt2">Nada por aqui ainda. As notícias saem a cada série e a cada torneio.</p></section>')
 +'<details class="bx2 di236"><summary>Diário da equipe</summary><ul class="nw2">'+(es.news||[]).map(x=>'<li>'+esc(String(x).replace(/<[^>]+>/g,''))+'</li>').join('')+'</ul></details></div>'};
window.newsGo236=goto;
const dr0=esDraw;esDraw=function(){try{fixW()}catch(e){}const r=dr0.apply(this,arguments);try{{const q=page==='es'&&on();document.body.classList.toggle('mt236',q&&!!view.querySelector('.pm35'));document.body.classList.toggle('pt236',q&&esTab==='Partida')}}catch(e){}return r};
window.cs236={ren:ren236,vr,stay,go,put};
})();
