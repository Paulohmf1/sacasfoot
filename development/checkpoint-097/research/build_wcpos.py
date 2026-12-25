"""Posições específicas dos jogadores das Copas: une wc089.json com as posições da Wikidata (via links dos artigos de elencos da Wikipédia) e grava modules/wc097.json com um 6º campo 'ok' (vagas, em ordem de preferência)."""
import json,unicodedata,re
from pathlib import Path
d=Path(__file__).resolve().parent
wc=json.load(open(d.parent.parent/'checkpoint-090/modules/wc089.json'));pos=json.load(open(d/'wcpos.json'))
def norm(s):return re.sub(r'[^a-z0-9 ]','',unicodedata.normalize('NFKD',s).encode('ascii','ignore').decode().lower()).strip()
ORDER=[('goalkeeper',['GOL']),('left-back',['LE']),('left back',['LE']),('right-back',['LD']),('right back',['LD']),('wing-back',['LD','LE']),('full-back',['LD','LE']),('fullback',['LD','LE']),
 ('centre-back',['ZAG']),('center back',['ZAG']),('centerhalf',['ZAG']),('centre half',['ZAG']),('sweeper',['ZAG']),('libero',['ZAG']),('stopper',['ZAG']),('defensive midfielder',['VOL','MC']),
 ('attacking midfielder',['MEI','MC']),('playmaker',['MEI','MC']),('central midfielder',['MC','VOL','MEI']),('left midfielder',['ME','PE']),('right midfielder',['MD','PD']),('wide midfielder',['MD','ME']),
 ('left winger',['PE','ME']),('right winger',['PD','MD']),('inverted winger',['PD','PE']),('winger',['PD','PE','MD','ME']),('wing half',['VOL','MC']),('inside forward',['MEI','CA']),('centre-forward',['CA']),('striker',['CA']),
 ('midfielder',['MC','VOL','MEI']),('defender',['ZAG','LD','LE']),('defense',['ZAG','LD','LE']),('forward',['CA','PD','PE']),('attacker',['CA','PD','PE'])]
SEC={'G':{'GOL'},'D':{'LD','ZAG','LE'},'M':{'VOL','MC','MEI','MD','ME','PD','PE'},'F':{'PD','PE','CA','MEI'}}
def slots(labels,g):
  out=[]
  for lab in labels:
    l=lab.lower()
    for k,v in ORDER:
      if k in l:
        for x in v:
          if x not in out:out.append(x)
        break
  out=[x for x in out if x in SEC[g]]
  return ','.join(out) if out else None
tot=hit=spec=0
for y,teams in wc['cups'].items():
  idx={}
  for t,l in pos.get(y,{}).items():
    for n,p in l:
      if p:idx.setdefault(norm(n),p.split('|'))
  for team in teams:
    for pl in team[3]:
      tot+=1;labels=idx.get(norm(pl[2]))
      if labels is None:
        # sobrenome único no ano
        last=norm(pl[2]).split(' ')[-1];c=[v for k,v in idx.items() if k.split(' ')[-1]==last]
        labels=c[0] if len(c)==1 else None
      ok=slots(labels,pl[1]) if labels else None
      if ok in ('MC,VOL,MEI','ZAG,LD,LE','CA,PD,PE'):ok=None
      if len(pl)<6:pl.append(ok)
      else:pl[5]=ok
      if ok:hit+=1
wc['src']=wc.get('src','')+' · posições: Wikidata (P413) via artigos de elencos da Wikipédia'
json.dump(wc,open(d.parent/'modules/wc097.json','w'),ensure_ascii=False,separators=(',',':'))
print('jogadores',tot,'com posição',hit,'específica',spec)
