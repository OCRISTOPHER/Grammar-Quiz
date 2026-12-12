import { normalizeAnswer } from "./questions.mjs";

const contextTranslations = {
  "every weekday": "todos los días entre semana",
  "on Sundays": "los domingos",
  usually: "normalmente",
  "every morning": "todas las mañanas",
  "scientific fact": "un dato que siempre es verdad",
  "twice a week": "dos veces por semana",
  often: "a menudo",
  "at the weekend": "los fines de semana",
  always: "siempre",
  never: "nunca",
  "in general": "en general",
  "every winter": "cada invierno",
  "on Mondays": "los lunes",
  "every year": "todos los años",
  "most evenings": "casi todas las tardes",
  "right now": "justo ahora",
  "at the moment": "en este momento",
  "this week": "esta semana",
  "tomorrow evening": "mañana por la tarde",
  "Look!": "¡Mira!",
  "these days": "últimamente",
  "at present": "en este momento",
  "this afternoon": "esta tarde",
  currently: "actualmente",
  "next Friday": "el próximo viernes",
  "this month": "este mes",
  tonight: "esta noche",
  "this evening": "esta tarde-noche",
  introductions: "al presentarte",
  "in the photo": "en la foto",
  "at 9 a.m.": "a las nueve de la mañana",
  "at the office": "en la oficina",
  "every afternoon": "todas las tardes",
  "meeting someone": "al conocer a alguien",
  "on weekdays": "los días entre semana",
  "at this school": "en esta escuela",
  "on the map": "en el mapa",
  "after work": "después del trabajo",
  "at the airport": "en el aeropuerto",
  "yesterday at 8 PM": "ayer a las ocho de la noche",
  "at noon yesterday": "ayer al mediodía",
  "while I was studying": "mientras yo estudiaba",
  "at 6 o'clock last night": "ayer a las seis de la tarde",
  "when the phone rang": "cuando sonó el teléfono",
  "at 10 PM last Saturday": "el sábado pasado a las diez de la noche",
  "at that moment": "en aquel momento",
  "when the storm began": "cuando empezó la tormenta",
  "while the guests arrived": "mientras llegaban las visitas",
  "at 7:30 this morning": "hoy a las siete y media de la mañana",
  "when the alarm sounded": "cuando sonó la alarma",
  "all afternoon yesterday": "toda la tarde de ayer",
  "when the door opened": "cuando se abrió la puerta",
  "at midnight": "a medianoche",
  "while the train was moving": "mientras el tren avanzaba",
  "when I called": "cuando llamé",
};

