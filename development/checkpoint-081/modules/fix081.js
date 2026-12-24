/* 0.81.0 · Sacasfoot: correções pedidas por Paulo (24/12). */

/* Menu lateral só abre pelo botão ☰ (a faixa da borda abria sozinha). */
try{document.getElementById('edge21')?.remove();document.body.classList.remove('navpeek21')}catch(e){}

/* Foto do treinador: aceita PNG, JPG e WEBP. */
if(typeof compressPng8==='function'){const cp081=compressPng8;compressPng8=async function(file){if(!file)throw Error('Escolha uma imagem.');if(/png$/i.test(file.type)||/\.png$/i.test(file.name||''))return cp081.apply(this,arguments);
 if(!/^image\/(jpeg|webp)$/i.test(file.type))throw Error('Use uma imagem PNG, JPG ou WEBP.');if(file.size>8*1024*1024)throw Error('A imagem deve ter até 8 MB.');
 const url=URL.createObjectURL(file);try{const img=await new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=()=>rej(Error('Não foi possível abrir a imagem.'));i.src=url});
  const max=512,k=Math.min(1,max/Math.max(img.width,img.height)),c=document.createElement('canvas');c.width=Math.round(img.width*k);c.height=Math.round(img.height*k);c.getContext('2d').drawImage(img,0,0,c.width,c.height);return c.toDataURL('image/webp',.86)}finally{URL.revokeObjectURL(url)}}}

/* Uniformes: cores reais dos principais clubes (casa e fora). */
if(typeof KITS_REAL062==='object'){const K=(m,c1,c2)=>({season:'2026',model:m,c1,c2});const add={
 'Corinthians':[K('lisa','#ffffff','#111111'),K('lisa','#111111','#ffffff')],'São Paulo':[K('peito','#ffffff','#e30613'),K('vertical','#e30613','#111111')],
 'Santos':[K('lisa','#ffffff','#111111'),K('vertical','#111111','#ffffff')],'Vasco':[K('faixa','#ffffff','#111111'),K('faixa','#111111','#ffffff')],
 'Botafogo':[K('vertical','#111111','#ffffff'),K('lisa','#ffffff','#111111')],'Fluminense':[K('vertical','#8a1538','#00613c'),K('lisa','#ffffff','#8a1538')],
 'Atlético Mineiro':[K('vertical','#111111','#ffffff'),K('lisa','#ffffff','#111111')],'Cruzeiro':[K('lisa','#1b4fa0','#ffffff'),K('lisa','#ffffff','#1b4fa0')],
 'Internacional':[K('lisa','#d0021b','#ffffff'),K('lisa','#ffffff','#d0021b')],'Bahia':[K('lisa','#ffffff','#1a52a8'),K('vertical','#1a52a8','#d0021b')],
 'Fortaleza':[K('horizontal','#d0021b','#1a3c8f'),K('lisa','#ffffff','#1a3c8f')],'Athletico-PR':[K('vertical','#d0021b','#111111'),K('lisa','#ffffff','#d0021b')],
 'Vitória':[K('horizontal','#d0021b','#111111'),K('lisa','#ffffff','#d0021b')],'Sport':[K('horizontal','#d0021b','#111111'),K('lisa','#ffffff','#d0021b')],
 'Ceará':[K('vertical','#111111','#ffffff'),K('lisa','#ffffff','#111111')],'RB Bragantino':[K('lisa','#ffffff','#d0021b'),K('lisa','#d0021b','#ffffff')],
 'Juventude':[K('vertical','#00843d','#ffffff'),K('lisa','#ffffff','#00843d')],'Mirassol':[K('lisa','#f6d600','#0b7d3b'),K('lisa','#0b7d3b','#f6d600')],
 'Remo':[K('lisa','#0b2a5b','#ffffff'),K('lisa','#ffffff','#0b2a5b')],'Coritiba':[K('lisa','#ffffff','#00543c'),K('lisa','#00543c','#ffffff')],'Chapecoense':[K('lisa','#00843d','#ffffff'),K('lisa','#ffffff','#00843d')]};
 for(const [k,v] of Object.entries(add))if(!KITS_REAL062[k])KITS_REAL062[k]=v}

