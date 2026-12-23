from pathlib import Path
import sys,re,shutil
root=Path(__file__).resolve().parent
base=Path(sys.argv[1]).resolve() if len(sys.argv)>1 else root.parent/'checkpoint055'/'output'
out=Path(sys.argv[2]).resolve() if len(sys.argv)>2 else root/'output';js=(root/'modules/football.js').read_text();css=(root/'modules/football.css').read_text()
for rel in ['app/index.html','channel-preview/football/game.html','cs/app/index.html']:
 src=base/rel;dest=out/rel;dest.parent.mkdir(parents=True,exist_ok=True)
 if rel.startswith('cs/'):shutil.copyfile(src,dest);continue
 s=src.read_text();assert s.count('const initialManager12=')==1
 # Football labels only: internal wage now monthly in the career, amount inputs unchanged.
 for a,b in [
  ("metric6('Receita fixa menos salários',signed(budget()))","metric6('Saldo fixo mensal estimado',rs40(monthlyBalance056()))"),('Salário por rodada','Salário mensal'),('Salários do elenco por rodada','Salários mensais do elenco'),
  ('Folha por rodada','Folha mensal'),('folha por rodada','folha mensal'),('Folha da comissão '+chr(39)+'+money27(staffWages32())+'+chr(39)+' por rodada','Folha da comissão '+chr(39)+'+money27(staffWages32())+'+chr(39)+' por mês'),
  ('por rodada (modelo atual)','por mês'),("money27(p.wage)+'/rod.'","money27(p.wage)+'/mês'"),
  ("cur45(c.q.salary)+' por rodada","cur45(c.q.salary)+' por mês"),("cur45(dm)+' por rodada","cur45(dm)+' por mês"),
  ("cur45(n.dem45)+' por rodada","cur45(n.dem45)+' por mês"),("money27(c.wage)+' por rodada","money27(c.wage)+' por mês")]:
  s=s.replace(a,b)
 s=re.sub(r'"version":"0\.(?:54\.0-preview\.1|55\.0-preview\.1)"','"version":"0.56.0-preview.1"',s,count=1)
 s=s.replace('const initialManager12=',js+'\nconst initialManager12=')
 s=s.replace('</style>',css+'\n</style>',1);dest.write_text(s);print(rel,dest.stat().st_size)
