"""Checkpoint 1.2.0 — Sacasfoot (fotos do Commons em todo o jogo) + CS (leitura do round). Base: 1.1.0."""
from pathlib import Path
import sys
d=Path(__file__).resolve().parent
base=Path(sys.argv[1]);out=Path(sys.argv[2]) if len(sys.argv)>2 else d/'output'
P=(d.parent/'checkpoint-110/modules/photos110.json').read_text()
for rel in ['app/index.html','channel-preview/football/game.html']:
  s=(base/rel).read_text();assert '1.1.0' in s and 'sf120' not in s
  a=s.index('<script>window.PHOTOS110=');b=s.index('</script>',a)+9;s=s[:a]+'<script>window.PHOTOS110='+P+';</script>'+s[b:]
  s=s.replace('1.1.0','1.2.0')
  add='<script>/* sf120 */'+(d/'modules/sf120.js').read_text()+'</script>'
  if 'arena50' in s: add+='<script>/* cs120 */'+(d/'modules/cs120.js').read_text()+'</script>'
  s=s.replace('</body>',add+'</body>')
  p=out/rel;p.parent.mkdir(parents=True,exist_ok=True);p.write_text(s);print(rel,len(s))
