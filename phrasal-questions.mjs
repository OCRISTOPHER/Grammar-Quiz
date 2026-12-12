const topic = "phrasal-verbs";

function phrasalChoice(id, difficulty, context, prompt, answer, options, glossary, teaching) {
  return {
    id, topic, mode: "practice", type: "choice", difficulty, context, prompt, answer,
    choices: options.map(([text, why]) => ({ text, why })),
    rule: teaching.rule,
    trap: teaching.trap,
    glossary: [{ phrase: glossary[0], meaning: glossary[1], note: glossary[2] }],
    teaching: { contextTranslation: teaching.contextTranslation, hint: teaching.hint, rule: teaching.rule, reminder: teaching.reminder },
  };
}

function phrasalBlank(id, difficulty, context, prompt, answer, accepted, glossary, teaching) {
  return {
    id, topic, mode: "practice", type: "blank", difficulty, context, prompt, answer,
    accepted: [answer, ...accepted], rule: teaching.rule, trap: teaching.trap,
    glossary: [{ phrase: glossary[0], meaning: glossary[1], note: glossary[2] }],
    teaching: { contextTranslation: teaching.contextTranslation, hint: teaching.hint, rule: teaching.rule, reminder: teaching.reminder },
  };
}

export const phrasalQuestions = [
  phrasalChoice("pv-01", "basic", "before you leave", "The lights are still on. Please ___ before you leave the room.", "turn them off", [
    ["turn them off", "Turn off es separable; como el objeto es el pronombre them, debe ir entre turn y off."],
    ["turn off them", "El pronombre objeto no puede ir después de la partícula en este verbo separable; se dice turn them off."],
    ["turn it off", "It es singular, pero la oración se refiere a varias luces."],
    ["turned them off", "Es una instrucción: usa turn en forma base, no el pasado turned."],
  ], ["lights", "luces; lámparas o fuentes de iluminación", "Them se refiere a las luces; turn off es separable y los pronombres objeto van entre el verbo y la partícula."], {
    contextTranslation: "antes de salir", hint: "Es una instrucción: usa el verbo base y coloca el pronombre objeto en el orden propio del phrasal verb.",
    rule: "Turn off significa apagar. Es separable: un sustantivo puede ir a ambos lados, pero el pronombre them debe ir en medio: turn them off.",
    reminder: "Recuerda: con objetos pronominales, turn it/them off; no *turn off it/them.", trap: "El orden del pronombre objeto cambia la colocación de la partícula.",
  }),
  phrasalChoice("pv-02", "basic", "on weekdays", "My brother ___ at six on weekdays.", "gets up", [
    ["get up", "My brother es tercera persona singular; en Present Simple, el verbo necesita -s: gets."],
    ["gets up", "Get up significa levantarse; on weekdays marca una rutina y gets concuerda con my brother."],
    ["is getting up", "La oración describe una rutina entre semana, no solo lo que está ocurriendo ahora."],
    ["get ups", "La -s se añade al verbo get, no a la partícula up."],
  ], ["on weekdays", "entre semana; en los días de lunes a viernes", "Get up is intransitive here, so it is not separated."], {
    contextTranslation: "entre semana", hint: "On weekdays señala un hábito; fíjate también en la concordancia con el sujeto singular.",
    rule: "Get up significa levantarse. En Present Simple, my brother lleva gets; la -s se añade al verbo principal, no a up.",
    reminder: "Recuerda: get up → he gets up; la partícula no cambia.", trap: "No añadas la terminación de tercera persona a la partícula up.",
  }),
  phrasalChoice("pv-03", "intermediate", "this week", "We ___ the new café this week while our usual one is closed.", "are checking out", [
    ["check out", "This week describe una actividad temporal; hace falta are + verbo en -ing."],
    ["are checking out", "Check out significa visitar o probar un lugar; this week es temporal y we usa are + checking."],
    ["is checking out", "We es plural, así que el Present Continuous requiere are, no is, antes de checking out."],
    ["are check out", "El Present Continuous requiere la forma en -ing después de are."],
  ], ["café", "cafetería; lugar donde se sirven bebidas y comidas ligeras", "Check out can take a noun object after the particle; the place is not a pronoun."], {
    contextTranslation: "esta semana", hint: "La situación es temporal y ocurre durante estos días; comprueba el auxiliar y la forma -ing.",
    rule: "Check out significa visitar o probar un lugar. We are checking out usa Present Continuous para el plan temporal de esta semana.",
    reminder: "Recuerda: Present Continuous = am/is/are + verbo en -ing.", trap: "Con we, el auxiliar es are y el verbo queda checking.",
  }),
  phrasalChoice("pv-04", "intermediate", "last night", "Last night, the taxi ___ outside the museum and drove us home.", "picked us up", [
    ["picked up us", "Pick up es separable; si el objeto es el pronombre us, colócalo entre picked y up."],
    ["picked us up", "Pick someone up significa recoger a alguien; last night pide el pasado picked, con us entre el verbo y la partícula."],
    ["picks us up", "Last night sitúa el hecho en el pasado; usa picked, no el presente picks."],
    ["was picking us up", "La frase informa de un hecho terminado anoche, no de una acción en curso en un momento pasado específico."],
  ], ["taxi", "taxi; automóvil que transporta pasajeros por una tarifa", "Pick up es separable y el pronombre us va en medio."], {
    contextTranslation: "anoche", hint: "Last night pide una forma pasada; con un pronombre objeto, revisa dónde va la partícula up.",
    rule: "Pick up significa recoger a alguien. En Past Simple se conjuga picked; al ser separable, el pronombre va en medio: picked us up.",
    reminder: "Recuerda: pick somebody up → pick them up; nunca *pick up them.", trap: "El auxiliar de tiempo y el orden del pronombre son dos decisiones distintas.",
  }),
  phrasalChoice("pv-05", "intermediate", "because it matters", "She doesn't want to ___ this family photo; it means a lot to her.", "give it away", [
    ["give away it", "Give away es separable; el pronombre it debe ir entre give y away."],
    ["giving it away", "Después de want to, usa la forma base give, no giving."],
    ["give it away", "Give away significa regalar; después de want to va give y el pronombre it se coloca entre el verbo y la partícula."],
    ["gives it away", "Después del marcador de infinitivo to, el verbo queda en forma base y no lleva -s."],
  ], ["family photo", "foto familiar; imagen de miembros de una familia", "Give away es separable; el pronombre it va entre give y away."], {
    contextTranslation: "porque tiene valor sentimental", hint: "Después de want to va la forma base; además, el pronombre objeto altera el orden del phrasal verb.",
    rule: "Give away significa regalar. El infinitivo es to give; al usar it como objeto, la colocación correcta es give it away.",
    reminder: "Recuerda: to give it away, no *to give away it.", trap: "No conjugues el verbo después de to y no dejes el pronombre después de away.",
  }),
  phrasalChoice("pv-06", "intermediate", "at school", "Do you ___ your new classmates?", "get along with", [
    ["get along with", "Get along with significa llevarse bien; es inseparable, así que el complemento va después de with."],
    ["get with along", "La partícula y la preposición mantienen este orden fijo: get along with."],
    ["gets along with", "Después del auxiliar do, el verbo principal queda en forma base: get."],
    ["get along them with", "Get along with es inseparable; el objeto no puede intercalarse entre along y with."],
  ], ["classmates", "compañeros de clase", "Get along with es inseparable: el complemento sigue a with."], {
    contextTranslation: "en la escuela", hint: "Do ya forma la pregunta; el verbo queda en base y el complemento va después de la preposición final.",
    rule: "Get along with significa llevarse bien con alguien. Es inseparable: no insertes el pronombre entre along y with.",
    reminder: "Recuerda: get along with them, no *get them along with.", trap: "No todos los phrasal verbs se separan; aquí along with permanece unido.",
  }),
  phrasalChoice("pv-07", "advanced", "there is no paper", "The printer has ___ of paper, so we can't print the tickets.", "run out", [
    ["run out", "Run out of significa quedarse sin algo; después de has se usa el participio run y of introduce el recurso agotado."],
    ["ran out", "Run es irregular; su participio es run, no ran."],
    ["run paper out", "Run out of es inseparable en este uso; paper va después de la preposición of."],
    ["runs out", "Después del auxiliar has, el verbo necesita el participio run, no la forma presente runs."],
  ], ["paper", "papel; material usado para imprimir o escribir", "Run out of es inseparable; el recurso agotado va después de of."], {
    contextTranslation: "ya no queda papel", hint: "El resultado importa ahora; revisa has + participio y conserva unida la secuencia run out of.",
    rule: "Run out of significa quedarse sin algo. Present Perfect se forma con has + participio run; el complemento paper sigue a of.",
    reminder: "Recuerda: run–ran–run; run out of paper, no *run paper out of.", trap: "No confundas el pasado ran con el participio run.",
  }),
  phrasalChoice("pv-08", "advanced", "at eight yesterday", "The portable lights had been delivered; at eight, the assistants ___ while the guests were arriving.", "were setting them up", [
    ["were setting up them", "Set up es separable; con el pronombre them, colócalo entre setting y up."],
    ["were setting them up", "Set up significa montar o preparar; Past Continuous usa were + setting y them va entre el verbo y la partícula."],
    ["was setting them up", "Assistants es plural, así que corresponde were y no was."],
    ["set them up", "At eight y while the guests were arriving describen una acción de fondo en curso: usa were + -ing."],
  ], ["lights", "luces portátiles; lámparas que se pueden mover", "Set up es separable; el pronombre them debe ir en medio."], {
    contextTranslation: "a las ocho, mientras llegaban", hint: "La acción estaba en curso en un momento pasado y coincide con otra acción; atiende también al pronombre.",
    rule: "Set up significa montar o preparar. Past Continuous usa were + setting; como el objeto es them, se intercala: setting them up.",
    reminder: "Recuerda: set them up; nunca *set up them.", trap: "El pasado continuo requiere was/were + -ing, y la separabilidad depende del objeto.",
  }),
  phrasalChoice("pv-09", "advanced", "before the presentation", "My sister ___ the challenge of presenting in English.", "is up to", [
    ["is up to", "Be up to significa ser capaz de hacer algo; is concuerda con el sujeto singular sister."],
    ["does up to", "Aquí up to se construye con el verbo be; do/does no puede reemplazar a is."],
    ["is up for", "Up for puede significar dispuesto o disponible, pero esta frase expresa capacidad para afrontar el reto."],
    ["are up to", "My sister es singular, así que se usa is en lugar de are."],
  ], ["challenge", "reto; tarea que requiere esfuerzo", "Be up to expresa capacidad; la estructura usa el verbo be con su complemento."], {
    contextTranslation: "antes de la presentación", hint: "Aquí up to describe capacidad, no una acción en progreso; elige la forma de be que concuerda.",
    rule: "Be up to means ser capaz de afrontar algo. My sister is singular, así que la forma presente es is up to.",
    reminder: "Recuerda: be up to + sustantivo o verbo en -ing; no se forma con do/does.", trap: "El significado de up to depende del contexto y la estructura con be.",
  }),
  phrasalChoice("pv-10", "intermediate", "on your way home", "Can you ___ at the pharmacy on your way home?", "pick up the medicine", [
    ["pick up the medicine", "Pick up significa recoger algo; un sustantivo puede seguir a la partícula y después de can va pick en forma base."],
    ["picks up the medicine", "Después del modal can, usa el verbo base pick, no picks."],
    ["pick on the medicine", "Pick on significa molestar o criticar repetidamente; no quiere decir recoger la medicina."],
    ["picked up the medicine", "Después de can, usa la forma base pick y no el pasado picked."],
  ], ["pharmacy", "farmacia; lugar donde se compran medicamentos", "Pick up es separable con sustantivos; un pronombre tendría que ir en medio."], {
    contextTranslation: "de camino a casa", hint: "Después del modal can usa el verbo base. Con un sustantivo, la partícula puede ir antes del objeto.",
    rule: "Pick up significa recoger. Tras can va pick; con un sustantivo se permiten pick up the medicine y pick the medicine up.",
    reminder: "Recuerda: con pronombre se usa pick it up; con un sustantivo hay dos órdenes posibles.", trap: "La separabilidad depende también de si el objeto es un pronombre o un sustantivo.",
  }),

  phrasalBlank("pv-11", "basic", "every weekend", "Jules ___ (look after) his neighbor's cat every weekend.", "looks after", [], ["look after", "cuidar; hacerse cargo de", "Look after es inseparable: el objeto se coloca después de after."], {
    contextTranslation: "todos los fines de semana", hint: "Every weekend expresa una rutina; Jules es tercera persona singular. Observa si este phrasal verb admite separación.",
    rule: "Look after significa cuidar. En Present Simple con Jules, look añade -s; es inseparable, por eso el objeto va después de after.",
    reminder: "Recuerda: look after a cat, no *look a cat after.", trap: "El complemento no se coloca entre look y after.",
  }),
  phrasalBlank("pv-12", "basic", "right now", "I ___ (put on) my raincoat right now.", "am putting on", [], ["raincoat", "impermeable; abrigo que protege de la lluvia", "Put on describe la acción de ponerse una prenda."], {
    contextTranslation: "ahora mismo", hint: "Right now indica una acción en curso; usa el auxiliar correspondiente a I y el verbo en -ing.",
    rule: "Put on significa ponerse una prenda. El Present Continuous usa I am + putting; con raincoat como sustantivo, la partícula puede seguir al verbo.",
    reminder: "Recuerda: I am putting on my coat; después de am, usa -ing.", trap: "No omitas am y no uses put en base después de am.",
  }),
  phrasalBlank("pv-13", "basic", "before they left", "They ___ (turn off) the lights before they left.", "turned off", [], ["turn off", "apagar; detener la luz o un aparato", "Turn off es separable, pero con un objeto nominal también puede ir seguido de la partícula."], {
    contextTranslation: "antes de irse", hint: "Before they left coloca ambas acciones en el pasado; con el objeto nominal, la colocación del verbo y la partícula es natural.",
    rule: "Turn off significa apagar. La acción terminada usa Past Simple turned; lights es un sustantivo, así que turned off the lights es correcto.",
    reminder: "Recuerda: turn–turned; el objeto nominal también permite turn the lights off.", trap: "El objeto nominal puede separarse, pero un pronombre debe ir entre el verbo y off.",
  }),
  phrasalBlank("pv-14", "intermediate", "before the bus arrives", "The children are waiting outside. Please ___ (pick up) ___ before the bus arrives.", "pick them up", [], ["pick up", "recoger; pasar a buscar", "En este phrasal verb separable, them ocupa el espacio entre pick y up."], {
    contextTranslation: "antes de que llegue el autobús", hint: "Es una petición; completa el phrasal verb con el pronombre indicado y respeta el orden de los objetos pronominales.",
    rule: "Pick up significa recoger. En una instrucción se usa pick; con el pronombre them, la partícula va después: pick them up.",
    reminder: "Recuerda: pick them up, no *pick up them.", trap: "Los pronombres objeto no se colocan detrás de la partícula en phrasal verbs separables.",
  }),
  phrasalBlank("pv-15", "intermediate", "when the puzzle got difficult", "Mia ___ (not / give up) when the puzzle got difficult.", "didn't give up", ["did not give up"], ["give up", "rendirse; dejar de intentarlo", "Give up no se separa en este uso: el complemento no se inserta entre give y up."], {
    contextTranslation: "cuando el rompecabezas se complicó", hint: "El evento ocurrió en el pasado; forma la negación con did not y deja el verbo principal en base.",
    rule: "Give up significa rendirse. Past Simple negativo usa didn't + forma base give; el phrasal verb permanece unido.",
    reminder: "Recuerda: didn't ya marca el pasado; no escribas *didn't gave up.", trap: "Después de didn't, usa give, no gave.",
  }),
  phrasalBlank("pv-16", "intermediate", "every Tuesday", "___ your parents ___ (drop off) the package every Tuesday?", "Do / drop off", ["Do drop off"], ["drop off", "dejar; llevar algo a un lugar", "Drop off es separable con objetos nominales; aquí va antes del sustantivo package."], {
    contextTranslation: "todos los martes", hint: "Every Tuesday señala una rutina y parents es plural; forma una pregunta con auxiliar y verbo base.",
    rule: "Drop off significa dejar o llevar algo a un sitio. Present Simple pregunta con Do + parents + drop off.",
    reminder: "Recuerda: después de do, el verbo queda en base: do they drop off, no *do they drops off.", trap: "El auxiliar do lleva la marca de pregunta; no añadas -s a drop.",
  }),
  phrasalBlank("pv-17", "advanced", "yet", "We ___ (not / find out) why the alarm keeps going off yet.", "haven't found out", ["have not found out"], ["find out", "averiguar; descubrir información", "Find out es inseparable: la pregunta indirecta sobre el motivo va después de out."], {
    contextTranslation: "todavía", hint: "Yet y el resultado actual piden Present Perfect; fíjate en el participio irregular y en la negación plural.",
    rule: "Find out significa averiguar. We usa haven't + participio found; el complemento indirecto sigue a out.",
    reminder: "Recuerda: find–found–found y haven't + participio.", trap: "No uses *have not find out: después de have va el participio found.",
  }),
  phrasalBlank("pv-18", "advanced", "while the guests were inside", "I bought a folding table yesterday. While the guests were inside, I ___ (set up) ___ in the garden.", "was setting it up", [], ["folding table", "mesa plegable; mesa que se puede doblar para guardarla", "Set up es separable; el pronombre it debe ir entre setting y up."], {
    contextTranslation: "mientras los invitados estaban dentro", hint: "While y el contexto pasado presentan una acción en desarrollo; el objeto it exige una posición fija.",
    rule: "Set up significa montar o preparar. Past Continuous con I usa was + setting; como el objeto es it, queda was setting it up.",
    reminder: "Recuerda: set it up, no *set up it.", trap: "El pronombre se intercala y el tiempo se marca con was + -ing.",
  }),
  phrasalBlank("pv-19", "advanced", "during the last few weeks", "That shy student ___ (open up) to the teacher during the last few weeks.", "has opened up", [], ["open up", "abrirse; empezar a compartir pensamientos", "Open up es inseparable en este sentido figurado."], {
    contextTranslation: "durante las últimas semanas", hint: "La acción empezó antes y tiene relevancia ahora; el sujeto singular determina el auxiliar del Present Perfect.",
    rule: "Open up significa abrirse o compartir lo que uno siente. Present Perfect con that shy student usa has + participio opened.",
    reminder: "Recuerda: has + opened; el phrasal verb sigue unido como open up to someone.", trap: "No uses have con un sujeto singular de tercera persona.",
  }),
  phrasalBlank("pv-20", "intermediate", "on Sundays", "What time ___ the last train ___ (set off) on Sundays?", "does / set off", ["does set off"], ["set off", "salir o partir; comenzar un viaje", "Set off es inseparable en este uso; el horario habitual se pregunta con does + verbo base."], {
    contextTranslation: "los domingos", hint: "On Sundays pregunta por un horario habitual; last train es singular y el verbo tras does queda en base.",
    rule: "Set off significa partir. Present Simple pregunta con does + sujeto + set off; does lleva la -s de tercera persona.",
    reminder: "Recuerda: does the train set off, no *does the train sets off.", trap: "No marques dos veces la tercera persona después de does.",
  }),
];