"""Checkpoint 1.0.0 — grande atualização: canal de bugs, CS (killfeed com ícones, dados de mapa e editor, IA com cover/varado/ponto cego), Leilão (lance digitado, fotos), polimento geral. Base: 0.99.1."""
from pathlib import Path
import sys
d=Path(__file__).resolve().parent
base=Path(sys.argv[1]) if len(sys.argv)>1 else d.parents[1]
out=Path(sys.argv[2]) if len(sys.argv)>2 else d/'output'
feed_old=None
CS=[("const grid={path,point,snap,clear,sites,starts,spawn,S,P};","const grid={path,point,snap,clear,sites,starts,spawn,S,P,w,h,ox,oy,floor:seen,key};"),
 ("if(range<180&&(range<CS071.close?grid.clear(a,b):grid.clear(a,b,v.zones.filter(z=>!z.fire))))pairs.push({i,j,range});",
  "{const smk=v.zones.filter(z=>!z.fire),vis=range<180&&(range<CS071.close?grid.clear(a,b):grid.clear(a,b,smk)),hid=window.MAPX100&&MAPX100.hidden(m.map,grid,a,b,range);if(vis&&!hid)pairs.push({i,j,range});else if(!vis&&range<150&&window.MAPX100&&MAPX100.wall(m.map,grid,a,b,smk))pairs.push({i,j,range,wb:1})}"),
 ("const {i,j,range}=(direct.length","const {i,j,range,wb}=(direct.length"),
 ("d.timeoutBoost*.025,.08,.92);","d.timeoutBoost*.025+(window.MAPX100?(MAPX100.cov(m.map,grid,v.xy[i])-MAPX100.cov(m.map,grid,v.xy[5+j]))*.07:0),.08,.92);"),
 ("attack(s,k,other,Math.max(12,damage),CS_KITS15[kit][0]);","window.WB100=!!wb;window.WHY100=wb?'pela parede':(window.MAPX100&&MAPX100.cov(m.map,grid,v.xy[s?5+k:k])>0?'do cover':'');attack(s,k,other,Math.max(12,wb?Math.round(damage*.72):damage),CS_KITS15[kit][0]);window.WB100=false;window.WHY100='';"),
 ("function attack(s,i,j,damage,type){\n  const o=1-s;type071=type;","function attack(s,i,j,damage,type){\n  const o=1-s;type071=type;const hk100=o+':'+j;(d.hit100??={})[hk100]=((d.hit100[hk100])||[]).filter(x=>x!==i).concat(i);"),
 ("from50:v.xy[id(s,i)].slice()});\n }","from50:v.xy[id(s,i)].slice()});\n  if(dead){const ev=m.events.at(-1),hs=(d.hit100[hk100]||[]).filter(x=>x!==i);ev.wpn100=type;ev.wb100=!!window.WB100;ev.hs100=type!=='HE'&&type!=='incendiária'&&damage>=62&&Math.random()<.6;if(hs.length)ev.as100=hs.at(-1);if(window.WHY100)ev.text+=' ('+window.WHY100+')';delete d.hit100[hk100]}\n }")]
FIX=[("[...li.childNodes].map(n=>n.textContent)","[...(li?.childNodes||[])].map(n=>n.textContent)")]
MODS=['fb100','cs100','lei100','sf100']
for rel in ['app/index.html','channel-preview/football/game.html']:
  s=(base/rel).read_text();assert '0.99.1' in s and 'fb100' not in s, 'use a 0.99.1 como base'
  if 'function arena50(' in s:
    for a,b in CS:
      assert s.count(a)==1,(rel,a[:60]);s=s.replace(a,b)
    i=s.index(' // kill feed\n');j=s.index(' // C4\n',i);s=s[:i]+(d/'modules/feed_new.txt').read_text()+s[j:]
  c90=d.parent/'checkpoint-090';pj='const PP90={wc:'+(d.parent/'checkpoint-097/modules/wc097.json').read_text()+',cl:'+(d/'modules/clubs100.json').read_text()+'};\n'+(c90/'modules/placar090.js').read_text()
  a1=s.index('<script>/* placar090 */');b1=s.index('</script>',a1)+9;s=s[:a1]+'<script>/* placar090 */'+pj+'</script>'+s[b1:]
  a0=s.index('<script>/* leilao100 */');b0=s.index('</script>',a0)+9
  s=s[:a0]+'<script>/* leilao100 */'+(d/'modules/leilao_src.js').read_text()+'</script><style>'+(d/'modules/lei100.css').read_text()+'</style>'+s[b0:]
  for a,b in FIX:
    if a in s:s=s.replace(a,b)
  s=s.replace('0.99.1','1.0.0')
  add=''
  for m in MODS:
    if not (d/'modules'/(m+'.js')).exists():continue
    css=d/'modules'/(m+'.css');add+=('<style>'+css.read_text()+'</style>' if css.exists() else '')+'<script>/* '+m+' */'+(d/'modules'/(m+'.js')).read_text()+'</script>'
  s=s.replace('</body>',add+'</body>')
  p=out/rel;p.parent.mkdir(parents=True,exist_ok=True);p.write_text(s);print(rel,len(s))
