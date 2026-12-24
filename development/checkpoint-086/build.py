"""Checkpoint 0.86.0 — Sacasfoot: revisão de layout, cores e organização. Base: 0.85."""
from pathlib import Path
import sys
d=Path(__file__).resolve().parent
sys.path.insert(0,str(d/'modules'));from recolor086 import recolor
base=Path(sys.argv[1]) if len(sys.argv)>1 else d.parents[1]
out=Path(sys.argv[2]) if len(sys.argv)>2 else d/'output'
js=(d/'modules/fix086.js').read_text();css=(d/'modules/layout086.css').read_text()
for rel in ['app/index.html','channel-preview/football/game.html']:
  s=(base/rel).read_text();assert 'fix086' not in s and '0.85.0' in s
  s=recolor(s)
  s=s.replace('loading="lazy" referrerpolicy="no-referrer" onerror="this.style.display=\\\'none\\\'">','loading="lazy" referrerpolicy="no-referrer" onerror="ini086(this)">')
  s=s.replace('loading="lazy" onerror="this.hidden=true">\';','loading="lazy" onerror="ini086(this)">\';')
  s=s.replace("Liga:['Classificação','Rodada','Desempenho','Brasil']","Liga:['Classificação','Rodada','Desempenho','Outras divisões']").replace("put(e,'Brasil')","put(e,'Outras divisões')")
  s=s.replace('0.85.0','0.86.0')
  i=s.rfind('</body>');s=s[:i]+'<style>'+css+'</style><script>/* fix086 */'+js+'</script>'+s[i:]
  p=out/rel;p.parent.mkdir(parents=True,exist_ok=True);p.write_text(s);print(rel,len(s))
