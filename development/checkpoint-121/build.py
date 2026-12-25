"""Checkpoint 1.2.1 — Leilão: pedidos do Paulo (25/12 03:46). Re-embute checkpoint-110/modules/leilao110.js + lei110.css. Base: 1.2.0."""
from pathlib import Path
import sys
d=Path(__file__).resolve().parent;M=d.parent/'checkpoint-110/modules'
base=Path(sys.argv[1]);out=Path(sys.argv[2]) if len(sys.argv)>2 else d/'output'
for rel in ['app/index.html','channel-preview/football/game.html']:
  s=(base/rel).read_text();assert '1.2.0' in s
  a=s.index('<script>/* leilao110 */');b=s.index('</style>',s.index('</script>',a))+8
  s=s[:a]+'<script>/* leilao110 */'+(M/'leilao110.js').read_text()+'</script><style>'+(M/'lei110.css').read_text()+'</style>'+s[b:]
  s=s.replace('1.2.0','1.2.1')
  p=out/rel;p.parent.mkdir(parents=True,exist_ok=True);p.write_text(s);print(rel,len(s))
