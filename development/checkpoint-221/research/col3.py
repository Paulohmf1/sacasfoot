import json,re,html,subprocess,time,unicodedata,urllib.parse as U,collections
UA='Mozilla/5.0 (compatible; TaDeSacas/2.0; +https://github.com/Paulohmf1/sacasfoot)'
nz=lambda s:unicodedata.normalize('NFD',s.lower()).encode('ascii','ignore').decode()
def get(u):
  time.sleep(.6);return subprocess.run(['curl','-sL','-m','40','-A',UA,u],capture_output=True).stdout.decode('utf8','ignore')
S=json.load(open('/tmp/t/semfoto.json'));O=[];seen=set()
K={'Vila Nova':{'Helton Leite':['helton'],'Gabriel Átila':['atila'],'Tiago':['tiago pagnussat','pagnussat'],'Willian Prado Camargo':['willian prado','willian formiga'],'Anderson Jesus':['anderson'],'Douglas Mendes':['douglas'],'Higor Luiz De Souza':['higor'],'Hayner':['hayner'],'Breno Augusto De Azevedo Bora':['bora'],'Samuel Lucas De Oliveira Souza':['samuel lucas','samuel-lucas'],'João Pedro Vieira':['joao vieira','joao-vieira'],'Willian Maranhão':['willian maranhao','willian-maranhao','maranhao'],'Enzo':['enzo'],'Dudu':['dudu'],'Higor Matheus Meritão':['meritao'],'Marquinhos Gabriel':['marquinhos'],'Gabriel Dias':['gabriel dias'],'Rodrigo':['rodrigo'],'Samuel Frota Nunes':['samuel'],'André Luis':['andre luis','andre-luis'],'Lincoln':['lincoln'],'Ryan Lima':['ryan'],'Everton':['everton'],'Rafael Silva':['rafael silva','rafael-silva'],'Gustavo Puskas Pinheiro Lemos':['puskas']},
'CRB':{'Darlisson':['darlisson'],'Estevao Barreto':['estevao'],'Cauã Carvalho':['caua'],'Eduardo Mecena':['mecena'],'João Pedro Salvador Kruger Pin':['joao pedro','pin'],'Guilherme Kauan Lucio Ferreira':['kauan']},
'Athletic-MG':{'Antonio Eduardo Furquim de Freitas Batista':['furquim','dudu'],'Eduardo Freire':['eduardo freire'],'Douglas':['douglas'],'Jhonatan':['jhonatan'],'Lucas Belezi':['belezi'],'Zeca':['zeca'],'Gabriel Verutti Brigida Rogerio':['verutti','gabriel indio'],'Enzo':['enzo'],'Jhan Torres':['jhan','torres'],'Sidimar':['sidimar'],'Philipe Sampaio':['sampaio'],'Gian Cabezas':['cabezas'],'Pedro Oliveira':['pedro oliveira','pedro-oliveira'],'Gustavinho':['gustavinho'],'Diogo Batista':['diogo'],'Jota':['jota'],'Erick Peterson Ribeiro Gomes':['erick'],'Fabrício Isidoro':['isidoro','fabricio'],'Yago Santos':['yago'],'Felipe Negrucci':['negrucci'],'Max':['max '],'Ronaldo Tavares':['ronaldo tavares','ronaldo-tavares'],'Dixon Vera':['dixon'],'Wilinton Aponza':['aponza'],'Caua Medeiros Araujo':['caua']},
'América-MG':{'Gustavo':['gustavo'],'William':['william'],'Cássio':['cassio'],'Emerson Santos':['emerson'],'Lucas Sosa':['sosa'],'Rafael Barcelos':['barcelos'],'Alex':['alex'],'Fábio':['fabio'],'Tobías Ostchega':['ostchega','tobias'],'Heitor':['heitor'],'Manoel':['manoel'],'Luidy':['luidy'],'Gabriel Domingos':['domingos'],'Felipe Amaral':['amaral'],'Alê':['ale'],'Eduardo Luiz Person':['person'],'Fernando Elizari':['elizari'],'Julio César Leme Do Nascimento':['julio'],'Murilo Rodrigues Povoa':['murilo'],'Jorge Roa':['roa'],'Guilherme Parede':['parede'],'Willian':['willian'],'Paulo Victor':['paulo victor','paulo-victor','paulinho'],'Gonzalo Mastriani':['mastriani'],'Matías Segovia':['segovia','segovinha'],'Italo Gabriel Charbaje De Souza':['italo']}}
T={'Vila Nova':r'vila nova|colorado|tigre','CRB':r'crb|regat','Athletic-MG':r'athletic','América-MG':r'america|coelho'}
def cas(c,x):return [n for n,ks in K[c].items() if any(re.search(r'(?<![a-z])'+re.escape(k).replace(r'\ ','[ _+-]')+r'(?![a-z])',x) for k in ks)]
def add(c,n,src,t,im,cap):
  im=re.sub(r'-\d+x\d+(?=\.\w+$)','',html.unescape(im))
  if (c,n,im) in seen:return
  seen.add((c,n,im));O.append(dict(club=c,name=n,src=src,title=t,img=im,cap=cap[:140]))
