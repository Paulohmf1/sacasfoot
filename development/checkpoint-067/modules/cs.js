/* 0.67: disjoint regional divisions; parallel tournament results share the same rankings. */
function regionalGroups067(){
 let R=table28().map(x=>x.i).slice(12),rank=new Map(R.map((id,i)=>[id,i])),groups=[],left=[];
 const regs=[...new Set(R.map(i=>region055(es.rosters[i])))];
 for(let reg of regs){let ids=R.filter(i=>region055(es.rosters[i])===reg);
  while(ids.length>=16)groups.push({region:reg,field:ids.splice(0,16)});
  // Keep coherent local pools; mixed group only when a full local group cannot be formed.
  if(ids.length>=10&&ids.length%2===0){groups.push({region:reg,field:ids});}else left.push(...ids)
 }
 left.sort((a,b)=>rank.get(a)-rank.get(b));
 while(left.length>16)groups.push({region:'mixed',field:left.splice(0,16)});
 if(left.length){
  if(left.length<6&&groups.length){let g=groups.at(-1);let take=Math.min(8,Math.max(0,g.field.length-6));left.unshift(...g.field.splice(g.field.length-take,take));}
  groups.push({region:new Set(left.map(i=>region055(es.rosters[i]))).size===1?region055(es.rosters[left[0]]):'mixed',field:left});
 }
 return groups.filter(g=>g.field.length>0).map((g,i)=>({...g,band:i+1,field:g.field.sort((a,b)=>rank.get(a)-rank.get(b)),cross:new Set(g.field.map(i=>region055(es.rosters[i]))).size>1}));
}
const oldRegional067=regionalField065;
regionalField065=function(k,user=es.team){if(!is055()||S055[k]?.kind!=='regional')return oldRegional067(k,user);let r=eventRecord055(k);let groups=r?.groups067||regionalGroups067(),g=groups.find(x=>x.field.includes(user));return g?{...g,reg:g.region}:null};
const planBase067=eventPlan055;
eventPlan055=function(k){
 if(!is055()||S055[k]?.kind!=='regional')return planBase067(k);
 let groups=regionalGroups067(),d=groups.find(x=>x.field.includes(es.team))||groups[0];
 return {direct:d?.field||[],groups:[],division:d,regionalGroups:groups};
};
const resolveBase067=resolveField055;
resolveField055=function(k){
 if(!is055()||S055[k]?.kind!=='regional'||eventRecord055(k))return resolveBase067(k);
 let p=eventPlan055(k),r={field:p.direct.slice(),direct:p.direct.slice(),log:[],groups067:p.regionalGroups};es.qual055??={};es.qual055[es.season+':'+k]=r;return r
};
function scheduleRegional067(ids){
 let a=ids.slice();if(a.length%2)a.push(null);let rounds=[];
 for(let r=0;r<Math.min(4,a.length-1);r++){let p=[];for(let j=0;j<a.length/2;j++){let x=a[j],y=a[a.length-1-j];if(x!==null&&y!==null)p.push([x,y])}rounds.push(p);a.splice(1,0,a.pop())}
 return rounds;
}
function regionalTournament067(k,g){
 let T=mkT55(k,g.field,S055[k].name+' · divisão '+g.band);
 T.regional067={band:g.band,region:g.region,cross:g.cross,schedule:scheduleRegional067(g.field)};
 T.pairs=T.regional067.schedule[0]?.map(p=>p.slice())||[];
 return T;
}
const makeBase067=makeEvent055;
makeEvent055=function(k,field,user=es.team){
 let record=eventRecord055(k);
 if(is055()&&S055[k]?.kind==='regional'&&record?.groups067){let g=record.groups067.find(x=>x.field.length===field.length&&x.field.every(i=>field.includes(i)));if(g)return regionalTournament067(k,g)}
 return makeBase067(k,field,user)
};
function regionalStandings067(T){
 let diff=Object.fromEntries(T.ids.map(i=>[i,0]));
 for(let l of T.log){if(l.score){diff[l.a]+=l.score[0]-l.score[1];diff[l.b]+=l.score[1]-l.score[0]}}
 const winRate=i=>T.rec[i].w/Math.max(1,T.rec[i].w+T.rec[i].l);
 return T.ids.slice().sort((a,b)=>winRate(b)-winRate(a)||diff[b]/Math.max(1,T.rec[b].w+T.rec[b].l)-diff[a]/Math.max(1,T.rec[a].w+T.rec[a].l)||T.seed[a]-T.seed[b])
}
const advanceBase067=advance28;
advance28=function(T){
 if(!T.regional067)return advanceBase067(T);
 while(T.round<T.regional067.schedule.length){
  if(T.pairs.some(p=>!p.done&&p.includes(es.team)))return 'wait';
  playOthers28(T);T.round++;T.pairs=(T.regional067.schedule[T.round]||[]).map(p=>p.slice());
 }
 regionalStandings067(T).forEach((i,j)=>T.place[i]=j+1);T.done=true;return 'done'
};
const stageBase067=stageName28;
stageName28=function(T){return T?.regional067?'Liga de acesso · rodada '+Math.min(T.round+1,T.regional067.schedule.length)+'/'+T.regional067.schedule.length:stageBase067(T)};
function parallelRegional067(k,mainField,s=es.season){
 let r=es.qual055?.[s+':'+k];if(!r?.groups067)return null;
 es.regionalHistory067??={};let key=s+':'+k;if(es.regionalHistory067[key])return es.regionalHistory067[key];
 let result={s,k,divisions:[],places:{}};let rank=rank28(),weight=CIRC28[k][1];
 for(let g of r.groups067){if(g.field.some(i=>mainField.includes(i)))continue;
  let T=regionalTournament067(k,g);if(advance28(T)!=='done')throw Error('Divisão paralela incompleta');
  result.divisions.push({band:g.band,region:g.region,standings:T.ids.slice().sort((a,b)=>T.place[a]-T.place[b]).map(i=>({i,place:T.place[i],w:T.rec[i].w,l:T.rec[i].l})),series:T.log.length});
  for(let i of T.ids){let row=prize28(T.place[i]);result.places[i]=T.place[i];if(row){let pts=rank.pts[es.rosters[i].name]??=[];if(!pts.some(x=>x.s===s&&x.ev===S055[k].name))pts.push({s,ev:S055[k].name,pts:Math.round(row[2]*weight)})}}
 }
 es.regionalHistory067[key]=result;return result
}
const rivalWindowBase067=rivalWindow51;
rivalWindow51=function(prev){let extra=es.regionalHistory067?.[prev?.season+':'+prev?.event];return rivalWindowBase067(extra?{...prev,places:{...extra.places,...prev.places}}:prev)};
const finishBase067=finish28;
finish28=function(){let T=es.t28;if(T?.regional067){parallelRegional067(T.ev,T.ids);let h=es.regionalHistory067[es.season+':'+T.ev];if(!h.main){h.main={band:T.regional067.band,standings:regionalStandings067(T).map(i=>({i,place:T.place[i],w:T.rec[i].w,l:T.rec[i].l})),series:T.log.length}}}return finishBase067.apply(this,arguments)};
const missBase067=miss48;
miss48=function(k){if(is055()&&S055[k]?.kind==='regional'){let r=resolveField055(k);if(r.groups067&&!r.field.includes(es.team))parallelRegional067(k,r.field)}return missBase067.apply(this,arguments)};
function regionalPanel067(){
 if(!is055())return '';let k=circ28().next,record=eventRecord055(k),groups=record?.groups067||regionalGroups067(),e=S055[k];
 if(e?.kind!=='regional'&&!Object.keys(es.regionalHistory067||{}).length)return '';
 const name=r=>({americas:'Américas',europe:'Europa',asia:'Ásia e Oceania',mixed:'Inter-regional',unknown:'Região não verificada'}[r]||r);
 let h='<section class="panel circuit067"><div class="bh25"><h3>Circuito de acesso</h3><small>Formato interno simulado</small></div>';
 if(e?.kind==='regional')h+='<div class="divisions067">'+groups.map(g=>'<article class="'+(g.field.includes(es.team)?'own067':'')+'"><b>Divisão '+g.band+' · '+name(g.region)+'</b><small>'+g.field.length+' equipes · até 4 séries MD3</small><p>'+g.field.map(i=>esc(es.rosters[i].name)).join(' · ')+'</p></article>').join('')+'</div>';
 let history=Object.values(es.regionalHistory067||{}).at(-1);if(history)h+='<details><summary>Resultados das divisões paralelas · última etapa</summary>'+history.divisions.map(g=>'<p><b>Divisão '+g.band+'</b> · '+esc(es.rosters[g.standings[0].i].name)+' · '+g.series+' séries</p>').join('')+'</details>';
 return h+'</section>'
}
if(typeof V35!=='undefined'&&V35['Calendário']){let old=V35['Calendário'];V35['Calendário']=function(){let h=old();return regionalPanel067()+h}}
/* Backup validator: expanded CS roster and the three real career slots, including standalone. */
for(let k of ['sacas.05.es.cs.2','sacas.05.es.cs.3','sacas.cs.slot'])if(!SAVE_KEYS7.includes(k))SAVE_KEYS7.push(k);
const backupValue067=validSaveValue7;
validSaveValue7=function(k,v){
 if(k==='sacas.05.es.cs.2'||k==='sacas.05.es.cs.3')return backupValue067('sacas.05.es.cs',v);
 if(k==='sacas.cs.slot')return Number.isInteger(v)&&v>=1&&v<=3;
 return backupValue067(k,v)
};
