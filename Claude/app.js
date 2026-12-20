// Krogym — núcleo: dados, plano (Coach), treino ao vivo, telas base
const LOGO="logo.png";
// ===== Dados do app (tudo fica no aparelho, em IndexedDB) =====
let S={p:null,plan:null,idx:0,log:[],water:{},wt:[],cur:null,saved:[],pr:{},sum:null},tab='home',rt=null,rs=0,imp=null;
const db=new Promise(r=>{try{const q=indexedDB.open('krogym',1);q.onupgradeneeded=()=>q.result.createObjectStore('k');q.onsuccess=()=>r(q.result);q.onerror=()=>r(null)}catch(e){r(null)}});
async function save(){try{const d=await db;d.transaction('k','readwrite').objectStore('k').put(JSON.stringify(S),'s')}catch(e){}}
async function load(){try{const d=await db;return await new Promise(r=>{const q=d.transaction('k').objectStore('k').get('s');q.onsuccess=()=>r(q.result?JSON.parse(q.result):null);q.onerror=()=>r(null)})}catch(e){return null}}
const today=()=>new Date().toLocaleDateString('sv');
const $=s=>document.querySelector(s);
function ask(m,f){$('#mm').textContent=m;$('#md').style.display='flex';$('#my').onclick=()=>{$('#md').style.display='none';f()};$('#mn').onclick=()=>$('#md').style.display='none'}
// ===== Banco de exercícios próprio: [nome, equipamento, composto?] =====
const EX={
peito:[['Supino reto com barra','bar',1],['Supino com halteres','dumb',1],['Supino na máquina','mach',1],['Flexão de braço','body',1],['Crucifixo na máquina','mach',0],['Crucifixo com halteres','dumb',0]],
costas:[['Remada curvada','bar',1],['Puxada na frente','mach',1],['Remada com halter','dumb',1],['Remada sentada','mach',0],['Puxada com halter','dumb',0]],
ombros:[['Desenvolvimento com halteres','dumb',1],['Desenvolvimento na máquina','mach',1],['Desenvolvimento com barra','bar',1],['Elevação lateral','dumb',0],['Elevação lateral na polia','mach',0]],
biceps:[['Rosca alternada','dumb',0],['Rosca direta','bar',0],['Rosca na polia','mach',0],['Rosca martelo','dumb',0]],
triceps:[['Tríceps na polia','mach',0],['Tríceps testa','bar',0],['Tríceps francês com halter','dumb',0],['Mergulho no banco','body',0]],
quad:[['Agachamento livre','bar',1],['Leg press','mach',1],['Agachamento goblet','dumb',1],['Cadeira extensora','mach',0],['Afundo com halteres','dumb',0]],
post:[['Stiff','bar',1],['Stiff com halteres','dumb',1],['Mesa flexora','mach',0],['Flexora em pé','mach',0]],
glut:[['Elevação pélvica','body',1],['Elevação pélvica com barra','bar',1],['Cadeira abdutora','mach',0],['Coice na polia','mach',0]],
pant:[['Panturrilha em pé','mach',0],['Panturrilha sentado','mach',0],['Panturrilha com halteres','dumb',0],['Panturrilha no degrau','body',0]]};
const MN={peito:'Peito',costas:'Costas',ombros:'Ombros',biceps:'Bíceps',triceps:'Tríceps',quad:'Quadríceps',post:'Posterior',glut:'Glúteos',pant:'Panturrilha'};
const T={push:['peito','ombros','triceps'],pull:['costas','biceps'],legs:['quad','post','glut','pant'],up:['peito','costas','ombros','biceps','triceps'],low:['quad','post','glut','pant'],full:['quad','peito','costas','post','ombros','biceps','triceps','pant']};
const TN={push:'Empurrar',pull:'Puxar',legs:'Pernas',up:'Superior',low:'Inferior',full:'Corpo todo'};
const LV={1:'Iniciante',2:'Intermediário',3:'Avançado'};
// ===== Coach: motor de regras (sem IA externa) =====
function build(p){
 const n=+p.days,seq=n<=3?Array(n).fill('full'):n==4?['up','low','up','low']:n==5?['push','pull','legs','up','low']:['push','pull','legs','push','pull','legs'];
 // Séries duras diretas/músculo/semana. Bíceps/tríceps recebem trabalho indireto
 // dos compostos (conta ~0,5), por isso o alvo direto é menor. Panturrilha idem.
 const base=p.goal=='manter'?{peito:6,costas:6,ombros:5,biceps:3,triceps:3,quad:6,post:6,glut:5,pant:5}
  :{1:{peito:8,costas:8,ombros:6,biceps:4,triceps:4,quad:8,post:8,glut:6,pant:6},
    2:{peito:12,costas:12,ombros:9,biceps:6,triceps:6,quad:12,post:12,glut:9,pant:8},
    3:{peito:16,costas:16,ombros:12,biceps:8,triceps:8,quad:16,post:16,glut:12,pant:10}}[p.lvl];
 const freq={};seq.forEach(t=>T[t].forEach(m=>freq[m]=(freq[m]||0)+1));
 const days=seq.map((t,i)=>{
  const out=[];
  T[t].forEach((m,mi)=>{
   const total=Math.max(2,Math.min(6,Math.round(base[m]/freq[m])));
   const L=EX[m].filter(x=>p.loc=='gym'||x[1]=='dumb'||x[1]=='body');
   // 4+ séries no dia: divide em 2 exercícios (composto + isolador) p/ variar o estímulo
   const parts=total>=4?[Math.ceil(total/2),Math.floor(total/2)]:[total];
   parts.forEach((sets,pi)=>{
    const pool=pi==0?L.filter(x=>x[2]==1):L.filter(x=>x[2]==0);
    const list=pool.length?pool:L;
    const x=list[(i+mi+pi)%list.length];
    if(out.some(e=>e.n==x[0]))return;
    out.push({n:x[0],m,e:x[1],c:x[2],s:sets,r:x[2]?'6–10':'10–15',t:x[2]?150:90});
   });
  });
  out.sort((a,b)=>b.c-a.c);
  return{name:TN[t]+' '+String.fromCharCode(65+i),ex:out};
 });
 return{days,target:base.peito,targets:base};
}
function targets(p){const w=+p.kg,m=p.sex=='m';const bmr=10*w+6.25*p.cm-5*p.age+(m?5:-161),f=+p.days<=3?1.375:+p.days<=5?1.55:1.725;
 const tdee=bmr*f,kcal=Math.round(tdee*(p.goal=='ganhar'?1.1:p.goal=='perder'?0.85:1)),pro=Math.round(w*(p.goal=='perder'?2.2:2)),fat=Math.round(w*0.9),carb=Math.max(0,Math.round((kcal-pro*4-fat*9)/4));
 return{kcal,pro,fat,carb,water:Math.round(w*35),fib:Math.round(kcal/1000*14)}}
