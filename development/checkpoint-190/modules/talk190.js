/* 1.9 — conversa com jogador insatisfeito: motivos reais do elenco, personalidade e promessa que o jogo cobra. Usa a caixa de Mensagens que já existe. */
(function(){if(typeof mb32!=='function'||typeof inbox32!=='function')return;
const on=()=>typeof page!=='undefined'&&page==='fm'&&fm&&!fm.challenge&&!fm.unemployed14&&fm.teams?.[fm.club],F=p=>p.name.split(' ')[0];
ICON32.talk='💬';
const H=k=>{let h=5381;for(const c of String(k))h=(h*33+c.charCodeAt(0))>>>0;return h},PS=[['amb','Ambicioso'],['leal','Leal ao clube'],['pro','Profissional'],['tem','Temperamental'],['res','Reservado']],per=p=>PS[H('ps'+(p.espn14??p.id))%PS.length];
/* o que incomoda, medido no elenco de verdade */
function why(p){const L=[],h=(p.hist32||[]).filter(x=>x!=null),st=h.filter(Boolean).length,G=own().filter(x=>x.role===p.role).map(x=>x.skill).sort((a,b)=>b-a),k={GOL:1,DEF:4,MEI:4,ATA:2}[p.role]||3;
 if(h.length>=4&&st<=1&&p.skill>=(G[k]??0))L.push(['min','Joga pouco: '+st+' de '+h.length+' jogos como titular',2]);
 const s=fm.pos30?.[p.id]?.s;if(s&&fm.line.includes(p.id)&&fitNatural056(p,s)<.6)L.push(['pos','Escalado como '+s+', longe da posição dele',2]);
 if(ask26(p)>p.wage*1.25)L.push(['sal','Salário abaixo do que vale: pede '+money27(ask26(p)),1]);
 const f=(fm.form8||[]).slice(-5);if(f.length>=5&&f.filter(x=>x.us>x.them).length<=1)L.push(['res','O time venceu '+f.filter(x=>x.us>x.them).length+' dos últimos 5 jogos',1]);
 if(p.brk190&&abs25()-p.brk190<15)L.push(['pal','Você quebrou uma promessa com ele',3]);
 return L.sort((a,b)=>b[2]-a[2])}
const SAY={min:'Treino todo dia e não vejo o campo. Quero saber qual é o meu lugar aqui.',pos:'Estou jogando numa função que não é a minha. Não consigo render assim.',sal:'Entrego em campo e ganho menos do que deveria. Isso pesa.',res:'Não estou acostumado a perder desse jeito. O que a gente vai mudar?',pal:'O senhor me deu a sua palavra e não cumpriu. Por que eu acreditaria agora?',nada:'Não é nada específico, professor. Só não estou no meu melhor momento.'};
function open(p,mine){const W=why(p),k=W[0]?.[0]||'nada';add32(p,'talk',mine?'Conversa particular':'Quer conversar com você','',[]);const m=mb32().list[0];m.t190={step:0,why:W,k,log:[['e',mine?'Chamou, professor? '+SAY[k]:SAY[k]]]};m.opts=opts(m,p);MSGOPEN32=m.id;return m}
function opts(m,p){const t=m.t190;if(t.step===0)return [['Ouvir até o fim','tk:ouvir','mostra tudo que incomoda'],['Explicar o que você planeja para ele','tk:plano','funciona com quem é profissional ou leal'],['Cobrar mais entrega','tk:cobrar','arriscado com temperamental']];
 const O=[],has=k=>t.why.some(x=>x[0]===k);if(has('min'))O.push(['Prometer 3 jogos como titular em 6','tk:p_min','o jogo cobra']);if(has('pos'))O.push(['Prometer jogar na posição dele','tk:p_pos','nas próximas 5 rodadas']);if(has('sal'))O.push(['Dar o aumento agora','tk:p_sal',money27(ask26(p))+' por mês']);if(has('res')||has('pal')||!O.length)O.push(['Pedir um voto de confiança','tk:voto','depende da relação de vocês']);O.push(['Liberar para ouvir propostas','tk:sair','entra na lista de transferências'],['Encerrar sem prometer nada','tk:fim','']);return O.slice(0,5)}
const say=(m,w,x)=>m.t190.log.push([w,x]);
function done(m,p,d,res){mor32(p,d);m.done=true;m.result=res+' Moral '+(d>=0?'+':'−')+Math.abs(d)+'.';p.talk190=abs25();
 if(d<=-6&&(fm.roles22?.cap===p.id||[...own()].sort((a,b)=>b.skill-a.skill).slice(0,3).includes(p))){for(const x of own())if(x!==p)mor32(x,-2);m.result+=' Ele tem peso no grupo: o elenco sentiu (−2).'}}
function answer(m,k){const p=own().find(x=>x.id===m.pid),t=m.t190;if(!p){m.done=true;m.result='O atleta não está mais no elenco.';return}
 const [ps]=per(p),r=Math.random(),mo=p.morale7??76;
 if(t.step===0){if(k==='ouvir'){say(m,'t','Fala. Quero entender tudo antes de responder.');say(m,'e',t.why.length>1?'Também tem isto: '+t.why.slice(1).map(x=>x[1].toLowerCase()).join('; ')+'.':'É isso. Obrigado por ouvir.');mor32(p,2);t.open=1}
  else if(k==='plano'){say(m,'t','Conto com você. Vou te mostrar onde você entra no time daqui para a frente.');const ok=r<(ps==='pro'||ps==='leal'?.85:ps==='amb'?.5:.6)-(t.k==='pal'?.35:0);say(m,'e',ok?'Bom saber. Mas preciso ver isso acontecer.':'Já ouvi isso antes. Quero algo concreto.');mor32(p,ok?4:-2);t.good=ok?1:0}
  else{say(m,'t','Aqui ninguém tem lugar garantido. Quero mais de você no treino.');const ok=r<(ps==='pro'?.7:ps==='tem'?.12:ps==='amb'?.5:.35);if(!ok&&ps==='tem'){say(m,'e','Então não temos mais o que conversar.');return done(m,p,-10,F(p)+' saiu batendo a porta.')}say(m,'e',ok?'Justo. Vou mostrar em campo.':'Não esperava ouvir isso.');mor32(p,ok?3:-5);t.good=ok?1:0}
  t.step=1;m.opts=opts(m,p);return}
 const b=mb32();switch(k){
  case 'p_min':say(m,'t','Você começa três dos próximos seis jogos. Palavra minha.');say(m,'e','Vou cobrar, professor.');b.prom.push({pid:p.id,type:'minutes',from:abs25(),until:abs25()+6,need:3});return done(m,p,9,'Promessa: 3 jogos como titular em 6 rodadas.');
  case 'p_pos':say(m,'t','A partir de agora você joga na sua posição.');say(m,'e','Era só isso que eu queria.');b.prom.push({pid:p.id,type:'pos190',until:abs25()+5,bad:0});return done(m,p,9,'Promessa: jogar na posição dele por 5 rodadas.');
  case 'p_sal':say(m,'t','O clube reconhece. O reajuste sai hoje.');say(m,'e','Obrigado. Isso muda tudo.');p.wage=ask26(p);return done(m,p,11,'Salário reajustado para '+money27(p.wage)+'.');
  case 'voto':{say(m,'t','Me dá um tempo. A gente vai sair dessa junto.');const ok=r<.35+(mo-50)/120+(ps==='leal'?.25:ps==='amb'?-.1:0)+(t.good?.2:0)+(t.open?.1:0)-(t.k==='pal'?.3:0);say(m,'e',ok?'Tudo bem. Estou com o senhor.':'Tempo eu já dei.');return done(m,p,ok?8:-6,ok?F(p)+' aceitou esperar.':'Ele não se convenceu.')}
  case 'sair':say(m,'t','Se aparecer algo bom para você e para o clube, eu não seguro.');say(m,'e','Agradeço a honestidade.');p.list32=true;return done(m,p,5,F(p)+' entrou na lista de transferências.');
  default:say(m,'t','Por enquanto é isso. Volta ao trabalho.');say(m,'e',ps==='pro'?'Entendido.':'Certo...');return done(m,p,ps==='pro'?-2:-7,'Conversa encerrada sem acordo.')}}
const an0=answer32;answer32=function(id,key){if(!String(key).startsWith('tk:'))return an0.apply(this,arguments);const m=mb32().list.find(x=>x.id===id);if(!m||m.done||fm.half||!m.t190)return;answer(m,key.slice(3));fmSave();fmDraw()};
function call(id){if(!on()||fm.half)return;const p=own().find(x=>x.id===id);if(!p||p.talk190&&abs25()-p.talk190<4)return;const old=mb32().list.find(m=>m.type==='talk'&&!m.done&&m.pid===id);if(old)MSGOPEN32=old.id;else open(p,true);ft='Mensagens';fmSave();fmDraw()}
/* ---------- a cada rodada ---------- */
const fin0=finances;finances=function(){const x=fin0.apply(this,arguments);try{if(on())week()}catch(e){console.warn('tk190',e)}return x};
function week(){const b=mb32(),t=abs25();b.prom=b.prom.filter(q=>{if(q.type!=='pos190')return true;const p=own().find(x=>x.id===q.pid);if(!p)return false;const s=fm.pos30?.[p.id]?.s;if(fm.line.includes(p.id)&&s&&fitNatural056(p,s)<.6)q.bad++;
  if(q.bad>=2){mor32(p,-12);p.brk190=t;add32(p,'promise','Promessa quebrada','O senhor disse que eu jogaria na minha posição. Não foi o que aconteceu.',[['Entendido','pr_ok']]);return false}if(t>=q.until){mor32(p,5);return false}return true});
 for(const m of b.list)if(m.type==='promise'&&/quebrada/.test(m.title)&&m.at===t){const p=own().find(x=>x.id===m.pid);if(p)p.brk190=t}
 for(const m of b.list)if(m.type==='talk'&&!m.done&&t-m.at>=5){const p=own().find(x=>x.id===m.pid);m.done=true;if(p){mor32(p,-6);p.talk190=t}m.result='Você não respondeu a tempo. Moral −6.'}
 if(b.list.some(m=>m.type==='talk'&&!m.done))return;
 const C=own().filter(p=>!(p.talk190&&t-p.talk190<8)&&!recent32(p.id,'talk',8)).map(p=>[p,why(p)]).filter(([p,w])=>w.length&&((p.morale7??76)<62||w[0][2]>=2&&(p.morale7??76)<74));if(!C.length||Math.random()>.55)return;C.sort((a,b)=>b[1][0][2]*10-(b[0].morale7??76)-(a[1][0][2]*10-(a[0].morale7??76)));open(C[0][0],false)}
/* ---------- tela ---------- */
const ib0=inbox32;inbox32=function(){let h=ib0.apply(this,arguments);try{const L=mb32().list,o=L.find(m=>m.id===MSGOPEN32)||L.find(m=>!m.done)||L[0],d=document.createElement('div');d.innerHTML=h;
  if(o?.t190){const p=own().find(x=>x.id===o.pid),t=o.t190,art=d.querySelector('.ibm32'),q=art?.querySelector('.bub32');if(q){const W=t.open||o.done||t.step?t.why:t.why.slice(0,1);q.outerHTML=(p?'<div class="md190"><span>Moral <b>'+Math.round(p.morale7??76)+'%</b></span><span class="p190"><i style="width:'+Math.round(p.morale7??76)+'%"></i></span><span>'+per(p)[1]+'</span></div>':'')+(W.length?'<div class="wy190" style="margin-top:10px">'+W.map(x=>'<span class="'+(x[2]>=2?'hi':'')+'">'+esc(x[1])+'</span>').join('')+'</div>':'')+'<div class="tk190">'+t.log.map(([w,x])=>'<p class="'+(w==='t'?'eu':'')+'">'+esc(x)+'</p>').join('')+'</div>'}
   const box=art?.querySelector('.op32');if(box&&!o.done)box.innerHTML=o.opts.map(([l,k,s])=>'<button onclick="answer32('+o.id+',\''+k+'\')">'+esc(l)+(s?'<small>'+esc(s)+'</small>':'')+'</button>').join('')}
  const low=own().filter(p=>(p.morale7??76)<72).sort((a,b)=>(a.morale7??76)-(b.morale7??76)).slice(0,6);
  if(low.length)d.insertAdjacentHTML('beforeend','<section class="cd190 cl190" style="margin-top:14px"><div class="h190"><div><h3>Chamar para conversar</h3><p>Quem está com a moral mais baixa. Dá para falar com cada um a cada 4 rodadas.</p></div></div><div class="hd190">'+low.map(p=>{const w=p.talk190?4-(abs25()-p.talk190):0;return '<button '+(w>0?'disabled':'')+' onclick="talk190.call('+p.id+')">'+marker8(p,'ph190')+'<span>'+esc(p.name)+'</span><em>'+(w>0?'em '+w+' rod.':Math.round(p.morale7??76)+'%')+'</em></button>'}).join('')+'</div></section>');
  h=d.innerHTML}catch(e){console.warn('tk190 tela',e)}return h};
window.talk190={call,why,open,week,answer,per,opts}})();
