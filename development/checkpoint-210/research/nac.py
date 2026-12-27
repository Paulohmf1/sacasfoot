import sys,json;sys.path.insert(0,'/tmp/t')
import gen
c0=gen.cand
def cand(c):
  C=c0(c)
  for x in C:x['b']='';x['n']=''
  return C
gen.cand=cand
O=gen.run('col.1',{'Atlético Nacional':['https://atlnacional.com.co/categorias-de-equipo-profesional-masculino/plantel-profesional-masculino/']},'/tmp/t/g_na.json')
print([(r[1],r[5],r[7]) for r in O])
