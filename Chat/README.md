# KROGYM — versão inicial 0.1

## O que já funciona
- Interface responsiva em laranja/preto usando a logo enviada.
- Navegação Início, Treino, Rotina, Social e Perfil; Coach em destaque na experiência.
- Registro de séries e finalização de treino.
- Registro de água, refeições e sono.
- Histórico local e exportação JSON.
- Armazenamento IndexedDB e cache offline via Service Worker.
- Coach determinístico com respostas básicas de segurança.

## Limites desta versão
Esta é uma primeira versão funcional local, não o produto completo descrito no briefing.
Não há contas, autenticação, sincronização entre dispositivos, feed real, amigos, QR/link de treino, chat entre usuários, importação Hevy/Strong, catálogo animado ou integração Strava.
Os dados ficam no navegador/aparelho. Limpar dados do navegador pode apagá-los; exporte um backup.
O Service Worker/PWA requer HTTPS ou localhost. Abrir o HTML diretamente por arquivo não ativa a instalação/offline completo.

## Rodar localmente
Com Python instalado, dentro desta pasta:
    python -m http.server 8000
Abra http://localhost:8000

## Publicar gratuitamente
1. Crie um repositório GitHub e envie os arquivos desta pasta.
2. Em Settings > Pages, escolha Deploy from a branch e a branch principal / root.
3. Aguarde a URL HTTPS do GitHub Pages.
4. Abra no celular e use "Adicionar à tela inicial" no menu do navegador.
Os planos gratuitos e limites podem mudar; confirme os termos atuais do provedor antes de publicar.

## Segurança e saúde
O app não faz diagnóstico nem prescrição clínica. Esta versão não calcula calorias, déficit, perda de peso, percentuais corporais ou doses de suplementos. Em caso de dor persistente ou mal-estar, interrompa a atividade e procure orientação profissional.
