const {chromium}=require('playwright');(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
for(const [w,h,tg] of [[1366,900,'d'],[390,844,'m']]){const p=await b.newPage({viewport:{width:w,height:h}});const er=[];p.on('pageerror',e=>er.push(e.message));await p.goto('file://'+process.argv[2]);await p.waitForTimeout(2000);
await p.evaluate(()=>{localStorage.removeItem('sacas.placar090');s89.open();s89.setup('copa');s89.start();s89.roll()});await p.waitForTimeout(300);
await p.screenshot({path:'/tmp/pp5_'+tg+'_roll.png'});
// escolhe o 1º jogador de linha que tenha mais de uma vaga
const r=await p.evaluate(()=>{const S=s89.cur();const t=PPK?null:null;const bts=[...document.querySelectorAll('.pl220:not(:disabled)')];const tags=bts.slice(0,8).map(x=>x.querySelector('.ps220').textContent);const pick=bts.find(bt=>{const sp=bt.querySelector('.ps220');return sp&&sp.querySelectorAll('.pt220').length>=2||/genérico/.test(sp.textContent)&&!/Goleiro/.test(sp.textContent)});(pick||bts[3]).click();
 const cs=[...document.querySelectorAll('.sl089.can,.sl089.cx')].length;return {tags,sel:s89.cur().sel,cs,hint:document.querySelector('.hn220')?.textContent}});
console.log(tg,JSON.stringify(r));await p.screenshot({path:'/tmp/pp5_'+tg+'_sel.png'});
// coloca e depois move
await p.evaluate(()=>{const c=document.querySelector('.sl089.can');if(c)c.click()});await p.waitForTimeout(200);
const mv=await p.evaluate(()=>{const on=[...document.querySelectorAll('.sl089.on')].find(x=>!/GOL/.test(x.title));if(!on)return 'none';on.click();return {tg:document.querySelectorAll('.sl089.tg220').length,hint:document.querySelector('.hn220')?.textContent}});console.log(tg,'move',JSON.stringify(mv));await p.screenshot({path:'/tmp/pp5_'+tg+'_mv.png'});
console.log(tg,'err',er)}
await b.close()})();
