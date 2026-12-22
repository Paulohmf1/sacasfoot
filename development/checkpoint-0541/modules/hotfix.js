// 0.54.1 — focused feedback hotfix. Persistent schema and existing keys unchanged.
function amount541(value){const v=Number(value);return Number.isFinite(v)&&v>=0&&v<=1e12?Math.round(v/100)/1000:null}
function setAmount541(kind,input){if(!neg)return;const val=amount541(input.value);input.setCustomValidity(val===null?'Informe um valor válido, sem separador de milhar.':'');if(val!==null)neg[kind]=val}
function validAmount541(kind){const field=typeof document!=='undefined'&&document.getElementById('price541');if(field){field.reportValidity();if(field.value.trim()===''||!field.checkValidity())return false;setAmount541(kind,field)}return Number.isFinite(neg?.[kind])&&neg[kind]>=0}
function offerResult541(n,c,o){
 const floor=n.floor541??(n.floor541=c.min),ask=n.ask541??(n.ask541=Math.max(c.ask,floor));
 const target=n.cnt45??ask;
 if(o>=floor&&o>=target)return {accepted:true};
 if(o<floor*.75)return {accepted:false,offensive:true,counter:target};
 // Well-reasoned concession: budget/market anchored, progressively closer to the same minimum.
 const counter=Math.max(floor,Math.min(target,Math.round((target-(target-floor)*.3)*1000)/1000));
 return {accepted:false,counter};
}
offer45=function(){
 const n=neg,x=n&&findPlayer(n.id);if(!x||fm.half||n.st45!=='club'||!validAmount541('o45'))return;
 const {t,p}=x,c=club45(t,p),o=n.o45,bud=typeof budget32==='function'?budget32():fm.cash;
 if(!windowOpen()){say45('m','A janela de transferências está fechada.');return fmDraw()}
 if(o>fm.cash||o>bud){say45('m','Verba disponível: '+cur45(Math.min(bud,fm.cash))+'.');return fmDraw()}
 const result=offerResult541(n,c,o);
 if(result.accepted){n.fee45=o;n.st45='player';say45('p','O '+t.name+' aceitou '+cur45(o)+'. Agora negocie o contrato.');return fmDraw()}
 n.cnt45=result.counter;n.pat45-=result.offensive?2:1;
 say45(result.offensive?'m':'w',result.offensive?'Oferta muito abaixo do mínimo. O pedido continua em '+cur45(n.cnt45)+'.':'O '+t.name+' pede '+cur45(n.cnt45)+'.');
 if(n.pat45<=0){(fm.lock45||(fm.lock45={}))[p.id]=abs25()+12;n.st45='closed';say45('m','Negociação encerrada. Tente novamente daqui a 12 rodadas.');fmSave()}
 fmDraw();
};
const desk541=desk45;
desk45=function(){let h=desk541();if(!neg||!['club','player'].includes(neg.st45))return h;const k=neg.st45==='club'?'o45':'w45',v=neg[k],currency=cur45(0).replace(/\s*0$/,'');return h.replace('<div class="amt45">','<label class="amount541">Valor em '+esc(currency)+' (digite o valor total)<input id="price541" type="number" inputmode="decimal" min="0" max="1000000000000" step="any" required value="'+Math.round(v*100000)+'" oninput="setAmount541(\''+k+'\',this)"></label><div class="amt45">')};
const terms541=terms45;
terms45=function(){if(!validAmount541('w45'))return;return terms541.apply(this,arguments)};
// A verified-by-user secondary position. Other roles rely on explicit data, not inferred equivalence.
function playerPositions541(p){let primary=pos40(p),extra=Array.isArray(p.positions)?p.positions.filter(x=>Object.hasOwn(GROUP40,x)):[];if(/^Jhon Arias$/i.test(p.name)||/^Arias$/i.test(p.name)&&p.role==='MEI')extra=[...extra,'MEI','MD'];return [...new Set([primary,...extra])]}
function playerFit541(p,slot){const roles=playerPositions541(p);if(roles.includes(slot))return 1;if(roles.includes('VOL')&&roles.length===1&&['MD','ME','PD','PE'].includes(slot))return 0;return Math.max(...roles.map(x=>comp40(x,slot)))}
function availableFit541(p,slot){return playerPositions541(p).some(x=>GROUP40[x]===GROUP40[slot])||p.cover===GROUP40[slot]}
fit40=function(xi,f,ai){
 const out={},free=slots40(f,ai).slice(),list=xi.slice().sort((a,b)=>b.skill-a.skill);
 for(let pass=0;pass<3;pass++)for(const p of list){if(out[p.id])continue;let best=-1,score=-1;free.forEach((s,k)=>{const c=playerFit541(p,s);if(pass<2&&!availableFit541(p,s)||pass===0&&c<1||pass===1&&c<=0)return;if(c>score){best=k;score=c}});if(best>=0){out[p.id]=[free[best],Math.max(0,score)];free.splice(best,1)}}
 return out;
};
bestXI40=function(){
 const slots=slots40(fm.formation),pool=own().filter(p=>!unavailable(p));if(pool.length<11)return null;
 const used=new Set(),ids=new Array(slots.length),order=slots.map((s,i)=>({s,i,options:pool.filter(p=>playerFit541(p,s)===1).length})).sort((a,b)=>a.options-b.options);
 for(const {s,i} of order){const candidates=pool.filter(p=>!used.has(p.id)).sort((a,b)=>(playerFit541(b,s)*70+b.skill*(.72+.0028*b.energy))-(playerFit541(a,s)*70+a.skill*(.72+.0028*a.energy)));const choice=candidates[0];if(!choice)return null;ids[i]=choice.id;used.add(choice.id)}
 return ids;
};
// No forced charge for each individual academy trial. The academy itself remains a club department.
trial13=function(role){const w=world13(),stamp=fm.season*100+fm.round;if(fm.half||fm.round===38||w.trial===stamp||w.academy.length>=12||!roles.includes(role))return false;w.trial=stamp;const p=youth13(role);w.academy.push(p);worldNews13('Peneira revelou '+p.name+' ('+role+').','base');fmSave();fmDraw();return true};
// Stable organization selector uses exactly the roster database already present.
function organizations541(){const entries=ES_CURRENT26.cs.map(([name,players],i)=>({name,players,rank:rank152[name]||i+1,index:i}));const seen=new Set(entries.map(x=>x.name));for(const [name,rank,ps] of EXTRA54){if(seen.has(name))continue;seen.add(name);entries.push({name,players:ps.map(p=>p[0]),rank,extra:ps,index:entries.length})}return entries}
let filter541='all';
function filterOrg541(v){filter541=v;esDraw()}
pick39=function(){const all=organizations541(),tier=r=>r<=15?1:r<=35?2:3,shown=all.filter(x=>filter541==='all'||tier(x.rank)===Number(filter541)).sort((a,b)=>a.rank-b.rank);
 return '<div class="pk39"><div class="pkh39"><div><small>CS2 Manager · carreira competitiva</small><h1>Escolha sua organização</h1><p>'+all.length+' organizações disponíveis na base atual. Tiers indicativos da simulação.</p></div><div class="row35">'+btn35('Fundar organização','createEs8()','primary')+btn35('Voltar',"go(\'managers\')")+'</div></div><div class="filter541">'+[['all','Todas'],['1','Tier 1'],['2','Tier 2'],['3','Tier 3']].map(([v,l])=>'<button class="'+(filter541===v?'primary':'')+'" onclick="filterOrg541(\''+v+'\')">'+l+'</button>').join('')+'</div><div class="pkg39 org541">'+shown.map(x=>'<button type="button" onclick="esChoose('+x.index+')"><span class="badge541">'+teamVisual(x.name,'pkl39')+'</span><span class="pkn39"><b>'+esc(x.name)+'</b><small>'+x.players.map(esc).join(' · ')+'</small><small>Tier '+tier(x.rank)+' · #'+x.rank+' (base)</small></span></button>').join('')+'</div></div>'
};
const baseBuild541=esBuild;
esBuild=function(mode,i){
 if(mode!=='cs'||i<ES_CURRENT26.cs.length)return baseBuild541.apply(this,arguments);
 const entries=organizations541(),selected=entries[i];if(!selected?.extra)throw Error('Organização não existe');
 // Build the normal world, append exactly the existing EXTRA54 rosters before computing the budget.
 const r=esBuild33(mode,0),old=es;es=r;
 try{addTeams55();r.team=r.rosters.findIndex(t=>t.name===selected.name);if(r.team<0)throw Error('Elenco não disponível');if(!rank152[selected.name])rank152[selected.name]=selected.rank;eco33()}finally{es=old}
 return r;
};
// Free reroll if the drawn country cannot satisfy any vacancy; explicit restart if impossible.
function validDraft541(s,nat=nat42(s)){return squad42(nat).some(p=>!s.used.includes(p.id)&&open42(s,p).length&&afford42(s,p))}
function seekDraft541(s){const len=s.deck.length;for(let i=1;i<=len;i++){const nat=s.deck[(s.di+i)%len];if(validDraft541(s,nat))return i}return 0}
d42roll=function(){const s=D36.s;if(s.phase!=='draft')return;if(!validDraft541(s)){const jump=seekDraft541(s);if(!jump){s.msg='Nenhuma seleção consegue preencher a vaga com as regras atuais. Reinicie para tentar outra formação.';return draw36()}s.di+=jump;s.sel=null;return draw36()}if(s.re<=0)return;s.re--;s.di++;s.sel=null;draw36()};
const drawDado541=dado36;
dado36=function(){const s=D36.s,h=drawDado541();if(s.phase!=='draft'||validDraft541(s))return h;const has=seekDraft541(s);return h.replace(/<button (?:disabled)?\s*onclick="d42roll\(\)">[^<]*<\/button>/,has?'<button type="button" onclick="d42roll()">Trocar seleção sem custo</button>':'<button type="button" onclick="if(confirm(\'Reiniciar esta seleção?\'))startFixedDado52(true)">Reiniciar seleção</button>')};
// The active contracts UI is chip26 (not the older contracts7 table).
chip26=function(p){return '<button type="button" class="contract541 pc541 '+(N26?.id===p.id?'sel':'')+'" onclick="open26('+p.id+')">'+marker8(p,'fm-photo')+'<span><b>'+esc(p.name)+'</b><small>'+playerPositions541(p).map(esc).join(' / ')+' · '+(p.age13??'—')+' anos</small><small>'+cur45(p.wage)+' por rodada (modelo atual)</small></span><em class="ovr22 '+(typeof shade22==='function'?shade22(p.skill):'')+'">'+p.skill+'</em></button>'};
// Read-only roster inspection, independent from negotiation state.
function roster541(mode,id){
 const t=mode==='fm'?fm?.teams?.find(t=>t.id===id):es?.rosters?.[id];if(!t)return;
 document.querySelector('#roster541')?.remove();const dialog=document.createElement('dialog');dialog.id='roster541';dialog.className='roster541';
 const logo=mode==='fm'?clubBadge8(t,'realcrest'):teamVisual(t.name,'pkl39');
 dialog.innerHTML='<header>'+logo+'<div><h2>'+esc(t.name)+'</h2><small>'+(mode==='fm'?esc(t.coach||'Técnico não identificado'):'Elenco da carreira')+'</small></div><button type="button">Fechar</button></header><div class="roster541list">'+(t.players||[]).map(p=>'<div class="contract541">'+(mode==='fm'?marker8(p,'fm-photo'):esPortrait541(p))+'<span><b>'+esc(p.name)+'</b><small>'+esc(mode==='fm'?playerPositions541(p).join(' / '):p.role||'')+'</small></span><em>'+p.skill+'</em></div>').join('')+'</div>';
 dialog.querySelector('button').onclick=()=>dialog.close();dialog.addEventListener('close',()=>dialog.remove());document.body.append(dialog);dialog.showModal();
}
function esPortrait541(p){return p.photo8?customImage8(p.photo8,p.name,'fm-photo'):photoVisual(p.name,'fm-photo')||'<span class="fm-photo">Sem foto</span>'}
const table541=table27;
table27=function(){let h=table541();for(const t of fm.teams){const target='<span>'+esc(t.name)+'</span>';h=h.replace(target,'<button class="rosterLink541" type="button" onclick="roster541(\'fm\','+t.id+')">'+esc(t.name)+'</button>')}return h};
const drawEs541=esDraw;
esDraw=function(){const r=drawEs541.apply(this,arguments);if(page!=='es'||es?.mode!=='cs'||es.team<0||es.match||!['Central','Calendário'].includes(esTab)||typeof document==='undefined')return r;
 const root=view.querySelector('.rk57l')?.parentElement||view.querySelector('.b35m');if(root&&!root.querySelector('.browse541')){const section=document.createElement('details');section.className='browse541';section.innerHTML='<summary>Ver organizações e elencos</summary><div>'+table28().map((x,k)=>'<button type="button" class="rosterLink541" onclick="roster541(\'cs\','+x.i+')">'+teamVisual(x.name,'pkl39')+'<span>#'+(k+1)+' '+esc(x.name)+'</span></button>').join('')+'</div>';root.append(section)}return r};
