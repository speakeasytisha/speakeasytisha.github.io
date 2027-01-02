/* =========================================================
   Françoise · LILATE IA · Final Exam Preparation · SpeakEasyTisha
   Independent training simulation — original content.
   Engine adapted from the Marie-Christine Prep 2 simulator.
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
const STORE = 'francoise_lilate_ia_final_v1';
const defaults = () => ({
  profile: { sit: 'poste', role: 'admin', sector: 'sport', club: '', site: '', size: 'small', team: 'vol', contacts: 'visiting', years: 'few', past: 'none', touched: false },
  introLvl: 'a2', gq: {}, xr: {}, order: {}, runs: {}, tour: {}, setup: {}, methodOk: false, studio: {}, studioIdx: 0, studioLvl: 'a2',
  hunt: { first: {}, tried: {}, idx: 0 }, mem: { wins: 0, best: null },
  evalSkills: [0, 1, 2, 3, 4], evalModes: [0, 1, 2, 3, 5, 6], evalLevel: 'En cours', evalNotes: '', evalUrl: 'https://speakeasytisha.github.io/Francoise/LILATE_Exam_Simulator/index.html',
  stars: 0, helped: '', comment: '', font: 16, fr: true, voice: 'en-GB', rate: '0.9'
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
   PROFILE · WHAT TO ENTER ON THE SET-UP SCREENS
   ========================================================= */
const ROLES = {
  admin: { label: 'Assistante administrative – association sportive ★ recommended', short: 'Administrative assistant · sports association', job: 'an administrative assistant', jobB2: 'the administrative assistant', fr: 'assistante administrative', verdict: 'best',
    why: 'It is exactly what you do today: emails, bookings, the accounts and the link between the club, the members and its partners. The test will build situations from the world you know best.',
    expect: ['A visiting team or coach calls about a tournament or a training camp', 'A company asks to book the sports hall or a team-building session', 'A message from the League, the town hall or a partner to pass on', 'A document to analyse: a grant, a quote, a schedule — then a recommendation'] },
  officer: { label: 'Chargée de gestion administrative et financière – association', short: 'Administrative & finance officer · association', job: 'an administrative and finance officer', jobB2: 'the administrative and finance officer', fr: 'chargée de gestion administrative et financière', verdict: 'ok',
    why: 'Also true, but “financière” pushes the test towards budgets, invoices and payment problems. Choose it only if you feel comfortable talking about money in English.',
    expect: ['A supplier calls about an unpaid invoice', 'An accountant asks for missing documents', 'You compare quotes and budgets', 'You explain a payment procedure to members'] },
  coord: { label: 'Coordinatrice de club sportif', short: 'Sports club coordinator', job: 'the club coordinator', jobB2: 'the club coordinator', fr: 'coordinatrice du club', verdict: 'ok',
    why: 'Possible, but “coordinator” suggests that you organise people and events on the ground. The situations may be about managing coaches and volunteers more than administration.',
    expect: ['You organise an event with volunteers', 'You handle a conflict about the training schedule', 'You brief coaches on a new rule', 'You plan a tournament'] },
  accountant: { label: 'Comptable (not recommended)', short: 'Accountant', job: 'an accountant', jobB2: 'an accountant', fr: 'comptable', verdict: 'no',
    why: 'You do not want to present yourself as an accountant — and you do not need to. It is not your current job title, and the test would generate technical finance situations (closing the accounts, audits, VAT) with much harder vocabulary.',
    expect: ['A client asks about the annual accounts', 'An auditor requests documents', 'Tax and VAT questions', 'Financial reports to analyse'] }
};
const SECTORS = {
  sport: ['Sport & loisirs · association sportive (volley-ball) ★', 'a volleyball association', 'une association de volley-ball'],
  assoc: ['Associations · vie associative', 'a non-profit association', 'une association'],
  finance: ['Comptabilité / finance (not recommended)', 'a finance organisation', 'une structure financière']
};
const SIZES = { small: 'Moins de 10 salariés (+ bénévoles) ★', mid: '10 à 49 salariés' };
const TEAMS = { vol: 'Non — mais je coordonne des bénévoles ★', no: 'Non', yes: 'Oui' };
const CONTACTS = {
  visiting: ['Visiting teams & foreign clubs ★', 'visiting teams and clubs from abroad', 'des équipes et des clubs étrangers'],
  players: ['International players & their families', 'international players and their families', 'des joueurs internationaux et leurs familles'],
  partners: ['Partners, sponsors & suppliers', 'partners, sponsors and suppliers', 'des partenaires, des sponsors et des fournisseurs']
};
const YEARS = { few: ['a few years', 'quelques années'], '2': ['two years', 'deux ans'], '3': ['three years', 'trois ans'], '5': ['five years', 'cinq ans'], '10': ['ten years', 'dix ans'] };
const PAST = {
  none: ['Don’t mention my previous job ★', '', ''],
  office: ['“I worked in administration for many years”', 'Before that, I worked in administration for many years.', 'Avant cela, j’ai travaillé de nombreuses années dans l’administration.'],
  background: ['“I have a background in finance”', 'Before that, I worked in finance for many years, so numbers are familiar to me.', 'Avant cela, j’ai travaillé de nombreuses années dans la finance.']
};
function fillSelect(sel, obj, labelFn) { sel.innerHTML = ''; Object.entries(obj).forEach(([k, v]) => sel.add(new Option(labelFn(k, v), k))); }
fillSelect($('#roleSel'), ROLES, (k, v) => v.label);
fillSelect($('#sectorSel'), SECTORS, (k, v) => v[0]);
fillSelect($('#sizeSel'), SIZES, (k, v) => v);
fillSelect($('#teamSel'), TEAMS, (k, v) => v);
fillSelect($('#contactsSel'), CONTACTS, (k, v) => v[0]);
fillSelect($('#yearsSel'), YEARS, (k, v) => k === 'few' ? 'A few years' : k + ' years');
fillSelect($('#pastSel'), PAST, (k, v) => v[0]);
const P = () => state.profile;
const fixProfile = () => { const d = defaults().profile, p = P(); [['role', ROLES], ['sector', SECTORS], ['size', SIZES], ['team', TEAMS], ['contacts', CONTACTS], ['years', YEARS], ['past', PAST]].forEach(([k, o]) => { if (!o[p[k]]) p[k] = d[k]; }); };
fixProfile();
const clubName = () => P().club.trim() || 'the volleyball club';
const clubNameFr = () => P().club.trim() || 'le club de volley';
function introText(lvl) {
  const p = P(), r = ROLES[p.role], y = YEARS[p.years][0], c = CONTACTS[p.contacts][1], past = PAST[p.past][1];
  const club = clubName();
  if (lvl === 'b1') return `Hello, I’m Françoise and I live in Corsica. I’m ${r.jobB2} at ${club}, a volleyball association — it’s a paid position, and I’ve been working there for ${y}. I’m mainly in charge of the administration: I answer the emails, I keep the accounts up to date and I manage the bookings of the sports hall for training sessions and matches. ${past ? past + ' ' : ''}In addition, I volunteer for four other associations: I do the accounts for one, I pass on the financial documents to the accountant for another, and I also help with heritage restoration and genealogy research. A few years ago, I spent a year in Vanuatu with my husband and our son, which taught me to adapt quickly. At work, I use English with ${c}, and I’d like to feel more confident when I do.`;
  return `Hello, my name is Françoise. I live in Corsica. I work as ${r.job} for ${club}, a volleyball association. It’s a paid job. I deal with the emails, I do the accounts and I book the sports hall for the training sessions and the matches. I have been working there for ${y}. ${past ? past + ' ' : ''}I also volunteer for four other associations. A few years ago, I lived in Vanuatu for one year with my husband and my son. In my job, I speak English with ${c}.`;
}
function introFr() {
  const p = P(), r = ROLES[p.role];
  return `Je m’appelle Françoise, j’habite en Corse. Je suis ${r.fr} pour ${clubNameFr()}, une association de volley-ball ; c’est un poste rémunéré, depuis ${YEARS[p.years][1]}. Je gère les e-mails, la comptabilité et les réservations du gymnase. ${PAST[p.past][2] ? PAST[p.past][2] + ' ' : ''}Je suis aussi bénévole dans quatre autres associations. Il y a quelques années, j’ai vécu un an au Vanuatu avec mon mari et mon fils. Au travail, je parle anglais avec ${CONTACTS[p.contacts][2]}.`;
}
function renderAdvisor() {
  const p = P();
  $('#advisorGrid').innerHTML = Object.entries(ROLES).map(([k, r]) => `<article class="adv ${r.verdict} ${k === p.role ? 'chosen' : ''}"><div class="adv-top"><span class="adv-badge">${r.verdict === 'best' ? '★ Best choice' : r.verdict === 'ok' ? 'Possible' : '✗ Avoid'}</span>${k === p.role ? '<span class="adv-you">your current choice</span>' : ''}</div><h4>${esc(r.short)}</h4><p>${esc(r.why)}</p><p class="mini-label">SITUATIONS YOU CAN EXPECT</p><ul>${r.expect.map(e => `<li>${esc(e)}</li>`).join('')}</ul><button type="button" class="btn ghost compact" data-pick="${k}">${k === p.role ? '✓ Selected' : 'Choose this'}</button></article>`).join('');
  $$('[data-pick]').forEach(b => b.addEventListener('click', () => { P().role = b.dataset.pick; P().touched = true; save(); renderProfile(); updateAll(); }));
}
function renderProfile() {
  const p = P();
  $$('#situationGrid button').forEach(b => b.classList.toggle('active', b.dataset.sit === p.sit));
  $('#roleSel').value = p.role; $('#sectorSel').value = p.sector; $('#sizeSel').value = p.size; $('#teamSel').value = p.team; $('#contactsSel').value = p.contacts; $('#yearsSel').value = p.years; $('#pastSel').value = p.past;
  if (document.activeElement !== $('#clubName')) $('#clubName').value = p.club;
  if (document.activeElement !== $('#clubSite')) $('#clubSite').value = p.site;
  const sitMsg = { poste: '✓ Correct for you: you have a paid job today, so you are “en poste”. Give your CURRENT job — not a former one.', retraite: 'Not your case: “retraite” would make the test ask for a former job (e.g. accountant). You have a paid job today → “Je suis en poste”.', emploi: 'Not your case: you are not looking for a job. → “Je suis en poste”.', etudiant: 'Not your case. → “Je suis en poste”.' };
  $('#situationMsg').textContent = sitMsg[p.sit];
  $('#situationMsg').className = 'tiny ' + (p.sit === 'poste' ? 'ok-msg' : 'warn-msg');
  const warn = [];
  if (p.role === 'accountant') warn.push('You chose “Comptable”. The test would then ask accounting questions — this is the title you wanted to avoid.');
  if (p.sector === 'finance') warn.push('Sector “Comptabilité / finance” would also push the situations towards finance. Choose “Sport & loisirs”.');
  if (!p.site.trim()) warn.push('Website: if the club has a site, give it. If not, use the club’s page on the Federation website or its Facebook / HelloAsso page. The field is about the organisation, not about you.');
  $('#profileWarn').innerHTML = warn.map(w => `<p>⚠ ${esc(w)}</p>`).join('') || '<p>✓ Your set-up answers are consistent: current job, sports sector, a small association, visiting teams as English contacts.</p>';
  $('#profileWarn').className = 'notice ' + (p.role === 'accountant' || p.sector === 'finance' ? 'warning' : 'neutral');
  $$('#introLevels button').forEach(b => b.classList.toggle('active', b.dataset.lvl === state.introLvl));
  $('#introText').textContent = introText(state.introLvl);
  $('#introFr').textContent = introFr();
  renderAdvisor();
}
$$('#situationGrid button').forEach(b => b.addEventListener('click', () => { P().sit = b.dataset.sit; P().touched = true; save(); renderProfile(); updateAll(); }));
[['roleSel', 'role'], ['sectorSel', 'sector'], ['sizeSel', 'size'], ['teamSel', 'team'], ['contactsSel', 'contacts'], ['yearsSel', 'years'], ['pastSel', 'past']].forEach(([id, k]) => $('#' + id).addEventListener('change', e => { P()[k] = e.target.value; P().touched = true; save(); renderProfile(); updateAll(); }));
[['clubName', 'club'], ['clubSite', 'site']].forEach(([id, k]) => $('#' + id).addEventListener('input', e => { P()[k] = e.target.value; P().touched = true; save(); renderProfile(); }));
$$('#introLevels button').forEach(b => b.addEventListener('click', () => { state.introLvl = b.dataset.lvl; save(); renderProfile(); }));
$('#introListen').addEventListener('click', () => speak(introText(state.introLvl)));
$('#introCopy').addEventListener('click', async () => { try { await navigator.clipboard.writeText(introText(state.introLvl)); toast('Introduction copied.'); } catch { toast('Copy is not available in this browser.'); } });

/* =========================================================
   THE PROCESS · BEFORE THE FIRST QUESTION
   ========================================================= */
const SETUP = [
  ['🔐', 'Log in & start', 'Log in on app.lilate.org and click « Commencer le test ». A verification code arrives by email.', 'Have your email open on your phone or in another device — not in another tab once the test has started.'],
  ['🪪', 'Confirm your details', 'Check your name and personal information.', 'Your name must match your ID card exactly.'],
  ['📶', 'Starting level', 'You choose a starting level (« niveau de départ »).', 'Choose honestly. Ask Tisha which level to pick before the day.'],
  ['💼', 'Your professional activity', 'Your job and your sector. The test uses them to adapt every question to your working world.', '→ Step 1 of this page: “Assistante administrative – association sportive”, sector “Sport & loisirs”.'],
  ['🏢', 'Your organisation', 'Name and website of the organisation, its size, whether you manage a team, and the people you speak to most in English.', '→ Your volleyball club, its website (or Federation / Facebook page), fewer than 10 employees, “no” for a team, visiting teams and clubs.'],
  ['♿', 'Specific needs (optional)', 'You can declare a specific need if you have one.', 'Optional — skip it if it doesn’t apply.'],
  ['🖼️', 'Profile photo', 'You upload a photo. It appears on your certificate.', 'Prepare a clear, recent, professional-looking photo in advance.'],
  ['📱', 'Identity check', 'Click « Accepter et continuer », scan the QR code with your phone, photograph your ID (front and back) and take a selfie.', 'Have your ID card and your charged phone next to you.'],
  ['🎧', 'Technical test', 'Audio, then camera and microphone: the level bar must move when you speak.', 'Use a headset if possible. Close all other applications first.'],
  ['📋', 'Surveillance conditions', 'You tick the boxes to accept the rules: camera and microphone on, browser activity checked, no translator, notes or search engine.', 'Clear your desk. Stay alone in a quiet room.'],
  ['🎬', 'Interface video', 'A short video shows how texts, audio documents and recordings appear.', 'Watch it calmly — Step 2 of this page shows you the same zones.'],
  ['▶️', 'The test starts', 'About 30 minutes, four parts. Every question has its own timer; when it reaches zero, the next question appears automatically.', 'Read the instruction, check the timer, answer — never leave an answer empty.']
];
$('#setupList').innerHTML = SETUP.map((s, i) => `<li class="${state.setup[i] ? 'seen' : ''}" data-setup="${i}"><button type="button" class="setup-head"><span class="setup-n">${i + 1}</span><span class="setup-ic">${s[0]}</span><strong>${esc(s[1])}</strong><em>▾</em></button><div class="setup-body"><p>${esc(s[2])}</p><p class="setup-tip">💡 ${esc(s[3])}</p></div></li>`).join('');
$$('#setupList li').forEach(li => $('.setup-head', li).addEventListener('click', () => { li.classList.toggle('open'); li.classList.add('seen'); state.setup[li.dataset.setup] = true; save(); updateAll(); }));
$('#setupOpenAll').addEventListener('click', () => { $$('#setupList li').forEach(li => { li.classList.add('open', 'seen'); state.setup[li.dataset.setup] = true; }); save(); updateAll(); });

/* =========================================================
   INTERFACE TOUR + METHOD
   ========================================================= */
const TOUR = [
  ['① Test en cours', 'Elapsed time. The whole test takes about 30 minutes. Do not watch this clock — watch the task timer on the right.', 'Temps écoulé : le test dure environ 30 minutes. Regardez plutôt le minuteur de la question, à droite.'],
  ['② Progression', 'The four parts: Accueil et interaction · Recueil et transcription · Recueil et transmission · Recueil et exploitation. About 7 minutes each. You always see where you are.', 'Les quatre parties, environ 7 minutes chacune. Vous voyez toujours où vous en êtes.'],
  ['③ The task', 'The situation: WHO you are, WHO you talk to, and WHAT you must do. Read the last sentence twice — it is the instruction.', 'La situation. Lisez deux fois la dernière phrase : c’est la consigne.'],
  ['④ Document / audio', 'A written document (email, table, notice) or an audio message. In Part 4 it can be a video. Note names, numbers, dates while you listen.', 'Un document écrit, un message audio, ou une vidéo en partie 4. Notez noms, chiffres et dates.'],
  ['⑤ Your answer', 'One answer (round buttons), several answers (read how many), or an open answer — written in the text box or recorded with the microphone.', 'Une réponse, plusieurs réponses, ou une réponse ouverte : écrite ou enregistrée.'],
  ['⑥ Validate', 'Validating sends your answer — you cannot come back. A short, simple answer is always better than an empty one.', 'Valider envoie la réponse, sans retour possible. Une réponse simple vaut toujours mieux que rien.'],
  ['⑦ Timer & criteria', 'Each question has its own time limit. At zero, the next question appears automatically. In this simulator, the criteria on the right show you what a good answer contains.', 'Chaque question a son minuteur ; à zéro, la question suivante s’affiche. Ici, les critères vous montrent ce qu’une bonne réponse contient.'],
  ['⑧ Surveillance', 'Camera and microphone stay on. Changing tab or opening another app is detected. No translator, no notes, no search engine, nobody else in the room.', 'Caméra et micro actifs, changement d’onglet détecté. Aucun traducteur, aucune note, personne dans la pièce.']
];
$$('.hot').forEach(h => { const i = +h.dataset.hot; if (state.tour[i]) h.classList.add('seen'); h.addEventListener('click', () => { const t = TOUR[i]; $('#tourExplain').innerHTML = `<p class="mini-label">ZONE ${i + 1} OF 8</p><h3>${t[0]}</h3><p>${t[1]}</p><p class="fr">${t[2]}</p><button class="btn secondary compact" type="button" data-say="${esc(t[1])}">▶ Listen</button>`; state.tour[i] = true; h.classList.add('seen'); save(); updateAll(); }); });

