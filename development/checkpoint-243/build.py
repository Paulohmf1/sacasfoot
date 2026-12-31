"""Uso: build.py <app/index.html base> <saída> <versão antiga> <versão nova>. Depois rode development/exe.py."""
from pathlib import Path
import sys
d=Path(__file__).resolve().parent;src,out,old,V=sys.argv[1:5];s=Path(src).read_text()
def sub(a,b,n=1):
  global s
  assert s.count(a)==n,(s.count(a),a);s=s.replace(a,b)
# salvar: a cópia .bak era gravada antes do save e dobrava o espaço; sem espaço, o save principal nem era tentado
sub(""" const key=prefix+slot,old=localStorage.getItem(key)
 if(old&&old!==JSON.stringify(fm)&&readStore(key)?.round!==fm.round)localStorage.setItem(key+'.bak',old)
 localStorage.setItem(key,JSON.stringify(fm));""",""" const key=prefix+slot,novo=JSON.stringify(fm)
 try{localStorage.setItem(key,novo)}catch{for(const i of [0,1,2])localStorage.removeItem(prefix+i+'.bak');localStorage.setItem(key,novo)}
 """)
# patrocínios
sub("if(!s.spons&&fm.round>=2&&fm.round<36){const L","if(!window.sp243&&!s.spons&&fm.round>=2&&fm.round<36){const L")
sub("['Visão geral','Estádio','Finanças','Editor'].includes(tab)","['Visão geral','Estádio','Finanças','Patrocínios','Editor'].includes(tab)")
sub("['Visão geral','Estádio','Finanças','Editor'].map(t=>","['Visão geral','Estádio','Finanças','Patrocínios','Editor'].map(t=>")
sub("/^Patrocínio master|^Bônus .* vitória$/.test(t)&&!/^Bônus de vitória/.test(t)?['👕','Patrocínio master']","/^Patrocínio|^Ação com |^Meta cumprida · |^Bônus .* vitória$/.test(t)&&!/^Bônus de vitória/.test(t)?['👕','Patrocínios']")
sub("if(s?.spons?.brand)out.push(s.spons.brand);","if(s?.spons?.brand)out.push(s.spons.brand);for(const c of Object.values(s?.sp243?.c||{}))out.push(c.brand);")
sub("sp=(s.spons?s.spons.per+s.spons.win*.4:(sponsorOffers25()[1]?.per||0))*left","sp=sp243.prev()*left")
sub("tips.push('Escolha o patrocinador master abaixo. Sem escolha, a diretoria assina a proposta equilibrada na 2ª rodada.')","tips.push('A camisa está sem patrocinador principal. Escolha em Patrocínios; sem escolha, a diretoria assina na 2ª rodada.')")
i=s.index("+box('Patrocinador',(sp?''");j=s.index("+box('Entradas e saídas',",i);s=s[:i]+"+box('Patrocínios',sp243.html(sp243.C),'pt243')"+s[j:]
sub("<p class=\"mt2\">Nenhum movimento ainda. Salários, prêmios e patrocínio aparecem aqui.</p>')","<p class=\"mt2\">Nenhum movimento ainda. Salários, prêmios e patrocínio aparecem aqui.</p>','ex243')")
# CS: renovação recolhida enquanto o contrato está longe do fim
sub("<div class=\"rn2\"><small>Renovar</small><p class=\"rnt236\">'","<details class=\"rn2 rn243\"'+(ct<=3?' open':'')+'><summary>Renovar contrato</summary><p class=\"rnt236\">'")
sub("<small>luvas '+M(ren236(p,n).fee)+'</small></button>').join('')+'</div></div></div></article>'","<small>luvas '+M(ren236(p,n).fee)+'</small></button>').join('')+'</div></details></div></article>'")
# cena de título: taça desenhada, papel picado e prêmio com a unidade certa
sub("detail:'$ '+money(h.money||0),detailSub","detail:usd33(h.money||0),detailSub")
sub('<div class="s61-trophy" aria-hidden="true"><i></i><b></b><span></span></div>',(d/'modules/taca243.svg').read_text().strip())
m=d/'modules';css=''.join((m/(n+'.css')).read_text() for n in('spons243','guard243','enx243'));js=''.join('<script>'+(m/(n+'.js')).read_text()+'</script>\n' for n in('spons243','guard243','enx243'))
i=s.rindex('</body>');s=s[:i]+'<style>/* 2.0.43 */\n'+css+'</style>'+js+s[i:]
for p in ['content="%s"','Tá de Sacas · %s','"version":"%s"','Versão %s ·']:s=s.replace(p%old,p%V)
assert 'sacas-versao" content="'+V+'"' in s
Path(out).write_text(s);print(out,len(s))
