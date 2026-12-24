/* 0.76.0 · Atleta sem foto real: em vez de iniciais, aparece a camisa do clube com o número dele. */
let tm076=null,tmKey076='';
function teamOf076(p){if(!fm||!p)return null;const k=(fm.season||0)+':'+(fm.round||0)+':'+(fm.teams?.length||0);if(tmKey076!==k||!tm076){tm076=new Map();try{for(const t of allTeams26())for(const x of t.players)tm076.set(x.id,t)}catch(e){}tmKey076=k}return tm076.get(p.id)||null}
if(typeof marker8==='function'){const mk076=marker8;marker8=function(p,cls='person-photo'){const h=person8(p,cls);if(h)return h;
 try{if(p&&!(typeof customPerson8==='function'&&customPerson8(p))&&typeof page!=='undefined'&&page==='fm'){const t=teamOf076(p);if(t)return '<span class="kit076 '+cls+'" aria-label="'+esc(p.name)+'" title="'+esc(p.name)+'">'+shirt37(t,p,true)+'</span>'}}catch(e){}
 return mk076.apply(this,arguments)}}
