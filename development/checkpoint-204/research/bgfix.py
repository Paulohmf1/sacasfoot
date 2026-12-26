import sys,json;sys.path.insert(0,'/tmp/t')
import crop;from crop import *
import seg
A=json.load(open('new.json'));N=[]
for r in A:
  if r[2] in('RB Bragantino','Internacional','Corinthians','Náutico'):
    im=Image.open(io.BytesIO(base64.b64decode(r[4]))).convert('RGB').resize((448,448),Image.LANCZOS);c=seg.cut(im);o=Image.new('RGB',c.size,(38,40,47));o.paste(c,mask=c.split()[3]);b=io.BytesIO();o.resize((112,112),Image.LANCZOS).save(b,'WEBP',quality=80,method=6);r[4]=base64.b64encode(b.getvalue()).decode();N.append(r)
json.dump(A,open('new2.json','w'),ensure_ascii=False);show(N,'bg.png',14,110)
json.dump({r[0]:r[4] for r in A},open('/home/claude/paulohmf1/w160/development/checkpoint-204/photos204.json','w'),separators=(',',':'))
