"""Uso: build.py <app/index.html base> <saída> <versão antiga> <versão nova>. Depois rode development/exe.py."""
from pathlib import Path
import sys
d=Path(__file__).resolve().parent;src,out,old,V=sys.argv[1:5];s=Path(src).read_text()
def sub(a,b,n=1):
  global s
  assert s.count(a)==n,(s.count(a),a);s=s.replace(a,b)
sub('try{mkt()}catch(e)','try{market233()}catch(e)');sub('window.aiMarket096=mkt;','window.aiMarket096=mkt;mkt.fill=fillAI;')
sub('fm.teams.find(x=>x.name===o.club)','allTeams26().find(x=>x.name===o.club)',2)
sub("let w=world13();if(w.clubs[t.id])w.clubs[t.id].cash-=o.fee;","pay233(t,-o.fee);")
sub("""'<p class="hint">'+esc(o.msg)+'</p>':'')+'<div class="oa27">""","""'<p class="hint">'+esc(o.msg)+'</p>':'')+offer233(o,p,t)+'<div class="oa27">""")
sub("if(!windowOpen()&&why!=='aposentou'){(fm.free057??=[]).push(p);return}","if(why!=='aposentou'){(fm.free057??=[]).push(p);return}")
sub("b:back?[back+' fez o caminho inverso, '+do_(B)+' para '+o(A)+'.']:[]","b:back?[back+' fez o caminho inverso, '+do_(B)+' para '+o(A)+'.']:x.why226?[x.why226]:[]")
sub(" const f=s.match(/^(.+?) (?:demite"," const rf=s.match(/^(.+?) recusa proposta do (.+?) e fica no (.+)$/);if(rf)return {...b,w:5,h:rf[1]+' recusa '+o(rf[2])+' e fica '+no(rf[3]),d:x.why226||'',a:{t:'p',p:rf[1],c:rf[3],l:'Fica '+no(rf[3])}};\n const f=s.match(/^(.+?) (?:demite")
import re
# a regra de esconder os botões do topo valia para qualquer <header> do jogo e apagava as abas do Clube nos aplicativos
sub('.standalone12 header input,.standalone12 header button{display:none}','.standalone12 main>header input,.standalone12 main>header button{display:none}')
# notícias: o botão da tabela completa abre a tela Mundo
sub("go070('Rivais');setTimeout","go070('Mundo');setTimeout")
# textos de bastidor
def cut(rx,to='',n=1):
  global s
  s,k=re.subn(rx,lambda m:to,s);assert k==n,(k,rx)
sub(' (sim.)</small>','</small>');sub('Campeão simulado</span>','Campeão</span>');sub('<p>Competição simulada · ','<p>')
cut(r'<small>Utiliza jovens da sua academia[^<]*</small>');cut(r'<small>Grupos oficiais de 2027;[^<]*</small>');sub(' Confrontos simulados.','',2);cut(r'<p class="hint">Campeonatos simulados em paralelo[^<]*</p>')
sub('Ponto de atenção estimado: ','Ponto de atenção: ');sub('. Notas e modelo tático simulados.','.');sub(' Potencial é uma estimativa do jogo, não uma estatística real.','')
sub(""" <small class="muted">· local</small>""",'');sub(' Clubes marcados como “local” não estão nas Séries A–D e têm elenco gerado.','')
sub('Vencedores calculados pelas estatísticas desta carreira; os nomes seguem as premiações reais.','');sub('gol mais bonito (simulado)','gol mais bonito')
cut(r"<small>Referência: '\+esc\(rows\[0\]\.source\)\+' · datas repetidas nas temporadas simuladas\. ",'<small>')
cut(r'<p>Competições disponíveis são ativadas automaticamente;[^<]*</p>');sub('Interesse simulado, calculado pela necessidade do comprador e pela forma do atleta.','Quem está de olho nos seus jogadores, pela necessidade do clube e pela fase de cada um.')
sub('os clubes da IA também negociam','os outros clubes também negociam');sub(' · câmbio simulado. Negociações com a base disponível Brasil/Inglaterra; somente maiores de 18 anos. Verba: ',' · somente maiores de 18 anos · Verba: ')
sub(' Os valores são simulados.','');sub(' Público estimado pelo jogo.','')
sub("t.coach='Interino (simulado) '+c.changes","t.coach='Interino'");sub("t.coach='Interino (simulado)'","t.coach='Interino'")
sub('${leagues[division]} · RODADA ${fm.round+1}','${leagues[division]}, rodada ${fm.round+1}');sub("${running?'EM JOGO':m.min===45?'INTERVALO':'PAUSA'}","${running?'Em jogo':m.min===45?'Intervalo':'Pausa'}")
# prêmios mundiais: Séries B, C, D e estaduais não pesam na conta
sub("const champ=champion085(),bestClub","const top0=ks.filter(k=>!/Série [BCD]$|^Campeonato |^Copa do Brasil$/.test(k)),big=(()=>{const g={};for(const k of top0)for(const [id,p] of Object.entries(RAW[k])){const t=g[id]??={...p,j:0,g:0,a:0,s:0};t.j+=+p.j||0;t.g+=+p.g||0;t.a+=+p.a||0;t.s+=+p.s||0}const l=Object.values(g);return l.length>20?l:all})();\n const champ=champion085(),bestClub")
i0=s.index("const mundo=[",s.index('function compute085'));i1=s.index('const N=national085(league057())',i0);m=s[i0:i1];k=m.count('pick(all,')+m.count('puskas085(all,')+m.count('top(all.');assert k>=6,k;s=s[:i0]+m.replace('pick(all,','pick(big,').replace('puskas085(all,','puskas085(big,').replace('top(all.','top(big.')+s[i1:]
# prêmios: quem trocou de clube continua com a foto
sub("}catch(e){}return '<span class=\"aw085i\">'",";const q=allTeams26().flatMap(t=>t.players).find(x=>x.name===p?.n);if(q)return marker8(q,'aw085p')}catch(e){}return '<span class=\"aw085i\">'")
# contraste medido pela camisa que aparece em campo
s,k=re.subn(r"contrastKit057\(teamKit057\(me,a\.kits\.us\),teamKit057\(a\.opp,a\.kits\.them\)\)<90","kitGap233(me,a.kits.us,a.opp,a.kits.them)<90",s);assert k==2,k
i=s.rindex('</body>');s=s[:i]+'<style>'+(d/'modules/app233.css').read_text()+'</style><script>'+(d/'modules/app233.js').read_text()+'</script><script>'+(d/'modules/rev233.js').read_text().replace('__CORES__',(d/'cores233.json').read_text())+'</script>\n'+s[i:]
for p in ['content="%s"','Tá de Sacas · %s','"version":"%s"','Versão %s ·']:s=s.replace(p%old,p%V)
assert 'sacas-versao" content="'+V+'"' in s
Path(out).write_text(s);print(out,len(s))
