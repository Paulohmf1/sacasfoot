// equilíbrio CT/TR com e sem as marcações. Uso: node maps191.cjs <html> <mapa> <partidas> <on|off> [semente]
const vm=require('vm');const [,,f,map,N,on,seed]=process.argv;const ctx=require('../../checkpoint-071/tests/harness.cjs')(f,+(seed||20261225));
console.log(map,on,process.env.P||'',JSON.stringify(vm.runInContext(`(()=>{const o=JSON.stringify(es.match);Object.assign(ANG191,${process.env.P||'{}'});if('${on}'==='off'){ANG191.on=false;delete MAPX_OFFICIAL100['${map}'];MAPX100.invalidate()}
const S={r:0,ct:0,pl:0,why:{},reason:{},sec:0,heldCT:0,ctN:0,kills:0};
for(let g=0;g<${N};g++){es.match=JSON.parse(o);const m=es.match;m.map='${map}';let r=0;while(!m.done&&r<40){const atk=csSideRound15(m),def=1-atk;csRound15([0,2,1][r%3],2);const G=arena50(m.map);let max=400,pl=false,seen=new Set();while(Q71.length&&max--){Q71.shift()();const v=live50.get(m);if(v){if(v.fuse!=null)pl=true;if(v.elapsed===16)for(let i=0;i<5;i++)if(!m.dead[def].includes(i)){S.ctN++;const p=v.xy[def*5+i];if(ANG191.on&&[0,1,2].some(()=>0)||ANG191.on&&ANG191.at191(m.map,G,p))S.heldCT++}}
for(const e of m.events||[])if(e.kind==='shot'&&e.victim16>=0&&!seen.has(e)){seen.add(e);S.kills++;const w=/\\(([^)]+)\\)$/.exec(e.text);S.why[w?w[1]:'-']=(S.why[w?w[1]:'-']||0)+1}}
r++;const l=m.cs15.rounds.at(-1);S.r++;S.sec+=l.seconds;S.reason[l.reason]=(S.reason[l.reason]||0)+1;if(l.winner===def)S.ct++;if(pl)S.pl++}}
S.sec=Math.round(S.sec/S.r);S.ct=(S.ct/S.r*100).toFixed(1)+'%';S.pl=(S.pl/S.r*100).toFixed(0)+'%';return S})()`,ctx,{timeout:900000})));
