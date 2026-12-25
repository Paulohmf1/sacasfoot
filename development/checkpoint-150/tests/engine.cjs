const {chromium}=require('playwright');
(async()=>{const N=+process.argv[3]||150;const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',headless:true,args:['--no-sandbox']});
const p=await b.newPage();const er=[];p.on('pageerror',e=>er.push(e.message));p.on('dialog',d=>d.accept());await p.goto('file://'+process.argv[2]);await p.waitForTimeout(1200);

await p.evaluate(()=>{page='fm';coachDraft059={name:'P',pre:false,guide:false};fmNew(0);window.fmSave=fmSave=()=>{};
 window.T=n=>fm.teams.findIndex(x=>x.name===n);
 window.scramble=()=>{const P=alignPoints063(),L=fm.line.filter(id=>P[id].s!=='GOL'),pts=L.map(id=>({...P[id]}));L.forEach((id,i)=>{fm.pos30[id]=pts[(i+5)%L.length]});apply30()};
 window.prepBase=(club)=>{fmNew(T(club));if(fm.cups16)fm.cups16.pending19=null;window.BASE=JSON.stringify(fm);return BASE.length};
 window.one=(setup)=>{fm=JSON.parse(BASE);fmAuto();setup&&(0,eval)(setup);window.OPP=rival().name;launchPrep057=true;try{const c=fm.club,me=fm.teams[c],x=[me.gf||0,me.ga||0];startLive(true);const m=fm.teams[c];return [(m.gf||0)-x[0],(m.ga||0)-x[1]]}finally{launchPrep057=false}}});
const S=JSON.parse(process.argv[4]||'null')||[['Flamengo',''],['Flamengo','scramble()'],['Flamengo',"fm.style='Defesa'"],['Flamengo',"fm.style='Ataque'"],['Chapecoense',''],['Chapecoense','scramble()'],['Chapecoense',"fm.style='Defesa'"],['Chapecoense',"fm.style='Ataque'"]];
for(const [club,setup] of S){const len=await p.evaluate(c=>prepBase(c),club);let w=0,d=0,l=0,gf=0,ga=0,n=0,er1='';const t0=Date.now();
 for(let i=0;i<N;i+=5){const R=await p.evaluate(s=>{const o=[];for(let i=0;i<5;i++)o.push(one(s));return o},setup).catch(e=>{er1=e.message.slice(0,300);return []});for(const [a,b2] of R){n++;gf+=a;ga+=b2;a>b2?w++:a<b2?l++:d++}if(er1)break}
 console.log(club.padEnd(12),'x',await p.evaluate(()=>window.OPP),'|',setup||'base','| V',Math.round(w/n*100),'E',Math.round(d/n*100),'D',Math.round(l/n*100),'| gols',(gf/n).toFixed(2),(ga/n).toFixed(2),'n',n,((Date.now()-t0)/n|0)+'ms',er1)}
console.log(await p.evaluate(()=>{prepBase('Flamengo');fm=JSON.parse(BASE);fmAuto();const a=starters().map(p=>p.name+':'+fit40(starters(),fm.formation,false)[p.id]);scramble();return JSON.stringify([a,starters().map(p=>p.name+':'+fit40(starters(),fm.formation,false)[p.id])])}));
console.log(er.slice(0,5));await b.close()})();