const METHOD = [
  ['Read', 'Read the situation and the last sentence: what must you DO?'],
  ['Time', 'Look at the timer: how long do you have?'],
  ['Listen / read', 'Play the audio or read the document. Note WHO · WHAT · WHEN · WHERE · HOW MUCH.'],
  ['Plan', 'Choose your route: start → key facts → action → check.'],
  ['Answer', 'Speak or write 3–5 clear, complete sentences. Use connectors.'],
  ['Validate', 'Check one fact (a date, a number), then validate.']
];
$('#methodGrid').innerHTML = METHOD.map((m, i) => `<article><span>${i + 1}</span><h4>${m[0]}</h4><p>${m[1]}</p></article>`).join('');
const methodBtn = document.createElement('div'); methodBtn.className = 'button-row';
methodBtn.innerHTML = `<button class="btn secondary" type="button" data-say="${esc(METHOD.map(m => m[0] + '. ' + m[1]).join(' '))}">▶ Listen to the method</button><button class="btn primary" type="button" id="methodOk">✓ I know the method</button>`;
$('#methodGrid').after(methodBtn);
$('#methodOk').addEventListener('click', () => { state.methodOk = true; save(); updateAll(); toast('Great — use these six moves in every task.'); });

/* =========================================================
   CONTENT · THE FOUR PARTS (official LILATE IA part names)
   ========================================================= */