/* Clique direito (ou toque longo) no jogador do campo: funções que valem no jogo. */
const MENU081=[['cap','Capitão'],['fk','Batedor de faltas'],['cor','Batedor de escanteios'],['pen','Batedor de pênaltis'],['f9','Falso 9']];
function closeMenu081(){document.getElementById('menu081')?.remove()}
function roleSet081(k,id){if(k==='f9'){fm.false9081=fm.false9081===id?null:id}else{const r=roles22();r[k]=r[k]===id?null:id}fmSave();closeMenu081();fmDraw()}
function openMenu081(ev,id){const p=own().find(x=>x.id===id);if(!p||!fm.line.includes(id))return;ev.preventDefault();closeMenu081();const r=roles22(),ata=['CA','SA','PE','PD','MEI'].includes(positionList056(p)[0]);
 const d=document.createElement('div');d.id='menu081';d.className='menu081';d.setAttribute('role','menu');
 d.innerHTML='<b>'+esc(p.name)+'</b>'+MENU081.map(([k,l])=>{const on=k==='f9'?fm.false9081===id:r[k]===id,dis=k==='f9'&&!ata;return '<button role="menuitemcheckbox" aria-checked="'+on+'" '+(dis?'disabled title="Só para atacantes e meias ofensivos"':'')+' onclick="roleSet081(\''+k+'\','+id+')">'+(on?'✓ ':'')+l+'</button>'}).join('');
 document.body.append(d);const x=Math.min(ev.clientX??ev.touches?.[0]?.clientX??100,innerWidth-220),y=Math.min(ev.clientY??ev.touches?.[0]?.clientY??100,innerHeight-240);d.style.left=x+'px';d.style.top=y+'px';d.querySelector('button')?.focus()}
document.addEventListener('click',e=>{if(!e.target.closest?.('#menu081'))closeMenu081()});document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu081()});
document.addEventListener('contextmenu',e=>{const tk=e.target.closest?.('.tk30[data-id]');if(tk&&fm&&page==='fm'&&!fm.challenge)openMenu081(e,+tk.dataset.id)});
{let lp=null;document.addEventListener('touchstart',e=>{const tk=e.target.closest?.('.tk30[data-id]');if(!tk)return;lp=setTimeout(()=>openMenu081(e,+tk.dataset.id),600)},{passive:true});['touchend','touchmove','touchcancel'].forEach(n=>document.addEventListener(n,()=>clearTimeout(lp),{passive:true}))}
/* Falso 9: recua para criar — mais passe e visão, menos finalização e jogo aéreo, durante a partida. */
if(typeof attrs22==='function'){const at081=attrs22;attrs22=function(p){const v=at081.apply(this,arguments);if(!v||!fm||fm.false9081!==p?.id||!fm.half)return v;const a={...v.a};for(const k of ['PAS','VIS','DRI'])if(a[k]!=null)a[k]=Math.min(99,a[k]+4);for(const k of ['FIN','CAB'])if(a[k]!=null)a[k]=Math.max(30,a[k]-4);return {...v,a}}}
if(typeof fmPositions10==='function'){const fp081=fmPositions10;fmPositions10=function(m,team,s){const r=fp081.apply(this,arguments);try{if(fm?.false9081&&m===fm.half&&s===m.side){const t=r.find(x=>x.id===fm.false9081);if(t)t.x=s===0?t.x-9:t.x+9}}catch(e){}return r}}
if(typeof badges22==='function'){const bg081=badges22;badges22=function(p){let h=bg081.apply(this,arguments);if(fm?.false9081===p?.id)h+='<span class="role22" title="Falso 9">F9</span>';return h}}

