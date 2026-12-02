/* =========================================================
   Eden Cohen · Final Celebration — SpeakEasyTisha
   ========================================================= */
'use strict';
const $ = id => document.getElementById(id);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const KEY = 'eden-finale-v2';
let state = {};
try { state = JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) { state = {}; }
function persist() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} }
const shuffle = arr => { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const mmss = s => String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');

function toast(msg) {
  const t = $('toast'); t.textContent = msg; t.classList.add('show');
  clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('show'), 2800);
}

/* ---------------- Saved fields ---------------- */
$$('[data-save]').forEach(el => {
  if (el.id in state) { if (el.type === 'checkbox') el.checked = state[el.id]; else el.value = state[el.id]; }
  el.addEventListener('input', () => { state[el.id] = el.type === 'checkbox' ? el.checked : el.value; persist(); });
});

/* ---------------- Chapter progress ---------------- */
const CHAPTERS = ['welcome', 'results', 'journey', 'games', 'mission', 'writing', 'superpowers', 'farewell'];
function updateProgress() {
  const done = state.done || [];
  $('progressText').textContent = done.length + ' / ' + CHAPTERS.length;
  $('progressFill').style.width = (done.length / CHAPTERS.length * 100) + '%';
  $$('[data-done]').forEach(b => {
    const d = done.includes(b.dataset.done);
    b.classList.toggle('done', d); b.setAttribute('aria-pressed', d);
    if (d) b.textContent = b.dataset.done === 'farewell' ? 'Journey complete ♥' : 'Chapter explored ✓';
  });
  $$('.stop').forEach(s => s.classList.toggle('is-done', done.includes(s.getAttribute('href').slice(1))));
}
$$('[data-done]').forEach(b => b.addEventListener('click', () => {
  state.done = [...new Set([...(state.done || []), b.dataset.done])]; persist(); updateProgress();
  if (state.done.length === CHAPTERS.length) { party({ count: 320 }); toast('You explored every chapter, Eden! 🎉'); }
  else { miniBurst(b); toast('Beautiful — chapter explored ✓'); }
}));
updateProgress();

/* ---------------- Confetti engine ---------------- */
const COLORS = ['#d6ae5f', '#f0d79e', '#e3818f', '#f4b6be', '#2b8a8a', '#8fb8e8', '#ffffff', '#c9a0dc'];
let particles = [], rafId = null;
const cv = $('confetti'), ctx = cv.getContext('2d');
function resize() { cv.width = innerWidth * devicePixelRatio; cv.height = innerHeight * devicePixelRatio; ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0); }
addEventListener('resize', resize); resize();
function drawHeart(s) { ctx.beginPath(); ctx.moveTo(0, s * .3); ctx.bezierCurveTo(0, 0, -s * .5, 0, -s * .5, s * .3); ctx.bezierCurveTo(-s * .5, s * .6, 0, s * .8, 0, s); ctx.bezierCurveTo(0, s * .8, s * .5, s * .6, s * .5, s * .3); ctx.bezierCurveTo(s * .5, 0, 0, 0, 0, s * .3); ctx.fill(); }
function drawStar(s) { ctx.beginPath(); for (let i = 0; i < 10; i++) { const r = i % 2 ? s * .4 : s; const a = Math.PI / 5 * i - Math.PI / 2; ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r); } ctx.closePath(); ctx.fill(); }
function spawn(n, opts = {}) {
  const W = innerWidth;
  for (let i = 0; i < n; i++) {
    const fromSide = opts.cannons && i % 2 === 0;
    const left = Math.random() < .5;
    particles.push({
      x: opts.x ?? (fromSide ? (left ? -10 : W + 10) : Math.random() * W),
      y: opts.y ?? (fromSide ? innerHeight * .75 : -20 - Math.random() * innerHeight * .5),
      vx: opts.x != null ? (Math.random() - .5) * 9 : fromSide ? (left ? 1 : -1) * (6 + Math.random() * 8) : (Math.random() - .5) * 2.5,
      vy: opts.y != null ? -4 - Math.random() * 7 : fromSide ? -(10 + Math.random() * 9) : 2 + Math.random() * 3,
      s: 6 + Math.random() * 8, rot: Math.random() * 6.28, vr: (Math.random() - .5) * .25, wob: Math.random() * 6.28,
      shape: opts.hearts ? 'heart' : ['rect', 'rect', 'circle', 'heart', 'star'][Math.floor(Math.random() * 5)],
      c: opts.hearts ? ['#e3818f', '#f4b6be', '#ff9fb0', '#d6ae5f', '#fff'][Math.floor(Math.random() * 5)] : COLORS[Math.floor(Math.random() * COLORS.length)],
      life: 0
    });
  }
  if (!rafId) rafId = requestAnimationFrame(tick);
}
function tick() {
  ctx.clearRect(0, 0, innerWidth, innerHeight);
  particles = particles.filter(p => p.y < innerHeight + 40 && p.life < 900);
  for (const p of particles) {
    p.life++; p.vy += .12; p.vy = Math.min(p.vy, 4.2); p.vx *= .985; p.wob += .08;
    p.x += p.vx + Math.sin(p.wob) * .6; p.y += p.vy; p.rot += p.vr;
    ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.fillStyle = p.c;
    if (p.shape === 'rect') { ctx.scale(1, Math.cos(p.wob)); ctx.fillRect(-p.s / 2, -p.s / 3, p.s, p.s * .66); }
    else if (p.shape === 'circle') { ctx.beginPath(); ctx.arc(0, 0, p.s / 3, 0, 6.28); ctx.fill(); }
    else if (p.shape === 'heart') drawHeart(p.s * 1.3);
    else drawStar(p.s * .7);
    ctx.restore();
  }
  rafId = particles.length ? requestAnimationFrame(tick) : null;
  if (!rafId) ctx.clearRect(0, 0, innerWidth, innerHeight);
}
function party(o = {}) {
  if (reduced) { toast('🎉 Congratulations, Eden! 🎉'); return; }
  spawn(o.count || 220, { cannons: true });
  setTimeout(() => spawn(140), 450);
  setTimeout(() => spawn(90, { hearts: true }), 1100);
}
function heartRain() { if (reduced) { toast('♥ ♥ ♥'); return; } spawn(180, { hearts: true }); setTimeout(() => spawn(120, { hearts: true }), 700); }
function miniBurst(el) {
  if (reduced) return; const r = el.getBoundingClientRect();
  spawn(45, { x: r.left + r.width / 2, y: r.top + r.height / 2 });
}
$('party').addEventListener('click', () => party());
$('finalParty').addEventListener('click', () => { party({ count: 340 }); toast('Congratulations, Eden! ♥'); });
$('heartRain').addEventListener('click', () => { heartRain(); toast('Sending you so much love ♥'); });
$$('.cert-link').forEach(a => a.addEventListener('click', () => { party({ count: 160 }); }));
window.addEventListener('load', () => setTimeout(() => party(), 700));

