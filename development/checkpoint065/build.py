from pathlib import Path
d=Path(__file__).resolve().parent
for rel in ['app/index.html','channel-preview/football/game.html','cs/app/index.html']:
 p=(d.parent/'checkpoint064/output'/rel) if not rel.startswith('cs/') else (d.parent/'checkpoint061/output'/rel)
 s=p.read_text()
 if rel!='channel-preview/football/game.html':
  s=s.replace('const initialManager12=',(d/'modules/cs.js').read_text()+'\nconst initialManager12=',1)
 s=s.replace('0.64.0','0.65.0') if not rel.startswith('cs/') else s.replace('0.61.0','0.65.0')
 p=d/'output'/rel;p.parent.mkdir(parents=True,exist_ok=True);p.write_text(s)
