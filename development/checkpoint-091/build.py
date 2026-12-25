"""Checkpoint 0.91.0 — artes próprias no Placar Perfeito e página inicial refeita. Base: 0.90."""
from pathlib import Path
import sys
d=Path(__file__).resolve().parent;c90=d.parent/'checkpoint-090'
base=Path(sys.argv[1]) if len(sys.argv)>1 else d.parents[1]
out=Path(sys.argv[2]) if len(sys.argv)>2 else d/'output'
js='const PP90={wc:'+(c90/'modules/wc089.json').read_text()+',cl:'+(c90/'modules/clubs090.json').read_text()+'};\n'+(c90/'modules/placar090.js').read_text()
css=(d.parent/'checkpoint-089/modules/style089.css').read_text()+(c90/'modules/style090.css').read_text()
for rel in ['app/index.html','channel-preview/football/game.html']:
  s=(base/rel).read_text();assert "home091" not in s and "0.90.0" in s, "use a 0.90 como base (git show) "
  a=s.index('<script>/* placar090 */');b=s.index('</script>',a)+9
  s=s[:a]+'<script>/* placar090 */'+js+'</script>'+s[b:]
  a=s.index('.g089{max-width:1280px');a=s.rindex('<style>',0,a);b=s.index('</style>',a)+8
  s=s[:a]+'<style>'+css+'</style>'+s[b:]
  s=s.replace('0.90.0','0.91.0')
  s=s.replace('</body>','<style>'+(d/'modules/home091.css').read_text()+'</style><script>/* home091 */'+(d/'modules/home091.js').read_text()+'</script></body>')
  p=out/rel;p.parent.mkdir(parents=True,exist_ok=True);p.write_text(s);print(rel,len(s))
