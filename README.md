# Sacasfoot

Manager de futebol do Tá de Sacas para Windows, com atualização automática.

## Como sai uma versão nova

1. Troque `app/index.html` pelo novo `SACAS-Futebol-x.y.z.html`.
2. Mude `"version"` no `package.json` para `x.y.z`.
3. Envie para o ramo `release` (ou, na aba Actions, abra “Gerar instalador do Sacasfoot” e clique em “Run workflow”).
4. O GitHub monta o instalador num Windows e cria um **rascunho** de release com ele.
5. Baixe o instalador do rascunho, teste e clique em **Publish release**.

Só releases publicados chegam aos jogadores: cada Sacasfoot instalado procura a versão nova ao abrir, baixa sozinho e pergunta se pode reiniciar. Os saves ficam no computador e continuam depois da atualização.

O instalador não tem assinatura digital, então o Windows pode mostrar "Editor desconhecido" na primeira instalação (Mais informações → Executar assim mesmo).

## Atualizar sem reinstalar

O launcher troca o jogo e os elencos sem reinstalar nem reiniciar o app:

- **Jogo**: o ramo `game-beta` é o canal de testes. Para liberar para todos, abra a aba Actions → “Publicar versão do jogo para todos” → “Run workflow” (copia `game-beta` para `game`).
- **Elencos das ligas**: o robô “Atualizar dados das ligas” roda todo dia e grava no ramo `data` os clubes, números, posições, idades e fotos da ESPN.
- No jogo instalado, o menu **Atualizações** mostra as versões, troca o canal (Estável/Testes) e aplica na hora.

## CS Manager (instalador próprio)

- Pasta `cs/`: launcher do CS Manager (mesmo esquema do Sacasfoot, saves próprios em `app://csmanager`).
- Jogo: ramos `cs-game` (estável) e `cs-game-beta` (testes), cada um com `game.html` e `manifest.json`.
- Instalador: envie para o ramo `release-cs` (ou rode “Gerar instalador do CS Manager” na aba Actions). O release sai com a tag `cs-vX.Y.Z`.
