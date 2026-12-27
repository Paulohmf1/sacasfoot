// Casca do site 2.0.14: menu, Managers, Minigames, Saves, guia e versão nas larguras 1366 e 390. Uso: node site214.cjs <app/index.html>. Fotos em /tmp/z_*.png
const {chromium}=require('playwright');(async()=>{const F=process.argv[2],b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
for(const [w,h,tag] of [[1366,900,'d'],[390,844,'m']]){const p=await b.newPage({viewport:{width:w,height:h}});const er=[];p.on('pageerror',e=>er.push(e.message));
await p.goto('file://'+F);await p.waitForTimeout(2500);
const nav=()=>p.evaluate(()=>[...document.querySelectorAll('.nv92 button')].map(x=>(x.classList.contains('on')?'*':'')+x.textContent.trim()).join(' | '));
console.log(tag,'home nav:',await nav());await p.screenshot({path:`/tmp/z_${tag}_home.png`,fullPage:true});
for(const [lbl,fn] of [['managers',()=>go('managers')],['mg',()=>mg214()],['saves',()=>go('saves')],['help',()=>help56()],['helpmini',()=>help56('mini')]]){await p.evaluate(fn);await p.waitForTimeout(700);console.log(tag,lbl,'page=',await p.evaluate(()=>page),'nav:',await nav(),'font:',await p.evaluate(()=>getComputedStyle(document.querySelector('#view h1')||document.body).fontFamily.slice(0,20)));await p.screenshot({path:`/tmp/z_${tag}_${lbl}.png`,fullPage:true})}
await p.evaluate(()=>s100.open());await p.waitForTimeout(500);console.log(tag,'leilao nav:',await nav());
await p.evaluate(()=>go('home'));await p.waitForTimeout(500);await p.evaluate(()=>document.querySelector('.vb214')?.click());await p.waitForTimeout(800);console.log(tag,'upd dialog:',await p.evaluate(()=>!![...document.querySelectorAll('dialog,[role=dialog],div')].find(e=>e.offsetParent&&/Versão em uso/.test(e.textContent)&&e.children.length<12)));
console.log(tag,'errors',er)}
await b.close()})();
