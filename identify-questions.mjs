const tenseLabels = {
  "present-simple": 'Present Simple',
  "present-continuous": 'Present Continuous',
  "to-be": 'Present Simple with Verb "To Be"',
  "past-continuous": 'Past Continuous',
};

const contrastNotes = {
  "present-simple": {
    "present-continuous": "No aparece am/is/are + verbo en -ing; la marca de rutina o la forma base/-s expresa una costumbre o un hecho general.",
    "to-be": "La oración expresa una acción con un verbo principal, no identifica ni describe al sujeto con am/is/are.",
    "past-continuous": "No hay was/were + -ing ni un marco pasado que presente una acción en curso.",
  },
  "present-continuous": {
    "present-simple": "La forma am/is/are + verbo en -ing muestra una acción actual o temporal, no una rutina con verbo base/-s.",
    "to-be": "El verbo principal es una acción en -ing; no es am/is/are seguido de un adjetivo, sustantivo o lugar.",
    "past-continuous": "El auxiliar es am/is/are y el contexto es actual; Past Continuous necesita was/were y un marco pasado.",
  },
  "to-be": {
    "present-simple": "Am/is/are enlaza el sujeto con una descripción o ubicación; do/does + verbo de acción no cumple esa función.",
    "present-continuous": "Después de am/is/are aparece un adjetivo, sustantivo o lugar, no un verbo de acción terminado en -ing.",
    "past-continuous": "La forma es presente (am/is/are) y describe un estado; Past Continuous requiere was/were + acción en -ing.",
  },
  "past-continuous": {
    "present-simple": "Was/were + -ing presenta una acción en desarrollo en el pasado, no una rutina o un evento completo en forma simple.",
    "present-continuous": "El auxiliar was/were sitúa la acción en el pasado; Present Continuous usa am/is/are para el presente.",
    "to-be": "Aquí was/were acompaña a un verbo de acción en -ing; no es una descripción presente con am/is/are.",
  },
};

const tenseOptions = Object.values(tenseLabels);

function identifyQuestion(id, topic, difficulty, context, prompt, focus, cue, contextTranslation, glossary) {
  const answer = tenseLabels[topic];
  const rule = `${cue} La forma verbal destacada y el contexto confirman ${answer}.`;
  return {
    id,
    topic,
    mode: "identify",
    type: "choice",
    difficulty,
    context,
    prompt,
    focus,
    answer,
    choices: tenseOptions.map((text) => ({
      text,
      why: text === answer ? rule : contrastNotes[topic][Object.keys(tenseLabels).find((key) => tenseLabels[key] === text)],
    })),
    rule,
    trap: "Identifica primero el auxiliar y la forma del verbo destacado; después comprueba si el contexto habla de rutina, estado, acción actual o pasado.",
    glossary: [{ phrase: glossary[0], meaning: glossary[1], note: glossary[2] }],
    teaching: {
      contextTranslation,
      hint: `${cue} Observa el auxiliar (do/does, am/is/are o was/were), la terminación del verbo y la pista de tiempo.`,
      rule,
      reminder: "Recuerda: auxiliar + forma verbal y contexto trabajan juntos; una palabra como when o every day ayuda, pero no decide el tiempo por sí sola.",
    },
  };
}

