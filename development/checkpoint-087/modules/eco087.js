/* 0.87 — economia e elenco mínimo.
   Diagnóstico (sim087): numa temporada o Corinthians saía de R$ 20 mi para R$ 266 mi de caixa, por três causas:
   1) o lançamento antigo "Patrocínio menos salários" continuava somando, junto com o modelo atual (TV, sócios, bilheteria);
   2) o salário era descontado duas vezes, uma por rodada e outra no fechamento do mês;
   3) os salários do jogo são menores que os reais, mas as receitas são reais.
   Correção: sai o lançamento antigo, fica só a folha mensal e entram os custos fixos do futebol (amortizações, base, impostos e dívidas), proporcionais à cota de TV.
   Elenco mínimo: na virada de temporada, se sobrarem menos de 18 atletas, a comissão promove jovens da base e completa com atletas sem clube, avisando por carta. */
(function(){
const COST087=1.15;
const L087=ledger;
ledger=function(text,delta){
 if(fm&&!fm.challenge){
  if(text==='Patrocínio menos salários')return;
  if((text==='Folha salarial'||text==='Comissão técnica')&&fm.pay056)return;
  const r=L087.apply(this,arguments);
  if(text==='Cota de TV'&&delta>0)L087('Custos fixos do futebol',-Math.round(delta*COST087*10)/10);
  return r}
 return L087.apply(this,arguments)};
if(typeof monthlyBalance056==='function'){const mb087=monthlyBalance056;monthlyBalance056=function(){let v=mb087.apply(this,arguments);try{v-=eco32().tv*10/12*COST087}catch(e){}return v}}
/* elenco mínimo */
const NAMES087=[['Gabriel','Lucas','Matheus','Pedro','Guilherme','Rafael','Felipe','Vinícius','Caio','Thiago','Igor','Leandro','Diego','Renan','Wesley','Yago'],['Souza','Lima','Costa','Ribeiro','Alves','Pereira','Rocha','Martins','Barbosa','Teixeira','Moura','Cardoso','Nunes','Freitas','Campos','Pinto']];
function fill087(){if(!fm||fm.challenge||fm.unemployed14||fm.round!==0)return;const me=own();if(me.length>=18)return;const added=[];
 try{const w=world13();const ac=[...(w.academy||[])].sort((a,b)=>(b.skill||0)-(a.skill||0));while(me.length<18&&ac.length){const p=ac.shift();w.academy=w.academy.filter(x=>x.id!==p.id);me.push(p);added.push(p.name+' (base)')}}catch(e){}
 const need=r=>{const min={GOL:2,DEF:6,MEI:6,ATA:4}[r];return me.filter(p=>p.role===r).length<min};
 const avg=me.length?me.reduce((a,p)=>a+p.skill,0)/me.length:65;let k=0,R=seed17('fill087'+fm.season+fm.club);
 while(me.length<18&&k<30){const role=roles.find(need)||roles[1+Math.floor(R()*3)];const skill=Math.round(avg-6+R()*4);const age=20+Math.floor(R()*12);
  const p={id:960000+fm.season*1000+fm.club*40+k,name:NAMES087[0][Math.floor(R()*16)]+' '+NAMES087[1][Math.floor(R()*16)],role,skill,potential:clamp(skill+Math.max(0,25-age)*2,skill,90),age13:age,wage:Math.max(1,Math.round((skill-51)/6)),goals:0,energy:100,free087:true};
  if(typeof wage32==='function')p.wage=wage32(p);me.push(p);added.push(p.name+' ('+role+', sem clube)');k++}
 if(added.length){try{letter25('aviso','Elenco completado','O elenco tinha menos de 18 atletas para a nova temporada. A comissão completou com: '+added.join(', ')+'. Renove contratos antes do fim da temporada para evitar isso.')}catch(e){}try{worldNews13(fm.teams[fm.club].name+' completa o elenco com '+added.length+' atleta(s) para a temporada.','mercado')}catch(e){}fmAuto();fmSave()}}
const s087=fmSeason;fmSeason=function(){const was=fm?.season;const r=s087.apply(this,arguments);try{if(fm&&fm.season!==was)fill087()}catch(e){console.warn('fill087',e)}return r};
window.fill087=fill087;
})();
