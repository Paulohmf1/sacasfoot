from pathlib import Path
import sys,json,re
root=Path(__file__).resolve().parent
base=Path(sys.argv[1]).resolve() if len(sys.argv)>1 else root.parent/'checkpoint056'/'output'
out=Path(sys.argv[2]).resolve() if len(sys.argv)>2 else root/'output'
js=(root/'modules/football.js').read_text();css=(root/'modules/football.css').read_text()
assets=json.loads((root/'modules/assets.json').read_text()) if (root/'modules/assets.json').exists() else {'cs':{},'football':{}}
for rel in ['app/index.html','channel-preview/football/game.html','cs/app/index.html']:
 s=(base/rel).read_text();dest=out/rel;dest.parent.mkdir(parents=True,exist_ok=True)
 if not rel.startswith('cs/'):
  edits=[
   ("if(fm.round%2===0)rivalMarket13();","if(fm.round%2===0){rivalMarket13();rivalFree057()}"),
   ("if(dest&&why!=='aposentou'){","if(!windowOpen()&&why!=='aposentou'){(fm.free057??=[]).push(p);return}if(dest&&why!=='aposentou'){"),
   ('fm={division,baseDate26:','fm={division,calendar057From:1,baseDate26:'),
   ("c.cash=clamp(c.cash+75+(win?12:0)-t.players.reduce((a,p)=>a+p.wage,0),0,3000);","rivalPay057(t,c,win);"),
   ("Negocie antes das rodadas 1–6 e 19–23","Confira as datas no calendário"),
   ("let m=CAL32.m,first=new Date(Date.UTC(y,m,1))","let m=CAL32.m;y+=newCalendar057()&&splitSeason057()&&m<6?1:0;let first=new Date(Date.UTC(y,m,1))"),
   ("(today?' today':'')+(CAL32.d===k?' sel':'')","(today?' today':'')+windowCell057(k)+(CAL32.d===k?' sel':'')"),
   ("' por rodada e '+want","' por mês e '+want"),
   ("+' por rodada.':Math.abs(o.y-want26(p))","+' por mês.':Math.abs(o.y-want26(p))"),
   ("Math.round(p.wage*Math.max(0,p.term7)*.5)","Math.round(p.wage*Math.max(0,p.term7)*12/38*.5)"),
   ("por rodada. Caixa final","por mês. Caixa final"),
   ("let key=(t?.name||'')","let key=(t?.name||'')"),
  ]
  for a,b in edits:
   if a!=b: assert a in s,a; s=s.replace(a,b)
  s=s.replace('const initialManager12=',js+'\nconst initialManager12=',1)
  s=s.replace('</style>',css+'\n</style>',1)
 if 'DATA055=' in s and rel!='channel-preview/football/game.html':
  m=re.search(r'const DATA055=(\[.*?\]);\nconst DB055=',s,re.S);assert m
  data=json.loads(m.group(1))
  for t in data:
   a=assets['cs'].get(t['name'],{})
   if a.get('photos'):t['photos']={**t.get('photos',{}),**{n:u for n,u in a['photos'].items() if n not in a.get('unreachable',[])}}
   if a.get('logo') and a.get('logoResolved'):t['logo']=a['logo']
  s=s[:m.start(1)]+json.dumps(data,ensure_ascii=False,separators=(',',':'))+s[m.end(1):]
  # Own lineups: maintain aspect ratio and reserve portrait/crest space.
  s=s.replace('</style>','\n.cs-team-select img,.org541 img,.orgcard541 img,.rl48 img,.lineup48 img{object-fit:contain;object-position:center bottom;max-width:100%} .s54-media img{object-fit:contain;object-position:center bottom}\n</style>',1)
 if not rel.startswith('cs/') and assets.get('football'):
  s=s.replace('const initialManager12=',(root/'modules/football-assets.js').read_text().replace('__FOOT057__',json.dumps(assets['football'],ensure_ascii=False,separators=(',',':')))+'\nconst initialManager12=',1)
 s=re.sub(r'"version":"0\.(?:54\.0-preview\.1|55\.0-preview\.1|56\.0-preview\.1)"','"version":"0.56.1-preview.1"',s,count=1)
 dest.write_text(s);print(rel,dest.stat().st_size)
