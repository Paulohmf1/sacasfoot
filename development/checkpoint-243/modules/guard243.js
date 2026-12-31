/* guard243 — cópias automáticas das carreiras, fora do espaço apertado do navegador, e recuperação quando um save não abre. */
(()=>{
const N=5,KEYS=['sacas.034.0','sacas.034.1','sacas.034.2',...[1,2,3].map(k=>key49(k))],T=window.SACAS12?.target;let dbp,ult={};
const E=s=>esc(String(s??''));
const db=()=>dbp??=new Promise((ok,no)=>{const r=indexedDB.open('sacas-copias',1);r.onupgradeneeded=()=>r.result.createObjectStore('c',{keyPath:'id',autoIncrement:true}).createIndex('k','k');r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
const ask=async(modo,f)=>{const d=await db();return new Promise((ok,no)=>{const t=d.transaction('c',modo),q=f(t.objectStore('c'));t.oncomplete=()=>ok(q?.result);t.onerror=t.onabort=()=>no(t.error)})};
const lista=async()=>(await ask('readonly',s=>s.getAll()))||[];
function rotulo(k,o){try{if(k.startsWith('sacas.034.'))return {n:o.teams[o.club].name,q:'Temporada '+o.season+', rodada '+o.round,m:o.season+'.'+o.round};return {n:o.rosters[o.team].name,q:'Temporada '+o.season+', semana '+o.week,m:o.season+'.'+o.week}}catch(e){return null}}
const abre=(k,o)=>!!rotulo(k,o)&&(k.startsWith('sacas.034.')?Array.isArray(o.line):o.mode==='cs');
const parse=t=>{try{return JSON.parse(t)}catch(e){return null}};
async function guarda(k,tx,forca,why){const o=parse(tx),r=o&&rotulo(k,o);if(!r||!forca&&ult[k]===r.n+r.m)return;ult[k]=r.n+r.m;
 await ask('readwrite',s=>s.add({k,at:Date.now(),tx,n:r.n,q:r.q,why:why||''}));
 const L=(await lista()).filter(x=>x.k===k).sort((a,b)=>b.at-a.at);if(L.length>N)await ask('readwrite',s=>{L.slice(N).forEach(x=>s.delete(x.id))})}
const depois=k=>setTimeout(()=>{const t=localStorage.getItem(k);if(t)guarda(k,t).then(limpa,()=>{})},60);
/* a cópia .bak dobrava o tamanho e podia impedir de salvar; sai assim que existe cópia no banco */
async function limpa(){try{const L=await lista();for(const k of KEYS)if(localStorage.getItem(k+'.bak')&&L.some(x=>x.k===k))localStorage.removeItem(k+'.bak')}catch(e){}}
const f0=fmSave;fmSave=function(){const r=f0.apply(this,arguments);if(fm&&!fm.challenge&&!fm.cup19){if(r!==false)depois('sacas.034.'+slot);else guarda('sacas.034.'+slot,JSON.stringify(fm)).catch(()=>{})}return r};
let avisou=false;
const e0=esSave;esSave=function(){let r=e0.apply(this,arguments);if(es?.mode!=='cs'||!(es.team>=0))return r;const k=key49(SLOT49);
 if(!r){KEYS.forEach(x=>localStorage.removeItem(x+'.bak'));r=e0.apply(this,arguments)}
 if(r)depois(k);else{guarda(k,JSON.stringify(es)).catch(()=>{});if(!avisou){avisou=true;alert('Não há espaço para salvar normalmente. O jogo está guardando cópias automáticas: apague uma carreira antiga ou baixe um backup na tela de saves.')}}return r};
/* apagar uma carreira guarda a última versão antes */
const er0=erase;erase=function(i){const k='sacas.034.'+i,t=localStorage.getItem(k);if(t)guarda(k,t,1,'antes de apagar').catch(()=>{});return er0.apply(this,arguments)};
for(const nome of ['del49','new49']){const o=window[nome];window[nome]=function(k){const q=key49(k),t=localStorage.getItem(q);if(t)guarda(q,t,1,'antes de apagar').catch(()=>{});return o.apply(this,arguments)}}
async function volta(id){const x=(await lista()).find(y=>y.id===id);if(!x||!abre(x.k,parse(x.tx)))return alert('Esta cópia não abre. Escolha outra.');
 const at=localStorage.getItem(x.k);if(!confirm('Voltar '+x.n+' para '+x.q+'?'+(at?' O que está salvo hoje nesse espaço também vira uma cópia.':'')))return;
 try{if(at)await guarda(x.k,at,1,'antes de voltar');fm=null;es=null;localStorage.setItem(x.k,x.tx);location.reload()}catch(e){alert('Não deu para voltar esta cópia. Nada foi alterado.')}}
const quando=t=>new Date(t).toLocaleString('pt-BR',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'});
const meu=k=>T==='fm'?k.startsWith('sacas.034.'):T==='cs'?!k.startsWith('sacas.034.'):true;
async function painel(){const alvo=document.querySelector('#view .svg49, #view .slots');if(!alvo||document.querySelector('.cp243'))return;const d=document.createElement('details');d.className='cp243';d.innerHTML='<summary>Cópias automáticas</summary>';(alvo.closest('section')||alvo).insertAdjacentElement('afterend',d);
 let L=[];try{L=(await lista()).filter(x=>meu(x.k)).sort((a,b)=>b.at-a.at)}catch(e){}
 d.innerHTML='<summary>Cópias automáticas <span>'+(L.length||'nenhuma ainda')+'</span></summary><p>O jogo guarda as últimas '+N+' versões de cada carreira. Se algo der errado, volte para uma delas. Carreiras apagadas também ficam aqui.</p>'+(L.length?'<ul>'+L.map(x=>'<li><b>'+E(x.n)+'</b><span>'+E(x.q)+(x.why?' ('+E(x.why)+')':'')+'</span><small>'+quando(x.at)+'</small><button onclick="copias243.volta('+x.id+')">Voltar para esta</button></li>').join('')+'</ul>':'')}
/* ao abrir: save que não abre é posto de lado e o jogo oferece a última cópia boa */
async function confere(){let L=[];try{L=await lista()}catch(e){return}navigator.storage?.persist?.().catch(()=>{});
 for(const k of KEYS.filter(meu)){const t=localStorage.getItem(k);if(!t)continue;if(abre(k,parse(t))){guarda(k,t).then(limpa,()=>{});continue}
  const c=L.filter(x=>x.k===k&&abre(k,parse(x.tx))).sort((a,b)=>b.at-a.at)[0];if(!c)continue;
  const d=document.createElement('dialog');d.className='dg243';d.innerHTML='<h2>Uma carreira não abriu</h2><p>O arquivo de '+E(c.n)+' está danificado. A última cópia boa é de '+quando(c.at)+': '+E(c.q)+'.</p><div><button class="primary">Voltar para a cópia</button><button>Agora não</button></div>';document.body.append(d);const [a,b]=d.querySelectorAll('button');
  a.onclick=()=>{fm=null;es=null;localStorage.setItem(k,c.tx);location.reload()};b.onclick=()=>d.remove();d.showModal();return}}
window.copias243={volta,lista,guarda,confere,limpa};
new MutationObserver(painel).observe(view,{childList:true,subtree:true});painel();setTimeout(confere,900);
})();
