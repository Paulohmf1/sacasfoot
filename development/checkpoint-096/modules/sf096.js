/* 0.96 — Sacasfoot: rivais escolhem a formação conforme o próprio elenco e a força do adversário; clubes da IA negociam entre si nas janelas. */
(function(){
const CAND=['4-4-2','4-3-3','4-2-3-1','4-5-1','5-3-2','3-5-2'];
const BIAS={'4-4-2':0,'4-3-3':.8,'4-2-3-1':.4,'4-5-1':-.6,'5-3-2':-.7,'3-5-2':.3};
const top11=t=>{const a=(t.players||[]).filter(p=>!(typeof unavailable==='function'&&unavailable(p))).map(p=>p.skill||50).sort((x,y)=>y-x).slice(0,11);return a.length?a.reduce((s,x)=>s+x,0)/a.length:60};
function coachSeed(t){return Array.from(String(t.coach||t.name)).reduce((s,c)=>s+c.charCodeAt(0),0)}
function choose(t){const me=fm.teams[fm.club],diff=top11(t)-top11(me),pool=t.players.filter(p=>!(typeof unavailable==='function'&&unavailable(p)));
 try{team40(t.players)}catch(e){}
 let best='4-4-2',bs=-1e9;
 for(const f of CAND){const S=formationSlots056(f),pl=assign056(S,pool,tacticalScore056);let sc=0;S.forEach((x,i)=>{if(pl[i])sc+=tacticalScore056(x,pl[i])});sc=sc/11/10+BIAS[f]*.22*Math.max(-4,Math.min(4,Math.abs(diff)<2?0:diff))+((coachSeed(t)+CAND.indexOf(f)*7)%5)*.12;if(sc>bs){bs=sc;best=f}}
 return best}
window.AIF096=function(t){try{if(!fm||fm.challenge)return '4-4-2';let r=null;try{r=rival()}catch(e){}t=t||r;if(!t||!r||t.id!==r.id)return '4-4-2';const key=fm.season+':'+fm.round+':'+t.id;if(fm.aif096?.key!==key)fm.aif096={key,f:choose(t)};return fm.aif096.f}catch(e){return '4-4-2'}};
const ini96=initial;initial=function(){const m=ini96.apply(this,arguments);try{const f=AIF096();m.aiForm096=f;m.events=m.events||[];m.events.push([0,(rival().coach||'O técnico rival')+' arma o time no '+f+'.'])}catch(e){}return m};

/* ---------- mercado entre clubes da IA ---------- */
const MINC={GOL:2,DEF:6,MEI:6,ATA:4},XI={GOL:1,DEF:4,MEI:4,ATA:2};
const grp=p=>{try{return grp40(p)}catch(e){return p.role}};
function kth(t,g,k){const a=t.players.filter(p=>grp(p)===g).map(p=>p.skill).sort((x,y)=>y-x);return a[k-1]??40}
function locked(){const w=world13(),ids=new Set();(w.loans||[]).forEach(l=>ids.add(l.id));(fm.offers27||[]).forEach(o=>{if(o&&o.id!=null)ids.add(o.id);if(o?.p?.id!=null)ids.add(o.p.id)});return ids}
function strength(t){return top11(t)}
const FN=['Lucas','Gabriel','Matheus','Pedro','Rafael','Thiago','Felipe','Bruno','Diego','Vitor','Caio','Igor','Renan','Alan','Davi','Luan','Yuri','Otávio'],LN=['Silva','Souza','Oliveira','Lima','Pereira','Costa','Rocha','Almeida','Ribeiro','Carvalho','Gomes','Martins','Araújo','Barbosa','Moreira','Teixeira','Freitas','Cardoso'];
const ROLEG={GOL:'GOL',DEF:'DEF',MEI:'MEI',ATA:'ATA'};
function fillAI(){const me=fm.teams[fm.club];let added=0;for(const t of allTeams26()){if(!t||t===me||!t.players)continue;const c={GOL:0,DEF:0,MEI:0,ATA:0};t.players.forEach(x=>{const g=grp(x);if(c[g]!=null)c[g]++});
  const avg=t.players.length?t.players.reduce((a,x)=>a+(x.skill||60),0)/t.players.length:62;let k=0;
  while(k++<20&&(t.players.length<18||c.GOL<2||c.DEF<6||c.MEI<6||c.ATA<3)){const role=c.GOL<2?'GOL':c.DEF<6?'DEF':c.MEI<6?'MEI':c.ATA<3?'ATA':['DEF','MEI','ATA'][Math.floor(Math.random()*3)];
   const sk=Math.round(avg-5+Math.random()*4),age=19+Math.floor(Math.random()*13),id=(fm.fa096=(fm.fa096||0)+1)+975000000;
   const p={id,name:FN[Math.floor(Math.random()*FN.length)]+' '+LN[Math.floor(Math.random()*LN.length)],role,skill:sk,potential:Math.min(90,sk+Math.max(0,24-age)*2),age13:age,wage:Math.max(1,Math.round((sk-51)/6)),goals:0,energy:100,free096:true};
   try{if(typeof wage32==='function')p.wage=wage32(p)}catch(e){}t.players.push(p);c[role]++;added++}}
 return added}
function mkt(){if(!fm||fm.challenge||fm.half)return;try{fillAI()}catch(e){}if(typeof windowOpen==='function'&&!windowOpen())return;
 const key=fm.season+':'+fm.round;if(fm.aimkt096k===key)return;fm.aimkt096k=key;
 const me=fm.teams[fm.club],teams=allTeams26().filter(t=>t&&t!==me&&t.players?.length>=18),lock=locked(),log=fm.aimkt096=fm.aimkt096||[];
 const buyers=fm.teams.filter(t=>t!==me&&t.players?.length>=18);let deals=0,tries=0;const want=1+Math.floor(Math.random()*3);
 while(deals<want&&tries++<40){const B=buyers[Math.floor(Math.random()*buyers.length)];if(!B)break;
  const avg=strength(B),gaps=Object.keys(XI).map(g=>[g,avg-kth(B,g,XI[g])]).sort((a,b)=>b[1]-a[1]),[g,gap]=gaps[0];if(gap<1.5)continue;
  const floor=kth(B,g,XI[g]),sB=strength(B);
  const cands=[];for(const S of teams){if(S===B)continue;const sS=strength(S);if(sS>sB+1.5)continue;const n=S.players.filter(p=>grp(p)===g).length;if(n<=MINC[g]||S.players.length<=20)continue;
   for(const p of S.players)if(grp(p)===g&&!lock.has(p.id)&&p.skill>=floor+3&&p.skill<=sB+6&&!(p.until>fm.round))cands.push({S,p})}
  if(!cands.length)continue;cands.sort((a,b)=>b.p.skill-a.p.skill);const {S,p}=cands[Math.floor(Math.random()*Math.min(4,cands.length))];
  S.players=S.players.filter(x=>x!==p);p.energy=100;B.players.push(p);
  let back=null;if(B.players.length>30){const worst=B.players.filter(x=>grp(x)===g&&x!==p&&!lock.has(x.id)).sort((a,b)=>a.skill-b.skill)[0];if(worst){B.players=B.players.filter(x=>x!==worst);S.players.push(worst);back=worst}}
  const fee=typeof value32==='function'?value32(p):0,txt=p.name+' deixa o '+S.name+' e assina com o '+B.name+(fee&&typeof money27==='function'?' por cerca de '+money27(fee):'')+(back?'; '+back.name+' faz o caminho inverso':'')+'.';
  try{worldNews13('Mercado: '+txt,'mercado')}catch(e){}
  log.unshift({s:fm.season,r:fm.round,n:p.name,pos:(()=>{try{return pos40(p)}catch(e){return p.role}})(),sk:p.skill,from:S.name,to:B.name,fee,back:back?.name||null});deals++}
 fm.aimkt096=log.slice(0,60)}
const st96=settle;settle=function(){const r=st96.apply(this,arguments);try{mkt()}catch(e){console.warn('aimkt096',e)}return r};
window.aiMarket096=mkt;

/* painel no Mercado */
function panel(){const L=(fm.aimkt096||[]).slice(0,12);return '<section class="panel mk096"><div class="mkh096"><h3>Movimentações entre clubes</h3><small>'+(typeof windowOpen==='function'&&windowOpen()?'Janela aberta · os clubes da IA também negociam':'Janela fechada · próximas negociações na reabertura')+'</small></div>'+
 (L.length?'<div class="mkl096">'+L.map(x=>'<div class="mki096"><span class="mkp096">'+esc(x.pos)+'</span><div><b>'+esc(x.n)+'</b><small>'+esc(x.from)+' → '+esc(x.to)+(x.back?' · '+esc(x.back)+' no sentido contrário':'')+'</small></div><em>'+(x.fee&&typeof money27==='function'?money27(x.fee):'')+'</em><i>T'+x.s+' · R'+(x.r)+'</i></div>').join('')+'</div>':'<p class="hint">Nenhuma negociação entre clubes da IA ainda.</p>')+'</section>'}
function addPanel(){try{if(typeof page!=='undefined'&&page==='fm'&&fm&&!fm.half&&typeof ft!=='undefined'&&ft==='Mercado'&&view&&!view.querySelector('.mk096'))view.insertAdjacentHTML('beforeend',panel())}catch(e){}}
const rd96=render;render=function(){const r=rd96.apply(this,arguments);addPanel();return r};const fd96=fmDraw;fmDraw=function(){const r=fd96.apply(this,arguments);addPanel();return r};
})();
/* 0.96 — quadro tático: posições por linha, centralizadas e simétricas (antes as duplas iam para as pontas e o volante descia sozinho no 4-4-2). */
(function(){
const SIDE=new Set(['LE','LD','ME','MD','PE','PD']);
formationSlots056=function(f){let base='4-4-2',v='Equilibrada';try{[base,v]=splitForm063(f)}catch(e){}let rows=null;try{rows=SHAPE056[formKey063(base,v)]}catch(e){}rows=rows||SHAPE056[f]||SHAPE056['4-4-2'];
 const R=rows.length,M=R-3,sh=v==='Ofensiva'?-4:v==='Defensiva'?4:0,out=[];
 rows.forEach((row,i)=>{let y=i===0?92:i===1?75:i===R-1?15:M===1?47:56-(i-2)*(24/(M-1));if(i>0)y+=i===1?sh/2:sh;const n=row.length;
  const W=n===1?0:n===2?28:n===3?(SIDE.has(row[0])&&SIDE.has(row[2])?72:row.every(s=>s==='ZAG')?50:46):n===4?72:76;
  const five=n===5&&i>1&&row.includes('VOL');let ci=0;
  row.forEach((s,j)=>{let x=n===1?50:50-W/2+j*W/(n-1);let yy=y;
   if(five&&!SIDE.has(s)){if(s==='VOL'&&!row.slice(0,j).includes('VOL')){x=50;yy+=8}else{x=ci++?67:33;yy-=3}}
   else if(i>1&&n%2===1&&n>1){if(s==='VOL')yy+=7;else if(s==='MEI'&&n===5)yy-=7}
   if(i===1&&(s==='LE'||s==='LD'))yy-=n===5?5:2;
   out.push({s,x:Math.round(x),y:Math.round(Math.max(8,Math.min(92,yy)))})})});
 return out};
/* saves antigos guardam as posições do desenho anterior: recalcula uma vez (sem mexer em prancheta personalizada) */
const fd=fmDraw;fmDraw=function(){try{if(fm&&page==='fm'&&!fm.half&&!fm.lay096){fm.lay096=1;if(!fm.custom063&&typeof layout30==='function')layout30()}}catch(e){}return fd.apply(this,arguments)};
})();
