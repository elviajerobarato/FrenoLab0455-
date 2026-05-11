
const CASES = {
  case_abs: {
    id: 'case_abs',
    difficulty: 'basico',
    badge: 'Nivel básico · ABS y captadores',
    title: 'Caso 1 · Testigo ABS encendido tras un cambio de rueda',
    summary: 'Después de cambiar un neumático, el testigo del ABS queda encendido. El vehículo frena, pero el sistema antibloqueo no actúa correctamente.',
    questions: [
      {
        id: 'q1',
        type: 'single',
        ca: ['2c'],
        prompt: '¿Qué componente es el más directamente relacionado con la detección de velocidad de giro en cada rueda?',
        options: [
          'El servofreno',
          'El captador o sensor de rueda',
          'La bomba principal',
          'El latiguillo flexible'
        ],
        correct: [1],
        explanation: 'El ABS necesita conocer la velocidad de giro de cada rueda. Esa información llega desde los captadores o sensores de rueda.'
      },
      {
        id: 'q2',
        type: 'truefalse',
        ca: ['2g'],
        prompt: 'Verdadero o falso: si el sistema ABS presenta un fallo, el vehículo puede seguir frenando, aunque pierda funciones de antibloqueo.',
        correctBoolean: true,
        explanation: 'En muchos casos el circuito de frenado convencional sigue funcionando, pero el ABS deja de intervenir y se enciende el testigo de avería.'
      },
      {
        id: 'q3',
        type: 'multi',
        ca: ['2a','2g'],
        prompt: 'Selecciona dos comprobaciones iniciales adecuadas para este caso.',
        options: [
          'Revisar el estado y la conexión del captador de rueda',
          'Sustituir directamente todas las pastillas de freno',
          'Comprobar el aro reluctor o elemento de lectura del sensor',
          'Vaciar el circuito hidráulico sin comprobar nada más'
        ],
        correct: [0, 2],
        explanation: 'Una diagnosis inicial adecuada debe centrarse en los elementos que informan al ABS: captador, cableado y aro reluctor.'
      },
      {
        id: 'q4',
        type: 'short',
        ca: ['2d'],
        prompt: 'Explica brevemente qué función cumple el ABS en una frenada fuerte.',
        keywords: ['evitar', 'bloqueo', 'ruedas', 'control', 'dirección'],
        minKeywords: 2,
        explanation: 'El ABS evita el bloqueo de las ruedas para mantener estabilidad y capacidad de dirección durante la frenada.'
      }
    ]
  },
  case_fading: {
    id: 'case_fading',
    difficulty: 'medio',
    badge: 'Nivel medio · Fading térmico',
    title: 'Caso 2 · El coche frena peor después de bajar un puerto',
    summary: 'Tras una bajada prolongada, el cliente indica que necesita más distancia para detener el vehículo. No hay testigos encendidos ni avería evidente a simple vista.',
    questions: [
      {
        id: 'q1',
        type: 'single',
        ca: ['2a','2d'],
        prompt: '¿Cuál es la causa más probable del problema descrito?',
        options: [
          'Fallo total del servofreno por rotura interna',
          'Pérdida temporal de eficacia por sobrecalentamiento del sistema de frenos (fading)',
          'Avería del motor de arranque',
          'Fallo del cuadro de instrumentos'
        ],
        correct: [1],
        explanation: 'En una bajada prolongada, el uso continuo del freno puede provocar sobrecalentamiento de discos, pastillas y fluido, reduciendo temporalmente la eficacia de frenado.'
      },
      {
        id: 'q2',
        type: 'multi',
        ca: ['2c','2d'],
        prompt: 'Selecciona los elementos del sistema que deberían revisarse en primer lugar en el taller.',
        options: [
          'Pastillas y discos de freno',
          'Líquido de frenos',
          'Alternador',
          'Captadores del ABS y cableado principal del maletero'
        ],
        correct: [0, 1],
        explanation: 'En este caso es prioritario revisar los elementos directamente relacionados con la fricción y el circuito hidráulico.'
      },
      {
        id: 'q3',
        type: 'truefalse',
        ca: ['2g'],
        prompt: 'Verdadero o falso: que no se encienda un testigo de avería descarta por completo un problema de frenado.',
        correctBoolean: false,
        explanation: 'Puede existir pérdida de eficacia por fatiga térmica o desgaste sin que aparezca una avería electrónica registrada.'
      },
      {
        id: 'q4',
        type: 'short',
        ca: ['2a'],
        prompt: 'Indica una medida preventiva de conducción para reducir el riesgo de este problema en un descenso prolongado.',
        keywords: ['retención', 'motor', 'marcha corta', 'no frenar continuamente', 'descanso'],
        minKeywords: 1,
        explanation: 'Una respuesta adecuada debería mencionar la retención del motor, el uso de marchas cortas o evitar pisar continuamente el freno.'
      }
    ]
  },
  case_hidraulico: {
    id: 'case_hidraulico',
    difficulty: 'avanzado',
    badge: 'Nivel avanzado · Hidráulica + estabilidad',
    title: 'Caso 3 · Pedal esponjoso, desvío y actuación irregular del ABS',
    summary: 'El vehículo presenta pedal de freno esponjoso, se desvía ligeramente en frenadas intensas y el ABS actúa de forma intermitente en una de las ruedas delanteras.',
    questions: [
      {
        id: 'q1',
        type: 'multi',
        ca: ['2a','2c','2g'],
        prompt: '¿Qué sistemas o elementos podrían estar implicados? Selecciona tres.',
        options: [
          'Circuito hidráulico (posible aire o fuga)',
          'Captador o aro reluctor de una rueda',
          'Pinza o elemento de frenado con funcionamiento desigual',
          'Sistema de alumbrado trasero'
        ],
        correct: [0, 1, 2],
        explanation: 'El caso combina síntomas hidráulicos, de reparto de frenado y de gestión electrónica. Por eso hay que pensar en una diagnosis combinada.'
      },
      {
        id: 'q2',
        type: 'single',
        ca: ['2d'],
        prompt: 'Un pedal “esponjoso” suele relacionarse primero con…',
        options: [
          'Aire en el circuito o falta de rigidez hidráulica',
          'Exceso de gasolina en el depósito',
          'Desgaste del neumático trasero derecho',
          'Fallo del limpiaparabrisas'
        ],
        correct: [0],
        explanation: 'La sensación esponjosa suele asociarse a compresibilidad dentro del circuito, frecuentemente por aire o degradación hidráulica.'
      },
      {
        id: 'q3',
        type: 'truefalse',
        ca: ['2g'],
        prompt: 'Verdadero o falso: un problema de lectura en un captador de rueda puede provocar una intervención anómala del ABS.',
        correctBoolean: true,
        explanation: 'Si la unidad interpreta una velocidad de rueda incorrecta, puede activar el ABS sin que realmente exista riesgo de bloqueo.'
      },
      {
        id: 'q4',
        type: 'short',
        ca: ['2a','2g'],
        prompt: 'Describe dos comprobaciones lógicas de diagnosis para este caso complejo.',
        keywords: ['purgado', 'fugas', 'sensor', 'captador', 'aro reluctor', 'pinza', 'presión', 'equilibrado'],
        minKeywords: 2,
        explanation: 'Una buena respuesta puede mencionar purgado y estanqueidad del circuito, revisión del captador/aro reluctor o comprobación de pinzas y reparto de frenado.'
      }
    ]
  }
};

