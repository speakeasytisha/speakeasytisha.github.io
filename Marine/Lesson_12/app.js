"use strict";

const { sections, exam } = LILATE_CONTENT;
const main = document.querySelector("#workspace");
const modal = document.querySelector("#welcome");
const toast = document.querySelector("#toast");
const storageKey = "marine-lilate-practice-v1";
const officialGuide = "https://help.lilate.org/fr/article/comment-se-deroule-le-test-lilate-modalite-ia-1yffq7v/";
const questionBank = new Map();
const recordings = new Map();
const examQuestions = exam.flatMap((part, s) => part.tasks.map((task, i) => ({
  ...task, id: `exam-${s}-${i}`, section: s, index: i, source: part.source
})));
const state = {
  section: 0, selected: [0, 0, 0, 0], french: false, accent: "en-US",
  categories: {}, quizzes: {}, drafts: {}, checks: {}, done: {},
  studyNotes: "", lessonUrl: "", exam: null
};
let storageAvailable = true;
try { Object.assign(state, JSON.parse(localStorage.getItem(storageKey) || "{}")); }
catch { storageAvailable = false; }
let mode = state.exam?.active ? "exam" : "toolkit";
let toolkitCategory = 0;
let toolkitScenario = 0;
const toolkitChoices = {};
let timer = null;
let toastTimer = null;
let activeMedia = null;
let activeSpeech = null;
let busyRecording = false;
let currentRecorder = null;

const escape = value => String(value ?? "").replace(/[&<>"']/g, symbol => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
})[symbol]);
const list = (items, tag = "ul") => `<${tag}>${items.map(item => `<li>${escape(item)}</li>`).join("")}</${tag}>`;
const french = text => `<p class="fr" lang="fr">${escape(text)}</p>`;
const caseCount = () => Object.values(state.done).filter(Boolean).length;
const wordCount = value => value.trim().split(/\s+/).filter(Boolean).length;
const objectiveKinds = ["single", "multi", "order", "gap"];

function persist() {
  if (!storageAvailable) return;
  try { localStorage.setItem(storageKey, JSON.stringify(state)); }
  catch {
    storageAvailable = false;
    inform("This browser can’t save progress between visits. You can still practise and export your review.");
  }
}

function inform(text) {
  clearTimeout(toastTimer);
  toast.textContent = text;
  toast.hidden = false;
  toastTimer = setTimeout(() => { toast.hidden = true; }, 4200);
}

function jump(id) {
  const target = document.getElementById(id);
  if (!target) return;
  target.scrollIntoView({ block: "start" });
  target.focus({ preventScroll: true });
}

function haltPlayback() {
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  activeSpeech = null;
  if (activeMedia) activeMedia.pause();
  activeMedia = null;
  main.querySelectorAll("audio").forEach(player => player.pause());
}

function render() {
  haltPlayback();
  clearInterval(timer);
  timer = null;
  document.body.classList.toggle("show-fr", state.french && mode !== "exam");
  document.body.classList.toggle("exam-mode", mode === "exam");
  document.body.classList.toggle("exam-live", mode === "exam" && Boolean(state.exam?.active));
  document.querySelector("#french-toggle").setAttribute("aria-pressed", String(state.french));
  document.querySelector("#accent").value = state.accent;
  document.querySelectorAll("[data-mode]").forEach(button => {
    button.setAttribute("aria-pressed", String(button.dataset.mode === mode));
    button.disabled = state.exam?.active && button.dataset.mode !== "exam";
  });
  document.querySelector("#case-progress").textContent = `${caseCount()} / 12`;
  document.querySelector("#guided-progress").value = caseCount();
  if (mode === "toolkit") main.innerHTML = toolkitHTML();
  else if (mode === "guided") main.innerHTML = guidedHTML();
  else if (mode === "review") main.innerHTML = reviewHTML();
  else {
    main.innerHTML = state.exam?.active ? examTaskHTML() : examStartHTML();
    if (state.exam?.active) {
      timer = setInterval(tick, 250);
      tick();
    }
  }
}


function gapParts(line) {
  const match = String(line).match(/^(.*?)([A-Za-zÀ-ÿ0-9]+(?:[ -][A-Za-zÀ-ÿ0-9]+){0,1})([.!?]*)$/);
  if (!match) return {prefix:line, answer:"", suffix:""};
  return {prefix:match[1],answer:match[2],suffix:match[3]};
}

