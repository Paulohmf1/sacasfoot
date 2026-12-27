"""Uso: build.py <html base> <saída> <versão antiga> <versão nova>. Junta photos215.json ao PHOTO170 e tira Renan Lodi da lista de fotos com defeito (agora tem a oficial)."""
from pathlib import Path
import sys,re,json
d=Path(__file__).resolve().parent;src,out,old,V=sys.argv[1:5];s=Path(src).read_text();N=json.loads((d/'photos215.json').read_text())
def f(m):
  P=json.loads(m[1]);a=len(P);P.update(N);print('fotos',a,'→',len(P));return 'window.PHOTO170='+json.dumps(P,separators=(',',':'))+';</script>'
s,n=re.subn(r'window\.PHOTO170=(\{.*?\});</script>',f,s,count=1,flags=re.S);assert n==1
print('DROPL',s.count("DROPL=new Set(['245858'])"));s=s.replace("DROPL=new Set(['245858'])","DROPL=new Set([])")
# goleiro Santos (Athletico) virava o escudo do Santos: a troca por escudo em alta olhava só o nome da imagem
a="let hi=src.startsWith('data:')&&HI21[img.getAttribute('alt')||''];";b="if((x.getAttribute('src')||'').startsWith('data:'))x.src=hi"
assert s.count(a)==1 and s.count(b)==1
s=s.replace(a,"let hi=src.startsWith('data:')&&!/person|photo|foto|face|rosto/i.test(img.className+' '+(img.parentElement?.className||''))&&HI21[img.getAttribute('alt')||''];")
s=s.replace(b,"if((x.getAttribute('src')||'').startsWith('data:')&&!/person|photo|foto|face|rosto/i.test(x.className+' '+(x.parentElement?.className||'')))x.src=hi")
for p in ['content="%s"','Tá de Sacas · %s','"version":"%s"','Versão %s ·']:s=s.replace(p%old,p%V)
assert 'sacas-versao" content="'+V+'"' in s
o=Path(out);o.parent.mkdir(parents=True,exist_ok=True);o.write_text(s);print(o,len(s))