/* Contratação: número da camisa e luvas ajustáveis; valor digitado com separador de milhar. */
function freeNums081(){const used=new Set(own().map(p=>String(p.num22??'')));return Array.from({length:99},(_,i)=>i+1).filter(n=>!used.has(String(n)))}
function setNum081(n){if(neg){neg.num081=n;fmDraw()}}
setAmount541=function(kind,input){if(!neg)return;const dig=String(input.value).replace(/\D/g,'');const val=dig?Number(dig)/100000:null;input.setCustomValidity(val===null?'Informe um valor.':'');if(val!==null){neg[kind]=val;const pos=input.value.length-input.selectionStart;input.value=Number(dig).toLocaleString('pt-BR');try{const c=Math.max(0,input.value.length-pos);input.setSelectionRange(c,c)}catch(e){}}};
if(typeof desk45==='function'){const dk081=desk45;desk45=function(){let h=dk081.apply(this,arguments);if(!neg)return h;
 h=h.replace(/type="number" inputmode="decimal" min="0" max="1000000000000" step="any" required value="(\d+)"/,(m,v)=>'type="text" inputmode="numeric" autocomplete="off" required value="'+Number(v).toLocaleString('pt-BR')+'"');
 if(neg.st45==='player'){const x=findPlayer(neg.id),fee=neg.fee45||0,b=neg.bonus||0;
  const luv='<small class="lb45">Luvas (bônus de assinatura)</small><div class="luv081"><button onclick="set45(\'bonus\','+Math.max(0,b-1)+')" aria-label="Menos luvas">−</button><div><b>'+(b?cur45(fee*b/100):'Sem luvas')+'</b><small>'+b+'% da transferência · cada 1% reduz o salário pedido</small></div><button onclick="set45(\'bonus\','+Math.min(20,b+1)+')" aria-label="Mais luvas">+</button></div>';
  h=h.replace(/<small class="lb45">Luvas \(bônus de assinatura\)<\/small><div class="qk45">[\s\S]*?<\/div>/,luv);
  const free=freeNums081(),cur=neg.num081??(free.includes(Number(x?.p?.num22))?Number(x.p.num22):free[0]);neg.num081=cur;
  const nums='<small class="lb45">Número da camisa</small><div class="num081">'+free.slice(0,40).map(n=>'<button class="'+(n===cur?'on':'')+'" onclick="setNum081('+n+')">'+n+'</button>').join('')+'</div>';
  h=h.replace('<button class="primary big45" onclick="terms45()">',nums+'<button class="primary big45" onclick="terms45()">')}
 return h}}
if(typeof closeDeal==='function'){const cd081=closeDeal;closeDeal=function(){const id=neg?.id,num=neg?.num081;const r=cd081.apply(this,arguments);try{const p=own().find(x=>x.id===id);if(p&&num){p.num22=num;fmSave()}}catch(e){}return r}}

/* Renovação: luvas em passos e expectativa do atleta. */
if(typeof drawNeg078==='function'){
 const sc078=score078;score078=function(p,o){let s=sc078.apply(this,arguments);const exp=expectBonus081(p,o);s+=(o.bonus-exp)/(Math.max(1,o.ask)*12)*.8-(o.bonus/(Math.max(1,o.ask)*12)*.6);return s};
 function expectBonus081(p,o){const P=own().slice().sort((a,b)=>b.skill-a.skill),i=P.indexOf(p);return Math.round(o.ask*12*(i<5?.25:i<11?.15:.05)*10)/10}
 window.expectBonus081=expectBonus081;
 const dn081=drawNeg078;drawNeg078=function(){dn081.apply(this,arguments);const n=neg078,p=n&&own().find(x=>x.id===n.id),d=document.getElementById('neg078');if(!p||!d)return;
  const rows=[...d.querySelectorAll('.row078')],r=rows.find(x=>/Luvas/.test(x.textContent));if(!r)return;const step=Math.max(.5,Math.round(n.ask*.5*10)/10),exp=expectBonus081(p,n),dis=n.done?'disabled':'';
  r.innerHTML='<small>Luvas</small><div class="luv081"><button '+dis+' onclick="setNeg078(\'bonus\','+Math.max(0,Math.round((n.bonus-step)*10)/10)+')">−</button><div><b>'+(n.bonus?exactMoney057(n.bonus):'Sem luvas')+'</b><small>'+(exp?'ele espera cerca de '+exactMoney057(exp):'não espera luvas')+'</small></div><button '+dis+' onclick="setNeg078(\'bonus\','+Math.round((n.bonus+step)*10)/10+')">+</button></div>'}}

