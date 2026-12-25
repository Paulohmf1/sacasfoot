import json,hashlib,os,sys
I={}
for c in sys.argv[1:]:
  b=set(json.load(open(f'/tmp/t/bad_{c}.json')));L=[r for r in json.load(open(f'/tmp/t/w_{c}.json')) if r[0] not in b];s=json.dumps({r[0]:r[4] for r in L},separators=(',',':'));open(f'/tmp/t/fotos/{c}.json','w').write(s);I[c]=hashlib.sha1(s.encode()).hexdigest()[:8];print(c,len(L))
s=open('/home/claude/paulohmf1/w160/development/checkpoint-170/modules/kitimg170.json').read();open('/tmp/t/fotos/kits.json','w').write(s);I['kits']=hashlib.sha1(s.encode()).hexdigest()[:8];json.dump(I,open('/tmp/t/fotos/index.json','w'))
