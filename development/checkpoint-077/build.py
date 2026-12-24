"""Checkpoint 0.77.0 — Sacasfoot: coletiva 2, arte das notícias, base. Base: repositório (0.76)."""
from pathlib import Path
import sys
d=Path(__file__).resolve().parent
base=Path(sys.argv[1]) if len(sys.argv)>1 else d.parents[1]
out=Path(sys.argv[2]) if len(sys.argv)>2 else d/'output'
js=(d/'modules/media077.js').read_text();css=(d/'modules/style077.css').read_text()
def rep(s,a,b,n=1):
  assert s.count(a)==n,(a[:70],s.count(a));return s.replace(a,b)
for rel in ['app/index.html','channel-preview/football/game.html']:
  s=(base/rel).read_text();assert 'media077' not in s and '0.76.0' in s
  s=rep(s,"worldNews13('Copinha simulada: '+champion+' é campeão da edição da carreira.','base');","{const fin=stages.at(-1)[0],lo=fin.winner===fin.a?fin.b:fin.a;worldNews13(champion+' conquista a Copa São Paulo de Futebol Júnior ao vencer o '+lo+' por '+Math.max(fin.x,fin.z)+' a '+Math.min(fin.x,fin.z)+(fin.pens?' (nos pênaltis)':'')+' na final','base')}")
  s=rep(s,"foi observado pela comissão no ciclo da Copinha.","se destacou na Copa São Paulo e entrou no radar da comissão.")
  s=s.replace('0.76.0','0.77.0')
  i=s.rfind('</body>');s=s[:i]+'<style>'+css+'</style><script>/* media077 */'+js+'</script>'+s[i:]
  p=out/rel;p.parent.mkdir(parents=True,exist_ok=True);p.write_text(s);print(rel,len(s))
