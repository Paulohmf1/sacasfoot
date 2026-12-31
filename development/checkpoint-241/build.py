"""Uso: build.py <app/index.html base> <saída> <versão antiga> <versão nova>. Depois rode development/exe.py."""
from pathlib import Path
import sys
d=Path(__file__).resolve().parent;src,out,old,V=sys.argv[1:5];s=Path(src).read_text()
def sub(a,b,n=1):
  global s
  assert s.count(a)==n,(s.count(a),a);s=s.replace(a,b)
sub("d.loadout[1]=buyRival50(d.credits[1],d.carry[1],m.turn,m.score,def===1);","d.loadout[1]=rival241(m);")
sub("const odds=clamp(.5+((planted?atk:def)","const odds=clamp(.5+dif241()+((planted?atk:def)")
# força pesa menos em cada duelo: são 2 a 3 trocas por abate, e a diferença se multiplicava até virar goleada
sub("(individual6(own[i])-individual6(op[j]))*.012+(d.loadout[0][i].kit-d.loadout[1][j].kit)*.07+","(individual6(own[i])-individual6(op[j]))*.0065+(d.loadout[0][i].kit-d.loadout[1][j].kit)*.06+")
sub("(mapSkill-csPref15(es.rosters[m.opp],m.map))*.002+d.timeoutBoost","(mapSkill-csPref15(es.rosters[m.opp],m.map))*.0014+d.timeoutBoost")
# quem sobrevive guarda colete, kit e granadas; e o próximo round já abre com a compra indicada
sub(" d.loadout=matrix10((s,i)=>({kit:d.carry[s][i],armor:false,utility:[false,false,false,false]}));d.manual=false;d.timeoutBoost=0;"," d.loadout=guarda241(m,alive);d.manual=false;d.timeoutBoost=0;")
sub("live50.delete(m);finishStep10(m,w===0,site);return false}\n\n\n}\nfunction csMapView15","live50.delete(m);finishStep10(m,w===0,site);if(!m.done){prep241(m);esSave();esDraw()}return false}\n\n\n}\nfunction csMapView15")
i=s.rindex('</body>');s=s[:i]+'<style>'+(d/'modules/cs241.css').read_text()+'</style><script>'+(d/'modules/cs241.js').read_text()+'</script>\n'+s[i:]
for p in ['content="%s"','Tá de Sacas · %s','"version":"%s"','Versão %s ·']:s=s.replace(p%old,p%V)
assert 'sacas-versao" content="'+V+'"' in s
Path(out).write_text(s);print(out,len(s))