export const identifyQuestions = [
  identifyQuestion("idt-01", "present-simple", "basic", "every morning", "Nora walks to the station every morning.", "walks", "Every morning signals a repeated routine, and walks has the third-person -s.", "todas las mañanas", ["station", "estación; lugar donde paran los trenes", "El sujeto Nora hace este recorrido de forma habitual."]),
  identifyQuestion("idt-02", "present-simple", "intermediate", "on Fridays", "Does your cousin take the early train on Fridays?", "Does your cousin take", "Does is the question auxiliary and take stays in its base form; on Fridays marks a routine.", "los viernes", ["early train", "tren temprano", "La pregunta se refiere a un horario que se repite cada viernes."]),
  identifyQuestion("idt-03", "present-simple", "advanced", "on Sundays", "This café doesn't serve breakfast on Sundays, even in summer.", "doesn't serve", "Doesn't carries the third-person marker and serve remains in base form; on Sundays marks a regular schedule.", "los domingos", ["breakfast", "desayuno", "El adverbial on Sundays describe un horario habitual."]),
  identifyQuestion("idt-04", "present-simple", "advanced", "in general", "Where do these buses stop when the market is open?", "do these buses stop", "Do + subject + base verb forms a question about a regular route; the highlighted clause is not the state is open.", "en general; pregunta por una ruta habitual", ["buses", "autobuses", "El auxiliar do acompaña a la pregunta sobre la ruta que siguen los autobuses."]),

  identifyQuestion("idt-05", "present-continuous", "basic", "right now", "The children are drawing posters right now.", "are drawing", "Are + drawing (-ing) marks an action in progress, and right now locates it in the present.", "ahora mismo", ["posters", "carteles; hojas grandes con texto o dibujos", "Right now indica que el dibujo está ocurriendo mientras hablamos."]),
  identifyQuestion("idt-06", "present-continuous", "intermediate", "at the moment", "I'm not using the oven at the moment; it's still hot.", "not using", "I'm (I am) + not + using (-ing) forms a present negative; at the moment gives the current time frame.", "en este momento", ["oven", "horno; aparato para cocinar", "La expresión at the moment y el auxiliar am sitúan la acción en el presente."]),
  identifyQuestion("idt-07", "present-continuous", "advanced", "while", "What are you working on while the others are setting the table?", "are you working", "Are + subject + working (-ing) is the question form; while links two actions in progress now.", "mientras; dos acciones que ocurren ahora", ["setting the table", "poniendo la mesa", "La pregunta destaca el trabajo que está en curso mientras ocurre otra actividad."]),
  identifyQuestion("idt-08", "present-continuous", "advanced", "this week", "Our team is staying in a small hotel this week because our flat is being repaired.", "is staying", "Is + staying (-ing) describes a temporary arrangement this week; the highlighted phrase is not the passive clause is being repaired.", "esta semana", ["hotel", "hotel; alojamiento temporal", "This week indica una situación temporal alrededor del presente."]),

  identifyQuestion("idt-09", "to-be", "basic", "today", "The library is quiet today.", "is quiet", "Is links the singular subject with the adjective quiet; there is no action verb ending in -ing.", "hoy", ["library", "biblioteca; lugar donde se consultan o piden libros", "Quiet describe el estado de la biblioteca, no una acción en curso."]),
  identifyQuestion("idt-10", "to-be", "intermediate", "at the front desk", "Are your new neighbors at the front desk?", "Are your new neighbors at", "Are moves before the plural subject in a question and links it to a location.", "en recepción", ["neighbors", "vecinos; personas que viven cerca", "At the front desk es una ubicación; be funciona como verbo principal."]),
  identifyQuestion("idt-11", "to-be", "advanced", "in winter", "The little wooden houses aren't far from the coast, even in winter.", "aren't far", "Aren't links the plural subject to the adjective far; the sentence describes a state, not an -ing action.", "incluso en invierno", ["coast", "costa; zona donde la tierra se encuentra con el mar", "La frase describe dónde están las casas, incluso durante el invierno."]),
  identifyQuestion("idt-12", "to-be", "advanced", "ready", "Is your brother ready to explain why the doors are locked?", "Is your brother ready", "Is appears before the singular subject and links it to the adjective ready; the highlighted phrase is distinct from are locked.", "listo; pregunta por un estado", ["explain", "explicar; decir algo para que se entienda", "Ready es un adjetivo; no hay una acción principal en -ing en el tramo destacado."]),

  identifyQuestion("idt-13", "past-continuous", "basic", "at six yesterday", "We were carrying boxes at six yesterday.", "were carrying", "Were + carrying (-ing) shows an action in progress at a specific time in the past.", "ayer a las seis", ["boxes", "cajas; recipientes para guardar o trasladar cosas", "At six yesterday señala el momento pasado en que la acción estaba ocurriendo."]),
  identifyQuestion("idt-14", "past-continuous", "intermediate", "at midnight", "Was Elena driving through the tunnel at midnight?", "Was Elena driving", "Was + subject + driving (-ing) forms a question about an action in progress at a past time.", "a medianoche", ["tunnel", "túnel; paso construido por debajo de una montaña o vía", "At midnight sitúa la pregunta en el pasado."]),
  identifyQuestion("idt-15", "past-continuous", "advanced", "while", "While I was looking for my keys, the phone rang twice.", "was looking", "Was + looking (-ing) marks the longer background action; while introduces it, and rang is the shorter Past Simple event.", "mientras buscaba", ["keys", "llaves; piezas pequeñas para abrir una cerradura", "While introduce la acción que ya estaba en desarrollo cuando ocurrió el evento breve."]),
  identifyQuestion("idt-16", "past-continuous", "advanced", "when", "The team wasn't paying attention when the lights suddenly went out.", "wasn't paying", "Wasn't + paying (-ing) is the negative background action; when introduces the shorter Past Simple event went out.", "cuando; una acción estaba en curso", ["lights", "luces; lámparas o fuentes de iluminación", "La forma was not + -ing y el evento introducido por when contrastan acción en curso y evento puntual."]),
];