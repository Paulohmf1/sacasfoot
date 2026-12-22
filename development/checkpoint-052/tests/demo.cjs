const fs=require('fs'),vm=require('vm'),assert=require('assert'),path=require('path');
const source=fs.readFileSync(path.join(__dirname,'../comparacao-2D-3D.html'),'utf8');
let scripts=[...source.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]);assert.equal(scripts.length,3);scripts.forEach(s=>new vm.Script(s));
let matrices=[],draws=0,error='';
const gl=new Proxy({getShaderParameter:()=>true,getProgramParameter:()=>true,getAttribLocation:()=>0,getUniformLocation:(_,name)=>name,uniformMatrix4fv:(key,_,arr)=>{assert(arr.every(Number.isFinite));if(key==='mvp')matrices.push([...arr])},drawArrays:()=>draws++},{get:(o,k)=>k in o?o[k]:()=>({})});
const ctx={console,devicePixelRatio:1,Image:class{},canvas:{getContext:()=>gl,clientWidth:640,clientHeight:400,addEventListener:()=>{}},fail:e=>error=e};vm.createContext(ctx);vm.runInContext(scripts[1],ctx);vm.runInContext('const renderer=makePress3D52(canvas,fail);renderer.draw(0,4);',ctx);assert(!error&&draws>25);let frame=matrices[0],d=draws;matrices=[];vm.runInContext('renderer.draw(6500,4)',ctx);assert(draws>d&&frame.some((v,i)=>v!==matrices[0][i]));vm.runInContext('makePress3D52({getContext:()=>null},fail)',ctx);assert(error.includes('WebGL indisponível'));
console.log({scriptsSyntax:3,geometryDrawCalls:draws,cameraChanged:true,webglFallback:true,visualBrowser:false});
