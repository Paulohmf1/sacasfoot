from pathlib import Path
import json,shutil,re,sys
root=Path(__file__).resolve().parent
base=Path(sys.argv[1]).resolve() if len(sys.argv)>1 else root.parent/'checkpoint0541'/'output'
out_root=Path(sys.argv[2]).resolve() if len(sys.argv)>2 else root/'output'
data=json.loads((root/'modules/cs-data.json').read_text())
js=(root/'modules/circuit.js').read_text().replace('__DATA055__',json.dumps(data,ensure_ascii=False,separators=(',',':')).replace('</','<\\/'))
css=(root/'modules/circuit.css').read_text()
for rel in ['app/index.html','cs/app/index.html','channel-preview/football/game.html']:
 src=base/rel
 out=out_root/rel;out.parent.mkdir(parents=True,exist_ok=True)
 if rel.startswith('channel-preview'):
  shutil.copyfile(src,out);continue
 s=src.read_text()
 assert s.count('const initialManager12=')==1
 s=s.replace('const initialManager12=',js+'\nconst initialManager12=')
 s=s.replace('</style>',css+'\n</style>',1)
 s=s.replace('"version":"0.54.0-preview.1"','"version":"0.55.0-preview.1"',1)
 out.write_text(s)
 print(out.relative_to(out_root),out.stat().st_size)
