/* 0.98 — Sacasfoot: o elenco do jogador nunca fica abaixo de 18 atletas (contratos que vencem no meio da temporada também). Antes só era conferido na virada da temporada. */
(function(){
const FN=['Lucas','Gabriel','Matheus','Pedro','Rafael','Thiago','Felipe','Bruno','Diego','Vitor','Caio','Igor','Renan','Alan','Davi','Luan'],LN=['Silva','Souza','Oliveira','Lima','Pereira','Costa','Rocha','Almeida','Ribeiro','Carvalho','Gomes','Martins','Araújo','Barbosa','Moreira','Teixeira'];
function fillMe(){if(!fm||fm.challenge||fm.unemployed14||fm.half)return;const me=own();if(me.length>=18)return;const added=[];
 try{const w=world13();const ac=[...(w.academy||[])].sort((a,b)=>(b.skill||0)-(a.skill||0));while(me.length<18&&ac.length){const p=ac.shift();w.academy=w.academy.filter(x=>x.id!==p.id);me.push(p);added.push(p.name+' (base)')}}catch(e){}
 const min={GOL:2,DEF:6,MEI:6,ATA:4},need=r=>me.filter(p=>p.role===r).length<min[r];
 const avg=me.length?me.reduce((a,p)=>a+p.skill,0)/me.length:65;let k=0;
 while(me.length<18&&k++<30){const role=['GOL','DEF','MEI','ATA'].find(need)||['DEF','MEI','ATA'][Math.floor(Math.random()*3)];const skill=Math.round(avg-6+Math.random()*4),age=20+Math.floor(Math.random()*12);
  const p={id:(fm.fa098=(fm.fa098||0)+1)+978000000,name:FN[Math.floor(Math.random()*FN.length)]+' '+LN[Math.floor(Math.random()*LN.length)],role,skill,potential:Math.min(90,Math.max(skill,skill+Math.max(0,25-age)*2)),age13:age,wage:Math.max(1,Math.round((skill-51)/6)),goals:0,energy:100,free098:true};
  try{if(typeof wage32==='function')p.wage=wage32(p)}catch(e){}me.push(p);added.push(p.name+' ('+role+', sem clube)')}
 if(added.length){try{letter25('aviso','Elenco completado','O elenco ficou com menos de 18 atletas (contratos encerrados). A comissão completou com: '+added.join(', ')+'. Renove contratos ou contrate para não depender disso.')}catch(e){}try{worldNews13(fm.teams[fm.club].name+' completa o elenco com '+added.length+' atleta(s).','mercado')}catch(e){}try{fmAuto()}catch(e){}}}
const st=settle;settle=function(){const r=st.apply(this,arguments);try{fillMe();fmSave()}catch(e){}return r};
const fs=fmSeason;fmSeason=function(){const r=fs.apply(this,arguments);try{fillMe()}catch(e){}return r};
window.fillMe098=fillMe;
})();
