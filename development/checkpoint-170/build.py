"""Checkpoint 1.7.0 — base de imagens: fotos, escudos e uniformes; CS revisado. Base: 1.6.0.
Uso: python3 development/checkpoint-170/build.py <pasta base> [saída] [versão antiga]"""
from pathlib import Path
import sys,re
V='1.7.0'
d=Path(__file__).resolve().parent;M=d/'modules'
base=Path(sys.argv[1]);out=Path(sys.argv[2]) if len(sys.argv)>2 else d/'output'
old=sys.argv[3] if len(sys.argv)>3 else '1.6.0'
rd=lambda n:(M/n).read_text() if (M/n).exists() else ''
DATA=[('photo170.json','PHOTO170'),('badge170.json','BADGE170'),('cs170.json','CSIMG170'),('kitimg170.json','KITIMG170')]
MODS=['photo170','pack170','badge170','kit170','cs170','fix170']
PATCH=[
 ("window.KIT150={kits,url,","window.KIT150={kits,url,learn,"),
 ("const uc={};function url(p,t){const f=","const uc={};function url(p,t){const e170=window.KITIMG170&&KITIMG170[p[0]+t];if(e170)return 'data:image/png;base64,'+e170;const f="),
 ("'+fm.cash+' cr</b></span><span><small>Saldo por rodada","'+money27(fm.cash)+'</b></span><span><small>Saldo por rodada"),
 ("(até 5 cr./rodada)","(até R$ 500 mil por rodada)"),("por até 4 cr./rodada","por até R$ 400 mil por rodada"),
 ("'</td><td>'+esc(n)+(c.extra[n]?' <small class=\"muted\">· local</small>':'')","'</td><td>'+(window.BADGE170?clubBadge8(fm.teams.find(t=>t.name===n)||{name:n},'t170'):'')+esc(n)+(c.extra[n]?' <small class=\"muted\">· local</small>':'')"),
 ("'</b><small>'+esc(x.from)+' → '+esc(x.to)","'</b><small>'+(window.mini170?mini170(x.from):'')+esc(x.from)+' → '+(window.mini170?mini170(x.to):'')+esc(x.to)"),
 ("(i+1)+'º</b><span>'+esc(p.n)+'<small>'","(i+1)+'º</b>'+(window.face170?face170(p)||'<i></i>':'')+'<span>'+esc(p.n)+'<small>'"),
 ("(p?'<h3>'+esc(p.n)+'</h3><p>'+esc(p.t)","(p?(window.face170?face170(p,'award170'):'')+'<h3>'+esc(p.n)+'</h3><p>'+esc(p.t)"),
 ("&&!lock.has(p.id)&&p.skill>=floor+3","&&!lock.has(p.id)&&(p.age13??26)<=34&&p.mv170!==fm.season&&p.skill>=floor+3"),
 ("const pl=(t.players||[]).slice().sort(","const pl=/deixa o /.test(String(x.text))?pool.map(q=>q.p).find(p=>String(x.text).includes(p.name+' deixa o '))||null:(t.players||[]).slice().sort("),
 ("S.players=S.players.filter(x=>x!==p);p.energy=100;","S.players=S.players.filter(x=>x!==p);p.energy=100;p.mv170=fm.season;"),
 ("if(need>=3&&fee<=w.clubs[b.id].cash-25)","if(need>=3&&p.mv170!==fm.season&&(p.age13??26)<=34&&fee<=w.clubs[b.id].cash-25)"),
 ("b.players.push(p);p.term7=114;p.morale7=85;","b.players.push(p);p.term7=114;p.mv170=fm.season;p.morale7=85;"),
 ("if(x.kind==='mercado'){const m=text.match(/·\\s*([^·→]+?)\\s*→\\s*([^·]+?)\\s*·\\s*(.+)$/);","if(x.kind==='mercado'){const d170=text.match(/ deixa o (.+?) e assina com o (.+?)(?: por cerca de (.+?))?(?:;.*)?\\.?$/),m=text.match(/·\\s*([^·→]+?)\\s*→\\s*([^·]+?)\\s*·\\s*(.+)$/)||(d170&&[0,d170[1],d170[2],d170[3]||'livre']);"),
 ("function health(){const left","window.HEALTH170=()=>{HV170=null;health();return HV170};let HV170=null;function health(){const left"),
 ("tips=[];\n","tips=[];HV170=end;\n"),
]
MULTI=[("class=\"worldcrest059\" src=\"'+esc(t.logo)+'\"","class=\"worldcrest059\" src=\"'+esc(window.L170?L170(t.logo):t.logo)+'\"",2),("class=\"wc079\" src=\"'+esc(t.logo)+'\"","class=\"wc079\" src=\"'+esc(window.L170?L170(t.logo):t.logo)+'\"",1),
 ("<img src=\"'+t.logo+'\" alt=\"\" referrerpolicy","<img src=\"'+(window.L170?L170(t.logo):t.logo)+'\" alt=\"\" referrerpolicy",4)]
for rel in ['app/index.html','channel-preview/football/game.html']:
  s=(base/rel).read_text();assert 'badge170' not in s,rel
  for a,b in PATCH:
    assert s.count(a)>=1,(rel,a,s.count(a))
    if s.count(a)>1:print('  repetido',s.count(a),a[:50])
    s=s.replace(a,b)
  for a,b,n in MULTI:
    assert s.count(a)==n,(rel,a,s.count(a));s=s.replace(a,b)
  s=s.replace(old,V)
  add=''.join(f'<script>window.{v}={rd(f)};</script>' for f,v in DATA if rd(f))
  for n in MODS:
    if rd(n+'.css'):add+=f'<style>{rd(n+".css")}</style>'
    if rd(n+'.js'):add+=f'<script>/* {n} */{rd(n+".js")}</script>'
  i=s.rindex('</body>');s=s[:i]+add+s[i:]
  p=out/rel;p.parent.mkdir(parents=True,exist_ok=True);p.write_text(s);print(rel,len(s))
