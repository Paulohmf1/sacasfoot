# 2.0.43 — patrocínios, cópias e telas curtas (checkpoint-243)
- modules/spons243.js: F (futebol) e C (CS) são adaptadores do mesmo motor. Futebol: st25().spons continua sendo o master; os outros ficam em st25().sp243.c. CS: es.sp243.c; soma() resume tudo em sponsors[0] e es.sponsor vale 0 ou -1. No CS a semana é contada pelo lançamento 'Apoio semanal' (ou 'Receita da partida' sem contrato).
- fmSeason pode ser chamada várias vezes com copa pendente: acerto de metas só depois que fm.season mudou.
- modules/guard243.js: IndexedDB sacas-copias. Não existe mais .bak no localStorage (o antigo sai quando há cópia).
- development/exe.py põe a Content-Security-Policy nos dois aplicativos. Endereço novo de rede precisa entrar em connect-src. O site não tem a trava.
- modules/enx243.css: regras de tela curta. research/aud.cjs mede altura, contraste, toque e corte de cada tela.
- tests/s243.cjs <Sacasfoot> <CS>.
# 2.0.42 — economia e equilíbrio da partida ao vivo (checkpoint-241)
- modules/cs241.js: decide(m,lado) escolhe a compra dos dois lados; monta() faz o equipamento; own dentro de cada loadout = o que já foi pago (csCost15 desconta).
- Peso da força no duelo: .0065 por ponto (era .012). O motor é muito sensível: ±.04 na chance do duelo muda 15 pontos na taxa de rounds. Meça antes de mexer.
- research/viv.cjs joga mapas ao vivo sem relógio: `viv.cjs <CS> fundada 56 2 d1 padrao`. Alvos em Normal: fundada ~53% dos rounds, FURIA ~65%, 20º ~47%.
- tests/cs241.cjs <CS>.
# 2.0.40 — logos das cenas (checkpoint-240)
- modules/logos240.json entra em CSIMG170.t logo depois do pacote do 1.7 (chave = nome da equipe).
- Fonte: API da Liquipedia (research/a.py a d.py, com pausa entre consultas). Só entrou logo de página com 2 ou mais jogadores do elenco, ou de modelo de equipe com nome sem ambiguidade. Fora por dúvida: Villainous, Fortress, Glitch, Next Up, Beyond Limits, Nas, XDM. INFINITE faltou (limite do site).
# 2.0.39 — equipe fundada, torneios nacionais e base (checkpoint-239)
- modules/cs238.js desta pasta substitui o da 238 (build troca o bloco inteiro). O(k) = torneios da janela, com o nacional por último quando es.home239 existe.
- modules/cs239.js: países (PAIS), torneios (NAC/PROPRIO), foundEs8 e esDraftView8 do CS, viagens (LOC/DIST), base (es.base239), crescimento dos fundados.
- research/cenas.py gera cenas239.json do ranking da Valve (repositório público counter-strike_regional_standings). A cena de cada equipe foi marcada à mão; em dúvida, ficou de fora. Equipe com jogador que já existe no jogo também fica de fora.
- Nome de torneio não pode repetir entre janelas.
- Testes: tests/cs239.cjs <CS> [pasta de fotos].
# 2.0.38 — escolha de torneio no CS Manager (checkpoint-238)
- modules/cs238.js: OPT[k] lista os torneios da janela k (o último é sempre o circuito de acesso). S055[k] passa a ser o escolhido, por syncCircuit055. Escolha em es.esc238['temporada:k'].
- fields(k) sorteia as classificatórias de todos os torneios da janela de uma vez (es.fd238), para nenhuma equipe jogar dois. others(k) simula os que o jogador não joga, antes do finish28.
- Nomes em OPT não podem repetir: ranking e histórico usam temporada + nome do torneio.
- Tier S do ano em es.tr238.
- **Canais dos aplicativos:** publique sempre em game e game-beta, cs-game e cs-game-beta. O aplicativo do Paulo usa cs-game-beta.
- Testes: tests/cs238.cjs <CS novo> [CS antigo].
# 2.0.37 — revisão do CS Manager (checkpoint-236)
- modules/cs236.js: ranking em es.vr236 (total28 foi trocado; total28 antigo só semeia saves velhos), renovação ren236/renCost, vontade ok236 (rivais) e intr46, notícias em es.nw236 (máx. 48).
- Ranking: soma quase zero por torneio, K=140 vezes o peso de CIRC28. Não volte a somar rank28().pts.
- Teto de salário: teto236 (1,5× mercado). fixW ajusta uma vez os saves antigos.
- body.mt236 = partida em andamento; body.pt236 = aba Partida (inclui o veto).
- photo085 e events083 são internos de closure: mude por build.py, não por reatribuição.
- Testes: tests/cs236.cjs <CS novo> [CS antigo].
## 2.0.44 — Revisão geral do site e dos minigames: segurança, acessibilidade, desempenho e conquistas

