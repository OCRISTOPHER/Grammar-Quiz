import { identifyQuestions } from "./identify-questions.mjs";
import { phrasalQuestions } from "./phrasal-questions.mjs";

const topics = {
  simple: "present-simple",
  continuous: "present-continuous",
  be: "to-be",
  past: "past-continuous",
};

const choice = (id, topic, context, prompt, answer, options, rule, trap) => ({
  id, topic, type: "choice", context, prompt, answer,
  choices: options.map(([text, why]) => ({ text, why: why ?? "" })), rule, trap,
});

const blank = (id, topic, context, prompt, answer, rule, trap, accepted = []) => ({
  id, topic, type: "blank", context, prompt, answer,
  accepted: [answer, ...accepted], rule, trap,
});

export const topicDetails = [
  { id: topics.simple, name: "Present Simple", short: "Present Simple", color: "#d8785d" },
  { id: topics.continuous, name: "Present Continuous", short: "Present Continuous", color: "#789b85" },
  { id: topics.be, name: 'Present Simple · Verb "To Be"', short: 'Present Simple · To Be', color: "#9481b7" },
  { id: topics.past, name: "Past Continuous", short: "Past Continuous", color: "#c39755" },
  { id: "phrasal-verbs", name: "Phrasal Verbs", short: "Phrasal Verbs", color: "#6e9a9c" },
];

