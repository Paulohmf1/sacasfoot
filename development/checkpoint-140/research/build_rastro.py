"""Monta o banco do Rastro: trajetórias de clubes (Wikidata P54 com data de início), sem seleções nem categorias de base.
Entrada: dumps coletados no navegador do Paulo (part1.json = P54 por jogador, part2.json = nomes/apelidos e lista, tl.json = rótulos de clubes sem nome em pt)."""
import json,re,sys,unicodedata
D=sys.argv[1] if len(sys.argv)>1 else '/tmp/rastro'
rc=json.load(open(D+'/part1.json'))['backup']['data']['rc'];d2=json.load(open(D+'/part2.json'))['backup']['data'];ra=d2['ra'];rp={x[0]:x for x in d2['rp']};tl=json.load(open(D+'/tl.json'))['backup']['data']['tl']
YOUTH=re.compile(r'(\bB\b|\bII\b|\bIII\b|\bC\b|sub-?\d|u-?\d\d|\bu\d\d\b|juvenil|júnior|junior|reserv|youth|academ|primavera|castilla|atlètic|\bjong\b|amador|amateur|\bbase\b|under-?\d|jugend|\bjeunes|espoirs|\bfuturo\b|olímpic|olympic)',re.I)
SHORT=[r'^Futbolniy Klub ',r'^Futbol\'nyj Klub ',r'\s+Spor Kulübü$',r'\s+Kulübü$',r'\s+Association$',r'\s+Cricket and$',r'^Amsterdamsche ',r'^KKS ',r'^Klub Sportowy ',r'^Football Club ',r'^Association Sportive (de |du |d\')?',r'^Football Club (des |de |du )?',r'^Olympique (de |du )?(?=Marseille|Lyon)',r'\bFootball\b',r'^Associação Atlética ',r'^Sport Lisboa e ',r'^Real Club Deportivo ',r'^Club Deportivo ',r'^Real Club ',r'^Unione Sportiva ',r'^Società Sportiva ',r'^Associazione Calcio ',r'^Athletic Club$',r'\bAssociação\b',r'\bFutebol Clube\b',r'\bFootball Club\b',r'\bClub de Fútbol\b',r'\bClube de Regatas\b',r'\bSport Club\b',r'\bEsporte Clube\b',r'\bAssociazione Calcio\b',r'\bAssociazione Sportiva\b',r'\bFußball-Club\b',r'\bFootball Club\b',r'\bF\.?C\.?\b',r'\bA\.?F\.?C\.?\b',r'\bC\.?F\.?\b',r'\bS\.?C\.?\b',r'\bClub Atlético\b',r'\bClube Atlético\b',r'\bSociedade Esportiva\b',r'\bClube\b',r'\bClub\b',r'\bSportiva\b',r'\bCalcio\b',r'\bde Futebol\b',r'\bde Fútbol\b',r'\bS\.?p\.?A\.?\b',r'\bs\.?r\.?l\.?\b']
FIX={'Sporting Clube de Portugal':'Sporting','Real Madrid Club de Fútbol':'Real Madrid','Manchester United Football Club':'Manchester United','Juventus Football Club':'Juventus','Futbol Club Barcelona':'Barcelona','Paris Saint-Germain Football Club':'Paris Saint-Germain','Al-Nassr Football Club':'Al Nassr','Sport Club Corinthians Paulista':'Corinthians','Clube de Regatas do Flamengo':'Flamengo','Sociedade Esportiva Palmeiras':'Palmeiras','São Paulo Futebol Clube':'São Paulo','Santos Futebol Clube':'Santos','Associazione Calcio Milan':'Milan','Football Club Internazionale Milano':'Inter de Milão','Fußball-Club Bayern München':'Bayern de Munique','Borussia Dortmund':'Borussia Dortmund','Club Atlético de Madrid':'Atlético de Madrid','Liverpool Football Club':'Liverpool','Chelsea Football Club':'Chelsea','Arsenal Football Club':'Arsenal','Athletic Club':'Athletic Bilbao','Olympique de Marseille':'Olympique de Marseille','Olympique Lyonnais':'Lyon','Sport Lisboa e Benfica':'Benfica','Futebol Clube do Porto':'Porto','Associação Atlética Ponte Preta':'Ponte Preta','Club Atlético River Plate':'River Plate','Club Atlético Boca Juniors':'Boca Juniors','Inter Miami CF':'Inter Miami','Internacional Miami':'Inter Miami'}
def short(l):
  if l in FIX:return FIX[l]
  s=l
  for p in SHORT:s=re.sub(p,'',s)
  s=re.sub(r'^(des|de|du|do|da|d\')\s+','',re.sub(r'\s+',' ',s).strip(' -.,')).strip()
  s={'Internacional Miami':'Inter Miami','Olympique Gymnaste de Nice Côte d\'Azur':'Nice','Liga Deportiva Universitaria de Quito':'LDU Quito','Genoa':'Genoa'}.get(s,s)
  return s if len(s)>=3 else l
