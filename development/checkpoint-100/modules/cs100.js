/* 1.0 — CS Manager: ícones do killfeed (desenho próprio), dados de mapa (cover, varado, ponto cego) usados pela IA, e editor de mapas para montar esses dados com o Paulo. */
(function(){
/* ---------- ícones (silhuetas próprias, viradas para a direita, caixa de 14 px de altura) ---------- */
const P={
 'AK-47':[46,'M0 6l8-1.2 2-1.3h20l1-1h15v2.2H33v2.4h-5l-2.4 6.4h-3.2l1.2-6.4h-6l-1 3.2h-3.2V7.2L10 8.4 1 10.4z'],
 'M4A1-S':[46,'M0 5.2l9-1 2-1.4h19l1-1h6v1H46v2H31v1.6h-7l-.6 6.4h-3.2l.6-6.4h-5l-1 3.6h-3V6.4L9 7.4 1 9.4zM14 1.6h8v1.4h-8z'],
 'AWP':[50,'M0 6l9-1 2-1.4h18l1-.8h20v2H31v2h-6l-1.4 4.8h-3.4l1-4.8h-6l-1 2.6h-3V7.6L9 8.6 1 10.4zM14 .4h12v2.4H14z'],
 'Glock-18':[24,'M0 3h22v3.4H10.4l-1.6 7H3.6l1.6-7H0z'],
 'USP-S':[28,'M0 3h20v1h6v1.6h-6v.8H10.4l-1.6 7H3.6l1.6-7H0z'],
 'MAC-10':[28,'M0 4h22v4H14l-1 6h-3.4l1-6H8v3H5V8H0zM22 5h6v1.4h-6z'],
 'MP9':[30,'M0 5l6-1h22v3.4H18l-1.4 6.6h-3.2l1-6.6H9V10H6V7L0 8z'],
 'Rifle':[46,'M0 6l9-1 2-1.4h19l1-1h15v2H31v2h-5l-1 6h-3l.6-6h-6l-1 3h-3V7L9 8 1 10z'],
 'faca':[34,'M0 6h12v3H0zM12 5.4h4v4.2h-4zM16 6c8-3 14-3 18 0-5 2.4-12 3-18 3z']};
const W=f=>f.util?16:(P[f.w]||P.Rifle)[0];
function drawGun(c,name,x,y){const [w,d]=P[name]||P.Rifle;c.save();c.translate(x,y);c.fillStyle='#e9edf2';c.fill(new Path2D(d));c.restore();return x+w}
function drawUtil(c,kind,x,y){c.save();c.translate(x,y);c.fillStyle='#e9edf2';
 if(kind==='he'){c.beginPath();c.arc(8,8,5.6,0,7);c.fill();c.fillRect(6.4,0,3.2,3);c.fillRect(9,.6,5,1.6)}
 else{c.fill(new Path2D('M5 5h6v2l1.4 1.4V14H3.6V8.4L5 7zM6.4 2h3.2v3H6.4z'));c.fillStyle='#ff8a3d';c.fill(new Path2D('M8 0c2 1.2 2.4 2.6 1 3.4C8.4 2.6 7 2.4 8 0z'))}
 c.restore();return x+16}
function drawHS(c,x,y){c.save();c.translate(x,y);c.strokeStyle='#ff5a52';c.fillStyle='#ff5a52';c.lineWidth=1.6;c.beginPath();c.arc(7,7,5,0,7);c.stroke();c.beginPath();c.arc(7,7,1.6,0,7);c.fill();c.beginPath();c.moveTo(7,0);c.lineTo(7,3);c.moveTo(7,11);c.lineTo(7,14);c.moveTo(0,7);c.lineTo(3,7);c.moveTo(11,7);c.lineTo(14,7);c.stroke();c.restore();return x+16}
function drawWB(c,x,y){c.save();c.translate(x,y);c.fillStyle='#9aa4af';for(let r=0;r<3;r++)for(let k=0;k<2;k++)c.fillRect(4+(r%2?2:0)+k*5,1+r*4.4,4,3.4);c.strokeStyle='#ffdc42';c.lineWidth=1.6;c.beginPath();c.moveTo(0,7);c.lineTo(18,7);c.stroke();c.restore();return x+20}
window.KF100={width(f){return W(f)+(f.hs?18:0)+(f.wb?22:0)+6},draw(c,f,x,y){x=f.util?drawUtil(c,f.util,x,y):drawGun(c,f.w,x,y);if(f.wb)x=drawWB(c,x+4,y);if(f.hs)x=drawHS(c,x+4,y);return x}};

/* ---------- dados de mapa: blocos de 8×8 células do radar ---------- */
const T=8,KEY='sacas.mapx100';
window.MAPX_OFFICIAL100=window.MAPX_OFFICIAL100||{};
const local=()=>{try{return JSON.parse(localStorage.getItem(KEY)||'{}')}catch(e){return {}}};
let CACHE={};
function data(map){if(CACHE[map])return CACHE[map];const o=MAPX_OFFICIAL100[map]||{},l=local()[map]||{},src=l.cover||l.wb||l.blind?l:o;
 return CACHE[map]={cover:new Set(src.cover||[]),wb:new Set(src.wb||[]),blind:new Set(src.blind||[]),own:!!(l.cover||l.wb||l.blind)}}
function cell(g,pt){const cx=Math.floor((pt[0]-g.ox)/g.S),cy=Math.floor((pt[1]-g.oy)/g.S);return [cx,cy]}
const tile=(g,cx,cy)=>(cy>>3)*Math.ceil(g.w/T)+(cx>>3);
function autoCover(g,cx,cy){let n=0;for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++){const x=cx+dx,y=cy+dy;if(x<0||y<0||x>=g.w||y>=g.h||!g.floor[y*g.w+x])n++}return n>=7}
window.MAPX100={
 cov(map,g,pt){if(!g?.floor)return 0;const [cx,cy]=cell(g,pt),D=data(map);if(D.cover.size)return D.cover.has(tile(g,cx,cy))?1:0;return autoCover(g,cx,cy)?.6:0},
 hidden(map,g,a,b,range){if(!g?.floor||range<40)return false;const D=data(map);if(!D.blind.size)return false;const ta=tile(g,...cell(g,a)),tb=tile(g,...cell(g,b));return D.blind.has(ta)!==D.blind.has(tb)},
 wall(map,g,a,b,smoke=[]){if(!g?.floor)return false;const D=data(map);if(!D.wb.size)return false;const dx=b[0]-a[0],dy=b[1]-a[1],n=Math.max(1,Math.ceil(Math.hypot(dx,dy)/g.S*1.5));let walls=new Set(),inWall=false;
  for(let i=0;i<=n;i++){const x=a[0]+dx*i/n,y=a[1]+dy*i/n,cx=Math.floor((x-g.ox)/g.S),cy=Math.floor((y-g.oy)/g.S);if(cx<0||cy<0||cx>=g.w||cy>=g.h)return false;if(smoke.some(z=>(x-z.x)**2+(y-z.y)**2<z.r*z.r))return false;
   if(!g.floor[cy*g.w+cx]){const t=tile(g,cx,cy);if(!D.wb.has(t))return false;walls.add(t);inWall=true}}
  return inWall&&walls.size<=2},
 invalidate(){CACHE={}}};

/* ---------- editor ---------- */
const TOOLS=[['cover','Cover','#3b82f6'],['wb','Vara (bala atravessa)','#f97316'],['blind','Ponto cego','#a855f7'],['erase','Borracha','#71717a']];
let ED=null;
function edOpen(map){map=map||Object.keys(MAP34)[0];const g=arena50(map),L=local(),cur=L[map]||{};ED={map,g,tool:'cover',brush:1,cover:new Set(cur.cover||[]),wb:new Set(cur.wb||[]),blind:new Set(cur.blind||[]),down:false};page='mapx100';draw()}
function draw(){if(typeof page==='undefined'||page!=='mapx100'||!view)return;const maps=Object.keys(MAP34);
 view.innerHTML='<section class="mx100"><div class="mxh100"><button class="bk089" onclick="mapx100.exit()">← Voltar</button><div><small>CS MANAGER · EDITOR DE MAPAS</small><h1>'+ED.map+'</h1><p>Marque onde há cover, onde a bala atravessa (só em paredes) e os pontos cegos. A IA usa isso nas partidas. Quando terminar, envie para a equipe: vira o dado oficial do mapa.</p></div></div>'+
 '<div class="mxm100">'+maps.map(k=>'<button class="'+(k===ED.map?'on':'')+'" onclick="mapx100.open(\''+k+'\')">'+k+'</button>').join('')+'</div>'+
 '<div class="mxg100"><div class="mxc100"><canvas id="mxcv100"></canvas></div><div class="mxs100"><h3>Ferramenta</h3>'+TOOLS.map(([k,n,c])=>'<button class="mxt100'+(ED.tool===k?' on':'')+'" style="--c:'+c+'" onclick="mapx100.tool(\''+k+'\')"><i></i>'+n+'</button>').join('')+
 '<h3>Pincel</h3><div class="mxb100">'+[[1,'Fino'],[2,'Médio'],[4,'Grosso']].map(([v,n])=>'<button class="'+(ED.brush===v?'on':'')+'" onclick="mapx100.brush('+v+')">'+n+'</button>').join('')+'</div>'+
 '<p class="mxn100"><b>'+ED.cover.size+'</b> cover · <b>'+ED.wb.size+'</b> varado · <b>'+ED.blind.size+'</b> cego</p><p class="mxl100">Sites e bases aparecem marcados. Cinza claro é chão; preto é parede. "Vara" só pinta parede; cover e ponto cego só pintam chão.</p>'+
 '<button class="go089" onclick="mapx100.save()">Salvar e usar nas minhas partidas</button><button class="mxe100" onclick="mapx100.send()">Enviar para a equipe ⚑</button><button class="mxe100" onclick="mapx100.clear()">Limpar este mapa</button></div></div></section>';
 paint();const cv=document.getElementById('mxcv100');const act=e=>{const r=cv.getBoundingClientRect(),p=e.touches?e.touches[0]:e;const x=(p.clientX-r.left)/r.width*ED.g.w,y=(p.clientY-r.top)/r.height*ED.g.h;mark(Math.floor(x),Math.floor(y))};
 cv.onpointerdown=e=>{ED.down=true;cv.setPointerCapture(e.pointerId);act(e)};cv.onpointermove=e=>{if(ED.down)act(e)};cv.onpointerup=()=>{ED.down=false;const n=document.querySelector('.mxn100');if(n)n.innerHTML='<b>'+ED.cover.size+'</b> cover · <b>'+ED.wb.size+'</b> varado · <b>'+ED.blind.size+'</b> cego'}}
function mark(cx,cy){const g=ED.g,TW=Math.ceil(g.w/T),r=ED.brush-1;for(let dy=-r;dy<=r;dy++)for(let dx=-r;dx<=r;dx++){const tx=(cx>>3)+dx,ty=(cy>>3)+dy;if(tx<0||ty<0||tx>=TW||ty>=Math.ceil(g.h/T))continue;const t=ty*TW+tx;
  let fl=0,wl=0;for(let y=ty*T;y<Math.min(g.h,ty*T+T);y++)for(let x=tx*T;x<Math.min(g.w,tx*T+T);x++)g.floor[y*g.w+x]?fl++:wl++;
  if(ED.tool==='erase'){ED.cover.delete(t);ED.wb.delete(t);ED.blind.delete(t)}else if(ED.tool==='wb'){if(wl>4)ED.wb.add(t)}else if(fl>4){ED[ED.tool].add(t);if(ED.tool==='cover')ED.blind.delete(t);else ED.cover.delete(t)}}paint()}
let BASE=null;
function paint(){const cv=document.getElementById('mxcv100');if(!cv)return;const g=ED.g,K=3;cv.width=g.w*K/1.5|0;cv.height=g.h*K/1.5|0;const c=cv.getContext('2d'),sx=cv.width/g.w,sy=cv.height/g.h;
 if(!BASE||BASE.map!==ED.map){const o=document.createElement('canvas');o.width=g.w;o.height=g.h;const ox=o.getContext('2d'),im=ox.createImageData(g.w,g.h);for(let i=0;i<g.w*g.h;i++){const f=g.floor[i];im.data[i*4]=f?58:10;im.data[i*4+1]=f?60:10;im.data[i*4+2]=f?66:12;im.data[i*4+3]=255}ox.putImageData(im,0,0);BASE={map:ED.map,o}}
 c.imageSmoothingEnabled=false;c.drawImage(BASE.o,0,0,cv.width,cv.height);const TW=Math.ceil(g.w/T);
 for(const [k,,col] of TOOLS.slice(0,3))for(const t of ED[k]){c.fillStyle=col+'88';c.fillRect((t%TW)*T*sx,Math.floor(t/TW)*T*sy,T*sx,T*sy)}
 const lab=(cell,txt,col)=>{const x=(cell%g.w)*sx,y=Math.floor(cell/g.w)*sy;c.fillStyle=col;c.font='900 16px system-ui';c.textAlign='center';c.fillText(txt,x,y+6)};
 try{for(const [u,v2,nm] of (MAP34[ED.map].calls||[])){const [px,py]=g.P(u,v2),x=(px-g.ox)/g.S*sx,y=(py-g.oy)/g.S*sy;c.font='700 11px system-ui';c.textAlign='center';const tw=c.measureText(nm).width;c.fillStyle='#000a';c.fillRect(x-tw/2-3,y-10,tw+6,14);c.fillStyle='#e4e4e7';c.fillText(nm,x,y+1)}}catch(e){}
 lab(g.sites[0],'A','#ffc400');lab(g.sites[2],'B','#ffc400');lab(g.starts[0],'TR','#ff8a7a');lab(g.starts[1],'CT','#7ab8ff')}
function pack(){return {cover:[...ED.cover],wb:[...ED.wb],blind:[...ED.blind]}}
window.mapx100={open:edOpen,tool(k){ED.tool=k;draw()},brush(v){ED.brush=v;draw()},
 save(){const L=local();L[ED.map]=pack();try{localStorage.setItem(KEY,JSON.stringify(L))}catch(e){}MAPX100.invalidate();typeof toast==='function'&&toast('Mapa salvo. Suas partidas já usam estes dados.')},
 clear(){ED.cover.clear();ED.wb.clear();ED.blind.clear();const L=local();delete L[ED.map];try{localStorage.setItem(KEY,JSON.stringify(L))}catch(e){}MAPX100.invalidate();draw()},
 send(){mapx100.save();const p=pack(),enc=a=>a.map(x=>x.toString(36)).join('.');const txt='MAPA '+ED.map+' | cover:'+enc(p.cover)+' | vara:'+enc(p.wb)+' | cego:'+enc(p.blind);
  if(window.fb100){fb100.open('sugestao');setTimeout(()=>{const x=document.getElementById('fbx100');if(x)x.value=txt.slice(0,3990)},40)}},
 exit(){page='es';try{esDraw()}catch(e){try{render()}catch(_){}}}};
/* botão "Mapas" no cabeçalho do CS */
function addBtn(){if(!view)return;const cal=view.querySelector('.circuit067');if(cal&&!view.querySelector('.mxo100'))cal.insertAdjacentHTML('beforebegin','<section class="panel mxo100"><div><b>Editor de mapas</b><span>Marque cover, paredes que a bala atravessa e pontos cegos de cada mapa. A IA usa isso nas partidas.</span></div><button class="primary" onclick="mapx100.open()">Abrir editor</button></section>')}
if(typeof esDraw==='function'){const ed=esDraw;esDraw=function(){const r=ed.apply(this,arguments);try{addBtn()}catch(e){}return r}}
const rd=render;render=function(){const r=rd.apply(this,arguments);try{addBtn();if(page==='mapx100')draw()}catch(e){}return r};
})();
