async function compressPng8(file){
 if(!file||file.size<24||file.size>8*1024*1024)throw Error('Escolha um PNG de até 8 MB.');
 const head=new Uint8Array(await file.slice(0,24).arrayBuffer()),magic=[137,80,78,71,13,10,26,10];
 if(!magic.every((x,i)=>head[i]===x)||String.fromCharCode(...head.slice(12,16))!=='IHDR')throw Error('O arquivo não é um PNG válido.');
 const dv=new DataView(head.buffer),width=dv.getUint32(16),height=dv.getUint32(20);
 if(!width||!height||width>4096||height>4096||width*height>16777216)throw Error('A imagem deve ter até 4096 × 4096 pixels.');
 const url=URL.createObjectURL(file);
 try{
  const img=await new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=()=>rej(Error('Não foi possível abrir a imagem.'));i.src=url});
  // Keep true aspect ratio and alpha; never enlarge a small original.
  const sizes=[...new Set([Math.min(768,Math.max(width,height)),640,512,448,384,320,256].filter(n=>n<=Math.max(width,height)))];
  for(const size of sizes){
   const scale=Math.min(1,size/Math.max(img.naturalWidth,img.naturalHeight)),canvas=document.createElement('canvas');
   canvas.width=Math.max(1,Math.round(img.naturalWidth*scale));canvas.height=Math.max(1,Math.round(img.naturalHeight*scale));
   const ctx=canvas.getContext('2d');if(!ctx)throw Error('Não foi possível preparar a imagem.');
   ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';ctx.drawImage(img,0,0,canvas.width,canvas.height);
   const png=canvas.toDataURL('image/png');if(isPhoto8(png))return png;
   for(const quality of [.94,.88,.81,.74]){const webp=canvas.toDataURL('image/webp',quality);if(webp.startsWith('data:image/webp;')&&isPhoto8(webp))return webp}
  }
  throw Error('A imagem não cabe no save sem perder muita definição. Envie um retrato PNG mais simples ou recortado.');
 }finally{URL.revokeObjectURL(url)}
}
