const fs=require('fs'),vm=require('vm');
const src=fs.readFileSync(process.argv[2],'utf8').split('<script>')[1].split('</script>')[0],mode=process.argv[3];
const stub=new Proxy(function(){return stub},{get(t,k){if(k===Symbol.iterator)return function*(){};if(k===Symbol.toPrimitive)return ()=>'';if(k==='length')return 0;return stub}});
const data=new Map();
const ctx={console,atob,btoa,scrollTo:stub,document:stub,navigator:stub,MutationObserver:stub,localStorage:{getItem:k=>data.get(k)||null,setItem:(k,v)=>data.set(k,v),removeItem:k=>data.delete(k)},location:stub,addEventListener:stub,setTimeout:stub,setInterval:stub,clearTimeout:stub,requestAnimationFrame:stub,matchMedia:stub,performance,URLSearchParams,Image:stub,fetch:async()=>({ok:false}),alert:stub};
ctx.window=ctx;vm.createContext(ctx);vm.runInContext(src,ctx,{timeout:7000});
const test=x=>console.log(vm.runInContext(x,ctx,{timeout:65000}));
if(mode.includes('fm'))test(`(()=>{
 const a=(v,m)=>{if(!v)throw Error(m)};
 let rs=123;Math.random=()=>((rs=(Math.imul(rs,1664525)+1013904223)>>>0)/4294967296);
 fmDraw=()=>{};fmSave=()=>true;live=()=>{};page='fm';
 fmNew(0);fm.half=initial();const ownTeam=liveTeam(),p=ownTeam.find(x=>x.role==='MEI'),m=fm.half;let s=m.side;
 a(ownTeam.length===11&&m.ai.length===11,'elencos iniciais');
 m.ball6=s;m.orders53={};let neutral=fmPositions10(m,ownTeam,s).find(z=>z.v.id===p.id).x;
 m.orders53[p.id]=1;let advance=fmPositions10(m,ownTeam,s).find(z=>z.v.id===p.id).x;
 m.orders53[p.id]=2;let cover=fmPositions10(m,ownTeam,s).find(z=>z.v.id===p.id).x;
 a((s===0?1:-1)*(advance-neutral)>0&&(s===0?1:-1)*(cover-neutral)<0,'posicionamento físico');
 a(fmOrderFactor53(m,p,s,'recover')>1&&fmOrderFactor53(m,p,s,'shot')<1,'troca ataque-defesa');a(fmOrderFactor53(m,p,1-s,'shot')===1,'não altera adversário');a(fmOrderValue53(m,{id:p.id,role:'GOL'},s)===0,'goleiro sem ordem incompatível');
 m.orders53={};a(fmSetOrder53(p.id,1)&&m.orders53[p.id]===1,'ordem salva');a(!fmSetOrder53(p.id,1)&&!fmSetOrder53('inexistente',2)&&!fmSetOrder53(p.id,7),'validação');a(fmSetOrder53(p.id,0)&&!m.orders53[p.id],'reset');
 const baseline=JSON.stringify(fm),results=[[],[],[]];let diff=0;
 for(let seed=100;seed<112;seed++){
  for(let order=0;order<3;order++){
   rs=seed;fm=JSON.parse(baseline);fm.half.orders53={[p.id]:order};let mm=fm.half;for(let i=0;i<36;i++)minute(true);
   const st=mm.player10[p.id];a(Number.isFinite(mm.used[p.id])&&mm.goals.every(Number.isFinite)&&mm.shots.every(Number.isFinite),'estado finito');
   results[order].push({passes:st.passes,shots:st.shots,tackles:st.tackles,used:mm.used[p.id],events:JSON.stringify(mm.events)});
  }
  const i=seed-100;if(results[0][i].events!==results[1][i].events||results[0][i].events!==results[2][i].events)diff++;
 }
 const aggregate=results.map(rows=>Object.fromEntries(['passes','shots','tackles','used'].map(k=>[k,Math.round(rows.reduce((n,r)=>n+r[k],0)*100)/100])));
 a(diff>0,'contrafactual mudou lances');a(aggregate[1].used>aggregate[0].used&&aggregate[2].used<aggregate[0].used,'desgaste coerente');
 // Promotion must only produce the scene on successful move.
 fm=JSON.parse(baseline);fm.half=null;fm.round=0;const png='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+a4V0AAAAASUVORK5CYII=';
 const w=world13();let y={...own()[0],id:999981,name:'João Fictício',role:'ATA',age13:17,custom8:true,photo8:png,num22:37};w.academy=[y];a(promote13(y.id)===true,'promoção confirmada');const e=SacasScenes52.last('fm');a(e?.kind==='academy'&&e.name===y.name&&SacasScenes52.stageHTML(e).includes(png),'cena base com PNG');a(promote13(y.id)===false,'sem duplicação');
 return {counterfactualMatches:36,minutes:36*36,changedSeeds:diff,aggregate,academyScene:true};
})()`);
if(mode.includes('cs'))test(`(()=>{
 const a=(v,m)=>{if(!v)throw Error(m)};
 const l=[{kitDefuse:false},{kitDefuse:true},{kitDefuse:true}],p=[[2,0],[25,0],[60,0]],g=[0,1,2],b=[0,0],pos=i=>p[i];
 a(pickRetaker53(g,pos,b,l,-1,0,40)===0,'nearest');a(pickRetaker53(g,pos,b,l,-1,2,40)===1,'kit próximo');a(pickRetaker53(g,pos,b,l,0,2,40)===0,'não interrompe desarme');a(pickRetaker53(g,pos,b,l,-1,2,6)===0,'kit sem tempo');a(postRadius53(2)>postRadius53(0),'recuo');
 es=esBuild('cs',0);let m={turn:0,cs15:{side:0},kills:[5,19,4,2,1],deaths:[1,4,2,3,0],assists6:[0,6,2,1,0],won:true};
 a(csOrders53(m,false)[0][0]==='Executar A'&&csOrders53(m,true)[2][0]==='Recuar e proteger','ordem TR contextual');
 m.cs15.side=1;a(csOrders53(m,true)[2][0]==='Priorizar kit','ordem CT contextual');a(seriesStar53(m,esPlayers()).i===1,'destaque calculado');m.won=false;a(seriesStar53(m,esPlayers())===null,'sem prêmio derrota');
 let seed=20261222;Math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 page='es';esDraw=()=>{};esSave=()=>{};esTab='Partida';es.event=0;es.fixtures=[1];es.results=[];es.csSeries15={opp:1,side:0,step:3,results:[],maps:['Mirage','Inferno','Nuke'],bans:[],score:[0,0],ready48:true};csBeginMap15();const orig=JSON.stringify(es.match);
 let q=[],seen=[0,0],logged=0,rounds=0;window.setTimeout=f=>{q.push(f);return f};window.clearTimeout=f=>q=q.filter(x=>x!==f);
 for(let side=0;side<2;side++)for(let r=0;r<12;r++){let m=es.match=JSON.parse(orig);m.cs15.side=side;m.cs15.credits=matrix10(5000);csRound15(r%3,2);let limit=200;
  while(q.length&&limit--){
   const v=live50.get(m);if(m.window&&v?.fuse!=null){seen[side]++;esIntervene(2)}else if(m.window){esIntervene(1)}else q.shift()();
  }
  a(m.turn===1,'round encerra');const log=m.cs15.rounds[0].orders53;for(const o of log){a(o.order&&o.side===side,'log contextual');if(o.planted){logged++;a(o.order===(side?'Priorizar kit':'Recuar e proteger'),'comando pós plantio registrado')}}rounds++;
 }
 a(seen[0]>0&&seen[1]>0&&logged===seen[0]+seen[1],'janelas reais dos dois lados');
 return {rules:9,rounds,postPlantTR:seen[0],postPlantCT:seen[1],logged};
})()`);
