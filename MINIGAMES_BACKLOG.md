# Próximo online (pedido do Paulo, 25/12): jogo da trajetória — nome novo a definir
Duas pessoas, primeiro a 5 pontos. Sorteia um jogador; aparecem os escudos dos clubes um por vez, na ordem da carreira (ex.: Sporting → Manchester United → Real Madrid → Juventus → Manchester United → Al Nassr). A cada escudo, 20 s para os dois chutarem ao mesmo tempo; se os dois acertam no mesmo escudo, anula; quem acerta sozinho pontua. Roda no mesmo servidor de salas do Leilão.

# Minigames — projetos guardados (pausados)

Decisão de Paulo, 24/12/2026: minigames **não foram descontinuados**. Ficam fora do hub enquanto Sacasfoot e CS Manager são finalizados, porque ainda estão crus e longe do pedido original. Código e saves preservados.

## Trajetória 1x1 (duelo online)

Ideia de Paulo (24/12/2026), inspirada no formato de disputas entre influenciadores: adivinhar o jogador pela trajetória de clubes.

- **Formato:** duelo 1x1 online; vence quem chegar a **5 pontos** primeiro.
- **Rodada:** os dois jogadores veem a mesma trajetória (sequência de clubes, anos e, opcionalmente, dicas progressivas) e respondem separadamente.
- **Tempo limite por rodada** para impedir pesquisa (ex.: 20–30 s; calibrar).
- **Anti-trapaça:** detectar troca de aba/janela ou app em segundo plano (Page Visibility API `visibilitychange`, `blur` da janela; no celular, app minimizado). Penalidade sugerida: perder a rodada ou dar o ponto ao adversário. Avisar as regras antes da partida.
- **Resposta:** campo com autocompletar a partir do banco de jogadores (evita erro de digitação; aceitar variações de nome).
- **Pontuação:** acerto vale 1 ponto; se os dois acertarem, ponto para quem respondeu primeiro (ou ambos — decidir); empate em 4x4 segue até alguém fazer 5.
- **Online:** sala com código/convite, mesma sequência de trajetórias para os dois (semente compartilhada), placar em tempo real. Backend previsto: Cloudflare (Workers + D1/Durable Objects).
- **Banco:** trajetórias reais verificadas; dificuldade por fama/época.
- **Visual próprio**, sem copiar a identidade dos vídeos de referência.

Status: guardado. Retomar quando Sacasfoot e CS estiverem prontos para jogar.

## Seleção dos Sonhos (7 a 0) — pedidos do Paulo para a próxima rodada (24/12/2026, 21h30)
Publicado na 0.89 o formato básico (Copa 7 jogos e Copa de 48 com 8 jogos). Paulo aprovou como "razoável" e pediu, **para uma atualização futura** (não fazer agora):
1. **Nome novo**: curto, fácil de falar e de lembrar, como "7a0". Sem copiar. Levar opções ao Paulo antes.
2. **Escolha antes de começar**: tela de configuração antes do primeiro sorteio, com formato/competição, modo Clássico × Almanaque (às cegas) e dificuldade (no 7a0 a dificuldade muda o número de re-sorteios). Hoje está tudo junto na tela do campo.
3. **Competições de clubes** com placar perfeito próprio, como no 7a0 (print enviado): Champions League 15–0, Libertadores 13–0, Brasileirão 38–0, Premier League 38–0, La Liga 38–0, Bundesliga 34–0, Campeonato Argentino 38–0, mais o Mundial de Clubes. Cada uma com "figurinha" (cartão colorido + 3 escudos), selo "Em disputa", "Falta no seu álbum"/"Você foi campeão" e "Desafio de hoje". Nas ligas, o jogo simula as 38 rodadas e mostra a posição final.
4. **Álbum/progresso** por competição, **desafio do dia** (mesmo sorteio para todos, fecha num horário fixo, missão bônus), artilharia, perfil, ranking (geral, força, eficiência).
5. **Online depois**: modo com amigos (sala); leilão/draft com R$ 100 contra bot ou amigos, em que o jogo completa o elenco de quem ficar sem dinheiro (só referência, não é o 7a0).
6. **Rework total do site**: está feio e bagunçado. Pesquisar o que prende atenção em grandes sites de jogos de navegador e trazer para a nossa realidade (e depois para os .exe). Criar um **tema claro** opcional, além do escuro.
7. **Dados**: o 7a0 diz usar "base curada" com força subjetiva e não informa as fontes. Fontes abertas encontradas para ampliar a nossa:
   - Fjelstul World Cup Database (github.com/jfjelstul/worldcup, também no datahub.io; 1930–2022, jogadores e escalações; licença aberta PDDL via DataHub).
   - stiles/world-cup (coleta de endpoints públicos da FIFA; elencos de 1930 a 2026).
   - openfootball/worldcup.json (escalações e jogos, domínio público).
   - Wikipédia (elencos por Copa, já usada na 0.89).
   - Para clubes: openfootball (ligas por temporada) e transfermarkt-datasets (dcaribou). Ver a licença de cada um antes de usar.
   - A posição detalhada (LD/ZAG/VOL) pode vir das escalações por jogo (Fjelstul/FIFA) ou da Wikidata.
   - Um artigo no TabNews faz engenharia reversa do 7a0: ele usa gerador aleatório com semente (seed) por partida.

## Placar Perfeito — pedido do Paulo (24/12/2026, 22:28)
- Próxima atualização do minigame: corrigir as posições específicas (GOL, LD, ZAG, LE, VOL, MC, MEI, MD, ME, PD, PE, CA). Hoje os jogadores das Copas só têm setor (G/D/M/F), e os dos clubes vêm das posições genéricas da Wikidata ("midfielder", "forward"). Fontes possíveis: escalações por jogo (Fjelstul worldcup DB / FIFA) e posições da Wikipédia em pt/en.
- Regra reforçada: do 7a0 copiamos só a mecânica e o que afeta a jogabilidade. Artes, cartões, cores e layout são nossos (0.91 trocou as figurinhas por cartões próprios).

## Leilão (Paulo, 25/12/2026, 01:57)
- É um minigame próprio, separado do Placar Perfeito. Por liga, só o elenco atual: Brasileirão Série A (sem divisões menores), La Liga, Premier League etc. Não mistura épocas, ligas nem seleções.
- "Não quero adaptar, quero refazer o jogo": falta o link do site de referência do leilão para copiar a mecânica exata (o 7a0 não tem leilão). Com amigos fica para depois.
