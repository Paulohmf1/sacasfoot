"""Checkpoint 0.97.0 — Placar Perfeito: posições específicas e Copa 2026 com os 12 grupos simulados. Sacasfoot: funções marcadas no campo, legenda de posição e falso 9 para o meia central. Base: 0.96."""
from pathlib import Path
import sys
d=Path(__file__).resolve().parent;c90=d.parent/'checkpoint-090'
base=Path(sys.argv[1]) if len(sys.argv)>1 else d.parents[1]
out=Path(sys.argv[2]) if len(sys.argv)>2 else d/'output'
WC=c90/'modules/wc089.json';W2=d/'modules/wc097.json'
js='const PP90={wc:'+(W2 if W2.exists() else WC).read_text()+',cl:'+(c90/'modules/clubs090.json').read_text()+'};\n'+(c90/'modules/placar090.js').read_text()
css=(d.parent/'checkpoint-089/modules/style089.css').read_text()+(c90/'modules/style090.css').read_text()
for rel in ['app/index.html','channel-preview/football/game.html']:
  s=(base/rel).read_text();assert '0.96.0' in s and 'sf097' not in s, 'use a 0.96 como base'
  a=s.index('<script>/* placar090 */');b=s.index('</script>',a)+9
  s=s[:a]+'<script>/* placar090 */'+js+'</script>'+s[b:]
  a=s.index('.g089{max-width:1280px');a=s.rindex('<style>',0,a);b=s.index('</style>',a)+8
  s=s[:a]+'<style>'+css+'</style>'+s[b:]
  s=s.replace('0.96.0','0.97.0')
  s=s.replace('</body>','<style>'+(d/'modules/sf097.css').read_text()+'</style><script>/* sf097 */'+(d/'modules/sf097.js').read_text()+'</script></body>')
  p=out/rel;p.parent.mkdir(parents=True,exist_ok=True);p.write_text(s);print(rel,len(s))
