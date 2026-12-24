"""Checkpoint 0.84.0 — Sacasfoot: jogar e criar clube em qualquer liga do mundo. Base: 0.83."""
from pathlib import Path
import sys
d=Path(__file__).resolve().parent
base=Path(sys.argv[1]) if len(sys.argv)>1 else d.parents[1]
out=Path(sys.argv[2]) if len(sys.argv)>2 else d/'output'
js=(d/'modules/world084.js').read_text();css=(d/'modules/style084.css').read_text()
def rep(s,a,b,n=None):
  c=s.count(a);assert c>=1 and (n is None or c==n),(a[:70],c);return s.replace(a,b)
for rel in ['app/index.html','channel-preview/football/game.html']:
  s=(base/rel).read_text();assert 'world084' not in s and '0.83.0' in s
  s=rep(s,"world=ok&&reg34!=='Brasil'?WORLD23.leagues.filter(l=>l.continent===reg34&&l.tier===1&&l.code!=='bra.1'&&l.code!=='eng.1'):[]","world=ok&&reg34!=='Brasil'?(typeof worldLeagues084==='function'?worldLeagues084(reg34):WORLD23.leagues.filter(l=>l.continent===reg34&&l.tier===1&&l.code!=='bra.1'&&l.code!=='eng.1')):[]",1)
  s=s.replace("'20 clubes · formato adaptado':'20 clubes · formato real'","(l.tier>1?l.tier+'ª divisão · ':'')+'20 clubes · formato adaptado':(l.tier>1?l.tier+'ª divisão · ':'')+'20 clubes · formato real'")
  s=s.replace('0.83.0','0.84.0')
  i=s.rfind('</body>');s=s[:i]+'<style>'+css+'</style><script>/* world084 */'+js+'</script>'+s[i:]
  p=out/rel;p.parent.mkdir(parents=True,exist_ok=True);p.write_text(s);print(rel,len(s))
