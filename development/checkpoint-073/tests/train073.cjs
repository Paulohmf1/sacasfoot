const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',headless:true,args:['--no-sandbox']});
const p=await b.newPage({viewport:{width:1366,height:900}});let e=[];p.on('pageerror',x=>e.push(x.message));p.on('dialog',d=>d.accept());await p.route('http*://**/*',r=>r.abort());
await p.goto('file://'+process.argv[2],{waitUntil:'load'});await p.waitForTimeout(1000);
const r=await p.evaluate(()=>{page='fm';coachDraft059={name:'T',photo:'',pre:false,guide:false};fmNew(0);
 const lat=own().find(x=>prim073(x)==='LD'),ca=own().find(x=>prim073(x)==='CA'&&(x.age13??30)<=24)||own().find(x=>prim073(x)==='CA');
 setPlan073(lat.id,'Ala de apoio');setPlan073(ca.id,'Referência');startLearn073(lat.id,'MD');
 const a0={lat:{...attrs22(lat).a},ca:{...attrs22(ca).a}},ovr0=[lat.skill,ca.skill];
 for(let i=0;fm.round<20&&i<80;i++){if(fm.line.length!==11)fmAuto();launchPrep057=true;try{fm.cups16?.pending19?startCup19(true):startLive(true)}finally{launchPrep057=false}}
 const a1={lat:attrs22(lat).a,ca:attrs22(ca).a};const d=(x,k)=>a1[x][k]-a0[x][k];
 go070('Treino');pick073(lat.id);
 return {lat:{name:lat.name,age:lat.age13,CRU:d('lat','CRU'),DRI:d('lat','DRI'),FIN:d('lat','FIN'),pos:positionList056(lat),learn:ts073().learn073[lat.id]},ca:{name:ca.name,age:ca.age13,CAB:d('ca','CAB'),FOR:d('ca','FOR'),CRU:d('ca','CRU')},ovr:[ovr0,[lat.skill,ca.skill]],hist:ts073().history069.length,tc:!!view.querySelector('.tc073'),old:view.querySelectorAll('.training068,.summary069').length,side:!!view.querySelector('.side073')}});
console.log(JSON.stringify(r));await p.screenshot({path:'o/tr_d.png',fullPage:false});await p.evaluate(()=>scrollTo(0,500));await p.screenshot({path:'o/tr_d2.png'});
await p.setViewportSize({width:390,height:844});await p.evaluate(()=>{fmDraw();scrollTo(0,300)});await p.screenshot({path:'o/tr_m.png'});
console.log(e);await b.close()})();
