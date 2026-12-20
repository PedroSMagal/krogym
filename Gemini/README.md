# KROGYM — Como publicar de graça (PWA Offline-First)

Este pacote contém o aplicativo **KROGYM** pronto para instalar no Android e iPhone como um PWA real (com `manifest.json`, `sw.js` e ícones oficiais da logo).

## 1. Publicar grátis em 5 minutos (GitHub Pages)
1. Crie uma conta gratuita em `https://github.com`.
2. Crie um repositório público chamado `krogym`.
3. Faça upload de todos os arquivos desta pasta (`index.html`, `manifest.json`, `sw.js` e a pasta `icons/`).
4. Vá em **Settings → Pages → Branch: main / root → Save**.
5. Em ~1 minuto, seu app estará no ar em `https://SEU-USUARIO.github.io/krogym/` com **HTTPS gratuito**.
6. No celular, abra o link no Chrome (Android) ou Safari (iOS) e toque em **"Adicionar à tela inicial"**.

## 2. Alternativas gratuitas
- **Cloudflare Pages** (banda ilimitada para sites estáticos no plano gratuito).
- **Netlify Drop** (arraste a pasta no navegador e já ganha link HTTPS grátis).

## 3. Banco de dados e contas entre 2 aparelhos (opcional e gratuito)
No modo atual, 100% dos dados ficam salvos **offline no próprio aparelho** (IndexedDB + localStorage).
Para sincronizar entre celular e computador ou enviar treinos por código entre **duas contas diferentes pela internet**:
1. Crie um projeto gratuito no **Supabase** (`https://supabase.com`).
2. Abra o **SQL Editor** e rode o arquivo `supabase-rls.sql` incluído nesta pasta (ele já ativa Row Level Security para LGPD).
3. Conecte a URL pública e a chave `anon` do Supabase no código de sincronização.

## 4. Limites dos planos gratuitos (transparência)
- **GitHub Pages / Cloudflare Pages:** custo R$ 0 para hospedagem estática.
- **Supabase Free Tier:** até ~500 MB de banco e 50.000 usuários ativos/mês (projetos inativos por 7 dias podem pausar automaticamente e exigem reativação no painel).
- **Não funciona 100% offline sem backend:** envio de treino em tempo real entre duas pessoas remotas e feed social em tempo real dependem de conexão com a internet e backend (como Supabase). O modo local incluído demonstra o fluxo completo no mesmo aparelho e já salva tudo offline.

## 5. Aviso LGPD
Antes de publicar para o público geral, preencha o campo de contato do **Encarregado de Dados (DPO)** na aba **Perfil → Privacidade / Termos**.
