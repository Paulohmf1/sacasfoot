# 2.0.24 — Aplicativos do Windows: salvar escalação e telas mais limpas (Claude, 27/12/2026)
- **Correção:** salvar ou renomear uma escalação não funcionava no Sacasfoot.exe. O botão usava uma janela do navegador que não existe no aplicativo. Agora há uma janela própria para o nome.
- **Escalações salvas:** a aba "Táticas" mudou de nome, o botão "Salvar esta escalação" fica no alto do campo e dá para salvar ou aplicar também na preparação da partida.
- **Sacasfoot no computador:** topo do clube, menu e aviso de jogo mais baixos; o conteúdo começa 220 px acima (539 → 319) e o campo aparece sem rolar. A aba Rodada mostra os jogos da rodada.
- **CS Manager:** as dicas viraram uma faixa abaixo do menu e não cobrem mais jogadores; saíram do aplicativo os minigames de futebol, "Compartilhar" e um "Voltar" sem destino.
Testes: Electron (salvar, renomear, cancelar, aplicar, preparação), 26 telas do Sacasfoot e 9 do CS em 1400×900, Sacasfoot também em 900×600, celular, 80 clubes, save antigo, temporadas dos dois jogos e minigames.

# 2.0.23 — Posições votadas pelos jogadores (Claude, 27/12/2026)

- Placar: sai a palavra "genérico". Quando a fonte só informa o setor, o jogador mostra só o setor (Defesa, Meio-campo, Ataque).
- Relatar › Posição de jogador: busca qualquer jogador do Placar (Copas e clubes), mostra as posições que o jogo usa e deixa votar nas que faltam (até 4 por jogador). O Placar tem um atalho "Faltou uma posição? Vote aqui".
- Regra (servidor c150a5e3): um voto por conexão (IP, guardado só como código com sal; IPv6 pelo bloco /64) por jogador e posição; a posição entra no jogo quando 5 pessoas diferentes votaram nela e elas são pelo menos metade de quem votou no jogador. Goleiro só pode ser goleiro, jogador de linha nunca vira goleiro e só valem setores vizinhos (defesa↔meio↔ataque). Até 20 votos a cada 10 minutos por conexão. As posições aprovadas somam às da fonte e substituem o setor quando a fonte só tinha o setor.

# 2.0.22 — Sacasfoot: fotos de CRB, América-MG, Vila Nova e Athletic-MG (Claude, 27/12/2026)
- **50 fotos novas**, com a camisa do clube: 20 do CRB, 16 do América-MG, 8 do Vila Nova e 6 do Athletic-MG. Os quatro não tinham nenhuma.
- **Elencos de dezembro (carreiras novas):** Vila Nova com André Luís (ex-Mirassol), César Martins, Eduardo Ribeiro, Lourenço e Kaká; América-MG com 11 reforços e 11 saídas; Zeca e Enzo no Náutico; Guilherme Parede na Chapecoense.
Testes: 80 clubes, homônimos, save antigo, 5 temporadas simuladas e minigames abrindo sem erro.

# 2.0.21 — Placar com posições da época, tela da campanha e ranking; Leilão com artilharia e notas (Claude, 27/12/2026)

- Placar Perfeito, posições: cada jogador mostra na lista todas as posições em que joga (LD, ZAG, LE, VOL, MC, MEI, MD, ME, PD, CA, PE). Nas Copas de 1970 a 2022 vale a posição em que ele atuou naquela Copa (Fjelstul World Cup Database, CC BY-SA 4.0), então o Messi de 2010 é meia/centroavante e o de 2022 centroavante/ponta direita. Sem dado da Copa, usa a posição da carreira na caixa de informações da Wikipédia (en) e, se faltar, a da Wikidata, só dentro do setor da Copa. Se nenhuma fonte detalha, o jogador aparece como "genérico" e pode jogar no setor inteiro. Clubes: posição da carreira (Wikipédia/Wikidata), sem fonte por temporada.
- Placar, quadro: toque numa vaga vazia para filtrar a lista; vagas verdes para o jogador escolhido e laranjas quando quem está lá pode ir para outra vaga livre; toque num escalado e depois numa vaga amarela para mudar de posição; aviso quando a vaga não serve.
- Placar, campanha: jogos em cartões com faixa colorida, painel ao lado com V-E-D, bolinhas dos jogos, velocidade e grupo. A velocidade agora muda de verdade (antes a tela era refeita a cada lance e o clique se perdia) e o ritmo ficou mais lento (Normal ≈ 5 s por jogo).
- Placar, ranking do desafio do dia: o resultado entra num ranking de hoje no servidor, com apelido e sem login (servidor f6b56d4d).
- Leilão: gols, assistências e notas de cada jogador; no fim, artilheiro, garçom, craque do campeonato, melhor goleiro e a tabela do seu time; artilharia ao lado da tabela durante o campeonato; online, todos veem os mesmos números.
- Tema claro: painéis do Placar (desafio do dia, online, lista, quadro, campanha, tabelas) e campos de texto dos minigames legíveis.

# 2.0.20 — Sacasfoot: fotos dos clubes que subiram para a B (Claude, 27/12/2026)
- **22 fotos novas**, com a camisa do clube: 11 do Santa Cruz, 5 da Ferroviária, 3 do Maringá e 3 da Inter de Limeira.
- **Dois reforços de dezembro:** Renan Henrique no Santa Cruz e Lucas Lovat, que trocou o CRB pela Ferroviária (carreiras novas).
Testes: 80 clubes, homônimos, save antigo e minigames abrindo sem erro.

# 2.0.19 — Minigames: histórico, sem cola e álbum do Placar (Claude, 27/12/2026)

- Placar Perfeito: barra do álbum (competições conquistadas e perfeitas), últimos 7 dias do desafio do dia com a sequência, e a seção "Artilharia e recordes" (artilheiros somados das campanhas, mais gols numa campanha, melhor XI, últimas campanhas). Campos novos no save (art, rec, hist); saves antigos seguem valendo.
- Leilão: histórico das campanhas contra bots e online na tela inicial (campanhas, títulos, melhor elenco, maior pechincha, melhor campanha, títulos por liga e as últimas 8), chave nova sacas.leilao100.hist com as últimas 60.
- Rastro: sem cola. Trocar de aba ou de janela, ou minimizar, durante um escudo conta como erro naquele escudo, contra o bot e online (servidor f894f6c6). Regra avisada antes da partida.
- Guia "Como jogar" com as regras novas.

# 2.0.18 — Sacasfoot: camisas nas cores certas (Claude, 27/12/2026)
- **Séries B, C e D:** quando a textura do uniforme não carregava, a camisa saía com cor sorteada (Floresta e Itabaiana de roxo, ABC sem listras). Agora cada clube aparece nas próprias cores, também sem internet.
- **Fim da terceira camisa cinza.** Entraram as terceiras lançadas por Santa Cruz (preta e dourada), CRB (listrada), Ceará, Cuiabá, Botafogo-SP, Criciúma, Fortaleza, Náutico e América-MG; quem não lançou terceira ganhou uma nas cores do clube.
Testes: 80 clubes brasileiros e 846 do mundo com três camisas, temporada inteira, save antigo e minigames abrindo sem erro.

# 2.0.17 — Sacasfoot: divisões de 2027 (Claude, 27/12/2026)
- **Acessos e rebaixamentos de 2026 aplicados** nas quatro divisões. Subiram para a A: Novorizontino, Juventude, Vila Nova e Fortaleza. Caíram para a B: Botafogo, Internacional, Remo e Chapecoense. Vale para carreiras novas; as salvas ficam como estão.
- **Elencos reais de Maringá, Ferroviária, Santa Cruz e Inter de Limeira**, que subiram para a B; 22 jogadores da Ferroviária com foto oficial.
- **Libertadores e Sul-Americana da primeira temporada** com os classificados de verdade.
- Técnicos novos: Paulo Pezzolano (Botafogo), Juan Pablo Vojvoda (Fortaleza), Fábio Matias (Sport) e Luizinho Lopes (CRB).
- Na escolha do clube, a colocação mostra em qual série foi a campanha de 2026. Escudos de Ypiranga-RS e Nacional-AM entraram e o do Maringá deixou de sumir no fundo branco.
- **Backup:** arquivos com carreira nas Séries C e D ou em ligas do mundo eram recusados ao importar. Corrigido.
- A Série C real terá 24 clubes em 2027; no jogo continuam 20.
Testes: carreira aberta com os 80 clubes, cinco temporadas inteiras com virada de ano, save antigo, homônimos, Leilão e todos os minigames abrindo sem erro.

# 2.0.16 — Sacasfoot: elencos do Brasileirão atualizados (Claude, 27/12/2026)
- **Elencos de 22 clubes** das Séries A e B conferidos nos sites oficiais hoje: quem chegou, quem saiu, números e posições. Vale para carreiras novas; as salvas ficam como estão.
- **129 jogadores a mais com foto oficial** e 46 fotos antigas refeitas com o mesmo fundo das novas.
Testes: carreira aberta com os 40 clubes, save antigo, homônimos e todos os minigames abrindo sem erro.

# 2.0.15 — Sacasfoot: mais fotos no Brasileirão (Claude, 27/12/2026)
- **69 fotos oficiais novas** nas Séries A e B, com a camisa atual: São Bernardo e Londrina (não tinham nenhuma), Athletico-PR, Grêmio, Ceará, Mirassol, Cruzeiro e outros.
- Renan Lodi com a foto certa do Atlético Mineiro.
- O goleiro Santos, do Athletico, aparecia com o escudo do Santos no lugar do rosto. Corrigido.
Testes: homônimos, save antigo, carreira e todos os minigames abrindo sem erro.

# 2.0.14 — Revisão do site (Claude, 27/12/2026)

- Menu do topo: Início · Managers · Minigames · Saves · Como jogar. Atualizações saiu do menu: tocar no número da versão (faixa da página inicial ou rodapé) abre a mesma janela.
- Nova página Minigames, com os quatro cartões e como jogar com amigos; Managers mostra os dois jogos com os mesmos cartões da página inicial (sem os filtros Todos/Futebol/E-sports).
- Como jogar: abas Começo e Minigames reescritas (saíram Seleção dos Sonhos, Trajetória, Intruso, Conexões e Mais ou Menos; entraram Placar Perfeito, Leilão, Rastro, Da Base ao Topo e salas online). Aviso do Windows com o mesmo texto no guia e na página inicial.
- Saves: LoL e Valorant só aparecem para quem tem save deles (com o selo "Em reforma" sem cobrir o nome); "Resultados" vazio some; o recado sobre "armazenamento anterior" virou instrução de backup.
- Managers, Saves e o guia com a fonte e o tema claro/escuro do site.
- Página inicial: textos do destaque, do CS Manager, da faixa e dos quatro minigames com o que cada um faz; quadro do Windows em três linhas.

# 2.0.13 — Sacasfoot: fotos oficiais em 37 ligas (Claude, 27/12/2026)
- **9.798 jogadores de fora do Brasil com foto oficial atual**, com a camisa do clube (eram 4.753). Novas: segundas divisões de Inglaterra, Espanha, Itália, França, Holanda e Alemanha quase completas; Japão, Austrália, Suécia, Dinamarca, Arábia, África do Sul, Costa Rica, Índia, Venezuela, Bolívia, Rússia e segunda divisão dos EUA.
- **Jogadores de mesmo nome** em clubes diferentes não trocam mais de foto; na dúvida aparece a silhueta.
- Foto quebrada do Renan Lodi removida.
Testes: homônimos, save antigo, carreira, liga do mundo e todos os minigames abrindo sem erro; varredura de rosto em 10.411 fotos.

# 2.0.12 — Leilão online: leitura do rival antes do jogo (Claude, 27/12/2026)

- Antes de cada jogo da sala, 10 s com a formação do rival e os ataques em que ele rende mais, para todos ajustarem a tática; contagem regressiva no pré-jogo e no intervalo.

# 2.0.11 — Leilão: leitura do rival antes do jogo e reservas no mercado online (Claude, 27/12/2026)

- **Antes do seu jogo** (contra bots): o jogo para no 0', mostra a formação e a variante do rival e os dois ataques que o elenco dele faz melhor, para você escolher a tática; depois "Começar o jogo".
- **Mercado online com reservas dos clubes:** 3 por vaga das formações da sala, com nota abaixo da média dos lotes (como no jogo contra bots).
Testes: lei205, lei110, leion207 (agora confere as reservas no mercado online) e auditoria do Sacasfoot sem erros; tela conferida em 390 px.

# 2.0.10 — Leilão: servidor ao vivo no ar, posições conferidas, quadro no celular (Claude, 27/12/2026)
- Servidor de salas publicado com o campeonato do Leilão online ao vivo (quadro, tática, intervalo, pênaltis, espectador); a final do teste online130 no servidor real foi jogada ao vivo.
- **Posições conferidas:** quando a página da Wikipédia casada não tem nenhuma posição do setor do jogador, ela é descartada (era outra pessoa), e posições a dois setores de distância são cortadas. Ex.: Pedro (Flamengo) aparecia como zagueiro e centroavante; agora só centroavante. 2.565 jogadores com posição de dado.
- **Quadro no celular:** lances em cima e os dois times lado a lado; botão do 2º tempo acima da tática; táticas em duas colunas.
Testes: lei205, leion207, lei110 e auditoria do Sacasfoot sem erros; telas do Leilão conferidas em 390 px.

