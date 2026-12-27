exec(open('/tmp/t/homes2.py').read().split("H='''")[0])
P['da']=['/hold','/holdet','/spillere','/superliga/spillere','/hold/superliga','/truppen']
H='''eng.2|Bristol City=www.bcfc.co.uk/match-centre/teams/bristol-city/players/
esp.2|Girona=www.gironafc.cat/jugadors
ita.1|Internazionale=www.inter.it/it/squadra
ita.2|Mantova=www.mantova1911.club/squadre/prima-squadra
ger.2|Hertha Berlin=www.herthabsc.com/de/mannschaften/profis;Hannover 96=www.hannover96.de/profis/unser-team;VfL Osnabruck=www.vfl.de/teams/kader;Energie Cottbus=www.fcenergie.de/profis;TSV Eintracht Braunschweig=www.eintracht.com/profis/mannschaft
fra.2|Red Star FC 93=www.redstar.fr/pros/;Stade de Reims=www.stade-de-reims.com/equipe-premiere-masculine-0/
bel.1|Anderlecht=www.rsca.be/nl/teams/first-team;Lommel SK=www.lommelsk.be/nl/spelers;Sint-Truidense=stvv.com/en/teams?team=first_team;Waasland-Beveren=www.skbeveren.be/ploeg/a-kern
tur.1|Gaziantep FK=www.gaziantepfk.org/branslar/futbol/profesyonel-a-futbol-takimi
sco.1|Dundee=dundeefc.co.uk/teams/
aut.1|Austria Lustenau=www.austria-lustenau.at/teams;RB Salzburg=www.redbullsalzburg.at/teams/fc-red-bull-salzburg;SK Sturm Graz=sksturm.at/t/profis/kader
sui.1|FC Sion=www.fcsion.ch/fr/les-equipes/;Lausanne Sports=www.lausanne-sport.ch/pages/teams?team=herren-1
ned.1|Telstar=www.sctelstar.nl/mannen/selectie-staf
ned.2|TOP Oss=toposs.nl/het-team/spelers-staf;Jong FC Utrecht=www.fcutrecht.nl/teams/jong-fc-utrecht
den.1|Odense Boldklub=ob.dk/hold/superliga;Randers FC=randersfc.dk/holdet;AGF=agf.dk/holdet;FC Nordsjælland=www.fcn.dk/hold/superliga;Brøndby IF=brondby.com/hold/superliga;Silkeborg IF=www.silkeborgif.com/superliga/spillere'''
G['den']='da'
J=[]
for l in H.split('\n'):
  lg,r=l.split('|')
  for x in r.split(';'):
    c,h=x.split('=',1);assert c in D[lg],c
    J.append(dict(lg=lg,c=c,home='https://'+h,names=D[lg][c],paths=P[G[lg.split('.')[0]]]))
json.dump(J,open('/tmp/t/j3.json','w'));print(len(J))