const avg=a=>a.length?a.reduce((x,y)=>x+y,0)/a.length:0;
function trend(){const w=S.wt.slice().sort((a,b)=>a.d<b.d?-1:1).map(x=>x.kg);if(w.length<14)return'Registre o peso por 14 dias para o Coach avaliar o ritmo (média de 7 dias).';
 const a=avg(w.slice(-7)),b=avg(w.slice(-14,-7)),r=(a-b)/b*100,g=S.p.goal;let t='Ritmo: '+(r>=0?'+':'')+r.toFixed(2)+'% do peso por semana. ';
 if(g=='perder')t+=r>-0.25?'Mais lento que o alvo (−0,5 a −1%). Sugestão: reduzir cerca de 100–150 kcal.':r<-1?'Mais rápido que 1% por semana. Sugestão: subir cerca de 100–150 kcal para preservar músculo.':'Dentro do alvo.';
 else if(g=='ganhar')t+=r<0.1?'Abaixo do alvo (+0,25 a +0,5%). Sugestão: somar cerca de 150 kcal.':r>0.5?'Acima de 0,5% por semana: parte pode virar gordura. Sugestão: reduzir cerca de 100–150 kcal.':'Dentro do alvo.';
 else t+=Math.abs(r)>0.3?'Peso oscilando mais que o esperado para manutenção; ajuste ±100 kcal.':'Estável.';return t+' (estimativa do app)'}
