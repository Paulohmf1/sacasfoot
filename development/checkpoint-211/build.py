"""Uso: build.py <html base> <saída> <versão antiga> <versão nova>
Homônimos: a fonte dos elencos repete o mesmo número de jogador para pessoas diferentes em clubes diferentes.
A foto passa a ser escolhida pela liga do clube (número da camisa desempata); sem certeza, sai a silhueta."""
from pathlib import Path
import sys
src,out,old,V=sys.argv[1:5];s=Path(src).read_text();assert '/* homon211 */' not in s
for p in ['content="%s"','Tá de Sacas · %s','"version":"%s"','Versão %s ·']:s=s.replace(p%old,p%V)
assert 'sacas-versao" content="'+V+'"' in s
def r(a,b):
  global s
  assert s.count(a)==1,(s.count(a),a[:60]);s=s.replace(a,b)
r("for(const x of t.players)LG.set(String(x.id),l.code);return LG.get(id)||null}",
"""for(const x of t.players){const k=String(x.id);if(LG.has(k)){if(!AMB.has(k))AMB.set(k,[ONE.get(k)]);AMB.get(k).push([l.code,String(x.num??''),t.name])}else ONE.set(k,[l.code,String(x.num??''),t.name]);LG.set(k,l.code)}return LG.get(id)||null}
/* homon211 */
const PL={},AMB=new Map(),ONE=new Map(),tk=s=>new Set(String(s).toLowerCase().normalize('NFD').replace(/[^a-z0-9 ]/g,'').split(' ').filter(w=>w.length>1&&!/^(fc|sc|cd|rc|ac|cf|real|club|united|city|deportivo|atletico|sporting|racing|jong|de|la|ii)$/.test(w)));
function same(L){const b=tk(L[0][2]);return L.every(x=>x[0].split('.')[0]===L[0][0].split('.')[0]&&[...tk(x[2])].some(w=>b.has(w)))}
function pick(p,id){leagueOf(p,id);const L=AMB.get(id);if(!L||same(L)){if(L)L.forEach(x=>{if(!S[x[0]])load(x[0])});return P[id]||null}
 const n=String(p.num22??''),h=L.filter(x=>x[1]&&x[1]===n);if(h.length!==1)return null;if(!S[h[0][0]])load(h[0][0]);return PL[h[0][0]]?.[id]||null}""")
r("Object.assign(P,j);\n","PL[c]=j;Object.assign(P,j);\n")
r("if(P[id])return '<img class=\"'+esc(cls)+'\" src=\"data:image/webp;base64,'+P[id]+","const f=pick(p,id);if(f)return '<img class=\"'+esc(cls)+'\" src=\"data:image/webp;base64,'+f+")
r("return id&&P[id]&&typeof page!=='undefined'&&page==='fm'&&!p.photo8?'data:image/webp;base64,'+P[id]:f0","const f=id&&typeof page!=='undefined'&&page==='fm'&&!p.photo8?pick(p,id):null;return f?'data:image/webp;base64,'+f:f0")
import re
s,n=re.subn(r'"245858":"UklG[^"]*",?','',s,count=1);assert n==1  # Renan Lodi: era um recorte de camisa
o=Path(out);o.parent.mkdir(parents=True,exist_ok=True);o.write_text(s);print(o,len(s))
