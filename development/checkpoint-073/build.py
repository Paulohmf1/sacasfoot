"""Checkpoint 0.73.0 — Sacasfoot: Centro de Treinamento. Base: repositório (0.72)."""
from pathlib import Path
import sys
d=Path(__file__).resolve().parent
base=Path(sys.argv[1]) if len(sys.argv)>1 else d.parents[1]
out=Path(sys.argv[2]) if len(sys.argv)>2 else d/'output'
js=(d/'modules/training073.js').read_text();css=(d/'modules/style073.css').read_text()
for rel in ['app/index.html','channel-preview/football/game.html']:
  s=(base/rel).read_text();assert 'trainingCenter073' not in s and '0.72.0' in s
  s=s.replace('0.72.0','0.73.0')
  i=s.rfind('</body>');s=s[:i]+'<style>'+css+'</style><script>'+js+'</script>'+s[i:]
  p=out/rel;p.parent.mkdir(parents=True,exist_ok=True);p.write_text(s);print(rel,len(s))
