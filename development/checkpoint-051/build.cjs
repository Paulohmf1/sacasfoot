const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const load=(dir,name)=>fs.readFileSync(path.join(__dirname,'modules',dir,name),'utf8');
const applyCs=require('./modules/cs/patch.cjs');
const VERSION='0.51.0-preview.1';
function checked(file,hash){let s=fs.readFileSync(file,'utf8');if(crypto.createHash('sha256').update(s).digest('hex')!==hash)throw Error('Base não reconhecida: '+file);return s}
function one(src,a,b){if(!src.includes(a))throw Error('Âncora ausente: '+a.slice(0,80));return src.replace(a,b)}
function football(src){
 src=one(src,'</style>',load('football','numbers.css')+'\n</style>');
 src=one(src,'const initialManager12=',load('football','numbers.js')+'\n'+load('football','age.js')+'\nconst initialManager12=');
 src=one(src,'Sorteie agora para ver força, potencial, idade e características antes de fundar. Se não sortear, tudo é sorteado na fundação.','Sorteie força, potencial e características. A idade escolhida não muda. Se for aleatória, será definida na fundação.');
 return src;
}
function portal(src){
 const arts=Object.fromEntries(['dado','trajetoria','carreira'].map(k=>[k,'data:image/png;base64,'+fs.readFileSync(path.join(__dirname,'modules/portal/capas',k+'.png')).toString('base64')]));
 src=one(src,'</style>',load('portal','portal.css')+'\n</style>');
 src=src.replaceAll("['cs','lol','val'].map(m=>'<button onclick=", "['cs'].map(m=>'<button onclick=");
 src=one(src,'Object.entries(QUICK11).map(([m,v])=>','Object.entries(QUICK11).filter(([m])=>!["lol","val"].includes(m)).map(([m,v])=>');
 src=one(src,"[['casual','Livre'],['daily','Desafio do dia'],['expert','Especialista']]", "[['casual','Livre'],['expert','Especialista']]");
 src=one(src,'[0,1,2,3,4,5,6,7,10,11].includes(games.indexOf(g))','[0,1,4,5,6,7,10,11].includes(games.indexOf(g))');
 src=one(src,'7 a 0! Campeão invicto sem sofrer gol','Sete vitórias! Campeão invicto sem sofrer gol');
 return one(src,'const initialManager12=',load('portal','portal.js').replace('__CURATED_ART__',JSON.stringify(arts))+'\nconst initialManager12=')
}
function label(s){return one(s,'<title>', '<title>Prévia · ').replace('const SACAS_BUILD12={"version":"0.49.0"','const SACAS_BUILD12={"version":"'+VERSION+'"')}
const [portalBase,csBase,footBase,out]=process.argv.slice(2);
if(!portalBase||!csBase||!footBase||!out)throw Error('Uso: node build.cjs BASE_PORTAL BASE_CS BASE_FUTEBOL PASTA_SAIDA');
const p=checked(portalBase,'5e711c516bfca06cb7f90fdff94a5ee9199e10575bbac088f8bd2c8748e0536a'),c=checked(csBase,'1ace48074cbaa1ffc5ebde5b054caa275b5bf6169cc7d138bf76daacd7626fdb'),f=checked(footBase,'3cf7420868ffd386199161aa50008d2f14ac0c727e96f08867802eed0052bb90');
const outputs={'app/index.html':label(portal(football(applyCs(p,load)))),'cs/app/index.html':label(applyCs(c,load)),'channel-preview/football/game.html':label(football(f))};
for(const [relative,s] of Object.entries(outputs)){const dest=path.join(out,relative);fs.mkdirSync(path.dirname(dest),{recursive:true});fs.writeFileSync(dest,s,{flag:'wx'});console.log(relative,crypto.createHash('sha256').update(s).digest('hex'))}
