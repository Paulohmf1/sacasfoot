// rend.cjs <jobs.json> <saida.jsonl> : abre o site do clube como navegador (identificado), acha a página do elenco e guarda o HTML pronto
const {chromium}=require('/opt/npm-tools/node_modules/playwright'),fs=require('fs');
const UA='Mozilla/5.0 (compatible; TaDeSacas/2.0; +https://github.com/Paulohmf1/sacasfoot)';
const WD=/elenco|jogador|atleta|profissional|plantel|plantilla|selectie|squad|roster|kader|kadro|jugadores|equipo|elftal|\/teams?\b|a-tak|players|oyuncu|futbolcu|effectif|spelers|spieler|futbolistas|varonil|masculin|trup|spiller|spelar|rosa\b|squadra|herr|a-lag|equipe-pro|premiere|topteam|profile|komanda|igroki|plantel-prof|\/men/i;
const NO=/femen|vrouw|women|jeugd|acad|sub-?\d|u-?\d\d\b|o\d\d\b|fuerzas|esport|noticia|\/news|nieuws|nyhet|ticket|shop|store|tienda|programma|wedstrijd|fixture|calend|result|clasific|partid|match|\.(css|js|png|jpg|pdf|xml)|feed|facebook|instagram|twitter|youtube|tiktok|dame|frau|kvinn|femin|juven|primavera|giovanil|galer|video|histor|sponsor|partner|login|legend|u23|b-team|reserv/i;
const nz=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/ø/g,'o').replace(/ı/g,'i').replace(/[^a-z0-9]+/g,' ').trim();
(async()=>{const J=JSON.parse(fs.readFileSync(process.argv[2]));const out=process.argv[3];const done=new Set(fs.existsSync(out)?fs.readFileSync(out,'utf8').trim().split('\n').filter(Boolean).map(l=>{const o=JSON.parse(l);return o.lg+o.c}):[]);
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',headless:true,proxy:{server:process.env.HTTPS_PROXY},args:['--no-sandbox','--disable-gpu']});
const Q=J.filter(j=>!done.has(j.lg+j.c));
async function work(){let j;while(j=Q.shift()){const ctx=await b.newContext({userAgent:UA,viewport:{width:1300,height:2400}});const p=await ctx.newPage();await p.route('**/*',r=>/^(media|font)$/.test(r.request().resourceType())||/analytics|doubleclick|googletag|facebook|hotjar/.test(r.request().url())?r.abort():r.continue());
 const N=j.names.map(nz).filter(Boolean),res={lg:j.lg,c:j.c,n:N.length,best:0,url:null,err:''};let html=null;const t0=Date.now();
 const see=async u=>{const r=await p.goto(u,{waitUntil:'domcontentloaded',timeout:25000});const st=r?r.status():0;if(st>=400){return -st}
  await p.waitForTimeout(2500);await p.evaluate(async()=>{for(let y=0,h=0;y<14&&h!==document.body.scrollHeight+y;y++){scrollBy(0,1800);await new Promise(r=>setTimeout(r,180))}scrollTo(0,0)}).catch(()=>{});await p.waitForTimeout(500);
  const t=' '+nz(await p.evaluate(()=>(document.body?document.body.innerText:'')+' '+[...document.querySelectorAll('img[alt]')].map(i=>i.alt).join(' ')))+' ';const ni=await p.evaluate(()=>document.images.length+document.querySelectorAll('[style*="url("]').length);
  let s=0;for(const n of N){const w=n.split(' ');if(t.includes(' '+n+' ')||(w.length>1&&t.includes(' '+w.at(-1)+' ')&&t.includes(' '+w[0]+' ')))s++}
  s=Math.min(s,ni);if(s>res.best){res.best=s;res.url=p.url();html=await p.evaluate(()=>{document.querySelectorAll('img').forEach(i=>{if(i.currentSrc&&!i.currentSrc.startsWith('data:')&&i.naturalWidth>20){i.setAttribute('data-src',i.currentSrc);i.removeAttribute('srcset');i.removeAttribute('data-srcset')}});return document.documentElement.outerHTML})}return s};
 try{const h=await see(j.home);if(h===-404){await see(new URL(j.home).origin)}if(h<0&&h!==-404)res.err='http '+(-h);else{const host=new URL(p.url()).hostname.split('.').slice(-2).join('.');
  let L=await p.evaluate(()=>[...document.querySelectorAll('a[href]')].map(a=>[a.href,a.textContent.trim().slice(0,60)]));const base=new URL(p.url()).origin;
  const S=new Map();for(const [u,t] of L){let U;try{U=new URL(u)}catch(e){continue}if(!U.hostname.endsWith(host))continue;const x=U.pathname+' '+t;if(NO.test(x)||!WD.test(x))continue;U.hash='';let v=0;if(/elenco|jogador|atleta|profissional|plantel|plantilla|selectie|squad|roster|kader|kadro|effectif|trup|rosa|spieler|spelar|spiller|jugador|oyuncu|futbolcu|players|igroki|komanda/i.test(x))v+=3;if(/first|primer|1e|eerste|pro|a-lag|herr|a-tak|prima|premiere|profis|men\b|top/i.test(x))v+=2;v-=U.pathname.split('/').length*.3;S.set(U.href,Math.max(v,S.get(U.href)??-9))}
  const T=[...S].sort((a,b)=>b[1]-a[1]).slice(0,7).map(x=>x[0]);for(const q of j.paths||[])if(!T.includes(base+q))T.push(base+q);let bad=0;
  for(const u of T.slice(0,11)){if(res.best>=N.length*.6||Date.now()-t0>150000)break;try{const s=await see(u);if(s===-403||s===-429){if(++bad>1){res.err='http '+(-s);break}}}catch(e){}await p.waitForTimeout(500)}}
 }catch(e){res.err=String(e.message).slice(0,70)}
 if(res.best>=8)fs.writeFileSync('/tmp/t/pg/u'+res.url.replace(/\W+/g,'_').slice(-150),html);
 fs.appendFileSync(out,JSON.stringify(res)+'\n');console.log(res.lg,res.c,res.best+'/'+res.n,res.url||'',res.err);await ctx.close().catch(()=>{})}}
await Promise.all([1,2,3,4].map(work));await b.close()})();
