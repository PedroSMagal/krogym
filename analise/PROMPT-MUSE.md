# Prompt de correção — Krogym (versão Muse) — rodada 2

Você fez a v1 do Krogym (PWA offline, pasta Muse/ do repo PedroSMagal/krogym).
Ela foi testada como usuário e tirou 7,5/10. Mantenha tudo que funciona e
corrija/complete, sem quebrar o resto:

CORREÇÕES OBRIGATÓRIAS
1. Logo e ícones: inclua logo.png e icons/icon-192.png, icon-512.png,
   icon-180.png na entrega e confira que TODO arquivo citado no HTML,
   manifest e service worker existe. O cache offline (addAll) não pode
   falhar por arquivo ausente; teste instalação e abertura offline.
2. Enviar treino: ao tocar em Enviar, mostre o código E o link gerados numa
   tela/modal com botões Copiar e Compartilhar (Web Share API) e feedback
   visual. Hoje nada aparece na tela. Teste o ciclo completo: gerar →
   colar em "Receber" → prévia fiel → aceitar / adaptar / recusar.
3. Finalizar treino: se houver séries não registradas, peça confirmação.
   Ao finalizar, mostre resumo: duração, volume total, PRs/1RM estimado,
   comparação divertida do volume e pergunta de cansaço (1–5) e dor.
4. Trocar exercício: mostre lista de substitutos do mesmo músculo com
   equipamento disponível e opção de desfazer. Não transfira séries já
   feitas para o exercício novo.
5. Fontes científicas: cite autor, ano e link nas telas de Dieta e Coach
   (volume, RIR, descanso, proteína, água, sono), não só "meta-análises".

COMPLETAR (do prompt original, ainda falta)
6. Calculadora de aquecimento e de anilhas; importação CSV Hevy/Strong com
   confirmação de nomes; deload automático; card do treino para
   Stories/WhatsApp; streak semanal saudável visível; mapa muscular.
7. Política de privacidade e termos completos em pt-BR dentro do app,
   com campo de contato do responsável (LGPD).

ENTREGA: arquivos completos da pasta, lista de arquivos conferida um a um,
e um roteiro de teste manual de 10 passos provando: instalar, offline,
onboarding, plano, treino ao vivo, enviar/receber entre dois aparelhos,
exportar, apagar e recarregar sem perder dados. Não afirme que funciona
sem ter testado; declare limites honestos.
