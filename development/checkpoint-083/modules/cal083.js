/* 0.83 — Calendário real.
   Brasil (CBF 2027): Estaduais de 10/01 a 07/03, a maior parte antes do Brasileirão (Série A começa em 27/01). Só 3 datas do Estadual ficam junto das primeiras rodadas.
   Estadual mais curto (até 8 rodadas + final). Copa do Brasil passa a começar depois do Estadual.
   Mundo: datas por liga (temporada europeia de agosto a maio com pausas de fim de ano e datas FIFA; MLS, Argentina, México e Séries C/D com os próprios períodos).
   Vale para temporadas que começam a partir desta versão; temporadas em andamento continuam como estavam. */
(function(){
const CDB_OLD083=CDB17.dates.slice(),CDB_NEW083=CDB_OLD083.map(x=>x+3);
function on083(){return !!(fm&&!fm.challenge&&Number.isFinite(fm.cal083From)&&fm.season>=fm.cal083From)}
window.on083=on083;
function ensureFrom083(){if(fm&&!fm.challenge&&!Number.isFinite(fm.cal083From)){fm.cal083From=fm.round===0?fm.season:fm.season+1}}
function sync083(){const want=fm?.cups16?.cal083&&fm.cups16.season===fm.season?CDB_NEW083:CDB_OLD083;if(CDB17.dates[0]!==want[0])CDB17.dates.splice(0,CDB17.dates.length,...want)}
window.sync083=sync083;
const iso=d=>d.toISOString().slice(0,10),addD=(s,n)=>{const d=new Date(s+'T00:00:00Z');d.setUTCDate(d.getUTCDate()+n);return iso(d)};
/* ---------- datas das ligas pelo mundo ---------- */
const FIFA083=y=>[[y+'-09-21',y+'-10-06'],[y+'-11-09',y+'-11-17'],[(y+1)+'-03-22',(y+1)+'-03-30']];
const FIFA083b=y=>[[y+'-03-22',y+'-03-30'],[y+'-09-21',y+'-10-06'],[y+'-11-09',y+'-11-17']];
const PROF083={
 'eng.1':{s:'08-14',e:'05-23',wd:6,b:[['12-24','12-25']]},
 'esp.1':{s:'08-14',e:'05-23',wd:6,b:[['12-23','01-02']]},
 'ita.1':{s:'08-21',e:'05-30',wd:0,b:[['12-30','01-03']]},
 'ger.1':{s:'08-27',e:'05-22',wd:6,b:[['12-21','01-08']]},
 'fra.1':{s:'08-14',e:'05-16',wd:0,b:[['12-21','01-02']]},
 'por.1':{s:'08-07',e:'05-16',wd:0,b:[['12-24','12-27']]},
 'ned.1':{s:'08-07',e:'05-16',wd:0,b:[['12-21','01-10']]},
 'bel.1':{s:'07-24',e:'04-30',wd:0,b:[['12-27','01-10']]},
 'tur.1':{s:'08-07',e:'05-23',wd:0,b:[['12-28','01-16']]},
 'sau.1':{s:'08-27',e:'05-23',wd:5,b:[['12-20','01-05']]},
 'mex.1':{s:'07-10',e:'05-02',wd:0,b:[['11-23','01-07']]},
 'usa.1':{s:'02-20',e:'10-17',wd:6,b:[],cy:1},
 'arg.1':{s:'01-24',e:'11-28',wd:0,b:[['05-24','07-16']],cy:1},
 'bra.3':{s:'04-04',e:'09-26',wd:0,b:[['06-21','07-25']],cy:1},
 'bra.4':{s:'04-04',e:'09-12',wd:0,b:[['06-21','07-25']],cy:1}
};
const cache083={};
function leagueDates083(code,y,n){const P=PROF083[code]||(splitSeason057(code)?{s:'08-14',e:'05-23',wd:6,b:[['12-23','01-02']]}:{s:'02-20',e:'11-28',wd:0,b:[],cy:1});
 const key=code+y+'#'+n;if(cache083[key])return cache083[key];
 const y2=P.cy?y:y+1,start=y+'-'+P.s,end=y2+'-'+P.e;
 const br=[...(P.cy?FIFA083b(y):FIFA083(y)),...P.b.map(([a,b])=>{const ya=a>=P.s||P.cy?y:y2,yb=b<a?ya+1:ya;return [ya+'-'+a,yb+'-'+b]})];
 const off=s=>br.some(([a,b])=>s>=a&&s<=b);
 let wk=[],mid=[];for(let d=new Date(start+'T00:00:00Z');iso(d)<=end;d.setUTCDate(d.getUTCDate()+1)){const s=iso(d);if(off(s))continue;if(d.getUTCDay()===P.wd)wk.push(s);else if(d.getUTCDay()===3)mid.push(s)}
 let pool=wk;if(pool.length<n){const need=n-pool.length,step=mid.length/need;pool=[...wk,...Array.from({length:need},(_,i)=>mid[Math.floor(i*step)])].sort()}
 const out=n<=1?[pool[0]]:Array.from({length:n},(_,i)=>pool[Math.round(i*(pool.length-1)/(n-1))]);
 return cache083[key]=out}
window.leagueDates083=leagueDates083;
const date083=dateOf32;
dateOf32=function(r,mid){const code=league057();
 if(on083()&&!/^bra\.[12]$/.test(code)){let n=38;try{n=schedule().length}catch(e){}const dates=leagueDates083(code,year32(),n);
  if(dates&&dates[r]){const base=new Date(dates[r]+'T00:00:00Z');if(mid){const next=dates[r+1]?Date.parse(dates[r+1]+'T00:00:00Z'):Infinity;base.setUTCDate(base.getUTCDate()+Math.min(3,Math.max(1,(next-base.getTime())/86400000-1)))}return base}}
 return date083(r,mid)};
/* ---------- Estadual antes do Brasileirão ---------- */
window.layout083=function(c){ensureFrom083();if(!on083()||fm.round!==0)return false;
 const y=year32(),s=c.state;s.days=rr17(s.teams).slice(0,8);
 const total=s.days.length+1,lim=y+'-03-07';let O=0;for(let k=0;k<3;k++){if(key32(dateOf32(k))<lim)O++;else break}
 O=Math.min(O,total-1);const P=total-O;
 c.stateDates=[...Array.from({length:P},(_,i)=>i-P),...Array.from({length:O},(_,i)=>i)];c.done=-P;c.start083=-P;c.cal083=true;
 const preEnd=O?addD(key32(dateOf32(0)),-3):lim,a=Date.parse(y+'-01-10T00:00:00Z'),b=Date.parse(preEnd+'T00:00:00Z');
 const cand=[];for(let t=a;t<=b;t+=86400000){const dd=new Date(t);if([0,3,6].includes(dd.getUTCDay()))cand.push(iso(dd))}
 c.sd083=c.stateDates.map((slot,i)=>{if(slot<0)return cand.length>=P?cand[P<=1?0:Math.round(i*(cand.length-1)/(P-1))]:iso(new Date(P<=1?a:a+Math.round(i*(b-a)/(P-1)/86400000)*86400000));
  if(i===total-1&&(O>=3||key32(dateOf32(O))>lim))return lim;return key32(dateOf32(slot,true))});
 sync083();return true};
const sd083=stateDay17;stateDay17=function(c,lines,silent){const d=c.state.day;const r=sd083.apply(this,arguments);if(c.cal083){(c.log083??={})[d]=d<c.state.days.length?(c.state.last||[]).slice():c.state.final}return r};
const run083=run17;run17=function(){sync083();return run083.apply(this,arguments)};
const ug083=userGame19;userGame19=function(){sync083();return ug083.apply(this,arguments)};
const c17083=cups17;cups17=function(){ensureFrom083();const r=c17083.apply(this,arguments);sync083();return r};
const n17083=next17;next17=function(){sync083();let out=n17083.apply(this,arguments);const c=fm?.cups16;if(!c?.cal083||!Array.isArray(out))return out;
 const s=c.state,me=userName17();out=out.filter(l=>!String(l).includes(s.name));
 if(!s.champion&&s.teams.includes(me)){const i=s.day,dt=c.sd083?.[i],g=i<s.days.length?s.days[i].find(p=>p.includes(me)):null;
  out.unshift(s.name+' · '+(i<s.days.length?(i+1)+'ª rodada':'final')+(dt?' · '+fmtDate057(dt):'')+': '+(i<s.days.length?(g?g[0]+' × '+g[1]:'folga'):'se ficar entre os 2 primeiros'))}
 return out};
const uf083=setUF17;setUF17=function(v){const c=fm?.cups16;if(c?.cal083&&c.done===c.start083&&!fm.round&&STATE17[v]){fm.uf16=v;fm.cups16=null;cups17();fmSave();fmDraw();return}return uf083.apply(this,arguments)};
/* ---------- tela do Calendário ---------- */
const DOW083=['dom','seg','ter','qua','qui','sex','sáb'];
function compName083(k){if(k==='state'&&fm.cups16?.state?.name)return fm.cups16.state.name;return k==='league'?(leagueName083()):COMP32[k]?.[0]||k}
function leagueName083(){const code=league057();return fm.world23?.name||({'bra.1':'Brasileirão Série A','bra.2':'Brasileirão Série B','bra.3':'Brasileirão Série C','bra.4':'Brasileirão Série D','eng.1':'Premier League'}[code])||leagues[fm.division]||'Liga'}
function events083(){sync083();const base=events32(),me=fm.teams[fm.club].name,c=fm.cups16?.season===fm.season?fm.cups16:null,ev={};
 for(const [k,list] of Object.entries(base))for(const e of list){if(e.kind==='mid'&&c?.cal083){const comps=e.comps.filter(x=>x!=='state');if(!comps.length&&!e.played)continue;(ev[k]??=[]).push({...e,comps})}else(ev[k]??=[]).push(e)}
 if(c?.cal083){const s=c.state;c.sd083.forEach((d,i)=>{const fin=i===s.days.length,pair=fin?(s.final?[s.final[0],s.final[3]]:null):s.days[i]?.find(p=>p.includes(me)),log=c.log083?.[i],res=fin?s.final:log?.find(x=>x[0]===me||x[3]===me);
  (ev[d]??=[]).push({kind:'state',i,fin,pair,res,played:fin?!!s.final:s.day>i,mine:!!(pair&&pair.includes(me))})})}
 return ev}
function teamByName083(n){return fm.teams.find(t=>t.name===n)||{name:n}}
function pill083(e,me){if(e.kind==='league'){const sc=e.score,cls=sc?(sc[0]>sc[1]?'w':sc[0]===sc[1]?'d':'l'):'';return '<span class="p083 '+cls+'" style="--c:'+COMP32.league[1]+'">'+clubBadge8(e.opp,'realcrest')+'<b>'+(sc?sc[0]+'–'+sc[1]:(e.home?'C':'F'))+'</b></span>'}
 if(e.kind==='state'){if(!e.mine)return e.fin?'<span class="p083" style="--c:'+COMP32.state[1]+'"><b>Final</b></span>':'';const opp=e.pair[0]===me?e.pair[1]:e.pair[0],r=e.res,sc=r?(r[0]===me?[r[1],r[2]]:[r[2],r[1]]):null,cls=sc?(sc[0]>sc[1]?'w':sc[0]===sc[1]?'d':'l'):'';return '<span class="p083 '+cls+'" style="--c:'+COMP32.state[1]+'">'+clubBadge8(teamByName083(opp),'realcrest')+'<b>'+(sc?sc[0]+'–'+sc[1]:(e.pair[0]===me?'C':'F'))+'</b></span>'}
 return e.comps.map(k=>'<span class="p083 t" style="--c:'+COMP32[k][1]+'"><b>'+esc(COMP32[k][0].split(' ').map(w=>w[0]).join(''))+'</b></span>').join('')}
let CAL083={ym:null,d:null};
window.calMonth083=function(ym){CAL083.ym=ym;CAL083.d=null;fmDraw()};window.calDay083=function(k){CAL083.d=CAL083.d===k?null:k;fmDraw()};
function timeline083(ev,months){const comps={};for(const [k,list] of Object.entries(ev))for(const e of list){const id=e.kind==='mid'?null:e.kind;const ids=id?[id]:e.comps;for(const c of ids){const o=comps[c]??={a:k,b:k};if(k<o.a)o.a=k;if(k>o.b)o.b=k}}
 const first=months[0]+'-01',lastM=months[months.length-1],[ly,lm]=lastM.split('-').map(Number),last=iso(new Date(Date.UTC(ly,lm,0))),span=Date.parse(last)-Date.parse(first),pos=s=>Math.max(0,Math.min(100,(Date.parse(s)-Date.parse(first))/span*100));
 const order=['state','league','cdb','lib','sula'].filter(c=>comps[c]);
 const wins=(()=>{try{const ys=[...new Set(months.map(m=>+m.slice(0,4)))];return ys.flatMap(y=>windows057(y)).filter(w=>w.b>=first&&w.a<=last)}catch(e){return []}})();
 return '<div class="tl083"><div class="tlm083">'+months.map(m=>'<span>'+MES32[+m.slice(5)-1].slice(0,3)+'</span>').join('')+'</div>'+
  order.map(c=>{const o=comps[c];return '<div class="tlr083"><em>'+esc(compName083(c))+'</em><div><i style="left:'+pos(o.a)+'%;width:'+Math.max(1.5,pos(o.b)-pos(o.a))+'%;background:'+COMP32[c][1]+'"></i></div><small>'+fmtDate057(o.a).slice(0,5)+' – '+fmtDate057(o.b).slice(0,5)+'</small></div>'}).join('')+
  (wins.length?'<div class="tlr083"><em>Janelas</em><div>'+wins.map(w=>'<i class="win083" style="left:'+pos(w.a)+'%;width:'+Math.max(1.5,pos(w.b)-pos(w.a))+'%"></i>').join('')+'</div><small>mercado</small></div>':'')+'</div>'}
function upcoming083(ev,me,nextKey){const out=[];for(const k of Object.keys(ev).sort()){if(k<nextKey)continue;for(const e of ev[k]){if(e.kind==='league'&&!e.score)out.push([k,'league',e.opp,e.home,'Rodada '+(e.r+1)]);else if(e.kind==='state'&&e.mine&&!e.played){const opp=e.pair[0]===me?e.pair[1]:e.pair[0];out.push([k,'state',teamByName083(opp),e.pair[0]===me,e.fin?'Final':(e.i+1)+'ª rodada'])}}if(out.length>=5)break}
 return '<div class="up083">'+out.slice(0,5).map(([k,c,opp,home,lab])=>{const d=new Date(k+'T12:00:00Z');return '<div class="u083" style="--c:'+COMP32[c][1]+'"><div class="ud083"><b>'+d.getUTCDate()+'</b><small>'+MES32[d.getUTCMonth()].slice(0,3)+' · '+DOW083[d.getUTCDay()]+'</small></div>'+clubBadge8(opp,'realcrest')+'<div class="ut083"><b>'+esc(opp.name)+'</b><small>'+esc(compName083(c))+' · '+lab+' · '+(home?'em casa':'fora')+'</small></div></div>'}).join('')+'</div>'}
function details083(k,ev,me){const d=new Date(k+'T12:00:00Z');return '<section class="dt083"><div class="dth083"><h3>'+DOW083[d.getUTCDay()]+', '+d.getUTCDate()+' de '+MES32[d.getUTCMonth()]+'</h3><button onclick="calDay083(\''+k+'\')">Fechar</button></div>'+ev[k].map(e=>{
  if(e.kind==='league'){const res=rec32().res[e.r],pairs=schedule()[e.r];return '<h4><i style="background:'+COMP32.league[1]+'"></i>'+esc(leagueName083())+' · rodada '+(e.r+1)+'</h4>'+pairs.map(([a,b])=>{const x=res?.find(q=>q[0]===a&&q[3]===b),A=fm.teams[a],B=fm.teams[b];return '<div class="g083 '+(a===fm.club||b===fm.club?'me':'')+'"><span>'+esc(A.name)+'</span>'+clubBadge8(A,'realcrest')+'<b>'+(x?x[1]+' × '+x[2]:'×')+'</b>'+clubBadge8(B,'realcrest')+'<span>'+esc(B.name)+'</span></div>'}).join('')}
  if(e.kind==='state'){const c=fm.cups16,s=c.state,games=e.fin?(s.final?[s.final]:[]):(c.log083?.[e.i]||s.days[e.i]?.map(([a,b])=>[a,null,null,b])||[]);return '<h4><i style="background:'+COMP32.state[1]+'"></i>'+esc(s.name)+' · '+(e.fin?'final':(e.i+1)+'ª rodada')+'</h4>'+(games.length?games.map(g=>'<div class="g083 '+(g[0]===me||g[3]===me?'me':'')+'"><span>'+esc(g[0])+'</span>'+clubBadge8(teamByName083(g[0]),'realcrest')+'<b>'+(g[1]==null?'×':g[1]+' × '+g[2]+(g[4]?' <small>(pên. '+g[4].join('–')+')</small>':''))+'</b>'+clubBadge8(teamByName083(g[3]),'realcrest')+'<span>'+esc(g[3])+'</span></div>').join(''):'<p class="hint">Final entre os dois primeiros da fase de grupos.</p>')}
  const g=rec32().mw[e.r];return '<h4>'+e.comps.map(c=>'<i style="background:'+COMP32[c][1]+'"></i>'+esc(COMP32[c][0])).join(' · ')+'</h4>'+(g?g.filter(x=>!/Estadual|Campeonato /.test(x.l)||!fm.cups16?.cal083).map(x=>'<div class="g083 '+(x.m?'me':'')+'"><span>'+esc(x.a)+'</span><b>'+x.x+' × '+x.y+'</b><span>'+esc(x.b)+'</span><small>'+esc(x.l)+'</small></div>').join(''):'<p class="hint">Jogos ainda não disputados. Os confrontos saem no sorteio de cada fase.</p>')}).join('')+'</section>'}
function mkt083(){try{const w=windowStatus057();return '<p class="mk083 '+(w.open?'on':'')+'"><b>Mercado '+(w.open?'aberto':'fechado')+'</b> · '+(w.open?'até '+fmtDate057(w.active.b):w.next?'abre em '+fmtDate057(w.next.a):'sem janela prevista')+'</p>'}catch(e){return ''}}
const cal083old=calendar32;
calendar32=function(){try{
 const ev=events083(),me=fm.teams[fm.club].name,keys=Object.keys(ev).sort();if(!keys.length)return cal083old();
 const months=[...new Set(keys.map(k=>k.slice(0,7)))];const allMonths=[];{let [y,m]=months[0].split('-').map(Number);const [ly,lm]=months[months.length-1].split('-').map(Number);while(y<ly||(y===ly&&m<=lm)){allMonths.push(y+'-'+String(m).padStart(2,'0'));m++;if(m>12){m=1;y++}}}
 const nextKey=keys.find(k=>ev[k].some(e=>(e.kind==='league'&&!e.score)||(e.kind==='state'&&!e.played)))||keys[keys.length-1];
 if(!CAL083.ym||!allMonths.includes(CAL083.ym))CAL083.ym=nextKey.slice(0,7);
 const ym=CAL083.ym,mi=allMonths.indexOf(ym),[y,m]=ym.split('-').map(Number),pad=new Date(Date.UTC(y,m-1,1)).getUTCDay(),nd=new Date(Date.UTC(y,m,0)).getUTCDate();
 const cell=d=>{const k=ym+'-'+String(d).padStart(2,'0'),es=ev[k]||[],win=windowStatus057(k).open;const inner=es.map(e=>pill083(e,me)).join('');
  return '<button class="c083'+(inner?' has':'')+(k===nextKey?' next':'')+(win?' win':'')+(CAL083.d===k?' sel':'')+'" '+(es.length?'onclick="calDay083(\''+k+'\')"':'disabled')+'><em>'+d+'</em>'+inner+'</button>'};
 const grid='<div class="g7083">'+['D','S','T','Q','Q','S','S'].map(x=>'<small>'+x+'</small>').join('')+Array.from({length:pad},()=>'<span></span>').join('')+Array.from({length:nd},(_,i)=>cell(i+1)).join('')+'</div>';
 const code=league057(),br=/^bra\./.test(code)&&on083();
 const legend=['league','state','cdb','lib','sula'].filter(k=>keys.some(x=>ev[x].some(e=>e.kind===k||(e.comps||[]).includes(k)))).map(k=>'<em><i style="background:'+COMP32[k][1]+'"></i>'+esc(compName083(k))+'</em>').join('');
 return '<section class="cal083"><div class="ch083"><div><h2>Temporada '+(splitSeason057(code)?y+'/'+String(y+1).slice(2):year32())+'</h2><small>'+(br?'Datas-base do calendário CBF 2027: Estaduais 10/01–07/03, Série A 27/01–01/12, Copa do Brasil até 05/12. Confrontos simulados.':on083()?'Datas aproximadas pelo calendário real da liga e pelas datas FIFA. Confrontos simulados.':'Calendário simulado desta temporada; o calendário real entra na próxima temporada.')+'</small>'+mkt083()+'</div><div class="lg083">'+legend+'</div></div>'+
  '<h3 class="sh083">Próximos jogos</h3>'+upcoming083(ev,me,nextKey)+'<h3 class="sh083">Visão da temporada</h3>'+timeline083(ev,allMonths)+
  '<div class="mn083"><button '+(mi<=0?'disabled':'')+' onclick="calMonth083(\''+allMonths[mi-1]+'\')">‹</button><h3>'+MES32[m-1][0].toUpperCase()+MES32[m-1].slice(1)+' '+y+'</h3><button '+(mi>=allMonths.length-1?'disabled':'')+' onclick="calMonth083(\''+allMonths[mi+1]+'\')">›</button></div>'+
  '<div class="mm083">'+allMonths.map(x=>'<button class="'+(x===ym?'on':'')+'" onclick="calMonth083(\''+x+'\')">'+MES32[+x.slice(5)-1].slice(0,3)+'</button>').join('')+'</div>'+grid+
  '<div class="nt083"><span><i class="win"></i>janela de transferências aberta</span><span><i class="nx"></i>próximo compromisso</span><span>C = em casa · F = fora</span></div>'+(CAL083.d&&ev[CAL083.d]?details083(CAL083.d,ev,me):'')+'</section>'
}catch(e){console.warn('cal083',e);return cal083old()}};
const draw083=fmDraw;fmDraw=function(){if(fm&&page==='fm'){ensureFrom083();sync083()}return draw083.apply(this,arguments)};
})();
