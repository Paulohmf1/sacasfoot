# Tá de Sacas — passagem de desenvolvimento 0.62.0 (23/12/2026)

## Retomar
- Repositório: Paulohmf1/sacasfoot. Branch isolada: codex-062-experimental. Base anterior 0.61.0: fada6132a48354f2fc9e8c31e2243a64ceedc6ea. Ler AGENTS.md, HANDOFF.md, ROADMAP.md, GAME_DESIGN.md e CLAUDE_LEAD.md antes de alterar; comparar main e canais; preservar saves, D1, origem do portal e trabalho de outros agentes.
- Portal único: https://sacas-play.smallsquirrel6.chatgpt.site/ ; instaladores: https://github.com/Paulohmf1/sacasfoot/releases . Futebol e CS são os focos; LoL/Valorant/3D suspensos. Claude é chefe de desenvolvimento e pode reformular, retirar ou manter soluções, sem perder funcionalidades, decisões aprovadas ou saves.
- 0.62 é uma correção do Sacasfoot. CS permanece no checkpoint 0.61; o HTML integrado não muda o motor CS. Negociação com valor livre preservada.

## Implementado
- Contraste de abas ativas: amarelo com texto preto, foco visível. Tática sem emojis nos botões.
- Preparação: candidatos da reserva filtrados por ID de titulares; troca entre titulares por arraste no campo, reserva por toque/arraste; ao substituir, titular retirado volta à lista. Campo e fixture com nomes quebrando linha; sem truncamento na tabela de grupos.
- Libertadores/Sul-Americana: mesmo tamanho de coluna de identificação para todos os times, escudo quando o ativo identificável já existe, sigla do país como fallback, sem destaque específico de time brasileiro ou do clube do usuário, nomes completos e J/PTS alinhados. Qualificação segue informação esportiva.
- Gol compacto: 4,2 segundos reais de exibição, independente da velocidade da partida; não pausa o jogo nem altera resultado. Um gol posterior substitui o cartão. Fim de partida pode encerrar a cena; verificar UX futura sem interromper jogo.
- Criação de clube: três camisas com 13 padrões autorais, três seletores de cores; edição dos kits personalizados já existentes pela preparação, com migração do antigo uniforme 1/2 e terceiro personalizável; escolha de 1/2/3 e contraste automático. As camisas reais NÃO são inventadas: catálogo de referências de 12 uniformes (Palmeiras, Flamengo, Grêmio, Real Madrid), 6 URLs de fotos testadas como arquivos válidos; fonte por uniforme, token tático simplificado não é arte oficial. O terceiro uniforme não confirmado fica desabilitado; as referências 1 e 2 da base antiga estão rotuladas como não verificadas quando não houver fonte. Não afirmar que todas as camisas estão atualizadas. Próximo passo: cobertura real por clube, país, temporada e tipo de kit, imagem oficial/permissão de uso e histórico; se clube só tiver duas, registrar ausência, nunca criar terceira fictícia ou usar camisa de treino como jogo. Preferir fotos isoladas oficiais e guardar URL, data, resolução e hash, com cache e atualização por janela; não utilizar assets de outro jogo.
- Testes: check062.cjs em portal e standalone futebol (13 padrões, 4 clubes com 3 referências, 15 reservas, duração fixa a 1/2/4/8x, substituição e save); career060 e check061 em ambos. Sem homologação Windows ou mobile.

## CS — pendência priorizada, NÃO implementar nesta rodada
Paulo iniciou uma carreira em uma equipe de tier baixo e não disputou nada. É um problema de progressão e elegibilidade, não simplesmente força dos bots. Agendar checkpoint próprio pós-0.62, com:
1. Auditar calendário, filtros de ranking, região, convites, vagas qualificatórias e caminhos de entrada de cada tier. Simular várias temporadas com equipes de tier 1/2/3/4 e clube criado.
2. Pesquisar torneios reais acessíveis a equipes pequenas (qualificatórias abertas/fechadas, campeonatos regionais, ligas e calendários reais). Evitar acesso imediato de times pequenos a majors; não inventar datas/inscrições reais.
3. A temporada deve ter atividades competitivas verificáveis para qualquer equipe elegível: inscrições com prazo, classificatórios, progressão e pontos de ranking, torneios menores, scrims quando não houver evento, feedback claro do motivo de inelegibilidade e do próximo caminho. Nenhum calendário sem perspectivas ou sequência de botões sem jogo.
4. Criar testes de regressão: uma equipe de tier baixo disputa confrontos válidos em uma temporada, progressão plausível sem garantir vitórias, calendários sem sobreposição e equipes fortes preservadas. Testar com save antigo e novo. Separar mudanças do motor de round.
5. Validar visual e publicar com autorização, sincronizando canais envolvidos/portal. Revisar fotos e base continuamente.

## Reproduzir
python development/checkpoint-062/build.py BASE OUTPUT
node development/checkpoint-062/tests/check062.cjs OUTPUT/app/index.html
node development/checkpoint-062/tests/check062.cjs OUTPUT/channel-preview/football/game.html
Base = HTMLs 0.61.0; CS standalone não precisa ser reconstruído nesta rodada.

## Publicação confirmada
- Site público versão 24 e API /api/version confirmando 0.62.0 (experimental). Commit do portal publicado: 9bc1c960f60627a834c43045f1092d5b68ea5df4; commit do Site: 51e171cb20cb57ead7ae98c4d269b55d9cfe8e01.
- game e game-beta confirmados em 28347bb4acba5a41c35db46ea53478b7ad3abf9c (0.62.0); cs-game confirmado em af485d4b5658f78e760f56acba6ab6c705321a80 (0.61.0). Main não alterada; este registro posterior é apenas documental. Instalador existente recebe a atualização de conteúdo ao consultar a sua branch; nenhum novo EXE compilado ou testado.
