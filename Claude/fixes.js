// Krogym — correções rodada 2 (carregado depois de app.js e extra.js).
// Corrige: aba Social morta, enviar/receber treino fiel (+copiar/link/QR),
// adaptar sem tocar perfil/plano, troca de exercício com lista e desfazer,
// finalizar incompleto com confirmação, exportar/importar arquivo,
// contato do responsável editável e conta da proteína visível.
Object.assign(S,{priv:S.priv||{feed:false,peso:false,foto:false},contato:S.contato||''});

// ---------- Enviar/receber: código compacto e FIEL ao original ----------
// Formato KG2: JSON compacto em base64url. Cada exercício vai com nome,
// músculo, equipamento, composto, séries, reps e descanso — a prévia de
// quem recebe é idêntica ao treino enviado. KG1 (formato antigo) continua
// sendo aceito na leitura.
const b64u=s=>btoa(unescape(encodeURIComponent(s))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const ub64u=s=>decodeURIComponent(escape(atob(s.replace(/-/g,'+').replace(/_/g,'/'))));
// KG3: formato compacto (índices no banco de exercícios) para o link caber
// num QR Code legível. Exercício fora do banco vai com nome completo.
const EXLIST=Object.entries(EX).flatMap(([m,l])=>l.map(x=>({n:x[0],m,e:x[1],c:x[2]})));
function packWorkout(d,note){
  return {v:3,n:d.name,b:note||'',x:d.ex.map(e=>{
    const i=EXLIST.findIndex(y=>y.n===e.n);
    return i>=0?[i,e.s,e.r,e.t]:[e.n,e.s,e.r,e.t,e.m,e.e,e.c];
  })};
}
enc=function(o){return 'KG3.'+b64u(JSON.stringify(o));};
dec=function(s){
  try{
    s=String(s||'').trim();
    const h=s.indexOf('#r='); if(h>=0)s=s.slice(h+3);
    s=decodeURIComponent(s);
    let o;
    if(s.startsWith('KG3.')){
      const c=JSON.parse(ub64u(s.slice(4)));
      o={name:c.n,from:'Krogym',note:c.b||'',ex:c.x.map(a=>{
        if(typeof a[0]==='number'){const b=EXLIST[a[0]];if(!b)throw 0;
          return{n:b.n,m:b.m,e:b.e,c:b.c,s:a[1],r:a[2],t:a[3]};}
        return{n:a[0],s:a[1],r:a[2],t:a[3],m:a[4]||'',e:a[5]||'',c:a[6]?1:0};
      })};
    }else if(s.startsWith('KG2.'))o=JSON.parse(ub64u(s.slice(4)));
    else o=JSON.parse(decodeURIComponent(escape(atob(s.replace(/^KG1\./,'')))));
    if(!o||!Array.isArray(o.ex)||!o.ex.length||o.ex.length>30)throw 0;
    o.ex=o.ex.map(e=>({n:String(e.n),m:e.m||'',e:e.e||'',c:e.c?1:0,
      s:Math.max(1,+e.s||3),r:String(e.r||'8–12'),t:+e.t||90}));
    o.name=String(o.name||'Treino recebido').slice(0,80);o.from=String(o.from||'alguém').slice(0,40);o.note=String(o.note||'').slice(0,200);o.ex.forEach(e=>e.n=e.n.slice(0,80));
    return o;
  }catch(e){return null;}
};
function shareLink(code){return location.origin+location.pathname+'#r='+encodeURIComponent(code);}

function sendCard(pfx){
  return `<div class="card"><h3>Enviar um treino</h3>
  <label for="${pfx}d">Qual dia?</label><select id="${pfx}d">${S.plan.days.map((d,i)=>`<option value="${i}">${H(d.name)}</option>`).join('')}</select>
  <label for="${pfx}n">Bilhete (opcional)</label><input id="${pfx}n" maxlength="120" placeholder="Fiz esse pra você começar!">
  <button class="pr" style="margin-top:8px" onclick="mkCode2('${pfx}')">Gerar código e link</button>
  <div id="${pfx}out" style="display:none;margin-top:10px">
    <label>Código</label><textarea id="${pfx}code" readonly aria-label="Código gerado"></textarea>
    <div class="row" style="margin:8px 0">
      <button style="flex:1" onclick="copyText('${pfx}code','Código copiado!')">Copiar código</button>
      <button style="flex:1" onclick="copyText('${pfx}link','Link copiado!')">Copiar link</button>
      <button style="flex:1" onclick="shareWorkout('${pfx}')">Compartilhar</button>
    </div>
    <label>Link (quem abrir vê a prévia)</label><textarea id="${pfx}link" readonly aria-label="Link gerado" style="min-height:56px"></textarea>
    <div id="${pfx}qr" style="text-align:center;margin-top:10px"></div>
    <p class="mu">Quem recebe vê a prévia exata e escolhe aceitar, adaptar ao equipamento ou recusar. Nada é sobrescrito sem a pessoa confirmar.</p>
  </div></div>`;
}
function receiveCard(pfx){
  return `<div class="card"><h3>Receber um treino</h3>
  <textarea id="${pfx}in" aria-label="Cole o código ou link aqui" placeholder="Cole o código KG3... ou o link recebido"></textarea>
  <button class="pr" style="margin-top:8px" onclick="preview2('${pfx}')">Ver prévia</button></div>`;
}
function mkCode2(pfx){
  const d=S.plan.days[+$('#'+pfx+'d').value];
  const code=enc(packWorkout(d,$('#'+pfx+'n').value));
  $('#'+pfx+'out').style.display='block';
  $('#'+pfx+'code').value=code;
  $('#'+pfx+'link').value=shareLink(code);
  drawQR($('#'+pfx+'qr'),shareLink(code));
}
mkCode=function(){ // compatibilidade com o card antigo do Perfil
  const d=S.plan.days[+$('#sd').value],o=$('#out');
  o.style.display='block';o.value=enc(packWorkout(d,$('#sn').value));o.select();
};
function copyText(id,msg){
  const el=$('#'+id);el.select();
  const done=()=>toast(msg);
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(el.value).then(done,()=>{try{document.execCommand('copy');done();}catch(e){toast('Selecione e copie o texto manualmente.');}});
  else{try{document.execCommand('copy');done();}catch(e){toast('Selecione e copie o texto manualmente.');}}
}
function shareWorkout(pfx){
  const link=$('#'+pfx+'link').value;
  if(navigator.share)navigator.share({title:'Treino Krogym',text:'Te mandei um treino no Krogym:',url:link}).catch(()=>{});
  else copyText(pfx+'link','Link copiado! Cole onde quiser enviar.');
}
function preview2(pfx){
  const o=dec($('#'+pfx+'in').value);
  if(!o)return toast('Código inválido. Peça para a pessoa enviar de novo.');
  imp=o;render();scrollTo(0,0);
}
preview=function(){const el=$('#code');if(!el)return;const o=dec(el.value);if(!o)return toast('Código inválido. Peça para a pessoa enviar de novo.');imp=o;render();scrollTo(0,0);};

// ---------- Aceitar/adaptar SEM tocar perfil nem plano ----------
function adaptedEx(o){
  if(!S.p||S.p.loc=='gym')return o.ex.map(e=>({...e}));
  return o.ex.map(e=>{
    if(e.e=='dumb'||e.e=='body')return {...e};
    const x=(EX[e.m]||[]).find(y=>y[1]=='dumb'||y[1]=='body');
    return x?{...e,n:x[0],e:x[1],c:x[2]}:{...e};
  });
}
accept=function(ad){
  // Padrão seguro: salva como treino avulso em "Recebidos".
  // Não altera S.p (perfil) nem S.plan (plano atual) em hipótese alguma.
  const ex=ad?adaptedEx(imp):imp.ex.map(e=>({...e}));
  S.saved.push({name:imp.name,from:imp.from||'alguém',note:imp.note||'',date:today(),ex});
  imp=null;history.replaceState(null,'',location.pathname);save();
  toast('Treino salvo em Treino → Recebidos. Seu plano e seu perfil não foram alterados.');
  tab='train';render();
};
function acceptReplacePlan(){
  // Só com confirmação explícita mostrando exatamente o que muda.
  const novo=imp;
  ask('Substituir seu plano atual ("'+S.plan.days.map(d=>d.name).join(', ')+'") por um plano de 1 dia com o treino "'+novo.name+'" ('+novo.ex.length+' exercícios)? Seu perfil NÃO muda. Dá pra refazer o plano depois no Coach/Perfil.',
    ()=>{
      S.plan={days:[{name:novo.name,ex:novo.ex.map(e=>({...e}))}],target:S.plan.target,targets:S.plan.targets};
      S.idx=0;imp=null;history.replaceState(null,'',location.pathname);save();
      toast('Plano substituído. Perfil intacto.');tab='train';render();
    });
}
V.pv=()=>`<h2>Prévia do treino</h2><div class="card"><h3>${H(imp.name)}</h3>
<div class="mu">De: ${H(imp.from||'alguém')}${imp.note?' — “'+H(imp.note)+'”':''}</div>
<p>${imp.ex.map(e=>H(e.n)+' — '+e.s+' séries de '+H(String(e.r).replace(/[–—]/g,' a '))+' reps · descanso '+Math.round(e.t/60*10)/10+' min').join('<br>')}</p>
<p class="mu">Esta é a prévia exata do que foi enviado. Aceitar salva como treino avulso em "Recebidos" e <b>não altera seu plano nem seu perfil</b>.</p></div>
<button class="pr" onclick="accept(0)">Aceitar e salvar (avulso)</button><div style="height:8px"></div>
<button style="width:100%" onclick="accept(1)">Aceitar e adaptar ao meu equipamento (avulso)</button><div style="height:8px"></div>
<button style="width:100%" onclick="acceptReplacePlan()">Substituir meu plano por este treino…</button><div style="height:8px"></div>
<button style="width:100%" onclick="imp=null;history.replaceState(null,'',location.pathname);render()">Recusar</button>`;

// Abrir link compartilhado (#r=CODIGO) já mostra a prévia
(function(){
  if(location.hash.startsWith('#r=')){
    const o=dec(location.hash.slice(3));
    if(o)imp=o;
  }
})();

// ---------- Aba Social (local, honesta: sem servidor nesta versão) ----------
V.social=()=>{
  const feed=S.log.slice(-6).reverse();
  const pr=S.priv||{};
  return `<h2>Social</h2>
  <div class="card"><h3>Treinar junto e compartilhar</h3>
  <p class="mu">Nesta versão gratuita e offline, o social funciona por <b>código, link e QR</b>: você envia seu treino, a pessoa vê a prévia exata e aceita, adapta ou recusa. Feed com amigos em tempo real precisa de servidor (próximo passo gratuito: Supabase) e ainda não está ligado — nada seu é publicado automaticamente.</p>
  <p class="mu">Sequência saudável: <b>${wk()} de ${S.p.days} treinos nesta semana</b>. Descanso não quebra a sequência.</p></div>
  ${sendCard('so')}
  ${receiveCard('so')}
  <div class="card"><h3>Seus treinos recentes</h3>
  ${feed.length?feed.map(l=>`<div class="row sp"><div><b>${H(l.name)}</b><div class="mu">${l.d} · ${l.dur} min</div></div><b>${Math.round(l.vol)} kg</b></div>`).join(''):'<p class="mu">Conclua um treino e ele aparece aqui. O card de compartilhar fica na tela de resumo do treino.</p>'}
  </div>
  ${S.saved.length?'<div class="card"><h3>Recebidos</h3>'+S.saved.map((d,i)=>`<div class="row sp"><div><b>${H(d.name)}</b><div class="mu">de ${H(d.from)} · ${d.ex.length} exercícios</div></div><button onclick="start(S.saved[${i}].name,S.saved[${i}].ex)">Começar</button></div>`).join('')+'</div>':''}
  <div class="card"><h3>Privacidade do social</h3>
  ${[['feed','Mostrar meus treinos no feed (quando o servidor ligar)'],['peso','Mostrar meu peso para amigos'],['foto','Permitir foto de progresso no feed']].map(([k,l])=>`<label style="display:flex;gap:8px;align-items:center"><input type="checkbox" ${pr[k]?'checked':''} style="width:28px;min-height:28px;flex:none" onchange="S.priv['${k}']=this.checked;save()"> ${l}</label>`).join('')}
  <p class="mu">Tudo desligado por padrão. Você decide o que aparece, e pode desligar quando quiser.</p></div>`;
};

// Enviar/receber também na aba Treino (não só no Perfil/Social)
V.train=(f=>()=>f()+(S.cur?'':sendCard('tr')+receiveCard('tr')))(V.train);

// ---------- Trocar exercício: lista de substitutos + desfazer ----------
let swapIdx=null,lastSwap=null;
const _exBlock2=exBlock;
exBlock=function(e,i){
  let h=_exBlock2(e,i);
  if(lastSwap&&lastSwap.i===i)
    h+=`<div class="card"><span class="mu">Trocado para ${H(e.n)}.</span> <button onclick="undoSwap()">Desfazer troca</button></div>`;
  if(swapIdx===i){
    const L=(EX[e.m]||[]).filter(x=>(S.p.loc=='gym'||x[1]=='dumb'||x[1]=='body')&&x[0]!==e.n&&!S.cur.ex.some(y=>y.n===x[0]));
    const feitas=S.cur.sets[i].filter(s=>s.done).length;
    h+=`<div class="card"><h3>Trocar ${H(e.n)} por…</h3>
    <p class="mu">Mesmo músculo (${MN[e.m]||e.m}), com o equipamento que você tem.${feitas?' As '+feitas+' série(s) já feita(s) serão descartadas (dá pra desfazer).':''}</p>
    ${L.length?L.map(x=>`<button style="width:100%;text-align:left;margin:4px 0" onclick="doSwap(${i},'${x[0].replace(/'/g,"\\'")}')">${H(x[0])} <span class="mu">${x[2]?'composto':'isolador'}</span></button>`).join(''):'<p class="mu">Sem substituto disponível.</p>'}
    <button style="width:100%;margin-top:6px" onclick="swapIdx=null;render()">Cancelar</button></div>`;
  }
  return h;
};
swap=function(i){swapIdx=(swapIdx===i?null:i);render();};
function doSwap(i,name){
  const e=S.cur.ex[i],x=(EX[e.m]||[]).find(y=>y[0]===name);
  if(!x)return;
  lastSwap={i,ex:{...e},sets:S.cur.sets[i].map(s=>({...s}))};
  S.cur.ex[i]={...e,n:x[0],e:x[1],c:x[2],r:x[2]?'6–10':'10–15',t:x[2]?150:90};
  const g=sugg(S.cur.ex[i]);
  // séries novas zeradas: nada é transferido do exercício anterior
  S.cur.sets[i]=Array.from({length:S.cur.ex[i].s},()=>({kg:g.kg,reps:'',done:false}));
  swapIdx=null;save();render();
}
function undoSwap(){
  if(!lastSwap)return;
  S.cur.ex[lastSwap.i]=lastSwap.ex;
  S.cur.sets[lastSwap.i]=lastSwap.sets;
  lastSwap=null;save();render();
}

// ---------- Finalizar treino incompleto: confirmação ----------
const _finish2=finish;
finish=function(){
  if(!S.cur)return;
  const total=S.cur.sets.flat().length,done=S.cur.sets.flat().filter(s=>s.done).length;
  if(done<total){
    ask('Você registrou '+done+' de '+total+' séries. Finalizar assim mesmo? As séries não registradas não entram no histórico.',
      ()=>{lastSwap=null;swapIdx=null;_finish2();});
    return;
  }
  lastSwap=null;swapIdx=null;_finish2();
};

// ---------- Exportar arquivo + importar/restaurar arquivo ----------
function downloadJSON(){
  const payload={app:'krogym',versao:2,exportadoEm:new Date().toISOString(),dados:S};
  const b=new Blob([JSON.stringify(payload,null,2)],{type:'application/json'});
  const a=document.createElement('a');
  a.href=URL.createObjectURL(b);a.download='krogym-dados-'+today()+'.json';a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),4000);
  toast('Arquivo de backup baixado. Guarde ele em lugar seguro.');
}
function importFile(f){
  if(!f)return;
  const r=new FileReader();
  r.onload=()=>{
    let o;try{o=JSON.parse(String(r.result));}catch(e){return toast('Arquivo inválido. Escolha o JSON exportado pelo Krogym.');}
    const d=o&&o.dados?o.dados:o;
    if(!d||!d.p||!d.plan||!Array.isArray(d.plan.days))return toast('Esse arquivo não parece um backup do Krogym.');
    ask('Substituir TODOS os dados atuais pelos do arquivo ('+(o.exportadoEm?o.exportadoEm.slice(0,10):'sem data')+')?',
      ()=>{S=Object.assign({meals:{},custom:[],sleep:{},meas:[],mods:{},priv:{feed:false,peso:false,foto:false},contato:''},d);
        imp=null;save();tab='home';render();toast('Backup restaurado.');});
  };
  r.readAsText(f);
}
function saveContato(){
  const v=$('#contato').value.trim();
  S.contato=v;save();render();
  toast(v?'Contato do responsável salvo e já aparece na política de privacidade.':'Contato apagado.');
}

// Perfil: download/import/contato + enviar/receber completos
V.prof=(f=>()=>f()
  .replace(/<div class="card"><h3>Enviar um treino<\/h3>[\s\S]*?(?=<div class="card"><h3>Importar treinos)/,()=>sendCard('pf')+receiveCard('pf'))
  +`<div class="card"><h3>Backup em arquivo</h3>
  <button class="pr" onclick="downloadJSON()">Baixar meus dados (JSON)</button>
  <label for="impf">Restaurar de um arquivo exportado</label>
  <input id="impf" type="file" accept=".json,application/json" onchange="importFile(this.files[0])">
  <p class="mu">O arquivo contém todos os seus dados. Quem tiver o arquivo tem seus dados: guarde com cuidado.</p></div>
  <div class="card"><h3>Responsável pelo app (LGPD)</h3>
  <label for="contato">E-mail de contato do responsável/encarregado</label>
  <input id="contato" type="email" placeholder="voce@exemplo.com" value="${H(S.contato||'')}">
  <button style="margin-top:8px" onclick="saveContato()">Salvar contato</button>
  <p class="mu">Aparece na política de privacidade abaixo. Preencha antes de divulgar o app.</p></div>`
)(V.prof);

// Dieta: mostrar a conta da proteína (e das outras metas)
V.diet=(f=>()=>{const T2=targets(S.p),kg=S.p.kg,per=S.p.goal=='perder'?2.2:2;
  return f().replace('<div class="card"><b>Peso de hoje</b>',
   `<div class="card"><h3>Como as metas foram calculadas</h3>
   <p class="mu">Proteína: <b>${kg} kg × ${String(per).replace('.',',')} g/kg = ${T2.pro} g/dia</b> (faixa com evidência: 1,6–2,2 g/kg — Morton et al. 2018; ISSN).<br>
   Água: ${kg} kg × 35 ml/kg = ${T2.water} ml/dia (regra prática, ajuste com calor e suor).<br>
   Calorias: Mifflin-St Jeor × atividade, ajustadas ao objetivo e corrigidas pela tendência do peso.</p></div>
   <div class="card"><b>Peso de hoje</b>`);
})(V.diet);

// ---------- QR Code local (sem biblioteca externa) ----------
// Implementação própria compacta (byte mode, correção M) em qr.js,
// carregada sob demanda apenas quando o usuário gera um link.
function drawQR(el,text){
  if(!el)return;
  const render2=()=>{
    try{
      const m=qrMatrix(text);
      const n=m.length,cell=6,pad=4,size=(n+pad*2)*cell;
      let rects='';
      for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(m[y][x])rects+=`<rect x="${(x+pad)*cell}" y="${(y+pad)*cell}" width="${cell}" height="${cell}"/>`;
      el.innerHTML=`<svg width="${Math.min(size,320)}" height="${Math.min(size,320)}" viewBox="0 0 ${size} ${size}" role="img" aria-label="QR Code do link do treino" style="background:#fff;border-radius:8px"><g fill="#000">${rects}</g></svg><div class="mu">Aponte a câmera do outro celular para abrir a prévia.</div>`;
    }catch(e){el.innerHTML='<p class="mu">Link longo demais para QR legível: use Copiar link ou Compartilhar.</p>';}
  };
  if(window.qrMatrix)return render2();
  const sc=document.createElement('script');sc.src='qr.js';
  sc.onload=render2;sc.onerror=()=>{el.innerHTML='<p class="mu">QR indisponível offline na primeira vez: use Copiar link.</p>';};
  document.head.appendChild(sc);
}
