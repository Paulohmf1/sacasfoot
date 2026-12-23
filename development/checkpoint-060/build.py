from pathlib import Path
import sys
root=Path(__file__).resolve().parent
base=Path(sys.argv[1]) if len(sys.argv)>1 else root.parent/'checkpoint059/output'
out=Path(sys.argv[2]) if len(sys.argv)>2 else root/'output'
def rep(s,a,b):
 assert s.count(a)==1,(a[:130],s.count(a));return s.replace(a,b)
for rel in ['app/index.html','channel-preview/football/game.html','cs/app/index.html']:
 s=(base/rel).read_text()
 if not rel.startswith('cs/'):
  s=rep(s,'calendar057From:1,baseDate26','calendar057From:1,calendar060From:1,baseDate26')
  s=rep(s,'</div>${stats(m)}</div>${footballLiveBoard(m)}','</div><details class="matchstats060"><summary>Estatísticas da partida</summary>${stats(m)}</details></div>${footballLiveBoard(m)}')
  s=rep(s,'<h2>Lances</h2>${feed(m)}</section>','<details><summary>Histórico completo de lances</summary>${feed(m)}</details></section>')
  s=rep(s,'const initialManager12=',(root/'modules/football.js').read_text()+'\nconst initialManager12=')
  s=s.replace('</style>',(root/'modules/style.css').read_text()+'\n</style>',1)
 if rel!='channel-preview/football/game.html':
  s=rep(s,'const initialManager12=',(root/'modules/cs.js').read_text()+'\nconst initialManager12=')
 s=s.replace('0.59.0','0.60.0')
 f=out/rel;f.parent.mkdir(parents=True,exist_ok=True);f.write_text(s);print(rel,f.stat().st_size)
