from pathlib import Path
import sys
d=Path(__file__).resolve().parent
base=Path(sys.argv[1]) if len(sys.argv)>1 else d.parent/'checkpoint066/output'
out=Path(sys.argv[2]) if len(sys.argv)>2 else d/'output'
def one(s,a,b):
 assert s.count(a)==1,(a[:120],s.count(a))
 return s.replace(a,b)
for rel in ['app/index.html','channel-preview/football/game.html','cs/app/index.html']:
 s=(base/rel).read_text()
 if not rel.startswith('cs/'):
  start=s.index('minute=function(quick){\n let m=fmData6')
  end=s.index('const stats5',start);c=s[start:end]
  c=one(c,"for(let x of a)m.used[x.id]=(m.used[x.id]||0)+(0.75+p.pace*.20+p.press*.14+(fm.style==='Ataque'?.19:0)+fmOrderFatigue53(m,x,i));","for(let x of a)m.used[x.id]=(m.used[x.id]||0)+fatigue067(m,x,i,p.pace,p.press);for(let x of b)m.used[x.id]=(m.used[x.id]||0)+fatigue067(m,x,j,1,mode);")
  a=c.index(' const team=s=>s===i?a:b, rate=');b=c.index('\n let restart',a)
  c=c[:a]+" const team=s=>(s===i?a:b).filter(x=>!m.red.includes(x.id)&&!m.hurt.includes(x.id)), rate=(s,r,k=0)=>rate067(m,team(s),s,r,k);"+c[b:]
  # Use the side's assigned match role for the selection of actions.
  c=c.replace('[x.cover||x.role],null,positions)','[matchRole067(m,x,s)],null,positions)').replace('[x.cover||x.role],from059,positions)','[matchRole067(m,x,s)],from059,positions)').replace("defending.filter(x=>(x.cover||x.role)!=='GOL')","defending.filter(x=>matchRole067(m,x,o)!=='GOL')").replace('[x.cover||x.role],lookup(s,receiver','[matchRole067(m,x,o)],lookup(s,receiver').replace("defending.find(x=>(x.cover||x.role)==='GOL')","defending.find(x=>matchRole067(m,x,o)==='GOL')").replace("(receiver?.cover||receiver?.role||attacker.role)!=='GOL'","matchRole067(m,receiver||attacker,s)!=='GOL'")
  c=one(c,"-(ownBall?Math.min(.025,Math.max(0,(m.pattern7?.[p.width]??0)-1)*.008):0)","")
  s=s[:start]+c+s[end:]
  s=one(s,"if(!m.ai)m.ai=aiXI40(rival());ctx40(m)","if(!m.ai)m.ai=opponentXI067(m);ctx40(m)")
  s=one(s,"if(opp)m.ai=aiXI40(opp);return m","if(opp)m.ai=opponentXI067(m,opp);return m")
  s=one(s,"b=m.ai||[],d={},put=","b=(m.ai||[]).filter(p=>!m.red.includes(p.id)&&!m.hurt.includes(p.id)),d={},put=")
  s=one(s,"let a=team.filter(v=>(v.cover||v.role)===role);return a.map","let a=team.filter(v=>matchRole067(m,v,s)===role&&!m.red.includes(v.id)&&!m.hurt.includes(v.id));return a.map")
  s=one(s,"-(ownSide?p.press===2?0:4:3)","-((ownSide?p.press:m.mode)===2?0:4)")
  s=one(s,"let desired=pressure>0?2:pressure<0?0:(m.scout7.mid>m.scout7.attack?1:2)","let desired=pressure>0?2:pressure<0?0:1")
  s=one(s,"for(let p of liveTeam()){let res=attrs22(p).a.RES;m.used[p.id]=Math.max(0,(m.used[p.id]||0)-(res-70)*.008)}","for(const p of []){}")
  # kickoff belongs to home, not the user
  s=one(s,"m.ball6??=m.side","m.ball6??=0")
  s=one(s,"const initialManager12=",(d/'modules/football.js').read_text()+'\nconst initialManager12=')
 if rel!='channel-preview/football/game.html':
  s=s.replace('x.rosters.length<=ES_CURRENT26[x.mode].length', "x.rosters.length<=(x.mode==='cs'?100:ES_CURRENT26[x.mode].length)")
  # Replace 0.65 explanatory text and entry announcement with variable field size.
  s=s.replace("16 equipes, fase suíça e playoffs MD3. Você é o ","'+(T.regional067?T.ids.length+' equipes, liga de acesso MD3. Você é o ':'16 equipes, fase suíça e playoffs MD3. Você é o ')+'")
  s=s.replace("d.field.length+' equipes · '+(d.cross?'chave mista para completar 16 vagas':'chave regional')","d.field.length+' equipes · '+(d.cross?'chave mista':'chave regional')")
  s=one(s,"const initialManager12=",(d/'modules/cs.js').read_text()+'\nconst initialManager12=')
 s=s.replace('</head>','<style>'+ (d/'modules/style.css').read_text()+'</style></head>',1).replace('0.66.0','0.67.0')
 p=out/rel;p.parent.mkdir(parents=True,exist_ok=True);p.write_text(s)
