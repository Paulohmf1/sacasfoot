/* 0.56.1 — contract desk and date-based transfer windows. Dates are the 2026/27 reference
   schedule, repeated in future simulated seasons until updated. Existing dated results stay put. */
const WINDOW057={
 'bra.1':['01-05','03-03','07-09','09-11','CBF 2026'],
 'bra.2':['01-05','03-03','07-06','09-11','CBF 2026'],
 'bra.3':['01-05','03-03','07-06','09-11','CBF 2026'],
 'bra.4':['01-01','06-08','08-09','12-31','CBF 2026'],
 'eng.1':['06-15','09-01','01-01','02-01','Premier League 2026/27'],
 'esp.1':['07-01','09-01','01-02','02-01','FIFA 2026/27'],
 'ger.1':['07-01','09-01','01-01','02-01','FIFA 2026/27'],
 'ita.1':['06-29','09-01','12-28','02-01','FIFA 2026/27'],
 'fra.1':['06-15','09-01','01-01','02-01','FIFA 2026/27'],
 'por.1':['07-01','09-15','01-04','02-06','FIFA 2026/27'],
 'ned.1':['06-22','09-02','01-04','02-02','FIFA 2026/27'],
 'bel.1':['06-17','09-03','01-02','02-03','FIFA 2026/27'],
 'sau.1':['07-22','10-12','01-03','01-31','FIFA 2026/27'],
 'tur.1':['06-22','09-04','01-01','02-05','FIFA 2026/27'],
 'mex.1':['07-02','09-11','01-01','02-09','FIFA 2026/27'],
 'usa.1':['01-26','03-26','07-13','09-02','MLS 2026'],
 'arg.1':['01-14','03-10','07-09','09-02','FIFA 2026']
};
function league057(){return fm?.world23?.code||({0:'bra.1',1:'eng.1',2:'bra.2',3:'bra.3',4:'bra.4'}[fm?.division]||'bra.1')}
function splitSeason057(code=league057()){return !/^(bra\.|usa\.|arg\.)/.test(code)}
function newCalendar057(){return !fm.challenge&&Number.isFinite(fm.calendar057From)&&fm.season>=fm.calendar057From}
function windows057(year=year32(),code=league057()){
 const w=WINDOW057[code]||['07-01','09-01','01-01','02-01','Modelo simulado'];let secondYear=year+(splitSeason057(code)&&w[2]<'06-01'?1:0),endYear=secondYear+(w[3]<w[2]?1:0);
 return [{a:year+'-'+w[0],b:year+'-'+w[1],title:splitSeason057(code)?'Pré-temporada':'Primeira janela',source:w[4]},{a:secondYear+'-'+w[2],b:endYear+'-'+w[3],title:'Segunda janela',source:w[4]}];
}
const oldStart057=start32;start32=function(){
 if(!newCalendar057())return oldStart057();
 const code=league057(),m=splitSeason057(code)?7:1,d=new Date(Date.UTC(year32(),m,splitSeason057(code)?22:1));
 while(d.getUTCDay()!==0)d.setUTCDate(d.getUTCDate()+1);return d
};
function dateMarket057(){if(fm.round===0&&newCalendar057())return windows057()[0].a;return key32(dateOf32(Math.max(0,fm.round-1)))}
function windowStatus057(date=dateMarket057(),code=league057()){
 let y=Number(date.slice(0,4)),all=[...windows057(y-1,code),...windows057(y,code),...windows057(y+1,code)].sort((a,b)=>a.a.localeCompare(b.a)),active=all.find(w=>date>=w.a&&date<=w.b);
 return {date,active,next:all.find(w=>w.a>date),open:!!active}
}
const oldWindow057=windowOpen;windowOpen=function(){if(!fm||fm.round>=38)return false;if(fm.challenge)return oldWindow057();return windowStatus057().open};
function fmtDate057(s){return s?s.split('-').reverse().join('/'):'—'}
function windowGuard057(){if(windowOpen()&&!fm.half)return true;notice='A janela está fechada. Consulte o calendário para a próxima abertura.';return false}
function windowsPanel057(){let status=windowStatus057(),open=windowOpen(),rows=windows057();return '<section class="window057"><div class="whead057"><div><small>MERCADO · '+fmtDate057(status.date)+'</small><h3>'+(open?'Janela aberta':'Janela fechada')+'</h3><p>'+(open?'Negocie até '+fmtDate057(status.active.b):'Próxima abertura: '+fmtDate057(status.next?.a))+'</p></div><span class="windowstate057 '+(open?'open057':'')+'">'+(open?'ABERTA':'FECHADA')+'</span></div><div class="wrows057">'+rows.map(w=>'<div class="'+(open&&status.date>=w.a&&status.date<=w.b?'current057':'')+'"><b>'+w.title+'</b><span>'+fmtDate057(w.a)+' — '+fmtDate057(w.b)+'</span></div>').join('')+'</div><small>Referência: '+esc(rows[0].source)+' · datas repetidas nas temporadas simuladas. Renovações e observação de atletas continuam disponíveis.</small></section>'}
function windowCell057(k){return windowStatus057(k).open?' win057':''}
const oldBegin057=begin;begin=function(id){if(!windowGuard057()){fmDraw();return false}return oldBegin057(id)};
const oldTerms057=terms45;terms45=function(){if(!windowGuard057()){if(neg)say45('m',notice);fmDraw();return false}return oldTerms057()};
const oldSell057=sell27;sell27=function(i,mode,pct){if(mode!=='no'&&!windowGuard057()){fmDraw();return false}let o=offers27()[i];if(o&&mode==='yes'&&world13().clubs[o.cid??fm.teams.find(t=>t.name===o.club)?.id]?.cash<o.fee){notice='O comprador não tem caixa para concluir a venda.';fmDraw();return false}return oldSell057(i,mode,pct)};
const oldMakeOffer057=makeOffer27;makeOffer27=function(){if(windowOpen())return oldMakeOffer057()};
const oldOffersPanel057=offersPanel27;offersPanel27=function(){if(!windowOpen())return '';return oldOffersPanel057()};
const oldMarket057=market;market=function(){let h=oldMarket057();return (!fm.challenge?windowsPanel057():'')+h};
const oldCal057=calendar32;calendar32=function(){return windowsPanel057()+oldCal057()};
const oldMoney057=local152;local152=function(){return ({'eng.1':'£','usa.1':'US$','arg.1':'ARS$','mex.1':'MX$','tur.1':'₺','sau.1':'SAR'})[league057()]||(/^(esp|ger|ita|fra|por|ned|bel)\./.test(league057())?'€':oldMoney057())};
function exactMoney057(v){let n=Math.round((Number(v)||0)*100000);return local152()+' '+n.toLocaleString('pt-BR')}
const oldRate057=rate152;rate152=function(){let code=league057();if(code==='eng.1'||code.startsWith('bra.'))return oldRate057();return ({'usa.1':1.10,'arg.1':1500,'mex.1':20,'tur.1':46,'sau.1':4.13})[code]||1};
function expiry057(p){let season=endSeason26(p),y=year32()+season-fm.season;return p.term7<=0?'Vencido':(splitSeason057()?'30/06/'+(y+1):'31/12/'+y)}
function contractStatus057(p){if(p.term7<=0)return 'expired';if(p.term7<=rem26())return 'soon';return 'active'}
let contractFilter057='all',contractSearch057='',contractSort057='expiry';
function filteredContracts057(){let a=own().map(align26).filter(p=>(contractFilter057==='all'||contractStatus057(p)===contractFilter057)&&norm(p.name+' '+positionList056(p).join(' ')).includes(norm(contractSearch057)));
 return a.sort((x,y)=>contractSort057==='wage'?y.wage-x.wage:contractSort057==='name'?x.name.localeCompare(y.name,'pt-BR'):contractSort057==='overall'?y.skill-x.skill:x.term7-y.term7||y.skill-x.skill)}
