"""Uso: build.py <app/index.html base> <saída> <versão antiga> <versão nova>. Depois rode development/exe.py."""
from pathlib import Path
import sys
d=Path(__file__).resolve().parent;src,out,old,V=sys.argv[1:5];s=Path(src).read_text()
def sub(a,b,n=1):
  global s
  assert s.count(a)==n,(s.count(a),a);s=s.replace(a,b)
# cs238.js passa a ser o desta pasta (torneio nacional como mais uma opção da janela)
antigo=(d.parent/'checkpoint-238/modules/cs238.js').read_text();sub(antigo,(d/'modules/cs238.js').read_text())
# ranking: equipe nova parte dos pontos dela, e as acrescentadas guardam os pontos reais
sub("v<1000&&!(P[n]||[]).some(x=>/Nova organização/.test(x.ev))?1000:v","v<1000&&!(P[n]||[]).some(x=>/Nova organização|Ranking da Valve/.test(x.ev))?1000:v")
sub("V.r[nm]=Math.max(100,V.r[nm]+v)","V.r[nm]=Math.max(100,V.r[nm]+v*(window.gan239?.(nm,V.r[nm])||1))")
# metas de quem está começando: pódio nos torneios pequenos
sub("pl=r<=4?4:r<=12?8:16;","pl=r<=4?4:r<=12?8:r>60&&es.home239?4:16;")
sub("&&!(y.b238&&x.tgt<16)","&&!(y.b238&&x.tgt<16&&!x.c239)")
sub("{k:'top',tgt:pl,n:2,","{k:'top',tgt:pl,n:2,c239:r>60&&es.home239?1:0,")
sub("{esCost(150,'Meta da temporada');","{const bm=bon239(150);esCost(bm,'Meta da temporada');")
sub("Bônus de US$ 150 mil.',[])}","Bônus de US$ '+bm+' mil.',[])}")
sub("bon=n>=2?[0,0,60,140,260][n]:0;","bon=n>=2?bon239([0,0,60,140,260][n]):0;")
# calendário e textos para o torneio nacional
sub("ev(i).kind==='regional'?'Circuito de acesso':'Tier S')+' · '","ev(i).kind==='regional'?'Circuito de acesso':ev(i).kind==='nacional'?'Nacional':'Tier S')+' · '")
sub("ev(k).kind==='regional'?'Circuito de acesso':'16 equipes')+","ev(k).kind==='regional'?'Circuito de acesso':ev(k).kind==='nacional'?'Torneio nacional · 16 equipes':'16 equipes')+")
sub("'Quem ficou fora dos grandes, em divisões por nível':'12 convidados","'Quem ficou fora dos grandes, em divisões por nível':ev(k).kind==='nacional'?'Equipes da mesma cena que não estão nos torneios maiores':'12 convidados")
sub("s:opt238(k).map(o=>E(o.n))","s:opt238(k).filter(o=>o.st!=='out').map(o=>E(o.n))")
FEM='/^(ESL|BLAST|CCT|Chall|Pro|Gamers Club Liga|Aorus|Odyssey|Roman|European|Svenska|Dust2|Eagle|United21|Copa|arrmy)/'
sub('/^(ESL|BLAST|Pro)/',FEM,3);sub('/^(ESL|BLAST|CCT|Chall|Pro)/',FEM)
sub("d:'Prêmio de '+usd33(hist.money||0)+'. Vocês","d:(hist.money?'Prêmio de '+usd33(hist.money)+'. ':'')+'Vocês")
i=s.rindex('</body>');s=s[:i]+'<style>'+(d/'modules/cs239.css').read_text()+'</style><script>'+(d/'modules/cs239.js').read_text().replace('/*CENAS*/[]',(d/'modules/cenas239.json').read_text())+'</script>\n'+s[i:]
for p in ['content="%s"','Tá de Sacas · %s','"version":"%s"','Versão %s ·']:s=s.replace(p%old,p%V)
assert 'sacas-versao" content="'+V+'"' in s
Path(out).write_text(s);print(out,len(s))
