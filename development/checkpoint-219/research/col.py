import json,re,html,subprocess,time,unicodedata,urllib.parse as U
UA='Mozilla/5.0 (compatible; TaDeSacas/2.0; +https://github.com/Paulohmf1/sacasfoot)'
nz=lambda s:unicodedata.normalize('NFD',s.lower()).encode('ascii','ignore').decode()
def get(u):
  time.sleep(.7);r=subprocess.run(['curl','-sL','-m','40','-A',UA,u],capture_output=True);return r.stdout.decode('utf8','ignore')
N=json.load(open('/home/claude/paulohmf1/w160/development/checkpoint-217/promovidos217.json'));O=[];seen=set()
def add(c,n,src,t,im,cap=''):
  im=html.unescape(im);k=(n,re.sub(r'-\d+x\d+(?=\.\w+$)','',im))
  if k in seen:return
  seen.add(k);O.append(dict(club=c,name=n,src=src,title=t,img=k[1],cap=cap))
# Santa Cruz: site oficial
base='https://www.santacruzpe.com.br';L=[]
for p in range(1,7):
  L+=re.findall(r'href="(/noticias/[a-z0-9-]+)"',get(base+f'/noticias?page={p}'))
for l in dict.fromkeys(L):
  sl=l.split('/')[-1]
  for pl in N['Santa Cruz']+[dict(name='Renan Henrique')]:
    w=nz(pl['name']).replace(' ','-')
    if w in sl or (len(w.split('-'))>1 and w.split('-')[-1] in sl.split('-') and w.split('-')[0] in sl.split('-')):
      h=get(base+l);og=re.findall(r'og:image" content="([^"]+)"',h);ims=og+[U.unquote(x) for x in re.findall(r'_next/image\?url=([^&"]+)',h)]+re.findall(r'<img[^>]+src="(https?://[^"]+)"',h)
      for x in dict.fromkeys(ims):
        x=U.urljoin(base,x)
        if not re.search(r'logo|sponsor|patroc|escudo|icon|\.svg',x,re.I):add('Santa Cruz',pl['name'],base+l,sl,x)
      print('SC',pl['name'],sl,len(ims),flush=True)
S={'Inter de Limeira':['https://rapidonoar.com.br','https://www.futebolinterior.com.br'],'Maringá':['https://omaringa.com.br','https://maringapost.com.br','https://www.futebolinterior.com.br'],'Ferroviária':['https://ferroviariasaf.com'],'Santa Cruz':['https://www.futebolinterior.com.br']}
FOTO=set(json.load(open('/home/claude/paulohmf1/w160/development/checkpoint-217/photos217.json')))
for c,sites in S.items():
  for pl in N[c]+([dict(name='Lucas Lovat',id='')] if c=='Ferroviária' else []):
    if pl['id'] in FOTO:continue
    w=[x for x in nz(pl['name']).split() if len(x)>2]
    for s in sites:
      try:P=json.loads(get(s+'/wp-json/wp/v2/posts?per_page=10&_embed=wp:featuredmedia&_fields=date,title,link,content,_links,_embedded&after=2026-02-01T00:00:00&search='+U.quote(pl['name']+' '+c.split()[0])))
      except Exception:continue
      if not isinstance(P,list):continue
      for p in P:
        t=html.unescape(p['title']['rendered']);b=p['content']['rendered'];full=nz(t+' '+re.sub('<[^>]+>',' ',b))
        if c!='Ferroviária' and nz(c) not in full:continue
        fm=(p.get('_embedded',{}).get('wp:featuredmedia') or [{}])[0]
        if fm.get('source_url'):
          cap=re.sub('<[^>]+>','',(fm.get('caption') or {}).get('rendered',''))+' '+(fm.get('alt_text') or '')+' '+fm['source_url'].split('/')[-1]
          if all(x in nz(t+' '+cap) for x in w):add(c,pl['name'],p['link'],p['date'][:10]+' '+t,fm['source_url'],cap.strip())
        for m in re.finditer(r'<(?:figure|p|div)[^>]*>(?:(?!</figure>|</p>).)*?<img[^>]+>.*?(?:</figure>|</p>|</div>)',b,re.S):
          k=m[0];x=re.search(r'src="(https?://[^"]+)"',k);al=re.search(r'alt="([^"]*)"',k);cap=re.sub('<[^>]+>','',k).strip()+' '+(al[1] if al else '')+' '+(x[1].split('/')[-1] if x else '')
          if x and all(y in nz(cap+' '+(t if 'uploads' in x[1] else '')) for y in w):add(c,pl['name'],p['link'],p['date'][:10]+' '+t,x[1],cap[:120])
    print(c,pl['name'],sum(o['name']==pl['name'] and o['club']==c for o in O),flush=True)
  json.dump(O,open('/tmp/t/p27/cand.json','w'),ensure_ascii=False,indent=0)
print(len(O))
