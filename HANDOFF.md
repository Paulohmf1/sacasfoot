# 2.0.24 — revisão dos aplicativos (Claude, 27/12/2026, publicado)
- checkpoint-224: modules/app224.js/.css (último módulo da página), build.py (gera portal, Sacasfoot.exe e CS Manager.exe). NÃO usar prompt() em nada: no Electron ele lança "prompt() is not supported". confirm() e alert() funcionam.
- Testar no aplicativo de verdade: `npm i electron` em /tmp/t/el, main.js + preload.js e `el.sh <html> <roteiro.js> [sacasfoot|csmanager]` (tests/). OUT, W e HH mudam pasta e janela.
- **Para o outro chat, salas online nos aplicativos:** o servidor responde 403 para a origem dos .exe, então Leilão, Rastro e Placar online não abrem neles. Em hosting/salas/worker.js, okOrigin precisa aceitar também `/^app:\/\/(sacasfoot|csmanager)$/`. Não mexi no servidor.
- O CS Manager.exe saiu da 2.0.8 para esta; elencos e fotos do CS são os mesmos.
- Em andamento: elencos reais dos 16 clubes da Série C com jogadores gerados. ESPN não tem elenco completo; Wikipédia só de Figueirense, Paysandu, Caxias e Ituano (predefinições); sites legíveis: sercaxias.com.br/futebol/elenco, figueirense.com.br, botafogopb.com.br/nosso-elenco.

# 2.0.23 — votos de posição (Claude, 27/12/2026)
Servidor c150a5e3: GET /posicoes (aprovadas {nome normalizado: [vagas]}), GET /posicoes?k= (contagem), POST /posicoes {k,pos}. Objeto Sala 'votos:posicoes'; valida com hosting/salas/ppnomes.json (lido do ramo portal; gerar de novo com checkpoint-220/research/build_ppnomes.py quando mudarem os elencos do Placar). Cliente: aug()/loadPPV() no placar090.js; UI no fim de site214.js (fb223). Teste: checkpoint-223/tests/votos223.cjs (POST simulado).

# 2.0.22 — fotos de CRB, América-MG, Vila Nova e Athletic-MG (Claude, 27/12/2026, publicado)
- checkpoint-221 (build sobre a 2.0.21 do outro chat): photos221.json, fontes.json. CRB: crboficial.com.br/elenco. Vila Nova: esportegoiano.com.br (wp-json; o site do clube barra leitura). América e Athletic: admin.itatiaia.com.br/wp-json/wp/v2/media, busca por nome (ita.py), fonte boa para clubes mineiros; o site do Athletic dá erro 500.
- Havia dois André Luís: 222200 saiu do Vila; o que chegou é o 205448, que estava no Mirassol do jogo.
- Pedro Favela estava no Santa Cruz (2.0.17) mas já tinha ido para o América em 02/12: corrigido. Ids novos usados: 9900151 a 9900160.
- Não incluídos por falta de confirmação ou idade: Lucas Rodrigues, Fabinho e Renan Peixoto (Vila); demais reforços do Náutico; Cássio (interesse do Operário-PR). O América passou a usar Athleta em 18/12: camisas do jogo ainda são as anteriores.
- Ainda sem foto: Vila 18, Athletic 18, América 10, CRB 5.

# 2.0.21 — Placar e Leilão (Claude, 27/12/2026)
Dados do Placar: o build da checkpoint-160 agora substitui PP90.wc pelo modules/wc089.json (6º campo = posições; '~' no começo = genérico) e aplica checkpoint-220/modules/clpos220.json (pos e g, alinhados à lista de jogadores do app, nomes preservados) sobre PP90.cl. Pesquisa e scripts em checkpoint-220/research (build_pos_copas.py, build_clpos.py, posmap220.py). O CSS do Placar passa pelo transform do tema (marcador /*t220*/). Servidor f6b56d4d: GET/POST /ranking?dia= (objeto Sala 'rank:DIA', 4 dias, 1 resultado por pid). Leilão: pstats()/awards() em leilao110.js; resultados guardam [time,nome] dos gols no 4º campo.
Para o outro chat: nada do Sacasfoot/CS mudou.

# 2.0.20 — fotos de Santa Cruz, Ferroviária, Maringá e Inter de Limeira (Claude, 27/12/2026, publicado)
- checkpoint-219 (build montado sobre a 2.0.19 do outro chat): photos219.json, fontes.json. Santa Cruz: capa das notícias em santacruzpe.com.br/noticias. Ferroviária: API do WordPress em ferroviariasaf.com. Maringá e Inter: maringapost.com.br, omaringa.com.br, futebolinterior.com.br e rapidonoar.com.br (wp-json, busca por nome; col.py e col2.py).
- Descartadas: perfil, grito, mão no rosto, camisa do clube anterior, camisa de 2024 (Gui Mariano), rosto escuro (Jaderson). maringafc.com está com certificado vencido; sites da Inter não abrem.
- Ainda sem foto: Maringá 20, Inter 24, Santa Cruz 12, Ferroviária 4.
- Para o outro chat: lei205.cjs falhou 1 vez em 5 na minha versão com "histórico gravado: 0 !== 1" (o torneio terminou sem gravar sacas.leilao100.hist) e passou nas outras; na 2.0.19 passou em todas as que rodei. Não achei relação com as fotos; vale olhar.

# 2.0.19 — minigames (Claude, 27/12/2026)
Servidor de salas publicado: sha f894f6c6… (mensagem 'away' do Rastro). Placar: stats91() em finish grava A.art/A.rec/A.hist (sacas.placar090); CSS do Placar/álbum em site214.css. Leilão: rec()/histHtml() em leilao110.js, chave sacas.leilao100.hist; online grava ao receber phase 'done' (id código|rodadas|campeão evita duplicar). Testes novos: checkpoint-218/tests/cola218.cjs (com "online" usa o servidor real) e placar218.cjs; lei205 e leion207 conferem o histórico.

# 2.0.18 — camisas (Claude, 27/12/2026, publicado)
- checkpoint-218/build.py: tabela F218 (clube → 3 camisas desenhadas) dentro do módulo KIT150. Só aparece quando a textura do Commons não chega ou não existe (terceiras sem arquivo). Substitui o mapa provisório da 2.0.17. third() deixou de gerar cinza.
- Lançamentos conferidos na imprensa: Santa Cruz 1 e 3, CRB 3, Ceará 2 e 3 (3 é a de 2025/26), Cuiabá 1, 2 e 3 (3 é a de 2024/25), Botafogo-SP 3, Criciúma 3, Fortaleza 3, Náutico 3, América-MG 3, Anápolis 1 (2027), Maranhão 1 (2027), Operário-MT 1, Manaus 3, Brusque 1 (2025). O resto é desenho simples nas cores do clube, não réplica.
- Texturas reais ainda fora do pacote: 131 arquivos (research/falta.py lista). O Commons responde 429 com espera de 600 s depois de 1 ou 2 arquivos; kd4.py respeita a espera. Com internet, o jogo de cada pessoa busca direto lá e mostra a textura real.
- footballkitarchive.com responde 403 a robô: não insistir. mantosdofutebol.com.br descreve os lançamentos.
- research/fbk.cjs desenha as camisas com o Commons bloqueado.

# 2.0.17 — divisões brasileiras de 2027 (Claude, 27/12/2026, publicado)
- checkpoint-217/build.py redistribui CURRENT_FOOTBALL26[0], [2] e o push das Séries C/D por nome. C = 4 rebaixados da B + 14 que ficaram + Uberlândia e ASA (finalistas da D); D = o resto + Confiança e Itabaiana. O motor supõe 20 clubes por divisão (FOOT16), por isso a C real de 24 não coube.
- promovidos217.json: elencos dos 4 promovidos à B (research/elencos27.py; fontes: sites dos clubes, imprensa local, ESPN, Flashscore, até 27/12). Força estimada por mim. Ids 99001xx = sem cadastro ESPN confirmado. Santa Cruz ainda monta o time: Arilson, Pedro Favela, Willian Júnior, Silva, Andrey e Everaldo (2026) completam o elenco. Hélio Borges ficou no Novorizontino (negociação não oficializada).
- Quem foi para um promovido saiu do clube antigo e perdeu a foto com a camisa velha (Alisson, Castan, João Carlos, Wallison, Danilo Barcelos, Pedro Vitor).
- Séries C e D geradas ganharam skills30: antes a força seguia a ordem alfabética (Amazonas 70, acima de meia Série B). Agora C 64→60 pela campanha de 2026 e D 60→52. gerados34.json = forças antigas usadas na conta.
- cont27(): na temporada 1 usa os 8 da Libertadores (inclui Athletico-PR e Santos, que na vida real jogam a fase preliminar) e os 6 da Sul-Americana.
- validSaveValue7 (só na importação de backup): aceitava divisão 0–2 e caixa ≥ 0 dos clubes do computador; agora qualquer divisão e caixa negativo.
- Para o outro chat: poolBra() do Leilão lê CURRENT_FOOTBALL26[0], então "Brasileirão Série A" lá também passou a ter os 20 clubes de 2027. lei205 passou.
- Fotos oficiais da Ferroviária: ferroviariasaf.com/list/ferroviaria-pro/ (primeira imagem da página de cada jogador). Santa Cruz pede login de torcedor; Maringá e Inter sem página legível.
- Testes: research/el217.cjs (80 clubes), research/temporada217.cjs (temporada inteira em A, B, B, C, D).

# 2.0.16 — elencos das Séries A e B conferidos nos sites oficiais (Claude, 27/12/2026, publicado)
- checkpoint-216/elencos216.json substitui players/espnIds/ages/nums/skills30 das divisões 0 e 2 de CURRENT_FOOTBALL26. 22 clubes seguem a lista oficial do dia (f27.txt mostra quem entrou e saiu de cada um). Os outros 18 ficaram como estavam, só sem quem aparece na lista nova de outro clube.
- Receita: rendb.cjs guarda as páginas → oficial.py extrai nome, número, posição e foto → casa27.py casa com o elenco 2026 da ESPN → casa27b.py/monta27.py (busca da ESPN e casos conferidos à mão) → final27.py monta (mínimo 3/8/7/5 por setor, completando com quem já estava; máximo 4/10/10/8) → fotos27.py + cg.py.
- Força: quem já existia no jogo mantém a sua; quem é novo recebe estimativa (mediana do setor do clube menos 3, menos para muito jovem ou veterano). Ids 99000xx = jogadores do São Bernardo e do Botafogo-SP que a ESPN não tem.
- Mantidos em final27 "semid": ~50 nomes listados pelos clubes que não entraram por falta de idade/registro (maioria Mirassol, Náutico, Cuiabá, Criciúma).
- As divisões continuam as de 2026. Refazer a conferência no fim de janeiro de 2027, com as janelas fechadas, e aí tratar acesso e rebaixamento.
- Testes: research/el27.cjs abre carreira com os 40 clubes (elenco, ids, 11 titulares, fotos).

# 2.0.15 — fotos das Séries A e B (Claude, 27/12/2026, publicado)
- 69 fotos oficiais novas (checkpoint-215/photos215.json, fontes.json): Série A 423/525, Série B 258/512. Conferir sempre nome + número da camisa: "Gilberto" (12) do Athletico quase entrou com a foto do Gilberto Junior (2).
- Endereços que servem: saobernardofc.com/elenco.php, londrinasaf.com.br/futebol/principal/equipe, athletico.com.br/equipe/principal/, portal.gremio.net/equipe/masculino?tab=ELENCO, saopaulofc.net/esporte/futebol-masculino-profissional/, internacional.com.br/equipes/masculino.
- Boa parte de quem falta já saiu do clube: o elenco do jogo é da temporada 2026 e os sites já mostram 2027 (Goiás, Náutico, Novorizontino, Ceará, Operário). Só atualizando os elencos dá para completar.
- Bloqueiam ou não mostram elenco: Santos, Botafogo, Vila Nova, CRB, Fluminense (já completo), América-MG, Athletic-MG, Chapecoense (página vazia), Ponte Preta.
- Troca de escudo em alta (HI21) olhava só o alt da imagem: o goleiro Santos virava o escudo do Santos. Agora ignora imagens de pessoa.

