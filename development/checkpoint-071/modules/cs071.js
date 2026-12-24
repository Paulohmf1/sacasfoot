/* 0.71.0 · CS Manager: ritmo, duelos e economia no padrão do CS2.
   Parâmetros num só lugar para calibrar. Nada novo é salvo: o estado do round é transitório. */
const CS071={
 speed:1.8,      // passos por tick: rotações e retomadas cabem no tempo da C4 (40 s)
 hold:.08,
 contest:240,    // alcance em que um TR vivo interrompe o desarme
 duelEvery:1,
 close:45,       // a essa distância fumaça não impede contato    // duelo a cada tick com linha de visão (antes: a cada 2)       // vantagem de quem segura o ângulo: defesa antes do plant, ataque depois
 win:3250,       // vitória por eliminação ou tempo
 objective:3500, // vitória por C4 detonada (TR) ou desarmada (CT)
 loss:[1400,1900,2400,2900,3400],
 plantTeam:800,  // TR que planta e perde: +800 para cada um
 plantSelf:300, defuseSelf:300,
 kill:[300,600,300,100], // pistola, SMG, rifle, AWP
 nade:300, max:16000, ot:12500
};
function lossBonus071(n){return CS071.loss[Math.max(0,Math.min(CS071.loss.length-1,n-1))]}
/* d.streak passa a ser o nível de derrotas (CS2): sobe 1 a cada derrota (máx. 5) e cai 1 a cada vitória. Cada metade começa no nível 1. */
function econ071(m,d,w,atk,planted,reason,alive,rw){
 const turn=m.turn,half=turn===0||turn===12||(turn>=24&&(turn-24)%3===0),out=[[],[]];
 for(let s=0;s<2;s++){
  let prev=half?Math.max(1,d.streak[s]||0):(d.streak[s]||0);
  const won=s===w,lvl=won?Math.max(0,prev-1):Math.min(5,prev+1);
  for(let i=0;i<5;i++){
   let base;
   if(won)base=(reason==='C4 detonada'||reason==='C4 desarmada')?CS071.objective:CS071.win;
   else if(s===atk&&reason==='Tempo esgotado'&&alive(s).includes(i))base=0; // TR vivo que não plantou: sem bônus
   else base=lossBonus071(lvl)+(s===atk&&planted?CS071.plantTeam:0);
   const extra=(rw[s][i]||0);
   out[s][i]=base+extra;
   d.credits[s][i]=clamp(d.credits[s][i]+base+extra,0,CS071.max);
  }
  d.streak[s]=lvl;
 }
 return out;
}
function killReward071(d,s,i,type){if(/HE|incendi/i.test(type||''))return CS071.nade;return CS071.kill[d.loadout[s][i]?.kit??0]??300}
/* Pós-plant: posições com linha de visão para a C4, espalhadas, para o ataque contestar o desarme. */
function postSpots071(grid,bp){const raw=[];for(const r of [55,80,105,130])for(let a=0;a<24;a++){const ang=a*Math.PI/12,c=grid.snap(bp[0]+r*Math.cos(ang),bp[1]+r*Math.sin(ang)),p=grid.point(c);if(Math.hypot(p[0]-bp[0],p[1]-bp[1])>35&&grid.clear(p,bp)&&!raw.includes(c))raw.push(c)}
 const pick=[];for(const c of raw){const p=grid.point(c);if(pick.every(q=>{const o=grid.point(q);return Math.hypot(p[0]-o[0],p[1]-o[1])>32}))pick.push(c);if(pick.length>=5)break}
 return pick.length?pick:[grid.snap(bp[0],bp[1])]}
/* Retomada inviável pelos números (1x3, 2x4…): a defesa costuma salvar o equipamento. */
function save071(def,atk){return def>0&&((def===1&&atk>=3)||(def===2&&atk>=5))&&Math.random()<.6}
