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
