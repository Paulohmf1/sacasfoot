# Leilão online (proposta, 25/12/2026 — aguardando o Paulo)
- Salas com código de 6 letras e link para compartilhar; o criador configura a sala (liga, 5/11, formato, mercado, overall) e quem entra escolhe apelido e escudo; cadeiras vazias viram bots.
- Servidor dono da verdade: um Durable Object por sala (Worker próprio, "tadesacas-salas", ligado ao site), com WebSocket. O relógio, os lances, o sorteio, o mercado e o campeonato rodam no servidor; o navegador só mostra e envia ações. Isso evita trapaça e mantém todos no mesmo segundo.
- Regras de rede: quem cair volta à sala pelo mesmo link e recupera o time; técnico parado por 2 lotes passa a ser conduzido por um bot até voltar (como na referência). Partidas do campeonato ao vivo para todos ao mesmo tempo, com cada técnico mudando o próprio estilo.
- Sem cadastro na primeira versão; limites de criação de salas por IP; salas somem 2 h depois de terminar.
- Etapas: 1) sala + leilão ao vivo online; 2) mercado (compras e trocas entre pessoas, com aceite do outro lado); 3) campeonato ao vivo sincronizado; 4) depois, o mesmo servidor serve o Placar Perfeito online.

# Depois da 1.0 (25/12/2026)
- Mapas do CS com o Paulo: marcar Mirage, Inferno, Dust II... no editor e transformar em dado oficial (MAPX_OFFICIAL100). IA de rotação e utilitária usando esses dados.
- CS.exe: levar a 1.0 (relatos, killfeed, editor) para o aplicativo do CS (branch cs-game), com aprovação.
- Leilão: referência exata (link do site) e modo com amigos. Placar Perfeito: apelidos exatos, online.
- Tema claro opcional; trocar handlers inline para endurecer a CSP.

# Cadência combinada com Paulo (24/12/2026)
Alternar: **Sacasfoot + CS juntos**, depois **um minigame**, e repetir. Um minigame por vez, até a forma final. Minigame atual: **Placar Perfeito** (0.89–0.95 no ar).

## 0.96 — Sacasfoot + CS Manager (publicada; pendente: economia em 5 temporadas, divisões/circuito e mapa 2D do CS, direção visual do CS)
- Sacasfoot: IA de mercado entre clubes da IA; IA tática dos rivais (formação e estilo conforme adversário e placar); confirmar a economia em 5 temporadas.
- CS Manager: tiers e circuito, times e logos próprios, mapa 2D. A direção visual depende da escolha do Paulo entre as três do artifact.
## 0.97 — Placar Perfeito (publicada)
## 0.98 — Sacasfoot + CS (publicada)
## 0.99 — Placar Perfeito: Leilão contra bots (publicada)
## Próxima: 1.00 — Sacasfoot + CS (pedidos do Paulo, 25/12 02:00)
- CS, mapa 2D com regras reais de cada mapa: covers, pontos que dá para "varar" (a bala atravessa o objeto) e lugares fechados que bloqueiam a visão. Montar mapa por mapa junto com o Paulo: um editor em grade no próprio jogo, onde ele marca cover, varado e ponto cego, e a gente salva como dado do mapa.
- CS, IA de round que usa esses dados (segura ângulo em cover, vara parede conhecida, usa ponto cego e rotação) em vez de "dado jogado para cima". Cada decisão precisa ter motivo visível no log.
- CS, killfeed com ícones como no jogo: arma de cada abate (AK-47, M4, AWP, pistolas, faca), headshot, assistência, utilitária na cabeça (granada, molotov, flash) e abate pela parede. Ícones desenhados por nós.
- Site, Sacasfoot.exe e CS.exe: canal "Relatar bug / sugestão" em todos os jogos e minigames. Texto, print (imagem), jogo, versão e tela atual, gravados no backend (D1 + armazenamento de imagens). Lista protegida por código para Paulo, Claude e Codex lerem e responderem.
- Placar: apelidos curtos dos jogadores de clubes (hoje o nome completo da Wikidata).
## Depois: Placar Perfeito online (salas com amigos)
## Antigo item do Placar
- Posições específicas (VOL, MC, MEI, MD, PD...) com fontes de escalação; simular os outros grupos para os melhores terceiros da Copa 2026; online e leilão mais tarde.