**Bug grave corrigido (site)**
- No site (https), o atualizador do aplicativo (`upd34`) procurava o `game.html` do canal `game` e oferecia "Atualizar agora".
- Esse arquivo é a versão do aplicativo, sem minigames e sem contas. Quem aceitava ficava preso nela pelo IndexedDB.
- Agora o atualizador fica desligado no site. Quem já tinha essa cópia guardada é devolvido ao site automaticamente.
- Nada muda no aplicativo nem em `file://` ou `localhost`.

**Segurança (servidor de salas, sha 6b10e1b7…, publicado)**
- A sessão da conta não vai mais no endereço do WebSocket (`&t=`), que acaba nos registros.
  - Ela segue na primeira mensagem (`{t:'auth'}`), nos 4 clientes: Leilão, Rastro, Placar online e mg228.
  - O servidor ainda aceita `t=` para páginas antigas em cache.
- Nomes digitados por pessoas (apelidos, nomes nas salas e nos rankings) passam por `SAN`.
  - Saem marcação, crase, barra invertida e caracteres de controle.
  - As aspas retas viram tipográficas, e `&` vira `e`.
  - Isso impede quebrar atributos HTML em qualquer cliente.
- Os nomes de jogadores enviados pelo anfitrião do Leilão também são limpos.
- Respostas JSON do servidor agora vêm com `Cache-Control: no-store`, `X-Content-Type-Options: nosniff` e `Referrer-Policy: no-referrer`.
- Testes novos em `hosting/salas/tests/contas.mjs`.

**Acessibilidade (auditoria com a skill ux-ui-audit, WCAG 2.2)**
- Rodapé: contraste de 3,91:1 para cerca de 5,6:1.
- Fonte do Placar: de 3,5:1 para cerca de 5,6:1, e a letra passa de 11 px para 12 px.
- Contagem nos botões de competição da Escalação: 1,45:1 corrigido.
- `--mut` escuro passa a ser #8e8e96.
- Campos sem nome acessível ganharam `aria-label`: nome e código nas salas do Rastro, do Placar online, do Leilão e do mg228, e as respostas do mg228.
- Área de toque maior na marca do topo e em "Carreiras salvas".
- Foco visível em todos os controles.
- `prefers-reduced-motion` respeitado.

**Novo: MG230, comum a todos os minigames** (`development/checkpoint-230/modules`)
- Estatísticas por minigame: partidas, vitórias, aproveitamento e melhor sequência.
- Sequência de dias jogando.
- 16 conquistas, com aviso ao ganhar.
- Tudo fica no aparelho, em `sacas.mg230`.
- Painel "Seu desempenho" no topo da página Minigames:
  - desafios de hoje (Placar Perfeito e grade da Velha), com contagem regressiva para os próximos;
  - recordes por minigame e conquistas.
- Compartilhar o resultado dos desafios do dia em texto, sem entregar as respostas.
  - Placar: quadrados V/E/D. Velha: grade 3×3.
  - O botão aparece no fim do desafio e no painel.
- Sons sintetizados (WebAudio, sem arquivos) e vibração curta no celular:
  - acerto, erro, gol, defesa, vitória, derrota e conquista;
  - botão para desligar.
- Ganchos de fim de partida no Placar Perfeito (fora do online), Leilão, Rastro, Placar online, Velha (bot, online e grade do dia), Pênaltis e Escalação.

