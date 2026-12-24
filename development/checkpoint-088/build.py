"""Checkpoint 0.88.0 — site: página inicial reorganizada e downloads diretos. Base: 0.87."""
from pathlib import Path
import sys
d=Path(__file__).resolve().parent
base=Path(sys.argv[1]) if len(sys.argv)>1 else d.parents[1]
out=Path(sys.argv[2]) if len(sys.argv)>2 else d/'output'
js=(d/'modules/home088.js').read_text();css=(d/'modules/style088.css').read_text()
for rel in ['app/index.html','channel-preview/football/game.html']:
  s=(base/rel).read_text();assert 'home088' not in s and '0.87.0' in s
  s=s.replace('0.87.0','0.88.0').replace('0.88.0 experimental','0.88.0')
  s=s.replace("s.replace('0.87.0'","s.replace('0.87.0'")
  i=s.rfind('</body>');s=s[:i]+'<style>'+css+'</style><script>/* home088 */'+js+'</script>'+s[i:]
  p=out/rel;p.parent.mkdir(parents=True,exist_ok=True);p.write_text(s);print(rel,len(s))