export const questionBank = [
  // Present Simple — habits, facts, irregular verbs, negatives, and questions.
  choice("ps-01", topics.simple, "every weekday", "Maya ___ the bus to work.", "takes", [["take", "With he, she, or it, the main verb takes -s in the Present Simple."], ["takes", null], ["is taking", "A routine needs the Present Simple, not the -ing form."], ["taking", "A main verb cannot stand alone as taking in this sentence."]], "Use the Present Simple for routines. With she, add -s: take → takes.", "Don't add an auxiliary to the positive verb: she takes, not she does takes."),
  blank("ps-02", topics.simple, "on Sundays", "We ___ (have) lunch with our grandparents on Sundays.", "have", "Repeated days and routines use the Present Simple. Have is irregular but stays have with we.", "Had is past; has is only used with he, she, or it."),
  choice("ps-03", topics.simple, "usually", "He ___ coffee after lunch.", "doesn't drink", [["doesn't drink", null], ["don't drinks", "I, you, we, and they take don't; he takes doesn't, followed by the base verb."], ["isn't drink", "Isn't is a form of be, not the auxiliary for an ordinary verb."], ["doesn't drinks", "After doesn't, the main verb returns to its base form: drink."]], "For a negative with he, use doesn't + base verb.", "The third-person -s belongs to does, so don't put it on drink too."),
  blank("ps-04", topics.simple, "every morning", "What time ___ your sister ___ (leave) for school every morning?", "does / leave", "A Present Simple question with she uses does + subject + base verb.", "Do not use leaves after does, and do not use is for an ordinary action verb."),
  choice("ps-05", topics.simple, "scientific fact", "Water ___ at 100°C at sea level.", "boils", [["boils", null], ["boil", "A singular subject, water, takes -s in a Present Simple statement."], ["is boiling", "This describes a general fact, not an action happening only now."], ["does boils", "A positive statement does not need does; it would also leave the verb incorrectly marked."]], "The Present Simple describes general facts; a singular subject takes -s.", "A current-looking fact is still a general truth, not a continuous action."),
  blank("ps-06", topics.simple, "twice a week", "My cousins ___ (go) swimming twice a week.", "go", "A regular activity uses the Present Simple. With a plural subject, use the base form.", "Goes is for he, she, or it; went is past."),
  choice("ps-07", topics.simple, "often", "___ your brother ___ video games after school?", "Does / play", [["Does / play", null], ["Do / plays", "Brother is singular, so use does; after it, use the base form play."], ["Is / playing", "This asks about a routine, not an action in progress."], ["Does / plays", "The main verb must be the base form after does."]], "Use does + subject + base verb for a third-person singular Present Simple question.", "Do not mark the subject twice: does already carries the third-person form."),
  blank("ps-08", topics.simple, "at the weekend", "I ___ (not / watch) television at the weekend.", "don't watch", "For a negative with I, use don't + base verb. Don't watch and do not watch are both correct.", "Doesn't is for he, she, or it; don't is followed by watch, not watches.", ["do not watch"]),
  choice("ps-09", topics.simple, "always", "My teacher ___ her emails before class.", "checks", [["check", "Teacher is singular, so the verb needs -s."], ["checks", null], ["is checking", "Always signals a repeated habit here, so use the Present Simple."], ["checkes", "Verbs ending in -ck take just -s: check → checks."]], "For he, she, or it, add -s to most Present Simple verbs.", "The -es ending is for verbs ending in s, sh, ch, x, or o—not check."),
  blank("ps-10", topics.simple, "never", "Leo ___ (not / eat) meat.", "doesn't eat", "Use doesn't + base verb to make a negative statement about he, she, or it.", "Doesn't eats is incorrect because the auxiliary already carries the -s.", ["does not eat"]),
  choice("ps-11", topics.simple, "in general", "Where ___ these trains ___ (go)?", "do / go", [["do / go", null], ["does / goes", "Trains is plural: use do, then the base form go."], ["are / going", "The question is about a regular route, not a current journey."], ["do / goes", "After do, use the base form, not goes."]], "Plural-subject Present Simple questions use do + subject + base verb.", "A question can ask about a timetable or repeated route without using a continuous tense."),
  blank("ps-12", topics.simple, "every winter", "It ___ (snow) in the mountains every winter.", "snows", "Use the Present Simple for a recurring seasonal fact; it takes -s with it.", "Snowes adds an unnecessary -e; snow becomes snows."),
  choice("ps-13", topics.simple, "on Mondays", "Nora and Sam ___ their English class on Mondays.", "study", [["studies", "The subject is plural, so use study; studies is the singular he/she/it form."], ["study", null], ["are study", "The Present Simple does not use be before a base-form action verb."], ["studying", "An -ing form needs an auxiliary and does not express this routine alone."]], "With a plural subject, the Present Simple uses the base form: study.", "The -y → -ies spelling change applies to a singular he/she/it subject."),
  blank("ps-14", topics.simple, "every year", "Our manager ___ (fly) to Berlin every year.", "flies", "With she/he/it, a consonant + y changes to -ies: fly → flies.", "Flyes is not the standard spelling, and fly describes a routine, not an action in progress."),
  choice("ps-15", topics.simple, "most evenings", "I ___ my keys in the same bowl most evenings.", "put", [["put", null], ["puts", "I takes the base form; it does not take -s."], ["am put", "This is an active routine, not a passive construction."], ["putting", "An -ing form needs an auxiliary and does not express this routine alone."]], "Put is irregular but its base and Present Simple I-form are both put.", "Not every irregular verb changes in the present; subject agreement still matters."),
  blank("ps-16", topics.simple, "usually", "___ Ava ___ (do) her homework before dinner?", "Does / do", "Use does for a third-person singular question, then the base verb do.", "Does Ava does repeats the third-person marker; do not use is for an ordinary verb."),

  choice("ps-17", topics.simple, "every weekday", "Rita ___ (carry) her sketchbook to class every weekday.", "carries", [["carry", "Rita is singular, so the verb needs the third-person form."], ["carries", null], ["is carrying", "Every weekday describes a routine, not an action happening only now."], ["carrys", "With a consonant before y, change y to ies: carry → carries."]], "For he, she, or it, a consonant + y changes to -ies.", "Do not simply add -s after a consonant + y: carry becomes carries."),
  blank("ps-18", topics.simple, "on Sundays", "We ___ (not / need) a car on Sundays.", "don't need", "Use don't + the base verb to make a Present Simple negative with we.", "Doesn't is for he, she, or it; after don't, use need, not needs.", ["do not need"]),
  choice("ps-19", topics.simple, "every morning", "___ your cousins ___ (catch) the bus every morning?", "Do / catch", [["Do / catch", null], ["Does / catch", "Cousins is plural, so the question uses do."], ["Are / catching", "The sentence asks about a regular routine, not an action in progress."], ["Do / catches", "After do, the main verb stays in its base form: catch."]], "Use do + plural subject + base verb for a Present Simple question.", "The auxiliary do carries the question form, so the main verb does not take -s."),
  blank("ps-20", topics.simple, "scientific fact", "A scientific fact: metal ___ (expand) when it gets hot.", "expands", "Use the Present Simple for facts; the singular subject metal takes -s.", "Expand is an ordinary verb, so add -s with a singular subject; expanded is past."),
  choice("ps-21", topics.simple, "on weekdays", "Our coach ___ (teach) swimming on weekdays.", "teaches", [["teach", "Coach is singular and needs the third-person form."], ["teaches", null], ["is teaching", "On weekdays describes a regular schedule here."], ["teachies", "Teach ends in ch, so add -es: teaches."]], "Add -es to a Present Simple verb ending in ch with he, she, or it.", "The spelling is teach + es, not teach + ies."),
  blank("ps-22", topics.simple, "usually", "How often ___ Nina ___ (go) to the library? She usually goes before lunch.", "does / go", "Use does with the singular subject Nina, followed by the base verb go.", "Does already carries the third-person form, so do not write goes after it."),
  choice("ps-23", topics.simple, "on weekdays", "The students ___ their lunch before noon on weekdays.", "finish", [["finishes", "Students is plural, so use the base form finish."], ["finish", null], ["are finishing", "On weekdays describes a repeated routine, not an action happening now."], ["does finish", "A positive Present Simple statement does not need does here."]], "Use the base verb with a plural subject in a Present Simple statement.", "The third-person -s is for a singular subject, not students."),
  blank("ps-24", topics.simple, "usually", "I ___ (not / understand) this word; I usually ask the teacher.", "don't understand", "Use don't + base verb to make a negative with I.", "Doesn't is for he, she, or it; do not add -s to understand.", ["do not understand"]),
  choice("ps-25", topics.simple, "every winter", "My cat ___ under the sofa every winter when it hears thunder.", "hides", [["hids", "Hide keeps its final e before -s: hides."], ["hides", null], ["is hiding", "Every winter describes a repeated situation, not only what is happening now."], ["hide", "Cat is singular, so it needs the third-person form hides."]], "Some Present Simple verbs add -s with he, she, or it: hide → hides.", "Keep the final e in hides; do not write hids."),
  blank("ps-26", topics.simple, "every afternoon", "The museum ___ (close) at six every afternoon.", "closes", "A singular subject takes -s in the Present Simple: close → closes.", "Close already ends in e, so add only -s; closes is not the continuous form."),
  choice("ps-27", topics.simple, "every morning", "Where ___ your parents ___ (buy) fresh bread every morning?", "do / buy", [["do / buy", null], ["does / buy", "Parents is plural, so use do rather than does."], ["are / buying", "The question is about a routine, not an action happening right now."], ["do / buys", "The main verb stays in its base form after do."]], "Use do + plural subject + base verb to ask about a routine.", "Do not add -s to buy after the auxiliary do."),
  blank("ps-28", topics.simple, "always", "My friends ___ (not / forget) birthdays; they always send a card.", "don't forget", "Use don't + base verb with the plural subject my friends.", "Doesn't is for a singular third-person subject, and forget does not take -s after don't.", ["do not forget"]),
  choice("ps-29", topics.simple, "every winter", "Ice ___ across the lake at night every winter.", "forms", [["form", "Ice is singular here, so the verb needs -s."], ["forms", null], ["is forming", "The sentence describes a regular seasonal fact, not a single action happening now."], ["formies", "Form does not end in consonant + y; add -s to make forms."]], "Use the Present Simple for recurring facts; a singular subject takes -s.", "Only consonant + y verbs change to -ies; form becomes forms."),
  blank("ps-30", topics.simple, "on Mondays", "The shop ___ (not / open) on Mondays.", "doesn't open", "Use doesn't + base verb for a negative with the singular subject shop.", "After doesn't, use open, not opens; the -s is already in does.", ["does not open"]),
  choice("ps-31", topics.simple, "twice a week", "How often ___ Leo ___ (wash) his sports kit? He washes it twice a week.", "Does / wash", [["Does / wash", null], ["Do / wash", "Leo is singular, so use does."], ["Is / washing", "This asks how often he does something, so it is a routine question."], ["Does / washes", "After does, wash stays in its base form."]], "Use does + singular subject + base verb for a Present Simple question.", "Does already marks the third person; do not add -es to wash."),
  blank("ps-32", topics.simple, "in general", "People find that, in general, this machine ___ (mix) the ingredients very quickly.", "mixes", "A singular subject takes -es after a verb ending in x: mix → mixes.", "Do not use mixs; verbs ending in x take -es in the third-person form."),

  // Present Continuous — actions in progress and arranged future plans.
  choice("pc-01", topics.continuous, "right now", "Listen! The baby ___.", "is crying", [["cries", "Listen! points to an action happening at this moment, so use the continuous."], ["is crying", null], ["does cry", "Do + verb is not the continuous form for an action in progress."], ["crying", "The -ing form needs a be auxiliary: is crying."]], "Use am/is/are + verb-ing for something happening now.", "A signal like Listen! often describes a current action rather than a routine."),
  blank("pc-02", topics.continuous, "at the moment", "I ___ (write) a message at the moment.", "am writing", "The Present Continuous for I is am + verb-ing: am writing.", "Do not use write alone or add do; the continuous requires a form of be."),
  choice("pc-03", topics.continuous, "this week", "We ___ with my aunt while our kitchen is being repaired.", "are staying", [["stay", "This describes a temporary situation around now, not a regular routine."], ["are staying", null], ["is staying", "We needs are, not is."], ["do stay", "Do + verb does not make the Present Continuous."]], "Use the Present Continuous for temporary situations happening around now.", "This week signals a temporary arrangement, even if the action is not happening this second."),
  blank("pc-04", topics.continuous, "tomorrow evening", "They ___ (meet) the new clients tomorrow evening; the table is booked.", "are meeting", "The Present Continuous can describe a fixed or arranged near-future plan.", "They meets is a routine form; will meeting has the wrong auxiliary form."),
  choice("pc-05", topics.continuous, "Look!", "Look! It ___ outside.", "is raining", [["rains", "Look! indicates an action happening now rather than a general climate fact."], ["is rain", "After is, use the -ing form: raining."], ["is raining", null], ["does raining", "Do/does cannot be followed by an -ing form this way."]], "Use is + verb-ing with it for an action in progress.", "The auxiliary does not replace be in a continuous tense."),
  blank("pc-06", topics.continuous, "these days", "More people ___ (work) from home these days.", "are working", "These days can describe a changing situation around the present; use are + working.", "Work is too simple for the changing trend meant here; people takes are, not is."),
  choice("pc-07", topics.continuous, "at present", "Why ___ you ___ so loudly?", "are / speaking", [["are / speaking", null], ["do / speak", "This asks about behavior happening at present, not a usual habit."], ["is / speaking", "You takes are, not is."], ["are / speak", "The Present Continuous needs verb-ing after the auxiliary."]], "Questions in the Present Continuous put be before the subject: are you speaking?", "Use the be auxiliary, not do, to form this tense's question."),
  blank("pc-08", topics.continuous, "this afternoon", "Mia ___ (not / come) to the office this afternoon; she has an appointment.", "isn't coming", "A negative Present Continuous uses be + not + verb-ing. Isn't coming and is not coming are both correct.", "Doesn't come describes a general habit; this sentence is a specific arrangement.", ["is not coming"]),
  choice("pc-09", topics.continuous, "currently", "The students ___ for their final exams this month.", "are studying", [["study", "This month describes a temporary activity, not a permanent routine."], ["are studying", null], ["is studying", "Students is plural, so the auxiliary is are."], ["do studying", "Do cannot be used with an -ing form to make this tense."]], "Use are + verb-ing for a temporary activity in progress this month.", "A longer time period can still describe a current, temporary action."),
  blank("pc-10", topics.continuous, "right now", "The dog ___ (lie) beside the door right now.", "is lying", "Lie changes to lying (drop the final -ie and add -ying); use is with the singular subject.", "Is lie is missing -ing; is lieing has the wrong spelling."),
  choice("pc-11", topics.continuous, "next Friday", "I ___ my dentist at 10 a.m. next Friday.", "am seeing", [["see", "A specific arranged appointment is a near-future plan, not a repeated routine."], ["am seeing", null], ["will seeing", "Will must be followed by the base verb, not seeing."], ["do see", "Do does not express an arranged future plan in the Present Continuous."]], "Use am + verb-ing for an arranged near-future appointment.", "A future time phrase does not always require will; fixed plans often use the Present Continuous."),
  blank("pc-12", topics.continuous, "at the moment", "The mechanic ___ (fix) my bike at the moment.", "is fixing", "An action in progress now uses is + verb-ing; fix doubles its final consonant before -ing.", "Is fix is not continuous; is fixxing doubles the wrong consonant."),
  choice("pc-13", topics.continuous, "this month", "My parents ___ in a small hotel while their house is renovated.", "are living", [["live", "This is a temporary living arrangement, not their permanent routine."], ["are living", null], ["is living", "Parents is plural and needs are."], ["do live", "Do + base verb is not the continuous form."]], "Use are living for a temporary situation around the present.", "A temporary situation can last weeks and still use the Present Continuous."),
  blank("pc-14", topics.continuous, "tonight", "We ___ (have) dinner with Priya tonight; we made the plan yesterday.", "are having", "The Present Continuous describes an arranged future plan. Have becomes having.", "Have is not the progressive form; the planned arrangement is not a routine."),
  choice("pc-15", topics.continuous, "right now", "Be quiet—the instructor ___ the instructions.", "is explaining", [["explains", "The request to be quiet signals an action in progress now."], ["does explain", "Do/does + verb is not a continuous form."], ["is explaining", null], ["are explaining", "Instructor is singular, so use is."]], "Use is + verb-ing for what a person is doing right now.", "Use is rather than are with one instructor."),
  blank("pc-16", topics.continuous, "this evening", "___ you ___ (travel) to Madrid this evening? The tickets are ready.", "Are / travelling", "Use are + subject + verb-ing for a question about an arranged future plan.", "Do you travel asks about a habit; this evening and the tickets indicate a plan.", ["Are / traveling"]),

  choice("pc-17", topics.continuous, "Look!", "Look! The chef ___ the onions for dinner.", "is chopping", [["is chopping", null], ["chops", "Look! points to an action happening now, not a usual routine."], ["are chopping", "Chef is singular, so use is."], ["is chop", "After is, the action verb needs the -ing form: chopping."]], "Use is + verb-ing for a singular subject doing something now.", "Do not leave chop in its base form after is."),
  blank("pc-18", topics.continuous, "at the moment", "I ___ (wait) for the bus at the moment.", "am waiting", "Use am + verb-ing with I for an action happening now.", "I takes am, not is or are; the action also needs -ing."),
  choice("pc-19", topics.continuous, "this week", "Sara ___ in the science lab while her classroom is painted this week.", "is working", [["is working", null], ["works", "This week describes a temporary situation, not a permanent routine."], ["are working", "Sara is singular and takes is."], ["is work", "A continuous form needs verb-ing after is."]], "Use the Present Continuous for a temporary situation happening around now.", "A temporary activity lasting a week still uses am/is/are + verb-ing."),
  blank("pc-20", topics.continuous, "tomorrow evening", "My cousins ___ (arrive) by train tomorrow evening; we have their tickets.", "are arriving", "The Present Continuous can describe an arranged future plan; use are with cousins.", "Tomorrow evening and the tickets show a plan; don't use are arrive or will arriving."),
  choice("pc-21", topics.continuous, "Look!", "Look! The leaves ___ from the trees in the wind.", "are falling", [["are falling", null], ["falls", "Leaves is plural and the action is happening now, so use are falling."], ["is falling", "Leaves is plural, so it needs are, not is."], ["do fall", "Do + verb does not make the Present Continuous."]], "Use are + verb-ing for a plural subject doing something now.", "Match the plural subject leaves with are."),
  blank("pc-22", topics.continuous, "right now", "The twins ___ (make) a model airplane right now.", "are making", "Twins is plural, so use are + making for an action happening now.", "Use are rather than is with twins, and make becomes making."),
  choice("pc-23", topics.continuous, "at present", "Why ___ the printer ___ such strange noises at present?", "is / making", [["is / making", null], ["does / make", "At present asks about what is happening now, so use the continuous."], ["are / making", "Printer is singular and takes is."], ["is / make", "The main verb needs -ing after is."]], "Form a Present Continuous question with is + subject + verb-ing.", "Use the be auxiliary and keep making in the -ing form."),
  blank("pc-24", topics.continuous, "this afternoon", "We ___ (not / use) the meeting room this afternoon; it is being cleaned.", "aren't using", "Use are not + verb-ing with we for an action not happening during this period.", "We takes are, and a continuous negative needs not and the -ing form.", ["are not using"]),
  choice("pc-25", topics.continuous, "currently", "The river ___ faster after the heavy rain; it is currently rising.", "is flowing", [["is flowing", null], ["flows", "Currently describes the changing situation happening now."], ["are flowing", "River is singular and takes is."], ["does flow", "Do/does is not used to form a Present Continuous verb."]], "Use is + verb-ing for a change happening around now.", "A singular subject needs is, followed by the -ing form."),
  blank("pc-26", topics.continuous, "at the moment", "The children ___ (run) around the garden at the moment.", "are running", "Use are + verb-ing with children for an action in progress now.", "Children is plural, so use are; double the final n in running."),
  choice("pc-27", topics.continuous, "next Friday", "Our class ___ the art museum next Friday; the visit is booked.", "is visiting", [["is visiting", null], ["visits", "The visit is already booked, so this is an arranged plan."], ["are visiting", "Class is singular here and takes is."], ["is visit", "Use the -ing form after is: visiting."]], "Use the Present Continuous for an arranged near-future plan.", "A booked visit can use is + verb-ing even though it happens later."),
  blank("pc-28", topics.continuous, "these days", "Food prices ___ (rise) quickly these days.", "are rising", "These days describes a changing situation; prices is plural, so use are rising.", "Use are with plural prices, and rise drops its final e before -ing."),
  choice("pc-29", topics.continuous, "this month", "My apartment is being renovated this month, so I ___ with a friend.", "am staying", [["am staying", null], ["stay", "This month describes a temporary arrangement, not a permanent routine."], ["is staying", "I takes am, not is."], ["am stay", "The Present Continuous needs the -ing form after am."]], "Use am + verb-ing with I for a temporary situation around now.", "A temporary arrangement can continue for a month and still use the continuous."),
  blank("pc-30", topics.continuous, "tonight", "Ella ___ (not / join) us for dinner tonight; she has an exam.", "isn't joining", "Use is not + verb-ing with Ella for a negative about a specific plan.", "Ella is singular, so use isn't; the main verb needs -ing.", ["is not joining"]),
  choice("pc-31", topics.continuous, "at the moment", "What ___ the guide ___ to the visitors at the moment?", "is / explaining", [["is / explaining", null], ["does / explain", "At the moment asks about an action in progress, not a routine."], ["are / explaining", "Guide is singular and takes is."], ["is / explain", "Use the -ing form after is."]], "A Present Continuous question uses is + subject + verb-ing.", "The subject is one guide, so the auxiliary is is."),
  blank("pc-32", topics.continuous, "this evening", "We ___ (fly) to Dublin this evening; the tickets are booked.", "are flying", "Use are + verb-ing with we for an arranged future plan.", "This evening and the booked tickets show a plan; use flying after are."),

  // Present Simple of be — identity, state, questions, and contractions.
  choice("be-01", topics.be, "introductions", "I ___ from a small town near Bristol.", "am", [["am", null], ["is", "Use is with he, she, or it, not I."], ["are", "Use are with you, we, or they, not I."], ["do", "Do is an auxiliary for action verbs; it cannot replace be here."]], "The Present Simple of be with I is am.", "Be is the main verb here, so do/does are not used."),
  blank("be-02", topics.be, "right now", "The windows ___ (not / be) open right now.", "aren't", "Windows is plural, so the negative is are not (aren't). Are not is also correct.", "Isn't is singular; don't be does not form the negative of be.", ["are not"]),
  choice("be-03", topics.be, "at the moment", "___ your new neighbours friendly?", "Are", [["Are", null], ["Do", "Do is used with action verbs; the question needs the be verb."], ["Is", "Neighbours is plural, so use are."], ["Does", "Does is not used to make questions with be."]], "In a be question, put are before the plural subject.", "Do not add do/does when be is the main verb."),
  blank("be-04", topics.be, "at 9 a.m.", "My first meeting ___ (be) at 9 a.m. every Monday.", "is", "A singular subject takes is; be can describe a regular time or schedule.", "Are is plural; does is an action-verb auxiliary and cannot replace be."),
  choice("be-05", topics.be, "introductions", "This is Ravi. ___ a software designer.", "He's", [["He's", null], ["He's is", "The contraction he's already means he is; do not repeat the verb."], ["He's be", "Be does not follow the contracted present form of be."], ["Does", "This is a statement with be, not a question or negative with an action verb."]], "He is contracts to he's in an affirmative Present Simple sentence.", "The pronoun and verb already form a complete subject phrase: he's."),
  blank("be-06", topics.be, "in the photo", "My keys ___ (be) on the kitchen table.", "are", "Keys is plural, so the Present Simple form of be is are.", "Is is singular; do are cannot replace the verb be."),
  choice("be-07", topics.be, "on weekdays", "___ you ready for the bus?", "Are", [["Are", null], ["Do", "Ready is an adjective, so the main verb is be, not an action verb."], ["Is", "The be form for you is are."], ["Does", "Does is not used to form questions with the verb be."]], "Use are with you, and invert it with the subject to make a question.", "Adjectives such as ready take be; do/does do not replace it."),
  blank("be-08", topics.be, "this week", "I ___ (not / be) at home this week; I'm staying with my sister.", "I'm not", "The negative with I is I am not, commonly contracted to I'm not.", "Don't is used with action verbs; aren't is not used with I.", ["I am not"]),
  choice("be-09", topics.be, "at the office", "The coffee machine ___ broken again.", "is", [["is", null], ["does", "Broken is an adjective here; use be, not the do auxiliary."], ["are", "Machine is singular, so use is."], ["has", "Has would need a different structure and does not mean is broken."]], "A singular subject with an adjective takes is.", "Use be to link the subject to a state or description."),
  blank("be-10", topics.be, "every afternoon", "The children ___ (not / be) tired after their swimming lesson.", "aren't", "Children is plural, so use are not, often contracted to aren't.", "Doesn't tired is ungrammatical; isn't would disagree with the plural subject.", ["are not"]),
  choice("be-11", topics.be, "meeting someone", "___ Elena your project partner this semester?", "Is", [["Is", null], ["Does", "Partner is a noun linked by be; does is not used here."], ["Are", "Elena is singular, so use is."], ["Do", "Do is not the verb needed to link Elena and her role."]], "Use is to ask whether a singular subject is something.", "For a be question, invert is and the subject instead of adding do."),
  blank("be-12", topics.be, "at this school", "We ___ (be) in the same English class.", "are", "Use are with we in a Present Simple statement.", "Is is singular; do not add do before be."),
  choice("be-13", topics.be, "on the map", "Those cafés ___ open on Sundays.", "are", [["are", null], ["is", "Those cafés is plural, so it needs are."], ["do", "Open is an adjective/state here; do cannot replace be."], ["does", "Does is an action-verb auxiliary, not the plural form of be."]], "Use are with the plural subject those cafés.", "Open describes a state, so use be rather than do/does."),
  blank("be-14", topics.be, "right now", "___ Omar in the library right now?", "Is", "A Present Simple be question inverts is and the singular subject: Is Omar...?", "Does Omar be is not a valid be question; be moves before the subject."),
  choice("be-15", topics.be, "after work", "My friends ___ very busy today.", "are", [["are", null], ["is", "Friends is plural, so the correct form is are."], ["do", "Busy is an adjective; use be to link the subject to it."], ["does", "Does cannot act as the verb be with an adjective."]], "Use are with the plural subject friends and the adjective busy.", "Do/does are not substitute forms of be."),
  blank("be-16", topics.be, "at the airport", "You ___ (not / be) late—we still have an hour.", "aren't", "The negative of are is are not, commonly contracted to aren't. You takes are.", "Don't late is not grammatical; isn't disagrees with you.", ["are not"]),

  choice("be-17", topics.be, "introductions", "During introductions, I ___ excited to meet everyone.", "am", [["am", null], ["is", "I always takes am, not is."], ["are", "Are goes with you, we, or they; this sentence uses I."], ["do", "Do is an action-verb helper, not a form of be."]], "Use am with I to describe a feeling or state.", "When be links I to a description, use am."),
  blank("be-18", topics.be, "on the map", "The library and the café ___ (be) opposite each other on the map.", "are", "The two places form a plural subject, so use are.", "Is is singular; do not use do/does instead of the verb be."),
  choice("be-19", topics.be, "right now", "___ your backpack heavy right now?", "Is", [["Is", null], ["Do", "Heavy is an adjective, so make the question with be, not do."], ["Are", "Backpack is singular and takes is."], ["Does", "Does helps with action verbs; it cannot replace be before an adjective."]], "For a be question, put is before a singular subject.", "Backpack is one thing, so use is rather than are."),
  blank("be-20", topics.be, "this week", "My brother ___ (not / be) at school this week; he's sick.", "isn't", "Use is not, often contracted to isn't, with the singular subject my brother.", "Don't is for action verbs; use isn't with the be verb.", ["is not"]),
  choice("be-21", topics.be, "in the photo", "These strawberries ___ fresh in the photo.", "are", [["are", null], ["is", "Strawberries is plural, so use are."], ["do", "Fresh describes a state; do cannot act as the verb be."], ["does", "Does is an action-verb helper, not a plural form of be."]], "Use are to link a plural subject with a description.", "The word these and the plural noun strawberries need are."),
  blank("be-22", topics.be, "at the airport", "The flight attendants ___ (be) kind to passengers at the airport.", "are", "Flight attendants is plural, so the Present Simple form of be is are.", "Is is for a singular subject; do not add do before be."),
  choice("be-23", topics.be, "in general", "The weather ___, in general, warm in early spring.", "is", [["are", "Weather is an uncountable singular noun, so it takes is."], ["is", null], ["do", "Warm describes the weather; use be, not the action auxiliary do."], ["does", "Does is not a form of be and cannot link weather to warm."]], "Use is with the singular noun weather and an adjective.", "Weather stays grammatically singular even when describing many days."),
  blank("be-24", topics.be, "on weekdays", "I ___ (be) nervous before presentations on weekdays.", "am", "Use am with I in a Present Simple be statement.", "Are is for you, we, and they; do not use do with the adjective nervous."),
  choice("be-25", topics.be, "in the photo", "___ your little sister at home in the photo?", "Is", [["Is", null], ["Does", "At home describes a state or location, so use be rather than does."], ["Are", "Sister is singular, so the question uses is."], ["Do", "Do is not used to form a question with the main verb be."]], "Put is before a singular subject to ask a be question.", "Use is with your little sister; do/does do not replace be."),
  blank("be-26", topics.be, "at this school", "We ___ (not / be) in the same class at this school.", "aren't", "Use are not, often contracted to aren't, with we.", "We takes are; don't is used with action verbs, not with be.", ["are not"]),
  choice("be-27", topics.be, "in the photo", "My glasses ___ on the desk in the photo.", "are", [["are", null], ["is", "Glasses is plural in this sentence, so use are."], ["do", "A location needs the verb be; do cannot replace it."], ["does", "Does is not the plural form of be."]], "Use are with plural nouns to say where something is.", "Although glasses can describe one object, the noun takes a plural verb."),
  blank("be-28", topics.be, "in the photo", "The final pages ___ (be) missing in the photo.", "are", "Pages is plural, so use are in the Present Simple.", "Is is singular; do not add do before the adjective missing."),
  choice("be-29", topics.be, "meeting someone", "When meeting someone, you ___ patient with their questions.", "are", [["are", null], ["am", "You takes are, not am."], ["is", "Is is for he, she, or it; use are with you."], ["do", "Patient is an adjective, so the sentence needs be rather than do."]], "Use are with you to describe a quality or state.", "Adjectives such as patient take be; do/does cannot replace it."),
  blank("be-30", topics.be, "on Sundays", "___ this restaurant open on Sundays?", "Is", "This restaurant is singular; move is before the subject to make a question.", "Does this restaurant be is incorrect; be itself moves before the subject."),
  choice("be-31", topics.be, "usually", "The weather ___ usually mild in early spring.", "is", [["are", "Weather is singular, so use is."], ["is", null], ["does", "Mild is an adjective, so use be rather than the action auxiliary does."], ["do", "Do does not link a subject to an adjective."]], "Use is with the singular subject weather and the adjective mild.", "Weather is treated as an uncountable singular noun."),
  blank("be-32", topics.be, "right now", "My phone ___ (not / be) in my bag right now; it's on the table.", "isn't", "The singular subject phone takes is not, commonly contracted to isn't.", "A negative with be uses isn't; don't is for action verbs.", ["is not"]),

  // Past Continuous — background actions and interruptions in the past.
  choice("past-01", topics.past, "yesterday at 8 PM", "I ___ dinner when the lights went out.", "was cooking", [["was cooking", null], ["cooked", "The sentence describes an action already in progress when another event happened."], ["were cooking", "I takes was, not were."], ["am cooking", "The event is set in the past, so use a past form of be."]], "Use was + verb-ing for an action in progress when a past event interrupted it.", "The shorter event (the lights went out) is Past Simple; the background action is Past Continuous."),
  blank("past-02", topics.past, "at noon yesterday", "They ___ (walk) home at noon yesterday.", "were walking", "Use were + verb-ing with they for an action in progress at a specific past time.", "Was disagrees with they; walked alone does not emphasize the ongoing action."),
  choice("past-03", topics.past, "while I was studying", "While I ___, my brother was listening to music.", "was studying", [["was studying", null], ["studied", "While introduces an ongoing background action here, so the Past Continuous fits."], ["were studying", "I takes was, not were."], ["am studying", "Both actions are set in the past, so use was/were."]], "Two actions happening at the same time in the past can both use the Past Continuous.", "Use was with I; while often introduces an action in progress."),
  blank("past-04", topics.past, "at 6 o'clock last night", "The children ___ (not / sleep) at 6 o'clock last night.", "weren't sleeping", "The negative Past Continuous is were not + verb-ing with the plural subject children.", "Didn't sleep is Past Simple, not the requested ongoing action; wasn't disagrees with a plural subject.", ["were not sleeping"]),
  choice("past-05", topics.past, "when the phone rang", "She ___ a shower when the phone rang.", "was taking", [["was taking", null], ["took", "The shower was already in progress when the phone rang."], ["were taking", "She takes was, not were."], ["is taking", "The interruption happened in the past, so use was, not is."]], "Use was taking for the longer action in progress; the phone rang is the interruption.", "A Past Simple event can interrupt a Past Continuous action."),
  blank("past-06", topics.past, "at 10 PM last Saturday", "We ___ (drive) through the mountains at 10 PM last Saturday.", "were driving", "We takes were; add -ing to drive (drop final e) for the action in progress.", "Was is for I/he/she/it; drove is Past Simple rather than the ongoing form."),
  choice("past-07", topics.past, "at that moment", "What ___ you ___ when I saw you?", "were / doing", [["were / doing", null], ["did / do", "This asks about the action in progress at the moment of seeing, not just a completed event."], ["was / doing", "You takes were, not was."], ["are / doing", "Saw sets the situation in the past, so use were."]], "A Past Continuous question uses was/were + subject + verb-ing.", "Use were with you and keep the main verb in the -ing form."),
  blank("past-08", topics.past, "when the storm began", "The sailors ___ (not / expect) such rough weather when the storm began.", "weren't expecting", "The expectation was ongoing at the moment the storm began: were not + expecting.", "Didn't expect is possible for a different emphasis, but this exercise asks for the ongoing background; wasn't disagrees with sailors.", ["were not expecting"]),
  choice("past-09", topics.past, "while the guests arrived", "I ___ the table while my sister was greeting the guests.", "was setting", [["was setting", null], ["set", "The table-setting was an action in progress alongside another past action."], ["were setting", "I takes was, not were."], ["am setting", "The other past action establishes a past time frame."]], "Use Past Continuous for two actions happening at the same time in the past.", "While links the ongoing background action to the other ongoing action."),
  blank("past-10", topics.past, "at 7:30 this morning", "It ___ (snow) at 7:30 this morning, but it stopped by nine.", "was snowing", "Use was + verb-ing for an action in progress at a particular past time.", "Snowed can report the event as a whole; the time marker asks what was in progress then."),
  choice("past-11", topics.past, "when the alarm sounded", "The students ___ quietly when the fire alarm sounded.", "were reading", [["were reading", null], ["read", "The reading was underway when the alarm sounded."], ["was reading", "Students is plural, so use were."], ["are reading", "The alarm sounded in the past; use were rather than are."]], "Use were + verb-ing for a plural subject's ongoing action in the past.", "The alarm sounded is the short event; reading is the background action."),
  blank("past-12", topics.past, "all afternoon yesterday", "My father ___ (repair) the garden fence all afternoon yesterday.", "was repairing", "The action was in progress over a period in the past; father takes was.", "Were repairing disagrees with the singular subject; repaired does not emphasize duration."),
  choice("past-13", topics.past, "when the door opened", "We ___ about the surprise when Nina walked into the room.", "were talking", [["were talking", null], ["talked", "The conversation was already happening when Nina arrived."], ["was talking", "We takes were, not was."], ["are talking", "Walked places the situation in the past, not the present."]], "Use were talking for the ongoing action interrupted by Nina's arrival.", "The Past Simple marks the punctual event; the Past Continuous gives the background."),
  blank("past-14", topics.past, "at midnight", "The neighbours ___ (play) loud music at midnight.", "were playing", "Neighbours is plural; use were + playing for an action in progress at midnight.", "Was playing is singular; played does not show the action was underway then."),
  choice("past-15", topics.past, "while the train was moving", "___ the passengers ___ their seatbelts while the train was moving?", "Were / wearing", [["Were / wearing", null], ["Did / wear", "The question is about an action in progress at that past time, not a completed event."], ["Was / wearing", "Passengers is plural, so the auxiliary must be were."], ["Are / wearing", "The train was moving, so the question also needs a past auxiliary."]], "Form a Past Continuous question with were + subject + verb-ing.", "Use were with passengers, and do not use did for this continuous tense."),
  blank("past-16", topics.past, "when I called", "What ___ Alex ___ (do) when you called him?", "was / doing", "Use was + subject + verb-ing in a Past Continuous question about the background action.", "Did Alex do asks about a completed event; was Alex doing asks what was in progress."),

  choice("past-17", topics.past, "at 6 o'clock last night", "We ___ a documentary when the power failed at 6 o'clock last night.", "were watching", [["were watching", null], ["watched", "Watching was already in progress when the power failed."], ["was watching", "We takes were, not was."], ["are watching", "The power failure happened in the past, so use were."]], "Use were + verb-ing for the longer action interrupted by a past event.", "The power failed is the short event; watching gives the background."),
  blank("past-18", topics.past, "at noon yesterday", "Her parents ___ (clean) the kitchen at noon yesterday while the baby slept.", "were cleaning", "Use were + verb-ing with the plural subject parents for an action in progress then.", "Was disagrees with parents; cleaned does not show the action was underway."),
  choice("past-19", topics.past, "at that moment", "The players ___ at that moment while the coach spoke.", "were resting", [["were resting", null], ["rested", "At that moment asks what was in progress, so use the continuous."], ["was resting", "Players is plural and needs were."], ["are resting", "The coach spoke in the past, so use a past auxiliary."]], "Use were + verb-ing for an action in progress at a specific past moment.", "Players is plural, and resting is the ongoing background action."),
  blank("past-20", topics.past, "when the phone rang", "I ___ (not / listen) when the phone rang, so I missed the message.", "wasn't listening", "Use was not + verb-ing with I for an action that was not in progress then.", "I takes was, not were; use the -ing form after the negative auxiliary.", ["was not listening"]),
  choice("past-21", topics.past, "at midnight", "___ the neighbours watching a film at midnight?", "Were", [["Were", null], ["Was", "Neighbours is plural, so the question needs were."], ["Did", "The question asks what was in progress, so use the Past Continuous, not did."], ["Are", "At midnight sets the question in the past, so use were."]], "Form a Past Continuous question with were before a plural subject.", "The -ing form watching shows an ongoing past action, so do not use did."),
  blank("past-22", topics.past, "at noon yesterday", "My sister ___ (read) while I was setting the table at noon yesterday.", "was reading", "Use was + verb-ing with the singular subject sister for a simultaneous past action.", "Sister is singular and needs was; read alone does not show an ongoing action."),
  choice("past-23", topics.past, "when the alarm sounded", "The birds ___ over the lake when the alarm sounded.", "were flying", [["were flying", null], ["flew", "The flying was in progress when the alarm sounded."], ["was flying", "Birds is plural, so use were."], ["are flying", "The alarm sounded in the past, so the auxiliary must be were."]], "Use were + verb-ing with a plural subject for the action interrupted in the past.", "The alarm sounded is the short event; the birds' flight is the background action."),
  blank("past-24", topics.past, "at 7:30 this morning", "What ___ you ___ (do) at 7:30 this morning while the train was delayed?", "were / doing", "Use were + subject + verb-ing to ask about an action in progress then.", "You takes were in a past continuous question; the main verb is doing."),
  choice("past-25", topics.past, "at noon yesterday", "The workers ___ the road at noon yesterday when a car stopped.", "were repairing", [["were repairing", null], ["repaired", "The roadwork was already in progress when the car stopped."], ["was repairing", "Workers is plural, so use were."], ["are repairing", "At noon yesterday sets the action in the past, not the present."]], "Use were + verb-ing for a plural subject's ongoing action in the past.", "The car stopped is the interruption; the workers were already repairing the road."),
  blank("past-26", topics.past, "when the door opened", "We ___ (not / talk) when the door opened; we were listening to music.", "weren't talking", "Use were not + verb-ing with we for an action that was not happening then.", "We takes were; didn't talk is not the requested ongoing past form.", ["were not talking"]),
  choice("past-27", topics.past, "at 10 PM last Saturday", "I ___ home at 10 PM last Saturday when I saw the accident.", "was cycling", [["was cycling", null], ["cycled", "The cycling was in progress when I saw the accident."], ["were cycling", "I takes was, not were."], ["am cycling", "Last Saturday sets the action in the past, so use was."]], "Use was + verb-ing with I for the longer past action interrupted by another event.", "Saw is the short event; cycling describes what was already happening."),
  blank("past-28", topics.past, "while the train was moving", "The dog ___ (bark) while the train was moving through the station.", "was barking", "Use was + verb-ing with the singular subject dog for an action in progress.", "Dog takes was, not were; barking needs the -ing ending."),
  choice("past-29", topics.past, "at that moment", "The alarm sounded; Maya ___ a book in bed at that moment.", "was reading", [["was reading", null], ["read", "At that moment asks what was in progress, rather than reporting a complete event."], ["were reading", "Maya is singular, so use was."], ["is reading", "The alarm sounded in the past, so use was, not is."]], "Use was + verb-ing for a singular subject's action in progress in the past.", "Maya was already reading when the alarm sounded."),
  blank("past-30", topics.past, "when I called", "The passengers ___ (wait) when I called the station.", "were waiting", "Use were + verb-ing with passengers for the action in progress when I called.", "Passengers is plural, so use were; waiting needs the -ing form."),
  choice("past-31", topics.past, "when the storm began", "The sailors ___ the sails when the storm began.", "were lowering", [["were lowering", null], ["lowered", "The sailors were already lowering the sails when the storm began."], ["was lowering", "Sailors is plural, so use were."], ["are lowering", "The storm began in the past, so use were rather than are."]], "Use were + verb-ing for the action already underway when another past event happened.", "The storm began is the short event; lowering the sails is the background action."),
  blank("past-32", topics.past, "at that moment", "The children ___ (not / pay) attention at that moment while the teacher was speaking.", "weren't paying", "Use were not + verb-ing with children for a negative action in progress in the past.", "Children is plural, so use weren't; the main verb needs -ing.", ["were not paying"]),
];

