/* 1.5 — Sacasfoot: posição e tática passam a decidir jogo.
   1) POS150 (id ESPN → posições reais, com secundárias) substitui a posição sorteada.
   2) Fora de posição: vale o atributo da função que ele está fazendo (antes um zagueiro no ataque usava a marcação como finalização)
      e um desconto de rendimento conforme a adaptação.
   3) Postura, bloco, linha e meio-campo têm ganho E custo; o rival escolhe a postura pela diferença de força. */
(function(){
if(typeof positionList056!=='function')return;
const P=window.POS150||{};
/* ---------- posições ---------- */
const pl0=positionList056;
positionList056=function(p){if(!p)return ['MEI'];
 if(Array.isArray(p.positions056)&&p.positions056.length)return pl0(p);
 const r=p.espn14!=null&&!p.custom8?P[p.espn14]:null;
 if(r){const L=r.split('/').filter(x=>Object.hasOwn(GROUP40,x));if(L.length&&(p.role==='GOL')===(L[0]==='GOL'))return L}
 return pl0(p)};
playerPositions541=positionList056;
const p40=pos40;pos40=function(p){if(p&&p.espn14!=null&&P[p.espn14]&&!(p.positions056?.length)){const q=positionList056(p)[0];if(p.pos40!==q)p.pos40=q;return q}return p40(p)};
/* ---------- rendimento na função ---------- */
const FACT=f=>f>=1?1:f>=.6?.93:f>=.3?.84:.70;
function fitOf(p,slot){return fitNatural056(p,slot)}
function eff(p,slot){if(!p||!slot)return p?.skill||0;const gk=(slot==='GOL')!==positionList056(p).includes('GOL');return Math.round(p.skill*(gk?.42:FACT(fitOf(p,slot))))}
window.TAT150={eff,FACT,fit:fitOf};
/* escolha automática (sua e da IA) pelo rendimento real na vaga, e não só pela posição de origem */
tacticalScore056=function(s,p){return eff(p,s.s)*(.72+.0028*(p.energy??100))+fitOf(p,s.s)*4};
/* Atributos que contam em cada setor. Fora do setor de origem o atleta usa o que ele tem para aquela função. */
function base(p,g){const a=attrs22(p).a,k=p.attributes||[0,0];
 return g==='GOL'?[a.REF+k[0],a.POS+k[1]]:g==='DEF'?[(a.MAR+a.DES)/2+k[0],(a.PAS+a.VIS)/2+k[1]]:g==='ATA'?[a.FIN+k[0],(a.VEL+a.DRI)/2+k[1]]:[a.PAS+k[0],(a.VIS+a.DRI)/2+k[1]]}
const NM={GOL:['Reflexo','Posicionamento'],DEF:['Marcação','Saída'],MEI:['Passe','Criação'],ATA:['Finalização','Movimento']};
function slotIn(m,p){if(!m||!p)return null;const mine=fm.line.includes(p.id);return mine?(fm.pos30?.[p.id]?.s||null):(m.anchors066?.[p.id]?.s||null)}
const prof0=profile;profile=function(p){const v=prof0.apply(this,arguments),m=fm?.half;if(!m||!p||page!=='fm')return v;
 try{const s=slotIn(m,p);if(!s)return v;const g=GROUP40[s],f=fitOf(p,s),gk=(s==='GOL')!==positionList056(p).includes('GOL'),r=p.role||'MEI';
  if(f>=1&&g===r)return v;
  const x=m.c40?.d?.[p.id]||[0,0],F=gk?.42:FACT(f),b=g===r?null:base(p,g);
  return NM[g].map((n,i)=>{let y=b?b[i]+Math.max(0,x[i]):v[i][1];
   /* mudar de setor sendo natural (ex.: meia que também é ponta) não pode punir pelo papel cadastrado */
   if(b&&f>=1)y=Math.max(y,p.skill-3+(i?0:0));
   return [n,Math.max(20,Math.min(99,Math.round(y*F)))]})}catch(e){return v}};
/* o desconto antigo (até 9 pontos) sai: o novo já está no rendimento */
const ctx0=ctx40;ctx40=function(m){const f0=fit40;fit40=function(){const r=f0.apply(this,arguments);for(const k in r)r[k]=[r[k][0],1];return r};try{return ctx0(m)}finally{fit40=f0}};
/* ---------- postura do rival ---------- */
const top=t=>{const a=(t?.players||[]).filter(p=>!unavailable(p)).map(p=>p.skill).sort((x,y)=>y-x).slice(0,11);return a.length?a.reduce((s,x)=>s+x,0)/a.length:60};
function gap(m){return top(rival())-top(fm.teams[fm.club])+(m.side===1?1.2:-1.2)}
const ini0=initial;initial=function(){const m=ini0.apply(this,arguments);try{const g=gap(m),k=g<=-5?0:g>=4?2:1;m.gap150=g;m.mode=k;m.aiTactic7=k;
 m.events.push([0,(rival().coach||'O técnico rival')+(k===0?' arma um bloco baixo e aposta no contra-ataque.':k===2?' adianta as linhas e parte para cima.':' começa com o time equilibrado.')])}catch(e){}return m};
const min0=minute;minute=function(quick){const m=fm?.half;if(m&&m.gap150!=null&&m.min>0&&m.min%15===14&&m.min<89){const i=m.side,d=m.goals[1-i]-m.goals[i],g=m.gap150;
  /* ganhando, protege; perdendo, sobe; o time muito mais fraco só se abre no fim */
  m.want150=d>0?(g>=4&&d<2?1:0):d<0?(g<=-5&&m.min<60&&d>-2?0:2):(g<=-5?0:g>=4?2:1)}
 const r=min0.apply(this,arguments);if(m&&fm.half===m&&m.want150!=null&&m.min%15===0){m.aiTactic7=m.want150}return r};
/* ---------- duelo tático: cada escolha tem ganho e custo ---------- */
const MIDS=new Set(['VOL','MC','MEI','MD','ME']);
function plan(m,s){if(s===m.side){const p=fmPlan6(),t=fm.tactic19||'';return {line:['Defesa','Equilíbrio','Ataque'].indexOf(fm.style)-1,ca:t==='Contra-ataque',poss:t==='Toque de bola',press:p.press-1,width:p.width,pace:p.pace-1}}
 const k=(m.aiTactic7??m.mode??1)-1;return {line:k,ca:k<0,poss:false,press:k,width:1,pace:0}}
function shape(m,s){const L=s===m.side?starters().map(p=>fm.pos30?.[p.id]?.s):Object.values(m.anchors066||{}).map(a=>a.s);
 return {mid:L.filter(x=>MIDS.has(x)).length,cen:L.filter(x=>['VOL','MC','MEI'].includes(x)).length,wide:L.filter(x=>['LD','LE','MD','ME','PD','PE'].includes(x)).length,zag:L.filter(x=>x==='ZAG').length,ata:L.filter(x=>['CA','PD','PE'].includes(x)).length}}
function duel(m,s){if(m.d150?.t===m.min&&m.d150[s])return m.d150[s];const a=plan(m,s),d=plan(m,1-s),A=shape(m,s),D=shape(m,1-s);let shot=0,xg=0,pass=0;
 /* quem ataca */
 if(a.line>0){shot+=.045;xg+=.006}else if(a.line<0){shot-=.09;xg-=.002}
 /* quem defende: bloco baixo tira espaço, linha alta oferece as costas */
 if(d.line<0){shot-=.15;xg-=.045}else if(d.line>0){shot+=.08;xg+=.026}
 /* contra-ataque precisa de espaço para correr */
 if(a.ca){if(d.line>0){xg+=.060;shot+=.17}else if(d.line<0){xg-=.014;shot-=.03}else xg+=.012}
 /* posse abre bloco baixo, mas sofre com pressão alta */
 if(a.poss){pass+=.02;shot-=.02;if(d.line<0)xg+=.017;if(d.press>0)pass-=.045}
 /* pressão alta: quando é vencida, sobra campo */
 if(d.press>0)xg+=.012;else if(d.press<0)xg-=.006;
 /* corredor: abrir o jogo contra defesa fechada; por dentro contra meio vazio */
 if(a.width===2)xg+=d.line<0?.010:0;if(a.width===2&&A.wide<4)xg-=.014;
 if(a.width===0)xg+=(A.cen-D.cen)*.006;
 /* superioridade no meio e linha de zagueiros */
 pass+=clamp((A.mid-D.mid)*.010,-.03,.03);xg+=(D.zag<=2?.004:-.007*(D.zag-2))+clamp((A.ata-2)*.004,-.004,.008);
 const r={shot,xg,pass};if(m.d150?.t!==m.min)m.d150={t:m.min};m.d150[s]=r;return r}
Object.assign(TAT150,{duel,plan,shape,shot:(m,s)=>{try{return duel(m,s).shot}catch(e){return 0}},xg:(m,s)=>{try{return duel(m,s).xg}catch(e){return 0}},pass:(m,s)=>{try{return duel(m,s).pass}catch(e){return 0}}});
/* posições secundárias visíveis no elenco; dinheiro sem quebrar em três linhas */
const pb0=pb40;pb40=function(p){const h=pb0.apply(this,arguments),L=positionList056(p).slice(1,4);return L.length?h+'<small class="ps150">'+L.join(' ')+'</small>':h};
const fd0=fmDraw;fmDraw=function(){const r=fd0.apply(this,arguments);try{if(page==='fm'&&fm&&!fm.half)view.querySelectorAll('td').forEach(t=>{if(!t.firstElementChild&&/^R\$\s[\d.,]+\s(mi|mil)$/.test(t.textContent.trim()))t.style.whiteSpace='nowrap'})}catch(e){}return r};
/* ---------- tela: vale a pena improvisar? ---------- */
const ad0=ad40;ad40=function(xi,f,ai){const r=ad0.apply(this,arguments);try{if(!r.F)return r;const S=xi.map(p=>[p,r.F[p.id]?.[0]]).filter(x=>x[1]);
 const loss=g=>{const L=S.filter(x=>g.includes(GROUP40[x[1]]));if(!L.length)return 0;return L.reduce((a,[p,s])=>a+(p.skill-eff(p,s)),0)/L.length};
 r.atk=Math.round(clamp(r.atk-loss(['ATA','MEI'])*.8,0,99));r.def=Math.round(clamp(r.def-loss(['GOL','DEF'])*.8,0,99))}catch(e){}return r};
function advice(){const F=fit40(starters(),fm.formation,false),pool=own().filter(p=>!fm.line.includes(p.id)&&!unavailable(p)),out=[];let sum=0,raw=0;
 for(const p of starters()){const s=F[p.id]?.[0];if(!s)continue;const e=eff(p,s);sum+=e;raw+=p.skill;if(e>=p.skill)continue;
  const alt=pool.map(q=>[q,eff(q,s)]).sort((a,b)=>b[1]-a[1])[0];out.push({p,s,e,alt:alt&&alt[1]>e?alt:null,keep:alt||null})}
 return {out:out.sort((a,b)=>(b.p.skill-b.e)-(a.p.skill-a.e)),sum:Math.round(sum/11),raw:Math.round(raw/11)}}
window.TAT150.advice=advice;
function read(){let o=null;try{o=rival()}catch(e){}if(!o)return '';const g=top(o)-top(fm.teams[fm.club]),f=window.AIF096?AIF096(o):'';
 const t=g>=4?'Eles são mais fortes e devem vir para cima. Postura defensiva com contra-ataque explora o espaço às costas; sair para o jogo aberto cria mais chances, mas costuma custar caro.':g<=-5?'Eles devem se fechar. Toque de bola e jogo pelas laterais abrem bloco baixo; contra-ataque perde força porque não haverá espaço.':'Forças parecidas. Ganhar o meio-campo e ter todos em posição natural tende a decidir.';
 return '<p class="rd150"><b>Leitura · '+esc(o.name)+(f?' no '+f:'')+'</b> '+t+'</p>'}
const pan0=adPanel40;adPanel40=function(){let h=pan0.apply(this,arguments);try{const a=advice();
 const li=a.out.slice(0,5).map(x=>'<li><b>'+esc(shortName(x.p))+'</b> <i>'+x.s+'</i> <span class="dn150">'+x.p.skill+' → '+x.e+'</span>'+(x.alt?'<em>'+esc(shortName(x.alt[0]))+' ('+x.alt[1]+') renderia mais aqui</em>':'<em class="ok">melhor opção do elenco para a vaga</em>')+'</li>').join('');
 h=h.replace(/<ul class="wr40">[\s\S]*?<\/ul>/,'').replace(/<p class="ok40">[\s\S]*?<\/p>/,'');
 h=h.replace(/<\/section>$/,'<div class="fo150"><span>Força em campo <b>'+a.sum+'</b></span>'+(a.raw>a.sum?'<span class="dn150">−'+(a.raw-a.sum)+' por improvisos</span>':'<span class="up150">todos em posição natural</span>')+'</div>'+(li?'<ul class="im150">'+li+'</ul>':'')+read()+'</section>')}catch(e){console.warn('adPanel150',e)}return h};
})();
