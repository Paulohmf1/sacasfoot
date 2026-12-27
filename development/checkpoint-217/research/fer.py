import re,subprocess,time,json,html
UA='Mozilla/5.0 (compatible; TaDeSacas/2.0; +https://github.com/Paulohmf1/sacasfoot)'
s=open('/tmp/t/fp.html').read();L=list(dict.fromkeys(re.findall(r'href="https://ferroviariasaf.com/player/([^/"]*)/',s)));R=[]
for u in L:
  t=subprocess.run(['curl','-sL','-m','40','-A',UA,f'https://ferroviariasaf.com/player/{u}/'],capture_output=True,text=True).stdout;b=re.sub(r'<(script|style).*?</\1>','',t,flags=re.S)
  tx=html.unescape(re.sub(r'\s*\n\s*','|',re.sub(r'<[^>]+>','\n',b)));i=tx.find('English Version');im=[x for x in re.findall(r'(?:data-lazy-src|data-src|src|href)="(https://ferroviariasaf.com/wp-content/uploads/[^"]+\.(?:png|jpe?g|webp))"',b) if 'logo' not in x and 'header' not in x and 'footer' not in x and 'FUNDO' not in x]
  og=re.findall(r'og:image" content="([^"]+)"',t);print(u,'·',tx[i+16:i+330],'·',og[:1],im[:2]);R.append((u,tx[i+16:i+700],og,im));time.sleep(1.2)
json.dump(R,open('fer/fer.json','w'),ensure_ascii=False)
