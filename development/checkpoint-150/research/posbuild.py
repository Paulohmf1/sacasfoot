import json,re,collections
P=json.load(open('/tmp/t/o/players.json'));A,I,B,J=json.load(open('/tmp/t/sq5.json'));R=json.load(open('/tmp/t/tsdbpos.json'));T=json.load(open('/tmp/t/matchbr.json'));D=json.load(open('/tmp/t/leagues.json'));M=json.load(open('/tmp/t/match.json'));PX=json.load(open('/tmp/t/postxt.json'))
rx=[(r'goalkeeper|goleiro|guarda-redes','GOL'),(r'cent(re|er)[- ]?back|zagueiro|central defender','ZAG'),(r'right[- ]?(wing[- ]?|full[- ]?)?back|lateral[- ]direit[oa]|ala[- ]direit[oa]','LD'),(r'left[- ]?(wing[- ]?|full[- ]?)?back|lateral[- ]esquerd[oa]|ala[- ]esquerd[oa]','LE'),(r'defensive midfield|volante|holding|(1º|primeiro|2º|segundo) volante|trinco','VOL'),(r'central midfield|cent(re|er) midfield|meia[- ]central|box-to-box','MC'),(r'attacking midfield|meia[- ]atacante|meia[- ]armador|playmaker|armador|meia[- ]ofensivo|second(ary)? striker|segundo[- ]atacante','MEI'),(r'right[- ]wing(er)?(?![- ]?back)|ponta[- ]direit[ao]|extremo[- ]direito','PD'),(r'left[- ]wing(er)?(?![- ]?back)|ponta[- ]esquerd[ao]|extremo[- ]esquerdo','PE'),(r'right midfield|meia[- ]direita','MD'),(r'left midfield|meia[- ]esquerda','ME'),(r'striker|cent(re|er)[- ]forward|centroavante|ponta de lan','CA')]
def parse(s):
  s=re.sub(r'\[\[(?:[^\]|]*\|)?([^\]]*)\]\]',r'\1',s or '');s=s.replace('–','-').lower();h=[]
  for r,c in rx:
    m=re.search(r,s)
    if m:h.append((m.start(),c))
  L=[c for _,c in sorted(h)];
  if 'second striker' in s and 'CA' in L and not re.search(r'(?<!second )striker|forward',s.replace('second striker','')):L.remove('CA')
  if re.search(r'\bwinger\b|ponteiro|\bponta\b(?![- ](direit|esquerd|de))|\bwide',s) and not {'PD','PE'}&set(L):L+=['PE','PD']
  g=set()
  if re.search(r'(?<!g )(?<!e )(?<!l )\bmidfielder|meio-camp|meio campo|\bmeia\b',re.sub(r'(defensive|central|attacking|centre|right|left) midfielder|meia[- ]\w+','',s)):g.add('MF')
  if re.search(r'\bforward\b|\batacante\b',re.sub(r'(centre|center)[- ]forward|meia[- ]atacante|segundo[- ]atacante','',s)):g.add('FW')
  if re.search(r'\bdefender\b|defensor|\blateral\b(?![- ])',s):g.add('DF')
  return L,g
LT={'G':'GOL','Z':'ZAG','LD':'LD','LE':'LE','V':'VOL','Z/LE':'ZAG','GK':'GOL'}
def build(role,letter,texts):
  L=[];g=set()
  for t in texts:
    a,b=parse(t);L+=[x for x in a if x not in L];g|=b
  f=LT.get(letter)
  if f:L=[f]+[x for x in L if x!=f]
  elif letter=='A' and L and L[0] not in('PD','PE','CA','MEI','ME','MD'):
    k=[x for x in L if x in('PD','PE','CA')];L=k+[x for x in L if x not in k]
  if not L:
    if letter=='M':L=['MEI','MC']
    elif letter=='A':L=['CA']
    elif 'MF' in g and role=='MEI':L=['MC']
    elif 'FW' in g and role=='ATA':L=['CA']
    elif letter in('DF',) or role=='DEF':return None
    else:return None
  if 'GOL' in L:return ['GOL'] if L[0]=='GOL' else [x for x in L if x!='GOL']
  if L[0]=='VOL' and 'MF' in g and 'MC' not in L:L.append('MC')
  if L[0]=='MC' and 'MF' in g and 'VOL' not in L and 'MEI' not in L and letter!='M':L.append('VOL')
  if L[0]=='MEI' and letter=='M' and 'MC' not in L and 'MF' in g:L.append('MC')
  if 'PD' in L and 'MD' not in L:L.append('MD')
  if 'PE' in L and 'ME' not in L:L.append('ME')
  if L[0] in('LD','LE') and 'MF' in g:L.append({'LD':'MD','LE':'ME'}[L[0]])
  if L[0]=='CA' and 'FW' in g and len(L)==1:pass
  return list(dict.fromkeys(L))[:5]
import unicodedata
nz=lambda s:re.sub('[^a-z0-9 ]','',''.join(c for c in unicodedata.normalize('NFKD',s or '') if not unicodedata.combining(c)).lower())
import os
R3=json.load(open('/tmp/t/tsdb3.json')) if os.path.exists('/tmp/t/tsdb3.json') else {}
O={};src=collections.Counter();role={}
for l in D['leagues']:
  for t in l['teams']:
    for p in t['players']:role[p['id']]=p['pos']
Q={'Q193592':'midfielder','Q280658':'forward','Q336286':'defender','Q201330':'goalkeeper'}
CUR=json.load(open('/tmp/t/curated.json')) if __import__('os').path.exists('/tmp/t/curated.json') else {}
brp={}
for x in P:
  e=str(x[3])
  if not x[3]:continue
  brp[e]=x;a=A.get(e);b=B.get(e);tx=[]
  if b and b[1]:tx.append(J.get(b[1].split('#')[0],''))
  if a and a[1]:tx.append(I.get(a[1].split('#')[0],''))
  st={'fc','ec','sc','ac','de','do','da'};tt=set(nz(x[0].split('-')[0]).split())-st
  for r in R.get(x[1]+'|'+x[0],[]):
    if r['strSport']=='Soccer' and tt<=set(nz(r['strTeam']).split()):tx.append(r['strPosition'] or '');break
  if R3.get(e):tx.append(R3[e][5] or '')
  let=(a[3] if a else '') or ''
  r0=role.get(e) or {'GK':'GOL','DF':'DEF','MF':'MEI','FW':'ATA'}.get(b[3] if b else '',None)
  L=build(r0,let,tx);
  if CUR.get(x[1]+'|'+x[0]):L=CUR[x[1]+'|'+x[0]].split('/')
  if L:O[e]='/'.join(L);src['br']+=1
n=0
for e,m in M.items():
  if e in brp or not m.get('en'):continue
  L=build(role.get(e),'',[PX.get('en:'+m['en'],'')]);n+=1
  if L and ((L[0]=='GOL')==(role.get(e)=='GOL')):O[e]='/'.join(L);src['mundo']+=1
print(src,n,len(brp));json.dump(O,open('/home/claude/paulohmf1/w130/development/checkpoint-140/modules/pos140.json','w'),separators=(',',':'))
if __name__=='__main__':
  c=None
  names=[];[names.append(x[0]) for x in P if x[0] not in names]
  for t in names[:20]:print(t+':',' · '.join(x[1]+' '+(O.get(str(x[3])) or '??') for x in P if x[0]==t and not (O.get(str(x[3])) or '').startswith('GOL')))
