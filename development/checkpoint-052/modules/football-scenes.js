function footballEvent52(p,kind='sign'){
 if(!p||!fm||fm.unemployed14)return;
 const t=fm.teams[fm.club];
 SacasScenes52.emit({mode:'fm',kind,title:kind==='loan'?'REFORÇO POR EMPRÉSTIMO':'NOVA CONTRATAÇÃO',name:p.name,club:t.name,logo:clubBadge8(t,'s52-logo'),photo:person8(p,'s52-photo'),subtitle:p.role,prop:shirt37(t,p,true),detail:p.num22?'Camisa '+p.num22:'Novo reforço',detailSub:'Apresentação à imprensa'});
}
const sceneCloseDeal52=closeDeal;
closeDeal=function(){
 const id=neg?.id,from=id==null?null:findPlayer(id)?.t.id,club=fm?.club;
 const r=sceneCloseDeal52.apply(this,arguments);
 const x=id==null?null:findPlayer(id);
 if(from!=null&&from!==club&&x?.t.id===club){try{footballEvent52(x.p)}catch(e){console.warn('Cena futebol',e)}}
 return r;
};
const sceneLoan52=loanOffer13;
loanOffer13=function(id,duration){const r=sceneLoan52.apply(this,arguments);if(r===true){try{footballEvent52(findPlayer(id)?.p,'loan')}catch(e){console.warn('Cena empréstimo',e)}}return r};
const fmSceneDraw52=fmDraw;
fmDraw=function(){const r=fmSceneDraw52.apply(this,arguments);if(page==='fm'&&fm&&!fm.half&&!fm.unemployed14&&!fm.challenge&&['Gestão','Elenco','Clube'].includes(ft))SacasScenes52.menu('fm',view);return r};
