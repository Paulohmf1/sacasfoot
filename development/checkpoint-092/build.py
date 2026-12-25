"""Checkpoint 0.92.0 — navegação no topo (sem menu lateral nem barra fixa) e conteúdo centralizado. Base: 0.91."""
from pathlib import Path
import sys
d=Path(__file__).resolve().parent
base=Path(sys.argv[1]) if len(sys.argv)>1 else d.parents[1]
out=Path(sys.argv[2]) if len(sys.argv)>2 else d/'output'
for rel in ['app/index.html','channel-preview/football/game.html']:
  s=(base/rel).read_text();assert 'top092' not in s and '0.91.0' in s
  s=s.replace('0.91.0','0.92.0')
  s=s.replace('</body>','<style>'+(d/'modules/top092.css').read_text()+'</style><script>/* top092 */'+(d/'modules/top092.js').read_text()+'</script></body>')
  p=out/rel;p.parent.mkdir(parents=True,exist_ok=True);p.write_text(s);print(rel,len(s))
