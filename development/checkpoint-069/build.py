from pathlib import Path
import sys,json
d=Path(__file__).resolve().parent
base=Path(sys.argv[1]) if len(sys.argv)>1 else d.parent/'checkpoint068/output'
out=Path(sys.argv[2]) if len(sys.argv)>2 else d/'output'
for rel in ['app/index.html','channel-preview/football/game.html','cs/app/index.html']:
 s=(base/rel).read_text()
 if not rel.startswith('cs/'):
  module='const CREST069='+ (d/'modules/crests.json').read_text()+';\nconst MEDIA069='+ (d/'modules/portraits.json').read_text()+';\n'+(d/'modules/football.js').read_text()
  assert s.count('const initialManager12=')==1
  s=s.replace('const initialManager12=',module+'\nconst initialManager12=')
  s=s.replace('</head>','<style>'+ (d/'modules/style.css').read_text()+'</style></head>',1)
  # Lower division salary follows the same monthly rate; accrue weekly rather than paying the entire salary every round.
  old='-t.players.reduce((s,p)=>s+p.wage,0),0,3000)'
  assert s.count(old)==1
  s=s.replace(old,'-t.players.reduce((s,p)=>s+p.wage,0)*7/30.4375,0,3000)')
  s=s.replace('0.68.0','0.69.0')
 p=out/rel;p.parent.mkdir(parents=True,exist_ok=True);p.write_text(s)
