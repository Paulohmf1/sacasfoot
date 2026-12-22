// Skill rolls use the chosen age, never modify or clear it.
function skillAge52(player){return Number.isInteger(player.age)&&player.age>=15&&player.age<=45?player.age:25}
roll46=function(i){
 const p=clubDraft?.players[i];if(!p)return;
 const a=skillAge52(p);let s,pot;
 if(a<=19){s=rnd(52,68);pot=clamp(s+rnd(14,28),65,95)}
 else if(a<=23){s=rnd(56,76);pot=clamp(s+rnd(5,16),60,95)}
 else if(a<=30){s=rnd(58,80);pot=clamp(s+rnd(0,6),60,95)}
 else{s=rnd(60,78);pot=s}
 const ks=[...(CHK40[p.role]||CHK40.MEI)];
 for(let j=ks.length-1;j>0;j--){const k=rnd(0,j);[ks[j],ks[k]]=[ks[k],ks[j]]}
 p.skill46=s;p.pot46=pot;p.char40=ks.slice(0,Math.random()<.3?1:2);
};
clear46=function(){
 (clubDraft?.players||[]).forEach(p=>{delete p.skill46;delete p.pot46;p.char40=[]});
 clubDraftView();
};
