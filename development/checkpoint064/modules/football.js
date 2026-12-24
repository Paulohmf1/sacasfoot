/* 0.64 — disciplina, desenvolvimento semanal e coletivas pós-jogo. */
function disciplineRisk064(p,m){return m.yellow.includes(p.id)?.28:(p.yellow064||0)>=2?.64:1}
function matchIncident064(m,a,b,quick){
 const s=chance6(.5)?m.side:1-m.side,list=s===m.side?a:b;
 if(list.length<=7||!chance6(.018))return false;
 const candidates=list.filter(x=>x.role!=='GOL'&&!m.red.includes(x.id)&&!m.hurt.includes(x.id));
 if(!candidates.length)return false;
 const x=chooseOne(candidates),injury=chance6(.085);
 if(!injury&&!chance6(disciplineRisk064(x,m)))return false;
 const result=incident(x,injury);
 if(result&&s!==m.side&&injury){
  const y=rival().players.filter(p=>!m.ai.includes(p)&&!m.red.includes(p.id)&&!m.hurt.includes(p.id)&&!unavailable(p)).sort((a,b)=>(b.role===x.role)-(a.role===x.role)||b.skill-a.skill)[0];
  if(y&&(m.aiSubs064||0)<5){m.ai=m.ai.map(p=>p.id===x.id?y:p);m.aiSubs064=(m.aiSubs064||0)+1;note(y.name+' substitui '+x.name+'.')}
 }
 if(result&&s===m.side&&injury&&quick&&replacement(x).length)subIn(x.id,replacement(x)[0].id);
 return result;
}
const incident064old=incident;
incident=function(p,injury){
 let m=fm.half;if(!m||m.red.includes(p.id)||m.hurt.includes(p.id))return false;
 if(injury){m.hurt.push(p.id);p.reason='Lesão';p.until=fm.round+(chance6(.12)?3:2);note('Lesão de '+p.name+'.');return true}
 if(m.yellow.includes(p.id)||chance6(.025)){m.red.push(p.id);p.reason='Suspensão';p.until=fm.round+2;note('Vermelho para '+p.name+'.');return true}
 m.yellow.push(p.id);note('Amarelo para '+p.name+'.');return false;
};
for(const k of ['pos','blame','fight','vet']){const f=EV45[k];EV45[k]=function(){if(fm.round<6||abs25()-(mb32().conf45??-100)<20||Math.random()>.22)return false;return f()}}
const FOCUS064=['Automático','Técnica','Físico','Tática','Recuperação'];
function trainState064(){return fm.training064??(fm.training064={delegate:false,focus:{},last:'',report:[]})}
function focus064(p){let s=trainState064();return s.delegate?'Automático':s.focus[p.id]||'Automático'}
function setTrain064(id,k){if(!fm||fm.half||!FOCUS064.includes(k)||!own().some(p=>p.id===id))return;trainState064().focus[id]=k;fmSave();fmDraw()}
function delegateTrain064(){let s=trainState064();s.delegate=!s.delegate;fmSave();fmDraw()}
function trainingWeek064(m){
 if(fm.challenge||fm.unemployed14)return;
 let s=trainState064(),key=fm.season+':'+fm.round;if(s.last===key)return;s.last=key;
 s.report=own().map(p=>{
  let f=focus064(p),before=p.skill,old=p.xp9||0,energy=p.energy;
  if(!unavailable(p)){
   if(f==='Recuperação')p.energy=clamp(p.energy+5,35,100);
   else if(f==='Físico'){p.energy=clamp(p.energy+2,35,100);develop9(p,2)}
   else if(f==='Tática'||f==='Técnica')develop9(p,(p.age13??25)<=23?5:3);
  }
  return {id:p.id,delta:p.skill-before,xp:(p.xp9||0)-old+(p.skill-before)*100,energy:p.energy-energy};
 });
}
const finance064=finances;finances=function(m){let r=finance064(m);trainingWeek064(m);return r};
function trainingPanel064(){let s=trainState064();return '<section class="tr064"><div class="bh25"><h2>Desenvolvimento individual</h2><button onclick="delegateTrain064()">'+(s.delegate?'Comissão responsável':'Delegar à comissão')+'</button></div><p class="hint">O plano coletivo continua ativo. Focos individuais dão pequenos ganhos semanais; recuperação prioriza energia. O potencial limita o overall.</p><div class="trainlist064">'+own().map(p=>{let v=s.report.find(x=>x.id===p.id);return '<article>'+marker8(p,'fm-photo')+'<div><b>'+esc(p.name)+'</b><small>'+pos40(p)+' · '+p.age13+' anos · OVR '+p.skill+' / '+cap9(p)+'</small>'+track9(p)+(v?'<small>Último foco: +'+Math.max(0,v.xp)+' XP · '+(v.energy>=0?'+':'')+v.energy+' energia</small>':'')+'</div><div class="focus064">'+FOCUS064.map(k=>'<button '+(s.delegate?'disabled ':'')+'class="'+(focus064(p)===k?'active':'')+'" onclick="setTrain064('+p.id+',\''+k+'\')">'+k+'</button>').join('')+'</div></article>'}).join('')+'</div></section>'}
const draw064=fmDraw;fmDraw=function(){let r=draw064.apply(this,arguments);if(!fm||fm.half||fm.challenge||fm.unemployed14||page!=='fm')return r;let tabs=view.querySelector('.filters');if(tabs&&!tabs.querySelector('[data-tr064]'))tabs.insertAdjacentHTML('beforeend','<button data-tr064 class="'+(ft==='Treino'?'active':'')+'" onclick="ft=\'Treino\';neg=null;fmDraw()">Treino</button>');if(ft==='Treino')view.insertAdjacentHTML('beforeend',train32()+trainingPanel064());return r};
const settle064=settle;
settle=function(){
 let m=fm?.half;if(!m)return settle064.apply(this,arguments);
 const raw=fm.cup19?.real||fm, teams=fm.teams, t=teams[m.pair[m.side]],opp=teams[m.pair[1-m.side]],date=fm.season+':'+fm.round;
 for(const team of [t,opp])for(const p of team.players){if(m.red.includes(p.id)){p.yellow064=0;}else if(m.yellow.includes(p.id)){p.yellow064=(p.yellow064||0)+1;if(p.yellow064>=3){p.yellow064=0;p.reason='Suspensão';p.until=Math.max(p.until||0,fm.round+2);}}}
 if(!fm.challenge)raw.post064={key:date+':'+(raw.post064?.serial||0),serial:(raw.post064?.serial||0)+1,opp:opp.name,us:m.goals[m.side],them:m.goals[1-m.side],shots:m.shots?.[m.side]||0,competition:fm.cup19?.label||'Liga',name:t.name};
 return settle064.apply(this,arguments);
};
function pressContext064(){let q=fm.post064;if(!q)return null;let R=q.us>q.them?'win':q.us<q.them?'loss':'draw',themes={win:['O que fez a diferença na vitória sobre '+q.opp+'?','Como manter o nível apresentado contra '+q.opp+'?','Qual foi a importância do grupo neste resultado?'],loss:['O que precisa mudar depois da derrota para '+q.opp+'?','Como recuperar a confiança do elenco após este placar?','O time finalizou '+q.shots+' vezes. O que faltou na partida?'],draw:['O empate com '+q.opp+' foi justo?','O que faltou para transformar este empate em vitória?','Como avalia o desempenho do grupo neste '+q.competition+'?']};return {...q,question:themes[R][q.serial%3]}}
pressPanel059=function(){let q=pressContext064();if(!q||fm.press064===q.key)return '';return '<section class="hub059"><h3>Coletiva pós-jogo · opcional</h3><div class="press059">'+coach8(fm.teams[fm.club])+'<p><b>'+esc(q.name)+' '+q.us+' × '+q.them+' '+esc(q.opp)+'</b></p><p>'+esc(q.question)+'</p><button onclick="pressAnswer059(\'confidence\')">Assumir responsabilidade</button><button onclick="pressAnswer059(\'patience\')">Reconhecer pontos a melhorar</button><button onclick="pressAnswer059(\'team\')">Valorizar o grupo</button><button onclick="pressAnswer059(\'skip\')">Dispensar</button></div></section>'};
pressAnswer059=function(choice){let q=pressContext064(),answers={confidence:'Assumo a responsabilidade pelo desempenho.',patience:'Vamos revisar os pontos que precisam melhorar.',team:'O trabalho de todo o grupo é fundamental.',skip:''};if(!q||fm.half||fm.press064===q.key||!Object.hasOwn(answers,choice))return false;fm.press064=q.key;if(choice!=='skip'){worldNews13('Coletiva após '+q.name+' '+q.us+' × '+q.them+' '+q.opp+': '+answers[choice],'coletiva');if(choice==='team')for(let x of own())x.morale7=clamp((x.morale7??76)+1,0,100)}fmSave();fmDraw();if(choice!=='skip'){let t=fm.teams[fm.club],c=fm.coach059;footballScene061('press','COLETIVA PÓS-JOGO',c?.name||t.coach,q.question,answers[choice],q.us+' × '+q.them,c?customImage8(c.photo,c.name,'s52-photo'):'')}return true};