const ui = {
  setupForm: document.getElementById('setupForm'),
  studentName: document.getElementById('studentName'),
  difficulty: document.getElementById('difficulty'),
  caseSelector: document.getElementById('caseSelector'),
  demoBtn: document.getElementById('demoBtn'),
  appPanel: document.getElementById('appPanel'),
  preStartPanel: document.getElementById('preStartPanel'),
  statusPanel: document.getElementById('statusPanel'),
  progressBar: document.getElementById('progressBar'),
  statusText: document.getElementById('statusText'),
  caseMeta: document.getElementById('caseMeta'),
  caseBadge: document.getElementById('caseBadge'),
  caseTitle: document.getElementById('caseTitle'),
  caseSummary: document.getElementById('caseSummary'),
  quizForm: document.getElementById('quizForm'),
  submitBtn: document.getElementById('submitBtn'),
  nextBtn: document.getElementById('nextBtn'),
  resetBtn: document.getElementById('resetBtn'),
  questionCounter: document.getElementById('questionCounter'),
  resultsCard: document.getElementById('resultsCard'),
  scoreBox: document.getElementById('scoreBox'),
  feedbackList: document.getElementById('feedbackList'),
  apiKeyInput: document.getElementById('apiKeyInput'),
  modelInput: document.getElementById('modelInput'),
  toggleKeyBtn: document.getElementById('toggleKeyBtn'),
  clearKeyBtn: document.getElementById('clearKeyBtn'),
  askAiBtn: document.getElementById('askAiBtn'),
  aiStatus: document.getElementById('aiStatus'),
  aiOutput: document.getElementById('aiOutput'),
  studentReflection: document.getElementById('studentReflection')
};

