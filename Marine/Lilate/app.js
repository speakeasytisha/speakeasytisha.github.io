"use strict";

/* ============================================================
   Marine · LILATE IA Practice Studio — v2
   Guided path (5 stops) · Phrase bank · Timed mock · My review
   ============================================================ */

const { sections, exam } = LILATE_CONTENT;
const main = document.querySelector("#workspace");
const modal = document.querySelector("#welcome");
const toast = document.querySelector("#toast");
const storageKey = "marine-lilate-practice-v2";
const officialGuide = "https://help.lilate.org/fr/article/comment-se-deroule-le-test-lilate-modalite-ia-1yffq7v/";
const questionBank = new Map();
const recordings = new Map();
const recordingExtensions = new Map();
const objectiveKinds = ["single", "multi", "order", "gap"];

const examQuestions = exam.flatMap((part, s) => part.tasks.map((task, i) => ({
  ...task, id: `exam-${s}-${i}`, section: s, index: i, source: part.source
})));

/* Stops: 0 = Present yourself, 1–4 = the four LILATE parts */
const STOPS = [
  { title: INTRO_STOP.title, fr: INTRO_STOP.fr, icon: "🙋‍♀️", short: "Me" },
  ...sections.map((s, i) => ({ title: s.title, fr: s.fr, icon: ["🤝", "📝", "📣", "📊"][i], short: s.short }))
];
const INTRO_STEPS = ["Listen to a model", "Build your intro", "Say it aloud", "Answer follow-ups"];
const PART_STEPS = ["Warm-up", "Your mission", "Check", "Your answer"];

const state = {
  stop: 0, step: [0, 0, 0, 0, 0], mission: [0, 0, 0, 0, 0], answerMode: {},
  french: false, accent: "en-US",
  quizzes: {}, drafts: {}, checks: {}, done: {},
  intro: { picks: {}, said: false, follow: {} },
  studyNotes: "", lessonUrl: "", evaluation: {}, exam: null
};
let storageAvailable = true;
try {
  const saved = JSON.parse(localStorage.getItem(storageKey) || "null") || JSON.parse(localStorage.getItem("marine-lilate-practice-v1") || "{}");
  Object.assign(state, saved);
  state.intro = Object.assign({ picks: {}, said: false, follow: {} }, state.intro);
  if (!Array.isArray(state.step) || state.step.length !== 5) state.step = [0, 0, 0, 0, 0];
  if (!Array.isArray(state.mission) || state.mission.length !== 5) state.mission = [0, 0, 0, 0, 0];
  if (typeof state.stop !== "number" || state.stop > 4) state.stop = 0;
  state.answerMode = state.answerMode || {};
  state.evaluation = state.evaluation || {};
} catch { storageAvailable = false; }

let mode = state.exam?.active ? "exam" : "path";
let phraseTab = "bank";
let toolkitCategory = 0;
let toolkitScenario = 0;
const toolkitChoices = {};
let timer = null, toastTimer = null, activeSpeech = null, busyRecording = false, currentRecorder = null;

