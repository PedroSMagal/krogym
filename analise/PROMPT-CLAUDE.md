# Prompt de correção — Krogym (versão Claude) — rodada 2

Você fez uma versão do Krogym (pasta Claude/ do repo PedroSMagal/krogym).
Foi testada como usuário e tirou 6,5/10: é a base mais completa, mas tem
bugs graves. Mantenha as funcionalidades e corrija, sem quebrar o resto:

BUGS GRAVES (corrigir primeiro, com teste)
1. Aba Social não abre: tocar em Social mostra o conteúdo do Início.
2. Enviar treino infiel: o código gerado, ao ser colado em Receber, mostra
   prévia com exercícios/séries DIFERENTES do treino enviado. A prévia tem
   que ser idêntica ao original (nome, exercícios, séries, reps, descanso).
3. "Aceitar e adaptar" sobrescreve o plano inteiro sem avisar e alterou a
   altura do perfil (175→170 cm). Adaptar nunca pode tocar no perfil nem
   apagar o plano atual sem confirmação explícita mostrando o que muda;
   ofereça salvar como treino avulso além de substituir o plano.
4. Arquivos ausentes: index.html e sw.js citam cloud.js, config.js,
   vendor/supabase.js, icons/icon-192.png, icons/icon-512.png e
   icons/logo.png que não estão na pasta (logo quebrado, cache offline
   falha). Inclua todos os arquivos citados ou remova as referências;
   confira a lista um a um e teste instalação + offline.

AJUSTES
5. Dias de perna curtos e sem panturrilha: equilibre volume superior/
   inferior e garanta ~8–10 séries duras/músculo/semana pro iniciante,
   como a sua própria aba de ciência recomenda.
6. Proteína: use 1,6–2,2 g/kg (meta padrão 2,0 g/kg), não 1,8 fixo sem
   explicação; mostre a conta.
7. Exportar: baixar arquivo JSON de verdade (além de copiar texto) e
   importar esse arquivo de volta (restaurar).
8. Enviar treino: botão Copiar, link compartilhável e QR além do código;
   deixe o recurso também na aba Treino, não só escondido no Perfil.
9. Finalizar treino incompleto: pedir confirmação.
10. Trocar exercício: lista de substitutos + desfazer, sem transferir
    séries já feitas.

ENTREGA: arquivos completos da pasta, lista conferida, e roteiro de teste
manual de 10 passos provando cada correção (principalmente Social abrindo,
prévia idêntica ao enviado e adaptar sem tocar no perfil/plano). Declare
limites honestos; não afirme sem testar.
