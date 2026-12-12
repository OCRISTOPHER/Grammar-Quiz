import { isCorrectAnswer, normalizeAnswer, questionBank, topicDetails } from "./questions.mjs";
import { getFriendlyExplanation } from "./explanations.mjs";

const topicSelect = document.querySelector("#topic-select");
const typeSelect = document.querySelector("#type-select");
const questionCount = document.querySelector("#question-count");
const questionKind = document.querySelector("#question-kind");
const progressTrack = document.querySelector("#progress-track");
const progressFill = document.querySelector("#progress-fill");
const topicChip = document.querySelector("#topic-chip");
const glossaryToggle = document.querySelector("#glossary-toggle");
const glossaryPopover = document.querySelector("#glossary-popover");
const promptLabel = document.querySelector("#prompt-label");
const questionPrompt = document.querySelector("#question-prompt");
const inspirationNote = document.querySelector("#inspiration-note");
const inspirationText = document.querySelector("#inspiration-text");
const inspirationCredit = document.querySelector("#inspiration-credit");
const contextHint = document.querySelector("#context-hint");
const nanaPhraseTrack = document.querySelector("#nana-phrase-track");
const nanaPhraseSlides = nanaPhraseTrack.querySelectorAll(".nana-phrase");
const nanaPhraseStatus = document.querySelector("#nana-phrase-status");
const nanaPreviousButton = document.querySelector("#nana-previous");
const nanaNextButton = document.querySelector("#nana-next");
const nanaPauseButton = document.querySelector("#nana-pause");
const answerArea = document.querySelector("#answer-area");
const feedback = document.querySelector("#feedback");
const submitButton = document.querySelector("#submit-button");
const keyboardHint = document.querySelector("#keyboard-hint");
const restartButton = document.querySelector("#restart-button");
const reviewButton = document.querySelector("#review-button");
const scoreValue = document.querySelector("#score-value");
const streakValue = document.querySelector("#streak-value");
const bestStreakValue = document.querySelector("#best-streak-value");
const practiceTimeValue = document.querySelector("#practice-time-value");
const sessionGoalCount = document.querySelector("#session-goal-count");
const sessionGoalTrack = document.querySelector("#session-goal-track");
const sessionGoalFill = document.querySelector("#session-goal-fill");
const accuracyValue = document.querySelector("#accuracy-value");
const topicsDone = document.querySelector("#topics-done");
const topicList = document.querySelector("#topic-list");
const recentAnswerList = document.querySelector("#recent-answer-list");
const recentAnswerDetail = document.querySelector("#recent-answer-detail");
const quickRuleContent = document.querySelector("#quick-rule-content");
const reviewCount = document.querySelector("#review-count");

const stats = Object.fromEntries(topicDetails.map(({ id }) => [id, { correct: 0, answered: 0 }]));
const state = {
  deck: [],
  index: 0,
  selected: null,
  answered: false,
  score: 0,
  streak: 0,
  bestStreak: 0,
  startedAt: Date.now(),
  history: [],
  glossaryEnabled: true,
  misses: new Map(),
  reviewQueue: null,
  reviewMode: false,
  resumeIndex: 0,
  completed: false,
};

const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (character) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
})[character]);
const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

let activeGlossaryTrigger = null;
let glossaryPinned = false;

function closeGlossaryPopover() {
  if (activeGlossaryTrigger) activeGlossaryTrigger.setAttribute("aria-expanded", "false");
  activeGlossaryTrigger = null;
  glossaryPinned = false;
  glossaryPopover.hidden = true;
}

function positionGlossaryPopover() {
  if (!activeGlossaryTrigger || glossaryPopover.hidden) return;
  const anchor = activeGlossaryTrigger.getBoundingClientRect();
  const viewportWidth = globalThis.window?.innerWidth ?? globalThis.innerWidth ?? 1024;
  const viewportHeight = globalThis.window?.innerHeight ?? globalThis.innerHeight ?? 768;
  const width = glossaryPopover.offsetWidth;
  const height = glossaryPopover.offsetHeight;
  const left = Math.min(Math.max(12, anchor.left + anchor.width / 2 - width / 2), Math.max(12, viewportWidth - width - 12));
  let top = anchor.top - height - 8;
  if (top < 12) top = anchor.bottom + 8;
  top = Math.min(Math.max(12, top), Math.max(12, viewportHeight - height - 12));
  glossaryPopover.style.left = `${left}px`;
  glossaryPopover.style.top = `${top}px`;
}

