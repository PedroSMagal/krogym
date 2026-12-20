# Krogym — análise comparativa das 4 versões (20/12/2026)

Teste como usuário no GitHub Pages, mesmo perfil fictício nas 4:
iniciante, 22 anos, 175 cm, 72 kg, ganhar massa, 4 dias/semana, academia completa.
Fluxo testado: onboarding/LGPD → plano do Coach → treino ao vivo (registrar série,
descanso, trocar exercício, finalizar) → dieta/água/sono → enviar treino →
exportar/apagar → recarregar e conferir persistência. Código também conferido.

## Ranking

| # | Versão | Nota | Resumo |
|---|--------|------|--------|
| 1 | Muse | 7,5 | Mais redonda e coerente hoje; perde por logo/ícones ausentes no repo e enviar sem feedback |
| 2 | Claude | 6,5 | Base mais completa e promissora; perde por bugs graves (Social morta, compartilhar infiel) |
| 3 | Gemini | 6,0 | Visual e telas ótimos, mas é demo: não persiste, não apaga, sem onboarding |
| 4 | Chat | 4,0 | Bonito e honesto, mas é só um registrador manual; núcleo do prompt ausente |

**Mais promissora a médio prazo: Claude** (maior base de funcionalidades reais:
IndexedDB, importação CSV, recuperação, aquecimento, aba de ciência, card).
**Melhor hoje para um usuário usar: Muse.** Se o Claude corrigir os 3 bugs
graves, passa na frente; se o Muse ganhar as funcionalidades que faltam, empata.

## Muse — 7,5/10
Prós: onboarding em 5 passos com consentimento LGPD explicado e obrigatório;
plano Upper/Lower coerente (RIR 1–3, descanso 150s/75s, ~8 séries/músculo);
treino ao vivo com timer grande e vibração; metas certas (2.899 kcal,
144 g proteína = 2 g/kg, água 2.520 ml = 35 ml/kg); persiste após recarregar;
exportar/apagar presentes; acessibilidade (foco, reduced-motion).
Contras: logo e ícones NÃO estão no repositório (imagem quebrada em toda tela
e o service worker falha ao cachear arquivos inexistentes → instalação/offline
comprometidos); botão Enviar não dá feedback nenhum (código não aparece);
finalizar treino incompleto sem confirmação e sem resumo volume/PR/cansaço;
trocar exercício sem lista nem desfazer; fontes científicas genéricas sem
autor/ano/link; sem importação CSV, calculadora de aquecimento/anilhas,
deload, card compartilhável.

## Claude — 6,5/10
Prós: maior conjunto de funções reais (IndexedDB, alimentos TACO, ciência com
referências, aquecimento a partir da carga, recuperação, importação CSV,
card pós-treino, resumo com volume/PR/1RM/cansaço/dor); metas boas
(2.860 kcal, água 2.520 ml); persiste; bloqueia série vazia com aviso.
Contras (graves): aba Social não abre (mostra o Início); enviar treino gera
código mas a prévia de quem recebe vem DIFERENTE do treino enviado
(exercícios e séries trocados); "aceitar e adaptar" sobrescreve o plano
inteiro sem avisar e ainda alterou a altura do perfil (175→170 cm);
logo quebrado (arquivos em icons/ e cloud.js/config.js/vendor ausentes no
repo → service worker falha); dias de perna curtos demais e sem panturrilha;
proteína 130 g (1,8 g/kg) abaixo da faixa combinada; exportar é copiar texto
na mão, sem baixar arquivo; código de envio longo, sem copiar/link/QR.

## Gemini — 6,0/10
Prós: visual mais bonito; plano Upper/Lower sensato; treino ao vivo com
timer/volume/+30s; dieta com fontes citadas na tela (Morton 2018, Helms 2014,
ACSM, TACO, US Navy); enviar treino com prévia aceitar/adaptar/recusar;
exportar JSON/CSV funciona de verdade.
Contras (graves): é demo com dados fixos — abre com perfil "Magal"
pré-preenchido, sem onboarding nem consentimento inicial; NADA persiste
(editar perfil/água e recarregar volta tudo); "apagar dados" confirma mas
não apaga; navegação inferior cortada no desktop (Início/Treino/Dieta fora
da tela); cargas sugeridas altas pra iniciante (supino 60 kg); trocar
exercício transfere a série já feita e mantém carga irreal; Coach não
responde a pergunta feita; promete QR/link e só entrega código; ícones
ausentes no repo (service worker falha).

## Chat — 4,0/10
Prós: visual limpo, logo aparece, botões grandes; registra série/água/sono/
refeição rápido; persiste; exporta JSON de verdade; avisos honestos de
protótipo e de segurança; único com todos os arquivos referenciados presentes
(service worker íntegro).
Contras: não é o app do prompt — sem onboarding, sem dados do usuário, sem
plano gerado (Coach por palavra-chave responde genérico e interpreta mal),
sem timer de descanso, sem sugestão de carga/progressão, sem metas de
dieta/água, sem fontes em tela, sem enviar treino, Social "em breve";
botão apagar dados não responde; validação silenciosa; histórico sem
exercícios/volume/PR.

## Problemas comuns às 4
- Nenhuma tem social/feed real, treinar junto, Strava, música, fotos de
  progresso nem GIFs de exercício (esperado sem servidor, mas precisa do
  próximo passo gratuito: Supabase free tier com RLS).
- 3 das 4 têm arquivos referenciados ausentes no repositório, o que quebra
  logo/ícones e o cache offline. Conferir a lista de arquivos antes de subir.
- Trocar exercício é instantâneo e sem desfazer em Muse, Claude e Gemini.
- Finalizar treino incompleto sem confirmação em Muse e Claude.
