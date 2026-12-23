const fs=require('fs'),vm=require('vm');
const src=fs.readFileSync((process.argv[2]||'output/cs/app/index.html'),'utf8').split('<script>')[1].split('</script>')[0];
const stub=new Proxy(function(){return stub},{get(t,k){if(k===Symbol.iterator)return function*(){};if(k===Symbol.toPrimitive)return ()=>'';if(k==='length')return 0;return stub}});
const ctx={console,scrollTo:stub,document:stub,navigator:stub,MutationObserver:stub,localStorage:stub,location:stub,addEventListener:stub,setTimeout:stub,setInterval:stub,clearTimeout:stub,requestAnimationFrame:stub,matchMedia:stub,performance,URLSearchParams,Image:stub,fetch:async()=>({ok:false})};
ctx.window=ctx;
vm.createContext(ctx);
vm.runInContext("let seed50=20261222;Math.random=()=>((seed50=(Math.imul(seed50,1664525)+1013904223)>>>0)/4294967296)",ctx);
vm.runInContext(src,ctx,{timeout:6000});
console.log(vm.runInContext(`(()=>{let ok=(x,m)=>{if(!x)throw Error(m)};let p=[[0,0],[10,0],[10,30]];ok(JSON.stringify(pathPosition581(p,0))==='[0,0]','start');ok(JSON.stringify(pathPosition581(p,.5))==='[10,10]','distance midpoint');ok(JSON.stringify(pathPosition581(p,1))==='[10,30]','end');ok(JSON.stringify(pathPosition581([[1,1],[1,1],[1,5]],.5))==='[1,3]','zero segment');return {distance:true,zeroLength:true}})()`,ctx));