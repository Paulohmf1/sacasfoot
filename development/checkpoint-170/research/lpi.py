import json,re
from lp import q
from lpp import pages,f
D=json.load(open('csinv.json'));R=json.load(open('lpcache.json'))
have={r[0] for r in json.load(open('cscrops.json'))}-{'apEX','flameZ','ropz','mezii','ZywOo'}
need=[(x[0],x[1]) for x in D['p'] if x[1] not in have]
ALT={'Lucky':'Lucky (French player)','Sonic':'Sonic (South African player)','alex':'ALEX (Spanish player)','mizu':'Mizu (Russian player)','fEAR':'Fear (Ukrainian player)','z4KR':'Z4kr','Brain47':'Brain 47'}
def ib(c):return c and re.search(r'nfobox player',c,re.I)
x=pages(list(ALT.values()));out={}
for t,n in need:
  c=R.get(n,(0,None))[1]
  if n in ALT:c=(json.load(open('lpcache.json')).get(ALT[n]) or (0,None))[1] or c
  if not ib(c):print('sem pagina',t,n);continue
  tm=re.search(r'\|\s*team\s*=[ \t]*([^\n|]*)',c);im=re.search(r'\|\s*image\s*=[ \t]*([^\n|]*)',c)
  out[n]=[t,(tm.group(1).strip() if tm else ''),(im.group(1).strip() if im else '')]
json.dump(out,open('lpneed.json','w'),ensure_ascii=False)
LT=json.load(open('lpt.json'));miss=[t for t in LT if not LT[t][1] or 'nfobox team' not in LT[t][1].lower()]
tt={}
for t in miss:
  c=[re.search(r'\|\s*team\s*=[ \t]*([^\n|]*)',(R.get(n,(0,''))[1] or '')) for a,n,*_ in D['p'] if a==t];c=[m.group(1).strip() for m in c if m and m.group(1).strip()]
  if c:tt[t]=max(set(c),key=c.count)
print(tt)
P=pages(list(set(tt.values())))
C=json.load(open('lpcache.json'));logo={}
for t in LT:
  c=C.get(tt[t],(0,''))[1] if t in tt else LT[t][1]
  if not c:print('time sem pagina',t);continue
  L={k:f(c,k) for k in('image','imagedark')};logo[t]=L
json.dump(logo,open('lplogo.json','w'),ensure_ascii=False)
F=sorted({v[2] for v in out.values() if v[2]}|{x for v in logo.values() for x in v.values() if x})
print(len(F));info=json.load(open('lpinfo.json')) if __import__('os').path.exists('lpinfo.json') else {}
F=[x for x in F if x not in info]
for i in range(0,len(F),45):
  j=q(action='query',prop='imageinfo',iiprop='url|timestamp|size|extmetadata' if 0 else 'url|timestamp|size',iiurlwidth='600',titles='|'.join('File:'+x for x in F[i:i+45]))['query']
  mp={r['to']:r['from'] for r in j.get('normalized',[])}
  for p in j['pages']:
    k=mp.get(p['title'],p['title'])[5:];ii=(p.get('imageinfo') or [None])[0];info[k]=ii and [ii.get('thumburl') or ii['url'],ii['timestamp'],ii['width'],ii['height'],ii['url']]
  json.dump(info,open('lpinfo.json','w'),ensure_ascii=False)
print('sem info',[k for k,v in info.items() if not v]);print(list(info.items())[:4])
for n,v in out.items():print(n,v,(info.get(v[2]) or [0,'?'])[1][:10],end=' ; ')
