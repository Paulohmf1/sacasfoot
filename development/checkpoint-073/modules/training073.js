/* 0.73.0 · Sacasfoot: Centro de Treinamento.
   Inspirado em planos por função de jogos de gestão modernos, com identidade própria.
   Dados ficam em fm.training064 (mesma chave do save): plan073, learn073, log073. Nada antigo é apagado. */
const PLANS073={
 GOL:[['Goleiro de área',['REF','POS','SAI']],['Goleiro líbero',['PES','SAI','POS']]],
 ZAG:[['Marcador',['DES','MAR','FOR','CAB']],['Saída de bola',['PAS','VIS','DES']]],
 LD:[['Lateral defensivo',['DES','MAR','VEL','RES']],['Ala de apoio',['CRU','DRI','VEL','RES']]],
 LE:[['Lateral defensivo',['DES','MAR','VEL','RES']],['Ala de apoio',['CRU','DRI','VEL','RES']]],
 VOL:[['Proteção',['DES','MAR','POS','FOR']],['Organizador',['PAS','VIS','POS']]],
 MC:[['Construção',['PAS','VIS','DRI']],['Box-to-box',['RES','DES','PAS','FIN']]],
 MEI:[['Criador',['PAS','VIS','DRI']],['Infiltrador',['FIN','CHL','DRI']]],
 MD:[['Meia aberto',['CRU','PAS','RES']],['Meia por dentro',['PAS','VIS','DRI']]],
 ME:[['Meia aberto',['CRU','PAS','RES']],['Meia por dentro',['PAS','VIS','DRI']]],
 PD:[['Ponta aberto',['VEL','DRI','CRU']],['Ponta invertido',['DRI','FIN','CHL']]],
 PE:[['Ponta aberto',['VEL','DRI','CRU']],['Ponta invertido',['DRI','FIN','CHL']]],
 CA:[['Referência',['CAB','FOR','FIN']],['Profundidade',['VEL','FIN','POS']]]
};
const EXTRA073=[['Físico',['RES','FOR','VEL']],['Recuperação',[]]];
const POSN073={GOL:'Goleiro',ZAG:'Zagueiro',LD:'Lateral direito',LE:'Lateral esquerdo',VOL:'Volante',MC:'Meio-campo',MEI:'Meia',MD:'Meia direita',ME:'Meia esquerda',PD:'Ponta direita',PE:'Ponta esquerda',CA:'Centroavante'};
function ts073(){const s=trainState064();s.plan073??={};s.learn073??={};s.log073??=[];return s}
function prim073(p){return positionList056(p)[0]||pos40(p)||'MEI'}
function plans073(p){return [...(PLANS073[prim073(p)]||PLANS073.MEI),...EXTRA073]}
/* Plano que a comissão escolheria: o que mais sobe os atributos de maior peso da posição. */
function autoPlan073(p){if(p.energy<65||unavailable(p))return 'Recuperação';const a=attrs22(p)?.a||{},w=W22[p.role]||{};let best=plans073(p)[0][0],score=-1;
 for(const [n,keys] of plans073(p).slice(0,2)){const v=keys.reduce((s,k)=>s+(w[k]||.02)*(99-(a[k]||60)),0);if(v>score){score=v;best=n}}return best}
