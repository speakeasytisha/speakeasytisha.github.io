/* =========================================================
   Mireille · LILATE IA · Exam Preparation · SpeakEasyTisha
   Independent training simulation — original content.
   Engine shared with the Marie-Christine & Françoise simulators.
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
const STORE = 'mireille_lilate_ia_prep_v1';
const defaults = () => ({
  profile: { sit: 'emploi', role: 'mediator', sector: 'culture', club: '', site: '', size: 'mid', team: 'no', contacts: 'visitors', years: 'many', past: 'social', touched: false },
  introLvl: 'a2', gq: {}, order: {}, runs: {}, tour: {}, setup: {}, methodOk: false, studio: {}, studioIdx: 0, studioLvl: 'a2',
  hunt: { first: {}, tried: {}, idx: 0 }, mem: { wins: 0, best: null },
  evalSkills: [0, 1, 2, 3, 4, 5], evalModes: [0, 1, 2, 3, 5, 6], evalLevel: 'En cours', evalNotes: '', evalUrl: 'https://speakeasytisha.github.io/Mireille/LILATE_Exam_Simulator/index.html',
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
  mediator: { label: 'Médiatrice culturelle – patrimoine / musée ★ recommended', short: 'Cultural mediator · heritage & museums', job: 'a cultural mediator', fr: 'médiatrice culturelle', verdict: 'best',
    why: 'It is exactly the job you are preparing for. The test will build its situations from that world — visitors, guided tours, workshops, exhibitions — so everything we practise in class becomes useful on exam day.',
    expect: ['A visitor or a family asks for information at the ticket desk', 'A teacher or a tour operator wants to book a group visit or a workshop', 'A message from the curator or the director to pass on to the guides or the visitors', 'A document to analyse — a programme, two offers, an artwork — then a recommendation'] },
  reception: { label: 'Chargée d’accueil et de billetterie – musée / site patrimonial', short: 'Visitor reception · museum or heritage site', job: 'a visitor reception officer', fr: 'chargée d’accueil et de billetterie', verdict: 'ok',
    why: 'Realistic, and the situations are often simpler: tickets, prices, opening hours, directions. But it shows less of your real project — guided tours, workshops and art.',
    expect: ['A visitor asks about prices and opening hours', 'A phone call about access or parking', 'A change of opening hours to pass on', 'A booking to note and confirm'] },
  guide: { label: 'Guide-conférencière', short: 'Tour guide (guide-conférencière)', job: 'a tour guide', fr: 'guide-conférencière', verdict: 'ok',
    why: 'Possible, but in France it is a regulated profession with a professional card. The test may expect longer historical presentations with harder vocabulary.',
    expect: ['You present a monument in detail', 'A tour operator negotiates a programme', 'You answer precise historical questions', 'You adapt a tour for a group'] },
  project: { label: 'Chargée de projets culturels', short: 'Cultural project officer', job: 'a cultural project officer', fr: 'chargée de projets culturels', verdict: 'ok',
    why: 'This title pushes the test towards partners, budgets, funding and planning — more emails and documents, with harder vocabulary. Choose it only if it is really your target.',
    expect: ['A partner calls about a project budget', 'You answer a call for projects', 'You plan an event with several partners', 'You compare funding offers'] },
  social: { label: 'Travailleuse sociale (ancien métier) — not recommended', short: 'Social worker (former job)', job: 'a social worker', fr: 'travailleuse sociale', verdict: 'no',
    why: 'This is your past, not your project. The test would build situations from the social sector — the world you are leaving — instead of museums and heritage sites.',
    expect: ['A beneficiary asks about their file', 'A meeting with a social services partner', 'Administrative procedures to explain', 'Social-sector reports to analyse'] }
};
const SECTORS = {
  culture: ['Culture & patrimoine · musées, monuments ★', 'a museum or a heritage site', 'un musée ou un site patrimonial'],
  tourism: ['Tourisme · sites et visites', 'the tourism sector', 'le tourisme'],
  social: ['Social / médico-social (not recommended)', 'the social sector', 'le secteur social']
};
const SIZES = { mid: '10 à 49 salariés ★ (a typical museum or château)', small: 'Moins de 10 salariés', big: '50 salariés et plus' };
const TEAMS = { no: 'Non ★', yes: 'Oui' };
const CONTACTS = {
  visitors: ['International visitors & tourists ★', 'international visitors and tourists', 'des visiteurs et des touristes étrangers'],
  groups: ['Groups: tour operators, teachers, schools', 'tour operators, teachers and school groups', 'des voyagistes, des enseignants et des groupes scolaires'],
  artists: ['Artists & cultural partners', 'artists and cultural partners', 'des artistes et des partenaires culturels']
};
const YEARS = { many: ['many years', 'de nombreuses années'], '10': ['ten years', 'dix ans'], '15': ['fifteen years', 'quinze ans'], '20': ['twenty years', 'vingt ans'], '25': ['twenty-five years', 'vingt-cinq ans'], '30': ['thirty years', 'trente ans'] };
const PAST = {
  social: ['Mention my experience in the social sector ★ (a real strength)', 'yes', ''],
  none: ['Don’t mention my former job', '', '']
};
function fillSelect(sel, obj, labelFn) { sel.innerHTML = ''; Object.entries(obj).forEach(([k, v]) => sel.add(new Option(labelFn(k, v), k))); }
fillSelect($('#roleSel'), ROLES, (k, v) => v.label);
fillSelect($('#sectorSel'), SECTORS, (k, v) => v[0]);
fillSelect($('#sizeSel'), SIZES, (k, v) => v);
fillSelect($('#teamSel'), TEAMS, (k, v) => v);
fillSelect($('#contactsSel'), CONTACTS, (k, v) => v[0]);
fillSelect($('#yearsSel'), YEARS, (k, v) => k === 'many' ? 'Many years' : k + ' years');
fillSelect($('#pastSel'), PAST, (k, v) => v[0]);
const P = () => state.profile;
const fixProfile = () => { const d = defaults().profile, p = P(); [['role', ROLES], ['sector', SECTORS], ['size', SIZES], ['team', TEAMS], ['contacts', CONTACTS], ['years', YEARS], ['past', PAST]].forEach(([k, o]) => { if (!o[p[k]]) p[k] = d[k]; }); };
fixProfile();
const orgName = () => P().club.trim();
function introText(lvl) {
  const p = P(), r = ROLES[p.role], y = YEARS[p.years][0], c = CONTACTS[p.contacts][1], s = SECTORS[p.sector][1], social = p.past === 'social';
  const org = orgName();
  if (lvl === 'b1') return `Hello, I’m Mireille. I studied modern literature at university, and I’ve always had a strong interest in art and cultural projects.${social ? ' However, my previous professional experience was in the social care sector.' : ''} I am currently making a career transition into ${s}. I would like to work as ${r.job}${org ? `, ideally at ${org}` : ''}. For this reason, I would like to improve my English and feel more confident when communicating with ${c}. I would like to be able to welcome visitors, lead guided tours, run workshops for children and adults, and explain artworks and monuments in a clear, accessible and engaging way.`;
  return `Hello, my name is Mireille. I studied modern literature at university.${social ? ` Then I worked in the social sector for ${y}, so I am used to working with the public.` : ''} Today, I am changing careers: I would like to work as ${r.job} in ${s}${org ? `, for example at ${org}` : ''}. I love art, history and heritage, and I like explaining things to people. In this job, I would welcome visitors, present the collections and organise guided tours and workshops. I would speak English with ${c}.`;
}
function introFr() {
  const p = P(), r = ROLES[p.role], social = p.past === 'social', org = orgName();
  return `Je m’appelle Mireille. J’ai étudié les lettres modernes.${social ? ` Ensuite, j’ai travaillé dans le secteur social pendant ${YEARS[p.years][1]} : j’ai l’habitude du public.` : ''} Aujourd’hui, je suis en reconversion : je souhaite devenir ${r.fr} dans ${SECTORS[p.sector][2]}${org ? `, par exemple à ${org}` : ''}. J’aime l’art, l’histoire et le patrimoine, et j’aime transmettre. J’accueillerais les visiteurs, je présenterais les collections et j’animerais des visites et des ateliers. Je parlerais anglais avec ${CONTACTS[p.contacts][2]}.`;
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
  const sitMsg = {
    emploi: '✓ If you are not working at the moment and are preparing your career change, this is your situation. LILATE then asks for the type of job you are aiming for → cultural mediator, culture & heritage sector.',
    poste: '⚠ Only if you have a paid job on exam day. The test then uses your CURRENT job — if it is not in culture, the situations will come from that sector. Check this with Tisha before the exam.',
    etudiant: '⚠ Only if you are officially a student. Check this with Tisha before the exam.',
    retraite: 'Not your case: this option makes the test ask for a former job.'
  };
  $('#situationMsg').textContent = sitMsg[p.sit];
  $('#situationMsg').className = 'tiny ' + (p.sit === 'emploi' ? 'ok-msg' : 'warn-msg');
  const warn = [];
  if (p.role === 'social') warn.push('You chose your former job. The test would then build social-sector situations — not the museum and heritage world you are preparing for.');
  if (p.sector === 'social') warn.push('Sector “Social” would also push the situations towards your former world. Choose “Culture & patrimoine”.');
  if (!p.club.trim()) warn.push('Organisation: if you don’t work for an organisation, LILATE lets you name one you would like to work for, or one that fits your career project — for example a museum or a château near you. Give its website if it has one.');
  $('#profileWarn').innerHTML = warn.map(w => `<p>⚠ ${esc(w)}</p>`).join('') || '<p>✓ Your set-up answers are consistent: a cultural mediation job, the culture & heritage sector, a target organisation and international visitors as English contacts.</p>';
  $('#profileWarn').className = 'notice ' + (p.role === 'social' || p.sector === 'social' ? 'warning' : 'neutral');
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
  ['🔐', 'Log in & start', 'Log in on app.lilate.org and click « Commencer le test ». A verification code arrives by email.', 'Have your email open on your phone — not in another tab once the test has started.'],
  ['🪪', 'Confirm your details', 'Check your name and personal information.', 'Your name must match your ID card exactly.'],
  ['📶', 'Starting level', 'You choose a starting level (« niveau de départ »).', 'Choose A2. Your initial assessment is A2.1+ overall (reading, listening and writing at A2), and your target is A2.2. B1 would start too hard; A1 would undersell you. · Choisissez A2 : votre bilan initial est A2.1+ (compréhension et écrit au niveau A2) et votre objectif est A2.2. B1 serait trop difficile dès le début ; A1 ne refléterait pas votre niveau.'],
  ['💼', 'Your professional activity', 'Your job and your sector. If you are looking for a job, you give the type of job you are aiming for. The test uses this to adapt every question.', '→ Step 1 of this page: “Médiatrice culturelle”, sector “Culture & patrimoine”.'],
  ['🏛️', 'Your organisation', 'Name and website of the organisation, its size, whether you manage a team, and the people you speak to most in English. If you don’t work for an organisation, you can give one you would like to work for, or one that fits your project.', '→ A museum or château you would like to work for, its website, “10 à 49 salariés”, “no” for a team, international visitors as English contacts.'],
  ['♿', 'Specific needs (optional)', 'You can declare a specific need if you have one.', 'Optional — skip it if it doesn’t apply.'],
  ['🖼️', 'Profile photo', 'You upload a photo. It appears on your certificate.', 'Prepare a clear, recent photo on a neutral background in advance.'],
  ['📱', 'Identity check', 'Click « Accepter et continuer », scan the QR code with your phone, photograph your ID (front and back) and take a selfie.', 'Have your ID card and your charged phone next to you.'],
  ['🎧', 'Technical test', 'Audio, then camera and microphone: the level bar must move when you speak.', 'Use a headset if possible. Close all other applications first.'],
  ['📋', 'Surveillance conditions', 'You tick the boxes to accept the rules: camera and microphone on, browser activity checked, no translator, notes or search engine.', 'Clear your desk. Stay alone in a quiet room.'],
  ['🎬', 'Interface video', 'A short video shows how texts, audio documents and recordings appear.', 'Watch it calmly — Step 2 of this page shows you the same zones.'],
  ['▶️', 'The test starts', 'About 30 to 45 minutes, four parts, in one sitting. Every question has its own timer; when it reaches zero, the next question appears automatically.', 'Read the instruction, check the timer, answer — never leave an answer empty.']
];
$('#setupList').innerHTML = SETUP.map((s, i) => `<li class="${state.setup[i] ? 'seen' : ''}" data-setup="${i}"><button type="button" class="setup-head"><span class="setup-n">${i + 1}</span><span class="setup-ic">${s[0]}</span><strong>${esc(s[1])}</strong><em>▾</em></button><div class="setup-body"><p>${esc(s[2])}</p><p class="setup-tip">💡 ${esc(s[3])}</p></div></li>`).join('');
$$('#setupList li').forEach(li => $('.setup-head', li).addEventListener('click', () => { li.classList.toggle('open'); li.classList.add('seen'); state.setup[li.dataset.setup] = true; save(); updateAll(); }));
$('#setupOpenAll').addEventListener('click', () => { $$('#setupList li').forEach(li => { li.classList.add('open', 'seen'); state.setup[li.dataset.setup] = true; }); save(); updateAll(); });

/* =========================================================
   INTERFACE TOUR + METHOD
   ========================================================= */