const PARTS = [
/* ---------------- PART 1 ---------------- */
{ n: 1, fr: 'Accueil et interaction', en: 'Welcome & interaction', icon: '👋',
  what: 'You welcome a professional visitor — in person or on the phone — present yourself and your role, find out exactly what they need with good questions, reformulate, and propose a suitable service.',
  whatFr: 'Vous accueillez un visiteur professionnel (sur place ou au téléphone), vous vous présentez avec votre rôle, vous identifiez précisément son besoin, vous reformulez et vous proposez un service adapté.',
  steps: [['WELCOME', 'Greet and welcome — name, smile, offer a seat.'], ['PRESENT', 'Who you are and your role at the club.'], ['IDENTIFY', 'Open questions: who, how many, when, how long?'], ['REFORMULATE', '“So, if I understand correctly…”'], ['PROPOSE & CLOSE', 'A clear next step + “Is that OK for you?”']],
  vocab: [
    { c: 'At the club', icon: '🏐', items: [['the sports hall / the gymnasium', 'le gymnase (⚠ “a gym” = une salle de musculation)', 'I book the sports hall for every home game.'], ['a training session', 'un entraînement (⚠ not “a training” alone)', 'The under-15s have two training sessions a week.'], ['a home game · an away game', 'un match à domicile · à l’extérieur', 'Our next home game is on Saturday at 8 p.m.'], ['the season', 'la saison', 'The season starts in September.'], ['a player licence', 'une licence', 'Every player needs a valid licence.'], ['the membership fee', 'la cotisation', 'The membership fee is €180 for adults.']] },
    { c: 'Your role', icon: '💼', items: [['to be in charge of', 'être chargée de', 'I’m in charge of the club’s administration.'], ['to deal with', 's’occuper de, traiter', 'I deal with all the emails from members.'], ['to keep the accounts up to date', 'tenir la comptabilité à jour', 'I keep the accounts up to date every month.'], ['a paid position', 'un poste rémunéré', 'My job at the club is a paid position.'], ['to volunteer · a volunteer', 'faire du bénévolat · un(e) bénévole', 'I volunteer for four other associations.'], ['the board · the president · the treasurer', 'le bureau / CA · le président · le trésorier', 'I’ll check with the board and get back to you.']] },
    { c: 'Welcoming', icon: '👋', items: [['to be expecting someone', 'attendre quelqu’un (prévu)', 'Good morning, Mr Carter — we were expecting you.'], ['to show someone around', 'faire visiter', 'Would you like me to show you around?'], ['to have a seat', 's’asseoir', 'Please come in and have a seat.'], ['to get back to someone', 'revenir vers quelqu’un', 'I’ll get back to you by Friday.'], ['to look forward to + -ing', 'avoir hâte de', 'We look forward to welcoming your team.']] },
    { c: 'Services & requests', icon: '🤝', items: [['to host (a team, an event)', 'accueillir, recevoir', 'We can host your team in April.'], ['a youth exchange', 'un échange de jeunes', 'They would like to organise a youth exchange.'], ['a training camp', 'un stage sportif', 'They are planning a training camp in August.'], ['a team-building session', 'une activité de cohésion d’équipe', 'A hotel wants a team-building session for its staff.'], ['a quote', 'un devis (⚠ not “a devis”)', 'I’ll send you a quote by email.'], ['availability', 'disponibilité(s)', 'I need to check the hall’s availability.']] }
  ],
  phrases: [
    { f: '1 · Greet & welcome', items: [['Good morning, Mr Carter. Welcome to the club!', 'Bonjour M. Carter. Bienvenue au club !'], ['Hello, Françoise speaking, from the volleyball club. How can I help you?', 'Bonjour, Françoise du club de volley à l’appareil. Que puis-je faire pour vous ?'], ['Please come in and have a seat. Would you like a coffee?', 'Entrez, asseyez-vous. Voulez-vous un café ?'], ['I hope you found us easily.', 'J’espère que vous nous avez trouvés facilement.']] },
    { f: '2 · Present yourself & your role', items: [['I’m Françoise — I’m in charge of the club’s administration.', 'Je suis Françoise, je suis chargée de l’administration du club.'], ['I deal with the emails, the accounts and the bookings of the sports hall.', 'Je m’occupe des e-mails, de la comptabilité et des réservations du gymnase.'], ['We exchanged emails last week, I think.', 'Nous avons échangé des e-mails la semaine dernière, je crois.']] },
    { f: '3 · Identify the need', items: [['What can I do for you?', 'Que puis-je faire pour vous ?'], ['How many players and staff would come?', 'Combien de joueurs et d’encadrants viendraient ?'], ['When exactly would you like to come, and for how long?', 'Quand exactement souhaitez-vous venir, et pour combien de temps ?'], ['Could you tell me what kind of activity you have in mind?', 'Pourriez-vous me dire quel type d’activité vous envisagez ?']] },
    { f: '4 · Clarify & reformulate', items: [['Sorry, could you repeat the date, please?', 'Pardon, pourriez-vous répéter la date ?'], ['Could you spell your surname, please?', 'Pourriez-vous épeler votre nom ?'], ['So, if I understand correctly, you’d like…', 'Donc, si je comprends bien, vous souhaitez…'], ['Just to check: that’s about thirty people on a Saturday afternoon?', 'Pour vérifier : environ trente personnes un samedi après-midi ?']] },
    { f: '5 · Propose a service', items: [['We could organise a two-hour session in the sports hall.', 'Nous pourrions organiser une séance de deux heures au gymnase.'], ['I suggest that I check the hall’s availability and send you a quote.', 'Je vous propose de vérifier la disponibilité du gymnase et de vous envoyer un devis.'], ['Would you like me to show you the sports hall?', 'Voulez-vous que je vous montre le gymnase ?']] },
    { f: '6 · Close', items: [['I’ll get back to you by Friday.', 'Je reviens vers vous d’ici vendredi.'], ['Is that OK for you?', 'Cela vous convient-il ?'], ['Thank you for calling. Have a nice day!', 'Merci de votre appel. Bonne journée !'], ['Don’t hesitate to contact me if you have any questions.', 'N’hésitez pas à me contacter si vous avez des questions.']] }
  ],
  grammar: { title: 'Asking questions — direct and indirect', intro: 'Direct question: (question word) + AUXILIARY + subject + verb. With “be”: no extra auxiliary. If who / what is the SUBJECT: no do / did. Indirect question (more polite, B1+): Could you tell me / Do you know + question word + subject + verb — normal order, no do.', introFr: 'Question directe : mot interrogatif + auxiliaire + sujet + verbe. Avec « be » : pas d’auxiliaire. Si who/what est sujet : pas de do. Question indirecte : Could you tell me + mot interrogatif + sujet + verbe (ordre normal, sans do).',
    table: [['QW + aux + subject + verb', 'When does the tournament start?'], ['be: verb before subject', 'Where are you coming from?'], ['subject question: no do', 'Who gave you our number?'], ['indirect: normal order', 'Could you tell me when the tournament starts?']],
    note: 'From your own text: “Where you are coming from?” ✗ → “Where are you coming from?” ✓ · “What time you plan to arrive?” ✗ → “What time do you plan to arrive?” ✓',
    quiz: [{ q: 'How many players ___ in your team?', o: ['are there', 'there are', 'do there'], h: 'Question with “there is / there are” → are there…?', e: 'How many players are there…?' },
      { q: 'What time ___ your flight land?', o: ['does', 'is', 'do'], h: '“your flight” = it → does + base verb.', e: 'What time does your flight land?' },
      { q: '___ you like to visit the sports hall now?', o: ['Would', 'Do', 'Are'], h: 'Polite offer: Would you like…?', e: 'Would you like to…?' },
      { q: 'Who ___ you our phone number?', o: ['gave', 'did give', 'does gave'], h: 'Who is the subject → no “did”.', e: 'Who gave you…?' },
      { q: 'Could you tell me when ___?', o: ['the team arrives', 'does the team arrive', 'arrives the team'], h: 'Indirect question → normal order, no “does”.', e: 'Could you tell me when the team arrives?' },
      { q: 'Do you know if ___ a car park near the hall?', o: ['there is', 'is there', 'there has'], h: 'Indirect question → “there is”, normal order.', e: 'Do you know if there is…?' }] },
  order: [{ s: 'Could you tell me when your team is arriving?', fr: 'Pourriez-vous me dire quand votre équipe arrive ?' }, { s: 'Would you like me to show you the sports hall?', fr: 'Voulez-vous que je vous montre le gymnase ?' }, { s: 'How many players are coming with you?', fr: 'Combien de joueurs viennent avec vous ?' }, { s: 'I’m in charge of the administration of the club.', fr: 'Je suis chargée de l’administration du club.' }],
  tasks: [
    { id: 'p1t1', part: 1, type: 'single', scen: 'SITUATION · CLUB OFFICE · TUESDAY MORNING', title: 'Welcome a visiting coach',
      context: 'You work for a volleyball association in Corsica. A coach from England arrives at the club office for a meeting.',
      audio: 'Good morning. I’m Daniel Carter, from Bristol Volleyball Club. I have an appointment with the person in charge of administration.', instruction: 'Choose the most appropriate first response.',
      opts: ['Good morning, Mr Carter, and welcome! I’m Françoise — I’m in charge of the administration. Please come in and have a seat. Would you like a coffee?', 'Yes, I know. Sit down there.', 'Good morning. I have an appointment too.', 'The administration is closed this morning. Come back later.'], ans: 0, time: 90,
      criteria: ['You greet and welcome the visitor warmly.', 'You identify yourself and your role.', 'You make him feel comfortable.'],
      hint: 'Look for three things: a greeting + who you are + a welcoming gesture.', answer: 'The first answer greets Mr Carter, presents you and your role and welcomes him. The others are rude, confusing or unhelpful.' },
    { id: 'p1t2', part: 1, type: 'multi', scen: 'SITUATION · CLUB OFFICE · THE MEETING', title: 'Ask the right questions',
      context: 'Mr Carter explains why he is here.', audio: 'We’d like to bring our under-seventeen team to Corsica next spring for a youth exchange. We’d play a few friendly matches and train with your young players.',
      instruction: 'Choose the TWO questions that best help you identify his need. Select exactly two answers.',
      opts: ['How many players and staff would come?', 'When exactly would you like to come, and for how long?', 'Why do you want to come to Corsica and not to Sardinia?', 'How much do your players pay for their licence?'], ans: [0, 1], time: 90,
      criteria: ['You ask for the practical information you need (numbers, dates).', 'Your questions are relevant and polite.'],
      hint: 'To organise a youth exchange, what do you need to know first?', answer: 'Numbers and dates are essential to organise the exchange. The other questions are not useful — or not polite.' },
    { id: 'p1t3', part: 1, type: 'single', scen: 'SITUATION · PHONE CALL', title: 'Reformulate a request',
      context: 'The phone rings. A woman from a hotel group calls the club.', audio: 'Hello, I’m Sarah Mills from Sunrise Hotels. We’d like to organise a team-building afternoon for our staff. There would be around thirty people, and most of them have never played volleyball.',
      instruction: 'Choose the best reformulation to check that you have understood.',
      opts: ['So, if I understand correctly, you’d like a volleyball afternoon for about thirty beginners — is that right?', 'So you want to play a match against our senior team?', 'Thirty people is too many for us.', 'OK. Goodbye.'], ans: 0, time: 90,
      criteria: ['You reformulate the request accurately.', 'You check with a question.'],
      hint: 'A good reformulation repeats the key facts (what + how many + level) and ends with a check.', answer: 'The first answer repeats the key facts (a team-building afternoon, about thirty people, beginners) and checks with “is that right?”.' },
    { id: 'p1t4', part: 1, type: 'oral', scen: 'SITUATION · CLUB OFFICE', title: 'Welcome Mr Carter and identify his need',
      context: 'Mr Carter, the coach from Bristol Volleyball Club, is sitting in your office. He wants to organise a youth exchange next spring.', instruction: 'Welcome him, present yourself and your role, ask two questions about his project and propose a next step. Speak for 45 to 60 seconds.', time: 150,
      criteria: ['You welcome Mr Carter and present your role.', 'You ask two relevant questions.', 'You propose a clear next step.'],
      hint: 'Route: Welcome → I’m Françoise, I’m in charge of… → How many…? When…? → I suggest… → Is that OK?',
      models: { a2: 'Good morning, Mr Carter, and welcome to the club. I’m Françoise and I’m in charge of the administration: the emails, the accounts and the bookings of the sports hall. So, you would like to bring your under-17 team next spring. How many players and coaches would come? And when exactly would you like to come? I can check the sports hall and send you a proposal by email next week. Is that OK for you?',
        b1: 'Good morning, Mr Carter, and welcome to Corsica — I hope you found us easily. I’m Françoise; I’m in charge of the club’s administration, so I deal with the emails, the accounts and the bookings of the municipal sports hall. If I understand correctly, you’d like to bring your under-17 team for a youth exchange next spring. Could you tell me how many players and staff would come, and which dates you have in mind? Once I have that, I’ll check the hall’s availability with the town hall and send you a detailed proposal by the end of next week. Would you like me to show you the sports hall now?' } }
  ] },
/* ---------------- PART 2 ---------------- */
{ n: 2, fr: 'Recueil et transcription', en: 'Gather & transcribe', icon: '📝',
  what: 'You read a document or listen to a message, find the key information and restate it in another format — notes, a form, a short email or a message to a colleague.',
  whatFr: 'Vous lisez un document ou écoutez un message, vous trouvez l’information essentielle et vous la reformulez sous une autre forme : notes, formulaire, e-mail court ou message à un collègue.',
  steps: [['SKIM', 'What is it? Who is writing / speaking? Why?'], ['KEY FACTS', 'WHO · WHAT · WHEN · WHERE · HOW MUCH'], ['NOTE', 'Keywords only — numbers and names exactly.'], ['REFORMULATE', 'Your words, in the new format.'], ['CHECK', 'Dates, amounts, names, spelling.']],
  vocab: [
    { c: 'Documents & messages', icon: '📄', items: [['a voicemail', 'un message vocal', 'Mr Paoli left a voicemail this morning.'], ['an attachment', 'une pièce jointe', 'Please find the list in the attachment.'], ['a bank statement', 'un relevé bancaire', 'He needs the bank statements for October.'], ['a receipt', 'un reçu, un justificatif', 'There are four receipts for the minibus.'], ['an invoice', 'une facture', 'The supplier sent us an invoice.'], ['a deadline', 'une date limite', 'The deadline is Friday the eleventh.']] },
    { c: 'Money & accounts', icon: '💶', items: [['the end-of-year accounts', 'les comptes de fin d’exercice', 'The accountant is preparing the end-of-year accounts.'], ['income · expenses', 'les recettes · les dépenses', 'Our expenses were higher than our income.'], ['a grant', 'une subvention', 'We received a grant from the town hall.'], ['a deposit', 'un acompte, des arrhes', 'The hotel asks for a 30% deposit.'], ['to reimburse', 'rembourser', 'The club will reimburse your travel costs.'], ['the balance', 'le solde', 'The balance is due on arrival.']] },
    { c: 'Bookings & schedules', icon: '📅', items: [['a booking request', 'une demande de réservation', 'I sent a booking request to the town hall.'], ['the schedule', 'le planning', 'Here is the schedule of the sports hall.'], ['fully booked', 'complet', 'The hall is fully booked on the 24th.'], ['to postpone · to bring forward', 'reporter · avancer', 'The meeting has been brought forward to Monday.'], ['from 2 to 6 p.m.', 'de 14 h à 18 h', 'The hall is available from 2 to 6 p.m.'], ['on Saturdays', 'le samedi (tous les samedis)', 'The seniors play on Saturdays.']] }
  ],
  phrases: [
    { f: '1 · Locate the information', items: [['According to the message, …', 'D’après le message, …'], ['The document says that…', 'Le document indique que…'], ['In the second paragraph, I can see that…', 'Au deuxième paragraphe, je vois que…']] },
    { f: '2 · Report a message', items: [['Mr Paoli called about the end-of-year accounts.', 'M. Paoli a appelé au sujet des comptes de fin d’exercice.'], ['He said that three documents were still missing.', 'Il a dit qu’il manquait encore trois documents.'], ['He asked us to send everything by Friday.', 'Il nous a demandé de tout envoyer d’ici vendredi.'], ['He also told me that the meeting had been moved.', 'Il m’a aussi dit que la réunion avait été déplacée.']] },
    { f: '3 · Start an email', items: [['Dear Paul, / Dear Ms Mills,', 'Cher Paul, / Madame,'], ['Further to your message, …', 'Suite à votre message, …'], ['Just to let you know that…', 'Pour information, …'], ['Thank you for your call this morning.', 'Merci pour votre appel de ce matin.']] },
    { f: '4 · Ask, attach, close', items: [['Please find attached the updated list.', 'Veuillez trouver ci-joint la liste à jour.'], ['Could you send me the receipts by Wednesday?', 'Pourriez-vous m’envoyer les reçus d’ici mercredi ?'], ['I look forward to hearing from you.', 'Dans l’attente de votre réponse.'], ['Kind regards, Françoise', 'Bien cordialement, Françoise']] }
  ],
  grammar: { title: 'Reporting a message: say · tell · ask + back-shift', intro: 'SAY (that) — no person after it. TELL + person + (that). ASK + if / whether (yes/no question). ASK + person + TO + verb (a request). When you report, the tense often goes one step back: need → needed, will → would, can → could, is moved → had been moved.', introFr: 'SAY sans personne, TELL + personne, ASK + if (question oui/non), ASK + personne + TO + verbe (demande). Au discours indirect, le temps recule souvent : need → needed, will → would, can → could.',
    table: [['say (that)', 'He said that he needed the statements.'], ['tell + person (that)', 'He told me that the deadline was Friday.'], ['ask + if / whether', 'He asked if the meeting was still on Tuesday.'], ['ask + person + to', 'He asked us to send everything by email.']],
    note: 'Time words change too: tomorrow → the next day · next week → the following week · here → there.',
    quiz: [{ q: 'Mr Paoli ___ me that the deadline was Friday.', o: ['told', 'said', 'asked'], h: 'There is a person (me) after the verb.', e: 'tell + person' },
      { q: 'He ___ that four receipts were missing.', o: ['said', 'told', 'asked'], h: 'No person after the verb.', e: 'say (that)' },
      { q: 'He asked ___ the meeting was still on Tuesday.', o: ['if', 'that', 'to'], h: 'A yes/no question → ask if.', e: 'asked if…' },
      { q: 'He asked us ___ the documents by email.', o: ['to send', 'send', 'sending'], h: 'ask + person + to + verb.', e: 'asked us to send' },
      { q: '“I need the bank statements.” → He said he ___ the bank statements.', o: ['needed', 'needs', 'is needing'], h: 'Back-shift: present → past.', e: 'he needed' },
      { q: '“We will meet on Thursday.” → She said they ___ on Thursday.', o: ['would meet', 'will met', 'meet'], h: 'will → would.', e: 'would meet' }] },
  order: [{ s: 'He asked us to send everything by Friday.', fr: 'Il nous a demandé de tout envoyer d’ici vendredi.' }, { s: 'Please find attached the updated membership list.', fr: 'Veuillez trouver ci-joint la liste des adhérents à jour.' }, { s: 'He told me that the meeting had been moved to Thursday.', fr: 'Il m’a dit que la réunion avait été déplacée à jeudi.' }],
  tasks: (() => {
    const audio = 'Hello, this is Marc Paoli from Paoli and Associates. This message is for the person in charge of the volleyball club’s accounts. I’m preparing your end-of-year accounts, and I’m still missing three things. First, the bank statements for October, November and December. Second, the receipts for the minibus expenses — I think there are four of them. And finally, the updated membership list, because the number of members has changed. Could you send everything by email by Friday the eleventh? Oh, and one more thing: our meeting on Tuesday the fifteenth is moved to Thursday the seventeenth, at half past two, at my office. Thank you!';
    const hallDoc = `<p><em>From: Luc Santoni, Town Sports Office · Subject: Sports hall — Saturdays in January</em><br><em>“Hello, following your request, here are the slots in the municipal sports hall for January. Capacity: 120 people. Please confirm by 20 December.”</em></p>
<table><tr><th>Slot</th><th>Day</th><th>Time</th><th>Status</th></tr>
<tr><td>A</td><td>Saturday 10 January</td><td>9:00 – 12:00</td><td>Available</td></tr>
<tr><td>B</td><td>Saturday 17 January</td><td>14:00 – 18:00</td><td>Available</td></tr>
<tr><td>C</td><td>Saturday 24 January</td><td>14:00 – 18:00</td><td class="full">Booked · regional tournament</td></tr>
<tr><td>D</td><td>Sunday 25 January</td><td>14:00 – 18:00</td><td>Available</td></tr></table>`;
    return [
      { id: 'p2t1', part: 2, type: 'multi', scen: 'SITUATION · VOICEMAIL FROM THE ACCOUNTANT', title: 'Catch the key information', context: 'You arrive at the club office. There is a voicemail for you.', audio, instruction: 'Select the TWO statements that are true. Select exactly two answers.',
        opts: ['He needs the bank statements for the last three months of the year.', 'The meeting is now on Thursday the 17th at 2:30.', 'There are fourteen receipts for the minibus.', 'The meeting will take place at the club.'], ans: [0, 1], time: 120,
        criteria: ['You identify the documents requested.', 'You identify the change of meeting.'], hint: 'Listen for: the months, the number of receipts, the new day and time, and the place.', answer: 'He needs the October, November and December statements, and the meeting moves to Thursday 17th at 2:30. There are FOUR receipts, and the meeting is at HIS office.' },
      { id: 'p2t2', part: 2, type: 'form', formHead: '📝 PHONE MESSAGE — FOR THE PRESIDENT', scen: 'SITUATION · TAKE NOTES', title: 'Complete the message slip', context: 'The president, Paul, will need this information. Take notes from the voicemail.', audio, audioLabel: 'Replay Mr Paoli’s message', instruction: 'Complete the message slip with keywords — not full sentences.', time: 210,
        fields: [{ l: 'Caller', a: ['paoli', 'accountant'], m: 'Marc Paoli — the accountant (Paoli and Associates)' }, { l: 'Document 1', a: ['statement'], m: 'Bank statements: Oct · Nov · Dec' }, { l: 'Document 2', a: ['minibus', 'receipt'], m: '4 receipts — minibus expenses' }, { l: 'Document 3', a: ['member'], m: 'Updated membership list' }, { l: 'Deadline', a: ['friday', '11'], m: 'By email, by Friday 11th' }, { l: 'Meeting', a: ['thursday', '17', '2:30', '2.30', 'half past two', '14'], m: 'Moved: Tue 15 → Thu 17, 2:30 p.m., at his office' }],
        criteria: ['You note the three documents.', 'You note the deadline and the meeting change.', 'Names, dates and times are exact.'], hint: 'Listen once for the general idea, a second time for the details. Write keywords: “bank statements Oct–Dec”.', answer: 'Marc Paoli (accountant) · bank statements Oct–Dec · 4 minibus receipts · updated membership list · by email, Friday 11th · meeting moved to Thursday 17th, 2:30, his office.' },
      { id: 'p2t3', part: 2, type: 'write', scen: 'SITUATION · EMAIL TO THE PRESIDENT', title: 'Pass on the accountant’s message by email', context: 'Write to Paul, the club president, to report Mr Paoli’s message.', audio, audioLabel: 'Replay Mr Paoli’s message', instruction: 'Write a short email (4–5 sentences): who called, what he needs, the deadline and the meeting change.', time: 270,
        keywords: [['paoli', 'accountant'], ['statement'], ['minibus', 'receipt'], ['member'], ['friday', '11'], ['thursday', '17']], kwLabels: ['who called', 'the bank statements', 'the minibus receipts', 'the membership list', 'the deadline (Friday 11th)', 'the new meeting (Thursday 17th)'], threshold: 5,
        criteria: ['Your email contains all the key information.', 'You report the message correctly (said / asked us to…).', 'Your email is clear and well organised.'], hint: 'Dear Paul, → Mr Paoli called about… → He needs… → He asked us to… by… → He also told me that… → Kind regards,',
        models: { a2: 'Dear Paul, Mr Paoli, the accountant, called this morning about the end-of-year accounts. He needs three documents: the bank statements for October, November and December, the four minibus receipts and the updated membership list. He asked us to send everything by email by Friday 11th. He also told me that the meeting is now on Thursday 17th at 2:30 at his office. Kind regards, Françoise',
          b1: 'Dear Paul, just to let you know that Mr Paoli called this morning about the end-of-year accounts. He said he was still missing three things: the bank statements from October to December, the four receipts for the minibus expenses, and the updated membership list, since our numbers have changed. He asked us to send everything by email by Friday 11th. He also told me that our meeting had been moved from Tuesday 15th to Thursday 17th at 2:30, still at his office. Could you give me the minibus receipts by Wednesday so that I can send everything in time? Kind regards, Françoise' } },
      { id: 'p2t4', part: 2, type: 'single', scen: 'SITUATION · EMAIL FROM THE TOWN SPORTS OFFICE', title: 'Find the right slot for Sunrise Hotels', context: 'Sarah Mills (Sunrise Hotels) wants a team-building session on a Saturday afternoon in January, for about 30 people, for 3 to 4 hours. The town sports office sends you the slots.', doc: hallDoc,
        instruction: 'Which slot can you offer Ms Mills?', opts: ['Slot A', 'Slot B', 'Slot C', 'Slot D'], ans: 1, time: 120,
        criteria: ['You check every condition: Saturday · afternoon · available · 3–4 hours.', 'You choose the only suitable slot.'], hint: 'Four conditions: Saturday + afternoon + available + long enough.', answer: 'Slot B: Saturday 17th, 2 to 6 p.m., available. A is in the morning, C is booked for the tournament, D is a Sunday.' }
    ];
  })() },
/* ---------------- PART 3 ---------------- */
{ n: 3, fr: 'Recueil et transmission', en: 'Gather & pass on', icon: '📢',
  what: 'You listen to information — often a change, a rule or a procedure — and pass on the instructions clearly to other people (coaches, players, parents, a colleague), in the right order, with the key facts, and you check that they understood.',
  whatFr: 'Vous écoutez une information (souvent un changement, une règle ou une procédure) et vous transmettez clairement les consignes (aux entraîneurs, joueurs, parents, collègues), dans l’ordre, avec les faits essentiels, puis vous vérifiez la compréhension.',
  steps: [['SOURCE', '“I’ve just had a message from the League…”'], ['WHAT CHANGES', 'What, from when, where.'], ['WHAT TO DO', 'Instructions in order: first, then, finally.'], ['WHY', 'The reason in a few words.'], ['CHECK', '“Is that clear? Any questions?”']],
  vocab: [
    { c: 'Rules & procedures', icon: '📋', items: [['a procedure', 'une procédure', 'The League has a new procedure for match sheets.'], ['compulsory / mandatory', 'obligatoire', 'The online training is compulsory for one person per club.'], ['optional', 'facultatif', 'The paper copy is now optional.'], ['to comply with', 'respecter (une règle)', 'All clubs must comply with the new rule.'], ['the match sheet', 'la feuille de match', 'The referee signs the match sheet on a tablet.'], ['a fine', 'une amende, une pénalité', 'Clubs that don’t comply may get a fine.']] },
    { c: 'Changes', icon: '🔄', items: [['to be closed for repairs', 'être fermé pour travaux', 'The hall will be closed for repairs.'], ['from … onwards', 'à partir de…', 'From 1 February onwards, everything is digital.'], ['instead of', 'au lieu de', 'at the school gymnasium instead of the sports hall'], ['until further notice', 'jusqu’à nouvel ordre', 'Training is cancelled until further notice.'], ['to take effect', 'entrer en vigueur', 'The new rule takes effect next month.'], ['to replace', 'remplacer', 'The app will replace the paper sheet.']] },
    { c: 'Passing on', icon: '📨', items: [['to let someone know', 'prévenir quelqu’un', 'Could you let the parents know?'], ['to remind someone to', 'rappeler à quelqu’un de', 'Please remind the players to bring indoor shoes.'], ['to make sure that', 's’assurer que', 'Make sure every licence is valid.'], ['to forward', 'transférer (un e-mail)', 'I’ll forward you the League’s email.'], ['as soon as possible', 'dès que possible', 'Please reply as soon as possible.'], ['the caretaker', 'le gardien', 'The caretaker will open the door at 5:45.']] }
  ],
  phrases: [
    { f: '1 · Introduce the source', items: [['I’ve just had a message from the Regional League.', 'Je viens d’avoir un message de la Ligue régionale.'], ['The town hall has informed us that…', 'La mairie nous a informés que…'], ['Paul asked me to tell you that…', 'Paul m’a demandé de vous dire que…']] },
    { f: '2 · Explain the change', items: [['From 1 February, the paper match sheet will be replaced by an app.', 'À partir du 1er février, la feuille papier sera remplacée par une appli.'], ['The sports hall will be closed from the 12th to the 18th.', 'Le gymnase sera fermé du 12 au 18.'], ['Training will take place at the school gymnasium instead.', 'L’entraînement aura lieu au gymnase de l’école à la place.']] },
    { f: '3 · Instructions in order', items: [['First, check the licences on the app.', 'D’abord, vérifiez les licences sur l’appli.'], ['Then, the referee signs the sheet on a tablet.', 'Ensuite, l’arbitre signe la feuille sur une tablette.'], ['Finally, make sure someone attends the training.', 'Enfin, assurez-vous que quelqu’un assiste à la formation.']] },
    { f: '4 · Obligation & permission', items: [['You must / You have to check every licence.', 'Vous devez vérifier chaque licence.'], ['You don’t have to print anything any more.', 'Vous n’avez plus besoin de rien imprimer.'], ['Players mustn’t wear outdoor shoes inside.', 'Les joueurs ne doivent pas porter de chaussures d’extérieur.']] },
    { f: '5 · Explain why', items: [['…because the floor is being repaired.', '…car le sol est en réparation.'], ['…so that the matches can start on time.', '…pour que les matchs puissent commencer à l’heure.'], ['The reason is that the League wants to save paper and time.', 'La raison est que la Ligue veut économiser du papier et du temps.']] },
    { f: '6 · Check', items: [['Is that clear for everyone?', 'Est-ce clair pour tout le monde ?'], ['Do you have any questions?', 'Avez-vous des questions ?'], ['Could you let the parents know as soon as possible?', 'Pourriez-vous prévenir les parents dès que possible ?']] }
  ],
  grammar: { title: 'Obligation & procedures: must · have to · don’t have to · mustn’t + passive', intro: 'must / have to = it is necessary. mustn’t = it is forbidden. don’t have to = it is NOT necessary (but allowed). Future obligation: will have to. Procedures are often in the passive: be + past participle (The sheet is signed… must be signed… will be replaced…).', introFr: 'must / have to = obligation. mustn’t = interdiction. don’t have to = pas obligatoire. Futur : will have to. Les procédures sont souvent au passif : be + participe passé.',
    table: [['must / have to', 'Coaches must check every licence.'], ['mustn’t = forbidden', 'Players mustn’t wear outdoor shoes inside.'], ['don’t have to = not necessary', 'You don’t have to print the match sheet.'], ['passive (procedure)', 'The sheet must be signed by both coaches.']],
    note: '⚠ mustn’t ≠ don’t have to. « Il ne faut pas » = mustn’t · « Ce n’est pas obligatoire » = don’t have to.',
    quiz: [{ q: 'Players ___ wear outdoor shoes in the hall — it’s forbidden.', o: ['mustn’t', 'don’t have to', 'must'], h: 'Forbidden → mustn’t.', e: 'mustn’t = interdit' },
      { q: 'You ___ bring a printed copy — the sheet is on the app now.', o: ['don’t have to', 'mustn’t', 'must'], h: 'Not necessary → don’t have to.', e: 'don’t have to = pas obligatoire' },
      { q: 'The match sheet must ___ by both coaches.', o: ['be signed', 'signed', 'sign'], h: 'Passive: be + past participle.', e: 'must be signed' },
      { q: 'From 1 February, coaches ___ check the licences on the app.', o: ['will have to', 'will must', 'must will'], h: 'Future obligation: will have to.', e: 'will have to' },
      { q: 'The paper sheet ___ by an app next month.', o: ['will be replaced', 'will replace', 'is replacing'], h: 'The sheet doesn’t replace — it IS replaced (passive).', e: 'will be replaced' },
      { q: 'First, check the licences. ___, sign the match sheet.', o: ['Then', 'After', 'Before'], h: 'Sequence: First… Then… Finally…', e: 'First… Then…' }] },
  order: [{ s: 'The match sheet must be signed by both coaches.', fr: 'La feuille de match doit être signée par les deux entraîneurs.' }, { s: 'You don’t have to print anything any more.', fr: 'Vous n’avez plus besoin de rien imprimer.' }, { s: 'Could you let the parents know as soon as possible?', fr: 'Pourriez-vous prévenir les parents dès que possible ?' }],
  tasks: (() => {
    const league = 'Hello, this is Claire Moretti from the Regional Volleyball League, with an important message for all clubs. From the first of February, the paper match sheet will be replaced by the e-match sheet on the League app. Before each match, both coaches must check the players’ licences on the app — players without a valid licence cannot play. The referee will sign the sheet on a tablet, so you don’t have to print anything any more. A short online training session is organised on Wednesday the twenty-first of January at seven p.m., and at least one person from each club must attend. Thank you.';
    const hall = 'Hello, it’s Luc Santoni from the town sports office. I’m afraid the municipal sports hall will be closed from Monday the twelfth to Sunday the eighteenth of January, because the floor is being repaired. During that week, your training sessions can take place at the Saint-Joseph school gymnasium, from six to eight p.m. The caretaker will open the door at a quarter to six. Please remind your players that outdoor shoes are not allowed inside. Thanks.';
    return [
      { id: 'p3t1', part: 3, type: 'multi', scen: 'SITUATION · MESSAGE FROM THE REGIONAL LEAGUE', title: 'Understand the new procedure', context: 'The Regional Volleyball League leaves a message for all clubs.', audio: league, instruction: 'Select the TWO correct pieces of information. Select exactly two answers.',
        opts: ['From 1 February, match sheets will be digital.', 'Coaches must check the licences on the app before each match.', 'Clubs must still print the match sheet.', 'The online training is on a Saturday morning.'], ans: [0, 1], time: 120,
        criteria: ['You identify the change and its date.', 'You identify an instruction for the coaches.'], hint: 'Listen for: from when, what changes, what coaches must do.', answer: 'From 1 February the match sheet is on the app, and coaches must check licences before each match. Clubs don’t have to print anything, and the training is on Wednesday 21st at 7 p.m.' },
      { id: 'p3t2', part: 3, type: 'single', scen: 'SITUATION · A COACH ASKS YOU', title: 'Correct a misunderstanding', context: 'Jean-Marc, the coach of the senior men’s team, comes to the office.', audio: 'Hi Françoise. I heard something about the match sheets. So we still need to bring the paper sheet on Saturdays, right?', instruction: 'Choose the best reply.',
        opts: ['Actually, no — from 1 February you don’t have to print anything: the match sheet will be on the League app, and the referee will sign it on a tablet.', 'Yes, that’s right. Nothing changes.', 'You mustn’t bring paper. It’s forbidden.', 'I don’t know. Ask the League.'], ans: 0, time: 90,
        criteria: ['You correct the information politely.', 'You use the right modal (don’t have to).', 'You give the key facts.'], hint: 'Correct + exact information. Is paper forbidden, or just not necessary?', answer: 'The first reply corrects him with “don’t have to” (not necessary) and gives the facts. Paper is not forbidden (“mustn’t” is wrong), and “I don’t know” doesn’t help.' },
      { id: 'p3t3', part: 3, type: 'oral', scen: 'SITUATION · COACHES’ MEETING', title: 'Pass on the League’s new procedure', context: 'You are in a short meeting with the club’s coaches. You have the League’s message in your notes.', audio: league, audioLabel: 'Replay the League’s message', instruction: 'Pass on the new procedure to the coaches in 4 to 6 sentences: the change, the date, what they must do, the training session. Check that they have understood.', time: 150,
        criteria: ['You say where the information comes from.', 'You give the change, the date and the steps in order.', 'You mention the compulsory training and check understanding.'], hint: 'I’ve just had a message from the League → from 1 Feb → first, check licences on the app → the referee signs on a tablet → no printing → training Wed 21st, 7 p.m. → Who can attend?',
        models: { a2: 'I have a message from the Regional League. From the first of February, the match sheet will be on the League app — no more paper. Before each match, you must check the players’ licences on the app. Players without a valid licence cannot play. The referee signs the sheet on a tablet, so you don’t have to print anything. There is an online training on Wednesday the 21st of January at 7 p.m., and one person from the club must attend. Who can do it?',
          b1: 'I’ve just had a message from the Regional League about a new procedure. From the first of February onwards, the paper match sheet will be replaced by an e-match sheet on the League app. So, before every match, both coaches will have to check the players’ licences on the app — and be careful: a player without a valid licence won’t be allowed to play. The referee will then sign the sheet on a tablet, which means you don’t have to print anything any more. Finally, at least one of us must attend a short online training on Wednesday 21st January at 7 p.m. Is that clear for everyone — and who would like to attend the training?' } },
      { id: 'p3t4', part: 3, type: 'write', scen: 'SITUATION · MESSAGE FROM THE TOWN SPORTS OFFICE', title: 'Write to the coaches about the hall closure', context: 'The town sports office leaves you a message about the sports hall.', audio: hall, instruction: 'Write a short message to the coaches (3–5 sentences) to pass on the information and the instructions.', time: 240,
        keywords: [['12', '18', 'closed', 'closure'], ['saint-joseph', 'saint joseph', 'school'], ['6', '18:00', 'six'], ['5:45', '5.45', 'quarter to six', '17:45'], ['shoes']], kwLabels: ['the closure dates (12th–18th)', 'the new place (Saint-Joseph school)', 'the time (6–8 p.m.)', 'the caretaker opens at 5:45', 'the rule about shoes'], threshold: 4,
        criteria: ['You give the dates and the reason.', 'You give the new place and times.', 'You pass on the instruction about shoes.'], hint: 'Hello everyone, → The hall will be closed from… to… because… → Training will take place at… from… to… → The caretaker… → Please remind your players…',
        models: { a2: 'Hello everyone, the sports hall will be closed from Monday 12th to Sunday 18th January, because the floor is being repaired. That week, training will take place at the Saint-Joseph school gymnasium, from 6 to 8 p.m. The caretaker will open the door at 5:45. Please remind your players that outdoor shoes are not allowed. Thank you, Françoise',
          b1: 'Hello everyone, the town sports office has just informed us that the municipal sports hall will be closed from Monday 12th to Sunday 18th January while the floor is being repaired. During that week, all training sessions will take place at the Saint-Joseph school gymnasium instead, from 6 to 8 p.m.; the caretaker will open the door at a quarter to six. Please remind your players that they mustn’t wear outdoor shoes inside, and let the parents know as soon as possible. Thanks, Françoise' } }
    ];
  })() },
/* ---------------- PART 4 ---------------- */
{ n: 4, fr: 'Recueil et exploitation', en: 'Gather & use (analyse & argue)', icon: '💡',
  what: 'You analyse a document or a video, select the information that matters for your organisation, and make a structured, argued point — a recommendation, a proposal or solutions to a problem.',
  whatFr: 'Vous analysez un document ou une vidéo, vous sélectionnez l’information utile pour votre structure et vous construisez un propos argumenté : une recommandation, une proposition ou des solutions.',
  steps: [['UNDERSTAND', 'The main idea of the document or video.'], ['SELECT', '2–3 facts that matter for YOUR club.'], ['POSITION', 'Recommend or propose clearly.'], ['ARGUE', 'because + a fact + a consequence.'], ['NUANCE & CONCLUDE', '“However… So my proposal is…”']],
  vocab: [
    { c: 'Funding & projects', icon: '💶', items: [['a grant / a subsidy', 'une subvention', 'The Regional Council offers a grant for youth projects.'], ['an application', 'un dossier de candidature', 'The application must be sent before 31 January.'], ['to apply for', 'candidater à, demander', 'I think we should apply for this grant.'], ['eligible', 'éligible', 'Our club is eligible because it is over two years old.'], ['up to 50% of the cost', 'jusqu’à 50 % du coût', 'The grant covers up to 50% of the cost.'], ['a letter of support', 'une lettre de soutien', 'We need a letter of support from the town hall.']] },
    { c: 'Arguing', icon: '🗣️', items: [['an advantage · a drawback', 'un avantage · un inconvénient', 'The main drawback is the time it takes.'], ['to allow us to + verb', 'nous permettre de', 'It would allow us to buy new equipment.'], ['to benefit from', 'bénéficier de', 'Young players would benefit from the programme.'], ['in the long term', 'à long terme', 'In the long term, we would have more members.'], ['worth it', 'qui en vaut la peine', 'It takes time, but it’s worth it.'], ['a risk', 'un risque', 'The risk is that we don’t get an answer before summer.']] },
    { c: 'Association life', icon: '🤝', items: [['a shortage of volunteers', 'un manque de bénévoles', 'Many clubs face a shortage of volunteers.'], ['to recruit · to retain', 'recruter · fidéliser', 'It’s hard to retain volunteers.'], ['the workload', 'la charge de travail', 'The workload is too heavy for three people.'], ['to share the tasks', 'répartir les tâches', 'We should share the tasks more fairly.'], ['the AGM (annual general meeting)', 'l’assemblée générale', 'We can present the project at the AGM.'], ['a sign-up calendar', 'un planning d’inscription', 'Parents could use a sign-up calendar.']] }
  ],
  phrases: [
    { f: '1 · Introduce the document', items: [['This document presents a grant for youth sports projects.', 'Ce document présente une subvention pour les projets sportifs jeunes.'], ['The main point of the video is that…', 'L’idée principale de la vidéo est que…'], ['According to the document, …', 'D’après le document, …']] },
    { f: '2 · Recommend', items: [['I recommend that we apply for this grant.', 'Je recommande que nous demandions cette subvention.'], ['I think we should…', 'Je pense que nous devrions…'], ['It would be a good idea to…', 'Ce serait une bonne idée de…']] },
    { f: '3 · Argue', items: [['The main advantage is that it covers half of the cost.', 'Le principal avantage est qu’elle couvre la moitié du coût.'], ['This would allow us to create a programme for teenage girls.', 'Cela nous permettrait de créer un programme pour les adolescentes.'], ['As a result, we could attract new members.', 'En conséquence, nous pourrions attirer de nouveaux adhérents.']] },
    { f: '4 · Nuance', items: [['However, the application takes a lot of time.', 'Cependant, le dossier demande beaucoup de temps.'], ['On the other hand, …', 'D’un autre côté, …'], ['Although it’s a lot of work, it’s worth it.', 'Même si c’est beaucoup de travail, cela en vaut la peine.']] },
    { f: '5 · Conclude', items: [['To sum up, I think it’s a great opportunity.', 'Pour résumer, je pense que c’est une belle opportunité.'], ['So my proposal is to prepare the application this month.', 'Donc je propose de préparer le dossier ce mois-ci.'], ['What do you think?', 'Qu’en pensez-vous ?']] }
  ],
  grammar: { title: 'Recommending & conditionals', intro: 'recommend + -ing · recommend that + subject + base verb · should + base verb (never “should to”). 1st conditional (real possibility): If + present, will + verb. 2nd conditional (imaginary): If + past, would + verb. Contrast: although + sentence · however, + sentence (new sentence) · despite + noun.', introFr: 'recommend + -ing ou recommend that + sujet + verbe. should + verbe sans to. If + présent, will (possible). If + prétérit, would (imaginaire). although + phrase, however en début de phrase, despite + nom.',
    table: [['recommend that / recommend -ing', 'I recommend that we apply. · I recommend applying.'], ['should + base verb', 'We should ask the town hall for support.'], ['If + present, will', 'If we apply now, we will get an answer in April.'], ['If + past, would', 'If we had more volunteers, we would organise more events.']],
    note: '“I recommend to apply” ✗ → “I recommend applying” ✓ · “If we will get the grant” ✗ → “If we get the grant” ✓',
    quiz: [{ q: 'I recommend ___ for the grant before the end of January.', o: ['applying', 'to apply', 'apply'], h: 'recommend + -ing', e: 'recommend applying' },
      { q: 'If we ___ now, we will get an answer in April.', o: ['apply', 'will apply', 'applied'], h: '1st conditional: If + PRESENT.', e: 'If we apply…' },
      { q: 'If we had more volunteers, we ___ more tournaments.', o: ['would organise', 'will organise', 'organised'], h: '2nd conditional: If + past, WOULD.', e: 'would organise' },
      { q: '___ it takes time, the application is worth it.', o: ['Although', 'However', 'Despite'], h: 'Followed by a full sentence (subject + verb) in the same sentence.', e: 'Although + sentence' },
      { q: 'It would allow us ___ new balls and nets.', o: ['to buy', 'buying', 'buy'], h: 'allow + person + to + verb', e: 'allow us to buy' },
      { q: 'We ___ ask the town hall for a letter of support.', o: ['should', 'should to', 'must to'], h: 'Modal + base verb, no “to”.', e: 'should ask' }] },
  order: [{ s: 'I recommend that we apply for the grant this year.', fr: 'Je recommande que nous demandions la subvention cette année.' }, { s: 'If we get the grant, we will buy new equipment.', fr: 'Si nous obtenons la subvention, nous achèterons du nouveau matériel.' }, { s: 'However, the application takes a lot of time.', fr: 'Cependant, le dossier demande beaucoup de temps.' }],
  tasks: (() => {
    const doc = `<p><strong>REGIONAL COUNCIL · “SPORT FOR ALL 2027” GRANT</strong></p>
<ul><li>The grant covers <strong>up to 50%</strong> of the cost of a project, with a maximum of <strong>€8,000</strong>.</li>
<li>Eligible: sports associations that have existed for at least 2 years.</li>
<li>Priority projects: young people, women’s sport, inclusion.</li>
<li>Documents required: a detailed budget of the project, a letter of support from the town hall, the report of the last AGM.</li>
<li>Deadline: <strong>31 January 2027</strong>. Answer: in April.</li></ul>
<p><em>Your club’s project: a summer beach-volley programme for teenage girls. Total cost: €10,000.</em></p>`;
    const podcast = 'Welcome to Association Life. Today: volunteers. In many sports clubs, the same small group of people does everything — and they are exhausted. So what works? Clubs that keep their volunteers do three things. First, they offer short, clearly defined missions — for example, “run the snack bar for one match” — instead of big responsibilities. Second, they involve the parents with a simple online sign-up calendar. And third, they say thank you publicly, for example at the end-of-season party. Small changes — but they make a big difference.';
    return [
      { id: 'p4t1', part: 4, type: 'single', scen: 'SITUATION · GRANT DOCUMENT', title: 'Calculate what the club could receive', context: 'The president gives you a document about a grant from the Regional Council.', doc, instruction: 'How much could the club receive for its project?',
        opts: ['€5,000', '€8,000', '€10,000', '€4,000'], ans: 0, time: 120,
        criteria: ['You find the rule: up to 50%, maximum €8,000.', 'You apply it to the club’s project.'], hint: '50% of €10,000 = ? Is it below the maximum?', answer: '€5,000: 50% of €10,000 = €5,000, which is below the €8,000 maximum.' },
      { id: 'p4t2', part: 4, type: 'multi', scen: 'SITUATION · GRANT DOCUMENT', title: 'Prepare the application', context: 'Look at the same document again.', doc, instruction: 'Which TWO documents must you prepare? Select exactly two answers.',
        opts: ['A detailed budget of the project', 'A letter of support from the town hall', 'The list of the players’ licences', 'The club’s bank statements for the last five years'], ans: [0, 1], time: 100,
        criteria: ['You read the list of required documents accurately.', 'You don’t add documents that are not requested.'], hint: 'Check the line “Documents required”.', answer: 'A detailed budget and a letter of support from the town hall (plus the last AGM report). Licences and bank statements are not requested.' },
      { id: 'p4t3', part: 4, type: 'oral', scen: 'SITUATION · BOARD MEETING', title: 'Recommend the grant to the board', context: 'You present the grant at the board meeting.', doc, instruction: 'Recommend applying for the grant. Give two arguments with facts from the document, one difficulty, and a clear proposal. Speak for 60 seconds.', time: 180,
        criteria: ['You recommend clearly.', 'You give two arguments with facts from the document.', 'You mention a difficulty and conclude with a proposal.'], hint: 'I recommend that we… → First, it covers… → Second, our project is a priority because… → However, … → So my proposal is…',
        models: { a2: 'I recommend that we apply for the Regional Council grant. First, it covers 50% of the cost, so we could receive €5,000 for our beach-volley project. Second, our project is for teenage girls, and young people and women’s sport are priorities. However, the deadline is the 31st of January, and we need a budget and a letter from the town hall. So I propose to prepare the application this month. What do you think?',
          b1: 'I’d like to recommend that we apply for the “Sport for All” grant from the Regional Council. The main advantage is financial: it covers up to half of the cost of a project, so for our €10,000 beach-volley programme we could receive €5,000. What’s more, our project matches two of the priorities — young people and women’s sport — which gives us a real chance. However, the deadline is tight — the 31st of January — and we’ll need a detailed budget, a letter of support from the town hall and our last AGM report. So my proposal is that I prepare the budget this week and that Paul asks the town hall for the letter. If we apply now, we’ll get an answer in April, in time for the summer.' } },
      { id: 'p4t4', part: 4, type: 'single', scen: 'SITUATION · PODCAST EXTRACT', title: 'Understand the solutions', context: 'The president shares a podcast extract about volunteers before the next board meeting.', audio: podcast, instruction: 'Which solution does the speaker NOT mention?',
        opts: ['Paying volunteers a small salary', 'Offering short, clearly defined missions', 'Involving parents with a sign-up calendar', 'Thanking volunteers publicly'], ans: 0, time: 120,
        criteria: ['You identify the three solutions in the extract.', 'You eliminate the one that is not mentioned.'], hint: 'Listen for: First… Second… And third…', answer: 'The speaker never mentions paying volunteers. The three solutions are short missions, a sign-up calendar for parents and public thanks.' }
    ];
  })() }
];

