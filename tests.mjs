import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { isCorrectAnswer, normalizeAnswer, questionBank, topicDetails } from "./questions.mjs";
import { getFriendlyExplanation } from "./explanations.mjs";

assert.equal(questionBank.length, 128);
assert.equal(new Set(questionBank.map((question) => question.id)).size, 128);

for (const topic of topicDetails) {
  const questions = questionBank.filter((question) => question.topic === topic.id);
  assert.equal(questions.length, 32, `${topic.id} should have 32 questions`);
  assert.equal(questions.filter((question) => question.type === "choice").length, 16);
  assert.equal(questions.filter((question) => question.type === "blank").length, 16);
}

const inspiredQuestions = questionBank.filter((question) => question.inspiration);
assert.equal(inspiredQuestions.length, 11);
assert.ok(inspiredQuestions.every(({ inspiration }) => inspiration.text
  && inspiration.credit));
assert.ok(inspiredQuestions.every(({ inspiration }) => !/(?:textual|no oficial|original|versi[oó]n|guiño|diálogo)/i.test(inspiration.credit)), "inspiration credits should not explain whether a phrase is a quotation");
assert.equal(inspiredQuestions.filter(({ inspiration }) => inspiration.credit.startsWith("NANA ·")).length, 3);
for (const name of ["Alejandra Pizarnik", "Sor Juana", "Hypatia", "Mary Wollstonecraft", "Simone de Beauvoir", "Chobits"]) {
  assert.ok(inspiredQuestions.some(({ inspiration }) => inspiration.credit.includes(name)), `missing credit for ${name}`);
}

