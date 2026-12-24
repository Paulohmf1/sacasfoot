/* 0.84 — Jogar e criar clube em qualquer liga do mundo.
   - Toda liga carregada pode ser escolhida, incluindo as segundas divisões (Championship, 2. Bundesliga, LaLiga 2…).
   - Liga com menos de 20 clubes: completamos com a divisão de baixo, quando ela está nos dados; se não está, com clubes reais da divisão de acesso, cujos elencos são gerados pelo jogo (aviso na tela).
   - Elenco incompleto na fonte (ESPN): completamos as posições que faltam com atletas gerados.
   - Criar clube do zero: escolha qualquer liga do mundo e a vaga, por botões. */
(function(){
const FILL084={
 'Austrália':['South Melbourne','Sydney Olympic','Marconi Stallions','APIA Leichhardt','Preston Lions','Heidelberg United','Avondale FC','Wollongong Wolves','Moreland City','Sydney United 58'],
 'Bolívia':['Real Potosí','Universitario de Vinto','Aurora','Guabirá','San José','Royal Pari','Libertad Gran Mamoré','Vaca Díez'],
 'Chile':['Santiago Wanderers','Universidad de Concepción','Deportes Temuco','Rangers de Talca','San Marcos de Arica','Deportes Antofagasta','Curicó Unido','Magallanes','Cobreloa','Deportes Copiapó'],
 'China':['Shijiazhuang Gongfu','Guangzhou FC','Nanjing City','Chongqing Tonglianglong','Liaoning Tieren','Yunnan Yukun','Dalian Kun City','Shanghai Jiading'],
 'Costa Rica':['Guanacasteca','Jicaral','Carmelita','Limón','Uruguay de Coronado','Grecia','San Carlos','Santa Ana','Escorpiones','Puntarenas','Sporting FC','Pérez Zeledón','Liberia'],
 'Dinamarca':['Hvidovre','Kolding IF','Esbjerg fB','HB Køge','Hillerød','Fredericia','Horsens','Lyngby','Hobro','Vendsyssel','AaB','OB'],
 'Equador':['Imbabura','Cuniburo','Guayaquil City','Gualaceo','Chacaritas','Independiente Juniors','Leones del Norte','9 de Octubre'],
 'Escócia':['Partick Thistle','Ayr United','Raith Rovers',"Queen's Park",'Greenock Morton','Airdrieonians','Dunfermline Athletic','Arbroath','Hamilton Academical','Ross County','St Johnstone','Livingston','Dundee'],
 'Grécia':['Kalamata','Iraklis','Niki Volos','Kifisia','Chania','Ilioupoli','Marko','Athens Kallithea','Lamia','Volos'],
 'Noruega':['Lillestrøm','Odd','Start','Aalesund','Moss','Mjøndalen','Raufoss','Kongsvinger','Ranheim','Stabæk','Sogndal'],
 'Paraguai':['Sportivo Trinidense','Sportivo Luqueño','General Caballero JLM','Tacuary','Rubio Ñu','Deportivo Recoleta','Guaireña','Sportivo San Lorenzo','Resistencia','Fernando de la Mora','12 de Octubre','Sportivo Ameliano'],
 'Rússia':['Torpedo Moscou','Chernomorets','Ural','Fakel Voronezh','Rodina Moscou','Arsenal Tula','Shinnik Yaroslavl','Baltika','Khimki','Sochi'],
 'Suécia':['Örgryte','Landskrona BoIS','Utsiktens BK','Helsingborg','Sundsvall','Östersund','Västerås SK','Oddevold','Varberg','Brage','Kalmar FF','Halmstad'],
 'Suíça':['Aarau','Vaduz','Stade Nyonnais','Bellinzona','Wil','Schaffhausen','Neuchâtel Xamax','Étoile Carouge','Yverdon-Sport','Grasshopper','Thun','Winterthur'],
 'Venezuela':['Monagas','Zamora','Estudiantes de Mérida','Trujillanos','Mineros de Guayana','Portuguesa','Deportivo La Guaira','Angostura','Rayo Zuliano','Metropolitanos','Anzoátegui','Carabobo'],
 'África do Sul':['Durban City','Milford','Upington City','Hungry Lions','Pretoria Callies','Casric Stars','Baroka','Leruma United','Cape Town City','Moroka Swallows'],
 'Áustria':['Admira Wacker','Austria Lustenau','Kapfenberg','SKN St. Pölten','First Vienna','Liefering','Amstetten','Floridsdorfer AC','SV Ried','Altach','Blau-Weiß Linz','Hartberg','WSG Tirol'],
 'Índia':['Gokulam Kerala','Real Kashmir','Inter Kashi','Shillong Lajong','Churchill Brothers','Namdhari','Sreenidi Deccan','Rajasthan United','Dempo','Aizawl'],
 'Arábia Saudita':['Al-Faisaly','Al-Wehda','Abha','Al-Jabalain','Al-Adalah','Al-Arabi','Al-Tai','Al-Raed','Ohod','Al-Batin'],
 'Bélgica':['Beveren','Lommel','RWD Molenbeek','Patro Eisden','Francs Borains','Lierse','Club NXT','Kortrijk','Beerschot','Lokeren'],
 'Portugal':['Académico de Viseu','Torreense','Marítimo','Chaves','Leixões','Feirense','Penafiel','Portimonense','Vizela','Paços de Ferreira','Boavista','Farense'],
 'Turquia':['Bodrum','Erzurumspor','Pendikspor','Iğdır','Bandırmaspor','Ankaragücü','Sakaryaspor','Adanaspor','Ümraniyespor','Esenler Erokspor','Amedspor','Sivasspor'],
 'Peru':['ADT','Deportivo Binacional','Unión Comercio','Carlos Stein','Universidad César Vallejo','Atlético Grau','Deportivo Llacuabamba','Unión Huaral'],
 'Colômbia':['Real Cartagena','Atlético FC','Cúcuta Deportivo','Jaguares de Córdoba','Bogotá FC','Barranquilla FC','Orsomarso','Deportes Quindío'],
 'Uruguai':['Rentistas','Juventud de Las Piedras','Cerro','Villa Española','Uruguay Montevideo','Atenas','Tacuarembó','Colón'],
 'Japão':['JEF United Chiba','Vegalta Sendai','Montedio Yamagata','Ventforet Kofu','Tokushima Vortis','Oita Trinita','Renofa Yamaguchi','Ehime FC'],
 'Nigéria':['Kwara United','Akwa United','Lobi Stars','Sunshine Stars','Heartland','Wikki Tourists','Gombe United','El-Kanemi Warriors'],
 'Alemanha':['Dynamo Dresden','1860 München','Hansa Rostock','Alemannia Aachen','Waldhof Mannheim','Rot-Weiss Essen','Erzgebirge Aue','Viktoria Köln','Energie Cottbus','Saarbrücken'],
 'França':['Sochaux','Nancy','Valenciennes','Orléans','Dijon','Rouen','Le Mans','Versailles','Bourg-Péronnas','Quevilly-Rouen'],
 'México':['Atlante','Leones Negros','Venados','Tepatitlán','Celaya','Mineros de Zacatecas','Tlaxcala','Cancún','Jaiba Brava','Dorados']
};
const POOL084={
 es:[['Juan','Carlos','Diego','Matías','Santiago','Andrés','Luis','Javier','Sebastián','Nicolás','Jorge','Miguel','Felipe','Tomás','Gonzalo','Martín','Pablo','Facundo','Cristian','Kevin'],['González','Rodríguez','Pérez','López','Martínez','Gómez','Díaz','Sánchez','Romero','Torres','Flores','Rojas','Vargas','Castro','Morales','Herrera','Medina','Suárez','Ortiz','Ramírez']],
 en:[['James','Jack','Liam','Connor','Ryan','Callum','Lewis','Jordan','Scott','Kyle','Ben','Harry','Josh','Dylan','Sam','Mitchell','Nathan','Lachlan','Jamie','Daniel'],['Smith','Brown','Wilson','Campbell','Stewart','Robertson','Thomson','Anderson','Murray','Taylor','Reid','Clark','Ross','Walker','Young','Mitchell','Watson','Morrison','Hughes','Kelly']],
 nord:[['Lars','Erik','Magnus','Oskar','Jonas','Emil','Mathias','Anders','Viktor','Kristian','Rasmus','Sander','Fredrik','Mikkel','Elias','Nikolai','Henrik','Tobias','Gustav','Jesper'],['Hansen','Johansson','Nielsen','Larsen','Andersson','Pedersen','Karlsson','Olsen','Berg','Lund','Nilsson','Eriksen','Jensen','Holm','Dahl','Strand','Svensson','Bakke','Lindqvist','Haugen']],
 de:[['Lukas','Jonas','Leon','Felix','David','Florian','Simon','Fabian','Marco','Nico','Tobias','Julian','Raphael','Patrick','Dominik','Kevin','Matthias','Stefan','Philipp','Michael'],['Müller','Huber','Gruber','Wagner','Bauer','Steiner','Hofer','Weber','Fischer','Moser','Mayer','Berger','Schmid','Keller','Brunner','Frei','Meier','Graf','Baumann','Lehmann']],
 pt:[['João','Pedro','Tiago','Rui','Diogo','André','Gonçalo','Miguel','Bruno','Ricardo','Nuno','Rafael','Hugo','Fábio','Vítor','Daniel','Luís','Paulo','Filipe','Tomás'],['Silva','Santos','Ferreira','Pereira','Oliveira','Costa','Rodrigues','Martins','Sousa','Fernandes','Gonçalves','Gomes','Lopes','Marques','Alves','Almeida','Ribeiro','Pinto','Carvalho','Teixeira']],
 fr:[['Lucas','Hugo','Théo','Nathan','Mathis','Enzo','Louis','Maxime','Antoine','Romain','Julien','Kylian','Yanis','Clément','Bastien','Quentin','Thomas','Adrien','Florian','Jordan'],['Martin','Bernard','Dubois','Thomas','Robert','Richard','Petit','Durand','Leroy','Moreau','Simon','Laurent','Lefebvre','Michel','Garcia','David','Bertrand','Roux','Vincent','Fournier']],
 it:[['Luca','Marco','Andrea','Matteo','Alessandro','Lorenzo','Davide','Simone','Federico','Riccardo','Giorgio','Nicola','Stefano','Gabriele','Tommaso','Daniele','Filippo','Pietro','Edoardo','Emanuele'],['Rossi','Russo','Ferrari','Esposito','Bianchi','Romano','Colombo','Ricci','Marino','Greco','Bruno','Gallo','Conti','De Luca','Costa','Giordano','Mancini','Rizzo','Lombardi','Moretti']],
 gr:[['Giorgos','Dimitris','Nikos','Kostas','Giannis','Christos','Panagiotis','Vasilis','Thanasis','Michalis','Stelios','Petros'],['Papadopoulos','Pappas','Nikolaidis','Georgiou','Oikonomou','Karagiannis','Vlachos','Antoniou','Dimitriou','Makris','Ioannou','Konstantinou']],
 tr:[['Mehmet','Emre','Burak','Oğuz','Kerem','Can','Arda','Yusuf','Mert','Furkan','Berkay','Ömer'],['Yılmaz','Kaya','Demir','Şahin','Çelik','Yıldız','Öztürk','Aydın','Arslan','Doğan','Kılıç','Aslan']],
 ru:[['Aleksandr','Dmitri','Sergei','Andrei','Ivan','Nikita','Maksim','Artyom','Pavel','Kirill','Roman','Denis'],['Ivanov','Smirnov','Kuznetsov','Popov','Sokolov','Lebedev','Kozlov','Novikov','Morozov','Petrov','Volkov','Fedorov']],
 zh:[['Wei','Lei','Jun','Hao','Yang','Peng','Bin','Chen','Jie','Tao','Long','Ming'],['Wang','Li','Zhang','Liu','Chen','Yang','Huang','Zhao','Wu','Zhou','Xu','Sun']],
 ar:[['Mohammed','Abdullah','Fahad','Sultan','Khalid','Saud','Faisal','Nawaf','Turki','Yasser','Salem','Majed'],['Al-Qahtani','Al-Ghamdi','Al-Otaibi','Al-Dossari','Al-Shehri','Al-Harbi','Al-Zahrani','Al-Mutairi','Al-Anazi','Al-Shammari','Al-Malki','Al-Subaie']],
 in:[['Rahul','Arjun','Sunil','Anirudh','Lalengmawia','Jeakson','Sandesh','Pritam','Liston','Udanta','Ashique','Manvir'],['Singh','Thapa','Jhingan','Kotal','Colaco','Kuruniyan','Bheke','Kumar','Das','Chhetri','Sharma','Naorem']],
 af:[['Thabo','Sipho','Themba','Bongani','Teboho','Lebo','Kaizer','Musa','Chidi','Emeka','Tunde','Ifeanyi'],['Mokoena','Dlamini','Nkosi','Zulu','Khumalo','Mabaso','Okafor','Adeyemi','Okonkwo','Balogun','Eze','Nwosu']],
 jp:[['Haruto','Yuto','Sota','Riku','Kaito','Ren','Takumi','Daiki','Shota','Kenta','Yuki','Ryo'],['Sato','Suzuki','Takahashi','Tanaka','Watanabe','Ito','Yamamoto','Nakamura','Kobayashi','Kato','Yoshida','Yamada']],
 nl:[['Daan','Sem','Lars','Thijs','Bram','Jesse','Ruben','Stijn','Niels','Tim','Joey','Milan'],['de Jong','Jansen','de Vries','van den Berg','Bakker','Visser','Smit','Meijer','de Boer','Mulder','Bos','Vos']]
};
const LANG084={'Argentina':'es','Bolívia':'es','Chile':'es','Colômbia':'es','Costa Rica':'es','Equador':'es','México':'es','Paraguai':'es','Peru':'es','Uruguai':'es','Venezuela':'es','Espanha':'es','Escócia':'en','Inglaterra':'en','Austrália':'en','Estados Unidos':'en','Dinamarca':'nord','Noruega':'nord','Suécia':'nord','Holanda':'nl','Alemanha':'de','Áustria':'de','Suíça':'de','Portugal':'pt','Brasil':'pt','França':'fr','Bélgica':'fr','Itália':'it','Grécia':'gr','Turquia':'tr','Rússia':'ru','China':'zh','Arábia Saudita':'ar','Índia':'in','África do Sul':'af','Nigéria':'af','Japão':'jp'};
const nrm084=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]/g,'');
function genPlayers084(country,seedKey,need){const [F,L]=POOL084[LANG084[country]]||POOL084.en,r=seed17('g084:'+seedKey);const out=[];let k=0;
 for(const [pos,n] of Object.entries(need))for(let i=0;i<n;i++){const hs=[...(seedKey+'#'+k++)].reduce((a,ch)=>(a*31+ch.charCodeAt(0))>>>0,7);out.push({id:String(20000000+hs%9000000),name:F[Math.floor(r()*F.length)]+' '+L[Math.floor(r()*L.length)],num:'99',pos,age:19+Math.floor(r()*14),nat:country,photo:null,gen084:true})}
 return out}
