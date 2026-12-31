/* 2.0.42 — MG230: o que é comum a todos os minigames.
   - estatísticas por jogo e conquistas (só no aparelho: sacas.mg230)
   - sons sintetizados (WebAudio, sem arquivos) e vibração curta no celular, com botão para desligar
   - painel "Seu desempenho" na página de Minigames: sequência de dias, desafios do dia, recordes e conquistas
   - compartilhar o resultado dos desafios diários (texto, sem spoiler)
   Cada jogo chama MG230.rec(jogo, resultado) quando a partida termina. */
(function(){
const K='sacas.mg230';
const NOME={s89:'Placar Perfeito',s100:'Leilão',r140:'Rastro',p170:'Placar online',v228:'Jogo da Velha',k228:'Pênaltis 1x1',e228:'Escalação Misteriosa'};
const hoje=()=>new Date(Date.now()-3*3600e3).toISOString().slice(0,10);
const ontem=d=>new Date(Date.parse(d+'T12:00:00Z')-86400e3).toISOString().slice(0,10);
function ld(){try{const x=JSON.parse(localStorage.getItem(K)||'{}');return x&&typeof x==='object'?x:{}}catch(e){return {}}}
function sv(D){try{localStorage.setItem(K,JSON.stringify(D))}catch(e){}}
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* conquistas: id, nome, como ganhar, teste sobre (D, último resultado) */
const ACH=[
 ['estreia','Estreia','Termine a primeira partida de qualquer minigame.',D=>tot(D)>=1],
 ['rodado','Rodado','Termine 25 partidas.',D=>tot(D)>=25],
 ['veterano','Veterano','Termine 100 partidas.',D=>tot(D)>=100],
 ['eclético','Eclético','Termine pelo menos uma partida em cada um dos 7 minigames.',D=>Object.keys(NOME).every(k=>(D.g||{})[k]&&D.g[k].p>0)],
 ['perfeito','Placar Perfeito','Vença todos os jogos de uma campanha no Placar Perfeito.',(D,r)=>r&&r.j==='s89'&&r.perfect],
 ['taça','Levantou a taça','Seja campeão no Placar Perfeito.',(D,r)=>r&&r.j==='s89'&&r.champ],
 ['leiloeiro','Dono do martelo','Seja campeão no Leilão.',(D,r)=>r&&r.j==='s100'&&r.r==='w'],
 ['farejador','Farejador','Vença o Rastro sem deixar o rival pontuar.',(D,r)=>r&&r.j==='r140'&&r.r==='w'&&r.op===0],
 ['velha9','Grade cheia','Complete as 9 casas da grade do dia do Jogo da Velha.',(D,r)=>r&&r.j==='v228'&&r.dia&&r.n===9],
 ['muralha','Muralha','Vença uma disputa de pênaltis sofrendo no máximo 1 gol.',(D,r)=>r&&r.j==='k228'&&r.r==='w'&&r.ga!=null&&r.ga<=1],
 ['rei','Rei das cobranças','Vença o bot de pênaltis no nível 10.',(D,r)=>r&&r.j==='k228'&&r.r==='w'&&r.lvl>=10],
 ['memória','Memória de elefante','Ache os 11 titulares de uma escalação sozinho numa rodada.',(D,r)=>r&&r.j==='e228'&&r.full],
 ['online','Venceu gente','Vença uma partida online contra outra pessoa.',(D,r)=>r&&r.on&&r.r==='w'],
 ['seq3','Três dias seguidos','Jogue algum minigame em 3 dias seguidos.',D=>(D.seq||0)>=3],
 ['seq7','Semana inteira','Jogue algum minigame em 7 dias seguidos.',D=>(D.seq||0)>=7],
 ['seq30','Mês de bola','Jogue algum minigame em 30 dias seguidos.',D=>(D.seq||0)>=30],
];
function tot(D){return Object.values(D.g||{}).reduce((a,x)=>a+(x.p||0),0)}

/* ---------- sons ---------- */
let AC=null;
function ctx(){if(AC)return AC;try{AC=new (window.AudioContext||window.webkitAudioContext)()}catch(e){AC=null}return AC}
function tone(f,t0,d,type,vol,f2){const a=ctx();if(!a)return;const o=a.createOscillator(),g=a.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f,a.currentTime+t0);if(f2)o.frequency.exponentialRampToValueAtTime(f2,a.currentTime+t0+d);
 g.gain.setValueAtTime(0.0001,a.currentTime+t0);g.gain.exponentialRampToValueAtTime(vol||.12,a.currentTime+t0+.015);g.gain.exponentialRampToValueAtTime(0.0001,a.currentTime+t0+d);o.connect(g);g.connect(a.destination);o.start(a.currentTime+t0);o.stop(a.currentTime+t0+d+.05)}
function noise(t0,d,vol){const a=ctx();if(!a)return;const n=Math.floor(a.sampleRate*d),b=a.createBuffer(1,n,a.sampleRate),c=b.getChannelData(0);for(let i=0;i<n;i++)c[i]=(Math.random()*2-1)*(1-i/n);
 const s=a.createBufferSource(),g=a.createGain(),fl=a.createBiquadFilter();fl.type='bandpass';fl.frequency.value=900;s.buffer=b;g.gain.value=vol||.08;s.connect(fl);fl.connect(g);g.connect(a.destination);s.start(a.currentTime+t0)}
const SFX={
 ok:()=>{tone(660,0,.09,'triangle',.1);tone(990,.07,.12,'triangle',.1)},
 erro:()=>{tone(220,0,.16,'sawtooth',.05,160)},
 gol:()=>{noise(0,.5,.07);tone(523,0,.12,'square',.05);tone(659,.1,.12,'square',.05);tone(784,.2,.25,'square',.05)},
 defesa:()=>{tone(300,0,.08,'square',.06,140);noise(0,.12,.05)},
 apito:()=>{tone(2600,0,.18,'sine',.06,2500);tone(2600,.22,.32,'sine',.06,2450)},
 vitoria:()=>{[523,659,784,1047].forEach((f,i)=>tone(f,i*.11,.18,'triangle',.09))},
 derrota:()=>{[392,330,262].forEach((f,i)=>tone(f,i*.16,.22,'triangle',.07))},
 conquista:()=>{[784,988,1175,1568].forEach((f,i)=>tone(f,i*.08,.16,'sine',.08))},
 tique:()=>{tone(1200,0,.03,'square',.03)}
};
const VIB={ok:15,erro:[30,40,30],gol:[40,30,60],defesa:50,vitoria:[30,40,30,40,80],derrota:120,conquista:[20,30,20]};
function sfx(n){const D=ld();if(D.mudo)return;try{const a=ctx();if(a&&a.state==='suspended')a.resume();(SFX[n]||(()=>{}))()}catch(e){}try{if(VIB[n]&&navigator.vibrate&&!D.semvib)navigator.vibrate(VIB[n])}catch(e){}}

/* ---------- registro ---------- */
function toast(html,ms){let t=document.getElementById('t230');if(!t){t=document.createElement('div');t.id='t230';t.setAttribute('role','status');t.setAttribute('aria-live','polite');document.body.append(t)}
 const it=document.createElement('div');it.className='ti230';it.innerHTML=html;t.append(it);setTimeout(()=>{it.classList.add('out');setTimeout(()=>it.remove(),400)},ms||4200)}
function rec(j,res){if(!NOME[j]||!res)return;const D=ld(),d=hoje();D.g??={};const g=D.g[j]??={p:0,w:0,d:0,l:0,best:0,bs:0,s:0};
 g.p++;if(res.r==='w'){g.w++;g.s=(g.s||0)+1;g.bs=Math.max(g.bs||0,g.s)}else{if(res.r==='l')g.l++;else if(res.r==='d')g.d++;g.s=0}
 if(typeof res.score==='number')g.best=Math.max(g.best||0,res.score);g.last=d;
 if(D.dia!==d){D.seq=D.dia===ontem(d)?(D.seq||0)+1:1;D.dia=d;D.bseq=Math.max(D.bseq||0,D.seq)}
 if(res.daily){D.dd??={};D.dd[res.daily]={d,txt:String(res.share||'').slice(0,400)}}
 const r={...res,j};D.ach??={};const novas=[];for(const [id,nome,,t] of ACH){if(D.ach[id])continue;try{if(t(D,r)){D.ach[id]=Date.now();novas.push(nome)}}catch(e){}}
 D.hist=[{j,r:res.r,t:Date.now(),on:!!res.on},...(D.hist||[])].slice(0,40);sv(D);
 if(res.r==='w')sfx('vitoria');else if(res.r==='l')sfx('derrota');
 if(res.daily&&res.share)setTimeout(()=>toast('<b>Desafio do dia concluído</b><span>Mostre o resultado sem entregar as respostas.</span><button class="b230 p" onclick="MG230.share(\''+res.daily+'\')">Compartilhar resultado</button>',12000),400);
 novas.forEach((n,i)=>setTimeout(()=>{sfx('conquista');toast('<b>🏅 Conquista: '+esc(n)+'</b><span>Veja todas em Minigames → Seu desempenho.</span>')},700+i*900));
 return novas}

/* ---------- compartilhar ---------- */
async function share(k){const D=ld(),x=(D.dd||{})[k];if(!x)return;const txt=x.txt+'\n'+location.origin+'/';
 try{if(navigator.share){await navigator.share({text:txt});return}}catch(e){if(e&&e.name==='AbortError')return}
 try{await navigator.clipboard.writeText(txt);toast('<b>Resultado copiado.</b><span>Cole no WhatsApp ou onde quiser.</span>')}catch(e){prompt('Copie o resultado:',txt)}}

/* ---------- painel na página de Minigames ---------- */
function nextDay(){const now=Date.now(),br=now-3*3600e3,next=Math.ceil((br+1)/86400e3)*86400e3;return next-br}
function hms(ms){const s=Math.max(0,Math.floor(ms/1000));return String(Math.floor(s/3600)).padStart(2,'0')+':'+String(Math.floor(s/60)%60).padStart(2,'0')+':'+String(s%60).padStart(2,'0')}
function panel(){const D=ld(),d=hoje(),G=D.g||{},seq=D.dia===d||D.dia===ontem(d)?D.seq||0:0,have=Object.keys(D.ach||{}).length;
 const daily=[['pp','Placar Perfeito · desafio do dia',"s89.open()"],['velha','Jogo da Velha · grade do dia',"mg228.open('velha')"]].map(([k,n,go])=>{const x=(D.dd||{})[k],done=x&&x.d===d;
  return '<div class="dl230'+(done?' ok':'')+'"><div><b>'+n+'</b><small>'+(done?'Feito hoje ✓':'Ainda não jogou hoje')+'</small></div>'+(done?'<button class="b230" onclick="MG230.share(\''+k+'\')">Compartilhar</button>':'<button class="b230 p" onclick="'+go+'">Jogar</button>')+'</div>'}).join('');
 const rows=Object.keys(NOME).map(k=>{const g=G[k];return '<tr><th scope="row">'+NOME[k]+'</th><td>'+(g?g.p:0)+'</td><td>'+(g?g.w:0)+'</td><td>'+(g&&g.p?Math.round(100*g.w/g.p)+'%':'—')+'</td><td>'+(g?g.bs||0:0)+'</td></tr>'}).join('');
 const ach=ACH.map(([id,n,how])=>{const t=(D.ach||{})[id];return '<li class="'+(t?'on':'')+'" title="'+esc(how)+'"><i aria-hidden="true">'+(t?'🏅':'🔒')+'</i><b>'+esc(n)+'</b><small>'+esc(how)+'</small></li>'}).join('');
 return '<section class="p230" id="p230" aria-labelledby="h230"><div class="hd230"><h2 id="h230">Seu desempenho</h2><div class="op230"><button class="b230" onclick="MG230.mute()" aria-pressed="'+(D.mudo?'true':'false')+'">'+(D.mudo?'🔇 Sons desligados':'🔊 Sons ligados')+'</button></div></div>'+
  '<div class="k230"><div><b>'+seq+'</b><small>'+(seq===1?'dia seguido':'dias seguidos')+'</small></div><div><b>'+(D.bseq||0)+'</b><small>maior sequência</small></div><div><b>'+tot(D)+'</b><small>partidas</small></div><div><b>'+have+'/'+ACH.length+'</b><small>conquistas</small></div></div>'+
  '<h3>Desafios de hoje <small class="cd230" data-cd230>novos em '+hms(nextDay())+'</small></h3><div class="dd230">'+daily+'</div>'+
  '<details class="dt230"><summary>Recordes por minigame</summary><div class="tw230"><table><thead><tr><th scope="col">Minigame</th><th scope="col">Partidas</th><th scope="col">Vitórias</th><th scope="col">Aproveit.</th><th scope="col">Melhor sequência</th></tr></thead><tbody>'+rows+'</tbody></table></div></details>'+
  '<details class="dt230"><summary>Conquistas ('+have+' de '+ACH.length+')</summary><ul class="ac230">'+ach+'</ul></details>'+
  '<p class="ft230">Tudo isso fica salvo neste aparelho.</p></section>'}
let CDT=null;
function mount(){if(typeof page==='undefined'||page!=='mg214')return;const v=document.getElementById('view');if(!v||document.getElementById('p230'))return;
 const host=v.querySelector('.mg91')||v.querySelector('section');const w=document.createElement('div');w.innerHTML=panel();const el=w.firstChild;
 if(host&&host.parentNode)host.parentNode.insertBefore(el,host);else v.prepend(el);
 clearInterval(CDT);CDT=setInterval(()=>{const c=document.querySelector('[data-cd230]');if(!c){clearInterval(CDT);return}c.textContent='novos em '+hms(nextDay())},1000)}
function remount(){const p=document.getElementById('p230');if(p)p.remove();mount()}

window.MG230={rec,sfx,share,ld,
 mute(){const D=ld();D.mudo=!D.mudo;sv(D);if(!D.mudo)sfx('ok');remount()},
 _ach:ACH,_mount:mount};
if(typeof render==='function'){const r0=render;render=function(){const r=r0.apply(this,arguments);try{mount()}catch(e){}return r}}
if(typeof window.mg214==='function'){const m0=window.mg214;window.mg214=function(){const r=m0.apply(this,arguments);try{mount()}catch(e){}return r}}
})();
