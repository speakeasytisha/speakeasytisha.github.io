/* =========================================================
   Thanksgiving · SpeakEasyTisha · interactive page
   ========================================================= */
/* ---------------------------------------------------------
   ✏️  EVENT SETTINGS: write the date and the address here.
   Leave a value empty ("") to hide that line on the invitation.
   --------------------------------------------------------- */
const EVENT = {
  date: "",    // e.g. "Saturday, November 28"
  place: ""    // e.g. "12 rue des Lilas, Lyon"
};

(function () {
  "use strict";

  /* ---------- Helpers ---------- */
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const el = (tag, attrs = {}, html = "") => {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (k === "class") n.className = v;
      else if (k === "text") n.textContent = v;
      else n.setAttribute(k, v);
    }
    if (html) n.innerHTML = html;
    return n;
  };
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  // Shuffle so the result never keeps the original order (correct answer is never always in the same place)
  function shuffleOptions(arr) {
    if (arr.length < 2) return arr.slice();
    let a;
    do { a = shuffle(arr); } while (a.every((x, i) => x === arr[i]));
    return a;
  }
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* ignore */ } }
  };
  let toastTimer;
  function toast(msg) {
    const t = $("#toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("show"), 2600);
  }

  /* ---------- Invitation details ---------- */
  [["date", "#invDate", "#invDateValue"], ["place", "#invPlace", "#invPlaceValue"]].forEach(([k, row, val]) => {
    const v = (typeof EVENT !== "undefined" && EVENT[k] || "").trim();
    if (v && $(row)) { $(val).textContent = v; $(row).hidden = false; }
  });

  /* ---------- French translation toggle ---------- */
  const frBtn = $("#toggleFr");
  function setFr(on) {
    document.body.classList.toggle("show-fr", on);
    if (frBtn) frBtn.setAttribute("aria-pressed", String(on));
    store.set("tg-fr", on);
  }
  if (frBtn) frBtn.addEventListener("click", () => setFr(!document.body.classList.contains("show-fr")));
  setFr(store.get("tg-fr", false));

  /* ---------- Text-to-speech (never automatic) ---------- */
  const tts = { accent: store.get("tg-accent", "en-US"), slow: store.get("tg-slow", false), voices: [] };
  const hasTTS = "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;
  function loadVoices() { if (hasTTS) tts.voices = window.speechSynthesis.getVoices(); }
  if (hasTTS) {
    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
  }
  function pickVoice() {
    const want = tts.accent.toLowerCase();
    const list = tts.voices.filter((v) => v.lang && v.lang.replace("_", "-").toLowerCase().startsWith(want));
    const preferred = list.find((v) => /natural|google|samantha|daniel|serena|aria|jenny|libby|sonia/i.test(v.name));
    return preferred || list[0] || null;
  }
  let playingBtn = null;
  function speak(text, btn) {
    if (!hasTTS) { toast("Audio is not available in this browser."); return; }
    const synth = window.speechSynthesis;
    synth.cancel();
    if (playingBtn) playingBtn.classList.remove("is-playing");
    if (!text) return;
    const u = new SpeechSynthesisUtterance(text);
    u.lang = tts.accent;
    const v = pickVoice();
    if (v) u.voice = v;
    u.rate = tts.slow ? 0.72 : 0.95;
    if (btn) {
      playingBtn = btn;
      btn.classList.add("is-playing");
      u.onend = u.onerror = () => btn.classList.remove("is-playing");
    }
    synth.speak(u);
  }
  function setAccent(acc) {
    tts.accent = acc;
    store.set("tg-accent", acc);
    $$(".seg-btn").forEach((b) => {
      const on = b.dataset.accent === acc;
      b.classList.toggle("is-on", on);
      b.setAttribute("aria-pressed", String(on));
    });
  }
  $$(".seg-btn").forEach((b) => b.addEventListener("click", () => {
    setAccent(b.dataset.accent);
    toast(b.dataset.accent === "en-GB" ? "British accent 🇬🇧" : "American accent 🇺🇸");
  }));
  setAccent(tts.accent);
  const slowBtn = $("#toggleSlow");
  function setSlow(on) { tts.slow = on; if (slowBtn) slowBtn.setAttribute("aria-pressed", String(on)); store.set("tg-slow", on); }
  if (slowBtn) slowBtn.addEventListener("click", () => setSlow(!tts.slow));
  setSlow(tts.slow);

  const SPEAKER = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3A4.5 4.5 0 0 0 14 8v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg>';
  function sayButton(text) {
    const b = el("button", { class: "say", type: "button", "aria-label": "Listen" }, SPEAKER);
    if (text) b.dataset.say = text;
    return b;
  }
  function textOf(node) {
    const c = node.cloneNode(true);
    $$(".say, .fr, .fr-inline, .chip-fr, small", c).forEach((n) => n.remove());
    $$("br", c).forEach((br) => br.replaceWith(" "));
    return c.textContent.replace(/\s+/g, " ").trim();
  }
  function addSpeakers(root = document) {
    $$("[data-speak]", root).forEach((n) => {
      if (n.dataset.speakReady) return;
      n.dataset.speakReady = "1";
      n.appendChild(sayButton());
    });
  }
  document.addEventListener("click", (e) => {
    const b = e.target.closest(".say");
    if (!b) return;
    e.preventDefault();
    e.stopPropagation();
    const text = b.dataset.say || textOf(b.closest("[data-speak]") || b.parentElement);
    speak(text, b);
  }, true);

  /* ---------- Global score ---------- */
  const scores = {};
  function setScore(id, s, m) {
    scores[id] = { s, m };
    const chip = $("#score-" + id);
    if (chip) chip.textContent = s + " / " + m;
    let S = 0, M = 0;
    Object.values(scores).forEach((x) => { S += x.s; M += x.m; });
    if (!$("#globalScore")) return;
    $("#globalScore").textContent = S + " / " + M;
    $("#globalBar").style.width = (M ? Math.round((S / M) * 100) : 0) + "%";
  }
  const hasGames = !!$("#quizBox");

  /* ---------- Tabs ---------- */
  $$(".tab").forEach((t) => t.addEventListener("click", () => {
    $$(".tab").forEach((x) => { x.classList.remove("is-on"); x.setAttribute("aria-selected", "false"); });
    $$(".panel").forEach((p) => { p.classList.remove("is-on"); p.hidden = true; });
    t.classList.add("is-on");
    t.setAttribute("aria-selected", "true");
    const p = $("#" + t.dataset.tab);
    p.hidden = false;
    p.classList.add("is-on");
  }));

  /* =========================================================
     DATA
     ========================================================= */
  const VOCAB = [
    ["turkey", "la dinde"], ["corn", "le maïs"], ["pumpkin", "la citrouille"], ["cornbread", "le pain de maïs"],
    ["cranberry", "la canneberge"], ["harvest", "la récolte"], ["to give thanks", "remercier"], ["peace treaty", "le traité de paix"],
    ["pumpkin pie", "la tarte au potiron"], ["mashed potatoes", "la purée"], ["squash", "la courge"], ["green beans", "les haricots verts"],
    ["stuffing", "la farce"], ["gravy", "la sauce (jus de viande)"], ["walnut", "la noix"], ["berries", "les baies"],
    ["deer", "le cerf"], ["fish", "le poisson"], ["corn on the cob", "l'épi de maïs"], ["parade", "le défilé"],
    ["feast", "le festin"], ["leftovers", "les restes"], ["to carve", "découper (la viande)"], ["grateful", "reconnaissant(e)"],
    ["voyage", "la traversée"], ["settler", "le colon"], ["orphan", "l'orphelin(e)"], ["shelter", "l'abri"],
    ["to survive", "survivre"], ["to appreciate", "apprécier, être reconnaissant de"]
  ];

  const QUIZ = [
    { q: "What was the name of the Pilgrims' ship?", fr: "Comment s'appelait le bateau des Pèlerins ?", a: "The Mayflower", o: ["The Titanic", "The Yellow Submarine", "The Santa Maria"], ex: "The Mayflower left England in September 1620.", exfr: "Le Mayflower a quitté l'Angleterre en septembre 1620." },
    { q: "How long did the voyage across the Atlantic take?", fr: "Combien de temps a duré la traversée de l'Atlantique ?", a: "66 days", o: ["40 days", "50 days", "80 days"], ex: "The crossing took 66 days, with 102 passengers on board.", exfr: "La traversée a duré 66 jours, avec 102 passagers à bord." },
    { q: "On November 21, 1620, the ship anchored near…", fr: "Le 21 novembre 1620, le navire jette l'ancre près de…", a: "Cape Cod", o: ["New York", "Jamestown", "Quebec"], ex: "They anchored near Cape Cod, then settled at Plymouth in December.", exfr: "Ils jettent l'ancre près de Cape Cod, puis s'installent à Plymouth en décembre." },
    { q: "What was the set of rules the men signed in 1620?", fr: "Quel est le règlement signé par les hommes en 1620 ?", a: "The Mayflower Compact", o: ["The Bill of Rights", "The Declaration of Independence", "The Plymouth Charter"], ex: "The Mayflower Compact was signed on board the ship.", exfr: "Le Mayflower Compact a été signé à bord du navire." },
    { q: "How many passengers died during the voyage across the ocean?", fr: "Combien de passagers sont morts pendant la traversée de l'océan ?", a: "Only one", o: ["About ten", "About fifty", "Half of them"], ex: "Only one passenger, William Butten, died at sea. A baby, Oceanus, was even born on the ship! The terrible losses came during the first winter.", exfr: "Un seul passager, William Butten, est mort en mer. Un bébé, Oceanus, est même né à bord ! Les terribles pertes sont venues pendant le premier hiver." },
    { q: "What was the Common House used for?", fr: "À quoi servait la Common House ?", a: "Storage, shelter and a hospital for the sick", o: ["A church for Sunday prayers only", "A school for the children", "A house for the governor"], ex: "It was the first building in Plymouth. Its roof caught fire in January 1621.", exfr: "C'était le premier bâtiment de Plymouth. Son toit a pris feu en janvier 1621." },
    { q: "How many passengers died during the first winter?", fr: "Combien de passagers sont morts pendant le premier hiver ?", a: "About half of them", o: ["Nobody", "Only two", "All the adults"], ex: "Cold, hunger and illness killed around 50 of the 102 passengers.", exfr: "Le froid, la faim et la maladie ont tué une cinquantaine des 102 passagers." },
    { q: "What happened to many children after the first winter?", fr: "Qu'est-il arrivé à beaucoup d'enfants après le premier hiver ?", a: "They lost their parents and other families took them in", o: ["They went back to England alone", "They went to school in Boston", "They lived with the sailors on the ship"], ex: "Priscilla Mullins, Mary Chilton and Elizabeth Tilley all became orphans and had to grow up very fast.", exfr: "Priscilla Mullins, Mary Chilton et Elizabeth Tilley sont toutes devenues orphelines et ont dû grandir très vite." },
    { q: "Who came first to make a peace treaty in March 1621?", fr: "Qui est venu conclure un traité de paix en mars 1621 ?", a: "Massasoit, the Wampanoag leader", o: ["King James of England", "George Washington", "The captain of the Mayflower"], ex: "The treaty was signed on March 22, 1621. Squanto stayed and taught the colonists in the spring.", exfr: "Le traité a été conclu le 22 mars 1621. Squanto est resté et a aidé les colons au printemps." },
    { q: "In 1621, who greeted the colonists in English?", fr: "En 1621, qui salue les colons en anglais ?", a: "Samoset", o: ["Pocahontas", "Geronimo", "Sitting Bull"], ex: "Samoset walked into Plymouth on March 16, 1621, and said “Welcome!”.", exfr: "Samoset entre dans Plymouth le 16 mars 1621 et dit « Welcome ! »." },
    { q: "Who taught the colonists to plant corn with a fish?", fr: "Qui apprend aux colons à planter le maïs avec un poisson ?", a: "Squanto (Tisquantum)", o: ["Massasoit", "Powhatan", "Tecumseh"], ex: "Squanto spoke English and helped the colonists survive.", exfr: "Squanto parlait anglais et a aidé les colons à survivre." },
    { q: "Which Native American people lived near Plymouth?", fr: "Quel peuple autochtone vivait près de Plymouth ?", a: "The Wampanoag", o: ["The Cherokee", "The Navajo", "The Sioux"], ex: "Their leader, Massasoit, made a peace treaty with the colonists.", exfr: "Leur chef, Massasoit, a conclu un traité de paix avec les colons." },
    { q: "How long did the 1621 harvest feast last?", fr: "Combien de temps a duré le repas des récoltes de 1621 ?", a: "3 days", o: ["1 day", "2 days", "7 days"], ex: "About 50 colonists and at least 90 Wampanoag celebrated for three days.", exfr: "Environ 50 colons et au moins 90 Wampanoag ont fait la fête pendant trois jours." },
    { q: "When is Thanksgiving celebrated in the USA today?", fr: "Quand fête-t-on Thanksgiving aux États-Unis aujourd'hui ?", a: "The fourth Thursday of November", o: ["The first Thursday of November", "The second Monday of October", "The last Friday of December"], ex: "The second Monday of October is Thanksgiving in Canada!", exfr: "Le deuxième lundi d'octobre, c'est Thanksgiving au Canada !" },
    { q: "Which dish is typical of a modern Thanksgiving?", fr: "Quel plat est typique d'un Thanksgiving moderne ?", a: "Pumpkin pie", o: ["Sushi", "Couscous", "Raclette"], ex: "Pumpkin pie is the star of the dessert table.", exfr: "La tarte au potiron est la star des desserts." },
    { q: "Which president made Thanksgiving a national holiday in 1863?", fr: "Quel président a fait de Thanksgiving une fête nationale en 1863 ?", a: "Abraham Lincoln", o: ["George Washington", "Thomas Jefferson", "Franklin D. Roosevelt"], ex: "Lincoln did it during the Civil War, after letters from Sarah Josepha Hale.", exfr: "Lincoln l'a fait pendant la guerre de Sécession, après les lettres de Sarah Josepha Hale." },
    { q: "What does the President “pardon” every year?", fr: "Que « gracie » le président chaque année ?", a: "A turkey", o: ["A pumpkin", "A deer", "A pilgrim"], ex: "The lucky turkey is not eaten and goes to live on a farm.", exfr: "La dinde chanceuse n'est pas mangée et part vivre dans une ferme." },
    { q: "What did the Wampanoag bring to the 1621 feast?", fr: "Qu'ont apporté les Wampanoag au repas de 1621 ?", a: "Five deer", o: ["Ten pumpkin pies", "Mashed potatoes", "A barrel of cranberry sauce"], ex: "Venison (deer meat) was on the table, but probably no pies!", exfr: "Il y avait du cerf sur la table, mais sûrement pas de tartes !" },
    { q: "What is the day after Thanksgiving called?", fr: "Comment s'appelle le lendemain de Thanksgiving ?", a: "Black Friday", o: ["Boxing Day", "Good Friday", "Cyber Monday"], ex: "It is the first big shopping day before Christmas.", exfr: "C'est la première grande journée de shopping avant Noël." }
  ];

  const TALK = [
    { q: "You want the gravy. What do you say?", fr: "Tu veux la sauce. Que dis-tu ?", a: "Could you pass the gravy, please?", o: ["Give me the gravy.", "I want gravy now.", "Can you passing the gravy?"], ex: "“Could you…, please?” is polite and natural.", exfr: "« Could you…, please? » est poli et naturel." },
    { q: "Someone asks: “What are you thankful for?”", fr: "On te demande : « Pour quoi es-tu reconnaissant(e) ? »", a: "I'm thankful for my family.", o: ["I'm thanks for my family.", "I thank to my family.", "I'm thankful at my family."], ex: "We say “thankful FOR something”.", exfr: "On dit « thankful FOR something »." },
    { q: "You love the turkey. You say…", fr: "Tu adores la dinde. Tu dis…", a: "This turkey is delicious!", o: ["This turkey is delicate!", "This turkey has a good taste of it.", "This turkey is very tasty-full!"], ex: "Careful: “delicate” is a false friend. Use “delicious” or “tasty”.", exfr: "Attention : « delicate » est un faux ami. Dis « delicious » ou « tasty »." },
    { q: "You've eaten too much. You say…", fr: "Tu as trop mangé. Tu dis…", a: "I'm stuffed!", o: ["I'm stuffing!", "I'm hungry!", "I'm a turkey!"], ex: "“I'm stuffed” = I'm full. (Stuffing is the farce inside the turkey!)", exfr: "« I'm stuffed » = je n'en peux plus. (Le stuffing, c'est la farce de la dinde !)" },
    { q: "You offer more pie to a guest.", fr: "Tu proposes encore de la tarte à un invité.", a: "Would you like some more pie?", o: ["Do you want more of pie?", "Would you like any pie more?", "You like pie again?"], ex: "“Would you like some more…?” is the polite way to offer.", exfr: "« Would you like some more…? » est la façon polie de proposer." },
    { q: "You raise your glass for a toast.", fr: "Tu lèves ton verre pour trinquer.", a: "Cheers! Happy Thanksgiving!", o: ["Good appetite Thanksgiving!", "Merry Thanks!", "Health! Happy Thanksgiving!"], ex: "We say “Cheers!” and “Happy Thanksgiving!”.", exfr: "On dit « Cheers! » et « Happy Thanksgiving! »." },
    { q: "You want the recipe for the pumpkin pie.", fr: "Tu veux la recette de la tarte au potiron.", a: "Could I have the recipe, please?", o: ["Could I have the receipt, please?", "Could I have the prescription, please?", "Could I have the recipient, please?"], ex: "A “receipt” is a ticket from a shop. A recipe is “une recette”.", exfr: "Un « receipt » est un ticket de caisse. Une recette se dit « recipe »." },
    { q: "It's time to leave. You say to the host…", fr: "C'est l'heure de partir. Tu dis à l'hôte…", a: "Thank you so much for having us!", o: ["Thank you for the invitation of me!", "I thank you to invite!", "Thanks for having eaten!"], ex: "“Thank you for having us” is perfect to say goodbye.", exfr: "« Thank you for having us » est parfait pour dire au revoir." }
  ];

  const EVENTS = [
    { en: "Families leave England on the Mayflower (102 passengers).", fr: "Des familles quittent l'Angleterre sur le Mayflower (102 passagers).", d: "September 1620" },
    { en: "66 days crossing the Atlantic Ocean.", fr: "66 jours de traversée de l'océan Atlantique.", d: "Sept. – Nov. 1620" },
    { en: "The ship anchors near Cape Cod.", fr: "Le navire jette l'ancre près de Cape Cod.", d: "November 21, 1620" },
    { en: "The men sign the Mayflower Compact, their rules.", fr: "Les hommes signent le Mayflower Compact, leurs règles.", d: "November 21, 1620" },
    { en: "The colonists settle at Plymouth (Massachusetts).", fr: "Les colons s'installent à Plymouth (Massachusetts).", d: "December 1620" },
    { en: "They build the Common House, their first shelter and hospital.", fr: "Ils construisent la Common House, leur premier abri et hôpital.", d: "Dec. 1620 – Jan. 1621", g: "winter" },
    { en: "A terrible first winter: about half of the colonists die.", fr: "Un terrible premier hiver : environ la moitié des colons meurent.", d: "Winter 1620 – 1621", g: "winter" },
    { en: "Samoset greets the colonists in English.", fr: "Samoset salue les colons en anglais.", d: "March 16, 1621" },
    { en: "Peace treaty with Massasoit, the Wampanoag leader.", fr: "Traité de paix avec Massasoit, chef des Wampanoag.", d: "March 22, 1621" },
    { en: "Squanto teaches them to fish and plant corn with a fish.", fr: "Squanto leur apprend à pêcher et à planter le maïs avec un poisson.", d: "Spring 1621" },
    { en: "The three-day harvest feast (≈50 colonists, ≥90 Wampanoag).", fr: "Le repas des récoltes de trois jours (≈50 colons, ≥90 Wampanoag).", d: "Autumn 1621" }
  ];
  // Events with the same date can be placed in either order
  const sameDate = (a, b) => EVENTS[a].d === EVENTS[b].d || (!!EVENTS[a].g && EVENTS[a].g === EVENTS[b].g);

  const COURSES = [
    { id: "starter", en: "Starter", fr: "Entrée" },
    { id: "main", en: "Main course", fr: "Plat" },
    { id: "side", en: "Side dishes", fr: "Accompagnements" },
    { id: "dessert", en: "Dessert", fr: "Desserts" }
  ];
  const DISHES = [
    { en: "Butternut squash soup with port", fr: "Velouté de butternut au porto", c: "starter" },
    { en: "“Blue Strawberry” drunken turkey", fr: "Dinde ivre « Blue Strawberry »", c: "main" },
    { en: "Bread and sausage stuffing", fr: "Farce au pain et à la saucisse", c: "main" },
    { en: "Red wine gravy", fr: "Sauce au vin rouge", c: "main" },
    { en: "Mashed potatoes", fr: "Purée de pommes de terre", c: "side" },
    { en: "Green beans wrapped in bacon", fr: "Fagots de haricots verts au bacon", c: "side" },
    { en: "Cranberry sauce", fr: "Sauce aux cranberries", c: "side" },
    { en: "Pumpkin pie", fr: "Tarte au potiron", c: "dessert" },
    { en: "Walnut and caramel tart", fr: "Tarte aux noix et caramel", c: "dessert" }
  ];

  const GAPS = {
    parts: [
      "In 1620, the ", 0, " sailed from England on the ", 1, ". The voyage was long: it took 66 ", 2,
      ". Their first ", 3, " in America was terrible: it was very ", 4, ", and about ", 5,
      " of the colonists died. Many children became ", 6, ". In 1621, ", 7, " taught them to plant ", 8,
      ". In the autumn, colonists and Wampanoag shared a ", 9, " feast. Today, families get together to give ", 10, "."
    ],
    blanks: [
      { a: "Pilgrims", o: ["Pirates", "Presidents"] },
      { a: "Mayflower", o: ["Titanic", "Sunflower"] },
      { a: "days", o: ["hours", "years"] },
      { a: "winter", o: ["summer", "holiday"] },
      { a: "cold", o: ["hot", "sunny"] },
      { a: "half", o: ["none", "ten percent"] },
      { a: "orphans", o: ["sailors", "teachers"] },
      { a: "Squanto", o: ["Lincoln", "Santa Claus"] },
      { a: "corn", o: ["rice", "potatoes"] },
      { a: "harvest", o: ["birthday", "breakfast"] },
      { a: "thanks", o: ["presents", "money"] }
    ],
    fr: "En 1620, les Pèlerins quittent l'Angleterre sur le Mayflower. La traversée est longue : elle dure 66 jours. Leur premier hiver en Amérique est terrible : il fait très froid, et environ la moitié des colons meurent. Beaucoup d'enfants deviennent orphelins. En 1621, Squanto leur apprend à planter le maïs. À l'automne, colons et Wampanoag partagent une fête des récoltes. Aujourd'hui, les familles se réunissent pour dire merci."
  };

  const BINGO_WORDS = [
    ["turkey", "dinde"], ["corn", "maïs"], ["pumpkin", "citrouille"], ["cornbread", "pain de maïs"], ["cranberries", "canneberges"],
    ["harvest", "récolte"], ["thanks", "merci"], ["peace treaty", "traité de paix"], ["pumpkin pie", "tarte au potiron"], ["mashed potatoes", "purée"],
    ["squash", "courges"], ["beans", "haricots"], ["walnuts", "noix"], ["berries", "baies"], ["deer", "cerf"],
    ["fish", "poisson"], ["corn on the cob", "épi de maïs"], ["parade", "défilé"], ["football", "football américain"], ["Mayflower", "Mayflower"],
    ["Mayflower Compact", "Mayflower Compact"], ["Plymouth", "Plymouth"], ["Cape Cod", "Cape Cod"], ["Atlantic Ocean", "océan Atlantique"], ["Wampanoag", "Wampanoag"],
    ["Samoset", "Samoset"], ["Squanto", "Squanto"], ["gratitude", "gratitude"]
  ];

  const resetters = {};
  $$("[data-reset]").forEach((b) => b.addEventListener("click", () => { resetters[b.dataset.reset](); toast("Reset ✓"); }));

  if (hasGames) {
  /* =========================================================
     VOCABULARY CARDS
     ========================================================= */
  (function vocab() {
    const grid = $("#vocabGrid");
    VOCAB.forEach(([en, fr]) => {
      const card = el("div", { class: "vcard" });
      card.innerHTML =
        '<div class="vcard-inner" tabindex="0" role="button" aria-label="' + esc(en) + ': show translation">' +
        '<div class="vface vfront"><div><span class="vword">' + esc(en) + '</span><span class="vhint">English</span></div></div>' +
        '<div class="vface vback"><div><span class="vword">' + esc(fr) + '</span><span class="vhint">Français</span></div></div>' +
        "</div>";
      card.appendChild(sayButton(en));
      const inner = $(".vcard-inner", card);
      const flip = () => card.classList.toggle("flipped");
      inner.addEventListener("click", flip);
      inner.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); flip(); } });
      grid.appendChild(card);
    });
  })();

  /* =========================================================
     QUIZ ENGINE (used by History quiz and Table talk)
     ========================================================= */
  function makeQuiz(id, box, data) {
    let order, idx, score;
    function start() {
      order = shuffle(data);
      idx = 0; score = 0;
      setScore(id, 0, data.length);
      render();
    }
    function render() {
      box.innerHTML = "";
      if (idx >= order.length) return renderEnd();
      const item = order[idx];
      const pct = Math.round((idx / order.length) * 100);
      box.insertAdjacentHTML("beforeend",
        '<div class="q-progress"><span>Question ' + (idx + 1) + " / " + order.length + "</span><span>Score: " + score + "</span></div>" +
        '<div class="q-track"><span style="width:' + pct + '%"></span></div>');
      const qp = el("p", { class: "q-text", "data-speak": "" });
      qp.textContent = item.q;
      box.appendChild(qp);
      box.appendChild(el("p", { class: "fr" }, esc(item.fr)));
      const opts = el("div", { class: "q-options" });
      const choices = shuffleOptions([item.a].concat(item.o));
      choices.forEach((c, i) => {
        const b = el("button", { class: "opt", type: "button" }, '<span class="opt-letter">' + "ABCD"[i] + "</span><span>" + esc(c) + "</span>");
        b.addEventListener("click", () => answer(b, c, item, opts));
        opts.appendChild(b);
      });
      box.appendChild(opts);
      box.appendChild(el("div", { class: "feedback" }));
      addSpeakers(box);
    }
    function answer(btn, choice, item, opts) {
      const ok = choice === item.a;
      $$(".opt", opts).forEach((b) => {
        b.disabled = true;
        if (b.textContent.slice(1) === item.a) b.classList.add("correct");
      });
      if (!ok) { btn.classList.add("wrong", "shake"); } else { btn.classList.add("pop"); score++; }
      setScore(id, score, data.length);
      const fb = $(".feedback", box);
      fb.className = "feedback show " + (ok ? "ok" : "ko");
      fb.innerHTML = "<strong>" + (ok ? "Correct! Well done." : "Not quite… The answer is: " + esc(item.a)) + "</strong>" +
        esc(item.ex) + '<p class="fr">' + (ok ? "Bravo ! " : "Pas tout à fait… ") + esc(item.exfr) + "</p>";
      const nx = el("div", { class: "q-next" });
      const nb = el("button", { class: "btn btn-dark", type: "button" }, idx + 1 < order.length ? "Next question →" : "See my score");
      nb.addEventListener("click", () => { idx++; render(); });
      nx.appendChild(nb);
      box.appendChild(nx);
      nb.focus({ preventScroll: true });
    }
    function renderEnd() {
      const r = score / order.length;
      const msg = r === 1 ? ["Perfect score! You're a Thanksgiving expert!", "Score parfait ! Tu es un expert de Thanksgiving !"]
        : r >= 0.7 ? ["Great job! You know a lot.", "Très bien ! Tu en sais beaucoup."]
        : r >= 0.4 ? ["Good effort! Try again to improve.", "Bel effort ! Recommence pour progresser."]
        : ["Keep learning: read the story and try again!", "Continue : relis l'histoire et réessaie !"];
      box.innerHTML = '<div class="result"><div class="result-big">' + score + " / " + order.length + "</div>" +
        "<p>" + msg[0] + '</p><p class="fr" style="border:0">' + msg[1] + "</p></div>";
      const again = el("button", { class: "btn btn-dark", type: "button" }, "Play again");
      again.addEventListener("click", start);
      const wrap = el("div", { class: "q-next", style: "justify-content:center" });
      wrap.appendChild(again);
      box.appendChild(wrap);
    }
    resetters[id] = start;
    start();
  }
  makeQuiz("quiz", $("#quizBox"), QUIZ);
  makeQuiz("talk", $("#talkBox"), TALK);

  /* =========================================================
     DRAG & DROP utility (mouse drag + tap fallback)
     ========================================================= */
  let dragged = null;
  function makeDraggable(chip) {
    chip.setAttribute("draggable", "true");
    chip.addEventListener("dragstart", (e) => {
      dragged = chip;
      chip.classList.add("dragging");
      try { e.dataTransfer.setData("text/plain", chip.dataset.key || ""); e.dataTransfer.effectAllowed = "move"; } catch (err) { /* ignore */ }
    });
    chip.addEventListener("dragend", () => { chip.classList.remove("dragging"); dragged = null; });
  }
  function makeDropZone(zone, onDrop) {
    zone.addEventListener("dragover", (e) => { if (dragged) { e.preventDefault(); zone.classList.add("over"); } });
    zone.addEventListener("dragleave", (e) => { if (!zone.contains(e.relatedTarget)) zone.classList.remove("over"); });
    zone.addEventListener("drop", (e) => {
      e.preventDefault();
      zone.classList.remove("over");
      if (dragged) onDrop(dragged, e);
    });
  }

  /* =========================================================
     TIMELINE ORDER GAME
     ========================================================= */
  (function orderGame() {
    const box = $("#orderBox");
    const id = "order";
    let checked = false;
    function chip(i) {
      const c = el("li", { class: "chip", tabindex: "0" });
      c.dataset.key = i;
      c.innerHTML = "<div><span>" + esc(EVENTS[i].en) + '</span><span class="chip-fr">' + esc(EVENTS[i].fr) + "</span></div>";
      makeDraggable(c);
      c.addEventListener("click", () => toggle(c));
      c.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(c); } });
      return c;
    }
    let bank, list, checkBtn;
    function toggle(c) {
      if (checked) return;
      (c.parentElement === bank ? list : bank).appendChild(c);
      update();
    }
    function update() {
      checkBtn.disabled = bank.children.length > 0;
      $$(".chip", list).forEach((c) => c.classList.remove("correct", "wrong"));
    }
    function start() {
      checked = false;
      box.innerHTML =
        '<div class="order-wrap">' +
        '<div><p class="zone-label">Event cards <span class="fr-inline">· Cartes</span></p><ul class="drop-list" id="oBank"></ul></div>' +
        '<div><p class="zone-label">Your timeline: first → last <span class="fr-inline">· Ta frise : du premier au dernier</span></p><ol class="drop-list ordered" id="oList"></ol></div>' +
        "</div>" +
        '<div class="order-actions"><button class="btn btn-dark" id="oCheck" type="button" disabled>Check my order</button></div>' +
        '<div class="feedback" id="oFb"></div>';
      bank = $("#oBank", box); list = $("#oList", box); checkBtn = $("#oCheck", box);
      shuffleOptions(EVENTS.map((_, i) => i)).forEach((i) => bank.appendChild(chip(i)));
      const dropInto = (target) => (c, e) => {
        if (checked) return;
        const over = e.target.closest(".chip");
        if (over && over !== c && over.parentElement === target) {
          const r = over.getBoundingClientRect();
          target.insertBefore(c, e.clientY > r.top + r.height / 2 ? over.nextSibling : over);
        } else target.appendChild(c);
        update();
      };
      makeDropZone(list, dropInto(list));
      makeDropZone(bank, dropInto(bank));
      checkBtn.addEventListener("click", check);
      setScore(id, 0, EVENTS.length);
    }
    function check() {
      checked = true;
      let s = 0;
      $$(".chip", list).forEach((c, pos) => {
        const k = +c.dataset.key;
        const ok = k === pos || sameDate(k, pos);
        if (ok) s++;
        c.classList.add(ok ? "correct" : "wrong");
        c.firstElementChild.insertAdjacentHTML("afterbegin", '<span class="chip-date">' + esc(EVENTS[k].d) + "</span>");
        c.setAttribute("draggable", "false");
      });
      setScore(id, s, EVENTS.length);
      const fb = $("#oFb", box);
      const perfect = s === EVENTS.length;
      fb.className = "feedback show " + (perfect ? "ok" : "ko");
      fb.innerHTML = "<strong>" + (perfect ? "Perfect! The story is in the right order." : s + " / " + EVENTS.length + " cards in the right place.") + "</strong>" +
        (perfect ? "" : "Look at the dates in red cards, then press Reset to try again.") +
        '<p class="fr">' + (perfect ? "Parfait ! L'histoire est dans le bon ordre." : s + " / " + EVENTS.length + " cartes bien placées. Regarde les dates puis appuie sur Reset pour réessayer.") + "</p>";
      checkBtn.disabled = true;
    }
    resetters[id] = start;
    start();
  })();

  /* =========================================================
     MENU SORT GAME
     ========================================================= */
  (function menuGame() {
    const box = $("#menuBox");
    const id = "menu";
    let selected = null, score = 0, placed = 0, missed;
    function start() {
      selected = null; score = 0; placed = 0; missed = new Set();
      box.innerHTML = '<p class="zone-label">Dishes <span class="fr-inline">· Plats</span></p><div class="pool" id="mPool"></div><div class="courses" id="mCourses"></div><div class="feedback" id="mFb"></div>';
      const pool = $("#mPool", box), courses = $("#mCourses", box);
      shuffle(DISHES).forEach((d) => {
        const c = el("div", { class: "chip", tabindex: "0" });
        c.dataset.key = d.c;
        c.dataset.name = d.en;
        c.innerHTML = "<div><span>" + esc(d.en) + '</span><span class="chip-fr">' + esc(d.fr) + "</span></div>";
        makeDraggable(c);
        const pick = () => {
          if (c.parentElement !== pool) return;
          if (selected) selected.classList.remove("selected");
          selected = selected === c ? null : c;
          if (selected) c.classList.add("selected");
          $$(".course", box).forEach((z) => z.classList.toggle("target", !!selected));
        };
        c.addEventListener("click", pick);
        c.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(); } });
        pool.appendChild(c);
      });
      COURSES.forEach((co) => {
        const z = el("div", { class: "course", tabindex: "0", role: "button", "aria-label": co.en });
        z.dataset.course = co.id;
        z.innerHTML = "<h4>" + esc(co.en) + "<small>" + esc(co.fr) + "</small></h4>";
        z.addEventListener("click", () => { if (selected) tryPlace(selected, z); });
        z.addEventListener("keydown", (e) => { if ((e.key === "Enter" || e.key === " ") && selected) { e.preventDefault(); tryPlace(selected, z); } });
        makeDropZone(z, (c) => { if (c.parentElement === pool) tryPlace(c, z); });
        courses.appendChild(z);
      });
      setScore(id, 0, DISHES.length);
    }
    function tryPlace(chip, zone) {
      const fb = $("#mFb", box);
      $$(".course", box).forEach((z) => z.classList.remove("target"));
      chip.classList.remove("selected");
      selected = null;
      if (chip.dataset.key === zone.dataset.course) {
        if (!missed.has(chip.dataset.name)) score++;
        placed++;
        chip.classList.add("correct", "pop");
        chip.setAttribute("draggable", "false");
        zone.appendChild(chip);
        setScore(id, score, DISHES.length);
        if (placed === DISHES.length) {
          fb.className = "feedback show ok";
          fb.innerHTML = "<strong>Bon appétit! Our menu is ready.</strong>You scored " + score + " / " + DISHES.length + ' on the first try.<p class="fr">Bon appétit ! Notre menu est prêt. Tu as ' + score + " / " + DISHES.length + " bonnes réponses du premier coup.</p>";
        } else {
          fb.className = "feedback show ok";
          fb.innerHTML = "<strong>Correct!</strong>" + esc(chip.dataset.name) + " → " + esc(zone.querySelector("h4").firstChild.textContent) + '<p class="fr">Bonne réponse !</p>';
        }
      } else {
        missed.add(chip.dataset.name);
        zone.classList.remove("flash-ko");
        void zone.offsetWidth;
        zone.classList.add("flash-ko");
        chip.classList.add("shake");
        setTimeout(() => chip.classList.remove("shake"), 450);
        fb.className = "feedback show ko";
        fb.innerHTML = "<strong>Not this one!</strong>Try another course for “" + esc(chip.dataset.name) + '”.<p class="fr">Pas ici ! Essaie une autre partie du repas.</p>';
      }
    }
    resetters[id] = start;
    start();
  })();

  /* =========================================================
     FILL THE GAPS
     ========================================================= */
  (function gapsGame() {
    const box = $("#gapsBox");
    const id = "gaps";
    let score, tried, done;
    function start() {
      score = 0; tried = new Set(); done = 0;
      const p = el("p", { class: "gaps-text" });
      GAPS.parts.forEach((part) => {
        if (typeof part === "string") { p.appendChild(document.createTextNode(part)); return; }
        const b = GAPS.blanks[part];
        const s = el("select", { class: "gap-select", "aria-label": "Gap " + (part + 1) });
        s.appendChild(el("option", { value: "" }, "…"));
        shuffleOptions([b.a].concat(b.o)).forEach((w) => s.appendChild(el("option", { value: w }, esc(w))));
        s.addEventListener("change", () => {
          if (!s.value) return;
          const ok = s.value === b.a;
          if (ok) {
            if (!tried.has(part)) score++;
            done++;
            s.className = "gap-select correct pop";
            s.disabled = true;
          } else {
            tried.add(part);
            s.className = "gap-select wrong";
            void s.offsetWidth;
            s.classList.add("shake");
          }
          setScore(id, score, GAPS.blanks.length);
          const fb = $("#gFb", box);
          if (done === GAPS.blanks.length) {
            fb.className = "feedback show ok";
            fb.innerHTML = "<strong>Well done! The text is complete.</strong>" + score + " / " + GAPS.blanks.length + ' on the first try. Listen to the whole text with the speaker button.<p class="fr">Bravo ! Le texte est complet. Écoute-le en entier avec le haut-parleur.</p>';
          } else {
            fb.className = "feedback show " + (ok ? "ok" : "ko");
            fb.innerHTML = ok ? '<strong>Correct!</strong><p class="fr">Bonne réponse !</p>' : '<strong>Try again!</strong>“' + esc(s.value) + '” does not fit here.<p class="fr">Essaie encore ! Ce mot ne convient pas ici.</p>';
          }
        });
        p.appendChild(s);
      });
      box.innerHTML = "";
      box.appendChild(p);
      const full = GAPS.parts.map((x) => (typeof x === "string" ? x : GAPS.blanks[x].a)).join("");
      const listen = el("p", { class: "game-help" }, "Listen to the full text: ");
      listen.appendChild(sayButton(full));
      box.appendChild(listen);
      box.appendChild(el("p", { class: "fr gaps-fr" }, esc(GAPS.fr)));
      box.appendChild(el("div", { class: "feedback", id: "gFb" }));
      setScore(id, 0, GAPS.blanks.length);
    }
    resetters[id] = start;
    start();
  })();

  /* =========================================================
     WORD MATCH
     ========================================================= */
  (function matchGame() {
    const box = $("#matchBox");
    const id = "match";
    const N = 8;
    let pairs, selEn, selFr, score, found, wrongs;
    function start() {
      pairs = shuffle(VOCAB).slice(0, N);
      selEn = selFr = null; score = 0; found = 0; wrongs = new Set();
      box.innerHTML = '<div class="match-wrap"><div class="match-col" id="mEn"></div><div class="match-col" id="mFr"></div></div><div class="feedback" id="maFb"></div>';
      const colEn = $("#mEn", box), colFr = $("#mFr", box);
      shuffle(pairs).forEach(([en]) => {
        const b = el("button", { class: "mbtn en", type: "button" }, esc(en));
        b.dataset.key = en;
        b.addEventListener("click", () => { speak(en); choose("en", b); });
        colEn.appendChild(b);
      });
      shuffleOptions(pairs).forEach(([en, fr]) => {
        const b = el("button", { class: "mbtn", type: "button" }, esc(fr));
        b.dataset.key = en;
        b.addEventListener("click", () => choose("fr", b));
        colFr.appendChild(b);
      });
      setScore(id, 0, N);
    }
    function choose(side, b) {
      if (b.classList.contains("done")) return;
      if (side === "en") { if (selEn) selEn.classList.remove("selected"); selEn = b; }
      else { if (selFr) selFr.classList.remove("selected"); selFr = b; }
      b.classList.add("selected");
      if (!(selEn && selFr)) return;
      const a = selEn, c = selFr;
      selEn = selFr = null;
      a.classList.remove("selected"); c.classList.remove("selected");
      const fb = $("#maFb", box);
      if (a.dataset.key === c.dataset.key) {
        if (!wrongs.has(a.dataset.key)) score++;
        found++;
        [a, c].forEach((x) => { x.classList.add("done", "pop"); x.disabled = true; });
        setScore(id, score, N);
        fb.className = "feedback show ok";
        fb.innerHTML = found === N
          ? "<strong>All pairs found!</strong>" + score + " / " + N + ' on the first try. Press Reset for new words.<p class="fr">Toutes les paires sont trouvées ! Appuie sur Reset pour de nouveaux mots.</p>'
          : "<strong>Correct!</strong>" + esc(a.textContent) + " = " + esc(c.textContent) + '<p class="fr">Bonne réponse !</p>';
      } else {
        wrongs.add(a.dataset.key);
        [a, c].forEach((x) => { x.classList.add("wrong", "shake"); setTimeout(() => x.classList.remove("wrong", "shake"), 600); });
        fb.className = "feedback show ko";
        fb.innerHTML = '<strong>Not a pair. Try again!</strong><p class="fr">Ce n\'est pas une paire. Réessaie !</p>';
      }
    }
    resetters[id] = start;
    start();
  })();

  /* =========================================================
     BINGO
     ========================================================= */
  (function bingoGame() {
    const box = $("#bingoBox");
    const id = "bingo";
    let card, deck, called, won, current, hidden = true;
    const LINES = [];
    for (let r = 0; r < 5; r++) LINES.push([0, 1, 2, 3, 4].map((c) => r * 5 + c));
    for (let c = 0; c < 5; c++) LINES.push([0, 1, 2, 3, 4].map((r) => r * 5 + c));
    LINES.push([0, 6, 12, 18, 24], [4, 8, 12, 16, 20]);

    function start() {
      const words = shuffle(BINGO_WORDS).slice(0, 24);
      card = words.slice(0, 12).concat([null], words.slice(12));
      deck = shuffle(BINGO_WORDS);
      called = []; won = false; current = null;
      box.innerHTML =
        '<div class="bingo-wrap"><div><div class="bingo-grid" id="bGrid"></div></div>' +
        '<div class="caller"><p class="zone-label">The caller <span class="fr-inline">· L\'annonceur</span></p>' +
        '<div class="caller-word" id="bWord">Ready?</div>' +
        '<div class="caller-actions"><button class="btn btn-dark" id="bCall" type="button">Call a word</button>' +
        '<button class="btn-reset" id="bRepeat" type="button">Repeat</button><button class="btn-reset" id="bPrint" type="button">Print my card</button></div>' +
        '<label class="check-line"><input type="checkbox" id="bHide" ' + (hidden ? "checked" : "") + '> Listening mode: hide the word <span class="fr-inline">(mode écoute : cacher le mot)</span></label>' +
        '<div class="called-list" id="bCalled"></div></div></div><div class="feedback" id="bFb"></div>';
      const grid = $("#bGrid", box);
      card.forEach((w, i) => {
        const cell = el("button", { class: "bcell", type: "button" });
        cell.dataset.i = i;
        if (!w) { cell.classList.add("free", "marked"); cell.innerHTML = "FREE"; cell.disabled = true; }
        else {
          cell.innerHTML = esc(w[0]) + (w[1] !== w[0] ? "<small>" + esc(w[1]) + "</small>" : "");
          cell.addEventListener("click", () => mark(cell, w));
        }
        grid.appendChild(cell);
      });
      $("#bCall", box).addEventListener("click", call);
      $("#bRepeat", box).addEventListener("click", () => { if (current) speak(current[0]); });
      $("#bPrint", box).addEventListener("click", () => window.print());
      $("#bHide", box).addEventListener("change", (e) => { hidden = e.target.checked; showWord(); });
      setScore(id, 0, 1);
    }
    function showWord() {
      const w = $("#bWord", box);
      if (!current) return;
      w.textContent = current[0];
      w.classList.toggle("hidden-word", hidden);
    }
    function call() {
      if (won) return;
      if (!deck.length) { toast("All the words have been called!"); return; }
      if (current) {
        const s = el("span"); s.textContent = current[0];
        $("#bCalled", box).prepend(s);
      }
      current = deck.pop();
      called.push(current[0]);
      showWord();
      speak(current[0]);
    }
    function mark(cell, w) {
      if (won || cell.classList.contains("marked")) return;
      const fb = $("#bFb", box);
      if (called.includes(w[0])) {
        cell.classList.add("marked", "pop");
        fb.className = "feedback show ok";
        fb.innerHTML = "<strong>Yes! “" + esc(w[0]) + '” was called.</strong><p class="fr">Oui ! Ce mot a été annoncé.</p>';
        checkWin();
      } else {
        cell.classList.remove("miss"); void cell.offsetWidth; cell.classList.add("miss");
        fb.className = "feedback show ko";
        fb.innerHTML = "<strong>Not yet! “" + esc(w[0]) + '” has not been called.</strong><p class="fr">Pas encore ! Ce mot n\'a pas été annoncé.</p>';
      }
    }
    function checkWin() {
      const cells = $$(".bcell", box);
      const line = LINES.find((l) => l.every((i) => cells[i].classList.contains("marked")));
      if (!line) return;
      won = true;
      line.forEach((i) => cells[i].classList.add("win"));
      setScore(id, 1, 1);
      const fb = $("#bFb", box);
      fb.className = "feedback show ok";
      fb.innerHTML = "<strong>BINGO! 🎉 You won after " + called.length + ' words.</strong>Press “New card” to play again.<p class="fr">BINGO ! Tu as gagné. Appuie sur « New card » pour rejouer.</p>';
      speak("Bingo! Congratulations!");
    }
    resetters[id] = start;
    start();
  })();

  /* =========================================================
     GRATITUDE CHAIN
     ========================================================= */
  (function gratitude() {
    const form = $("#gratForm"), input = $("#gratInput"), chain = $("#chain"), count = $("#chainCount");
    let links = store.get("tg-chain", []);
    if (!Array.isArray(links)) links = [];
    function render() {
      chain.innerHTML = "";
      if (!links.length) chain.appendChild(el("p", { class: "chain-empty" }, "Your chain is empty. Add the first link! <span class=\"fr-inline\">Ta chaîne est vide. Ajoute le premier maillon !</span>"));
      links.forEach((t) => {
        const l = el("div", { class: "link" });
        const sentence = "I'm thankful for " + t + ".";
        l.appendChild(document.createTextNode(sentence));
        l.appendChild(sayButton(sentence));
        chain.appendChild(l);
      });
      count.textContent = links.length + (links.length === 1 ? " link" : " links");
    }
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      let t = input.value.trim().replace(/^i'?m thankful for\s*/i, "").replace(/[.!]+$/, "");
      if (!t) { input.focus(); toast("Write something first! · Écris d'abord quelque chose !"); return; }
      links.push(t);
      store.set("tg-chain", links);
      input.value = "";
      render();
      speak("I'm thankful for " + t + ".");
    });
    $$(".chip-idea").forEach((b) => b.addEventListener("click", () => { input.value = b.textContent; input.focus(); }));
    $("#chainClear").addEventListener("click", () => { links = []; store.set("tg-chain", links); render(); });
    render();
  })();

  /* =========================================================
     7-DAY GRATITUDE CHALLENGE
     ========================================================= */
  (function challenge() {
    const list = $("#challenge");
    if (!list) return;
    let done = store.get("tg-challenge", []);
    if (!Array.isArray(done)) done = [];
    $$("li", list).forEach((li) => {
      const d = li.dataset.day;
      const txt = el("div");
      $$(":scope > p", li).forEach((p) => txt.appendChild(p));
      li.appendChild(txt);
      const tick = el("button", { class: "tick", type: "button", "aria-label": "Day " + d + " done" }, "✓");
      li.appendChild(tick);
      const paint = () => { li.classList.toggle("done", done.includes(d)); tick.setAttribute("aria-pressed", String(done.includes(d))); };
      li.addEventListener("click", (e) => {
        if (e.target.closest(".say")) return;
        done = done.includes(d) ? done.filter((x) => x !== d) : done.concat(d);
        store.set("tg-challenge", done);
        paint();
        if (done.length === 7) toast("7 days of gratitude! Well done! · Bravo, 7 jours de gratitude !");
      });
      paint();
    });
  })();
  }

  /* ---------- Speaker buttons on static content ---------- */
  addSpeakers(document);
})();