# 2.0.14 — casca do site (Claude, 27/12/2026)
Módulo development/checkpoint-214/modules/site214.{js,css}, incluído pelo build da checkpoint-160 (block 'site214', no fim do body). Sobrescreve HELP56.inicio/mini, renomeia o botão managers para "Managers", cria o botão Minigames (page 'mg214'), esconde Atualizações (abre por upd214() no número da versão). Managers e Minigames reaproveitam os cartões da página inicial (fromHome). LoL/Valorant em Saves só com save existente (sacas.05.es.lol/val). ui140 MG inclui managers/saves/help56/mg214 (tema claro com overrides em site214.css).
Para o outro chat: a aba Sacasfoot do guia agora diz "Em Managers" e o botão "Abrir o Sacasfoot"; o conteúdo das abas CS e Sacasfoot não foi alterado.
Testes: development/checkpoint-214/tests/site214.cjs, audit (ERRS []), lei110, lei205, leion207, skip160, pon170, rastro140, test090.

# 2.0.13 — fotos de 37 ligas e homônimos (Claude, 27/12/2026, publicado)
- Branch fotos: 9798 jogadores. arg.1 324, aus.1 278, aut.1 264, bel.1 339, bol.1 27, chi.1 180, col.1 143, crc.1 53, den.1 66, eng.1 517, eng.2 487, esp.1 454, esp.2 339, fra.1 383, fra.2 184, ger.1 369, ger.2 386, gre.1 110, ind.1 52, ita.1 505, ita.2 345, jpn.1 409, ksa.1 63, mex.1 243, ned.1 401, ned.2 479, per.1 54, por.1 297, rsa.1 133, rus.1 24, sco.1 268, sui.1 147, swe.1 265, tur.1 272, usa.1 639, usa.usl.1 268, ven.1 31. Origem de cada foto em development/checkpoint-211/fontes.json.
- Receita nova (checkpoint-211/research): homes*.py (endereços) → rend3.cjs abre o site no Chrome identificado, acha a página de elenco e guarda o HTML pronto → hv3.py/gen2.py casa nome e foto pelo cartão (sobe da imagem até o bloco com um só jogador; prova dupla com alt/arquivo) → lock.py → cg.py (recorte e folhas) → conferir no olho → packm.py com lista de descartes. indiv.cjs = quando a foto boa só está na página individual (MLS, Hertha, Padova, St Johnstone, Kaizer Chiefs…). recrop.py = foto de corpo inteiro. varre.py = acusa qualquer foto sem rosto no jogo inteiro (hoje: nenhuma).
- Pasta de data no endereço (2017/08, 2022/07…) NÃO quer dizer foto velha: WordPress reaproveita o endereço. Conferir pela camisa.
- Homônimos: a fonte dos elencos repete o mesmo id para pessoas diferentes (Ben Gibson do Stoke e do Macarthur, Marko Ilic, Daniel Muñoz…). O pack170 agora escolhe pela liga do clube, desempatando pelo número; sem certeza, silhueta. Teste: checkpoint-211/tests/homon.cjs.
- Renan Lodi (245858): recorte de camisa removido da PHOTO170 (pedido do outro chat).
- Sem fonte legível: Birmingham, Girona, Castellón, Tenerife, Sporting Gijón, Montpellier, Nancy, Rodez, Red Star, Laval, Reims, Metz, Grenoble, Braunschweig, Cottbus, Osnabrück, Braga, Alverca, Estrela, Santa Clara, Viseu, Anderlecht, Club Brugge, Union SG, Lommel, Beveren, Samsunspor e grandes da Turquia, Celtic, AEK, Salzburg, Luzern, Lausanne, Dinamarca (menos København, Midtjylland, Viborg), boa parte de Argentina/Peru/Colômbia/Chile, América, Cruz Azul, Pachuca, León, Atlante, Juárez, Rússia (menos Lokomotiv), China, Al Nassr/Al Ahli. Muitos respondem 403/405 ou não abrem: não insistir.

# 2.0.12 — Leilão online (Claude, 27/12/2026)
Servidor (sha be9e7af3…, publicado): R.live.pre com preEnd = +10 s antes do 0'. Cliente mostra preHtml com contagem (L.on) e redesenha a cada 1 s no pré-jogo/intervalo.

# 2.0.11 — Leilão (Claude, 27/12/2026)
Antes do seu jogo (contra bots) S.live.pre segura o 0' com a leitura do rival (preHtml) até s100.kick(). Mercado online com reservas: cliente manda res no start; servidor guarda S.resv e soma ao mercado no fim do leilão (sha 18d6a004…, publicado). Testes precisam chamar s100.kick() quando live.pre.

# Fotos de mais 14 ligas (Claude, 27/12/2026, publicado no branch fotos; sem versão nova do jogo)
- Pacotes novos: usa.1, ned.1, mex.1, tur.1, bel.1, sco.1, chi.1, col.1, gre.1, per.1, eng.2, ger.2, aut.1, sui.1. Origem de cada foto em development/checkpoint-210/fontes.json.
- Receita (checkpoint-210/research): disc.py acha a página de elenco pela home → gen.py casa nome e foto → conf.py acusa arquivo com nome de outro jogador do elenco → seqv.py confere se foto e nome estão no mesmo cartão → cg.py recorta e faz as folhas → conferir no olho → pack.py → pkt.cjs. NÃO pular conf/seqv: Atlético Nacional, AZ, Norwich e Austria Viena saíram deslocados na primeira tentativa.
- Sem fonte legível ainda: Minnesota, New England, Seattle, Kansas City, Montréal; Telstar, Cambuur, Willem II; América, Cruz Azul, Toluca, Pachuca, León, Santos, Atlas, Querétaro, Atlante, Juárez; grandes da Turquia (Galatasaray não lista, Fenerbahçe, Beşiktaş e Trabzonspor bloqueiam); Club Brugge, Anderlecht, Genk; Celtic, Hibernian, Aberdeen, Hearts. Karlsruher ficou de fora por ordem duvidosa.
- Camisas (kits.json): Série A com as três reais em 18 de 20; faltam Vitória 3 (não existe na fonte) e Chapecoense 3 (uma manga). Série B inteira pendente: Wikimedia em 429.

# Fotos de Portugal e Argentina (Claude, 27/12/2026, publicado no branch fotos; sem versão nova do jogo)
- development/checkpoint-209: fontes.json (origem de cada foto) e research/ (m3/m4 casam nome→foto das páginas de elenco, c4/c5/f5 recortam e padronizam o fundo, boca.py, pk5 monta o pacote, pkt.cjs testa no jogo).
- por.1: 280. Faltam Alverca, Académico de Viseu, Santa Clara, Estrela, Braga (sites sem elenco legível) e parte de Benfica, Porto e Sporting. arg.1: 266, de 10 clubes: Boca, River, Racing, Independiente, San Lorenzo, Banfield, Barracas, Platense, Newell's, Talleres. Sem fonte ainda: Vélez (página de 2025), Rosario Central (galeria sem nomes), Lanús, Huracán, Estudiantes, Unión etc.
- Auditoria visual dos pacotes antigos: 23 fotos com camisa de outro clube removidas (9 em Portugal, 14 em Inglaterra/Itália/Alemanha). TheSportsDB fora dos grandes = camisa velha; preferir site do clube. Próximo: MLS (29 elencos em mlssoccer.com, dados via API).

# 2.0.9 — Leilão online ao vivo (Claude, 27/12/2026)
Cliente publicado (cupView usa ON.liveView() a partir de rounds[ri].live e das mensagens 'lv'; tática via {t:'tac'}; swap liberado no leilão). Servidor novo em hosting/salas/worker.js (sha ccd188ca…: rodada minuto a minuto a cada 350 ms, intervalo de 12 s, pênaltis cobrança a cobrança só no mata-mata, tática no cálculo, swap no leilão) publicado em 27/12 (Paulo: "Pode continuar trabalhando, sem depender agora do meu confirmar"); online130 no servidor real jogou a final ao vivo; Rastro e Placar online OK. Testes: checkpoint-160/tests/leion207.cjs e hosting/salas/tests/sim.mjs.

# 2.0.8 — CS: fotos e escudos (Claude, 26/12/2026, publicado)
- development/checkpoint-208: cs208.json (13 fotos + 2 escudos, juntados ao CSIMG170), build.py (gera app.html e cs.html), research/ (Liquipedia: API 1 pedido/32 s; imagens, 35–75 s entre cada).
- Sem foto aprovada (14): PRIVATE inteira (1eeR, H4SAN4TOR, sowalio, sh1nejezzz, z1k4: fotos de outros times ou nenhuma), clax (2024), gtw (nenhuma), KOI alex/sausol/dav1g/Ag1l (só de roupa comum), Magisk (moletom), CacaNito (camisa não identificada), sk0R (pose ruim).

# 2.0.6 — camisas (Claude, 26/12/2026, publicado)
- development/checkpoint-206: kit206.js (reserva distinta por camisa; textura real tem prioridade; H = padrão tradicional da camisa 1), kits206.json (texturas embutidas), tests/dup.cjs (procura camisas iguais em todos os clubes) e kb.cjs (desenha sem internet).
- Textura real que falta: camisa 3 de Mirassol, Grêmio, Botafogo, Inter, Remo e Chapecoense; toda a Série B. Wikimedia estava em 429 por mais de 30 min: tentar outro dia com research/kd2.py e kitpack.py (checkpoint-204). TheSportsDB não tem uniformes 2026 desses clubes. Sem camisa 3 na fonte: Vitória, Novorizontino, CRB, Cuiabá, Ceará, América-MG.

# 2.0.5 — Leilão (Claude, 26/12/2026)
Posições: modules/pos160.json (chave "nome|clube" → posições naturais) embutido como window.POS160 antes do leilao110; gerado por checkpoint-160/research/build_pos.py a partir de wiki_posicoes*.json (infobox da Wikipédia lida pelo navegador do Paulo). natPos/pen/canSlot no leilao110. Tática: ATQ/MAR/MX, tq(), strT/lamT; bots botTac/botAdjust. Pênaltis: shoot(). hosting/salas/worker.js (form só no lobby, posição natural, colocação natural primeiro; sha be793165…) publicado em 26/12 com aprovação do Paulo; online130, rastro_online140 e Placar online real OK. Para o outro chat: a foto do Renan Lodi (ESPN 245858) na PHOTO170 é um recorte da camisa; o Leilão a ignora, o Sacasfoot ainda mostra.

# 2.0.4 — fotos oficiais (Claude, 26/12/2026, publicado)
- development/checkpoint-204: photos204.json (109, id ESPN → webp 112, juntadas ao PHOTO170), fontes.json (origem de cada uma), build.py, kitpack.py (texturas → branch fotos/kits.json) e research/ (harv.py lê páginas de elenco; bgfix.py padroniza o fundo escuro). Regra: conferir número da camisa contra homônimos.
- TheSportsDB por nome (449 buscas): 51 candidatos, TODOS com camisa de clube anterior → descartados. Joaquin Freitas ainda é a foto no carro. Não repetir.
- Sites que recusam acesso automático (não insistir): Athletico-PR, Botafogo, Vila Nova, Grêmio, CRB, Santos (414). Sem elenco com foto: América-MG (listas vazias), Chapecoense, São Bernardo, Londrina, Athletic. Ponte Preta: fotos de 2024.
- Texturas: Wikimedia a 1 arquivo/50 s, respeitando Retry-After.

# 2.0.3 — sete mapas marcados (Claude, 26/12/2026, publicado)
Ângulos da Cache em checkpoint-191/maps/cache.txt. Nenhum mapa pendente.

# 2.0.2 — Nuke marcada (Claude, 26/12/2026, publicado)
Marcas em checkpoint-200/data/nuke.txt. checkpoint-192/build.py (só mapas) agora lê a Nuke desse arquivo. Pendente: ângulos da Cache.

# 2.0.1 — correção do Rastro (Claude, 26/12/2026)
Pular tempo no Rastro contra o bot agora envia o texto do campo como chute e fecha o escudo uma vez só. build.py da checkpoint-160 lê a versão de cada arquivo base pela meta sacas-versao; uso: `python3 development/checkpoint-160/build.py <base> <saída> <versão nova>`.

