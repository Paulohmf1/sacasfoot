 // State is transient. Existing save rollback restores the pre-round purchase state.
 const grid=arena50(m.map),id=(s,i)=>s*5+i,blind=matrix10(0),cells=[];
 const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
 let zone=site==='A'?0:2,goal=grid.sites[zone],cover=[];
 function assignCover(){
  cover=Array.from({length:10},(_,k)=>{
   const angle=k*2.4,[x,y]=grid.point(goal);
   return grid.snap(x+32*Math.cos(angle),y+32*Math.sin(angle));
  });
 }
 assignCover();
 for(let k=0;k<10;k++)cells.push(grid.spawn[Math.floor(k/5)^atk][k%5]);
 let elapsed=0,carrier=2,bomb=cells[id(atk,carrier)],plant=0,planted=false,defuser=-1,progress=0,known=false,ordered=-1;
 const v={xy:cells.map(grid.point),bomb:grid.point(bomb),carrier:id(atk,carrier),zones:[],time:115,fuse:null,label:'Abertura',elapsed:0};
 live50.set(m,v);
 function end(w,reason){
  v.result=reason;v.end=performance.now();d.stage=reason;v.carrier=-1;
  if(reason==='C4 detonada')d.bomb='Detonada';
  if(reason==='C4 desarmada')d.bomb='Desarmada';
  d.winsBy[planted?0:reason==='Tempo esgotado'?2:1]++;
  esDraw();
  esTimer=setTimeout(()=>{if(es?.match===m&&m.phase==='playing')settle(w,reason)},1200);
 }
 function finishIfReady(){
  const r=result50({attackers:m.alive[atk],defenders:m.alive[def],planted,time:v.time,fuse:v.fuse,defuse:progress});
  if(r){end(r[0]===0?atk:def,r[1]);return true}return false;
 }
 function kill(s,i,j){
  const o=1-s;
  if(!alive(o).includes(j))return;
  d.hp[o][j]=0;
  if(m.alive[0]+m.alive[1]===10)esParticipant10(m,i,s).opening++;
  m.dead[o].push(j);m.alive[o]--;rk[s][i]++;
  if(s===0){m.kills[i]++;m.enemyDeaths6[j]++}else{m.enemyKills6[i]++;m.deaths[j]++}
  if(o===atk&&carrier===j&&!planted){carrier=-1;plant=0;d.bomb='No chão';v.carrier=-1;logEs10(m,'C4 no chão')}
  if(o===def&&defuser===j){defuser=-1;progress=0}
 }
 function attack(s,i,j,damage,type){
  const o=1-s;d.hp[o][j]=Math.max(0,d.hp[o][j]-damage);
  const dead=d.hp[o][j]===0;
  if(dead)kill(s,i,j);
  addEvent10(m,s,i,'shot',...(o?m.enemyPos:m.pos)[j],unitName10(s,i)+(dead?' elimina ':' acerta ')+unitName10(o,j)+' · '+type);
  Object.assign(m.events.at(-1),{victim16:dead?j:-1,point50:v.xy[id(o,j)].slice(),from50:v.xy[id(s,i)].slice()});
 }
 function advance(){
  if(page!=='es'||es?.match!==m||m.phase!=='playing'){esStop();return}
  elapsed++;v.elapsed=elapsed;
  if(planted)v.fuse--;else v.time--;
  if(finishIfReady())return;
  if(m.command>=0&&m.command!==ordered){
   ordered=m.command;
   if(atk===0&&!planted){if(ordered===0||ordered===2){zone=ordered;goal=grid.sites[zone];site=zone===0?'A':'B';target=zone===0?24:76;d.site=site;plant=0;assignCover()}}
   if(def===0){d.calls[1]=ordered;d.calls[3]=ordered}
  }
  v.zones=v.zones.filter(z=>z.until>elapsed);
  const up=alive(atk),guards=alive(def);
  const nearest=(s,list,pt)=>list.slice().sort((i,j)=>dist(v.xy[id(s,i)],pt)-dist(v.xy[id(s,j)],pt))[0];
  const runner=carrier<0?nearest(atk,up,v.bomb):carrier;
  const retaker=planted?nearest(def,guards,v.bomb):null;
  v.travel=v.xy.map(p=>[p]);v.stamp=performance.now();v.interval=Math.max(20,225/d.speed);
  for(let s=0;s<2;s++)for(let i of alive(s)){
   const k=id(s,i),lane=s?laneAI41(m,i):d.calls[i];
   let dest=grid.sites[lane];
   const visible=alive(1-s).some(j=>dist(v.xy[k],v.xy[id(1-s,j)])<125&&grid.clear(v.xy[k],v.xy[id(1-s,j)],v.zones.filter(z=>!z.fire)));
   if(s===def&&visible&&dist(v.xy[k],grid.point(goal))<150)known=true;
   if(s===atk){
    if(i===runner&&!planted)dest=carrier<0?bomb:goal;
    else if(planted){dest=cover[k];if(visible)dest=cells[k]}
    else if(elapsed>24||lane===zone)dest=cover[k];
   }else if(planted){dest=i===retaker||!guards.includes(defuser)?bomb:cover[k]}
   else if(known&&s===1&&elapsed>12||lane===zone)dest=cover[k];
   else if(visible)dest=cells[k];
   if(visible&&!(s===atk&&!planted&&i===runner)&&!(planted&&s===def&&(i===retaker||i===defuser)))dest=cells[k];
   if(i===defuser&&s===def)dest=cells[k];
   const next=grid.path(dest);let steps=Math.round((10+i%3)/grid.S);
   while(steps-->0&&cells[k]!==dest){
    const n=next[cells[k]],p=grid.point(n);if(!n||n===cells[k])break;
    if(v.zones.some(z=>z.fire&&dist(p,[z.x,z.y])<z.r)&&v.fuse!==1&&!v.zones.some(z=>z.fire&&dist(v.xy[k],[z.x,z.y])<z.r))break;
    cells[k]=n;v.travel[k].push(p);
   }
   const pt=v.xy[k]=grid.point(cells[k]);(s?m.enemyPos:m.pos)[i]=[pt[0]/9.6,pt[1]/5.4];
   blind[s][i]=Math.max(0,blind[s][i]-1);
  }
  if(!planted&&carrier>=0){bomb=cells[id(atk,carrier)];v.bomb=grid.point(bomb)}
  if(!planted&&carrier<0&&runner!=null&&cells[id(atk,runner)]===bomb){
   carrier=runner;d.bomb='Em posse';v.carrier=id(atk,runner);logEs10(m,unitName10(atk,runner)+' recuperou a C4');
  }
  // Throw utility only when close to an enemy or the objective, on a staggered cooldown.
  if(elapsed%5===2)for(let s=0;s<2;s++){
   const opponents=alive(1-s);
   const candidates=alive(s).filter(i=>d.loadout[s][i].utility.some(Boolean));
   const i=candidates.find(i=>dist(v.xy[id(s,i)],grid.point(goal))<145||opponents.some(j=>dist(v.xy[id(s,i)],v.xy[id(1-s,j)])<100));
   if(i==null)continue;
   const k=id(s,i),from=v.xy[k];
   const j=[0,1,2,3].find(j=>d.loadout[s][i].utility[j]);
   const foe=nearest(1-s,opponents,from);
   const targetCell=j>=2&&foe!=null?cells[id(1-s,foe)]:goal;
   if(dist(from,grid.point(targetCell))>180)continue;
   const next=grid.path(targetCell);let cell=cells[k];
   for(let n=0;n<100/grid.S;n++){
    if(!next[cell]||!grid.clear(from,grid.point(next[cell])))break;
    cell=next[cell];
   }
   let [x,y]=grid.point(cell);
   if(dist(from,[x,y])<12)continue;
   utility(s,i,j);Object.assign(m.events.at(-1),{point50:[x,y],from50:from.slice(),victim16:-1});
   if(j===0||j===3)v.zones.push({x,y,r:j===0?31:19,fire:j===3,until:elapsed+(j===0?15:6),side:s,player:i});
   else for(const b of alive(1-s)){
    const pt=v.xy[id(1-s,b)];
    if(dist(pt,[x,y])<55&&grid.clear(pt,[x,y])){
     if(j===1)blind[1-s][b]=3;
     else attack(s,i,b,Math.round(48*(1-dist(pt,[x,y])/70)),'HE');
    }
   }
  }
  for(const z of v.zones.filter(z=>z.fire))for(const j of alive(1-z.side)){
   if(dist(v.xy[id(1-z.side,j)],[z.x,z.y])<z.r)attack(z.side,z.player,j,8,'incendiária');
  }
  if(finishIfReady())return;
  const pairs=[];
  for(let i of alive(0))for(let j of alive(1)){
   const a=v.xy[i],b=v.xy[5+j],range=dist(a,b);
   if(range<180&&grid.clear(a,b,v.zones.filter(z=>!z.fire)))pairs.push({i,j,range});
  }
  if(pairs.length&&elapsed%2===0){
   const {i,j,range}=pairs[rnd(0,pairs.length-1)];
   const odds=clamp(.5+(individual6(own[i])-individual6(op[j]))*.012+(d.loadout[0][i].kit-d.loadout[1][j].kit)*.07+(blind[1][j]-blind[0][i])*.10+(mapSkill-csPref15(es.rosters[m.opp],m.map))*.002+d.timeoutBoost*.025,.08,.92);
   const s=chance6(odds)?0:1,k=s?j:i,other=s?i:j;
   const kit=d.loadout[s][k].kit,damage=Math.round(rnd(30,75)+kit*12-range*.12);
   attack(s,k,other,Math.max(12,damage),CS_KITS15[kit][0]);
  }
  if(finishIfReady())return;
  if(!planted){
   plant=carrier>=0&&bomb===goal?plant+1:0;
   v.label=plant?'Armando C4 · '+plant+'/4':carrier<0?'Recuperar C4':'Entrada em '+site;
   if(plant>=4){
    planted=true;v.carrier=-1;v.fuse=40;d.bomb='Plantada';m.plants6[atk]++;
    esParticipant10(m,carrier,atk).objective++;v.label='C4 plantada em '+site;
    addEvent10(m,atk,carrier,'objective',50,target,unitName10(atk,carrier)+' · '+v.label);
    Object.assign(m.events.at(-1),{point50:v.bomb.slice(),victim16:-1});
   }
  }else{
   const near=alive(def).filter(i=>dist(v.xy[id(def,i)],v.bomb)<=12&&grid.clear(v.xy[id(def,i)],v.bomb));
   if(!near.includes(defuser)){defuser=near[0]??-1;progress=0}
   if(defuser>=0)progress++;
   v.label=progress?'Desarmando · '+progress+'/10':'Retomada em '+site;
   if(progress>=10){
    esParticipant10(m,defuser,def).objective++;
    addEvent10(m,def,defuser,'objective',50,target,unitName10(def,defuser)+' · desarme');
    Object.assign(m.events.at(-1),{point50:v.bomb.slice(),victim16:-1});
    if(finishIfReady())return;
   }
  }
  d.stage=v.label;
  if(elapsed===8||elapsed===35&&!planted){
   m.window=true;esFollow=()=>{m.window=false;esFollow=null;esDraw();advance()};
   esDraw();esTimer=setTimeout(esFollow,Math.max(3200,6500/d.speed));return;
  }
  if(elapsed%4===0||plant===4&&v.fuse===40)esDraw();
  esTimer=setTimeout(advance,v.interval);
 }
 esAnimating=true;esTimer=setTimeout(advance,450/d.speed);
