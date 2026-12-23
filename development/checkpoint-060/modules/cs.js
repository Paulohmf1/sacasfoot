/* 0.60: transparent qualification path, based on the same circuit planner used on entry. */
if(typeof V35!=='undefined'&&V35['Calendário']){
 const calendarCS060=V35['Calendário'];
 V35['Calendário']=function(){
  let html=calendarCS060();if(!is055()||es.t28)return html;
  let k=circ28().next,e=S055[k];if(!e)return html;
  let plan=eventPlan055(k),rank=table28().findIndex(x=>x.i===es.team)+1,group=plan.groups.findIndex(g=>g.includes(es.team)),direct=plan.direct.includes(es.team);
  let status=direct?'Vaga direta':group>=0?'Qualificatória '+(group+1):'Fora da zona de classificação';
  return '<section class="c35 circuit055"><div class="ch35"><h3>Próximo compromisso · '+esc(e.name)+'</h3></div><p><b>'+status+'</b> · '+rank+'º no ranking do jogo</p><small>'+plan.direct.length+' vagas diretas · '+plan.groups.length+' grupos classificatórios. A projeção muda com o ranking antes da inscrição; formato adaptado.</small><details><summary>Ver equipes com vaga direta</summary><p>'+plan.direct.map(i=>esc(es.rosters[i].name)).join(' · ')+'</p></details>'+(group>=0?'<details><summary>Adversários da sua classificatória</summary><p>'+plan.groups[group].filter(i=>i!==es.team).map(i=>esc(es.rosters[i].name)).join(' · ')+'</p></details>':'')+'</section>'+html;
 };
}
