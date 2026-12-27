"""recrop.py <c.json> <Nome completo;...> → refaz pelo topo da foto, devolve lista p/ pack"""
import json,sys,io,base64;sys.path.insert(0,'/tmp/t')
import crop;from crop import *
import seg;crop.USESEG=1
O=[];S=Image.new('RGB',(900,112));N=set(sys.argv[2].split(';'))
for r in json.load(open(sys.argv[1])):
  if r[1] not in N:continue
  a=Image.open(dl(r[3])).convert('RGBA');b=Image.new('RGBA',a.size,(150,150,150,255));b.alpha_composite(a);a=b.convert('RGB');s=a.crop((0,0,a.width,int(a.height*.3)));q=s.height//3
  p=Image.new('RGB',(s.width,s.height+q),(150,150,150));p.paste(s,(0,q));F=[x for x in seg.faces(p) if x[3]>.6]
  if not F:print('nada',r[1]);continue
  cx,cy,w=max(F,key=lambda x:x[2])[:3];cy-=q;L=int(w*2.24);im=Image.new('RGB',(L,L),(150,150,150));im.paste(a,(int(L/2-cx),int(L*.47-cy)));im=im.resize((448,448),Image.LANCZOS);c=seg.cut(im);o=Image.new('RGB',c.size,(38,40,47));o.paste(c,mask=c.split()[3]);o=o.resize((112,112),Image.LANCZOS);bb=io.BytesIO();o.save(bb,'WEBP',quality=74);S.paste(o,(len(O)*114,0));print(r[1]);O.append(r[:4]+[base64.b64encode(bb.getvalue()).decode(),''])
json.dump(O,open('/tmp/t/y_out.json','w'));S.save('/tmp/t/y.png')