/* ---------------- Sky: stars + floating hearts ---------------- */
(function sky() {
  const sky = $('sky');
  for (let i = 0; i < 90; i++) {
    const s = document.createElement('span'); s.className = 'star';
    s.style.left = Math.random() * 100 + '%'; s.style.top = Math.random() * 62 + '%';
    s.style.animationDelay = (Math.random() * 3) + 's'; const z = Math.random() < .15 ? 3 : 2; s.style.width = s.style.height = z + 'px';
    sky.append(s);
  }
  const addHearts = (host, n, max) => {
    for (let i = 0; i < n; i++) {
      const h = document.createElement('span'); h.className = 'floatheart'; h.textContent = '♥';
      h.style.left = Math.random() * 100 + '%'; h.style.fontSize = (12 + Math.random() * max) + 'px';
      h.style.animationDuration = (9 + Math.random() * 10) + 's'; h.style.animationDelay = (Math.random() * 12) + 's';
      host.append(h);
    }
  };
  addHearts(sky, 16, 18); addHearts($('hearts'), 22, 22);
})();

/* ---------------- Speech ---------------- */
function speak(text) {
  if (!('speechSynthesis' in window)) { toast('Audio is not available in this browser — read the model instead.'); return; }
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text); const lang = $('accent').value; u.lang = lang;
  const vs = speechSynthesis.getVoices().filter(v => v.lang.replace('_', '-').toLowerCase().startsWith(lang.toLowerCase()));
  u.voice = vs.find(v => /natural|neural|premium|enhanced/i.test(v.name)) || vs[0] || null;
  u.rate = .92; speechSynthesis.speak(u);
}
if ('speechSynthesis' in window) speechSynthesis.getVoices();
$$('[data-speak]').forEach(b => b.addEventListener('click', () => speak($(b.dataset.speak).textContent)));
$('stopSpeech').addEventListener('click', () => window.speechSynthesis?.cancel());

/* ---------------- 02 Skills ---------------- */
const SKILLS = [
  ['Oral expression', 'Vocabulary range and control', 'C1−', 'Broad vocabulary; keep refining precise technical and managerial word choice.'],
  ['Oral expression', 'Grammatical accuracy', 'B2+', 'Strong control; polish complex clauses, articles and prepositions.'],
  ['Oral expression', 'Fluency and ease', 'C1+', 'An outstanding result, directly aligned with spontaneous, structured speaking.'],
  ['Oral expression', 'Pronunciation and intonation', 'C1', 'Clear delivery and nuanced emphasis — a real strength for leadership.'],
  ['Oral expression', 'Interaction quality and ability', 'C1+', 'Excellent spontaneous interaction: ideal for questions, objections and dialogue.'],
  ['Listening', 'Understanding and interpreting speech', 'C1−', 'Strong comprehension of extended, complex speech, including implicit links.'],
  ['Written language', 'Vocabulary and written expressions', 'B2+', 'Good range; develop more precise and varied professional wording.'],
  ['Written language', 'Grammar and sentence structure', 'B2', 'Good foundation; edit for clarity and accuracy in complex sentences.'],
  ['Written language', 'Relevance and precision of expressions', 'B2−', 'Your highest-priority refinement: concise, context-appropriate wording.'],
  ['Reading', 'Analysis and comprehension of texts', 'B2+', 'Independent reading; practise extracting decisions and implicit assumptions.']
];
const LVL = { 'B2−': 54, 'B2': 60, 'B2+': 67, 'C1−': 74, 'C1': 81, 'C1+': 92 };
function renderSkills(area = 'all') {
  const box = $('skills'); box.replaceChildren();
  SKILLS.filter(s => area === 'all' || s[0] === area).forEach(([a, n, l, note]) => {
    const d = document.createElement('div'); d.className = 'skill' + (l.startsWith('C1') ? ' top' : '');
    d.innerHTML = `<div class="name"><small></small><strong></strong></div><div class="bar"><i></i></div><div class="lvl"></div><p></p>`;
    d.querySelector('small').textContent = a; d.querySelector('strong').textContent = n;
    d.querySelector('.lvl').textContent = l; d.querySelector('p').textContent = note;
    d.querySelector('i').dataset.w = LVL[l]; box.append(d);
  });
  requestAnimationFrame(() => setTimeout(() => $$('#skills .bar i').forEach(i => i.style.width = i.dataset.w + '%'), 60));
}
renderSkills();
$$('.skill-filter .chip').forEach(c => c.addEventListener('click', () => {
  $$('.skill-filter .chip').forEach(x => x.classList.toggle('active', x === c)); renderSkills(c.dataset.area);
}));
new IntersectionObserver((en, ob) => { if (en[0].isIntersecting) { renderSkills($$('.skill-filter .chip.active')[0].dataset.area); ob.disconnect(); } }, { threshold: .2 }).observe($('skills'));

