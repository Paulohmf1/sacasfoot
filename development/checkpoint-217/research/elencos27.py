"""Elencos dos quatro clubes que subiram para a Série B 2027 (consulta em 27/12/2026). id|nome|idade|número|força|posição. id 's' = sem cadastro ESPN confirmado."""
import json,sys
from pathlib import Path
T={'Maringá':'''0
207008|Guilherme Neto|31|25|66|GOL
420048|Romário|26|12|60|GOL
420042|Mateus Henrique|21|1|57|GOL
1
307528|Ronald Carvalho|26|3|66|ZAG
314519|Thiago Rosa|24|6|65|LE
307669|Jhow Alexsander|23|18|65|LD
217152|Jesiel|32|44|63|ZAG
419996|Felipe Cardoso|22|14|62|ZAG
420031|Keven|24|13|61|LD
3096960|Gabriel Travassos|25||60|ZAG
2
340894|Paulinho|28|23|66|VOL
357959|Adeílson Maranhão|28|8|66|VOL
315764|Ronald Camarão|26|21|65|MEI
361920|Iago Santana|27|17|64|VOL
314605|Kelvi|24|5|63|VOL
380445|Bruno Cheron|22|20|61|MEI
384190|Raí Natalino|22|29|60|MEI
3
370684|Negueba|26|7|68|PON
285369|Giovane Gomez|31|9|65|CA
303068|Júlio Rodrigues|25|19|65|CA
315301|Guilherme Pira|26|10|64|PON
357173|Pedrinho|23||60|PON
383002|Rian Patric|20|37|58|PON''','Ferroviária':'''0
319683|Thiago Coelho|31|1|66|GOL
s|Dênis Júnior|28|31|65|GOL
385252|Gustavo Jundi|22|34|58|GOL
1
s|Felipe Rodrigues|31|22|65|LD
334384|Zé Vitor|24|40|65|ZAG
299966|Igor Morais|28||65|ZAG
s|Eduardo Oliveira|19|29|63|LE
s|Lucas Rodrigues|27|2|63|LD
s|Carlão|26|44|62|ZAG
s|Erik Nascimento|21|3|61|ZAG
s|Ticianelli|19|37|58|ZAG
2
s|Ricardinho|37|5|65|VOL
s|Albano|29|10|66|MEI
400926|Alencar|24|8|65|VOL
252833|Jaderson|26||65|MEI
319653|Bernardo|24||64|MEI
155478|Igor Henrique|35|27|62|VOL
359190|Alan Stence|24|21|61|MEI
407779|Raoni|21|30|61|VOL
410311|Jhonatan Garcia|22|14|60|MEI
s|Schilling|21|23|60|VOL
3
357963|Vitor Barreto|26|11|67|PON
9900008|Pedro Vitor|28||65|PON
s|Juninho|31|77|64|PON
s|Maranhão|30|99|64|CA
333866|Denilson Chaves|23|28|63|CA
368308|Fau|22|7|63|PON
s|Thiago|21|19|61|CA
379251|Pedro Estevam|21|33|60|CA''','Santa Cruz':'''0
s|Matheus Albino|31||67|GOL
s|Gabriel Mesquita|28||66|GOL
s|Gabriel Souza|22|25|59|GOL
1
s|Ricardo Graça|29||68|ZAG
s|Igor Inocêncio|28||66|LD
191148|Guilherme Sityá|36||66|LE
s|Sávio|31||65|LE
187381|Ricardo Silva|34||65|ZAG
186890|William Alves|39|4|63|ZAG
238846|Thiago Ennes|30|2|63|LD
2
379739|Kauan Lindes|23||66|MEI
s|Fernandinho|23||65|VOL
357912|Pedro Favela|27|5|65|VOL
314637|Willian Júnior|28|18|65|VOL
107237|Arilson|33|8|64|MEI
s|Silva|31|26|63|VOL
s|Andrey|28|15|62|VOL
3
131075|Anselmo Ramon|38||67|CA
230239|André Bava|29||66|PON
s|Renato|36|19|64|CA
s|Everaldo|32|37|64|PON
s|Vini Hora|21|33|59|PON''','Inter de Limeira':'''0
119069|João Carlos|38||66|GOL
240556|Alisson|31||66|GOL
s|Luiz Fabiano|21||57|GOL
1
333813|Wallison|25||66|LD
143962|Luciano Castan|37||66|ZAG
s|Lucas Santos|33|4|65|ZAG
251867|Yan Silva|30|2|65|LD
186950|Danilo Barcelos|35||64|LE
379406|Gui Mariano|27||64|ZAG
s|Robson|33|30|62|ZAG
s|Heitor Roca|28|29|62|LE
384006|Nassom|23|14|60|LE
2
379407|Lucas Buchecha|26|25|65|VOL
269877|Isaque|29||65|MEI
201106|Willian Farias|37||64|VOL
s|Marthã|29||64|VOL
s|Marco Antônio|29|26|64|MEI
295055|Kauã Jesus|23||63|MEI
206113|Gabriel Dias|32|21|63|MEI
s|Gregory|24||60|VOL
3
s|Getúlio|29|99|66|CA
304653|Vitor Leque|25|19|65|PON
198107|Miguel Bianconi|34|9|64|CA
312776|Gabriel Santiago|26|27|63|PON
s|Robinho|31||62|PON
421387|Enzo Munerato|21||60|CA
s|Thales|20||58|CA'''}
sid=9900101;O={}
for c,t in T.items():
  r=0;L=[];u=set()
  for l in t.split('\n'):
    if '|' not in l:r=int(l);continue
    i,n,a,k,s,p=l.split('|')
    if i=='s':i=str(sid);sid+=1
    L.append(dict(id=i,name=n,r=r,num=int(k) if k else None,age=int(a),sk=int(s),pos=p));u.add(int(k) if k else 0)
  for p in L:
    if not p['num']:p['num']=next(x for x in range(1 if not p['r'] else 2,100) if x not in u);u.add(p['num'])
  assert len({p['num'] for p in L})==len(L),c;L.sort(key=lambda p:(p['r'],-p['sk']));O[c]=L
json.dump(O,open(Path(__file__).resolve().parent.parent/'promovidos217.json','w'),ensure_ascii=False,indent=0)
import statistics as st
for c,L in O.items():print(c,len(L),round(st.mean(sorted((p['sk'] for p in L),reverse=True)[:11]),1))