# 2.0.9 — Leilão online igual ao contra bots no campeonato (Claude, 27/12/2026)
- **Rodada ao vivo para a sala toda:** o servidor joga minuto a minuto; cada um vê o quadro do próprio jogo (placar, tempo, táticas, escalações com gols, lances).
- **Tática no online:** como ataca e como marca, na escalação e durante o jogo; intervalo de 12 s para todos ajustarem; bots respondem no intervalo. Mesma conta do jogo contra bots (posição natural, improviso, variante).
- **Pênaltis cobrança por cobrança** no mata-mata; pontos corridos sem pênalti.
- **Eliminado/folga:** assiste ao jogo que quiser da rodada, só resultados ou sai da sala.
- **Reposicionar durante o leilão** também no online.
- Sem a versão nova do servidor, o site continua funcionando no modo antigo (rodadas a cada 7 s).
Testes: checkpoint-160/tests/leion207.cjs (duas pessoas com o servidor rodando localmente: reposiciona no leilão, tática chega ao servidor, quadro e intervalo ao vivo, espectador, campeonato até o fim), hosting/salas/tests/sim.mjs (campeonato ao vivo com intervalo e pênaltis só no mata-mata), lei205, lei110, online130 (servidor real), pon170 e auditoria do Sacasfoot sem erros.

# 2.0.8 — CS: fotos e escudos (Claude, 26/12/2026)
- 13 fotos novas de jogadores com a camisa atual (Betclic, SAW, Chinggis Warriors, fnatic, K27): 336 de 350.
- Escudos de PRIVATE e KOI: os 70 times têm escudo.

# 2.0.7 — Leilão e Placar: desenho das variantes e reposicionar no campo (Claude, 26/12/2026)
- **Desenho fixo por formação e variante** (Leilão e Placar Perfeito): cada uma das 8 formações tem o seu desenho na defensiva, equilibrada e ofensiva. Na defensiva os dois volantes jogam lado a lado atrás e o meia vai à frente (como Pirlo/Gattuso com Seedorf adiantado); na ofensiva os meias sobem. Saiu o empurra-empurra das linhas, que era só visual.
- **A variante mexe no jogo** de verdade no Leilão: volante a mais soma na defesa, meia/ponta a mais soma no ataque, além de quem joga em cada vaga.
- **Leilão não para mais** quando você ganha um jogador: ele entra na vaga mais parecida e o próximo lote segue. Para mudar, toque nele no seu campo (agora maior) e depois na vaga: as vagas ficam verdes (posição dele), amarelas (parecida) ou vermelhas (fora). No campo, jogador em amarelo = posição parecida, em vermelho = fora da posição; sem números. Vale no leilão, no mercado (que agora mostra o seu campo) e na escalação. Fora da posição continua pesando no jogo (longe da posição pesa mais); só o gol é exclusivo do goleiro.
Testes: lei205, lei110, online130 (servidor real), pon170, test090 e auditoria do Sacasfoot sem erros; desenho das 24 variantes conferido em imagem.

# 2.0.6 — Sacasfoot: camisas (Claude, 26/12/2026)
- Nenhum clube fica com duas camisas iguais: 1.016 conferidos. Sem a textura real, a camisa 1 usa o padrão tradicional do clube (listras, faixa).
- Texturas reais das camisas 1 e 2 dos 20 clubes da Série A dentro do jogo, sem depender de internet.

# 2.0.5 — Leilão: posições de verdade, formação fixa, tática no jogo, quadro e pênaltis ao vivo (Claude, 26/12/2026)
- **Formação e variante só na sala:** escolhidas antes do leilão (variante defensiva, equilibrada ou ofensiva, com o desenho das vagas na tela) e fixas até o fim; bots sorteiam as deles. Sumiram os botões de formação do leilão, da escalação e do jogo.
- **Mais de uma posição por jogador:** campo "posição" da Wikipédia (pt e en) para 2.681 jogadores das sete ligas, mais as trocas naturais de lado (ponta-esquerda joga de meia-esquerda, meia ofensivo de meia central etc.). Ex.: Bruno Henrique PE/PD/ME/MD. Quem não tem dado na Wikipédia segue com a posição do Sacasfoot ou o setor.
- **Você escolhe a vaga** quando ganha um jogador que serve em mais de uma (ou só improvisado). Improvisado: mesmo setor −6, setor vizinho −12, longe não pode. Marcado no campo e no quadro; dá para mudar depois na escalação, que não deixa pôr ninguém onde ele não joga.
- **Lotes por vaga:** se alguém joga com meia-direita/meia-esquerda, esses jogadores entram no leilão.
- **Mercado por vaga:** escolha a vaga e veja quem joga nela (natural primeiro, improvisados marcados); além das sobras, entram 3 reservas dos clubes por posição, mais baratos.
- **Tática de jogo (não mexe na formação):** como ataca (pelas laterais, toque pelo meio, bola longa, contra-ataque) e como marca (pressão alta, bloco médio, bloco baixo). Cada ataque depende dos jogadores das vagas certas e rende mais ou menos contra cada marcação; dá para mudar durante o jogo e no intervalo, e os bots respondem no intervalo. Teste de equilíbrio: a escolha muda o saldo de vitórias em até ~30 pontos percentuais entre times iguais, sem apagar a diferença de qualidade.
- **Quadro do jogo:** placar, barra de tempo, táticas dos dois, escalações com quem fez gol, lances e intervalo.
- **Pênaltis cobrança por cobrança** no seu jogo; só no mata-mata (pontos corridos não tem pênalti).
- **Eliminado continua na sala:** assiste ao jogo que quiser até a final, pula para os resultados ou sai.
- Foto do Renan Lodi (recorte só da camisa) fora do Leilão.
- Online: formação e variante na sala também (o servidor ainda aceita mudança no meio; a versão nova do servidor, que bloqueia e usa as posições naturais, aguarda aprovação).
Testes: checkpoint-160/tests/lei205.cjs (novo), lei110 (ajustado ao intervalo e à escolha de vaga), online130 (servidor real), pon170, skip160, rastro140, test090 e auditoria do Sacasfoot sem erros.

# 2.0.4 — Sacasfoot: 109 fotos oficiais novas (Claude, 26/12/2026)
- Fotos dos sites oficiais dos clubes, rosto e camisa atual: Corinthians completo; Vitória, Internacional, Bragantino, Novorizontino, Atlético-GO, Sport, Náutico, Fortaleza e outros. Série A 396/525, Série B 218/512.

# 2.0.3 — CS: ângulos da Cache (Claude, 26/12/2026)
- Cache com 31 ângulos marcados pelo Paulo (16 de CT, 15 de TR) e três coberturas a mais. Defesa em 50% na simulação. Os sete mapas estão completos. Sacasfoot sem mudanças.

# 2.0.2 — CS: Nuke de dois andares com as marcações do Paulo (Claude, 26/12/2026)
- Cobertura, vara, ponto cego e 28 ângulos (15 de CT, 13 de TR) nos dois andares, valendo na partida. Equilíbrio conferido em simulação (48% para a defesa). Sacasfoot sem mudanças.

# 2.0.1 — Rastro: pular tempo conta o que está escrito (Claude, 26/12/2026)
- **Correção (relato do Paulo):** no Rastro contra o bot, quem escrevia o nome e apertava "⏩ Pular tempo" sem clicar em "Chutar" perdia a resposta: o texto do campo era descartado. Agora o que estiver escrito conta como chute antes de pular.
- **Correção junto:** com chute errado, pular tempo podia resolver o escudo duas vezes e saltar um escudo inteiro. Agora fecha uma vez só.
Testes: skip160.cjs ganhou os dois casos (falha na versão anterior, passa nesta); rastro140, rastro_online140 (servidor real), pon170, lei110 e auditoria do Sacasfoot sem erros.

# 2.0.0 — CS Manager refeito, Nuke em dois andares e Editor de times na aba própria (Claude, 25/12/2026)
- **Semana do CS** em três passos: decisões, plano e relatório. Uma decisão por vez, com o efeito de cada resposta. O plano tem três blocos de dias, planos prontos e a previsão de como o time termina. O relatório conta o que aconteceu.
- Atividades novas: Treino individual e Dia em grupo. Treino repetido ou com time cansado rende menos; sem jogar junto, a sincronia cai. 11 decisões novas e acontecimentos durante a semana. "Deixar com a comissão" resolve as semanas até o torneio.
- **Todas as telas da carreira do CS refeitas:** Início, Semana, Elenco (Jogadores, Papéis e química, Mapas), Calendário, Finanças e Organização; Mercado e Preparação no mesmo visual. Um botão amarelo mostra sempre o próximo passo. Linha da temporada com os sete torneios.
- Time de elite não recebe mais meta de patrocinador sobre torneio de acesso que não disputa. Aviso explica o resultado da classificatória e do torneio.
- Treino de mapa pago da Organização saiu: treinar mapa agora é só na Semana.
- **Nuke:** andar de cima e de baixo lado a lado, ligados por rampa, Secret e duto (que só desce). Os jogadores se dividem entre os acessos.
- **Sacasfoot:** Editor de times na aba Editor do Clube e num link discreto na escolha do clube.

# 1.9.2 — CS: os sete mapas com as marcações do Paulo (Claude, 25/12/2026)
- **Ancient e Anubis:** cobertura, vara, ponto cego (Ancient) e ângulos de CT e TR valendo na partida.
- **Cache e Nuke:** cobertura marcada; vara e ponto cego na Cache. Ângulos ainda não marcados nesses dois mapas.
- Equilíbrio CT/TR conferido em simulação nos quatro mapas. Sacasfoot sem mudanças nesta versão.

# 1.9.1 — revisão geral das telas e mapas do CS marcados pelo Paulo (Claude, 25/12/2026)
- **Clube:** as abas Visão geral, Estádio e Finanças estavam escondidas; voltaram. Ingresso, carga do visitante, obras, patrocínio e balanço abrem de novo, com os valores no formato certo.
- **Elenco › Funções** abria vazia; capitão e batedores aparecem. **Análise** sem avisos antigos de improviso.
- **Contratos** no celular não sobrepõe mais; amarelo só para quem vence nesta temporada. **Prêmios** não estoura a largura.
- Mesmo fundo, borda, canto, título e espaço em todas as telas da carreira. Menu do celular mais baixo. Textos corrigidos.
- **CS, mapas:** Inferno, Mirage e Dust II com a cobertura, vara, ponto cego e ângulos marcados pelo Paulo. A defesa segura os ângulos, larga quando o ataque entra no bomb; o ataque se prepara neles e os usa depois do plant. Equilíbrio CT/TR conferido em simulação.
- **CS:** saiu o botão Editor de mapas; relógio do round menor e fora do mapa; lista de organizações sem recados internos e legível no celular; torneio sem vaga não mostra mais "Entrar".

# 1.9.0 — Sacasfoot: metas, investidor que cobra, olheiros, conversas e planos; CS Manager: metas e aplicativo atualizado (Claude, 25/12/2026)
- **Metas da diretoria** (Clube › Diretoria, tela refeita): liga, copas, estadual, caixa e jovens, conforme a força do elenco. Até a 2ª rodada dá para negociar (cauteloso, equilibrado, ambicioso com verba extra). Cada meta decidida mexe na confiança; no fim do ano há balanço e bônus.
- **Investidor:** mostra o que vai cobrar antes de fechar. Cumprindo, coloca mais 25%; falhando, retira até 15% e pode ir embora. Pode ser procurado no começo de cada temporada.
- **Olheiros** (Mercado › Olheiros): até três, com nível e salário; missão por região, posição e perfil; relatório com nota, faixa de força e potencial (margem de erro) e proposta dali mesmo, inclusive para outras divisões e outros países.
- **Conversa com jogador insatisfeito** (Mensagens): motivos reais (minutos, posição, salário, resultados, promessa quebrada), personalidade, duas etapas e promessas que o jogo cobra. Dá para chamar quem está com a moral baixa.
- **Planos de evolução** (Treino): mudança de posição por etapas (perde 30%, 16%, 7% e nada), com sugestões da comissão. A preparação da partida mostra quanto cada improvisado perde.
- **Finanças de fora do Brasil:** o custo fixo quebrava os clubes estrangeiros (Fulham perdia £ 940 mi no ano). Recalibrado pelo porte do clube.
- **CS Manager:** metas da organização na temporada, com confiança dos donos, bônus e corte de verba. O aplicativo do CS, parado na 0.71, passa a usar o mesmo jogo do site; saves antigos abrem sem perda.