/* ---------------- 03 Flight log (lesson archive) ---------------- */
const BASE = 'https://speakeasytisha.github.io/';
const ARCHIVE = [
  { cat: 'Executive presence', icon: '🌟', title: 'Lesson 1 · Executive communication foundations', date: '20 July 2026', summary: 'Clarify your point, your audience and the decision you need — and build presence from the very first sentence.', links: [['Open the lesson', 'Eden/Lesson_1/index.html'], ['Qualiopi follow-up', 'Eden/Lesson_1/Introduction/eden-cohen-lesson-1-qualiopi-report.html']] },
  { cat: 'Executive presence', icon: '🎚️', title: 'Lesson 2 · Natural delivery under pressure', date: '29 July 2026', summary: 'Cue words instead of scripts; intentional pauses, tone and energy.', links: [['Open the lesson', 'Eden/Lesson_2/index.html'], ['Qualiopi report', 'Eden/Lesson_2/Eden-Cohen-Lesson-2-Bilan-Qualiopi.html']] },
  { cat: 'Executive presence', icon: '⚡', title: 'Lesson 4 · Executive fluency', date: '17 August 2026', summary: 'Think, connect, respond: spontaneous Q&A and deliberate pauses.', links: [['Open the lesson', 'Eden/Lesson_4/eden-lesson-4-executive-fluency.html']] },
  { cat: 'Strategic briefing', icon: '🛫', title: 'Lesson 3 · Strategic briefing with SRIRD', date: '3 August 2026', summary: 'Situation, Risk, Impact, Recommendation, Decision — turning technical detail into a message management can act on.', links: [['Open the lesson', 'Eden/Lesson_3/index.html'], ['Qualiopi report', 'Eden/Lesson_3/Eden-Cohen-Lesson-3-Bilan-Qualiopi.html']] },
  { cat: 'Leadership & resistance', icon: '🛡️', title: 'Lesson 5 · Leadership under scrutiny', date: '24 & 31 August 2026', summary: 'Calm responses to resistance, defending your credibility, and the present perfect to frame your experience.', links: [['Open the lesson', 'Eden/Lesson_5/a/index.html'], ['Qualiopi report', 'Eden/Lesson_5/a/eden-lesson-5-qualiopi-report.txt']] },
  { cat: 'Delegation & cooperation', icon: '🤝', title: 'Lesson 7 · Delegation, accountability & challenge', date: '3 & 7 September 2026', summary: 'ASK → TEST → DECIDE → ALIGN: clarify ownership and accountability. Final mission: 12/12.', links: [['Open the lesson', 'Eden/Lesson_7/index.html'], ['Session notes (Google Docs)', 'https://docs.google.com/document/d/12o8ymgPUXPK9IX_bU3THf9jIZJLRjvTY0_QUxnbccWE/edit?usp=sharing']] },
  { cat: 'Delegation & cooperation', icon: '🧩', title: 'Lesson 8 · Setting expectations & building cooperation', date: '8 & 9 September 2026', summary: 'The expert owns technical judgment; the manager creates the conditions for a good decision. Final mission: 12/12.', links: [['Open the lesson', 'Eden/Lesson_8/index.html'], ['Session notes (Google Docs)', 'https://docs.google.com/document/d/1sjdxZlOQDhs33pAGw-BCzgeXK8XANdDZ39IjBgIw05o/edit?usp=sharing']] },
  { cat: 'Leadership & resistance', icon: '🌧️', title: 'Lesson 9 · Leading difficult conversations', date: '10 September 2026', summary: 'Evidence and decision criteria with senior experts — staying respectful, calm and clear.', links: [['Open the lesson', 'Eden/Lesson_9/index.html']] },
  { cat: 'Speak Like a Host', icon: '🎯', title: 'Lesson 10 · Start With Why — convince, clarify & lead', date: '14 September 2026', summary: 'The Golden Circle, headline first, purpose and evidence, adapting to your audience — inspired by Simon Sinek.', links: [['Open the lesson', 'Eden/Lesson_10/index.html']] },
  { cat: 'Speak Like a Host', icon: '💬', title: 'Lesson 11 · Real conversations at work', date: 'Speak Like a Host series', summary: 'DISC colours (Dominance, Influence, Steadiness, Conscientiousness), SRIRD (Situation, Risk, Impact, Recommendation, Decision), the Circle of Safety fresh-start talk, SBI-I feedback (Situation, Behaviour, Impact, Intent) and DESC requests (Describe, Express, Specify, Consequences).', links: [['Open the lesson', 'Eden/Lesson_11/index.html']] },
  { cat: 'Speak Like a Host', icon: '🎙️', title: 'Lesson 12 · Speak like a host', date: 'Speak Like a Host series', summary: 'Long-form speaking: zoom in and out, story craft, rhetorical devices and your own podcast lab.', links: [['Open the lesson', 'Eden/Lesson_12/index.html']] },
  { cat: 'Managing Your Manager', icon: '🧭', title: 'Managing Your Manager · Part 1 — Understand, Align & Update', date: 'Managing Up series', summary: 'Map your manager\'s goals and pressures, align on what “done” looks like, update bottom line up front — and no surprises.', links: [['Open Part 1', 'Eden/Managing_Up/Part_1/index.html']] },
  { cat: 'Managing Your Manager', icon: '🚀', title: 'Managing Your Manager · Part 2 — Influence, Push Back & Grow', date: 'Managing Up series', summary: 'Start with why, options + recommendation, respectful push-back, trade-offs, disagree and commit, and your career conversation.', links: [['Open Part 2', 'Eden/Managing_Up/Part_2/index.html']] },
  ...[1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => ({ cat: 'CLOE practice', icon: '📝', title: `CLOE Mock Exam ${n}`, date: 'Shared 14 September 2026', summary: 'Independent CLOE practice in the real exam format.', links: [[`Open Mock ${n}`, `cloe/Mock/Lesson_${n}/index.html`]] })),
  { cat: 'CLOE practice', icon: '📁', title: 'CLOE resource folder (Google Drive)', date: 'Shared 14 September 2026', summary: 'Complementary practice materials for independent revision.', links: [['Open the folder', 'https://drive.google.com/drive/folders/1v8mia6Y6XjfBMtkP3B32UdvW3nTp-mLi?usp=drive_link']] }
];
const CATS = ['All lessons', ...new Set(ARCHIVE.map(a => a.cat))];
CATS.forEach(c => $('category').add(new Option(c === 'All lessons' ? '✦ All lessons (' + ARCHIVE.length + ')' : c + ' (' + ARCHIVE.filter(a => a.cat === c).length + ')', c)));
let currentList = [], currentIdx = 0;
function fillLessons() {
  const cat = $('category').value; state.logCat = cat; persist();
  currentList = ARCHIVE.filter(a => cat === 'All lessons' || a.cat === cat);
  $('lessonPick').replaceChildren(...currentList.map((a, i) => new Option(a.icon + '  ' + a.title, i)));
  $('lessonChips').replaceChildren(...currentList.map((a, i) => {
    const b = document.createElement('button'); b.className = 'chip'; b.type = 'button'; const parts = a.title.split(' · '); b.textContent = a.icon + ' ' + (a.title.startsWith('Lesson') || parts.length < 2 ? parts[0] : parts[1].split(' —')[0]);
    b.addEventListener('click', () => showLesson(i)); return b;
  }));
  showLesson(Math.min(state.logIdx ?? 0, currentList.length - 1));
}
function showLesson(i) {
  currentIdx = (i + currentList.length) % currentList.length; state.logIdx = currentIdx; persist();
  const a = currentList[currentIdx]; $('lessonPick').value = currentIdx;
  $$('#lessonChips .chip').forEach((c, j) => c.classList.toggle('active', j === currentIdx));
  const card = $('boarding'); card.replaceChildren();
  const main = document.createElement('div'); main.className = 'main';
  main.innerHTML = '<div class="cat"></div><h3></h3><p class="sum"></p>';
  main.querySelector('.cat').textContent = a.icon + '  ' + a.cat.toUpperCase();
  main.querySelector('h3').textContent = a.title; main.querySelector('.sum').textContent = a.summary;
  const stub = document.createElement('div'); stub.className = 'stub';
  stub.innerHTML = '<small>PASSENGER</small><b>Eden Cohen</b><small>DATE</small><b class="d"></b><div class="links"></div>';
  stub.querySelector('.d').textContent = a.date;
  a.links.forEach(([label, url]) => {
    const l = document.createElement('a'); l.href = url.startsWith('http') ? url : BASE + url;
    l.target = '_blank'; l.rel = 'noopener noreferrer'; l.textContent = label + ' ↗'; stub.querySelector('.links').append(l);
  });
  card.append(main, stub); card.style.animation = 'none'; void card.offsetWidth; card.style.animation = '';
  $('lessonCount').textContent = (currentIdx + 1) + ' of ' + currentList.length;
}
$('category').addEventListener('change', () => { state.logIdx = 0; fillLessons(); });
$('lessonPick').addEventListener('change', () => showLesson(Number($('lessonPick').value)));
$('prevLesson').addEventListener('click', () => showLesson(currentIdx - 1));
$('nextLesson').addEventListener('click', () => showLesson(currentIdx + 1));
if (state.logCat && CATS.includes(state.logCat)) $('category').value = state.logCat;
fillLessons();

