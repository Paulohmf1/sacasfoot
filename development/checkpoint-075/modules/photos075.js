/* 0.75.0 · Fotos: troca as fotos que não abrem (404) por fotos encontradas pelo nome e clube; sem foto, iniciais limpas em vez de imagem quebrada.
   PNG enviado pelo usuário continua tendo prioridade. */
const BAD075=new Set(PHOTO075.bad);
if(typeof person8==='function'){const ph075=person8;person8=function(p,cls='person-photo'){
 try{if(p&&!(typeof customPerson8==='function'&&customPerson8(p))&&!(p.custom8||p.photo8)){const k=String(p.id),u=PHOTO075.photo[k];
  if(u)return '<img class="'+cls+'" src="'+u+'" alt="'+esc(p.name)+'" loading="lazy" onerror="this.hidden=true">';
  if(BAD075.has(k))return null}}catch(e){}
 return ph075.apply(this,arguments)}}