function plan073(p){const s=ts073();if(s.delegate)return autoPlan073(p);const v=s.plan073[p.id];return v&&[...plans073(p)].some(x=>x[0]===v)?v:autoPlan073(p)}
function planKeys073(p){return (plans073(p).find(x=>x[0]===plan073(p))||[,[]])[1]}
function age073(p){const a=p.age13??25;return a<=20?1.6:a<=23?1.3:a<=27?1:a<=30?.7:a<=33?.45:.25}
function cap073(p){const a=p.age13??25,gap=Math.max(0,cap9(p)-p.skill);return Math.min(8,(a<=23?6:a<=29?4:2)+Math.floor(gap/4))}
function perf073(p){const s=p.season10;if(!s?.games)return 1;const r=s.rating/s.games;return r>=7.2?1.15:r>=6.6?1.05:r<6.2?.9:1}
function staff073(p){let f=1+lvl32('aux')*.07;if(prim073(p)==='GOL')f+=lvl32('gk')*.08;return f}
function rate073(p){const int=st32().plan.int,i=int==='Intensa'?1.25:int==='Leve'?.75:1;return .14*age073(p)*staff073(p)*perf073(p)*i*(p.energy>=60?1:.5)}
/* Aprender posição: semanas pela proximidade tática, idade e comissão. */
function dist073(a,b){if(a===b)return 0;if(a==='GOL'||b==='GOL')return 9;if((adjacent056[a]||[]).includes(b))return 1;if((adjacent056[a]||[]).some(x=>(adjacent056[x]||[]).includes(b)))return 2;return 3}
function weeks073(p,pos){const d=dist073(prim073(p),pos);if(d>3)return Infinity;const base=[0,8,15,26][d],a=p.age13??25,ag=a<=21?.8:a<=26?1:a<=30?1.2:1.45;return Math.round(base*ag/(1+lvl32('ana')*.08+lvl32('aux')*.04))}
function learnable073(p){const have=positionList056(p);return Object.keys(POSN073).filter(x=>!have.includes(x)&&dist073(prim073(p),x)<=3)}
function startLearn073(id,pos){if(!fm||fm.half)return;const p=own().find(x=>x.id===id);if(!p||!learnable073(p).includes(pos))return;ts073().learn073[id]={pos,prog:0,since:fm.season+':'+fm.round};fmSave();fmDraw()}
function stopLearn073(id){if(!fm||fm.half)return;delete ts073().learn073[id];fmSave();fmDraw()}
function setPlan073(id,name){if(!fm||fm.half)return;const s=ts073();if(s.delegate)return;const p=own().find(x=>x.id===id);if(!p||!plans073(p).some(x=>x[0]===name))return;s.plan073[id]=name;fmSave();fmDraw()}
function setGroup073(name){if(!fm||fm.half)return;const s=ts073();if(s.delegate)return;for(const p of own())if(grp073==='Todos'||p.role===grp073){if(plans073(p).some(x=>x[0]===name))s.plan073[p.id]=name}fmSave();fmDraw()}
function makePrimary073(id,pos){if(!fm||fm.half)return;const p=own().find(x=>x.id===id);if(!p)return;const all=positionList056(p);if(!all.includes(pos)||pos===all[0])return;if(!confirm('Tornar '+POSN073[pos]+' a posição principal de '+p.name+'? Idade e atributos não mudam.'))return;setPositions056(p,pos,all.filter(x=>x!==pos));fmSave();fmDraw()}
let grp073='Todos',sel073=null;
function pick073(id){sel073=sel073===id?null:id;fmDraw()}
/* Semana de treino: uma vez por rodada, sem duplicar em recarga. */
trainingWeek064=function(){
 if(fm.challenge||fm.unemployed14)return;const s=ts073(),key=fm.season+':'+fm.round;if(s.last===key)return;s.last=key;
 const int=st32().plan.int;
 s.report=own().map(p=>{const before=p.skill,old=p.xp9||0,e0=p.energy,plan=plan073(p);let change=0,learned=null;
  if(!unavailable(p)){
   if(plan==='Recuperação')p.energy=clamp(p.energy+(int==='Leve'?8:6),0,100);
   else{
    const keys=planKeys073(p),r=rate073(p),cap=cap073(p),a=p.train069??={};
    for(const k of keys){const prior=Number(a[k])||0;a[k]=Math.min(cap,Math.round((prior+r)*100)/100);change+=a[k]-prior}
    const xp=((p.age13??25)<=23?4:(p.age13??25)<=29?2:1)*age073(p)*(p.energy>=60?1:.5)*(int==='Intensa'?1.2:int==='Leve'?.8:1);
    if(p.skill<cap9(p))develop9(p,xp);
    p.energy=clamp(p.energy-(plan==='Físico'?2:0)-(int==='Intensa'?3:int==='Leve'?0:1),0,100);
   }
   const L=s.learn073[p.id];
   if(L){const w=weeks073(p,L.pos);L.prog=Math.min(100,Math.round((L.prog+100/Math.max(1,w))*10)/10);
    if(L.prog>=100){const all=positionList056(p);if(!all.includes(L.pos))setPositions056(p,all[0],[...all.slice(1),L.pos]);learned=L.pos;delete s.learn073[p.id];s.log073.unshift({s:fm.season,r:fm.round,id:p.id,name:p.name,pos:L.pos});s.log073=s.log073.slice(0,30);
     try{letter25('aviso','Nova posição: '+p.name,p.name+' concluiu a adaptação como '+POSN073[L.pos]+'. Agora joga ali sem improviso.')}catch(e){}}}
  }
  return {id:p.id,focus:plan,delta:p.skill-before,xp:Math.max(0,(p.xp9||0)-old+(p.skill-before)*100),energy:p.energy-e0,attribute:Math.round(change*100)/100,learned}});
 const h=s.history069??=[];h.unshift({season:fm.season,round:fm.round,intensity:int,up:s.report.filter(x=>x.delta>0).length,xp:s.report.reduce((a,x)=>a+x.xp,0),attr:Math.round(s.report.reduce((a,x)=>a+x.attribute,0)*10)/10,energy:Math.round(avg(own().map(p=>p.energy)))});s.history069=h.slice(0,12);
};
/* Ganhos de atributo valem no motor (encaixe, bola parada, fadiga…), com teto por idade e potencial. */
if(typeof attrs069==='function')attrs22=function(p){let v=attrs069(p);if(!v||!p?.train069)return v;const cap=cap073(p),a={...v.a};for(const k of Object.keys(a))a[k]=Math.min(99,a[k]+Math.round(Math.min(cap,Math.max(0,Number(p.train069[k])||0))));return {...v,a}};