function contractRows057(){return filteredContracts057().map(p=>{let status=contractStatus057(p),label={expired:'Vencido',soon:'Vence nesta temporada',active:'Em vigor'}[status];return '<tr><td><div class="athlete057">'+marker8(p,'contractphoto057')+'<div><b>'+esc(p.name)+'</b><small>'+esc(positionList056(p).join(' / '))+' · '+(p.age13??'—')+' anos</small></div></div></td><td class="ov057">'+p.skill+'</td><td class="salary057">'+exactMoney057(p.wage)+'</td><td>'+expiry057(p)+'</td><td><span class="contractstate057 '+status+'">'+label+'</span>'+(p.retire26?'<small>Aposentadoria anunciada</small>':'')+'</td><td><button class="renew057" onclick="open26('+p.id+')">Negociar</button></td></tr>'}).join('')||'<tr><td colspan="6">Nenhum atleta encontrado.</td></tr>'}
function updateContracts057(){let rows=document.getElementById('contractrows057');if(rows)rows.innerHTML=contractRows057()}
function setContractFilter057(v){contractFilter057=v;updateContracts057()}
function setContractSearch057(v){contractSearch057=v;updateContracts057()}
function setContractSort057(v){contractSort057=v;updateContracts057()}
const oldContractDesk057=desk26;
desk26=function(){let h=oldContractDesk057();if(!N26)return h;const p=own().find(x=>x.id===N26.id);if(!p)return h;
 return h.replace('por rodada','por mês').replace(/Custo nesta temporada<b>[^<]+/,'Custo mensal proposto<b>'+exactMoney057(N26.w)).replace(/Multa de rescisão/, 'Multa de rescisão')
 .replace(/<div class="ctl26">/,'<div class="ctl26"><div class="contractinputs057"><label>Salário mensal ('+esc(local152())+')<input type="number" min="0" step="1000" inputmode="decimal" value="'+Math.round(N26.w*100000)+'" onchange="contractNumber057(\'w\',this.value)"></label><label>Luvas ('+esc(local152())+')<input type="number" min="0" step="1000" inputmode="decimal" value="'+Math.round(N26.lv*100000)+'" onchange="contractNumber057(\'lv\',this.value)"></label><label>Cláusula de saída ('+esc(local152())+')<input type="number" min="0" step="1000" inputmode="decimal" value="'+Math.round((N26.release057??p.release057??0)*100000)+'" onchange="contractNumber057(\'release057\',this.value)"></label></div>');
};
function contractNumber057(k,v){let amount=amount541(v);if(N26&&amount!==null&&['w','lv','release057'].includes(k)){N26[k]=amount;N26.msg=''}}
const oldRenew057=send26;send26=function(){let o=N26,p=o&&own().find(x=>x.id===o.id);if(!p||o.done||!Number.isFinite(o.w)||!Number.isFinite(o.lv)||o.w<=0||o.lv<0)return false;oldRenew057();if(N26?.done&&N26.id===p.id){if(o.release057>0)p.release057=o.release057;else if(o.release057===0)delete p.release057;fmSave();fmDraw()}};
contracts7=function(){ensureAges26();let list=own().map(align26),soon=list.filter(p=>contractStatus057(p)!=='active').length;
 return '<section class="contract057"><div class="ctop057"><div><h2>Contratos do elenco</h2><p>Vínculos, salários e renovações</p></div><span>'+list.length+' atletas</span></div><div class="csummary057"><div><small>Folha mensal</small><b>'+exactMoney057(monthlyWage056())+'</b></div><div><small>Vencidos ou a vencer</small><b>'+soon+'</b></div><div><small>Idade média</small><b>'+avg(list.map(p=>p.age13??27)).toFixed(1)+' anos</b></div></div>'+desk26()+'<div class="cfilters057"><input type="search" aria-label="Buscar jogador" placeholder="Buscar jogador ou posição" value="'+esc(contractSearch057)+'" oninput="setContractSearch057(this.value)"><select aria-label="Filtrar contratos" onchange="setContractFilter057(this.value)">'+[['all','Todos os contratos'],['soon','Vencem nesta temporada'],['expired','Vencidos'],['active','Em vigor']].map(([k,l])=>'<option value="'+k+'" '+(contractFilter057===k?'selected':'')+'>'+l+'</option>').join('')+'</select><select aria-label="Ordenar contratos" onchange="setContractSort057(this.value)">'+[['expiry','Vencimento mais próximo'],['wage','Maior salário'],['name','Nome A–Z'],['overall','Maior overall']].map(([k,l])=>'<option value="'+k+'" '+(contractSort057===k?'selected':'')+'>'+l+'</option>').join('')+'</select></div><div class="ctscroll057"><table class="ctable057"><thead><tr><th>Jogador</th><th>OVR</th><th>Salário / mês</th><th>Vencimento</th><th>Situação</th><th></th></tr></thead><tbody id="contractrows057">'+contractRows057()+'</tbody></table></div></section>'
};
const oldDraw057=fmDraw;fmDraw=function(){if(fm&&!fm.challenge&&!Number.isFinite(fm.calendar057From))fm.calendar057From=fm.round===0&&!(fm.pay056?.last)?fm.season:fm.season+1;return oldDraw057.apply(this,arguments)};
/* Rival cash: same monthly calendar as your club, with idempotent accrual. */
function rivalPay057(t,c,win){let target=dateOf32(Math.max(0,fm.round-1)),from=new Date((c.pay057?.last||key32(dateOf32(Math.max(0,fm.round-2))))+'T00:00:00Z'),p=c.pay057??(c.pay057={last:key32(from),accrued:0});let wage=t.players.reduce((a,x)=>a+(+x.wage||0),0),e=eco32(t);
 c.cash=(+c.cash||0)+(e.tv+e.soc*.8)*10/38+(win?Math.max(.1,e.tv*.01):0)-Math.max(.3,e.tv/120);
 for(let j=0;from<target&&j<370;j++){let next=new Date(Date.UTC(from.getUTCFullYear(),from.getUTCMonth()+1,1)),stop=next<target?next:target;p.accrued+=wage*(stop-from)/86400000/new Date(Date.UTC(from.getUTCFullYear(),from.getUTCMonth()+1,0)).getUTCDate();from=stop;if(+stop===+next){c.cash-=p.accrued;p.accrued=0}}
 p.last=key32(from);c.cash=moneyRound056(c.cash)
}
/* Each club's alternate kit is a simulated, editable kit, never asserted to be official artwork. */
const baseKit057=kit37;
function light057(c){let v=/^#[0-9a-f]{6}$/i.test(c)?parseInt(c.slice(1),16):0;return .299*(v>>16)+.587*(v>>8&255)+.114*(v&255)}
function awayKit057(t){if(t?.kitAway057)return t.kitAway057;let k=baseKit057(t);return {model:'gola',c1:light057(k.c1)>155?'#19232d':'#f3f4f6',c2:/^#[0-9a-f]{6}$/i.test(k.c1)?k.c1:'#ffc400'}}
function teamKit057(t,which){return which===2?awayKit057(t):baseKit057(t)}
function rgb057(c){let v=/^#[0-9a-f]{6}$/i.test(c)?parseInt(c.slice(1),16):0;return [v>>16,v>>8&255,v&255]}
function contrastKit057(a,b){let x=rgb057(a.c1),y=rgb057(b.c1);return Math.hypot(...x.map((v,i)=>v-y[i]))}
function selectKits057(me,opp,home){let opts=[{us:home?1:2,them:home?2:1},{us:1,them:2},{us:2,them:1},{us:1,them:1},{us:2,them:2}];return opts.sort((a,b)=>contrastKit057(teamKit057(me,b.us),teamKit057(opp,b.them))-contrastKit057(teamKit057(me,a.us),teamKit057(opp,a.them)))[0]}
let launchPrep057=false,PRE057=null;
kit37=function(t){let m=fm?.half;if(m?.kits057){let mine=t?.name===fm.teams[fm.club]?.name;return teamKit057(t,mine?m.kits057.us:m.kits057.them)}return baseKit057(t)};
const oldShirt057=shirt37;shirt37=function(t,p,big){let k=kit37(t),key=(t?.name||'')+'|'+(big?1:0);delete KC37[key];return oldShirt057(t,p,big)};
function kitChoose057(which,v){if(!PRE057)return;PRE057.kits[which]=Number(v);renderPrep057()}
function kitColor057(which,col){let t=fm.teams[fm.club];if(!/^#[0-9a-f]{6}$/i.test(col))return;let k=t.kitAway057??awayKit057(t);t.kitAway057={...k,[which]:col};fmSave();renderPrep057()}
function matchPreview057(kind,quick){
 if(!fm||fm.half||fm.unemployed14||fm.round>=38&& !fm.cups16?.pending19)return false;
 const pending=fm.cups16?.pending19,me=fm.teams[fm.club],pair=schedule()[Math.min(fm.round,37)]?.find(x=>x.includes(fm.club)),opp=pending?cupTeam19(pending.home===me.name?pending.away:pending.home):fm.teams[pair?.find(x=>x!==fm.club)];
 if(!opp)return false;
 let S=formationSlots056(fm.formation),pool=own().filter(p=>!unavailable(p)),selected=slotAssignment056(starters().filter(p=>!unavailable(p)),fm.formation,false).map(x=>x.player);
 if(selected.filter(Boolean).length!==11)selected=assign056(S,pool,tacticalScore056);
 PRE057={kind:pending?'cup':kind,quick,opp,home:pending?pending.home===me.name:pair[0]===fm.club,formation:fm.formation,line:selected.map(x=>x?.id??null),style:fm.style,plan:{...fmPlan6()},roles:{...roles22()},orders:{},kits:selectKits057(me,opp,pending?pending.home===me.name:pair[0]===fm.club)};
 return true
}
function prepXI057(){return PRE057.line.map(id=>own().find(p=>p.id===id))}
function prepAuto057(){if(!PRE057)return;PRE057.line=assign056(formationSlots056(PRE057.formation),own().filter(p=>!unavailable(p)),tacticalScore056).map(p=>p?.id??null);renderPrep057()}
function prepForm057(f){if(!SHAPE056[f])return;PRE057.formation=f;prepAuto057()}
function prepPlayer057(i,id){let p=own().find(p=>String(p.id)===String(id));if(!p||unavailable(p))return;let j=PRE057.line.indexOf(p.id);if(j>=0&&j!==i)PRE057.line[j]=PRE057.line[i];PRE057.line[i]=p.id;renderPrep057()}
function prepRole057(k,id){if(!Object.hasOwn(ROLEDEF22,k))return;PRE057.roles[k]=id===''?null:Number(id)}
function prepOrder057(id,v){let p=own().find(x=>String(x.id)===String(id));if(p&&orderOptions057(prepSlot057(PRE057.line.indexOf(p.id))).includes(Number(v)))PRE057.orders[id]=Number(v);renderPrep057()}
function prepSlot057(i){return formationSlots056(PRE057.formation)[i]?.s||'MEI'}
function prepPlan057(k,v){if(['pace','width','press'].includes(k)&&[0,1,2].includes(Number(v)))PRE057.plan[k]=Number(v)}
function prepReady057(){return !!PRE057&&PRE057.line.length===11&&new Set(PRE057.line).size===11&&prepXI057().every(p=>p&&!unavailable(p))}
function renderPrep057(){let a=PRE057;if(!a)return;let d=document.getElementById('preflight057');if(!d){d=document.createElement('dialog');d.id='preflight057';d.className='preflight057';d.addEventListener('cancel',()=>{PRE057=null;d.remove()});document.body.append(d)}
 let me=fm.teams[fm.club],S=formationSlots056(a.formation),xi=prepXI057(),pool=own().filter(p=>!unavailable(p)),options=(vals,v)=>vals.map(x=>'<option value="'+esc(x[0])+'" '+(String(x[0])===String(v)?'selected':'')+'>'+esc(x[1])+'</option>').join('');
 d.innerHTML='<header><div><small>'+esc(a.kind==='cup'?fm.cups16?.pending19?.label||'Copa':leagues[fm?.division]||'Liga')+' · '+fmtDate057(dateMarket057())+'</small><h2>Preparação da partida</h2></div><button onclick="cancelPrep057()">Fechar</button></header><div class="preteams057"><div>'+clubBadge8(me)+'<b>'+esc(me.name)+'</b>'+kitSvg32(teamKit057(me,a.kits.us),70)+'<select aria-label="Seu uniforme" onchange="kitChoose057(\'us\',this.value)">'+options([[1,'Uniforme 1'],[2,'Uniforme 2']],a.kits.us)+'</select></div><strong>×</strong><div>'+clubBadge8(a.opp)+'<b>'+esc(a.opp.name)+'</b>'+kitSvg32(teamKit057(a.opp,a.kits.them),70)+'<select aria-label="Uniforme do adversário" onchange="kitChoose057(\'them\',this.value)">'+options([[1,'Uniforme 1'],[2,'Uniforme 2']],a.kits.them)+'</select></div></div><details><summary>Editar segundo uniforme do clube</summary><p>Modelos de jogo personalizáveis, não reproduções de uniformes oficiais.</p><label>Cor principal <input type="color" value="'+( /^#[0-9a-f]{6}$/i.test(awayKit057(me).c1)?awayKit057(me).c1:'#ffffff')+'" onchange="kitColor057(\'c1\',this.value)"></label> <label>Detalhe <input type="color" value="'+awayKit057(me).c2+'" onchange="kitColor057(\'c2\',this.value)"></label></details>'+(contrastKit057(teamKit057(me,a.kits.us),teamKit057(a.opp,a.kits.them))<90?'<p class="warn057">Pouco contraste entre os uniformes. Escolha outra combinação.</p>':'')+'<div class="precontrols057"><label>Formação<select onchange="prepForm057(this.value)">'+options(Object.keys(SHAPE056).map(f=>[f,f]),a.formation)+'</select></label><label>Estilo<select onchange="PRE057.style=this.value">'+options(['Defesa','Equilíbrio','Ataque'].map(x=>[x,x]),a.style)+'</select></label>'+[['pace','Ritmo',['Paciente','Normal','Acelerado']],['width','Construção',['Por dentro','Mista','Pelos lados']],['press','Pressão',['Baixa','Moderada','Alta']]].map(([k,l,v])=>'<label>'+l+'<select onchange="prepPlan057(\''+k+'\',this.value)">'+options(v.map((s,i)=>[i,s]),a.plan[k])+'</select></label>').join('')+'</div><div class="pregrid057"><div><h3>Escalação titular</h3><button onclick="prepAuto057()">Melhor escalação</button>'+S.map((s,i)=>{let p=xi[i],fit=p?fitNatural056(p,s.s):0;return '<div class="prerow057"><strong class="'+(fit===1?'ok057':fit>=.6?'adapt057':'warn057')+'">'+s.s+'</strong>'+(p?marker8(p,'contractphoto057'):'')+'<label><select aria-label="Titular '+s.s+' '+(i+1)+'" onchange="prepPlayer057('+i+',this.value)">'+options([['','Selecione'],...pool.slice().sort((x,y)=>tacticalScore056(s,y)-tacticalScore056(s,x)).map(q=>[q.id,q.name+' · '+positionList056(q).join('/')+' · '+q.skill])],p?.id??'')+'</select><small>'+(p?'Energia '+Math.round(p.energy??100)+'% · '+(fit===1?'Natural':fit>=.6?'Adaptado':'Fora da posição'):'Sem atleta disponível')+'</small></label></div>'}).join('')+'</div><div><h3>Funções em campo</h3>'+Object.entries(ROLEDEF22).map(([k,[n]])=>'<label class="pre-role057">'+n+'<select onchange="prepRole057(\''+k+'\',this.value)">'+options([['','Automático (melhor em campo)'],...xi.filter(p=>p&&(p.role!=='GOL'||k==='cap')).map(p=>[p.id,p.name])],a.roles[k]??'')+'</select></label>').join('')+'<h3>Instruções individuais</h3>'+xi.map((p,i)=>p&&S[i].s!=='GOL'?orderRow057(p,S[i].s,a.orders[p.id]||0,'prepOrder057'):'').join('')+'</div></div><footer><button onclick="cancelPrep057()">Voltar</button><button class="primary" '+(!prepReady057()?'disabled':'')+' onclick="confirmPrep057()">'+(a.quick?'Confirmar e simular':'Confirmar e jogar')+'</button></footer>';
 if(!d.open)d.showModal()
}
function cancelPrep057(){let d=document.getElementById('preflight057');if(d){d.close();d.remove()}PRE057=null}
function confirmPrep057(){if(!prepReady057())return false;let a=PRE057;fm.formation=a.formation;fm.line=a.line.slice();fm.style=a.style;fm.plan6={...a.plan};fm.roles22=Object.fromEntries(Object.entries(a.roles).map(([k,v])=>[k,a.line.includes(v)?v:null]));fm.pos30=Object.fromEntries(formationSlots056(a.formation).map((s,i)=>[a.line[i],{x:s.x,y:s.y}]));apply30();fm.pre057={orders:{...a.orders},kits:{...a.kits}};if(a.kind==='cup')fm.cupXI16='Titulares';fmSave();cancelPrep057();launchPrep057=true;try{return a.kind==='cup'?startCup19(a.quick):startLive(a.quick)}finally{launchPrep057=false}}
const oldInitial057=initial;initial=function(){let m=oldInitial057();if(fm.pre057){m.orders53={...fm.pre057.orders};m.kits057={...fm.pre057.kits};delete fm.pre057;if(fm.cup19?.real)delete fm.cup19.real.pre057}return m};
const oldStartLive057=startLive,oldCupStart057=startCup19;
startLive=function(quick=false){if(launchPrep057||fm?.cup19||fm?.challenge)return oldStartLive057(quick);if(matchPreview057('league',quick))renderPrep057()};
startCup19=function(quick=false){if(launchPrep057||fm?.cup19||fm?.challenge)return oldCupStart057(quick);if(matchPreview057('cup',quick))renderPrep057()};
simCup19=function(){return startCup19(true)};
/* Real role-dependent postures used by the existing event engine (receiver, shot, recover, carry),
   movement, stamina. Preserve the original codes 0–2 and keep instructions per match. */
const ORDER057=[
 ['Equilibrado','Mantém a função natural.',[1,1,1,1],0,0,0],
 ['Apoiar ataque','Avança e oferece opção de passe; abre espaço às costas.',[1.5,1.65,.75,1.25],8,0,.20],
 ['Proteger posição','Recuado para recuperar a bola; menos presença ofensiva.',[.65,.45,1.6,.83],-8,0,-.08],
 ['Dar amplitude','Abre pelos lados e apoia a progressão; menos presença central.',[1.3,.8,.9,1.35],5,13,.16],
 ['Cortar para dentro','Ataca o corredor central e procura a finalização.',[1.25,1.4,.84,1.15],6,-11,.12],
 ['Pressionar alto','Persegue a bola sem posse; maior gasto de energia e exposição.',[1,.95,1.55,1],5,0,.28],
 ['Cobrir o centro','Fecha a zona central, oferece cobertura e diminui avanços.',[.85,.55,1.45,.85],-6,-12,.02],
 ['Atacar a profundidade','Busca as costas da defesa e finalizações; participa menos da construção.',[.85,1.55,.72,1.25],11,0,.22],
 ['Fazer o pivô','Aproxima-se do meio para receber e distribuir; menos infiltrações.',[1.55,.9,1.05,.75],-7,0,.05]
];
function orderOptions057(slot){if(slot==='GOL')return [0];if(['LD','LE','MD','ME','PD','PE'].includes(slot))return [0,1,2,3,4,5];if(slot==='ZAG')return [0,1,2,5,6];if(slot==='CA')return [0,1,2,5,7,8];return [0,1,2,5,6,7,8]}
function slotFor057(p){return fm?.f40?.[p.id]?.[0]||positionList056(p)[0]}
fmOrderValue53=function(m,p,side){if(!p||side!==m.side||(p.cover||p.role)==='GOL')return 0;let v=m.orders53?.[String(p.id)];return Number.isInteger(v)&&v>=0&&v<ORDER057.length?v:0};
fmOrderFactor53=function(m,p,side,kind){return ORDER057[fmOrderValue53(m,p,side)][2][['receive','shot','recover','carry'].indexOf(kind)]??1};
fmOrderFatigue53=function(m,p,side){return ORDER057[fmOrderValue53(m,p,side)][5]};
fmPositions10=function(m,team,side){let dir=side===0?1:-1,has=m.ball6===side;return fmPositions53(m,team,side).map(z=>{let v=fmOrderValue53(m,z.v,side),k=ORDER057[v],dx=k[3]*(has?1:v===5?1.2:.45),dy=k[4]===0?0:(z.y<50?-1:1)*k[4];return {...z,x:clamp(z.x+dir*dx,5,95),y:clamp(z.y+dy,7,93)}})};
function orderRow057(p,slot,v,handler){return '<div class="orderrow057">'+marker8(p,'contractphoto057')+'<div><b>'+esc(p.name)+'</b><small>'+esc(slot)+' · '+esc(ORDER057[v]?.[1]||ORDER057[0][1])+'</small><select aria-label="Instrução de '+esc(p.name)+'" data-player53="'+esc(String(p.id))+'" onchange="'+handler+'(this.dataset.player53,Number(this.value))">'+orderOptions057(slot).map(i=>'<option value="'+i+'" '+(i===v?'selected':'')+'>'+ORDER057[i][0]+'</option>').join('')+'</select></div></div>'}
fmSetOrder53=function(id,value){let m=fm?.half,p=m&&liveTeam().find(p=>String(p.id)===String(id));if(!p||running||!orderOptions057(slotFor057(p)).includes(value)||fmOrderValue53(m,p,m.side)===value)return false;m.orders53??={};if(value===0)delete m.orders53[id];else m.orders53[id]=value;note('Instrução individual · '+p.name+' — '+ORDER057[value][0]);fmSave();live();return true};
fmOrdersPanel53=function(m){return '<details class="fm-order53" open><summary>Instruções individuais</summary><p>Escolha funções por posição. Elas alteram a movimentação, as disputas pela bola, a seleção de passes e o desgaste.</p>'+liveTeam().filter(p=>(p.cover||p.role)!=='GOL').map(p=>orderRow057(p,slotFor057(p),fmOrderValue53(m,p,m.side),'fmSetOrder53')).join('')+'</details>'};
/* Release amount is a cap on negotiations, not a guarantee of registration or player agreement. */
const oldQuote057=quote;quote=function(t,p){let q=oldQuote057(t,p);if(Number.isFinite(p.release057)&&p.release057>0)return {...q,floor:Math.min(q.floor,p.release057),ask:Math.min(q.ask,p.release057)};return q};
const oldClub057=club45;club45=function(t,p){let c=oldClub057(t,p);if(Number.isFinite(p.release057)&&p.release057>0)return {...c,ask:Math.min(c.ask,p.release057),min:Math.min(c.min,p.release057)};return c};
/* Installments: principal and actual cash flow are separate; existing full nominal
   budget authorization stays required. Debts follow clubs, not the user's coach. */
const oldBudget057=budget32;
function debtBook057(){return fm.debts057??(fm.debts057=[])}
function outstanding057(club=fm.teams[fm.club]?.name){return (fm.debts057||[]).filter(d=>d.debtor===club&&d.div===fm.division).reduce((s,d)=>s+d.schedule.filter(x=>!x.paid).reduce((a,x)=>a+x.amount,0),0)}
budget32=function(){return Math.max(0,oldBudget057()-outstanding057())};
function splitFee057(total,months,upfront,date=dateMarket057()){let val=Math.round(total*10),first=months?Math.round(val*upfront/100):val,rest=val-first,pay=[];let base=new Date(date+'T00:00:00Z');
 for(let i=0;i<months&&rest>0;i++){let share=Math.round(rest/(months-i));rest-=share;if(share)pay.push({due:key32(new Date(Date.UTC(base.getUTCFullYear(),base.getUTCMonth()+i+1,1))),amount:share/10,paid:false})}
 return {first:first/10,schedule:pay,total:val/10}
}
function termsPlan057(n=neg){return {months:[3,6,12].includes(n?.months057)?n.months057:0,upfront:[25,50,75].includes(n?.upfront057)?n.upfront057:50}}
const oldDealDesk057=desk45;desk45=function(){let h=oldDealDesk057();if(!neg||!['club','player'].includes(neg.st45))return h;let t=termsPlan057(),fee=neg.st45==='player'?neg.fee45:neg.o45,split=splitFee057(fee,t.months,t.upfront),locked=neg.st45==='player';
 let panel='<div class="payterms057"><h3>Condições do negócio</h3><div class="precontrols057"><label>Pagamento<select '+(locked?'disabled':'')+' onchange="neg.months057=Number(this.value);fmDraw()">'+[[0,'À vista'],[3,'3 parcelas mensais'],[6,'6 parcelas mensais'],[12,'12 parcelas mensais']].map(([n,l])=>'<option value="'+n+'" '+(n===t.months?'selected':'')+'>'+l+'</option>').join('')+'</select></label><label>Entrada<select '+(!t.months||locked?'disabled':'')+' onchange="neg.upfront057=Number(this.value);fmDraw()">'+[25,50,75].map(n=>'<option value="'+n+'" '+(n===t.upfront?'selected':'')+'>'+n+'%</option>').join('')+'</select></label></div><p>Entrada: <b>'+exactMoney057(split.first)+'</b> · Parcelas futuras: <b>'+exactMoney057(split.total-split.first)+'</b></p><small>O orçamento da diretoria precisa cobrir o acordo total; parcelamento preserva o caixa imediato.</small>'+(locked?'<label class="contractinputs057">Cláusula de saída (opcional · '+esc(local152())+')<input type="number" min="0" step="1000" value="'+Math.round((neg.release057||0)*100000)+'" onchange="if(neg){let v=amount541(this.value);if(v!==null)neg.release057=v}"></label>':'')+'</div>';
 return panel+h
};
let activePurchase057=null;
const oldLedger057=ledger;ledger=function(text,delta){let d=activePurchase057;if(d&&!d.applied&&text.startsWith('Compra de ')&&Math.abs(delta+d.total)<.11){d.applied=true;return oldLedger057(text+' · entrada',-d.first)}return oldLedger057(text,delta)};
const oldClose057=closeDeal;closeDeal=function(){if(!windowGuard057())return false;let n=neg,x=n&&findPlayer(n.id);if(!x)return false;let sale=x.t.id===fm.club;
 if(sale)return oldClose057();
 let plan=termsPlan057(n),split=splitFee057(n.v,plan.months,plan.upfront);if(!Number.isFinite(split.total)||split.total<=0)return false;
 let d={...split,debtor:fm.teams[fm.club].name,creditor:x.t.name,div:fm.division,player:x.p.name,applied:false};
 activePurchase057=d;let r;try{r=oldClose057()}finally{activePurchase057=null}
 let p=own().find(p=>p.id===x.p.id);if(p){if(n.release057>0)p.release057=n.release057;else delete p.release057;
  if(d.applied&&d.schedule.length){let seller=world13().clubs[x.t.id];if(seller)seller.cash=moneyRound056(seller.cash-(d.total-d.first));debtBook057().push(d)}
  fmSave();fmDraw()
 }return r
};
function settleDebt057(date){if(!fm||fm.challenge||!fm.debts057?.length)return;let key=typeof date==='string'?date:key32(date),world=world13();
 for(let d of fm.debts057){if(d.div!==fm.division)continue;let debtor=fm.teams.find(t=>t.name===d.debtor),creditor=fm.teams.find(t=>t.name===d.creditor);if(!debtor||!creditor)continue;
  for(let x of d.schedule){if(x.paid||x.due>key)continue;x.paid=true;if(debtor.id===fm.club)ledger('Parcela: '+d.player+' · '+x.due,-x.amount);else if(world.clubs[debtor.id])world.clubs[debtor.id].cash=moneyRound056(world.clubs[debtor.id].cash-x.amount);
  if(creditor.id===fm.club)ledger('Parcela recebida: '+d.player+' · '+x.due,x.amount);else if(world.clubs[creditor.id])world.clubs[creditor.id].cash=moneyRound056(world.clubs[creditor.id].cash+x.amount)}
 }
}
const oldFinance057=finances;finances=function(m){let r=oldFinance057(m);if(!fm.challenge)settleDebt057(dateOf32(Math.max(0,fm.round-1)));return r};
const oldPayPanel057=payPanel056;payPanel056=function(){return oldPayPanel057()+'<section class="window057"><h3>Transferências a pagar</h3><b>'+exactMoney057(outstanding057())+'</b><p>Parcelas futuras, reservadas no orçamento da diretoria.</p>'+((fm.debts057||[]).filter(d=>d.div===fm.division&&d.debtor===fm.teams[fm.club]?.name&&d.schedule.some(x=>!x.paid)).map(d=>'<p>'+esc(d.player)+' · próxima '+fmtDate057(d.schedule.find(x=>!x.paid).due)+' · '+exactMoney057(d.schedule.find(x=>!x.paid).amount)+'</p>').join(''))+'</section>'};
/* The renewal workspace presents full currency values, clear monthly costs and no +/- credit steppers. */
desk26=function(){let o=N26,p=o&&own().find(x=>x.id===o.id);if(!p)return '';let ask=ask26(p),la=luvasAsk26(p,o.y),score=score26(p,o),label=(k,n,v)=>'<label>'+n+' ('+esc(local152())+')<input type="number" min="0" step="1000" value="'+Math.round(v*100000)+'" onchange="contractNumber057(\''+k+'\',this.value)"></label>';
 return '<section class="desk26 renewal057"><div class="dp26">'+marker8(p,'contractphoto057')+'<div><small>RENOVAÇÃO</small><h2>'+esc(p.name)+'</h2><p>'+positionList056(p).join(' / ')+' · '+p.age13+' anos · OVR '+p.skill+' · Vence '+expiry057(p)+'</p></div><button class="x26" onclick="N26=null;fmDraw()">Fechar</button></div><div class="renewcols057"><div><p>Salário atual: <b>'+exactMoney057(p.wage)+'</b> / mês</p><p>Pedido inicial: <b>'+exactMoney057(ask)+'</b> / mês · luvas '+exactMoney057(la)+'</p><div class="contractinputs057"><label>Duração<select onchange="set26(\'y\',Number(this.value))">'+[1,2,3,4,5].map(y=>'<option value="'+y+'" '+(o.y===y?'selected':'')+'>'+y+' temporada(s)</option>').join('')+'</select></label>'+label('w','Salário mensal',o.w)+label('lv','Luvas',o.lv)+label('release057','Cláusula de saída',o.release057??p.release057??0)+'</div><div class="precontrols057">'+[['bg','Bônus por gol'],['bw','Bônus por vitória']].map(([k,n])=>'<label>'+n+'<select onchange="set26(\''+k+'\',Number(this.value))">'+[0,1,2,3].map(v=>'<option value="'+v+'" '+(o[k]===v?'selected':'')+'>'+exactMoney057(v)+'</option>').join('')+'</select></label>').join('')+'</div></div><div class="renewaction057"><p>Estimativa de aceitação: <b>'+score+'%</b></p><p>Caixa disponível: '+exactMoney057(fm.cash)+'</p><button class="primary" '+(o.done?'disabled':'')+' onclick="send26()">Enviar proposta</button><button class="danger26" onclick="release26()">Rescindir · multa '+exactMoney057(Math.round(p.wage*Math.max(0,p.term7)*12/38*.5))+'</button>'+(o.msg?'<p role="status">'+esc(o.msg.replace('por rodada','por mês'))+'</p>':'')+'</div></div></section>'
};
function rivalFree057(){if(!windowOpen()||!fm.free057?.length)return false;let p=fm.free057[0],teams=fm.teams.filter(t=>t.id!==fm.club&&t.players.length<29).sort((a,b)=>a.players.length-b.players.length);if(!teams.length)return false;let t=teams[0];fm.free057.shift();p.term7=114;p.morale7=76;delete p.bon26;delete p.release057;t.players.push(p);worldNews13(p.name+' acertou com '+t.name+' como agente livre.','mercado');return true}
