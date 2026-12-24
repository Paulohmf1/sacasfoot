/* 0.74.0 · Sacasfoot: coletiva em tela própria e central de notícias editorial. */

/* ---------- Coletiva pós-jogo ---------- */
function opts074(q){const win=q.us>q.them,loss=q.us<q.them,star=q.player067;
 if(win)return [
  {k:'team',label:'Elogiar o grupo',say:'A vitória é de todo o elenco. Trabalhamos juntos a semana inteira.',eff:'Moral do elenco +2',fx(){for(const x of own())x.morale7=clamp((x.morale7??76)+1,0,100)}},
  {k:'patience',label:'Manter os pés no chão',say:'Foi um bom resultado, mas ainda temos muito a corrigir. Não ganhamos nada.',eff:'Diretoria +2',fx(){if(fm.conf32)fm.conf32.board=clamp(fm.conf32.board+2,0,100)}},
  ...(star?[{k:'confidence',label:'Destacar '+star.split(' ').slice(-1)[0],say:star+' fez uma partida de alto nível. Merece o reconhecimento.',eff:star.split(' ').slice(-1)[0]+' +6 de moral · demais +0',fx(){const p=own().find(x=>x.name===star);if(p)p.morale7=clamp((p.morale7??76)+6,0,100)}}]:[{k:'confidence',label:'Provocar o rival',say:'Mostramos hoje quem manda. O torcedor pode comemorar.',eff:'Torcida +3 · diretoria −1',fx(){if(fm.conf32){fm.conf32.fans=clamp(fm.conf32.fans+3,0,100);fm.conf32.board=clamp(fm.conf32.board-1,0,100)}}}])];
 if(loss)return [
  {k:'confidence',label:'Assumir a responsabilidade',say:'A responsabilidade é minha. Eu preparei a equipe e não deu certo hoje.',eff:'Moral do elenco +1 · diretoria −1',fx(){for(const x of own())x.morale7=clamp((x.morale7??76)+1,0,100);if(fm.conf32)fm.conf32.board=clamp(fm.conf32.board-1,0,100)}},
  {k:'patience',label:'Cobrar o elenco',say:'Não aceito essa postura. Vou cobrar internamente, e quem não estiver pronto vai sair do time.',eff:'Diretoria +2 · moral do elenco −2',fx(){for(const x of own())x.morale7=clamp((x.morale7??76)-2,0,100);if(fm.conf32)fm.conf32.board=clamp(fm.conf32.board+2,0,100)}},
  {k:'team',label:'Pedir paciência',say:'É um processo. O grupo está evoluindo e os resultados vão aparecer.',eff:'Torcida −1 · moral do elenco +1',fx(){for(const x of own())x.morale7=clamp((x.morale7??76)+1,0,100);if(fm.conf32)fm.conf32.fans=clamp(fm.conf32.fans-1,0,100)}}];
 return [
  {k:'team',label:'Valorizar o ponto',say:'Contra um adversário organizado, o empate tem valor. Saímos fortalecidos.',eff:'Moral do elenco +1',fx(){for(const x of own())x.morale7=clamp((x.morale7??76)+1,0,100)}},
  {k:'patience',label:'Lamentar a chance perdida',say:'Tivemos condições de vencer. Faltou capricho na finalização.',eff:'Diretoria +1',fx(){if(fm.conf32)fm.conf32.board=clamp(fm.conf32.board+1,0,100)}},
  {k:'confidence',label:'Prometer reação',say:'O torcedor pode confiar: a próxima vai ser diferente.',eff:'Torcida +2 · pressão maior se perder',fx(){if(fm.conf32)fm.conf32.fans=clamp(fm.conf32.fans+2,0,100)}}]}