const state = {
  studentName: '',
  currentCaseId: null,
  answered: false,
  lastResults: null
};

function getCaseBySelection(selection, difficulty) {
  if (selection !== 'auto' && CASES[selection]) return CASES[selection];
  const map = {
    basico: CASES.case_abs,
    medio: CASES.case_fading,
    avanzado: CASES.case_hidraulico
  };
  return map[difficulty] || CASES.case_fading;
}

function startActivity({ studentName = '', difficulty = 'medio', selectedCase = 'auto' } = {}) {
  const chosen = getCaseBySelection(selectedCase, difficulty);
  state.studentName = studentName.trim();
  state.currentCaseId = chosen.id;
  state.answered = false;
  state.lastResults = null;

  ui.preStartPanel.classList.add('d-none');
  ui.statusPanel.classList.remove('d-none');
  ui.appPanel.classList.remove('d-none');
  ui.resultsCard.classList.add('d-none');
  ui.nextBtn.classList.add('d-none');
  ui.aiOutput.classList.add('d-none');
  ui.aiOutput.textContent = '';
  ui.aiStatus.textContent = '';
  ui.studentReflection.value = '';

  ui.caseBadge.textContent = chosen.badge;
  ui.caseTitle.textContent = chosen.title;
  ui.caseSummary.textContent = chosen.summary;
  ui.statusText.textContent = state.studentName
    ? `${state.studentName}, analiza el caso y justifica tus decisiones.`
    : 'Analiza el caso y justifica tus decisiones.';
  ui.caseMeta.innerHTML = `
    <span class="answer-chip"><i class="bi bi-gear-wide-connected"></i> ${chosen.difficulty}</span>
    <span class="answer-chip"><i class="bi bi-bullseye"></i> ${chosen.questions.length} preguntas</span>
    <span class="answer-chip"><i class="bi bi-diagram-3"></i> RA2 · CA ${[...new Set(chosen.questions.flatMap(q => q.ca))].join(', ')}</span>
  `;
  setProgress(15, 'Caso cargado');
  renderQuestions(chosen);
  window.scrollTo({ top: ui.statusPanel.offsetTop - 80, behavior: 'smooth' });
}

function renderQuestions(caseData) {
  ui.quizForm.innerHTML = '';
  ui.questionCounter.textContent = `${caseData.questions.length} actividades`;

  caseData.questions.forEach((question, index) => {
    const block = document.createElement('section');
    block.className = 'question-block';
    block.dataset.questionId = question.id;

    const meta = document.createElement('div');
    meta.className = 'question-meta';
    meta.innerHTML = `
      <span class="question-label">Pregunta ${index + 1}</span>
      <span class="badge rounded-pill ca-badge">CA ${question.ca.join(' · ')}</span>
    `;

    const prompt = document.createElement('p');
    prompt.className = 'mb-3 fw-semibold';
    prompt.textContent = question.prompt;

    block.appendChild(meta);
    block.appendChild(prompt);

    if (question.type === 'single') {
      question.options.forEach((option, optIndex) => {
        block.appendChild(buildRadio(question.id, option, optIndex));
      });
    }

    if (question.type === 'multi') {
      question.options.forEach((option, optIndex) => {
        block.appendChild(buildCheckbox(question.id, option, optIndex));
      });
    }

    if (question.type === 'truefalse') {
      block.appendChild(buildRadio(question.id, 'Verdadero', 1, 'tf'));
      block.appendChild(buildRadio(question.id, 'Falso', 0, 'tf'));
    }

    if (question.type === 'short') {
      const textarea = document.createElement('textarea');
      textarea.className = 'form-control';
      textarea.rows = 4;
      textarea.id = question.id;
      textarea.placeholder = 'Escribe aquí tu respuesta...';
      block.appendChild(textarea);
    }

    const slot = document.createElement('div');
    slot.className = 'small mt-3';
    slot.id = `feedback-${question.id}`;
    block.appendChild(slot);

    ui.quizForm.appendChild(block);
  });
}

