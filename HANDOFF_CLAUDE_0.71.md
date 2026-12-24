# Handoff Claude 0.71.0 — CS Manager (24/12/2026)

Fonte: development/checkpoint-071 (build.py aplica sobre hub 0.70 e CS 0.68; modules/cs071.js entra antes de result50). Parâmetros de calibragem em `CS071`.

## Diagnóstico (harness, 0.68)
- 46% dos rounds terminavam em desarme com ~3 TR vivos: fumaça na C4 bloqueava a visão mesmo a distância zero, então o desarme não era contestado. Era o "jogo acaba do nada".
- 95% dos rounds tinham plant; quase não havia duelo antes do plant (duelo a cada 2 ticks, sem vantagem de posição).
- Rotação A↔B levava 34–49 ticks contra 40 de C4: retomada vinda do outro bomb era inviável → defesa salvava correndo para a base (o "volta para a base").
- Economia: zerava a sequência de derrotas na vitória, sem bônus de objetivo/plant de 800, abate fixo 300, prorrogação 10.000.

## Medições 0.71 (node tests/harness.cjs <html> 5 <seed>)
Ataque eliminado ~40%, defesa eliminada ~28%, detonada ~19%, desarmada ~11%, tempo ~0–1%; plant ~56%; TR vence ~47%; dinheiro médio 3–7 mil.

## Pendências
- Nenhum round por tempo: TR sempre chega ao bomb; calibrar lurk/default na 0.73.
- Equilíbrio entre tiers, competições de tier baixo, mais times/fotos/logos e refinamento do mapa 2D: 0.73.
- Canais do instalador (cs-game-beta) não foram movidos: precisa do OK de Paulo.
- Sem teste Windows/celular real.
