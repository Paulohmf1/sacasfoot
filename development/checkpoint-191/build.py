"""Checkpoint 1.9.1 — revisão geral das telas (Sacasfoot e CS). Base: 1.9.0.
Uso: python3 development/checkpoint-191/build.py <pasta base> <saída> [versão antiga]
Gera também <saída>/cs/game.html (aplicativo do CS)."""
from pathlib import Path
import sys,re
V='1.9.1'
d=Path(__file__).resolve().parent;M=d/'modules';base=Path(sys.argv[1]);out=Path(sys.argv[2]);old=sys.argv[3] if len(sys.argv)>3 else '1.9.0'
PATCH=[
 ("'\\')\">'+esc(s)+'</button>').join('')+'</div>'+body+'</section>'","'\\')\">'+esc(s===C.nat.h?'Prêmios nacionais':s)+'</button>').join('')+'</div>'+body+'</section>'"),
 ("' mensagem'+(unread32()>1?'s':'')","' mensage'+(unread32()>1?'ns':'m')"),
 ("own().filter(p=>unavailable(p)||p.cover).map(p=>`<p class=\"hint\">${p.name} · ${p.cover?'Improvisado em '+p.cover:p.reason+","own().filter(p=>unavailable(p)).map(p=>`<p class=\"hint\">${p.name} · ${p.reason+"),
 ("else if(c.contains('forms24')||c.contains('board')||","else if(c.contains('forms24')||c.contains('lg097')||c.contains('board')||"),
 ("w.games.filter(g=>g.mine).length+' jogo(s) seu(s) e '+w.games.filter(g=>!g.mine).length+' de outros clubes</b>","((n,k)=>n?n+(n>1?' jogos seus e ':' jogo seu e ')+k+' de outros clubes':k+(k>1?' jogos':' jogo')+' de outros clubes')(w.games.filter(g=>g.mine).length,w.games.filter(g=>!g.mine).length)+'</b>"),
 ("<h2>Obras no estádio</h2><span>Caixa '+fm.cash+'</span>","<h2>Obras no estádio</h2><span>Caixa '+money27(Math.round(fm.cash))+'</span>"),
 ("<span>Caixa atual <b class=\"'+(fm.cash<0?'negative':'positive')+'\">'+fm.cash+'</b></span>","<span>Caixa atual <b class=\"'+(fm.cash<0?'negative':'positive')+'\">'+money27(Math.round(fm.cash))+'</b></span>"),
 ("if(/^[+−-]?\\d+$/.test(v)){let num=+v.replace('−','-');b.textContent=(/^\\+/","if(/^[+−-]?\\d+(\\.\\d+)?$/.test(v)){let num=Math.round(+v.replace('−','-'));b.textContent=(/^\\+/"),
 ("' por '+(p.until-fm.round)+' rodada(s)'","' por '+(p.until-fm.round)+(p.until-fm.round===1?' rodada':' rodadas')"),
 # editor de mapas fora do jogo: a marcação é feita só com o Paulo
 ("function addBtn(){if(!view)return;const cal=view.querySelector('.circuit067')","function addBtn(){return;const cal=view.querySelector('.circuit067')"),
 # escolha da organização: sem recados internos da base
 (" organizações · elencos cruzados com Valve e HLTV; divergências sinalizadas."," organizações para comandar. Escolha a sua ou funde uma do zero."),
 ("['unknown','Sem região verificada']","['unknown','Outras']"),
 ("esc(REG055[x.region]||'Região pendente')","esc(REG055[x.region]||'Internacional')"),
 ("'VRS #'+x.rank:'Ranking não verificado'","'VRS #'+x.rank:'sem ranking'"),
 ("+'</small><small class=\"'+(x.verified?'ok055':'pending055')+'\">'+(x.verified?'Elenco confirmado':'Base anterior · revisão pendente')+'</small></span>","+'</small></span>"),
 ("k===c.next&&!T?btn35('Entrar'","k===c.next&&!T&&!(typeof inv48==='function'&&es.w47&&!inv48(k))?btn35('Entrar'"),
 # torneio sem vaga: o botão levava de volta à Semana sem explicar
 ("+(CIRC28[c.next]?btn35('Entrar no torneio','enter28()','primary'):'')+'</div>'+sum)","+(CIRC28[c.next]?(typeof inv48==='function'&&es.w47&&!inv48(c.next)?btn35('Ver opções da semana','enter28()','primary'):btn35('Entrar no torneio','enter28()','primary')):'')+'</div>'+sum)"),
]