function bar073(v,max=100,cls=''){return '<i class="bar073 '+cls+'"><b style="width:'+Math.max(0,Math.min(100,v/max*100))+'%"></b></i>'}
function forecast073(p,L){const w=weeks073(p,L.pos),left=Math.max(0,Math.ceil((100-L.prog)/100*w));return left<=1?'≈ 1 semana':'≈ '+Math.max(1,Math.round(left*.85))+'–'+Math.ceil(left*1.2)+' semanas'}
function detail073(p){
 const a=attrs22(p).a,keys=planKeys073(p),r=rate073(p),cap=cap073(p),t=p.train069||{},L=ts073().learn073[p.id],all=positionList056(p),s=ts073();
 const rows=Object.keys(W22[p.role]||{}).concat(keys).filter((k,i,x)=>x.indexOf(k)===i).slice(0,8).map(k=>{const on=keys.includes(k),got=Number(t[k])||0,next=on?Math.min(cap,got+r*4):got,up=Math.round(next)-Math.round(got);return '<div class="at073 '+(on?'on':'')+'"><span>'+AT22[k]+'</span>'+bar073(a[k],99)+'<b>'+a[k]+'</b><em>'+(on&&up>0?'+'+up+' em 4 sem.':on?(got>=cap?'no teto':'em evolução'):'')+'</em></div>'}).join('');
 return '<div class="side073" aria-label="Treino de '+esc(p.name)+'"><div class="hd073">'+marker8(p,'fm-photo')+'<div><b>'+esc(p.name)+'</b><small>'+all.map(x=>x===all[0]?'<strong>'+x+'</strong>':x).join(' · ')+' · '+(p.age13??'—')+' anos</small></div><button class="x073" onclick="pick073('+p.id+')" aria-label="Fechar">×</button></div>'
 +'<div class="ovr073"><div><small>OVR</small><b>'+p.skill+'</b></div><div><small>Potencial</small><b>'+cap9(p)+'</b></div><div><small>Ritmo de evolução</small><b>'+(r>=.2?'Alto':r>=.12?'Médio':'Baixo')+'</b></div></div>'
 +'<h4>Plano individual'+(s.delegate?' <small>· escolhido pela comissão</small>':'')+'</h4><div class="plans073">'+plans073(p).map(([n,k])=>'<button '+(s.delegate?'disabled ':'')+'class="'+(plan073(p)===n?'on':'')+'" onclick="setPlan073('+p.id+',\''+n+'\')"><b>'+n+'</b><small>'+(k.length?k.map(x=>AT22[x]).join(', '):'recupera energia')+'</small></button>').join('')+'</div>'
 +'<h4>Atributos</h4><div class="ats073">'+rows+'</div><p class="hint">Teto do treino: +'+cap+' por atributo (idade e potencial). Desenvolvimento é permanente; forma e moral variam jogo a jogo.</p>'
 +'<h4>Posições</h4>'+(L?'<div class="learn073"><div><b>Aprendendo '+POSN073[L.pos]+'</b><small>'+Math.round(L.prog)+'% · previsão '+forecast073(p,L)+'</small></div>'+bar073(L.prog)+'<button onclick="stopLearn073('+p.id+')">Parar</button></div>':'')
 +'<div class="pos073">'+all.map(x=>'<span class="have">'+x+(x===all[0]?' · principal':'<button onclick="makePrimary073('+p.id+',\''+x+'\')">tornar principal</button>')+'</span>').join('')+'</div>'
 +(L?'':'<div class="learnable073">'+learnable073(p).sort((x,y)=>weeks073(p,x)-weeks073(p,y)).map(x=>'<button onclick="startLearn073('+p.id+',\''+x+'\')"><b>'+x+'</b><small>'+POSN073[x]+' · ~'+weeks073(p,x)+' sem.</small></button>').join('')+'</div>')
 +'</div>'}