function toolkitHTML() {
  const category = COMMUNICATION_TOOLKIT[toolkitCategory];
  const scenario = CONVERSATION_PRACTICE[toolkitScenario];
  const selected = Object.keys(toolkitChoices).filter(k=>toolkitChoices[k]===CONVERSATION_PRACTICE[Number(k.split(":")[0])].steps[Number(k.split(":")[1])][2]).length;
  return `<div class="toolkit-shell stack">
    <section class="card toolkit-head" id="toolkit-heading" tabindex="-1"><p class="eyebrow">Start here · Practical English before the exam</p><h2>Speak naturally, one phrase at a time</h2><p>Build your professional introduction, answer the phone and respond to everyday questions. Choose a situation, learn several useful alternatives, and test yourself before longer LILATE-style cases.</p>
    <div class="chip-row"><span class="chip">9 phrase families</span><span class="chip">${COMMUNICATION_TOOLKIT.reduce((n,g)=>n+g.phrases.length,0)} reusable phrases</span><span class="chip">6 guided conversations</span><span class="chip">${selected} / 24 dialogue turns correct</span></div>
    <div class="flow"><button data-goto="guided" class="secondary">Continue to guided exam scenarios →</button></div></section>
    <section class="card" id="intro-versions"><div class="title-row"><h3>Choose your introduction</h3></div><p>Try all three levels. These are adaptable examples based on your insurance work, not a fixed job title.</p><div class="intro-grid">
    <article class="intro-level"><span class="chip">15 seconds · simple</span><h4>A2+/B1</h4><p>“Hello, my name is Marine. I work for Swiss Life. I handle insurance contracts for companies.”</p>${french("Bonjour, je m'appelle Marine. Je travaille chez Swiss Life. Je gère les contrats d'assurance des entreprises.")}</article>
    <article class="intro-level"><span class="chip">30 seconds · professional</span><h4>B1</h4><p>“I work for Swiss Life, where I deal with group health and protection insurance for businesses. I check documents, update company records and respond to client requests.”</p>${french("Je travaille chez Swiss Life sur des assurances collectives. Je vérifie les documents, mets les dossiers à jour et réponds aux clients.")}</article>
    <article class="intro-level"><span class="chip">45 seconds · detailed</span><h4>B1+/B2</h4><p>“One of my responsibilities is to review annual insurance contributions. We receive updated employee information from accountants and check it against existing records. If there is a discrepancy, I investigate the issue, contact the relevant person and explain the next steps to the client.”</p>${french("Je révise les cotisations annuelles, vérifie les informations des salariés et recherche les éventuels écarts.")}</article></div>
    <label class="field-label" for="intro-draft">Build your own introduction: company → responsibility → example → strength</label>
    ${noteHTML("intro-draft",state.drafts["intro-draft"],"Your introduction", "I work for… My main responsibilities include… For example…")}
    ${recordingHTML("intro-draft")}
    </section>
    <section class="card" id="phrase-library"><div class="title-row"><h3>Everyday communication · phrase bank</h3></div><p>Choose a category. For each phrase, see why it works and practise saying it aloud. Use the French help toggle if needed.</p>
    <div class="toolkit-cats" role="group" aria-label="Choose phrase category">${COMMUNICATION_TOOLKIT.map((g,i)=>`<button data-toolkit-category="${i}" aria-pressed="${i===toolkitCategory}">${i+1}. ${escape(g.name)}</button>`).join("")}</div>
    <div class="toolkit-lesson"><p class="eyebrow">Phrase group ${toolkitCategory+1} / ${COMMUNICATION_TOOLKIT.length}</p><h3>${escape(category.name)}</h3>${french(category.fr)}<div class="teaching-panel"><p><strong>When and why:</strong> ${escape(category.tip)}</p><p><strong>Grammar pattern:</strong> ${escape(category.grammar)}</p></div>
    ${category.phrases.map((p,i)=>`<article class="toolkit-phrase"><div class="phrase-number">${i+1}</div><div class="phrase-body"><span class="small-purpose">${escape(p[2])}</span><p class="target-sentence">${escape(p[0])}</p>${french(p[1])}<div class="phrase-actions"><button class="compact" data-voice="toolkit-${toolkitCategory}-${i}" data-say="${escape(p[0])}">▶ Natural voice (if available)</button><details><summary>Memory challenge · complete the phrase</summary><p>Say the full phrase aloud. Then complete its ending:</p><div class="phrase-gap">${escape(gapParts(p[0]).prefix)}<input data-phrase-gap="${toolkitCategory}:${i}" data-correct="${escape(gapParts(p[0]).answer)}" aria-label="Complete the phrase" autocomplete="off" spellcheck="false" placeholder="Missing words">${escape(gapParts(p[0]).suffix)}</div><p class="phrase-gap-feedback" aria-live="polite">Type your answer for immediate feedback.</p><div class="button-row"><button class="compact" data-phrase-hint="${toolkitCategory}:${i}">Hint</button><button class="compact" data-phrase-answer="${toolkitCategory}:${i}">Show answer</button></div></details></div></div></article>`).join("")}
    <div class="flow"><button class="secondary" data-toolkit-category="${(toolkitCategory+1)%COMMUNICATION_TOOLKIT.length}">Next phrase family →</button></div></div></section>
    <section class="card" id="dialogues"><div class="title-row"><h3>Interactive phone & email conversations</h3></div><p>Play the employee’s role. Read the client situation, choose what to say and get <strong>immediate feedback</strong>. Each situation has four turns, hints and a full model.</p>
    <div class="scenario-tabs" role="group" aria-label="Select a short dialogue">${CONVERSATION_PRACTICE.map((sc,i)=>`<button data-toolkit-scenario="${i}" aria-pressed="${i===toolkitScenario}">${i+1}. ${escape(sc.title)}</button>`).join("")}</div>
    <h4 id="dialogue-heading" tabindex="-1">${escape(scenario.title)}</h4><div class="teaching-panel"><strong>Situation:</strong> ${escape(scenario.role)}</div>
    ${scenario.steps.map((step,j)=>`<div class="toolkit-turn"><h4>${j+1}. ${escape(step[0])}</h4><p class="helper">Choose the most natural, professional response.</p><div class="turn-choices">${step[1].map((option,k)=>`<button class="choice" data-toolkit-choice="${toolkitScenario}:${j}:${k}" aria-pressed="${toolkitChoices[`${toolkitScenario}:${j}`]===k}">${escape(option)}</button>`).join("")}</div><p class="toolkit-feedback" hidden aria-live="polite"></p><div class="button-row"><button class="compact" data-toolkit-hint="${toolkitScenario}:${j}">Hint</button><button class="compact" data-toolkit-answer="${toolkitScenario}:${j}">Show answer</button></div></div>`).join("")}
    <details class="model"><summary>Reveal complete conversation model</summary><p class="script-text">${escape(scenario.model)}</p></details>
    ${noteHTML(`dialogue-${toolkitScenario}`,state.drafts[`dialogue-${toolkitScenario}`],"Now write your own response or dialogue", "Use at least four expressions from the phrase bank.")}
    ${recordingHTML(`dialogue-${toolkitScenario}`)}
    <div class="flow"><button class="secondary" data-toolkit-scenario="${(toolkitScenario+1)%CONVERSATION_PRACTICE.length}">Next dialogue →</button><button class="primary" data-goto="guided">Practice longer LILATE cases →</button></div></section>
    <section class="card"><h3>Essential grammar you can reuse on calls</h3><div class="intro-grid"><article class="rule"><h4>Polite requests</h4><p><strong>Could you + base verb</strong> + detail, please?</p><p>Could you confirm the reference, please?</p><p><strong>Could I have + noun</strong>, please?</p><p>Could I have your contact number?</p><p class="helper">Do not say “Could you to confirm”.</p></article><article class="rule"><h4>Promises & future updates</h4><p><strong>I'll + base verb</strong>: I'll check the file.</p><p><strong>Once + present, I'll + verb</strong>: Once I receive the document, I'll call you.</p><p class="helper">Do not say “Once I will receive”.</p></article><article class="rule"><h4>Responsibilities</h4><p><strong>I am responsible for + -ing</strong>: I'm responsible for checking documents.</p><p><strong>My role involves + -ing</strong>: My role involves reviewing contributions.</p><p><strong>One of my tasks is to + verb</strong>: One of my tasks is to update contracts.</p></article></div></section>
  </div>`;
}

function railHTML() {
  return `<nav class="rail" aria-label="LILATE practice sections"><h2>Your four sections</h2>${sections.map((section, index) =>
    `<button data-section="${index}" ${state.section === index ? 'aria-current="step"' : ""}><span class="num">${index + 1}</span><span><strong>${section.title}</strong><small>${section.cases.filter(item => state.done[item.id]).length} / 3 cases</small></span></button>`).join("")}</nav>`;
}

