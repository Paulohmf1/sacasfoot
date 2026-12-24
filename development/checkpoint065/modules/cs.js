/* 0.65 — regional feeder groups in the existing circuit. Real event names, adapted game brackets. */
const plan065base=eventPlan055;
function regionalField065(k,user=es.team){
 let ranked=table28().map(x=>x.i);if(!ranked.slice(12).includes(user))return null;
 let eligible=ranked.slice(12),reg=region055(es.rosters[user]),same=eligible.filter(i=>region055(es.rosters[i])===reg),idx=same.indexOf(user);
 let band=Math.floor(idx/16),field=same.slice(band*16,band*16+16);
 if(field.length<16)for(const i of same.slice().sort((a,b)=>Math.abs(same.indexOf(a)-idx)-Math.abs(same.indexOf(b)-idx)))if(field.length<16&&!field.includes(i))field.push(i);
 if(field.length<16)for(const i of eligible.slice().sort((a,b)=>Math.abs(ranked.indexOf(a)-ranked.indexOf(user))-Math.abs(ranked.indexOf(b)-ranked.indexOf(user))))if(field.length<16&&!field.includes(i))field.push(i);
 return {field:ranked.filter(i=>field.includes(i)),reg,band:band+1,cross:field.some(i=>region055(es.rosters[i])!==reg)};
}
eventPlan055=function(k){let e=S055[k];if(e?.kind==='regional'&&is055()){let d=regionalField065(k);if(d&&d.field.length===16)return {direct:d.field,groups:[],division:d}}return plan065base(k)};
const make065=makeEvent055;makeEvent055=function(k,field,user=es.team){let T=make065(k,field,user);if(S055[k]?.kind==='regional'&&field.includes(user)){let d=regionalField065(k,user);if(d){T.regional065={region:d.reg,band:d.band,cross:d.cross};T.name+=' · divisão '+d.band+(d.cross?' (mista)':'')}}return T};
if(typeof V35!=='undefined'&&V35['Calendário']){const calendar065=V35['Calendário'];V35['Calendário']=function(){let h=calendar065();if(!is055())return h;let k=circ28().next,d=S055[k]?.kind==='regional'?regionalField065(k):null;if(!d)return h;let name={europe:'Europa',americas:'Américas',asia:'Ásia e Oceania'}[d.reg]||'Internacional';return '<section class="panel circuit065"><small>Circuito de acesso</small><h3>'+name+' · divisão '+d.band+'</h3><p>Vaga na etapa regional garantida pelo seu nível no ranking do jogo. Ganhe pontos para disputar eventos de maior porte.</p><p>'+d.field.length+' equipes · '+(d.cross?'chave mista para completar 16 vagas':'chave regional')+' · formato adaptado, não inscrição oficial.</p></section>'+h}};
