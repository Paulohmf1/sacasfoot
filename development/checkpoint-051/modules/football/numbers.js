// Sacasfoot: number editor. num22 is the field already used by the pitch and lineup.
function shirtNumber51(x){
 const n=typeof x==='number'?x:typeof x==='string'&&/^\d{1,2}$/.test(x.trim())?Number(x):NaN;
 return Number.isInteger(n)&&n>=1&&n<=99?n:null;
}
function numberKey51(p){return String(p.id)}
function numberDraft51(players,previous={}){
 if(players.length>99)throw Error('Elenco com mais de 99 jogadores.');
 const keys=players.map(numberKey51);
 if(new Set(keys).size!==keys.length)throw Error('IDs duplicados no elenco.');
 const result=Object.create(null),used=new Set();
 // Keep existing players' numbers when a signing arrives with a conflicting number.
 const order=[...players].sort((a,b)=>Number(shirtNumber51(b.num22)===previous[numberKey51(b)])-Number(shirtNumber51(a.num22)===previous[numberKey51(a)]));
 for(const p of order){const n=shirtNumber51(p.num22);if(n&&!used.has(n)){result[numberKey51(p)]=n;used.add(n)}}
 for(const p of players){const k=numberKey51(p);if(result[k])continue;let n=1;while(used.has(n))n++;result[k]=n;used.add(n)}
 return result;
}
function swapNumber51(draft,id,n){
 const k=String(id),val=shirtNumber51(n);
 if(!Object.hasOwn(draft,k)||!val)return false;
 const other=Object.keys(draft).find(x=>x!==k&&draft[x]===val);
 if(other)draft[other]=draft[k];draft[k]=val;return true;
}
function validateNumbers51(players,draft){
 return Object.keys(draft).length===players.length&&players.every(p=>Object.hasOwn(draft,numberKey51(p))&&shirtNumber51(draft[numberKey51(p)])!==null)&&new Set(Object.values(draft)).size===players.length;
}
let numberEdit51=null;
function closeNumbers51(){const focus=numberEdit51?.focus;document.querySelector('#numbers51')?.remove();numberEdit51=null;if(focus?.isConnected)focus.focus()}
function openNumbers51(){
 if(page!=='fm'||!fm||fm.unemployed14||fm.half||fm.cup19||!own().length)return;
 closeNumbers51();
 try{
  const players=own(),team=fm.teams[fm.club];
  numberEdit51={save:fm,team,ids:players.map(numberKey51).sort().join('|'),draft:numberDraft51(players,fm.numberOwner51||{}),focus:document.activeElement};
  drawNumbers51();
 }catch(e){alert(e.message)}
}
function drawNumbers51(){
 const e=numberEdit51;if(!e||fm!==e.save||fm.teams[fm.club]!==e.team)return closeNumbers51();
 let dlg=document.querySelector('#numbers51'),created=!dlg;
 if(!dlg){dlg=document.createElement('dialog');dlg.id='numbers51';dlg.className='number-dialog51';document.body.append(dlg);dlg.addEventListener('cancel',evt=>{evt.preventDefault();closeNumbers51()})}
 const p=own(),d=e.draft;
 const used=Object.fromEntries(p.map(x=>[d[numberKey51(x)],x.name]));
 dlg.innerHTML='<header><div><small>ELENCO</small><h2>Números das camisas</h2></div><button type="button" aria-label="Fechar" id="number-close51">✕</button></header><p class="hint">Escolha de 1 a 99. Se a camisa já tiver dono, os dois jogadores trocam de número. As mudanças só valem ao salvar.</p>'+
 '<div class="number-list51">'+p.map((x,i)=>'<label class="number-row51">'+marker8(x,'fm-photo')+'<span><b>'+esc(x.name)+'</b><small>'+esc(typeof pos40==="function"?pos40(x):x.role)+'</small></span><select aria-label="Camisa de '+esc(x.name)+'" data-index="'+i+'">'+Array.from({length:99},(_,k)=>k+1).map(n=>'<option value="'+n+'" '+(d[numberKey51(x)]===n?'selected':'')+'>'+n+(used[n]&&d[numberKey51(x)]!==n?' · '+esc(used[n]):'')+'</option>').join('')+'</select></label>').join('')+
 '</div><footer><button type="button" id="number-cancel51">Cancelar</button><button type="button" class="primary" id="number-save51">Salvar numeração</button></footer>';
 dlg.querySelectorAll('select').forEach(sel=>sel.addEventListener('change',()=>{const index=Number(sel.dataset.index);if(!p[index])return;const list=dlg.querySelector('.number-list51'),top=list.scrollTop;swapNumber51(d,numberKey51(p[index]),sel.value);drawNumbers51();const again=dlg.querySelector('.number-list51');if(again)again.scrollTop=top;dlg.querySelector('select[data-index="'+index+'"]')?.focus()}));
 dlg.querySelector('#number-close51').onclick=dlg.querySelector('#number-cancel51').onclick=closeNumbers51;
 dlg.querySelector('#number-save51').onclick=commitNumbers51;
 if(created){if(typeof dlg.showModal==='function')dlg.showModal();else dlg.setAttribute('open','')}
}
function commitNumbers51(){
 const e=numberEdit51;if(!e||fm!==e.save||fm.teams[fm.club]!==e.team||fm.half||fm.cup19)return closeNumbers51();
 const p=own();if(p.map(numberKey51).sort().join('|')!==e.ids||!validateNumbers51(p,e.draft)){alert('O elenco mudou. Abra a numeração novamente.');closeNumbers51();return}
 const old=p.map(x=>x.num22),flag=fm.numbers51,owners=fm.numberOwner51;
 p.forEach(x=>x.num22=e.draft[numberKey51(x)]);fm.numbers51=true;fm.numberOwner51={...e.draft};
 if(!fmSave()){p.forEach((x,i)=>x.num22=old[i]);fm.numbers51=flag;fm.numberOwner51=owners;alert('Não foi possível salvar a numeração.');return}
 closeNumbers51();fmDraw();
}
const oldSaveNumbers51=fmSave;fmSave=function(){
 if(fm?.numbers51&&!fm.unemployed14&&!fm.cup19&&!fm.half&&fm.teams?.[fm.club]?.players?.length){
  try{const p=own(),d=numberDraft51(p,fm.numberOwner51);p.forEach(x=>x.num22=d[numberKey51(x)]);fm.numberOwner51={...d}}catch(e){console.warn("Numeração pendente de revisão:",e.message)}
 }
 return oldSaveNumbers51.apply(this,arguments);
};
const oldDrawNumbers51=fmDraw;fmDraw=function(){
 const r=oldDrawNumbers51.apply(this,arguments);
 if(page==='fm'&&fm&&!fm.half&&!fm.cup19&&!fm.unemployed14&&ft==='Elenco'){
  const host=view.querySelector('.table20 .bh25')||view.querySelector('.sub27')||view.querySelector('.fmhead');
  if(host&&!host.querySelector('#open-numbers51')){const btn=document.createElement('button');btn.id='open-numbers51';btn.type='button';btn.textContent='Números das camisas';btn.addEventListener('click',openNumbers51);host.append(btn)}
 }
 return r;
};
const oldEdCheck51=edCheck27;edCheck27=function(d){
 const original=oldEdCheck51(d);if(original)return original;
 const n=d.players.filter(p=>p.num!=null&&String(p.num).trim()!=='').map(p=>shirtNumber51(p.num));
 if(n.some(x=>x===null))return 'Os números precisam estar entre 1 e 99.';
 if(new Set(n).size!==n.length)return 'Há camisas com número repetido. Ajuste antes de salvar.';
 return '';
};