function guidedHTML() {
  const index = state.section;
  const section = sections[index];
  return `<div class="layout">${railHTML()}<div class="stack">
    <section class="card section-head" id="section-heading" tabindex="-1">
      <div><div class="eyebrow">Part ${index + 1} of 4</div><h2>${section.title}</h2>${french(section.fr)}<p>${section.aim}</p>
      <nav class="flow" aria-label="Guided practice stages"><button data-jump="vocab">Vocabulary</button><button data-jump="phrases">Key phrases</button><button data-jump="grammar">Grammar</button><button data-jump="cases">Scenarios</button></nav></div>
      <button class="compact danger" data-reset-section>Reset this part</button>
    </section>
    <div class="grid-two">
      <section class="card" id="vocab" tabindex="-1"><div class="title-row"><h3>Vocabulary</h3></div>
        <label class="field-label sr-only" for="category">Vocabulary category</label>
        <select class="vocab-select" id="category"><option value="">All categories</option>
         ${[...new Set(section.words.map(word => word.category))].map(category => `<option ${state.categories[index] === category ? "selected" : ""}>${escape(category)}</option>`).join("")}
        </select>
        <div id="vocab-list" class="vocab-list">${vocabHTML()}</div>
      </section>
      <section class="card" tabindex="-1"><div class="title-row"><h3>Your response in four steps</h3></div>${list(section.method, "ol")}</section>
    </div>
    <section class="card" id="phrases" tabindex="-1"><div class="title-row"><h3>Key phrases and quick challenges</h3></div><div class="phrase-list">
       ${section.phrases.map((phrase, i) => `<article class="phrase"><div class="phrase-head"><div><h4>${escape(phrase.purpose)}</h4><strong>${escape(phrase.line)}</strong></div><button class="compact" data-voice="phrase-${index}-${i}" data-say="${escape(phrase.line)}" aria-label="Listen to ${escape(phrase.purpose)}">▶ Listen</button></div>
       ${french(phrase.fr)}<p class="helper">${escape(phrase.use)}</p><details class="mini"><summary>Try it</summary><div>${quizHTML(phrase.exercise, `p-${index}-${i}`)}</div></details></article>`).join("")}
    </div></section>
    <section class="card" id="grammar" tabindex="-1"><div class="title-row"><h3>Grammar for this task</h3></div><div class="rules">
      ${section.grammar.map(rule => `<article class="rule"><h4>${escape(rule.title)}</h4><p>${escape(rule.use)}</p><p class="pattern">${escape(rule.pattern)}</p>${list(rule.examples)}<p class="helper">${escape(rule.caution)}</p>${french(rule.fr)}</article>`).join("")}
      ${section.drills.map((question, i) => quizHTML(question, `g-${index}-${i}`)).join("")}
    </div></section>
    <section class="card" id="cases" tabindex="-1">${casesHTML(section)}</section>
  </div></div>`;
}

function vocabHTML() {
  const index = state.section;
  return sections[index].words.map((word, i) => {
    if (state.categories[index] && state.categories[index] !== word.category) return "";
    return `<details class="term"><summary>${escape(word.word)} <small class="inline-fr" lang="fr">· ${escape(word.fr)}</small></summary><p>${escape(word.meaning)}</p><p class="example">${escape(word.example)}</p>${french(word.fr)}
      <div class="button-row"><button class="compact" data-voice="word-${index}-${i}" data-say="${escape(word.word + ". " + word.example)}">▶ Listen to term and example</button></div></details>`;
  }).join("");
}

