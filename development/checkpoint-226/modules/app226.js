/* 2.0.31 — escalação salva por cima, redação do mundo (notícias de outros jogos, copas e ligas) e artes novas.
   Toda notícia nasce de um fato da carreira: placares, gols, tabelas e artilharia que o jogo já simulou. */
(function(){
/* ---------- 1. Escalações: salvar por cima ---------- */
const say=t=>{toast070(t);const d=[...document.querySelectorAll('dialog[open]')].pop();if(d)d.append(document.querySelector('body>.toast070:last-child'))};
const up=prep=>prep?renderPrep057():fm.half?live():fmDraw();
const cur=prep=>{const k=(prep?PRE057:fm)?.activePreset063;return presets063().find(p=>p.key===k)};
const dirty=(p,prep)=>{const c=tacticState063(prep);return JSON.stringify(c)!==JSON.stringify(Object.fromEntries(Object.keys(c).map(k=>[k,p[k]])))};
function over(k,prep){const p=presets063().find(x=>x.key===k);if(!p)return;
 if(!storePreset063(p.name,prep,k))return say('Complete os 11 titulares, com um goleiro, antes de salvar.');
 up(prep);say('“'+p.name+'” atualizada.')}
function saveAs(prep){
 const l=presets063(),a=cur(prep),d=document.createElement('dialog');d.className='nm224 sv226';
 d.innerHTML='<form method="dialog">'+(l.length?'<fieldset><legend>Salvar por cima de</legend>'+l.map(p=>'<button type="button" data-k="'+esc(p.key)+'"><b>'+esc(p.name)+'</b><small>'+esc(p.formation)+(p===a?', em uso':'')+'</small></button>').join('')+'</fieldset>':'')
  +'<label>'+(l.length?'Ou criar uma nova':'Nome da escalação')+'<input maxlength="48" autocomplete="off" placeholder="Ex.: Titular, Poupando, Jogo fora"></label><p>Guarda titulares, formação, estilo, plano de jogo, funções e cobradores.</p><div><button type="button" value="no">Cancelar</button><button class="primary" value="ok">'+(l.length?'Criar nova':'Salvar')+'</button></div></form>';
 let k=null;d.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{k=b.dataset.k;d.close('over')});d.querySelector('[value=no]').onclick=()=>d.close('');
 d.onclose=()=>{const v=d.returnValue,n=d.querySelector('input').value.trim();d.remove();if(v==='over')return over(k,prep);if(v!=='ok')return;
  const same=n&&presets063().find(p=>p.name.toLowerCase()===n.toLowerCase());if(same)return over(same.key,prep);
  if(!storePreset063(n,prep))return say('Complete os 11 titulares, com um goleiro, antes de salvar.');
  const z=presets063().at(-1);up(prep);say('Escalação “'+z.name+'” salva.')};
 document.body.append(d);d.showModal();(d.querySelector('[data-k]')||d.querySelector('input')).focus()}
const act0=presetAction063;
presetAction063=function(a,k,prep){if(a==='new')return saveAs(prep);if(a==='replace')return over(k,prep);return act0.apply(this,arguments)};window.presetAction063=presetAction063;
/* na Escalação: botão de salvar por cima logo que algo muda */
const strip0=presetPanel063;presetPanel063=function(prep){let h=strip0.apply(this,arguments);const p=!fm.half&&cur(prep);
 if(prep||!p||!dirty(p,false))return h;
 return h.replace('<button type="button" class="add082"','<button type="button" class="ov226" onclick="presetAction063(\'replace\',\''+p.key+'\',false)">Salvar alterações em “'+esc(p.name)+'”</button><button type="button" class="add082"').replace('>Salvar esta escalação<','>Salvar como nova<')};
const tab0=window.tacticsTab082;window.tacticsTab082=function(){return tab0.apply(this,arguments).replace(/>Atualizar</g,' title="Troca o que está guardado pela escalação de agora">Salvar por cima<')};
const prep0=renderPrep057;renderPrep057=function(){const r=prep0.apply(this,arguments),s=document.querySelector('#preflight057 .sv224'),p=PRE057&&cur(true);
 if(s&&p&&!s.querySelector('.ov226')&&dirty(p,true)){const b=document.createElement('button');b.type='button';b.className='ov226';b.textContent='Salvar em “'+p.name+'”';b.onclick=()=>over(p.key,true);s.lastElementChild.textContent='Salvar como nova';s.lastElementChild.before(b)}return r};

/* ---------- 2. Redação ---------- */
const pick=a=>a[Math.floor(Math.random()*a.length)],N=()=>{const w=fm.wn226??={v:1,id:1,list:[],lead:{},top:{},ro:{},seen:'',stk:{}};return w};
const FEM=new Set(['Ponte Preta','Chapecoense','Ferroviária','Inter de Limeira','Portuguesa','LDU Quito','Universidad Católica','Aparecidense','Tombense','Juazeirense','Anapolina','Cabofriense','Caldense','Lusa','Azuriz']);
const o=n=>FEM.has(n)?'a '+n:'o '+n,O=n=>FEM.has(n)?'A '+n:'O '+n,do_=n=>FEM.has(n)?'da '+n:'do '+n,no=n=>FEM.has(n)?'na '+n:'no '+n,ao=n=>FEM.has(n)?'à '+n:'ao '+n;
const pl=(n,a,b)=>n+' '+(n===1?a:b),me=()=>fm.teams[fm.club]?.name||'';
const club=n=>allTeams26().find(t=>t.name===n)||fm.cups16?.extra?.[n]||fm.cont27?.extra?.[n]||null;
const lname=d=>leagues[d]||'Liga';
/* "o Brasileirão Série B", "a Premier League" */
const FL=/^(Premier|Premiership|LaLiga|Serie|Bundesliga|2\. Bund|Ligue|Liga|Eredivisie|Eerste|Pro League|Süper|Super|Primera|A-League|J1|Indian|Saudi|Championship|USL|NPFL|LigaPro|División|MLS|Copa|Libertadores|Sul-|Allsvenskan|Eliteserien|Superliga)/;
const na=n=>FL.test(n)&&!/^(Championship|Allsvenskan)/.test(n)?'na '+n:'no '+n,da=n=>'d'+na(n).slice(1);
function put(x){const w=N();x.i=w.id++;x.s=fm.season;x.r=fm.round;w.list.unshift(x);return x}
const order=T=>[...T].sort((a,b)=>b.pts-a.pts||b.w-a.w||(b.gf-b.ga)-(a.gf-a.ga)||b.gf-a.gf);
const rows=(T,n=5)=>order(T).slice(0,n).map((t,i)=>[i+1,t.name,t.pts]);
const sc=(g,s)=>g.filter(x=>x[1]===s).sort((a,b)=>a[0]-b[0]).map(x=>[x[0],x[2]]);
function best(g){const c={};for(const x of g)(c[x[1]+'|'+x[2]]??={n:x[2],s:x[1],k:0}).k++;return Object.values(c).sort((a,b)=>b.k-a.k)[0]}
/* manchete de uma partida */
function head(A,x,y,B,g,ext){const [W,L,a,b]=x>=y?[A,B,x,y]:[B,A,y,x],d=a-b,st=best((g||[]).filter(q=>q[1]===(x>=y?0:1)));
 if(!d)return a?a>=2?pick([A+' e '+B+' empatam em '+a+' a '+a+' em jogo movimentado',A+' e '+B+' ficam no '+a+' a '+a]):A+' e '+B+' empatam em 1 a 1':A+' e '+B+' não saem do zero';
 if(st?.k>=3)return st.n+' marca '+(st.k===3?'três':st.k)+' e '+W+(d>=3?' goleia ':' vence ')+L+' por '+a+' a '+b;
 if(d>=3)return pick([W+' goleia '+L+' por '+a+' a '+b,W+' atropela '+L+': '+a+' a '+b]);
 if(st?.k===2)return 'Com dois de '+st.n+', '+W+' vence '+L+' por '+a+' a '+b;
 if(d===1&&st&&a===1)return st.n+' decide, e '+W+' vence '+L+' por 1 a 0';
 return ext?W+' vence '+L+' por '+a+' a '+b:pick([W+' vence '+L+' por '+a+' a '+b,W+' faz '+a+' a '+b+' '+no(L)])}
function mart(A,x,y,B,g,c){const w=x===y?null:x>y?0:1,st=best((g||[]).filter(q=>w===null||q[1]===w));return {t:'m',a:A,b:B,x,y,g:(g||[]).map(q=>[q[0],q[1],q[2]]),c,...(st?{p:st.n,pc:st.s?B:A}:{})}}
const place=(T,n)=>{const l=order(T),i=l.findIndex(t=>t.name===n);return i<0?'':O(n)+' é '+(i+1)+(FEM.has(n)?'ª':'º')+', com '+pl(l[i].pts,'ponto','pontos')+'.'};
const RIV=[['Flamengo','Fluminense'],['Flamengo','Vasco'],['Flamengo','Botafogo'],['Fluminense','Vasco'],['Fluminense','Botafogo'],['Botafogo','Vasco'],['Palmeiras','Corinthians'],['Palmeiras','São Paulo'],['Corinthians','São Paulo'],['Santos','Corinthians'],['Santos','São Paulo'],['Santos','Palmeiras'],['Grêmio','Internacional'],['Atlético Mineiro','Cruzeiro'],['Bahia','Vitória'],['Athletico-PR','Coritiba'],['Ceará','Fortaleza'],['Sport','Náutico'],['Sport','Santa Cruz'],['Remo','Paysandu'],['Goiás','Vila Nova'],['Goiás','Atlético-GO'],['Avaí','Figueirense'],['Guarani','Ponte Preta'],['CSA','CRB'],['ABC','América-RN'],['Caxias','Juventude']];
const classic=(a,b)=>RIV.some(r=>r.includes(a)&&r.includes(b));

function roundNews(prev){
 const w=N(),d=fm.division,T=fm.teams,R=fm.round,name=lname(d),mine=me(),nm=i=>T[i].name;
 const lr=fm.lastRound17?.round===R&&fm.lastRound17.div===d?fm.lastRound17.games:(fm.last||[]).map(([a,x,y,b])=>({a,b,x,y,goals:[]}));
 const G=lr.map(g=>({A:nm(g.a),B:nm(g.b),x:g.x,y:g.y,g:g.goals||[],user:g.a===fm.club||g.b===fm.club})),tab=order(T),pos=n=>tab.findIndex(t=>t.name===n);
 if(!G.length)return;
 /* resumo da rodada, líder ou campeão */
 const top=tab[0],tot=G.reduce((s,g)=>s+g.x+g.y,0),old=w.lead[d],big=[...G].sort((p,q)=>Math.abs(q.x-q.y)-Math.abs(p.x-p.y)||q.x+q.y-p.x-p.y)[0];
 const board=G.map(g=>[g.A,g.x,g.y,g.B]);
 if(R===38){const down=d===4?[]:tab.slice(16).map(t=>t.name),upc=d===0?[]:tab.slice(0,4).map(t=>t.name);
  put({k:'brasil',w:20,h:top.name+' é campeão do '+name,d:'O título veio com '+top.pts+' pontos, '+pl(top.pts-tab[1].pts,'ponto','pontos')+' à frente '+do_(tab[1].name)+'.',b:[upc.length?'Sobem: '+upc.join(', ')+'.':'',down.length?'Caem: '+down.join(', ')+'.':''].filter(Boolean),a:{t:'c',c:top.name,l:name},l:rows(T,20)})}
 else{const h=R===1?top.name+' larga na frente no '+name:old&&old!==top.name?top.name+' passa '+old+' e assume a liderança':tab[1].pts===top.pts?top.name+' e '+tab[1].name+' dividem a ponta do '+name:pick([top.name+' segue na ponta com '+pl(top.pts-tab[1].pts,'ponto','pontos')+' de vantagem',top.name+' lidera o '+name+' após '+R+' rodadas']);
  put({k:'brasil',w:old&&old!==top.name&&R>2?9:5,h,d:'A '+R+'ª rodada teve '+pl(tot,'gol','gols')+' em '+G.length+' jogos.',b:['O placar mais largo foi '+big.A+' '+big.x+' × '+big.y+' '+big.B+'.',d!==4&&R>3?'Na zona de rebaixamento estão '+tab.slice(16).map(t=>t.name).join(', ')+'.':''].filter(Boolean),a:{t:'t',c:name,rows:rows(T),n:'Após '+pl(R,'rodada','rodadas')},g:board,go:'tab'})}
 w.lead[d]=top.name;
 /* melhor jogo entre os outros */
 const hot=g=>{const dif=Math.abs(g.x-g.y),W=g.x>g.y?g.A:g.B,L=g.x>g.y?g.B:g.A,zeb=g.x!==g.y&&R>4&&pos(W)-pos(L)>=10;g.zeb=zeb;g.cl=classic(g.A,g.B);return dif*2+g.x+g.y+(g.cl?6:0)+(zeb?5:0)+(best(g.g)?.k>=3?5:0)-Math.min(pos(g.A),pos(g.B))*.15+(g.g.length?0:-1)};
 const others=G.filter(g=>!g.user).map(g=>[hot(g),g]).sort((a,b)=>b[0]-a[0]).map(x=>x[1]);
 others.slice(0,2).forEach((g,i)=>{const L=g.x>g.y?g.B:g.A;
  put({k:'brasil',w:i?4:7,h:head(g.A,g.x,g.y,g.B,g.g),d:g.cl?'Clássico movimentou a '+R+'ª rodada do '+name+'.':g.zeb?'Resultado surpreende: '+o(L)+' brigava na parte de cima da tabela.':name+', '+R+'ª rodada.',b:[place(T,g.A)+' '+place(T,g.B)],a:mart(g.A,g.x,g.y,g.B,g.g,name),go:'tab'})});
 /* artilharia: quando muda o líder ou a cada 5 rodadas */
 const L=Object.values(ledgerStats068().comps[leagueId068(d)]||{}).filter(p=>p.g).sort((a,b)=>b.g-a.g||a.j-b.j),a0=L[0];
 if(a0&&R>=3&&a0.g>=3&&(w.top[d]!==a0.n||R%5===0)){const neu=w.top[d]!==a0.n;w.top[d]=a0.n;
  put({k:'brasil',w:neu?6:4,h:neu?a0.n+' é o artilheiro do '+name+', com '+a0.g+' gols':a0.n+' chega a '+a0.g+' gols e segue na artilharia',d:'O jogador '+do_(a0.t)+' fez '+a0.g+' gols em '+pl(a0.j,'jogo','jogos')+'.',b:L[1]?['Quem persegue: '+L.slice(1,4).map(p=>p.n+' ('+p.t+', '+p.g+')').join(', ')+'.']:[],a:{t:'p',p:a0.n,c:a0.t,n:a0.g,l:'gols no '+name},go:'aw'})}
 /* sequências */
 const seq={};for(let r=0;r<R;r++)for(const [a,x,y,b] of fm.results14?.[r]||[]){(seq[nm(a)]??=[]).push(x>y?'V':x<y?'D':'E');(seq[nm(b)]??=[]).push(y>x?'V':y<x?'D':'E')}
 const run=(s,re)=>{let n=0;for(let i=s.length-1;i>=0&&re.test(s[i]);i--)n++;return n},S=[];
 for(const [n,s] of Object.entries(seq)){if(s.length<R-1)continue;const v=run(s,/V/),dd=run(s,/D/),nv=run(s,/[DE]/),iv=run(s,/[VE]/),f=s.slice(-5).join('');
  if([4,6,8].includes(v))S.push([v+3,n,f,n+' chega a '+v+' vitórias seguidas','Ninguém no '+name+' quer cruzar com '+o(n)+' agora.']);
  else if([4,6].includes(dd))S.push([dd+3,n,f,n+' perde a '+dd+'ª seguida e a pressão aumenta','A torcida já cobra mudanças.']);
  else if([6,9].includes(nv))S.push([nv,n,f,n+' completa '+nv+' jogos sem vencer','A última vitória parece distante.']);
  else if([8,12].includes(iv))S.push([iv-2,n,f,n+' está invicto há '+iv+' jogos','A sequência é uma das melhores do campeonato.'])}
 const z=S.sort((a,b)=>b[0]-a[0])[0];if(z)put({k:'brasil',w:z[1]===mine?7:5,mine:z[1]===mine||undefined,h:z[3],d:z[4],b:[place(T,z[1])],a:{t:'f',c:z[1],f:z[2]},go:'tab'});
 /* outras divisões, uma por rodada */
 const tiers=Object.entries(fm.pyramid16?.tiers||{});if(tiers.length){const [k,t]=tiers[R%tiers.length],D=t.teams,l=t.last||[],ln=lname(+k),tt=order(D),bg=[...l].sort((p,q)=>Math.abs(q[1]-q[2])-Math.abs(p[1]-p[2])||q[1]+q[2]-p[1]-p[2])[0];
  if(tt[0]?.pts){const ch=w.lead[k]&&w.lead[k]!==tt[0].name;
   put({k:'brasil',w:3,h:R===38?tt[0].name+' é campeão do '+ln:ch?tt[0].name+' é o novo líder do '+ln:tt[0].name+' lidera o '+ln+' com '+tt[0].pts+' pontos',d:bg?'Na última rodada, '+(bg[1]===bg[2]?D[bg[0]].name+' e '+D[bg[3]].name+' empataram em '+bg[1]+' a '+bg[2]:bg[1]>bg[2]?D[bg[0]].name+' fez '+bg[1]+' a '+bg[2]+' '+no(D[bg[3]].name):D[bg[3]].name+' fez '+bg[2]+' a '+bg[1]+' '+no(D[bg[0]].name))+'.':'',b:[],a:R===38?{t:'c',c:tt[0].name,l:ln}:{t:'t',c:ln,rows:rows(D),n:'Após '+pl(R,'rodada','rodadas')},g:l.map(q=>[D[q[0]].name,q[1],q[2],D[q[3]].name]),go:'div'});w.lead[k]=tt[0].name}}
 preview();worldNews()}

/* próximo adversário na liga */
function preview(){const w=N();w.list=w.list.filter(x=>x.a.t!=='v');if(fm.round>=38)return;const g=schedule()[fm.round]?.find(p=>p.includes(fm.club));if(!g)return;
 const T=fm.teams,op=T[g[0]===fm.club?g[1]:g[0]],mine=T[fm.club],home=g[0]===fm.club,star=t=>[...t.players].sort((a,b)=>(b.goals||0)-(a.goals||0)||b.skill-a.skill)[0],s=star(op),ss=star(mine);
 const f=[];for(let r=0;r<fm.round;r++)for(const [a,x,y,b] of fm.results14?.[r]||[])if(a===op.id||b===op.id){const u=a===op.id?x:y,v=a===op.id?y:x;f.push(u>v?'V':u<v?'D':'E')}
 const l=f.slice(-5),v=l.filter(x=>x==='V').length;
 put({k:'clube',w:6,mine:1,h:classic(op.name,mine.name)?'Semana de clássico: '+mine.name+' encara '+o(op.name):'Próxima parada: '+op.name+(home?' em casa':' fora'),d:l.length?O(op.name)+' tem '+pl(v,'vitória','vitórias')+' nos últimos '+pl(l.length,'jogo','jogos')+'.':'As duas equipes estreiam no '+lname(fm.division)+'.',b:[place(T,op.name),s?.goals?'Olho em '+s.name+', com '+pl(s.goals,'gol','gols')+' na liga.':s?'O principal nome do adversário é '+s.name+'.':''].filter(Boolean),a:{t:'v',a:T[g[0]].name,b:T[g[1]].name,p:(home?ss:s)?.name,q:(home?s:ss)?.name,f:l.join(''),c:lname(fm.division)+', '+(fm.round+1)+'ª rodada'}})}

/* ligas de fora: os placares saem da mesma conta que forma a tabela */
const BIG=['eng.1','esp.1','ita.1','ger.1','fra.1'],MORE=['arg.1','por.1','ksa.1','usa.1','ned.1','mex.1','uru.1','tur.1','col.1','jpn.1'];
const CTY={'eng.1':'inglês','esp.1':'espanhol','ita.1':'italiano','ger.1':'alemão','fra.1':'francês','arg.1':'argentino','por.1':'português','ksa.1':'saudita','usa.1':'americano','ned.1':'holandês','mex.1':'mexicano','uru.1':'uruguaio','tur.1':'turco','col.1':'colombiano','jpn.1':'japonês'};
const Cap=t=>t[0].toUpperCase()+t.slice(1);
function worldNews(){const w=N(),W=fm.world059?.leagues;if(!W)return;
 const make=(code,wt)=>{const l=W[code];if(!l||!l.round||w.ro[code]===l.season*100+l.round)return false;const first=!w.ro[code];w.ro[code]=l.season*100+l.round;
  const res=rr059(l.teams.length)[l.round-1].map(([i,j])=>{const x=l.teams[i],y=l.teams[j],key=l.code+'|'+l.season+'|'+(l.round-1)+'|'+i+'|'+j;return [x,backgroundGoal059(key+'a',x.base,y.base,true),backgroundGoal059(key+'b',y.base,x.base,false),y]});
  const tb=rankBackground059(l),top=tb[0],lead=w.lead[code],ch=lead&&lead!==top.name,sz=[...l.teams].sort((a,b)=>b.base-a.base).slice(0,6).map(t=>t.name),g=res.map(r=>[Math.abs(r[1]-r[2])*2+r[1]+r[2]+(sz.includes(r[0].name)?3:0)+(sz.includes(r[3].name)?3:0),r]).sort((a,b)=>b[0]-a[0])[0][1];w.lead[code]=top.name;
  const lg=n=>l.teams.find(t=>t.name===n)?.logo,A=g[0].name,B=g[3].name,rr=tb.slice(0,5).map((t,i)=>[i+1,t.name,t.pts,t.logo]);
  const camp='Campeonato '+Cap(CTY[code]),base={k:'mundo',w:wt+(ch?2:0),g:res.map(r=>[r[0].name,r[1],r[2],r[3].name,r[0].logo,r[3].logo]),go:'mundo:'+code};
  if(l.round===rr059(l.teams.length).length)put({...base,w:wt+2,h:top.name+' é campeão do '+camp,d:l.name+': '+pl(top.pts,'ponto','pontos')+' em '+pl(top.j,'jogo','jogos')+'.',b:[],a:{t:'c',c:top.name,l:l.name,la:top.logo||'-'}});
  else if(ch)put({...base,h:top.name+' passa '+lead+' e assume a ponta do '+camp,d:l.name+': '+pl(top.pts,'ponto','pontos')+' em '+pl(top.j,'jogo','jogos')+'.',b:['Resultado de destaque: '+A+' '+g[1]+' × '+g[2]+' '+B+'.'],a:{t:'t',c:l.name,rows:rr,n:'Após '+pl(l.round,'rodada','rodadas')}});
  else put({...base,h:head(A,g[1],g[2],B,[],1),d:camp+' ('+l.name+'), '+l.round+'ª rodada.',b:[top.name+' lidera, com '+pl(top.pts,'ponto','pontos')+' em '+pl(top.j,'jogo','jogos')+'.'],a:{t:'m',a:A,b:B,x:g[1],y:g[2],g:[],c:l.name,la:lg(A),lb:lg(B)}});return true};
 const R=fm.round;make(BIG[R%5],4)||make(BIG[(R+1)%5],4);make(MORE[R%MORE.length],2);if(R%2)make(BIG[(R+2)%5],3)}

/* copas: jogos dos outros no meio de semana */
let CUP=[];const play0=play17;
play17=function(a,b){const n=C18?.games?.length||0,r=play0.apply(this,arguments);try{const l=C18?.label;if(l&&a!==me()&&b!==me()){const g=C18.games.length>n?C18.games.at(-1)?.goals||[]:[];CUP.push({l,A:a,B:b,x:r[0],y:r[1],g:g.map(q=>[q[0],q[1],club(q[1]?b:a)?.players?.find(p=>p.id===q[2])?.name||(typeof q[2]==='string'?q[2]:q[3]||'')]).filter(q=>q[2])})}}catch(e){}return r};
const tier=n=>{try{return tierOf17(n)}catch(e){return 9}};
function cupNews(){const w=N(),by={};for(const g of CUP)(by[compLabel068(g.l)||g.l]??=[]).push(g);CUP=[];
 for(const [c,l] of Object.entries(by)){const br=n=>tier(n)<9,cont=/Libertadores|Sul-Americana/.test(c),B=cont?l.filter(g=>br(g.A)||br(g.B)):l;if(!B.length)continue;
  const v=g=>Math.abs(g.x-g.y)*2+g.x+g.y+(classic(g.A,g.B)?6:0)-Math.min(tier(g.A),tier(g.B))*1.5+(cont&&(br(g.A)?g.x-g.y:g.y-g.x)<0?3:0),g=[...B].sort((a,b)=>v(b)-v(a))[0];
  let d=c+'.';if(l.length<3)d='Partida pela '+c+'.';else if(cont){const win=B.filter(q=>(br(q.A)&&q.x>q.y)||(br(q.B)&&q.y>q.x)).length;d='Os brasileiros venceram '+win+' dos '+pl(B.length,'jogo','jogos')+' da semana na '+c+'.'}else d='O meio de semana teve '+pl(l.length,'jogo','jogos')+' '+(/^Copa/.test(c)?'na ':'no ')+c+'.';
  put({k:'copas',w:cont?7:/Copa do Brasil/.test(c)?6:3,h:head(g.A,g.x,g.y,g.B,g.g),d,b:[],a:mart(g.A,g.x,g.y,g.B,g.g,c),g:B.slice(0,16).map(q=>[q.A,q.x,q.y,q.B]),go:'copas'})}
 /* classificados e zebras */
 for(const [id,q,nm] of [['cdb',fm.cups16?.cdb,'Copa do Brasil'],['lib',fm.cont27?.lib,'Libertadores'],['sula',fm.cont27?.sula,'Sul-Americana']]){const n=q?.rounds?.length||0,k=id+fm.season;if((w.stk[k]||0)>=n)continue;w.stk[k]=n;
  const R=q.rounds.at(-1),T=(R.ties||[]).filter(t=>t.win&&t.a!==me()&&t.b!==me()),lo=t=>t.win===t.a?t.b:t.a;if(!T.length||q.champion)continue;
  const zeb=T.map(t=>[Math.min(tier(t.win),6)-Math.min(tier(lo(t)),6),t]).filter(x=>x[0]>0&&tier(lo(x[1]))<3).sort((a,b)=>b[0]-a[0])[0]?.[1],big=zeb||[...T].sort((a,b)=>tier(a.win)+tier(lo(a))-tier(b.win)-tier(lo(b)))[0],ag=big.legs.reduce((s,l)=>[s[0]+l[0],s[1]+l[1]],[0,0]);
  put({k:'copas',w:zeb?8:6,h:zeb?'Zebra: '+big.win+' elimina '+lo(big)+' na '+nm:big.win+' passa por '+lo(big)+' e avança na '+nm,d:R.phase+': '+pl(R.ties.length,'clube classificado','clubes classificados')+'.',b:[big.pens?'A vaga saiu nos pênaltis, por '+Math.max(...big.pens)+' a '+Math.min(...big.pens)+'.':'','Avançam: '+R.ties.map(t=>t.win).filter(Boolean).join(', ')+'.'].filter(Boolean),a:{t:'m',a:big.a,b:big.b,x:ag[0],y:ag[1],g:[],c:nm+', '+R.phase.toLowerCase()+(big.legs.length>1?' (placar somado)':'')},go:'copas'})}}

/* o seu jogo vira matéria */
function mineNews(q,goals){const w=q.us>q.them?1:q.us<q.them?-1:0,my=goals.filter(g=>!g[1]),h=head(q.name,q.us,q.them,q.opp,goals),comp=q.competition==='Liga'?lname(fm.division):q.competition.replace(/ · /g,', ');
 const T=fm.teams,b=[];if(q.player067)b.push('O destaque foi '+q.player067+'.');if(q.shots)b.push('O time finalizou '+pl(q.shots,'vez','vezes')+'.');
 put({k:'clube',w:8,mine:1,key:q.key,h,d:comp+(q.competition==='Liga'?', '+fm.round+'ª rodada.':'.'),b:[b.join(' '),q.competition==='Liga'?place(T,q.name):''].filter(Boolean),a:{...mart(q.name,q.us,q.them,q.opp,goals,comp),...(w>=0&&q.player067&&!my.length?{p:q.player067,pc:q.name}:{})},go:q.competition==='Liga'?'tab':'copas'})}

const settle0=settle;settle=function(){
 const raw=fm?.cup19?.real||fm,m=fm?.half,sr=raw?.round,key=raw?.post064?.key,ss=raw?.season;let goals=[];
 if(m&&!raw.challenge)try{const t=fm.teams[m.pair[m.side]],op=fm.teams[m.pair[1-m.side]];goals=(m.events||[]).filter(e=>/^GOL · /.test(e[1])).map(e=>{const n=e[1].split(' · ')[1],s=t.players.some(p=>p.name===n)?0:op.players.some(p=>p.name===n)?1:-1;return [e[0],s,n]}).filter(g=>g[1]>=0)}catch(e){}
 const r=settle0.apply(this,arguments);
 try{if(fm&&fm===raw&&!fm.challenge&&fm.division<5&&!fm.half&&fm.season===ss){let n=N().id;
  const q=fm.post064;if(q&&q.key!==key)mineNews(q,goals);
  if(fm.round>sr)roundNews();cupNews();
  if(N().id!==n){N().list=N().list.slice(0,64);fmSave();if(ft==='Notícias'&&page==='fm')fmDraw()}}}catch(e){console.error('redação 226',e)}
 return r};
/* campeões de fora, na virada do ano */
const season0=fmSeason;fmSeason=function(){const s=fm?.season,r=season0.apply(this,arguments);try{if(fm&&fm.season!==s&&!fm.challenge&&fm.world059){const w=N();w.lead={};w.top={};w.ro={};
 for(const c of BIG.slice().reverse()){const l=fm.world059.leagues[c];if(l?.lastChampion&&!w.list.some(x=>x.s===s&&x.h===l.lastChampion+' é campeão do Campeonato '+Cap(CTY[c])))put({k:'mundo',w:4,h:l.lastChampion+' é campeão do Campeonato '+Cap(CTY[c]),d:l.name+', temporada '+s+'.',b:[],a:{t:'c',c:l.lastChampion,l:l.name,la:l.teams.find(t=>t.name===l.lastChampion)?.logo},go:'mundo:'+c})}w.list=w.list.slice(0,64);fmSave()}}catch(e){console.error('redação 226',e)}return r};
const new0=fmNew;fmNew=function(){const r=new0.apply(this,arguments);try{if(fm&&!fm.challenge&&!fm.unemployed14&&fm.division<5&&!fm.wn226){N();if(fm.teams[fm.club]){preview();fmSave()}}}catch(e){console.error('redação 226',e)}return r};

/* ---------- 3. Artes ---------- */
const EST=(()=>{let s=7;const rn=()=>(s=(s*16807)%2147483647)/2147483647;let c='';for(let y=0;y<17;y++)for(let x=0;x<82;x++){const v=rn();if(v<.2)continue;c+='<circle cx="'+(x*4+(y%2)*2+rn()).toFixed(1)+'" cy="'+(58+y*3.6+rn()).toFixed(1)+'" r="1.35" fill="#fff" opacity="'+(.05+v*.2).toFixed(2)+'"/>'}
 const lt=x=>'<ellipse cx="'+x+'" cy="24" rx="70" ry="46" fill="url(#g)"/><g fill="#fff">'+[0,1,2,3,4].map(i=>'<rect x="'+(x-17+i*7)+'" y="20" width="5" height="3.4" rx="1"/><rect x="'+(x-17+i*7)+'" y="25.5" width="5" height="3.4" rx="1"/>').join('')+'</g>';
 return 'url("data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice"><defs><radialGradient id="g"><stop stop-color="#fff" stop-opacity=".5"/><stop offset=".4" stop-color="#fff" stop-opacity=".13"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient><linearGradient id="p" x2="0" y2="1"><stop stop-color="#1d5a32"/><stop offset="1" stop-color="#0c2a18"/></linearGradient></defs><path d="M0 40Q160 58 320 40V0H0z" fill="#05070a" opacity=".55"/>'+c+'<path d="M0 120h320v9H0z" fill="#000" opacity=".5"/><path d="M0 129h320v51H0z" fill="url(#p)"/><g fill="#fff" opacity=".05">'+[-2,0,2,4,6].map(i=>'<path d="M'+(i*40+60)+' 129h26L'+(i*78-20)+' 180h-52z"/>').join('')+'</g><path d="M0 140h320M160 129v51" stroke="#fff" stroke-opacity=".14" fill="none"/>'+lt(52)+lt(268)+'</svg>').replace(/'/g,'%27')+'")'})();
document.documentElement.style.setProperty('--est226',EST);
const badge=(n,logo,cls='bd226')=>{const t=club(n),h=logo?'':t&&clubBadge8(t,cls)||clubBadge8({name:n},cls);if(h)return h;if(/^https:\/\//.test(logo||''))return '<img class="'+cls+'" src="'+esc(window.L170?L170(logo):logo)+'" alt="" loading="lazy" referrerpolicy="no-referrer" data-m="'+esc(n.split(/\s+/).map(x=>x[0]).slice(0,3).join(''))+'" onerror="this.replaceWith(Object.assign(document.createElement(\'span\'),{className:this.className+\' mono226\',textContent:this.dataset.m}))">';return '<span class="'+cls+' mono226">'+esc(n.split(/\s+/).map(x=>x[0]).slice(0,3).join(''))+'</span>'};
const hex=c=>{const m=/^#?([0-9a-f]{6})$/i.exec(String(c));return m?'#'+m[1]:/^#[0-9a-f]{3}$/i.test(c)?c:'#39424f'};
function col(n,l0){const t=l0?null:club(n);if(!t)return '#39424f';const k=cols077(t).map(hex),l=h=>{const v=parseInt(h.slice(1).replace(/^(.)(.)(.)$/,'$1$1$2$2$3$3'),16);return .3*(v>>16)+.59*(v>>8&255)+.11*(v&255)};return l(k[0])>200||l(k[0])<28?(l(k[1])>200||l(k[1])<28?'#59606b':k[1]):k[0]}
function port(n,c){const t=club(c),p=t?.players?.find(x=>x.name===n)||allTeams26().flatMap(x=>x.players).find(x=>x.name===n),h=p?person8(p,'ph226'):'';return h?'<figure class="pt226">'+h+'<figcaption>'+esc(n)+'</figcaption></figure>':''}
const shirt=n=>{const t=club(n);return t?'<span class="sh226">'+shirt37(t,null,true)+'</span>':badge(n)};
const TRO='<svg class="tr226" viewBox="0 0 64 76" aria-hidden="true"><defs><linearGradient id="or226" x2="1" y2="1"><stop stop-color="#fff0b0"/><stop offset=".45" stop-color="#f2b91d"/><stop offset="1" stop-color="#8a5a05"/></linearGradient></defs><g fill="url(#or226)"><path d="M16 4h32v16c0 15-7 24-16 24S16 35 16 20z"/><path d="M15 9H4c0 13 5 20 14 21l-1-4c-6-1-9-6-9-13h7zM49 9h11c0 13-5 20-14 21l1-4c6-1 9-6 9-13h-7z"/><path d="M29 43h6l2 13H27zM22 56h20v5H22z"/></g><path d="M17 61h30l3 11H14z" fill="#22252b"/><path d="M22 8v13c0 6 2 11 5 15" stroke="#fff" stroke-opacity=".6" stroke-width="2.5" fill="none"/></svg>';
const SUIT='<svg class="st226" viewBox="0 0 120 100" aria-hidden="true"><path d="M14 100c0-30 18-38 36-42h20c18 4 36 12 36 42z" fill="#1b2230"/><path d="M50 58l10 26 10-26z" fill="#eef1f5"/><path d="M57 64h6l3 24-6 10-6-10z" fill="var(--a)"/><path d="M50 58l-9 6 15 30zM70 58l9 6-15 30z" fill="#28324480"/><path d="M52 44h16v13c-3 8-13 8-16 0z" fill="#b98a6a"/><ellipse cx="60" cy="32" rx="14" ry="17" fill="#cc9f7e"/><path d="M45 31C43 14 52 10 61 10s17 5 14 21c-2-7-5-10-9-11-7 1-14 0-17 3-2 2-3 5-4 8z" fill="#2a211c"/></svg>';
const FC={V:'v',E:'e',D:'d'},form=f=>'<span class="fm226">'+[...f].map(x=>'<i class="'+FC[x]+'">'+x+'</i>').join('')+'</span>';
const gl=(g,s)=>sc(g,s).reduce((l,[m,n])=>{const e=l.find(x=>x.n===n);e?e.m.push(m):l.push({n,m:[m]});return l},[]).map(x=>'<span>'+esc(x.n)+' '+x.m.map(m=>m+"'").join(', ')+'</span>');
function art(a){const box=(cls,A,B,h)=>'<div class="a226 '+cls+'" style="--a:'+esc(A)+';--b:'+esc(B)+'"><div class="ai226">'+h+'</div></div>';
 if(a.t==='m'){const ph=a.p?port(a.p,a.pc):'',G=a.g||[],row=(n,l,s,g,win)=>'<div class="'+(win?'win':'')+'">'+badge(n,l)+'<span>'+esc(n)+(g.length?'<small>'+g.slice(0,3).join('')+(g.length>3?'<span>e mais '+(g.length-3)+'</span>':'')+'</small>':'')+'</span><b>'+s+'</b></div>';
  return box('m'+(ph?' ph':''),col(a.a,a.la),col(a.b,a.lb),ph+(ph?'':'<i class="wa">'+badge(a.a,a.la)+'</i><i class="wb">'+badge(a.b,a.lb)+'</i>')+'<div class="sb226"><em>'+esc(a.c||'')+'</em>'+row(a.a,a.la,a.x,gl(G,0),a.x>a.y)+row(a.b,a.lb,a.y,gl(G,1),a.y>a.x)+'</div>')}
 if(a.t==='p'){const ph=port(a.p,a.c);return box('p',col(a.c),col(a.c),'<i class="wm">'+badge(a.c)+'</i>'+(ph||shirt(a.c))+'<div class="nb226">'+(a.n!=null?'<b>'+esc(a.n)+'</b>':badge(a.c))+'<span>'+esc(a.l||'')+'</span></div>')}
 if(a.t==='t')return box('t',col(a.rows[0][1],a.rows[0][3]),'#1b2430','<i class="wm">'+badge(a.rows[0][1],a.rows[0][3])+'</i><div class="tb226"><em>'+esc(a.c)+(a.n?'<small>'+esc(a.n)+'</small>':'')+'</em>'+a.rows.map(r=>'<div><i>'+r[0]+'</i>'+badge(r[1],r[3])+'<span>'+esc(r[1])+'</span><b>'+r[2]+'</b></div>').join('')+'</div>');
 if(a.t==='f')return box('f',col(a.c),'#14181f','<i class="wm">'+badge(a.c)+'</i>'+badge(a.c,'','bd226 xl')+'<div class="nb226">'+form(a.f)+'<span>últimos '+a.f.length+' jogos</span></div>');
 if(a.t==='v')return box('v',col(a.a),col(a.b),'<div class="vs">'+(a.p&&port(a.p,a.a)||shirt(a.a))+badge(a.a)+'</div><b>×</b><div class="vs">'+(a.q&&port(a.q,a.b)||shirt(a.b))+badge(a.b)+'</div><em>'+esc(a.c||'')+'</em>');
 if(a.t==='x'){const ph=a.p?port(a.p,a.b):'';return box('x',col(a.a),col(a.b),'<div class="de">'+badge(a.a)+'<small>'+esc(a.a)+'</small></div>'+(ph||shirt(a.b))+'<div class="pa">'+badge(a.b)+'<small>'+esc(a.b)+'</small></div>'+(a.f?'<b class="fe">'+esc(a.f)+'</b>':''))}
 if(a.t==='c')return box('c',col(a.c,a.la),'#5b4300','<span class="cf226">'+Array.from({length:26},(_,i)=>'<i style="left:'+(i*37%100)+'%;top:'+(i*53%88)+'%;transform:rotate('+(i*47%180)+'deg);background:'+['#ffc400','#fff','var(--a)'][i%3]+'"></i>').join('')+'</span>'+TRO+badge(a.c,a.la,'bd226 xl')+(a.l?'<em>'+esc(a.l)+'</em>':''));
 if(a.t==='q'){const t=club(a.c),c=a.own?coachImg077('ph226'):'',b='<i>'+badge(a.c)+'</i>';return box('q',col(a.c),col(a.c),'<span class="wl226">'+b.repeat(28)+'</span>'+(c?'<figure class="pt226">'+c+'</figure>':SUIT)+'<span class="ms226"><i></i><i></i><i></i></span><strong>'+esc(a.n||'')+'</strong>')}
 if(a.t==='j')return box('t',col(a.rows[0][0]),'#1b2430','<div class="tb226 kj"><em>'+esc(a.c)+'</em>'+a.rows.map(r=>'<div>'+badge(r[0])+'<span>'+esc(r[0])+'</span><b>'+esc(r[1])+'</b></div>').join('')+'</div>');
 if(a.t==='l')return box('t',col(a.rows[0][2]),'#1b2430','<div class="tb226 mk"><em>'+esc(a.c)+'</em>'+a.rows.map(r=>'<div>'+badge(r[1])+'<i>→</i>'+badge(r[2])+'<span>'+esc(r[0])+'</span><b>'+esc(r[3])+'</b></div>').join('')+'</div>');
 return box('k',col(a.c||me()),'#14181f','<i class="wm">'+badge(a.c||me())+'</i>'+badge(a.c||me(),'','bd226 xl'))}

/* notícias antigas (mercado, técnicos, base, coletivas) no mesmo formato */
const strip=t=>fmt074(String(t).replace(/^Mercado: /,'')).replace(/ \(simulado\)/g,'').replace(/\.$/,'');
function conv(x,all,pool){const t=String(x.text),s=strip(t),q=x.match069,b={k:x.kind,s:x.season,r:x.round,b:[],w:3};
 if(x.kind==='coletiva'){const m=t.match(/^(.*?): (“.*”)$/)||t.match(/^(?:Coletiva.*?): (.*)$/);return {...b,k:'coletiva',mine:1,h:m?.[2]||m?.[1]||s,d:(m?.[2]?m[1]:'Coletiva')+(q?', após '+q.name+' '+q.us+' × '+q.them+' '+q.opp:'')+'.',b:x.press074?.eff?[x.press074.eff]:[],a:{t:'q',c:me(),own:1,n:fm.coach059?.name||''},qk:q?.key}}
 if(q)return {...b,k:'clube',mine:1,h:head(q.name,q.us,q.them,q.opp),d:(q.competition==='Liga'?lname(fm.division):q.competition)+'.',b:q.player067?['O destaque foi '+q.player067+'.']:[],a:{t:'m',a:q.name,b:q.opp,x:q.us,y:q.them,g:[],c:q.competition==='Liga'?lname(fm.division):q.competition,p:q.player067,pc:q.name},qk:q.key};
 const u=t.replace(/^Mercado: /,''),m=u.match(/^(.+?) deixa o (.+?) e assina com o (.+?)(?: por cerca de (.+?))?(?:; (.+?) faz o caminho inverso)?\.?$/)||(z=>z&&[0,z[1],z[2],z[3],z[4]])(u.match(/^(.+?) · (.+?) → (.+?) · (.+)$/))||(z=>z&&[0,z[1],me(),z[2],z[3]])(u.match(/^(.+?) é vendido ao (.+?) por (.+?)\.?$/));
 if(x.kind==='mercado'&&m){const [,p,A,B,f,back]=m,fee=f?fmt074(f).replace(/\.$/,''):'',mi=A===me()||B===me(),val=(parseFloat((fee.match(/[\d.,]+/)||['0'])[0].replace(/\./g,'').replace(',','.'))||0)*(/ mi/.test(fee)?1e3:/ bi/.test(fee)?1e6:1);
  return {...b,mine:mi||undefined,w:mi?7:2,val,tr:[p,A,B,fee],h:B+' contrata '+p+', '+(A?'ex-'+A:'livre no mercado'),d:fee&&/\d/.test(fee)?'O negócio saiu por '+fee+'.':'O jogador chega sem custos.',b:back?[back+' fez o caminho inverso, '+do_(B)+' para '+o(A)+'.']:[],a:{t:'x',p,a:A,b:B,f:/\d/.test(fee)?fee:''}}}
 const c=find074(t,all),pp=pool.filter(({p})=>p.name.length>4&&nameRe074(p.name).test(t)),one=pp.length===1?pp[0]:null,mi=t.includes(me()),win=/conquista|campeão/.test(t)&&!/não se/.test(t);
 const f=s.match(/^(.+?) (?:demite (.+?) e nomeia|substitui (.+?) por) um interino$/);if(f)f[2]??=f[3];if(f)return {...b,w:5,ko:[f[1],f[2]],h:f[1]+' demite '+f[2],d:'Um interino comanda o time até a chegada do novo técnico.',a:{t:'q',c:f[1],n:f[2]}};
 const nt=s.match(/^Novo treinador: (.+)$/);if(nt)return {...b,mine:1,w:5,h:nt[1]+' é o novo técnico '+do_(me()),d:'O treinador assume o comando do time.',a:{t:'q',c:me(),own:1,n:nt[1]}};
 const cp=win&&s.match(/^(.+?) (?:conquista a|é campeão d[oa]) (.+?)(?: ao vencer (.+))?$/);if(cp)return {...b,mine:mi||undefined,w:8,h:cp[1]+(/conquista/.test(s)?' conquista a ':' é campeão ')+(/conquista/.test(s)?'':(s.match(/campeão (d[oa]) /)||[])[1]+' ')+cp[2].replace(/!$/,''),d:cp[3]?'Na decisão, venceu '+cp[3].replace(/ na final$/,'').replace(/ por (\d+) a \1 \(nos pênaltis\)/,' nos pênaltis, depois de empate em $1 a $1')+'.':'',a:{t:'c',c:cp[1],l:cp[2].replace(/!$/,'')}};
 const cut=s.split(' · ');return {...b,mine:mi||undefined,w:win?8:3,h:cut[0],d:cut.slice(1).join(', '),a:one?{t:'p',p:one.p.name,c:one.t.name,l:one.p.name}:{t:'k',c:c?.name||me()}}}

/* ---------- 4. Tela ---------- */
const TABS=[['Todas'],['Meu clube',x=>x.mine],['Brasil',x=>['brasil','técnicos','base'].includes(x.k)],['Copas',x=>['copas','competição'].includes(x.k)],['Mundo',x=>x.k==='mundo'],['Mercado',x=>['mercado','contratos'].includes(x.k)],['Entrevistas',x=>x.k==='coletiva']];
let view226=[],tab226='Todas',more226=false;window.mais226=()=>{more226=true;fmDraw()};
function feed(){const all=allTeams26(),pool=all.flatMap(t=>t.players.map(p=>({p,t}))),w=N(),keys=new Set(w.list.map(x=>x.key).filter(Boolean));
 const old=(world13().news||[]).filter(x=>!/começaram nesta versão|A definir/.test(x.text)&&!(x.kind==='contratos'&&!String(x.text).includes(me()))).map(x=>conv(x,all,pool)).filter(x=>!(x.k==='clube'&&x.qk&&keys.has(x.qk)));
 const ko={};for(const x of old)if(x.ko)(ko[x.s+':'+x.r]??=[]).push(x);
 for(const l of Object.values(ko))if(l.length>2){l.sort((a,b)=>tier(a.ko[0])-tier(b.ko[0]));for(const x of l)old.splice(old.indexOf(x),1);const x=l[0];old.push({k:'técnicos',s:x.s,r:x.r,w:6,h:'Dança das cadeiras: '+l.length+' clubes trocam de técnico',d:l.slice(0,3).map(y=>y.ko[0]).join(', ')+(l.length>3?' e mais '+(l.length-3):'')+' apostam em interinos.',b:[],a:{t:'j',rows:l.slice(0,5).map(y=>y.ko),c:'Demissões da rodada'},kl:l.map(y=>y.ko)})}
 return [...w.list,...old].sort((a,b)=>b.s-a.s||b.r-a.r||b.w-a.w)}
function newsPage(){
 let L=feed();const T=TABS.filter(t=>!t[1]||L.some(t[1]));if(!T.some(t=>t[0]===tab226))tab226='Todas';
 if(tab226==='Todas'){/* mercado: os dois maiores negócios da rodada e um resumo; das entrevistas, só a última */
  const out=[],seen={};let cq=0;for(const x of L){if(x.k==='coletiva'){if(!cq++)out.push(x);continue}if(x.tr&&!x.mine){(seen[x.s+':'+x.r]??=[]).push(x);continue}out.push(x)}
  for(const l of Object.values(seen)){l.sort((a,b)=>b.val-a.val);out.push(...l.slice(0,l.length>3?1:3));if(l.length>3){const r=l.slice(1);out.push({k:'mercado',s:r[0].s,r:r[0].r,w:3,h:'Mercado: mais '+r.length+' negócios fechados na rodada',d:'O maior deles levou '+r[0].tr[0]+' '+ao(r[0].tr[2])+'.',b:[],a:{t:'l',c:'Mercado',rows:r.slice(0,5).map(x=>x.tr)},m:r.map(x=>x.tr)})}}
  L=out.sort((a,b)=>b.s-a.s||b.r-a.r||b.w-a.w)}
 else L=L.filter(TABS.find(t=>t[0]===tab226)[1]);
 view226=L;const c=(x,i,cls)=>'<button type="button" class="n226 '+cls+'" onclick="open226('+i+')">'+art(x.a)+'<span class="tx"><small><b style="color:'+outlet081({text:x.h,round:x.r,season:x.s})[1]+'">'+esc(outlet081({text:x.h,round:x.r,season:x.s})[0])+'</b>'+when(x)+'</small><strong>'+esc(x.h)+'</strong>'+(x.d?'<span>'+esc(x.d)+'</span>':'')+'</span></button>';
 /* capa: a mais forte da rodada, depois assuntos diferentes */
 const now=L.filter(x=>x.s===L[0].s&&x.r>=L[0].r-1),top=[];for(const x of now){if(top.length>=5)break;if(top.some(y=>tab226==='Todas'&&(y.k===x.k&&(x.k!=='brasil'||y.a.t===x.a.t))))continue;if(!top.length&&x.k==='coletiva'&&L.length>1)continue;top.push(x)}
 for(const x of L){if(top.length>=5)break;if(!top.includes(x))top.push(x)}
 const rest=L.filter(x=>!top.includes(x)),mid=rest.slice(0,6),low=rest.slice(6,more226?999:20),ix=x=>L.indexOf(x);let last='';
 return '<section class="news074 pg226"><div class="hd074"><h2>Notícias</h2><div class="chips072">'+T.map(t=>'<button class="'+(t[0]===tab226?'on':'')+'" onclick="tabN226(\''+t[0]+'\')">'+t[0]+'</button>').join('')+'</div></div>'
 +(L.length?'<div class="tp226">'+c(top[0],ix(top[0]),'big')+'<div>'+top.slice(1).map(x=>c(x,ix(x),'side')).join('')+'</div></div>':'<p class="hint">As primeiras notícias saem depois da primeira rodada.</p>')
 +(mid.length?'<div class="md226">'+mid.map(x=>c(x,ix(x),'mid')).join('')+'</div>':'')
 +(low.length?'<div class="lw226">'+low.map(x=>{const g='Temporada '+x.s+', rodada '+x.r,h=g!==last?'<h3>'+g+'</h3>':'';last=g;return h+'<button type="button" onclick="open226('+ix(x)+')"><span class="mn226">'+mini(x.a)+'</span><b>'+esc(x.h)+'</b><small>'+(LAB[x.k]||'')+'</small></button>'}).join('')+(rest.length>6+low.length?'<button type="button" class="mais226" onclick="mais226()">Mostrar notícias anteriores</button>':'')+'</div>':'')+'</section>'}
const LAB={brasil:'Brasil',copas:'Copas','competição':'Copas',mundo:'Mundo',mercado:'Mercado',contratos:'Mercado',clube:'Meu clube',coletiva:'Entrevista','técnicos':'Brasil',base:'Base'};
const when=x=>'<i>'+(x.s!==fm.season?'Temporada '+x.s+', ':'')+(x.r?'Rodada '+x.r:'Pré-temporada')+'</i>';
const mini=a=>a.t==='m'||a.t==='v'||a.t==='x'?badge(a.a,a.la)+badge(a.b,a.lb):a.t==='j'?badge(a.rows[0][0])+badge(a.rows[1][0]):a.t==='l'?badge(a.rows[0][1])+badge(a.rows[0][2]):a.t==='t'?badge(a.rows[0][1],a.rows[0][3]):badge(a.c||me(),a.la);
window.tabN226=k=>{tab226=k;more226=false;fmDraw()};
const GO={tab:['Ver a classificação',()=>{S27.Liga='Classificação';go070('Liga')}],div:['Ver as outras divisões',()=>{S27.Liga='Outras divisões';go070('Liga')}],aw:['Ver artilharia e prêmios',()=>go070('Prêmios')],copas:['Ver as copas',()=>go070('Copas')],mundo:['Ver a tabela completa',c=>{fm.leagueChoice063=c;leagueRegion063=leagueRegionOf063(fm.world059.leagues[c]);go070('Rivais');setTimeout(()=>document.querySelector('.league063')?.scrollIntoView({block:'start'}),60)}]};
window.open226=function(i){const x=view226[i];if(!x)return;const d=document.createElement('dialog');d.className='rd226';const [ob,oc]=outlet081({text:x.h,round:x.r,season:x.s});
 const cq=x.key&&feed().find(y=>y.k==='coletiva'&&y.qk===x.key),G=x.a.g||[],[gk,arg]=String(x.go||'').split(/:(.*)/),g=GO[gk];
 d.innerHTML='<button type="button" class="x226" aria-label="Fechar">×</button>'+art(x.a)+'<article><small><b style="color:'+oc+'">'+esc(ob)+'</b>'+when(x)+'</small><h2>'+esc(x.h)+'</h2>'+(x.d?'<p class="dk">'+esc(x.d)+'</p>':'')+(x.b||[]).map(p=>'<p>'+esc(p)+'</p>').join('')
 +(cq?'<blockquote>'+esc(cq.h)+'<cite>'+esc(fm.coach059?.name||'')+', na coletiva</cite></blockquote>':'')
 +(G.length?'<h3>Gols</h3><ul class="gl226">'+[...G].sort((a,b)=>a[0]-b[0]).map(q=>'<li><i>'+q[0]+"'"+'</i>'+badge(q[1]?x.a.b:x.a.a)+'<span>'+esc(q[2])+'</span></li>').join('')+'</ul>':'')
 +(x.g?.length?'<h3>'+(x.k==='copas'?'Outros placares':'Placares da rodada')+'</h3><ul class="rs226">'+x.g.map(q=>'<li><span>'+esc(q[0])+'</span>'+badge(q[0],q[4])+'<b>'+q[1]+' × '+q[2]+'</b>'+badge(q[3],q[5])+'<span>'+esc(q[3])+'</span></li>').join('')+'</ul>':'')
 +(x.m?'<h3>Negócios</h3><ul class="mk226">'+x.m.map(q=>'<li><b>'+esc(q[0])+'</b>'+badge(q[1])+'<i>→</i>'+badge(q[2])+'<span>'+esc(q[1]+' para '+q[2])+'</span><em>'+esc(q[3])+'</em></li>').join('')+'</ul>':'')
 +(x.kl?'<h3>Quem saiu</h3><ul class="kl226">'+x.kl.map(q=>'<li>'+badge(q[0])+'<span>'+esc(q[0])+'</span><b>'+esc(q[1])+'</b></li>').join('')+'</ul>':'')
 +(x.l?'<h3>Classificação final</h3><ol class="cl226">'+x.l.map(q=>'<li><i>'+q[0]+'</i>'+badge(q[1])+'<span>'+esc(q[1])+'</span><b>'+q[2]+'</b></li>').join('')+'</ol>':'')
 +(g?'<button type="button" class="primary go226">'+g[0]+'</button>':'')+'</article>';
 d.querySelector('.x226').onclick=()=>d.close();d.onclick=e=>{if(e.target===d)d.close()};d.onclose=()=>d.remove();if(g)d.querySelector('.go226').onclick=()=>{d.close();g[1](arg)};
 document.body.append(d);d.showModal();d.scrollTop=0};
newsView074=newsView068=newsView069=newsPage;
window.redacao226={feed,art,N};
})();
