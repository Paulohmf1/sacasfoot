"""Uso: build.py <html base> <saída> <versão antiga> <versão nova>"""
from pathlib import Path
import sys
d=Path(__file__).resolve().parent;src,out,old,V=sys.argv[1:5];s=Path(src).read_text();assert '/* kit206 */' not in s
for p in ['content="%s"','Tá de Sacas · %s','"version":"%s"','Versão %s ·']:s=s.replace(p%old,p%V)
assert 'sacas-versao" content="'+V+'"' in s
i=s.rindex('</body>');s=s[:i]+'<script>/* kit206 */Object.assign(window.KITIMG170||(window.KITIMG170={}),'+(d/'kits206.json').read_text()+');'+(d/'kit206.js').read_text()+'</script>'+s[i:]
o=Path(out);o.parent.mkdir(parents=True,exist_ok=True);o.write_text(s);print(o,len(s))
