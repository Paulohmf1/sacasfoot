/* 1.0 — Relatar bug / sugestão: em todas as telas (site, Sacasfoot, CS, minigames, aplicativos). Envia texto, print e o contexto (jogo, versão, tela) para o servidor do Tá de Sacas. */
(function(){
const API=(location.hostname.endsWith('tadesacas.pages.dev')?'':'https://tadesacas.pages.dev')+'/api/feedback';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function ctx(){const pg=typeof page!=='undefined'?page:'';let game='Site',screen=pg||'inicio';
 if(pg==='fm'){game='Sacasfoot';try{screen='carreira › '+(typeof ft!=='undefined'?ft:'')+(fm?.half?' (partida)':'')}catch(e){}}
 else if(pg==='es'||/^cs/i.test(pg)||(typeof es!=='undefined'&&es&&es.mode==='cs'&&pg!=='home')){game='CS Manager';screen=pg}
 else if(pg==='s89')game='Placar Perfeito';else if(pg==='s100')game='Leilão';else if(pg==='home')screen='inicio';
 const ver=(document.title.match(/\d+\.\d+\.\d+/)||[''])[0],app=/Electron/i.test(navigator.userAgent);
 return {game,screen,version:ver,platform:(app?'Windows (aplicativo)':'Web')+' · '+(innerWidth<700?'celular':'computador')+' · '+innerWidth+'x'+innerHeight}}
let IMG=null,KIND='bug';
function shrink(file){return new Promise((ok,no)=>{const fr=new FileReader();fr.onload=()=>{const im=new Image();im.onload=()=>{let w=im.width,h=im.height,m=1600;if(Math.max(w,h)>m){const k=m/Math.max(w,h);w=Math.round(w*k);h=Math.round(h*k)}
  const c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(im,0,0,w,h);let q=.82,d=c.toDataURL('image/jpeg',q);while(d.length>880000&&q>.35){q-=.12;d=c.toDataURL('image/jpeg',q)}
  if(d.length>880000){c.width=Math.round(w*.6);c.height=Math.round(h*.6);c.getContext('2d').drawImage(im,0,0,c.width,c.height);d=c.toDataURL('image/jpeg',.6)}ok(d)};im.onerror=no;im.src=fr.result};fr.onerror=no;fr.readAsDataURL(file)})}
function close(){document.getElementById('fb100')?.remove();document.removeEventListener('paste',onPaste)}
async function setFile(f){if(!f||!/^image\//.test(f.type))return;try{IMG=await shrink(f);const p=document.querySelector('#fb100 .pv100');if(p)p.innerHTML='<img src="'+IMG+'" alt="Print anexado"><button type="button" onclick="fb100.rmImg()">Remover</button>'}catch(e){}}
function onPaste(e){const it=[...(e.clipboardData?.items||[])].find(x=>x.type.startsWith('image/'));if(it){e.preventDefault();setFile(it.getAsFile())}}
function open(kind){close();IMG=null;KIND=kind||'bug';const c=ctx();const d=document.createElement('div');d.id='fb100';d.className='fb100';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');d.setAttribute('aria-labelledby','fbh100');
 d.innerHTML='<div class="fbb100"><div class="fbt100"><h2 id="fbh100">Relatar bug ou sugestão</h2><button type="button" class="x100" aria-label="Fechar" onclick="fb100.close()">×</button></div>'+
  '<div class="fbk100" role="radiogroup">'+[['bug','Bug'],['sugestao','Sugestão'],['opiniao','Opinião']].map(([k,n])=>'<button type="button" role="radio" aria-checked="'+(KIND===k)+'" class="'+(KIND===k?'on':'')+'" onclick="fb100.kind(\''+k+'\')">'+n+'</button>').join('')+'</div>'+
  '<label class="fbl100">O que aconteceu ou o que você sugere?<textarea id="fbx100" rows="5" maxlength="4000" placeholder="Ex.: no CS, ao abrir o mercado na semana 3, a tela ficou em branco."></textarea></label>'+
  '<label class="fbl100">Seu nome ou contato <small>(opcional)</small><input id="fbc100" maxlength="120" placeholder="Para a gente conseguir responder"></label>'+
  '<div class="fbp100"><label class="fbf100">📎 Anexar print<input type="file" accept="image/*" onchange="fb100.file(this.files[0])"></label><small>ou cole a imagem aqui (Ctrl+V). No Windows: Win+Shift+S tira o print.</small></div><div class="pv100"></div>'+
  '<p class="fbi100">Vai junto: <b>'+esc(c.game)+'</b> · tela '+esc(c.screen)+' · versão '+esc(c.version)+' · '+esc(c.platform)+'</p>'+
  '<div class="fba100"><button type="button" onclick="fb100.close()">Cancelar</button><button type="button" class="primary" id="fbs100" onclick="fb100.send()">Enviar</button></div><p class="fbm100" role="status"></p></div>';
 d.addEventListener('click',e=>{if(e.target===d)close()});document.body.appendChild(d);document.addEventListener('paste',onPaste);setTimeout(()=>document.getElementById('fbx100')?.focus(),30)}
async function send(){const t=document.getElementById('fbx100').value.trim(),m=document.querySelector('#fb100 .fbm100'),b=document.getElementById('fbs100');if(t.length<4){m.textContent='Escreva pelo menos uma frase.';return}
 b.disabled=true;m.textContent='Enviando…';try{const r=await fetch(API,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({kind:KIND,text:t,contact:document.getElementById('fbc100').value.trim(),img:IMG,...ctx()})});const j=await r.json().catch(()=>({}));
  if(r.ok&&j.ok){document.querySelector('#fb100 .fbb100').innerHTML='<div class="fbok100"><b>Recebido, obrigado!</b><p>Protocolo nº '+esc(j.id??'—')+'. A equipe vai analisar e corrigir nas próximas versões.</p><button type="button" class="primary" onclick="fb100.close()">Fechar</button></div>'}
  else{m.textContent=j.error||'Não foi possível enviar agora. Tente de novo em instantes.';b.disabled=false}}catch(e){m.textContent='Sem conexão com o servidor. Tente de novo quando estiver online.';b.disabled=false}}
window.fb100={open,close,send,kind(k){KIND=k;document.querySelectorAll('#fb100 .fbk100 button').forEach(x=>{const on=x.getAttribute('onclick').includes("'"+k+"'");x.classList.toggle('on',on);x.setAttribute('aria-checked',on)})},file:setFile,rmImg(){IMG=null;const p=document.querySelector('#fb100 .pv100');if(p)p.innerHTML=''}};
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.getElementById('fb100'))close()});
/* botão na barra do topo (desktop) e no menu (celular) */
function addBtn(){const rt=document.querySelector('.bar92 .rt92');if(rt&&!rt.querySelector('.rp100')){rt.insertAdjacentHTML('afterbegin','<button type="button" class="rp100" onclick="fb100.open()" title="Relatar bug ou sugestão">⚑ Relatar</button>')}}
addBtn();const rd=render;render=function(){const r=rd.apply(this,arguments);try{addBtn()}catch(e){}return r};
})();
