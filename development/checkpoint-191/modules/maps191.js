/* 1.9.1 — mapas do CS marcados pelo Paulo: cobertura, vara, ponto cego e ângulos que os jogadores seguram. MAPAS191 vem do build (pasta maps/). */
(function(){
const TXT=__MAPAS191__,A={},I=s=>s?s.split('.').map(x=>parseInt(x,36)):[];
for(const t of TXT){const f=t.split('|').map(x=>x.trim()),name=f[0].replace(/^MAPA\s+/,''),o={};for(const x of f.slice(1)){const i=x.indexOf(':');o[x.slice(0,i).trim()]=x.slice(i+1).trim()}
 window.MAPX_OFFICIAL100[name]={cover:I(o.cover),wb:I(o.vara),blind:I(o.cego)};
 A[name]=(o.angulo||'').split(';').filter(Boolean).map(z=>{const [s,...p]=z.split(',');return {s,from:[+p[0],+p[1]],to:[+p[2],+p[3]]}})}
MAPX100.invalidate();
const D=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]),mem=new Map(),CK=new Map();
function list(map,g){if(mem.has(map))return mem.get(map);const S=g.sites.map(g.point),L=(A[map]||[]).map(a=>{const c=g.snap(...a.from),d=S.map(p=>Math.min(D(a.from,p),D(a.to,p)));return {...a,cell:c,at:g.point(c),dir:Math.atan2(a.to[1]-a.from[1],a.to[0]-a.from[0]),zone:d.indexOf(Math.min(...d)),d:Math.min(...d)}});
 /* ângulo de TR só serve de preparação se fica no caminho, antes do bomb; dentro do bomb ele vale para o pós-plant */
 const nx=g.path(g.starts[0]),len=c=>{let n=0;while(nx[c]&&nx[c]!==c&&n<4000){c=nx[c];n++}return n},LS=g.sites.map(len);for(const a of L)a.pre=a.s==='tr'&&len(a.cell)<LS[a.zone]*.88&&D(a.at,S[a.zone])>75;
 mem.set(map,L);return L}
/* equilíbrio CT/TR medido em simulação: vantagem dada ao ataque nos duelos, por mapa */
window.ANG191={bal:{Inferno:-.025,'Dust II':.045,Mirage:.04},bonus:.06,cone:.3,stage:22,on:true,
 at191(map,g,p){return list(map,g).some(x=>D(x.at,p)<10)},
 /* ataque dentro do bomb: a defesa larga o ângulo e vai disputar */
 release:80,breach(v,up,atk,goal){return up.some(i=>D(v.xy[atk*5+i],goal)<this.release)},
 /* parado no ângulo, o boneco olha para onde foi marcado */
 aim(p){const m=typeof es!=='undefined'&&es?.match;if(!this.on||!m||!A[m.map]||!mem.has(m.map))return null;let b=null,q=9;for(const x of mem.get(m.map)){const d=D(x.at,[p.x,p.y]);if(d<q){q=d;b=x}}return b?b.dir:null},
 /* relógio no trecho do topo que menos tapa o mapa */
 clockX(){const m=es.match.map;if(CK.has(m))return CK.get(m);let best=480,q=1e9;try{const g=arena50(m);for(const x of [480,560,400,640,320,240,720]){let n=Math.abs(x-480)/400;for(let y=5;y<40;y+=3)for(let a=x-64;a<=x+64;a+=4){const cx=Math.floor((a-g.ox)/g.S),cy=Math.floor((y-g.oy)/g.S);if(cx>=0&&cy>=0&&cx<g.w&&cy<g.h&&g.floor[cy*g.w+cx])n++}if(n<q){q=n;best=x}}}catch(e){}CK.set(m,best);return best},
 has:map=>!!A[map]?.length,
 /* quem segura qual ângulo neste round: sorteio, para a posição não ser sempre a mesma */
 plan(map,g){if(!this.on||!A[map])return null;const L=list(map,g),sh=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a},o={ct:[[],[],[]],tr:[[],[],[]],used:{}};for(const a of L)if(a.s==='ct'||a.pre)o[a.s][a.zone].push(a);for(const s of ['ct','tr'])o[s]=o[s].map(sh);return o},
 /* célula para o jogador k; cada um pega um ângulo livre da região e fica com ele */
 cell(P,s,k,zone){if(!P)return null;const key=s+zone,U=P.used[key]??=new Map();if(!U.has(k)){if(U.size>=P[s][zone].length)return null;U.set(k,P[s][zone][U.size])}return U.get(k).cell},
 /* pós-plant: ângulos marcados com visão da C4 primeiro, depois as posições calculadas */
 post(map,g,bp,rest){if(!this.on||!A[map])return rest;const L=list(map,g).filter(a=>D(a.at,bp)<170&&D(a.at,bp)>35&&g.clear(a.at,bp)).sort((x,y)=>(y.s==='tr')-(x.s==='tr')),out=[];for(const a of L)if(out.length<3&&out.every(c=>D(g.point(c),a.at)>32))out.push(a.cell);for(const c of rest)if(out.length<5&&out.every(q=>D(g.point(q),g.point(c))>24))out.push(c);return out.length?out:rest},
 /* vantagem de quem está parado no ângulo com o rival dentro da mira */
 hold(map,g,a,b){if(!this.on||!A[map])return 0;for(const x of list(map,g)){if(D(x.at,a)>10)continue;let t=Math.abs(Math.atan2(b[1]-a[1],b[0]-a[0])-x.dir);t=Math.min(t,Math.PI*2-t);if(t<=this.cone)return 1}return 0}};
})();