function showGlossaryPopover(trigger, pinned = false) {
  if (!state.glossaryEnabled) return;
  const question = currentQuestion();
  const entry = question?.glossary?.[Number(trigger.dataset.glossaryIndex)];
  if (!entry) return;
  if (activeGlossaryTrigger && activeGlossaryTrigger !== trigger) closeGlossaryPopover();
  activeGlossaryTrigger = trigger;
  glossaryPinned = pinned;
  trigger.setAttribute("aria-expanded", "true");
  glossaryPopover.innerHTML = `<strong>${escapeHtml(entry.phrase)}</strong><p>${escapeHtml(entry.meaning)}</p>${entry.note ? `<p>${escapeHtml(entry.note)}</p>` : ""}`;
  glossaryPopover.hidden = false;
  positionGlossaryPopover();
}

function renderGlossaryText(text, glossary = []) {
  if (!state.glossaryEnabled || !glossary.length) return escapeHtml(text);
  const terms = glossary.map(({ phrase }, index) => ({ phrase, index }))
    .sort((left, right) => right.phrase.length - left.phrase.length);
  const matcher = new RegExp(terms.map(({ phrase }) => escapeRegex(phrase)).join("|"), "giu");
  let html = "";
  let offset = 0;
  for (const match of text.matchAll(matcher)) {
    html += escapeHtml(text.slice(offset, match.index));
    const term = terms.find(({ phrase }) => phrase.toLocaleLowerCase() === match[0].toLocaleLowerCase());
    html += `<button class="glossary-term" type="button" data-glossary-index="${term.index}" aria-label="Ver significado de ${escapeHtml(match[0])}" aria-describedby="glossary-popover" aria-expanded="false">${escapeHtml(match[0])}</button>`;
    offset = match.index + match[0].length;
  }
  return html + escapeHtml(text.slice(offset));
}

function renderQuestionText(question) {
  questionPrompt.innerHTML = renderGlossaryText(question.prompt, question.glossary).replace(/___/g, '<span class="blank-mark">___</span>');
  const explanation = getFriendlyExplanation(question);
  contextHint.querySelector("span:last-child").innerHTML = `PISTA · <strong>${escapeHtml(question.context)} = ${escapeHtml(explanation.context)}</strong>. ${escapeHtml(explanation.hint)}`;
}

let nanaPhraseIndex = 0;
let nanaPhraseTimer;
const reducedMotion = globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
let nanaPhrasePaused = reducedMotion;

function showNanaPhrase(index) {
  nanaPhraseIndex = (index + nanaPhraseSlides.length) % nanaPhraseSlides.length;
  nanaPhraseTrack.style.transform = `translateX(-${nanaPhraseIndex * 100}%)`;
  nanaPhraseSlides.forEach((slide, slideIndex) => {
    slide.setAttribute("aria-hidden", String(slideIndex !== nanaPhraseIndex));
  });
  nanaPhraseStatus.textContent = `${nanaPhraseIndex + 1} / ${nanaPhraseSlides.length}`;
}

function stopNanaPhraseRotation() {
  clearInterval(nanaPhraseTimer);
  nanaPhraseTimer = null;
}

function startNanaPhraseRotation() {
  stopNanaPhraseRotation();
  if (nanaPhrasePaused || reducedMotion) return;
  nanaPhraseTimer = setInterval(() => showNanaPhrase(nanaPhraseIndex + 1), 5500);
  nanaPhraseTimer.unref?.();
}

function updateNanaPauseButton() {
  nanaPauseButton.textContent = nanaPhrasePaused ? "Reanudar" : "Pausar";
  nanaPauseButton.setAttribute("aria-pressed", String(nanaPhrasePaused));
}

showNanaPhrase(0);
updateNanaPauseButton();
if (reducedMotion) nanaPauseButton.hidden = true;
else startNanaPhraseRotation();

