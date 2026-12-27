import sys,json;sys.path.insert(0,'/tmp/t')
import crop;from crop import *
import seg;crop.USESEG=1
Q=[(r[0],r[1],r[2],r[3],None) for r in json.load(open('m4.json')) if not(r[1]=='Kiko' and r[2]=='Moreirense')]
Q=[(str(a),b,c,d,e) for a,b,c,d,e in Q];R=[]
for i in range(0,len(Q),40):
  R+=many(Q[i:i+40]);json.dump(R,open('c4.json','w'),ensure_ascii=False);print(i,flush=True)
print('falhas',[(r[1],r[2],str(r[5])[:60]) for r in R if not r[4]]);print('sem rosto',[(r[1],r[2][:8]) for r in R if r[4] and r[5]!=1])
