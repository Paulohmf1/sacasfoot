"""Checkpoint 1.4.0 — minigames: estilo muda funções no Placar e no Leilão; Rastro (novo). Base: 1.3.1.
Re-embute checkpoint-090/modules/placar090.js (mantendo os dados PP90 da base), checkpoint-110/modules/leilao110.js + lei110.css e adiciona rastro140."""
from pathlib import Path
import sys,re
sys.path.insert(0,str(Path(__file__).resolve().parent))
from theme140 import transform
d=Path(__file__).resolve().parent;R=d.parent
base=Path(sys.argv[1]);out=Path(sys.argv[2]) if len(sys.argv)>2 else d/'output';ver=(sys.argv[3] if len(sys.argv)>3 else '1.4.0')
for rel in ['app/index.html','channel-preview/football/game.html']:
  s=(base/rel).read_text();assert '1.3.1' in s
  a=s.index('<script>/* placar090 */');nl=s.index('\n',a)+1;b=s.index('</script>',nl)
  s=s[:nl]+(R/'checkpoint-090/modules/placar090.js').read_text()+s[b:]
  a=s.index('<script>/* leilao110 */');b=s.index('</style>',s.index('</script>',a))+8
  s=s[:a]+'<script>/* leilao110 */'+(R/'checkpoint-110/modules/leilao110.js').read_text()+'</script><style>'+(R/'checkpoint-110/modules/lei110.css').read_text()+'</style>'+s[b:]
  rj=d/'modules/rastro140.js'
  if rj.exists():
    add='<script>window.RASTRO_DB='+(d/'modules/rastro140.json').read_text()+';</script><style>'+transform((d/'modules/rastro140.css').read_text())+'</style><script>/* rastro140 */'+rj.read_text()+'</script>'
    s=s.replace('</body>',add+'</body>')
  # tema claro: cores dos módulos do site/minigames viram variáveis (escuro idêntico)
  for f in ['checkpoint-090/modules/style090.css','checkpoint-091/modules/home091.css','checkpoint-092/modules/top092.css','checkpoint-110/modules/lei110.css','checkpoint-100/modules/fb100.css']:
    c=(R/f).read_text();assert s.count(c)==1,f;s=s.replace(c,transform(c))
  # cabeçalho: sem piscar o menu lateral, tema antes da primeira pintura, título sem versão (pré-visualização de links) e metadados
  s=re.sub(r'<title>Tá de Sacas · [0-9.]+</title>','<title>Tá de Sacas</title><meta name="sacas-versao" content="'+ver+'">'+(d/'pre140.html').read_text().strip(),s,count=1)
  s=s.replace('</body>','<style>'+(d/'modules/fonts140.css').read_text()+(d/'modules/ui140.css').read_text()+'</style><script>/* ui140 */'+(d/'modules/ui140.js').read_text()+'</script></body>')
  s=s.replace('1.3.1',ver)
  p=out/rel;p.parent.mkdir(parents=True,exist_ok=True);p.write_text(s);print(rel,len(s))
