"""Atualiza só os mapas marcados do CS sobre uma versão que já tem o módulo maps191 (1.9.1 em diante).
Uso: python3 development/checkpoint-192/build.py <pasta base> <saída> <versão antiga> <versão nova>
Lê development/checkpoint-191/maps/*.txt e bal.json (correção de equilíbrio por mapa). Gera app/index.html e cs/game.html."""
from pathlib import Path
import sys,re,json
d=Path(__file__).resolve().parent;base,out=Path(sys.argv[1]),Path(sys.argv[2]);old,V=sys.argv[3:5]
s=(base/'app/index.html').read_text()
maps=[p.read_text().strip() for p in sorted((d.parent/'checkpoint-191/maps').glob('*.txt')) if p.stem!='nuke']+[(d.parent/'checkpoint-200/data/nuke.txt').read_text().strip()] # Nuke: grade de dois andares
bal=json.loads((d/'bal.json').read_text())
i=s.index('/* maps191 */');h,t=s[:i],s[i:]
t,n=re.subn(r'const TXT=\[.*?\],A=\{\}',lambda m:'const TXT='+json.dumps(maps,ensure_ascii=False)+',A={}',t,count=1,flags=re.S);assert n==1
t,n=re.subn(r'window\.ANG191=\{bal:\{[^}]*\}',lambda m:'window.ANG191={bal:'+json.dumps(bal,ensure_ascii=False),t,count=1);assert n==1
s=h+t
for p in ['content="%s"','Tá de Sacas · %s','"version":"%s"','Versão %s ·']:s=s.replace(p%old,p%V)
assert 'sacas-versao" content="'+V+'"' in s
def w(r,x):
  p=out/r;p.parent.mkdir(parents=True,exist_ok=True);p.write_text(x);print(r,len(x))
w('app/index.html',s)
assert s.count('"target":"portal"')==1;c=s.replace('"target":"portal"','"target":"cs"');c=re.sub(r'<title>[^<]*</title>','<title>CS Manager</title>',c,count=1)
c,n=re.subn(r'<script>window\.PHOTO170=\{.*?\};</script>','<script>window.PHOTO170={};</script>',c,count=1,flags=re.S);assert n==1
w('cs/game.html',c)
