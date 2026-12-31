/* spons243 — patrocínios dos dois jogos: espaços, propostas, metas, relação, renovação e ações. As marcas são inventadas. */
(()=>{
const R=Math.round,E=s=>esc(String(s??'')),lim=(v,a,b)=>Math.max(a,Math.min(b,v));
const rng=s=>{let a=2166136261;for(const c of String(s)){a^=c.charCodeAt(0);a=Math.imul(a,16777619)}return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
const SIM={banco:'M4 10l8-5 8 5H4m2 2v6m4-6v6m4-6v6m4-6v6M4 20h16',tel:'M12 18v-5m-4-1a5 5 0 018 0M5 9a9 9 0 0114 0',com:'M5 19C5 9 11 5 20 5c0 9-4 15-13 14m-2 1c2-5 5-8 9-10',ene:'M13 3L6 13h5l-1 8 8-11h-6z',car:'M12 4a8 8 0 100 16 8 8 0 000-16m0 5a3 3 0 100 6 3 3 0 000-6m0-5v5m-7 7l4-2m10 2l-4-2',via:'M3 14l18-9-6 16-3-7z',log:'M4 8l8-4 8 4v8l-8 4-8-4zm0 0l8 4 8-4m-8 4v8',seg:'M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z',jogo:'M7 8h10a4 4 0 014 5l-1 4-4-2H8l-4 2-1-4a4 4 0 014-5m1 3v3m-1.5-1.500h3m6-1h.1m2 2h.1',far:'M9 4h6v5h5v6h-5v5H9v-5H4V9h5z',obra:'M4 20V9l8-5 8 5v11m-11 0v-6h6v6',beb:'M7 4h10l-1 16H8zm0 5h10',per:'M4 13a8 8 0 0116 0v5h-4v-6h4M4 13v5h4v-6H4',cad:'M8 4h8v9H8zm-2 9h12m-6 0v4m-4 3l4-3 4 3',ecra:'M3 5h18v11H3zm6 15h6m-3-4v4'};
const FM=[['Aurora Banco','banco','#1d4ed8','#fde047'],['Banco Jatobá','banco','#7c2d12','#ffedd5'],['Nuvem Telecom','tel','#0ea5e9','#fff'],['Cerrado Alimentos','com','#15803d','#fef08a'],['Brasa Grill','com','#b91c1c','#fde68a'],['Atlântica Energia','ene','#f97316','#fff'],['Ipê Motors','car','#be185d','#fff'],['Maré Viagens','via','#0891b2','#ecfeff'],['Rota Log','log','#334155','#facc15'],['Vento Sul Seguros','seg','#4338ca','#e0e7ff'],['Farol Seguros','seg','#0f172a','#fbbf24'],['Pixelar Games','jogo','#7c3aed','#fff'],['Boa Hora Farmácias','far','#dc2626','#fff'],['Rocha Viva Cimentos','obra','#57534e','#fafaf9'],['Tintas Arara','obra','#0d9488','#fef9c3'],['Guaraná Serrano','beb','#166534','#fecaca']];
const CS=[['Aurora Banco','banco','#1d4ed8','#fde047'],['Nuvem Telecom','tel','#0ea5e9','#fff'],['Volt Energético','beb','#a3e635','#111'],['Gelo Azul Isotônico','beb','#0284c7','#fff'],['Falcão Periféricos','per','#111827','#fb923c'],['Orbe Áudio','per','#6d28d9','#fff'],['Trono Cadeiras','cad','#b91c1c','#fff'],['Prisma Monitores','ecra','#0f766e','#ccfbf1'],['Quartzo PCs','ecra','#334155','#67e8f9'],['Pixelar Games','jogo','#7c3aed','#fff'],['Rota Log','log','#334155','#facc15'],['Brasa Grill','com','#b91c1c','#fde68a'],['Atlântica Energia','ene','#f97316','#fff'],['Vento Sul Seguros','seg','#4338ca','#e0e7ff']];
const marca=(b,s=40)=>'<svg class="mk243" viewBox="0 0 24 24" width="'+s+'" height="'+s+'" aria-hidden="true"><rect width="24" height="24" rx="6" fill="'+b.c+'"/><g transform="translate(3.6 3.6) scale(.7)" fill="none" stroke="'+b.t+'" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="'+(SIM[b.cat]||SIM.seg)+'"/></g></svg>';

/* ---------- Sacasfoot ---------- */
const F={
 lista:FM,un:'por rodada',vit:'por vitória',din:v=>money27(v),arr:v=>Math.max(.1,R(v*10)/10),
 slots:[['master','Camisa, peito',.85,'A marca principal do clube'],['costas','Camisa, costas',.18,'Embaixo do número'],['manga','Camisa, manga',.12,'Nas duas mangas'],['estadio','Nome do estádio',.16,'Placa na fachada e no placar']],
 S(){const s=st25();return s.sp243??={c:{},of:{},n:{}}},
 get(k){const s=st25();return k==='master'?(s.spons&&s.spons.s>=fm.season?s.spons:null):this.S().c[k]||null},
 set(k,c){const s=st25();if(k==='master'){s.spons=c;s.paid=0}else if(c)this.S().c[k]=c;else delete this.S().c[k]},
 base(){return eco32().tv*10/38*.35*(board20()<35?.8:1)},
 prest(){const p=fmTable().findIndex(t=>t.id===fm.club)+1;return lim(board20()/100*.7+(fm.round>3?(21-p)/20:.5)*.3,0,1)},
 sem:k=>[fm.teams[fm.club].name,fm.season,k].join('|'),
 fim:d=>({s:fm.season+d-1}),prazo:c=>c.s===fm.season?'até o fim desta temporada':'até o fim da temporada '+c.s,durs:[1,2],durTx:d=>d+(d>1?' temporadas':' temporada'),
 metas(k,dif,r){const g=boardGoal(),t=fm.teams[fm.club];
  if(k==='estadio'){const cap=st25().cap;return {k:'pub',n:R(cap*(dif?.62:.45)/500)*500}}
  if(k==='costas')return {k:'gol',n:R((dif?56:44)*lim(1.25-g/40,.8,1.2))};
  if(k==='manga')return {k:'vit',n:lim(R((dif?20:15)-g*.45),7,24)};
  return {k:'pos',n:lim(dif?g-2:g+2,1,16)}},
 metaTx:g=>({pos:g.n===1?'Ser campeão da liga':'Terminar entre os '+g.n+' primeiros',gol:'Marcar '+g.n+' gols na liga',vit:'Vencer '+g.n+' jogos na liga',pub:'Média de '+g.n.toLocaleString('pt-BR')+' torcedores em casa'})[g.k],
 le(g){const t=fm.teams[fm.club];if(g.k==='pos'){const p=fmTable().findIndex(x=>x.id===fm.club)+1;return [p<=g.n&&fm.round>0,fm.round?'hoje em '+p+'º':'liga ainda não começou',fm.round?lim((21-p)/(21-g.n),0,1):0]}
  if(g.k==='pub'){const h=st25().hist.filter(x=>x.s===fm.season),a=h.length?R(h.reduce((s,x)=>s+x.att,0)/h.length):0;return [a>=g.n,h.length?'média de '+a.toLocaleString('pt-BR'):'nenhum jogo em casa ainda',a/g.n]}
  const v=g.k==='gol'?t.gf:t.w;return [v>=g.n,v+' de '+g.n,v/g.n]},
 paga:(tx,v)=>ledger(tx,v),carta:(t,x)=>letter25('ok',t,x),cansa(n,v){own().filter(p=>fm.line.includes(p.id)).sort((a,b)=>b.skill-a.skill).slice(0,n).forEach(p=>p.energy=lim(p.energy-v,1,100))},
 agora:()=>fm.round,fecha:()=>fm.round>=38||!!fm.cup19,grava(){fmSave();fmDraw()},
 cena(){const t=fm.teams[fm.club],[c,tc]=colors25(t);return figura(this,c,tc)}
};
/* ---------- CS Manager ---------- */
const N=()=>org33().rev,C={
 lista:CS,un:'por semana',vit:'por série vencida',din:v=>usd33(v),arr:v=>Math.max(1,R(v)),
 slots:[['master','Camisa, peito',.62,'A marca principal da equipe'],['perif','Equipamento',.24,'Mouse, teclado e fone',['per','ecra','jogo']],['setup','Cadeiras e telas',.18,'Sala de treino e palco',['cad','ecra','log','seg','ene']],['live','Transmissões',.14,'Lives dos jogadores']],
 S(){return es.sp243??={c:{},of:{},n:{}}},
 get(k){return this.S().c[k]||null},set(k,c){if(c)this.S().c[k]=c;else delete this.S().c[k];soma()},
 base(){return Math.max(6,16*spk33())},
 prest(){return lim(1-(t238.rankOf(es.team)-1)/60,0,1)},
 sem:k=>[esPlayers()[0]?.name||es.team,es.season,k].join('|'),
 fim:d=>({left:d,tot:d}),prazo:c=>c.left===1?'última semana':'faltam '+c.left+' semanas',durs:[10,18],durTx:d=>d+' semanas',
 metas(k,dif,r){const p=t238.rankOf(es.team);if(k==='perif'||k==='live')return {k:'vit',n:R(r*(dif?.65:.5))};if(k==='setup')return {k:'camp',n:p<=30?(dif?4:8):(dif?2:4)};
  const alvo=dif?p*.8:p*1.05;return {k:'rank',n:Math.max(1,p<=8?R(alvo):Math.ceil(alvo/5)*5)}},
 metaTx:g=>({rank:g.n===1?'Liderar o ranking no fim do contrato':'Estar no top '+g.n+' do ranking no fim do contrato',vit:'Vencer '+g.n+' séries durante o contrato',camp:'Ficar entre os '+g.n+' primeiros de um torneio'})[g.k],
 le(g,c){if(g.k==='rank'){const p=t238.rankOf(es.team);return [p<=g.n,'hoje em '+p+'º',lim(g.n/p,0,1)]}if(g.k==='camp')return [!!c?.best&&c.best<=g.n,c?.best?'melhor campanha: '+c.best+'º':'nenhum torneio ainda',c?.best?lim(g.n/c.best,0,1):0];return [(c?.w||0)>=g.n,(c?.w||0)+' de '+g.n,(c?.w||0)/g.n]},
 paga:(tx,v)=>esCost(v,tx),carta:(t,x)=>esNews(t+'. '+x),cansa(n,v){[...esPlayers()].sort((a,b)=>b.skill-a.skill).slice(0,n).forEach(p=>p.energy=lim(p.energy-v,25,100))},
 agora:()=>es.season*100+es.week,fecha:()=>!!es.match,grava(){esSave();esDraw()},
 cena(){return figura(this,'#1b1d22','#ffc400',true)}
};
const A=()=>page==='es'&&es?.mode==='cs'?C:F;
/* O CS inteiro lê sponsors[es.sponsor]: o índice 0 vira a soma dos contratos e o bônus antigo por campanha sai de cena. */
function soma(){const L=C.slots.map(x=>C.get(x[0])).filter(Boolean),z=sponsors[0];z.name=C.get('master')?.brand||L[0]?.brand||'Patrocinadores';z.base=L.reduce((s,c)=>s+c.per,0);z.bonus=0;z.goal=99;es.sponsor=L.length?0:-1}

/* ---------- propostas ---------- */
const ativos=(a,fora)=>a.slots.filter(x=>x[0]!==fora).map(x=>a.get(x[0])).filter(Boolean);
function propostas(a,k){const S=a.S(),n=S.n[k]||0,id=a.sem(k)+'|'+n;if(S.of[k]?.id===id)return S.of[k].l;
 const r=rng(id),sl=a.slots.find(x=>x[0]===k),usa=ativos(a,k),cat=new Set(usa.map(c=>c.cat)),L=a.lista.filter(b=>!cat.has(b[1])&&(!sl[4]||sl[4].includes(b[1]))),b0=a.base()*sl[2],esc3=[];
 while(esc3.length<3&&L.length)esc3.push(L.splice(Math.floor(r()*L.length),1)[0]);
 const T=[['Garantido',1.15,0,null,0,0],['Equilibrado',.85,.8,0,4,1],['Por resultado',.55,1.6,1,13,0]];
 const l=esc3.map((b,i)=>{const t=T[i],j=.95+r()*.1;return {brand:b[0],cat:b[1],c:b[2],t:b[3],kind:t[0],per:a.arr(b0*t[1]*j),win:t[2]?a.arr(b0*t[2]*j):0,g:t[3]===null?null:a.metas(k,t[3],a.durs[t[5]]),gb:t[4]?a.arr(b0*t[4]*j):0,dur:a.durs[t[5]],pac:2}});
 const v=S.ren?.[k];if(v&&l[1]){const o=a.lista.find(b=>b[0]===v.brand);if(o&&!cat.has(o[1])){l.forEach((x,i)=>{if(x.brand===o[0]&&i!==1){x.brand=l[1].brand;x.cat=l[1].cat;x.c=l[1].c;x.t=l[1].t}});const m=1+lim((v.rel-50)/250,0,.2);Object.assign(l[1],{brand:o[0],cat:o[1],c:o[2],t:o[3],kind:'Renovação',per:a.arr(l[1].per*m),win:a.arr(l[1].win*m),ren:1})}}
 S.of[k]={id,l};return l}
function assina(a,k,o){const S=a.S();a.set(k,{...o,...a.fim(o.dur),rel:o.ren?70:60,rec:0});if(S.ren)delete S.ren[k];delete S.of[k];S.n[k]=(S.n[k]||0)+1}
const ui=window.ui243={k:null,msg:''};
window.sp243={
 abrir(k){ui.k=ui.k===k?null:k;ui.msg='';A().grava()},
 assinar(k,i){const a=A(),o=propostas(a,k)[i];if(!o||a.get(k)||a.fecha())return;assina(a,k,o);a.carta('Patrocínio assinado: '+o.brand,o.brand+' paga '+a.din(o.per)+' '+a.un+' por '+a.durTx(o.dur)+'.');ui.k=null;ui.msg='';a.grava()},
 pedir(k,i){const a=A(),l=propostas(a,k),o=l[i];if(!o||o.pac<=0||o.fora||a.fecha())return;const ok=Math.random()<.3+a.prest()*.45-(2-o.pac)*.2;o.pac--;
  if(ok){for(const x of ['per','win','gb'])if(o[x])o[x]=Math.max(a.arr(o[x]*1.1),o[x]+(a===C?1:.1));if(o.per%1)o.per=a.arr(o.per);ui.msg=o.brand+' aceitou pagar mais.'}
  else if(o.pac<=0){o.fora=1;ui.msg=o.brand+' desistiu da negociação.'}else ui.msg=o.brand+' não quis subir o valor. Se você insistir, ela pode desistir.';a.grava()},
 multa(k){const a=A(),c=a.get(k);return c?a.arr(c.per*5):0},
 romper(k){const a=A(),c=a.get(k),m=sp243.multa(k);if(!c||a.fecha()||!confirm('Romper com '+c.brand+'? A multa é de '+a.din(m)+'.'))return;a.set(k,null);a.paga('Multa de rescisão: '+c.brand,-m);a.grava()},
 acao(sim){const a=A(),S=a.S(),x=S.ac,c=x&&a.get(x.k);S.ac=null;if(!c)return a.grava();if(sim){const v=a.arr(c.per*1.5);a.paga('Ação com '+c.brand,v);c.rec+=v;c.rel=lim(c.rel+10,0,100);a.cansa(x.t?3:2,x.t?5:9)}else c.rel=lim(c.rel-7,0,100);a.grava()},
 passo,html,marca,soma,F,C,propostas,assina,fimTemporada,get:k=>A().get(k)
};
/* ---------- a cada rodada ou semana ---------- */
function rel(a,c,won){c.rel=lim((c.rel??60)+(won?2:won===false?-1.2:0),0,100)}
function sai(a,k,c){a.set(k,null);a.carta(c.brand+' encerrou o contrato','A relação ficou ruim demais. O espaço "'+a.slots.find(x=>x[0]===k)[1]+'" está livre para outra marca.')}
function convite(a,agora){const S=a.S();if(S.ac&&agora-S.ac.r>3){const c=a.get(S.ac.k);if(c)c.rel=lim(c.rel-4,0,100);S.ac=null}
 if(S.ac||agora<(S.pr||0))return;const L=a.slots.filter(x=>a.get(x[0]));S.pr=agora+6;if(!L.length)return;const k=L[Math.floor(Math.random()*L.length)][0];S.ac={k,r:agora,t:Math.random()<.5?0:1};a.carta(a.get(k).brand+' quer fazer uma ação com o time','Responda em Patrocínios. A marca paga à parte e a relação melhora.')}
function passo(won){const a=F,S=a.S(),r=fm.round;let extra=0;const nm=[];
 for(const [k] of a.slots){const c=a.get(k);if(!c)continue;if(c.rel===undefined)Object.assign(c,{rel:60,rec:0});const v=c.per+(won?c.win||0:0);c.rec=R((c.rec+v)*10)/10;if(k!=='master'){extra+=v;nm.push(c.brand)}rel(a,c,won);if(c.rel<12)sai(a,k,c)}
 if(extra)a.paga('Patrocínios · '+nm.join(', '),R(extra*10)/10);convite(a,r);
 if(S.t0?.s!==fm.season)S.t0={s:fm.season,r};
 if(r>=2&&r<36&&r-S.t0.r>=1){const novos=[];for(const [k] of a.slots)if(!a.get(k)){const l=propostas(a,k).filter(x=>!x.fora),o=l.find(x=>x.kind!=='Por resultado'&&x.kind!=='Garantido')||l[0];if(o){assina(a,k,o);novos.push(o.brand)}}
  if(novos.length)a.carta('A diretoria fechou os patrocínios em aberto',novos.join(', ')+'. Para escolher você mesmo, assine antes da 2ª rodada em Clube › Patrocínios.')}}
/* fim da temporada: paga metas, registra renovação e libera os espaços vencidos */
function fimTemporada(){const a=F,s=st25(),S=a.S(),ano=fm.season,L=a.slots.map(([k])=>[k,a.get(k)]).filter(x=>x[1]).map(([k,c])=>[k,c,!!c.g&&a.le(c.g,c)[0]]);
 return ()=>{if(fm.season===ano||st25()!==s)return;S.ren={};for(const [k,c,ok] of L){if(c.g){if(ok)a.paga('Meta cumprida · '+c.brand,c.gb);c.rel=lim((c.rel??60)+(ok?15:-12),0,100)}
  if(c.s<=ano){if((c.rel??60)>=50)S.ren[k]={brand:c.brand,rel:c.rel??60};if(k!=='master')a.set(k,null)}}S.of={};S.ac=null;S.pr=4}}

try{const f0=finances;finances=function(m){const r=f0.apply(this,arguments);try{if(!fm.challenge){const u=m.side,d=m.goals[u]-m.goals[1-u];passo(d>0?true:d<0?false:null)}}catch(e){console.warn('sp243',e)}return r};
 const s0=fmSeason;fmSeason=function(){let fecha=null;try{if(fm?.round===38&&fm.c25&&!fm.challenge)fecha=fimTemporada()}catch(e){console.warn('sp243 fim',e)}const r=s0.apply(this,arguments);try{fecha?.()}catch(e){console.warn('sp243 fim',e)}return r};
 sponsorOffers25=()=>propostas(F,'master');signSponsor25=i=>sp243.assinar('master',i)}catch(e){console.warn('sp243 foot',e)}
/* CS: cada série jogada é uma semana de contrato */
let ganhou=false;try{const e0=esCost;esCost=function(v,d){const r=e0.apply(this,arguments);try{if(es?.mode==='cs'&&es.sp243){if(d==='Receita da partida'){ganhou=v>=14;if(es.sponsor<0)sp243.semana(ganhou)}else if(d==='Apoio semanal')sp243.semana(ganhou);else if(d==='Ação de patrocínio')C.slots.forEach(x=>{const c=C.get(x[0]);if(c)c.rel=lim(c.rel+4,0,100)})}}catch(e){console.warn('sp243 semana',e)}return r};
 const fi=finish28;finish28=function(){const h0=circ28().history?.[0],r=fi.apply(this,arguments);try{const h=circ28().history?.[0];if(h&&h!==h0&&es.sp243)for(const [k] of C.slots){const c=C.get(k);if(c)c.best=Math.min(c.best||99,h.place)}}catch(e){console.warn('sp243 torneio',e)}return r};
 spScale33=function(){if(es?.team>=0&&es.mode==='cs'){migra();soma()}};
 esSignSponsor=()=>{esTab='Finanças';esDraw()};}catch(e){console.warn('sp243 cs',e)}
function migra(){if(es.sp243)return;const i=es.sponsor,b=i>=0?[9,14,18][i]:0;es.sp243={c:{},of:{},n:{}};if(b){const o=propostas(C,'master')[1];assina(C,'master',{...o,per:C.arr(C.base()*C.slots[0][2]*[.8,.95,1.1][i]),dur:12})}}
sp243.semana=function(won){const a=C,S=a.S();for(const [k] of a.slots){const c=a.get(k);if(!c)continue;const v=won&&c.win?c.win:0;c.rec+=c.per+v;if(won)c.w=(c.w||0)+1;if(v)a.paga('Bônus por vitória: '+c.brand,v);rel(a,c,won);c.left--;
  if(c.rel<12){sai(a,k,c);continue}
  if(c.left<=0){if(c.g){const [ok]=a.le(c.g,c);if(ok){a.paga('Meta cumprida: '+c.brand,c.gb);c.rel=lim(c.rel+15,0,100)}else c.rel=lim(c.rel-12,0,100)}
   (S.ren??={});if(c.rel>=50)S.ren[k]={brand:c.brand,rel:c.rel};a.set(k,null);a.carta('Contrato com '+c.brand+' terminou',c.rel>=50?'A marca quer renovar. Veja a proposta em Finanças.':'O espaço está livre para outra marca.')}}
 /* espaço vazio por quatro semanas: o comercial fecha a proposta equilibrada, como a diretoria faz no futebol */
 S.vz=a.slots.some(x=>!a.get(x[0]))?(S.vz||0)+1:0;if(S.vz>=4){const novos=[];for(const [k] of a.slots)if(!a.get(k)){const l=propostas(a,k).filter(x=>!x.fora),o=l.find(x=>x.kind==='Equilibrado'||x.ren)||l[0];if(o){assina(a,k,o);novos.push(o.brand)}}S.vz=0;if(novos.length)a.carta('O comercial fechou os patrocínios em aberto',novos.join(', ')+'. Para escolher você mesmo, assine em Finanças assim que o espaço vagar.')}
 convite(a,a.agora());soma()};
sp243.prev=()=>F.slots.reduce((t,[k])=>{const c=F.get(k)||propostas(F,k)[1];return t+(c?c.per+(c.win||0)*.4:0)},0);

/* ---------- desenho ---------- */
let fid=0;
function figura(a,c,tc,cs){const g=k=>a.get(k),id='f243'+(++fid),mk=(k,x,y,s)=>{const b=g(k);return b?'<svg x="'+x+'" y="'+y+'" width="'+s+'" height="'+s+'" viewBox="0 0 24 24"><rect width="24" height="24" rx="6" fill="'+b.c+'"/><g transform="translate(3.6 3.6) scale(.7)" fill="none" stroke="'+b.t+'" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="'+SIM[b.cat]+'"/></g></svg>':'<rect x="'+x+'" y="'+y+'" width="'+s+'" height="'+s+'" rx="5" fill="#0005" stroke="#fff9" stroke-dasharray="3 3"/>'},
 cam=(dx,frente)=>'<g transform="translate('+dx+' 0)"><path d="M42 14L14 28l9 26 15-6v70h64V48l15 6 9-26-28-14c-3 9-13 14-28 14S45 23 42 14z" fill="'+c+'" stroke="#0008" stroke-width="1.5"/><path d="M42 14c3 9 13 14 28 14s25-5 28-14l-6-3c-4 7-12 10-22 10s-18-3-22-10z" fill="'+tc+'"/><path d="M14 28l9 26 5-2-9-26zM126 28l-9 26-5-2 9-26z" fill="'+tc+'" opacity=".85"/>'+frente+'</g>',
 nome=(k,x,y,w)=>{const b=g(k);return b?'<text x="'+x+'" y="'+y+'" text-anchor="middle" font-size="9" font-weight="700" fill="#fff" stroke="#000" stroke-width="2.2" paint-order="stroke" textLength="'+Math.min(w,b.brand.length*5)+'" lengthAdjust="spacingAndGlyphs">'+E(b.brand)+'</text>':''};
 const tela=cs?'<g transform="translate(158 16)"><rect x="0" y="0" width="112" height="70" rx="6" fill="#0b0c0f" stroke="#3a3d45" stroke-width="2"/><path d="M8 52l22-18 16 10 24-24 34 26v16H8z" fill="#22252c"/>'+mk('live',84,6,22)+'<path d="M48 70h16l4 12H44z" fill="#3a3d45"/>'+mk('setup',45,82,22)+'<path d="M4 108h44M4 116h44" stroke="#3a3d45" stroke-width="6"/><rect x="82" y="102" width="16" height="22" rx="8" fill="#3a3d45"/>'+mk('perif',14,84,20)+'</g>'
  :cam(146,'<text x="70" y="82" text-anchor="middle" font-size="42" font-weight="800" fill="#fff" stroke="#0009" stroke-width="3" paint-order="stroke">10</text>'+mk('costas',60,90,20));
 const pl=cs?'':'<g transform="translate(20 132)"><rect width="246" height="30" rx="6" fill="#0b0c0f" stroke="#3a3d45"/>'+mk('estadio',6,4,22)+'<text x="36" y="20" font-size="12" font-weight="700" fill="#f1f1f2">'+E(g('estadio')?'Arena '+g('estadio').brand:st25().name)+'</text></g>';
 return '<svg class="fig243" viewBox="0 0 286 '+(cs?146:168)+'" role="img" aria-label="Onde cada patrocinador aparece">'+cam(0,mk('master',56,46,28)+nome('master',70,88,60)+(cs?'':mk('manga',21,34,13)+mk('manga',106,34,13)))+tela+pl+'</svg>'}
const barra=(v,cls='')=>'<i class="br243 '+cls+'"><b style="width:'+R(lim(v,0,1)*100)+'%"></b></i>';
function contrato(a,k,sl,c){const m=c.g?a.le(c.g,c):null,rl=R(c.rel??60),cl=rl>=65?'bo':rl<35?'ru':'';return '<div class="ct243">'+marca(c,44)+'<div class="q243"><small>'+sl[1]+'</small><b>'+E(c.brand)+'</b><span>'+a.prazo(c)+'</span></div>'
 +'<div class="v243"><b>'+a.din(c.per)+'</b><small>'+a.un+(c.win?' + '+a.din(c.win)+' '+a.vit:'')+'</small></div>'
 +'<div class="m243">'+(c.g?'<span>'+a.metaTx(c.g)+(m[0]?' ✓':'')+'</span>'+barra(m[2],m[0]?'bo':'')+'<small>'+m[1]+' · vale '+a.din(c.gb)+'</small>':'<span>Sem meta</span><small>O valor é fixo</small>')+'</div>'
 +'<div class="r243"><span>Relação '+rl+'%</span>'+barra(rl/100,cl)+'<button class="lk243" onclick="sp243.romper(\''+k+'\')"'+(a.fecha()?' disabled':'')+'>Romper</button></div></div>'}
function vazio(a,k,sl){const on=ui.k===k,l=propostas(a,k),mx=Math.max(...l.map(o=>o.per));return '<div class="ct243 vz'+(on?' on':'')+'"><span class="mk243 no">+</span><div class="q243"><small>'+sl[1]+'</small><b>Espaço livre</b><span>'+sl[3]+'</span></div><div class="v243"><b>até '+a.din(mx)+'</b><small>'+a.un+'</small></div><button class="'+(on?'':'primary')+'" onclick="sp243.abrir(\''+k+'\')" aria-expanded="'+on+'">'+(on?'Fechar':'Ver '+l.length+' propostas')+'</button></div>'
 +(on?(ui.msg?'<p class="msg243" role="status">'+E(ui.msg)+'</p>':'')+'<div class="of243">'+l.map((o,i)=>'<article class="'+(o.fora?'fora':'')+'"><header>'+marca(o,34)+'<div><b>'+E(o.brand)+'</b><small>'+o.kind+' · '+a.durTx(o.dur)+'</small></div></header><p class="g243"><b>'+a.din(o.per)+'</b> '+a.un+'</p><p>'+(o.win?'+ '+a.din(o.win)+' '+a.vit:'Sem bônus por vitória')+'</p><p>'+(o.g?a.metaTx(o.g)+': <b>'+a.din(o.gb)+'</b>':'Sem meta a cumprir')+'</p><footer>'+(o.fora?'<span>Fora da negociação</span>':'<button class="primary" onclick="sp243.assinar(\''+k+'\','+i+')"'+(a.fecha()?' disabled':'')+'>Assinar</button><button onclick="sp243.pedir(\''+k+'\','+i+')"'+(o.pac<=0||a.fecha()?' disabled':'')+'>'+(o.pac<=0?'Oferta final':'Pedir mais')+'</button>')+'</footer></article>').join('')+'</div>':'')}
function html(a=A()){const S=a.S(),L=a.slots.map(x=>[x,a.get(x[0])]),on=L.filter(x=>x[1]),per=on.reduce((s,x)=>s+x[1].per,0),win=on.reduce((s,x)=>s+(x[1].win||0),0),x=S.ac,c=x&&a.get(x.k);
 return '<section class="sp243"'+(a===F?' data-club066="Patrocínios"':'')+'><div class="lado243">'+a.cena()+'<dl><div><dt>Entra '+a.un+'</dt><dd>'+a.din(per)+'</dd></div><div><dt>A mais '+a.vit+'</dt><dd>'+a.din(win)+'</dd></div><div><dt>Espaços vendidos</dt><dd>'+on.length+' de '+a.slots.length+'</dd></div></dl></div><div class="lst243">'
 +(c?'<div class="ac243">'+marca(c,36)+'<div><b>'+E(c.brand)+(x.t?' convida para uma tarde de autógrafos':' quer gravar um comercial')+'</b><span>Paga '+a.din(a.arr(c.per*1.5))+' e melhora a relação. '+(x.t?'Três jogadores perdem 5 de energia.':'Dois jogadores perdem 9 de energia.')+'</span></div><button class="primary" onclick="sp243.acao(1)">Aceitar</button><button onclick="sp243.acao(0)">Recusar</button></div>':'')
 +L.map(([sl,c])=>c?contrato(a,sl[0],sl,c):vazio(a,sl[0],sl)).join('')+'<p class="nt243">Marcas inventadas. Duas empresas do mesmo ramo não dividem a equipe.</p></div></section>'}
/* aba Patrocínios no Clube */
const cp0=club25Panel;club25Panel=function(){let h=cp0.apply(this,arguments);try{h=h.replace(/data-club066="Finanças"><div class="bh25"><h2>Patrocínio master/,'data-club066="antigo"><div class="bh25"><h2>Patrocínio master');const i=h.lastIndexOf('</div>');h=h.slice(0,i)+html(F)+h.slice(i)}catch(e){console.warn('sp243 aba',e)}return h};
})();