nanaPreviousButton.addEventListener("click", () => showNanaPhrase(nanaPhraseIndex - 1));
nanaNextButton.addEventListener("click", () => showNanaPhrase(nanaPhraseIndex + 1));
nanaPauseButton.addEventListener("click", () => {
  nanaPhrasePaused = !nanaPhrasePaused;
  updateNanaPauseButton();
  startNanaPhraseRotation();
});

function shuffle(items) {
  const result = [...items];
  for (let index = result.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [result[index], result[swapIndex]] = [result[swapIndex], result[index]];
  }
  return result;
}

function balancedShuffle(items) {
  const groups = topicDetails.map(({ id }) => shuffle(items.filter((question) => question.topic === id)));
  const combined = [];
  while (groups.some((group) => group.length)) {
    for (const group of shuffle(groups)) {
      if (group.length) combined.push(group.pop());
    }
  }
  return combined;
}

function getQuizPool() {
  let pool = questionBank;
  if (topicSelect.value !== "mixed") pool = pool.filter((question) => question.topic === topicSelect.value);
  if (typeSelect.value !== "both") pool = pool.filter((question) => question.type === typeSelect.value);
  return pool;
}

function resetQuiz() {
  state.deck = getQuizPool();
  state.index = 0;
  state.selected = null;
  state.answered = false;
  state.score = 0;
  state.streak = 0;
  state.bestStreak = 0;
  state.startedAt = Date.now();
  state.completed = false;
  state.history = [];
  recentAnswerDetail.hidden = true;
  recentAnswerDetail.textContent = "";
  state.misses.clear();
  state.reviewQueue = null;
  state.reviewMode = false;
  for (const topic of topicDetails) Object.assign(stats[topic.id], { correct: 0, answered: 0 });
  state.deck = topicSelect.value === "mixed" ? balancedShuffle(state.deck) : shuffle(state.deck);
  updateStats();
  renderQuestion();
}

function currentQuestion() {
  const deck = state.reviewMode ? state.reviewQueue : state.deck;
  return deck?.[state.index] ?? null;
}

const quickRules = {
  "present-simple": {
    formula: "Sujeto + verbo base (con he, she o it, añade -s). En negativas y preguntas: do/does.",
    example: "She works every day.",
  },
  "present-continuous": {
    formula: "Sujeto + am/is/are + verbo terminado en -ing.",
    example: "She is working right now.",
  },
  "to-be": {
    formula: "Sujeto + am/is/are + descripción. Para preguntar, pon be delante; para negar, añade not.",
    example: "They are happy.",
  },
  "past-continuous": {
    formula: "Sujeto + was/were + verbo terminado en -ing.",
    example: "They were working at 8 PM.",
  },
};

function updateQuickRule(question) {
  if (!question) {
    quickRuleContent.innerHTML = `<ul class="quick-rule-summary">${topicDetails.map((topic) => {
      const rule = quickRules[topic.id];
      return `<li><strong>${escapeHtml(topic.short)}:</strong> ${escapeHtml(rule.formula)} <em>${escapeHtml(rule.example)}</em></li>`;
    }).join("")}</ul>`;
    return;
  }

  const rule = quickRules[question.topic];
  const slots = (question.prompt.match(/___/g) ?? []).length;
  const answers = question.answer.split(/\s*\/\s*/);
  const prompt = question.prompt.replace(/\s*\([^)]*\)/g, "");
  let answerIndex = 0;
  const example = prompt.replace(/___/g, () => {
    const answer = slots > 1 ? answers[answerIndex] ?? question.answer : question.answer;
    answerIndex += 1;
    return answer;
  });
  quickRuleContent.innerHTML = `<p><strong>Fórmula:</strong> ${escapeHtml(rule.formula)}</p><p><strong>Ejemplo:</strong> <em>${escapeHtml(example)}</em></p>`;
}

