import json,re,sys,unicodedata;sys.path.insert(0,'/tmp/t')
import gen2,disc;from lxml import html as LH;from urllib.parse import unquote,urljoin
nz=lambda s:' '.join(re.sub(r'[^a-z0-9 ]',' ',''.join(c for c in unicodedata.normalize('NFKD',s) if not unicodedata.combining(c)).lower()).split())
POS=[('GOL',r'\bgoleir'),('LD',r'lateral[ -]*direit|laterais[ -]*direit'),('LE',r'lateral[ -]*esquerd|laterais[ -]*esquerd'),('LAT',r'\blatera'),('ZAG',r'\bzagueir'),('VOL',r'\bvolante'),('MEI',r'meia|meio|\bmeias\b'),('CA',r'centro-?avante|centro avante'),('PON',r'extremo|\bponta'),('ATA',r'\batacante')]
ST=re.compile(r'tecnic|auxiliar|prepar|analist|medic|fisio|massag|roupeir|coorden|diretor|gerente|executiv|nutri|supervis|psicol|treinador|assist|observ|presid|superint|seguran|assessor|feminin|sub ?\d\d|patrocin|parceir')
def pos(t):
  t=nz(t);return next((p for p,r in POS if re.search(r,t)),None)
U={}
for f in('rb.jsonl','rb2.jsonl','rb4.jsonl'):
  for l in open('/tmp/t/'+f):
    r=json.loads(l)
    if r['best']>=6:U[r['c']]=r['url']
def club(c,u):
  R=LH.fromstring(re.sub('</?noscript>','',disc.get(u)));S=set();o=[]
  for e in R.iter('img','div','a','figure','span'):
    s=[x for x in gen2.srcs(e) if re.search(r'squad-member|elenco|atleta|jogador|uploads|players|cdn|storage|Elenco|cms/assets|roster|plantel|imgsite',x)]
    if not s or s[0] in S or re.search(r'bandeira|selecao|escudo|logo|icon|banner(?!_Site)|bg-|patroc',s[0].split('/')[-1],re.I):continue
    x=e;t=''
    for _ in range(7):
      t=' '.join(' '.join(x.itertext()).split())
      if len(t)>2 or x.getparent() is None:break
      x=x.getparent()
    if len(t)>260:continue
    y=x;p=pos(t) or pos(e.get('alt') or '') or pos(unquote(s[0]).split('/')[-1]);k=0;h=''
    # posição pelo título da seção anterior
    if not p:
      y=x
      while y is not None and not p and k<9:
        q=y.getprevious()
        while q is not None and not p:
          if isinstance(q.tag,str):
            z=' '.join(' '.join(q.itertext()).split())
            if 3<len(z)<40:p=pos(z)
          q=q.getprevious()
        y=y.getparent();k+=1
    S.add(s[0]);o.append(dict(alt=(e.get('alt') or '')[:60],t=t[:200],img=urljoin(u,s[0]),pos=p,staff=bool(ST.search(nz(t+' '+(e.get('alt') or ''))))))
  return o
if __name__=='__main__':
  A={}
  for c,u in U.items():
    A[c]=club(c,u);print('\n##',c,len(A[c]),u);print(' ; '.join(f"{o['alt'][:22]}|{o['t'][:44]}|{o['pos']}" for o in A[c] if not o['staff'])[:2600])
  json.dump(A,open('/tmp/t/oficial_raw.json','w'),ensure_ascii=False)