questionBank.push(...phrasalQuestions, ...identifyQuestions);

for (const question of questionBank) {
  question.mode ??= "practice";
  if (!question.difficulty) {
    const number = Number(question.id.match(/\d+$/)?.[0] ?? 1);
    question.difficulty = number <= 8 ? "basic" : number <= 20 ? "intermediate" : "advanced";
  }
}

const glossaryByContext = {
  "every weekday": { meaning: "cada día de lunes a viernes", note: "Señala una rutina que se repite." },
  "on Sundays": { meaning: "los domingos", note: "Indica algo que suele pasar cada domingo." },
  usually: { meaning: "normalmente; por lo general" },
  "every morning": { meaning: "todas las mañanas" },
  "scientific fact": { meaning: "hecho científico; algo comprobado" },
  "twice a week": { meaning: "dos veces por semana" },
  often: { meaning: "a menudo; muchas veces" },
  "at the weekend": { meaning: "el fin de semana" },
  always: { meaning: "siempre" },
  never: { meaning: "nunca" },
  "in general": { meaning: "en general; hablando de lo habitual" },
  "every winter": { meaning: "todos los inviernos" },
  "on Mondays": { meaning: "los lunes" },
  "every year": { meaning: "todos los años" },
  "most evenings": { meaning: "la mayoría de las tardes/noches" },
  "right now": { meaning: "ahora mismo; justo en este momento", note: "Apunta a algo que ocurre mientras hablamos." },
  "at the moment": { meaning: "en este momento" },
  "this week": { meaning: "esta semana" },
  "tomorrow evening": { meaning: "mañana por la tarde/noche" },
  "Look!": { meaning: "¡Mira!", note: "Llama la atención sobre algo que está pasando ahora." },
  "these days": { meaning: "últimamente; en estos días" },
  "at present": { meaning: "actualmente; por ahora" },
  "this afternoon": { meaning: "esta tarde" },
  currently: { meaning: "actualmente; en este momento" },
  "next Friday": { meaning: "el próximo viernes" },
  "this month": { meaning: "este mes" },
  tonight: { meaning: "esta noche" },
  "this evening": { meaning: "esta tarde/noche" },
  introductions: { meaning: "presentaciones; cuando conoces a alguien" },
  "at 9 a.m.": { meaning: "a las nueve de la mañana" },
  "in the photo": { meaning: "en la foto" },
  "on weekdays": { meaning: "entre semana; de lunes a viernes" },
  "at the office": { meaning: "en la oficina" },
  "every afternoon": { meaning: "todas las tardes" },
  "meeting someone": { meaning: "al conocer o encontrarte con alguien" },
  "at this school": { meaning: "en esta escuela" },
  "on the map": { meaning: "en el mapa" },
  "after work": { meaning: "después del trabajo" },
  "at the airport": { meaning: "en el aeropuerto" },
  "yesterday at 8 PM": { meaning: "ayer a las ocho de la noche" },
  "at noon yesterday": { meaning: "ayer al mediodía" },
  "while I was studying": { meaning: "mientras yo estudiaba" },
  "at 6 o'clock last night": { meaning: "anoche a las seis" },
  "when the phone rang": { meaning: "cuando sonó el teléfono" },
  "at 10 PM last Saturday": { meaning: "el sábado pasado a las diez de la noche" },
  "at that moment": { meaning: "en aquel momento" },
  "when the storm began": { meaning: "cuando empezó la tormenta" },
  "while the guests arrived": { meaning: "mientras llegaban los invitados" },
  "at 7:30 this morning": { meaning: "hoy por la mañana a las siete y media" },
  "when the alarm sounded": { meaning: "cuando sonó la alarma" },
  "all afternoon yesterday": { meaning: "toda la tarde de ayer" },
  "when the door opened": { meaning: "cuando se abrió la puerta" },
  "at midnight": { meaning: "a medianoche" },
  "while the train was moving": { meaning: "mientras el tren estaba en movimiento" },
  "when I called": { meaning: "cuando llamé" },
};

