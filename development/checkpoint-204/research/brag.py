import sys,json,glob;sys.path.insert(0,'/tmp/t')
import crop;from crop import *
import seg;crop.USESEG=1
D='/tmp/claude-tool-results/0be7733e-3b5b-5764-a2b2-6d3319fa2a07/mcp-remote-browser-blob-';ID={'Cleiton':'239368','Tiago Volpi':'145092','Fabrício':'287767','Guzmán Rodríguez':'302225','Eduardo Santos':'296900','Vanderlan':'307933','Fabinho':'307934','Gabriel':'171993','Ramires':'279941','Ignacio Sosa':'317370','Rodriguinho':'339001','Gustavinho':'357358','Fernando':'267902','Bruno Gonçalves':'319950'}
op=lambda k:Image.open(glob.glob(D+k+'*')[0]).convert('RGB');O=[]
def put(n,im,bg):
  b=io.BytesIO();im.resize((112,112),Image.LANCZOS).save(b,'WEBP',quality=74,method=6);O.append([ID[n],n,'RB Bragantino','site',base64.b64encode(b.getvalue()).decode(),1])
for n,k in {'Gustavinho':'1798270933274-1d6ubv','Guzmán Rodríguez':'1798270933275-iohzl9','Eduardo Santos':'1798270933275-b9norn','Tiago Volpi':'1798270933275-s7lscb','Fabrício':'1798270933275-dald90','Fernando':'1798270933276-k5w5bt'}.items():
  im=op(k);a=np.array(im);yy,xx=np.mgrid[:a.shape[0],:a.shape[1]];a[(yy-831)**2+(xx-475)**2>139**2]=(244,244,244);im=Image.fromarray(a);F=[f for f in seg.faces(im.crop((330,690,620,980))) if f[3]>.5];cx=330+F[0][0] if F else 475
  L=126;put(n,im.crop((int(cx-L/2),692,int(cx+L/2),692+L)),0)
def big(n,k,x0,x1,yo=0):
  im=op(k);c=im.crop((x0,yo,x1,yo+328));F=[f for f in seg.faces(c) if f[3]>.5];f=max(F,key=lambda f:f[2]);w=f[2]*2.15;cx,cy=f[0],f[1];t=max(0,cy-w*.47);put(n,c.crop((int(cx-w/2),int(t),int(cx+w/2),int(t+w))),0)
big('Cleiton','1798270921906-ln1wk6',64,406);big('Vanderlan','1798270921906-8bxenl',64,406)
for n,x in (('Fabinho',64),('Gabriel',430),('Ramires',796),('Ignacio Sosa',1162)):big(n,'1798270921907-bixigq',x,x+342)
for n,x in (('Bruno Gonçalves',172),('Rodriguinho',470)):big(n,'1798270921907-q9be8r',x,x+279,209)
json.dump(O,open('brag.json','w'));show(O,'brag.png',14,110)
