from pathlib import Path
import re, hashlib, sys
base=Path(__file__).parent
src=Path(sys.argv[1]).resolve() if len(sys.argv)>1 else base.parent/'checkpoint054/output'
out=Path(sys.argv[2]).resolve() if len(sys.argv)>2 else base/'output'
files=['app/index.html','cs/app/index.html','channel-preview/football/game.html']
for file in files:
 s=(src/file).read_text()
 def rep(a,b,n=1):
  global s
  if s.count(a)!=n: raise ValueError((file,a[:150],s.count(a),n))
  s=s.replace(a,b)
 # Close controls first, independent of all image or animation initialization.
 rep('  preparePortraits54(root,e);\n','')
 rep('document.addEventListener(\'keydown\',a.keys);root.querySelector(\'[data-s52=skip]\').focus();draw();a.frame=requestAnimationFrame(tick);return true;',"""document.addEventListener('keydown',a.keys);root.querySelector('[data-s52=skip]').focus();
  root.addEventListener('click',event=>{if(event.target===root)close()});
  try{preparePortraits54(root,e)}catch(error){console.warn('Fotos da cena indisponíveis',error)}
  try{draw();a.frame=requestAnimationFrame(tick)}catch(error){console.warn('Cena indisponível',error);close();return false}return true;""")
 rep('if(a.t>=DURATION)a.playing=false;draw();a.frame=requestAnimationFrame(tick)',"if(a.t>=DURATION){a.playing=false;if(!manual){close();return}}try{draw();a.frame=requestAnimationFrame(tick)}catch(error){console.warn('Cena interrompida',error);close()}")
 rep('e.players.map(p=>','(e.players||[]).map(p=>')
 # Do not interrupt the flow of the CS round; plans are still selected before the round.
 old="""  if(elapsed===8||elapsed===35&&!planted||planted&&!v.postDecision53&&m.alive[0]>0){
   if(planted)v.postDecision53=true;
   m.window=true;esFollow=()=>{m.window=false;esFollow=null;esDraw();advance()};
   esDraw();esTimer=setTimeout(esFollow,Math.max(3200,6500/d.speed));return;
  }"""
 if old in s: rep(old,"  // 0.54.1: no forced mid-round prompts; the simulation continues uninterrupted.")
 # Actual active youth design had dropped the upload even though the target handler existed.
 rep('canTrial=w.trial!==stamp&&a.length<12&&fm.cash>=3&&fm.round!==38','canTrial=w.trial!==stamp&&a.length<12&&fm.round!==38')
 rep("Peneira · '+money27(3)+", "Peneira · sem taxa'+")
 rep("+'<button '+(own().length>=30||fm.round===38?'disabled':'')+' onclick=\"promote13('+p.id+')\">Promover ao profissional", "+'<details><summary>Foto PNG do atleta</summary>'+imageSlot8('fm-youth-p-'+p.id,'Foto do atleta',p.photo8,'setSavedImage8',p.name,true)+'</details><button '+(own().length>=30||fm.round===38?'disabled':'')+' onclick=\"promote13('+p.id+')\">Promover ao profissional")
 # Specific row structure avoids photo dimensions destroying player identification.
 rep('<div class="contract-list7">\'+a.map(p=>\'<div class="fixture">','<div class="contract-list7">\'+a.map(p=>\'<div class="contract541">')
 # Keep money models truthful pending monthly migration. Currency & label clarify old model.
 s=s.replace('Folha / rodada','Salários do elenco por rodada (modelo atual)').replace('Folha/rodada','Salários do elenco por rodada').replace('Saldo fixo/rodada','Receita fixa menos salários por rodada').replace('Saldo fixo','Receita fixa menos salários').replace('Dado de Craques','Seleção dos Sonhos').replace("'<em>Copa '+(new Date().getFullYear())+'</em>", "'<em>Elenco da base atual</em>")
 s=s.replace("<em>Copa '+(new Date().getFullYear())+'</em>","<em>Elenco da base atual</em>")
 # Fix broken formation rollback when already drafting.
 rep("let old=s.filled;s[k]=v;", "let old=s.filled,previous=s[k];s[k]=v;")
 rep("s[k]=k==='form'?s.form:s.style;", "s[k]=previous;")
 rep("const initialManager12=", (base/'modules/hotfix.js').read_text()+"\nconst initialManager12=")
 rep("</head>", "<style>"+(base/'modules/hotfix.css').read_text()+"</style></head>")
 p=out/file;p.parent.mkdir(parents=True,exist_ok=True);p.write_text(s)
 print(file,hashlib.sha256(p.read_bytes()).hexdigest(),p.stat().st_size)
