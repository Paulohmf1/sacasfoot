from pathlib import Path
import sys
d=Path(__file__).resolve().parent
base=Path(sys.argv[1]) if len(sys.argv)>1 else d.parent/'checkpoint062/output'
out=Path(sys.argv[2]) if len(sys.argv)>2 else d/'output'
def one(s,a,b):
 assert s.count(a)==1,(a[:100],s.count(a))
 return s.replace(a,b)
for rel in ['app/index.html','channel-preview/football/game.html']:
 s=(base/rel).read_text()
 # avoid accessing a world history array as a continental competition
 s=one(s,"let status=comp.champion?'Campeão: '","let status=contTab27==='world'?'':comp.champion?'Campeão: '") 
 s=one(s,"function contPanel27(){let c=cont27();","function contPanel27(){if(fm.cupTab063&&['lib','sula','world'].includes(fm.cupTab063))contTab27=fm.cupTab063;let c=cont27();")
 s=one(s,"contTab27=\\'\"+k+","contTab27=\\'\"+k+") if False else s
 s=s.replace("contTab27=\\''+k+'\\';fmDraw()","fm.cupTab063=contTab27=\\''+k+'\\';fmSave();fmDraw()").replace("contTab27=\\'world\\';fmDraw()","fm.cupTab063=contTab27=\\'world\\';fmSave();fmDraw()")
 # use actual custom coordinates for the spatial event model, before movement and order modifiers
 s=one(s,"let base=[10,29,52,74][k],x=s===0?base:100-base;let posY=50+(((i+1)*100/(a.length+1))-50)*([.77,1,1.18][width]);","let anchor=ownSide?fm.pos30?.[v.id]:null,base=anchor?100-anchor.y:[10,29,52,74][k],x=s===0?base:100-base;let posY=50+((anchor?(s===0?anchor.x:100-anchor.x):(i+1)*100/(a.length+1))-50)*([.77,1,1.18][width]);")
 # prior snapshots must use the actual slot positions rather than preset reconstruction
 s=one(s,"fm.pos30=Object.fromEntries(formationSlots056(a.formation).map((s,i)=>[a.line[i],{x:s.x,y:s.y}]));apply30();fm.pre057=","fm.pos30=Object.fromEntries(prepSlots063(a).map((s,i)=>[a.line[i],{...s}]));fm.manual30=true;fm.custom063=!!a.custom063;fm.orders063={...a.orders};fm.mark063=a.mark063??1;apply30();fm.pre057=")
 # render preparation based on editable draft; use two selectors and clickable empty pitch
 start=s.index('renderPrep057=function(){',s.index('function prepFocus058'))
 end=s.index('/* Compact/visual',start)
 p=s[start:end]
 p=one(p,'S=formationSlots056(a.formation)','S=prepSlots063(a)')
 p=one(p,"const form='<label>Formação<select onchange=\"prepForm057(this.value)\">'+options(Object.keys(SHAPE056).map(x=>[x,x]),a.formation)+'</select></label>';","const form=formationControls063(a.formation,'prep');")
 p=one(p,"<div class=\"pitch058\"><i","<div class=\"pitch058\" onclick=\"prepEmpty063(event)\" ondragover=\"event.preventDefault()\" ondrop=\"prepEmpty063(event)\"><i")
 p=one(p,"+pitch+'</div></div><section","+pitch+'</div>'+presetPanel063(true)+'</div><section")
 p=one(p,"Reservas disponíveis. Toque ou arraste para substituir; arraste titulares pelo campo para trocar posições.","Toque num titular e depois num espaço livre para reposicionar. Arraste sobre outro titular para trocar; escolha uma reserva para substituir.")
 p=one(p,"<label>Estilo<select onchange=\"PRE057.style=this.value\">'+options(['Defesa','Equilíbrio','Ataque'].map(x=>[x,x]),a.style)","<label>Estilo<select onchange=\"prepStyle063(this.value)\">'+options(['Defesa','Equilíbrio','Ataque','Contra-ataque','Toque de bola'].map(x=>[x,x]),a.tactic19||a.style)")
 p=one(p,"['press','Pressão',['Baixa','Moderada','Alta']]","['press','Pressão / marcação',['Leve','Normal','Pesada']]")
 s=s[:start]+p+s[end:]
 # Avoid one drop bubbling into pitch background
 s=one(s,"function prepDrop058(e,i){e.preventDefault();","function prepDrop058(e,i){e.preventDefault();e.stopPropagation();")
 # Correct move of pointer when dragging from touch
 s=one(s,"if(pt&&inA){P[a]={x:clamp(Math.round(pt.x),6,94),y:clamp(Math.round(pt.y),5,95)};","if(pt&&inA){P[a]={x:clamp(Math.round(pt.x),6,94),y:clamp(Math.round(pt.y),5,95)};") # wrapped below
 s=one(s,'const initialManager12=',(d/'modules/football.js').read_text()+'\nconst initialManager12=')
 s=s.replace('</head>','<style>'+ (d/'modules/style.css').read_text()+'</style></head>',1).replace('0.62.0','0.63.0')
 p=out/rel;p.parent.mkdir(parents=True,exist_ok=True);p.write_text(s);print(rel,p.stat().st_size)
