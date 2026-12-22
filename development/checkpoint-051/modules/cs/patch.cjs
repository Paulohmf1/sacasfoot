module.exports=function applyCs(src,load){
let a=src.split('\n'),line=n=>a[n-1],set=(n,x)=>a[n-1]=x;
const read=name=>load('cs',name);
set(3391,'function csSideRound15(m){return side50(m.cs15.side,m.turn)}');
set(3400,read('rules.js')+'\n'+read('arena.js')+'\n'+line(3400));
set(3403,' d.loadout[1]=buyRival50(d.credits[1],d.carry[1],m.turn,m.score);for(let s=0;s<2;s++)for(let i=0;i<5;i++){let v=d.loadout[s][i];d.credits[s][i]-=csCost15(v,d.carry[s][i]);d.hp[s][i]=v.armor?125:100}');
set(3405,'');set(3407,'');set(3408,'');
for(let n=3409;n<=3414;n++)set(n,'');
set(3409,read('round.js')+'\n function settle(w,reason){');
set(3416,line(3416).replace("d.bomb!=='Em posse'","planted"));
set(3418,' m.done=ended50(m.score);if(m.done)m.won=m.score[0]>m.score[1];');
set(3419,line(3419).replace('winner:w,reason','winner:w,reason,seconds:elapsed').replace('finishStep10','live50.delete(m);finishStep10'));
set(3420,'');set(3421,'');
// Use the same authoritative coordinates for movement, visibility and drawing.
set(3571,line(3571).replace('if(!active&&m33)','if(playing&&live50.has(m)){[x,y]=position50(live50.get(m),id)}else if(!active&&m33)'));
set(3573,line(3573).replace('if(!dead){','if(playing&&live50.has(m)){p.x=x;p.y=y}else if(!dead){'));
set(3576,line(3576).replace('x:a.x,y:a.y,to:target?', 'x:e.from50?.[0]??a.x,y:e.from50?.[1]??a.y,to:e.point50|| (target?').replace('],at:t',']),at:t'));
set(3584,line(3584).replace('if(type===0){','if(type===0&&e.point50)continue;if(type===0){'));
set(3588,' if(playing&&live50.has(m))paint50(c,live50.get(m));else '+line(3588));
set(3595,line(3595).replace('y+=p.dy','if(!live50.has(m))y+=p.dy'));
set(3606,line(3606)+'\n if(playing&&live50.has(m))clock50(c,live50.get(m));');
set(5343,line(5343).replace("if(planted)","if(planted&&!live50.has(m))"));
set(5601,line(5601).replace('Math.min(m.turn+1,30)','m.turn+1'));

return a.join('\n').replace('const initialManager12=',read('rivals.js')+'\nconst initialManager12=');
};
