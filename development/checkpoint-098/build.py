"""Checkpoint 0.98.0 — Sacasfoot: elenco do jogador nunca abaixo de 18 (contratos que vencem); economia conferida em 5 temporadas. CS Manager: sua divisão e próximo evento destacados no calendário; emblema quando o logo não carrega. Base: 0.97."""
from pathlib import Path
import sys
d=Path(__file__).resolve().parent
base=Path(sys.argv[1]) if len(sys.argv)>1 else d.parents[1]
out=Path(sys.argv[2]) if len(sys.argv)>2 else d/'output'
for rel in ['app/index.html','channel-preview/football/game.html']:
  s=(base/rel).read_text();assert '0.97.0' in s and 'sf098' not in s, 'use a 0.97 como base'
  s=s.replace('0.97.0','0.98.0')
  add=''.join(('<style>'+(d/'modules'/(m+'.css')).read_text()+'</style>' if (d/'modules'/(m+'.css')).exists() else '')+'<script>/* '+m+' */'+(d/'modules'/(m+'.js')).read_text()+'</script>' for m in ['sf098','cs098'])
  s=s.replace('</body>',add+'</body>')
  p=out/rel;p.parent.mkdir(parents=True,exist_ok=True);p.write_text(s);print(rel,len(s))
