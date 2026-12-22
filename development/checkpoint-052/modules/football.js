// 0.52 — cobertura de posições, crédito de gols e empréstimos.
function completeXI52(t,xi){
 const used=new Set(xi.map(p=>p.id)),available=t.players.filter(p=>!(p.until>fm.round)&&!used.has(p.id)).sort((a,b)=>b.skill-a.skill);
 const result=xi.slice();
 for(const [role,count] of [['GOL',1],['DEF',4],['MEI',4],['ATA',2]]){
  let missing=count-result.filter(p=>(p.cover||p.role)===role).length;
  while(missing-->0&&available.length){
   let i=available.findIndex(p=>p.role===role);
   if(i<0)i=available.findIndex(p=>p.role!=='GOL');
   if(i<0)i=0;
   const p=available.splice(i,1)[0];
   result.push(p.role===role?p:{...p,cover:role});
  }
 }
 return roles.flatMap(role=>result.filter(p=>(p.cover||p.role)===role));
}
const aiXI52base=aiXI40;
aiXI40=function(t){return completeXI52(t,aiXI52base(t))};
const initial52base=initial;
initial=function(){let m=initial52base();const opp=fm.teams[m.pair.find(id=>id!==fm.club)];if(opp)m.ai=aiXI40(opp);return m};
const credit52base=credit;
credit=function(list){const out=list.filter(p=>p&&['DEF','MEI','ATA'].includes(p.role));if(out.length)return credit52base(out);if(list[0])list[0].goals=(list[0].goals||0)+1};
returnLoans13=function(){
 const w=world13(),now=fm.season*38+fm.round;let changed=false;
 for(const l of [...w.loans]){
  if(l.end>now)continue;
  const x=findPlayer(l.id),lender=fm.teams.find(t=>t.id===l.from);
  if(!x||!lender)continue; // preserve inconsistent old data for repair, never silently discard.
  if(x.t.id!==lender.id){
   x.t.players=x.t.players.filter(p=>p.id!==l.id);
   if(!lender.players.some(p=>p.id===l.id))lender.players.push(x.p);
   if(x.t.id===fm.club||lender.id===fm.club)changed=true;
   worldNews13(x.p.name+' retornou a '+lender.name+'.','mercado');
  }
  delete x.p.loan13;w.loans=w.loans.filter(y=>y.id!==l.id);
 }
 if(changed)fmAuto();
};
