"""Checkpoint 1.6.0 — minigames sobre a 1.5.0: escudos dos clubes (Rastro e Leilão), pular tempo contra o bot no Rastro,
fotos do Leilão pela regra (PHOTO150, silhueta limpa), página inicial e telas dos minigames revisadas.
Uso: python3 build.py <pasta com a 1.5.0> <saída> <versão>. Só troca os blocos dos minigames; o resto da 1.5.0 fica intacto."""
from pathlib import Path
import sys,re
d=Path(__file__).resolve().parent;R=d.parent
sys.path.insert(0,str(R/'checkpoint-140'))
from theme140 import transform
base=Path(sys.argv[1]);out=Path(sys.argv[2]);ver=sys.argv[3];OLD=sys.argv[4] if len(sys.argv)>4 else '1.5.0'
def rd(p):return (R/p).read_text()
# 2.0.28: só o site; os aplicativos saem do site pelo development/exe.py
for rel in ['app/index.html']:
  s=(base/rel).read_text();OLD=re.search(r'name="sacas-versao" content="([0-9.]+)"',s).group(1)
  # placar
  a=s.index('<script>/* placar090 */');nl=s.index('\n',a)+1;b=s.index('</script>',nl)
  s=s[:nl]+rd('checkpoint-090/modules/placar090.js')+s[b:]
  if '<script>window.CRESTS_PP=' not in s:s=s.replace('<script>/* placar090 */','<script>window.CRESTS_PP='+rd('checkpoint-090/modules/crests_pp.json')+';</script><script>/* placar090 */',1)
  else:
    a=s.index('<script>window.CRESTS_PP=');b=s.index('</script>',a)+9;s=s[:a]+'<script>window.CRESTS_PP='+rd('checkpoint-090/modules/crests_pp.json')+';</script>'+s[b:]
  # leilão (js + css com tema)
  a=s.index('<script>/* leilao110 */');b=s.index('</style>',s.index('</script>',a))+8
  s=s[:a]+'<script>/* leilao110 */'+rd('checkpoint-110/modules/leilao110.js')+'</script><style>'+transform(rd('checkpoint-110/modules/lei110.css'))+'</style>'+s[b:]
  # rastro (banco + css + js)
  a=s.index('<script>window.RASTRO_DB=');b=s.index('</script>',s.index('<script>/* rastro140 */',a))+9
  M=R/'checkpoint-140/modules'
  s=s[:a]+'<script>window.RASTRO_DB='+(M/'rastro140.json').read_text()+';</script><style>'+transform((M/'rastro140.css').read_text())+'</style><script>/* rastro140 */'+(M/'rastro140.js').read_text()+'</script>'+s[b:]
  s=s.replace("const MG=['home','s100','s89','r140']","const MG=['home','s100','s89','r140','p170']")
  s=s.replace("const MG=['home','s100','s89','r140','p170']","const MG=['home','s100','s89','r140','p170','managers','saves','help56','mg214','v228','k228','e228']")
  if "'v228'" not in s:s=s.replace("'help56','mg214']","'help56','mg214','v228','k228','e228']")
  if '<script>window.POS160=' in s:
    a0=s.index('<script>window.POS160=');b0=s.index('</script>',a0)+9;s=s[:a0]+s[b0:]
  s=s.replace('<script>/* leilao110 */','<script>window.POS160='+(d/'modules/pos160.json').read_text()+';</script><script>/* leilao110 */',1)
  if '<script>window.PHOTOTS160=' not in s:s=s.replace('<script>/* leilao110 */','<script>window.PHOTOTS160='+(d/'modules/phototsdb160.json').read_text()+';</script><script>/* leilao110 */',1)
  # página inicial / minigames
  def block(mark,css,js):
    global s
    new='<style>'+css+'</style><script>/* '+mark+' */'+js+'</script>'
    k=s.find('<script>/* '+mark+' */')
    if k<0:s=s.replace('</body>',new+'</body>');return
    a0=s.rfind('<style>',0,k);b0=s.index('</script>',k)+9;s=s[:a0]+new+s[b0:]
  block('home160',(d/'modules/home160.css').read_text(),(d/'modules/home160.js').read_text())
  # 2.0.20: dados do Placar (posições por Copa e dos clubes) entram no lugar dos que estão no app
  import json as _j
  _i=s.index('const PP90={wc:')+len('const PP90={wc:');_d=_j.JSONDecoder();_wc,_e=_d.raw_decode(s,_i)
  s=s[:_i]+_j.dumps(_j.load(open(R/'checkpoint-090/modules/wc089.json')),ensure_ascii=False,separators=(',',':'))+s[_e:]
  _i=s.index(',cl:',s.index('const PP90={wc:'))+4;_cl,_e=_d.raw_decode(s,_i)
  _cp=R/'checkpoint-220/modules/clpos220.json'
  if _cp.exists():
    _P=_j.load(open(_cp));assert len(_P['pos'])==len(_cl['players'])
    for _k,_x in enumerate(_P['pos']):
      if _x:_cl['players'][_k][2]=_x
    for _k,_x in enumerate(_P.get('g',[])):
      if _x:_cl['players'][_k][1]=_x
    _cl['src']=_cl['src'].split(' · posições')[0]+' · posições: '+_P['src']
    s=s[:_i]+_j.dumps(_cl,ensure_ascii=False,separators=(',',':'))+s[_e:]
  # 2.0.20: CSS do Placar com cores em variáveis (tema claro legível); só uma vez
  _i=s.index('.g089{max-width:1280px');_k=s.index('</style>',_i);_c=s[_i:_k]
  if not s[_i-9:_i]=='/*t220*/ ':
    for _a,_b in [('#1a1a1d','#1a1a1c'),('#1c1c20','#1c1c1f'),('#222225','#222226'),('#3a3217','#3a3215')]:_c=_c.replace(_a,_b)
    s=s[:_i]+'/*t220*/ '+transform(_c)+s[_k:]
  S2=R/'checkpoint-214/modules'
  block('site214',(S2/'site214.css').read_text(),(S2/'site214.js').read_text())
  block('pon170',transform((d/'modules/pon170.css').read_text()),(d/'modules/pon170.js').read_text())
  # 2.0.28: Jogo da Velha, Pênaltis e Escalação Misteriosa (dados da Escalação num bloco próprio)
  M228=R/'checkpoint-228/modules'
  if '<script>window.ESC228=' in s:
    a0=s.index('<script>window.ESC228=');b0=s.index('</script>',a0)+9;s=s[:a0]+s[b0:]
  M230=R/'checkpoint-230/modules'
  C228=(M228/'mg228.css').read_text()+(M230/'mg230.css').read_text()
  block('mg228',C228,(M228/'mg228.js').read_text()+'\n'+(M230/'mg230.js').read_text())
  s=s.replace('<style>'+C228+'</style><script>/* mg228 */','<script>window.ESC228='+(M228/'esc228.json').read_text()+';</script><style>'+C228+'</style><script>/* mg228 */',1)
  # versão (só nos lugares que mostram a versão do site)
  for x,y in [('content="'+OLD+'"','content="'+ver+'"'),('Tá de Sacas · '+OLD,'Tá de Sacas · '+ver),('"version":"'+OLD+'"','"version":"'+ver+'"'),('Versão '+OLD+' ·','Versão '+ver+' ·')]:
    assert x in s,(rel,x);s=s.replace(x,y)
  p=out/rel;p.parent.mkdir(parents=True,exist_ok=True);p.write_text(s);print(rel,len(s))