/* ---------------- 04 Games: tabs + stars ---------------- */
state.games = state.games || {};
function renderStars() {
  const n = ['g1', 'g2', 'g3', 'g4', 'g5'].filter(g => state.games[g]).length;
  const s = '★'.repeat(n) + '☆'.repeat(5 - n);
  $('starBig').textContent = s.split('').join(' '); $('starChip').textContent = s;
  $('starText').textContent = n + ' / 5 gold stars' + (n === 5 ? ' — Champion! 🏆' : '');
  $$('.tab').forEach(t => t.classList.toggle('won', !!state.games[t.dataset.tab]));
}
function award(g, msg) {
  if (state.games[g]) { toast(msg || 'Brilliant!'); return; }
  state.games[g] = true; persist(); renderStars();
  const n = Object.values(state.games).filter(Boolean).length;
  if (n === 5) { party({ count: 380 }); toast('All five gold stars! You are a champion, Eden 🏆'); }
  else { spawn(80, { x: innerWidth / 2, y: innerHeight / 2 }); toast('Gold star earned ★ ' + (msg || '')); }
}
renderStars();
$$('.tab').forEach(t => t.addEventListener('click', () => {
  $$('.tab').forEach(x => { x.classList.toggle('active', x === t); x.setAttribute('aria-selected', x === t); });
  $$('.panel').forEach(p => { const on = p.id === t.dataset.tab; p.hidden = !on; p.classList.toggle('active', on); });
  if (t.dataset.tab === 'g5') drawWheel();
}));

