import json
exec(open('/tmp/t/homes.py').read().split("J=[]")[0])
H='''eng.2|Birmingham City=bcfc.com/teams/mens-first-team;Bristol City=bcfc.co.uk/players
esp.2|Castellón=cdcastellon.com/primer-equipo/plantilla;Eldense=cdeldense.es/jugadores;Girona=gironafc.cat/ca/primer-equip/plantilla;Las Palmas=udlaspalmas.es;Real Sociedad II=realsociedad.eus/es/equipo/plantilla/sanse
ita.1|Internazionale=inter.it/it/squadra/prima-squadra-maschile
ita.2|Mantova=mantova1911.club/prima-squadra;US Avellino=usavellino1912.com/prima-squadra
ger.2|Hertha Berlin=herthabsc.com/de/profis/kader;Hannover 96=hannover96.de/teams/profis/kader.html;Arminia Bielefeld=arminia.de/profis/unser-team;VfL Osnabruck=vfl.de/teams/profis
fra.2|Red Star FC 93=redstar.fr/equipe-pro/;Stade de Reims=stade-de-reims.com/effectif/;Grenoble=gf38.fr/effectif/
por.1|Braga=scbraga.pt/plantel/;Alverca=futebolclubedealverca.pt
bel.1|Anderlecht=rsca.be/nl/teams/mens-first-team;Lommel SK=lommelsk.be/nl/team;Sint-Truidense=stvv.com/en/team;Union St.-Gilloise=rusg.brussels/en/first-team;Waasland-Beveren=skbeveren.be/ploegen
tur.1|Samsunspor=samsunspor.org.tr/futbol-takimi;Gaziantep FK=gaziantepfk.org/a-takim
sco.1|Dundee=dundeefc.co.uk/first-team/;St Johnstone=perthstjohnstonefc.co.uk/first-team/
aut.1|RB Salzburg=redbullsalzburg.at/de/profis/kader;SK Sturm Graz=sksturm.at/de/kampfmannschaft/kader;Austria Lustenau=austria-lustenau.at/profis/kader
sui.1|FC Luzern=fcl.ch/teams/1-mannschaft;FC Sion=fcsion.ch/fr/equipe;Lausanne Sports=lausanne-sport.ch/equipe-1/;FC Thun=fcthun.ch/de/teams/1-mannschaft
den.1|Brøndby IF=brondby.com/spillere;Silkeborg IF=silkeborgif.com/truppen/;Odense Boldklub=ob.dk/truppen;Randers FC=randersfc.dk/truppen/;AGF=agf.dk/hold/superliga
arg.1|Tigre=catigre.com.ar/futbol/plantel-profesional/;Argentinos Juniors=argentinosjuniors.com.ar/plantel-profesional/;Unión (Santa Fe)=clubaunion.com.ar/plantel-profesional;Gimnasia La Plata=gimnasia.org.ar/plantel-profesional/;Belgrano (Córdoba)=clubabelgrano.com
col.1|Internacional de Bogotá=interbogota.com/plantilla;Atlético Bucaramanga=atleticobucaramanga.com.co/plantilla/
chi.1|Colo Colo=colocolo.cl/plantel-masculino/;Universidad de Chile=udechile.cl/plantel/;Cobresal=cdcobresal.cl/equipo-profesional/;Ñublense=nublense.cl/plantel/;Universidad de Concepción=cdudeconce.cl
per.1|Cienciano del Cusco=clubcienciano.com/plantel/;Sporting Cristal=clubsportingcristal.pe
mex.1|FC Juárez=fcjuarez.com/varonil
usa.1|CF Montréal=en.cfmontreal.com/roster;New England Revolution=revolutionsoccer.net/roster/;Seattle Sounders FC=soundersfc.com/roster/;Sporting Kansas City=sportingkc.com/roster/;Minnesota United FC=mnufc.com/roster/
jpn.1|Cerezo Osaka=cerezo.jp/team/player/;Fagiano Okayama=fagiano-okayama.com/player/;JEF United Ichihara-Chiba=jefunited.co.jp/player/;Kawasaki Frontale=frontale.co.jp/profile/;Mito Hollyhock=mito-hollyhock.net/club/topteam/;Shimizu S-Pulse=s-pulse.co.jp/players/;Tokyo Verdy 1969=verdy.co.jp/player/;V-Varen Nagasaki=v-varen.com/player/
ksa.1|Al Ahli=alahlifc.sa/en;Al Ettifaq=ettifaq.sa/en;Al Nassr=alnassr.sa/en;Al Qadsiah=alqadsiah.com/en;Al Shabab=alshabab.sa/en;Al Taawoun=altaawoun.sa;Neom SC=neomsc.com/en
aus.1|Newcastle Jets=newcastlejets.com.au/players/
rus.1|Akron Tolyatti=fcakron.ru;CSKA Moscow=pfc-cska.com/en;Dinamo Moscow=fcdm.ru/en;Dynamo Makhachkala=dinamo-mx.ru;FC Baltika Kaliningrad=fc-baltika.ru;Fakel Voronezh=fakelfc.ru;Gazovik Orenburg=fcorenburg.ru;Krasnodar=fckrasnodar.ru/en/team;Krylia Sovetov=kc-camapa.ru;Lokomotiv Moscow=fclm.ru/en;Rostov=fc-rostov.ru/en;Rubin Kazan=rubin-kazan.ru/en;Spartak Moscow=spartak.com/en;Zenit St Petersburg=en.fc-zenit.ru/team/
rsa.1|AmaZulu=amazulufc.net;Golden Arrows=goldenarrowsfc.com;Kaizer Chiefs=kaizerchiefs.com;Mamelodi Sundowns=sundownsfc.co.za;Orlando Pirates=orlandopiratesfc.com;Sekhukhune United FC=sekhukhuneunitedfc.co.za;Stellenbosch=stellenboschfc.com;TS Galaxy FC=tsgalaxyfc.co.za
crc.1|AD San Carlos=adsancarlos.com;Alajuelense=lda.cr;Cartaginés=cscartagines.com;Herediano=herediano.com;Saprissa=deportivosaprissa.com;Sporting San José=sportingfc.cr
bol.1|Always Ready=clubalwaysready.com;Bolívar=clubbolivar.com;The Strongest=clubthestrongest.com;Blooming=clubblooming.com.bo
ven.1|Academia Puerto Cabello=academiapuertocabello.com;Caracas FC=caracasfutbolclub.com;Deportivo Táchira=deportivotachira.com;Carabobo=carabobofc.com
mex.2|Cancún FC=cancunfc.com;Club Atlético Morelia=atleticomorelia.mx;Mineros de Zacatecas=minerosfc.com.mx;Tepatitlán FC=tepatitlanfc.com;Venados FC=venadosfc.com.mx;Tapatío=chivasdecorazon.com.mx;Correcaminos UAT=clubcorrecaminos.com;Tlaxcala FC=tlaxcalafc.com
ind.1|Bengaluru FC=bengalurufc.com;Chennaiyin FC=chennaiyinfc.com;East Bengal FC=eastbengalfootballclub.com;FC GOA=fcgoa.in;Kerala Blasters FC=keralablastersfc.in;Mohun Bagan Super Giant=mohunbagansupergiants.com;Mumbai City FC=mumbaicityfc.com;NorthEast United FC=northeastunitedfc.com;Odisha FC=odishafc.com;Punjab FC=punjabfc.in
usa.usl.1|Birmingham Legion FC=bhmlegion.com;Brooklyn FC=brooklynfootballclub.com;Charleston Battery=charlestonbattery.com;Colorado Springs Switchbacks FC=switchbacksfc.com;Detroit City FC=detcityfc.com;El Paso Locomotive FC=eplocomotivefc.com;FC Tulsa=fctulsa.com;Hartford Athletic=hartfordathletic.com;Indy Eleven=indyeleven.com;Las Vegas Lights FC=lasvegaslightsfc.com;Lexington=lexsporting.com;Loudoun United FC=loudoununitedfc.com;Louisville City FC=loucity.com;Miami FC=miamifc.com;Monterey Bay=montereybayfc.com;New Mexico United=newmexicoutd.com;Oakland Roots=rootssc.com;Orange County SC=orangecountysoccer.com;Phoenix Rising FC=phxrisingfc.com;Pittsburgh Riverhounds=riverhounds.com;Rhode Island FC=rhodeislandfc.com;Sacramento Republic FC=sacrepublicfc.com;San Antonio FC=sanantoniofc.com;Sporting JAX=sportingjax.com;Tampa Bay Rowdies=rowdiessoccer.com'''
G.update(rus='en',crc='es',rsa='en',bol='es',ven='es',ind='en');P['en']+=['/en/team']
J=[]
for l in H.split('\n'):
  lg,r=l.split('|')
  for x in r.split(';'):
    c,h=x.split('=');assert c in D[lg],(lg,c)
    J.append(dict(lg=lg,c=c,home='https://'+('' if re.match(r'en\.|clubabel|futebolclube',h) else 'www.')+h,names=D[lg][c],paths=P[G[lg.split('.')[0]]]))
json.dump(J,open('/tmp/t/j2.json','w'));print(len(J))
