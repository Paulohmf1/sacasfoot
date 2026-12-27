import json,sys,os;sys.path.insert(0,'/tmp/t')
from harv import nz
D=json.load(open('lg2.json'));T={(l['code'],t['name']):[nz(p['name']).split() for p in t['players']] for l in D['leagues'] for t in l['teams']};P={str(p['id']):l['code'] for l in D['leagues'] for t in l['teams'] for p in t['players']}
B=[]
LG={'g_e2':('eng.2',),'g_g2':('ger.2',),'g_ch':('sui.1',),'g_at':('aut.1',),'m4':('por.1','arg.1'),'g_us':('usa.1',),'g_nl':('ned.1',),'g_mx':('mex.1',),'g_tr':('tur.1',),'g_be':('bel.1',),'g_sc':('sco.1',),'g_cl':('chi.1',),'g_co':('col.1',),'g_gr':('gre.1',),'g_pe':('per.1',)}
for f in ['g_e2','g_g2','g_ch','g_at']:
  for r in json.load(open(f+'.json')):
    lg=next(k[0] for k,v in T.items() if k[1]==r[2] and k[0] in LG[f] and nz(r[1]).split() in v);me=nz(r[1]).split()
    for src in (r[6],r[7],r[9]):
      w=[z for z in (src or '').split() if len(z)>3 and not z.isdigit()]
      if not w or any(any(z==m or (len(m)>4 and (z in m or m in z)) for m in me) for z in w):continue
      o=[' '.join(n) for n in T[lg,r[2]] if n!=me and n[-1] in w and len(n[-1])>3]
      if o:B.append((f,r[2],r[1],src[:30],o[0],str(r[0])));break
for b in B:print(b[:5])
json.dump([b[5] for b in B],open('conf.json','w'));print(len(B))
