/* ==========================================================
   La Lanterne — Le français de Greg & Susan
   script.js : data + interactivity (no external libraries)
   Voice: French from France (fr-FR) ONLY. No Canadian, no fallback.
   ========================================================== */
(function () {
  "use strict";

  /* ------------------------------------------------------------
     0. UTILITIES
  ------------------------------------------------------------ */
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const shuffle = (a) => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  // Shuffle options so the right answer is never always in the same place
  const shuffleOpts = (opts, answer) => {
    let s = shuffle(opts);
    if (opts.length > 2 && s[0] === answer && Math.random() < 0.7) s = shuffle(opts);
    return s;
  };
  const norm = (s) => String(s).toLowerCase().replace(/[’`]/g, "'").replace(/\s+/g, " ").replace(/\s*'\s*/g, "'").trim().replace(/[.!?]+$/, "");
  const noAccent = (s) => norm(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const praise = ["Bravo !", "Excellent !", "Parfait !", "Très bien !", "Super !", "C'est ça !", "Magnifique !", "Bien joué !"];
  const oops = ["Pas tout à fait…", "Presque…", "Essayez encore…", "Pas encore…"];
  const pick = (a) => a[Math.floor(Math.random() * a.length)];

  function toast(msg, ms = 3200) {
    const t = $("#toast");
    t.innerHTML = msg;
    t.classList.add("show");
    clearTimeout(toast._t);
    toast._t = setTimeout(() => t.classList.remove("show"), ms);
  }

  function confetti() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const box = document.createElement("div");
    box.className = "confetti";
    const colors = ["#E3A73B", "#C2603F", "#6F8F73", "#26402F", "#F6C661"];
    for (let i = 0; i < 70; i++) {
      const p = document.createElement("i");
      p.style.left = Math.random() * 100 + "vw";
      p.style.background = pick(colors);
      p.style.animationDelay = Math.random() * 0.6 + "s";
      box.appendChild(p);
    }
    document.body.appendChild(box);
    setTimeout(() => box.remove(), 2800);
  }

  /* ------------------------------------------------------------
     1. SPEECH — fr-FR only
  ------------------------------------------------------------ */
  const synth = window.speechSynthesis;
  let frVoices = [];
  let chosenVoice = null;

  function isFranceVoice(v) {
    const lang = (v.lang || "").replace("_", "-").toLowerCase();
    if (lang !== "fr-fr") return false;
    // Extra safety: exclude anything labelled Canadian / Québec / Belgian / Swiss
    if (/canad|qu[eé]bec|belg|suisse|swiss/i.test(v.name)) return false;
    return true;
  }

  function loadVoices() {
    if (!synth) return;
    frVoices = synth.getVoices().filter(isFranceVoice);
    // Prefer good-quality voices first
    const rank = (v) => (/google|natural|premium|enhanced|neural|online/i.test(v.name) ? 0 : 1);
    frVoices.sort((a, b) => rank(a) - rank(b));
    const sel = $("#voice-select");
    const prev = localStorage.getItem("lanterne-voice");
    sel.innerHTML = frVoices.length
      ? frVoices.map((v, i) => `<option value="${i}">${esc(v.name.replace(/\s*\(.*?\)\s*/g, " ").trim())}</option>`).join("")
      : `<option value="">Aucune voix fr-FR</option>`;
    let idx = frVoices.findIndex((v) => v.name === prev);
    if (idx < 0) idx = 0;
    sel.value = frVoices.length ? String(idx) : "";
    chosenVoice = frVoices[idx] || null;
  }

  function speak(text, rate = 0.95) {
    if (!synth) { toast("🔇 Your browser does not support speech. Try Chrome, Edge or Safari."); return; }
    if (!frVoices.length) loadVoices();
    if (!chosenVoice) {
      toast("🔇 No <b>French (France)</b> voice was found on this device, so nothing was played (no Canadian or English voice is used). On iPhone/iPad: Settings › Accessibility › Spoken Content › Voices › French (France). On Windows: Settings › Time & Language › Speech › add “Français (France)”.", 8000);
      return;
    }
    synth.cancel();
    const u = new SpeechSynthesisUtterance(text.replace(/[«»]/g, ""));
    u.voice = chosenVoice;
    u.lang = "fr-FR";
    u.rate = rate;
    u.pitch = 1;
    synth.speak(u);
  }

  const sp = (text) => `<button class="speak" type="button" data-say="${esc(text)}" title="Écouter" aria-label="Écouter">🔊</button>`;
  const spSlow = (text) => `<button class="speak slow" type="button" data-say="${esc(text)}" data-rate="0.7" title="Lentement" aria-label="Écouter lentement">🐢</button>`;
  const spBoth = (t) => sp(t) + spSlow(t);

  /* ------------------------------------------------------------
     2. PROGRESS (all exercise items, session based)
  ------------------------------------------------------------ */
  const progress = {}; // exId -> {total, answered:Set, firstTry:Map}
  function regEx(id, total) { progress[id] = { total, answered: new Set(), first: new Map() }; updateProgress(); }
  function record(id, key, firstCorrect) {
    const p = progress[id]; if (!p) return;
    if (!p.first.has(key)) p.first.set(key, !!firstCorrect);
  }
  function answered(id, key) { const p = progress[id]; if (!p) return; p.answered.add(key); updateProgress(); }
  function exScore(id) { const p = progress[id]; let s = 0; p.first.forEach((v, k) => { if (v && p.answered.has(k)) s++; }); return s; }
  function updateProgress() {
    let tot = 0, done = 0;
    Object.values(progress).forEach((p) => { tot += p.total; done += p.answered.size; });
    const pct = tot ? Math.round((done / tot) * 100) : 0;
    $("#progress-fill").style.width = pct + "%";
    $("#progress-text").textContent = pct + " %";
  }

  /* ------------------------------------------------------------
     3. DATA
  ------------------------------------------------------------ */

  // ---- 3.1 The letter -----------------------------------------
  const LETTER_EN = [
    "Dear Greg and Susan,",
    "Before you begin this little French adventure, I wanted to take a moment to tell you what is in my heart.",
    "Greg, look at the photo of the two of us with my little tricycle. That is exactly who you have always been for me: the one right beside me, holding on, helping me move forward and making me feel safe. You have been a true father figure to me, and words cannot say how much that has shaped my life. I love you so much, and I cherish you more than I can say.",
    "Susan, thank you for your kindness, your warmth and your support all these years. I love you and I cherish you both. Your help, your patience and your faith in me mean the world to me, truly.",
    "I am so proud of you both. What you have built together with the whole Friends Center for Children team is extraordinary: rent-free homes for the teachers who care for our youngest children, an old movie theater turned into a place where babies and toddlers can grow, homes designed and built with Yale architecture students, an award at Harvard, and now a model that others are copying. You saw a problem that most people walk past, and you answered it with care, with courage and with very practical hope. That is exactly the kind of work that changes lives.",
    "So I made this lesson especially for you, so that you can tell your story in French too. Everything in it was made with you in mind: your words, your village, your values. Take your time, play the games, record yourselves, and have fun.",
    "I wish you a very happy holiday season surrounded by your family, full of warmth, laughter and good food, and a new year full of health and lit windows.",
    "With all my love and gratitude,"
  ];
  const LETTER_PS = {
    en: "P.S. The little girl on the tricycle still remembers who was holding on. Merci pour tout.",
    fr: "P.-S. La petite fille sur le tricycle se souvient toujours de qui la tenait. Merci pour tout."
  };
  const LETTER_FR = [
    "Chers Greg et Susan,",
    "Avant de commencer cette petite aventure en français, je voulais prendre un moment pour vous dire ce que j'ai sur le cœur.",
    "Greg, regarde la photo de nous deux avec mon petit tricycle. C'est exactement ce que tu as toujours été pour moi : celui qui est juste à côté de moi, qui me tient, qui m'aide à avancer et qui me rassure. Tu as été une véritable figure paternelle pour moi, et les mots ne suffisent pas pour dire à quel point cela a marqué ma vie. Je t'aime énormément, et je te chéris plus que je ne saurais le dire.",
    "Susan, merci pour ta gentillesse, ta chaleur et ton soutien pendant toutes ces années. Je vous aime et je vous chéris tous les deux. Votre aide, votre patience et votre confiance en moi comptent énormément pour moi, vraiment.",
    "Je suis si fière de vous deux. Ce que vous avez construit avec toute l'équipe du Friends Center for Children est extraordinaire : des maisons sans loyer pour les enseignants qui prennent soin de nos plus jeunes enfants, un ancien cinéma transformé en lieu où les bébés et les tout-petits peuvent grandir, des maisons conçues et construites avec les étudiants en architecture de Yale, un prix à Harvard, et maintenant un modèle que d'autres reproduisent. Vous avez vu un problème devant lequel la plupart des gens passent sans s'arrêter, et vous y avez répondu avec soin, avec courage et avec un espoir très concret. C'est exactement le genre de travail qui change des vies.",
    "Alors j'ai créé cette leçon spécialement pour vous, pour que vous puissiez raconter votre histoire en français, vous aussi. Tout ce qu'elle contient a été pensé pour vous : vos mots, votre village, vos valeurs. Prenez votre temps, jouez, enregistrez-vous et amusez-vous bien.",
    "Je vous souhaite de très belles fêtes de fin d'année, entourés de votre famille, avec de la chaleur, des rires et de bons repas, et une nouvelle année pleine de santé et de fenêtres allumées.",
    "Avec toute mon affection et toute ma reconnaissance,"
  ];

  // ---- 3.2 Story ------------------------------------------------
  const STORY = [
    { fr: "Nous habitons dans le Connecticut, aux États-Unis. Nous sommes très engagés auprès du Friends Center for Children, une association à but non lucratif de New Haven.", en: "We live in Connecticut, in the United States. We are very involved with Friends Center for Children, a nonprofit organization in New Haven." },
    { fr: "Le centre accueille des enfants de trois mois à cinq ans, toute l'année. Ses valeurs sont les valeurs quakers : la simplicité, la paix, l'égalité et la communauté.", en: "The center welcomes children from three months to five years old, all year round. Its values are Quaker values: simplicity, peace, equality and community." },
    { fr: "Il y a un grand problème : les éducateurs de jeunes enfants ne gagnent pas assez d'argent, et les loyers sont très chers.", en: "There is a big problem: early childhood educators do not earn enough money, and rents are very expensive." },
    { fr: "Alors, le centre a eu une idée innovante : offrir un logement sans loyer aux enseignants. Grâce à ce logement, un enseignant économise environ 23 000 dollars par an.", en: "So the center had an innovative idea: offering rent-free housing to teachers. Thanks to this housing, a teacher saves about $23,000 a year." },
    { fr: "Les maisons sont conçues et construites par des étudiants en architecture de l'université Yale. Aujourd'hui, il y a un petit village de cinq maisons. Une des maisons s'appelle « la lanterne ».", en: "The houses are designed and built by Yale architecture students. Today there is a little village of five houses. One of the houses is called “the lantern”." },
    { fr: "Le centre a aussi transformé un ancien cinéma en un grand campus pour les bébés et les tout-petits.", en: "The center also turned a former movie theater into a large campus for babies and toddlers." },
    { fr: "En 2024, notre initiative a gagné le prix du public à un concours de la Harvard Graduate School of Education. Et maintenant, une association de Boston reproduit notre modèle !", en: "In 2024, our initiative won the audience (people's choice) award at a Harvard Graduate School of Education competition. And now a Boston nonprofit is replicating our model!" },
    { fr: "Pour nous, le soin est une infrastructure. Quand on prend soin des enseignants, ils peuvent mieux prendre soin des enfants. Nous sommes très fiers !", en: "For us, care is infrastructure. When you take care of teachers, they can take better care of children. We are very proud!" }
  ];
  const FACTS = [
    { n: "3 mois – 5 ans", fr: "l'âge des enfants accueillis", en: "ages of the children" },
    { n: "≈ 23 000 $", fr: "économisés par an et par enseignant", en: "saved per teacher per year" },
    { n: "5", fr: "maisons dans le village", en: "houses in the village" },
    { n: "80", fr: "bébés et tout-petits sur le campus de Flint Street", en: "infants & toddlers at the Flint Street campus" },
    { n: "2024", fr: "prix du public à Harvard", en: "audience award at Harvard" },
    { n: "26 400", fr: "membres de la coalition Child Care for CT", en: "members of Child Care for CT" }
  ];
  const PRESS = [
    { fr: "Le New York Times a écrit un article sur le logement des enseignants.", en: "The New York Times wrote an article about the teacher housing." },
    { fr: "CBS News a fait un reportage sur notre initiative.", en: "CBS News did a TV report on our initiative." },
    { fr: "Le Christian Science Monitor a parlé de nous aussi.", en: "The Christian Science Monitor talked about us too." },
    { fr: "La télévision locale a parlé du cinéma transformé en centre pour enfants.", en: "Local TV talked about the movie theater turned into a children's center." },
    { fr: "À Yale, des architectes ont organisé un colloque sur le soin et la ville.", en: "At Yale, architects held a symposium about care and the city." }
  ];

  // ---- 3.3 Vocabulary -------------------------------------------
  // g: m = masculine, f = feminine, v = verb/expression, a = adjective/other
  const CATS = [
    { id: "enfance", label: "🧸 L'enfance et l'éducation", en: "Childhood & education" },
    { id: "logement", label: "🏡 Le logement et l'architecture", en: "Housing & architecture" },
    { id: "soin", label: "🤝 Le soin et la communauté", en: "Care & community" },
    { id: "engagement", label: "📣 L'engagement et l'action", en: "Advocacy & action" },
    { id: "fierte", label: "🏆 La fierté et les récompenses", en: "Pride & awards" },
    { id: "fetes", label: "🎄 Les fêtes et la famille", en: "Holidays & family" }
  ];
  const VOCAB = [
    // enfance
    { c: "enfance", i: "🧒", fr: "un enfant", en: "a child", g: "m", ex: "Le centre accueille des enfants de trois mois à cinq ans.", exen: "The center welcomes children aged three months to five years." },
    { c: "enfance", i: "👶", fr: "un bébé", en: "a baby", g: "m", ex: "Les bébés ont besoin de beaucoup de soin.", exen: "Babies need a lot of care." },
    { c: "enfance", i: "🚼", fr: "un tout-petit", en: "a toddler", g: "m", ex: "Les tout-petits jouent dans le jardin.", exen: "The toddlers play in the garden." },
    { c: "enfance", i: "🏫", fr: "la crèche", en: "the daycare (0–3 years)", g: "f", ex: "En France, la crèche accueille les enfants de moins de trois ans.", exen: "In France, the crèche takes children under three." },
    { c: "enfance", i: "🧺", fr: "la garde d'enfants", en: "child care", g: "f", ex: "La garde d'enfants coûte très cher.", exen: "Child care is very expensive." },
    { c: "enfance", i: "🎨", fr: "l'école maternelle", en: "preschool / nursery school", g: "f", ex: "À trois ans, les enfants français vont à l'école maternelle.", exen: "At three, French children go to école maternelle." },
    { c: "enfance", i: "👩‍🏫", fr: "un éducateur / une éducatrice de jeunes enfants", en: "an early childhood educator", g: "m", ex: "Les éducatrices de jeunes enfants font un travail essentiel.", exen: "Early childhood educators do essential work." },
    { c: "enfance", i: "🧑‍🏫", fr: "un enseignant / une enseignante", en: "a teacher", g: "m", ex: "Les enseignants habitent dans le village.", exen: "The teachers live in the village." },
    { c: "enfance", i: "👥", fr: "le personnel", en: "the staff", g: "m", ex: "Le personnel du centre est formidable.", exen: "The center's staff is wonderful." },
    { c: "enfance", i: "👨‍👩‍👧", fr: "une famille", en: "a family", g: "f", ex: "Nous aidons les familles de New Haven.", exen: "We help New Haven families." },
    { c: "enfance", i: "📘", fr: "le programme pédagogique", en: "the curriculum", g: "m", ex: "Le programme pédagogique est centré sur l'enfant.", exen: "The curriculum is child-centered." },
    { c: "enfance", i: "💶", fr: "les frais de garde", en: "child care fees", g: "m", ex: "Les frais de garde sont calculés selon les revenus.", exen: "Fees are calculated according to income (sliding scale)." },
    // logement
    { c: "logement", i: "🏠", fr: "un logement", en: "housing / a home", g: "m", ex: "Le centre offre un logement aux enseignants.", exen: "The center offers housing to teachers." },
    { c: "logement", i: "🏡", fr: "une maison", en: "a house", g: "f", ex: "Chaque maison a deux appartements.", exen: "Each house has two apartments." },
    { c: "logement", i: "🔑", fr: "un loyer", en: "rent", g: "m", ex: "Les enseignants ne paient pas de loyer.", exen: "The teachers don't pay rent." },
    { c: "logement", i: "🆓", fr: "sans loyer / gratuit", en: "rent-free / free", g: "a", ex: "C'est un logement sans loyer.", exen: "It's rent-free housing." },
    { c: "logement", i: "🏘️", fr: "un village", en: "a village", g: "m", ex: "Le village compte cinq maisons.", exen: "The village has five houses." },
    { c: "logement", i: "📐", fr: "un étudiant en architecture", en: "an architecture student", g: "m", ex: "Des étudiants en architecture de Yale construisent les maisons.", exen: "Yale architecture students build the houses." },
    { c: "logement", i: "🔨", fr: "construire", en: "to build", g: "v", ex: "Les étudiants construisent une maison chaque année.", exen: "The students build a house every year." },
    { c: "logement", i: "✏️", fr: "concevoir", en: "to design", g: "v", ex: "Ils conçoivent les plans de la maison.", exen: "They design the plans of the house." },
    { c: "logement", i: "🚧", fr: "un chantier", en: "a building site", g: "m", ex: "Le chantier commence au printemps.", exen: "The building site starts in spring." },
    { c: "logement", i: "🎬", fr: "un ancien cinéma", en: "a former movie theater", g: "m", ex: "Le campus est dans un ancien cinéma.", exen: "The campus is in a former movie theater." },
    { c: "logement", i: "🏮", fr: "une lanterne", en: "a lantern", g: "f", ex: "Les étudiants ont appelé la maison « la lanterne ».", exen: "The students called the house “the lantern”." },
    { c: "logement", i: "🗺️", fr: "un quartier", en: "a neighborhood", g: "m", ex: "C'est un quartier calme et vert.", exen: "It's a quiet, green neighborhood." },
    // soin
    { c: "soin", i: "💛", fr: "le soin", en: "care", g: "m", ex: "Le soin est une infrastructure.", exen: "Care is infrastructure." },
    { c: "soin", i: "🫶", fr: "prendre soin de", en: "to take care of", g: "v", ex: "Les enseignants prennent soin des enfants.", exen: "Teachers take care of the children." },
    { c: "soin", i: "🌍", fr: "la communauté", en: "the community", g: "f", ex: "Le centre est au cœur de la communauté.", exen: "The center is at the heart of the community." },
    { c: "soin", i: "🤲", fr: "la confiance", en: "trust", g: "f", ex: "Les familles ont confiance en nous.", exen: "Families trust us." },
    { c: "soin", i: "⚖️", fr: "l'équité", en: "equity / fairness", g: "f", ex: "L'équité est une de nos valeurs.", exen: "Equity is one of our values." },
    { c: "soin", i: "🕊️", fr: "les valeurs quakers", en: "Quaker values", g: "f", ex: "Les valeurs quakers guident notre travail.", exen: "Quaker values guide our work." },
    { c: "soin", i: "🌱", fr: "le bien-être", en: "well-being", g: "m", ex: "Le bien-être des enseignants est important.", exen: "Teachers' well-being is important." },
    { c: "soin", i: "🙋", fr: "aider", en: "to help", g: "v", ex: "Nous aidons les familles.", exen: "We help families." },
    { c: "soin", i: "🤝", fr: "soutenir", en: "to support", g: "v", ex: "Nous soutenons les enseignants.", exen: "We support teachers." },
    { c: "soin", i: "🚪", fr: "accueillir", en: "to welcome / to take in", g: "v", ex: "Nous accueillons tous les enfants.", exen: "We welcome all children." },
    // engagement
    { c: "engagement", i: "🏛️", fr: "une association à but non lucratif", en: "a nonprofit organization", g: "f", ex: "Le Friends Center est une association à but non lucratif.", exen: "Friends Center is a nonprofit." },
    { c: "engagement", i: "🍷", fr: "une collecte de fonds", en: "a fundraiser", g: "f", ex: "Nous sommes invités à une collecte de fonds à Greenwich.", exen: "We are invited to a fundraiser in Greenwich." },
    { c: "engagement", i: "🎁", fr: "un donateur / une donatrice", en: "a donor", g: "m", ex: "Les donateurs rendent ce projet possible.", exen: "Donors make this project possible." },
    { c: "engagement", i: "🙌", fr: "un / une bénévole", en: "a volunteer", g: "m", ex: "Je suis bénévole depuis des années.", exen: "I have been a volunteer for years." },
    { c: "engagement", i: "📋", fr: "le conseil d'administration", en: "the board of directors", g: "m", ex: "Le conseil d'administration se réunit chaque mois.", exen: "The board meets every month." },
    { c: "engagement", i: "💵", fr: "un salaire", en: "a salary", g: "m", ex: "Les salaires des éducateurs sont trop bas.", exen: "Educators' salaries are too low." },
    { c: "engagement", i: "🔗", fr: "une coalition", en: "a coalition", g: "f", ex: "La coalition compte plus de 26 400 membres.", exen: "The coalition has more than 26,400 members." },
    { c: "engagement", i: "📣", fr: "défendre une cause", en: "to advocate for a cause", g: "v", ex: "Nous défendons la cause des jeunes enfants.", exen: "We advocate for young children." },
    { c: "engagement", i: "🏛", fr: "une politique publique", en: "a public policy", g: "f", ex: "Il faut changer les politiques publiques.", exen: "Public policies must change." },
    { c: "engagement", i: "🤝", fr: "un partenariat", en: "a partnership", g: "m", ex: "Nous avons un partenariat avec l'université Yale.", exen: "We have a partnership with Yale University." },
    // fierte
    { c: "fierte", i: "🏆", fr: "un prix", en: "an award / a prize", g: "m", ex: "Notre initiative a gagné un prix.", exen: "Our initiative won an award." },
    { c: "fierte", i: "🗳️", fr: "le prix du public", en: "the people's choice award", g: "m", ex: "Nous avons gagné le prix du public à Harvard.", exen: "We won the people's choice award at Harvard." },
    { c: "fierte", i: "🥇", fr: "gagner", en: "to win / to earn", g: "v", ex: "Nous avons gagné en 2024.", exen: "We won in 2024." },
    { c: "fierte", i: "🎯", fr: "un concours", en: "a competition", g: "m", ex: "C'est un concours pour l'innovation en éducation.", exen: "It's a competition for innovation in education." },
    { c: "fierte", i: "💡", fr: "une initiative", en: "an initiative", g: "f", ex: "C'est une initiative unique.", exen: "It's a unique initiative." },
    { c: "fierte", i: "🚀", fr: "innovant / innovante", en: "innovative", g: "a", ex: "C'est un modèle innovant.", exen: "It's an innovative model." },
    { c: "fierte", i: "🔁", fr: "reproduire un modèle", en: "to replicate a model", g: "v", ex: "Une association de Boston reproduit notre modèle.", exen: "A Boston nonprofit is replicating our model." },
    { c: "fierte", i: "😊", fr: "fier / fière de", en: "proud of", g: "a", ex: "Nous sommes très fiers de notre équipe.", exen: "We are very proud of our team." },
    { c: "fierte", i: "📰", fr: "un article de presse", en: "a press article", g: "m", ex: "Le New York Times a publié un article.", exen: "The New York Times published an article." },
    { c: "fierte", i: "📺", fr: "un reportage", en: "a TV / news report", g: "m", ex: "CBS a fait un reportage sur nous.", exen: "CBS did a report about us." },
    // fetes
    { c: "fetes", i: "✨", fr: "Joyeuses fêtes !", en: "Happy holidays!", g: "v", ex: "Joyeuses fêtes à toute la famille !", exen: "Happy holidays to the whole family!" },
    { c: "fetes", i: "🎄", fr: "Joyeux Noël !", en: "Merry Christmas!", g: "v", ex: "Joyeux Noël et à bientôt !", exen: "Merry Christmas and see you soon!" },
    { c: "fetes", i: "🥂", fr: "Bonne année !", en: "Happy New Year!", g: "v", ex: "Bonne année et bonne santé !", exen: "Happy New Year and good health!" },
    { c: "fetes", i: "❄️", fr: "les vacances d'hiver", en: "the winter holidays", g: "f", ex: "Pendant les vacances d'hiver, nous voyons nos petits-enfants.", exen: "During the winter holidays, we see our grandchildren." },
    { c: "fetes", i: "🏠", fr: "se réunir en famille", en: "to get together as a family", g: "v", ex: "À Noël, nous nous réunissons en famille.", exen: "At Christmas, we get together as a family." },
    { c: "fetes", i: "🎁", fr: "un cadeau", en: "a gift", g: "m", ex: "Cette leçon est un petit cadeau.", exen: "This lesson is a little gift." },
    { c: "fetes", i: "🙏", fr: "la reconnaissance", en: "gratitude", g: "f", ex: "Je vous écris avec beaucoup de reconnaissance.", exen: "I'm writing to you with great gratitude." },
    { c: "fetes", i: "💖", fr: "merci du fond du cœur", en: "thank you from the bottom of my heart", g: "v", ex: "Merci du fond du cœur pour votre aide.", exen: "Thank you from the bottom of my heart for your help." }
  ];

  // ---- 3.4 Useful phrases ---------------------------------------
  const PHRASES = {
    "👋 Se présenter (Introducing yourself)": [
      ["Bonjour, je m'appelle Greg.", "Hello, my name is Greg."],
      ["Bonjour, je m'appelle Susan.", "Hello, my name is Susan."],
      ["Je vous présente ma femme, Susan.", "Let me introduce my wife, Susan."],
      ["Je vous présente mon mari, Greg.", "Let me introduce my husband, Greg."],
      ["Nous habitons dans le Connecticut.", "We live in Connecticut."],
      ["Nous sommes mariés depuis de nombreuses années.", "We have been married for many years."],
      ["Enchanté ! / Enchantée !", "Nice to meet you! (man / woman)"]
    ],
    "🏡 Expliquer votre travail (Explaining your work)": [
      ["Nous travaillons avec le Friends Center for Children.", "We work with Friends Center for Children."],
      ["C'est une association à but non lucratif à New Haven.", "It's a nonprofit in New Haven."],
      ["Le centre accueille des enfants de trois mois à cinq ans.", "The center takes children from three months to five years."],
      ["Nous offrons un logement sans loyer aux enseignants.", "We offer rent-free housing to teachers."],
      ["Les maisons sont construites par des étudiants de Yale.", "The houses are built by Yale students."],
      ["Le campus est installé dans un ancien cinéma.", "The campus is set in a former movie theater."]
    ],
    "💡 Expliquer pourquoi (Explaining why)": [
      ["Les éducateurs ne gagnent pas assez d'argent.", "Educators don't earn enough money."],
      ["Les loyers sont trop chers.", "Rents are too expensive."],
      ["Parce que les enseignants méritent de vivre dignement.", "Because teachers deserve to live with dignity."],
      ["Pour garder les meilleurs enseignants.", "To keep the best teachers."],
      ["Grâce au logement, ils économisent environ 23 000 dollars par an.", "Thanks to the housing, they save about $23,000 a year."],
      ["Quand on prend soin des enseignants, ils prennent mieux soin des enfants.", "When you care for teachers, they take better care of children."]
    ],
    "🏆 Parler de vos succès (Talking about your success)": [
      ["Nous avons gagné le prix du public à Harvard.", "We won the people's choice award at Harvard."],
      ["Une association de Boston reproduit notre modèle.", "A Boston nonprofit is replicating our model."],
      ["On a parlé de nous dans le New York Times.", "We were written about in the New York Times."],
      ["Nous sommes très fiers de toute l'équipe.", "We are very proud of the whole team."],
      ["C'est le premier village de ce type aux États-Unis.", "It's the first village of its kind in the United States."]
    ],
    "💬 Réagir et discuter (Reacting in conversation)": [
      ["C'est une excellente question.", "That's an excellent question."],
      ["Je suis tout à fait d'accord.", "I completely agree."],
      ["Pouvez-vous répéter, s'il vous plaît ?", "Can you repeat, please?"],
      ["Pouvez-vous parler plus lentement ?", "Can you speak more slowly?"],
      ["Comment dit-on « fundraiser » en français ?", "How do you say “fundraiser” in French?"],
      ["Si vous voulez, je peux vous envoyer le lien.", "If you like, I can send you the link."]
    ],
    "🎄 Les fêtes (The holidays)": [
      ["Joyeuses fêtes à vous et à votre famille !", "Happy holidays to you and your family!"],
      ["Joyeux Noël et bonne année !", "Merry Christmas and Happy New Year!"],
      ["Je vous souhaite une très belle année 2027.", "I wish you a wonderful 2027."],
      ["Merci du fond du cœur.", "Thank you from the bottom of my heart."],
      ["Vous comptez beaucoup pour moi.", "You mean a lot to me."],
      ["Nous passons les fêtes en famille.", "We're spending the holidays with family."]
    ]
  };

  // ---- 3.5 Grammar rules ----------------------------------------
  const RULES = [
    {
      id: "r-genre", exs: ["ex-articles", "ex-unune", "ex-contractions"], icon: "🔤", title: "1. Le genre et les articles",
      en: "Every French noun is masculine or feminine. The article tells you which.",
      body: `
      <p>En français, chaque nom est <b>masculin</b> ou <b>féminin</b>. Apprenez toujours le mot <b>avec</b> son article.</p>
      <p class="en">Always learn a noun together with its article: that is the only reliable way to remember its gender.</p>
      <div class="table-scroll"><table class="gt">
        <tr><th></th><th>Masculin</th><th>Féminin</th><th>Devant une voyelle / h muet</th><th>Pluriel</th></tr>
        <tr><td><b>Défini</b> <small class="en">(the)</small></td><td>le loyer</td><td>la maison</td><td>l'enfant, l'initiative</td><td>les familles</td></tr>
        <tr><td><b>Indéfini</b> <small class="en">(a / some)</small></td><td>un village</td><td>une crèche</td><td>un enfant, une association</td><td>des maisons</td></tr>
      </table></div>
      <div class="tip">💡 <b>Le / la → l'</b> devant une voyelle ou un h muet : <span class="hl">l'</span>enfant, <span class="hl">l'</span>équipe, <span class="hl">l'</span>hiver. <span class="en">Le and la shorten to l' before a vowel sound.</span></div>
      <h4>Les contractions avec à et de</h4>
      <div class="table-scroll"><table class="gt">
        <tr><th>à + article</th><th>Exemple</th><th>de + article</th><th>Exemple</th></tr>
        <tr><td>à + le = <b>au</b></td><td>Nous allons <span class="hl">au</span> centre.</td><td>de + le = <b>du</b></td><td>le prix <span class="hl">du</span> public</td></tr>
        <tr><td>à + la = <b>à la</b></td><td>Elle va <span class="hl">à la</span> crèche.</td><td>de + la = <b>de la</b></td><td>le cœur <span class="hl">de la</span> ville</td></tr>
        <tr><td>à + l' = <b>à l'</b></td><td>Nous allons <span class="hl">à l'</span>université.</td><td>de + l' = <b>de l'</b></td><td>le succès <span class="hl">de l'</span>initiative</td></tr>
        <tr><td>à + les = <b>aux</b></td><td>Nous offrons un logement <span class="hl">aux</span> enseignants.</td><td>de + les = <b>des</b></td><td>le salaire <span class="hl">des</span> éducateurs</td></tr>
      </table></div>
      <div class="warn">⚠️ Les terminaisons aident : <b>-tion, -té, -ure, -ence</b> sont souvent féminines (l'initiative, la communauté, l'architecture, la confiance). <b>-ment, -age, -eau</b> sont souvent masculines (le logement, le village, le bureau). <span class="en">Endings give clues, but always check.</span></div>`,
      ex: ["Le loyer est trop cher.", "Nous offrons un logement aux enseignants.", "Nous avons gagné le prix du public."]
    },
    {
      id: "r-present", exs: ["ex-nous", "ex-present"], icon: "⏱️", title: "2. Le présent : ce que vous faites",
      en: "The present tense describes what you do now, regularly, or in general.",
      body: `
      <p>On utilise le présent pour parler de ce qu'on fait <b>maintenant</b> ou <b>en général</b>. En anglais, « we help » et « we are helping » = <b>nous aidons</b>.</p>
      <p class="en">French has one present tense for both “we help” and “we are helping”.</p>
      <h4>Les pronoms sujets</h4>
      <div class="table-scroll"><table class="gt">
        <tr><th>je (j')</th><th>tu</th><th>il / elle / on</th><th>nous</th><th>vous</th><th>ils / elles</th></tr>
        <tr><td class="en-inline">I</td><td>you (friend)</td><td>he / she / we (informal)</td><td>we</td><td>you (polite or plural)</td><td>they</td></tr>
      </table></div>
      <div class="tip">💡 <b>On</b> = « nous » à l'oral. <i>On habite dans le Connecticut</i> = <i>Nous habitons dans le Connecticut</i>. Le verbe est comme avec <b>il/elle</b>. <span class="en">“On” is the everyday spoken “we”.</span></div>
      <h4>Les verbes en -ER (90 % des verbes !)</h4>
      <p>Enlevez <b>-er</b> et ajoutez : <b>-e, -es, -e, -ons, -ez, -ent</b>.</p>
      <div class="table-scroll"><table class="gt">
        <tr><th>travailler</th><th>aider</th><th>habiter</th></tr>
        <tr><td>je travaill<b>e</b></td><td>j'aid<b>e</b></td><td>j'habit<b>e</b></td></tr>
        <tr><td>tu travaill<b>es</b></td><td>tu aid<b>es</b></td><td>tu habit<b>es</b></td></tr>
        <tr><td>il / elle travaill<b>e</b></td><td>il / elle aid<b>e</b></td><td>il / elle habit<b>e</b></td></tr>
        <tr><td>nous travaill<b>ons</b></td><td>nous aid<b>ons</b></td><td>nous habit<b>ons</b></td></tr>
        <tr><td>vous travaill<b>ez</b></td><td>vous aid<b>ez</b></td><td>vous habit<b>ez</b></td></tr>
        <tr><td>ils / elles travaill<b>ent</b></td><td>ils / elles aid<b>ent</b></td><td>ils / elles habit<b>ent</b></td></tr>
      </table></div>
      <div class="warn">⚠️ <b>-ent</b> ne se prononce pas ! <i>ils travaillent</i> sonne comme <i>il travaille</i>. <span class="en">The -ent ending is silent.</span></div>
      <h4>Les verbes irréguliers essentiels</h4>
      <div class="table-scroll"><table class="gt">
        <tr><th>être (to be)</th><th>avoir (to have)</th><th>faire (to do/make)</th><th>aller (to go)</th><th>construire (to build)</th><th>soutenir (to support)</th></tr>
        <tr><td>je suis</td><td>j'ai</td><td>je fais</td><td>je vais</td><td>je construis</td><td>je soutiens</td></tr>
        <tr><td>tu es</td><td>tu as</td><td>tu fais</td><td>tu vas</td><td>tu construis</td><td>tu soutiens</td></tr>
        <tr><td>il / elle est</td><td>il / elle a</td><td>il / elle fait</td><td>il / elle va</td><td>il / elle construit</td><td>il / elle soutient</td></tr>
        <tr><td><b>nous sommes</b></td><td><b>nous avons</b></td><td><b>nous faisons</b></td><td><b>nous allons</b></td><td><b>nous construisons</b></td><td><b>nous soutenons</b></td></tr>
        <tr><td>vous êtes</td><td>vous avez</td><td>vous faites</td><td>vous allez</td><td>vous construisez</td><td>vous soutenez</td></tr>
        <tr><td>ils / elles sont</td><td>ils / elles ont</td><td>ils / elles font</td><td>ils / elles vont</td><td>ils / elles construisent</td><td>ils / elles soutiennent</td></tr>
      </table></div>
      <div class="why">⭐ <b>Pour vous deux, la forme la plus utile est « nous » :</b> nous sommes, nous avons, nous aidons, nous soutenons, nous construisons. <span class="en">As a couple, the “nous” form is the one you'll use most.</span></div>
      <div class="tip">💡 <b>accueillir</b> (to welcome) se conjugue comme un verbe en -er au singulier : j'accueill<b>e</b>, il accueill<b>e</b>, nous accueill<b>ons</b>.</div>`,
      ex: ["Nous habitons dans le Connecticut.", "Nous soutenons les enseignants.", "Le centre accueille des enfants de trois mois à cinq ans."]
    },
    {
      id: "r-adj", exs: ["ex-adj"], icon: "🎨", title: "3. Les adjectifs : accord et place",
      en: "Adjectives agree with the noun (masculine/feminine, singular/plural) and usually come after it.",
      body: `
      <p>L'adjectif <b>s'accorde</b> avec le nom : féminin <b>+e</b>, pluriel <b>+s</b>.</p>
      <div class="table-scroll"><table class="gt">
        <tr><th></th><th>Masculin</th><th>Féminin</th><th>Masc. pluriel</th><th>Fém. pluriel</th></tr>
        <tr><td>régulier</td><td>innovant</td><td>innovant<b>e</b></td><td>innovant<b>s</b></td><td>innovant<b>es</b></td></tr>
        <tr><td>-e final</td><td>solidaire</td><td>solidaire</td><td>solidaire<b>s</b></td><td>solidaire<b>s</b></td></tr>
        <tr><td>-er → -ère</td><td>fier</td><td>fi<b>ère</b></td><td>fiers</td><td>fières</td></tr>
        <tr><td>-eux → -euse</td><td>heureux</td><td>heur<b>euse</b></td><td>heureux</td><td>heureuses</td></tr>
        <tr><td>irrégulier</td><td>beau (bel*)</td><td><b>belle</b></td><td>beaux</td><td>belles</td></tr>
        <tr><td>irrégulier</td><td>nouveau (nouvel*)</td><td><b>nouvelle</b></td><td>nouveaux</td><td>nouvelles</td></tr>
      </table></div>
      <p><small>* <b>bel</b>, <b>nouvel</b> devant un nom masculin qui commence par une voyelle : un <b>nouvel</b> immeuble, un <b>bel</b> hommage.</small></p>
      <div class="why">⭐ <b>Greg est fier. Susan est fière. Greg et Susan sont fiers.</b> (masculin + féminin = masculin pluriel) <span class="en">A mixed group takes the masculine plural.</span></div>
      <h4>La place de l'adjectif</h4>
      <p>En général, l'adjectif est <b>après</b> le nom : une initiative <b>innovante</b>, un modèle <b>unique</b>.</p>
      <p>Exception « <b>BAGS</b> » : <b>B</b>eauté, <b>Â</b>ge, <b>G</b>oodness (bon / mauvais), <b>S</b>ize (grand / petit) → <b>avant</b> le nom : une <b>belle</b> maison, un <b>nouveau</b> campus, un <b>bon</b> salaire, un <b>petit</b> village.</p>
      <p class="en">Most adjectives go after the noun. Beauty, Age, Goodness and Size adjectives go before.</p>`,
      ex: ["Susan est très fière de l'équipe.", "C'est une initiative innovante.", "Le centre a un nouveau campus."]
    },
    {
      id: "r-poss", exs: ["ex-poss"], icon: "🔑", title: "4. Les possessifs : notre projet, leur maison",
      en: "Possessives agree with the THING owned, not with the owner.",
      body: `
      <div class="table-scroll"><table class="gt">
        <tr><th>Possesseur</th><th>Masc. singulier</th><th>Fém. singulier</th><th>Pluriel</th></tr>
        <tr><td>je <small class="en">(my)</small></td><td>mon</td><td>ma</td><td>mes</td></tr>
        <tr><td>tu <small class="en">(your)</small></td><td>ton</td><td>ta</td><td>tes</td></tr>
        <tr><td>il / elle <small class="en">(his / her)</small></td><td>son</td><td>sa</td><td>ses</td></tr>
        <tr><td>nous <small class="en">(our)</small></td><td colspan="2"><b>notre</b></td><td><b>nos</b></td></tr>
        <tr><td>vous <small class="en">(your)</small></td><td colspan="2">votre</td><td>vos</td></tr>
        <tr><td>ils / elles <small class="en">(their)</small></td><td colspan="2">leur</td><td>leurs</td></tr>
      </table></div>
      <div class="warn">⚠️ <b>son / sa / ses</b> = his <b>ou</b> her ! Le choix dépend de l'objet, pas de la personne : <br>Greg parle de <b>sa</b> femme (femme = féminin). Susan parle de <b>son</b> mari (mari = masculin).<span class="en">“Son/sa” agree with the thing owned. “Sa femme” is “his wife”; “son mari” is “her husband”.</span></div>
      <div class="tip">💡 Devant une voyelle, on utilise <b>mon / ton / son</b> même au féminin : <b>son</b> association, <b>mon</b> équipe. <span class="en">Use mon/ton/son before a vowel, even for feminine nouns, for a smoother sound.</span></div>`,
      ex: ["Notre projet est innovant.", "Nos maisons sont belles.", "Les enseignants adorent leur logement.", "Greg présente son association."]
    },
    {
      id: "r-neg", exs: ["ex-neg"], icon: "🚫", title: "5. La négation : ne… pas",
      en: "The negative wraps around the conjugated verb: ne + verb + pas.",
      body: `
      <p>La négation <b>entoure</b> le verbe conjugué : <b>ne</b> + verbe + <b>pas</b>.</p>
      <div class="ex-line">Les enseignants <span class="hl">ne</span> paient <span class="hl">pas</span> de loyer.</div>
      <div class="tip">💡 <b>ne → n'</b> devant une voyelle : Ce <b>n'</b>est pas facile. Nous <b>n'</b>avons pas de problème.</div>
      <div class="warn">⚠️ Après une négation, <b>un / une / des → de (d')</b> : <br>Ils paient <b>un</b> loyer → Ils ne paient pas <b>de</b> loyer.<br>J'ai <b>du</b> temps → Je n'ai pas <b>de</b> temps.<br><span class="en">After a negative, un/une/des/du/de la become “de”. (But not after être: Ce n'est pas un problème.)</span></div>
      <h4>Autres négations utiles</h4>
      <div class="table-scroll"><table class="gt">
        <tr><th>Négation</th><th>Sens</th><th>Exemple</th></tr>
        <tr><td>ne … jamais</td><td class="en-inline">never</td><td>Nous ne sommes jamais seuls.</td></tr>
        <tr><td>ne … plus</td><td class="en-inline">no longer</td><td>Ils ne paient plus de loyer.</td></tr>
        <tr><td>ne … rien</td><td class="en-inline">nothing</td><td>Les enseignants ne paient rien.</td></tr>
        <tr><td>ne … personne</td><td class="en-inline">nobody</td><td>Nous ne laissons personne de côté.</td></tr>
      </table></div>
      <p class="tip">🗣️ À l'oral, les Français oublient souvent le « ne » : <i>C'est pas facile.</i> À l'écrit, gardez-le !</p>`,
      ex: ["Les enseignants ne paient pas de loyer.", "Ce n'est pas facile.", "Nous ne sommes jamais seuls."]
    },
    {
      id: "r-questions", exs: ["ex-qa"], icon: "❓", title: "6. Poser des questions",
      en: "Three ways to ask a question, from casual to formal, plus question words.",
      body: `
      <div class="table-scroll"><table class="gt">
        <tr><th>Style</th><th>Structure</th><th>Exemple</th></tr>
        <tr><td>1. Intonation (oral)</td><td>phrase + ↗</td><td>Vous habitez à New Haven ?</td></tr>
        <tr><td>2. Est-ce que (standard)</td><td>est-ce que + phrase</td><td>Est-ce que vous habitez à New Haven ?</td></tr>
        <tr><td>3. Inversion (formel)</td><td>verbe-sujet</td><td>Habitez-vous à New Haven ?</td></tr>
      </table></div>
      <h4>Les mots interrogatifs</h4>
      <div class="table-scroll"><table class="gt">
        <tr><th>Mot</th><th>Sens</th><th>Exemple</th></tr>
        <tr><td>Qui ?</td><td class="en-inline">Who?</td><td>Qui construit les maisons ?</td></tr>
        <tr><td>Qu'est-ce que ?</td><td class="en-inline">What?</td><td>Qu'est-ce que vous faites ?</td></tr>
        <tr><td>Où ?</td><td class="en-inline">Where?</td><td>Où habitez-vous ?</td></tr>
        <tr><td>Quand ?</td><td class="en-inline">When?</td><td>Quand avez-vous gagné le prix ?</td></tr>
        <tr><td>Pourquoi ?</td><td class="en-inline">Why?</td><td>Pourquoi offrez-vous un logement ?</td></tr>
        <tr><td>Comment ?</td><td class="en-inline">How?</td><td>Comment ça marche ?</td></tr>
        <tr><td>Combien (de) ?</td><td class="en-inline">How much / how many?</td><td>Combien de maisons y a-t-il ?</td></tr>
        <tr><td>Quel / quelle ?</td><td class="en-inline">Which / what?</td><td>Quel est votre rôle ?</td></tr>
      </table></div>
      <div class="tip">💡 Inversion avec il/elle : on ajoute <b>-t-</b> entre deux voyelles : <i>Y a-<b>t</b>-il… ? A-<b>t</b>-elle gagné ?</i> <span class="en">The -t- just makes it easier to pronounce.</span></div>`,
      ex: ["Qu'est-ce que vous faites ?", "Pourquoi offrez-vous un logement ?", "Combien de maisons y a-t-il ?"]
    },
    {
      id: "r-pc", exs: ["ex-pc-sort", "ex-pc"], icon: "📜", title: "7. Le passé composé : raconter vos succès",
      en: "The passé composé tells completed past events: “we won”, “they built”.",
      body: `
      <p><b>Structure :</b> <b>avoir</b> ou <b>être</b> au présent + <b>participe passé</b>.</p>
      <div class="ex-line">Nous <span class="hl">avons gagné</span> le prix du public. <span class="en">We won the people's choice award.</span></div>
      <h4>Former le participe passé</h4>
      <div class="table-scroll"><table class="gt">
        <tr><th>Infinitif</th><th>Participe</th><th>Exemple</th></tr>
        <tr><td>-ER → <b>-é</b></td><td>gagner → gagné, créer → créé</td><td>Nous avons <b>créé</b> une initiative.</td></tr>
        <tr><td>-IR → <b>-i</b></td><td>choisir → choisi, accueillir → accueilli</td><td>Le centre a <b>accueilli</b> 80 enfants.</td></tr>
        <tr><td>-RE → <b>-u</b></td><td>vendre → vendu, attendre → attendu</td><td>Le cinéma a été <b>vendu</b> en 2022.</td></tr>
      </table></div>
      <h4>Les participes irréguliers à connaître</h4>
      <div class="table-scroll"><table class="gt">
        <tr><td>faire → <b>fait</b></td><td>construire → <b>construit</b></td><td>ouvrir → <b>ouvert</b></td><td>être → <b>été</b></td></tr>
        <tr><td>avoir → <b>eu</b></td><td>prendre → <b>pris</b></td><td>concevoir → <b>conçu</b></td><td>soutenir → <b>soutenu</b></td></tr>
      </table></div>
      <h4>Avoir ou être ?</h4>
      <p>La plupart des verbes utilisent <b>avoir</b>. Environ 15 verbes de <b>mouvement / changement d'état</b> utilisent <b>être</b> :</p>
      <p><b>aller, venir, arriver, partir, entrer, sortir, monter, descendre, naître, mourir, rester, tomber, devenir, retourner, revenir</b> (+ tous les verbes pronominaux : se réunir…).</p>
      <div class="warn">⚠️ Avec <b>être</b>, le participe s'accorde avec le sujet : <br>Greg est all<b>é</b> à Harvard. Susan est all<b>ée</b> à Harvard. Nous sommes all<b>és</b> à Harvard.<span class="en">With être, add -e (feminine) and -s (plural).</span></div>
      <div class="tip">💡 Négation au passé composé : <b>ne</b> + avoir/être + <b>pas</b> + participe → Nous <b>n'</b>avons <b>pas</b> gagné seuls.</div>`,
      ex: ["Nous avons gagné le prix du public.", "Les étudiants ont construit la maison.", "Nous sommes allés à Harvard."]
    },
    {
      id: "r-connect", exs: ["ex-connect"], icon: "🔗", title: "8. Expliquer et convaincre : parce que, pour, grâce à",
      en: "Linking words help you explain your mission and persuade.",
      body: `
      <div class="table-scroll"><table class="gt">
        <tr><th>Mot</th><th>Sens</th><th>+ quoi ?</th><th>Exemple</th></tr>
        <tr><td><b>parce que</b></td><td class="en-inline">because</td><td>+ phrase (sujet + verbe)</td><td>Nous offrons un logement <b>parce que</b> les loyers sont chers.</td></tr>
        <tr><td><b>pour</b></td><td class="en-inline">(in order) to</td><td>+ infinitif</td><td>Nous construisons des maisons <b>pour</b> aider les enseignants.</td></tr>
        <tr><td><b>grâce à</b></td><td class="en-inline">thanks to</td><td>+ nom (positif)</td><td><b>Grâce au</b> logement, ils économisent 23 000 $.</td></tr>
        <tr><td><b>alors / donc</b></td><td class="en-inline">so / therefore</td><td>+ phrase</td><td>Les salaires sont bas, <b>alors</b> nous agissons.</td></tr>
        <tr><td><b>mais</b></td><td class="en-inline">but</td><td>+ phrase</td><td>C'est difficile, <b>mais</b> c'est possible.</td></tr>
        <tr><td><b>il faut</b></td><td class="en-inline">we must / it is necessary to</td><td>+ infinitif</td><td><b>Il faut</b> payer les éducateurs comme les professeurs.</td></tr>
      </table></div>
      <div class="warn">⚠️ « parce que » → <b>parce qu'</b> devant une voyelle : parce <b>qu'</b>ils méritent mieux. Et grâce <b>à + le = au</b> : grâce <b>au</b> soutien de Yale.</div>`,
      ex: ["Nous offrons un logement parce que les loyers sont chers.", "Grâce au logement, ils économisent beaucoup d'argent.", "Il faut prendre soin des enseignants."]
    },
    {
      id: "r-sons", exs: ["ex-listen"], icon: "👂", title: "9. Bonus : la prononciation et les liaisons",
      en: "Liaison: a silent final consonant is pronounced when the next word starts with a vowel.",
      body: `
      <p>En français, la consonne finale est souvent muette… sauf devant une voyelle : c'est la <b>liaison</b>.</p>
      <div class="table-scroll"><table class="gt">
        <tr><th>Écrit</th><th>Prononcé</th></tr>
        <tr><td>nous avons</td><td>nou<b>z</b>‿avons</td></tr>
        <tr><td>les enfants</td><td>lé<b>z</b>‿enfants</td></tr>
        <tr><td>vous êtes</td><td>vou<b>z</b>‿êtes</td></tr>
        <tr><td>un ancien cinéma</td><td>u<b>n</b>‿ancien cinéma</td></tr>
        <tr><td>très important</td><td>tré<b>z</b>‿important</td></tr>
      </table></div>
      <div class="tip">💡 Les sons nasaux : <b>an/en</b> (enfant), <b>on</b> (maison), <b>in/ain</b> (demain). Écoutez avec 🔊, puis répétez. <span class="en">Nasal sounds: let the air go through your nose, don't pronounce the “n”.</span></div>`,
      ex: ["Nous avons des enfants.", "Les enfants sont heureux.", "Un ancien cinéma."]
    }
  ];

  // ---- 3.6 Presentation builder ---------------------------------
  const BUILDER = [
    { id: "lieu", label: "📍 Où ?", opts: [
      { fr: "Nous habitons dans le Connecticut.", en: "We live in Connecticut." },
      { fr: "Nous habitons près de New Haven.", en: "We live near New Haven." },
      { fr: "Nous habitons en Nouvelle-Angleterre, aux États-Unis.", en: "We live in New England, in the United States." }
    ]},
    { id: "role", label: "🙋 Mon rôle", opts: [
      { m: "Je suis membre du conseil d'administration.", f: "Je suis membre du conseil d'administration.", en: "I'm a board member." },
      { m: "Je suis bénévole et très engagé.", f: "Je suis bénévole et très engagée.", en: "I'm a volunteer and very committed." },
      { m: "Je suis un donateur fidèle.", f: "Je suis une donatrice fidèle.", en: "I'm a loyal donor." },
      { m: "Je suis passionné par l'éducation des jeunes enfants.", f: "Je suis passionnée par l'éducation des jeunes enfants.", en: "I'm passionate about early childhood education." }
    ]},
    { id: "cause", label: "🤝 Nous soutenons", opts: [
      { fr: "Nous soutenons le Friends Center for Children, un centre pour les jeunes enfants à New Haven.", en: "We support Friends Center for Children, a center for young children in New Haven." },
      { fr: "Nous soutenons l'initiative de logement pour les enseignants.", en: "We support the teacher housing initiative." },
      { fr: "Nous soutenons la coalition Child Care for CT.", en: "We support the Child Care for CT coalition." }
    ]},
    { id: "projet", label: "🏡 Le projet", opts: [
      { fr: "Notre projet le plus important, c'est le logement sans loyer pour les enseignants.", en: "Our most important project is rent-free housing for teachers." },
      { fr: "Notre projet le plus important, c'est le nouveau campus dans un ancien cinéma.", en: "Our most important project is the new campus in a former movie theater." },
      { fr: "Notre projet le plus important, c'est le village de cinq maisons construit avec Yale.", en: "Our most important project is the five-house village built with Yale." }
    ]},
    { id: "pourquoi", label: "💡 Pourquoi ?", opts: [
      { fr: "C'est important parce que les éducateurs ne gagnent pas assez d'argent.", en: "It matters because educators don't earn enough money." },
      { fr: "C'est important parce que les loyers sont trop chers à New Haven.", en: "It matters because rents are too expensive in New Haven." },
      { fr: "C'est important parce que, quand on prend soin des enseignants, ils prennent mieux soin des enfants.", en: "It matters because when you care for teachers, they take better care of children." }
    ]},
    { id: "fierte", label: "🏆 Ma fierté", opts: [
      { m: "Je suis fier parce que notre initiative a gagné le prix du public à Harvard.", f: "Je suis fière parce que notre initiative a gagné le prix du public à Harvard.", en: "I'm proud because our initiative won the people's choice award at Harvard." },
      { m: "Je suis fier parce qu'une association de Boston reproduit notre modèle.", f: "Je suis fière parce qu'une association de Boston reproduit notre modèle.", en: "I'm proud because a Boston nonprofit is replicating our model." },
      { m: "Je suis fier parce que les enseignants peuvent enfin vivre sans stress.", f: "Je suis fière parce que les enseignants peuvent enfin vivre sans stress.", en: "I'm proud because teachers can finally live without stress." }
    ]},
    { id: "avenir", label: "🔭 L'avenir", opts: [
      { fr: "Pour l'avenir, nous voulons aider d'autres villes à faire la même chose.", en: "For the future, we want to help other cities do the same." },
      { fr: "Pour l'avenir, nous voulons construire plus de maisons.", en: "For the future, we want to build more houses." },
      { fr: "Pour l'avenir, nous voulons une garde d'enfants accessible à toutes les familles.", en: "For the future, we want child care that is affordable for every family." }
    ]},
    { id: "fin", label: "👋 Pour finir", opts: [
      { fr: "Merci de votre attention !", en: "Thank you for your attention!" },
      { fr: "Avez-vous des questions ?", en: "Do you have any questions?" },
      { fr: "Merci beaucoup, et joyeuses fêtes !", en: "Thank you very much, and happy holidays!" }
    ]}
  ];

  // ---- 3.7 Model presentations -----------------------------------
  const MODELS = {
    greg: {
      1: { fr: "Bonjour ! Je m'appelle Greg. Ma femme s'appelle Susan. Nous habitons dans le Connecticut. Nous aidons le Friends Center for Children à New Haven. C'est un centre pour les jeunes enfants. Nous sommes très fiers !", en: "Hello! My name is Greg. My wife's name is Susan. We live in Connecticut. We help Friends Center for Children in New Haven. It's a center for young children. We are very proud!" },
      2: { fr: "Bonjour à tous ! Je m'appelle Greg et voici ma femme, Susan. Nous habitons dans le Connecticut et nous sommes très engagés auprès du Friends Center for Children, une association à but non lucratif de New Haven. Le centre accueille des enfants de trois mois à cinq ans. Il y a un problème : les éducateurs ne gagnent pas assez d'argent et les loyers sont chers. Alors, le centre offre un logement sans loyer aux enseignants. Les maisons sont construites par des étudiants en architecture de Yale.", en: "Hello everyone! My name is Greg and this is my wife, Susan. We live in Connecticut and we are very involved with Friends Center for Children, a nonprofit in New Haven. The center takes children from three months to five years old. There's a problem: educators don't earn enough and rents are expensive. So the center offers rent-free housing to teachers. The houses are built by Yale architecture students." },
      3: { fr: "Bonsoir à tous, et merci de nous recevoir. Je m'appelle Greg, et je suis ici avec ma femme, Susan. Depuis plusieurs années, nous soutenons le Friends Center for Children, à New Haven. Notre conviction est simple : le soin est une infrastructure. Quand on prend soin des enseignants, ils peuvent mieux prendre soin des enfants. C'est pourquoi le centre a créé une initiative innovante : un logement sans loyer pour les éducateurs, qui leur fait économiser environ 23 000 dollars par an. Les maisons ont été conçues et construites par des étudiants en architecture de Yale. En 2024, cette initiative a gagné le prix du public à Harvard, et aujourd'hui, une association de Boston reproduit notre modèle. Nous en sommes très fiers, mais il reste beaucoup à faire. Merci de votre attention !", en: "Good evening everyone, and thank you for having us. My name is Greg, and I'm here with my wife, Susan. For several years we have supported Friends Center for Children in New Haven. Our conviction is simple: care is infrastructure. When you take care of teachers, they can take better care of children. That's why the center created an innovative initiative: rent-free housing for educators, which saves them about $23,000 a year. The houses were designed and built by Yale architecture students. In 2024 this initiative won the people's choice award at Harvard, and today a Boston nonprofit is replicating our model. We're very proud of it, but there is still a lot to do. Thank you for your attention!" }
    },
    susan: {
      1: { fr: "Bonjour ! Je m'appelle Susan. Mon mari s'appelle Greg. Nous habitons dans le Connecticut. Nous aimons beaucoup les enfants. Nous soutenons un centre pour les enfants à New Haven. Je suis très fière !", en: "Hello! My name is Susan. My husband's name is Greg. We live in Connecticut. We love children very much. We support a children's center in New Haven. I'm very proud!" },
      2: { fr: "Bonjour ! Je m'appelle Susan et je vous présente mon mari, Greg. Nous soutenons le Friends Center for Children à New Haven. Le centre a des valeurs quakers : la simplicité, la paix et la communauté. Le centre a aussi transformé un ancien cinéma en campus pour les bébés et les tout-petits. Et les enseignants ne paient pas de loyer ! Je suis très fière de notre équipe.", en: "Hello! My name is Susan and let me introduce my husband, Greg. We support Friends Center for Children in New Haven. The center has Quaker values: simplicity, peace and community. The center also turned a former movie theater into a campus for babies and toddlers. And the teachers don't pay rent! I'm very proud of our team." },
      3: { fr: "Bonsoir, et merci d'être venus. Je m'appelle Susan, et voici mon mari, Greg. Nous sommes engagés auprès du Friends Center for Children, à New Haven, parce que nous croyons que chaque enfant mérite une éducation de qualité, et que chaque éducateur mérite de vivre dignement. Aujourd'hui, un éducateur de jeunes enfants gagne en moyenne beaucoup moins qu'un professeur des écoles. Alors, nous avons voulu agir concrètement. Grâce à notre partenariat avec Yale, il y a maintenant un petit village de cinq maisons où les enseignants vivent sans loyer. Une des maisons s'appelle « la lanterne », et je trouve que c'est un beau symbole. Nous avons gagné le prix du public à Harvard, et d'autres villes s'inspirent de notre modèle. Pour l'avenir, nous voulons une garde d'enfants accessible à toutes les familles. Merci !", en: "Good evening, and thank you for coming. My name is Susan, and this is my husband, Greg. We are involved with Friends Center for Children in New Haven because we believe every child deserves quality education and every educator deserves to live with dignity. Today an early childhood educator earns, on average, much less than a schoolteacher. So we wanted to take concrete action. Thanks to our partnership with Yale, there is now a little village of five houses where teachers live rent-free. One of the houses is called “the lantern”, and I find that a beautiful symbol. We won the people's choice award at Harvard, and other cities are inspired by our model. For the future, we want child care that every family can afford. Thank you!" }
    }
  };

  // ---- 3.8 Questions & answers ----------------------------------
  const QA = [
    { q: "Qu'est-ce que vous faites ?", qen: "What do you do?", a: [
      ["Nous aidons un centre pour enfants.", "We help a children's center."],
      ["Nous soutenons le Friends Center for Children, un centre pour les jeunes enfants à New Haven.", "We support Friends Center for Children, a center for young children in New Haven."],
      ["Nous sommes très engagés auprès du Friends Center for Children : nous soutenons ses projets, surtout l'initiative de logement pour les enseignants.", "We are very involved with Friends Center for Children: we support its projects, especially the teacher housing initiative."]
    ]},
    { q: "Où habitez-vous ?", qen: "Where do you live?", a: [
      ["Nous habitons dans le Connecticut.", "We live in Connecticut."],
      ["Nous habitons dans le Connecticut, en Nouvelle-Angleterre.", "We live in Connecticut, in New England."],
      ["Nous habitons dans le Connecticut, en Nouvelle-Angleterre, pas très loin de New Haven, où se trouve le centre.", "We live in Connecticut, in New England, not far from New Haven, where the center is."]
    ]},
    { q: "Pourquoi offrez-vous un logement aux enseignants ?", qen: "Why do you offer housing to teachers?", a: [
      ["Parce que les loyers sont chers.", "Because rents are expensive."],
      ["Parce que les éducateurs ne gagnent pas assez d'argent et que les loyers sont très chers.", "Because educators don't earn enough and rents are very expensive."],
      ["Pour garder les meilleurs enseignants. Grâce au logement, ils économisent environ 23 000 dollars par an, et ils peuvent se concentrer sur les enfants.", "To keep the best teachers. Thanks to the housing, they save about $23,000 a year, and they can focus on the children."]
    ]},
    { q: "Qui construit les maisons ?", qen: "Who builds the houses?", a: [
      ["Des étudiants de Yale.", "Yale students."],
      ["Des étudiants en architecture de l'université Yale construisent les maisons.", "Yale architecture students build the houses."],
      ["Chaque année, les étudiants de première année de l'école d'architecture de Yale conçoivent et construisent une maison. C'est un partenariat extraordinaire.", "Every year, first-year students at the Yale School of Architecture design and build a house. It's an extraordinary partnership."]
    ]},
    { q: "Qu'est-ce que vous avez gagné ?", qen: "What did you win?", a: [
      ["Nous avons gagné un prix.", "We won an award."],
      ["Nous avons gagné le prix du public à Harvard, en 2024.", "We won the people's choice award at Harvard, in 2024."],
      ["En 2024, notre initiative a gagné le prix du public à un concours d'innovation de la Harvard Graduate School of Education. Et maintenant, une association de Boston reproduit notre modèle !", "In 2024 our initiative won the people's choice award at a Harvard Graduate School of Education innovation competition. And now a Boston nonprofit is replicating our model!"]
    ]},
    { q: "Qu'est-ce qu'il faut changer, à votre avis ?", qen: "What needs to change, in your opinion?", a: [
      ["Il faut payer les éducateurs.", "Educators need to be paid."],
      ["Il faut mieux payer les éducateurs et aider les familles.", "Educators must be paid better and families must be helped."],
      ["Il faut que la garde d'enfants soit gratuite pour les familles modestes, et il faut payer les éducateurs comme les professeurs des écoles publiques.", "Child care should be free for lower-income families, and educators should be paid like public school teachers."]
    ]},
    { q: "Qu'est-ce que vous faites pour les fêtes ?", qen: "What are you doing for the holidays?", a: [
      ["Nous sommes en famille.", "We're with family."],
      ["Nous passons les fêtes en famille, à la maison.", "We're spending the holidays with family, at home."],
      ["Pour les fêtes, nous nous réunissons en famille : nous cuisinons, nous parlons beaucoup, et nous profitons de chaque moment ensemble.", "For the holidays we get together as a family: we cook, we talk a lot, and we enjoy every moment together."]
    ]}
  ];

  // ---- 3.9 Exercises ---------------------------------------------
  const EXERCISES = [
    {
      id: "ex-articles", lvl: 1, type: "mcq", title: "Le, la, l' ou les ?", tag: "Articles",
      rule: "le + masculin · la + féminin · l' + voyelle · les + pluriel",
      en: "Choose the right definite article.",
      items: [
        { q: "___ enfant", a: "l'", o: ["le", "la", "l'", "les"], hint: "« enfant » commence par une voyelle → l'." },
        { q: "___ maison", a: "la", o: ["le", "la", "l'", "les"], hint: "maison = féminin." },
        { q: "___ loyer", a: "le", o: ["le", "la", "l'", "les"], hint: "loyer = masculin." },
        { q: "___ familles", a: "les", o: ["le", "la", "l'", "les"], hint: "Pluriel → les." },
        { q: "___ crèche", a: "la", o: ["le", "la", "l'", "les"], hint: "crèche = féminin." },
        { q: "___ prix du public", a: "le", o: ["le", "la", "l'", "les"], hint: "prix = masculin (le prix, un prix)." },
        { q: "___ communauté", a: "la", o: ["le", "la", "l'", "les"], hint: "-té = souvent féminin." },
        { q: "___ logement", a: "le", o: ["le", "la", "l'", "les"], hint: "-ment = souvent masculin." },
        { q: "___ initiative", a: "l'", o: ["le", "la", "l'", "les"], hint: "Voyelle → l'." },
        { q: "___ enseignants", a: "les", o: ["le", "la", "l'", "les"], hint: "Pluriel → les." }
      ]
    },
    {
      id: "ex-unune", lvl: 2, type: "mcq", title: "Un, une ou des ?", tag: "Articles",
      rule: "un + masculin · une + féminin · des + pluriel (un/une devant une voyelle ne change pas)",
      en: "Choose the right indefinite article (a / some).",
      items: [
        { q: "___ village", a: "un", o: ["un", "une", "des"], hint: "village = masculin (-age)." },
        { q: "___ association", a: "une", o: ["un", "une", "des"], hint: "association = féminin (-tion). Pas d'élision avec un/une." },
        { q: "___ concours", a: "un", o: ["un", "une", "des"], hint: "concours = masculin (même avec un -s !)." },
        { q: "___ maisons", a: "des", o: ["un", "une", "des"], hint: "Pluriel → des." },
        { q: "___ chantier", a: "un", o: ["un", "une", "des"], hint: "chantier = masculin." },
        { q: "___ initiative", a: "une", o: ["un", "une", "des"], hint: "initiative = féminin (-ive)." },
        { q: "___ enfants", a: "des", o: ["un", "une", "des"], hint: "Pluriel → des." }
      ]
    },
    {
      id: "ex-contractions", lvl: 3, type: "select", title: "Au, aux, du, des ?", tag: "Articles",
      rule: "à + le = au · à + les = aux · de + le = du · de + les = des",
      en: "Choose the right contraction.",
      items: [
        { b: "Nous avons gagné le prix", a: "du", o: ["du", "de la", "des", "au"], c: "public.", hint: "de + le (public) = du.", en: "the people's choice award" },
        { b: "Le centre offre un logement", a: "aux", o: ["au", "aux", "à la", "des"], c: "enseignants.", hint: "à + les = aux.", en: "to the teachers" },
        { b: "Nous allons", a: "au", o: ["au", "aux", "à la", "du"], c: "centre ce matin.", hint: "à + le (centre) = au.", en: "to the center" },
        { b: "Le salaire", a: "des", o: ["du", "des", "de la", "aux"], c: "éducateurs est trop bas.", hint: "de + les = des.", en: "the educators' salary" },
        { b: "C'est le succès", a: "de l'", o: ["du", "de la", "de l'", "des"], c: "initiative.", hint: "de + l' = de l' (voyelle).", en: "the initiative's success" },
        { b: "Grâce", a: "au", o: ["au", "à la", "aux", "du"], c: "partenariat avec Yale, les maisons existent.", hint: "à + le (partenariat) = au.", en: "thanks to the partnership" },
        { b: "Les enfants vont", a: "à la", o: ["au", "à la", "aux", "à l'"], c: "crèche.", hint: "à + la = à la (pas de contraction).", en: "to the daycare" }
      ]
    },
    {
      id: "ex-nous", lvl: 1, type: "gap", title: "Le présent avec « nous »", tag: "Présent",
      rule: "nous + radical + -ons · être → sommes · avoir → avons · faire → faisons · aller → allons",
      en: "Type the verb in the “nous” form. Use the accent buttons if needed.",
      items: [
        { b: "Nous", v: "travailler", a: "travaillons", c: "avec le Friends Center.", hint: "travaill + ons", en: "We work with Friends Center." },
        { b: "Nous", v: "aider", a: "aidons", c: "les familles.", hint: "aid + ons", en: "We help families." },
        { b: "Nous", v: "être", a: "sommes", c: "très fiers.", hint: "être est irrégulier : nous s…", en: "We are very proud." },
        { b: "Nous", v: "avoir", a: "avons", c: "une grande famille.", hint: "avoir → nous av…", en: "We have a big family." },
        { b: "Nous", v: "construire", a: "construisons", c: "des maisons.", hint: "construire → nous construis + ons", en: "We build houses." },
        { b: "Nous", v: "soutenir", a: "soutenons", c: "les enseignants.", hint: "soutenir → nous souten + ons", en: "We support the teachers." },
        { b: "Nous", v: "faire", a: "faisons", c: "une collecte de fonds.", hint: "faire → nous fais + ons", en: "We're holding a fundraiser." },
        { b: "Nous", v: "aller", a: "allons", c: "à New Haven.", hint: "aller → nous all + ons", en: "We're going to New Haven." },
        { b: "Nous", v: "accueillir", a: "accueillons", c: "des bébés.", hint: "accueill + ons", en: "We welcome babies." },
        { b: "Nous", v: "habiter", a: "habitons", c: "dans le Connecticut.", hint: "habit + ons", en: "We live in Connecticut." }
      ]
    },
    {
      id: "ex-present", lvl: 2, type: "gap", title: "Le présent avec tout le monde", tag: "Présent",
      rule: "je -e · il/elle -e · ils/elles -ent · vous -ez · + irréguliers (être, avoir, faire, construire)",
      en: "Type the verb in the present tense. Watch the subject!",
      items: [
        { b: "Je", v: "être", a: "suis", c: "bénévole au centre.", hint: "être : je s…", en: "I'm a volunteer at the center." },
        { b: "Susan", v: "aimer", a: "aime", c: "beaucoup les enfants.", hint: "elle aim + e", en: "Susan loves children." },
        { b: "Greg", v: "avoir", a: "a", c: "une idée formidable.", hint: "avoir : il …", en: "Greg has a great idea." },
        { b: "Les étudiants", v: "construire", a: "construisent", c: "une maison.", hint: "ils construis + ent", en: "The students are building a house." },
        { b: "Vous", v: "faire", a: "faites", c: "un travail magnifique.", hint: "faire : vous fait…", en: "You do wonderful work." },
        { b: "Le centre", v: "offrir", a: "offre", c: "un logement aux enseignants.", hint: "offrir se conjugue comme un verbe en -er : il offr + e", en: "The center offers housing to teachers." },
        { b: "Les enseignants", v: "payer", a: "paient", c: "les factures d'électricité.", hint: "payer : ils pai + ent (y → i)", en: "The teachers pay the electricity bills." },
        { b: "Elles", v: "être", a: "sont", c: "très heureuses.", hint: "être : elles s…", en: "They are very happy." }
      ]
    },
    {
      id: "ex-adj", lvl: 2, type: "mcq", title: "L'accord des adjectifs", tag: "Adjectifs",
      rule: "féminin +e · pluriel +s · fier → fière · heureux → heureuse · beau → belle · nouveau → nouvel / nouvelle",
      en: "Choose the adjective that agrees with the noun.",
      items: [
        { q: "Greg est ___ de l'équipe.", a: "fier", o: ["fier", "fière", "fières"], hint: "Greg = masculin singulier." },
        { q: "Susan est ___ de l'équipe.", a: "fière", o: ["fier", "fière", "fiers"], hint: "Susan = féminin : fier → fière." },
        { q: "Greg et Susan sont ___ .", a: "fiers", o: ["fier", "fières", "fiers"], hint: "Masculin + féminin = masculin pluriel." },
        { q: "une initiative ___", a: "innovante", o: ["innovant", "innovante", "innovants"], hint: "initiative = féminin singulier → +e." },
        { q: "des maisons ___", a: "belles", o: ["beau", "belle", "belles", "beaux"], hint: "maisons = féminin pluriel." },
        { q: "Les éducatrices sont ___ .", a: "engagées", o: ["engagé", "engagés", "engagées"], hint: "éducatrices = féminin pluriel → +es." },
        { q: "Les enfants sont ___ .", a: "heureux", o: ["heureux", "heureuse", "heureuses"], hint: "heureux ne change pas au masculin pluriel." },
        { q: "un ___ campus", a: "nouveau", o: ["nouveau", "nouvel", "nouvelle"], hint: "campus commence par une consonne → nouveau." },
        { q: "un ___ immeuble", a: "nouvel", o: ["nouveau", "nouvel", "nouvelle"], hint: "immeuble commence par une voyelle → nouvel." }
      ]
    },
    {
      id: "ex-poss", lvl: 2, type: "select", title: "Les possessifs", tag: "Possessifs",
      rule: "notre / nos · leur / leurs · son / sa / ses (accord avec l'objet !) · son devant une voyelle",
      en: "Choose the right possessive.",
      items: [
        { b: "", a: "Notre", o: ["Notre", "Nos", "Leur"], c: "projet est innovant.", hint: "projet = singulier → notre.", en: "Our project is innovative." },
        { b: "", a: "Nos", o: ["Notre", "Nos", "Leurs"], c: "maisons sont belles.", hint: "maisons = pluriel → nos.", en: "Our houses are beautiful." },
        { b: "Les enseignants adorent", a: "leur", o: ["leur", "leurs", "son"], c: "logement.", hint: "Plusieurs possesseurs, un logement → leur.", en: "The teachers love their housing." },
        { b: "Les familles adorent", a: "leurs", o: ["leur", "leurs", "ses"], c: "éducatrices.", hint: "Plusieurs éducatrices → leurs.", en: "The families love their educators." },
        { b: "Greg parle de", a: "sa", o: ["son", "sa", "ses"], c: "femme.", hint: "femme = féminin → sa (même si Greg est un homme !).", en: "Greg talks about his wife." },
        { b: "Susan parle de", a: "son", o: ["son", "sa", "ses"], c: "mari.", hint: "mari = masculin → son.", en: "Susan talks about her husband." },
        { b: "Le centre et", a: "ses", o: ["son", "sa", "ses"], c: "valeurs quakers.", hint: "valeurs = pluriel → ses.", en: "The center and its Quaker values." },
        { b: "Greg présente", a: "son", o: ["son", "sa", "ses"], c: "association.", hint: "association est féminin, MAIS commence par une voyelle → son.", en: "Greg presents his organization." }
      ]
    },
    {
      id: "ex-neg", lvl: 2, type: "mcq", title: "La négation", tag: "Négation",
      rule: "ne + verbe + pas · n' devant une voyelle · un / une / des → de après la négation",
      en: "Choose the correct negative sentence.",
      items: [
        { q: "Les enseignants paient un loyer.", a: "Les enseignants ne paient pas de loyer.", o: ["Les enseignants ne paient pas de loyer.", "Les enseignants ne paient pas un loyer.", "Les enseignants paient ne pas de loyer."], hint: "Après la négation : un → de." },
        { q: "Nous sommes seuls.", a: "Nous ne sommes pas seuls.", o: ["Nous ne sommes pas seuls.", "Nous sommes ne pas seuls.", "Nous ne pas sommes seuls."], hint: "ne + verbe + pas." },
        { q: "C'est facile.", a: "Ce n'est pas facile.", o: ["Ce n'est pas facile.", "Ce ne est pas facile.", "C'est ne pas facile."], hint: "ne → n' devant une voyelle (est)." },
        { q: "Nous avons gagné seuls.", a: "Nous n'avons pas gagné seuls.", o: ["Nous n'avons pas gagné seuls.", "Nous n'avons gagné pas seuls.", "Nous avons ne pas gagné seuls."], hint: "Au passé composé : ne + avoir + pas + participe." },
        { q: "J'ai du temps.", a: "Je n'ai pas de temps.", o: ["Je n'ai pas de temps.", "Je n'ai pas du temps.", "Je ne ai pas de temps."], hint: "du → de après la négation, et ne → n'." },
        { q: "Ils habitent loin.", a: "Ils n'habitent pas loin.", o: ["Ils n'habitent pas loin.", "Ils ne habitent pas loin.", "Ils habitent pas ne loin."], hint: "habiter commence par un h muet → n'." }
      ]
    },
    {
      id: "ex-qa", lvl: 1, type: "select", title: "Question → réponse", tag: "Questions",
      rule: "Qui ? Où ? Quand ? Pourquoi ? Combien ? Comment ? Qu'est-ce que ?",
      en: "Match each question with the best answer.",
      items: [
        { b: "Qu'est-ce que vous faites ? →", a: "Nous soutenons un centre pour enfants.", o: ["Nous soutenons un centre pour enfants.", "Dans le Connecticut.", "En 2024.", "Cinq."], c: "", hint: "« Qu'est-ce que » demande une activité.", en: "What do you do?" },
        { b: "Où habitez-vous ? →", a: "Dans le Connecticut.", o: ["Parce que c'est cher.", "Dans le Connecticut.", "Des étudiants.", "En 2024."], c: "", hint: "« Où » demande un lieu.", en: "Where do you live?" },
        { b: "Pourquoi offrez-vous un logement ? →", a: "Parce que les loyers sont trop chers.", o: ["Avec Yale.", "Parce que les loyers sont trop chers.", "Cinq maisons.", "À Harvard."], c: "", hint: "« Pourquoi » → « parce que ».", en: "Why do you offer housing?" },
        { b: "Qui construit les maisons ? →", a: "Des étudiants en architecture.", o: ["Des étudiants en architecture.", "En hiver.", "À New Haven.", "Très bien."], c: "", hint: "« Qui » demande une personne.", en: "Who builds the houses?" },
        { b: "Combien de maisons y a-t-il ? →", a: "Il y a cinq maisons.", o: ["Il y a cinq maisons.", "Parce que c'est beau.", "Dans un ancien cinéma.", "Greg et Susan."], c: "", hint: "« Combien » demande un nombre.", en: "How many houses are there?" },
        { b: "Quand avez-vous gagné le prix ? →", a: "En 2024.", o: ["À Boston.", "En 2024.", "Le public.", "Avec plaisir."], c: "", hint: "« Quand » demande un moment.", en: "When did you win the award?" },
        { b: "Comment vous sentez-vous ? →", a: "Nous sommes très fiers !", o: ["Nous sommes très fiers !", "À New Haven.", "Cinq.", "Des familles."], c: "", hint: "« Comment vous sentez-vous ? » = How do you feel?", en: "How do you feel?" }
      ]
    },
    {
      id: "ex-pc-sort", lvl: 1, type: "sort", title: "Passé composé : avoir ou être ?", tag: "Passé composé",
      rule: "La plupart des verbes → avoir. Mouvement / changement d'état (aller, venir, arriver, naître, devenir, rester…) → être.",
      en: "Drag each verb into the right box (or click a verb, then click a box).",
      buckets: [{ id: "avoir", name: "avec AVOIR", en: "j'ai gagné" }, { id: "etre", name: "avec ÊTRE", en: "je suis allé(e)" }],
      chips: [
        { t: "gagner", b: "avoir" }, { t: "construire", b: "avoir" }, { t: "aider", b: "avoir" }, { t: "faire", b: "avoir" },
        { t: "ouvrir", b: "avoir" }, { t: "créer", b: "avoir" }, { t: "aller", b: "etre" }, { t: "arriver", b: "etre" },
        { t: "venir", b: "etre" }, { t: "naître", b: "etre" }, { t: "devenir", b: "etre" }, { t: "rester", b: "etre" }
      ]
    },
    {
      id: "ex-pc", lvl: 3, type: "gap", title: "Passé composé : le participe", tag: "Passé composé",
      rule: "-er → é · faire → fait · construire → construit · ouvrir → ouvert · avec être : + e (féminin) + s (pluriel)",
      en: "Type the past participle. With être, remember the agreement!",
      items: [
        { b: "Nous avons", v: "gagner", a: "gagné", c: "un prix à Harvard.", hint: "-er → -é", en: "We won an award at Harvard." },
        { b: "Les étudiants ont", v: "construire", a: "construit", c: "la maison.", hint: "construire → construit", en: "The students built the house." },
        { b: "Le centre a", v: "ouvrir", a: "ouvert", c: "un nouveau campus.", hint: "ouvrir → ouvert (irrégulier)", en: "The center opened a new campus." },
        { b: "Nous sommes", v: "aller", a: "allés", c: "à Harvard.", hint: "être + nous (Greg et Susan) → allés", en: "We went to Harvard." },
        { b: "Susan est", v: "venir", a: "venue", c: "à la fête.", hint: "être + Susan (féminin) → venue", en: "Susan came to the party." },
        { b: "Nous avons", v: "faire", a: "fait", c: "une collecte de fonds.", hint: "faire → fait", en: "We held a fundraiser." },
        { b: "Le centre a", v: "créer", a: "créé", c: "une initiative innovante.", hint: "cré + é = créé (deux é !)", en: "The center created an innovative initiative." },
        { b: "Les familles sont", v: "arriver", a: "arrivées", c: "au centre.", hint: "être + familles (féminin pluriel) → arrivées", en: "The families arrived at the center." }
      ]
    },
    {
      id: "ex-connect", lvl: 2, type: "select", title: "Parce que, pour, grâce à, alors", tag: "Connecteurs",
      rule: "parce que + phrase · pour + infinitif · grâce à + nom · alors / donc = conséquence · mais = opposition",
      en: "Choose the right linking word.",
      items: [
        { b: "Nous offrons un logement", a: "parce que", o: ["parce que", "pour", "grâce à"], c: "les loyers sont chers.", hint: "Suivi d'une phrase (les loyers sont…) → parce que.", en: "because rents are expensive" },
        { b: "Nous construisons des maisons", a: "pour", o: ["parce que", "pour", "alors"], c: "aider les enseignants.", hint: "Suivi d'un infinitif (aider) → pour.", en: "to help the teachers" },
        { b: "", a: "Grâce au", o: ["Parce que", "Grâce au", "Pour"], c: "logement, ils économisent 23 000 dollars.", hint: "Suivi d'un nom (logement) + positif → grâce au.", en: "Thanks to the housing…" },
        { b: "Les salaires sont trop bas,", a: "alors", o: ["alors", "pour", "grâce à"], c: "nous agissons.", hint: "Conséquence → alors.", en: "so we take action" },
        { b: "C'est difficile,", a: "mais", o: ["mais", "pour", "parce que"], c: "c'est possible.", hint: "Opposition → mais.", en: "but it's possible" },
        { b: "", a: "Il faut", o: ["Il faut", "Parce que", "Grâce à"], c: "mieux payer les éducateurs.", hint: "Obligation + infinitif → il faut.", en: "Educators must be paid better." }
      ]
    },
    {
      id: "ex-order", lvl: 3, type: "order", title: "Remettez les mots dans l'ordre", tag: "Phrases",
      rule: "Sujet + (ne) + verbe + (pas) + complément",
      en: "Click the words in the right order to build the sentence. Click a word in your sentence to remove it.",
      items: [
        { s: "Nous sommes très fiers de notre projet", en: "We are very proud of our project." },
        { s: "Les enseignants ne paient pas de loyer", en: "The teachers don't pay rent." },
        { s: "Nous avons gagné le prix du public", en: "We won the people's choice award." },
        { s: "Le centre accueille des enfants de trois mois à cinq ans", en: "The center welcomes children from three months to five years." },
        { s: "Une association de Boston reproduit notre modèle", en: "A Boston nonprofit is replicating our model." },
        { s: "Je vous souhaite de joyeuses fêtes", en: "I wish you happy holidays." }
      ]
    },
    {
      id: "ex-vocab-sort", lvl: 1, type: "sort", title: "Classez le vocabulaire", tag: "Vocabulaire",
      rule: "Trois familles de mots : l'enfance, le logement, l'engagement.",
      en: "Drag each word into its category.",
      buckets: [{ id: "e", name: "🧸 L'enfance", en: "childhood" }, { id: "l", name: "🏡 Le logement", en: "housing" }, { id: "g", name: "📣 L'engagement", en: "advocacy" }],
      chips: [
        { t: "la crèche", b: "e" }, { t: "un tout-petit", b: "e" }, { t: "l'école maternelle", b: "e" }, { t: "un bébé", b: "e" },
        { t: "un loyer", b: "l" }, { t: "un chantier", b: "l" }, { t: "une maison", b: "l" }, { t: "un quartier", b: "l" },
        { t: "une collecte de fonds", b: "g" }, { t: "un donateur", b: "g" }, { t: "une coalition", b: "g" }, { t: "le conseil d'administration", b: "g" }
      ]
    },
    {
      id: "ex-mot", lvl: 2, type: "mcq", title: "Le bon mot dans le bon contexte", tag: "Vocabulaire",
      rule: "Pensez au sens de toute la phrase.",
      en: "Choose the word that completes the sentence.",
      items: [
        { q: "Les enseignants habitent dans un logement sans ___ .", a: "loyer", o: ["loyer", "salaire", "concours"], hint: "Ce qu'on paie chaque mois pour un appartement." },
        { q: "Les maisons sont conçues par des étudiants en ___ .", a: "architecture", o: ["médecine", "architecture", "cuisine"], hint: "Yale School of Architecture." },
        { q: "Le nouveau campus est dans un ancien ___ .", a: "cinéma", o: ["cinéma", "hôpital", "restaurant"], hint: "Le Cine 4 !" },
        { q: "Nous sommes invités à une ___ de fonds à Greenwich.", a: "collecte", o: ["collecte", "maison", "crèche"], hint: "fundraiser = une collecte de fonds." },
        { q: "Une association de Boston ___ notre modèle.", a: "reproduit", o: ["reproduit", "accueille", "habite"], hint: "to replicate = reproduire." },
        { q: "Les éducateurs prennent ___ des enfants.", a: "soin", o: ["soin", "prix", "loyer"], hint: "prendre soin de = to take care of." }
      ]
    },
    {
      id: "ex-listen", lvl: 2, type: "listen", title: "Écoutez et choisissez", tag: "Compréhension orale",
      rule: "Écoutez d'abord à vitesse normale, puis avec 🐢.",
      en: "Listen (France French voice) and choose the sentence you hear.",
      items: [
        { say: "Nous avons gagné le prix du public.", a: "Nous avons gagné le prix du public.", o: ["Nous avons gagné le prix du public.", "Nous allons gagner le prix du public.", "Vous avez gagné le prix du public."] },
        { say: "Les enseignants ne paient pas de loyer.", a: "Les enseignants ne paient pas de loyer.", o: ["Les enseignants paient un loyer.", "Les enseignants ne paient pas de loyer.", "L'enseignant ne paie pas de loyer."] },
        { say: "Le centre accueille des bébés.", a: "Le centre accueille des bébés.", o: ["Le centre accueille des bébés.", "Le centre accueillait des bébés.", "Les centres accueillent des bébés."] },
        { say: "Nous sommes très fiers.", a: "Nous sommes très fiers.", o: ["Nous sommes très fiers.", "Vous êtes très fiers.", "Nous serons très fiers."] },
        { say: "Les maisons sont construites par des étudiants.", a: "Les maisons sont construites par des étudiants.", o: ["La maison est construite par des étudiants.", "Les maisons sont construites par des étudiants.", "Les maisons sont conçues pour des étudiants."] },
        { say: "Joyeuses fêtes à toute la famille !", a: "Joyeuses fêtes à toute la famille !", o: ["Joyeuses fêtes à toute la famille !", "Joyeux Noël à toute la famille !", "Bonne fête à toute la famille !"] }
      ]
    }
  ];

  const FINAL_EX = [
    {
      id: "ex-mix1", lvl: 2, type: "mcq", title: "Tout ensemble : choisissez", tag: "Révision · toutes les règles",
      rule: "Articles + présent + adjectifs + possessifs + négation + questions + passé composé + connecteurs",
      en: "Every rule mixed together. Choose the option that makes a correct sentence.",
      items: [
        { q: "___ enseignants ne paient pas ___ loyer.", a: "Les … de", o: ["Les … de", "Les … un", "Le … de"], hint: "Pluriel → les. Après la négation : un → de. (Règles 1 et 5)" },
        { q: "Combien ___ maisons y a-t-il ?", a: "de", o: ["de", "des", "les"], hint: "Combien de + nom. (Règle 6)" },
        { q: "Susan est ___ de ___ initiative.", a: "fière … notre", o: ["fière … notre", "fier … notre", "fière … nos"], hint: "Susan → fière. initiative = singulier → notre. (Règles 3 et 4)" },
        { q: "Greg présente ___ femme et ___ projet.", a: "sa … son", o: ["sa … son", "son … sa", "ses … son"], hint: "femme = féminin → sa ; projet = masculin → son. (Règle 4)" },
        { q: "Nous offrons un logement ___ enseignants ___ les loyers sont chers.", a: "aux … parce que", o: ["aux … parce que", "au … pour", "des … grâce à"], hint: "à + les = aux ; + phrase → parce que. (Règles 1 et 8)" },
        { q: "En 2024, nous ___ allés à Harvard.", a: "sommes", o: ["avons", "sommes", "êtes"], hint: "aller → être au passé composé. (Règle 7)" },
        { q: "Les étudiants ___ une ___ maison.", a: "ont construit … belle", o: ["ont construit … belle", "sont construits … beau", "ont construit … beau"], hint: "construire → avoir ; maison = féminin → belle (avant le nom). (Règles 3 et 7)" },
        { q: "Nous ___ gagné ___ .", a: "n'avons pas … seuls", o: ["n'avons pas … seuls", "avons ne pas … seuls", "n'avons pas … seules"], hint: "ne + avoir + pas + participe ; Greg + Susan → masculin pluriel. (Règles 3, 5, 7)" }
      ]
    },
    {
      id: "ex-mix2", lvl: 3, type: "gap", title: "Tout ensemble : écrivez", tag: "Révision · toutes les règles",
      rule: "Lisez l'indice entre parenthèses : il vous dit quelle règle utiliser.",
      en: "Type the missing word. The clue in brackets tells you which rule to use.",
      items: [
        { b: "Nous", v: "être · présent", a: "sommes", c: "très fiers de notre initiative.", hint: "être, nous → sommes (Règle 2)", en: "We are very proud of our initiative." },
        { b: "Les étudiants", v: "construire · présent", a: "construisent", c: "une maison chaque année.", hint: "ils construis + ent (Règle 2)", en: "The students build a house every year." },
        { b: "", v: "notre / nos", a: "Nos", c: "maisons sont belles.", hint: "maisons = pluriel → nos (Règle 4)", en: "Our houses are beautiful." },
        { b: "Susan est très", v: "fier", a: "fière", c: "de l'équipe.", hint: "féminin : fier → fière (Règle 3)", en: "Susan is very proud of the team." },
        { b: "Les enseignants ne paient pas", v: "article", a: "de", c: "loyer.", hint: "Après une négation : un → de (Règle 5)", en: "The teachers don't pay rent." },
        { b: "Nous offrons un logement", v: "à + les", a: "aux", c: "enseignants.", hint: "à + les = aux (Règle 1)", en: "We offer housing to the teachers." },
        { b: "En 2024, notre initiative a", v: "gagner · passé", a: "gagné", c: "le prix du public.", hint: "-er → -é (Règle 7)", en: "In 2024, our initiative won the people's choice award." },
        { b: "Le centre a", v: "ouvrir · passé", a: "ouvert", c: "un nouveau campus.", hint: "ouvrir → ouvert (Règle 7)", en: "The center opened a new campus." },
        { b: "Nous construisons des maisons", v: "in order to", a: "pour", c: "aider les enseignants.", hint: "+ infinitif → pour (Règle 8)", en: "We build houses to help the teachers." }
      ]
    }
  ];

  const STORY_EX = {
    id: "ex-vf", type: "mcq", title: "Compréhension : vrai ou faux ?", tag: "Lecture",
    rule: "Relisez le texte si nécessaire.",
    en: "True or false? Re-read the text if you need to.",
    items: [
      { q: "Le centre accueille des enfants de trois mois à cinq ans.", a: "Vrai", o: ["Vrai", "Faux"], hint: "Regardez la deuxième phrase." },
      { q: "Les enseignants paient un loyer élevé.", a: "Faux", o: ["Vrai", "Faux"], hint: "Le logement est sans loyer !" },
      { q: "Les maisons sont construites par des étudiants de Yale.", a: "Vrai", o: ["Vrai", "Faux"], hint: "Des étudiants en architecture de l'université Yale." },
      { q: "Le nouveau campus est dans un ancien supermarché.", a: "Faux", o: ["Vrai", "Faux"], hint: "C'est un ancien cinéma." },
      { q: "L'initiative a gagné un prix à Harvard.", a: "Vrai", o: ["Vrai", "Faux"], hint: "Le prix du public, en 2024." },
      { q: "Une association de Chicago reproduit le modèle.", a: "Faux", o: ["Vrai", "Faux"], hint: "C'est une association de Boston." },
      { q: "Un enseignant économise environ 23 000 dollars par an.", a: "Vrai", o: ["Vrai", "Faux"], hint: "Grâce au logement." },
      { q: "Une des maisons s'appelle « la lanterne ».", a: "Vrai", o: ["Vrai", "Faux"], hint: "Un beau symbole." }
    ]
  };

  // ---- 3.10 Mystery words & studio prompts -----------------------
  const MYSTERY = [
    { w: "LANTERNE", en: "the name of one of the village houses (a lantern)" },
    { w: "LOGEMENT", en: "housing" },
    { w: "ENFANTS", en: "children" },
    { w: "VILLAGE", en: "five houses together" },
    { w: "CRÈCHE", en: "daycare for babies" },
    { w: "ARCHITECTURE", en: "what the Yale students study" },
    { w: "COMMUNAUTÉ", en: "community" },
    { w: "BÉNÉVOLE", en: "a volunteer" },
    { w: "CONCOURS", en: "a competition" },
    { w: "FIERTÉ", en: "pride" },
    { w: "CINÉMA", en: "what the new campus used to be" },
    { w: "JOYEUSES FÊTES", en: "Happy holidays!" }
  ];

  const STUDIO = [
    { t: "1. Présentez-vous", en: "Introduce yourself: name, spouse, where you live.", help: "Je m'appelle… · Ma femme / Mon mari s'appelle… · Nous habitons…", model: "Bonjour ! Je m'appelle Greg. Ma femme s'appelle Susan. Nous habitons dans le Connecticut, près de New Haven." },
    { t: "2. Expliquez le Friends Center for Children", en: "Explain what the center is and who it serves.", help: "C'est une association… · Le centre accueille… · Ses valeurs sont…", model: "Le Friends Center for Children est une association à but non lucratif de New Haven. Le centre accueille des enfants de trois mois à cinq ans. Ses valeurs sont les valeurs quakers." },
    { t: "3. Expliquez l'initiative de logement", en: "Explain the housing initiative and why it matters.", help: "Les éducateurs ne gagnent pas… · Alors… · Grâce au logement…", model: "Les éducateurs ne gagnent pas assez d'argent et les loyers sont chers. Alors, le centre offre un logement sans loyer aux enseignants. Grâce au logement, ils économisent environ 23 000 dollars par an." },
    { t: "4. Racontez votre succès (passé composé)", en: "Tell your success story in the past tense.", help: "Nous avons gagné… · Les étudiants ont construit… · Nous sommes allés…", model: "En 2024, nous sommes allés à Harvard et notre initiative a gagné le prix du public. Les étudiants de Yale ont construit cinq maisons, et une association de Boston a décidé de reproduire notre modèle." },
    { t: "5. Parlez de l'avenir", en: "Talk about your hopes for the future.", help: "Pour l'avenir, nous voulons… · Il faut…", model: "Pour l'avenir, nous voulons aider d'autres villes à faire la même chose. Il faut mieux payer les éducateurs et aider toutes les familles." },
    { t: "6. Souhaitez de bonnes fêtes", en: "Wish your family (or Tisha!) happy holidays.", help: "Joyeuses fêtes… · Je vous souhaite… · Merci du fond du cœur…", model: "Joyeuses fêtes à toute la famille ! Je vous souhaite une très belle année 2027, pleine de santé et de bonheur. Merci du fond du cœur." }
  ];

  /* ------------------------------------------------------------
     4. RENDERING
  ------------------------------------------------------------ */

  // ---- 4.1 Village SVG -------------------------------------------
  function villageSVG(idPrefix, lit = 10) {
    const houses = [
      { x: 30, w: 120, h: 110, roof: "#C2603F", wall: "#F2E8D5" },
      { x: 175, w: 110, h: 140, roof: "#9C7248", wall: "#E3ECE1" },
      { x: 310, w: 100, h: 175, roof: "#E3A73B", wall: "#FFFDF8", lantern: true },
      { x: 435, w: 115, h: 125, roof: "#6F8F73", wall: "#F7E1D8" },
      { x: 575, w: 120, h: 105, roof: "#C2603F", wall: "#FCEFD3" }
    ];
    const base = 230;
    let n = 0;
    let s = `<svg class="village-svg" viewBox="0 0 725 250" role="img" aria-label="Un village de cinq maisons aux fenêtres allumées">`;
    s += `<rect x="0" y="${base}" width="725" height="20" fill="#1B2F23"/>`;
    s += `<ellipse cx="362" cy="${base + 2}" rx="380" ry="10" fill="#2E4A37"/>`;
    houses.forEach((h) => {
      const top = base - h.h;
      s += `<rect x="${h.x}" y="${top}" width="${h.w}" height="${h.h}" rx="4" fill="${h.wall}"/>`;
      s += `<polygon points="${h.x - 10},${top + 2} ${h.x + h.w / 2},${top - 45} ${h.x + h.w + 10},${top + 2}" fill="${h.roof}"/>`;
      if (h.lantern) s += `<circle cx="${h.x + h.w / 2}" cy="${top - 18}" r="7" fill="#F6C661" style="filter:drop-shadow(0 0 8px #F6C661)"/>`;
      const ww = 24, wh = 30;
      [[h.x + h.w * 0.25 - ww / 2, top + h.h * 0.28], [h.x + h.w * 0.75 - ww / 2, top + h.h * 0.28]].forEach(([x, y]) => {
        s += `<rect class="win${n < lit ? " lit" : ""}" id="${idPrefix}-w${n}" x="${x}" y="${y}" width="${ww}" height="${wh}" rx="3"/>`;
        n++;
      });
      s += `<rect x="${h.x + h.w / 2 - 12}" y="${base - 42}" width="24" height="42" rx="3" fill="${h.roof}" opacity=".85"/>`;
    });
    // little trees
    [[160, 0.9], [298, 0.7], [422, 0.8], [562, 0.75], [705, 0.85]].forEach(([x, k]) => {
      s += `<polygon points="${x - 12 * k},${base} ${x},${base - 50 * k} ${x + 12 * k},${base}" fill="#34553F"/>`;
    });
    s += `</svg>`;
    return s;
  }

  function renderHero() {
    $("#hero-village").innerHTML = villageSVG("hero", 10);
    const stars = $("#stars");
    for (let i = 0; i < 40; i++) {
      const st = document.createElement("span");
      st.style.left = Math.random() * 100 + "%";
      st.style.top = Math.random() * 55 + "%";
      st.style.animationDelay = Math.random() * 3 + "s";
      stars.appendChild(st);
    }
    const snow = $("#snow");
    for (let i = 0; i < 28; i++) {
      const f = document.createElement("i");
      f.style.left = Math.random() * 100 + "%";
      f.style.animationDuration = 7 + Math.random() * 8 + "s";
      f.style.animationDelay = -Math.random() * 10 + "s";
      f.style.opacity = 0.4 + Math.random() * 0.5;
      const sz = 3 + Math.random() * 4;
      f.style.width = f.style.height = sz + "px";
      snow.appendChild(f);
    }
  }

  // ---- 4.2 Letter ---------------------------------------------------
  function renderLetter() {
    const build = (arr, lang) => arr.map((p, i) => `<p>${esc(p)}${lang === "fr" && i > 0 ? " " + sp(p) : ""}</p>`).join("") + `<p class="sign">Tisha</p><p class="ps">${esc(LETTER_PS[lang])}</p>`;
    $("#letter-en").innerHTML = build(LETTER_EN, "en");
    $("#letter-fr").innerHTML = build(LETTER_FR, "fr");
    $$("[data-letter]").forEach((b) => b.addEventListener("click", () => {
      $$("[data-letter]").forEach((x) => x.classList.toggle("active", x === b));
      $("#letter-en").hidden = b.dataset.letter !== "en";
      $("#letter-fr").hidden = b.dataset.letter !== "fr";
    }));
  }

  // ---- 4.3 Story ----------------------------------------------------
  function renderStory() {
    const all = STORY.map((s) => s.fr).join(" ");
    $("#story").innerHTML = `<div class="kicker">Lecture · niveau A2</div><h3>Notre histoire</h3>
      <div class="btn-row" style="margin:0 0 14px"><button class="btn gold small" data-say="${esc(all)}">🔊 Écouter tout le texte</button><button class="btn ghost small" data-say="${esc(all)}" data-rate="0.72">🐢 Lentement</button></div>` +
      STORY.map((s) => `<div class="line">${sp(s.fr)}<div><div>${esc(s.fr)}</div><div class="en">${esc(s.en)}</div></div></div>`).join("");
    $("#facts").innerHTML = FACTS.map((f) => `<div class="fact"><b>${esc(f.n)}</b><span>${esc(f.fr)}</span><span class="en">${esc(f.en)}</span></div>`).join("");
    $("#press").innerHTML = PRESS.map((p) => `<div class="line ex-line">${sp(p.fr)}<div>${esc(p.fr)}<div class="en">${esc(p.en)}</div></div></div>`).join("") +
      `<p class="sources">Sources : friendscenterforchildren.org, Yale News (oct. 2025), CT Public (oct. 2026), New Haven Independent, Harvard Zaentz Innovation Challenge 2024.</p>`;
    renderExercise(STORY_EX, $("#ex-story"));
  }

  // ---- 4.4 Vocabulary -------------------------------------------------
  function renderVocab() {
    const sel = $("#vocab-cat");
    sel.innerHTML = `<option value="all">✨ Tous les mots (${VOCAB.length})</option>` + CATS.map((c) => `<option value="${c.id}">${esc(c.label)} — ${esc(c.en)}</option>`).join("");
    const draw = () => {
      const c = sel.value, q = noAccent($("#vocab-search").value || "");
      const list = VOCAB.filter((v) => (c === "all" || v.c === c) && (!q || noAccent(v.fr + " " + v.en).includes(q)));
      $("#vocab-grid").innerHTML = list.length ? list.map((v) => `
        <div class="vcard" data-g="${v.g}">
          <div class="top"><span class="icon">${v.i}</span><div style="flex:1"><div class="fr">${esc(v.fr)}</div><div class="tr">${esc(v.en)}</div></div>${sp(v.fr)}</div>
          <div class="ex">${esc(v.ex)} ${sp(v.ex)}<div class="en">${esc(v.exen)}</div></div>
        </div>`).join("") : `<p>Aucun mot trouvé. <span class="en">No word found.</span></p>`;
    };
    sel.addEventListener("change", draw);
    $("#vocab-search").addEventListener("input", draw);
    draw();

    const ps = $("#phrase-cat");
    const keys = Object.keys(PHRASES);
    ps.innerHTML = keys.map((k, i) => `<option value="${i}">${esc(k)}</option>`).join("");
    const drawP = () => {
      const k = keys[+ps.value];
      $("#phrase-list").innerHTML = `<h3>${esc(k)}</h3>` + PHRASES[k].map(([fr, en]) => `<div class="ex-line">${spBoth(fr)}<div><b>${esc(fr)}</b><div class="en">${esc(en)}</div></div></div>`).join("");
    };
    ps.addEventListener("change", drawP);
    drawP();
  }

  // ---- 4.5 Grammar ------------------------------------------------------
  const EX_BY_ID = () => Object.fromEntries(EXERCISES.concat(FINAL_EX).map((e) => [e.id, e]));
  let currentStep = 0;
  function showStep(i) {
    currentStep = i;
    $$(".rule-step").forEach((st, k) => st.classList.toggle("active", k === i));
    $$(".step-btn").forEach((bt, k) => bt.classList.toggle("active", k === i));
    const top = $("#rule-nav"); if (top) top.scrollIntoView({ behavior: "smooth", block: "start" });
  }
  function renderRules() {
    const byId = EX_BY_ID();
    $("#rule-nav").innerHTML = RULES.map((r, i) => `<button class="step-btn" type="button" data-step="${i}"><span class="num">${i + 1}</span>${r.icon} ${esc(r.title.replace(/^\d+\.\s*/, "").split(":")[0].trim())}</button>`).join("") +
      `<button class="step-btn" type="button" data-goto-final><span class="num">🎯</span> Révision finale</button>`;
    $("#rules").innerHTML = RULES.map((r, i) => `
      <div class="rule-step" data-rule="${r.id}">
        <article class="card rule" id="${r.id}">
          <div class="kicker">Étape ${i + 1} sur ${RULES.length} · la règle</div>
          <h3>${r.icon} ${esc(r.title)}</h3>
          <p class="en" style="display:block;font-style:normal;color:var(--muted)"><b>In short:</b> ${esc(r.en)}</p>
          ${r.body}
          <h4>🔊 Écoutez les exemples</h4>
          ${r.ex.map((e) => `<div class="ex-line">${spBoth(e)} <span>${esc(e)}</span></div>`).join("")}
        </article>
        <div class="step-label">✏️ Pratiquez cette règle <span class="en" style="font-size:.9rem">Practise this rule, from easier to harder</span></div>
        <div class="rule-ex" data-mount="${r.id}"></div>
        <div class="step-nav">
          ${i > 0 ? `<button class="btn ghost" type="button" data-step="${i - 1}">← Règle précédente</button>` : "<span></span>"}
          ${i < RULES.length - 1 ? `<button class="btn gold" type="button" data-step="${i + 1}">Règle suivante : ${esc(RULES[i + 1].title.replace(/^\d+\.\s*/, "").split(":")[0].trim())} →</button>` : `<button class="btn gold" type="button" data-goto-final>🎯 Révision finale →</button>`}
        </div>
      </div>`).join("");
    RULES.forEach((r) => {
      const mount = $(`[data-mount="${r.id}"]`);
      (r.exs || []).forEach((id) => renderExercise(byId[id], mount));
    });
    ["click", "change", "keyup"].forEach((ev) => $("#rules").addEventListener(ev, () => setTimeout(markDone, 0)));
    showStep(currentStep);
  }
  function markDone() {
    RULES.forEach((r, i) => {
      const ok = (r.exs || []).every((id) => progress[id] && progress[id].answered.size === progress[id].total);
      const bt = $$(".step-btn")[i]; if (bt) bt.classList.toggle("done", ok);
    });
  }
  document.addEventListener("click", (e) => {
    const st = e.target.closest("[data-step]");
    if (st) { showStep(+st.dataset.step); return; }
    if (e.target.closest("[data-goto-final]")) { const t = $('[data-panel="p-exercices"]'); if (t) t.click(); }
  });

  // ---- 4.6 Presentation builder & models --------------------------------
  let who = "greg";
  function renderBuilder() {
    const box = $("#builder");
    box.innerHTML = `<div class="builder-row"><label>👤 Qui parle ?</label>
        <select id="b-who"><option value="greg">Greg</option><option value="susan">Susan</option></select></div>` +
      BUILDER.map((r) => `<div class="builder-row"><label for="b-${r.id}">${esc(r.label)}</label>
        <select id="b-${r.id}">${r.opts.map((o, i) => `<option value="${i}">${esc((o.fr || o.m).slice(0, 70))}${(o.fr || o.m).length > 70 ? "…" : ""}</option>`).join("")}</select></div>`).join("");
    const update = () => {
      const w = $("#b-who").value;
      const g = w === "greg" ? "m" : "f";
      const parts = [w === "greg" ? "Bonjour ! Je m'appelle Greg. Ma femme s'appelle Susan." : "Bonjour ! Je m'appelle Susan. Mon mari s'appelle Greg."];
      const partsEn = [w === "greg" ? "Hello! My name is Greg. My wife's name is Susan." : "Hello! My name is Susan. My husband's name is Greg."];
      BUILDER.forEach((r) => {
        const o = r.opts[+$("#b-" + r.id).value];
        parts.push(o.fr || o[g]);
        partsEn.push(o.en);
      });
      // update option labels for gender
      BUILDER.forEach((r) => {
        const s = $("#b-" + r.id);
        Array.from(s.options).forEach((op, i) => { const o = r.opts[i]; const t = o.fr || o[g]; op.textContent = t.length > 70 ? t.slice(0, 70) + "…" : t; });
      });
      $("#builder-out").textContent = parts.join(" ");
      $("#builder-out-en").textContent = partsEn.join(" ");
    };
    $$("select", box).forEach((s) => s.addEventListener("change", update));
    update();
    $("#builder-listen").addEventListener("click", () => speak($("#builder-out").textContent));
    $("#builder-slow").addEventListener("click", () => speak($("#builder-out").textContent, 0.7));
    $("#builder-copy").addEventListener("click", () => {
      const txt = $("#builder-out").textContent;
      (navigator.clipboard ? navigator.clipboard.writeText(txt) : Promise.reject()).then(() => toast("📋 Copié ! Collez-le dans un e-mail ou un document."), () => toast("Sélectionnez le texte et copiez-le avec Ctrl+C / ⌘+C."));
    });

    // models
    let lvl = 1, open = false;
    $("#model-who").innerHTML = `<button class="chip-btn active" data-who="greg">👨 Greg</button><button class="chip-btn" data-who="susan">👩 Susan</button>`;
    $("#model-level").innerHTML = [1, 2, 3].map((l) => `<button class="chip-btn${l === 1 ? " active" : ""}" data-lvl="${l}">${["", "🌱 Débutant (A1)", "🌿 Intermédiaire (A2)", "🌳 Avancé (B1)"][l]}</button>`).join("");
    const drawModel = () => {
      const m = MODELS[who][lvl];
      $("#model-box").innerHTML = `<div class="output" style="margin-top:12px">${esc(m.fr)}</div><p class="en">${esc(m.en)}</p>
        <div class="btn-row"><button class="btn gold small" data-say="${esc(m.fr)}">🔊 Écouter</button><button class="btn ghost small" data-say="${esc(m.fr)}" data-rate="0.72">🐢 Lentement</button></div>`;
      $("#model-box").classList.toggle("open", open);
      $("#model-toggle").textContent = open ? "🙈 Masquer le modèle" : "👀 Afficher le modèle";
    };
    $$("[data-who]").forEach((b) => b.addEventListener("click", () => { who = b.dataset.who; $$("[data-who]").forEach((x) => x.classList.toggle("active", x === b)); drawModel(); }));
    $$("[data-lvl]").forEach((b) => b.addEventListener("click", () => { lvl = +b.dataset.lvl; $$("[data-lvl]").forEach((x) => x.classList.toggle("active", x === b)); drawModel(); }));
    $("#model-toggle").addEventListener("click", () => { open = !open; drawModel(); });
    drawModel();

    // Q&A
    $("#qa-list").innerHTML = QA.map((x, i) => `
      <div class="qa">
        <div class="ex-line">${sp(x.q)} <b>${esc(x.q)}</b> <span class="en">— ${esc(x.qen)}</span></div>
        <div class="btn-row" style="margin-top:4px">
          ${["🌱 A1", "🌿 A2", "🌳 B1"].map((l, k) => `<button class="btn ghost small" data-qa="${i}-${k}">${l}</button>`).join("")}
        </div>
        <div class="answer-key" id="qa-${i}"></div>
      </div>`).join("");
    $$("[data-qa]").forEach((b) => b.addEventListener("click", () => {
      const [i, k] = b.dataset.qa.split("-").map(Number);
      const box = $("#qa-" + i);
      const [fr, en] = QA[i].a[k];
      const same = box.dataset.k === String(k) && box.classList.contains("open");
      if (same) { box.classList.remove("open"); return; }
      box.dataset.k = k;
      box.innerHTML = `<div class="ex-line">${spBoth(fr)}<div><b>${esc(fr)}</b><div class="en">${esc(en)}</div></div></div>`;
      box.classList.add("open");
    }));
  }

  // ---- 4.7 Exercise engine -------------------------------------------------
  let lastInput = null;
  const ACCENTS = ["é", "è", "ê", "à", "â", "ç", "î", "ô", "û", "ù", "ë", "ï", "œ"];

  function scoreBadge(ex) { return `${exScore(ex.id)} / ${ex.type === "sort" ? ex.chips.length : ex.items.length}`; }
  function refreshScore(ex, root) {
    const s = $(".score", root); if (s) s.textContent = "Score : " + scoreBadge(ex);
    const p = progress[ex.id];
    if (p && p.answered.size === p.total && !root.dataset.celebrated) {
      root.dataset.celebrated = "1";
      const sc = exScore(ex.id);
      toast(`🏮 Exercice terminé : ${sc} / ${p.total} du premier coup ! ${sc === p.total ? "Parfait !" : "Bravo !"}`);
      if (sc >= p.total * 0.8) confetti();
    }
  }

  function answerKeyHTML(ex) {
    if (ex.type === "sort") return ex.buckets.map((b) => `<b>${esc(b.name)} :</b> ${ex.chips.filter((c) => c.b === b.id).map((c) => esc(c.t)).join(", ")}`).join("<br>");
    if (ex.type === "order") return ex.items.map((it, i) => `${i + 1}. ${esc(it.s)}.`).join("<br>");
    if (ex.type === "gap" || ex.type === "select") return ex.items.map((it, i) => `${i + 1}. ${esc(it.b)} <b>${esc(it.a)}</b> ${esc(it.c)}`).join("<br>");
    return ex.items.map((it, i) => `${i + 1}. ${esc(it.q || it.say)} → <b>${esc(it.a)}</b>`).join("<br>");
  }

  function renderExercise(ex, mount) {
    const total = ex.type === "sort" ? ex.chips.length : ex.items.length;
    regEx(ex.id, total);
    const root = document.createElement("div");
    root.className = "card ex-card";
    root.id = ex.id;
    root.innerHTML = `
      <div class="ex-head"><div><div class="kicker">${esc(ex.tag)}</div><h3>${esc(ex.title)}${ex.lvl ? ` <span class="lvl lvl-${ex.lvl}">${["", "● Facile", "●● Moyen", "●●● Difficile"][ex.lvl]}</span>` : ""}</h3></div><span class="score">Score : 0 / ${total}</span></div>
      <p class="en" style="display:block;font-style:normal;color:var(--muted)">${esc(ex.en)}</p>
      <div class="mini-rule">📌 <b>Règle :</b> ${esc(ex.rule)}</div>
      ${ex.type === "gap" ? `<div class="accent-bar">${ACCENTS.map((a) => `<button type="button" data-acc="${a}">${a}</button>`).join("")}</div>` : ""}
      <div class="ex-body"></div>
      <div class="btn-row">
        <button class="btn ghost small" data-act="key">👀 Afficher les réponses</button>
        <button class="btn ghost small" data-act="reset">↺ Recommencer</button>
      </div>
      <div class="answer-key">${answerKeyHTML(ex)}</div>`;
    const body = $(".ex-body", root);
    const builders = { mcq: buildMCQ, listen: buildMCQ, gap: buildGap, select: buildSelect, sort: buildSort, order: buildOrder };
    builders[ex.type](ex, body, root);
    $('[data-act="key"]', root).addEventListener("click", (e) => {
      const k = $(".answer-key", root); k.classList.toggle("open");
      e.currentTarget.textContent = k.classList.contains("open") ? "🙈 Masquer les réponses" : "👀 Afficher les réponses";
    });
    $('[data-act="reset"]', root).addEventListener("click", () => {
      const fresh = document.createElement("div");
      root.replaceWith(fresh);
      renderExercise(ex, fresh);
      fresh.replaceWith(fresh.firstChild);
    });
    $$("[data-acc]", root).forEach((b) => b.addEventListener("mousedown", (e) => e.preventDefault()));
    $$("[data-acc]", root).forEach((b) => b.addEventListener("click", () => {
      const inp = lastInput && root.contains(lastInput) ? lastInput : $(".gap-input:not([disabled])", root);
      if (!inp) return;
      const s = inp.selectionStart ?? inp.value.length, e2 = inp.selectionEnd ?? inp.value.length;
      inp.value = inp.value.slice(0, s) + b.dataset.acc + inp.value.slice(e2);
      inp.focus(); inp.setSelectionRange(s + 1, s + 1);
    }));
    mount.appendChild(root);
    updateProgress();
  }

  function fbHTML(ok, hint, extra = "") {
    return ok ? `<span class="fb ok">✅ ${pick(praise)} ${extra}</span>` : `<span class="fb no">❌ ${pick(oops)}<span class="hint">💡 ${esc(hint || "Relisez la règle.")}</span></span>`;
  }

  function buildMCQ(ex, body, root) {
    ex.items.forEach((it, idx) => {
      const d = document.createElement("div");
      d.className = "item";
      const qText = ex.type === "listen"
        ? `<span>${idx + 1}.</span> ${sp(it.say)} ${spSlow(it.say)} <span>Écoutez, puis choisissez.</span>`
        : `<span>${idx + 1}.</span> <span>${esc(it.q)}</span> ${/[a-zé]/i.test(it.q) && it.q.length > 12 ? sp(it.q.replace(/_+/g, "…")) : ""}`;
      d.innerHTML = `<div class="q">${qText}</div><div class="opts">${shuffleOpts(it.o, it.a).map((o) => `<button type="button" class="opt">${esc(o)}</button>`).join("")}</div><div class="fb"></div>`;
      let tried = false;
      $$(".opt", d).forEach((b) => b.addEventListener("click", () => {
        const ok = b.textContent === it.a;
        if (!tried) { record(ex.id, idx, ok); tried = true; }
        if (ok) {
          b.classList.add("right");
          $$(".opt", d).forEach((x) => (x.disabled = true));
          $(".fb", d).innerHTML = fbHTML(true);
          if (ex.type !== "listen" && /^[A-ZÀ-Ü]/.test(it.a) && it.a.length > 12) speak(it.a);
          answered(ex.id, idx);
          refreshScore(ex, root);
        } else {
          b.classList.add("wrong"); b.disabled = true;
          $(".fb", d).innerHTML = fbHTML(false, it.hint || "Écoutez encore une fois avec 🐢.");
        }
      }));
      body.appendChild(d);
    });
  }

  function buildGap(ex, body, root) {
    ex.items.forEach((it, idx) => {
      const d = document.createElement("div");
      d.className = "item";
      const full = `${it.b} ${it.a} ${it.c}`.trim();
      d.innerHTML = `<div class="q"><span>${idx + 1}.</span> <span>${esc(it.b)}</span>
        <input class="gap-input" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Réponse" placeholder="(${esc(it.v)})">
        <span>${esc(it.c)}</span>
        <button class="btn small" type="button">Vérifier</button></div>
        <div class="en">${esc(it.en || "")}</div><div class="fb"></div>`;
      const inp = $("input", d), btn = $("button", d);
      let tried = false;
      inp.addEventListener("focus", () => (lastInput = inp));
      const check = () => {
        const v = inp.value;
        if (!v.trim()) { $(".fb", d).innerHTML = `<span class="fb no">✍️ Écrivez votre réponse d'abord.</span>`; return; }
        const answers = Array.isArray(it.a) ? it.a : [it.a];
        if (answers.some((a) => norm(a) === norm(v))) {
          if (!tried) { record(ex.id, idx, true); tried = true; }
          inp.classList.remove("wrong"); inp.classList.add("right"); inp.disabled = true; btn.disabled = true;
          $(".fb", d).innerHTML = fbHTML(true) + " " + sp(full);
          answered(ex.id, idx); refreshScore(ex, root);
        } else if (answers.some((a) => noAccent(a) === noAccent(v))) {
          inp.classList.add("wrong");
          $(".fb", d).innerHTML = `<span class="fb no">🟡 Presque ! Vérifiez les accents.<span class="hint">💡 Utilisez les boutons é, è, ê… au-dessus. <span class="en">Almost: check the accents.</span></span></span>`;
        } else {
          if (!tried) { record(ex.id, idx, false); tried = true; }
          inp.classList.add("wrong");
          $(".fb", d).innerHTML = fbHTML(false, it.hint);
        }
      };
      btn.addEventListener("click", check);
      inp.addEventListener("keydown", (e) => { if (e.key === "Enter") check(); });
      body.appendChild(d);
    });
  }

  function buildSelect(ex, body, root) {
    ex.items.forEach((it, idx) => {
      const d = document.createElement("div");
      d.className = "item";
      d.innerHTML = `<div class="q"><span>${idx + 1}.</span> <span>${esc(it.b)}</span>
        <select class="gap-select" aria-label="Choisissez"><option value="">— choisir —</option>${shuffleOpts(it.o, it.a).map((o) => `<option>${esc(o)}</option>`).join("")}</select>
        <span>${esc(it.c)}</span></div><div class="en">${esc(it.en || "")}</div><div class="fb"></div>`;
      const s = $("select", d);
      let tried = false;
      s.addEventListener("change", () => {
        if (!s.value) return;
        const ok = s.value === it.a;
        if (!tried) { record(ex.id, idx, ok); tried = true; }
        s.classList.toggle("right", ok); s.classList.toggle("wrong", !ok);
        if (ok) {
          s.disabled = true;
          const full = `${it.b.replace(/→\s*$/, "")} ${it.a} ${it.c}`.replace(/\s+/g, " ").trim();
          $(".fb", d).innerHTML = fbHTML(true) + " " + sp(full);
          answered(ex.id, idx); refreshScore(ex, root);
        } else {
          $(".fb", d).innerHTML = fbHTML(false, it.hint);
        }
      });
      body.appendChild(d);
    });
  }

  function buildSort(ex, body, root) {
    body.innerHTML = `<div class="pool" aria-label="Mots à classer"></div><div class="buckets">${ex.buckets.map((b) => `
      <div class="bucket" data-b="${b.id}"><h5>${esc(b.name)} <small class="en">(${esc(b.en)})</small></h5><div class="drop"></div></div>`).join("")}</div>
      <div class="btn-row"><button class="btn gold" type="button" data-act="check">✔️ Vérifier</button></div><div class="fb"></div>`;
    const pool = $(".pool", body);
    let selected = null;
    const tried = new Set();
    shuffle(ex.chips).forEach((c) => {
      const chip = document.createElement("span");
      chip.className = "chip"; chip.textContent = c.t; chip.draggable = true; chip.dataset.b = c.b; chip.tabIndex = 0;
      chip.dataset.key = ex.chips.indexOf(c);
      chip.addEventListener("dragstart", (e) => { if (chip.classList.contains("right")) { e.preventDefault(); return; } e.dataTransfer.setData("text/plain", chip.dataset.key); selected = chip; });
      const select = () => {
        if (chip.classList.contains("right")) return;
        if (chip.parentElement !== pool) { pool.appendChild(chip); chip.classList.remove("wrong", "sel"); selected = null; return; }
        $$(".chip.sel", body).forEach((x) => x !== chip && x.classList.remove("sel"));
        chip.classList.toggle("sel"); selected = chip.classList.contains("sel") ? chip : null;
        $$(".bucket", body).forEach((b) => b.classList.toggle("target", !!selected));
      };
      chip.addEventListener("click", select);
      chip.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); select(); } });
      pool.appendChild(chip);
    });
    $$(".bucket", body).forEach((b) => {
      const drop = $(".drop", b);
      b.addEventListener("dragover", (e) => { e.preventDefault(); b.classList.add("over"); });
      b.addEventListener("dragleave", () => b.classList.remove("over"));
      b.addEventListener("drop", (e) => { e.preventDefault(); b.classList.remove("over"); if (selected) { drop.appendChild(selected); selected.classList.remove("sel", "wrong"); selected = null; } });
      b.addEventListener("click", (e) => {
        if (e.target.classList.contains("chip")) return;
        if (selected) { drop.appendChild(selected); selected.classList.remove("sel", "wrong"); selected = null; $$(".bucket", body).forEach((x) => x.classList.remove("target")); }
      });
    });
    $('[data-act="check"]', body).addEventListener("click", () => {
      let placed = 0, good = 0, bad = 0;
      $$(".bucket", body).forEach((b) => {
        $$(".chip", b).forEach((chip) => {
          if (chip.classList.contains("right")) return;
          placed++;
          const ok = chip.dataset.b === b.dataset.b;
          const k = chip.dataset.key;
          if (!tried.has(k)) { record(ex.id, k, ok); tried.add(k); }
          if (ok) { chip.classList.add("right"); chip.draggable = false; good++; answered(ex.id, k); }
          else { bad++; chip.classList.add("wrong"); setTimeout(() => { pool.appendChild(chip); }, 700); }
        });
      });
      const fb = $(":scope > .fb", body);
      if (!placed) fb.innerHTML = `<span class="fb no">✋ Placez d'abord des mots dans les boîtes. <span class="en">Place some words first.</span></span>`;
      else if (!bad) fb.innerHTML = `<span class="fb ok">✅ ${pick(praise)} ${good} mot(s) bien classé(s).</span>`;
      else fb.innerHTML = `<span class="fb no">❌ ${bad} mot(s) à revoir : ils retournent dans la réserve.<span class="hint">💡 ${esc(ex.rule)}</span></span>`;
      refreshScore(ex, root);
    });
  }

  function buildOrder(ex, body, root) {
    ex.items.forEach((it, idx) => {
      const d = document.createElement("div");
      d.className = "item";
      const words = it.s.split(" ");
      let sh = shuffle(words); let guard = 0;
      while (sh.join(" ") === it.s && guard++ < 10) sh = shuffle(words);
      d.innerHTML = `<div class="q"><span>${idx + 1}.</span> <span class="en" style="display:inline">${esc(it.en)}</span></div>
        <div class="answer-line"></div><div class="pool"></div>
        <div class="btn-row"><button class="btn small" type="button" data-a="check">✔️ Vérifier</button><button class="btn ghost small" type="button" data-a="clear">⌫ Effacer</button></div><div class="fb"></div>`;
      const line = $(".answer-line", d), pool = $(".pool", d);
      sh.forEach((w) => {
        const c = document.createElement("span");
        c.className = "chip"; c.textContent = w; c.tabIndex = 0;
        const mv = () => { if (line.classList.contains("right")) return; (c.parentElement === pool ? line : pool).appendChild(c); line.classList.remove("wrong"); };
        c.addEventListener("click", mv);
        c.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); mv(); } });
        pool.appendChild(c);
      });
      let tried = false;
      $('[data-a="check"]', d).addEventListener("click", () => {
        if (pool.children.length) { $(".fb", d).innerHTML = `<span class="fb no">✋ Utilisez tous les mots. <span class="en">Use all the words.</span></span>`; return; }
        const got = $$(".chip", line).map((c) => c.textContent).join(" ");
        const ok = got === it.s;
        if (!tried) { record(ex.id, idx, ok); tried = true; }
        line.classList.toggle("right", ok); line.classList.toggle("wrong", !ok);
        if (ok) { $(".fb", d).innerHTML = fbHTML(true) + " " + sp(it.s); answered(ex.id, idx); refreshScore(ex, root); speak(it.s); }
        else {
          const firstWrong = words.findIndex((w, i) => $$(".chip", line)[i].textContent !== w);
          $(".fb", d).innerHTML = fbHTML(false, `Le mot n° ${firstWrong + 1} n'est pas à la bonne place. La phrase commence par « ${words[0]} ».`);
        }
      });
      $('[data-a="clear"]', d).addEventListener("click", () => { if (line.classList.contains("right")) return; $$(".chip", line).forEach((c) => pool.appendChild(c)); line.classList.remove("wrong"); });
      body.appendChild(d);
    });
  }

  const FINAL_IDS = ["ex-mix1", "ex-order", "ex-mix2"];
  const VOCAB_EX_IDS = ["ex-vocab-sort", "ex-mot"];
  function renderExercises() {
    const byId = EX_BY_ID();
    const mount = $("#exercises");
    FINAL_IDS.forEach((id) => renderExercise(byId[id], mount));
    VOCAB_EX_IDS.forEach((id) => renderExercise(byId[id], $("#vocab-ex")));
    $("#ex-jump").innerHTML = FINAL_IDS.map((id) => `<option value="${id}">${esc(byId[id].title)}</option>`).join("");
    $("#ex-jump").onchange = ((e) => document.getElementById(e.target.value).scrollIntoView({ behavior: "smooth" }));
  }

  // ---- 4.8 Games -------------------------------------------------------------
  const wordPool = () => VOCAB.filter((v) => v.fr.length < 34);

  function makeQuestion(pool, dir) {
    const it = pick(pool);
    const others = shuffle(pool.filter((v) => v !== it && v.en !== it.en)).slice(0, 3);
    if (dir === "fr") return { prompt: it.fr, say: it.fr, a: it.en, o: shuffle([it.en, ...others.map((o) => o.en)]) };
    return { prompt: it.en, say: null, a: it.fr, o: shuffle([it.fr, ...others.map((o) => o.fr)]), speakAnswer: it.fr };
  }

  function gameVillage() {
    const el = $("#g-village");
    let lit = 0, qn = 0, errors = 0, used = new Set();
    const start = () => { lit = 0; qn = 0; errors = 0; used = new Set(); draw(); };
    const draw = () => {
      if (lit >= 10) {
        el.innerHTML = `<h3>🏘️ Allumez le village</h3><div class="village-game">${villageSVG("gv", 10)}</div>
          <p class="big-q">🎉 Toutes les fenêtres sont allumées !</p><p>Vous avez répondu en ${qn} questions (${errors} erreur${errors > 1 ? "s" : ""}). Joyeuses fêtes !<span class="en"> Every window is lit. Happy holidays!</span></p>
          <div class="btn-row"><button class="btn gold" id="gv-restart">↺ Rejouer</button></div>`;
        $("#gv-restart").addEventListener("click", start);
        confetti();
        return;
      }
      const pool = wordPool().filter((v) => !used.has(v.fr));
      const q = makeQuestion(pool.length > 4 ? pool : wordPool(), Math.random() < 0.5 ? "fr" : "en");
      used.add(q.say || q.speakAnswer);
      qn++;
      el.innerHTML = `<h3>🏘️ Allumez le village</h3>
        <p class="en" style="display:block;font-style:normal;color:var(--muted)">Each right answer lights a window. Light all 10 windows of the teachers' village!</p>
        <div class="village-game">${villageSVG("gv", lit)}</div>
        <div class="game-stats"><span class="stat">💡 Fenêtres : ${lit} / 10</span><span class="stat">❓ Question ${qn}</span><span class="stat">❌ Erreurs : ${errors}</span></div>
        <div class="big-q">${q.say ? sp(q.say) : "🇬🇧"} ${esc(q.prompt)}</div>
        <p>${q.say ? "Que veut dire ce mot ? <span class='en'>What does it mean?</span>" : "Comment dit-on en français ? <span class='en'>How do you say it in French?</span>"}</p>
        <div class="opts">${q.o.map((o) => `<button class="opt" type="button">${esc(o)}</button>`).join("")}</div><div class="fb"></div>`;
      $$(".opt", el).forEach((b) => b.addEventListener("click", () => {
        if (b.textContent === q.a) {
          b.classList.add("right"); $$(".opt", el).forEach((x) => (x.disabled = true));
          if (q.speakAnswer) speak(q.speakAnswer);
          const w = $("#gv-w" + lit); if (w) w.classList.add("lit");
          lit++;
          $(".fb", el).innerHTML = `<span class="fb ok">✅ ${pick(praise)} Une fenêtre s'allume !</span>`;
          setTimeout(draw, 1100);
        } else {
          errors++; b.classList.add("wrong"); b.disabled = true;
          $(".fb", el).innerHTML = `<span class="fb no">❌ ${pick(oops)} Essayez encore.</span>`;
        }
      }));
    };
    start();
  }

  function gameMemory() {
    const el = $("#g-memory");
    let cat = "all";
    const start = () => {
      const pool = shuffle(VOCAB.filter((v) => (cat === "all" || v.c === cat) && v.fr.length < 30)).slice(0, 6);
      const cards = shuffle(pool.flatMap((v, i) => [{ k: i, t: v.fr, side: "fr" }, { k: i, t: v.en, side: "en" }]));
      let open = [], moves = 0, found = 0, lock = false;
      el.innerHTML = `<h3>🃏 Mémoire</h3>
        <p class="en" style="display:block;font-style:normal;color:var(--muted)">Find the pairs: a French word and its English meaning. French cards are read aloud.</p>
        <div class="filter-row"><label><b>Catégorie :</b></label><select id="mem-cat"><option value="all">✨ Tous</option>${CATS.map((c) => `<option value="${c.id}"${c.id === cat ? " selected" : ""}>${esc(c.label)}</option>`).join("")}</select>
        <button class="btn small gold" id="mem-new">↺ Nouvelle partie</button></div>
        <div class="game-stats"><span class="stat" id="mem-moves">Coups : 0</span><span class="stat" id="mem-found">Paires : 0 / 6</span></div>
        <div class="memory-grid">${cards.map((c, i) => `<button class="mcard" type="button" data-i="${i}" aria-label="Carte"><div class="inner"><div class="face back">🏮</div><div class="face front${c.side === "en" ? " en-side" : ""}">${esc(c.t)}</div></div></button>`).join("")}</div>`;
      $("#mem-cat").addEventListener("change", (e) => { cat = e.target.value; start(); });
      $("#mem-new").addEventListener("click", start);
      $$(".mcard", el).forEach((b) => b.addEventListener("click", () => {
        const i = +b.dataset.i, c = cards[i];
        if (lock || b.classList.contains("flip") || b.classList.contains("done")) return;
        b.classList.add("flip");
        if (c.side === "fr") speak(c.t);
        open.push({ b, c });
        if (open.length === 2) {
          moves++; $("#mem-moves").textContent = "Coups : " + moves;
          const [x, y] = open;
          if (x.c.k === y.c.k) {
            x.b.classList.add("done"); y.b.classList.add("done"); open = []; found++;
            $("#mem-found").textContent = `Paires : ${found} / 6`;
            if (found === 6) { toast(`🎉 Bravo ! Toutes les paires en ${moves} coups.`); confetti(); }
          } else {
            lock = true;
            setTimeout(() => { x.b.classList.remove("flip"); y.b.classList.remove("flip"); open = []; lock = false; }, 1100);
          }
        }
      }));
    };
    start();
  }

  function gameSpeed() {
    const el = $("#g-speed");
    let timer = null;
    const best = () => +(localStorage.getItem("lanterne-speed-best") || 0);
    const intro = () => {
      clearInterval(timer);
      el.innerHTML = `<h3>⏱️ Contre la montre</h3>
        <p>60 secondes : traduisez un maximum de mots ! <span class="en">60 seconds: translate as many words as you can. Take turns: Greg, then Susan!</span></p>
        <div class="game-stats"><span class="stat">🏆 Record : ${best()}</span></div>
        <div class="btn-row"><button class="btn gold" id="sp-go">▶️ Partez !</button></div>`;
      $("#sp-go").addEventListener("click", run);
    };
    const run = () => {
      let t = 60, score = 0, wrong = 0;
      el.innerHTML = `<h3>⏱️ Contre la montre</h3>
        <div class="game-stats"><span class="stat" id="sp-t">⏱️ 60 s</span><span class="stat" id="sp-s">✅ 0</span><span class="stat" id="sp-w">❌ 0</span></div>
        <div class="timer-bar"><div class="timer-fill" id="sp-bar"></div></div><div id="sp-q"></div>`;
      const next = () => {
        const q = makeQuestion(wordPool(), "fr");
        $("#sp-q").innerHTML = `<div class="big-q">${esc(q.prompt)}</div><div class="opts">${q.o.map((o) => `<button class="opt" type="button">${esc(o)}</button>`).join("")}</div>`;
        $$("#sp-q .opt").forEach((b) => b.addEventListener("click", () => {
          if (b.textContent === q.a) { score++; b.classList.add("right"); } else { wrong++; b.classList.add("wrong"); }
          $("#sp-s").textContent = "✅ " + score; $("#sp-w").textContent = "❌ " + wrong;
          $$("#sp-q .opt").forEach((x) => (x.disabled = true));
          setTimeout(() => { if (t > 0) next(); }, 350);
        }));
      };
      next();
      timer = setInterval(() => {
        t--;
        const tt = $("#sp-t"); if (!tt) { clearInterval(timer); return; }
        tt.textContent = `⏱️ ${t} s`; $("#sp-bar").style.width = (t / 60) * 100 + "%";
        if (t <= 0) {
          clearInterval(timer);
          const rec = score > best();
          if (rec) localStorage.setItem("lanterne-speed-best", score);
          el.innerHTML = `<h3>⏱️ Temps écoulé !</h3><p class="big-q">${score} bonne${score > 1 ? "s" : ""} réponse${score > 1 ? "s" : ""} ${rec ? "🏆 Nouveau record !" : ""}</p>
            <p>${wrong} erreur(s). <span class="en">Pass it to your partner and try to beat the score!</span></p>
            <div class="btn-row"><button class="btn gold" id="sp-again">↺ Rejouer</button></div>`;
          if (rec && score > 0) confetti();
          $("#sp-again").addEventListener("click", run);
        }
      }, 1000);
    };
    intro();
    gameSpeed.stop = () => { clearInterval(timer); intro(); };
  }

  function gameMot() {
    const el = $("#g-mot");
    let order = shuffle(MYSTERY), idx = 0;
    const LIVES = 7;
    const base = (ch) => ch.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    const play = () => {
      const item = order[idx % order.length];
      const guessed = new Set();
      let miss = 0, over = false;
      const draw = () => {
        const letters = [...item.w];
        const win = letters.every((ch) => ch === " " || guessed.has(base(ch)));
        const lose = miss >= LIVES;
        over = win || lose;
        el.innerHTML = `<h3>🏮 Le mot mystère</h3>
          <p class="en" style="display:block;font-style:normal;color:var(--muted)">Guess the word letter by letter. Each wrong letter puts out a lantern. Accents are found automatically (E finds É, È, Ê).</p>
          <div class="lantern-meter" aria-label="Lanternes restantes">${Array.from({ length: LIVES }, (_, i) => `<span class="${i < LIVES - miss ? "" : "off"}">🏮</span>`).join("")}</div>
          <p><b>Indice :</b> ${esc(item.en)}</p>
          <div class="word-slots">${letters.map((ch) => ch === " " ? `<span class="slot space"></span>` : `<span class="slot">${guessed.has(base(ch)) || lose ? ch : ""}</span>`).join("")}</div>
          ${win ? `<p class="fb ok">✅ Bravo ! ${sp(item.w.toLowerCase())}</p>` : lose ? `<p class="fb no">Le mot était « ${esc(item.w)} ». ${sp(item.w.toLowerCase())}</p>` : ""}
          <div class="keyboard">${"ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").map((L) => {
            const cls = guessed.has(L) ? ([...item.w].some((ch) => base(ch) === L) ? "hit" : "miss") : "";
            return `<button type="button" data-l="${L}" class="${cls}" ${guessed.has(L) || over ? "disabled" : ""}>${L}</button>`;
          }).join("")}</div>
          <div class="btn-row"><button class="btn gold" id="mot-next">${over ? "➡️ Mot suivant" : "⏭️ Passer"}</button></div>`;
        $$("[data-l]", el).forEach((b) => b.addEventListener("click", () => {
          const L = b.dataset.l; guessed.add(L);
          if (![...item.w].some((ch) => base(ch) === L)) miss++;
          draw();
          if ([...item.w].every((ch) => ch === " " || guessed.has(base(ch)))) { speak(item.w.toLowerCase()); confetti(); }
        }));
        $("#mot-next").addEventListener("click", () => { idx++; play(); });
      };
      draw();
    };
    play();
  }

  function renderGames() {
    gameVillage(); gameMemory(); gameSpeed(); gameMot();
    $$("[data-game]").forEach((b) => b.addEventListener("click", () => {
      $$("[data-game]").forEach((x) => x.classList.toggle("active", x === b));
      $$(".game").forEach((g) => (g.hidden = g.id !== b.dataset.game));
      if (b.dataset.game !== "g-speed" && gameSpeed.stop) gameSpeed.stop();
    }));
  }

  // ---- 4.9 Studio --------------------------------------------------------------
  function renderStudio() {
    const canRec = !!(navigator.mediaDevices && window.MediaRecorder);
    $("#studio").innerHTML = (canRec ? "" : `<div class="card" style="background:var(--terra-soft)">⚠️ Recording is not supported in this browser. Try Chrome, Edge, Firefox or a recent Safari.</div>`) +
      `<div class="grid two">` + STUDIO.map((p, i) => `
      <div class="card">
        <h3>${esc(p.t)}</h3>
        <p class="en" style="display:block;font-style:normal;color:var(--muted)">${esc(p.en)}</p>
        <div class="mini-rule">🧩 <b>Aide :</b> ${esc(p.help)}</div>
        <div class="rec-row">
          <button class="btn terra" type="button" data-rec="${i}" ${canRec ? "" : "disabled"}>⏺️ Enregistrer</button>
          <span class="rec-status" id="rs-${i}"></span>
        </div>
        <div class="rec-row" id="rp-${i}"></div>
        <div class="btn-row"><button class="btn ghost small" type="button" data-model="${i}">👀 Modèle</button></div>
        <div class="answer-key" id="sm-${i}"><div class="ex-line">${spBoth(p.model)}<b>${esc(p.model)}</b></div></div>
      </div>`).join("") + `</div>`;

    $$("[data-model]").forEach((b) => b.addEventListener("click", () => {
      const k = $("#sm-" + b.dataset.model); k.classList.toggle("open");
      b.textContent = k.classList.contains("open") ? "🙈 Masquer" : "👀 Modèle";
    }));

    let rec = null, chunks = [], current = null, stream = null, t0 = 0, tick = null;
    $$("[data-rec]").forEach((b) => b.addEventListener("click", async () => {
      const i = +b.dataset.rec;
      if (rec && rec.state === "recording") {
        if (current !== i) { toast("Arrêtez d'abord l'enregistrement en cours."); return; }
        rec.stop(); return;
      }
      try {
        stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      } catch (e) {
        toast("🎙️ Microphone access was refused. Allow it in your browser's address bar, then try again.", 6000); return;
      }
      chunks = []; current = i;
      const mime = ["audio/webm", "audio/mp4", "audio/ogg"].find((m) => window.MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(m)) || "";
      rec = new MediaRecorder(stream, mime ? { mimeType: mime } : undefined);
      rec.ondataavailable = (e) => e.data.size && chunks.push(e.data);
      rec.onstop = () => {
        clearInterval(tick);
        stream.getTracks().forEach((t) => t.stop());
        const type = rec.mimeType || "audio/webm";
        const blob = new Blob(chunks, { type });
        const url = URL.createObjectURL(blob);
        const ext = type.includes("mp4") ? "m4a" : type.includes("ogg") ? "ogg" : "webm";
        $("#rp-" + i).innerHTML = `<audio controls src="${url}"></audio><a class="btn ghost small" href="${url}" download="la-lanterne-enregistrement-${i + 1}.${ext}">⬇️ Télécharger</a>`;
        $("#rs-" + i).textContent = "✅ Enregistré ! Écoutez-vous.";
        b.textContent = "⏺️ Recommencer"; b.classList.add("terra");
        current = null;
      };
      rec.start(); t0 = Date.now();
      b.textContent = "⏹️ Arrêter";
      tick = setInterval(() => { $("#rs-" + i).innerHTML = `<span class="rec-dot"></span> ${Math.round((Date.now() - t0) / 1000)} s`; }, 250);
    }));
  }

  // ---- 4.10 Print sheet ----------------------------------------------------------
  function renderPrint() {
    const cats = CATS.map((c) => `<div class="ps-section"><h2>${esc(c.label)}</h2><table><tr><th>Français</th><th>English</th><th>Exemple</th></tr>${VOCAB.filter((v) => v.c === c.id).map((v) => `<tr><td><b>${esc(v.fr)}</b></td><td>${esc(v.en)}</td><td>${esc(v.ex)}</td></tr>`).join("")}</table></div>`).join("");
    const rules = `
      <div class="ps-section"><h2>Grammaire : l'essentiel</h2><table>
      <tr><th>Règle</th><th>À retenir</th><th>Exemple</th></tr>
      <tr><td>Articles</td><td>le / la / l' / les · un / une / des · au, aux, du, des</td><td>le prix du public · un logement aux enseignants</td></tr>
      <tr><td>Présent « nous »</td><td>radical + -ons · sommes, avons, faisons, allons</td><td>Nous soutenons les enseignants.</td></tr>
      <tr><td>Adjectifs</td><td>+e féminin · +s pluriel · fier → fière · après le nom (sauf BAGS)</td><td>une initiative innovante · un nouveau campus</td></tr>
      <tr><td>Possessifs</td><td>notre/nos · leur/leurs · son/sa/ses = accord avec l'objet</td><td>Greg parle de sa femme. Susan parle de son mari.</td></tr>
      <tr><td>Négation</td><td>ne + verbe + pas · un/une/des → de</td><td>Ils ne paient pas de loyer.</td></tr>
      <tr><td>Questions</td><td>intonation · est-ce que · inversion · qui, où, quand, pourquoi, combien</td><td>Pourquoi offrez-vous un logement ?</td></tr>
      <tr><td>Passé composé</td><td>avoir/être + participe · être : aller, venir, arriver… + accord</td><td>Nous avons gagné. Nous sommes allés à Harvard.</td></tr>
      <tr><td>Connecteurs</td><td>parce que + phrase · pour + infinitif · grâce à + nom · il faut + infinitif</td><td>Grâce au logement, ils économisent 23 000 $.</td></tr>
      </table></div>`;
    const model = `<div class="ps-section"><h2>Ma présentation (modèle A2)</h2><p><b>Greg :</b> ${esc(MODELS.greg[2].fr)}</p><p><b>Susan :</b> ${esc(MODELS.susan[2].fr)}</p></div>`;
    $("#print-sheet").innerHTML = `<h1>🏮 La Lanterne · Le français de Greg &amp; Susan</h1><p>Fiche récapitulative · Summary sheet</p>${rules}${model}${cats}<p style="margin-top:16px">Avec toute mon affection, Tisha · Joyeuses fêtes !</p>`;
  }

  /* ------------------------------------------------------------
     5. GLOBAL WIRING
  ------------------------------------------------------------ */
  function wire() {
    // tabs
    $$(".tab").forEach((t) => t.addEventListener("click", () => {
      $$(".tab").forEach((x) => x.classList.toggle("active", x === t));
      $$(".panel").forEach((p) => p.classList.toggle("active", p.id === t.dataset.panel));
      if (t.dataset.panel !== "p-jeux" && gameSpeed.stop) gameSpeed.stop();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }));
    // speak buttons (delegated). Nothing plays automatically on load.
    document.addEventListener("click", (e) => {
      const b = e.target.closest("[data-say]");
      if (b) { e.preventDefault(); speak(b.dataset.say, b.dataset.rate ? +b.dataset.rate : 0.95); }
    });
    // English toggle
    const en = $("#toggle-en");
    const setEN = (on) => { document.body.classList.toggle("show-en", on); en.setAttribute("aria-pressed", on); en.textContent = on ? "🇬🇧 English: on" : "🇬🇧 English: off"; localStorage.setItem("lanterne-en", on ? "1" : "0"); };
    en.addEventListener("click", () => setEN(!document.body.classList.contains("show-en")));
    setEN(localStorage.getItem("lanterne-en") === "1");
    // voice
    $("#voice-select").addEventListener("change", (e) => {
      chosenVoice = frVoices[+e.target.value] || null;
      if (chosenVoice) { localStorage.setItem("lanterne-voice", chosenVoice.name); speak("Bonjour Greg, bonjour Susan !"); }
    });
    if (synth) { loadVoices(); synth.onvoiceschanged = loadVoices; }
    // print
    $("#print-btn").addEventListener("click", () => window.print());
    // reset all (no confirm dialog: everything can simply be redone)
    $("#reset-all").addEventListener("click", () => {
      Object.keys(progress).forEach((k) => delete progress[k]);
      $("#exercises").innerHTML = ""; $("#ex-story").innerHTML = ""; $("#vocab-ex").innerHTML = "";
      renderExercises(); renderExercise(STORY_EX, $("#ex-story"));
      RULES.forEach((r) => { const m = $(`[data-mount="${r.id}"]`); m.innerHTML = ""; (r.exs || []).forEach((id) => renderExercise(EX_BY_ID()[id], m)); });
      markDone();
      gameVillage(); gameMemory(); if (gameSpeed.stop) gameSpeed.stop(); gameMot();
      updateProgress();
      toast("↺ Tout est remis à zéro. On recommence !");
    });
  }

  function init() {
    renderHero();
    renderLetter();
    renderStory();
    renderVocab();
    renderRules();
    renderBuilder();
    renderExercises();
    renderGames();
    renderStudio();
    renderPrint();
    wire();
    updateProgress();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
