/* 0.85 — Prêmios com os nomes reais do futebol atual.
   Os vencedores saem das estatísticas simuladas desta carreira (gols, assistências e notas). As premiações reais servem de modelo e não são reproduções oficiais.
   Bola de Ouro (France Football) e troféus Kopa, Yashin, Gerd Müller e Johan Cruyff + Clube do Ano;
   The Best FIFA (jogador, goleiro, técnico, Prêmio Puskás, FIFPRO World 11); Chuteira de Ouro europeia; Golden Boy;
   prêmios nacionais por país (Bola de Prata/Bola de Ouro ESPN e Prêmio Brasileirão CBF; Premier League; Pichichi/Zamora; Capocannoniere; Torjägerkanone; Trophées UNFP);
   Rei da América (América do Sul). */
(function(){
let AW085={season:null,sec:'Mundo'};
const score=p=>(+p.j||0)>0?(+p.s||0)/p.j:0;
const age085=p=>{const w=typeof winner069==='function'?winner069(p):null;return w?.age13??w?.age??null};
const elig=list=>{list=list.filter(x=>(+x.j||0)>0&&Number.isFinite(+x.s));const mx=Math.max(1,...list.map(x=>+x.j));return list.filter(x=>x.j>=Math.max(1,Math.floor(mx*.35)))};
const mvpScore=p=>score(p)+p.g*.035+p.a*.02+Math.min(p.j,40)*.01;
function pick(list,fn,filter){const l=elig(list).filter(filter||(()=>true));return l.sort((a,b)=>fn(b)-fn(a))[0]||null}
function coachOf085(club){const t=(fm.teams||[]).find(x=>x.name===club);if(t&&fm.teams[fm.club]===t)return fm.coach059?.name||t.coach||'—';return t?.coach&&!/Não definido|A definir/i.test(t.coach)?t.coach:'Técnico do '+club}
function champion085(){try{const t=fmTable?.()[0];return t?.name||null}catch(e){return null}}
function puskas085(list,seed){const g=list.filter(p=>p.g>0);if(!g.length)return null;const r=seed17('puskas'+seed);return g.sort((a,b)=>b.g-a.g).slice(0,25)[Math.floor(r()*Math.min(25,g.length))]}
function region085(){const c=league057();if(/^bra\./.test(c))return 'bra';if(/^(arg|uru|chi|col|ecu|par|per|bol|ven)\./.test(c))return 'sam';if(/^(eng|esp|ita|ger|fra|por|ned|bel|tur|sco|gre|aut|sui|den|nor|swe|rus)\./.test(c))return 'eur';return 'other'}
function national085(code){const m={
 'bra':{org:'ESPN · Bola de Prata / CBF · Prêmio Brasileirão',items:[['Bola de Ouro','ESPN','mvp'],['Craque do Brasileirão','CBF','mvp2'],['Artilheiro do Brasileirão','Bola de Prata','gold'],['Revelação','Bola de Prata e CBF','young'],['Melhor técnico','Bola de Prata','coach'],['Gol mais bonito','Bola de Prata','puskas'],['Seleção Bola de Prata','ESPN','xi']]},
 'eng':{org:'Premier League',items:[['Player of the Season','Premier League','mvp'],['Golden Boot','Premier League','gold'],['Golden Glove','Premier League','gk'],['Young Player of the Season','Premier League','young'],['Manager of the Season','Premier League','coach'],['Playmaker Award','Premier League','assist']]},
 'esp':{org:'LaLiga / Marca',items:[['MVP de LaLiga','LaLiga','mvp'],['Trofeo Pichichi','Marca','gold'],['Trofeo Zamora','Marca','gk'],['Mejor jugador sub-23','LaLiga','young'],['Entrenador de la temporada','LaLiga','coach']]},
 'ita':{org:'Lega Serie A',items:[['MVP della Serie A','Lega Serie A','mvp'],['Capocannoniere','Serie A','gold'],['Miglior portiere','Lega Serie A','gk'],['Miglior giovane','Lega Serie A','young'],['Panchina d\'Oro','Allenatori italianos','coach']]},
 'ger':{org:'DFL / kicker',items:[['Spieler der Saison','Bundesliga','mvp'],['Torjägerkanone','kicker','gold'],['Bester Torhüter','Bundesliga','gk'],['Rookie der Saison','Bundesliga','young'],['Trainer der Saison','Bundesliga','coach']]},
 'fra':{org:'Trophées UNFP',items:[['Meilleur joueur de Ligue 1','UNFP','mvp'],['Meilleur buteur','Ligue 1','gold'],['Meilleur gardien','UNFP','gk'],['Meilleur espoir','UNFP','young'],['Meilleur entraîneur','UNFP','coach']]}};
 const k=/^bra\./.test(code)?'bra':code.split('.')[0];return m[k]||{org:'Prêmios da liga',items:[['Melhor jogador da liga','Liga','mvp'],['Artilheiro','Liga','gold'],['Melhor goleiro','Liga','gk'],['Revelação','Liga','young'],['Melhor técnico','Liga','coach']]}}
function rawOf085(a){if(a.raw085)return a.raw085;const cur=ledgerStats068();if(cur.season===a.season)return cur.comps;const out={};for(const [k,v] of Object.entries(a.comps||{})){const m={};for(const p of [...(v.goals||[]),...(v.ratings||[]),...(v.assists||[]),...(v.xi||[])])if(p)m[p.n+'|'+p.t]=p;out[k]=m}return out}
function compute085(a){const RAW=rawOf085(a),LIVE=a.season===fm.season&&fm.round<38;const all=Object.values((()=>{const g={};for(const L of Object.values(RAW))for(const [id,p] of Object.entries(L)){const t=g[id]??={...p,j:0,g:0,a:0,s:0};t.j+=+p.j||0;t.g+=+p.g||0;t.a+=+p.a||0;t.s+=+p.s||0}return g})());
 const ks=Object.keys(RAW),lgKey=ks.includes(leagueId068())?leagueId068():ks.find(k=>k.startsWith('Liga · '))||ks[0],league=Object.values(RAW[lgKey]||{});
 const u21=p=>{const x=age085(p);return x!=null&&x<=21},gk=p=>p.r==='GOL',sa=ks.filter(k=>/Libertadores|Sul-Americana/.test(k)).flatMap(k=>Object.values(RAW[k]));
 const champ=champion085(),bestClub=a.bestClub?.name||champ;
 const top=(l,f)=>[...l].sort((x,y)=>f(y)-f(x));
 const xi=['GOL','DEF','MEI','ATA'].flatMap((r,i)=>top(elig(all).filter(x=>x.r===r),score).slice(0,[1,4,3,3][i]));
 const lxi=['GOL','DEF','MEI','ATA'].flatMap((r,i)=>top(elig(league).filter(x=>x.r===r),score).slice(0,[1,4,3,3][i]));
 const val={mvp:p=>(p.s/p.j).toFixed(2)+' de nota · '+p.g+' G · '+p.a+' A',gold:p=>p.g+' gols',gk:p=>(p.s/p.j).toFixed(2)+' de nota · '+p.j+' jogos',assist:p=>p.a+' assistências',young:p=>(age085(p)??'')+(age085(p)?' anos · ':'')+(p.s/p.j).toFixed(2)+' de nota'};
 const card=(name,org,p,v,extra)=>({name,org,p,v:p?v(p):'',extra});
 const mundo=[
  {h:'Bola de Ouro · France Football',items:[card('Bola de Ouro','France Football',pick(all,mvpScore),val.mvp),card('Troféu Kopa','melhor jogador sub-21',pick(all,mvpScore,u21),val.young),card('Troféu Yashin','melhor goleiro',pick(all,score,gk),val.gk),card('Troféu Gerd Müller','maior artilheiro',top(all.filter(x=>x.g>0),x=>x.g*100+x.a)[0],val.gold),{name:'Troféu Johan Cruyff',org:'melhor técnico',club:champ,txt:champ?coachOf085(champ):null,v:champ?(LIVE?'líder com o ':'campeão com o ')+champ:''},{name:'Clube do Ano',org:'France Football',club:bestClub,txt:bestClub,v:'melhor elenco por nota média'}]},
  {h:'The Best FIFA Football Awards',items:[card('The Best · Melhor Jogador','FIFA',pick(all,p=>score(p)*.8+p.g*.05+p.a*.03),val.mvp),card('The Best · Melhor Goleiro','FIFA',pick(all,p=>score(p)+p.j*.004,gk),val.gk),{name:'The Best · Melhor Técnico',org:'FIFA',club:champ,txt:champ?coachOf085(champ):null,v:champ?(LIVE?'líder da liga':'título da liga'):''},card('Prêmio Puskás','gol mais bonito (simulado)',puskas085(all,a.season),p=>'autor de '+p.g+' gols na temporada')]},
  {h:'Outros prêmios internacionais',items:[...(region085()==='eur'?[card('Chuteira de Ouro europeia','ESM · artilheiro das ligas europeias',top(league.filter(x=>x.g>0),x=>x.g)[0],val.gold)]:[]),card('Golden Boy','Tuttosport · sub-21',pick(all,p=>score(p)+p.g*.06+p.a*.04,u21),val.young),...(region085()==='bra'||region085()==='sam'?[card('Rei da América','El País (Uruguai)',pick(sa.length?sa:league,mvpScore),val.mvp)]:[])]}];
 const N=national085(league057()),nat=N.items.map(([name,org,k])=>{if(k==='xi')return {name,org,xi:lxi};if(k==='coach')return {name,org,club:champ,txt:champ?coachOf085(champ):null,v:champ?(LIVE?'líder da liga':'campeão'):''};
  const p=k==='mvp'?pick(league,mvpScore):k==='mvp2'?pick(league,p=>score(p)+p.g*.025+p.a*.03):k==='gold'?top(league.filter(x=>x.g>0),x=>x.g*100+x.a)[0]:k==='gk'?pick(league,score,gk):k==='young'?pick(league,mvpScore,u21):k==='assist'?top(league.filter(x=>x.a>0),x=>x.a)[0]:k==='puskas'?puskas085(league,a.season+'n'):null;
  return card(name,org,p,k==='puskas'?(p=>'autor de '+p.g+' gols'):val[k==='mvp2'?'mvp':k]||val.mvp)});
 return {mundo,nat:{h:N.org,items:nat},xi,lgKey}}
function photo085(p){try{const w=winner069(p);if(w)return marker8(w,'aw085p')}catch(e){}return '<span class="aw085i">'+esc((p?.n||'?').split(' ').map(x=>x[0]).slice(0,2).join(''))+'</span>'}
function club085(name){const t=(typeof allTeams26==='function'?allTeams26():fm.teams).find(x=>x.name===name)||{name};return clubBadge8(t,'realcrest')}
function cardHtml085(c){if(c.xi)return '<article class="ac085 wide"><small>'+esc(c.org)+'</small><h4>'+esc(c.name)+'</h4>'+xiHtml085(c.xi)+'</article>';
 const has=c.p||c.txt;return '<article class="ac085'+(has?'':' empty')+'"><div class="ach085"><small>'+esc(c.org)+'</small><h4>'+esc(c.name)+'</h4></div>'+(c.p?'<div class="acw085">'+photo085(c.p)+'<div><b>'+esc(c.p.n)+'</b><span>'+club085(c.p.t)+esc(c.p.t)+'</span><em>'+esc(c.v)+'</em></div></div>':c.txt?'<div class="acw085">'+club085(c.club)+'<div><b>'+esc(c.txt)+'</b><em>'+esc(c.v||'')+'</em></div></div>':'<p>Definido ao longo da temporada.</p>')+'</article>'}
function xiHtml085(xi){if(!xi.length)return '<p class="hint">Sem jogos suficientes ainda.</p>';const rows=['ATA','MEI','DEF','GOL'];return '<div class="xi085">'+rows.map(r=>'<div>'+xi.filter(p=>p.r===r).map(p=>'<span>'+photo085(p)+'<b>'+esc(p.n)+'</b><small>'+esc(p.t)+'</small></span>').join('')+'</div>').join('')+'</div>'}
const arch085=archiveAwards068;archiveAwards068=function(){const had=(fm?.awards068||[]).length;const r=arch085.apply(this,arguments);try{const a=fm.awards068?.[0];if(a&&!a.c085&&a.season===ledgerStats068().season)a.c085=compute085(a)}catch(e){}return r};
window.aw085=function(k,v){AW085[k]=v;fmDraw()};
awardsPanel068=function(a0){try{const hist=fm.awards068||[],cur=currentAwards068(),list=[cur,...hist.filter(x=>x.season!==cur.season)];const a=list.find(x=>x.season===AW085.season)||list[0];const C=a.c085||compute085(a),live=a===cur&&fm.round<38;
 const secs=['Mundo',C.nat.h,'Seleção do ano','Por competição'];if(!secs.includes(AW085.sec))AW085.sec='Mundo';
 let body='';if(AW085.sec==='Mundo')body=C.mundo.map(g=>'<h3 class="sh085">'+esc(g.h)+'</h3><div class="ag085">'+g.items.map(cardHtml085).join('')+'</div>').join('');
 else if(AW085.sec===C.nat.h)body='<div class="ag085">'+C.nat.items.map(cardHtml085).join('')+'</div>';
 else if(AW085.sec==='Seleção do ano')body='<h3 class="sh085">FIFPRO Men\'s World 11 · simulado</h3>'+xiHtml085(C.xi);
 else body='<div class="pc085">'+Object.entries(a.comps||{}).map(([k,v])=>'<article><h4>'+esc(k.replace(/^Liga · /,''))+'</h4><div><small>Artilheiro</small><b>'+(v.gold?esc(v.gold.n)+'</b><em>'+v.gold.g+' gols':'—</b><em>')+'</em></div><div><small>Melhor jogador</small><b>'+(v.mvp?esc(v.mvp.n)+'</b><em>'+(v.mvp.s/v.mvp.j).toFixed(2):'—</b><em>')+'</em></div><div><small>Assistências</small><b>'+(v.assist?esc(v.assist.n)+'</b><em>'+v.assist.a:'—</b><em>')+'</em></div></article>').join('')+'</div>';
 return '<section class="aw085"><div class="awh085"><div><h2>Prêmios '+(live?'· parcial da temporada ':'· temporada ')+a.season+'</h2><small>'+(live?'Quem venceria se a temporada acabasse hoje. ':'')+'Vencedores calculados pelas estatísticas desta carreira; os nomes seguem as premiações reais.</small></div>'+(list.length>1?'<div class="ss085">'+list.map(x=>'<button class="'+(x===a?'on':'')+'" onclick="aw085(\'season\','+x.season+')">T'+x.season+'</button>').join('')+'</div>':'')+'</div>'+
  '<div class="tb085">'+secs.map(s=>'<button class="'+(s===AW085.sec?'on':'')+'" onclick="aw085(\'sec\',\''+s.replace(/'/g,"\\'")+'\')">'+esc(s)+'</button>').join('')+'</div>'+body+'</section>'}catch(e){console.warn('aw085',e);return '<section class="aw085"><p>Prêmios indisponíveis.</p></section>'}};
})();
