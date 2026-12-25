// 1.0: motor do CS com killfeed rico (arma, HS, assistência, varado) e dados de mapa. Usa o harness da 0.71.
const vm=require('vm'),load=require('../../checkpoint-071/tests/harness.cjs');
const ctx=load(process.argv[2]);
vm.runInContext('var ORIG100=JSON.stringify(es.match)',ctx);
// conta eventos acumulando por round via hook
vm.runInContext(`var EV100=[];const _ae=addEvent10;addEvent10=function(){const r=_ae.apply(this,arguments);return r};const _push=Array.prototype.push;`,ctx);
vm.runInContext(`var KILLS100=[];(function(){const orig=Object.assign;})();`,ctx);
const res1=vm.runInContext(`(()=>{const orig=ORIG100;es.match=JSON.parse(orig);let m=es.match;m.map='Mirage';let r=0;const seen=new Set(),K=[];
 while(!m.done&&r<30){csRound15(r%3,2);let max=500;while(Q71.length&&max--){Q71.shift()();for(const e of m.events||[])if(e.kind==='shot'&&e.victim16>=0&&!seen.has(e)){seen.add(e);K.push({w:e.wpn100,hs:!!e.hs100,as:e.as100!=null,wb:!!e.wb100,t:e.text})}}r++}
 const c=k=>K.filter(x=>x[k]).length,types={};K.forEach(x=>types[x.w]=(types[x.w]||0)+1);return {rounds:r,score:m.score,kills:K.length,withWpn:K.filter(x=>x.w).length,hs:c('hs'),as:c('as'),wb:c('wb'),cover:K.filter(x=>/do cover/.test(x.t)).length,types,sample:K.slice(0,3).map(x=>x.t)}})()`,ctx);
console.log('sem dados de mapa',JSON.stringify(res1));
const res2=vm.runInContext(`(()=>{const g=arena50('Mirage'),TW=Math.ceil(g.w/8),wb=[];for(let t=0;t<TW*Math.ceil(g.h/8);t++)wb.push(t);MAPX_OFFICIAL100.Mirage={wb};MAPX100.invalidate();
 const orig=ORIG100;es.match=JSON.parse(orig);let m=es.match;m.map='Mirage';let r=0;const seen=new Set(),K=[];
 while(!m.done&&r<30){csRound15(r%3,2);let max=500;while(Q71.length&&max--){Q71.shift()();for(const e of m.events||[])if(e.kind==='shot'&&e.victim16>=0&&!seen.has(e)){seen.add(e);K.push({wb:!!e.wb100})}}r++}
 return {rounds:r,kills:K.length,wb:K.filter(x=>x.wb).length}})()`,ctx);
console.log('todas as paredes varáveis (teste de estresse)',JSON.stringify(res2));
