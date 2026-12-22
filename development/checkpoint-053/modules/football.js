// 0.53: instruções individuais — sem bônus direto de gol.
const FM_ORDER53=[
 {label:'Equilibrado',hint:'Participação natural na posição.'},
 {label:'Apoiar ataque',hint:'Avança na posse, recebe mais passes e procura finalizações; gasta mais energia.'},
 {label:'Proteger posição',hint:'Fica atrás da bola, oferece cobertura e disputa recuperações; chega menos à área.'}
];
function fmOrderValue53(m,p,side){
 if(!p||side!==m.side||(p.cover||p.role)==='GOL')return 0;
 const o=m.orders53?.[String(p.id)];return Number.isInteger(o)&&o>=0&&o<=2?o:0;
}
function fmOrderFactor53(m,p,side,kind){
 const a=fmOrderValue53(m,p,side);
 return ({receive:[1,1.5,.65],shot:[1,1.65,.45],recover:[1,.75,1.6],carry:[1,1.25,.83]})[kind]?.[a]??1;
}
function fmOrderFatigue53(m,p,side){return [0,.20,-.08][fmOrderValue53(m,p,side)]}
const fmPositions53= fmPositions10;
fmPositions10=function(m,team,side){
 const dir=side===0?1:-1,has=m.ball6===side;
 return fmPositions53(m,team,side).map(z=>{
  const o=fmOrderValue53(m,z.v,side);
  return {...z,x:clamp(z.x+dir*(o===1?(has?8:3):o===2?(has?-8:-5):0),5,95)};
 });
};
function fmSpatialWeight53(m,p,side,kind,base,ref,positions){
 if(!Number.isFinite(base)||base<0)return .05;
 const pos=positions?.[side]?.find(z=>z.v.id===p.id),target=ref;
 let space=1;
 if(pos&&target&&(kind==='receive'||kind==='recover')){
  const dist=Math.hypot(pos.x-target.x,pos.y-target.y);
  // Absolute proximity only: no direct bonus to conversion/pass success.
  space=kind==='recover'?clamp(1.7-dist/60,.35,1.65):clamp(1.3-dist/115,.62,1.30);
 }else if(pos&&kind==='shot'&&(p.cover||p.role)!=='GOL'){
  const depth=side===0?pos.x:100-pos.x;
  space=clamp(.5+depth/100,.60,1.50);
 }
 return base*space*fmOrderFactor53(m,p,side,kind);
}
function fmSetOrder53(id,value){
 const m=fm?.half;
 if(!m||running||!Number.isInteger(value)||value<0||value>2)return false;
 const p=liveTeam().find(p=>String(p.id)===String(id));
 if(!p||(p.cover||p.role)==='GOL')return false;
 if(fmOrderValue53(m,p,m.side)===value)return false;
 if(!m.orders53||typeof m.orders53!=='object'||Array.isArray(m.orders53))m.orders53={};
 if(value===0)delete m.orders53[String(p.id)];else m.orders53[String(p.id)]=value;
 note('Instrução individual · '+esc(p.name)+' — '+FM_ORDER53[value].label);
 fmSave();live();return true;
}
function fmOrdersPanel53(m){
 return '<details class="fm-order53" open><summary>Instruções individuais</summary><p>Altere a movimentação e participação, sem garantir gols. As instruções valem apenas nesta partida.</p>'+
 liveTeam().filter(p=>(p.cover||p.role)!=='GOL').map(p=>'<label>'+marker8(p,'fm-photo')+'<span>'+esc(p.name)+'<small>'+esc(p.cover||p.role)+'</small></span><select data-player53="'+esc(String(p.id))+'" onchange="fmSetOrder53(this.dataset.player53,Number(this.value))" aria-label="Instrução de '+esc(p.name)+'">'+FM_ORDER53.map((o,i)=>'<option value="'+i+'" '+(fmOrderValue53(m,p,m.side)===i?'selected':'')+'>'+o.label+'</option>').join('')+'</select></label>').join('')+
 '<small>Apoiar: mais avanço e desgaste. Proteger: mais cobertura, menos avanço.</small></details>';
}
const fmLive53=live;
live=function(){
 const r=fmLive53.apply(this,arguments);
 if(fm?.half&&PR37&&typeof HTMLElement!=='undefined'){
  const host=document.querySelector('.md37.on .mr37');if(host&&!host.querySelector('.fm-order53'))host.insertAdjacentHTML('beforeend',fmOrdersPanel53(fm.half));
 }return r;
};
