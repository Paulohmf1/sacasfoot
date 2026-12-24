"""Checkpoint 0.70.0 — aplica sobre a 0.69.0 (arquivos atuais do repositório).
Uso: python3 build.py [base] [saida]. Sem argumentos: base = raiz do repositório, saída = ./output."""
from pathlib import Path
import sys
d=Path(__file__).resolve().parent
base=Path(sys.argv[1]) if len(sys.argv)>1 else d.parents[1]
out=Path(sys.argv[2]) if len(sys.argv)>2 else d/'output'
js=(d/'modules/router070.js').read_text();css=(d/'modules/style070.css').read_text()
def rep(s,a,b,n=1):
  assert s.count(a)==n,(a[:60],s.count(a));return s.replace(a,b)
for rel in ['app/index.html','channel-preview/football/game.html']:
  s=(base/rel).read_text()
  assert '0.70.0' not in s,'base já é 0.70'
  # Causa raiz do vazamento: o ternário de fallback de fmDraw() injetava treino antigo, histórico e saves em qualquer aba desconhecida.
  s=rep(s,"ft==='Base'||ft==='Comissão'||ft==='Calendário'?'':`${planInfo()}","ft!=='Gestão'?'':`${planInfo()}")
  # Da Base ao Topo: Copa Intercontinental contra clube do outro continente; nome do adversário e do clube gravados na temporada.
  s=rep(s,"let candidates=p.mode==='fm'?opponents.filter(j=>(j<8)===(p.team<8)):opponents;","let candidates=p.mode==='fm'?opponents.filter(j=>e===3?(j<8)!==(p.team<8):(j<8)===(p.team<8)):opponents;")
  s=rep(s,"let x=qSimMatch11(p,candidates[(g+e+year)%candidates.length],e,choice);games.push(x);","let x=qSimMatch11(p,candidates[(g+e+year)%candidates.length],e,choice);x.oppName070=c.teams()[x.opp];games.push(x);")
  s=rep(s,"let rec={age:p.age,team:p.team,ov:","let rec={age:p.age,team:p.team,teamName070:c.teams()[p.team],ov:")
  s=rep(s,"r.events.map(e=>qEvent11(p,e))","r.events.map(e=>qEvent11(p,e,r))",2)
  # Panorama de gestão mostrava 71.69999999999999
  s=rep(s,"metric6('Salários mensais do elenco',income()-budget())","metric6('Salários mensais do elenco',money27(income()-budget()))")
  # Link oficial na Cloudflare Pages (decisão de Paulo, 24/12): backup online e ranking também nesse endereço.
  s=rep(s,"function online7(){return location.protocol==='https:'&&location.hostname==='sacas-play.smallsquirrel6.chatgpt.site'}","function online7(){return location.protocol==='https:'&&(location.hostname==='sacas-play.smallsquirrel6.chatgpt.site'||location.hostname==='tadesacas.pages.dev'||location.hostname.endsWith('.tadesacas.pages.dev'))}")
  s=s.replace('0.69.0','0.70.0')
  i=s.rfind('</body>');assert i>0
  s=s[:i]+'<style>'+css+'</style><script>'+js+'</script>'+s[i:]
  p=out/rel;p.parent.mkdir(parents=True,exist_ok=True);p.write_text(s);print(rel,len(s))
