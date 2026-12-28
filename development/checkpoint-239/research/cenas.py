"""Gera modules/cenas239.json: equipes reais de cada cena, do ranking da Valve de 07/12/2026.
uso: cenas.py <standings_global.md> <js com os elencos do jogo> <saida>. A cena foi marcada à mão pelos elencos; equipe em dúvida ficou de fora."""
import re,sys,json
G,JS,OUT=sys.argv[1:4]
C={
'sa':"DENDELE|SportsBetSA|Imperial|Bounty Hunters|Turma do Pagode|Low Cortisol|Procyon|AXORFY|NAOCOPULAS|Isurus|BORRACHEIROS|RUSH|Keyd Stars|RED Canids Academy|ALKA|QUINTESSÊNCIA|MEIA NOITE|tao toma|Grêmio|UNO MILLE|Mira|Fake do Biru|JOGA DE TERNO|EHISTO BASE|paiN Academy|BESTIA Academy|Martians|Underworld|VEXA|GUARA|Mansão Maromba|ShindeN|Galorys|BARCA|LOS NINOS|MAGICOS|Sementes do Mal",
'na':"Voca|SportsBetExpert|LAG|Without a Roof|Marsborne|Iowa Stormboar|regain|Desi Boyz|DETONATE|NuTorious|Zomblers|Villainous|Feistein|Beyond Limits|Olympus|Overtake Sector",
'ib':"RBLS|SAW Youngsters|Famalicão|ABT|SAW|Iberian Soul",
'no':"Metizport|EYEBALLERS|Johnny Speeds|Lilmix|train launcher|BBL|STATE|MASONIC|XI|EAC|Washed|BOJONG|HAVU|KUUSAMO|SINQU|ROUNDS|Alliance|INFINITE|Spectre",
'pl':"Betclic|9INE|Phantom Academy|Prestige|Walczaki|Toobisie|Banda Chuya|overTIME|Mai Tai|KOLESIE|Glitch|Nordic Partners",
'ru':"PRIVATE|Black Phoenix|WBT|FORZE Reload|LUNTIKI|NAVI Junior|BASEMENT BOYS|Spirit Academy|QUAZAR|Color|Omega|NT|Butterfly|CYBERSHOKE|BAKS|XMETA|aimclub|WBT Academy|SPARTA|LFO 10|DONSTU|6yuBoJlbl|Young TigeRES|VELQOR|B8 Academy|KAMUI|Lavked|DNK|TitanFlow|Spirit Academy Green|The Golden Horde|Y23|MTX|Y27",
'eu':"FOKUS|UNiTY|BRUTE|Nexus|Acend|PCIFIC|Illyrians|The Last Resort|GenOne|Balkan Outlaws|MOUZ NXT|Bushido Wildcats|Fire Flux|OG|Falcons Force|Misa|Honvéd|BERG|FaZe Up Next|BIG Academy|eSuba|Fortress|Subtop De France|Julie&Cie|Next Up|Raccoons|LVLT|Azuolas",
'as':"Rare Atom|Kaleido|Just Swing|The Huns|Chinggis Warriors|NEXVOID|5star|Alter Ego|Abyssal|DEPO|Vitalem Aerem|Nas|Legion|XDM|The KnockoutX|LFO 9",
'oc':"Off Chops|Ground Zero|Rooster|Mindfreak|KZG|THE UNIT|Revenge|MARKandLARRY"}
R=[]
for l in open(G,encoding='utf8'):
  c=[x.strip() for x in l.strip().strip('|').split('|')]
  if len(c)>=4 and c[0].isdigit():R.append((int(c[0]),int(c[1]),c[2],[x.strip() for x in c[3].split(',')]))
W=json.load(open(JS));tn={re.sub(r'\W','',x['name'].lower()) for x in W};pn={p.lower() for x in W for p in x['players']}
out=[];log={}
for cena,L in C.items():
  for nome in L.split('|'):
    n=re.sub(r'\W','',nome.lower());r=next((x for x in R if x[2]==nome and len(x[3])==5),None)
    if n in tn:log.setdefault(cena,[0,0,[]])[0]+=1;continue
    if not r or any(p.lower() in pn for p in r[3]):log.setdefault(cena,[0,0,[]])[2].append(nome);continue
    tn.add(n);pn|={p.lower() for p in r[3]};out.append([cena,r[0],r[1],nome,r[3]]);log.setdefault(cena,[0,0,[]])[1]+=1
json.dump(out,open(OUT,'w'),ensure_ascii=False,separators=(',',':'))
for k,v in log.items():print(k,'já no jogo',v[0],'novas',v[1],'fora',v[2])
