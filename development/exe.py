"""Gera os dois aplicativos do Windows a partir do site (app/index.html), sem os minigames, as contas e as salas online.
Uso: exe.py <app/index.html> <saída Sacasfoot.exe> <saída CS Manager.exe>"""
from pathlib import Path
import sys,re
d=Path(__file__).resolve().parent/'exe';src,foot,cs=sys.argv[1:4];s=Path(src).read_text()
def tira(s,ini,troca=''):
  p=[m for m in re.finditer(r'<(script|style)\b[^>]*>(?=\s*'+re.escape(ini)+')',s)];assert len(p)==1,(ini,len(p))
  t=p[0].group(1);e=s.index('</'+t+'>',p[0].end())+len(t)+3;return s[:p[0].start()]+(troca and '<script>'+troca+'</script>')+s[e:]
MINI=['/* placar090 */','window.PHOTOTS160=','window.POS160=','/* leilao110 */','window.RASTRO_DB=','/* rastro140 */','/* pon170 */','.r140{','/* 1.7 — Placar online */','window.ESC228=','/* 2.0.28 — Jogo da Velha','/* mg228 */']
assert s.count('"target":"portal"')==1
for alvo,titulo,fora,out in[('fm','Sacasfoot',('window.CSIMG170=','window.CSIMG170={p:{},t:{}};'),foot),('cs','CS Manager',('window.PHOTO170=','window.PHOTO170={};'),cs)]:
  c=s
  for m in MINI:c=tira(c,m)
  c=tira(c,*fora).replace('"target":"portal"','"target":"%s"'%alvo);c=re.sub(r'<title>[^<]*</title>','<title>%s</title>'%titulo,c,count=1)
  c,n=re.subn(r'"(dado|carreira|trajetoria)":"data:image/[^"]*"',r'"\1":""',c);assert n==3,n  # capas dos jogos antigos do site
  for a,b in[('Seus saves continuam usando o armazenamento anterior. Exporte um backup antes de limpar os dados do navegador.','As carreiras ficam guardadas neste computador. Antes de formatar ou trocar de computador, baixe um backup logo abaixo.'),('neste navegador','neste computador'),('Antes de limpar os dados do navegador, baixe um backup logo abaixo.','Antes de formatar ou trocar de computador, baixe um backup logo abaixo.'),('Para o backup em nuvem, utilize a versão online.','')]:
    assert a in c,a;c=c.replace(a,b)
  # trava de rede: o aplicativo só conversa com o site do jogo, o GitHub das atualizações e o servidor de votos; imagens podem vir de https
  csp="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline' https://fonts.googleapis.com; font-src data: app: https://fonts.gstatic.com; img-src data: blob: file: app: https:; media-src data: blob: file: app:; connect-src 'self' app: data: blob: https://raw.githubusercontent.com https://tadesacas.pages.dev https://tadesacas-salas.nossavi.workers.dev; base-uri 'none'; form-action 'none'; object-src 'none'; frame-src 'none'"
  h=c.index('<head>')+6;c=c[:h]+'<meta http-equiv="Content-Security-Policy" content="'+csp+'">'+c[h:]
  i=c.rindex('</body>');c=c[:i]+'<style>'+(d/'exe.css').read_text()+'</style><script>'+(d/'exe.js').read_text()+'</script>\n'+c[i:]
  Path(out).write_text(c);print(titulo,len(s),'→',len(c))