/* ---------- helpers ---------- */
const escape = value => String(value ?? "").replace(/[&<>"']/g, s => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[s]);
const list = (items, tag = "ul") => `<${tag}>${items.map(item => `<li>${escape(item)}</li>`).join("")}</${tag}>`;
const french = text => `<p class="fr" lang="fr">${escape(text)}</p>`;
const wordCount = value => value.trim().split(/\s+/).filter(Boolean).length;
const caseCount = () => sections.flatMap(s => s.cases).filter(c => state.done[c.id]).length;
const introDone = () => Boolean(state.intro.said);
const stopStars = i => i === 0 ? (introDone() ? 1 : 0) + (Object.keys(INTRO_STOP.slots).every(k => state.intro.picks[k] !== undefined) ? 1 : 0) + (Object.values(state.intro.follow).filter(Boolean).length >= 2 ? 1 : 0)
  : sections[i - 1].cases.filter(c => state.done[c.id]).length;
const totalStars = () => STOPS.reduce((n, _, i) => n + stopStars(i), 0);
const firstSentence = text => (String(text).replace(/^Subject:[^\n]*\n+/, "").match(/^[^.!?]+[.!?]/) || [text])[0];

/* Seeded shuffle so the right answer is never always in the same place, but stays stable between renders */
function seeded(id, length) {
  let h = 2166136261;
  for (const c of id) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); }
  const order = [...Array(length).keys()];
  for (let i = length - 1; i > 0; i--) {
    h = Math.imul(h ^ (h >>> 15), 2246822507) >>> 0;
    const j = h % (i + 1);
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
}

function persist() {
  if (!storageAvailable) return;
  try { localStorage.setItem(storageKey, JSON.stringify(state)); }
  catch { storageAvailable = false; inform("This browser can’t save progress between visits. You can still practise."); }
}

function inform(text, kind = "") {
  clearTimeout(toastTimer);
  toast.textContent = text;
  toast.className = "toast " + kind;
  toast.hidden = false;
  toastTimer = setTimeout(() => { toast.hidden = true; }, 4200);
}

/* Scroll only if the target is above the viewport or far below it — never a jarring jump */
function bringIntoView(id) {
  const target = document.getElementById(id);
  if (!target) return;
  const top = target.getBoundingClientRect().top;
  const headerH = document.querySelector(".topbar")?.offsetHeight || 0;
  if (top < headerH || top > window.innerHeight * 0.6) {
    window.scrollTo({ top: window.scrollY + top - headerH - 12, behavior: "smooth" });
  }
  target.focus({ preventScroll: true });
}

/* Replace one region of the page while keeping the reader exactly where they are */
function patch(selector, html) {
  const el = document.querySelector(selector);
  if (!el) return;
  const y = window.scrollY;
  el.innerHTML = html;
  window.scrollTo(0, y);
}

function haltPlayback() {
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  activeSpeech = null;
  document.querySelectorAll("[data-voice].playing").forEach(b => b.classList.remove("playing"));
  main.querySelectorAll("audio").forEach(p => p.pause());
}

/* ---------- top-level render ---------- */
function render() {
  haltPlayback();
  clearInterval(timer);
  timer = null;
  document.body.classList.toggle("show-fr", state.french && mode !== "exam");
  document.body.classList.toggle("exam-live", mode === "exam" && Boolean(state.exam?.active));
  document.querySelector("#french-toggle").setAttribute("aria-pressed", String(state.french));
  document.querySelector("#accent").value = state.accent;
  document.querySelectorAll("[data-mode]").forEach(b => {
    b.setAttribute("aria-pressed", String(b.dataset.mode === mode));
    b.disabled = Boolean(state.exam?.active) && b.dataset.mode !== "exam";
  });
  document.querySelector("#star-count").textContent = totalStars();
  if (mode === "path") {
    main.innerHTML = pathHTML();
    const map = document.querySelector("#path-map"), cur = map.querySelector(".stop.current");
    if (cur) map.scrollLeft = cur.offsetLeft - map.offsetLeft - 16;
  }
  else if (mode === "phrases") main.innerHTML = phrasesHTML();
  else if (mode === "review") main.innerHTML = reviewHTML();
  else {
    main.innerHTML = state.exam?.active ? examTaskHTML() : examStartHTML();
    if (state.exam?.active) { timer = setInterval(tick, 250); tick(); }
  }
}

function refreshStars() {
  document.querySelector("#star-count").textContent = totalStars();
  const map = document.querySelector("#path-map");
  if (map) map.innerHTML = mapInner();
}

/* =================== GUIDED PATH =================== */
function mapInner() {
  return STOPS.map((s, i) => {
    const stars = stopStars(i);
    return `<button class="stop ${i === state.stop ? "current" : ""} ${stars === 3 ? "complete" : ""}" data-stop="${i}" ${i === state.stop ? 'aria-current="step"' : ""}>
      <span class="stop-icon" aria-hidden="true">${s.icon}</span>
      <span class="stop-text"><small>${i === 0 ? "Start" : "Part " + i}</small><strong>${escape(s.title)}</strong></span>
      <span class="stop-stars" aria-label="${stars} of 3 stars">${"★".repeat(stars)}<span class="dim">${"★".repeat(3 - stars)}</span></span></button>`;
  }).join(`<span class="stop-link" aria-hidden="true"></span>`) +
  `<span class="stop-link" aria-hidden="true"></span><button class="stop finish" data-goto="exam"><span class="stop-icon" aria-hidden="true">🏁</span><span class="stop-text"><small>Final</small><strong>Timed mock</strong></span></button>`;
}

function pathHTML() {
  return `<nav class="path-map" id="path-map" aria-label="Your LILATE path">${mapInner()}</nav>
    <section class="stage card" id="stage" tabindex="-1">${stageHTML()}</section>`;
}

function stepperHTML(labels) {
  const cur = state.step[state.stop];
  return `<ol class="stepper">${labels.map((l, i) => `<li class="${i < cur ? "past" : i === cur ? "now" : ""}"><button data-step="${i}" ${i === cur ? 'aria-current="step"' : ""}><span>${i + 1}</span>${escape(l)}</button></li>`).join("")}</ol>`;
}

function stageHTML() {
  const i = state.stop;
  const head = i === 0
    ? { eyebrow: "Start here", title: INTRO_STOP.title, fr: INTRO_STOP.fr, aim: INTRO_STOP.aim }
    : { eyebrow: `LILATE · Part ${i} of 4`, title: sections[i - 1].title, fr: sections[i - 1].fr, aim: sections[i - 1].aim };
  const body = i === 0 ? introStepHTML() : partStepHTML();
  return `<header class="stage-head"><div><p class="eyebrow">${head.eyebrow}</p><h2>${STOPS[i].icon} ${escape(head.title)}</h2>${french(head.fr)}<p class="aim">${escape(head.aim)}</p></div>
      ${i > 0 ? `<button class="ghost small" data-toolbox aria-expanded="false">🧰 Toolbox</button>` : ""}</header>
    ${stepperHTML(i === 0 ? INTRO_STEPS : PART_STEPS)}
    <div class="step-body" id="step-body">${body}</div>
    ${i > 0 ? `<aside class="toolbox" id="toolbox" hidden>${toolboxHTML(i - 1)}</aside>` : ""}`;
}

function navRow(backLabel, nextLabel, extra = "") {
  const cur = state.step[state.stop];
  return `<div class="step-nav">${cur > 0 ? `<button class="ghost" data-step="${cur - 1}">← ${backLabel || "Back"}</button>` : "<span></span>"}${extra}
    ${nextLabel ? `<button class="primary" data-step="${cur + 1}">${nextLabel} →</button>` : ""}</div>`;
}

/* ---- Stop 0 · Present yourself ---- */
function introStepHTML() {
  const step = state.step[0];
  if (step === 0) {
    return `<p class="lead">Listen to three versions of your introduction. Pick the one that feels most like <em>you</em> today.</p>
      <div class="level-cards">${INTRO_STOP.levels.map((l, k) => `<article class="level-card"><div class="level-top"><span class="pill">${l.tag}</span><span class="pill soft">${l.level}</span></div>
        <p class="say">“${escape(l.text)}”</p>${french(l.fr)}<button class="voice-btn" data-voice="lvl-${k}" data-say="${escape(l.text)}">▶ Listen</button></article>`).join("")}</div>
      <p class="tip">💡 In the LILATE test, you are a professional receiving a contact. A short, clear introduction is better than a long one with mistakes.</p>
      ${navRow("", "Build my intro")}`;
  }
  if (step === 1) {
    const picks = state.intro.picks;
    const built = INTRO_STOP.slots.map((s, k) => picks[k] !== undefined ? s.options[picks[k]][0] : "").filter(Boolean).join(" ");
    return `<p class="lead">Tap one sentence in each box. Your introduction builds itself below.</p>
      <div class="builder">${INTRO_STOP.slots.map((s, k) => `<fieldset class="slot"><legend><span aria-hidden="true">${s.icon}</span> ${k + 1}. ${escape(s.name)}</legend>
        ${s.options.map((o, j) => `<button class="slot-option" data-pick="${k}:${j}" aria-pressed="${picks[k] === j}">${escape(o[0])}<span class="fr" lang="fr">${escape(o[1])}</span></button>`).join("")}</fieldset>`).join("")}</div>
      <div class="built" id="built" aria-live="polite"><p class="eyebrow">Your introduction</p><p class="say">${built ? escape(built) : "<span class='muted'>Choose your sentences above…</span>"}</p>
      ${built ? `<div class="button-row"><button class="voice-btn" data-voice="built" data-say="${escape(built)}">▶ Listen to my intro</button><button class="ghost small" data-copy-intro>Copy to my notes</button></div>` : ""}</div>
      ${navRow("Models", "Say it aloud")}`;
  }
  if (step === 2) {
    const draft = state.drafts["intro-draft"] ?? "";
    return `<p class="lead">Now make it yours. Change any words you like, then record yourself — aim for <strong>20 to 40 seconds</strong>.</p>
      <div class="frame-card"><p class="eyebrow">Simple frame</p><p>Hello, my name is … · I work for … · I handle / I deal with … · For example, I … · I enjoy …</p></div>
      ${noteHTML("intro-draft", draft, "My introduction", "Hello, my name is Marine. I work for…")}
      ${recordingHTML("intro-draft")}
      <label class="done-check"><input type="checkbox" data-intro-said ${state.intro.said ? "checked" : ""}> I said my introduction aloud ⭐</label>
      ${navRow("Builder", "Follow-up questions")}`;
  }
  return `<p class="lead">After your introduction, someone may ask a short follow-up question. Open a card, try your answer, then compare.</p>
    <div class="follow-grid">${INTRO_STOP.followUps.map((f, k) => `<details class="follow" ${state.intro.follow[k] ? "" : ""}><summary><span class="q">❓ ${escape(f.q)}</span>${state.intro.follow[k] ? '<span class="tick">✓</span>' : ""}</summary>
      ${french(f.fr)}<button class="voice-btn small" data-voice="fq-${k}" data-say="${escape(f.q)}">▶ Hear the question</button>
      <p class="frame">🧩 ${escape(f.frame)}</p>${noteHTML(`follow-${k}`, state.drafts[`follow-${k}`], "My answer", f.frame)}
      <details class="model"><summary>Show a model answer</summary><p>${escape(f.model)}</p><p class="tip small">💡 ${escape(f.tip)}</p></details>
      <label class="done-check"><input type="checkbox" data-follow="${k}" ${state.intro.follow[k] ? "checked" : ""}> I answered this one aloud</label></details>`).join("")}</div>
    ${navRow("Record", "", `<button class="primary" data-stop="1">Go to Part 1 · Welcome →</button>`)}`;
}

/* ---- Stops 1–4 · LILATE parts ---- */
function partStepHTML() {
  const sIdx = state.stop - 1;
  const section = sections[sIdx];
  const step = state.step[state.stop];
  const item = section.cases[state.mission[state.stop]];
  if (step === 0) {
    const key = section.grammar[0];
    return `<p class="lead">Three phrases you will need. Listen, read, then answer the quick question under each one.</p>
      <div class="warm-list">${section.phrases.slice(0, 3).map((p, k) => `<article class="warm"><div class="warm-head"><span class="num">${k + 1}</span><div><small>${escape(p.purpose)}</small><p class="say">${escape(p.line)}</p>${french(p.fr)}</div>
        <button class="voice-btn small" data-voice="w-${sIdx}-${k}" data-say="${escape(p.line)}" aria-label="Listen">▶</button></div>
        ${quizHTML(p.exercise, `p-${sIdx}-${k}`)}</article>`).join("")}</div>
      <div class="pattern-card"><p class="eyebrow">Key pattern</p><h4>${escape(key.title)}</h4><p class="pattern">${escape(key.pattern)}</p>${french(key.fr)}</div>
      <p class="tip">💡 More phrases, vocabulary and grammar are in the <strong>🧰 Toolbox</strong> — only if you want them.</p>
      ${navRow("", "Choose my mission")}`;
  }
  if (step === 1) {
    return `<p class="lead">Choose a mission. Each one is a short workplace situation like the ones in the test.</p>
      <div class="mission-cards">${section.cases.map((c, k) => `<button class="mission-card" data-mission="${k}" aria-pressed="${state.mission[state.stop] === k}">
        <span class="m-type">${c.source.id ? "🎧 Listen" : "📄 Read"}</span><strong>${escape(c.title)}</strong>${state.done[c.id] ? '<span class="m-done">⭐ Done</span>' : ""}</button>`).join("")}</div>
      <div id="mission-detail">${missionDetailHTML(item)}</div>
      ${navRow("Warm-up", "Check my understanding")}`;
  }
  if (step === 2) {
    return `<div class="mini-source">${sourceHTML(item.source, false)}</div>
      <p class="lead">Two quick questions. You get feedback immediately.</p>
      ${item.questions.map((q, j) => quizHTML(q, `${item.id}-q${j}`)).join("")}
      ${navRow("Mission", "Give my answer")}`;
  }
  const mode = state.answerMode[item.id] || "oral";
  const r = mode === "oral" ? item.oral : item.written;
  const id = `${item.id}-${mode}`;
  return `<div class="mini-source">${sourceHTML(item.source, false)}</div>
    <div class="answer-switch" role="group" aria-label="Answer by speaking or writing"><span>In the test, you can answer open questions by</span>
      <button data-answer-mode="oral" aria-pressed="${mode === "oral"}">🎙 Speaking</button><button data-answer-mode="written" aria-pressed="${mode === "written"}">✍️ Writing</button></div>
    <article class="task-card"><p class="eyebrow">Your task</p><p class="task">${escape(r.prompt)}</p>
      <ol class="plan">${r.plan.map(p => `<li>${escape(p)}</li>`).join("")}</ol>
      <details class="starter"><summary>Need help to start? Show the first sentence</summary><p class="say">${escape(firstSentence(r.clear))}</p></details></article>
    ${noteHTML(id, state.drafts[id], mode === "oral" ? "Keywords before you speak" : "Your answer", mode === "oral" ? "policy… check… update by…" : "Hello, thank you for…")}
    ${mode === "oral" ? recordingHTML(id) : ""}
    <div class="compare"><p class="eyebrow">Compare after you try</p>${modelHTML(r)}
      <div class="checklist"><strong>Did you…?</strong>${r.checklist.map((pt, k) => `<label><input type="checkbox" data-self-check="${id}:${k}" ${state.checks[`${id}:${k}`] ? "checked" : ""}><span>${escape(pt)}</span></label>`).join("")}</div></div>
    <div class="step-nav"><button class="ghost" data-step="2">← Check</button>
      <button class="${state.done[item.id] ? "ghost" : "primary"} big" data-done="${item.id}">${state.done[item.id] ? "⭐ Mission complete · undo" : "⭐ Mission complete!"}</button></div>`;
}

function missionDetailHTML(item) {
  return `<div class="mission-detail">${sourceHTML(item.source, false)}<aside class="mission-goals"><p class="eyebrow">Your mission</p>${list(item.focus)}
    <p class="tip small">${item.source.id ? "🎧 Listen once for the situation, then again for names, numbers and deadlines." : "📄 Read once for the situation, then again for the details you need."}</p></aside></div>`;
}

function toolboxHTML(sIdx) {
  const section = sections[sIdx];
  const cats = [...new Set(section.words.map(w => w.category))];
  return `<div class="toolbox-head"><h3>🧰 Toolbox · ${escape(section.short)}</h3><button class="ghost small" data-toolbox>Close</button></div>
    <details open><summary>Vocabulary</summary>${cats.map(c => `<h4 class="cat">${escape(c)}</h4><div class="vocab">${section.words.filter(w => w.category === c).map((w, k) =>
      `<div class="word"><strong>${escape(w.word)}</strong> <span class="fr-inline" lang="fr">${escape(w.fr)}</span><p>${escape(w.example)}</p></div>`).join("")}</div>`).join("")}</details>
    <details><summary>More key phrases</summary>${section.phrases.slice(3).map(p => `<div class="word"><small>${escape(p.purpose)}</small><p class="say">${escape(p.line)}</p>${french(p.fr)}</div>`).join("")}</details>
    <details><summary>Grammar</summary>${section.grammar.map(g => `<div class="rule"><h4>${escape(g.title)}</h4><p class="pattern">${escape(g.pattern)}</p>${list(g.examples)}<p class="muted small">${escape(g.caution)}</p>${french(g.fr)}</div>`).join("")}</details>
    <details><summary>Your answer in 4 steps</summary>${list(section.method, "ol")}</details>`;
}

/* ---------- sources (read / listen) ---------- */
function sourceHTML(source, reveal) {
  if (source.id) {
    return `<article class="source audio-source"><p class="eyebrow">🎧 ${escape(source.type || "Voicemail")}</p><h4>${escape(source.title)}</h4>
      <div class="player"><button class="voice-btn" data-voice="src-${source.id}" data-say="${escape(source.transcript)}" data-rate=".9">▶ Play the message</button><span class="muted small">Browser voice · replay as needed</span></div>
      <details class="transcript" ${reveal ? "open" : ""}><summary>Show transcript</summary><p class="script">${escape(source.transcript)}</p></details></article>`;
  }
  const table = source.table ? `<div class="table-wrap"><table><thead><tr>${source.table.heads.map(c => `<th scope="col">${escape(c)}</th>`).join("")}</tr></thead>
    <tbody>${source.table.rows.map(row => `<tr>${row.map((c, i) => i === 0 ? `<th scope="row">${escape(c)}</th>` : `<td>${escape(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>` : "";
  return `<article class="source doc-source"><p class="eyebrow">📄 ${escape(source.type)}</p><h4>${escape(source.title)}</h4><p class="meta">${escape(source.meta)}</p>${source.paragraphs.map(p => `<p>${escape(p)}</p>`).join("")}${table}</article>`;
}

/* ---------- quizzes ---------- */
function answerFor(id, forExam) { return forExam ? state.exam?.answers[id] : state.quizzes[id]?.answer; }

function isCorrect(q, answer) {
  if (q.kind === "gap") {
    const n = v => v.trim().toLowerCase().replace(/[.!?]+$/, "").replace(/\s+/g, " ");
    return q.answers.some(v => n(v) === n(answer || ""));
  }
  if (!Array.isArray(answer) || answer.length !== q.keys.length) return false;
  if (q.kind === "multi") return q.keys.every(k => answer.includes(k));
  return q.keys.every((k, i) => k === answer[i]);
}

function answerText(q, answer) {
  if (q.kind === "gap") return answer || "No answer";
  return Array.isArray(answer) && answer.length ? answer.map(i => q.options[i]).join(" · ") : "No answer";
}

function quizHTML(q, id, forExam = false) {
  questionBank.set(id, q);
  const answer = answerFor(id, forExam);
  let controls;
  if (q.kind === "gap") {
    controls = `<input class="text-input" data-gap aria-label="Your answer" value="${escape(answer)}" autocomplete="off" spellcheck="false" placeholder="Type the missing word"> <button class="small" data-gap-check>Check</button>`;
  } else if (q.kind === "order") {
    controls = orderHTML(q, answer || []);
  } else {
    controls = `${q.kind === "multi" ? `<p class="qhint">Select ${q.keys.length} answers (QCM).</p>` : ""}
      ${seeded(id, q.options.length).map(j => `<label class="option"><input type="${q.kind === "single" ? "radio" : "checkbox"}" name="${id}" value="${j}" ${answer?.includes(j) ? "checked" : ""}><span>${escape(q.options[j])}</span></label>`).join("")}`;
  }
  const remembered = !forExam && state.quizzes[id]?.checked;
  const fb = remembered ? feedbackFor(q, answer) : ["", ""];
  return `<fieldset class="quiz" data-quiz="${id}" data-exam="${forExam}"><legend>${escape(q.prompt)}</legend><div class="quiz-controls">${controls}</div>
    ${forExam ? "" : `<div class="quiz-foot"><button class="link" data-hint>Hint</button><button class="link" data-answer>Show answer</button></div>
    <div class="feedback ${fb[0]}" role="status" ${remembered ? "" : "hidden"}>${escape(fb[1])}</div>`}</fieldset>`;
}

function orderHTML(q, answer) {
  return `<p class="qhint">Tap the tiles in order. Tap a tile again to remove it.</p>
    <div class="tiles order-line">${answer.length ? answer.map(i => `<button class="tile" data-remove-tile="${i}">${escape(q.options[i])}</button>`).join("") : "<span class='muted'>Your sentence appears here.</span>"}</div>
    <div class="tiles">${q.options.map((o, i) => answer.includes(i) ? "" : `<button class="tile" data-tile="${i}">${escape(o)}</button>`).join("")}</div>`;
}

function feedbackFor(q, answer) {
  if (q.kind === "multi" && answer.length !== q.keys.length) return ["", `Choose ${q.keys.length} answers.`];
  if (q.kind === "order" && answer.length !== q.options.length) return ["", "Keep going — add all the tiles."];
  if (q.kind === "gap" && !answer.trim()) return ["", "Type an answer first."];
  return isCorrect(q, answer) ? ["correct", `✓ Correct! ${q.why}`] : ["incorrect", "✗ Not quite. Try again — open the hint if you need help."];
}

function showFeedback(fs, cls, msg) {
  const box = fs.querySelector(".feedback");
  if (!box) return;
  box.className = "feedback" + (cls ? " " + cls : "");
  box.textContent = msg;
  box.hidden = false;
}

function markQuiz(fs, answer) {
  const id = fs.dataset.quiz;
  if (fs.dataset.exam === "true") state.exam.answers[id] = answer;
  else {
    const q = questionBank.get(id);
    const checked = q.kind === "gap" ? Boolean(answer.trim()) : q.kind === "order" ? answer.length === q.options.length : answer.length === q.keys.length;
    state.quizzes[id] = { answer, checked };
    showFeedback(fs, ...feedbackFor(q, answer));
  }
  persist();
}

/* ---------- notes, models, recording ---------- */
function noteHTML(id, value, label, placeholder = "", examAnswer = false) {
  return `<div class="note"><label class="field-label" for="${id}">${escape(label)}</label>
    <textarea class="write" id="${id}" ${examAnswer ? "data-exam-answer" : "data-draft"} placeholder="${escape(placeholder)}" ${examAnswer ? 'spellcheck="false" autocorrect="off" autocomplete="off"' : ""}>${escape(value)}</textarea>
    <p class="print-value">${escape(value)}</p><p class="word-counter"><span data-word-count>${wordCount(value || "")}</span> words</p></div>`;
}

function modelHTML(d) {
  return `<details class="model"><summary>Model answer · clear (A2+/B1)</summary><p>${escape(d.clear)}</p><button class="voice-btn small" data-voice="m-${escape(d.clear.slice(0, 12))}" data-say="${escape(d.clear.replace(/^Subject:[^\n]*\n+/, ""))}">▶ Listen</button></details>
    <details class="model"><summary>Model answer · richer (B1+)</summary><p>${escape(d.stretch)}</p></details>`;
}

function recordingHTML(id) {
  const url = recordings.get(id);
  return `<div class="recording" data-recording="${id}"><div class="button-row"><button class="rec-btn" data-record>● Record</button><button class="small" data-stop-rec hidden>■ Stop</button>
    <a class="small link" data-download-recording ${url ? `href="${url}" download="Marine_${id}.${recordingExtensions.get(id)}"` : "hidden"}>Download</a></div>
    <p class="muted small" data-record-status>${url ? "Recording ready — listen back and compare with the model." : "Your recording stays on this device until you close the page."}</p>
    <audio controls ${url ? `src="${url}"` : "hidden"}></audio></div>`;
}

/* =================== PHRASE BANK =================== */
function gapParts(line) {
  const m = String(line).match(/^(.*?)([A-Za-zÀ-ÿ0-9’']+(?:[ -][A-Za-zÀ-ÿ0-9’']+){0,1})([.!?]*)$/);
  return m ? { prefix: m[1], answer: m[2], suffix: m[3] } : { prefix: line, answer: "", suffix: "" };
}

function phrasesHTML() {
  return `<section class="card phrases-head"><p class="eyebrow">Reference · use any time</p><h2>Phrase bank & phone practice</h2>
    <p class="aim">Natural English for calls and emails at work. Choose a family of phrases, or practise a short conversation.</p>
    <div class="tabs" role="tablist"><button role="tab" data-ptab="bank" aria-selected="${phraseTab === "bank"}">💬 Phrase bank</button><button role="tab" data-ptab="dialogues" aria-selected="${phraseTab === "dialogues"}">☎️ Phone & email practice</button></div></section>
    <section class="card" id="phrase-panel">${phraseTab === "bank" ? bankHTML() : dialogueHTML()}</section>`;
}

function bankHTML() {
  const g = COMMUNICATION_TOOLKIT[toolkitCategory];
  return `<div class="chips" role="group" aria-label="Phrase families">${COMMUNICATION_TOOLKIT.map((c, i) => `<button class="chip" data-toolkit-category="${i}" aria-pressed="${i === toolkitCategory}">${escape(c.name)}</button>`).join("")}</div>
    <div id="bank-body"><h3>${escape(g.name)}</h3>${french(g.fr)}
    <div class="pattern-card"><p><strong>When:</strong> ${escape(g.tip)}</p><p class="pattern">${escape(g.grammar)}</p></div>
    <div class="phrase-grid">${g.phrases.map((p, i) => {
      const gp = gapParts(p[0]);
      return `<article class="phrase"><small>${escape(p[2])}</small><p class="say">${escape(p[0])}</p>${french(p[1])}
        <div class="button-row"><button class="voice-btn small" data-voice="tk-${toolkitCategory}-${i}" data-say="${escape(p[0])}">▶ Listen</button></div>
        <details class="memory"><summary>🧠 Memory challenge</summary><div class="phrase-gap">${escape(gp.prefix)}<input data-phrase-gap data-correct="${escape(gp.answer)}" aria-label="Complete the phrase" autocomplete="off" spellcheck="false" placeholder="…">${escape(gp.suffix)}</div>
        <p class="gap-fb muted small" aria-live="polite">Type the missing words.</p><button class="link" data-reveal-gap="${escape(gp.answer)}">Show answer</button></details></article>`;
    }).join("")}</div>
    <div class="step-nav"><span></span><button class="primary" data-toolkit-category="${(toolkitCategory + 1) % COMMUNICATION_TOOLKIT.length}">Next family →</button></div></div>`;
}

function dialogueHTML() {
  const sc = CONVERSATION_PRACTICE[toolkitScenario];
  const right = sc.steps.filter((s, j) => toolkitChoices[`${toolkitScenario}:${j}`] === s[2]).length;
  return `<div class="chips" role="group" aria-label="Conversations">${CONVERSATION_PRACTICE.map((c, i) => `<button class="chip" data-toolkit-scenario="${i}" aria-pressed="${i === toolkitScenario}">${i + 1}. ${escape(c.title)}</button>`).join("")}</div>
    <div id="dialogue-body"><h3>${escape(sc.title)}</h3><p class="situation">📞 ${escape(sc.role)}</p><p class="muted small" id="dlg-score">${right} / ${sc.steps.length} correct</p>
    <div class="chat">${sc.steps.map((st, j) => {
      const chosen = toolkitChoices[`${toolkitScenario}:${j}`];
      return `<div class="turn" data-turn="${j}"><p class="turn-label">${j + 1}. ${escape(st[0])}</p><div class="turn-choices">${seeded(`dlg-${toolkitScenario}-${j}`, st[1].length).map(k =>
        `<button class="choice ${chosen === k ? (k === st[2] ? "ok" : "no") : ""}" data-toolkit-choice="${toolkitScenario}:${j}:${k}" aria-pressed="${chosen === k}">${escape(st[1][k])}</button>`).join("")}</div>
        <p class="turn-fb ${chosen === undefined ? "" : chosen === st[2] ? "ok" : "no"}" ${chosen === undefined ? "hidden" : ""}>${chosen === undefined ? "" : (chosen === st[2] ? "✓ Yes! " : "✗ Not quite. ") + escape(st[3])}</p></div>`;
    }).join("")}</div>
    <details class="model"><summary>See the full conversation</summary><p class="script">${escape(sc.model)}</p></details>
    ${noteHTML(`dialogue-${toolkitScenario}`, state.drafts[`dialogue-${toolkitScenario}`], "Your turn: write or say your own version", "Use at least three phrases from the bank.")}
    ${recordingHTML(`dialogue-${toolkitScenario}`)}
    <div class="step-nav"><span></span><button class="primary" data-toolkit-scenario="${(toolkitScenario + 1) % CONVERSATION_PRACTICE.length}">Next conversation →</button></div></div>`;
}

/* =================== TIMED MOCK (LILATE-style) =================== */
function examStartHTML() {
  return `<section class="card exam-intro"><p class="eyebrow">Unofficial practice · LILATE IA format</p><h2 id="exam-heading" tabindex="-1">Timed mock test</h2>
    <div class="format-grid">${sections.map((s, i) => `<div class="fmt"><span class="fmt-n">${i + 1}</span><strong>${escape(s.fr)}</strong><small>${escape(s.title)}</small></div>`).join("")}</div>
    <ul class="rules-list"><li>⏱ 4 parts · about 7 minutes each · 16 questions</li><li>🔘 Single choice (QCU), multiple choice (QCM), then open questions</li><li>🎙 Speaking answers are recorded; ✍️ writing answers are typed</li><li>⏭ Each question has its own timer — when it reaches zero, the next question opens</li><li>🚫 In the real test: no notes, no translator, camera on</li></ul>
    <div class="button-row"><button class="primary big" data-begin-exam>${state.exam?.completed ? "Start a new attempt" : "Start the mock test"}</button>${state.exam?.completed ? '<button class="ghost" data-goto="review">Review last attempt</button>' : ""}</div>
    <p class="muted small">Practice simulation with fictional cases — not an official score. <a href="${officialGuide}" target="_blank" rel="noopener noreferrer">Official LILATE IA guide</a></p></section>`;
}

function beginExam() {
  if (state.exam?.completed && !window.confirm("Replace the results from your previous mock?")) return;
  examQuestions.forEach(q => clearRecording(q.id));
  state.exam = { active: true, completed: false, position: 0, deadline: Date.now() + examQuestions[0].seconds * 1000, answers: {}, expired: {}, spoken: {} };
  persist(); render(); window.scrollTo(0, 0);
}

function examTaskHTML() {
  const q = examQuestions[state.exam.position];
  const objective = objectiveKinds.includes(q.kind);
  const kind = ({ single: "QCU · one answer", multi: "QCM · several answers", oral: "Open question · speak", written: "Open question · write" })[q.kind];
  return `<div class="exam-frame"><header class="exam-bar"><div><p class="eyebrow">Partie ${q.section + 1} / 4 · ${escape(sections[q.section].fr)}</p><h2 id="exam-heading" tabindex="-1">Question ${state.exam.position + 1} <small>/ ${examQuestions.length}</small></h2></div>
      <div class="ring" id="exam-ring" style="--p:1"><span id="exam-timer" role="timer">–:–</span></div></header>
    <div class="exam-progress"><span style="width:${(state.exam.position / examQuestions.length) * 100}%"></span></div>
    <div class="exam-grid">${sourceHTML(q.source, false).replace('<details class="transcript" ', '<details class="transcript" hidden ')}
      <section class="exam-task"><p class="pill">${kind}</p>${objective ? quizHTML(q, q.id, true) : `<p class="task">${escape(q.prompt)}</p>${q.kind === "oral" ? recordingHTML(q.id) : noteHTML(q.id, state.exam.answers[q.id], "Your answer", "", true)}`}</section></div>
    <footer class="exam-foot"><button class="ghost danger" data-exit-exam>End test</button><button class="primary" data-next-exam>${state.exam.position === examQuestions.length - 1 ? "Submit and finish" : "Validate →"}</button></footer></div>`;
}

function tick() {
  if (!state.exam?.active || mode !== "exam") return;
  const q = examQuestions[state.exam.position];
  const remaining = Math.max(0, Math.ceil((state.exam.deadline - Date.now()) / 1000));
  const display = document.querySelector("#exam-timer");
  const ring = document.querySelector("#exam-ring");
  if (display) display.textContent = `${Math.floor(remaining / 60)}:${String(remaining % 60).padStart(2, "0")}`;
  if (ring) { ring.style.setProperty("--p", remaining / q.seconds); ring.classList.toggle("urgent", remaining <= 15); }
  if (remaining === 0) advanceExam(true);
}

function advanceExam(expired) {
  if (!state.exam?.active) return;
  const cur = examQuestions[state.exam.position];
  if (expired) state.exam.expired[cur.id] = true;
  if (currentRecorder?.id === cur.id) stopRecording();
  state.exam.position += 1;
  if (state.exam.position === examQuestions.length) return finishExam(false);
  state.exam.deadline = Date.now() + examQuestions[state.exam.position].seconds * 1000;
  persist(); render(); window.scrollTo(0, 0);
  if (expired) inform("Time’s up — your answer was saved. Next question.");
}

function finishExam(early) {
  if (currentRecorder) stopRecording();
  Object.assign(state.exam, { active: false, completed: true, endedEarly: early, deadline: null });
  persist(); mode = "review"; render(); window.scrollTo(0, 0);
}

/* =================== REVIEW =================== */
function guidedResults() {
  return sections.map((s, index) => {
    const entries = [...s.phrases.slice(0, 3).map((p, i) => [`p-${index}-${i}`, p.exercise]), ...s.cases.flatMap(c => c.questions.map((q, j) => [`${c.id}-q${j}`, q]))];
    const att = entries.filter(([id]) => state.quizzes[id]?.checked);
    return { done: s.cases.filter(c => state.done[c.id]).length, correct: att.filter(([id, q]) => isCorrect(q, state.quizzes[id].answer)).length, attempted: att.length };
  });
}
const objectiveExamScore = () => examQuestions.filter(q => objectiveKinds.includes(q.kind) && isCorrect(q, state.exam?.answers[q.id])).length;

function reviewHTML() {
  const res = guidedResults();
  return `<section class="card"><p class="eyebrow">Your progress</p><h2 id="review-heading" tabindex="-1">My review</h2>
    <div class="summary-grid"><article class="sum"><span>${STOPS[0].icon}</span><h4>Present yourself</h4><strong>${"★".repeat(stopStars(0))}<span class="dim">${"★".repeat(3 - stopStars(0))}</span></strong></article>
    ${res.map((r, i) => `<article class="sum"><span>${STOPS[i + 1].icon}</span><h4>${escape(sections[i].title)}</h4><strong>${"★".repeat(r.done)}<span class="dim">${"★".repeat(3 - r.done)}</span></strong><p>${r.correct} / ${r.attempted} questions correct</p></article>`).join("")}</div>
    <div class="button-row"><button class="ghost" data-print>Print / Save as PDF</button></div></section>
    <section class="card"><h3>Timed mock review</h3>${examReviewHTML()}</section>
    <section class="card"><h3>Lesson record</h3>${noteHTML("studyNotes", state.studyNotes, "Lesson notes", "What went well? What will I practise next?")}
      <label class="field-label" for="lessonUrl">Lesson link</label><input class="text-input" type="url" id="lessonUrl" placeholder="https://…" value="${escape(state.lessonUrl)}">
      <div class="button-row"><button class="primary" data-copy-row>Copy tracking row</button><button class="ghost" data-csv>Download tracking CSV</button></div></section>
    ${evaluationHTML()}`;
}

function examReviewHTML() {
  if (!state.exam?.completed) return '<p class="muted">Complete the timed mock to see your answers here.</p>';
  return `<p><strong>${objectiveExamScore()} / 8</strong> choice questions correct. Compare your speaking and writing with the models.</p>
    ${sections.map((s, i) => `<details class="review-part"><summary>Partie ${i + 1} · ${escape(s.fr)}</summary>${sourceHTML(exam[i].source, true)}${examQuestions.filter(q => q.section === i).map(reviewAnswerHTML).join("")}</details>`).join("")}`;
}

function reviewAnswerHTML(q) {
  const r = state.exam.answers[q.id];
  const late = state.exam.expired[q.id] ? " · time expired" : "";
  if (objectiveKinds.includes(q.kind)) {
    const ok = isCorrect(q, r);
    return `<article class="rev ${ok ? "ok" : "no"}"><h4>${escape(q.prompt)}</h4><p><strong>${ok ? "✓ Correct" : r?.length ? "✗ To review" : "Unanswered"}</strong>${late}</p>
      <p>Your answer · ${escape(answerText(q, r))}</p><p>Answer · ${escape(answerText(q, q.keys))}</p><p class="muted">${escape(q.why)}</p></article>`;
  }
  const url = recordings.get(q.id);
  return `<article class="rev"><h4>${q.kind === "oral" ? "🎙 Speaking" : "✍️ Writing"}${late}</h4><p>${escape(q.prompt)}</p>
    ${q.kind === "oral" ? (url ? `<audio controls src="${url}"></audio>` : `<p class="muted">${state.exam.spoken[q.id] ? "Recorded (playback available until the page is reloaded)." : "No recording saved."}</p>`) : `<p class="review-answer">${escape(r?.trim() || "No written answer saved.")}</p>`}
    <p><strong>Listen or look for:</strong></p>${list(q.checklist)}${modelHTML(q)}</article>`;
}

/* Qualiopi evaluation block */
const EVAL_ITEMS = ["The lesson matched my needs", "The activities were clear", "I feel more ready for the LILATE test"];
function evaluationHTML() {
  const e = state.evaluation;
  return `<section class="card eval"><p class="eyebrow">Qualiopi · Lesson evaluation</p><h3>Your feedback</h3>
    ${EVAL_ITEMS.map((it, i) => `<div class="eval-row"><span>${escape(it)}</span><div class="rate" role="group" aria-label="${escape(it)}">${[1, 2, 3, 4, 5].map(n => `<button data-rate="${i}:${n}" aria-pressed="${e[i] === n}" aria-label="${n} out of 5">${n <= (e[i] || 0) ? "★" : "☆"}</button>`).join("")}</div></div>`).join("")}
    ${noteHTML("evalComment", e.comment || "", "Comments (optional)", "What helped? What would you like more of?")}
    <div class="button-row"><button class="primary" data-copy-eval>Copy my feedback for Tisha</button></div></section>`;
}

function trackingRows() {
  const res = guidedResults();
  return [["Séance", "Contenu", "Modalités", "Résultats", "Compétences", "Notes", "Lien"],
    ["Marine · LILATE IA Practice Studio", "Se présenter · Accueil · Transcription · Transmission · Exploitation (assurance collective)", "QCU, QCM, ordre des mots, oral enregistré, écrit",
      `Présentation ${stopStars(0)}/3 · ` + res.map((r, i) => `P${i + 1} ${r.done}/3 missions, ${r.correct}/${r.attempted} corrects`).join(" · ") + (state.exam?.completed ? ` · Mock ${objectiveExamScore()}/8` : ""),
      "Compréhension orale/écrite · expression orale/écrite", state.studyNotes, state.lessonUrl]];
}
const cell = v => { const c = String(v ?? "").replace(/[\r\n\t]+/g, " ").trim(); return /^[=+\-@]/.test(c) ? "'" + c : c; };
async function copyText(text, ok) {
  try { await navigator.clipboard.writeText(text); inform(ok, "good"); }
  catch {
    const t = document.createElement("textarea"); t.value = text; document.body.append(t); t.select();
    const done = document.execCommand("copy"); t.remove();
    inform(done ? ok : "Copy unavailable in this browser.", done ? "good" : "");
  }
}
function saveCSV() {
  const csv = trackingRows().map(r => r.map(v => '"' + cell(v).replaceAll('"', '""') + '"').join(",")).join("\r\n");
  const url = URL.createObjectURL(new Blob(["﻿", csv], { type: "text/csv;charset=utf-8" }));
  const a = Object.assign(document.createElement("a"), { href: url, download: "Marine_LILATE_Lesson_Record.csv" });
  document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/* =================== AUDIO =================== */
function clearRecording(id) {
  if (recordings.has(id)) URL.revokeObjectURL(recordings.get(id));
  recordings.delete(id); recordingExtensions.delete(id);
}
function refreshRecording(id) {
  const box = document.querySelector(`[data-recording="${id}"]`);
  if (box) { const t = document.createElement("template"); t.innerHTML = recordingHTML(id); box.replaceWith(t.content); }
}
async function startRecording(button) {
  const box = button.closest("[data-recording]");
  const id = box.dataset.recording;
  if (currentRecorder || busyRecording) return inform("Finish the recording in progress first.");
  const status = box.querySelector("[data-record-status]");
  if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) { status.textContent = "Recording isn’t available in this browser. Practise aloud instead."; return; }
  busyRecording = true; button.disabled = true; status.textContent = "Waiting for microphone permission…";
  let stream; const attempt = state.exam;
  try {
    stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    if (!box.isConnected) { stream.getTracks().forEach(t => t.stop()); return; }
    haltPlayback();
    const rec = new MediaRecorder(stream); const chunks = [];
    rec.addEventListener("dataavailable", e => { if (e.data.size) chunks.push(e.data); });
    rec.addEventListener("stop", () => {
      stream.getTracks().forEach(t => t.stop());
      if (currentRecorder?.recorder === rec) currentRecorder = null;
      if (!chunks.length) return refreshRecording(id);
      const mime = rec.mimeType || chunks[0].type || "audio/webm";
      clearRecording(id);
      recordings.set(id, URL.createObjectURL(new Blob(chunks, { type: mime })));
      recordingExtensions.set(id, mime.includes("mp4") ? "m4a" : mime.includes("ogg") ? "ogg" : "webm");
      if (id.startsWith("exam-") && attempt) { attempt.spoken[id] = true; persist(); }
      refreshRecording(id);
    });
    rec.start();
    currentRecorder = { id, recorder: rec, stream };
    box.querySelector("[data-stop-rec]").hidden = false;
    box.classList.add("live");
    status.textContent = "● Recording… press Stop when you finish.";
  } catch {
    stream?.getTracks().forEach(t => t.stop());
    status.textContent = "Microphone unavailable. Check browser permissions and try again.";
    button.disabled = false;
  } finally { busyRecording = false; }
}
function stopRecording() {
  if (!currentRecorder) return;
  const { recorder, stream } = currentRecorder;
  if (recorder.state !== "inactive") recorder.stop(); else stream.getTracks().forEach(t => t.stop());
}

function pickVoice() {
  const voices = window.speechSynthesis.getVoices();
  const want = state.accent.toLowerCase();
  const en = voices.filter(v => v.lang.replace("_", "-").toLowerCase().startsWith("en"));
  const exact = en.filter(v => v.lang.replace("_", "-").toLowerCase() === want);
  const nice = v => /natural|enhanced|premium|neural|online|google|samantha|daniel|serena|ava|allison/i.test(v.name);
  return exact.find(nice) || exact[0] || en.find(nice) || en[0] || null;
}
function playPhrase(button) {
  if (!("speechSynthesis" in window) || !window.SpeechSynthesisUtterance) return inform("Audio isn’t available here — read the text aloud instead.");
  const id = button.dataset.voice;
  const wasPlaying = activeSpeech === id;
  haltPlayback();
  if (wasPlaying) return;
  const voice = pickVoice();
  if (!voice) {
    const tr = button.closest(".source")?.querySelector(".transcript");
    if (tr) { tr.hidden = false; tr.open = true; }
    return inform("No English voice on this device — the transcript is shown instead.");
  }
  const u = new SpeechSynthesisUtterance(button.dataset.say);
  u.voice = voice; u.lang = voice.lang; u.rate = Number(button.dataset.rate || .95);
  activeSpeech = id; button.classList.add("playing");
  const end = () => { if (activeSpeech === id) activeSpeech = null; button.classList.remove("playing"); };
  u.onend = end; u.onerror = end;
  window.speechSynthesis.speak(u);
}
if ("speechSynthesis" in window) window.speechSynthesis.getVoices();

/* =================== NAVIGATION =================== */
function selectMode(next) {
  if (state.exam?.active || next === mode) return;
  if (currentRecorder) stopRecording();
  mode = next; render(); window.scrollTo({ top: 0, behavior: "smooth" });
}
function goStop(i) {
  if (currentRecorder) stopRecording();
  mode = "path"; state.stop = i; persist(); render(); bringIntoView("stage");
}
function goStep(n) {
  if (currentRecorder) stopRecording();
  haltPlayback();
  const max = 3;
  state.step[state.stop] = Math.max(0, Math.min(max, n));
  persist();
  document.querySelector("#stage").innerHTML = stageHTML();
  bringIntoView("stage");
}
function celebrate() {
  const burst = document.createElement("div");
  burst.className = "burst"; burst.setAttribute("aria-hidden", "true");
  burst.innerHTML = Array.from({ length: 14 }, (_, i) => `<span style="--a:${i * 25.7}deg">★</span>`).join("");
  document.body.append(burst); setTimeout(() => burst.remove(), 1100);
}

/* =================== EVENTS =================== */
document.querySelector("#mode-nav").addEventListener("click", e => { const b = e.target.closest("[data-mode]"); if (b) selectMode(b.dataset.mode); });
document.querySelector("#french-toggle").addEventListener("click", e => {
  state.french = !state.french; document.body.classList.toggle("show-fr", state.french);
  e.currentTarget.setAttribute("aria-pressed", String(state.french)); persist();
});
document.querySelector("#accent").addEventListener("change", e => { state.accent = e.target.value; haltPlayback(); persist(); });
document.querySelector("#about-button").addEventListener("click", () => { if (!state.exam?.active) modal.showModal(); });
document.querySelector("#dismiss").addEventListener("click", () => modal.close());
document.querySelector("#start-guided").addEventListener("click", () => { modal.close(); goStop(state.stop); });

main.addEventListener("play", e => { haltPlayback(); main.querySelectorAll("audio").forEach(p => { if (p !== e.target) p.pause(); }); }, true);

main.addEventListener("change", e => {
  const c = e.target;
  if (c.hasAttribute("data-self-check")) { state.checks[c.dataset.selfCheck] = c.checked; persist(); }
  else if (c.hasAttribute("data-intro-said")) { state.intro.said = c.checked; persist(); refreshStars(); if (c.checked) { celebrate(); inform("⭐ Great — you said your introduction aloud!", "good"); } }
  else if (c.hasAttribute("data-follow")) { state.intro.follow[c.dataset.follow] = c.checked; persist(); refreshStars(); }
  else if (c.matches(".option input")) {
    const fs = c.closest("[data-quiz]");
    markQuiz(fs, Array.from(fs.querySelectorAll("input:checked"), o => Number(o.value)));
  }
});

main.addEventListener("input", e => {
  const f = e.target;
  if (f.matches("textarea")) {
    f.parentElement.querySelector("[data-word-count]").textContent = wordCount(f.value);
    f.parentElement.querySelector(".print-value").textContent = f.value;
    if (f.hasAttribute("data-exam-answer")) state.exam.answers[f.id] = f.value;
    else if (f.id === "studyNotes") state.studyNotes = f.value;
    else if (f.id === "evalComment") state.evaluation.comment = f.value;
    else state.drafts[f.id] = f.value;
    persist();
  } else if (f.matches("[data-phrase-gap]")) {
    const norm = v => v.toLowerCase().replace(/[^a-z0-9]/g, "");
    const fb = f.closest("details").querySelector(".gap-fb");
    const ok = norm(f.value) === norm(f.dataset.correct);
    fb.textContent = !f.value.trim() ? "Type the missing words." : ok ? "✓ Correct! Now say the whole sentence aloud." : "Not yet — keep trying.";
    fb.className = "gap-fb small " + (ok ? "ok" : "muted");
  } else if (f.id === "lessonUrl") { state.lessonUrl = f.value; persist(); }
});

main.addEventListener("keydown", e => {
  if (e.key === "Enter" && e.target.matches("[data-gap]")) { e.preventDefault(); markQuiz(e.target.closest("[data-quiz]"), e.target.value); }
});

main.addEventListener("click", e => {
  const b = e.target.closest("button, a[data-goto]");
  if (!b) return;
  const a = b.dataset;

  /* path */
  if ("stop" in a) return goStop(Number(a.stop));
  if ("step" in a) return goStep(Number(a.step));
  if ("toolbox" in a) {
    const box = document.querySelector("#toolbox");
    box.hidden = !box.hidden;
    document.querySelectorAll("[data-toolbox]").forEach(t => t.setAttribute("aria-expanded", String(!box.hidden)));
    if (!box.hidden) bringIntoView("toolbox");
    return;
  }
  if ("pick" in a) {
    const [slot, opt] = a.pick.split(":").map(Number);
    state.intro.picks[slot] = opt; persist();
    b.closest(".slot").querySelectorAll("[data-pick]").forEach(x => x.setAttribute("aria-pressed", String(x === b)));
    const tmp = document.createElement("div"); tmp.innerHTML = introStepHTML();
    document.querySelector("#built").replaceWith(tmp.querySelector("#built"));
    refreshStars();
    return;
  }
  if ("copyIntro" in a) {
    const text = INTRO_STOP.slots.map((s, k) => state.intro.picks[k] !== undefined ? s.options[state.intro.picks[k]][0] : "").filter(Boolean).join(" ");
    state.drafts["intro-draft"] = text; persist(); inform("Copied into your notes for step 3.", "good"); return;
  }
  if ("mission" in a) {
    state.mission[state.stop] = Number(a.mission); persist();
    b.parentElement.querySelectorAll("[data-mission]").forEach(x => x.setAttribute("aria-pressed", String(x === b)));
    haltPlayback();
    patch("#mission-detail", missionDetailHTML(sections[state.stop - 1].cases[state.mission[state.stop]]));
    return;
  }
  if ("answerMode" in a) {
    const item = sections[state.stop - 1].cases[state.mission[state.stop]];
    if (currentRecorder) stopRecording();
    state.answerMode[item.id] = a.answerMode; persist();
    patch("#step-body", partStepHTML());
    return;
  }
  if ("done" in a) {
    state.done[a.done] = !state.done[a.done]; persist();
    b.textContent = state.done[a.done] ? "⭐ Mission complete · undo" : "⭐ Mission complete!";
    b.className = (state.done[a.done] ? "ghost" : "primary") + " big";
    refreshStars();
    if (state.done[a.done]) {
      celebrate();
      const section = sections[state.stop - 1];
      const next = section.cases.findIndex(c => !state.done[c.id]);
      if (next >= 0) {
        inform("⭐ Mission complete! Next mission ready.", "good");
        state.mission[state.stop] = next; state.step[state.stop] = 1; persist();
        setTimeout(() => goStep(1), 900);
      } else inform(state.stop < 4 ? "🎉 Part complete — 3 stars! Move on when you’re ready." : "🎉 All four parts done — time for the mock test!", "good");
    }
    return;
  }

  /* phrase bank — update only the panel, never jump */
  if ("ptab" in a) { phraseTab = a.ptab; document.querySelectorAll("[data-ptab]").forEach(t => t.setAttribute("aria-selected", String(t === b))); patch("#phrase-panel", phraseTab === "bank" ? bankHTML() : dialogueHTML()); return; }
  if ("toolkitCategory" in a) {
    toolkitCategory = Number(a.toolkitCategory); haltPlayback();
    const fromBottom = !b.classList.contains("chip");
    patch("#phrase-panel", bankHTML());
    if (fromBottom) bringIntoView("phrase-panel");
    return;
  }
  if ("toolkitScenario" in a) {
    toolkitScenario = Number(a.toolkitScenario); haltPlayback();
    const fromBottom = !b.classList.contains("chip");
    patch("#phrase-panel", dialogueHTML());
    if (fromBottom) bringIntoView("phrase-panel");
    return;
  }
  if ("toolkitChoice" in a) {
    const [sc, st, ch] = a.toolkitChoice.split(":").map(Number);
    toolkitChoices[`${sc}:${st}`] = ch;
    const info = CONVERSATION_PRACTICE[sc].steps[st];
    const turn = b.closest(".turn");
    turn.querySelectorAll("[data-toolkit-choice]").forEach(x => { x.setAttribute("aria-pressed", String(x === b)); x.classList.remove("ok", "no"); });
    const ok = ch === info[2];
    b.classList.add(ok ? "ok" : "no");
    const fb = turn.querySelector(".turn-fb");
    fb.hidden = false; fb.className = "turn-fb " + (ok ? "ok" : "no");
    fb.textContent = (ok ? "✓ Yes! " : "✗ Not quite. ") + info[3];
    const right = CONVERSATION_PRACTICE[sc].steps.filter((s, j) => toolkitChoices[`${sc}:${j}`] === s[2]).length;
    document.querySelector("#dlg-score").textContent = `${right} / ${CONVERSATION_PRACTICE[sc].steps.length} correct`;
    return;
  }
  if ("revealGap" in a) { const inp = b.closest("details").querySelector("input"); inp.value = a.revealGap; inp.dispatchEvent(new Event("input", { bubbles: true })); return; }

  /* shared */
  if ("voice" in a) return playPhrase(b);
  if ("goto" in a) return selectMode(a.goto);
  if ("record" in a) return startRecording(b);
  if ("stopRec" in a) return stopRecording();
  if ("beginExam" in a) return beginExam();
  if ("nextExam" in a) return advanceExam(Date.now() >= state.exam.deadline);
  if ("exitExam" in a) { if (window.confirm("End the mock test and review your answers?")) finishExam(true); return; }
  if ("copyRow" in a) return copyText(trackingRows()[1].map(cell).join("\t"), "Tracking row copied.");
  if ("csv" in a) return saveCSV();
  if ("rate" in a) {
    const [i, n] = a.rate.split(":").map(Number); state.evaluation[i] = n; persist();
    b.parentElement.querySelectorAll("[data-rate]").forEach((x, k) => { x.textContent = k < n ? "★" : "☆"; x.setAttribute("aria-pressed", String(k + 1 === n)); });
    return;
  }
  if ("copyEval" in a) {
    const ev = state.evaluation;
    return copyText(`Marine · LILATE lesson feedback\n${EVAL_ITEMS.map((it, i) => `${it}: ${ev[i] || "-"}/5`).join("\n")}\nComments: ${ev.comment || ""}`, "Feedback copied — paste it in your message to Tisha.");
  }
  if ("print" in a) {
    const closed = [...main.querySelectorAll("details:not([open])")];
    closed.forEach(d => { d.open = true; }); window.print(); closed.forEach(d => { d.open = false; });
    return;
  }

  /* quizzes */
  const fs = b.closest("[data-quiz]");
  if (!fs) return;
  const id = fs.dataset.quiz;
  const q = questionBank.get(id);
  if ("hint" in a) showFeedback(fs, "", "💡 " + q.hint);
  if ("answer" in a) showFeedback(fs, "", `Answer · ${answerText(q, q.kind === "gap" ? q.answers[0] : q.keys)}. ${q.why}`);
  if ("gapCheck" in a) markQuiz(fs, fs.querySelector("[data-gap]").value);
  if ("tile" in a || "removeTile" in a) {
    const prev = answerFor(id, fs.dataset.exam === "true") || [];
    const ans = "tile" in a ? [...prev, Number(a.tile)] : prev.filter(t => t !== Number(a.removeTile));
    fs.querySelector(".quiz-controls").innerHTML = orderHTML(q, ans);
    markQuiz(fs, ans);
  }
});

render();
if (!state.exam?.active && !state.seenWelcome) { modal.showModal(); state.seenWelcome = true; persist(); }