function trainingCenter073(){
 const s=ts073(),P=own(),st=st32(),pl=st.plan,list=P.filter(p=>grp073==='Todos'||p.role===grp073),rep=s.report||[];
 const avgE=Math.round(avg(P.map(p=>p.energy))),low=P.filter(p=>p.energy<65).length,learning=Object.keys(s.learn073).length,last=s.history069?.[0];
 const top='<section class="top073"><div><small>Condição do elenco</small><b>'+avgE+'%</b>'+bar073(avgE,100,avgE<65?'warn':'')+'<span>'+low+' com energia baixa</span></div><div><small>Último treino</small><b>'+(last?'+'+last.attr+' atrib.':'—')+'</b><span>'+(last?last.up+' subiram de OVR':'acontece após a próxima rodada')+'</span></div><div><small>Aprendendo posição</small><b>'+learning+'</b><span>'+(s.log073[0]?'última: '+esc(s.log073[0].name.split(' ').slice(-1)[0])+' · '+s.log073[0].pos:'escolha no atleta')+'</span></div><div><small>Entrosamento</small><b>'+Math.round(st.fam)+'%</b>'+bar073(st.fam)+'<span>plano coletivo · '+esc(pl.foco)+'</span></div></section>';
 const coll='<section class="coll073"><div class="hd073"><h3>Preparação coletiva</h3><span>vale para todas as rodadas até você mudar</span></div><div class="row073"><small>Carga</small><div class="chips072">'+INT32.map(([n,d])=>'<button title="'+esc(d)+'" class="'+(pl.int===n?'on':'')+'" onclick="plan32(\'int\',\''+n+'\')">'+n+'</button>').join('')+'</div></div><div class="row073"><small>Foco do grupo</small><div class="chips072">'+FOCO32.map(([n,i,d])=>'<button title="'+esc(d)+'" class="'+(pl.foco===n?'on':'')+'" onclick="plan32(\'foco\',\''+n+'\')">'+n+'</button>').join('')+'</div></div><p class="hint">'+esc(INT32.find(x=>x[0]===pl.int)?.[1]||'')+' Treino físico e recuperação tratam a condição; o plano individual desenvolve atributos.</p></section>';
 const groups='<div class="grp073 chips072">'+['Todos','GOL','DEF','MEI','ATA'].map(g=>'<button class="'+(grp073===g?'on':'')+'" onclick="grp073=\''+g+'\';fmDraw()">'+g+'</button>').join('')+'<span class="sp073"></span><button class="'+(s.delegate?'on':'')+'" onclick="delegateTrain064()">'+(s.delegate?'Comissão escolhe os planos':'Delegar à comissão')+'</button></div>';
 const rows=list.map(p=>{const L=s.learn073[p.id],v=rep.find(x=>x.id===p.id),all=positionList056(p);return '<button class="pl073 '+(sel073===p.id?'on':'')+'" onclick="pick073('+p.id+')">'+marker8(p,'fm-photo')+'<span class="n073"><b>'+esc(p.name)+'</b><small>'+all.join(' · ')+' · '+(p.age13??'—')+' anos</small></span><span class="o073"><b>'+p.skill+'</b><small>/ '+cap9(p)+'</small></span><span class="p073"><b>'+esc(plan073(p))+'</b><small>'+(L?'aprendendo '+L.pos+' · '+Math.round(L.prog)+'%':v&&v.attribute>0?'+'+v.attribute+' no último treino':p.skill>=cap9(p)?'no potencial · ajusta atributos':'em evolução')+'</small></span><span class="e073">'+bar073(p.energy,100,p.energy<65?'warn':'')+'<small>'+Math.round(p.energy)+'%</small></span></button>'}).join('');
 const sel=sel073!=null&&P.find(p=>p.id===sel073);
 const hist=(s.history069||[]).length?'<details class="hist073"><summary>Histórico de treinos</summary><table><thead><tr><th>Rodada</th><th>Carga</th><th>Atributos</th><th>OVR +</th><th>Energia</th></tr></thead><tbody>'+s.history069.map(h=>'<tr><td>T'+h.season+' R'+h.round+'</td><td>'+esc(h.intensity)+'</td><td>+'+(h.attr??'—')+'</td><td>'+h.up+'</td><td>'+h.energy+'%</td></tr>').join('')+'</tbody></table>'+(s.log073.length?'<p class="hint">Posições aprendidas: '+s.log073.slice(0,6).map(x=>esc(x.name)+' → '+x.pos).join(' · ')+'</p>':'')+'</details>':'';
 return '<div class="tc073">'+top+'<section class="dev073"><div class="hd073"><h3>Desenvolvimento</h3><span>Toque num atleta para ver plano, atributos e posições</span></div>'+groups+'<div class="wrap073'+(sel?' open':'')+'"><div class="list073">'+rows+'</div>'+(sel?detail073(sel):'')+'</div></section>'+coll+hist+'</div>'}
/* Treino passa a ser só o novo centro. */
const draw073=fmDraw;
fmDraw=function(){const r=draw073.apply(this,arguments);if(fm&&!fm.half&&!fm.challenge&&!fm.unemployed14&&page==='fm'&&ft==='Treino')try{
 [...view.children].forEach(n=>{if(n.matches('.summary069,.nav068,.training068,.history069,.tr32,.panel.tr064')||n.querySelector?.('.training068'))n.remove()});
 if(!view.querySelector('.tc073'))view.insertAdjacentHTML('beforeend',trainingCenter073());
}catch(e){console.error('training073',e)}return r};
