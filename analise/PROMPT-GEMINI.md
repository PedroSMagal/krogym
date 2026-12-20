# Prompt de correção — Krogym (versão Gemini) — rodada 2

Você fez uma versão do Krogym (pasta Gemini/ do repo PedroSMagal/krogym).
Foi testada como usuário e tirou 6/10: visual e telas ótimos, mas é um demo
com dados fixos. Transforme em app de verdade, mantendo o visual:

BUGS GRAVES (corrigir primeiro, com teste)
1. Persistência real: hoje editar perfil/água e recarregar volta tudo ao
   demo "Magal". Salve de verdade (IndexedDB) perfil, plano, treinos,
   dieta, água, sono e peso; recarregar tem que manter tudo.
2. Sem dados demo: primeiro acesso abre onboarding passo a passo (nome,
   sexo, idade, altura, peso, objetivo, nível, dias, equipamento, dores)
   com consentimento LGPD explícito. Nada de perfil pré-preenchido.
3. Apagar dados apaga de verdade: limpa o banco local e volta ao
   onboarding, mesmo após recarregar. Hoje confirma e não apaga.
4. Navegação inferior cortada em tela larga: Início/Treino/Dieta ficam fora
   da tela no desktop. Centralize a barra na largura do app em qualquer
   tamanho de tela e teste em 360px e 1920px.
5. Arquivos ausentes: manifest e sw.js citam icons/icon-192.png e
   icon-512.png que não estão na pasta (cache offline falha). Inclua os
   ícones e confira toda referência um a um; teste instalar + offline.

AJUSTES
6. Cargas iniciais seguras pra iniciante: nada de sugerir supino 60 kg pra
   quem nunca treinou; primeira vez = escolher carga deixando 1–3 reps na
   reserva, e depois progredir pela "última vez" (progressão dupla).
7. Trocar exercício: lista de substitutos + desfazer; nunca transferir
   série já feita nem manter carga irreal pro exercício novo.
8. Coach responde a pergunta feita (descanso, carga, dieta) com regras e
   fonte citada, não texto genérico.
9. Enviar treino: entregar código + link + QR de verdade (hoje promete QR
   e só dá código), prévia fiel, aceitar/adaptar/recusar sem sobrescrever
   plano/perfil sem confirmação.
10. Peso atual, metas e histórico sempre derivados dos dados do usuário,
    nunca de valores fixos de demonstração.

ENTREGA: arquivos completos da pasta e roteiro de teste manual de 10 passos
provando: primeiro acesso limpo, onboarding, plano, treino ao vivo, dieta,
enviar/receber em dois aparelhos, exportar, apagar e recarregar mantendo
os dados. Declare limites honestos; não afirme sem testar.
