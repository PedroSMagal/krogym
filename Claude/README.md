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
- Sem animações de exercício, fotos de progresso, lembretes por notificação, Strava, unidade lb e técnicas como drop set.
- Recuperação muscular, 1RM, % de gordura e calorias são estimativas, não medição médica.
