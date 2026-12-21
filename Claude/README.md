# Krogym

App de academia (PWA) em português. Funciona no navegador do celular, pode ser instalado na tela inicial e abre sem internet. Todos os dados ficam no aparelho (IndexedDB). Não usa servidor, API paga nem IA externa: o Coach é um motor de regras.

## Como publicar de graça (GitHub Pages)
1. Crie um repositório no GitHub e envie **todos os arquivos desta pasta** (mantenha a pasta `icons`).
2. Em **Settings → Pages**, escolha **Deploy from a branch**, branch `main`, pasta `/ (root)`.
3. Em alguns minutos o app abre em `https://SEU-USUARIO.github.io/NOME-DO-REPO/`. Abra no celular e use "Adicionar à tela inicial".

Alternativas gratuitas: Cloudflare Pages ou Netlify (arraste a pasta).

Testar no computador: `python3 -m http.server 8000` e abrir `http://localhost:8000`.

## Antes de divulgar
- Em `extra.js`, preencha `CONTATO` com o e-mail do responsável (LGPD).
- Confira as citações da aba **Ciência** (em `app.js`, função `V.sci`) e os valores de alimentos (`FOODS` em `extra.js`). Os alimentos são aproximados da TACO, não uma cópia da tabela oficial.
- Ao alterar qualquer arquivo, aumente o número da versão em `sw.js` (`const V='krogym-v1'`) para o celular atualizar o cache.

## Arquivos
`index.html` · `style.css` · `app.js` (dados, plano, treino ao vivo) · `extra.js` (alimentos, progresso, recuperação, Coach por texto, CSV, card) · `sw.js` · `manifest.webmanifest` · `icons/`

## Limites e o que não existe nesta versão
- **Sem conta nem sincronização na nuvem.** Backup: Perfil → Exportar (copiar texto) e Restaurar. Limpar os dados do navegador apaga tudo.
- **Social (amigos, feed, desafios, treinar junto)** precisa de servidor. Opção gratuita: Supabase com Row Level Security. Não implementado.
- **Enviar treino** funciona por código de texto (WhatsApp), sem servidor; link, QR e modo personal com revogação exigem servidor.
- Sem fotos de progresso, lembretes por notificação, Strava, unidade lb e técnicas como drop set.
- Recuperação muscular, 1RM, % de gordura e calorias são estimativas, não medição médica.

## Rodada 2 de correções (20/12/2026)
- Aba Social funcionando (local/offline: enviar/receber por código, link e QR; feed com amigos aguarda servidor).
- Enviar treino fiel: prévia idêntica ao enviado, botões Copiar/Compartilhar, link com `#r=` que abre direto na prévia e QR Code gerado no aparelho (`qr.js`, sem biblioteca externa). Formato compacto `KG3.`; códigos `KG1.` antigos continuam legíveis.
- Aceitar/adaptar salva como treino avulso e nunca altera perfil nem plano; substituir o plano só com confirmação explícita.
- Referências corrigidas (logo/ícones na raiz, sem `cloud.js`/`config.js`/`vendor/`): todo arquivo citado existe e o service worker (`krogym-v3`) cacheia a lista completa para abrir offline.
- Plano equilibrado: panturrilha e glúteos incluídos, ~8 séries duras/semana nos músculos grandes do iniciante (diretas; bíceps/tríceps/panturrilha menos, contando o trabalho indireto).
- Proteína padrão 2,0 g/kg (2,2 em perda de gordura), com a conta mostrada na aba Dieta.
- Exportar baixa arquivo JSON; importar/restaurar aceita esse arquivo. Contato do responsável (LGPD) editável no Perfil e exibido na política.
- Finalizar treino incompleto pede confirmação; trocar exercício mostra lista de substitutos, não transfere séries feitas e tem desfazer.
- Arquivos novos: `fixes.js` (correções) e `qr.js` (QR local). Limites honestos: sem conta/sincronização/feed em tempo real, sem GIFs de exercício, sem Strava/música nesta versão.

## Animações de execução (20/12/2026)
- Botão **Ver execução** no treino ao vivo e na prévia do treino recebido: animação em loop de todos os 41 exercícios do banco, com 3 dicas curtas cada.
- As animações são **geradas em código** (`gifs.js`, SVG animado de boneco articulado laranja/preto) — sem GIF/foto de terceiros, por licença; funcionam offline e respeitam `prefers-reduced-motion` (mostram a posição final parada). Limite honesto: é um boneco estilizado do padrão de movimento, não um GIF realista de pessoa.
