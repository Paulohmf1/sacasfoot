import json,re,sys;sys.path.insert(0,'/tmp/t')
import gen2,disc;from lxml import html as LH;from urllib.parse import unquote
T=set(json.load(open('br_tem.json')))|{r[0] for f in('c_br.json','c_lon.json') for r in json.load(open(f))}
D={t['name']:t['players'] for t in json.load(open('lgbr.json'))['leagues'][0]['teams']};U={}
for f in('rb.jsonl','rb2.jsonl','rb4.jsonl'):
  for l in open(f):
    r=json.loads(l)
    if r['best']>=6:U[r['c']]=r['url']
for c,u in U.items():
  M=[p for p in D[c] if str(p['id']) not in T]
  if not M:continue
  print('\n##',c,'FALTAM',[(p['name'],p['num'],p['pos'][:3]) for p in M]);R=LH.fromstring(re.sub('</?noscript>','',disc.get(u)));S=set();o=[]
  hv={nz for nz in ()}
  for e in R.iter('img','div','a','figure','span'):
    s=[x for x in gen2.srcs(e) if re.search(r'squad-member|elenco|atleta|jogador|uploads|players|cdn|storage|Elenco',x)]
    if not s or s[0] in S:continue
    S.add(s[0]);x=e;t=''
    for _ in range(6):
      t=' '.join(' '.join(x.itertext()).split())
      if len(t)>2 or x.getparent() is None:break
      x=x.getparent()
    if len(t)<140 and (t or e.get('alt')):o.append((e.get('alt') or '')[:28]+'|'+t[:46]+'|'+unquote(s[0]).split('/')[-1][:44])
  print(' ;; '.join(o)[:3800])
