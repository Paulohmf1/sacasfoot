import json,re
want,out=json.load(open('w.json'));T={x[3]:x for x in json.load(open('/home/claude/paulohmf1/w160/development/checkpoint-239/modules/cenas239.json'))}
C={}
for t,v in out.items():
  w=v['w'];im={k:m.group(1).strip() for k in('image','imagedark','teamcardimage','teamcardimagedark') if (m:=re.search(r'\|\s*'+k+r'\s*=\s*([^\n|}]+)',w)) and m.group(1).strip()}
  names={n for d in v['de'] for n in want.get(d,[])}
  for n in names:
    k=sum(bool(re.search(r'[=|\[]\s*'+re.escape(p)+r'\s*[|\]\n}]',w,re.I)) for p in T[n][4])
    C.setdefault(n,[]).append((k,t,im,'Infobox team' in w))
ok={};no=[]
for n in T:
  c=sorted(C.get(n,[]),key=lambda x:-x[0])
  if c and c[0][0]>=2 and c[0][2]:ok[n]=c[0]
  else:no.append((T[n][0],n,[(x[0],x[1],list(x[2])) for x in c]))
json.dump(ok,open('ok.json','w'),ensure_ascii=False)
print(len(ok));[print(T[n][0],n,'->',v[0],v[1],v[2]) for n,v in ok.items()];print('---');[print(*x) for x in no]
