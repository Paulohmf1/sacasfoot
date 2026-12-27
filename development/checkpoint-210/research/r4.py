import sys,json;sys.path.insert(0,'/tmp/t')
from gen import run
def up(f,lg,S):
  A=json.load(open(f));A=[r for r in A if r[2] not in S]+run(lg,S,'/tmp/t/tmp.json');json.dump(A,open(f,'w'),ensure_ascii=False)
up('g_sc.json','sco.1',{'Heart of Midlothian':['https://heartsfc.co.uk/pages/first-team-squad']})
run('chi.1',{'Universidad Católica':['https://cruzados.cl/primer-equipo/'],"O'Higgins":['https://www.ohigginsfc.cl/primerequipo/plantel.php'],'Coquimbo Unido':['https://coquimbounido.cl/primer-equipo'],'Palestino':['https://palestino.cl/palestino-masculino/'],'Audax Italiano':['https://audaxitaliano.cl/plantel/2/0/masculino']},'/tmp/t/g_cl.json')
run('col.1',{'América de Cali':['https://www.americadecali.com/pages/equipo-masculino'],'Independiente Santa Fe':['https://independientesantafe.com/primer-equipo/'],'Atlético Nacional':['https://atlnacional.com.co/categorias-de-equipo-profesional-masculino/plantel-profesional-masculino/'],'Millonarios':['https://millonarios.com.co/equipo-masculino/'],'Deportivo Cali':['https://deportivocali.com.co/primer-equipo/']},'/tmp/t/g_co.json')
D={t['name']:l['code'] for l in json.load(open('/tmp/t/lg2.json'))['leagues'] for t in l['teams'] if l['code'] in('uru.1','per.1','ecu.1','ksa.1','gre.1')}
print(D)
run('gre.1',{'PAOK':['https://www.paokfc.gr/a-omada/a-omada/a-team-roster/'],'Panathinaikos':['https://www.pao.gr/the-team/roster/']},'/tmp/t/g_gr.json')
