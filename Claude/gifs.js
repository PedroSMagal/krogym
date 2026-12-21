// Krogym — animações de execução geradas em código (SVG animado).
// Sem GIF/foto de terceiros (licença): boneco articulado desenhado aqui,
// interpolando posição inicial -> final -> inicial em loop. Funciona offline.
// Pontos do boneco: [cabeça,pescoço,quadril,joelho,pé,joelho2,pé2,
//                    ombro,cotovelo,pulso,cotovelo2,pulso2]
const KG_POSES={
// deitado no banco, empurrar para cima (supino)
bench:{prop:'bench',a:[[52,76],[66,78],[110,80],[130,94],[130,126],[138,94],[140,126],[68,78],[68,50],[68,26],[76,50],[76,26]],
 b:[[52,76],[66,78],[110,80],[130,94],[130,126],[138,94],[140,126],[68,78],[50,88],[68,60],[58,90],[76,60]]},
// deitado, abrir/fechar os braços (crucifixo)
fly:{prop:'bench',a:[[52,76],[66,78],[110,80],[130,94],[130,126],[138,94],[140,126],[68,78],[46,56],[30,34],[54,60],[40,36]],
 b:[[52,76],[66,78],[110,80],[130,94],[130,126],[138,94],[140,126],[68,78],[66,48],[66,24],[74,48],[74,24]]},
// flexão: corpo reto, cotovelos dobram
pushup:{prop:'floor',a:[[44,56],[58,62],[116,76],[146,88],[170,98],[146,94],[170,104],[60,64],[58,90],[56,114],[66,90],[64,114]],
 b:[[44,72],[58,78],[116,88],[146,94],[170,98],[146,100],[170,104],[60,80],[40,94],[56,114],[48,98],[64,114]]},
// tronco inclinado, puxar até a barriga (remada curvada / com halter)
row:{prop:'floor',a:[[58,44],[74,52],[118,68],[122,102],[118,138],[130,102],[130,138],[76,54],[78,86],[80,114],[86,86],[88,114]],
 b:[[58,44],[74,52],[118,68],[122,102],[118,138],[130,102],[130,138],[76,54],[102,68],[92,86],[108,70],[98,86]]},
// sentado, puxar de cima até o peito (puxada na frente)
pulldown:{prop:'seat',anchor:[74,6],a:[[100,40],[100,54],[100,94],[76,106],[72,138],[112,106],[116,138],[100,60],[78,34],[72,12],[110,34],[104,12]],
 b:[[100,40],[100,54],[100,94],[76,106],[72,138],[112,106],[116,138],[100,60],[70,76],[76,56],[118,76],[104,56]]},
// sentado, puxar na horizontal (remada sentada)
seatedrow:{prop:'seat',anchor:[26,74],a:[[94,34],[96,48],[100,88],[74,100],[58,132],[110,100],[112,132],[96,54],[72,70],[46,74],[80,76],[54,80]],
 b:[[94,34],[96,48],[100,88],[74,100],[58,132],[110,100],[112,132],[96,54],[112,74],[90,80],[118,78],[96,84]]},
// empurrar acima da cabeça (desenvolvimento)
ohp:{prop:'floor',a:[[100,30],[100,44],[100,84],[98,112],[96,140],[108,112],[112,140],[100,50],[76,54],[74,34],[116,54],[118,34]],
 b:[[100,30],[100,44],[100,84],[98,112],[96,140],[108,112],[112,140],[100,50],[84,28],[84,8],[108,28],[108,8]]},
// braços sobem pelos lados (elevação lateral)
latraise:{prop:'floor',a:[[100,30],[100,44],[100,84],[98,112],[96,140],[108,112],[112,140],[100,50],[86,74],[84,98],[114,74],[116,98]],
 b:[[100,30],[100,44],[100,84],[98,112],[96,140],[108,112],[112,140],[100,50],[66,52],[40,48],[126,52],[150,48]]},
// rosca: antebraço sobe (os dois braços)
curl:{prop:'floor',a:[[100,30],[100,44],[100,84],[98,112],[96,140],[108,112],[112,140],[100,50],[88,74],[88,100],[112,74],[112,100]],
 b:[[100,30],[100,44],[100,84],[98,112],[96,140],[108,112],[112,140],[100,50],[88,74],[72,54],[112,74],[128,54]]},
// rosca alternada: um braço de cada vez (aqui, um sobe e o outro fica)
curlalt:{prop:'floor',a:[[100,30],[100,44],[100,84],[98,112],[96,140],[108,112],[112,140],[100,50],[88,74],[88,100],[112,74],[112,100]],
 b:[[100,30],[100,44],[100,84],[98,112],[96,140],[108,112],[112,140],[100,50],[88,74],[72,54],[112,74],[112,100]]},
// tríceps na polia: cotovelo fixo, antebraço desce
pushdown:{prop:'tower',anchor:[72,12],a:[[102,30],[102,44],[102,84],[100,112],[98,140],[110,112],[114,140],[102,50],[88,74],[74,56],[112,74],[84,60]],
 b:[[102,30],[102,44],[102,84],[100,112],[98,140],[110,112],[114,140],[102,50],[88,74],[86,102],[112,74],[110,102]]},
// tríceps testa: deitado, antebraço dobra sobre a testa
skull:{prop:'bench',a:[[52,76],[66,78],[110,80],[130,94],[130,126],[138,94],[140,126],[68,78],[68,48],[68,24],[76,48],[76,24]],
 b:[[52,76],[66,78],[110,80],[130,94],[130,126],[138,94],[140,126],[68,78],[68,48],[46,40],[76,48],[54,40]]},
// tríceps francês: cotovelos para cima, antebraço atrás da cabeça
french:{prop:'floor',a:[[100,34],[100,48],[100,86],[98,112],[96,140],[108,112],[112,140],[100,54],[82,34],[82,10],[112,34],[112,10]],
 b:[[100,34],[100,48],[100,86],[98,112],[96,140],[108,112],[112,140],[100,54],[82,34],[96,52],[112,34],[104,52]]},
// mergulho no banco
dip:{prop:'dipbench',a:[[92,26],[92,40],[92,78],[70,98],[66,132],[104,98],[106,132],[92,46],[104,66],[108,86],[82,66],[100,86]],
 b:[[92,42],[92,56],[92,94],[70,104],[66,132],[104,104],[106,132],[92,62],[78,80],[108,86],[72,84],[100,86]]},
// agachamento
squat:{prop:'floor',a:[[100,28],[100,42],[100,82],[98,112],[96,140],[108,112],[112,140],[100,48],[86,62],[72,66],[114,62],[128,66]],
 b:[[76,44],[84,56],[112,88],[76,102],[72,140],[88,104],[92,140],[84,62],[70,74],[58,78],[96,74],[110,78]]},
// leg press: reclinado, pernas empurram a plataforma
legpress:{prop:'legpress',a:[[54,50],[66,62],[92,90],[116,72],[144,62],[122,80],[148,72],[68,68],[84,84],[96,92],[76,90],[90,98]],
 b:[[54,50],[66,62],[92,90],[102,94],[128,82],[106,100],[132,90],[68,68],[84,84],[96,92],[76,90],[90,98]]},
// cadeira extensora: sentado, canela sobe
legext:{prop:'seat',a:[[94,32],[94,46],[96,86],[72,90],[72,124],[106,90],[106,124],[94,52],[82,72],[80,94],[108,72],[110,94]],
 b:[[94,32],[94,46],[96,86],[72,90],[40,88],[106,90],[74,88],[94,52],[82,72],[80,94],[108,72],[110,94]]},
// afundo
lunge:{prop:'floor',a:[[100,28],[100,42],[100,82],[88,110],[84,140],[116,110],[122,140],[100,48],[88,72],[88,96],[112,72],[112,96]],
 b:[[96,46],[96,60],[96,96],[72,104],[70,140],[124,102],[140,132],[96,66],[84,88],[84,110],[108,88],[108,110]]},
// stiff: quadril vai para trás, tronco desce com costas retas
hinge:{prop:'floor',a:[[100,28],[100,42],[100,82],[98,112],[96,140],[108,112],[112,140],[100,48],[90,72],[90,96],[110,72],[110,96]],
 b:[[56,58],[72,62],[118,78],[120,110],[118,140],[130,110],[130,140],[74,64],[76,94],[78,120],[84,94],[86,120]]},
// mesa flexora: deitado de barriga, calcanhar sobe
legcurl:{prop:'bench',a:[[48,72],[62,76],[108,80],[140,84],[170,86],[140,92],[170,94],[64,78],[80,94],[92,104],[88,98],[100,108]],
 b:[[48,72],[62,76],[108,80],[140,84],[158,52],[140,92],[166,60],[64,78],[80,94],[92,104],[88,98],[100,108]]},
// flexora em pé: uma perna dobra para trás
legcurlstand:{prop:'floor',a:[[96,28],[96,42],[96,82],[94,112],[92,140],[106,112],[110,140],[96,48],[84,70],[80,92],[108,70],[112,92]],
 b:[[96,28],[96,42],[96,82],[94,112],[92,140],[116,104],[104,76],[96,48],[84,70],[80,92],[108,70],[112,92]]},
// elevação pélvica: costas no banco, quadril sobe
hipthrust:{prop:'hipbench',a:[[52,64],[64,72],[96,102],[78,104],[76,136],[96,106],[96,136],[66,78],[80,92],[90,100],[86,96],[96,104]],
 b:[[52,64],[64,72],[100,80],[78,88],[76,136],[98,90],[96,136],[66,78],[80,92],[90,100],[86,96],[96,104]]},
// cadeira abdutora: sentado, joelhos abrem
abductor:{prop:'seat',a:[[100,30],[100,44],[100,82],[88,104],[86,136],[112,104],[114,136],[100,50],[84,70],[80,90],[116,70],[120,90]],
 b:[[100,30],[100,44],[100,82],[62,100],[60,136],[138,100],[140,136],[100,50],[84,70],[80,90],[116,70],[120,90]]},
// coice na polia: uma perna vai para trás
kickback:{prop:'tower',anchor:[36,120],a:[[74,40],[88,48],[118,66],[120,100],[118,136],[130,100],[130,136],[90,54],[88,80],[86,102],[98,80],[96,102]],
 b:[[74,40],[88,48],[118,66],[120,100],[118,136],[146,76],[172,64],[90,54],[88,80],[86,102],[98,80],[96,102]]},
// panturrilha em pé: corpo sobe na ponta dos pés
calfstand:{prop:'floor',a:[[100,34],[100,48],[100,88],[98,116],[96,142],[108,116],[112,142],[100,54],[86,76],[84,98],[114,76],[116,98]],
 b:[[100,24],[100,38],[100,78],[98,106],[96,140],[108,106],[112,140],[100,44],[86,66],[84,88],[114,66],[116,88]]},
// panturrilha sentado: joelhos dobrados, calcanhar sobe
calfsit:{prop:'seat',a:[[96,32],[96,46],[98,84],[74,92],[72,128],[108,92],[108,128],[96,52],[84,74],[78,90],[110,74],[104,90]],
 b:[[96,28],[96,42],[98,80],[74,88],[72,126],[108,88],[108,126],[96,48],[84,70],[78,86],[110,70],[104,86]]},
// panturrilha no degrau: calcanhar desce abaixo e sobe
calfstep:{prop:'step',a:[[100,38],[100,52],[100,92],[98,118],[96,140],[108,118],[112,140],[100,58],[86,80],[84,102],[114,80],[116,102]],
 b:[[100,22],[100,36],[100,76],[98,104],[96,138],[108,104],[112,138],[100,42],[86,64],[84,86],[114,64],[116,86]]}
};
const KG_PROPS={
 floor:'<line x1="14" y1="144" x2="186" y2="144" class="kg-prop"/>',
 bench:'<line x1="14" y1="144" x2="186" y2="144" class="kg-prop"/><rect x="34" y="88" width="112" height="8" rx="3" class="kg-fill"/><line x1="48" y1="96" x2="48" y2="144" class="kg-prop"/><line x1="132" y1="96" x2="132" y2="144" class="kg-prop"/>',
 seat:'<line x1="14" y1="144" x2="186" y2="144" class="kg-prop"/><rect x="82" y="96" width="42" height="8" rx="3" class="kg-fill"/><line x1="104" y1="104" x2="104" y2="144" class="kg-prop"/><line x1="126" y1="52" x2="126" y2="96" class="kg-prop"/>',
 tower:'<line x1="14" y1="144" x2="186" y2="144" class="kg-prop"/><line x1="36" y1="8" x2="36" y2="144" class="kg-prop"/><circle cx="36" cy="14" r="6" class="kg-fill"/>',
 dipbench:'<line x1="14" y1="144" x2="186" y2="144" class="kg-prop"/><rect x="96" y="86" width="52" height="8" rx="3" class="kg-fill"/><line x1="140" y1="94" x2="140" y2="144" class="kg-prop"/>',
 hipbench:'<line x1="14" y1="144" x2="186" y2="144" class="kg-prop"/><rect x="28" y="78" width="44" height="8" rx="3" class="kg-fill"/><line x1="40" y1="86" x2="40" y2="144" class="kg-prop"/>',
 legpress:'<line x1="14" y1="144" x2="186" y2="144" class="kg-prop"/><line x1="44" y1="44" x2="78" y2="98" class="kg-prop"/><line x1="150" y1="40" x2="160" y2="96" class="kg-plate"/>',
 step:'<line x1="14" y1="144" x2="186" y2="144" class="kg-prop"/><rect x="72" y="138" width="56" height="6" rx="2" class="kg-fill"/>'};
