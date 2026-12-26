/* 2.0 — Nuke em dois andares: dados em data/nuke.json; NUKE200 vem do build */
(function(){if(typeof MAP34==='undefined'||typeof map33!=='function')return;
MAP34.Nuke=__NUKE200__;const m0=map33;
map33=function(c,key,opt={}){const r=m0.apply(this,arguments);if(key!=='Nuke'||!r)return r;const M=MAP34.Nuke,T=tf34(key),X=T.ox+M.split*T.S,at=q=>[T.ox+(q%M.w+.5)*T.S,T.oy+(Math.floor(q/M.w)+.5)*T.S];
 c.save();c.strokeStyle='#ffffff2e';c.lineWidth=1.5;c.setLineDash([5,6]);c.beginPath();c.moveTo(X,T.oy-46);c.lineTo(X,T.oy+T.H+50);c.stroke();c.setLineDash([]);
 c.font='800 14px system-ui';c.textAlign='left';c.fillStyle='#dfe6ec';c.fillText('Andar de cima',T.ox+8,T.oy+8);c.fillStyle='#8cc6ea';c.fillText('Andar de baixo',X+12,T.oy-14);
 M.links.forEach(([a,b,n],i)=>{for(const [q,s] of [[a,1],[b,-1]]){const [x,y]=at(q);c.fillStyle='#ffd34d';c.strokeStyle='#14181d';c.lineWidth=2;c.beginPath();c.arc(x,y,8,0,7);c.fill();c.stroke();c.fillStyle='#14181d';c.beginPath();c.moveTo(x-4,y-2*s);c.lineTo(x+4,y-2*s);c.lineTo(x,y+4*s);c.fill();if(opt.calls!==false){c.font='700 10.5px system-ui';c.textAlign='center';const w=c.measureText(n).width+10,Y=n==='Duto'&&s>0?y:y+(s<0&&n==='Rampa'?-18:18),X2=n==='Duto'&&s>0?x+12+w/2:x;c.fillStyle='#3a2f0ae0';c.fillRect(X2-w/2,Y-8,w,16);c.fillStyle='#ffe08a';c.fillText(n,X2,Y+4)}}});c.restore();return r};
})();