// ===== Treino ao vivo =====
const lastOf=n=>{for(let i=S.log.length-1;i>=0;i--){const e=S.log[i].ex.find(x=>x.n==n);if(e&&e.sets.length)return e.sets}return null};
function sugg(e){const l=lastOf(e.n);if(!l)return{kg:'',l:null};const top=+e.r.split('–')[1],all=l.every(s=>+s.reps>=top);return{kg:+(l[0].kg+(all?(e.c?2.5:1):0)).toFixed(1),l}}
function start(name,ex){S.cur={name,t0:Date.now(),ex,sets:ex.map(e=>{const g=sugg(e);return Array.from({length:e.s},()=>({kg:g.kg,reps:'',done:false}))})};save();tab='train';render()}
function setv(i,j,k,v){S.cur.sets[i][j][k]=v;save()}
function done(i,j){const s=S.cur.sets[i][j];if(s.done){s.done=false;save();return render()}if(!(+s.reps>0)){return toast('Digite as repetições feitas.')}s.done=true;save();render();startRest(S.cur.ex[i].t)}
function toast(m){$('#mm').textContent=m;$('#md').style.display='flex';$('#my').onclick=$('#mn').onclick=()=>$('#md').style.display='none'}
function startRest(sec){stopRest();rs=sec;$('#rest').style.display='flex';tick();rt=setInterval(()=>{rs--;if(rs<=0){stopRest();try{navigator.vibrate&&navigator.vibrate([200,100,200])}catch(e){}toast('Descanso terminou. Próxima série!')}else tick()},1000)}
function tick(){$('#rt').textContent='Descanso: '+Math.floor(rs/60)+':'+String(rs%60).padStart(2,'0')}
function stopRest(){clearInterval(rt);$('#rest').style.display='none'}
function finish(){const c=S.cur;let vol=0,prs=[],ex=[];c.ex.forEach((e,i)=>{const ss=c.sets[i].filter(s=>s.done).map(s=>({kg:+s.kg||0,reps:+s.reps}));ss.forEach(s=>{vol+=s.kg*s.reps;const o=s.kg*(1+s.reps/30);if(s.kg>0&&o>(S.pr[e.n]||0)){S.pr[e.n]=o;if(!prs.includes(e.n))prs.push(e.n)}});ex.push({n:e.n,sets:ss})});
 const dur=Math.round((Date.now()-c.t0)/60000);S.log.push({d:today(),name:c.name,vol,dur,ex});if(c.plan)S.idx++;S.sum={vol,dur,prs,name:c.name};S.cur=null;stopRest();save();tab='sum';render()}