function buildRadio(name, labelText, value, extra = '') {
  const wrapper = document.createElement('div');
  wrapper.className = 'form-check mb-2';
  const id = `${name}-${extra}-${value}`;
  wrapper.innerHTML = `
    <input class="form-check-input" type="radio" name="${name}" id="${id}" value="${value}">
    <label class="form-check-label" for="${id}">${labelText}</label>
  `;
  return wrapper;
}

function buildCheckbox(name, labelText, value) {
  const wrapper = document.createElement('div');
  wrapper.className = 'form-check mb-2';
  const id = `${name}-check-${value}`;
  wrapper.innerHTML = `
    <input class="form-check-input" type="checkbox" name="${name}" id="${id}" value="${value}">
    <label class="form-check-label" for="${id}">${labelText}</label>
  `;
  return wrapper;
}

function getCurrentCase() {
  return CASES[state.currentCaseId];
}

function evaluateCurrentCase() {
  const caseData = getCurrentCase();
  if (!caseData) return;

  const results = caseData.questions.map(question => evaluateQuestion(question));
  state.lastResults = results;
  state.answered = true;

  const total = results.length;
  const achieved = results.reduce((sum, item) => sum + item.score, 0);
  const maxScore = total;
  const percent = Math.round((achieved / maxScore) * 100);

  ui.resultsCard.classList.remove('d-none');
  ui.scoreBox.innerHTML = `
    <div class="d-flex justify-content-between align-items-center gap-3 flex-wrap">
      <div>
        <div class="text-uppercase small text-secondary fw-semibold">Puntuación</div>
        <div class="display-6 fw-bold mb-0">${percent}%</div>
      </div>
      <div class="small text-secondary">
        ${achieved.toFixed(1)} / ${maxScore} puntos · ${results.filter(r => r.status === 'correct').length} correctas
      </div>
    </div>
  `;

  ui.feedbackList.innerHTML = '';
  results.forEach((result, index) => {
    const item = document.createElement('div');
    item.className = `feedback-item ${result.status}`;
    item.innerHTML = `
      <div class="fw-semibold mb-1">Pregunta ${index + 1} · ${statusLabel(result.status)}</div>
      <div class="small text-secondary mb-2">${result.studentAnswerLabel || 'Sin respuesta'}</div>
      <div>${result.explanation}</div>
    `;
    ui.feedbackList.appendChild(item);
  });

  setProgress(100, 'Actividad corregida');
  ui.nextBtn.classList.remove('d-none');
  window.scrollTo({ top: ui.resultsCard.offsetTop - 80, behavior: 'smooth' });
}

