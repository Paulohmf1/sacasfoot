import json,re,pathlib,sys
p=pathlib.Path(__file__).resolve().parent
base=pathlib.Path(sys.argv[1]) if len(sys.argv)>1 else p.parent/'checkpoint051/output/app/index.html'
m=json.loads(re.search(r'const MEDIA=(\{.*?\});',base.read_text()).group(1))
s=(p/'modules/compare-template.html').read_text()
for x,y in [('/*STYLE*/',(p/'modules/scenes.css').read_text()),('/*SCENES*/',(p/'modules/scenes.js').read_text()),('/*THREE*/',(p/'modules/demo3d.js').read_text()),('/*PHOTO*/',json.dumps(m['player:André Ramalho'])),('/*LOGO*/',json.dumps(m['crest:Corinthians']))]:s=s.replace(x,y)
(p/'comparacao-2D-3D.html').write_text(s)
