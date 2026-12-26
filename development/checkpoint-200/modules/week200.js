/* 2.0 — CS Manager: semana refeita. Três passos (decisões → plano → relatório), previsão antes de confirmar, atividades que rendem menos quando repetidas, acontecimentos e decisões novas.
   Estado em es.w47 (mesmo da versão antiga): plan [{k,m}], prep, n, inbox; novos: rep (relatório), last (plano anterior), note (aviso do torneio), sl (bloco ativo). */
(function(){
if(typeof V35==='undefined'||typeof w47!=='function')return;
const E=esc,M=usd33,R=Math.round,cl=(v,a=25,b=100)=>Math.max(a,Math.min(b,v)),any=a=>a[Math.floor(Math.random()*a.length)],P=()=>esPlayers(),av=k=>avg(P().map(p=>+p[k]||0));
const DAYS=['Segunda e terça','Quarta e quinta','Sexta e sábado'];
const ACT={
 map:['Treino de mapa','Sobe o domínio de um mapa.',['Mapa +4','Energia −6']],
 scrim:['Scrim','Treino valendo contra um time do circuito. Revela como ele joga.',['Sincronia +2','Forma +1 a +3','Energia −8']],
 solo:['Treino individual','Mira e movimentação de cada jogador. É o que mais faz evoluir.',['Forma +3','Evolução','Energia −7']],
 video:['Análise de vídeo','Estuda os rivais do próximo torneio.',['Leitura +1 (máx. 3)']],
 team:['Dia em grupo','Conversa e convivência. Melhora a relação entre eles.',['Sincronia +3','Energia +4']],
 rest:['Descanso','Folga de verdade.',['Energia +18','Forma −1']],
 boot:['Bootcamp','Imersão completa. Uma vez por intervalo entre torneios.',['Sincronia +6','Forma +5','Energia −12','US$ 40 mil']],
 media:['Ação de patrocínio','Gravações e eventos com a marca.',['US$ +25 mil','Forma −2','Energia −4']]};
Object.keys(ACT).forEach(k=>{ACT47[k]=[ACT[k][0],ACT[k][1]]});
const TRAIN=['map','scrim','solo','boot','team','video'];
/* ---------- decisões ---------- */
const HINT={'role:go':'Ele: forma +6. Quem perde o papel: −4','role:scrim':'Forma +2. Resposta em 2 semanas','role:no':'Forma dele −7','igl:igl':'IGL: forma +4. Entry: −6','igl:entry':'Entry: forma +6. IGL: −5. Sincronia −2','igl:meet':'Sincronia +1. A relação melhora','raise:yes':'Salário +25%. Forma +6','raise:later':'Ele cobra depois do torneio','raise:no':'Forma −8. Pode ficar insatisfeito','sponsor:yes':'Top 4 paga US$ 80 mil. Se falhar, multa de US$ 30 mil','sponsor:soft':'Top 8 paga US$ 30 mil. Sem multa','sponsor:no':'Nada muda','patch:focus':'Domínio do mapa −4. Energia −5','patch:later':'Domínio do mapa −10','poach:renew':'Salário +30%. Contrato +12 semanas','poach:talk':'Costuma funcionar, mas pode abalar o jogador','poach:free':'Meio a meio: fica contente ou pede 15% a mais','stream:fine':'Forma dele −6. Entram US$ 5 mil','stream:defend':'Forma dele +5. Custa US$ 10 mil','stream:let':'Forma do time −1','press:bold':'Top 2: forma +5. Se não vier: −4','press:calm':'Sincronia +1','press:tease':'Top 4: forma +3. Se não vier: −3','show:yes':'US$ +30 mil. Energia −8','show:no':'Forma do time +1','decision:keep':'Mais duas semanas de teste','decision:back':'Volta ao papel natural',
 'visa2:pay':'Custa US$ 15 mil. Resolvido','visa2:wait':'De graça, mas pode tirar o sono dele','sleep2:off':'Energia dele +25. Forma −2','sleep2:psy':'Custa US$ 8 mil. Forma +5','sleep2:push':'Energia dele −15','swap2:yes':'Sincronia +2. Vocês conhecem o jogo deles','swap2:no':'Leitura dos rivais +1','gear2:yes':'US$ +35 mil. Forma do time −3','gear2:no':'Forma do time +1','fans2:yes':'US$ +20 mil. Energia −5','fans2:no':'Nada muda','leak2:new':'Sincronia −2. Ninguém sabe o que vocês vão fazer','leak2:risk':'Domínio dos dois melhores mapas −3','duo2:yes':'A dupla se aproxima. Sincronia +2','duo2:no':'Forma dos dois −3','mentor2:yes':'O mais novo evolui. Energia do veterano −8','mentor2:no':'Nada muda','tired2:yes':'Energia +12. Forma −1','tired2:no':'Forma do time −4','late2:fine':'Forma dele −3. Sincronia +2','late2:talk':'Funciona mais com quem está bem','coach2:yes':'Custa US$ 18 mil. Sincronia +4','coach2:no':'Nada muda'};
const G2={
 visa2(){const p=any(P());msg47('visa2','Visto atrasado','O visto de <b>'+E(p.name)+'</b> para o próximo torneio ainda não saiu.',[['Pagar um despachante','pay'],['Esperar o prazo normal','wait']],{a:p.name})},
 sleep2(){const p=[...P()].sort((a,b)=>a.energy-b.energy)[0];msg47('sleep2','Noites mal dormidas','<b>'+E(p.name)+'</b> anda dormindo pouco e chegou atrasado ao aquecimento.',[['Dar dois dias de folga','off'],['Chamar um psicólogo','psy'],['Cobrar que siga a rotina','push']],{a:p.name})},
 swap2(){const t=any(es.rosters.filter((x,i)=>i!==es.team&&Math.abs(str28(i)-str28(es.team))<9));if(!t)return;msg47('swap2','Convite para treinar junto','A <b>'+E(t.name)+'</b> propõe uma tarde de treino com troca de informações. Eles também vão conhecer o seu jogo.',[['Aceitar','yes'],['Recusar e estudar em casa','no']],{t:t.name})},
 gear2(){msg47('gear2','Equipamento novo','Uma marca paga para o time trocar mouse e teclado agora. Vai demorar para a mão acostumar.',[['Assinar e trocar','yes'],['Manter o equipamento','no']],{})},
 fans2(){msg47('fans2','Encontro com a torcida','A organização quer uma tarde de autógrafos com os cinco.',[['Ir ao encontro','yes'],['Deixar para outra hora','no']],{})},
 leak2(){const o=es.csOrg15.map,i=o.map((v,k)=>[v,k]).sort((a,b)=>b[0]-a[0])[0][1];msg47('leak2','Vazou um treino','Um vídeo com as jogadas de <b>'+CS_MAPS15[i]+'</b> circula entre os rivais.',[['Refazer as jogadas','new'],['Seguir com o que temos','risk']],{})},
 duo2(){const x=pairs47()[0];if(!x||x[2]<5)return;msg47('duo2','Dupla entrosada','<b>'+E(x[0].name)+'</b> e <b>'+E(x[1].name)+'</b> pediram para defender o mesmo bomb. "A gente se entende sem falar."',[['Juntar os dois','yes'],['Manter as posições','no']],{a:x[0].name,b:x[1].name})},
 mentor2(){const L=[...P()].sort((a,b)=>b.skill-a.skill),a=L[0],b=L.reduce((m,p)=>p.potential-p.skill>m.potential-m.skill?p:m,L[1]);if(a===b)return;msg47('mentor2','Aula particular','<b>'+E(a.name)+'</b> se ofereceu para treinar <b>'+E(b.name)+'</b> depois do expediente.',[['Boa ideia','yes'],['Melhor cada um descansar','no']],{a:a.name,b:b.name})},
 tired2(){if(av('energy')>66)return;msg47('tired2','O grupo pede folga','Os cinco estão cansados e pediram um dia livre.',[['Liberar o dia','yes'],['Manter o cronograma','no']],{})},
 late2(){const p=any(P());msg47('late2','Atraso no treino','<b>'+E(p.name)+'</b> perdeu a primeira hora de treino pela segunda vez no mês.',[['Aplicar a regra da casa','fine'],['Conversar em particular','talk']],{a:p.name})},
 coach2(){if(es.cash<60)return;msg47('coach2','Consultor disponível','Um ex-jogador campeão oferece três dias de consultoria tática.',[['Contratar','yes'],['Agradecer e recusar','no']],{})}};
Object.assign(GEN47,G2);for(const g of ['sponsor','press']){const o=GEN47[g];GEN47[g]=function(){if(window.acc200&&/^(top|out)$/.test(acc200(circ28().next)))return;return o.apply(this,arguments)}}
gen47=function(n,tour){const w=w47(),pool=tour?['igl','raise','stream','poach','sleep2','late2']:Object.keys(GEN47),L=w.lastKinds||(w.lastKinds=[]);
 for(let k=0;k<n;k++){const opts=pool.filter(x=>!L.includes(x)),b=w.inbox.length;for(let t=0;t<9&&w.inbox.length===b&&opts.length;t++){const g=opts.splice(Math.floor(Math.random()*opts.length),1)[0];try{GEN47[g]()}catch(e){}if(w.inbox.length>b)L.push(g)}while(L.length>(tour?4:12))L.shift()}};
/* aviso não trava a semana: só decisão conta */
pend47=function(){return w47().inbox.filter(m=>!m.done&&m.opts?.length).length};
const ans0=ans47;ans47=function(id,key){const w=w47(),m=w.inbox.find(x=>x.id===id);if(!m||m.done||es.match)return;w.ans=id;
 if(!G2[m.kind])return ans0.apply(this,arguments);
 const c=m.ctx,a=P47(c.a),b=P47(c.b),f=(p,d)=>{if(p)p.form=cl(p.form+d,40)},e=(p,d)=>{if(p)p.energy=cl(p.energy+d)},all=g=>P().forEach(g),syn=d=>es.synergy=cl(es.synergy+d,35);let r='';
 switch(m.kind+':'+key){
 case 'visa2:pay':esCost(-15,'Despachante: '+c.a);r='Visto na mão em dois dias.';break;
 case 'visa2:wait':if(Math.random()<.6)r='Saiu no prazo. Nenhum problema.';else{f(a,-5);r='Só saiu na véspera. '+c.a+' passou a semana preocupado (forma −5).'}break;
 case 'sleep2:off':e(a,25);f(a,-2);r=c.a+' voltou descansado (energia +25).';break;
 case 'sleep2:psy':esCost(-8,'Psicólogo');f(a,5);r='A conversa ajudou. '+c.a+' está mais leve (forma +5).';break;
 case 'sleep2:push':e(a,-15);r=c.a+' cumpriu tudo, mas está no limite (energia −15).';break;
 case 'swap2:yes':syn(2);(w.intel||(w.intel={}))[c.t]=1;r='Tarde produtiva. Sincronia +2 e relatório completo da '+c.t+'.';break;
 case 'swap2:no':w.anti=Math.min(3,w.anti+1);r='Tarde de estudo. Leitura dos rivais '+w.anti+' de 3.';break;
 case 'gear2:yes':esCost(35,'Troca de equipamento');all(p=>f(p,-3));r='Dinheiro na conta. A mira vai demorar uns dias para voltar (forma −3).';break;
 case 'gear2:no':all(p=>f(p,1));r='O grupo gostou de não mexer em nada (forma +1).';break;
 case 'fans2:yes':esCost(20,'Encontro com a torcida');all(p=>e(p,-5));r='Fila na porta. US$ 20 mil em produtos vendidos.';break;
 case 'fans2:no':r='O encontro ficou para depois.';break;
 case 'leak2:new':syn(-2);r='Jogadas novas. Vai levar uns dias para encaixar (sincronia −2).';break;
 case 'leak2:risk':es.csOrg15.map.map((v,k)=>[v,k]).sort((x,y)=>y[0]-x[0]).slice(0,2).forEach(([v,k])=>es.csOrg15.map[k]=cl(v-3,30,99));r='Os rivais já sabem o que esperar nos seus dois melhores mapas (domínio −3).';break;
 case 'duo2:yes':rel47(a,b,12);syn(2);r='Dupla formada. Sincronia +2.';break;
 case 'duo2:no':f(a,-3);f(b,-3);r='Eles aceitaram, sem entusiasmo (forma −3).';break;
 case 'mentor2:yes':e(a,-8);f(b,3);if(b)develop9(b,22);rel47(a,b,8);r=c.b+' aprendeu bastante com '+c.a+'.';break;
 case 'mentor2:no':r='Cada um no seu ritmo.';break;
 case 'tired2:yes':all(p=>{e(p,12);f(p,-1)});r='Dia livre. Energia +12.';break;
 case 'tired2:no':all(p=>f(p,-4));r='Treino feito com cara fechada (forma −4).';break;
 case 'late2:fine':f(a,-3);syn(2);r='Regra é regra. O grupo respeitou (sincronia +2).';break;
 case 'late2:talk':if((a?.form||0)+Math.random()*30>88){f(a,3);r=c.a+' pediu desculpas e entrou nos eixos (forma +3).'}else{syn(-2);r='Não adiantou. O grupo percebeu (sincronia −2).'}break;
 case 'coach2:yes':esCost(-18,'Consultoria tática');syn(4);r='Três dias intensos. Sincronia +4.';break;
 case 'coach2:no':r='Seguimos com a nossa comissão.'}
 m.done=true;m.result=r;esNews(m.title+': '+r);esSave();esDraw()};
/* ---------- cálculo da semana ---------- */
function effect(plan,dry){const o=es.csOrg15,st=1+.08*(o.staff?.[0]||0),cnt={},s={en:0,fo:0,syn:0,cash:0,anti:0,map:{},dev:0,rep:[]};let base=av('energy');const sy=Math.min(1,Math.max(.15,(100-es.synergy)/35));s.sy=sy;
 plan.forEach(x=>{const n=cnt[x.k]=(cnt[x.k]||0)+1,rep=TRAIN.includes(x.k)&&x.k!=='boot'?[1,.6,.35][n-1]??.35:1,same=TRAIN.includes(x.k)&&(w47().last||[]).filter(y=>y===x.k).length>1?.8:1,tr=base+s.en<42&&TRAIN.includes(x.k)?.6:1,f=rep*same*tr*(TRAIN.includes(x.k)?st:1);x.f=f;
  if(x.k==='map'){const d=Math.max(1,R((o.map[x.m]>=80?2:4)*f));s.map[x.m]=(s.map[x.m]||0)+d;x.d=d;s.en-=6}
  if(x.k==='scrim'){s.syn+=2*f*sy;s.fo+=2*f;s.en-=8}if(x.k==='solo'){s.fo+=3*f;s.dev+=14*f;s.en-=7}if(x.k==='video')s.anti++;if(x.k==='team'){s.syn+=3*f*sy;s.en+=4}
  if(x.k==='rest'){s.en+=18;s.fo-=1}if(x.k==='boot'){s.syn+=6*f*sy;s.fo+=5*f;s.en-=12;s.cash-=40;s.dev+=18}if(x.k==='media'){s.cash+=25;s.fo-=2;s.en-=4}});
 const free=3-plan.length;s.en+=free*4;/* sem jogar junto, o entrosamento cai */if(!plan.some(x=>['scrim','team','boot'].includes(x.k)))s.syn-=es.synergy>60?2:1;return s}
const HAP=[
 ()=>{const p=any(P());p.form=cl(p.form+3,40);return p.name+' fechou o treino com a melhor mira da semana (forma +3).'},
 ()=>{const p=any(P());p.energy=cl(p.energy-7);return p.name+' pegou uma gripe leve e treinou no sacrifício (energia −7).'},
 ()=>{es.synergy=cl(es.synergy+1,35);return 'Jantar do time depois do treino. Saíram rindo (sincronia +1).'},
 ()=>{const a=any(P()),b=any(P().filter(x=>x!==a));rel47(a,b,-6);return a.name+' e '+b.name+' discutiram por causa de uma granada.'},
 ()=>{const a=any(P()),b=any(P().filter(x=>x!==a));rel47(a,b,8);return a.name+' e '+b.name+' viraram parceiros de duelo no treino.'},
 ()=>{const i=Math.floor(Math.random()*7);es.csOrg15.map[i]=cl(es.csOrg15.map[i]+1,30,99);return 'O analista achou uma jogada nova na '+CS_MAPS15[i]+' (domínio +1).'},
 ()=>{esCost(6,'Vendas da loja');return 'Um clipe do time viralizou e puxou as vendas da loja (US$ +6 mil).'},
 ()=>{esCost(-5,'Manutenção');return 'Um computador do centro de treino queimou (US$ −5 mil).'},
 ()=>{const p=[...P()].sort((a,b)=>b.potential-b.skill-(a.potential-a.skill))[0];develop9(p,12);return p.name+' ficou até tarde treinando por conta própria.'},
 ()=>{P().forEach(p=>p.energy=cl(p.energy+3));return 'Semana tranquila, sem viagem. O time descansou melhor (energia +3).'},
 ()=>{const p=any(P());p.form=cl(p.form-3,40);return p.name+' não gostou das críticas nas redes (forma −3).'}];
function core(){const w=w47(),o=es.csOrg15,b={en:av('energy'),fo:av('form'),syn:es.synergy,cash:es.cash},plan=w.plan.slice(0,3),s=effect(plan),items=[];
 for(let i=0;i<3;i++){const x=plan[i];if(!x){P().forEach(p=>p.energy=cl(p.energy+4));items.push({d:i,k:'free',t:'Dias livres',x:'Sem atividade marcada. Energia +4.'});continue}const f=x.f;let t=ACT[x.k][0],tx='';
  if(x.k==='map'){o.map[x.m]=cl(o.map[x.m]+x.d,30,99);P().forEach(p=>p.energy=cl(p.energy-6));t+=' · '+CS_MAPS15[x.m];tx='Domínio +'+x.d+', agora em '+o.map[x.m]+'.'}
  if(x.k==='scrim'){const near=es.rosters.map((q,j)=>j).filter(j=>j!==es.team&&Math.abs(str28(j)-str28(es.team))<10),j=near.length?any(near):0,rv=es.rosters[j],pa=cl(.5+(str28(es.team)-str28(j))*.035,.1,.9),win=Math.random()<pa,l=3+Math.floor(Math.random()*9),mi=Math.floor(Math.random()*7),d=win?3:1,st=any([...P()].sort((a,c)=>c.skill+Math.random()*12-a.skill-Math.random()*12).slice(0,2));
   es.synergy=cl(es.synergy+2*f*s.sy,35);P().forEach(p=>{p.form=cl(R(p.form+d*f),40);p.energy=cl(p.energy-8)});st.form=cl(st.form+2,40);(w.intel||(w.intel={}))[rv.name]=1;t+=' contra '+rv.name;tx=(win?'Vitória por 13 a '+l:'Derrota por '+l+' a 13')+' na '+CS_MAPS15[mi]+'. '+st.name+' foi o destaque. Relatório deles completo.';items.push({d:i,k:x.k,t,x:tx,w:win?1:-1,rv:j});continue}
  if(x.k==='solo'){let up=[];P().forEach(p=>{const k0=p.skill;p.form=cl(R(p.form+3*f),40);p.energy=cl(p.energy-7);develop9(p,R(14*f));if(p.skill>k0)up.push(p.name+' '+p.skill)});tx=up.length?'Evoluíram: '+up.join(', ')+'.':'Forma em alta. A evolução aparece com a repetição ao longo das semanas.'}
  if(x.k==='video'){w.anti=Math.min(3,w.anti+1);tx='Leitura dos rivais em '+w.anti+' de 3 para o próximo torneio.'}
  if(x.k==='team'){es.synergy=cl(es.synergy+3*f*s.sy,35);const pr=pairs47().at(-1);rel47(pr[0],pr[1],8);P().forEach(p=>p.energy=cl(p.energy+4));tx=pr[0].name+' e '+pr[1].name+' conversaram e se entenderam melhor.'}
  if(x.k==='rest'){P().forEach(p=>{p.energy=cl(p.energy+18);p.form=cl(p.form-1,40)});tx='Energia recuperada.'}
  if(x.k==='boot'){esCost(-40,'Bootcamp');w.boot=true;es.synergy=cl(es.synergy+6*f*s.sy,35);P().forEach(p=>{p.form=cl(R(p.form+5*f),40);p.energy=cl(p.energy-12);develop9(p,18)});tx='Dias inteiros juntos. O time voltou bem mais encaixado.'}
  if(x.k==='media'){esCost(25,'Ação de patrocínio');P().forEach(p=>{p.energy=cl(p.energy-4);p.form=cl(p.form-2,40)});tx='US$ 25 mil na conta.'}
  if(f<.75&&TRAIN.includes(x.k))tx+=' Rendeu menos '+(av('energy')<42?'pelo cansaço.':'por ser repetido.');items.push({d:i,k:x.k,t,x:tx})}
 if(!plan.some(x=>['scrim','team','boot'].includes(x.k)))es.synergy=cl(es.synergy-(es.synergy>60?2:1),35);
 if(Math.random()<.6)try{items.push({d:3,k:'hap',t:'Aconteceu na semana',x:any(HAP)()})}catch(e){}
 const ch=avg(pairs47().map(x=>x[2]));es.synergy=cl(es.synergy+ch/60,35);
 w.inbox.forEach(m=>{if(!m.opts?.length)m.done=true});w.wk++;w.prep--;w.last=plan.map(x=>x.k);w.plan=[];w.sl=0;w.ans=0;w.sum=null;w.note=null;
 follow47('week');if(w.prep>0)gen47(Math.random()<.35?2:1,false);
 w.rep={n:w.n-w.prep,of:w.n,items,b,a:{en:av('energy'),fo:av('form'),syn:es.synergy,cash:es.cash},open:1};
 esNews('Semana de preparação: '+items.filter(x=>!/free|hap/.test(x.k)).map(x=>x.t).join(' · '))}
function ok(){const w=w47();return w.prep>0&&!es.match&&!es.csSeries15&&!es.t28&&!pend47()}
advance47=function(){if(!ok())return;core();esSave();esDraw();try{scrollTo({top:0,behavior:'smooth'})}catch(e){}};
/* planos prontos */
function weak(ex){const a=es.csOrg15.map;return a.map((v,i)=>[v,i]).filter(x=>x[1]!==ex).sort((x,y)=>x[0]-y[0])[0][1]}
const PRE={rec:['Recomendado','A comissão decide pelo momento do time'],evo:['Evoluir','Treino pesado'],ent:['Entrosar','Sincronia e convivência'],des:['Recuperar','Baixa o cansaço'],cx:['Fazer caixa','Marca e descanso']};
function preset(k){const w=w47(),en=av('energy'),m=weak(),m2=weak(m),L=k==='rec'?(en<58?['rest','video','team']:w.prep===1?['map','video','rest']:es.synergy<62?['team','scrim','map']:['scrim','map','solo']):{evo:['solo','scrim','map'],ent:['team','scrim','video'],des:['rest','video','rest'],cx:['media','rest','video']}[k];return L.map(x=>({k:x,m:x==='map'?m:null}))}
window.wk200={ACT,effect,preset,HINT,
 pre(k){if(es.match)return;w47().plan=preset(k);w47().sl=0;esSave();esDraw()},
 add(k){const w=w47();if(!w.prep||es.match)return;if(k==='boot'&&(w.boot||w.plan.some(x=>x?.k==='boot')||es.cash<40))return;let i=w.sl??0;const x={k,m:k==='map'?weak(w.plan.find(y=>y?.k==='map')?.m):null};if(i<w.plan.length)w.plan[i]=x;else if(w.plan.length<3)w.plan.push(x);else w.plan[2]=x;w.sl=Math.min(2,w.plan.length<3?w.plan.length:i+1);esSave();esDraw()},
 rm(i){const w=w47();w.plan.splice(i,1);w.sl=w.plan.length;esSave();esDraw()},slot(i){const w=w47();w.sl=Math.min(i,w.plan.length);esDraw()},map(i,v){const x=w47().plan[i];if(x){x.m=+v;esSave();esDraw()}},
 auto(){let g=0;while(ok()&&g++<6){w47().plan=preset('rec');core()}esSave();esDraw()},
 close(){const w=w47();if(w.rep)w.rep.open=0;esSave();esDraw();try{scrollTo(0,0)}catch(e){}},
 ack(id){const m=w47().inbox.find(x=>x.id===id);if(m){m.done=true;esSave();esDraw()}},DAYS,PRE};
/* classificatória: o jogador precisa saber o que aconteceu */
const q0=qual48;qual48=function(){const k=circ28().next,nm=CIRC28[k]?.[0],s=es.season,r=q0.apply(this,arguments);try{const rec=is055()?es.qual055?.[s+':'+k]:null,ms=rec?rec.log.filter(x=>x.a===es.team||x.b===es.team):[],inn=rec?rec.field.includes(es.team):inv48(k),ch=circ28().history[0]?.champion,w=w47();
 if(rec||circ28().next!==k){w.note={ok:inn,t:inn?'Vaga garantida':ms.length?'Fora na classificatória':'Torneio encerrado',ev:nm,ms:ms.map(m=>{const me=m.a===es.team,o=es.rosters[me?m.b:m.a].name;return (m.win===es.team?'Vitória':'Derrota')+' contra '+o+' ('+m.score.join(' a ')+')'}),ch:inn?'':ch||''};esSave();if(page==='es')esDraw()}}catch(e){console.warn('qual200',e)}return r};
const f0=finish28;finish28=function(){const r=f0.apply(this,arguments);try{if(es.mode==='cs'&&es.team>=0){const h=circ28().history[0],w=w47();w.rep=null;w.plan=[];w.sl=0;if(h)w.note={ok:h.place<=4,t:h.place===1?'Campeões!':'Terminamos em '+h.place+'º',ev:h.ev,ms:[(h.money?'Prêmio de '+M(h.money)+'. ':'')+(h.pts?h.pts+' pontos no ranking.':'')].filter(Boolean),ch:h.place===1?'':h.champion||''};esSave()}}catch(e){}return r};
})();
