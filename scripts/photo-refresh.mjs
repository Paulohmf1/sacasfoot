// Verified candidate catalogue. Run on the repository's CI runner, not a user's device.
// No writes to game saves or live branches; existing data are only read as fallback.
import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {pathToFileURL} from 'node:url';
const norm=s=>String(s??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9 ]+/g,' ').replace(/\s+/g,' ').trim();
const allowed=new Set(['a.espncdn.com','img-cdn.hltv.org','img.navi.gg','cdn.furia.gg','vitality.gg','cdn.shopify.com','commons.wikimedia.org','upload.wikimedia.org','liquipedia.net','owcdn.net','static.draft5.gg','navi.gg','us.furia.gg','mousesports.com','teamliquid.com','cdn.sanity.io']);
export function validUrl(u){try{const x=new URL(u);return x.protocol==='https:'&&!x.username&&!x.password&&allowed.has(x.hostname)&&u.length<=2048}catch{return false}}
const ua='SacasfootDataBot/1.1 (https://github.com/Paulohmf1/sacasfoot; catalog refresh)';
const png=b=>b.length>=24&&b[0]===137&&b.subarray(1,4).toString()==='PNG'&&b.subarray(12,16).toString()==='IHDR'&&b.readUInt32BE(16)>=48&&b.readUInt32BE(20)>=48;
export function imageMagic(b,logo=false){return png(b)||b.length>=12&&b.subarray(0,4).toString()==='RIFF'&&b.subarray(8,12).toString()==='WEBP'||b.length>=4&&b[0]===255&&b[1]===216&&b[2]===255||logo&&/^\s*(?:<\?xml[^>]*>\s*)?<svg\b/i.test(b.toString('utf8').slice(0,1500))}
const headers={'User-Agent':ua,'Accept':'image/avif,image/webp,image/png,image/jpeg,image/svg+xml,*/*;q=0.2','Range':'bytes=0-2047'};
export async function checkImage(u,logo=false,fetcher=fetch){
 if(!validUrl(u))return false;
 try{
  const r=await fetcher(u,{headers,redirect:'follow',signal:AbortSignal.timeout(8000)});
  if(!r.ok||!validUrl(r.url||u)||!/image\//i.test(r.headers.get('content-type')||'')){await r.body?.cancel();return false}
  const rd=r.body.getReader();let chunks=[],n=0;
  try{while(n<2048){let {done,value}=await rd.read();if(done)break;chunks.push(Buffer.from(value));n+=value.length}}finally{await rd.cancel().catch(()=>{})}
  return !!imageMagic(Buffer.concat(chunks).subarray(0,2048),logo);
 }catch{return false}
}
const decode=s=>String(s||'').replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;|&apos;/g,"'").replace(/&#(\d+);/g,(_,n)=>String.fromCodePoint(+n));
function attributes(tag){const a={};for(const m of tag.matchAll(/([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/g))a[m[1].toLowerCase()]=decode(m[2]??m[3]??m[4]);return a}
export function officialPortraits(html,names,page){
 const found={};
 for(const tag of html.match(/<img\b[^>]*>/gi)||[]){
  const a=attributes(tag),alt=norm(a.alt),nickname=norm((a.alt||'').match(/\(([^()]+)\)\s*$/)?.[1]||'');
  const n=names.find(n=>norm(n)===alt||norm(n)===nickname||alt==='team liquid '+norm(n)+' counter strike');if(!n)continue;
  const candidates=[...(a['data-srcset']||a.srcset||'').split(',').map(s=>s.trim().split(/\s+/)).filter(x=>x[0]).sort((a,b)=>(parseInt(b[1])||1)-(parseInt(a[1])||1)).map(x=>x[0]),a['data-src'],a.src].filter(Boolean);
  for(const candidate of candidates){try{const u=new URL(candidate,page).href;if(validUrl(u)){found[n]=u;break}}catch{}}
 }
 return found;
}
async function pool(items,n,fn){let i=0;await Promise.all(Array.from({length:n},async()=>{while(i<items.length){const item=items[i++];await fn(item)}}))}
const load=async(p,d)=>{try{return JSON.parse(await readFile(p,'utf8'))}catch{return d}};
export async function refresh({leagues,previous={},seed,check=checkImage,now=()=>Date.now(),official=async(url)=>{const r=await fetch(url,{headers:{'User-Agent':ua},signal:AbortSignal.timeout(15000)});return r.ok?await r.text():''},budgetMs=32*60e3}){
 const start=now(),current={football:{},esports:{...(previous.esports||{}),cs:{}},byId:{},crests:{football:{},cs:{}},provenance:{football:{},cs:{},crests:{}},sources:['ESPN','Wikimedia Commons (acervo com identidade de clube)','Acervo CS identificado','Páginas oficiais de organizações'],updated:new Date().toISOString()};
 let total=0,verified=0,kept=0,csVerified=0,csKept=0,clubVerified=0,clubKept=0;
 const task=[];
 for(const l of leagues){const group=current.football[l.code]={};for(const t of l.teams){const dest=group[t.name]={};task.push({kind:'club',team:t});
  for(const p of t.players){total++;task.push({kind:'player',p,t,l,dest})}
 }}
 await pool(task,20,async(item)=>{
  const within=()=>now()-start<budgetMs;
  if(item.kind==='club'){
   const t=item.team,old=previous.crests?.football?.[t.name];const u=t.logo;
   if(within()&&validUrl(u)&&await check(u,true)){current.crests.football[t.name]=u;current.provenance.crests['football:'+t.name]={source:'ESPN',checked:current.updated};clubVerified++}
   else if(validUrl(old)){current.crests.football[t.name]=old;clubKept++}
   return;
  }
  const {p,t,l,dest}=item,id=String(p.id||''),key=l.code+'|'+t.name+'|'+p.name;
  const old=previous.byId?.[id]||previous.football?.[l.code]?.[t.name]?.[p.name];
  const candidate=p.photo||(/^\d+$/.test(id)?'https://a.espncdn.com/i/headshots/soccer/players/full/'+id+'.png':'');
  if(within()&&validUrl(candidate)&&await check(candidate,false)){dest[p.name]=candidate;if(id)current.byId[id]=candidate;current.provenance.football[key]={source:'ESPN',checked:current.updated};verified++}
  else if(validUrl(old)){dest[p.name]=old;if(id)current.byId[id]=old;current.provenance.football[key]={source:'acervo anterior',checked:previous.provenance?.football?.[key]?.checked||null};kept++}
 });
 // Official team pages: exact nickname match only, no positional assumptions.
 const csTasks=[];
 for(const t of seed.rosters){
  let officialHits={};const page=seed.officialPages[t.team];
  if(page)try{officialHits=officialPortraits(await official(page),t.players,page)}catch{}
  for(const n of t.players)csTasks.push({n,t,official:officialHits[n],page});
 }
 await pool(csTasks,6,async({n,t,official,page})=>{
  // Keep earlier known identity if upstream page/API is temporarily unavailable.
  const old=previous.esports?.cs?.[n]||seed.portraits[n];
  for(const candidate of [...new Set([official,seed.portraits[n],old].filter(validUrl))]){
   if(await check(candidate,false)){current.esports.cs[n]=candidate;current.provenance.cs[n]={team:t.team,source:candidate===official?page:'acervo identificado',checked:current.updated};csVerified++;return}
  }
  if(validUrl(old)){current.esports.cs[n]=old;current.provenance.cs[n]={team:t.team,source:'acervo anterior (não revalidado)',checked:previous.provenance?.cs?.[n]?.checked||null};csKept++}
 });
 await pool(Object.entries(seed.crests),6,async([n,u])=>{
  if(await check(u,true)){current.crests.cs[n]=u;current.provenance.crests['cs:'+n]={source:'acervo identificado',checked:current.updated};clubVerified++}
  else if(validUrl(previous.crests?.cs?.[n])){current.crests.cs[n]=previous.crests.cs[n];clubKept++}
  else if(validUrl(u)){current.crests.cs[n]=u;clubKept++}
 });
 current.stats={football:[verified+kept,total],cs:[csVerified+csKept,csTasks.length],verified:{football:verified,cs:csVerified,crests:clubVerified},preserved:{football:kept,cs:csKept,crests:clubKept},leagues:leagues.length,timedOut:now()-start>=budgetMs};
 return current;
}
async function main(){
 const leagues=(await load(process.env.LEAGUES_PATH||'out/data/leagues.json',{})).leagues;
 if(!Array.isArray(leagues)||!leagues.length)throw Error('Banco de ligas ausente; não publicar catálogo vazio.');
 const previous=await load(process.env.PREVIOUS_PHOTOS||'previous/data/photos.json',{});
 const seed=await load('scripts/cs-image-seed.json',null);
 if(!seed?.rosters?.length)throw Error('Seed CS ausente');
 const c=await refresh({leagues,previous,seed});await mkdir('out/data',{recursive:true});await writeFile('out/data/photos.json',JSON.stringify(c));console.log(JSON.stringify(c.stats,null,2));
 if(c.stats.verified.football===0&&c.stats.verified.cs===0)throw Error('Nenhuma foto revalidada. Candidato não homologado.');
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)await main();
