/* ============================================================
   GLASSWORKS · Lesson 1 · My first lab call
   PART 1 = the content (easy to edit) · PART 2 = the engine
   Colour code inside sentences:
   [s:subject] [v:verb] [e:ending] [h:helper] [o:rest]
   ============================================================ */
"use strict";

/* ---------- WORD LAB : category | icon | word | stress | French | definition | example | example in French ---------- */
const CATS = { lab: ["🔬", "In the lab", "Au laboratoire"], people: ["👷", "Jobs & people", "Métiers et personnes"], phone: ["📞", "On the phone", "Au téléphone"], time: ["🔢", "Numbers & deadlines", "Chiffres et délais"], me: ["🙋", "About me", "Parler de moi"] };
const WORDS = `lab|🧪|sample|SAM-ple|un échantillon|a small piece that you test|I check glass samples every morning.|Je contrôle des échantillons de verre chaque matin.
lab|🪟|pane|PANE|une vitre|a flat piece of glass, for example in a window|This pane has a small scratch.|Cette vitre a une petite rayure.
lab|📄|report|re-PORT|un rapport|a document that explains your results|I write a report after each test.|Je rédige un rapport après chaque essai.
lab|📊|result|re-ZULT|un résultat|the information you get at the end of a test|The results are in the report.|Les résultats sont dans le rapport.
lab|🔬|laboratory|la-BO-ra-tory (UK) · LAB-ra-tory (US)|un laboratoire|a room where people do scientific tests|I work in a glass testing laboratory.|Je travaille dans un laboratoire d’essais du verre.
lab|📏|thickness|THICK-ness|l’épaisseur|how thick something is|We measure the thickness in millimetres.|Nous mesurons l’épaisseur en millimètres.
lab|📦|batch|BATCH|un lot|a group of products made at the same time|This batch is ready for the test.|Ce lot est prêt pour l’essai.
people|👩‍🔬|quality technician|QUA-li-ty tech-NI-cian|une technicienne qualité|a person who checks that products are good|I am a quality technician.|Je suis technicienne qualité.
people|🧑‍💼|manager|MA-na-ger|un(e) responsable|the person who leads a team|My manager reads my reports.|Mon responsable lit mes rapports.
people|🤝|colleague|COL-league|un(e) collègue|a person who works with you|My colleague in Milan speaks quickly.|Ma collègue de Milan parle vite.
people|🛒|customer|CUS-to-mer|un(e) client(e)|a person or company that buys your products|The customer wants a certificate.|Le client veut un certificat.
people|🏢|department|de-PART-ment|un service|one part of a company|I work in the quality department.|Je travaille au service qualité.
people|⚙️|engineer|en-gi-NEER|un(e) ingénieur(e)|a person who designs machines or products|She is an engineer in Osaka.|Elle est ingénieure à Osaka.
phone|🔁|to repeat|re-PEAT|répéter|to say something again|Could you repeat the number, please?|Pourriez-vous répéter le numéro, s’il vous plaît ?
phone|📲|to call back|call BACK|rappeler|to phone someone again later|I’ll call you back this afternoon.|Je vous rappellerai cet après-midi.
phone|🔤|to spell|SPELL|épeler|to say the letters of a word|Could you spell your name, please?|Pourriez-vous épeler votre nom ?
phone|⏸️|to hold on|hold ON|patienter, ne pas quitter|to wait for a moment on the phone|Could you hold on a moment, please?|Pourriez-vous patienter un instant ?
phone|✅|to confirm|con-FIRM|confirmer|to say that something is correct or certain|Please confirm by email.|Merci de confirmer par courriel.
phone|📡|a bad line|bad LINE|une mauvaise ligne|a phone connection that is not clear|Sorry, it’s a bad line. I can’t hear you.|Désolée, la ligne est mauvaise. Je ne vous entends pas.
time|⏰|deadline|DEAD-line|une date limite|the last day or time to finish something|The deadline is Thursday.|La date limite est jeudi.
time|📅|by Thursday|by THURS-day|d’ici jeudi, jeudi au plus tard|on Thursday or before, but not later|I need the report by Thursday.|J’ai besoin du rapport jeudi au plus tard.
time|🏷️|reference number|RE-fe-rence num-ber|un numéro de référence|the number that identifies an order or a sample|What is the reference number?|Quel est le numéro de référence ?
time|1️⃣|fourteen|four-TEEN|quatorze|the number 14, with a strong and long ending|The report is for sample fourteen.|Le rapport concerne l’échantillon quatorze.
time|4️⃣|forty|FOR-ty|quarante|the number 40, with a strong beginning (no “u”!)|We have forty samples today.|Nous avons quarante échantillons aujourd’hui.
time|🚀|as soon as possible|as SOON as POS-si-ble|dès que possible|very quickly, at the first opportunity|I’ll send it as soon as possible.|Je l’enverrai dès que possible.
me|🎓|degree|de-GREE|un diplôme (études supérieures)|the qualification you get after university or college|I have a degree in chemistry.|J’ai un diplôme en chimie.
me|💼|experience|ex-PE-rience|l’expérience|what you learned from years of work|I have experience in quality control.|J’ai de l’expérience en contrôle qualité.
me|📋|duty|DU-ty|une mission, une tâche|a thing you must do in your job|My main duties are testing and reporting.|Mes missions principales sont les essais et les rapports.
me|💪|skill|SKILL|une compétence|something you can do well|Precision is an important skill in my job.|La précision est une compétence importante dans mon métier.
me|🚴|cycling|CY-cling|le vélo, le cyclisme|the sport or activity of riding a bike|I enjoy cycling at the weekend.|J’aime faire du vélo le week-end.
me|🥾|hiking|HI-king|la randonnée|the activity of walking in nature|Hiking helps me relax.|La randonnée m’aide à me détendre.
me|🎯|goal|GOAL|un objectif|something you want to do in the future|My goal is to speak with confidence.|Mon objectif est de parler avec assurance.`.split("\n").map(l => { const [c, i, w, st, fr, d, ex, exf] = l.split("|"); return { c, i, w, st, fr, d, ex, exf }; });

/* ---------- PRESENTATION BUILDER ---------- */
const BUILD = {
  town: "Saint-Avold",
  steps: [
    { k: "home", i: "🏡", t: "Home", fr: "Où j’habite", o: [
      ["🧭", "in the east of France", "dans l’est de la France", "I live in {town}, in the east of France.", "I live in {town}, in the east of France, not far from the German border."],
      ["🌳", "a small town", "une petite ville", "I live in {town}. It’s a small town in France.", "I live in {town}, which is a small town in the east of France."],
      ["🚗", "home and work", "domicile et travail", "I live in {town} and I drive to work.", "I live in {town} and I drive to work every day, so I often listen to English in the car."],
      ["📏", "a few kilometres from the centre", "à quelques kilomètres du centre", "", ""],
      ["🌲", "surrounded by forests", "entourée de forêts", "", ""],
      ["🛣️", "only one road in and out", "une seule route pour entrer et sortir", "", ""]] },
    { k: "job", i: "👩‍🔬", t: "My job", fr: "Mon métier", o: [
      ["🔎", "quality technician", "technicienne qualité", "I’m a quality technician.", "I work as a quality technician."],
      ["🧪", "laboratory technician", "technicienne de laboratoire", "I’m a laboratory technician.", "I work as a laboratory technician."],
      ["✅", "quality control specialist", "spécialiste contrôle qualité", "I’m a quality control specialist.", "I specialise in quality control."],
      ["👥", "team leader", "cheffe d’équipe", "I’m a team leader in quality control.", "I lead a small team in quality control."]] },
    { k: "place", i: "🏭", t: "My workplace", fr: "Mon lieu de travail", o: [
      ["🔬", "a glass testing laboratory", "un laboratoire d’essais du verre", "I work in a glass testing laboratory.", "I’m based in a laboratory where we test different types of glass."],
      ["🌍", "an international company", "une entreprise internationale", "I work for an international company.", "I work for an international company."],
      ["🏢", "the quality department", "le service qualité", "I work in the quality department.", "I’m part of the quality department, which works closely with production."]] },
    { k: "years", i: "⏳", t: "My experience", fr: "Mon expérience", num: 1, o: [
      ["💼", "years in quality", "années dans la qualité", "I have {y} years of experience in quality control.", "I’ve worked in quality control for {y} years."],
      ["🪟", "years in the glass industry", "années dans le verre", "I have {y} years of experience in the glass industry.", "I’ve been in the glass industry for {y} years, so I know our products very well."],
      ["🏭", "years in the same company", "années dans la même entreprise", "I have {y} years of experience in my company.", "I’ve worked for the same company for {y} years."]] },
    { k: "before", i: "↩️", t: "Before this job", fr: "Mon parcours avant", o: [
      ["⚙️", "in production", "en production", "Before, I worked in production.", "Before that, I worked in production, so I understand how the glass is made."],
      ["🧫", "in another laboratory", "dans un autre laboratoire", "Before, I worked in another laboratory.", "Before that, I worked in another laboratory, where I learned to be very precise."],
      ["🗂️", "in an office", "dans un bureau", "Before, I worked in an office.", "Before that, I worked in an office, where I learned to be well organised."],
      ["💬", "with customers", "avec des clients", "Before, I worked with customers.", "Before that, I worked with customers, so I’m comfortable talking to people."],
      ["🗓️", "in production planning", "en planification", "Before, I worked in production planning.", "Before that, I worked in production planning, so I know how to organise my work."]] },
    { k: "study", i: "🎓", t: "My qualifications", fr: "Mes diplômes", field: 1, o: [
      ["🛠️", "vocational diploma (Bac pro)", "Bac professionnel", "I have a vocational diploma{f}.", "I have a vocational diploma{f}, and I continue to learn at work."],
      ["📘", "two-year technical degree (BTS, DUT)", "BTS ou DUT", "I have a two-year technical degree{f}.", "After school, I completed a two-year technical degree{f}."],
      ["🎓", "bachelor’s degree (Licence, BUT)", "Licence ou BUT", "I have a bachelor’s degree{f}.", "I went to university, where I got a bachelor’s degree{f}."],
      ["🏅", "master’s degree", "Master", "I have a master’s degree{f}.", "I went to university, where I got a master’s degree{f}."],
      ["🤝", "training at work", "formation interne", "I learned my job at work.", "I learned my job through training at work, with experienced colleagues."]] },
    { k: "duty", i: "📋", t: "What I do", fr: "Mes missions", o: [
      ["🔎", "check glass samples", "contrôler des échantillons", "check glass samples", "checking glass samples"],
      ["📊", "review test results", "analyser les résultats", "review test results", "reviewing test results"],
      ["🎨", "check the colour of the glass", "vérifier la couleur du verre", "check the colour of the glass", "checking the colour of the glass"],
      ["📏", "measure thickness", "mesurer l’épaisseur", "measure thickness", "measuring thickness"],
      ["📝", "write reports", "rédiger des rapports", "write reports", "writing reports"],
      ["🧪", "prepare samples", "préparer des échantillons", "prepare samples", "preparing samples"],
      ["📞", "answer questions from colleagues", "répondre aux collègues", "answer questions from colleagues", "answering questions from colleagues"],
      ["⭐", "check the quality of our products", "contrôler la qualité des produits", "check the quality of our products", "checking the quality of our products"],
      ["🔬", "analyse a lot of samples", "analyser beaucoup d’échantillons", "analyse a lot of samples", "analysing a lot of samples"],
      ["⚙️", "check the technical aspects", "vérifier les aspects techniques", "check the technical aspects", "checking the technical aspects"],
      ["📐", "make sure that everything meets the standards", "vérifier la conformité aux normes", "make sure that everything meets the standards", "making sure that everything meets the standards"],
      ["🗓️", "plan the work", "planifier le travail", "plan the work", "planning the work"]] },
    { k: "strong", i: "💪", t: "My strengths", fr: "Mes qualités", o: [
      ["🎯", "precise", "précise", "precise", "precise"], ["🗂️", "organised", "organisée", "organised", "organised"], ["🧘", "patient", "patiente", "patient", "patient"], ["🔒", "reliable", "fiable", "reliable", "reliable"], ["💡", "curious", "curieuse", "curious", "curious"], ["🌊", "calm under pressure", "calme sous pression", "calm under pressure", "calm under pressure"],
      ["🧭", "independent", "autonome", "independent", "independent"], ["🤝", "helpful", "serviable", "helpful", "helpful"], ["⏰", "punctual", "ponctuelle", "punctual", "punctual"]] },
    { k: "fun", i: "🚴", t: "What I enjoy", fr: "Mes loisirs", o: [
      ["🚴", "cycling", "le vélo", "cycling", "cycling"], ["🥾", "hiking", "la randonnée", "hiking", "hiking"], ["🎵", "going to concerts", "aller à des concerts", "going to concerts", "going to concerts"], ["🎿", "watching biathlon", "regarder le biathlon", "watching biathlon", "watching biathlon"], ["📚", "reading", "la lecture", "reading", "reading"], ["🍳", "cooking", "la cuisine", "cooking", "cooking"], ["🌷", "gardening", "le jardinage", "gardening", "gardening"], ["✈️", "travelling", "voyager", "travelling", "travelling"],
      ["🌲", "walking in the forest", "marcher en forêt", "walking in the forest", "walking in the forest"], ["👨‍👩‍👧", "spending time with my family", "passer du temps en famille", "spending time with my family", "spending time with my family"], ["🎬", "watching films", "regarder des films", "watching films", "watching films"], ["🏊", "swimming", "nager", "swimming", "swimming"]] },
    { k: "goal", i: "🎯", t: "My English goal", fr: "Mon objectif", o: [
      ["💨", "understand fast speakers", "comprendre quand on parle vite", "I want to understand my colleagues when they speak quickly.", "I’m learning English because I’d like to understand my colleagues when they speak quickly."],
      ["🌍", "understand different accents", "comprendre les accents", "I want to understand different accents.", "I’d like to understand different accents so I can speak more confidently with colleagues abroad."],
      ["📞", "feel confident on the phone", "être à l’aise au téléphone", "I want to feel confident on the phone.", "My goal is to feel confident on the phone, even when the line is bad."],
      ["🏆", "pass the CLOE test", "réussir le CLOE", "I want to pass the CLOE test.", "I’m preparing for the CLOE test, and I’d like to use my English at work every week."],
      ["🗣️", "speak in meetings", "parler en réunion", "I want to speak in meetings.", "I’d like to take part in meetings in English."]] },
    { k: "ask", i: "❓", t: "My question", fr: "Ma question", o: [
      ["🔄", "What about you?", "Et vous ?", "What about you? What do you do?", "What about you? What does your job involve?"],
      ["📍", "Where are you based?", "Où travaillez-vous ?", "And you? Where do you work?", "And you? Where are you based?"],
      ["⏳", "How long…?", "Depuis combien de temps ?", "And you? Do you like your job?", "And you? How long have you worked there?"]] }
  ],
  fields: [["", "no detail", "sans précision"], ["in chemistry", "chemistry", "chimie"], ["in materials science", "materials science", "matériaux"], ["in physics", "physics", "physique"], ["in quality management", "quality management", "gestion de la qualité"], ["in industrial maintenance", "industrial maintenance", "maintenance industrielle"], ["in administration", "administration", "administration"]],
  // situation: opening + the pieces it keeps
  scenes: {
    meeting: ["🤝", "In a meeting", "En réunion", "Hello everyone. I’m Valérie.", "Good morning, everyone. My name’s Valérie, and I’m happy to meet you all.", "Thank you!", "Thank you. I’m looking forward to working with you.", null],
    phone: ["📞", "On the phone", "Au téléphone", "Hello, this is Valérie.", "Good morning, this is Valérie from the quality laboratory.", "", "", ["job", "place", "duty", "ask"]],
    coffee: ["☕", "At the coffee machine", "À la machine à café", "Hi! I’m Valérie. Nice to meet you.", "Hi! I’m Valérie. I don’t think we’ve met before.", "", "", ["home", "job", "fun", "ask"]],
    exam: ["🏆", "In the CLOE oral", "À l’oral du CLOE", "Hello. My name is Valérie.", "Hello. My name is Valérie, and I’d like to tell you a little about myself.", "Thank you for listening.", "That’s a short summary of who I am. Thank you for listening.", ["home", "job", "place", "years", "before", "study", "duty", "strong", "fun", "goal"]]
  },
  start: { job: [0], place: [0], home: [0], duty: [0, 1], fun: [0, 1], goal: [0], ask: [0] }
};
const INTERVIEW = [
  ["Who are you, and where do you live?", "Qui êtes-vous et où habitez-vous ?", "I’m Valérie. I live in Saint-Avold, in the east of France.", "My name’s Valérie, and I live in Saint-Avold, in the east of France, not far from Germany."],
  ["What do you do?", "Que faites-vous dans la vie ?", "I’m a quality technician. I work in a laboratory.", "I work as a quality technician in a laboratory where we test different types of glass."],
  ["What are your main duties?", "Quelles sont vos missions principales ?", "I check glass samples and I review test results.", "My main duties include checking glass samples and reviewing test results, so our customers receive good products."],
  ["What do you enjoy in your free time?", "Qu’aimez-vous faire pendant votre temps libre ?", "I enjoy cycling, hiking and going to concerts.", "Outside work, I enjoy cycling and hiking because they help me relax after a busy week."],
  ["Why are you learning English?", "Pourquoi apprenez-vous l’anglais ?", "I want to understand my colleagues when they speak quickly.", "I’d like to understand different accents so I can speak more confidently with colleagues abroad."]
];

/* ---------- GRAMMAR : rule board + watch out + 20 exercises per unit ----------
   m = choose [sentence, answer, [wrong answers], why]   g = type [sentence, answer|alternative, hint]
   o = word order [word/word/word, hint]                 f = fix [wrong sentence, right|alternative, hint]      */