/* ---- Game 1: Toolkit Match ---- */
const TOOLS = {
  BLUF: 'BLUF (Bottom Line Up Front)', SRIRD: 'SRIRD (Situation, Risk, Impact, Recommendation, Decision)', ATDA: 'ASK → TEST → DECIDE → ALIGN', WHY: 'Start With Why (Golden Circle: Why → How → What)',
  SBII: 'SBI-I feedback (Situation, Behaviour, Impact, Intent)', DESC: 'DESC (Describe, Express, Specify, Consequences)', DAC: 'Disagree and commit', OPT: 'Options + recommendation',
  NOS: 'No surprises: flag it early', HOST: 'Zoom in / zoom out + a story', CUE: 'Cue words + a deliberate pause'
};
const TM = [
  ['Your director stops you in the corridor: “Two minutes — where are we on the qualification campaign?”', 'BLUF', 'BLUF — Bottom Line Up Front: give the headline (“On track, one risk to flag”) and let the details follow only if asked.'],
  ['A test result reveals a risk to the certification milestone. You must brief management and get a decision today.', 'SRIRD', 'SRIRD (Situation, Risk, Impact, Recommendation, Decision) takes management from the situation to the decision you need — no technical detours.'],
  ['A senior expert challenges your plan. You want to explore their view, check the evidence, decide and agree who owns what.', 'ATDA', 'ASK → TEST → DECIDE → ALIGN: respect expertise, test the evidence, decide, then align ownership.'],
  ['You want your team to believe in a new V&V process — not just follow it.', 'WHY', 'People don\'t buy what you do, they buy why you do it: start with the purpose, then the how and the what.'],
  ['After a review meeting, you want to give a colleague precise feedback about one specific moment and the effect it had.', 'SBII', 'SBI-I keeps feedback factual and specific: the Situation, the Behaviour, its Impact — and the Intent behind it.'],
  ['A colleague keeps sending test reports late. You need to ask clearly and calmly for a change.', 'DESC', 'DESC: Describe the facts, Express the effect, Specify what you need, and state the Consequences.'],
  ['Your manager has made a final decision you disagreed with. Now you need to support it with your team.', 'DAC', 'Disagree and commit: you voiced your view; now you fully support the decision.'],
  ['Your manager asks you to add a test campaign without moving the deadline.', 'OPT', 'Bring options, not problems: show the trade-offs and recommend one option.'],
  ['A supplier delay may affect the design review in three weeks. Your manager doesn\'t know yet.', 'NOS', 'No surprises: raise it early, calmly and factually — with a plan.'],
  ['You are recording a three-minute, podcast-style talk and want to captivate your audience.', 'HOST', 'Like a host: zoom out to the big picture, zoom in on one vivid story, then land your message.'],
  ['In a meeting, under pressure, your mind goes blank just before you answer.', 'CUE', 'Breathe, pause deliberately, and lean on your cue words — silence reads as confidence.']
];
let tm = { order: [], i: 0, score: 0 };
function tmStart() { tm = { order: shuffle(TM).slice(0, 10), i: 0, score: 0 }; tmShow(); }
function tmShow() {
  const [q, ans] = tm.order[tm.i];
  $('tmCount').textContent = 'Situation ' + (tm.i + 1) + ' / ' + tm.order.length;
  $('tmScore').textContent = 'Score ' + tm.score; $('tmQ').textContent = q; $('tmFeed').textContent = ''; $('tmFeed').className = 'feedback';
  $('tmNext').disabled = true; $('tmNext').textContent = tm.i === tm.order.length - 1 ? 'See my result →' : 'Next situation →';
  const opts = shuffle([ans, ...shuffle(Object.keys(TOOLS).filter(k => k !== ans)).slice(0, 3)]);
  $('tmOpts').replaceChildren(...opts.map(k => {
    const b = document.createElement('button'); b.className = 'opt'; b.textContent = TOOLS[k];
    b.addEventListener('click', () => {
      const ok = k === ans; if (ok) tm.score++;
      $$('#tmOpts .opt').forEach((x, j) => { x.disabled = true; if (opts[j] === ans) x.classList.add('right'); });
      if (!ok) b.classList.add('wrong');
      $('tmFeed').className = 'feedback ' + (ok ? 'ok' : 'no');
      $('tmFeed').textContent = (ok ? '✓ Exactly! ' : '✗ Not quite — the best tool is “' + TOOLS[ans] + '”. ') + tm.order[tm.i][2];
      $('tmScore').textContent = 'Score ' + tm.score; $('tmNext').disabled = false;
    });
    return b;
  }));
}
$('tmNext').addEventListener('click', () => {
  if (tm.i < tm.order.length - 1) { tm.i++; tmShow(); return; }
  $('tmQ').textContent = 'You scored ' + tm.score + ' / ' + tm.order.length + (tm.score >= 8 ? ' — what a toolkit! 🧰✨' : ' — so close! Restart to win your star.');
  $('tmOpts').replaceChildren(); $('tmFeed').textContent = ''; $('tmNext').disabled = true;
  if (tm.score >= 8) award('g1', 'Toolkit Match');
});
$('tmReset').addEventListener('click', tmStart);
tmStart();

/* ---- Game 2: SRIRD Sequencer ---- */
const SQ = [
  { title: 'Actuator vibration test', parts: [
    ['S', 'Last week\'s vibration test on the actuator showed results outside the expected range.'],
    ['R', 'If the cause is a design issue, our qualification evidence would be incomplete.'],
    ['I', 'That could delay the certification milestone by up to three weeks.'],
    ['R', 'I recommend that we run a targeted re-test before the design review.'],
    ['D', 'I need your approval today to book the test bench for next Tuesday.']] },
  { title: 'Flight-control software build', parts: [
    ['S', 'The latest software build passed 94% of the validation cases.'],
    ['R', 'Six cases failed in the same flight-control function, which suggests a common root cause.'],
    ['I', 'If we deliver now, the customer may find the issue during acceptance, which would damage their trust.'],
    ['R', 'I recommend a one-week fix-and-verify cycle before delivery.'],
    ['D', 'Can we agree today to inform the customer of the new delivery date?']] }
];
let sq = { r: 0, built: [], pool: [] };
function sqStart(r = 0) { sq = { r, built: [], pool: shuffle(SQ[r].parts.map((p, i) => i)) }; $('sqNext').hidden = true; $('sqFeed').textContent = ''; sqRender(); }
function sqRender() {
  const R = SQ[sq.r]; $('sqRound').textContent = 'Briefing ' + (sq.r + 1) + ' / ' + SQ.length; $('sqTitle').textContent = R.title;
  $('sqPool').replaceChildren(...sq.pool.filter(i => !sq.built.includes(i)).map(i => {
    const b = document.createElement('button'); b.type = 'button'; b.textContent = R.parts[i][1];
    b.addEventListener('click', () => { sq.built.push(i); sqRender(); }); return b;
  }));
  const labels = ['Situation', 'Risk', 'Impact', 'Recommendation', 'Decision'];
  $('sqBuilt').replaceChildren(...sq.built.map((i, pos) => {
    const li = document.createElement('li'); const b = document.createElement('b'); b.textContent = labels[pos] + ':';
    li.append(b, ' ' + R.parts[i][1]); return li;
  }));
}
$('sqUndo').addEventListener('click', () => { sq.built.pop(); $('sqFeed').textContent = ''; sqRender(); });
$('sqCheck').addEventListener('click', () => {
  if (sq.built.length < 5) { $('sqFeed').className = 'feedback no'; $('sqFeed').textContent = 'Place all five sentences first.'; return; }
  const lis = $$('#sqBuilt li'); let ok = 0;
  sq.built.forEach((i, pos) => { const good = i === pos; if (good) ok++; lis[pos].classList.toggle('right', good); lis[pos].classList.toggle('wrong', !good); });
  if (ok === 5) {
    $('sqFeed').className = 'feedback ok'; $('sqFeed').textContent = '✓ Perfect SRIRD (Situation, Risk, Impact, Recommendation, Decision)! Now read it aloud — calm, clear, headline-first.';
    if (sq.r < SQ.length - 1) $('sqNext').hidden = false; else award('g2', 'SRIRD Sequencer');
  } else { $('sqFeed').className = 'feedback no'; $('sqFeed').textContent = ok + ' / 5 in the right place. Use “Undo” and try again — think: what happens, what could go wrong, so what, what next, what I need.'; }
});
$('sqNext').addEventListener('click', () => sqStart(sq.r + 1));
$('sqListen').addEventListener('click', () => speak(SQ[sq.r].parts.map(p => p[1]).join(' ')));
sqStart();

