const QUESTIONS = [
  {
    id: 1,
    prompt:
      "¿A partir de qué intensidad de corriente por el cuerpo humano se puede producir la fibrilación cardiaca?",
    options: {
      a: "0,1 A.",
      b: "10 mA.",
      c: "30 mA.",
      d: "50 mA.",
    },
    answer: "d",
  },
  {
    id: 2,
    prompt: "La corriente absorbida en el arranque de un motor de C.C.",
    options: {
      a: "Si no se limita su valor puede causar perturbaciones en los sistemas de alimentación.",
      b: "Todas son verdaderas.",
      c: "Depende exclusivamente de la resistencia del inducido.",
      d: "Se puede limitar mediante resistencias adicionales conectadas en serie con el devanado inductor.",
    },
    answer: "a",
  },
  {
    id: 3,
    prompt: "Indique cuál de las siguientes afirmaciones es falsa:",
    options: {
      a: "En un motor de C.C. el par motor es proporcional a la corriente de inducido.",
      b: "Un motor de excitación serie puede trabajar sin ningún problema en vacío.",
      c: "Un generador de C.C. autoexcitado no utiliza ninguna fuente externa para producir el campo magnético.",
      d: "En un generador de C.C. con excitación independiente es posible variar la tensión de salida sin variar la velocidad de giro.",
    },
    answer: "b",
  },
  {
    id: 4,
    prompt:
      "Si en una red de distribución se necesita neutro, ¿cuál será la conexión del devanado secundario del transformador que la alimenta?",
    options: {
      a: "Zigzag.",
      b: "Triángulo.",
      c: "Estrella.",
      d: "Triángulo derivado.",
    },
    answer: "c",
  },
  {
    id: 5,
    prompt: "¿Qué es el régimen de neutro TT?",
    options: {
      a: "Que el neutro de la generación de tensiones está conectado a tierra y las masas metálicas de los receptores están conectadas a tierra.",
      b: "Que el neutro de la generación de tensiones está aislado y las masas metálicas de los receptores están aisladas.",
      c: "Que el neutro de la generación de tensiones está aislado y las masas metálicas de los receptores están conectadas a tierra.",
      d: "Que el neutro de la generación de tensiones está conectado a tierra y las masas metálicas de los receptores están conectadas a neutro.",
    },
    answer: "a",
  },
  {
    id: 6,
    prompt:
      "En sistemas de generación de tensiones trifásicas simétricas, y cargas trifásicas equilibradas en estrella se cumple que:",
    options: {
      a: "La tensión entre el neutro de la estrella de la carga trifásica, y el punto neutro de la estrella de la generación de tensiones es distinta de cero.",
      b: "Las intensidades eficaces de cada línea tienen su módulo distinto entre sí.",
      c: "La intensidad de neutro es igual a cero.",
      d: "Las cargas monofásicas de la carga en estrella son distintas entre sí.",
    },
    answer: "c",
  },
  {
    id: 7,
    prompt:
      "¿Cuál de los motores de C.C. mantiene su velocidad relativamente constante para cualquier régimen de carga?",
    options: {
      a: "Excitación serie.",
      b: "Excitación compound.",
      c: "Excitación derivación.",
      d: "Sólo los de excitación independiente.",
    },
    answer: "c",
  },
  {
    id: 8,
    prompt: "El motor trifásico de inducción es bitensión y se conecta:",
    options: {
      a: "En estrella independiente de la tensión.",
      b: "Sólo es posible en zigzag.",
      c: "En estrella para su tensión mayor y en triángulo para su tensión menor.",
      d: "En triángulo independiente de la tensión.",
    },
    answer: "c",
  },
  {
    id: 9,
    prompt: "¿En qué consiste que una carga trifásica sea desequilibrada?",
    options: {
      a: "Que la carga en triángulo sea igual que la de estrella.",
      b: "Que la carga sea en estrella.",
      c: "Que tiene cada una de sus 3 cargas monofásicas iguales entre sí.",
      d: "Que la carga tenga la misma parte real que parte imaginaria.",
    },
    answer: "c",
    note:
      "El enunciado extraído del PDF parece defectuoso. La idea habitual sería que una carga desequilibrada tiene sus tres ramas distintas entre sí.",
  },
  {
    id: 10,
    prompt:
      "El uso de guantes de protección homologados en el laboratorio de electricidad, ¿frente a qué tipo de riesgo eléctrico protegen?",
    options: {
      a: "Tanto contacto directo como indirecto.",
      b: "Contacto directo.",
      c: "Contacto indirecto.",
      d: "Ninguna de las anteriores.",
    },
    answer: "a",
  },
  {
    id: 11,
    prompt:
      "¿Qué tipo de excitación produce una tensión de salida más constante para diferentes estados de carga de una dinamo?",
    options: {
      a: "Excitación compound.",
      b: "Excitación serie.",
      c: "Excitación derivación.",
      d: "Sólo los de excitación independiente.",
    },
    answer: "a",
  },
  {
    id: 12,
    prompt: "La velocidad de un motor asíncrono trifásico:",
    options: {
      a: "Depende exclusivamente de la frecuencia y del número de polos del devanado estatórico.",
      b: "Es mayor que la de un motor síncrono.",
      c: "Permanece constante con la frecuencia.",
      d: "Es siempre algo inferior a la velocidad del campo giratorio.",
    },
    answer: "d",
  },
  {
    id: 13,
    prompt:
      "Los arrancadores a tensión reducida de los motores trifásicos de inducción tienen como principal objetivo:",
    options: {
      a: "Arrancar con suavidad el motor.",
      b: "Variar la frecuencia del motor.",
      c: "Reducir el par de arranque del motor.",
      d: "Reducir la intensidad de arranque del motor.",
    },
    answer: "d",
  },
  {
    id: 14,
    prompt:
      "En un arrancador estrella-triángulo con contactores, si entran a la vez el contactor estrella y el triángulo:",
    options: {
      a: "El motor no funciona.",
      b: "Hay un cortocircuito en el circuito de potencia.",
      c: "El motor arranca en directo.",
      d: "El motor arranca en estrella y luego en triángulo.",
    },
    answer: "b",
  },
  {
    id: 15,
    prompt:
      "En un sistema simétrico de generación de tensiones alternas trifásicas se cumple que:",
    options: {
      a: "La amplitud de cada tensión es de igual valor, la frecuencia de cada tensión monofásica es igual y cada onda de tensión está desfasada 120 grados.",
      b: "La amplitud de cada tensión es de igual valor, la frecuencia de una de las tensiones monofásicas es 50 Hz y cada onda de tensión está desfasada 120 grados.",
      c: "El valor eficaz de cada tensión es de 400 V, la frecuencia de cada tensión monofásica es igual y cada onda de tensión está desfasada 30 grados.",
      d: "La amplitud de cada tensión monofásica es de igual valor en su valor negativo que en su valor positivo, la frecuencia de cada tensión monofásica es igual y cada onda de tensión está desfasada 120 grados.",
    },
    answer: "a",
  },
  {
    id: 16,
    prompt: "La frecuencia de la CA que proporciona un alternador depende:",
    options: {
      a: "Del número de polos y de la corriente de excitación.",
      b: "Exclusivamente de la velocidad del rotor.",
      c: "De la velocidad del rotor y del número de polos del circuito inductor.",
      d: "De la fuerza contraelectromotriz.",
    },
    answer: "c",
  },
  {
    id: 17,
    prompt: "El valor de la fem producida por una dinamo:",
    options: {
      a: "No se puede modificar actuando sobre el campo magnético del inductor.",
      b: "Aumenta con la velocidad del inducido.",
      c: "Es muy estable en una dinamo con excitación.",
      d: "Permanece constante.",
    },
    answer: "b",
  },
  {
    id: 18,
    prompt: "La potencia activa de un sistema trifásico es:",
    options: {
      a: "P = 3 Uf If cos(fi).",
      b: "S.",
      c: "Q.",
      d: "P = Uf If cos(fi).",
    },
    answer: "a",
  },
  {
    id: 19,
    prompt: "De entre las siguientes respuestas marque la verdadera:",
    options: {
      a: "Un transformador trifásico posee dos bobinados.",
      b: "Elevando la tensión del primario aumenta la potencia nominal de un transformador.",
      c: "La tensión en el primario es directamente proporcional al factor de potencia de la instalación.",
      d: "Un transformador con mayor número de espiras en el primario que en el secundario es un transformador reductor.",
    },
    answer: "d",
    note:
      "El PDF mostraba texto incompleto en esta pregunta. Se ha reconstruido la opción d para que el enunciado tenga sentido técnico.",
  },
  {
    id: 20,
    prompt:
      "En un transformador ideal con relación de transformación U1/U2 > 1 (permite reducir la tensión del secundario respecto al primario):",
    options: {
      a: "La tensión del secundario será mayor que cuando se alimentaba a U1.",
      b: "La tensión del secundario será menor que cuando se alimentaba a U1.",
      c: "La tensión del secundario será igual que cuando se alimentaba a U1.",
      d: "La tensión del secundario será igual a cero.",
    },
    answer: "b",
    note:
      "La relación aparecía mal leída en el PDF. Se ha normalizado a U1/U2 > 1 para conservar el sentido de la pregunta.",
  },
  {
    id: 21,
    prompt:
      "Si en la placa de características de un transformador trifásico aparece la indicación DY11 para el grupo de conexión, quiere decir que tiene:",
    options: {
      a: "El primario en triángulo, el secundario en estrella y 300 grados de desfase.",
      b: "El primario en triángulo, el secundario en estrella y 330 grados de desfase.",
      c: "El primario en triángulo, el secundario en triángulo y 270 grados de desfase.",
      d: "Todas son correctas.",
    },
    answer: "b",
  },
  {
    id: 22,
    prompt:
      "¿Cómo habrá que conectar un receptor de 133/220 V a una red trifásica de tensión de línea de 220 V?",
    options: {
      a: "Es independiente.",
      b: "En triángulo.",
      c: "En estrella.",
      d: "En zigzag.",
    },
    answer: "c",
  },
  {
    id: 23,
    prompt:
      "Para la conexión en paralelo de dos transformadores es necesario que tengan:",
    options: {
      a: "Iguales las tensiones nominales y el índice de desfase, y parecidas las tensiones de cortocircuito.",
      b: "Iguales las tensiones nominales, las tensiones de cortocircuito y el índice de desfase.",
      c: "El mismo índice de desfase.",
      d: "Sólo las tensiones nominales iguales.",
    },
    answer: "b",
  },
  {
    id: 24,
    prompt: "La reacción del inducido de una dinamo:",
    options: {
      a: "Es un efecto capacitativo.",
      b: "Se elimina conectando polos de conmutación con el inducido.",
      c: "Se puede evitar desviando las escobillas en sentido contrario al de giro inducido.",
      d: "Provoca chispas en el colector de delgas.",
    },
    answer: "b",
    note:
      "Esta pregunta puede admitir matices porque la reacción del inducido también se asocia a problemas de conmutación. Aquí se usa la respuesta más habitual en test de máquinas eléctricas.",
  },
];

