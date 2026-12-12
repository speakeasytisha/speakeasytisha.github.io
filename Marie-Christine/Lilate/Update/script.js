/* =========================================================
   Marie-Christine · LILATE IA · Exam Prep 2 · SpeakEasyTisha
   Independent training simulation — original content.
   ========================================================= */
(() => {
'use strict';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const norm = s => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[’']/g, "'").replace(/[^a-z0-9'€:. -]+/g, ' ').replace(/\s+/g, ' ').trim();
const shuffle = a => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
const fmt = s => `${String(Math.floor(Math.max(0, s) / 60)).padStart(2, '0')}:${String(Math.max(0, s) % 60).padStart(2, '0')}`;
const toast = msg => { const t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove('show'), 2800); };

/* ---------------- State ---------------- */
const STORE = 'mc_lilate_prep2_medsec_v2';
const defaults = () => ({
  profile: { sit: 'retraite', role: 'medsec', sector: 'cardio', years: '3', itYears: '30', now: 'family', touched: false },
  introLvl: 'a2', gq: {}, order: {}, runs: {}, tour: {}, methodOk: false,
  hunt: { first: {}, tried: {}, idx: 0 }, mem: { wins: 0, best: null },
  evalSkills: [0, 1, 2, 3, 4], evalModes: [0, 1, 2, 3, 5, 6], evalLevel: 'En cours', evalNotes: '', evalUrl: 'https://speakeasytisha.github.io/Marie-Christine/Lesson_13/index.html',
  stars: 0, helped: '', comment: '', font: 16, fr: true, voice: 'en-US', rate: '0.9'
});
let state = defaults();
try { const raw = localStorage.getItem(STORE); if (raw) { const s = JSON.parse(raw); state = { ...state, ...s, profile: { ...state.profile, ...(s.profile || {}) }, hunt: { ...state.hunt, ...(s.hunt || {}) } }; } } catch { }
const save = () => { try { localStorage.setItem(STORE, JSON.stringify(state)); } catch { } };

/* ---------------- Speech (manual only, English voices only) ---------------- */
let voices = [];
const loadVoices = () => { try { voices = speechSynthesis.getVoices(); } catch { voices = []; } };
if ('speechSynthesis' in window) { loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; }
function speak(text, onend) {
  if (!('speechSynthesis' in window)) { toast('Audio is not available in this browser.'); return; }
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  const lang = $('#voiceSel').value; u.lang = lang; u.rate = Number($('#rateSel').value) || .9;
  const v = voices.find(x => x.lang === lang) || voices.find(x => x.lang && x.lang.replace('_', '-').startsWith(lang)) || voices.find(x => /^en/i.test(x.lang || ''));
  if (v) u.voice = v;
  if (onend) { u.onend = onend; u.onerror = onend; }
  speechSynthesis.speak(u);
}
document.addEventListener('click', e => { const b = e.target.closest('[data-say]'); if (b) speak(b.dataset.say); });

/* ---------------- Global controls ---------------- */
$('#gateCheck').addEventListener('change', e => $('#gateBtn').disabled = !e.target.checked);
$('#gateBtn').addEventListener('click', () => { $('#gate').classList.add('accepted'); $('#roadmap').scrollIntoView({ behavior: 'smooth' }); });
const frToggle = $('#frToggle');
frToggle.checked = state.fr !== false; document.body.classList.toggle('fr-off', !frToggle.checked);
frToggle.addEventListener('change', () => { state.fr = frToggle.checked; document.body.classList.toggle('fr-off', !state.fr); save(); });
$('#voiceSel').value = state.voice; $('#rateSel').value = state.rate;
$('#voiceSel').addEventListener('change', e => { state.voice = e.target.value; save(); });
$('#rateSel').addEventListener('change', e => { state.rate = e.target.value; save(); });
const setFont = () => document.documentElement.style.setProperty('--font-size', state.font + 'px'); setFont();
$$('[data-font]').forEach(b => b.addEventListener('click', () => { const d = +b.dataset.font; state.font = d === 0 ? 16 : Math.max(14, Math.min(21, state.font + d)); setFont(); save(); }));
$('#printBtn').addEventListener('click', () => window.print());
$('#resetAll').addEventListener('click', () => { if (!confirm('Reset all answers and progress on this page?')) return; try { localStorage.removeItem(STORE); } catch { } location.reload(); });

/* =========================================================
   PROFILE
   ========================================================= */
const ROLES = {
  medsec: { label: 'Secrétaire médicale · Medical secretary', job: 'a medical secretary', resp: 'welcoming the patients, answering the phone and managing the doctors’ appointments', resp2: 'I registered new patients — their date of birth, address and health insurance — and I kept their medical files up to date', fr: 'secrétaire médicale' },
  medrecep: { label: 'Assistante médicale / accueil · Medical receptionist', job: 'a medical receptionist', resp: 'welcoming the patients and checking them in', resp2: 'I prepared the patients’ files before each consultation', fr: 'assistante médicale à l’accueil' },
  dev: { label: 'Programmeuse informatique · Computer programmer', job: 'a computer programmer', resp: 'writing and testing programs', resp2: 'I worked with users to understand what they needed', fr: 'programmeuse informatique' }
};
const SECTORS = {
  cardio: ['Santé · Cabinet de cardiologie (3 cardiologues)', 'in a cardiology practice with three cardiologists', 'pour trois cardiologues dans un cabinet de cardiologie'],
  gp: ['Santé · Cabinet de médecine générale', 'in a GP practice', 'dans un cabinet de médecine générale'],
  hospital: ['Santé · Hôpital / clinique', 'in a hospital', 'dans un hôpital'],
  it: ['Informatique · IT services', 'for an IT company', 'pour une entreprise informatique']
};
const SEC_YEARS = { '3': ['three years', '3 ans'], '5': ['five years', '5 ans'], '10': ['ten years', '10 ans'], '15': ['fifteen years', '15 ans'], few: ['a few years', 'quelques années'] };
const IT_YEARS = { '30': ['about thirty years', 'environ 30 ans'], '20': ['about twenty years', 'environ 20 ans'], '15': ['about fifteen years', 'environ 15 ans'], '10': ['about ten years', 'environ 10 ans'], '3': ['three years', '3 ans'], many: ['many years', 'de nombreuses années'] };
const NOWS = {
  family: ['spend time with my family and travel to see my daughters in Boston and Montreal', 'je passe du temps avec ma famille et je rends visite à mes filles à Boston et à Montréal'],
  grand: ['enjoy time with my grandchildren, and I want to speak English with my American granddaughters', 'je profite de mes petits-enfants et je veux parler anglais avec mes petites-filles américaines'],
  travel: ['travel a lot — I have been to Ireland, Scotland and Iceland — and I am improving my English', 'je voyage beaucoup et j’améliore mon anglais']
};
function fillSelect(sel, obj, labelFn) { sel.innerHTML = ''; Object.entries(obj).forEach(([k, v]) => sel.add(new Option(labelFn(k, v), k))); }
fillSelect($('#roleSel'), ROLES, (k, v) => v.label);
fillSelect($('#sectorSel'), SECTORS, (k, v) => v[0]);
fillSelect($('#yearsSel'), SEC_YEARS, (k, v) => k === 'few' ? 'A few years' : k + ' years');
fillSelect($('#itYearsSel'), IT_YEARS, (k, v) => k === 'many' ? 'Many years' : k + ' years');
fillSelect($('#nowSel'), { family: 'Family & visits to Boston / Montreal', grand: 'Grandchildren & English', travel: 'Travel & English' }, (k, v) => v);
const P = () => state.profile;
const fixProfile = () => { const d = defaults().profile, p = P(); if (!ROLES[p.role]) p.role = d.role; if (!SECTORS[p.sector]) p.sector = d.sector; if (!SEC_YEARS[p.years]) p.years = d.years; if (!IT_YEARS[p.itYears]) p.itYears = d.itYears; if (!NOWS[p.now]) p.now = d.now; };
fixProfile();
function introText(lvl) {
  const p = P(), r = ROLES[p.role], s = SECTORS[p.sector][1], y = SEC_YEARS[p.years][0], it = IT_YEARS[p.itYears][0], n = NOWS[p.now][0];
  if (p.role === 'dev') {
    if (lvl === 'b1') return `Hello, I’m Marie-Christine and I live in La Chapelle-d’Armentières, a small town near Lille, in the north of France. I’m retired now. I worked in computer programming for ${it}, and I was mainly responsible for ${r.resp}. In addition, ${r.resp2}. Later, after having my children, I also worked as a medical secretary. Today I ${n}, and I would like to communicate more confidently in English.`;
    return `Hello, my name is Marie-Christine. I live in La Chapelle-d’Armentières, near Lille, in the north of France. I am retired now. I worked as a computer programmer for ${it}. Later, I also worked as a medical secretary. Today I ${n}.`;
  }
  if (lvl === 'b1') return `Hello, I’m Marie-Christine and I live in La Chapelle-d’Armentières, a small town near Lille, in the north of France. I’m retired now. In my last job, I worked for ${y} as ${r.job} ${s}. I was mainly responsible for ${r.resp}. In addition, ${r.resp2}. Before that, I had a long career in computer programming — I worked in IT for ${it} before I had my children — so I was very comfortable with the practice software. Today I ${n}, and I would like to communicate more confidently in English.`;
  return `Hello, my name is Marie-Christine. I live in La Chapelle-d’Armentières, near Lille, in the north of France. I am retired now. In my last job, I worked for ${y} as ${r.job} ${s}. I welcomed the patients, I answered the phone and I made appointments. Before that, I worked in computer programming for ${it}. Today I ${n}.`;
}
function introFr() {
  const p = P(), r = ROLES[p.role];
  if (p.role === 'dev') return `Je m’appelle Marie-Christine, j’habite à La Chapelle-d’Armentières, près de Lille, dans le nord de la France. Je suis retraitée. J’ai travaillé ${IT_YEARS[p.itYears][1]} comme programmeuse informatique. Ensuite, j’ai aussi été secrétaire médicale. Aujourd’hui, ${NOWS[p.now][1]}.`;
  return `Je m’appelle Marie-Christine, j’habite à La Chapelle-d’Armentières, près de Lille, dans le nord de la France. Je suis retraitée. Dans mon dernier emploi, j’ai travaillé ${SEC_YEARS[p.years][1]} comme ${r.fr} ${SECTORS[p.sector][2]}. J’accueillais les patients, je répondais au téléphone et je prenais les rendez-vous. Avant cela, j’ai travaillé ${IT_YEARS[p.itYears][1]} dans la programmation informatique. Aujourd’hui, ${NOWS[p.now][1]}.`;
}
function renderProfile() {
  const p = P();
  $$('#situationGrid button').forEach(b => b.classList.toggle('active', b.dataset.sit === p.sit));
  $('#roleSel').value = p.role; $('#sectorSel').value = p.sector; $('#yearsSel').value = p.years; $('#itYearsSel').value = p.itYears; $('#nowSel').value = p.now;
  $('#situationMsg').textContent = p.sit === 'retraite' ? '✓ Correct choice for you: the test will use situations from your former job — a medical secretary in a cardiology practice.' : 'In your case, choose “Je suis à la retraite” and give your former job.';
  $$('#introLevels button').forEach(b => b.classList.toggle('active', b.dataset.lvl === state.introLvl));
  $('#introText').textContent = introText(state.introLvl);
  $('#introFr').textContent = introFr();
}
$$('#situationGrid button').forEach(b => b.addEventListener('click', () => { P().sit = b.dataset.sit; P().touched = true; save(); renderProfile(); updateAll(); }));
[['roleSel', 'role'], ['sectorSel', 'sector'], ['yearsSel', 'years'], ['itYearsSel', 'itYears'], ['nowSel', 'now']].forEach(([id, k]) => $('#' + id).addEventListener('change', e => { P()[k] = e.target.value; P().touched = true; save(); renderProfile(); updateAll(); }));
$$('#introLevels button').forEach(b => b.addEventListener('click', () => { state.introLvl = b.dataset.lvl; save(); renderProfile(); }));
$('#introListen').addEventListener('click', () => speak(introText(state.introLvl)));
$('#introCopy').addEventListener('click', async () => { try { await navigator.clipboard.writeText(introText(state.introLvl)); toast('Introduction copied.'); } catch { toast('Copy is not available in this browser.'); } });

/* =========================================================
   INTERFACE TOUR + METHOD
   ========================================================= */
const TOUR = [
  ['① Test en cours', 'Elapsed time and the usual duration (30 to 45 minutes). Do not watch this clock — watch the task timer on the right.', 'Temps écoulé et durée habituelle. Regardez plutôt le minuteur de la tâche, à droite.'],
  ['② Progression', 'The four parts: Accueillir une personne · Consulter des documents · Transmettre des consignes · Recueillir des informations. “Validé” = finished. “En cours” = where you are now.', 'Les quatre parties du test. « Validé » = terminé, « En cours » = la partie actuelle.'],
  ['③ The task', 'The title and the situation: WHO you are, WHERE you are, WHO you talk to, and WHAT you must do. Read the last sentence twice — it is the instruction. The ↻ ▶ icons replay the instruction.', 'Le titre et la situation. Lisez deux fois la dernière phrase : c’est la consigne.'],
  ['④ Document associé / audio', 'A written document (email, table, message) or an audio document. Press play when you are ready. “Afficher le transcript” shows the text of the audio.', 'Un document écrit ou audio. « Afficher le transcript » affiche le texte de l’audio.'],
  ['⑤ Your answer', 'One answer (round buttons), several answers (square boxes — read how many), a text box, or the microphone: “Lancer l’enregistrement”, 60 seconds maximum.', 'Une réponse, plusieurs réponses (lisez combien), un texte ou un enregistrement de 60 secondes maximum.'],
  ['⑥ Valider / Je ne sais pas répondre', '“Valider ma réponse” sends your answer — you cannot come back. “Je ne sais pas répondre” skips the task: use it only as a last resort. A simple answer is always better than nothing.', '« Valider » envoie la réponse, sans retour possible. N’utilisez « Je ne sais pas répondre » qu’en dernier recours.'],
  ['⑦ Temps disponible & critères', 'The ring shows the time left for THIS task. When it reaches zero, the test moves on. Below, the “Critères d’évaluation” tell you exactly what gives points — read them before answering!', 'Le cercle indique le temps restant pour la tâche. Les critères d’évaluation disent ce qui rapporte des points : lisez-les avant de répondre !'],
  ['⑧ Surveillance', 'Your camera is active during the whole test. Stay in front of the screen, in a quiet room, without notes, translator or other people.', 'La caméra est active pendant tout le test : restez face à l’écran, dans une pièce calme, sans aide extérieure.']
];
$$('.hot').forEach(h => { const i = +h.dataset.hot; if (state.tour[i]) h.classList.add('seen'); h.addEventListener('click', () => { const t = TOUR[i]; $('#tourExplain').innerHTML = `<p class="mini-label">ZONE ${i + 1} OF 8</p><h3>${t[0]}</h3><p>${t[1]}</p><p class="fr">${t[2]}</p><button class="btn secondary compact" type="button" data-say="${esc(t[1])}">▶ Listen</button>`; state.tour[i] = true; h.classList.add('seen'); save(); updateAll(); }); });

const METHOD = [
  ['Read', 'Read the title and the last sentence: what must you DO?'],
  ['Criteria', 'Look at the criteria on the right: they are your checklist.'],
  ['Listen / read', 'Play the audio or read the document. Note names, numbers, times.'],
  ['Plan', 'Choose your route: start → key facts → action → check.'],
  ['Answer', 'Speak or write 2–4 clear, complete sentences.'],
  ['Validate', 'Check one fact, then press “Valider ma réponse”.']
];
$('#methodGrid').innerHTML = METHOD.map((m, i) => `<article><span>${i + 1}</span><h4>${m[0]}</h4><p>${m[1]}</p></article>`).join('');
const methodBtn = document.createElement('div'); methodBtn.className = 'button-row';
methodBtn.innerHTML = `<button class="btn secondary" type="button" data-say="${esc(METHOD.map(m => m[0] + '. ' + m[1]).join(' '))}">▶ Listen to the method</button><button class="btn primary" type="button" id="methodOk">✓ I know the method</button>`;
$('#methodGrid').after(methodBtn);
$('#methodOk').addEventListener('click', () => { state.methodOk = true; save(); updateAll(); toast('Great — use these six moves in every task.'); });

/* =========================================================
   CONTENT · THE FOUR PARTS
   ========================================================= */
const PARTS = [
/* ---------------- PART 1 ---------------- */
{ n: 1, fr: 'Accueillir une personne', en: 'Welcome a person', icon: '👋',
  what: 'You welcome someone — a patient, a visitor or a new colleague — present yourself and your role, find out what they need, and propose a clear next step.',
  whatFr: 'Vous accueillez quelqu’un (patient, visiteur, nouvelle collègue), vous vous présentez avec votre rôle, vous identifiez son besoin et vous proposez une suite claire.',
  steps: [['WELCOME', 'Greet the patient warmly.'], ['PRESENT', 'Say who you are and your role.'], ['IDENTIFY', 'Ask which doctor / what appointment.'], ['GUIDE', 'Card, form, waiting room…'], ['CHECK', 'Check that everything is clear.']],
  vocab: [
    { c: 'At reception', icon: '👋', items: [['welcome to…', 'bienvenue au…', 'Welcome to the Lys Cardiology Practice.'], ['to check in', 'enregistrer son arrivée', 'Could you check in at reception, please?'], ['the waiting room', 'la salle d’attente', 'Please take a seat in the waiting room.'], ['to take a seat', 'prendre place, s’asseoir', 'Please take a seat. The doctor will call you.'], ['to be running late', 'avoir du retard', 'Dr Lefebvre is running ten minutes late.']] },
    { c: 'The practice', icon: '🏥', items: [['a cardiology practice', 'un cabinet de cardiologie (⚠ not “a cabinet”)', 'I worked in a cardiology practice with three cardiologists.'], ['a cardiologist', 'un(e) cardiologue', 'Dr Delattre is a cardiologist.'], ['an appointment', 'un rendez-vous (⚠ not “a rendez-vous”)', 'You have an appointment at ten o’clock.'], ['the consulting room', 'le cabinet / la salle de consultation', 'The consulting room is at the end of the corridor.'], ['a new patient', 'un nouveau patient', 'You are a new patient, so I need some information.']] },
    { c: 'Patient details', icon: '🪪', items: [['surname · first name', 'nom de famille · prénom', 'Could I have your surname and your first name?'], ['date of birth', 'date de naissance', 'What is your date of birth, please?'], ['the health insurance card', 'la carte Vitale', 'Do you have your health insurance card — your carte Vitale?'], ['complementary health insurance', 'la mutuelle', 'Which complementary health insurance do you have?'], ['a referral letter', 'une lettre d’adressage (du médecin traitant)', 'Did your GP give you a referral letter?'], ['a GP (general practitioner)', 'un médecin généraliste / traitant', 'Who is your GP?']] },
    { c: 'Your role', icon: '💼', items: [['I worked as…', 'j’ai travaillé comme…', 'I worked as a medical secretary.'], ['I was responsible for…', 'j’étais responsable de…', 'I was responsible for the appointments.'], ['I dealt with…', 'je m’occupais de…', 'I dealt with patients every day.'], ['to register a patient', 'enregistrer / inscrire un patient', 'I registered new patients on the computer.'], ['to keep files up to date', 'tenir les dossiers à jour', 'I kept the medical files up to date.']] }
  ],
  phrases: [
    { f: '1 · Greet & welcome', items: [['Good morning, welcome to the Lys Cardiology Practice.', 'Bonjour, bienvenue au cabinet de cardiologie de la Lys.'], ['Hello, you must be Mr Holt. Nice to meet you.', 'Bonjour, vous devez être M. Holt. Enchantée.'], ['Good afternoon. How can I help you?', 'Bonjour. Que puis-je faire pour vous ?']] },
    { f: '2 · Present yourself', items: [['I’m Marie-Christine, the medical secretary.', 'Je suis Marie-Christine, la secrétaire médicale.'], ['I manage the appointments for the three cardiologists.', 'Je gère les rendez-vous des trois cardiologues.'], ['If you have any questions, you can ask me.', 'Si vous avez des questions, vous pouvez me les poser.']] },
    { f: '3 · Identify the need', items: [['Do you have an appointment?', 'Avez-vous un rendez-vous ?'], ['Which doctor are you here to see?', 'Quel médecin venez-vous voir ?'], ['Is this your first visit to the practice?', 'C’est votre première visite au cabinet ?']] },
    { f: '4 · Ask for documents', items: [['Could I have your health insurance card, please?', 'Puis-je avoir votre carte Vitale, s’il vous plaît ?'], ['Do you have your referral letter from your GP?', 'Avez-vous la lettre de votre médecin traitant ?'], ['Could you fill in this form, please?', 'Pourriez-vous remplir ce formulaire, s’il vous plaît ?']] },
    { f: '5 · Propose & guide', items: [['Please take a seat in the waiting room.', 'Installez-vous dans la salle d’attente, je vous prie.'], ['First, I need your card. Then, please fill in this form.', 'D’abord, j’ai besoin de votre carte. Ensuite, remplissez ce formulaire.'], ['Dr Lefebvre will call you in a few minutes.', 'Le Dr Lefebvre va vous appeler dans quelques minutes.']] },
    { f: '6 · Check & close', items: [['Is everything clear?', 'Est-ce que tout est clair ?'], ['I’m sorry, the doctor is running about ten minutes late.', 'Je suis désolée, le médecin a environ dix minutes de retard.'], ['Would you like a glass of water while you wait?', 'Voulez-vous un verre d’eau en attendant ?']] }
  ],
  grammar: { title: 'Present simple for jobs and roles', intro: 'Use the present simple to say what people do at work. With he / she / it, add -s. Questions use do / does + base verb. And remember: I is always a capital letter.', introFr: 'Le présent simple sert à décrire le travail de chacun. Avec he / she / it, on ajoute -s. Questions : do / does + verbe de base. Et I prend toujours une majuscule.',
    table: [['I / you / we / they', 'The secretaries answer the phone.'], ['he / she / it + s', 'Dr Lefebvre sees patients every morning.'], ['Do … ? / Does … ?', 'Does Dr Delattre work on Fridays?'], ['who + verb agrees', 'The doctors, who work together, share the waiting room.']],
    note: 'From your test: “i went” → “I went” · “my two sons who lives” → “who live”.',
    quiz: [{ q: 'Dr Lefebvre ___ patients every morning.', o: ['sees', 'see', 'seeing'], h: 'Dr Lefebvre = she → add -s.', e: 'She sees…' },
      { q: 'Which sentence is correct?', o: ['I am the medical secretary.', 'i am the medical secretary.', 'I the medical secretary.'], h: 'Capital I + a verb (am).', e: 'Capital I and the verb “am”.' },
      { q: '___ Dr Delattre work on Fridays?', o: ['Does', 'Do', 'Is'], h: 'he → does + base verb.', e: 'Does he work…?' },
      { q: 'The three cardiologists ___ the same waiting room.', o: ['share', 'shares', 'sharing'], h: 'cardiologists = they.', e: 'They share — no -s.' },
      { q: 'The new patient ___ to fill in a form.', o: ['needs', 'need', 'needing'], h: 'the new patient = he / she.', e: 'He / she needs…' },
      { q: 'Where ___ the waiting room?', o: ['is', 'does', 'are'], h: 'Questions with BE: is + subject.', e: 'Where is the waiting room?' }] },
  order: [{ s: 'I manage the appointments for the three cardiologists.', fr: 'Je gère les rendez-vous des trois cardiologues.' }, { s: 'Could I have your health insurance card, please?', fr: 'Puis-je avoir votre carte Vitale, s’il vous plaît ?' }, { s: 'Please take a seat in the waiting room.', fr: 'Installez-vous dans la salle d’attente, je vous prie.' }, { s: 'Is this your first visit to the practice?', fr: 'C’est votre première visite au cabinet ?' }],
  tasks: [
    { id: 'p1t1', part: 1, type: 'single', scen: 'SITUATION · CARDIOLOGY PRACTICE · MONDAY MORNING', title: 'Welcome a new patient',
      context: 'You are the medical secretary at the Lys Cardiology Practice, with three cardiologists. A patient arrives at reception.',
      audio: 'Hello, I’m James Holt. I have an appointment with Dr Lefebvre at ten o’clock. It’s my first visit here.', instruction: 'Choose the most appropriate first response.',
      opts: ['Good morning, Mr Holt, welcome! I’m Marie-Christine, the medical secretary. As it’s your first visit, could I have your health insurance card, please?', 'The doctor is very busy today. Sit down and wait.', 'Yes. Ten o’clock. Waiting room.', 'You are early. Come back at ten.'], ans: 0, time: 90,
      criteria: ['You welcome the patient warmly and professionally.', 'You present yourself and your role.', 'You propose a clear next step.'],
      hint: 'Look for three things: a greeting + who you are + a next step.', answer: 'The first answer welcomes Mr Holt, presents you and starts his registration. The others are rude, too short or do not help.' },
    { id: 'p1t2', part: 1, type: 'multi', scen: 'SITUATION · RECEPTION · NEW PATIENT', title: 'Register a new patient',
      context: 'Mr Holt is a new patient. You must create his file on the practice computer.', audio: 'What information do you need from me? I have my passport, my carte Vitale and a letter from my GP.',
      instruction: 'Choose the TWO questions that help you create his patient file. Select exactly two answers.',
      opts: ['What is your date of birth, please?', 'Could I have your current address and phone number?', 'How much do you earn?', 'Why did you choose Dr Lefebvre and not another doctor?'], ans: [0, 1], time: 90,
      criteria: ['You ask for the information needed for the patient file.', 'Your questions are polite and appropriate.'],
      hint: 'Which information do you type into a new patient file?', answer: 'Date of birth, address and phone number go into the patient file. Questions about money or personal choices are not appropriate.' },
    { id: 'p1t3', part: 1, type: 'oral', scen: 'SITUATION · RECEPTION', title: 'Welcome Mr Holt and explain the first steps',
      context: 'Mr Holt, a new patient, is at your desk. He has an appointment with Dr Lefebvre at 10:00.', instruction: 'Welcome him, present yourself and your role, and explain the next two steps: his health insurance card and the patient form. Then tell him where to wait. Speak in 3 to 5 sentences.', time: 150,
      criteria: ['You welcome Mr Holt and present yourself.', 'You explain the two steps in a clear order.', 'You tell him where to wait and check that he has understood.'],
      hint: 'Route: Welcome → Who I am → First, your card… → Then, the form… → waiting room → Is everything clear?',
      models: { a2: 'Good morning, Mr Holt, and welcome to the practice. I’m Marie-Christine, the medical secretary. First, could I have your health insurance card, please? Then, please fill in this form with your address and your date of birth. After that, you can take a seat in the waiting room. Dr Lefebvre will call you.',
        b1: 'Good morning, Mr Holt, and welcome to the Lys Cardiology Practice. I’m Marie-Christine, the medical secretary, and I manage the appointments for the three cardiologists. As it’s your first visit, I’ll need your health insurance card and your referral letter first, and then I’ll ask you to fill in this short patient form. When you’ve finished, please take a seat in the waiting room — Dr Lefebvre will call you in a few minutes. Is everything clear?' } }
  ] },
/* ---------------- PART 2 ---------------- */
{ n: 2, fr: 'Consulter des documents', en: 'Consult documents', icon: '📄',
  what: 'You read a professional document — an email, the doctors’ appointment diary, a referral letter — find the useful information, compare the options and justify your choice.',
  whatFr: 'Vous lisez un document professionnel (e-mail, agenda des médecins, lettre du médecin traitant), vous trouvez l’information utile, vous comparez les options et vous justifiez votre choix.',
  steps: [['QUESTION', 'Read the question first.'], ['CONSTRAINTS', 'Note the conditions: doctor, day, time, status.'], ['SCAN', 'Find those words in the document.'], ['ELIMINATE', 'Cross out what does not fit.'], ['JUSTIFY', 'Choose and say why: because…']],
  vocab: [
    { c: 'Documents', icon: '📄', items: [['the appointment diary', 'l’agenda des rendez-vous', 'I checked the appointment diary on the computer.'], ['a referral letter', 'une lettre d’adressage', 'The GP sent a referral letter.'], ['a prescription', 'une ordonnance (⚠ not “an ordinance”)', 'Please bring your prescription.'], ['a medical report', 'un compte rendu médical', 'Dr Delattre dictated the medical report.'], ['a form', 'un formulaire', 'Please fill in this form.'], ['an attachment', 'une pièce jointe', 'The test results are in the attachment.']] },
    { c: 'Status', icon: '🚦', items: [['available · a free slot', 'disponible · un créneau libre', 'There is a free slot on Thursday at 3 p.m.'], ['booked', 'réservé / pris', 'The 2:30 appointment is already booked.'], ['fully booked', 'complet', 'Dr Vandamme is fully booked this week.'], ['cancelled', 'annulé', 'Mrs Walsh’s appointment was cancelled.'], ['urgent', 'urgent', 'The GP says it is urgent.']] },
    { c: 'Cardiology tests', icon: '❤️', items: [['an ECG', 'un électrocardiogramme', 'The doctor does an ECG at every visit.'], ['an echocardiogram (a heart scan)', 'une échographie cardiaque', 'Mrs Walsh needs an echocardiogram.'], ['a stress test', 'une épreuve d’effort', 'The stress test takes about one hour.'], ['a Holter monitor', 'un Holter (24 h)', 'He wears the Holter monitor for 24 hours.'], ['blood pressure', 'la tension artérielle', 'The doctor checks your blood pressure.'], ['a follow-up appointment', 'un rendez-vous de suivi', 'She needs a follow-up appointment in six months.']] }
  ],
  phrases: [
    { f: '1 · Locate the information', items: [['According to the email, …', 'D’après l’e-mail, …'], ['The diary shows that…', 'L’agenda montre que…'], ['In the third row, I can see that…', 'À la troisième ligne, je vois que…']] },
    { f: '2 · Compare', items: [['The Thursday slot is more convenient than the Tuesday one.', 'Le créneau du jeudi est plus pratique que celui du mardi.'], ['It is the only afternoon appointment with Dr Lefebvre.', 'C’est le seul rendez-vous l’après-midi avec le Dr Lefebvre.'], ['Both slots are available, but…', 'Les deux créneaux sont disponibles, mais…']] },
    { f: '3 · Justify', items: [['I can offer you Thursday at 3 p.m. because it is in the afternoon.', 'Je peux vous proposer jeudi à 15 h, car c’est l’après-midi.'], ['This slot fits because it is with your cardiologist.', 'Ce créneau convient car il est avec votre cardiologue.'], ['That’s why I chose…', 'C’est pourquoi j’ai choisi…']] },
    { f: '4 · Contrast & warn', items: [['However, the Wednesday slot is already booked.', 'Cependant, le créneau de mercredi est déjà pris.'], ['Please note: the practice is closed on Saturdays.', 'Attention : le cabinet est fermé le samedi.'], ['Unfortunately, Dr Vandamme is fully booked this week.', 'Malheureusement, le Dr Vandamme est complet cette semaine.']] }
  ],
  grammar: { title: 'Compare and justify: comparatives + because / so / however', intro: 'Short adjectives: + -er than (later, earlier, sooner). Long adjectives: more + adjective (more convenient, more urgent). Then connect your ideas: because (reason), so (result), however (contrast).', introFr: 'Adjectifs courts : -er than. Adjectifs longs : more + adjectif. Puis reliez vos idées : because (cause), so (conséquence), however (opposition).',
    table: [['short: -er than', 'The 3 p.m. slot is later than the 9:30 slot.'], ['long: more … than', 'An afternoon appointment is more convenient for her.'], ['the only / the -est', 'It is the only free slot. It is the earliest appointment.'], ['because · so · however', 'It is booked, so I can’t offer it. However, Thursday is free.']],
    note: 'In the test, a choice + because + a fact from the document = a justified answer.',
    quiz: [{ q: 'The 3 p.m. appointment is ___ than the 9:30 appointment.', o: ['later', 'more late', 'latest'], h: 'late is a short adjective.', e: 'later than' },
      { q: 'An afternoon slot is ___ for Mrs Walsh than a morning slot.', o: ['more convenient', 'convenienter', 'most convenient'], h: 'convenient is long.', e: 'more convenient than' },
      { q: 'The Wednesday slot is booked, ___ I can’t offer it.', o: ['so', 'because', 'however'], h: 'This is a result.', e: 'so = result' },
      { q: 'I offered Thursday ___ it is in the afternoon.', o: ['because', 'so', 'but'], h: 'This is a reason.', e: 'because = reason' },
      { q: 'Slot A is available. ___, it is in the morning.', o: ['However', 'Because', 'So'], h: 'This is a contrast.', e: 'However = contrast' },
      { q: 'Slot C is ___ afternoon appointment with Dr Lefebvre.', o: ['the only', 'only', 'the most only'], h: 'the only + noun', e: 'the only afternoon appointment' }] },
  order: [{ s: 'The diary shows that the Wednesday slot is booked.', fr: 'L’agenda montre que le créneau de mercredi est pris.' }, { s: 'I can offer you Thursday at three because it is in the afternoon.', fr: 'Je peux vous proposer jeudi à 15 h car c’est l’après-midi.' }, { s: 'However, Dr Vandamme is fully booked this week.', fr: 'Cependant, le Dr Vandamme est complet cette semaine.' }],
  tasks: (() => {
    const doc = `<p><em>From: Karen Walsh · Subject: Follow-up echocardiogram</em><br><em>“Hello, Dr Lefebvre asked me to come back for a follow-up echocardiogram before the end of the month. I would like to see Dr Lefebvre again, please. I work every morning, so I need an appointment in the afternoon. What can you offer me? Thank you, Karen Walsh”</em></p>
<table><tr><th>Slot</th><th>Day</th><th>Time</th><th>Cardiologist</th><th>Status</th></tr>
<tr><td>A</td><td>Tuesday 24</td><td>9:30</td><td>Dr Lefebvre</td><td>Available</td></tr>
<tr><td>B</td><td>Wednesday 25</td><td>14:30</td><td>Dr Lefebvre</td><td class="full">Booked</td></tr>
<tr><td>C</td><td>Thursday 26</td><td>15:00</td><td>Dr Lefebvre</td><td>Available</td></tr>
<tr><td>D</td><td>Friday 27</td><td>16:00</td><td>Dr Delattre</td><td>Available</td></tr></table>`;
    return [
      { id: 'p2t1', part: 2, type: 'single', scen: 'SITUATION · APPOINTMENT DIARY', title: 'Choose the right appointment for Mrs Walsh', context: 'A patient, Mrs Walsh, sends an email. You check the cardiologists’ diary for next week.', doc, instruction: 'Which slot should you offer Mrs Walsh?',
        opts: ['Slot A', 'Slot B', 'Slot C', 'Slot D'], ans: 2, time: 120, criteria: ['You identify all of Mrs Walsh’s constraints.', 'You choose the only slot that matches them.'],
        hint: 'Three constraints: Dr Lefebvre · afternoon · available.', answer: 'Slot C: Dr Lefebvre, in the afternoon (15:00) and available. A is in the morning, B is booked, D is with Dr Delattre.' },
      { id: 'p2t2', part: 2, type: 'multi', scen: 'SITUATION · APPOINTMENT DIARY', title: 'Check the information in the diary', context: 'Look at the same document again.', doc, instruction: 'Select the TWO statements that are true. Select exactly two answers.',
        opts: ['Slot B is already booked.', 'Slot A is in the afternoon.', 'Slot D is with Dr Delattre.', 'Slot C is booked.'], ans: [0, 2], time: 100, criteria: ['You read the diary accurately.', 'You check every option against the document.'],
        hint: 'Treat each sentence as TRUE or FALSE. Check the “Time”, “Cardiologist” and “Status” columns.', answer: 'B is booked (true) and D is with Dr Delattre (true). A is at 9:30 (morning) and C is available.' },
      { id: 'p2t3', part: 2, type: 'write', scen: 'SITUATION · REPLY BY EMAIL', title: 'Reply to Mrs Walsh', context: 'Now answer Mrs Walsh’s email.', doc, instruction: 'Write 2 to 3 sentences: offer an appointment and explain why it is suitable.', time: 240,
        keywords: [['thursday', 'slot c', '26'], ['15', '3 p', '3pm', '3:00', 'three', 'afternoon'], ['lefebvre'], ['because', ' as ', 'since', ' so ']], kwLabels: ['the day (Thursday 26)', 'the time (3 p.m. / afternoon)', 'the doctor (Dr Lefebvre)', 'a justification (because…)'], threshold: 3,
        criteria: ['You offer one appointment clearly.', 'You justify your choice with facts from the diary.', 'Your email is polite and well organised.'], hint: 'Dear Mrs Walsh, + I can offer you… + because… + bring your card + closing.',
        models: { a2: 'Dear Mrs Walsh, I can offer you an appointment with Dr Lefebvre on Thursday 26 at 3 p.m. It is in the afternoon, so it is perfect for you. Please bring your health insurance card. Best regards, Marie-Christine, medical secretary',
          b1: 'Dear Mrs Walsh, thank you for your email. I can offer you an appointment with Dr Lefebvre on Thursday 26 at 3 p.m. for your follow-up echocardiogram — it’s the only afternoon slot with Dr Lefebvre before the end of the month, because the Wednesday slot is already booked. Please don’t forget to bring your health insurance card and your previous results. Kind regards, Marie-Christine, medical secretary' } }
    ];
  })() },
/* ---------------- PART 3 ---------------- */
{ n: 3, fr: 'Transmettre des consignes', en: 'Pass on instructions', icon: '📢',
  what: 'You receive instructions from someone (often a doctor) and pass them on clearly to another person — a patient or a colleague — in the right order, with the key facts, then check that they understood.',
  whatFr: 'Vous recevez des consignes (souvent d’un médecin) et vous les transmettez clairement à une autre personne (patient ou collègue), dans le bon ordre, avec les faits essentiels, puis vous vérifiez qu’elle a compris.',
  steps: [['SOURCE', '“Dr Lefebvre asked me to tell you…”'], ['WHAT & WHEN', 'Give the change, the day and the time.'], ['ACTIONS', 'Give the instructions in order.'], ['WHY', 'Add the reason in a few words.'], ['CHECK', '“Is that clear? Any questions?”']],
  vocab: [
    { c: 'Changing appointments', icon: '📅', items: [['to move / to reschedule', 'déplacer / reporter (un rendez-vous)', 'We need to move your appointment to Thursday.'], ['to cancel', 'annuler', 'Mr Hughes cancelled his appointment.'], ['instead of', 'au lieu de', 'on Thursday instead of Wednesday'], ['earlier · later', 'plus tôt · plus tard', 'The appointment is half an hour earlier.'], ['to confirm', 'confirmer', 'Could you confirm the new time, please?'], ['to be called away', 'être appelé(e) en urgence', 'Dr Lefebvre was called away to the hospital.']] },
    { c: 'Before the test', icon: '🩺', items: [['to arrive 15 minutes early', 'arriver 15 minutes en avance', 'Please arrive fifteen minutes early.'], ['comfortable sports shoes', 'des chaussures de sport confortables', 'Wear comfortable sports shoes for the stress test.'], ['a light breakfast', 'un petit-déjeuner léger', 'Have a light breakfast only.'], ['your list of medicines', 'la liste de vos médicaments', 'Bring the list of your medicines.'], ['to bring', 'apporter', 'Don’t forget to bring your card.']] },
    { c: 'Passing on', icon: '📨', items: [['to pass on', 'transmettre', 'Could you pass this on to Sophie?'], ['a reminder', 'un rappel', 'This is a reminder about your stress test.'], ['to tell someone to…', 'dire à quelqu’un de…', 'The doctor told me to call you.'], ['to ask someone to…', 'demander à quelqu’un de…', 'She asked me to inform you.'], ['to remind someone to…', 'rappeler à quelqu’un de…', 'Please remind him to bring his prescription.']] }
  ],
  phrases: [
    { f: '1 · Introduce the source', items: [['I’m calling from the Lys Cardiology Practice.', 'J’appelle du cabinet de cardiologie de la Lys.'], ['Dr Lefebvre asked me to tell you that…', 'Le Dr Lefebvre m’a demandé de vous dire que…'], ['I have a message from Dr Lefebvre.', 'J’ai un message du Dr Lefebvre.']] },
    { f: '2 · Give instructions', items: [['Please arrive fifteen minutes early.', 'Merci d’arriver quinze minutes en avance.'], ['Please make sure you wear comfortable shoes.', 'Assurez-vous de porter des chaussures confortables.'], ['Don’t forget to bring your list of medicines.', 'N’oubliez pas d’apporter la liste de vos médicaments.']] },
    { f: '3 · Put it in order', items: [['First, … Then, … Finally, …', 'D’abord… Ensuite… Enfin…'], ['Before you come, …', 'Avant de venir, …'], ['When you arrive, …', 'En arrivant, …']] },
    { f: '4 · Explain why', items: [['…because Dr Lefebvre has an emergency at the hospital.', '…car le Dr Lefebvre a une urgence à l’hôpital.'], ['…so that the test can start on time.', '…pour que l’examen puisse commencer à l’heure.'], ['The reason is that…', 'La raison est que…']] },
    { f: '5 · Check', items: [['Is that clear?', 'Est-ce que c’est clair ?'], ['Do you have any questions?', 'Avez-vous des questions ?'], ['Could you repeat the new time, just to check?', 'Pouvez-vous me répéter le nouvel horaire, pour vérifier ?']] }
  ],
  grammar: { title: 'Pass on instructions: say / tell / ask + to', intro: 'SAY + (that): she said that… · TELL + person: she told me that… · ASK / TELL + person + TO + verb: she asked me to call… · Negative: told him NOT TO… · Direct instructions: Please bring… / Don’t forget to…', introFr: 'SAY sans personne, TELL + personne, ASK / TELL + personne + TO + verbe. Négatif : NOT TO + verbe.',
    table: [['say (that)', 'Dr Lefebvre said that the test is on Thursday.'], ['tell + person', 'Dr Lefebvre told me that the test is on Thursday.'], ['ask / tell + person + to', 'She asked me to call Mr Holt.'], ['not to', 'She told him not to have a big breakfast.']],
    note: 'Lesson 7 reminder: you SAY something, you TELL someone.',
    quiz: [{ q: 'Dr Lefebvre ___ me that the test is on Thursday.', o: ['told', 'said', 'asked'], h: 'There is a person (me) after the verb.', e: 'tell + person' },
      { q: 'Dr Lefebvre ___ that the test is on Thursday.', o: ['said', 'told', 'asked'], h: 'No person after the verb.', e: 'say (that)' },
      { q: 'She asked me ___ Mr Holt.', o: ['to call', 'call', 'calling'], h: 'ask + person + to + verb', e: 'asked me to call' },
      { q: 'She told him ___ a big breakfast.', o: ['not to have', 'to not having', 'don’t have'], h: 'Negative instruction: not to + verb.', e: 'not to have' },
      { q: '___ forget to bring your health insurance card.', o: ['Don’t', 'Not', 'No'], h: 'Negative imperative.', e: 'Don’t forget…' },
      { q: 'First, arrive fifteen minutes early. ___, go to reception.', o: ['Then', 'After', 'Before'], h: 'Sequence word for the 2nd step.', e: 'First… Then…' }] },
  order: [{ s: 'Dr Lefebvre asked me to tell you that your test has changed.', fr: 'Le Dr Lefebvre m’a demandé de vous dire que votre examen a changé.' }, { s: 'Please make sure you wear comfortable shoes.', fr: 'Assurez-vous de porter des chaussures confortables.' }, { s: 'Don’t forget to bring your list of medicines.', fr: 'N’oubliez pas d’apporter la liste de vos médicaments.' }],
  tasks: (() => {
    const audio = 'Hi Marie-Christine, it’s Dr Lefebvre. I have to go to the hospital on Wednesday morning, so I need to move Mr Holt’s stress test. It will be on Thursday at nine thirty, not on Wednesday at ten. Please call him and ask him to arrive fifteen minutes early, to wear comfortable sports shoes, and to bring his list of medicines and his health insurance card. He should have a light breakfast only. Thank you!';
    return [
      { id: 'p3t1', part: 3, type: 'multi', scen: 'SITUATION · VOICE MESSAGE FROM A CARDIOLOGIST', title: 'Catch the key information', context: 'Dr Lefebvre, one of the three cardiologists, leaves you a voice message.', audio, instruction: 'Select the TWO correct pieces of information. Select exactly two answers.',
        opts: ['The stress test is now on Thursday at 9:30.', 'The stress test is still on Wednesday.', 'Mr Holt must arrive fifteen minutes early.', 'Mr Holt must not eat breakfast at all.'], ans: [0, 2], time: 120,
        criteria: ['You identify the new day and time.', 'You identify an instruction for the patient.'], hint: 'Listen for the new day, the time and what Mr Holt must do.', answer: 'Thursday at 9:30 (not Wednesday at 10) and arrive 15 minutes early. He can have a light breakfast.' },
      { id: 'p3t2', part: 3, type: 'single', scen: 'SITUATION · THE PATIENT CALLS', title: 'Correct a misunderstanding', context: 'Before you can call him, Mr Holt phones the practice.', audio: 'Hello, it’s James Holt. I just want to check: my stress test is on Wednesday at ten, is that right?', instruction: 'Choose the best reply.',
        opts: ['Actually, it has changed: Dr Lefebvre moved your stress test to Thursday at 9:30, so please don’t come on Wednesday.', 'Yes, that’s right. See you on Wednesday!', 'I don’t know. Ask the doctor.', 'No. Thursday.'], ans: 0, time: 90,
        criteria: ['You correct the information calmly.', 'You give the exact new day and time.', 'You explain the consequence.'], hint: 'Correct + exact information + consequence.', answer: 'The first reply corrects the information politely, gives the exact new time and explains the consequence.' },
      { id: 'p3t3', part: 3, type: 'oral', scen: 'SITUATION · PASS ON THE INSTRUCTIONS', title: 'Pass on Dr Lefebvre’s instructions to Mr Holt', context: 'Mr Holt is still on the phone. You have Dr Lefebvre’s message in your notes.', audio, audioLabel: 'Replay Dr Lefebvre’s message', instruction: 'Pass on Dr Lefebvre’s instructions to Mr Holt in 3 to 5 sentences. Check that he has understood.', time: 150,
        criteria: ['You say who the message is from.', 'You give the new day, the time and the instructions in order.', 'You check that Mr Holt has understood.'], hint: 'Dr Lefebvre asked me to… → Thursday 9:30 → 15 min early → sports shoes → medicines + card → light breakfast → Is that clear?',
        models: { a2: 'Mr Holt, I have a message from Dr Lefebvre. Your stress test is now on Thursday at 9:30, not on Wednesday. Please arrive fifteen minutes early and wear comfortable sports shoes. Don’t forget to bring your list of medicines and your health insurance card. Please have a light breakfast only. Is that clear?',
          b1: 'Mr Holt, Dr Lefebvre asked me to call you because there’s a change: she has to go to the hospital on Wednesday, so your stress test has been moved to Thursday at 9:30 instead of Wednesday at 10. Could you arrive about fifteen minutes early, wearing comfortable sports shoes? Please remember to bring your list of medicines and your health insurance card, and have only a light breakfast that morning. Could you repeat the new day and time, just to check?' } }
    ];
  })() },
/* ---------------- PART 4 ---------------- */
{ n: 4, fr: 'Recueillir des informations', en: 'Collect information', icon: '☎️',
  what: 'You collect information from someone — on the phone or at reception — ask the right questions, check names, dates and numbers, and write the details down accurately.',
  whatFr: 'Vous recueillez des informations (au téléphone ou à l’accueil), vous posez les bonnes questions, vous vérifiez noms, dates et numéros et vous notez les détails avec précision.',
  steps: [['6 BOXES', 'NAME · DATE OF BIRTH · PHONE · DOCTOR · REASON · WHEN / URGENT?'], ['ASK', 'One question at a time.'], ['CHECK', 'Ask to spell names, repeat numbers and dates.'], ['READ BACK', '“Let me read that back to you.”'], ['NEXT STEP', 'Offer an appointment or a call back.']],
  vocab: [
    { c: 'On the phone', icon: '☎️', items: [['the caller', 'la personne qui appelle', 'The caller is a new patient.'], ['to hold (the line)', 'patienter (au téléphone)', 'Could you hold the line, please?'], ['to spell', 'épeler', 'Could you spell your surname, please?'], ['to call back', 'rappeler', 'I’ll call you back this afternoon.'], ['to read back', 'relire / répéter pour vérifier', 'Let me read that back to you.']] },
    { c: 'Dates & numbers', icon: '🔢', items: [['14/03/1958', 'le 14 mars 1958', 'the fourteenth of March, nineteen fifty-eight'], ['06 12 34 56 78', 'un numéro de portable', 'oh six, twelve, thirty-four, fifty-six, seventy-eight'], ['a postcode', 'un code postal', 'The postcode is 59930.'], ['a mobile number', 'un numéro de portable', 'Could I have your mobile number?'], ['an email address', 'une adresse e-mail', 'Could you spell your email address?']] },
    { c: 'The request', icon: '📝', items: [['the reason for the visit', 'le motif de la consultation', 'What is the reason for your visit?'], ['a check-up', 'un bilan / un contrôle', 'He needs a check-up once a year.'], ['palpitations', 'des palpitations', 'My GP sent me because I have palpitations.'], ['high blood pressure', 'de l’hypertension', 'She has high blood pressure.'], ['the first available appointment', 'le premier rendez-vous disponible', 'The first available appointment is on Tuesday.'], ['within two weeks', 'sous quinze jours', 'The GP wants an appointment within two weeks.']] }
  ],
  phrases: [
    { f: '1 · Ask for identity', items: [['Could I have your surname, please?', 'Puis-je avoir votre nom de famille, s’il vous plaît ?'], ['Could you spell it, please?', 'Pourriez-vous l’épeler, s’il vous plaît ?'], ['What is your date of birth?', 'Quelle est votre date de naissance ?'], ['Could I have a phone number where I can reach you?', 'Puis-je avoir un numéro pour vous joindre ?']] },
    { f: '2 · Ask about the request', items: [['What is the reason for your appointment?', 'Quel est le motif du rendez-vous ?'], ['Who is your GP?', 'Qui est votre médecin traitant ?'], ['Do you have a referral letter?', 'Avez-vous une lettre de votre médecin ?'], ['Have you seen a cardiologist before?', 'Avez-vous déjà vu un cardiologue ?']] },
    { f: '3 · Check the details', items: [['Sorry, did you say fifteen or fifty?', 'Pardon, vous avez dit quinze ou cinquante ?'], ['Let me read that back to you.', 'Je vous relis les informations.'], ['So, if I understand correctly, …', 'Donc, si j’ai bien compris, …']] },
    { f: '4 · Next step', items: [['The first available appointment is on Tuesday at 2 p.m.', 'Le premier rendez-vous disponible est mardi à 14 h.'], ['If it’s an emergency, please call 15 or 112.', 'En cas d’urgence, appelez le 15 ou le 112.'], ['Is there anything else I can do for you?', 'Puis-je faire autre chose pour vous ?']] }
  ],
  grammar: { title: 'Ask the right question: be · do / does · did · have you…?', intro: 'Choose the auxiliary according to the time. BE: Is it urgent? · Present: Do you have…? · Past: When did it start? · Present perfect: Have you seen a cardiologist before? · Dates: the fourteenth of March · for + duration / since + starting point.', introFr: 'L’auxiliaire dépend du temps : BE, DO/DOES (présent), DID (passé), HAVE (present perfect). Dates : the fourteenth of March. For + durée / since + point de départ.',
    table: [['BE', 'Is it urgent?'], ['present: do / does', 'Do you have a referral letter?'], ['past: did + base verb', 'When did the palpitations start?'], ['present perfect', 'Have you seen a cardiologist before?']],
    note: 'Lesson 2 reminder: for two weeks / since Monday. Dates: 14/03 = the fourteenth of March.',
    quiz: [{ q: 'When ___ the palpitations start?', o: ['did', 'does', 'has'], h: 'Past + base verb “start”.', e: 'When did they start?' },
      { q: '___ you seen a cardiologist before?', o: ['Have', 'Did', 'Do'], h: '“seen” = past participle.', e: 'Have you seen…?' },
      { q: 'She ___ palpitations since Monday.', o: ['has had', 'had', 'has'], h: 'since → present perfect.', e: 'has had… since' },
      { q: '___ you have your health insurance card?', o: ['Do', 'Are', 'Does'], h: 'you → do + base verb.', e: 'Do you have…?' },
      { q: 'The GP wants an appointment ___ two weeks.', o: ['within', 'since', 'during'], h: 'a maximum delay.', e: 'within two weeks' },
      { q: 'Could you ___ your surname, please?', o: ['spell', 'to spell', 'spelling'], h: 'could + base verb.', e: 'Could you spell…?' }] },
  order: [{ s: 'Could you spell your surname, please?', fr: 'Pourriez-vous épeler votre nom, s’il vous plaît ?' }, { s: 'What is the reason for your appointment?', fr: 'Quel est le motif du rendez-vous ?' }, { s: 'Let me read that back to you.', fr: 'Je vous relis les informations.' }],
  tasks: (() => {
    const audio = 'Hello, is that the cardiology practice? My name is Margaret Price — that’s P, R, I, C, E. I’d like to make an appointment with a cardiologist. My GP, Dr Morel, sent me because I have palpitations. My date of birth is the fourteenth of March, nineteen fifty-eight. My mobile number is oh six, twelve, thirty-four, fifty-six, seventy-eight. I’m free any afternoon, but my GP wants me to see a cardiologist within two weeks.';
    return [
      { id: 'p4t1', part: 4, type: 'form', formHead: '🩺 NEW PATIENT — APPOINTMENT REQUEST', scen: 'SITUATION · PHONE CALL AT THE PRACTICE', title: 'Complete the appointment request', context: 'You are answering the phone at the cardiology practice. A new patient calls.', audio, instruction: 'Listen and complete the form with the key information.', time: 210,
        fields: [{ l: 'Surname', a: ['price'], m: 'Margaret PRICE' }, { l: 'Date of birth', a: ['1958', '14 03', '14 march', 'march 14'], m: '14/03/1958' }, { l: 'Mobile', a: ['06 12 34 56 78', '0612345678', '0612', '12 34 56'], m: '06 12 34 56 78' }, { l: 'Referring GP', a: ['morel'], m: 'Dr Morel' }, { l: 'Reason', a: ['palpitation'], m: 'Palpitations' }, { l: 'Availability / delay', a: ['afternoon', 'two weeks', '2 weeks', '15', 'quinze'], m: 'Any afternoon · within two weeks' }],
        criteria: ['You record the name, date and number accurately.', 'You identify the reason and the referring doctor.', 'You note the availability and the delay.'], hint: 'Listen once for the general idea, then a second time for the spelling, the date and the numbers.', answer: 'Margaret PRICE · 14/03/1958 · 06 12 34 56 78 · GP: Dr Morel · palpitations · any afternoon, within two weeks.' },
      { id: 'p4t2', part: 4, type: 'single', scen: 'SITUATION · PHONE CALL AT THE PRACTICE', title: 'Check a detail you did not hear', context: 'During the call, you did not hear the year of birth clearly.', instruction: 'What is the best thing to say?',
        opts: ['Sorry, could you repeat your year of birth, please?', 'What?', 'Your date of birth is not important.', 'Send me a letter with everything, please.'], ans: 0, time: 75,
        criteria: ['You ask for clarification politely.', 'Your question targets the missing detail.'], hint: 'Polite + precise.', answer: 'A polite, precise clarification question is the professional choice. “What?” is impolite, and the date of birth is essential for the patient file.' },
      { id: 'p4t3', part: 4, type: 'write', scen: 'SITUATION · NOTE FOR THE CARDIOLOGIST', title: 'Write a note for Dr Delattre', context: 'Dr Delattre has a free slot next week. Write a short note so he can decide.', audio, audioLabel: 'Replay the call', instruction: 'Write 2 to 3 sentences (or bullet points) with all the essential information.', time: 240,
        keywords: [['price', 'margaret'], ['1958', '14'], ['06', '0612', '12 34'], ['morel'], ['palpitation'], ['afternoon'], ['two weeks', '2 weeks', 'within', 'urgent', 'soon']], kwLabels: ['the name', 'the date of birth', 'the phone number', 'the GP', 'the reason', 'the availability', 'the delay'], threshold: 5,
        criteria: ['Your note contains the essential facts.', 'Names, dates and numbers are correct.', 'The doctor knows what to do.'], hint: 'WHO + date of birth + phone · GP · WHY · WHEN (afternoons, within two weeks).',
        models: { a2: 'New patient: Margaret Price, born on 14/03/1958, mobile 06 12 34 56 78. Her GP, Dr Morel, sent her because she has palpitations. She is free in the afternoon. She needs an appointment within two weeks.',
          b1: 'New patient request: Margaret Price (born 14/03/1958, mobile 06 12 34 56 78), referred by her GP, Dr Morel, for palpitations. Dr Morel would like her to see a cardiologist within two weeks, and she is available any afternoon — could I book her into your free slot next week?' } }
    ];
  })() }
];

/* ---------------- Full simulation (new situations) ---------------- */
const SIM = [
  { id: 's1', part: 1, type: 'oral', scen: 'PART 1 · INTRODUCTION', title: 'Introduce yourself and your professional background', context: 'Before the professional situations, the test asks you to present yourself.', instruction: 'Say your name, where you live, your former jobs and what you were responsible for, and what you do today. Speak for about 45 to 60 seconds.', time: 150,
    criteria: ['You present yourself clearly.', 'You describe your former jobs with the past simple.', 'You link your ideas (and, before that, because, today…).'], hint: 'Use your introduction from Step 1. Past simple for your career, present for today.', models: { a2: () => introText('a2'), b1: () => introText('b1') } },
  { id: 's2', part: 1, type: 'single', scen: 'PART 1 · RECEPTION', title: 'Welcome a technician', context: 'You are the medical secretary. An external technician arrives at reception.', audio: 'Good morning. I’m Daniel Price from CardioTech. I’m here to repair the ECG machine in Dr Delattre’s consulting room.', instruction: 'Choose the most appropriate response.',
    opts: ['Good morning, Mr Price, welcome. I’m Marie-Christine, the medical secretary. Dr Delattre is with a patient, so please take a seat — I’ll show you to the consulting room in five minutes.', 'We are very busy. Please come back tomorrow.', 'An ECG machine? I don’t know anything about that.', 'You are late. Dr Delattre needed it yesterday.'], ans: 0, time: 90,
    criteria: ['You welcome the visitor and present yourself.', 'You respond to his need with a next step.'], hint: 'Welcome + who you are + next step.', answer: 'The first answer welcomes him, presents you, explains the situation and gives a clear next step.' },
  { id: 's3', part: 2, type: 'single', scen: 'PART 2 · HOLTER APPOINTMENTS', title: 'Choose the Holter monitor appointment', context: 'Dr Delattre sends you a note about a patient.',
    doc: `<p><em>“Mr Bernard needs a 24-hour Holter monitor. He must bring it back to the practice the next day. He prefers a morning appointment, and he can’t come on Mondays.” — Dr Delattre</em></p><table><tr><th>Slot</th><th>Fitting</th><th>Return</th></tr><tr><td>A</td><td>Monday · 9:00</td><td>Tuesday · 9:00</td></tr><tr><td>B</td><td>Tuesday · 8:30</td><td>Wednesday · 8:30</td></tr><tr><td>C</td><td>Wednesday · 14:00</td><td>Thursday · 14:00</td></tr><tr><td>D</td><td>Friday · 9:00</td><td>Saturday · 9:00</td></tr></table><p><em>Opening hours: Monday – Friday, 8:00 – 19:00. Closed at weekends.</em></p>`,
    instruction: 'Which slot matches all of Dr Delattre’s requirements?', opts: ['Slot A', 'Slot B', 'Slot C', 'Slot D'], ans: 1, time: 120,
    criteria: ['You check every requirement: morning, not Monday, return possible.', 'You choose the only suitable slot.'], hint: 'Morning · not Monday · the practice must be open for the return.', answer: 'Slot B: Tuesday morning, and he can bring it back on Wednesday. A is on Monday, C is in the afternoon, and for D the practice is closed on Saturday.' },
  { id: 's4', part: 2, type: 'multi', scen: 'PART 2 · HOLTER APPOINTMENTS', title: 'Justify why two slots are not suitable', context: 'Dr Delattre asks why you did not choose slots A and D.',
    doc: `<table><tr><th>Slot</th><th>Fitting</th><th>Return</th></tr><tr><td>A</td><td>Monday · 9:00</td><td>Tuesday · 9:00</td></tr><tr><td>D</td><td>Friday · 9:00</td><td>Saturday · 9:00</td></tr></table><p><em>Mr Bernard: morning · not on Mondays · return the next day. The practice is closed at weekends.</em></p>`,
    instruction: 'Select the TWO correct reasons. Select exactly two answers.', opts: ['Slot A is on a Monday.', 'With slot D, he can’t return the monitor: the practice is closed on Saturday.', 'Slot A is in the afternoon.', 'Slot D is fully booked.'], ans: [0, 1], time: 100,
    criteria: ['You identify the exact reason for each slot.', 'You do not invent a problem that is not in the document.'], hint: 'Compare each slot with each requirement.', answer: 'A is on Monday (he can’t come), and with D the return is on Saturday, when the practice is closed. Both slots are in the morning, and nothing says D is fully booked.' },
  { id: 's5', part: 3, type: 'multi', scen: 'PART 3 · MESSAGE FROM A CARDIOLOGIST', title: 'Understand the instructions', context: 'Dr Vandamme leaves you a voice message.', audio: 'Hi Marie-Christine, it’s Dr Vandamme. Next Monday, the practice will close at one p.m. because we have a training session on the new patient software. Please ask Sophie to move my Monday afternoon patients to Tuesday morning, and to change the message on the answering machine. Patients with an emergency must call fifteen. Thanks.',
    instruction: 'Select the TWO correct pieces of information. Select exactly two answers.', opts: ['The practice closes at 1 p.m. next Monday.', 'Monday afternoon patients move to Tuesday morning.', 'The training session is on Tuesday.', 'Patients with an emergency must come to the practice.'], ans: [0, 1], time: 120,
    criteria: ['You identify the day and time of the closure.', 'You identify the instruction for the patients.'], hint: 'Listen for: when the practice closes, and what happens to the patients.', answer: 'The practice closes at 1 p.m. on Monday, and the afternoon patients move to Tuesday morning. In an emergency, patients call 15.' },
  { id: 's6', part: 3, type: 'oral', scen: 'PART 3 · PASS IT ON', title: 'Pass on the instructions to Sophie', context: 'Sophie, the other medical secretary, arrives at the desk.', audio: 'Hi Marie-Christine, it’s Dr Vandamme. Next Monday, the practice will close at one p.m. because we have a training session on the new patient software. Please ask Sophie to move my Monday afternoon patients to Tuesday morning, and to change the message on the answering machine. Patients with an emergency must call fifteen. Thanks.', audioLabel: 'Replay Dr Vandamme’s message',
    instruction: 'Pass on Dr Vandamme’s instructions to Sophie in 3 to 5 sentences and check that she has understood.', time: 150,
    criteria: ['You say who the message is from.', 'You give the time, the reason and the two actions.', 'You check understanding.'], hint: 'Dr Vandamme asked me to… → Monday 1 p.m. → software training → move patients to Tuesday morning → answering machine + 15 → Is that clear?',
    models: { a2: 'Hi Sophie, I have a message from Dr Vandamme. Next Monday, the practice closes at 1 p.m. because there is a training session on the new patient software. She asked you to move her Monday afternoon patients to Tuesday morning. Please also change the message on the answering machine: patients with an emergency must call 15. Is that clear?',
      b1: 'Hi Sophie, I’ve just had a message from Dr Vandamme: next Monday the practice will close at 1 p.m., because we’re all being trained on the new patient software. She’d like you to move her Monday afternoon patients to Tuesday morning, and to update the message on the answering machine so that patients with an emergency know they must call 15. Do you want me to help you with the phone calls?' } },
  { id: 's7', part: 4, type: 'form', formHead: '📅 APPOINTMENT CHANGE', scen: 'PART 4 · PHONE CALL AT THE PRACTICE', title: 'Record a cancellation', context: 'A patient calls the practice.', audio: 'Hello, this is Peter Hughes — H, U, G, H, E, S. I have an appointment with Dr Lefebvre tomorrow at eleven, but I need to cancel it because my car has broken down. Could I have a new appointment next week, on Wednesday if possible? My mobile is oh seven, eighty-one, twenty-two, forty-five, sixty.',
    instruction: 'Listen and complete the form.', time: 210,
    fields: [{ l: 'Surname', a: ['hughes'], m: 'Peter HUGHES' }, { l: 'Cardiologist', a: ['lefebvre'], m: 'Dr Lefebvre' }, { l: 'Appointment to cancel', a: ['11', 'eleven', 'tomorrow'], m: 'Tomorrow at 11:00' }, { l: 'Reason', a: ['car'], m: 'His car has broken down' }, { l: 'New appointment wanted', a: ['wednesday'], m: 'Next week, Wednesday if possible' }, { l: 'Mobile', a: ['07 81 22 45 60', '0781224560', '0781', '22 45 60'], m: '07 81 22 45 60' }],
    criteria: ['You record the spelling and the phone number.', 'You identify the appointment, the reason and the new request.'], hint: 'Name · doctor · appointment · reason · new day · mobile.', answer: 'Peter HUGHES · Dr Lefebvre · tomorrow at 11:00 · car broken down · next Wednesday if possible · 07 81 22 45 60.' },
  { id: 's8', part: 4, type: 'write', scen: 'PART 4 · CONFIRMATION EMAIL', title: 'Confirm the new appointment to Mr Hughes', context: 'You cancelled tomorrow’s appointment. Dr Lefebvre has a free slot next Wednesday at 10:30.', instruction: 'Write a short email to Mr Hughes (3 sentences): confirm the cancellation, give the new appointment and remind him what to bring.', time: 240,
    keywords: [['hughes', 'peter'], ['cancel'], ['wednesday'], ['10:30', '10.30', '10 30', 'half past ten', 'ten thirty'], ['lefebvre'], ['card', 'carte vitale', 'bring']], kwLabels: ['Mr Hughes’s name', 'the cancellation', 'Wednesday', 'the time (10:30)', 'Dr Lefebvre', 'what to bring'], threshold: 4,
    criteria: ['You confirm the cancellation.', 'You give the new appointment clearly.', 'You add a useful reminder.'], hint: 'Dear Mr Hughes, + I have cancelled… + Your new appointment… + Please bring…',
    models: { a2: 'Dear Mr Hughes, I have cancelled your appointment tomorrow at 11:00. Your new appointment with Dr Lefebvre is next Wednesday at 10:30. Please bring your health insurance card. Best regards, Marie-Christine, medical secretary',
      b1: 'Dear Mr Hughes, I’m sorry to hear about your car. I’ve cancelled tomorrow’s 11:00 appointment and booked you in with Dr Lefebvre next Wednesday at 10:30 instead. Please remember to bring your health insurance card and your list of medicines. Kind regards, Marie-Christine, medical secretary' } }
];

/* =========================================================
   EXAM RUNNER (LILATE IA-style training interface)
   ========================================================= */
const PART_NAMES = ['Accueillir une personne', 'Consulter des documents', 'Transmettre des consignes', 'Recueillir des informations'];
const CIRC = 2 * Math.PI * 54;
const runners = {};
function Runner(root, tasks, id, defaultMode) {
  if (!state.runs[id]) state.runs[id] = { idx: 0, ans: {}, res: {}, self: {}, finished: false, elapsed: 0, mode: defaultMode };
  const R = () => state.runs[id];
  const orders = {}; tasks.forEach(t => { if (t.opts) orders[t.id] = shuffle(t.opts.map((_, i) => i)); });
  let tick = null, remain = 0, timeUpShown = false, media = null, recTick = null, recUrl = null, audioTimer = null;
  const getModel = (t, l) => { const m = t.models && t.models[l]; return typeof m === 'function' ? m() : m; };
  const partPhrases = t => PARTS[t.part - 1].phrases;
  function stopAll() { clearInterval(tick); clearInterval(recTick); clearInterval(audioTimer); try { if (media && media.state === 'recording') media.stop(); } catch { } try { speechSynthesis.cancel(); } catch { } }
  function canValidate(t) {
    const a = R().ans[t.id];
    if (t.type === 'single') return typeof a === 'number';
    if (t.type === 'multi') return Array.isArray(a) && a.length === t.ans.length;
    if (t.type === 'write') return typeof a === 'string' && a.trim().length >= 10;
    if (t.type === 'form') return a && Object.values(a).some(v => String(v).trim());
    if (t.type === 'oral') return a && (a.rec || a.spoke);
    return false;
  }
  function grade(t) {
    const a = R().ans[t.id];
    if (t.type === 'single') return { ok: a === t.ans, score: a === t.ans ? 1 : 0, max: 1, obj: true };
    if (t.type === 'multi') { const ok = [...(a || [])].sort().join() === [...t.ans].sort().join(); return { ok, score: ok ? 1 : 0, max: 1, obj: true }; }
    if (t.type === 'form') { const per = t.fields.map((f, i) => { const v = norm((a || {})[i]); return !!v && f.a.some(k => v.includes(norm(k))); }); const hits = per.filter(Boolean).length; return { ok: hits >= t.fields.length - 1, score: hits, max: t.fields.length, per, obj: true }; }
    if (t.type === 'write') { const v = ' ' + norm(a) + ' '; const per = t.keywords.map(g => g.some(k => (k.startsWith(' ') || k.endsWith(' ')) ? v.includes(k) : v.includes(norm(k)))); const hits = per.filter(Boolean).length; return { ok: hits >= t.threshold, score: hits, max: t.keywords.length, per, obj: true }; }
    if (t.type === 'oral') return { oral: true, ok: true, obj: false };
    return {};
  }
  function ring(sec, total) {
    const el = $('.lx-ring', root); if (!el) return;
    const ratio = total ? Math.max(0, sec) / total : 0;
    $('.prog', el).style.strokeDashoffset = String(CIRC * (1 - ratio));
    $('strong', el).textContent = fmt(sec);
    el.classList.toggle('warn', ratio <= .35 && ratio > .15); el.classList.toggle('urgent', ratio <= .15);
  }
  function leftHtml(t) {
    const r = R();
    const steps = [1, 2, 3, 4].map(p => {
      const pt = tasks.filter(x => x.part === p);
      if (!pt.length) return `<li class="off"><i>${p}</i><div>${PART_NAMES[p - 1]}</div></li>`;
      const done = pt.every(x => r.res[x.id]);
      const now = t && t.part === p && !done;
      return `<li class="${done ? 'done' : now ? 'now' : ''}"><i>${done ? '✓' : p}</i><div>${PART_NAMES[p - 1]}${done ? '<small>Validé</small>' : now ? '<small>En cours</small>' : ''}</div></li>`;
    }).join('');
    return `<aside class="lx-left"><div class="lx-brand">LILATE <b>IA</b><small>TRAINING SIMULATION</small></div>
      <p class="lx-label">TEST EN COURS</p><div class="lx-row"><span>⏱ Temps écoulé</span><b class="lx-elapsed">${Math.floor(r.elapsed / 60)} min</b></div><div class="lx-row"><span>◷ Durée habituelle</span><b>30 à 45 min</b></div>
      <p class="lx-label">PROGRESSION</p><ul class="lx-steps">${steps}</ul>
      <div class="lx-cam"><p class="lx-label">SURVEILLANCE</p><div class="cam-head">Caméra candidat <span>● Actif</span></div><div class="cam">👤<small>simulation · camera not used</small></div></div></aside>`;
  }
  function answerHtml(t, locked) {
    const r = R(), a = r.ans[t.id], res = r.res[t.id];
    const show = locked && r.mode === 'guided';
    if (t.type === 'single' || t.type === 'multi') {
      const multi = t.type === 'multi';
      return `<p class="lx-sub">${multi ? `PLUSIEURS RÉPONSES POSSIBLES · select ${t.ans.length}` : 'UNE SEULE RÉPONSE'}</p><div class="lx-opts ${multi ? 'multi' : 'single'}">${orders[t.id].map(i => {
        const sel = multi ? (a || []).includes(i) : a === i; const isAns = multi ? t.ans.includes(i) : t.ans === i;
        let cls = sel ? 'selected' : ''; if (show) cls = sel ? (isAns ? 'correct' : 'wrong') : (isAns ? 'missed' : '');
        return `<button type="button" class="lx-opt ${cls}" data-opt="${i}" ${locked ? 'disabled' : ''}><i>${sel ? '✓' : ''}</i><span>${esc(t.opts[i])}</span></button>`; }).join('')}</div>`;
    }
    if (t.type === 'write') return `<p class="lx-sub">VOTRE RÉPONSE ÉCRITE</p><div class="lx-write"><textarea class="lx-text" ${locked ? 'disabled' : ''} placeholder="Write your answer here…">${esc(a || '')}</textarea><div class="lx-wc">0 words</div></div>`;
    if (t.type === 'form') return `<p class="lx-sub">COMPLÉTEZ LE FORMULAIRE</p><div class="lx-form"><div class="head">${esc(t.formHead || '🎫 FORM')}</div>${t.fields.map((f, i) => { const cls = show && res && res.per ? (res.per[i] ? 'ok' : 'no') : ''; return `<label>${esc(f.l)}<input type="text" data-field="${i}" class="${cls}" value="${esc((a || {})[i] || '')}" ${locked ? 'disabled' : ''} autocomplete="off"></label>`; }).join('')}</div>`;
    if (t.type === 'oral') { const o = a || {}; return `<p class="lx-sub">VOTRE RÉPONSE ORALE</p><div class="lx-rec"><button type="button" class="rec" ${locked ? 'disabled' : ''}><span class="dot"></span><span class="rec-label">${o.rec ? 'Recommencer l’enregistrement' : 'Lancer l’enregistrement'}</span></button><small class="rec-clock">60 SECONDES D’ENREGISTREMENT MAXIMUM</small></div><div class="lx-rec-out"></div>${locked ? '' : `<label class="lx-spoke"><input type="checkbox" class="spoke" ${o.spoke ? 'checked' : ''}> No microphone? I spoke my answer aloud.</label>`}`; }
    return '';
  }
  function coachHtml(t) {
    const hasModel = !!t.models;
    return `<div class="coach"><div class="coach-head"><b>🧭 COACH · GUIDED MODE ONLY</b><div class="coach-btns">
      <button type="button" data-coach="hint">💡 Hint</button><button type="button" data-coach="method">🪜 How to do it</button><button type="button" data-coach="phrases">🧰 Useful phrases</button>
      ${hasModel ? '<button type="button" data-coach="a2">🗣 Model A2+</button><button type="button" data-coach="b1">🗣 Model B1</button>' : '<button type="button" data-coach="answer">✓ Show the answer</button>'}
      ${t.type === 'form' ? '' : ''}</div></div><div class="coach-panel hidden"></div></div>`;
  }
  function feedbackHtml(t) {
    const r = R(), res = r.res[t.id];
    if (!res) return '';
    const next = `<div class="button-row"><button type="button" class="btn primary next-btn">${r.idx < tasks.length - 1 ? 'Tâche suivante →' : 'Voir mes résultats →'}</button>${t.models ? `<button type="button" class="btn ghost" data-say="${esc(getModel(t, 'b1'))}">▶ Listen to the B1 model</button>` : ''}</div>`;
    if (res.skipped) return `<div class="lx-feedback neutral"><strong>Skipped.</strong> In the real test, a short simple answer is better than nothing. Here is what was expected:<div class="model">${esc(t.answer || getModel(t, 'a2') || '')}</div>${t.models ? `<div class="model"><b>B1:</b> ${esc(getModel(t, 'b1'))}</div>` : ''}${next}</div>`;
    if (t.type === 'single' || t.type === 'multi') return `<div class="lx-feedback ${res.ok ? 'good' : 'bad'}"><strong>${res.ok ? '✓ Correct.' : '✗ Not quite.'}</strong> ${esc(t.answer)}${next}</div>`;
    if (t.type === 'form') return `<div class="lx-feedback ${res.ok ? 'good' : 'bad'}"><strong>${res.score} / ${res.max} fields correct.</strong> Expected information:<div class="model">${t.fields.map((f, i) => `${res.per[i] ? '✓' : '✗'} <b>${esc(f.l)}:</b> ${esc(f.m)}`).join('<br>')}</div>${next}</div>`;
    if (t.type === 'write') { const miss = t.kwLabels.filter((_, i) => !res.per[i]); return `<div class="lx-feedback ${res.ok ? 'good' : 'bad'}"><strong>${res.ok ? '✓ Your message contains the essential information.' : '◐ Some key information is missing.'}</strong> ${res.score} / ${res.max} key elements found.${miss.length ? `<br>Check: ${miss.map(esc).join(' · ')}.` : ''}<br><small>Automatic check of key facts only — grammar and style are reviewed with Tisha.</small><div class="model"><b>A2+ model:</b> ${esc(getModel(t, 'a2'))}</div><div class="model"><b>B1 model:</b> ${esc(getModel(t, 'b1'))}</div>${next}</div>`; }
    if (t.type === 'oral') { const sc = r.self[t.id] || []; return `<div class="lx-feedback neutral"><strong>🎙 Compare your answer with the models, then tick what you did.</strong><div class="model"><b>A2+ model:</b> ${esc(getModel(t, 'a2'))}</div><div class="model"><b>B1 model:</b> ${esc(getModel(t, 'b1'))}</div><div class="selfcheck">${t.criteria.map((c, i) => `<label><input type="checkbox" data-self="${i}" ${sc[i] ? 'checked' : ''}> ${esc(c)}</label>`).join('')}</div>${next}</div>`; }
    return '';
  }
  function render() {
    stopAll(); timeUpShown = false;
    const r = R();
    const top = `<div class="runner-top"><div class="mode-switch"><button type="button" data-mode="guided" class="${r.mode === 'guided' ? 'active' : ''}">🧭 Guided</button><button type="button" data-mode="exam" class="${r.mode === 'exam' ? 'active' : ''}">⏱ Exam conditions</button></div><span class="tiny">${r.finished ? 'Completed' : `Task ${r.idx + 1} of ${tasks.length}`}</span><button type="button" class="btn ghost compact restart">↺ Start again</button></div>`;
    if (r.finished) { root.innerHTML = top + resultsHtml(); bindTop(); bindResults(); updateAll(); return; }
    const t = tasks[r.idx], locked = !!r.res[t.id], guided = r.mode === 'guided';
    root.innerHTML = top + `<div class="lx">${leftHtml(t)}<div class="lx-main">
      <p class="lx-scenario">${esc(t.scen)}</p><h3>${esc(t.title)}</h3><p class="lx-context">${esc(t.context)}</p><p class="lx-instruction">${esc(t.instruction)}</p>
      <div class="lx-icons"><button type="button" title="Listen to the instruction" data-say="${esc(t.context + ' ' + t.instruction)}">▶</button><button type="button" title="Replay" data-say="${esc(t.instruction)}">↻</button></div>
      ${t.doc ? `<p class="lx-sub">DOCUMENT ASSOCIÉ</p><div class="lx-doc">${t.doc}</div>` : ''}
      ${t.audio ? `<p class="lx-sub">DOCUMENT AUDIO</p><div class="lx-audio"><button type="button" class="play" aria-label="Play audio">▶</button><p>${esc(t.audioLabel || 'Appuyez pour écouter le document audio')}</p><div class="bar"><span></span></div><button type="button" class="lx-transcript-btn">Afficher le transcript</button><div class="lx-transcript hidden">${esc(t.audio)}</div></div>` : ''}
      ${answerHtml(t, locked)}
      ${guided && !locked ? coachHtml(t) : ''}
      ${locked && guided ? feedbackHtml(t) : ''}
      ${locked ? '' : `<div class="lx-actions"><button type="button" class="lx-valid" ${canValidate(t) ? '' : 'disabled'}>Valider ma réponse</button><button type="button" class="lx-skip">Je ne sais pas répondre</button></div>`}
      </div><aside class="lx-right"><p class="lx-label">⧉ TEMPS DISPONIBLE</p><div class="lx-ring"><svg width="130" height="130" viewBox="0 0 130 130"><circle class="track" cx="65" cy="65" r="54" fill="none" stroke-width="8"/><circle class="prog" cx="65" cy="65" r="54" fill="none" stroke-width="8" stroke-linecap="round" stroke-dasharray="${CIRC}" stroke-dashoffset="0"/></svg><strong>${fmt(t.time)}</strong></div><p class="lx-timenote">Training time · not an official duration</p><p class="lx-label">CRITÈRES D’ÉVALUATION</p><ul class="lx-criteria">${t.criteria.map(c => `<li>${esc(c)}</li>`).join('')}</ul><div class="lx-right-foot">SpeakEasyTisha · independent training</div></aside></div>`;
    bindTop(); bindTask(t, locked);
    if (!locked) startTimer(t);
    else ring(0, t.time);
    updateAll();
  }
  function startTimer(t) {
    remain = t.time; ring(remain, t.time);
    tick = setInterval(() => {
      remain--; R().elapsed++; ring(remain, t.time);
      const el = $('.lx-elapsed', root); if (el) el.textContent = Math.floor(R().elapsed / 60) + ' min';
      if (remain <= 0) {
        if (R().mode === 'exam') { clearInterval(tick); toast('Time is over — the test moves to the next task.'); submit(t, !canValidate(t)); }
        else if (!timeUpShown) { timeUpShown = true; clearInterval(tick); toast('Time is up! In the real test the screen moves on. Here you can finish calmly.'); }
      }
      if (remain % 10 === 0) save();
    }, 1000);
  }
  function bindTop() {
    $$('[data-mode]', root).forEach(b => b.addEventListener('click', () => { if (R().mode === b.dataset.mode) return; R().mode = b.dataset.mode; save(); render(); toast(b.dataset.mode === 'exam' ? 'Exam conditions: no help, automatic timing, results at the end.' : 'Guided mode: coach, models and feedback after each task.'); }));
    $('.restart', root).addEventListener('click', () => { const m = R().mode; state.runs[id] = { idx: 0, ans: {}, res: {}, self: {}, finished: false, elapsed: 0, mode: m }; tasks.forEach(t => { if (t.opts) orders[t.id] = shuffle(t.opts.map((_, i) => i)); }); save(); render(); });
  }
  function refreshValid(t) { const v = $('.lx-valid', root); if (v) v.disabled = !canValidate(t); }
  function bindTask(t, locked) {
    const r = R();
    const play = $('.lx-audio .play', root);
    if (play) play.addEventListener('click', () => {
      const bar = $('.lx-audio .bar span', root); const words = t.audio.split(/\s+/).length; const dur = words / (2.5 * (Number($('#rateSel').value) || .9)); let s = 0;
      clearInterval(audioTimer); bar.style.width = '0'; play.textContent = '❚❚';
      audioTimer = setInterval(() => { s += .25; bar.style.width = Math.min(100, s / dur * 100) + '%'; }, 250);
      speak(t.audio, () => { clearInterval(audioTimer); bar.style.width = '100%'; play.textContent = '▶'; });
    });
    const tb = $('.lx-transcript-btn', root); if (tb) tb.addEventListener('click', () => { const tr = $('.lx-transcript', root); tr.classList.toggle('hidden'); tb.textContent = tr.classList.contains('hidden') ? 'Afficher le transcript' : 'Masquer le transcript'; });
    if (!locked) {
      $$('.lx-opt', root).forEach(b => b.addEventListener('click', () => {
        const i = +b.dataset.opt;
        if (t.type === 'single') r.ans[t.id] = i;
        else { let a = [...(r.ans[t.id] || [])]; a = a.includes(i) ? a.filter(x => x !== i) : [...a, i]; if (a.length > t.ans.length) a = a.slice(-t.ans.length); r.ans[t.id] = a; }
        $$('.lx-opt', root).forEach(x => { const j = +x.dataset.opt; const sel = t.type === 'single' ? r.ans[t.id] === j : r.ans[t.id].includes(j); x.classList.toggle('selected', sel); $('i', x).textContent = sel ? '✓' : ''; });
        save(); refreshValid(t);
      }));
      const ta = $('.lx-text', root);
      if (ta) { const wc = () => { const n = ta.value.trim() ? ta.value.trim().split(/\s+/).length : 0; $('.lx-wc', root).textContent = n + ' word' + (n === 1 ? '' : 's'); }; wc(); ta.addEventListener('input', () => { r.ans[t.id] = ta.value; wc(); save(); refreshValid(t); }); }
      $$('[data-field]', root).forEach(inp => inp.addEventListener('input', () => { r.ans[t.id] = { ...(r.ans[t.id] || {}), [inp.dataset.field]: inp.value }; save(); refreshValid(t); }));
      const sp = $('.spoke', root); if (sp) sp.addEventListener('change', () => { r.ans[t.id] = { ...(r.ans[t.id] || {}), spoke: sp.checked }; save(); refreshValid(t); });
      const rb = $('.lx-rec .rec', root); if (rb) rb.addEventListener('click', () => toggleRec(t));
      $('.lx-valid', root).addEventListener('click', () => submit(t, false));
      $('.lx-skip', root).addEventListener('click', () => { if (r.mode === 'guided' && !confirm('Skip this task? In the real test, a short simple answer is always better than nothing.')) return; submit(t, true); });
      bindCoach(t);
    } else {
      const nb = $('.next-btn', root); if (nb) nb.addEventListener('click', next);
      $$('[data-self]', root).forEach(cb => cb.addEventListener('change', () => { const arr = r.self[t.id] || []; arr[+cb.dataset.self] = cb.checked; r.self[t.id] = arr; save(); updateAll(); }));
    }
  }
  function bindCoach(t) {
    const panel = $('.coach-panel', root); if (!panel) return;
    $$('[data-coach]', root).forEach(b => b.addEventListener('click', () => {
      const k = b.dataset.coach; panel.classList.remove('hidden');
      if (k === 'hint') panel.innerHTML = `<h5>💡 HINT</h5><p>${esc(t.hint)}</p>`;
      if (k === 'method') panel.innerHTML = `<h5>🪜 HOW TO DO IT · ${esc(PART_NAMES[t.part - 1].toUpperCase())}</h5><ol>${PARTS[t.part - 1].steps.map(s => `<li><b>${esc(s[0])}</b> — ${esc(s[1])}</li>`).join('')}</ol>`;
      if (k === 'answer') panel.innerHTML = `<h5>✓ ANSWER</h5>${t.type === 'form' ? `<div class="model">${t.fields.map(f => `<b>${esc(f.l)}:</b> ${esc(f.m)}`).join('<br>')}</div>` : `<div class="model">${t.type === 'multi' ? t.ans.map(i => esc(t.opts[i])).join('<br>') : esc(t.opts[t.ans])}</div>`}<p>${esc(t.answer)}</p>`;
      if (k === 'a2' || k === 'b1') panel.innerHTML = `<h5>🗣 MODEL ${k === 'a2' ? 'A2+' : 'B1'}</h5><div class="model">${esc(getModel(t, k))}</div><button type="button" class="btn secondary compact" data-say="${esc(getModel(t, k))}">▶ Listen</button>`;
      if (k === 'phrases') {
        const groups = partPhrases(t);
        panel.innerHTML = `<h5>🧰 USEFUL PHRASES · ${esc(PART_NAMES[t.part - 1].toUpperCase())}</h5><div class="coach-phr"><select class="phr-sel">${groups.map((g, i) => `<option value="${i}">${esc(g.f)}</option>`).join('')}</select><div class="chip-bank phr-chips"></div><small class="tiny">${t.type === 'write' ? 'Click a phrase to hear it and add it to your answer.' : 'Click a phrase to hear it.'}</small></div>`;
        const sel = $('.phr-sel', panel), chips = $('.phr-chips', panel);
        const fill = () => { chips.innerHTML = groups[+sel.value].items.map(p => `<button type="button" class="chip" data-p="${esc(p[0])}" title="${esc(p[1])}">▶ ${esc(p[0])}</button>`).join(''); $$('.chip', chips).forEach(c => c.addEventListener('click', () => { speak(c.dataset.p); const ta = $('.lx-text', root); if (ta) { ta.value = (ta.value.trim() ? ta.value.trim() + ' ' : '') + c.dataset.p; ta.dispatchEvent(new Event('input')); } })); };
        sel.addEventListener('change', fill); fill();
      }
    }));
  }
  async function toggleRec(t) {
    const box = $('.lx-rec', root), out = $('.lx-rec-out', root), lab = $('.rec-label', root), clk = $('.rec-clock', root);
    if (media && media.state === 'recording') { media.stop(); return; }
    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') { toast('Recording is not available here. Speak aloud and tick the box below.'); return; }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const chunks = []; media = new MediaRecorder(stream); let sec = 0;
      media.ondataavailable = e => { if (e.data.size) chunks.push(e.data); };
      media.onstop = () => {
        clearInterval(recTick); stream.getTracks().forEach(x => x.stop()); box.classList.remove('live');
        const blob = new Blob(chunks, { type: media.mimeType || 'audio/webm' }); if (recUrl) URL.revokeObjectURL(recUrl); recUrl = URL.createObjectURL(blob);
        const ext = (media.mimeType || '').includes('mp4') ? 'm4a' : 'webm';
        out.innerHTML = `<audio controls src="${recUrl}"></audio><a class="btn ghost compact" href="${recUrl}" download="Marie-Christine-${t.id}-recording.${ext}">⬇ Download</a>`;
        lab.textContent = 'Recommencer l’enregistrement'; clk.textContent = `RECORDED · ${fmt(sec)}`;
        R().ans[t.id] = { ...(R().ans[t.id] || {}), rec: true }; save(); refreshValid(t);
      };
      media.start(); box.classList.add('live'); lab.textContent = 'Arrêter l’enregistrement';
      clk.textContent = '00:00 / 01:00';
      recTick = setInterval(() => { sec++; clk.textContent = `${fmt(sec)} / 01:00`; if (sec >= 60 && media.state === 'recording') media.stop(); }, 1000);
    } catch { toast('Microphone permission was not granted. You can speak aloud and tick the box.'); }
  }
  function submit(t, skipped) {
    const r = R(); stopAll();
    r.res[t.id] = skipped ? { skipped: true, obj: t.type !== 'oral' } : grade(t);
    save();
    if (r.mode === 'exam') next(); else render();
  }
  function next() { const r = R(); if (r.idx < tasks.length - 1) r.idx++; else r.finished = true; save(); render(); const top = root.getBoundingClientRect().top; if (top < 0 || top > innerHeight * .6) root.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  function yours(t) {
    const a = R().ans[t.id];
    if (a === undefined || a === null) return '—';
    if (t.type === 'single') return esc(t.opts[a] ?? '—');
    if (t.type === 'multi') return (a || []).map(i => esc(t.opts[i])).join(' · ') || '—';
    if (t.type === 'write') return esc(a);
    if (t.type === 'form') return t.fields.map((f, i) => `${esc(f.l)}: ${esc((a || {})[i] || '—')}`).join(' · ');
    if (t.type === 'oral') return a.rec ? 'Recorded answer' : a.spoke ? 'Spoken aloud' : '—';
    return '—';
  }
  function resultsHtml() {
    const s = stats();
    return `<div class="lx"><div class="lx-main lx-results" style="grid-column:1/-1"><p class="lx-scenario">RÉSULTATS · TRAINING ONLY — NOT AN OFFICIAL LILATE RESULT</p><h3>${s.ok} / ${s.obj} objective tasks correct · ${s.oral} / ${s.oralTotal} oral tasks completed</h3><p>Time used: ${Math.floor(R().elapsed / 60)} min ${R().elapsed % 60} s. Read each model, then try the tasks you missed again.</p>
      ${tasks.map((t, i) => { const res = R().res[t.id] || {}; const st = res.skipped ? '<span class="st no">SKIPPED</span>' : res.oral ? '<span class="st mid">🎙 ORAL · COMPARE</span>' : res.ok ? '<span class="st ok">✓ CORRECT</span>' : (res.score ? '<span class="st mid">◐ PARTLY CORRECT</span>' : '<span class="st no">✗ REVIEW</span>');
        const model = t.models ? `<b>A2+:</b> ${esc(getModel(t, 'a2'))}<br><b>B1:</b> ${esc(getModel(t, 'b1'))}` : t.type === 'form' ? t.fields.map(f => `<b>${esc(f.l)}:</b> ${esc(f.m)}`).join(' · ') : esc(t.answer);
        return `<div class="res-item"><strong>${i + 1}. ${esc(PART_NAMES[t.part - 1])} · ${esc(t.title)}</strong>${st}<p class="yours"><b>Your answer:</b> ${yours(t)}</p><div class="model">${model}</div></div>`; }).join('')}
      <div class="button-row"><button type="button" class="btn primary again">↺ Try again</button>${R().mode === 'guided' ? '<button type="button" class="btn secondary again-exam">⏱ Try again in exam conditions</button>' : ''}</div></div></div>`;
  }
  function bindResults() {
    const reset = m => { state.runs[id] = { idx: 0, ans: {}, res: {}, self: {}, finished: false, elapsed: 0, mode: m }; tasks.forEach(t => { if (t.opts) orders[t.id] = shuffle(t.opts.map((_, i) => i)); }); save(); render(); };
    $('.again', root).addEventListener('click', () => reset(R().mode));
    const ae = $('.again-exam', root); if (ae) ae.addEventListener('click', () => reset('exam'));
  }
  function stats() {
    const r = R(); let ok = 0, obj = 0, oral = 0, oralTotal = 0, done = 0;
    tasks.forEach(t => { const res = r.res[t.id]; if (res) done++; if (t.type === 'oral') { oralTotal++; if (res && !res.skipped) oral++; } else { obj++; if (res && res.ok && !res.skipped) ok++; } });
    return { ok, obj, oral, oralTotal, done, total: tasks.length, finished: r.finished, mode: r.mode };
  }
  render();
  return { stats, render };
}

/* =========================================================
   STATIONS (Parts 1–4)
   ========================================================= */
function stationHtml(p) {
  return `<section class="shell station" id="part${p.n}">
  <div class="section-head"><div><p class="eyebrow">STEP ${p.n + 3} · PART ${p.n} OF 4</p><h2>${esc(p.fr)} <span class="fr" style="font-size:.6em">· ${esc(p.en)}</span></h2></div><span class="pill" id="pill-p${p.n}">0%</span></div>
  <div class="station-hero"><div class="station-num">${p.icon}</div><div><h3>What this part asks you to do</h3><p>${esc(p.what)}</p><p class="fr">${esc(p.whatFr)}</p></div></div>
  <div class="steps-row">${p.steps.map((s, i) => `<div><b>${i + 1} · ${esc(s[0])}</b>${esc(s[1])}</div>`).join('')}</div>
  <div class="block"><div class="block-title"><h3>① Vocabulary</h3><span class="tag">CHOOSE · LISTEN · REUSE</span></div>
    <div class="explorer"><div class="explorer-controls"><label>Category<select class="v-cat">${p.vocab.map((c, i) => `<option value="${i}">${c.icon} ${esc(c.c)}</option>`).join('')}</select></label><label>Word / expression<select class="v-item"></select></label><button type="button" class="btn ghost compact v-all">Show the full list</button></div>
    <div><div class="vocab-card"><div class="vocab-icon v-icon"></div><div><p class="mini-label v-label"></p><h4 class="v-en"></h4><p class="fr v-fr"></p><p class="v-ex"></p></div><button type="button" class="btn secondary v-say">▶ Listen</button></div><div class="chip-bank v-chips"></div></div></div>
    <div class="vocab-table hidden v-table">${p.vocab.map(c => c.items.map(x => `<div><b>${c.icon} ${esc(x[0])}</b><span class="fr">${esc(x[1])}</span><br><small>${esc(x[2])}</small></div>`).join('')).join('')}</div></div>
  <div class="block"><div class="block-title"><h3>② Phrases for each step</h3><span class="tag">YOUR SENTENCE TOOLBOX</span></div>
    <div class="explorer"><div class="explorer-controls"><label>What do you want to do?<select class="ph-sel">${p.phrases.map((g, i) => `<option value="${i}">${esc(g.f)}</option>`).join('')}</select></label><button type="button" class="btn ghost compact ph-all">▶ Listen to all</button></div><div class="phrase-list ph-list"></div></div></div>
  <div class="block"><div class="block-title"><h3>③ Grammar spotlight · ${esc(p.grammar.title)}</h3><span class="tag g-score">0 / ${p.grammar.quiz.length}</span></div>
    <div class="grammar-box"><div class="rule-card"><h4>The rule</h4><p>${esc(p.grammar.intro)}</p><p class="fr">${esc(p.grammar.introFr)}</p><div class="rule-table">${p.grammar.table.map(r => `<div><span>${esc(r[0])}</span><b>${esc(r[1])}</b></div>`).join('')}</div><div class="notice warning">${esc(p.grammar.note)}</div></div><div class="g-quiz"></div></div></div>
  <div class="block"><div class="block-title"><h3>④ Word order</h3><span class="tag o-score">0 / ${p.order.length}</span></div><p class="tiny">Click the words in the right order. Click a word in your answer to remove it.</p><div class="order-grid o-grid"></div></div>
  <div class="block"><div class="block-title"><h3>⑤ Exam-screen practice · ${esc(p.fr)}</h3><span class="tag">GUIDED FIRST · THEN EXAM CONDITIONS</span></div><div class="runner-host" id="run-p${p.n}"></div></div>
  </section>`;
}
$('#stations').innerHTML = PARTS.map(stationHtml).join('');

PARTS.forEach(p => {
  const sec = $('#part' + p.n);
  // vocab
  const vc = $('.v-cat', sec), vi = $('.v-item', sec);
  const fillItems = () => { const c = p.vocab[+vc.value]; vi.innerHTML = ''; c.items.forEach((x, i) => vi.add(new Option(x[0], i))); showV(); chips(); };
  const showV = () => { const c = p.vocab[+vc.value], x = c.items[+vi.value || 0]; $('.v-icon', sec).textContent = c.icon; $('.v-label', sec).textContent = c.c.toUpperCase(); $('.v-en', sec).textContent = x[0]; $('.v-fr', sec).textContent = x[1]; $('.v-ex', sec).innerHTML = '<strong>Example:</strong> ' + esc(x[2]); $('.v-say', sec).dataset.say = x[0] + '. ' + x[2]; $$('.v-chips .chip', sec).forEach((ch, i) => ch.classList.toggle('active', i === (+vi.value || 0))); };
  const chips = () => { const c = p.vocab[+vc.value]; $('.v-chips', sec).innerHTML = c.items.map((x, i) => `<button type="button" class="chip" data-i="${i}">${esc(x[0])}</button>`).join(''); $$('.v-chips .chip', sec).forEach(ch => ch.addEventListener('click', () => { vi.value = ch.dataset.i; showV(); speak(c.items[+ch.dataset.i][0] + '. ' + c.items[+ch.dataset.i][2]); })); showV(); };
  vc.addEventListener('change', fillItems); vi.addEventListener('change', showV); fillItems();
  $('.v-all', sec).addEventListener('click', e => { const tb = $('.v-table', sec); tb.classList.toggle('hidden'); e.target.textContent = tb.classList.contains('hidden') ? 'Show the full list' : 'Hide the full list'; });
  // phrases
  const ps = $('.ph-sel', sec);
  const fillPh = () => { const g = p.phrases[+ps.value]; $('.ph-list', sec).innerHTML = g.items.map(x => `<div class="phrase-row"><button type="button" data-say="${esc(x[0])}" aria-label="Listen">▶</button><div><strong>${esc(x[0])}</strong><span class="fr">${esc(x[1])}</span></div></div>`).join(''); };
  ps.addEventListener('change', fillPh); fillPh();
  $('.ph-all', sec).addEventListener('click', () => speak(p.phrases[+ps.value].items.map(x => x[0]).join(' ... ')));
  // grammar quiz
  const gq = $('.g-quiz', sec);
  p.grammar.quiz.forEach((q, qi) => {
    const key = `p${p.n}g${qi}`; const box = document.createElement('div'); box.className = 'qcu';
    const order = shuffle(q.o.map((_, i) => i));
    box.innerHTML = `<p>${qi + 1}. ${esc(q.q)}</p><div class="qcu-opts">${order.map(i => `<button type="button" data-o="${i}">${esc(q.o[i])}</button>`).join('')}<button type="button" class="chip" data-hint>💡</button></div><div class="fb"></div>`;
    gq.append(box);
    const paint = () => { const v = state.gq[key]; $$('[data-o]', box).forEach(b => { b.classList.remove('correct', 'wrong'); if (v !== undefined && +b.dataset.o === v) b.classList.add(v === 0 ? 'correct' : 'wrong'); }); const fb = $('.fb', box); if (v === undefined) { fb.textContent = ''; fb.className = 'fb'; } else { fb.className = 'fb ' + (v === 0 ? 'good' : 'bad'); fb.textContent = v === 0 ? '✓ ' + q.e : '✗ Try again — ' + q.h; } };
    $$('[data-o]', box).forEach(b => b.addEventListener('click', () => { state.gq[key] = +b.dataset.o; save(); paint(); updateAll(); }));
    $('[data-hint]', box).addEventListener('click', () => { const fb = $('.fb', box); fb.className = 'fb'; fb.textContent = '💡 ' + q.h; });
    paint();
  });
  // word order
  const og = $('.o-grid', sec);
  p.order.forEach((o, oi) => {
    const key = `p${p.n}o${oi}`; const words = o.s.split(' '); let built = [];
    const card = document.createElement('div'); card.className = 'order-card'; og.append(card);
    const bankOrder = (() => { let s; do { s = shuffle(words.map((_, i) => i)); } while (words.length > 2 && s.every((v, i) => v === i)); return s; })();
    const draw = (msg = '', cls = '') => {
      const done = !!state.order[key];
      card.classList.toggle('ok', done);
      card.innerHTML = `<p class="fr">${esc(o.fr)}</p><div class="token-bank">${bankOrder.map(i => `<button type="button" class="token ${built.includes(i) || done ? 'used' : ''}" data-w="${i}">${esc(words[i])}</button>`).join('')}</div><div class="token-answer">${done ? `<span class="token">${esc(o.s)}</span>` : built.length ? built.map((i, pos) => `<button type="button" class="token" data-rm="${pos}">${esc(words[i])}</button>`).join('') : '<span class="placeholder">Your sentence…</span>'}</div><div class="button-row"><button type="button" class="btn primary compact o-check">Check</button><button type="button" class="btn ghost compact o-hint">💡 First words</button><button type="button" class="btn ghost compact o-show">Show answer</button><button type="button" class="btn ghost compact o-reset">↺</button><button type="button" class="btn secondary compact" data-say="${esc(o.s)}">▶</button></div><div class="feedback-line ${cls}">${msg}</div>`;
      $$('[data-w]', card).forEach(b => b.addEventListener('click', () => { built.push(+b.dataset.w); draw(); }));
      $$('[data-rm]', card).forEach(b => b.addEventListener('click', () => { built.splice(+b.dataset.rm, 1); draw(); }));
      $('.o-check', card).addEventListener('click', () => { const s = built.map(i => words[i]).join(' '); if (s === o.s) { state.order[key] = true; save(); updateAll(); draw('✓ Perfect word order!', 'good'); } else draw(built.length < words.length ? 'Use all the words.' : '✗ Not yet — check the position of the verb.', 'bad'); });
      $('.o-hint', card).addEventListener('click', () => draw('💡 It starts: “' + words.slice(0, 2).join(' ') + ' …”'));
      $('.o-show', card).addEventListener('click', () => draw('Answer: ' + esc(o.s)));
      $('.o-reset', card).addEventListener('click', () => { built = []; state.order[key] = false; save(); updateAll(); draw(); });
    };
    draw();
  });
  runners['p' + p.n] = Runner($('#run-p' + p.n), p.tasks, 'p' + p.n, 'guided');
});
runners.sim = Runner($('#simRunner'), SIM, 'sim', 'guided');

/* =========================================================
   GRAMMAR CLINIC
   ========================================================= */
const RULES = [
  ['Capital I — always', 'i welcomed the patients', 'I welcomed the patients.', 'The pronoun I is always a capital letter, even in the middle of a sentence.', 'Le pronom I prend toujours une majuscule.'],
  ['Every sentence needs a main verb', 'The three cardiologists who worked together.', 'The three cardiologists, who worked together, shared one waiting room.', '“who worked together” is extra information. The sentence still needs its own verb.', 'La relative est une information en plus : la phrase a besoin de son propre verbe.'],
  ['Verb agreement (-s or not?)', 'my two sons who lives in France', 'my two sons, who live in France', 'he / she / it → -s. Plural subjects → no -s. Check the subject before “who”.', 'Sujet pluriel → pas de -s. Vérifiez le sujet avant « who ».'],
  ['its for things, companies, places', 'The practice changed his software.', 'The practice changed its software.', 'his = a man. her = a woman. its = a thing, a practice, a company, a computer.', 'its = une chose, un cabinet, une entreprise.'],
  ['Past simple for your career', 'I have worked as a medical secretary for three years. (= I still work)', 'I worked as a medical secretary for three years. Before that, I worked in programming.', 'Your careers are finished → past simple. Your retirement continues today → present perfect: I have been retired for a few years.', 'Carrières terminées → prétérit. Retraite qui continue → present perfect.'],
  ['Medical false friends', 'a rendez-vous with the doctor · the cabinet · an ordinance', 'an appointment with the doctor · the practice · a prescription', 'rendez-vous = appointment · cabinet = practice · ordonnance = prescription · mutuelle = complementary health insurance · actuellement = currently.', 'Attention aux faux amis !']
];
$('#rulesGrid').innerHTML = RULES.map((r, i) => `<article class="rule"><div class="n">${i + 1}</div><h4>${esc(r[0])}</h4><p class="bad-ex">✗ ${esc(r[1])}</p><p class="good-ex">✓ ${esc(r[2])}</p><p>${esc(r[3])}</p><p class="fr">${esc(r[4])}</p><button type="button" class="btn secondary compact" data-say="${esc(r[2])}">▶ Listen</button></article>`).join('');

/* =========================================================
   GAMES
   ========================================================= */
$$('[data-game]').forEach(b => b.addEventListener('click', () => { $$('[data-game]').forEach(x => x.classList.toggle('active', x === b)); $('#gameMemory').classList.toggle('hidden', b.dataset.game !== 'memory'); $('#gameHunter').classList.toggle('hidden', b.dataset.game !== 'hunter'); }));
// Memory
const PAIRS = [['an appointment', 'un rendez-vous'], ['the waiting room', 'la salle d’attente'], ['date of birth', 'date de naissance'], ['health insurance card', 'carte Vitale'], ['a prescription', 'une ordonnance'], ['a referral letter', 'une lettre d’adressage'], ['the practice', 'le cabinet'], ['a GP', 'un médecin généraliste'], ['to reschedule', 'reporter un rendez-vous'], ['to cancel', 'annuler'], ['to spell', 'épeler'], ['a follow-up appointment', 'un rendez-vous de suivi'], ['a stress test', 'une épreuve d’effort'], ['blood pressure', 'la tension artérielle'], ['a medical file', 'un dossier médical'], ['complementary insurance', 'la mutuelle']];
let mem = { cards: [], open: [], moves: 0, pairs: 0, sec: 0, timer: null, lock: false };
function newMemory() {
  clearInterval(mem.timer);
  const pick = shuffle(PAIRS.map((_, i) => i)).slice(0, 8);
  mem = { cards: shuffle(pick.flatMap(i => [{ p: i, t: PAIRS[i][0], lang: 'EN' }, { p: i, t: PAIRS[i][1], lang: 'FR' }])), open: [], moves: 0, pairs: 0, sec: 0, timer: null, lock: false, started: false };
  $('#memoryGrid').innerHTML = mem.cards.map((c, i) => `<button type="button" class="mcard" data-c="${i}">${esc(c.t)}<small>${c.lang}</small></button>`).join('');
  $('#memMoves').textContent = 0; $('#memPairs').textContent = 0; $('#memTime').textContent = '00:00'; $('#memMsg').textContent = state.mem.best ? `Your best: ${state.mem.best} moves.` : '';
  $$('.mcard').forEach(b => b.addEventListener('click', () => flip(+b.dataset.c, b)));
}
function flip(i, b) {
  if (mem.lock || b.classList.contains('up') || b.classList.contains('matched')) return;
  if (!mem.started) { mem.started = true; mem.timer = setInterval(() => { mem.sec++; $('#memTime').textContent = fmt(mem.sec); }, 1000); }
  b.classList.add('up'); mem.open.push([i, b]); if (mem.cards[i].lang === 'EN') speak(mem.cards[i].t);
  if (mem.open.length === 2) {
    mem.moves++; $('#memMoves').textContent = mem.moves;
    const [[a, ba], [c, bc]] = mem.open;
    if (mem.cards[a].p === mem.cards[c].p) { ba.classList.add('matched'); bc.classList.add('matched'); mem.open = []; mem.pairs++; $('#memPairs').textContent = mem.pairs;
      if (mem.pairs === 8) { clearInterval(mem.timer); state.mem.wins++; if (!state.mem.best || mem.moves < state.mem.best) state.mem.best = mem.moves; save(); updateAll(); const m = $('#memMsg'); m.className = 'feedback-line good'; m.textContent = `🎉 All pairs found in ${mem.moves} moves and ${fmt(mem.sec)}! Best: ${state.mem.best} moves.`; } }
    else { mem.lock = true; setTimeout(() => { ba.classList.remove('up'); bc.classList.remove('up'); mem.open = []; mem.lock = false; }, 950); }
  }
}
$('#memNew').addEventListener('click', newMemory); newMemory();
// Error hunter
const HUNT = [
  { w: ['Yesterday', 'i', 'called', 'the', 'patient.'], x: 1, fix: 'I', rule: 'Capital I — always.' },
  { w: ['Dr', 'Lefebvre', 'see', 'patients', 'every', 'morning.'], x: 2, fix: 'sees', rule: 'Dr Lefebvre = she → -s.' },
  { w: ['The', 'practice', 'changed', 'his', 'opening', 'hours', 'last', 'year.'], x: 3, fix: 'its', rule: 'A practice → its.' },
  { w: ['My', 'two', 'colleagues,', 'who', 'lives', 'in', 'Lille,', 'are', 'secretaries.'], x: 4, fix: 'live', rule: 'colleagues = plural → live.' },
  { w: ['I', 'have worked', 'as', 'a', 'medical', 'secretary', 'for', 'three', 'years', 'before', 'I', 'retired.'], x: 1, fix: 'worked', rule: 'A finished career → past simple.' },
  { w: ['Actually,', 'I', 'am', 'retired', 'and', 'I', 'live', 'in', 'La Chapelle-d’Armentières.'], x: 0, fix: 'Currently, / Today,', rule: 'False friend: actuellement = currently.' },
  { w: ['You', 'have', 'a', 'rendez-vous', 'with', 'Dr', 'Delattre.'], x: 3, fix: 'appointment (→ an appointment)', rule: 'False friend: un rendez-vous chez le médecin = an appointment.' },
  { w: ['Could', 'you', 'to', 'spell', 'your', 'surname,', 'please?'], x: 2, fix: '(delete “to”) Could you spell…', rule: 'Could + base verb — no “to”.' },
  { w: ['Your', 'stress', 'test', 'is', 'the', 'Thursday', 'at', 'nine', 'thirty.'], x: 4, fix: 'on', rule: 'Days of the week → on Thursday.' },
  { w: ['I', 'am', 'agree', 'with', 'the', 'doctor.'], x: 1, fix: '(delete “am”) I agree…', rule: 'agree is a verb: I agree — not “I am agree”.' }
];
$('#huntTotal').textContent = HUNT.length;
function drawHunt(msg = '', cls = '') {
  const i = state.hunt.idx, h = HUNT[i], solved = state.hunt.tried[i] === 'solved';
  $('#huntCounter').textContent = `SENTENCE ${i + 1} OF ${HUNT.length}`;
  $('#huntSentence').innerHTML = h.w.map((w, k) => `<button type="button" data-k="${k}" class="${solved && k === h.x ? 'hit' : ''}">${esc(solved && k === h.x ? h.fix : w)}</button>`).join('');
  $('#huntFb').className = 'feedback-line ' + cls; $('#huntFb').innerHTML = msg || (solved ? `✓ Corrected: <b>${esc(h.fix)}</b> — ${esc(h.rule)}` : '');
  $('#huntHintPanel').classList.remove('show');
  $$('#huntSentence button').forEach(b => b.addEventListener('click', () => {
    if (state.hunt.tried[i] === 'solved') return;
    const k = +b.dataset.k;
    if (k === h.x) { if (!state.hunt.tried[i]) state.hunt.first[i] = true; state.hunt.tried[i] = 'solved'; save(); updateAll(); drawHunt(`✓ Well spotted! Correction: <b>${esc(h.fix)}</b> — ${esc(h.rule)}`, 'good'); }
    else { state.hunt.tried[i] = state.hunt.tried[i] || 'missed'; save(); b.classList.add('miss'); $('#huntFb').className = 'feedback-line bad'; $('#huntFb').textContent = '✗ This word is correct. Look again — or use the rule hint.'; }
  }));
  $('#huntScore').textContent = Object.values(state.hunt.first).filter(Boolean).length;
}
$('#huntPrev').addEventListener('click', () => { state.hunt.idx = (state.hunt.idx - 1 + HUNT.length) % HUNT.length; save(); drawHunt(); });
$('#huntNext').addEventListener('click', () => { state.hunt.idx = (state.hunt.idx + 1) % HUNT.length; save(); drawHunt(); });
$('#huntHint').addEventListener('click', () => { const p = $('#huntHintPanel'); p.textContent = '💡 ' + HUNT[state.hunt.idx].rule; p.classList.toggle('show'); });
$('#huntShow').addEventListener('click', () => { const i = state.hunt.idx; state.hunt.tried[i] = 'solved'; save(); updateAll(); drawHunt(); });
drawHunt();

/* =========================================================
   REPORT, EVALUATION & ROUTE PROGRESS
   ========================================================= */
const SKILLS = ['B1.1 Parler – Prendre part à une conversation : discuter de manière simple sur des sujets d’intérêt personnel ou professionnel', 'B1.1 Comprendre – Écouter : comprendre des informations essentielles dans des messages clairs', 'B1.1 Comprendre – Lire : comprendre des informations pratiques (e-mails, tableaux, consignes)', 'B1.1 Écrire – Rédiger un texte court et structuré sur un sujet familier', '1- Préparation au test'];
const MODES = ['Mise en situation / jeu de rôle', 'Exercices guidés', 'Production (orale/écrite)', 'Compréhension (orale/écrite)', 'Observation en situation', 'Auto-évaluation', 'Simulation d’examen'];
$('#evalSkills').innerHTML = SKILLS.map((s, i) => `<label><input type="checkbox" data-sk="${i}" ${state.evalSkills.includes(i) ? 'checked' : ''}> ${esc(s)}</label>`).join('');
$('#evalModes').innerHTML = MODES.map((s, i) => `<label><input type="checkbox" data-md="${i}" ${state.evalModes.includes(i) ? 'checked' : ''}> ${esc(s)}</label>`).join('');
$$('[data-sk]').forEach(c => c.addEventListener('change', () => { state.evalSkills = $$('[data-sk]:checked').map(x => +x.dataset.sk); save(); }));
$$('[data-md]').forEach(c => c.addEventListener('change', () => { state.evalModes = $$('[data-md]:checked').map(x => +x.dataset.md); save(); }));
$('#evalLevel').value = state.evalLevel; $('#evalNotes').value = state.evalNotes; $('#evalUrl').value = state.evalUrl;
$('#evalLevel').addEventListener('change', e => { state.evalLevel = e.target.value; save(); });
$('#evalNotes').addEventListener('input', e => { state.evalNotes = e.target.value; save(); });
$('#evalUrl').addEventListener('input', e => { state.evalUrl = e.target.value; save(); });
$('#stars').innerHTML = [1, 2, 3, 4, 5].map(n => `<button type="button" data-star="${n}" aria-label="${n} star${n > 1 ? 's' : ''}">★</button>`).join('');
const paintStars = () => $$('[data-star]').forEach(b => b.classList.toggle('on', +b.dataset.star <= state.stars));
$$('[data-star]').forEach(b => b.addEventListener('click', () => { state.stars = +b.dataset.star; save(); paintStars(); updateAll(); })); paintStars();
$('#helpedSel').value = state.helped; $('#learnerComment').value = state.comment;
$('#helpedSel').addEventListener('change', e => { state.helped = e.target.value; save(); });
$('#learnerComment').addEventListener('input', e => { state.comment = e.target.value; save(); });

function partStats(p) {
  const g = p.grammar.quiz.filter((_, i) => state.gq[`p${p.n}g${i}`] === 0).length;
  const o = p.order.filter((_, i) => state.order[`p${p.n}o${i}`]).length;
  const r = runners['p' + p.n] ? runners['p' + p.n].stats() : { ok: 0, obj: 0, done: 0, total: p.tasks.length, finished: false };
  const pct = Math.round(((g / p.grammar.quiz.length) + (o / p.order.length) + (r.done / r.total)) / 3 * 100);
  return { g, gt: p.grammar.quiz.length, o, ot: p.order.length, r, pct };
}
function collect() {
  const parts = PARTS.map(partStats);
  const sim = runners.sim ? runners.sim.stats() : { ok: 0, obj: 0, oral: 0, oralTotal: 0, done: 0, total: SIM.length, finished: false };
  const hunt = Object.values(state.hunt.first).filter(Boolean).length;
  return { parts, sim, hunt, tour: Object.keys(state.tour).length };
}
const ROUTE = [['#profile', 'Profile', 'Your job & intro'], ['#tour', 'The screen', '8 zones'], ['#method', 'The method', '6 moves'], ['#part1', 'Part 1', 'Accueillir'], ['#part2', 'Part 2', 'Documents'], ['#part3', 'Part 3', 'Consignes'], ['#part4', 'Part 4', 'Informations'], ['#clinic', 'Clinic & games', 'Your rules'], ['#simulation', 'Simulation', '8 tasks'], ['#report', 'Report', 'Evaluation']];
function updateAll() {
  if (!runners.sim) return;
  const c = collect();
  const done = [P().touched, c.tour >= 6, state.methodOk, ...c.parts.map(x => x.r.finished), (Object.keys(state.hunt.tried).length >= HUNT.length || state.mem.wins > 0), c.sim.finished, state.stars > 0];
  $('#routeGrid').innerHTML = ROUTE.map((r, i) => `<a href="${r[0]}" class="${done[i] ? 'done' : ''}"><span>${done[i] ? '✓' : String(i + 1).padStart(2, '0')}</span><strong>${r[1]}</strong><small>${r[2]}</small></a>`).join('');
  const pct = Math.round(done.filter(Boolean).length / done.length * 100);
  $('#routeBar').style.width = pct + '%'; $('#progressPill').textContent = pct + '% complete';
  c.parts.forEach((x, i) => { const s = $('#part' + (i + 1)); $('#pill-p' + (i + 1)).textContent = x.pct + '% · task ' + Math.min(x.r.done + (x.r.finished ? 0 : 1), x.r.total) + '/' + x.r.total; $('.g-score', s).textContent = `${x.g} / ${x.gt} correct`; $('.o-score', s).textContent = `${x.o} / ${x.ot} correct`; });
  $('#simPill').textContent = c.sim.finished ? `${c.sim.ok}/${c.sim.obj} objective · ${c.sim.oral}/${c.sim.oralTotal} oral` : c.sim.done ? `In progress · ${c.sim.done}/${c.sim.total}` : 'Not started';
  $('#gamesPill').textContent = `Error hunter ${c.hunt}/${HUNT.length} · Memory wins ${state.mem.wins}`;
  $('#reportGrid').innerHTML = c.parts.map((x, i) => `<article><span>Part ${i + 1} · ${esc(PART_NAMES[i])}</span><strong>${x.r.ok}/${x.r.obj}</strong><small>exam tasks · grammar ${x.g}/${x.gt} · order ${x.o}/${x.ot}</small></article>`).join('') +
    `<article><span>Full simulation</span><strong>${c.sim.ok}/${c.sim.obj}</strong><small>objective · oral ${c.sim.oral}/${c.sim.oralTotal} · ${c.sim.mode === 'exam' ? 'exam conditions' : 'guided'}</small></article><article><span>Error hunter</span><strong>${c.hunt}/${HUNT.length}</strong><small>first-try corrections</small></article><article><span>Memory match</span><strong>${state.mem.best ?? '—'}</strong><small>best number of moves</small></article><article><span>Learner rating</span><strong>${state.stars ? '★'.repeat(state.stars) : '—'}</strong><small>${esc(state.helped || 'satisfaction')}</small></article>`;
}
function reportLines() {
  const c = collect(), p = P();
  return ['SPEAKEASYTISHA · MARIE-CHRISTINE · LILATE IA EXAM PREPARATION 2', 'Independent training — not an official LILATE result.', '',
    `Profile: ${ROLES[p.role].label} · ${SECTORS[p.sector][0]} · secretary ${SEC_YEARS[p.years][0]} · IT ${IT_YEARS[p.itYears][0]}`, '',
    ...c.parts.map((x, i) => `Part ${i + 1} – ${PART_NAMES[i]}: exam tasks ${x.r.ok}/${x.r.obj} (${x.r.done}/${x.r.total} done) · grammar ${x.g}/${x.gt} · word order ${x.o}/${x.ot}`),
    `Full simulation (${c.sim.mode === 'exam' ? 'exam conditions' : 'guided'}): ${c.sim.ok}/${c.sim.obj} objective · oral ${c.sim.oral}/${c.sim.oralTotal} · ${c.sim.finished ? 'completed' : `${c.sim.done}/${c.sim.total} tasks`}`,
    `Error hunter: ${c.hunt}/${HUNT.length} first try · Memory best: ${state.mem.best ?? '—'} moves`, '',
    'ÉVALUATION', `Compétences: ${state.evalSkills.map(i => SKILLS[i]).join(' | ')}`, `Modalités: ${state.evalModes.map(i => MODES[i]).join(', ')}`, `Niveau d’acquisition: ${state.evalLevel}`, `Observations: ${state.evalNotes || '—'}`, '',
    'LEARNER FEEDBACK', `Rating: ${state.stars || '—'}/5 · Helped most: ${state.helped || '—'}`, `Comment: ${state.comment || '—'}`, '', `Lesson: ${state.evalUrl}`, `Generated: ${new Date().toLocaleString()}`];
}
function trackLine() {
  const contenu = `${state.evalUrl} · LILATE IA PREP 2 (profil secrétaire médicale – cabinet de cardiologie) : 1. Profil & présentation 2. Interface 3. Méthode 4. Accueillir une personne 5. Consulter des documents 6. Transmettre des consignes 7. Recueillir des informations 8. Grammaire & jeux 9. Simulation complète`;
  return [new Date().toLocaleDateString('fr-FR'), '1- Préparation au test', contenu, state.evalSkills.map(i => SKILLS[i]).join(', '), state.evalModes.map(i => MODES[i]).join(', '), state.evalLevel, state.evalNotes || ''].map(v => String(v).replace(/[\t\n]/g, ' ')).join('\t');
}
function download(text, name, type) { const blob = new Blob([text], { type }); const url = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 600); }
$('#dlTxt').addEventListener('click', () => { download(reportLines().join('\n'), 'Marie-Christine-LILATE-Prep2-Report.txt', 'text/plain;charset=utf-8'); $('#reportMsg').textContent = 'TXT report downloaded.'; });
$('#dlHtml').addEventListener('click', () => {
  const lines = reportLines();
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Marie-Christine · LILATE IA Prep 2 · Report</title><style>body{font-family:Arial,sans-serif;background:#f5faf7;color:#14201c;margin:0;padding:32px}.w{max-width:860px;margin:auto}.h{background:#173c31;color:#fff;border-radius:20px;padding:26px}.h span{color:#74ebc7}section{background:#fff;border:1px solid #d8e6df;border-radius:16px;padding:18px;margin-top:14px}p{margin:6px 0}</style></head><body><div class="w"><div class="h"><small>SPEAKEASYTISHA · LILATE IA</small><h1>Marie-Christine · <span>Exam Prep 2</span></h1><p>Independent training report — not an official LILATE or CEFR result.</p></div><section>${lines.slice(3).map(l => l ? `<p>${esc(l)}</p>` : '<br>').join('')}</section></div></body></html>`;
  download(html, 'Marie-Christine-LILATE-Prep2-Report.html', 'text/html;charset=utf-8'); $('#reportMsg').textContent = 'Readable report downloaded — open it in any browser.';
});
const copy = async (t, ok) => { try { await navigator.clipboard.writeText(t); $('#reportMsg').textContent = ok; toast(ok); } catch { $('#reportMsg').textContent = 'Copy is not available in this browser — use a download button.'; } };
$('#copyReport').addEventListener('click', () => copy(reportLines().join('\n'), 'Results copied.'));
$('#copyTrack').addEventListener('click', () => copy(trackLine(), 'Fiche line copied — paste it into the spreadsheet row.'));

renderProfile();
updateAll();
window.addEventListener('beforeunload', save);
})();