/* ---------------- Full simulation (new situations) ---------------- */
const SIM_HOTEL = 'Hello, this is Julie from the Hotel Campo. I’m calling about the rooms for the Swiss team. We can offer twelve twin rooms from Friday the twenty-eighth to Monday the thirty-first of August, at seventy-five euros per room per night, breakfast included. We need a deposit of thirty per cent by the thirty-first of July. You can call me back on oh four, ninety-five, twenty-one, thirty-three, forty-eight.';
const SIM_PAUL = 'Hi Françoise, it’s Paul. For the Geneva team’s camp, could you tell the coaches the plan? The Swiss players arrive on Friday the twenty-eighth at the airport at five p.m. — Jean-Marc must pick them up with the minibus. Training sessions are every morning from nine to twelve at the sports hall, and the afternoons are free. On Sunday evening, we have a friendly match against our senior women’s team at seven. Please ask everyone to keep that evening free. Thanks!';
const SIM_VAN = `<p><em>You need a 9-seat minibus for the Geneva team’s camp: <strong>4 days</strong>, about <strong>300 km per day</strong> (airport, hall, excursions).</em></p>
<table><tr><th></th><th>Offer A · CorsiCar</th><th>Offer B · Island Van</th></tr>
<tr><td>Seats</td><td>9</td><td>9</td></tr>
<tr><td>Price per day</td><td>€95</td><td>€80</td></tr>
<tr><td>Kilometres</td><td>Unlimited</td><td>150 km/day included, then €0.40/km</td></tr>
<tr><td>Cancellation</td><td>Free up to 48 h before</td><td>No refund</td></tr></table>`;
const SIM = [
  { id: 's1', part: 1, type: 'oral', scen: 'PART 1 · INTRODUCTION', title: 'Introduce yourself and your professional context', context: 'At the beginning, you present yourself and your work.', instruction: 'Say who you are, where you live, what your job is and what you are responsible for, and your other activities. Speak for 45 to 60 seconds.', time: 150,
    criteria: ['You present yourself and your current job clearly.', 'You describe your tasks with precise verbs.', 'You link your ideas (and, in addition, a few years ago…).'], hint: 'Use your introduction from Step 1. Present simple for your tasks, present perfect for “how long”, past simple for Vanuatu.', models: { a2: () => introText('a2'), b1: () => introText('b1') } },
  { id: 's2', part: 1, type: 'single', scen: 'PART 1 · PHONE CALL', title: 'Answer a coach from Switzerland', context: 'You are at the club office. The phone rings.', audio: 'Hello, my name is Lukas Weber. I’m the coach of a women’s team in Geneva. We’re looking for a club in Corsica to organise a training camp at the end of August. Could you help us?', instruction: 'Choose the most appropriate response.',
    opts: ['Hello, Mr Weber, thank you for calling. I’m Françoise from the volleyball club — yes, we can certainly help. Could you tell me how many players are coming and for how many days?', 'August is the holidays. Please call again in September.', 'Yes. Send an email. Goodbye.', 'You must contact the French Federation first.'], ans: 0, time: 90,
    criteria: ['You greet and identify yourself.', 'You respond positively to the need.', 'You ask a useful question.'], hint: 'Greet + who you are + positive answer + a question to identify the need.', answer: 'The first answer greets the caller, presents you, answers positively and asks the two key questions (how many, how long).' },
  { id: 's3', part: 2, type: 'form', formHead: '🏨 HOTEL OFFER — SWISS TEAM CAMP', scen: 'PART 2 · VOICEMAIL FROM A HOTEL', title: 'Note the hotel’s offer', context: 'The hotel you contacted for the Swiss team leaves you a message.', audio: SIM_HOTEL, instruction: 'Listen and complete the form.', time: 210,
    fields: [{ l: 'Hotel / contact', a: ['campo', 'julie'], m: 'Hotel Campo — Julie' }, { l: 'Rooms', a: ['12', 'twelve'], m: '12 twin rooms' }, { l: 'Dates', a: ['28', '31'], m: 'Fri 28 → Mon 31 August' }, { l: 'Price', a: ['75'], m: '€75 per room per night, breakfast included' }, { l: 'Deposit', a: ['30', 'july'], m: '30% by 31 July' }, { l: 'Phone', a: ['04 95 21 33 48', '0495213348', '0495', '21 33 48'], m: '04 95 21 33 48' }],
    criteria: ['You note numbers, dates and prices accurately.', 'You note the deposit and the contact details.'], hint: 'Hotel · rooms · dates · price · deposit · phone.', answer: 'Hotel Campo (Julie) · 12 twin rooms · Fri 28–Mon 31 August · €75 per room per night, breakfast included · 30% deposit by 31 July · 04 95 21 33 48.' },
  { id: 's4', part: 2, type: 'write', scen: 'PART 2 · EMAIL TO THE COACH', title: 'Send the hotel offer to Mr Weber', context: 'Write to Lukas Weber to pass on the hotel’s offer.', audio: SIM_HOTEL, audioLabel: 'Replay the hotel’s message', instruction: 'Write a short email (3–5 sentences) with the hotel’s offer and the deposit, and ask him to confirm.', time: 240,
    keywords: [['weber', 'lukas'], ['campo'], ['12', 'twelve'], ['75'], ['30', 'deposit'], ['confirm', 'let me know']], kwLabels: ['Mr Weber’s name', 'the hotel (Campo)', 'the 12 rooms', 'the price (€75)', 'the deposit (30% by 31 July)', 'a request to confirm'], threshold: 4,
    criteria: ['You pass on all the key facts of the offer.', 'You ask him to confirm.', 'Your email is polite and well organised.'], hint: 'Dear Mr Weber, → Further to our call, … → The Hotel Campo can offer… → They need a deposit of… by… → Could you confirm…? → Kind regards,',
    models: { a2: 'Dear Mr Weber, I have an offer from the Hotel Campo for your team. They can offer twelve twin rooms from Friday 28th to Monday 31st August, at €75 per room per night, with breakfast. They need a deposit of 30% by 31st July. Could you confirm, please? Kind regards, Françoise',
      b1: 'Dear Mr Weber, further to our phone call, I’m pleased to let you know that the Hotel Campo, which is located near the airport and the sports hall, can offer your team twelve twin rooms from Friday 28th to Monday 31st August, at €75 per room per night, breakfast included. Please note that they need a 30% deposit by 31st July to confirm the booking. Could you let me know by the end of next week if this suits you? Kind regards, Françoise' } },
  { id: 's5', part: 3, type: 'multi', scen: 'PART 3 · MESSAGE FROM THE PRESIDENT', title: 'Understand the camp plan', context: 'Paul, the club president, leaves you a voicemail.', audio: SIM_PAUL,
    instruction: 'Select the TWO correct pieces of information. Select exactly two answers.', opts: ['Jean-Marc must pick the players up at the airport.', 'The friendly match is on Sunday at 7 p.m.', 'Training sessions are in the afternoon.', 'The Swiss players arrive on Saturday.'], ans: [0, 1], time: 120,
    criteria: ['You identify who does what.', 'You identify the day and time of the match.'], hint: 'Listen for: who picks them up, when they train, when the match is.', answer: 'Jean-Marc picks them up at the airport, and the friendly match is on Sunday at 7 p.m. Training is in the morning, and they arrive on Friday.' },
  { id: 's6', part: 3, type: 'oral', scen: 'PART 3 · PASS IT ON', title: 'Brief the coaches on the camp', context: 'The coaches are in the office. You have Paul’s message in your notes.', audio: SIM_PAUL, audioLabel: 'Replay Paul’s message',
    instruction: 'Pass on Paul’s plan to the coaches in 4 to 6 sentences and check that they have understood.', time: 150,
    criteria: ['You say who the message is from.', 'You give the arrival, the training times and the match in order.', 'You pass on the request and check understanding.'], hint: 'Paul asked me to… → Friday 28th, airport, 5 p.m., Jean-Marc + minibus → every morning 9–12 → afternoons free → Sunday 7 p.m. match → keep the evening free → Any questions?',
    models: { a2: 'I have a message from Paul about the Swiss team’s camp. The players arrive on Friday the 28th at the airport at 5 p.m. Jean-Marc, you must pick them up with the minibus. Training sessions are every morning from 9 to 12 at the sports hall, and the afternoons are free. On Sunday at 7 p.m., there is a friendly match against our senior women. Please keep that evening free. Is that clear?',
      b1: 'Paul asked me to give you the plan for the Geneva team’s camp. The players land on Friday the 28th at 5 p.m., so, Jean-Marc, could you pick them up at the airport with the minibus? Then, every morning from 9 to 12, they’ll train with us at the sports hall, and the afternoons will be free for them to visit the island. Finally, on Sunday evening at 7 we’re organising a friendly match against our senior women’s team, so Paul would like everyone to keep that evening free. Does anyone have a question, or a problem with those times?' } },
  { id: 's7', part: 4, type: 'single', scen: 'PART 4 · COMPARE TWO OFFERS', title: 'Choose the minibus', context: 'You compare two minibus rental offers for the camp.', doc: SIM_VAN,
    instruction: 'Which offer should you recommend, and why?', opts: ['Offer A — it’s cheaper in total (€380 vs €560) and the cancellation is free.', 'Offer B — the price per day is lower.', 'Offer B — 150 km per day are included.', 'Offer A — it has more seats.'], ans: 0, time: 150,
    criteria: ['You calculate the TOTAL cost, not only the daily price.', 'You use a second argument from the document.'], hint: 'A: 4 × €95. B: 4 × €80 + extra km: (300 − 150) × 4 days × €0.40.', answer: 'Offer A: 4 × €95 = €380. Offer B: 4 × €80 = €320 + 600 extra km × €0.40 = €240 → €560. A is cheaper and the cancellation is free. Both have 9 seats.' },
  { id: 's8', part: 4, type: 'write', scen: 'PART 4 · RECOMMENDATION', title: 'Recommend a minibus to the president', context: 'Paul asks you which minibus to book.', doc: SIM_VAN, instruction: 'Write a short message to Paul (3–4 sentences): recommend one offer and justify it with facts from the document.', time: 240,
    keywords: [['offer a', 'corsicar'], ['380'], ['560', 'cheaper', 'more expensive'], ['cancel'], [' because', ' so ', ' as ', 'since', 'whereas', 'although']], kwLabels: ['your choice (Offer A / CorsiCar)', 'the total for A (€380)', 'the comparison with B', 'the free cancellation', 'a connector of reason or result'], threshold: 3,
    criteria: ['You recommend clearly.', 'You justify with a calculation and a second fact.', 'You use connectors.'], hint: 'Hi Paul, → I recommend… → because… in total… whereas… → What’s more, … → Shall I book it?',
    models: { a2: 'Hi Paul, I recommend Offer A from CorsiCar. It costs €380 for four days, because the kilometres are unlimited. Offer B costs €560 with the extra kilometres. Also, the cancellation is free with CorsiCar. Shall I book it? Françoise',
      b1: 'Hi Paul, I recommend that we book Offer A from CorsiCar. Although Offer B looks cheaper per day, we’ll drive about 300 km a day, so with the extra kilometres it would cost €560, whereas CorsiCar costs €380 in total with unlimited mileage. What’s more, CorsiCar offers free cancellation up to 48 hours before, which is safer if the team’s plans change. Shall I book it today? Françoise' } }
];