# Planejamento revisado — 24/12/2026 21h (Claude, depois da revisão completa)
No ar: Sacasfoot e site **0.88.0** (https://tadesacas.pages.dev/), CS Manager 0.71. Downloads diretos em /download/sacasfoot e /download/cs-manager. Detalhes de cada versão no CHANGELOG.

## Próximas versões (ordem proposta; Paulo pode reordenar)
1. **Minigames (0.89+)**: refazer um por versão, igual em mecânica ao site de referência que Paulo enviar, com visual próprio. Aguardando os links. Hoje existem Seleção dos Sonhos, Trajetória, Da Base ao Topo, Impostor, Mais ou Menos, Conecte e 4 antigos.
2. **Fotos, lote 2**: a busca no PC do Paulo (≈1.040 de 1.414) segue com revisão manual de homônimos. Depois, trocar fotos com clube antigo (ESPN desatualizada) por fotos atuais via Wikidata/Commons.
3. **Sacasfoot — profundidade**:
   - IA de mercado entre clubes da IA (hoje elencos estáveis, poucas transferências entre eles).
   - IA tática dos rivais (formação e estilo conforme adversário e placar).
   - Seleção: Copa do Mundo/Eliminatórias com calendário FIFA.
   - Confirmar a economia em 5+ temporadas (sim087).
4. **QA real**: Paulo testa no celular e no Windows. Corrigir o que aparecer; auditoria automática (checkpoint-086/tests/audit.cjs) a cada versão.
5. **Aplicativo Windows**: novo instalador (ícone, nome, atualização automática do executável) e backup na nuvem dentro do app (CORS para a origem do app).
6. **Site, segurança de longo prazo**: trocar os handlers inline e `new Function` por eventos, para a CSP deixar de permitir 'unsafe-inline' e 'unsafe-eval'. Também um painel simples de saúde (uso do D1 e erros).
7. **CS Manager** (quando Paulo voltar a ele):
   - Escolher uma das três direções visuais do artifact "CS Manager — três direções visuais".
   - Tiers e circuito, times e logos, mapa 2D.
   - Economia e IA de rounds já revistas na 0.71.
8. **Trajetória 1x1 online**: duelo até 5 pontos, com salas e Durable Objects. Ver MINIGAMES_BACKLOG.md.

## Regras que continuam valendo
Só versões oficiais; não perder saves; sem listas suspensas; ligas e clubes reais apenas na identificação; não usar o worker como proxy para contornar limites de terceiros.



**Decisão atualizada — 24/12/2026:** CS Manager continua ativo, com roadmap próprio e atualizações alternadas com Sacasfoot ou conjuntas quando solicitado. A versão 0.70 prioriza futebol; não descontinuar CS. LoL, Valorant e 3D permanecem suspensos.

# Retomada Claude — planejamento 0.70 (não publicado)
Leia [HANDOFF_CLAUDE_RETOMADA_0.70.md](HANDOFF_CLAUDE_RETOMADA_0.70.md): feedback confirmado, prioridades P0/P1, referências EA, testes e continuidade. Fonte jogável permanece 0.69.0. Não há alteração executável neste checkpoint.

# 0.69.0 experimental — Sacasfoot
[Handoff técnico](HANDOFF_CLAUDE_0.69.md). Desenvolvimento individual, notícias, premiação 2D, rivais, 39 fotos oficiais e 48 escudos offline. CS standalone permanece 0.68.0; não retomar sem orientação de Paulo.

# 0.68.0 experimental — Sacasfoot: calendário, gestão e premiações
[Handoff técnico](HANDOFF_CLAUDE_0.68.md). CS sem mudanças de motor; Paulo solicitou que seu refinamento seja deixado para Claude posteriormente.

Priorizar Sacasfoot. CS: auditar economia e IA de rounds posteriormente com Claude, conforme HANDOFF. Ligas com estatísticas de atletas e imagens oficiais continuam em expansão.

# 0.67.0 experimental — equilíbrio e circuito regional
Implementação e auditoria: [HANDOFF_CLAUDE_0.67.md](HANDOFF_CLAUDE_0.67.md). Base 0.66 preservada; Claude mantém a liderança técnica, pode reformular ou remover o código após validar saves e regressões.

Próximos: temporadas longas e dificuldade, dados/imagens reais, QA Windows e visual, IA de rivais. Pausas anteriores mantidas.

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

# 0.61.0 experimental
- [x] 37 retratos validados com fallback offline, cenas cinematográficas distintas, calibragem inicial de futebol e retake CS.
- [ ] 0.62: ampliar banco oficial, QA visual/Windows, regulamentos e mercado/IA; preservação de saves.

# 0.60.0 experimental
- [x] Calendário referência CBF, mercado exterior, liga de desenvolvimento simulada, painel ao vivo e gol lateral, projeção CS.
- [ ] 0.61: fotos, cenas 2D, QA visual/Windows e IA; regulamentos completos pendentes.

# 0.59.0 experimental
- [x] Passe espacial, autoria de finalização e retomada/retirada CS por tempo de rota. Testes de lógica e regressão.
- [ ] 0.60 regulamentos, calendários, mercado internacional e universo de base; 0.61 imagens e cenas 2D. Homologação e calibração do motor seguem pendentes.

# 0.58.1 — 23/12/2026
- [x] Refinar mercado e contratos, navegação e correções visuais pontuais no CS.
- [ ] 0.59: IA de partida dos dois managers, teste contrafactual e visual/Windows.
- [ ] Regulamentos, base juvenil, fotografias e animações — manter calendário.

# 0.57 / 0.58 — checkpoint experimental
- [x] Aprovação do modelo híbrido mercado e campeonatos.
- [x] Treinador, pré-temporada opcional, guia, coletiva, Copinha e universo paralelo simplificado (0.57).
- [x] Interpolação do campo e indicação de estado real do desarme (0.58).
- [ ] Regulamentos e calendários integrais, IA de rivais, imagens, visual/Windows. Não declarar universo completo.

# 0.56.2 — 23/12/2026
- [x] Invariantes de gols e desarme sob disputa, rotações em situações sustentadas de pressão; QA lógica.
- [x] Quadro de escalação, alternância compacto/visual no elenco, mercado e competições iniciais.
- [ ] Aprovar refinamentos visuais de mercado/campeonatos com Paulo; expandir o motor de universo: todas as ligas ativas, estaduais/regionais/nacionais/internacionais obrigatórios conforme elegibilidade, apenas pré-temporada opcional. Não expor opções falsas.
- [ ] Preservar 0.57/0.58; testar visual e Windows; melhorar imagens e elencos.

# Complemento pós-publicação 0.56.1 — 23/12/2026
- [x] Sincronizar portal oficial com canais game/game-beta e cs-game/cs-game-beta, versão 0.56.1 experimental; preservar D1 e saves. Incluir atualização do portal nos checkpoints seguintes.
- [ ] P0 de qualidade: Sacasfoot — gol sempre deve resultar de ação espacial coerente com bola, posse, direção e autoria da finalização; testar ataques, contra-ataques e reinícios.
- [ ] P0 de qualidade: CS — avaliar bombsite bloqueado, rotação coerente mediante tempo e informações, contestação de desarme e condições reais de término do round; sem garantir resultado nem impedir desarme legítimo protegido.
- [ ] Ideia futura: avaliar Tripo AI para protótipos de objetos, ambientes e modelos 3D autorais; testar malhas, texturas, rig, formatos, custos, licenças, desempenho. **Não integrar agora, manter foco 2D e aguardar autorização específica.**

# Atualização 0.56.1 — checkpoint concluído
- [x] Contratos pesquisáveis e negociáveis, vencimento/calendário e salários mensais, proposta parcelada doméstica, cláusula de saída e finanças mensais rivais.
- [x] Janela por datas (17 regras), bloqueios no motor e IA; manutenção das temporadas legadas.
- [x] Pré-partida de liga/copas interativas, escalação/funções, dois uniformes simulados editáveis, instruções específicas de posição ligadas ao motor.
- [x] 22 retratos HLTV + 4 escudos visualizados, 8 imagens oficiais Palmeiras e 22 posições primárias verificadas. Auditoria geral ainda pendente.
- [ ] Homologação Windows/navegador, cenários de competições passivas, mercado internacional parcelado e câmbio global, fontes/licenças. Próximo 0.57 mantém o escopo já aprovado; consultar handoff.

# Roadmap aprovado
## P0 — checkpoint de integração da 0.51
- [x] Conferir 0.49.0 / ab9f5be e origem de todas as três prévias.
- [x] Combinar motor CS 0.50/0.51 e rivais com portal fixo e correções de futebol. Standalone futebol separado em channel-preview/football/game.html; CS em cs/app/index.html.
- [x] Testar em Node VM também via portal. Registrar entradas, hashes, resultados e módulos de reprodução.
- [ ] Revisar em navegador desktop/mobile: criação/carreira carregada, tutorial, elenco, numeração, mercado, partidas, mortes/placar, C4, smokes, dados antigos e PNGs. Instalar/testar Windows em canal de testes; não publicar sem aprovação.
## P1 — motores e bugs (em andamento)
- [x] 0.53: instrução individual com geometria, seleção de ações e desgaste; ordens contextuais antes/depois do plantio e logs.
- [x] 0.52: kit de desarme, retomada, visibilidade e limpeza de callbacks; empréstimos, XI rival e crédito de gols.
- [ ] Homologação visual e refinamento contrafactual de instruções individuais e gestão rival; manter prioridade.
- CS: QA visual e regras de round, estabilidade de movimento e traçado pelos mapas reais, prevenção de flicks, economia/kit, compra, visibilidade, mortes, posição e comunicação baseada em eventos; instruções simples com impacto verificável e replay/analista.
- Futebol: QA de partidas 2D, movimentação/posições/cobertura, IA dos adversários, substituições, formações e instruções que alteram decisões.
- Testes contrafactuais com semente/estado iguais e instruções distintas; não garantir vitória por efeito artificial.
## P2 — cenas 2D (prioridade de qualidade)
- [x] 0.54: composição 2D específica com alta resolução quando fonte disponível, PNG de maior definição e catálogo candidato.
- [ ] Revalidar todas as imagens via CI/inspeção; publicar o catálogo somente com relatório. Testar prévia visual e instaladores.
- [x] 0.53: promoção da base do futebol e destaque da série CS.
- [x] Refinar pipeline PNG e cenário 2D; usuário rejeitou 3D estilizado. **Suspender 3D até nova autorização.**
- [x] Primeiras cenas de contratação/empréstimo e anúncio de line-up; laboratório 2D/3D offline.
- [ ] Validação visual/mobile, desempenho e extensão a outros eventos e caminhos de mercado.
- Sacasfoot: anúncio/apresentação de contratação com número e foto do próprio save; coletiva interativa; vestiário e troféu.
- CS: anúncio da line-up, entrada no palco, scrim, MVP.
- Primeiro sistema de cenas 2D reutilizável e específicas por modalidade. Fotos/PNG do save, efeitos, ritmo, controle e pular. Não confundir cenas fictícias com fatos reais.
- Protótipo 3D anterior permanece arquivado; não investir, não colocar na navegação e não migrar sem nova autorização.
## 0.54.1 — retorno do teste de Paulo
- Hotfix experimental: fechamento de cenas, valores digitáveis, contraproposta estável, contratos legíveis, PNG de base, peneira sem taxa, aptidão de Arias, consulta de elencos, remoção de interrupções do CS, seleção dos 50 times já existentes e desbloqueio do draft. Ver TEST_FEEDBACK_2026-12-22.md.
- QA de navegador/Windows e imagens pendente. Claude é chefe de desenvolvimento conforme CLAUDE_LEAD.md.
## 0.55 — expansão CS (prévia de integração 0.55.0-preview.1)
- [x] Oferta inicial das 50 organizações existentes (0.54.1; teste de lógica).
- [x] 70 organizações disponíveis, 61 elencos conciliados Valve/HLTV, 135 URLs de fotos, 27 logos e 167 amostras equipe/mapa em 27 equipes. Expansão gradual; nove elencos pendentes, cobertura restante e direitos pendentes.
- [x] Agenda 2027 com sete etapas inspiradas no calendário anunciado, classificação por mérito, dois Majors de 32 times, chaves MD3, copas regionais combinadas; torneio fora do ranking simulado. Formatos, cotas, datas e premiações não oficiais quando adaptados.
- [ ] Refinar circuitos separados por região, calendários e formatos exatos, caminhos para EPL, mais torneios e dados; validar direitos e imagens.
- [ ] Validar novas equipes e imagens, migração segura de saves, torneios e desempenho; publicar prévia testada.
## P3 — mercado e gestão (0.56–0.57)
- [x] 0.56 primeiro checkpoint publicado: encaixe global das 13 formações, editor, aptidão/slot visual e motor, salários da equipe do usuário e comissão no mês; regressões passaram. 
- [ ] Fechar 0.56: dados reais de posições/escalações, homologação visual e Windows, salários dos rivais, negociação, câmbio internacional e cláusulas/parcelas.
- 0.56: folha mensal pelo calendário e migração retrocompatível; contratos, renovação, empréstimos, parcelas, cláusulas, moedas locais/euro, orçamento/fluxo inteligível. **Auditoria geral de posição, não exceção Arias:** todos os jogadores, posições primárias/secundárias verificadas (quando possível), cores e formações em acordo com aptidão, IA de escalação e editor; teste de todos os slots e formações.
- 0.57: treinador criado ao assumir clube real, PNG, anúncio 2D, coletivas opcionais, notícias da base/profissional, Copinha e outras competições de base simuladas, jovens reais com fonte, tutorial in-game.
- 0.58: mapa CS visual e geometria/visibilidade com dados permitidos; revisão dos motores e QA de posição/escalação; imagem oficial prioridade transversal.
- Negociações dinâmicas, empresários, desejos, salários, cláusulas, parcelamento, concorrência, empréstimos quando aplicáveis, balanço, patrocínios, delegação.
- Futebol: hierarquia, diretoria, categorias de base, jovens, técnicos rivais, desempregado, acesso/rebaixamento.
- CS: academia, scouting, analistas, estrutura, economia, mercado rival, tiers.
## P4 — personalidades e bastidores
- Simulação fictícia de ambição, disciplina, liderança, lealdade, profissionalismo, reação à pressão; moral e confiança. Decisões, efeitos mensuráveis e delegação; detalhe opcional.
## P5 — dados e refinamento
- Atualizações por janela com fontes autorizadas e validação, dados versionados, editor, fotos/escudos oficial/permitido, competições reais e mais clubes/times por tier. Não alterar saves em andamento.
- Refinar só os minigames existentes; leilão e fantasy futuros. Outros managers pausados, sem perda de dados.
- Homologação web/mobile/offline/Windows, testes regressivos e posterior avaliação de nuvem e multiplayer.