const presentPlans = new Set(["pc-04", "pc-08", "pc-11", "pc-14", "pc-16", "pc-20", "pc-27", "pc-30", "pc-32"]);
const auxiliaryPattern = /^(am|is|are|was|were|isn't|aren't|wasn't|weren't|don't|doesn't|didn't|do|does|did)\b/i;
const bePattern = /\b(am|is|are|was|were|isn't|aren't|wasn't|weren't|i'm)\b/i;
const doPattern = /\b(do|does|did|don't|doesn't|didn't)\b/i;
const ingPattern = /\b[a-z]+ing\b/i;

function normalized(value) {
  return normalizeAnswer(value).replace(/\b(i am)\b/g, "i'm");
}

function getFirstAuxiliary(value) {
  return normalized(value).match(auxiliaryPattern)?.[1]?.toLowerCase() ?? "";
}

function isThirdPersonForm(value) {
  return /(?:s|es|ies)$/.test(normalized(value)) && !/(?:ss|us|is)$/.test(normalized(value));
}

function subjectAgreementHint(question, option) {
  const wanted = getFirstAuxiliary(question.answer);
  const offered = getFirstAuxiliary(option);
  if (["am", "is", "are", "was", "were"].includes(wanted) && offered && offered !== wanted) {
    const forms = ["am", "is", "are"].includes(wanted)
      ? "I (yo) usa am; he/she/it (él, ella o una cosa) usa is; you/we/they (tú, nosotros o ellos) usan are."
      : "I/he/she/it (yo, él, ella o una cosa) usa was; you/we/they (tú, nosotros o ellos) usan were.";
    return `Aquí va «${wanted}», no «${offered}»: cada persona tiene su ayudante. ${forms}`;
  }
  return "";
}

function explainSimpleDistractor(question, option) {
  const value = normalized(option);
  const answer = normalized(question.answer);
  const agreement = subjectAgreementHint(question, option);
  if (agreement) return agreement;
  if (/^(he's|she's|it's)\b/.test(value) || bePattern.test(value)) {
    if (ingPattern.test(value)) return "La forma con «-ing» cuenta algo que pasa justo ahora; la pista habla de una costumbre o de algo que suele ser verdad.";
    if (/\b(?:not|n't)\b/.test(value)) return "«Am/is/are» significa ser o estar; para negar una acción como drink, usamos don't o doesn't.";
    return "Am/is/are significa ser o estar; no lo ponemos delante del verbo de una acción sencilla. Aquí basta el verbo de la rutina.";
  }
  if (doPattern.test(value)) {
    if (/\b(?:don't|doesn't|do not|does not)\s+\w+s\b/.test(value)) return "Después de don't o doesn't, el verbo va sencillito, sin otra «s»: «doesn't drink», no «doesn't drinks».";
    if (doPattern.test(answer)) return "El ayudante no combina con quién hace la acción: does va con he/she/it; do va con I/you/we/they.";
    if (question.prompt.includes("?")) return "Do/does ayuda para preguntar o negar; fíjate quién hace la acción y usa el que le corresponde.";
    return "Aquí contamos algo que pasa, no hacemos una pregunta ni una negación; por eso no hace falta poner do/does delante.";
  }
  if (ingPattern.test(value)) return "«-Ing» suele contar algo que está pasando ahora; esta frase habla de una rutina o un hecho general.";
  if (isThirdPersonForm(answer) && !isThirdPersonForm(value)) return "Como el sujeto es he, she o it (él, ella o una cosa), al verbo normalmente le añadimos «-s»: check → checks.";
  if (!isThirdPersonForm(answer) && isThirdPersonForm(value)) return "Esa «-s» se usa con he, she o it (él, ella o una cosa); con los demás sujetos, el verbo suele quedarse sencillo.";
  if (value.includes("es") && !answer.includes("es")) return "Aquí solo añadimos «-s» al verbo; no hace falta meter una «e» extra.";
  return "Esa forma no va con la pista de la frase. Para rutinas, usamos el verbo sencillo y solo añadimos «-s» con he, she o it.";
}

function explainContinuousDistractor(question, option) {
  const value = normalized(option);
  const agreement = subjectAgreementHint(question, option);
  if (doPattern.test(value)) {
    if (/will\s+\w+ing/.test(value)) return "Después de «will», el verbo va sencillo; para un plan ya organizado usamos am/is/are + verbo con «-ing».";
    if (/doesn't|don't|does not|do not/.test(value)) return "Don't/doesn't suele hablar de una costumbre; aquí contamos una acción de ahora o un plan concreto.";
    return "Do/does ayuda con rutinas, pero para una acción en marcha necesitamos am/is/are + verbo con «-ing».";
  }
  if (/\bwill\b/.test(value)) return "«Will» no va seguido de un verbo con «-ing»; aquí usamos am/is/are + «-ing» para el plan.";
  if (agreement) return agreement;
  if (bePattern.test(value) && !ingPattern.test(value)) return "Ya tenemos el ayudante am/is/are, ¡bien!, pero falta poner «-ing» al verbo para que la acción esté en marcha.";
  if (!ingPattern.test(value)) return "A esta acción le falta su ayudante am/is/are y el final «-ing»; juntos muestran que ocurre ahora o es un plan cercano.";
  return "La acción está en marcha o es un plan cercano: usamos am/is/are según quién la hace, y el otro verbo termina en «-ing».";
}

function explainBeDistractor(question, option) {
  const value = normalized(option);
  if (/^(he's|she's|it's)\s+is\b/.test(value)) return "«He's» ya quiere decir «he is»; añadir otro «is» repite la misma palabra.";
  if (/^(he's|she's|it's)\s+be\b/.test(value)) return "«He's» ya es la forma correcta de «he is»; después no necesitamos volver a poner «be».";
  if (doPattern.test(value)) return "Do/does es ayudante de verbos de acción; aquí el verbo es ser/estar: am, is o are.";
  if (/\bhas\b/.test(value)) return "«Has» quiere decir «tiene»; aquí decimos cómo es o dónde está alguien, así que usamos am/is/are.";
  const agreement = subjectAgreementHint(question, option);
  if (agreement) return agreement;
  return "Ser y estar se dicen con am, is o are. Elegimos uno según quién aparece en la frase; do/does no puede reemplazarlos.";
}

function explainPastDistractor(question, option) {
  const value = normalized(option);
  const agreement = subjectAgreementHint(question, option);
  if (doPattern.test(value)) return "Did/do ayuda a contar o preguntar por algo terminado; aquí queremos mostrar lo que estaba pasando en ese momento.";
  if (/\b(?:am|is|are)\b/.test(value)) return "Am/is/are habla del presente; la pista dice que esto pasó antes, así que usamos was/were.";
  if (agreement) return agreement;
  if (!ingPattern.test(value)) return "Esta acción estaba ocurriendo durante un rato; por eso necesita «-ing» después de was/were.";
  return "Para contar qué estaba ocurriendo, usamos was/were + verbo terminado en «-ing». Was va con I/he/she/it; were con you/we/they.";
}

function friendlyRule(question) {
  const context = contextTranslations[question.context] ?? "esta pista";
  const clue = `La pista «${context}» nos da una ayudita. `;
  const answer = normalized(question.answer);
  const isQuestion = question.prompt.includes("?");
  const isNegative = /\b(?:not|n't)\b/i.test(question.prompt) || /\b(?:don't|doesn't|isn't|aren't|wasn't|weren't)\b/.test(answer);

  if (question.topic === "present-simple") {
    if (/^(do|does)\b/.test(answer) && isQuestion) return `${clue}Esta frase pregunta por una costumbre. Ponemos do o does delante; con he/she/it (él, ella o una cosa) va does, y el verbo queda sencillo.`;
    if (/^(don't|doesn't|do not|does not)\b/.test(answer)) return `${clue}Para decir que una costumbre NO ocurre, usamos don't o doesn't + verbo sencillo. Does ya tiene la «s», así que no se la ponemos otra vez al verbo.`;
    if (isThirdPersonForm(answer)) return `${clue}La frase habla de una rutina o una verdad. Con he/she/it (él, ella o una cosa), el verbo suele llevar «-s»: take → takes.`;
    return `${clue}La frase cuenta una costumbre o algo que suele ser verdad. Con I, you, we o they (yo, tú, nosotros o ellos), o con varias personas, usamos el verbo sencillo, sin añadir «-s».`;
  }
  if (question.topic === "present-continuous") {
    if (presentPlans.has(question.id)) return `${clue}Es una cita o un plan cercano. En inglés podemos usar am/is/are + verbo con «-ing» para contar un plan ya organizado.`;
    if (isNegative) return `${clue}Para decir que algo no está pasando ahora, usamos am/is/are + not + verbo con «-ing». «Isn't» significa «is not»; las dos formas sirven.`;
    return `${clue}Para algo que pasa ahora o durante estos días, usamos am/is/are + verbo con «-ing». Es como poner un letrero de «¡en marcha!» a la acción.`;
  }
  if (question.topic === "to-be") {
    if (isQuestion) return `${clue}La frase pregunta si alguien es o está de cierta manera. Ponemos am/is/are antes de la persona: «Is Omar…?»`;
    if (isNegative) return `${clue}Para decir que alguien no es o no está, usamos am/is/are + not. Las formas cortitas «isn't», «aren't» y «I'm not» también valen.`;
    return `${clue}Aquí decimos quién es alguien, cómo está o dónde está: usamos am/is/are. Am va con I; is con he/she/it; are con you/we/they.`;
  }
  if (isQuestion) return `${clue}La pregunta quiere saber qué estaba ocurriendo. Ponemos was/were antes de la persona y el verbo termina en «-ing».`;
  if (isNegative) return `${clue}Para decir que algo NO estaba ocurriendo, usamos was/were + not + verbo con «-ing». Wasn't y weren't son las formas cortitas.`;
  if (/\b(?:when|while)\b/i.test(question.prompt)) return `${clue}La acción larga que ya estaba ocurriendo usa was/were + «-ing». El evento cortito que aparece de repente va en pasado sencillo.`;
  return `${clue}Para contar qué estaba pasando en un momento del pasado, usamos was/were + verbo con «-ing». Was va con I/he/she/it; were con you/we/they.`;
}

function friendlyHint(question) {
  if (question.topic === "present-simple") return "Piensa en una rutina, algo que se repite o una verdad general: usa Present Simple.";
  if (question.topic === "present-continuous") {
    return presentPlans.has(question.id)
      ? "Es un plan cercano ya organizado: usa am/is/are + verbo con «-ing»."
      : "Pasa ahora o durante estos días: usa am/is/are + verbo con «-ing».";
  }
  if (question.topic === "to-be") return "Describe quién es, cómo está o dónde está alguien: usa am/is/are, sin do/does.";
  return "Cuenta qué estaba pasando en un momento del pasado: usa was/were + verbo con «-ing».";
}

function friendlyReminder(question) {
  if (question.topic === "present-simple") {
    return normalized(question.answer).startsWith("does")
      ? "Recuerda: después de does, el verbo vuelve a su forma sencilla: does + play, no does + plays."
      : "Recuerda: las pistas como «todos los días» o «normalmente» suelen hablar de hábitos.";
  }
  if (question.topic === "present-continuous") return "Recuerda: «-ing» necesita un ayudante delante: am, is o are.";
  if (question.topic === "to-be") return "Recuerda: am, is y are significan ser o estar; no les pongas do/does delante.";
  return "Recuerda: was/were nos lleva al pasado, y «-ing» nos cuenta qué estaba ocurriendo.";
}

function explainDistractor(question, option) {
  if (question.topic === "present-simple") return explainSimpleDistractor(question, option.text);
  if (question.topic === "present-continuous") return explainContinuousDistractor(question, option.text);
  if (question.topic === "to-be") return explainBeDistractor(question, option.text);
  return explainPastDistractor(question, option.text);
}

export function getFriendlyExplanation(question) {
  if (question.teaching) {
    return {
      context: question.teaching.contextTranslation,
      hint: question.teaching.hint,
      rule: question.teaching.rule,
      reminder: question.teaching.reminder,
      distractors: question.type === "choice"
        ? question.choices
          .filter((choice) => normalizeAnswer(choice.text) !== normalizeAnswer(question.answer))
          .map((choice) => ({ text: choice.text, reason: choice.why }))
        : [],
    };
  }
  return {
    context: contextTranslations[question.context] ?? "mira la pista de tiempo",
    hint: friendlyHint(question),
    rule: friendlyRule(question),
    reminder: friendlyReminder(question),
    distractors: question.type === "choice"
      ? question.choices
        .filter((choice) => normalizeAnswer(choice.text) !== normalizeAnswer(question.answer))
        .map((choice) => ({ text: choice.text, reason: explainDistractor(question, choice) }))
      : [],
  };
}