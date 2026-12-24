"""Checkpoint 0.83.0 — Sacasfoot: calendário real (Brasil e mundo) e nova tela do Calendário. Base: 0.82."""
from pathlib import Path
import sys
d=Path(__file__).resolve().parent
base=Path(sys.argv[1]) if len(sys.argv)>1 else d.parents[1]
out=Path(sys.argv[2]) if len(sys.argv)>2 else d/'output'
js=(d/'modules/cal083.js').read_text();css=(d/'modules/style083.css').read_text()
def rep(s,a,b,n=None):
  c=s.count(a);assert c>=1 and (n is None or c==n),(a[:70],c);return s.replace(a,b)
for rel in ['app/index.html','channel-preview/football/game.html']:
  s=(base/rel).read_text();assert 'cal083' not in s and '0.82.0' in s
  s=rep(s,"c.stateDates=Array.from({length:38},(_,i)=>i).filter(i=>!CDB17.dates.includes(i)).slice(0,days.length+1);","if(!(typeof layout083==='function'&&layout083(c)))c.stateDates=Array.from({length:38},(_,i)=>i).filter(i=>!CDB17.dates.includes(i)).slice(0,days.length+1);",1)
  s=s.replace('0.82.0','0.83.0')
  i=s.rfind('</body>');s=s[:i]+'<style>'+css+'</style><script>/* cal083 */'+js+'</script>'+s[i:]
  p=out/rel;p.parent.mkdir(parents=True,exist_ok=True);p.write_text(s);print(rel,len(s))
