import json,sys;sys.path.insert(0,'/tmp/t')
import gen2
gen2.D=json.load(open('/tmp/t/lgbr.json'));T=set(json.load(open('/tmp/t/br_tem.json')));A=json.load(open('/tmp/t/g_br.json'))
for l in open('rb2.jsonl'):
  r=json.loads(l)
  if r['best']<6:continue
  R=gen2.run('bra',{r['c']:r['url']});N=[x+['bra'] for x in R if x[0] not in T];A+=N
  for x in N:print('    ',x[1],'|',x[3][-90:],x[4])
json.dump(A,open('/tmp/t/g_br2.json','w'),ensure_ascii=False);print(len(A))