# 1.8.0 — Minigames: escudos no Placar, Placar online, fotos das ligas de fora no Leilão (Claude, 25/12/2026)
- **Placar Perfeito com escudos:** escudo do clube ao lado do time sorteado, dos adversários, do box score e do cartão final (134 clubes: ESPN e Wikipédia, conferidos um a um); seleções seguem com bandeira.
- **Placar Perfeito online (pronto; liga quando o servidor de salas for atualizado):** sala de 2 a 8 pessoas com código/link no mesmo servidor do Leilão e do Rastro. O dono escolhe competição, modo e dificuldade; todos recebem a mesma semente (mesmos sorteios), cada um escolhe formação e estilo, monta o XI e simula; a sala mostra a classificação (placar perfeito > campeão > vitórias > derrotas > saldo > overall), com empate quando tudo bate, e "Jogar outra rodada". A rodada da sala não conta como desafio do dia. O cartão "Online com amigos" só aparece quando o servidor responde que tem o Placar.
- **Fotos das ligas de fora no Leilão:** usa a base de imagens do Sacasfoot (PHOTO170 e pacotes por liga do branch fotos, que já descartam camisa de clube anterior) e, onde ela ainda não chega, 1.707 recortes do TheSportsDB casados pelo clube atual do jogador (Premier League, La Liga, Serie A, Bundesliga, Ligue 1 e Argentina). Sem foto aprovada continua a silhueta.
- Menu do topo marca "Início" também na sala online do Placar; tema claro vale nela.
Testes: checkpoint-160/tests/pon170.cjs (duas pessoas, servidor de salas rodando localmente ligado ao WebSocket do navegador: mesma semente e mesmo primeiro sorteio, classificação fecha, desafio do dia intacto), hosting/salas/tests/placar.mjs e sim.mjs, skip160, rastro140, lei110, test090, 0.70 (save da 1.7.1 na 1.8.0) e auditoria do Sacasfoot (checkpoint-170/tests/audit.cjs) sem erros.

# 1.7.1 — Sacasfoot: camisa sem textura deixa de ser lisa (Claude, 25/12/2026)
- Quando a textura original não carrega, a camisa sai com gola, punhos, barra e estampa nas cores do clube (na 1.7.0 podia sair toda lisa).

# 1.7.0 — Sacasfoot e CS: fotos, escudos e uniformes refeitos (Claude, 25/12/2026)
- **Fotos do futebol:** 504 atletas das Séries A e B com foto oficial recortada no rosto, mesmo enquadramento e embutida (abre sem internet). Ligas de fora por pacotes baixados só quando a liga aparece (branch `fotos`): Premier League 524, La Liga 456, Serie A italiana 332 (em andamento) e as próximas entram sem atualizar o jogo.
- **Escudos:** todos os clubes brasileiros (Séries A a D e estaduais) e 846 do mundo com escudo real; os 6 sem escudo publicado ganham um brasão nas cores do clube. Saiu a placa branca de trás; escudos escuros usam versão clara ou contorno. Escudo também no Estadual, na próxima partida, nas movimentações e nas notícias.
- **Uniformes:** desenho refeito com a silhueta e as proporções do uniforme original (na 1.5 as mangas saíam com pedaços brancos). As texturas passam a vir dentro do jogo ou num pacote (10 clubes da Série A completos nesta publicação, os demais entram pelo pacote): o endereço da Wikimedia recusa muitos pedidos seguidos e a camisa caía na lisa.
- **CS Manager:** escudos e fotos nunca apareciam (o HLTV bloqueia uso em outro site). Agora 68 de 70 organizações têm escudo real e 323 de 350 jogadores têm foto com a camisa atual; sem foto, silhueta. Início sem painéis sobrepostos, menu sem encostar no caixa, fichas do Elenco sem vazio, dica de uma aba não cobre os botões de outra.
- **Correções do Sacasfoot:** painel Jogadores mostrava o caixa 10 vezes maior; no lugar do saldo fixo entra a previsão para o fim do ano; moeda da liga em propostas e movimentações; foto errada nas notícias de transferência; clube da IA não revende o mesmo atleta na mesma temporada nem compra acima de 34 anos; Mateuzinho e mais 4 na posição certa; garotos da base com silhueta no lugar das iniciais; artilharia, assistências e notas com rosto.

# 1.6.0 — Minigames: escudos de todos os clubes, pular tempo no Rastro, visual revisado (Claude, 25/12/2026)
- **Escudos:** Rastro agora tem escudo em 1.541 dos 1.604 clubes (antes 410): Commons quando há e, nos outros, a imagem do artigo do clube na Wikipédia (en/pt/es/it/de/fr/nl/ar). Os 63 restantes seguem com o escudo próprio de iniciais. No Leilão, o escudo do clube aparece ao lado do nome do jogador (lote, mercado, elencos): Brasil pelo mesmo escudo do Sacasfoot, ligas do mundo pela base de ligas.
- **Rastro contra o bot:** botão "⏩ Pular tempo" fecha o escudo na hora; o bot ainda dá o chute dele (acerta, erra ou passa) antes de resolver. Depois de cada ponto, "Próximo jogador →" para seguir sem esperar. A foto na revelação saiu (regra de fotos).
- **Fotos do Leilão pela regra do Paulo:** só as aprovadas (PHOTO150 do Sacasfoot: rosto, atual, camisa do clube atual); sem foto aprovada, silhueta limpa. Saíram as do Commons/Wikidata, que podiam ser de clube antigo. Hoje as aprovadas cobrem só elencos brasileiros; ligas do mundo ficam em silhueta até haver fotos revisadas.
- **Página inicial:** minigames em grade de 4 (2 no tablet, 1 no celular), sem cartão sobrando; cartão do Rastro com escudos reais; faixa de versão mostra a versão atual e respeita o tema claro; arte do Placar fica escura no tema claro.
- **Minigames:** menu do topo marca "Início" (antes marcava "Carreira"); Leilão com título antes do seletor "Contra bots / Online" e sem a frase "Jogar com amigos: em breve"; Rastro com painel "Como fica na partida" ao lado e cabeçalho empilhado no celular.
Testes: checkpoint-160/tests/skip160.cjs (pular tempo: fecha o escudo, bot responde), rastro140, rastro_online140 (servidor real), lei110, online130, test090 e 0.70 (save da 1.5.0 aberto na 1.6.0 + temporada completa).

# 1.4.1 — ajuste (Claude, 25/12/2026)
- A tela de entrada (só a marca, para o menu antigo não piscar no F5) agora some assim que a página monta, mesmo com a aba em segundo plano; antes podia esperar até 9 s.

# 1.4.0 — Minigames: Rastro, estilo que muda funções, tema claro e acabamento (Claude, 25/12/2026, publicado)
- **Rastro (novo, nome provisório):** 1x1, primeiro a 5. Escudos aparecem um por vez, na ordem da carreira; 20 s por escudo para os dois chutarem ao mesmo tempo. Os dois acertam = anulado; um acerta = ponto; ninguém = próximo clube. Sugestões de nome enquanto digita (aceita apelidos e sobrenome único). Contra o Bot Matador ou online 1x1 (sala com código/link no mesmo servidor do Leilão; o nome do jogador só chega ao navegador depois da revelação). Níveis Fácil (45 craques), Médio (233) e Difícil (1.444). Banco: Wikidata (clubes com data de início, sem seleções/base, só masculino); escudos do Commons quando há (410 de 1.604 clubes; os outros ganham um escudo próprio com iniciais).
- **Estilo muda funções (Placar Perfeito e Leilão 11 em campo):** defensivo põe volante a mais, ofensivo troca volante por meia/ponta (ex.: 4-3-3 defensivo = 2 volantes + meia; ofensivo = 1 volante + 2 meias). Trocar o estilo reorganiza o time nas vagas novas; online a sala guarda "formação|estilo".
- **Acabamento:** Barlow 400–800 de verdade (antes 700–900 eram negrito sintético) e títulos em Barlow Condensed, sem "font-synthesis", botões com transição/foco visível, números tabulares. Vale no site e nos minigames; Sacasfoot e CS não mudam.
- **Tema claro/escuro:** botão ☀/☾ na barra do topo (salvo em sacas.tema). O build troca as cores fixas dos módulos do site/minigames por variáveis com a cor escura de reserva, então o escuro continua idêntico.
- **F5 sem piscar o menu antigo:** CSS no topo do <head> esconde o menu lateral antigo desde a primeira pintura e mostra só a marca até a primeira tela montar.
- **Link compartilhado:** título sem versão e metadados og:* (a pré-visualização não fica presa a uma versão). Worker do portal preparado (hosting/cloudflare/_worker.js) para buscar o HTML pelo commit exato do canal (atualiza em ~1 min em vez de ~5–10 min) — deploy pendente de aprovação.
Testes: checkpoint-140/tests/rastro140.cjs (bot), rastro_online140.cjs (duas pessoas no servidor real; nome não vaza antes da revelação; chute do rival escondido até resolver), lei110, online130, 0.70 (save 0.69), 0.93, 0.94, 0.96, csaudit100 e auditoria do Sacasfoot sem erros.

# 1.3.1 — Leilão: relógio fluido, bots com estratégia, fotos revisadas (Claude, 25/12/2026)
- Relógio do lote desenhado a cada quadro da tela (antes pulava de 0,2 em 0,2 s) e o cartão, os lances e os rivais só são redesenhados quando algo muda: some o "travado".
- Não aparece mais quantos jogadores vão a leilão nem quantos faltam (nem a estimativa de tempo na sala). Os técnicos da sala continuam visíveis, com nome.
- Bots novos (offline e online): cada um tem estilo (craque, equilibrado, econômico), valoriza posição escassa e planeja o dinheiro por vaga. Só os 3 mais interessados disputam cada jogador; abrem com lance de verdade, respondem quando são cobertos com tempo de reação de gente (0,6–2,2 s; mais rápido no fim) e desistem no próprio teto. Medição em 75 lotes: 3,1 lances e 1,6 interessados por jogador (antes, enxurrada de +1); quando você cobre um lance, o bot responde em 9 de 12 casos, em ~1,2 s, se ainda vale para ele.
- Fotos: removidas as associadas só pelo nome na Wikipedia (origem das fotos de outra pessoa); ficam as do Wikidata conferidas por nome e clube. Base: 1.173 fotos.
- Servidor de salas atualizado com os mesmos bots e sem enviar a quantidade de lotes.

