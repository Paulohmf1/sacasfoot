import urllib.request,re,os,json,html,unicodedata,time
from urllib.parse import urljoin,quote
UA={'User-Agent':'Mozilla/5.0 (compatible; TaDeSacas/2.0; +https://github.com/Paulohmf1/sacasfoot)'}
def get(u):
  f='/tmp/t/pg/u'+re.sub(r'\W+','_',u)[-150:]
  if not os.path.exists(f):
    time.sleep(.5);b=urllib.request.urlopen(urllib.request.Request(quote(u,safe=':/?&=%#,+@!$;~*'),headers=UA),timeout=30).read().decode('utf8','ignore');open(f,'w').write(b)
  return open(f).read()
nz=lambda s:re.sub(r'[^a-z0-9]+',' ',''.join(c for c in unicodedata.normalize('NFKD',html.unescape(s)) if not unicodedata.combining(c)).lower()).strip()
LIST={'Atlético Mineiro':['https://atletico.com.br/futebol/masculino/elenco/'],'Corinthians':['https://www.corinthians.com.br/futebol/profissional/elenco'],'Vitória':['https://ecvitoria.com.br/elenco/masculino/'],'Remo':['https://www.clubedoremo.com.br/elenco'],'Chapecoense':['https://chapecoense.com/elenco/'],'Novorizontino':['https://www.gremionovorizontino.com.br/elenco/'],'Fortaleza':['https://fortaleza1918.com.br/elenco/'],'Atlético-GO':['https://atleticogoianiense.com.br/elenco/','https://www.atleticogoianiense.com.br/'],'Goiás':['https://www.goiasec.com.br/','https://www.goiasec.com.br/elenco'],'Sport':['https://sportrecife.com.br/'],'Cuiabá':['https://www.cuiabaesporteclube.com.br/futebol/5/time-profissional/'],'Náutico':['https://nauticope.com/elenco/'],'Avaí':['https://avai.com.br/futebol/profissional/'],'Ponte Preta':['https://pontepreta.com.br/elenco/'],'Criciúma':['https://www.criciuma.com.br/equipes/elenco-profissional'],'Mirassol':['https://mirassolfc.com.br/blogs/elenco'],'Juventude':['https://www.juventude.com.br/plantel/profissional'],'Botafogo-SP':['https://botafogofutebolsa.com.br/futebolprofissional/']}
SUB={'Sport':r'/jogador/','Cuiabá':r'/futebol/elenco/\d+','Goiás':r'/elenco/atleta/','Avaí':r'/elenco-profissional/[^/]+/?$','Náutico':r'/jogador/','Novorizontino':r'/(?:jogador|atleta|elenco)/[^/]+/?$','Remo':r'/elenco/[0-9a-f-]{36}','Atlético-GO':r'/profissional/[^/]+\.html','Vitória':r'/(?:jogador|atleta|jogadores)/[^/]+/?$','Chapecoense':r'/(?:jogador|atleta|jogadores)/[^/]+/?$'}
BAD=re.compile(r'logo|escudo|sponsor|patroc|icone|/icons?/|\.svg|placeholder|banner|store|brand|emoji',re.I)
def imgs(b,base):
  for m in re.finditer(r'<img[^>]*>|background(?:-image)?:\s*url\(([^)]+)\)',b):
    t=m[0];L=[m[1].strip('"\'& quot;')] if m[1] else [x for x in re.findall(r'(?:data-src|data-lazy-src|data-original|src)="([^"]+)"',t) if not x.startswith('data:')]
    if not L or BAD.search(L[0]):continue
    a=re.search(r'alt="([^"]*)"',t);near=re.sub(r'<(script|style)[\s\S]*?</\1>|<[^>]+>',' ',b[m.end():m.end()+900]);yield nz(a[1]) if a else '',urljoin(base,html.unescape(L[0])),nz(near)[:90]
if __name__=='__main__':
  O={}
  for c,U in LIST.items():
    R=[]
    for u in U:
      try:b=get(u)
      except Exception as e:print(c,u,str(e)[:60]);continue
      R+=[(a,i,n,'') for a,i,n in imgs(b,u)]
      if c in SUB:
        for l in sorted(set(urljoin(u,html.unescape(x)) for x in re.findall(r'href="([^"]*)"',b) if re.search(SUB[c],x))):
          try:p=get(l)
          except Exception as e:continue
          t=re.search(r'<title>([^<]*)',p);h=re.findall(r'<h1[^>]*>([\s\S]*?)</h1>',p);og=re.search(r'property="og:image"[^>]*content="([^"]+)"',p)
          tt=nz(re.sub('<[^>]+>',' ',' '.join(h[:2]))+' '+(t[1] if t else '')+' '+l.rstrip('/').split('/')[-1].replace('.html',''))
          if og:R.append(('OG',og[1],'',tt))
          R+=[(a,i,n,tt) for a,i,n in imgs(p,l)][:14]
    O[c]=R;print('##',c,len(R));[print('   ',r[0][:26],'|',r[1][-60:],'|',r[2][:40],'|',r[3][:50]) for r in R[4:5]+R[10:60:9]]
  json.dump(O,open('/tmp/t/harv.json','w'),ensure_ascii=False)