// ===== Enviar/receber treino por código (sem servidor) =====
enc=o=>'KG1.'+btoa(unescape(encodeURIComponent(JSON.stringify(o))));
function dec(s){try{const o=JSON.parse(decodeURIComponent(escape(atob(s.trim().replace(/^KG1\./,'')))));if(!o.ex||!o.ex.length)throw 0;return o}catch(e){return null}}
function preview(){const v=$('#code').value,o=dec(v);imp=o;if(!o){toast('Código inválido. Peça para a pessoa enviar de novo.');return}render()}
function adapt(o){if(S.p.loc=='gym')return o.ex;return o.ex.map(e=>{if(e.e=='dumb'||e.e=='body')return e;const x=EX[e.m].find(y=>y[1]=='dumb'||y[1]=='body');return x?{...e,n:x[0],e:x[1],c:x[2]}:e})}
function accept(ad){const ex=ad?adapt(imp):imp.ex;S.saved.push({name:imp.name,from:imp.from||'alguém',note:imp.note||'',date:today(),ex});imp=null;save();toast('Treino salvo em "Recebidos". Nada foi sobrescrito.');render()}
// ===== Telas =====
const H=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function exBlock(e,i){const g=sugg(e),c=S.cur;return`<div class="card"><h3>${H(e.n)}</h3><div class="mu">${e.s} séries · ${e.r} reps · deixe 1–3 reps sobrando · descanso ${e.t/60} min</div><div class="mu">${g.l?'Última vez: '+g.l.map(s=>s.kg+'kg×'+s.reps).join(', '):'Primeira vez: comece leve.'}</div>`+c.sets[i].map((s,j)=>`<div class="set ${s.done?'d':''}"><span class="mu">${j+1}</span><input inputmode="decimal" aria-label="Carga em kg, série ${j+1}" placeholder="kg" value="${s.kg}" oninput="setv(${i},${j},'kg',this.value)"><input inputmode="numeric" aria-label="Repetições, série ${j+1}" placeholder="reps" value="${s.reps}" oninput="setv(${i},${j},'reps',this.value)"><button class="ck" aria-label="${s.done?'Desmarcar':'Concluir'} série ${j+1}" onclick="done(${i},${j})">${s.done?'✓':'○'}</button></div>`).join('')+'</div>'}
function dayCard(d,i,a){return`<div class="card"><div class="row sp"><h3>${H(d.name)}</h3><span class="mu">${d.ex.length} exerc. · ~${Math.round(d.ex.reduce((x,e)=>x+e.s*(e.t/60+1),0))} min</span></div><div class="mu">${d.ex.map(e=>H(e.n)+' '+e.s+'×'+e.r).join('<br>')}</div><div class="row" style="margin-top:10px"><button class="pr" onclick="${a}">Começar</button></div></div>`}
function wk(){const t=new Date(),d=(t.getDay()+6)%7,m=new Date(t);m.setDate(t.getDate()-d);const k=m.toLocaleDateString('sv');return S.log.filter(l=>l.d>=k).length}
const V={
onb:()=>`<div class="brand"><img src="${LOGO}" alt="Logo Krogym"><div><b>KROGYM</b><small>Treino · Dieta · Evolução</small></div></div><h2>Vamos montar seu plano</h2><p class="mu">Seus dados ficam só neste aparelho. Usamos apenas o necessário para calcular treino e metas.</p>
<label for="sex">Sexo (para o cálculo de calorias)</label><select id="sex"><option value="m">Masculino</option><option value="f">Feminino</option></select>
<label for="age">Idade</label><input id="age" type="number" inputmode="numeric" value="25"><label for="kg">Peso (kg)</label><input id="kg" type="number" inputmode="decimal" value="70">
<label for="cm">Altura (cm)</label><input id="cm" type="number" inputmode="numeric" value="170"><label for="goal">Objetivo</label><select id="goal"><option value="ganhar">Ganhar massa</option><option value="perder">Perder gordura</option><option value="manter">Manter</option></select>
<label for="lvl">Experiência</label><select id="lvl"><option value="1">Iniciante (menos de 1 ano)</option><option value="2">Intermediário (1 a 3 anos)</option><option value="3">Avançado (mais de 3 anos)</option></select>
<label for="days">Dias de treino por semana</label><select id="days">${[2,3,4,5,6].map(n=>`<option ${n==3?'selected':''}>${n}</option>`).join('')}</select>
<label for="loc">Onde treina</label><select id="loc"><option value="gym">Academia completa</option><option value="home">Em casa (halteres e peso do corpo)</option></select>
<p class="mu">Dor persistente, condição de saúde ou transtorno alimentar: procure um profissional. O app não faz diagnóstico nem promete resultado.</p><button class="pr" onclick="mk()">Criar meu plano</button>`,
home:()=>{const p=S.p,d=S.plan.days[S.idx%S.plan.days.length],w=S.water[today()]||0,T2=targets(p),ws=S.wt.slice(-7).map(x=>x.kg);
 return`<div class="brand"><img src="${LOGO}" alt="Logo Krogym"><div><b>KROGYM</b><small>Treino · Dieta · Evolução</small></div></div><div class="card"><div class="mu">Treino de hoje</div>${S.cur?`<h3>${H(S.cur.name)} em andamento</h3><button class="pr" onclick="tab='train';render()">Continuar</button>`:`<h3>${H(d.name)}</h3><div class="mu">${d.ex.map(e=>H(e.n)).join(' · ')}</div><div style="margin-top:10px"><button class="pr" onclick="start(S.plan.days[S.idx%S.plan.days.length].name,S.plan.days[S.idx%S.plan.days.length].ex);S.cur.plan=1">Começar treino</button></div>`}</div>
<div class="card"><div class="row sp"><b>Treinos na semana</b><span>${wk()} de ${p.days}</span></div><div class="bar" role="img" aria-label="${wk()} de ${p.days} treinos"><i style="width:${Math.min(100,wk()/p.days*100)}%"></i></div><p class="mu">Dias de descanso não quebram sua sequência: o que conta é a semana.</p></div>
<div class="card"><div class="row sp"><b>Água</b><span>${w} / ${T2.water} ml</span></div><div class="bar" role="img" aria-label="Água ${w} de ${T2.water} ml"><i style="width:${Math.min(100,w/T2.water*100)}%"></i></div><div class="row" style="margin-top:8px"><button style="flex:1" onclick="addW(250)">+250 ml</button><button style="flex:1" onclick="addW(500)">+500 ml</button></div></div>
<div class="card"><b>Peso (média de 7 dias)</b><div style="font-size:1.6rem;font-weight:800">${ws.length?avg(ws).toFixed(1)+' kg':'—'}</div></div>`},
train:()=>{if(S.cur){return`<h2>${H(S.cur.name)}</h2>`+S.cur.ex.map(exBlock).join('')+`<button class="pr" onclick="finish()">Finalizar treino</button><div style="height:10px"></div><button onclick="ask('Descartar este treino? As séries feitas não serão salvas.',()=>{S.cur=null;stopRest();save();render()})"><span class="er">Descartar treino</span></button>`}
 return`<h2>Seu plano da semana</h2><p class="mu">${S.plan.days.length} dias · alvo ≈ ${S.plan.target} séries duras por músculo por semana. Você pode começar qualquer dia.</p>`+S.plan.days.map((d,i)=>dayCard(d,i,`start(S.plan.days[${i}].name,S.plan.days[${i}].ex);S.cur.plan=${i==S.idx%S.plan.days.length?1:0}`)).join('')+(S.saved.length?'<h2>Recebidos</h2>'+S.saved.map((d,i)=>dayCard({name:d.name+' (de '+d.from+')',ex:d.ex},i,`start(S.saved[${i}].name,S.saved[${i}].ex)`)).join(''):'')+`<h2>Histórico</h2>`+(S.log.length?S.log.slice(-8).reverse().map(l=>`<div class="card row sp"><div><b>${H(l.name)}</b><div class="mu">${l.d} · ${l.dur} min</div></div><b>${Math.round(l.vol)} kg</b></div>`).join(''):'<p class="mu">Seus treinos aparecem aqui.</p>')},
sum:()=>{const s=S.sum,el=s.vol/6000;return`<h2>Treino concluído ✓</h2><div class="card"><div style="font-size:2rem;font-weight:800">${Math.round(s.vol)} kg</div><div class="mu">volume total em ${s.dur} min${s.vol>0?' · cerca de '+el.toFixed(2)+' elefante(s) africano(s) levantado(s)':''}</div></div>${s.prs.length?`<div class="card"><b>🏆 Novos recordes (1RM estimado)</b><br>${s.prs.map(H).join('<br>')}</div>`:''}<p class="mu">Se sentiu dor que não passa, procure um profissional.</p><button class="pr" onclick="tab='home';render()">Voltar ao início</button>`},
diet:()=>{const T2=targets(S.p),w=S.water[today()]||0;return`<h2>Metas diárias</h2><div class="card"><div style="font-size:1.8rem;font-weight:800">${T2.kcal} kcal</div><div class="mu">Proteína ${T2.pro} g · Gordura ${T2.fat} g · Carboidrato ${T2.carb} g · Fibra ${T2.fib} g · Água ${T2.water} ml</div><p class="mu"><span class="tag">estimativa</span> Calculado por Mifflin-St Jeor e fatores de atividade; o ajuste vem da tendência do seu peso, não da fórmula.</p></div>
<div class="card"><b>Peso de hoje</b><div class="row"><input id="wi" type="number" inputmode="decimal" aria-label="Peso em kg" placeholder="kg"><button class="pr" style="width:auto" onclick="addWt()">Salvar</button></div><p>${H(trend())}</p></div>
<div class="card"><b>Água hoje: ${w} ml</b><div class="row" style="margin-top:8px"><button style="flex:1" onclick="addW(250)">+250</button><button style="flex:1" onclick="addW(500)">+500</button><button style="flex:1" onclick="ask('Zerar a água de hoje?',()=>{S.water[today()]=0;save();render()})">Zerar</button></div></div>
<div class="card"><b>Suplementos e sono</b><p class="mu">Creatina monoidratada 3–5 g/dia tem evidência forte. Dormir 7 h ou mais por noite é recomendado para adultos. Não recomendamos outros suplementos por falta de evidência forte.</p></div>
<p class="mu">Registro de refeições com base TACO ainda não está nesta versão.</p>`},
sci:()=>{const R=[['Volume','≥10 séries duras/músculo/semana tende a render mais; app usa 8 (iniciante), 12 (interm.), 16 (avançado); manutenção 6','Schoenfeld, Ogborn, Krieger 2017, J Sports Sci','Forte para ≥10; faixas por nível são estimativa'],
['Esforço (RIR)','1–3 repetições sobrando; falha total não é superior quando o volume é igual','Refalo et al. 2023, Sports Med 53:649','Moderada'],
['Repetições/carga','6–10 em compostos, 10–15 em isoladores; hipertrofia semelhante de 30 a 85% de 1RM','Schoenfeld et al. 2017, J Strength Cond Res','Moderada'],
['Descanso','≥2 min em compostos (usamos 2,5); 1,5 min em isoladores','Schoenfeld et al. 2016, J Strength Cond Res','Moderada; isoladores = estimativa'],
['Frequência','Com volume igual, treinar 2×/semana ou mais não é claramente superior; serve para distribuir séries','Schoenfeld et al. 2016, Sports Med; pré-publicação medRxiv 2026 (ainda sem revisão por pares)','Moderada'],
['Progressão','Progressão dupla: bateu o topo das reps em todas as séries → +2,5 kg (compostos) ou +1 kg','Prática comum','Estimativa'],
['Proteína','1,8 g/kg (2,0 em perda de gordura); benefício estabiliza perto de 1,6 g/kg','Morton et al. 2018, Br J Sports Med; Jäger et al. 2017, ISSN','Forte'],
['Ritmo de peso','Perder 0,5–1%/sem; ganhar 0,25–0,5%/sem','Garthe et al. 2011, Int J Sport Nutr Exerc Metab','Moderada'],
['Gordura/Fibra','0,9 g/kg; 14 g por 1000 kcal','Diretrizes gerais de nutrição','Estimativa'],
['Água','35 ml/kg/dia, mais com calor e suor','Regra prática','Estimativa; sem meta única comprovada'],
['Sono','7 h ou mais para adultos','Watson et al. 2015, Sleep (AASM/SRS)','Forte'],
['Creatina','3–5 g/dia','Kreider et al. 2017, J Int Soc Sports Nutr','Forte'],
['Parciais alongadas','Opcional; evidência recente e ainda incerta','—','Incerto']];
 return`<h2>Ciência por trás dos números</h2><p class="mu">Valores-base usados pelo Coach. Revisões e posicionamentos têm prioridade. As buscas desta versão confirmaram os itens de RIR e frequência; confira cada citação (autor, ano) antes de divulgar o app.</p><div style="overflow-x:auto"><table><tr><th>Tema</th><th>Valor</th><th>Fonte</th><th>Força</th></tr>${R.map(r=>'<tr>'+r.map(c=>'<td>'+H(c)+'</td>').join('')+'</tr>').join('')}</table></div><p class="mu">Estimativas do app (recuperação, 1RM, calorias) não são medição médica.</p>`},
prof:()=>{const p=S.p;return`<h2>Perfil</h2><div class="card"><b>${LV[p.lvl]} · ${p.days} dias · ${p.loc=='gym'?'Academia':'Em casa'}</b><div class="mu">Objetivo: ${p.goal} · ${p.kg} kg</div><button style="margin-top:8px" onclick="S.p=null;render()">Refazer cadastro</button></div>
<div class="card"><h3>Enviar um treino</h3><label for="sd">Qual dia?</label><select id="sd">${S.plan.days.map((d,i)=>`<option value="${i}">${H(d.name)}</option>`).join('')}</select><label for="sn">Bilhete (opcional)</label><input id="sn" maxlength="120" placeholder="Fiz esse pra você começar!"><button class="pr" style="margin-top:8px" onclick="mkCode()">Gerar código</button><textarea id="out" readonly aria-label="Código gerado" style="display:none;margin-top:8px"></textarea></div>
<div class="card"><h3>Receber um treino</h3><textarea id="code" aria-label="Cole o código aqui" placeholder="Cole o código KG1..."></textarea><button class="pr" style="margin-top:8px" onclick="preview()">Ver prévia</button></div>
<div class="card"><h3>Seus dados (LGPD)</h3><p class="mu">Tudo fica neste aparelho, a menos que você ligue a nuvem na aba Social. Nada é vendido nem usado para anúncios. Você pode copiar tudo ou apagar tudo a qualquer momento.</p><button onclick="$('#ex').style.display='block';$('#ex').value=JSON.stringify(S)">Exportar (copiar texto)</button><textarea id="ex" readonly style="display:none;margin-top:8px" aria-label="Seus dados em JSON"></textarea><div style="height:8px"></div><button onclick="ask('Apagar TODOS os dados deste aparelho? Dados na nuvem, se houver, ficam: apague-os em Social → Conta.',async()=>{S={p:null,plan:null,idx:0,log:[],water:{},wt:[],cur:null,saved:[],pr:{},sum:null};await save();render()})"><span class="er">Apagar tudo</span></button></div>`},
pv:()=>`<h2>Prévia do treino</h2><div class="card"><h3>${H(imp.name)}</h3><div class="mu">De: ${H(imp.from||'alguém')}${imp.note?' — “'+H(imp.note)+'”':''}</div><p>${imp.ex.map(e=>H(e.n)+' '+e.s+'×'+e.r+' (descanso '+e.t/60+' min)').join('<br>')}</p></div><button class="pr" onclick="accept(0)">Aceitar e salvar</button><div style="height:8px"></div><button style="width:100%" onclick="accept(1)">Aceitar e adaptar ao meu equipamento</button><div style="height:8px"></div><button style="width:100%" onclick="imp=null;render()">Recusar</button>`};
function mk(){const g=i=>$('#'+i).value,p={sex:g('sex'),age:+g('age'),kg:+g('kg'),cm:+g('cm'),goal:g('goal'),lvl:+g('lvl'),days:+g('days'),loc:g('loc')};
 if(!(p.age>=14&&p.age<=90&&p.kg>30&&p.kg<250&&p.cm>120&&p.cm<230))return toast('Confira idade, peso e altura. Menores de 18 anos precisam de autorização do responsável e de orientação profissional.');
 S.p=p;S.plan=build(p);S.idx=0;S.wt.push({d:today(),kg:p.kg});save();tab='home';render()}
