const fs=require('fs'),path=require('path');
const root=__dirname,src=fs.readFileSync(process.argv[2]||path.join(root,'output/app/index.html'),'utf8');
const read=n=>fs.readFileSync(path.join(root,n),'utf8');
const getJSON=name=>{const i=src.indexOf('const '+name+'=');if(i<0)throw Error(name);const start=src.indexOf('{',i);return JSON.parse(src.slice(start,src.indexOf('};',start)+1))};
function block(begin,end){const i=src.indexOf(begin),j=src.indexOf(end,i);if(i<0||j<0)throw Error(begin);return src.slice(i,j)}
const engine=block('const SacasScenes52=(()=>{','function footballEvent52');
const sources=getJSON('ASSET_SOURCES'),media=getJSON('MEDIA'),seed=JSON.parse(read(fs.existsSync(path.join(root,'scripts/cs-image-seed.json'))?'scripts/cs-image-seed.json':'../../scripts/cs-image-seed.json'));
const names=['André Ramalho','ZywOo','Aleksib','makazze','b1t','iM','w0nderful'];
const keys=[...names.map(x=>'player:'+x),'team:Team Vitality','team:Natus Vincere','crest:Corinthians'];
const demo=Object.fromEntries(keys.map(k=>[k,{u:sources[k]||seed.portraits[k.slice(7)]||'',data:media[k]||''}]));
const css=read(fs.existsSync(path.join(root,'../checkpoint052/modules/scenes.css'))?'../checkpoint052/modules/scenes.css':'../checkpoint-052/modules/scenes.css')+'\n'+read('modules/scene.css');
const helper=block('function validRemote54(u){','function source54(keys)')+block('function photoError54(img){','function footballPhoto54(p)')+block('function isPhoto8(v){','function customImage8(');
const code=`const esc=s=>String(s??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
const SAMPLE=${JSON.stringify(demo)};
${helper}
${read('modules/compress.js')}
${engine}
const $=s=>document.querySelector(s),portrait=(key,name,cls='s52-photo')=>portraitHTML54(SAMPLE[key]?.u,SAMPLE[key]?.data,name,cls);
const team=(key,n)=>portrait(key,n,'s52-logo');
let kind='football',localPng='',custom=null,e,time=0,playing=true,last=null;const motion=!matchMedia('(prefers-reduced-motion: reduce)').matches;
const chosen={
 football:()=>({mode:'fm',kind:'sign',title:'NOVA CONTRATAÇÃO',name:'André Ramalho',club:'Corinthians',subtitle:'Zagueiro',detail:'Camisa 34',detailSub:'Apresentação à imprensa',photo:portrait('player:André Ramalho','André Ramalho'),logo:team('crest:Corinthians','Corinthians')}),
 academy:()=>({mode:'fm',kind:'academy',title:'DA BASE AO PROFISSIONAL',name:'Seu atleta da base',club:'Seu clube',subtitle:'Promoção',detail:'Primeiro contrato',detailSub:'Carreira simulada'}),
 cs:()=>({mode:'cs',kind:'sign',title:'ROSTER UPDATE',name:'ZywOo',club:'Team Vitality',subtitle:'AWP',detail:'Novo titular',detailSub:'Apresentação da line-up',photo:portrait('player:ZywOo','ZywOo'),logo:team('team:Team Vitality','Team Vitality')}),
 mvp:()=>({...chosen.cs(),kind:'mvp',title:'DESTAQUE DA SÉRIE',detail:'MVP da equipe',detailSub:'Exemplo ilustrativo · pós-jogo'}),
 lineup:()=>({mode:'cs',kind:'lineup',title:'LINE-UP CONFIRMADA',name:'Natus Vincere',club:'Natus Vincere',subtitle:'Temporada simulada',logo:team('team:Natus Vincere','Natus Vincere'),players:['Aleksib','makazze','b1t','iM','w0nderful'].map((n,i)=>({name:n,role:['IGL','Entry','Anchor','Rifler','AWP'][i],photo:portrait('player:'+n,n)}))})
};
function draw(){SacasScenes52.pose($('#stage .s52-stage'),time,motion);$('#progress').value=time;$('#elapsed').textContent='0:0'+Math.floor(time/1000)+' / 0:06';$('#pause').textContent=playing?'Pausar':'Continuar'}
function render(){e=chosen[kind]();if(custom&&kind!=='lineup'){e={...e,name:custom.name||'Atleta personalizado',club:custom.club||'Clube personalizado',photo:localPng?portraitHTML54('',localPng,custom.name||'Atleta personalizado','s52-photo'):'',logo:''};}$('#stage').innerHTML=SacasScenes52.stageHTML(e);SacasScenes52.preparePortraits($('#stage'),e);time=0;playing=true;draw();}
function tick(now){if(last!==null&&playing){time=Math.min(6500,time+Math.min(100,now-last)*Number($('#speed').value));if(time===6500)playing=false;draw()}last=now;requestAnimationFrame(tick)}
document.querySelectorAll('[data-kind]').forEach(b=>b.onclick=()=>{kind=b.dataset.kind;document.querySelectorAll('[data-kind]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));render()});
$('#replay').onclick=()=>{time=0;playing=true;draw()};$('#pause').onclick=()=>{if(time===6500)time=0;playing=!playing;draw()};$('#skip').onclick=()=>{time=6500;playing=false;draw()};
$('#file').onchange=async()=>{const file=$('#file').files[0];if(!file)return;$('#status').textContent='Preparando PNG…';try{localPng=await compressPng8(file);const img=new Image();img.src=localPng;await img.decode();$('#status').textContent='Foto preparada: '+img.naturalWidth+' × '+img.naturalHeight+' px. Clique em aplicar.';}catch(err){$('#status').textContent=err.message}};
$('#apply').onclick=()=>{if(kind==='lineup'){kind='cs';document.querySelectorAll('[data-kind]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.kind===kind)))}custom={name:$('#name').value.trim(),club:$('#club').value.trim()};render()};
$('#reset').onclick=()=>{custom=null;localPng='';$('#name').value='';$('#club').value='';$('#file').value='';$('#status').textContent='Exemplo original restaurado.';render()};render();requestAnimationFrame(tick);`;
const result=read('preview-template.html').replace('/*SCENECSS*/',css).replace('/*ENGINE*/',()=>code);
fs.writeFileSync(path.join(root,'preview-2d.html'),result);
new Function(code);console.log('Prévia 2D compilada',result.length);