**Testes**
- mg228, on228 (local, no servidor novo), audit, site214, rastro140, lei205, pon170, placar218, cola218, posicoes220, ranking220, velocidade220, votos223, salvar226 e contas/placar/sim do servidor.
- `homon.cjs` exige outros argumentos; o erro já existia antes.

## 2.0.41 — Escalação Misteriosa: Brasileirão com súmulas de jornal

- Mais 14 elencos no grupo "Brasileirão: campeões e elencos marcantes", que agora tem 49 jogos.
- São escalações reais publicadas em fichas técnicas de jornais e sites (a fonte fica no campo `src`).
- Jogos do título:
  - São Paulo 2006 (1–1 Athletico) e 2008 (1–0 Goiás);
  - Flamengo 2009 (2–1 Grêmio);
  - Fluminense 2010 (1–0 Guarani) e 2012 (3–2 Palmeiras);
  - Palmeiras 2018 (1–0 Vasco) e 2023 (1–1 Cruzeiro);
  - Atlético 2021 (3–2 Bahia);
  - Botafogo 2024 (2–1 São Paulo).
- Jogos marcantes da campanha, porque no jogo do título faltava um titular-símbolo ou não havia escalação publicada:
  - Cruzeiro 2003 (5–2 Fluminense, com Alex);
  - Corinthians 2005 (7–1 Santos);
  - Corinthians 2011 (5–0 São Paulo);
  - Cruzeiro 2013 (5–1 Vitória, com Everton Ribeiro).
- São Paulo 2007 entra como time-base: a escalação base publicada pela Gazeta Esportiva. O jogo do título contra o América-RN não tinha escalação nas fontes.
- Fichas de jornal não têm número de camisa. Nesses jogos as pistas são as mesmas do time-base: posições, iniciais, metade das letras e reta final. O código agora detecta jogos sem número, campo `nn` na visão.
- Em cada linha da ficha, o primeiro nome fica à direita e o último à esquerda, como nas fichas brasileiras.
- Continuam de fora os vices (Vasco 2011, Botafogo 2023, Inter 2009, Grêmio 2013), por falta de escalação conferida.
- Testes: mg228.cjs, on228 local, audit e uma rodada forçada do Corinthians 2005 vista em captura de tela.

## 2.0.36 — Escalação Misteriosa: Brasileirão

- Novo grupo **"Brasileirão: campeões e elencos marcantes"** (35 jogos), agora entre os escolhidos por padrão.
- Regra "os dois":
  - **jogo real** sempre que existe súmula com escalação;
  - **time-base** (os 11 que mais jogaram na temporada) só para quem não tem jogo marcante no banco.
- Jogos reais novos:
  - finais do Mundial de Clubes: São Paulo 2005, Inter 2006, Corinthians 2012, Flamengo 2019, Palmeiras 2021 e Fluminense 2023;
  - Intercontinental 2025 do Flamengo;
  - final da Libertadores 2026 do Palmeiras (1–0 no Estudiantes).
- Finais de Libertadores e Copa do Brasil que já estavam no banco agora também entram nesse grupo quando o time e o ano são da lista de elencos (campo `b`).
- Times-base: Santos 2004 e 2010, Cruzeiro 2014, Corinthians 2015 e 2017, Palmeiras 2016 e 2022, Flamengo 2020 e 2026.
  - Origem: tabelas de jogos ou minutos da Wikipédia em inglês e português.
  - Times-base não têm número fixo de camisa. Por isso as pistas são posições, iniciais, metade das letras e reta final.
- Fica de fora, por falta de dados de escalação confiáveis na fonte: São Paulo 2006–08, Flamengo 2009, Fluminense 2010/2012, Corinthians 2011, Cruzeiro 2013, Palmeiras 2018/2023, Atlético 2021 e Botafogo 2024 (o Botafogo já aparece na final da Libertadores 2024).
- Scripts: `development/checkpoint-228/research/build_bra.py`, com `bra_raw.json`.
- Testes:
  - mg228.cjs: rodadas só do grupo Brasileirão e o placar do time-base;
  - on228 local;
  - audit.

