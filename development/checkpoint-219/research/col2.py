import json,re,html,sys
sys.argv=['x'];src=open('col.py').read().split('# Santa Cruz: site oficial')[0];exec(src)
ALT={'Jhow Alexsander':['jow','jhow'],'Adeílson Maranhão':['adeilson'],'Ronald Camarão':['camarao'],'Negueba':['negueba'],'Giovane Gomez':['giovane'],'Guilherme Pira':['pira'],'Thiago Rosa':['thiago rosa','thiago-rosa'],'Lucas Buchecha':['buchecha'],'Miguel Bianconi':['bianconi'],'Vitor Leque':['leque'],'Yan Silva':['yan'],'Heitor Roca':['heitor'],'Kauã Jesus':['kaua jesus','kaua-jesus'],'Isaque':['isaque'],'Wallison':['wallis','walis'],'Marthã':['martha'],'Gabriel Santiago':['santiago'],'Marco Antônio':['marco antonio','marco-antonio'],'Lucas Santos':['lucas santos','lucas-santos'],'Robson':['robson'],'Getúlio':['getulio'],'Gabriel Dias':['gabriel dias','gabriel-dias'],'Kelvi':['kelvi'],'Bruno Cheron':['cheron'],'Raí Natalino':['rai-natalino','rai natalino','natalino'],'Júlio Rodrigues':['julio-rodrigues','julio rodrigues'],'Paulinho':['paulinho'],'Pedrinho':['pedrinho'],'Rian Patric':['rian'],'Guilherme Neto':['guilherme neto','guilherme-neto'],'Romário':['romario'],'Mateus Henrique':['mateus henrique','matheus henrique','matheus-henrique'],'Ronald Carvalho':['ronald carvalho','ronald-carvalho'],'Keven':['keven','kelven'],'Felipe Cardoso':['felipe cardoso','felipe-cardoso'],'Gabriel Travassos':['travassos'],'Iago Santana':['iago'],'Jesiel':['jesiel'],'Nassom':['nassom'],'Danilo Barcelos':['barcelos'],'Luiz Fabiano':['luiz-fabiano'],'Thales':['thales'],'Enzo Munerato':['munerato','enzo'],'Gui Mariano':['gui-mariano','gui mariano'],'Gregory':['gregory'],'Alisson':['alisson'],'João Carlos':['joao-carlos','joao carlos'],'Luciano Castan':['castan'],'Willian Farias':['farias'],'Robinho':['robinho']}
R={}
def pull(s,q,c,pages):
  for pg in range(1,pages+1):
    try:P=json.loads(get(f'{s}/wp-json/wp/v2/posts?per_page=50&page={pg}&_embed=wp:featuredmedia&_fields=date,title,link,content,_links,_embedded&after=2026-01-10T00:00:00&search='+U.quote(q)))
    except Exception as e:print('fim',s,pg);break
    if not isinstance(P,list) or not P:break
    for p in P:
      t=html.unescape(p['title']['rendered']);b=p['content']['rendered'];fm=(p.get('_embedded',{}).get('wp:featuredmedia') or [{}])[0];I=[]
      if fm.get('source_url'):I.append((fm['source_url'],re.sub('<[^>]+>','',(fm.get('caption') or {}).get('rendered',''))+' '+(fm.get('alt_text') or '')))
      for m in re.finditer(r'<img[^>]+src="(https?://[^"]+)"[^>]*>(.{0,400})',b,re.S):
        fc=re.search(r'<figcaption[^>]*>(.*?)</figcaption>',m[2],re.S);al=re.search(r'alt="([^"]*)"',m[0][:m[0].find('>')+1]);I.append((m[1],re.sub('<[^>]+>','',fc[1] if fc else '')+' '+(al[1] if al else '')))
      for u,cap in I:
        if re.search(r'propaganda|ficha-tecnica|unnamed-file|MaringaFC2019',u):continue
        x=nz(html.unescape(cap)+' '+u.split('/')[-1])
        for pl in N[c]:
          if any(re.search(r'(?<![a-z])'+re.escape(k),x) for k in ALT.get(pl['name'],[nz(pl['name'])])):add(c,pl['name'],p['link'],p['date'][:10]+' '+t,u,html.unescape(cap).strip()[:110])
    print(s,pg,len(P),len(O),flush=True)
pull('https://rapidonoar.com.br','inter de limeira','Inter de Limeira',10)
pull('https://www.futebolinterior.com.br','inter de limeira','Inter de Limeira',4)
pull('https://omaringa.com.br','maringá fc','Maringá',6)
pull('https://maringapost.com.br','maringá fc','Maringá',5)
pull('https://www.futebolinterior.com.br','maringá','Maringá',4)
json.dump(O,open('cand.json','w'),ensure_ascii=False,indent=0);import collections;print(collections.Counter((o['club'][:3],o['name']) for o in O))
