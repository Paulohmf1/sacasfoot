"""Checkpoint 0.78.0 — Sacasfoot: mercado em cartas e negociação de contratos. Base: repositório (0.77)."""
from pathlib import Path
import sys
d=Path(__file__).resolve().parent
base=Path(sys.argv[1]) if len(sys.argv)>1 else d.parents[1]
out=Path(sys.argv[2]) if len(sys.argv)>2 else d/'output'
js=(d/'modules/market078.js').read_text();css=(d/'modules/style078.css').read_text()
for rel in ['app/index.html','channel-preview/football/game.html']:
  s=(base/rel).read_text();assert 'market078' not in s and '0.77.0' in s
  s=s.replace('0.77.0','0.78.0')
  i=s.rfind('</body>');s=s[:i]+'<style>'+css+'</style><script>/* market078 */'+js+'</script>'+s[i:]
  p=out/rel;p.parent.mkdir(parents=True,exist_ok=True);p.write_text(s);print(rel,len(s))