# 2.0.35 — mercado dos rivais e revisão geral (checkpoint-233)
- modules/app233.js: único motor de transferências da IA (market233, chamado no settle no lugar do mkt de 0.96). rivalMarket13, backgroundTransfers069 e rivalFree057 viraram no-op. Regras: price (preço), can (caixa e folha), will (vontade). Estado em fm.mk233 (vendas e compras por janela, técnicos livres em .co). Os caixas antigos das outras divisões são normalizados uma vez por save.
- aiRound14 foi embrulhado: a renda por rodada agora vem de eco(t, divisão). eco32 usa a divisão do usuário; para outros clubes use mercado233.eco.
- modules/rev233.js + cores233.json: cor média de cada camisa medida no desenho (80 clubes × 3). Ao trocar uma camisa de textura, meça de novo; kitGap233 usa essa tabela.
- **Armadilha dos .exe:** `.standalone12 header button{display:none}` escondia botões dentro de qualquer <header> do jogo. Agora vale só para main>header. Teste as telas no Sacasfoot gerado, não só no site.
- Testes: tests/mercado233.cjs <game> <divisão> <clube> <anos> e tests/uniformes233.cjs <game>.
- Conhecido: Paysandu 1 × Londrina 2 é o único par ainda parecido.

# 2.0.32 (Claude, 28/12/2026)
- Pênaltis: pkBand mais estreito/rápido; bot por nível (E.blvl 1–10, sacas.mg228.pkL; histórico pkSh/pkDv no localStorage); zonas e Chutar em pointerdown.

# 2.0.31 — redação e escalações (checkpoint-226)
- modules/app226.js: escalações por cima (replace sem confirm), redação e artes. As notícias novas ficam em fm.wn226 (até 64, cerca de 55 KB por save); world13.news segue com 40 no máximo porque o validador de saves exige isso. conv() traduz os textos antigos de worldNews13 para o formato novo, então quem criar worldNews13 com frase nova deve conferir o conv().
- Fontes: fm.lastRound17 (gols), fm.results14 (sequências), ledgerStats068 (artilharia), pyramid16.tiers[].last, play17 + C18 (copas), world059 (o placar é recalculado com a mesma semente de advanceBackground059).
- Arte: .a226 é o container (cqw) e .ai226 é a grade interna. Não pôr grid nem padding em cqw no .a226.
- Atenção: a regra global img[referrerpolicy]+span vira "bolinha" em qualquer nome ao lado de escudo; está anulada dentro das notícias.
- Testes: tests/salvar226.cjs e tests/noticias226.cjs <game> <rodada> <largura> <clube> <divisão> <rótulo>.

# 2.0.30 (Claude, 28/12/2026)
- Pênaltis: pkBand(nota, canto) define as faixas e a velocidade da barra (mesmo cálculo no motor e na tela); resolve() sem Math.random. Regras testadas em tests/mg228.cjs ("regras pênaltis").
- Diretoria = campo fundador da conta (nome novo; compatível). Servidor 98554946: sessao() devolve fund; salas guardam p.sel e mandam sel nas pessoas; rankings /ranking e /velha gravam sel só a partir da sessão (o cliente não consegue se dar o selo). Cliente: window.SEL228(sel).

# 2.0.29 — Velha, Pênaltis e Escalação (Claude, 27/12/2026)
- checkpoint-228: modules/mg228.js/.css (motores VelhaEngine, PkEngine, EscEngine, DayEngine; telas; páginas v228/k228/e228), esc228.json (gerado por research/build_esc.py), tests/mg228.cjs (bot + grade do dia; bloqueia o POST do ranking) e tests/on228.cjs (online com duas pessoas, servidor real).
- Online desses três: o navegador de quem cria a sala roda o motor e manda o estado público ('state'); o servidor (83a696f8) guarda e repassa as jogadas dos outros ('act') para o anfitrião. Se o anfitrião sair, o jogo para até ele voltar. Rota nova /velha?dia= (ranking da grade do dia; conta "dia" para o nível da conta).
- checkpoint-160/build.py agora gera só app/index.html; os .exe saem dele por development/exe.py (MINI ganhou ESC228 e mg228).
- Grade do dia: makeGrid(data BRT, mínimo 4 respostas por casa), critérios com peso (clubes grandes, seleções campeãs, Copas desde 1982). Mudar a ordem dos dados do Placar muda as grades.
- Observação: um teste antigo mandou um resultado "Técnico 1 de 9" para o ranking da grade de 27/12; ele some sozinho (o dia fechou).

