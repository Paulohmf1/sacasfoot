"""Uso: build.py <html base> <saída> <versão antiga> <versão nova>
Divisões brasileiras de 2027: troca os clubes de CURRENT_FOOTBALL26[0], [2] e das Séries C/D; elencos dos promovidos (promovidos217.json),
fotos da Ferroviária (photos217.json), técnicos anunciados até 27/12/2026 e vagas continentais reais na 1ª temporada."""
from pathlib import Path
import sys,re,json,statistics as st
d=Path(__file__).resolve().parent;src,out,old,V=sys.argv[1:5];s=Path(src).read_text();J=lambda f:json.loads((d/f).read_text());N=J('promovidos217.json');F=J('photos217.json');GE=J('gerados34.json')
def sub(a,b,n=1):
  global s
  assert s.count(a)==n,(s.count(a),a[:90]);s=s.replace(a,b)
K='const CURRENT_FOOTBALL26=';i=s.index(K)+len(K);C,n1=json.JSONDecoder().raw_decode(s[i:])
K2='CURRENT_FOOTBALL26.push(...';i2=s.index(K2)+len(K2);G,n2=json.JSONDecoder().raw_decode(s[i2:]);assert i2>i+n1
A=[t['name'] for t in C[0]];T={t['name']:t for L in [C[0],C[2],*G] for t in L}
SA=A[:16]+['Novorizontino','Juventude','Vila Nova','Fortaleza']
SB=['Botafogo','Internacional','Remo','Chapecoense','Criciúma','Atlético-GO','CRB','Goiás','Sport','Operário-PR','São Bernardo','Botafogo-SP','Athletic-MG','Cuiabá','Náutico','Ceará','Maringá','Ferroviária','Santa Cruz','Inter de Limeira']
SC=['Avaí','Londrina','América-MG','Ponte Preta','Botafogo-PB','Brusque','Floresta','Paysandu','Ypiranga-RS','Guarani','Figueirense','Maranhão','Amazonas','Caxias','Ituano','Volta Redonda','Barra','Anápolis','Uberlândia','ASA']
SD=['Gama','ABC','Goiatuba','Nacional-AM','Confiança','Itabaiana','CSA','São José-RS','Retrô','Tombense','Manaus','Brasiliense','Ceilândia','Capital-DF','Mixto','Operário-MT','Brasil de Pelotas','Azuriz','Humaitá','São Raimundo-RR']
assert A[16:]==['Botafogo','Internacional','Remo','Chapecoense'] and all(len(set(x))==20 for x in(SA,SB,SC,SD)) and sorted(SA+SB+SC+SD)==sorted(T)
# promovidos à Série B: elenco real
TID={'Maringá':'17715','Ferroviária':'17326','Santa Cruz':'4929','Inter de Limeira':'aail'}
sai={p['id'] for L in N.values() for p in L}
for t in C[0]+C[2]:
  for r in range(4):
    k=[j for j,x in enumerate(t['espnIds'][r]) if x not in sai]
    if len(k)<len(t['espnIds'][r]):
      print('sai de',t['name'],[t['players'][r][j] for j in range(len(t['players'][r])) if j not in k])
      for f in('players','espnIds','ages','nums','skills30'):t[f][r]=[t[f][r][j] for j in k]
for c,L in N.items():
  t=T[c];t.pop('generated16');t['teamId']=TID[c];g=lambda k:[[p[k] for p in L if p['r']==r] for r in range(4)]
  t.update(players=g('name'),espnIds=g('id'),ages=g('age'),nums=g('num'),skills30=g('sk'))
# Séries C e D: a força dos elencos gerados deixa de depender da ordem alfabética
def alvo(L,a,b):
  g=[c for c in L if T[c].get('generated16')]
  for k,c in enumerate(g):
    x=GE[c];m=st.mean(sorted((v for r in x for v in r),reverse=True)[:11]);T[c]['skills30']=[[round(v+a+(b-a)*k/(len(g)-1)-m) for v in r] for r in x]
alvo(SC,64.5,60.5);alvo(SD,60,52)
C[0]=[T[c] for c in SA];C[2]=[T[c] for c in SB];G=[[T[c] for c in SC],[T[c] for c in SD]]
D=lambda x:json.dumps(x,ensure_ascii=False,separators=(',',':'))
s=s[:i]+D(C)+s[i+n1:i2]+D(G)+s[i2+n2:]
# fotos: saem as de quem trocou de camisa, entram as da Ferroviária
K='window.PHOTO170=';i=s.index(K)+len(K);P,n=json.JSONDecoder().raw_decode(s[i:]);a=len(P);[P.pop(x,None) for x in sai];P.update(F);s=s[:i]+D(P)+s[i+n:];print('fotos',a,'→',len(P))
K='POS150=';i=s.index('window.POS150=')+14;P,n=json.JSONDecoder().raw_decode(s[i:])
for L in N.values():
  for p in L:P.setdefault(p['id'],{'PON':'PE/PD'}.get(p['pos'],p['pos']))