const TARGET084={GOL:3,DEF:7,MEI:7,ATA:4},MIN084={GOL:2,DEF:5,MEI:5,ATA:3};
function padTeam084(t,country){const cnt={GOL:0,DEF:0,MEI:0,ATA:0};for(const p of t.players||[])if(cnt[p.pos]!=null)cnt[p.pos]++;
 const short=Object.keys(MIN084).some(k=>cnt[k]<MIN084[k]);if(!short)return t;
 const need={};for(const k in TARGET084)need[k]=Math.max(0,TARGET084[k]-cnt[k]);
 return {...t,players:[...(t.players||[]),...genPlayers084(country,t.name,need)],padded084:true}}
/* composição da liga */
const sorted084=l=>[...l.teams].sort((a,b)=>(ppg23(b)??-1)-(ppg23(a)??-1)||(a.rank??99)-(b.rank??99));
compose23=function(code){if(!WORLD23)return null;const L=WORLD23.leagues.find(x=>x.code===code);if(!L)return null;
 const below=WORLD23.leagues.filter(x=>x.country===L.country&&x.tier>L.tier).sort((a,b)=>a.tier-b.tier);
 let picks=sorted084(L).slice(0,20).map(t=>({t,lg:L})),notes=[],gen=0;
 if(L.teams.length>20)notes.push(L.name+' tem '+L.teams.length+' clubes: entram os 20 melhores da tabela atual.');
 for(const B of below){if(picks.length>=20)break;const need=20-picks.length,add=sorted084(B).slice(0,need).map(t=>({t,lg:B}));picks=picks.concat(add);notes.push('completamos com '+add.length+' clube(s) da '+B.name+'.')}
 if(picks.length<20){const have=new Set(WORLD23.leagues.filter(x=>x.country===L.country).flatMap(x=>x.teams.map(t=>nrm084(t.name))));const list=(FILL084[L.country]||[]).filter(n=>{const k=nrm084(n);return ![...have].some(h=>h===k||h.includes(k)||k.includes(h))});
  let i=0;while(picks.length<20){const name=list[i]||(L.country+' · Clube '+(i+1));i++;picks.push({t:{id:'f084'+i,name,short:name,abbr:name.slice(0,3).toUpperCase(),color:'#3a4656',logo:null,players:[],rank:null,gp:0,pts:0,filler084:true},lg:{...L,name:'acesso · elenco gerado'}});gen++}
  notes.push(gen+' clube(s) da divisão de acesso com elenco gerado pelo jogo.')}
 picks=picks.map(p=>({t:padTeam084(p.t,L.country),lg:p.lg}));
 const padded=picks.filter(p=>p.t.padded084&&!p.t.filler084).length;if(padded)notes.push(padded+' elenco(s) incompleto(s) na fonte foram completados com atletas gerados.');
 const note=notes.length?(L.teams.length<20?L.name+' tem '+L.teams.length+' clubes: ':'')+notes.join(' '):'';
 return {top:L,picks,note}};
