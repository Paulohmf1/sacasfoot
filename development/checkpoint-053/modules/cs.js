// 0.53: decisões contextualizadas pela situação real do round.
function csOrders53(m,planted){
 const ct=csSideRound15(m)===1;
 if(planted)return ct?[
  ['Desarmar com cobertura','Um jogador tenta desarmar; os demais cobrem.'],
  ['Retomada em dupla','Dois jogadores avançam para a C4; os outros cobrem.'],
  ['Priorizar kit','Prioriza um CT com kit próximo o bastante para desarmar.']
 ]:[
  ['Cruzar fogo','Defende a C4 em posições próximas e distribuídas.'],
  ['Segurar posições','Conserva posições próximas da C4 enquanto cobre o objetivo.'],
  ['Recuar e proteger','Busca posições mais afastadas da C4, com cobertura.']
 ];
 return ct?[
  ['Reforçar A','Reposiciona dois defensores em A.'],['Cobrir meio','Reposiciona dois defensores no meio.'],['Reforçar B','Reposiciona dois defensores em B.']
 ]:[
  ['Executar A','A C4 e a equipe mudam o objetivo para A.'],['Controlar meio','Suporte disputa o meio; o portador preserva o objetivo da C4.'],['Executar B','A C4 e a equipe mudam o objetivo para B.']
 ];
}
function pickRetaker53(guards,position,bomb,loadout,defuser,order,fuse){
 if(guards.includes(defuser))return defuser;
 const sorted=[...guards].sort((a,b)=>dist53(position(a),bomb)-dist53(position(b),bomb));
 if(order===2&&sorted.length){
  const first=sorted[0],k=sorted.find(i=>loadout[i]?.kitDefuse&&dist53(position(i),bomb)<=dist53(position(first),bomb)+50&&dist53(position(i),bomb)/10+5<(fuse??40));
  if(k!=null)return k;
 }
 return sorted[0]??null;
}
function dist53(a,b){return Math.hypot(a[0]-b[0],a[1]-b[1])}
function postRadius53(order){return order===2?70:order===0?40:32}
const oldIntervene53=esIntervene;
esIntervene=function(i){
 const m=es?.match,v=m&&live50.get(m);
 if(es?.mode!=='cs'||!m?.cs15||!v)return oldIntervene53.apply(this,arguments);
 if(!m.window||!esFollow||v.result||!ix7(i,3))return;
 const planted=v.fuse!=null,order=csOrders53(m,planted)[i][0];
 clearTimeout(esTimer);
 m.window=false;
 if(planted)m.postOrder53=i;else m.command=i;
 (m.orderLog53||(m.orderLog53=[])).push({at:v.elapsed,planted,side:csSideRound15(m),order});
 logEs10(m,'Treinador · '+order);
 const f=esFollow;esFollow=null;f();
};
const oldPanel53=esIntervenePanel10;
esIntervenePanel10=function(mode,m){
 if(mode!=='cs'||!m?.cs15)return oldPanel53.apply(this,arguments);
 const v=live50.get(m),planted=v?.fuse!=null,orders=csOrders53(m,planted);
 if(!m.window){const a=m.orderLog53?.at(-1);return '<p class="statusline">'+(a?'Ordem enviada · '+esc(a.order):'Acompanhando a jogada')+'</p>'}
 const d=m.cs15,kit=d.loadout[0].filter((p,i)=>p.kitDefuse&&!m.dead[0].includes(i)).length;
 return '<section class="call53"><div class="call53-top"><strong>'+(planted?'C4 plantada · decisão de '+(csSideRound15(m)?'retomada':'proteção'):'Decisão de posicionamento')+'</strong><span>'+m.alive[0]+' × '+m.alive[1]+' vivos'+(planted?' · '+v.fuse+'s de C4':'')+(csSideRound15(m)?' · '+kit+' kit(s) vivo(s)':'')+'</span></div><div class="decision9">'+orders.map(([n,h],i)=>'<button onclick="esIntervene('+i+')"><b>'+esc(n)+'</b><small>'+esc(h)+'</small></button>').join('')+'</div></section>';
};
