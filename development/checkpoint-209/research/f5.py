import sys,json;sys.path.insert(0,'/tmp/t')
import crop;from crop import *
import seg
R=json.load(open('c5.json'));M={str(r[0]):r for r in json.load(open('m4.json'))}
BG=(38,40,47)
FIX={('Casa Pia',n) for n in('André Gomes','David Sousa','Alassana Jatta','Abdu Conté')}|{('Independiente','Tomás Parmo')}
def last(n):return n.split()[-1]
def fixit(r):return (r[2],r[1]) in FIX or (r[2]=='Casa Pia' and last(r[1]) in('Azevedo','JP')) or (r[2]=='Independiente' and 'Closter' in r[1]) or (r[2]=='San Lorenzo' and 'Herazo' in r[1]) or (r[2]=='Rio Ave' and 'Tom' in r[1]) or 'Bassouamina' in r[1]
O=[];log=[]
for r in R:
  if 'Ulisses' in r[1]:continue
  cut=r[2] in('Gil Vicente','Casa Pia','Arouca','Independiente',"Newell's Old Boys",'Rio Ave','Banfield')
  if fixit(r):
    u=M[r[0]][3];u=u.replace('/plantel/images','/images') if r[2]=='Estoril' else u
    a=Image.open(dl(u)).convert('RGBA');b=Image.new('RGBA',a.size,(150,150,150,255));b.alpha_composite(a);a=b.convert('RGB');k=700/max(a.size);s=a.resize((int(a.width*k),int(a.height*k)));best=None
    for box in ((0,0,s.width,s.height),(0,0,s.width,s.height//2),(int(s.width*.15),0,int(s.width*.85),int(s.height*.4)),(0,0,s.width,int(s.height*.7))):
      for f in seg.faces(s.crop(box)):
        if f[3]>.5 and (not best or f[3]>best[3]+.05):best=(f[0]+box[0],f[1]+box[1],f[2],f[3])
    if not best:log.append((r[1],'sem rosto'));continue
    cx,cy,w=[v/k for v in best[:3]];L=w*2.2;t=cy-L*.5;im=Image.new('RGB',(int(L),int(L)),(150,150,150));im.paste(a,(int(-(cx-L/2)),int(-t)));log.append((r[1],round(best[3],2),a.size,int(w)));cut=True
  else:im=Image.open(io.BytesIO(base64.b64decode(r[4]))).convert('RGB')
  if cut:
    im=im.resize((448,448),Image.LANCZOS);c=seg.cut(im);o=Image.new('RGB',c.size,BG);o.paste(c,mask=c.split()[3]);b=io.BytesIO();o.resize((112,112),Image.LANCZOS).save(b,'WEBP',quality=76,method=6);r[4]=base64.b64encode(b.getvalue()).decode()
  O.append(r)
json.dump(O,open('f5.json','w'),ensure_ascii=False);print(len(O),log)
Z=[r for r in O if fixit(r)]+[r for r in O if r[2] in('Gil Vicente','Casa Pia','Arouca','Independiente',"Newell's Old Boys",'Rio Ave','Banfield') and not fixit(r)]
show(Z,'f5.png',20,88)
