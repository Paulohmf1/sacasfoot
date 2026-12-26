"""Checkpoint 2.0.0 — CS refeito (semana e telas), Nuke em dois andares e Editor de times em aba própria. Base: 1.9.2.
Uso: python3 development/checkpoint-200/build.py <pasta base> <saída> [versão antiga]. Gera app, football e cs/game.html."""
from pathlib import Path
import sys,re,json
V='2.0.0'
d=Path(__file__).resolve().parent;M=d/'modules';base=Path(sys.argv[1]);out=Path(sys.argv[2]);old=sys.argv[3] if len(sys.argv)>3 else '1.9.2'
CS=[
 # andares ligados por acessos: [cima, baixo, nome]; o duto só desce
 ("const queue=new Int32Array(w*h),seen=new Uint8Array(w*h),dirs=[1,-1,w,-w];","const queue=new Int32Array(w*h),seen=new Uint8Array(w*h),dirs=[1,-1,w,-w],LK=M.links||[],use=()=>grid.only?LK.filter(l=>l[2]===grid.only):LK,mates=k=>{const o=[];for(const [a,b] of LK){if(k===a)o.push(b);if(k===b)o.push(a)}return o},from=k=>{const o=[];for(const [a,b,n] of use()){if(k===b)o.push(a);if(k===a&&n!=='Duto')o.push(b)}return o};"),
 ("for(let j=0;j<n;j++)for(const dx of dirs){\n   const k=queue[j]+dx;if(mask[k]&&!seen[k]){seen[k]=1;queue[n++]=k}\n  }","for(let j=0;j<n;j++){for(const dx of dirs){\n   const k=queue[j]+dx;if(mask[k]&&!seen[k]){seen[k]=1;queue[n++]=k}\n  }if(LK.length)for(const k of mates(queue[j]))if(mask[k]&&!seen[k]){seen[k]=1;queue[n++]=k}}"),
 ("for(const d of dirs)if(seen[k+d]&&!next[k+d]){next[k+d]=k;queue[n++]=k+d}","for(const d of dirs)if(seen[k+d]&&!next[k+d]){next[k+d]=k;queue[n++]=k+d}\n   if(LK.length)for(const q of from(k))if(seen[q]&&!next[q]){next[q]=k;queue[n++]=q}"),
 ("if(cache.has(goal))return cache.get(goal);\n  let n=1;queue[0]=goal;","const ck=grid.only?goal+grid.only:goal;if(cache.has(ck))return cache.get(ck);\n  let n=1;queue[0]=goal;"),
 ("if(cache.size>=12)cache.delete(cache.keys().next().value);\n  cache.set(goal,next)","if(cache.size>=(LK.length?36:12))cache.delete(cache.keys().next().value);\n  cache.set(ck,next)"),
 ("const grid={path,point,snap,clear,","const grid={only:null,links:LK,path,point,snap,clear,"),
 # cada um desce por um acesso; com a C4 armada ou pouco tempo, vale o caminho mais curto
 ("const next=grid.path(dest);let steps=","if(grid.links.length){v.rt200??=(()=>{const h=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};return [...h([null,'Rampa','Rampa','Secret','Secret']),...h([null,null,'Rampa','Rampa','Secret'])]})();grid.only=planted||v.time<45?null:v.rt200[(s===atk?0:5)+i]}const next=grid.path(dest);grid.only=null;let steps="),
 ("f=progress%1;\n return [a[0]","f=progress%1;\n if(Math.hypot(b[0]-a[0],b[1]-a[1])>40)return f<.5?a:b;\n return [a[0]"),
 ("hex(th[4]),[96,150,190]]","hex(th[4]),[96,150,190],[150,185,130]]"),
 ("c.fillText('▦ azul: nível inferior (B, Secret)',16,526)",""),
]
FM=[
 ("['Visão geral','Estádio','Finanças'].includes(tab)","['Visão geral','Estádio','Finanças','Editor'].includes(tab)"),
 ("<h2>Administração do clube</h2><div>'+['Visão geral','Estádio','Finanças'].map(","<h2>Administração do clube</h2><div>'+['Visão geral','Estádio','Finanças','Editor'].map("),
 (" <button onclick=\"openEditor27(\\'base\\')\">✏️ Editor de times</button>'"," <button class=\"edl200\" onclick=\"openEditor27(\\'base\\')\">Editor de times</button>'"),
 ("<span>✏️</span><div><b>Editor de times</b><small>Mude nomes, idades, posições e força dos jogadores desta carreira, ou prepare um patch para a turma.</small></div>","<div><b>Editor de times</b><small>Mude nomes, idades, posições e força dos jogadores. Vale só para esta carreira.</small></div>"),
]
nk=json.loads((d/'data/nuke.json').read_text())
for rel in ['app/index.html','channel-preview/football/game.html']:
  s=(base/rel).read_text();app=rel=='app/index.html'
  if not app:
    m=re.search(r'sacas-versao" content="([^"]+)"',s);o2=m.group(1)
  else:o2=old
  assert '/* week200 */' not in s and s.count(o2)>=1,rel
  for a,b in FM+(CS if 'const MAP34=' in s else []):
    if not s.count(a) and not app:print('  não existe no Sacasfoot:',a[:60]);continue
    assert s.count(a)>=1,(rel,a);s=s.replace(a,b)
  for p in ['content="%s"','Tá de Sacas · %s','"version":"%s"','Versão %s ·']:s=s.replace(p%o2,p%V)
  add='<style>/* cs200 */'+(M/'cs200.css').read_text()+(M/'fm200.css').read_text()+'</style>'
  if '/* maps191 */' in s:add+='<script>/* nuke200 */'+(M/'nuke200.js').read_text().replace('__NUKE200__',json.dumps(nk,ensure_ascii=False))+'</script>'
  if app:add+='<script>/* week200 */'+(M/'week200.js').read_text()+'</script><script>/* views200 */'+(M/'views200.js').read_text()+'</script>'
  if '/* maps191 */' in s:
    maps=[p.read_text().strip() for p in sorted((d.parent/'checkpoint-191/maps').glob('*.txt')) if p.stem!='nuke'];maps.append((d/'data/nuke.txt').read_text().strip());bal=json.loads((d.parent/'checkpoint-192/bal.json').read_text())
    i=s.index('/* maps191 */');h,t=s[:i],s[i:]
    t,n=re.subn(r'const TXT=\[.*?\],A=\{\}',lambda m:'const TXT='+json.dumps(maps,ensure_ascii=False)+',A={}',t,count=1,flags=re.S);assert n==1
    t,n=re.subn(r'window\.ANG191=\{bal:\{[^}]*\}',lambda m:'window.ANG191={bal:'+json.dumps(bal,ensure_ascii=False),t,count=1);assert n==1
    s=h+t
  i=s.rindex('</body>');s=s[:i]+add+s[i:]
  p=out/rel;p.parent.mkdir(parents=True,exist_ok=True);p.write_text(s);print(rel,len(s))
  if app:
    assert s.count('"target":"portal"')==1;c=s.replace('"target":"portal"','"target":"cs"');c=re.sub(r'<title>[^<]*</title>','<title>CS Manager</title>',c,count=1)
    c,n=re.subn(r'<script>window\.PHOTO170=\{.*?\};</script>','<script>window.PHOTO170={};</script>',c,count=1,flags=re.S);assert n==1
    q=out/'cs/game.html';q.parent.mkdir(parents=True,exist_ok=True);q.write_text(c);print('cs/game.html',len(c))
