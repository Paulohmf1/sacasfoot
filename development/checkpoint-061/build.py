from pathlib import Path
import sys,json
root=Path(__file__).resolve().parent
base=Path(sys.argv[1]) if len(sys.argv)>1 else root.parent/'checkpoint060/output'
out=Path(sys.argv[2]) if len(sys.argv)>2 else root/'output'
def rep(s,a,b):
 assert s.count(a)==1,(a[:100],s.count(a));return s.replace(a,b)
for rel in ['app/index.html','channel-preview/football/game.html','cs/app/index.html']:
 s=(base/rel).read_text()
 start=s.index(' function stageHTML(e){');end=s.index(' // An original low-resolution image',start)
 s=s[:start]+(root/'modules/stage.js').read_text()+s[end:]
 s=rep(s,"el.style.setProperty('--sweep',a(200,2300))","el.style.setProperty('--sweep',a(200,2300));el.style.setProperty('--camera',a(0,6500));el.style.setProperty('--light',a(100,2600));el.style.setProperty('--detail',a(2000,3300));el.style.setProperty('--scene-progress',Math.min(1,t/6500))")
 s=s.replace('</style>',(root/'modules/style.css').read_text()+'\n</style>',1)
 if rel!='cs/app/index.html':
  s=rep(s,'>=65&&chance6(.52+style*.085','>=63&&chance6(.59+style*.085')
  s=rep(s,'let xg=clamp(.095+','let xg=clamp(.116+')
  s=rep(s,'pass-laneInfo059.intercept*.10-laneInfo059.pressure*.045','pass-laneInfo059.intercept*.087-laneInfo059.pressure*.040')
 if rel!='channel-preview/football/game.html':
  s=rep(s,'const retaker=planted?pickRetaker53(guards,i=>v.xy[id(def,i)],v.bomb,d.loadout[def],defuser,ctOrder,v.fuse):null;', 'const retaker=planted?retaker061(grid,guards,cells,def,bomb,d.loadout[def],defuser,progress):null;')
  # Distinct safe, reachable destinations and no unrealistic stacking at the same spawn.
  s=rep(s,'savePosition059(grid,cells[id(def,i)],bomb,enemies)','fallback061(grid,cells[id(def,i)],bomb,enemies,i)')
  s=rep(s,"let decision=retakeDecision059(grid,guards,cells,def,bomb,d.loadout[def],v.fuse,progress,defuser);","let decision=retakeDecision059(grid,guards,cells,def,bomb,d.loadout[def],v.fuse,progress,defuser);")
 mode='fm' if rel.startswith('channel') else 'cs' if rel.startswith('cs/') else None
 catalog=json.loads((root/'modules/portraits.json').read_text())
 if mode:catalog['items']=[x for x in catalog['items'] if x['mode']==mode]
 offline=json.loads((root/'modules/offline.json').read_text())
 if mode:offline={k:v for k,v in offline.items() if k.startswith(mode+':')}
 pre='const PORTRAITS061='+json.dumps(catalog,ensure_ascii=False,separators=(',',':'))+';\nconst OFFLINE061='+json.dumps(offline,separators=(',',':'))+';\n'
 s=rep(s,'const initialManager12=',pre+(root/'modules/integration.js').read_text()+'\nconst initialManager12=')
 s=s.replace('0.60.0','0.61.0')
 f=out/rel;f.parent.mkdir(parents=True,exist_ok=True);f.write_text(s);print(rel,f.stat().st_size)
