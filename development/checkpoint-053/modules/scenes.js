// Career events: only trigger after a real simulated state transition.
function promotedScene53(p){
 const t=fm.teams[fm.club];SacasScenes52.emit({mode:'fm',kind:'academy',title:'DA BASE AO PROFISSIONAL',name:p.name,club:t.name,logo:clubBadge8(t,'s52-logo'),photo:person8(p,'s52-photo'),subtitle:p.role,prop:shirt37(t,p,true),detail:p.num22?'Camisa '+p.num22:'Novo profissional',detailSub:(p.age13??'—')+' anos · promoção confirmada'});
}
const oldPromote53=promote13;
promote13=function(id){const r=oldPromote53.apply(this,arguments);if(r===true){const p=own().find(p=>p.id===id);if(p)try{promotedScene53(p)}catch(e){console.warn('Cena promoção',e)}}return r};
