"""Checkpoint 0.85.0 — Sacasfoot: Prêmios com nomes reais e lista de ligas do Mundo mais limpa. Base: 0.84."""
from pathlib import Path
import sys
d=Path(__file__).resolve().parent
base=Path(sys.argv[1]) if len(sys.argv)>1 else d.parents[1]
out=Path(sys.argv[2]) if len(sys.argv)>2 else d/'output'
js=(d/'modules/awards085.js').read_text()+'\n'+(d/'modules/mundo085.js').read_text();css=(d/'modules/style085.css').read_text()
for rel in ['app/index.html','channel-preview/football/game.html']:
  s=(base/rel).read_text();assert 'awards085' not in s and '0.84.0' in s
  s=s.replace("['Chuteira de Ouro mundial',w.gold,","['Troféu Gerd Müller',w.gold,").replace("['Melhor jogador do mundo',w.mvp,","['Bola de Ouro',w.mvp,").replace("['Líder de assistências',w.assist,","['Rei das assistências',w.assist,")
  s=s.replace('0.84.0','0.85.0')
  i=s.rfind('</body>');s=s[:i]+'<style>'+css+'</style><script>/* awards085 */'+js+'</script>'+s[i:]
  p=out/rel;p.parent.mkdir(parents=True,exist_ok=True);p.write_text(s);print(rel,len(s))
