"""Checkpoint 0.96.0 — Sacasfoot: formação dos rivais conforme elenco e adversário; mercado entre clubes da IA. CS Manager: emblemas próprios para organizações sem logo verificado. Base: 0.95."""
from pathlib import Path
import sys
d=Path(__file__).resolve().parent
base=Path(sys.argv[1]) if len(sys.argv)>1 else d.parents[1]
out=Path(sys.argv[2]) if len(sys.argv)>2 else d/'output'
A="(window.AIF096?AIF096(%s):'4-4-2')"
REP=[("slots40=(f,ai)=>formationSlots056(ai?'4-4-2':f)","slots40=(f,ai)=>formationSlots056(ai?"+A%''+":f)"),
 ("function slotAssignment056(xi,f,ai,usePhysical=true){let S=formationSlots056(ai?'4-4-2':f)","function slotAssignment056(xi,f,ai,usePhysical=true){let S=formationSlots056(ai?"+A%''+":f)"),
 ("let pool=t.players.filter(p=>!(p.until>fm.round)),S=formationSlots056('4-4-2');return assign056(S,pool,tactica","let pool=t.players.filter(p=>!(p.until>fm.round)),S=formationSlots056("+A%'t'+");return assign056(S,pool,tactica"),
 ("if(!m.anchors066){let S=formationSlots056('4-4-2')","if(!m.anchors066){let S=formationSlots056("+A%''+")"),
 ("return m.anchors066[v.id]||formationSlots056('4-4-2')","return m.anchors066[v.id]||formationSlots056("+A%''+")"),
 ("const S=formationSlots056('4-4-2'),pool=t.players.filter(p=>!unava","const S=formationSlots056("+A%'t'+"),pool=t.players.filter(p=>!unava"),
 ("[[a,fm.formation,false],[b,'4-4-2',true]]","[[a,fm.formation,false],[b,"+A%''+",true]]"),
 ("them=opp?ad40(aiXI40(opp),'4-4-2',true):null","them=opp?ad40(aiXI40(opp),"+A%'opp'+",true):null")]
for rel in ['app/index.html','channel-preview/football/game.html']:
  s=(base/rel).read_text();assert ('0.95.0' in s and 'sf096' not in s), 'use a 0.95 como base'
  for a,b in REP:
    n=s.count(a);assert n>=1,(rel,a);s=s.replace(a,b)
  s=s.replace('0.95.0','0.96.0')
  add=''.join('<style>'+(d/'modules'/(m+'.css')).read_text()+'</style><script>/* '+m+' */'+(d/'modules'/(m+'.js')).read_text()+'</script>' for m in ['sf096','cs096'])
  s=s.replace('</body>',add+'</body>')
  p=out/rel;p.parent.mkdir(parents=True,exist_ok=True);p.write_text(s);print(rel,len(s))