const UNITS = [
  { id: "g1", i: "🔁", t: "Present simple", sub: "My job and my routine", fr: "Le présent simple sert à parler de votre métier, de vos habitudes et de faits. Pensez au -s avec he, she, it.",
    when: "Use it for your <b>job</b>, your <b>routine</b> and <b>facts</b>: things that are true every day.", clue: ["every day", "usually", "always", "on Mondays"],
    rows: [["➕ Say yes", "[s:I / You / We / They] [v:check] [o:samples].", "[s:He / She / It] [v:check][e:s] [o:samples]."], ["➖ Say no", "[s:I / You / We / They] [h:don’t] [v:check] [o:orders].", "[s:He / She / It] [h:doesn’t] [v:check] [o:orders]."], ["❓ Ask", "[h:Do] [s:you] [v:check] [o:results]?", "[h:Does] [s:she] [v:check] [o:results]?"]],
    more: "<b>How to spell the -s:</b> work → work<u>s</u> · watch → watch<u>es</u> · finish → finish<u>es</u> · study → stud<u>ies</u> · go → go<u>es</u> · have → <u>has</u><br><b>Always, usually, often, never:</b> before the verb (I <i>usually</i> check), but after <i>be</i> (I am <i>usually</i> here).",
    watch: [["She check samples.", "She check[e:s] samples.", "He, she, it: add -s.", "Avec he, she, it : ajoutez -s."], ["She doesn’t checks.", "She [h:doesn’t] [v:check].", "The -s is already in doe<b>s</b>n’t. Use it once only.", "Le -s est déjà dans doesn’t."], ["I am work in a lab.", "I [v:work] in a lab.", "Don’t put am before a normal verb.", "Pas de « am » devant un verbe d’action."], ["I am technician.", "I [h:am] [e:a] technician.", "With a job, use be + a / an.", "Avec un métier : be + a / an."]],
    m: [["She ___ the samples every morning.", "checks", ["check", "checking"], "She → verb + s."], ["I ___ in quality control.", "work", ["works", "am work"], "I → the verb with no -s and no “am”."], ["We ___ orders.", "don’t check", ["doesn’t check", "not check"], "We → don’t + verb."], ["My colleague ___ English very well.", "speaks", ["speak", "is speak"], "My colleague = he or she → verb + s."], ["He ___ on Fridays.", "doesn’t work", ["don’t work", "doesn’t works"], "He → doesn’t + verb with no -s."], ["I ___ a technician.", "am", ["do", "have"], "A job takes the verb be: I am a technician."]],
    g: [["Marta ___ in Milan. (work)", "works", "Marta = she. Add -s."], ["I ___ the results in a report. (write)", "write", "With I, the verb does not change."], ["She ___ work at 5 pm. (finish)", "finishes", "After -sh, add -es."], ["We ___ glass in this laboratory. (test)", "test", "With we, the verb does not change."], ["He ___ his emails at lunchtime. (not / read)", "doesn’t read", "He → doesn’t + verb."], ["Our manager ___ the reports on Friday. (study)", "studies", "study → stud + ies."]],
    o: [["I/usually/check/the results/in the morning/.", "Usually goes before the verb."], ["She/doesn’t/work/on Saturdays/.", "Subject + doesn’t + verb."], ["My colleague/always/writes/the report/.", "Always goes before the verb."], ["We/test/glass samples/every day/.", "The time goes at the end."]],
    f: [["She check the samples.", "She checks the samples", "Look at the end of the verb."], ["He doesn’t checks his emails.", "He doesn’t check his emails", "After doesn’t, no -s on the verb."], ["I am work in a laboratory.", "I work in a laboratory", "One word is not necessary."], ["I don’t am an engineer.", "I’m not an engineer", "Be makes its own negative: I’m not…"]] },
  { id: "g2", i: "❓", t: "Asking questions", sub: "How to build a question", fr: "En anglais, on ajoute do ou does avant le sujet. Avec be, on inverse simplement le verbe et le sujet.",
    when: "Questions keep a conversation alive. There are only <b>two recipes</b>: one with <b>do / does</b>, one with <b>be</b>.", clue: ["Where…?", "What…?", "When…?", "How often…?"],
    rows: [["1️⃣ Normal verbs", "[o:(Where)] + [h:do] + [s:you] + [v:work]?", "[o:(Where)] + [h:does] + [s:she] + [v:work]?"], ["2️⃣ The verb be", "[h:Are] + [s:you] + [o:a technician]?", "[o:Where] + [h:is] + [s:Marta]?"], ["💬 Short answers", "Yes, [s:I] [h:do]. / No, [s:I] [h:don’t].", "Yes, [s:she] [h:is]. / No, [s:she] [h:isn’t]."]],
    more: "<b>Question words:</b> <i>what</i> = quoi, quel · <i>where</i> = où · <i>when</i> = quand · <i>who</i> = qui · <i>why</i> = pourquoi · <i>how</i> = comment · <i>how often</i> = à quelle fréquence · <i>how long</i> = combien de temps<br><b>Tip:</b> remember the word <u>QASV</u>: <b>Q</b>uestion word, <b>A</b>uxiliary, <b>S</b>ubject, <b>V</b>erb.",
    watch: [["Where you work?", "Where [h:do] you work?", "Don’t forget do.", "N’oubliez pas do."], ["Does she works here?", "[h:Does] she [v:work] here?", "After does, no -s.", "Après does, pas de -s."], ["Do you are French?", "[h:Are] you French?", "Never use do with be.", "Jamais do avec be."], ["What does Marta?", "What [h:does] Marta [v:do]?", "“What does she do?” asks about her job.", "Il faut do à la fin : « faire »."]],
    m: [["___ you work in a laboratory?", "Do", ["Are", "Does"], "Normal verb + you → do."], ["___ she speak Italian?", "Does", ["Do", "Is"], "She + normal verb → does."], ["Where ___ you live?", "do", ["are", "does"], "Where + do + you + live?"], ["What ___ your job?", "is", ["do", "does"], "There is no other verb, so use be."], ["___ you a technician?", "Are", ["Do", "Have"], "Job → be → Are you…?"], ["How often ___ he test the glass?", "does", ["do", "is"], "He + normal verb → does."]],
    g: [["___ you like your job?", "Do", "Like is a normal verb."], ["___ Marta work in Milan?", "Does", "Marta = she."], ["What time ___ you start work?", "do", "Start is a normal verb. The subject is you."], ["___ you from France?", "Are", "There is no normal verb here. Use be."], ["Who ___ your manager?", "is", "Use be: who + be + noun."], ["Does she ___ glass samples? (check)", "check", "After does, use the simple form."]],
    o: [["What/do/you/do/?", "The question about someone’s job."], ["Where/does/she/work/?", "Question word, auxiliary, subject, verb."], ["Do/you/check/the results/?", "Start with the auxiliary."], ["Why/are/you/learning/English/?", "Question word + be + subject + verb-ing."]],
    f: [["Where you work?", "Where do you work", "One little word is missing."], ["Does she checks the results?", "Does she check the results", "After does, no -s."], ["Do you are a technician?", "Are you a technician", "Be doesn’t need do."], ["What does do Marta?", "What does Marta do", "Question word, auxiliary, subject, verb."]] },
  { id: "g3", i: "🅰️", t: "A, an or nothing?", sub: "I’m a technician, she’s an engineer", fr: "On choisit a ou an selon le SON qui suit, pas selon la lettre. Son de voyelle : an. Son de consonne : a.",
    when: "Listen to the <b>first sound</b> of the next word, not the first letter.", clue: ["jobs", "one thing", "first mention"],
    rows: [["🅰️ a + consonant sound", "[h:a] [o:technician] · [h:a] [o:report]", "[h:a] [e:u]niversity 🔊 “you” · [h:a] [e:Eu]ropean 🔊 “you”"], ["🅰️➕ an + vowel sound", "[h:an] [e:e]ngineer · [h:an] [e:o]ffice", "[h:an] [e:h]our 🔊 “our” (silent h)"], ["🚫 nothing", "I work in [o:quality control]. <small>(a field)</small>", "I like [o:glass]. I test [o:samples]. <small>(general, plural)</small>"]],
    more: "<b>Why?</b> <i>a engineer</i> is difficult to say. The <u>n</u> makes a bridge between two vowels: <i>a<u>n e</u>ngineer</i>.<br><b>It’s always the next word that decides:</b> <i>an</i> engineer, but <i>a</i> <u>g</u>ood engineer. <i>a</i> company, but <i>an</i> <u>i</u>nternational company.",
    watch: [["I am technician.", "I’m [h:a] technician.", "French drops the article with jobs. English keeps it.", "En français : « je suis technicienne ». En anglais, il faut a."], ["She’s a engineer.", "She’s [h:an] engineer.", "Vowel sound → an.", "Son de voyelle : an."], ["It takes a hour.", "It takes [h:an] hour.", "The h is silent in hour.", "Le h de hour est muet."], ["I work in a quality control.", "I work in [o:quality control].", "No article with a field of work.", "Pas d’article devant un domaine."]],
    m: [["I’m ___ quality technician.", "a", ["an", "(nothing)"], "Quality starts with the consonant sound “kw”."], ["She’s ___ engineer.", "an", ["a", "(nothing)"], "Engineer starts with a vowel sound."], ["He works for ___ international company.", "an", ["a", "(nothing)"], "The next word is international: vowel sound."], ["The test takes ___ hour.", "an", ["a", "(nothing)"], "The h is silent: hour sounds like “our”."], ["She studied at ___ university.", "a", ["an", "(nothing)"], "University sounds like “you”: a consonant sound."], ["I work in ___ quality control.", "(nothing)", ["a", "an"], "Quality control is a field: no article."]],
    g: [["She is ___ assistant.", "an", "First sound: “a”, a vowel."], ["I have ___ question.", "a", "First sound: “kw”, a consonant."], ["This is ___ important sample.", "an", "First sound: “i”, a vowel."], ["I need ___ report.", "a", "First sound: “r”, a consonant."], ["Can I send you ___ email?", "an", "First sound: “ee”, a vowel."], ["We have ___ European customer.", "a", "European sounds like “you”."]],
    o: [["I/work/for/an/international/company/.", "An goes just before international."], ["She/is/a/laboratory/manager/.", "Be + a + job."], ["Can/I/ask/you/a/question/?", "Can + subject + verb."], ["The test/takes/about/an/hour/.", "About goes before the time."]],
    f: [["I am technician.", "I am a technician", "A job needs a little word."], ["She is a engineer.", "She is an engineer", "Listen to the first sound of engineer."], ["I work in a quality control.", "I work in quality control", "One word is not necessary."], ["He has an useful report.", "He has a useful report", "Useful starts with the sound “you”."]] },
  { id: "g4", i: "🚴", t: "Cycle, to cycle or cycling?", sub: "I enjoy cycling, I want to cycle, I can cycle", fr: "C’est le PREMIER verbe qui décide. enjoy + -ing · want + to · can + verbe seul.",
    when: "Two verbs together? <b>The first verb decides</b> the form of the second one.", clue: ["enjoy → -ing", "want → to", "can → simple verb"],
    rows: [["🟠 + verb-ing", "I [h:enjoy] / [h:love] / [h:don’t mind] [v:cycl][e:ing].", "I’m [h:good at] / [h:interested in] [v:cycl][e:ing]. I [h:go] [v:cycl][e:ing]."], ["🔵 + to + verb", "I [h:want] / [h:need] / [h:plan] [e:to] [v:cycle].", "I[h:’d like] [e:to] [v:cycle]."], ["🟢 + verb only", "I [h:can] / [h:could] / [h:will] [v:cycle].", "I [v:cycle] [o:to work every day]. <small>(just one verb)</small>"]],
    more: "<b>Meaning:</b> <i>cycle</i> = the action (faire du vélo) · <i>cycling</i> = the activity (le vélo)<br><b>How to spell -ing:</b> read → read<u>ing</u> · cycl<s>e</s> → cycl<u>ing</u> · hik<s>e</s> → hik<u>ing</u> · run → ru<u>nn</u>ing<br><b>Enjoy + noun is easy too:</b> I enjoy <i>concerts</i>. I enjoy <i>music</i>.",
    watch: [["I enjoy to cycle.", "I [h:enjoy] cycl[e:ing].", "Enjoy never takes to.", "Jamais « to » après enjoy."], ["I enjoy cycle.", "I [h:enjoy] cycl[e:ing].", "You need -ing for the activity.", "Il faut -ing pour l’activité."], ["I want speak English.", "I [h:want] [e:to] speak English.", "Want needs to.", "want + to + verbe."], ["I can to help you.", "I [h:can] [v:help] you.", "Can never takes to.", "Jamais « to » après can."]],
    m: [["I enjoy ___ at the weekend.", "cycling", ["cycle", "to cycle"], "Enjoy + verb-ing."], ["I want ___ English more easily.", "to speak", ["speaking", "speak"], "Want + to + verb."], ["I can ___ the report today.", "send", ["to send", "sending"], "Can + simple verb."], ["I’d like ___ different accents.", "to understand", ["understanding", "understand"], "Would like + to + verb."], ["I’m good at ___ problems.", "solving", ["to solve", "solve"], "After at, in, of: verb-ing."], ["I go ___ in the Vosges.", "hiking", ["to hike", "hike"], "Go + activity in -ing."]],
    g: [["I enjoy ___ to concerts. (go)", "going", "Enjoy + verb-ing."], ["I’d like ___ with confidence. (speak)", "to speak", "Would like + to + verb. Two words."], ["She doesn’t mind ___ early. (start)", "starting", "Don’t mind + verb-ing."], ["We can ___ you on Thursday. (call)", "call", "Can + simple verb."], ["I love ___ in the forest. (run)", "running|to run", "Double the n."], ["I ___ to work every morning. (cycle)", "cycle", "Only one verb here: normal present simple."]],
    o: [["I/enjoy/cycling/with my friends/.", "Enjoy + -ing."], ["I/would like/to speak/English/more easily/.", "Would like + to."], ["She/is interested in/testing/glass/.", "Interested in + -ing."], ["Can/you/call/me/back/?", "Can + subject + verb."]],
    f: [["I enjoy to cycle.", "I enjoy cycling", "Enjoy + -ing."], ["I want speak better English.", "I want to speak better English", "Want + to."], ["I can to send it today.", "I can send it today", "One word is not necessary."], ["I’m interested in learn English.", "I’m interested in learning English", "After in, use -ing."]] },
  { id: "g5", i: "🙏", t: "Polite requests", sub: "Could you repeat that, please?", fr: "Could you + verbe (sans to) est la formule polie la plus utile au travail. Would you mind est suivi de -ing.",
    when: "Use <b>could you</b> when you want someone to do something. It is polite, safe and perfect with colleagues and customers.", clue: ["on the phone", "in emails", "please"],
    rows: [["🙋 I want YOU to do it", "[h:Could] [s:you] [v:repeat] [o:the number], please?", "[h:Could] [s:you] [v:send] [o:the report], please?"], ["🙋 I want to do it", "[h:Could] [s:I] [v:speak] [o:to Marta], please?", "[h:Could] [s:I] [v:have] [o:your name], please?"], ["🎩 Extra polite", "[h:Would you mind] [v:wait][e:ing] [o:a moment]?", "Answer: No, not at all! <small>(= yes, OK)</small>"]],
    more: "<b>How to answer:</b> 👍 <i>Of course. / Certainly. / No problem.</i> · 🤔 <i>Let me check. I’ll call you back.</i> · 👎 <i>I’m sorry, I can’t, but I can…</i>",
    watch: [["Could you to repeat?", "[h:Could] you [v:repeat]?", "No to after could.", "Pas de « to » après could."], ["Repeat the number.", "[h:Could you] repeat the number, [e:please]?", "An order alone sounds rude.", "Un ordre seul paraît sec."], ["Would you mind to wait?", "[h:Would you mind] wait[e:ing]?", "Would you mind + -ing.", "would you mind + -ing."], ["Do you can help me?", "[h:Can] you help me?", "Can makes its own question.", "can fait sa propre question, sans do."]],
    m: [["Could you ___ that, please?", "repeat", ["to repeat", "repeating"], "Could you + simple verb."], ["___ you send me the report, please?", "Could", ["Do", "Are"], "A polite request starts with could."], ["Could I ___ your name, please?", "have", ["to have", "having"], "Could I + simple verb."], ["Would you mind ___ more slowly?", "speaking", ["to speak", "speak"], "Would you mind + verb-ing."], ["You didn’t hear the number. You say: “___”", "Could you say that again, please?", ["Repeat!", "You say again?"], "Could you… please? is clear and polite."], ["I’m sorry, I ___ hear you very well.", "can’t", ["don’t can", "am not"], "The negative of can is can’t."]],
    g: [["Could you ___ me back, please? (call)", "call", "Simple verb after could you."], ["Could you ___ your name, please? (spell)", "spell", "Simple verb after could you."], ["Could I ___ to Marta, please? (speak)", "speak", "Simple verb after could I."], ["Would you mind ___ a moment? (wait)", "waiting", "Would you mind + -ing."], ["Could you send it ___ email, please?", "by", "Two letters: ___ email, ___ phone."], ["Of course. I’ll ___ it today. (send)", "send", "Simple verb after I’ll."]],
    o: [["Could/you/repeat/the number/please/?", "Could + you + verb."], ["Could/you/send/the report/by Thursday/?", "The deadline goes at the end."], ["Would/you/mind/spelling/your name/?", "Would you mind + -ing."], ["Can/I/call/you/back/?", "Call you back: you goes in the middle."]],
    f: [["Could you to repeat?", "Could you repeat", "One word is not necessary."], ["Could you sending the report?", "Could you send the report", "Simple verb after could you."], ["Would you mind to wait?", "Would you mind waiting", "Would you mind + -ing."], ["Do you can help me?", "Can you help me|Could you help me", "Can makes its own question."]] },
  { id: "g6", i: "⏰", t: "By, on, until, at, in", sub: "Deadlines and appointments", fr: "by = au plus tard · on = le jour même · until = jusqu’à · at = l’heure · in = le mois, la matinée.",
    when: "One small word changes the deadline. <b>By Thursday</b> means Thursday <u>or before</u>.", clue: ["by = deadline", "on = the day", "until = continues"],
    rows: [["🏁 by = at the latest", "Send it [h:by] [o:Thursday].", "Mon ✅ Tue ✅ Wed ✅ Thu ✅ Fri ❌"], ["📅 on = that day", "The meeting is [h:on] [o:Thursday].", "Mon ▫️ Tue ▫️ Wed ▫️ Thu 📍 Fri ▫️"], ["➡️ until = it continues, then stops", "I’m in Milan [h:until] [o:Thursday].", "Mon ▬ Tue ▬ Wed ▬ Thu 🛑"]],
    more: "<b>at</b> + clock time: <i>at 9 o’clock, at noon</i> · <b>in</b> + month, year, part of the day: <i>in January, in 2027, in the morning</i><br><b>Capital letters!</b> <u>M</u>onday, <u>T</u>hursday, <u>J</u>anuary. Always in English.",
    watch: [["Send it until Thursday.", "Send it [h:by] Thursday.", "Deadline = by.", "Date limite = by, pas until."], ["The meeting is in Monday.", "The meeting is [h:on] Monday.", "Days take on.", "Avec un jour : on."], ["See you the Monday.", "See you [h:on] Monday.", "No the before a day.", "Pas de « the » devant un jour."], ["by thursday", "by [e:T]hursday", "Days take a capital letter.", "Majuscule aux jours."]],
    m: [["Please send it ___ Thursday at the latest.", "by", ["until", "in"], "A deadline takes by."], ["The meeting is ___ Monday.", "on", ["in", "at"], "Days take on."], ["The call starts ___ 9 o’clock.", "at", ["on", "in"], "Clock times take at."], ["I’m on holiday ___ Friday. I come back on Saturday.", "until", ["by", "at"], "The holiday continues, then stops: until."], ["We test the glass ___ the morning.", "in", ["on", "at"], "In the morning, in the afternoon."], ["You can choose any day before Friday. I need it ___ Friday.", "by", ["on", "until"], "Friday or before = by Friday."]],
    g: [["I’ll call you ___ Tuesday morning.", "on", "There is a day."], ["The laboratory opens ___ 8 am.", "at", "It is a clock time."], ["Please confirm ___ Friday at the latest.", "by", "It is a deadline."], ["I’m in a meeting ___ 11 o’clock. After that, I’m free.", "until|till", "The meeting continues, then stops."], ["My training starts ___ January.", "in", "It is a month."], ["The samples arrive ___ Wednesday.", "on", "It is a day."]],
    o: [["I/need/the report/by Thursday/.", "The deadline goes at the end."], ["We/have/a meeting/on Monday/.", "The day goes at the end."], ["I’m/in the laboratory/until 4 pm/.", "Place, then time."], ["Could/you/confirm/by Friday/?", "Could + you + verb."]],
    f: [["The meeting is in Monday.", "The meeting is on Monday", "Which word goes with days?"], ["Please send it until Thursday at the latest.", "Please send it by Thursday at the latest", "It’s a deadline."], ["We start at Tuesday.", "We start on Tuesday", "Which word goes with days?"], ["I’ll call you on the Thursday.", "I’ll call you on Thursday", "One word is not necessary."]] }
];

/* ---------- INBOX : {w:who} {a:action} {d:detail} {t:deadline/time} {r:how to reply} ---------- */
const MARK = { w: ["🟦", "Who?", "Qui ?"], a: ["🟥", "Action", "Que faire ?"], d: ["🟨", "Detail", "Détail"], t: ["🟩", "When?", "Quand ?"], r: ["🟪", "How to reply", "Comment répondre ?"] };
const MAILS = [
  { ch: "sms", from: "Julie · Reception", av: "👩🏻‍💼", time: "09:20", text: "Good morning Valérie! 😊 {w:Marta Rossi} from Milan called {t:at 9:15}. She has a question about a sample. {a:Can you check your emails}, please?", fr: "Bonjour Valérie ! Marta Rossi, de Milan, a appelé à 9 h 15. Elle a une question sur un échantillon. Peux-tu regarder tes e-mails, s’il te plaît ?",
    q: [["Who called this morning?", "Marta Rossi", ["Julie’s manager", "A customer from Paris"], "Look at the name just before “called”."]],
    rep: [["Thanks, Julie! I’ll check now. 👍", 1, "Short, friendly and clear. Perfect for a text message."], ["Dear Madam, I acknowledge receipt of your message.", 0, "Correct English, but much too formal for a text to a colleague."], ["I check my emails yesterday.", 0, "Yesterday is finished. For a promise, use I’ll + verb."]], back: "Great, thank you! ☕" },
  { ch: "email", from: "Marta Rossi", addr: "marta.rossi@lab-milan.example", av: "👩🏽‍🔬", time: "09:26", sub: "Report for sample 14", text: "Hello Valérie,\n\nCould you {a:send the report} for {d:sample 14} {t:by Thursday}?\nPlease {r:confirm by email}.\n\nMany thanks,\n{w:Marta}", fr: "Bonjour Valérie, pourriez-vous envoyer le rapport de l’échantillon 14 d’ici jeudi ? Merci de confirmer par courriel. Merci beaucoup, Marta",
    q: [["What does Marta need?", "The report for sample 14", ["Sample 14 in a box", "A report about 40 samples"], "Read the words after “Could you”."], ["It’s Wednesday. Can you still send the report?", "Yes, Wednesday is before the deadline", ["No, it’s too late", "No, only on Thursday"], "By Thursday = on Thursday or before."]],
    rep: [["Hello Marta,\nThank you for your email. I’ll send the report for sample 14 by Thursday.\nBest regards,\nValérie", 1, "Greeting, action, number, deadline, closing. Everything is there!"], ["Hello Marta,\nI’ll send the report for sample 40 until Thursday.\nBest regards,\nValérie", 0, "Two traps! Check the number (14, not 40) and use by for a deadline."], ["ok", 0, "Too short for a professional email. Marta needs the details to be sure."]], back: "Perfect, Valérie. Thank you for your quick reply!" },
  { ch: "sms", from: "SwiftBox Delivery", av: "🚚", time: "10:05", text: "Your parcel ({d:40 samples}) arrives {t:on Tuesday between 2 pm and 4 pm}. {r:Reply 1 to confirm or 2 to change the day.}", fr: "Votre colis (40 échantillons) arrive mardi entre 14 h et 16 h. Répondez 1 pour confirmer ou 2 pour changer de jour.",
    q: [["When can the parcel arrive?", "On Tuesday at 3 pm", ["On Tuesday morning", "On Thursday at 2 pm"], "Between 2 pm and 4 pm = in the afternoon."]],
    ask: "You are in the laboratory all day on Tuesday. What do you reply?",
    rep: [["1", 1, "Yes. You’re there on Tuesday, so you confirm."], ["2", 0, "2 is to change the day. You are available on Tuesday."], ["40", 0, "40 is the number of samples in the parcel."]], back: "Thank you. Your delivery is confirmed. 📦" },
  { ch: "chat", from: "Ken · Osaka lab", av: "👨🏻‍🔬", time: "10:40", text: "Hi Valérie! 👋 {w:I’m Ken}, from the Osaka laboratory. We’re in the same project group. {a:What do you do in your lab?}", fr: "Bonjour Valérie ! Je suis Ken, du laboratoire d’Osaka. Nous sommes dans le même groupe de projet. Que faites-vous dans votre laboratoire ?",
    q: [["What does Ken want to know?", "What Valérie’s job is", ["Where the laboratory is", "How Valérie is feeling"], "“What do you do?” is the question about someone’s job."]],
    rep: [["Hi Ken! Nice to meet you. I’m a quality technician. I check glass samples. What about you?", 1, "Friendly, complete, and you ask a question back. That keeps the conversation alive!"], ["Hi Ken! I am technician quality.", 0, "Two things: a job needs a, and quality goes first: a quality technician."], ["I’m fine, thank you.", 0, "That answers “How are you?”. Ken asked “What do you do?”"]], back: "Nice to meet you too! I’m an engineer. Talk soon! 😊" },
  { ch: "email", from: "Leo Brandt", addr: "leo.brandt@glass-hamburg.example", av: "🤖", time: "11:15", sub: "Automatic reply: out of the office", text: "Hello,\n\n{w:I} am out of the office this week. I will be back {t:on Monday}.\nFor urgent questions, please {a:call Nora} on {d:extension 214}.\n\nKind regards,\nLeo Brandt", fr: "Bonjour, je suis absent cette semaine. Je serai de retour lundi. Pour toute question urgente, merci d’appeler Nora au poste 214. Cordialement, Leo Brandt",
    q: [["Is Leo in the office today?", "No, he’s back on Monday", ["Yes, all week", "Yes, until Monday"], "Out of the office = absent."]],
    ask: "Your question is urgent. What do you do?",
    rep: [["📞 Call Nora on extension 214", 1, "Right. Nora is there for urgent questions."], ["✉️ Send Leo a second email", 0, "Leo is away. You will only receive the same automatic reply."], ["⏳ Wait until Monday", 0, "Your question is urgent, so don’t wait."]], back: "Nora: “Hello, Nora speaking. How can I help you?”" },
  { ch: "email", from: "Marta Rossi", addr: "marta.rossi@lab-milan.example", av: "👩🏽‍🔬", time: "11:48", sub: "Re: Report for sample 14", text: "Hi Valérie,\n\nThank you for your help. One small change: could you also {a:add the colour results}?\nThe deadline is still {t:Thursday}.\n{r:Please call me} if you have any questions.\n\nBest wishes,\n{w:Marta}", fr: "Bonjour Valérie, merci pour votre aide. Un petit changement : pourriez-vous aussi ajouter les résultats de couleur ? La date limite est toujours jeudi. Appelez-moi si vous avez des questions. Bien à vous, Marta",
    q: [["What is new in this email?", "Marta wants the colour results too", ["Marta has a new deadline", "Marta doesn’t need the report"], "Also + verb = one more thing."], ["What does “still Thursday” mean?", "The deadline is the same", ["The deadline is later", "There is no deadline"], "Still = no change."]],
    rep: [["Hi Marta,\nOf course. I’ll add the colour results and send everything by Thursday.\nBest regards,\nValérie", 1, "You accept, you confirm the action and you repeat the deadline. Excellent!"], ["Hi Marta,\nI can to add the results.\nValérie", 0, "Nearly! After can, no to: I can add."], ["Hi Marta,\nWhat is the deadline?\nValérie", 0, "Read again: “The deadline is still Thursday.”"]], back: "You’re a star, Valérie! ⭐" }
];

/* ---------- LISTENING ---------- */
const PAIRS = [[13, 30], [14, 40], [15, 50], [16, 60], [17, 70], [18, 80], [19, 90]];
const CALLS = [
  { id: "c1", from: "Marta Rossi", place: "Milan, Italy", av: "👩🏽‍🔬", sex: "f", a2: "Hi Valérie, it’s Marta, from Milan. Could you send the report for sample fourteen? Just to confirm, the number is fourteen. I need it by Thursday. Please call me back if anything is unclear.", b1: "Hi Valérie, it’s Marta, from the lab in Milan. I hope you’re well. I’m calling because our customer has a question. We looked at sample forty on Tuesday, and that one’s fine, but could you send me the report for sample fourteen? I need it by Thursday, if possible. If anything is unclear, just call me back.",
    why: "Marta needs a document. Your mission: write down <b>what</b> she needs, <b>which sample</b> and <b>when</b>.",
    f: [["📄 What does she need?", "A report", ["A certificate", "A visitor badge"], "Listen after “send”."], ["🏷️ Which sample?", "14", ["40", "44"], "four-TEEN: the end is long and strong."], ["⏰ Deadline?", "By Thursday", ["By Tuesday", "By Friday"], "Listen after “I need it by…”."], ["📲 If it isn’t clear?", "Call her back", ["Send a letter", "Ask reception"], "Listen to the last sentence."]] },
  { id: "c2", from: "Ken Mori", place: "Osaka, Japan", av: "👨🏻‍🔬", sex: "m", a2: "Hello, this is Ken, from Osaka. I have the results for batch thirty. The colour is good, but the thickness is not correct. Can we talk on Wednesday at ten? Thank you. Goodbye.", b1: "Hello, this is Ken, from the Osaka laboratory. I’m calling about batch thirty. The good news is that the colour is fine. However, there’s a small problem with the thickness, so I’d like to check the figures with you. Are you free on Wednesday, let’s say at ten? Speak to you soon.",
    why: "Ken has a problem with a batch. Your mission: find <b>the problem</b> and <b>the appointment</b>.",
    f: [["📦 Which batch?", "30", ["13", "33"], "THIR-ty: the beginning is strong, the end is short."], ["⚠️ What is the problem?", "The thickness", ["The colour", "The delivery"], "Listen after “but” or “however”."], ["📅 Which day?", "Wednesday", ["Monday", "Friday"], "It sounds like “WENZ-day”."], ["🕙 What time?", "10:00", ["2:00", "12:00"], "Listen after “at”."]] },
  { id: "c3", from: "Julie", place: "Reception", av: "👩🏻‍💼", sex: "f", a2: "Hi Valérie, it’s Julie, at reception. Your visitor is here. His name is Tom Baker. That’s B, A, K, E, R. He’s at entrance two. Could you come down in five minutes, please?", b1: "Hi Valérie, it’s Julie, at reception. Your visitor has arrived a little early. His name’s Tom Baker, that’s B, A, K, E, R. He’s waiting at entrance two, not entrance three. Would you mind coming down in about five minutes?",
    why: "Somebody is waiting for you. Your mission: note <b>the name</b> and <b>the place</b>.",
    f: [["👤 Visitor’s name?", "Tom Baker", ["Tom Barker", "Tim Baker"], "B, A, K, E, R. There is no R before the K."], ["🚪 Where is he?", "Entrance 2", ["Entrance 3", "The laboratory"], "Listen to the number after “entrance”."], ["🏃 What should you do?", "Go to reception", ["Call Tom", "Send an email"], "Come down = go to the ground floor."], ["⏱️ When?", "In 5 minutes", ["In 15 minutes", "At 5 o’clock"], "In + a period of time."]] }
];
const VOICEMAIL = { text: "Hi, this is Marta again. A quick update for your notes. The number to use is forty, not fourteen. Please make a note of the deadline too. It’s still Thursday. Thanks!", q: [["Which sample number does Marta give now?", "40", ["14", "4"], "Listen for the word before “not fourteen”."], ["Is there a new deadline?", "No, it’s still Thursday", ["Yes, it’s Tuesday", "Yes, it’s Friday"], "Still = no change."]] };
const DICT = [["Could you repeat that, please?", "Six… no, five words. Start with Could."], ["I need it by Thursday.", "Remember the capital letter for the day."], ["I’ll call you back.", "Start with I’ll."], ["The number is fourteen.", "14 or 40? Write it in letters."], ["What do you do?", "It’s the question about your job."]];
DICT[0][1] = "Five words. Start with Could.";

/* ---------- SPEAKING : call simulator ---------- */
const CALLSIM = [
  { goal: "Answer the phone and say who you are", fr: "Répondez et présentez-vous", c: "Hello, this is Marta, from Milan. Who’s speaking, please?", ok: ["Hello Marta. This is Valérie.", "Hello Marta. This is Valérie, from the quality laboratory. How can I help you?"], no: [["Hello, I am Valérie at the phone.", "On the phone, say “This is…”, not “I am… at the phone”."], ["Yes? What do you want?", "Too direct. Try “How can I help you?”"]], key: "Hello… / This is…" },
  { goal: "Say what you do", fr: "Dites ce que vous faites", c: "Nice to meet you, Valérie. What do you do in the laboratory?", ok: ["I’m a quality technician. I check glass samples.", "I’m a quality technician. I check glass samples and I review the test results."], no: [["I am check glass samples.", "No am before a normal verb: I check."], ["I’m fine, thank you. And you?", "That answers “How are you?”. She asked about your job."]], key: "I’m a… / I check…" },
  { goal: "Ask Marta to repeat the number", fr: "Faites répéter le numéro", c: "Great! Could you send me the report for sample {n}, please?", ok: ["Sorry, could you repeat the number, please?", "I’m sorry, the line isn’t very good. Could you repeat the number, please?"], no: [["Sorry, could you to repeat the number?", "No to after could you."], ["Repeat the number.", "It’s an order. Add could you… please?"]], key: "Sorry, could you…?" },
  { goal: "Check the number and the deadline", fr: "Vérifiez le numéro et la date limite", c: "Of course. It’s sample {n}. And I need it by {d}.", ok: ["So that’s sample {n}, by {d}. Is that right?", "Let me check I’ve understood. You need the report for sample {n} by {d}. Is that right?"], no: [["So that’s sample {x}, by {d}. Is that right?", "Listen to the number again: it’s {n}, not {x}."], ["So that’s sample {n}, until {d}.", "A deadline takes by."]], key: "So that’s sample…, by…?" },
  { goal: "React to a change. Don’t promise too quickly!", fr: "Réagissez à un imprévu", c: "Yes, that’s right. Oh, one moment… Sorry, could you do it by {e} instead?", ok: ["Let me check with my team. I’ll call you back.", "Let me check with my team first. I’ll call you back this afternoon to confirm."], no: [["Yes, no problem, I promise!", "Careful: check before you promise a new deadline."], ["I call you back yesterday.", "For the future, use I’ll call you back."]], key: "Let me check… / I’ll call you back" },
  { goal: "Finish the call politely", fr: "Terminez poliment", c: "Perfect. Thank you for your help, Valérie!", ok: ["You’re welcome. Goodbye!", "You’re welcome, Marta. Have a nice day. Goodbye!"], no: [["Please. Goodbye!", "“Je vous en prie” = You’re welcome, not please."], ["Of nothing. Goodbye!", "“De rien” = You’re welcome."]], key: "You’re welcome…" }
];
const SHADOW = [["I’m a quality tech[NI]cian.", "Link: I’m‿a"], ["I [CHECK] glass [SAM]ples.", "Two strong beats: CHECK, SAM"], ["Could you re[PEAT] that, please?", "Link: could‿you → “coo-djoo”"], ["So that’s four[TEEN], by [THURS]day.", "Put your tongue between your teeth for Th"], ["Let me [CHECK] with my [TEAM].", "Your voice goes down at the end"], ["I’ll [CALL] you [BACK].", "I’ll sounds like “aisle”, one syllable"]];
const DICE = ["What do you do?", "What do you usually do first in the morning?", "What do you enjoy at the weekend?", "Who do you work with?", "What do you like about your job?", "What is difficult about speaking on the phone?", "Where do you live? What is it like?", "Which accents do you find difficult?", "What would you like to do in English this year?", "Describe your laboratory in three sentences.", "What don’t you like doing at work?", "How do you relax after a busy day?"];

