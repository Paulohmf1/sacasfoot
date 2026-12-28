"""Uso: build.py <app/index.html base> <saída> <versão antiga> <versão nova>. Depois rode development/exe.py."""
from pathlib import Path
import sys,re
d=Path(__file__).resolve().parent;src,out,old,V=sys.argv[1:5];s=Path(src).read_text()
i=s.index('window.CSIMG170=');j=s.index('</script>',i)+9
s=s[:j]+'<script>/* logos240: equipes das cenas nacionais (Liquipedia) */Object.assign(CSIMG170.t,'+(d/'modules/logos240.json').read_text()+')</script>'+s[j:]
for p in ['content="%s"','Tá de Sacas · %s','"version":"%s"','Versão %s ·']:s=s.replace(p%old,p%V)
assert 'sacas-versao" content="'+V+'"' in s
Path(out).write_text(s);print(out,len(s))
