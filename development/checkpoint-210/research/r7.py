import sys,json;sys.path.insert(0,'/tmp/t')
import gen
c0=gen.cand
def cand(c):
  C=c0(c)
  for x in C:x['b']='';x['n']=''
  return C
gen.cand=cand
A=gen.run('eng.2',{'Norwich City':['https://www.canaries.co.uk/squad/197']},'tmp.json')
B=gen.run('aut.1',{'Austria Vienna':['https://fk-austria.at/teams/profis/kader']},'tmp.json')
def mg(f,N,c):
  R=[r for r in json.load(open(f)) if r[2]!=c]+N;json.dump(R,open(f,'w'),ensure_ascii=False)
mg('g_e2.json',A,'Norwich City');mg('g_at.json',B,'Austria Vienna')
R=[r for r in json.load(open('g_g2.json')) if r[2]!='Karlsruher SC' and r[2]!='St. Pauli']
for r in R:
  if 'rnberg' in r[2]:r[3]='https://www.fcn.de/fileadmin/'+r[3].split('fileadmin/')[-1]
json.dump(R,open('g_g2.json','w'),ensure_ascii=False)