const page = await readFile(new URL("./index.html", import.meta.url), "utf8");
assert.doesNotMatch(page, /NanaStudy/i, "the page should not display or identify itself by the NanaStudy name");
assert.doesNotMatch(page, /(?:cita textual|no es un diálogo|no oficial|versiones libres al inglés|no cita textual)/i, "the page should not label the phrases as textual or non-textual");
const nanaSection = page.match(/<section class="nana-phrases" id="nana-phrases"[^>]*>([\s\S]*?)<\/section>/)?.[1];
assert.ok(nanaSection, "the NANA phrase section should exist");
assert.equal([...nanaSection.matchAll(/<blockquote class="nana-phrase"(?:\s+[^>]*)?>/g)].length, 11);
assert.match(nanaSection, /Even now, I still don't understand/);
assert.match(nanaSection, /As long as you keep getting back up, you've won/);
assert.match(nanaSection, /— Nana Osaki/);
assert.match(nanaSection, /— Nana Komatsu \(Hachi\)/);
assert.match(page, /id="nana-phrase-track"/);
assert.match(page, /id="nana-next"/);
assert.match(page, /id="nana-pause"/);
assert.doesNotMatch(page, /class="topbar-link"/);
assert.doesNotMatch(page, /Inglés, pasito/);
assert.match(page, /Meta de sesión/);
assert.match(page, /ÚLTIMAS RESPUESTAS/);
assert.match(page, /<details class="quick-rule">/);
assert.match(page, /id="glossary-toggle"[^>]*checked/);
assert.match(page, /id="glossary-popover"[^>]*role="tooltip"/);
assert.doesNotMatch(page, /class="hint-icon"/);
assert.doesNotMatch(nanaSection, /<(?:p|h[1-6]|cite)\b/, "the NANA section should contain only phrases");

for (const question of questionBank) {
  assert.ok(question.context && question.rule && question.trap, `${question.id} needs a context, rule, and pitfall`);
  assert.ok(question.glossary?.length, `${question.id} needs a context glossary entry`);
  for (const entry of question.glossary) {
    assert.ok(entry.phrase && entry.meaning, `${question.id} glossary entries need a phrase and Spanish meaning`);
    assert.ok(question.prompt.includes(entry.phrase), `${question.id} glossary phrase must occur in its test sentence`);
  }
  assert.ok(isCorrectAnswer(question, question.answer), `${question.id} should accept its expected answer`);
  const explanation = getFriendlyExplanation(question);
  assert.ok(explanation.context && explanation.rule.startsWith("La pista"), `${question.id} needs a simple Spanish explanation`);
  assert.ok(explanation.hint.length > 30, `${question.id} needs a clear clue before answering`);
  assert.notEqual(explanation.context, "mira la pista de tiempo", `${question.id} needs its time clue translated`);
  if (question.type === "choice") {
    assert.equal(question.choices.length, 4);
    assert.equal(question.choices.filter((choice) => normalizeAnswer(choice.text) === normalizeAnswer(question.answer)).length, 1);
    assert.ok(question.choices.filter((choice) => normalizeAnswer(choice.text) !== normalizeAnswer(question.answer)).every((choice) => choice.why));
    assert.equal(explanation.distractors.length, 3, `${question.id} should explain every incorrect option`);
    assert.ok(explanation.distractors.every((choice) => choice.reason.length > 30 && !question.choices.find((item) => item.text === choice.text).why.includes(choice.reason)));
  } else {
    assert.ok(isCorrectAnswer(question, question.answer.replace(" / ", " ")), `${question.id} should accept answers without slash separators`);
    assert.ok(explanation.reminder.startsWith("Recuerda:"), `${question.id} needs a friendly memory tip`);
  }
}

const affirmativeBeDistractor = getFriendlyExplanation(questionBank.find((question) => question.id === "ps-13"))
  .distractors.find((choice) => choice.text === "are study");
assert.match(affirmativeBeDistractor.reason, /no lo ponemos delante del verbo/);
assert.doesNotMatch(affirmativeBeDistractor.reason, /Para negar/);
const pastSubjectMismatch = getFriendlyExplanation(questionBank.find((question) => question.id === "past-03"))
  .distractors.find((choice) => choice.text === "were studying");
assert.match(pastSubjectMismatch.reason, /I\/he\/she\/it .*usa was/);

for (const [id, answer] of [
  ["ps-08", "do not watch"],
  ["pc-08", "is not coming"],
  ["be-02", "are not"],
  ["be-08", "I am not"],
  ["past-04", "were not sleeping"],
]) {
  assert.ok(isCorrectAnswer(questionBank.find((question) => question.id === id), answer), `${id} should accept ${answer}`);
}
assert.ok(!isCorrectAnswer(questionBank.find((question) => question.id === "ps-03"), "doesn\u0027t drinks"));

class FakeElement {
  constructor(tagName = "div") {
    this.tagName = tagName.toUpperCase();
    this.children = [];
    this.listeners = {};
    this.attributes = {};
    this.dataset = {};
    this.style = {};
    this.className = "";
    this.disabled = false;
    this.hidden = false;
    this.checked = false;
    this.value = "";
    this.textContent = "";
    this._innerHTML = "";
    this.classList = {
      add: (name) => this.toggleClass(name, true),
      toggle: (name, force) => this.toggleClass(name, force),
    };
  }

  set innerHTML(value) {
    this._innerHTML = value;
    if (value.includes('id="answer-input"')) this.children = [new FakeInput()];
    else if (this.tagName === "DIV") {
      this.children = [...value.matchAll(/<button\b([^>]*)>([\s\S]*?)<\/button>/g)].map(([, attributes, contents]) => {
        const attribute = (name) => attributes.match(new RegExp(`${name}="([^"]*)"`))?.[1] ?? "";
        const button = new FakeButton();
        button.className = attribute("class");
        button.dataset.topic = attribute("data-topic");
        button.dataset.historyIndex = attribute("data-history-index");
        button.dataset.glossaryIndex = attribute("data-glossary-index");
        button.attributes["aria-pressed"] = attribute("aria-pressed");
        button.textContent = contents.replace(/<[^>]*>/g, "");
        return button;
      });
    }
  }

  get innerHTML() { return this._innerHTML; }
  append(child) { this.children.push(child); }
  replaceChildren(...children) { this.children = children; }
  addEventListener(type, listener) { (this.listeners[type] ??= []).push(listener); }
  dispatch(type, event = {}) { for (const listener of this.listeners[type] ?? []) listener({ target: this, ...event }); }
  click() { this.dispatch("click"); }
  focus() {}
  scrollIntoView() {}
  setAttribute(name, value) { this.attributes[name] = value; }
  closest(selector) {
    if (selector === ".glossary-term" && this.className.split(/\s+/).includes("glossary-term")) return this;
    if (selector === "#glossary-popover" && this.id === "glossary-popover") return this;
    return null;
  }
  getBoundingClientRect() { return this.rect ?? { left: 20, top: 40, right: 50, bottom: 60, width: 30, height: 20 }; }

  toggleClass(name, force) {
    const names = new Set(this.className.split(/\s+/).filter(Boolean));
    if (force) names.add(name);
    else names.delete(name);
    this.className = [...names].join(" ");
  }

  querySelector(selector) {
    if (selector === "span:last-child" && this.lastSpan) return this.lastSpan;
    return this.querySelectorAll(selector)[0] ?? null;
  }

  querySelectorAll(selector) {
    const matches = [];
    const visit = (element) => {
      for (const child of element.children) {
        if (selector === "input" && child instanceof FakeInput) matches.push(child);
        if (selector === ".answer-option" && child.className.split(/\s+/).includes("answer-option")) matches.push(child);
        if (selector === ".nana-phrase" && child.className.split(/\s+/).includes("nana-phrase")) matches.push(child);
        if (selector === ".topic-progress-filter" && child.className.split(/\s+/).includes("topic-progress-filter")) matches.push(child);
        if (selector === ".recent-answer-badge" && child.className.split(/\s+/).includes("recent-answer-badge")) matches.push(child);
        if (selector === ".glossary-term" && child.className.split(/\s+/).includes("glossary-term")) matches.push(child);
        visit(child);
      }
    };
    visit(this);
    return matches;
  }
}

class FakeInput extends FakeElement {
  constructor() { super("input"); }
}
class FakeSelect extends FakeElement {
  constructor() { super("select"); }
}
class FakeButton extends FakeElement {
  constructor() { super("button"); }
}

globalThis.HTMLInputElement = FakeInput;
globalThis.HTMLSelectElement = FakeSelect;
globalThis.HTMLButtonElement = FakeButton;

const selectors = [
  "topic-select", "type-select", "question-count", "question-kind", "progress-track", "progress-fill",
  "topic-chip", "glossary-toggle", "glossary-popover", "prompt-label", "question-prompt", "inspiration-note", "inspiration-text", "inspiration-credit",
  "context-hint", "nana-phrase-track", "nana-phrase-status", "nana-previous", "nana-next", "nana-pause",
  "answer-area", "feedback",
  "submit-button", "keyboard-hint", "restart-button", "review-button", "score-value", "streak-value",
  "best-streak-value", "practice-time-value", "session-goal-count", "session-goal-track", "session-goal-fill",
  "accuracy-value", "topics-done", "topic-list", "recent-answer-list", "recent-answer-detail", "quick-rule-content", "review-count",
];
const elementFor = (id) => {
  if (id === "topic-select" || id === "type-select") return new FakeSelect();
  if (id === "glossary-toggle") return new FakeInput();
  if (["submit-button", "restart-button", "review-button", "nana-previous", "nana-next", "nana-pause"].includes(id)) return new FakeButton();
  const element = new FakeElement();
  element.id = id;
  if (id === "glossary-popover") {
    element.offsetWidth = 220;
    element.offsetHeight = 80;
    element.hidden = true;
  }
  return element;
};
const elements = new Map(selectors.map((id) => [`#${id}`, elementFor(id)]));
elements.get("#topic-select").value = "mixed";
elements.get("#type-select").value = "both";
elements.get("#glossary-toggle").checked = true;
elements.get("#context-hint").lastSpan = new FakeElement("span");
elements.get("#nana-phrase-track").children = Array.from({ length: 11 }, () => {
  const slide = new FakeElement("blockquote");
  slide.className = "nana-phrase";
  return slide;
});
const nanaPhraseStatus = elements.get("#nana-phrase-status");
const documentListeners = {};
const windowListeners = {};
globalThis.window = {
  innerWidth: 390,
  innerHeight: 760,
  addEventListener: (type, listener) => { (windowListeners[type] ??= []).push(listener); },
};
globalThis.document = {
  querySelector: (selector) => elements.get(selector),
  createElement: (tagName) => tagName === "button" ? new FakeButton() : tagName === "input" ? new FakeInput() : new FakeElement(tagName),
  addEventListener: (type, listener) => { (documentListeners[type] ??= []).push(listener); },
  dispatch: (type, event) => { for (const listener of documentListeners[type] ?? []) listener(event); },
};

await import("./app.mjs");

assert.match(elements.get("#question-count").innerHTML, /PREGUNTA 01 <span>\/ 128<\/span>/);
assert.equal(elements.get("#progress-track").attributes["aria-valuemax"], "128");

const nanaPhraseSlides = elements.get("#nana-phrase-track").children;
assert.equal(nanaPhraseStatus.textContent, "1 / 11");
elements.get("#nana-next").click();
assert.equal(nanaPhraseStatus.textContent, "2 / 11");
assert.equal(nanaPhraseSlides[0].attributes["aria-hidden"], "true");
assert.equal(nanaPhraseSlides[1].attributes["aria-hidden"], "false");
elements.get("#nana-previous").click();
assert.equal(nanaPhraseStatus.textContent, "1 / 11");
elements.get("#nana-pause").click();
assert.equal(elements.get("#nana-pause").textContent, "Reanudar");
assert.equal(elements.get("#session-goal-count").textContent, "0 / 20");
assert.equal(elements.get("#session-goal-track").attributes["aria-valuenow"], "0");
assert.equal(elements.get("#session-goal-fill").style.width, "0%");
assert.equal(elements.get("#best-streak-value").textContent, "0");
assert.match(elements.get("#practice-time-value").textContent, /^\d{2}:\d{2}$/);
assert.match(elements.get("#quick-rule-content").innerHTML, /Fórmula:[\s\S]*Ejemplo:/);
assert.equal(elements.get("#topic-list").querySelectorAll(".topic-progress-filter").length, 4);
elements.get("#topic-list").querySelectorAll(".topic-progress-filter").find((button) => button.dataset.topic === "present-continuous").click();
assert.equal(elements.get("#topic-select").value, "present-continuous", "topic mastery buttons should filter the quiz");
assert.equal(elements.get("#session-goal-count").textContent, "0 / 20", "the session goal should remain capped at 20 questions");

const topicSelect = elements.get("#topic-select");
const typeSelect = elements.get("#type-select");
const questionPrompt = elements.get("#question-prompt");
const inspirationNote = elements.get("#inspiration-note");
const inspirationText = elements.get("#inspiration-text");
const inspirationCredit = elements.get("#inspiration-credit");
const submitButton = elements.get("#submit-button");
const reviewButton = elements.get("#review-button");
const answerArea = elements.get("#answer-area");
const escapeHtml = (value) => value.replace(/[&<>"']/g, (character) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
})[character]);
const activeQuestion = () => questionBank.find((question) => question.topic === topicSelect.value
  && question.type === typeSelect.value
  && questionPrompt.innerHTML.replace(/<button class="glossary-term"[^>]*>(.*?)<\/button>/g, "$1")
    === escapeHtml(question.prompt).replace(/___/g, '<span class="blank-mark">___</span>'));

topicSelect.value = "present-simple";
topicSelect.dispatch("change");
typeSelect.value = "choice";
typeSelect.dispatch("change");

let question = activeQuestion();
assert.ok(question, "a multiple-choice question should render");
assert.match(elements.get("#context-hint").lastSpan.innerHTML, /PISTA/);
assert.doesNotMatch(elements.get("#context-hint").lastSpan.innerHTML, /class="glossary-term"|aria-describedby="glossary-popover"/);
assert.match(elements.get("#context-hint").lastSpan.innerHTML, /rutina|repite|verdad/);
const glossaryToggle = elements.get("#glossary-toggle");
const glossaryPopover = elements.get("#glossary-popover");
assert.equal(glossaryToggle.checked, true);
const glossaryTrigger = new FakeButton();
glossaryTrigger.className = "glossary-term";
glossaryTrigger.dataset.glossaryIndex = "0";
glossaryTrigger.rect = { left: 365, top: 3, right: 389, bottom: 23, width: 24, height: 20 };
document.dispatch("pointerover", { target: glossaryTrigger, pointerType: "mouse" });
assert.equal(glossaryPopover.hidden, false, "hovering a glossary term should open its definition");
document.dispatch("pointerout", { target: glossaryTrigger, relatedTarget: new FakeElement(), pointerType: "mouse" });
assert.equal(glossaryPopover.hidden, true, "moving the pointer away should close an unpinned definition");
document.dispatch("click", {
  target: glossaryTrigger,
  preventDefault() {},
  stopPropagation() {},
});
assert.equal(glossaryPopover.hidden, false, "tapping a glossary term should open its definition");
assert.match(glossaryPopover.innerHTML, new RegExp(question.glossary[0].meaning));
assert.equal(submitButton.disabled, true, "opening a glossary term should not select an answer");
assert.ok(Number.parseFloat(glossaryPopover.style.left) >= 12);
assert.ok(Number.parseFloat(glossaryPopover.style.left) + glossaryPopover.offsetWidth <= window.innerWidth - 12);
assert.ok(Number.parseFloat(glossaryPopover.style.top) >= 12);
assert.ok(Number.parseFloat(glossaryPopover.style.top) + glossaryPopover.offsetHeight <= window.innerHeight - 12);
document.dispatch("click", { target: new FakeElement() });
assert.equal(glossaryPopover.hidden, true, "clicking outside should close the definition");
document.dispatch("focusin", { target: glossaryTrigger });
assert.equal(glossaryPopover.hidden, false, "keyboard focus should open the definition");
document.dispatch("keydown", { key: "Escape", target: glossaryTrigger });
assert.equal(glossaryPopover.hidden, true, "Escape should close the definition");
glossaryTrigger.rect = { left: 180, top: 740, right: 210, bottom: 760, width: 30, height: 20 };
document.dispatch("click", { target: glossaryTrigger, preventDefault() {}, stopPropagation() {} });
assert.ok(Number.parseFloat(glossaryPopover.style.top) + glossaryPopover.offsetHeight <= window.innerHeight - 12, "the definition should stay above the bottom screen edge");
document.dispatch("click", { target: new FakeElement() });
glossaryToggle.checked = false;
glossaryToggle.dispatch("change");
assert.doesNotMatch(questionPrompt.innerHTML, /class="glossary-term"/);
assert.doesNotMatch(elements.get("#context-hint").lastSpan.innerHTML, /class="glossary-term"/);
glossaryToggle.checked = true;
glossaryToggle.dispatch("change");
assert.equal(inspirationNote.hidden, !question.inspiration);
if (question.inspiration) {
  assert.equal(inspirationText.textContent, question.inspiration.text);
  assert.equal(inspirationCredit.textContent, question.inspiration.credit);
}
const correctOption = answerArea.querySelectorAll(".answer-option").find((option) => option.dataset.choice === question.answer);
correctOption.click();
submitButton.click();
assert.match(elements.get("#feedback").innerHTML, /¡Muy bien!/);
assert.match(elements.get("#feedback").innerHTML, /La pista/);
assert.match(elements.get("#feedback").innerHTML, /quiere decir/);
assert.ok(!elements.get("#feedback").innerHTML.includes(question.rule), "feedback should not show the technical English rule verbatim");
assert.match(elements.get("#score-value").innerHTML, /^1<span> \/ 1<\/span>/);
assert.equal(elements.get("#best-streak-value").textContent, "1");
assert.equal(elements.get("#session-goal-count").textContent, "1 / 16");
assert.match(elements.get("#quick-rule-content").innerHTML, /Sujeto \+ verbo base/);
assert.match(elements.get("#topic-list").innerHTML, /1\/1 · 100%/);
assert.equal(elements.get("#recent-answer-list").querySelectorAll(".recent-answer-badge").length, 1);
elements.get("#recent-answer-list").querySelectorAll(".recent-answer-badge")[0].click();
assert.equal(elements.get("#recent-answer-detail").hidden, false);
assert.match(elements.get("#recent-answer-detail").textContent, /Tu respuesta:/);

document.dispatch("click", { target: glossaryTrigger, preventDefault() {}, stopPropagation() {} });
assert.equal(glossaryPopover.hidden, false);
submitButton.click();
assert.equal(glossaryPopover.hidden, true, "changing questions should close any open definition");
question = activeQuestion();
const wrongOption = answerArea.querySelectorAll(".answer-option").find((option) => option.dataset.choice !== question.answer);
wrongOption.click();
submitButton.click();
assert.match(elements.get("#feedback").innerHTML, /¿Y las otras opciones\?/);
assert.ok(!elements.get("#feedback").innerHTML.includes(wrongOption.dataset.choice === question.answer ? "" : question.choices.find((choice) => choice.text === wrongOption.dataset.choice).why), "feedback should explain distractors in Spanish, not reuse their English notes");
assert.equal(elements.get("#review-count").textContent, "1 pregunta para repasar");
assert.equal(elements.get("#recent-answer-list").querySelectorAll(".recent-answer-badge").length, 2);
assert.equal(elements.get("#best-streak-value").textContent, "1", "an incorrect answer should not lower the session record");
reviewButton.click();
assert.match(elements.get("#question-count").innerHTML, /REPASO 01/);
question = activeQuestion();
answerArea.querySelectorAll(".answer-option").find((option) => option.dataset.choice === question.answer).click();
submitButton.click();
submitButton.click();
assert.match(elements.get("#question-count").innerHTML, /PREGUNTA 03/);
assert.match(elements.get("#score-value").innerHTML, /^1<span> \/ 2<\/span>/);
assert.equal(reviewButton.disabled, true);

topicSelect.value = "present-continuous";
topicSelect.dispatch("change");
typeSelect.value = "blank";
typeSelect.dispatch("change");
question = activeQuestion();
assert.ok(question, "a fill-in question should render");
const answerInput = answerArea.querySelector("input");
answerInput.value = question.answer;
answerInput.dispatch("input");
document.dispatch("keydown", { key: "Enter", target: answerInput, preventDefault() {} });
assert.match(elements.get("#feedback").innerHTML, /¡Muy bien!/);

const originalRandom = Math.random;
Math.random = () => 0.999999;
topicSelect.value = "present-simple";
topicSelect.dispatch("change");
typeSelect.value = "blank";
typeSelect.dispatch("change");
Math.random = originalRandom;
question = activeQuestion();
assert.equal(question.id, "ps-02", "the vocabulary regression should use a prompt containing its glossary phrase");
assert.match(questionPrompt.innerHTML, /class="glossary-term"/, "the prompt sentence should contain the interactive vocabulary");
assert.doesNotMatch(elements.get("#context-hint").lastSpan.innerHTML, /class="glossary-term"/, "the hint should not contain interactive vocabulary");
const promptGlossaryTrigger = questionPrompt.querySelectorAll(".glossary-term")[0];
assert.ok(promptGlossaryTrigger, "the glossary term should be rendered inside the question prompt");
document.dispatch("click", { target: promptGlossaryTrigger, preventDefault() {}, stopPropagation() {} });
assert.equal(glossaryPopover.hidden, false, "tapping the prompt vocabulary should open its definition");
assert.match(glossaryPopover.innerHTML, new RegExp(question.glossary[0].meaning));

console.log("PASS: 128-question bank, prompt vocabulary, clearer context clues, 11-slide NANA carousel, inspiration notes, strict answer validation, scoring, feedback, review/resume, fill-in, and Enter shortcut.");