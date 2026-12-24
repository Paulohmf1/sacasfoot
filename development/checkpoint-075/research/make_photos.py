"""Gera modules/photos075.json: fotos para atletas cuja foto atual não abre (404) ou não existe.
Fonte: TheSportsDB (chave pública de teste), apenas quando nome e clube batem. Uso: python3 make_photos.py teams.json allstatus.txt tsdbp.json"""
import json,sys
T=json.load(open(sys.argv[1]));st={l.split(' ',1)[1].strip():l.split(' ',1)[0] for l in open(sys.argv[2])};M=json.load(open(sys.argv[3]))
photo={};bad=[]
for t in T:
  for p in t['players']:
    ok=p['url'] and st.get(p['url'])=='200'
    if ok: continue
    v=M.get(t['team']+'|'+p['name'])
    u=v and (v.get('c') or v.get('t'))
    if u: photo[str(p['id'])]=u+'/small'
    elif p['url']: bad.append(str(p['id']))
json.dump({'photo':photo,'bad':bad},open('modules/photos075.json','w'),ensure_ascii=False,separators=(',',':'))
print('fotos novas',len(photo),'sem foto (404 removido)',len(bad))