function renderQuestion() {
  closeGlossaryPopover();
  const question = currentQuestion();
  feedback.hidden = true;
  feedback.innerHTML = "";
  answerArea.replaceChildren();
  state.selected = null;
  state.answered = false;

  if (!question) {
    updateQuickRule(null);
    renderCompletion();
    return;
  }
  state.completed = false;
  updateQuickRule(question);

  const deck = state.reviewMode ? state.reviewQueue : state.deck;
  const topic = topicDetails.find((item) => item.id === question.topic);
  const currentNumber = String(state.index + 1).padStart(2, "0");
  questionCount.innerHTML = state.reviewMode
    ? `REPASO ${currentNumber} <span>/ ${deck.length}</span>`
    : `PREGUNTA ${currentNumber} <span>/ ${deck.length}</span>`;
  progressTrack.setAttribute("aria-valuemax", String(deck.length));
  progressTrack.setAttribute("aria-valuenow", String(state.index));
  progressFill.style.width = `${(state.index / deck.length) * 100}%`;
  questionKind.textContent = question.type === "choice" ? "OPCIÓN MÚLTIPLE" : "COMPLETAR ESPACIOS";
  topicChip.innerHTML = `<span class="chip-dot"></span>${escapeHtml(topic.short)}`;
  promptLabel.textContent = question.type === "choice" ? "ELIGE LA FORMA CORRECTA" : "COMPLETA LA FRASE";
  renderQuestionText(question);
  inspirationNote.hidden = !question.inspiration;
  if (question.inspiration) {
    inspirationText.textContent = question.inspiration.text;
    inspirationCredit.textContent = question.inspiration.credit;
  }
  keyboardHint.textContent = question.type === "choice" ? "para comprobar · 1–4 elegir" : "para comprobar";

  if (question.type === "choice") renderChoices(question);
  else renderBlankInput(question);

  submitButton.disabled = question.type === "choice";
  submitButton.innerHTML = `Comprobar respuesta <span aria-hidden="true">↗</span>`;
  submitButton.setAttribute("aria-label", "Comprobar respuesta");
  if (question.type === "blank") answerArea.querySelector("input")?.focus({ preventScroll: true });
}

function renderChoices(question) {
  question.choices.forEach((choice, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "answer-option";
    button.dataset.choice = choice.text;
    button.setAttribute("aria-pressed", "false");
    button.innerHTML = `<span class="option-key">${index + 1}</span><span>${escapeHtml(choice.text)}</span>`;
    button.addEventListener("click", () => selectChoice(button, choice.text));
    answerArea.append(button);
  });
}

function renderBlankInput(question) {
  const wrapper = document.createElement("div");
  wrapper.className = "answer-input-wrap";
  const hasMultipleBlanks = (question.prompt.match(/___/g) ?? []).length > 1;
  const hint = hasMultipleBlanks ? "Escribe las respuestas en orden, separadas por un espacio." : "Las contracciones también cuentan.";
  wrapper.innerHTML = `<input class="answer-input" id="answer-input" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Escribe tu respuesta aquí…" aria-label="Tu respuesta" /><div class="answer-input-hint"><span>${hint}</span><span>Ej.: don't, isn't</span></div>`;
  answerArea.append(wrapper);
  const input = wrapper.querySelector("input");
  input.addEventListener("input", () => { submitButton.disabled = !input.value.trim(); });
}

function selectChoice(button, answer) {
  if (state.answered) return;
  state.selected = answer;
  answerArea.querySelectorAll(".answer-option").forEach((option) => {
    option.classList.toggle("is-selected", option === button);
    option.setAttribute("aria-pressed", String(option === button));
  });
  submitButton.disabled = false;
}

function submitAnswer() {
  if (state.answered) {
    advanceQuestion();
    return;
  }

  const question = currentQuestion();
  const input = answerArea.querySelector("input");
  const answer = question.type === "blank" ? input?.value.trim() : state.selected;
  if (!answer || !answer.trim()) return;

  state.answered = true;
  const correct = isCorrectAnswer(question, answer);
  if (!state.reviewMode) {
    stats[question.topic].answered += 1;
    if (correct) {
      stats[question.topic].correct += 1;
      state.score += 1;
      state.streak += 1;
      state.bestStreak = Math.max(state.bestStreak, state.streak);
    } else {
      state.streak = 0;
      state.misses.set(question.id, question);
    }
    updateStats();
  } else if (correct) {
    state.misses.delete(question.id);
    updateStats();
  }

  state.history.unshift({ question, answer, correct });
  state.history = state.history.slice(0, 6);
  renderRecentAnswers();
  showFeedback(question, answer, correct);
  if (question.type === "choice") {
    answerArea.querySelectorAll(".answer-option").forEach((button) => {
      button.disabled = true;
      const option = question.choices.find((item) => item.text === button.dataset.choice);
      if (normalizeAnswer(option.text) === normalizeAnswer(question.answer)) button.classList.add("is-correct");
      else if (normalizeAnswer(option.text) === normalizeAnswer(answer)) button.classList.add("is-wrong");
    });
  } else {
    input.disabled = true;
  }

  submitButton.disabled = false;
  submitButton.innerHTML = `${state.index === (state.reviewMode ? state.reviewQueue : state.deck).length - 1 ? "Terminar" : "Siguiente pregunta"} <span aria-hidden="true">→</span>`;
  submitButton.setAttribute("aria-label", "Avanzar a la siguiente pregunta");
  keyboardHint.textContent = "para continuar";
  submitButton.focus({ preventScroll: true });
}

