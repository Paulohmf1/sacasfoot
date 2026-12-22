const {chromium}=require('playwright'), assert=require('node:assert/strict'), path=require('path');
(async()=>{
 const browser=await chromium.launch({headless:true,executablePath:'/usr/bin/chromium',args:['--no-sandbox','--disable-dev-shm-usage']});
 const foot=await browser.newPage({viewport:{width:1280,height:800}});await foot.route(/^https?:\/\//,r=>r.abort());
 const errors=[];foot.on('pageerror',e=>errors.push(e.message));
 await foot.goto('file://'+path.resolve(__dirname,'../output/channel-preview/football/game.html'),{waitUntil:'domcontentloaded'});
 const checks=await foot.evaluate(async()=>{
  const a=(v,m)=>{if(!v)throw Error(m)};
  const n={},c={ask:230,min:170};let r=offerResult541(n,c,190);n.cnt45=r.counter;let next=offerResult541(n,{ask:900,min:800},200);a(next.counter<=r.counter,'counter monotonic stable');a(offerResult541(n,c,n.cnt45).accepted,'counter accepted');a(amount541('15000000')===150,'actual money');
  fmNew(0);const p=own()[0];a(chip26(p).includes(p.name),'contract name');
  a(playerFit541({name:'Jhon Arias',role:'ATA',pos40:'PD'},'MD')===1,'Arias MD');a(playerFit541({name:'Teste VOL',role:'MEI',pos40:'VOL'},'MD')===0,'VOL MD');
  const oldCash=fm.cash;world13().trial=-1;world13().academy=[];a(trial13('MEI'),'trial');a(fm.cash===oldCash,'no fee');const y=world13().academy[0];a(academyPanel13().includes('fm-youth-p-'+y.id),'PNG field');a(targetSaved8('fm-youth-p-'+y.id)[0]===y,'PNG target');
  const test=document.createElement('canvas');test.width=600;test.height=800;test.getContext('2d').fillRect(50,50,400,600);const data=await compressPng8(new File([await new Promise(r=>test.toBlob(r,'image/png'))],'fixture.png',{type:'image/png'}));y.photo8=data;
  let e={mode:'fm',kind:'sign',title:'NOVA CONTRATAÇÃO',name:'Atleta de teste',club:'Clube teste',photo:customImage8(data,'Teste','s52-photo')};
  SacasScenes52.show(e,true);a(document.querySelector('.s52-overlay'),'scene open');return {name:p.name,academy:y.name,scene:e}
 });
 await foot.locator('[data-s52=skip]').click();assert.equal(await foot.locator('.s52-overlay').count(),0);
 await foot.evaluate(e=>{SacasScenes52.show(e,true)},checks.scene);await foot.keyboard.press('Escape');assert.equal(await foot.locator('.s52-overlay').count(),0);
 await foot.evaluate(e=>{SacasScenes52.set({enabled:true,speed:4});SacasScenes52.show(e)},checks.scene);await foot.locator('.s52-overlay').waitFor({state:'detached',timeout:6000});
 assert.deepEqual(errors,[]);
 console.log('football: manual close, escape, auto close; correct secondary position, counters, PNG field, no fee');
 const cs=await browser.newPage({viewport:{width:390,height:844}});await cs.route(/^https?:\/\//,r=>r.abort());await cs.goto('file://'+path.resolve(__dirname,'../output/cs/app/index.html'),{waitUntil:'domcontentloaded'});
 const result=await cs.evaluate(()=>{const a=(v,m)=>{if(!v)throw Error(m)};const all=organizations541();a(all.length>=50,'team coverage');a(new Set(all.map(x=>x.name)).size===all.length,'unique names');const extra=all.at(-1),r=esBuild('cs',extra.index);a(r.rosters[r.team].name===extra.name,'extra selection');a(r.rosters[r.team].players.map(x=>x.name).join()===extra.players.join(),'real roster preserved');return {count:all.length,selected:extra.name,players:r.rosters[r.team].players.length}});
 assert.equal(await cs.locator('.org541 button').count(),result.count);
 console.log('CS:',result);
 const portal=await browser.newPage();await portal.route(/^https?:\/\//,r=>r.abort());await portal.goto('file://'+path.resolve(__dirname,'../output/app/index.html'),{waitUntil:'domcontentloaded'});
 const draft=await portal.evaluate(()=>{startFixedDado52(true);D36.s.phase='draft';D36.s.re=0;const s=D36.s;const saved=squad42;squad42=function(n){return n===s.deck[1]?[{id:'test',skill:80,positions:[slots42(s)[0]]}]:[]};s.di=0;const old=s.deck[1];if(s.deck[0]===old)s.deck[0]='fake-missing';const h=dado36();if(!h.includes('Trocar seleção sem custo'))throw Error('free reroll button');d42roll();if(nat42(s)!==old||s.re!==0)throw Error('free reroll');squad42=saved;return true});
 assert(draft);console.log('Draft: free reroll without consuming roll');
 await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
