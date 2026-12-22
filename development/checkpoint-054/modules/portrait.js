// 0.54 — visual identities, separate from simulation and career data.
const PHOTO_LIMIT54=49152;
function validRemote54(u){
 if(typeof u!=='string'||u.length>2048)return false;
 try{const x=new URL(u);return x.protocol==='https:'&&!x.username&&!x.password&&['a.espncdn.com','img-cdn.hltv.org','img.navi.gg','cdn.furia.gg','vitality.gg','cdn.shopify.com','commons.wikimedia.org','upload.wikimedia.org','liquipedia.net','owcdn.net','static.draft5.gg','navi.gg','us.furia.gg','mousesports.com','teamliquid.com','cdn.sanity.io'].includes(x.hostname)}catch{return false}
}
function source54(keys){for(const key of keys){const x=ASSET_SOURCES[key];if(validRemote54(x))return x}return ''}
function backupPhoto54(keys){for(const k of keys){const v=MEDIA[k];if(typeof v==='string'&&/^data:image\/(?:png|webp|jpeg);base64,[A-Za-z0-9+/]+=*$/.test(v))return v}return ''}
function photoError54(img){
 const backup=img.dataset.offline54;
 if(backup&&img.getAttribute('src')!==backup){img.removeAttribute('data-offline54');img.src=backup;return}
 img.hidden=true;img.dispatchEvent(new Event('sacas-photo-missing',{bubbles:true}));
}
function portraitHTML54(u,backup,name,cls){
 const src=validRemote54(u)?u:backup;if(!src)return '';
 return '<img class="'+esc(cls)+'" src="'+esc(src)+'" alt="'+esc(name)+'" decoding="async" referrerpolicy="no-referrer" '+(src!==backup&&backup?'data-offline54="'+esc(backup)+'" ':'')+'onerror="photoError54(this)">';
}
function footballPhoto54(p){
 // Prefer verified stable ID from the refreshed catalog; never substitute a homonym.
 const id=String(p.espn14??'');
 if(/^\d+$/.test(id)&&+id>0){const linked=PH32?.byId?.[id];if(validRemote54(linked))return linked;const rows=idx32()?.get(norm(p.name))||[],team=norm(teamOf32(p)||'');const match=rows.filter(x=>team&&x.team===team);if(match.length===1&&validRemote54(match[0].u))return match[0].u;return 'https://a.espncdn.com/i/headshots/soccer/players/full/'+id+'.png'}
 const list=idx32()?.get(norm(p.name))||[],team=norm(teamOf32(p)||'');
 const matches=list.filter(x=>team&&x.team===team);
 return matches.length===1?matches[0].u:source54(['player:'+p.name]);
}
function originalCs54(n){
 const u=source54(['player:'+n]);
 return u&&/^(https:\/\/img\.navi\.gg\/|https:\/\/cdn\.furia\.gg\/|https:\/\/vitality\.gg\/)/.test(u)?u:'';
}
function csPhoto54(n){
 return [PH32?.esports?.cs?.[n],originalCs54(n),portraits152[n],source54(['player:'+n])].find(validRemote54)||'';
}
const beforePerson54=person8,beforeFace54=face,beforeBadge54=clubBadge8,beforeTeam54=teamVisual,beforeCrest54=crest;
person8=function(p,cls='person-photo'){
 if(!p)return '';
 if(customPerson8(p))return customImage8(p.photo8,p.name,cls);
 const isCs=typeof es!=='undefined'&&es?.mode==='cs'&&typeof page!=='undefined'&&page==='es';
 const isFm=typeof page!=='undefined'&&page==='fm'||p.espn14!==undefined;
 if(!isCs&&!isFm)return beforePerson54(p,cls);
 const keys=[...(p.espn14?['player14:'+p.espn14]:[]),'player:'+p.name];
 return portraitHTML54(isCs?csPhoto54(p.name):footballPhoto54(p),backupPhoto54(keys),p.name,cls);
};
face=function(n,cls='person-photo'){
 if(typeof es!=='undefined'&&es?.mode==='cs'&&typeof page!=='undefined'&&page==='es')return portraitHTML54(csPhoto54(n),backupPhoto54(['player:'+n]),n,cls);
 if(typeof page!=='undefined'&&page==='fm')return portraitHTML54(source54(['player:'+n]),backupPhoto54(['player:'+n]),n,cls);
 return beforeFace54(n,cls);
};
function crestSource54(n,cs){
 const v=cs?PH32?.crests?.cs?.[n]:PH32?.crests?.football?.[n];
 return validRemote54(v)?v:source54(['team:'+n,'crest:'+n])||(cs?badges152[n]:'');
}
function realBadge54(n,cls,cs){return portraitHTML54(crestSource54(n,cs),backupPhoto54(['team:'+n,'crest:'+n]),n,cls)}
clubBadge8=function(t,cls='realcrest'){
 if(!t||t.custom||t.custom8)return beforeBadge54(t,cls);
 return realBadge54(t.name,cls,typeof page!=='undefined'&&page==='es'&&es?.mode==='cs')||beforeBadge54(t,cls);
};
teamVisual=function(n,cls='team-logo'){
 const t=typeof page!=='undefined'&&page==='es'&&es?.mode==='cs'?es?.rosters?.find(t=>t.name===n):typeof page!=='undefined'&&page==='fm'?fm?.teams?.find(t=>t.name===n):null;
 if(t?.custom||t?.custom8)return beforeTeam54(n,cls);
 return realBadge54(n,cls,typeof page!=='undefined'&&page==='es'&&es?.mode==='cs')||beforeTeam54(n,cls);
};
crest=function(n){
 const t=typeof page!=='undefined'&&page==='fm'?fm?.teams?.find(t=>t.name===n):null;
 if(t?.custom||t?.custom8)return beforeCrest54(n);
 return realBadge54(String(n).split(' (')[0],'realcrest',false)||beforeCrest54(n);
};
