// 0.52 — equipamento de desarme econômico e visível; compatível com saves sem campo kitDefuse.
function defuseNeed52(loadout){return loadout?.kitDefuse===true?5:10}
const esStop52base=esStop;
esStop=function(){const m=es?.match;esStop52base();esFollow=null;if(m&&m!==es?.match)live50.delete(m)};
