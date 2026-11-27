const COURSE_KEY = "baraka_mesero_progress_v1";

const course = [
  {
    title: "Fundamentos del servicio y la higiene",
    description: "Reconoce la organización del restaurante y las prácticas esenciales para atender con seguridad.",
    lessons: [
      {title:"El restaurante y el equipo de trabajo", topics:[
        ["El entorno del restaurante","El restaurante integra áreas de recepción, comedor, cocina, almacenamiento y servicios. Conocer su distribución permite orientar al cliente y coordinar el trabajo sin interrumpir las operaciones."],
        ["Tipos de servicio","El servicio puede ser a la mesa, buffet, autoservicio, cafetería o atención para llevar. Cada modalidad requiere una secuencia distinta, pero todas deben mantener cortesía, orden y oportunidad."],
        ["Roles y comunicación del equipo","El mesero coordina con el capitán, anfitrión, cocina y caja. Respeta la cadena de comunicación, confirma instrucciones y reporta novedades de forma clara."],
        ["Planeación de la jornada","Antes de iniciar se revisan reservas, distribución de mesas, menú, disponibilidad de productos y necesidades especiales. Una breve reunión de equipo ayuda a anticipar dificultades."]
      ]},
      {title:"Higiene personal y manejo higiénico",topics:[
        ["Presentación e higiene personal","Usa uniforme limpio, cabello recogido cuando corresponda, uñas cortas y manos aseadas. Evita accesorios que puedan contaminar alimentos y no manipules comida cuando presentes síntomas que representen riesgo."],
        ["Lavado correcto de manos","Lava las manos con agua y jabón antes de iniciar, después de ir al baño, tocar residuos, dinero, alimentos crudos o superficies sucias, y siempre que cambies de actividad."],
        ["Prevención de contaminación cruzada","Separa alimentos crudos y listos para consumo. Utiliza utensilios limpios, protege los alimentos y evita el contacto entre superficies contaminadas y vajilla limpia."],
        ["Limpieza y control de plagas","Mantén las áreas despejadas, cumple los procedimientos de limpieza y reporta señales de plagas. Los productos químicos deben almacenarse separados de alimentos y utensilios."]
      ]},
      {title:"Mobiliario, utensilios y menú",topics:[
        ["Mobiliario y materiales de trabajo","Identifica mesas, sillas, estaciones auxiliares, bandejas, carros de servicio y equipos de apoyo. Revisa su estado antes de utilizarlos."],
        ["Vajilla, cubertería y cristalería","Reconoce platos, tazas, copas, vasos y cubiertos. Verifica que estén limpios, secos y sin fisuras; manipúlalos por zonas que no entren en contacto con la boca."],
        ["Interpretación del menú y la carta","Conoce ingredientes, preparaciones, tamaños, acompañamientos y disponibilidad. Consulta a cocina cuando tengas dudas y comunica con precisión la información al comensal."],
        ["Insumos básicos","Mantén organizados servilletas, condimentos, menaje y elementos de apoyo. Repón lo necesario siguiendo las indicaciones del establecimiento."]
      ]}
    ],
    quiz:[
      ["¿Cuál es una función importante del mesero antes de abrir el servicio?",["Ignorar las reservas","Revisar el área, los materiales y la información del menú","Preparar alimentos en cocina"],1],
      ["¿Cuándo se deben lavar las manos?",["Solo al comenzar el turno","Después de manipular residuos, dinero o ir al baño","Únicamente cuando se vean sucias"],1],
      ["¿Qué ayuda a prevenir la contaminación cruzada?",["Usar los mismos utensilios para todo","Separar alimentos y utilizar utensilios limpios","Dejar alimentos destapados"],1],
      ["Si no conoces un ingrediente del plato, debes:",["Inventar una respuesta","Consultar la información con cocina","Cambiar el pedido sin avisar"],1],
      ["¿Cómo se debe manipular la cristalería?",["Por el borde superior","Por la zona que entra en contacto con la boca","Por la base o el tallo, según el tipo"],2]
    ]
  },
  {
    title:"Preparación y desarrollo del servicio",
    description:"Prepara el comedor, monta las mesas y aplica el protocolo desde la bienvenida hasta el cierre de la cuenta.",
    lessons:[
      {title:"Preparación del comedor y montaje",topics:[
        ["Actividades previas al servicio","Verifica limpieza, iluminación, temperatura, distribución de mesas y disponibilidad de estaciones. Consulta la asignación de zonas y las reservas."],
        ["Mantelería y servilletas","Coloca manteles y textiles limpios, sin manchas ni roturas. Dobla y dispone las servilletas de manera higiénica y acorde con el estilo del establecimiento."],
        ["Montaje de mesas","Dispón platos, cubiertos, cristalería y elementos auxiliares según el menú y el tipo de servicio. Mantén distancias uniformes y una presentación ordenada."],
        ["Verificación final","Antes de recibir clientes revisa estabilidad de mesas y sillas, limpieza de superficies, cartas, condimentos y rutas de circulación."]
      ]},
      {title:"Protocolo de atención al comensal",topics:[
        ["Bienvenida y ubicación","Saluda con amabilidad, mantén contacto visual respetuoso y acompaña al cliente a la mesa disponible. Atiende necesidades de accesibilidad cuando se presenten."],
        ["Toma de pedidos y comanda","Escucha sin interrumpir, confirma cantidades, términos, acompañamientos y modificaciones. Registra el pedido con claridad y transmite las observaciones a cocina."],
        ["Servicio de bebidas y alimentos","Sirve con cuidado, verifica que el pedido corresponda a la mesa y evita invadir el espacio personal. Pregunta oportunamente si todo está bien."],
        ["Cuenta y despedida","Confirma la cuenta antes de entregarla, aplica el procedimiento de pago y agradece la visita. No presiones al cliente ni discutas frente a la mesa."]
      ]},
      {title:"Técnicas de servicio y cierre",topics:[
        ["Transporte seguro de platos","Utiliza bandejas estables, distribuye el peso y evita sobrecargarlas. Mantén los platos lejos de bordes y zonas de paso."],
        ["Servicio de fuentes y sopas","Aplica la técnica indicada por el establecimiento, controla la temperatura y evita derrames. Advierte cuando un recipiente o alimento esté caliente."],
        ["Desmontaje de mesas","Retira los elementos de forma discreta y segura, separa residuos y lleva la vajilla al área correspondiente sin acumular piezas inestables."],
        ["Actividades después del cierre","Limpia y organiza el área, repón materiales, reporta daños o faltantes y entrega información relevante al responsable del turno."]
      ]}
    ],
    quiz:[
      ["¿Qué se debe verificar antes de recibir a los clientes?",["Solo el volumen de la música","Limpieza, montaje y disponibilidad de materiales","Únicamente la caja"],1],
      ["Al tomar una comanda es importante:",["Confirmar el pedido y sus modificaciones","Memorizarlo sin registrarlo","Evitar preguntar si hay dudas"],0],
      ["¿Cómo se debe actuar al entregar un plato?",["Dejarlo en cualquier lugar","Verificar que corresponda al pedido y a la mesa","Interrumpir una conversación"],1],
      ["¿Qué práctica es adecuada al transportar platos?",["Sobrecargar la bandeja","Distribuir el peso y mantener estabilidad","Caminar rápido entre las mesas"],1],
      ["Al terminar el servicio corresponde:",["Retirarse sin informar","Organizar, limpiar y reportar novedades","Dejar los utensilios en las mesas"],1]
    ]
  },
  {
    title:"Servicios especializados y atención de emergencias",
    description:"Amplía tus habilidades para servir bebidas, atender eventos y responder con prudencia ante situaciones de riesgo.",
    lessons:[
      {title:"Bebidas, vinos y maridaje",topics:[
        ["Servicio de bebidas","Confirma la bebida solicitada, utiliza el vaso o copa apropiados y sirve con limpieza. Revisa temperatura, presentación y condiciones del producto."],
        ["Vinos y maridaje","Conoce nociones generales de vinos, variedades y temperaturas de servicio. El maridaje busca armonizar sabores y características del alimento y la bebida."],
        ["Servicio de vino espumoso","Manipula la botella con cuidado, mantén el control del corcho y evita dirigirlo hacia personas. Abre siguiendo el protocolo del establecimiento."],
        ["Recomendaciones responsables","Describe opciones sin presionar al cliente. Si no conoces una referencia, consulta al responsable y nunca afirmes características que no hayas verificado."]
      ]},
      {title:"Preparaciones a la vista del comensal",topics:[
        ["Racionado y trinchado","Realiza cortes uniformes con herramientas adecuadas y sobre superficies estables. Mantén las manos fuera de la trayectoria del cuchillo."],
        ["Desespinado y pelado","Identifica cuidadosamente espinas, huesos o cáscaras y utiliza utensilios apropiados. Informa al comensal sobre posibles elementos que requieran precaución."],
        ["Preparaciones frente al cliente","Organiza previamente ingredientes, utensilios y espacio. Explica brevemente el procedimiento y conserva limpieza, seguridad y orden durante la demostración."],
        ["Flambeado y prevención","Las preparaciones con llama requieren personal entrenado, autorización, equipos adecuados y control del entorno. No improvises ni realices maniobras fuera de tu capacitación."]
      ]},
      {title:"Banquetes, habitaciones y buffet",topics:[
        ["Servicio de banquetes","Coordina horarios, montaje, distribución de invitados y secuencia de platos. Sigue el plan del evento y mantén comunicación con el equipo."],
        ["Servicio a la habitación","Confirma habitación y pedido según el protocolo, transporta los alimentos protegidos y verifica la entrega con discreción."],
        ["Servicio de buffet","Mantén estaciones limpias, utensilios disponibles y alimentos protegidos. Repón según indicaciones y evita mezclar preparaciones o utensilios."],
        ["Organización del equipo","Asigna tareas, informa retrasos y atiende solicitudes especiales con oportunidad. La coordinación evita duplicidades y demoras."]
      ]},
      {title:"Seguridad y respuesta ante emergencias",topics:[
        ["Prevención de accidentes","Mantén libres los pasillos, señaliza derrames y reporta cables, vidrios rotos o superficies inestables. No bloquees salidas ni equipos de emergencia."],
        ["Quemaduras, heridas y hemorragias","Activa el protocolo del establecimiento y solicita ayuda. No apliques remedios caseros ni manipules lesiones más allá de tu formación."],
        ["Obstrucción de la vía aérea","Reconoce señales de atragantamiento y pide ayuda de inmediato. Sigue la capacitación vigente en primeros auxilios y las indicaciones de los servicios de emergencia."],
        ["Protección civil","Identifica rutas de evacuación, puntos de encuentro, alarmas y responsables. Conserva la calma y guía a los clientes sin poner en riesgo tu integridad."]
      ]}
    ],
    quiz:[
      ["¿Qué debes hacer si no conoces un vino solicitado?",["Inventar sus características","Consultar al responsable o la carta","Servir otro sin informar"],1],
      ["Para realizar una preparación a la vista del cliente se requiere:",["Improvisar con utensilios","Preparación, herramientas adecuadas y control de seguridad","Trabajar sin espacio libre"],1],
      ["En un buffet, los alimentos deben:",["Permanecer protegidos y con utensilios adecuados","Mezclarse para ahorrar espacio","Quedar sin supervisión"],0],
      ["Ante una quemadura de un cliente debes:",["Aplicar remedios caseros","Activar el protocolo y solicitar ayuda","Ignorar la situación"],1],
      ["¿Qué debe conocer el personal del restaurante?",["Solo la salida principal","Rutas de evacuación y procedimientos de emergencia","Únicamente la ubicación de las mesas"],1]
    ]
  },
  {
    title:"Gastronomía y experiencia del comensal",
    description:"Fortalece tus conocimientos sobre alimentos, nutrición, restricciones alimentarias y tendencias gastronómicas.",
    lessons:[
      {title:"Conocimientos gastronómicos",topics:[
        ["Entradas, ensaladas y aderezos","Reconoce preparaciones de entrada, ingredientes habituales y aderezos. Describe los componentes de forma sencilla y confirma disponibilidad."],
        ["Quesos y guarniciones","Identifica que los quesos presentan diferentes texturas, aromas y sabores. Las guarniciones complementan el plato y deben corresponder a la descripción del menú."],
        ["Sopas, cremas, pastas y arroces","Distingue características generales de estas preparaciones, sus ingredientes principales y formas habituales de presentación."],
        ["Pescados, mariscos y carnes","Conoce denominaciones comunes y pregunta a cocina ante dudas sobre ingredientes, cocción, conservación o posibles alérgenos."]
      ]},
      {title:"Nutrición, alergias e intolerancias",topics:[
        ["Conceptos básicos de nutrición","Los alimentos aportan nutrientes y energía. Un menú puede incluir diferentes grupos alimentarios y preparaciones con perfiles nutricionales distintos."],
        ["Alergias e intolerancias","Escucha con atención las restricciones declaradas por el cliente y comunícalas de inmediato a cocina. Nunca garantices ausencia de alérgenos sin confirmación del establecimiento."],
        ["Comunicación segura","Repite la solicitud para confirmar que fue entendida y registra la información en la comanda. Evita sustituir ingredientes por iniciativa propia."],
        ["Tipos de cocina y tendencias","Conoce estilos de cocina y tendencias como opciones vegetarianas, preparaciones locales y propuestas de temporada. Presenta la información sin emitir juicios."]
      ]},
      {title:"Calidad, sostenibilidad y mejora del servicio",topics:[
        ["Experiencia del cliente","La calidad integra producto, atención, ambiente, tiempo de espera y solución de solicitudes. Escucha comentarios y responde con respeto."],
        ["Manejo responsable de residuos","Separa residuos según las indicaciones del establecimiento, evita desperdicios y utiliza correctamente los recipientes dispuestos."],
        ["Uso eficiente de recursos","Cuida agua, energía, materiales y alimentos. Reporta fugas, daños y desperdicios para facilitar acciones correctivas."],
        ["Mejora continua","Recibe retroalimentación, identifica oportunidades y participa en capacitaciones. La consistencia del servicio se construye con hábitos y trabajo en equipo."]
      ]}
    ],
    quiz:[
      ["Si un cliente informa una alergia alimentaria debes:",["Asegurar que no hay riesgo sin consultar","Comunicarlo a cocina y confirmar el procedimiento","Recomendar que retire el ingrediente"],1],
      ["¿Qué información debe conocer un mesero sobre el menú?",["Ingredientes y características principales","Solo el precio","Únicamente el nombre del plato"],0],
      ["Una guarnición es:",["Un elemento que acompaña el plato principal","El recibo de pago","Un utensilio de cocina"],0],
      ["¿Cuál es una práctica sostenible?",["Desperdiciar agua","Separar residuos y evitar desperdicios","Desechar todo junto"],1],
      ["¿Cómo se mejora la calidad del servicio?",["Ignorando comentarios","Escuchando al cliente y aplicando mejoras","Evitando la comunicación del equipo"],1]
    ]
  }
];