/* ---------- WRITING STUDIO ---------- */
const WRITE = [
  { id: "w1", i: "📧", t: "Confirm to Marta", ch: "Email", to: "Marta Rossi", sub: "Re: Report for sample 14", task: "Marta needs the report for sample 14 by Thursday. Write a short email to confirm.", fr: "Marta a besoin du rapport de l’échantillon 14 d’ici jeudi. Écrivez un court e-mail pour confirmer.",
    parts: [["👋 Greeting", ["Hello Marta,", "Hi Marta,", "Good morning Marta,"]], ["🙏 Thank", ["Thank you for your email.", "Thank you for your message.", "Thanks for your request."]], ["✅ Action + number + deadline", ["I’ll send the report for sample 14 by Thursday.", "I can confirm that I’ll send the report for sample 14 by Thursday.", "I’m writing to confirm that you’ll have the report for sample 14 by Thursday."]], ["➕ Extra help", ["Please call me if you have any questions.", "I’ll let you know if anything changes.", "Would you like the colour results too?"]], ["✍️ Closing", ["Best regards,\nValérie", "Kind regards,\nValérie", "Many thanks,\nValérie"]]],
    chk: [["A greeting", /^(hello|hi|dear|good (morning|afternoon))/i, "Start with Hello Marta,"], ["The action (I’ll send…)", /\b(i['’]ll|i will|you['’]ll have|i can)\b/i, "Promise with I’ll + verb."], ["The number 14", /\b(14|fourteen)\b/i, "Which sample is it?"], ["The deadline (by Thursday)", /by thursday/i, "Use by + Thursday."], ["A closing", /(regards|thanks|wishes|sincerely)[\s\S]{0,40}$/i, "Finish with Best regards,"]],
    a2: "Hello Marta,\n\nI’ll send the report for sample 14 by Thursday.\n\nBest regards,\nValérie", b1: "Hello Marta,\n\nThank you for your request. I can confirm that I’ll send the report for sample 14 by Thursday. I’ll let you know if anything changes.\n\nKind regards,\nValérie", back: "Hi Valérie, that’s perfect. Thank you for the clear confirmation! Marta" },
  { id: "w2", i: "📱", t: "Text Julie", ch: "SMS", to: "Julie · Reception", sub: "", task: "Your visitor, Tom, is at reception. You need five more minutes. Text Julie.", fr: "Votre visiteur, Tom, est à l’accueil. Il vous faut encore cinq minutes. Envoyez un SMS à Julie.",
    parts: [["👋 Greeting", ["Hi Julie!", "Hello Julie,", "Thanks, Julie!"]], ["🕔 Information", ["I’ll be there in 5 minutes.", "I’m finishing a test. I’ll be there in 5 minutes.", "I’m coming in 5 minutes."]], ["🙏 Request", ["Could you ask Tom to wait, please?", "Could you offer Tom a coffee, please? ☕", "Can you tell Tom, please?"]], ["✍️ Closing", ["Thank you! 😊", "Thanks a lot!", "See you in a minute!"]]],
    chk: [["A friendly greeting", /^(hi|hello|thanks|hey|good morning)/i, "Hi Julie! is perfect."], ["The time (in 5 minutes)", /in (5|five) min/i, "Use in + 5 minutes."], ["A polite request", /(could|can) you/i, "Could you…, please?"], ["Tom’s name", /\btom\b/i, "Say who is waiting."], ["Short: 35 words maximum", t => t.trim().split(/\s+/).length <= 35 && t.trim().length > 10, "A text message is short."]],
    a2: "Hi Julie! I’ll be there in 5 minutes. Could you tell Tom, please? Thank you! 😊", b1: "Thanks, Julie! I’m just finishing a test, so I’ll be there in 5 minutes. Could you offer Tom a coffee, please? See you soon!", back: "No problem! Tom is having a coffee. ☕ See you in 5!" },
  { id: "w3", i: "👋", t: "Introduce yourself to Ken", ch: "Email", to: "Ken Mori", sub: "Hello from the quality lab", task: "Ken is new in your project group. Introduce yourself: your job, two duties, one interest and one question.", fr: "Ken vient d’arriver dans votre groupe de projet. Présentez-vous : métier, deux missions, un loisir et une question.",
    parts: [["👋 Greeting", ["Hello Ken,", "Hi Ken,", "Dear Ken,"]], ["🙋 Who I am", ["My name is Valérie and I’m a quality technician.", "I’m Valérie. I work in quality control in France.", "I’m Valérie, a quality technician in a glass laboratory in France."]], ["📋 What I do", ["I check glass samples and I review test results.", "Every day, I check glass samples and write reports.", "My main duties include checking samples and reviewing results."]], ["🚴 What I enjoy", ["In my free time, I enjoy cycling and hiking.", "Outside work, I enjoy going to concerts.", "At the weekend, I enjoy cycling with friends."]], ["❓ Question", ["What about you? What do you do?", "What do you do in the Osaka lab?", "Could we have a short call next week?"]], ["✍️ Closing", ["Best regards,\nValérie", "Kind regards,\nValérie", "Best wishes,\nValérie"]]],
    chk: [["A greeting", /^(hello|hi|dear|good)/i, "Start with Hello Ken,"], ["Your job, with a", /\b(a|an) [\w ]*technician|in quality control/i, "I’m a quality technician."], ["What you do", /\b(check|test|review|write|measure|prepar)/i, "Use I check…, I review…"], ["Enjoy + -ing", /enjoy \w+ing/i, "I enjoy cycling."], ["A question", /\?/, "Finish with a question."], ["A closing", /(regards|thanks|wishes|sincerely|soon)[\s\S]{0,40}$/i, "Finish with Best regards,"]],
    a2: "Hello Ken,\n\nI’m Valérie. I’m a quality technician in France. I check glass samples and I write reports. In my free time, I enjoy cycling. What do you do?\n\nBest regards,\nValérie", b1: "Hi Ken,\n\nWelcome to the project group! I’m Valérie, and I work as a quality technician in a glass testing laboratory in France. My main duties include checking samples and reviewing test results. Outside work, I enjoy cycling and hiking. What about you? What does your job involve?\n\nBest wishes,\nValérie", back: "Hi Valérie, great to meet you! I’m an engineer and I enjoy cycling too. Let’s talk soon! Ken" }
];

/* ---------- GAMES ---------- */
const QC = [["I check samples every day.", 1], ["She check the results.", 0, "She checks the results."], ["I’m an engineer.", 1], ["I am technician.", 0, "I am a technician."], ["I enjoy cycling.", 1], ["I enjoy to hike.", 0, "I enjoy hiking."], ["Could you repeat that, please?", 1], ["Could you to call me back?", 0, "Could you call me back?"], ["I need it by Thursday.", 1], ["The meeting is in Monday.", 0, "The meeting is on Monday."], ["Where do you work?", 1], ["Where you live?", 0, "Where do you live?"], ["It takes an hour.", 1], ["He doesn’t works on Friday.", 0, "He doesn’t work on Friday."], ["What does Marta do?", 1], ["I want speak English.", 0, "I want to speak English."]];
const NOUNS = [["technician", "a", "“t” is a consonant sound"], ["engineer", "an", "“e” is a vowel sound"], ["hour", "an", "the h is silent: “our”"], ["university", "a", "it sounds like “you”"], ["email", "an", "“ee” is a vowel sound"], ["report", "a", "“r” is a consonant sound"], ["office", "an", "“o” is a vowel sound"], ["European lab", "a", "it sounds like “you”"], ["assistant", "an", "“a” is a vowel sound"], ["visitor", "a", "“v” is a consonant sound"], ["honest answer", "an", "the h is silent: “onest”"], ["uniform", "a", "it sounds like “you”"], ["umbrella", "an", "“u” sounds like “uh”, a vowel"], ["holiday", "a", "here, you can hear the h"], ["interview", "an", "“i” is a vowel sound"], ["quality test", "a", "“kw” is a consonant sound"]];
const TABOO = [["sample", ["glass", "test", "piece"]], ["deadline", ["date", "day", "finish"]], ["colleague", ["work", "team", "company"]], ["report", ["write", "result", "document"]], ["cycling", ["bike", "sport", "ride"]], ["to repeat", ["again", "say", "twice"]], ["manager", ["boss", "team", "leader"]], ["phone call", ["number", "ring", "speak"]], ["laboratory", ["test", "work", "science"]], ["weekend", ["Saturday", "Sunday", "free"]]];

/* ---------- FOLLOW-UP (Qualiopi) ---------- */
const OBJ = [["Comprendre des documents professionnels en anglais", "Boîte de réception : 6 messages (SMS, e-mails, chat) et QCM", "Repérer l’action, le détail, la date limite et le mode de réponse.", ["inbox"]], ["Comprendre des échanges oraux en anglais en contexte professionnel", "Trois appels simulés, message vocal et dictée", "Relever le chiffre, l’échéance et la suite à donner.", ["listen"]], ["Rédiger des écrits professionnels clairs et adaptés", "Atelier d’écriture : e-mail de confirmation, SMS, présentation", "Vérifier la clarté, le registre, l’action, la valeur et le délai.", ["write"]], ["Interagir à l’oral dans des situations professionnelles courantes", "Présentation orale, simulateur d’appel en trois tours, jeux de questions", "Se présenter, faire répéter, confirmer les détails, réagir à un changement.", ["speak"]]];
const STATUS = ["Non évalué à ce stade", "Objectif en cours d’acquisition", "Objectif atteint", "Objectif non atteint"];
/* grammar rules in the French follow-up: [name, what for, use in the CLOE preparation] */
const RULES = {
  g1: ["Le présent simple", "parler de son métier, de ses habitudes et de faits", "se présenter et décrire ses missions"],
  g2: ["Les questions", "do, does et les mots interrogatifs", "poser des questions et relancer l’échange"],
  g3: ["Les articles a, an ou rien", "annoncer un métier, un lieu ou un objet", "se présenter avec des phrases correctes"],
  g4: ["Verbe + -ing, to ou verbe seul", "I enjoy cycling, I want to cycle, I can cycle", "parler de ses loisirs, de ses objectifs et de ses capacités"],
  g5: ["Les demandes polies", "Could you…? et Would you mind…?", "faire répéter et formuler une demande professionnelle"],
  g6: ["By, on, until, at, in", "les délais et les rendez-vous", "comprendre et confirmer une échéance"]
};
const PLAN = `My first lab call|Welcome to the lab|Can you say that again?|The test routine|A colour question|The missing attachment|Which glass is it?|The decimal point|Light and wavelength|A second measurement|Behind the average|Outside the range|What happened yesterday?|A progress update|Fill it in|Follow up by phone|A certificate request|A change of plan|The handover|The international visit`.split("|");
const RATHER = [["work in Milan", "work in Osaka"], ["phone a customer", "write ten emails"], ["start work at 6 am", "finish work at 8 pm"], ["go cycling in the rain", "go hiking in the snow"], ["test glass all day", "be in meetings all day"], ["speak English perfectly", "speak five languages a little"]];
const ROLES = [["📞 The bad line", "Caller: ask for a report. Speak quietly and very fast.", "Valérie: ask the caller to repeat, to speak more slowly and to spell the name."], ["🤝 The new colleague", "New colleague: you’re from Brussels. Ask Valérie three questions about her job.", "Valérie: answer, then ask three questions back."], ["⏰ The impossible deadline", "Caller: you need the results today. Insist politely.", "Valérie: say it isn’t possible today. Offer a solution."], ["☕ The coffee break", "Colleague: talk about your weekend and your hobbies.", "Valérie: react, say what you enjoy and keep the conversation going."]];

/* ============================================================
   PART 2 · THE ENGINE
   ============================================================ */
const $ = (q, r = document) => r.querySelector(q), $$ = (q, r = document) => [...r.querySelectorAll(q)];
const KEY = "glassworks-lesson1";
const esc = v => String(v ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
/* el("button.big", {onclick, ...}, children…) */
function el(tag, props = {}, ...kids) {
  const [t, ...cls] = tag.split("."), n = document.createElement(t || "div");
  if (cls.length) n.className = cls.join(" ");
  for (const [k, v] of Object.entries(props || {})) {
    if (v == null || v === false) continue;
    if (k === "html") n.innerHTML = v;
    else if (k.startsWith("on")) n[k] = v;
    else if (k === "class") n.className += " " + v;
    else if (k === "style") n.style.cssText = v;
    else if (v === true && k in n) n[k] = true;
    else n.setAttribute(k, v);
  }
  if (t === "button") n.type = "button";
  kids.flat(9).forEach(k => k != null && k !== false && k !== "" && n.append(k));
  return n;
}
const shuffle = a => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [b[i], b[j]] = [b[j], b[i]]; } return b; };
const pick = a => a[Math.random() * a.length | 0];
const fr = t => el("p.fr", { lang: "fr" }, t);
const frs = t => el("small.fr", { lang: "fr" }, t);
const today = () => new Date().toLocaleDateString("sv-SE");
const COL = { s: "subj", v: "verb", e: "end", h: "help", o: "rest" };
const paint = t => t.replace(/\[([svoeh]):([^\]]*)\]/g, (_, k, x) => `<span class="${COL[k]}">${x}</span>`);
const strip = t => t.replace(/\[([svoeh]):([^\]]*)\]/g, "$2").replace(/<small>.*?<\/small>/g, "").replace(/<[^>]+>/g, "").replace(/[\[\]‿]/g, "");
const and = a => a.length < 2 ? a.join("") : a.slice(0, -1).join(", ") + " and " + a.at(-1);

/* ---------- saved state ---------- */
const blank = () => ({ level: "A2", fr: true, snd: true, accent: "en-GB", rate: "0.95", tab: "home", ex: {}, stars: {}, know: {}, build: { sel: JSON.parse(JSON.stringify(BUILD.start)), adds: {}, yrs: {}, fld: {}, force: {}, km: "3", town: BUILD.town, scene: "meeting" }, mail: 0, mailSt: {}, text: {}, sent: {}, survey: {}, f: {}, call: {}, sessions: [] });
/* Is this a full sentence, or a piece to join to the sentence before it? */
const isSentence = t => /^(I|we|my|our|it|its|he|she|they|there|this|that|these|those|you|what|where|when|why|how|do|does|is|are)\b/i.test(t.trim()) || /\bI\b/.test(t) || /, (we|there|my) /.test(t) || /\?\s*$/.test(t);
/* Work saved with the first version of this page is converted, never thrown away */
function migrate(o) {
  const B = o.build = { ...blank().build, ...o.build };
  if (B.own) { Object.entries(B.own).forEach(([k, t]) => { if (t?.trim() && !B.adds[k]?.length) B.adds[k] = [{ t: t.trim(), join: !isSentence(t) }]; }); delete B.own; }
  if (B.years) B.yrs[B.sel.years?.[0] ?? 0] ??= B.years;
  if (B.field) B.fld[B.sel.study?.[0] ?? 0] ??= B.field;
  delete B.years; delete B.field;
  if (!Array.isArray(o.sessions)) {
    const ids = Object.keys(o.ex).filter(i => o.ex[i].tries || o.ex[i].rev), f = o.f || {}; o.sessions = [];
    // the first lesson was on 30 December, before the page could record sessions
    if (ids.length) o.sessions.push({ id: "s1", live: true, date: "2026-12-30", start: "14:00", end: "15:00", last: 0, ids: Object.fromEntries(ids.map(i => [i, 1])), log: {}, rules: {}, o: Object.fromEntries(["work", "notes", "next"].filter(k => f[k]).map(k => [k, f[k]])) });
    o.f = { name: f.name || "" };
  }
  return o;
}
let S = blank(), saveFail = false;
try { const o = JSON.parse(localStorage.getItem(KEY)); if (o && o.ex) S = migrate({ ...S, sessions: undefined, ...o }); } catch { }
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { if (!saveFail) { saveFail = true; toast("This browser cannot save your work. Save your results as a PDF before you leave."); } } }
/* The surname is never written in these files. It comes from the folder name (Firstname_Surname) or from the field in Results. */
const folderName = () => { try { return decodeURIComponent(location.pathname).normalize("NFC").split("/").find(x => /^val[ée]rie[ _-]\p{L}{2,}$/iu.test(x))?.replace(/[_-]/g, " ").replace(/^valerie/i, "Valérie") || ""; } catch { return ""; } };
if (!S.f.name) S.f.name = folderName();
const who = () => S.f.name || "Valérie";

/* ---------- sessions: one button at the start, the follow-up writes itself ---------- */
const hm = (d = new Date()) => { const m = Math.round((d.getHours() * 60 + d.getMinutes()) / 5) * 5 % 1440; return String(m / 60 | 0).padStart(2, "0") + ":" + String(m % 60).padStart(2, "0"); };
const newSes = live => { const s = { id: "s" + Date.now(), live, date: today(), start: hm(), end: "", last: Date.now(), ids: {}, log: {}, rules: {}, o: {} }; S.sessions.push(s); return s; };
/* the open session; one that was never closed ends at its last activity */
function liveNow() {
  const s = S.sessions.find(x => x.live && !x.end); if (!s) return null;
  if (s.date !== today() || Date.now() - s.last > 2 * 36e5) { s.end = hm(new Date(s.last || Date.now())); save(); return null; }
  return s;
}
function curSes() {
  const live = liveNow(); if (live) return live;
  return S.sessions.find(x => !x.live && x.date === today()) || newSes(false);
}
function logItem(id) { const s = curSes(); s.ids[id] = 1; s.last = Date.now(); if (!s.live) s.end = hm(); }
function logAct(k) { const s = curSes(); s.log[k] = 1; s.last = Date.now(); if (!s.live) s.end = hm(); }
function startSession() {
  const last = S.sessions.filter(x => x.live).at(-1);
  if (last && last.date === today() && last.last && Date.now() - last.last < 30 * 6e4) { last.end = ""; last.last = Date.now(); toast("Session open again."); } else { newSes(true); toast("The session has started. Everything you do is now in the follow-up."); }
  delete S.pickSes; tone("ding"); save(); drawSes(); if (["home", "results"].includes(S.tab)) redraw();
}
function endSession() {
  const s = liveNow(); if (!s) return; s.end = hm(); s.last = Date.now(); S.pickSes = s.id; save(); drawSes(); shards(24); go("results");
  later(() => { $(".suivi").open = true; $(".suivi").scrollIntoView({ block: "start" }); toast("Session finished. The report is ready."); }, 60);
}
function drawSes() { const b = $("#sesBtn"), s = liveNow(); b.classList.toggle("on", !!s); b.textContent = s ? `■ End the session (${s.start})` : "▶ Start the session"; }
function sessionCard() {
  const s = liveNow(), n = S.sessions.filter(x => x.live).length;
  return el("div.sescard", { class: s ? "on" : "" }, el("div", {}, el("h2", {}, s ? `Session ${n} is open` : n ? "Welcome back! Ready for session " + (n + 1) + "?" : "Ready for your first session?"), el("p", {}, s ? `Started at ${s.start}. Your activities are added to the follow-up.` : "Press the button at the start of each lesson with Tisha. The date, times and activities fill themselves in."), fr(s ? "Les activités s’ajoutent toutes seules au suivi." : "Cliquez au début de chaque cours avec Tisha : la date, les horaires et les activités se remplissent tout seuls.")), el("button.big", { onclick: () => liveNow() ? endSession() : startSession() }, s ? "■ End the session" : "▶ Start the session"));
}

/* ---------- every scored item, by chapter ---------- */
const REG = {}, reg = (ch, id) => (REG[ch] ||= []).push(id);
const LV = [["m", "Choose", "Choisir"], ["g", "Complete", "Compléter"], ["o", "Build", "Construire"], ["f", "Repair", "Corriger"]];
const WLV = [["m", "French to English", "Du français à l’anglais"], ["d", "Definitions", "Définitions"], ["g", "Listen and type", "Écouter et écrire"]];
const catWords = c => WORDS.filter(w => w.c === c), cue = w => w.replace(/^(to|a) /, "");
reg("meet", "b-built"); reg("meet", "b-spoken");
["an", "ing"].forEach(k => [0, 1, 2, 3, 4, 5].forEach(i => reg("meet", `q${k}-${i}`)));
WORDS.forEach((w, i) => WLV.forEach(l => reg("words", `w-${l[0]}-${i}`)));
UNITS.forEach(u => LV.forEach(l => u[l[0]].forEach((_, i) => reg("grammar", `${u.id}-${l[0]}-${i}`))));
MAILS.forEach((m, i) => { m.q.forEach((_, j) => reg("inbox", `i${i}-q${j}`)); reg("inbox", `i${i}-r`); reg("inbox", `i${i}-h`); });
CALLS.forEach(c => c.f.forEach((_, i) => reg("listen", `${c.id}-${i}`)));
VOICEMAIL.q.forEach((_, i) => reg("listen", `vm-${i}`)); DICT.forEach((_, i) => reg("listen", `d-${i}`));
CALLSIM.forEach((_, i) => reg("speak", `s-${i}`));
WRITE.forEach(w => reg("write", `${w.id}-sent`));
const isOver = i => S.ex[i]?.ok || S.ex[i]?.rev;
const points = ids => ids.filter(i => S.ex[i]?.ok && !S.ex[i]?.rev).length, done = ids => ids.filter(isOver).length;
const total = () => Object.values(REG).flat(), starCount = () => Object.values(S.stars).reduce((a, b) => a + b, 0);
function record(id, ok, extra = {}) {
  const a = S.ex[id] ||= { tries: 0 }; logItem(id);
  if (!a.ok) { a.tries++; if (ok) { a.ok = true; if (a.tries === 1 && !a.hint && !a.rev) a.first = true; } Object.assign(a, extra); }
  save(); drawTabs(); tone(ok ? "ok" : "no");
}

/* ---------- sound ---------- */
let ac;
function tone(k) {
  if (!S.snd) return;
  try {
    ac ||= new (window.AudioContext || window.webkitAudioContext)();
    const seq = { ok: [[880, 0], [1320, .08]], no: [[220, 0], [185, .1]], ding: [[1046, 0], [1568, .12]], ring: [[480, 0], [620, .02], [480, .4], [620, .42]], win: [[784, 0], [988, .1], [1175, .2], [1568, .3]], send: [[600, 0], [900, .07], [1200, .14]] }[k];
    seq.forEach(([f, t]) => { const o = ac.createOscillator(), g = ac.createGain(), at = ac.currentTime + t; o.type = k === "no" ? "triangle" : "sine"; o.frequency.value = f; g.gain.setValueAtTime(.0001, at); g.gain.exponentialRampToValueAtTime(.12, at + .02); g.gain.exponentialRampToValueAtTime(.0001, at + .3); o.connect(g).connect(ac.destination); o.start(at); o.stop(at + .4); });
  } catch { }
}
/* English voices only: a French phone must never read English with a French voice */
let voices = [];
const loadVoices = () => { voices = window.speechSynthesis ? speechSynthesis.getVoices().filter(v => /^en[-_]/i.test(v.lang)) : []; };
if (window.speechSynthesis) { loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; }
const FEM = /female|samantha|karen|kate|serena|martha|hazel|susan|zira|sonia|libby|maisie|jenny|aria|natasha|google us english|catherine|moira|tessa|victoria|allison|\bava\b/i, MAL = /\bmale|daniel|george|ryan|thomas|\bguy\b|david|\bmark\b|\balex\b|fred|aaron|arthur|gordon|william|oliver|james|\blee\b/i;
function voiceFor(sex) {
  const same = voices.filter(v => v.lang.replace("_", "-") === S.accent), pool = same.length ? same : voices;
  return (sex && pool.find(v => (sex === "f" ? FEM : MAL).test(v.name))) || pool[0];
}
let sayId = 0;
const note = t => { $("#notice").textContent = t; };
function say(text, o = {}) {
  const me = ++sayId;
  if (!window.speechSynthesis) { note("Audio is not available here. Read the script with your teacher."); return; }
  speechSynthesis.cancel(); loadVoices();
  const clean = strip(text).replace(/_+/g, "…").replace(/[\u{1F000}-\u{1FAFF}\u2600-\u27BF\uFE0F]/gu, "").replace(/([.,!?])?\n+/g, (_, p) => (p || ".") + " ");
  const u = new SpeechSynthesisUtterance(clean), v = voiceFor(o.sex);
  if (v) { u.voice = v; u.lang = v.lang; note(v.lang.replace("_", "-") === S.accent ? "" : `This device has no ${$("#accent").selectedOptions[0].text} voice, so you hear another English voice.`); }
  else { u.lang = S.accent; note("No English voice found on this device. Install one in your device settings, or read the script with your teacher."); }
  u.rate = +(o.rate || S.rate); window._u = u;
  setTimeout(() => me === sayId && speechSynthesis.speak(u), 40);
}
const hush = () => { sayId++; window.speechSynthesis?.cancel(); };
const ear = (t, label = "Listen", o) => el("button.ear", { onclick: e => { e.stopPropagation(); say(t, o); }, "aria-label": "Listen: " + strip(t) }, "🔊" + (label ? " " + label : ""));
let toastT;
function toast(t) { const n = $("#toast"); n.textContent = t; n.classList.add("on"); clearTimeout(toastT); toastT = setTimeout(() => n.classList.remove("on"), 3200); }
const calm = matchMedia("(prefers-reduced-motion:reduce)").matches;
function shards(n = 40) {
  if (calm) return;
  const box = el("div.shards", { "aria-hidden": "true" });
  for (let i = 0; i < n; i++) box.append(el("i", { style: `left:${Math.random() * 100}%;background:${pick(["#ff5a4f", "#ffc21a", "#00b3a6", "#2f5bff", "#f0378f", "#8a4dff"])};animation-delay:${Math.random() * .4}s;--r:${Math.random() * 720 - 360}deg;clip-path:${pick(["polygon(50% 0,100% 100%,0 70%)", "polygon(0 20%,80% 0,100% 90%,20% 100%)", "polygon(20% 0,100% 40%,50% 100%)"])}` }));
  document.body.append(box); setTimeout(() => box.remove(), 2400);
}
async function copy(t) {
  try { await navigator.clipboard.writeText(t); } catch { const a = el("textarea"); a.value = t; document.body.append(a); a.select(); document.execCommand("copy"); a.remove(); }
  toast("Copied!");
}
function download(name, blob) { const a = el("a", { href: URL.createObjectURL(blob), download: name.normalize("NFD").replace(/[\u0300-\u036f]/g, "") }); a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 3000); }

