"""Troca cores fixas dos módulos do site/minigames por variáveis com a cor escura de reserva: no tema escuro nada muda;
no tema claro (html.mg140[data-tema=claro]) as variáveis assumem a paleta clara."""
import re
BG={'s1':['#151517','#141416','#1d1d21','#18181b','#17181b','#191919','#121315','#1a1a1c','#1b1b1f','#1c1c1f'],'s0':['#0f0f11','#101113','#0b0b0c','#101010'],'s3':['#26262b','#222226','#2a2a2f','#2e2e33','#34343a','#3a3a40','#262628','#222224','#202020'],'acbg':['#2a220a','#2a2410','#3a3215','#5c4d1c']}
TX={'tx':['#f4f4f5','#fafafa','#fff','#ffffff','#e4e4e7','#d4d4d8','#eee','#f0f0f2','#e6e6e8'],'mut':['#a1a1aa','#a3a3ab','#cfd0d4','#d9d9de'],'mut2':['#8e8e96','#86868f','#71717a','#8f98a6','#9fa1a6'],'act':['#ffc400'],'act2':['#fde68a'],'ok':['#86efac','#bbf7d0']}
LN={'line':['#2a2a2f','#222226','#3a3a40','#26262b','#34343a','#2e2e33','#3f3f46','#2c2c30','#424244','#333']}
def inv(m):return {h:k for k,v in m.items() for h in v}
IBG,ITX,ILN=inv(BG),inv(TX),inv(LN)
HEX=re.compile(r'#[0-9a-fA-F]{3,8}\b')
LOUD=re.compile(r'background(-color)?\s*:\s*(#ffc400|#ef4444|#ffda35|#22c55e|#16a34a|#f4f4f5|#fff\b|#e4e4e7|var\(--yellow\))',re.I)
def sub(val,table):
  return HEX.sub(lambda m:('var(--'+table[m.group(0).lower()]+','+m.group(0)+')') if m.group(0).lower() in table else m.group(0),val)
def block(body):
  loud=bool(LOUD.search(body))
  def decl(m):
    prop,val=m.group(1),m.group(2);p=prop.strip().lower()
    if p in('background','background-color'):return prop+':'+sub(val,IBG)
    if p=='color':return prop+':'+(val if loud else sub(val,ITX))
    if p.startswith('border') or p in('outline','box-shadow','stroke'):return prop+':'+sub(val,ILN)
    return m.group(0)
  return re.sub(r'([a-zA-Z-]+)\s*:\s*([^;{}]+)',decl,body)
def transform(css):
  return re.sub(r'\{([^{}]*)\}',lambda m:'{'+block(m.group(1))+'}',css)
if __name__=='__main__':
  t='.a{background:#151517;color:#f4f4f5;border:1px solid #2a2a2f}.b{background:#ffc400;color:#111}.c{color:#ffc400}'
  print(transform(t))