function showFeedback(question, userAnswer, correct) {
  const explanation = getFriendlyExplanation(question);
  const rationale = explanation.distractors.length
    ? `<div class="feedback-why"><strong>¿Y las otras opciones?</strong><ul>${explanation.distractors.map((option) => `<li><em>${escapeHtml(option.text)}</em>: ${escapeHtml(option.reason)}</li>`).join("")}</ul></div>`
    : `<div class="feedback-why"><strong>Un truquito para recordar</strong>${escapeHtml(explanation.reminder)}</div>`;
  const heading = correct ? "¡Muy bien!" : "¡Uy, casi! Vas pillando el truco.";
  const given = correct ? "" : `<span>Tu respuesta: <strong>${escapeHtml(userAnswer)}</strong> · </span>`;
  feedback.className = `feedback ${correct ? "correct" : "incorrect"}`;
  feedback.innerHTML = `<div class="feedback-heading"><span aria-hidden="true">${correct ? "✓" : "↗"}</span>${heading}</div><p class="feedback-answer">${given}La respuesta es: <strong>${escapeHtml(question.answer)}</strong></p><p class="feedback-context">La pista <strong>“${escapeHtml(question.context)}”</strong> quiere decir <strong>“${escapeHtml(explanation.context)}”</strong>. ${escapeHtml(explanation.hint)}</p><p class="feedback-rule"><strong>La idea:</strong> ${escapeHtml(explanation.rule)}</p>${rationale}`;
  feedback.hidden = false;
  feedback.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function advanceQuestion() {
  state.index += 1;
  state.selected = null;
  state.answered = false;
  if (state.reviewMode && state.index >= state.reviewQueue.length) {
    state.reviewMode = false;
    state.reviewQueue = null;
    state.index = state.resumeIndex;
    renderQuestion();
    return;
  }
  renderQuestion();
}

function renderCompletion() {
  closeGlossaryPopover();
  const isReview = state.reviewMode;
  updatePracticeTime();
  state.completed = true;
  const total = state.deck.length;
  const accuracy = state.score && total ? Math.round((state.score / total) * 100) : 0;
  questionCount.innerHTML = isReview ? "REPASO COMPLETADO" : "SESIÓN COMPLETADA";
  questionKind.textContent = isReview ? "BUEN TRABAJO" : "FIN DE LA SESIÓN";
  progressTrack.setAttribute("aria-valuemax", String(total));
  progressTrack.setAttribute("aria-valuenow", String(total));
  progressFill.style.width = "100%";
  topicChip.innerHTML = '<span class="chip-dot"></span>Un paso más cerca';
  promptLabel.textContent = isReview ? "LO HAS HECHO" : "¡ESO ES TODO POR AHORA!";
  questionPrompt.textContent = isReview
    ? "Cada error repasado es una regla que recordarás mejor."
    : `Has respondido ${state.score} de ${total} preguntas correctamente.`;
  inspirationNote.hidden = true;
  contextHint.querySelector("span:last-child").textContent = isReview
    ? state.misses.size ? `Quedan ${state.misses.size} por repasar.` : "¡Has repasado todos tus errores!"
    : state.misses.size ? `${accuracy}% de aciertos · ¿Repasamos las preguntas que fallaste?` : `${accuracy}% de aciertos · ¡Sesión impecable!`;
  answerArea.replaceChildren();
  feedback.hidden = true;
  submitButton.disabled = true;
  submitButton.innerHTML = `Empezar otra sesión <span aria-hidden="true">↗</span>`;
  submitButton.disabled = false;
  keyboardHint.textContent = "para volver a empezar";
  restartButton.disabled = false;
}

function renderRecentAnswers() {
  recentAnswerList.innerHTML = state.history.length ? state.history.map(({ question, answer, correct }, index) => {
    const topic = topicDetails.find((item) => item.id === question.topic);
    const code = {
      "present-simple": "PS",
      "present-continuous": "PC",
      "to-be": "BE",
      "past-continuous": "PAST",
    }[question.topic];
    const result = correct ? "correcta" : "incorrecta";
    return `<button class="recent-answer-badge ${correct ? "is-correct" : "is-incorrect"}" type="button" data-history-index="${index}" title="${escapeHtml(topic.short)} · ${result}" aria-label="${correct ? "Correcta" : "Incorrecta"}, ${escapeHtml(topic.short)}: ${escapeHtml(question.prompt)}">${correct ? "✓" : "✗"} ${code}</button>`;
  }).join("") : '<span class="recent-answer-empty">Responde una pregunta para verla aquí.</span>';
  recentAnswerList.querySelectorAll(".recent-answer-badge").forEach((button) => {
    button.addEventListener("click", () => {
      const { question, answer, correct } = state.history[Number(button.dataset.historyIndex)];
      const topic = topicDetails.find((item) => item.id === question.topic);
      recentAnswerDetail.textContent = `${correct ? "Correcta" : "Para repasar"} · ${topic.short}\n${question.prompt.replace(/___/g, "_____ ")}\nTu respuesta: ${answer} · Esperada: ${question.answer}`;
      recentAnswerDetail.hidden = false;
    });
  });
}

function updatePracticeTime() {
  if (state.completed) return;
  const elapsed = Math.max(0, Math.floor((Date.now() - state.startedAt) / 1000));
  const seconds = String(elapsed % 60).padStart(2, "0");
  const minutes = Math.floor(elapsed / 60);
  practiceTimeValue.textContent = minutes >= 60
    ? `${Math.floor(minutes / 60)}:${String(minutes % 60).padStart(2, "0")}:${seconds}`
    : `${String(minutes).padStart(2, "0")}:${seconds}`;
}

function updateStats() {
  const attempted = Object.values(stats).reduce((sum, item) => sum + item.answered, 0);
  const totalCorrect = Object.values(stats).reduce((sum, item) => sum + item.correct, 0);
  const activeTopics = Object.values(stats).filter((item) => item.answered > 0).length;
  const goal = Math.min(20, state.deck.length || 20);
  scoreValue.innerHTML = `${state.score}<span> / ${attempted}</span>`;
  streakValue.textContent = String(state.streak);
  bestStreakValue.textContent = String(state.bestStreak);
  sessionGoalCount.textContent = `${Math.min(attempted, goal)} / ${goal}`;
  sessionGoalTrack.setAttribute("aria-valuemax", String(goal));
  sessionGoalTrack.setAttribute("aria-valuenow", String(Math.min(attempted, goal)));
  sessionGoalFill.style.width = `${Math.min(100, (attempted / goal) * 100)}%`;
  accuracyValue.textContent = attempted ? `${Math.round((totalCorrect / attempted) * 100)}%` : "—";
  topicsDone.textContent = `${activeTopics} / 4`;
  topicList.innerHTML = topicDetails.map((topic) => {
    const item = stats[topic.id];
    const percentage = item.answered ? Math.round((item.correct / item.answered) * 100) : 0;
    const selected = topicSelect.value === topic.id;
    return `<div class="topic-progress-item"><button class="topic-progress-filter" type="button" data-topic="${topic.id}" aria-pressed="${selected}" aria-label="Filtrar por ${escapeHtml(topic.name)}; ${item.correct} de ${item.answered}, ${percentage}% de aciertos"><span class="topic-progress-name" title="${escapeHtml(topic.name)}">${escapeHtml(topic.short)}</span><span class="topic-progress-value">${item.correct}/${item.answered} · ${percentage}%</span><span class="sr-only">Filtrar este tema</span></button><div class="topic-progress-bar"><span style="width:${percentage}%; background:${topic.color}"></span></div></div>`;
  }).join("");
  topicList.querySelectorAll(".topic-progress-filter").forEach((button) => {
    button.addEventListener("click", () => {
      topicSelect.value = button.dataset.topic;
      resetQuiz();
    });
  });
  renderRecentAnswers();
  updatePracticeTime();
  const count = state.misses.size;
  reviewCount.textContent = count ? `${count} ${count === 1 ? "pregunta" : "preguntas"} para repasar` : "Aún no hay preguntas para repasar.";
  reviewButton.disabled = count === 0 || state.reviewMode;
}

function startReview() {
  const missed = [...state.misses.values()];
  if (!missed.length) return;
  state.resumeIndex = Math.min(state.index + (state.answered ? 1 : 0), state.deck.length);
  state.reviewQueue = shuffle(missed);
  state.reviewMode = true;
  state.index = 0;
  updateStats();
  renderQuestion();
}

function selectByNumber(number) {
  const choices = answerArea.querySelectorAll(".answer-option");
  const button = choices[number - 1];
  if (button && !state.answered) selectChoice(button, button.dataset.choice);
}

topicSelect.addEventListener("change", resetQuiz);
typeSelect.addEventListener("change", resetQuiz);
restartButton.addEventListener("click", resetQuiz);
reviewButton.addEventListener("click", startReview);
submitButton.addEventListener("click", () => {
  if (state.completed) resetQuiz();
  else submitAnswer();
});

glossaryToggle.addEventListener("change", () => {
  state.glossaryEnabled = glossaryToggle.checked;
  closeGlossaryPopover();
  const question = currentQuestion();
  if (question) renderQuestionText(question);
});

const glossaryTriggerFrom = (target) => target?.closest?.(".glossary-term") ?? null;

document.addEventListener("pointerover", (event) => {
  if (event.pointerType !== "mouse") return;
  const trigger = glossaryTriggerFrom(event.target);
  if (trigger) showGlossaryPopover(trigger);
});

document.addEventListener("pointerout", (event) => {
  if (event.pointerType !== "mouse" || glossaryPinned) return;
  const trigger = glossaryTriggerFrom(event.target);
  if (trigger && activeGlossaryTrigger === trigger && glossaryTriggerFrom(event.relatedTarget) !== trigger) {
    closeGlossaryPopover();
  }
});

document.addEventListener("focusin", (event) => {
  const trigger = glossaryTriggerFrom(event.target);
  if (trigger) showGlossaryPopover(trigger);
});

document.addEventListener("focusout", (event) => {
  const trigger = glossaryTriggerFrom(event.target);
  if (trigger && activeGlossaryTrigger === trigger && glossaryTriggerFrom(event.relatedTarget) !== trigger) {
    closeGlossaryPopover();
  }
});

document.addEventListener("click", (event) => {
  const trigger = glossaryTriggerFrom(event.target);
  if (trigger) {
    event.preventDefault();
    event.stopPropagation();
    if (activeGlossaryTrigger === trigger && glossaryPinned) closeGlossaryPopover();
    else showGlossaryPopover(trigger, true);
    return;
  }
  if (!event.target?.closest?.("#glossary-popover")) closeGlossaryPopover();
});

globalThis.window?.addEventListener("resize", positionGlossaryPopover);
globalThis.window?.addEventListener("scroll", positionGlossaryPopover, true);

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && activeGlossaryTrigger) {
    closeGlossaryPopover();
    return;
  }
  if (event.key === "Enter") {
    if (event.target instanceof HTMLSelectElement || event.target instanceof HTMLButtonElement) return;
    event.preventDefault();
    if (submitButton.disabled) return;
    if (state.completed) resetQuiz();
    else submitAnswer();
    return;
  }
  if (/^[1-4]$/.test(event.key) && !event.ctrlKey && !event.altKey && !event.metaKey) {
    if (event.target instanceof HTMLInputElement || event.target instanceof HTMLSelectElement || glossaryTriggerFrom(event.target)) return;
    selectByNumber(Number(event.key));
  }
});

const practiceTimer = setInterval(updatePracticeTime, 1000);
practiceTimer.unref?.();

resetQuiz();