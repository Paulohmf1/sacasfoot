"""Checkpoint 0.71.0 — CS Manager. Aplica sobre os HTMLs do repositório (hub 0.70 e CS 0.68)."""
from pathlib import Path
import sys
d=Path(__file__).resolve().parent
base=Path(sys.argv[1]) if len(sys.argv)>1 else d.parents[1]
out=Path(sys.argv[2]) if len(sys.argv)>2 else d/'output'
js=(d/'modules/cs071.js').read_text()
def rep(s,a,b,n=1):
  assert s.count(a)==n,(a[:70],s.count(a));return s.replace(a,b)
for rel,old in [('app/index.html','0.70.0'),('cs/app/index.html','0.68.0')]:
  s=(base/rel).read_text();assert 'const CS071=' not in s
  # Ritmo: deslocamento e as decisões que estimam tempo de rota usam a mesma velocidade.
  s=rep(s,"let steps=Math.round((10+i%3)/grid.S);","let steps=Math.round((10+i%3)*CS071.speed/grid.S);")
  s=rep(s,"const travel=routeTicks059(grid,cells[def*5+i],bomb,Math.round((10+i%3)/grid.S));","const travel=routeTicks059(grid,cells[def*5+i],bomb,Math.round((10+i%3)*CS071.speed/grid.S));")
  s=rep(s,"if(cursor===alt&&count/Math.max(1,Math.round(10/grid.S))+12<v.time","if(cursor===alt&&count/Math.max(1,Math.round(10*CS071.speed/grid.S))+12<v.time")
  # Duelos: quem segura a posição tem vantagem (defesa antes do plant, ataque no pós-plant).
  s=rep(s,"const odds=clamp(.5+(individual6(own[i])-individual6(op[j]))*.012","const odds=clamp(.5+((planted?atk:def)===0?CS071.hold:-CS071.hold)+(individual6(own[i])-individual6(op[j]))*.012")
  # Recompensa por abate conforme a arma.
  s=rep(s,"m.dead[o].push(j);m.alive[o]--;rk[s][i]++;","m.dead[o].push(j);m.alive[o]--;rk[s][i]++;rw071[s][i]+=killReward071(d,s,i,type071);")
  s=rep(s,"function kill(s,i,j){","let rw071=matrix10(0),type071='';\n function kill(s,i,j){")
  s=rep(s,"  const o=1-s;d.hp[o][j]=Math.max(0,d.hp[o][j]-damage);","  const o=1-s;type071=type;d.hp[o][j]=Math.max(0,d.hp[o][j]-damage);")
  s=rep(s,"planted=true;v.carrier=-1;v.fuse=40;","planted=true;rw071[atk][carrier]+=CS071.plantSelf;v.carrier=-1;v.fuse=40;")
  s=rep(s,"addEvent10(m,def,defuser,'objective',50,target,unitName10(def,defuser)+' · desarme');","rw071[def][defuser]+=CS071.defuseSelf;addEvent10(m,def,defuser,'objective',50,target,unitName10(def,defuser)+' · desarme');")
  # Economia CS2: vitória por objetivo 3500, derrotas 1400→3400 com nível que cai 1 na vitória, plant +800, sem bônus para TR vivo no tempo.
  s=rep(s,"m.score[w]++;d.streak[w]=0;d.streak[1-w]++;for(let s=0;s<2;s++)for(let i=0;i<5;i++){d.carry[s][i]=alive(s).includes(i)?d.loadout[s][i].kit:0;d.credits[s][i]=clamp(d.credits[s][i]+(s===w?3250:Math.min(3400,1400+Math.max(0,d.streak[s]-1)*500))+rk[s][i]*300+(s===atk&&planted?300:0),0,16000)}",
          "m.score[w]++;const pay071=econ071(m,d,w,atk,planted,reason,alive,rw071);for(let s=0;s<2;s++)for(let i=0;i<5;i++){d.carry[s][i]=alive(s).includes(i)?d.loadout[s][i].kit:0}")
  s=rep(s,"if(m.turn===12){d.credits=matrix10(800);d.carry=matrix10(0);d.streak=[0,0];","if(m.turn===12){d.credits=matrix10(800);d.carry=matrix10(0);d.streak=[1,1];")
  s=rep(s,"{d.credits=matrix10(10000);d.carry=matrix10(0)}","{d.credits=matrix10(CS071.ot);d.carry=matrix10(0);d.streak=[1,1]}")
  s=rep(s,"d.rounds.push({n:m.turn,winner:w,reason,","d.rounds.push({pay071:pay071.map(x=>Math.round(avg(x))),n:m.turn,winner:w,reason,")
  # Pós-plant: ataque se posiciona com visão da C4 e avança se o desarme começar fora da visão.
  s=rep(s,"    else if(planted){dest=cover[k];if(trOrder===1","    else if(planted){dest=v.post071?v.post071[i%v.post071.length]:cover[k];if(defuser>=0&&progress>0&&!grid.clear(v.xy[k],v.bomb,v.zones.filter(z=>!z.fire)))dest=bomb;if(trOrder===1")
  s=rep(s,"planted=true;rw071[atk][carrier]+=CS071.plantSelf;","planted=true;v.post071=postSpots071(grid,grid.point(bomb));rw071[atk][carrier]+=CS071.plantSelf;")
  s=rep(s,"const contest=defuser>=0&&alive(atk).some(i=>dist(v.xy[id(atk,i)],v.xy[id(def,defuser)])<180&&","const contest=defuser>=0&&alive(atk).some(i=>dist(v.xy[id(atk,i)],v.xy[id(def,defuser)])<CS071.close||dist(v.xy[id(atk,i)],v.xy[id(def,defuser)])<CS071.contest&&")
  # Curta distância: fumaça não esconde quem está colado (evita desarme com TR em cima da C4).
  s=rep(s,"if(range<180&&grid.clear(a,b,v.zones.filter(z=>!z.fire)))pairs.push({i,j,range});","if(range<180&&(range<CS071.close?grid.clear(a,b):grid.clear(a,b,v.zones.filter(z=>!z.fire))))pairs.push({i,j,range});")
  s=rep(s,"if(pairs.length&&elapsed%2===0){","if(pairs.length&&elapsed%CS071.duelEvery===0){")
  # Save: defesa em grande desvantagem numérica guarda as armas em vez de morrer na retomada.
  s=rep(s,"let decision=retakeDecision059(grid,guards,cells,def,bomb,d.loadout[def],v.fuse,progress,defuser);if(decision.save){","let decision=retakeDecision059(grid,guards,cells,def,bomb,d.loadout[def],v.fuse,progress,defuser);if(decision.save||save071(guards.length,up.length)){")
  # Ritmo visual: passos maiores, tick um pouco mais longo para a movimentação seguir legível.
  s=rep(s,"v.interval=Math.max(20,225/d.speed);","v.interval=Math.max(20,290/d.speed);")
  s=rep(s,"logEs10(m,reason+' · '+(w?'Round perdido':'Round conquistado'))","logEs10(m,reason+' · '+(w?'Round perdido':'Round conquistado')+' · seu time recebe $ '+Math.round(avg(pay071[0])).toLocaleString('pt-BR')+' por jogador')")
  s=s.replace(old,'0.71.0')
  i=s.find('function result50(');assert i>0
  s=s[:i]+js+'\n'+s[i:]
  p=out/rel;p.parent.mkdir(parents=True,exist_ok=True);p.write_text(s);print(rel,len(s))
