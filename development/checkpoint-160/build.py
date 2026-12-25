"""Checkpoint 1.6.0 — minigames sobre a 1.5.0: escudos dos clubes (Rastro e Leilão), pular tempo contra o bot no Rastro,
fotos do Leilão pela regra (PHOTO150, silhueta limpa), página inicial e telas dos minigames revisadas.
Uso: python3 build.py <pasta com a 1.5.0> <saída> <versão>. Só troca os blocos dos minigames; o resto da 1.5.0 fica intacto."""
from pathlib import Path
import sys,re
d=Path(__file__).resolve().parent;R=d.parent
sys.path.insert(0,str(R/'checkpoint-140'))
from theme140 import transform
base=Path(sys.argv[1]);out=Path(sys.argv[2]);ver=sys.argv[3];OLD='1.5.0'
def rd(p):return (R/p).read_text()
for rel in ['app/index.html','channel-preview/football/game.html']:
  s=(base/rel).read_text();assert 'content="'+OLD+'"' in s
  # placar
  a=s.index('<script>/* placar090 */');nl=s.index('\n',a)+1;b=s.index('</script>',nl)
  s=s[:nl]+rd('checkpoint-090/modules/placar090.js')+s[b:]
  # leilão (js + css com tema)
  a=s.index('<script>/* leilao110 */');b=s.index('</style>',s.index('</script>',a))+8
  s=s[:a]+'<script>/* leilao110 */'+rd('checkpoint-110/modules/leilao110.js')+'</script><style>'+transform(rd('checkpoint-110/modules/lei110.css'))+'</style>'+s[b:]
  # rastro (banco + css + js)
  a=s.index('<script>window.RASTRO_DB=');b=s.index('</script>',s.index('<script>/* rastro140 */',a))+9
  M=R/'checkpoint-140/modules'
  s=s[:a]+'<script>window.RASTRO_DB='+(M/'rastro140.json').read_text()+';</script><style>'+transform((M/'rastro140.css').read_text())+'</style><script>/* rastro140 */'+(M/'rastro140.js').read_text()+'</script>'+s[b:]
  # página inicial / minigames
  s=s.replace('</body>','<style>'+(d/'modules/home160.css').read_text()+'</style><script>/* home160 */'+(d/'modules/home160.js').read_text()+'</script></body>')
  # versão (só nos lugares que mostram a versão do site)
  for x,y in [('content="'+OLD+'"','content="'+ver+'"'),('Tá de Sacas · '+OLD,'Tá de Sacas · '+ver),('"version":"'+OLD+'"','"version":"'+ver+'"'),('Versão '+OLD+' ·','Versão '+ver+' ·')]:
    assert x in s,(rel,x);s=s.replace(x,y)
  p=out/rel;p.parent.mkdir(parents=True,exist_ok=True);p.write_text(s);print(rel,len(s))
