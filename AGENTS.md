# Tá de Sacas — instruções permanentes
## Endereço canônico e publicação
- 24/12/2026: Paulo decidiu migrar o link oficial para a Cloudflare; ver LINKS.md. Enquanto não confirmada, vale o portal abaixo.
- Minigames: pausados para reformulação (não descontinuados); ver MINIGAMES_BACKLOG.md.
- Portal único: https://sacas-play.smallsquirrel6.chatgpt.site/ ; GitHub Releases para instaladores. Ler LINKS.md e sincronizar o mesmo Site após cada lançamento aprovado. Não criar outros domínios/artifacts de produção; manter D1, saves e histórico. Se a IA não tiver acesso, entregar checkpoint para o agente com acesso ao Site e indicar que a publicação ainda está pendente.
## Fonte da verdade e fluxo de trabalho
- Repositório oficial: Paulohmf1/sacasfoot. Leia HANDOFF.md, ROADMAP.md, GAME_DESIGN.md e CHANGELOG.md antes de começar.
- Codex e Claude alternam. Verifique HEAD, branch, PRs e mudanças locais antes de escrever. Use uma branch isolada e checkpoints pequenos; não sobrescreva o trabalho anterior. Não publique, não faça merge em main, não altere branches game, game-beta, cs-game, cs-game-beta, release/release-cs nem acione workflows de release sem aprovação do proprietário.
- Preserve saves, chaves de storage, importação/exportação e retrocompatibilidade; novo formato de dados exige migração testada. Não inclua credenciais. Não adicione ZIPs redundantes ao código.
- Cadastre testes reproduzíveis, diferenças de versão, pendências, riscos e limitações no HANDOFF e CHANGELOG. Faça em cada checkpoint, inclusive quando recursos estiverem acabando. Não declare homologação visual, Windows, dados reais ou online sem testar.
## Produto
- Sacasfoot e CS Manager são prioridades, alternados ou ambos quando solicitado. LoL/Valorant pausados; basquete sem novas expansões agora. Não apagar jogos nem saves.
- Identidade própria moderna, minimalista, preto/branco/amarelo. Interfaces simples com profundidade opcional e delegação. Fotos/escudos reais autorizados apenas nas identificações; capas próprias. PNGs customizados preservados.
- Jogo 2D com ações efetivas no motor; telas não devem apenas somar probabilidades nem acumular texto. Suporte web/mobile/offline e instaladores próprios; saves em nuvem e ligas online são objetivos futuros.
- Animação 2D cinematográfica oficial; eventos relevantes, pular/acelerar/desativar e redução de movimento. Uma demonstração da mesma cena em 3D será experimental e isolada, sem migração geral antes de aprovação.
- Dados reais calculados, editáveis, com fontes, data, versionamento e validação. Não sobrescrever universos em andamento. Traços psicológicos e conflitos são ficção simulada, não avaliações de atletas reais.
- Mini-jogos: foco Dado de Craques, Trajetória e Da Base ao Topo; catálogo permanente sem reset diário obrigatório. Leilão e fantasy apenas futuro. Não reproduzir integralmente jogos de terceiros.
