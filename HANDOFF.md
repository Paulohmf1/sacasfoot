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