BAD=re.compile(r'(pictogram|wordmark|black|white|negativ|text|monochrome|mono|old|first|second|third|primeiro|antigo|\(19\d\d|\(18\d\d|1[89]\d\d-|historic|crest \d)',re.I)
def best(logos):
  L=sorted(logos,key=lambda f:(bool(BAD.search(f)),not f.lower().endswith('.svg'),len(f)))
  return L[0] if L else ''
def nz(s):s=unicodedata.normalize('NFKD',s);s=''.join(c for c in s if not unicodedata.combining(c));return re.sub(r'[^a-z0-9 ]','',s.lower().replace('-',' ')).strip()
FEM=set('Q222086 Q228616 Q233510 Q260725 Q4721366 Q27995553 Q220950 Q230865 Q129118 Q229619 Q233112 Q236534 Q262802 Q270764 Q445344 Q262587 Q270755 Q270767 Q18121626'.split())  # jogadoras (P21): o Rastro, por ora, é só masculino
clubs={};players=[]
for q,rows in rc.items():
  if q not in rp or q not in ra or q in FEM:continue
  by=int(rp[q][2]);st={}
  for t,s,e,l,logo,nat in rows:
    if nat or not s:continue
    k=(t,s);st.setdefault(k,{'t':t,'s':s,'l':l or tl.get(t,''),'logos':set()})
    if logo:st[k]['logos'].add(logo)
  car=sorted(st.values(),key=lambda x:x['s'])
  car=[c for c in car if c['l'] and int(c['s'][:4])>=by+16 and not YOUTH.search(c['l'])]
  m=[]
  for c in car:
    if m and m[-1]['t']==c['t']:continue
    m.append(c)
  if len(m)<3:continue
  for c in m:
    cl=clubs.setdefault(c['t'],{'n':short(c['l']),'logos':set()});cl['logos']|=c['logos']
  labels=[x for x in ra[q][0].split('|') if x]
  name=rp[q][3] or rp[q][4] or labels[0]
  ans=sorted({nz(x) for x in labels+[name] if len(nz(x))>=3})
  players.append({'q':q,'n':name,'f':rp[q][1],'b':by,'pos':ra[q][1],'c':ra[q][2],'img':ra[q][3],'k':[c['t'] for c in m],'y':[c['s'][:4] for c in m],'a':ans})
from collections import Counter
last=Counter(nz(p['n']).split()[-1] for p in players if nz(p['n']))
for p in players:
  t=nz(p['n']).split()
  if t and len(t[-1])>=4 and last[t[-1]]==1 and t[-1] not in p['a']:p['a'].append(t[-1])
import os
CL=json.load(open(D+'/cl.json'))['backup']['data']['cl'] if os.path.exists(D+'/cl.json') else {}
def wlogo(t):
  if t not in CL:return ''
  u,n=CL[t];ext=n.rsplit('.',1)[-1].lower()
  if ext in('jpg','jpeg') and not re.search(r'(logo|crest|badge|escudo|emblem|shield|wappen|stemma|blason|insignia|wapen)',n,re.I):return ''
  return u
ids={t:i for i,t in enumerate(clubs)}
out={'v':1,'fonte':'Wikidata (P54 membro de equipe esportiva, com data de início); escudos: Wikimedia Commons (P154)','clubs':[[clubs[t]['n'],wlogo(t) or best(clubs[t]['logos'])] for t in clubs],
 'players':[[p['n'],p['f'],p['b'],p['pos'],p['c'],p['img'],[ids[t] for t in p['k']],p['y'],p['a']] for p in sorted(players,key=lambda p:-p['f'])]}
json.dump(out,open(sys.argv[2] if len(sys.argv)>2 else 'rastro.json','w'),ensure_ascii=False,separators=(',',':'))
json.dump(list(clubs),open(D+'/clubs_qids.json','w'))
print('jogadores',len(players),'clubes',len(clubs),'com escudo',sum(1 for t in clubs if wlogo(t) or clubs[t]['logos']))
for p in sorted(players,key=lambda p:-p['f'])[:6]:print(p['n'],'→',' → '.join(clubs[t]['n'] for t in p['k']))