/* ---- Game 3: Memory Pairs ---- */
const PAIRS = [
  ['keep someone in the loop', 'keep them regularly informed'],
  ['put something on someone\'s radar', 'make them aware of it early'],
  ['bottom line up front', 'conclusion first, details after'],
  ['to be aligned', 'share the same understanding and priorities'],
  ['disagree and commit', 'voice your doubts, then fully support the decision'],
  ['a trade-off', 'gaining one thing by giving up another'],
  ['to push back', 'respectfully challenge a request'],
  ['to take ownership', 'accept responsibility for the result']
];
let mp = { open: [], moves: 0, found: 0, lock: false };
function mpStart() {
  mp = { open: [], moves: 0, found: 0, lock: false };
  const cards = shuffle(PAIRS.flatMap((p, i) => [{ id: i, t: p[0], exp: true }, { id: i, t: p[1], exp: false }]));
  $('mpGrid').replaceChildren(...cards.map(c => {
    const b = document.createElement('button'); b.className = 'card'; b.type = 'button'; b.setAttribute('aria-label', 'Hidden card');
    b.innerHTML = '<div class="in"><div class="f">♥</div><div class="b"></div></div>';
    const back = b.querySelector('.b'); back.textContent = c.t; if (c.exp) back.classList.add('exp');
    b.addEventListener('click', () => mpFlip(b, c)); return b;
  }));
  $('mpMoves').textContent = 'Moves: 0'; $('mpPairs').textContent = 'Pairs 0 / 8'; $('mpFeed').textContent = '';
}
function mpFlip(b, c) {
  if (mp.lock || b.classList.contains('flip') || b.classList.contains('match')) return;
  b.classList.add('flip'); b.setAttribute('aria-label', c.t); mp.open.push([b, c]);
  if (mp.open.length < 2) return;
  mp.moves++; $('mpMoves').textContent = 'Moves: ' + mp.moves;
  const [[b1, c1], [b2, c2]] = mp.open;
  if (c1.id === c2.id && c1.exp !== c2.exp) {
    b1.classList.add('match'); b2.classList.add('match'); mp.open = []; mp.found++;
    $('mpPairs').textContent = 'Pairs ' + mp.found + ' / 8'; $('mpFeed').className = 'feedback ok';
    $('mpFeed').textContent = '✓ “' + PAIRS[c1.id][0] + '” = ' + PAIRS[c1.id][1] + '.';
    if (mp.found === 8) { $('mpFeed').textContent = '🎉 All pairs found in ' + mp.moves + ' moves! Now use three of them about your own work.'; award('g3', 'Memory Pairs'); }
  } else {
    mp.lock = true;
    setTimeout(() => { b1.classList.remove('flip'); b2.classList.remove('flip'); b1.setAttribute('aria-label', 'Hidden card'); b2.setAttribute('aria-label', 'Hidden card'); mp.open = []; mp.lock = false; }, 950);
  }
}
$('mpReset').addEventListener('click', mpStart);
mpStart();

/* ---- Game 4: Precision Sprint ---- */
const PS = [
  ['Which request is most precise?', ['Please send the outstanding test evidence by Thursday at noon.', 'Send me the things as soon as possible.', 'I need an estimation about all of this.'], 'Name the deliverable and the deadline.'],
  ['Choose the most natural recommendation.', ['I recommend that we review the acceptance criteria.', 'I recommend to review the acceptance criteria.', 'I recommend us review the criterias.'], 'recommend that + subject + base verb. “Criteria” is already plural.'],
  ['Which sentence gives a clear conditional?', ['If the evidence is incomplete, we will postpone the decision.', 'If the evidence will be incomplete, we postpone.', 'If evidence incomplete, we will postpone.'], 'Present simple in the if-clause, will in the result.'],
  ['Which phrase best clarifies accountability?', ['The technical lead will validate the evidence; I will coordinate the review.', 'Someone should look at it.', 'We will see for that.'], 'Name the owner and the action.'],
  ['Which sentence uses the present perfect correctly?', ['I have led the validation campaign since March.', 'I lead the validation campaign since March.', 'I am leading the validation campaign since March.'], 'since/for + an action that started in the past and continues → present perfect.'],
  ['Best opening for a short email to a director?', ['Quick update: the test campaign is on track, with one risk to flag.', 'I am writing to you in order to inform you that I would like to tell you…', 'Hello, I hope you are well, maybe I can tell you some things.'], 'Headline first — directors read the first line.'],
  ['Complete: “We need to agree ___ the acceptance criteria.”', ['on', 'at', 'in'], 'agree on something (a plan, criteria); agree with someone.'],
  ['Which phrase disagrees respectfully?', ['I see it slightly differently — may I share why?', 'You are wrong about this.', 'That is not a good idea at all.'], 'Soften the frame, keep the content: invite a conversation.'],
  ['Which is most precise?', ['Two of the twelve endurance tests failed at high temperature.', 'There are some issues with the tests.', 'The tests have kind of problems.'], 'Numbers + conditions = credibility.'],
  ['Complete: “___ evidence we received yesterday is incomplete.”', ['The', 'An', 'A'], '“Evidence” is uncountable, and this is specific evidence → the.']
];
let ps = { i: 0, score: 0, left: 120, t: null, order: [] };
function psStart() {
  clearInterval(ps.t); ps = { i: 0, score: 0, left: 120, t: null, order: shuffle(PS) };
  $('psClock').textContent = mmss(ps.left);
  ps.t = setInterval(() => { ps.left--; $('psClock').textContent = mmss(Math.max(0, ps.left)); if (ps.left <= 0) psEnd(true); }, 1000);
  psShow();
}
function psShow() {
  const [q, opts, ex] = ps.order[ps.i]; const right = opts[0];
  $('psCount').textContent = 'Question ' + (ps.i + 1) + ' / ' + ps.order.length; $('psScore').textContent = 'Score ' + ps.score; $('psFeed').textContent = '';
  const body = $('psBody'); body.replaceChildren();
  const p = document.createElement('p'); p.className = 'bigq ps-q'; p.textContent = q;
  const box = document.createElement('div'); box.className = 'opts';
  const sh = shuffle(opts);
  sh.forEach(o => {
    const b = document.createElement('button'); b.className = 'opt'; b.textContent = o;
    b.addEventListener('click', () => {
      const ok = o === right; if (ok) ps.score++;
      $$('.opt', box).forEach((x, j) => { x.disabled = true; if (sh[j] === right) x.classList.add('right'); }); if (!ok) b.classList.add('wrong');
      $('psScore').textContent = 'Score ' + ps.score;
      $('psFeed').className = 'feedback ' + (ok ? 'ok' : 'no'); $('psFeed').textContent = (ok ? '✓ Yes! ' : '✗ ') + ex;
      const nx = document.createElement('button'); nx.className = 'btn small'; nx.textContent = ps.i < ps.order.length - 1 ? 'Next →' : 'Finish ✓';
      nx.addEventListener('click', () => { if (ps.i < ps.order.length - 1) { ps.i++; psShow(); } else psEnd(false); });
      const r = document.createElement('div'); r.className = 'row'; r.append(nx); body.append(r); nx.focus();
    });
    box.append(b);
  });
  body.append(p, box);
}
function psEnd(timeout) {
  clearInterval(ps.t);
  const body = $('psBody'); body.replaceChildren();
  const p = document.createElement('p'); p.className = 'bigq';
  p.textContent = (timeout ? '⏰ Time! ' : '') + 'You scored ' + ps.score + ' / ' + ps.order.length + (ps.score >= 8 ? ' — precision champion! ✨' : ' — try again to win your star.');
  const b = document.createElement('button'); b.className = 'btn gold'; b.textContent = 'Play again ⏱️'; b.addEventListener('click', psStart);
  body.append(p, b); $('psFeed').textContent = '';
  if (ps.score >= 8) award('g4', 'Precision Sprint');
}
$('psStart').addEventListener('click', psStart);

