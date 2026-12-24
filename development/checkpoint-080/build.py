"""Checkpoint 0.80.0 — Sacasfoot: Seleção. Base: repositório (0.79)."""
from pathlib import Path
import sys
d=Path(__file__).resolve().parent
base=Path(sys.argv[1]) if len(sys.argv)>1 else d.parents[1]
out=Path(sys.argv[2]) if len(sys.argv)>2 else d/'output'
js=(d/'modules/nt080.js').read_text();css=(d/'modules/style080.css').read_text()
for rel in ['app/index.html','channel-preview/football/game.html']:
  s=(base/rel).read_text();assert 'nt080' not in s and '0.79.0' in s
  s=s.replace('0.79.0','0.80.0')
  i=s.rfind('</body>');s=s[:i]+'<style>'+css+'</style><script>/* nt080 */'+js+'</script>'+s[i:]
  p=out/rel;p.parent.mkdir(parents=True,exist_ok=True);p.write_text(s);print(rel,len(s))
