const fs=require('fs'),path=require('path'),crypto=require('crypto');
const root=__dirname,input=process.argv[2]||path.join(root,'../checkpoint053/output'),out=process.argv[3]||path.join(root,'output');
const files=[['app/index.html','d8279eb8e8761be4ef40f02dc33d1d4349f9803b43440dbc7006a04995693ad5'],['cs/app/index.html','dd8670fe7605c5f8707fe1100e0d7c4c586aa90a6ebfff6e996cccbc7c203f62'],['channel-preview/football/game.html','36bfbd7fae826f3fa859dca8fcbeb40747158c9e73d894f9454fa312ddfacdec']];
const read=n=>fs.readFileSync(path.join(root,'modules',n),'utf8');
for(const [file,sha] of files){
 let h=fs.readFileSync(path.join(input,file),'utf8');
 if(crypto.createHash('sha256').update(h).digest('hex')!==sha)throw Error('Base divergente '+file);
 const rep=(a,b)=>{if(h.split(a).length!==2)throw Error(file+' ocorrência inválida '+a.slice(0,100));h=h.replace(a,()=>b)};
 const block=(begin,end,value)=>{const i=h.indexOf(begin),j=h.indexOf(end,i+begin.length);if(i<0||j<0||h.indexOf(begin,i+begin.length)>=0)throw Error(file+' bloco inválido '+begin);h=h.slice(0,i)+value+'\n'+h.slice(j)};
 rep('"version":"0.53.0-preview.1"','"version":"0.54.0-preview.1"');
 rep('v.length>9950','v.length>49152');
 rep('v.length<=10000&&!/[<>','(v.length<=10000||isPhoto8(v))&&!/[<>');
 rep("f.size>1500000){alert('Arquivo acima do limite de 1,5 MB.')","f.size>8000000){alert('Arquivo acima do limite de 8 MB.')");
 block('async function compressPng8(file){','function imageSlot8(',read('compress.js'));
 block(' function stageHTML(e){',' const ease=',read('stage.js'));
 block('  // Load failures show honest identification','  speed.value=',"  preparePortraits54(root,e);");
 rep('stageHTML,pose,last:recent','stageHTML,pose,preparePortraits:preparePortraits54,last:recent');
 rep('O jogo reduz a imagem para caber no save, mantendo a transparência quando possível.','O jogo preserva o recorte e a transparência, com até 768 px e 48 KB por imagem. Se faltar espaço, o PNG anterior é mantido.');
 const seedPath=fs.existsSync(path.join(root,'scripts/cs-image-seed.json'))?path.join(root,'scripts/cs-image-seed.json'):path.join(root,'../../scripts/cs-image-seed.json');
 const seed=JSON.parse(fs.readFileSync(seedPath,'utf8'));
 const snapshot=JSON.parse(read('photo-snapshot.json'));snapshot.esports.cs=seed.portraits;snapshot.crests={cs:seed.crests,football:{}};snapshot.stats.cs=[Object.keys(seed.portraits).length,seed.rosters.reduce((n,t)=>n+t.players.length,0)];
 rep("let PH32=null,PHI32=null,PHK32='';","let PH32="+JSON.stringify(snapshot)+",PHI32=null,PHK32='';");
 block('async function loadPhotos32(){','setTimeout(loadPhotos32,400);',read('catalog.js'));
 rep('const initialManager12=SACAS12.target',read('portrait.js')+'\nconst initialManager12=SACAS12.target');
 rep('</head>','<style>'+read('scene.css')+'</style></head>');
 fs.mkdirSync(path.dirname(path.join(out,file)),{recursive:true});fs.writeFileSync(path.join(out,file),h);
 console.log(file,crypto.createHash('sha256').update(h).digest('hex'));
}