const glossaryByQuestion = {
  "ps-01": { phrase: "bus", meaning: "autobús; un vehículo grande que lleva pasajeros" },
  "ps-03": { phrase: "coffee", meaning: "café; una bebida caliente" },
  "ps-05": { phrase: "sea level", meaning: "nivel del mar; la altura promedio del océano" },
  "ps-07": { phrase: "video games", meaning: "videojuegos" },
  "ps-09": { phrase: "emails", meaning: "correos electrónicos" },
  "ps-10": { phrase: "meat", meaning: "carne; alimento que viene de animales" },
  "ps-11": { phrase: "trains", meaning: "trenes" },
  "ps-16": { phrase: "homework", meaning: "tarea que se hace para la escuela" },
  "pc-01": { phrase: "baby", meaning: "bebé; un niño muy pequeño" },
  "pc-03": { phrase: "aunt", meaning: "tía; la hermana de tu mamá o papá" },
  "pc-07": { phrase: "so loudly", meaning: "tan fuerte; con mucho volumen" },
  "pc-09": { phrase: "final exams", meaning: "exámenes finales; pruebas al terminar un curso" },
  "pc-13": { phrase: "hotel", meaning: "hotel; un lugar donde puedes alojarte" },
  "pc-15": { phrase: "instructions", meaning: "instrucciones; pasos que explican qué hacer" },
  "be-01": { phrase: "small town", meaning: "pueblo pequeño" },
  "be-03": { phrase: "neighbours", meaning: "vecinos; personas que viven cerca de ti" },
  "be-05": { phrase: "software designer", meaning: "diseñador o diseñadora de programas de computadora" },
  "be-06": { phrase: "kitchen table", meaning: "mesa de la cocina" },
  "be-07": { phrase: "ready", meaning: "listo o lista; preparado para algo" },
  "be-09": { phrase: "coffee machine", meaning: "máquina para preparar café" },
  "be-10": { phrase: "swimming lesson", meaning: "clase para aprender a nadar" },
  "be-11": { phrase: "project partner", meaning: "compañero o compañera de proyecto" },
  "be-12": { phrase: "English class", meaning: "clase de inglés" },
  "be-13": { phrase: "open", meaning: "abiertos; disponibles para que entre la gente" },
  "be-15": { phrase: "busy", meaning: "ocupado; con muchas cosas que hacer" },
  "be-16": { phrase: "late", meaning: "tarde; después de la hora esperada" },
  "past-01": { phrase: "the lights went out", meaning: "se apagaron las luces" },
  "past-03": { phrase: "listening to music", meaning: "escuchando música" },
  "past-07": { phrase: "saw you", meaning: "te vi" },
  "past-09": { phrase: "greeting the guests", meaning: "saludando a las personas invitadas" },
  "past-11": { phrase: "fire alarm", meaning: "alarma que avisa de un incendio" },
  "past-13": { phrase: "walked into the room", meaning: "entró en la habitación" },
  "past-16": { phrase: "called him", meaning: "lo llamaste por teléfono" },
};