const elements = {
  setupPanel: document.getElementById("setup-panel"),
  examPanel: document.getElementById("exam-panel"),
  resultsPanel: document.getElementById("results-panel"),
  setupForm: document.getElementById("setup-form"),
  mode: document.getElementById("mode"),
  timeLimit: document.getElementById("time-limit"),
  shuffle: document.getElementById("shuffle"),
  sessionTitle: document.getElementById("session-title"),
  answeredCount: document.getElementById("answered-count"),
  flaggedCount: document.getElementById("flagged-count"),
  timerCard: document.getElementById("timer-card"),
  timerDisplay: document.getElementById("timer-display"),
  progressFill: document.getElementById("progress-fill"),
  questionGrid: document.getElementById("question-grid"),
  questionIndex: document.getElementById("question-index"),
  questionText: document.getElementById("question-text"),
  questionNote: document.getElementById("question-note"),
  answersForm: document.getElementById("answers-form"),
  studyFeedback: document.getElementById("study-feedback"),
  toggleFlag: document.getElementById("toggle-flag"),
  prevBtn: document.getElementById("prev-btn"),
  nextBtn: document.getElementById("next-btn"),
  finishBtn: document.getElementById("finish-btn"),
  resultSummary: document.getElementById("result-summary"),
  scoreValue: document.getElementById("score-value"),
  scoreBadge: document.getElementById("score-badge"),
  correctCount: document.getElementById("correct-count"),
  wrongCount: document.getElementById("wrong-count"),
  blankCount: document.getElementById("blank-count"),
  reviewList: document.getElementById("review-list"),
  retryBtn: document.getElementById("retry-btn"),
  homeBtn: document.getElementById("home-btn"),
};

