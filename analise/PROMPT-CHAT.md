# Prompt de correção — Krogym (versão Chat) — rodada 2

Você fez a versão 0.1 do Krogym (pasta Chat/ do repo PedroSMagal/krogym).
Foi testada como usuário e tirou 4/10: visual bom e persistência ok, mas
entregou um registrador manual, não o app do prompt. Construa o núcleo que
falta, mantendo o visual laranja/preto e a logo:

NÚCLEO OBRIGATÓRIO
1. Onboarding passo a passo: nome/apelido, sexo, idade, altura, peso,
   objetivo, nível, dias/semana, tempo por treino, equipamento, dores/
   limitações e consentimento LGPD explícito (dados de saúde sensíveis,
   ficam no aparelho, exportar/apagar). Sem isso não há personalização.
2. Coach motor de regras (sem IA paga): gerar plano coerente por dias/nível/
   equipamento (2–3 full body/ABC, 4 upper/lower, 5–6 push/pull/legs),
   séries/reps/RIR 1–3/descanso por tipo de exercício, progressão dupla
   (+2,5 kg superiores, +5 kg inferiores ao fechar o topo da faixa),
   explicação em linguagem simples de cada decisão.
3. Treino ao vivo guiado: iniciar, registrar série em 1 toque com carga
   sugerida pela "última vez", timer de descanso automático com vibração,
   trocar exercício por lista de substitutos, finalizar com resumo
   (duração, volume, PR/1RM estimado, cansaço 1–5).
4. Dieta/água/sono com metas calculadas e fonte citada (autor/ano/link):
   calorias por Mifflin-St Jeor ajustada ao objetivo, proteína 1,6–2,2 g/kg,
   água ~35 ml/kg, sono 7–9 h; registro de alimentos com kcal/proteína.
5. Enviar treino pra outra pessoa por código/link/QR, com prévia fiel e
   aceitar / aceitar e adaptar / recusar, sem sobrescrever nada sem avisar.
6. Apagar dados funcionando de verdade (hoje o botão não responde), com
   confirmação e tela limpa depois; política de privacidade/termos no app.

QUALIDADE
7. Validação com mensagem visível (série vazia, campos faltando), feedback
   ao salvar, voltar ao topo ao trocar de aba, histórico com exercícios,
   volume e PR.
8. Confira que todo arquivo citado (HTML/manifest/service worker) existe;
   teste instalar como PWA e abrir offline.

ENTREGA: arquivos completos da pasta e roteiro de teste manual de 10 passos
(onboarding → plano → treino ao vivo → dieta → enviar/receber em dois
aparelhos → exportar → apagar → recarregar). Declare limites honestos;
não entregue "em breve" no lugar do núcleo acima.
