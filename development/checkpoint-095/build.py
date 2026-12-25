"""Checkpoint 0.95.0 — Placar Perfeito: quadro tático redesenhado (posições fixas por formação, marcações do campo) e configuração alinhada. Base: 0.94."""
from pathlib import Path
import sys
d=Path(__file__).resolve().parent;c90=d.parent/'checkpoint-090'
base=Path(sys.argv[1]) if len(sys.argv)>1 else d.parents[1]
out=Path(sys.argv[2]) if len(sys.argv)>2 else d/'output'
css=(d.parent/'checkpoint-089/modules/style089.css').read_text()+(c90/'modules/style090.css').read_text()
js='const PP90={wc:'+(c90/'modules/wc089.json').read_text()+',cl:'+(c90/'modules/clubs090.json').read_text()+'};\n'+(c90/'modules/placar090.js').read_text()
for rel in ['app/index.html','channel-preview/football/game.html']:
  s=(base/rel).read_text();assert '0.94.0' in s, 'use a 0.94 como base'
  a=s.index('<script>/* placar090 */');b=s.index('</script>',a)+9
  s=s[:a]+'<script>/* placar090 */'+js+'</script>'+s[b:]
  a=s.index('.g089{max-width:1280px');a=s.rindex('<style>',0,a);b=s.index('</style>',a)+8
  s=s[:a]+'<style>'+css+'</style>'+s[b:]
  s=s.replace('0.94.0','0.95.0')
  p=out/rel;p.parent.mkdir(parents=True,exist_ok=True);p.write_text(s);print(rel,len(s))
