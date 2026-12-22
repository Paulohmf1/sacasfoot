// Snapshot captured from repository data branch. Do not overwrite existing career rosters.
function mergePhotoCatalog54(old,next){
 if(!next||typeof next!=='object'||!next.updated||Date.parse(next.updated)<Date.parse(old?.updated||'1970-01-01'))return old;
 // A failed source must not empty the previous catalog; a complete candidate publishes
 // explicit current members while old identity references remain for old saves.
 const football={...old?.football};
 for(const [l,teams] of Object.entries(next.football||{})){
  football[l]={...football[l]};
  for(const [t,players] of Object.entries(teams||{}))football[l][t]={...football[l][t],...players};
 }
 const esports={...old?.esports};
 for(const [mode,players] of Object.entries(next.esports||{}))esports[mode]={...esports[mode],...players};
 return {...old,...next,football,esports,byId:{...old?.byId,...next.byId},crests:{football:{...old?.crests?.football,...next.crests?.football},cs:{...old?.crests?.cs,...next.crests?.cs}}};
}
async function loadPhotos32(){
 // Data branch itself remains untouched; fetch current catalog when online. Never interrupt a match.
 for(const url of ['data/photos.json','https://raw.githubusercontent.com/Paulohmf1/sacasfoot/data/data/photos.json']){
  try{const r=await fetch(url,{cache:'no-store'});if(!r.ok)continue;const next=await r.json();if(!next?.football||!next?.updated)continue;PH32=mergePhotoCatalog54(PH32,next);PHI32=null;
   try{if(page==='fm'&&fm&&!fm.half&&!fm.cup19)fmDraw();else if(page==='es'&&es?.mode==='cs'&&es.team>=0&&!es.match)esDraw()}catch{}
   return
  }catch{}
 }
}
