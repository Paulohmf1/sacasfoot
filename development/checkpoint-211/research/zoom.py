import json,sys,io,re;sys.path.insert(0,'/tmp/t')
from PIL import Image,ImageDraw
from crop import dl
T=[('k_ned.2','Roda JC Kerkrade'),('k_ned.2','Almere City'),('k_ned.2','FC Eindhoven'),('k_fra.2','Dijon FCO'),('k_aus.1','Perth Glory FC'),('k_swe.1','IF Elfsborg'),('k_aus.1','Macarthur FC')]
im=Image.new('RGB',(14*120,len(T)*2*150),'#222');d=ImageDraw.Draw(im)
for y,(f,c) in enumerate(T):
  L=[r for r in json.load(open(f'/tmp/t/{f}.json')) if r[2]==c][:28]
  for i,r in enumerate(L):
    a=Image.open(dl(r[3])).convert('RGBA');b=Image.new('RGBA',a.size,(150,150,150,255));b.alpha_composite(a);a=b.convert('RGB');a.thumbnail((118,130))
    X=i%14*120;Y=(y*2+i//14)*150;im.paste(a,(X,Y+14));d.text((X,Y),f"{i} {(re.findall('20[12][0-9]/[0-9]+',r[3]) or ['?'])[0]}",fill='yellow')
im.save('/tmp/t/zoom.png')
