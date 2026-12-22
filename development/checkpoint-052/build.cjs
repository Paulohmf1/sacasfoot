const fs=require('fs'),path=require('path'),crypto=require('crypto');
const root=__dirname, input=process.argv[2]||path.join(root,'../checkpoint051/output'), out=process.argv[3]||path.join(root,'output');
const read=n=>fs.readFileSync(path.join(root,'modules',n),'utf8');
const files=[
 ['app/index.html','c0ecdafbfc19313109de70bd5b28b2cd0182a083caecaafe03621426e49beae3',true,true],
 ['cs/app/index.html','cd63aac9234860830e99b1b19b1716fb44f40387a2282c2ec639ca0183fd7da2',true,false],
 ['channel-preview/football/game.html','1919ee4cfecec4433fefd0c5f1489d5cf5a5b3cfb0a9046dd30cbc5a709c9783',false,true]
];
for(const [file,sha,cs,fm] of files){
 let h=fs.readFileSync(path.join(input,file),'utf8');
 if(crypto.createHash('sha256').update(h).digest('hex')!==sha)throw Error('Base divergente '+file);
 const rep=(a,b)=>{if(h.split(a).length!==2)throw Error(file+': ocorrência inválida '+a.slice(0,120)+' '+(h.split(a).length-1)); h=h.replace(a,()=>b)};
 rep('"version":"0.51.0-preview.1"','"version":"0.52.0-preview.1"');
 if(cs){
  rep('+(k.armor?650:0)+k.utility.reduce','+(k.armor?650:0)+(k.kitDefuse?400:0)+k.utility.reduce');
  rep("else if(kind==='armor')v.armor=!v.armor;","else if(kind==='armor')v.armor=!v.armor;else if(kind==='defuse'&&csSideRound15(m)===1)v.kitDefuse=!v.kitDefuse;");
  rep('v.armor=true;for(let j of [0,1,2,3])if(buy>0','v.armor=true;if(buy>0&&csSideRound15(m)===1&&i%2===0&&csCost15(v,carry)+400<=cash)v.kitDefuse=true;for(let j of [0,1,2,3])if(buy>0');
  rep('function buyRival50(credits,carry,turn,score){','function buyRival50(credits,carry,turn,score,ct=false){');
  rep('  for(let j of [0,1,2,3])if((!eco||carry[i]>=2)','  if(ct&&!eco&&i%2===0&&csCost15(v,carry[i])+400<=money)v.kitDefuse=true;\n  for(let j of [0,1,2,3])if((!eco||carry[i]>=2)');
  rep('buyRival50(d.credits[1],d.carry[1],m.turn,m.score)','buyRival50(d.credits[1],d.carry[1],m.turn,m.score,def===1)');
  rep('n=Math.ceil(Math.hypot(dx,dy)/S*1.5);\n  for(let i=0;i<n;i++)','n=Math.max(1,Math.ceil(Math.hypot(dx,dy)/S*1.5));\n  for(let i=0;i<=n;i++)');
  rep('if(!seen[Math.floor((y-oy)/S)*w+Math.floor((x-ox)/S)]||smoke.some','const cx=Math.floor((x-ox)/S),cy=Math.floor((y-oy)/S);\n   if(cx<0||cx>=w||cy<0||cy>=h||!seen[cy*w+cx]||smoke.some');
  rep('defuse:progress});','defuse:progress,need:defuseNeed52(d.loadout[def][defuser])});');
  rep('const retaker=planted?nearest(def,guards,v.bomb):null;','const retaker=planted?(guards.includes(defuser)?defuser:nearest(def,guards,v.bomb)):null;');
  rep('let dest=grid.sites[lane];','let dest=grid.sites[lane]||grid.sites[1];');
  rep('dest=i===retaker||!guards.includes(defuser)?bomb:cover[k]','dest=i===retaker||i===defuser?bomb:cover[k]');
  rep("v.label=progress?'Desarmando · '+progress+'/10':'Retomada em '+site;\n   if(progress>=10){","const need=defuseNeed52(d.loadout[def][defuser]);\n   v.label=progress?'Desarmando · '+progress+'/'+need:'Retomada em '+site;\n   if(progress>=need){");
  rep("if(atk===0&&!planted){if(ordered===0||ordered===2){","if(atk===0&&!planted){d.calls=[ordered,ordered,1,ordered,1];if(ordered===0||ordered===2){");
  rep("else if(elapsed>24||lane===zone)dest=cover[k];","else if((elapsed>24&&!(atk===0&&ordered===1&&i!==runner&&elapsed<42))||lane===zone)dest=cover[k];");
  rep("+CS_UTILITY15.map(([n],j)=>btn35(n,", "+(side===1?btn35('Kit $400','csEquip15('+i+',0,\\'defuse\\')',k.kitDefuse?'on':''):'')+CS_UTILITY15.map(([n],j)=>btn35(n,");
 }
 let addition=(fm?read('football.js'):'')+'\n'+(cs?read('cs.js'):'')+'\n'+read('scenes.js')+'\n'+(fm?read('football-scenes.js'):'')+'\n'+(cs?read('cs-scenes.js'):'')+'\n';
 rep('const initialManager12=SACAS12.target',addition+'\nconst initialManager12=SACAS12.target');
 rep('</head>','<style>\n'+read('scenes.css')+'\n</style></head>');
 fs.mkdirSync(path.dirname(path.join(out,file)),{recursive:true});fs.writeFileSync(path.join(out,file),h);
 console.log(file,crypto.createHash('sha256').update(h).digest('hex'));
}
