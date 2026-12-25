// 1.2: leitura do round no log do CS (harness da 0.71).
const vm=require('vm'),load=require('../../checkpoint-071/tests/harness.cjs'),assert=require('node:assert/strict');
const ctx=load(process.argv[2]);
const r=vm.runInContext(`(()=>{let m=es.match;m.map='Mirage';const reads=[];let g=0;
 while(!m.done&&g++<40){const t0=m.turn;if(m.phase!=='prepare'){m.phase='prepare'}csRound15(g%3,2);let max=2000;while(Q71.length&&max--)Q71.shift()();if(m.turn===t0)break;const L=m.log.find(x=>/Leitura ·/.test(x));if(L&&!reads.includes(L))reads.push(L)}
 return {rounds:m.turn,score:m.score,reads:reads.length,sample:reads.slice(0,8)}})()`,ctx);
console.log(JSON.stringify(r,null,1));assert.ok(r.reads>=Math.min(r.rounds,1));console.log('OK 1.2 CS');
