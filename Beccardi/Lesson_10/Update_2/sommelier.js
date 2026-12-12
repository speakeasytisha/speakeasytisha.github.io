/* =========================================================
   THOMAS · SOMMELIER STUDIO — LOGIC
   Content: sommelier-data.js  ·  Styles: styles.css (section “SOMMELIER STUDIO”)
   Audio uses the lesson’s existing data-speak player (US/UK voice + speed).
   Nothing plays automatically. Answer positions are shuffled every round.
   Saved on this device: notes, best scores (stars).
   ========================================================= */
(() => {
  "use strict";
  const D = window.SOMM_DATA;
  const root = document.getElementById("somm-root");
  if (!D || !root) return;

  /* ---------- storage ---------- */
  const KEY = "cfl-thomas-sommelier-v1";
  let S;
  try { S = JSON.parse(localStorage.getItem(KEY)) || {}; } catch { S = {}; }
  S.notes ??= {}; S.best ??= {};
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { /* storage unavailable */ } };

  /* ---------- helpers ---------- */
  const esc = (v = "") => String(v).replace(/[&<>"']/g, (s) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[s]));
  const shuffle = (list) => { const a = [...list]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const pick = (list) => list[Math.floor(Math.random() * list.length)];
  const say = (text, label = "🔊") => `<button class="button quiet somm-say" type="button" data-speak="${esc(text)}" aria-label="Listen: ${esc(text)}">${esc(label)}</button>`;
  const fr = (text) => `<p class="fr" lang="fr">${esc(text)}</p>`;
  const note = (id, placeholder, rows = 3) => `<textarea class="somm-note" data-snote="${esc(id)}" rows="${rows}" placeholder="${esc(placeholder)}">${esc(S.notes[id] ?? "")}</textarea>`;
  const stars = (n) => `<span class="somm-stars" aria-label="${n} out of 3 stars">${"★".repeat(n)}${"☆".repeat(3 - n)}</span>`;
  const starsFor = (ratio) => (ratio >= 0.9 ? 3 : ratio >= 0.65 ? 2 : ratio > 0 ? 1 : 0);
  function record(game, ratio) {
    const n = starsFor(ratio);
    if ((S.best[game] ?? 0) < n) { S.best[game] = n; save(); }
    updateStarBar();
    return n;
  }
  const LEVELS = ["Step 1 · Clear", "Step 2 · Precise", "Step 3 · Expert & vivid"];
  const levelTrio = (arr) => `<div class="somm-levels">${arr.map((t, i) => `<details class="somm-level lv${i + 1}"><summary>${LEVELS[i]}</summary><p>${esc(t)}</p>${say(t, "🔊 Listen")}</details>`).join("")}</div>`;

  /* ---------- recorder (record · replay · download) ---------- */
  const recorders = {};
  const recorderHTML = (id) => `<div class="somm-rec" data-rec="${id}">
      <button class="button" type="button" data-recact="start">🎙 Record yourself</button>
      <button class="button" type="button" data-recact="stop" hidden>⏹ Stop</button>
      <span class="somm-rec-status" aria-live="polite"></span>
      <audio controls hidden></audio>
      <a class="button quiet" hidden download>⬇ Download my recording</a>
    </div>`;
  async function recStart(box) {
    const id = box.dataset.rec;
    const status = box.querySelector(".somm-rec-status");
    if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) { status.textContent = "Recording isn’t available in this browser — try Chrome, Edge or Safari."; return; }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mr = new MediaRecorder(stream);
      const chunks = [];
      mr.ondataavailable = (e) => e.data.size && chunks.push(e.data);
      mr.onstop = () => {
        stream.getTracks().forEach((t) => t.stop());
        const blob = new Blob(chunks, { type: mr.mimeType || "audio/webm" });
        const url = URL.createObjectURL(blob);
        const audio = box.querySelector("audio"); audio.src = url; audio.hidden = false;
        const ext = (mr.mimeType || "").includes("mp4") ? "m4a" : "webm";
        const a = box.querySelector("a"); a.href = url; a.download = `Thomas-${id}.${ext}`; a.hidden = false;
        status.textContent = "Saved — listen back, then try a Step-3 version!";
      };
      mr.start();
      recorders[id] = mr;
      box.querySelector('[data-recact="start"]').hidden = true;
      box.querySelector('[data-recact="stop"]').hidden = false;
      status.textContent = "● Recording…";
    } catch { status.textContent = "Microphone access was not allowed. You can still speak aloud and use the models."; }
  }
  function recStop(box) {
    const mr = recorders[box.dataset.rec];
    if (mr && mr.state !== "inactive") mr.stop();
    box.querySelector('[data-recact="start"]').hidden = false;
    box.querySelector('[data-recact="stop"]').hidden = true;
  }

  /* =========================================================
     BLOCK A — THE TASTING RITUAL
     ========================================================= */
  let ritualStep = 0;
  function ritualHTML() {
    const r = D.ritual[ritualStep];
    return `<div class="ritual-track" role="tablist" aria-label="Tasting steps">${D.ritual.map((s, i) => `<button type="button" role="tab" aria-selected="${i === ritualStep}" class="ritual-pill ${i === ritualStep ? "on" : ""} ${i < ritualStep ? "done" : ""}" data-ritual="${i}"><span>${s.icon}</span>${i + 1}. ${esc(s.name)}</button>`).join("")}</div>
      <article class="ritual-card">
        <header><span class="ritual-icon" aria-hidden="true">${r.icon}</span><div><p class="eyebrow">STEP ${ritualStep + 1} OF 6</p><h4>${esc(r.name)}</h4><p class="ritual-fr" lang="fr">🇫🇷 ${esc(r.fr)}</p></div></header>
        <div class="ritual-grid">
          <div><h5>🖐 What you do</h5><ul>${r.doIt.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>
          <div><h5>🔎 What you’re looking for</h5><ul>${r.lookFor.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>
        </div>
        <h5>🗣 Say it — three steps better each time</h5>
        ${levelTrio(r.levels)}
        <div class="ritual-guide"><h5>🎙 Guide your guest (imperatives + sequencing)</h5><blockquote>${esc(r.guide)}</blockquote>${say(r.guide, "🔊 Hear the guide")}</div>
        <div class="ritual-two">
          <div class="ritual-us"><h5>🇺🇸 For an American guest</h5><p>${esc(r.us)}</p></div>
          <div class="ritual-trap"><h5>🪤 French trap</h5><p><s>${esc(r.trap[0])}</s><br>✔ <strong>${esc(r.trap[1])}</strong> ${say(r.trap[1])}</p></div>
        </div>
        <label class="somm-label" for="ritual-note-${ritualStep}">Your turn: describe a real wine at this step (aim for Step 3)</label>
        ${note(`ritual-${ritualStep}`, "Write your Step-3 sentence, then say it without reading…", 2).replace("<textarea", `<textarea id="ritual-note-${ritualStep}"`)}
        <div class="game-actions">
          <button class="button" type="button" data-ritualnav="-1" ${ritualStep === 0 ? "disabled" : ""}>← Previous step</button>
          <button class="button primary" type="button" data-ritualnav="1" ${ritualStep === 5 ? "disabled" : ""}>Next step →</button>
        </div>
      </article>`;
  }

  /* =========================================================
     BLOCK B — CÉPAGE & CO. LEXICON
     ========================================================= */
  let lexCat = -1; let lexQuery = ""; let lexTraps = false;
  function lexListHTML() {
    const q = lexQuery.trim().toLowerCase();
    const items = D.lex.filter(([f, e, c, x, ex, trap]) =>
      (lexCat < 0 || c === lexCat) && (!lexTraps || trap) && (!q || `${f} ${e} ${x}`.toLowerCase().includes(q)));
    if (!items.length) return `<p class="somm-empty">No term matches — try another word.</p>`;
    return items.map(([f, e, c, x, ex, trap]) => `<details class="lex-card ${trap ? "trap" : ""}">
        <summary><span class="lex-fr" lang="fr">🇫🇷 ${esc(f)}</span><span class="lex-arrow" aria-hidden="true">→</span><strong class="lex-en">${esc(e)}</strong>${trap ? `<span class="lex-flag">🪤 trap</span>` : ""}</summary>
        <div class="lex-body"><p class="lex-explain"><span>🇺🇸 Explain it simply</span>${esc(x)}</p>
        <p class="lex-ex"><span>Example</span>${esc(ex)} ${say(ex)}</p>
        <p class="lex-cat">${esc(D.lexCats[c])}</p></div></details>`).join("");
  }
  function lexHTML() {
    return `<div class="lex-tools">
        <div class="lex-filters" role="group" aria-label="Filter by category">
          <button type="button" class="chip ${lexCat < 0 ? "on" : ""}" data-lexcat="-1">All (${D.lex.length})</button>
          ${D.lexCats.map((c, i) => `<button type="button" class="chip ${lexCat === i ? "on" : ""}" data-lexcat="${i}">${esc(c)}</button>`).join("")}
          <button type="button" class="chip trapchip ${lexTraps ? "on" : ""}" data-lextraps="1" aria-pressed="${lexTraps}">🪤 False friends only</button>
        </div>
        <label class="somm-label" for="lex-search">Search (French or English)</label>
        <input id="lex-search" class="lex-search" type="search" placeholder="e.g. cépage, oak, garde…" value="${esc(lexQuery)}">
      </div>
      <div class="lex-list" id="lex-list">${lexListHTML()}</div>
      <div class="grape-strip"><h5>🍇 Say the grapes like an American — listen, repeat, then use one in a sentence</h5>
        <div class="grape-grid">${D.grapes.map(([g, t]) => `<button type="button" class="grape" data-speak="${esc(g)}"><strong>${esc(g)}</strong><span>${esc(t)}</span></button>`).join("")}</div></div>`;
  }

  /* =========================================================
     BLOCK C — AMERICAN PALATE DECODER
     ========================================================= */
  function decoderHTML() {
    return `<div class="decoder-grid">${D.decoder.map((d) => `<div class="decoder-card"><span class="decoder-icon" aria-hidden="true">${d.icon}</span><h5>${esc(d.title)}</h5><p>${esc(d.text)}</p></div>`).join("")}</div>
      <div class="body-scale"><h5>🥛 The three analogies that work every time</h5>
        <div class="scale-row"><strong>Body</strong><span>skim milk</span><span>2% milk</span><span>whole milk</span><span>cream</span></div>
        <div class="scale-row"><strong>Acidity</strong><span>a ripe banana</span><span>a pear</span><span>a Granny Smith</span><span>fresh lemonade</span></div>
        <div class="scale-row"><strong>Tannin</strong><span>milk chocolate</span><span>a cup of tea</span><span>strong black tea</span><span>a tea bag left in too long</span></div>
      </div>
      <h5 class="somm-sub">🔁 Swap the French reference for one Americans know — flip each card</h5>
      <div class="flip-grid">${D.bridge.map(([f, u, w], i) => `<button type="button" class="flip" data-flip="${i}" aria-pressed="false"><span class="flip-front"><small>French note</small><strong lang="fr">${esc(f)}</strong><em>Tap to translate the palate</em></span><span class="flip-back"><small>Say instead</small><strong>${esc(u)}</strong><em>${esc(w)}</em></span></button>`).join("")}</div>
      <h5 class="somm-sub">🌉 “If you like… you’ll love…” — build a bridge from what they already drink</h5>
      <div class="equiv-table" role="table">
        <div class="equiv-row head" role="row"><span role="columnheader">If your guest loves…</span><span role="columnheader">…pour them</span><span role="columnheader">How to explain it</span><span role="columnheader"></span></div>
        ${D.equivalents.map(([us, frw, why]) => { const line = `If you like ${us}, you’ll probably enjoy ${frw}. ${why}`; return `<div class="equiv-row" role="row"><span role="cell">🇺🇸 ${esc(us)}</span><span role="cell">🇫🇷 ${esc(frw)}</span><span role="cell">${esc(why)}</span><span role="cell">${say(line)}</span></div>`; }).join("")}
      </div>
      <div class="frame-box"><strong>Bridge frames:</strong> It’s a bit like… · Think of… · Imagine biting into… · If you like X, you’ll probably enjoy Y, because… · It’s less … than a … and more … · Compared with what you usually drink, this one is…</div>
      <label class="somm-label" for="decoder-note">Your turn: pick one wine from your club and build a bridge for an American friend</label>
      ${note("decoder", "If you like…, you’ll probably enjoy…, because…").replace("<textarea", '<textarea id="decoder-note"')}`;
  }

  /* =========================================================
     BLOCK D — THE ARCADE
     ========================================================= */
  const GAMES = [
    ["detective", "🕵️ Blind Tasting Detective"],
    ["ladder", "🪜 Level-Up Ladder"],
    ["table", "🇺🇸 The American Table"],
    ["pairing", "🍽 Pairing Lab"],
    ["traps", "🪤 Faux-Amis Trap"],
    ["labels", "🏷 Label Decoder"],
    ["profile", "🎚 Profile Builder"],
    ["spot", "🎙 Sommelier on the Spot"]
  ];
  const G = { tab: "detective" };

  /* --- Detective --- */
  function newDetective() {
    const cases = shuffle(D.detective).slice(0, 5);
    G.det = { cases, i: 0, score: 0, shown: 1, done: false, tries: [], opts: null };
    loadDet();
  }
  function loadDet() {
    const c = G.det.cases[G.det.i];
    G.det.opts = shuffle([c.a, ...c.opts]); G.det.shown = 1; G.det.done = false; G.det.tries = [];
  }
  function detectiveHTML() {
    if (!G.det) newDetective();
    const d = G.det;
    if (d.i >= d.cases.length) {
      const n = record("detective", d.score / (d.cases.length * 4));
      return `<div class="game-win">🕵️ Case closed! You scored <b>${d.score}</b> / ${d.cases.length * 4} ${stars(n)}</div>
        <p>Now pick your favourite case and explain your reasoning aloud with <strong>must / might / can’t</strong>.</p>
        <div class="game-actions"><button class="button primary" type="button" data-sact="det-new">🔁 Five new mystery glasses</button></div>`;
    }
    const c = d.cases[d.i];
    const labels = ["👁 Look", "👃 Nose", "👅 Palate", "⏳ Finish & clue"];
    const pts = 5 - d.shown;
    return `<div class="game-intro"><strong>A mystery glass is on the table.</strong> Reveal as few clues as possible, then name the wine. Fewer clues = more points.
        <span class="game-meta">Glass <b>${d.i + 1}/${d.cases.length}</b> · Score <b>${d.score}</b> · This glass is worth <b>${d.done ? "—" : pts}</b> pts</span></div>
      <div class="det-board">${c.clues.map((cl, i) => `<div class="det-clue ${i < d.shown || d.done ? "open" : ""}"><span>${labels[i]}</span><p>${i < d.shown || d.done ? esc(cl) : "🔒 hidden clue"}</p></div>`).join("")}</div>
      ${!d.done && d.shown < 4 ? `<div class="game-actions"><button class="button" type="button" data-sact="det-clue">🔓 Reveal the next clue (−1 pt)</button></div>` : ""}
      <p class="somm-q">Which wine is it?</p>
      <div class="rally-options">${d.opts.map((o, i) => { let cls = ""; if (d.done && o === c.a) cls = "good"; else if (d.tries.includes(i)) cls = "bad"; return `<button type="button" class="rally-opt ${cls}" data-det="${i}" ${d.done ? "disabled" : ""}>${esc(o)}</button>`; }).join("")}</div>
      ${d.done ? `<div class="det-model"><p class="feedback correct">✔ ${esc(c.a)}</p>
        <div class="grammar-pill"><strong>Deduce like a pro:</strong> <em>must</em> = I’m sure · <em>might / could</em> = possible · <em>can’t</em> = impossible</div>
        <p class="model-line">${esc(c.model)} ${say(c.model, "🔊 Listen")}</p>
        <p><strong>Your turn:</strong> say your own deduction aloud — one <em>must</em> + one <em>can’t</em>.</p>
        <div class="game-actions"><button class="button primary" type="button" data-sact="det-next">Next glass →</button></div></div>`
        : d.tries.length ? `<p class="feedback incorrect">Not this one — look at the clues again, or reveal another one.</p>` : ""}`;
  }
  function detChoose(i) {
    const d = G.det; if (d.done) return;
    const c = d.cases[d.i];
    if (d.opts[i] === c.a) { d.score += Math.max(1, 5 - d.shown - d.tries.length); d.done = true; }
    else if (!d.tries.includes(i)) { d.tries.push(i); if (d.tries.length >= 3) d.done = true; }
  }

  /* --- Ladder --- */
  function newLadder() {
    G.lad = { order: shuffle(D.ladder.map((_, i) => i)).slice(0, 5), i: 0, step: 0, score: 0, total: 0, tries: [], done: false, opts: null };
    loadLad();
  }
  function loadLad() {
    const L = D.ladder[G.lad.order[G.lad.i]];
    G.lad.opts = shuffle(L.steps[G.lad.step]); G.lad.tries = []; G.lad.done = false;
  }
  function ladderHTML() {
    if (!G.lad) newLadder();
    const g = G.lad;
    if (g.i >= g.order.length) {
      const n = record("ladder", g.score / g.total);
      return `<div class="game-win">🪜 You climbed ${g.order.length} ladders! First-try accuracy: <b>${g.score}</b> / ${g.total} ${stars(n)}</div>
        <div class="game-actions"><button class="button primary" type="button" data-sact="lad-new">🔁 New ladders</button></div>`;
    }
    const L = D.ladder[g.order[g.i]];
    const chosen = L.steps.slice(0, g.step).map((st) => st.find((o) => o[1])[0]);
    const current = g.step > 0 ? chosen[g.step - 1] : L.base;
    const stepNames = ["Step 1 · Find the precise word", "Step 2 · Add structure & connection", "Step 3 · Win over your audience"];
    return `<div class="game-intro"><strong>Take a flat sentence and make it 1, 2, then 3 steps better.</strong> At each step, choose the upgrade a top wine host would use.
        <span class="game-meta">Ladder <b>${g.i + 1}/${g.order.length}</b> · First-try points <b>${g.score}</b></span></div>
      <div class="ladder">
        ${[0, 1, 2].map((k) => `<div class="rung ${k < g.step ? "done" : k === g.step ? "now" : ""}"><span>${k + 1}</span>${k < g.step ? esc(chosen[k]) : k === g.step ? (g.done ? esc(g.opts.find((o) => o[1])[0]) : "…your choice…") : ""}</div>`).reverse().join("")}
        <div class="rung base"><span>0</span>${esc(L.base)}</div>
      </div>
      <p class="somm-q">${stepNames[g.step]} — upgrade: <em>“${esc(current)}”</em></p>
      <div class="rally-options">${g.opts.map((o, i) => { let cls = ""; if (g.done && o[1]) cls = "good"; else if (g.tries.includes(i)) cls = "bad"; return `<button type="button" class="rally-opt ${cls}" data-lad="${i}" ${g.done ? "disabled" : ""}>${esc(o[0])}</button>`; }).join("")}</div>
      ${g.tries.length && !g.done ? `<p class="feedback incorrect">${esc(g.opts[g.tries[g.tries.length - 1]][2])}</p>` : ""}
      ${g.done ? `<p class="feedback correct">${esc(g.opts.find((o) => o[1])[2])}</p>
        <div class="game-actions">${say(g.opts.find((o) => o[1])[0], "🔊 Hear it")}<button class="button primary" type="button" data-sact="lad-next">${g.step < 2 ? "Climb to the next step ↑" : "Next ladder →"}</button></div>` : ""}`;
  }
  function ladChoose(i) {
    const g = G.lad; if (g.done) return;
    if (g.opts[i][1]) { if (!g.tries.length) g.score++; g.total++; g.done = true; }
    else if (!g.tries.includes(i)) g.tries.push(i);
  }
  function ladNext() {
    const g = G.lad;
    if (g.step < 2) { g.step++; } else { g.i++; g.step = 0; }
    if (g.i < g.order.length) loadLad();
  }

  /* --- Generic multiple choice (table, pairing, traps, labels) --- */
  function mcBuild(kind) {
    if (kind === "table") return shuffle(D.table).slice(0, 6).map((t) => ({ head: `<p class="partner-label">${esc(t.who)} SAYS</p><blockquote class="partner-question">${esc(t.line)}</blockquote>${say(t.line, "🔊 Listen")}`, q: "Choose the reply that makes your guest feel welcome AND informed.", opts: shuffle(t.opts.map(([text, ok, fb]) => ({ text, ok: !!ok, fb }))) }));
    if (kind === "pairing") return shuffle(D.pairing).slice(0, 6).map((p) => ({ head: `<div class="dish-card">${esc(p.dish)}</div>`, q: "Your American friends are serving this. Which French wine do you bring?", opts: shuffle(p.opts.map(([text, ok]) => ({ text, ok: !!ok, fb: ok ? p.why : "Think about weight, acidity, tannin and sweetness — check the rules above." }))), model: p.model }));
    if (kind === "traps") return shuffle(D.traps).slice(0, 8).map(([wrong, right, bad, rule]) => ({ head: `<p class="partner-label">FRENGLISH ALERT 🚨</p><blockquote class="partner-question trap-q"><s>${esc(wrong)}</s></blockquote>`, q: "What would a native speaker say?", opts: shuffle([{ text: right, ok: true, fb: `✔ ${rule}` }, ...bad.map((b) => ({ text: b, ok: false, fb: `Not quite. Remember: ${rule}.` }))]), model: right }));
    if (kind === "labels") return shuffle(D.labels).slice(0, 8).map(([place, grape, bad]) => ({ head: `<div class="label-bottle"><span>APPELLATION</span><strong>${esc(place)}</strong><small>Product of France</small></div>`, q: "Your American guest asks: “So… what grape is that?”", opts: shuffle([{ text: grape, ok: true, fb: "✔ Correct!" }, ...bad.map((b) => ({ text: b, ok: false, fb: "Not this one. Try again!" }))]), model: grape.includes("&") ? `${place} is a place, not a grape. The grapes are ${grape.replace("&", "and")}.` : `${place} is a place, not a grape. The grape is ${grape}${grape.startsWith("mainly") ? ", usually in a blend" : ""}.` }));
    return [];
  }
  const MC_INTRO = {
    table: "<strong>Your American colleagues are at the table.</strong> Each guest says something real. Choose the reply that is warm, clear and accurate — then say it aloud in your own words.",
    pairing: `<strong>American classics meet French wine.</strong> Choose the best bottle, then justify your choice with the pairing language below.<div class="rule-row">${D.pairingRules.map(([i, r, l]) => `<span class="rule-chip" title="${esc(l)}">${i} ${esc(r)}</span>`).join("")}</div>`,
    traps: "<strong>Quick-fire false friends!</strong> These sentences sound perfect in French… and very strange in English. Find the natural version.",
    labels: "<strong>Translate the French label.</strong> In France, we name the place; in the U.S., they name the grape. Help your guest decode the bottle."
  };
  function mcHTML(kind) {
    if (!G[kind]) G[kind] = { items: mcBuild(kind), i: 0, score: 0, tries: [], done: false };
    const g = G[kind];
    if (g.i >= g.items.length) {
      const n = record(kind, g.score / g.items.length);
      return `<div class="game-win">🏆 Round complete! First-try score: <b>${g.score}</b> / ${g.items.length} ${stars(n)}</div>
        <div class="game-actions"><button class="button primary" type="button" data-sact="mc-new" data-kind="${kind}">🔁 Play a new round</button></div>`;
    }
    const it = g.items[g.i];
    const right = it.opts.find((o) => o.ok);
    const last = g.tries.length ? it.opts[g.tries[g.tries.length - 1]] : null;
    return `<div class="game-intro">${MC_INTRO[kind]}<span class="game-meta">Card <b>${g.i + 1}/${g.items.length}</b> · First-try points <b>${g.score}</b></span></div>
      <div class="mc-head">${it.head}</div>
      <p class="somm-q">${esc(it.q)}</p>
      <div class="rally-options">${it.opts.map((o, i) => { let cls = ""; if (g.done && o.ok) cls = "good"; else if (g.tries.includes(i)) cls = "bad"; return `<button type="button" class="rally-opt ${cls}" data-mc="${i}" data-kind="${kind}" ${g.done ? "disabled" : ""}>${esc(o.text)}</button>`; }).join("")}</div>
      ${last && !g.done ? `<p class="feedback incorrect">${esc(last.fb)}</p>` : ""}
      ${g.done ? `<p class="feedback correct">${esc(right.fb)}</p>
        ${it.model ? `<p class="model-line"><strong>Say it like this:</strong> ${esc(it.model)} ${say(it.model, "🔊")}</p>` : `<div class="game-actions">${say(right.text, "🔊 Hear the best reply")}</div>`}
        ${kind === "pairing" ? `<p><strong>Your turn:</strong> justify the pairing aloud with <em>because… / cuts through… / stands up to… / whereas…</em></p>` : ""}
        <div class="game-actions"><button class="button primary" type="button" data-sact="mc-next" data-kind="${kind}">Next →</button></div>` : ""}`;
  }
  function mcChoose(kind, i) {
    const g = G[kind]; if (g.done) return;
    if (g.items[g.i].opts[i].ok) { if (!g.tries.length) g.score++; g.done = true; }
    else if (!g.tries.includes(i)) g.tries.push(i);
  }

  /* --- Profile builder --- */
  const P = { type: "red", sweet: 1, acid: 2, tannin: 2, body: 2, finish: 2, oak: false, aromas: ["black cherry", "black pepper"] };
  const SCALES = {
    sweet: ["bone-dry", "dry", "off-dry", "medium-sweet", "sweet"],
    acid: ["soft", "moderate", "fresh", "crisp", "mouth-watering"],
    tannin: ["barely noticeable", "silky", "soft", "firm", "grippy"],
    body: ["light", "light-to-medium", "medium", "medium-to-full", "full"],
    finish: ["short", "medium", "long", "very long"]
  };
  const AROMAS = {
    "🍒 Red & black fruit": ["red cherry", "raspberry", "strawberry", "black cherry", "blackberry", "plum"],
    "🍋 Citrus, orchard & tropical": ["lemon", "grapefruit", "green apple", "pear", "peach", "pineapple"],
    "🌸 Floral & herbal": ["violet", "rose", "white flowers", "cut grass", "dried herbs", "mint"],
    "🌶 Spice & oak": ["black pepper", "vanilla", "toast", "cinnamon", "cedar", "cocoa"],
    "🍄 Earth & age": ["forest floor", "mushroom", "leather", "wet stones", "honey", "dried fruit"]
  };
  const MILK = ["skim milk", "skim milk", "2% milk", "whole milk", "whole milk"];
  function profileText() {
    const tw = P.type === "sparkling" ? "sparkling wine" : `${P.type} wine`;
    const ar = P.aromas.length ? P.aromas : ["fruit"];
    const list = (a) => a.length === 1 ? a[0] : `${a.slice(0, -1).join(", ")} and ${a[a.length - 1]}`;
    const isRed = P.type === "red";
    const s1 = `It’s a ${SCALES.sweet[P.sweet] === "bone-dry" ? "dry" : SCALES.sweet[P.sweet]} ${tw}. It smells of ${ar[0]}. It feels ${["light", "light", "medium", "full", "full"][P.body]}${P.finish >= 2 ? ", and the taste stays for a long time" : ""}.`;
    const s2 = `On the nose, I’m getting ${list(ar.slice(0, 3))}${P.oak ? ", with a touch of oak" : ""}. On the palate, it’s ${SCALES.sweet[P.sweet]} and ${SCALES.body[P.body]}-bodied, with ${SCALES.acid[P.acid]} acidity${isRed ? ` and ${SCALES.tannin[P.tannin]} tannins` : ""}. The finish is ${SCALES.finish[P.finish]}.`;
    const lead = P.acid >= 3 ? "Bright and lively" : P.body >= 3 ? "Generous and rich" : "Elegant and easy-going";
    const oakLine = P.oak ? " — that hint of vanilla and toast comes from the oak barrels" : "";
    const tanLine = isRed ? (P.tannin >= 3 ? " The tannins have a real grip, a bit like strong black tea, so I’d serve it with food." : " The tannins are smooth and polished.") : "";
    const acidLine = P.acid >= 3 ? " It’s so fresh it makes your mouth water, like biting into a Granny Smith." : "";
    const s3 = `${lead}: the nose opens with ${ar[0]}${ar[1] ? `, followed by ${list(ar.slice(1, 4))}` : ""}${oakLine}. In terms of weight, it’s closer to ${MILK[P.body]} than ${P.body >= 3 ? "skim" : "cream"}.${acidLine}${tanLine} The finish is ${SCALES.finish[P.finish]}${P.finish >= 2 ? " — count the seconds, it keeps going" : ""}. What do you think?`;
    return [s1, s2, s3];
  }
  function profileHTML() {
    const slider = (key, label, max) => `<label class="prof-slider"><span>${label}: <b>${esc(SCALES[key][P[key]])}</b></span><input type="range" min="0" max="${max}" step="1" value="${P[key]}" data-prof="${key}" aria-label="${label}"></label>`;
    const [s1, s2, s3] = profileText();
    return `<div class="game-intro"><strong>Taste a real wine together — then build its profile.</strong> Move the sliders, choose up to four aromas, and the Studio writes your description at three levels. Read Step 3 aloud, then make it your own.</div>
      <div class="prof-grid">
        <div class="prof-controls">
          <div class="prof-type" role="group" aria-label="Wine type">${["white", "rosé", "red", "sparkling"].map((t) => `<button type="button" class="chip ${P.type === t ? "on" : ""}" data-ptype="${t}">${{ white: "🥂 White", "rosé": "🌸 Rosé", red: "🍷 Red", sparkling: "🍾 Sparkling" }[t]}</button>`).join("")}</div>
          ${slider("sweet", "Sweetness", 4)}${slider("acid", "Acidity", 4)}${P.type === "red" ? slider("tannin", "Tannin", 4) : ""}${slider("body", "Body", 4)}${slider("finish", "Finish", 3)}
          <label class="prof-oak"><input type="checkbox" data-poak ${P.oak ? "checked" : ""}> Aged in oak (vanilla, toast)</label>
          <div class="prof-aromas">${Object.entries(AROMAS).map(([fam, list]) => `<div><small>${esc(fam)}</small>${list.map((a) => `<button type="button" class="chip mini ${P.aromas.includes(a) ? "on" : ""}" data-paroma="${esc(a)}">${esc(a)}</button>`).join("")}</div>`).join("")}</div>
        </div>
        <div class="prof-out" aria-live="polite">${levelTrio([s1, s2, s3]).replace(/<details/g, "<details open")}
          <label class="somm-label" for="prof-note">Make Step 3 yours — add one personal touch</label>
          ${note("profile", "Start from Step 3 and add your own image, memory or comparison…").replace("<textarea", '<textarea id="prof-note"')}
          ${recorderHTML("profile")}
        </div>
      </div>`;
  }

  /* --- On the spot --- */
  let spotTimer = null;
  function newSpot() {
    const w = pick(D.detective);
    G.spot = { wine: w.a, clue: w.clues.slice(0, 3).join(" "), guest: pick(D.guests), rules: shuffle(D.constraints).slice(0, 2), left: 60, running: false };
  }
  function spotHTML() {
    if (!G.spot) newSpot();
    const s = G.spot;
    return `<div class="game-intro"><strong>Sixty seconds. One glass. One guest. Two surprise rules.</strong> Speak without notes — then record a second attempt and compare.</div>
      <div class="spot-cards">
        <div class="spot-card wine"><small>Your glass</small><strong>🍷 ${esc(s.wine)}</strong><p>${esc(s.clue)}</p></div>
        <div class="spot-card guest"><small>Your listener</small><strong>${esc(s.guest)}</strong></div>
        <div class="spot-card rules"><small>Surprise rules</small>${s.rules.map((r) => `<p>✅ ${esc(r)}</p>`).join("")}</div>
      </div>
      <div class="spot-timer ${s.left <= 10 ? "low" : ""}" aria-live="polite"><span id="spot-left">${s.left}</span>s</div>
      <div class="game-actions">
        <button class="button primary" type="button" data-sact="spot-go">${s.running ? "⏸ Pause" : s.left < 60 ? "▶ Resume" : "▶ Start 60 seconds"}</button>
        <button class="button" type="button" data-sact="spot-new">🎲 New challenge</button>
      </div>
      ${recorderHTML("on-the-spot")}
      <details class="spot-check"><summary>✅ Self-check after speaking</summary><ul>
        <li>I followed the six steps: look → swirl → smell → taste → finish → conclude.</li>
        <li>I respected both surprise rules.</li><li>I used at least one American-friendly image.</li>
        <li>I asked my listener a question.</li><li>I spoke for the full minute without reading.</li></ul>
        <button class="button" type="button" data-sact="spot-done">🌟 I did it — give me my stars</button></details>`;
  }
  function spotTick() {
    const s = G.spot;
    if (!s?.running) return;
    s.left = Math.max(0, s.left - 1);
    const el = document.getElementById("spot-left");
    if (el) { el.textContent = s.left; el.parentElement.classList.toggle("low", s.left <= 10); }
    if (s.left === 0) { s.running = false; clearInterval(spotTimer); spotTimer = null; renderArcade(); }
  }

  function arcadeBody() {
    if (G.tab === "detective") return detectiveHTML();
    if (G.tab === "ladder") return ladderHTML();
    if (G.tab === "profile") return profileHTML();
    if (G.tab === "spot") return spotHTML();
    return mcHTML(G.tab);
  }
  function arcadeHTML() {
    return `<div class="game-tabs somm-tabs" role="tablist" aria-label="Sommelier games">${GAMES.map(([id, label]) => `<button type="button" role="tab" aria-selected="${G.tab === id}" class="game-tab ${G.tab === id ? "on" : ""}" data-stab="${id}">${label} ${S.best[id] ? `<span class="tab-stars">${"★".repeat(S.best[id])}</span>` : ""}</button>`).join("")}</div>
      <div class="somm-arcade-body">${arcadeBody()}</div>`;
  }
  function renderArcade() {
    const box = document.getElementById("somm-arcade");
    if (box) box.innerHTML = arcadeHTML();
  }

  /* =========================================================
     BLOCK E — HOST THE TASTING
     ========================================================= */
  let hostTimer = null; let hostLeft = 300; let hostRunning = false;
  function hostHTML() {
    return `<div class="host-steps">${D.host.map((h, i) => `<article class="host-part">
        <h5>${esc(h.part)}</h5><p class="host-tip">${esc(h.tip)}</p>
        <p class="mini-bank"><strong>Useful language:</strong> ${esc(h.bank)}</p>
        <label class="somm-label" for="host-${i}">Your script — key words only, then speak</label>
        ${note(`host-${i}`, "Key words for this part…", 2).replace("<textarea", `<textarea id="host-${i}"`)}
        ${levelTrio(h.models)}
      </article>`).join("")}</div>
      <div class="host-run">
        <div><h5>🎬 Run your tasting — five minutes, no script</h5><p>Present all six parts to your teacher as if she were a group of American colleagues. Then record it and listen back.</p></div>
        <div class="spot-timer big"><span id="host-left">${Math.floor(hostLeft / 60)}:${String(hostLeft % 60).padStart(2, "0")}</span></div>
        <div class="game-actions"><button class="button primary" type="button" data-sact="host-go">${hostRunning ? "⏸ Pause" : "▶ Start 5:00"}</button><button class="button" type="button" data-sact="host-reset">↺ Reset</button></div>
        ${recorderHTML("host-the-tasting")}
      </div>
      <div class="host-rubric"><h5>⭐ Success criteria — tick what you did</h5>${[
        "I welcomed the guests and removed the pressure.", "I translated the label: place → grape.", "I guided at least two steps with imperatives.",
        "I asked before I told (“What comes to mind?”).", "I used two American-friendly images.", "I explained one French term simply.",
        "I recommended a pairing with a reason.", "I finished by handing the conversation to my guests."
      ].map((c, i) => `<label class="rubric-item"><input type="checkbox" data-rubric="${i}" ${S.notes[`rubric-${i}`] ? "checked" : ""}> ${esc(c)}</label>`).join("")}</div>`;
  }
  function hostTick() {
    if (!hostRunning) return;
    hostLeft = Math.max(0, hostLeft - 1);
    const el = document.getElementById("host-left");
    if (el) el.textContent = `${Math.floor(hostLeft / 60)}:${String(hostLeft % 60).padStart(2, "0")}`;
    if (hostLeft === 0) { hostRunning = false; clearInterval(hostTimer); hostTimer = null; renderBlock("host", hostHTML); }
  }

  /* =========================================================
     BLOCK F — JARGON BUSTER (wine → work)
     ========================================================= */
  let jIndex = 0;
  function jargonHTML() {
    const [term, kind, model] = D.jargon[jIndex];
    return `<div class="jargon-formula"><span>① Name it</span><span>② Compare it to something everyone knows</span><span>③ Say why it matters</span></div>
      <div class="jargon-picker" role="group" aria-label="Choose a term">${D.jargon.map(([t, k], i) => `<button type="button" class="chip ${i === jIndex ? "on" : ""}" data-jargon="${i}">${k === "wine" ? "🍷" : "⚙️"} ${esc(t)}</button>`).join("")}</div>
      <div class="jargon-card"><p class="partner-label">${kind === "wine" ? "AT THE TASTING" : "IN A MEETING WITH YOUR U.S. TEAM"}, SOMEONE ASKS</p>
        <blockquote class="partner-question">Sorry — what do you mean by “${esc(term)}”?</blockquote>
        <label class="somm-label" for="jargon-note">Your answer: name it → compare it → why it matters</label>
        ${note(`jargon-${jIndex}`, "It’s… It’s a bit like… It matters because…").replace("<textarea", '<textarea id="jargon-note"')}
        <details class="somm-level lv3"><summary>Show a model</summary><p>${esc(model)}</p>${say(model, "🔊 Listen")}</details>
      </div>
      <label class="somm-label" for="jargon-own">Now one from YOUR job: a word your team uses every day</label>
      ${note("jargon-own", "Term: … → It’s… → It’s a bit like… → It matters because…", 3).replace("<textarea", '<textarea id="jargon-own"')}`;
  }

  /* =========================================================
     RENDER + STAR BAR
     ========================================================= */
  function updateStarBar() {
    const bar = document.getElementById("somm-starbar"); if (!bar) return;
    const total = GAMES.reduce((n, [id]) => n + (S.best[id] ?? 0), 0);
    bar.innerHTML = `<strong>🏅 Sommelier stars: ${total} / ${GAMES.length * 3}</strong> <span>${total >= 20 ? "Master Sommelier level 🍷👑" : total >= 12 ? "Advanced Sommelier 🍷" : total >= 5 ? "Certified Taster 🥂" : "Apprentice — play the games to climb!"}</span>`;
    document.querySelectorAll(".somm-tabs .game-tab").forEach((b) => {
      const n = S.best[b.dataset.stab]; const s = b.querySelector(".tab-stars");
      if (n && !s) b.insertAdjacentHTML("beforeend", ` <span class="tab-stars">${"★".repeat(n)}</span>`);
      else if (s) s.textContent = "★".repeat(n);
    });
  }
  function renderBlock(id, fn) { const el = document.getElementById(`somm-${id}`); if (el) el.innerHTML = fn(); }
  function renderAll() {
    root.querySelectorAll("textarea[data-snote]").forEach((t) => { if (!t.value && S.notes[t.dataset.snote]) t.value = S.notes[t.dataset.snote]; });
    renderBlock("ritual", ritualHTML);
    renderBlock("lexicon", lexHTML);
    renderBlock("decoder", decoderHTML);
    renderArcade();
    renderBlock("host", hostHTML);
    renderBlock("jargon", jargonHTML);
    updateStarBar();
  }

  /* =========================================================
     EVENTS
     ========================================================= */
  root.addEventListener("input", (e) => {
    const t = e.target;
    if (t.dataset.snote !== undefined) { S.notes[t.dataset.snote] = t.value; save(); return; }
    if (t.id === "lex-search") { lexQuery = t.value; document.getElementById("lex-list").innerHTML = lexListHTML(); return; }
    if (t.dataset.prof) {
      P[t.dataset.prof] = Number(t.value);
      t.previousElementSibling.querySelector("b").textContent = SCALES[t.dataset.prof][P[t.dataset.prof]];
      const [s1, s2, s3] = profileText();
      const out = root.querySelectorAll(".prof-out .somm-level");
      [s1, s2, s3].forEach((s, i) => { if (out[i]) { out[i].querySelector("p").textContent = s; out[i].querySelector("button").dataset.speak = s; } });
    }
  });
  root.addEventListener("change", (e) => {
    const t = e.target;
    if (t.dataset.poak !== undefined) { P.oak = t.checked; renderArcade(); }
    if (t.dataset.rubric !== undefined) { S.notes[`rubric-${t.dataset.rubric}`] = t.checked; save(); }
  });
  root.addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    const ds = b.dataset;
    if (ds.speak !== undefined && !b.classList.contains("flip")) return; // handled by the lesson’s audio player
    if (ds.recact) { const box = b.closest(".somm-rec"); ds.recact === "start" ? recStart(box) : recStop(box); return; }
    if (ds.ritual !== undefined) { ritualStep = Number(ds.ritual); renderBlock("ritual", ritualHTML); return; }
    if (ds.ritualnav !== undefined) { ritualStep = Math.min(5, Math.max(0, ritualStep + Number(ds.ritualnav))); renderBlock("ritual", ritualHTML); document.getElementById("somm-ritual").scrollIntoView({ behavior: "smooth", block: "start" }); return; }
    if (ds.lexcat !== undefined) { lexCat = Number(ds.lexcat); renderBlock("lexicon", lexHTML); return; }
    if (ds.lextraps !== undefined) { lexTraps = !lexTraps; renderBlock("lexicon", lexHTML); return; }
    if (ds.flip !== undefined) { b.classList.toggle("flipped"); b.setAttribute("aria-pressed", String(b.classList.contains("flipped"))); return; }
    if (ds.stab) { G.tab = ds.stab; if (spotTimer && G.tab !== "spot") { clearInterval(spotTimer); spotTimer = null; if (G.spot) G.spot.running = false; } renderArcade(); return; }
    if (ds.det !== undefined) { detChoose(Number(ds.det)); renderArcade(); return; }
    if (ds.lad !== undefined) { ladChoose(Number(ds.lad)); renderArcade(); return; }
    if (ds.mc !== undefined) { mcChoose(ds.kind, Number(ds.mc)); renderArcade(); return; }
    if (ds.ptype) { P.type = ds.ptype; P.aromas = { white: ["lemon", "green apple"], "rosé": ["strawberry", "grapefruit"], red: ["black cherry", "black pepper"], sparkling: ["green apple", "toast"] }[P.type]; renderArcade(); return; }
    if (ds.paroma) { const a = ds.paroma; P.aromas = P.aromas.includes(a) ? P.aromas.filter((x) => x !== a) : [...P.aromas, a].slice(-4); renderArcade(); return; }
    if (ds.jargon !== undefined) { jIndex = Number(ds.jargon); renderBlock("jargon", jargonHTML); return; }
    switch (ds.sact) {
      case "det-new": newDetective(); break;
      case "det-clue": if (G.det.shown < 4) G.det.shown++; break;
      case "det-next": G.det.i++; if (G.det.i < G.det.cases.length) loadDet(); break;
      case "lad-new": newLadder(); break;
      case "lad-next": ladNext(); break;
      case "mc-new": G[ds.kind] = null; break;
      case "mc-next": { const g = G[ds.kind]; g.i++; g.tries = []; g.done = false; break; }
      case "spot-new": if (spotTimer) clearInterval(spotTimer); spotTimer = null; newSpot(); break;
      case "spot-go": {
        const s = G.spot; if (s.left === 0) s.left = 60;
        s.running = !s.running;
        if (s.running && !spotTimer) spotTimer = setInterval(spotTick, 1000);
        if (!s.running && spotTimer) { clearInterval(spotTimer); spotTimer = null; }
        break;
      }
      case "spot-done": record("spot", 1); break;
      case "host-go":
        hostRunning = !hostRunning; if (hostLeft === 0) hostLeft = 300;
        if (hostRunning && !hostTimer) hostTimer = setInterval(hostTick, 1000);
        if (!hostRunning && hostTimer) { clearInterval(hostTimer); hostTimer = null; }
        b.textContent = hostRunning ? "⏸ Pause" : "▶ Resume"; return;
      case "host-reset":
        hostRunning = false; if (hostTimer) clearInterval(hostTimer); hostTimer = null; hostLeft = 300; renderBlock("host", hostHTML); return;
      default: return;
    }
    renderArcade();
  });

  /* Studio reset (games only — notes are kept) */
  document.getElementById("somm-reset")?.addEventListener("click", () => {
    if (!window.confirm("Reset the Sommelier Studio stars? Your written notes will be kept.")) return;
    S.best = {}; save(); ["det", "lad", "table", "pairing", "traps", "labels", "spot"].forEach((k) => { G[k] = null; }); renderArcade(); updateStarBar();
  });

  /* Expose stars for the report (read-only) */
  window.SOMM_STARS = () => ({ ...S.best });

  renderAll();
})();