/* =========================================================
   EXAM RUNNER (LILATE IA-style training interface)
   ========================================================= */
const PART_NAMES = ['Accueil et interaction', 'Recueil et transcription', 'Recueil et transmission', 'Recueil et exploitation'];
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
      <p class="lx-label">TEST EN COURS</p><div class="lx-row"><span>⏱ Temps écoulé</span><b class="lx-elapsed">${Math.floor(r.elapsed / 60)} min</b></div><div class="lx-row"><span>◷ Durée habituelle</span><b>≈ 30 min</b></div>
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
    if (t.type === 'oral') { const o = a || {}; return `<p class="lx-sub">VOTRE RÉPONSE ORALE</p><div class="lx-rec"><button type="button" class="rec" ${locked ? 'disabled' : ''}><span class="dot"></span><span class="rec-label">${o.rec ? 'Recommencer l’enregistrement' : 'Lancer l’enregistrement'}</span></button><small class="rec-clock">ENREGISTREMENT · 60 S MAX (ENTRAÎNEMENT)</small></div><div class="lx-rec-out"></div>${locked ? '' : `<label class="lx-spoke"><input type="checkbox" class="spoke" ${o.spoke ? 'checked' : ''}> No microphone? I spoke my answer aloud.</label>`}`; }
    return '';
  }
  function coachHtml(t) {
    const hasModel = !!t.models;
    return `<div class="coach"><div class="coach-head"><b>🧭 COACH · GUIDED MODE ONLY</b><div class="coach-btns">
      <button type="button" data-coach="hint">💡 Hint</button><button type="button" data-coach="method">🪜 How to do it</button><button type="button" data-coach="phrases">🧰 Useful phrases</button>
      ${hasModel ? '<button type="button" data-coach="a2">🗣 Model B1</button><button type="button" data-coach="b1">🗣 Model B2</button>' : '<button type="button" data-coach="answer">✓ Show the answer</button>'}
      ${t.type === 'form' ? '' : ''}</div></div><div class="coach-panel hidden"></div></div>`;
  }
  function feedbackHtml(t) {
    const r = R(), res = r.res[t.id];
    if (!res) return '';
    const next = `<div class="button-row"><button type="button" class="btn primary next-btn">${r.idx < tasks.length - 1 ? 'Tâche suivante →' : 'Voir mes résultats →'}</button>${t.models ? `<button type="button" class="btn ghost" data-say="${esc(getModel(t, 'b1'))}">▶ Listen to the B2 model</button>` : ''}</div>`;
    if (res.skipped) return `<div class="lx-feedback neutral"><strong>Skipped.</strong> In the real test, a short simple answer is better than nothing. Here is what was expected:<div class="model">${esc(t.answer || getModel(t, 'a2') || '')}</div>${t.models ? `<div class="model"><b>B2:</b> ${esc(getModel(t, 'b1'))}</div>` : ''}${next}</div>`;
    if (t.type === 'single' || t.type === 'multi') return `<div class="lx-feedback ${res.ok ? 'good' : 'bad'}"><strong>${res.ok ? '✓ Correct.' : '✗ Not quite.'}</strong> ${esc(t.answer)}${next}</div>`;
    if (t.type === 'form') return `<div class="lx-feedback ${res.ok ? 'good' : 'bad'}"><strong>${res.score} / ${res.max} fields correct.</strong> Expected information:<div class="model">${t.fields.map((f, i) => `${res.per[i] ? '✓' : '✗'} <b>${esc(f.l)}:</b> ${esc(f.m)}`).join('<br>')}</div>${next}</div>`;
    if (t.type === 'write') { const miss = t.kwLabels.filter((_, i) => !res.per[i]); return `<div class="lx-feedback ${res.ok ? 'good' : 'bad'}"><strong>${res.ok ? '✓ Your message contains the essential information.' : '◐ Some key information is missing.'}</strong> ${res.score} / ${res.max} key elements found.${miss.length ? `<br>Check: ${miss.map(esc).join(' · ')}.` : ''}<br><small>Automatic check of key facts only — grammar and style are reviewed with Tisha.</small><div class="model"><b>B1 model:</b> ${esc(getModel(t, 'a2'))}</div><div class="model"><b>B2 model:</b> ${esc(getModel(t, 'b1'))}</div>${next}</div>`; }
    if (t.type === 'oral') { const sc = r.self[t.id] || []; return `<div class="lx-feedback neutral"><strong>🎙 Compare your answer with the models, then tick what you did.</strong><div class="model"><b>B1 model:</b> ${esc(getModel(t, 'a2'))}</div><div class="model"><b>B2 model:</b> ${esc(getModel(t, 'b1'))}</div><div class="selfcheck">${t.criteria.map((c, i) => `<label><input type="checkbox" data-self="${i}" ${sc[i] ? 'checked' : ''}> ${esc(c)}</label>`).join('')}</div>${next}</div>`; }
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
      if (k === 'a2' || k === 'b1') panel.innerHTML = `<h5>🗣 MODEL ${k === 'a2' ? 'B1' : 'B2'}</h5><div class="model">${esc(getModel(t, k))}</div><button type="button" class="btn secondary compact" data-say="${esc(getModel(t, k))}">▶ Listen</button>`;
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
        out.innerHTML = `<audio controls src="${recUrl}"></audio><a class="btn ghost compact" href="${recUrl}" download="Francoise-${t.id}-recording.${ext}">⬇ Download</a>`;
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
        const model = t.models ? `<b>B1:</b> ${esc(getModel(t, 'a2'))}<br><b>B2:</b> ${esc(getModel(t, 'b1'))}` : t.type === 'form' ? t.fields.map(f => `<b>${esc(f.l)}:</b> ${esc(f.m)}`).join(' · ') : esc(t.answer);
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
   COLOUR GRAMMAR
   {q|…} question word · {a|…} helper · {s|…} subject · {v|…} main verb
   {k|…} key word · {o|…} person who receives · {x|…} mistake
   ========================================================= */
const G = s => esc(s).replace(/\{([qasvkox])\|([^}]*)\}/g, '<span class="g-$1">$2</span>');
const plain = s => String(s).replace(/\{[qasvkox]\|([^}]*)\}/g, '$1');
const ROLE = { q: ['question word', 'mot interrogatif'], a: ['helper verb', 'auxiliaire / modal'], s: ['subject', 'sujet'], v: ['main verb', 'verbe principal'], k: ['key word', 'mot-clé à ne pas oublier'], o: ['person', 'la personne à qui l’on parle'] };
const GX = {
1: { roles: 'qasvk', idea: 'In a question, the helper verb jumps in front of the subject. After a polite opening, it does not jump.', ideaFr: 'Dans une question, l’auxiliaire passe devant le sujet. Après une formule de politesse (Could you tell me…), l’ordre redevient normal.',
  rules: [
    { t: 'The normal question', w: 'Use do / does / did when the sentence has no helper verb.', wf: 'S’il n’y a pas déjà d’auxiliaire, on ajoute do / does / did.', f: '{q|Question word} + {a|do / does / did} + {s|subject} + {v|base verb}', ex: [['{q|When} {a|does} {s|the tournament} {v|start}?', 'Quand le tournoi commence-t-il ?'], ['{q|What time} {a|do} {s|you} {v|plan} to arrive?', 'À quelle heure pensez-vous arriver ?']], no: '{q|What time} {s|you} {v|plan} to arrive?', yes: '{q|What time} {a|do} {s|you} {v|plan} to arrive?', why: 'This comes from your own text. The helper “do” was missing.' },
    { t: 'Questions with be, will, can, would', w: 'You already have a helper. Just swap it with the subject.', wf: 'L’auxiliaire est déjà là : on l’inverse avec le sujet, sans do.', f: '{q|Question word} + {a|are / will / can} + {s|subject} + {v|verb}', ex: [['{q|Where} {a|are} {s|you} {v|coming} from?', 'D’où venez-vous ?'], ['{q|Where} {a|will} {s|the team} {v|stay}?', 'Où l’équipe logera-t-elle ?']], no: '{q|Where} {x|you are} {v|coming} from?', yes: '{q|Where} {a|are} {s|you} {v|coming} from?', why: 'Swap: you are → are you.' },
    { t: 'Who, what or how many = the subject', w: 'You are asking about the person who does the action. No do, no did.', wf: 'La question porte sur celui qui fait l’action : pas de do / did.', f: '{s|Who / What / How many…} + {v|verb}', ex: [['{s|Who} {v|gave} you our number?', 'Qui vous a donné notre numéro ?'], ['{s|How many players} {a|are} {v|coming}?', 'Combien de joueurs viennent ?']], no: '{s|Who} {x|did give} you our number?', yes: '{s|Who} {v|gave} you our number?', why: 'Test: can you answer “Paul gave…”? Then who is the subject.' },
    { t: 'The polite (indirect) question', w: 'After a polite opening, use the order of a normal sentence.', wf: 'Après la formule polie : ordre d’une phrase normale, sans do.', f: '{k|Could you tell me} + {q|question word / if} + {s|subject} + {v|verb}', ex: [['{k|Could you tell me} {q|when} {s|the tournament} {v|starts}?', 'Pourriez-vous me dire quand commence le tournoi ?'], ['{k|Do you know} {q|if} {s|the hall} {v|is} free?', 'Savez-vous si le gymnase est libre ?']], no: '{k|Could you tell me} {q|when} {x|does} {s|the team} {v|arrive}?', yes: '{k|Could you tell me} {q|when} {s|the team} {v|arrives}?', why: '“Does” disappears, so the -s returns to the verb: arrives.' }],
  ch: { t: 'Watch the words move: direct → polite', h: ['Direct question', 'Polite question'], r: [['{q|Where} {a|are} {s|you} staying?', '{k|Could you tell me} {q|where} {s|you} {a|are} staying?'], ['{q|What time} {a|does} {s|the flight} {v|land}?', '{k|Do you know} {q|what time} {s|the flight} {v|lands}?'], ['{a|Is} {s|there} a car park?', '{k|Do you know} {q|if} {s|there} {a|is} a car park?']] },
  tree: [['Do I start with “Could you tell me…”?', 'Est-ce une question polie ?', '{k|Could you tell me} {q|when} {s|he} {v|arrives}?'], ['Is who / what / how many the subject?', 'Le mot interrogatif est-il le sujet ?', '{s|Who} {v|called}?'], ['Is there already be, will, can or would?', 'Y a-t-il déjà un auxiliaire ?', '{q|When} {a|will} {s|he} {v|arrive}?'], ['No to all three? Add do, does or did.', 'Trois fois non ? On ajoute do / does / did.', '{q|When} {a|does} {s|he} {v|arrive}?']],
  xr: [['{q|What time} {a|does} {s|your flight} {v|land}?', 'a'], ['{q|Where} {a|will} {s|the coaches} {v|stay}?', 's'], ['{k|Could you tell me} {q|how many people} {s|you} {v|need}?', 's']],
  full: ['{q|How many players} {a|are} {s|there} in your team?', '{q|What time} {a|does} {s|your flight} {v|land}?', '{a|Would} {s|you} {v|like} to visit the sports hall now?', '{s|Who} {v|gave} you our phone number?', '{k|Could you tell me} {q|when} {s|the team} {v|arrives}?', '{k|Do you know} {q|if} {s|there} {v|is} a car park near the hall?'] },
2: { roles: 'svaok', idea: 'Look at the word after the verb. A person? Use tell. No person? Use say. Then move the tense one step back.', ideaFr: 'Regardez le mot après le verbe : une personne → tell ; pas de personne → say. Ensuite, le temps recule d’un cran.',
  rules: [
    { t: 'say: no person', w: 'Say goes straight to the message.', wf: 'Say est suivi directement du message, sans personne.', f: '{s|He} + {v|said} + {k|that} + message', ex: [['{s|He} {v|said} {k|that} he needed the statements.', 'Il a dit qu’il avait besoin des relevés.'], ['{s|She} {v|said} {k|that} the hall was closed.', 'Elle a dit que le gymnase était fermé.']], no: '{s|He} {x|said me} that the deadline was Friday.', yes: '{s|He} {v|told} {o|me} {k|that} the deadline was Friday.', why: '“Il m’a dit” has a person (m’ = me), so use told me.' },
    { t: 'tell + a person', w: 'Tell always needs a person: me, us, him, Paul…', wf: 'Tell est toujours suivi d’une personne.', f: '{s|He} + {v|told} + {o|person} + {k|that} + message', ex: [['{s|He} {v|told} {o|me} {k|that} the deadline was Friday.', 'Il m’a dit que la date limite était vendredi.'], ['{s|I} {v|told} {o|the president} {k|that} he had called.', 'J’ai dit au président qu’il avait appelé.']], no: '{s|He} {v|told} {x|to me} that…', yes: '{s|He} {v|told} {o|me} {k|that}…', why: 'No “to” between tell and the person.' },
    { t: 'ask if: you report a question', w: 'The person wanted to know something (yes or no).', wf: 'On rapporte une question oui / non : ask if = demander si.', f: '{s|She} + {v|asked} + {k|if} + {s|subject} + {v|verb}', ex: [['{s|He} {v|asked} {k|if} the meeting was still on Tuesday.', 'Il a demandé si la réunion était toujours mardi.'], ['{s|She} {v|asked} {o|me} {k|if} we had a car park.', 'Elle m’a demandé si nous avions un parking.']], no: 'He asked {x|was the meeting} on Tuesday.', yes: 'He {v|asked} {k|if} {s|the meeting} {v|was} on Tuesday.', why: 'Same rule as the polite question: normal word order.' },
    { t: 'ask + person + to: you report a request', w: 'The person wanted someone to do something.', wf: 'On rapporte une demande : ask + personne + to + verbe.', f: '{s|He} + {v|asked} + {o|person} + {k|to} + {v|base verb}', ex: [['{s|He} {v|asked} {o|us} {k|to} {v|send} everything by email.', 'Il nous a demandé de tout envoyer par e-mail.'], ['{s|She} {v|asked} {o|you} {k|to} {v|call} her back.', 'Elle vous a demandé de la rappeler.']], no: 'He asked us {x|that we send} everything.', yes: 'He {v|asked} {o|us} {k|to} {v|send} everything.', why: '“Demander de faire” = ask someone to do.' }],
  ch: { t: 'The tense moves one step back', h: ['The person’s words', 'Your report'], r: [['“I {v|need} the receipts.”', 'He said that he {v|needed} the receipts.'], ['“We {a|will} meet on Thursday.”', 'She said they {a|would} meet on Thursday.'], ['“I {a|can} wait until Friday.”', 'He said that he {a|could} wait until Friday.'], ['“The date {a|has} changed.”', 'He told me that the date {a|had} changed.'], ['“Call me {k|tomorrow}.”', 'He asked me to call him {k|the next day}.']] },
  tree: [['Is it a request — “please do this”?', 'Une demande ?', '{v|asked} {o|us} {k|to} {v|send}'], ['Is it a yes / no question?', 'Une question oui / non ?', '{v|asked} {k|if} the date was OK'], ['Is it information, with a person after the verb?', 'Une information + une personne ?', '{v|told} {o|me} {k|that}…'], ['Is it information, with no person?', 'Une information, sans personne ?', '{v|said} {k|that}…']],
  xr: [['{s|Mr Paoli} {v|told} {o|us} {k|that} the date had changed.', 'o'], ['{s|She} {v|asked} {o|me} {k|to} {v|confirm} the booking.', 'k'], ['{s|He} {v|said} {k|that} {s|the office} {a|would} {v|be} closed.', 'a']],
  full: ['{s|Mr Paoli} {v|told} {o|me} {k|that} the deadline was Friday.', '{s|He} {v|said} {k|that} four receipts were missing.', '{s|He} {v|asked} {k|if} the meeting was still on Tuesday.', '{s|He} {v|asked} {o|us} {k|to} {v|send} the documents by email.', '{s|He} {v|said} he {v|needed} the bank statements.', '{s|She} {v|said} they {a|would} {v|meet} on Thursday.'] },
3: { roles: 'savk', idea: 'Three signals: do it (must), don’t do it (mustn’t), your choice (don’t have to). For a procedure: be + past participle.', ideaFr: 'Trois signaux : obligatoire (must / have to), interdit (mustn’t), facultatif (don’t have to). Pour une procédure : be + participe passé.',
  rules: [
    { t: '🟢 must / have to: do it', w: 'It is necessary.', wf: 'C’est obligatoire : il faut.', f: '{s|subject} + {a|must / have to / has to} + {v|base verb}', ex: [['{s|Coaches} {a|must} {v|check} every licence.', 'Les entraîneurs doivent vérifier chaque licence.'], ['{s|The coach} {a|has to} {v|sign} the sheet.', 'L’entraîneur doit signer la feuille.']], no: 'Coaches must {x|to} check every licence.', yes: '{s|Coaches} {a|must} {v|check} every licence.', why: 'After must: no “to”. After have: “to”.' },
    { t: '🔴 mustn’t: don’t do it', w: 'It is forbidden.', wf: 'C’est interdit : il ne faut pas.', f: '{s|subject} + {a|mustn’t} + {v|base verb}', ex: [['{s|Players} {a|mustn’t} {v|wear} outdoor shoes inside.', 'Les joueurs ne doivent pas porter de chaussures d’extérieur.'], ['{s|You} {a|mustn’t} {v|block} the emergency exit.', 'Il ne faut pas bloquer l’issue de secours.']], no: 'You {x|mustn’t} print it — it’s optional now.', yes: '{s|You} {a|don’t have to} {v|print} it — it’s optional now.', why: 'Optional is not forbidden.' },
    { t: '⚪ don’t have to: your choice', w: 'It is not necessary, but it is allowed.', wf: 'Ce n’est pas obligatoire, mais c’est permis.', f: '{s|subject} + {a|don’t / doesn’t have to} + {v|base verb}', ex: [['{s|You} {a|don’t have to} {v|print} the match sheet.', 'Vous n’êtes pas obligés d’imprimer la feuille.'], ['{s|She} {a|doesn’t have to} {v|come} on Friday.', 'Elle n’est pas obligée de venir vendredi.']], no: 'From February, coaches {x|will must} check.', yes: 'From February, {s|coaches} {a|will have to} {v|check}.', why: 'In the future, must becomes will have to.' },
    { t: 'The passive: the object comes first', w: 'The action is important, not the person.', wf: 'On met en avant l’objet : be + participe passé.', f: '{s|object} + {a|is / will be / must be} + {v|past participle} (+ {k|by})', ex: [['{s|The sheet} {a|is} {v|signed} {k|by} the referee.', 'La feuille est signée par l’arbitre.'], ['{s|The sheet} {a|must be} {v|signed} {k|by} both coaches.', 'La feuille doit être signée par les deux entraîneurs.']], no: 'The sheet will {x|replace} by an app.', yes: '{s|The sheet} {a|will be} {v|replaced} {k|by} an app.', why: 'The sheet does nothing. Something happens to it, so you need be.' }],
  ch: { t: 'From active to passive', h: ['Active: who does it?', 'Passive: what happens?'], r: [['{s|The referee} {v|signs} the sheet.', '{s|The sheet} {a|is} {v|signed} {k|by} the referee.'], ['{s|An app} {a|will} {v|replace} the paper sheet.', '{s|The paper sheet} {a|will be} {v|replaced} {k|by} an app.'], ['{s|Both coaches} {a|must} {v|check} the licences.', '{s|The licences} {a|must be} {v|checked} {k|by} both coaches.']] },
  tree: [['Is it forbidden?', 'Interdit ?', '{a|mustn’t} + {v|verb}'], ['Is it only optional?', 'Facultatif ?', '{a|don’t have to} + {v|verb}'], ['Is it necessary in the future?', 'Obligatoire dans le futur ?', '{a|will have to} + {v|verb}'], ['Does the subject receive the action?', 'Le sujet subit-il l’action ?', '{a|be} + {v|past participle}']],
  xr: [['{s|The hall} {a|will be} {v|closed} for a week.', 'a'], ['{s|The documents} {a|must be} {v|sent} before Friday.', 'v'], ['{s|Parents} {a|don’t have to} {v|stay} during training.', 'a']],
  full: ['{s|Players} {a|mustn’t} {v|wear} outdoor shoes in the hall.', '{s|You} {a|don’t have to} {v|bring} a printed copy.', '{s|The match sheet} {a|must be} {v|signed} {k|by} both coaches.', '{s|Coaches} {a|will have to} {v|check} the licences on the app.', '{s|The paper sheet} {a|will be} {v|replaced} {k|by} an app.', '{k|First}, {v|check} the licences. {k|Then}, {v|sign} the match sheet.'] },
4: { roles: 'ksav', idea: 'After if, never put will or would. Keep them for the result.', ideaFr: 'Après « if », jamais will ni would : on les garde pour le résultat.',
  rules: [
    { t: 'Recommend and should', w: 'Give your opinion in a professional way.', wf: 'recommend + -ing, ou recommend that + sujet + verbe ; should + verbe sans to.', f: '{s|I} {v|recommend} + {k|verb-ing}   or   {s|We} {a|should} + {v|base verb}', ex: [['{s|I} {v|recommend} {k|applying} for the grant.', 'Je recommande de demander la subvention.'], ['{s|I} {v|recommend} {k|that} {s|we} {v|apply} this year.', 'Je recommande que nous la demandions cette année.'], ['{s|We} {a|should} {v|ask} the town hall.', 'Nous devrions demander à la mairie.']], no: 'I recommend {x|to apply}. We should {x|to ask}.', yes: 'I {v|recommend} {k|applying}. We {a|should} {v|ask}.', why: 'No “to” after recommend. No “to” after should.' },
    { t: 'If + present → will: a real possibility', w: 'It can really happen.', wf: 'C’est possible : if + présent, puis will.', f: '{k|If} + {s|subject} + {v|present}, {s|subject} + {a|will} + {v|base verb}', ex: [['{k|If} {s|we} {v|apply} now, {s|we} {a|will} {v|get} an answer in April.', 'Si nous candidatons maintenant, nous aurons une réponse en avril.'], ['{k|If} {s|it} {v|rains}, {s|we} {a|will} {v|play} inside.', 'S’il pleut, nous jouerons à l’intérieur.']], no: '{k|If} we {x|will get} the grant, we will buy nets.', yes: '{k|If} {s|we} {v|get} the grant, {s|we} {a|will} {v|buy} nets.', why: 'Like French: « si nous obtenons », never « si nous obtiendrons ».' },
    { t: 'If + past → would: you imagine', w: 'It is not the situation today.', wf: 'C’est imaginaire : if + prétérit, puis would (= conditionnel).', f: '{k|If} + {s|subject} + {v|past}, {s|subject} + {a|would} + {v|base verb}', ex: [['{k|If} {s|we} {v|had} more volunteers, {s|we} {a|would} {v|organise} more events.', 'Si nous avions plus de bénévoles, nous organiserions plus d’événements.'], ['{k|If} {s|the hall} {v|were} bigger, {s|we} {a|would} {v|host} finals.', 'Si le gymnase était plus grand, nous accueillerions des finales.']], no: '{k|If} we {x|would have} more volunteers…', yes: '{k|If} {s|we} {v|had} more volunteers, {s|we} {a|would}…', why: 'Like French: « si nous avions », never « si nous aurions ».' },
    { t: 'Although, however, despite', w: 'Show two sides of a question.', wf: 'Although + phrase ; However + virgule + nouvelle phrase ; Despite + nom.', f: '{k|Although} + {s|subject} + {v|verb}   ·   {k|However,} + new sentence   ·   {k|Despite} + noun', ex: [['{k|Although} {s|it} {v|takes} time, {s|it} {v|is} worth it.', 'Bien que cela prenne du temps, cela en vaut la peine.'], ['It’s a good project. {k|However,} {s|it} {v|takes} time.', 'C’est un bon projet. Cependant, il prend du temps.'], ['{k|Despite} the cost, {s|I} {v|recommend} it.', 'Malgré le coût, je le recommande.']], no: '{x|Despite} it takes time, it is worth it.', yes: '{k|Although} {s|it} {v|takes} time, it is worth it.', why: 'A subject and a verb follow, so use although.' }],
  ch: { t: 'Real or imaginary?', h: ['Real: it can happen', 'Imaginary: not true today'], r: [['{k|If} {s|we} {v|get} the grant, we {a|will} buy nets.', '{k|If} {s|we} {v|got} the grant, we {a|would} buy nets.'], ['{k|If} {s|she} {v|has} time, she {a|will} help us.', '{k|If} {s|she} {v|had} time, she {a|would} help us.']] },
  tree: [['Do I want to give advice?', 'Un conseil ?', '{v|recommend} {k|-ing} · {a|should} + {v|verb}'], ['Can it really happen?', 'C’est possible ?', '{k|If} + {v|present}, {a|will}'], ['Am I imagining?', 'C’est imaginaire ?', '{k|If} + {v|past}, {a|would}'], ['Do I want to show the other side?', 'Nuancer ?', '{k|Although…} · {k|However,…} · {k|Despite…}']],
  xr: [['{k|If} {s|the weather} {v|is} good, {s|we} {a|will} {v|play} outside.', 'a'], ['{s|I} {v|recommend} {k|booking} the hall early.', 'k'], ['{k|Although} {s|the deadline} {v|is} short, we can do it.', 'k']],
  full: ['{s|I} {v|recommend} {k|applying} for the grant before the end of January.', '{k|If} {s|we} {v|apply} now, {s|we} {a|will} {v|get} an answer in April.', '{k|If} {s|we} {v|had} more volunteers, {s|we} {a|would} {v|organise} more tournaments.', '{k|Although} {s|it} {v|takes} time, the application is worth it.', '{s|It} {a|would} {v|allow} us {k|to} {v|buy} new balls and nets.', '{s|We} {a|should} {v|ask} the town hall for a letter of support.'] }
};
const segs = s => { const out = []; String(s).replace(/\{([qasvkox])\|([^}]*)\}|([^\s{]+)/g, (m, r, t, w) => { if (w && /^[?.,!…”]+$/.test(w) && out.length) out[out.length - 1].p = w; else out.push(r ? { r, t } : { r: '', t: w }); return m; }); return out; };
function grammarHtml(p) {
  const g = GX[p.n];
  return `<div class="g-idea"><p>💡 ${esc(g.idea)}</p><p class="fr">${esc(g.ideaFr)}</p></div>
  <div class="g-legend"><strong>Colour code</strong>${[...g.roles].map(r => `<span><span class="g-${r} keep">${ROLE[r][0]}</span><small class="fr">${ROLE[r][1]}</small></span>`).join('')}<button type="button" class="btn ghost compact g-toggle" aria-pressed="false">Hide the colours</button></div>
  <div class="g-cards">${g.rules.map((r, i) => `<article class="g-card"><h4><i>${i + 1}</i>${esc(r.t)}</h4><p>${esc(r.w)}</p><p class="fr">${esc(r.wf)}</p><div class="g-formula">${G(r.f)}</div>
    <ul class="g-ex">${r.ex.map(x => `<li><button type="button" data-say="${esc(plain(x[0]))}" aria-label="Listen">▶</button><div><b class="sent">${G(x[0])}</b><span class="fr">${esc(x[1])}</span></div></li>`).join('')}</ul>
    <div class="g-trap"><p class="no">${G(r.no)}</p><p class="yes">${G(r.yes)}</p><small>${esc(r.why)}</small></div></article>`).join('')}</div>
  <h4 class="g-sub">${esc(g.ch.t)}</h4><table class="g-change"><thead><tr><th>${g.ch.h[0]}</th><th></th><th>${g.ch.h[1]}</th></tr></thead><tbody>${g.ch.r.map(r => `<tr><td>${G(r[0])}</td><td class="arr">→</td><td>${G(r[1])}</td></tr>`).join('')}</tbody></table>
  <h4 class="g-sub">Which one do I need? Ask yourself in this order</h4><ol class="g-tree">${g.tree.map(t => `<li><div>${esc(t[0])}<span class="fr">${esc(t[1])}</span></div><div>${G(t[2])}</div></li>`).join('')}</ol>
  <div class="g-practice"><div><h4 class="g-sub">Practice A · Find the right word</h4><p class="tiny">The colours appear when you find it.</p><div class="g-xray"></div></div><div><h4 class="g-sub">Practice B · Choose the right form</h4><p class="tiny">Correct answers show the whole sentence in colour.</p><div class="g-quiz"></div></div></div>`;
}
function bindGrammar(p, sec) {
  const g = GX[p.n], box = $('.g-block', sec), tg = $('.g-toggle', sec);
  tg.addEventListener('click', () => { const off = box.classList.toggle('nocolour'); tg.textContent = off ? 'Show the colours' : 'Hide the colours'; tg.setAttribute('aria-pressed', off); });
  g.xr.forEach(([s, role], i) => {
    const key = `p${p.n}x${i}`, el = document.createElement('div'); el.className = 'xr'; $('.g-xray', sec).append(el);
    const draw = (bad = -1) => {
      const ok = state.xr[key];
      el.innerHTML = `<p>${i + 1}. Click the <strong>${ROLE[role][0]}</strong>. <span class="fr">(${ROLE[role][1]})</span></p>` + (ok ? `<div class="g-line">${G(s)}</div>` : `<div class="xr-w">${segs(s).map((x, k) => `<button type="button" data-k="${k}" class="${k === bad ? 'no' : ''}">${esc(x.t)}</button>`).join('')}</div>`) + `<div class="fb ${ok ? 'good' : bad >= 0 ? 'bad' : ''}">${ok ? '✓ Correct!' : bad >= 0 ? `✗ Not this one${segs(s)[bad].r ? `: it is the ${ROLE[segs(s)[bad].r][0]}` : ''}. Try again.` : ''}</div>`;
      $$('[data-k]', el).forEach(b => b.addEventListener('click', () => { if (segs(s)[+b.dataset.k].r === role) { state.xr[key] = true; save(); updateAll(); draw(); } else draw(+b.dataset.k); }));
    };
    draw();
  });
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
    <div class="g-block">${grammarHtml(p)}</div></div>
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
  bindGrammar(p, sec);
  const gq = $('.g-quiz', sec);
  p.grammar.quiz.forEach((q, qi) => {
    const key = `p${p.n}g${qi}`; const box = document.createElement('div'); box.className = 'qcu';
    const order = shuffle(q.o.map((_, i) => i));
    box.innerHTML = `<p>${qi + 1}. ${esc(q.q)}</p><div class="qcu-opts">${order.map(i => `<button type="button" data-o="${i}">${esc(q.o[i])}</button>`).join('')}<button type="button" class="chip" data-hint>💡</button></div><div class="fb"></div>`;
    gq.append(box);
    const paint = () => { const v = state.gq[key]; $$('[data-o]', box).forEach(b => { b.classList.remove('correct', 'wrong'); if (v !== undefined && +b.dataset.o === v) b.classList.add(v === 0 ? 'correct' : 'wrong'); }); const fb = $('.fb', box); if (v === undefined) { fb.textContent = ''; fb.className = 'fb'; } else { fb.className = 'fb ' + (v === 0 ? 'good' : 'bad'); fb.innerHTML = v === 0 ? '✓ Correct! <span class="g-line">' + G(GX[p.n].full[qi]) + '</span>' : '✗ Try again — ' + esc(q.h); } };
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
   GRAMMAR CLINIC · from Françoise's own writing
   ========================================================= */
const RULES = [
  ['Questions: the helper verb comes BEFORE the subject', '{q|Where} {x|you are} coming from? · {q|What time} {x|you plan} to arrive?', '{q|Where} {a|are} {s|you} {v|coming} from? · {q|What time} {a|do} {s|you} {v|plan} to arrive?', '{q|Question word} + {a|helper} + {s|subject} + {v|verb}. After “Could you tell me”, the order is normal: {k|Could you tell me} {q|where} {s|you} {a|are} {v|coming} from?', 'Mot interrogatif + auxiliaire + sujet + verbe. Question indirecte : ordre normal.'],
  ['plan to + verb · plan on + -ing', 'What time do you plan to {x|arriving}?', 'What time do you plan {k|to} {v|arrive}? · What time do you plan {k|on} {v|arriving}?', 'plan {k|to} + {v|base verb}, or plan {k|on} + {v|-ing}. Be careful: look forward {k|to} + {v|-ing} (We look forward {k|to} {v|welcoming} you).', 'plan to + base verbale, plan on + -ing. look forward to + -ing.'],
  ['How long? → present perfect + for / since', 'I {x|work} for the club since 2019.', 'I {a|have been} {v|working} for the club {k|since} 2019. · I {a|have} {v|worked} there {k|for} five years.', 'It started in the past and it continues today → {a|have} + {v|past participle}. {k|for} + a duration · {k|since} + a starting point.', 'Depuis + action qui continue → present perfect. for + durée, since + point de départ.'],
  ['not … any = no (only one negative)', 'We {a|don’t} have {x|no} partners at the airport.', 'We {a|don’t} have {k|any} partners at the airport. · We have {k|no} partners at the airport.', 'English uses ONE negative: {a|don’t} + {k|any}, or {k|no} alone. It is the same with nothing / anything.', 'Une seule négation : don’t + any, ou no seul.'],
  ['Places: near / next to', 'The hotel is near {x|of} the airport.', 'The hotel is {k|near} the airport and {k|next to} the gymnasium.', '{k|near}, {k|next to}, {k|opposite}, {k|in front of}. “Near” never takes “of”.', '« près de » = near (sans of).'],
  ['Association false friends', 'I {x|assist to} the general assembly. {x|Actually}, I do the {x|comptability}.', 'I {v|attend} the AGM. {k|Currently}, I do {k|the accounts}.', 'assister à = {k|attend} · actuellement = {k|currently} · la comptabilité = {k|the accounts} · une formation = {k|a training course} · éventuellement = {k|possibly} · un devis = {k|a quote}.', 'Attention aux faux amis !']
];
$('#rulesGrid').innerHTML = RULES.map((r, i) => `<article class="rule"><div class="n">${i + 1}</div><h4>${esc(r[0])}</h4><p class="bad-ex">✗ ${G(r[1])}</p><p class="good-ex">✓ ${G(r[2])}</p><p>${G(r[3])}</p><p class="fr">${esc(r[4])}</p><button type="button" class="btn secondary compact" data-say="${esc(plain(r[2]))}">▶ Listen</button></article>`).join('');

/* =========================================================
   GAMES
   ========================================================= */
$$('[data-game]').forEach(b => b.addEventListener('click', () => { $$('[data-game]').forEach(x => x.classList.toggle('active', x === b)); $('#gameMemory').classList.toggle('hidden', b.dataset.game !== 'memory'); $('#gameHunter').classList.toggle('hidden', b.dataset.game !== 'hunter'); }));
// Memory
const PAIRS = [['the sports hall', 'le gymnase'], ['a training session', 'un entraînement'], ['the membership fee', 'la cotisation'], ['a player licence', 'une licence'], ['a volunteer', 'un(e) bénévole'], ['the board', 'le bureau / le CA'], ['the AGM', 'l’assemblée générale'], ['a grant', 'une subvention'], ['a quote', 'un devis'], ['a deposit', 'un acompte'], ['a receipt', 'un justificatif'], ['a bank statement', 'un relevé bancaire'], ['the match sheet', 'la feuille de match'], ['an away game', 'un match à l’extérieur'], ['to postpone', 'reporter'], ['a deadline', 'une date limite']];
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
  { w: ['Where', 'you', 'are', 'coming', 'from?'], x: 1, fix: 'are you', rule: 'Question order: Where ARE YOU coming from?' },
  { w: ['The', 'coach', 'check', 'the', 'licences', 'before', 'every', 'match.'], x: 2, fix: 'checks', rule: 'The coach = he / she → -s.' },
  { w: ['I', 'work', 'for', 'the', 'club', 'since', '2019.'], x: 1, fix: 'have been working', rule: 'since + an action that continues → present perfect.' },
  { w: ['We', 'don’t', 'have', 'no', 'partners', 'at', 'the', 'airport.'], x: 3, fix: 'any', rule: 'One negative only: don’t have ANY.' },
  { w: ['The', 'hotel', 'is', 'near', 'of', 'the', 'gymnasium.'], x: 4, fix: '(delete “of”)', rule: 'near + place — no “of”.' },
  { w: ['He', 'said', 'me', 'that', 'the', 'deadline', 'was', 'Friday.'], x: 1, fix: 'told', rule: 'tell + person · say without a person.' },
  { w: ['I', 'recommend', 'to apply', 'for', 'the', 'grant.'], x: 2, fix: 'applying', rule: 'recommend + -ing (or recommend that we apply).' },
  { w: ['You', 'mustn’t', 'print', 'the', 'match', 'sheet', '—', 'it’s', 'optional', 'now.'], x: 1, fix: 'don’t have to', rule: 'Not necessary = don’t have to. mustn’t = forbidden.' },
  { w: ['Actually,', 'I', 'volunteer', 'for', 'four', 'other', 'associations.'], x: 0, fix: 'Currently,', rule: 'False friend: actuellement = currently.' },
  { w: ['If', 'we', 'will get', 'the', 'grant,', 'we', 'will', 'buy', 'new', 'nets.'], x: 2, fix: 'get', rule: '1st conditional: If + PRESENT, will + verb.' }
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
   SCENARIO STUDIO · key phrases for 9 real situations
   ========================================================= */
const STUDIO = [
  { id: 'visit', part: 1, icon: '✈️', title: 'A visiting team is coming — call the coach', sit: 'A team from England is coming to play against your club next Saturday. You call their coach to organise their arrival.', sitFr: 'Une équipe anglaise vient jouer samedi prochain. Vous appelez leur entraîneur pour organiser leur arrivée.',
    steps: [['Greet & present', 'Hello, this is Françoise from the volleyball club in Corsica.', 'I’m calling about your trip next Saturday.'], ['Ask about the arrival', 'Where are you coming from, and what time do you plan to arrive?', 'How many people are travelling with the team?'], ['Offer accommodation', 'We have a partnership with the Hotel Campo.', 'It’s located near the airport and the gymnasium.'], ['Transport', 'Do you need to rent a car?', 'We don’t have any partners for car rental, but there are many choices at the airport — they stay open for all arrivals.'], ['Close', 'I’ll send you all the details by email.', 'Have a good trip, and see you next Saturday, the 14th!']],
    models: { a2: 'Hello, this is Françoise from the volleyball club in Corsica. I’m calling about your trip next Saturday. Where are you coming from, and what time do you plan to arrive? We have a partnership with the Hotel Campo, which is located near the airport and the gymnasium. Do you need to rent a car? We don’t have any partners, but there are many car rental companies at the airport, and they stay open for all arrivals. I’ll send you the details by email. Have a good trip!',
      b1: 'Hello, this is Françoise from the volleyball club in Corsica — I’m calling to organise your arrival next Saturday. Could you tell me where you’re flying from and what time you plan on arriving? For accommodation, we have a partnership with the Hotel Campo, which is conveniently located near both the airport and the gymnasium, so I can book rooms for you if you like. Will you need to rent a car? We don’t work with any rental company in particular, but there’s plenty of choice at the airport, and the desks stay open for all arrivals. I’ll confirm everything by email today — and don’t hesitate to contact me if anything changes.' } },
  { id: 'parent', part: 1, icon: '👪', title: 'A parent wants to register a child', sit: 'An English-speaking parent who has just moved to Corsica calls: her 12-year-old son wants to join the club.', sitFr: 'Une mère anglophone récemment arrivée appelle : son fils de 12 ans veut s’inscrire au club.',
    steps: [['Welcome', 'Thank you for calling — we’d be happy to welcome your son.', 'May I have your name, please?'], ['Identify', 'How old is he, and has he played volleyball before?', 'Has he ever played in a club?'], ['Inform', 'The under-13s train on Tuesdays and Fridays from 5:30 to 7.', 'The membership fee is €150 for the season, licence included.'], ['Documents', 'You’ll need to fill in the registration form online.', 'He can try two sessions for free before he registers.'], ['Close', 'Would you like to come on Tuesday to meet the coach?', 'I’ll send you the link by email.']],
    models: { a2: 'Thank you for calling. We’d be happy to welcome your son. How old is he, and has he played volleyball before? The under-13s train on Tuesdays and Fridays from 5:30 to 7 p.m. The membership fee is €150 for the season, and the licence is included. He can try two sessions for free. Would you like to come on Tuesday to meet the coach?',
      b1: 'Thank you for calling — we’d be delighted to welcome your son. Could you tell me how old he is and whether he has ever played in a club? Our under-13 group trains on Tuesdays and Fridays from 5:30 to 7 p.m. at the sports hall. He’s welcome to try two sessions for free; then, if he enjoys it, you’ll just need to complete the registration form online — the fee is €150 for the season, licence included. Would Tuesday suit you to come and meet the coach?' } },
  { id: 'sponsor', part: 1, icon: '🤝', title: 'A local business wants to sponsor the club', sit: 'The manager of a new restaurant comes to the club office: he’d like to sponsor a team.', sitFr: 'Le gérant d’un nouveau restaurant vient au club : il souhaite sponsoriser une équipe.',
    steps: [['Welcome', 'Good afternoon, welcome! Please have a seat.', 'Thank you for coming to see us.'], ['Identify', 'What kind of partnership do you have in mind?', 'Which team would you like to support?'], ['Reformulate', 'So, if I understand correctly, you’d like your logo on the senior team’s shirts.', 'And in return, you’d offer a meal after home games?'], ['Propose', 'I suggest that I present your offer to the board next week.', 'We could also put your logo on our website and our Facebook page.'], ['Close', 'I’ll get back to you after the board meeting.', 'Thank you very much for your support!']],
    models: { a2: 'Good afternoon, and welcome! Thank you for coming to see us. What kind of partnership do you have in mind? So, if I understand correctly, you’d like your logo on the senior team’s shirts. We could also put your logo on our website. I’ll present your offer to the board next week and I’ll get back to you. Thank you for your support!',
      b1: 'Good afternoon, and welcome — thank you for thinking of our club. Could you tell me what kind of partnership you have in mind and which team you’d like to support? So, if I understand correctly, you’d like your restaurant’s logo on the senior women’s shirts, and in return you’d offer the players a meal after home games — that’s a lovely idea. I suggest that I present your proposal to the board next Tuesday; we could also add your logo to our website and Facebook page. I’ll get back to you by the end of next week.' } },
  { id: 'accountant', part: 2, icon: '📞', title: 'Report the accountant’s message', sit: 'The accountant left a voicemail: he needs documents for the end-of-year accounts. You report it to the president.', sitFr: 'Le comptable a laissé un message : il lui manque des documents. Vous transmettez au président.',
    steps: [['Source', 'Mr Paoli, the accountant, called this morning.', 'He called about the end-of-year accounts.'], ['What he needs', 'He said that three documents were still missing.', 'He needs the bank statements, the minibus receipts and the membership list.'], ['Deadline', 'He asked us to send everything by email by Friday.', 'The deadline is Friday the 11th.'], ['Change', 'He also told me that the meeting had been moved to Thursday.', 'It’s still at his office, at 2:30.'], ['Action', 'Could you give me the minibus receipts by Wednesday?', 'Then I can send everything in time.']],
    models: { a2: 'Paul, Mr Paoli called this morning about the end-of-year accounts. He said that three documents were still missing: the bank statements, the minibus receipts and the membership list. He asked us to send everything by Friday the 11th. He also told me that the meeting is now on Thursday at 2:30. Could you give me the receipts by Wednesday?',
      b1: 'Paul, Mr Paoli called this morning about the end-of-year accounts. He told me that he was still missing three documents — the October to December bank statements, the four minibus receipts and the updated membership list — and he asked us to send everything by email by Friday the 11th. He also said that our meeting had been moved from Tuesday to Thursday the 17th at 2:30, still at his office. If you can give me the receipts by Wednesday, I’ll send everything on Thursday.' } },
  { id: 'teambuilding', part: 2, icon: '✉️', title: 'Confirm a team-building booking by email', sit: 'After a phone call with Sarah Mills (Sunrise Hotels), you confirm her team-building request in writing.', sitFr: 'Après l’appel de Sarah Mills (Sunrise Hotels), vous confirmez sa demande par écrit.',
    steps: [['Open', 'Dear Ms Mills,', 'Thank you for your call this morning.'], ['Summarise', 'As discussed, you would like a volleyball team-building session for about 30 beginners.', 'It would be on a Saturday afternoon in January, for three to four hours.'], ['Propose', 'The sports hall is available on Saturday 17 January from 2 to 6 p.m.', 'Please find attached our quote.'], ['Conditions', 'A 30% deposit is required to confirm the booking.', 'Could you confirm by 20 December?'], ['Close', 'I look forward to hearing from you.', 'Kind regards, Françoise']],
    models: { a2: 'Dear Ms Mills, thank you for your call this morning. As discussed, you would like a volleyball team-building session for about 30 beginners on a Saturday afternoon in January. The sports hall is available on Saturday 17 January from 2 to 6 p.m. Please find attached our quote. Could you confirm by 20 December? Kind regards, Françoise',
      b1: 'Dear Ms Mills, thank you for your call this morning. As discussed, you would like to organise a volleyball team-building afternoon for around thirty of your staff, most of whom are beginners. I’m pleased to confirm that the sports hall is available on Saturday 17 January from 2 to 6 p.m., and two of our coaches can lead the session. Please find attached our quote; a 30% deposit would be required to confirm the booking. Could you let me know by 20 December? I look forward to hearing from you. Kind regards, Françoise' } },
  { id: 'league', part: 3, icon: '📋', title: 'Brief the coaches on a new League rule', sit: 'The Regional League introduces the e-match sheet. You explain the new procedure to the coaches.', sitFr: 'La Ligue introduit la feuille de match électronique. Vous expliquez la procédure aux entraîneurs.',
    steps: [['Source', 'I’ve just had a message from the Regional League.', 'There’s a new procedure for match sheets.'], ['Change', 'From 1 February, the paper sheet will be replaced by the League app.', 'The referee will sign it on a tablet.'], ['What to do', 'Before every match, you must check the licences on the app.', 'A player without a valid licence can’t play.'], ['What’s not necessary', 'You don’t have to print anything any more.', 'At least one of us must attend the online training.'], ['Check', 'Is that clear for everyone?', 'Who can attend the training on the 21st at 7 p.m.?']],
    models: { a2: 'I’ve just had a message from the Regional League. From the 1st of February, the paper match sheet will be replaced by the League app. Before every match, you must check the licences on the app. The referee signs on a tablet, so you don’t have to print anything. One of us must attend the online training on the 21st at 7 p.m. Who can do it?',
      b1: 'I’ve just had a message from the Regional League about a new procedure. From 1 February onwards, the paper match sheet will be replaced by an e-match sheet on the League app. Before every match, both coaches will have to check the players’ licences on the app, and a player without a valid licence won’t be allowed to play. The referee will sign on a tablet, so you won’t have to print anything any more. At least one of us must attend the online training on Wednesday 21st at 7 p.m. — is anyone available?' } },
  { id: 'closure', part: 3, icon: '🔧', title: 'The sports hall is closed — tell the players', sit: 'The town hall closes the sports hall for a week. You leave a voice message for the players and parents.', sitFr: 'La mairie ferme le gymnase une semaine. Vous laissez un message vocal aux joueurs et aux parents.',
    steps: [['Source', 'Hello everyone, it’s Françoise from the club.', 'The town hall has just informed us that…'], ['Change', 'The sports hall will be closed from the 12th to the 18th of January.', '…because the floor is being repaired.'], ['Instead', 'Training will take place at the Saint-Joseph school gymnasium instead.', 'Same days, from 6 to 8 p.m.'], ['Instructions', 'The caretaker will open the door at a quarter to six.', 'Remember: outdoor shoes are not allowed inside.'], ['Check', 'If you have any questions, just call me.', 'Thank you, and see you there!']],
    models: { a2: 'Hello everyone, it’s Françoise from the club. The sports hall will be closed from the 12th to the 18th of January, because the floor is being repaired. Training will take place at the Saint-Joseph school gymnasium, from 6 to 8 p.m. The caretaker opens the door at 5:45. Remember, outdoor shoes are not allowed. Thank you!',
      b1: 'Hello everyone, it’s Françoise from the volleyball club. The town hall has just informed us that the sports hall will be closed from Monday 12th to Sunday 18th January while the floor is being repaired. During that week, training will take place at the Saint-Joseph school gymnasium instead, on the usual days, from 6 to 8 p.m. The caretaker will open the door at a quarter to six, and please remember that outdoor shoes are not allowed inside. If you have any questions, don’t hesitate to call me. Thanks, and see you there!' } },
  { id: 'complaint', part: 3, icon: '😟', title: 'An unhappy parent calls', sit: 'A parent calls: the Saturday training was cancelled and nobody told her. She is not happy.', sitFr: 'Une mère appelle, mécontente : l’entraînement du samedi a été annulé sans prévenir.',
    steps: [['Listen & apologise', 'I’m really sorry about that — I understand why you’re upset.', 'You’re right, you should have been informed.'], ['Explain', 'The coach was ill, and the message was only sent by email on Friday night.', 'Unfortunately, some parents didn’t receive it.'], ['Solution', 'From now on, we’ll send cancellations by text message as well.', 'Your daughter can join the Wednesday session this week to catch up.'], ['Check', 'Could you confirm your mobile number, please?', 'Is that all right for you?'], ['Close', 'Thank you for letting us know.', 'Have a good evening.']],
    models: { a2: 'I’m really sorry about that, and I understand why you’re upset. The coach was ill, and we only sent the message by email on Friday night. From now on, we’ll also send a text message. Your daughter can come on Wednesday this week to catch up. Could you confirm your mobile number, please? Thank you for letting us know.',
      b1: 'I’m really sorry about that — you’re right, you should have been informed in time. The coach was ill, and unfortunately the cancellation was only sent by email late on Friday evening, so several parents didn’t see it. To make sure this doesn’t happen again, we’ll send all cancellations by text message as well from now on. In the meantime, your daughter is welcome to join the Wednesday session this week to catch up. Could I just check your mobile number? Thank you for letting us know.' } },
  { id: 'grant', part: 4, icon: '💡', title: 'Argue for a project at the board meeting', sit: 'You present the Regional Council grant to the board and recommend applying for the beach-volley project.', sitFr: 'Vous présentez la subvention régionale au CA et recommandez de candidater pour le projet beach-volley.',
    steps: [['Introduce', 'This document presents a grant from the Regional Council.', 'It’s for projects for young people and women’s sport.'], ['Recommend', 'I recommend that we apply for it this year.', 'I think it’s a great opportunity for the club.'], ['Argue', 'The main advantage is that it covers half of the cost: €5,000.', 'What’s more, our project matches two of the priorities.'], ['Nuance', 'However, the deadline is the 31st of January.', 'Although it’s a lot of work, it’s worth it.'], ['Conclude', 'So my proposal is that I prepare the budget this week.', 'What do you think?']],
    models: { a2: 'This document presents a grant from the Regional Council. I recommend that we apply this year. First, it covers 50% of the cost, so we could receive €5,000 for the beach-volley project. Second, it’s for young people and women’s sport, and our project is for teenage girls. However, the deadline is the 31st of January. So I propose to prepare the budget this week. What do you think?',
      b1: 'This document presents the Regional Council’s “Sport for All” grant, and I recommend that we apply for it this year. The main advantage is that it covers up to half of a project’s cost, so our €10,000 beach-volley programme could receive €5,000. What’s more, the project matches two of their priorities — young people and women’s sport — which gives us a real chance. However, the deadline is the 31st of January, and we need a budget, a letter of support from the town hall and our AGM report. Although it’s a lot of work, I think it’s worth it, so my proposal is that I prepare the budget this week. What do you think?' } }
];
let stMedia = null, stTick = null, stUrl = null;
function renderStudio() {
  const i = state.studioIdx = Math.max(0, Math.min(STUDIO.length - 1, state.studioIdx || 0)), s = STUDIO[i], lvl = state.studioLvl === 'b1' ? 'b1' : 'a2';
  $('#studioSel').value = i;
  $('#studioCard').innerHTML = `<div class="studio-head"><div class="studio-ic">${s.icon}</div><div><p class="mini-label">SCENARIO ${i + 1} OF ${STUDIO.length} · PART ${s.part} · ${esc(PART_NAMES[s.part - 1].toUpperCase())}</p><h3>${esc(s.title)}</h3><p>${esc(s.sit)}</p><p class="fr">${esc(s.sitFr)}</p></div></div>
    <ol class="studio-steps">${s.steps.map((st, k) => `<li><span class="st-n">${k + 1}</span><div><b>${esc(st[0])}</b>${st.slice(1).map(ph => `<button type="button" class="st-phrase" data-say="${esc(ph)}">▶ ${esc(ph)}</button>`).join('')}</div></li>`).join('')}</ol>
    <div class="model-box studio-model"><div class="model-head"><div><p class="mini-label">MODEL ANSWER</p><h3>Listen, then say it in your own words</h3></div><div class="level-switch" id="studioLevels"><button type="button" data-sl="a2" class="${lvl === 'a2' ? 'active' : ''}">B1</button><button type="button" data-sl="b1" class="${lvl === 'b1' ? 'active' : ''}">B2</button></div></div>
      <details class="studio-reveal"><summary>👁 Show the model (try first without it!)</summary><p class="model-text">${esc(s.models[lvl])}</p></details>
      <div class="button-row"><button type="button" class="btn secondary" data-say="${esc(s.models[lvl])}">▶ Listen to the model</button><button type="button" class="btn ghost" id="studioCopy">Copy</button></div></div>
    <div class="studio-turn"><p class="mini-label">YOUR TURN · 60 SECONDS</p><div class="button-row"><button type="button" class="btn primary" id="stRec">🎙 Record my answer</button><span class="tiny" id="stClock">Use the five steps above as your plan.</span></div><div id="stOut"></div>
      <label class="studio-done"><input type="checkbox" id="stDone" ${state.studio[s.id] ? 'checked' : ''}> I practised this scenario aloud</label></div>`;
  $$('[data-sl]').forEach(b => b.addEventListener('click', () => { state.studioLvl = b.dataset.sl; save(); renderStudio(); }));
  $('#studioCopy').addEventListener('click', async () => { try { await navigator.clipboard.writeText(s.models[lvl]); toast('Model copied.'); } catch { toast('Copy is not available in this browser.'); } });
  $('#stDone').addEventListener('change', e => { state.studio[s.id] = e.target.checked; save(); updateAll(); paintStudioPill(); });
  $('#stRec').addEventListener('click', () => studioRec(s));
  paintStudioPill();
}
async function studioRec(s) {
  const btn = $('#stRec'), clk = $('#stClock'), out = $('#stOut');
  if (stMedia && stMedia.state === 'recording') { stMedia.stop(); return; }
  if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') { toast('Recording is not available here. Speak aloud, then tick the box.'); return; }
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true }); const chunks = []; let sec = 0;
    stMedia = new MediaRecorder(stream);
    stMedia.ondataavailable = e => { if (e.data.size) chunks.push(e.data); };
    stMedia.onstop = () => { clearInterval(stTick); stream.getTracks().forEach(x => x.stop()); const blob = new Blob(chunks, { type: stMedia.mimeType || 'audio/webm' }); if (stUrl) URL.revokeObjectURL(stUrl); stUrl = URL.createObjectURL(blob); const ext = (stMedia.mimeType || '').includes('mp4') ? 'm4a' : 'webm';
      out.innerHTML = `<audio controls src="${stUrl}"></audio><a class="btn ghost compact" href="${stUrl}" download="Francoise-scenario-${s.id}.${ext}">⬇ Download</a>`; btn.textContent = '🎙 Record again'; clk.textContent = `Recorded · ${fmt(sec)} — listen and compare with the model.`; };
    stMedia.start(); btn.textContent = '■ Stop'; clk.textContent = '00:00 / 01:00';
    stTick = setInterval(() => { sec++; clk.textContent = `${fmt(sec)} / 01:00`; if (sec >= 60 && stMedia.state === 'recording') stMedia.stop(); }, 1000);
  } catch { toast('Microphone permission was not granted. Speak aloud, then tick the box.'); }
}
const paintStudioPill = () => { $('#studioPill').textContent = `${STUDIO.filter(x => state.studio[x.id]).length} / ${STUDIO.length} practised`; };
$('#studioSel').innerHTML = STUDIO.map((s, i) => `<option value="${i}">${s.icon} Part ${s.part} · ${esc(s.title)}</option>`).join('');
$('#studioSel').addEventListener('change', e => { if (stMedia && stMedia.state === 'recording') stMedia.stop(); state.studioIdx = +e.target.value; save(); renderStudio(); });
$('#studioPrev').addEventListener('click', () => { state.studioIdx = (state.studioIdx - 1 + STUDIO.length) % STUDIO.length; save(); renderStudio(); });
$('#studioNext').addEventListener('click', () => { state.studioIdx = (state.studioIdx + 1) % STUDIO.length; save(); renderStudio(); });
renderStudio();

