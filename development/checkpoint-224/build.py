"""Uso: build.py <html base> <saída> <versão antiga> <versão nova> [saída do CS]. Rodar em app/index.html (com a saída do CS Manager.exe) e em channel-preview/football/game.html (Sacasfoot.exe)."""
from pathlib import Path
import sys,re
d=Path(__file__).resolve().parent;src,out,old,V=sys.argv[1:5];s=Path(src).read_text();cs=s.count('copa52()">Copa das Nações')
def sub(a,b,n=1):
  global s
  assert s.count(a)==n,(s.count(a),a);s=s.replace(a,b)
sub("SUBS27.Elenco.splice(1,0,'Táticas')","SUBS27.Elenco.splice(1,0,'Escalações salvas')");sub("SUBS27.Elenco.includes('Táticas')","SUBS27.Elenco.includes('Escalações salvas')")
sub("S27.Elenco==='Táticas'","S27.Elenco==='Escalações salvas'");sub("S27.Elenco=\\'Táticas\\'","S27.Elenco=\\'Escalações salvas\\'")
sub("<h2>Táticas salvas</h2>","<h2>Escalações salvas</h2>");sub("<span>Táticas salvas</span>","<span>Escalações salvas</span>");sub("<h3>Táticas salvas</h3>","<h3>Escalações salvas</h3>")
sub("+ Salvar atual</button>","Salvar esta escalação</button>");sub("Nenhuma tática salva ainda.","Nenhuma escalação salva ainda.")
sub("Tática indisponível: confira os atletas.","Não dá para usar esta escalação: faltam jogadores disponíveis.")
sub("'Excluir a tática '","'Excluir a escalação '")
if cs:sub("Até três carreiras ao mesmo tempo, guardadas neste navegador.","Até três carreiras ao mesmo tempo, guardadas neste aparelho.")
sub("+' neste navegador?'","+' neste aparelho?'");sub("+' deste navegador?'","+' deste aparelho?'")
if cs:sub('<button class="primary" onclick="copa52()">Copa das Nações (arcade)</button>','<button onclick="copa52()">Copa das Nações (arcade)</button>')
i=s.rindex('</body>');s=s[:i]+'<style>'+(d/'modules/app224.css').read_text()+'</style><script>'+(d/'modules/app224.js').read_text()+'</script>\n'+s[i:]
for p in ['content="%s"','Tá de Sacas · %s','"version":"%s"','Versão %s ·']:s=s.replace(p%old,p%V)
assert 'sacas-versao" content="'+V+'"' in s
o=Path(out);o.parent.mkdir(parents=True,exist_ok=True);o.write_text(s);print(o,len(s))
if len(sys.argv)>5:
  assert s.count('"target":"portal"')==1;c=s.replace('"target":"portal"','"target":"cs"');c=re.sub(r'<title>[^<]*</title>','<title>CS Manager</title>',c,count=1)
  c,n=re.subn(r'<script>window\.PHOTO170=\{.*?\};</script>','<script>window.PHOTO170={};</script>',c,count=1,flags=re.S);assert n==1;Path(sys.argv[5]).write_text(c);print(sys.argv[5],len(c))