const TOUR = [
  ['① Test en cours', 'Elapsed time. The whole test takes about 30 to 45 minutes. Do not watch this clock — watch the task timer on the right.', 'Temps écoulé : le test dure environ 30 à 45 minutes. Regardez plutôt le minuteur de la question, à droite.'],
  ['② Progression', 'The four parts: Accueil et interaction · Recueil et transcription · Recueil et transmission · Recueil et exploitation. You always see where you are.', 'Les quatre parties. Vous voyez toujours où vous en êtes.'],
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
  what: 'You welcome a visitor — at the ticket desk, at the start of a tour or on the phone — present yourself and your role, find out what they need with simple questions, check that you understood, and propose a suitable visit or service.',
  whatFr: 'Vous accueillez un visiteur (à l’accueil, au début d’une visite ou au téléphone), vous vous présentez avec votre rôle, vous identifiez son besoin avec des questions simples, vous reformulez et vous proposez une visite ou un service adapté.',
  steps: [['WELCOME', 'Greet — “Good morning, welcome to the château!”'], ['PRESENT', 'Who you are and your role.'], ['IDENTIFY', 'Simple questions: how many, when, what kind of visit?'], ['REFORMULATE', '“So, if I understand correctly…”'], ['PROPOSE & CLOSE', 'A clear proposal + “Is that OK for you?”']],
  vocab: [
    { c: 'At the heritage site', icon: '🏰', items: [['the ticket desk', 'la billetterie, l’accueil', 'Tickets are on sale at the ticket desk.'], ['the opening hours', 'les horaires d’ouverture', 'The château is open from 10 a.m. to 6 p.m.'], ['a guided tour', 'une visite guidée', 'The next guided tour starts at half past two.'], ['an audio guide', 'un audioguide', 'Audio guides are available in English.'], ['the exhibition', 'l’exposition', 'The temporary exhibition is on the first floor.'], ['the gift shop · the cloakroom', 'la boutique · le vestiaire', 'You can leave your bag in the cloakroom.']] },
    { c: 'Your role', icon: '🎨', items: [['a cultural mediator', 'un(e) médiateur·rice culturel·le', 'I’m the cultural mediator: I organise the tours and the workshops.'], ['to welcome visitors', 'accueillir les visiteurs', 'I welcome visitors at the entrance.'], ['to lead a guided tour', 'conduire une visite guidée', 'I lead the guided tours in English.'], ['to run a workshop', 'animer un atelier', 'I run painting workshops for children.'], ['the curator', 'le / la conservateur·rice', 'The curator chooses the works for the exhibition.'], ['to be in charge of', 'être chargée de', 'I’m in charge of the school groups.']] },
    { c: 'Welcoming', icon: '👋', items: [['Welcome to…', 'Bienvenue à / au…', 'Welcome to the Château de la Roche!'], ['Please follow me.', 'Suivez-moi, s’il vous plaît.', 'Please follow me to the chapel.'], ['to have a look around', 'faire un petit tour', 'Feel free to have a look around the gardens.'], ['Mind the step.', 'Attention à la marche.', 'Mind the step as you go in.'], ['to look forward to + -ing', 'avoir hâte de', 'We look forward to welcoming your group.']] },
    { c: 'Visits & services', icon: '🎟️', items: [['a group booking', 'une réservation de groupe', 'Group bookings must be made two weeks in advance.'], ['a school workshop', 'un atelier scolaire', 'We offer school workshops for pupils aged 6 to 14.'], ['a reduced rate', 'un tarif réduit', 'There is a reduced rate for students and over-65s.'], ['free admission', 'l’entrée gratuite', 'Admission is free for children under 12.'], ['accessible by wheelchair', 'accessible en fauteuil roulant', 'The ground floor is accessible by wheelchair.'], ['the lift', 'l’ascenseur', 'There is a lift to the first floor.']] }
  ],
  phrases: [
    { f: '1 · Greet & welcome', items: [['Good morning, and welcome to the château!', 'Bonjour et bienvenue au château !'], ['Hello, Mireille speaking. How can I help you?', 'Bonjour, Mireille à l’appareil. Que puis-je faire pour vous ?'], ['Welcome, everyone. I hope you had a good journey.', 'Bienvenue à tous. J’espère que vous avez fait bon voyage.']] },
    { f: '2 · Present yourself & your role', items: [['I’m Mireille, the cultural mediator.', 'Je suis Mireille, la médiatrice culturelle.'], ['I’ll be your guide today.', 'Je serai votre guide aujourd’hui.'], ['I organise the guided tours and the workshops.', 'J’organise les visites guidées et les ateliers.']] },
    { f: '3 · Identify the need', items: [['What kind of visit would you like?', 'Quel type de visite souhaitez-vous ?'], ['How many people are there in your group?', 'Combien de personnes y a-t-il dans votre groupe ?'], ['When would you like to come?', 'Quand souhaitez-vous venir ?'], ['How old are the children?', 'Quel âge ont les enfants ?']] },
    { f: '4 · Clarify & reformulate', items: [['Sorry, could you repeat that, please?', 'Pardon, pourriez-vous répéter ?'], ['Could you spell your name, please?', 'Pourriez-vous épeler votre nom ?'], ['So, if I understand correctly, you’d like…', 'Donc, si je comprends bien, vous souhaitez…'], ['Just to check: that’s 25 pupils on Tuesday morning?', 'Pour vérifier : 25 élèves mardi matin ?']] },
    { f: '5 · Propose', items: [['I suggest a guided tour of the château and the gardens.', 'Je vous propose une visite guidée du château et des jardins.'], ['We have a painting workshop for children at 3 p.m.', 'Nous avons un atelier peinture pour les enfants à 15 h.'], ['Would you like an audio guide in English?', 'Voulez-vous un audioguide en anglais ?']] },
    { f: '6 · Close', items: [['Here is a map of the château.', 'Voici un plan du château.'], ['Enjoy your visit!', 'Bonne visite !'], ['I’ll send you the details by email.', 'Je vous envoie les détails par e-mail.'], ['Don’t hesitate to ask me if you have any questions.', 'N’hésitez pas à me poser vos questions.']] }
  ],
  grammar: { title: 'Asking questions — direct and indirect', intro: 'Direct question: (question word) + AUXILIARY + subject + verb. With “be”: no extra auxiliary. If who / what is the SUBJECT: no do / did. Indirect question (more polite): Could you tell me / Do you know + question word + subject + verb — normal order, no do.', introFr: 'Question directe : mot interrogatif + auxiliaire + sujet + verbe. Avec « be » : pas d’auxiliaire. Si who/what est sujet : pas de do. Question indirecte : Could you tell me + mot interrogatif + sujet + verbe (ordre normal, sans do).',
    table: [['QW + aux + subject + verb', 'What time does the tour start?'], ['be: verb before subject', 'How old is the chapel?'], ['subject question: no do', 'Who painted this portrait?'], ['indirect: normal order', 'Could you tell me where the toilets are?']],
    note: 'Typical mistakes: “Where the toilets are?” ✗ → “Where are the toilets?” ✓ · “What time the tour starts?” ✗ → “What time does the tour start?” ✓',
    quiz: [{ q: 'How many people ___ in your group?', o: ['are there', 'there are', 'do there'], h: 'Question with “there is / there are” → are there…?', e: 'How many people are there…?' },
      { q: 'What time ___ the guided tour start?', o: ['does', 'is', 'do'], h: '“the tour” = it → does + base verb.', e: 'What time does the tour start?' },
      { q: '___ you like an audio guide in English?', o: ['Would', 'Do', 'Are'], h: 'Polite offer: Would you like…?', e: 'Would you like…?' },
      { q: 'Who ___ this portrait?', o: ['painted', 'did paint', 'does painted'], h: 'Who is the subject → no “did”.', e: 'Who painted…?' },
      { q: 'Could you tell me where ___?', o: ['the exhibition is', 'is the exhibition', 'does the exhibition is'], h: 'Indirect question → normal order.', e: 'Could you tell me where the exhibition is?' },
      { q: 'When ___ the château built?', o: ['was', 'did', 'is'], h: 'Passive question about the past: When WAS it built?', e: 'When was the château built?' }] },
  order: [{ s: 'Would you like an audio guide in English?', fr: 'Voulez-vous un audioguide en anglais ?' }, { s: 'How many people are there in your group?', fr: 'Combien de personnes y a-t-il dans votre groupe ?' }, { s: 'The next guided tour starts at half past two.', fr: 'La prochaine visite guidée commence à 14 h 30.' }, { s: 'I’m the cultural mediator and I’ll be your guide today.', fr: 'Je suis la médiatrice culturelle et je serai votre guide aujourd’hui.' }],
  tasks: [
    { id: 'p1t1', part: 1, type: 'single', scen: 'SITUATION · TICKET DESK · SATURDAY MORNING', title: 'Welcome a visitor',
      context: 'You work at the Château de la Roche, an 18th-century château open to the public. An English-speaking visitor arrives at the ticket desk.',
      audio: 'Good morning! Is this where I buy tickets for the château? I’d like to visit, but I don’t speak French very well.', instruction: 'Choose the most appropriate response.',
      opts: ['Good morning, and welcome! Yes, this is the right place — and don’t worry, I speak English. Would you like a ticket for the château and the gardens?', 'Yes. Twelve euros.', 'You must speak French here.', 'The château is very old.'], ans: 0, time: 90,
      criteria: ['You greet and welcome the visitor warmly.', 'You answer the question.', 'You make the visitor feel comfortable and offer a service.'],
      hint: 'Look for three things: a greeting + an answer + a helpful offer.', answer: 'The first answer greets the visitor, reassures him about the language and offers a ticket. The others are rude, unhelpful or off-topic.' },
    { id: 'p1t2', part: 1, type: 'multi', scen: 'SITUATION · PHONE CALL', title: 'Ask the right questions',
      context: 'A teacher from an international school calls the château.', audio: 'Hello, my name is Emma Clarke. I teach at the International School in Nantes. I’d like to bring my class to the château for a visit, and maybe a workshop.',
      instruction: 'Choose the TWO questions that best help you identify her need. Select exactly two answers.',
      opts: ['How many pupils are there, and how old are they?', 'When would you like to come?', 'Why did you choose our château and not another one?', 'How much do you earn as a teacher?'], ans: [0, 1], time: 90,
      criteria: ['You ask for the practical information you need (numbers, ages, dates).', 'Your questions are relevant and polite.'],
      hint: 'To organise a school visit, what do you need to know first?', answer: 'The number and age of the pupils and the date are essential to choose a visit or a workshop. The other questions are not useful — or not polite.' },
    { id: 'p1t3', part: 1, type: 'single', scen: 'SITUATION · TICKET DESK', title: 'Reformulate a request',
      context: 'An American couple arrives at the ticket desk.', audio: 'Hello. We only have about an hour, and my husband can’t climb stairs. Is there a short visit we can do?',
      instruction: 'Choose the best reformulation to check that you have understood.',
      opts: ['So, if I understand correctly, you’d like a short visit of about one hour, without stairs — is that right?', 'So you want to see the whole château and the tower?', 'One hour is not enough. Come back tomorrow.', 'The stairs are very beautiful.'], ans: 0, time: 90,
      criteria: ['You reformulate the request accurately.', 'You check with a question.'],
      hint: 'A good reformulation repeats the key facts (how long + the problem) and ends with a check.', answer: 'The first answer repeats the key facts (about one hour, no stairs) and checks with “is that right?”. Then you can propose the ground floor and the gardens.' },
    { id: 'p1t4', part: 1, type: 'oral', scen: 'SITUATION · START OF A GUIDED TOUR', title: 'Welcome a group and introduce the visit',
      context: 'A group of 20 English-speaking tourists is waiting in the courtyard for your guided tour of the château.', instruction: 'Welcome the group, present yourself, say how long the tour is and what you will see, and give one practical rule. Speak for 45 to 60 seconds.', time: 150,
      criteria: ['You welcome the group and present yourself.', 'You give the length and the plan of the tour (first, then, finally).', 'You give a practical rule and invite questions.'],
      hint: 'Route: Welcome → I’m Mireille, your guide → The tour takes… → First… then… finally… → Photos without flash → Questions welcome.',
      models: { a2: 'Good morning, everyone, and welcome to the château! My name is Mireille and I’m your guide today. The tour takes about one hour. First, we will visit the Gothic chapel. Then we will see the main rooms and the painted ceilings. Finally, we will finish in the gardens. Photos are allowed, but without flash, please. Please follow me, and don’t hesitate to ask me questions!',
        b1: 'Good morning, everyone, and welcome to the Château de la Roche! My name is Mireille, and I’ll be your guide this morning. Our tour will last about an hour. We’ll start with the Gothic chapel, which dates back to the fifteenth century; then we’ll visit the main rooms, with their beautiful eighteenth-century painted ceilings, and we’ll finish in the formal gardens. You’re welcome to take photos, but without flash, please, to protect the paintings. If you have any questions at any time, please feel free to ask. Shall we begin?' } }
  ] },
