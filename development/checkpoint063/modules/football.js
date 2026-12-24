/* 0.63 – a slot is a tactical assignment, not a player's natural position. Coordinates use the existing portrait pitch convention. */
const BASE_FORMS063=Object.keys(SHAPE056);
const EXTRA_FORMS063={
 '4-3-2-1':[['GOL'],['LE','ZAG','ZAG','LD'],['MC','VOL','MC'],['MEI','MEI'],['CA']],
 '3-4-1-2':[['GOL'],['ZAG','ZAG','ZAG'],['ME','VOL','MC','MD'],['MEI'],['CA','CA']],
 '3-6-1':[['GOL'],['ZAG','ZAG','ZAG'],['VOL','VOL'],['ME','MC','MEI','MD'],['CA']],
 '4-1-2-3':[['GOL'],['LE','ZAG','ZAG','LD'],['VOL'],['MC','MEI'],['PE','CA','PD']]
};
Object.assign(SHAPE056,EXTRA_FORMS063);BASE_FORMS063.push(...Object.keys(EXTRA_FORMS063));
const VARIANTS063=['Equilibrada','Ofensiva','Defensiva'];
function splitForm063(f){let [base,v]=String(f||'4-4-2').split(' · ');return [BASE_FORMS063.includes(base)?base:'4-4-2',VARIANTS063.includes(v)?v:'Equilibrada']}
function formKey063(base,v){return v==='Equilibrada'?base:base+' · '+v}
for(const base of BASE_FORMS063)for(const v of VARIANTS063){
 let key=formKey063(base,v),rows=SHAPE056[base].map(r=>r.slice());
 if(v==='Ofensiva')rows=rows.map(r=>r.map(s=>({VOL:'MC',MC:'MEI',ME:'PE',MD:'PD'})[s]||s));
 if(v==='Defensiva')rows=rows.map(r=>r.map(s=>({MEI:'MC',MC:'VOL',PE:'ME',PD:'MD'})[s]||s));
 SHAPE056[key]=rows;let group=rows.flat().map(s=>GROUP40[s]);
 formations[key]=roles.map(r=>group.filter(g=>g===r).length);
 // Legacy display code still expects conventional group counts.
 let d=formations[key][1],mid=formations[key][2],a=formations[key][3];
 SHAPES24[key]=[d,[mid],a];BLURB24[key]=v+' — '+base;
}
const ROLE_Y063={GOL:92,ZAG:75,LE:73,LD:73,VOL:60,MC:49,MEI:36,ME:48,MD:48,PE:20,PD:20,CA:15};
const baseDepth063=(s,v)=>s==='GOL'?92:clamp(ROLE_Y063[s]+(v==='Ofensiva'?-4:v==='Defensiva'?5:0),9,83);
formationSlots056=function(f){
 let [b,v]=splitForm063(f),rows=SHAPE056[formKey063(b,v)],all=[];
 for(let row of rows)row.forEach((s,j)=>{
  let x=row.length===1?50:Math.round(14+j*72/(row.length-1));
  if(['LE','ME','PE'].includes(s))x=14;
  if(['LD','MD','PD'].includes(s))x=86;
  let y=baseDepth063(s,v);
  // Avoid identical positions when more than one line has the same role.
  while(all.some(q=>Math.hypot(q.x-x,q.y-y)<9)){y=clamp(y-10,8,83);if(all.some(q=>Math.hypot(q.x-x,q.y-y)<9)&&y<=8){x=clamp(x+12,9,91);break}}
  all.push({s,x,y});
 });return all;
};
function roleAt063(x,y){if(y>=86)return 'GOL';if(y>=68)return x<29?'LE':x>71?'LD':'ZAG';if(y>=55)return x<27?'ME':x>73?'MD':'VOL';if(y>=42)return x<27?'ME':x>73?'MD':'MC';if(y>=30)return x<27?'ME':x>73?'MD':'MEI';return x<30?'PE':x>70?'PD':'CA'}
const validPoint063=q=>q&&Number.isFinite(q.x)&&Number.isFinite(q.y)&&q.x>=0&&q.x<=100&&q.y>=0&&q.y<=100;
const copy063=o=>JSON.parse(JSON.stringify(o));
const legacyFit063=fit40, legacyAssign063=slotAssignment056;
function alignPoints063(){
 if(!fm?.line||!fm.teams?.[fm.club])return {};
 let st=starters(),P=fm.pos30||(fm.pos30={});
 const old=st.some(p=>!validPoint063(P[p.id])||!validPos056(P[p.id].s));
 if(old){let list=legacyAssign063(st,fm.formation,false);for(let {slot:s,player:p} of list)if(p){
  let q=P[p.id];if(!validPoint063(q))P[p.id]={...s};
  else if(!validPos056(q.s))P[p.id]={x:q.x,y:q.y,s:fm.manual30?roleAt063(q.x,q.y):s.s};
 }}
 return P;
}
function ownFit063(xi,f,ai){return !ai&&fm?.teams?.[fm.club]&&xi.every(p=>fm.line.includes(p.id)&&own().some(q=>q===p||q.id===p.id))}
fit40=function(xi,f,ai){if(!ownFit063(xi,f,ai))return legacyFit063(xi,f,ai);let P=alignPoints063();return Object.fromEntries(xi.map(p=>{let s=P[p.id]?.s||pos40(p);return [p.id,[s,fitNatural056(p,s)]]}))};
function syncOrders063(P=fm.pos30){let O=fm.half?fm.half.orders53||(fm.half.orders53={}):fm.orders063||(fm.orders063={});for(let id of Object.keys(O))if(!fm.line.includes(Number(id))||!orderOptions057(P[id]?.s||'GOL').includes(O[id]))delete O[id]}
apply30=function(){
 if(!fm?.line)return;let P=alignPoints063(),st=starters();for(let id of Object.keys(P))if(!fm.line.includes(Number(id)))delete P[id];
 const keep=st.find(p=>P[p.id]?.s==='GOL'&&positionList056(p).includes('GOL'))||st.find(p=>P[p.id]?.s==='GOL')||st.find(p=>positionList056(p).includes('GOL'))||st[0];
 if(keep&&P[keep.id]?.s!=='GOL')P[keep.id]={x:50,y:92,s:'GOL'};
 for(let p of st){let q=P[p.id];if(!q)continue;if(p!==keep&&q.s==='GOL'){q.y=75;q.s=roleAt063(q.x,q.y)}let g=GROUP40[q.s];if(g===p.role)delete p.cover;else p.cover=g}
 for(let p of own())if(!fm.line.includes(p.id))delete p.cover;fm.f40=fit40(st,fm.formation,false);syncOrders063(P);
};
layout30=function(){let S=formationSlots056(fm.formation),L=assign056(S,starters(),tacticalScore056);fm.pos30=Object.fromEntries(L.flatMap((p,i)=>p?[[p.id,{...S[i]}]]:[]));fm.custom063=false;apply30()};
const prevAuto063=fmAuto;
fmAuto=function(){if(!fm?.manual30||A30||!fm.line?.length)return prevAuto063.apply(this,arguments);
 let P=copy063(alignPoints063()),line=fm.line.slice(),pool=own().filter(p=>!unavailable(p));if(line.length!==11||pool.length<11)return prevAuto063.apply(this,arguments);
 let keep=new Set(line.filter(id=>pool.some(p=>p.id===id)));
 for(let i=0;i<line.length;i++){let id=line[i];if(keep.has(id))continue;let slot=P[id]||{x:50,y:49,s:'MC'},p=pool.filter(p=>!keep.has(p.id)).sort((a,b)=>tacticalScore056(slot,b)-tacticalScore056(slot,a))[0];if(!p)continue;line[i]=p.id;keep.add(p.id);P[p.id]=slot;delete P[id];if(fm.orders063?.[id]!=null){fm.orders063[p.id]=fm.orders063[id];delete fm.orders063[id]}}
 fm.line=line;fm.pos30=P;apply30();
};
function formationControls063(f,where){let [base,v]=splitForm063(f),fn=where==='prep'?'prepFormChoice063':'boardFormChoice063';return '<div class="formcontrols063"><label>Esquema<select aria-label="Esquema" onchange="'+fn+'(this.value,\''+v+'\')">'+BASE_FORMS063.map(x=>'<option '+(x===base?'selected':'')+'>'+esc(x)+'</option>').join('')+'</select></label><div class="variants063">'+VARIANTS063.map(x=>'<button type="button" class="'+(v===x?'on063':'')+'" onclick="'+fn+'(\''+base+'\',\''+x+'\')">'+x+'</button>').join('')+'</div></div>'}
function setStyle063(v,t){t.style=v==='Ofensiva'?'Ataque':v==='Defensiva'?'Defesa':'Equilíbrio';let p=t.plan||fmPlan6();p.press=v==='Ofensiva'?2:v==='Defensiva'?0:1;p.pace=v==='Ofensiva'?2:v==='Defensiva'?0:1;t.tactic19=''}
function boardFormChoice063(b,v){setStyle063(v,fm);setFormation24(formKey063(b,v))}
const lastSetForm063=setFormation24;setFormation24=function(f){if(!SHAPE056[f])return;fm.custom063=false;return lastSetForm063(f)};
const actBase063=act30;
act30=function(a,b,pt){
 let P=alignPoints063(),p=own().find(x=>x.id===a);
 if(pt&&P[a]&&p){if(fm.half&&(fm.half.red.includes(a)||fm.half.hurt.includes(a)))return;
  let x=clamp(Math.round(pt.x),9,91),y=clamp(Math.round(pt.y),8,95),s=roleAt063(x,y);
  if((P[a].s==='GOL')!==(s==='GOL')){toast30('O goleiro deve permanecer na área do gol; troque atletas para mudar o goleiro.');return done30()}
  P[a]={x,y,s};fm.manual30=true;fm.custom063=true;apply30();toast30(p.name+' agora joga como '+s+'.');return done30()
 }
 let prev=fm.line.slice(),old=copy063(P),ord=copy063(fm.half?.orders53||fm.orders063||{}),res=actBase063(a,b,pt);
 if(fm?.line&&prev.length===fm.line.length){let gone=prev.find(id=>!fm.line.includes(id)),added=fm.line.find(id=>!prev.includes(id));if(gone!=null&&added!=null){let O=fm.half?fm.half.orders53:fm.orders063;if(O&&orderOptions057(P[added]?.s||'GOL').includes(ord[gone])){O[added]=ord[gone];fmSave()}}}
 return res;
};
const oldSub063=subIn;subIn=function(id,other){let m=fm.half,v=m?.orders53?.[id];oldSub063(id,other);if(m&&fm.line.includes(other)&&!fm.line.includes(id)&&orderOptions057(fm.pos30?.[other]?.s||'GOL').includes(v)){m.orders53??={};m.orders53[other]=v;delete m.orders53[id]}};
function prepSlots063(a=PRE057){return a?.slots063||formationSlots056(a?.formation||fm.formation)}
const priorPreview063=matchPreview057;
matchPreview057=function(kind,quick){let ok=priorPreview063(kind,quick);if(!ok)return ok;let P=alignPoints063(),line=fm.line.slice(),slots=line.map(id=>P[id]).filter(validPoint063);
 if(slots.length===11){let available=own().filter(p=>!unavailable(p)),used=new Set();PRE057.slots063=copy063(slots);PRE057.line=line.map((id,i)=>{let p=available.find(p=>p.id===id&&!used.has(id))||available.filter(p=>!used.has(p.id)&&!line.includes(p.id)).sort((a,b)=>tacticalScore056(slots[i],b)-tacticalScore056(slots[i],a))[0];if(p)used.add(p.id);return p?.id??null})}
 PRE057.custom063=!!fm.custom063;PRE057.activePreset063=fm.activePreset063;PRE057.orders={...fm.orders063};PRE057.tactic19=fm.tactic19||'';PRE057.mark063=PRE057.plan.press;return ok
};
prepSlot057=i=>prepSlots063()[i]?.s||'MEI';
prepAuto057=function(){if(!PRE057)return;let S=prepSlots063();PRE057.line=assign056(S,own().filter(p=>!unavailable(p)),tacticalScore056).map(p=>p?.id??null);PRE057.orders={};renderPrep057()};
prepForm057=function(f){if(!SHAPE056[f])return;PRE057.formation=f;PRE057.slots063=formationSlots056(f);PRE057.custom063=false;prepAuto057()};
function prepStyle063(v){let a=PRE057;if(!a)return;a.tactic19='';if(v==='Contra-ataque'){a.style='Defesa';a.tactic19=v;a.plan.pace=2;a.plan.width=2}else if(v==='Toque de bola'){a.style='Equilíbrio';a.tactic19=v;a.plan.pace=0;a.plan.width=0}else if(['Defesa','Equilíbrio','Ataque'].includes(v))a.style=v;renderPrep057()}
function prepFormChoice063(b,v){setStyle063(v,PRE057);PRE057.mark063=PRE057.plan.press;prepForm057(formKey063(b,v))}
function prepMove063(i,x,y){if(!PRE057||!PRE057.line[i])return false;let S=prepSlots063();x=clamp(Math.round(x),9,91);y=clamp(Math.round(y),8,95);let s=roleAt063(x,y);if((S[i].s==='GOL')!==(s==='GOL'))return false;PRE057.slots063=copy063(S);PRE057.slots063[i]={s,x,y};PRE057.custom063=true;let id=PRE057.line[i];if(!orderOptions057(s).includes(PRE057.orders[id]))delete PRE057.orders[id];renderPrep057();return true}
function prepEmpty063(e){if(e.target.closest('.pitchslot058'))return;e.preventDefault();let r=e.currentTarget.getBoundingClientRect(),id=e.type==='drop'?e.dataTransfer.getData('text/plain'):String(PRE057.line[PRE057.focus058??0]),i=PRE057.line.findIndex(x=>String(x)===id);if(i>=0)prepMove063(i,(e.clientX-r.left)/r.width*100,(e.clientY-r.top)/r.height*100)}
const oldPrepPlayer063=prepPlayer057;prepPlayer057=function(i,id){let a=PRE057,prev=a.line.slice(),old=a.orders[prev[i]];oldPrepPlayer063(i,id);if(a.line[i]!==prev[i]&&!a.line.includes(prev[i])){delete a.orders[prev[i]];if(orderOptions057(prepSlot057(i)).includes(old))a.orders[a.line[i]]=old;renderPrep057()}};
const confirmBase063=confirmPrep057;confirmPrep057=function(){if(!prepReady057())return false;fm.tactic19=PRE057.tactic19||'';fm.activePreset063=PRE057.activePreset063;PRE057.plan.press=PRE057.mark063??PRE057.plan.press;return confirmBase063()};
const oldPlan063=prepPlan057;prepPlan057=function(k,v){oldPlan063(k,v);if(k==='press')PRE057.mark063=Number(v)};
/* Per-career tactical presets. Snapshot slot order, assigned athlete, individual slot instruction and role references. */
function tacticState063(prep=false){
 let a=prep?PRE057:null,L=a?a.line:fm.line,P=a?prepSlots063(a):L.map(id=>alignPoints063()[id]),O=a?a.orders:fm.half?.orders53||fm.orders063||{},roles=a?a.roles:roles22();
 return {formation:a?a.formation:fm.formation,custom:!!(a?a.custom063:fm.custom063),style:a?a.style:fm.style,tactic:a?a.tactic19:fm.tactic19||'',plan:{...(a?a.plan:fmPlan6()),...(a?{press:a.mark063??a.plan.press}:{})},slots:L.map((id,i)=>({...P[i],id,order:O[id]||0})),roles:Object.fromEntries(Object.entries(roles).map(([k,id])=>[k,L.indexOf(id)]))};
}
function presets063(){let f=fm.cup19?.real||fm;if(!Array.isArray(f.presets063))f.presets063=[];f.presets063=f.presets063.filter(p=>validPreset063(p)&&typeof p.key==='string'&&/^t[a-z0-9]+$/i.test(p.key)&&typeof p.name==='string');return f.presets063}
function validPreset063(p){return p&&SHAPE056[p.formation]&&p.slots?.length===11&&p.slots.every(s=>validPoint063(s)&&validPos056(s.s))&&p.slots.filter(s=>s.s==='GOL').length===1}
function storePreset063(name,prep=false,key=null){let state=tacticState063(prep);if(!validPreset063(state))return false;let list=presets063(),entry=key&&list.find(p=>p.key===key),nm=String(name||'').trim().slice(0,48);if(!nm)nm=entry?.name||('Formação '+(list.reduce((m,p)=>Math.max(m,Number(/^Formação (\d+)$/.exec(p.name)?.[1]||0)),0)+1));let k=entry?.key||('t'+Date.now().toString(36)+Math.random().toString(36).slice(2,8));let obj={...copy063(state),name:nm,key:k};if(entry)list[list.indexOf(entry)]=obj;else list.push(obj);if(prep)PRE057.activePreset063=k;else fm.activePreset063=k;fmSave();return k}
function renamePreset063(k,name){let p=presets063().find(x=>x.key===k),n=String(name||'').trim().slice(0,48);if(!p||!n)return false;p.name=n;fmSave();return true}
function loadPreset063(k,prep=false){
 let p=presets063().find(x=>x.key===k);if(!validPreset063(p))return false;if(fm.half&&!prep)return false;
 let pool=own().filter(x=>!unavailable(x)),used=new Set(),L=p.slots.map(s=>{let q=pool.find(x=>x.id===s.id&&!used.has(x.id));if(q)used.add(q.id);return q?.id??null});
 for(let i=0;i<L.length;i++)if(L[i]===null){let q=pool.filter(x=>!used.has(x.id)).sort((a,b)=>tacticalScore056(p.slots[i],b)-tacticalScore056(p.slots[i],a))[0];if(!q)return false;L[i]=q.id;used.add(q.id)}
 let S=p.slots.map(({s,x,y})=>({s,x,y})),O=Object.fromEntries(p.slots.flatMap((s,i)=>orderOptions057(s.s).includes(s.order)?[[L[i],s.order]]:[])),R=Object.fromEntries(Object.entries(p.roles||{}).map(([k,i])=>[k,L[i]??null]));
 if(prep){Object.assign(PRE057,{formation:p.formation,custom063:p.custom,style:p.style,tactic19:p.tactic,plan:copy063(p.plan),mark063:p.plan.press,slots063:S,line:L,orders:O,roles:R});}
 else{Object.assign(fm,{formation:p.formation,custom063:p.custom,style:p.style,tactic19:p.tactic,plan6:copy063(p.plan),line:L,manual30:true,pos30:Object.fromEntries(L.map((id,i)=>[id,S[i]])),orders063:O,roles22:R});apply30()}
 if(prep)PRE057.activePreset063=k;else fm.activePreset063=k;fmSave();return true
}
function presetAction063(action,k,prep){let p=presets063().find(x=>x.key===k),refresh=()=>prep?renderPrep057():fm.half?live():fmDraw();
 if(action==='new'){let n=prompt('Nome da tática (opcional)','');if(n===null)return;storePreset063(n,prep)}
 else if(action==='load'){if(!loadPreset063(k,prep))return alert('Tática indisponível: confira os atletas.')}
 else if(action==='rename'){let n=prompt('Novo nome da tática',p.name);if(n===null)return;renamePreset063(k,n)}
 else if(action==='replace'){if(!confirm('Atualizar '+p.name+' com as configurações atuais?'))return;storePreset063(p.name,prep,k)}
 else if(action==='copy'){let q=copy063(p);q.key='t'+Date.now().toString(36)+Math.random().toString(36).slice(2,8);q.name=(q.name+' (cópia)').slice(0,48);presets063().push(q);fmSave()}
 else if(action==='delete'){if(!confirm('Excluir a tática '+p.name+'?'))return;presets063().splice(presets063().indexOf(p),1);if(fm.activePreset063===k)delete fm.activePreset063;fmSave()}refresh()
}
function presetPanel063(prep){
 let list=presets063(),active=list.find(p=>p.key===(prep?PRE057.activePreset063:fm.activePreset063)),cur=tacticState063(prep),dirty=active&&JSON.stringify(cur)!==JSON.stringify(Object.fromEntries(Object.keys(cur).map(k=>[k,active[k]])));
 let btn=(label,act,k='',disabled=false)=>'<button type="button" '+(disabled?'disabled ':'')+'onclick="presetAction063(\''+act+'\',\''+k+'\','+prep+')">'+label+'</button>';
 return '<section class="presets063"><header><div><h3>Táticas salvas</h3><small>'+ (active?esc(active.name)+(dirty?' · alterações não salvas':' · ativa'):'Salve e reutilize seus esquemas.')+'</small></div>'+btn('Salvar nova','new','',!!fm.half)+'</header>'+list.map(p=>'<article class="'+(p===active?'active063':'')+'"><div><b>'+esc(p.name)+'</b><small>'+esc(p.formation)+(p.custom?' · personalizada':'')+'</small></div><div>'+btn('Aplicar','load',p.key,!!fm.half)+btn('Renomear','rename',p.key)+btn('Atualizar','replace',p.key,!!fm.half)+btn('Duplicar','copy',p.key)+btn('Excluir','delete',p.key)+'</div></article>').join('')+'</section>'
}
const oldBoard063=board30;board30=function(liveMode){
 let h=oldBoard063(liveMode);h=h.replace(/<details class="fd30">[\s\S]*?<\/details>/,formationControls063(fm.formation,'board')).replace(/<button class="fchip30"[^>]*>[\s\S]*?<\/button>/,'<span class="fchip30">'+esc(fm.formation)+'</span>').replace('🤖 ','');
 if(!liveMode){h=h.replace('</section>',presetPanel063(false)+'</section>');h=h.replace('<span class="sb30">', '<span class="sb30">'+(fm.custom063?'Personalizada · ':'') )}
 return h
};
const oldTactic063=tactic;tactic=function(){let h=oldTactic063();if(!fm.half)h+='<div class="individual063"><h3>Instruções individuais</h3>'+starters().filter(p=>fm.pos30?.[p.id]?.s!=='GOL').map(p=>orderRow057(p,slotFor057(p),fm.orders063?.[p.id]||0,'boardOrder063')).join('')+'</div>';return h};
function boardOrder063(id,value){if(!fm.line.includes(Number(id))||!orderOptions057(fm.pos30?.[id]?.s).includes(Number(value)))return;fm.orders063??={};fm.orders063[id]=Number(value);fmSave();fmDraw()}
/* League navigation grouped by country code; standings retain actual simulated tiebreaks. */
const REGIONS063={bra:'América do Sul',arg:'América do Sul',chi:'América do Sul',col:'América do Sul',uru:'América do Sul',per:'América do Sul',ecu:'América do Sul',par:'América do Sul',bol:'América do Sul',ven:'América do Sul',usa:'América do Norte',mex:'América do Norte',can:'América do Norte',crc:'América do Norte',eng:'Europa',esp:'Europa',ger:'Europa',ita:'Europa',fra:'Europa',por:'Europa',ned:'Europa',bel:'Europa',sco:'Europa',tur:'Europa',gre:'Europa',aut:'Europa',sui:'Europa',den:'Europa',nor:'Europa',swe:'Europa',pol:'Europa',ukr:'Europa',rus:'Europa',rou:'Europa',cze:'Europa',srb:'Europa',cro:'Europa',jpn:'Ásia',kor:'Ásia',chn:'Ásia',ksa:'Ásia',aus:'Oceania',ind:'Ásia',qat:'Ásia',uae:'Ásia',rsa:'África',egy:'África'};
let leagueRegion063='',leagueQuery063='';
const oldWorldPanel063=worldPanel059;
function leagueRegionOf063(l){return l.continent||REGIONS063[l.code.split('.')[0]]||'Outras ligas'}
function leagueChoose063(code){worldChoice059=code;fm.leagueChoice063=code;fmSave();fmDraw()}
function filterLeague063(txt){leagueQuery063=txt;let root=document.querySelector('.leagueList063');if(root)root.querySelectorAll('button[data-league]').forEach(b=>b.hidden=!norm(b.textContent).includes(norm(txt)))}
worldPanel059=function(){
 if(!fm.world059||!Object.keys(fm.world059.leagues).length)return oldWorldPanel063();
 let leagues=Object.values(fm.world059.leagues),l=leagues.find(x=>x.code===fm.leagueChoice063)||leagues.find(x=>x.code===worldChoice059)||leagues[0],regions=[...new Set(leagues.map(leagueRegionOf063))].sort();
 if(!regions.includes(leagueRegion063))leagueRegion063=leagueRegionOf063(l);
 let h='<section class="hub059 league063"><h3>Ligas do mundo</h3><div class="regions063">'+regions.map(r=>'<button class="'+(r===leagueRegion063?'on063':'')+'" onclick="leagueRegion063=\''+esc(r)+'\';leagueQuery063=\'\';fmDraw()">'+esc(r)+'</button>').join('')+'</div><input aria-label="Pesquisar liga" placeholder="Pesquisar liga" value="'+esc(leagueQuery063)+'" oninput="filterLeague063(this.value)"><div class="leagueList063">'+leagues.filter(x=>leagueRegionOf063(x)===leagueRegion063).sort((a,b)=>a.name.localeCompare(b.name)).map(x=>'<button data-league="'+esc(x.code)+'" class="'+(x===l?'on063':'')+'" '+(!norm(x.name).includes(norm(leagueQuery063))?'hidden ':'')+'onclick="leagueChoose063(this.dataset.league)">'+esc(x.name)+'</button>').join('')+'</div><h3>'+esc(l.name)+'</h3><p>Rodada '+l.round+'/'+rr059(l.teams.length).length+(l.lastChampion?' · Último campeão: '+esc(l.lastChampion):'')+'</p>';
 return h+'<div class="tablewrap"><table class="rank063"><thead><tr><th>#</th><th>Clube</th><th>J</th><th>V</th><th>E</th><th>D</th><th>GP</th><th>GC</th><th>SG</th><th>PTS</th></tr></thead><tbody>'+rankBackground059(l).map((t,i)=>'<tr><td>'+(i+1)+'º</td><td>'+(/^https:\/\//.test(t.logo||'')?'<img class="worldcrest059" src="'+esc(t.logo)+'" alt="" loading="lazy" referrerpolicy="no-referrer">':'')+esc(t.name)+'</td><td>'+t.j+'</td><td>'+t.w+'</td><td>'+t.d+'</td><td>'+t.l+'</td><td>'+t.gf+'</td><td>'+t.ga+'</td><td>'+signed(t.gf-t.ga)+'</td><td><b>'+t.pts+'</b></td></tr>').join('')+'</tbody></table></div><small>Classificações simuladas na carreira; regulamentos paralelos simplificados.</small></section>'
};
/* Match the in-house CS save-card language without changing original storage keys or slot operations. */
slotList=function(){return '<section class="svw49 footballSaves063"><div class="svt49"><div><small>Sacasfoot</small><h1>Seus saves</h1><p>Até três carreiras guardadas neste navegador.</p></div></div><div class="svg49">'+slots.map((s,i)=>{let t=s?.teams?.[s.club],rank=t?[...s.teams].sort((a,b)=>b.pts-a.pts||(b.gf-b.ga)-(a.gf-a.ga)||b.gf-a.gf||a.name.localeCompare(b.name)).findIndex(x=>x.id===t.id)+1:0;return '<article class="sv49 '+(s?'':'empty')+' '+(slot===i&&s?'cur':'')+'"><small>Espaço '+(i+1)+(slot===i&&s?' · último jogado':'')+'</small>'+(s?'<div class="svh49">'+(t&&!s.unemployed14?clubBadge8(t,'svl49'):'<span class="svl49 txt">SF</span>')+'<div><h3>'+esc(s.unemployed14?'Sem clube':t?.name||'Carreira')+'</h3><p>'+esc(s.coach059?.name||t?.coach||'Treinador')+'</p></div></div><div class="svk49"><span><small>Temporada</small><b>'+s.season+'</b></span><span><small>Rodada</small><b>'+s.round+'/38</b></span><span><small>Classificação</small><b>'+(rank?rank+'º':'—')+'</b></span></div><p>'+(s.half?'Partida em andamento':s.challenge?'Desafio especial':'Carreira de futebol')+'</p><div class="svb49"><button class="primary" onclick="launch('+i+')">Continuar</button><button onclick="erase('+i+')">Apagar</button></div>':'<div class="sve49"><b>Espaço livre</b><p>Comece uma carreira, crie seu clube ou assuma uma equipe.</p></div><div class="svb49"><button class="primary" onclick="launch('+i+')">Novo jogo</button></div>')+'</article>'}).join('')+'</div><p class="hint">Seus saves continuam usando o armazenamento anterior. Exporte um backup antes de limpar os dados do navegador.</p></section>'};
