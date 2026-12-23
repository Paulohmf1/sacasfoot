from pathlib import Path
import sys
root=Path(__file__).resolve().parent
base=Path(sys.argv[1]) if len(sys.argv)>1 else root.parent/'checkpoint0562/output'
out=Path(sys.argv[2]) if len(sys.argv)>2 else root/'output'
version=sys.argv[3] if len(sys.argv)>3 else '0.58.0'
for rel in ['app/index.html','channel-preview/football/game.html','cs/app/index.html']:
 s=(base/rel).read_text()
 assert s.count('const initialManager12=')==1
 js=('const WORLD_BACKGROUND059='+ (root/'modules/world.json').read_text().strip()+';\n'+(root/'modules/football.js').read_text()) if not rel.startswith('cs/') else ''
 if version=='0.57.0' and js:
  a=js.index('/* 0.58: event-derived');b=js.index('function coachScene059',a);js=js[:a]+js[b:]
 if version!='0.57.0' and rel!='channel-preview/football/game.html':js+='\n'+(root/'modules/cs.js').read_text()
 if version!='0.57.0' and not rel.startswith('cs/'):
  old="let u=p.state;u.x+=(p.x-u.x)*(1-Math.exp(-dt*(p.ball?8:3)));u.y+=(p.y-u.y)*(1-Math.exp(-dt*(p.ball?8:3)));"
  new="let u=p.state;if(page==='fm'&&fm?.half){let reduced=typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches,elapsed=Math.max(0,now-p.start),f=reduced?1:Math.min(1,elapsed/p.duration),e=p.ball?f:f*f*(3-2*f);u.x=p.fromX+(p.x-p.fromX)*e;u.y=p.fromY+(p.y-p.fromY)*e}else{u.x+=(p.x-u.x)*(1-Math.exp(-dt*(p.ball?8:3)));u.y+=(p.y-u.y)*(1-Math.exp(-dt*(p.ball?8:3)));}"
  assert s.count(old)==1;s=s.replace(old,new)
  s=s.replace("let drift=p.ball||p.paused?0:1.7;","let drift=p.ball||p.paused||page==='fm'?0:1.7;")
  old="let key=i+node.title,state=points.get(key)||{x,y};points.set(key,state);field.push({node,i,x,y,state,ball:node.classList.contains('football-ball'),paused:page==='fm'&&!!fm?.half?.paused})"
  new="let key=node.dataset.unit059||((node.classList.contains('football-ball')?'ball':i+node.title)),state=points.get(key)||{x,y};points.set(key,state);field.push({node,i,x,y,state,fromX:state.x,fromY:state.y,start:performance.now(),duration:Math.max(65,Math.min(600,700/(typeof speed==='number'?speed:1))),ball:node.classList.contains('football-ball'),paused:page==='fm'&&!running})"
  assert s.count(old)==1;s=s.replace(old,new)
  old='title="\'+esc(v.name)+\'">\'+shirt37(s===m.side'
  new='data-unit059="\'+s+\'-\'+v.id+\'" title="\'+esc(v.name)+\'">\'+shirt37(s===m.side'
  assert s.count(old)==1;s=s.replace(old,new)
 s=s.replace('const initialManager12=',js+'\nconst initialManager12=')
 s=s.replace('</style>',(root/'modules/style.css').read_text()+'\n</style>',1)
 s=s.replace('0.56.2',version)
 assert '"version":"'+version+'"' in s
 f=out/rel;f.parent.mkdir(parents=True,exist_ok=True);f.write_text(s);print(rel,f.stat().st_size)
