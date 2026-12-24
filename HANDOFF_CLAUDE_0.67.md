# Handoff 0.67.0 experimental — 23/12/2026
Base: 0a22331643661826dffe370c0b64a4570ded1fa4 (codex-066-experimental). main intacta; LoL, Valorant e 3D suspensos.
## Sacasfoot
- IA escala por encaixe real em 11 slots, algoritmo de atribuição compartilhado, funções preservam posição natural do cadastro; desenho e ações usam slots e removem lesionados/expulsos. Fadiga para ambos os lados, pressão simétrica, início com mandante. Entrevista pós-jogo contextual adicional.
- Teste reproduzível 80 partidas por faixa de força espelhada: igualdade 24V/31E/25D; +8 43V/25E/12D; -8 4V/21E/55D. Elencos reais, 45 por faixa: igualdade nominal 17V/17E/11D; +8 22V/12E/11D; -8 3V/8E/34D. Amostras não provam balanceamento definitivo nem todas as dificuldades.
- Regressões: 51 formações, movimentação real, presets e saves legados; 40 partidas/3560 minutos, 102 gols, 470 chutes, 2729 passes; mercado, competições e cenas 2D preservadas.
## CS
- Grupos regionais disjuntos para todos fora do Top 12, quatro rodadas MD3 de acesso; competições paralelas da IA simuladas, resultados e pontuação registrados uma vez, não apenas o torneio do usuário. Histórico conservado no save; Major permanece 32 equipes. Formato interno adaptado, não equivale a regulamento oficial de campeonato.
- 58 elegíveis testados; Acend jogou grupo de 14 (28 séries no grupo, 44 equipes paralelas); NAVI pula etapa de acesso e 42 equipes paralelas receberam classificação naquela amostra. Limite de backup compatível com expansão, três slots e seleção. 
## Validação e limites
- Testes de motor e regressão Node/VM aprovados. Chromium não iniciou (binário ausente), QA visual e Windows não homologados. Não houve coleta de fotos/escudos/uniformes novos nem validação externa de elencos; manter esse trabalho no calendário.
- Reproduzir: python development/checkpoint-067/build.py <diretório com os três HTMLs da 0.66> <saída>; node development/checkpoint-067/tests/check067.cjs <HTML> fm|cs. Para regressão usar scripts 0.63/0.66/0.60.
- Próximo: revisar saves em partidas/etapas em andamento e balanço por dificuldade e temporadas longas; melhorar IA/autonomia dos rivais, imagens reais com fontes verificadas e QA visual/Windows. Não alterar main sem coordenação; Claude tem autorização para revisar/reformular/manter/retirar a implementação, layouts e conceitos.