let press074=null,pressQuiet074=false;
if(typeof footballScene061==='function'){const fs074=footballScene061;footballScene061=function(kind){if(kind==='press'&&pressQuiet074)return false;return fs074.apply(this,arguments)}}
pressPanel059=function(){return ''};
function pressDue074(){if(!fm||fm.half||fm.challenge||fm.unemployed14||page!=='fm')return null;const q=pressContext064();if(!q||fm.press064===q.key)return null;return q}
function reduce074(){try{return matchMedia('(prefers-reduced-motion: reduce)').matches||document.body.classList.contains('noanim')}catch(e){return false}}
function showPress074(){const q=pressDue074();if(!q||document.getElementById('press074'))return;press074={q,opts:opts074(q)};
 const t=fm.teams[fm.club],c=fm.coach059,opp=allTeams26().find(x=>x.name===q.opp),photo=c?.photo?customImage8(c.photo,c.name,'p074photo'):'',name=c?.name||t.coach||'Treinador';
 const res=q.us>q.them?'Vitória':q.us<q.them?'Derrota':'Empate';
 const d=document.createElement('div');d.id='press074';d.className='press074'+(reduce074()?' still':'');d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');d.setAttribute('aria-label','Coletiva pós-jogo');
 const col=(t.colors||t.kit37||[]),c1=Array.isArray(col)&&col[0]||'#ffc400';
 d.innerHTML='<div class="room074" style="--club:'+esc(String(c1))+'"><div class="wall074">'+Array.from({length:12},(_,i)=>'<span>'+(i%3===1?'TÁ DE SACAS':esc(t.name.toUpperCase()))+'</span>').join('')+'</div><div class="flash074"><i></i><i></i><i></i></div>'
  +'<div class="score074"><span>'+clubBadge8(t,'realcrest s074')+'</span><b>'+q.us+' × '+q.them+'</b><span>'+(opp?clubBadge8(opp,'realcrest s074'):'')+'</span><small>'+esc(q.competition)+' · '+res+' contra '+esc(q.opp)+'</small></div>'
  +'<div class="coach074">'+(photo||'<span class="init074">'+esc(name.split(/\s+/).map(x=>x[0]||'').slice(0,2).join('').toUpperCase())+'</span>')+'<b>'+esc(name)+'</b></div><div class="desk074"><i class="mic074"></i><i class="mic074"></i><i class="mic074"></i></div></div>'
  +'<div class="qa074"><small>COLETIVA PÓS-JOGO</small><h2>'+esc(q.question)+'</h2><div class="opts074">'+press074.opts.map((o,i)=>'<button onclick="answer074('+i+')"><b>'+esc(o.label)+'</b><span>“'+esc(o.say)+'”</span><em>'+esc(o.eff)+'</em></button>').join('')+'</div><button class="skip074" onclick="answer074(-1)">Pular coletiva</button></div>';
 document.body.append(d);d.querySelector('.opts074 button')?.focus();document.addEventListener('keydown',key074)}
function key074(e){if(e.key==='Escape')answer074(-1)}
function answer074(i){const P=press074;const el=document.getElementById('press074');document.removeEventListener('keydown',key074);
 if(!P){el?.remove();return}
 if(i<0){pressAnswer059('skip');el?.remove();press074=null;return}
 const o=P.opts[i];pressQuiet074=true;
 try{o.fx();pressAnswer059(o.k);const n=world13().news?.[0];if(n&&n.kind==='coletiva'){n.text=(fm.coach059?.name||fm.teams[fm.club].coach)+': “'+o.say+'”';n.press074={label:o.label,eff:o.eff,q:P.q.question}}fmSave()}finally{pressQuiet074=false}
 if(el){el.querySelector('.qa074').innerHTML='<small>RESPOSTA REGISTRADA</small><h2>“'+esc(o.say)+'”</h2><p class="eff074">'+esc(o.eff)+'</p><button class="primary" onclick="document.getElementById(\'press074\')?.remove();press074=null;fmDraw()">Continuar</button>';el.querySelector('.qa074 button')?.focus()}
 fmDraw()}

