"""Uso: build.py <app/index.html base> <saída> <versão antiga> <versão nova>. Depois rode development/exe.py."""
from pathlib import Path
import sys
d=Path(__file__).resolve().parent;src,out,old,V=sys.argv[1:5];s=Path(src).read_text()
def sub(a,b,n=1):
  global s
  assert s.count(a)==n,(s.count(a),a);s=s.replace(a,b)
# renovação: preço e pedido verdadeiros
sub("'<button '+(es.match||es.cash<Math.ceil(n*2/3)?'disabled':'')+' onclick=\"renew35('+i+','+n+')\"><b>'+n+' sem.</b><small>'+M(Math.ceil(n*2/3))+'</small></button>'","'<button '+(es.match||es.cash<ren236(p,n).fee?'disabled':'')+' onclick=\"renew35('+i+','+n+')\"><b>'+n+' sem.</b><small>luvas '+M(ren236(p,n).fee)+'</small></button>'")
sub('<div class="rn2"><small>Renovar</small><div>\'','<div class="rn2"><small>Renovar</small><p class="rnt236">\'+renTxt236(p)+\'</p><div>\'')
# assédio e pedido de aumento só enquanto o salário não passou do mercado
sub("raise(){let p=pick47(esPlayers().filter(p=>p.form>=78||p.skill>=86));if(!p)return;","raise(){let p=pick47(esPlayers().filter(p=>(p.form>=78||p.skill>=86)&&!teto236(p)));if(!p)return;")
sub("str28(k)>=str28(es.team)-3));if(!p||!rv)return;","str28(k)>=str28(es.team)-3));if(!p||!rv||teto236(p))return;")
# mercado dos rivais: vontade, sem vaivém, e registro para as notícias
sub("&&roleValue51(p)>need&&!moved.has(p));","&&roleValue51(p)>need&&!moved.has(p)&&ok236(p,j,i));")
sub("t.players[slot.k]={...best.offer,contract:16,energy:100};other.players[ix]={...old,contract:12,energy:100};","t.players[slot.k]={...best.offer,contract:16,energy:100,mv236:now236()};other.players[ix]={...old,contract:12,energy:100,mv236:now236()};mov236({n:best.offer.name,sk:best.offer.skill,to:t.name,from:other.name,out:old.name,fee:best.fee});")
sub("t.players[slot.k]={...free,contract:12,energy:100,fa31:undefined};","t.players[slot.k]={...free,contract:12,energy:100,fa31:undefined,mv236:now236()};mov236({n:free.name,sk:free.skill,to:t.name,from:'',out:old.name,fee:cost});")
sub("const slot=t.players.map((p,k)=>({p,k})).filter(x=>!moved.has(x.p))","const slot=t.players.map((p,k)=>({p,k})).filter(x=>!moved.has(x.p)&&!(x.p.mv236&&now236()-x.p.mv236<7))")
sub("'<small>Round '+m.turn+1+' · '","'<small>Round '+(m.turn+(m.done?0:1))+' · '")
sub("<span>CARREIRA SIMULADA</span>","<span></span>")
sub("detailSub:'Carreira simulada'","detailSub:''")
sub(" if(I<15){n.ppat=0;"," if(I<22){n.ppat=0;")
# início: notícias do circuito
i0=s.index("+box('Notícias',N.length?");i1=s.index("<p class=\"mt2\">Nada por enquanto.</p>')",i0)+len("<p class=\"mt2\">Nada por enquanto.</p>')")
s=s[:i0]+"+box('Notícias',home236(),'',b('Ver todas',newsGo236,'lk2'))"+s[i1:]
sub("' mil e '+Math.round(row[2]*wgt)+' pontos no ranking.'","' mil.'")
# textos de bastidor
sub('Carreira iniciada · circuito 2027. Rankings e resultados posteriores são simulados.','Começa a temporada 2027.')
sub("</ol><p class=\"mt2\">'+(es.season===1?'Datas provisórias da agenda anunciada para 2027. Formatos, vagas e parte dos prêmios são adaptados para o jogo.':'Temporada simulada.')+'</p>'","</ol>'")
sub("date:'abril (previsão)'","date:'abril'")
sub('O adversário responde de acordo com sua afinidade de mapa simulada.','O rival bane e escolhe pelos mapas em que rende mais.')
sub('A organização ocupa uma das cinco vagas da carreira; as demais continuam com os elencos da base atual. Atributos iniciais serão sorteados.','Sua organização entra no lugar de uma equipe do circuito. Os atributos iniciais são sorteados.')
sub("detailSub:'Premiação simulada'","detailSub:'Premiação'")
i=s.rindex('</body>');s=s[:i]+'<style>'+(d/'modules/cs236.css').read_text()+'</style><script>'+(d/'modules/cs236.js').read_text()+'</script>\n'+s[i:]
for p in ['content="%s"','Tá de Sacas · %s','"version":"%s"','Versão %s ·']:s=s.replace(p%old,p%V)
assert 'sacas-versao" content="'+V+'"' in s
Path(out).write_text(s);print(out,len(s))
