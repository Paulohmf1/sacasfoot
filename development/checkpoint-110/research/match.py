import json,unicodedata,re
W=json.load(open('/tmp/ph110.json'));P=json.load(open('/tmp/pools110.json'))
def nz(s):s=unicodedata.normalize('NFKD',s);s=''.join(c for c in s if not unicodedata.combining(c));return re.sub(r'[^a-z0-9 ]','',s.lower().replace('-',' ')).strip()
STOP={'fc','cf','ac','sc','ec','club','de','do','da','fbpa','cr','se','afc','ssc','as','us','rc','cd','ca','the','football','futebol','clube','calcio','1','04','05','1899','1846','1909','1910','vfl','vfb','tsg','sv','fsv','rb','ogc','losc','stade','real','atletico','sporting','olympique','racing','united','city'}
def toks(s):return {t for t in nz(s).split() if t not in STOP and len(t)>2}
out={};stat={}
for lg,pl in P.items():
  idx={}
  for ns,cl,img in W[lg]:
    for n in set(ns.split('|')):idx.setdefault(nz(n),[]).append((toks(cl),img))
  m=0
  for n,t,ph in pl:
    c=idx.get(nz(n),[]);tt=toks(t)
    good=[i for ct,i in c if ct&tt]
    pick=good[0] if good else (c[0][1] if len(c)==1 and len(nz(n).split())>=2 else None)
    if pick: out[lg+'|'+n+'|'+t]=pick;m+=1
  stat[lg]=f'{m}/{len(pl)}'
print(stat,len(out))
json.dump(out,open('/tmp/m110/photos.json','w'),ensure_ascii=False,separators=(',',':'))
