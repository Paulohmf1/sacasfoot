// temporadas inteiras pelo fluxo novo, clicando só no que a tela oferece
const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',headless:true,args:['--no-sandbox']});for(const [org,S] of [[4,2],[30,2],[60,1]]){const p=await b.newPage({viewport:{width:1366,height:900}});const er=[],dl=[];p.on('pageerror',e=>er.push(e.message));p.on('console',m=>/warn|error/.test(m.type())&&!/ERR_|Failed|CORS/.test(m.text())&&er.push(m.text().slice(0,160)));p.on('dialog',d=>{dl.push(d.message().slice(0,80));d.accept()});await p.goto('file://'+process.argv[2]);await p.waitForTimeout(1000);
console.log(JSON.stringify(await p.evaluate(([org,S])=>{page='es';new49(1);esChoose(org);es.tut57=null;es.tutDone57=true;es.sponsor=1;const log=[],kinds={},btn={};let g=0,wk=0,dec=0,acts=0,minE=100;const s0=es.season;
 const st={cash:es.cash,rk:rk48(),sk:avg(esPlayers().map(p=>p.skill)),syn:es.synergy};
 while(es.season<s0+S&&g++<900){esPlayers().forEach(p=>{if(p.contract<3)renew35(esPlayers().indexOf(p),12)});esTab=g%7===0?'Central':'Semana';esDraw();minE=Math.min(minE,avg(esPlayers().map(p=>p.energy)));
  if(es.c54pend){es.c54pend=false;continue}
  const op=view.querySelector('.op2 button');if(op){const all=view.querySelectorAll('.op2 button');const m=w47().inbox.find(m=>!m.done&&m.opts.length);kinds[m.kind]=(kinds[m.kind]||0)+1;dec++;all[Math.floor(Math.random()*all.length)].click();continue}
  if(view.querySelector('.ac47')&&!w47().plan.length){const pr=view.querySelectorAll('.pr2 button');pr[Math.floor(Math.random()*pr.length)].click();acts++;continue}
  const x=[...view.querySelectorAll('.cv2 button.primary')].find(b=>!b.disabled);if(!x){log.push('SEM BOTAO '+esTab+' '+view.innerText.slice(0,200));break}
  let t=x.textContent;if(t==='Jogar a semana')wk++;btn[t]=(btn[t]||0)+1;
  if(t==='Jogar a série'){sim28()}else x.click();}
 return {org:esOwn().name,passos:g,semanas:wk,decisoes:dec,tipos:Object.keys(kinds).length,btn,energiaMin:Math.round(minE),de:st,para:{cash:es.cash,rk:rk48(),sk:avg(esPlayers().map(p=>p.skill)),syn:es.synergy},hist:circ28().history.slice(0,7).map(h=>h.place).join(),log}},[org,S])),'ERR',er.slice(0,4),dl.slice(0,3));await p.close()}await b.close()})();