/* ---------- chapters ---------- */
const CH = {
  meet: { n: "Meet me", i: "🪪", t: "Create your presentation", c: "#ff8375", clock: "09:00", p: "New day, new colleagues. Pick the pieces that describe you, and watch your presentation appear.", f: "Choisissez les éléments qui vous décrivent : votre présentation s’écrit toute seule." },
  words: { n: "Word lab", i: "🧪", t: "Word lab", c: "#2fd0c2", clock: "09:10", p: "Your words for today. Look, listen, read the example, then test yourself.", f: "Vos mots du jour. Regardez, écoutez, lisez l’exemple, puis testez-vous." },
  grammar: { n: "Grammar", i: "🧩", t: "Grammar workshop", c: "#b79dff", clock: "09:15", p: "Six clear rules. For each one: see it, avoid the traps, build it, then practise on four levels.", f: "Six règles claires. Pour chacune : observer, éviter les pièges, construire, puis s’entraîner sur quatre niveaux." },
  inbox: { n: "Inbox", i: "📬", t: "Your inbox is waking up", c: "#7db2ff", clock: "09:20", p: "Emails, texts and chats arrive one by one. Open them, find the key information and reply.", f: "Les messages arrivent un par un. Ouvrez-les, repérez l’essentiel et répondez." },
  listen: { n: "Listen", i: "🎧", t: "The phone is ringing", c: "#ffab3d", clock: "11:00", p: "Train your ear, then answer real calls and take notes.", f: "Entraînez votre oreille, puis répondez aux appels et prenez des notes." },
  speak: { n: "Speak", i: "🎙️", t: "It’s your turn to speak", c: "#ff8ac1", clock: "11:30", p: "Take Marta’s call three times: with help, with key words, then alone.", f: "Prenez l’appel de Marta trois fois : avec aide, avec des mots-clés, puis sans aide." },
  write: { n: "Write", i: "✏️", t: "Writing studio", c: "#8fdc60", clock: "11:50", p: "Choose ready-made phrases, make them yours and press Send. You will get an answer!", f: "Choisissez des phrases prêtes, personnalisez-les et envoyez. Vous recevrez une réponse !" },
  games: { n: "Games", i: "🎲", t: "Break time: games", c: "#ffcf33", clock: "12:00", p: "Win stars alone, or play live with Tisha.", f: "Gagnez des étoiles en solo ou jouez en direct avec Tisha." },
  results: { n: "Results", i: "⭐", t: "Your results", c: "#c3ccff", clock: "12:15", p: "Look at everything you have done in this lesson.", f: "Regardez tout ce que vous avez fait dans cette leçon." }
};
const ORDER = Object.keys(CH), VIEW = {};
const pct = ch => ch === "games" ? Math.min(100, Math.round(starCount() / 12 * 100)) : Math.round(ch === "results" ? done(total()) / total().length * 100 : done(REG[ch]) / REG[ch].length * 100);
function drawTabs() {
  const nav = $("#tabs");
  if (!nav.children.length) nav.append(...ORDER.map(k => el("button", { style: `--c:${CH[k].c}`, onclick: () => go(k) }, CH[k].i + " " + CH[k].n, el("i"))));
  ORDER.forEach((k, i) => { const b = nav.children[i]; b.lastChild.style.width = pct(k) + "%"; S.tab === k ? b.setAttribute("aria-current", "page") : b.removeAttribute("aria-current"); });
}
const timers = new Set();
const later = (f, ms) => { const t = setTimeout(() => { timers.delete(t); f(); }, ms); timers.add(t); };
const calmTimers = () => { timers.forEach(clearTimeout); timers.clear(); };
function go(k, keep) {
  hush(); stopRec(); calmTimers(); S.tab = k; save(); drawTabs();
  const m = $("#main"); m.replaceChildren();
  if (k === "home") VIEW.home(m); else {
    const c = CH[k], w = el("div.wrap.body"), nx = ORDER[ORDER.indexOf(k) + 1]; m.style.setProperty("--c", c.c);
    m.append(el("section.head", {}, el("div.wrap", {}, el("time", {}, c.clock), el("h1", {}, c.t), el("p", {}, c.p), fr(c.f))), w); VIEW[k](w);
    if (nx) w.append(el("div.next", {}, el("button.big", { onclick: () => go(nx) }, `Next: ${CH[nx].n} ${CH[nx].i}`)));
  }
  if (!keep) { scrollTo(0, 0); const t = $("#tabs [aria-current]"), n = $("#tabs"); if (t) n.scrollLeft = t.offsetLeft - n.clientWidth / 2 + t.offsetWidth / 2; }
}
const redraw = () => { const y = scrollY; go(S.tab, true); scrollTo(0, y); };
function lvl(host, cb) {
  host.replaceChildren(...["A2", "B1"].map(l => el("button", { "aria-pressed": String(S.level === l), onclick: () => { S.level = l; save(); lvl($("#lvlTop")); if (cb) { lvl(host, cb); cb(); } else redraw(); } }, l, el("small", {}, l === "A2" ? "clear and short" : "richer sentences"))));
  return host;
}
const lvlBar = cb => lvl(el("div.lvl", { role: "group", "aria-label": "Level" }), cb);
const L = (a, b) => S.level === "A2" ? a : b;
const sec = (t, sub, f) => el("div.sec", {}, el("h2", {}, t), sub && el("p", {}, sub), f && fr(f));

/* ---------- the stained-glass window ---------- */
const ART = {
  meet: '<circle cx="50" cy="34" r="17" fill="#ffe3c2"/><path d="M33 32q2-20 18-19 17 1 16 20-10-2-14-10-6 8-20 9z" fill="#7a2f2a"/><path d="M18 88q2-32 32-32t32 32z" fill="#fff"/><path d="M42 57l8 12 8-12" fill="#2f5bff"/>',
  words: '<path d="M40 14h20v26l22 38q4 10-7 10H25q-11 0-7-10l22-38z" fill="#eafffb"/><path d="M30 58h40l12 20q4 10-7 10H25q-11 0-7-10z" fill="#ff5a4f"/><path d="M36 14h28"/><circle cx="44" cy="72" r="4" fill="#fff"/><circle cx="59" cy="76" r="5" fill="#fff"/>',
  grammar: '<path d="M12 14h34v12a9 9 0 1 1 0 16v8H12z" fill="#ff5a4f"/><path d="M88 14v36H76a9 9 0 1 1-16 0H46v-8a9 9 0 1 0 0-16V14z" fill="#ffc21a"/><path d="M12 50h34v36H12z" fill="#fff"/><path d="M46 50h14a9 9 0 1 0 16 0h12v36H46z" fill="#2f5bff"/>',
  inbox: '<rect x="12" y="26" width="76" height="52" rx="4" fill="#fff"/><path d="M12 28l38 30 38-30" fill="#ffe9a8"/><circle cx="84" cy="26" r="12" fill="#ff3d55"/>',
  listen: '<path d="M20 62V50a30 30 0 0 1 60 0v12" stroke-width="7"/><rect x="12" y="54" width="18" height="30" rx="7" fill="#2f5bff"/><rect x="70" y="54" width="18" height="30" rx="7" fill="#2f5bff"/><path d="M42 62v12M50 54v28M58 62v12" stroke-width="5"/>',
  speak: '<path d="M12 18h76v46H48L30 84V64H12z" fill="#fff"/><circle cx="32" cy="41" r="5" fill="#f0378f"/><circle cx="50" cy="41" r="5" fill="#ffc21a"/><circle cx="68" cy="41" r="5" fill="#2f5bff"/>',
  write: '<path d="M66 12l22 22-48 48-26 6 5-27z" fill="#ffc21a"/><path d="M66 12l22 22-10 10-22-22z" fill="#ff5a4f"/><path d="M19 61l21 21-26 6z" fill="#ffe3c2"/>',
  games: '<rect x="16" y="22" width="60" height="60" rx="12" fill="#fff" transform="rotate(-10 46 52)"/><circle cx="32" cy="40" r="5" fill="#ff3d55"/><circle cx="46" cy="52" r="5" fill="#ff3d55"/><circle cx="60" cy="64" r="5" fill="#ff3d55"/>',
  results: '<path d="M50 8l13 28 30 4-22 21 6 31-27-15-27 15 6-31L7 40l30-4z" fill="#ffc21a"/>'
};
const GLASS = { meet: ["#ff8f7f", "#ff6250", "#ffb199", "#ef4c3a"], words: ["#4fdccf", "#12b3a5", "#97f0e6", "#0aa597"], grammar: ["#b79bff", "#9470ff", "#d5c5ff", "#8055f0"], inbox: ["#8ec0ff", "#5a97ff", "#c1ddff", "#417cf5"], listen: ["#ffbf5c", "#ffa02c", "#ffd998", "#f08c10"], speak: ["#ff9fcd", "#fb6cac", "#ffc9e2", "#e84c94"], write: ["#a5e373", "#79cf48", "#cbf3a9", "#5fb835"], games: ["#ffe06b", "#ffc817", "#fff0ab", "#f3b300"], results: ["#9aabff", "#6d82f5", "#c4ceff", "#566cdf"] };
function windowSVG() {
  const X = [10, 123.3, 236.6, 350], Y = [10, 150, 268, 390], arch = "M10 390V130C10 48 92 10 180 10S350 48 350 130V390Z"; let s = "";
  ORDER.forEach((k, n) => {
    const c = n % 3, r = n / 3 | 0, x0 = X[c], x1 = X[c + 1], y0 = Y[r], y1 = Y[r + 1], g = GLASS[k], cx = x0 + (x1 - x0) * (.35 + .1 * (n % 4)), cy = y0 + (y1 - y0) * (.4 + .07 * (n % 3)), mx = (x0 + x1) / 2, my = (y0 + y1) / 2, lit = pct(k) >= 60;
    const pts = [[x0, y0], [mx + 14, y0], [x1, y0], [x1, my - 10], [x1, y1], [mx - 16, y1], [x0, y1], [x0, my + 12]];
    s += `<g class="pane${lit ? " lit" : ""}" data-k="${k}" tabindex="0" role="link" aria-label="${CH[k].n}, ${pct(k)} percent done"><g>` + pts.map((p, i) => `<path d="M${cx} ${cy}L${p}L${pts[(i + 1) % 8]}Z" fill="${g[i % 4]}" stroke="#141338" stroke-width="1.6"/>`).join("") + `</g><g transform="translate(${mx - 30} ${r ? y0 + 16 : y0 + 52}) scale(.6)" stroke="#141338" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" fill="none">${ART[k]}</g><text x="${mx}" y="${y1 - 13}">${CH[k].n}</text>${lit ? `<path class="spark" transform="translate(${x1 - 24} ${y1 - 46})" d="M0-12L3-3 12 0 3 3 0 12-3 3-12 0-3-3Z"/>` : ""}</g>`;
  });
  return `<svg viewBox="0 0 360 400" role="group" aria-label="Stained-glass window: choose a chapter"><defs><clipPath id="arch"><path d="${arch}"/></clipPath><linearGradient id="sheen" x2="1" y2="1"><stop stop-color="#fff" stop-opacity=".5"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/></linearGradient></defs><g clip-path="url(#arch)">${s}<path d="M-20 260L250-40H330L-20 350Z" fill="url(#sheen)" pointer-events="none"/><path d="M123.3 0V400M236.6 0V400M0 150H360M0 268H360" stroke="#141338" stroke-width="7" pointer-events="none"/></g><path d="${arch}" fill="none" stroke="#141338" stroke-width="13"/><path d="${arch}" fill="none" stroke="#6a75c4" stroke-width="2.5"/></svg>`;
}
VIEW.home = m => {
  const p = done(total()), win = el("div.window", { html: windowSVG() });
  $$(".pane", win).forEach(g => { g.onclick = () => go(g.dataset.k); g.onkeydown = e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(g.dataset.k); } }; });
  m.append(el("section.hero", {}, el("div.wrap.heroin", {},
    el("div.herotx", {}, el("h1", {}, "Hello Valérie, your phone is about to ring."), el("p.lead", {}, "This morning, Marta will call you from Milan. Before that, you will introduce yourself, learn the right words and open your inbox."), fr("Ce matin, Marta vous appelle de Milan. Avant cela, vous allez vous présenter, apprendre les mots utiles et ouvrir votre boîte de réception."),
      el("div.row", {}, el("button.big", { onclick: () => go(p ? ORDER.find(k => k !== "results" && pct(k) < 100) || "results" : "meet") }, p ? "Continue my morning" : "Start my morning"), el("button.big.alt", { onclick: () => go("games") }, "Just play a game")),
      el("div.stats", {}, el("p", {}, el("b", {}, String(points(total()))), ` of ${total().length} points`), el("p", {}, el("b", {}, String(starCount())), " game stars"), el("p", {}, el("b", {}, String(ORDER.filter(k => pct(k) >= 60).length)), " of 9 panes lit"))),
    win)),
    el("section.wrap.body", {}, sessionCard(), sec("Your morning at the lab", "Follow the clock, or click any pane of the window. A pane lights up when you finish 60% of the chapter.", "Suivez l’horloge ou cliquez sur un carreau du vitrail. Il s’illumine quand 60 % du chapitre est fait."),
      el("div.clock", {}, ORDER.map(k => el("button", { style: `--c:${CH[k].c}`, onclick: () => go(k) }, el("time", {}, CH[k].clock), el("b", {}, CH[k].i + " " + CH[k].t), el("i", {}, pct(k) + "%"), el("span", {}, CH[k].p))))));
};

