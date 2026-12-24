# Handoff 0.72–0.82 (Claude, 24/12/2026)
Versões publicadas (portal, portal-beta e canal game): 0.72 a 0.82. O canal cs-game está em 0.71. Cada versão tem pasta development/checkpoint-0XX com modules/, tests/ e build.py; os detalhes estão no CHANGELOG.
- 0.72 · layout ao vivo, botões em vez de selects, Liga/Clube.
- 0.73 · centro de treino.
- 0.74 · coletiva e notícias.
- 0.75 · fotos TheSportsDB.
- 0.76 · camisa com número.
- 0.77 · coletiva v2, base, arte das notícias.
- 0.78 · mercado em cartões, renovação.
- 0.79 · aba Mundo, finanças da IA, transfer ban.
- 0.80 · Seleção exclusiva.
- 0.81 · correções (kits, foto do técnico JPG, menu de botão direito, número da camisa, luvas, gols mais longos, jornais fictícios).
- 0.82 · aba Táticas e fotos Wikimedia (lote 1).

- 0.83 · calendário real (cal083.js). O Estadual usa slots negativos (c.done começa em -P) para jogar antes da rodada 1; c.cal083 troca CDB17.dates por sync083().
- 0.84 · world084.js reescreve compose23 (todas as divisões, FILL084 com clubes de acesso, padTeam084 com atletas gerados de ids 20M+) e cria clube em liga do mundo (draftWorld084).
- 0.85 · awards085.js (awardsPanel068 novo; compute085 usa ledgerStats068 bruto) e mundo085.js (lista do Mundo).

## Fotos (processo)
- A busca roda no navegador embutido do PC do Paulo (aba pt.wikipedia.org), com window.__L = development/checkpoint-081/research/missing.json, window.__R2 = resultados, window.__I = índice e uma pausa de 1 s entre requisições.
- Regra (__ok2): miniatura obrigatória; o texto precisa dizer futebolista e não treinador ou ex-atleta; o nome precisa estar no título ou no arquivo; o clube precisa estar no texto.
- Exportar como id|arquivo e revisar à mão, porque homônimos famosos aparecem (ex.: Cristiano Ronaldo, Alisson Becker, jogadores da Chape falecidos em 2016).
- Proibido: proxy pelo worker Cloudflare (negado no modo automático).

## Pendentes (ordem)
- Copas: layout ainda pede limpeza (pedido do Paulo).
- Fotos: lotes seguintes.
