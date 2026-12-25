/* 1.2 Sacasfoot: fotos livres do Wikimedia Commons (PHOTOS110: 'Nome|Clube') no lugar das da ESPN, que faltam para a maioria. */
(function(){if(typeof footballPhoto54!=='function')return;const P=window.PHOTOS110||{};const cm=f=>'https://commons.wikimedia.org/wiki/Special:FilePath/'+encodeURIComponent(f)+'?width=240';
const old=footballPhoto54;footballPhoto54=function(p){const u=old(p);if(!p)return u;
 if(u&&!/espncdn\.com\/i\/headshots/.test(u)&&validRemote54(u))return u;
 let t=null;try{t=teamOf32(p)}catch(e){}const w=(t&&P[p.name+'|'+t]);return w?cm(w):u};
window.SF120={photo:footballPhoto54};})();
