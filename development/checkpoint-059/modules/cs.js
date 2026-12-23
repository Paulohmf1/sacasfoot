/* 0.59: objective feasibility uses the navigable route, not straight-line distance. */
function routeTicks059(grid,from,to,stride){
 const route=grid.path(to);let cursor=from,n=0;
 while(cursor!==to&&route[cursor]&&route[cursor]!==cursor&&n<12000){cursor=route[cursor];n++}
 return cursor===to?Math.ceil(n/Math.max(1,stride)):Infinity;
}
function retakeDecision059(grid,guards,cells,def,bomb,loadout,fuse,progress,defuser){
 let best=Infinity;
 for(let i of guards){
  const travel=routeTicks059(grid,cells[def*5+i],bomb,Math.round((10+i%3)/grid.S));
  const need=defuseNeed52(loadout[i])-(defuser===i?progress:0);
  best=Math.min(best,travel+Math.max(0,need));
 }
 return {best,save:best>=fuse};
}
function savePosition059(grid,from,bomb,enemyPts){
 const start=grid.starts, danger=grid.point(bomb);
 let picks=start.map(cell=>({cell,dist:Math.hypot(grid.point(cell)[0]-danger[0],grid.point(cell)[1]-danger[1]),travel:routeTicks059(grid,from,cell,1),exposure:enemyPts.filter(pt=>grid.clear(grid.point(cell),pt)).length}));
 picks.sort((a,b)=>(b.dist-a.dist)*.5+(a.travel-b.travel)*grid.S*.3+(a.exposure-b.exposure)*100);
 return picks[0].cell;
}
