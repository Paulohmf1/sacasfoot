"""Checkpoint 0.79.0 — Sacasfoot: mundo, premiação, transfer ban. Base: repositório (0.78)."""
from pathlib import Path
import sys
d=Path(__file__).resolve().parent
base=Path(sys.argv[1]) if len(sys.argv)>1 else d.parents[1]
out=Path(sys.argv[2]) if len(sys.argv)>2 else d/'output'
js=(d/'modules/world079.js').read_text();css=(d/'modules/style079.css').read_text()
for rel in ['app/index.html','channel-preview/football/game.html']:
  s=(base/rel).read_text();assert 'world079' not in s and '0.78.0' in s
  s=s.replace("' (liga simulada).','base')","' · Brasileirão Sub-20.','base')")
  s=s.replace('0.78.0','0.79.0')
  i=s.rfind('</body>');s=s[:i]+'<style>'+css+'</style><script>/* world079 */'+js+'</script>'+s[i:]
  p=out/rel;p.parent.mkdir(parents=True,exist_ok=True);p.write_text(s);print(rel,len(s))
