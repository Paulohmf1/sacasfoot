import json,hashlib
F='/home/claude/paulohmf1/wfotos/';R=[r for r in json.load(open('/tmp/t/f5.json')) if r[1] not in('André Gomes','Abdu Conté','Fernando Closter','Tomás Parmo')]
D=json.load(open('/tmp/t/lg2.json'));C={str(p['id']):l['code'] for l in D['leagues'] for t in l['teams'] for p in t['players']};I=json.load(open(F+'index.json'))
for c in('por.1','arg.1'):
  try:P=json.load(open(F+c+'.json'))
  except FileNotFoundError:P={}
  a=len(P);P.update({r[0]:r[4] for r in R if C[r[0]]==c});s=json.dumps(P,separators=(',',':'));open(F+c+'.json','w').write(s);I[c]=hashlib.sha1(s.encode()).hexdigest()[:8];print(c,a,'→',len(P),len(s)//1024,'KB')
json.dump(I,open(F+'index.json','w'));M={str(r[0]):r for r in json.load(open('/tmp/t/m4.json'))}
json.dump([[r[0],r[1],r[2],M[r[0]][3]] for r in R],open('/tmp/t/fontes209.json','w'),ensure_ascii=False,indent=0);print(I)
