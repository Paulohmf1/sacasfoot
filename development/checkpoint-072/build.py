"""Checkpoint 0.72.0 — Sacasfoot (correções). Base: arquivos do repositório (hub 0.71, canal futebol 0.70)."""
from pathlib import Path
import sys
d=Path(__file__).resolve().parent
base=Path(sys.argv[1]) if len(sys.argv)>1 else d.parents[1]
out=Path(sys.argv[2]) if len(sys.argv)>2 else d/'output'
js=(d/'modules/football072.js').read_text();css=(d/'modules/style072.css').read_text()
def rep(s,a,b,n=1):
  assert s.count(a)==n,(a[:70],s.count(a));return s.replace(a,b)
for rel,old in [('app/index.html','0.71.0'),('channel-preview/football/game.html','0.70.0')]:
  s=(base/rel).read_text();assert 'chips072' not in s
  s=rep(s,"['Moral do elenco',(mor>0?'+':'')+mor+' por jogo']","['Moral do elenco',mor===0?'estável':(mor>0?'sobe ':'cai ')+Math.abs(mor)+' a cada jogo']")
  s=rep(s,"Temporada: ~'+(o.per*38+(o.win?Math.round(o.win*38*.4):0))+'</span>","Temporada: ~'+(Math.round((o.per*38+(o.win?Math.round(o.win*38*.4):0))*10)/10)+'</span>")
  t=s[s.find('<title>'):s.find('</title>')+8];s=s.replace(t,'<title>Tá de Sacas · '+old+'</title>',1)
  s=s.replace(old,'0.72.0')
  i=s.rfind('</body>');s=s[:i]+'<style>'+css+'</style><script>'+js+'</script>'+s[i:]
  p=out/rel;p.parent.mkdir(parents=True,exist_ok=True);p.write_text(s);print(rel,len(s))
