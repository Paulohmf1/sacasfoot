import json,re,sys;sys.path.insert(0,'/tmp/t')
import gen2,disc;from lxml import html as LH;from urllib.parse import unquote,urljoin
D={t['name']:t['players'] for t in json.load(open('lgbr.json'))['leagues'][0]['teams']};U={}
for f in('rb.jsonl','rb2.jsonl','rb4.jsonl'):
  for l in open(f):
    r=json.loads(l)
    if r['best']>=6:U[r['c']]=r['url']
M='''Ceará|Luiz Otávio|4|luiz-otavio-da-silva-santos
Ceará|Luiz Otavio|13|luiz-otavio-anacleto
Ceará|Vinicius|25|vinicius-nelson-de-souza-zanocelo
Ceará|Vinicius|29|vinicius-goes
Mirassol|Gustavo Mosquito|19|Gustavo-silva
Mirassol|Fernando|17|Fernandinho_
Cruzeiro|Neyser Villareal|22|Neiser-Villalrreal
Cruzeiro|Wesley Ribeiro|20|Wesley-02
Vasco|Gabriel Pereira|55|gabriel-pereira-magalhaes
Operário-PR|Juninho|6|onitlasi-junior
São Bernardo|Helder Gomes Maciel|3|Helder - Zag
São Bernardo|Marcão Silva|77|Marcão
São Bernardo|Lucas Rian Santos Oliveira|7|Lucas Rian
São Bernardo|Daniel Davi Simao Roque|37|Daniel Davi
Athletico-PR|Filipinho|5|FELIPINHO
Grêmio|Diego Caito|27|Diego_Caito
Grêmio|Danilo Barbosa|15|DaniloBarbosa
Grêmio|Filip Krovinovic|10|Krovi.png
Grêmio|Tiaguinho|39|Thiago.png
Grêmio|Matheus Nascimento|30|Matheus_Nascimento
Grêmio|Jovane Cabral|77|Jovane_Cabral'''
o=[]
for l in M.split('\n'):
  c,n,k,f=l.split('|');p=[p for p in D[c] if p['name']==n and str(p['num'])==k];assert len(p)==1,l
  R=LH.fromstring(re.sub('</?noscript>','',disc.get(U[c])));s=[x for e in R.iter('img','div','a','span','figure') for x in gen2.srcs(e) if f in unquote(unquote(x))]
  if not s:print('sem',l);continue
  u=urljoin(U[c],s[0])
  if '_next/image' in u:
    m=re.search(r'url=([^&]+)',u);u=urljoin(U[c],unquote(m[1]))
  o.append([str(p[0]['id']),n,c,u,5,None,'bra'])
json.dump(o,open('g_mao.json','w'),ensure_ascii=False);print(len(o),o[-1])
