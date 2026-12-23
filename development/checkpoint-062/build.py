from pathlib import Path
import json,sys
root=Path(__file__).resolve().parent
base=Path(sys.argv[1]) if len(sys.argv)>1 else root.parent/'checkpoint061/output'
out=Path(sys.argv[2]) if len(sys.argv)>2 else root/'output'
def one(s,a,b):
 assert s.count(a)==1,(a[:140],s.count(a))
 return s.replace(a,b)
for rel in ['app/index.html','channel-preview/football/game.html']:
 s=(base/rel).read_text()
 # Use the latest actual pre-match renderer; previous implementations remain for historical compatibility.
 start=s.index('renderPrep057=function(){',s.index('function prepFocus058'))
 end=s.index('/* Compact/visual',start)
 code=s[start:end]
 code=one(code,"options([[1,'Uniforme 1'],[2,'Uniforme 2']],a.kits[k])","kitOptions062(team,a.kits[k])")
 code=one(code,"+'</select></div>';","+'</select>'+kitSource062(team,a.kits[k])+'</div>';")
 code=one(code,"pool.slice().sort(","pool.filter(p=>!a.line.includes(p.id)).sort(")
 code=one(code,"+'<small>'+(a.line.includes(p.id)?'XI':'Banco')+'</small></button>'","+'</button>'") if "+'<small>'+(a.line.includes(p.id)?'XI':'Banco')+'</small></button>'" in code else code.replace("+'</strong><small>'+(a.line.includes(p.id)?'XI':'Banco')+'</small></button>'","+'</strong></button>'")
 code=one(code,'Toque em um nome ou arraste para o campo.','Reservas disponíveis. Toque ou arraste para substituir; arraste titulares pelo campo para trocar posições.')
 a=code.index("+'<details><summary>Personalizar uniforme 2") if "+'<details><summary>Personalizar uniforme 2" in code else -1
 # literal details appended after board section, replace exactly the entire old markup fragment
 import re
 code,n=re.subn(r"\+'<details><summary>Personalizar uniforme 2.*?</details><footer>",r"+matchKitEditor062(me)+'<footer>",code,count=1)
 if n==0:
  code,n=re.subn(r"</section></div><details><summary>Personalizar uniforme 2.*?</details><footer>",r"</section></div>'+matchKitEditor062(me)+'<footer>",code,count=1)
 assert n==1
 s=s[:start]+code+s[end:]
 # text, not emoji icons. Remove competition decorative emoji as well.
 s=one(s,"'<span>'+(TI24[o]||'')+'</span>'+esc(o)","esc(o)") if "'<span>'+(TI24[o]||'')+'</span>'+esc(o)" in s else s.replace("'><span>'+(TI24[o]||'')+'</span>'+esc(o)", "'>'+esc(o)")
 s=one(s,"class=\"gr27 '+(i<2&&comp.md>0?'q':'')+(n===me?' me':'')+'\">'+crest27(n)+'<span>'+esc(n)","class=\"gr27 '+(i<2&&comp.md>0?'q':'')+'\">'+clubMark062(n)+'<span class=\"clubname62\">'+esc(n)")
 s=one(s,"+crest27(n)+'<span>'+esc(n)","+clubMark062(n)+'<span class=\"clubname62\">'+esc(n)")
 s=s.replace("+v.icon+' '+v.name","+v.name").replace("+C.icon+' '+C.name","+C.name").replace('🌍 Mundial','Mundial').replace("'🏆 '+esc(r.champion","esc(r.champion")
 s=one(s,"duration=Math.max(580,1500/Math.sqrt(speed||1))","duration=4200")
 # More original shirt patterns, never represented as real designs; only verified reference palette gets used in actual games.
 anchor="else if(k.model==='gola')pat="
 idx=s.index(anchor)
 s=s[:idx]+'''else if(k.model==='peito')pat='<rect x="0" y="39" width="120" height="20" fill="'+k.c2+'"/>';
 else if(k.model==='v')pat='<path d="M15 25L60 59 105 25 112 40 60 78 8 40Z" fill="'+k.c2+'"/>';
 else if(k.model==='mangas')pat='<path d="M0 0H34V120H0ZM86 0H120V120H86Z" fill="'+k.c2+'"/>';
 else if(k.model==='duasfaixas')pat='<rect x="51" width="5" height="120" fill="'+k.c2+'"/><rect x="64" width="5" height="120" fill="'+(k.c3||k.c2)+'"/>';
 else if(k.model==='central')pat='<rect x="46" y="0" width="28" height="120" fill="'+k.c2+'"/>';
 else if(k.model==='pinstripe')pat=Array.from({length:11},(_,i)=>'<rect x="'+(i*12)+'" width="2" height="120" fill="'+k.c2+'"/>').join('');
 else if(k.model==='ombros')pat='<path d="M12 12H108V30H12ZM29 35H36V120H29ZM84 35H91V120H84Z" fill="'+k.c2+'"/>';
 '''+s[idx:]
 s=one(s,"(k.model==='lisa'?k.c2:'#ffffffaa')","(k.c3|| (k.model==='lisa'?k.c2:'#ffffffaa'))")
 js='const KITS_REAL062='+json.dumps(json.loads((root/'modules/kits.json').read_text()),ensure_ascii=False,separators=(',',':'))+';\n'+(root/'modules/football.js').read_text()
 # Append before manager startup; functions are complete and no existing state reset.
 s=one(s,'const initialManager12=',js+'\nconst initialManager12=')
 # last style wins; dialog inherits later legacy rules, override via specificity
 s=s.replace('</head>','<style>'+ (root/'modules/style.css').read_text()+'</style></head>',1)
 s=s.replace('0.61.0','0.62.0')
 p=out/rel;p.parent.mkdir(parents=True,exist_ok=True);p.write_text(s);print(rel,p.stat().st_size)