function addW(n){S.water[today()]=(S.water[today()]||0)+n;save();render()}
function addWt(){const v=+$('#wi').value;if(!(v>30&&v<250))return toast('Digite um peso válido em kg.');S.wt=S.wt.filter(x=>x.d!=today());S.wt.push({d:today(),kg:v});save();render()}
function mkCode(){const d=S.plan.days[+$('#sd').value],o=$('#out');o.style.display='block';o.value=enc({name:d.name,from:'Krogym',note:$('#sn').value,ex:d.ex});o.select();try{navigator.clipboard.writeText(o.value)}catch(e){}}
function render(){const a=$('#app'),n=$('#nav');if(!S.p){n.style.display='none';a.innerHTML=V.onb();return}n.style.display='flex';
 const t=imp?'pv':tab;a.innerHTML=V[t]();const T3=[['home','⌂','Início'],['train','🏋','Treino'],['diet','🥗','Dieta'],['sci','🔬','Ciência'],['prof','👤','Perfil']];
 n.innerHTML=T3.map(x=>`<button ${tab==x[0]?'aria-current="page"':''} onclick="imp=null;tab='${x[0]}';render();scrollTo(0,0)"><b aria-hidden="true">${x[1]}</b>${x[2]}</button>`).join('');}
load().then(d=>{if(d)S=Object.assign(S,d);render()});