# 1.3.0 — Leilão online com amigos (Claude, 25/12/2026)
- Novo servidor de salas: Worker "tadesacas-salas" (https://tadesacas-salas.nossavi.workers.dev) com um Durable Object por sala. É um servidor só para todos os minigames online: cada sala guarda qual jogo roda; o próximo (o jogo da trajetória) entra no mesmo servidor.
- Leilão › "Online com amigos": seu nome, Criar sala (código de 6 letras + link ?sala=CÓDIGO) ou Entrar com código. Quem cria escolhe liga, 5/11, formato, bots, mercado e overall; cada um escolhe a própria formação.
- O servidor é dono do relógio, dos lances, dos bots, do mercado e do campeonato: todos veem o mesmo segundo. Lance digitado e atalhos iguais ao modo contra bots. Quem ficar parado por 4 jogadores seguidos (ou cair) é conduzido por um bot até voltar; quem cair reconecta pelo mesmo link e recupera o time.
- Mercado online: compra direta das sobras (quem pedir primeiro leva) e propostas de troca entre pessoas, com Aceitar/Recusar do outro lado; trocas com bots respondem na hora. Cada um marca "Terminei"; quem criou a sala pode seguir sem esperar.
- Campeonato online: uma rodada a cada 7 s para a sala toda, estilo mudável entre rodadas; mata-mata com 5 pênaltis e alternadas. Tela final mostra o chaveamento quando é só mata-mata.
- Site: a política de segurança (CSP) do worker do portal passou a liberar só o WebSocket do servidor de salas (deploy Pages 864d5247); sem isso o navegador bloqueava a conexão.
- Salas somem 6 h depois de criadas; limite de 20 salas por IP a cada 10 min; só o site oficial (e o app) podem abrir salas.
Testes: hosting/salas/tests/sim.mjs (servidor simulado: 2 pessoas + 4 bots até o fim) e checkpoint-110/tests/online130.cjs (duas pessoas reais no servidor publicado: sala, lance digitado visto pelo outro, leilão, troca proposta e aceita, campeonato e final, sem erros); regressão lei110 e 0.70.

# 1.2.1 — Leilão: ajustes pedidos pelo Paulo (Claude, 25/12/2026)
- Pênaltis fixos: 5 cobranças e, se seguir empatado, alternadas. A opção 3/5 saiu da sala.
- "Jogadores por técnico" saiu. Todo time termina com exatamente 5 (ou 11): o leilão sorteia as vagas de todos os técnicos + 1,5 jogador por técnico (2 técnicos no 11 em campo = 25 jogadores), respeitando as posições das formações; ninguém dá lance sem vaga e quem ficar com vaga aberta recebe sobras de graça.
- Bots: de 1 até 19 (20 técnicos). Mínimos por formato: pontos corridos 4 técnicos; pontos corridos + mata-mata 6; mata-mata 2. A sala ajusta sozinha ao trocar de formato.
- Mercado pós-leilão refeito, sem leilões simultâneos: compra direta das sobras do leilão por preço fixo (escolhendo quem sai) e propostas de troca a qualquer rival, com dinheiro junto opcional; o bot aceita ou recusa explicando o motivo. Ao fechar o mercado, os bots também compram sobras.
Teste: checkpoint-110/tests/lei110.cjs (compra, troca aceita, times com exatamente 5/11 antes e depois do mercado, campeonato até o fim em 3 formatos).

# 1.2.0 — Sacasfoot + CS (Claude, 25/12/2026)
**Sacasfoot**
- Fotos em todo o jogo (elenco, mercado, cenas, notícias): a ESPN não tem foto da maioria dos jogadores; agora o jogo usa fotos livres do Wikimedia Commons, conferidas por nome e clube, e só cai na ESPN quando não há outra. Base ampliada para 1.923 fotos (Série A 45%, Série B 56%, Série C 12%, ligas europeias 52–85%). O catálogo antigo verificado continua com prioridade.
**CS Manager**
- Leitura do round: ao fim de cada round, o log explica por que ele foi ganho ou perdido, com o que o motor fez de fato: quem abriu com o primeiro abate (ou se o time virou depois dele), trocas na hora, abates segurando cover, abates varando parede, clutch, compra mais fraca de um dos lados, rotação, armas guardadas, C4 explodida ou desarmada e o placar de abates.
Testes: checkpoint-120/tests/cs120.cjs (24 rounds, 24 leituras), fbmx120; regressão 0.70 (save 0.69), cs100, csaudit100, lei110, 0.96, 0.97, 0.98 e auditoria do Sacasfoot (checkpoint-086) sem erros. Fotos conferidas carregando no navegador real (Commons); no sandbox não há rede.

# 1.1.0 — Leilão refeito do zero (Claude, 25/12/2026)
Mecânica da referência (100pracada), visual e código próprios; por liga, só elencos atuais (Brasileirão Série A, Premier League, La Liga, Serie A, Bundesliga, Ligue 1, Liga Argentina).
- Sala: campeonato, 5 ou 11 em campo, pontos corridos / mata-mata / os dois, pênaltis 3 ou 5, 1–15 bots, jogadores por técnico (5–14 no 5 em campo; 11–22 no 11), mercado sim/não, overall à mostra ou escondido, formação.
- Leilão ao vivo: R$ 100 por técnico, 10 s por jogador, lance no fim devolve 3 s ("Dou-lhe uma… duas… três"), relógio em anel, histórico de lances, campo do seu time sendo montado, adversários com vagas e dinheiro. Lance digitado + atalhos +1/+5/+10/Tudo/Passar (teclas 1, 2, 3, T, P). Teto de lance guarda R$ 1 por vaga aberta. Bots dão lances em tempo real conforme necessidade e valor.
- Fotos: as da ESPN só existiam para ~7% dos jogadores. Agora 1.818 fotos livres do Wikimedia Commons (Wikidata + Wikipedia en/pt/es, conferidas por nome e clube; módulo photos110.json), com a ESPN como reserva e iniciais quando não há nenhuma. Cobertura: Premier 85%, Bundesliga 56%, Ligue 1 52%, Serie A 55%, La Liga 52%, Brasileirão 39%, Argentina 19%. Apelidos de uma palavra (Pedro, Vitão…) ainda sem foto.
- O cartão do jogador não é mais redesenhado a cada 0,2 s (a foto piscava e não carregava).
- Fim do leilão: vagas vazias completadas de graça com sobras.
- Mercado (opcional): 3 rodadas de 3 leilões simultâneos de 30 s; você escolhe quem sai do seu time em cada card.
- Escalação: troca por toque, formação e estilo (defensivo/equilibrado/ofensivo).
- Campeonato: tabela, mata-mata com pênaltis, seu jogo ao vivo (1×/2×/4×) com troca de estilo durante a partida; demais jogos simulados.
- Final: campeão, "Quem gastou melhor", "Pechincha do leilão", tabela e os times de todos. Recordes por liga mantidos (mesma chave sacas.leilao100, mesmo formato).
- Correção: o painel lateral (resumo da sala, tabela do campeonato) usava <aside>, escondido pela barra do topo da 0.92; virou div.
- Equilíbrio do placar: gols esperados com teto/piso (evita goleadas absurdas de time incompleto).
Testes: development/checkpoint-110/tests/lei110.cjs (relógio simulado: leilão completo com lances, mercado, campeonato até o fim em 5 e 11 em campo, desktop e celular; sem erros) e fbmx110.cjs; regressão 0.70 (save 0.69), 0.91, 0.93, 0.94, 0.96, 0.97, 0.98, csaudit100 aprovados. Fotos ESPN não testadas offline (o sandbox não acessa a CDN). Pendente: leilão online com amigos; tema claro.

# 0.81.0 — Sacasfoot: correções do feedback de 24/12 (Claude)
- Menu lateral não abre mais sozinho ao passar o mouse na borda; só pelo ☰.
- Bolinha azul atrás de nomes (clube no cabeçalho, "André Ramalho" no elenco e nos contratos) removida: era um estilo de foto reserva aplicado ao texto vizinho de toda foto.
- Uniformes: cores reais de casa/fora para 21 clubes da Série A (Corinthians branco/preto, São Paulo, Santos, Vasco, Botafogo, Atlético, Cruzeiro, Inter…). Corrigido o dourado que aparecia em camisas de clubes com cor curta (#111): virava "sem cor" e caía no amarelo.
- Foto do treinador aceita PNG, JPG e WEBP (antes só PNG, por isso não dava para escolher a foto ao começar com um clube novo).
- Clique direito (ou toque longo) num titular no campo: Capitão, Batedor de faltas, Batedor de escanteios, Batedor de pênaltis e Falso 9. As quatro primeiras usam o sistema de bola parada/liderança do motor; Falso 9 recua o atacante na partida (+passe/visão/drible, −finalização/cabeceio) e aparece no campo.
- Contratação: valor digitado com separador de milhar (240.000); luvas em passos de 1% (0–20%) explicando o efeito no salário pedido; escolha do número da camisa entre os livres.
- Renovação: luvas em passos com a expectativa do atleta (titulares esperam mais); oferecer abaixo da expectativa pesa contra.
- Gol: comemoração de 7,5 s e relógio da partida parado por 4 s após cada gol; cenas da carreira de 6,5 s para 9 s.
- Coletiva: painel sem a marca do jogo (só clube, patrocinador e "Coletiva de imprensa").
- Notícias: assinatura de veículos esportivos fictícios (As Bolas do Dono, Gazeta da Pelota, Diário da Arquibancada, Placar Paralelo, Jornal do Apito, Revista Chuteira) e imagem em todas (foto do principal atleta do clube citado ou a camisa do clube).
- Valores de caixa e mercado revisados: escala mantida (Flamengo R$ 150 mi, Corinthians R$ 20 mi, craques R$ 20–70 mi, salários R$ 100–700 mil/mês); a legibilidade foi o problema principal e foi corrigida.

# 0.80.0 — Sacasfoot: Seleção em tela própria (Claude, 24/12/2026)
- A aba Seleção mostra só a seleção: sem cabeçalho, próximo jogo ou blocos do clube; e nada da seleção aparece nas abas do clube (removido o botão "Seleção" que entrava em barras de outras telas). O clube continua sendo dirigido junto.
- Sem seleção: reputação com barra, convite pendente em destaque com Aceitar/Recusar ali mesmo, lista de seleções que já podem chamar (com "Demonstrar interesse", até 3) e próximas ao alcance com quantos pontos faltam. Convites agora também podem chegar antes de cada data FIFA (rodadas 7, 15, 23, 31), além do meio e do fim da temporada.
- Com seleção: cabeçalho com sigla do país, confederação, campanha, ataque/defesa e próxima data FIFA com botão de jogar. Abas internas Convocação (cartas como no mercado, contador por setor com mínimos, convocação automática), Titulares (campo em 4-4-2) e Jogos (placar, competição e autores dos gols).

# 0.79.0 — Sacasfoot: competições do mundo, finanças dos clubes e transfer ban (Claude, 24/12/2026)
- Competições › Mundo: 45 ligas por continente com busca; classificação (zonas em verde/vermelho) e rodadas navegáveis (‹ ›) com placares e escudos de cada jogo, inclusive rodadas já disputadas.
- Fim de temporada: além da premiação por posição que já existia (Série A: (21−posição)×R$ 2,4 mi), cada clube rival ganha uma saúde financeira pela posição e pela folha. Clube endividado vende 15% mais barato ("precisa vender"); clube rico pede mais.
- Transfer ban: clube rival muito endividado é proibido de registrar reforços por uma temporada (vira notícia). O seu clube, com caixa negativo por 6 rodadas seguidas, recebe transfer ban: vende, mas não contrata; aviso no Mercado e carta; encerra após 2 rodadas com caixa positivo.
- Notícia da liga sub-20 sem "(liga simulada)".

# 0.78.0 — Sacasfoot: mercado em cartas e negociação de contratos (Claude, 24/12/2026)
- Mercado: atletas em cartas (OVR e posição no canto, foto, clube com escudo, idade, salário e pedido), cor da borda por nível (ouro 82+, prata 75+, bronze). Busca grande no topo, ordenação em botões e "Filtros" recolhível (posição, clube, idade, só dentro da verba) com contador de filtros ativos. Ficha do atleta fixa ao lado (no celular, acima). Datas da janela e sondagens viraram atalhos compactos.
- Contratos: nova tela com vencimentos, folha mensal, moral e caixa; lista com salário, tempo restante e papel esperado/prometido; botão "Negociar" em qualquer atleta.
- Negociação: pedido do empresário calculado por nível no elenco, idade, potencial, tempo de contrato e moral. Você ajusta salário, duração (1–5 temporadas), luvas e papel prometido (Titular, Rotação, Reserva, Promessa). Até 3 rodadas: aceita, contraproposta ou recusa (moral cai e ele só volta a conversar em 5 rodadas). Veteranos preferem contratos longos; prometer papel acima do nível ajuda, abaixo atrapalha.
- Promessas cobradas a cada 8 rodadas: prometido titular/rotação que joga pouco perde moral e chega carta em Mensagens.

# 0.77.0 — Sacasfoot: coletiva 2, arte das notícias e campeonatos de base (Claude, 24/12/2026)
- Coletiva: painel ao fundo com escudo e nome do clube, patrocinador master (quando assinado) e marca Tá de Sacas; bancada com patrocinador e clube; foto do treinador corrigida (usa a foto da carreira ou a do clube).
- Perguntas variam conforme o jogo (vitória, goleada, empate, derrota, derrota pesada). 4 respostas sempre embaralhadas, sem mostrar efeito; sempre há uma resposta que critica publicamente um jogador (derruba moral e forma dele). Efeitos escondidos e variáveis: a mesma linha de resposta pode render coisas diferentes na próxima coletiva (ex.: elogiar o grupo após goleada pode gerar acomodação).
- Notícias: arte com as cores dos dois clubes, escudos grandes, placar em destaque, foto recortada do atleta sobre a cor do clube, transferência com origem → destino e valor, marca d'água do escudo. Renovações de outros clubes viram um resumo por rodada.
- Base: "Copinha simulada" virou "X conquista a Copa São Paulo de Futebol Júnior ao vencer Y por 2 a 1 na final". Novos torneios simulados que viram notícia: Copa do Brasil Sub-20 (R12), Brasileirão Sub-17 (R22), Brasileirão Sub-20 (R30), Copa do Brasil Sub-17 (R34), com campanha do seu clube; título levanta a moral dos garotos.
- Saves antigos: a manchete da Copinha é reescrita na exibição.

# 0.76.0 — Sacasfoot: elenco completo com imagem (Claude, 24/12/2026)
- Atleta sem foto real agora aparece com a camisa do próprio clube e o número dele (mesmo desenho de uniforme do jogo), em Treino, Mercado, Elenco, Notícias e onde mais houver retrato. Iniciais só para quem não tem clube identificado.
- Busca adicional no TheSportsDB para as Séries C e D (720 atletas): nenhuma foto disponível. Wikipédia/Commons recusou o acesso deste ambiente por limite de requisições (429); não foi contornado.

# 0.75.0 — Sacasfoot: fotos (Claude, 24/12/2026)
- Auditoria das fotos: das 1.757 vagas de atletas nas Séries A–D, só 80 fotos abriam; 957 apontavam para endereços que retornam 404 (ESPN sem foto do atleta) e 720 não tinham foto.
- 263 fotos novas (quase todas Séries A e B) encontradas no TheSportsDB pelo nome **e** pelo clube do atleta; sem confirmação de clube, nada é usado. Versão reduzida (~50 KB) para não pesar.
- As 694 fotos quebradas restantes deixam de ser carregadas: aparecem as iniciais, em vez de imagem quebrada. PNG enviado pelo usuário continua com prioridade.
- Mercado: foto redonda e nome em uma linha (antes o nome quebrava sobre um círculo).
- Fonte e script: development/checkpoint-075/research (status de cada URL, correspondências e gerador).

# 0.74.0 — Sacasfoot: coletiva em tela própria e Notícias refeitas (Claude, 24/12/2026)
- Coletiva pós-jogo abre sozinha depois da partida (liga ou copa, ao vivo ou simulada), em tela cheia: sala de imprensa 2D com cores e nome do clube, flashes, placar e foto do treinador (PNG enviado pelo usuário, ou iniciais). Pergunta baseada no jogo; 3 respostas que mudam conforme vitória, empate ou derrota, cada uma com a frase dita e o efeito (moral, diretoria, torcida). "Pular coletiva" ou Esc. Não aparece de novo para o mesmo jogo; não sai mais como cartão nas abas. Respeita redução de movimento.
- A resposta vira notícia com a frase do treinador.
- Notícias: manchete principal grande, 3 destaques e lista cronológica compacta; filtros Partidas, Mercado, Base, Técnicos, Entrevistas. Placar com escudos dos dois times pelo nome exato do jogo; transferência mostra origem → destino e valor; foto só quando existe foto real (sem quadrados com "?" ou iniciais); sem foto, ícone do tipo de notícia.
- Escudo errado por nome parecido corrigido ("Fluminense de Feira" não recebe o escudo do Fluminense).
- Valores "55 cr." nas notícias aparecem em reais.
- Teste: tests/media074.cjs e test070.

# 0.73.0 — Sacasfoot: Centro de Treinamento (Claude, 24/12/2026)
- Treino virou uma tela única: condição do elenco, último treino, posições em aprendizado e entrosamento no topo; lista de atletas com plano, OVR/potencial e energia; painel do atleta ao lado (no celular, acima).
- Planos por posição (2 por posição + Físico e Recuperação): ex. lateral "Lateral defensivo" ou "Ala de apoio", centroavante "Referência" ou "Profundidade". Cada plano evolui só os atributos dele.
- Evolução por idade, potencial, desempenho (nota da temporada), comissão (auxiliar, preparador de goleiros) e carga; teto por atributo de +2 a +8 conforme idade e distância do potencial. Os ganhos valem no motor (encaixe, bola parada, fadiga).
- Aprender nova posição: semanas pela proximidade tática (vizinha ~8, duas casas ~15, distante ~26; goleiro não), idade e analista; previsão em faixa; ao concluir vira posição sem improviso e chega carta em Mensagens. "Tornar principal" só depois de aprender, sem mudar idade nem atributos.
- Delegar à comissão: ela escolhe o plano (e recuperação quando a energia cai). Preparação coletiva (carga e foco do grupo) com botões. Histórico recolhido no fim.
- Sistemas antigos de treino saem da tela (dados preservados no save; foco antigo é ignorado sem apagar).
- Teste: tests/train073.cjs (lateral treina cruzamento e aprende MD; centroavante treina cabeceio/força) e test070.

# 0.72.0 — Sacasfoot: correções de layout e organização (Claude, 24/12/2026)
- Ao vivo: os dois times não ficam mais empilhados (marcação ao lado do gol, afastamento mínimo entre companheiros).
- Menus suspensos viram botões em Mercado (posição, clube, idade, ordem), Contratos, Base, Elenco e preparação da partida (camisas e esquema). O select continua por baixo, sem mudar a lógica.
- Liga: seu campeonato primeiro; "Outras ligas do mundo" recolhido no fim; artilharia sem repetição.
- Clube: sem medidores de diretoria/torcida duplicados; cartas da diretoria e propostas foram para Time › Mensagens; "Moral do elenco" com texto correto; valores de patrocínio sem casas decimais quebradas.
- Coletiva sai de Elenco e Copas (fica em Notícias até ganhar tela própria na 0.74).
- Celular: conteúdo não fica mais atrás da barra inferior; sub-abas roláveis sem corte.
- Título da aba: "Tá de Sacas · versão" (sem "Prévia").
- Teste: test070 (save 0.69, 18 telas, temporada completa) ok.

# 0.71.0 experimental — CS Manager: rounds reais e economia CS2 (Claude, 24/12/2026)
[Handoff técnico](HANDOFF_CLAUDE_0.71.md). Branch `claude-071` (inclui a 0.70 do Sacasfoot). Hub e CS standalone em 0.71.0.

- Corrigido o "round acaba do nada": a defesa desarmava com TR vivo em cima da C4 (fumaça bloqueava a visão mesmo colado). Agora, a até 45 unidades, fumaça não impede contato; TR vivo a até 240 com visão interrompe o desarme; no pós-plant o ataque ocupa posições com visão da C4 e avança se o desarme começa fora da visão. Desarmes passaram de 46% para ~11% dos rounds, com ~0,3 TR vivo em média no momento do desarme (antes ~3).
- Ritmo: deslocamento 1,8× por tick (rotação e retomada cabem nos 40 s da C4) e tick visual de 290 ms; duelos a cada tick com visão; vantagem para quem segura o ângulo (defesa antes do plant, ataque depois).
- Save da defesa também por números (1×3, 2×5), além de retomada sem tempo.
- Resultado típico (5 mapas, seeds variadas): ataque eliminado ~40%, defesa eliminada ~28%, C4 detonada ~19%, desarme ~11%; plant em ~56% dos rounds; ataque vence ~47%.
- Economia no padrão CS2: vitória 3.250 (eliminação/tempo) ou 3.500 (C4 detonada/desarmada); derrota 1.400→1.900→2.400→2.900→3.400 com nível que cai 1 a cada vitória (não zera) e cada metade começa no nível 1 (perder o pistol rende 1.900); TR que planta e perde +800; TR vivo ao fim do tempo sem bônus; abate por arma (pistola 300, SMG 600, rifle 300, AWP 100, granada 300); planter/desarmador +300; teto 16.000; prorrogação 12.500. O log de cada round mostra quanto seu time recebeu.
- Testes: checkpoint-071/tests (harness.cjs, econ071.cjs, rounds071.cjs); test070 do Sacasfoot ok no hub 0.71.

# 0.70.0 experimental — Sacasfoot: base limpa (Claude, 24/12/2026)
[Handoff técnico](HANDOFF_CLAUDE_0.70.md). Branch `claude-070`. CS standalone permanece 0.68.0 (próxima versão: 0.71 CS).

- Navegação nova em dois níveis (Time, Competições, Mercado, Clube, Notícias, Seleção → telas), sem menu suspenso; Salvar e Carreiras no cabeçalho; contador de mensagens preservado.
- Causa raiz do vazamento removida: o fallback de `fmDraw()` só renderiza o bloco antigo em Gestão. Treino, Notícias, Prêmios e Rivais não mostram mais treino antigo, diretoria, histórico nem saves.
- Duplicados retirados: Gestão › Treino (redireciona para Treino), Comissão sai do Treino e passa a reunir delegação + contratação; Finanças mensais só em Clube; Cenas da carreira e Perfil do treinador em Clube › Carreira; Histórico/saves fora da Diretoria.
- Números crus (71.69999…, 67.2754…%) formatados.
- Da Base ao Topo: rótulo pela competição gravada na temporada (Flamengo: Copa do Brasil/Série A/Libertadores/Intercontinental; Liverpool: FA Cup/Premier League/Champions/Intercontinental); saves antigos sem o campo resolvem pela região do clube daquele registro; Intercontinental contra clube do outro continente; nome do adversário e do clube gravados.
- Hub: minigames pausados (não descontinuados) — Seleção dos Sonhos e Trajetória fora do catálogo e do menu; Da Base ao Topo mantido. Ideia guardada em MINIGAMES_BACKLOG.md.
- Testes: development/checkpoint-070/tests/test070.cjs (save 0.69 → 0.70, 18 telas exclusivas, temporada completa + início da 2ª); check069.cjs ok.

# 0.69.0 experimental — Sacasfoot
[Handoff técnico](HANDOFF_CLAUDE_0.69.md). Desenvolvimento individual, notícias, premiação 2D, rivais, 39 fotos oficiais e 48 escudos offline. CS standalone permanece 0.68.0; não retomar sem orientação de Paulo.

# 0.68.0 experimental — Sacasfoot: calendário, gestão e premiações
[Handoff técnico](HANDOFF_CLAUDE_0.68.md). CS sem mudanças de motor; Paulo solicitou que seu refinamento seja deixado para Claude posteriormente.

- Treino, clube, notícias, presets, gestão de copas e premiações.

# 0.67.0 experimental — equilíbrio e circuito regional
Implementação e auditoria: [HANDOFF_CLAUDE_0.67.md](HANDOFF_CLAUDE_0.67.md). Base 0.66 preservada; Claude mantém a liderança técnica, pode reformular ou remover o código após validar saves e regressões.

- IA futebol simétrica, onze titulares; circuito regional CS de universo completo e backup corrigido.

# 0.66.0 experimental — checkpoints cumulativos 0.63–0.66
Implementação e auditoria: [HANDOFF_CLAUDE_0.66.md](HANDOFF_CLAUDE_0.66.md). Testes executados na versão final; pendências explícitas. Claude mantém a liderança técnica. O histórico abaixo foi preservado como registro.

## 1.5.0 — Sacasfoot (publicada em 25/12/2026)
- **Aplicativos Windows (Sacasfoot e CS Manager)**: o Alt não abre mais nada. Era o menu padrão do Electron (Arquivo, Editar, Exibir, com ferramentas de desenvolvedor). F12, Ctrl+Shift+I/J/C, Ctrl+U, F5 e Ctrl+R também não fazem nada. F11 alterna a tela cheia. Exige instalador novo.
- **Preparação da partida**: a janela cabe na tela de 900×600 a 1920×1080 e no celular. Título, "Fechar" e "Salvar nova" voltaram (uma regra antiga escondia todo cabeçalho durante a partida). Táticas salvas foram para a aba Tática.
- **Posições reais**: 759 dos 1.037 atletas das Séries A e B e 3.764 de ligas do mundo têm posição de fonte, com secundárias. Antes, quem não era conhecido recebia posição sorteada.
- **Fora de posição pesa**: vale o atributo da função exercida e um desconto (adaptado 7%, mesmo setor 16%, improvisado 30%). A escalação mostra a força real em cada vaga e se um reserva renderia mais.
- **Tática com custo**: linha alta, bloco baixo, contra-ataque, posse, pressão, laterais e meio-campo têm ganho e preço. O rival escolhe a postura pela diferença de força, e não mais pelo nome do técnico.
- **Fotos**: todas as fotos do futebol brasileiro foram revisadas uma a uma. Saíram fotos em carro, entrevista, jogo antigo e com camisa de outro clube. Sem foto aprovada, aparece uma silhueta com a camisa do clube.
- **Uniformes**: camisas 1, 2 e 3 em todos os clubes. 936 com o desenho real; as que não existem publicadas são montadas com as cores do clube.
- **Estádio**: arte nova, bilheteria com preço, carga do visitante (jogos normais e clássicos) e ingresso do visitante, no automático ou manual, com efeito em renda, apoio em campo e relação com a torcida.
- **Finanças**: custos na escala de cada divisão, patrocínio assinado pela diretoria se você não escolher até a 2ª rodada e painel Saúde financeira com projeção. Corrigidos valores como "R$ 24,3 mi.2" e ingresso em milhões.
- **Aporte de investidor** ao começar a carreira ou criar clube: de R$ 10 mi a R$ 1 bi.

## 1.0.0 — 25/12/2026 (grande atualização: todos os jogos)
**Para todos (site, Sacasfoot, CS, minigames, aplicativo do Sacasfoot)**
- Botão "⚑ Relatar" na barra do topo, em todas as telas. Tipo (bug, sugestão ou opinião), texto, contato opcional e print (anexar ou colar com Ctrl+V; a imagem é comprimida até 900 KB). Jogo, tela, versão e plataforma vão junto, e a pessoa recebe um número de protocolo.
- Servidor: rota /api/feedback no worker (deploy c2076a34), tabela feedback no D1 "tadesacas", com limite de envios por IP e validação de imagem. A rota só grava; a leitura é pelo painel da Cloudflare ou pelo Claude via API, sem senha no site.
- Página inicial: faixa "Versão 1.0" com atalho para relatar.
**CS Manager**
- Killfeed com ícones desenhados por nós: AK-47, M4A1-S, AWP, Glock, USP-S, MAC-10, MP9, HE e molotov. Mostra também tiro na cabeça, assistência (+ nome) e abate pela parede. O motor passou a registrar a arma, o HS, quem ajudou e se a bala atravessou.
- Dados de mapa usados pela IA: cover dá vantagem a quem está nele (sem dados marcados, os cantos e becos detectados no radar contam como cover); paredes marcadas como "vara" permitem duelo através delas, com dano reduzido; quem está em ponto cego só é visto de perto. O motivo aparece no registro do lance ("do cover", "pela parede").
- Editor de mapas (Calendário › Editor de mapas): os 7 mapas, com callouts, sites e bases. Ferramentas Cover, Vara, Ponto cego e Borracha, três tamanhos de pincel. "Salvar" já vale nas suas partidas; "Enviar para a equipe" manda os dados pelo canal de relatos para virarem o dado oficial.
- Layout: cabeçalho da organização não quebra mais o nome; no celular as abas ficam em duas linhas, sem cortar.
- Correção de erro de script quando o logo de uma organização não carregava no ranking.
**Leilão**
- Lance digitado: campo com o valor e "Dar lance", mais atalhos +1, Dobrar e Tudo, e Passar. Avisa quando o valor passa do seu máximo.
- Fotos dos jogadores (ESPN): no lote em destaque e no seu campo; quando não há foto, aparecem as iniciais.
**Placar Perfeito**
- Nomes dos jogadores de clubes encurtados (3.603 nomes completos da Wikidata viraram nome + sobrenome; ex.: "Allan Marques Loureiro" → "Allan Loureiro"). Apelidos exatos ficam para uma próxima versão.
**Sacasfoot**
- Prêmios: as abas (Mundo, ESPN/CBF, Seleção do ano, Por competição) quebram em linhas no celular em vez de cortar o texto.
- Canal de relatos também dentro da carreira (a tela atual vai junto, ex.: "carreira › Mercado").
**Testes**: fbmx100 (relato com envio simulado e editor, desktop e celular), cs100 (19 rounds: 126 abates com arma, 46 HS, 71 assistências, 20 "do cover"; teste de estresse de paredes varáveis), csaudit100 (todas as abas do CS em 1366 e 390 px, sem erros), auditoria das telas da carreira do Sacasfoot (sem erros), lei100, test093, stuck094, test091, roles097, test096 e test070v1 (save antigo preservado). Rota /api/feedback testada no ar (envio, CORS e validação); o registro de teste foi apagado.

## 0.99.1 — 25/12/2026 (Leilão separado; arte do Placar Perfeito)
- **Leilão virou um minigame próprio**, com cartão na página inicial, e saiu do Placar Perfeito. Funciona por liga e só com o elenco atual dela (sem jogadores antigos, de outras ligas ou de seleções): Brasileirão Série A, Premier League, La Liga, Serie A (Itália), Bundesliga, Ligue 1 e Liga Argentina. O Brasileirão usa os elencos e as forças do Sacasfoot; as outras ligas usam os elencos atuais do banco mundial do Sacasfoot, com força calculada pelo jogo (campanha do clube, titularidade e idade). Lances, orçamento de R$ 100 e liga final como na 0.99. O recorde fica por liga (chave sacas.leilao100).
- **Arte do Placar Perfeito**: o placar "você 7 × 0 rival" foi trocado por um painel de campanha, 7 V · 0 E · 0 D, já que o objetivo é a campanha perfeita no campeonato. O texto do cartão segue a mesma ideia.
- Testes: test0991.cjs (leilão do Brasileirão, da Premier League e de La Liga; todos com 11; Placar sem leilão; cartões na inicial; desktop e celular), test093, test091.

## 0.99.0 — 25/12/2026 (Placar Perfeito: Leilão)
- Novo modo **Leilão** (na tela do Placar Perfeito). Antes de começar, você escolhe de onde vêm os jogadores (qualquer competição do álbum), contra 1, 2 ou 3 bots, o modo (Clássico ou Almanaque) e a formação.
- Cada lote é um jogador sorteado. Você dá lances de +R$ 1, +R$ 5 ou +R$ 10, ou passa; os bots respondem, e quem der o maior lance leva. Todos começam com R$ 100 e precisam guardar pelo menos R$ 1 para cada vaga aberta, então ninguém fica sem completar os 11. Lotes que não servem para nenhuma vaga sua passam sozinhos.
- Os bots avaliam pela força do jogador, pelo dinheiro que sobra por vaga e por um gosto próprio de cada um. Quando só um precisa de jogador, ele aceita pagar o que tiver.
- Fim: liga em turno e returno entre todos os participantes, com tabela, seus resultados e os 11 de cada um no campo. O lobby mostra quantos leilões você ganhou.
- Online com amigos continua para depois (precisa de salas em tempo real).
- Testes: test099.cjs (leilão completo em desktop e celular, todos com 11, nenhum orçamento negativo), test093, stuck094, test091.

## 0.98.0 — 25/12/2026 (Sacasfoot + CS Manager)
**Sacasfoot**
- Economia conferida em 5 temporadas no automático (sim098.cjs, recarregando a página entre temporadas como um jogador faria). Caixa do Corinthians: R$ 200 mil → 1,4 mi → 2,7 mi; depois cai devagar após rebaixamento e demissão no automático, sem renovar contratos. Força média da liga estável (72–73), idade média estável (26–28), 2,5–2,8 gols por jogo e 11 a 29 negociações por temporada entre clubes da IA. Sem erros.
- O elenco do jogador não fica mais abaixo de 18 atletas quando contratos vencem no meio da temporada: a comissão completa com a base e com atletas sem clube, e você recebe uma carta. Antes só era conferido na virada da temporada.
**CS Manager**
- Calendário: a sua divisão aparece destacada ("SUA DIVISÃO") no circuito de acesso. Se a organização é da elite, uma linha explica que ela entra nos eventos pelo ranking. O próximo evento do Circuito 2027 aparece marcado como "PRÓXIMO".
- Quando o logo de uma organização não carrega (no cabeçalho ou no ranking), aparece o emblema próprio da 0.96 no lugar das iniciais.
- Testes: sim098 (5 temporadas), fill098, cscal098, test096, regressão test070 OK.
- Pendente: mapa 2D do CS e a direção visual (escolha do Paulo).

## 0.97.0 — 25/12/2026 (Placar Perfeito + ajustes do quadro do Sacasfoot)
**Placar Perfeito**
- Posições específicas para os jogadores das Copas: 3.712 atletas agora têm posição detalhada (LD, ZAG, VOL, MEI, PD, CA...) vinda da Wikidata, pelos links dos artigos de elencos da Wikipédia. Só entram nas vagas dessas posições. Os demais, com posição genérica ou não encontrada, seguem pelo setor (GOL/DEF/MEI/ATA).
- Copa do Mundo 2026: os outros 11 grupos são simulados de verdade. Os 12 terceiros colocados são ordenados por pontos e saldo, e os 8 melhores avançam; o ranking aparece abaixo da tabela do grupo. Fim da regra aproximada da 0.94.
**Sacasfoot**
- Funções marcadas no campo, ao lado da camisa: C (capitão), F (faltas), E (escanteios), P (pênaltis) e F9 (falso 9). Amarelo cheio é escolha sua; contorno é a escolha automática do jogo (quem bate quando você não definiu).
- Legenda das cores da posição abaixo do campo: verde é a posição natural, amarelo é adaptada (perde um pouco) e vermelho é fora de posição (perde bastante). Era o caso do Neymar de CA: ele é ponta e joga adaptado de centroavante.
- Falso 9 liberado também para o meia central (quem joga de MC ou MEI no esquema), além de atacantes e meias ofensivos.
- Testes: roles097.cjs, thirds097.cjs, stuck094, test093, test091 e regressão test070 OK.

## 0.96.0 — 25/12/2026 (Sacasfoot + CS Manager)
**Sacasfoot**
- Rivais montam a formação conforme o próprio elenco e a força do seu time: o jogo testa 4-4-2, 4-3-3, 4-2-3-1, 4-5-1, 5-3-2 e 3-5-2, encaixa os jogadores e escolhe a melhor (mais fechada contra um time mais forte, mais aberta contra um mais fraco, com estilo próprio de cada técnico). A escolha vale no motor da partida (funções, posições no campo 2D, análise pré-jogo), e o técnico avisa no início do jogo ("arma o time no 5-3-2"). Antes era sempre 4-4-2. A mudança de postura pelo placar no segundo tempo continua.
- Mercado entre clubes da IA: com a janela aberta, os clubes da Série A reforçam a posição mais fraca contratando de clubes de força igual ou menor, sem desmontar o vendedor (mínimo por posição e 18 atletas no elenco). Gera notícias de Mercado, e um painel "Movimentações entre clubes" aparece em Mercado. Jogadores emprestados ou em negociação com você não entram.
- Correção: clubes da IA de divisões inferiores chegavam a ficar com 16 atletas (contratos vencendo). Agora completam o elenco com atletas sem clube.
- Quadro tático: as posições passam a ser montadas por linha, centralizadas e simétricas. A dupla de ataque não vai mais para as pontas, o volante não desce sozinho no 4-4-2, e o trio ou o quinteto do meio formam triângulo. Saves antigos têm as posições recalculadas uma vez; prancheta personalizada não é alterada.
- Listas de opções em faixa (como os 17 esquemas) quebram em linhas em vez de rolar para o lado cortando o item selecionado.
**CS Manager**
- Organização sem logo verificado ganha um emblema próprio, gerado pelo nome (forma, cores e iniciais). Antes aparecia "—" ou "?". Logos reais verificados continuam onde existem.
**Testes**: test096.cjs (26 rodadas: formações variadas, 27 negociações, nenhum jogador duplicado, todos os elencos válidos, notícias e painel; emblemas do CS), formations096.cjs (8 esquemas no quadro), auditoria de telas em 390 px sem erros, regressão test070 OK. A economia em 5 temporadas não foi re-verificada nesta versão.

## 0.95.0 — 25/12/2026 (Placar Perfeito: quadro tático redesenhado)
- O quadro tático agora tem posições fixas e simétricas para cada uma das 8 formações. Antes as posições eram calculadas por linha, e por isso alguns jogadores ficavam colados ou fora do lugar.
- Campo com as marcações completas (grande área, pequena área, meia-lua, círculo central, linha do meio) e faixas de grama discretas. O mesmo desenho vale na configuração e no rascunho.
- Configuração: botões em grade, com larguras iguais (Modo 2, Dificuldade 3, Formação 4, Estilo 3). "Equilibrado" ganhou a legenda "padrão". O quadro mostra a formação e o estilo num selo.
- Testes: stuck094, test093, test091 e regressão test070 OK.

## 0.94.0 — 25/12/2026 (Placar Perfeito: sem travar, quadro tático e duas Copas)
- O rascunho não trava mais. Cada sorteio, e cada re-sorteio de time ou de ano, só traz um time que tenha pelo menos um jogador livre para alguma vaga aberta. Se mesmo assim nenhum servir, aparece "Sortear outro (grátis)", que não gasta re-sorteio. Teste com 120 campanhas (todas as competições, dificuldade difícil, escolhas e re-sorteios ao acaso): todas completaram o XI.
- Na configuração, formação e estilo aparecem num quadro ao lado (no celular, abaixo), atualizado a cada toque. Defensivo recua as linhas e Ofensivo adianta; o mesmo deslocamento aparece no campo durante o rascunho.
- Copa do Mundo em dois cartões. **Copa do Mundo 2026**: 48 seleções em 12 grupos de 4; avançam os 2 primeiros e os 8 melhores terceiros; depois 16 avos, oitavas, quartas, semi e final; placar perfeito 8–0. **Copa do Mundo até 2022**: 32 seleções em 8 grupos de 4; avançam os 2 primeiros; depois oitavas, quartas, semi e final; placar perfeito 7–0. A regra aparece abaixo da tabela do grupo, e a escolha de formato dentro da configuração saiu.
- Melhor terceiro na Copa 2026: o jogo não simula os outros 11 grupos. Um 3º lugar passa com 4 pontos ou mais, ou com 3 pontos e saldo de gols zero ou positivo (aproximação).
- Testes: stuck094.cjs, test093, test091, regressão test070 OK.

## 0.93.0 — 24/12/2026 (Placar Perfeito: sem save de campanha, Copa 2026 e emblemas)
- Recarregar a página zera a campanha em andamento. Ela só vale enquanto a página está aberta; álbum, recordes e desafios continuam salvos. Saves antigos que tinham campanha gravada são limpos ao abrir.
- Desafio do dia: a tentativa conta assim que a partida começa; recarregar no meio mostra "Não concluído" e não libera outra tentativa.
- O cartão "Copa de 48" saiu. A Copa do Mundo agora começa no formato de 2026 (48 seleções: grupos, 16 avos, oitavas, quartas, semi e final; 8–0), com a opção "Clássico" (32 seleções, 7–0) na tela de configuração. O desafio do dia usa a Copa de 2026. Os recordes das duas versões aparecem juntos no cartão da Copa.
- Emblemas próprios por competição, em vez de ícones genéricos (nenhum é logo oficial): troféu com globo (Copa), taça de alças grandes (Champions), louros com bola (Libertadores), globo com órbita (Mundial), escudo com estrela (Brasileirão), coroa (Premier League), torre de castelo (La Liga), salva (Bundesliga) e sol (Argentino), em placas com a cor de cada competição. O mesmo emblema aparece no topo da configuração.
- Testes: test093.cjs (recarregar, álbum, desafio do dia), test091 (Copa 2026 e clássica, Brasileirão, Champions, Libertadores; desktop e mobile), regressão test070 OK.

## 0.92.0 — 24/12/2026 (navegação no topo e layout centralizado)
- O menu lateral (que aparecia por cima do conteúdo) e a barra fixa no rodapé do celular foram removidos. Agora há uma barra fina no topo: marca, Início, Carreira, Saves, Como jogar, Atualizações e Compartilhar. No celular, um botão ☰ abre a lista e ela fecha ao escolher, tocar fora ou apertar Esc.
- O conteúdo fica centralizado (largura máxima de 1240 px). Antes ficava encostado à esquerda e sobrava espaço vazio à direita em telas largas.
- A aba ativa acompanha a tela: dentro do Sacasfoot, do CS ou de um minigame, fica marcada "Carreira".
- Página Carreira: "Football Manager" virou "Sacasfoot", com descrições corretas.
- Listas com mais de 12 opções em faixa de rolagem (como os 32 grupos da Copinha) viraram um seletor ‹ Grupo N de 32 ›.
- Notícias no celular: o escudo do adversário não fica mais cortado.
- CS Manager › Seus saves: botões alinhados.
- Revisão: auditoria de todas as telas e subabas da carreira em 1366 px e 390 px, sem erros; regressão test070 OK.

## 0.91.0 — 24/12/2026 (artes próprias e página inicial nova)
- **Placar Perfeito**: as figurinhas creme com faixa colorida (parecidas com as do 7a0) viraram cartões próprios, escuros, com ícone por tipo de competição (troféu, estrela, escudo, globo, tabela), meta em vitórias seguidas, barra do seu melhor resultado e selo de status (Em disputa, Falta no seu álbum, Melhor: X de N, Você foi campeão, Placar perfeito). A abertura e o topo da configuração seguem o mesmo visual.
- **Página inicial refeita**: chamada principal com o botão de jogar ou continuar, e um painel da carreira atual (escudo, temporada, posição, pontos e rodada). Abaixo, os dois jogos lado a lado (Sacasfoot e CS Manager, cada um com Jogar e Baixar .exe), os minigames em cartões com capa (placar luminoso próprio no Placar Perfeito), o download para Windows num bloco compacto e um rodapé com versão, Saves e Dados e fontes. No aplicativo de Windows, os botões de download não aparecem.
- Testes: test091.cjs (desktop e mobile, 5 competições jogadas, sem erros), capturas da página inicial com e sem carreira, regressão test070 OK.

## 0.90.0 — 24/12/2026 (minigame Placar Perfeito)
- **Placar Perfeito** (novo nome da Seleção dos Sonhos). Cada competição é uma figurinha do álbum, com três estados: "Em disputa", "Falta no seu álbum" e "Você foi campeão"; o placar perfeito fica dourado.
- **Configuração antes de jogar**: modo Clássico ou Almanaque, dificuldade (Fácil: 5 re-sorteios e rivais mais fracos; Normal: 3; Difícil: 1 e rivais mais fortes), formação e estilo.
- **Competições**: Copa do Mundo 7–0, Copa de 48 8–0, Champions League 15–0 (fase de grupos + mata-mata ida/volta + final), Libertadores 13–0, Mundial de Clubes 7–0, Brasileirão / Premier League / La Liga / Campeonato Argentino 38–0 e Bundesliga 34–0 (tabela completa, rivais jogando entre si).
- **Elencos de clubes**: 138 clubes e 24.900 jogadores, por temporada desde 1945, a partir das passagens por clube na Wikidata (posições, ano de entrada/saída). A força é estimada pelo jogo (notoriedade + idade). Não é cópia de base da EA.
- **Desafio do dia**: os mesmos sorteios para todos no dia (horário de Brasília), uma tentativa.
- Um jogador não pode aparecer duas vezes no mesmo XI, mesmo vindo de anos diferentes. A partida em andamento é retomada pelo lobby. O recorde da 0.89 é migrado para o álbum (chave sacas.placar090).
- Testes: development/checkpoint-090/tests/test090.cjs (desktop e mobile, Copa, Copa de 48, Brasileirão, Champions, Libertadores, sem erros); 15 campanhas por competição para calibrar a dificuldade (Fácil com escolhas ótimas: ~50% de 7–0 na Copa; Normal: raro); regressão test070 OK.
- Limitações: força dos clubes é estimativa; alguns elencos antigos ficam incompletos na Wikidata; jogadores das Copas não têm posição detalhada (só setor). Online e leilão ficam para depois.

## 0.89.0 — 24/12/2026 (minigame Seleção dos Sonhos refeito)
- **Seleção dos Sonhos (7 a 0 / 8 a 0)**: mesma mecânica do jogo de referência que o Paulo enviou (7a0.com.br), com visual próprio.
  - Role: sorteia uma seleção e uma Copa.
  - Escale um jogador daquele elenco numa vaga compatível: as vagas possíveis piscam e é possível trocar de vaga depois.
  - 3 re-sorteios no total: "Outra seleção" (mesma Copa) e "Outra Copa" (mesma seleção, outro ano).
  - Formação (8), estilo (3) e modo Clássico (vê a força) ou Almanaque (às cegas).
  - Box score com overall, ataque e defesa.
- **Formatos**: Copa clássica com 7 jogos (3 de grupo + oitavas, quartas, semi e final) e Copa de 48 com 8 jogos (+ 16-avos). Os adversários são elencos reais de outras Copas, mais fortes a cada fase. Empate no mata-mata vai para pênaltis.
- **Revelação**: jogo a jogo, com relógio, gols e minutos, em velocidade Lenta, Normal, Rápida ou Instantânea.
- **Cartão final**: campanha V-D, gols pró e sofridos, overall, Chuteira de Ouro e os 11 com seleção, ano e força. As estrelas aparecem em dourado.
- **Dados**: 20 Copas (1950–2026), 11.317 jogadores. Elencos da Wikipédia (páginas "YYYY FIFA World Cup squads"), lidos pelo navegador do PC do Paulo. A transferência passou por um backup temporário do próprio site, que foi apagado em seguida.
- **Força**: modelo próprio (research/build_data.py). Usa a campanha da seleção naquela Copa, a hierarquia por convocações, a idade, os gols dos atacantes e uma lista própria de 250 craques (research/stars.txt; estrela = força 90+). A base do outro site não foi copiada.
- **Limitações**:
  - Posições vêm só como GOL/DEF/MEI/ATA (a fonte não tem LD/ZAG/VOL…). A compatibilidade de vagas é por setor.
  - Formatos de clubes (Champions, Libertadores, ligas 38-0) e o online ficam para as próximas versões.
- Testes: checkpoint-089/tests/test089.cjs (desktop e celular, partida completa até o cartão); test070 OK.

## 0.88.0 — 24/12/2026 (site e segurança)
- **Download direto**: o portal serve os instaladores pelo próprio domínio, sem levar o visitante ao GitHub. Ele busca o instalador mais recente nas Releases e transmite o arquivo.
  - https://tadesacas.pages.dev/download/sacasfoot
  - https://tadesacas.pages.dev/download/cs-manager
- **Página inicial**:
  - Sacasfoot primeiro, depois CS Manager, a seção "Baixe e jogue no computador" (oculta dentro do aplicativo) e a carreira individual por último.
  - Textos atualizados ("Brasil e 45 ligas do mundo").
  - Saiu o rótulo "experimental" da versão.
- **Segurança do worker** (hosting/cloudflare/_worker.js, reimplantado):
  - Cabeçalhos: CSP (object-src none, base-uri, form-action, frame-ancestors), nosniff, HSTS, Referrer-Policy, Permissions-Policy e COOP.
  - Limite de 20 gravações por minuto por IP (tabela rl no D1, criada automaticamente).
  - O tamanho do corpo é checado antes da leitura (413) e JSON inválido volta 400 sem expor detalhes internos.
  - Ranking validado: pontos 0–114, gols 0–400, até 16 campos extras com nomes simples e textos sem < >.
  - Métodos não suportados recebem 405.
- Limitação: o jogo usa handlers inline e `new Function`, então a CSP precisa permitir 'unsafe-inline' e 'unsafe-eval'. Tirar isso exige reescrever os handlers (fica no planejamento).
- Verificado no ar: HTML com cabeçalhos, os dois downloads (o arquivo começa com MZ), GET do ranking e POST com código inválido (401).

## 0.87.0 — 24/12/2026 (Sacasfoot)
- **Economia corrigida.** A simulação de temporadas (checkpoint-087/tests/sim087.cjs) mostrou o Corinthians saindo de R$ 20 mi para R$ 266 mi de caixa num só ano. Havia três causas:
  1. o lançamento antigo "Patrocínio menos salários" continuava somando, junto com o modelo atual (TV, sócios, bilheteria);
  2. o salário era descontado duas vezes, uma por rodada e outra no fechamento do mês;
  3. as receitas são reais, mas os salários do jogo são menores que os reais.
- O que mudou: o lançamento antigo saiu, ficou só a folha mensal e entraram os custos fixos do futebol (amortizações, base, impostos e dívidas), iguais a 115% da cota de TV.
- Resultado: um grande clube fecha a temporada com cerca de R$ 80–90 mi de sobra (com títulos e premiações), e não mais centenas de milhões. O saldo mensal estimado das telas usa a mesma conta.
- **Elenco mínimo**: na virada de temporada, se sobrarem menos de 18 atletas (contratos vencidos sem renovar), a comissão promove jovens da base e completa com atletas sem clube, avisando por carta.
- Verificado na simulação: os elencos da IA ficam estáveis (22–29 atletas), média de 2,6 gols por jogo, campeão com 78 pontos e rebaixamento com cerca de 40.
- Testes: sim087 (2 temporadas) e test070 OK.

## 0.86.0 — 24/12/2026 (Sacasfoot)
- **Cores**: os painéis azul-marinho viraram cinzas neutros de mesma luminosidade (recolor086.py). A identidade agora é preto, branco e amarelo em todas as telas.
- **Layout**:
  - Painéis que ficavam presos em 760 px (Copas, Finanças, Comissão, Diretoria) agora ocupam a largura toda.
  - As abas de Copas ficaram no mesmo padrão das outras subabas.
  - Botões pequenos ganharam área mínima de toque.
- **Celular**:
  - Menu principal em grade 3×2 com ícone e nome, sempre visível; Salvar e Carreiras ficam numa linha própria.
  - Subabas quebram linha em vez de esconder opções e o menu deixa de ficar fixo no topo.
  - Espaço reservado para a barra inferior do site.
- **Organização**:
  - Liga › "Brasil" virou "Outras divisões".
  - A lista duplicada "Outras ligas do mundo" saiu da Liga (agora fica em Competições › Mundo).
  - Só uma faixa de Táticas salvas por tela.
  - Texto antigo dizendo que jogo de copa era só simulado foi corrigido.
- **Fotos**: foto que não abre vira iniciais no mesmo lugar (antes sumia e desalinhava a linha da tabela de Contratos).
- Testes: checkpoint-086/tests/audit.cjs percorre todas as telas no desktop (1366 px) e no celular (390 px), procurando erros, estouro, listas visíveis e botões pequenos. test070 OK.

## 0.85.0 — 24/12/2026 (Sacasfoot)
- **Prêmios com os nomes reais** (pesquisados nas cerimônias de 2025/2026):
  - Bola de Ouro e troféus Kopa, Yashin, Gerd Müller e Johan Cruyff, mais Clube do Ano (France Football).
  - The Best FIFA: jogador, goleiro, técnico, Prêmio Puskás e World 11.
  - Chuteira de Ouro europeia, Golden Boy e Rei da América.
  - Prêmios nacionais por país:
    - Brasil: Bola de Ouro e seleção Bola de Prata (ESPN), Craque do Brasileirão (CBF), revelação, técnico e gol mais bonito.
    - Inglaterra: Premier League Player of the Season, Golden Boot e Golden Glove.
    - Espanha: Pichichi e Zamora. Itália: Capocannoniere. Alemanha: Torjägerkanone. França: Trophées UNFP.
- Os vencedores saem das estatísticas da carreira e o painel mostra parcial durante a temporada.
- Novo layout com abas (Mundo, Prêmios nacionais, Seleção do ano em campinho, Por competição), foto e escudo dos vencedores e histórico por temporada.
- O resultado é guardado no arquivo da temporada (fm.awards068[].c085).
- **Mundo**: lista de ligas mais limpa, com busca por liga, país ou clube, filtro por continente, grupos por país e divisão indicada (1ª/2ª).
- Correção: soma das estatísticas para os prêmios agora usa os registros brutos (antes a soma podia misturar resumos).
- Testes: checkpoint-085/tests/test085.cjs; test070 OK.

## 0.84.0 — 24/12/2026 (Sacasfoot)
- **Jogar em qualquer liga do mundo**: as 45 ligas carregadas, incluindo as segundas divisões (Championship, 2. Bundesliga, LaLiga 2, Serie B, Ligue 2, Eerste Divisie, Primera Nacional, Liga de Expansión, USL), podem ser escolhidas. Não existe mais "em breve".
- **Liga com menos de 20 clubes**: completamos com a divisão de baixo quando ela está nos dados. Quando não está, entram clubes reais da divisão de acesso (lista do jogo, aproximada) com elenco gerado. O aviso aparece na escolha.
- **Elenco incompleto na fonte ESPN** (ex.: Nigéria, Equador, Uruguai, Paraguai): as posições que faltam são completadas com atletas gerados, com nomes no idioma do país.
- **Criar clube do zero em qualquer liga**: escolha continente, liga e vaga por botões (sem listas suspensas).
- Testes: checkpoint-084/tests/test084.cjs (45 ligas montam 20 clubes; carreira na Escócia joga 3 rodadas; clube criado na Áustria); test070 e test083 OK.
- Limitação: o motor continua com 20 clubes e 38 rodadas. Ligas maiores usam os 20 melhores da tabela; as menores ficam em formato adaptado.

## 0.83.0 — 24/12/2026 (Sacasfoot)
- **Calendário real no Brasil (CBF 2027)**:
  - Estaduais de 10/01 a 07/03. A maior parte é jogada antes da 1ª rodada da Série A (27/01); só as últimas datas convivem com as 3 primeiras rodadas, como na vida real.
  - O Estadual tem até 8 rodadas + final. A Copa do Brasil começa depois do Estadual (datas +3 rodadas), sem bater com Libertadores e Sul-Americana.
- **Calendário pelo mundo**: datas por liga (Inglaterra, Espanha, Itália, Alemanha, França, Portugal, Holanda, Bélgica, Turquia, Arábia, México, MLS, Argentina, Séries C/D). Inclui pausa de fim de ano, datas FIFA (setembro/outubro, novembro e março) e intervalo entre Apertura e Clausura.
- **Nova tela do Calendário**:
  - Próximos jogos em cartões (o layout quebrado foi corrigido).
  - Linha do tempo da temporada por competição e janelas.
  - Situação do mercado.
  - Mês a mês com atalhos.
  - Dias com escudo e placar, e detalhe do dia.
- Compatibilidade: vale para temporadas que começam a partir da 0.83 (campo fm.cal083From). Uma temporada em andamento termina como estava.
- Testes: checkpoint-083/tests/test083.cjs (pré-temporada com 6 jogos do Paulista antes da 1ª rodada, temporada completa com Paulista, Copa do Brasil e Libertadores); test070 OK.

## 0.82.0 — 24/12/2026 (Sacasfoot)
- **Táticas salvas com aba própria**: Time › Elenco › Táticas. Cada tática aparece num cartão com campinho e nomes, esquema e estilo, e os botões Aplicar, Atualizar, Renomear, Duplicar e Excluir. A Escalação ganhou uma faixa de atalhos (aplicar com um toque, + Salvar atual, Gerenciar). Antes, o painel ficava escondido no meio da Escalação e da preparação pré-jogo.
- **Fotos Wikimedia Commons**: 101 atletas que estavam sem foto, buscados pelo navegador do PC do Paulo em ritmo educado. Cada foto foi conferida por nome no título/arquivo e clube no texto, e 18 casos duvidosos foram retirados à mão. As fotos são servidas por Special:FilePath (330 px). O crédito está em Dados e fontes.
- Testes: development/checkpoint-082/tests/test082.cjs; test070 OK (save 0.69, 18 telas, temporada completa).
- Limitação: a busca de fotos continua (≈590 de 1.414 conferidos). Os próximos lotes entram em versões seguintes.

## 0.62.0 experimental – revisão Sacasfoot
- Contraste de abas, reservas sem titulares, tática sem emojis, nomes de clubes e grupos sem corte, gol por 4,2s reais, três uniformes personalizados, 13 modelos. Catálogo parcial de 12 uniformes verificados em quatro clubes, sem inventar terceira camisa real; fontes e limitações no HANDOFF_CLAUDE_0.62.md.
- CS: equipe de tier baixo sem competição — agendar auditoria do calendário, elegibilidade e qualificatórios reais. Não modificar agora. Negociação livre preservada. Testes check062, check061, career060 em ambos HTMLs; validação Windows/mobile pendente.

# Checkpoint 0.61.0 experimental — 23/12/2026
- Retratos: 37 referências oficiais verificadas por identidade e arquivo (22 Palmeiras; 5 NAVI, 5 FURIA, 5 Vitality), com resolução registrada e 37 thumbnails WebP offline (quadro integral, sem edição de rosto). IDs futebol + nome, nick CS exato; PNGs customizados prioritários. Falhas de rede evitam novas tentativas nesta sessão e exibem iniciais, não fotos de terceiros. As fontes restantes e direitos de redistribuição ainda exigem auditoria; não declarar banco integral atualizado.
- Cenas originais 2D: coletiva/contratação de futebol com ambiente de imprensa, base com túnel, título com taça autoral; CS com palco LED, entradas escalonadas para lineup, MVP e título. Foto/escudo vinculados ao evento, sem rosto sintético. Coletiva após resposta, transferência internacional e títulos após resultado real. Pular, replay, aceleração, configuração e movimento reduzido preservados; gol durante jogo permanece pequeno da 0.60. Sem 3D.
- Futebol: calibragem de construção (passe a espaço livre, progressão, interceptação, finalização em zona ofensiva). Em 40 jogos por HTML, 57 gols, 400 chutes e 2482 passes, 3560 minutos; contra 48 gols/343 chutes/2474 passes da 0.60 nos mesmos seeds. Sem afirmar realismo pleno.
- CS: retaker selecionado pelo caminho navegável + kit; conserva desarmador ativo. Retirada busca posições alcançáveis, menos expostas e sem concentrar todos na mesma posição. Mantém condições de término e intervenções sem prompts forçados. 84 rounds CS: 28 saves, 13 rotações, 395 ticks contestados e 40 desarmes; mapa completo 13:11. Circuito 70 equipes e dois majors simulados preservados.
- Testes: check061.cjs em três HTMLs, regressões de cenas/fotos, spatial060.cjs e rounds059.cjs. Sem homologação Windows/mobile ou atualização de todos os elencos. Claude pode manter, reformular ou retirar soluções; preservar saves e histórico.
- Reproduzir: python development/checkpoint-061/build.py BASE OUTPUT (base 0.60.0); node development/checkpoint-061/tests/check061.cjs HTML. Catálogo portraits.json, offline.json; scripts verify.py/cache.py; as referências originais constam no catálogo. Não inserir páginas baixadas, somente metadados e thumbnails.
- Próximo: ampliar cobertura oficial e auditoria de logos; QA visual mobile/Windows; regras internacionais, base e janelas especiais; calibrar mais IA. LoL/Valorant/3D pausados.

# Checkpoint 0.60.0 experimental — 23/12/2026
- Sacasfoot: gol real dispara cartão 2D pequeno lateral, junto à ação e aos últimos lances; campo não sobreposto. Foto do autor via person8 (inclusive PNG local), escudo do clube; sem inventar retrato. Respeita opção animações e movimento reduzido. Histórico e estatísticas dobráveis. Campo compacto à direita e lances à esquerda no desktop; mobile coloca lances antes do campo. Prévia desktop anterior verificada até intervalo; QA mobile/Windows pendente.
- Calendário Série A 2027: 38 datas-base CBF, confrontos simulados. Série B: 38 rodadas adaptadas ao intervalo, sem playoff oficial. Janelas gerais CBF 2027, sem exceção doméstica março/abril; carreiras antigas migram na temporada seguinte. Outras competições ainda parciais.
- Exterior: pool Brasil/Inglaterra existente, euro, câmbio simulado, contraproposta estável, salário, parcelas, luvas, cláusula; não há economia completa do clube estrangeiro. Sub-20: 19 rodadas simuladas, evolução e notícias, sem afirmar elencos reais.
- CS: calendário projeta o caminho de qualificação a partir do próprio motor de eventos; IA da 0.59 preservada. Sem novos mapas/times/fotos nesta entrega.
- QA: 40 partidas, 3560 minutos, 48 gols sincronizados, 343 chutes, 2474 passes; testes específicos nos dois HTMLs de futebol, regressão anterior. Não houve auditoria visual completa, EXE novo ou atualização geral de imagens/elencos. Claude tem liberdade para reformular/remover/manter todas as decisões técnicas sem quebrar saves. LoL/Valorant/3D suspensos.
- Reproduzir: python development/checkpoint-060/build.py BASE OUTPUT (base 0.59.0); node development/checkpoint-060/tests/career060.cjs HTML; node development/checkpoint-060/tests/spatial060.cjs HTML.
- Próximo 0.61: revisão visual, imagens oficiais e cenas 2D próprias por modalidade; completar exceções e regulamentos, calibração IA.

# 0.59.0 experimental — 23/12/2026
- Passe espacial e pressão, finalização pelo receptor, deslocamento natural da bola. CS: retirada inteligente em retomada inviável, cegueira e cobertura. QA lógico aprovado, demais limites no HANDOFF.

# 0.58.1 experimental — 23/12/2026
- Mercado: filtro de idade/clube/posição/verba, pedido inicial consistente com a negociação, perfil e navegação compactos; contratos com validação e projeção de folha.
- CS: trajetórias interpoladas por distância, HUD vivos, sem clamp/oscilações artificiais de direção. Testes e limites no HANDOFF.

# 0.58.0 experimental — 23/12/2026
- Cumulativa: perfil do treinador/PNG, amistosos, guia, coletivas, notícias, ligas paralelas e Copinha 2027 simulada (0.57); interpolação do campo, posse/finalização e C4 observável (0.58).
- Limitações e testes: HANDOFF.md. QA visual/Windows, regulamentos e fotos pendentes.

# 0.56.2 experimental (23/12/2026)
- Correções de posse, posição da bola, autoria e reinício de gol; finalizações dependem de zona ofensiva.
- Pré-jogo visual com troca de titulares por toque/arraste, escalação automática, abas táticas; modos compacto/visual; mercado e competição com propostas A+B provisórias.
- CS: rotação em pressão sustentada e desarme contestável. QA de lógica em 80 partidas e 168 rounds novos, além de regressões. Sem homologação visual/Windows.
- Todas as ligas automáticas e somente pré-temporada opcional: aprovado para o futuro motor de mundo, não entregue neste checkpoint.

# 0.56.1 experimental (22/12/2026)
- Sacasfoot: contratos novos, janelas por calendário em 17 ligas, pré-jogo com escalação/táticas/funções/uniformes, instruções individuais por posição com efeitos no motor, parcelas e cláusula de saída, folhas mensais dos rivais, posições e imagens de fonte oficial.
- CS: 7 organizações auditadas (22 retratos e 4 escudos acessíveis adicionados), nenhum reset de elenco ou circuito.
- Testes de lógica e regressão passaram; Windows/visual pendente; dados de referência repetidos em futuras temporadas; saves preservados. Relatório completo development/checkpoint-0561/HANDOFF.md.

# 0.56.0 experimental — 22/12/2026
- Sacasfoot: 13 formações, posição e aptidão integradas ao desenho e motor, seleção global por aptidão e editor, débito mensal e painel de finanças, testes de regressão. Publicado game/game-beta e982e5d; CS segue 0.55.0. Sem homologação visual/Windows e sem auditoria individual dos dados de posição. Próxima versão completa mercado, fontes e outros pontos da 0.56.

# 0.55.0-preview.1 — 22/12/2026 — prévia de integração
- CS: 70 equipes (20 novas verificadas); 61 elencos conciliados; filtros por região/tier e pesquisa; 135 referências de retratos, 27 escudos e 167 amostras equipe/mapa de 27 organizações. Dados de dezembro com divergências sinalizadas.
- Sete etapas baseadas no circuito anunciado 2027, duas Majors de 32 equipes, acesso por mérito, copas regionais adaptadas e classificação MD3. Correção da premiação de posições 17–32. Treino de mapa separado da taxa real.
- Testes de lógica e regressões aprovados; preserve saves; expansão opcional para antigos. Visual/mobile/Windows e licença de imagens pendentes. CS publicado como 0.55.0 experimental nos canais normal e beta (e38db68567d0103a2471e16f73af533ca989807c); futebol permanece 0.54.1. Próximo: fechar QA e 0.56 Sacasfoot (posições de todos os jogadores, não só Arias).

# 0.54.1 experimental — 22/12/2026
- Correções de teste do usuário: cenas, mercado, contratos, posição, base, seleção CS, consulta de elenco, fluxo de rounds e draft. Ver HANDOFF e TEST_FEEDBACK.
- 0.54.0 experimental publicada nos canais de atualização Windows com autorização explícita.

# Histórico
## 0.54.0-preview.1 — 22/12/2026 — branch de integração / prévia separada
- Cenas 2D refeitas (Sacasfoot/CS), fotos em proporção e sem upscale artificial, PNG customizado até 768 px e backup local maior. 3D suspenso.
- Snapshot de imagens de 22/12 e seed CS de 80/250 URLs identificadas; processo de atualização/validação de todas as ligas e das 50 organizações, escudos e origem; candidato no CI, sem afirmar renovação integral.
- Regressões e testes estáticos/mocks aprovados; Chromium e catálogo de rede pendentes.
- Solicitada 0.55: mais times CS e campeonatos reais por tier/região, qualificatórias e Major.
## 0.53.0-preview.1 — 22/12/2026 — branch de integração, não publicado
- Sacasfoot: instruções individuais com efeito no posicionamento, seleção de passes/finalizações/recuperações e energia; promoção da base com cena.
- CS: ordens distinguem pré e pós-plantio e lados, retake em dupla e prioridade de kit, registro por round; cena de destaque da equipe.
- Testes contrafactuais e regressivos concluídos. Usuário rejeitou 3D geométrico e PNGs de baixa definição: suspender 3D e refinar 2D.
## 0.52.0-preview.1 — 22/12/2026 — branch de integração, não publicado
- CS: compra e tempo efetivo de kit, ajuste da retomada, linha de visão e ordens de suporte; testes de regra.
- Sacasfoot: empréstimos após troca de clube, XI rival saudável com cobertura e crédito de gol seguro.
- Cenas 2D específicas de futebol/CS, foto real ou custom, replay/pular/velocidade/preferência; demo WebGL da mesma contratação independente.
- Testes Node VM e WebGL simulado; QA visual, Windows e saves antigos ainda pendentes.
## 0.51.0-preview.1 — 22/12/2026 — branch de integração, não publicado
- CS: revisão do motor 0.50/0.51 e gestão rival, aplicada no portal e standalone.
- Sacasfoot: numeração de camisas, sorteio/limpeza sem alterar idade, standalone de prévia.
- Portal: três minigames permanentes, capas autorais, persistência do Dado e Trajetória livre, pausa das entradas principais LoL/Valorant (dados mantidos).
- Build modular exato, testes e documentação de continuidade Codex/Claude.
- Homologação visual/mobile/saves antigos/Windows pendente.
## 0.49.0 — 20/12/2026 — base anterior
- Visual moderno do CS e tutorial in-game (commit ab9f5be).

