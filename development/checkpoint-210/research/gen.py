"""Casador genérico. gen.py <liga> <config.json> <saida.json>; config: {clube:[urls]}"""
import sys,json,re;sys.path.insert(0,'/tmp/t')
import m3
from m3 import *
import disc;m3.get=disc.get
def run(lg,S,out,SUB={}):
  m3.S=S;m3.SUB=SUB
  D=json.load(open('/tmp/t/lg2.json'));T={t['name']:t for l in D['leagues'] if l['code']==lg for t in l['teams']};O=[]
  for c in S:
    try:C=cand(c)
    except Exception as e:print('##',c,'ERRO',str(e)[:60]);continue
    # o nome vem antes ou depois da imagem? decide pelo clube inteiro
    def near(x,key,n):
      t=x[key].split();t=t[:6] if key=='n' else t[-6:]
      j=' '.join(t);return all(k in t for k in n) or (len(n)>1 and n[0]+' '+n[-1] in j)
    N=[nz(p['name']).split() for p in T[c]['players']]
    cn=sum(any(near(x,'n',n) for x in C) for n in N);cb=sum(any(near(x,'b',n) for x in C) for n in N);side='n' if cn>=cb else 'b'
    hit=[];un=[]
    for p,n in zip(T[c]['players'],N):
      best=(0,)
      for x in C:
        for key,w in (('a',5),('f',5),(side,3),('s',4)):
          t=x[key].split();t=t[:6] if key=='n' else t[-6:] if key=='b' else t
          if not t:continue
          full=all(k in t for k in n);fl=len(n)>1 and n[-1] in t and n[0] in t;ini=len(n)>1 and n[-1] in t and any(len(z)==1 and z==n[0][0] for z in t);sh=[z for z in t if len(z)>2 and not z.isdigit()]
          sub=key in 'af' and len(sh)==1 and sh[0]==n[-1] and len(sh[0])>3
          s=w+3 if full else w+2 if fl else w+1 if ini else w if sub else 0
          if s and key in 'nb':
            q=[z for z in t if not z.isdigit()];i=[q.index(z) for z in n if z in q];d=(min(i) if key=='n' else len(q)-1-max(i)) if i else 9
            if d>1:continue
            s-=d*.3
          if s>best[0]:best=(s,x)
      (hit.append((p,best)) if best[0] else un.append(p['name']))
    cnt={}
    for p,(s,x) in hit:cnt.setdefault(x['u'],[]).append((s,p['name']))
    k=0
    for p,(s,x) in hit:
      if len(cnt[x['u']])>1 and (s,p['name'])!=max(cnt[x['u']]):un.append('dup:'+p['name']);continue
      if len(cnt[x['u']])>2:un.append('multi:'+p['name']);continue
      k+=1;O.append([str(p['id']),p['name'],c,x['u'],s,p.get('num'),x['a'],x['f'],x[side][:40] if side=='n' else x['b'][-40:],x['s']])
    print('##',c,len(T[c]['players']),'imgs',len(C),side,'casou',k,'| fora:',', '.join(un)[:260],flush=True)
  json.dump(O,open(out,'w'),ensure_ascii=False);print(len(O));return O
if __name__=='__main__':run(sys.argv[1],json.load(open(sys.argv[2])),sys.argv[3])