function evaluateQuestion(question) {
  if (question.type === 'single') {
    const selected = document.querySelector(`input[name="${question.id}"]:checked`);
    if (!selected) {
      return { score: 0, status: 'incorrect', explanation: `No has respondido. ${question.explanation}`, studentAnswerLabel: 'Sin respuesta' };
    }
    const selectedValue = Number(selected.value);
    const isCorrect = question.correct.includes(selectedValue);
    return {
      score: isCorrect ? 1 : 0,
      status: isCorrect ? 'correct' : 'incorrect',
      explanation: question.explanation,
      studentAnswerLabel: `Has marcado: ${question.options[selectedValue]}`
    };
  }

  if (question.type === 'multi') {
    const selected = [...document.querySelectorAll(`input[name="${question.id}"]:checked`)].map(el => Number(el.value)).sort((a,b)=>a-b);
    const correct = [...question.correct].sort((a,b)=>a-b);
    const exact = JSON.stringify(selected) === JSON.stringify(correct);
    const overlap = selected.filter(v => correct.includes(v)).length;
    const partial = !exact && overlap > 0;
    return {
      score: exact ? 1 : partial ? 0.5 : 0,
      status: exact ? 'correct' : partial ? 'partial' : 'incorrect',
      explanation: question.explanation,
      studentAnswerLabel: selected.length ? `Has marcado: ${selected.map(i => question.options[i]).join('; ')}` : 'Sin respuesta'
    };
  }

  if (question.type === 'truefalse') {
    const selected = document.querySelector(`input[name="${question.id}"]:checked`);
    if (!selected) {
      return { score: 0, status: 'incorrect', explanation: `No has respondido. ${question.explanation}`, studentAnswerLabel: 'Sin respuesta' };
    }
    const boolVal = selected.value === '1';
    const isCorrect = boolVal === question.correctBoolean;
    return {
      score: isCorrect ? 1 : 0,
      status: isCorrect ? 'correct' : 'incorrect',
      explanation: question.explanation,
      studentAnswerLabel: `Has respondido: ${boolVal ? 'Verdadero' : 'Falso'}`
    };
  }

  if (question.type === 'short') {
    const text = document.getElementById(question.id).value.trim();
    if (!text) {
      return { score: 0, status: 'incorrect', explanation: `No has respondido. ${question.explanation}`, studentAnswerLabel: 'Sin respuesta' };
    }
    const normalized = normalize(text);
    const hits = question.keywords.filter(keyword => normalized.includes(normalize(keyword))).length;
    const ratio = hits / question.keywords.length;
    const isCorrect = hits >= question.minKeywords;
    const partial = !isCorrect && hits > 0;
    const score = isCorrect ? 1 : partial ? Math.max(0.4, ratio) : 0;
    return {
      score,
      status: isCorrect ? 'correct' : partial ? 'partial' : 'incorrect',
      explanation: `${question.explanation} (palabras clave detectadas: ${hits}/${question.keywords.length})`,
      studentAnswerLabel: text
    };
  }

  return { score: 0, status: 'incorrect', explanation: 'Tipo de pregunta no soportado.', studentAnswerLabel: 'Error' };
}