/* ---------------- PART 2 ---------------- */
{ n: 2, fr: 'Recueil et transcription', en: 'Gather & transcribe', icon: '📝',
  what: 'You read a document or listen to a message — a booking, a programme, a timetable — find the key information and write it in another format: notes, a form or a short email.',
  whatFr: 'Vous lisez un document ou écoutez un message (réservation, programme, horaires), vous repérez l’essentiel et vous le reformulez autrement : notes, formulaire ou e-mail court.',
  steps: [['SKIM', 'What is it? Who is writing / speaking? Why?'], ['KEY FACTS', 'WHO · WHAT · WHEN · HOW MANY · HOW MUCH'], ['NOTE', 'Keywords only — numbers and names exactly.'], ['REFORMULATE', 'Your words, in the new format.'], ['CHECK', 'Dates, times, numbers, spelling.']],
  vocab: [
    { c: 'Bookings & groups', icon: '📅', items: [['a booking', 'une réservation', 'I’d like to make a booking for a group.'], ['a tour operator', 'un voyagiste, un tour-opérateur', 'The tour operator sends us twenty groups a year.'], ['a group leader', 'un(e) accompagnateur·rice', 'The group leader will pay at the ticket desk.'], ['to confirm · to cancel', 'confirmer · annuler', 'Could you confirm the booking by Friday?'], ['per person', 'par personne', 'The tour costs €9 per person.'], ['a deposit', 'un acompte', 'We ask for a 30% deposit.']] },
    { c: 'Dates, times & centuries', icon: '🕰️', items: [['in the 18th century', 'au XVIIIe siècle', 'The château was built in the eighteenth century.'], ['in the early / late 16th century', 'au début / à la fin du XVIe siècle', 'The windows were made in the early sixteenth century.'], ['an 18th-century château', 'un château du XVIIIe siècle', 'It is a beautiful eighteenth-century château.'], ['the 1780s', 'les années 1780', 'The gardens were designed in the 1780s.'], ['at half past ten', 'à 10 h 30', 'The group will arrive at half past ten.'], ['on Tuesday 14 April', 'le mardi 14 avril', 'The visit is on Tuesday the fourteenth of April.']] },
    { c: 'Messages & emails', icon: '✉️', items: [['a voicemail', 'un message vocal', 'There is a voicemail from a tour operator.'], ['to leave a message', 'laisser un message', 'She left a message this morning.'], ['an attachment', 'une pièce jointe', 'The programme is in the attachment.'], ['Please find attached…', 'Veuillez trouver ci-joint…', 'Please find attached our price list.'], ['to get back to someone', 'revenir vers quelqu’un', 'I’ll get back to you tomorrow.'], ['Kind regards,', 'Bien cordialement,', 'Kind regards, Mireille']] }
  ],
  phrases: [
    { f: '1 · Locate the information', items: [['According to the message, …', 'D’après le message, …'], ['The timetable says that…', 'Les horaires indiquent que…'], ['In the email, I can see that…', 'Dans l’e-mail, je vois que…']] },
    { f: '2 · Report a message', items: [['Mrs Jenkins called about a group visit.', 'Mme Jenkins a appelé au sujet d’une visite de groupe.'], ['She said that there were 34 people in the group.', 'Elle a dit qu’il y avait 34 personnes dans le groupe.'], ['She asked us to confirm by Friday.', 'Elle nous a demandé de confirmer d’ici vendredi.']] },
    { f: '3 · Start an email', items: [['Dear Mrs Jenkins,', 'Chère Madame Jenkins,'], ['Thank you for your message.', 'Merci pour votre message.'], ['I am writing to confirm your booking.', 'Je vous écris pour confirmer votre réservation.']] },
    { f: '4 · Ask, attach, close', items: [['Please find attached the programme.', 'Veuillez trouver ci-joint le programme.'], ['Could you confirm the number of people, please?', 'Pourriez-vous confirmer le nombre de personnes ?'], ['I look forward to welcoming your group.', 'Au plaisir d’accueillir votre groupe.'], ['Kind regards, Mireille', 'Bien cordialement, Mireille']] }
  ],
  grammar: { title: 'Dates, times & centuries: at · on · in + ordinal numbers', intro: 'AT + a time (at 10:30, at noon). ON + a day or a date (on Tuesday, on 14 April). IN + a month, a year, a season or a century (in April, in 1789, in the summer, in the 18th century). Centuries: THE + ordinal number (the eighteenth century = the 18th century). Before a noun, add hyphens: an 18th-century château.', introFr: 'AT + heure. ON + jour ou date. IN + mois, année, saison, siècle. Les siècles : THE + nombre ordinal (the 18th century). Devant un nom : traits d’union (an 18th-century château).',
    table: [['at + a time', 'The tour starts at half past ten.'], ['on + a day / a date', 'We are closed on Mondays.'], ['in + month / year / century', 'It was built in the 18th century.'], ['the + ordinal · hyphens before a noun', 'the 15th century · a 15th-century fresco']],
    note: 'From your homework: “painted in fifteenth century” ✗ → “painted in THE fifteenth century” ✓ · Careful: XVIIIe = the 18th century = the 1700s (not “the 1800s”).',
    quiz: [{ q: 'The guided tour starts ___ half past two.', o: ['at', 'on', 'in'], h: 'A time → at.', e: 'at half past two' },
      { q: 'The museum is closed ___ Mondays.', o: ['on', 'in', 'at'], h: 'A day → on.', e: 'on Mondays' },
      { q: 'The chapel was built ___ the 15th century.', o: ['in', 'on', 'at'], h: 'A century → in.', e: 'in the 15th century' },
      { q: 'XVIIIe siècle = the ___ century.', o: ['eighteenth', 'eightieth', 'eight'], h: 'Ordinal number: eight → eighth, eighteen → eighteenth.', e: 'the eighteenth century' },
      { q: 'It is a beautiful ___ fresco.', o: ['16th-century', '16th century', '16th-centuries'], h: 'Before a noun = adjective → hyphen, no -s.', e: 'a 16th-century fresco' },
      { q: '1789 is in the ___ century.', o: ['eighteenth', 'seventeenth', 'nineteenth'], h: 'The years 1701–1800 = the 18th century.', e: 'the eighteenth century' }] },
  order: [{ s: 'The château was built in the eighteenth century.', fr: 'Le château a été construit au XVIIIe siècle.' }, { s: 'The guided tour starts at half past ten.', fr: 'La visite guidée commence à 10 h 30.' }, { s: 'Please find attached the programme of the visit.', fr: 'Veuillez trouver ci-joint le programme de la visite.' }],
  tasks: (() => {
    const audio = 'Hello, this is Karen Jenkins from Heritage Tours in London. I’m calling about a group visit to the château. We are a group of thirty-four people, and we would like to come on Tuesday the fourteenth of April. We will arrive at half past ten. We would like a guided tour in English, of about an hour and a half, and then lunch at the château restaurant, if possible. Could you send me the price per person and confirm by Friday? My number is oh seven seven, four five two, nine one eight, three six. Thank you!';
    const tours = `<p><em>From: Claire Petit, Bookings · Subject: Guided tours in English — Tuesday 14 April</em><br><em>“Hi Mireille, here are the English tours for Tuesday 14 April. The restaurant opens at 12:30.”</em></p>
<table><tr><th>Tour</th><th>Day</th><th>Time</th><th>Max. group</th><th>Status</th></tr>
<tr><td>A</td><td>Tuesday 14 April</td><td>10:30 – 12:00</td><td>25 people</td><td>Available</td></tr>
<tr><td>B</td><td>Tuesday 14 April</td><td>11:00 – 12:30</td><td>40 people</td><td>Available</td></tr>
<tr><td>C</td><td>Wednesday 15 April</td><td>10:30 – 12:00</td><td>40 people</td><td>Available</td></tr>
<tr><td>D</td><td>Tuesday 14 April</td><td>14:00 – 15:30</td><td>40 people</td><td class="full">Booked · school group</td></tr></table>`;
    return [
      { id: 'p2t1', part: 2, type: 'multi', scen: 'SITUATION · VOICEMAIL FROM A TOUR OPERATOR', title: 'Catch the key information', context: 'You arrive at the château. There is a voicemail at the ticket desk.', audio, instruction: 'Select the TWO statements that are true. Select exactly two answers.',
        opts: ['The group has 34 people.', 'They want a guided tour in English.', 'They will arrive at 10 o’clock.', 'The visit is on Thursday 14 April.'], ans: [0, 1], time: 120,
        criteria: ['You identify the size of the group.', 'You identify the type of visit.'], hint: 'Listen for: how many people, which day, what time, which language.', answer: 'There are 34 people and they want a guided tour in English. They arrive at HALF PAST TEN, on TUESDAY 14 April.' },
      { id: 'p2t2', part: 2, type: 'form', formHead: '📝 BOOKING REQUEST — GROUP VISIT', scen: 'SITUATION · TAKE NOTES', title: 'Complete the booking form', context: 'Claire, the bookings manager, needs this information. Take notes from the voicemail.', audio, audioLabel: 'Replay Mrs Jenkins’s message', instruction: 'Complete the form with keywords — not full sentences.', time: 210,
        fields: [{ l: 'Caller', a: ['jenkins', 'heritage tours'], m: 'Karen Jenkins — Heritage Tours (London)' }, { l: 'Group size', a: ['34', 'thirty'], m: '34 people' }, { l: 'Date', a: ['14', 'april', 'tuesday'], m: 'Tuesday 14 April' }, { l: 'Arrival time', a: ['10:30', '10.30', '10h30', 'half past ten'], m: '10:30' }, { l: 'Request', a: ['guided', 'tour', 'english'], m: 'Guided tour in English (1 h 30) + lunch at the restaurant' }, { l: 'Deadline', a: ['friday'], m: 'Send price per person + confirm by Friday' }],
        criteria: ['You note the group, the date and the time.', 'You note the request and the deadline.', 'Names and numbers are exact.'], hint: 'Listen once for the general idea, a second time for the details. Write keywords: “34 people”, “Tue 14 April”.', answer: 'Karen Jenkins (Heritage Tours, London) · 34 people · Tuesday 14 April · arrival 10:30 · guided tour in English, 1 h 30, + lunch · price and confirmation by Friday.' },
      { id: 'p2t3', part: 2, type: 'write', scen: 'SITUATION · MESSAGE TO A COLLEAGUE', title: 'Pass on the booking request', context: 'Write to Claire, the bookings manager, to report Mrs Jenkins’s message.', audio, audioLabel: 'Replay Mrs Jenkins’s message', instruction: 'Write a short message (4–5 sentences): who called, the group, the date and time, what they want, and the deadline.', time: 270,
        keywords: [['jenkins', 'heritage tours'], ['34', 'thirty-four', 'thirty four'], ['14', 'april', 'tuesday'], ['10:30', '10.30', 'half past ten', '10h30'], ['english', 'guided'], ['friday']], kwLabels: ['who called', 'the group size (34)', 'the date (Tuesday 14 April)', 'the arrival time (10:30)', 'the guided tour in English', 'the deadline (Friday)'], threshold: 5,
        criteria: ['Your message contains all the key information.', 'You report the message correctly (she said… she asked us to…).', 'Your message is clear and well organised.'], hint: 'Hi Claire, → Karen Jenkins from Heritage Tours called… → They are… people → They would like… → She asked us to… by Friday → Thanks, Mireille',
        models: { a2: 'Hi Claire, Karen Jenkins from Heritage Tours called this morning. She has a group of 34 people. They would like to come on Tuesday 14 April and they will arrive at 10:30. They want a guided tour in English of 1 h 30 and lunch at the restaurant. She asked us to send the price per person and to confirm by Friday. Thanks, Mireille',
          b1: 'Hi Claire, just to let you know that Karen Jenkins from Heritage Tours in London called this morning about a group visit. She said they were a group of 34 people and would like to come on Tuesday 14 April, arriving at 10:30. They’d like a guided tour in English of about an hour and a half, followed by lunch at the château restaurant if possible. She asked us to send her the price per person and to confirm by Friday. Could you check the availability of the tours? Thanks, Mireille' } },
      { id: 'p2t4', part: 2, type: 'single', scen: 'SITUATION · EMAIL FROM THE BOOKINGS MANAGER', title: 'Find the right tour for the group', context: 'Mrs Jenkins’s group (34 people) arrives on Tuesday 14 April at 10:30. They want a 1 h 30 tour in English, then lunch at the restaurant. Claire sends you the tours.', doc: tours,
        instruction: 'Which tour can you offer Mrs Jenkins?', opts: ['Tour A', 'Tour B', 'Tour C', 'Tour D'], ans: 1, time: 120,
        criteria: ['You check every condition: day · time after arrival · group size · before lunch.', 'You choose the only suitable tour.'], hint: 'Four conditions: Tuesday + after 10:30 + 34 people + finishes before lunch.', answer: 'Tour B: Tuesday 14 April, 11:00–12:30, up to 40 people, and it ends when the restaurant opens. A is too small (25 max), C is on Wednesday, D is booked (and in the afternoon).' }
    ];
  })() },