# motor do CS: ângulos marcados
CSP=[
 ("c.save();c.fillStyle='#090c12ed';c.fillRect(285,5,390,37);","const cx191=window.ANG191&&!v.result?ANG191.clockX():480,w191=v.result?390:124;c.save();c.fillStyle='#090c12ed';c.fillRect(cx191-w191/2,5,w191,33);"),
 ("c.fillText(v.result||((v.fuse!=null?'C4  ':'')+Math.floor(n/60)+':'+String(n%60).padStart(2,'0')+'   ·   '+v.label),480,30);","c.fillText(v.result||((v.fuse!=null?'C4  ':'')+Math.floor(n/60)+':'+String(n%60).padStart(2,'0')),cx191,28);"),
 ("p.h33+=d*Math.min(1,real*7)}}","p.h33+=d*Math.min(1,real*7)}else{const t=window.ANG191?.aim(p);if(t!=null){const d=Math.atan2(Math.sin(t-p.h33),Math.cos(t-p.h33));p.h33+=d*Math.min(1,real*7)}}}"),
 (" live50.set(m,v);\n function end("," live50.set(m,v);const ang191=window.ANG191?.plan(m.map,grid)||null;\n function end("),
 ("    else if(rotated058||(elapsed>24&&","    else if(ang191&&!rotated058&&lane===zone&&i!==runner&&elapsed<=ANG191.stage&&ANG191.cell(ang191,'tr',k,zone)!=null)dest=visible?cells[k]:ANG191.cell(ang191,'tr',k,zone);\n    else if(rotated058||(elapsed>24&&"),
 ("   }else if(planted){dest=i===retaker||i===defuser?bomb:cover[k]}\n   else if((known","   }else if(planted){dest=i===retaker||i===defuser?bomb:cover[k]}\n   else if(ang191&&!(known&&elapsed>12&&lane!==zone)&&!(lane===zone&&ANG191.breach(v,up,atk,gp058))&&ANG191.cell(ang191,'ct',k,lane)!=null)dest=ANG191.cell(ang191,'ct',k,lane);\n   else if((known"),
 ("v.post071=postSpots071(grid,grid.point(bomb));","v.post071=postSpots071(grid,grid.point(bomb));if(ang191)v.post071=ANG191.post(m.map,grid,grid.point(bomb),v.post071);"),
 ("-MAPX100.cov(m.map,grid,v.xy[5+j]))*.07:0),.08,.92);","-MAPX100.cov(m.map,grid,v.xy[5+j]))*.07:0)+(ang191?(ANG191.hold(m.map,grid,v.xy[i],v.xy[5+j])-ANG191.hold(m.map,grid,v.xy[5+j],v.xy[i]))*ANG191.bonus:0)+(window.ANG191?(atk===0?1:-1)*(ANG191.bal[m.map]||0):0),.08,.92);"),
 ("MAPX100.cov(m.map,grid,v.xy[s?5+k:k])>0?'do cover':'');attack(","MAPX100.cov(m.map,grid,v.xy[s?5+k:k])>0?'do cover':'');if(!wb&&ang191&&ANG191.hold(m.map,grid,v.xy[s?5+k:k],v.xy[s?other:5+other]))window.WHY100='segurando o ângulo';attack("),
 ("src=l.cover||l.wb||l.blind?l:o;","src=o.cover?o:l;"),
]
PATCH+=CSP
MAPS=[p.read_text().strip() for p in sorted((d/'maps').glob('*.txt'))]
for rel in ['app/index.html','channel-preview/football/game.html']:
  s=(base/rel).read_text();assert 'rev191' not in s and s.count(old)>=1,rel
  for a,b in PATCH:
    if not s.count(a) and rel!='app/index.html':print('  sem este trecho no Sacasfoot:',a[:60]);continue
    assert s.count(a)>=1,(rel,a);s=s.replace(a,b)
  for p in ['content="%s"','Tá de Sacas · %s','"version":"%s"','Versão %s ·']:s=s.replace(p%old,p%V)
  add='<style>'+(M/'rev191.css').read_text()+'</style><script>/* rev191 */'+(M/'rev191.js').read_text()+'</script>'
  if 'window.MAPX100=' in s:add+='<script>/* maps191 */'+(M/'maps191.js').read_text().replace('__MAPAS191__',__import__('json').dumps(MAPS,ensure_ascii=False))+'</script>'
  i=s.rindex('</body>');s=s[:i]+add+s[i:]
  p=out/rel;p.parent.mkdir(parents=True,exist_ok=True);p.write_text(s);print(rel,len(s))
  if rel=='app/index.html':
    c=s;assert c.count('"target":"portal"')==1;c=c.replace('"target":"portal"','"target":"cs"');c=re.sub(r'<title>[^<]*</title>','<title>CS Manager</title>',c,count=1)
    c,n=re.subn(r'<script>window\.PHOTO170=\{.*?\};</script>','<script>window.PHOTO170={};</script>',c,count=1,flags=re.S);assert n==1
    q=out/'cs/game.html';q.parent.mkdir(parents=True,exist_ok=True);q.write_text(c);print('cs/game.html',len(c))