/* ---- Game 5: Host Roulette ---- */
const TOPICS = [
  ['Explaining my field', 'Explain validation and verification to someone who has never worked in aerospace.'],
  ['A leader I admire', 'A leader you admire — and the one thing you have learned from them.'],
  ['Why safety matters', 'Why safety and quality matter so much in aviation — and to you personally.'],
  ['Advice for a new lead', 'Your best advice for a new project leader in their first month.'],
  ['My voice, then & now', 'How your way of speaking English has changed this year.'],
  ['A risk in 60 seconds', 'Explain one complex technical risk so that a director understands it in 60 seconds.'],
  ['A great team moment', 'A moment when your team worked brilliantly together.'],
  ['My next chapter', 'Your next chapter: what are you most excited about?']
];
const WCOL = ['#14275a', '#e3818f', '#2b8a8a', '#d6ae5f', '#2f4b8e', '#f4b6be', '#1f6f7a', '#c99a4a'];
let wheelRot = 0, spinning = false;
function drawWheel() {
  const c = $('wheel'), g = c.getContext('2d'), n = TOPICS.length, R = 205, cx = 210, cy = 210, seg = Math.PI * 2 / n;
  g.clearRect(0, 0, 420, 420);
  TOPICS.forEach((t, i) => {
    const a0 = -Math.PI / 2 + i * seg;
    g.beginPath(); g.moveTo(cx, cy); g.arc(cx, cy, R, a0, a0 + seg); g.closePath(); g.fillStyle = WCOL[i]; g.fill();
    g.strokeStyle = '#fff8ee'; g.lineWidth = 3; g.stroke();
    g.save(); g.translate(cx, cy); g.rotate(a0 + seg / 2); g.textAlign = 'right';
    g.fillStyle = ['#d6ae5f', '#f4b6be', '#f0d79e'].includes(WCOL[i]) ? '#14275a' : '#fff';
    g.font = '600 15px Inter, Montserrat, sans-serif'; g.fillText(t[0], R - 16, 5); g.restore();
  });
  g.beginPath(); g.arc(cx, cy, R, 0, Math.PI * 2); g.lineWidth = 8; g.strokeStyle = '#f0d79e'; g.stroke();
}
drawWheel();
$('spin').addEventListener('click', () => {
  if (spinning) return; spinning = true;
  const n = TOPICS.length, seg = 360 / n, pick = Math.floor(Math.random() * n);
  const target = 360 - (pick * seg + seg / 2) + (Math.random() - .5) * seg * .6;
  wheelRot += 360 * 5 + ((target - (wheelRot % 360)) + 360) % 360;
  const c = $('wheel'); c.style.transition = reduced ? 'none' : 'transform 4.2s cubic-bezier(.17,.67,.12,1)'; c.style.transform = 'rotate(' + wheelRot + 'deg)';
  setTimeout(() => {
    spinning = false; const norm = ((360 - (wheelRot % 360)) % 360); const idx = Math.floor(norm / seg) % n;
    $('rTopic').textContent = '🎙️ ' + TOPICS[idx][1]; state.rTopic = idx; persist();
    spawn(50, { x: c.getBoundingClientRect().left + c.offsetWidth / 2, y: c.getBoundingClientRect().top + 30 });
  }, reduced ? 50 : 4300);
});
let rLeft = 60, rT = null;
$('rStart').addEventListener('click', () => {
  if (rT) return; if (rLeft <= 0) rLeft = 60;
  rT = setInterval(() => { rLeft--; $('rClock').textContent = mmss(rLeft); if (rLeft <= 0) { clearInterval(rT); rT = null; toast('Time! Beautifully done 🎙️'); } }, 1000);
});
$('rReset').addEventListener('click', () => { clearInterval(rT); rT = null; rLeft = 60; $('rClock').textContent = '01:00'; });
$('rDone').addEventListener('click', () => award('g5', 'Host Roulette'));