window.compose084=compose23;
const ts084=teamSnap23;teamSnap23=function(x){const r=ts084.apply(this,arguments);if(r&&x?.t?.filler084)r.base-=4;return r};
/* lista de ligas: todas as divisões, ordenadas por país e divisão */
const choosePatch084=()=>{};
window.worldLeagues084=function(cont){return WORLD23.leagues.filter(l=>l.continent===cont&&!/^bra\./.test(l.code)&&l.code!=='eng.1').sort((a,b)=>a.country.localeCompare(b.country)||a.tier-b.tier)};
/* criar clube em qualquer liga */
window.draftWorld084=function(code){const comp=compose23(code);if(!comp)return;const teams=comp.picks.map(teamSnap23);if(teams.some(t=>!t))return;
 let d=5;while(CURRENT_FOOTBALL26[d]&&!CURRENT_FOOTBALL26[d][0]?.base)d++;
 const snap={div23:d,code,title:comp.top.name+' · '+comp.top.country,note:comp.note,updated:WORLD23.updated,teams};register23(snap);clubDraft.division=d;clubDraft.world084=snap;clubDraft.replaces=19;clubDraftView()};
window.draftBuiltin084=function(i){clubDraft.division=i;clubDraft.world084=null;clubDraft.replaces=19;clubDraftView()};
window.draftCont084=function(c){clubDraft.cont084=c;clubDraftView()};
window.draftSlot084=function(i){clubDraft.replaces=i;clubDraftView()};
const cdv084=clubDraftView;clubDraftView=function(){cdv084.apply(this,arguments);try{const d=clubDraft;if(WSTATE23==='idle')loadWorld23();
 const lab=[...view.querySelectorAll('.new-fields label')].find(l=>/^Liga/.test(l.textContent.trim())),slot=[...view.querySelectorAll('.new-fields label')].find(l=>/^Vaga/.test(l.textContent.trim()));
 const ok=WSTATE23==='ok',conts=['Brasil'].concat(ok?[...new Set(WORLD23.leagues.map(l=>l.continent))].filter(c=>c!=='Brasil'):[]),cur=d.cont084||(d.world084?WORLD23?.leagues.find(l=>l.code===d.world084.code)?.continent:'Brasil')||'Brasil';
 const builtins=[[0,'Brasileirão Série A'],[2,'Brasileirão Série B'],[3,'Brasileirão Série C'],[4,'Brasileirão Série D'],[1,'Premier League']].filter(([i])=>CURRENT_FOOTBALL26[i]);
 let opts=cur==='Brasil'?builtins.filter(([i])=>i!==1).map(([i,n])=>'<button type="button" class="'+(!d.world084&&d.division===i?'on':'')+'" onclick="draftBuiltin084('+i+')">'+esc(n)+'</button>').join(''):
  (cur==='Europa'?'<button type="button" class="'+(!d.world084&&d.division===1?'on':'')+'" onclick="draftBuiltin084(1)">Premier League · Inglaterra</button>':'')+(ok?worldLeagues084(cur).map(l=>'<button type="button" class="'+(d.world084?.code===l.code?'on':'')+'" onclick="draftWorld084(\''+l.code+'\')">'+esc(l.name)+' · '+esc(l.country)+'</button>').join(''):'<small>Carregando ligas do mundo…</small>');
 const box='<div class="lg084"><b>Liga</b><div class="cn084">'+conts.map(c=>'<button type="button" class="'+(c===cur?'on':'')+'" onclick="draftCont084(\''+c+'\')">'+esc(c)+'</button>').join('')+'</div><div class="ls084">'+opts+'</div>'+(d.world084?.note?'<small class="nt084">Formato adaptado: '+esc(d.world084.note)+'</small>':'')+'</div>';
 const names=divisionSource14(d.division).map(t=>t.name);
 const sbox='<div class="lg084"><b>Vaga na liga</b><small>Seu clube substitui este clube nesta carreira; a base original continua intacta.</small><div class="sl084">'+names.map((n,i)=>'<button type="button" class="'+(d.replaces===i?'on':'')+'" onclick="draftSlot084('+i+')">'+esc(n)+'</button>').join('')+'</div></div>';
 if(lab)lab.outerHTML=box;if(slot)slot.outerHTML=sbox}catch(e){console.warn('draft084',e)}};
const found084=foundClub;foundClub=function(){const w=clubDraft?.world084;if(w)register23(w);const r=found084.apply(this,arguments);if(r&&w&&fm){fm.world23=w;fm.baseDate26=(WORLD23?.updated||w.updated||'').slice(0,10)||fm.baseDate26;fmSave();fmDraw()}return r};
})();
