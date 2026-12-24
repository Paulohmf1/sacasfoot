"""Checkpoint 0.76.0 — Sacasfoot: camisa no lugar das iniciais. Base: repositório (0.75)."""
from pathlib import Path
import sys
d=Path(__file__).resolve().parent
base=Path(sys.argv[1]) if len(sys.argv)>1 else d.parents[1]
out=Path(sys.argv[2]) if len(sys.argv)>2 else d/'output'
js=(d/'modules/kit076.js').read_text();css=(d/'modules/style076.css').read_text()
for rel in ['app/index.html','channel-preview/football/game.html']:
  s=(base/rel).read_text();assert 'kit076' not in s and '0.75.0' in s
  s=s.replace('0.75.0','0.76.0')
  i=s.rfind('</body>');s=s[:i]+'<style>'+css+'</style><script>'+js+'</script>'+s[i:]
  p=out/rel;p.parent.mkdir(parents=True,exist_ok=True);p.write_text(s);print(rel,len(s))
