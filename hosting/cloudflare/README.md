# Portal oficial — Cloudflare Pages

- Endereço: **https://tadesacas.pages.dev/** (canal estável) · **https://tadesacas.pages.dev/beta** (testes).
- Projeto Pages `tadesacas`, D1 `tadesacas` (binding `DB`), conta de Paulo.
- O `_worker.js` serve `app/index.html` lido do GitHub (`raw.githubusercontent.com`) com cache de 5 min:
  - `/` → branch `portal`
  - `/beta` → branch `portal-beta`
- **Publicar** = mover a branch do canal para o commit aprovado (`git push origin <commit>:portal`). Não é preciso reimplantar a Cloudflare.
- API compatível com o portal anterior: `/api/save` (GET/POST), `/api/delete-save`, `/api/ranking` (GET/POST), `/api/delete-ranking`. O código secreto de 64 hex não é gravado; a chave do banco é SHA-256.
- Saves locais são por endereço: quem jogava no portal antigo deve usar "Baixar backup" lá e "Restaurar arquivo" aqui. Backups online do D1 do ChatGPT Sites só migram com exportação feita pelo Codex.
- Reimplantar o worker só quando `_worker.js` mudar.

## 0.88 — download direto e segurança
- `/download/sacasfoot` e `/download/cs-manager`: o worker consulta as Releases do repositório (cache de 15 min) e transmite o `.exe` mais recente com `content-disposition: attachment`. Publicar um instalador novo = criar a Release; o link não muda.
- Cabeçalhos de segurança em todas as respostas; CSP no HTML.
- Limite de 20 POST/min por IP na API (tabela `rl` criada sozinha no D1).
- Implantado em 24/12/2026 (deployment 1f5e9688). Para reimplantar: deployment de Pages com `manifest={}` e o arquivo `_worker.js` (API `pages/projects/tadesacas/deployments`).