/* ---------------- PART 3 ---------------- */
{ n: 3, fr: 'Recueil et transmission', en: 'Gather & pass on', icon: '📢',
  what: 'You receive information — often a change, a rule or a procedure — and pass it on clearly to other people (guides, colleagues, visitors, a group leader), in the right order, with the key facts, and you check that they understood.',
  whatFr: 'Vous recevez une information (souvent un changement, une règle ou une procédure) et vous la transmettez clairement (aux guides, collègues, visiteurs), dans l’ordre, avec les faits essentiels, puis vous vérifiez la compréhension.',
  steps: [['SOURCE', '“I’ve just had a message from the curator…”'], ['WHAT CHANGES', 'What, from when, where.'], ['WHAT TO DO', 'Instructions in order: first, then, finally.'], ['WHY', 'The reason in a few words.'], ['CHECK', '“Is that clear? Any questions?”']],
  vocab: [
    { c: 'Restoration & works', icon: '🛠️', items: [['to be closed for restoration', 'être fermé pour restauration', 'The chapel is closed for restoration.'], ['to restore · the restoration', 'restaurer · la restauration', 'The windows are being restored.'], ['the stained-glass windows', 'les vitraux', 'The stained-glass windows were made in the early 16th century.'], ['scaffolding', 'un échafaudage', 'There is scaffolding in the nave.'], ['to reopen', 'rouvrir', 'The chapel will reopen on 23 March.'], ['temporarily', 'temporairement', 'The tower is temporarily closed.']] },
    { c: 'Rules for visitors', icon: '📋', items: [['allowed · not allowed', 'autorisé · interdit', 'Photos are allowed, but not with flash.'], ['without flash', 'sans flash', 'Please take photos without flash.'], ['Please don’t touch.', 'Merci de ne pas toucher.', 'Please don’t touch the tapestries.'], ['must · mustn’t', 'devoir · ne pas avoir le droit', 'Visitors mustn’t enter the chapel.'], ['don’t have to', 'ne pas être obligé de', 'You don’t have to book for the gardens.'], ['to leave a bag in the cloakroom', 'déposer un sac au vestiaire', 'Large bags must be left in the cloakroom.']] },
    { c: 'Passing on', icon: '📨', items: [['to let someone know', 'prévenir quelqu’un', 'Could you let the guides know?'], ['to remind someone to', 'rappeler à quelqu’un de', 'Please remind visitors to switch off the flash.'], ['instead of', 'au lieu de', 'The tour starts in the courtyard instead of the chapel.'], ['from … to …', 'du … au …', 'from Monday 2 to Friday 20 March'], ['until further notice', 'jusqu’à nouvel ordre', 'The tower is closed until further notice.'], ['Is that clear?', 'C’est clair ?', 'Is that clear for everyone?']] }
  ],
  phrases: [
    { f: '1 · Introduce the source', items: [['I’ve just had a message from the curator.', 'Je viens d’avoir un message de la conservatrice.'], ['The director asked me to tell you that…', 'Le directeur m’a demandé de vous dire que…'], ['There is some news about the chapel.', 'Il y a du nouveau concernant la chapelle.']] },
    { f: '2 · Explain the change', items: [['The chapel will be closed from 2 to 20 March.', 'La chapelle sera fermée du 2 au 20 mars.'], ['The stained-glass windows are being restored.', 'Les vitraux sont en cours de restauration.'], ['The tours will start in the courtyard instead.', 'Les visites commenceront dans la cour à la place.']] },
    { f: '3 · Instructions in order', items: [['First, start the tour in the courtyard.', 'D’abord, commencez la visite dans la cour.'], ['Then, show the visitors the main rooms.', 'Ensuite, montrez les salles principales.'], ['Finally, finish with the small exhibition in the old kitchen.', 'Enfin, terminez par la petite exposition dans l’ancienne cuisine.']] },
    { f: '4 · Rules', items: [['Visitors mustn’t enter the chapel.', 'Les visiteurs n’ont pas le droit d’entrer dans la chapelle.'], ['You don’t have to cancel the tours.', 'Vous n’êtes pas obligés d’annuler les visites.'], ['Photos are allowed, but without flash.', 'Les photos sont autorisées, mais sans flash.']] },
    { f: '5 · Explain why', items: [['…because the windows are being restored.', '…car les vitraux sont en restauration.'], ['…to protect the paintings.', '…pour protéger les peintures.'], ['…for safety reasons.', '…pour des raisons de sécurité.']] },
    { f: '6 · Check', items: [['Is that clear for everyone?', 'Est-ce clair pour tout le monde ?'], ['Do you have any questions?', 'Avez-vous des questions ?'], ['Could you update the sign at the ticket desk?', 'Pourriez-vous mettre à jour l’affiche à l’accueil ?']] }
  ],
  grammar: { title: 'The passive for heritage + must · mustn’t · don’t have to', intro: 'In museums we talk about the object, not the person → BE + past participle. A finished date → was / were + participle (It was built in 1760). In progress now → is / are being + participle (The windows are being restored). Future → will be + participle (The chapel will be closed). Obligation: must = necessary · mustn’t = forbidden · don’t have to = not necessary.', introFr: 'Au musée, l’objet est le sujet : BE + participe passé. Date terminée → was/were + participe. En cours → is/are being + participe. Futur → will be + participe. must = obligation, mustn’t = interdiction, don’t have to = pas obligatoire.',
    table: [['was / were + participle (finished date)', 'The chapel was built in the 15th century.'], ['is / are being + participle (now)', 'The windows are being restored.'], ['will be + participle (future)', 'The chapel will be closed from 2 March.'], ['mustn’t ≠ don’t have to', 'Visitors mustn’t touch. · You don’t have to book.']],
    note: 'From your homework: “This monument has been restored in the late 19th century” ✗ → “was restored” ✓ (a finished date = past simple) · “These windows have been made in…” ✗ → “were made” ✓',
    quiz: [{ q: 'The château ___ built in 1760.', o: ['was', 'has been', 'is'], h: 'A finished date → past simple passive.', e: 'was built in 1760' },
      { q: 'The stained-glass windows ___ restored at the moment.', o: ['are being', 'were', 'have'], h: '“at the moment” → in progress: are being + participle.', e: 'are being restored' },
      { q: 'The chapel ___ closed from 2 to 20 March.', o: ['will be', 'will', 'is being'], h: 'Future passive: will be + participle.', e: 'will be closed' },
      { q: 'Visitors ___ touch the tapestries — it’s forbidden.', o: ['mustn’t', 'don’t have to', 'must'], h: 'Forbidden → mustn’t.', e: 'mustn’t touch' },
      { q: 'You ___ book for the gardens — just come in.', o: ['don’t have to', 'mustn’t', 'must'], h: 'Not necessary → don’t have to.', e: 'don’t have to book' },
      { q: 'This portrait ___ by an unknown artist.', o: ['was painted', 'painted', 'has painted'], h: 'The portrait doesn’t paint — it IS painted (passive).', e: 'was painted by…' }] },
  order: [{ s: 'The stained-glass windows are being restored.', fr: 'Les vitraux sont en cours de restauration.' }, { s: 'Visitors mustn’t take photos with flash.', fr: 'Les visiteurs ne doivent pas prendre de photos avec flash.' }, { s: 'The chapel will be closed until the end of March.', fr: 'La chapelle sera fermée jusqu’à fin mars.' }],
  tasks: (() => {
    const curator = 'Hello Mireille, it’s Sophie Martin, the curator. Some news for the team: the Gothic chapel will be closed to visitors from Monday the second to Friday the twentieth of March, because the stained-glass windows are being restored. During that time, the guided tours will start in the courtyard instead of the chapel, and they will be thirty minutes shorter — so one hour instead of an hour and a half. Visitors can see a small exhibition about the restoration in the old kitchen. Please tell the guides and update the information at the ticket desk. Thanks!';
    return [
      { id: 'p3t1', part: 3, type: 'multi', scen: 'SITUATION · MESSAGE FROM THE CURATOR', title: 'Understand the change', context: 'The curator leaves you a voice message.', audio: curator, instruction: 'Select the TWO correct pieces of information. Select exactly two answers.',
        opts: ['The chapel will be closed from 2 to 20 March.', 'The guided tours will start in the courtyard.', 'The guided tours will be longer.', 'The small exhibition is in the chapel.'], ans: [0, 1], time: 120,
        criteria: ['You identify the closure and its dates.', 'You identify what changes for the tours.'], hint: 'Listen for: what closes, when, where the tours start, how long they are.', answer: 'The chapel closes from 2 to 20 March and the tours start in the courtyard. The tours are SHORTER (one hour), and the exhibition is in the OLD KITCHEN.' },
      { id: 'p3t2', part: 3, type: 'single', scen: 'SITUATION · A GUIDE ASKS YOU', title: 'Correct a misunderstanding', context: 'Thomas, one of the guides, comes to the ticket desk.', audio: 'Hi Mireille. I heard that the chapel is closing in March. So we must cancel all the guided tours, right?', instruction: 'Choose the best reply.',
        opts: ['Actually, no — we don’t have to cancel them. The tours will start in the courtyard instead, and they will last one hour instead of an hour and a half.', 'Yes, that’s right. There are no tours in March.', 'You mustn’t do any tours. It’s forbidden.', 'I don’t know. Ask Sophie.'], ans: 0, time: 90,
        criteria: ['You correct the information politely.', 'You use the right modal (don’t have to).', 'You give the key facts.'], hint: 'Correct + give the exact information. Is cancelling forbidden, or just not necessary?', answer: 'The first reply corrects him with “don’t have to” (not necessary) and gives the facts. Tours are not cancelled, and “I don’t know” doesn’t help.' },
      { id: 'p3t3', part: 3, type: 'oral', scen: 'SITUATION · GUIDES’ MEETING', title: 'Pass on the curator’s message', context: 'You are in a short meeting with the guides. You have the curator’s message in your notes.', audio: curator, audioLabel: 'Replay the curator’s message', instruction: 'Pass on the information to the guides in 4 to 6 sentences: the closure, the dates, the reason, what changes for the tours. Check that they have understood.', time: 150,
        criteria: ['You say where the information comes from.', 'You give the closure, the dates and the reason.', 'You explain the new tour plan and check understanding.'], hint: 'I’ve just had a message from Sophie → the chapel will be closed from… to… → because the windows are being restored → the tours will start in the courtyard → one hour → exhibition in the old kitchen → Is that clear?',
        models: { a2: 'I have a message from Sophie, the curator. The Gothic chapel will be closed from the 2nd to the 20th of March, because the stained-glass windows are being restored. During that time, the tours will start in the courtyard. They will be shorter: one hour, not an hour and a half. Visitors can see a small exhibition about the restoration in the old kitchen. Is that clear for everyone?',
          b1: 'I’ve just had a message from Sophie, our curator. The Gothic chapel will be closed to visitors from Monday 2nd to Friday 20th March, while the stained-glass windows are being restored. So we don’t have to cancel our tours, but we’ll need to change them: they’ll start in the courtyard instead of the chapel, and they’ll last one hour instead of an hour and a half. At the end, you can take your groups to the small exhibition about the restoration in the old kitchen — visitors usually love seeing how restorers work. Is that clear for everyone? Any questions?' } },
      { id: 'p3t4', part: 3, type: 'write', scen: 'SITUATION · INFORMATION FOR VISITORS', title: 'Write a notice for the château’s website', context: 'You must inform English-speaking visitors about the change.', audio: curator, audioLabel: 'Replay the curator’s message', instruction: 'Write a short notice for the website (3–5 sentences) with the dates, the reason and what changes for visitors.', time: 240,
        keywords: [['chapel'], ['2', '20', 'march'], ['restor', 'window', 'stained'], ['courtyard'], ['one hour', '1 hour', 'shorter', '60'], ['kitchen', 'exhibition']], kwLabels: ['the chapel', 'the dates (2–20 March)', 'the reason (restoration)', 'the new start (courtyard)', 'the shorter tour (one hour)', 'the exhibition in the old kitchen'], threshold: 4,
        criteria: ['You give the dates and the reason.', 'You explain what changes for visitors.', 'Your notice is polite and clear.'], hint: 'Please note that… → will be closed from… to… → because… → During that time, guided tours… → You can also visit…',
        models: { a2: 'Please note: the Gothic chapel will be closed from 2 to 20 March, because the stained-glass windows are being restored. During that time, guided tours will start in the courtyard and they will last one hour. You can also visit a small exhibition about the restoration in the old kitchen. We are sorry for the inconvenience.',
          b1: 'Please note that the Gothic chapel will be closed to visitors from Monday 2 to Friday 20 March while its stained-glass windows are being restored. During this period, guided tours will start in the courtyard and will last one hour instead of an hour and a half. We also invite you to discover a small exhibition about the restoration work in the old kitchen. We apologise for any inconvenience and look forward to welcoming you.' } }
    ];
  })() },