/* ---------- Notícias ---------- */
const KIND074={partida:'Partidas',mercado:'Mercado',base:'Base','técnicos':'Técnicos',coletiva:'Entrevistas',clube:'Clube'};
function nameRe074(n){return new RegExp('(^|[^\\p{L}])'+n.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'(?![\\p{L}]|\\s+(de|do|da|dos|das)\\s)','u')}
function team074(name,all){return all.find(t=>t.name===name)||null}
function find074(text,all){let best=null;for(const t of all){if(t.name.length<4)continue;if(nameRe074(t.name).test(text)&&(!best||t.name.length>best.name.length))best=t}return best}
function photo074(p){return p?person8(p,'np074'):''}
function fmt074(t){return String(t).replace(/(\d+(?:\.\d+)?) cr\.?/g,(m,n)=>money27(+n))}
function parts074(x){const text=fmt074(x.text),seg=text.split(' · ');return {head:seg[0],sub:seg.slice(1).join(' · ')}}
function icon074(kind){const P={mercado:'M4 7h16l-1.5 12h-13zM9 7a3 3 0 0 1 6 0',base:'M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z',técnicos:'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8M5 21a7 7 0 0 1 14 0',coletiva:'M12 3a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3M6 11a6 6 0 0 0 12 0M12 17v4',clube:'M4 21V9l8-5 8 5v12',partida:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M12 7l3 2-1 4h-4l-1-4z'};return '<svg viewBox="0 0 24 24" class="ic074"><path d="'+(P[kind]||P.clube)+'"/></svg>'}
function art074(x,all,pool){const q=x.match069;
 if(x.kind==='coletiva'){const c=fm.coach059,ph=c?.photo?customImage8(c.photo,c.name,'np074'):'';return '<div class="art074 person">'+(ph||icon074('coletiva'))+'</div>'}
 if(q){const h=team074(q.name,all),a=team074(q.opp,all);return '<div class="art074 match"><span>'+(h?clubBadge8(h,'realcrest c074'):'')+'</span><b>'+q.us+' – '+q.them+'</b><span>'+(a?clubBadge8(a,'realcrest c074'):'')+'</span></div>'}
 const text=String(x.text);
 const people=pool.filter(({p})=>p.name.length>4&&nameRe074(p.name).test(text));const person=people.length===1?people[0]:null;
 const ph=person&&photo074(person.p);if(ph)return '<div class="art074 person">'+ph+'</div>';
 if(x.kind==='mercado'){const m=text.match(/·\s*([^·→]+?)\s*→\s*([^·]+?)\s*·\s*(.+)$/);if(m){const A=team074(m[1].trim(),all),B=team074(m[2].trim(),all);return '<div class="art074 move">'+(A?clubBadge8(A,'realcrest c074'):'<span class="tx074">'+esc(m[1])+'</span>')+'<i>→</i>'+(B?clubBadge8(B,'realcrest c074'):'<span class="tx074">'+esc(m[2])+'</span>')+'<b>'+esc(m[3])+'</b></div>'}}
 const club=find074(text,all);if(club)return '<div class="art074 club">'+clubBadge8(club,'realcrest c074')+'</div>';
 return '<div class="art074 icon">'+icon074(x.kind)+'</div>'}
function card074(x,all,pool,cls){const {head,sub}=parts074(x),q=x.match069;
 const sub2=x.press074?'Após '+esc(q?q.name+' '+q.us+' × '+q.them+' '+q.opp:'a partida')+' · '+esc(x.press074.eff):q?esc(q.competition)+(q.player067?' · destaque: '+esc(q.player067):''):x.press074?esc(x.press074.eff):esc(sub);
 return '<article class="n074 '+cls+' k-'+esc(x.kind)+'">'+art074(x,all,pool)+'<div class="tx074b"><small>'+esc(KIND074[x.kind]||x.kind)+' · T'+x.season+' R'+x.round+'</small><h3>'+esc(q&&x.kind!=='coletiva'?q.name+' '+q.us+' × '+q.them+' '+q.opp:head)+'</h3>'+(sub2?'<p>'+sub2+'</p>':'')+'</div></article>'}
let newsF074='Todas';
function newsView074(){const items=world13().news||[],all=allTeams26(),pool=all.flatMap(t=>t.players.map(p=>({p,t})));
 const kinds=['Todas',...Object.keys(KIND074).filter(k=>items.some(x=>x.kind===k))];if(!kinds.includes(newsF074))newsF074='Todas';
 const list=items.filter(x=>newsF074==='Todas'||x.kind===newsF074);
 const lead=list[0],sec=list.slice(1,4),rest=list.slice(4);
 return '<section class="news074"><div class="hd074"><h2>Notícias</h2><div class="chips072">'+kinds.map(k=>'<button class="'+(newsF074===k?'on':'')+'" onclick="newsF074=\''+k+'\';fmDraw()">'+(k==='Todas'?'Todas':KIND074[k])+'</button>').join('')+'</div></div>'
 +(lead?card074(lead,all,pool,'lead074'):'<p class="hint">As notícias surgem conforme os acontecimentos da carreira.</p>')
 +(sec.length?'<div class="sec074">'+sec.map(x=>card074(x,all,pool,'mid074')).join('')+'</div>':'')
 +(rest.length?'<div class="feed074"><h4>Mais notícias</h4>'+rest.map(x=>{const {head}=parts074(x),q=x.match069;return '<div class="row074"><small>T'+x.season+' R'+x.round+'</small><span class="kd074">'+esc(KIND074[x.kind]||x.kind)+'</span><b>'+esc(q&&x.kind!=='coletiva'?q.name+' '+q.us+' × '+q.them+' '+q.opp:fmt074(x.text))+'</b></div>'}).join('')+'</div>':'')+'</section>'}
newsView068=newsView074;newsView069=newsView074;
const draw074=fmDraw;
fmDraw=function(){const r=draw074.apply(this,arguments);try{if(fm&&!fm.half&&page==='fm'){if(ft==='Notícias'){view.querySelectorAll('.news068,.newsroom069').forEach(n=>n.remove());if(!view.querySelector('.news074'))view.insertAdjacentHTML('beforeend',newsView074())}if(pressDue074())setTimeout(showPress074,350)}}catch(e){console.error('media074',e)}return r};