def pull(s,q,c,pages,after='2026-01-10'):
  a=len(O)
  for pg in range(1,pages+1):
    try:P=json.loads(get(f'{s}/wp-json/wp/v2/posts?per_page=50&page={pg}&_embed=wp:featuredmedia&_fields=date,title,link,content,_links,_embedded&after={after}T00:00:00&search='+U.quote(q)))
    except Exception:break
    if not isinstance(P,list) or not P:break
    for p in P:
      t=html.unescape(p['title']['rendered']);b=p['content']['rendered'];fm=(p.get('_embedded',{}).get('wp:featuredmedia') or [{}])[0];I=[]
      if fm.get('source_url'):I.append((fm['source_url'],re.sub('<[^>]+>','',(fm.get('caption') or {}).get('rendered',''))+' '+(fm.get('alt_text') or ''),1))
      for m in re.finditer(r'<img[^>]+src="(https?://[^"]+)"[^>]*>(.{0,400})',b,re.S):
        fc=re.search(r'<figcaption[^>]*>(.*?)</figcaption>',m[2],re.S);al=re.search(r'alt="([^"]*)"',m[0][:m[0].find('>')+1]);I.append((m[1],re.sub('<[^>]+>','',fc[1] if fc else '')+' '+(al[1] if al else ''),0))
      for u,cap,f in I:
        if re.search(r'ficha-tecnica|unnamed-file|\.svg',u):continue
        cap=html.unescape(cap).strip();x=nz(cap+' '+u.split('/')[-1]+(' '+t if f else ''))
        if not re.search(T[c],nz(t+' '+cap+' '+u)):continue
        for n in cas(c,x):add(c,n,p['link'],p['date'][:10]+' '+t,u,cap)
  print(s,q,len(O)-a,flush=True)
if __name__=='__main__':
  F='https://www.futebolinterior.com.br'
  pull('https://esportegoiano.com.br','vila nova','Vila Nova',8);pull('https://sagresonline.com.br','vila nova','Vila Nova',4);pull('https://diariodegoias.com.br','vila nova','Vila Nova',3);pull(F,'vila nova','Vila Nova',5)
  pull('https://www.alagoas24horas.com.br','crb','CRB',5);pull('https://ne45.com.br','crb','CRB',2);pull(F,'crb','CRB',4)
  pull(F,'athletic','Athletic-MG',5);pull(F,'américa-mg','América-MG',5);pull('https://noataque.com.br','américa','América-MG',2);pull('https://jogada10.com.br','américa-mg','América-MG',2)
  sm=get('https://www.americafc.com.br/sitemap.xml');L=re.findall(r'<loc>([^<]+)</loc>',sm);print('sitemap',len(L));json.dump(L,open('am_sitemap.json','w'))
  json.dump(O,open('cand.json','w'),ensure_ascii=False,indent=0);print(collections.Counter(o['club'] for o in O))