# 2.0.0 — CS refeito (Claude, 25/12/2026, publicado)
Build: `python3 development/checkpoint-200/build.py <pasta com a 1.9.2> <saída>`. week200.js = motor da semana (es.w47: rep, last, note, sl, ans; pend47 conta só decisão; GEN47/ACT47 ampliados); views200.js substitui V35.Central/Semana/Elenco/Calendário/Finanças/Organização; cs200.css tudo sob .cv2; nuke200.js + data/nuke.json (MAP34.Nuke com links e split; arena50 aceita links e grid.only).
Marcas dos mapas: checkpoint-191/maps/*.txt, exceto Nuke, que usa checkpoint-200/data/nuke.txt na grade nova (TW=77). O maps/nuke.txt antigo é da planta de um andar e não vale mais. Equilíbrio em checkpoint-192/bal.json.
Testes: tests/sea.cjs (temporadas pelo fluxo novo), old.cjs (save antigo e tutorial), v2/v3.cjs (telas), nk.cjs (caminhos da Nuke).
Decisão do Paulo: o Editor de times fica, em canto próprio. Pendente: ângulos da Cache e marcação da Nuke nova.

# 1.9.2 — mapas do CS completos (Claude, 25/12/2026, publicado)
Novo mapa ou correção de marcação: editar development/checkpoint-191/maps/<mapa>.txt e, se preciso, checkpoint-192/bal.json; depois `python3 development/checkpoint-192/build.py <base> <saída> <versão antiga> <versão nova>`. Publicar em portal, portal-beta e cs-game (o canal `game` não muda). Faltam os ângulos de Cache e Nuke (o texto da Nuke chegou cortado).

# 1.9.1 — revisão geral e mapas marcados (Claude, 25/12/2026, publicado)
Build: `python3 development/checkpoint-191/build.py <pasta com a 1.9.0> <saída>` (gera também cs/game.html para `cs-game`). rev191.css/js = base visual única (#view:has(>.nav070)) e abas; maps191.js = marcações (ANG191). `<header>` dentro de #view é escondido por `body.match header`: rev191.css libera os quatro usados (clubnav066, leaders068, rivals069, letters072).
Mapas: o Paulo marca na página privada "Marcação dos mapas do CS" e cola o texto "MAPA X | cover | vara | cego | angulo"; salvar em development/checkpoint-191/maps/<mapa>.txt e refazer o build. Equilíbrio: tests/maps191.cjs; correção por mapa em ANG191.bal (meta 45–55% de CT). Faltam Ancient, Anubis, Cache e Nuke.

# 1.9.0 — Sacasfoot e CS (Claude, 25/12/2026, publicado)
Build: `python3 development/checkpoint-190/build.py <pasta com a 1.8.0> <saída> [versão da base]`; gera também `<saída>/cs/game.html` para o canal `cs-game` (site com target "cs", PHOTO170 vazio). A partir daqui toda versão que mexer no CS deve ir também para `cs-game`.
Módulos: obj190 (fm.ob190 metas, fm.iv190 investidor, fm.obh190 histórico; boardGoal passa a vir da meta da liga; COST150 recalibrado para division 1 e >=5 com fm.wr190), scout190 (fm.sc190; missão resolvida em finances; staffCost32 soma os olheiros), talk190 (mensagem type 'talk' com m.t190; respostas 'tk:*'; promessa 'pos190'), plan190 (usa ts073().learn073; fitNatural056 ganha etapas 25% → .3 e 55% → .6), cs190 (es.ob190). CSS único em ea190.css. Não usar a tag <header> em telas novas: o site a esconde.
Testes: tests/ea.cjs (temporada completa com tudo), sign.cjs (contratar de fora), finw.cjs (caixa de clubes estrangeiros), cs19.cjs, csapp.cjs (save da 0.71 no app novo).
Pendências combinadas com o Paulo: revisão geral das telas; mapas do CS marcados junto com ele.

# 1.8.0 — minigames (Claude, 25/12/2026)
Build: `python3 development/checkpoint-160/build.py <pasta com a 1.7.1> <saída> 1.8.0 1.7.1` (4º argumento = versão da base). Agora troca os blocos home160 e pon170 se já existirem e injeta CRESTS_PP (checkpoint-090/modules/crests_pp.json) antes do placar090 e PHOTOTS160 (modules/phototsdb160.json, TheSportsDB por id ESPN) antes do leilao110. Leilão: foto = PHOTO170 → PHOTO150 → PACK170 (carrega o pacote da liga) → PHOTOTS160 → ESPN 2026 → silhueta.
Placar online: pon170.js (página 'p170'), s89.online(cfg,seed,code) usa a semente como S.daily ('sala:CODE:seed') e S.on; finish() chama p170.result. Servidor: jogo 'placar' em hosting/salas/worker.js (sha f945e519…; publicado na Cloudflare em 25/12 com aprovação do Paulo; teste real com duas pessoas no site 1.9.0: mesma semente, classificação fechou; Rastro e Leilão online seguem OK).
Nome do Rastro: sugestões enviadas ao Paulo (Trajetória Oculta, Rota do Craque, Quem Passou Por Aqui, Carreira Secreta, Pegada); sem resposta, segue Rastro.

# 1.7.0 — Sacasfoot e CS: base de imagens (Claude, 25/12/2026, publicado)
Build: `python3 development/checkpoint-170/build.py <pasta com a 1.6.0> <saída> [versão da base]`. Módulos (um script por módulo, antes de </body>): photo170 (PHOTO170: id ESPN → webp 112), pack170 (pacotes remotos), badge170 (BADGE170.br embutido, .w id ESPN, .dark usa 500-dark, .glow contorno), cs170 (CSIMG170: p nick → webp 168 com fundo transparente, t organização), fix170 (ajustes de tela, moeda, posições), kitimg170.json (KITIMG170: b|l|r + nome da textura → png; lido dentro de KIT150.url).
**Branch `fotos`** (raw.githubusercontent): index.json {código da liga: hash}, <código>.json {id ESPN: webp base64}, kits.json (texturas). Para acrescentar liga: gerar o json, subir e mudar o hash no index; o jogo não precisa de versão nova. Não usar o branch `data` para isso (é reescrito pelo robô diário).
Pesquisa em checkpoint-170/research (badges.py, cs.py, kits.py, crop.py, seg.py, tsw.py); entradas ficam fora do repositório. TheSportsDB (chave 123) ~25 req/min; Liquipedia e Commons devolvem 429 rápido: um pedido a cada 15 s ou esperar o Retry-After. HLTV manda Cross-Origin-Resource-Policy: same-origin, então link direto nunca abre no navegador: imagem do CS tem de ser embutida.
research/shirt.py descarta foto cuja camisa não bate com a dos companheiros (clube anterior); packs.py monta os pacotes. 1.7.1: camisa sem textura ganha gola/punhos/barra nas cores do clube (kit170.js, tr170); a Commons libera só ~12 arquivos a cada 10 min, por isso kitimg170 tem 10 clubes completos.
Pacotes no ar: eng.1, esp.1, ita.1, ger.1, fra.1 e por.1 (só Benfica, Porto e Sporting; o resto do país tinha camisa de outro clube). Falta: demais ligas; texturas dos demais clubes (kits.json); fotos de clubes brasileiros sem página de elenco acessível; CS sem foto: 1eeR, H4SAN4TOR, clax, sowalio, z1k4, sh1nejezzz, gtw, fEAR, Brain47 e parte de SAW, K27, BC.Game, KOI, Chinggis e Betclic; escudos de PRIVATE e KOI. CS.exe (branch cs-game 0.71) segue sem as versões novas: precisa da resposta do Paulo.

# 1.6.0 — minigames (Claude, 25/12/2026)
**Autorização do Paulo (25/12, 16:39):** "Autorizo publicar direto, sem me perguntar, toda versão dos minigames que estiver pronta e com os testes passando, nos canais portal, portal-beta e game, sempre sem apagar nada." (só fast-forward; nunca force push; releases/instaladores continuam pedindo aprovação.)
Build: `python3 development/checkpoint-160/build.py <pasta com a 1.5.0> <saída> 1.6.0` — troca só os blocos dos minigames (placar090, leilao110+lei110.css, RASTRO_DB+rastro140) e acrescenta home160 (css/js); versão trocada só na meta, no menu, em SACAS_BUILD12 e no "Versão X ·". Escudos do Rastro: research/build_rastro.py lê <pasta>/cl.json (QID → [miniatura da Wikipédia, arquivo]) quando não há P154 no Commons; hosting/salas/rastro.json é cópia (o servidor lê do GitHub). Leilão usa window.PHOTO150 (lido na primeira foto, porque o bloco img150 vem depois) e crestSource54/WORLD23 para escudos.

# 1.5.0 — Sacasfoot (Claude, 25/12/2026, publicado com aprovação do Paulo)
Chat do Sacasfoot e CS (o de minigames é outro). Build: `python3 development/checkpoint-150/build.py <pasta com a 1.4.1>` (3º argumento: versão da base, se já for outra). Módulos: tat150 (posições, rendimento e duelo tático; TAT150.eff/duel), kit150 (KITS150; texturas direto do Commons, homônimos com @liga), img150 (PHOTO150: url aprovada, drop, espn 2026), prep150 (preparação), club150 (estádio, bilheteria em st25().box150, aporte em fm.inj150, COST150). Launchers main.js e cs/main.js sem menu: instaladores novos pelas branches release (1.5.0) e release-cs (0.71.1, jogo 0.71.0 sem mudança).
Pedido do Paulo (25/12): sem prévias; versão pronta e aprovada vai direto para o ar.
Testes: save150.cjs (save antigo, clássico, clube criado, Premier League), engine.cjs (Monte Carlo de tática), fin.cjs (temporada por porte de clube), prep.cjs (medidas da janela). Referência: Flamengo × Chapecoense 83–87% de vitórias; com todos fora de posição, 2–7%.
**Regra de fotos do Paulo (25/12, vale para Sacasfoot, minigames e CS)**: só foto atual, de rosto, com a camisa do clube em que o atleta está; nada de foto genérica, entrevista ou carro; sem foto aprovada, silhueta limpa, nunca ícone quebrado. O chat de minigames pode reaproveitar development/checkpoint-150/modules/photo150.json (id ESPN → foto).
Limites: fotos aprovadas cobrem parte dos elencos (Flamengo 23/26, Chapecoense 4/26); 278 atletas sem posição de fonte seguem estimados; elencos das Séries C e D são fictícios. A Wikimedia limita downloads em massa: não baixar texturas em lote.

# 1.4.0 — minigames (Claude, 25/12/2026, publicado como 1.4.1; worker do portal com busca por commit publicado (deploy Pages 0c7e640d))
Build: `python3 development/checkpoint-140/build.py <pasta com a 1.3.1>` (re-embute placar090.js mantendo PP90, leilao110 + lei110.css, adiciona RASTRO_DB + rastro140, fonts140/ui140 e o cabeçalho pre140; theme140.py troca cores dos módulos do site/minigames por var(--x,cor)). Servidor de salas já publicado com o Rastro (lê hosting/salas/rastro.json do GitHub: portal, depois claude-140). Banco do Rastro: development/checkpoint-140/research/build_rastro.py (dumps coletados no navegador do Paulo via SPARQL). Este chat cuida só dos minigames.

# 1.3.0 — Leilão online (Claude, 25/12/2026, publicado)
**A partir de 25/12 este chat do Claude cuida só dos minigames; Sacasfoot e CS seguem em outro chat.**
Servidor: hosting/salas/worker.js, publicado como Worker "tadesacas-salas" na conta Cloudflare (binding SALAS → classe Sala, migração v1 new_sqlite_classes, plano gratuito). Publicar de novo: PUT /accounts/{id}/workers/scripts/tadesacas-salas (multipart, main_module worker.js, mesma binding; nova migração só se criar classe nova); conferir o sha256 com hosting/salas/DEPLOYED_SHA256. Novos jogos online: acrescentar em GAMES e no switch de onMsg (o protocolo é {t:...} por WebSocket; o servidor manda {t:'st'} com o estado de cada pessoa).
Cliente: bloco ON dentro de checkpoint-110/modules/leilao110.js (o seu time vira índice 0; S.on guarda ws/estado). Build: `python3 development/checkpoint-121/build.py <pasta com a 1.2.0>` e trocar 1.2.1→1.3.0 (feito assim nesta versão). Testes: node hosting/salas/tests/sim.mjs; checkpoint-110/tests/online130.cjs (usa o servidor real).

# 1.2.0 — Sacasfoot + CS (Claude, 25/12/2026, publicado)
Build: `python3 development/checkpoint-120/build.py <pasta com a 1.1.0>` (re-embute photos110.json, adiciona sf120.js — embrulha footballPhoto54 — e cs120.js — embrulha csRound15 para guardar compra e finishStep10 para escrever a leitura no log; r.read120 fica em cs15.rounds). Coleta das fotos das Séries B–E: SPARQL de clubes com P17=Brasil, cruzada por development/checkpoint-110/research/match2.py. Próximo na cadência: um minigame.

# 1.1.0 — Leilão refeito (Claude, 25/12/2026, publicado)
Build: `python3 development/checkpoint-110/build.py <pasta com a 1.0.0>` (troca o bloco `<script>/* leilao100 */` por modules/leilao110.js + lei110.css). API window.s100 inclui ajudantes de teste (_t, _mk, _lv, st, skipAuction, skipMarket). CS: sem mudanças de motor nesta versão; Paulo aceitou deixar a próxima grande atualização do CS (e o CS.exe) para depois, com os mapas marcados junto com ele. Não usar <aside> em telas novas (top092 esconde). Fotos: modules/photos110.json ('Nome|Clube' → arquivo do Commons), gerado no navegador do Paulo (SPARQL Wikidata P54 sem data de fim + P18; depois pageimages da Wikipedia en/pt/es para os nomes que faltaram) e cruzado com s100.pool(liga) por /tmp/m110/match.py (cópia em development/checkpoint-110/research/match.py). Para refazer ao mudar elencos, repetir a coleta; a ESPN fica como reserva.

# 1.0.0 — grande atualização (Claude, 25/12/2026, publicado)
Build: `python3 development/checkpoint-100/build.py <pasta com a 0.99.1>`. Módulos: fb100 (relatos), cs100 (KF100 ícones, MAPX100 dados de mapa, mapx100 editor), leilao_src.js (substitui o bloco do leilão), sf100 (faixa 1.0 e CSS), clubs100.json (nomes curtos). Patches no motor do CS: lista CS em build.py (grid expõe w/h/ox/oy/floor; duelos usam MAPX100; attack registra wpn100/hs100/as100/wb100). Relatos: D1 tadesacas, tabela feedback (ler com `SELECT id,created,kind,game,screen,text FROM feedback ORDER BY id DESC`). Dados oficiais de mapa: preencher window.MAPX_OFFICIAL100 com o que o Paulo enviar pelo editor (texto "MAPA X | cover:... | vara:... | cego:...", índices em base 36). CS.exe (branch cs-game 0.71) não recebeu a 1.0: precisa de aprovação do Paulo.

# 0.99.1 — Leilão separado (Claude, 25/12/2026, publicado)
Build: `python3 development/checkpoint-0991/build.py <pasta com a 0.99>`. leilao100.js (página 's100', window.s100) usa window.PPK, exportado pelo placar090.js. O pedido do Paulo é refazer o leilão igual à referência: ainda falta o link do site de referência para conferir a mecânica.

# 0.99.0 — Placar Perfeito: Leilão (Claude, 25/12/2026, publicado)
Build: `python3 development/checkpoint-099/build.py <pasta com a 0.98>` (re-embute checkpoint-090/modules/placar090.js, onde está o bloco do leilão: AU, aLot, aBots, aClose, aLeague, AUAPI). Recorde em A.auc (localStorage sacas.placar090).

# 0.98.0 — Sacasfoot + CS (Claude, 25/12/2026, publicado)
Build: `python3 development/checkpoint-098/build.py <pasta com a 0.97>` (sf098.js fillMe098; cs098.js destaques do calendário e emblema no erro de imagem). Atenção nos testes: `browser.newPage()` cria contexto novo, sem o localStorage; para recarregar, use `ctx.newPage()`.

# 0.97.0 — Placar Perfeito: posições e terceiros; funções no campo (Claude, 25/12/2026, publicado)
Build: `python3 development/checkpoint-097/build.py <pasta com a 0.96>`. Posições das Copas: research/wcpos.json (coletado no navegador do Paulo) → research/build_wcpos.py → modules/wc097.json (6º campo 'ok'). sf097.js marca as funções (tok30) e a legenda (board30).

# 0.96.0 — Sacasfoot + CS (Claude, 25/12/2026, publicado)
Código: development/checkpoint-096 (sf096.js/.css: AIF096 = formação do rival, cache em fm.aif096; aiMarket096 = mercado da IA, log em fm.aimkt096; fillAI completa elencos da IA; formationSlots056 redefinida por linhas; fm.lay096 recalcula layout uma vez. cs096.js: emblem096). O build troca 8 trechos '4-4-2' fixos da IA por AIF096 (lista REP em build.py). Build: `python3 development/checkpoint-096/build.py <pasta com a 0.95>`.

# 0.94.0 — Placar Perfeito: sem travar, quadro tático e duas Copas (Claude, 25/12/2026, publicado)
Build em development/checkpoint-094 (re-embute checkpoint-090/modules sobre a 0.93). O critério de melhor terceiro na Copa 2026 é aproximado (sem simular os outros grupos); está anotado no CHANGELOG.

# 0.93.0 — Placar Perfeito sem save de campanha, Copa 2026 e emblemas (Claude, 24/12/2026, publicado)
Código: checkpoint-090/modules (placar090.js e style090.css, editados); build em development/checkpoint-093 (`python3 development/checkpoint-093/build.py <pasta com a 0.92>`). A campanha (A.run) fica só na memória; o localStorage 'sacas.placar090' guarda run:null.

# 0.92.0 — barra no topo e layout centralizado (Claude, 24/12/2026, publicado)
Código: development/checkpoint-092 (top092.js/.css). O menu antigo (<aside>) continua no DOM, escondido: os botões da barra nova acionam os dele, para não duplicar a lógica de navegação. Build: `python3 development/checkpoint-092/build.py <pasta com a 0.91>`.

# 0.91.0 — artes próprias do Placar Perfeito e página inicial nova (Claude, 24/12/2026, publicado)
Código: development/checkpoint-091 (home091.js/.css; o placar continua em checkpoint-090/modules, já editado). Build: `python3 development/checkpoint-091/build.py <pasta com a 0.90>`. Pendência do Paulo: posições específicas no Placar Perfeito (ver MINIGAMES_BACKLOG). Próximo na cadência: Sacasfoot + CS.

# 0.90.0 — Placar Perfeito (Claude, 24/12/2026, publicado)
Código: development/checkpoint-090 (modules/placar090.js, style090.css, clubs090.json; research/build_clubs.py; clubs.json). O dado bruto da Wikidata (research/clubs_raw.json) é ignorado pelo git: ele é gerado no navegador e baixado temporariamente via /api/save, e os saves temporários já foram apagados. Próximo na cadência: atualização conjunta de Sacasfoot e CS, depois o próximo update do Placar Perfeito (tema claro/rework do site, posições detalhadas das Copas, online).



**Decisão atualizada — 24/12/2026:** CS Manager continua ativo, com roadmap próprio e atualizações alternadas com Sacasfoot ou conjuntas quando solicitado. A versão 0.70 prioriza futebol; não descontinuar CS. LoL, Valorant e 3D permanecem suspensos.

# Retomada Claude — planejamento 0.70 (não publicado)
Leia [HANDOFF_CLAUDE_RETOMADA_0.70.md](HANDOFF_CLAUDE_RETOMADA_0.70.md): feedback confirmado, prioridades P0/P1, referências EA, testes e continuidade. Fonte jogável permanece 0.69.0. Não há alteração executável neste checkpoint.

# 0.69.0 experimental — Sacasfoot
[Handoff técnico](HANDOFF_CLAUDE_0.69.md). Desenvolvimento individual, notícias, premiação 2D, rivais, 39 fotos oficiais e 48 escudos offline. CS standalone permanece 0.68.0; não retomar sem orientação de Paulo.

# 0.68.0 experimental — Sacasfoot: calendário, gestão e premiações
[Handoff técnico](HANDOFF_CLAUDE_0.68.md). CS sem mudanças de motor; Paulo solicitou que seu refinamento seja deixado para Claude posteriormente.

# 0.67.0 experimental — equilíbrio e circuito regional
Implementação e auditoria: [HANDOFF_CLAUDE_0.67.md](HANDOFF_CLAUDE_0.67.md). Base 0.66 preservada; Claude mantém a liderança técnica, pode reformular ou remover o código após validar saves e regressões.

# 0.66.0 experimental — checkpoints cumulativos 0.63–0.66
Implementação e auditoria: [HANDOFF_CLAUDE_0.66.md](HANDOFF_CLAUDE_0.66.md). Testes executados na versão final; pendências explícitas. Claude mantém a liderança técnica. O histórico abaixo foi preservado como registro.

# Próximos checkpoints — retorno de Paulo (23/12/2026)
**Planejamento, ainda não lançado.** Detalhes e critérios de aceitação em [FEEDBACK_PAULO_0.62_E_PROXIMOS_CHECKPOINTS.md](FEEDBACK_PAULO_0.62_E_PROXIMOS_CHECKPOINTS.md).
- 0.63: prancheta livre com papéis reais no motor; variantes ofensiva/equilibrada/defensiva; múltiplas táticas salvas e renomeáveis, incluindo instruções; corrigir Copas, classificação/navegação das ligas e uniformizar interface de saves ao CS.
- 0.64: auditoria de equilíbrio de ambos os motores (amostras reproduzíveis por força/dificuldade), conflitos esporádicos, disciplina inteligente, lesões calibradas, treino com evolução e entrevistas pós-jogo contextuais.
- 0.65: acesso competitivo para organizações CS de tiers inferiores, qualificação e temporada realista.
- 0.66: repaginar Clube, menus e editor de camisas; ampliar banco real de imagens em lotes contínuos desde já. Ordem proposta, Claude pode reordenar sem perder demandas; LoL/Valorant/3D suspensos.

## 0.62.0 experimental – revisão Sacasfoot
- Contraste de abas, reservas sem titulares, tática sem emojis, nomes de clubes e grupos sem corte, gol por 4,2s reais, três uniformes personalizados, 13 modelos. Catálogo parcial de 12 uniformes verificados em quatro clubes, sem inventar terceira camisa real; fontes e limitações no HANDOFF_CLAUDE_0.62.md.
- CS: equipe de tier baixo sem competição — agendar auditoria do calendário, elegibilidade e qualificatórios reais. Não modificar agora. Negociação livre preservada. Testes check062, check061, career060 em ambos HTMLs; validação Windows/mobile pendente.


## Publicação verificada 0.61.0 — 23/12/2026
- Fonte: `5f575d67721ac27a828f5693815d1382efdbbc7a`, branch `codex-061-experimental`; main preservada. Canais game/game-beta: `67df2951fc6a3697b86a387e3140a8764ba7e6ad`; cs-game/cs-game-beta: `af485d4b5658f78e760f56acba6ab6c705321a80`. Os quatro manifestos retornaram 0.61.0 e hashes esperados.
- Site oficial: https://sacas-play.smallsquirrel6.chatgpt.site, versão Sites 23, status succeeded. Pacote em sincronia com a fonte; sem novo EXE, atualização pelo launcher. Não foi homologado no Windows nem no mobile.
- Inspeção local em navegador: save antigo da Chapecoense abriu e concluiu a partida; coletiva registrou resposta e exibiu cena. Detectado header de controle oculto por CSS global; corrigido com regra explícita de visibilidade e sticky toolbar antes de distribuir. Após correção: testes de cenas, saves e build/API passaram. Revisão visual completa de todas as cenas e fotos ainda pendente.
- Claude, chefe de desenvolvimento autorizado a reformular, manter ou retirar alterações e evoluir UI, nomes, IA, animações e mecânicas, preservando saves, sincronização e decisões do usuário. Próximo checkpoint: ampliar retratos verificados de outros clubes e equipes, licenciamento de imagens, validar animações/IA no celular e exe; manter LoL, Valorant e 3D suspensos.

# Checkpoint 0.61.0 experimental — 23/12/2026
- Retratos: 37 referências oficiais verificadas por identidade e arquivo (22 Palmeiras; 5 NAVI, 5 FURIA, 5 Vitality), com resolução registrada e 37 thumbnails WebP offline (quadro integral, sem edição de rosto). IDs futebol + nome, nick CS exato; PNGs customizados prioritários. Falhas de rede evitam novas tentativas nesta sessão e exibem iniciais, não fotos de terceiros. As fontes restantes e direitos de redistribuição ainda exigem auditoria; não declarar banco integral atualizado.
- Cenas originais 2D: coletiva/contratação de futebol com ambiente de imprensa, base com túnel, título com taça autoral; CS com palco LED, entradas escalonadas para lineup, MVP e título. Foto/escudo vinculados ao evento, sem rosto sintético. Coletiva após resposta, transferência internacional e títulos após resultado real. Pular, replay, aceleração, configuração e movimento reduzido preservados; gol durante jogo permanece pequeno da 0.60. Sem 3D.
- Futebol: calibragem de construção (passe a espaço livre, progressão, interceptação, finalização em zona ofensiva). Em 40 jogos por HTML, 57 gols, 400 chutes e 2482 passes, 3560 minutos; contra 48 gols/343 chutes/2474 passes da 0.60 nos mesmos seeds. Sem afirmar realismo pleno.
- CS: retaker selecionado pelo caminho navegável + kit; conserva desarmador ativo. Retirada busca posições alcançáveis, menos expostas e sem concentrar todos na mesma posição. Mantém condições de término e intervenções sem prompts forçados. 84 rounds CS: 28 saves, 13 rotações, 395 ticks contestados e 40 desarmes; mapa completo 13:11. Circuito 70 equipes e dois majors simulados preservados.
- Testes: check061.cjs em três HTMLs, regressões de cenas/fotos, spatial060.cjs e rounds059.cjs. Sem homologação Windows/mobile ou atualização de todos os elencos. Claude pode manter, reformular ou retirar soluções; preservar saves e histórico.
- Reproduzir: python development/checkpoint-061/build.py BASE OUTPUT (base 0.60.0); node development/checkpoint-061/tests/check061.cjs HTML. Catálogo portraits.json, offline.json; scripts verify.py/cache.py; as referências originais constam no catálogo. Não inserir páginas baixadas, somente metadados e thumbnails.
- Próximo: ampliar cobertura oficial e auditoria de logos; QA visual mobile/Windows; regras internacionais, base e janelas especiais; calibrar mais IA. LoL/Valorant/3D pausados.

# Publicação 0.60.0 — 23/12/2026
- Site oficial publicado com sucesso (Sites versão 22, fonte de hospedagem 2a4d70f954b421c39cdf0fa0d2e725e4eacf1e1b, checkpoint b8d9cb2b05e07d8041906c8aad8b86055effc11e). Canais verificados: game/game-beta 5baa57b739eb41d81321e9c0c2a652a427460523; cs-game/cs-game-beta 3cdb7ec673295244aab8d3a98d78fc036c17612d. Todos os manifestos 0.60.0 com SHA-256 conferido.
- Prévia desktop testada ao vivo e no intervalo: placar em cima, lances à esquerda, campo reduzido à direita, tabela de jogos e notas visíveis mais acima. Segunda amostra de 40 jogos no HTML do instalador confirmou 48 gols sincronizados, total 80 jogos. API/backup em mock passaram. Sem novo EXE, QA visual mobile/Windows/CS completo ou auditoria de fotos. Próximo 0.61.

# Checkpoint 0.60.0 experimental — 23/12/2026
- Sacasfoot: gol real dispara cartão 2D pequeno lateral, junto à ação e aos últimos lances; campo não sobreposto. Foto do autor via person8 (inclusive PNG local), escudo do clube; sem inventar retrato. Respeita opção animações e movimento reduzido. Histórico e estatísticas dobráveis. Campo compacto à direita e lances à esquerda no desktop; mobile coloca lances antes do campo. Prévia desktop anterior verificada até intervalo; QA mobile/Windows pendente.
- Calendário Série A 2027: 38 datas-base CBF, confrontos simulados. Série B: 38 rodadas adaptadas ao intervalo, sem playoff oficial. Janelas gerais CBF 2027, sem exceção doméstica março/abril; carreiras antigas migram na temporada seguinte. Outras competições ainda parciais.
- Exterior: pool Brasil/Inglaterra existente, euro, câmbio simulado, contraproposta estável, salário, parcelas, luvas, cláusula; não há economia completa do clube estrangeiro. Sub-20: 19 rodadas simuladas, evolução e notícias, sem afirmar elencos reais.
- CS: calendário projeta o caminho de qualificação a partir do próprio motor de eventos; IA da 0.59 preservada. Sem novos mapas/times/fotos nesta entrega.
- QA: 40 partidas, 3560 minutos, 48 gols sincronizados, 343 chutes, 2474 passes; testes específicos nos dois HTMLs de futebol, regressão anterior. Não houve auditoria visual completa, EXE novo ou atualização geral de imagens/elencos. Claude tem liberdade para reformular/remover/manter todas as decisões técnicas sem quebrar saves. LoL/Valorant/3D suspensos.
- Reproduzir: python development/checkpoint-060/build.py BASE OUTPUT (base 0.59.0); node development/checkpoint-060/tests/career060.cjs HTML; node development/checkpoint-060/tests/spatial060.cjs HTML.
- Próximo 0.61: revisão visual, imagens oficiais e cenas 2D próprias por modalidade; completar exceções e regulamentos, calibração IA.

# Publicação 0.59.0 — 23/12/2026
- Portal oficial publicado com sucesso, Sites versão 21, commit de hospedagem d27dddf79d91d39e08ddf9e45f1ba08dad7a4aed. Fonte 0b7c6d7fb26cc7d7c1561c5e5269e667c7fea662. Quatro manifestos confirmados por hash: futebol 05e4a6908cb419e2369d6f02797141701757a7c6; CS 025c8f929d55ba89f543c7f6505fbf5e283a368a. Testes 0.57–0.58.1 e backup/API em mock SQLite também passaram. Não houve novo EXE, auditoria imagens nem homologação visual/Windows. Claude continua autorizado a revisar/reformular. Próximo 0.60.

# Checkpoint 0.59.0 experimental — 23/12/2026
- Futebol: escolha de passe usa distância, interceptação e pressão local, ritmo e construção; bola chega ao receptor, portador renderizado junto à bola; finalização do receptor em zona ofensiva; xG depende da posição e pressão. Motor continua discreto, amostra teve 45 gols/40 jogos (calibrar maior volume e realismo), não física contínua.
- CS: tempo de rota navegável + tempo de desarme decide quando abandonar retake e guardar equipamento; retirada tem destino de baixo risco; flash bloqueia visão de movimento; apoio deixa espaço ao desarmador. Rotação e regras anteriores preservadas. Não há novos mapas/equipes, dano de explosão ou evolução completa da economia nesta entrega.
- QA: 80 partidas (40 por HTML), 4936 passes, 678 chutes, 90 gols; 168 rounds (84 por HTML), 66 saves, 18 rotações, 838 ticks contestados, 70 desarmes; regressão 0.51–0.55 e teste de mercado/competição incluído. Sem QA visual, Windows/mobile nem auditoria de fotos. Próximo 0.60: regulamentos reais, base e mercado internacional; 0.61 imagens e cenas 2D, manter revisão IA. Tripo, LoL, Valorant pausados. Claude pode modificar todo código e design; preservar saves e histórico.
- Reproduzir python development/checkpoint-059/build.py BASE OUTPUT, base 0.58.1; testes spatial059.cjs e rounds059.cjs. Publicação pendente até nota de distribuição.

# Publicação 0.58.1 — 23/12/2026
- Portal oficial publicado, Sites versão 20, source 7e0b279dd2dca5866e6752585ff665380dacf163. Quatro refs promovidas com lease: game e game-beta fcc37ecd2287a078e1bed7603c39aba028f68a46; cs-game e cs-game-beta 8126b51fc29204a942832c6fc2fca61f8e2e6c39. Não há novo EXE homologado. Imagens, QA Windows/mobile/CS visual pendentes. Próximo 0.59.

# Correção encontrada no navegador antes da publicação
- A classificação de painéis legada escondia contratos e alternância de modo de elenco. Corrigida para contract057/viewtoggle058; verificação visual em navegador local: busca Lucas Ronier, preço consistente, janela fechada, contrato de Rafael Cavalheira, salário editado de 220000 para 275000 e folha projetada de 1950000 para 2005000; sem submeter proposta. QA CS visual, mobile e Windows pendentes.

# Checkpoint 0.58.1 experimental — 23/12/2026
Base a11d9f128057d86eec016b1bd081529c72b88bca; main diverge apenas em AGENTS.md, LINKS.md, README.md, não mesclar nem sobrescrever. Próximo passo autorizado por Paulo, conforme publicação automática anterior. Claude mantém liderança técnica.
- Sacasfoot: navegação do clube mais compacta, painéis auxiliares abaixo do elenco, mercado com filtros reais por clube, idade, posição, verba da diretoria e ordenação; preço inicial calculado pelo mesmo club45/offerResult541, venda sem comprador não negociável, ficha e lista consistentes. Mobile: tabela em cartões, perfil acima, navegação horizontal. Estoque de dados preservado.
- Contratos: rejeitar vazio/negativo/zero salarial, aceitar zero explícito para luvas/cláusula; projeção da folha mensal e estimativa reagem à edição. Janelas mantidas. Nada de alteração destrutiva nas chaves de saves.
- CS: interpolação por comprimento de segmentos da rota real, evitar clamp artificial e oscilação de direção em execução; contador de vivos no canvas. Nenhum novo algoritmo de decisão de round ou novas equipes nesta versão. 
- Testes: workspace581 (499 atletas, 4 filtros, preço consistente, contrato e guarda de janela) em portal/standalone futebol; path581 (distância e segmento zero) em portal/CS; regressões 0.55–0.58, portal/API. Sem homologação Windows nem auditoria completa de imagens. Testes simulados não bastam para garantir ausência de flicks.
- Reprodução: development/checkpoint-0581/build.py BASE OUTPUT, BASE = árvore 0.58.0; módulos e testes neste checkpoint. Próxima 0.59: IA de jogo, futebol ação espacial/coerência e CS decisões de rotação, save/retake, visibilidade, economia; depois regulamentos e mercado internacional, imagens em lotes. LoL/Valorant/3D continuam pausados. Claude pode reformular/remover/manter.

# Publicação 0.58.0 — 23/12/2026
- Portal oficial publicado com sucesso, Sites versão 19, commit de hospedagem e29e0c8a8923d466b9c22e0add0e81bc82d82c24, fonte GitHub 78faa1752cad767ed793f1822bca3586dfd62230. Quatro manifestos confirmados: futebol 01097fa67ac56cff6c7b8e9025a2cdbb90080b28; CS 9138e857af3a9d4b8f79188d609b859961c032b3. Instalação em Windows não testada.
- Build intermediário 0.57 testado localmente, incorporado à 0.58; não houve publicação separada da 0.57. Regressões 0.55/0.56 e novos testes aprovados, inclusive 80 partidas de futebol/168 rodadas de CS em dois HTML, saves e API D1 em mock SQLite. Não equivale a QA visual ou validação integral de dados/imagens.
- Próximo: homologação real, aprofundar física/IA e regulamentos, ampliar base e retratos; Claude autorizado a revisar/reformular.

# Checkpoint cumulativo 0.57 → 0.58 experimental — 23/12/2026
Base: 0ff0781fd9fb49d6ba8553ef4f7f957a0c0efbc6; aprovação de Paulo: modelo híbrido mercado e competições, todas as ligas automáticas, apenas pré-temporada opcional, elenco compacto/visual, troca por toque/arraste + automático. Claude continua chefe de desenvolvimento e pode reformular, manter, retirar ou melhorar as propostas.
## 0.57 (build intermediário testado)
Treinador próprio nome/PNG na criação e no perfil, persistência entre empregos; pré-temporada de dois amistosos opcionais; guia de quatro passos dentro das telas, reiniciável; coletiva opcional (efeito em moral/confiança), notícias e Copinha simulada. 32 grupos de 2027, 128 participantes (FPF: https://futebolpaulista.com.br/noticias/Detalhe.aspx?Noticia=33717), 192 jogos de grupo e 63 mata-matas. Desempates adaptados, participantes de referência em anos futuros, sem elenco juvenil real. 45 ligas paralelas à pirâmide brasileira, alimentadas pelo snapshot de 22/12/2026 do próprio repositório (branch data / data/leagues.json). Calendários paralelos simplificados, não gestão integral nem regulamentos oficiais. Saves antigos têm ativação voluntária das classificações paralelas. Mantidos mercado híbrido, escalação visual e competições da 0.56.2.
## 0.58
Interpolação da posição real no futebol com identidade estável por atleta, velocidade ajustável e redução de movimento. Indicador de posse/finalização baseado no evento. CS: indicador de desarme contestado e progresso real do C4; mantidas rotas, economia, duelos e regras anteriores. Não promete nova IA completa nem novas equipes. Cena de anúncio registrada para visualização no catálogo existente.
## Reprodução
Módulos e build em development/checkpoint-058. Executar python build.py BASE OUTPUT 0.57.0 ou 0.58.0, BASE é a árvore da 0.56.2 com os três HTML. Teste tests/career059.cjs HTML; rodar também regressões 0.55–0.56.2.
## Pendências e limites
Não homologado visualmente em navegador/mobile nem Windows. Não houve renovação completa das fotos, fontes/licenças ou base juvenil; revisar em lotes. Simulação paralela deve ganhar regulamentos oficiais, promoção/rebaixamento, calendários e mercado autônomo. Revisar progressão juvenil e tutorial primeiro jogo, IA CS (save, fake, retake, economia e visibilidade), qualidade dos PNGs e cenas contextuais. Preservar saves/slots, D1, minigames e canais. LoL/Valorant seguem suspensos; Tripo apenas estudo futuro, sem 3D.

# Publicação 0.56.2 — 23/12/2026
- Portal canônico publicado com sucesso, Sites versão 18, commit de hospedagem `084b3023a135b4d886b2923518729ebee77a2332`; fonte GitHub `514df5f40cec5408bb2146d7856f1e28b83978ba`.
- Quatro manifestos confirmados em 0.56.2: futebol `942185b5b47b0aeade2b1381653783614164293b`; CS `1eb5a8e715b2184ef68b442e37a056d1ae84d40c`. Hashes correspondem aos blobs enviados. D1/origem preservados; testes locais de backup e API passaram. Atualiza jogo no instalador compatível, não é novo EXE homologado.
- Claude pode revisar/reformular/manter/remover as propostas visuais. Pendentes: escolha visual final, configuração de mundo e pré-temporada, 0.57/0.58. Sem homologação visual/Windows.

---

# 0.56.2 experimental — 23/12/2026
Base integrada codex-0561-experimental 03f76a8f5bf70399699e3bd4e27da4fd8c39b435; canais anteriores futebol 179a5d47 e CS 73513da7. Claude mantém supervisão do projeto e pode reformular, retirar, melhorar ou manter qualquer recurso; não sobrescrever saves, trabalho alheio ou história.
## Alterações
- Futebol: a posse não é sorteada independentemente no reinício da construção; passes avançam no sentido correto, recuperação assume zona do bloqueador, finalização requer território ofensivo. Gol registra autor, ação, trajetória e reinício no centro no próximo tick; pênaltis/faltas/escanteios dependem de ataque real na região ofensiva. A contagem de chutes de falta não é duplicada. O motor permanece discreto, não física contínua.
- Pré-jogo: campo clicável/arrastável, seleção de reserva ou troca de titulares sem duplicação, automático, abas de elenco, tática e funções; mantém uniformes, validação, ordens contextuais ligadas ao motor e salvamento. Alternância local compacta/visual na parte do elenco do hub.
- Mercado: resumo da janela/caixa/folha mensal em valores completos, detalhes das datas recolhíveis, busca e favoritos mesmo fora da janela, ficha de atleta doméstico com atributos, posição, foto identificada, valor, salário, prazo e botão de negociar sujeito ao bloqueio. Aba exterior preservada.
- Competições: painel de rodada, líder, próprio clube e artilheiro, tabela de divisões paralelas com V/E/D/GP/GC/SG; mantém abas e copas existentes. Conceitos visuais A+B provisórios aguardam feedback de Paulo, não representam reformulação completa de cada torneio.
- CS: rotação limitada a uma vez sob pressão persistente, defesa sustentada no site, tempo de trajeto plausível, desvantagem e possibilidade de alternativa. Defensor de apoio cobre o desarme dos dois lados; adversário vivo com linha de visão, não cegado, dentro de faixa de disputa zera progresso; duelo de desarme tem prioridade. Desarme protegido ainda é permitido com inimigos vivos, regra correta da simulação. Sem interrupção automática de decisões. Sete mapas conservados, nenhuma arte/roster fictícia adicionada.
## Decisões de produto e pendências
- Todas as ligas devem ser ativadas automaticamente; estaduais, regionais, nacionais e internacionais obrigatórios, apenas pré-temporada opcional. A arquitetura atual não simula todas as ligas do mundo simultaneamente: implementar mundo persistente e calendários, formatos e competições reais em checkpoint próprio, inclusive configuração inicial. Não criar opções sem efeitos no motor.
- Alternar painel compacto/visual livremente; clique/arraste/automático no campo. Mercado e campeonatos: Paulo solicitou conceitos visuais; enquanto aguarda escolha, A+B é hipótese provisória.
- Manter 0.57: treinador, coletivas opcionais, tutorial, notícias/base/Copinha, PNGs, cenas 2D; 0.58 geometria/visual/IA e auditoria imagens/time/competições. Não retomar LoL/Valorant. Tripo AI anotado, sem integrar. Não construir cópias de jogos.
- Limitações: sem Chromium/binário ou Windows nesta sessão, sem validação visual real; testes Node VM não são homologação. Mercado exterior, visão mundial, fases de copas, regras reais e inclusão de imagens/elencos ainda requerem desenvolvimento. Não se fez nova auditoria de dados nem expansão de times nesta microversão.
## Reprodução
python development/checkpoint-0562/build.py /checkout-0561 /saida
SACAS_ROOT=/saida bash development/checkpoint-055/run-tests.sh
node development/checkpoint-0562/tests/football058.cjs /saida/app/index.html
node development/checkpoint-0562/tests/football058.cjs /saida/channel-preview/football/game.html
node development/checkpoint-0562/tests/rounds058.cjs /saida/app/index.html
node development/checkpoint-0562/tests/rounds058.cjs /saida/cs/app/index.html
Ver test-results.txt. O portal canônico fica em https://sacas-play.smallsquirrel6.chatgpt.site/ ; sincronizar apenas esse domínio sem mexer no D1.

## Candidatos de distribuição (aguardam promoção e confirmação do portal)
- Futebol: 942185b5b47b0aeade2b1381653783614164293b
- CS: 1eb5a8e715b2184ef68b442e37a056d1ae84d40c

---

# Endereço canônico e continuidade — 23/12/2026
- Paulo decidiu centralizar a distribuição no portal existente. A regra está em [LINKS.md](LINKS.md), AGENTS.md e CLAUDE_LEAD.md. Somente o endereço oficial deve ser compartilhado como jogo online; GitHub continua referência de código e downloads. Não criar novos sites ou artifacts de distribuição. Preservar fontes/saves e manter laboratório separado. Todos os quatro manifestos confirmados em 0.56.1; portal Sites versão 17.
- Próximo checkpoint permanece correção das IAs de partida dos dois managers, antes da expansão 0.57. Nenhum motor foi alterado nesta etapa documental.

---

# Sincronização web 0.56.1 — 23/12/2026
- Portal oficial publicado: https://sacas-play.smallsquirrel6.chatgpt.site/ . Site version 17, commit de hospedagem `4aa8c358b716725c0b03cf94a4468bd413740f3d`, deploy confirmado com sucesso. Antes estava em 0.15.2; agora usa snapshot da mesma versão 0.56.1 experimental dos quatro canais, com SHA verificado. Sem alterar main, os canais ou os instaladores.
- Binding D1 DB, tabelas e origem mantidos. Ajuste da validação web para 70 equipes, slots adicionais CS e desafio fixo. Testes locais com SQLite, ida/volta de backup de carreiras novas e validação de dados antigos passaram. Não homologado em Windows, navegador real ou todos os saves existentes.
- Ver [procedimento de sincronização do portal](development/checkpoint-0561/RELEASE_SYNC.md). Próxima versão deve publicar também no portal oficial, não apenas no GitHub.
- PRIORIDADE: Paulo relatou gols incoerentes com posição da bola e lado atacante no futebol; CS defuse sem disputa e ausência de rotação após ataque bloqueado. Corrigir motor e testar invariantes antes da próxima publicação. Tripo AI anotado como estudo futuro, manter 2D.

---

# Checkpoint 0.56.1 experimental — 22/12/2026
- Paulo solicitou publicação da próxima atualização e acrescentou: contratos claros, janela realista, confirmação pré-jogo, dois uniformes e instruções específicas que influenciam o jogo. Testes de regressão aprovados no Node VM. Sem homologação Windows ou navegador real.
- Sacasfoot release publicada 179a5d47efa03b3feb2aa9530765477787b5689c; CS 73513da7460185bf54a4716cb514d9c255663849. Canais game/game-beta e cs-game/cs-game-beta, version 0.56.1. Refs, manifestos e blobs verificados após publicação nos quatro canais; main não mesclada. Branch de integração codex-0561-experimental.
- Detalhes, limitações, fontes e testes em [Handoff 0.56.1](development/checkpoint-0561/HANDOFF.md). Claude é chefe de desenvolvimento e tem mandato para manter/reformular/retirar. Próximo: 0.57 criação de treinador, notícias/base/tutorial e cenas 2D; 0.58 visual, IA e geometria; pendências específicas no handoff. LoL/Valorant/3D suspensos.

---

# Checkpoint atual — 0.56.0 experimental
- Paulo pediu publicar imediatamente para jogar. CS 0.55.0, 70 organizações, commit e38db68567d0103a2471e16f73af533ca989807c em cs-game/cs-game-beta; Sacasfoot 0.56.0, posições e folha mensal, commit e982e5d104dcd73daa5acfc07cbf0495d32d8dbc em game/game-beta. Manifestos e blobs dos quatro canais verificados; não foi executado instalador real.
- Código consolidado na branch codex-056-experimental (preserva branch 0.55 e main). Handoff mínimo: development/checkpoint-056/HANDOFF.md. Testes de 13 formações e débito mensal aprovados; base real de posições e revisão visual ainda pendentes. Documentação detalhada para próxima atualização, conforme pedido.
- Próximo checkpoint: completar 0.56 (mercado/câmbio/cláusulas/parcelas, salários e rivais, fontes para posições), depois 0.57 conforme ROADMAP. Claude chefe conforme CLAUDE_LEAD; não retomar LoL/Valorant/3D. 

---

# Handoff atual — 22/12/2026 • 0.55.0-preview.1
- Prévia CS em `codex/checkpoint-051-integration`; 70 equipes, 61 elencos conciliados, 135 URLs de retratos e 27 escudos nos perfis HLTV, 167 registros por mapa, duas Majors de 32, eliminatórias e inscrição por mérito. Calendário 2027 com formatos adaptados; não é regulamento oficial completo. Veja [relatório completo](development/checkpoint-055/HANDOFF.md) e [fontes](development/checkpoint-055/SOURCES.md).
- Testes de lógica e regressões passaram. Não homologado visualmente/mobile/Windows; URLs remotas ainda não validadas na interface. CS 0.55.0 experimental publicado após autorização de Paulo, commit e38db68567d0103a2471e16f73af533ca989807c em cs-game/cs-game-beta; manifestos e blob verificados. Futebol segue 0.54.1. Nenhum save foi apagado ou substituído; saves existentes mantêm calendário anterior e expansão opcional. Main e canais de futebol intactos; prévia de integração registrada para o Claude.
- Paulo esclareceu que Arias foi SOMENTE exemplo: auditar sistema de posições de todo o Sacasfoot na 0.56, sem exceções isoladas. Critérios em ROADMAP.md e relatório. Reabrir calendário original aprovado, 0.56 financeiro e posições; 0.57 base/notícias/técnico/tutorial; 0.58 visual/geometria/mapa. LoL/Valorant/3D/fantasy/leilão suspensos.
- Claude mantém liderança e autorização de reformular/retirar/manter conforme CLAUDE_LEAD.md. Preserve histórico e chaves de save; não faça deploy sem homologação/autorização.

---

# Handoff — 22/12/2026 • 0.54.1 experimental
## Publicação
- Paulo autorizou publicar mesmo instável. 0.54.0 foi efetivamente publicada: game/game-beta em cb990df197e2f57e08b1813a86eb7852a338129e, cs-game/cs-game-beta em 7390f754e268941d4cfb796bdd72338c756c153d. Main permanece ab9f5be30582cc3d6dc22ec924886ece8a781e68; PR #1 em rascunho. Mantidos backups históricos pelos pais dos commits. Não fazer downgrade simples de manifestos (launcher só atualiza versão crescente).
- 0.54.1 é hotfix da mesma base 6c4edd966e0209b873aec8e04a49ee2097c767dd. Sem mudança de chave de save, schema, formato de backup ou launcher. Os mesmos HTMLs de origem foram usados (ver hashes do build anterior).
- Ler CLAUDE_LEAD.md (mandato de Paulo: Claude lidera e pode reformular, retirar, manter, inclusive conceitos, nomes, visual e animação), TEST_FEEDBACK_2026-12-22.md (todos os relatos e critérios), ROADMAP.md. Não implementar tudo em uma versão gigante.
- 0.54.1 efetivamente publicada e manifestos verificados em 4 canais: futebol game/game-beta 27aaaad50ba7c7d73542fe7f3beb346ef5b4c18f (SHA-256 a94e0fbe7af13ff9b4be61dd64aa32a3bd45f21f49ce89170a348c0fd3faabff, 4216603 bytes); CS cs-game/cs-game-beta 2a5ba2684db1c28096ed6cc8ac3ddffd2fe09b79 (SHA-256 1d933b9686580ef7e299b27b26b4ee2f3de6749af8fa8c06322dc5cd272c2ee0, 6442315 bytes). Fonte integrada no commit 9a45b454225030a5e2895f765fd8b21dadb48979. Versão de manifesto é 0.54.1; etiqueta interna SACAS_BUILD12 ainda é 0.54.0-preview.1, corrigir no próximo build para evitar confusão. Portal atualizado na branch de integração, não foi publicado no site principal nem mesclado main.
## Implementado
- Cinemática: vincular fechar/Escape antes de preparar a foto, clique fora, encerramento automático ao concluir cena automática, exceção de render fecha em vez de prender, falha de foto não impede fechamento. Reprodução manual continua disponível. Re-verificar em navegador real, especialmente animações com PNG e botão fechar.
- Propostas ao clube e contrato de contratação possuem campo de valor total em moeda corrente da tela; contraproposta usa pedido/mínimo fixos da negociação e concessão monotônica, aceitação determinística acima do pedido, sem aumentar porque o usuário ofertou mais. Limites antigos de caixa/mercado mantidos. Negociação de renovação, cláusulas, parcelas, câmbio, folha mensal REAL e arredondamento monetário completo ainda pendentes.
- Contratos: chip26 ativo com nome, imagem, posições, idade, salário, OVR, layout responsivo que não esconde identificação; a interface anterior não era alcançada pelo usuário. Por ora folha é legado por rodada, rótulo não promete folha mensal. Rever renovação e condições.
- Base: restaurado campo PNG no painel novo ac32 usando targetSaved8 que já existia; promove o próprio objeto do jogador e mantém foto. Peneira sem custo individual, mantém limite/cadência. Não foram importados jovens reais, notícias/competições ainda pendentes.
- Posições: aptidão explícita MEI/MD de Arias conforme relato; usa posições secundárias de fonte quando presentes; VOL isolado não é natural de MD/ME/PD/PE; distribuição de vagas e melhor XI considera aptidão. Não confundir inferências legadas por camisa com dados verificados. Auditoria de alinhamento visual de todas as formações e outras posições pendente.
- CS: seleção inicial lista os 50 times existentes e não só 16, filtros de tier INDICATIVO da base (não VRS validado); seleção dos 34 extras cria o mundo e usa seus elencos existentes/budget correto. Não importar duplicados. Cards contêm escudo em proporção preservada e lista dos jogadores. Não é expansão além dos 50 nem atualização de todos os retratos.
- CS: removidas janelas compulsórias no meio do round; mantém plano/compra antes do round, sem bloquear simulação. Ordens forçadas antigas ficam no código histórico mas não são disparadas. Testar tempo real e tutorial.
- Consulta de elenco: classificação atual de futebol abre diálogo de jogadores; painel em Início/Calendário CS expõe todas as equipes do ranking para consulta. Não modifica os times. Outras divisões/telas e validação de foto pendentes.
- Seleção dos Sonhos (nome provisório, chave de save dado preservada): troca grátis se nenhuma opção válida e reinício explícito se nenhuma seleção resolve; corrige rollback de mudança de formação. Retira ano dinâmico enganoso; banco histórico ainda não enriquecido.
## QA
- Testes novos em development/checkpoint-0541/tests; regressões de 0.51–0.54 mantidas, atualizadas apenas nas expectativas de nome e ausência de prompts. Ver test-results.txt. Sucesso local: 164 verificações novas somadas às três entradas; regressões de 72 simulações de futebol, 168 rounds CS + 48 rounds de teste das novas regras, 400 séries rivais/930 mapas, idade/número, backup e cenas. Zero interrupções compulsórias nas amostras. A inspeção de funcionamento da tela em Chromium não foi executada; não confundir com QA visual. Chromium local ainda ausente; teste de UI Playwright escrito e não executado. Sem teste Windows. 0.54 anterior teve falha visual de imagem faltante na CI; **não afirmar todas as fotos revisadas**: catálogo anterior 1471/7838 no futebol e 80/250 em CS, fontes necessitam revisão.
- Para reproduzir: checkout do commit 6c4edd9 em árvore separada; python development/checkpoint-0541/build.py CAMINHO_BASE CAMINHO_SAIDA (ou padrão de desenvolvimento); SACAS_ROOT=CAMINHO_SAIDA bash development/checkpoint-0541/run-tests.sh. Verificar hashes e versão. Não editar arquivos gerados diretamente sem atualizar fonte.
## Ordem daqui para frente
0.55: ampliar CS real além dos 50, ranking/map stats/tiers, qualificatórias, Major, imagens com fontes e validador. 0.56 Sacasfoot financeiro/negociações/posições/contratos (migração de salário mensal sem quebrar saves). 0.57 Sacasfoot base, treinador, Copinha/notícias/tutorial e cenas específicas. 0.58 radar e motores + auditoria visual. Dados históricos do minigame P5. Preservar calendário original; alternar managers por checkpoint, priorizar bugs críticos. Fotos são tarefa transversal. Não ativar LoL, Valorant, 3D, fantasy ou leilão.

## Histórico anterior
# Handoff — 22/12/2026 • 0.54.0-preview.1
## Base, publicação e colaboração
- Base exata acc4c61763fcb82680f7e6300a9a78ced79c6405 (0.53) na branch codex/checkpoint-051-integration, PR #1 em rascunho. Não sobrescrever trabalho do Claude; verificar HEAD e CI. Usuário autorizou publicar após concluir; a prévia privada pode ser publicada separadamente, mas o canal estável e instaladores exigem homologação dos testes abaixo.
- Laboratório 2D e prévias jogáveis privadas: https://sacas-laboratorio-animacoes.smallsquirrel6.chatgpt.site/ . A fonte reproduzível está em development/checkpoint-054/preview-template.html, build-preview.cjs e preview-2d.html. O 3D permanece arquivado e não é exibido no laboratório novo.
## Implementação
- Três entradas actualizadas (portal, CS e futebol) para 0.54.0-preview.1. Refação dos layouts de cenas, identidade preta/branca/amarela, cenários autorais distintos (estúdio/imprensa, palco CS, base, MVP), fotografia sem deformar, luz/reveal, composição responsiva em uma coluna no celular, line-up 5 cartas, conteúdo proveniente do save. Preserva controles, redução de movimento, replay, pular e velocidade. Não se trata de vídeo de pessoa real; são retratos em composição cinematográfica.
- PNG personalizado: proporção e transparência preservadas, até 768 px no maior lado, compressão PNG/WebP de maior qualidade, teto de 49.152 caracteres base64 incluindo prefixo (aprox. 36 KiB binários); não força redução para 160 px nem quadrado. Limite por foto protege storage; falhas de gravação seguem rollback do PNG anterior. Arquivo de backup local passa de 1,5 a 8 MB, strings longas aceitas apenas se formato de imagem válido; limite de armazenamento do navegador permanece. Fotos antigas abaixo da resolução não ganham detalhes; reenvio do PNG original necessário. Saves antigos são lidos, não modificados automaticamente; backup 0.54 com imagem >9950 caracteres pode não ser aceito por versões anteriores.
- Imagens reais: snapshot do ramo data de 22/12/2026 15:20:54 UTC, 1.471/7.838 atletas nas 12 ligas cobertas pelo antigo robô, NÃO em todas as ligas do jogo. 80/250 jogadores CS (16 equipes com escudos identificados no acervo; 50 têm elencos), URLs já registradas no código anterior; prioridade a originais oficiais conhecidos NAVI, FURIA, Vitality, demais fontes identificadas do acervo (HLTV, ESPN e Commons). Não afirmar que todas essas imagens foram capturadas/validadas novamente hoje. Fallback foto incorporada da mesma pessoa/escudo, sem imagem de pessoa diferente. No palco, imagem pequena é exibida no máximo em suas dimensões nativas. A coleta automática do CS anterior produziu 0/130, e não havia escudos das 34 equipes extras no seed. Catálogo fundido de maneira não destrutiva, valida host HTTPS, foto atual por identidade, backup temporário se fonte falhar.
- scripts/photo-refresh.mjs + scripts/cs-image-seed.json: candidato consulta todas as ligas do banco, testa conteúdo/magic e origem das imagens, fonte por atleta, ID ESPN, escudos, páginas oficiais com nick exato quando disponíveis, cobre 50 equipes no denominador CS e conserva dados anteriores quando fonte falhar. Nenhum inventário ou foto falsa é gerado; cobertura depende de fonte e licenciamento. Validação de URL e assinatura não substitui inspeção de identidade/atualidade da imagem. Não alterar LoL/Valorant. Atualização diária em data.yml proposta na branch, não acionada no ramo estável; o workflow preview-054 produz artefato candidato de dados e testes de navegador sem escrever na branch data.
## Testes e limitações
- Regressões de 0.51–0.53 reaprovadas em 3 entradas, inclusive CS 84 rounds/123 ordens, 200 séries/465 mapas com 50 equipes, futebol 36 simulações por entrada, idade/números, PNG legado. 16 novos testes de qualidade/cobertura/backup/markup em cada entrada e 18 do catálogo com servidor simulado, erro, autenticação de URL, magic, identidade e snapshots. Demo sintaxe compilada.
- Chromium local indisponível: /usr/bin/chromium existe como wrapper, binário /usr/lib/chromium/chromium não existe. Teste visual com Playwright escrito (aspect ratio/alpha/natural size/mobile/fechamento/erros), mas não executado localmente. Workflow preview-054 contém instalação do Chromium em runner. A prévia privada não é homologação do site, do instalador Windows, de saves reais antigos ou de 100% das imagens.
- Reproduzir: git worktree add --detach /tmp/sacas053 acc4c61763fcb82680f7e6300a9a78ced79c6405 ; node development/checkpoint-054/build.cjs /tmp/sacas053 /tmp/sacas054 ; SACAS_ROOT=/tmp/sacas054 bash development/checkpoint-054/run-tests.sh ; com Playwright/Chromium instalados, SACAS_ROOT=/tmp/sacas054 node development/checkpoint-054/tests/visual.cjs. Para demo, node development/checkpoint-054/build-preview.cjs /tmp/sacas054/app/index.html. Conferir CI e relatório real antes de liberar catálogo/estável.
## Próximo checkpoint 0.55 — expansão CS (solicitação expressa)
- O esBuild inicial tem somente 16 organizações (80 titulares). addTeams55 amplia a carreira a 50 (250 titulares), mas a seleção inicial não oferece todas. Corrigir seleção e importação sem alterar saves existentes. Expandir com times reais ativos, academias e regiões; auditar cada elenco, status, VRS, datas e fontes. Não fabricar equipes/jogadores nem reutilizar uma pessoa em dois elencos sem comprovação.
- Criar calendário com Major e circuito real por nível (regional, Tier 3/2/1, LAN, qualificatórias abertas/fechadas), elegibilidade por classificação/região, formato e data verificados, vagas/convites, progressão por mérito, premiações simuladas identificadas. Clubes modestos não entram automaticamente em torneio de elite. Melhorar busca e filtros de seleção. Validar equilíbrio, classificação, torneios, saves e cobertura de imagens; depois ampliar mercado/gestão. 3D, LoL e Valorant suspensos.
## Histórico anterior
# Handoff — 22/12/2026 • 0.53.0-preview.1
## Base e publicação
- Base exata e353f34a3326527b50891ab3245d18e5e6990a25 (0.52) na branch codex/checkpoint-051-integration, PR #1 em rascunho. Main permanece ab9f5be (0.49.0). Não mesclar, publicar canais estáveis ou gerar instaladores sem homologação. 
- Laboratório anterior foi disponibilizado em Site privado separado, https://sacas-laboratorio-animacoes.smallsquirrel6.chatgpt.site. Não altera jogo público. Usuário avaliou negativamente qualidade das fotos e 3D geométrico. Decisão: **suspender 3D, priorizar qualidade 2D e fotos**. Protótipo 3D apenas arquivado no GitHub; substituir laboratório por prévia 2D quando pronta.
## Mudanças
- Sacasfoot: prancheta pausada tem instruções individuais equilibrado/apoiar ataque/proteger posição. Alteram coordenada no campo, seleção real de portadores/receptores/finalizadores/recuperadores por posição e distância, desgaste. Não somam chance direta de gol. Instrução vale apenas na partida, salva em orders53; goleiros e atletas fora de campo excluídos. Adicionada cena de promoção da base após sucesso (foto/PNG, número e identidade da carreira).
- CS: ordens de posicionamento de ataque/defesa com descrição, janela de decisão pós-plantio, estado real de vivos/tempo/kit. TR cruza fogo, mantém posição perto da C4 ou busca cobertura mais afastada. CT cobertura, dupla ou priorização de kit próximo com tempo; não interrompe desarme já iniciado. Log real por round, sem bônus arbitrário por ordem. Destaque da série vitoriosa calculado no elenco do usuário por K-D+0,5A, não é MVP global; cena própria com estatísticas.
- Nenhuma alteração de chaves de save, elencos reais ou canais estáveis. LoL/Valorant pausados.
## Testes
- Regressões 0.51/0.52 + 84 rounds por entrada, 123 ordens, 200 séries/465 mapas por entrada. 36 simulações de futebol de 36 minutos, 12 sementes x 3 ordens por entrada, 9 sementes com lances distintos; equilíbrio 43 passes/9 chutes/7 recuperações, apoio 49/13/5, proteger 35/4/10 (amostra, não garantia). Verificação de desgaste, coordenadas, validação, promoção PNG. 24 rounds adicionais por entrada, 11 janelas pós-plantio TR e 12 CT com registro efetivo. Regra de kit/tempo e destaque da equipe verificados. Teste WebGL simulado continua no histórico; não aprovar 3D.
- Teste visual automatizado do laboratório privado bloqueado no login do navegador; publicação nativa confirmada, usuário avaliou visual e rejeitou o 3D. Sem homologação de web/mobile/Windows do jogo. 
- Reproduzir por git worktree add --detach /tmp/sacas052 e353f34a3326527b50891ab3245d18e5e6990a25 ; node development/checkpoint-053/build.cjs /tmp/sacas052 /tmp/sacas053 ; bash development/checkpoint-053/run-tests.sh (no checkout atualizado).
## Próximo checkpoint
1. Corrigir qualidade de imagens e animações 2D, foco em fotos oficiais adequadas, sem esticar, sem substituto fictício da pessoa, sem desfigurar PNG. Melhorar pipeline de compressão mantendo saves portáveis e limites de armazenamento; novo teste de validação e qualidade.
2. Refinar cenários, iluminação, narrativa de apresentação, visual de camisa e composição responsiva. 3D suspenso.
3. Homologar prancheta/ordens em navegador desktop e celular, fixtures, save antigo, partidas, mercado, imagens e instalador Windows; continuar mercado avançado e gestão após qualidade visual.
## Histórico anterior
# Handoff — 22/12/2026 • 0.52.0-preview.1
## Base e publicação
- GitHub Paulohmf1/sacasfoot. Branch existente codex/checkpoint-051-integration; PR #1 em rascunho. Base exata ed1e5d1e17d5990ceff212a16d6d37966d302fea (0.51.0-preview.1). Main não alterada (0.49.0).
- Atualização autorizada para subir checkpoints ao GitHub automaticamente; manter canais estáveis e instaladores intactos até homologação. Não fazer merge ou release automaticamente.
- Aplicado em app/index.html, cs/app/index.html e channel-preview/football/game.html. Código dividido em development/checkpoint-052/modules; não duplicar módulos no HTML.
## P1 — correções
- CS: kit de desarme CT com custo de US$ 400, compra individual e automática dos dois lados, reduz de 10 para 5 segundos. Compatível com save sem campo kitDefuse. Retomada envia o responsável à C4 e demais para cobertura, em vez de todos convergirem. Ordem de meio altera lanes de suporte; A/B muda objetivo. Corrigidos limites de visibilidade (inclusive ponto final e fumaça) e limpeza de callback ao abandonar round.
- Sacasfoot: melhor preenchimento do XI rival com jogadores saudáveis fora de posição quando há atletas suficientes, sem modificar posição original; evita erro ao atribuir gol com lista vazia ou só goleiro; empréstimos retornam à origem mesmo depois de trocar de clube, sem duplicação, pendências inconsistentes preservadas. Nenhum reset de save, edição de idade/número mantida.
## P2 — cenas 2D e laboratório 3D
- Cena de 6,5 s com luz, movimento, foto existente/custom PNG, escudo apenas como identificação, apresentação da camisa no futebol, line-up de cinco cartas no CS; identidades sem foto usam iniciais e indicação explícita.
- Futebol: eventos após closeDeal realmente mudar o atleta para o clube do usuário; empréstimo só após loanOffer13 retornar sucesso. CS: eventos após done46, signFree31 e answer31 confirmar entrada no elenco, esChoose criar equipe real e foundEs8 criar organização personalizada; durante tutorial, guarda última cena sem modal. Não disparar em simples redraw ou ao cancelar. Teste de interação desses caminhos no navegador ainda pendente.
- Controles pular/fechar, repetir, pausar, 1×/2×/4×, preferência de cena automática e reduced motion. Configuração em chave própria sacas.cinematics52; cache da última cena só na sessão e no objeto da carreira atual, não regrava save nem compartilha cena com uma carreira diferente. Repetir no painel de elenco/central/gestão.
- development/checkpoint-052/comparacao-2D-3D.html: demo offline e independente, com André Ramalho e escudo do acervo anterior (não nova validação), número e evento ilustrativos; PNG local opcional, mesma linha do tempo. WebGL verdadeiro, palco, personagem geométrico, camisa numerada, luz, câmera e foto exibida no painel. Não é escaneamento de atleta/fisionomia; não migrar o jogo para 3D. Fallback explícito se WebGL falhar.
## Testes e reprodução
- Com checkout do novo commit: bash development/checkpoint-052/run-tests.sh. Regressões anteriores + casos específicos de kit com contrafactual de 5/10s, lados, economia, limites/obstruções do radar, XI sem duplicações, empréstimo após troca de clube, crédito vazio, foto PNG e número no evento, escape de nomes, preferência, cinco cartões, PNG do CS e isolamento de cenas entre carreiras. Demo: scripts compilados e chamadas WebGL simuladas com matrizes finitas e câmera diferente; isso NÃO é teste de GPU nem visual.
- Para regenerar: git worktree add --detach /tmp/sacas051 ed1e5d1e17d5990ceff212a16d6d37966d302fea ; node development/checkpoint-052/build.cjs /tmp/sacas051 /tmp/sacas052 ; python development/checkpoint-052/build-demo.py /tmp/sacas051/app/index.html. Build rejeita divergência dos três HTMLs base por SHA-256. Test-results.txt é saída dos testes locais. 
## Próxima tarefa — prioridade
1. Homologar efetivamente em navegador desktop/mobile e instalador Windows; navegador local não tinha binário Chromium funcional. Abrir as três entradas, carregar cópias de saves antigos, verificar fotos, tutorial, round/C4, XI/cobertura, troca de número/idade, mercado e animações; checar desempenho WebGL e contraste.
2. Revisar IA rival/posicionamento e intervenções individuais do futebol de forma contrafactual; validar frequência de desarmes e retake, utilidades, compras e instruções do CS em jogo real. Nenhum motor considerado finalizado.
3. Estender biblioteca de cenas específicas (coletiva, treinador, treino, título; CS scrim/MVP/academia), só depois eventos interativos e delegação. Evoluir mercado com cláusulas, parcelamento, concorrência e condições pessoais; IA rival e circulação de técnicos; dados versionados com mais times e elencos reais. 
4. LoL/Valorant suspensos, basquete sem expansão. Não reativar minigames removidos, leilão e fantasy aguardam.
## Checkpoint anterior
# Handoff — 22/12/2026 • 0.51.0-preview.1
## Referências verificadas
Versão estável consultada = main ab9f5be30582cc3d6dc22ec924886ece8a781e68 (0.49.0, Claude). As três prévias anexadas tinham essas bases exatas; blobs verificados:
- app/index.html: 9f655cff73cee7f4f542df86ebae8043110ea938
- cs/app/index.html: 7b65efbe433b2970a9538cfdac16ccd921e4ea35 (também game.html do cs-game e cs-game-beta 27c8bd5)
- game.html de game/game-beta 9c8d006: 8bde21b56def97440224aa717a42fb379196c61a
Branch de trabalho: codex/checkpoint-051-integration. Não publicar/mesclar nem alterar canais estáveis sem aprovação.
## Alterações desta branch
- Integração 0.50/0.51 CS no portal e no CS standalone: movimento e radar, linha de visão, compras, granadas, C4 e critérios de fim, prorrogação, rival econômico, mercado, séries. Passa inicialização dos wrappers antes do startup.
- Numeração e idades no portal e preview de futebol standalone (channel-preview/football/game.html), não duplicar módulos; número 1–99, troca e persistência; idade não é alterada no sorteio/limpeza, idade aleatória só na fundação.
- Catálogo fixo com três minigames e três capas próprias; Dado mantém RNG e estado local, Trajetória preserva deck antigo, sem reset diário; LoL/Valorant ocultos das entradas principais, dados/saves mantidos.
- Módulos e build reprodutível em development/checkpoint-051. O HTML standalone de futebol é uma prévia, não substitui o game.html de canal estável. Não houve alteração de launcher, workflows, manifests, instaladores ou chaves de save.
## Testes realizados
Node VM com DOM/storage simulados: 17 checks catálogo + 200 idades + 1 número; numeração 12 e idade 600 tanto no standalone quanto via portal; 84 rounds / 84 ordens / 53 passos pós-plantio / 15 verificações de regra, mapa 16–14, 200 séries/465 mapas, 21 janelas/105 movimentos e 50 organizações em ambas as entradas de CS. Relatório em development/checkpoint-051/test-results.txt. Rodar `bash development/checkpoint-051/run-tests.sh`.
## Limitações e próximo checkpoint
- Chromium está sem executável funcional neste ambiente; teste visual real desktop/mobile, compatibilidade de saves existentes e instalador Windows não foram homologados. Não publicar.
- Próxima tarefa: QA em navegador das duas entradas do CS, da numeração/idade no futebol, do catálogo e de saves antigos; ajustar problemas verificados, validar desempenho e instruções de jogo. Só então primeira cena cinematográfica 2D específica e protótipo 3D da mesma situação. Ver ROADMAP.md.
- Não foram atualizados os elencos reais, nem implementadas as cenas, multiplayer ou instaladores. Rivais usam economia e atributos fictícios do jogo, não avaliações do mundo real. Renovações rivais são temporárias, copas avulsas ainda não usam o mesmo motor de séries.
- As datas e nomes atribuídos à próxima versão são de desenvolvimento; não significam lançamento.


## Publicação confirmada
- Site público versão 24 e API /api/version confirmando 0.62.0 (experimental). Commit do portal publicado: 9bc1c960f60627a834c43045f1092d5b68ea5df4; commit do Site: 51e171cb20cb57ead7ae98c4d269b55d9cfe8e01.
- game e game-beta confirmados em 28347bb4acba5a41c35db46ea53478b7ad3abf9c (0.62.0); cs-game confirmado em af485d4b5658f78e760f56acba6ab6c705321a80 (0.61.0). Main não alterada; este registro posterior é apenas documental. Instalador existente recebe a atualização de conteúdo ao consultar a sua branch; nenhum novo EXE compilado ou testado.
