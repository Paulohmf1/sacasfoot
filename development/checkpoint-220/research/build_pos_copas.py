"""2.0.20 — posições de cada jogador em cada Copa do Placar Perfeito, pedido do Paulo (27/12): só posições reais, da época.
1) Fjelstul World Cup Database (player_appearances, 1970–2022): posição em que o jogador atuou em cada jogo daquela Copa.
2) Sem posição detalhada na Copa: posição da carreira na caixa de informações da Wikipédia em inglês (lida em 27/12/2026) e, se faltar, na Wikidata (P413, via P1344 da edição), só dentro do setor da Copa.
3) Sem nada: setor inteiro, marcado como genérico ('~' no começo) para o jogo avisar."""
import csv,json,unicodedata,re,collections
from pathlib import Path
D=Path(__file__).parent;M=D.parent.parent/'checkpoint-090'/'modules'
W=json.load(open(M/'wc089.json'));WD=json.load(open(D/'wd_copas.json'));WK=json.load(open(D/'wiki_copas_pos.json'))
WKI={(str(r[0]),str(r[2]).strip(),r[4]):WK['D'][r[5]] for r in WK['rows']}
# 2.0.24: Copas sem número de camisa (1950) casam só por ano e nome
WKN={(str(r[0]),r[4]):WK['D'][r[5]] for r in WK['rows']}
# 2.0.24: introdução do artigo ("played as a striker"), título pela Wikidata
IX=json.load(open(D/'wiki_intro_slots.json'));WT=json.load(open(D/'wc_titles.json'))
from posmap220 import SEC,FJ,wd_slots,PROJ
def nz(s):s=unicodedata.normalize('NFKD',s).encode('ascii','ignore').decode().lower();return re.sub(r'[^a-z ]',' ',s).split()
# Fjelstul: (ano, time) -> lista de (camisa, sobrenome, nome, códigos)
F=collections.defaultdict(lambda:collections.defaultdict(lambda:{'codes':set()}))
for r in csv.DictReader(open(D/'fjelstul_player_appearances.csv')):
  if not r['tournament_name'].endswith("Men's World Cup"):continue
  y=r['tournament_id'][3:];k=(r['team_name'],r['player_id']);e=F[y][k];e['no']=r['shirt_number'];e['fam']=nz(r['family_name']);e['giv']=nz(r['given_name']);e['codes'].add(r['position_code'])
stats=collections.Counter();out={}
for y,teams in W['cups'].items():
  fy=F.get(y,{});wy={}
  for q,lab,alt,pos in WD.get(y,[]):
    for nm in [lab]+alt:wy.setdefault(' '.join(nz(nm)),[]).append((q,pos))
  for t in teams:
    # time da Fjelstul com mais camisas+sobrenomes iguais
    best=None;bs=0
    for tn in {k[0] for k in fy}:
      sc=0
      for p in t[3]:
        toks=nz(p[2])
        for (tn2,pid),e in fy.items():
          if tn2==tn and str(e['no'])==str(p[0]) and e['fam'] and all(w in toks for w in e['fam']):sc+=1;break
      if sc>bs:bs,best=sc,tn
    for p in t[3]:
      no,g,name=p[0],p[1],p[2];toks=nz(name);codes=set()
      if best:
        cand=[e for (tn,pid),e in fy.items() if tn==best and e['fam'] and all(w in toks for w in e['fam'])]
        if len(cand)>1:cand=[e for e in cand if str(e['no'])==str(no)] or cand[:0]
        if len(cand)==1:codes=cand[0]['codes']
      spec={FJ[c] for c in codes if c in FJ}
      if spec:ok=sorted(spec,key=lambda s:['GOL','LD','ZAG','LE','VOL','MC','MEI','MD','ME','PD','CA','PE'].index(s));src='copa'
      else:
        ws=wd_slots([WKI.get((y,str(no),name)) or WKN.get((y,name),'')]);src2='wk'
        if not ({x for x in ws if x in SEC[g]}|{PROJ[x] for x in ws if x in PROJ and PROJ[x] in SEC[g]}):
          hit=list({h[0]:h for h in (wy.get(' '.join(toks)) or [])}.values());ws=wd_slots(hit[0][1]) if len(hit)==1 else set();src2='wd'
          if not ({x for x in ws if x in SEC[g]}|{PROJ[x] for x in ws if x in PROJ and PROJ[x] in SEC[g]}) and len(hit)==1:
            ws=set(filter(None,IX.get(WT.get(hit[0][0],''),'').split(',')));src2='ex'
        inside={s for s in ws if s in SEC[g]}|{PROJ[s] for s in ws if s in PROJ and PROJ[s] in SEC[g]}
        if g=='G':inside={'GOL'}
        if inside:ok=sorted(inside,key=lambda s:['GOL','LD','ZAG','LE','VOL','MC','MEI','MD','ME','PD','CA','PE'].index(s));src=src2 if g!='G' else 'g'
        else:ok=['~']+SEC[g];src='gen'
      stats[(src)]+=1;stats[(y,src)]+=1
      if len(p)>5:p[5]=','.join(ok)
      else:p.append(','.join(ok))
W['src']=W['src'].split(' · posições')[0]+' · posições: por Copa, Fjelstul World Cup Database (1970–2022); carreira, caixa de informações e introdução dos artigos da Wikipédia (en) e Wikidata, 27/12/2026. "~" = só o setor na fonte.'
json.dump(W,open(M/'wc089.json','w'),ensure_ascii=False,separators=(',',':'))
print({k:v for k,v in stats.items() if isinstance(k,str)})
for y in W['cups']:print(y,{s:stats[(y,s)] for s in ['copa','wk','wd','ex','g','gen']})
