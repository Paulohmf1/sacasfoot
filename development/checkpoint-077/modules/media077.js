/* 0.77.0 · Sacasfoot: coletiva 2 (patrocínios no painel, foto do treinador, perguntas variadas, respostas embaralhadas
   e efeitos escondidos que mudam a cada entrevista), notícias com arte de clube e campeonatos de base simulados. */
const rnd077=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
function pick077(a){return a[Math.floor(Math.random()*a.length)]}
function shuffle077(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function last077(n){return own().filter(p=>fm.line.includes(p.id))}
function coachImg077(cls){const c=fm.coach059,t=fm.teams[fm.club],data=c?.photo||t?.coachPhoto8||'';let h=data?customImage8(data,c?.name||t.coach,cls):'';if(!h){const k=coach8?.(t)||'';if(/<img/.test(k))h=k.replace(/class="[^"]*"/,'class="'+cls+'"')}return h}
function sponsors077(){const t=fm.teams[fm.club],s=st25(t),out=[];if(s?.spons?.brand)out.push(s.spons.brand);if(t.sponsor077)out.push(t.sponsor077);return out}
function ctx077(q){const d=q.us-q.them,rank=(fmTable().findIndex(x=>x.id===fm.club)+1)||0;return {d,win:d>0,loss:d<0,draw:d===0,big:Math.abs(d)>=3,rank,star:q.player067,opp:q.opp,comp:q.competition}}
const Q077={
 win:['O que decidiu a vitória contra o {opp}?','A equipe convenceu hoje?','Dá para sonhar mais alto depois desse resultado?','Qual recado essa vitória deixa para o vestiário?'],
 big:['Goleada sobre o {opp}. O time chegou no auge?','Foi o melhor jogo da temporada?','Existe risco de acomodação depois de um placar tão largo?'],
 draw:['O empate com o {opp} foi justo?','Faltou o quê para vencer hoje?','O ponto conquistado agrada?'],
 loss:['O que explica a derrota para o {opp}?','A torcida saiu na bronca. Qual é a sua resposta?','O cargo está ameaçado depois desse resultado?','Onde o time errou mais hoje?'],
 heavy:['Uma derrota pesada dessas abala o grupo?','Como reerguer o time depois desse placar?']};
function answers077(c){const star=c.star,tg=last077().filter(p=>p.name!==star).sort((a,b)=>(a.form6??70)-(b.form6??70))[0];const short=n=>String(n||'').split(' ').slice(-1)[0];
 const A={
  grupo:{k:'team',say:pick077(['O mérito é do grupo inteiro. Todo mundo se entregou.','Não tem estrela aqui: quem ganha ou perde é o elenco.','Sinto orgulho da forma como o time se comportou.'])},
  humilde:{k:'patience',say:pick077(['Ainda há muito a melhorar. Vamos analisar com calma.','Um jogo não define nada. Pés no chão.','Temos que corrigir detalhes antes do próximo compromisso.'])},
  craque:star?{k:'confidence',say:pick077([star+' fez a diferença. É um jogador de outro nível.','Quando '+short(star)+' joga assim, fica tudo mais fácil.',short(star)+' mostrou por que é peça fundamental.'])}:null,
  cobrar:{k:'patience',say:pick077(['Não aceito essa postura. Vou cobrar o grupo internamente.','Faltou intensidade. Quem não estiver pronto vai para o banco.','Esse padrão não serve para um clube como o nosso.'])},
  desmotivar:tg?{k:'confidence',target:tg.id,say:pick077([tg.name+' não esteve à altura hoje. Precisa render muito mais.','Esperava bem mais de '+short(tg.name)+'. Do jeito que está, fica difícil manter.',short(tg.name)+' errou demais. Ele sabe que deve muito.'])}:null,
  torcida:{k:'confidence',say:pick077(['Esse resultado é para o torcedor, que nunca abandona.','Peço que a torcida continue com a gente. Ela é decisiva.','A arquibancada empurrou o time do começo ao fim.'])},
  arbitragem:{k:'patience',say:pick077(['A arbitragem interferiu no resultado. Lances claros não foram marcados.','Não vou me esconder atrás do apito, mas hoje pesou.'])},
  confiante:{k:'confidence',say:pick077(['Pode cobrar: a próxima vai ser diferente.','Este time vai brigar lá em cima, tenho certeza.','Ninguém nos tira do caminho que traçamos.'])}};
 const pool=c.win?['grupo','humilde','craque','confiante','torcida']:c.loss?['cobrar','humilde','arbitragem','torcida','confiante','grupo']:['humilde','grupo','arbitragem','confiante','craque'];
 const keep=shuffle077(pool.filter(k=>A[k])).slice(0,3);if(A.desmotivar)keep.push('desmotivar');
 return shuffle077(keep.map(k=>({tone:k,...A[k]})))}
/* Efeitos escondidos: dependem do contexto e variam a cada coletiva. */
function effect077(o,c){const team=n=>{for(const x of own())x.morale7=clamp((x.morale7??76)+n,0,100)},cf=fm.conf32,fans=n=>{if(cf)cf.fans=clamp(cf.fans+n,0,100)},board=n=>{if(cf)cf.board=clamp(cf.board+n,0,100)};
 switch(o.tone){
  case 'grupo':team(c.big&&c.win&&Math.random()<.3?-1:rnd077(0,2));break;
  case 'humilde':board(rnd077(0,2));if(Math.random()<.25)team(-1);break;
  case 'craque':{const p=own().find(x=>x.name===c.star);if(p)p.morale7=clamp((p.morale7??76)+rnd077(3,7),0,100);if(Math.random()<.35)team(-1);break}
  case 'cobrar':board(rnd077(1,3));team(c.loss&&Math.random()<.4?1:-rnd077(1,3));break;
  case 'desmotivar':{const p=own().find(x=>x.id===o.target);if(p){p.morale7=clamp((p.morale7??76)-rnd077(6,12),0,100);p.form6=clamp((p.form6??70)-rnd077(1,4),35,100)}if(Math.random()<.5)team(-1);if(Math.random()<.4)fans(1);break}
  case 'torcida':fans(rnd077(1,4));if(Math.random()<.3)board(-1);break;
  case 'arbitragem':fans(rnd077(0,2));board(-rnd077(1,2));break;
  case 'confiante':fans(rnd077(1,3));if(c.loss)board(-1);else team(rnd077(0,1));break}}
let press077=null;
showPress074=function(){const q=pressDue074();if(!q||document.getElementById('press074'))return;const c=ctx077(q),t=fm.teams[fm.club],opp=allTeams26().find(x=>x.name===q.opp),name=fm.coach059?.name||t.coach||'Treinador';
 const qs=c.loss&&c.big?Q077.heavy:c.win&&c.big?Q077.big:c.win?Q077.win:c.loss?Q077.loss:Q077.draw,question=pick077(qs).replace('{opp}',q.opp);
 press077={q,c,question,opts:answers077(c)};press074=press077;
 const k=kit37(t),sp=sponsors077(),tiles=[];for(let i=0;i<12;i++)tiles.push(i%4===1&&sp[0]?'<span class="sp077">'+esc(sp[0])+'</span>':i%4===3?'<span class="br077">TÁ DE SACAS</span>':'<span class="cl077">'+clubBadge8(t,'realcrest wc077')+'<i>'+esc(t.name.toUpperCase())+'</i></span>');
 const photo=coachImg077('p074photo');
 const d=document.createElement('div');d.id='press074';d.className='press074'+(reduce074()?' still':'');d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');d.setAttribute('aria-label','Coletiva pós-jogo');
 d.innerHTML='<div class="room074" style="--c1:'+esc(k.c1)+';--c2:'+esc(k.c2)+'"><div class="wall077">'+tiles.join('')+'</div><div class="flash074"><i></i><i></i><i></i></div>'
  +'<div class="score074"><span>'+clubBadge8(t,'realcrest s074')+'</span><b>'+q.us+' × '+q.them+'</b><span>'+(opp?clubBadge8(opp,'realcrest s074'):'')+'</span><small>'+esc(q.competition)+' · '+esc(q.opp)+'</small></div>'
  +'<div class="coach074">'+(photo||'<span class="init074">'+esc(name.split(/\s+/).map(x=>x[0]||'').slice(0,2).join('').toUpperCase())+'</span>')+'<b>'+esc(name)+'</b></div><div class="desk077"><span>'+(sp[0]?esc(sp[0])+' · ':'')+esc(t.name)+'</span><i class="mic074"></i><i class="mic074"></i><i class="mic074"></i></div></div>'
  +'<div class="qa074"><small>COLETIVA PÓS-JOGO</small><h2>'+esc(question)+'</h2><div class="opts074 opts077">'+press077.opts.map((o,i)=>'<button onclick="answer074('+i+')"><span>“'+esc(o.say)+'”</span></button>').join('')+'</div><button class="skip074" onclick="answer074(-1)">Pular coletiva</button></div>';
 document.body.append(d);d.querySelector('.opts074 button')?.focus();document.addEventListener('keydown',key074)};
answer074=function(i){const P=press077,el=document.getElementById('press074');document.removeEventListener('keydown',key074);
 if(!P){el?.remove();return}
 if(i<0){pressAnswer059('skip');el?.remove();press077=press074=null;return}
 const o=P.opts[i];pressQuiet074=true;
 try{effect077(o,P.c);pressAnswer059(o.k);const n=world13().news?.[0];if(n&&n.kind==='coletiva'){n.text=(fm.coach059?.name||fm.teams[fm.club].coach)+': “'+o.say+'”';n.press074={q:P.question}}fmSave()}finally{pressQuiet074=false}
 if(el){el.querySelector('.qa074').innerHTML='<small>RESPOSTA REGISTRADA</small><h2>“'+esc(o.say)+'”</h2><p class="hint">A repercussão aparece no vestiário, na diretoria e na torcida ao longo dos próximos dias.</p><button class="primary" onclick="document.getElementById(\'press074\')?.remove();press074=press077=null;fmDraw()">Continuar</button>';el.querySelector('.qa074 button')?.focus()}
 fmDraw()};

/* ---------- Notícias: arte com cores e escudo do clube ---------- */
function cols077(t){const k=kit37(t);return [k.c1||'#2b3440',k.c2||'#fff']}
function bg077(a,b){const A=a?cols077(a)[0]:'#24262b',B=b?cols077(b)[0]:A;return 'style="--a:'+esc(A)+';--b:'+esc(B)+'"'}
art074=function(x,all,pool){const q=x.match069,text=String(x.text);
 if(x.kind==='coletiva'){const ph=coachImg077('np077'),t=fm.teams[fm.club];return '<div class="art077 press" '+bg077(t)+'>'+(ph||icon074('coletiva'))+'<i class="micart077"></i>'+'<span class="wm077">'+clubBadge8(t,'realcrest')+'</span></div>'}
 if(q){const h=team074(q.name,all),a=team074(q.opp,all);return '<div class="art077 match" '+bg077(h,a)+'><span>'+(h?clubBadge8(h,'realcrest c077'):'')+'</span><b>'+q.us+'<em>–</em>'+q.them+'</b><span>'+(a?clubBadge8(a,'realcrest c077'):'')+'</span></div>'}
 const people=pool.filter(({p})=>p.name.length>4&&nameRe074(p.name).test(text)),person=people.length===1?people[0]:null,ph=person&&photo074(person.p);
 if(x.kind==='mercado'){const m=text.match(/·\s*([^·→]+?)\s*→\s*([^·]+?)\s*·\s*(.+)$/);if(m){const A=team074(m[1].trim(),all),B=team074(m[2].trim(),all);return '<div class="art077 move" '+bg077(A,B)+'>'+(ph?'<span class="cut077">'+ph+'</span>':'')+'<span class="mv077">'+(A?clubBadge8(A,'realcrest c077'):'<em>'+esc(m[1])+'</em>')+'<i>→</i>'+(B?clubBadge8(B,'realcrest c077'):'<em>'+esc(m[2])+'</em>')+'</span><b class="fee077">'+esc(fmt074(m[3]))+'</b></div>'}}
 if(ph){return '<div class="art077 person" '+bg077(person.t)+'><span class="wm077">'+clubBadge8(person.t,'realcrest')+'</span><span class="cut077">'+ph+'</span></div>'}
 const club=find074(text,all);if(club)return '<div class="art077 club" '+bg077(club)+'><span class="wm077">'+clubBadge8(club,'realcrest')+'</span>'+clubBadge8(club,'realcrest c077')+'</div>';
 if(x.kind==='base')return '<div class="art077 base" '+bg077(fm.teams[fm.club])+'>'+icon074('base')+'<b class="tag077">BASE</b></div>';
 return '<div class="art077 icon" '+bg077(fm.teams[fm.club])+'>'+icon074(x.kind)+'</div>'};
/* Títulos antigos da Copinha em saves existentes. */
{const f077=fmt074;fmt074=function(t){return f077(String(t).replace(/^Copinha simulada: (.+?) é campeão da edição da carreira\./,'$1 conquista a Copa São Paulo de Futebol Júnior').replace(/no ciclo da Copinha/,'durante a Copa São Paulo'))}}

/* ---------- Campeonatos de base (simulados, viram notícia) ---------- */
const YOUTH077=[[12,'Copa do Brasil Sub-20'],[22,'Brasileirão Sub-17'],[30,'Brasileirão Sub-20'],[34,'Copa do Brasil Sub-17']];
function youthPower077(t){const top=[...t.players].map(p=>p.skill).sort((a,b)=>b-a).slice(0,14);let v=avg(top);const me=t===fm.teams[fm.club];if(me){try{v+=(trainState064?.().youth??0)}catch(e){}v+=own().filter(p=>(p.age13??25)<=20).length*.4}return v+Math.random()*10}
function youthCup077(name){const T=fm.teams.slice().sort((a,b)=>youthPower077(b)-youthPower077(a)).slice(0,16);let round=shuffle077(T),stages=['oitavas','quartas','semifinal','final'],mine='';const me=fm.teams[fm.club];
 for(const st of stages){const next=[];for(let i=0;i<round.length;i+=2){const a=round[i],b=round[i+1];let x=rnd077(0,3),z=rnd077(0,3);const pa=youthPower077(a),pb=youthPower077(b);if(pa>pb+4)x++;if(pb>pa+4)z++;let w=x>z?a:z>x?b:(Math.random()<.5?a:b),pens=x===z;
   if(a===me||b===me){mine=w===me?(st==='final'?'campeão':''):(st==='semifinal'?'na semifinal':st==='final'?'na final':'nas '+st)}
   if(st==='final'){const loser=w===a?b:a;worldNews13(w.name+' conquista a '+name+' ao vencer o '+loser.name+' por '+Math.max(x,z)+' a '+Math.min(x,z)+(pens?' (nos pênaltis)':'')+' na final','base');if(mine==='campeão'){for(const p of own())if((p.age13??25)<=20)p.morale7=clamp((p.morale7??76)+4,0,100)}}
   next.push(w)}round=next}
 if(!T.includes(me))worldNews13('Sub-20 do '+me.name+' não se classificou para a '+name,'base');else if(mine&&mine!=='campeão')worldNews13(mine==='na final'?'Base do '+me.name+' é vice da '+name:'Base do '+me.name+' cai '+mine+' da '+name,'base')}
if(typeof finances==='function'){const fin077=finances;finances=function(m){const r=fin077.apply(this,arguments);try{if(fm&&!fm.challenge&&typeof league057==='function'&&league057().startsWith('bra.')){fm.youth077??={};for(const [rd,name] of YOUTH077){const key=fm.season+':'+name;if(fm.round===rd&&!fm.youth077[key]){fm.youth077[key]=1;youthCup077(name)}}}}catch(e){console.error('youth077',e)}return r}}
/* Notícias: renovações de outros clubes viram um resumo por rodada; rótulos para contratos e competições. */
KIND074['contratos']='Contratos';KIND074['competição']='Competições';
{const nv077=newsView074;newsView074=function(){const W=world13(),orig=W.news||[],me=fm.teams[fm.club]?.name||'';
 const out=[],agg={};for(const x of orig){if(x.kind==='contratos'&&!String(x.text).includes(me)){const k=x.season+':'+x.round;if(!agg[k]){agg[k]={kind:'contratos',season:x.season,round:x.round,text:'',n:0};out.push(agg[k])}agg[k].n++;continue}out.push(x)}
 for(const a of Object.values(agg))a.text=a.n===1?'1 clube renovou contrato com um atleta':a.n+' clubes renovaram contratos com atletas';
 W.news=out;try{return nv077.apply(this,arguments)}finally{W.news=orig}};newsView068=newsView074;newsView069=newsView074}