/* ---------------- PART 4 ---------------- */
{ n: 4, fr: 'Recueil et exploitation', en: 'Gather & use (analyse & argue)', icon: '💡',
  what: 'You analyse a document, an audio or a video — a programme, two offers, an artwork — select what matters for your site and your visitors, and make a clear, argued point: a recommendation, a proposal or a description.',
  whatFr: 'Vous analysez un document, un audio ou une vidéo (programme, offres, œuvre), vous sélectionnez ce qui compte pour votre site et vos visiteurs, et vous construisez un propos argumenté : recommandation, proposition ou description.',
  steps: [['UNDERSTAND', 'The main idea of the document.'], ['SELECT', '2–3 facts that matter for YOUR visitors.'], ['POSITION', 'Recommend or propose clearly.'], ['ARGUE', 'because + a fact + a consequence.'], ['NUANCE & CONCLUDE', '“However… So I recommend…”']],
  vocab: [
    { c: 'Art movements', icon: '🎨', items: [['the Middle Ages · medieval art', 'le Moyen Âge · l’art médiéval', 'This church was built in the Middle Ages.'], ['Romanesque art', 'l’art roman (⚠ not “Roman art” = l’art romain)', 'Romanesque churches have round arches.'], ['Gothic art', 'l’art gothique', 'Gothic churches have pointed arches and big windows.'], ['the Renaissance', 'la Renaissance', 'This sculpture is representative of the Renaissance.'], ['the Baroque · Baroque art', 'le baroque', 'Baroque art is characterised by its rich decoration.'], ['Impressionism · the Impressionists', 'l’impressionnisme · les impressionnistes', 'The Impressionists wanted to capture natural light.'], ['the decorative arts', 'les arts décoratifs', 'The museum has a collection of decorative arts.']] },
    { c: 'Describing an artwork', icon: '🖼️', items: [['in the foreground · in the background', 'au premier plan · à l’arrière-plan', 'In the foreground, there is a small boat.'], ['on the left · on the right', 'à gauche · à droite', 'On the right, we can see a church.'], ['bright · soft colours', 'des couleurs vives · douces', 'The colours are bright and joyful.'], ['the light', 'la lumière', 'Look at the light on the water.'], ['oil on canvas', 'huile sur toile', 'It is an oil painting on canvas.'], ['it depicts / it shows', 'il représente', 'The painting depicts a river at dawn.']] },
    { c: 'Comparing & recommending', icon: '🗣️', items: [['cheaper · more expensive', 'moins cher · plus cher', 'Workshop A is cheaper than workshop B.'], ['more suitable for', 'plus adapté à', 'It is more suitable for young children.'], ['the best option', 'la meilleure option', 'This is the best option for the class.'], ['an advantage · a drawback', 'un avantage · un inconvénient', 'The main drawback is the price.'], ['I recommend + -ing', 'je recommande de', 'I recommend booking the morning workshop.'], ['because · so · however', 'parce que · donc · cependant', 'It’s outdoors; however, there is a room if it rains.']] }
  ],
  phrases: [
    { f: '1 · Introduce the document', items: [['This document presents two workshops for school groups.', 'Ce document présente deux ateliers pour les groupes scolaires.'], ['This painting is an Impressionist landscape from the 1870s.', 'Ce tableau est un paysage impressionniste des années 1870.'], ['According to the document, …', 'D’après le document, …']] },
    { f: '2 · Describe an artwork', items: [['In the foreground, we can see…', 'Au premier plan, on voit…'], ['In the background, there is…', 'À l’arrière-plan, il y a…'], ['The colours are bright and the light is soft.', 'Les couleurs sont vives et la lumière est douce.'], ['It is typical of Impressionism.', 'C’est typique de l’impressionnisme.']] },
    { f: '3 · Recommend', items: [['I recommend the painting workshop.', 'Je recommande l’atelier peinture.'], ['I think we should choose…', 'Je pense que nous devrions choisir…'], ['The best option for the pupils is…', 'La meilleure option pour les élèves est…']] },
    { f: '4 · Argue', items: [['…because it is shorter and cheaper.', '…parce qu’il est plus court et moins cher.'], ['The main advantage is that…', 'Le principal avantage est que…'], ['It is more suitable for young children.', 'C’est plus adapté aux jeunes enfants.']] },
    { f: '5 · Nuance & conclude', items: [['However, it depends on the weather.', 'Cependant, cela dépend de la météo.'], ['So I recommend booking it now.', 'Je recommande donc de le réserver maintenant.'], ['What do you think?', 'Qu’en pensez-vous ?']] }
  ],
  grammar: { title: 'Comparing & recommending: comparatives, superlatives, should', intro: 'Short adjectives: -er / the -est (cheaper, the cheapest). Long adjectives: more / the most (more interesting, the most popular). Irregular: good → better → the best · bad → worse → the worst. To recommend: I recommend + -ing · I think we should + verb (no “to”). To give a reason: because + subject + verb.', introFr: 'Adjectifs courts : -er / the -est. Adjectifs longs : more / the most. Irréguliers : good → better → the best. Recommander : I recommend + -ing, we should + verbe (sans to). Justifier : because + sujet + verbe.',
    table: [['short: -er / the -est', 'Workshop A is cheaper. It’s the cheapest option.'], ['long: more / the most', 'Workshop B is more expensive.'], ['good → better → the best', 'This is the best option for the pupils.'], ['should + verb · recommend + -ing', 'We should choose A. · I recommend choosing A.']],
    note: '“more cheap” ✗ → “cheaper” ✓ · “I recommend to choose” ✗ → “I recommend choosing” ✓ · “We should to book” ✗ → “We should book” ✓',
    quiz: [{ q: 'Workshop A is ___ than workshop B.', o: ['cheaper', 'more cheap', 'cheapest'], h: 'Short adjective → -er + than.', e: 'cheaper than' },
      { q: 'This is ___ painting in the museum.', o: ['the most famous', 'the more famous', 'most famous'], h: 'Superlative of a long adjective: the most…', e: 'the most famous' },
      { q: 'The Rococo style is ___ than the Baroque.', o: ['lighter', 'more light', 'lightest'], h: 'light = short adjective → lighter.', e: 'lighter than' },
      { q: 'I think we ___ choose the morning workshop.', o: ['should', 'should to', 'must to'], h: 'Modal + base verb, no “to”.', e: 'should choose' },
      { q: 'I recommend ___ the garden tour.', o: ['booking', 'to book', 'book'], h: 'recommend + -ing', e: 'recommend booking' },
      { q: 'For young children, a short activity is ___.', o: ['better', 'more good', 'best'], h: 'good → better (comparative).', e: 'better' }] },
  order: [{ s: 'I recommend the painting workshop because it is shorter.', fr: 'Je recommande l’atelier peinture parce qu’il est plus court.' }, { s: 'In the foreground, we can see a small boat.', fr: 'Au premier plan, on voit un petit bateau.' }, { s: 'This is the most popular tour for families.', fr: 'C’est la visite la plus populaire auprès des familles.' }],
  tasks: (() => {
    const doc = `<p><strong>CHÂTEAU DE LA ROCHE · SCHOOL WORKSHOPS · SPRING</strong></p>
<table><tr><th></th><th>A · “Little Impressionists”</th><th>B · “Gothic Detectives”</th></tr>
<tr><td>Activity</td><td>Painting outdoors in the gardens, like the Impressionists</td><td>Treasure hunt in the Gothic chapel and the château</td></tr>
<tr><td>Age</td><td>6 – 11</td><td>8 – 14</td></tr>
<tr><td>Length</td><td>1 h 30</td><td>2 h</td></tr>
<tr><td>Price</td><td>€6 per pupil</td><td>€8 per pupil</td></tr>
<tr><td>Max. group</td><td>30 pupils</td><td>25 pupils</td></tr>
<tr><td>Note</td><td>If it rains: indoor art room</td><td class="full">Not available 2 – 20 March (chapel closed)</td></tr></table>
<p><em>Emma Clarke’s class: 28 pupils aged 9–10 · Tuesday 10 March, morning · budget: €200.</em></p>`;
    const podcast = 'Welcome to Five Minutes of Art. Today: Impressionism. In the 1870s, a group of young painters in France changed art. They painted outdoors, “en plein air”, to capture natural light. Their brushstrokes were quick and visible, and their colours were bright. They painted modern life: train stations, cafés, rivers and gardens. At first, many critics did not like them — in fact, the name “Impressionist” started as a joke by a critic! Today, they are among the most popular painters in the world.';
    return [
      { id: 'p4t1', part: 4, type: 'single', scen: 'SITUATION · WORKSHOP PROGRAMME', title: 'Calculate the price for the class', context: 'Emma Clarke, the teacher, is interested in Workshop A. You look at the programme.', doc, instruction: 'How much would Workshop A cost for Emma’s class?',
        opts: ['€168', '€224', '€180', '€200'], ans: 0, time: 120,
        criteria: ['You find the price per pupil and the number of pupils.', 'You calculate the total correctly.'], hint: '28 pupils × €6 = ?', answer: '€168: 28 pupils × €6 = €168 — below her €200 budget.' },
      { id: 'p4t2', part: 4, type: 'multi', scen: 'SITUATION · WORKSHOP PROGRAMME', title: 'Check if Workshop B is possible', context: 'Look at the same document again.', doc, instruction: 'Why is Workshop B NOT possible for Emma’s class? Select TWO reasons.',
        opts: ['The chapel is closed on 10 March.', 'The maximum is 25 pupils, and there are 28.', 'The pupils are too young.', 'The workshop is too short.'], ans: [0, 1], time: 100,
        criteria: ['You compare the class with each condition.', 'You don’t choose a reason that is not true.'], hint: 'Check: date · number of pupils · age · length.', answer: 'The chapel is closed from 2 to 20 March, and Workshop B takes 25 pupils maximum. The pupils (9–10) are old enough (8–14), and 2 hours is not “too short”.' },
      { id: 'p4t3', part: 4, type: 'oral', scen: 'SITUATION · PHONE CALL TO THE TEACHER', title: 'Recommend a workshop', context: 'You call Emma Clarke back.', doc, instruction: 'Recommend one workshop. Give two arguments with facts from the document, mention one point to be careful about, and propose a next step. Speak for 60 seconds.', time: 180,
        criteria: ['You recommend clearly.', 'You give two arguments with facts from the document.', 'You mention a difficulty and conclude with a next step.'], hint: 'I recommend… → because… (age, price, group size) → Workshop B is not possible because… → However, if it rains… → Shall I book it?',
        models: { a2: 'Hello Mrs Clarke, it’s Mireille from the château. I recommend Workshop A, “Little Impressionists”. It is for children from 6 to 11, so it is good for your pupils. It costs €6 per pupil, so €168 for the class — that’s less than your budget. Workshop B is not possible, because the chapel is closed in March and the group is too big. If it rains, there is an indoor art room. Shall I book it for Tuesday 10 March?',
          b1: 'Hello Mrs Clarke, it’s Mireille from the Château de la Roche. Having looked at our spring programme, I recommend Workshop A, “Little Impressionists”. First, it’s designed for children aged 6 to 11, so it’s perfectly suited to your pupils. Second, it costs €6 per pupil — €168 for your class of 28 — which is well within your budget. Unfortunately, Workshop B isn’t possible: the chapel will be closed for restoration in March, and it’s limited to 25 pupils. The only point to keep in mind is the weather, but if it rains we have an indoor art room. Would you like me to book it for the morning of Tuesday 10 March?' } },
      { id: 'p4t4', part: 4, type: 'single', scen: 'SITUATION · ART PODCAST', title: 'Understand an art podcast', context: 'The director shares a short podcast about Impressionism before the new exhibition.', audio: podcast, instruction: 'Which statement is NOT in the podcast?',
        opts: ['The Impressionists painted mainly religious scenes.', 'They painted outdoors to capture natural light.', 'Their brushstrokes were quick and visible.', 'At first, many critics did not like them.'], ans: 0, time: 120,
        criteria: ['You identify the main ideas of the podcast.', 'You eliminate the statement that is not mentioned.'], hint: 'Listen for: where they painted, how they painted, what they painted, what critics thought.', answer: 'The podcast says they painted MODERN LIFE (stations, cafés, rivers, gardens), not religious scenes. The other three statements are in the podcast.' }
    ];
  })() }
];

