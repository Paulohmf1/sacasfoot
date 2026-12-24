"""0.86 — identidade preto/branco/amarelo: troca os azuis-marinho dos painéis por cinzas neutros de mesma luminosidade."""
import re
NAVY=['#132a40','#23415f','#2a4a6a','#0f1f2f','#0b1622','#0d1b2a','#24384c','#0f2234','#1d3349','#1d3550','#2e4a66','#16324e','#111a24','#13263a','#173352','#0f2235','#16263a','#2a4562','#10253a','#1b3550','#16293b','#0d1b29','#2a3a4c','#132a40','#1b2a3a','#152b42']
TEXT={'#9fb6c9':'#a3a3ab','#7f98ad':'#86868f','#cfe0ee':'#d9d9de','#dbe7f1':'#e4e4e8','#e8f0f6':'#f0f0f2','#9fc3e0':'#cacad0','#bac6d3':'#c2c2c8'}
def gray(h):
  r,g,b=(int(h[i:i+2],16) for i in (1,3,5));y=round(.2126*r+.7152*g+.0722*b*1.0)
  y=max(12,min(255,round(y*0.92+2)));return '#%02x%02x%02x'%(y,y,min(255,y+2))
MAP={h:gray(h) for h in NAVY};MAP.update(TEXT)
def recolor(s):
  return re.sub(r'#[0-9a-fA-F]{6}\b',lambda m:MAP.get(m.group(0).lower(),m.group(0)),s)
if __name__=='__main__':
  for k,v in MAP.items():print(k,'->',v)