const state = {
  questions: [],
  currentIndex: 0,
  mode: "exam",
  answers: {},
  flagged: new Set(),
  timerMinutes: 30,
  timeLeftMs: 0,
  timerId: null,
  startedAt: null,
  submitted: false,
};

function shuffleArray(items) {
  const copy = [...items];

  for (let index = copy.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[randomIndex]] = [copy[randomIndex], copy[index]];
  }

  return copy;
}

function formatTime(ms) {
  const totalSeconds = Math.max(0, Math.floor(ms / 1000));
  const minutes = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
  const seconds = String(totalSeconds % 60).padStart(2, "0");
  return `${minutes}:${seconds}`;
}

function getCurrentQuestion() {
  return state.questions[state.currentIndex];
}

function getAnsweredCount() {
  return Object.keys(state.answers).length;
}

function updateTopbar() {
  elements.answeredCount.textContent = `${getAnsweredCount()} / ${state.questions.length}`;
  elements.flaggedCount.textContent = String(state.flagged.size);
  elements.progressFill.style.width = `${(getAnsweredCount() / state.questions.length) * 100}%`;
  elements.sessionTitle.textContent =
    state.mode === "study" ? "Modo estudio activo" : "Simulacro en curso";
}

function renderQuestionGrid() {
  elements.questionGrid.innerHTML = "";

  state.questions.forEach((question, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "question-jump";
    button.textContent = question.id;

    if (index === state.currentIndex) {
      button.classList.add("current");
    }

    if (state.answers[question.id]) {
      button.classList.add("answered");
    }

    if (state.flagged.has(question.id)) {
      button.classList.add("flagged");
    }

    button.addEventListener("click", () => {
      state.currentIndex = index;
      renderExam();
    });

    elements.questionGrid.appendChild(button);
  });
}

