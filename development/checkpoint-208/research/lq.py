import json,re,sys,time;sys.path.insert(0,'/tmp/t')
from lp import q
from lpp import f
M='fEAR|CacaNito|1eeR|H4SAN4TOR|Sowalio|Sh1nejezzz|Z1k4|Ewjerkz|Krazy|Clax|Xeedo|Magisk|Alex|Sausol|Dav1g|Ag1l|Gtw|Sk0R|ROUX|Cool4st|Fury5k|Tikuak|Demho|Prism|Ex1st|Qlocuu|Brain47|ALEX (Spanish player)|KOI|Movistar KOI|PRIVATE|PRIVATE Esports|Private Esports|Fnatic'
j=q(action='query',prop='revisions',rvprop='content|timestamp',rvslots='main',titles=M,redirects='1')['query'];print(j.get('redirects'))
O={}
for p in j['pages']:
  c=(p.get('revisions') or [{}])[0].get('slots',{}).get('main',{}).get('content');O[p['title']]=c
  print(p['title'],'|',(p.get('revisions') or [{}])[0].get('timestamp','')[:10],'|',f(c,'name')[:30],'|',f(c,'team'),'|',f(c,'image'),'|',f(c,'imagedark'),'|','' if c and 'nfobox' in c else (c or 'NADA')[:200].replace('\n',' '))
json.dump(O,open('lq.json','w'),ensure_ascii=False)
