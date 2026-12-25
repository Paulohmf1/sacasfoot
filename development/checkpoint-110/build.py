"""Checkpoint 1.1.0 — Leilão refeito (mecânica do 100pracada, visual Tá de Sacas): leilão ao vivo, mercado com multileilão, escalação e campeonato ao vivo. Base: 1.0.0."""
from pathlib import Path
import sys
d=Path(__file__).resolve().parent
base=Path(sys.argv[1]) if len(sys.argv)>1 else d.parents[1]
out=Path(sys.argv[2]) if len(sys.argv)>2 else d/'output'
MODS=['sf110','cs110']
for rel in ['app/index.html','channel-preview/football/game.html']:
  s=(base/rel).read_text();assert '1.0.0' in s and 'leilao110' not in s, 'use a 1.0.0 como base'
  a0=s.index('<script>/* leilao100 */');b0=s.index('</script>',a0)+9
  s=s[:a0]+'<script>window.PHOTOS110='+(d/'modules/photos110.json').read_text()+';</script><script>/* leilao110 */'+(d/'modules/leilao110.js').read_text()+'</script><style>'+(d/'modules/lei110.css').read_text()+'</style>'+s[b0:]
  s=s.replace('1.0.0','1.1.0')
  add=''
  for m in MODS:
    js=d/'modules'/(m+'.js')
    if not js.exists():continue
    css=d/'modules'/(m+'.css');add+=('<style>'+css.read_text()+'</style>' if css.exists() else '')+'<script>/* '+m+' */'+js.read_text()+'</script>'
  s=s.replace('</body>',add+'</body>')
  p=out/rel;p.parent.mkdir(parents=True,exist_ok=True);p.write_text(s);print(rel,len(s))