// nome -> [padrão, equipamento(bar/dumb/mach/body), dicas]
const KG_ANIM={
'Supino reto com barra':['bench','bar',['Pés firmes no chão e escápulas juntas no banco.','Desça a barra até perto do peito, sem quicar.','Erro comum: cotovelos totalmente abertos (90°).']],
'Supino com halteres':['bench','dumb',['Halteres na linha do peito, punhos retos.','Desça até sentir alongar o peito, sem bater os halteres no topo.','Erro comum: descer rápido demais e perder o controle.']],
'Supino na máquina':['bench','mach',['Ajuste o banco: pegada na altura do meio do peito.','Empurre sem travar os cotovelos no final.','Erro comum: tirar as costas do encosto.']],
'Flexão de braço':['pushup','body',['Corpo reto da cabeça ao calcanhar, abdômen firme.','Desça até o peito quase tocar o chão.','Erro comum: quadril caído ou bumbum para cima.']],
'Crucifixo na máquina':['fly','mach',['Cotovelos levemente dobrados o tempo todo.','Abra até alongar o peito, sem forçar o ombro.','Erro comum: transformar em supino dobrando muito o cotovelo.']],
'Crucifixo com halteres':['fly','dumb',['Cotovelos levemente dobrados, como abraçar um barril.','Desça devagar até a linha do peito.','Erro comum: descer demais e forçar o ombro.']],
'Remada curvada':['row','bar',['Tronco inclinado, costas retas, joelhos levemente dobrados.','Puxe a barra até a barriga, cotovelos para trás.','Erro comum: arredondar as costas ou usar impulso.']],
'Puxada na frente':['pulldown','mach',['Pegada um pouco mais aberta que os ombros.','Puxe até a barra chegar perto do peito, peito aberto.','Erro comum: balançar o tronco para ajudar.']],
'Remada com halter':['row','dumb',['Apoie o joelho e a mão no banco, costas retas.','Puxe o halter até a lateral da barriga.','Erro comum: girar o tronco para levantar o peso.']],
'Remada sentada':['seatedrow','mach',['Peito aberto, ombros para trás no final.','Puxe até a barriga sem balançar o tronco.','Erro comum: encolher os ombros em vez de juntar as escápulas.']],
'Puxada com halter':['pulldown','dumb',['Deitado ou inclinado, segure o halter com as duas mãos.','Leve atrás da cabeça alongando e volte sobre o peito.','Erro comum: dobrar muito os cotovelos e virar tríceps.']],
'Desenvolvimento com halteres':['ohp','dumb',['Halteres na altura das orelhas para começar.','Empurre para cima sem bater os halteres.','Erro comum: arquear as costas para ajudar.']],
'Desenvolvimento na máquina':['ohp','mach',['Ajuste o banco: pegada na altura dos ombros.','Empurre até quase esticar os braços.','Erro comum: tirar as costas do encosto.']],
'Desenvolvimento com barra':['ohp','bar',['Barra na frente, na altura do queixo; abdômen firme.','Empurre para cima e levemente para trás no topo.','Erro comum: inclinar o tronco para trás.']],
'Elevação lateral':['latraise','dumb',['Cotovelos levemente dobrados, suba até a altura dos ombros.','Pense em empurrar os halteres para os lados, não para cima.','Erro comum: usar impulso do corpo e subir acima dos ombros.']],
'Elevação lateral na polia':['latraise','mach',['Cabo passando na frente do corpo, tronco firme.','Suba até a altura do ombro, descendo devagar.','Erro comum: inclinar o tronco para o lado contrário.']],
'Rosca alternada':['curlalt','dumb',['Cotovelos colados no corpo, um braço de cada vez.','Gire a palma para cima ao subir.','Erro comum: balançar o tronco a cada repetição.']],
'Rosca direta':['curl','bar',['Cotovelos colados no corpo, punhos retos.','Suba até contrair bem e desça devagar até quase esticar.','Erro comum: jogar os cotovelos para frente no topo.']],
'Rosca na polia':['curl','mach',['Cotovelos colados no corpo, tensão o tempo todo.','Não deixe o peso encostar na pilha entre repetições.','Erro comum: afastar os cotovelos do corpo.']],
'Rosca martelo':['curl','dumb',['Pegada neutra (palmas uma para a outra) o tempo todo.','Suba sem girar o punho, desça controlando.','Erro comum: balançar o corpo para subir o peso.']],
'Tríceps na polia':['pushdown','mach',['Cotovelos colados no corpo e parados.','Estique até travar de leve e volte até o antebraço ficar paralelo ao chão.','Erro comum: abrir os cotovelos e usar o peso do corpo.']],
'Tríceps testa':['skull','bar',['Cotovelos apontando para cima, parados.','Desça a barra até perto da testa, só o antebraço se mexe.','Erro comum: abrir os cotovelos para os lados.']],
'Tríceps francês com halter':['french','dumb',['Cotovelos perto da cabeça, apontando para cima.','Desça o halter atrás da cabeça alongando e estique.','Erro comum: abrir os cotovelos e arquear as costas.']],
'Mergulho no banco':['dip','body',['Mãos na borda do banco, dedos para frente.','Desça até o braço ficar paralelo ao chão.','Erro comum: descer demais e forçar o ombro.']],
'Agachamento livre':['squat','bar',['Pés na largura dos ombros, barra apoiada nas costas.','Desça empurrando o quadril para trás e os joelhos para fora.','Erro comum: calcanhar sair do chão ou joelho cair para dentro.']],
'Leg press':['legpress','mach',['Pés no meio da plataforma, largura dos ombros.','Desça até o joelho perto de 90°, sem tirar o quadril do banco.','Erro comum: travar os joelhos com força no topo.']],
'Agachamento goblet':['squat','dumb',['Halter colado no peito, cotovelos para baixo.','Desça entre os joelhos, tronco o mais reto possível.','Erro comum: deixar o halter afastar do corpo.']],
'Cadeira extensora':['legext','mach',['Ajuste: joelho alinhado com o eixo da máquina.','Estique até contrair a coxa e desça devagar.','Erro comum: chutar o peso usando impulso.']],
'Afundo com halteres':['lunge','dumb',['Passo largo, tronco reto, halteres ao lado do corpo.','Desça até o joelho de trás quase tocar o chão.','Erro comum: joelho da frente cair para dentro.']],
'Stiff':['hinge','bar',['Joelhos levemente dobrados e parados; quadril vai para trás.','Barra deslizando perto das pernas, costas retas.','Erro comum: arredondar as costas ou dobrar muito o joelho.']],
'Stiff com halteres':['hinge','dumb',['Quadril para trás, halteres perto das pernas.','Desça até sentir alongar atrás da coxa.','Erro comum: transformar em agachamento dobrando o joelho.']],
'Mesa flexora':['legcurl','mach',['Quadril colado no banco o tempo todo.','Suba o calcanhar em direção ao glúteo e desça devagar.','Erro comum: levantar o quadril para ajudar.']],
'Flexora em pé':['legcurlstand','mach',['Segure no apoio, tronco firme e reto.','Dobre só o joelho, sem balançar a coxa.','Erro comum: inclinar o tronco para frente.']],
'Elevação pélvica':['hipthrust','body',['Costas apoiadas no banco, queixo levemente para baixo.','Suba o quadril até o corpo ficar reto e aperte o glúteo.','Erro comum: arquear as costas no topo em vez de usar o glúteo.']],
'Elevação pélvica com barra':['hipthrust','bar',['Barra sobre o quadril (use proteção se doer).','Suba até o corpo ficar reto, pausa de 1 segundo apertando.','Erro comum: empurrar com a ponta dos pés em vez do calcanhar.']],
'Cadeira abdutora':['abductor','mach',['Costas no encosto, pés apoiados.','Abra as pernas contraindo a lateral do glúteo, volte devagar.','Erro comum: usar impulso e bater o peso.']],
'Coice na polia':['kickback','mach',['Tronco levemente inclinado, abdômen firme.','Empurre a perna para trás só com o glúteo, sem girar o quadril.','Erro comum: arquear as costas para chutar mais alto.']],
'Panturrilha em pé':['calfstand','mach',['Joelhos esticados, amplitude completa.','Suba o máximo na ponta dos pés, pausa e desça alongando.','Erro comum: fazer só metade do movimento quicando.']],
'Panturrilha sentado':['calfsit','mach',['Joelhos dobrados (trabalha mais o sóleo).','Suba o calcanhar o máximo e desça devagar alongando.','Erro comum: ritmo rápido sem pausa.']],
'Panturrilha com halteres':['calfstand','dumb',['Halteres ao lado do corpo, postura reta.','Suba na ponta dos pés o máximo que conseguir.','Erro comum: dobrar o joelho para ajudar.']],
'Panturrilha no degrau':['calfstep','body',['Ponta dos pés no degrau, calcanhar livre.','Desça o calcanhar abaixo do degrau alongando e suba tudo.','Erro comum: segurar e puxar com os braços.']]
};
const kgReduced=()=>{try{return matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){return false}};
function kgAnim(attr,a,b){return kgReduced()?'':'<animate attributeName="'+attr+'" values="'+a+';'+b+';'+a+'" keyTimes="0;0.5;1" dur="2.2s" repeatCount="indefinite"/>'}
function kgLine(p,q,cls){const A=KG_CUR.a,B=KG_CUR.b;
 return '<line x1="'+A[p][0]+'" y1="'+A[p][1]+'" x2="'+A[q][0]+'" y2="'+A[q][1]+'" class="'+cls+'">'
 +kgAnim('x1',A[p][0],B[p][0])+kgAnim('y1',A[p][1],B[p][1])
 +kgAnim('x2',A[q][0],B[q][0])+kgAnim('y2',A[q][1],B[q][1])+'</line>'}
