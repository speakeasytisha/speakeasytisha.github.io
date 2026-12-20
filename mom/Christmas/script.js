/* =========================================================
   Joyeux Noël, Maman — script.js
   Made with love by Tisha · SpeakEasyTisha
   ========================================================= */
(function () {
  "use strict";

  /* ---------------- helpers ---------------- */
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const norm = (s) => String(s).toLowerCase().replace(/[’`]/g, "'").replace(/\s+/g, " ").replace(/\s*([?!.,;:])\s*/g, "$1").trim().replace(/[.!]$/, "");
  const noAcc = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const say = (text, rate) => `<button class="say" type="button" data-say="${esc(text)}"${rate ? ` data-rate="${rate}"` : ""} title="Écouter / Listen" aria-label="Listen">🔊</button>`;
  const store = {
    get(k, d) { try { const v = localStorage.getItem("maman_" + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem("maman_" + k, JSON.stringify(v)); } catch (e) {} }
  };

  /* ---------------- speech ---------------- */
  const synth = window.speechSynthesis;
  let voices = [];
  function loadVoices() {
    if (!synth) return;
    voices = synth.getVoices().filter((v) => /^fr/i.test(v.lang));
    voices.sort((a, b) => (/fr[-_]FR/i.test(b.lang) - /fr[-_]FR/i.test(a.lang)) || (/(enhanced|premium|natural|google)/i.test(b.name) - /(enhanced|premium|natural|google)/i.test(a.name)));
    const pick = $("#voicePick");
    if (pick) {
      pick.innerHTML = voices.length ? voices.map((v, i) => `<option value="${i}">${esc(v.name)} (${esc(v.lang)})</option>`).join("") : `<option>No French voice found</option>`;
      const saved = store.get("voice", null);
      const idx = voices.findIndex((v) => v.name === saved);
      if (idx >= 0) pick.value = String(idx);
    }
    const st = $("#voiceStatus");
    if (st) {
      if (voices.length) { st.className = "status ok"; st.textContent = `✅ ${voices.length} French voice(s) found on this device. Parfait !`; }
      else { st.className = "status no"; st.textContent = "⚠️ No French voice found yet. Follow the steps below to install one, then reopen this page."; }
    }
  }
  function currentVoice() {
    const saved = store.get("voice", null);
    return voices.find((v) => v.name === saved) || voices[0] || null;
  }
  let speakingBtn = null;
  function speak(text, rate, btn) {
    if (!synth) { toast("Sorry, speech is not available in this browser."); return; }
    synth.cancel();
    if (speakingBtn) speakingBtn.classList.remove("playing");
    const clean = String(text).replace(/[\u{1F300}-\u{1FAFF}\u2600-\u27BF]/gu, "").replace(/_{2,}/g, "...").trim();
    const u = new SpeechSynthesisUtterance(clean);
    u.lang = "fr-FR";
    const v = currentVoice(); if (v) u.voice = v;
    u.rate = rate ? Number(rate) : Number($("#rate").value || 0.8);
    if (btn) { speakingBtn = btn; btn.classList.add("playing"); }
    u.onend = u.onerror = () => { if (btn) btn.classList.remove("playing"); };
    synth.speak(u);
  }
  function speakSequence(list, i = 0) {
    if (i >= list.length) return;
    const u = new SpeechSynthesisUtterance(list[i]);
    u.lang = "fr-FR"; const v = currentVoice(); if (v) u.voice = v;
    u.rate = Number($("#rate").value || 0.8);
    u.onend = () => setTimeout(() => speakSequence(list, i + 1), 350);
    if (i === 0) synth.cancel();
    synth.speak(u);
  }
  if (synth) { loadVoices(); synth.onvoiceschanged = loadVoices; setTimeout(loadVoices, 800); }
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-say]");
    if (b) { e.stopPropagation(); speak(b.dataset.say, b.dataset.rate, b); }
  });

  /* ---------------- stars, toast, confetti ---------------- */
  let stars = store.get("stars", 0);
  const starEl = $("#starCount");
  starEl.textContent = stars;
  function addStars(n) { stars += n; store.set("stars", stars); starEl.textContent = stars; }
  let toastT;
  function toast(msg) { const t = $("#toast"); t.textContent = msg; t.classList.add("show"); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("show"), 2300); }
  const cheers = ["Bravo, Maman ! 🎉", "Super ! ⭐", "Parfait ! 💛", "Excellent ! 🥳", "Magnifique ! ✨", "Tu es géniale ! 💖", "Très bien ! 👏", "Formidable ! 🎄"];
  const cheer = () => cheers[Math.floor(Math.random() * cheers.length)];
  const cc = $("#confetti"), cx = cc.getContext("2d");
  let confettiParts = [], confettiRunning = false;
  function confetti() {
    cc.width = innerWidth; cc.height = innerHeight;
    const cols = ["#d4a843", "#7a1730", "#1f4d3a", "#f3dc9a", "#e85d75", "#ffffff"];
    for (let i = 0; i < 140; i++) confettiParts.push({ x: innerWidth / 2, y: innerHeight / 3, vx: (Math.random() - .5) * 14, vy: Math.random() * -12 - 2, s: Math.random() * 7 + 4, c: cols[i % cols.length], r: Math.random() * 6, life: 120 });
    if (!confettiRunning) { confettiRunning = true; requestAnimationFrame(confLoop); }
  }
  function confLoop() {
    cx.clearRect(0, 0, cc.width, cc.height);
    confettiParts.forEach((p) => { p.x += p.vx; p.y += p.vy; p.vy += .35; p.r += .1; p.life--; cx.save(); cx.translate(p.x, p.y); cx.rotate(p.r); cx.fillStyle = p.c; cx.fillRect(-p.s / 2, -p.s / 2, p.s, p.s * .6); cx.restore(); });
    confettiParts = confettiParts.filter((p) => p.life > 0 && p.y < cc.height + 20);
    if (confettiParts.length) requestAnimationFrame(confLoop); else { confettiRunning = false; cx.clearRect(0, 0, cc.width, cc.height); }
  }

  /* ---------------- snow ---------------- */
  (function snow() {
    const c = $("#snow"), x = c.getContext("2d"); let flakes = [];
    function size() { c.width = innerWidth; c.height = innerHeight; flakes = Array.from({ length: Math.min(90, Math.floor(innerWidth / 14)) }, () => ({ x: Math.random() * c.width, y: Math.random() * c.height, r: Math.random() * 2.6 + .8, s: Math.random() * .6 + .25, d: Math.random() * 2 })); }
    size(); addEventListener("resize", size);
    (function loop() {
      x.clearRect(0, 0, c.width, c.height); x.fillStyle = "rgba(212,168,67,.55)";
      flakes.forEach((f) => { f.y += f.s; f.x += Math.sin(f.d += .01) * .4; if (f.y > c.height) { f.y = -5; f.x = Math.random() * c.width; } x.beginPath(); x.arc(f.x, f.y, f.r, 0, 6.3); x.fill(); });
      requestAnimationFrame(loop);
    })();
  })();

  /* ---------------- tabs + toggles ---------------- */
  function showTab(id) {
    $$(".tab").forEach((t) => t.classList.toggle("active", t.dataset.target === id));
    $$(".panel").forEach((p) => p.classList.toggle("active", p.id === id));
    store.set("tab", id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  $$(".tab").forEach((t) => t.addEventListener("click", () => showTab(t.dataset.target)));
  const toggleEN = $("#toggleEN");
  toggleEN.checked = store.get("en", true);
  document.body.classList.toggle("hide-en", !toggleEN.checked);
  toggleEN.addEventListener("change", () => { document.body.classList.toggle("hide-en", !toggleEN.checked); store.set("en", toggleEN.checked); });
  const rate = $("#rate"); rate.value = store.get("rate", 0.8); rate.addEventListener("change", () => store.set("rate", rate.value));
  $("#voicePick").addEventListener("change", (e) => { const v = voices[Number(e.target.value)]; if (v) { store.set("voice", v.name); speak("Bonjour Maman !"); } });

  function phraseRow(p) {
    return `<div class="phrase">${p.ico ? `<span class="ico">${p.ico}</span>` : ""}${say(p.fr)}<div><span class="fr">${esc(p.fr)}</span><span class="en">${esc(p.en)}</span>${p.note ? `<span class="note">💡 ${esc(p.note)}</span>` : ""}</div></div>`;
  }

  /* =========================================================
     1. NOËL
     ========================================================= */
  const photos = [
    { src: "tisha-portrait-tree.jpg", fr: "Moi, ta fille qui t'aime 💛", en: "Me, your daughter who loves you" },
    { src: "mom-smile.jpg", fr: "Mon plus beau cadeau 🎁", en: "My most beautiful gift" },
    { src: "mom-sunset.jpg", fr: "Belle comme une nuit de Noël", en: "As beautiful as Christmas night" },
    { src: "us-selfie.jpg", fr: "Toi et moi ❤️", en: "You and me, cheek to cheek" },
    { src: "us-together.jpg", fr: "Mon idole, toujours", en: "My idol, always" },
    { src: "mom-balloon.jpg", fr: "Douceur et tendresse", en: "Gentleness and tenderness" },
    { src: "mom-with-babies.jpg", fr: "Tout ton amour", en: "All your love" },
    { src: "girls-and-dog.jpg", fr: "Des souvenirs précieux", en: "Precious memories" },
    { src: "tricycle.jpg", fr: "La magie de Noël", en: "The magic of Christmas" },
    { src: "beach.jpg", fr: "La joie de vivre", en: "The joy of life" }
  ];
  $$(".note-photos").forEach((row) => {
    row.innerHTML = row.dataset.photos.split(",").map(Number).map((i) => { const p = photos[i]; return `<figure class="photo ornament" data-i="${i}"><span class="hang">🎀</span><img src="images/${p.src}" alt="${esc(p.en)}"><figcaption>${esc(p.fr)}<small class="en">${esc(p.en)}</small></figcaption></figure>`; }).join("");
  });
  let lbI = 0;
  const lb = $("#lightbox");
  function openLB(i) { lbI = (i + photos.length) % photos.length; $("#lbImg").src = "images/" + photos[lbI].src; $("#lbImg").alt = photos[lbI].en; $("#lbCap").textContent = photos[lbI].fr; lb.hidden = false; }
  $("#letter").addEventListener("click", (e) => { const f = e.target.closest(".photo"); if (f) openLB(Number(f.dataset.i)); });
  $(".lb-close").addEventListener("click", () => (lb.hidden = true));
  $(".lb-prev").addEventListener("click", () => openLB(lbI - 1));
  $(".lb-next").addEventListener("click", () => openLB(lbI + 1));
  lb.addEventListener("click", (e) => { if (e.target === lb) lb.hidden = true; });
  document.addEventListener("keydown", (e) => { if (lb.hidden) return; if (e.key === "Escape") lb.hidden = true; if (e.key === "ArrowRight") openLB(lbI + 1); if (e.key === "ArrowLeft") openLB(lbI - 1); });

  $("#openLetter").addEventListener("click", () => {
    const l = $("#letter"); l.hidden = false; l.scrollIntoView({ behavior: "smooth", block: "start" });
    if (!store.get("letterOpened", false)) { store.set("letterOpened", true); addStars(1); }
    confetti();
  });

  const xmas = [
    { ico: "🎄", fr: "Joyeux Noël !", en: "Merry Christmas!" },
    { ico: "❤️", fr: "Je t'aime pour toujours et un jour de plus.", en: "I love you forever and another day." },
    { ico: "🥰", fr: "Je t'aime de tout mon cœur.", en: "I love you with all my heart." },
    { ico: "🤗", fr: "Tu me manques.", en: "I miss you. (literally: you are missing to me)", note: "In French it's backwards: 'Tu me manques' = I miss you." },
    { ico: "🏡", fr: "Je suis si heureuse d'être avec vous.", en: "I'm so happy to be with you all." },
    { ico: "🎁", fr: "Merci pour ce merveilleux cadeau.", en: "Thank you for this wonderful gift." },
    { ico: "🥂", fr: "Bonne année et bonne santé !", en: "Happy New Year and good health!", note: "The French always wish 'bonne santé' with the New Year." },
    { ico: "👩‍👧", fr: "Je suis fière de ma fille.", en: "I'm proud of my daughter." },
    { ico: "😘", fr: "Gros bisous !", en: "Big kisses! (how the French end a loving message)" }
  ];
  $("#xmasPhrases").innerHTML = xmas.map(phraseRow).join("");

  /* =========================================================
     2. ME PRÉSENTER
     ========================================================= */
  const portrait = [
    { ico: "👋", fr: "Bonjour ! Je m'appelle ___.", en: "Hello! My name is ___." },
    { ico: "🇺🇸", fr: "Je suis américaine.", en: "I'm American.", note: "Feminine: américaine (a woman) / américain (a man)." },
    { ico: "🧠", fr: "J'étais psychologue.", en: "I was a psychologist.", note: "No 'une' before a job in French: Je suis psychologue (not 'une psychologue')." },
    { ico: "🎓", fr: "J'ai un master en psychologie.", en: "I have a master's degree in psychology." },
    { ico: "⚖️", fr: "J'ai aussi travaillé comme médiatrice au tribunal.", en: "I also worked as a mediator in the courts." },
    { ico: "🤝", fr: "J'aime écouter les gens et les aider.", en: "I love listening to people and helping them." },
    { ico: "👩‍👧", fr: "Je suis la maman de Tisha. Elle habite en France.", en: "I'm Tisha's mom. She lives in France." },
    { ico: "🎄", fr: "Je suis ici pour passer du temps avec ma famille.", en: "I'm here to spend time with my family." },
    { ico: "📚", fr: "J'apprends le français. Je parle un petit peu.", en: "I'm learning French. I speak a little bit." },
    { ico: "😊", fr: "Je suis très heureuse d'être en France !", en: "I'm very happy to be in France!" }
  ];
  $("#portrait").innerHTML = portrait.map(phraseRow).join("");
  $("#playPortrait").addEventListener("click", () => speakSequence(portrait.map((p) => p.fr.replace("___", "..."))));

  const builderFields = [
    { id: "name", label: "Ton prénom (Your first name)", type: "text", ph: "ex: Linda" },
    { id: "nat", label: "Nationalité", opts: [["Je suis américaine.", "I'm American."], ["Je suis américaine, de Nouvelle-Angleterre.", "I'm American, from New England."], ["Je viens des États-Unis.", "I come from the United States."]] },
    { id: "job", label: "Mon métier (My job)", opts: [["J'étais psychologue.", "I was a psychologist."], ["Je suis psychologue à la retraite.", "I'm a retired psychologist."], ["J'ai été psychologue pendant de nombreuses années.", "I was a psychologist for many years."]] },
    { id: "study", label: "Mes études (My studies)", opts: [["J'ai un master en psychologie.", "I have a master's in psychology."], ["J'ai fait un master en psychologie.", "I did a master's in psychology."], ["", "(skip)"]] },
    { id: "court", label: "Médiation", opts: [["J'ai aussi travaillé comme médiatrice au tribunal.", "I also worked as a mediator in the courts."], ["J'ai été médiatrice judiciaire.", "I was a court mediator."], ["", "(skip)"]] },
    { id: "fam", label: "Ma famille (My family)", opts: [["Je suis la maman de Tisha.", "I'm Tisha's mom."], ["Ma fille habite en France depuis plus de vingt ans.", "My daughter has lived in France for over twenty years."], ["J'ai des petits-enfants français !", "I have French grandchildren!"]] },
    { id: "why", label: "Pourquoi je suis ici (Why I'm here)", opts: [["Je suis ici pour voir ma famille.", "I'm here to see my family."], ["Je suis ici pour les vacances.", "I'm here for the holidays."], ["Je suis ici pour Noël.", "I'm here for Christmas."]] },
    { id: "fr", label: "Mon français", opts: [["J'apprends le français.", "I'm learning French."], ["Je parle un petit peu français.", "I speak a little French."], ["Je ne parle pas bien français, mais j'essaie !", "I don't speak French well, but I'm trying!"]] },
    { id: "feel", label: "Pour finir (To finish)", opts: [["Je suis ravie de vous rencontrer !", "I'm delighted to meet you!"], ["Je suis très heureuse d'être ici.", "I'm very happy to be here."], ["J'adore la France !", "I love France!"]] }
  ];
  $("#builder").innerHTML = builderFields.map((f) => f.type === "text"
    ? `<label>${esc(f.label)}<input id="b_${f.id}" placeholder="${esc(f.ph)}" value="${esc(store.get("b_" + f.id, ""))}"></label>`
    : `<label>${esc(f.label)}<select class="select" id="b_${f.id}">${f.opts.map((o, i) => `<option value="${i}">${esc(o[0] || "— (skip) —")}</option>`).join("")}</select></label>`).join("");
  function buildIntro() {
    const name = $("#b_name").value.trim();
    store.set("b_name", name);
    let fr = [`Bonjour ! Je m'appelle ${name || "..."}.`], en = [`Hello! My name is ${name || "..."}.`];
    builderFields.slice(1).forEach((f) => { const o = f.opts[Number($("#b_" + f.id).value)]; if (o && o[0]) { fr.push(o[0]); en.push(o[1]); } });
    $("#builderText").textContent = fr.join(" ");
    $("#builderEN").textContent = en.join(" ");
  }
  $("#builder").addEventListener("input", buildIntro); $("#builder").addEventListener("change", buildIntro); buildIntro();
  $("#speakBuilder").addEventListener("click", (e) => speak($("#builderText").textContent, null, e.currentTarget));
  $("#copyBuilder").addEventListener("click", () => { navigator.clipboard && navigator.clipboard.writeText($("#builderText").textContent).then(() => toast("Copié ! 📋")); });

  const smalltalk = [
    { q: "Comment vous appelez-vous ?", qen: "What's your name?", a: [["Je m'appelle ___.", "My name is ___."], ["Je m'appelle ___. Et vous ?", "My name is ___. And you?"], ["Je m'appelle ___, je suis la maman de Tisha. Enchantée !", "My name is ___, I'm Tisha's mom. Nice to meet you!"]] },
    { q: "Vous venez d'où ?", qen: "Where are you from?", a: [["Je viens des États-Unis.", "I'm from the United States."], ["Je suis américaine, je viens de Nouvelle-Angleterre.", "I'm American, from New England."], ["Je suis américaine, mais ma fille habite ici, en Vendée.", "I'm American, but my daughter lives here, in the Vendée."]] },
    { q: "Qu'est-ce que vous faites dans la vie ?", qen: "What do you do (for a living)?", a: [["Je suis à la retraite.", "I'm retired."], ["J'étais psychologue. Maintenant, je suis à la retraite.", "I was a psychologist. Now I'm retired."], ["J'ai été psychologue et médiatrice au tribunal. J'adorais aider les gens.", "I was a psychologist and a court mediator. I loved helping people."]] },
    { q: "Vous êtes en France pour combien de temps ?", qen: "How long are you in France for?", a: [["Pour deux semaines.", "For two weeks."], ["Je reste deux semaines, pour les fêtes.", "I'm staying two weeks, for the holidays."], ["Je reste jusqu'au début janvier. Je veux profiter de ma famille !", "I'm staying until early January. I want to enjoy my family!"]] },
    { q: "Vous parlez français ?", qen: "Do you speak French?", a: [["Un petit peu.", "A little bit."], ["Un petit peu. J'apprends ! Pouvez-vous parler lentement ?", "A little. I'm learning! Can you speak slowly?"], ["J'apprends le français grâce à ma fille. Elle est professeure d'anglais !", "I'm learning French thanks to my daughter. She's an English teacher!"]] },
    { q: "C'est votre première fois en France ?", qen: "Is it your first time in France?", a: [["Non, je suis déjà venue.", "No, I've already come."], ["Non, je suis déjà venue plusieurs fois. J'adore la France.", "No, I've come several times. I love France."], ["Non ! Ma fille habite ici depuis plus de vingt ans, alors je viens souvent.", "No! My daughter has lived here for over 20 years, so I come often."]] },
    { q: "Vous aimez la France ?", qen: "Do you like France?", a: [["Oui, beaucoup !", "Yes, a lot!"], ["Oui, j'adore ! La nourriture est délicieuse.", "Yes, I love it! The food is delicious."], ["J'adore la France : la mer, les marchés, le pain… et surtout ma famille !", "I love France: the sea, the markets, the bread… and above all my family!"]] },
    { q: "Vous avez des enfants ?", qen: "Do you have children?", a: [["Oui, j'ai des enfants.", "Yes, I have children."], ["Oui, et j'ai des petits-enfants ici, en France.", "Yes, and I have grandchildren here, in France."], ["Oui ! Ma fille habite en France et mes petits-enfants sont bilingues.", "Yes! My daughter lives in France and my grandchildren are bilingual."]] },
    { q: "Il fait froid aujourd'hui, non ?", qen: "It's cold today, isn't it?", a: [["Oui, il fait froid !", "Yes, it's cold!"], ["Oui, mais c'est moins froid que chez moi !", "Yes, but it's less cold than at home!"], ["Oui, mais avec ma famille, j'ai chaud au cœur.", "Yes, but with my family my heart is warm."]] },
    { q: "Bon séjour !", qen: "Have a nice stay!", a: [["Merci beaucoup !", "Thank you very much!"], ["Merci, vous êtes très gentil(le) !", "Thank you, you're very kind!"], ["Merci beaucoup ! Bonne journée et joyeux Noël !", "Thank you! Have a nice day and merry Christmas!"]] }
  ];
  $("#smalltalk").innerHTML = smalltalk.map((s) => `<details><summary>${say(s.q)}<span><b>${esc(s.q)}</b> <span class="en-inline">${esc(s.qen)}</span></span></summary><div class="acc-body">${s.a.map((a, i) => `<div class="phrase">${say(a[0])}<div><span class="level l${i + 1}">${["Simple", "Plus", "Wow !"][i]}</span><span class="fr">${esc(a[0])}</span><span class="en">${esc(a[1])}</span></div></div>`).join("")}</div></details>`).join("");

  /* ---------------- recorder ---------------- */
  function setupRecorder(el) {
    el.innerHTML = `<button class="btn wine" data-act="rec">⏺️ Enregistrer</button><button class="btn" data-act="stop" disabled>⏹️ Stop</button><span class="rec-status">Ready</span><audio controls hidden></audio><a class="btn ghost" data-act="dl" hidden>⬇️ Télécharger</a>`;
    let mr, chunks = [], stream;
    const st = $(".rec-status", el), audio = $("audio", el), dl = $("[data-act=dl]", el), bRec = $("[data-act=rec]", el), bStop = $("[data-act=stop]", el);
    bRec.addEventListener("click", async () => {
      if (!navigator.mediaDevices || !window.MediaRecorder) { st.textContent = "Recording isn't supported in this browser. Try Chrome or Safari."; return; }
      try {
        stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        const type = ["audio/webm", "audio/mp4", "audio/ogg"].find((t) => MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(t)) || "";
        mr = new MediaRecorder(stream, type ? { mimeType: type } : undefined); chunks = [];
        mr.ondataavailable = (e) => e.data.size && chunks.push(e.data);
        mr.onstop = () => {
          const blob = new Blob(chunks, { type: mr.mimeType || "audio/webm" });
          const url = URL.createObjectURL(blob);
          audio.src = url; audio.hidden = false;
          dl.href = url; dl.download = "maman-francais." + (/mp4/.test(blob.type) ? "m4a" : /ogg/.test(blob.type) ? "ogg" : "webm"); dl.hidden = false;
          st.textContent = "🎧 Écoute-toi ! (Listen to yourself)";
          stream.getTracks().forEach((t) => t.stop());
          if (!store.get("recorded", false)) { store.set("recorded", true); addStars(2); toast("Première voix enregistrée ! +2 ⭐"); }
        };
        mr.start(); bRec.disabled = true; bStop.disabled = false; st.innerHTML = '<span class="rec-dot"></span>Recording… speak now!';
      } catch (err) { st.textContent = "Microphone not allowed. Please allow the microphone and try again."; }
    });
    bStop.addEventListener("click", () => { if (mr && mr.state !== "inactive") mr.stop(); bRec.disabled = false; bStop.disabled = true; });
  }
  $$("[data-recorder]").forEach(setupRecorder);

  /* =========================================================
     3. LE VOYAGE
     ========================================================= */
  const steps = [
    {
      ico: "✈️", fr: "L'arrivée à l'aéroport", en: "Landing at Charles de Gaulle",
      do: ["Follow the signs <b>Arrivées</b>, then <b>Contrôle des passeports</b>.", "Choose the line <b>Tous passeports / All passports</b> (not the EU line).", "Since late 2025, non-European visitors may have to give their <b>fingerprints and a photo</b> (new EU entry system). It can take a few extra minutes. Totally normal!", "Have your passport and your address in France ready (Tisha's address)."],
      see: [["Arrivées", ""], ["Contrôle des passeports", ""], ["Tous passeports / All passports", "yellow"], ["Sortie / Exit", "green"]],
      talk: [["Bonjour !", "Hello! (always say it first)"], ["Voici mon passeport.", "Here is my passport."], ["Je suis ici en vacances.", "I'm here on vacation."], ["Je viens voir ma fille.", "I'm coming to see my daughter."], ["Je reste deux semaines.", "I'm staying two weeks."], ["Je vais chez ma fille, en Vendée.", "I'm going to my daughter's, in the Vendée."]],
      hear: [["Votre passeport, s'il vous plaît.", "Your passport, please."], ["Quel est le motif de votre voyage ?", "What is the reason for your trip?"], ["Combien de temps restez-vous ?", "How long are you staying?"], ["Regardez la caméra.", "Look at the camera."], ["Posez vos doigts ici.", "Put your fingers here."], ["C'est bon. Bon séjour !", "That's fine. Enjoy your stay!"]],
      tip: "In France, ALWAYS start with « Bonjour » before anything else, even with an officer. It's the magic key to kindness. 🗝️"
    },
    {
      ico: "🧳", fr: "Les bagages", en: "Baggage claim & customs",
      do: ["Follow <b>Livraison bagages</b> (Baggage claim).", "Find your flight number on the screen to know your <b>tapis</b> (belt).", "Luggage carts (<b>chariots</b>) are free.", "Then go through the green exit <b>Rien à déclarer</b> (Nothing to declare)."],
      see: [["Livraison bagages", ""], ["Tapis 32", ""], ["Rien à déclarer", "green"], ["Objets à déclarer", ""]],
      talk: [["Excusez-moi, où sont les chariots ?", "Excuse me, where are the luggage carts?"], ["C'est le tapis pour mon vol ?", "Is this the belt for my flight?"], ["C'est ma valise, merci !", "That's my suitcase, thank you!"], ["Ma valise n'est pas arrivée.", "My suitcase didn't arrive."]],
      hear: [["Les bagages du vol AF 333 arrivent au tapis 32.", "Bags from flight AF 333 arrive at belt 32."], ["Allez au comptoir des bagages perdus.", "Go to the lost luggage desk."], ["Vous avez quelque chose à déclarer ?", "Do you have anything to declare?"]],
      tip: "If your bag is lost, don't leave the baggage area! Go to the desk « Bagages perdus / Lost luggage » before exiting, with your boarding pass. 🧾"
    },
    {
      ico: "🧭", fr: "Trouver la gare TGV", en: "Finding the TGV train station",
      do: ["Your TGV leaves <b>directly from the airport</b>: the station is called <b>Aéroport Charles de Gaulle 2 TGV</b>. You do NOT go into Paris.", "<b>If you land in Terminal 2</b> (2A to 2G): follow the signs <b>Trains / Gare TGV</b>. The station is in the middle, between Terminals 2C-2D and 2E-2F, under the Sheraton hotel. 5 to 15 minutes on foot.", "<b>If you land in Terminal 1 or 3</b>: take the free little automatic train <b>CDGVAL</b> to the stop <b>Terminal 2 – Gare</b> (about 8 minutes).", "⚠️ Do not take the <b>RER B</b> (the train to Paris). Your train is the big <b>TGV</b>."],
      see: [["🚆 Trains", ""], ["Gare TGV – SNCF", ""], ["CDGVAL ➜ Terminal 2", ""], ["RER B ➜ Paris ⚠️ pas pour toi", "yellow"], ["Ascenseur", ""]],
      talk: [["Excusez-moi, où est la gare TGV, s'il vous plaît ?", "Excuse me, where is the TGV station, please?"], ["Je cherche le train pour Nantes.", "I'm looking for the train to Nantes."], ["C'est par où ?", "Which way is it?"], ["C'est loin ?", "Is it far?"], ["Où est l'ascenseur ?", "Where is the elevator?"]],
      hear: [["Suivez les panneaux « Trains ».", "Follow the 'Trains' signs."], ["C'est tout droit.", "It's straight ahead."], ["À gauche, puis à droite.", "Left, then right."], ["Prenez le CDGVAL jusqu'au Terminal 2.", "Take the CDGVAL to Terminal 2."], ["C'est à dix minutes à pied.", "It's ten minutes on foot."]],
      tip: "Look for people in uniforms or the « Information » desks. Airport staff are used to helping travelers. Say: « Bonjour, je cherche la gare TGV, s'il vous plaît. » 😊"
    },
    {
      ico: "🎫", fr: "Le billet", en: "Your ticket",
      do: ["Your ticket is probably already on your phone in the <b>SNCF Connect</b> app (a <b>QR code</b>). Take a <b>screenshot</b> in case you have no internet.", "No need to stamp (<b>composter</b>) an e-ticket.", "Check: <b>date, time, train number, voiture</b> (car) and <b>place</b> (seat).", "If you need to buy a ticket: use the machines <b>Billets Grandes Lignes</b> (tap the English flag 🇬🇧) or go to the ticket office: <b>Espace de vente</b>.", "Your ticket may say <b>TGV INOUI</b> or <b>OUIGO</b> (the low-cost TGV). For OUIGO, be at the platform at least 30 minutes early and check your luggage allowance."],
      see: [["Espace de vente", ""], ["Billets Grandes Lignes", ""], ["TGV INOUI", ""], ["OUIGO", ""]],
      talk: [["Bonjour, je voudrais un billet pour Nantes, s'il vous plaît.", "Hello, I'd like a ticket to Nantes, please."], ["Un aller simple, en seconde classe.", "A one-way ticket, second class."], ["Pour le prochain train, s'il vous plaît.", "For the next train, please."], ["Je peux payer par carte ?", "Can I pay by card?"], ["Pouvez-vous l'écrire, s'il vous plaît ?", "Can you write it down, please?"]],
      hear: [["Aller simple ou aller-retour ?", "One-way or round trip?"], ["En première ou en seconde ?", "First or second class?"], ["Vous avez une carte de réduction ?", "Do you have a discount card?"], ["Ça fait quatre-vingt-neuf euros.", "That's 89 euros."], ["Voiture quatorze, place cinquante-deux.", "Car 14, seat 52."]],
      tip: "Ask them to write things down: « Pouvez-vous l'écrire, s'il vous plaît ? » Numbers are much easier to read than to hear! ✍️"
    },
    {
      ico: "🖥️", fr: "Le tableau des départs", en: "The departures board",
      do: ["Find the big yellow/blue screen <b>Départs</b>.", "Find your train with the <b>heure</b> (time) and the <b>N° de train</b> (train number).", "The <b>voie</b> (platform) appears about <b>20 minutes before</b> departure. Before that, relax in the hall. ☕", "Look at the <b>Info</b> column: <b>À l'heure</b> = on time · <b>Retard</b> = delayed · <b>Supprimé</b> = cancelled."],
      see: [["Départs", "yellow"], ["Heure · Destination · N° · Voie", ""], ["À l'heure", "green"], ["Retard 15 min", "yellow"]],
      board: true,
      talk: [["Le train pour Nantes part de quelle voie ?", "Which platform does the train to Nantes leave from?"], ["Est-ce que le train est à l'heure ?", "Is the train on time?"], ["La voie est affichée quand ?", "When is the platform shown?"]],
      hear: [["La voie n'est pas encore affichée.", "The platform isn't shown yet."], ["Le train a dix minutes de retard.", "The train is ten minutes late."], ["Le TGV INOUI numéro 5 2 1 3, à destination de Nantes, partira voie 4.", "TGV INOUI number 5213, going to Nantes, will leave from platform 4."]],
      tip: "The destination on the board is the LAST stop of the train. Always check the train NUMBER on your ticket: it's the safest way. 🔢"
    },
    {
      ico: "🚉", fr: "Sur le quai", en: "On the platform",
      do: ["Go down to your <b>voie</b> (escalator or <b>ascenseur</b>).", "Look at the screen showing the <b>composition du train</b>: it shows where your <b>voiture</b> (car) will stop, with letters on the platform (zones A, B, C…). Go wait in your zone.", "⚠️ Some TGVs are two trains attached together. Check the car number on the door before you get on.", "A TGV <b>Duplex</b> has 2 floors: <b>salle haute</b> (upstairs) and <b>salle basse</b> (downstairs). Your ticket tells you which."],
      see: [["Voie 4", ""], ["Composition du train", ""], ["Repère C", "yellow"], ["Voiture 14", ""]],
      talk: [["C'est bien le train pour Nantes ?", "This is the train to Nantes, right?"], ["Où s'arrête la voiture quatorze ?", "Where does car 14 stop?"], ["Pouvez-vous m'aider avec ma valise, s'il vous plaît ?", "Can you help me with my suitcase, please?"], ["Merci, c'est très gentil !", "Thank you, that's very kind!"]],
      hear: [["Le train à destination de Nantes va entrer en gare, voie 4.", "The train to Nantes is about to arrive, platform 4."], ["Éloignez-vous de la bordure du quai.", "Step back from the edge of the platform."], ["Attention à la fermeture des portes.", "Watch out, the doors are closing."], ["Le départ est imminent.", "Departure is imminent."]],
      tip: "French people are happy to help with a heavy suitcase if you ask kindly: « Excusez-moi, pouvez-vous m'aider, s'il vous plaît ? » 💪"
    },
    {
      ico: "💺", fr: "Trouver ma place", en: "Finding my seat",
      do: ["The <b>car number</b> is on a screen next to the door.", "Put a big suitcase on the <b>luggage racks</b> at the end of the car. Keep your bag with your passport and phone with you.", "Seat numbers are above the seats or next to the window.", "If someone is in your seat: smile, show your ticket, and say the sentence below. 😊"],
      see: [["Voiture 14", ""], ["Places 41 – 68", ""], ["Bagages", ""], ["Toilettes", ""]],
      talk: [["Excusez-moi, je crois que c'est ma place.", "Excuse me, I think this is my seat."], ["Pardon, je peux passer ?", "Sorry, may I get through?"], ["Est-ce que cette place est libre ?", "Is this seat free?"], ["Où est-ce que je peux mettre ma valise ?", "Where can I put my suitcase?"]],
      hear: [["Oh, pardon, je me suis trompé !", "Oh, sorry, I made a mistake!"], ["Bien sûr, allez-y.", "Of course, go ahead."], ["Oui, elle est libre.", "Yes, it's free."], ["Il y a de la place au bout de la voiture.", "There's room at the end of the car."]],
      tip: "« Pardon » is the polite word to get past someone. You will hear it 100 times a day in France! 🙏"
    },
    {
      ico: "🚄", fr: "Pendant le voyage", en: "During the trip",
      do: ["The trip takes about <b>3 h 30 to 4 h</b>. Relax! 😌", "A <b>contrôleur</b> (ticket inspector) may check your ticket: show your QR code (and sometimes your passport).", "Want a coffee? Go to the <b>voiture-bar</b> (bar car).", "The train may stop at <b>Massy TGV</b>, <b>Le Mans</b>, <b>Angers Saint-Laud</b>… Nantes is usually the last stop. Listen for « Prochain arrêt » (next stop)."],
      see: [["Voiture-bar", ""], ["Toilettes", ""], ["Prochain arrêt : Nantes", "yellow"], ["Sortie", "green"]],
      talk: [["Voilà mon billet.", "Here is my ticket."], ["Où est la voiture-bar, s'il vous plaît ?", "Where is the bar car, please?"], ["Un café et une bouteille d'eau, s'il vous plaît.", "A coffee and a bottle of water, please."], ["Quel est le prochain arrêt ?", "What is the next stop?"], ["On arrive à Nantes à quelle heure ?", "What time do we arrive in Nantes?"]],
      hear: [["Bonjour, contrôle des billets, s'il vous plaît.", "Hello, ticket check, please."], ["Merci, bon voyage !", "Thank you, have a good trip!"], ["Prochain arrêt : Angers Saint-Laud.", "Next stop: Angers Saint-Laud."], ["La voiture-bar est ouverte.", "The bar car is open."], ["Nous arrivons à Nantes, terminus du train.", "We are arriving in Nantes, the last stop."]],
      tip: "Send Tisha a message when the train leaves: « Je suis dans le train ! 🚄 » 💌"
    },
    {
      ico: "❤️", fr: "L'arrivée à Nantes", en: "Arriving in Nantes",
      do: ["At « Terminus », take all your things. Check your seat: phone, glasses, scarf! 🧣", "Follow the signs <b>Sortie</b> (exit). Nantes station has two exits: <b>Sortie Nord</b> (North, city center side) and <b>Sortie Sud</b> (South). We will tell you which one!", "Call or text us: « Je suis arrivée ! »", "And then… big hugs! 🤗"],
      see: [["Nantes", ""], ["Sortie Nord", "green"], ["Sortie Sud", "green"], ["Taxis", ""]],
      talk: [["Je suis arrivée !", "I've arrived!"], ["Je suis à la sortie Nord.", "I'm at the North exit."], ["Je suis tellement contente de vous voir !", "I'm so happy to see you!"], ["Je vous aime !", "I love you (all)!"]],
      hear: [["Terminus, tous les voyageurs descendent.", "Last stop, all passengers get off."], ["Assurez-vous de n'avoir rien oublié.", "Make sure you haven't forgotten anything."], ["Bienvenue à Nantes, Maman !", "Welcome to Nantes, Mom!"], ["Tu as fait bon voyage ?", "Did you have a good trip?"]],
      tip: "Answer with: « Oui, j'ai fait un très bon voyage ! » 🥰 You did it, Maman!"
    }
  ];
  let stepI = 0;
  const visited = new Set(store.get("visited", [0]));
  function renderMap() {
    $("#journeyMap").innerHTML = steps.map((s, i) => `<div class="stop ${i === stepI ? "current" : ""} ${visited.has(i) ? "done" : ""}" data-i="${i}"><span class="dot">${s.ico}</span>${i + 1}. ${esc(s.fr)}</div>`).join("");
  }
  function boardHTML() {
    return `<table class="conj" style="width:100%;background:#0e2147;color:#ffd200;font-family:monospace;border-radius:8px;overflow:hidden">
      <tr><th style="background:#0a1835;color:#fff">Heure</th><th style="background:#0a1835;color:#fff">Destination</th><th style="background:#0a1835;color:#fff">N°</th><th style="background:#0a1835;color:#fff">Voie</th><th style="background:#0a1835;color:#fff">Info</th></tr>
      <tr><td style="color:#ffd200">13:52</td><td>Lyon Part-Dieu</td><td>5103</td><td>6</td><td>À l'heure</td></tr>
      <tr><td style="color:#ffd200">14:07</td><td><b>Nantes</b></td><td>5213</td><td><b>4</b></td><td>À l'heure</td></tr>
      <tr><td style="color:#ffd200">14:16</td><td>Bordeaux St-Jean</td><td>5241</td><td>–</td><td>Retard 15 min</td></tr>
      <tr><td style="color:#ffd200">14:30</td><td>Lille Europe</td><td>5126</td><td>–</td><td>Supprimé</td></tr></table>
      <p class="en small">Example board. The times and numbers on the day will be different.</p>`;
  }
  function renderStep() {
    const s = steps[stepI];
    visited.add(stepI); store.set("visited", Array.from(visited));
    const list = (arr) => arr.map((p) => `<div class="phrase">${say(p[0])}<div><span class="fr">${esc(p[0])}</span><span class="en">${esc(p[1])}</span></div></div>`).join("");
    $("#stepCard").innerHTML = `
      <div class="step-head"><div class="step-num">${stepI + 1}</div><div><h3>${s.ico} ${esc(s.fr)}</h3><span class="en">${esc(s.en)}</span></div></div>
      <div class="step-grid">
        <div class="box do"><h4>✅ Ce que je fais <span class="en-inline">(What I do)</span></h4><ul>${s.do.map((d) => `<li>${d}</li>`).join("")}</ul></div>
        <div class="box see"><h4>👀 Ce que je vois <span class="en-inline">(Signs I see)</span></h4>${s.see.map((x) => `<span class="sign ${x[1]}">${esc(x[0])}</span>`).join("")}${s.board ? boardHTML() : ""}</div>
        <div class="box talk"><h4>🗣️ Ce que je dis <span class="en-inline">(What I say)</span></h4><div class="phrase-list">${list(s.talk)}</div></div>
        <div class="box hear"><h4>👂 Ce que j'entends <span class="en-inline">(What I hear)</span></h4><div class="phrase-list">${list(s.hear)}</div></div>
      </div>
      <div class="box tip" style="margin-top:1rem"><h4>💡 Le conseil de Tisha <span class="en-inline">(Tisha's tip)</span></h4>${esc(s.tip)}</div>`;
    renderMap();
    $("#prevStep").disabled = stepI === 0;
    $("#nextStep").textContent = stepI === steps.length - 1 ? "🎉 J'y suis arrivée !" : "Étape suivante ➡";
  }
  $("#journeyMap").addEventListener("click", (e) => { const s = e.target.closest(".stop"); if (s) { stepI = Number(s.dataset.i); renderStep(); } });
  $("#prevStep").addEventListener("click", () => { if (stepI > 0) { stepI--; renderStep(); } });
  $("#nextStep").addEventListener("click", () => {
    if (stepI < steps.length - 1) { stepI++; renderStep(); $("#stepCard").scrollIntoView({ behavior: "smooth", block: "start" }); }
    else { confetti(); if (!store.get("journeyDone", false)) { store.set("journeyDone", true); addStars(5); } toast("Bienvenue à Nantes, Maman ! +5 ⭐"); }
  });
  renderStep();

  /* scenes */
  const scenes = [
    { t: "1. À l'information : trouver la gare", en: "At the information desk: finding the station", lines: [
      ["me", "Bonjour madame !", "Hello, madam!"], ["them", "Bonjour madame. Je peux vous aider ?", "Hello. Can I help you?"],
      ["me", "Oui, je cherche la gare TGV, s'il vous plaît.", "Yes, I'm looking for the TGV station, please."], ["them", "Vous êtes au Terminal 2E. Suivez les panneaux « Trains ». C'est tout droit, à environ dix minutes.", "You're in Terminal 2E. Follow the 'Trains' signs. It's straight ahead, about ten minutes."],
      ["me", "Il y a un ascenseur ? J'ai une grosse valise.", "Is there an elevator? I have a big suitcase."], ["them", "Oui, l'ascenseur est à côté des escaliers mécaniques.", "Yes, the elevator is next to the escalators."],
      ["me", "Merci beaucoup, bonne journée !", "Thank you very much, have a nice day!"], ["them", "Avec plaisir. Bon voyage !", "My pleasure. Have a good trip!"]] },
    { t: "2. Au guichet : acheter un billet", en: "At the ticket office: buying a ticket", lines: [
      ["them", "Bonjour madame, c'est pour quelle destination ?", "Hello, what's your destination?"], ["me", "Bonjour. Je voudrais un billet pour Nantes, s'il vous plaît.", "Hello. I'd like a ticket to Nantes, please."],
      ["them", "Aller simple ou aller-retour ?", "One-way or round trip?"], ["me", "Un aller simple, pour le prochain train.", "One-way, for the next train."],
      ["them", "Le prochain TGV part à 14 h 07. En première ou en seconde ?", "The next TGV leaves at 2:07 pm. First or second class?"], ["me", "En seconde, s'il vous plaît. C'est combien ?", "Second, please. How much is it?"],
      ["them", "Ça fait quatre-vingt-neuf euros. Vous payez comment ?", "That's 89 euros. How are you paying?"], ["me", "Par carte. Pouvez-vous écrire la voiture et la place, s'il vous plaît ?", "By card. Can you write down the car and seat, please?"],
      ["them", "Bien sûr : voiture 14, place 52. Voilà votre billet.", "Of course: car 14, seat 52. Here's your ticket."], ["me", "Merci beaucoup !", "Thank you very much!"]] },
    { t: "3. Sur le quai : c'est le bon train ?", en: "On the platform: is it the right train?", lines: [
      ["me", "Excusez-moi monsieur, c'est bien le train pour Nantes ?", "Excuse me sir, is this the train to Nantes?"], ["them", "Oui madame, c'est le TGV 5213 pour Nantes.", "Yes madam, it's TGV 5213 to Nantes."],
      ["me", "Où s'arrête la voiture quatorze ?", "Where does car 14 stop?"], ["them", "La voiture 14 est au repère C, là-bas, à gauche.", "Car 14 is at marker C, over there, on the left."],
      ["me", "Merci ! Et vous pouvez m'aider avec ma valise, s'il vous plaît ?", "Thanks! And can you help me with my suitcase, please?"], ["them", "Bien sûr, avec plaisir.", "Of course, with pleasure."]] },
    { t: "4. Quelqu'un est à ma place", en: "Someone is in my seat", lines: [
      ["me", "Excusez-moi monsieur, je crois que c'est ma place. Place cinquante-deux.", "Excuse me sir, I think this is my seat. Seat 52."], ["them", "Ah bon ? Je peux voir votre billet ?", "Really? Can I see your ticket?"],
      ["me", "Oui, voilà : voiture quatorze, place cinquante-deux.", "Yes, here: car 14, seat 52."], ["them", "Oh, pardon ! Je suis dans la mauvaise voiture. Je suis désolé.", "Oh, sorry! I'm in the wrong car. I'm sorry."],
      ["me", "Pas de problème ! Bon voyage.", "No problem! Have a good trip."]] },
    { t: "5. Le contrôle des billets", en: "The ticket check", lines: [
      ["them", "Bonjour madame, contrôle des billets, s'il vous plaît.", "Hello madam, ticket check, please."], ["me", "Bonjour ! Voilà mon billet, sur mon téléphone.", "Hello! Here's my ticket, on my phone."],
      ["them", "Merci. Vous allez jusqu'à Nantes ?", "Thank you. You're going to Nantes?"], ["me", "Oui, jusqu'à Nantes. On arrive à quelle heure ?", "Yes, to Nantes. What time do we arrive?"],
      ["them", "À dix-sept heures cinquante. Bon voyage !", "At 5:50 pm. Have a good trip!"], ["me", "Merci, bonne journée !", "Thank you, have a nice day!"]] },
    { t: "6. Discuter avec ma voisine", en: "Chatting with my neighbor", lines: [
      ["them", "Vous n'êtes pas française, n'est-ce pas ?", "You're not French, are you?"], ["me", "Non, je suis américaine. J'apprends le français !", "No, I'm American. I'm learning French!"],
      ["them", "Vous parlez très bien ! Vous allez à Nantes pour les vacances ?", "You speak very well! Are you going to Nantes for the holidays?"], ["me", "Oui, ma fille habite en Vendée. Je viens passer Noël avec ma famille.", "Yes, my daughter lives in the Vendée. I'm coming to spend Christmas with my family."],
      ["them", "Quelle chance ! Et qu'est-ce que vous faites dans la vie ?", "How lucky! And what do you do for a living?"], ["me", "J'étais psychologue, et j'ai aussi été médiatrice au tribunal. Maintenant, je suis à la retraite.", "I was a psychologist, and I was also a court mediator. Now I'm retired."],
      ["them", "C'est passionnant ! Bon séjour en France !", "That's fascinating! Enjoy your stay in France!"], ["me", "Merci, vous êtes très gentille. Joyeux Noël !", "Thank you, you're very kind. Merry Christmas!"]] },
    { t: "7. À la voiture-bar", en: "At the bar car", lines: [
      ["them", "Bonjour madame, qu'est-ce que je vous sers ?", "Hello madam, what can I get you?"], ["me", "Bonjour ! Un café, s'il vous plaît. Et une bouteille d'eau.", "Hello! A coffee, please. And a bottle of water."],
      ["them", "Un café allongé ou un expresso ?", "A long coffee or an espresso?"], ["me", "Un café allongé, avec un peu de lait, s'il vous plaît.", "A long coffee, with a little milk, please."],
      ["them", "Ça fait six euros cinquante.", "That's 6.50 euros."], ["me", "Je peux payer par carte ?", "Can I pay by card?"], ["them", "Oui, bien sûr. Bonne dégustation !", "Yes, of course. Enjoy!"]] },
    { t: "8. Le train a du retard", en: "The train is late", lines: [
      ["them", "Mesdames et messieurs, en raison d'un incident technique, notre train a un retard de vingt minutes.", "Ladies and gentlemen, due to a technical problem, our train is twenty minutes late."], ["me", "Excusez-moi, je n'ai pas bien compris. Le train a du retard ?", "Excuse me, I didn't quite understand. Is the train late?"],
      ["them", "Oui, vingt minutes de retard, à cause d'un problème technique.", "Yes, twenty minutes late, because of a technical problem."], ["me", "D'accord, merci. Je vais prévenir ma fille.", "OK, thank you. I'll let my daughter know."],
      ["me", "Allô Tisha ? Le train a vingt minutes de retard. J'arrive à dix-huit heures dix.", "Hello Tisha? The train is 20 minutes late. I'm arriving at 6:10 pm."]] }
  ];
  $("#sceneSelect").innerHTML = scenes.map((s, i) => `<option value="${i}">${esc(s.t)} — ${esc(s.en)}</option>`).join("");
  function renderScene() {
    const s = scenes[Number($("#sceneSelect").value)];
    $("#scene").innerHTML = `<div class="row">
        <button class="btn" data-act="playall">▶️ Écouter toute la scène</button>
        <label class="chk"><input type="checkbox" data-act="hideMe"> 🙈 Hide my lines (practise!)</label>
        <label class="chk"><input type="checkbox" data-act="hideAll"> 🎧 Listening only (hide text)</label>
      </div>
      <div class="dialogue">${s.lines.map((l) => `<div class="bubble ${l[0]}">${say(l[1])}<div class="txt"><span class="who">${l[0] === "me" ? "👩 Moi (Maman)" : "🧑 L'autre personne"}</span>${esc(l[1])}<span class="en" style="display:block;font-size:.88rem">${esc(l[2])}</span></div></div>`).join("")}</div>`;
    const sc = $("#scene");
    $("[data-act=playall]", sc).addEventListener("click", () => speakSequence(s.lines.map((l) => l[1])));
    $("[data-act=hideMe]", sc).addEventListener("change", (e) => $$(".bubble.me", sc).forEach((b) => b.classList.toggle("hide-text", e.target.checked)));
    $("[data-act=hideAll]", sc).addEventListener("change", (e) => $$(".bubble", sc).forEach((b) => b.classList.toggle("hide-text", e.target.checked)));
  }
  $("#sceneSelect").addEventListener("change", renderScene); renderScene();

  const sos = [
    { t: "😵 Je ne comprends pas", en: "I don't understand", p: [["Pardon, je ne comprends pas.", "Sorry, I don't understand."], ["Pouvez-vous répéter, s'il vous plaît ?", "Can you repeat, please?"], ["Pouvez-vous parler plus lentement ?", "Can you speak more slowly?"], ["Vous parlez anglais ?", "Do you speak English?"], ["Pouvez-vous l'écrire ?", "Can you write it down?"]] },
    { t: "🗺️ Je suis perdue", en: "I'm lost", p: [["Excusez-moi, je suis perdue.", "Excuse me, I'm lost."], ["Je cherche la gare TGV.", "I'm looking for the TGV station."], ["Où est l'information ?", "Where is the information desk?"], ["Vous pouvez me montrer sur le plan ?", "Can you show me on the map?"]], note: "Perdue with an E, because you are a woman." },
    { t: "⏰ J'ai raté mon train", en: "I missed my train", p: [["J'ai raté mon train.", "I missed my train."], ["Mon avion est arrivé en retard.", "My plane arrived late."], ["Est-ce que je peux prendre le prochain train ?", "Can I take the next train?"], ["Je dois changer mon billet ?", "Do I have to change my ticket?"], ["À quelle heure est le prochain train pour Nantes ?", "What time is the next train to Nantes?"]], note: "Go to the « Espace de vente » or « Accueil » with your ticket. Then call Tisha. 📞" },
    { t: "🚫 Mon train est supprimé / en retard", en: "My train is cancelled / late", p: [["Mon train est supprimé. Qu'est-ce que je dois faire ?", "My train is cancelled. What should I do?"], ["Le train a combien de retard ?", "How late is the train?"], ["Il y a un autre train pour Nantes ?", "Is there another train to Nantes?"]] },
    { t: "🎫 Mon billet ne marche pas", en: "My ticket doesn't work", p: [["Mon billet ne marche pas.", "My ticket doesn't work."], ["Je n'ai pas de connexion internet.", "I have no internet connection."], ["J'ai une capture d'écran de mon billet.", "I have a screenshot of my ticket."], ["Voici mon numéro de réservation.", "Here is my booking number."]] },
    { t: "🧳 Ma valise est perdue / trop lourde", en: "My bag is lost / too heavy", p: [["Ma valise n'est pas arrivée.", "My suitcase didn't arrive."], ["Où est le bureau des bagages perdus ?", "Where is the lost luggage office?"], ["Ma valise est trop lourde. Pouvez-vous m'aider ?", "My suitcase is too heavy. Can you help me?"]] },
    { t: "💺 Je suis dans la mauvaise voiture", en: "I'm in the wrong car", p: [["Je crois que je suis dans la mauvaise voiture.", "I think I'm in the wrong car."], ["Où est la voiture quatorze ?", "Where is car 14?"], ["C'est devant ou derrière ?", "Is it in front or behind?"]], note: "Don't worry: you can walk inside the train to reach your car. 🚶‍♀️" },
    { t: "🔋 Mon téléphone n'a plus de batterie", en: "My phone is dead", p: [["Mon téléphone n'a plus de batterie.", "My phone has no battery."], ["Est-ce qu'il y a une prise ici ?", "Is there a socket here?"], ["Je peux utiliser votre téléphone ? C'est pour appeler ma fille.", "Can I use your phone? It's to call my daughter."]], note: "Write Tisha's phone number on paper in your bag, just in case! 📝" },
    { t: "🚻 Toilettes, ascenseur, aide", en: "Restroom, elevator, help", p: [["Où sont les toilettes, s'il vous plaît ?", "Where are the restrooms, please?"], ["Où est l'ascenseur ?", "Where is the elevator?"], ["J'ai besoin d'aide, s'il vous plaît.", "I need help, please."]] },
    { t: "🤒 Je ne me sens pas bien", en: "I don't feel well", p: [["Je ne me sens pas bien.", "I don't feel well."], ["J'ai besoin d'un médecin.", "I need a doctor."], ["Appelez le 112, s'il vous plaît !", "Call 112 please! (European emergency number)"]], note: "112 is the emergency number everywhere in Europe, like 911." }
  ];
  $("#sosSelect").innerHTML = sos.map((s, i) => `<option value="${i}">${esc(s.t)} (${esc(s.en)})</option>`).join("");
  function renderSOS() { const s = sos[Number($("#sosSelect").value)]; $("#sos").innerHTML = `<div class="phrase-list answer">${s.p.map((p) => phraseRow({ fr: p[0], en: p[1] })).join("")}</div>${s.note ? `<div class="tip-line">💡 ${esc(s.note)}</div>` : ""}`; }
  $("#sosSelect").addEventListener("change", renderSOS); renderSOS();

  const checklist = [
    ["🛂", "Mon passeport", "My passport"], ["📱", "Mon téléphone chargé + chargeur", "Phone charged + charger"], ["🔌", "Un adaptateur de prise (type E/F)", "A plug adapter (type E/F)"],
    ["🎫", "Mon billet de train (capture d'écran du QR code)", "My train ticket (screenshot of the QR code)"], ["💳", "Ma carte bancaire et quelques euros", "My bank card and a few euros"],
    ["📝", "Le numéro de Tisha sur papier", "Tisha's number on paper"], ["🏠", "L'adresse de Tisha", "Tisha's address"], ["🗣️", "La voix française installée", "French voice installed"],
    ["🧣", "Une écharpe (il fait froid !)", "A scarf (it's cold!)"], ["❤️", "Mon plus beau sourire", "My most beautiful smile"]
  ];
  const checked = store.get("checklist", []);
  $("#travelChecklist").innerHTML = checklist.map((c, i) => `<label class="check-item"><input type="checkbox" data-i="${i}" ${checked.includes(i) ? "checked" : ""}>${c[0]} ${say(c[1])}<span><b>${esc(c[1])}</b> <span class="en-inline">${esc(c[2])}</span></span></label>`).join("");
  $("#travelChecklist").addEventListener("change", () => { const v = $$("#travelChecklist input:checked").map((x) => Number(x.dataset.i)); store.set("checklist", v); if (v.length === checklist.length) { confetti(); toast("Tout est prêt ! Bon voyage, Maman ! 🧳"); } });

  /* =========================================================
     EXERCISE ENGINE
     ========================================================= */
  const done = new Set(store.get("done", []));
  const firstTry = new Set(store.get("firstTry", []));
  function award(key) { if (!firstTry.has(key)) { firstTry.add(key); store.set("firstTry", Array.from(firstTry)); addStars(1); } }
  function markDone(id) { if (!done.has(id)) { done.add(id); store.set("done", Array.from(done)); addStars(3); confetti(); toast(cheer() + " +3 ⭐"); } updateProgress(); refreshPills(); updateStepper(); }

  function shell(ex, body, opts = {}) {
    return `<div class="card ex" data-ex="${ex.id}"><div class="ex-title"><h4>${esc(ex.title)}</h4><span class="score">0 / ${ex.items ? ex.items.length : ex.pairs.length}</span></div>
      ${ex.instr ? `<p class="small">${esc(ex.instr)} ${ex.instrEn ? `<span class="en-inline">${esc(ex.instrEn)}</span>` : ""}</p>` : ""}
      <div class="ex-body">${body}</div>
      <div class="ex-actions">${opts.check ? `<button class="btn" data-act="check">✅ Vérifier</button>` : ""}${opts.hints !== false ? `<button class="btn ghost" data-act="hints">💡 Indices</button>` : ""}${opts.show !== false ? `<button class="btn ghost" data-act="show">👀 Réponses</button>` : ""}<button class="btn ghost" data-act="reset">♻️ Recommencer</button></div></div>`;
  }
  function setScore(box, n, total, id) {
    $(".score", box).textContent = `${n} / ${total}`;
    if (n === total) markDone(id);
  }
  function hintHTML(h) { return h ? `<div class="hint" hidden>💡 ${esc(h)}</div>` : ""; }
  function wireCommon(box, ex, rerender) {
    const hb = $("[data-act=hints]", box); if (hb) hb.addEventListener("click", () => $$(".hint", box).forEach((h) => (h.hidden = !h.hidden)));
    $("[data-act=reset]", box).addEventListener("click", rerender);
  }

  // --- QCM (also used for listening) ---
  function renderQCM(host, ex) {
    const draw = () => {
      host.innerHTML = shell(ex, ex.items.map((it, qi) => {
        const opts = shuffle(it.opts.map((o, i) => ({ o, ok: i === 0 })));
        const prompt = ex.listen ? `${say(it.say || it.q)} <span>${ex.listen === "text" ? esc(it.q) : "Écoute et choisis. <span class='en-inline'>Listen and choose.</span>"}</span>` : `${it.say ? say(it.say) : ""}<span>${esc(it.q)}</span>${it.en ? ` <span class="en-inline">${esc(it.en)}</span>` : ""}`;
        return `<div class="q" data-q="${qi}"><div class="prompt">${qi + 1}. ${prompt}</div><div class="opts">${opts.map((x) => `<button class="opt" data-ok="${x.ok ? 1 : 0}">${esc(x.o)}</button>`).join("")}</div><div class="fb"></div>${hintHTML(it.hint)}</div>`;
      }).join(""), { check: false });
      const box = $(".ex", host); let score = 0;
      box.addEventListener("click", (e) => {
        const b = e.target.closest(".opt"); if (!b || b.disabled) return;
        const q = b.closest(".q"); const qi = Number(q.dataset.q); const it = ex.items[qi];
        if (b.dataset.ok === "1") {
          $$(".opt", q).forEach((o) => (o.disabled = true)); b.classList.add("right"); q.classList.remove("wrong"); q.classList.add("correct");
          $(".fb", q).className = "fb ok"; $(".fb", q).textContent = "✔ " + cheer() + (it.why ? " — " + it.why : "");
          if (!q.dataset.miss) award(ex.id + ":" + qi);
          score++; setScore(box, score, ex.items.length, ex.id);
          if (ex.listen === true) { const t = document.createElement("div"); t.className = "small"; t.innerHTML = `📝 <b>${esc(it.say)}</b>`; q.appendChild(t); }
        } else {
          b.classList.add("wrong"); b.disabled = true; q.classList.add("wrong"); q.dataset.miss = 1;
          $(".fb", q).className = "fb no"; $(".fb", q).textContent = "✘ Pas tout à fait… essaie encore ! (Not quite, try again!)";
          const h = $(".hint", q); if (h) h.hidden = false;
        }
      });
      $("[data-act=show]", box).addEventListener("click", () => $$(".q", box).forEach((q) => $$(".opt", q).forEach((o) => { if (o.dataset.ok === "1") o.classList.add("right"); })));
      wireCommon(box, ex, draw);
    };
    draw();
  }

  // --- parse "Je {suis|ai|es} américaine" ---
  function parseGaps(text) {
    const parts = []; const re = /\{([^}]+)\}/g; let last = 0, m;
    while ((m = re.exec(text))) { parts.push({ t: text.slice(last, m.index) }); parts.push({ g: m[1].split("|") }); last = re.lastIndex; }
    parts.push({ t: text.slice(last) }); return parts;
  }
  // --- dropdown gaps ---
  function renderSelect(host, ex) {
    const draw = () => {
      host.innerHTML = shell(ex, ex.items.map((it, qi) => {
        const html = parseGaps(it.s).map((p) => p.t !== undefined ? esc(p.t) : `<select class="inline-sel" data-a="${esc(p.g[0])}"><option value="">…</option>${shuffle(p.g).map((o) => `<option>${esc(o)}</option>`).join("")}</select>`).join("");
        return `<div class="q" data-q="${qi}"><div class="prompt">${qi + 1}. <span>${html}</span>${it.en ? ` <span class="en-inline">${esc(it.en)}</span>` : ""}</div><div class="fb"></div>${hintHTML(it.hint)}</div>`;
      }).join(""), { check: true });
      const box = $(".ex", host);
      const check = () => {
        let score = 0;
        $$(".q", box).forEach((q, qi) => {
          const sels = $$("select", q); let all = true;
          sels.forEach((s) => { const ok = s.value === s.dataset.a; s.classList.toggle("ok", ok); s.classList.toggle("no", !ok && s.value !== ""); if (!ok) all = false; });
          q.classList.toggle("correct", all); q.classList.toggle("wrong", !all && sels.some((s) => s.value));
          const fb = $(".fb", q);
          if (all) { score++; fb.className = "fb ok"; fb.textContent = "✔ " + cheer(); const full = ex.items[qi].s.replace(/\{([^}|]+)[^}]*\}/g, "$1"); if (!q.dataset.said) { q.dataset.said = 1; fb.insertAdjacentHTML("beforeend", " " + say(full)); } if (!q.dataset.miss) award(ex.id + ":" + qi); }
          else if (sels.some((s) => s.value)) { fb.className = "fb no"; fb.textContent = "✘ Regarde encore… (Look again)"; q.dataset.miss = 1; const h = $(".hint", q); if (h) h.hidden = false; }
        });
        setScore(box, score, ex.items.length, ex.id);
      };
      $("[data-act=check]", box).addEventListener("click", check);
      $("[data-act=show]", box).addEventListener("click", () => { $$("select", box).forEach((s) => { s.value = s.dataset.a; }); $$(".q", box).forEach((q) => (q.dataset.miss = 1)); check(); });
      wireCommon(box, ex, draw);
    };
    draw();
  }
  // --- typed gaps ---
  function renderFill(host, ex) {
    const draw = () => {
      host.innerHTML = shell(ex, ex.items.map((it, qi) => {
        const html = parseGaps(it.s).map((p) => p.t !== undefined ? esc(p.t) : `<input class="blank" data-a="${esc(p.g.join("|"))}" autocomplete="off" autocapitalize="off" spellcheck="false">`).join("");
        return `<div class="q" data-q="${qi}"><div class="prompt">${qi + 1}. <span>${html}</span>${it.en ? ` <span class="en-inline">${esc(it.en)}</span>` : ""}</div><div class="fb"></div>${hintHTML(it.hint)}</div>`;
      }).join(""), { check: true });
      const box = $(".ex", host);
      const check = () => {
        let score = 0;
        $$(".q", box).forEach((q, qi) => {
          const ins = $$("input", q); let all = true, accentNote = [];
          ins.forEach((inp) => {
            const acc = inp.dataset.a.split("|"); const v = norm(inp.value);
            let ok = acc.some((a) => norm(a) === v);
            if (!ok && acc.some((a) => noAcc(norm(a)) === noAcc(v)) && v) { ok = true; accentNote.push(acc[0]); }
            inp.classList.toggle("ok", ok); inp.classList.toggle("no", !ok && v !== ""); if (!ok) all = false;
          });
          const fb = $(".fb", q); const any = ins.some((i) => i.value.trim());
          q.classList.toggle("correct", all); q.classList.toggle("wrong", !all && any);
          if (all) { score++; fb.className = "fb ok"; fb.textContent = "✔ " + cheer() + (accentNote.length ? ` (Little accent: ${accentNote.join(", ")})` : ""); if (!q.dataset.miss) award(ex.id + ":" + qi); }
          else if (any) { fb.className = "fb no"; fb.textContent = "✘ Presque ! Regarde l'indice. (Almost! Look at the hint.)"; q.dataset.miss = 1; const h = $(".hint", q); if (h) h.hidden = false; }
        });
        setScore(box, score, ex.items.length, ex.id);
      };
      $("[data-act=check]", box).addEventListener("click", check);
      box.addEventListener("keydown", (e) => { if (e.key === "Enter") check(); });
      $("[data-act=show]", box).addEventListener("click", () => { $$("input", box).forEach((i) => (i.value = i.dataset.a.split("|")[0])); $$(".q", box).forEach((q) => (q.dataset.miss = 1)); check(); });
      wireCommon(box, ex, draw);
    };
    draw();
  }
  // --- word order ---
  function renderOrder(host, ex) {
    const draw = () => {
      host.innerHTML = shell(ex, ex.items.map((it, qi) => {
        const words = it.fr.replace(/([?!.])$/, " $1").split(" ").filter(Boolean);
        let sh = shuffle(words); let guard = 0; while (sh.join(" ") === words.join(" ") && guard++ < 10) sh = shuffle(words);
        return `<div class="q" data-q="${qi}"><div class="prompt">${qi + 1}. <span class="en-inline" style="font-size:1rem">${esc(it.en)}</span></div><div class="bank target" data-role="target"></div><div class="bank" data-role="src">${sh.map((w) => `<span class="chip">${esc(w)}</span>`).join("")}</div><div class="fb"></div>${hintHTML(it.hint)}</div>`;
      }).join(""), { check: true });
      const box = $(".ex", host);
      box.addEventListener("click", (e) => {
        const c = e.target.closest(".chip"); if (!c) return; const q = c.closest(".q");
        const tgt = $("[data-role=target]", q), src = $("[data-role=src]", q);
        (c.parentElement === src ? tgt : src).appendChild(c);
      });
      const check = () => {
        let score = 0;
        $$(".q", box).forEach((q, qi) => {
          const it = ex.items[qi]; const got = $$("[data-role=target] .chip", q).map((c) => c.textContent).join(" ").replace(/ ([?!.])$/, "$1");
          const ok = norm(got) === norm(it.fr); const fb = $(".fb", q);
          const any = $$("[data-role=target] .chip", q).length > 0;
          q.classList.toggle("correct", ok); q.classList.toggle("wrong", !ok && any);
          if (ok) { score++; fb.className = "fb ok"; fb.innerHTML = "✔ " + esc(cheer()) + " " + say(it.fr); if (!q.dataset.miss) award(ex.id + ":" + qi); }
          else if (any) { fb.className = "fb no"; fb.textContent = "✘ L'ordre n'est pas encore bon. (The order isn't right yet.)"; q.dataset.miss = 1; const h = $(".hint", q); if (h) h.hidden = false; }
        });
        setScore(box, score, ex.items.length, ex.id);
      };
      $("[data-act=check]", box).addEventListener("click", check);
      $("[data-act=show]", box).addEventListener("click", () => {
        $$(".q", box).forEach((q, qi) => {
          q.dataset.miss = 1; const words = ex.items[qi].fr.replace(/([?!.])$/, " $1").split(" ").filter(Boolean);
          const tgt = $("[data-role=target]", q), src = $("[data-role=src]", q);
          $$(".chip", q).forEach((c) => src.appendChild(c));
          words.forEach((w) => { const c = $$(".chip", src).find((x) => x.textContent === w); if (c) tgt.appendChild(c); });
        });
        check();
      });
      wireCommon(box, ex, draw);
    };
    draw();
  }
  // --- matching ---
  function renderMatch(host, ex) {
    const draw = () => {
      const L = shuffle(ex.pairs.map((p, i) => ({ t: p[0], i }))), R = shuffle(ex.pairs.map((p, i) => ({ t: p[1], i })));
      host.innerHTML = shell(ex, `<div class="match-grid"><div class="phrase-list">${L.map((x) => `<div class="match-item" data-side="L" data-i="${x.i}">${esc(x.t)}</div>`).join("")}</div><div class="phrase-list">${R.map((x) => `<div class="match-item" data-side="R" data-i="${x.i}">${esc(x.t)}</div>`).join("")}</div></div><div class="fb"></div>`, { check: false, hints: false });
      const box = $(".ex", host); let sel = null, score = 0, miss = false;
      box.addEventListener("click", (e) => {
        const m = e.target.closest(".match-item"); if (!m || m.classList.contains("done")) return;
        if (m.dataset.side === "L") speak(m.textContent);
        if (!sel || sel.dataset.side === m.dataset.side) { $$(".match-item.sel", box).forEach((x) => x.classList.remove("sel")); sel = m; m.classList.add("sel"); return; }
        if (sel.dataset.i === m.dataset.i) {
          [sel, m].forEach((x) => { x.classList.remove("sel"); x.classList.add("done"); }); score++;
          if (!miss) award(ex.id + ":" + m.dataset.i);
          $(".fb", box).className = "fb ok"; $(".fb", box).textContent = "✔ " + cheer(); setScore(box, score, ex.pairs.length, ex.id);
        } else {
          [sel, m].forEach((x) => { x.classList.add("shake"); setTimeout(() => x.classList.remove("shake", "sel"), 350); }); miss = true;
          $(".fb", box).className = "fb no"; $(".fb", box).textContent = "✘ Essaie encore ! (Try again!)";
        }
        sel = null;
      });
      $("[data-act=show]", box).addEventListener("click", () => {
        const R2 = $$("[data-side=R]", box); const grid = $(".match-grid > div:last-child", box);
        $$("[data-side=L]", box).forEach((l) => { const r = R2.find((x) => x.dataset.i === l.dataset.i); grid.appendChild(r); });
      });
      wireCommon(box, ex, draw);
    };
    draw();
  }
  // --- true/false ---
  function renderTF(host, ex) {
    renderQCM(host, { ...ex, items: ex.items.map((it) => ({ q: it.s, en: it.en, opts: it.a ? ["✔ Vrai (True)", "✘ Faux (False)"] : ["✘ Faux (False)", "✔ Vrai (True)"], why: it.why, hint: it.why })) });
  }
  // --- free writing with model ---
  function renderWrite(host, ex) {
    const draw = () => {
      host.innerHTML = shell(ex, ex.items.map((it, qi) => `<div class="q" data-q="${qi}"><div class="prompt">${qi + 1}. <span>${esc(it.en)}</span></div><input class="blank" style="width:100%;text-align:left" placeholder="Écris en français… (Write in French)"><div class="fb"></div><div class="hint" hidden>💡 Modèle : <b>${esc(it.model)}</b> ${say(it.model)}</div></div>`).join(""), { check: true, hints: false, show: true });
      const box = $(".ex", host);
      const check = () => {
        let score = 0;
        $$(".q", box).forEach((q, qi) => {
          const it = ex.items[qi]; const v = noAcc(norm($("input", q).value)); const fb = $(".fb", q);
          if (!v) return;
          const ok = it.keys.every((k) => k.split("|").some((alt) => v.includes(noAcc(norm(alt)))));
          q.classList.toggle("correct", ok); q.classList.toggle("wrong", !ok);
          $(".hint", q).hidden = false;
          if (ok) { score++; fb.className = "fb ok"; fb.textContent = "✔ " + cheer() + " Compare with the model:"; if (!q.dataset.miss) award(ex.id + ":" + qi); }
          else { fb.className = "fb no"; fb.textContent = "✘ Some words are missing. Look at the model and try again!"; q.dataset.miss = 1; }
        });
        setScore(box, score, ex.items.length, ex.id);
      };
      $("[data-act=check]", box).addEventListener("click", check);
      $("[data-act=show]", box).addEventListener("click", () => $$(".hint", box).forEach((h) => (h.hidden = false)));
      wireCommon(box, ex, draw);
    };
    draw();
  }
  const renderers = { qcm: renderQCM, listen: (h, ex) => renderQCM(h, { ...ex, listen: true }), select: renderSelect, fill: renderFill, order: renderOrder, match: renderMatch, tf: renderTF, write: renderWrite };
  function renderEx(host, ex) { const d = document.createElement("div"); host.appendChild(d); renderers[ex.type](d, ex); }

  /* =========================================================
     4. GRAMMAIRE
     ========================================================= */
  const grammar = [
    {
      id: "g1", ico: "🌟", title: "Être (to be)", sub: "Je suis…",
      rule: `<div class="rule"><h4>✨ La règle</h4>
        <p>Use <b>être</b> to say <b>who you are</b>, your <b>nationality</b>, your <b>job</b> and how you <b>feel</b>.</p>
        <table class="conj"><tr><th>Personne</th><th>être</th><th class="en-inline" style="color:#fff">English</th></tr>
        <tr><td>je</td><td class="b">suis ${say("je suis")}</td><td class="en">I am</td></tr>
        <tr><td>tu</td><td class="b">es ${say("tu es")}</td><td class="en">you are (friend, family)</td></tr>
        <tr><td>il / elle</td><td class="b">est ${say("elle est")}</td><td class="en">he / she is</td></tr>
        <tr><td>nous</td><td class="b">sommes ${say("nous sommes")}</td><td class="en">we are</td></tr>
        <tr><td>vous</td><td class="b">êtes ${say("vous êtes")}</td><td class="en">you are (polite / plural)</td></tr>
        <tr><td>ils / elles</td><td class="b">sont ${say("ils sont")}</td><td class="en">they are</td></tr></table>
        <div class="tip-line">👩 <b>You are a woman, so add an -e</b> to most adjectives: américain → <b>américaine</b> · fatigué → <b>fatiguée</b> · perdu → <b>perdue</b> · content → <b>contente</b> · heureux → <b>heureuse</b>.</div>
        <div class="tip-line">💼 <b>Jobs: no article!</b> Je suis psychologue. (NOT je suis <s>une</s> psychologue)</div>
        <div class="warn-line">⚠️ Use <b>vous</b> with strangers (train staff, people you meet). Use <b>tu</b> with family and friends.</div></div>`,
      ex: [
        ["Je suis américaine.", "I'm American."], ["Je suis très heureuse d'être ici.", "I'm very happy to be here."], ["Ma fille est professeure d'anglais.", "My daughter is an English teacher."], ["Nous sommes en France !", "We're in France!"], ["Vous êtes très gentil.", "You're very kind."]
      ],
      exercises: [
        { id: "g1a", type: "qcm", title: "A. Choisis la bonne forme (Choose the right form)", items: [
          { q: "Je ___ américaine.", opts: ["suis", "es", "est"], hint: "je → suis" }, { q: "Vous ___ très gentil !", opts: ["êtes", "est", "sommes"], hint: "vous → êtes" },
          { q: "Tisha ___ ma fille.", opts: ["est", "es", "suis"], hint: "elle (Tisha) → est" }, { q: "Nous ___ à la gare.", opts: ["sommes", "sont", "êtes"], hint: "nous → sommes" },
          { q: "Mes petits-enfants ___ bilingues.", opts: ["sont", "est", "sommes"], hint: "ils → sont" }, { q: "Tu ___ fatiguée, Maman ?", opts: ["es", "est", "êtes"], hint: "tu → es" }] },
        { id: "g1b", type: "select", title: "B. Masculin ou féminin ? (You are a woman!)", instr: "Choose the right ending for YOU.", items: [
          { s: "Je suis {américaine|américain}.", hint: "Woman → add -e: américaine" }, { s: "Je suis {fatiguée|fatigué} après le voyage.", hint: "fatigué + e" },
          { s: "Excusez-moi, je suis {perdue|perdu}.", hint: "perdu + e" }, { s: "Je suis très {heureuse|heureux} !", hint: "heureux → heureuse" },
          { s: "Je suis {ravie|ravi} de vous rencontrer.", hint: "ravi + e" }, { s: "Je suis {contente|content} d'être en France.", hint: "content + e" }] },
        { id: "g1c", type: "fill", title: "C. Écris le verbe être (Type the verb)", items: [
          { s: "Je {suis} psychologue à la retraite.", en: "I'm a retired psychologist.", hint: "je → suis" }, { s: "Elle {est} très belle.", en: "She is very beautiful.", hint: "elle → est" },
          { s: "Vous {êtes|etes} français ?", en: "Are you French?", hint: "vous → êtes" }, { s: "Nous {sommes} en retard.", en: "We are late.", hint: "nous → sommes" },
          { s: "Les gens {sont} gentils ici.", en: "People are kind here.", hint: "ils → sont" }, { s: "Tu {es} ma fille chérie.", en: "You are my darling daughter.", hint: "tu → es" }] }
      ]
    },
    {
      id: "g2", ico: "🎒", title: "Avoir (to have)", sub: "J'ai…",
      rule: `<div class="rule"><h4>✨ La règle</h4>
        <p>Use <b>avoir</b> for things you <b>have</b>: a ticket, a suitcase, children, a degree… and also for your <b>age</b>, <b>hunger</b> and <b>thirst</b>!</p>
        <table class="conj"><tr><th>Personne</th><th>avoir</th><th class="en-inline" style="color:#fff">English</th></tr>
        <tr><td>j'</td><td class="b">ai ${say("j'ai")}</td><td class="en">I have</td></tr>
        <tr><td>tu</td><td class="b">as ${say("tu as")}</td><td class="en">you have</td></tr>
        <tr><td>il / elle</td><td class="b">a ${say("elle a")}</td><td class="en">he / she has</td></tr>
        <tr><td>nous</td><td class="b">avons ${say("nous avons")}</td><td class="en">we have</td></tr>
        <tr><td>vous</td><td class="b">avez ${say("vous avez")}</td><td class="en">you have</td></tr>
        <tr><td>ils / elles</td><td class="b">ont ${say("ils ont")}</td><td class="en">they have</td></tr></table>
        <div class="tip-line">✂️ <b>je + ai = j'ai</b> (we drop the e before a vowel).</div>
        <div class="tip-line">🍽️ French says <b>“have”</b> where English says <b>“be”</b>: J'ai faim (I'm hungry) · J'ai soif (I'm thirsty) · J'ai froid (I'm cold) · J'ai chaud (I'm hot)</div></div>`,
      ex: [["J'ai un master en psychologie.", "I have a master's in psychology."], ["J'ai un billet pour Nantes.", "I have a ticket to Nantes."], ["J'ai une grosse valise.", "I have a big suitcase."], ["J'ai faim et j'ai soif !", "I'm hungry and thirsty!"], ["Vous avez un plan ?", "Do you have a map?"]],
      exercises: [
        { id: "g2a", type: "qcm", title: "A. Choisis la bonne forme", items: [
          { q: "___ un billet pour Nantes.", opts: ["J'ai", "Je suis", "J'as"], hint: "I have → j'ai" }, { q: "Vous ___ des toilettes dans le train ?", opts: ["avez", "avons", "a"], hint: "vous → avez" },
          { q: "Ma fille ___ quatre enfants.", opts: ["a", "as", "ont"], hint: "elle → a" }, { q: "Nous ___ une réservation.", opts: ["avons", "avez", "ont"], hint: "nous → avons" },
          { q: "Tu ___ ton passeport, Maman ?", opts: ["as", "a", "ai"], hint: "tu → as" }, { q: "Ils ___ beaucoup de bagages.", opts: ["ont", "sont", "avez"], hint: "ils → ont" }] },
        { id: "g2b", type: "qcm", title: "B. Être ou avoir ? (Be or have?)", items: [
          { q: "I'm hungry → J'___ faim.", opts: ["ai", "suis"], hint: "Hunger uses AVOIR in French!" }, { q: "I'm American → Je ___ américaine.", opts: ["suis", "ai"], hint: "Nationality → être" },
          { q: "I'm cold → J'___ froid.", opts: ["ai", "suis"], hint: "Cold uses AVOIR" }, { q: "I have a suitcase → J'___ une valise.", opts: ["ai", "suis"], hint: "have → avoir" },
          { q: "I'm tired → Je ___ fatiguée.", opts: ["suis", "ai"], hint: "Feelings with an adjective → être" }, { q: "I'm thirsty → J'___ soif.", opts: ["ai", "suis"], hint: "Thirst uses AVOIR" }] },
        { id: "g2c", type: "fill", title: "C. Écris la bonne forme d'avoir", items: [
          { s: "J'{ai} une question, s'il vous plaît.", en: "I have a question, please.", hint: "j' → ai" }, { s: "Vous {avez} l'heure ?", en: "Do you have the time?", hint: "vous → avez" },
          { s: "Le train {a} du retard.", en: "The train is late (has delay).", hint: "il → a" }, { s: "Nous {avons} deux valises.", en: "We have two suitcases.", hint: "nous → avons" },
          { s: "Tu {as} faim ?", en: "Are you hungry?", hint: "tu → as" }, { s: "Mes petits-enfants {ont} de la chance !", en: "My grandchildren are lucky!", hint: "ils → ont" }] }
      ]
    },
    {
      id: "g3", ico: "🎀", title: "Le, la, un, une", sub: "Les articles",
      rule: `<div class="rule"><h4>✨ La règle</h4>
        <p>Every French noun is <b>masculine</b> or <b>feminine</b>. The little word in front tells you which!</p>
        <table class="conj"><tr><th></th><th>Masculin 🔵</th><th>Féminin 🔴</th><th>Pluriel</th></tr>
        <tr><td>the</td><td class="b">le train</td><td class="b">la gare</td><td class="b">les billets</td></tr>
        <tr><td>a / an</td><td class="b">un billet</td><td class="b">une valise</td><td class="b">des valises</td></tr></table>
        <div class="tip-line">✂️ Before a vowel: <b>le/la → l'</b> : l'aéroport · l'ascenseur · l'heure</div>
        <div class="tip-line">🧠 Learn every word WITH its article: not “gare” but <b>“la gare”</b>.</div>
        <p><b>Masculin :</b> le train, le billet, le quai, le passeport, le café, le contrôleur<br><b>Féminin :</b> la gare, la voie, la voiture, la place, la valise, la sortie</p></div>`,
      ex: [["la gare", "the station"], ["le train", "the train"], ["une valise", "a suitcase"], ["un billet", "a ticket"], ["l'aéroport", "the airport"]],
      exercises: [
        { id: "g3a", type: "qcm", title: "A. Le ou la ?", items: [
          { q: "___ gare", opts: ["la", "le"], hint: "gare is feminine" }, { q: "___ train", opts: ["le", "la"], hint: "train is masculine" }, { q: "___ voiture", opts: ["la", "le"], hint: "voiture (car) is feminine" },
          { q: "___ quai", opts: ["le", "la"], hint: "quai is masculine" }, { q: "___ sortie", opts: ["la", "le"], hint: "sortie is feminine" }, { q: "___ aéroport", opts: ["l'", "le"], hint: "vowel → l'" }] },
        { id: "g3b", type: "select", title: "B. Un ou une ?", items: [
          { s: "Je voudrais {un|une} billet pour Nantes.", hint: "le billet → un" }, { s: "J'ai {une|un} grosse valise.", hint: "la valise → une" }, { s: "Je voudrais {un|une} café, s'il vous plaît.", hint: "le café → un" },
          { s: "C'est {une|un} place à côté de la fenêtre.", hint: "la place → une" }, { s: "Il y a {un|une} problème avec mon billet.", hint: "le problème → un" }, { s: "J'ai {une|un} réservation.", hint: "la réservation → une" }] },
        { id: "g3c", type: "fill", title: "C. Écris l'article (le, la, l', les)", items: [
          { s: "Où est {la} gare TGV ?", hint: "gare → feminine" }, { s: "{Le|le} train part à 14 h.", hint: "train → masculine" }, { s: "Où est {l'} ascenseur ?", hint: "vowel → l'" },
          { s: "Où sont {les} toilettes ?", hint: "plural → les" }, { s: "{La|la} voiture-bar est ouverte.", hint: "voiture → feminine" }, { s: "Je cherche {la} sortie.", hint: "sortie → feminine" }] }
      ]
    },
    {
      id: "g4", ico: "🙏", title: "Demander poliment", sub: "Je voudrais… / Où est… ?",
      rule: `<div class="rule"><h4>✨ La règle : 4 magic structures</h4>
        <p>1️⃣ <b>Je voudrais + thing / verb</b> = I would like ${say("Je voudrais un café, s'il vous plaît.")}<br><span class="en">Je voudrais un billet. · Je voudrais aller à Nantes.</span></p>
        <p>2️⃣ <b>Où est + singular? / Où sont + plural?</b> = Where is / where are ${say("Où est la gare ? Où sont les toilettes ?")}<br><span class="en">Où est la sortie ? · Où sont les taxis ?</span></p>
        <p>3️⃣ <b>Pouvez-vous + verb… ?</b> = Can you…? ${say("Pouvez-vous m'aider, s'il vous plaît ?")}<br><span class="en">Pouvez-vous répéter ? · Pouvez-vous m'aider ?</span></p>
        <p>4️⃣ <b>Est-ce que + sentence ?</b> = turns any sentence into a yes/no question ${say("Est-ce que le train est à l'heure ?")}<br><span class="en">Le train est à l'heure. → Est-ce que le train est à l'heure ?</span></p>
        <table class="conj"><tr><th>Question word</th><th>English</th></tr>
        <tr><td class="b">Où ?</td><td>Where?</td></tr><tr><td class="b">Quand ?</td><td>When?</td></tr><tr><td class="b">À quelle heure ?</td><td>At what time?</td></tr>
        <tr><td class="b">Combien ?</td><td>How much / how many?</td></tr><tr><td class="b">Quelle voie ?</td><td>Which platform?</td></tr><tr><td class="b">Comment ?</td><td>How? / Pardon?</td></tr></table>
        <div class="tip-line">💛 Always add <b>s'il vous plaît</b> (please) and <b>merci</b> (thank you). Start with <b>Bonjour</b>, end with <b>Bonne journée</b>!</div></div>`,
      ex: [["Je voudrais un billet pour Nantes, s'il vous plaît.", "I'd like a ticket to Nantes, please."], ["Où est la voie quatre ?", "Where is platform 4?"], ["Pouvez-vous parler lentement ?", "Can you speak slowly?"], ["Est-ce que cette place est libre ?", "Is this seat free?"], ["À quelle heure part le train ?", "What time does the train leave?"]],
      exercises: [
        { id: "g4a", type: "qcm", title: "A. Choisis la bonne question", items: [
          { q: "You want a coffee:", opts: ["Je voudrais un café, s'il vous plaît.", "Où est un café ?", "Je suis un café."], hint: "I would like = je voudrais" },
          { q: "You look for the exit:", opts: ["Où est la sortie ?", "Où sont la sortie ?", "Je voudrais la sortie."], hint: "singular → où est" },
          { q: "You look for the restrooms:", opts: ["Où sont les toilettes ?", "Où est les toilettes ?", "Quand sont les toilettes ?"], hint: "plural → où sont" },
          { q: "You want to know the time of the train:", opts: ["À quelle heure part le train ?", "Où part le train ?", "Combien part le train ?"], hint: "time → à quelle heure" },
          { q: "You need help:", opts: ["Pouvez-vous m'aider, s'il vous plaît ?", "Je suis aider.", "Où est aider ?"], hint: "Can you…? = Pouvez-vous…" },
          { q: "You want to know the price:", opts: ["C'est combien ?", "C'est où ?", "C'est quand ?"], hint: "how much = combien" }] },
        { id: "g4b", type: "select", title: "B. Complète la question", items: [
          { s: "{Où|Quand|Combien} est la gare TGV ?", hint: "where = où" }, { s: "{À quelle heure|Où|Combien} arrive le train à Nantes ?", hint: "at what time" },
          { s: "{Pouvez-vous|Je voudrais|Où est} répéter, s'il vous plaît ?", hint: "Can you…?" }, { s: "{Je voudrais|Pouvez-vous|Où sont} une bouteille d'eau.", hint: "I'd like" },
          { s: "{Est-ce que|Où|Combien} le train est à l'heure ?", hint: "yes/no question" }, { s: "Ça coûte {combien|où|quand} ?", hint: "how much" }] },
        { id: "g4c", type: "fill", title: "C. Écris le mot qui manque", items: [
          { s: "Je {voudrais} un aller simple pour Nantes.", hint: "I would like" }, { s: "{Où|où} sont les taxis ?", hint: "where" }, { s: "Pouvez-vous m'aider, s'il vous {plaît|plait} ?", hint: "please = s'il vous p…" },
          { s: "{Est-ce|est-ce} que je peux payer par carte ?", hint: "yes/no question starter" }, { s: "À quelle {heure} part le train ?", hint: "time" }, { s: "Merci, bonne {journée|journee} !", hint: "have a nice day" }] }
      ]
    },
    {
      id: "g5", ico: "🚫", title: "La négation", sub: "ne … pas",
      rule: `<div class="rule"><h4>✨ La règle</h4>
        <p>To say <b>not</b>, put the verb in a sandwich: <b>ne + verb + pas</b> 🥪</p>
        <table class="conj"><tr><th>Positive</th><th>Negative</th></tr>
        <tr><td class="b">Je comprends.</td><td class="b">Je <u>ne</u> comprends <u>pas</u>. ${say("Je ne comprends pas.")}</td></tr>
        <tr><td class="b">Je parle bien français.</td><td class="b">Je <u>ne</u> parle <u>pas</u> bien français. ${say("Je ne parle pas bien français.")}</td></tr>
        <tr><td class="b">C'est ma valise.</td><td class="b">Ce <u>n'</u>est <u>pas</u> ma valise. ${say("Ce n'est pas ma valise.")}</td></tr>
        <tr><td class="b">J'ai mon billet.</td><td class="b">Je <u>n'</u>ai <u>pas</u> mon billet. ${say("Je n'ai pas mon billet.")}</td></tr></table>
        <div class="tip-line">✂️ Before a vowel: <b>ne → n'</b> (n'est, n'ai, n'aime)</div>
        <div class="tip-line">🎧 In spoken French, people often drop the “ne”: <i>Je sais pas</i>. You'll hear it, but write it with ne!</div></div>`,
      ex: [["Je ne comprends pas.", "I don't understand."], ["Je ne parle pas bien français.", "I don't speak French well."], ["Je ne trouve pas ma place.", "I can't find my seat."], ["Ce n'est pas grave.", "It's no big deal."], ["Je n'ai pas de batterie.", "I have no battery."]],
      exercises: [
        { id: "g5a", type: "qcm", title: "A. Choisis la phrase correcte", items: [
          { q: "I don't understand.", opts: ["Je ne comprends pas.", "Je pas comprends.", "Je ne pas comprends."], hint: "ne + verb + pas" },
          { q: "It's not my suitcase.", opts: ["Ce n'est pas ma valise.", "Ce ne est pas ma valise.", "Ce est ne pas ma valise."], hint: "ne + est → n'est" },
          { q: "I can't find the exit.", opts: ["Je ne trouve pas la sortie.", "Je trouve ne pas la sortie.", "Je ne la sortie trouve pas."], hint: "sandwich around 'trouve'" },
          { q: "I'm not French.", opts: ["Je ne suis pas française.", "Je suis ne pas française.", "Je ne suis française pas."], hint: "ne suis pas" },
          { q: "It's no big deal.", opts: ["Ce n'est pas grave.", "C'est pas ne grave.", "Ce pas est grave."], hint: "n'est pas" },
          { q: "I don't have my ticket.", opts: ["Je n'ai pas mon billet.", "Je ne ai pas mon billet.", "J'ai ne pas mon billet."], hint: "ne + ai → n'ai" }] },
        { id: "g5b", type: "order", title: "B. Remets les mots dans l'ordre (Put the words in order)", instr: "Tap the words in the right order. Tap again to remove.", items: [
          { fr: "Je ne comprends pas.", en: "I don't understand.", hint: "Je + ne + verb + pas" }, { fr: "Je ne parle pas bien français.", en: "I don't speak French well.", hint: "Je ne parle pas…" },
          { fr: "Ce n'est pas ma place.", en: "It's not my seat.", hint: "Ce n'est pas…" }, { fr: "Je ne trouve pas mon billet.", en: "I can't find my ticket.", hint: "Je ne trouve pas…" }] },
        { id: "g5c", type: "fill", title: "C. Mets à la forme négative", instr: "Write ne/n' and pas.", items: [
          { s: "Je {ne} comprends {pas}.", hint: "ne … pas" }, { s: "Ce {n'} est {pas} mon train.", hint: "vowel → n'" }, { s: "Je {ne} suis {pas} fatiguée.", hint: "ne … pas" },
          { s: "Je {n'} ai {pas} faim.", hint: "vowel → n'" }, { s: "Le train {n'} est {pas} à l'heure.", hint: "vowel → n'" }] }
      ]
    },
    {
      id: "g6", ico: "⏳", title: "Le passé", sub: "J'ai travaillé / Je suis arrivée",
      rule: `<div class="rule"><h4>✨ La règle : talking about the past</h4>
        <p>1️⃣ To describe <b>what you were</b> before: <b>J'étais</b> + job ${say("J'étais psychologue.")}<br><span class="en">J'étais psychologue. (I was a psychologist.)</span></p>
        <p>2️⃣ To say <b>what you did</b>: <b>J'ai + verb in -é</b> ${say("J'ai travaillé comme médiatrice.")}</p>
        <table class="conj"><tr><th>Verb</th><th>Past</th><th class="en-inline" style="color:#fff">English</th></tr>
        <tr><td>travailler</td><td class="b">j'ai travaillé</td><td class="en">I worked</td></tr>
        <tr><td>étudier</td><td class="b">j'ai étudié</td><td class="en">I studied</td></tr>
        <tr><td>aider</td><td class="b">j'ai aidé</td><td class="en">I helped</td></tr>
        <tr><td>voyager</td><td class="b">j'ai voyagé</td><td class="en">I traveled</td></tr>
        <tr><td>rater</td><td class="b">j'ai raté</td><td class="en">I missed (a train)</td></tr>
        <tr><td>faire</td><td class="b">j'ai fait</td><td class="en">I did / made</td></tr></table>
        <p>3️⃣ Verbs of <b>movement</b> use <b>je suis</b> + verb, and you add <b>-e</b> because you are a woman 👩:</p>
        <table class="conj"><tr><td>arriver</td><td class="b">je suis arrivée ${say("Je suis arrivée !")}</td><td class="en">I arrived</td></tr>
        <tr><td>venir</td><td class="b">je suis venue</td><td class="en">I came</td></tr>
        <tr><td>partir</td><td class="b">je suis partie</td><td class="en">I left</td></tr></table></div>`,
      ex: [["J'étais psychologue.", "I was a psychologist."], ["J'ai étudié la psychologie.", "I studied psychology."], ["J'ai travaillé comme médiatrice au tribunal.", "I worked as a court mediator."], ["J'ai aidé beaucoup de familles.", "I helped a lot of families."], ["Je suis arrivée à Paris ce matin.", "I arrived in Paris this morning."], ["J'ai fait un très bon voyage.", "I had a very good trip."]],
      exercises: [
        { id: "g6a", type: "qcm", title: "A. Choisis la bonne forme", items: [
          { q: "I worked as a mediator → J'ai ___ comme médiatrice.", opts: ["travaillé", "travailler", "travaille"], hint: "past → -é" },
          { q: "I arrived! → Je suis ___ !", opts: ["arrivée", "arrivé", "arriver"], hint: "woman → add -e" },
          { q: "I was a psychologist → ___ psychologue.", opts: ["J'étais", "J'ai", "Je suis été"], hint: "describe the past: j'étais" },
          { q: "I studied psychology → J'___ étudié la psychologie.", opts: ["ai", "suis", "étais"], hint: "j'ai + -é" },
          { q: "I missed my train → J'ai ___ mon train.", opts: ["raté", "rater", "ratée"], hint: "j'ai + -é (no -e with avoir)" },
          { q: "I had a good trip → J'ai ___ un bon voyage.", opts: ["fait", "faire", "fais"], hint: "faire → fait" }] },
        { id: "g6b", type: "select", title: "B. Avoir ou être ?", instr: "Movement verbs use être.", items: [
          { s: "J'{ai|suis} travaillé pendant trente ans.", hint: "travailler → avoir" }, { s: "Je {suis|ai} arrivée à Nantes.", hint: "arriver = movement → être" },
          { s: "J'{ai|suis} étudié à l'université.", hint: "étudier → avoir" }, { s: "Je {suis|ai} venue pour Noël.", hint: "venir = movement → être" },
          { s: "J'{ai|suis} aidé beaucoup de gens.", hint: "aider → avoir" }, { s: "Je {suis|ai} partie de Boston hier.", hint: "partir = movement → être" }] },
        { id: "g6c", type: "fill", title: "C. Écris le participe passé", items: [
          { s: "J'ai {travaillé|travaille} comme psychologue.", en: "travailler", hint: "-er → -é" }, { s: "J'ai {étudié|etudie} la psychologie.", en: "étudier", hint: "-er → -é" },
          { s: "Je suis {arrivée|arrivee} !", en: "arriver (you're a woman!)", hint: "-é + e" }, { s: "J'ai {aidé|aide} beaucoup de familles.", en: "aider", hint: "-er → -é" },
          { s: "J'ai {voyagé|voyage} en avion.", en: "voyager", hint: "-er → -é" }, { s: "Je suis {venue} pour voir ma fille.", en: "venir (woman!)", hint: "venu + e" }] }
      ]
    },
    {
      id: "g7", ico: "🔢", title: "Les nombres et l'heure", sub: "Voiture 14, place 52, 14 h 07",
      rule: `<div class="rule"><h4>✨ La règle</h4>
        <p>On tickets you need numbers for <b>voiture</b> (car), <b>place</b> (seat), <b>voie</b> (platform) and <b>l'heure</b> (time).</p>
        <table class="conj"><tr><th>0–10</th><th>11–20</th><th>Tens</th></tr>
        <tr><td>1 un · 2 deux · 3 trois</td><td class="b">11 onze · 12 douze</td><td>20 vingt</td></tr>
        <tr><td>4 quatre · 5 cinq · 6 six</td><td class="b">13 treize · 14 quatorze</td><td>30 trente</td></tr>
        <tr><td>7 sept · 8 huit</td><td class="b">15 quinze · 16 seize</td><td>40 quarante</td></tr>
        <tr><td>9 neuf · 10 dix</td><td class="b">17 dix-sept … 20 vingt</td><td>50 cinquante · 60 soixante</td></tr></table>
        <p>⚠️ After 60, French counts in a funny way: <b>70 = soixante-dix</b> (60+10) · <b>80 = quatre-vingts</b> (4×20) · <b>90 = quatre-vingt-dix</b> (4×20+10) ${say("soixante-dix, quatre-vingts, quatre-vingt-dix")}</p>
        <div class="tip-line">🕐 France uses the <b>24-hour clock</b>: 14 h 07 = <b>quatorze heures sept</b> = 2:07 pm. Just subtract 12 after noon!</div>
        <div class="tip-line">✍️ When in doubt, ask: <b>Pouvez-vous l'écrire, s'il vous plaît ?</b></div></div>`,
      ex: [["Voiture quatorze, place cinquante-deux.", "Car 14, seat 52."], ["Le train part à quatorze heures sept.", "The train leaves at 2:07 pm."], ["Voie quatre.", "Platform 4."], ["Ça fait quatre-vingt-neuf euros.", "That's 89 euros."], ["On arrive à dix-sept heures cinquante.", "We arrive at 5:50 pm."]],
      exercises: [
        { id: "g7a", type: "listen", title: "A. Écoute et choisis le nombre (Listen and choose)", items: [
          { say: "quatorze", opts: ["14", "4", "40"] }, { say: "cinquante-deux", opts: ["52", "25", "42"] }, { say: "seize", opts: ["16", "6", "60"] },
          { say: "soixante-dix", opts: ["70", "60", "17"] }, { say: "quatre-vingt-neuf", opts: ["89", "49", "98"] }, { say: "treize", opts: ["13", "3", "30"] }] },
        { id: "g7b", type: "qcm", title: "B. Quelle heure est-il ? (24-hour clock)", items: [
          { q: "14 h 07 =", opts: ["2:07 pm", "4:07 pm", "2:07 am"], hint: "14 − 12 = 2" }, { q: "17 h 50 =", opts: ["5:50 pm", "7:50 pm", "5:15 pm"], hint: "17 − 12 = 5" },
          { q: "9 h 30 =", opts: ["9:30 am", "9:30 pm", "3:30 pm"], hint: "before 12 = morning" }, { q: "20 h 15 =", opts: ["8:15 pm", "10:15 pm", "2:15 pm"], hint: "20 − 12 = 8" },
          { q: "« dix-huit heures » =", opts: ["6 pm", "8 pm", "10 am"], hint: "18 − 12 = 6" }, { q: "« midi » =", opts: ["12 noon", "12 midnight", "1 pm"], hint: "midi = noon, minuit = midnight" }] },
        { id: "g7c", type: "fill", title: "C. Écris le nombre en chiffres (Write the number in digits)", items: [
          { s: "Voiture quatorze → voiture {14}", hint: "quatorze = 14" }, { s: "Place vingt-trois → place {23}", hint: "vingt-trois = 20+3" }, { s: "Voie six → voie {6}", hint: "six = 6" },
          { s: "Trente-cinq euros → {35} €", hint: "trente = 30" }, { s: "Soixante-dix → {70}", hint: "60 + 10" }, { s: "Quatre-vingts → {80}", hint: "4 × 20" }] }
      ]
    }
  ];
  let gI = 0;
  function refreshPills() {
    $("#grammarNav").innerHTML = grammar.map((g, i) => { const all = g.exercises.every((e) => done.has(e.id)); return `<button class="pill ${i === gI ? "active" : ""}" data-i="${i}">${g.ico} ${esc(g.title)} ${all ? '<span class="tick">✔</span>' : ""}</button>`; }).join("");
    $("#exNav").innerHTML = practice.map((e, i) => `<button class="pill ${i === pI ? "active" : ""}" data-i="${i}">${e.ico} ${esc(e.short)} ${done.has(e.id) ? '<span class="tick">✔</span>' : ""}</button>`).join("");
  }
  let gx = 0, updateStepper = () => {};
  function renderGrammar() {
    const g = grammar[gI]; const host = $("#grammarUnit"); gx = 0;
    host.innerHTML = `<div class="card"><h3>${g.ico} ${esc(g.title)} <span class="en-inline">${esc(g.sub)}</span></h3>${g.rule}
      <h4 style="margin-top:1rem">🔊 Exemples</h4><div class="phrase-list">${g.ex.map((e) => phraseRow({ fr: e[0], en: e[1] })).join("")}</div></div>
      <h3 class="section-title" style="font-size:1.5rem" id="gxTitle">✏️ Exercices de grammaire</h3>
      <p class="center en small">One exercise at a time. Finish it, then click “Exercice suivant”.</p>
      <div class="stepper" id="gxStepper"></div><div class="ex-host"></div>
      <div class="row center"><button class="btn ghost" id="prevGx">⬅ Exercice précédent</button><button class="btn gold" id="nextGx"></button></div>`;
    const eh = $(".ex-host", host);
    g.exercises.forEach((ex) => renderEx(eh, ex));
    const boxes = Array.from(eh.children);
    updateStepper = () => {
      if (!$("#gxStepper")) return;
      $("#gxStepper").innerHTML = g.exercises.map((ex, k) => `<button class="${k === gx ? "active" : ""}" data-k="${k}">Exercice ${k + 1}${done.has(ex.id) ? ' <span class="tick">✔</span>' : ""}</button>`).join("");
    };
    const showGx = (k, scroll) => {
      gx = k; boxes.forEach((b, i) => (b.hidden = i !== gx)); updateStepper();
      $("#prevGx").hidden = gx === 0;
      $("#nextGx").textContent = gx < boxes.length - 1 ? `Exercice suivant (${gx + 2} / ${boxes.length}) ➡` : (gI < grammar.length - 1 ? "Leçon suivante ➡" : "✍️ Go to the mixed exercises ➡");
      if (scroll) $("#gxTitle").scrollIntoView({ behavior: "smooth", block: "start" });
    };
    $("#gxStepper").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) showGx(Number(b.dataset.k), false); });
    $("#prevGx").addEventListener("click", () => gx > 0 && showGx(gx - 1, true));
    $("#nextGx").addEventListener("click", () => {
      if (gx < boxes.length - 1) showGx(gx + 1, true);
      else if (gI < grammar.length - 1) { gI++; refreshPills(); renderGrammar(); window.scrollTo({ top: 0, behavior: "smooth" }); }
      else showTab("exercices");
    });
    showGx(0, false);
  }
  $("#grammarNav").addEventListener("click", (e) => { const p = e.target.closest(".pill"); if (p) { gI = Number(p.dataset.i); refreshPills(); renderGrammar(); } });

  /* =========================================================
     5. EXERCICES (mixed practice after grammar)
     ========================================================= */
  const practice = [
    { id: "p1", ico: "🤔", short: "Situations", type: "qcm", title: "1. Qu'est-ce que tu dis ? (What do you say?)", items: [
      { q: "You arrive at the information desk.", opts: ["Bonjour madame !", "Au revoir !", "Bonne nuit !"], hint: "Always start with Bonjour" },
      { q: "Someone is sitting in your seat.", opts: ["Excusez-moi, je crois que c'est ma place.", "C'est ma valise !", "Je voudrais un café."], hint: "place = seat" },
      { q: "You didn't understand.", opts: ["Pouvez-vous répéter, s'il vous plaît ?", "Je suis arrivée !", "C'est combien ?"], hint: "répéter = repeat" },
      { q: "You want to get past someone.", opts: ["Pardon, je peux passer ?", "Je suis perdue.", "Bon appétit !"], hint: "passer = to get past" },
      { q: "The ticket inspector says « Contrôle des billets ».", opts: ["Voilà mon billet.", "Je ne parle pas.", "Où est la gare ?"], hint: "voilà = here it is" },
      { q: "You arrive in Nantes and call Tisha.", opts: ["Je suis arrivée !", "Je suis partie !", "J'ai raté mon train !"], hint: "arriver = to arrive" },
      { q: "Someone helps you with your suitcase.", opts: ["Merci, c'est très gentil !", "Ce n'est pas grave.", "Bonne année !"], hint: "gentil = kind" },
      { q: "You want to know if the train is late.", opts: ["Est-ce que le train a du retard ?", "Est-ce que le train est gentil ?", "Où est le retard ?"], hint: "retard = delay" }] },
    { id: "p2", ico: "🎫", short: "Au guichet", type: "select", title: "2. Le dialogue au guichet (Complete the dialogue)", items: [
      { s: "— {Bonjour|Bonsoir|Au revoir} madame, je voudrais un billet pour Nantes.", hint: "Daytime greeting" }, { s: "— Aller simple ou {aller-retour|aller-voyage|retour-aller} ?", hint: "round trip" },
      { s: "— Un {aller simple|billet simple|seul aller}, s'il vous plaît.", hint: "one-way" }, { s: "— En première ou en {seconde|deuxième voiture|troisième} ?", hint: "second class" },
      { s: "— Ça fait 89 euros. — Je peux payer {par carte|en carte|avec la carte bleue de} ?", hint: "by card = par carte" }, { s: "— Voilà : voiture 14, {place|siège|chaise} 52. Bon voyage !", hint: "seat on a ticket" }] },
    { id: "p3", ico: "🧩", short: "Phrases", type: "order", title: "3. Construis la phrase (Build the sentence)", instr: "Tap the words in the right order.", items: [
      { fr: "Je voudrais un billet pour Nantes.", en: "I'd like a ticket to Nantes.", hint: "Je voudrais…" }, { fr: "Où est la gare TGV ?", en: "Where is the TGV station?", hint: "Où est…" },
      { fr: "Je suis la maman de Tisha.", en: "I'm Tisha's mom.", hint: "la maman de…" }, { fr: "J'ai un master en psychologie.", en: "I have a master's in psychology.", hint: "J'ai un…" },
      { fr: "Pouvez-vous m'aider, s'il vous plaît ?", en: "Can you help me, please?", hint: "Pouvez-vous…" }, { fr: "Je t'aime pour toujours et un jour de plus.", en: "I love you forever and another day. ❤️", hint: "Je t'aime pour toujours…" }] },
    { id: "p4", ico: "🪧", short: "Panneaux", type: "match", title: "4. Associe les panneaux (Match the signs)", pairs: [
      ["Sortie", "Exit"], ["Voie", "Platform"], ["Départs", "Departures"], ["Retard", "Delay"], ["Supprimé", "Cancelled"], ["Voiture", "Train car"], ["Ascenseur", "Elevator"], ["Bagages perdus", "Lost luggage"]] },
    { id: "p5", ico: "🎧", short: "Écoute", type: "listen", title: "5. Écoute et choisis la traduction (Listen and choose)", items: [
      { say: "Où sont les toilettes ?", opts: ["Where are the restrooms?", "Where is the exit?", "Where are the taxis?"] },
      { say: "Le train a dix minutes de retard.", opts: ["The train is ten minutes late.", "The train leaves in ten minutes.", "The train is on platform ten."] },
      { say: "Votre billet, s'il vous plaît.", opts: ["Your ticket, please.", "Your passport, please.", "Your seat, please."] },
      { say: "Prochain arrêt : Nantes.", opts: ["Next stop: Nantes.", "Last train to Nantes.", "Nantes is closed."] },
      { say: "C'est tout droit, puis à gauche.", opts: ["It's straight ahead, then left.", "It's on the right.", "It's behind you."] },
      { say: "Bienvenue en France, Maman !", opts: ["Welcome to France, Mom!", "Goodbye France, Mom!", "Merry Christmas, Mom!"] },
      { say: "Attention à la fermeture des portes.", opts: ["Watch out, the doors are closing.", "Please open the doors.", "The doors are broken."] },
      { say: "La voie sera affichée vingt minutes avant le départ.", opts: ["The platform will be shown 20 minutes before departure.", "The train leaves in 20 minutes.", "The train is 20 minutes late."] }] },
    { id: "p6", ico: "✍️", short: "Compléter", type: "fill", title: "6. Complète ta présentation (Complete your introduction)", items: [
      { s: "Bonjour ! Je m'{appelle} Maman.", hint: "Je m'appelle = my name is" }, { s: "Je {suis} américaine.", hint: "être → je suis" }, { s: "J'{étais|etais} psychologue.", hint: "I was = j'étais" },
      { s: "J'ai un {master} en psychologie.", hint: "master's degree" }, { s: "J'ai travaillé comme {médiatrice|mediatrice} au tribunal.", hint: "mediator (woman)" }, { s: "Je suis la {maman|mère|mere} de Tisha.", hint: "mom" },
      { s: "J'{apprends} le français.", hint: "I'm learning = j'apprends" }, { s: "Je suis très {heureuse} d'être en France !", hint: "happy (woman)" }] },
    { id: "p7", ico: "✅", short: "Vrai / Faux", type: "tf", title: "7. Vrai ou faux ? Le voyage (True or false?)", items: [
      { s: "Pour aller à Nantes, je dois aller à Paris en RER.", en: "To go to Nantes, I must go into Paris by RER.", a: false, why: "The TGV leaves directly from the airport station!" },
      { s: "La gare TGV est dans le Terminal 2.", en: "The TGV station is in Terminal 2.", a: true, why: "Yes, between 2C-2D and 2E-2F." },
      { s: "Le CDGVAL est un petit train gratuit.", en: "The CDGVAL is a free little train.", a: true, why: "Yes, it links Terminal 1 and 3 to Terminal 2." },
      { s: "La voie est affichée trois heures avant le départ.", en: "The platform is shown 3 hours before.", a: false, why: "About 20 minutes before." },
      { s: "« Supprimé » veut dire « on time ».", en: "'Supprimé' means 'on time'.", a: false, why: "Supprimé = cancelled. À l'heure = on time." },
      { s: "Je dois composter mon billet électronique.", en: "I must stamp my e-ticket.", a: false, why: "No need to stamp an e-ticket." },
      { s: "Dans un TGV Duplex, il y a deux étages.", en: "A TGV Duplex has two floors.", a: true, why: "Salle haute and salle basse!" },
      { s: "Le 112 est le numéro d'urgence en Europe.", en: "112 is the emergency number in Europe.", a: true, why: "Like 911 in the US." }] },
    { id: "p8", ico: "🖊️", short: "Traduire", type: "write", title: "8. Traduis en français (Translate into French)", instr: "Write it your way, then compare with the model. Small mistakes are OK!", items: [
      { en: "Hello, I'd like a coffee, please.", model: "Bonjour, je voudrais un café, s'il vous plaît.", keys: ["bonjour", "voudrais", "cafe"] },
      { en: "Where is the TGV station?", model: "Où est la gare TGV ?", keys: ["ou", "gare"] },
      { en: "I don't understand. Can you repeat?", model: "Je ne comprends pas. Pouvez-vous répéter ?", keys: ["ne comprends pas|comprends pas", "repeter"] },
      { en: "I'm American and I was a psychologist.", model: "Je suis américaine et j'étais psychologue.", keys: ["americaine", "psychologue"] },
      { en: "I've arrived!", model: "Je suis arrivée !", keys: ["arrivee|arrive"] },
      { en: "I love you forever and another day.", model: "Je t'aime pour toujours et un jour de plus.", keys: ["je t'aime|je t aime", "toujours", "jour de plus"] }] }
  ];
  let pI = 0;
  function renderPractice() { const host = $("#exArea"); host.innerHTML = ""; renderEx(host, practice[pI]); host.insertAdjacentHTML("beforeend", `<div class="row center"><button class="btn gold" id="nextPractice">${pI < practice.length - 1 ? "Exercice suivant ➡" : "🎮 Time for games! ➡"}</button></div>`); $("#nextPractice").addEventListener("click", () => { if (pI < practice.length - 1) { pI++; refreshPills(); renderPractice(); window.scrollTo({ top: 0, behavior: "smooth" }); } else showTab("jeux"); }); }
  $("#exNav").addEventListener("click", (e) => { const p = e.target.closest(".pill"); if (p) { pI = Number(p.dataset.i); refreshPills(); renderPractice(); } });
  function updateProgress() {
    const all = grammar.flatMap((g) => g.exercises.map((e) => e.id)).concat(practice.map((p) => p.id));
    const n = all.filter((id) => done.has(id)).length;
    $("#exProgress").style.width = (100 * n / all.length) + "%";
    $("#exProgressText").textContent = `${n} / ${all.length} activities completed`;
  }

  /* =========================================================
     6. VOCABULAIRE
     ========================================================= */
  const vocab = {
    "👋 Politesse": [["👋", "Bonjour", "Hello / Good morning"], ["🌙", "Bonsoir", "Good evening"], ["🙏", "S'il vous plaît", "Please"], ["💛", "Merci beaucoup", "Thank you very much"], ["😊", "De rien", "You're welcome"], ["🙇‍♀️", "Excusez-moi", "Excuse me"], ["🚶‍♀️", "Pardon", "Sorry / Excuse me (to pass)"], ["☀️", "Bonne journée !", "Have a nice day!"], ["👋", "Au revoir", "Goodbye"], ["🤝", "Enchantée", "Nice to meet you (woman)"]],
    "🌟 Me présenter": [["🪪", "Je m'appelle…", "My name is…"], ["🇺🇸", "Je suis américaine", "I'm American"], ["🧠", "J'étais psychologue", "I was a psychologist"], ["🎓", "un master", "a master's degree"], ["⚖️", "une médiatrice", "a mediator (woman)"], ["🏛️", "le tribunal", "the court"], ["🌴", "Je suis à la retraite", "I'm retired"], ["📚", "J'apprends le français", "I'm learning French"], ["🗣️", "Je parle un petit peu", "I speak a little bit"], ["🤗", "J'aime aider les gens", "I love helping people"]],
    "👨‍👩‍👧 Famille & cœur": [["👩‍👧", "ma fille", "my daughter"], ["👦", "mon fils", "my son"], ["👧👦", "mes petits-enfants", "my grandchildren"], ["👩", "la maman", "the mom"], ["👪", "la famille", "the family"], ["❤️", "Je t'aime", "I love you"], ["💞", "pour toujours", "forever"], ["😢", "Tu me manques", "I miss you"], ["😄", "heureuse", "happy (woman)"], ["🥹", "fière", "proud (woman)"]],
    "✈️ L'aéroport": [["✈️", "l'aéroport", "the airport"], ["🛬", "les arrivées", "arrivals"], ["🛂", "le passeport", "the passport"], ["🛃", "le contrôle des passeports", "passport control"], ["🧳", "la valise", "the suitcase"], ["🛒", "le chariot", "the luggage cart"], ["🔄", "le tapis", "the baggage belt"], ["🚪", "la sortie", "the exit"], ["ℹ️", "l'information", "the information desk"], ["🏢", "le terminal", "the terminal"]],
    "🚄 La gare & le train": [["🚉", "la gare", "the train station"], ["🚄", "le TGV", "the high-speed train"], ["🛤️", "la voie", "the platform (track)"], ["🧍", "le quai", "the platform (where you stand)"], ["🚃", "la voiture", "the train car"], ["💺", "la place", "the seat"], ["📋", "le tableau des départs", "the departures board"], ["⏰", "à l'heure", "on time"], ["🐢", "le retard", "the delay"], ["❌", "supprimé", "cancelled"], ["👮", "le contrôleur", "the ticket inspector"], ["🔚", "le terminus", "the last stop"]],
    "🎫 Les billets": [["🎫", "le billet", "the ticket"], ["➡️", "un aller simple", "a one-way ticket"], ["🔁", "un aller-retour", "a round trip"], ["1️⃣", "en première", "first class"], ["2️⃣", "en seconde", "second class"], ["💳", "par carte", "by card"], ["📱", "le QR code", "the QR code"], ["🏪", "le guichet", "the ticket counter"], ["🖥️", "la borne", "the ticket machine"], ["🔢", "le numéro de réservation", "the booking number"]],
    "🧭 Les directions": [["⬆️", "tout droit", "straight ahead"], ["⬅️", "à gauche", "on the left"], ["➡️", "à droite", "on the right"], ["⬇️", "en bas", "downstairs"], ["⬆️", "en haut", "upstairs"], ["🛗", "l'ascenseur", "the elevator"], ["🪜", "l'escalier mécanique", "the escalator"], ["📍", "à côté de", "next to"], ["↔️", "en face de", "opposite"], ["🪧", "suivez les panneaux", "follow the signs"]],
    "🆘 Problèmes": [["😵", "Je ne comprends pas", "I don't understand"], ["🔁", "Pouvez-vous répéter ?", "Can you repeat?"], ["🐢", "Plus lentement, s'il vous plaît", "More slowly, please"], ["🗺️", "Je suis perdue", "I'm lost (woman)"], ["⏰", "J'ai raté mon train", "I missed my train"], ["🆘", "J'ai besoin d'aide", "I need help"], ["🔋", "Je n'ai plus de batterie", "My battery is dead"], ["✍️", "Pouvez-vous l'écrire ?", "Can you write it down?"], ["🇬🇧", "Vous parlez anglais ?", "Do you speak English?"], ["🚑", "le 112", "emergency number"]],
    "☕ Au café": [["☕", "un café", "an espresso"], ["☕", "un café allongé", "a long (American-style) coffee"], ["🥛", "un café crème", "a coffee with milk"], ["🫖", "un thé", "a tea"], ["💧", "une bouteille d'eau", "a bottle of water"], ["🥐", "un croissant", "a croissant"], ["🥪", "un sandwich", "a sandwich"], ["🧾", "l'addition", "the bill"], ["😋", "C'est délicieux !", "It's delicious!"], ["🍽️", "Bon appétit !", "Enjoy your meal!"]],
    "🎄 Noël": [["🎄", "le sapin de Noël", "the Christmas tree"], ["🎁", "le cadeau", "the gift"], ["🎅", "le Père Noël", "Santa Claus"], ["⭐", "l'étoile", "the star"], ["🕯️", "la bougie", "the candle"], ["🍰", "la bûche de Noël", "the Yule log cake"], ["🥂", "le réveillon", "Christmas Eve dinner"], ["❄️", "la neige", "the snow"], ["🎶", "Joyeux Noël !", "Merry Christmas!"], ["🥳", "Bonne année !", "Happy New Year!"]]
  };
  const cats = Object.keys(vocab);
  $("#vocabCat").innerHTML = `<option value="all">📚 Toutes les catégories (All)</option>` + cats.map((c) => `<option>${esc(c)}</option>`).join("");
  function renderVocab() {
    const c = $("#vocabCat").value; const list = c === "all" ? cats : [c]; const flip = $("#flipMode").checked;
    $("#vocabGrid").innerHTML = list.map((cat) => `<h3 class="cat-title">${esc(cat)}</h3>` + vocab[cat].map((w) => `
      <div class="vcard ${flip ? "" : ""}"><div class="vinner">
        <div class="vface"><span class="ico">${w[0]}</span><span class="fr">${esc(w[1])}</span>${flip ? '<span class="small" style="color:var(--muted)">👆 tap to check</span>' : `<span class="en">${esc(w[2])}</span>`}${say(w[1])}</div>
        <div class="vface back"><span class="ico">${w[0]}</span><span class="en">${esc(w[2])}</span><span class="small">${esc(w[1])}</span></div>
      </div></div>`).join("")).join("");
  }
  $("#vocabCat").addEventListener("change", renderVocab); $("#flipMode").addEventListener("change", renderVocab);
  $("#vocabGrid").addEventListener("click", (e) => { if (e.target.closest(".say")) return; const v = e.target.closest(".vcard"); if (v) v.classList.toggle("flipped"); });
  renderVocab();

  /* =========================================================
     7. JEUX
     ========================================================= */
  const allWords = cats.flatMap((c) => vocab[c].map((w) => ({ ico: w[0], fr: w[1], en: w[2] })));
  const games = [
    { id: "memory", gi: "🧠", n: "Memory", d: "Find the pairs" },
    { id: "train", gi: "🚄", n: "Le train de Maman", d: "Drive to Nantes!" },
    { id: "chrono", gi: "⏱️", n: "Quiz chrono", d: "60 seconds!" },
    { id: "scramble", gi: "🔤", n: "Mots mélangés", d: "Unscramble" },
    { id: "tree", gi: "🎄", n: "Le sapin", d: "Guess the word" },
    { id: "ear", gi: "👂", n: "Oreille d'or", d: "Listen & click" }
  ];
  $("#gameMenu").innerHTML = games.map((g) => `<button class="game-btn" data-g="${g.id}"><span class="gi">${g.gi}</span>${esc(g.n)}<small>${esc(g.d)}</small></button>`).join("");
  let gameTimer = null;
  function startGame(id) {
    clearInterval(gameTimer);
    $$(".game-btn").forEach((b) => b.classList.toggle("active", b.dataset.g === id));
    ({ memory: gMemory, train: gTrain, chrono: gChrono, scramble: gScramble, tree: gTree, ear: gEar })[id]($("#gameArea"));
  }
  $("#gameMenu").addEventListener("click", (e) => { const b = e.target.closest(".game-btn"); if (b) startGame(b.dataset.g); });
  function winScreen(area, msg, n, again) {
    addStars(n); confetti();
    area.innerHTML = `<div class="win"><div class="big">🏆</div><h3>${esc(msg)}</h3><p>+${n} ⭐ — ${esc(cheer())}</p><button class="btn gold" id="again">🔁 Rejouer (Play again)</button></div>`;
    $("#again").addEventListener("click", again);
  }

  // Memory
  const memoryPairs = [["la gare", "🚉"], ["le train", "🚄"], ["la valise", "🧳"], ["le billet", "🎫"], ["le café", "☕"], ["le sapin", "🎄"], ["le cadeau", "🎁"], ["l'avion", "✈️"], ["le cœur", "❤️"], ["la neige", "❄️"], ["le passeport", "🛂"], ["l'étoile", "⭐"]];
  function gMemory(area) {
    const set = shuffle(memoryPairs).slice(0, 8);
    const cards = shuffle(set.flatMap((p, i) => [{ k: i, t: p[0], fr: p[0] }, { k: i, t: p[1], fr: p[0] }]));
    let open = [], found = 0, moves = 0, lock = false;
    area.innerHTML = `<h3 class="center">🧠 Memory — trouve les paires ! <span class="en-inline">(match the word and the picture)</span></h3><p class="center">Coups : <b id="moves">0</b> · Paires : <b id="found">0</b> / 8</p><div class="memory">${cards.map((c, i) => `<div class="mcard" data-i="${i}"><div class="mi"><div class="mf front">❄</div><div class="mf backf" style="${/\p{Extended_Pictographic}/u.test(c.t) ? "font-size:2.2rem" : ""}">${esc(c.t)}</div></div></div>`).join("")}</div>`;
    $(".memory", area).addEventListener("click", (e) => {
      const el = e.target.closest(".mcard"); if (!el || lock || el.classList.contains("open") || el.classList.contains("matched")) return;
      const c = cards[Number(el.dataset.i)]; el.classList.add("open"); open.push({ el, c });
      if (!/\p{Extended_Pictographic}/u.test(c.t)) speak(c.t);
      if (open.length === 2) {
        moves++; $("#moves").textContent = moves;
        const [a, b] = open;
        if (a.c.k === b.c.k) { a.el.classList.add("matched"); b.el.classList.add("matched"); found++; $("#found").textContent = found; open = []; speak(a.c.fr); toast(cheer());
          if (found === 8) setTimeout(() => winScreen(area, `Bravo ! 8 paires en ${moves} coups !`, 5, () => gMemory(area)), 700); }
        else { lock = true; setTimeout(() => { a.el.classList.remove("open"); b.el.classList.remove("open"); open = []; lock = false; }, 900); }
      }
    });
  }

  // Train to Nantes
  const trainQs = [
    { q: "« Bonjour » means…", o: ["Hello", "Goodbye", "Thank you"] }, { q: "Where is the station? →", o: ["Où est la gare ?", "Où est le café ?", "C'est combien ?"] },
    { q: "« la voie » =", o: ["the platform", "the voice", "the car"] }, { q: "I'd like a ticket →", o: ["Je voudrais un billet.", "J'ai un billet.", "Je suis un billet."] },
    { q: "« Retard » =", o: ["Delay", "Return", "Ticket"] }, { q: "I'm lost (woman) →", o: ["Je suis perdue.", "Je suis perdu.", "J'ai perdue."] },
    { q: "« Voiture 14 » on a ticket =", o: ["Train car 14", "Car park 14", "Bus 14"] }, { q: "« Prochain arrêt » =", o: ["Next stop", "Last train", "Exit"] },
    { q: "I've arrived! (woman) →", o: ["Je suis arrivée !", "J'ai arrivé !", "Je suis arriver !"] }, { q: "I love you forever and another day →", o: ["Je t'aime pour toujours et un jour de plus.", "Je t'aime un jour.", "Je t'aime toujours pas."] }
  ];
  function gTrain(area) {
    let i = 0, errors = 0;
    const stations = ["CDG ✈️", "Massy", "Le Mans", "Angers", "Nantes ❤️"];
    function draw() {
      const pct = (i / trainQs.length) * 88;
      const it = trainQs[i];
      area.innerHTML = `<h3 class="center">🚄 Le train de Maman <span class="en-inline">(Answer to drive the train to Nantes!)</span></h3>
        <div class="track"><div class="rail"></div>${stations.map((s, k) => `<span class="station" style="left:${k * 22}%">${s}</span>`).join("")}<span class="train" style="left:${pct}%">🚄</span></div>
        <p class="center">Question ${i + 1} / ${trainQs.length} · ❌ ${errors}</p><div class="big-q">${esc(it.q)}</div>
        <div class="opts" style="justify-content:center">${shuffle(it.o.map((o, k) => ({ o, ok: k === 0 }))).map((x) => `<button class="opt" data-ok="${x.ok ? 1 : 0}">${esc(x.o)}</button>`).join("")}</div>`;
      $$(".opt", area).forEach((b) => b.addEventListener("click", () => {
        if (b.dataset.ok === "1") {
          b.classList.add("right"); const fr = it.o[0];
          if (/^(Je |Où )/.test(fr)) speak(fr);
          i++; $(".train", area).style.left = ((i / trainQs.length) * 88) + "%";
          setTimeout(() => { if (i < trainQs.length) draw(); else winScreen(area, errors === 0 ? "Parfait ! Bienvenue à Nantes sans erreur !" : `Bienvenue à Nantes, Maman ! (${errors} erreur${errors > 1 ? "s" : ""})`, errors === 0 ? 6 : 4, () => gTrain(area)); }, 850);
        } else { b.classList.add("wrong"); b.disabled = true; errors++; }
      }));
    }
    draw();
  }

  // Chrono quiz
  function gChrono(area) {
    let t = 60, score = 0, best = store.get("bestChrono", 0);
    area.innerHTML = `<h3 class="center">⏱️ Quiz chrono <span class="en-inline">(How many in 60 seconds?)</span></h3><p class="center">Record : <b>${best}</b></p><div class="row center"><button class="btn gold" id="goChrono">▶️ Partez !</button></div>`;
    $("#goChrono").addEventListener("click", () => {
      function next() {
        const pool = shuffle(allWords); const w = pool[0]; const opts = shuffle([w, ...pool.slice(1).filter((x) => x.en !== w.en).slice(0, 3)]);
        area.innerHTML = `<div class="row center"><span class="timer">⏱️ <span id="tleft">${t}</span>s</span><span class="score">⭐ ${score}</span></div><div class="big-q">${w.ico} ${esc(w.fr)} ${say(w.fr)}</div><div class="opts" style="justify-content:center">${opts.map((o) => `<button class="opt" data-ok="${o === w ? 1 : 0}">${esc(o.en)}</button>`).join("")}</div>`;
        $$(".opt", area).forEach((b) => b.addEventListener("click", () => { if (b.dataset.ok === "1") { score++; b.classList.add("right"); } else { b.classList.add("wrong"); $$(".opt", area).find((x) => x.dataset.ok === "1").classList.add("right"); } setTimeout(() => t > 0 && next(), 450); }));
      }
      next();
      gameTimer = setInterval(() => { t--; const tl = $("#tleft"); if (tl) tl.textContent = t; if (t <= 0) { clearInterval(gameTimer); if (score > best) store.set("bestChrono", score); winScreen(area, `Temps écoulé ! Score : ${score}${score > best ? " — nouveau record ! 🏅" : ""}`, Math.min(6, Math.max(1, Math.floor(score / 3))), () => gChrono(area)); } }, 1000);
    });
  }

  // Scramble
  const scrambleWords = [["GARE", "station", "🚉"], ["TRAIN", "train", "🚄"], ["VALISE", "suitcase", "🧳"], ["BILLET", "ticket", "🎫"], ["SORTIE", "exit", "🚪"], ["VOIE", "platform", "🛤️"], ["NOEL", "Christmas", "🎄"], ["CADEAU", "gift", "🎁"], ["MAMAN", "mom", "👩"], ["AMOUR", "love", "❤️"], ["PLACE", "seat", "💺"], ["MERCI", "thank you", "🙏"]];
  function gScramble(area) {
    const list = shuffle(scrambleWords).slice(0, 6); let i = 0, score = 0;
    function draw() {
      const w = list[i]; let s = w[0]; let g = 0; while (s === w[0] && g++ < 20) s = shuffle(w[0].split("")).join("");
      area.innerHTML = `<h3 class="center">🔤 Mots mélangés <span class="en-inline">(Unscramble the word)</span></h3><p class="center">${i + 1} / ${list.length} · ⭐ ${score}</p>
        <div class="scramble">${s}</div><p class="center">${w[2]} <span class="en">${esc(w[1])}</span></p>
        <div class="row center"><input class="blank" id="scrIn" style="width:12em" autocomplete="off" autocapitalize="characters"><button class="btn" id="scrOk">✅</button><button class="btn ghost" id="scrHint">💡</button><button class="btn ghost" id="scrSkip">⏭️</button></div><div class="fb center" id="scrFb"></div>`;
      const inp = $("#scrIn"); inp.focus();
      const go = () => {
        if (noAcc(inp.value.trim().toUpperCase()) === w[0]) { score++; $("#scrFb").className = "fb ok center"; $("#scrFb").textContent = "✔ " + cheer(); speak(w[0].toLowerCase() === "noel" ? "Noël" : w[0].toLowerCase()); setTimeout(nextW, 900); }
        else { $("#scrFb").className = "fb no center"; $("#scrFb").textContent = "✘ Essaie encore !"; }
      };
      $("#scrOk").addEventListener("click", go); inp.addEventListener("keydown", (e) => e.key === "Enter" && go());
      $("#scrHint").addEventListener("click", () => { inp.value = w[0].slice(0, Math.min(w[0].length - 1, inp.value.length + 1)); inp.focus(); });
      $("#scrSkip").addEventListener("click", () => { $("#scrFb").className = "fb center"; $("#scrFb").textContent = "→ " + w[0]; setTimeout(nextW, 1000); });
    }
    function nextW() { i++; if (i < list.length) draw(); else winScreen(area, `Bravo ! ${score} / ${list.length} mots trouvés !`, Math.max(1, score), () => gScramble(area)); }
    draw();
  }

  // Tree (hangman, positive version)
  const treeWords = [["BONJOUR", "hello"], ["NANTES", "the city where we meet you!"], ["FAMILLE", "family"], ["VOYAGE", "trip"], ["BAGAGES", "luggage"], ["SAPIN", "Christmas tree"], ["TOUJOURS", "forever"], ["BISOUS", "kisses"], ["RETARD", "delay"], ["QUAI", "platform"], ["ETOILE", "star"], ["CHOCOLAT", "chocolate"]];
  function gTree(area) {
    const [word, en] = treeWords[Math.floor(Math.random() * treeWords.length)];
    const guessed = new Set(); let lives = 7; const ornaments = ["🔴", "🟡", "🔵", "⭐", "🟣", "🟢", "🎀"];
    function draw() {
      const shown = word.split("").map((c) => (guessed.has(c) ? c : "_")).join(" ");
      const found = word.split("").filter((c) => guessed.has(c)).length;
      area.innerHTML = `<h3 class="center">🎄 Décore le sapin ! <span class="en-inline">(Guess the word. Each good letter adds a decoration!)</span></h3>
        <div class="tree">🎄 ${ornaments.slice(0, Math.min(ornaments.length, found)).join("")}</div>
        <p class="center">❤️ × ${lives} · 💡 <span class="en">${esc(en)}</span></p><div class="hang-word">${shown}</div>
        <div class="letters">${"ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").map((l) => `<button ${guessed.has(l) ? "disabled" : ""}>${l}</button>`).join("")}</div>`;
      $$(".letters button", area).forEach((b) => b.addEventListener("click", () => {
        const l = b.textContent; guessed.add(l); if (!word.includes(l)) lives--;
        if (word.split("").every((c) => guessed.has(c))) { speak(word === "ETOILE" ? "étoile" : word.toLowerCase()); winScreen(area, `Bravo ! Le mot était ${word} !`, 3, () => gTree(area)); }
        else if (lives <= 0) { area.innerHTML = `<div class="win"><div class="big">🎄</div><h3>Le mot était : ${word}</h3><p>Pas grave ! On rejoue ? (No big deal! Play again?)</p><button class="btn gold" id="again">🔁 Rejouer</button></div>`; $("#again").addEventListener("click", () => gTree(area)); speak(word.toLowerCase()); }
        else draw();
      }));
    }
    draw();
  }

  // Golden ear
  function gEar(area) {
    const list = shuffle(allWords.filter((w) => w.fr.length < 26)).slice(0, 8); let i = 0, score = 0;
    function draw() {
      const w = list[i]; const opts = shuffle([w, ...shuffle(allWords.filter((x) => x.fr !== w.fr)).slice(0, 3)]);
      area.innerHTML = `<h3 class="center">👂 Oreille d'or <span class="en-inline">(Listen and click the right picture/word)</span></h3><p class="center">${i + 1} / ${list.length} · ⭐ ${score}</p>
        <div class="row center"><button class="btn gold" id="earPlay">🔊 Écouter</button></div>
        <div class="opts" style="justify-content:center">${opts.map((o) => `<button class="opt" data-ok="${o === w ? 1 : 0}" style="font-size:1.05rem">${o.ico} ${esc(o.en)}</button>`).join("")}</div><div class="fb center"></div>`;
      $("#earPlay").addEventListener("click", (e) => speak(w.fr, null, e.currentTarget));
      let miss = false;
      $$(".opt", area).forEach((b) => b.addEventListener("click", () => {
        if (b.dataset.ok === "1") { if (!miss) score++; b.classList.add("right"); $(".fb", area).className = "fb ok center"; $(".fb", area).textContent = `✔ ${w.fr}`; setTimeout(() => { i++; if (i < list.length) draw(); else winScreen(area, `Oreille d'or ! ${score} / ${list.length}`, Math.max(1, Math.ceil(score / 2)), () => gEar(area)); }, 1000); }
        else { b.classList.add("wrong"); b.disabled = true; miss = true; }
      }));
    }
    draw();
  }

  /* ---------------- reset + init ---------------- */
  $("#resetAll").addEventListener("click", () => {
    {
      ["stars", "done", "firstTry", "checklist", "visited", "journeyDone", "letterOpened", "recorded", "bestChrono"].forEach((k) => localStorage.removeItem("maman_" + k));
      location.reload();
    }
  });

  refreshPills(); renderGrammar(); renderPractice(); updateProgress();
  gMemory($("#gameArea")); $$(".game-btn")[0].classList.add("active");
  const savedTab = store.get("tab", "noel"); if ($("#" + savedTab)) showTab(savedTab);
})();
