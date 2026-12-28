"""Troca o número da versão do site. Uso: versao.py <html> <saída> <antiga> <nova>"""
from pathlib import Path
import sys
a,o,x,y=sys.argv[1:5];s=Path(a).read_text()
for p in['content="%s"','Tá de Sacas · %s','"version":"%s"','Versão %s ·']:s=s.replace(p%x,p%y)
assert 'sacas-versao" content="'+y+'"' in s;Path(o).write_text(s)