let KG_CUR=null;
function kgSVG(name){
 const info=KG_ANIM[name];if(!info)return '';
 const pose=KG_POSES[info[0]];KG_CUR=pose;const eq=info[1],A=kgReduced()?pose.b:pose.a,B=pose.b;
 let s='<svg viewBox="0 0 200 152" class="kg-svg" role="img" aria-label="Animação de execução: '+H(name)+'">';
 s+=KG_PROPS[pose.prop]||'';
 if(eq=='mach'&&pose.anchor)s+='<line x1="'+pose.anchor[0]+'" y1="'+pose.anchor[1]+'" x2="'+A[9][0]+'" y2="'+A[9][1]+'" class="kg-cable">'
   +kgAnim('x2',A[9][0],B[9][0])+kgAnim('y2',A[9][1],B[9][1])+'</line>';
 // perna e braço de trás (mais claros), depois tronco e membros da frente
 s+=kgLine(2,5,'kg-limb kg-back')+kgLine(5,6,'kg-limb kg-back');
 s+=kgLine(1,2,'kg-torso')+kgLine(2,3,'kg-limb')+kgLine(3,4,'kg-limb');
 s+=kgLine(7,10,'kg-limb kg-back')+kgLine(10,11,'kg-limb kg-back');
 s+=kgLine(7,8,'kg-limb')+kgLine(8,9,'kg-limb');
 s+='<circle cx="'+A[0][0]+'" cy="'+A[0][1]+'" r="10" class="kg-head">'
   +kgAnim('cx',A[0][0],B[0][0])+kgAnim('cy',A[0][1],B[0][1])+'</circle>';
 // equipamento nas mãos (barra vista de lado = anilha; halter = bloco)
 [9,11].forEach(w=>{
   if(eq=='bar')s+='<circle cx="'+A[w][0]+'" cy="'+A[w][1]+'" r="11" class="kg-plate-c">'
     +kgAnim('cx',A[w][0],B[w][0])+kgAnim('cy',A[w][1],B[w][1])+'</circle>';
   else if(eq=='dumb')s+='<rect x="'+(A[w][0]-9)+'" y="'+(A[w][1]-5)+'" width="18" height="10" rx="3" class="kg-fill">'
     +kgAnim('x',A[w][0]-9,B[w][0]-9)+kgAnim('y',A[w][1]-5,B[w][1]-5)+'</rect>';
   else if(eq=='mach')s+='<circle cx="'+A[w][0]+'" cy="'+A[w][1]+'" r="5" class="kg-fill">'
     +kgAnim('cx',A[w][0],B[w][0])+kgAnim('cy',A[w][1],B[w][1])+'</circle>';
 });
 KG_CUR=null;
 return s+'</svg>';
}
let kgOpen={};
function kgToggle(key){kgOpen[key]=!kgOpen[key];render()}
function kgPanel(name,key){
 const info=KG_ANIM[name];if(!info)return '';
 const open=!!kgOpen[key];
 let h='<button type="button" class="kg-btn" aria-expanded="'+open+'" aria-label="'+(open?'Fechar':'Ver')+' execução de '+H(name)+'" onclick="kgToggle(\''+key+'\')">'+(open?'Fechar execução':'▶ Ver execução')+'</button>';
 if(open)h+='<div class="kg-box">'+kgSVG(name)
   +(kgReduced()?'<p class="mu">Animação pausada pela preferência de movimento reduzido do aparelho (mostrando a posição final).</p>':'')
   +'<ul class="kg-tips">'+info[2].map(t=>'<li>'+H(t)+'</li>').join('')+'</ul></div>';
 return h;
}
// Treino ao vivo: botão + animação logo abaixo do nome do exercício
const _kgExBlock=exBlock;
exBlock=function(e,i){
 let h=_kgExBlock(e,i);
 if(KG_ANIM[e.n])h=h.replace(/(<h3>.*?<\/h3>)/,'$1'+kgPanel(e.n,'live'+i));
 return h;
};
// Prévia do treino recebido: ver execução de cada exercício antes de aceitar
if(typeof V!=='undefined'&&V.pv){
 const _kgPv=V.pv;
 V.pv=function(){
  let h=_kgPv();
  if(typeof imp!=='undefined'&&imp&&imp.ex)
   h=h.replace('</div>\n<button class="pr" onclick="accept(0)">',
     '</div><div class="card"><h3>Ver execução</h3>'
     +imp.ex.filter(e=>KG_ANIM[e.n]).map((e,i)=>'<p style="margin:8px 0 2px"><b>'+H(e.n)+'</b></p>'+kgPanel(e.n,'pv'+i)).join('')
     +'</div>\n<button class="pr" onclick="accept(0)">');
  return h;
 };
}
