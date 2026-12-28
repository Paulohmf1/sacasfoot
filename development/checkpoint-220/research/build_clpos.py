"""2.0.20 — posições dos jogadores dos clubes do Placar (Champions, Libertadores, ligas), pedido do Paulo (27/12):
sem fonte por temporada, usa a posição da carreira na caixa de informações da Wikipédia em inglês (lida em 27/12/2026);
se ela não detalhar, a posição específica da Wikidata (P413); se nenhuma detalhar, o setor inteiro marcado como genérico ('~').
Saída: modules/clpos220.json, alinhado à lista de jogadores que já está no app (mesma ordem; os nomes do app são preservados)."""
import json,collections
from pathlib import Path
from posmap220 import SEC,wd_slots,PROJ
D=Path(__file__).parent
ORD=['GOL','LD','ZAG','LE','VOL','MC','MEI','MD','ME','PD','CA','PE']
Q=json.load(open(D/'clubs_qids.json'));T=json.load(open(D/'clubs_titles.json'));WK=json.load(open(D/'wiki_clubs_pos.json'))
R=json.load(open(D.parent.parent/'checkpoint-090'/'research'/'clubs_raw.json'));WDP={}
for k,rows in R.items():
  if k=='__q':continue
  for r in rows:WDP.setdefault(r[0],r[4])
IX=json.load(open(D/'wiki_intro_slots.json'))
A=json.load(open('/tmp/app_cl.json'))['players'] if Path('/tmp/app_cl.json').exists() else None
P=json.load(open(D/'clubs_players_g.json'))
out=[];G=[];st=collections.Counter()
for k,q in enumerate(Q):
  g=P[k]
  def inside(ws):return {x for x in ws if x in SEC[g]}|{PROJ[x] for x in ws if x in PROJ and PROJ[x] in SEC[g]}
  if g=='G':out.append('GOL');G.append('G');st['g']+=1;continue
  # nos clubes o setor também vem da Wikidata (pouco confiável), então a posição específica da Wikipédia vale como está e define o setor
  s=wd_slots([WK.get(T.get(q,''),'')]);s.discard('GOL');src='wk'
  if not s:s=inside(wd_slots(WDP.get(q,[])));src='wd'
  if not s:s=inside(set(filter(None,IX.get(T.get(q,''),'').split(','))));src='ex'
  if s:
    L=sorted(s,key=ORD.index);g2=next(k2 for k2,v in SEC.items() if L[0] in v) if not any(x in SEC[g] for x in L) else g
    out.append(','.join(L));G.append(g2);st[src]+=1;continue
  out.append('~,'+','.join(SEC[g]));G.append(g);st['gen']+=1
json.dump({'src':'caixa de informações e introdução dos artigos da Wikipédia (en) e Wikidata, carreira, 27/12/2026. "~" = só o setor na fonte.','pos':out,'g':G},open(D.parent/'modules'/'clpos220.json','w'),ensure_ascii=False,separators=(',',':'))
print(dict(st))
