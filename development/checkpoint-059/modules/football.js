/* 0.59: choose passing lanes using actual distances, local pressure and tactical intent. */
function lane059(from,to,opponents){
 if(!from||!to)return {distance:25,pressure:0,intercept:0};
 const dx=to.x-from.x,dy=to.y-from.y,distance=Math.hypot(dx,dy),den=dx*dx+dy*dy||1;
 let pressure=0,intercept=0;
 for(const z of opponents){
  if((z.v.cover||z.v.role)==='GOL')continue;
  const d=Math.hypot(z.x-to.x,z.y-to.y);pressure+=Math.max(0,1-d/14);
  const t=((z.x-from.x)*dx+(z.y-from.y)*dy)/den;
  if(t>.08&&t<.92)intercept=Math.max(intercept,Math.max(0,1-Math.hypot(z.x-from.x-t*dx,z.y-from.y-t*dy)/9));
 }
 return {distance,pressure,intercept};
}
function passWeight059(m,s,x,from,to,positions,base,pace,width){
 const l=lane059(from,to,positions[1-s]),dir=s===0?1:-1,progress=dir*((to?.x??50)-(from?.x??50));
 return base*clamp(1+progress*(pace===0?.008:.022)-l.distance*.009-l.pressure*.19-l.intercept*.45+(width===2&&Math.abs((to?.y??50)-50)>18?.18:0),.12,2.5);
}
// The carrier is displayed at the ball, except during a shot trajectory.
const spatial059=fmPositions10;
fmPositions10=function(m,team,s){
 let list=spatial059(m,team,s);
 if(m.ball6===s&&m.shot058?.min!==m.min){
  let carrier=list.find(z=>z.v.id===m.carrier10);if(carrier){carrier.x=clamp(m.zone6,5,95);carrier.y=clamp(m.y6,7,93);}
 }
 return list;
};
