/* 0.56.0 experimental – one system for position, pitch and motor; monthly payroll. */
const oldPos056=pos40,oldPlayerPositions056=playerPositions541,oldTeam056=team40,oldApply056=apply30,oldTok056=tok30;
const validPos056=x=>typeof x==='string'&&Object.hasOwn(GROUP40,x);
function positionList056(p){
 if(!p)return ['MEI'];
 const edited=Array.isArray(p.positions056)?p.positions056.filter(validPos056):[];
 const source=Array.isArray(p.positions)?p.positions.filter(validPos056):[];
 if(edited.length)return [...new Set(edited)];
 if(source.length)return [...new Set(source)];
 // Preserve pre-existing position assignment, but never derive a new position from shirt number.
 if(/^Jhon Arias$/i.test(p.name)||/^Arias$/i.test(p.name)&&p.role==='MEI')return [...new Set([validPos056(p.pos40)?p.pos40:'MEI','MEI','MD'])];
 let known=KNOWN40[p.name];if(validPos056(known)&&GROUP40[known]===p.role)return [known];
 if(validPos056(p.pos40)&&GROUP40[p.pos40]===p.role)return [p.pos40];
 return [solo40(p)];
}
solo40=function(p){const g=grp40(p);if(g==='GOL')return 'GOL';const known=KNOWN40[p.name];if(validPos056(known)&&GROUP40[known]===g)return known;let table=SHARE40[g]||SHARE40.MEI,r=seed17('position056:'+p.name+':'+(p.id??''))(),acc=0;for(const [k,v] of Object.entries(table)){acc+=v;if(r<=acc)return k}return Object.keys(table)[0]};
pos40=function(p){if(!p)return 'MEI';let q=positionList056(p)[0];if(!validPos056(p.pos40)||p.positions056?.length||p.positions?.length)p.pos40=q;return q};
playerPositions541=positionList056;
team40=function(players){if(!Array.isArray(players))return;for(const p of players){if(!validPos056(p.pos40)||p.positions056?.length||p.positions?.length)p.pos40=positionList056(p)[0];}};
const adjacent056={ZAG:['VOL','LD','LE'],LD:['ZAG','MD','PD'],LE:['ZAG','ME','PE'],VOL:['ZAG','MC'],MC:['VOL','MEI'],MEI:['MC','MD','ME','CA'],MD:['LD','PD','MEI'],ME:['LE','PE','MEI'],PD:['MD','CA'],PE:['ME','CA'],CA:['PD','PE','MEI']};
function fitNatural056(p,slot){
 if(!validPos056(slot))return 0;
 let P=positionList056(p);if(P.includes(slot))return 1;if(slot==='GOL'||P.includes('GOL'))return 0;
 let best=0;for(const x of P){if((adjacent056[slot]||[]).includes(x))best=Math.max(best,.6);else if(GROUP40[x]===GROUP40[slot]&&!(['VOL','MC'].includes(x)&&['MD','ME'].includes(slot))&&!(['MD','ME','PD','PE'].includes(x)&&['VOL','MC'].includes(slot)))best=Math.max(best,.3)}
 return best;
}
playerFit541=fitNatural056;
availableFit541=(p,s)=>fitNatural056(p,s)>0;
// Each line explicitly defines its positions and their physical geometry. Left is left on screen.
const SHAPE056={
 '4-4-2':[['GOL'],['LE','ZAG','ZAG','LD'],['ME','VOL','MC','MD'],['CA','CA']],
 '4-4-2 losango':[['GOL'],['LE','ZAG','ZAG','LD'],['VOL'],['MC','MC'],['MEI'],['CA','CA']],
 '4-3-1-2':[['GOL'],['LE','ZAG','ZAG','LD'],['MC','VOL','MC'],['MEI'],['CA','CA']],
 '4-3-3':[['GOL'],['LE','ZAG','ZAG','LD'],['MC','VOL','MC'],['PE','CA','PD']],
 '4-2-3-1':[['GOL'],['LE','ZAG','ZAG','LD'],['VOL','VOL'],['ME','MEI','MD'],['CA']],
 '4-1-4-1':[['GOL'],['LE','ZAG','ZAG','LD'],['VOL'],['ME','MC','MEI','MD'],['CA']],
 '4-5-1':[['GOL'],['LE','ZAG','ZAG','LD'],['ME','VOL','MC','MEI','MD'],['CA']],
 '4-2-4':[['GOL'],['LE','ZAG','ZAG','LD'],['VOL','MC'],['PE','CA','CA','PD']],
 '3-5-2':[['GOL'],['ZAG','ZAG','ZAG'],['ME','VOL','MC','MEI','MD'],['CA','CA']],
 '3-4-3':[['GOL'],['ZAG','ZAG','ZAG'],['ME','VOL','MC','MD'],['PE','CA','PD']],
 '3-4-2-1':[['GOL'],['ZAG','ZAG','ZAG'],['ME','VOL','MC','MD'],['MEI','MEI'],['CA']],
 '5-3-2':[['GOL'],['LE','ZAG','ZAG','ZAG','LD'],['MC','VOL','MC'],['CA','CA']],
 '5-4-1':[['GOL'],['LE','ZAG','ZAG','ZAG','LD'],['ME','VOL','MC','MD'],['CA']]
};
function formationSlots056(f){let rows=SHAPE056[f]||SHAPE056['4-4-2'],mid=rows.length-3;return rows.flatMap((row,i)=>{let y=i===0?92:i===1?74:i===rows.length-1?17:mid===1?49:58-(i-2)*(24/(mid-1));return row.map((s,j)=>({s,x:row.length===1?50:Math.round(14+j*72/(row.length-1)),y:Math.round(y)}))})}
slots40=(f,ai)=>formationSlots056(ai?'4-4-2':f).map(x=>x.s);
/* Rectangular Hungarian assignment: maximum weight, deterministic tie ordering; no duplicate player or slot. */
function assign056(slots,pool,weight){
 let n=slots.length,m=Math.max(pool.length,n),p=Array(m+1).fill(0),u=Array(n+1).fill(0),v=Array(m+1).fill(0),way=Array(m+1).fill(0);
 for(let i=1;i<=n;i++){p[0]=i;let j0=0,min=Array(m+1).fill(Infinity),used=Array(m+1).fill(false);
  do{used[j0]=true;let i0=p[j0],delta=Infinity,j1=0;
   for(let j=1;j<=m;j++)if(!used[j]){let score=j<=pool.length?weight(slots[i0-1],pool[j-1]):-99999;let cur=-score-u[i0]-v[j];if(cur<min[j]){min[j]=cur;way[j]=j0}if(min[j]<delta){delta=min[j];j1=j}}
   for(let j=0;j<=m;j++)if(used[j]){u[p[j]]+=delta;v[j]-=delta}else min[j]-=delta;j0=j1;
  }while(p[j0]!==0);
  do{let j1=way[j0];p[j0]=p[j1];j0=j1}while(j0);
 }
 let out=Array(n).fill(null);for(let j=1;j<=m;j++)if(p[j]>0&&j<=pool.length)out[p[j]-1]=pool[j-1];return out;
}
function tacticalScore056(s,p){return 100*fitNatural056(p,s.s)+(p.skill||50)*(.72+.0028*(p.energy??100))+(s.s==='GOL'&&positionList056(p).includes('GOL')?35:0)}
function slotAssignment056(xi,f,ai,usePhysical=true){let S=formationSlots056(ai?'4-4-2':f),P=!ai&&usePhysical&&fm?.pos30&&xi.every(p=>fm.pos30[p.id]&&own().some(q=>q.id===p.id))?fm.pos30:null;
 let list=assign056(S,xi,(s,p)=>P?-((P[p.id].x-s.x)**2+(P[p.id].y-s.y)**2)*5+fitNatural056(p,s.s)*.01:tacticalScore056(s,p)+(ai&&p.cover?(p.cover===GROUP40[s.s]?1000:-1000):0));
 return S.map((s,i)=>({slot:s,player:list[i]}));
}
fit40=function(xi,f,ai){const out={};for(const {slot:s,player:p} of slotAssignment056(xi,f,ai))if(p)out[p.id]=[s.s,fitNatural056(p,s.s)];return out};
bestXI40=function(){let pool=own().filter(p=>!unavailable(p));if(pool.length<11)return null;return assign056(formationSlots056(fm.formation),pool,tacticalScore056).map(p=>p.id)};
aiXI40=function(t){team40(t.players);let pool=t.players.filter(p=>!(p.until>fm.round)),S=formationSlots056('4-4-2');return assign056(S,pool,tacticalScore056).map((p,i)=>p&&p.role!==GROUP40[S[i].s]?{...p,cover:GROUP40[S[i].s]}:p).filter(Boolean)};
layout30=function(){let P={};for(const {slot:s,player:p} of slotAssignment056(starters(),fm.formation,false,false))if(p)P[p.id]={x:s.x,y:s.y};fm.pos30=P;apply30()};
apply30=function(){oldApply056();if(!fm||!fm.line)return;fm.f40=fit40(starters(),fm.formation,false);for(const p of starters()){let s=fm.f40[p.id]?.[0];if(!s)continue;const g=GROUP40[s];if(g===p.role)delete p.cover;else p.cover=g}};
const oldCover056=cover30;cover30=function(p){const s=fm?.f40?.[p.id]?.[0];return s&&fitNatural056(p,s)===1?0:oldCover056(p)};
tok30=function(p,live){let h=oldTok056(p,live),F=fit40(starters(),fm.formation,false)[p.id],slot=F?.[0]||pos40(p),fit=fitNatural056(p,slot),ps=positionList056(p);
 const label='<em class="ps40 '+(fit===1?'natural056':fit>=.6?'near':'bad')+'" title="'+esc(ps.join(' / ')+' · em campo: '+slot+(fit===1?' (natural)':fit>=.6?' (adaptada)':' (fora de posição)'))+'">'+esc(slot)+'</em>';
 return h.replace(/<em class="cv30"[^>]*>[^<]*<\/em>/,'').replace(/<em class="ps40[^"]*"[^>]*>[^<]*<\/em>/,label)};
const oldReplacement056=replacement;replacement=function(p){let list=oldReplacement056(p),s=fit40(starters(),fm.formation,false)[p.id]?.[0]||pos40(p);return list.sort((a,b)=>fitNatural056(b,s)-fitNatural056(a,s)||b.skill-a.skill)};
const oldBoard056=board30;
board30=function(live){let h=oldBoard056(live);if(live)return h;return h.replace('<div class="pbt30">','<div class="pbt30"><button onclick="editPositions056()">Editar posições</button>')};
function editPositions056(id){if(!fm||fm.half||fm.cup19)return;let p=own().find(x=>x.id===+id)||own()[0];if(!p)return;document.querySelector('#posEdit056')?.remove();let d=document.createElement('dialog');d.id='posEdit056';d.className='roster541';let P=positionList056(p);
 d.innerHTML='<header><h2>Posições do elenco</h2><button type="button" onclick="this.closest(\'dialog\').close()">Fechar</button></header><p>Escolha as posições naturais. Dados não verificados são estimativas do jogo; editar não altera idade, camisa ou atributos.</p><label>Atleta<select onchange="editPositions056(this.value)">'+own().map(x=>'<option value="'+x.id+'" '+(x.id===p.id?'selected':'')+'>'+esc(x.name)+'</option>').join('')+'</select></label><label>Principal<select id="primary056">'+POS40.map(s=>'<option '+(s===P[0]?'selected':'')+'>'+s+'</option>').join('')+'</select></label><div class="posgrid056">'+POS40.map(s=>'<label><input type="checkbox" value="'+s+'" '+(P.slice(1).includes(s)?'checked':'')+'>'+s+'</label>').join('')+'</div><button class="primary" onclick="savePositions056('+p.id+')">Salvar posições</button>';
 d.addEventListener('close',()=>d.remove());document.body.append(d);d.showModal();
}
function setPositions056(p,primary,secondary){if(!p||!validPos056(primary))return false;let all=[...new Set([primary,...secondary.filter(validPos056)])];if(all.includes('GOL')&&all.length>1)return false;p.positions056=all;p.pos40=primary;p.role=GROUP40[primary];return true}
function savePositions056(id){if(fm.half)return;let p=own().find(x=>x.id===id),d=document.querySelector('#posEdit056');if(!d||!p)return;let prim=d.querySelector('#primary056').value,second=[...d.querySelectorAll('input:checked')].map(x=>x.value);if(!setPositions056(p,prim,second)){alert('Goleiro não pode acumular funções de linha.');return}d.close();apply30();fmSave();fmDraw()}
// No repeated weekly salary bills. Keep the actual wage figure from older saves and reinterpret it as monthly.
// Only future accrual; do not re-charge already settled rounds. Track daily accrual and pay at month boundary.
const moneyRound056=x=>Math.round(x*100)/100;
const monthKey056=d=>d.toISOString().slice(0,7);
function payKey056(){return [fm.division,fm.teams?.[fm.club]?.name].join('|')}
function initPay056(anchor){if(!fm||fm.challenge||fm.club<0||!fm.teams?.[fm.club])return null;let key=payKey056();if(!fm.pay056||fm.pay056.club!==key){let dt=anchor||dateOf32(Math.max(0,fm.round-1));fm.pay056={club:key,last:dt.toISOString().slice(0,10),players:0,staff:0,paid:[]}}return fm.pay056}
let financeScope056=false;
const oldLedger056=ledger;
ledger=function(text,delta){if(financeScope056&&['Folha salarial','Comissão técnica'].includes(text))return;return oldLedger056(text,delta)};
function processPay056(target){
 if(fm.challenge)return [];
 let x=initPay056(target),from=new Date(x.last+'T00:00:00Z'),to=new Date(target);if(!x||!Number.isFinite(+from)||!Number.isFinite(+to)||to<from)return [];
 let rate=own().reduce((a,p)=>a+(Number(p.wage)||0),0),staff=staffCost32(),paid=[];
 for(let guard=0;from<to&&guard<3700;guard++){
  let year=from.getUTCFullYear(),month=from.getUTCMonth(),next=new Date(Date.UTC(year,month+1,1)),stop=next<to?next:to,days=(stop-from)/86400000,daysMonth=new Date(Date.UTC(year,month+1,0)).getUTCDate();
  x.players+=rate*days/daysMonth;x.staff+=staff*days/daysMonth;let period=monthKey056(from);from=stop;
  if(+stop===+next){if(!x.paid.includes(period)){let wage=moneyRound056(x.players),sc=moneyRound056(x.staff);if(wage)ledger('Folha salarial mensal · '+period,-wage);if(sc)ledger('Comissão técnica mensal · '+period,-sc);x.paid.push(period);x.paid=x.paid.slice(-60);paid.push(period)}x.players=0;x.staff=0;}
 }
 x.last=from.toISOString().slice(0,10);return paid;
}
const oldFinances056=finances;
finances=function(m){if(fm.challenge)return oldFinances056(m);let date=dateOf32(Math.max(0,fm.round-1));initPay056(dateOf32(Math.max(0,fm.round-2)));financeScope056=true;try{oldFinances056(m)}finally{financeScope056=false}processPay056(date)};
function monthlyWage056(){return own().reduce((a,p)=>a+(Number(p.wage)||0),0)}
function monthlyBalance056(){let e=eco32();return (e.tv+e.soc*(.55+fans20()/100*.9))*10/12-e.tv/120-monthlyWage056()-staffCost32()}
const oldSide056=side20;side20=function(){let h=oldSide056();return h.replace(/<small>Saldo por rodada<\/small><b>[^<]*<\/b>/,'<small>Saldo fixo mensal estimado</small><b>'+rs40(monthlyBalance056())+'</b>')};
const oldChip056=chip26;chip26=function(p){return oldChip056(p).replace('por rodada (modelo atual)','por mês')};
function payPanel056(){const x=initPay056(),next=new Date(x.last+'T00:00:00Z');next.setUTCMonth(next.getUTCMonth()+1,1);
 return '<section class="panel payroll056"><h3>Finanças mensais</h3><div class="paygrid056"><div><small>Folha de atletas / mês</small><b>'+cur45(monthlyWage056())+'</b></div><div><small>Comissão / mês</small><b>'+cur45(staffCost32())+'</b></div><div><small>Salários provisionados</small><b>'+cur45(x.players+x.staff)+'</b></div><div><small>Próxima folha (fechamento)</small><b>'+new Intl.DateTimeFormat('pt-BR',{timeZone:'UTC',day:'2-digit',month:'2-digit',year:'numeric'}).format(next)+'</b></div></div><p class="hint">O salário informado em contratos é mensal. A folha é debitada quando o calendário cruza o fechamento do mês. Bilheteria e receitas de jogo continuam por evento. Saldo fixo mensal é estimativa de TV e sócios menos folha/comissão e operação, sem transferências e prêmios.</p></section>';
}
const oldDraw056=fmDraw;
fmDraw=function(){if(page==='fm'&&fm&&!fm.challenge&&fm.club>=0){initPay056();if(fm.pos30&&fm.line){fm.f40=fit40(starters(),fm.formation,false)}}let r=oldDraw056.apply(this,arguments);if(page==='fm'&&fm&&!fm.challenge&&!fm.half&&fm.club>=0&&['Mercado','Gestão','Clube','Finanças','Comissão'].includes(ft)){let root=view.querySelector('.payroll056');if(!root){let e=document.createElement('div');e.innerHTML=payPanel056();view.append(e.firstElementChild)}}return r};
