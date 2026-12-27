import sys,json;sys.path.insert(0,'/tmp/t')
from gen import run
def up(f,lg,S,SUB):
  A=[r for r in json.load(open(f)) if r[2] not in S];A+=run(lg,S,'/tmp/t/tmp.json',SUB);json.dump(A,open(f,'w'),ensure_ascii=False);print(f,len(A))
up('g_nl.json','ned.1',{'AZ Alkmaar':['https://www.az.nl/teams/az'],'ADO Den Haag':['https://adodenhaag.nl/nl/teams/1e-elftal/selectie']},{'ADO Den Haag':r'/1e-elftal/selectie/\d+-(?!staf|technische)[^/]*/\d+-'})
up('g_mx.json','mex.1',{'Monterrey':['https://www.rayados.com/es/plantel'],'Tigres UANL':['https://www.tigres.com.mx/es/tigres/plantel/']},{'Tigres UANL':r'/es/plantel/[^/]+/$'})
