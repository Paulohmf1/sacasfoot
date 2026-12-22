function csScene52(p,kind='sign',auto=true){
 if(!es||es.mode!=='cs'||es.team<0)return;
 const t=esOwn(),line=kind==='lineup';
 const photos=x=>({name:x.name,role:x.role,photo:person8(x,'s52-photo')});
 SacasScenes52.emit({mode:'cs',kind,title:line?'LINE-UP CONFIRMADA':'ROSTER UPDATE',name:p?.name||t.name,club:t.name,logo:clubBadge8(t,'s52-logo')||teamVisual(t.name,'s52-logo'),photo:p?person8(p,'s52-photo'):'',players:line?esPlayers().map(photos):[],subtitle:line?'Nova temporada':p?.role,detail:p?.role||'',detailSub:'Line-up oficial da carreira'},auto&&!(es.tut57!=null&&!es.tutDone57));
}
const chooseScene52=esChoose;
esChoose=function(i){const old=es;const r=chooseScene52.apply(this,arguments);if(es!==old&&es?.mode==='cs'&&es.team>=0){try{csScene52(null,'lineup')}catch(e){console.warn('Cena line-up',e)}}return r};
const signScene52=done46;
done46=function(){const n=N46,slot=n?.slot,old=slot==null?null:esPlayers()[slot];const r=signScene52.apply(this,arguments);const p=slot==null?null:esPlayers()[slot];if(n&&N46===null&&p&&p!==old){try{csScene52(p)}catch(e){console.warn('Cena CS',e)}}return r};
const esSceneDraw52=esDraw;
esDraw=function(){const r=esSceneDraw52.apply(this,arguments);if(page==='es'&&es?.mode==='cs'&&es.team>=0&&!es.match&&['Central','Elenco'].includes(esTab))SacasScenes52.menu('cs',view);return r};
const foundScene52=foundEs8;
foundEs8=function(){const r=foundScene52.apply(this,arguments);if(r===true&&es?.mode==='cs'&&es.team>=0){try{csScene52(null,'lineup')}catch(e){console.warn('Cena organização',e)}}return r};
const freeScene52=signFree31;
signFree31=function(k){const old=es?.mode==='cs'&&es.team>=0?esPlayers().slice():null;const r=freeScene52.apply(this,arguments);if(old){const p=esPlayers().find((p,i)=>p!==old[i]);if(p){try{csScene52(p)}catch(e){console.warn('Cena mercado CS',e)}}}return r};
const swapScene52=answer31;
answer31=function(k,yes){const old=yes&&es?.mode==='cs'&&es.team>=0?esPlayers().slice():null;const r=swapScene52.apply(this,arguments);if(old){const p=esPlayers().find((p,i)=>p!==old[i]);if(p){try{csScene52(p)}catch(e){console.warn('Cena troca CS',e)}}}return r};
