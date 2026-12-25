/* 1.5 — uniformes reais (1, 2 e 3) de todos os clubes, conforme as predefinições de uniforme da Wikipédia (temporada atual).
   KITS150: nome → [[corCorpo, textura, corBraçoE, texturaE, corBraçoD, texturaD] ou 0 ×3]. As texturas são carregadas direto do Wikimedia Commons, só as que aparecem na tela;
   sem internet, o desenho antigo do clube fica no lugar. Terceira camisa que não existe publicada é montada com as cores do clube. */
(function(){const D=window.KITS150;if(!D||typeof KITS_REAL062!=='object')return;
const ks0=kitSvg32;let n=0;const OLD={...KITS_REAL062};
const BODY='M38 12l-26 14 10 22 12-6v62h52V42l12 6 10-22-26-14c-2 8-10 13-22 13s-20-5-22-13z';
/* endereço direto no Commons: pasta = md5 do nome do arquivo */
function md5(str){function L(k,d){return k<<d|k>>>32-d}function A(k,d){const e=k&2147483648,f=d&2147483648,c=k&1073741824,h=d&1073741824,g=(k&1073741823)+(d&1073741823);return c&h?g^2147483648^e^f:c|h?g&1073741824?g^3221225472^e^f:g^1073741824^e^f:g^e^f}
 const s=unescape(encodeURIComponent(str)),x=[],l=s.length,w=((l+8-(l+8)%64)/64+1)*16;for(let i=0;i<w;i++)x[i]=0;for(let i=0;i<l;i++)x[i>>2]|=s.charCodeAt(i)<<i%4*8;x[l>>2]|=128<<l%4*8;x[w-2]=l<<3;x[w-1]=l>>>29;
 let a=1732584193,b=4023233417,c=2562383102,d=271733878;const R=[7,12,17,22,5,9,14,20,4,11,16,23,6,10,15,21],K=Array.from({length:64},(_,i)=>Math.floor(Math.abs(Math.sin(i+1))*4294967296));
 for(let k=0;k<w;k+=16){let AA=a,BB=b,CC=c,DD=d;for(let i=0;i<64;i++){let f,g;if(i<16){f=b&c|~b&d;g=i}else if(i<32){f=b&d|c&~d;g=(5*i+1)%16}else if(i<48){f=b^c^d;g=(3*i+5)%16}else{f=c^(b|~d);g=7*i%16}const t=d;d=c;c=b;b=A(b,L(A(A(a,f),A(x[k+g],K[i])),R[(i>>4)*4+i%4]));a=t}a=A(a,AA);b=A(b,BB);c=A(c,CC);d=A(d,DD)}
 return [a,b,c,d].map(v=>[0,1,2,3].map(i=>('0'+(v>>>i*8&255).toString(16)).slice(-2)).join('')).join('')}
const uc={};function url(p,t){const f=('Kit_'+p+t+'.png').replace(/ /g,'_');if(uc[f])return uc[f];const h=md5(f);return uc[f]='https://upload.wikimedia.org/wikipedia/commons/'+h[0]+'/'+h.slice(0,2)+'/'+encodeURIComponent(f)}
/* cor dominante da textura: usada no contraste entre os times e na cor do número */
const CK='sacas.kitcor150';let CC={};try{CC=JSON.parse(localStorage.getItem(CK)||'{}')}catch(e){}
const busy=new Set();let tm=0;
function learn(k){const t=k.k150?.[1];if(!t||busy.has(t))return;if(CC[t]){k.c1=CC[t][0];k.c2=CC[t][1];busy.add(t);return}busy.add(t);
 const im=new Image();im.crossOrigin='anonymous';im.onload=()=>{try{const c=document.createElement('canvas');c.width=38;c.height=59;const g=c.getContext('2d',{willReadFrequently:true});g.fillStyle='#'+k.k150[0];g.fillRect(0,0,38,59);g.drawImage(im,0,0,38,59);const px=g.getImageData(4,8,30,46).data,m={};for(let i=0;i<px.length;i+=4){const q=[px[i],px[i+1],px[i+2]].map(v=>Math.round(v/36));const id=q.join();const o=m[id]||(m[id]=[0,0,0,0]);o[0]++;o[1]+=px[i];o[2]+=px[i+1];o[3]+=px[i+2]}
  const S=Object.values(m).sort((a,b)=>b[0]-a[0]),hx=o=>'#'+[1,2,3].map(i=>('0'+Math.round(o[i]/o[0]).toString(16)).slice(-2)).join(''),far=S.find(o=>Math.hypot(...[1,2,3].map(i=>o[i]/o[0]-S[0][i]/S[0][0]))>70)||S[0];CC[t]=[hx(S[0]),hx(far)];k.c1=CC[t][0];k.c2=CC[t][1];clearTimeout(tm);tm=setTimeout(()=>{try{localStorage.setItem(CK,JSON.stringify(CC))}catch(e){}},800)}catch(e){}};im.src=url('body',t)}
kitSvg32=function(k,size){if(!k?.k150)return ks0.apply(this,arguments);learn(k);const id='k150'+(n++),K=k.k150,fb=k.fb150,vec=fb&&fb.model&&fb.model!=='lisa'?ks0(fb,60).replace(/^[\s\S]*?<g clip-path[^>]*>/,'').replace(/<\/g>[\s\S]*$/,''):'';
 const im=(p,t,x,w)=>t?'<image href="'+url(p,t)+'" x="'+x+'" y="13" width="'+w+'" height="88" preserveAspectRatio="none"'+(p==='body'?' onerror="KIT150.off(this)"':' onerror="this.remove()"')+'/>':'';
 return '<svg viewBox="0 0 120 120" width="'+(size||80)+'" class="kit32"><defs><clipPath id="'+id+'"><path d="'+BODY+'"/></clipPath><linearGradient id="'+id+'g" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity=".2"/><stop offset=".32" stop-color="#fff" stop-opacity=".08"/><stop offset=".7" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".24"/></linearGradient></defs><g clip-path="url(#'+id+')"><rect width="36" height="120" fill="#'+K[2]+'"/><rect x="84" width="36" height="120" fill="#'+K[4]+'"/><rect x="35.5" width="49" height="120" fill="#'+K[0]+'"/>'+im('left_arm',K[3],-3,39)+im('right_arm',K[5],84,39)+im('body',K[1],35.5,49)+'<g class="fb150" style="display:none"><rect width="120" height="120" fill="'+(fb?.c1||k.c1)+'"/>'+vec+'</g><rect width="120" height="120" fill="url(#'+id+'g)"/></g><path d="'+BODY+'" fill="none" stroke="#0009" stroke-width="2"/></svg>'};
const lum=c=>typeof light057==='function'?light057(c):120,gen={};
const base=t=>{try{return baseKit057(t)}catch(e){return null}};
function third(a,b){const w=lum(a)>150,z=lum(b)>150;return {model:'mangas',c1:w&&z?'#19232d':lum(a)<60||lum(b)<60?(w||z?'#7c8794':'#ececec'):'#16181c',c2:lum(a)<60?b:a,own150:1}}
function made(t){const G=keyOf(t);if(gen[G])return gen[G];const b=base(t)||{model:'lisa',c1:'#2b3440',c2:'#ffffff'},c1=b.c1,c2=/^#/.test(b.c2)&&String(b.c2).toLowerCase()!==String(c1).toLowerCase()?b.c2:(lum(c1)>150?'#111111':'#ffffff');
 return gen[G]=[{...b,own150:1},{model:b.model==='lisa'?'gola':b.model,c1:c2,c2:c1,own150:1},third(c1,c2)]}
const cache={};
/* homônimos (Liverpool da Inglaterra × do Uruguai): a chave ganha @liga */
function keyOf(t){try{const c=t.league23||fm?.world23?.teams?.find(x=>x.name===t.name)?.league23;if(c&&D[t.name+'@'+c])return t.name+'@'+c;}catch(e){}return t.name}
function kits(t){const K=keyOf(t);if(cache[K])return cache[K];const w=K!==t.name,d=D[K],o=w?[]:OLD[t.name]||[];if(!d)return cache[K]=o.length?[o[0],o[1]||made(t)[1],o[2]||made(t)[2]]:made(t);
 const m=made(t),R=[0,1,2].map(i=>{const a=d[i];if(!a)return null;const fb=o[i]||(i===0?m[0]:null)||{model:'lisa',c1:'#'+a[0],c2:'#'+a[2]},c=CC[a[1]];return {k150:a,fb150:fb,model:'img',season:'atual',c1:c?c[0]:(a[1]&&o[i]?o[i].c1:a[1]&&i===0&&a[0]==='FFFFFF'?m[0].c1:'#'+a[0]),c2:c?c[1]:(o[i]?.c2||'#'+a[2])}});
 if(!R[0])R[0]=m[0];if(!R[1])R[1]=o[1]||m[1];if(!R[2])R[2]=o[2]||third(R[0].c1,R[1].c1);return cache[K]=R}
realKit062=function(t,i){if(isCustom062(t)||!t?.name)return null;return kits(t)[i-1]||null};
kitOptions062=function(t,v){return [1,2,3].map(i=>'<option value="'+i+'" '+(+v===i?'selected':'')+'>Camisa '+i+'</option>').join('')};
kitSource062=function(){return ''};
/* número legível em qualquer estampa */
const sh0=shirt37;shirt37=function(t,p,big){return sh0.apply(this,arguments).replace(/<b style="color:#fff">/,'<b style="color:#fff;text-shadow:0 0 3px #000,0 1px 2px #000">').replace(/<b style="color:#111">/,'<b style="color:#111;text-shadow:0 0 3px #fff,0 0 2px #fff">')};
try{ASSET_SOURCES['uniformes:Wikimedia Commons — texturas dos uniformes (licenças livres; autor e licença na página de cada arquivo)']='https://commons.wikimedia.org/'}catch(e){}
window.KIT150={kits,url,off:el=>{const g=el.closest('g');el.remove();const f=g?.querySelector('.fb150');if(f)f.style.display=''}};})();