for (const question of questionBank) {
  const definition = glossaryByQuestion[question.id] ?? glossaryByContext[question.context];
  if (!question.glossary && definition) question.glossary = [{ phrase: definition.phrase ?? question.context, ...definition }];
}

const inspirationByQuestion = new Map([
  ["ps-06", {
    text: "Una página puede cuidar un pensamiento hasta que encuentre palabras.",
    credit: "Alejandra Pizarnik",
  }],
  ["ps-13", {
    text: "Cada mente curiosa merece espacio para hacer una pregunta más.",
    credit: "Sor Juana Inés de la Cruz",
  }],
  ["pc-02", {
    text: "Una pregunta valiente puede abrir una puerta al conocimiento.",
    credit: "Hypatia",
  }],
  ["be-05", {
    text: "Aprender también pertenece a quien quiere leer el mundo.",
    credit: "Mary Wollstonecraft",
  }],
  ["past-09", {
    text: "Nos vamos haciendo con cada decisión que tomamos.",
    credit: "Simone de Beauvoir",
  }],
  ["pc-03", {
    text: "Un saludo amable puede hacer menos extraño un lugar nuevo.",
    credit: "Chobits",
  }],
  ["be-14", {
    text: "La ternura empieza cuando preguntamos qué necesita la otra persona.",
    credit: "Chobits",
  }],
  ["past-15", {
    text: "La amistad deja espacio para escuchar otra respuesta.",
    credit: "Chobits",
  }],
  ["pc-04", {
    text: "“Don't give up so soon, Hachiko. Life is about falling down again and again and getting back up.”",
    credit: "NANA ·",
  }],
  ["pc-07", {
    text: "“Sometimes I wonder whether we'll ever truly understand each other, or whether we're just content not to be alone.”",
    credit: "NANA ·",
  }],
  ["past-13", {
    text: "“People often say that only true friends argue, but arguments are really just a clash of egos between two people.”",
    credit: "NANA ·",
  }],
]);

for (const question of questionBank) {
  const inspiration = inspirationByQuestion.get(question.id);
  if (inspiration) question.inspiration = inspiration;
}

export const normalizeAnswer = (value) => value
  .toLowerCase()
  .replace(/[’‘]/g, "'")
  .replace(/[.!?,;:]/g, "")
  .replace(/\s*\/\s*/g, " ")
  .replace(/\s+/g, " ")
  .trim();

export function isCorrectAnswer(question, value) {
  const expected = question.accepted ?? [question.answer];
  const answer = normalizeAnswer(value);
  return expected.some((candidate) => normalizeAnswer(candidate) === answer);
}