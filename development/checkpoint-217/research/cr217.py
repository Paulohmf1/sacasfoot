import re,base64,io,json
from PIL import Image,ImageDraw
s=open('game.html').read();o={}
i=s.index('"Maringá":"UklGR');b=re.match(r'"Maringá":"([^"]+)"',s[i:])[1];m=Image.open(io.BytesIO(base64.b64decode(b))).convert('RGBA');print(m.size,s[i-120:i])
print(s[s.rfind('={',0,i)-60:s.rfind('={',0,i)+40])
def W(a):x=io.BytesIO();a.save(x,'WEBP',quality=88,method=6);return base64.b64encode(x.getvalue()).decode()
Z=4;c=Image.new('RGBA',(80*Z,80*Z),(0,0,0,0));ImageDraw.Draw(c).ellipse((0,0,80*Z-1,80*Z-1),fill=(20,20,22,255));c=c.resize((80,80),Image.LANCZOS)
h=60;q=m.resize((round(m.width*h/m.height),h),Image.LANCZOS);c.alpha_composite(q,((80-q.width)//2,10));o['Maringá']=W(c)
for n,f in(('Nacional-AM','lg17325'),('Ypiranga-RS','lg4935')):
  a=Image.open(f'/tmp/t/{f}.png').convert('RGBA');a=a.crop(a.getbbox());a.thumbnail((80,80),Image.LANCZOS);o[n]=W(a)
json.dump(o,open('/home/claude/paulohmf1/w160/development/checkpoint-217/escudos217.json','w'),ensure_ascii=False)
S=Image.new('RGB',(400,100),'white')
for k,x in enumerate([m]+[Image.open(io.BytesIO(base64.b64decode(v))).convert('RGBA') for v in o.values()]):S.paste(x,(k*100+5,5),x)
S.resize((1200,300)).save('/tmp/t/lgs.png')
