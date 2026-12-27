"""Repete a seleção de build_clubs.py (mesma ordem de jogadores do app) só para saber o QID de cada índice."""
import json,math,re
from pathlib import Path
B=Path(__file__).parent.parent.parent/'checkpoint-090'/'research'
src=open(B/'build_clubs.py').read()
src=src.split('json.dump(res')[0].replace("D = Path(__file__).parent","D = Path(%r)"%str(B))
src=src.replace("if qid not in pidx: pidx[qid] = len(players); players.append([pname, g, ok])","if qid not in pidx: pidx[qid] = len(players); players.append([pname, g, ok, qid])")
ns={'__file__':str(B/'build_clubs.py')};exec(src,ns)
P=ns['players'];A=json.load(open('/tmp/app_cl.json'))['players']
assert len(P)==len(A);bad=sum(1 for a,b in zip(P,A) if a[1]!=b[1] or a[2]!=b[2]);print('players',len(P),'g/ok diferentes',bad)
json.dump([p[3] for p in P],open('clubs_qids.json','w'))
T=json.load(open('clubs_titles.json'));print('com título',sum(1 for p in P if p[3] in T))
