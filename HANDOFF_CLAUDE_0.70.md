# Handoff Claude 0.70.0 — 24/12/2026

## Decisões de Paulo (24/12)
- Consolidar o Sacasfoot (roteador explícito, remover camadas antigas) preservando motor e saves.
- Link oficial passa a ser **Cloudflare** (fora dos domínios OpenAI/Claude). Portal ChatGPT Sites segue até a migração ser confirmada; exportação do D1 do Sites depende do Codex.
- Minigames pausados para reformulação, **não descontinuados**. Foco: Sacasfoot e CS prontos para jogar.
- Ordem aprovada: 0.70 SF base · 0.71 CS rounds/economia (incluir revisão do dinheiro por round, vitória e derrota) · 0.72 SF treino · 0.73 CS mundo · 0.74 SF coletiva + notícias · 0.75 CS acabamento · 0.76 SF banco de dados.
- Paulo testa no Windows; celular esporadicamente.

## O que mudou
Fonte: development/checkpoint-070 (build.py aplica sobre os HTMLs 0.69 do repositório; modules/router070.js e style070.css entram no fim do body, como última camada).
- `route070()` é a única dona da navegação do Sacasfoot (`NAV070`). Chaves: abas `ft` existentes e `Gestão:<sub>` via `S27['Gestão']`. Nenhuma chave de save nova.
- Patch na causa raiz: ternário de fallback de `fmDraw()` → `ft!=='Gestão'?'':planInfo()…`.
- Da Base ao Topo: `qEvent11(p,e,r)`, `comp070`, `x.oppName070`, `rec.teamName070`; candidatos da Intercontinental do outro grupo.

## Limitações conhecidas
- As ~556 camadas antigas continuam no arquivo; a 0.70 neutraliza as que vazavam. Cada tela será reescrita no módulo próprio quando for refeita (Treino 0.72, Coletiva/Notícias 0.74), removendo a camada antiga correspondente.
- Da Base ao Topo: só há clubes do Brasil e da Inglaterra no modo; Libertadores/Champions usam rivais do mesmo país.
- Preparação de partida (preflight057) ainda usa selects — revisar com o layout.
- Fim de temporada: com Mundial de Clubes pendente, "Começar temporada" agenda o Mundial antes de virar (comportamento igual ao 0.69).
- Sem homologação Windows/mobile real; testado em Chromium 1366×900 e 390×844.

## Cloudflare (24/12)
- Pages `tadesacas` + D1 `tadesacas` (id 03eda17f-215b-40b8-977e-646bdbe7662d), na conta de Paulo. Código em hosting/cloudflare.
- `/` = branch `portal` (hoje 0.69.0, commit 2145dc0) · `/beta` = branch `portal-beta` (0.70.0). Promover a 0.70 ao estável só com o OK de Paulo: `git push origin claude-070:portal`.
- API de backup/ranking testada localmente (mock) e GET /api/ranking em produção. Backups do D1 do Sites não foram migrados.

## Pedidos de Paulo ainda abertos (24/12, 19h30) — ordem planejada
1. **0.82** · fotos da Wikipédia (busca rodando pelo PC de Paulo, regra estrita: nome no título/arquivo, clube no texto, sem treinador/ex-jogador) + "Táticas salvas" visível em Time › Elenco.
2. **0.83** · Calendário real: estaduais (jan–mar/abr) antes do Brasileirão (abr–dez), Copa do Brasil e continentais em datas próprias; ligas europeias ago–mai; revisar meio de semana. Layout do Calendário limpo.
3. **0.84** · Liberdade total: jogar qualquer liga do mundo (hoje só bases com elenco completo) e criar clube em qualquer liga. Exige gerar elencos para ligas de fundo (ligas world059 têm só times e força).
4. **0.85** · Prêmios com nomes reais (Bola de Ouro, The Best FIFA, Chuteira de Ouro europeia, Prêmio Puskás, Luva de Ouro/Yashin, Golden Boy, Bola de Prata/Craque do Brasileirão, Rei da América, Seleção do Campeonato…) + layout; Copas e Ligas com layout/busca limpos.
5. Contínuo: fotos desatualizadas (ESPN mostra clube antigo) — trocar por Wikipédia quando a foto é mais recente.
