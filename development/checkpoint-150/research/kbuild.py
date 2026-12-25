import json,os
K=json.load(open('/tmp/t/kits5.json' if os.path.exists('/tmp/t/kits5.json') else '/tmp/t/kits4b.json'));ok=json.load(open('/tmp/t/kitok.json')) if os.path.exists('/tmp/t/kitok.json') else {}
pre={1:'Kit_body',3:'Kit_left_arm',5:'Kit_right_arm'};O={};L=json.load(open('/tmp/t/leagues.json'));miss=0
def cv(kt):
  global miss
  if not kt:return 0
  r=list(kt)
  for i in(1,3,5):
    r[i]=r[i].strip()
    if r[i] and ok.get('File:'+(pre[i]+r[i]+'.png').replace('_',' '),1)==0:r[i]='';miss+=1
  for i in(0,2,4):r[i]=r[i].upper()
  if not r[1] and kt[1] and r[0]=='FFFFFF' and kt[0]=='FFFFFF' :pass
  return r
top='eng.1 esp.1 ita.1 ger.1 fra.1 por.1 ned.1 arg.1 bra.1 uru.1 col.1 chi.1 par.1 mex.1 usa.1 bel.1 tur.1 sco.1'.split()
rk=lambda c:top.index(c) if c in top else 99
br={k[3:] for k in K if k[:3]=='br|'};own={};dup=0
for k in sorted((k for k in K if k[:3]!='br|'),key=lambda k:rk(k.split('|')[0])):
  c,n=k.split('|');v=[cv(x) for x in K[k][1]]
  if c.startswith('bra') and n in br:continue
  if n in br or n in O:O[n+'@'+c]=v;dup+=1
  else:O[n]=v;own[n]=c
for k in K:
  if k[:3]=='br|':O[k[3:]]=[cv(x) for x in K[k][1]]
print('homonimos',dup,[k for k in O if '@' in k])
for v in O.values():
  while v and not v[-1]:v.pop()
json.dump(O,open('/home/claude/paulohmf1/w141/development/checkpoint-150/modules/kits150.json','w'),ensure_ascii=False,separators=(',',':'));print(len(O),'com 3',sum(len(v)==3 and all(v) for v in O.values()),'sem textura',miss,os.path.getsize('/home/claude/paulohmf1/w141/development/checkpoint-150/modules/kits150.json'))
