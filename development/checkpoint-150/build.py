"""Checkpoint 1.5.0 — Sacasfoot: posições reais, tática com custo, fotos revisadas, uniformes reais, estádio, finanças e preparação da partida. Base: 1.4.1.
Uso: python3 development/checkpoint-150/build.py <pasta base> [saída]"""
from pathlib import Path
import sys,re
V='1.5.0'
d=Path(__file__).resolve().parent;M=d/'modules'
base=Path(sys.argv[1]);out=Path(sys.argv[2]) if len(sys.argv)>2 else d/'output'
old=sys.argv[3] if len(sys.argv)>3 else '1.4.1'
rd=lambda n:(M/n).read_text() if (M/n).exists() else ''
DATA=[('pos150.json','POS150'),('photo150.json','PHOTO150'),('kits150.json','KITS150')]
PATCH=[("delta*COST087*10","delta*(window.COST150?COST150():COST087)*10"),("*10/12*COST087","*10/12*(window.COST150?COST150():COST087)"),
 ("pass=clamp(pass-laneInfo059.intercept","pass=clamp(pass+(window.TAT150?TAT150.pass(m,s):0)-laneInfo059.intercept"),
 ("<span>'+o.per+' por rodada</span><span>'+(o.win?'+'+o.win+' por vitória':'sem bônus')+'</span><span>Temporada: ~'+(Math.round((o.per*38+(o.win?Math.round(o.win*38*.4):0))*10)/10)+'</span>","<span>'+money27(o.per)+' por rodada</span><span>'+(o.win?'+'+money27(o.win)+' por vitória':'sem bônus')+'</span><span>Temporada: cerca de '+money27(Math.round(o.per*38+o.win*38*.4))+'</span>"),
 ("<b>'+sp.per+'</b>por rodada</span><span><b>'+(sp.win||'—')+'</b>por vitória</span><span><b>'+s.paid+'</b>recebido","<b>'+money27(sp.per)+'</b>por rodada</span><span><b>'+(sp.win?money27(sp.win):'—')+'</b>por vitória</span><span><b>'+money27(Math.round(s.paid))+'</b>recebido"),
 ("'Contrato até o fim da temporada: '+o.per+' por rodada'+(o.win?' e '+o.win+' por vitória':'')+'.'","'Contrato até o fim da temporada: '+money27(o.per)+' por rodada'+(o.win?' e '+money27(o.win)+' por vitória':'')+'.'"),
 ("chance6(.59+style*.085+(pace-1)*.055)","chance6(.59+(window.TAT150?TAT150.shot(m,s):style*.085)+(pace-1)*.055)"),
 ("let xg=clamp(.132+","let xg=clamp(.132+(window.TAT150?TAT150.xg(m,s):style*.017)+"),
 ("+style*.017+(profile(shooter)","+(profile(shooter)")]
for rel in ['app/index.html','channel-preview/football/game.html']:
  s=(base/rel).read_text();assert old in s and 'tat150' not in s,rel
  for a,b in PATCH:
    assert s.count(a)==1,(rel,a,s.count(a));s=s.replace(a,b)
  s=s.replace(old,V)
  add=''.join(f'<script>window.{v}={rd(f)};</script>' for f,v in DATA if rd(f))
  for n in ['tat150','kit150','img150','prep150','club150']:
    if rd(n+'.css'):add+=f'<style>{rd(n+".css")}</style>'
    if rd(n+'.js'):add+=f'<script>/* {n} */{rd(n+".js")}</script>'
  i=s.rindex('</body>');s=s[:i]+add+s[i:]
  p=out/rel;p.parent.mkdir(parents=True,exist_ok=True);p.write_text(s);print(rel,len(s))
