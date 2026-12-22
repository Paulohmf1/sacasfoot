const {chromium}=require('playwright'),fs=require('fs'),assert=require('assert'),path=require('path');
(async()=>{
 const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||(fs.existsSync('/usr/lib/chromium/chromium')?'/usr/lib/chromium/chromium':undefined),args:['--no-sandbox','--disable-dev-shm-usage']});
 const root=process.env.SACAS_ROOT||path.join(__dirname,'../output');
 for(const [file,mode] of [['app/index.html','fm'],['cs/app/index.html','cs'],['channel-preview/football/game.html','fm']]){
  const page=await browser.newPage({viewport:{width:1280,height:800}});
  await page.route(/^https?:\/\//,r=>r.abort());
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto('file://'+path.resolve(root,file),{waitUntil:'domcontentloaded'});
  const result=await page.evaluate(async mode=>{
   const a=(x,m)=>{if(!x)throw Error(m)};
   // Draw a detailed translucent non-person image solely as upload test fixture.
   const c=document.createElement('canvas');c.width=900;c.height=1200;const x=c.getContext('2d');
   x.fillStyle='#f6d436';x.fillRect(60,70,780,980);for(let i=0;i<280;i++){x.fillStyle='rgba('+((i*29)%255)+','+((i*65)%255)+','+((i*91)%255)+',0.3)';x.fillRect((i*13)%800,(i*23)%1100,90,70)}
   const f=new File([await new Promise(r=>c.toBlob(r,'image/png'))],'custom.png',{type:'image/png'});
   const data=await compressPng8(f);a(isPhoto8(data)&&plain7(data),'formato e backup');
   const i=new Image();i.src=data;await i.decode();a(i.naturalWidth/i.naturalHeight>.74&&i.naturalWidth/i.naturalHeight<.76,'proporção');a(i.naturalHeight>=384,'definição');a(data.length<=49152,'limite');
   const test=document.createElement('canvas');test.width=i.naturalWidth;test.height=i.naturalHeight;const cx=test.getContext('2d');cx.drawImage(i,0,0);a(cx.getImageData(test.width-1,test.height-1,1,1).data[3]===0,'alfa');
   const old='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+a4V0AAAAASUVORK5CYII=';
   a(isPhoto8(old)&&plain7(old),'legacy');a(!plain7('x'.repeat(20000))&&!isPhoto8('data:image/png;base64,'+'A'.repeat(50000)),'limites');
   a(PH32.stats.cs[0]===80&&PH32.stats.cs[1]===250,'cobertura honesta');
   const linked=mergePhotoCatalog54(PH32,{updated:'2026-12-23T00:00:00Z',football:{},esports:{cs:{}}});a(Object.keys(linked.esports.cs).length===80,'falha fonte preserva acervo');
   a(!validRemote54('https://evil.invalid/photo.png')&&!validRemote54('javascript:alert(1)'),'host seguro');
   const player=mode==='cs'?'ZywOo':'André Ramalho';
   const backup=MEDIA['player:'+player],official=ASSET_SOURCES['player:'+player];
   const name=player;
   const e={mode,kind:'sign',title:mode==='cs'?'ROSTER UPDATE':'NOVA CONTRATAÇÃO',name,club:mode==='cs'?'Team Vitality':'Corinthians',subtitle:mode==='cs'?'AWP':'Zagueiro',detail:mode==='cs'?'Novo titular':'Camisa 34',detailSub:'Demonstração',photo:portraitHTML54(official,backup,name,'s52-photo'),logo:portraitHTML54('',MEDIA[mode==='cs'?'team:Team Vitality':'crest:Corinthians'],name,'s52-logo')};
   SacasScenes52.show(e,true);let stage=document.querySelector('.s54-stage');SacasScenes52.pose(stage,6500);return {dimensions:[i.naturalWidth,i.naturalHeight],bytes:data.length,scene:stage.className,official};
  },mode);
  await page.waitForTimeout(1200);
  await page.evaluate(()=>{const stage=document.querySelector('.s54-stage');SacasScenes52.pose(stage,6500);document.querySelector('[data-s52=play]').click();SacasScenes52.pose(stage,6500)});
  assert.equal(await page.locator('.s54-stage').count(),1);
  const info=await page.locator('.s54-media img').evaluate(i=>({display:i.getBoundingClientRect().width,native:i.naturalWidth,hidden:i.hidden}));
  assert(info.native>0&&!info.hidden&&info.display<=info.native+1,'fallback nítido sem upscale');
  if(file==='app/index.html')await page.screenshot({path:'/tmp/sacas54-desktop.png'});
  await page.setViewportSize({width:390,height:844});
  await page.waitForTimeout(120);
  const noOverflow=await page.locator('.s54-stage').evaluate(s=>s.scrollWidth<=s.clientWidth+1);
  assert(noOverflow,'mobile sem overflow');
  if(file==='app/index.html')await page.screenshot({path:'/tmp/sacas54-mobile.png'});
  await page.locator('[data-s52=skip]').click();assert.equal(await page.locator('.s54-stage').count(),0);
  assert.deepStrictEqual(errors,[],file);
  console.log(file,JSON.stringify({result,info,noOverflow}));
  await page.close();
 }
 await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
