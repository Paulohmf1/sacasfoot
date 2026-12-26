"""Junta fotos novas ao PHOTO170 embutido (id ESPN → webp 112). Uso: build.py <html base> <saída> <versão antiga> <versão nova>"""
from pathlib import Path
import sys,re,json
d=Path(__file__).resolve().parent;src,out,old,V=sys.argv[1:5];s=Path(src).read_text();N=json.loads((d/'photos204.json').read_text())
def f(m):
  P=json.loads(m[1]);a=len(P);P.update(N);print('fotos',a,'→',len(P));return 'window.PHOTO170='+json.dumps(P,separators=(',',':'))+';</script>'
s,n=re.subn(r'window\.PHOTO170=(\{.*?\});</script>',f,s,count=1,flags=re.S);assert n==1
for p in ['content="%s"','Tá de Sacas · %s','"version":"%s"','Versão %s ·']:s=s.replace(p%old,p%V)
assert 'sacas-versao" content="'+V+'"' in s
o=Path(out);o.parent.mkdir(parents=True,exist_ok=True);o.write_text(s);print(o,len(s))
