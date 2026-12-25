"""Checkpoint 0.89.0 — minigame Seleção dos Sonhos (7 a 0 / 8 a 0) com elencos das Copas 1950–2026. Base: 0.88."""
from pathlib import Path
import sys
d=Path(__file__).resolve().parent
base=Path(sys.argv[1]) if len(sys.argv)>1 else d.parents[1]
out=Path(sys.argv[2]) if len(sys.argv)>2 else d/'output'
js='const S89DATA='+(d/'modules/wc089.json').read_text()+';\n'+(d/'modules/sonhos089.js').read_text();css=(d/'modules/style089.css').read_text()
for rel in ['app/index.html','channel-preview/football/game.html']:
  s=(base/rel).read_text();assert 'sonhos089' not in s and '0.88.0' in s
  s=s.replace('0.88.0','0.89.0')
  i=s.rfind('</body>');s=s[:i]+'<style>'+css+'</style><script>/* sonhos089 */'+js+'</script>'+s[i:]
  p=out/rel;p.parent.mkdir(parents=True,exist_ok=True);p.write_text(s);print(rel,len(s))