function normalize(text) {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

function statusLabel(status) {
  if (status === 'correct') return 'Correcta';
  if (status === 'partial') return 'Parcialmente correcta';
  return 'Necesita revisión';
}

function setProgress(percent, status) {
  ui.progressBar.style.width = `${percent}%`;
  ui.progressBar.textContent = `${percent}%`;
  ui.progressBar.setAttribute('aria-valuenow', String(percent));
  ui.statusText.textContent = status;
}

function loadStoredApiKey() {
  const saved = localStorage.getItem('frenolab_gemini_api_key');
  if (saved) ui.apiKeyInput.value = saved;
}

function saveApiKey() {
  const value = ui.apiKeyInput.value.trim();
  if (value) {
    localStorage.setItem('frenolab_gemini_api_key', value);
  }
}

function clearApiKey() {
  localStorage.removeItem('frenolab_gemini_api_key');
  ui.apiKeyInput.value = '';
}

async function requestAiFeedback() {
  const apiKey = ui.apiKeyInput.value.trim();
  const model = ui.modelInput.value.trim() || 'gemini-2.5-flash';
  const reflection = ui.studentReflection.value.trim();
  const caseData = getCurrentCase();

  if (!caseData) {
    ui.aiStatus.textContent = 'Primero debes iniciar una actividad.';
    return;
  }
  if (!apiKey) {
    ui.aiStatus.textContent = 'Introduce tu API key para usar Gemini.';
    return;
  }
  if (!reflection) {
    ui.aiStatus.textContent = 'Escribe tu razonamiento o una duda para recibir feedback.';
    return;
  }

  saveApiKey();
  ui.aiStatus.textContent = 'Consultando Gemini...';
  ui.aiOutput.classList.add('d-none');

  const rubric = state.lastResults
    ? state.lastResults.map((r, i) => `Pregunta ${i+1}: ${statusLabel(r.status)}.`).join(' ')
    : 'Aún no hay corrección automática disponible.';

  const prompt = `Eres un profesor de FP de Automoción. Ofrece una retroalimentación breve, clara y útil para un estudiante de Grado Medio sobre el módulo 0455 Sistemas de transmisión y frenado.\n\nCaso trabajado: ${caseData.title}.\nResumen del caso: ${caseData.summary}.\nResultados automáticos previos: ${rubric}\n\nRazonamiento del estudiante: ${reflection}\n\nTu respuesta debe: \n1) validar lo que esté bien,\n2) corregir lo necesario sin inventar datos,\n3) dar una sugerencia concreta para mejorar,\n4) mantener un tono docente y motivador.\n\nResponde en español en 120-180 palabras.`;

  try {
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [
          {
            parts: [{ text: prompt }]
          }
        ]
      })
    });

    if (!response.ok) {
      const errText = await response.text();
      throw new Error(`Gemini API error ${response.status}: ${errText}`);
    }

    const data = await response.json();
    const text = data?.candidates?.[0]?.content?.parts?.map(p => p.text).join('\n').trim();

    if (!text) {
      throw new Error('No se recibió texto útil de Gemini.');
    }

    ui.aiOutput.textContent = text;
    ui.aiOutput.classList.remove('d-none');
    ui.aiStatus.textContent = 'Feedback generado correctamente.';
  } catch (error) {
    console.error(error);
    ui.aiStatus.textContent = `No se ha podido generar el feedback: ${error.message}`;
  }
}

function setupEvents() {
  ui.setupForm.addEventListener('submit', (event) => {
    event.preventDefault();
    startActivity({
      studentName: ui.studentName.value,
      difficulty: ui.difficulty.value,
      selectedCase: ui.caseSelector.value
    });
  });

  ui.demoBtn.addEventListener('click', () => {
    ui.studentName.value = 'Alumno/a demo';
    ui.difficulty.value = 'medio';
    ui.caseSelector.value = 'case_fading';
    startActivity({ studentName: ui.studentName.value, difficulty: 'medio', selectedCase: 'case_fading' });
  });

  ui.submitBtn.addEventListener('click', evaluateCurrentCase);

  ui.nextBtn.addEventListener('click', () => {
    const nextMap = {
      case_abs: 'case_fading',
      case_fading: 'case_hidraulico',
      case_hidraulico: 'case_abs'
    };
    const nextId = nextMap[state.currentCaseId] || 'case_abs';
    ui.caseSelector.value = nextId;
    startActivity({
      studentName: ui.studentName.value,
      difficulty: CASES[nextId].difficulty,
      selectedCase: nextId
    });
  });

  ui.resetBtn.addEventListener('click', () => {
    ui.appPanel.classList.add('d-none');
    ui.statusPanel.classList.add('d-none');
    ui.preStartPanel.classList.remove('d-none');
    ui.resultsCard.classList.add('d-none');
    ui.quizForm.innerHTML = '';
    state.currentCaseId = null;
    state.lastResults = null;
    setProgress(0, 'Listo para comenzar');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  ui.toggleKeyBtn.addEventListener('click', () => {
    const isPassword = ui.apiKeyInput.type === 'password';
    ui.apiKeyInput.type = isPassword ? 'text' : 'password';
    ui.toggleKeyBtn.innerHTML = isPassword ? '<i class="bi bi-eye-slash"></i>' : '<i class="bi bi-eye"></i>';
  });

  ui.clearKeyBtn.addEventListener('click', () => {
    clearApiKey();
    ui.aiStatus.textContent = 'Clave borrada del navegador.';
  });

  ui.askAiBtn.addEventListener('click', requestAiFeedback);
}

function init() {
  loadStoredApiKey();
  setupEvents();
}

document.addEventListener('DOMContentLoaded', init);