/* ---------------- Full simulation (new situations) ---------------- */
const SIM_MORGAN = 'Hello, this is David Morgan from the Bristol Art Society. We booked a guided tour for Saturday the sixteenth of May, but we have a small problem: our coach will arrive late, at a quarter past two instead of half past one. Also, we are now twenty-two people, not eighteen. Could we still have the tour in English? And is there a reduced rate for people over sixty-five? Please call me back on oh seven nine one two, three four six, five eight seven. Many thanks.';
const SIM_DIRECTOR = 'Hi Mireille, it’s Marc Durand. For the European Heritage Days, on Saturday the nineteenth and Sunday the twentieth of September, admission to the château will be free. We will organise guided tours in English every two hours: at ten, at twelve, at two and at four. Visitors don’t have to book, but each group is limited to thirty people. Could you also prepare a family workshop for Sunday afternoon? And please ask the guides to arrive at half past nine. Thanks!';
const SIM_ROOMS = `<p><em>You are preparing the family painting workshop for Sunday afternoon: about <strong>30 people</strong> (15 children + their parents). The children will use <strong>watercolours</strong> (you need a sink), and some parents use <strong>pushchairs</strong> (ground floor).</em></p>
<table><tr><th>Room</th><th>Places</th><th>Floor</th><th>Sink</th><th>Note</th></tr>
<tr><td>The old kitchen</td><td>20</td><td>Ground floor</td><td>Yes</td><td>Small restoration exhibition inside</td></tr>
<tr><td>The orangery</td><td>40</td><td>Ground floor</td><td>Yes</td><td>Big windows, view of the gardens</td></tr>
<tr><td>The library</td><td>35</td><td>First floor · no lift</td><td>No</td><td>Old books — no water allowed</td></tr>
<tr><td>The courtyard</td><td>50</td><td>Outside</td><td>No</td><td>Depends on the weather</td></tr></table>`;
const SIM = [
  { id: 's1', part: 1, type: 'oral', scen: 'PART 1 · INTRODUCTION', title: 'Introduce yourself and your professional project', context: 'At the beginning, you present yourself and your professional project.', instruction: 'Say who you are, what you studied, what you did before, and the job you are aiming for and why. Speak for 45 to 60 seconds.', time: 150,
    criteria: ['You present yourself and your professional project clearly.', 'You use the right tenses (I studied · I worked · I am changing careers · I would like to…).', 'You link your ideas (then, today, because, so).'], hint: 'Use your introduction from Step 1. Past simple for your studies and former job, present continuous for your career change, would + verb for your future job.', models: { a2: () => introText('a2'), b1: () => introText('b1') } },
  { id: 's2', part: 1, type: 'single', scen: 'PART 1 · PHONE CALL', title: 'Answer a question about access', context: 'You are at the ticket desk. The phone rings.', audio: 'Hello, I’m calling from Boston. I’m planning a trip to France with my mother next month. She uses a wheelchair. Can she visit the château?', instruction: 'Choose the most appropriate response.',
    opts: ['Hello, thank you for calling. Yes, of course — the ground floor and the gardens are accessible by wheelchair, and there is a lift to the first floor. When are you planning to come?', 'No. The château is very old.', 'Yes. Goodbye.', 'You must ask the tourist office.'], ans: 0, time: 90,
    criteria: ['You greet and thank the caller.', 'You answer the question with precise information.', 'You ask a useful question to continue.'], hint: 'Greet + a clear answer + a precise fact + a question.', answer: 'The first answer thanks the caller, answers clearly with practical information (ground floor, gardens, lift) and asks a question to continue.' },
  { id: 's3', part: 2, type: 'form', formHead: '🏛️ CHANGE TO A GROUP BOOKING', scen: 'PART 2 · VOICEMAIL FROM A GROUP LEADER', title: 'Note the changes', context: 'A group leader leaves you a message about his booking.', audio: SIM_MORGAN, instruction: 'Listen and complete the form.', time: 210,
    fields: [{ l: 'Caller', a: ['morgan', 'bristol'], m: 'David Morgan — Bristol Art Society' }, { l: 'Date of the tour', a: ['16', 'may', 'saturday'], m: 'Saturday 16 May' }, { l: 'New arrival time', a: ['2:15', '2.15', '14:15', '14h15', 'quarter past two'], m: '2:15 p.m. (not 1:30)' }, { l: 'Number of people', a: ['22', 'twenty'], m: '22 people (not 18)' }, { l: 'Questions', a: ['reduced', 'rate', '65', 'english'], m: 'Tour still in English? Reduced rate for over-65s?' }, { l: 'Phone', a: ['07912', '346', '587'], m: '07912 346 587' }],
    criteria: ['You note the changes accurately (time, number of people).', 'You note his questions and his phone number.'], hint: 'Caller · date · NEW time · NEW number · questions · phone.', answer: 'David Morgan (Bristol Art Society) · Saturday 16 May · arrival 2:15 instead of 1:30 · 22 people instead of 18 · tour in English? reduced rate for over-65s? · 07912 346 587.' },
  { id: 's4', part: 2, type: 'write', scen: 'PART 2 · EMAIL TO THE GROUP LEADER', title: 'Reply to Mr Morgan', context: 'You checked: the tour can start at 2:30 p.m., in English. Over-65s pay €8 instead of €11.', audio: SIM_MORGAN, audioLabel: 'Replay Mr Morgan’s message', instruction: 'Write a short email (3–5 sentences) to confirm the new time and the number of people, answer his two questions and ask him to confirm.', time: 240,
    keywords: [['morgan'], ['16', 'may', 'saturday'], ['2:30', '2.30', 'half past two', '14:30', '14h30'], ['22', 'twenty-two', 'twenty two'], ['8', 'reduced'], ['english']], kwLabels: ['Mr Morgan’s name', 'the date (Saturday 16 May)', 'the new start time (2:30)', 'the 22 people', 'the reduced rate (€8)', 'the tour in English'], threshold: 4,
    criteria: ['You confirm the changes and answer both questions.', 'You ask him to confirm.', 'Your email is polite and well organised.'], hint: 'Dear Mr Morgan, → Thank you for your message. → No problem: the tour can start at… → … in English → Over-65s pay… → Could you confirm…? → Kind regards,',
    models: { a2: 'Dear Mr Morgan, thank you for your message. No problem: your guided tour on Saturday 16 May can start at 2:30 p.m., for 22 people, in English. There is a reduced rate for people over 65: €8 instead of €11. Could you confirm the number of people over 65? Kind regards, Mireille',
      b1: 'Dear Mr Morgan, thank you for letting us know. I’m pleased to confirm that your guided tour on Saturday 16 May can start at 2:30 p.m. instead of 1:30, and it will of course still be in English. We have updated the booking to 22 people. To answer your second question: visitors over 65 benefit from a reduced rate of €8 instead of €11. Could you let me know how many people in your group are over 65, so that I can prepare the invoice? Kind regards, Mireille' } },
  { id: 's5', part: 3, type: 'multi', scen: 'PART 3 · MESSAGE FROM THE DIRECTOR', title: 'Understand the Heritage Days plan', context: 'Marc Durand, the director, leaves you a voice message.', audio: SIM_DIRECTOR,
    instruction: 'Select the TWO correct pieces of information. Select exactly two answers.', opts: ['Admission will be free on both days.', 'Tours in English are every two hours, from 10 a.m.', 'Visitors must book the tours.', 'The guides must arrive at 10 a.m.'], ans: [0, 1], time: 120,
    criteria: ['You identify the key facts of the event.', 'You eliminate the wrong details.'], hint: 'Listen for: the price, the tour times, booking, the guides’ time.', answer: 'Admission is free and the tours are every two hours from 10 a.m. Visitors DON’T HAVE TO book, and the guides arrive at HALF PAST NINE.' },
  { id: 's6', part: 3, type: 'oral', scen: 'PART 3 · PASS IT ON', title: 'Brief the guides on the Heritage Days', context: 'The guides are in the meeting room. You have the director’s message in your notes.', audio: SIM_DIRECTOR, audioLabel: 'Replay the director’s message',
    instruction: 'Pass on the director’s plan to the guides in 4 to 6 sentences and check that they have understood.', time: 150,
    criteria: ['You say who the message is from.', 'You give the dates, the tour times and the rules in order.', 'You pass on the instruction for the guides and check understanding.'], hint: 'Marc asked me to… → 19 and 20 September, free admission → tours in English at 10, 12, 2 and 4 → no booking, 30 people max → please arrive at 9:30 → Any questions?',
    models: { a2: 'I have a message from Marc about the European Heritage Days. They are on Saturday 19 and Sunday 20 September, and admission will be free. We will do guided tours in English every two hours: at 10, 12, 2 and 4. Visitors don’t have to book, but each group is limited to 30 people. Please arrive at half past nine. Is that clear?',
      b1: 'Marc asked me to give you the plan for the European Heritage Days, on Saturday 19th and Sunday 20th September. Admission to the château will be free both days, so we’re expecting a lot of visitors. We’ll run guided tours in English every two hours — at 10, 12, 2 and 4 — and visitors won’t have to book, but each group will be limited to thirty people, so please count them at the start. Marc would like everyone to arrive at half past nine. I’m also preparing a family workshop for Sunday afternoon. Does anyone have a question, or a problem with those times?' } },
  { id: 's7', part: 4, type: 'single', scen: 'PART 4 · CHOOSE A ROOM', title: 'Choose the room for the family workshop', context: 'You compare four rooms for the Sunday family workshop.', doc: SIM_ROOMS,
    instruction: 'Which room should you choose, and why?', opts: ['The orangery — 40 places, on the ground floor, with a sink.', 'The old kitchen — it has a sink and an exhibition.', 'The library — it is quiet and has 35 places.', 'The courtyard — it is the biggest space.'], ans: 0, time: 150,
    criteria: ['You check every need: 30 people, a sink, the ground floor.', 'You eliminate the rooms that don’t meet all the needs.'], hint: 'Three needs: enough places for 30 · a sink for watercolours · ground floor for pushchairs.', answer: 'The orangery: 40 places, ground floor and a sink. The kitchen is too small (20), the library has no sink, no lift and no water allowed, and the courtyard has no sink and depends on the weather.' },
  { id: 's8', part: 4, type: 'write', scen: 'PART 4 · RECOMMENDATION', title: 'Recommend a room to the director', context: 'Marc asks you which room to book for the family workshop.', doc: SIM_ROOMS, instruction: 'Write a short message to Marc (3–4 sentences): recommend one room and justify it with facts from the document.', time: 240,
    keywords: [['orangery'], ['40', 'big enough', 'enough places'], ['sink', 'water'], ['ground floor', 'pushchair'], [' because', ' so ', ' as ', 'since', 'whereas', 'however']], kwLabels: ['your choice (the orangery)', 'the number of places (40)', 'the sink', 'the ground floor', 'a connector of reason or contrast'], threshold: 3,
    criteria: ['You recommend clearly.', 'You justify with two or three facts.', 'You use connectors.'], hint: 'Hi Marc, → I recommend the orangery → because… → It also has… → The kitchen is too small, and… → Shall I book it?',
    models: { a2: 'Hi Marc, I recommend the orangery for the family workshop. It has 40 places, so it is big enough for 30 people. It is on the ground floor, which is good for the pushchairs, and there is a sink for the watercolours. The old kitchen is too small. Shall I book it? Mireille',
      b1: 'Hi Marc, I recommend that we book the orangery for Sunday’s family workshop. With 40 places, it’s big enough for the fifteen children and their parents, and it’s on the ground floor, which makes it easy for families with pushchairs. What’s more, it has a sink, which we need for the watercolours, whereas the library has no water and no lift. The old kitchen would be too small. Shall I book it today? Mireille' } }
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
    if (t.type === 'oral') { const o = a || {}; return `<p class="lx-sub">VOTRE RÉPONSE ORALE</p><div class="lx-rec"><button type="button" class="rec" ${locked ? 'disabled' : ''}><span class="dot"></span><span class="rec-label">${o.rec ? 'Recommencer l’enregistrement' : 'Lancer l’enregistrement'}</span></button><small class="rec-clock">ENREGISTREMENT · 60 S MAX (ENTRAÎNEMENT)</small></div><div class="lx-rec-out"></div>${locked ? '' : `<label class="lx-spoke"><input type="checkbox" class="spoke" ${o.spoke ? 'checked' : ''}> No microphone? I spoke my answer aloud.</label>`}`; }
    return '';
  }
  function coachHtml(t) {
    const hasModel = !!t.models;
    return `<div class="coach"><div class="coach-head"><b>🧭 COACH · GUIDED MODE ONLY</b><div class="coach-btns">
      <button type="button" data-coach="hint">💡 Hint</button><button type="button" data-coach="method">🪜 How to do it</button><button type="button" data-coach="phrases">🧰 Useful phrases</button>
      ${hasModel ? '<button type="button" data-coach="a2">🗣 Model A2</button><button type="button" data-coach="b1">🗣 Model B1</button>' : '<button type="button" data-coach="answer">✓ Show the answer</button>'}
      ${t.type === 'form' ? '' : ''}</div></div><div class="coach-panel hidden"></div></div>`;
  }
  function feedbackHtml(t) {
    const r = R(), res = r.res[t.id];
    if (!res) return '';
    const next = `<div class="button-row"><button type="button" class="btn primary next-btn">${r.idx < tasks.length - 1 ? 'Tâche suivante →' : 'Voir mes résultats →'}</button>${t.models ? `<button type="button" class="btn ghost" data-say="${esc(getModel(t, 'b1'))}">▶ Listen to the B1 model</button>` : ''}</div>`;
    if (res.skipped) return `<div class="lx-feedback neutral"><strong>Skipped.</strong> In the real test, a short simple answer is better than nothing. Here is what was expected:<div class="model">${esc(t.answer || getModel(t, 'a2') || '')}</div>${t.models ? `<div class="model"><b>B1:</b> ${esc(getModel(t, 'b1'))}</div>` : ''}${next}</div>`;
    if (t.type === 'single' || t.type === 'multi') return `<div class="lx-feedback ${res.ok ? 'good' : 'bad'}"><strong>${res.ok ? '✓ Correct.' : '✗ Not quite.'}</strong> ${esc(t.answer)}${next}</div>`;
    if (t.type === 'form') return `<div class="lx-feedback ${res.ok ? 'good' : 'bad'}"><strong>${res.score} / ${res.max} fields correct.</strong> Expected information:<div class="model">${t.fields.map((f, i) => `${res.per[i] ? '✓' : '✗'} <b>${esc(f.l)}:</b> ${esc(f.m)}`).join('<br>')}</div>${next}</div>`;
    if (t.type === 'write') { const miss = t.kwLabels.filter((_, i) => !res.per[i]); return `<div class="lx-feedback ${res.ok ? 'good' : 'bad'}"><strong>${res.ok ? '✓ Your message contains the essential information.' : '◐ Some key information is missing.'}</strong> ${res.score} / ${res.max} key elements found.${miss.length ? `<br>Check: ${miss.map(esc).join(' · ')}.` : ''}<br><small>Automatic check of key facts only — grammar and style are reviewed with Tisha.</small><div class="model"><b>A2 model:</b> ${esc(getModel(t, 'a2'))}</div><div class="model"><b>B1 model:</b> ${esc(getModel(t, 'b1'))}</div>${next}</div>`; }
    if (t.type === 'oral') { const sc = r.self[t.id] || []; return `<div class="lx-feedback neutral"><strong>🎙 Compare your answer with the models, then tick what you did.</strong><div class="model"><b>A2 model:</b> ${esc(getModel(t, 'a2'))}</div><div class="model"><b>B1 model:</b> ${esc(getModel(t, 'b1'))}</div><div class="selfcheck">${t.criteria.map((c, i) => `<label><input type="checkbox" data-self="${i}" ${sc[i] ? 'checked' : ''}> ${esc(c)}</label>`).join('')}</div>${next}</div>`; }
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
      if (k === 'a2' || k === 'b1') panel.innerHTML = `<h5>🗣 MODEL ${k === 'a2' ? 'A2' : 'B1'}</h5><div class="model">${esc(getModel(t, k))}</div><button type="button" class="btn secondary compact" data-say="${esc(getModel(t, k))}">▶ Listen</button>`;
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
        out.innerHTML = `<audio controls src="${recUrl}"></audio><a class="btn ghost compact" href="${recUrl}" download="Mireille-${t.id}-recording.${ext}">⬇ Download</a>`;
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
        const model = t.models ? `<b>A2:</b> ${esc(getModel(t, 'a2'))}<br><b>B1:</b> ${esc(getModel(t, 'b1'))}` : t.type === 'form' ? t.fields.map(f => `<b>${esc(f.l)}:</b> ${esc(f.m)}`).join(' · ') : esc(t.answer);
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
   GRAMMAR CLINIC · from Françoise's own writing
   ========================================================= */
const RULES = [
  ['A finished date → past simple (not present perfect)', 'This monument has been restored in the late 19th century. · These windows have been made in the early 16th century.', 'This monument was restored in the late 19th century. · These windows were made in the early 16th century.', 'When you give a finished time (a date, a century, “in the Middle Ages”), use was / were + participle. Use has been only with no date and a result today: “It has been preserved for future generations.”', 'Date ou période terminée → prétérit (was/were + participe). Pas de date + résultat aujourd’hui → present perfect.'],
  ['Ce / Cette = This · Ces = These', 'This stained-glass windows have been made… · The museum has… (for “Ce musée”)', 'These stained-glass windows were made… · This museum has…', 'this + singular · these + plural (and then were, have, are). “Ce musée” = this museum (not “the”).', 'this + singulier, these + pluriel. « Ce musée » = this museum.'],
  ['Centuries: THE + ordinal number', 'It was painted in fifteenth century. · It’s an 18th century château.', 'It was painted in the fifteenth century. · It’s an 18th-century château.', 'Always “the” before the century: in the 15th century. Before a noun, add hyphens and no -s: a 15th-century fresco, 18th-century tapestries. XVIIIe = the 18th century = the 1700s.', 'Toujours « the » devant le siècle. Devant un nom : trait d’union, sans -s.'],
  ['Uncountable words: no -s', 'I would like to share my knowledges. · lots of decorations', 'I would like to share my knowledge of art history. · rich decoration', 'knowledge, information, advice, furniture, equipment and (often) decoration are uncountable: no -s, no “a”. Say “a piece of information”, “some advice”.', 'knowledge, information, advice, furniture : indénombrables, jamais de -s.'],
  ['Welcome TO · future = will', 'Welcome in this amazing castel. During our tour, we are discovering its history.', 'Welcome to this magnificent château. During our tour, we will discover its history.', 'welcome to + place. To announce the plan of a tour: we will / we’ll + verb (nous découvrirons = we will discover). “We are discovering” = right now.', 'welcome to + lieu. Futur de la visite : we will + verbe.'],
  ['Heritage false friends', 'castel · the décor · the public · workarts · Don’t be afraid to question me.', 'castle / château · the (painted) decoration · the audience · works of art · Please feel free to ask me any questions.', 'un décor (patrimoine) = a painted decoration / a mural · un public = an audience · les œuvres d’art = works of art / artworks · l’art roman = Romanesque art · les arts décoratifs = the decorative arts · « question me » sounds like a police interview!', 'Attention aux faux amis du patrimoine !']
];
$('#rulesGrid').innerHTML = RULES.map((r, i) => `<article class="rule"><div class="n">${i + 1}</div><h4>${esc(r[0])}</h4><p class="bad-ex">✗ ${esc(r[1])}</p><p class="good-ex">✓ ${esc(r[2])}</p><p>${esc(r[3])}</p><p class="fr">${esc(r[4])}</p><button type="button" class="btn secondary compact" data-say="${esc(r[2])}">▶ Listen</button></article>`).join('');

/* =========================================================
   GAMES
   ========================================================= */
$$('[data-game]').forEach(b => b.addEventListener('click', () => { $$('[data-game]').forEach(x => x.classList.toggle('active', x === b)); $('#gameMemory').classList.toggle('hidden', b.dataset.game !== 'memory'); $('#gameHunter').classList.toggle('hidden', b.dataset.game !== 'hunter'); }));
// Memory
const PAIRS = [['a guided tour', 'une visite guidée'], ['the ticket desk', 'la billetterie'], ['the curator', 'le / la conservateur·rice'], ['a workshop', 'un atelier'], ['the stained-glass windows', 'les vitraux'], ['a painted ceiling', 'un plafond peint'], ['the Middle Ages', 'le Moyen Âge'], ['Romanesque art', 'l’art roman'], ['the decorative arts', 'les arts décoratifs'], ['a work of art', 'une œuvre d’art'], ['in the foreground', 'au premier plan'], ['an audience', 'un public'], ['to restore', 'restaurer'], ['the opening hours', 'les horaires d’ouverture'], ['a reduced rate', 'un tarif réduit'], ['the eighteenth century', 'le XVIIIe siècle']];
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
  { w: ['This', 'monument', 'has been', 'restored', 'in', 'the', 'late', '19th', 'century.'], x: 2, fix: 'was', rule: 'A finished date → past simple: was restored.' },
  { w: ['This', 'stained-glass', 'windows', 'were', 'made', 'in', 'the', 'early', '16th', 'century.'], x: 0, fix: 'These', rule: 'Plural → These.' },
  { w: ['It', 'was', 'painted', 'in', 'fifteenth', 'century.'], x: 3, fix: 'in the', rule: 'Always “the” before a century: in the fifteenth century.' },
  { w: ['I', 'would', 'like', 'to', 'share', 'my', 'knowledges', 'with', 'visitors.'], x: 6, fix: 'knowledge', rule: 'knowledge is uncountable — no -s.' },
  { w: ['Welcome', 'in', 'this', 'magnificent', 'château!'], x: 1, fix: 'to', rule: 'welcome TO + place.' },
  { w: ['During', 'our', 'tour,', 'we', 'are discovering', 'its', 'history.'], x: 4, fix: 'will discover', rule: 'The plan of the tour → future: we will discover.' },
  { w: ['Where', 'the', 'toilets', 'are,', 'please?'], x: 1, fix: 'are the', rule: 'Question order: Where ARE the toilets?' },
  { w: ['The', 'Impressionists', 'were', 'looking', 'for', 'capturing', 'natural', 'light.'], x: 3, fix: 'trying to capture', rule: 'chercher à faire = try to / seek to + verb.' },
  { w: ['It', 'is', 'an', '18th', 'century', 'château.'], x: 4, fix: '18th-century', rule: 'Before a noun → hyphen: an 18th-century château.' },
  { w: ['Workshop', 'A', 'is', 'more', 'cheap', 'than', 'workshop', 'B.'], x: 3, fix: 'cheaper (delete “more”)', rule: 'Short adjective → -er: cheaper than.' }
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
  { id: 'family', part: 1, icon: '🎟️', title: 'Welcome a family at the ticket desk', sit: 'A British family (two adults, two children aged 7 and 10) arrives at the ticket desk. They have never visited the château.', sitFr: 'Une famille britannique (deux adultes, deux enfants de 7 et 10 ans) arrive à l’accueil pour la première fois.',
    steps: [['Greet', 'Good morning, and welcome to the château!', 'Is it your first visit?'], ['Identify', 'How much time do you have?', 'Would you like a guided tour or a free visit?'], ['Inform', 'Admission is free for children under 12.', 'So you only need two adult tickets.'], ['Propose', 'There is a treasure hunt for children in the gardens.', 'The next guided tour in English starts at half past two.'], ['Close', 'Here is a map of the château.', 'Enjoy your visit!']],
    models: { a2: 'Good morning, and welcome to the château! Is it your first visit? Admission is free for children under 12, so you only need two adult tickets. Would you like a guided tour? The next tour in English starts at half past two. For the children, there is also a treasure hunt in the gardens. Here is a map. Enjoy your visit!',
      b1: 'Good morning, and welcome to the Château de la Roche! Is this your first visit? Good news: admission is free for children under twelve, so you only need two adult tickets. If you’d like a guided tour, the next one in English starts at half past two and lasts about an hour. In the meantime, the children might enjoy our treasure hunt in the gardens — here’s the booklet, and here’s a map of the château. Do you have any questions? Enjoy your visit!' } },
  { id: 'teacher', part: 1, icon: '🏫', title: 'A teacher wants to book a school visit', sit: 'Emma Clarke, a teacher at an international school, calls to book a visit and a workshop for her class.', sitFr: 'Emma Clarke, enseignante dans une école internationale, appelle pour réserver une visite et un atelier pour sa classe.',
    steps: [['Greet', 'Hello, Mireille speaking, from the Château de la Roche.', 'How can I help you?'], ['Identify', 'How many pupils are there, and how old are they?', 'When would you like to come?'], ['Reformulate', 'So, if I understand correctly, that’s 28 pupils aged 9 and 10, on a Tuesday morning?', 'Is that right?'], ['Propose', 'I suggest our painting workshop, “Little Impressionists”.', 'It lasts an hour and a half and costs €6 per pupil.'], ['Close', 'I’ll send you the programme by email.', 'Could you confirm by Friday?']],
    models: { a2: 'Hello, Mireille speaking, from the Château de la Roche. How can I help you? How many pupils are there, and how old are they? So, if I understand correctly, you have 28 pupils aged 9 and 10, and you want to come on a Tuesday morning. I suggest our painting workshop. It costs €6 per pupil. I’ll send you the programme by email.',
      b1: 'Hello, Mireille speaking, from the Château de la Roche — how can I help you? Could you tell me how many pupils there are, how old they are and when you’d like to come? So, if I understand correctly, that’s 28 pupils aged nine and ten, on a Tuesday morning in March. In that case, I’d suggest our “Little Impressionists” workshop: the children paint in the gardens, like Monet, and it lasts an hour and a half, at €6 per pupil. I’ll email you the programme today — could you confirm by Friday?' } },
  { id: 'intro', part: 1, icon: '🏰', title: 'Introduce the château at the start of a tour', sit: 'You start a guided tour for a group of English-speaking visitors in the courtyard. (Your homework challenge — now spoken!)', sitFr: 'Vous commencez une visite guidée pour un groupe anglophone dans la cour. (Votre défi de traduction — maintenant à l’oral !)',
    steps: [['Welcome', 'Good morning, everyone, and welcome to this magnificent château.', 'My name is Mireille, and I’ll be your guide today.'], ['Date', 'This château dates back to the eighteenth century.', 'It was built in the 1760s for a wealthy family.'], ['Plan', 'During our tour, we will discover its history, its architecture and its works of art.', 'First the chapel, then the main rooms, and finally the gardens.'], ['Rules', 'Photos are allowed, but without flash.', 'Please don’t touch the furniture.'], ['Invite', 'Please feel free to ask me any questions.', 'Shall we begin?']],
    models: { a2: 'Good morning, everyone, and welcome to this magnificent château. My name is Mireille and I’m your guide today. This château dates back to the eighteenth century. During our tour, we will discover its history, its architecture and its works of art. Photos are allowed, but without flash. Please feel free to ask me any questions. Let’s go!',
      b1: 'Good morning, everyone, and welcome to this magnificent château. My name is Mireille, and I’ll be your guide today. The château dates back to the eighteenth century — it was built in the 1760s for a wealthy family of merchants. During our tour, we’ll discover its history, its architecture and its works of art: first the Gothic chapel, then the main rooms with their painted ceilings, and finally the formal gardens. You’re welcome to take photos, but without flash, please. And please feel free to ask me any questions as we go. Shall we begin?' } },
  { id: 'booking', part: 2, icon: '📞', title: 'Report a tour operator’s message', sit: 'Karen Jenkins (Heritage Tours) left a voicemail about a group visit. You report it to Claire, the bookings manager.', sitFr: 'Karen Jenkins (Heritage Tours) a laissé un message. Vous le transmettez à Claire, responsable des réservations.',
    steps: [['Source', 'Karen Jenkins from Heritage Tours called this morning.', 'She called about a group visit.'], ['The group', 'She said that there were 34 people in the group.', 'They would like to come on Tuesday 14 April.'], ['The request', 'They will arrive at half past ten.', 'They want a guided tour in English and lunch at the restaurant.'], ['Deadline', 'She asked us to send the price per person.', 'She needs an answer by Friday.'], ['Action', 'Could you check the tours for that day?', 'I think Tour B is the best option.']],
    models: { a2: 'Claire, Karen Jenkins from Heritage Tours called this morning. She has a group of 34 people. They would like to come on Tuesday 14 April, and they will arrive at half past ten. They want a guided tour in English and lunch at the restaurant. She asked us to send the price per person by Friday. I think Tour B is the best option.',
      b1: 'Claire, Karen Jenkins from Heritage Tours called this morning about a group visit. She said there were 34 people in the group and that they would like to come on Tuesday 14 April, arriving at half past ten. They’d like a guided tour in English, followed by lunch at the restaurant. She asked us to send her the price per person and to confirm by Friday. I’ve checked the timetable, and I think Tour B, from 11 to 12:30, is the best option, because Tour A is too small for 34 people.' } },
  { id: 'confirm', part: 2, icon: '✉️', title: 'Confirm a group booking by email', sit: 'You confirm Mrs Jenkins’s booking in writing.', sitFr: 'Vous confirmez par écrit la réservation de Mme Jenkins.',
    steps: [['Open', 'Dear Mrs Jenkins,', 'Thank you for your message.'], ['Confirm', 'I am pleased to confirm your guided tour on Tuesday 14 April.', 'The tour will start at 11 a.m. and finish at 12:30.'], ['Details', 'The price is €9 per person, so €306 for 34 people.', 'Lunch is booked at the restaurant at 12:30.'], ['Request', 'Could you confirm the final number of people one week before?', 'Please find attached the programme.'], ['Close', 'I look forward to welcoming your group.', 'Kind regards, Mireille']],
    models: { a2: 'Dear Mrs Jenkins, thank you for your message. I am pleased to confirm your guided tour in English on Tuesday 14 April, from 11 a.m. to 12:30. The price is €9 per person. Lunch is booked at the restaurant at 12:30. Could you confirm the final number of people one week before? I look forward to welcoming your group. Kind regards, Mireille',
      b1: 'Dear Mrs Jenkins, thank you for your message. I’m pleased to confirm your guided tour in English on Tuesday 14 April, from 11 a.m. to 12:30, which will give your group time to arrive and settle in. The price is €9 per person, i.e. €306 for 34 people, and I have reserved a table for your group at the château restaurant at 12:30. Please find attached the programme of the visit. Could you confirm the final number of participants one week before your visit? I look forward to welcoming you. Kind regards, Mireille' } },
  { id: 'chapel', part: 3, icon: '🛠️', title: 'Brief the guides: the chapel is closed', sit: 'The curator tells you that the Gothic chapel will be closed for restoration. You explain the new plan to the guides.', sitFr: 'La conservatrice vous annonce la fermeture de la chapelle pour restauration. Vous expliquez la nouvelle organisation aux guides.',
    steps: [['Source', 'I’ve just had a message from Sophie, the curator.', 'There is some news about the chapel.'], ['Change', 'The chapel will be closed from the 2nd to the 20th of March.', 'The stained-glass windows are being restored.'], ['What to do', 'The tours will start in the courtyard instead.', 'They will last one hour instead of an hour and a half.'], ['Extra', 'At the end, you can show the restoration exhibition in the old kitchen.', 'We don’t have to cancel any tours.'], ['Check', 'Is that clear for everyone?', 'Do you have any questions?']],
    models: { a2: 'I’ve just had a message from Sophie, the curator. The chapel will be closed from the 2nd to the 20th of March, because the stained-glass windows are being restored. We don’t have to cancel the tours, but they will start in the courtyard. They will last one hour. At the end, you can show the small exhibition in the old kitchen. Is that clear?',
      b1: 'I’ve just had a message from Sophie, our curator. The Gothic chapel will be closed from Monday 2nd to Friday 20th March while the stained-glass windows are being restored. We don’t have to cancel any tours, but we’ll need to adapt them: they’ll start in the courtyard instead of the chapel and last one hour instead of an hour and a half. At the end, you can take your groups to the small restoration exhibition in the old kitchen. Is that clear for everyone? Any questions?' } },
  { id: 'unhappy', part: 3, icon: '😟', title: 'An unhappy visitor', sit: 'A visitor is upset: she came especially to see the Gothic chapel, and it is closed. Nobody told her when she bought her ticket online.', sitFr: 'Une visiteuse est mécontente : elle venait voir la chapelle, qui est fermée, et personne ne l’a prévenue.',
    steps: [['Listen & apologise', 'I’m really sorry — I understand your disappointment.', 'You’re right, you should have been informed.'], ['Explain', 'The chapel is closed because the stained-glass windows are being restored.', 'It will reopen on the 23rd of March.'], ['Solution', 'You can see the restoration exhibition in the old kitchen.', 'I can offer you a free ticket to come back after the reopening.'], ['Check', 'Would that be all right for you?', 'Could I have your email address, please?'], ['Close', 'Thank you for your understanding.', 'Enjoy the rest of your visit.']],
    models: { a2: 'I’m really sorry, and I understand your disappointment. The chapel is closed because the stained-glass windows are being restored. It will reopen on the 23rd of March. You can see a small exhibition about the restoration in the old kitchen. I can also offer you a free ticket to come back. Is that all right for you?',
      b1: 'I’m really sorry — you’re right, you should have been informed when you bought your ticket, and I understand your disappointment. The chapel is closed because its stained-glass windows are being restored; it will reopen on 23 March. In the meantime, there’s a small exhibition about the restoration in the old kitchen, where you can see some of the original glass up close. I’d also be happy to offer you a free ticket so that you can come back after the reopening. Would that be all right for you?' } },
  { id: 'painting', part: 4, icon: '🖼️', title: 'Describe a painting to visitors', sit: 'In the gallery, you present an Impressionist landscape (oil on canvas, around 1875) to a small group: a river at dawn, a little boat, trees and a village.', sitFr: 'Dans la galerie, vous présentez un paysage impressionniste (huile sur toile, vers 1875) : une rivière à l’aube, une barque, des arbres et un village.',
    steps: [['Identify', 'This is an oil painting on canvas from around 1875.', 'It is an Impressionist landscape.'], ['Describe', 'In the foreground, we can see a small boat on the river.', 'In the background, there are trees and a little village.'], ['Analyse', 'The colours are soft and bright: pink, orange and blue.', 'The brushstrokes are quick and visible.'], ['Context', 'The Impressionists painted outdoors to capture natural light.', 'Here, the real subject is the light of the morning.'], ['Engage', 'How does this painting make you feel?', 'What colours can you see in the water?']],
    models: { a2: 'This is an oil painting on canvas from around 1875. It is an Impressionist landscape. In the foreground, we can see a small boat on the river. In the background, there are trees and a little village. The colours are soft: pink, orange and blue. The brushstrokes are quick and visible. The Impressionists painted outdoors to capture natural light. How does this painting make you feel?',
      b1: 'Let’s take a closer look at this painting. It’s an oil on canvas from around 1875 — a typical Impressionist landscape. In the foreground, a small boat is floating on the river; in the background, you can see a line of trees and a little village with red roofs. Notice the colours: soft pinks and oranges in the sky, reflected in the water with quick, visible brushstrokes. Like the Impressionists, the artist painted outdoors, so the real subject here is not the boat but the light of the early morning. What colours can you see in the water?' } },
  { id: 'workshop', part: 4, icon: '💡', title: 'Recommend a workshop to a teacher', sit: 'You compare the two spring workshops and recommend one to Emma Clarke for her class of 28 pupils aged 9–10, on Tuesday 10 March.', sitFr: 'Vous comparez les deux ateliers et en recommandez un à Emma Clarke pour sa classe de 28 élèves de 9–10 ans, le mardi 10 mars.',
    steps: [['Introduce', 'I have looked at our spring programme.', 'There are two workshops for school groups.'], ['Recommend', 'I recommend Workshop A, “Little Impressionists”.', 'I think it is the best option for your class.'], ['Argue', 'It is for children aged 6 to 11, so it is perfect for your pupils.', 'It is cheaper: €168 for the class, so it is within your budget.'], ['Nuance', 'Workshop B is not possible, because the chapel is closed.', 'However, if it rains, we will use the indoor art room.'], ['Conclude', 'Shall I book it for Tuesday 10 March?', 'What do you think?']],
    models: { a2: 'I recommend Workshop A, “Little Impressionists”. It is for children from 6 to 11, so it is perfect for your pupils. It is cheaper: €168 for the class, so it is within your budget. Workshop B is not possible, because the chapel is closed in March. If it rains, we will use the indoor art room. Shall I book it?',
      b1: 'Having compared our two spring workshops, I recommend “Little Impressionists” for your class. First, it’s designed for children aged 6 to 11, so it’s ideal for your pupils. Second, it’s the cheaper option: €168 for 28 pupils, well within your budget. “Gothic Detectives” isn’t possible anyway, because the chapel will be closed for restoration and the group is limited to 25. The only uncertainty is the weather, but if it rains we’ll move to the indoor art room. Shall I book it for the morning of Tuesday 10 March?' } }
];
let stMedia = null, stTick = null, stUrl = null;
function renderStudio() {
  const i = state.studioIdx = Math.max(0, Math.min(STUDIO.length - 1, state.studioIdx || 0)), s = STUDIO[i], lvl = state.studioLvl === 'b1' ? 'b1' : 'a2';
  $('#studioSel').value = i;
  $('#studioCard').innerHTML = `<div class="studio-head"><div class="studio-ic">${s.icon}</div><div><p class="mini-label">SCENARIO ${i + 1} OF ${STUDIO.length} · PART ${s.part} · ${esc(PART_NAMES[s.part - 1].toUpperCase())}</p><h3>${esc(s.title)}</h3><p>${esc(s.sit)}</p><p class="fr">${esc(s.sitFr)}</p></div></div>
    <ol class="studio-steps">${s.steps.map((st, k) => `<li><span class="st-n">${k + 1}</span><div><b>${esc(st[0])}</b>${st.slice(1).map(ph => `<button type="button" class="st-phrase" data-say="${esc(ph)}">▶ ${esc(ph)}</button>`).join('')}</div></li>`).join('')}</ol>
    <div class="model-box studio-model"><div class="model-head"><div><p class="mini-label">MODEL ANSWER</p><h3>Listen, then say it in your own words</h3></div><div class="level-switch" id="studioLevels"><button type="button" data-sl="a2" class="${lvl === 'a2' ? 'active' : ''}">A2</button><button type="button" data-sl="b1" class="${lvl === 'b1' ? 'active' : ''}">B1</button></div></div>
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
      out.innerHTML = `<audio controls src="${stUrl}"></audio><a class="btn ghost compact" href="${stUrl}" download="Mireille-scenario-${s.id}.${ext}">⬇ Download</a>`; btn.textContent = '🎙 Record again'; clk.textContent = `Recorded · ${fmt(sec)} — listen and compare with the model.`; };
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
const SKILLS = ['A2.2 ACCUEIL DE VISITEURS – Présenter des services ou équipements à un visiteur', 'A2.2 VISITES DE SITES – Répondre à des questions simples sur le site visité', 'A2.2 TÉLÉPHONE – Gérer des appels sur des sujets familiers et demander des clarifications', 'A2.2 MAILS – Répondre à des mails courants avec des formules adaptées', 'A2.2 PRÉSENTATIONS – Donner une présentation courte sur un sujet familier', '1- Préparation au test'];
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
  const studio = STUDIO.filter(x => state.studio[x.id]).length;
  return { parts, sim, hunt, studio, tour: Object.keys(state.tour).length, setup: Object.keys(state.setup).length };
}
const ROUTE = [['#profile', 'Profile', 'Your project & intro'], ['#tour', 'Process & screen', '12 steps · 8 zones'], ['#method', 'The method', '6 moves'], ['#part1', 'Part 1', 'Accueil'], ['#part2', 'Part 2', 'Transcription'], ['#part3', 'Part 3', 'Transmission'], ['#part4', 'Part 4', 'Exploitation'], ['#clinic', 'Clinic & games', 'Your rules'], ['#studio', 'Scenario studio', '9 situations'], ['#simulation', 'Simulation', '8 tasks'], ['#report', 'Report', 'Evaluation']];
function updateAll() {
  if (!runners.sim) return;
  const c = collect();
  const done = [P().touched, c.tour >= 6 && c.setup >= 6, state.methodOk, ...c.parts.map(x => x.r.finished), (Object.keys(state.hunt.tried).length >= HUNT.length || state.mem.wins > 0), c.studio >= 5, c.sim.finished, state.stars > 0];
  $('#routeGrid').innerHTML = ROUTE.map((r, i) => `<a href="${r[0]}" class="${done[i] ? 'done' : ''}"><span>${done[i] ? '✓' : String(i + 1).padStart(2, '0')}</span><strong>${r[1]}</strong><small>${r[2]}</small></a>`).join('');
  const pct = Math.round(done.filter(Boolean).length / done.length * 100);
  $('#routeBar').style.width = pct + '%'; $('#progressPill').textContent = pct + '% complete';
  c.parts.forEach((x, i) => { const s = $('#part' + (i + 1)); $('#pill-p' + (i + 1)).textContent = x.pct + '% · task ' + Math.min(x.r.done + (x.r.finished ? 0 : 1), x.r.total) + '/' + x.r.total; $('.g-score', s).textContent = `${x.g} / ${x.gt} correct`; $('.o-score', s).textContent = `${x.o} / ${x.ot} correct`; });
  $('#simPill').textContent = c.sim.finished ? `${c.sim.ok}/${c.sim.obj} objective · ${c.sim.oral}/${c.sim.oralTotal} oral` : c.sim.done ? `In progress · ${c.sim.done}/${c.sim.total}` : 'Not started';
  $('#gamesPill').textContent = `Error hunter ${c.hunt}/${HUNT.length} · Memory wins ${state.mem.wins}`;
  $('#reportGrid').innerHTML = c.parts.map((x, i) => `<article><span>Part ${i + 1} · ${esc(PART_NAMES[i])}</span><strong>${x.r.ok}/${x.r.obj}</strong><small>exam tasks · grammar ${x.g}/${x.gt} · order ${x.o}/${x.ot}</small></article>`).join('') +
    `<article><span>Full simulation</span><strong>${c.sim.ok}/${c.sim.obj}</strong><small>objective · oral ${c.sim.oral}/${c.sim.oralTotal} · ${c.sim.mode === 'exam' ? 'exam conditions' : 'guided'}</small></article><article><span>Scenario studio</span><strong>${c.studio}/${STUDIO.length}</strong><small>scenarios practised aloud</small></article><article><span>Error hunter</span><strong>${c.hunt}/${HUNT.length}</strong><small>first-try corrections</small></article><article><span>Memory match</span><strong>${state.mem.best ?? '—'}</strong><small>best number of moves</small></article><article><span>Learner rating</span><strong>${state.stars ? '★'.repeat(state.stars) : '—'}</strong><small>${esc(state.helped || 'satisfaction')}</small></article>`;
}
function reportLines() {
  const c = collect(), p = P();
  return ['SPEAKEASYTISHA · MIREILLE · LILATE IA EXAM PREPARATION', 'Independent training — not an official LILATE result.', '',
    `Set-up choices: ${({ emploi: 'Je recherche un emploi', poste: 'Je suis en poste', etudiant: 'Je suis étudiante', retraite: 'Je suis à la retraite' })[p.sit]} · ${ROLES[p.role].short} · ${SECTORS[p.sector][0].replace(' ★', '')} · organisation: ${p.club || '—'} · website: ${p.site || '—'} · English contacts: ${CONTACTS[p.contacts][0].replace(' ★', '')}`, '',
    ...c.parts.map((x, i) => `Part ${i + 1} – ${PART_NAMES[i]}: exam tasks ${x.r.ok}/${x.r.obj} (${x.r.done}/${x.r.total} done) · grammar ${x.g}/${x.gt} · word order ${x.o}/${x.ot}`),
    `Scenario studio: ${c.studio}/${STUDIO.length} scenarios practised aloud`,
    `Full simulation (${c.sim.mode === 'exam' ? 'exam conditions' : 'guided'}): ${c.sim.ok}/${c.sim.obj} objective · oral ${c.sim.oral}/${c.sim.oralTotal} · ${c.sim.finished ? 'completed' : `${c.sim.done}/${c.sim.total} tasks`}`,
    `Error hunter: ${c.hunt}/${HUNT.length} first try · Memory best: ${state.mem.best ?? '—'} moves`, '',
    'ÉVALUATION', `Compétences: ${state.evalSkills.map(i => SKILLS[i]).join(' | ')}`, `Modalités: ${state.evalModes.map(i => MODES[i]).join(', ')}`, `Niveau d’acquisition: ${state.evalLevel}`, `Observations: ${state.evalNotes || '—'}`, '',
    'LEARNER FEEDBACK', `Rating: ${state.stars || '—'}/5 · Helped most: ${state.helped || '—'}`, `Comment: ${state.comment || '—'}`, '', `Lesson: ${state.evalUrl}`, `Generated: ${new Date().toLocaleString()}`];
}
function trackLine() {
  const contenu = `${state.evalUrl} · LILATE IA – préparation à l’examen (profil médiatrice culturelle – patrimoine & musées) : 1. Profil & choix du métier 2. Déroulé & interface 3. Méthode 4. Accueil et interaction 5. Recueil et transcription 6. Recueil et transmission 7. Recueil et exploitation 8. Grammaire & jeux 9. Studio de scénarios 10. Simulation complète`;
  return [new Date().toLocaleDateString('fr-FR'), '1- Préparation au test', contenu, state.evalSkills.map(i => SKILLS[i]).join(', '), state.evalModes.map(i => MODES[i]).join(', '), state.evalLevel, state.evalNotes || ''].map(v => String(v).replace(/[\t\n]/g, ' ')).join('\t');
}
function download(text, name, type) { const blob = new Blob([text], { type }); const url = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 600); }
$('#dlTxt').addEventListener('click', () => { download(reportLines().join('\n'), 'Mireille-LILATE-Prep-Report.txt', 'text/plain;charset=utf-8'); $('#reportMsg').textContent = 'TXT report downloaded.'; });
$('#dlHtml').addEventListener('click', () => {
  const lines = reportLines();
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Mireille · LILATE IA · Report</title><style>body{font-family:Arial,sans-serif;background:#f5faf7;color:#14201c;margin:0;padding:32px}.w{max-width:860px;margin:auto}.h{background:#173c31;color:#fff;border-radius:20px;padding:26px}.h span{color:#74ebc7}section{background:#fff;border:1px solid #d8e6df;border-radius:16px;padding:18px;margin-top:14px}p{margin:6px 0}</style></head><body><div class="w"><div class="h"><small>SPEAKEASYTISHA · LILATE IA</small><h1>Mireille · <span>LILATE IA exam preparation</span></h1><p>Independent training report — not an official LILATE or CEFR result.</p></div><section>${lines.slice(3).map(l => l ? `<p>${esc(l)}</p>` : '<br>').join('')}</section></div></body></html>`;
  download(html, 'Mireille-LILATE-Prep-Report.html', 'text/html;charset=utf-8'); $('#reportMsg').textContent = 'Readable report downloaded — open it in any browser.';
});
const copy = async (t, ok) => { try { await navigator.clipboard.writeText(t); $('#reportMsg').textContent = ok; toast(ok); } catch { $('#reportMsg').textContent = 'Copy is not available in this browser — use a download button.'; } };
$('#copyReport').addEventListener('click', () => copy(reportLines().join('\n'), 'Results copied.'));
$('#copyTrack').addEventListener('click', () => copy(trackLine(), 'Fiche line copied — paste it into the spreadsheet row.'));

renderProfile();
updateAll();
window.addEventListener('beforeunload', save);
})();