function sourceHTML(source, showTranscript) {
  if (source.id) {
    return `<article class="document"><p class="eyebrow">Client communication · written call script</p><h4>${escape(source.title)}</h4>
      <p class="helper">Read the message as if you had received this call. You can also practise reading it aloud with a partner. No synthetic audio is used.</p>
      <div class="script-text">${escape(source.transcript)}</div></article>`;
  }
  const table = source.table ? `<div class="table-wrap"><table><thead><tr>${source.table.heads.map(cell => `<th scope="col">${escape(cell)}</th>`).join("")}</tr></thead>
    <tbody>${source.table.rows.map(row => `<tr>${row.map((cell, i) => i === 0 ? `<th scope="row">${escape(cell)}</th>` : `<td>${escape(cell)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>` : "";
  return `<article class="document"><p class="eyebrow">${escape(source.type)}</p><h4>${escape(source.title)}</h4><p class="doc-meta">${escape(source.meta)}</p>${source.paragraphs.map(p => `<p>${escape(p)}</p>`).join("")}${table}</article>`;
}

function casesHTML(section) {
  const i = state.selected[state.section];
  const item = section.cases[i];
  return `<div class="title-row"><h3>Practice scenarios</h3></div>
    <div class="scenario-tabs" role="group" aria-label="Choose a practice case">
    ${section.cases.map((scenario, index) => `<button data-case="${index}" aria-pressed="${i === index}">${index + 1}. ${escape(scenario.title)}${state.done[scenario.id] ? ' <span class="done" aria-label="practised">✓</span>' : ""}</button>`).join("")}</div>
    <h3 id="case-heading" class="case-heading" tabindex="-1">${escape(item.title)}</h3>
    <div class="case-layout">${sourceHTML(item.source, true)}<aside class="task-side"><h4>Your mission</h4>${list(item.focus)}<p class="helper">${item.source.id ? "Read the scripted call once for the situation, then again for key details. Practise reading it aloud with a partner." : "Read for the situation first. Then find the details you need to act."}</p></aside></div>
    <div class="segment"><h4>Check what you understood</h4>${item.questions.map((question, j) => quizHTML(question, `${item.id}-q${j}`)).join("")}
    ${responseHTML(item.oral, `${item.id}-oral`, "oral")}
    ${responseHTML(item.written, `${item.id}-written`, "written")}</div>
    <div class="case-footer">
      <button class="${state.done[item.id] ? "secondary" : "primary"}" data-done="${item.id}" aria-pressed="${Boolean(state.done[item.id])}">${state.done[item.id] ? "✓ Practised · Undo" : "Mark case practised"}</button>
      ${i < section.cases.length - 1 ? `<button class="secondary" data-case="${i + 1}">Next scenario →</button>` :
      state.section < 3 ? `<button class="secondary" data-section="${state.section + 1}">Next section →</button>` :
      '<button class="secondary" data-goto="exam">Go to timed mock →</button>'}
    </div>`;
}

function answerFor(id, forExam) {
  return forExam ? state.exam?.answers[id] : state.quizzes[id]?.answer;
}

function isCorrect(question, answer) {
  if (question.kind === "gap") {
    const normalise = value => value.trim().toLowerCase().replace(/[.!?]+$/, "").replace(/\s+/g, " ");
    return question.answers.some(value => normalise(value) === normalise(answer || ""));
  }
  if (!Array.isArray(answer) || answer.length !== question.keys.length) return false;
  if (question.kind === "multi") return question.keys.every(key => answer.includes(key));
  return question.keys.every((key, i) => key === answer[i]);
}

function answerText(question, answer) {
  if (question.kind === "gap") return answer || "No answer";
  return Array.isArray(answer) && answer.length ? answer.map(i => question.options[i]).join(" · ") : "No answer";
}

function quizHTML(question, id, forExam = false) {
  questionBank.set(id, question);
  const answer = answerFor(id, forExam);
  let controls;
  if (question.kind === "gap") {
    controls = `<input class="text-input" data-gap aria-label="Your answer" value="${escape(answer)}" autocomplete="off" spellcheck="false" placeholder="Type the missing word"> <button class="compact" data-gap-check>Check</button>`;
  } else if (question.kind === "order") {
    controls = orderHTML(question, answer || []);
  } else {
    controls = `${question.kind === "multi" ? `<p class="helper">Select ${question.keys.length} answers.</p>` : ""}
    ${question.options.map((option, j) => `<label class="option"><input type="${question.kind === "single" ? "radio" : "checkbox"}" name="${id}" value="${j}" ${answer?.includes(j) ? "checked" : ""}><span>${escape(option)}</span></label>`).join("")}`;
  }
  const remembered = state.quizzes[id];
  const previouslyChecked = !forExam && remembered?.checked;
  const feedback = previouslyChecked ? feedbackFor(question, answer) : ["", ""];
  return `<fieldset class="quiz" data-quiz="${id}" data-exam="${forExam}"><legend>${escape(question.prompt)}</legend><div class="quiz-controls">${controls}</div>
    ${forExam ? "" : `<div class="button-row"><button class="compact" data-hint>Hint</button><button class="compact" data-answer>Show answer</button></div>
    <div class="feedback ${feedback[0]}" role="status" ${previouslyChecked ? "" : "hidden"}>${escape(feedback[1])}</div>`}</fieldset>`;
}

function orderHTML(question, answer) {
  return `<p class="helper">Tap the tiles in order. Tap a selected tile to remove it.</p>
    <div class="tiles order-line" aria-label="Your order">${answer.length ? answer.map(i => `<button class="tile" data-remove-tile="${i}">${escape(question.options[i])}</button>`).join("") : "<span class='helper'>Your sentence appears here.</span>"}</div>
    <div class="tiles" aria-label="Available tiles">${question.options.map((option, i) => answer.includes(i) ? "" : `<button class="tile" data-tile="${i}">${escape(option)}</button>`).join("")}</div>`;
}

function feedbackFor(question, answer) {
  if (question.kind === "multi" && answer.length !== question.keys.length) return ["", `Choose ${question.keys.length} options before checking.`];
  if (question.kind === "order" && answer.length !== question.options.length) return ["", "Keep going. Add all the tiles to check the sentence."];
  if (question.kind === "gap" && !answer.trim()) return ["", "Type an answer first."];
  return isCorrect(question, answer) ? ["correct", `Correct. ${question.why}`] : ["incorrect", "Try again. Open the hint if you need help."];
}

function showFeedback(fieldset, cssClass, message) {
  const box = fieldset.querySelector(".feedback");
  if (!box) return;
  box.className = "feedback" + (cssClass ? " " + cssClass : "");
  box.textContent = message;
  box.hidden = false;
}

function markQuiz(fieldset, answer) {
  const id = fieldset.dataset.quiz;
  if (fieldset.dataset.exam === "true") {
    state.exam.answers[id] = answer;
  } else {
    const question = questionBank.get(id);
    const checked = question.kind === "gap" ? Boolean(answer.trim()) :
      question.kind === "order" ? answer.length === question.options.length :
      answer.length === question.keys.length;
    state.quizzes[id] = { answer, checked };
    showFeedback(fieldset, ...feedbackFor(question, answer));
  }
  persist();
}

function noteHTML(id, value, label, placeholder = "", examAnswer = false) {
  return `<div><label class="field-label" for="${id}">${escape(label)}</label>
    <textarea class="write" id="${id}" ${examAnswer ? 'data-exam-answer' : 'data-draft'} placeholder="${escape(placeholder)}" ${examAnswer ? 'spellcheck="false" autocorrect="off" autocomplete="off"' : ""}>${escape(value)}</textarea>
    <p class="print-value">${escape(value)}</p><p class="word-counter"><span data-word-count>${wordCount(value || "")}</span> words</p></div>`;
}

function modelHTML(details) {
  return `<details class="model"><summary>Clear model · A2+/B1</summary><p>${escape(details.clear)}</p></details>
    <details class="model"><summary>More detailed model · B1+/B2</summary><p>${escape(details.stretch)}</p></details>`;
}

function recordingHTML(id) {
  const url = recordings.get(id);
  return `<div class="recording" data-recording="${id}"><div class="button-row"><button class="compact" data-record>● Record</button><button class="compact" data-stop hidden>■ Stop</button><a class="compact" data-download-recording ${url ? `href="${url}" download="${id}.${recordingExtensions.get(id)}"` : "hidden"}>Download recording</a></div>
    <p class="helper" data-record-status>${url ? "Recording ready. Listen back or download it." : "Allow microphone access when prompted. Recordings are available until you close or reload the page."}</p>
    <audio controls aria-label="Your recording" ${url ? `src="${url}"` : "hidden"}></audio></div>`;
}

function responseHTML(item, id, kind) {
  const oral = kind === "oral";
  return `<article class="response"><h4>${oral ? "Speak" : "Write"}</h4><p>${escape(item.prompt)}</p>
    <div class="response-plan"><strong>Build your response</strong>${list(item.plan, "ol")}</div>
    ${noteHTML(id, state.drafts[id], oral ? "Speaking notes" : "Your written response", oral ? "Jot down a few keywords before you speak." : "Draft your response here.")}
    ${oral ? recordingHTML(id) : ""}
    <h4>Compare after you try</h4>${modelHTML(item)}
    <div class="check-card"><strong>Check your response</strong><div class="checklist">
    ${item.checklist.map((point, i) => `<label><input type="checkbox" data-self-check="${id}:${i}" ${state.checks[`${id}:${i}`] ? "checked" : ""}><span>${escape(point)}</span></label>`).join("")}
    </div></div></article>`;
}

const recordingExtensions = new Map();

function examStartHTML() {
  return `<div class="stack exam-box"><section class="card"><p class="eyebrow">Independent practice</p><h2 id="exam-heading" tabindex="-1">Timed mock</h2>
    <p class="helper">Work through four new workplace cases. Each part has a single-choice question, a multiple-choice question, a recorded reply and a written reply.</p>
    <ul><li>Allow up to 28 minutes. Each question has its own timer and advances automatically when time runs out.</li>
    <li>Keep your microphone ready if you wish to record your own speaking answers. Read the call scripts carefully when they appear.</li>
    <li>Submit each question when ready. Review explanations, transcripts and model replies after the mock.</li></ul>
    <div class="button-row"><button class="primary" data-begin-exam>${state.exam?.completed ? "Start a new attempt" : "Start timed mock"}</button>
    ${state.exam?.completed ? '<button class="secondary" data-goto="review">Review last attempt</button>' : ""}</div>
    ${state.exam?.completed ? '<p class="helper">Starting again replaces your last mock attempt.</p>' : ""}</section>
    <section class="card"><h3>Exam format</h3><p class="helper">This unofficial mock includes reading, scripted calls, speaking and writing activities, with practice timings and fictional case files. It is not a replacement for the official live assessment.</p>
    <p><a href="${officialGuide}" target="_blank" rel="noopener noreferrer">Read the official LILATE IA guide</a></p></section></div>`;
}

function beginExam() {
  if (state.exam?.completed && !window.confirm("Replace the results from your previous mock?")) return;
  for (const question of examQuestions) clearRecording(question.id);
  state.exam = { active: true, completed: false, position: 0, deadline: Date.now() + examQuestions[0].seconds * 1000, answers: {}, expired: {}, spoken: {} };
  persist();
  render();
  jump("exam-heading");
}

function examTaskHTML() {
  const q = examQuestions[state.exam.position];
  const section = sections[q.section];
  const objective = objectiveKinds.includes(q.kind);
  const channel = ({ single: "Single choice", multi: "Multiple choice", oral: "Recorded response", written: "Written response" })[q.kind];
  return `<div class="stack exam-box"><section class="card exam-top"><div><p class="eyebrow">Part ${q.section + 1} of 4 · Question ${q.index + 1} of 4</p>
    <h2 id="exam-heading" tabindex="-1">${section.title}</h2><p class="exam-mini">${section.fr} · ${channel}</p></div><div id="exam-timer" class="timer" role="timer" aria-label="Time remaining">–:–</div>
    <progress max="16" value="${state.exam.position}" aria-label="Questions submitted"></progress></section>
    <div class="exam-steps" aria-label="Mock sections">${sections.map((part, i) => `<span class="${i === q.section ? "current" : ""}" ${i === q.section ? 'aria-current="step"' : ""}>${i + 1}. ${part.short}</span>`).join("")}</div>
    <section class="card"><div class="case-layout">${sourceHTML(q.source, false)}<aside class="task-side exam-task" aria-label="Current task"><h3>Your task</h3>
      ${objective ? quizHTML(q, q.id, true) : `<p>${escape(q.prompt)}</p>${q.kind === "oral" ? recordingHTML(q.id) : noteHTML(q.id, state.exam.answers[q.id], "Your response", "", true)}`}
    </aside></div>
    <div class="exam-actions"><button class="danger" data-exit-exam>End mock</button><button class="primary" data-next-exam>${state.exam.position === examQuestions.length - 1 ? "Submit and review" : "Submit and continue →"}</button></div></section></div>`;
}

function tick() {
  if (!state.exam?.active || mode !== "exam") return;
  const remaining = Math.max(0, Math.ceil((state.exam.deadline - Date.now()) / 1000));
  const display = document.querySelector("#exam-timer");
  if (display) {
    const formatted = `${Math.floor(remaining / 60)}:${String(remaining % 60).padStart(2, "0")}`;
    if (display.textContent !== formatted) display.textContent = formatted;
    display.classList.toggle("urgent", remaining <= 15);
  }
  if (remaining === 0) advanceExam(true);
}

function advanceExam(expired) {
  if (!state.exam?.active) return;
  const current = examQuestions[state.exam.position];
  if (expired) state.exam.expired[current.id] = true;
  if (currentRecorder?.id === current.id) stopRecording();
  state.exam.position += 1;
  if (state.exam.position === examQuestions.length) finishExam(false);
  else {
    state.exam.deadline = Date.now() + examQuestions[state.exam.position].seconds * 1000;
    persist();
    render();
    jump("exam-heading");
    if (expired) inform("Time’s up. Your response was saved and the next question is ready.");
  }
}

function finishExam(endedEarly) {
  if (currentRecorder) stopRecording();
  state.exam.active = false;
  state.exam.completed = true;
  state.exam.endedEarly = endedEarly;
  state.exam.deadline = null;
  persist();
  mode = "review";
  render();
  jump("review-heading");
}

function guidedQuestions() {
  return sections.map((section, index) => [
    ...section.phrases.map((phrase, i) => [`p-${index}-${i}`, phrase.exercise]),
    ...section.drills.map((question, i) => [`g-${index}-${i}`, question]),
    ...section.cases.flatMap(item => item.questions.map((question, j) => [`${item.id}-q${j}`, question]))
  ]);
}

function guidedResults() {
  return guidedQuestions().map((entries, index) => {
    const attempts = entries.filter(([id]) => state.quizzes[id]?.checked);
    return {
      done: sections[index].cases.filter(item => state.done[item.id]).length,
      correct: attempts.filter(([id, q]) => isCorrect(q, state.quizzes[id].answer)).length,
      attempted: attempts.length, total: entries.length
    };
  });
}

function objectiveExamScore() {
  return examQuestions.filter(q => objectiveKinds.includes(q.kind) && isCorrect(q, state.exam?.answers[q.id])).length;
}

function examReviewHTML() {
  if (!state.exam?.completed) return '<p class="helper">Complete the timed mock to see its answer review here.</p>';
  return `<p class="helper"><strong>${objectiveExamScore()} / 8</strong> choice questions correct. Compare your speaking and writing with the models and use the checklists to review your replies.</p>
    ${state.exam.endedEarly ? '<p class="helper">You ended this attempt early. Any unanswered questions are marked below.</p>' : ""}
    <div class="review-list">${sections.map((section, index) => `<details class="review-details"><summary>Part ${index + 1} · ${section.title}</summary><div class="stack">${sourceHTML(exam[index].source, true)}${examQuestions.filter(q => q.section === index).map(reviewAnswerHTML).join("")}</div></details>`).join("")}</div>`;
}

function reviewAnswerHTML(q) {
  const response = state.exam.answers[q.id];
  const marker = state.exam.expired[q.id] ? " · Time expired" : "";
  if (objectiveKinds.includes(q.kind)) {
    return `<article class="check-card"><h4>${escape(q.prompt)}</h4><p><strong>${isCorrect(q, response) ? "Correct" : response?.length ? "Review this answer" : "Unanswered"}</strong>${marker}</p>
      <p>Your answer · ${escape(answerText(q, response))}</p><p>Answer · ${escape(answerText(q, q.keys))}</p><p>${escape(q.why)}</p></article>`;
  }
  const oral = q.kind === "oral";
  const recording = recordings.get(q.id);
  return `<article class="check-card stack" data-review-record="${q.id}"><div><h4>${oral ? "Speaking" : "Writing"}${marker}</h4><p>${escape(q.prompt)}</p></div>
    ${oral ? reviewRecordingHTML(q.id, recording) : `<p class="review-answer">${escape(response?.trim() || "No written answer saved.")}</p>`}
    <div><strong>Listen or look for</strong>${list(q.checklist)}</div>${modelHTML(q)}</article>`;
}

function reviewRecordingHTML(id, url) {
  if (url) return `<div data-review-clip><audio controls src="${url}" aria-label="Your mock recording"></audio><a href="${url}" download="${id}.${recordingExtensions.get(id)}">Download recording</a></div>`;
  return `<div data-review-clip><p class="helper">${state.exam.spoken[id] ? "This response was recorded. Playback is available during the recording page session." : "No recording saved for this question."}</p></div>`;
}

function reviewHTML() {
  const results = guidedResults();
  const next = results.findIndex(result => result.done < 3);
  return `<div class="stack exam-box"><section class="card stack"><div><p class="eyebrow">Your progress</p><h2 id="review-heading" tabindex="-1">My review</h2>
    <p class="helper">${caseCount()} of 12 cases marked practised. Exercise results show your latest checked responses.</p></div>
    <div class="summary-grid">${results.map((item, i) => `<article><h4>${sections[i].title}</h4><strong>${item.done} / 3 cases</strong><p>${item.correct} / ${item.attempted || 0} correct · ${item.total} exercises</p></article>`).join("")}</div>
    <div class="button-row">${next >= 0 ? `<button class="primary" data-section="${next}">Continue ${sections[next].short.toLowerCase()} practice</button>` : ""}
    <button class="secondary" data-print>Print / Save as PDF</button></div></section>
    <section class="card stack"><h3>Timed mock review</h3>${examReviewHTML()}</section>
    <section class="card stack"><div><h3>Lesson record</h3><p class="helper">Keep a short note on your skills and copy a tab-separated row for your lesson tracker.</p></div>
    ${noteHTML("studyNotes", state.studyNotes, "Lesson notes", "What went well? What will you practise next?")}
    <div><label class="field-label" for="lessonUrl">Lesson link</label><input class="text-input" type="url" id="lessonUrl" placeholder="https://…" value="${escape(state.lessonUrl)}"></div>
    <div class="button-row"><button class="primary" data-copy-row>Copy tracking row</button><button class="secondary" data-csv>Download tracking CSV</button></div></section>
  </div>`;
}

function trackingRows() {
  const results = guidedResults();
  const unfinished = results.findIndex(result => result.done < 3);
  const attainment = caseCount() === 0 ? "Non acquis (aucun cas marqué)" : (caseCount() === 12 ? "À valider (12 cas pratiqués)" : "En cours");
  return [
    ["Séance", "Contenu", "Modalités", "Scores d’entraînement", "Compétences", "Suivi", "Prochaine étape", "Notes", "Lien"],
    ["Marine · LILATE IA Practice Studio", "Accueil, transcription, transmission, exploitation · assurance collective",
      "QCU, QCM, phrases à compléter, ordre des mots, oral et écrit",
      results.map((r, i) => `P${i + 1} ${r.correct}/${r.attempted} corrects (${r.done}/3 cas)`).join(" · ") + (state.exam?.completed ? ` · Mock ${objectiveExamScore()}/8` : ""),
      "Compréhension orale/écrite · expression orale/écrite", attainment,
      unfinished < 0 ? "Revoir les réponses orales et écrites du mock" : `Continuer : ${sections[unfinished].fr}`,
      state.studyNotes, state.lessonUrl]
  ];
}

function spreadsheetCell(value) {
  const clean = String(value).replace(/[\r\n\t]+/g, " ").trim();
  return /^[=+\-@]/.test(clean) ? "'" + clean : clean;
}

async function copyRow() {
  const row = trackingRows()[1].map(spreadsheetCell).join("\t");
  try {
    await navigator.clipboard.writeText(row);
  } catch {
    const temp = document.createElement("textarea");
    temp.value = row;
    document.body.append(temp);
    temp.select();
    const copied = document.execCommand("copy");
    temp.remove();
    if (!copied) {
      inform("Clipboard access is unavailable. Download the tracking CSV instead.");
      return;
    }
  }
  inform("Tracking row copied.");
}

function saveCSV() {
  const csv = trackingRows().map(row => row.map(value => '"' + spreadsheetCell(value).replaceAll('"', '""') + '"').join(",")).join("\r\n");
  const url = URL.createObjectURL(new Blob(["\uFEFF", csv], { type: "text/csv;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = "Marine_LILATE_Lesson_Record.csv";
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function clearRecording(id) {
  if (recordings.has(id)) URL.revokeObjectURL(recordings.get(id));
  recordings.delete(id);
  recordingExtensions.delete(id);
}

function recordingBox(id) {
  return document.querySelector(`[data-recording="${id}"]`);
}

function refreshRecording(id, detailsOpen = false) {
  const box = recordingBox(id);
  if (box) {
    const wrapper = document.createElement("template");
    wrapper.innerHTML = recordingHTML(id);
    box.replaceWith(wrapper.content);
  }
  const review = document.querySelector(`[data-review-record="${id}"] [data-review-clip]`);
  if (review) {
    review.outerHTML = reviewRecordingHTML(id, recordings.get(id));
    if (detailsOpen) document.querySelector(`[data-review-record="${id}"]`).closest("details").open = true;
  }
}

async function startRecording(button) {
  const box = button.closest("[data-recording]");
  const id = box.dataset.recording;
  if (currentRecorder || busyRecording) {
    inform("Finish the recording already in progress first.");
    return;
  }
  const status = box.querySelector("[data-record-status]");
  if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) {
    status.textContent = "Microphone recording is unavailable here. Open this page in a current browser on HTTPS or localhost. You can practise speaking aloud in the meantime.";
    return;
  }
  busyRecording = true;
  button.disabled = true;
  status.textContent = "Waiting for microphone permission…";
  let stream;
  const attempt = state.exam;
  try {
    stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    if (!box.isConnected || (id.startsWith("exam-") && (state.exam !== attempt || examQuestions[state.exam.position]?.id !== id))) {
      stream.getTracks().forEach(track => track.stop());
      return;
    }
    haltPlayback();
    const recorder = new MediaRecorder(stream);
    const chunks = [];
    recorder.addEventListener("dataavailable", event => { if (event.data.size) chunks.push(event.data); });
    recorder.addEventListener("stop", () => {
      stream.getTracks().forEach(track => track.stop());
      if (currentRecorder?.recorder === recorder) currentRecorder = null;
      if (!chunks.length || (id.startsWith("exam-") && state.exam !== attempt)) {
        refreshRecording(id);
        return;
      }
      const mime = recorder.mimeType || chunks[0].type || "audio/webm";
      const extension = mime.includes("mp4") ? "m4a" : mime.includes("ogg") ? "ogg" : "webm";
      clearRecording(id);
      recordings.set(id, URL.createObjectURL(new Blob(chunks, { type: mime })));
      recordingExtensions.set(id, extension);
      if (id.startsWith("exam-")) {
        attempt.spoken[id] = true;
        persist();
      }
      refreshRecording(id);
    });
    recorder.addEventListener("error", () => { stopRecording(); inform("Recording was interrupted. Check your microphone and try again."); });
    recorder.start();
    currentRecorder = { id, recorder, stream };
    box.querySelector("[data-stop]").hidden = false;
    status.textContent = "Recording… Select Stop when you finish.";
  } catch {
    stream?.getTracks().forEach(track => track.stop());
    status.textContent = "Microphone unavailable. Check your browser permissions or device and try again. You can still speak aloud for practice.";
    button.disabled = false;
  } finally {
    busyRecording = false;
  }
}

function stopRecording() {
  if (!currentRecorder) return;
  const { recorder, stream } = currentRecorder;
  if (recorder.state !== "inactive") recorder.stop();
  else stream.getTracks().forEach(track => track.stop());
}

function playPhrase(button) {
  const synth = window.speechSynthesis;
  if (!synth || !window.SpeechSynthesisUtterance) {
    inform("Audio is optional. Read the phrase aloud or practise with your trainer."); return;
  }
  const id = button.dataset.voice;
  const stop = activeSpeech === id;
  haltPlayback();
  if (stop) return;
  const voices = synth.getVoices();
  const matching = voices.filter(v => v.lang.replace("_", "-").toLowerCase() === state.accent.toLowerCase());
  const natural = matching.find(v => /natural|enhanced|premium|online|google/i.test(v.name));
  if (!natural) { inform("No natural-sounding voice is available in this browser. Read this phrase aloud; no robotic audio will play."); return; }
  const utterance = new SpeechSynthesisUtterance(button.dataset.say);
  utterance.voice = natural;
  utterance.lang = state.accent;
  utterance.rate = .94;
  activeSpeech = id;
  utterance.onend = () => { if (activeSpeech === id) activeSpeech = null; };
  utterance.onerror = () => { if (activeSpeech === id) activeSpeech = null; inform("Browser voice unavailable. Please practise aloud."); };
  synth.speak(utterance);
}

function selectMode(next) {
  if (state.exam?.active || next === mode) return;
  if (currentRecorder) stopRecording();
  mode = next;
  render();
  jump(({ toolkit: "toolkit-heading", guided: "section-heading", exam: "exam-heading", review: "review-heading" })[next]);
}

function selectSection(index) {
  if (currentRecorder) stopRecording();
  mode = "guided";
  state.section = index;
  persist();
  render();
  jump("section-heading");
}

function resetSection() {
  const section = sections[state.section];
  if (!window.confirm(`Reset your guided answers, notes, recordings and case progress for “${section.title}”?`)) return;
  if (currentRecorder) {
    stopRecording();
    inform("Finish the recording, then reset the section.");
    return;
  }
  const prefixes = section.cases.map(item => item.id);
  const belongs = key => prefixes.some(prefix => key.startsWith(prefix + "-"));
  guidedQuestions()[state.section].forEach(([id]) => delete state.quizzes[id]);
  Object.keys(state.drafts).filter(belongs).forEach(id => delete state.drafts[id]);
  Object.keys(state.checks).filter(belongs).forEach(id => delete state.checks[id]);
  Array.from(recordings.keys()).filter(belongs).forEach(clearRecording);
  prefixes.forEach(id => delete state.done[id]);
  persist();
  render();
  jump("section-heading");
  inform("This section has been reset.");
}

document.querySelector("#mode-nav").addEventListener("click", event => {
  const button = event.target.closest("[data-mode]");
  if (button) selectMode(button.dataset.mode);
});
document.querySelector("#french-toggle").addEventListener("click", event => {
  state.french = !state.french;
  document.body.classList.toggle("show-fr", state.french);
  event.currentTarget.setAttribute("aria-pressed", String(state.french));
  persist();
});
document.querySelector("#accent").addEventListener("change", event => {
  state.accent = event.target.value;
  haltPlayback();
  persist();
});
document.querySelector("#about-button").addEventListener("click", () => { if (!state.exam?.active) modal.showModal(); });
document.querySelector("#dismiss").addEventListener("click", () => modal.close());
document.querySelector("#start-guided").addEventListener("click", () => {
  modal.close();
  selectMode("toolkit");
  jump("toolkit-heading");
});

main.addEventListener("play", event => {
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  activeSpeech = null;
  if (activeMedia) activeMedia.pause();
  main.querySelectorAll("audio").forEach(player => { if (player !== event.target) player.pause(); });
}, true);

main.addEventListener("change", event => {
  const control = event.target;
  if (control.id === "category") {
    haltPlayback();
    state.categories[state.section] = control.value;
    document.querySelector("#vocab-list").innerHTML = vocabHTML();
    persist();
  } else if (control.hasAttribute("data-self-check")) {
    state.checks[control.dataset.selfCheck] = control.checked;
    persist();
  } else if (control.matches(".option input")) {
    const fieldset = control.closest("[data-quiz]");
    const answers = Array.from(fieldset.querySelectorAll("input:checked"), option => Number(option.value));
    markQuiz(fieldset, answers);
  }
});

main.addEventListener("input", event => {
  const field = event.target;
  if (field.matches("textarea")) {
    field.parentElement.querySelector("[data-word-count]").textContent = wordCount(field.value);
    field.parentElement.querySelector(".print-value").textContent = field.value;
    if (field.hasAttribute("data-exam-answer")) state.exam.answers[field.id] = field.value;
    else if (field.id === "studyNotes") state.studyNotes = field.value;
    else state.drafts[field.id] = field.value;
    persist();
  } else if (field.matches("[data-phrase-gap]")) {
    const expected=field.dataset.correct.toLowerCase().replace(/[^a-z0-9]/g,"");
    const given=field.value.toLowerCase().replace(/[^a-z0-9]/g,"");
    const msg=field.closest("details").querySelector(".phrase-gap-feedback");
    msg.textContent=!given?"Type your answer for immediate feedback.":given===expected?"✓ Correct! Now say the complete sentence aloud.":"Not quite yet. Check the words and try again.";
    msg.className="phrase-gap-feedback "+(given===expected?"ok":"");
  } else if (field.id === "lessonUrl") {
    state.lessonUrl = field.value;
    persist();
  }
});

main.addEventListener("keydown", event => {
  if (event.key === "Enter" && event.target.matches("[data-gap]")) {
    event.preventDefault();
    markQuiz(event.target.closest("[data-quiz]"), event.target.value);
  }
});

main.addEventListener("click", event => {
  const button = event.target.closest("button");
  if (!button) return;
  const action = button.dataset;
  if ("toolkitCategory" in action) { toolkitCategory=Number(action.toolkitCategory); render(); jump("toolkit-heading"); return; }
  if ("toolkitScenario" in action) { toolkitScenario=Number(action.toolkitScenario); render(); jump("dialogue-heading"); return; }
  if ("toolkitChoice" in action) {
    const [scenario,step,choice]=action.toolkitChoice.split(":").map(Number);
    toolkitChoices[`${scenario}:${step}`]=choice;
    const slot=button.closest(".toolkit-turn");
    slot.querySelectorAll("[data-toolkit-choice]").forEach(b=>b.setAttribute("aria-pressed", String(b===button)));
    const info=CONVERSATION_PRACTICE[scenario].steps[step];
    const fb=slot.querySelector(".toolkit-feedback");
    const correct=choice===info[2];
    fb.hidden=false; fb.className="toolkit-feedback "+(correct?"ok":"needs-work");
    fb.textContent=(correct?"✓ Correct. ":"Not quite. Try again. ")+info[3];
    return;
  }
  if ("phraseHint" in action) { const [group,i]=action.phraseHint.split(":").map(Number); const answer=gapParts(COMMUNICATION_TOOLKIT[group].phrases[i][0]).answer; inform(`Hint: ${answer.split(" ").map(w=>w[0]+"…").join(" ")}`); return; }
  if ("phraseAnswer" in action) { const [group,i]=action.phraseAnswer.split(":").map(Number); inform("Answer: "+gapParts(COMMUNICATION_TOOLKIT[group].phrases[i][0]).answer); return; }
  if ("toolkitHint" in action) { const [scenario,step]=action.toolkitHint.split(":").map(Number); inform(CONVERSATION_PRACTICE[scenario].steps[step][3]); return; }
  if ("toolkitAnswer" in action) { const [scenario,step]=action.toolkitAnswer.split(":").map(Number); const data=CONVERSATION_PRACTICE[scenario].steps[step]; inform("Model: "+data[1][data[2]]); return; }
  if ("voice" in action) { playPhrase(button); return; }
  if ("jump" in action) { jump(action.jump); return; }
  if ("goto" in action) { selectMode(action.goto); return; }
  if ("section" in action) { selectSection(Number(action.section)); return; }
  if ("case" in action) {
    if (currentRecorder) stopRecording();
    state.selected[state.section] = Number(action.case);
    persist();
    haltPlayback();
    document.querySelector("#cases").innerHTML = casesHTML(sections[state.section]);
    jump("case-heading");
    return;
  }
  if ("done" in action) {
    if (currentRecorder) stopRecording();
    state.done[action.done] = !state.done[action.done];
    persist();
    const detailsOpen = [...main.querySelectorAll("details")].map(details => details.open);
    render();
    main.querySelectorAll("details").forEach((details, i) => { details.open = detailsOpen[i]; });
    main.querySelector("[data-done]").focus({ preventScroll: true });
    inform(state.done[action.done] ? "Case marked practised." : "Case available to practise again.");
    return;
  }
  if ("record" in action) { startRecording(button); return; }
  if ("stop" in action) { stopRecording(); return; }
  if ("resetSection" in action) { resetSection(); return; }
  if ("beginExam" in action) { beginExam(); return; }
  if ("nextExam" in action) { advanceExam(Date.now() >= state.exam.deadline); return; }
  if ("exitExam" in action) {
    if (window.confirm("End the timed mock and review the answers saved so far?")) finishExam(true);
    return;
  }
  if ("copyRow" in action) { copyRow(); return; }
  if ("csv" in action) { saveCSV(); return; }
  if ("print" in action) {
    const closed = [...main.querySelectorAll("details:not([open])")];
    closed.forEach(details => { details.open = true; });
    window.print();
    closed.forEach(details => { details.open = false; });
    return;
  }

  const fieldset = button.closest("[data-quiz]");
  if (!fieldset) return;
  const id = fieldset.dataset.quiz;
  const question = questionBank.get(id);
  if ("hint" in action) showFeedback(fieldset, "", question.hint);
  if ("answer" in action) {
    const answer = question.kind === "gap" ? question.answers[0] : question.keys;
    showFeedback(fieldset, "", `Answer · ${answerText(question, answer)}. ${question.why}`);
  }
  if ("gapCheck" in action) markQuiz(fieldset, fieldset.querySelector("[data-gap]").value);
  if ("tile" in action || "removeTile" in action) {
    const previous = answerFor(id, false) || [];
    const answer = "tile" in action ? [...previous, Number(action.tile)] : previous.filter(tile => tile !== Number(action.removeTile));
    const controls = fieldset.querySelector(".quiz-controls");
    controls.innerHTML = orderHTML(question, answer);
    markQuiz(fieldset, answer);
    controls.querySelector("button[data-tile], button[data-remove-tile]")?.focus({ preventScroll: true });
  }
});

render();
if (!state.exam?.active) modal.showModal();
