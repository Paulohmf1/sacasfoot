"""Checkpoint 0.82.0 — Sacasfoot: aba Táticas e fotos Wikimedia. Base: 0.81."""
from pathlib import Path
import sys
d=Path(__file__).resolve().parent
base=Path(sys.argv[1]) if len(sys.argv)>1 else d.parents[1]
out=Path(sys.argv[2]) if len(sys.argv)>2 else d/'output'
js='const WIKI082='+(d/'modules/wiki082.json').read_text()+';\n'+(d/'modules/photos082.js').read_text()+'\n'+(d/'modules/tactics082.js').read_text();css=(d/'modules/style082.css').read_text()
def rep(s,a,b,n=None):
  c=s.count(a);assert c>=1 and (n is None or c==n),(a[:70],c);return s.replace(a,b)
for rel in ['app/index.html','channel-preview/football/game.html']:
  s=(base/rel).read_text();assert 'tactics082' not in s and '0.81.0' in s
  s=s.replace('0.81.0','0.82.0')
  i=s.rfind('</body>');s=s[:i]+'<style>'+css+'</style><script>/* tactics082 */'+js+'</script>'+s[i:]
  p=out/rel;p.parent.mkdir(parents=True,exist_ok=True);p.write_text(s);print(rel,len(s))
