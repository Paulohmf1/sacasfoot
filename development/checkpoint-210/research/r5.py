import sys,json;sys.path.insert(0,'/tmp/t')
from gen import run
run('per.1',{'Universitario':['https://universitario.pe/equipos/futbol-masculino'],'Alianza Lima':['https://clubalianzalima.com.pe/primer-equipo-masculino-de-futbol/']},'/tmp/t/g_pe.json')
run('ecu.1',{'Liga de Quito':['https://ldu.com.ec/LDU/plantel-profesional-masculino/'],'Independiente del Valle':['https://www.independientedelvalle.com/plantilla-de-jugadores/']},'/tmp/t/g_ec.json')
