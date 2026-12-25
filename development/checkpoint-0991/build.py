"""Checkpoint 0.99.1 — Leilão vira minigame próprio (por liga, elencos atuais); Placar Perfeito sem o leilão e com arte de campanha perfeita (V/E/D). Base: 0.99."""
from pathlib import Path
import sys
d=Path(__file__).resolve().parent;c90=d.parent/'checkpoint-090'
base=Path(sys.argv[1]) if len(sys.argv)>1 else d.parents[1]
out=Path(sys.argv[2]) if len(sys.argv)>2 else d/'output'
js='const PP90={wc:'+(d.parent/'checkpoint-097/modules/wc097.json').read_text()+',cl:'+(c90/'modules/clubs090.json').read_text()+'};\n'+(c90/'modules/placar090.js').read_text()
css=(d.parent/'checkpoint-089/modules/style089.css').read_text()+(c90/'modules/style090.css').read_text()
for rel in ['app/index.html','channel-preview/football/game.html']:
  s=(base/rel).read_text();assert '0.99.0' in s and 'leilao100' not in s, 'use a 0.99 como base'
  a=s.index('<script>/* placar090 */');b=s.index('</script>',a)+9
  s=s[:a]+'<script>/* placar090 */'+js+'</script>'+s[b:]
  a=s.index('.g089{max-width:1280px');a=s.rindex('<style>',0,a);b=s.index('</style>',a)+8
  s=s[:a]+'<style>'+css+'</style>'+s[b:]
  s=s.replace('0.99.0','0.99.1')
  s=s.replace('</body>','<style>'+(d/'modules/leilao100.css').read_text()+'</style><script>/* leilao100 */'+(d/'modules/leilao100.js').read_text()+'</script></body>')
  p=out/rel;p.parent.mkdir(parents=True,exist_ok=True);p.write_text(s);print(rel,len(s))
