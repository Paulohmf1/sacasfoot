// Coordenadas do radar da versão base. Estado transitório separado dos saves.
const live50=new WeakMap(), grids50=new Map();
function arena50(key){
 if(grids50.has(key))return grids50.get(key);
 const M=MAP34[key],{w,h}=M,{P,ox,oy,S}=tf34(key),mask=dec34(M.rle,w*h);
 const queue=new Int32Array(w*h),seen=new Uint8Array(w*h),dirs=[1,-1,w,-w];
 for(let i=0;i<mask.length;i++)if(i<w||i>=w*(h-1)||!(i%w)||i%w===w-1)mask[i]=0;
 let floor=[];
 for(let i=0;i<mask.length;i++)if(mask[i]&&!seen[i]){
  queue[0]=i;seen[i]=1;let n=1;
  for(let j=0;j<n;j++)for(const dx of dirs){
   const k=queue[j]+dx;if(mask[k]&&!seen[k]){seen[k]=1;queue[n++]=k}
  }
  if(n>floor.length)floor=queue.slice(0,n);
 }
 seen.fill(0);for(const k of floor)seen[k]=1;
 function point(k){return [ox+(k%w+.5)*S,oy+(Math.floor(k/w)+.5)*S]}
 function snap(x,y){
  x=(x-ox)/S-.5;y=(y-oy)/S-.5;
  let a=Infinity,p;
  for(const k of floor){const b=(k%w-x)**2+(Math.floor(k/w)-y)**2;if(b<a){p=k;a=b;if(a<.25)break}}
  return p;
 }
 const cache=new Map();
 function path(goal){
  if(cache.has(goal))return cache.get(goal);
  let n=1;queue[0]=goal;
  const next=new Int32Array(mask.length);next[goal]=goal;
  for(let j=0;j<n;j++){
   let k=queue[j];
   for(const d of dirs)if(seen[k+d]&&!next[k+d]){next[k+d]=k;queue[n++]=k+d}
  }
  if(cache.size>=12)cache.delete(cache.keys().next().value);
  cache.set(goal,next);return next;
 }
 function clear(a,b,smoke=[]){
  const dx=b[0]-a[0],dy=b[1]-a[1],n=Math.ceil(Math.hypot(dx,dy)/S*1.5);
  for(let i=0;i<n;i++){
   let x=a[0]+dx*i/n,y=a[1]+dy*i/n;
   if(!seen[Math.floor((y-oy)/S)*w+Math.floor((x-ox)/S)]||smoke.some(z=>(x-z.x)**2+(y-z.y)**2<z.r*z.r))return false;
  }
  return true;
 }
 const sites=[M.A,M.routes[2].at(-1),M.B].map(q=>snap(...P(...q)));
 const starts=[M.T,M.CT].map(q=>snap(...P(...q)));
 const spawn=starts.map(start=>Array.from({length:5},(_,i)=>{
  const [x,y]=point(start),a=i*2.4;return snap(x+14*Math.cos(a),y+14*Math.sin(a))
 }));
 const grid={path,point,snap,clear,sites,starts,spawn,S,P};
 grids50.clear();grids50.set(key,grid);return grid;
}
function position50(v,k){
 const p=v.travel?.[k];if(!p||p.length<2)return v.xy[k];
 const progress=Math.min(1,Math.max(0,(performance.now()-v.stamp)/v.interval))*(p.length-1);
 const a=p[Math.floor(progress)],b=p[Math.min(p.length-1,Math.ceil(progress))],f=progress%1;
 return [a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f];
}
function paint50(c,v){
 c.save();
 for(const z of v.zones){
  let g=c.createRadialGradient(z.x,z.y,0,z.x,z.y,z.r);
  g.addColorStop(0,z.fire?'#ff8c22cc':'#d7dfeeee');g.addColorStop(1,z.fire?'#ff481222':'#acbfd877');
  c.fillStyle=g;c.beginPath();c.arc(z.x,z.y,z.r,0,Math.PI*2);c.fill();
 }
 const [x,y]=v.carrier>=0?position50(v,v.carrier):v.bomb;
 c.strokeStyle=v.fuse!=null?'#ff5544':'#ffdd55';c.lineWidth=3;
 c.strokeRect(x-9,y-9,18,18);
 if(v.result==='C4 detonada'){
  const k=Math.min(1,(performance.now()-v.end)/850);
  c.fillStyle='rgba(255,156,56,'+(.85*(1-k))+')';c.beginPath();c.arc(x,y,20+k*130,0,7);c.fill();
 }
 c.restore();
}
function clock50(c,v){
 c.save();c.fillStyle='#090c12ed';c.fillRect(285,5,390,37);
 c.textAlign='center';c.font='bold 18px system-ui';c.fillStyle=v.fuse!=null?'#ff8977':'#ffe472';
 const n=v.fuse??v.time;
 c.fillText(v.result||((v.fuse!=null?'C4  ':'')+Math.floor(n/60)+':'+String(n%60).padStart(2,'0')+'   ·   '+v.label),480,30);
 c.restore();
}
