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
