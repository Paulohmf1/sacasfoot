const fs=require('fs'),vm=require('vm');
const source=fs.readFileSync(process.argv[2],'utf8').split('<script>')[1].split('</script>')[0];
const stub=new Proxy(function(){return stub},{get(t,k){if(k===Symbol.iterator)return function*(){};if(k===Symbol.toPrimitive)return ()=>'';if(k==='length')return 0;return stub}});
const data=new Map(),ctx={console,atob,btoa,URL,scrollTo:stub,document:stub,navigator:stub,MutationObserver:stub,localStorage:{getItem:k=>data.get(k)||null,setItem:(k,v)=>data.set(k,v),removeItem:k=>data.delete(k)},location:stub,addEventListener:stub,setTimeout:stub,setInterval:stub,clearTimeout:stub,requestAnimationFrame:stub,matchMedia:stub,performance,URLSearchParams,Image:stub,fetch:async()=>({ok:false}),alert:stub,confirm:()=>true};
ctx.window=ctx;vm.createContext(ctx);vm.runInContext(source,ctx,{timeout:8000});
console.log(vm.runInContext(`(()=>{
const ok=(x,m)=>{if(!x)throw Error(m)};
const custom='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+a4V0AAAAASUVORK5CYII=';
const photos=PORTRAITS061.items;ok(photos.length>0&&photos.every(p=>p.status==='verified'&&p.width>=160&&OFFLINE061[p.mode+':'+p.key]?.startsWith('data:image/webp;base64,')),'verified with offline thumbnails');
for(let p of photos){let fake={name:p.name,espn14:p.mode==='fm'?p.key:undefined};ok(photoRecord061(fake,p.mode)?.url===p.url,'exact identity');ok(!photoRecord061({...fake,name:'Other'},p.mode),'wrong identity');ok(!photoRecord061({...fake,custom8:true},p.mode),'custom unchanged');ok(validRemote54(p.url),'allowed official url');ok(portraitFrom061(p,'test').includes('data-offline54='),'offline fallback')}
let p={name:'A <B>',custom8:true,photo8:custom};ok(person8(p).includes(custom),'user upload unchanged');
for(let [mode,kind,cls] of [['fm','press','press'],['fm','academy','academy'],['fm','title','title'],['cs','lineup','lineup'],['cs','mvp','mvp'],['cs','sign','roster']]){
 let h=SacasScenes52.stageHTML({mode,kind,title:'EVENTO',name:p.name,club:'Clube',photo:kind==='title'?'':person8(p),players:[{name:p.name,role:'AWP',photo:person8(p)}],detail:'Detalhe'});
 ok(h.includes('s61-'+cls)&&h.includes('A &lt;B&gt;'),'scene '+kind);ok(kind==='title'?h.includes('s61-trophy'):h.includes(custom),'actual photo '+kind)
}
let styles={};SacasScenes52.pose({style:{setProperty:(k,v)=>styles[k]=v}},6500);ok(styles['--camera']===1&&styles['--light']===1&&styles['--portrait']===1,'timeline');
if(typeof retakeDecision059==='function'){
 const grid={S:1,point:x=>[x,0],path:to=>Object.fromEntries(Array.from({length:101},(_,i)=>[i,i<to?i+1:i>to?i-1:i])),clear:()=>false,starts:[1,100],spawn:[[1,2,3],[98,99,100]]};
 let cells=[6,71,65,80,81,5,70,72,89,100],load=[{kitDefuse:false},{kitDefuse:true}];ok(retaker061(grid,[0,1],cells,0,74,load,-1)===1,'route and kit');ok(retaker061(grid,[0,1],cells,0,74,load,0,2)===0,'keep active defuser');ok([1,2,3,98,99,100].includes(fallback061(grid,35,70,[],1)),'reachable fallback');
}
if(typeof pressAnswer059==='function'){fmDraw=()=>{};fmSave=()=>{};live=()=>{};page='fm';coachDraft059={name:'Treinador Teste',photo:custom,pre:false,guide:false};fmNew(0);ok(!pressAnswer059('team'),'no pre-match interview');fm.post064={key:'1:1:0',serial:1,opp:'Rival',us:2,them:1,shots:8,competition:'Liga',name:fm.teams[fm.club].name};ok(pressAnswer059('team'),'post-match press');ok(SacasScenes52.last('fm')?.kind==='press'&&SacasScenes52.last('fm').photo.includes(custom),'press from real choice with custom photo');ok(!pressAnswer059('team'),'idempotent');ok(validFootball7(fm),'legacy save compatibility')}
return {portraits:photos.length,sceneTypes:6,offline:true,save:true}
})()`,ctx,{timeout:60000}));
