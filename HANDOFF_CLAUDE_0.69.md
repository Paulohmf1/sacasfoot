# Handoff Claude — Sacasfoot 0.69.0 experimental
Data de referência: 23/12/2026. Base aprovada: codex-068-experimental, commit 69fb50739764c7d04216cfe098a8a67dda1d4315. Não alterar main; o Claude tem autonomia de revisar, reformular, retirar ou manter todas as soluções de design e código. Preserve saves, imagens personalizadas e o endereço canônico.
 
## Entregue
- Shell futebol com CSS delimitado, contraste das seleções, cabeçalhos, legibilidade de tabelas e responsividade; sem clonar visual de terceiros. Não é uma reconstrução completa de cada tela legada.
- Treino individual: foco automático por posição e fadiga, seletor de foco coletivo por grupo, relatório, histórico de 12 rodadas, XP e bônus limitado a +3 em atributos específicos que o motor usa (attrs22). Não muda idade ou potencial e evita duplicação semanal. Carga influencia energia. Salva campos opcionais em training064 e nos atletas; sem trocar chaves.
- Rivais: atividade real de clubes em divisões brasileiras com elencos no pyramid16; transferência dentro de uma divisão apenas dentro da janela, reserva financeira, profundidade mínima por posição, contratos e interinos. Registro de 60 eventos; evita tocar elenco do usuário. Corrigida cobrança integral de folha mensal a cada rodada nas divisões de fundo (agora pro rata 7/30,4375, não calendário contábil mensal exato). Ligas apenas em tabelas continuam sem negociação por atleta. A gestão da divisão jogada já existia.
- Notícias com dados efetivos da partida, placar, finalizações e competição. Coletivas opcionais variam com placar, desempenho e destaque; usa cena 2D existente com foto do treinador personalizado. Não inventa falas de atletas reais. Cerimônia opcional ao final da temporada, cartões cinematográficos 2D, controle Anterior/Próximo/Fechar e Esc, fotos/escudos se disponíveis.
- 39 retratos verificados e armazenados offline: 22 do São Paulo (página oficial, maioria outubro 2026), 17 do Grêmio (página oficial, data individual não informada). ID ESPN + nome exato, custom PNG vence. 48 escudos adicionais armazenados offline a partir de IDs previamente catalogados da ESPN. As imagens do Grêmio são fotos oficiais de ação, não necessariamente retratos padronizados. Fontes, IDs, dados e verificador em modules e research. Não garante acervo completo, direito de redistribuição comercial ou base de elencos atualizada integralmente.
- CS standalone permanece byte por byte 0.68.0. CS, LoL, Valorant, 3D e Tripo ficam suspensos. Pendências CS: map routing/rotations, defuse, economia e times fracos, calendário T2/T3; deixar para Claude.

## QA real
check069.cjs passou nos dois HTML; check068.cjs passou no portal; season068.cjs no futebol completou 38 liga, 28 copas, 13 continentais, 2268 registros, save válido. Testes de riqueza dos atributos, idade, identidade, delegação, fundos, atletas, notícia e prêmios. Chromium do executor incompleto (binário ausente): browser069.cjs preparado, não homologado; Windows e qualidade visual não homologados. 
## Próximo checkpoint recomendado
Refinar plano de jogo e imprensa com QA real de UI; revisão de todos os menus dropdown restantes, banco de imagens com fontes por clube, calendário/regulamentos por competição, exportação/restauração em saves longos, temporadas plurianuais. Não promover testes sem conferir fonte e canônico. Claude pode substituir o que não fizer sentido.
## Reprodução
python development/checkpoint-069/build.py BASE_068 OUTPUT
node development/checkpoint-069/tests/check069.cjs OUTPUT/app/index.html
node development/checkpoint-069/tests/check069.cjs OUTPUT/channel-preview/football/game.html
