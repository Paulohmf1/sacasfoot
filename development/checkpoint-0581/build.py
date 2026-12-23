from pathlib import Path
import sys
root=Path(__file__).resolve().parent
base=Path(sys.argv[1]) if len(sys.argv)>1 else root.parent/'checkpoint058/output'
out=Path(sys.argv[2]) if len(sys.argv)>2 else root/'output'
for rel in ['app/index.html','channel-preview/football/game.html','cs/app/index.html']:
 s=(base/rel).read_text()
 js=''
 if not rel.startswith('cs/'):
  js+=(root/'modules/football.js').read_text()
  a="else if(c.contains('con26'))put(e,'Contratos')"
  assert s.count(a)==1;s=s.replace(a,"else if(c.contains('con26')||c.contains('contract057'))put(e,'Contratos')")
  a="else if(c.contains('squad20'))put(e,'Jogadores')"
  assert s.count(a)==1;s=s.replace(a,"else if(c.contains('squad20')||c.contains('viewtoggle058'))put(e,'Jogadores')")
 if rel!='channel-preview/football/game.html':js+='\n'+(root/'modules/cs.js').read_text()
 if rel!='channel-preview/football/game.html':
  a='y=clamp(y,28,500);let col=colors[m33?p.sd:s];'
  b='if(!live50.has(m))y=clamp(y,28,500);let col=colors[m33?p.sd:s];'
  assert s.count(a)==1;s=s.replace(a,b)
  a='p.h33+.16*Math.sin(rw*1.4+i)'
  assert s.count(a)==1;s=s.replace(a,'p.h33+(live50.has(m)?0:.16*Math.sin(rw*1.4+i))')
 assert s.count('const initialManager12=')==1
 s=s.replace('const initialManager12=',js+'\nconst initialManager12=')
 s=s.replace('</style>',(root/'modules/style.css').read_text()+'\n</style>',1)
 s=s.replace('0.58.0','0.58.1')
 assert '"version":"0.58.1"' in s
 f=out/rel;f.parent.mkdir(parents=True,exist_ok=True);f.write_text(s);print(rel,f.stat().st_size)