function renderStudyFeedback(question, selectedKey) {
  if (state.mode !== "study" || !selectedKey) {
    elements.studyFeedback.className = "study-feedback hidden";
    elements.studyFeedback.textContent = "";
    return;
  }

  const isCorrect = selectedKey === question.answer;
  elements.studyFeedback.className = `study-feedback ${isCorrect ? "correct" : "wrong"}`;
  elements.studyFeedback.textContent = isCorrect
    ? `Correcta. La respuesta válida es la ${question.answer.toUpperCase()}.`
    : `No es la opción propuesta. La respuesta marcada como correcta es la ${question.answer.toUpperCase()}.`;
}

function renderQuestion() {
  const question = getCurrentQuestion();
  const selectedKey = state.answers[question.id];

  elements.questionIndex.textContent = `Pregunta ${state.currentIndex + 1} de ${state.questions.length}`;
  elements.questionText.textContent = question.prompt;

  if (question.note) {
    elements.questionNote.classList.remove("hidden");
    elements.questionNote.textContent = question.note;
  } else {
    elements.questionNote.classList.add("hidden");
    elements.questionNote.textContent = "";
  }

  elements.answersForm.innerHTML = "";

  Object.entries(question.options).forEach(([key, copy]) => {
    const label = document.createElement("label");
    label.className = "answer-option";

    if (selectedKey === key) {
      label.classList.add("selected");
    }

    label.innerHTML = `
      <input type="radio" name="answer" value="${key}" ${selectedKey === key ? "checked" : ""} />
      <span class="answer-letter">${key.toUpperCase()}</span>
      <span class="answer-copy">
        <strong>Opción ${key.toUpperCase()}</strong>
        <span>${copy}</span>
      </span>
    `;

    label.querySelector("input").addEventListener("change", (event) => {
      state.answers[question.id] = event.target.value;
      renderExam();
    });

    elements.answersForm.appendChild(label);
  });

  renderStudyFeedback(question, selectedKey);
  elements.prevBtn.disabled = state.currentIndex === 0;
  elements.nextBtn.textContent =
    state.currentIndex === state.questions.length - 1 ? "Ir al final" : "Siguiente";
  elements.toggleFlag.textContent = state.flagged.has(question.id)
    ? "Quitar duda"
    : "Marcar duda";
}

function renderExam() {
  updateTopbar();
  renderQuestionGrid();
  renderQuestion();
}

function startTimer() {
  clearInterval(state.timerId);

  if (!state.timerMinutes) {
    elements.timerDisplay.textContent = "Sin límite";
    elements.timerCard.classList.remove("urgent");
    return;
  }

  state.timeLeftMs = state.timerMinutes * 60 * 1000;
  elements.timerDisplay.textContent = formatTime(state.timeLeftMs);
  state.timerId = setInterval(() => {
    state.timeLeftMs -= 1000;
    elements.timerDisplay.textContent = formatTime(state.timeLeftMs);

    if (state.timeLeftMs <= 5 * 60 * 1000) {
      elements.timerCard.classList.add("urgent");
    }

    if (state.timeLeftMs <= 0) {
      clearInterval(state.timerId);
      submitExam(true);
    }
  }, 1000);
}

function showSection(sectionName) {
  elements.setupPanel.classList.toggle("hidden", sectionName !== "setup");
  elements.examPanel.classList.toggle("hidden", sectionName !== "exam");
  elements.resultsPanel.classList.toggle("hidden", sectionName !== "results");
}