s=s[:i]+D(P)+s[i+n:]
# importar backup recusava carreiras das Séries C e D e das ligas do mundo (só aceitava divisões 0 a 2)
sub("return x&&ix7(x.division,3)&&ix7(x.club,20)","return x&&ix7(x.division,200)&&ix7(x.club,20)")
# ... e carreiras em que um clube do computador fechou o ano no vermelho
sub("w.clubs.every(c=>c&&Number.isFinite(c.cash)&&c.cash>=0)","w.clubs.every(c=>c&&Number.isFinite(c.cash))")
sub("p.funds.every(c=>c&&Number.isFinite(c.cash)&&c.cash>=0)","p.funds.every(c=>c&&Number.isFinite(c.cash))")
# técnicos
sub("'Botafogo':'A definir','Fortaleza':'A definir','Sport':'A definir'","'Botafogo':'Paulo Pezzolano','Fortaleza':'Juan Pablo Vojvoda','Sport':'Fábio Matias'")
sub("'CRB':'Fábio Matias'","'CRB':'Luizinho Lopes'")
# vagas continentais reais na primeira temporada
sub("lib=s.slice(0,6);sula=s.slice(6,12)}","lib=s.slice(0,6);sula=s.slice(6,12);if(fm.season===1){const L=['Flamengo','Palmeiras','Cruzeiro','Fluminense','Bahia','Grêmio','Athletico-PR','Santos'],U=['RB Bragantino','Vasco','Atlético Mineiro','São Paulo','Corinthians','Coritiba'],R=s.filter(n=>!L.includes(n)&&!U.includes(n)),f=X=>X.map(n=>s.includes(n)?n:R.shift()).filter(Boolean);lib=f(L);sula=f(U)}}")
# escolha do clube: campanha de 2026 com a série em que foi feita, sem confundir Botafogo com Botafogo-SP
sub("function bclubs34(b){","function br217(n){if(!WORLD23)return null;const q=norm(AL34[n]||n);for(const [k,a] of [['bra.1','A'],['bra.2','B']]){const l=WORLD23.leagues.find(x=>x.code===k),t=l?.teams.find(t=>norm(t.name)===q);if(t)return {...t,ser217:a}}return null}\nfunction bclubs34(b){")
sub("let w=wdata34(b.code,n),src=divisionSource14(b.div)[c]","let w=b.cont==='Brasil'?br217(n):wdata34(b.code,n),src=divisionSource14(b.div)[c]")
sub("if(rows.some(r=>r.w?.rank))rows.sort(","if(b.cont!=='Brasil'&&rows.some(r=>r.w?.rank))rows.sort(")
sub("(w?.gp?' · '+w.gp+' jogos':'')","(w?.gp&&!w.ser217?' · '+w.gp+' jogos':'')")
sub("(w?.gp?'<small>'+w.pts+' pts</small>':'')","(w?.ser217?'<small>Série '+w.ser217+' 2026</small>':w?.gp?'<small>'+w.pts+' pts</small>':'')")
sub("Brasil: divisões da temporada concluída de 2026; Inglaterra: 2026/27. Elencos e técnicos pela ESPN e pela imprensa em 17/12/2026.","Brasil: divisões de 2027, com acessos e rebaixamentos de 2026; a Série C real terá 24 clubes, aqui são 20. Inglaterra: 2026/27. Elencos e técnicos pelos sites dos clubes, ESPN e imprensa até 27/12/2026; Séries C e D têm jogadores fictícios, menos os quatro clubes que caíram da B.")
sub("Brasil: divisões da temporada concluída de 2026; Inglaterra: 2026/27.","Brasil: divisões de 2027; Inglaterra: 2026/27.")
sub('window.BADGE170={"br":{','window.BADGE170={"br":{'+D({k:v for k,v in J('escudos217.json').items() if k!='Maringá'})[1:-1]+',')
s,k=re.subn(r'("Maringá":)"UklGR[^"]+"',lambda m:m[1]+D(J('escudos217.json')['Maringá']),s);assert k==1,k
sub("teams.length+' clubes · formato real</span></button>'}","teams.length+(b.div>2?' clubes':' clubes · formato real')+'</span></button>'}")
sub("function col34(n){let k=CLUB32?.[n];","function col34(n){const f={'Maringá':'#2b2b30','Ferroviária':'#5b1a38','Santa Cruz':'#8a1717','Inter de Limeira':'#2b2b30'}[n];if(f)return f;let k=CLUB32?.[n];")
# camisa 1 sem a textura (sem internet): cores do clube, não as sorteadas pelo nome
sub("const fb=o[i]||(i===0?m[0]:null)||","const fb=o[i]||(i===0?{'Maringá':{model:'lisa',c1:'#101013',c2:'#ffffff'},'Inter de Limeira':{model:'vertical',c1:'#ffffff',c2:'#111111'},'Ferroviária':{model:'lisa',c1:'#5b1a33',c2:'#ffffff'},'Santa Cruz':{model:'lisa',c1:'#111111',c2:'#d3202a'}}[t.name]||m[0]:null)||")
for p in ['content="%s"','Tá de Sacas · %s','"version":"%s"','Versão %s ·']:s=s.replace(p%old,p%V)
assert 'sacas-versao" content="'+V+'"' in s
o=Path(out);o.parent.mkdir(parents=True,exist_ok=True);o.write_text(s);print(o,len(s))
