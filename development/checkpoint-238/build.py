"""Uso: build.py <app/index.html base> <saída> <versão antiga> <versão nova>. Depois rode development/exe.py."""
from pathlib import Path
import sys
d=Path(__file__).resolve().parent;src,out,old,V=sys.argv[1:5];s=Path(src).read_text()
def sub(a,b,n=1):
  global s
  assert s.count(a)==n,(s.count(a),a);s=s.replace(a,b)
# ranking: peso de cada torneio da janela, e só conta o torneio em andamento quando ele termina
sub("if(V.done[k])continue;V.done[k]=1;const ev=k.split('|')[1],w=CIRC28.find(c=>c[0]===ev)?.[1]||1","const ev=k.split('|')[1];if(V.done[k]||es.t28&&CIRC28[es.t28.ev]?.[0]===ev)continue;V.done[k]=1;const w=window.peso238?.(ev)||CIRC28.find(c=>c[0]===ev)?.[1]||1")
sub("Math.round(CIRC28[previous.event][2]*(prize28(place)?.[3]||0))","Math.round((window.pool238?.(previous,i)??CIRC28[previous.event][2])*(prize28(place)?.[3]||0))")
# meta de torneios: o circuito de acesso não serve para quem é cobrado nos grandes
sub("const n=H.filter(y=>y.place<=x.tgt).length;return [n>=x.n","const n=H.filter(y=>y.place<=x.tgt&&!(y.b238&&x.tgt<16)).length;return [n>=x.n")
# próximo passo: escolher o torneio vem antes de tudo
sub(" const nm=E(short(ev(k).name)),info=(ev(k).kind==='major'?'32 equipes':'16 equipes')+"," if(window.need238?.())return {l:es.season===1?'Próxima janela do calendário':'Etapa '+(k+1)+' da temporada',t:'Escolha o próximo torneio',s:opt238(k).map(o=>E(o.n)).join(', ').replace(/, ([^,]*)$/,' ou $1')+'.',b:['Ver os torneios',go('Semana')]};\n const nm=E(short(ev(k).name)),info=(ev(k).kind==='major'?'32 equipes':ev(k).kind==='regional'?'Circuito de acesso':'16 equipes')+")
sub(" if(w.rep?.open){i=2;m=vReport()}else if(pend47())"," if(w.rep?.open){i=2;m=vReport()}else if(window.need238?.()||es.tc238&&window.can238?.())return page200('wk2 pk238','<div class=\"wm2\">'+vNote()+vPick238()+'</div>');else if(pend47())")
sub("<h1>Semana '+Math.min(w.n,Math.max(1,n))+' de '+w.n+'</h1>'","<h1>'+(w.rep?.open?'Resumo da semana':(w.prep>1?'Faltam '+w.prep+' semanas':'Falta 1 semana')+' para '+E(art238(ev(circ28().next).name)))+'</h1>'")
# plano: já vem montado pela comissão; o jogador só troca o que quiser
sub("function vPlan(){const w=W(),o=es.csOrg15,pl=w.plan,","function vPlan(){const w=W(),o=es.csOrg15,ak=es.season+':'+circ28().next+':'+w.prep;if(w.au238!==ak){w.au238=ak;if(!w.plan.length)w.plan=K.preset('rec');w.sl=0}const pl=w.plan,")
sub("<h2>Plano da semana</h2><div class=\"pr2\"><span>Plano pronto:</span>'+pre+'</div></div>","<h2>Plano da semana</h2><div class=\"pr2\"><span>Outros planos:</span>'+pre+'</div></div><p class=\"hint238\">A comissão já montou este plano. Jogue assim ou troque o que quiser na lista de baixo.</p>")
# plano, previsão e botão ficam juntos no alto; a lista de atividades vem depois
sub("'</div><div class=\"ac47 acs2\">'+acts+'</div></section><section class=\"bx2 pv2\"><div class=\"bh2\"><h2>Como o time deve terminar a semana</h2></div>'","'</div><div class=\"pv238\"><small>Como o time deve terminar a semana</small>'")
sub("b('Deixar com a comissão até o torneio','wk200.auto()','sec2'):'')+'</div></section>'","b('Deixar com a comissão até o torneio','wk200.auto()','sec2'):'')+'</div></div></section><section class=\"bx2\"><div class=\"bh2\"><h2>Trocar uma atividade</h2></div><p class=\"hint238\">Toque em uma atividade para colocá-la no dia marcado em amarelo.</p><div class=\"ac47 acs2\">'+acts+'</div></section>'")
sub("'16 equipes: fase suíça (3 vitórias passam, 3 derrotas eliminam) e mata-mata'","ev(k).kind==='regional'?'Quatro séries contra equipes do mesmo nível, sem eliminação':'16 equipes: fase suíça (3 vitórias passam, 3 derrotas eliminam) e mata-mata'")
# lateral, calendário e cabeçalho
sub("'<small>Leitura dos rivais: '+w.anti+' de 3</small></div>'):'')","'<small>Leitura dos rivais: '+w.anti+' de 3</small>'+(window.can238?.()?b('Trocar de torneio','es.tc238=1;esDraw();scrollTo(0,0)','lk2'):'')+'</div>'):'')") if s.count("'<small>Leitura dos rivais: '+w.anti+' de 3</small></div>'):'')")==1 else sub("</p><small>Leitura dos rivais: '+w.anti+' de 3</small></div>'):'')","</p><small>Leitura dos rivais: '+w.anti+' de 3</small>'+(window.can238?.()?b('Trocar de torneio','es.tc238=1;esDraw();scrollTo(0,0)','lk2'):'')+'</div>'):'')")
sub("(ev(i).kind==='major'?'Major':ev(i).kind==='regional'?'Circuito de acesso':'Elite')+' · '+M(x[2])+'</small></div>","(ev(i).kind==='major'?'Major':ev(i).kind==='regional'?'Circuito de acesso':'Tier S')+' · '+M(x[2])+'</small>'+(window.opt238?.(i)?.length>1?'<div class=\"op238\">'+(i<k?(cham238(i).length?'Também teve: '+cham238(i).map(c=>E(sh238(c[0]))+' ('+E(c[1])+')').join(', '):''):'Na mesma janela: '+opt238(i).filter(o=>!o.on).map(o=>E(o.n)).join(', '))+'</div>':'')+'</div>")
sub("ev(k).kind==='regional'?'Divisões por nível no ranking':'12 melhores do ranking e 4 da classificatória'","ev(k).kind==='regional'?'Quem ficou fora dos grandes, em divisões por nível':'12 convidados pelo ranking e 4 da classificatória'")
sub("<small>Temporada '+year()+' · '+rk48()+'º no ranking</small>","<small>Temporada '+year()+' · '+rk48()+'º no ranking'+(window.tier238&&is055()?' · Tier '+tier238():'')+'</small>")
sub("const ACC={in:'Vaga garantida pelo ranking'","const ACC={in:'Vaga garantida'")
sub("[['all','Todas'],['1','Tier 1'],['2','Tier 2'],['3','Tier 3']]","[['all','Todas'],['1','Tier S'],['2','Tier A'],['3','Tier B']]",s.count("[['all','Todas'],['1','Tier 1'],['2','Tier 2'],['3','Tier 3']]"))
sub("' · Tier '+tier055(x.rank)+' · '","' · Tier '+' SAB'[tier055(x.rank)]+' · '")
i=s.rindex('</body>');s=s[:i]+'<style>'+(d/'modules/cs238.css').read_text()+'</style><script>'+(d/'modules/cs238.js').read_text()+'</script>\n'+s[i:]
for p in ['content="%s"','Tá de Sacas · %s','"version":"%s"','Versão %s ·']:s=s.replace(p%old,p%V)
assert 'sacas-versao" content="'+V+'"' in s
Path(out).write_text(s);print(out,len(s))
