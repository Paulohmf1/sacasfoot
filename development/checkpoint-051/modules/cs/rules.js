// Independent match rules. Values are game-balancing choices, in simulated seconds.
function result50({attackers,defenders,planted,time,fuse,defuse,need=10}){
 if(!defenders)return [0,'Defesa eliminada'];
 if(planted){
  if(fuse<=0)return [0,'C4 detonada'];
  if(defuse>=need&&defenders>0)return [1,'C4 desarmada'];
  return null;
 }
 if(!attackers)return [1,'Ataque eliminado'];
 if(time<=0)return [1,'Tempo esgotado'];
 return null;
}
function side50(initial,round){
 return initial^(round<12?0:round<24?1:Math.floor((round-24)/3)%2);
}
function ended50(score){
 const n=score[0]+score[1];
 if(n<=24)return Math.max(...score)>=13;
 return Math.max(...score)>=16+3*Math.floor((n-25)/6);
}
function buyRival50(credits,carry,turn,score){
 const ready=credits.filter((money,i)=>money>=3500||carry[i]>=2).length;
 const eco=ready<3&&![0,11,12,23].includes(turn)&&Math.max(...score)<12;
 return credits.map((money,i)=>{
  const kit=Math.max(carry[i],eco?0:money>=4750&&i===4?3:money>=2850?2:money>=1200?1:0);
  const v={kit,armor:false,utility:[false,false,false,false],kitDefuse:false};
  if((!eco||carry[i]>=2)&&csCost15(v,carry[i])+650<=money)v.armor=true;
  for(let j of [0,1,2,3])if((!eco||carry[i]>=2)&&csCost15(v,carry[i])+CS_UTILITY15[j][1]<=money&&chance6(.8))v.utility[j]=true;
  return v;
 });
}