/* Gol: comemoração mais longa e partida segura o relógio por alguns segundos. */
if(typeof goalCard060==='function'){goalCard060=function(m,now=performance.now()){let g=goalEvents060.get(m);if(!g||!SacasScenes52.settings().enabled)return '';let elapsed=now-g.at,duration=7500;if(elapsed>=duration)return '';let photo=g.p?(person8(g.p,'goalportrait060')||marker8(g.p,'goalportrait060')):'';
 return '<div class="goalscene060" role="status" aria-label="Gol de '+esc(g.name||g.team?.name||'')+'" style="--goal-time:'+duration+'ms;--goal-delay:-'+Math.max(0,elapsed)+'ms"><div class="goalflash060"></div>'+photo+'<div class="goaltext060"><small>'+g.minute+'′ · '+esc(g.team?.name||'')+'</small><strong>GOL!</strong><b>'+esc(g.name||g.team?.name||'')+'</b><span>'+g.score.join(' – ')+'</span></div>'+clubBadge8(g.team,'goalcrest060')+'</div>'}}
if(typeof minute==='function'){const mn081=minute;minute=function(quick){const m=fm?.half;if(!quick&&m&&m.hold081&&performance.now()<m.hold081)return;const old=m?.goals?.slice(),r=mn081.apply(this,arguments);if(!quick&&m&&old&&m.goals&&m.goals.some((v,i)=>v>old[i]))m.hold081=performance.now()+4000;return r}}

/* Coletiva: sem a marca do jogo no painel. */
if(typeof showPress074==='function'){const sp081=showPress074;showPress074=function(){sp081.apply(this,arguments);const d=document.getElementById('press074');if(!d)return;const t=fm.teams[fm.club],sp=sponsors077();d.querySelectorAll('.br077').forEach((n,i)=>{n.className=sp[0]?'sp077':'cl077';n.innerHTML=sp[0]?esc(sp[0]):clubBadge8(t,'realcrest wc077')+'<i>COLETIVA DE IMPRENSA</i>'})}}

/* Notícias: veículos esportivos fictícios e imagem em todas. */
const OUT081=[['As Bolas do Dono','#ffc400'],['Gazeta da Pelota','#5bd17a'],['Diário da Arquibancada','#4aa3ff'],['Placar Paralelo','#ff7a59'],['Jornal do Apito','#c58bff'],['Revista Chuteira','#ffffff']];
function outlet081(x){let h=0;for(const c of String(x.text)+x.round+x.season)h=(h*31+c.charCodeAt(0))>>>0;return OUT081[h%OUT081.length]}
{const a081=art074;art074=function(x,all,pool){let h=a081.apply(this,arguments);if(/class="art077 (icon|base)"/.test(h)||/art077 club/.test(h)&&!/cut077/.test(h)){
  const t=find074(String(x.text),all)||fm.teams[fm.club];const pl=(t.players||[]).slice().sort((a,b)=>b.skill-a.skill).find(p=>person8(p,'x'))||null;const ph=pl?person8(pl,'np074'):'';
  if(ph)h=h.replace(/<\/div>$/,'<span class="cut077">'+ph+'</span></div>');else h=h.replace(/<\/div>$/,'<span class="kitart081">'+shirt37(t,null,true)+'</span></div>')}
 return h}}
{const c081=card074;card074=function(x,all,pool,cls){const o=outlet081(x);return c081.apply(this,arguments).replace('<small>','<small><i class="out081" style="--oc:'+o[1]+'">'+esc(o[0])+'</i> · ')}}
