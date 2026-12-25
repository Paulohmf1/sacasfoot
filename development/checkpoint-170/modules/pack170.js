/* 1.7 — fotos das ligas de fora: um pacote por liga, baixado só quando a liga aparece na tela (branch "fotos"). Novas ligas entram sem atualizar o jogo. */
(function(){if(typeof person8!=='function')return;const B='https://raw.githubusercontent.com/Paulohmf1/sacasfoot/fotos/',P={},S={};let IX=null,wait=0,redraw=0;
const LG=new Map();let n=0;
function leagueOf(p,id){if(!LG.size&&typeof WORLD23!=='undefined'&&WORLD23)for(const l of WORLD23.leagues)for(const t of l.teams)for(const x of t.players)LG.set(String(x.id),l.code);return LG.get(id)||null}
async function index(){if(IX||wait)return;wait=1;try{const r=await fetch(B+'index.json',{cache:'no-store'});IX=r.ok?await r.json():{}}catch(e){IX=null;setTimeout(()=>wait=0,60000);return}ask.forEach(load);kits()}
/* texturas de uniforme que ainda não vieram dentro do jogo */
async function kits(){if(!IX?.kits||S.kits)return;S.kits=1;try{const r=await fetch(B+'kits.json?v='+IX.kits,{cache:'force-cache'});if(r.ok)Object.assign(window.KITIMG170||(window.KITIMG170={}),await r.json())}catch(e){delete S.kits}}
const ask=new Set();
async function load(c){ask.add(c);if(!IX){index();return}if(S[c]||!IX[c])return;S[c]=1;try{const r=await fetch(B+c+'.json?v='+IX[c],{cache:'force-cache'});if(!r.ok)throw 0;const j=await r.json();Object.assign(P,j);
 clearTimeout(redraw);redraw=setTimeout(()=>{try{if(page==='fm'&&fm&&!fm.half&&!document.querySelector('dialog[open]')&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName||''))fmDraw()}catch(e){}},120)}catch(e){delete S[c]}}
const p0=person8;person8=function(p,cls='person-photo'){const id=p&&p.espn14!=null&&typeof page!=='undefined'&&page==='fm'&&!p.photo8&&!p.custom8?String(p.espn14):'';
 if(id&&!IX&&!wait)index();
 if(id&&!(window.PHOTO170&&PHOTO170[id])){if(P[id])return '<img class="'+esc(cls)+'" src="data:image/webp;base64,'+P[id]+'" alt="'+esc(p.name)+'" onerror="ini086(this)">';const c=leagueOf(p,id);if(c&&!/^bra\./.test(c))load(c)}
 return p0.apply(this,arguments)};
const f0=footballPhoto54;footballPhoto54=function(p){const id=p&&String(p.espn14??'');return id&&P[id]&&typeof page!=='undefined'&&page==='fm'&&!p.photo8?'data:image/webp;base64,'+P[id]:f0.apply(this,arguments)};
window.PACK170={P,load,S};})();
