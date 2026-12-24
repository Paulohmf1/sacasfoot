/* 0.67: same tactical allocation, fatigue, and role-fit rules for both teams. */
function opponentXI067(m,t=rival()){
 const S=formationSlots056('4-4-2'),pool=t.players.filter(p=>!unavailable(p));
 team40(t.players);
 const selected=assign056(S,pool,tacticalScore056);
 m.anchors066=Object.fromEntries(selected.flatMap((p,i)=>p?[[p.id,S[i]]]:[]));
 m.aiFit067=Object.fromEntries(selected.flatMap((p,i)=>p?[[p.id,[S[i].s,fitNatural056(p,S[i].s)]]]:[]));
 // Keep the athlete's real position and database identity unchanged.
 return selected.filter(Boolean);
}
function matchRole067(m,p,side){
 if(!p)return 'MEI';
 if(side===m.side)return GROUP40[fm.pos30?.[p.id]?.s]||p.cover||p.role;
 return GROUP40[m.anchors066?.[p.id]?.s]||p.cover||p.role;
}
const aiFitBase067=fit40;
fit40=function(xi,f,ai){
 let m=fm?.half;
 if(ai&&m?.anchors066){return Object.fromEntries(xi.map(p=>{let a=m.anchors066[p.id];let s=a?.s||pos40(p);return [p.id,[s,fitNatural056(p,s)]]}))}
 return aiFitBase067(xi,f,ai)
};
const incidentBase067=matchIncident064;
matchIncident064=function(m,a,b,quick){
 let prior=new Set((m.ai||[]).map(p=>p.id)),r=incidentBase067(m,a,b,quick);
 if(m.anchors066)for(let p of m.ai||[])if(!prior.has(p.id)){
  const missing=b.find(q=>!(m.ai||[]).some(v=>v.id===q.id));
  if(missing&&m.anchors066[missing.id])m.anchors066[p.id]={...m.anchors066[missing.id]};
 }
 return r;
};
function sidePlan067(m,side){
 if(side===m.side)return fmPlan6();
 return {pace:1,width:1,press:1};
}
function fatigue067(m,p,side,pace,press){
 const e=attrs22(p).a.RES, order=side===m.side?fmOrderFatigue53(m,p,side):0;
 return Math.max(.45,.75+pace*.20+press*.14+(side===m.side&&fm.style==='Ataque'?.19:0)+order-(e-70)*.032)
}
function rate067(m,list,s,r,k){
 const field=list.filter(p=>matchRole067(m,p,s)===r);
 if(!field.length)return 34;
 return avg(field.map(p=>profile(p)[k][1]*(.73+.0027*clamp((p.energy??100)-(m.used[p.id]||0)/4,20,100))+((p.form6??70)-70)*.16));
}
const report067base=pressContext064;
pressContext064=function(){
 let q=report067base();if(!q)return q;let last=fm.post064;if(last?.player067&&last?.serial%4===0)q.question='O desempenho de '+last.player067+' chamou atenção contra '+q.opp+'. Como avalia a atuação?';return q
};
const settle067=settle;
settle=function(){
 const m=fm?.half,raw=fm?.cup19?.real||fm;
 const star=m&&Object.values(m.player10||{}).filter(x=>x.side===m.side&&x.mins>=30).sort((a,b)=>matchRating10(b)-matchRating10(a))[0];
 let out=settle067.apply(this,arguments);if(star&&raw?.post064){raw.post064.player067=star.name;fmSave()}return out
};
