"""Checkpoint 0.75.0 — Sacasfoot: fotos. Base: repositório (0.74)."""
from pathlib import Path
import sys,json
d=Path(__file__).resolve().parent
base=Path(sys.argv[1]) if len(sys.argv)>1 else d.parents[1]
out=Path(sys.argv[2]) if len(sys.argv)>2 else d/'output'
css=(d/'modules/style075.css').read_text()
js='const PHOTO075='+(d/'modules/photos075.json').read_text()+';\n'+(d/'modules/photos075.js').read_text()
for rel in ['app/index.html','channel-preview/football/game.html']:
  s=(base/rel).read_text();assert 'PHOTO075' not in s and '0.74.0' in s
  s=s.replace('0.74.0','0.75.0')
  i=s.rfind('</body>');s=s[:i]+'<style>'+css+'</style><script>'+js+'</script>'+s[i:]
  p=out/rel;p.parent.mkdir(parents=True,exist_ok=True);p.write_text(s);print(rel,len(s))
