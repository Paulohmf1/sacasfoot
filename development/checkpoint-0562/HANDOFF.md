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
