"""Junta fotos/escudos novos ao CSIMG170. Uso: build.py <app base> <pasta saída> <versão antiga> <versão nova>. Gera app.html e cs.html (app do CS)."""
from pathlib import Path
import sys,re,json
d=Path(__file__).resolve().parent;src,out,old,V=sys.argv[1:5];s=Path(src).read_text();N=json.loads((d/'cs208.json').read_text())
def f(m):
  J,e=json.JSONDecoder().raw_decode(m.string,m.end());return J,e
m=re.search(r'window\.CSIMG170\s*=\s*',s);J,e=f(m);a=len(J['p']),len(J['t']);J['p'].update(N['p']);J['t'].update(N['t']);print(a,'→',len(J['p']),len(J['t']));s=s[:m.end()]+json.dumps(J,separators=(',',':'))+s[e:]
for p in ['content="%s"','Tá de Sacas · %s','"version":"%s"','Versão %s ·']:s=s.replace(p%old,p%V)
assert 'sacas-versao" content="'+V+'"' in s
o=Path(out);o.mkdir(parents=True,exist_ok=True);(o/'app.html').write_text(s)
assert s.count('"target":"portal"')==1;c=s.replace('"target":"portal"','"target":"cs"');c=re.sub(r'<title>[^<]*</title>','<title>CS Manager</title>',c,count=1)
c,n=re.subn(r'<script>window\.PHOTO170=\{.*?\};</script>','<script>window.PHOTO170={};</script>',c,count=1,flags=re.S);assert n==1;(o/'cs.html').write_text(c);print(len(s),len(c))