/* ---------------- Recorders (generic) ---------------- */
$$('[data-recorder]').forEach(box => {
  const name = box.dataset.recorder, start = $$('.rec-start', box)[0], stop = $$('.rec-stop', box)[0], status = $$('.rec-status', box)[0];
  const audio = document.querySelector('.rec-audio[data-for="' + name + '"]'), save = document.querySelector('.rec-save[data-for="' + name + '"]');
  let rec, stream, chunks = [], url;
  start.addEventListener('click', async () => {
    try {
      if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) throw Error('Recording needs a recent browser and an HTTPS page.');
      stream = await navigator.mediaDevices.getUserMedia({ audio: true }); rec = new MediaRecorder(stream); chunks = [];
      rec.ondataavailable = e => { if (e.data.size) chunks.push(e.data); };
      rec.onstop = () => {
        if (url) URL.revokeObjectURL(url); const mime = rec.mimeType || 'audio/webm';
        url = URL.createObjectURL(new Blob(chunks, { type: mime })); audio.src = url; audio.hidden = false;
        save.href = url; save.download = save.download.replace(/\.\w+$/, '') + (mime.includes('mp4') ? '.m4a' : mime.includes('ogg') ? '.ogg' : '.webm'); save.hidden = false;
        stream.getTracks().forEach(t => t.stop()); status.textContent = 'Recording ready — listen back, and save it if you like.';
        start.disabled = false; stop.disabled = true;
      };
      rec.start(); start.disabled = true; stop.disabled = false; status.textContent = '● Recording…';
    } catch (e) { stream?.getTracks().forEach(t => t.stop()); status.textContent = e.message || 'Microphone unavailable.'; }
  });
  stop.addEventListener('click', () => { if (rec?.state === 'recording') rec.stop(); });
});

/* ---------------- 05 Mission timer ---------------- */
let remaining = 90, timer = null;
const showClock = () => $('clock').textContent = mmss(remaining);
const pauseT = () => { clearInterval(timer); timer = null; };
const resetT = () => { pauseT(); remaining = Number($('duration').value); showClock(); };
$('duration').addEventListener('change', resetT); $('resetTimer').addEventListener('click', resetT); $('pauseTimer').addEventListener('click', pauseT);
$('startTimer').addEventListener('click', () => {
  if (timer) return; if (remaining === 0) resetT();
  timer = setInterval(() => { remaining = Math.max(0, remaining - 1); showClock(); if (!remaining) { pauseT(); toast('Time! Well spoken ✨'); } }, 1000);
});

/* ---------------- 06 Precision upgrades ---------------- */
const UPG = [
  ['Send me the results soon.', 'Could you send me the endurance test results by Wednesday at 5 p.m.?'],
  ['Someone needs to check the anomalies.', 'The test lead will analyse the three anomalies and report back at Friday\'s review.'],
  ['There is a problem with the planning.', 'The supplier delay puts the design review at risk by one week.'],
  ['We should maybe do a meeting about it.', 'I propose a 30-minute decision meeting on Thursday to agree on the next steps.'],
  ['I think the tests are mostly OK.', 'Eleven of the twelve qualification tests passed; one requires a re-test.']
];
UPG.forEach(([v, m], i) => {
  const d = document.createElement('div'); d.className = 'upg';
  d.innerHTML = '<div class="vague"></div><textarea data-save aria-label="Your precise version"></textarea><div class="row"><button class="btn outline small" type="button">Show a model</button></div><div class="model"></div>';
  d.querySelector('.vague').textContent = v; d.querySelector('.model').textContent = m;
  const ta = d.querySelector('textarea'); ta.id = 'upg' + i; ta.placeholder = 'Your precise version…';
  if (ta.id in state) ta.value = state[ta.id];
  ta.addEventListener('input', () => { state[ta.id] = ta.value; persist(); });
  const btn = d.querySelector('button'); btn.addEventListener('click', () => { const md = d.querySelector('.model'); md.classList.toggle('show'); btn.textContent = md.classList.contains('show') ? 'Hide the model' : 'Show a model'; });
  $('upgrades').append(d);
});

/* ---------------- 07 Superpowers ---------------- */
const POWERS = [
  ['💡', 'Brilliant', 'You turn complex validation and verification detail into clear, strategic messages that decision-makers can act on.'],
  ['💗', 'Caring', 'You always think about the people behind the project — how they feel, and how to bring out the best in them.'],
  ['🛰️', 'Knowledgeable', 'Your aerospace expertise is deep — and you share it generously, clearly and with real authority.'],
  ['🔭', 'Curious', 'You approach every challenge with questions and genuine interest. Never lose that wonderful curiosity.'],
  ['👂', 'A true listener', 'You listen to understand, not just to reply — and people feel it.'],
  ['🦁', 'Courageous', 'You chose to work on the hardest things: resistance, difficult conversations, speaking at length — and you rose to every one.'],
  ['🎙️', 'A natural host', 'Like the podcast voices you admire, you can hold a room with a story and a clear message. Your C1+ proves it.'],
  ['🧭', 'A born leader', 'You don\'t need every answer. You create the conditions for good decisions — and people want to follow you.']
];
$('powers').replaceChildren(...POWERS.map(([i, w, t], k) => {
  const b = document.createElement('button'); b.type = 'button'; b.className = 'power';
  b.innerHTML = '<div class="in"><div class="f"><i></i><b></b><small>tap to reveal</small></div><div class="b"><b></b><span></span></div></div>';
  b.querySelector('.f i').textContent = i; b.querySelector('.f b').textContent = w; b.querySelector('.b b').textContent = w; b.querySelector('.b span').textContent = t;
  b.setAttribute('aria-label', w + ': ' + t);
  b.addEventListener('click', () => {
    b.classList.toggle('flip');
    if (b.classList.contains('flip')) { const r = b.getBoundingClientRect(); if (!reduced) spawn(18, { x: r.left + r.width / 2, y: r.top + 20, hearts: true }); }
  });
  return b;
}));

/* ---------------- Footer tools ---------------- */
$('print').addEventListener('click', () => { $$('details').forEach(d => d.open = true); window.print(); });
$('exportNotes').addEventListener('click', () => {
  const labels = {};
  $$('label[for]').forEach(l => labels[l.htmlFor] = l.textContent.trim());
  const txt = 'EDEN COHEN — MY FINAL CELEBRATION · REFLECTIONS\n' + new Date().toLocaleDateString('en-GB') + '\n\n' +
    Object.entries(state).filter(([k, v]) => typeof v === 'string' && v.trim()).map(([k, v]) => (labels[k] || k) + '\n' + v).join('\n\n');
  const url = URL.createObjectURL(new Blob([txt], { type: 'text/plain' }));
  const a = document.createElement('a'); a.href = url; a.download = 'Eden-final-celebration-reflections.txt'; a.click(); setTimeout(() => URL.revokeObjectURL(url), 1500);
});
$('resetAll').addEventListener('click', () => { if (confirm('Clear your saved answers, stars and progress on this device?')) { state = {}; persist(); location.reload(); } });