/* ============ EXERCISE DECK : one big question at a time ============ */
const EXP = [[/\bcan't\b/g, "can not"], [/\bcannot\b/g, "can not"], [/\bwon't\b/g, "will not"], [/n't\b/g, " not"], [/'m\b/g, " am"], [/'re\b/g, " are"], [/'ll\b/g, " will"], [/'d\b/g, " would"], [/'ve\b/g, " have"], [/\b(he|she|it|that|there|what|where|who)'s\b/g, "$1 is"]];
const norm = t => { let x = t.toLowerCase().replace(/[’‘`´]/g, "'"); EXP.forEach(([a, b]) => x = x.replace(a, b)); return x.replace(/[.,!?;:…“”"]/g, " ").replace(/\s+/g, " ").trim(); };
const right = (v, a) => a.split("|").some(x => norm(x) === norm(v));
/* item: {id, kind: mcq|gap|order|fix|dict, q, a, opts, hint, why, say, full} */
function deck(items, onEnd) {
  const box = el("div.deck"); let at = Math.max(0, items.findIndex(x => !isOver(x.id)));
  const redo = x => { delete S.ex[x.id]; x._o = null; };
  const draw = () => {
    const it = items[at], over = isOver(it.id), first = it.a.split("|")[0];
    const dots = el("div.dots", {}, items.map((x, i) => { const s = S.ex[x.id] || {}; return el("button", { class: s.rev ? "seen" : s.ok ? "ok" : s.tries ? "no" : "", "aria-current": i === at ? "true" : null, "aria-label": `Question ${i + 1}`, onclick: () => { at = i; draw(); } }, String(i + 1)); }));
    const fb = el("div.fb", { role: "status" }), acts = el("div.row.acts"), stage = el("div.stage");
    const full = it.full || (it.q?.includes("___") ? it.q.replace(/ \([^)]*\)$/, "").replace("___", first === "(nothing)" ? "" : first).replace(/\s+/g, " ") : first);
    const showFb = msg => {
      const s = S.ex[it.id] || {};
      if (isOver(it.id)) { fb.className = "fb " + (s.rev ? "seen" : "good"); fb.replaceChildren(el("b", {}, s.rev ? "The answer: " : pick(["Correct! ", "Correct! Excellent! ", "Correct! Well done! "])), full, " ", ear(full, "")); if (it.why || it.hint) fb.append(el("p", {}, "💡 " + (it.why || it.hint))); }
      else if (msg) { fb.className = "fb bad"; fb.replaceChildren(el("b", {}, "Incorrect. "), msg); }
    };
    const win = () => { record(it.id, true, { val: first }); draw(); if (items.every(x => isOver(x.id))) { tone("win"); shards(); onEnd?.(); } };
    const lose = (v, m) => { record(it.id, false, { val: v }); box.classList.remove("shake"); void box.offsetWidth; box.classList.add("shake"); showFb(m || "Try again. 💡 " + it.hint); $$(".dots button", box)[at].className = "no"; };
    const qtext = el("p.q", { html: esc(it.q || "").replace("___", `<span class="gap${over ? " full" : ""}">${over ? esc(first) : "&nbsp;"}</span>`) });
    if (it.kind === "mcq") {
      stage.append(qtext, el("div.opts", {}, (it._o ||= shuffle([it.a, ...it.opts])).map(o => el("button", { disabled: over, class: over && o === it.a ? "good" : "", onclick: e => { if (o === it.a) win(); else { e.currentTarget.disabled = true; e.currentTarget.classList.add("bad"); lose(o); } } }, o))));
    } else if (it.kind === "order") {
      const T = it.words, idx = it._o ||= (() => { const s = shuffle(T.map((_, i) => i)); return s.every((x, i) => x === i) ? s.reverse() : s; })(), put = over ? T.map((_, i) => i) : [], line = el("div.line"), bank = el("div.bank");
      const add = i => { if (T[i] == null || put.includes(i)) return; put.push(i); tiles(); if (put.length === T.length) { const v = put.map(n => T[n]).join(" "); v === T.join(" ") ? win() : lose(v, "Not this order yet. Click a word to take it out. 💡 " + it.hint); } };
      const tiles = () => {
        line.replaceChildren(...put.map((i, n) => el("button.tile", { disabled: over, onclick: () => { put.splice(n, 1); tiles(); } }, T[i])), el("span.punct", {}, it.end));
        bank.replaceChildren(...idx.filter(i => !put.includes(i)).map(i => el("button.tile", { draggable: "true", ondragstart: e => e.dataTransfer.setData("text/plain", i), onclick: () => add(i) }, T[i])));
      };
      line.ondragover = e => e.preventDefault(); line.ondrop = e => { e.preventDefault(); add(+e.dataTransfer.getData("text/plain")); };
      tiles(); stage.append(el("p.q.small", {}, "Click or drag the words into the right order."), line, bank);
    } else {
      if (it.kind === "fix") stage.append(el("p.q.wrong", {}, "🔧 " + it.q));
      else if (it.kind === "dict") stage.append(el("div.row.mid", {}, el("button.play", { onclick: () => say(it.say || first), "aria-label": "Play" }, "🔊"), el("button.ghost", { onclick: () => say(it.say || first, { rate: .6 }) }, "🐢 Slowly")), it.q ? el("p.q.small", {}, it.q) : "");
      else stage.append(qtext);
      const inp = el("input", { type: "text", id: "ans", autocomplete: "off", autocapitalize: "off", spellcheck: "false", placeholder: it.kind === "fix" ? "Write the correct sentence" : "Type here", "aria-label": "Your answer", disabled: over, onkeydown: e => { if (e.key === "Enter") chk(); }, oninput: () => { inp.className = right(inp.value, it.a) ? "good" : ""; } });
      inp.value = over ? first : it.kind === "fix" ? it.q : "";
      const chk = () => { if (!inp.value.trim()) return; if (right(inp.value, it.a)) win(); else { inp.className = "bad"; lose(inp.value); } };
      stage.append(el("div.row.type", {}, inp, over ? "" : el("button.big", { onclick: chk }, "Check")));
    }
    if (over) { showFb(); acts.append(el("button.ghost", { onclick: () => { redo(it); save(); drawTabs(); draw(); } }, "↺ Try again")); }
    else acts.append(el("button.ghost", { onclick: () => { (S.ex[it.id] ||= { tries: 0 }).hint = true; save(); fb.className = "fb hint"; fb.replaceChildren("💡 " + it.hint); } }, "💡 Hint"), el("button.ghost", { onclick: () => { Object.assign(S.ex[it.id] ||= { tries: 0 }, { rev: true, val: "" }); logItem(it.id); save(); drawTabs(); draw(); if (items.every(x => isOver(x.id))) onEnd?.(); } }, "Show the answer"));
    acts.append(el("span.grow"), el("span.score", {}, `${points(items.map(x => x.id))} / ${items.length}`), at < items.length - 1 ? el("button.big", { onclick: () => { at++; draw(); } }, "Next") : items.length > 1 ? el("button.ghost", { onclick: () => { items.forEach(redo); at = 0; save(); drawTabs(); draw(); } }, "↺ Start again") : "");
    box.replaceChildren(...(items.length > 1 ? [dots] : []), stage, fb, acts);
    if (items.length < 2) box.prepend(el("div.dots", { hidden: true }, el("button")));
  };
  draw(); return box;
}
const mk = (id, kind, x) => {
  if (kind === "m") return { id, kind: "mcq", q: x[0], a: x[1], opts: x[2], hint: x[3], why: x[3], full: x[4] };
  if (kind === "o") { const w = x[0].split("/"), end = w.pop(); return { id, kind: "order", words: w, end, a: w.join(" "), full: w.join(" ") + end, hint: x[1] }; }
  return { id, kind: kind === "g" ? "gap" : "fix", q: x[0], a: x[1], hint: x[2], full: kind === "f" ? x[1].split("|")[0] + x[0].slice(-1) : null };
};
/* level buttons + deck : [[label, french, items]] */
function levels(list) {
  const bar = el("div.lvbar", { role: "group", "aria-label": "Exercise level" }), slot = el("div"); let cur = Math.max(0, list.findIndex(l => done(l[2].map(x => x.id)) < l[2].length));
  const draw = () => {
    bar.replaceChildren(...list.map((l, i) => { const ids = l[2].map(x => x.id); return el("button", { "aria-pressed": String(i === cur), onclick: () => { cur = i; draw(); } }, el("span.st", { "aria-hidden": "true" }, "★".repeat(i + 1)), el("b", {}, l[0]), frs(l[1]), el("i", {}, `${points(ids)}/${ids.length}`)); }));
    slot.replaceChildren(deck(list[cur][2], () => { if (cur < list.length - 1) toast("Level finished! Try the next one."); const l = list[cur][2]; $("i", bar.children[cur]).textContent = `${points(l.map(x => x.id))}/${l.length}`; }));
  };
  draw(); return el("div.levels", {}, bar, slot);
}

/* ============ RULE BOARD ============ */
const legend = () => el("div.legend", { html: `<b>Colour code:</b> <span class="subj">subject</span><span class="help">helper</span><span class="verb">verb</span><span class="end">special ending</span><span class="rest">the rest</span>` });
const watchOut = list => el("div.watch", {}, el("h3", {}, "⚠️ Watch out!"), fr("Attention aux pièges"), el("div.traps", {}, list.map(([w, r, y, f]) => el("div.trap", {}, el("p.x", {}, el("span", { role: "img", "aria-label": "Wrong" }, "✗"), el("s", {}, w)), el("p.ok", {}, el("span", { role: "img", "aria-label": "Right" }, "✓"), el("b", { html: paint(r) }), ear(r, "")), el("p.y", { html: y }), fr(f)))));
const board = u => el("div.board", {}, el("div.btop", {}, el("h2", {}, u.i + " " + u.t), el("p", { html: u.when }), el("div.clues", {}, u.clue.map(c => el("span", {}, c)))), fr(u.fr), legend(),
  el("div.rows", {}, u.rows.map(r => el("div.rrow", {}, el("h3", {}, r[0]), [r[1], r[2]].map(x => el("p", {}, el("span", { html: paint(x) }), /^Mon/.test(x) ? "" : ear(x.replace(/🔊[^·]*/g, "").replace(/·/g, ",").replace(/ \+ /g, " ").replace(/[()]/g, "").replace(/ \/ /g, ", "), "")))))),
  el("div.more", { html: u.more }));

/* ============ SENTENCE MACHINES ============ */
const seg = (label, list, cur, cb) => el("div.seg", { role: "group", "aria-label": label }, el("span", {}, label), el("div.row", {}, list.map((x, i) => el("button", { "aria-pressed": String(i === cur), onclick: () => cb(i) }, x))));
const out = (html, why) => el("div.out", { "aria-live": "polite" }, el("p", {}, el("span", { html: paint(html) }), " ", ear(html, "")), el("small", { html: why }));
function machine(id) {
  const box = el("div.machine"), st = {}, get = (k, d = 0) => st[k] ??= d, set = k => i => { st[k] = i; draw(); }, cap = x => x[0].toUpperCase() + x.slice(1);
  const M = {
    g1() {
      const V = [["check", "the samples", "check", "s"], ["write", "reports", "write", "s"], ["finish", "at 5 pm", "finish", "es"], ["study", "the results", "stud", "ies"], ["work", "in a laboratory", "work", "s"], ["watch", "biathlon", "watch", "es"]];
      const P = ["I", "You", "She", "Ken", "We", "They"], s = get("s", 2), v = get("v"), f = get("f"), one = s === 2 || s === 3, [b, o, a, e] = V[v], sub = P[s], low = s === 0 || s === 3 ? sub : sub.toLowerCase();
      const h = f === 0 ? `[s:${sub}] ${one ? `[v:${a}][e:${e}]` : `[v:${b}]`} [o:${o}].` : f === 1 ? `[s:${sub}] [h:${one ? "doesn’t" : "don’t"}] [v:${b}] [o:${o}].` : `[h:${one ? "Does" : "Do"}] [s:${low}] [v:${b}] [o:${o}]?`;
      return [seg("Who?", P, s, set("s")), seg("Verb", V.map(x => x[0]), v, set("v")), seg("Form", ["➕ yes", "➖ no", "❓ question"], f, set("f")), out(h, one ? f ? `${sub} = one person. The <b>-s</b> is already in <b>doe<u>s</u></b>, so the verb stays simple.` : `${sub} = one person → <b>-${e}</b> at the end of the verb.` : `${sub} → the verb stays simple.`)];
    },
    g2() {
      const W = ["(no question word)", "Where", "When", "Why", "How often"], P = ["you", "she", "Marta", "they"], VV = ["work", "test the glass", "travel", "speak English"], w = get("w", 1), s = get("s"), v = get("v"), h = s === 1 || s === 2 ? "does" : "do";
      return [seg("1. Question word", W, w, set("w")), seg("2. Subject", P, s, set("s")), seg("3. Verb", VV, v, set("v")), out(`${w ? `[o:${W[w]}] [h:${h}]` : `[h:${cap(h)}]`} [s:${P[s]}] [v:${VV[v]}]?`, `${cap(P[s])} → <b>${h}</b>. The verb never changes in a question.`)];
    },
    g3() {
      const N = [["technician", 0, "“t” is a consonant sound", "She’s"], ["engineer", 1, "“e” is a vowel sound", "She’s"], ["analyst", 1, "“a” is a vowel sound", "She’s"], ["manager", 0, "“m” is a consonant sound", "She’s"], ["hour", 1, "the h is <b>silent</b>: you hear “our”", "It takes"], ["house", 0, "you can <b>hear</b> the h", "I have"], ["university", 0, "it sounds like “<b>you</b>”", "It’s"], ["umbrella", 1, "“uh” is a vowel sound", "I need"], ["French company", 0, "“f” is a consonant sound", "I work for"], ["international company", 1, "“i” is a vowel sound", "I work for"], ["email", 1, "“ee” is a vowel sound", "I’m writing"], ["European colleague", 0, "it sounds like “<b>you</b>”", "I have"]], i = get("n", 1), [w, an, why, s] = N[i], a = an ? "an" : "a";
      return [seg("Choose a word and listen to its first sound", N.map(x => x[0]), i, set("n")), out(`[s:${s}] [h:${a}] [o:${w}].`, `${cap(why.replace(/^“/, "“"))} → <b>${a}</b>`)];
    },
    g4() {
      const A = [["I enjoy", 0, "enjoy", "[s:I] [h:enjoy]"], ["I love", 0, "love", "[s:I] [h:love]"], ["I’m good at", 0, "good at", "[s:I]’m [h:good at]"], ["I go", 0, "go", "[s:I] [h:go]"], ["I want", 1, "want", "[s:I] [h:want]"], ["I’d like", 1, "would like", "[s:I][h:’d like]"], ["I can", 2, "can", "[s:I] [h:can]"], ["I will", 2, "will", "[s:I] [h:will]"]];
      const B = [["cycle", "cycl", "drop the e"], ["hike", "hik", "drop the e"], ["ski", "ski", "just add -ing"], ["run", "runn", "double the n"], ["speak", "speak", "just add -ing", " English"], ["write", "writ", "drop the e", " reports"]], a = get("a"), b = get("b"), [, k, nm, h] = A[a], [v, stem, sp, t = ""] = B[b], tail = t ? `[o:${t}]` : "";
      const r = [seg("First verb: it decides!", A.map(x => x[0]), a, set("a")), seg("Second verb", B.map(x => x[0]), b, set("b"))];
      if (nm === "go" && t) return [...r, el("div.out", {}, el("p", {}, "🤔 I go… speaking?"), el("small", { html: "<b>Go + -ing</b> is only for activities and sports: go cycling, go hiking, go skiing, go running. Choose another verb." }))];
      return [...r, out([`${h} [v:${stem}][e:ing]${tail}.`, `${h} [e:to] [v:${v}]${tail}.`, `${h} [v:${v}]${tail}.`][k], [`<b>${nm}</b> + verb-<b>ing</b> · spelling: ${sp}`, `<b>${nm}</b> + <b>to</b> + simple verb`, `<b>${nm}</b> + simple verb, with no <s>to</s>`][k])];
    },
    g5() {
      const A = [["repeat", "repeat", "the number"], ["send", "send", "the report"], ["speak", "speak", "more slowly"], ["call", "call", "me back"]], P = ["😬 An order", "🙂 Friendly", "😊 Polite", "🎩 Very polite"], a = get("a"), p = get("p", 2), [v, , o] = A[a];
      return [seg("What do you need?", A.map(x => x[0] + " " + x[2]), a, set("a")), seg("How polite?", P, p, set("p")), el("div.thermo", { "aria-hidden": "true" }, el("i", { style: `width:${[8, 45, 78, 100][p]}%;background:${["#ff3d55", "#ffc21a", "#6cc63a", "#19c2b4"][p]}` })),
        out([`[v:${cap(v)}] [o:${o}].`, `[h:Can] [s:you] [v:${v}] [o:${o}]?`, `[h:Could] [s:you] [v:${v}] [o:${o}], please?`, `[h:Would you mind] [v:${v}][e:ing] [o:${o}], please?`][p], ["This sounds rude at work. Turn up the thermometer!", "Good with a colleague you know well.", "<b>The safe choice</b> with colleagues and customers, in emails and on the phone.", "Perfect for a customer or a delicate request. Remember the <b>-ing</b>!"][p])];
    },
    g6() {
      const p = get("p"), D = ["Mon", "Tue", "Wed", "Thu", "Fri"], ok = [[1, 1, 1, 1, 0], [0, 0, 0, 1, 0], [1, 1, 1, 1, 0]][p];
      return [seg("Choose", ["by Thursday", "on Thursday", "until Thursday"], p, set("p")), el("div.week", {}, D.map((d, i) => el("span", { class: ok[i] ? p === 2 ? "on span" : "on" : "" }, d, el("b", {}, ok[i] ? ["OK", "here", "there"][p] : "no")))), out(["Please send the report [h:by] [o:Thursday].", "The meeting is [h:on] [o:Thursday].", "I’m in Milan [h:until] [o:Thursday]."][p], ["Monday, Tuesday, Wednesday or Thursday: every day is good. Friday is too late.", "Only one day is possible.", "It continues every day and stops on Thursday."][p])];
    }
  };
  const draw = () => box.replaceChildren(el("h3", {}, "🛠️ Sentence machine"), el("p", {}, "Click to change the pieces, and watch what moves!"), ...M[id]());
  draw(); return box;
}

/* ============ 1 · MEET ME : the presentation builder ============ */
/* Every category accepts several choices + Valérie's own additions. Each category knows how to join them. */
const cap1 = t => t && t[0].toUpperCase() + t.slice(1);
const VERBS = "go play read watch walk run swim cook do listen travel spend take make see visit dance sing paint draw ride ski garden cycle hike meet bake knit sew write learn".split(" ");
function ingify(t) {
  const [w, ...r] = t.replace(/^to /i, "").split(" "); if (/ing$/i.test(w) && w.length > 5) return t;
  const g = /ie$/.test(w) ? w.slice(0, -2) + "ying" : /[^eoy]e$/.test(w) ? w.slice(0, -1) + "ing" : /^[^aeiou]*[aeiou][bdgklmnprt]$/.test(w) ? w + w.at(-1) + "ing" : w + "ing"; return [g, ...r].join(" ");
}
function baseVerb(t) {
  const [w, ...r] = t.replace(/^to /i, "").split(" "); if (!/ing$/i.test(w) || w.length < 6) return [w, ...r].join(" ");
  let b = w.slice(0, -3); if (/([bdgmnprt])\1$/.test(b)) b = b.slice(0, -1); else if (/(writ|prepar|manag|analys|measur|us|mak|tak|driv|organis|improv|receiv|compar|solv|updat|calculat|coordinat|validat|schedul|exchang|produc|reduc|not|clos|creat|guid|handl|sampl)$/.test(b)) b += "e"; return [b, ...r].join(" ");
}
const ART_AN = w => /^(hour|honest)/i.test(w) || (/^[aeiou]/i.test(w) && !/^(uni|eu|use|one)/i.test(w));
const PREP = /^(in|for|with|at|on|near|from|as|of|to|between|not|close|about|next|outside|inside|where|which|who|because)\b/i;
const usedIn = k => { const B = S.build, keep = BUILD.scenes[B.scene][7]; return !keep || keep.includes(k) || !!B.force[B.scene + k]; };
/* long lists are cut into short sentences */
const inThrees = a => { const n = Math.ceil(a.length / 4), r = []; for (let i = 0; i < n; i++) r.push(a.splice(0, Math.ceil(a.length / (n - i)))); return r; };
const yr = n => n + (+n === 1 ? " year" : " years");
function compose(k, A) {
  const B = S.build, st = BUILD.steps.find(s => s.k === k), sel = (B.sel[k] || []).filter(i => st.o[i]), has = i => sel.includes(i), c = A ? 3 : 4;
  const all = (B.adds[k] || []).map(a => ({ t: a.t.trim().replace(/^and\s+/i, ""), join: a.join })).filter(a => a.t);
  const own = all.filter(a => a.join).map(a => { const t = a.t.replace(/[.,;!]+$/, ""); return /^(I|I['’]|[A-Z]{2})/.test(t) ? t : t[0].toLowerCase() + t.slice(1); });
  const extra = all.filter(a => !a.join).map(a => cap1(a.t).replace(/([^.!?])$/, "$1" + (k === "ask" ? "?" : ".")));
  const vals = sel.map(i => st.o[i][c]), town = B.town || "France", out = [];
  if (k === "home") {
    if (has(0) || has(1) || has(3) || own.length || !sel.length && extra.length === 0) {
      if (sel.length || own.length) out.push(`I live ${has(3) ? `${A ? "" : "about "}${B.km || 3} kilometre${+B.km === 1 ? "" : "s"} from the centre of ` : "in "}${town}${!A && has(1) ? ", a small town" + (has(0) ? " in the east of France" : " in France") : has(0) ? ", in the east of France" : ""}${!A && has(0) ? ", not far from the German border" : ""}${own.map(o => ", " + o).join("")}.`);
    } else if (sel.length) out.push(`I live in ${town}.`);
    if (A && has(1)) out.push(has(3) ? `${town} is a small town.` : "It’s a small town.");
    if (A) { if (has(4)) out.push("There are forests all around my home."); if (has(5)) out.push("There’s only one road in and out."); }
    else if (has(4)) out.push("My home is surrounded by forests" + (has(5) ? ", and there’s only one road in and out." : ".")); else if (has(5)) out.push("There’s only one road in and out.");
    if (has(2)) out.push(A ? "I drive to work." : "I drive to work every day.");
  } else if (k === "job") {
    const N = ["a quality technician", "a laboratory technician", "a quality control specialist", "a team leader in quality control"], tail = own.filter(o => PREP.test(o)), mine = own.filter(o => !PREP.test(o)).map(o => /^(a|an|the|responsible|in charge)\b/i.test(o) ? o : (ART_AN(o) ? "an " : "a ") + o);
    if (A) { const l = [...sel.map(i => N[i]), ...mine]; if (l.length) out.push("I’m " + and(l) + tail.map(t => " " + t).join("") + "."); else if (tail.length) out.push("I work " + tail.join(" ") + "."); }
    else { const as = [...sel.filter(i => i < 2).map(i => N[i]), ...mine.filter(m => /^an? /.test(m))], cl = []; if (as.length) cl.push("work as " + and(as)); if (has(2)) cl.push("specialise in quality control"); if (has(3)) cl.push("lead a small team in quality control"); mine.filter(m => !/^an? /.test(m)).forEach(m => cl.push("am " + m)); if (cl.length) out.push("I " + (cl.length === 2 ? cl.join(" and ") : and(cl)) + tail.map(t => " " + t).join("") + "."); else if (tail.length) out.push("I work " + tail.join(" ") + "."); }
  } else if (k === "place") {
    const add = own.map(o => " " + (PREP.test(o) ? o : "in " + (/^(an?|the|my|our)\b/i.test(o) ? o : (ART_AN(o) ? "an " : "a ") + o))), dup = has(1) && own.findIndex(o => /international/i.test(o)); if (dup !== false && dup >= 0) add.splice(dup, 1);
    const tail = add.join("");
    if (has(0)) { out.push(A ? `I work in a glass testing laboratory${has(1) ? " in an international company" : ""}${tail}.` : `I’m based in a laboratory where we test different types of glass${has(1) ? ", in an international company" : ""}${tail ? (has(1) ? "" : ",") + tail : ""}.`); if (has(2)) out.push(A ? "I’m in the quality department." : "We’re part of the quality department, which works closely with production."); }
    else if (has(2)) out.push(has(1) ? `${A ? "I work in" : "I’m part of"} the quality department of an international company${tail}.` : tail ? `I work in the quality department${tail}.` : vals[0]);
    else if (has(1)) out.push(`I work for an international company${tail}.`);
    else if (tail) out.push(`I work${tail}.`);
  } else if (k === "years") {
    const W = ["in quality control", "in the glass industry", "in my company"], ok = sel.filter(i => +B.yrs[i] > 0);
    if (A) { const l = [...ok.map((i, n) => `${yr(B.yrs[i])} ${n ? "" : "of experience "}${W[i]}`), ...own.map(o => o)]; if (l.length) out.push("I have " + and(l) + "."); }
    else { const l = ok.map(i => `${["in quality control", "in the glass industry", "for the same company"][i]} for ${yr(B.yrs[i])}`).concat(own.map(o => { const m = o.match(/^(\d+) years?(?: of experience)? (.+)$/); return m ? `${m[2]} for ${yr(m[1])}` : o; })); if (l.length) out.push("I’ve worked " + and(l) + "."); }
  } else if (k === "before") {
    const F = st.o.map(o => o[1]).map(x => x), l = [...sel.map(i => F[i]), ...own.map(o => PREP.test(o) ? o : "in " + o)];
    if (sel.length === 1 && !own.length) out.push(vals[0]); else if (l.length) out.push((A ? "Before, I worked " : "Before that, I worked ") + and(l) + ".");
  } else if (k === "study") {
    const N = ["a vocational diploma", "a two-year technical degree", "a bachelor’s degree", "a master’s degree"], f = i => B.fld[i] ? " " + B.fld[i] : "", d = sel.filter(i => i < 4), l = [...d.map(i => N[i] + f(i)), ...own.map(o => /^(an?|the|my|\d)\b/i.test(o) || PREP.test(o) ? o : (ART_AN(o) ? "an " : "a ") + o)];
    if (sel.length === 1 && !own.length) out.push(vals[0].replace("{f}", f(sel[0]))); else { if (l.length) out.push("I have " + and(l) + "."); if (has(4)) out.push(A ? "I also learned my job at work." : "I’ve also had training at work, with experienced colleagues."); }
  } else if (k === "duty") {
    const l = [...vals, ...own.map(o => A ? baseVerb(o) : ingify(baseVerb(o)))];
    inThrees(l).forEach((g, i) => out.push((A ? i ? "I also " : "I " : ["My main duties include ", "I’m also responsible for ", "Other tasks include ", "My work also involves "][Math.min(i, 3)]) + and(g) + "."));
  } else if (k === "strong") { const l = [...vals, ...own.map(o => o.replace(/^(I am|I’m|I'm) /i, ""))]; if (l.length) out.push((A ? "I’m " : "My colleagues would say that I’m ") + and(l) + "."); }
  else if (k === "fun") {
    const l = [...vals, ...own.map(o => VERBS.includes(o.replace(/^to /i, "").split(" ")[0]) ? ingify(o) : o)];
    inThrees(l).forEach((g, i) => out.push((i ? "I also enjoy " : A ? "I enjoy " : "Outside work, I enjoy ") + and(g) + "."));
  } else if (k === "goal") {
    const G = ["understand my colleagues when they speak quickly", "understand different accents", "feel confident on the phone", "pass the CLOE test", A ? "speak in meetings" : "take part in meetings"], l = [...sel.map(i => G[i]), ...own.map(o => baseVerb(o))];
    if (sel.length === 1 && !own.length) out.push(vals[0]); else inThrees(l).forEach((g, i) => out.push((i ? A ? "I also want to " : "I’d also like to " : A ? "I want to " : "I’m learning English because I’d like to ") + and(g) + "."));
  } else if (k === "ask") {
    vals.forEach((v, i) => out.push(i ? v.replace(/^(What about you|And you)\? /, "") : v)); own.forEach(o => out.push(cap1(o) + (/\?$/.test(o) ? "" : "?")));
  }
  return [...out, ...extra].join(" ");
}
function buildText() {
  const sc = BUILD.scenes[S.build.scene], A = S.level === "A2", res = [["hi", sc[A ? 3 : 4]]];
  BUILD.steps.forEach(st => { if (!usedIn(st.k)) return; const t = compose(st.k, A); if (t) res.push([st.k, t]); });
  const end = sc[A ? 5 : 6]; if (end) res.push(["bye", end]);
  return res;
}
/* what to type in "Add your own": [placeholder, tip] */
const OWN = {
  home: ["near the forest", "a place"], job: ["quality manager", "a job"], place: ["in a team of ten people", "a place"], years: ["3 years in planning", "a number of years + where"], before: ["in planning", "a place"], study: ["certificate in quality", "a diploma"], duty: ["plan the work", "a verb"], strong: ["friendly", "an adjective"], fun: ["playing the guitar", "an activity"], goal: ["write better emails", "a verb"], ask: ["Do you travel for work?", "a question"]
};

const HUE = { hi: "#ffd23f", home: "#ffb0a6", job: "#9be1ff", place: "#8ef0dc", years: "#d3c2ff", before: "#ffd0a0", study: "#bcd1ff", duty: "#ffe58a", strong: "#c3f09c", fun: "#ffc0de", goal: "#a9ecc9", ask: "#ffc3b6", bye: "#ffd23f" };
const QA = [["I’m ___ quality technician.", "a", ["an", "(nothing)"], "Quality starts with a consonant sound."], ["My colleague is ___ engineer.", "an", ["a", "(nothing)"], "Engineer starts with a vowel sound."], ["I work for ___ international company.", "an", ["a", "(nothing)"], "The next word is international: a vowel sound."], ["I have ___ degree in chemistry.", "a", ["an", "(nothing)"], "Degree starts with a consonant sound."], ["I drive for half ___ hour.", "an", ["a", "(nothing)"], "The h is silent in hour."], ["I work in ___ quality control.", "(nothing)", ["a", "an"], "Quality control is a field of work: no article."]];
const QI = [["I enjoy ___ in my free time.", "cycling", ["cycle", "to cycle"], "Enjoy + -ing."], ["I ___ to work on sunny days.", "cycle", ["cycling", "to cycle"], "This is the only verb in the sentence: present simple."], ["I’d like ___ in Scotland one day.", "to cycle", ["cycling", "cycle"], "Would like + to + verb."], ["I can ___ 50 kilometres.", "cycle", ["cycling", "to cycle"], "Can + simple verb."], ["___ is my favourite sport.", "Cycling", ["Cycle", "To cycling"], "The name of the activity takes -ing."], ["I enjoy ___ to concerts with friends.", "going", ["go", "to go"], "Enjoy + -ing."]];
VIEW.meet = w => {
  const B = S.build; let step = 0, fade = 0;
  const left = el("div.pickers"), badge = el("div.badge"), rail = el("div.rail"), scenes = el("div.scenes");
  const unused = k => !usedIn(k);
  const drawTop = () => {
    scenes.replaceChildren(...Object.entries(BUILD.scenes).map(([k, s]) => el("button", { "aria-pressed": String(B.scene === k), onclick: () => { B.scene = k; save(); all(); } }, el("span", {}, s[0]), el("b", {}, s[1]), frs(s[2]))));
    rail.replaceChildren(...BUILD.steps.map((s, i) => el("button", { class: ((B.sel[s.k] || []).length || (B.adds[s.k] || []).length ? "has" : "") + (unused(s.k) ? " off" : ""), style: `--h:${HUE[s.k]}`, "aria-pressed": String(i === step), title: s.fr, onclick: () => { step = i; all(); } }, s.i + " " + s.t)));
  };
  const drawLeft = () => {
    const s = BUILD.steps[step], k = s.k, sel = B.sel[k] ||= [], adds = B.adds[k] ||= [], last = step === BUILD.steps.length - 1, live = el("p.livep", { "aria-live": "polite" });
    const upd = () => { const t = compose(k, S.level === "A2"); live.replaceChildren(el("b", {}, "You say: "), t || "…"); live.classList.toggle("none", !t); };
    const quiet = () => { save(); upd(); drawTop(); drawRight(); };
    const use = () => { if (unused(k)) B.force[B.scene + k] = 1; };
    const addOwn = () => { const v = inp.value.trim(); if (!v) return inp.focus(); adds.push({ t: v, join: k !== "ask" && !isSentence(v) }); use(); tone("ok"); save(); all(); $("#own").focus(); };
    const inp = el("input", { id: "own", placeholder: OWN[k][0], onkeydown: e => { if (e.key === "Enter") addOwn(); } });
    left.style.setProperty("--h", HUE[k]);
    left.replaceChildren(...[el("h3", {}, `${s.i} ${s.t}`), fr(s.fr + " (choisissez-en autant que vous voulez)"),
      unused(k) && el("p.tip", {}, "This situation is short, so this piece is hidden. Click any card and it will appear."),
      k === "home" && el("div.g2", {}, el("label.inl", {}, "My town ", el("input", { id: "town", value: B.town, oninput: e => { B.town = e.target.value; quiet(); } })), sel.includes(3) && el("label.inl", {}, "Kilometres ", el("input", { id: "km", type: "number", min: 1, max: 99, value: B.km, oninput: e => { B.km = e.target.value; quiet(); } }))),
      el("div.cards", {}, s.o.map((o, i) => el("button", { "aria-pressed": String(sel.includes(i)), onclick: () => { const at = sel.indexOf(i); if (at >= 0) sel.splice(at, 1); else { sel.push(i); use(); tone("ok"); } save(); all(); if (s.num && at < 0) $("#yr" + i)?.focus(); } }, el("span.ic", {}, o[0]), el("b", {}, o[1]), frs(o[2])))),
      s.num && sel.length > 0 && el("div.extra", {}, el("b", {}, "How many years?"), sel.map(i => el("label.inl", {}, el("input", { id: "yr" + i, type: "number", min: 1, max: 60, value: B.yrs[i] || "", oninput: e => { B.yrs[i] = e.target.value; quiet(); } }), s.o[i][1]))),
      s.field && sel.some(i => i < 4) && el("div.extra", {}, el("b", {}, "In which field?"), sel.filter(i => i < 4).map(i => el("label.inl", {}, s.o[i][1] + " ", el("select", { id: "fl" + i, onchange: e => { B.fld[i] = e.target.value; quiet(); } }, BUILD.fields.map(f => el("option", { value: f[0], selected: (B.fld[i] || "") === f[0] }, `${f[1]} (${f[2]})`)))))),
      el("div.extra", {}, el("label", { for: "own" }, "Add your own: " + OWN[k][1] + ", or a full sentence"), fr("Ajoutez ce que vous voulez : quelques mots ou une phrase complète."),
        adds.map((a, i) => el("div.addrow", {}, el("input", { value: a.t, "aria-label": "My addition " + (i + 1), oninput: e => { a.t = e.target.value; quiet(); } }), k !== "ask" && el("button.ghost", { title: "Change how it joins", onclick: () => { a.join = !a.join; save(); all(); } }, a.join ? "🔗 same sentence" : "📄 new sentence"), el("button.ghost", { "aria-label": "Delete", onclick: () => { adds.splice(i, 1); save(); all(); } }, "✕"))),
        el("div.addrow", {}, inp, el("button.big", { onclick: addOwn }, "+ Add"))),
      live,
      el("div.row", {}, step ? el("button.ghost", { onclick: () => { step--; all(); } }, "Back") : "", el("span.grow"), el("button.big", { onclick: () => { if (inp.value.trim()) addOwn(); if (last) { record("b-built", true); tone("win"); shards(); toast("Your presentation is ready. Now say it!"); } else { step++; all(); } } }, last ? "My presentation is ready!" : `Next: ${BUILD.steps[step + 1].t}`))].filter(Boolean)); upd();
  };
  const drawRight = () => {
    const T = buildText(), full = T.map(x => x[1]).join(" "), secs = Math.max(5, Math.round(full.split(/\s+/).length / 2)); let n = 0;
    const hide = t => t.split(" ").map(x => { n++; return fade && (n * 7 % 10) / 10 < fade && /[a-z]/i.test(x) ? `<span class="hid">${esc(x)}</span>` : esc(x); }).join(" ");
    badge.replaceChildren(el("div.clip", { "aria-hidden": "true" }), el("div.btitle", {}, el("div", { html: `<svg viewBox="0 0 100 100" aria-hidden="true" stroke="#141338" stroke-width="4" stroke-linejoin="round" fill="none">${ART.meet}</svg>` }), el("div", {}, el("h3", {}, "Valérie"), el("p", {}, `${BUILD.scenes[B.scene][1]} · about ${secs} seconds`)), lvlBar(drawRight)),
      el("div.speech", {}, T.map(([k, t]) => el("button", { style: `--h:${HUE[k]}`, onclick: () => say(t, { sex: "f" }), "aria-label": "Listen: " + t, html: hide(t) }))),
      el("p.mini", {}, "Click a sentence to hear it. Each colour is one piece of your story."),
      el("div.row", {}, el("button.big", { onclick: () => say(full, { sex: "f" }) }, "🔊 Listen to it all"), el("button.ghost", { onclick: hush }, "■ Stop"), el("button.ghost", { onclick: () => copy(full) }, "Copy")),
      seg("🧠 Learn it: hide some words", ["Show all", "Hide a few", "Hide half", "By heart!"], [0, .3, .6, 1].indexOf(fade), i => { fade = [0, .3, .6, 1][i]; drawRight(); }));
  };
  const all = () => { drawTop(); drawLeft(); drawRight(); };
  all();
  w.append(sec("1. Where are you?", "Choose the situation. Your presentation changes with it.", "Choisissez la situation : votre présentation s’adapte."), scenes,
    sec("2. Pick your pieces", "Click what is true for you. Change your mind at any time.", "Cliquez sur ce qui est vrai pour vous. Vous pouvez changer d’avis à tout moment."), rail, el("div.builder", {}, left, badge),
    sec("3. Now say it!", "Record yourself, listen, and try again with fewer words on the screen.", "Enregistrez-vous, écoutez-vous, puis recommencez en cachant des mots."), recorder("presentation", () => record("b-spoken", true)),
    sec("4. Two small rules, one big difference", "You need them in every presentation. Choose a rule.", "Deux règles indispensables pour se présenter."));
  const R = [["a or an?", "a ou an ?", UNITS[2], QA, "an"], ["cycle or cycling?", "cycle ou cycling ?", UNITS[3], QI, "ing"]], bar = el("div.lvbar.two"), slot = el("div.stack"); let cur = 0;
  const drawR = () => { bar.replaceChildren(...R.map((r, i) => el("button", { "aria-pressed": String(i === cur), onclick: () => { cur = i; drawR(); } }, el("b", {}, r[0]), frs(r[1])))); const [, , u, q, k] = R[cur]; slot.replaceChildren(board(u), watchOut(u.watch), machine(u.id), el("h3", {}, "🎯 Try it now"), deck(q.map((x, i) => mk(`q${k}-${i}`, "m", x)))); };
  drawR(); w.append(bar, slot, sec("5. The mini-interview", "Tisha asks, you answer. Open a model only if you need it.", "Tisha pose les questions, vous répondez. N’ouvrez le modèle qu’en cas de besoin."),
    el("div.qa", {}, INTERVIEW.map(([q, f, a, b]) => { const mod = el("div.model", { hidden: true }, el("p", {}, L(a, b)), ear(L(a, b), "Listen", { sex: "f" })); return el("div", {}, el("h3", {}, q), fr(f), el("div.row", {}, ear(q, "Question"), el("button.ghost", { onclick: () => { mod.hidden = !mod.hidden; } }, "Model answer " + S.level)), mod); })));
};

/* ---------- recorder ---------- */
let rec;
const stopRec = () => { try { if (rec?.state === "recording") rec.stop(); } catch { } };
function recorder(name, onDone) {
  const time = el("b.time", {}, "00:00"), play = el("div.row"), tip = el("p.mini", {}, "Your recording stays on this device. Nothing is sent."), lab = el("span", {}, "Record"); let t0, iv;
  const b = el("button.recb", { onclick: async () => {
    if (rec?.state === "recording") return rec.stop();
    if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) { tip.textContent = "Recording is not available in this browser. Say it to Tisha instead!"; return; }
    let stream; try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch { tip.textContent = "The microphone is blocked. Allow it in your browser, or say it to Tisha."; return; }
    hush(); const parts = []; rec = new MediaRecorder(stream); rec.ondataavailable = e => parts.push(e.data);
    rec.onstop = () => { clearInterval(iv); stream.getTracks().forEach(t => t.stop()); b.classList.remove("on"); lab.textContent = "Record again"; const blob = new Blob(parts, { type: rec.mimeType || "audio/webm" }), ext = /mp4/.test(blob.type) ? "m4a" : "webm"; play.replaceChildren(el("audio", { controls: true, src: URL.createObjectURL(blob) }), el("button.ghost", { onclick: () => download(`Valerie-${name}-${today()}.${ext}`, blob) }, "Download")); logAct("rec:" + name); save(); onDone?.(); };
    rec.start(); t0 = Date.now(); b.classList.add("on"); lab.textContent = "Stop"; iv = setInterval(() => { const s = (Date.now() - t0) / 1000 | 0; time.textContent = String(s / 60 | 0).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0"); }, 250);
  } }, el("i"), lab);
  return el("div.recorder", {}, el("div.row", {}, b, time, onDone ? el("button.ghost", { onclick: () => { onDone(); toast("Well done! It counts."); } }, "✓ I said it to Tisha") : ""), play, tip);
}

/* ============ 2 · WORD LAB ============ */
VIEW.words = w => {
  let cat = S.wcat || "lab", mode = "cards", at = 0, frFirst = false; const bar = el("div.cats"), tools = el("div.row"), slot = el("div"), exs = el("div.stack");
  const mark = x => { const root = esc(cue(x.w).split(" ").at(x.w === "quality technician" ? 0 : -1)); return esc(x.ex).replace(new RegExp("\\b(" + (x.w.includes(" ") && x.ex.toLowerCase().includes(cue(x.w)) ? esc(cue(x.w)) : root.replace(/y$/, "(?:y|ies)")) + "\\w*)", "i"), "<mark>$1</mark>"); };
  const draw = () => {
    S.wcat = cat; const list = catWords(cat);
    bar.replaceChildren(...Object.entries(CATS).map(([k, c]) => el("button", { "aria-pressed": String(k === cat), onclick: () => { cat = k; at = 0; draw(); ex(); } }, el("span", {}, c[0]), el("b", {}, c[1]), frs(c[2]))));
    tools.replaceChildren(...[["cards", "🗂️ Word cards"], ["flip", "🔄 Flashcards"]].map(([k, l]) => el("button.ghost", { "aria-pressed": String(mode === k), onclick: () => { mode = k; draw(); } }, l)), ...(mode === "flip" ? [el("button.ghost", { "aria-pressed": String(frFirst), onclick: () => { frFirst = !frFirst; draw(); } }, "French first")] : []), el("span.grow"), el("span.score", {}, `${WORDS.filter(x => S.know[x.w]).length} / ${WORDS.length} words I know`));
    if (mode === "cards") slot.replaceChildren(el("div.wcards", {}, list.map(x => el("article.wcard", {}, el("div.wt", {}, el("span.ic", { "aria-hidden": "true" }, x.i), el("div", {}, el("h3", {}, x.w), el("p.stress", {}, x.st)), el("button.play", { onclick: () => say(x.w), "aria-label": "Listen to " + x.w }, "🔊")), el("p.tr", { lang: "fr" }, x.fr), el("p.def", {}, x.d), el("div.exa", {}, el("p", { html: mark(x) }), ear(x.ex, ""), fr(x.exf)), el("button.know", { "aria-pressed": String(!!S.know[x.w]), onclick: () => { S.know[x.w] = !S.know[x.w]; save(); if (S.know[x.w]) tone("ok"); draw(); } }, S.know[x.w] ? "✓ I know it" : "I know this word")))));
    else {
      const x = list[at], card = el("button.flash", { onclick: () => card.classList.toggle("turn"), "aria-label": "Turn the card" }, el("div.face", {}, el("span.ic", {}, x.i), el("b", {}, frFirst ? x.fr : x.w), el("small", {}, "Click to turn")), el("div.face.back", {}, el("b", {}, frFirst ? x.w : x.fr), el("p", {}, x.d), el("em", {}, x.ex)));
      slot.replaceChildren(el("div.flashw", {}, card, el("div.row.mid", {}, el("button.ghost", { onclick: () => { at = (at + list.length - 1) % list.length; draw(); } }, "Previous"), el("button.big", { onclick: () => say(x.w + ". " + x.ex) }, "🔊 Listen"), el("button.ghost", { onclick: () => { at = (at + 1) % list.length; draw(); } }, "Next"), el("span.score", {}, `${at + 1} / ${list.length}`))));
    }
  };
  const ex = () => {
    const list = catWords(cat), others = x => shuffle(list.filter(y => y !== x)).slice(0, 3).map(y => y.w);
    exs.replaceChildren(sec(`Test yourself: ${CATS[cat][1]}`, "Three levels. The exercises change with the category you choose above.", "Trois niveaux. Les exercices changent selon la catégorie choisie plus haut."), levels(WLV.map(([k, l, f]) => [l, f, list.map(x => {
      const id = `w-${k}-${WORDS.indexOf(x)}`;
      return k === "g" ? { id, kind: "dict", q: `${x.i} ${x.fr}`, a: [x.w, cue(x.w), ...({ fourteen: ["14"], forty: ["40"] }[x.w] || [])].join("|"), say: x.w, full: x.w, hint: `It starts with “${x.w.slice(0, 2)}” and it has ${x.w.replace(/[^a-z]/gi, "").length} letters.` } : { id, kind: "mcq", q: k === "m" ? `${x.i} ${x.fr}` : `“${x.d}”`, a: x.w, opts: others(x), hint: k === "m" ? "Definition: " + x.d : "In French: " + x.fr, why: x.ex, full: x.w };
    })])));
  };
  draw(); ex(); w.append(bar, tools, slot, exs);
};

/* ============ 3 · GRAMMAR ============ */
VIEW.grammar = w => {
  let cur = S.unit || 0; const bar = el("div.units"), slot = el("div.stack");
  const draw = () => {
    S.unit = cur; save(); const u = UNITS[cur];
    bar.replaceChildren(...UNITS.map((x, i) => el("button", { "aria-pressed": String(i === cur), onclick: () => { cur = i; draw(); } }, el("span", {}, x.i), el("b", {}, x.t), el("small", {}, x.sub), el("i", {}, `${points(REG.grammar.filter(k => k.startsWith(x.id)))}/20`))));
    slot.replaceChildren(board(u), watchOut(u.watch), machine(u.id), sec("Your turn: four levels", "From easy to expert. Click a level.", "Du plus facile au plus difficile. Cliquez sur un niveau."), levels(LV.map(([k, l, f]) => [l, f, u[k].map((x, i) => mk(`${u.id}-${k}-${i}`, k, x))])),
      cur < UNITS.length - 1 ? el("div.next", {}, el("button.ghost", { onclick: () => { cur++; draw(); bar.scrollIntoView({ block: "center" }); } }, `Next rule: ${UNITS[cur + 1].t}`)) : "");
  };
  draw(); w.append(bar, slot);
};

/* ============ 4 · INBOX ============ */
const CHN = { sms: ["💬", "Text message"], email: ["✉️", "Email"], chat: ["🟢", "Team chat"] };
VIEW.inbox = w => {
  let open = null, pen = "w", showFr = false; const qCache = {};
  const app = el("div.mailapp"), list = el("div.mlist"), pane = el("div.mread"); app.append(list, pane);
  const st = i => S.mailSt[i] ||= { hl: {}, rep: null }, good = i => S.mailSt[i]?.rep != null && !!MAILS[i].rep[S.mailSt[i].rep][1];
  const arrive = () => { if (S.mail >= MAILS.length) return; S.mail++; save(); tone("ding"); const m = MAILS[S.mail - 1]; toast(`${CHN[m.ch][0]} New ${m.ch === "email" ? "email" : m.ch === "sms" ? "text message" : "chat message"} from ${m.from}`); drawList(true); if (open == null) drawPane(); else if (good(open)) drawPane(); };
  const openMail = i => { open = i; showFr = false; st(i).read = true; pen = "w"; hush(); save(); drawList(); drawPane(); };
  const drawList = fresh => {
    const ids = [...Array(S.mail).keys()], n = ids.filter(i => !S.mailSt[i]?.read).length;
    list.replaceChildren(el("div.mtop", {}, el("b", {}, "Inbox"), n ? el("span.count", {}, String(n)) : "", el("span.grow"), S.mail && S.mail < MAILS.length ? el("button.ghost", { onclick: () => { S.mail = MAILS.length; save(); tone("ding"); drawList(); } }, "Deliver all") : ""),
      ...ids.reverse().map(i => { const m = MAILS[i]; return el("button.mitem", { class: (S.mailSt[i]?.read ? "" : "unread ") + (fresh && i === S.mail - 1 ? "fresh" : ""), "aria-current": open === i ? "true" : null, onclick: () => { openMail(i); if (innerWidth < 760) pane.scrollIntoView({ block: "start" }); } }, el("span.av", {}, m.av), el("span.mi", {}, el("b", {}, m.from), el("small", {}, CHN[m.ch][0] + " " + (m.sub || m.text.replace(/\{\w:|\}/g, "").slice(0, 34) + "…"))), el("span.mt", {}, m.time, good(i) ? el("i", {}, "✓") : "")); }));
  };
  const drawPane = () => {
    if (!S.mail) { pane.replaceChildren(el("div.empty", {}, el("span.ic", {}, "📭"), el("h3", {}, "It’s 9:20. Everything is quiet…"), el("p", {}, "Start your shift and your messages will arrive."), el("button.big", { onclick: arrive }, "Start my shift"))); return; }
    if (open == null) { pane.replaceChildren(el("div.empty", {}, el("span.ic", {}, "📬"), el("h3", {}, "You have a message!"), el("p", {}, "Click it in the list to open it."))); return; }
    const i = open, m = MAILS[i], s = st(i), tags = [...m.text.matchAll(/\{(\w):([^}]*)\}/g)].map(t => t[1]), need = tags.length, found = Object.keys(s.hl).length;
    let n = -1; const body = el("div.mbody");
    m.text.split(/(\{\w:[^}]*\})/).forEach(p => {
      const x = p.match(/^\{(\w):([^}]*)\}$/); if (!x) { body.append(p); return; }
      const id = ++n; body.append(el("button.phrase", { class: s.hl[id] ? "m-" + x[1] : "", onclick: e => {
        if (s.hl[id]) return;
        if (pen === x[1]) { s.hl[id] = 1; if (Object.keys(s.hl).length === need) { record(`i${i}-h`, true); toast("All the key information is highlighted!"); } else tone("ok"); save(); drawPane(); }
        else { tone("no"); const b = e.currentTarget; b.classList.add("shake"); setTimeout(() => b.classList.remove("shake"), 500); toast(`This is not “${MARK[pen][1]}”. Choose another colour.`); }
      } }, x[2]));
    });
    const head = m.ch === "email" ? el("div.mhead", {}, el("h3", {}, m.sub), el("p", {}, el("b", {}, m.from), ` <${m.addr}>`), el("p", {}, "To: Valérie")) : el("div.mhead", {}, el("h3", {}, m.av + " " + m.from), el("p", {}, CHN[m.ch][1]));
    const qs = qCache[i] ||= m.q.map((q, j) => mk(`i${i}-q${j}`, "m", q)), qOK = qs.every(q => isOver(q.id)), ok = good(i);
    const thread = el("div.thread." + m.ch, {}, el("div.bubble", {}, m.ch === "email" ? head : "", body, el("div.row.mact", {}, ear(m.text.replace(/\{\w:([^}]*)\}/g, "$1")), el("button.ghost", { onclick: () => { showFr = !showFr; drawPane(); } }, showFr ? "Hide the French" : "In French"), el("span.mt", {}, m.time)), showFr ? el("p.frx", { lang: "fr" }, m.fr) : ""));
    if (s.rep != null) { thread.append(el("div.bubble.me", {}, el("div.mbody", {}, m.rep[s.rep][0]))); if (ok) thread.append(el("div.bubble", {}, el("div.mbody", {}, m.back))); }
    const reply = k => {
      s.rep = k; record(`i${i}-r`, !!m.rep[k][1], { val: m.rep[k][0] }); save(); drawPane(); drawList();
      if (!m.rep[k][1]) return; tone("send");
      if (S.mail < MAILS.length && S.mail === i + 1) later(arrive, 1500);
      if (MAILS.every((_, x) => good(x))) { shards(); toast("Inbox zero! Marta is happy."); }
    };
    pane.replaceChildren(...[m.ch === "email" ? "" : head, thread,
      el("div.task", {}, el("h3", {}, (found === need ? "✓ " : "") + "1. Highlight the key information"), el("p", {}, "Choose a colour, then click the dotted words in the message."), fr("Choisissez une couleur, puis cliquez sur les mots en pointillés."), el("div.pens", {}, Object.keys(MARK).filter(k => tags.includes(k)).map(k => el("button.m-" + k, { "aria-pressed": String(pen === k), onclick: () => { pen = k; drawPane(); } }, "🖍️ " + MARK[k][1], frs(MARK[k][2])))), el("span.score", {}, `${found} / ${need}`)),
      el("div.task", {}, el("h3", {}, (qOK ? "✓ " : "") + "2. Check that you understand"), deck(qs, () => drawPane())),
      el("div.task", {}, el("h3", {}, (ok ? "✓ " : "") + "3. " + (m.ask || "Choose the best reply")), ok ? "" : el("div.replies", {}, (m._o ||= shuffle(m.rep.map((_, k) => k))).map(k => el("button", { disabled: s.rep === k, onclick: () => reply(k) }, m.rep[k][0]))), s.rep != null ? el("div.fb", { class: ok ? "good" : "bad", role: "status" }, el("b", {}, ok ? "Correct! " : "Incorrect. "), m.rep[s.rep][2]) : ""),
      ok && i + 1 < S.mail ? el("div.next", {}, el("button.big", { onclick: () => { openMail(i + 1); app.scrollIntoView({ block: "start" }); } }, "Open the next message")) : ""].filter(Boolean));
  };
  w.append(el("div.keycard", {}, el("h3", {}, "🔑 Your reading key"), el("p", {}, "In every work message, look for five things. Each one has a colour:"), el("div.marks", {}, Object.entries(MARK).map(([k, m]) => el("span.m-" + k, {}, el("b", {}, m[1]), " ", { w: "Marta, Leo, Ken", a: "could you send…", d: "sample 14", t: "by Thursday", r: "please confirm by email" }[k]))), el("p", { html: paint("[h:Could] [s:you] + [v:verb]… = a polite request (une demande). &nbsp; [h:by] + [o:day] = on this day or before (au plus tard).") }), el("div.row", {}, el("button.ghost", { onclick: () => { S.unit = 4; go("grammar"); } }, "See the full rule: polite requests"), el("button.ghost", { onclick: () => { S.unit = 5; go("grammar"); } }, "See the full rule: by, on, until"))),
    sec("Your messages", "Read, highlight, reply. When you reply well, the next message arrives.", "Lisez, surlignez, répondez. Une bonne réponse déclenche le message suivant."), app,
    sec("Say it in your own words", "Close the inbox. Tell Tisha who wrote, what they need and when.", "Expliquez à Tisha qui a écrit, ce qu’on vous demande et pour quand."), modelBox("Marta needs the report for sample 14 by Thursday. I need to confirm by email.", "Marta has asked me to send the report for sample 14 by Thursday and to confirm by email. She’d also like the colour results."));
  drawList(); drawPane();
};
function modelBox(a, b) {
  const o = el("div.model", { hidden: true }), draw = () => o.replaceChildren(el("p.pre", {}, L(a, b)), ear(L(a, b), "Listen", { sex: "f" })); draw();
  return el("div.modelbox", {}, el("div.row", {}, el("button.ghost", { onclick: () => { o.hidden = !o.hidden; } }, "Show or hide a model"), lvlBar(() => { o.hidden = false; draw(); })), o);
}

/* ============ 5 · LISTEN ============ */
VIEW.listen = w => {
  w.append(el("div.keycard.vm", {}, el("h3", {}, "🎯 Why train your ear?"), el("p", { html: "On the phone you can’t see a face or a screen. One sound can change everything: <b>four<u>teen</u></b> samples or <b><u>for</u>ty</b> samples? <b><u>Tues</u></b>day or <b><u>Thurs</u></b>day? First you train on the sounds, then you take three real calls." }), fr("Au téléphone, un seul son change tout : 14 ou 40 ? mardi ou jeudi ? On entraîne d’abord l’oreille, puis on prend trois vrais appels.")),
    sec("Warm-up: teen or ty?", "Listen and click what you hear. How long is your streak?", "Écoutez et cliquez sur ce que vous entendez."), earGame(),
    sec("Incoming calls", "Answer the phone, listen for the information and fill in your notepad. You can ask the caller to repeat.", "Décrochez, écoutez et complétez votre bloc-notes. Vous pouvez faire répéter."));
  let cur = 0; const bar = el("div.lvbar.three"), slot = el("div");
  const sc = c => points(c.f.map((_, j) => c.id + "-" + j)) + "/4";
  const draw = () => {
    bar.replaceChildren(...CALLS.map((c, i) => el("button", { "aria-pressed": String(i === cur), onclick: () => { cur = i; hush(); draw(); } }, el("b", {}, c.av + " " + c.from), el("small", {}, c.place), el("i", {}, sc(c)))));
    const c = CALLS[cur], txt = L(c.a2, c.b1), phone = el("div.phone"); let on = false;
    const drawPhone = () => { phone.className = "phone" + (on ? " on" : ""); phone.replaceChildren(el("span.av", {}, c.av), el("h3", {}, c.from), el("p", {}, on ? "On the line · " + c.place : "Incoming call · " + c.place), ...(on ? [el("div.wave", { "aria-hidden": "true" }, Array.from({ length: 9 }, (_, i) => el("i", { style: `animation-delay:${i * .09}s` }))), el("button.ghost", { onclick: () => say("Of course. " + txt, { sex: c.sex }) }, "“Could you repeat that, please?”"), el("button.ghost", { onclick: () => say("Yes, of course. " + txt, { sex: c.sex, rate: .68 }) }, "“Could you speak more slowly, please?”"), el("button.hang", { onclick: () => { on = false; hush(); drawPhone(); } }, "Hang up")] : [el("button.answer", { onclick: () => { on = true; drawPhone(); say(txt, { sex: c.sex }); } }, "📞 Answer")])); };
    drawPhone();
    const row = (f, i) => {
      const id = c.id + "-" + i, r = el("div.nrow"), dr = () => {
        const s = S.ex[id] || {}; r.replaceChildren(el("b", {}, f[0]), el("div.row", {}, (f._o ||= shuffle([f[1], ...f[2]])).map(o => el("button.opt", { disabled: s.ok, class: s.ok ? o === f[1] ? "good" : "" : s.val === o ? "bad" : "", onclick: () => { record(id, o === f[1], { val: o }); dr(); $("i", bar.children[cur]).textContent = sc(c); if (c.f.every((_, j) => S.ex[c.id + "-" + j]?.ok)) { shards(24); toast("Your notes are complete!"); } } }, o))), s.ok ? el("small.gx", {}, "Correct! " + f[3]) : s.tries ? el("small.bx", {}, "Incorrect. 💡 " + f[3]) : "");
      }; dr(); return r;
    };
    slot.replaceChildren(el("div.callgrid", {}, el("div", {}, phone, el("details.script", {}, el("summary", {}, "Read the script (after you listen!)"), el("p", {}, txt))), el("div.notepad", {}, el("h3", {}, "📝 My notes"), el("p", { html: c.why }), c.f.map(row))));
  };
  draw();
  w.append(el("div.row", {}, lvlBar(draw), el("span.mini", {}, "A2: short call. B1: more natural, with extra details.")), bar, slot,
    sec("One more message…", "Something has changed. Correct your notes!", "Un dernier message vocal : quelque chose a changé."), el("div.keycard.vm", {}, el("div.row", {}, el("button.play", { onclick: () => say(VOICEMAIL.text, { sex: "f" }), "aria-label": "Play the voicemail" }, "▶"), el("h3", {}, "1 new voicemail from Marta")), deck(VOICEMAIL.q.map((q, i) => mk(`vm-${i}`, "m", q))), el("details.script", {}, el("summary", {}, "Read the script"), el("p", {}, VOICEMAIL.text))),
    sec("Dictation", "Listen and type the sentence. Punctuation is not important.", "Écoutez et écrivez la phrase. La ponctuation ne compte pas."), deck(DICT.map((d, i) => ({ id: `d-${i}`, kind: "dict", a: d[0], hint: d[1], say: d[0], full: d[0] }))));
};
function earGame() {
  const box = el("div.game.eargame"), DAY = [["Tuesday", "Thursday"], ["Wednesday", "Monday"], ["Thursday", "Saturday"], ["Sunday", "Monday"]], N = 10; let kind, r, ok, streak, ans, opts, lock;
  const start = k => { kind = k; r = ok = streak = 0; next(); };
  const next = () => { lock = false; opts = pick(kind ? DAY : PAIRS); ans = pick(opts); draw(); say(String(ans)); };
  const draw = ch => {
    const b = i => el("button.num", { class: ch == null ? "" : opts[i] === ans ? "good" : ch === opts[i] ? "bad" : "", onclick: () => hit(opts[i]) }, String(opts[i]), kind ? "" : el("small", {}, i ? "strong start, short end" : "long, strong end"));
    box.replaceChildren(el("div.row", {}, el("span.score", {}, `${r + (ch == null ? 1 : 0)} / ${N}`), el("span.grow"), el("span.score", {}, "🔥 " + streak)), el("div.duel", {}, b(0), el("button.play", { onclick: () => say(String(ans)), "aria-label": "Listen again" }, "🔊"), b(1)), el("p.mini.ctr", { role: "status" }, ch == null ? "Click the speaker to listen again." : ch === ans ? "Correct!" : `Incorrect. It was ${ans}. Listen again.`));
  };
  const hit = v => { if (lock) return; lock = true; const g = v === ans; tone(g ? "ok" : "no"); r++; if (g) { ok++; streak++; } else { streak = 0; later(() => say(String(ans), { rate: .7 }), 300); } draw(v); later(() => r >= N ? finishGame(box, "ear", ok / N, `${ok} out of ${N}`, () => start(kind)) : next(), g ? 800 : 2000); };
  box.append(el("p.ctr", { html: "<b>-TEEN</b> is long and strong at the end: four<u><b>TEEN</b></u>. &nbsp; <b>-TY</b> is short and light: <u><b>FOR</b></u>ty." }), el("div.row.mid", {}, el("button.big", { onclick: () => start(0) }, "Numbers: 14 or 40?"), el("button.big", { onclick: () => start(1) }, "Days: Tuesday or Thursday?")));
  return box;
}

/* ============ 6 · SPEAK ============ */
VIEW.speak = w => {
  const box = el("div.sim"), rounds = el("div.lvbar.three"); let round = 0, step = -1, v, log = [];
  const R = [["With choices", "Avec choix", "Choose the best answer, then say it aloud."], ["With key words", "Avec mots-clés", "No choices now. Say your answer aloud, then check the model."], ["Alone", "Sans aide", "Just you and Marta. Answer aloud. You can do it!"]];
  const fill = t => t.replace(/\{(\w)\}/g, (_, k) => v[k]), speakLine = () => CALLSIM[step] && say(fill(CALLSIM[step].c), { sex: "f" });
  const start = () => { const p = shuffle(pick(PAIRS)), D = shuffle(["Tuesday", "Wednesday", "Thursday", "Friday"]); v = { n: p[0], x: p[1], d: D[0], e: "Monday" }; log = []; step = 0; draw(true); };
  const draw = play => {
    rounds.replaceChildren(...R.map((r, i) => el("button", { "aria-pressed": String(i === round), onclick: () => { round = i; step = -1; hush(); draw(); } }, el("span.st", { "aria-hidden": "true" }, "★".repeat(i + 1)), el("b", {}, r[0]), frs(r[1]), S.call[i] ? el("i", {}, "✓ done") : "")));
    if (step < 0) { box.replaceChildren(el("div.phone", {}, el("span.av", {}, "👩🏽‍🔬"), el("h3", {}, "Marta Rossi"), el("p", {}, R[round][2]), el("button.answer", { onclick: () => { tone("ring"); later(start, 900); } }, "📞 Answer the call"))); return; }
    const chat = el("div.chat", {}, log.map(([who, t]) => el("div.bubble" + (who ? ".me" : ""), {}, t)));
    if (step >= CALLSIM.length) {
      S.call[round] = 1; logAct("sim:" + round); save(); shards(); tone("win"); $("i", rounds.children[round]) || rounds.children[round].append(el("i", {}, "✓ done"));
      box.replaceChildren(el("h3", {}, "Call finished. Well done!"), chat, el("div", {}, el("b", {}, "How did it go? Tick what you did:"), ["I said who I was.", "I asked Marta to repeat.", "I checked the number and the deadline.", "I didn’t promise too quickly.", "I finished politely."].map((c, i) => el("label.ck", {}, el("input", { type: "checkbox", id: `sc${round}${i}`, checked: !!S.call[`c${round}${i}`], onchange: e => { S.call[`c${round}${i}`] = e.target.checked; save(); } }), c))), el("div.row", {}, round < 2 ? el("button.big", { onclick: () => { round++; step = -1; draw(); } }, "Next round: " + R[round + 1][0]) : "", el("button.ghost", { onclick: start }, "Call again with new numbers"))); return;
    }
    const c = CALLSIM[step], model = fill(L(...c.ok)), end = step === CALLSIM.length - 1, act = el("div.replies"), fb = el("div.fb", { role: "status" });
    const forward = () => { log.push([0, fill(c.c)], [1, model]); step++; draw(true); };
    if (round === 0) act.append(...shuffle([[model, 1], ...c.no.map(n => [fill(n[0]), 0, fill(n[1])])]).map(o => el("button", { onclick: e => {
      const b = e.currentTarget; record(`s-${step}`, !!o[1], { val: o[0] });
      if (o[1]) { $$("button", act).forEach(x => x.disabled = true); b.classList.add("good"); fb.className = "fb good"; fb.replaceChildren(el("b", {}, "Correct! "), "Now say it aloud. ", ear(model, "", { sex: "f" }), el("button.big", { onclick: forward }, end ? "Finish the call" : "Marta answers…")); say(model, { sex: "f" }); }
      else { b.disabled = true; b.classList.add("bad"); fb.className = "fb bad"; fb.replaceChildren(el("b", {}, "Incorrect. "), o[2]); }
    } }, o[0])));
    else act.append(round === 1 ? el("p.keyw", {}, "🗝️ " + c.key) : "", el("div.row", {}, el("button.ghost", { onclick: () => { fb.className = "fb hint"; fb.replaceChildren(model, " ", ear(model, "", { sex: "f" })); } }, "Check the model"), el("button.big", { onclick: forward }, end ? "I said it. Finish the call" : "I said it. Continue")));
    box.replaceChildren(el("div.steps", { role: "img", "aria-label": `Step ${step + 1} of 6` }, CALLSIM.map((_, i) => el("i", { class: i < step ? "ok" : i === step ? "now" : "" }))), el("h3", {}, `${step + 1}. ${c.goal}`), fr(c.fr), chat, el("div.bubble.live", {}, el("span.av", {}, "👩🏽‍🔬"), el("span", {}, round === 2 ? "Listen to Marta…" : fill(c.c)), el("button.ear", { onclick: speakLine, "aria-label": "Listen again" }, "🔊")), act, fb);
    chat.scrollTop = 1e5; if (play) later(speakLine, 250);
  };
  draw();
  w.append(sec("Warm up your voice", "Listen, repeat with the strong beats, then record yourself.", "Écoutez, répétez en marquant les syllabes fortes, puis enregistrez-vous."), el("div.shadow", {}, SHADOW.map(([t, tip]) => el("div", {}, el("button.play", { onclick: () => say(t, { sex: "f" }), "aria-label": "Listen" }, "🔊"), el("p", { html: esc(t).replace(/\[(.*?)\]/g, "<b>$1</b>") }), el("small", {}, tip), el("button.ghost", { onclick: () => say(t, { sex: "f", rate: .6 }), "aria-label": "Listen slowly" }, "🐢")))), recorder("warm-up"),
    sec("The call with Marta", "Three rounds. The number and the days change every time!", "Trois tours. Le numéro et les jours changent à chaque fois !"), el("div.row", {}, lvlBar(() => { step = Math.min(step, 5); draw(); })), rounds, box, el("p.mini", {}, "Do the last round with the recorder on, then listen to your progress."), recorder("call-with-Marta"),
    sec("Question dice", "Roll, answer in three sentences, then ask Tisha the same question.", "Lancez le dé, répondez en trois phrases, puis posez la question à Tisha."), dice());
};
function dice() {
  const q = el("p.q", {}, "Click the dice!"), d = el("button.dice", { "aria-label": "Roll the dice", onclick: () => { d.classList.remove("roll"); void d.offsetWidth; d.classList.add("roll"); tone("ok"); later(() => { const t = pick(DICE.filter(x => x !== q.textContent)); q.textContent = t; d.textContent = pick([..."⚀⚁⚂⚃⚄⚅"]); say(t); }, 450); } }, "⚅");
  return el("div.game.dicebox", {}, d, q);
}

/* ============ 7 · WRITE ============ */
VIEW.write = w => {
  let cur = S.wcur || 0; const bar = el("div.lvbar.three"), slot = el("div.stack");
  const draw = () => {
    S.wcur = cur; bar.replaceChildren(...WRITE.map((x, i) => el("button", { "aria-pressed": String(i === cur), onclick: () => { cur = i; draw(); } }, el("b", {}, x.i + " " + x.t), el("small", {}, x.ch), S.ex[x.id + "-sent"]?.ok ? el("i", {}, "✓ sent") : "")));
    const x = WRITE[cur], sent = S.sent[x.id], ck = el("ul.chk"), cnt = el("span.score"), after = el("div");
    const ta = el("textarea", { id: "ta", rows: 11, "aria-label": "Your message", placeholder: "Click the green phrases, or write here…", oninput: () => { S.text[x.id] = ta.value; save(); chk(); } }); ta.value = S.text[x.id] || "";
    const test = c => typeof c[1] === "function" ? c[1](ta.value) : c[1].test(ta.value.trim());
    const chk = () => { ck.replaceChildren(...x.chk.map(c => { const ok = test(c); return el("li", { class: ok ? "ok" : "" }, (ok ? "✓ " : "○ ") + c[0], ok ? "" : el("small", {}, " " + c[2])); })); cnt.textContent = (ta.value.trim() ? ta.value.trim().split(/\s+/).length : 0) + " words"; };
    const add = p => { const t = ta.value.trimEnd(), para = x.ch === "Email" && (/,$/.test(t) || /(regards|thanks|wishes),\n/i.test(p)); ta.value = t + (t ? para ? "\n\n" : " " : "") + p; ta.oninput(); tone("ok"); };
    const send = () => {
      if (!ta.value.trim()) return toast("Write your message first."); const miss = x.chk.filter(c => !test(c));
      if (miss.length) { tone("no"); after.replaceChildren(el("div.fb.bad", { role: "status" }, el("b", {}, "Not ready yet. "), miss.map(m => m[2]).join(" "))); return; }
      S.sent[x.id] = ta.value; record(x.id + "-sent", true, { val: ta.value }); tone("send"); sheet.classList.add("fly"); later(() => { draw(); shards(24); tone("ding"); toast(`${x.to.split(" ")[0]} answered!`); }, calm ? 50 : 900);
    };
    const sheet = el("div.sheet", {}, el("div.mhead", {}, el("p", {}, el("b", {}, "To: "), x.to), x.sub ? el("p", {}, el("b", {}, "Subject: "), x.sub) : ""), ta, el("div.row", {}, cnt, el("span.grow"), el("button.ghost", { onclick: () => say(ta.value, { sex: "f" }) }, "🔊 Hear it"), el("button.ghost", { onclick: () => copy(ta.value) }, "Copy"), el("button.ghost", { onclick: () => { ta.value = ""; ta.oninput(); after.replaceChildren(); } }, "Clear"), el("button.big", { onclick: send }, "Send ➤")));
    slot.replaceChildren(el("div.keycard.gold", {}, el("h3", {}, "✍️ Your mission"), el("p", {}, x.task), fr(x.fr)), el("div.studio", {}, el("div.blocks", {}, x.parts.map(([t, ps]) => el("div", {}, el("h3", {}, t), ps.map(p => el("button", { onclick: () => add(p) }, p.replace("\n", " ")))))), el("div.stack", {}, sheet, after, el("div", {}, el("b", {}, "Before you send:"), ck), sent ? el("div.thread", {}, el("div.bubble.me", {}, el("div.mbody", {}, sent)), el("div.bubble", {}, el("b", {}, x.to), el("div.mbody", {}, x.back))) : "")), modelBox(x.a2, x.b1)); chk();
  };
  draw(); w.append(el("div.keycard", {}, el("h3", {}, "The five-floor email"), el("div.floors", {}, ["👋 Hello", "🙏 Thanks", "✅ Action + detail + deadline", "➕ Extra help", "✍️ Goodbye"].map(x => el("span", {}, x))), el("p", { html: "Promise with " + paint("[s:I][h:’ll] [v:send]") + ", never <s>I’ll to send</s>. Use " + paint("[h:by] [o:Thursday]") + " with a <b>capital T</b>." }), fr("Un bon e-mail se construit étage par étage. Pour promettre : I’ll + verbe, sans to.")), sec("Choose your mission", "Pick a phrase from each floor, then change it with your own words.", "Prenez une phrase à chaque étage, puis personnalisez-la."), bar, slot);
};

/* ============ 8 · GAMES ============ */
const starLine = n => "★".repeat(n) + "☆".repeat(3 - n);
function finishGame(box, id, ratio, text, again) {
  const n = ratio >= .9 ? 3 : ratio >= .7 ? 2 : ratio >= .4 ? 1 : 0; S.stars[id] = Math.max(S.stars[id] || 0, n); logAct("game:" + id); save(); drawTabs(); tone("win"); if (n > 1) shards();
  box.replaceChildren(el("div.fin", {}, el("p.stars", { role: "img", "aria-label": n + " stars" }, starLine(n)), el("h3", {}, text), el("p", {}, ["Warm-up finished. Try again, you will do better!", "Good start! Play again for more stars.", "Very good! One more star?", "Brilliant, three stars!"][n]), el("button.big", { onclick: again }, "Play again")));
  box.dispatchEvent(new Event("stars"));
}
const GAMES = {
  qc: ["🏭", "Quality control", "Sentences come down the line. Pass the good ones, reject the bad ones!", "Validez les phrases correctes, rejetez les phrases fausses.", box => {
    let list, i, ok, slow = true, lock; const start = () => { list = shuffle(QC).slice(0, 12); i = ok = 0; next(); };
    const next = () => {
      if (i >= list.length) return finishGame(box, "qc", ok / 12, `${ok} of 12 checks were correct`, start);
      lock = false; const s = list[i], slab = el("div.slab" + (slow ? "" : ".move"), { onanimationend: () => judge(null) }, s[0]), fb = el("div.fb", { role: "status" });
      const judge = v => { if (lock) return; lock = true; const g = v === s[1]; if (g) ok++; tone(g ? "ok" : "no"); slab.className = "slab " + (g ? "yes" : "nope"); fb.className = "fb " + (g ? "good" : "bad"); fb.replaceChildren(el("b", {}, v == null ? "Too late! " : g ? "Correct! " : "Incorrect. "), s[1] ? "This sentence is good. " : "Better: " + s[2] + " ", ear(s[2] || s[0], ""), el("button.big", { onclick: () => { i++; next(); } }, "Next")); };
      box.replaceChildren(el("div.row", {}, el("span.score", {}, `${i + 1} / 12`), el("span.grow"), el("button.ghost", { onclick: () => { slow = !slow; next(); } }, slow ? "🐢 Relaxed" : "⚡ Fast line")), el("div.belt", {}, slab), el("div.row.mid", {}, el("button.pass", { onclick: () => judge(1) }, "✓ Pass"), el("button.reject", { onclick: () => judge(0) }, "✗ Reject")), fb);
    }; start(); }],
  memory: ["🪟", "Glass pairs", "Turn two panes and match English with French.", "Retrouvez les paires anglais et français.", box => {
    const start = () => {
      const ws = shuffle(WORDS.filter(w => w.fr.length < 24)).slice(0, 6), cards = shuffle(ws.flatMap((w, i) => [{ i, t: w.w, en: 1 }, { i, t: w.fr }])), grid = el("div.mem"), info = el("span.score", {}, "0 turns"); let open = [], found = 0, turns = 0;
      cards.forEach((c, n) => { const g = Object.values(GLASS)[n % 9], b = el("button", { style: `--h:${g[0]};--k:${g[1]}`, "aria-label": "Hidden card", onclick: () => {
        if (open.length === 2 || b.classList.contains("up")) return; b.classList.add("up"); b.textContent = c.t; b.setAttribute("aria-label", c.t); if (c.en) say(c.t); open.push([b, c]); if (open.length < 2) return;
        turns++; info.textContent = turns + (turns === 1 ? " turn" : " turns"); const o = open;
        if (o[0][1].i === o[1][1].i) { o.forEach(x => x[0].classList.add("ok")); open = []; tone("ok"); if (++found === 6) later(() => finishGame(box, "memory", turns <= 11 ? 1 : turns <= 16 ? .75 : .5, `All pairs in ${turns} turns`, start), 700); }
        else later(() => { o.forEach(x => { x[0].classList.remove("up"); x[0].textContent = ""; x[0].setAttribute("aria-label", "Hidden card"); }); open = []; }, 1300);
      } }); grid.append(b); });
      box.replaceChildren(el("div.row", {}, info), grid);
    }; start(); }],
  crack: ["🔨", "Don’t break the glass", "Guess the word. Six mistakes and the glass breaks!", "Devinez le mot. Six erreurs et la vitre se brise !", box => {
    let n, wins, set; const CR = ["M150 90L95 40", "M150 90L220 30", "M150 90L240 120", "M150 90L170 170", "M150 90L70 140", "M95 40L60 60M220 30L250 60M70 140L110 165M240 120L210 150M95 40L220 30L240 120L170 170L70 140Z"];
    const start = () => { n = wins = 0; set = shuffle(WORDS.filter(w => /^[a-z ]{4,14}$/.test(w.w))).slice(0, 4); play(); };
    const play = () => {
      if (n >= set.length) return finishGame(box, "crack", wins / set.length, `${wins} of ${set.length} words saved`, start); const w = set[n], used = new Set(); let bad = 0, told;
      const draw = () => {
        const won = [...w.w].every(c => c === " " || used.has(c)), lost = bad >= 6; if ((won || lost) && !told) { told = true; if (won) wins++; tone(won ? "win" : "no"); say(w.w); }
        box.replaceChildren(el("div.row", {}, el("span.score", {}, `Word ${n + 1} / ${set.length}`), el("span.grow"), el("span.score", {}, `${6 - bad} lives`)), el("div.crackw", { class: lost ? "broken" : "", html: `<svg viewBox="0 0 300 180" role="img" aria-label="${bad} cracks out of 6"><rect x="30" y="12" width="240" height="160" rx="6" fill="#bdf3ff" stroke="#141338" stroke-width="7"/><path d="M50 150L190 20H230L70 165Z" fill="#fff" opacity=".6"/><text x="150" y="108" text-anchor="middle" font-size="52">${w.i}</text>${CR.slice(0, bad).map(d => `<path d="${d}" fill="none" stroke="#141338" stroke-width="3"/>`).join("")}</svg>` }), el("p.q.small", {}, w.d), el("p.letters", {}, [...w.w].map(c => c === " " ? el("span.sp") : el("span", {}, used.has(c) || lost ? c : "_"))),
          won || lost ? el("div.fb", { class: won ? "good" : "bad" }, el("b", {}, won ? "Saved! " : "The glass is broken! "), `${w.w} = ${w.fr} `, el("button.big", { onclick: () => { n++; play(); } }, "Next word")) : el("div.keys", {}, [..."abcdefghijklmnopqrstuvwxyz"].map(c => el("button", { disabled: used.has(c), class: used.has(c) ? w.w.includes(c) ? "good" : "bad" : "", onclick: () => { used.add(c); if (w.w.includes(c)) tone("ok"); else { bad++; tone("no"); } draw(); } }, c))));
      }; draw();
    }; start(); }],
  rush: ["⚡", "Word rush", "45 seconds. How many translations can you find?", "45 secondes pour trouver un maximum de traductions.", box => {
    const start = () => {
      let end = Date.now() + 45000, ok = 0, over; const fillb = el("i"), slot = el("div.stack"), sc = el("span.score", {}, "0 correct"); box.replaceChildren(el("div.row", {}, sc), el("div.rushbar", {}, fillb), slot);
      const tick = () => { const r = Math.max(0, end - Date.now()); fillb.style.width = r / 450 + "%"; if (!r) { over = true; return finishGame(box, "rush", ok >= 14 ? 1 : ok >= 9 ? .75 : ok >= 4 ? .5 : 0, `${ok} correct words`, start); } later(tick, 100); };
      const q = () => { if (over) return; const w = pick(WORDS), rev = Math.random() < .5; slot.replaceChildren(el("p.q", {}, w.i + " " + (rev ? w.fr : w.w)), el("div.opts", {}, shuffle([w, ...shuffle(WORDS.filter(x => x !== w && x.c === w.c)).slice(0, 2)]).map(o => el("button", { onclick: e => { if (over) return; if (o === w) { sc.textContent = ++ok + " correct"; tone("ok"); q(); } else { tone("no"); end -= 2000; e.currentTarget.disabled = true; e.currentTarget.classList.add("bad"); } } }, rev ? o.w : o.fr)))); };
      q(); tick();
    };
    box.append(el("p.ctr", {}, "A wrong answer costs two seconds."), el("div.row.mid", {}, el("button.big", { onclick: start }, "Go!"))); }],
  sorter: ["🅰️", "The a / an sorter", "Put each word in the right box. Trust your ears!", "Classez chaque mot selon son premier son.", box => {
    let list, i, ok; const start = () => { list = shuffle(NOUNS).slice(0, 12); i = ok = 0; next(); };
    const next = () => {
      if (i >= 12) return finishGame(box, "sorter", ok / 12, `${ok} of 12 in the right box`, start); const [w, a, why] = list[i], fb = el("div.fb", { role: "status" }); let lock;
      const drop = v => { if (lock) return; lock = true; const g = v === a; if (g) ok++; tone(g ? "ok" : "no"); say(a + " " + w); fb.className = "fb " + (g ? "good" : "bad"); fb.replaceChildren(el("b", {}, (g ? "Correct! " : "Incorrect. ") + a + " " + w), ": " + why + ". ", el("button.big", { onclick: () => { i++; next(); } }, "Next")); };
      const bin = v => el("button.bin", { onclick: () => drop(v), ondragover: e => e.preventDefault(), ondrop: e => { e.preventDefault(); drop(v); } }, el("b", {}, v), el("small", {}, v === "a" ? "consonant sound" : "vowel sound"));
      box.replaceChildren(el("div.row", {}, el("span.score", {}, `${i + 1} / 12`)), el("div.token", { draggable: "true", ondragstart: e => e.dataTransfer.setData("text/plain", w) }, w, " ", ear(w, "")), el("div.bins", {}, bin("a"), bin("an")), fb);
    }; start(); }],
  scramble: ["🧱", "Sentence race", "Rebuild eight sentences as fast as you can.", "Reconstruisez huit phrases le plus vite possible.", box => {
    const start = () => {
      const pool = shuffle(UNITS.flatMap(u => u.o)).slice(0, 8), t0 = Date.now(); let i = 0, miss = 0;
      const next = () => {
        if (i >= 8) return finishGame(box, "scramble", miss <= 1 ? 1 : miss <= 4 ? .75 : .5, `8 sentences in ${Math.round((Date.now() - t0) / 1000)} seconds, ${miss} ${miss === 1 ? "mistake" : "mistakes"}`, start);
        const T = pool[i][0].split("/"), end = T.pop(), line = el("div.line"), bank = el("div.bank"); let k = 0;
        shuffle(T).forEach(t => bank.append(el("button.tile", { onclick: e => { const b = e.currentTarget; if (t === T[k]) { line.append(el("span.tile", {}, t)); k++; b.remove(); tone("ok"); if (k === T.length) { line.append(end); say(T.join(" ") + end); i++; later(next, 1200); } } else { miss++; tone("no"); b.classList.add("shake"); setTimeout(() => b.classList.remove("shake"), 450); } } }, t)));
        box.replaceChildren(el("div.row", {}, el("span.score", {}, `${i + 1} / 8`)), line, bank);
      }; next();
    }; start(); }]
};
const LIVE = {
  wheel: ["🎡", "Question wheel", "Spin, answer, then ask the same question back.", box => { const N = 8, qs = shuffle(DICE).slice(0, N), C = ["#ff8375", "#ffcf33", "#2fd0c2", "#7db2ff", "#ff8ac1", "#8fdc60", "#b79dff", "#ffab3d"]; let a = 0, busy; const outq = el("p.q", { "aria-live": "polite" }, "Spin the wheel!"), wheel = el("div.wheel", { style: `background:conic-gradient(${C.map((c, i) => `${c} ${i * 45}deg ${(i + 1) * 45}deg`).join(",")})` }, qs.map((_, i) => el("b", { style: `transform:rotate(${i * 45 + 22.5}deg) translateY(-92px)` }, String(i + 1)))); box.append(el("div.wheelw", {}, el("span.pin", { "aria-hidden": "true" }), wheel), el("div.row.mid", {}, el("button.big", { onclick: () => { if (busy) return; busy = true; const k = Math.random() * N | 0, target = 360 - (k * 45 + 22.5); a += 1440 + ((target - a % 360) + 360) % 360; wheel.style.transform = `rotate(${a}deg)`; outq.textContent = "…"; later(() => { busy = false; outq.textContent = `${k + 1}. ${qs[k]}`; say(qs[k]); }, calm ? 50 : 2600); } }, "Spin")), outq); }],
  taboo: ["🤫", "Taboo", "Describe the word to Tisha, but don’t say the three forbidden words!", box => { const list = shuffle(TABOO); let i = 0; const draw = () => { const [t, no] = list[i % list.length]; box.replaceChildren(el("div.taboo", {}, el("h3", {}, t), no.map(x => el("p", {}, "🚫 " + x))), el("p.ctr", {}, "Start with: It’s a thing that… / It’s a person who… / You do this when…"), el("div.row.mid", {}, el("button.big", { onclick: () => { i++; draw(); } }, "Next word"))); }; draw(); }],
  truths: ["🕵️", "Two truths and a lie", "Write two true sentences and one false one. Tisha finds the lie!", box => { let a = 0; box.append(el("p", {}, "Ideas: I enjoy… / I can… / Every weekend, I… / I don’t like…"), ...[0, 1, 2].map(i => el("input", { id: "tr" + i, "aria-label": "Sentence " + (i + 1), placeholder: ["I enjoy…", "I can…", "On Mondays, I…"][i], value: S.text["tr" + i] || "", oninput: e => { S.text["tr" + i] = e.target.value; save(); } })), el("p.mini", {}, "Read them aloud in any order. Tisha asks three questions before guessing."), el("div.row.mid", {}, el("button.big", { onclick: () => toast(++a % 2 ? "Tisha, ask your first question!" : "Now it’s Tisha’s turn: two truths and a lie!") }, "Start"))); }],
  rather: ["⚖️", "Would you rather?", "Choose, then explain why. Use because!", box => { const list = shuffle(RATHER); let i = 0; const draw = () => { const o = el("p.q.small"); box.replaceChildren(el("h3.ctr", {}, "Would you rather…"), el("div.duel", {}, list[i % list.length].map(t => el("button.num.txt", { onclick: () => { o.textContent = `I’d rather ${t} because…`; say(`I’d rather ${t}, because`); } }, t))), o, el("div.row.mid", {}, el("button.big", { onclick: () => { i++; draw(); } }, "Next question"))); }; draw(); }],
  roles: ["🎭", "Role play cards", "Tisha is the caller. You are Valérie. Then change roles!", box => { let i = 0; const draw = () => { const [t, a, b] = ROLES[i % ROLES.length]; box.replaceChildren(el("h3", {}, t), el("div.rolec", {}, el("p", {}, a), el("p", {}, b)), el("div.row.mid", {}, el("button.big", { onclick: () => { i++; draw(); } }, "Next card"))); }; draw(); }]
};
VIEW.games = w => {
  const slot = el("div.gslot"), solo = el("div.gmenu"), live = el("div.gmenu"), G = Object.values(GLASS); let cur;
  const open = (k, g, isLive) => { calmTimers(); hush(); cur = k; const box = el("div.game"); box.addEventListener("stars", draw); slot.replaceChildren(sec(g[0] + " " + g[1], g[2], isLive ? null : g[3]), box); if (isLive) { logAct("live:" + k); save(); } g[isLive ? 3 : 4](box); draw(); slot.scrollIntoView({ block: "start", behavior: calm ? "auto" : "smooth" }); };
  const tile = (g, h, on, f, stars) => el("button", { style: `--h:${h}`, "aria-pressed": String(on), onclick: f }, el("span.ic", {}, g[0]), el("b", {}, g[1]), el("small", {}, g[2]), stars == null ? "" : el("i", { role: "img", "aria-label": stars + " stars" }, starLine(stars)));
  const draw = () => { solo.replaceChildren(...Object.entries(GAMES).map(([k, g], i) => tile(g, G[i][0], cur === k, () => open(k, g), S.stars[k] || 0)), tile(["👂", "Teen or ty?", "14 or 40? Tuesday or Thursday? Train your ear."], G[6][0], cur === "ear", () => open("ear", ["👂", "Teen or ty?", "Listen and click what you hear.", "Écoutez et cliquez sur ce que vous entendez.", b => { const g = earGame(); g.addEventListener("stars", draw); b.replaceWith(g); }]), S.stars.ear || 0)); live.replaceChildren(...Object.entries(LIVE).map(([k, g], i) => tile(g, G[8 - i][2], cur === k, () => open(k, g, true)))); };
  draw(); w.append(sec("Play alone", "Three stars to win in every game.", "Trois étoiles à gagner dans chaque jeu."), solo, sec("Play live with Tisha", "Games to speak, laugh and forget that you are practising.", "Des jeux pour parler à deux."), live, slot);
};

/* ============ 9 · RESULTS + SUIVI ============ */
const SURVEY = [["The lesson was useful for my job.", "Utile pour mon travail"], ["The rules and exercises were clear.", "Règles et exercices clairs"], ["I feel more confident on the phone.", "Plus d’assurance au téléphone"], ["I enjoyed the lesson.", "J’ai apprécié la leçon"]];
const REGCH = Object.keys(REG).sort((a, b) => ORDER.indexOf(a) - ORDER.indexOf(b));
/* the parts of each chapter: [name, French name, ids] */
const PARTS = {
  meet: [["My presentation", "Ma présentation", ["b-built", "b-spoken"]], ["a or an?", "a ou an ?", REG.meet.filter(i => /^qan/.test(i))], ["cycle or cycling?", "Verbe + -ing", REG.meet.filter(i => /^qing/.test(i))]],
  words: Object.entries(CATS).map(([k, c]) => [c[0] + " " + c[1], c[2], REG.words.filter(i => WORDS[i.split("-")[2]].c === k).sort((a, b) => "mdg".indexOf(a[2]) - "mdg".indexOf(b[2]))]),
  grammar: UNITS.map(u => [u.i + " " + u.t, RULES[u.id][0], REG.grammar.filter(i => i.startsWith(u.id))]),
  inbox: MAILS.map((m, i) => [m.av + " " + m.from, CHN[m.ch][1], REG.inbox.filter(x => x.startsWith(`i${i}-`))]),
  listen: [...CALLS.map(c => [c.av + " " + c.from, "Appel", REG.listen.filter(i => i.startsWith(c.id))]), ["Voicemail", "Message vocal", REG.listen.filter(i => /^vm/.test(i))], ["Dictation", "Dictée", REG.listen.filter(i => /^d-/.test(i))]],
  speak: [["The call with Marta", "L’appel de Marta", REG.speak]],
  write: WRITE.map(x => [x.i + " " + x.t, x.ch, [x.id + "-sent"]])
};
const tried = i => S.ex[i]?.tries || S.ex[i]?.rev, good1 = i => S.ex[i]?.ok && !S.ex[i]?.rev;
const cls = i => { const a = S.ex[i]; return !tried(i) ? "" : a.rev ? "seen" : !a.ok ? "no" : a.first ? "ok" : "ok2"; };
const itemName = id => {
  let m;
  if (m = id.match(/^(g\d)-(\w)-(\d)$/)) return UNITS.find(u => u.id === m[1])[m[2]][m[3]][0].replace(/\//g, " / ").replace("___", "…");
  if (m = id.match(/^w-\w-(\d+)$/)) return WORDS[m[1]].fr;
  if (m = id.match(/^i(\d)-q(\d)$/)) return MAILS[m[1]].q[m[2]][0];
  if (m = id.match(/^i(\d)-([rh])$/)) return (m[2] === "r" ? "Réponse à " : "Surlignage, message de ") + MAILS[m[1]].from;
  if (m = id.match(/^(c\d)-(\d)$/)) { const c = CALLS.find(x => x.id === m[1]); return c.from + ", " + c.f[m[2]][0]; }
  if (m = id.match(/^d-(\d)$/)) return "Dictée : " + DICT[m[1]][0];
  if (m = id.match(/^s-(\d)$/)) return "Appel : " + CALLSIM[m[1]].fr;
  if (m = id.match(/^vm-(\d)$/)) return VOICEMAIL.q[m[1]][0];
  if (m = id.match(/^q(an|ing)-(\d)$/)) return (m[1] === "an" ? QA : QI)[m[2]][0].replace("___", "…");
  if (m = id.match(/^(w\d)-sent$/)) return "Message envoyé : " + WRITE.find(x => x.id === m[1]).t;
  return { "b-built": "Présentation construite", "b-spoken": "Présentation dite à l’oral" }[id] || id;
};
/* grammar rules behind a list of ids */
const ruleOf = i => /^g\d/.test(i) ? i.slice(0, 2) : /^qan/.test(i) ? "g3" : /^qing/.test(i) ? "g4" : null;
const ruleIds = (ids, g) => ids.filter(i => ruleOf(i) === g);

/* ---------- the follow-up writes itself ---------- */
const dFR = d => d ? d.split("-").reverse().join("/") : "";
const mins = s => { const e = endOf(s); if (!s.start || !e) return 0; const [a, b] = [s.start, e].map(t => t.split(":").reduce((h, m) => h * 60 + +m)); return (b - a + 1440) % 1440; };
const endOf = s => s.end || hm(), hFR = m => m >= 60 ? `${m / 60 | 0} h${m % 60 ? " " + String(m % 60).padStart(2, "0") : ""}` : m + " min";
const lives = () => S.sessions.filter(s => s.live);
const sesName = s => s.live ? `Séance ${lives().indexOf(s) + 1}` : "Travail personnel";
const picked = () => S.pickSes === "all" ? null : S.sessions.find(s => s.id === S.pickSes) || liveNow() || lives().at(-1) || S.sessions.at(-1) || null;
const idsOf = s => (s ? Object.keys(s.ids) : [...new Set(S.sessions.flatMap(x => Object.keys(x.ids)))]).filter(tried);
const logOf = s => Object.keys(s ? s.log : Object.assign({}, ...S.sessions.map(x => x.log)));
const rulesOf = s => UNITS.map(u => u.id).filter(g => s ? s.rules[g] ?? ruleIds(idsOf(s), g).length > 0 : S.sessions.some(x => x.rules[g] ?? ruleIds(idsOf(x), g).length > 0));
const pl = (n, a, b = a + "s") => `${n} ${n > 1 ? b : a}`;
const LVFR = l => LV.findIndex(x => x[0] === l) + 1 + " (" + LV.find(x => x[0] === l)[2].toLowerCase() + ")";
function autoWork(s) {
  const ids = idsOf(s), log = logOf(s), L1 = [], has = p => ids.filter(i => p.test(i)), sc = a => `réussite ${a.filter(good1).length}/${a.length}`; let a;
  if (has(/^b-/).length) L1.push("Présentation professionnelle " + and2([has(/^b-built/).length && "construite", has(/^b-spoken/).length && "dite à l’oral"].filter(Boolean)));
  if ((a = has(/^w-/)).length) { const cs = [...new Set(a.map(i => WORDS[i.split("-")[2]].c))]; L1.push(`Vocabulaire : ${pl(new Set(a.map(i => i.split("-")[2])).size, "mot")} (${cs.map(c => CATS[c][2].toLowerCase()).join(", ")}), ${sc(a)}`); }
  rulesOf(s).forEach(g => { const r = ruleIds(ids, g); L1.push(`Grammaire, ${RULES[g][0][0].toLowerCase() + RULES[g][0].slice(1)} : ${r.length ? `${pl(r.length, "exercice")}, ${sc(r)}` : "règle expliquée à l’oral"}`); });
  if ((a = has(/^i\d/)).length) L1.push(`Compréhension écrite : ${pl(new Set(a.map(i => i.slice(0, 2))).size, "message professionnel", "messages professionnels")}, ${sc(a)}`);
  if ((a = has(/^(c\d|vm|d)-/)).length) L1.push(`Compréhension orale : appels, message vocal ou dictée, ${sc(a)}`);
  if ((a = has(/^s-/)).length || log.some(l => /^sim/.test(l))) L1.push(`Simulation d’appel téléphonique${a.length ? `, ${sc(a)}` : ""}`);
  if ((a = has(/^w\d-/)).length) L1.push("Expression écrite : " + a.map(i => WRITE.find(x => x.id === i.slice(0, 2)).t).join(", "));
  if ((a = log.filter(l => /^(game|live):/.test(l))).length) L1.push("Jeux pédagogiques : " + a.map(l => { const [t, k] = l.split(":"); return (t === "live" ? LIVE[k] : GAMES[k] || ["", "Teen or ty?"])[1]; }).join(", "));
  return L1.join("\n");
}
const and2 = a => a.length < 2 ? a.join("") : a.slice(0, -1).join(", ") + " et " + a.at(-1);
function autoNotes(s) {
  const ids = idsOf(s); if (!ids.length) return ""; const ok = ids.filter(good1), f = ok.filter(i => S.ex[i].first), late = ok.filter(i => !S.ex[i].first), rev = ids.filter(i => S.ex[i].rev);
  return [`${pl(ok.length, "réponse juste", "réponses justes")} sur ${pl(ids.length, "exercice travaillé", "exercices travaillés")} (${Math.round(ok.length / ids.length * 100)} %), dont ${f.length} au premier essai.`, late.length && "Réussi après correction : " + late.slice(0, 6).map(itemName).join(" ; ") + ".", rev.length && "Réponse affichée : " + rev.slice(0, 6).map(itemName).join(" ; ") + "."].filter(Boolean).join("\n");
}
function autoNext(s) {
  const ids = idsOf(s), out = [], bad = ids.filter(i => !good1(i)); if (!ids.length) return "";
  if (bad.length) out.push("À revoir : " + bad.slice(0, 6).map(itemName).join(" ; "));
  rulesOf(s).forEach(g => { const l = LV.find(x => REG.grammar.some(i => i.startsWith(`${g}-${x[0]}`) && !isOver(i))); if (l) out.push(`${RULES[g][0]} : continuer au niveau ${LVFR(l[0])}`); });
  const nx = REGCH.find(c => !REG[c].some(tried)); if (nx) out.push(`Chapitre suivant : ${CH[nx].n} (${CH[nx].f.split(/[.:]/)[0].trim().toLowerCase()})`);
  return out.join("\n");
}
const objIds = n => n === 3 ? [...REG.speak, "b-built", "b-spoken"] : OBJ[n][3].flatMap(k => REG[k]);
function autoStatus(n) { const a = objIds(n), t = a.filter(tried); return !t.length ? STATUS[0] : t.length >= a.length * .8 && t.filter(good1).length >= t.length * .8 ? STATUS[2] : STATUS[1]; }
function autoObs(n) { const t = objIds(n).filter(tried); return t.length ? n === 3 && t.every(i => /^b-/.test(i)) ? "Présentation professionnelle préparée et dite à l’oral." : `${t.filter(good1).length} réussites sur ${t.length} activités travaillées, ${objIds(n).length} prévues dans la leçon.` : ""; }
const AUTO = { work: autoWork, notes: autoNotes, next: autoNext };
const val = (s, k) => { const o = s ? s.o : S.f.all ||= {}; return o[k] ?? (AUTO[k] ? AUTO[k](s) : /^st/.test(k) ? autoStatus(+k[2]) : /^obs/.test(k) ? autoObs(+k[3]) : ""); };

/* ---------- one report, three ways to keep it: PDF, Word, Google Docs ---------- */
/* blocks: ["h1"|"h2"|"p"|"li", text] · ["kv", [[label, value]…]] · ["tab", [header…], [[cells]…]] */
function blocks() {
  const s = picked(), ids = idsOf(s), T = total(), b = [], h = t => b.push(["h2", t]), ls = t => t.split("\n").filter(Boolean).forEach(x => b.push(["li", x]));
  b.push(["h1", s ? "Compte rendu de séance" : "Bilan de la leçon"]);
  const kv = [["Apprenante", who()], ["Formation", "Anglais professionnel, préparation CLOE"], ["Formatrice", "Tisha Douty-Dosiere"], ["Centre", "Connect Learning, à distance"], ["Leçon", "Mission 1 sur 20 : My first lab call"]];
  if (s) kv.push([s.live ? "Séance" : "Activité", sesName(s)], ["Date", dFR(s.date)], ["Horaires", `${s.start} à ${endOf(s)}`], ["Durée", hFR(mins(s))]);
  b.push(["kv", kv]);
  if (!s && S.sessions.length) { h("Séances réalisées"); b.push(["tab", ["Séance", "Date", "Horaires", "Durée"], S.sessions.map(x => [sesName(x), dFR(x.date), `${x.start} à ${endOf(x)}`, hFR(mins(x))])]); b.push(["p", `Durée totale avec la formatrice : ${hFR(lives().reduce((a, x) => a + mins(x), 0))}`]); }
  const work = val(s, "work"); if (work) { h("Activités réalisées"); ls(work); }
  const rs = rulesOf(s); if (rs.length) { h("Règles de grammaire travaillées pour le CLOE"); b.push(["tab", ["Règle", "Utile au CLOE pour", "Résultat"], rs.map(g => { const r = ruleIds(ids, g); return [`${RULES[g][0]} (${RULES[g][1]})`, cap1(RULES[g][2]), r.length ? `${r.filter(good1).length} / ${r.length} réussis` : "Expliquée à l’oral"]; })]); }
  const ws = [...new Set(ids.filter(i => /^w-/.test(i)).map(i => i.split("-")[2]))]; if (ws.length) { h("Vocabulaire travaillé"); b.push(["p", ws.map(i => `${WORDS[i].w} = ${WORDS[i].fr}`).join(" · ")]); }
  if (val(s, "notes")) { h("Observations et progrès"); ls(val(s, "notes")); }
  if (val(s, "next")) { h("À reprendre et travail interséance"); ls(val(s, "next")); }
  h("Évaluation des quatre objectifs"); b.push(["tab", ["Objectif", "Critères", "Observations", "Résultat"], OBJ.map((o, i) => [o[0], o[2], val(s, "obs" + i) || "Pas encore travaillé", val(s, "st" + i)])]);
  if (!(s ? s.o : S.f.all).okd) b.push(["p", "Résultats proposés automatiquement à partir des exercices, à valider par la formatrice."]);
  h("Progression dans la leçon"); b.push(["tab", ["Chapitre", "Travaillé", "Réussi"], REGCH.map(k => { const t = REG[k].filter(tried); return [`${CH[k].n}`, `${t.length} sur ${REG[k].length}`, t.length ? `${t.filter(good1).length} sur ${t.length}` : "Pas encore commencé"]; })]);
  h("Productions"); b.push(["p", `Présentation (${S.level}) :`], ["p", buildText().map(x => x[1]).join(" ")]); WRITE.forEach(x => { if (S.text[x.id]) b.push(["p", x.t + " :"], ["p", S.text[x.id]]); });
  const sv = SURVEY.map((q, i) => S.survey[i] && [q[1], `${S.survey[i]} sur 5`]).filter(Boolean); if (sv.length || S.survey.c) { h("Satisfaction"); b.push(["kv", [...sv, ...(S.survey.c ? [["Commentaires", S.survey.c]] : [])]]); }
  if (ids.length) { h("Détail des réponses"); b.push(["tab", ["Exercice", "Réponse", "Essais"], REGCH.flatMap(k => REG[k]).filter(i => ids.includes(i)).map(i => { const a = S.ex[i]; return [itemName(i), a.rev ? "Réponse affichée" : (a.ok ? "✓ " : "✗ ") + (a.val || "Fait"), String(a.tries || "")]; })]); }
  return b;
}
const blocksHTML = b => b.map(([t, x, y]) => t === "kv" ? `<table class="kv">${x.map(r => `<tr><th style="text-align:left;padding:3px 12px 3px 0">${esc(r[0])}</th><td>${esc(r[1])}</td></tr>`).join("")}</table>` : t === "tab" ? `<table class="tb" border="1" style="border-collapse:collapse;width:100%"><tr>${x.map(c => `<th style="background:#ffcf33;color:#141338;text-align:left;padding:5px 8px">${esc(c)}</th>`).join("")}</tr>${y.map(r => `<tr>${r.map(c => `<td style="padding:5px 8px;vertical-align:top">${esc(c)}</td>`).join("")}</tr>`).join("")}</table>` : t === "li" ? `<p class="li">• ${esc(x)}</p>` : `<${t}${t === "h1" ? ' style="color:#1c2fc4"' : t === "h2" ? ' style="color:#1c2fc4;font-size:14pt"' : ""}>${esc(x).replace(/\n/g, "<br>")}</${t}>`).join("");
/* a real .docx, written here without any outside library */
function docx(b) {
  const x = t => esc(t).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, ""), run = (t, p = "") => `<w:r><w:rPr><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri" w:cs="Calibri"/>${p}</w:rPr>` + String(t).split("\n").map(l => `<w:t xml:space="preserve">${x(l)}</w:t>`).join("<w:br/>") + "</w:r>";
  const par = (t, p = "", pp = '<w:spacing w:after="100"/>') => `<w:p><w:pPr>${pp}</w:pPr>${run(t, p)}</w:p>`, B = "<w:b/>";
  const table = (rows, W, head, line) => `<w:tbl><w:tblPr><w:tblW w:w="9600" w:type="dxa"/><w:tblBorders>${["top", "left", "bottom", "right", "insideH", "insideV"].map(k => `<w:${k} w:val="${line ? "single" : "nil"}" w:sz="6" w:color="B9BBD8"/>`).join("")}</w:tblBorders><w:tblLayout w:type="fixed"/><w:tblCellMar><w:left w:w="100" w:type="dxa"/><w:right w:w="100" w:type="dxa"/></w:tblCellMar></w:tblPr><w:tblGrid>${W.map(w => `<w:gridCol w:w="${w}"/>`).join("")}</w:tblGrid>` + rows.map((r, i) => `<w:tr><w:trPr><w:cantSplit/>${head && !i ? "<w:tblHeader/>" : ""}</w:trPr>${r.map((c, j) => `<w:tc><w:tcPr><w:tcW w:w="${W[j]}" w:type="dxa"/>${head && !i ? '<w:shd w:val="clear" w:color="auto" w:fill="FFCF33"/>' : ""}</w:tcPr>${par(c, (head && !i) || (!head && !j) ? B : "", '<w:spacing w:before="40" w:after="40"/>')}</w:tc>`).join("")}</w:tr>`).join("") + `</w:tbl>` + par("", "", '<w:spacing w:after="40"/>');
  const WID = { 2: [4800, 4800], 3: [4400, 3400, 1800], 4: [2700, 2700, 2500, 1700] };
  const body = b.map(([t, a, y]) => t === "h1" ? par(a, B + '<w:color w:val="1C2FC4"/><w:sz w:val="44"/>', '<w:pStyle w:val="Heading1"/><w:spacing w:after="160"/>') : t === "h2" ? par(a, B + '<w:color w:val="1C2FC4"/><w:sz w:val="28"/>', '<w:pStyle w:val="Heading2"/><w:keepNext/><w:pBdr><w:bottom w:val="single" w:sz="12" w:space="2" w:color="FFCF33"/></w:pBdr><w:spacing w:before="280" w:after="120"/>') : t === "li" ? par("•  " + a, "", '<w:spacing w:after="60"/><w:ind w:left="360" w:hanging="240"/>') : t === "kv" ? table(a, [2600, 7000], false, false) : t === "tab" ? table([a, ...y], WID[a.length], true, true) : par(a)).join("");
  const X = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>', O = "http://schemas.openxmlformats.org/", W = O + "wordprocessingml/2006/main", st = n => `<w:style w:type="paragraph" w:styleId="Heading${n}"><w:name w:val="heading ${n}"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:pPr><w:outlineLvl w:val="${n - 1}"/></w:pPr></w:style>`;
  return zip({
    "[Content_Types].xml": `${X}<Types xmlns="${O}package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/><Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/></Types>`,
    "_rels/.rels": `${X}<Relationships xmlns="${O}package/2006/relationships"><Relationship Id="r1" Type="${O}officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>`,
    "word/_rels/document.xml.rels": `${X}<Relationships xmlns="${O}package/2006/relationships"><Relationship Id="r1" Type="${O}officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>`,
    "word/styles.xml": `${X}<w:styles xmlns:w="${W}"><w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri" w:cs="Calibri"/><w:sz w:val="22"/><w:lang w:val="fr-FR"/></w:rPr></w:rPrDefault></w:docDefaults><w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/></w:style>${st(1)}${st(2)}</w:styles>`,
    "word/document.xml": `${X}<w:document xmlns:w="${W}"><w:body>${body}<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1100" w:right="1150" w:bottom="1100" w:left="1150" w:header="600" w:footer="600" w:gutter="0"/></w:sectPr></w:body></w:document>`
  });
}
function zip(files) {
  const enc = new TextEncoder(), T = Array.from({ length: 256 }, (_, n) => { for (let k = 0; k < 8; k++) n = n & 1 ? 0xedb88320 ^ n >>> 1 : n >>> 1; return n >>> 0; }), crc = d => { let c = ~0; for (const x of d) c = T[(c ^ x) & 255] ^ c >>> 8; return ~c >>> 0; }, parts = [], dir = []; let off = 0;
  const num = (...a) => { const u = []; a.forEach(([v, n]) => { for (let i = 0; i < n; i++) u.push(v >>> 8 * i & 255); }); return new Uint8Array(u); };
  Object.entries(files).forEach(([name, t]) => { const n = enc.encode(name), d = enc.encode(t), m = [[20, 2], [2048, 2], [0, 2], [0, 2], [0x5c21, 2], [crc(d), 4], [d.length, 4], [d.length, 4], [n.length, 2], [0, 2]]; parts.push(num([0x04034b50, 4], ...m), n, d); dir.push(num([0x02014b50, 4], [20, 2], ...m, [0, 2], [0, 2], [0, 2], [0, 4], [off, 4]), n); off += 30 + n.length + d.length; });
  const size = dir.reduce((a, x) => a + x.length, 0), c = Object.keys(files).length; return new Blob([...parts, ...dir, num([0x06054b50, 4], [0, 2], [0, 2], [c, 2], [c, 2], [size, 4], [off, 4], [0, 2])], { type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document" });
}
const fileName = () => { const s = picked(); return `Compte rendu ${who()} ${s ? sesName(s) + " " + s.date : "bilan " + today()}`; };
async function copyRich() {
  const b = blocks(), html = blocksHTML(b), text = b.map(([t, x, y]) => t === "kv" ? x.map(r => r.join(" : ")).join("\n") : t === "tab" ? [x, ...y].map(r => r.join(" | ")).join("\n") : x).join("\n");
  try { await navigator.clipboard.write([new ClipboardItem({ "text/html": new Blob([html], { type: "text/html" }), "text/plain": new Blob([text], { type: "text/plain" }) })]); toast("Copied! Now paste it into Google Docs."); }
  catch { const d = el("div", { html, contenteditable: "true", style: "position:fixed;left:-9999px" }); document.body.append(d); const r = document.createRange(); r.selectNodeContents(d); const g = getSelection(); g.removeAllRanges(); g.addRange(r); document.execCommand("copy"); g.removeAllRanges(); d.remove(); toast("Copied! Now paste it into Google Docs."); }
}
const saveBtns = () => el("div.row", {}, el("button.big", { onclick: () => window.print() }, "📄 Save as PDF"), el("button.ghost", { onclick: () => { download(fileName() + ".docx", docx(blocks())); toast("The Word file is in your downloads."); } }, "📝 Word document"), el("button.ghost", { onclick: copyRich }, "📋 Copy for Google Docs"));

VIEW.results = w => {
  const T = total(), t = T.filter(tried), ok = t.filter(good1), rate = t.length ? Math.round(ok.length / t.length * 100) : 0;
  w.append(el("div.big3", {}, [[t.length ? rate + "%" : "0", t.length ? `correct: ${ok.length} of the ${t.length} exercises you did` : "No exercises yet. Start with any chapter!"], [t.filter(i => S.ex[i]?.first).length, "correct the first time"], [starCount(), "game stars"]].map(([a, b]) => el("p", {}, el("b", {}, String(a)), b))),
    sec("Chapter by chapter", "One small pane = one exercise. Click a chapter to see its parts.", "Un petit carreau = un exercice. Cliquez sur un chapitre pour voir le détail."),
    el("div.legend.tl", {}, [["ok", "correct first time"], ["ok2", "correct after another try"], ["no", "to try again"], ["seen", "answer shown"], ["", "not done yet"]].map(([c, l]) => el("span", {}, el("i.tilet", { class: c }), l))),
    el("div.chlist", {}, [...REGCH].sort((a, b) => REG[b].some(tried) - REG[a].some(tried)).map(k => {
      const ids = REG[k], d = ids.filter(tried), g = d.filter(good1); return el("details.chrow", { style: `--c:${CH[k].c}`, open: d.length > 0 }, el("summary", {}, el("b", {}, CH[k].i + " " + CH[k].n), el("span.state", {}, !d.length ? "Not started" : d.length === ids.length ? "Finished!" : "In progress"), el("span.done", {}, d.length ? `${g.length} correct out of ${d.length} done` : ""), el("span.left", {}, d.length < ids.length ? `${ids.length - d.length} left` : "")),
        el("div.parts", {}, PARTS[k].map(([n, f, p]) => { const q = p.filter(tried); return el("div.part", { class: q.length ? "" : "off" }, el("div", {}, el("b", {}, n), frs(f)), el("div.tiles", { "aria-hidden": "true" }, p.map(i => el("i.tilet", { class: cls(i), title: itemName(i) }))), el("span", {}, q.length ? `${p.filter(good1).length} / ${p.length}` : "")); })),
        el("button.ghost", { onclick: () => go(k) }, d.length && d.length < ids.length ? "Continue" : d.length ? "Open" : "Start"));
    })));
  w.append(sec("Keep your results", "Choose a format. All three have the same report.", "Trois formats, un seul et même compte rendu."), saveBtns(), el("p.mini", {}, "For the PDF, choose “Save as PDF” (Enregistrer au format PDF) in the print window."));
  w.append(sec("What did you think?", "Your opinion helps Tisha prepare the next lesson.", "Votre avis aide Tisha à préparer la prochaine leçon."), el("div.survey", {}, SURVEY.map((q, i) => { const r = el("div.row"), d = () => r.replaceChildren(...[1, 2, 3, 4, 5].map(n => el("button.star", { "aria-label": `${n} out of 5`, "aria-pressed": String((S.survey[i] || 0) >= n), onclick: () => { S.survey[i] = n; save(); d(); } }, "★"))); d(); return el("div", {}, el("div", {}, el("b", {}, q[0]), fr(q[1])), r); }), el("label", {}, "Your comments", el("textarea", { id: "svc", rows: 3, oninput: e => { S.survey.c = e.target.value; save(); } }, S.survey.c || ""))));
  /* trainer */
  const box = el("div.stack"), prev = el("div.preview"), show = () => { prev.innerHTML = blocksHTML(blocks()); };
  const importFile = async e => {
    try {
      const o = JSON.parse(await e.target.files[0].text()); if (!o.ex || !o.build || !o.f) throw 0; const n = migrate({ ...blank(), sessions: undefined, ...o }), old = S, had = Object.keys(old.ex).filter(tried).length;
      if (had) { Object.entries(old.ex).forEach(([i, a]) => { if (!n.ex[i]?.ok || a.ok) n.ex[i] = a; }); old.sessions.forEach(s => { const m = n.sessions.find(x => x.id === s.id); if (m) Object.assign(m, s, { ids: { ...m.ids, ...s.ids }, log: { ...m.log, ...s.log } }); else n.sessions.push(s); }); n.sessions.sort((a, b) => (a.date + a.start).localeCompare(b.date + b.start)); Object.assign(n.stars, old.stars); ["text", "sent", "survey", "know", "mailSt"].forEach(k => n[k] = { ...n[k], ...old[k] }); n.mail = Math.max(n.mail, old.mail); }
      n.f.name ||= old.f.name; n.tab = "results"; S = n; save(); boot(); toast("Progress restored.");
    } catch { toast("This file is not a saved Glassworks lesson."); }
  };
  const draw = () => {
    const s = picked(), st = s ? s.o : S.f.all ||= {}, inp = (l, type, v, f) => el("label", {}, l, el("input", { type, value: v, oninput: e => { f(e.target.value); save(); show(); } })), area = (k, l, rows = 4) => { const a = el("textarea", { id: "f-" + k, rows, oninput: e => { st[k] = e.target.value; save(); show(); } }); a.value = val(s, k); return el("label", {}, l, a); };
    const dur = el("b.durv"), dd = () => { if (s) dur.textContent = hFR(mins(s)); }; dd();
    box.replaceChildren(
      el("div.g2", {}, el("label", {}, "Compte rendu à afficher", el("select", { id: "pick", onchange: e => { S.pickSes = e.target.value; save(); draw(); } }, S.sessions.map(x => el("option", { value: x.id, selected: s === x }, `${sesName(x)} du ${dFR(x.date)}`)), el("option", { value: "all", selected: !s }, "Bilan de toutes les séances"))), inp("Nom de l’apprenante", "text", S.f.name, v => { S.f.name = v; })),
      s ? el("div.g2", {}, inp("Date", "date", s.date, v => { s.date = v; }), inp("Début", "time", s.start, v => { s.start = v; dd(); }), inp("Fin", "time", s.end, v => { s.end = v; dd(); drawSes(); }), el("div", {}, el("b", {}, "Durée"), el("p", {}, dur)), el("label", {}, "Type", el("select", { onchange: e => { s.live = e.target.value === "1"; save(); drawSes(); draw(); } }, el("option", { value: 1, selected: s.live }, "Séance avec Tisha"), el("option", { value: 0, selected: !s.live }, "Travail personnel")))) : el("p", {}, "Le bilan réunit toutes les séances et leur durée totale."),
      s ? el("div", {}, el("b", {}, "Règles de grammaire travaillées"), el("p.mini", {}, "Les règles pratiquées sont cochées toutes seules. Cochez aussi celles que vous avez expliquées à l’oral."), el("div.row.rulec", {}, UNITS.map(u => { const on = rulesOf(s).includes(u.id); return el("button", { "aria-pressed": String(on), onclick: () => { s.rules[u.id] = !on; save(); draw(); } }, (on ? "✓ " : "") + RULES[u.id][0]); }))) : "",
      area("work", "Activités réalisées", 5), area("notes", "Observations et progrès"), area("next", "À reprendre et travail interséance"),
      el("details.inner", {}, el("summary", {}, "Modifier l’évaluation des quatre objectifs"), OBJ.map((o, i) => el("fieldset", {}, el("legend", {}, `${i + 1}. ${o[0]}`), el("label", {}, "Résultat proposé", el("select", { onchange: e => { st["st" + i] = e.target.value; save(); show(); } }, STATUS.map(x => el("option", { selected: val(s, "st" + i) === x }, x)))), area("obs" + i, "Observations", 2)))),
      el("label.ck", {}, el("input", { type: "checkbox", id: "okd", checked: !!st.okd, onchange: e => { st.okd = e.target.checked; save(); show(); } }), "Je valide les résultats proposés pour les quatre objectifs"),
      el("div.row", {}, saveBtns(), el("button.ghost", { onclick: () => { Object.keys(st).forEach(k => delete st[k]); if (s) s.rules = {}; save(); draw(); toast("Texte automatique rétabli."); } }, "↺ Rétablir le texte automatique")),
      el("h3", {}, "Aperçu du document"), prev,
      el("details.inner", {}, el("summary", {}, "Le parcours de 20 heures"), el("ol.plan", {}, PLAN.map((x, i) => el("li", {}, x + (i ? "" : " (cette leçon)")))))); show();
  };
  const move = el("details.inner", {}, el("summary", {}, "Changer d’ordinateur ou de navigateur"), el("p", {}, "La progression reste dans ce navigateur, à cette adresse. Pour la retrouver ailleurs, enregistrez-la ici, puis reprenez-la sur l’autre page."), el("div.row", {}, el("button.ghost", { onclick: () => download(`Glassworks-progression-${today()}.json`, new Blob([JSON.stringify(S)], { type: "application/json" })) }, "Enregistrer la progression"), el("label.filebtn", {}, "Reprendre une progression", el("input", { type: "file", id: "imp", accept: ".json", onchange: importFile }))));
  w.append(el("details.suivi", { lang: "fr", open: S.suivi, ontoggle: e => { S.suivi = e.target.open; save(); } }, el("summary", {}, "Espace formatrice : suivi pédagogique rempli automatiquement"), S.sessions.length ? box : el("p", {}, "Cliquez sur « Start the session » en haut de la page au début du cours. Le suivi se remplira tout seul."), move)); if (S.sessions.length) draw();
  const rb = el("button.ghost", { onclick: () => { if (rb.dataset.sure) { const f = { name: S.f.name }; S = { ...blank(), f }; save(); boot(); go("home"); toast("Everything is new again."); } else { rb.dataset.sure = 1; rb.textContent = "Click again to erase all answers AND all session reports"; } } }, "↺ Reset the whole lesson"); w.append(el("div.next", {}, rb));
};
/* the empty table head and foot give every printed page its margins, without the browser's own date and address */
const pageTitle = document.title;
window.onbeforeprint = () => { $("#paper").innerHTML = `<table class="pg"><thead><tr><td></td></tr></thead><tbody><tr><td>${blocksHTML(blocks())}</td></tr></tbody><tfoot><tr><td></td></tr></tfoot></table>`; document.title = fileName(); };
window.onafterprint = () => { document.title = pageTitle; };

/* ---------- start ---------- */
function boot() {
  document.body.classList.toggle("nofr", !S.fr); $("#accent").value = S.accent; $("#rate").value = S.rate; $("#frBtn").setAttribute("aria-pressed", S.fr); $("#sndBtn").setAttribute("aria-pressed", S.snd); lvl($("#lvlTop")); drawSes();
  go(VIEW[S.tab] ? S.tab : "home");
}
$("#sesBtn").onclick = () => liveNow() ? endSession() : startSession();
setInterval(drawSes, 30000);
$("#home").onclick = () => go("home");
$("#accent").onchange = e => { S.accent = e.target.value; save(); say("Hello Valérie. Nice to meet you."); };
$("#rate").onchange = e => { S.rate = e.target.value; save(); };
$("#frBtn").onclick = e => { S.fr = !S.fr; save(); document.body.classList.toggle("nofr", !S.fr); e.currentTarget.setAttribute("aria-pressed", S.fr); };
$("#sndBtn").onclick = e => { S.snd = !S.snd; save(); e.currentTarget.setAttribute("aria-pressed", S.snd); tone("ding"); };
boot();
