# Sacasfoot

Manager de futebol do Tá de Sacas para Windows, com atualização automática.

## Portal oficial — um único link

**[Jogar Tá de Sacas online](https://sacas-play.smallsquirrel6.chatgpt.site/)** · [Instaladores Windows](https://github.com/Paulohmf1/sacasfoot/releases)

[Endereços oficiais e checklist de publicação](LINKS.md). O GitHub é a fonte do código; o portal acima é o único endereço de distribuição web. Prévia de Claude e laboratório não são produção. O checkpoint integrado atual é [codex-0562-experimental](https://github.com/Paulohmf1/sacasfoot/tree/codex-0562-experimental), versão 0.56.2 experimental. A branch main contém uma base anterior; consulte o HANDOFF do checkpoint antes de desenvolver.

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
