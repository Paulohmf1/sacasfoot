"""Texturas baixadas (/tmp/t/kit) → kits.json do branch fotos. Só entra camisa com corpo e mangas completos. Uso: kitpack.py <pasta fotos>"""
import json,hashlib,os,base64,io,sys;sys.path.insert(0,'/tmp/cv4')
from pathlib import Path
from PIL import Image
R=Path(__file__).resolve().parents[1];src=(R/'checkpoint-170/research/kits.py').read_text();exec(src[src.index('def gola'):src.index('AB=list')])
K=json.loads((R/'checkpoint-150/modules/kits150.json').read_text());T=json.loads((R/'checkpoint-170/modules/kitimg170.json').read_text());F=Path(sys.argv[1]);J=json.loads((F/'kits.json').read_text());C={}
N=[t['name'] for t in json.load(open('/tmp/t/inv.json'))['teams'][:40]]
for c in N:
  for i,k in enumerate(K.get(c) or []):
    if not k:continue
    P=[(p,k[j]) for j,p in((1,'body'),(3,'left_arm'),(5,'right_arm')) if k[j]];O={}
    for p,n in P:
      key=p[0]+n
      if key in T or key in J:O[key]=None;continue
      q='/tmp/t/kit/'+hashlib.md5(('Kit_'+p+n+'.png').replace(' ','_').encode()).hexdigest()
      if not os.path.exists(q):break
      im=Image.open(q).convert('RGBA');im=gola(im,k[0]) if p=='body' else im;b=io.BytesIO();im.quantize(64,method=2).save(b,'PNG');O[key]=base64.b64encode(b.getvalue()).decode()
    else:J.update({a:b for a,b in O.items() if b});C.setdefault(c,[]).append(i+1)
s=json.dumps(J,separators=(',',':'));(F/'kits.json').write_text(s);X=json.loads((F/'index.json').read_text());X['kits']=hashlib.sha1(s.encode()).hexdigest()[:8];(F/'index.json').write_text(json.dumps(X));print(len(J),len(s)//1024,'KB',C)
