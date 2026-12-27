"""2.0.23 — lista de jogadores do Placar para o servidor validar os votos de posição: nome normalizado → setores (G/D/M/F).
Lê as Copas (modules/wc089.json) e os clubes que estão no app (com os setores de clpos220.json)."""
import json,re,unicodedata
from pathlib import Path
R=Path(__file__).resolve().parent.parent.parent.parent
def nz(s):return re.sub(r'\s+',' ',re.sub(r'[^a-z0-9 ]',' ',unicodedata.normalize('NFKD',s).encode('ascii','ignore').decode().lower())).strip()
W=json.load(open(R/'development/checkpoint-090/modules/wc089.json'))
s=open(R/'app/index.html',encoding='utf8').read();i=s.index('const PP90={wc:')+len('const PP90={wc:');d=json.JSONDecoder();_,e=d.raw_decode(s,i);cl,_=d.raw_decode(s,e+4)
N={}
for y,ts in W['cups'].items():
  for t in ts:
    for p in t[3]:N.setdefault(nz(p[2]),set()).add(p[1])
for p in cl['players']:N.setdefault(nz(p[0]),set()).add(p[1])
out={k:''.join(sorted(v,key='GDMF'.index)) for k,v in N.items() if k}
json.dump(out,open(R/'hosting/salas/ppnomes.json','w'),ensure_ascii=False,separators=(',',':'))
print(len(out),(R/'hosting/salas/ppnomes.json').stat().st_size)
