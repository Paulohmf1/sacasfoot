"""Checkpoint 1.9.0 — Sacasfoot: metas da diretoria, investidor que cobra, olheiros, conversa e plano de evolução; CS: metas da organização. Base: 1.8.0.
Uso: python3 development/checkpoint-190/build.py <pasta base> <saída> [versão antiga]
Gera também <saída>/cs/game.html (aplicativo do CS: mesmo arquivo do site com target "cs" e sem as fotos do futebol)."""
from pathlib import Path
import sys,re
V='1.9.0'
d=Path(__file__).resolve().parent;M=d/'modules';base=Path(sys.argv[1]);out=Path(sys.argv[2]);old=sys.argv[3] if len(sys.argv)>3 else '1.8.0'
rd=lambda n:(M/n).read_text() if (M/n).exists() else ''
MODS=['obj190','scout190','talk190','plan190','cs190'];PATCH=[("return f===1?'Natural':f>=.6?'Adaptado':'Improvisado'","return f===1?'Natural':(s==='GOL')!==positionList056(p).includes('GOL')?'Improvisado, perde 58%':f>=.6?'Adaptado, perde 7%':f>=.3?'Improvisado, perde 16%':'Improvisado, perde 30%'"),
 ("Um investidor coloca dinheiro no caixa no primeiro dia. Vale para qualquer clube, real ou criado por você.","Um investidor coloca dinheiro no caixa no primeiro dia e cobra metas em troca: quanto maior o valor, mais ele exige. Dá para acompanhar em Clube › Diretoria.")]
for rel in ['app/index.html','channel-preview/football/game.html']:
  s=(base/rel).read_text();assert 'obj190' not in s and s.count(old)>=1,rel
  for a,b in PATCH:
    assert s.count(a)>=1,(rel,a);s=s.replace(a,b)
  for p in ['content="%s"','Tá de Sacas · %s','"version":"%s"','Versão %s ·']:s=s.replace(p%old,p%V)
  add='<style>'+rd('ea190.css')+rd('cs190.css')+'</style>'+''.join(f'<script>/* {n} */{rd(n+".js")}</script>' for n in MODS if rd(n+'.js'))
  i=s.rindex('</body>');s=s[:i]+add+s[i:]
  p=out/rel;p.parent.mkdir(parents=True,exist_ok=True);p.write_text(s);print(rel,len(s))
  if rel=='app/index.html':
    c=s;assert c.count('"target":"portal"')==1;c=c.replace('"target":"portal"','"target":"cs"');c=re.sub(r'<title>[^<]*</title>','<title>CS Manager</title>',c,count=1)
    c,n=re.subn(r'<script>window\.PHOTO170=\{.*?\};</script>','<script>window.PHOTO170={};</script>',c,count=1,flags=re.S);assert n==1
    q=out/'cs/game.html';q.parent.mkdir(parents=True,exist_ok=True);q.write_text(c);print('cs/game.html',len(c))
