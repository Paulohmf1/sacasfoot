"""Títulos da Wikipédia em inglês (sitelink enwiki) dos jogadores dos clubes do Placar, para ler a posição na caixa de informações."""
import json,time,sys
sys.path.insert(0,'/tmp');from wq import q
R=json.load(open('../../checkpoint-090/research/clubs_raw.json'))
Q=sorted({r[0] for k,rows in R.items() if k!='__q' for r in rows})
out={}
for i in range(0,len(Q),300):
  b=Q[i:i+300]
  for t in range(4):
    try:
      res=q('SELECT ?p ?t WHERE { VALUES ?p {'+' '.join('wd:'+x for x in b)+'} ?a schema:about ?p; schema:isPartOf <https://en.wikipedia.org/>; schema:name ?t }');break
    except Exception as e: print('retry',i,e,flush=True);time.sleep(8)
  for x in res: out[x['p']['value'].split('/')[-1]]=x['t']['value']
  if i%3000==0:print(i,len(out),flush=True)
  time.sleep(.5)
json.dump(out,open('clubs_titles.json','w'),ensure_ascii=False)
print('total',len(Q),'com título',len(out))
