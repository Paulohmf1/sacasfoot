function seriesStar53(m,players){
 if(!m?.won||!Array.isArray(m.kills)||!Array.isArray(m.deaths))return null;
 const rows=players.map((p,i)=>({p,k:m.kills[i]||0,d:m.deaths[i]||0,a:m.assists6?.[i]||0,i})).map(r=>({...r,score:r.k-r.d+r.a*.5}));
 return rows.sort((a,b)=>b.score-a.score||b.k-a.k||a.i-b.i)[0]||null;
}
const oldCollect53=esCollect;
esCollect=function(){
 const m=es?.match,s=es?.csSeries15;
 const end=es?.mode==='cs'&&m?.done&&m.cs15&&s,players=end?esPlayers().slice():[];
 const r=oldCollect53.apply(this,arguments);
 if(end&&es.csSeries15!==s&&m.won&&s.results.filter(x=>x.won).length===2){
  const v=seriesStar53(m,players),t=esOwn();
  if(v)try{SacasScenes52.emit({mode:'cs',kind:'mvp',title:'DESTAQUE DA SÉRIE',name:v.p.name,club:t.name,logo:clubBadge8(t,'s52-logo')||teamVisual(t.name,'s52-logo'),photo:person8(v.p,'s52-photo'),subtitle:'MVP da equipe · '+s.results.filter(x=>x.won).length+'–'+s.results.filter(x=>!x.won).length,detail:v.k+' K / '+v.d+' D / '+v.a+' A',detailSub:'Melhor saldo + ½ assistências do elenco'},!(es.tut57!=null&&!es.tutDone57))}catch(e){console.warn('Cena destaque',e)}
 }
 return r;
};
