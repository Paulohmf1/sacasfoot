/* 2.0.6 — reserva das camisas: quando a textura real não abre, a 1 usa o padrão tradicional do clube e as três nunca ficam iguais. A textura real tem sempre prioridade. */
(function(){if(typeof realKit062!=='function'||!window.KIT150)return;
const H={'Náutico':['vertical','#d8101c','#ffffff'],'Operário-PR':['vertical','#151515','#ffffff'],'Avaí':['vertical','#0057a8','#ffffff'],'CRB':['vertical','#d8101c','#ffffff'],'América-MG':['vertical','#00703c','#111111'],'Ponte Preta':['faixa','#ffffff','#111111'],'Criciúma':['duasfaixas','#ffd200','#111111']};
const rgb=x=>{const m=/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(x||'');if(!m)return null;let h=m[1];if(h.length===3)h=[...h].map(c=>c+c).join('');const v=parseInt(h,16);return [v>>16,v>>8&255,v&255]},far=(a,b)=>{a=rgb(a);b=rgb(b);return a&&b?Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]):999};
const plain=m=>!m||m==='lisa'||m==='gola';
/* cor e modelo que aparecem de fato na reserva (mesma regra do kitSvg32) */
const look=k=>{if(!k.k150)return {m:k.model,c:k.c1};const f=k.fb150,b='#'+k.k150[0];return f&&!plain(f.model)?{m:f.model,c:f.c1}:{m:'lisa',c:f&&(b.toUpperCase()==='#FFFFFF'||far(f.c1,b)<=120)?f.c1:b}};
const same=(a,b)=>(plain(a.m)?'':a.m)===(plain(b.m)?'':b.m)&&far(a.c,b.c)<70;
const C=new WeakMap(),r0=realKit062;
function fix(t){const K=[1,2,3].map(n=>r0(t,n));if(K.some(k=>!k))return K;const key=K.map(k=>k.k150?k.k150.join():k.model+k.c1+k.c2).join('|');if(K[0].f206===key)return K;
 const home=H[t.name];if(home){const [model,c1,c2]=home;if(K[0].k150)K[0].fb150={model,c1,c2};else Object.assign(K[0],{model,c1,c2})}
 const L=K.map(look),pal=[baseKit057(t)?.c1,baseKit057(t)?.c2,...K.flatMap(k=>[k.c1,k.c2]),'#1b1d22'].filter(rgb);
 for(const i of [1,2])for(const model of ['peito','v','faixa','mangas']){if(!L.slice(0,i).some(x=>same(x,L[i])))break;const c1=L[i].c,c2=pal.find(x=>far(x,c1)>150)||(far(c1,'#ffffff')>150?'#ffffff':'#1b1d22');if(K[i].k150)K[i].fb150={model,c1,c2};else Object.assign(K[i],{model,c1,c2});L[i]={m:model,c:c1}}
 K[0].f206=key;return K}
realKit062=function(t,n){const k=r0.apply(this,arguments);if(k&&t?.name&&!isCustom062(t))try{fix(t)}catch(e){}return k};
window.KIT206={look,same,H};})();
