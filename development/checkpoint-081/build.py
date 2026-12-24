"""Checkpoint 0.81.0 — Sacasfoot: correções (24/12). Base: repositório (0.80)."""
from pathlib import Path
import sys
d=Path(__file__).resolve().parent
base=Path(sys.argv[1]) if len(sys.argv)>1 else d.parents[1]
out=Path(sys.argv[2]) if len(sys.argv)>2 else d/'output'
js=(d/'modules/fix081.js').read_text();css=(d/'modules/style081.css').read_text()
def rep(s,a,b,n=None):
  c=s.count(a);assert c>=1 and (n is None or c==n),(a[:70],c);return s.replace(a,b)
for rel in ['app/index.html','channel-preview/football/game.html']:
  s=(base/rel).read_text();assert 'fix081' not in s and '0.80.0' in s
  s=rep(s,"/^#[0-9a-f]{6}$/i.test(k.c1)?k.c1:'#ffc400'","/^#([0-9a-f]{3}){1,2}$/i.test(k.c1)?k.c1:'#ffc400'")
  s=rep(s,"function rgb057(c){let v=/^#[0-9a-f]{6}$/i.test(c)?parseInt(c.slice(1),16):0;","function rgb057(c){if(/^#[0-9a-f]{3}$/i.test(c))c='#'+[...c.slice(1)].map(x=>x+x).join('');let v=/^#[0-9a-f]{6}$/i.test(c)?parseInt(c.slice(1),16):0;")
  s=s.replace('accept="image/png"','accept="image/png,image/jpeg,image/webp"')
  s=s.replace("const KEY='sacas.cinematics52',DURATION=6500","const KEY='sacas.cinematics52',DURATION=9000")
  s=s.replace('0.80.0','0.81.0')
  i=s.rfind('</body>');s=s[:i]+'<style>'+css+'</style><script>/* fix081 */'+js+'</script>'+s[i:]
  p=out/rel;p.parent.mkdir(parents=True,exist_ok=True);p.write_text(s);print(rel,len(s))
