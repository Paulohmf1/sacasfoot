/* 0.61: identity-safe portrait refresh, actual events and spatial intelligence. */
const portraitIndex061=new Map(PORTRAITS061.items.filter(x=>x.status==='verified').map(x=>[x.mode+':'+x.key,x]));
const imageFailures061=new Set();
const oldValid061=validRemote54;
validRemote54=function(u){if(oldValid061(u))return true;try{let x=new URL(u);return x.protocol==='https:'&&!x.username&&!x.password&&x.hostname==='us.furia.gg'&&x.pathname.startsWith('/images/teams/cs2/portraits/')&&/\.webp$/i.test(x.pathname)}catch{return false}};
function photoRecord061(p,mode){if(!p||customPerson8(p))return null;let r=portraitIndex061.get(mode+':'+(mode==='fm'?String(p.espn14??''):String(p.name).trim().toLowerCase()));return r&&norm(r.name)===norm(p.name)?r:null}
const previousFootball061=footballPhoto54,previousCS061=csPhoto54,previousPerson061=person8,previousFace061=face,previousPortraitHTML061=portraitHTML54,previousError061=photoError54;
footballPhoto54=function(p){return photoRecord061(p,'fm')?.url||previousFootball061(p)};
csPhoto54=function(n){return portraitIndex061.get('cs:'+String(n).trim().toLowerCase())?.url||previousCS061(n)};
portraitHTML54=function(u,backup,name,cls){
 if(imageFailures061.has(u)){u='';if(!backup)return ''}
 return previousPortraitHTML061(u,backup,name,cls)
};
photoError54=function(img){
 const u=img.getAttribute('src');if(validRemote54(u))imageFailures061.add(u);
 previousError061(img);
 if(img.hidden&&!img.closest?.('.s54-media')){
  const s=document.createElement('span');s.className='s61-missing '+img.className;s.textContent=String(img.alt||'?').split(/\s+/).slice(0,2).map(x=>x[0]||'').join('').toUpperCase();s.title=(img.alt||'Imagem')+' · imagem indisponível';s.setAttribute('aria-label',s.title);img.replaceWith(s);
 }
};
function portraitFrom061(r,cls){return portraitHTML54(r.url,OFFLINE061[r.mode+':'+r.key]||'',r.name,cls)}
person8=function(p,cls='person-photo'){
 if(!p||customPerson8(p))return previousPerson061(p,cls);
 const mode=p.espn14!==undefined||page==='fm'?'fm':page==='es'&&es?.mode==='cs'?'cs':null;
 let r=mode&&photoRecord061(p,mode);return r?portraitFrom061(r,cls):previousPerson061(p,cls)
};
face=function(n,cls='person-photo'){let r=page==='es'&&es?.mode==='cs'?portraitIndex061.get('cs:'+String(n).trim().toLowerCase()):null;return r?portraitFrom061(r,cls):previousFace061(n,cls)};
/* Keep user uploads unmodified and do not create a replacement from another player. */
function footballScene061(kind,title,name,subtitle,detail,detailSub,photo='',auto=true){
 if(!fm||fm.half||fm.challenge||fm.unemployed14||fm.club<0)return false;
 let team=fm.teams[fm.club];return SacasScenes52.emit({mode:'fm',kind,title,name,club:team.name,logo:clubBadge8(team,'s52-logo'),photo,subtitle,detail,detailSub},auto);
}
if(typeof pressAnswer059==='function'){
 const press061=pressAnswer059;pressAnswer059=function(choice){
  let r=press061.apply(this,arguments);if(r&&choice!=='skip'){
   let c=fm.coach059,t=fm.teams[fm.club],answers={confidence:'Conquistar a confiança da torcida.',patience:'Paciência e trabalho.',team:'Responsabilidade de todo o grupo.'};
   footballScene061('press','COLETIVA DE IMPRENSA',c?.name||t.coach,'Posicionamento do treinador',answers[choice],'Resposta registrada',c?customImage8(c.photo,c.name,'s52-photo'):face(t.coach,'s52-photo'));
  }return r
 };
 const transfer061=internationalCommit060;internationalCommit060=function(){let id=international060?.id,ok=transfer061.apply(this,arguments);if(ok&&id!=null){let p=findPlayer(id)?.p;if(p)footballEvent52(p)}return ok};
 const season061=fmSeason;fmSeason=function(){let season=fm?.season,champion=fm&&!fm.challenge&&fm.round===38&&fmTable()[0]?.id===fm.club,team=fm?.teams?.[fm.club]?.name;let r=season061.apply(this,arguments);if(champion&&fm.season!==season)footballScene061('title','CAMPEÃO DA LIGA',team,'Temporada '+season,'Título conquistado','Resultado final do campeonato');return r};
}
if(typeof finish28==='function'){
 const finish061=finish28;finish28=function(){let cs=es?.mode==='cs'&&es.team>=0,prior=cs?circ28().history[0]:null;let r=finish061.apply(this,arguments);
 if(cs){let h=circ28().history[0];if(h&&h!==prior&&h.place===1){let t=esOwn();SacasScenes52.emit({mode:'cs',kind:'title',title:'CAMPEÕES DO TORNEIO',name:t.name,club:t.name,logo:clubBadge8(t,'s52-logo')||teamVisual(t.name,'s52-logo'),subtitle:h.ev,detail:'$ '+money(h.money||0),detailSub:'Premiação simulada'},!(es.tut57!=null&&!es.tutDone57))}}
 return r
 };
}
/* CS: choose the defender by traversable path plus actual kit time, not visual distance. */
function retaker061(grid,guards,cells,side,bomb,loadout,current,progress=0){
 if(guards.includes(current))return current;
 let q=guards.map(i=>({i,eta:routeTicks059(grid,cells[side*5+i],bomb,Math.round((10+i%3)/grid.S))+defuseNeed52(loadout[i])})).filter(x=>Number.isFinite(x.eta)).sort((a,b)=>a.eta-b.eta||a.i-b.i);
 return q[0]?.i??null
}
function fallback061(grid,from,bomb,enemyPts,slot){
 const target=grid.point(bomb);
 const candidates=[...new Set([...(grid.spawn?.flat()||[]),...grid.starts])].map(cell=>{let p=grid.point(cell);return {cell,p,eta:routeTicks059(grid,from,cell,1),exposed:enemyPts.filter(e=>grid.clear(p,e)).length,dist:Math.hypot(p[0]-target[0],p[1]-target[1])}});
 const valid=candidates.filter(x=>Number.isFinite(x.eta));
 valid.sort((a,b)=>(a.exposed-b.exposed)*120+(b.dist-a.dist)*.35+(a.eta-b.eta)*grid.S*.45||a.cell-b.cell);
 return valid[Math.min(slot%3,valid.length-1)]?.cell??from
}
/* Football: the passing decision responds to forward space and individual instructions; modest calibration. */
function passTarget061(m,s,x,from,to,positions,base,pace,width){
 const l=lane059(from,to,positions[1-s]),dir=s===0?1:-1,progress=dir*((to?.x??50)-(from?.x??50));
 const role=x.cover||x.role,open=clamp(1-l.pressure*.16-l.intercept*.3,.15,1);
 const attack=role==='ATA'||role==='MEI',advance=progress>0?(pace===0?.009:.027):.012;
 return base*clamp((1+progress*advance-l.distance*.006+(width===2&&Math.abs((to?.y??50)-50)>18?.18:0)+(attack&&progress>10?.13:0))*open,.10,2.8)
}
if(typeof passWeight059==='function')passWeight059=passTarget061;