# 2.0.28 — elencos reais da Série C
- Dados em development/checkpoint-225 (elencos225.json, photos225.json, fontes.json; build.py aplica no app; research/monta.py tem as decisões de homônimos). Ids inventados usados até 9900282; o próximo é 9900283.
- **Limites:** 65 idades são estimadas (24 anos; goleiros, 21). No Guarani, Gustavo Fagundes, João Galdino e Alysson Silva estavam acertados, mas sem anúncio oficial. O Figueirense usa a lista de 2026: a maioria dos contratos acabou e o time só se reapresenta em 2027. Onde faltou gente, entrou jogador de 2026 sem saída noticiada.
- Nenê (Botafogo-PB) ficou sem foto: o arquivo do site não tem nome.
- A Série C real tem 24 clubes; o jogo segue com 20. A Série D ainda tem 20 elencos inventados.
- Correção sobre a 2.0.26: o código das contas ainda existe dentro dos .exe, só que oculto (exe.css). Os minigames, esses sim, saíram do arquivo.

# 2.0.27 — login Google (Claude, 27/12/2026)
- Pages: hosting/cloudflare/_worker.js implantado (deployment 106d2d98, aprovado pelo Paulo): CSP script-src + https://accounts.google.com/gsi/client; COOP same-origin-allow-popups. Conferido: /, /beta e /api respondendo.
- site214.js: a função local google() (HTML do botão) escondia window.google; agora usa window.google.
- Só app/index.html mudou (portal e portal-beta). Não mexi em game/cs-game: os .exe não têm contas. Atenção: checkpoint-160/build.py falha no passo do game.html desde a 2.0.26 (não há mais placar090 nele); use só o app/index.html gerado e depois development/exe.py.

# 2.0.26 — os .exe só têm managers (decisão do Paulo, 27/12/2026)
- **Regra:** nada de minigames, contas ou salas online nos .exe. Isso fica só no site.
- **Para o outro chat:** mude apenas app/index.html. Depois rode `python3 development/exe.py app/index.html <Sacasfoot> <CS Manager>`: ele gera os dois aplicativos já sem os minigames. O resultado vai para channel-preview/football/game.html e para os branches game e cs-game. Não aplique mais patch direto em game.html. Se criar um bloco novo de minigame, acrescente o começo dele em MINI, no exe.py.
- **Ideia para o futuro (não começar sem o Paulo pedir):** Sacasfoot online. Uma campanha entre amigos, cada um monta o seu elenco, com dia fixo de jogos (ex.: toda quarta) e janela de transferências periódica (ex.: uma por semana). As regras ainda serão definidas com ele.

# 2.0.25 — contas (Claude, 27/12/2026)
Servidor 2ec86908 (base c150a5e3; também aceita as origens app://sacasfoot e app://csmanager dos .exe, pedido do outro chat): rotas /conta/* (registrar, entrar, recuperar, google, eu, sair, apelido, novo-codigo, apagar) e /adm/* (sugestoes, posicao, contas, conta), objeto 'contas:global'. Senha PBKDF2 100k com sal; sessão 90 dias (token guardado só como hash). Google: verifica o ID token (JWKS, aud = cliente 760824975479-…). Admin = e-mail em ADMIN_EMAILS. Votos /posicoes exigem conta: Ouro/Platina/Fundador em v.c, demais em v.s (sugestões). Salas recebem &t=token e contam partidas com pelo menos 2 IPs. Teste: hosting/salas/tests/contas.mjs.
Cliente: CT224 em site214.js (sacas.conta = {token, conta}); ?privacidade e ?termos abrem as páginas. Placar: ala() soma PD a quem tem MD e PE a quem tem ME; genéricos mostram todas as vagas do setor (.pq224).
Posições: research/expos224.py + wiki_intro_slots.json (introdução da Wikipédia, lida pelo navegador do Paulo em 27/12); build_pos_copas casa 1950 por ano+nome.
PENDENTE: hosting/cloudflare/_worker.js local com CSP liberando https://accounts.google.com/gsi/client e COOP same-origin-allow-popups; precisa de aprovação do Paulo para implantar no Pages. Sem isso o botão do Google não carrega no site publicado.

