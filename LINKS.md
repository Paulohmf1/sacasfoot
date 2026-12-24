> **24/12/2026 20h50 — Claude:** instaladores com download direto pelo site: https://tadesacas.pages.dev/download/sacasfoot e https://tadesacas.pages.dev/download/cs-manager (o GitHub Releases continua sendo a origem dos arquivos).

> **24/12/2026 15:40 — publicado (Paulo: "sem beta, só versões oficiais"):** site oficial tadesacas.pages.dev = 0.71 (Sacasfoot 0.70 + CS 0.71); canal `game` = 0.70.0 (sha 93235df3…); canal `cs-game` = 0.71.0 (sha de385191…). Canais beta não são mais usados; `/beta` mostra o mesmo que o oficial.

> **24/12/2026 — decisão de Paulo:** link oficial na **Cloudflare**: https://tadesacas.pages.dev/ (branch `portal`) e testes em https://tadesacas.pages.dev/beta (branch `portal-beta`). Publicar = mover a branch; ver hosting/cloudflare/README.md. O portal do ChatGPT Sites abaixo continua no ar até Paulo confirmar o desligamento.



0.69.0: portal e Sacasfoot 0.69.0; CS 0.68.0. Mesmo endereço e instaladores. Ver manifestos e Handoff.


# Tá de Sacas — endereços oficiais e distribuição

Decisão de Paulo, 23/12/2026: manter **um único portal público** para jogar e compartilhar. Não criar novo domínio, site, artefato de publicação ou link de distribuição para cada versão.

## Para jogadores

- **Jogar online (endereço canônico):** https://sacas-play.smallsquirrel6.chatgpt.site/
- **Instaladores Windows (Sacasfoot e CS Manager):** https://github.com/Paulohmf1/sacasfoot/releases

O portal contém os jogos disponíveis. O instalador de cada manager consulta seu próprio canal de jogo e não exige baixar outro EXE a cada checkpoint. Saves web e instalados vivem em origens distintas; use a exportação/importação compatível para transitar entre eles. Não excluir nem redirecionar origens antigas de forma que o usuário perca acesso aos dados.

## Para desenvolvimento

- Repositório único: https://github.com/Paulohmf1/sacasfoot
- Checkpoint integrado atual: `codex-062-experimental` (0.62.0 experimental; confirmar publicação em HANDOFF.md).
- Canal estável de futebol: `game`; teste: `game-beta`.
- Canal estável de CS: `cs-game`; teste: `cs-game-beta`.
- Hospedagem oficial existente: projeto Sites `appgprj_6b2346f332c88191b8d65209552c827d`. Preservar origem, binding D1 `DB`, acesso público, saves e histórico.
- Laboratório 2D: https://sacas-laboratorio-animacoes.smallsquirrel6.chatgpt.site/ — **somente laboratório**, não versão oficial nem link de distribuição.
- Artifacts antigos do Claude e outras prévias: histórico/experimentação; não compartilhar como versão oficial, não atualizar como produção. Manter acessíveis se houver saves ou material que precise ser recuperado.

## Checklist de lançamento (Claude e Codex)

1. Ler AGENTS.md, HANDOFF.md, ROADMAP.md e CLAUDE_LEAD.md na branch de integração mais recente. Confirmar HEADs e comparar com canais públicos. Código fonte aprovado e manifestos do GitHub prevalecem sobre links históricos.
2. Testar e registrar versão, arquivos, hashes, migração dos saves, limitações e aprovação de Paulo. Não mover canais estáveis sem autorização compatível.
3. Publicar os canais autorizados e sincronizar o **mesmo portal público** com o checkpoint integrado aprovado, conforme [RELEASE_SYNC.md](https://github.com/Paulohmf1/sacasfoot/blob/codex-0561-experimental/development/checkpoint-0561/RELEASE_SYNC.md). Os managers podem evoluir alternadamente; não rebaixar ou perder o outro jogo.
4. Validar manifestos de futebol e CS, checksum, versão visível e abertura do portal; confirmar rotas e backup. Verificar o instalador real quando aplicável. Se a hospedagem não estiver acessível ao agente, preparar checkpoint e solicitar a sincronização ao agente com acesso; não improvisar endereço alternativo nem chamar o lançamento de completo.
5. Registrar publicação em HANDOFF e CHANGELOG e atualizar a referência do checkpoint aqui e no README principal. Se falhar, manter o último portal funcional, informar discrepância e permitir retorno ao build anterior sem apagar dados.

Em 23/12/2026: portal e quatro canais confirmados em 0.56.1 experimental. Não equivale à homologação geral de gameplay, imagens, dados ou Windows.


0.56.2: quatro manifestos e Sites versão 18 confirmados; QA lógica e backup local aprovados. Homologação visual/Windows pendente.


## Checkpoint 0.67.0
Origem: codex-067-experimental; canais game/game-beta e cs-game/cs-game-beta. Portal oficial permanece o mesmo.


## Checkpoint 0.68.0
Fonte codex-068-experimental. Portal único, canais Windows sincronizados.