let state = loadState();
let activeLevel = 0;

function loadState(){
  try{
    const saved = JSON.parse(localStorage.getItem(COURSE_KEY));
    return saved && Array.isArray(saved.completedLessons) ? saved : {completedLessons:[], passedLevels:[]};
  }catch(e){return {completedLessons:[],passedLevels:[]};}
}
function saveState(){localStorage.setItem(COURSE_KEY,JSON.stringify(state));}
function lessonKey(level,lesson){return `${level}-${lesson}`;}
function levelUnlocked(index){return index===0 || state.passedLevels.includes(index-1);}
function levelComplete(index){return state.passedLevels.includes(index);}
function render(){
  renderNavigation(); renderLevel(); updateProgress();
}
function renderNavigation(){
  const nav=document.getElementById("levelNavigation");
  nav.innerHTML=course.map((level,i)=>{
    const locked=!levelUnlocked(i), passed=levelComplete(i);
    return `<button class="level-nav-btn ${activeLevel===i?"active":""}" data-level="${i}" ${locked?"disabled":""}>
      <span class="level-number">${passed?"✓":i+1}</span><span><span class="level-nav-title">Nivel ${i+1}</span><span class="level-nav-status">${passed?"Aprobado":locked?"Bloqueado":"Disponible"}</span></span></button>`;
  }).join("");
  nav.querySelectorAll("button").forEach(btn=>btn.addEventListener("click",()=>{activeLevel=Number(btn.dataset.level);render();}));
}
function renderLevel(){
  const target=document.getElementById("levelContent"), level=course[activeLevel];
  if(!levelUnlocked(activeLevel)){target.innerHTML='<div class="locked-panel"><strong>Nivel bloqueado</strong>Aprueba el nivel anterior para continuar.</div>';return;}
  const lessons=level.lessons.map((lesson,li)=>{
    const done=state.completedLessons.includes(lessonKey(activeLevel,li));
    return `<article class="lesson-card"><button class="lesson-toggle" aria-expanded="${li===0}" data-lesson="${li}"><span>Lección ${li+1}. ${lesson.title}</span><span>${li===0?"−":"+"}</span></button>
      <div class="lesson-body" ${li===0?"":"hidden"}>${lesson.topics.map(t=>`<div class="topic"><h4>${t[0]}</h4><p>${t[1]}</p></div>`).join("")}
      <label class="lesson-done"><input type="checkbox" data-done="${li}" ${done?"checked":""}> Marcar esta lección como completada</label></div></article>`;
  }).join("");
  target.innerHTML=`<div class="level-header"><span class="section-kicker">NIVEL ${activeLevel+1} · ${level.lessons.length} LECCIONES</span><h2>${level.title}</h2><p>${level.description}</p></div>
    ${lessons}
    <section class="evaluation"><h3>Evaluación del nivel ${activeLevel+1}</h3><p>Responde las 5 preguntas. Necesitas mínimo 4 respuestas correctas (80 %) para aprobar.</p>
    <form id="quizForm">${level.quiz.map((q,qi)=>`<div class="question"><h4>${qi+1}. ${q[0]}</h4>${q[1].map((opt,oi)=>`<label class="option"><input type="radio" name="q${qi}" value="${oi}" required> ${opt}</label>`).join("")}</div>`).join("")}
    <button class="submit-btn" type="submit">${levelComplete(activeLevel)?"Volver a evaluar":"Enviar evaluación"}</button></form><div id="quizResult" aria-live="polite"></div></section>`;
  target.querySelectorAll(".lesson-toggle").forEach(btn=>btn.addEventListener("click",()=>{
    const body=btn.nextElementSibling,open=!body.hidden;body.hidden=open;btn.setAttribute("aria-expanded",String(!open));btn.lastElementChild.textContent=open?"+":"−";
  }));
  target.querySelectorAll("[data-done]").forEach(box=>box.addEventListener("change",()=>{
    const key=lessonKey(activeLevel,Number(box.dataset.done));
    if(box.checked&&!state.completedLessons.includes(key))state.completedLessons.push(key);
    if(!box.checked)state.completedLessons=state.completedLessons.filter(x=>x!==key);
    saveState();updateProgress();renderNavigation();
  }));
  document.getElementById("quizForm").addEventListener("submit",submitQuiz);
}
function submitQuiz(event){
  event.preventDefault();
  const level=course[activeLevel], form=new FormData(event.currentTarget);
  let score=0;
  level.quiz.forEach((q,i)=>{if(Number(form.get(`q${i}`))===q[2])score++;});
  const percent=Math.round(score/level.quiz.length*100),passed=percent>=80;
  const result=document.getElementById("quizResult");
  if(passed){
    if(!state.passedLevels.includes(activeLevel))state.passedLevels.push(activeLevel);
    if(activeLevel<course.length-1){activeLevel++;}
    saveState();
    result.className="result pass";
    result.textContent=`¡Excelente! Obtuviste ${score} de 5 (${percent} %). Nivel aprobado. ${activeLevel<course.length?"El siguiente nivel ya está desbloqueado.":"¡Has completado toda la capacitación!"}`;
  }else{
    result.className="result fail";
    result.textContent=`Obtuviste ${score} de 5 (${percent} %). Necesitas mínimo 80 %. Revisa las lecciones e inténtalo nuevamente.`;
  }
  updateProgress();renderNavigation();
  if(passed){setTimeout(()=>renderLevel(),900);}
}
function updateProgress(){
  const totalLessons=course.reduce((sum,l)=>sum+l.lessons.length,0);
  const done=state.completedLessons.length;
  const passed=state.passedLevels.length;
  const percent=Math.round((done+passed)/(totalLessons+course.length)*100);
  document.getElementById("progressPercent").textContent=`${percent}%`;
  document.getElementById("progressFill").style.width=`${percent}%`;
  document.getElementById("progressMessage").textContent=passed===course.length?"¡Felicitaciones! Has aprobado los cuatro niveles.":`Lecciones completadas: ${done} de ${totalLessons} · Niveles aprobados: ${passed} de ${course.length}.`;
}
render();
