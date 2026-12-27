import json,re
src=open('col3.py').read().split("if __name__")[0];exec(src)
L=json.load(open('am_sitemap.json'));M={'guilherme-parede-e-do':'Guilherme Parede','alex-silva-e-do':'Alex','tobias-ostchega':'Tobías Ostchega','luca-sosa':'Lucas Sosa','manoel-e-o-novo':'Manoel','o-pirata':'Gonzalo Mastriani','segovinha-e-do':'Matías Segovia','com-gol-de-segovinha':'Matías Segovia','ale-renova-com-o-coelhao':'Alê','fernando-elizari-e-coelhao':'Fernando Elizari','goleiro-william-e':'William','goleiro-cassio-renova':'Cássio','eduardo-person':'Eduardo Luiz Person','emerson-santos-renova':'Emerson Santos','emerson-santos-e-apresentado':'Emerson Santos','goleiro-gustavo-e-apresentado':'Gustavo','gustavo-e-o-novo':'Gustavo','willian-dubgod':'Willian','elizari-e-apresentado':'Fernando Elizari','zagueiro-julio-ate-2027':'Julio César Leme Do Nascimento'}
C=[]
for u in L:
  for k,n in M.items():
    if k in u:
      h=get(u);b=re.sub(r'<(script|style).*?</\1>','',h,flags=re.S);dt=re.search(r'\d{1,2} de \w+ de 20\d\d',re.sub('<[^>]+>',' ',b));og=re.findall(r'og:image"[^>]*content="([^"]+)"',h)+re.findall(r'content="([^"]+)"[^>]*og:image"',h)
      im=[x for x in dict.fromkeys(og+re.findall(r'<img[^>]+src="(https://[^"]*dms3rep[^"]+)"',b)) if not re.search(r'[Ll]ogo|Rectangle|Comunicado|WhatsApp\+Image\+2026-12-18|AlessandraTorres',x)]
      print(n,dt and dt[0],u.split('/')[-1][:50],len(im));[C.append(dict(club='América-MG',name=n,src=u,title=(dt[0] if dt else '')+' '+u.split('/')[-1],img=x,cap='')) for x in im[:4]]
json.dump(C,open('cand_am.json','w'),ensure_ascii=False)
