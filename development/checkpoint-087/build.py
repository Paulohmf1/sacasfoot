"""Checkpoint 0.87.0 — Sacasfoot: economia corrigida e elenco mínimo. Base: 0.86."""
from pathlib import Path
import sys
d=Path(__file__).resolve().parent
base=Path(sys.argv[1]) if len(sys.argv)>1 else d.parents[1]
out=Path(sys.argv[2]) if len(sys.argv)>2 else d/'output'
js=(d/'modules/eco087.js').read_text()
for rel in ['app/index.html','channel-preview/football/game.html']:
  s=(base/rel).read_text();assert 'eco087' not in s and '0.86.0' in s
  s=s.replace('0.86.0','0.87.0')
  i=s.rfind('</body>');s=s[:i]+'<script>/* eco087 */'+js+'</script>'+s[i:]
  p=out/rel;p.parent.mkdir(parents=True,exist_ok=True);p.write_text(s);print(rel,len(s))
