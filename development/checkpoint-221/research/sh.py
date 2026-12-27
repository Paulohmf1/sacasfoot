import json,base64,io,sys
from PIL import Image,ImageDraw
c=json.load(open(sys.argv[1]));S=Image.new('RGB',(8*170,((len(c)+7)//8)*190),'#111');d=ImageDraw.Draw(S)
for i,r in enumerate(c):S.paste(Image.open(io.BytesIO(base64.b64decode(r[4]))).resize((165,165)),(i%8*170,i//8*190));d.text((i%8*170,i//8*190+168),f"{i} {r[1]}".encode('latin1','ignore').decode('latin1'),fill='yellow')
S.save(sys.argv[2])
