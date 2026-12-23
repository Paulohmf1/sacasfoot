/* 0.58: draw actual C4 state and completed route evidence; no new random simulation. */
const clockBase059=clock50;
clock50=function(c,v){clockBase059(c,v);if(!v.defuse058||v.fuse==null||v.result||v.defuse058.player<0)return;let d=v.defuse058,p=clamp(d.progress/d.need,0,1);c.save();c.fillStyle='#10151dea';c.fillRect(340,44,280,28);c.fillStyle=d.contested?'#f07b58':'#5bddad';c.fillRect(345,64,270*p,4);c.textAlign='center';c.font='bold 12px system-ui';c.fillText(d.contested?'C4 CONTESTADA':('DESARME '+Math.round(p*100)+'%'),480,58);c.restore()};
const paintBase059=paint50;
paint50=function(c,v){paintBase059(c,v);if(v.fuse==null||v.result)return;let [x,y]=v.bomb;c.save();c.strokeStyle='#ffb45a';c.lineWidth=2;c.beginPath();c.arc(x,y,17,-Math.PI/2,-Math.PI/2+Math.PI*2*clamp(v.fuse/40,0,1));c.stroke();if(v.defuse058?.contested){c.strokeStyle='#ff6559';c.setLineDash([4,4]);c.beginPath();c.arc(x,y,25,0,Math.PI*2);c.stroke()}c.restore()};