/* =========================================================
   REPORT, EVALUATION & ROUTE PROGRESS
   ========================================================= */
const SKILLS = ['B1/B2 Parler – Prendre part à une conversation dans un contexte professionnel (accueil, téléphone)', 'B1/B2 Comprendre – Écouter : comprendre l’essentiel et les détails de messages professionnels', 'B1/B2 Comprendre – Lire : exploiter des documents pratiques (e-mails, tableaux, appels à projets)', 'B1/B2 Écrire – Rédiger un message structuré et argumenté', '1- Préparation au test'];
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
  return { x: GX[p.n].xr.filter((_, i) => state.xr[`p${p.n}x${i}`]).length, g, gt: p.grammar.quiz.length, o, ot: p.order.length, r, pct };
}
function collect() {
  const parts = PARTS.map(partStats);
  const sim = runners.sim ? runners.sim.stats() : { ok: 0, obj: 0, oral: 0, oralTotal: 0, done: 0, total: SIM.length, finished: false };
  const hunt = Object.values(state.hunt.first).filter(Boolean).length;
  const studio = STUDIO.filter(x => state.studio[x.id]).length;
  return { parts, sim, hunt, studio, tour: Object.keys(state.tour).length, setup: Object.keys(state.setup).length };
}
const ROUTE = [['#profile', 'Profile', 'Your job & intro'], ['#tour', 'Process & screen', '12 steps · 8 zones'], ['#method', 'The method', '6 moves'], ['#part1', 'Part 1', 'Accueil'], ['#part2', 'Part 2', 'Transcription'], ['#part3', 'Part 3', 'Transmission'], ['#part4', 'Part 4', 'Exploitation'], ['#clinic', 'Clinic & games', 'Your rules'], ['#studio', 'Scenario studio', '9 situations'], ['#simulation', 'Simulation', '8 tasks'], ['#report', 'Report', 'Evaluation']];
function updateAll() {
  if (!runners.sim) return;
  const c = collect();
  const done = [P().touched, c.tour >= 6 && c.setup >= 6, state.methodOk, ...c.parts.map(x => x.r.finished), (Object.keys(state.hunt.tried).length >= HUNT.length || state.mem.wins > 0), c.studio >= 5, c.sim.finished, state.stars > 0];
  $('#routeGrid').innerHTML = ROUTE.map((r, i) => `<a href="${r[0]}" class="${done[i] ? 'done' : ''}"><span>${done[i] ? '✓' : String(i + 1).padStart(2, '0')}</span><strong>${r[1]}</strong><small>${r[2]}</small></a>`).join('');
  const pct = Math.round(done.filter(Boolean).length / done.length * 100);
  $('#routeBar').style.width = pct + '%'; $('#progressPill').textContent = pct + '% complete';
  c.parts.forEach((x, i) => { const s = $('#part' + (i + 1)); $('#pill-p' + (i + 1)).textContent = x.pct + '% · task ' + Math.min(x.r.done + (x.r.finished ? 0 : 1), x.r.total) + '/' + x.r.total; $('.g-score', s).textContent = `Find ${x.x}/3 · Choose ${x.g}/${x.gt}`; $('.o-score', s).textContent = `${x.o} / ${x.ot} correct`; });
  $('#simPill').textContent = c.sim.finished ? `${c.sim.ok}/${c.sim.obj} objective · ${c.sim.oral}/${c.sim.oralTotal} oral` : c.sim.done ? `In progress · ${c.sim.done}/${c.sim.total}` : 'Not started';
  $('#gamesPill').textContent = `Error hunter ${c.hunt}/${HUNT.length} · Memory wins ${state.mem.wins}`;
  $('#reportGrid').innerHTML = c.parts.map((x, i) => `<article><span>Part ${i + 1} · ${esc(PART_NAMES[i])}</span><strong>${x.r.ok}/${x.r.obj}</strong><small>exam tasks · grammar ${x.g}/${x.gt} · order ${x.o}/${x.ot}</small></article>`).join('') +
    `<article><span>Full simulation</span><strong>${c.sim.ok}/${c.sim.obj}</strong><small>objective · oral ${c.sim.oral}/${c.sim.oralTotal} · ${c.sim.mode === 'exam' ? 'exam conditions' : 'guided'}</small></article><article><span>Scenario studio</span><strong>${c.studio}/${STUDIO.length}</strong><small>scenarios practised aloud</small></article><article><span>Error hunter</span><strong>${c.hunt}/${HUNT.length}</strong><small>first-try corrections</small></article><article><span>Memory match</span><strong>${state.mem.best ?? '—'}</strong><small>best number of moves</small></article><article><span>Learner rating</span><strong>${state.stars ? '★'.repeat(state.stars) : '—'}</strong><small>${esc(state.helped || 'satisfaction')}</small></article>`;
}
function reportLines() {
  const c = collect(), p = P();
  return ['SPEAKEASYTISHA · FRANÇOISE · LILATE IA FINAL EXAM PREPARATION', 'Independent training — not an official LILATE result.', '',
    `Set-up choices: ${ROLES[p.role].short} · ${SECTORS[p.sector][0].replace(' ★', '')} · organisation: ${p.club || '—'} · website: ${p.site || '—'} · English contacts: ${CONTACTS[p.contacts][0].replace(' ★', '')}`, '',
    ...c.parts.map((x, i) => `Part ${i + 1} – ${PART_NAMES[i]}: exam tasks ${x.r.ok}/${x.r.obj} (${x.r.done}/${x.r.total} done) · grammar ${x.g}/${x.gt} · word order ${x.o}/${x.ot}`),
    `Scenario studio: ${c.studio}/${STUDIO.length} scenarios practised aloud`,
    `Full simulation (${c.sim.mode === 'exam' ? 'exam conditions' : 'guided'}): ${c.sim.ok}/${c.sim.obj} objective · oral ${c.sim.oral}/${c.sim.oralTotal} · ${c.sim.finished ? 'completed' : `${c.sim.done}/${c.sim.total} tasks`}`,
    `Error hunter: ${c.hunt}/${HUNT.length} first try · Memory best: ${state.mem.best ?? '—'} moves`, '',
    'ÉVALUATION', `Compétences: ${state.evalSkills.map(i => SKILLS[i]).join(' | ')}`, `Modalités: ${state.evalModes.map(i => MODES[i]).join(', ')}`, `Niveau d’acquisition: ${state.evalLevel}`, `Observations: ${state.evalNotes || '—'}`, '',
    'LEARNER FEEDBACK', `Rating: ${state.stars || '—'}/5 · Helped most: ${state.helped || '—'}`, `Comment: ${state.comment || '—'}`, '', `Lesson: ${state.evalUrl}`, `Generated: ${new Date().toLocaleString()}`];
}
function trackLine() {
  const contenu = `${state.evalUrl} · LILATE IA – préparation finale (profil assistante administrative – association sportive) : 1. Profil & choix du métier 2. Déroulé & interface 3. Méthode 4. Accueil et interaction 5. Recueil et transcription 6. Recueil et transmission 7. Recueil et exploitation 8. Grammaire & jeux 9. Studio de scénarios 10. Simulation complète`;
  return [new Date().toLocaleDateString('fr-FR'), '1- Préparation au test', contenu, state.evalSkills.map(i => SKILLS[i]).join(', '), state.evalModes.map(i => MODES[i]).join(', '), state.evalLevel, state.evalNotes || ''].map(v => String(v).replace(/[\t\n]/g, ' ')).join('\t');
}
function download(text, name, type) { const blob = new Blob([text], { type }); const url = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 600); }
$('#dlTxt').addEventListener('click', () => { download(reportLines().join('\n'), 'Francoise-LILATE-Final-Prep-Report.txt', 'text/plain;charset=utf-8'); $('#reportMsg').textContent = 'TXT report downloaded.'; });
$('#dlHtml').addEventListener('click', () => {
  const lines = reportLines();
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Françoise · LILATE IA · Report</title><style>body{font-family:Arial,sans-serif;background:#f5faf7;color:#14201c;margin:0;padding:32px}.w{max-width:860px;margin:auto}.h{background:#173c31;color:#fff;border-radius:20px;padding:26px}.h span{color:#74ebc7}section{background:#fff;border:1px solid #d8e6df;border-radius:16px;padding:18px;margin-top:14px}p{margin:6px 0}</style></head><body><div class="w"><div class="h"><small>SPEAKEASYTISHA · LILATE IA</small><h1>Françoise · <span>Final exam preparation</span></h1><p>Independent training report — not an official LILATE or CEFR result.</p></div><section>${lines.slice(3).map(l => l ? `<p>${esc(l)}</p>` : '<br>').join('')}</section></div></body></html>`;
  download(html, 'Francoise-LILATE-Final-Prep-Report.html', 'text/html;charset=utf-8'); $('#reportMsg').textContent = 'Readable report downloaded — open it in any browser.';
});
const copy = async (t, ok) => { try { await navigator.clipboard.writeText(t); $('#reportMsg').textContent = ok; toast(ok); } catch { $('#reportMsg').textContent = 'Copy is not available in this browser — use a download button.'; } };
$('#copyReport').addEventListener('click', () => copy(reportLines().join('\n'), 'Results copied.'));
$('#copyTrack').addEventListener('click', () => copy(trackLine(), 'Fiche line copied — paste it into the spreadsheet row.'));

renderProfile();
updateAll();
window.addEventListener('beforeunload', save);
})();
