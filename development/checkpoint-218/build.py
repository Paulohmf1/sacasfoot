"""Uso: build.py <html base> <saída> <versão antiga> <versão nova>
Camisas nas cores do clube quando a textura do Commons não chega, e terceira camisa de quem não tem textura. [modelo,cor1,cor2] por camisa; None = regra geral."""
from pathlib import Path
import sys,json
src,out,old,V=sys.argv[1:5];s=Path(src).read_text()
def sub(a,b,n=1):
  global s
  assert s.count(a)==n,(s.count(a),a[:90]);s=s.replace(a,b)
B,W='#111113','#ffffff'
K={
# Séries A e B: terceiras camisas lançadas pelos clubes (2025/2026)
'Santa Cruz':[('horizontal',B,'#d3202a'),None,('lisa',B,'#c9a24a')],'CRB':[None,None,('vertical',W,'#d8141c')],'Ceará':[None,('peito',W,B),('lisa','#151517',W)],
'Cuiabá':[('horizontal','#ffd800','#0f7a3d'),('lisa',W,'#0f7a3d'),('lisa','#0f7a3d','#ffd800')],'Botafogo-SP':[None,None,('lisa',B,'#b9bec6')],'Criciúma':[None,None,('gola','#ffd100',B)],
'Fortaleza':[None,None,('lisa','#14204a','#6fb7e9')],'Náutico':[None,None,('horizontal',W,'#d8141c')],
# sem terceira divulgada: cores do clube
'Novorizontino':[None,None,('gola',W,B)],'Vitória':[None,None,('gola','#c8141d',B)],'Ferroviária':[('lisa','#5b1a33',W),('lisa',W,'#5b1a33'),('peito','#5b1a33',W)],
'Maringá':[('lisa','#101013',W),None,None],'Inter de Limeira':[('vertical',W,B),None,None],
# Série C
'América-MG':[None,None,('horizontal','#0b6b35',B)],'Botafogo-PB':[('vertical',W,B),('lisa',W,'#c8141d'),('lisa',B,'#c8141d')],'Brusque':[('peito','#ffd400','#c8141d'),('lisa',W,'#0b7a3b'),('lisa','#0b7a3b','#ffd400')],
'Floresta':[('lisa','#0f8a3c',W),('lisa',W,'#0f8a3c'),('peito','#0b5f2b',W)],'Paysandu':[('vertical','#58b8ea',W),None,None],'Ypiranga-RS':[('vertical','#ffd800','#0f7a3d'),('lisa',W,'#0f7a3d'),None],
'Guarani':[None,None,('peito','#014a27',W)],'Figueirense':[('vertical',W,B),None,None],'Maranhão':[('lisa','#1440b0','#d8141c'),('lisa',W,'#1440b0'),('lisa','#d8141c','#1440b0')],
'Amazonas':[('lisa','#ffd100',B),('lisa',W,'#d9a800'),('lisa',B,'#ffd100')],'Caxias':[('lisa','#7a1233','#1f4fa8'),None,None],'Ituano':[None,None,('lisa',B,'#e30613')],'Volta Redonda':[('lisa','#ffe600',B),None,None],
'Barra':[('lisa','#1f55c9',W),None,None],'Anápolis':[('pinstripe',B,'#d8141c'),('lisa',W,'#d8141c'),('lisa','#d8141c',B)],'Uberlândia':[('lisa','#0b5f2b',W),('lisa',W,'#0b5f2b'),('vertical',W,'#0b5f2b')],'ASA':[('vertical',B,W),None,None],
# Série D
'Gama':[('lisa','#0b6b3a',W),None,None],'ABC':[('vertical',W,B),('lisa',B,W),('gola',W,B)],'Goiatuba':[('lisa','#1c2fa0',W),('lisa',W,'#1c2fa0'),('peito','#101c60',W)],'Nacional-AM':[('lisa','#173f7e',W),('lisa',W,'#173f7e'),('lisa','#d8141c',W)],
'Confiança':[('lisa','#1b6db5',W),('lisa',W,'#1b6db5'),('peito','#123a66',W)],'Itabaiana':[('lisa','#1f3f9e','#d8141c'),('lisa',W,'#1f3f9e'),('lisa','#d8141c',W)],'CSA':[('lisa','#1a3fb5',W),('lisa',W,'#1a3fb5'),('vertical','#1a3fb5',W)],
'São José-RS':[('lisa','#1b2d78',W),None,None],'Retrô':[('lisa','#ffd400','#16216a'),('lisa','#16216a','#ffd400'),('lisa',W,'#16216a')],'Tombense':[('gola',W,'#d8141c'),('lisa','#d8141c',W),('vertical','#d8141c',W)],
'Manaus':[('lisa','#0b7a3b',W),('lisa',W,'#0b7a3b'),('vertical',B,'#0b7a3b')],'Brasiliense':[('lisa','#ffd000','#0b7a3b'),('lisa',W,'#d9a800'),('lisa',B,'#ffd000')],'Ceilândia':[('vertical',W,B),('lisa',W,B),('lisa',B,W)],
'Capital-DF':[('lisa',B,'#4aa8dc'),('lisa',W,'#4aa8dc'),('lisa','#4aa8dc',B)],'Mixto':[('vertical',W,B),('lisa',B,W),('gola',W,B)],'Operário-MT':[('vertical','#0b7a3b','#d8141c'),None,('peito',W,'#0b7a3b')],
'Brasil de Pelotas':[('vertical','#c8141d',B),('lisa',W,'#c8141d'),None],'Azuriz':[('lisa','#1b3a8c','#f0b35a'),('lisa','#101c55','#f0b35a'),('lisa',W,'#1b3a8c')],'Humaitá':[('lisa','#7a1020',W),('lisa',W,'#7a1020'),('lisa','#1f8a48',W)],
'São Raimundo-RR':[('lisa','#1440b0',W),('lisa',W,'#1440b0'),('peito','#0d2a75',W)]}
def j(x):return x and {'model':x[0],'c1':x[1],'c2':x[2],'own150':1}
T=json.dumps({c:[j(x) for x in v] for c,v in K.items()},ensure_ascii=False,separators=(',',':'))
i=s.index("(i===0?{'Maringá':");k=s.index('||{model:',i);assert k-i<500;s=s[:i]+'(i===0?m[0]:null)'+s[k:]
sub("const fb=o[i]||(i===0?m[0]:null)","const fb=(!w&&F218[t.name]?.[i])||o[i]||(i===0?m[0]:null)")
sub("R[2]=o[2]||third(R[0].c1,R[1].c1)","R[2]=(!w&&F218[t.name]?.[2])||o[2]||third(R[0].c1,R[1].c1)")
sub("const cache={};\n/* homônimos","const F218="+T+";\nconst cache={};\n/* homônimos")
# fim da terceira camisa cinza: preto/branco vira camisa escura com faixa clara no peito
sub("function third(a,b){const w=lum(a)>150,z=lum(b)>150;return ","function third(a,b){const w=lum(a)>150,z=lum(b)>150;if((lum(a)<60||lum(b)<60)&&(w||z)&&!(w&&z))return {model:'peito',c1:w?b:a,c2:w?a:b,own150:1};return ")
for p in ['content="%s"','Tá de Sacas · %s','"version":"%s"','Versão %s ·']:s=s.replace(p%old,p%V)
assert 'sacas-versao" content="'+V+'"' in s
o=Path(out);o.parent.mkdir(parents=True,exist_ok=True);o.write_text(s);print(o,len(s))
