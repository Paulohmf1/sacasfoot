// Regras de economia CS2 da 0.71. Uso: node econ071.cjs <html>
const vm=require('vm'),load=require('./harness.cjs'),assert=require('node:assert/strict');const ctx=load(process.argv[2]);
const r=vm.runInContext(`(()=>{const out={};const alive=s=>[0,1,2,3,4];const none=matrix10(0);
 const mk=(turn,streak)=>({m:{turn},d:{credits:matrix10(0),streak:streak.slice()}});
 let x=mk(0,[0,0]);econ071(x.m,x.d,0,0,false,'Defesa eliminada',alive,none);out.pistol=[x.d.credits[0][0],x.d.credits[1][0],x.d.streak.join()];
 x=mk(3,[0,3]);econ071(x.m,x.d,0,0,false,'Defesa eliminada',alive,none);out.lossLvl4=[x.d.credits[1][0],x.d.streak.join()];
 x=mk(5,[0,5]);econ071(x.m,x.d,0,0,false,'Defesa eliminada',alive,none);out.lossMax=x.d.credits[1][0];
 x=mk(5,[0,4]);econ071(x.m,x.d,1,0,false,'Ataque eliminado',alive,none);out.winDrops=x.d.streak.join();
 x=mk(4,[1,0]);econ071(x.m,x.d,1,0,true,'C4 desarmada',alive,none);out.defuse=[x.d.credits[1][0],x.d.credits[0][0]];
 x=mk(4,[0,1]);econ071(x.m,x.d,0,0,true,'C4 detonada',alive,none);out.boom=x.d.credits[0][0];
 x=mk(4,[2,0]);econ071(x.m,x.d,1,0,false,'Tempo esgotado',s=>s===0?[2]:[0,1,2,3,4],none);out.timeSave=[x.d.credits[0][2],x.d.credits[0][0]];
 x=mk(4,[0,0]);x.d.credits=matrix10(15900);econ071(x.m,x.d,0,0,false,'Defesa eliminada',alive,none);out.cap=x.d.credits[0][0];
 out.kills=[0,1,2,3].map(k=>killReward071({loadout:[[{kit:k}]]},0,0,'tiro'));out.he=killReward071({loadout:[[{kit:2}]]},0,0,'HE');return out})()`,ctx);
const R=JSON.parse(JSON.stringify(r));
assert.deepEqual(R.pistol,[3250,1900,'0,2']);   // perdedor do pistol já recebe 1.900 (metade começa no nível 1)
assert.deepEqual(R.lossLvl4,[2900,'0,4']);
assert.equal(R.lossMax,3400);
assert.equal(R.winDrops,'1,3');                  // vitória baixa o nível em 1, não zera
assert.deepEqual(R.defuse,[3500,1900+800]);      // CT 3.500 por desarme; TR que plantou: bônus + 800
assert.equal(R.boom,3500);
assert.deepEqual(R.timeSave,[0,2400]);           // TR vivo ao fim do tempo não recebe bônus
assert.equal(R.cap,16000);
assert.deepEqual(R.kills,[300,600,300,100]);assert.equal(R.he,300);
console.log('OK economia CS2');