function buildReviewItem(question) {
  const userAnswer = state.answers[question.id];
  const status = !userAnswer ? "blank" : userAnswer === question.answer ? "correct" : "wrong";
  const item = document.createElement("article");
  item.className = `review-item ${status}`;

  item.innerHTML = `
    <span class="review-state ${status}">
      ${
        status === "correct"
          ? "Correcta"
          : status === "wrong"
            ? "Incorrecta"
            : "Sin responder"
      }
    </span>
    <h4>${question.id}. ${question.prompt}</h4>
    <p><strong>Tu respuesta:</strong> ${userAnswer ? `${userAnswer.toUpperCase()}. ${question.options[userAnswer]}` : "En blanco"}</p>
    <p><strong>Respuesta propuesta:</strong> ${question.answer.toUpperCase()}. ${question.options[question.answer]}</p>
    ${question.note ? `<p><strong>Nota:</strong> ${question.note}</p>` : ""}
  `;

  return item;
}

function getScoreStats() {
  let correct = 0;
  let wrong = 0;
  let blank = 0;

  state.questions.forEach((question) => {
    const userAnswer = state.answers[question.id];

    if (!userAnswer) {
      blank += 1;
      return;
    }

    if (userAnswer === question.answer) {
      correct += 1;
    } else {
      wrong += 1;
    }
  });

  return { correct, wrong, blank };
}

function getBadgeLabel(scoreRatio) {
  if (scoreRatio >= 0.85) {
    return "Muy sólido";
  }

  if (scoreRatio >= 0.65) {
    return "Buen nivel";
  }

  if (scoreRatio >= 0.45) {
    return "En progreso";
  }

  return "Toca repasar";
}

function submitExam(autoSubmitted = false) {
  if (state.submitted) {
    return;
  }

  state.submitted = true;
  clearInterval(state.timerId);

  const { correct, wrong, blank } = getScoreStats();
  const scoreRatio = correct / state.questions.length;

  elements.scoreValue.textContent = `${correct} / ${state.questions.length}`;
  elements.correctCount.textContent = String(correct);
  elements.wrongCount.textContent = String(wrong);
  elements.blankCount.textContent = String(blank);
  elements.scoreBadge.textContent = getBadgeLabel(scoreRatio);
  elements.resultSummary.textContent = autoSubmitted
    ? "El tiempo se agotó y el test se entregó automáticamente."
    : "Aquí tienes el resumen completo del intento.";

  elements.reviewList.innerHTML = "";
  state.questions.forEach((question) => {
    elements.reviewList.appendChild(buildReviewItem(question));
  });

  showSection("results");
}

function resetState() {
  clearInterval(state.timerId);
  state.questions = [];
  state.currentIndex = 0;
  state.mode = "exam";
  state.answers = {};
  state.flagged = new Set();
  state.timerMinutes = 30;
  state.timeLeftMs = 0;
  state.timerId = null;
  state.startedAt = null;
  state.submitted = false;
  elements.timerCard.classList.remove("urgent");
}

function startSession() {
  resetState();
  state.mode = elements.mode.value;
  state.timerMinutes = Number(elements.timeLimit.value);
  state.questions = elements.shuffle.checked ? shuffleArray(QUESTIONS) : [...QUESTIONS];
  state.startedAt = Date.now();

  if (state.mode === "study" && state.timerMinutes > 0) {
    state.timerMinutes = 0;
  }

  showSection("exam");
  renderExam();
  startTimer();
}

elements.setupForm.addEventListener("submit", (event) => {
  event.preventDefault();
  startSession();
});

elements.prevBtn.addEventListener("click", () => {
  if (state.currentIndex > 0) {
    state.currentIndex -= 1;
    renderExam();
  }
});

elements.nextBtn.addEventListener("click", () => {
  if (state.currentIndex < state.questions.length - 1) {
    state.currentIndex += 1;
    renderExam();
    return;
  }

  document.querySelector(".exam-footer").scrollIntoView({ behavior: "smooth", block: "nearest" });
});

elements.toggleFlag.addEventListener("click", () => {
  const question = getCurrentQuestion();

  if (state.flagged.has(question.id)) {
    state.flagged.delete(question.id);
  } else {
    state.flagged.add(question.id);
  }

  renderExam();
});

elements.finishBtn.addEventListener("click", () => submitExam(false));

elements.retryBtn.addEventListener("click", () => {
  startSession();
});

elements.homeBtn.addEventListener("click", () => {
  resetState();
  showSection("setup");
});

showSection("setup");
