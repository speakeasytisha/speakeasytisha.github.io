/* =========================================================
   Véronique · LILATE IA · My Exam Preparation · SpeakEasyTisha
   Independent training simulation — original content.
   1. Helpers  2. Job title  3. Opening screens  4. Answer card
   5. Introduction  6. Test screen & method  7. Four parts
   8. Exam runner  9. Rules & games  10. Scenarios  11. Report
   ========================================================= */
(() => {
'use strict';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const norm = s => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[’']/g, "'").replace(/[^a-z0-9'€:. -]+/g, ' ').replace(/\s+/g, ' ').trim();
const shuffle = a => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
const fmt = s => `${String(Math.floor(Math.max(0, s) / 60)).padStart(2, '0')}:${String(Math.max(0, s) % 60).padStart(2, '0')}`;
const toast = msg => { const t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove('show'), 3200); };

/* ---------------- State (saved on this device only) ---------------- */
const STORE = 'veronique_lilate_ia_prep_v1';
const defaults = () => ({
  profile: { role: '', level: '', sit: '', job: '', sector: '', company: '', site: '', size: '', team: '', contacts: '', years: '', likes: 'families', why: 'both' },
  page: 'home', screen: 0, screens: {}, photo: null, rules: {}, ready: {},
  v: 2, introLvl: '30', introSaid: false, follow: {},
  gq: {}, order: {}, runs: {}, tour: {}, methodOk: false, studio: {}, studioIdx: 0, studioLvl: 'a2',
  hunt: { first: {}, tried: {}, idx: 0 }, mem: { wins: 0, best: null },
  evalSkills: [0, 1, 2, 3, 4], evalModes: [0, 1, 2, 3], evalLevel: 'En cours', evalNotes: '', evalUrl: 'https://speakeasytisha.github.io/Veronique/Lilate/Lesson_1/Lesson_1/index.html',
  stars: 0, helped: '', comment: '', font: 16, fr: true, voice: 'en-GB', rate: '0.9'
});
let state = defaults();
try { const raw = localStorage.getItem(STORE); if (raw) { const s = JSON.parse(raw); state = { ...state, ...s, profile: { ...state.profile, ...(s.profile || {}) }, hunt: { ...state.hunt, ...(s.hunt || {}) }, mem: { ...state.mem, ...(s.mem || {}) } }; } } catch { }
/* Version 2: the grammar questions and the error hunter are new, so their old answers are cleared. Everything else is kept. */
try { const raw = JSON.parse(localStorage.getItem(STORE) || 'null'); if (raw && raw.v !== 2) { const d = defaults(); state.v = 2; state.gq = d.gq; state.hunt = d.hunt; state.introLvl = d.introLvl; if (state.evalUrl === 'https://speakeasytisha.github.io/Veronique/LILATE_My_Exam/index.html') state.evalUrl = d.evalUrl; } } catch { }
let wiping = false;
const save = () => { if (wiping) return; try { localStorage.setItem(STORE, JSON.stringify(state)); } catch { } };
const P = () => state.profile;

/* ---------------- Speech (manual only, English voices only) ---------------- */
let voices = [], speakId = 0;
const loadVoices = () => { try { voices = speechSynthesis.getVoices(); } catch { voices = []; } };
if ('speechSynthesis' in window) { loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; }
const sentences = t => (String(t).match(/[\s\S]+?(?:[.!?…]+(?=\s+[A-Z“"])|$)/g) || [t]).map(x => x.trim()).filter(Boolean);
/* Long texts are read sentence by sentence: some browsers stop after about 15 seconds otherwise. */
function speak(text, onend) {
  if (!('speechSynthesis' in window)) { toast('Audio is not available in this browser.'); if (onend) onend(); return; }
  const id = ++speakId; speechSynthesis.cancel();
  const lang = $('#voiceSel').value, rate = Number($('#rateSel').value) || .9;
  const tag = x => String(x.lang || '').replace('_', '-');
  const v = voices.find(x => tag(x) === lang) || voices.find(x => /^en/i.test(tag(x)));
  if (voices.length && !v) toast('No English voice is installed on this device, so the accent may sound wrong.');
  const list = sentences(String(text).replace(/ [·/] /g, ', ').replace(/_+/g, '…').replace(/\([^)]*\)/g, ''));
  const next = i => {
    if (id !== speakId) return;
    if (i >= list.length) { if (onend) onend(); return; }
    const u = new SpeechSynthesisUtterance(list[i]); u.lang = lang; u.rate = rate; if (v) u.voice = v;
    u.onend = () => next(i + 1); u.onerror = () => { if (id === speakId && onend) onend(); };
    speechSynthesis.speak(u);
  };
  next(0);
}
const hush = () => { speakId++; try { speechSynthesis.cancel(); } catch { } };
document.addEventListener('click', e => { const b = e.target.closest('[data-say]'); if (b) speak(b.dataset.say); });

/* ---------------- One recorder for the introduction, follow-ups and scenarios ---------------- */
let rec = null;
const stopRec = () => { if (rec && rec.state === 'recording') rec.stop(); };
async function recordInto(btn, clock, out, file, onDone, max = 60) {
  if (rec && rec.state === 'recording') { rec.stop(); return; }
  if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') { toast('Recording is not available here. Say your answer aloud, then tick the box.'); return; }
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true }); const chunks = []; let sec = 0, tick = null;
    const r = rec = new MediaRecorder(stream);
    r.ondataavailable = e => { if (e.data.size) chunks.push(e.data); };
    r.onstop = () => {
      clearInterval(tick); stream.getTracks().forEach(x => x.stop());
      const url = URL.createObjectURL(new Blob(chunks, { type: r.mimeType || 'audio/webm' })), ext = (r.mimeType || '').includes('mp4') ? 'm4a' : 'webm';
      out.innerHTML = `<audio controls src="${url}"></audio><a class="btn ghost compact" href="${url}" download="Veronique-${file}.${ext}">⬇ Download</a>`;
      btn.textContent = '🎙 Record again'; clock.textContent = `Recorded · ${fmt(sec)}. Listen and compare with the model.`; if (onDone) onDone();
    };
    r.start(); btn.textContent = '■ Stop'; clock.textContent = `00:00 / ${fmt(max)}`;
    tick = setInterval(() => { sec++; clock.textContent = `${fmt(sec)} / ${fmt(max)}`; if (sec >= max && r.state === 'recording') r.stop(); }, 1000);
  } catch { toast('The microphone is blocked. Say your answer aloud, then tick the box.'); }
}

/* ---------------- Global controls ---------------- */
$('#gateCheck').addEventListener('change', e => $('#gateBtn').disabled = !e.target.checked);
$('#gateBtn').addEventListener('click', () => { $('#gate').classList.add('accepted'); window.scrollTo(0, 0); });
const frToggle = $('#frToggle');
frToggle.checked = state.fr !== false; document.body.classList.toggle('fr-off', !frToggle.checked);
frToggle.addEventListener('change', () => { state.fr = frToggle.checked; document.body.classList.toggle('fr-off', !state.fr); save(); });
$('#voiceSel').value = state.voice; $('#rateSel').value = state.rate;
$('#voiceSel').addEventListener('change', e => { state.voice = e.target.value; save(); });
$('#rateSel').addEventListener('change', e => { state.rate = e.target.value; save(); });
const setFont = () => document.documentElement.style.setProperty('--font-size', state.font + 'px'); setFont();
$$('[data-font]').forEach(b => b.addEventListener('click', () => { const d = +b.dataset.font; state.font = d === 0 ? 16 : Math.max(14, Math.min(21, state.font + d)); setFont(); save(); }));
$('#printBtn').addEventListener('click', () => window.print());
$('#resetAll').addEventListener('click', () => { if (!confirm('Delete all your answers and progress on this page?')) return; wiping = true; try { localStorage.removeItem(STORE); } catch { } location.hash = ''; location.reload(); });

/* =========================================================
   STEP 1 · CHOOSE MY JOB TITLE
   ========================================================= */
const ROLES = {
  manager: { badge: '★ Best match', cls: 'best', title: 'Responsable commerciale – résidences seniors', en: 'Sales manager · senior residences', job: 'the sales manager',
    why: 'It shows the two sides of your job: you find new residents and you lead a sales team. You know these situations already.',
    fr: 'Ce titre montre vos deux missions : trouver de nouveaux résidents et encadrer une équipe commerciale.',
    expect: ['A family calls about an apartment for a parent', 'You explain a new procedure to your team', 'You read a sales table and give your opinion', 'You write to a family after a tour'] },
  adviser: { badge: 'Possible', cls: 'ok', title: 'Conseillère commerciale – résidences seniors', en: 'Sales adviser · senior residences', job: 'a sales adviser',
    why: 'A good choice if this is the title on your contract. You will probably get more client calls and fewer team situations.',
    fr: 'Un bon choix si c’est le titre de votre contrat : plus d’appels clients, moins de situations d’équipe.',
    expect: ['A family asks about prices and services', 'You organise a tour', 'A client hesitates or complains'] },
  director: { badge: 'Only if it is true', cls: 'ok', title: 'Directrice de résidence seniors', en: 'Residence director', job: 'the residence director',
    why: 'The test may ask about staff, budgets, safety and the building. This is more than your job, and the vocabulary is harder.',
    fr: 'Le test pourrait parler de personnel, de budget, de sécurité et du bâtiment : c’est plus large que votre métier.',
    expect: ['A problem with staff planning', 'A safety inspection', 'A yearly budget to present'] },
  care: { badge: '✗ Avoid', cls: 'no', title: 'Métier du soin – EHPAD / santé', en: 'Care worker · nursing home', job: 'a care worker',
    why: 'You work with older people, but you are not a nurse. This choice could bring medical words that you never use.',
    fr: 'Vous travaillez auprès de personnes âgées, mais vous n’êtes pas soignante. Vous auriez du vocabulaire médical.',
    expect: ['Medicine and treatments', 'A patient’s medical file', 'A doctor gives instructions'] }
};
function renderAdvisor() {
  $('#advisorGrid').innerHTML = Object.entries(ROLES).map(([k, r]) => `<article class="adv ${r.cls} ${k === P().role ? 'chosen' : ''}"><div class="adv-top"><span class="adv-badge">${r.badge}</span></div><h4 lang="fr">${esc(r.title)}</h4><p class="tiny">${esc(r.en)}</p><p>${esc(r.why)}</p><p class="fr">${esc(r.fr)}</p><p class="mini-label">SITUATIONS YOU COULD GET</p><ul>${r.expect.map(e => `<li>${esc(e)}</li>`).join('')}</ul><button type="button" class="btn ${k === P().role ? 'primary' : 'ghost'} compact" data-pick="${k}" aria-pressed="${k === P().role}">${k === P().role ? '✓ My choice' : 'Choose this title'}</button></article>`).join('');
  $$('[data-pick]').forEach(b => b.addEventListener('click', () => {
    const k = b.dataset.pick, old = ROLES[P().role]?.title;
    P().role = k;
    if (k !== 'care' && (!P().job.trim() || P().job === old)) P().job = ROLES[k].title;
    save(); renderAdvisor(); renderScreen(); renderCard(); renderIntro(); updateAll();
    toast(k === 'care' ? 'Think again: choose the job you really do today.' : 'Saved. Your job title is now on screen 5.');
    $(`[data-pick="${k}"]`)?.focus({ preventScroll: true });
  }));
}

/* =========================================================
   STEP 2 · THE 12 OPENING SCREENS
   The order follows the official LILATE IA guide. The look is our own.
   ========================================================= */
const OPT = {
  sit: { poste: '🏢 Je suis en poste', emploi: '🔍 Je recherche un emploi', etudiant: '🎓 Je suis étudiant(e)', retraite: '🌿 Je suis à la retraite' },
  level: { A1: 'A1', A2: 'A2', B1: 'B1', B2: 'B2', C1: 'C1', C2: 'C2' },
  sector: { seniors: 'Résidences seniors / services aux personnes âgées', immo: 'Immobilier', sante: 'Santé / soins', tourisme: 'Tourisme / hôtellerie' },
  size: { xs: 'Moins de 10 salariés', s: '10 à 49 salariés', m: '50 à 249 salariés', l: '250 salariés et plus' },
  team: { oui: 'Oui', non: 'Non' },
  contacts: { familles: 'Familles et futurs résidents', collegues: 'Collègues / siège international', partenaires: 'Partenaires et fournisseurs', aucun: 'Personne pour le moment' }
};
function fieldFb(k) {
  const v = String(P()[k] || '').trim(); if (!v) return ['', '', ''];
  const ok = (en, fr) => ['ok', '✓ ' + en, fr], look = (en, fr) => ['look', '⚠ ' + en, fr];
  switch (k) {
    case 'level': return v === 'B1' ? ok('Yes. B1 is your level, and the certificate starts at B1.', 'Oui : B1 est votre niveau, et le certificat commence à B1.')
      : v[0] === 'A' ? look('Too low. You are at B1.1, and the first questions would be too easy.', 'Trop bas : vous êtes en B1.1 et les premières questions seraient trop faciles.') : look('Too high for now. The first questions could be too difficult and make you lose confidence.', 'Trop élevé pour l’instant : les premières questions pourraient vous déstabiliser.');
    case 'sit': return v === 'poste' ? ok('Yes. You have a job today, so you are “en poste”.', 'Oui : vous avez un emploi aujourd’hui.') : look('This is not your situation today. Choose “Je suis en poste”.', 'Ce n’est pas votre situation : choisissez « Je suis en poste ».');
    case 'job': return /soin|sant|ehpad|infirm/i.test(v) ? look('This title brings medical situations. Give your sales job.', 'Ce titre amène des situations médicales. Indiquez votre métier commercial.')
      : /^(commerciale?|vendeuse)$/i.test(v) ? look('Too short. Add your field: “… – résidences seniors”.', 'Trop court : ajoutez votre domaine, « … – résidences seniors ».')
      : v.length < 12 ? look('Be more precise: job + field.', 'Soyez plus précise : métier + domaine.') : ok('Precise. If your contract has a different title, use that one.', 'Précis. Si votre contrat indique un autre titre, utilisez-le.');
    case 'sector': return v === 'seniors' ? ok('Yes. The situations should stay close to your daily work.', 'Oui : les situations devraient rester proches de votre quotidien.')
      : v === 'sante' ? look('This could bring medical vocabulary.', 'Cela pourrait amener du vocabulaire médical.') : v === 'immo' ? look('Possible, but you could get house sales and building work.', 'Possible, mais vous pourriez avoir des ventes de maisons ou des travaux.') : look('This is not your field.', 'Ce n’est pas votre secteur.');
    case 'company': return ok('This must be your employer, exactly as it is written officially.', 'Le nom de votre employeur, écrit comme sur les documents officiels.');
    case 'site': return /^(https?:\/\/)?[\w-]+(\.[\w-]+)+(\/\S*)?$/i.test(v) ? ok('Good. Use the company’s website, not your LinkedIn page.', 'Le site de l’entreprise, pas votre page LinkedIn.') : look('Check the address. It looks like this: https://www.company.fr', 'Vérifiez l’adresse. Exemple : https://www.entreprise.fr');
    case 'size': return ok('Think about the whole company, not only your residence. Check the number if you are not sure.', 'Pensez à toute l’entreprise, pas seulement à votre résidence. Vérifiez si vous hésitez.');
    case 'team': return v === 'oui' ? ok('Yes. You lead a sales team, so prepare team-meeting phrases (Part 3).', 'Oui : vous encadrez une équipe commerciale. Préparez les phrases de réunion (partie 3).') : look('You told us that you lead a sales team. Choose “Oui” if this is still true.', 'Vous encadrez une équipe commerciale : choisissez « Oui » si c’est toujours vrai.');
    case 'contacts': return v === 'aucun' ? look('Choose the people you could speak to in English. Families are a good choice.', 'Choisissez les personnes avec qui vous pourriez parler anglais : les familles, par exemple.') : v === 'familles' ? ok('Good choice. This page trains you with English-speaking families.', 'Bon choix : cette page vous entraîne avec des familles anglophones.') : ok('Good, if this is true for you.', 'Bien, si c’est vrai pour vous.');
  }
  return ['', '', ''];
}
const fbHtml = k => { const [c, en, fr] = fieldFb(k); return `<div class="pf-fb ${c}" data-fb="${k}" role="status">${en ? esc(en) + `<span class="fr">${esc(fr)}</span>` : ''}</div>`; };
const choice = k => `<div class="choice-row ${k}" role="group">${Object.entries(OPT[k]).map(([v, l]) => `<button type="button" data-choose="${k}" data-v="${v}" class="${P()[k] === v ? 'active' : ''}" aria-pressed="${P()[k] === v}">${esc(l)}</button>`).join('')}</div>`;
const field = (label, en, inner, k) => `<div class="pf-field"><div class="pf-label"><strong lang="fr">${esc(label)}</strong><small>${esc(en)}</small></div>${inner}${fbHtml(k)}</div>`;
const sel = k => `<select data-set="${k}"><option value="">Choisir…</option>${Object.entries(OPT[k]).map(([v, l]) => `<option value="${v}" ${P()[k] === v ? 'selected' : ''}>${esc(l)}</option>`).join('')}</select>`;
const inp = (k, ph) => `<input type="text" data-set="${k}" value="${esc(P()[k])}" placeholder="${esc(ph)}" autocomplete="off" spellcheck="false">`;

const RULES_GAME = [
  ['Open a translator in another tab', false, 'Changing tab is detected.'], ['Give a short, simple answer', true, 'A short answer is better than no answer.'],
  ['Keep the camera and the microphone on', true, 'They stay on during the whole test.'], ['Ask a colleague to help you', false, 'You must be alone on the screen.'],
  ['Correct yourself when you speak', true, 'Say “Sorry, I mean…” and continue.'], ['Read your notes from this page', false, 'No notes during the test. Learn the phrases before.'],
  ['Look at the timer', true, 'Every question has its own timer.'], ['Answer a phone call', false, 'Put your phone away after the identity check.']
];
const PHOTOS = [['😎', 'A holiday photo with sunglasses', 'Your eyes must be visible. Choose another photo.', false], ['🙂', 'A recent, clear photo on a plain background', 'Yes! Recent, clear, plain background. It will appear on your certificate.', true], ['👨‍👩‍👧', 'A family photo', 'Only you must be in the photo. Choose another one.', false]];

const SCREENS = [
  { ic: '🔐', t: 'Log in and start', fr: 'Connexion', see: 'Your personal area on app.lilate.org, with a button « Commencer le test ».', doit: 'Log in with your email and password, then click the button.', tip: 'Create your password a few days before the test, not on the day.',
    body: () => `<h4 lang="fr">Bonjour Véronique</h4><p lang="fr">Votre test d’anglais est prêt.</p><button type="button" class="scr-btn" data-next lang="fr">Commencer le test</button>` },
  { ic: '✉️', t: 'Enter the code', fr: 'Code reçu par e-mail', see: 'A box for a verification code. The code arrives by email.', doit: 'Open the email, then type the code.', tip: 'Open your mailbox before you start, so you find the code quickly.',
    body: () => `<div class="mail"><small lang="fr">E-mail d’entraînement</small><p lang="fr">Votre code de vérification : <b>482 913</b></p></div><label class="scr-label" lang="fr">Saisissez le code<input type="text" id="codeInp" inputmode="numeric" maxlength="7" placeholder="000 000" autocomplete="off"></label><p class="pf-fb" id="codeFb" role="status"></p>` },
  { ic: '🪪', t: 'Check your personal details', fr: 'Informations personnelles', see: 'Your name and personal information.', doit: 'Check every line. Your name must be the same as on your ID card.', tip: 'If there is a mistake, stop and contact your training centre before you continue.',
    body: () => `<dl class="scr-dl"><div><dt lang="fr">Prénom</dt><dd>Véronique</dd></div><div><dt lang="fr">Nom</dt><dd><em>as on your ID card</em></dd></div><div><dt lang="fr">Date de naissance</dt><dd>•• / •• / ••••</dd></div></dl><p class="tiny">This training page does not ask for your real details.</p><label class="scr-check"><input type="checkbox" data-tick="details" ${state.screens.tick_details ? 'checked' : ''}><span>I will check the spelling and the accents in my name.</span></label>` },
  { ic: '📶', t: 'Choose your starting level', fr: 'Niveau de départ', key: true, see: 'A question about your level in English.', doit: 'Choose B1.', tip: 'If the list shows B1.1, choose B1.1. If your training centre has already chosen a level, check that it is B1.',
    body: () => `<div class="why-level"><p>A2 · too easy for you. Below B1, there is no certificate.<span class="fr"> Trop facile. En dessous de B1, pas de certificat.</span></p><p class="yes"><b>B1 · your level. Choose this one.</b><span class="fr"> Votre niveau : choisissez celui-ci.</span></p><p>B2 · too difficult at the start.<span class="fr"> Trop difficile au début.</span></p><p>Your choice only sets the <b>first questions</b>. If you do very well, your result can be higher.<span class="fr"> Votre choix règle seulement les premières questions : votre résultat peut être plus élevé.</span></p></div>` + field('Votre niveau de départ', 'Your level today', choice('level'), 'level') },
  { ic: '💼', t: 'Describe your job', fr: 'Activité professionnelle', key: true, see: 'Questions about your situation, your job and your field.', doit: 'Be precise: job title + field. The test uses your answer to choose your situations.', tip: 'Use the title that you chose in step 1.',
    body: () => { const s = ROLES[P().role && P().role !== 'care' ? P().role : 'manager'].title; return field('Votre situation actuelle', 'Your situation today', choice('sit'), 'sit') + field('Votre métier', 'Your job title', inp('job', 'Votre métier + votre domaine') + `<button type="button" class="linkish" data-fill="job" data-v="${esc(s)}">Use: ${esc(s)}</button>`, 'job') + field('Secteur d’activité', 'Your field', sel('sector'), 'sector'); } },
  { ic: '🏢', t: 'Describe your company', fr: 'Votre entreprise', key: true, see: 'The company’s name and website, its size, your team and the people you speak to.', doit: 'Copy the exact name and website. Say “Oui” for the team.', tip: 'Find the website and the number of employees this week and write them here.',
    body: () => `<div class="pf-cols">${field('Nom de l’entreprise', 'Company name', inp('company', 'Votre employeur'), 'company')}${field('Site web', 'Company website', inp('site', 'https://www.…'), 'site')}${field('Taille de l’entreprise', 'Number of employees', sel('size'), 'size')}${field('Encadrez-vous une équipe ?', 'Do you lead a team?', choice('team'), 'team')}</div>${field('Vos interlocuteurs en anglais', 'People you speak to in English', sel('contacts'), 'contacts')}` },
  { ic: '♿', t: 'Specific needs', fr: 'Besoins spécifiques', see: 'A question about a disability or another specific need. It is optional.', doit: 'Answer only if this is for you. If not, continue.', tip: 'You can talk to your training centre about this in private.',
    body: () => `<p lang="fr">Avez-vous un besoin particulier à nous signaler ? <em>(facultatif)</em></p><p class="tiny">There is nothing to write on this training page.</p><button type="button" class="scr-btn" data-next lang="fr">Continuer</button>` },
  { ic: '🖼️', t: 'Add your photo', fr: 'Photo de profil', see: 'A box to add a photo.', doit: 'Choose a recent, clear photo on a plain background.', tip: 'The photo appears on your certificate. Prepare the file before the day.',
    body: () => `<p><strong>Which photo is right?</strong></p><div class="photo-row">${PHOTOS.map((p, i) => `<button type="button" data-photo="${i}" class="${state.photo === i ? (p[3] ? 'good' : 'bad') : ''}"><span>${p[0]}</span>${esc(p[1])}</button>`).join('')}</div><p class="pf-fb ${state.photo === null ? '' : PHOTOS[state.photo][3] ? 'ok' : 'look'}" role="status">${state.photo === null ? '' : esc(PHOTOS[state.photo][2])}</p>` },
  { ic: '📱', t: 'Identity check', fr: 'Vérification d’identité', see: 'A button « Accepter et continuer », then a QR code.', doit: 'Scan the QR code with your phone. Take a photo of your ID, front and back, then a selfie. Wait for the computer page to change.', tip: 'Put your ID card and your charged phone next to the computer.',
    body: () => `<div class="id-row"><div class="qr" aria-hidden="true">${Array.from({ length: 49 }, (_, i) => `<i class="${[0, 1, 2, 4, 6, 7, 9, 12, 13, 14, 15, 16, 18, 19, 22, 24, 27, 28, 30, 31, 33, 35, 38, 40, 42, 43, 44, 46, 48].includes(i) ? 'on' : ''}"></i>`).join('')}</div><ol><li>📱 Scan the QR code</li><li>🪪 Photo of my ID: front</li><li>🪪 Photo of my ID: back</li><li>🤳 Selfie</li><li>⏳ Wait, then put the phone away</li></ol></div><p class="tiny">This drawing is not a real code. Nothing is sent.</p>` },
  { ic: '🎧', t: 'Sound, camera, microphone', fr: 'Test technique', see: 'A sound test, your picture, and a bar that moves when you speak.', doit: 'Listen, check your picture, then speak. The bar must move.', tip: 'Use a headset and Google Chrome. Close your other programs first.',
    body: () => `<div class="tech"><div><b>1 · Sound</b><button type="button" class="btn secondary compact" data-say="Hello Véronique. If you can hear me, click the button.">▶ Play the test sound</button></div><div><b>2 · Microphone</b><button type="button" class="btn secondary compact" id="micBtn">🎙 Test my microphone</button><div class="mic-bar"><span id="micBar"></span></div><small class="tiny" id="micMsg">Say: “Hello, my name is Véronique.”</small></div><div><b>3 · Camera</b><p class="tiny">The real test shows your picture here. This page does not use your camera.</p></div></div>` },
  { ic: '📋', t: 'The rules of the test', fr: 'Conditions de surveillance', see: 'The rules, with boxes to tick.', doit: 'Read the rules, tick the boxes and continue.', tip: 'Be alone in a quiet room with an empty desk.',
    body: () => `<p><strong>Allowed or not allowed?</strong></p><div class="rules-game">${RULES_GAME.map((r, i) => { const a = state.rules[i], d = a !== undefined; return `<div class="${d ? (a === r[1] ? 'good' : 'bad') : ''}"><span>${esc(r[0])}${d ? `<small>${a === r[1] ? '✓ Yes,' : '✗ No,'} this is ${r[1] ? 'allowed' : 'not allowed'}. ${esc(r[2])}</small>` : ''}</span><span class="rg-b"><button type="button" data-rule="${i}" data-a="1" aria-label="Allowed: ${esc(r[0])}">👍</button><button type="button" data-rule="${i}" data-a="0" aria-label="Not allowed: ${esc(r[0])}">🚫</button></span></div>`; }).join('')}</div>` },
  { ic: '🎬', t: 'The video, then the test', fr: 'Vidéo et lancement', see: 'A short video shows the texts, the sounds and the recordings. Then you start the test.', doit: 'Watch the video to the end. Breathe. Start.', tip: 'You can’t pause the test, so drink some water before.',
    body: () => `<div class="vid" aria-hidden="true">▶</div><ul class="three"><li><b>30 to 40 min</b> in total</li><li><b>4 parts</b> of about 7 minutes</li><li><b>1 timer</b> for each question</li></ul><button type="button" class="scr-btn" data-finish>I know the opening screens ✓</button>` }
];
let micStream = null, micRaf = null;
function stopMic() { cancelAnimationFrame(micRaf); if (micStream) { micStream.getTracks().forEach(t => t.stop()); micStream = null; } }
async function testMic() {
  if (micStream) { stopMic(); $('#micBtn').textContent = '🎙 Test my microphone'; return; }
  if (!navigator.mediaDevices?.getUserMedia) { $('#micMsg').textContent = 'The microphone is not available in this browser.'; return; }
  try {
    micStream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const ctx = new (window.AudioContext || window.webkitAudioContext)(), an = ctx.createAnalyser(); ctx.createMediaStreamSource(micStream).connect(an); const buf = new Uint8Array(an.fftSize); let peak = 0;
    $('#micBtn').textContent = '■ Stop';
    const loop = () => { const bar = $('#micBar'); if (!bar || !micStream) { stopMic(); ctx.close(); return; } an.getByteTimeDomainData(buf); const lv = Math.max(...buf.map(x => Math.abs(x - 128))) / 128; peak = Math.max(peak, lv); bar.style.width = Math.min(100, lv * 180) + '%'; if (peak > .12) $('#micMsg').textContent = '✓ Your microphone works.'; micRaf = requestAnimationFrame(loop); }; loop();
  } catch { $('#micMsg').textContent = 'The microphone is blocked. Click the lock next to the web address and allow it.'; }
}
const setScreen = i => { hush(); stopMic(); state.screen = Math.max(0, Math.min(SCREENS.length - 1, i)); save(); renderScreen(); updateAll(); const y = $('#setupApp').getBoundingClientRect().top; if (y < 0) $('#setupApp').scrollIntoView({ block: 'start' }); };
const nextScreen = () => { state.screens[state.screen] = true; setScreen(state.screen + 1); };
function renderScreen() {
  const i = state.screen, s = SCREENS[i];
  $('#setupApp').innerHTML = `<div class="scr-rail" role="group" aria-label="Opening screens">${SCREENS.map((x, k) => `<button type="button" data-go="${k}" class="${k === i ? 'now' : ''} ${state.screens[k] ? 'done' : ''}" ${k === i ? 'aria-current="step"' : ''}><span>${state.screens[k] ? '✓' : k + 1}</span><em>${x.ic} ${esc(x.t)}</em></button>`).join('')}</div>
  <div class="scr-main"><div class="scr-window"><div class="scr-bar"><i></i><i></i><i></i><span>TRAINING SCREEN ${i + 1} / 12 · <b lang="fr">${esc(s.fr)}</b></span></div><div class="scr-body">${s.body()}</div></div>
  <aside class="scr-coach">${s.key ? '<span class="key-tag">★ Important for your exam</span>' : ''}<h3>${s.ic} ${esc(s.t)}</h3><p><b>You see</b> ${esc(s.see)}</p><p><b>You do</b> ${esc(s.doit)}</p><p class="setup-tip">💡 ${esc(s.tip)}</p><button type="button" class="btn secondary compact" data-say="${esc(s.t + '. ' + s.doit + ' ' + s.tip)}">▶ Listen</button></aside>
  <div class="scr-nav"><button type="button" class="btn ghost" data-go="${i - 1}" ${i ? '' : 'disabled'}>← Previous screen</button><button type="button" class="btn primary" ${i < 11 ? 'data-next' : 'data-finish'}>${i < 11 ? 'Next screen →' : 'See my answer card →'}</button></div></div>`;
  const r = $('#setupApp');
  $$('[data-go]', r).forEach(b => b.addEventListener('click', () => setScreen(+b.dataset.go)));
  $$('[data-next]', r).forEach(b => b.addEventListener('click', nextScreen));
  $$('[data-finish]', r).forEach(b => b.addEventListener('click', () => { state.screens[11] = true; save(); renderScreen(); goPage('card'); }));
  $$('[data-choose]', r).forEach(b => b.addEventListener('click', () => { setP(b.dataset.choose, b.dataset.v); $$(`[data-choose="${b.dataset.choose}"]`, r).forEach(x => { x.classList.toggle('active', x === b); x.setAttribute('aria-pressed', x === b); }); }));
  $$('select[data-set]', r).forEach(x => x.addEventListener('change', () => setP(x.dataset.set, x.value)));
  $$('input[data-set]', r).forEach(x => x.addEventListener('input', () => setP(x.dataset.set, x.value)));
  $$('[data-fill]', r).forEach(b => b.addEventListener('click', () => { setP(b.dataset.fill, b.dataset.v); $(`input[data-set="${b.dataset.fill}"]`, r).value = b.dataset.v; }));
  $$('[data-tick]', r).forEach(c => c.addEventListener('change', () => { state.screens['tick_' + c.dataset.tick] = c.checked; save(); }));
  $$('[data-photo]', r).forEach(b => b.addEventListener('click', () => { state.photo = +b.dataset.photo; save(); renderScreen(); }));
  $$('[data-rule]', r).forEach(b => b.addEventListener('click', () => { state.rules[b.dataset.rule] = b.dataset.a === '1'; save(); renderScreen(); }));
  const ci = $('#codeInp', r); if (ci) ci.addEventListener('input', () => { const v = ci.value.replace(/\D/g, ''), f = $('#codeFb', r); if (v.length < 6) { f.textContent = ''; f.className = 'pf-fb'; } else { const ok = v === '482913'; f.className = 'pf-fb ' + (ok ? 'ok' : 'look'); f.textContent = ok ? '✓ Code accepted. Continue to the next screen.' : '⚠ Check the code and try again.'; } });
  const mb = $('#micBtn', r); if (mb) mb.addEventListener('click', testMic);
}
function setP(k, v) { P()[k] = v; save(); const b = $(`[data-fb="${k}"]`); if (b) b.outerHTML = fbHtml(k); renderCard(); renderIntro(); updateAll(); }

/* =========================================================
   STEP 3 · MY ANSWER CARD + READY CHECKLIST
   ========================================================= */
const KEYS = ['level', 'sit', 'job', 'sector', 'company', 'site', 'size', 'team', 'contacts'];
const cardRows = () => { const p = P(), o = (k) => OPT[k][p[k]]; return [['Niveau de départ', o('level'), 3], ['Situation actuelle', o('sit')?.replace(/^\S+ /, ''), 4], ['Métier', p.job, 4], ['Secteur d’activité', o('sector'), 4], ['Entreprise', p.company, 5], ['Site web', p.site, 5], ['Taille de l’entreprise', o('size'), 5], ['Encadrement d’équipe', o('team'), 5], ['Interlocuteurs en anglais', o('contacts'), 5]]; };
const missing = () => KEYS.filter(k => !String(P()[k] || '').trim()).length;
const warnings = () => KEYS.filter(k => fieldFb(k)[0] === 'look');
function renderCard() {
  const m = missing(), w = warnings();
  $('#cardStatus').className = 'pf-fb ' + (m || w.length ? 'look' : 'ok');
  $('#cardStatus').textContent = m ? `⚠ ${m} answer${m > 1 ? 's are' : ' is'} missing. Click a line to complete it.` : w.length ? `⚠ Complete, but look again at ${w.length} answer${w.length > 1 ? 's' : ''}.` : '✓ Your card is complete and consistent.';
  $('#answerCard').innerHTML = cardRows().map(([l, v, s]) => `<button type="button" data-edit="${s}"><span lang="fr">${esc(l)}</span><strong lang="fr">${v ? esc(v) : '<em>To complete</em>'}</strong><i aria-hidden="true">✎</i></button>`).join('');
  $$('[data-edit]').forEach(b => b.addEventListener('click', () => { state.screen = +b.dataset.edit; save(); renderScreen(); goPage('setup'); }));
}
$('#cardCopy').addEventListener('click', async () => { const t = 'LILATE IA · Ma fiche réponse · Véronique\n' + cardRows().map(([l, v]) => `${l} : ${v || '…'}`).join('\n'); try { await navigator.clipboard.writeText(t); toast('Your card is copied.'); } catch { toast('Copy is not available. Use Print instead.'); } });
$('#cardPrint').addEventListener('click', () => window.print());
const READY = [['Tisha and I agree on my starting level.', 'Tisha et moi sommes d’accord sur mon niveau de départ.'], ['My answer card is complete.', 'Ma fiche réponse est complète.'], ['I have a computer with Google Chrome, a webcam and a headset.', 'Un ordinateur avec Google Chrome, une webcam et un casque.'], ['My ID, my phone and my photo are ready.', 'Ma pièce d’identité, mon téléphone et ma photo sont prêts.'], ['I know my password and I can open my email.', 'Je connais mon mot de passe et j’ai accès à mes e-mails.'], ['I have one quiet hour, alone in the room.', 'J’ai une heure au calme, seule dans la pièce.']];
$('#readyList').innerHTML = READY.map((r, i) => `<label><input type="checkbox" data-ready="${i}" ${state.ready[i] ? 'checked' : ''}><span>${esc(r[0])}<span class="fr">${esc(r[1])}</span></span></label>`).join('');
$$('[data-ready]').forEach(c => c.addEventListener('change', () => { state.ready[c.dataset.ready] = c.checked; save(); updateAll(); }));

/* =========================================================
   STEP 4 · PRESENT MYSELF
   ========================================================= */
const YEARS = { '': ['', ''], '2': ['two years', 'deux ans'], '5': ['five years', 'cinq ans'], '10': ['ten years', 'dix ans'], '15': ['fifteen years', 'quinze ans'], '20': ['more than twenty years', 'plus de vingt ans'] };
const LIKES = { families: ['I like my job because I help families at an important moment.', 'J’aime mon métier car j’aide les familles à un moment important.'], people: ['I like my job because I meet new people every day.', 'J’aime mon métier car je rencontre de nouvelles personnes chaque jour.'], team: ['I like my job because I work with a great team.', 'J’aime mon métier car je travaille avec une super équipe.'] };
const WHY = { both: ['I’m learning English for my work and because I love travelling, especially to New York.', 'J’apprends l’anglais pour mon travail et parce que j’adore voyager, surtout à New York.'], work: ['I’m learning English because I want to speak with families from other countries.', 'J’apprends l’anglais pour parler avec des familles d’autres pays.'], travel: ['I’m learning English because I love travelling, and I’d like to go back to New York.', 'J’apprends l’anglais car j’adore voyager et j’aimerais retourner à New York.'] };
const SPEAKTO = { familles: ['families and future residents', 'des familles et de futurs résidents'], collegues: ['international colleagues', 'des collègues internationaux'], partenaires: ['partners and suppliers', 'des partenaires et des fournisseurs'] };
[['yearsSel', 'years', YEARS, v => v[0] ? v[0] : 'Choose…'], ['likesSel', 'likes', LIKES, v => v[0].replace('I like my job because ', '')], ['whySel', 'why', WHY, v => v[0]]].forEach(([id, k, o, f]) => { const s = $('#' + id); Object.entries(o).forEach(([v, x]) => s.add(new Option(f(x), v))); s.value = o[P()[k]] ? P()[k] : Object.keys(o)[0]; s.addEventListener('change', () => { P()[k] = s.value; save(); renderIntro(); }); });
function introText(l) {
  const p = P(), job = ROLES[p.role && p.role !== 'care' ? p.role : 'manager'].job, co = p.company.trim(), y = YEARS[p.years]?.[0], lead = p.team === 'non' ? '' : ' I also lead a sales team.';
  const where = co ? `for ${co}. We have residences for older people` : 'for a company that has residences for older people';
  if (l === '15') return `Hello, my name is Véronique. I’m ${job} in a senior residence. I help families find the right apartment.${lead}`;
  if (l === '30') return `Hello, my name is Véronique and I’m ${job}. I work ${where}. On a typical day, I answer enquiries, I meet families and I show them the apartments.${p.team === 'non' ? '' : ' I also lead a sales team: we have a meeting every week and we talk about our results.'}${y ? ` I have been in this job for ${y}.` : ''} ${LIKES[p.likes][0]}`;
  return `Good morning, I’m Véronique and I’m ${job}. I work ${where}. Our residents are independent and have their own apartment, but there is always someone to help them. My role is to find new residents. First, I listen to the family and I ask a few questions. Then I show them the residence, and after the tour, I stay in contact until they make a decision.${p.team === 'non' ? '' : ' I’m also responsible for a sales team, so I organise our meetings and I follow our results.'}${y ? ` I’ve been doing this job for ${y}.` : ''} ${LIKES[p.likes][0]}${SPEAKTO[p.contacts] ? ` In English, I speak with ${SPEAKTO[p.contacts][0]}.` : ''} ${WHY[p.why][0]}`;
}
function introFr(l) {
  const p = P(), co = p.company.trim(), y = YEARS[p.years]?.[1], j = { manager: 'responsable commerciale', adviser: 'conseillère commerciale', director: 'directrice de résidence' }[p.role] || 'responsable commerciale';
  const a = `Bonjour, je m’appelle Véronique. Je suis ${j} ${co ? `chez ${co}` : 'en résidence seniors'}. J’aide les familles à trouver le bon appartement${p.team === 'non' ? '' : ' et j’encadre une équipe commerciale'}.`;
  if (l === '15') return a;
  return `${a} Je réponds aux demandes, je rencontre les familles et je fais visiter la résidence.${y ? ` J’exerce ce métier depuis ${y}.` : ''} ${LIKES[p.likes][1]}${l === '60' ? ' ' + WHY[p.why][1] : ''}`;
}
function renderIntro() {
  $$('#introLevels button').forEach(b => { const on = b.dataset.lvl === state.introLvl; b.classList.toggle('active', on); b.setAttribute('aria-pressed', on); });
  $('#introPill').textContent = ({ 15: 'About 15 seconds', 30: '30 to 40 seconds', 60: '60 to 70 seconds' })[state.introLvl];
  $('#introText').textContent = introText(state.introLvl); $('#introFr').textContent = introFr(state.introLvl);
}
$$('#introLevels button').forEach(b => b.addEventListener('click', () => { state.introLvl = b.dataset.lvl; save(); renderIntro(); }));
$('#introListen').addEventListener('click', () => speak(introText(state.introLvl)));
$('#introRec').addEventListener('click', () => recordInto($('#introRec'), $('#introClock'), $('#introOut'), 'introduction', null, 90));
$('#introSaid').checked = !!state.introSaid;
$('#introSaid').addEventListener('change', e => { state.introSaid = e.target.checked; save(); updateAll(); });

const FOLLOW = [
  { q: 'What do you do on a typical day?', fr: 'Que faites-vous lors d’une journée type ?', frame: 'In the morning, I… Then I… In the afternoon, I…', a: 'In the morning, I read my messages and I call families. Then I have a short meeting with my team. In the afternoon, I do tours of the residence.', b: 'I usually start by reading my messages and calling back the families who contacted us. Then I have a quick meeting with my team to organise the tours. In the afternoon, I meet families, and before I leave, I update our files.', tip: 'Present simple for habits: I call, I meet, I update.' },
  { q: 'What is difficult in your job?', fr: 'Qu’est-ce qui est difficile dans votre métier ?', frame: 'Sometimes, it’s difficult because… So I…', a: 'Sometimes it’s difficult because families are sad or worried. So I listen and I take my time.', b: 'The most difficult moment is when a parent doesn’t want to leave their home, although the family is worried. In this case, I don’t try to sell. I listen, and I suggest a visit or a lunch with our residents.', tip: 'because + sentence · because of + noun' },
  { q: 'Can you tell me about a good moment at work?', fr: 'Racontez un bon moment au travail.', frame: 'Last…, I met… At first, … but after… She was…', a: 'Last year, I met a woman who lived alone. At first, she was afraid. She came for lunch and she met our residents. Two months later, she moved in. She was very happy.', b: 'Last year, I met a woman who lived alone and didn’t want to move. I invited her for lunch, and she talked with our residents all afternoon. Two months later, she moved in. When I saw her at the summer party, she was dancing. It was a wonderful moment.', tip: 'Keep the whole story in the past: was, met, came, moved.' },
  { q: 'What is the difference between your residence and a nursing home?', fr: 'Quelle différence avec un EHPAD ?', frame: 'In a nursing home, people… In our residence, people…', a: 'In a nursing home, people need medical care every day. In our residence, people are independent. They have their own apartment, and they can use our services.', b: 'A nursing home is for people who need medical care every day. Our residents are independent: they have their own apartment and their own furniture, but they can have lunch together, join activities and call someone if they need help.', tip: 'own = à soi: their own apartment.' },
  { q: 'Why are you learning English?', fr: 'Pourquoi apprenez-vous l’anglais ?', frame: 'I’m learning English because… I’d like to…', a: 'I’m learning English because I love travelling. I went to New York and it was fantastic. I’d like to go back and speak more easily.', b: 'I’m learning English for two reasons. First, I love travelling: I went to New York, the people were very kind and I’d like to go back. Second, it’s useful at work when a family from another country calls us.', tip: 'I’d like to + verb · I love + -ing' }
];
$('#followList').innerHTML = FOLLOW.map((f, i) => `<details class="follow" data-f="${i}"><summary><span>${i + 1}</span><b>${esc(f.q)}</b><em class="f-ok">${state.follow[i] ? '✓' : ''}</em></summary><div class="follow-body"><p class="fr">${esc(f.fr)}</p><div class="button-row"><button type="button" class="btn secondary compact" data-say="${esc(f.q)}">▶ Hear the question</button></div><p class="frame"><b>Start like this:</b> ${esc(f.frame)}</p><p class="setup-tip">💡 ${esc(f.tip)}</p>
  <details class="studio-reveal"><summary>👁 Show the model answers (try first!)</summary><p class="model-text"><b>B1</b> · ${esc(f.a)}</p><button type="button" class="btn ghost compact" data-say="${esc(f.a)}">▶ Listen B1</button><p class="model-text"><b>B1+</b> · ${esc(f.b)}</p><button type="button" class="btn ghost compact" data-say="${esc(f.b)}">▶ Listen B1+</button></details>
  <div class="button-row"><button type="button" class="btn primary compact f-rec">🎙 Record my answer</button><span class="tiny f-clock">60 seconds maximum</span></div><div class="f-out"></div><label class="studio-done"><input type="checkbox" class="f-done" ${state.follow[i] ? 'checked' : ''}> I answered aloud</label></div></details>`).join('');
$$('.follow').forEach(d => { const i = d.dataset.f; $('.f-rec', d).addEventListener('click', () => recordInto($('.f-rec', d), $('.f-clock', d), $('.f-out', d), 'question-' + (+i + 1))); $('.f-done', d).addEventListener('change', e => { state.follow[i] = e.target.checked; $('.f-ok', d).textContent = e.target.checked ? '✓' : ''; save(); updateAll(); }); });

/* =========================================================
   STEP 5 · THE TEST SCREEN + THE METHOD
   ========================================================= */
const TOUR = [
  ['① Test time', 'The time since the beginning. The test takes 30 to 40 minutes.', 'Le temps écoulé. Le test dure de 30 à 40 minutes.'],
  ['② The four parts', 'You see where you are: four parts, about seven minutes each.', 'Vous voyez où vous en êtes : quatre parties d’environ sept minutes.'],
  ['③ The situation', 'Who are you? Who are you talking to? What must you do? Read the last sentence twice, because it is the instruction.', 'Qui êtes-vous, à qui parlez-vous, que devez-vous faire ? Lisez deux fois la dernière phrase : c’est la consigne.'],
  ['④ The document', 'A text, a table, an audio message or a video. Look for names, numbers and dates.', 'Un texte, un tableau, un message audio ou une vidéo. Repérez noms, chiffres et dates.'],
  ['⑤ Your answer', 'One answer, several answers, or an open answer. You write the open answer or record your voice.', 'Une réponse, plusieurs réponses, ou une réponse ouverte, écrite ou enregistrée.'],
  ['⑥ Validate', 'Click to send your answer. Check one name or one number first. Never leave the answer empty.', 'Cliquez pour envoyer. Vérifiez d’abord un nom ou un chiffre. Ne laissez jamais la réponse vide.'],
  ['⑦ The timer', 'Every question has a timer. At zero, the next question appears. On this training page, you also see what gives a good answer.', 'Chaque question a un minuteur. À zéro, la question suivante s’affiche. Ici, vous voyez aussi ce qui fait une bonne réponse.'],
  ['⑧ Camera', 'The camera and the microphone stay on. Changing tab is detected. Stay alone in front of the screen.', 'Caméra et micro restent actifs, le changement d’onglet est détecté. Restez seule devant l’écran.']
];
$$('.hot').forEach(h => { const i = +h.dataset.hot; h.setAttribute('aria-label', TOUR[i][0]); if (state.tour[i]) h.classList.add('seen'); h.addEventListener('click', () => { const t = TOUR[i]; $('#tourExplain').innerHTML = `<p class="mini-label">ZONE ${i + 1} OF 8</p><h3>${t[0]}</h3><p>${t[1]}</p><p class="fr">${t[2]}</p><button class="btn secondary compact" type="button" data-say="${esc(t[1])}">▶ Listen</button>`; state.tour[i] = true; h.classList.add('seen'); save(); updateAll(); }); });
const METHOD = [['Read', 'What must you do? Read the last sentence twice.'], ['Time', 'Look at the timer.'], ['Find the facts', 'Who? What? When? How much?'], ['Plan', 'Start, facts, action, check.'], ['Answer', 'Three to five complete sentences.'], ['Validate', 'Check one name or one number.']];
$('#methodGrid').innerHTML = METHOD.map((m, i) => `<article><span>${i + 1}</span><h4>${m[0]}</h4><p>${m[1]}</p></article>`).join('');
$('#methodOk').addEventListener('click', () => { state.methodOk = true; save(); updateAll(); toast('Great. Use these six moves in every task.'); });

/* =========================================================
   CONTENT · THE FOUR PARTS (official LILATE IA part names)
   All people, companies, figures and phone numbers are fictional.
   ========================================================= */
const PARTS = [
/* ---------------- PART 1 ---------------- */
{ n: 1, fr: 'Accueil et interaction', en: 'Welcome & interaction', icon: '👋',
  what: 'You welcome a family, a future resident or a partner — at the residence or on the phone. You say who you are, ask good questions, reformulate the need and propose a next step.',
  whatFr: 'Vous accueillez une famille, un futur résident ou un partenaire, sur place ou au téléphone. Vous vous présentez, vous posez les bonnes questions, vous reformulez le besoin et vous proposez une suite.',
  steps: [['WELCOME', 'Greet, use the person’s name, offer a seat.'], ['PRESENT', 'Your name + your role in one sentence.'], ['ASK', 'Who is it for? When? What matters most?'], ['REFORMULATE', '“So, if I understand correctly…”'], ['PROPOSE', 'A tour, a call, an email + “Is that OK for you?”']],
  vocab: [
    { c: 'The residence', icon: '🏡', items: [['a senior residence / a retirement residence', 'une résidence seniors', 'We have forty-five apartments in our senior residence.'], ['assisted living (US)', 'résidence avec services et aide au quotidien', 'Assisted living means you are independent, but help is available.'], ['a nursing home', 'un EHPAD (⚠ not the same as your residence)', 'We are a residence, not a nursing home.'], ['a one-bedroom apartment', 'un appartement avec une chambre, un T2', 'Your mother would like a one-bedroom apartment.'], ['the ground floor', 'le rez-de-chaussée (US: the first floor)', 'There is a free apartment on the ground floor.'], ['the shared areas', 'les espaces communs', 'The shared areas are the restaurant, the lounge and the garden.']] },
    { c: 'Your job', icon: '💼', items: [['a sales adviser', 'une commerciale, une conseillère (⚠ never “a commercial” = une publicité)', 'I started as a sales adviser.'], ['a sales manager', 'une responsable commerciale', 'I’m the sales manager of the residence.'], ['to lead a team', 'encadrer, diriger une équipe', 'I lead a small sales team.'], ['a future resident', 'un futur résident', 'I meet future residents and their families.'], ['an enquiry', 'une demande de renseignements', 'We receive about ten enquiries a week.'], ['a target', 'un objectif (commercial)', 'Our target is two new residents a month.']] },
    { c: 'Families & needs', icon: '👪', items: [['to live alone', 'vivre seul(e)', 'My father lives alone and we worry about him.'], ['to feel lonely', 'se sentir seul(e)', 'She feels lonely since she moved to France.'], ['to be independent', 'être autonome', 'He is still very independent.'], ['to feel safe', 'se sentir en sécurité', 'Residents feel safe here, day and night.'], ['to move in', 'emménager', 'When would she like to move in?'], ['to make a decision', 'prendre une décision (⚠ not “take”)', 'Take your time before you make a decision.']] },
    { c: 'Services & prices', icon: '🛎️', items: [['the monthly rent', 'le loyer mensuel', 'The monthly rent includes heating and water.'], ['included · extra', 'compris · en supplément', 'Lunch is included, but dinner is extra.'], ['a tour of the residence', 'une visite de la résidence', 'Would you like a tour of the residence?'], ['a trial stay', 'un séjour découverte, un séjour d’essai', 'He can come for a two-week trial stay.'], ['activities', 'des animations (⚠ not “animations”)', 'There are activities every afternoon.'], ['staff on site 24 hours a day', 'du personnel sur place 24 h/24', 'We have staff on site 24 hours a day.']] }
  ],
  phrases: [
    { f: '1 · Greet & welcome', items: [['Good morning, Mr Clarke. Welcome to the residence!', 'Bonjour M. Clarke. Bienvenue à la résidence !'], ['Good morning, Véronique speaking. How can I help you?', 'Bonjour, Véronique à l’appareil. En quoi puis-je vous aider ?'], ['Please come in and have a seat. Would you like a coffee?', 'Entrez, asseyez-vous. Voulez-vous un café ?'], ['Did you find us easily?', 'Vous nous avez trouvés facilement ?']] },
    { f: '2 · Say who you are', items: [['I’m Véronique, the sales manager.', 'Je suis Véronique, la responsable commerciale.'], ['I help families find the right apartment.', 'J’aide les familles à trouver le bon appartement.'], ['I’ll be your contact from start to finish.', 'Je serai votre interlocutrice du début à la fin.']] },
    { f: '3 · Ask about the need', items: [['Who is the apartment for?', 'Pour qui est l’appartement ?'], ['Could you tell me a little about your father?', 'Pourriez-vous me parler un peu de votre père ?'], ['What is most important for you?', 'Qu’est-ce qui compte le plus pour vous ?'], ['When would she like to move in?', 'Quand souhaiterait-elle emménager ?']] },
    { f: '4 · Check & reformulate', items: [['So, if I understand correctly, your father lives alone and you’re worried about him.', 'Donc, si je comprends bien, votre père vit seul et vous êtes inquiète.'], ['Could you spell your surname, please?', 'Pourriez-vous épeler votre nom de famille ?'], ['Sorry, did you say the fifteenth or the fiftieth?', 'Pardon, vous avez dit le quinze ou le cinquante ?'], ['Let me repeat that: Thursday at half past two.', 'Je répète : jeudi à 14 h 30.']] },
    { f: '5 · Propose', items: [['I suggest a tour this week. It takes about an hour.', 'Je vous propose une visite cette semaine. Cela dure environ une heure.'], ['He could have lunch with the residents.', 'Il pourrait déjeuner avec les résidents.'], ['We also offer a two-week trial stay.', 'Nous proposons aussi un séjour découverte de deux semaines.']] },
    { f: '6 · Close', items: [['I’ll send you the brochure and the prices today.', 'Je vous envoie la brochure et les tarifs aujourd’hui.'], ['I’ll call you back by Friday.', 'Je vous rappelle d’ici vendredi.'], ['Is that OK for you?', 'Cela vous convient ?'], ['Thank you for your call. Have a lovely day!', 'Merci de votre appel. Très bonne journée !']] }
  ],
  order: [{ s: 'Could you tell me when she wants to visit?', fr: 'Pourriez-vous me dire quand elle souhaite visiter ?' }, { s: 'Would you like to see the garden first?', fr: 'Voulez-vous voir le jardin d’abord ?' }, { s: 'Who is the apartment for?', fr: 'Pour qui est l’appartement ?' }, { s: 'I help families find the right apartment.', fr: 'J’aide les familles à trouver le bon appartement.' }],
  tasks: [
    { id: 'p1t1', part: 1, type: 'single', scen: 'SITUATION · RECEPTION · MONDAY MORNING', title: 'Welcome a visitor', context: 'You work in a senior residence in France. A man comes to the reception desk.',
      audio: 'Good morning. My name is Robert Clarke. I have an appointment at ten to visit the residence.', instruction: 'Choose the best first answer.',
      opts: ['Good morning, Mr Clarke, and welcome! I’m Véronique, the sales manager. Please have a seat. Would you like a coffee before our tour?', 'Hello. You are early. Wait here.', 'Good morning. The prices are on the website.', 'Yes, I know. Who are you visiting today?'], ans: 0, time: 90,
      criteria: ['You greet the visitor and use his name.', 'You say who you are.', 'You make him feel welcome.'], hint: 'Look for three things: a greeting + who you are + a kind offer.', answer: 'The first answer greets Mr Clarke by name, presents you and offers a coffee. The others are cold or do not answer his need.' },
    { id: 'p1t2', part: 1, type: 'multi', scen: 'SITUATION · RECEPTION · THE CONVERSATION', title: 'Ask the right questions', context: 'Mr Clarke tells you why he is here.',
      audio: 'I’m seventy-eight and I’ve lived in France for fifteen years. My wife died two years ago, and the house is too big for me now. I’d like to live near other people, but I still want my independence.', instruction: 'Choose the TWO questions that help you most. Select exactly two answers.',
      opts: ['What size of apartment would you like?', 'When would you like to move in?', 'Why don’t you go back to England?', 'How much is your house worth?'], ans: [0, 1], time: 100,
      criteria: ['Your questions help you find the right apartment.', 'Your questions are polite.'], hint: 'What do you need to know to suggest an apartment?', answer: 'The size and the date help you suggest an apartment. The other two questions are too personal at this stage.' },
    { id: 'p1t3', part: 1, type: 'single', scen: 'SITUATION · PHONE CALL', title: 'Reformulate the request', context: 'The phone rings. An English-speaking woman is calling about her father.',
      audio: 'Hello, my name is Emma Clarke. I live in Bristol, but my dad lives in France. He’s eighty-two and he’s been alone since last winter. He’s still independent, but I worry about him, especially at night.', instruction: 'Choose the best reformulation.',
      opts: ['So, if I understand correctly, your father is eighty-two, he lives alone and you worry about him at night. Is that right?', 'So your father is ill and he needs a nursing home?', 'So you would like an apartment in France for yourself?', 'OK. I’ll send you the prices. Goodbye.'], ans: 0, time: 90,
      criteria: ['You repeat the key facts correctly.', 'You check with a question.'], hint: 'Is he ill? Who is the apartment for? Listen for the facts only.', answer: 'The first answer repeats the key facts and checks. He is not ill, and the apartment is for him, not for Emma.' },
    { id: 'p1t4', part: 1, type: 'oral', scen: 'SITUATION · PHONE CALL WITH EMMA CLARKE', title: 'Present yourself and find the need', context: 'Emma Clarke is still on the phone. Her father is 82 and lives alone.', instruction: 'Introduce yourself and your role, ask two questions about her father and propose a next step. Speak for 45 to 60 seconds.', time: 150,
      criteria: ['You say who you are and what you do.', 'You ask two useful questions.', 'You propose a clear next step.'], hint: 'Route: Thank you for calling → I’m Véronique, I’m… → What does he…? When…? → I suggest… → Is that OK?',
      models: { a2: 'Good morning, Ms Clarke, and thank you for calling. I’m Véronique, the sales manager of the residence. I help families find the right apartment. I understand that you worry about your father. We have staff here day and night, so he would feel safe. What does he like doing? And when would he like to move in? I suggest a tour next week. He could also have lunch with the residents. I’ll send you the brochure today. Is that OK for you?',
        b1: 'Good morning, Ms Clarke, and thank you for calling. I’m Véronique and I’m in charge of sales at the residence, so I’ll be your contact from start to finish. I understand why you’re worried, especially as you live so far away. Our residents have their own apartment and stay independent, but there is always someone here, even at night. Could you tell me what your father enjoys doing, and when he would like to move in? If you like, he could come for a tour next week and stay for lunch, so that he can meet some residents. I’ll send you our brochure this afternoon. Does that sound good to you?' } }
  ] },
/* ---------------- PART 2 ---------------- */
{ n: 2, fr: 'Recueil et transcription', en: 'Gather & write down', icon: '📝',
  what: 'You listen to a message or read a document. You find the key information and write it in another form: a message slip, a short email or a note for your team.',
  whatFr: 'Vous écoutez un message ou lisez un document. Vous repérez l’essentiel et vous l’écrivez sous une autre forme : fiche message, e-mail court ou note pour votre équipe.',
  steps: [['FIRST LISTEN', 'General idea: who is calling, and why?'], ['SECOND LISTEN', 'Details: names, numbers, dates, prices.'], ['NOTE', 'Keywords only, not full sentences.'], ['WRITE', 'First · then · because · finally.'], ['CHECK', 'It (not “il”), spelling, dates, numbers.']],
  vocab: [
    { c: 'Messages', icon: '📞', items: [['a voicemail', 'un message vocal', 'I have a voicemail from a family in England.'], ['to leave a message', 'laisser un message', 'He left a message this morning.'], ['to call back', 'rappeler', 'She asked us to call her back today.'], ['to spell', 'épeler', 'Could you spell that, please?'], ['double oh · oh', 'double zéro · zéro (dans un numéro)', 'The number is oh seven seven double oh…'], ['a reminder', 'un rappel', 'I’ll send you a reminder on Monday.']] },
    { c: 'Apartments', icon: '🔑', items: [['available from', 'disponible à partir du', 'The apartment is available from the first of February.'], ['a lift (US: an elevator)', 'un ascenseur', 'There is a lift in both buildings.'], ['a balcony · a terrace', 'un balcon · une terrasse', 'It has a small terrace.'], ['furnished · unfurnished', 'meublé · non meublé', 'Most apartments are unfurnished.'], ['a pet', 'un animal de compagnie', 'Small pets are welcome.'], ['a waiting list', 'une liste d’attente', 'There is a waiting list for the ground floor.']] },
    { c: 'Contracts & money', icon: '💶', items: [['the budget', 'le budget', 'Their budget is 1,900 euros a month.'], ['a deposit', 'un dépôt de garantie, un acompte', 'The deposit is one month’s rent.'], ['a fee', 'des frais', 'There is no booking fee.'], ['to sign the contract', 'signer le contrat', 'They are signing the contract on Friday.'], ['a quote', 'un devis', 'I’ll send you a quote by email.'], ['a notice period', 'un préavis', 'The notice period is one month.']] }
  ],
  phrases: [
    { f: '1 · Say who called', items: [['Mr Whitfield called this morning about his mother.', 'M. Whitfield a appelé ce matin au sujet de sa mère.'], ['I have a message from a family in England.', 'J’ai un message d’une famille en Angleterre.'], ['She is looking for a one-bedroom apartment.', 'Elle cherche un appartement avec une chambre.']] },
    { f: '2 · Report the message', items: [['He said that stairs were difficult for her.', 'Il a dit que les escaliers étaient difficiles pour elle.'], ['He told me that their budget was 1,900 euros.', 'Il m’a dit que leur budget était de 1 900 euros.'], ['He asked if small dogs were allowed.', 'Il a demandé si les petits chiens étaient acceptés.'], ['He asked us to call him back today.', 'Il nous a demandé de le rappeler aujourd’hui.']] },
    { f: '3 · Organise an email', items: [['Thank you for your call this morning.', 'Merci pour votre appel de ce matin.'], ['First, … Then, … Finally, …', 'D’abord, … Ensuite, … Enfin, …'], ['It is on the ground floor, so there are no stairs.', 'Il est au rez-de-chaussée, donc il n’y a pas d’escaliers.'], ['Please find attached our brochure.', 'Veuillez trouver ci-joint notre brochure.']] },
    { f: '4 · Ask & close', items: [['Could you please confirm the time?', 'Pourriez-vous confirmer l’heure ?'], ['Please let me know if you have any questions.', 'N’hésitez pas si vous avez des questions.'], ['I look forward to meeting you on Thursday.', 'Je me réjouis de vous rencontrer jeudi.'], ['Kind regards, Véronique', 'Bien cordialement, Véronique']] }
  ],
  order: [{ s: 'He told me that his mother had a small dog.', fr: 'Il m’a dit que sa mère avait un petit chien.' }, { s: 'He asked us to call him back today.', fr: 'Il nous a demandé de le rappeler aujourd’hui.' }, { s: 'It is on the ground floor, so there are no stairs.', fr: 'Il est au rez-de-chaussée, donc il n’y a pas d’escaliers.' }],
  tasks: (() => {
    const audio = 'Hello, this is James Whitfield. That’s W, H, I, T, F, I, E, L, D. I’m calling about my mother, Margaret. She’s seventy-nine, and she’d like a one-bedroom apartment on the ground floor, because stairs are difficult for her. Our budget is about one thousand nine hundred euros a month, with meals. We’d like to visit on Thursday the fourteenth of January, after half past two. Oh, and one important question: she has a small dog. Is that OK? My number is oh seven seven double oh, nine hundred, one four two. Could you call me back today, please? Thank you.';
    const table = `<p><strong>AVAILABLE APARTMENTS · JANUARY</strong><br><em>All prices are per month, meals included.</em></p>
<table><tr><th>Apartment</th><th>Floor</th><th>Type</th><th>Price</th><th>Small pets</th></tr>
<tr><td>A · 004</td><td>Ground floor</td><td>One bedroom</td><td>€1,850</td><td>Yes</td></tr>
<tr><td>B · 211</td><td>Second floor (lift)</td><td>One bedroom</td><td>€1,790</td><td>Yes</td></tr>
<tr><td>C · 007</td><td>Ground floor</td><td>Studio</td><td>€1,450</td><td>Yes</td></tr>
<tr><td>D · 002</td><td>Ground floor</td><td>One bedroom + terrace</td><td>€2,250</td><td class="full">No</td></tr></table>`;
    return [
      { id: 'p2t1', part: 2, type: 'multi', scen: 'SITUATION · VOICEMAIL', title: 'Catch the key details', context: 'You arrive at the office. There is a voicemail from England.', audio, instruction: 'Select the TWO true statements. Select exactly two answers.',
        opts: ['The apartment is for his mother, who is 79.', 'They would like to visit on a Thursday afternoon.', 'She would like an apartment on the top floor.', 'They have a budget of €900 a month.'], ans: [0, 1], time: 130,
        criteria: ['You understand who the apartment is for.', 'You catch the day and the time.'], hint: 'Listen for the age, the floor, the price and the day. One wrong answer uses a number that sounds similar.', answer: 'Margaret is 79, and they want to visit on Thursday 14 January after 2:30. She wants the GROUND floor, and the budget is €1,900 (nineteen hundred), not €900.' },
      { id: 'p2t2', part: 2, type: 'form', formHead: '📝 ENQUIRY FORM — NEW FAMILY', scen: 'SITUATION · TAKE NOTES', title: 'Complete the enquiry form', context: 'You write down Mr Whitfield’s information for your team.', audio, audioLabel: 'Replay Mr Whitfield’s message', instruction: 'Complete the form with keywords.', time: 240,
        fields: [{ l: 'Caller (surname)', a: ['whitfield'], m: 'Whitfield (James)' }, { l: 'Future resident', a: ['margaret', 'mother', '79'], m: 'Margaret, his mother, 79' }, { l: 'Type of apartment', a: ['one bedroom', 'one-bedroom', '1 bedroom', '1-bedroom'], m: 'One bedroom, ground floor' }, { l: 'Budget per month', a: ['1900', '1 900', '1,900', '1.900'], m: '€1,900, meals included' }, { l: 'Visit: day and time', a: ['14', 'thursday'], m: 'Thursday 14 January, after 2:30 p.m.' }, { l: 'Question', a: ['dog', 'pet'], m: 'Small dog: is it allowed?' }, { l: 'Phone number', a: ['900142', '900 142', '9001 42', '142'], m: '07700 900142 (“double oh” = 00)' }],
        criteria: ['You write the name correctly.', 'The numbers and the day are exact.', 'You note the question about the dog.'], hint: 'Listen once for the idea, then use “Sentence by sentence” for the name and the numbers.', answer: 'Whitfield · mother Margaret, 79 · one bedroom, ground floor · €1,900 · Thursday 14 January after 2:30 · small dog · 07700 900142.' },
      { id: 'p2t3', part: 2, type: 'single', scen: 'SITUATION · APARTMENT LIST', title: 'Find the right apartment', context: 'Mrs Whitfield wants one bedroom on the ground floor, for about €1,900 a month with meals. She has a small dog.', doc: table, instruction: 'Which apartment is right for her?',
        opts: ['Apartment A', 'Apartment B', 'Apartment C', 'Apartment D'], ans: 0, time: 110, criteria: ['You check every condition: size, floor, price, dog.', 'You choose the only right apartment.'], hint: 'Four conditions. Cross out the apartments one by one.', answer: 'Apartment A: ground floor, one bedroom, €1,850, small pets accepted. B is on the second floor, C is a studio, D is too expensive and doesn’t accept pets.' },
      { id: 'p2t4', part: 2, type: 'write', scen: 'SITUATION · EMAIL TO YOUR COLLEAGUE', title: 'Pass on the message by email', context: 'Your colleague Julie will meet the Whitfield family. Write to her.', audio, audioLabel: 'Replay Mr Whitfield’s message', instruction: 'Write a short email (4 to 6 sentences): who called, what the family wants, the visit and the question.', time: 300,
        keywords: [['whitfield'], ['mother', 'margaret'], ['ground floor', 'one-bedroom', 'one bedroom'], ['1900', '1 900', '1,900'], ['thursday', '14'], ['dog']], kwLabels: ['the caller’s name', 'his mother', 'the type of apartment', 'the budget', 'the visit (Thursday 14)', 'the dog'], threshold: 5,
        criteria: ['Your email has all the key information.', 'You use said / told me / asked.', 'Your sentences are linked: because, so, also.'], hint: 'Hi Julie, → Mr Whitfield called about… → He said that… → He asked if… → Could you…? → Thanks, Véronique',
        models: { a2: 'Hi Julie, Mr Whitfield called this morning about his mother, Margaret. She is 79. She would like a one-bedroom apartment on the ground floor, because stairs are difficult for her. Their budget is 1,900 euros a month with meals. They would like to visit on Thursday 14 January after 2:30. She also has a small dog. Could you call him back today, please? Thanks, Véronique',
          b1: 'Hi Julie, I had a message from James Whitfield this morning about his mother, Margaret, who is 79. He told me that stairs were difficult for her, so they are looking for a one-bedroom apartment on the ground floor. Their budget is about €1,900 a month, including meals. He said that they would like to visit on Thursday 14 January, after 2:30, and he asked if her small dog was allowed. I think apartment 004 is perfect for her. Could you call him back today to confirm the visit? Thanks for your help, Véronique' } }
    ];
  })() },
/* ---------------- PART 3 ---------------- */
{ n: 3, fr: 'Recueil et transmission', en: 'Gather & pass on', icon: '📢',
  what: 'You listen to a change, a rule or a procedure, then explain it to your sales team, a new colleague or a family: in order, with the key facts, and with a final check.',
  whatFr: 'Vous écoutez un changement, une règle ou une procédure, puis vous l’expliquez à votre équipe, à une nouvelle collègue ou à une famille : dans l’ordre, avec les faits essentiels et une vérification finale.',
  steps: [['SOURCE', '“I’ve just had a message from head office.”'], ['CHANGE', 'What is new, and from when?'], ['ACTIONS', 'First… Then… Finally…'], ['REASON', 'because / so / in case'], ['CHECK', '“Is that clear for everyone?”']],
  vocab: [
    { c: 'Team & meetings', icon: '👥', items: [['head office', 'le siège', 'Head office has changed the procedure.'], ['a team meeting', 'une réunion d’équipe', 'We have a team meeting every Monday.'], ['a colleague', 'un(e) collègue', 'A new colleague is starting tomorrow.'], ['to attend a meeting', 'assister à une réunion (⚠ not “assist”)', 'The whole team must attend the meeting.'], ['a training session', 'une formation (⚠ not “a formation”)', 'There is an online training session on Thursday.'], ['to be in charge of', 'être responsable de', 'Julie is in charge of the tours.']] },
    { c: 'Procedures', icon: '📋', items: [['a form', 'un formulaire', 'You don’t have to fill in the paper form.'], ['to fill in', 'remplir', 'Please fill in the form online.'], ['to book a tour', 'réserver une visite', 'Book every tour in the calendar.'], ['a follow-up email', 'un e-mail de suivi, de relance', 'Send a follow-up email the next day.'], ['within 24 hours', 'dans les 24 heures', 'Please reply within 24 hours.'], ['to update', 'mettre à jour', 'Update the file after each call.']] },
    { c: 'Changes & safety', icon: '⚠️', items: [['out of service', 'hors service', 'The lift is out of service this morning.'], ['to be repaired', 'être réparé', 'The lift is being repaired.'], ['instead · instead of', 'à la place · au lieu de', 'Use building A instead.'], ['in case', 'au cas où (+ present)', 'Keep your phone on in case a family calls.'], ['to postpone', 'reporter', 'We must postpone the two morning tours.'], ['to let someone know', 'prévenir quelqu’un', 'Could you let the families know?']] }
  ],
  phrases: [
    { f: '1 · Say where it comes from', items: [['I’ve just had a message from head office.', 'Je viens d’avoir un message du siège.'], ['The maintenance team has just called me.', 'L’équipe technique vient de m’appeler.'], ['I have some news about our tours.', 'J’ai du nouveau concernant nos visites.']] },
    { f: '2 · Explain the change', items: [['From Monday, every tour must be in the online calendar.', 'À partir de lundi, chaque visite doit être dans le calendrier en ligne.'], ['We won’t use the paper form any more.', 'Nous n’utiliserons plus le formulaire papier.'], ['The lift will be out of service on Tuesday morning.', 'L’ascenseur sera hors service mardi matin.']] },
    { f: '3 · Give the steps', items: [['First, book the tour in the calendar.', 'D’abord, réservez la visite dans le calendrier.'], ['Then, call the family the day before.', 'Ensuite, appelez la famille la veille.'], ['Finally, send a follow-up email within 24 hours.', 'Enfin, envoyez un e-mail de suivi dans les 24 heures.']] },
    { f: '4 · Must / don’t have to', items: [['You have to call the family.', 'Vous devez appeler la famille.'], ['You don’t have to fill in the paper form.', 'Vous n’êtes pas obligés de remplir le formulaire papier.'], ['Visitors mustn’t use the service lift.', 'Les visiteurs ne doivent pas utiliser le monte-charge.']] },
    { f: '5 · Give a reason', items: [['…because families need a quick answer.', '…car les familles ont besoin d’une réponse rapide.'], ['…so we don’t forget anyone.', '…pour n’oublier personne.'], ['Keep your phone with you in case a family calls.', 'Gardez votre téléphone au cas où une famille appellerait.']] },
    { f: '6 · Check', items: [['Is that clear for everyone?', 'Est-ce clair pour tout le monde ?'], ['Do you have any questions?', 'Avez-vous des questions ?'], ['Julie, could you repeat the three steps, please?', 'Julie, peux-tu répéter les trois étapes, s’il te plaît ?']] }
  ],
  order: [{ s: 'You don’t have to fill in the paper form.', fr: 'Vous n’êtes pas obligés de remplir le formulaire papier.' }, { s: 'We will have to move the tours to the afternoon.', fr: 'Nous devrons déplacer les visites à l’après-midi.' }, { s: 'Could you let the families know today?', fr: 'Pourriez-vous prévenir les familles aujourd’hui ?' }],
  tasks: (() => {
    const hq = 'Hello Véronique, this is Karen Blake from head office. I’m calling about our new procedure for tours. It starts on Monday the first of February. First, every tour must be booked in the online calendar. Then, your team has to call the family the day before, to confirm. And finally, please send a follow-up email within twenty-four hours after the tour. You don’t have to fill in the paper form any more. There is an online training session on Thursday the twenty-first of January at ten o’clock, and the whole sales team must attend. Could you tell your team, please? Thank you.';
    const lift = 'Hi Véronique, it’s Marc from maintenance. The lift in building B will be out of service on Tuesday the nineteenth of January, from nine in the morning until one, because it’s being repaired. So please don’t do any tours in building B that morning. You can use building A instead, or move the tours to the afternoon. And visitors mustn’t use the service lift, it’s too dangerous. If a resident needs help, call reception on extension twelve. Thanks!';
    return [
      { id: 'p3t1', part: 3, type: 'multi', scen: 'SITUATION · MESSAGE FROM HEAD OFFICE', title: 'Understand the new procedure', context: 'Karen Blake works at head office. She leaves you a message.', audio: hq, instruction: 'Select the TWO correct pieces of information. Select exactly two answers.',
        opts: ['The team must call the family the day before the tour.', 'The follow-up email must be sent within 24 hours.', 'The paper form is still necessary.', 'The new procedure starts on 21 January.'], ans: [0, 1], time: 130,
        criteria: ['You identify the actions for your team.', 'You don’t confuse the two dates.'], hint: 'There are two dates: one for the new procedure, one for the training.', answer: 'The team calls the day before and sends an email within 24 hours. The paper form is NOT necessary any more. The procedure starts on 1 February; 21 January is the training.' },
      { id: 'p3t2', part: 3, type: 'single', scen: 'SITUATION · YOUR COLLEAGUE ASKS YOU', title: 'Correct a misunderstanding', context: 'Thomas, a sales adviser in your team, comes to your desk.', audio: 'Véronique, I heard about the new procedure. So now we have to fill in the paper form and the online calendar, right?', instruction: 'Choose the best answer.',
        opts: ['Not exactly. From 1 February you have to use the online calendar, but you don’t have to fill in the paper form any more.', 'Yes, that’s right. Both, please.', 'No. You mustn’t use the online calendar.', 'I don’t know. Ask Karen.'], ans: 0, time: 90,
        criteria: ['You correct him politely.', 'You use “have to” and “don’t have to” correctly.'], hint: 'What is necessary? What is not necessary any more?', answer: 'The first answer is polite and exact: online calendar = necessary, paper form = not necessary.' },
      { id: 'p3t3', part: 3, type: 'oral', scen: 'SITUATION · MONDAY TEAM MEETING', title: 'Brief your sales team', context: 'You are in a meeting with your sales team. You have Karen’s message.', audio: hq, audioLabel: 'Replay Karen’s message', instruction: 'Explain the new procedure in 5 or 6 sentences: the date, the three steps and the training. Check that everyone understands.', time: 170,
        criteria: ['You say where the information comes from and when it starts.', 'You give the three steps in order.', 'You mention the training and you check understanding.'], hint: 'I’ve just had a message from head office → From 1 February… → First… Then… Finally… → You don’t have to… → training, 21 January, 10 o’clock → Is that clear?',
        models: { a2: 'Good morning, everyone. I have a message from head office. From the first of February, we have a new procedure for tours. First, you have to book every tour in the online calendar. Then, you have to call the family the day before. Finally, you have to send an email within 24 hours. You don’t have to fill in the paper form any more. There is an online training on Thursday the 21st of January at ten o’clock. Everyone must attend. Is that clear?',
          b1: 'Good morning, everyone. I’ve just had a message from head office about a new procedure for tours, which starts on Monday the first of February. There are three steps. First, every tour must be booked in the online calendar. Then, you’ll have to call the family the day before to confirm, so we don’t wait for people who aren’t coming. Finally, please send a follow-up email within 24 hours. The good news is that you don’t have to fill in the paper form any more. Before that, we’re all attending an online training session on Thursday the 21st of January at ten o’clock. Is that clear for everyone, or do you have any questions?' } },
      { id: 'p3t4', part: 3, type: 'write', scen: 'SITUATION · MESSAGE FROM MAINTENANCE', title: 'Write to your team about the lift', context: 'Marc from the maintenance team leaves you a message.', audio: lift, instruction: 'Write a short message to your team (4 to 5 sentences): the problem, the date and time, what to do and what not to do.', time: 270,
        keywords: [['lift', 'elevator'], ['19', 'tuesday'], ['9 a', '9am', 'from 9', '9:00', 'nine', '1 p', '1pm'], ['building a', 'afternoon'], ['service lift', 'mustn', 'must not']], kwLabels: ['the lift', 'Tuesday 19 January', 'from 9 a.m. to 1 p.m.', 'the solution (building A or the afternoon)', 'the rule about the service lift'], threshold: 4,
        criteria: ['You give the date, the time and the reason.', 'You give a solution for the tours.', 'You pass on the safety rule.'], hint: 'Hi everyone, → The lift in building B will be… because… → Please use… instead → Visitors mustn’t… → If a resident needs help…',
        models: { a2: 'Hi everyone, the lift in building B will be out of service on Tuesday 19 January from 9 a.m. to 1 p.m., because it is being repaired. Please use building A for your tours, or move them to the afternoon. Visitors mustn’t use the service lift. If a resident needs help, call reception on extension 12. Thank you, Véronique',
          b1: 'Hi everyone, Marc has just told me that the lift in building B will be out of service on Tuesday 19 January, from 9 a.m. to 1 p.m., because it’s being repaired. If you have a tour that morning, please show building A instead, or move the visit to the afternoon and let the family know today. Remember that visitors mustn’t use the service lift, because it’s dangerous. If a resident needs help, you can call reception on extension 12. Thanks for your help, Véronique' } }
    ];
  })() },
/* ---------------- PART 4 ---------------- */
{ n: 4, fr: 'Recueil et exploitation', en: 'Gather & use: analyse and argue', icon: '💡',
  what: 'You study a document or a video, choose the useful facts and give your opinion: a recommendation, a reason, a small “however”, and a conclusion.',
  whatFr: 'Vous étudiez un document ou une vidéo, vous choisissez les faits utiles et vous donnez votre avis : une recommandation, une raison, une nuance et une conclusion.',
  steps: [['TOPIC', 'What is the document about?'], ['FACTS', 'Choose two useful numbers or facts.'], ['OPINION', '“I recommend…” / “I think we should…”'], ['REASON', 'because + fact + result'], ['HOWEVER + END', '“However,… So my proposal is…”']],
  vocab: [
    { c: 'Sales & results', icon: '📊', items: [['sales', 'les ventes', 'Our sales were better in spring.'], ['an increase · a decrease', 'une hausse · une baisse', 'There was an increase in enquiries.'], ['to go up · to go down', 'augmenter · baisser', 'The number of tours went up in May.'], ['an empty apartment', 'un appartement vacant', 'We have five empty apartments.'], ['the cost per new resident', 'le coût par nouveau résident', 'The cost per new resident is lower.'], ['a result', 'un résultat', 'The results are very good.']] },
    { c: 'Finding new residents', icon: '📣', items: [['an open day', 'une journée portes ouvertes', 'The open day was a great success.'], ['word of mouth', 'le bouche-à-oreille', 'Many families come by word of mouth.'], ['an advert', 'une publicité', 'We put an advert in the newspaper.'], ['a partner', 'un partenaire', 'Local doctors are good partners.'], ['to attract', 'attirer', 'How can we attract new residents?'], ['a special offer', 'une offre promotionnelle', 'The special offer ends in March.']] },
    { c: 'Giving your opinion', icon: '🗣️', items: [['an advantage · a disadvantage', 'un avantage · un inconvénient', 'The main advantage is the price.'], ['in my opinion', 'à mon avis', 'In my opinion, open days work better.'], ['to be worth it', 'en valoir la peine', 'It takes time, but it’s worth it.'], ['to save money', 'économiser', 'We could save money.'], ['to spend money / time ON', 'dépenser / passer du temps à (⚠ not “pass”)', 'We spent 6,000 euros on adverts.'], ['less expensive than', 'moins cher que', 'Open days are less expensive than adverts.']] }
  ],
  phrases: [
    { f: '1 · Present the document', items: [['This document is about how families find us.', 'Ce document explique comment les familles nous trouvent.'], ['The main idea is that open days work very well.', 'L’idée principale est que les portes ouvertes fonctionnent très bien.'], ['According to the table, …', 'D’après le tableau, …']] },
    { f: '2 · Recommend', items: [['I recommend organising more open days.', 'Je recommande d’organiser plus de portes ouvertes.'], ['I think we should spend less on adverts.', 'Je pense que nous devrions dépenser moins en publicité.'], ['In my opinion, it’s the best solution.', 'À mon avis, c’est la meilleure solution.']] },
    { f: '3 · Give reasons & compare', items: [['The main reason is that nine families moved in.', 'La raison principale est que neuf familles ont emménagé.'], ['Open days are less expensive than newspaper adverts.', 'Les portes ouvertes coûtent moins cher que les publicités dans la presse.'], ['If we do this, we will meet more families.', 'Si nous faisons cela, nous rencontrerons plus de familles.']] },
    { f: '4 · Add a “however”', items: [['However, it takes a lot of time to organise.', 'Cependant, l’organisation prend beaucoup de temps.'], ['Although it’s a lot of work, it’s worth it.', 'Même si c’est beaucoup de travail, cela en vaut la peine.'], ['We could also ask our residents to help.', 'Nous pourrions aussi demander à nos résidents de nous aider.']] },
    { f: '5 · Conclude', items: [['So my proposal is to organise four open days next year.', 'Je propose donc d’organiser quatre journées portes ouvertes l’an prochain.'], ['I can prepare a plan for next week.', 'Je peux préparer un plan pour la semaine prochaine.'], ['What do you think?', 'Qu’en pensez-vous ?']] }
  ],
  order: [{ s: 'I recommend organising four open days next year.', fr: 'Je recommande d’organiser quatre journées portes ouvertes l’an prochain.' }, { s: 'If families visit, they will feel at home.', fr: 'Si les familles visitent, elles se sentiront chez elles.' }, { s: 'Although it takes time, it’s worth it.', fr: 'Même si cela prend du temps, cela en vaut la peine.' }],
  tasks: (() => {
    const doc = `<p><strong>HOW DID NEW RESIDENTS FIND US LAST YEAR?</strong></p>
<table><tr><th>Source</th><th>Cost</th><th>Enquiries</th><th>New residents</th></tr>
<tr><td>Newspaper adverts</td><td>€6,000</td><td>40</td><td>2</td></tr>
<tr><td>Online adverts</td><td>€4,000</td><td>120</td><td>8</td></tr>
<tr><td>Open days (2 days)</td><td>€2,400</td><td>60</td><td>9</td></tr>
<tr><td>Word of mouth</td><td>€600</td><td>25</td><td>7</td></tr></table>
<p><em>Comment from head office: “Next year’s budget is the same: €13,000. Where should we spend it?”</em></p>`;
    const video = 'Why do families wait so long? We asked two hundred families. The first reason is emotion: sixty per cent told us that their parent was afraid of losing their independence. The second reason is information. Many families thought that a senior residence was the same as a nursing home. And the third reason is the price, because the costs were not clear. But here is the good news: when a parent came for a trial stay, seven out of ten decided to move in. So families don’t only need a brochure. They need time, clear prices and a real experience.';
    return [
      { id: 'p4t1', part: 4, type: 'single', scen: 'SITUATION · SALES REPORT', title: 'Find the main idea', context: 'Head office sends you this table before a meeting.', doc, instruction: 'What is the main idea of the document?',
        opts: ['Open days cost less than newspaper adverts and bring more new residents.', 'Newspaper adverts are the best way to find new residents.', 'Word of mouth brings the most enquiries.', 'The budget will be higher next year.'], ans: 0, time: 120,
        criteria: ['You compare costs and results.', 'You choose an idea that is proved by the table.'], hint: 'Compare the first and the last column. Check each sentence with the numbers.', answer: 'Open days cost €2,400 and brought 9 new residents; newspaper adverts cost €6,000 and brought only 2. Online adverts bring the most enquiries (120), and the budget is the same.' },
      { id: 'p4t2', part: 4, type: 'multi', scen: 'SITUATION · VIDEO (SOUNDTRACK)', title: 'Select the useful facts', context: 'You watch a short video about families who hesitate. Here you only have the sound.', audio: video, instruction: 'You want to propose more trial stays. Choose the TWO facts that help you most. Select exactly two answers.',
        opts: ['Seven out of ten people moved in after a trial stay.', '60% of families said their parent was afraid of losing their independence.', 'The video asked two hundred families.', 'Brochures are more useful than visits.'], ans: [0, 1], time: 140,
        criteria: ['You choose facts that support your idea.', 'You don’t choose a detail that proves nothing.'], hint: 'Which facts explain WHY a trial stay is a good idea?', answer: 'The result (7 out of 10) and the fear (60%) support trial stays. “Two hundred families” is only a detail, and the last sentence is the opposite of the video.' },
      { id: 'p4t3', part: 4, type: 'oral', scen: 'SITUATION · MEETING WITH HEAD OFFICE', title: 'Recommend where to spend the budget', context: 'Head office asks for your opinion.', doc, instruction: 'Say where you would spend next year’s budget and why. Use at least two numbers from the table. Speak for 45 to 60 seconds.', time: 180,
        criteria: ['You give a clear recommendation.', 'You use at least two numbers.', 'You add a “however” and a conclusion.'], hint: 'According to the table… → I recommend + -ing → because… → However… → So my proposal is…',
        models: { a2: 'According to the table, open days work very well. They cost 2,400 euros and nine people moved in. Newspaper adverts cost 6,000 euros, but only two people moved in. So I recommend organising more open days and spending less on newspaper adverts. However, open days take a lot of time, so my team needs help. My proposal is four open days next year. What do you think?',
          b1: 'This table shows how new residents found us last year. In my opinion, we should spend less on newspaper adverts, because they were the most expensive solution, 6,000 euros, and they only brought two new residents. Open days were much cheaper, 2,400 euros, and nine people moved in. I therefore recommend organising four open days next year instead of two. If families visit the residence, they will feel at home more quickly. However, open days take a lot of preparation, so we could ask our residents to help us. That would also help with word of mouth. So my proposal is simple: fewer adverts and more visits. What do you think?' } },
      { id: 'p4t4', part: 4, type: 'write', scen: 'SITUATION · AFTER THE VIDEO', title: 'Propose a solution in writing', context: 'Your director asks: “Why do families hesitate, and what can we do?”', audio: video, audioLabel: 'Replay the video soundtrack', instruction: 'Write 5 to 7 sentences: one or two reasons from the video, your solution and why it will work.', time: 330,
        keywords: [['independen', 'afraid', 'fear', 'nursing home', 'price', 'cost'], ['trial stay', 'trial'], ['seven', '7', '70'], ['should', 'recommend', 'suggest', 'propose', 'proposal'], ['because', 'so ', 'however', 'although']], kwLabels: ['a reason why families hesitate', 'the trial stay', 'the result (7 out of 10)', 'a recommendation (should / recommend)', 'a linking word (because, so, however)'], threshold: 4,
        criteria: ['You explain why families hesitate.', 'You recommend a solution.', 'You use a fact from the video and linking words.'], hint: 'According to the video… → First,… Second,… → I recommend offering… → because seven out of ten… → However… → So…',
        models: { a2: 'According to the video, many families wait because their parent is afraid of losing their independence. The prices are not always clear. I think we should offer more trial stays. Seven out of ten people moved in after a trial stay. It is a good solution because people can see our daily life. However, we need a free apartment. So I recommend keeping one apartment for trial stays.',
          b1: 'According to the video, families hesitate for three reasons: their parent is afraid of losing their independence, they confuse a senior residence with a nursing home, and the prices are not clear. I recommend offering more two-week trial stays, because seven out of ten people decided to move in after one. If future residents eat with us and join the activities, they will see that they can stay independent. We should also send a simple price list after each tour. However, this means keeping one apartment free, which costs money. In my opinion, it’s worth it, so I could prepare a first test for the spring.' } }
    ];
  })() }
];

/* =========================================================
   GRAMMAR · three short topics in each part
   A = the rule of the part, B and C = new points for the exam.
   card: [colour, icon, KEY WORDS, meaning, FR, [formula blocks], example, FR example]
   In every quiz, the first option is the correct one (the page shuffles them).
   ========================================================= */
const GRAMMAR = {
1: [
  { tab: 'Ask questions', title: 'Direct or polite question?', lead: 'In a polite question, DO and DOES disappear.', leadFr: 'Dans une question polie, do et does disparaissent.',
    align: [['Direct', [['q', 'What'], ['aux', 'does'], ['who', 'your mother'], ['verb', 'enjoy?']]], ['Polite', [['open', 'Could you tell me'], ['q', 'what'], ['gone', 'does'], ['who', 'your mother'], ['verb', 'enjoys?']]]],
    cards: [
      ['blue', '⚡', 'DO / DOES', 'A quick, direct question', 'question directe', ['question word', 'do / does', 'person', 'verb'], 'Where does your brother live?', 'Où habite votre frère ?'],
      ['green', '🎩', 'COULD YOU TELL ME…', 'The same question, more polite', 'la même question, plus polie', ['Could you tell me', 'question word', 'person', 'verb'], 'Could you tell me where your brother lives?', 'Pourriez-vous me dire où habite votre frère ?'],
      ['amber', '🟰', 'AM / IS / ARE', 'With BE: no do, no does', 'avec be : pas de do / does', ['question word', 'is / are', 'person'], 'How old is your aunt?', 'Quel âge a votre tante ?'],
      ['purple', '🎁', 'WOULD YOU LIKE…?', 'You offer something', 'vous proposez quelque chose', ['Would you like', 'to + verb'], 'Would you like to meet the team?', 'Voulez-vous rencontrer l’équipe ?']],
    traps: [['Could you tell me what does she need?', 'Could you tell me what she needs?', 'No “does” after “Could you tell me”.'], ['How old has he?', 'How old is he?', 'Age = BE.']],
    quiz: [{ q: 'Could you tell me which floor ___?', o: ['she prefers', 'does she prefer', 'prefers she'], h: 'Polite question: person first, then the verb.', e: 'Could you tell me which floor she prefers?' },
      { q: 'What ___ in the evening?', o: ['does your father do', 'your father does', 'is your father do'], h: 'A direct question needs do or does.', e: 'What does your father do in the evening?' },
      { q: 'Could you tell me how long ___ in France?', o: ['you have lived', 'have you lived', 'do you have lived'], h: 'After “Could you tell me”, the order is normal.', e: '…how long you have lived in France?' }] },
  { tab: 'Now or always?', isNew: true, title: 'She lives or she is living?', lead: 'French has one present. English has two.', leadFr: 'Le français a un seul présent, l’anglais en a deux.',
    choose: [['Is it true in general, or every week?', 'she works', 'blue'], ['Is it only now, or this week?', 'she is working', 'green']],
    cards: [
      ['blue', '🔁', 'I WORK · SHE WORKS', 'Always, usually, every day', 'en général, tous les jours', ['person', 'verb (+ s)'], 'My mother lives alone.', 'Ma mère vit seule.'],
      ['green', '⏳', 'I AM WORKING', 'Now, at the moment, this week', 'en ce moment, cette semaine', ['person', 'am / is / are', 'verb + ing'], 'She is staying with my sister this week.', 'Elle loge chez ma sœur cette semaine.'],
      ['red', '🚫', 'NO -ING', 'want · need · know · like · prefer · understand', 'ces verbes restent au présent simple', ['person', 'want / need / know…'], 'He wants a small balcony.', 'Il veut un petit balcon.']],
    traps: [['I am work with families.', 'I work with families.', 'Choose one form: “I work” or “I am working”.'], ['He is needing help.', 'He needs help.', 'NEED is in the “no -ing” family.']],
    quiz: [{ q: 'I’m calling because my aunt ___ for an apartment at the moment.', o: ['is looking', 'looks', 'look'], h: '“At the moment” = now.', e: 'at the moment → is looking' },
      { q: 'Our chef ___ lunch at noon every day.', o: ['serves', 'is serving', 'serve'], h: '“Every day” = a habit. The chef = he or she.', e: 'every day → serves' },
      { q: 'Mr Evans ___ to see the garden before he decides.', o: ['wants', 'is wanting', 'want'], h: 'WANT is in the “no -ing” family.', e: 'he wants' },
      { q: 'This week, we ___ the dining room, so lunch is in the lounge.', o: ['are painting', 'paint', 'painting'], h: 'Only this week = temporary.', e: 'this week → are painting' }] },
  { tab: 'Preferences', isNew: true, title: 'Say what people prefer', lead: 'Families compare. Help them say what they want.', leadFr: 'Les familles comparent : aidez-les à dire ce qu’elles veulent.',
    cards: [
      ['blue', '🙂', 'WOULD LIKE TO', 'A polite “want”', 'souhaiter, aimerait', ['would like', 'to + verb'], 'She would like to keep her cat.', 'Elle aimerait garder son chat.'],
      ['green', '⚖️', 'PREFER … TO …', 'A preference in general', 'préférer … à …', ['prefer', 'thing 1', 'to', 'thing 2'], 'He prefers tea to coffee.', 'Il préfère le thé au café.'],
      ['purple', '👉', 'WOULD RATHER', 'A choice, this time', 'préférerait, cette fois', ['would rather', 'verb (no “to”)'], 'I’d rather come on Friday.', 'Je préférerais venir vendredi.'],
      ['amber', '❓', 'WOULD YOU PREFER … OR …?', 'You ask for a choice', 'vous proposez un choix', ['Would you prefer', 'choice 1', 'or', 'choice 2'], 'Would you prefer the morning or the afternoon?', 'Préférez-vous le matin ou l’après-midi ?']],
    traps: [['I’d rather to come on Friday.', 'I’d rather come on Friday.', 'WOULD RATHER: no “to”.'], ['I prefer the garden than the terrace.', 'I prefer the garden to the terrace.', 'PREFER … TO, not THAN.']],
    quiz: [{ q: 'My father would rather ___ on the ground floor.', o: ['live', 'to live', 'living'], h: 'would rather + verb, no “to”.', e: 'would rather live' },
      { q: 'She prefers a quiet room ___ a big room.', o: ['to', 'than', 'that'], h: 'prefer … ? …', e: 'prefer a quiet room to a big room' },
      { q: 'Would you prefer an apartment with a terrace ___ a balcony?', o: ['or', 'than', 'that'], h: 'You give two choices.', e: 'a terrace or a balcony?' },
      { q: 'I’d like ___ you our guest apartment.', o: ['to show', 'show', 'showing'], h: 'would like + to + verb', e: 'I’d like to show you…' }] }
],
2: [
  { tab: 'Said, told, asked', title: 'Report a message', lead: 'Look at the word AFTER the verb. Is it a person?', leadFr: 'Regardez le mot après le verbe : est-ce une personne ?',
    choose: [['No person after the verb?', 'said', 'blue'], ['A person after the verb (me, us, him)?', 'told', 'green'], ['A yes/no question?', 'asked if', 'amber'], ['A request?', 'asked me to', 'purple']],
    cards: [
      ['blue', '💬', 'SAID', 'No person after it', 'dire (sans personne)', ['said', 'that', 'sentence'], 'She said that the price was too high.', 'Elle a dit que le prix était trop élevé.'],
      ['green', '👤', 'TOLD', 'A person after it', 'dire à quelqu’un', ['told', 'me / us / him', 'that', 'sentence'], 'She told me that the price was too high.', 'Elle m’a dit que le prix était trop élevé.'],
      ['amber', '❔', 'ASKED IF', 'You report a yes/no question', 'demander si', ['asked', 'if', 'sentence'], 'She asked if lunch was included.', 'Elle a demandé si le déjeuner était compris.'],
      ['purple', '🙏', 'ASKED … TO', 'You report a request', 'demander de faire', ['asked', 'me / us / him', 'to + verb'], 'She asked me to send a quote.', 'Elle m’a demandé d’envoyer un devis.']],
    shift: { t: 'The verb moves one step into the past', fr: 'Le verbe recule d’un temps.', rows: [['is', 'was'], ['has', 'had'], ['want', 'wanted'], ['will', 'would'], ['can', 'could']] },
    traps: [['She said me that she was busy.', 'She told me that she was busy.', 'SAID + ME is impossible. TOLD ME is correct.'], ['He asked me send the brochure.', 'He asked me to send the brochure.', 'ASKED + person + TO.']],
    quiz: [{ q: 'Mrs Evans ___ us that she wanted a balcony.', o: ['told', 'said', 'asked'], h: 'There is a person after the verb: “us”.', e: 'told + us' },
      { q: 'He asked ___ the station was near the residence.', o: ['if', 'that', 'to'], h: 'His question was: “Is the station near?” Yes or no?', e: 'asked if…' },
      { q: '“I can come on Monday.” → He said that he ___ come on Monday.', o: ['could', 'can', 'will'], h: 'can moves into the past.', e: 'can → could' }] },
  { tab: 'There is, there were', isNew: true, title: '« Il y a » in English', lead: 'Two questions: today or in the past? One thing or many?', leadFr: 'Deux questions : aujourd’hui ou au passé ? Une chose ou plusieurs ?',
    cards: [
      ['blue', '1️⃣', 'THERE IS', 'Today · one thing', 'il y a (un / une)', ['there', 'is', 'a / an + thing'], 'There is a message for you.', 'Il y a un message pour vous.'],
      ['blue', '🔢', 'THERE ARE', 'Today · two or more', 'il y a (plusieurs)', ['there', 'are', 'things'], 'There are two messages for you.', 'Il y a deux messages pour vous.'],
      ['purple', '1️⃣', 'THERE WAS', 'Past · one thing', 'il y avait, il y a eu (un / une)', ['there', 'was', 'a / an + thing'], 'There was a big window in the kitchen.', 'Il y avait une grande fenêtre dans la cuisine.'],
      ['purple', '🔢', 'THERE WERE', 'Past · two or more', 'il y avait, il y a eu (plusieurs)', ['there', 'were', 'things'], 'There were twenty visitors last Saturday.', 'Il y a eu vingt visiteurs samedi dernier.']],
    shift: { t: 'Question and negative', fr: 'Question et négation', rows: [['There is a lift.', 'Is there a lift?', 'There isn’t a lift.'], ['There are stairs.', 'Are there any stairs?', 'There aren’t any stairs.']] },
    traps: [['There big trees in the garden.', 'There were big trees in the garden.', 'Don’t forget the verb.'], ['She arrived there are two years.', 'She arrived two years ago.', '« Il y a » + time = AGO.']],
    quiz: [{ q: '___ three calls for you yesterday afternoon.', o: ['There were', 'There was', 'There are'], h: 'Yesterday = past. Three calls = more than one.', e: 'past + many → there were' },
      { q: '___ any free apartments on the first floor?', o: ['Are there', 'Is there', 'There are'], h: 'It’s a question about apartments (more than one).', e: 'Are there any…?' },
      { q: 'Last winter, ___ a problem with the heating.', o: ['there was', 'there were', 'it had'], h: 'One problem, in the past.', e: 'past + one → there was' },
      { q: '« Elle a emménagé il y a deux mois. » → She moved in ___.', o: ['two months ago', 'there are two months', 'since two months'], h: 'Here, « il y a » is about time.', e: 'il y a + durée = ago' }] },
  { tab: 'A, an, the', isNew: true, title: 'Which small word?', lead: 'These words make your emails more precise.', leadFr: 'Ces petits mots rendent vos e-mails plus précis.',
    cards: [
      ['blue', '🆕', 'A / AN', 'The first time, one of many', 'un, une', ['a', 'question'], 'I have a question about an apartment.', 'J’ai une question sur un appartement.'],
      ['green', '🎯', 'THE', 'We know which one', 'le, la, les (précis)', ['the', 'apartment we visited'], 'The apartment we visited is still free.', 'L’appartement que nous avons visité est encore libre.'],
      ['amber', '🌍', 'NOTHING', 'In general', 'les… en général : pas d’article', ['families', 'music', 'advice'], 'Families need time.', 'Les familles ont besoin de temps.'],
      ['purple', '💼', 'A / AN + JOB', 'Always, for a job', 'métier : article obligatoire', ['I’m', 'a / an', 'job'], 'My son is an engineer.', 'Mon fils est ingénieur.']],
    shift: { t: 'First time, then second time', fr: 'Première mention, puis on sait de qui on parle.', rows: [['A woman called.', 'The woman is Irish.'], ['I sent a quote.', 'The quote is for May.']] },
    traps: [['I am sales manager.', 'I am a sales manager.', 'A job needs A or AN.'], ['The older people like the music.', 'Older people like music.', 'In general = no THE.']],
    quiz: [{ q: 'My sister is ___ nurse in London.', o: ['a', 'the', '(nothing)'], h: 'It’s a job.', e: 'a + job' },
      { q: 'A couple visited us on Monday. ___ couple comes from Cork.', o: ['The', 'A', '(nothing)'], h: 'It’s the second time. Now we know which couple.', e: 'second time → the' },
      { q: 'In general, ___ families visit two or three residences.', o: ['(nothing)', 'the', 'a'], h: 'All families, in general.', e: 'in general → no article' },
      { q: 'We had ___ enquiry from Belgium this morning.', o: ['an', 'a', '(nothing)'], h: 'First time + the word starts with a vowel sound.', e: 'an enquiry' }] }
],
3: [
  { tab: 'Must or don’t have to', title: 'Do it, your choice, or stop?', lead: 'Think of a traffic light: what can the other person do?', leadFr: 'Pensez à un feu : que peut faire l’autre personne ?',
    cards: [
      ['blue', '✅', 'MUST / HAVE TO', 'Do it. It is necessary.', 'c’est obligatoire', ['you', 'must / have to', 'verb'], 'You have to wear a badge.', 'Vous devez porter un badge.'],
      ['green', '🤷', 'DON’T HAVE TO', 'Your choice. It is not necessary.', 'ce n’est pas nécessaire', ['you', 'don’t have to', 'verb'], 'You don’t have to wear a suit.', 'Vous n’êtes pas obligé de porter un costume.'],
      ['red', '⛔', 'MUSTN’T', 'Stop. It is forbidden.', 'c’est interdit', ['you', 'mustn’t', 'verb'], 'You mustn’t smoke inside.', 'Il est interdit de fumer à l’intérieur.'],
      ['purple', '📅', 'WILL HAVE TO', 'Necessary, but later', 'il faudra', ['you', 'will have to', 'verb'], 'You will have to sign the contract in May.', 'Il faudra signer le contrat en mai.']],
    shift: { t: 'HAVE TO changes. MUST never changes.', fr: 'Have to se conjugue, must reste invariable.', rows: [['I have to', 'she has to'], ['I don’t have to', 'she doesn’t have to'], ['today: I have to', 'yesterday: I had to']] },
    traps: [['You must to sign here.', 'You must sign here.', 'MUST + verb, no “to”.'], ['It’s optional: you mustn’t come.', 'It’s optional: you don’t have to come.', 'MUSTN’T = forbidden.']],
    quiz: [{ q: 'Breakfast is optional. Residents ___ come.', o: ['don’t have to', 'mustn’t', 'have to'], h: 'Optional = your choice.', e: 'optional → don’t have to' },
      { q: 'You ___ share a resident’s phone number. It’s private.', o: ['mustn’t', 'don’t have to', 'have to'], h: 'It’s forbidden.', e: 'forbidden → mustn’t' },
      { q: 'Thomas ___ work last Saturday, because Julie was ill.', o: ['had to', 'must', 'has to'], h: '“Last Saturday” = past.', e: 'past → had to' }] },
  { tab: 'It is done', isNew: true, title: 'The action first: is cleaned, must be signed', lead: 'In a procedure, the action is more important than the person. French often uses « on ».', leadFr: 'Dans une procédure, l’action compte plus que la personne. En français, on dit souvent « on ».',
    cards: [
      ['blue', '🔁', 'IS / ARE + DONE', 'A habit', 'on nettoie, c’est nettoyé', ['thing', 'is / are', 'cleaned'], 'The rooms are cleaned every morning.', 'On nettoie les chambres tous les matins.'],
      ['purple', '⏮️', 'WAS / WERE + DONE', 'In the past', 'on a envoyé', ['thing', 'was / were', 'sent'], 'The letters were sent on Friday.', 'On a envoyé les courriers vendredi.'],
      ['amber', '⏭️', 'WILL BE + DONE', 'In the future', 'on réparera', ['thing', 'will be', 'repaired'], 'The door will be repaired tomorrow.', 'On réparera la porte demain.'],
      ['green', '✅', 'MUST BE + DONE', 'It is necessary', 'il faut signer', ['thing', 'must be', 'signed'], 'The contract must be signed today.', 'Il faut signer le contrat aujourd’hui.']],
    shift: { t: 'Person first, then action first', fr: 'De la personne à l’action', rows: [['We clean the rooms.', 'The rooms are cleaned.'], ['Paul sent the letters.', 'The letters were sent.']] },
    traps: [['The contract must be sign.', 'The contract must be signed.', 'BE + signed, sent, given, written.'], ['The keys are give at reception.', 'The keys are given at reception.', 'give → given']],
    quiz: [{ q: 'The new price list ___ to every family tomorrow.', o: ['will be sent', 'will send', 'will be send'], h: 'Future: will be + sent.', e: 'will be sent' },
      { q: 'Every visit must be ___ by email.', o: ['confirmed', 'confirm', 'confirming'], h: 'must be + verb with -ed', e: 'must be confirmed' },
      { q: 'Meals ___ in the restaurant from noon.', o: ['are served', 'serve', 'are serving'], h: 'The meals don’t do the action.', e: 'Meals are served' },
      { q: 'The keys ___ at reception yesterday.', o: ['were left', 'was left', 'are left'], h: 'Yesterday + more than one key.', e: 'past + many → were left' }] },
  { tab: 'Is or are?', isNew: true, title: 'One or many? The verb must agree', lead: 'Some words look like many, but the verb is singular.', leadFr: 'Certains mots semblent pluriels, mais le verbe est au singulier.',
    cards: [
      ['blue', '🙋', 'EVERYONE + IS / HAS', 'everyone · everybody · nobody', 'tout le monde : singulier, comme en français', ['everyone', 'is / has'], 'Everyone has a copy.', 'Tout le monde a un exemplaire.'],
      ['green', '👥', 'PEOPLE + ARE / HAVE', 'people = they', 'les gens : pluriel', ['people', 'are / have'], 'People are happy here.', 'Les gens sont heureux ici.'],
      ['amber', '📦', 'INFORMATION + IS', 'information · advice · furniture · news', 'pas de pluriel en anglais', ['information', 'is'], 'The information is on the website.', 'Les informations sont sur le site.'],
      ['purple', '👤', 'HE / SHE + S', 'One person: add -s', 'une personne : on ajoute -s', ['she', 'verb + s'], 'Karen wants an answer today.', 'Karen veut une réponse aujourd’hui.']],
    traps: [['I have two informations.', 'I have two pieces of information.', 'INFORMATION never takes -s.'], ['The people is friendly.', 'The people are friendly.', 'PEOPLE = they.']],
    quiz: [{ q: 'Everyone ___ ready for the meeting.', o: ['is', 'are', 'be'], h: 'Everyone = like he or she.', e: 'everyone is' },
      { q: 'People ___ a lot of questions about the price.', o: ['have', 'has', 'having'], h: 'People = they.', e: 'people have' },
      { q: 'Her furniture ___ arriving on Thursday.', o: ['is', 'are', 'be'], h: 'FURNITURE is like INFORMATION.', e: 'the furniture is' },
      { q: 'The director ___ our results every Monday.', o: ['checks', 'check', 'checking'], h: 'One person → + s.', e: 'he or she checks' }] }
],
4: [
  { tab: 'Compare & recommend', title: 'Compare, recommend, say what happens next', lead: 'Four tools to defend your idea.', leadFr: 'Quatre outils pour défendre votre idée.',
    cards: [
      ['blue', '⚖️', '-ER THAN · MORE … THAN', 'Compare two things', 'plus … que', ['cheap + er / more useful', 'than'], 'A visit is more useful than a brochure.', 'Une visite est plus utile qu’une brochure.'],
      ['green', '🏆', 'THE BEST · THE MOST', 'Number one', 'le meilleur, le plus', ['the', 'best / most useful'], 'It’s the most useful solution.', 'C’est la solution la plus utile.'],
      ['amber', '👍', 'RECOMMEND · SHOULD', 'Give your advice', 'recommander, devrait', ['recommend', 'verb + ing'], 'I recommend calling them today. We should call them today.', 'Je recommande de les appeler aujourd’hui. Nous devrions les appeler aujourd’hui.'],
      ['purple', '➡️', 'IF … WILL …', 'Action, then result', 'si + présent, futur', ['If', 'present', 'will', 'verb'], 'If we answer quickly, they will trust us.', 'Si nous répondons vite, ils nous feront confiance.']],
    shift: { t: 'Three steps', fr: 'Trois degrés', rows: [['cheap', 'cheaper than', 'the cheapest'], ['useful', 'more useful than', 'the most useful'], ['good', 'better than', 'the best']] },
    traps: [['If we will call today, they will come.', 'If we call today, they will come.', 'No WILL after IF.'], ['I recommend to call them.', 'I recommend calling them.', 'RECOMMEND + -ing. SHOULD + verb.']],
    quiz: [{ q: 'A phone call is ___ an email.', o: ['more personal than', 'more personal that', 'personaler than'], h: 'Long adjective: more … than', e: 'more personal than' },
      { q: 'If we ___ our prices clearly, families will be less worried.', o: ['explain', 'will explain', 'explaining'], h: 'After IF: present.', e: 'If we explain…, families will…' },
      { q: 'I recommend ___ one guest apartment ready.', o: ['keeping', 'to keep', 'keep'], h: 'recommend + -ing', e: 'recommend keeping' }] },
  { tab: 'Talk about numbers', isNew: true, title: 'Explain the figures in a table', lead: 'First question: can you count it? One visit, two visits: yes. Money, time: no.', leadFr: 'Première question : peut-on le compter ? Une visite, deux visites : oui. L’argent, le temps : non.',
    cards: [
      ['blue', '🔢', 'MANY / FEWER', 'You can count: visits, calls, families', 'beaucoup de / moins de (dénombrable)', ['many / fewer', 'visits'], 'We had fewer visits in August.', 'Nous avons eu moins de visites en août.'],
      ['green', '💧', 'MUCH / LESS', 'You can’t count: money, time, work', 'beaucoup de / moins de (indénombrable)', ['much / less', 'time'], 'It takes less time.', 'Cela prend moins de temps.'],
      ['amber', '📈', 'WENT UP / WENT DOWN', 'by = the difference · from … to … = start and end', 'augmenter / baisser de, de … à …', ['went up', 'by 10', '/', 'from 20 to 30'], 'Visits went up from 20 to 30.', 'Les visites sont passées de 20 à 30.'],
      ['purple', '🍰', 'HALF OF · 40 PER CENT OF', 'A part of the total', 'la moitié de, 40 % de', ['half / 40 per cent', 'of', 'the families'], 'Half of the families came back.', 'La moitié des familles sont revenues.']],
    traps: [['We had less calls in July.', 'We had fewer calls in July.', 'One call, two calls: FEWER. Many people say “less” when they speak.'], ['Forty per cents of families agree.', 'Forty per cent of families agree.', 'PER CENT: no -s.']],
    quiz: [{ q: 'We received ___ emails in August than in June.', o: ['fewer', 'less', 'much'], h: 'One email, two emails: you can count them.', e: 'fewer emails' },
      { q: 'A video call takes ___ time than a visit.', o: ['less', 'fewer', 'many'], h: 'You can’t say “one time, two times” for minutes and hours.', e: 'less time' },
      { q: 'Enquiries went up ___ 50 to 75.', o: ['from', 'by', 'of'], h: 'You have the start and the end.', e: 'from 50 to 75' },
      { q: '___ of the visitors came by car.', o: ['Thirty per cent', 'Thirty per cents', 'The thirty per cents'], h: 'No -s.', e: 'thirty per cent of…' }] },
  { tab: 'Longer sentences', isNew: true, title: 'Join two ideas: who, that, where', lead: 'Two short sentences become one richer sentence.', leadFr: 'Deux phrases courtes deviennent une phrase plus riche.',
    cards: [
      ['blue', '👤', 'WHO', 'For a person', 'qui (personne)', ['a person', 'who', 'verb'], 'I met a man who speaks four languages.', 'J’ai rencontré un homme qui parle quatre langues.'],
      ['green', '📦', 'THAT / WHICH', 'For a thing', 'qui, que (chose)', ['a thing', 'that / which', 'verb'], 'We have a garden that is open all day.', 'Nous avons un jardin qui est ouvert toute la journée.'],
      ['amber', '📍', 'WHERE', 'For a place', 'où', ['a place', 'where', 'person', 'verb'], 'This is the room where we have our meetings.', 'Voici la salle où nous faisons nos réunions.'],
      ['purple', '✂️', 'NO WORD', 'Before I, you, we, they: you can cut it', 'que : on peut le supprimer', ['the family', 'I met'], 'The family I met was very kind.', 'La famille que j’ai rencontrée était très gentille.']],
    shift: { t: 'From two sentences to one', fr: 'De deux phrases à une seule', rows: [['I called a client. She lives in Oslo.', 'I called a client who lives in Oslo.'], ['It’s a village. We have two residences there.', 'It’s a village where we have two residences.']] },
    traps: [['I met a woman who she lives alone.', 'I met a woman who lives alone.', 'WHO replaces SHE.'], ['The apartment what I prefer is sunny.', 'The apartment that I prefer is sunny.', '« que » = THAT here, never WHAT.']],
    quiz: [{ q: 'The solution ___ I recommend is simple.', o: ['that', 'who', 'what'], h: 'A solution is a thing.', e: 'the solution that I recommend' },
      { q: 'We need a room ___ families can talk quietly.', o: ['where', 'who', 'what'], h: 'A room is a place.', e: 'a room where families can talk' },
      { q: 'The adviser ___ called you is my colleague.', o: ['who', 'what', 'where'], h: 'An adviser is a person.', e: 'the adviser who called you' },
      { q: 'The residents ___ yesterday were very friendly.', o: ['I met', 'I met them', 'what I met'], h: 'You can cut the small word. Don’t add “them”.', e: 'the residents (that) I met' }] }
]
};
/* Each part keeps one list of questions for the score. "at" = position in that list. */
PARTS.forEach(p => { let n = 0; p.grammar = { topics: GRAMMAR[p.n], quiz: GRAMMAR[p.n].flatMap(t => { t.at = n; n += t.quiz.length; return t.quiz; }) }; });
const slots = a => `<div class="g-slots">${a.map(x => `<span>${esc(x)}</span>`).join('')}</div>`;
const gCard = c => `<article class="g-card t-${c[0]}"><header><i aria-hidden="true">${c[1]}</i><div><h5>${esc(c[2])}</h5><p>${esc(c[3])}</p></div></header><p class="fr">${esc(c[4])}</p>${slots(c[5])}<div class="g-ex"><button type="button" data-say="${esc(c[6])}" aria-label="Listen: ${esc(c[6])}">▶</button><div><strong>${esc(c[6])}</strong><span class="fr">${esc(c[7])}</span></div></div></article>`;
const topicHtml = (t, i) => `<div class="g-topic ${i ? 'off' : ''}" data-topic="${i}">
  <div class="g-head"><h4>${esc(t.title)}</h4><p>${esc(t.lead)}<span class="fr"> ${esc(t.leadFr)}</span></p></div>
  ${t.align ? `<div class="g-align">${t.align.map(([l, w]) => `<div><b>${esc(l)}</b><p>${w.map(([k, x]) => `<span class="w-${k}">${esc(x)}</span>`).join(' ')}</p></div>`).join('')}</div>` : ''}
  ${t.choose ? `<div class="g-choose"><b>How do I choose?</b>${t.choose.map(([q, a, c]) => `<p><span>${esc(q)}</span><strong class="t-${c}">${esc(a)}</strong></p>`).join('')}</div>` : ''}
  <div class="g-cards n${t.cards.length}">${t.cards.map(gCard).join('')}</div>
  ${t.shift ? `<div class="g-shift"><b>${esc(t.shift.t)}</b><span class="fr"> ${esc(t.shift.fr)}</span><div class="${t.shift.rows.some(r => r.join('').length > 24) ? 'long' : ''}">${t.shift.rows.map(r => `<p>${r.map(x => `<span>${esc(x)}</span>`).join('<i aria-hidden="true">→</i>')}</p>`).join('')}</div></div>` : ''}
  <div class="g-traps">${t.traps.map(([b, g, w]) => `<div><p class="no">✗ ${esc(b)}</p><p class="yes">✓ ${esc(g)}</p><small>${esc(w)}</small></div>`).join('')}</div>
  <h4 class="g-try">Your turn · ${t.quiz.length} questions</h4><div class="g-quiz"></div>
  ${i < 2 ? `<div class="button-row"><button type="button" class="btn secondary compact" data-gnext="${i + 1}">Next grammar point →</button></div>` : ''}</div>`;
function openTopic(sec, i) { hush(); $$('.g-topic', sec).forEach((x, k) => x.classList.toggle('off', k !== i)); $$('[data-gt]', sec).forEach((b, k) => { b.classList.toggle('active', k === i); b.setAttribute('aria-pressed', k === i); }); }

/* ---------------- Full simulation (new situations) ---------------- */
const SIM_STAY = 'Good afternoon, this is Sophie Grant, G, R, A, N, T, from Bluebird Relocation. I’m calling for a client, Mr Peter Nolan. He’s seventy-four, and he’d like to book a trial stay of two weeks, from Monday the eighth of March to Monday the twenty-second. He’ll arrive by train at about three in the afternoon, so he needs a taxi from the station. He’s a vegetarian, and he’d love a room with a view of the garden. Could you send me the price by email before Friday? My address is sophie at bluebird dot example. Thank you.';
const SIM_OPEN = 'Hi Véronique, it’s Paul, the director. Our open day is on Saturday the thirteenth of March, from ten to four. Could you explain the plan to your team? First, everyone has to arrive at a quarter to nine to prepare the rooms. Then, when visitors arrive, write down their names and phone numbers. Tours are for six people maximum. You mustn’t go into apartments where residents live, so only show apartment fifteen. And finally, give each family a feedback form before they leave. Thanks a lot!';
const SIM_TWO = `<p><em>Your director can pay for ONE new project this year.</em></p>
<table><tr><th></th><th>A · Minibus to town</th><th>B · Guest apartment for trial stays</th></tr>
<tr><td>Cost per year</td><td>€15,000</td><td>€9,000</td></tr>
<tr><td>For</td><td>Current residents</td><td>Future residents</td></tr>
<tr><td>Families who asked for it</td><td>35%</td><td>62%</td></tr>
<tr><td>Expected new residents per year</td><td>2</td><td>6</td></tr>
<tr><td>Problem</td><td>Needs a driver</td><td>One apartment is not rented</td></tr></table>`;
const SIM = [
  { id: 's1', part: 1, type: 'single', scen: 'PART 1 · PHONE CALL', title: 'Reassure a worried caller', context: 'A man is calling from Canada.', audio: 'Hello. I’m calling from Canada. My aunt lives alone in France and she had a fall last week. She’s fine, but I’m really worried. I don’t know where to start.', instruction: 'Choose the best answer.',
    opts: ['I’m sorry to hear that. I’m Véronique, and I can help you. Could you tell me a little more about your aunt?', 'We have apartments from €1,450 a month.', 'You should call a doctor, not us.', 'Canada is a beautiful country. I’d like to go there.'], ans: 0, time: 80, criteria: ['You show that you understand.', 'You say who you are and ask a question.'], hint: 'First the person, then the business.', answer: 'The first answer shows empathy, presents you and asks an open question. Prices come later.' },
  { id: 's2', part: 1, type: 'oral', scen: 'PART 1 · AT THE RESIDENCE', title: 'Welcome a couple', context: 'Mr and Mrs Evans, both 75, arrive without an appointment. They live in France and want to sell their house.', instruction: 'Welcome them, present yourself, ask two questions and propose a next step. Speak for 45 to 60 seconds.', time: 140,
    criteria: ['You welcome them and present your role.', 'You ask two useful questions.', 'You propose a next step.'], hint: 'Welcome → I’m Véronique → What…? When…? → I suggest… → Is that OK?',
    models: { a2: 'Good morning, and welcome to the residence! I’m Véronique, the sales manager. Please have a seat. Would you like a coffee? You don’t need an appointment, I have time now. What size of apartment would you like? And when do you want to sell your house? I suggest a short tour this morning. It takes about 45 minutes. Then I can give you our brochure with the prices. Is that OK for you?',
      b1: 'Good morning, Mr and Mrs Evans, and welcome! I’m Véronique and I’m in charge of sales here. Please come in and have a seat. It’s no problem if you don’t have an appointment, I have some time now. So, if I understand correctly, you’re going to sell your house and you’d like to live somewhere easier. Could you tell me what size of apartment you have in mind, and when you would like to move? If you like, I can show you a one-bedroom and a two-bedroom apartment this morning, so that you can compare. Then we can look at the prices together. Does that sound good?' } },
  { id: 's3', part: 2, type: 'form', formHead: '📝 TRIAL STAY — BOOKING FORM', scen: 'PART 2 · VOICEMAIL', title: 'Complete the booking form', context: 'A relocation agency leaves a message.', audio: SIM_STAY, instruction: 'Complete the form with keywords.', time: 220,
    fields: [{ l: 'Caller', a: ['grant', 'bluebird'], m: 'Sophie Grant (Bluebird Relocation)' }, { l: 'Guest', a: ['nolan', 'peter'], m: 'Mr Peter Nolan, 74' }, { l: 'Dates', a: ['8', '22'], m: 'Monday 8 to Monday 22 March' }, { l: 'Arrival time', a: ['3', 'three', '15'], m: 'About 3 p.m., by train' }, { l: 'Transport', a: ['taxi'], m: 'Taxi from the station' }, { l: 'Food', a: ['vegetarian'], m: 'Vegetarian' }, { l: 'Send the price before…', a: ['friday'], m: 'Friday, by email' }],
    criteria: ['You write the names and dates correctly.', 'You note the special requests.'], hint: 'Who is calling, and who is coming? They are two different people.', answer: 'Sophie Grant for Mr Nolan, 8 to 22 March, 3 p.m. by train, taxi, vegetarian, price by email before Friday.' },
  { id: 's4', part: 2, type: 'write', scen: 'PART 2 · EMAIL', title: 'Confirm the trial stay', context: 'Reply to Sophie Grant. The price is €980 for two weeks, meals included.', audio: SIM_STAY, audioLabel: 'Replay Ms Grant’s message', instruction: 'Write a short email (4 to 6 sentences): the dates, the price, the taxi and one other request.', time: 270,
    keywords: [['nolan'], ['8', '22'], ['980'], ['taxi'], ['vegetarian', 'garden']], kwLabels: ['Mr Nolan’s name', 'the dates (8 to 22 March)', 'the price (€980)', 'the taxi', 'a special request (vegetarian / garden view)'], threshold: 4,
    criteria: ['You confirm the key information.', 'Your email is polite and clear.'], hint: 'Dear Ms Grant, → Thank you for… → I’m happy to confirm… → The price is… → We will book… → Kind regards,',
    models: { a2: 'Dear Ms Grant, thank you for your call. I am happy to confirm Mr Nolan’s trial stay from 8 to 22 March. The price is 980 euros for two weeks, and meals are included. We will book a taxi from the station at 3 p.m. Vegetarian meals are no problem. He will also have a view of the garden. Please let me know if you have any questions. Kind regards, Véronique',
      b1: 'Dear Ms Grant, thank you for your message about Mr Nolan. I’m pleased to confirm his two-week trial stay from Monday 8 to Monday 22 March. The price is €980, including all meals, and our chef will prepare vegetarian dishes for him. As he is arriving by train at about 3 p.m., we will book a taxi from the station. He will also have an apartment with a view of the garden. Could you please send me his mobile number in case his train is late? I look forward to meeting him. Kind regards, Véronique' } },
  { id: 's5', part: 3, type: 'single', scen: 'PART 3 · MESSAGE FROM THE DIRECTOR', title: 'Understand the instructions', context: 'Paul, the director, leaves a message about the open day.', audio: SIM_OPEN, instruction: 'What mustn’t the team do?',
    opts: ['Show apartments where residents live.', 'Write down visitors’ phone numbers.', 'Arrive before ten o’clock.', 'Do tours with six people.'], ans: 0, time: 110, criteria: ['You understand what is forbidden.'], hint: 'mustn’t = forbidden. Listen for this word.', answer: 'They mustn’t go into residents’ apartments. They have to write down phone numbers and arrive at 8:45, and six people is the maximum.' },
  { id: 's6', part: 3, type: 'oral', scen: 'PART 3 · TEAM MEETING', title: 'Explain the open-day plan', context: 'You pass on Paul’s instructions to your team.', audio: SIM_OPEN, audioLabel: 'Replay Paul’s message', instruction: 'Explain the plan in 5 or 6 sentences: date, arrival time, steps, the rule and the final check.', time: 170,
    criteria: ['You give the date and the arrival time.', 'You explain the steps in order.', 'You mention what is forbidden and you check understanding.'], hint: 'Our open day is… → First… Then… Finally… → You mustn’t… → Any questions?',
    models: { a2: 'Our open day is on Saturday the 13th of March, from ten to four. First, you have to arrive at a quarter to nine to prepare the rooms. Then, please write down the visitors’ names and phone numbers. We can take six people for each tour. You mustn’t go into residents’ apartments. Please show apartment 15 only. Finally, give each family a feedback form. Is that clear?',
      b1: 'Paul has just given me the plan for our open day, which is on Saturday the 13th of March, from ten to four. First, we all have to be here at a quarter to nine, because we need to prepare the rooms. Then, when visitors arrive, please write down their names and phone numbers so we can call them the following week. Tours are for six people maximum. Be careful: you mustn’t go into apartments where residents live, so please show apartment 15 instead. Finally, make sure each family fills in a feedback form before they leave. Is that clear for everyone? Do you have any questions?' } },
  { id: 's7', part: 4, type: 'multi', scen: 'PART 4 · COMPARE TWO PROJECTS', title: 'Choose the useful facts', context: 'You want to recommend project B.', doc: SIM_TWO, instruction: 'Choose the TWO facts that support project B. Select exactly two answers.',
    opts: ['It costs €6,000 less per year than the minibus.', 'It could bring six new residents a year.', 'One apartment is not rented.', 'The minibus is for current residents.'], ans: [0, 1], time: 110, criteria: ['Your two facts are correct.', 'They support your choice.'], hint: 'Check the numbers: 15,000 − 9,000 = ?', answer: 'B costs €9,000 instead of €15,000 and could bring six new residents. “One apartment is not rented” is a disadvantage of B.' },
  { id: 's8', part: 4, type: 'write', scen: 'PART 4 · YOUR RECOMMENDATION', title: 'Write to your director', context: 'Your director wants your opinion before Friday.', doc: SIM_TWO, instruction: 'Recommend A or B in 5 to 7 sentences: your choice, two facts, one “however” and a conclusion.', time: 330,
    keywords: [['recommend', 'should', 'prefer', 'choose', 'suggest', 'opinion'], ['9000', '9 000', '15000', '15 000', 'cheap', 'expensive', '6000', '6 000'], ['six', '6 new', '62', '35', 'two new', '2 new'], ['however', 'although', 'but ', 'problem', 'disadvantage'], ['because', 'so ', 'if ']], kwLabels: ['a clear choice', 'the cost', 'another number from the table', 'a “however”', 'a linking word (because, so, if)'], threshold: 4,
    criteria: ['Your choice is clear.', 'You use two facts from the table.', 'You add a “however” and a conclusion.'], hint: 'I recommend… → because… → If we…, we will… → However,… → So my proposal is…',
    models: { a2: 'Dear Paul, I recommend project B, the guest apartment. It costs 9,000 euros a year, so it is cheaper than the minibus. 62% of families asked for it. If we offer trial stays, we will have more new residents. However, one apartment will not be rented. In my opinion, it is worth it. Kind regards, Véronique',
      b1: 'Dear Paul, thank you for the table. In my opinion, we should choose project B, the guest apartment for trial stays. It’s cheaper than the minibus, €9,000 instead of €15,000 a year, and 62% of families asked for it. If future residents can try our daily life for two weeks, they will decide more easily, and we could welcome six new residents a year. However, it means that one apartment won’t be rented. Although this is a disadvantage, I think the results will pay for it. So my proposal is to start in March and look at the results in September. Kind regards, Véronique' } }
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
  let live = false, tick = null, remain = 0, timeUpShown = false, media = null, recTick = null, recUrl = null, audioTimer = null;
  const getModel = (t, l) => { const m = t.models && t.models[l]; return typeof m === 'function' ? m() : m; };
  const partPhrases = t => PARTS[t.part - 1].phrases;
  function stopAll() { clearInterval(tick); clearInterval(recTick); clearInterval(audioTimer); try { if (media && media.state === 'recording') media.stop(); } catch { } hush(); }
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
      <p class="lx-label">TEST EN COURS</p><div class="lx-row"><span>⏱ Temps écoulé</span><b class="lx-elapsed">${Math.floor(r.elapsed / 60)} min</b></div><div class="lx-row"><span>◷ Durée habituelle</span><b>30–40 min</b></div>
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
      ${hasModel ? '<button type="button" data-coach="a2">🗣 Model B1</button><button type="button" data-coach="b1">🗣 Model B1+</button>' : '<button type="button" data-coach="answer">✓ Show the answer</button>'}
      ${t.type === 'form' ? '' : ''}</div></div><div class="coach-panel hidden"></div></div>`;
  }
  function feedbackHtml(t) {
    const r = R(), res = r.res[t.id];
    if (!res) return '';
    const next = `<div class="button-row"><button type="button" class="btn primary next-btn">${r.idx < tasks.length - 1 ? 'Tâche suivante →' : 'Voir mes résultats →'}</button>${t.models ? `<button type="button" class="btn ghost" data-say="${esc(getModel(t, 'b1'))}">▶ Listen to the B1+ model</button>` : ''}</div>`;
    if (res.skipped) return `<div class="lx-feedback neutral"><strong>Skipped.</strong> In the real test, a short simple answer is better than nothing. Here is what was expected:<div class="model">${esc(t.answer || getModel(t, 'a2') || '')}</div>${t.models ? `<div class="model"><b>B1+:</b> ${esc(getModel(t, 'b1'))}</div>` : ''}${next}</div>`;
    if (t.type === 'single' || t.type === 'multi') return `<div class="lx-feedback ${res.ok ? 'good' : 'bad'}"><strong>${res.ok ? '✓ Correct.' : '✗ Not quite.'}</strong> ${esc(t.answer)}${next}</div>`;
    if (t.type === 'form') return `<div class="lx-feedback ${res.ok ? 'good' : 'bad'}"><strong>${res.score} / ${res.max} fields correct.</strong> Expected information:<div class="model">${t.fields.map((f, i) => `${res.per[i] ? '✓' : '✗'} <b>${esc(f.l)}:</b> ${esc(f.m)}`).join('<br>')}</div>${next}</div>`;
    if (t.type === 'write') { const miss = t.kwLabels.filter((_, i) => !res.per[i]); return `<div class="lx-feedback ${res.ok ? 'good' : 'bad'}"><strong>${res.ok ? '✓ Your message contains the essential information.' : '◐ Some key information is missing.'}</strong> ${res.score} / ${res.max} key elements found.${miss.length ? `<br>Check: ${miss.map(esc).join(' · ')}.` : ''}<br><small>Automatic check of key facts only — grammar and style are reviewed with Tisha.</small><div class="model"><b>B1 model:</b> ${esc(getModel(t, 'a2'))}</div><div class="model"><b>B1+ model:</b> ${esc(getModel(t, 'b1'))}</div>${next}</div>`; }
    if (t.type === 'oral') { const sc = r.self[t.id] || []; return `<div class="lx-feedback neutral"><strong>🎙 Compare your answer with the models, then tick what you did.</strong><div class="model"><b>B1 model:</b> ${esc(getModel(t, 'a2'))}</div><div class="model"><b>B1+ model:</b> ${esc(getModel(t, 'b1'))}</div><div class="selfcheck">${t.criteria.map((c, i) => `<label><input type="checkbox" data-self="${i}" ${sc[i] ? 'checked' : ''}> ${esc(c)}</label>`).join('')}</div>${next}</div>`; }
    return '';
  }
  function render() {
    stopAll(); timeUpShown = false;
    const r = R();
    const top = `<div class="runner-top"><div class="mode-switch"><button type="button" data-mode="guided" class="${r.mode === 'guided' ? 'active' : ''}">🧭 Guided</button><button type="button" data-mode="exam" class="${r.mode === 'exam' ? 'active' : ''}">⏱ Exam conditions</button></div><span class="tiny">${r.finished ? 'Completed' : `Task ${r.idx + 1} of ${tasks.length}`}</span><button type="button" class="btn ghost compact restart">↺ Start again</button></div>`;
    if (r.finished) { root.innerHTML = top + resultsHtml(); bindTop(); bindResults(); updateAll(); return; }
    const t = tasks[r.idx], locked = !!r.res[t.id], guided = r.mode === 'guided';
    if (!live) {
      root.innerHTML = top + `<div class="start-card"><div><p class="mini-label">${guided ? 'GUIDED MODE' : 'EXAM CONDITIONS'}</p><h3>${r.idx || locked ? `Continue at task ${r.idx + 1} of ${tasks.length}` : `${tasks.length} tasks are ready`}</h3><p>${guided ? 'You have hints, phrases and model answers. The timer shows the time, but you can finish calmly.' : 'No hints and no transcript. At zero, the next task appears. You see your answers and the models at the end.'}</p><p class="fr">${guided ? 'Indices, phrases et modèles disponibles. Le minuteur est indicatif.' : 'Aucune aide, aucun transcript. À zéro, la tâche suivante s’affiche. Réponses et modèles à la fin.'}</p></div><button type="button" class="btn primary go-live">${r.idx || locked ? 'Continue' : 'Start'} →</button></div>`;
      bindTop(); $('.go-live', root).addEventListener('click', () => { live = true; render(); }); updateAll(); return;
    }
    root.innerHTML = top + `<div class="lx">${leftHtml(t)}<div class="lx-main">
      <p class="lx-scenario">${esc(t.scen)}</p><h3>${esc(t.title)}</h3><p class="lx-context">${esc(t.context)}</p><p class="lx-instruction">${esc(t.instruction)}</p>
      <div class="lx-icons"><button type="button" title="Listen to the instruction" data-say="${esc(t.context + ' ' + t.instruction)}">▶</button><button type="button" title="Replay" data-say="${esc(t.instruction)}">↻</button></div>
      ${t.doc ? `<p class="lx-sub">DOCUMENT ASSOCIÉ</p><div class="lx-doc">${t.doc}</div>` : ''}
      ${t.audio ? `<p class="lx-sub">DOCUMENT AUDIO</p><div class="lx-audio"><button type="button" class="play" aria-label="Play audio">▶</button><p>${esc(t.audioLabel || 'Appuyez pour écouter le document audio')}</p><div class="bar"><span></span></div>${guided ? `<div class="by-sentence"><b>🐢 Sentence by sentence</b>${sentences(t.audio).map((x, i) => `<button type="button" data-say="${esc(x)}" aria-label="Listen to sentence ${i + 1}">${i + 1}</button>`).join('')}</div><button type="button" class="lx-transcript-btn">Afficher le transcript</button><div class="lx-transcript hidden">${esc(t.audio)}</div>` : ''}</div>` : ''}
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
    $$('[data-mode]', root).forEach(b => b.addEventListener('click', () => { if (R().mode === b.dataset.mode) return; R().mode = b.dataset.mode; live = false; save(); render(); toast(b.dataset.mode === 'exam' ? 'Exam conditions: no help, automatic timing, results at the end.' : 'Guided mode: coach, models and feedback after each task.'); }));
    $('.restart', root).addEventListener('click', () => { const m = R().mode; state.runs[id] = { idx: 0, ans: {}, res: {}, self: {}, finished: false, elapsed: 0, mode: m }; tasks.forEach(t => { if (t.opts) orders[t.id] = shuffle(t.opts.map((_, i) => i)); }); live = false; save(); render(); });
  }
  function refreshValid(t) { const v = $('.lx-valid', root); if (v) v.disabled = !canValidate(t); }
  function bindTask(t, locked) {
    const r = R();
    const play = $('.lx-audio .play', root);
    if (play) play.addEventListener('click', () => {
      if (play.textContent === '■') { hush(); clearInterval(audioTimer); play.textContent = '▶'; $('.lx-audio .bar span', root).style.width = '0'; return; }
      const bar = $('.lx-audio .bar span', root); const words = t.audio.split(/\s+/).length; const dur = words / (2.5 * (Number($('#rateSel').value) || .9)); let s = 0;
      clearInterval(audioTimer); bar.style.width = '0'; play.textContent = '■';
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
      if (k === 'a2' || k === 'b1') panel.innerHTML = `<h5>🗣 MODEL ${k === 'a2' ? 'B1' : 'B1+'}</h5><div class="model">${esc(getModel(t, k))}</div><button type="button" class="btn secondary compact" data-say="${esc(getModel(t, k))}">▶ Listen</button>`;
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
        out.innerHTML = `<audio controls src="${recUrl}"></audio><a class="btn ghost compact" href="${recUrl}" download="Veronique-${t.id}-recording.${ext}">⬇ Download</a>`;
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
        const model = t.models ? `<b>B1:</b> ${esc(getModel(t, 'a2'))}<br><b>B1+:</b> ${esc(getModel(t, 'b1'))}` : t.type === 'form' ? t.fields.map(f => `<b>${esc(f.l)}:</b> ${esc(f.m)}`).join(' · ') : esc(t.answer);
        return `<div class="res-item"><strong>${i + 1}. ${esc(PART_NAMES[t.part - 1])} · ${esc(t.title)}</strong>${st}<p class="yours"><b>Your answer:</b> ${yours(t)}</p><div class="model">${model}</div></div>`; }).join('')}
      <div class="button-row"><button type="button" class="btn primary again">↺ Try again</button>${R().mode === 'guided' ? '<button type="button" class="btn secondary again-exam">⏱ Try again in exam conditions</button>' : ''}</div></div></div>`;
  }
  function bindResults() {
    const reset = m => { state.runs[id] = { idx: 0, ans: {}, res: {}, self: {}, finished: false, elapsed: 0, mode: m }; tasks.forEach(t => { if (t.opts) orders[t.id] = shuffle(t.opts.map((_, i) => i)); }); live = false; save(); render(); };
    $('.again', root).addEventListener('click', () => reset(R().mode));
    const ae = $('.again-exam', root); if (ae) ae.addEventListener('click', () => reset('exam'));
  }
  function stats() {
    const r = R(); let ok = 0, obj = 0, oral = 0, oralTotal = 0, done = 0;
    tasks.forEach(t => { const res = r.res[t.id]; if (res) done++; if (t.type === 'oral') { oralTotal++; if (res && !res.skipped) oral++; } else { obj++; if (res && res.ok && !res.skipped) ok++; } });
    return { ok, obj, oral, oralTotal, done, total: tasks.length, finished: r.finished, mode: r.mode };
  }
  render();
  return { stats, render, pause() { if (live && !R().finished) { live = false; render(); } else stopAll(); } };
}

/* =========================================================
   STATIONS (Parts 1–4)
   ========================================================= */
function stationHtml(p) {
  return `<section class="shell station page" id="sec-part${p.n}" data-page="part${p.n}">
  <div class="section-head"><div><p class="eyebrow">STEP ${p.n + 5} · PART ${p.n} OF 4</p><h2>${esc(p.fr)} <span class="fr" style="font-size:.6em">· ${esc(p.en)}</span></h2></div><span class="pill" id="pill-p${p.n}">0%</span></div>
  <div class="station-hero"><div class="station-num">${p.icon}</div><div><h3>What this part asks you to do</h3><p>${esc(p.what)}</p><p class="fr">${esc(p.whatFr)}</p></div></div>
  <div class="steps-row">${p.steps.map((s, i) => `<div><b>${i + 1} · ${esc(s[0])}</b>${esc(s[1])}</div>`).join('')}</div>
  <div class="sub-tabs" role="group" aria-label="Activities">${['🗂 Words', '💬 Phrases', '✏️ Grammar', '🧩 Word order', '⏱ Exam tasks'].map((x, i) => `<button type="button" data-sub="${i}" class="${i ? '' : 'active'}">${i + 1} · ${x}</button>`).join('')}</div>
  <div class="block"><div class="block-title"><h3>① Vocabulary</h3><span class="tag">CHOOSE · LISTEN · REUSE</span></div>
    <div class="explorer"><div class="explorer-controls"><label>Category<select class="v-cat">${p.vocab.map((c, i) => `<option value="${i}">${c.icon} ${esc(c.c)}</option>`).join('')}</select></label><label>Word / expression<select class="v-item"></select></label><button type="button" class="btn ghost compact v-all">Show the full list</button></div>
    <div><div class="vocab-card"><div class="vocab-icon v-icon"></div><div><p class="mini-label v-label"></p><h4 class="v-en"></h4><p class="fr v-fr"></p><p class="v-ex"></p></div><button type="button" class="btn secondary v-say">▶ Listen</button></div><div class="chip-bank v-chips"></div></div></div>
    <div class="vocab-table hidden v-table">${p.vocab.map(c => c.items.map(x => `<div><b>${c.icon} ${esc(x[0])}</b><span class="fr">${esc(x[1])}</span><br><small>${esc(x[2])}</small></div>`).join('')).join('')}</div></div>
  <div class="block"><div class="block-title"><h3>② Phrases for each step</h3><span class="tag">YOUR SENTENCE TOOLBOX</span></div>
    <div class="explorer"><div class="explorer-controls"><label>What do you want to do?<select class="ph-sel">${p.phrases.map((g, i) => `<option value="${i}">${esc(g.f)}</option>`).join('')}</select></label><button type="button" class="btn ghost compact ph-all">▶ Listen to all</button></div><div class="phrase-list ph-list"></div></div></div>
  <div class="block"><div class="block-title"><h3>③ Grammar spotlight</h3><span class="tag g-score">0 / ${p.grammar.quiz.length}</span></div>
    <div class="g-tabs" role="group" aria-label="Grammar points">${p.grammar.topics.map((t, i) => `<button type="button" data-gt="${i}" class="${i ? '' : 'active'}" aria-pressed="${!i}"><span>${'ABC'[i]}</span>${esc(t.tab)}${t.isNew ? '<em class="g-new">New</em>' : ''}</button>`).join('')}</div>
    ${p.grammar.topics.map(topicHtml).join('')}</div>
  <div class="block"><div class="block-title"><h3>④ Word order</h3><span class="tag o-score">0 / ${p.order.length}</span></div><p class="tiny">Click the words in the right order. Click a word in your answer to remove it.</p><div class="order-grid o-grid"></div></div>
  <div class="block"><div class="block-title"><h3>⑤ Exam-screen practice · ${esc(p.fr)}</h3><span class="tag">GUIDED FIRST · THEN EXAM CONDITIONS</span></div><div class="runner-host" id="run-p${p.n}"></div></div>
  </section>`;
}
$('#stations').innerHTML = PARTS.map(stationHtml).join('');

PARTS.forEach(p => {
  const sec = $('#sec-part' + p.n);
  const blocks = $$('.block', sec), showBlock = n => { hush(); blocks.forEach((b, i) => b.classList.toggle('off', i !== n)); $$('[data-sub]', sec).forEach((b, i) => { b.classList.toggle('active', i === n); b.setAttribute('aria-pressed', i === n); }); if (n !== 4 && runners['p' + p.n]) runners['p' + p.n].pause(); };
  $$('[data-sub]', sec).forEach(b => b.addEventListener('click', () => showBlock(+b.dataset.sub)));
  blocks.forEach((b, i) => { if (i < 4) { const n = document.createElement('div'); n.className = 'button-row block-next'; n.innerHTML = `<button type="button" class="btn secondary">Next: ${['the phrases', 'the grammar', 'word order', 'the exam tasks'][i]} →</button>`; n.firstChild.addEventListener('click', () => { showBlock(i + 1); $('.sub-tabs', sec).scrollIntoView({ block: 'start' }); }); b.append(n); } });
  showBlock(0); sec.openGrammar = i => { showBlock(2); openTopic(sec, i); };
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
  $$('[data-gt]', sec).forEach(b => b.addEventListener('click', () => openTopic(sec, +b.dataset.gt)));
  $$('[data-gnext]', sec).forEach(b => b.addEventListener('click', () => { openTopic(sec, +b.dataset.gnext); $('.g-tabs', sec).scrollIntoView({ block: 'start' }); }));
  const gqs = $$('.g-quiz', sec);
  p.grammar.topics.forEach((t, ti) => t.quiz.forEach((q, k) => {
    const qi = t.at + k, gq = gqs[ti];
    const key = `p${p.n}g${qi}`; const box = document.createElement('div'); box.className = 'qcu';
    const order = shuffle(q.o.map((_, i) => i));
    box.innerHTML = `<p>${k + 1}. ${esc(q.q)}</p><div class="qcu-opts">${order.map(i => `<button type="button" data-o="${i}">${esc(q.o[i])}</button>`).join('')}<button type="button" class="chip" data-hint>💡</button></div><div class="fb"></div>`;
    gq.append(box);
    const paint = () => { const v = state.gq[key]; $$('[data-o]', box).forEach(b => { b.classList.remove('correct', 'wrong'); if (v !== undefined && +b.dataset.o === v) b.classList.add(v === 0 ? 'correct' : 'wrong'); }); const fb = $('.fb', box); if (v === undefined) { fb.textContent = ''; fb.className = 'fb'; } else { fb.className = 'fb ' + (v === 0 ? 'good' : 'bad'); fb.textContent = v === 0 ? '✓ ' + q.e : '✗ Try again — ' + q.h; } };
    $$('[data-o]', box).forEach(b => b.addEventListener('click', () => { state.gq[key] = +b.dataset.o; save(); paint(); updateAll(); }));
    $('[data-hint]', box).addEventListener('click', () => { const fb = $('.fb', box); fb.className = 'fb'; fb.textContent = '💡 ' + q.h; });
    paint();
  }));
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
   STEP 10 · MY RULES (from her level test and lessons)
   ========================================================= */
const RULES = [
  ['It, never “il”', 'Il was really special.', 'It was really special. · It is on the ground floor.', 'Use IT for a thing, a place, the weather and the time.', 'IT pour une chose, un lieu, la météo, l’heure. Jamais « il ».'],
  ['Stay in the past', 'It was fantastic because everything is beautiful.', 'It was fantastic because everything was beautiful.', 'A story in the past? Every verb goes into the past.', 'Une histoire au passé : tous les verbes au passé.'],
  ['Spend time, not “pass” time', 'I passed a good weekend. · I pass one hour with a family.', 'I spent a good weekend. · I spend one hour with a family.', 'spend + time or money → past: spent', 'passer du temps / dépenser = spend, spent.'],
  ['Because or because of?', 'because of the stairs are difficult', 'because the stairs are difficult · because of the stairs', 'because + sentence · because of + noun', 'because + phrase · because of + nom.'],
  ['In case + present', 'Take my number in case you will be late.', 'Take my number in case you are late.', 'After IN CASE, use the present, not “will”.', 'Après in case : présent, jamais will.'],
  ['False friends in your job', 'I am a commercial. I assist to a formation.', 'I’m a sales adviser. I’m attending a training session.', 'a commercial = une publicité · to attend = assister à · a training session = une formation', 'Attention aux faux amis de votre métier !'],
  ['Go back', 'I loved Rome. I want to go there.', 'I loved Rome. I want to go back.', 'You know the place already? Say GO BACK.', 'Retourner dans un lieu déjà visité = go back.'],
  ['I found that…', 'I saw that the staff were kind.', 'I found that the staff were very kind.', 'I SAW = with your eyes. I FOUND THAT, I NOTICED THAT = your impression.', '« J’ai trouvé que » = I found that.'],
  ['Spelling: no French accents', 'rallye · spécial · expérience · unforgatable', 'really · special · experience · unforgettable', 'Read your text again before you validate. Look for accents and “il”.', 'Relisez avant de valider : pas d’accents en anglais.']
];
$('#rulesGrid').innerHTML = RULES.map((r, i) => `<article class="rule"><div class="n">${i + 1}</div><h4>${esc(r[0])}</h4><p class="bad-ex">✗ ${esc(r[1])}</p><p class="good-ex">✓ ${esc(r[2])}</p><p>${esc(r[3])}</p><p class="fr">${esc(r[4])}</p><button type="button" class="btn secondary compact" data-say="${esc(r[2])}">▶ Listen</button></article>`).join('');

/* =========================================================
   GAMES
   ========================================================= */
$$('[data-game]').forEach(b => b.addEventListener('click', () => { $$('[data-game]').forEach(x => x.classList.toggle('active', x === b)); $('#gameMemory').classList.toggle('hidden', b.dataset.game !== 'memory'); $('#gameHunter').classList.toggle('hidden', b.dataset.game !== 'hunter'); }));
// Memory
const PAIRS = [['a sales adviser', 'une commerciale'], ['an enquiry', 'une demande de renseignements'], ['a tour', 'une visite'], ['the ground floor', 'le rez-de-chaussée'], ['the monthly rent', 'le loyer mensuel'], ['a trial stay', 'un séjour découverte'], ['an open day', 'une journée portes ouvertes'], ['a nursing home', 'un EHPAD'], ['word of mouth', 'le bouche-à-oreille'], ['to move in', 'emménager'], ['head office', 'le siège'], ['a training session', 'une formation'], ['to attend', 'assister à'], ['a lift', 'un ascenseur'], ['a deposit', 'un dépôt de garantie'], ['to be worth it', 'en valoir la peine']];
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
  { w: ['The', 'apartment', 'is', 'sunny', 'and', 'il', 'has', 'a', 'balcony.'], x: 5, fix: 'it', rule: 'A thing or a place = IT.' },
  { w: ['We', 'visited', 'Rome', 'and', 'the', 'food', 'is', 'delicious.'], x: 6, fix: 'was', rule: 'The story is in the past: visited… was.' },
  { w: ['She', 'passes', 'a', 'lot', 'of', 'time', 'in', 'the', 'garden.'], x: 1, fix: 'spends', rule: 'passer du temps = spend time.' },
  { w: ['He', 'told', 'that', 'the', 'price', 'was', 'too', 'high.'], x: 1, fix: 'said', rule: 'No person after the verb = SAID.' },
  { w: ['There', 'was', 'many', 'visitors', 'last', 'Saturday.'], x: 1, fix: 'were', rule: 'Past + more than one = there WERE.' },
  { w: ['Take', 'an', 'umbrella', 'in', 'case', 'it', 'will rain.'], x: 6, fix: 'rains.', rule: 'in case + present.' },
  { w: ['I', 'suggest', 'to visit', 'the', 'residence', 'on', 'Friday.'], x: 2, fix: 'visiting', rule: 'suggest + -ing, like recommend.' },
  { w: ['Everyone', 'have', 'a', 'copy', 'of', 'the', 'price', 'list.'], x: 1, fix: 'has', rule: 'EVERYONE = singular verb.' },
  { w: ['We', 'moved', 'the', 'tour', 'because', 'the', 'bad', 'weather.'], x: 4, fix: 'because of', rule: 'because of + noun.' },
  { w: ['I', 'prefer', 'the', 'morning', 'than', 'the', 'afternoon.'], x: 4, fix: 'to', rule: 'prefer … TO …' }
];
const GMAP = [['Past simple, was / were', 'Lessons 1 and 6'], ['Past simple or present perfect', 'Lesson 6'], ['Going to, will, present continuous for plans', 'Lesson 7'], ['Can, could, should, may', 'Lessons 2, 5 and 6'], ['At, on, in', 'Lessons 5 and 6'], ['Because, so, although, in case, instead', 'Lessons 3 and 7'], ['Polite questions', 'Lessons 4 and 5']];
$('#grammarMap').innerHTML = `<div><h4>✓ Already practised</h4><ul>${GMAP.map(([a, b]) => `<li><span>${esc(a)}</span><small>${esc(b)}</small></li>`).join('')}</ul></div><div><h4>★ New for your exam</h4><ul>${PARTS.flatMap(p => p.grammar.topics.map((t, i) => t.isNew ? `<li><span>${esc(t.tab)}</span><button type="button" class="linkish" data-gopen="${p.n}-${i}">Part ${p.n} →</button></li>` : '')).join('')}</ul></div>`;
$$('[data-gopen]').forEach(b => b.addEventListener('click', () => { const [n, i] = b.dataset.gopen.split('-').map(Number); goPage('part' + n); $('#sec-part' + n).openGrammar(i); setTimeout(() => $('#sec-part' + n + ' .sub-tabs').scrollIntoView({ block: 'start' }), 60); }));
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
   STEP 11 · SCENARIOS · 12 situations from her job
   ========================================================= */
const STUDIO = [
  { id: 'firstcall', part: 1, icon: '📞', title: 'A daughter calls about her mother', sit: 'A woman calls from Ireland. Her mother, 80, lives alone in France. She wants information.', sitFr: 'Une femme appelle d’Irlande. Sa mère, 80 ans, vit seule en France. Elle veut des renseignements.',
    steps: [['Greet', 'Good morning, Véronique speaking. How can I help you?', 'Thank you for calling us.'], ['Show empathy', 'I understand why you’re worried.', 'You’re doing the right thing.'], ['Ask', 'Could you tell me a little about your mother?', 'What does she enjoy doing?'], ['Explain', 'She would have her own apartment, and there is always someone here.', 'Lunch and activities are included.'], ['Next step', 'I can send you our brochure today.', 'Would you like to visit with her when you’re in France?']],
    models: { a2: 'Good morning, Véronique speaking. Thank you for calling. I understand why you’re worried. Could you tell me a little about your mother? What does she enjoy doing? In our residence, she would have her own apartment, and there is always someone here to help. Lunch and activities are included. I can send you our brochure today. Would you like to visit with her?',
      b1: 'Good morning, Véronique speaking. Thank you for calling. I understand why you’re worried, especially as you live in another country. Could you tell me a little about your mother and what she enjoys doing? With us, she would have her own apartment and stay independent, but there is always someone here if she needs help. Lunch and activities are included, so she would meet people quickly. I’ll send you our brochure today, and if you like, we could organise a video call before you come to France.' } },
  { id: 'tour', part: 1, icon: '🏡', title: 'Show a family around', sit: 'Mr Clarke and his daughter are here for a tour. You show them the residence.', sitFr: 'M. Clarke et sa fille viennent visiter. Vous leur montrez la résidence.',
    steps: [['Start', 'Let me show you around. The tour takes about forty minutes.', 'Please stop me if you have any questions.'], ['Shared areas', 'This is the lounge. We have activities here every afternoon.', 'On your left, you can see the restaurant.'], ['The apartment', 'This is a one-bedroom apartment on the ground floor.', 'You can bring your own furniture.'], ['Safety', 'There is someone on site day and night.', 'You press this button if you need help.'], ['Close', 'What do you think? How do you feel here?', 'Would you like to stay for lunch?']],
    models: { a2: 'Let me show you around. The tour takes about forty minutes. This is the lounge. We have activities here every afternoon. On your left, you can see the restaurant. Now, this is a one-bedroom apartment on the ground floor. You can bring your own furniture. There is someone here day and night. What do you think? Would you like to stay for lunch?',
      b1: 'Let me show you around. It takes about forty minutes, and please stop me if you have any questions. This is the lounge, where we have activities every afternoon, and on your left you can see the restaurant. Now, here is a one-bedroom apartment on the ground floor. It’s unfurnished, so you can bring your own furniture and feel at home. If you need help, you just press this button, because there is someone on site day and night. So, how do you feel here? If you have time, you could stay for lunch and meet some of our residents.' } },
  { id: 'hesitant', part: 1, icon: '🤔', title: 'A father doesn’t want to move', sit: 'A son wants an apartment for his father, but the father says: “I’m fine in my house.”', sitFr: 'Un fils cherche un appartement pour son père, mais celui-ci dit : « Je suis très bien chez moi. »',
    steps: [['Listen', 'I understand. Your house is important to you.', 'How long have you lived there?'], ['Reassure', 'You don’t have to decide today.', 'Our residents are free to go out when they like.'], ['Ask', 'What would you miss most about your house?', 'What is difficult at home at the moment?'], ['Suggest', 'Why don’t you come for lunch one day, just to see?', 'You could also try a two-week stay.'], ['Close', 'Take your time. It’s your decision.', 'Here’s my number in case you have any questions.']],
    models: { a2: 'I understand. Your house is important to you. How long have you lived there? You don’t have to decide today. Our residents are independent, and they can go out when they like. What would you miss most about your house? Why don’t you come for lunch one day, just to see? Take your time. It’s your decision. Here is my number.',
      b1: 'I completely understand. Your house is full of memories. How long have you lived there? Please don’t worry, you don’t have to decide anything today. Many of our residents felt the same at first. They still go out, see their friends and cook when they want to. What would you miss most about your house? If you like, you could come for lunch one day, just to see, or try a two-week stay. Then you can go home and think about it. Here’s my number in case you have any questions.' } },
  { id: 'unhappy', part: 1, icon: '😟', title: 'A family is unhappy', sit: 'A daughter calls. You promised to send a quote last week, but she didn’t receive it.', sitFr: 'Une fille appelle : vous aviez promis un devis la semaine dernière, elle ne l’a pas reçu.',
    steps: [['Apologise', 'I’m really sorry about that.', 'You’re right, you should have it by now.'], ['Check', 'Let me check your file.', 'Could you confirm your email address, please?'], ['Explain', 'I can see the problem: the address was wrong.', 'It was our mistake.'], ['Solve', 'I’m sending it to you now.', 'The price won’t change.'], ['Close', 'Can you see it in your mailbox?', 'Thank you for your patience.']],
    models: { a2: 'I’m really sorry about that. Let me check your file. Could you confirm your email address, please? Ah, I can see the problem. The address was wrong. It was our mistake. I’m sending the quote to you now. The price won’t change. Can you see it in your mailbox? Thank you for your patience.',
      b1: 'I’m really sorry about that. You’re right, you should have it by now. Let me check your file. Could you confirm your email address, please? I can see what happened: there was a mistake in the address, so the email never arrived. I’m sending it to you again while we’re talking. The price is still the same, of course, and I’ll keep the apartment for you until Friday. Can you see my email now? Thank you very much for your patience.' } },
  { id: 'report', part: 2, icon: '🗒️', title: 'Report a voicemail to a colleague', sit: 'You listened to Mr Whitfield’s voicemail. You tell Julie about it.', sitFr: 'Vous avez écouté le message de M. Whitfield. Vous le résumez à Julie.',
    steps: [['Who', 'Mr Whitfield called this morning.', 'He called about his mother, Margaret.'], ['What', 'He said that she was looking for a one-bedroom apartment.', 'She needs the ground floor because of the stairs.'], ['How much', 'He told me that their budget was 1,900 euros a month.', 'That’s nineteen hundred, meals included.'], ['When', 'They’d like to visit on Thursday the fourteenth, after half past two.', 'He asked if small dogs were allowed.'], ['Action', 'Could you call him back today?', 'I think apartment 004 is perfect for her.']],
    models: { a2: 'Julie, Mr Whitfield called this morning about his mother, Margaret. He said that she was looking for a one-bedroom apartment on the ground floor. He told me that their budget was 1,900 euros a month with meals. They’d like to visit on Thursday the fourteenth, after half past two. He asked if small dogs were allowed. Could you call him back today?',
      b1: 'Julie, I had a message from Mr Whitfield about his mother, Margaret, who is 79. He told me that she was looking for a one-bedroom apartment on the ground floor, because stairs are difficult for her. Their budget is about 1,900 euros a month, including meals. They’d like to visit on Thursday the fourteenth, after half past two, and he asked if her small dog was allowed. I think apartment 004 is perfect. Could you call him back today and let me know what he says?' } },
  { id: 'confirm', part: 2, icon: '✉️', title: 'Confirm a tour by email', sit: 'After a phone call, you confirm Emma Clarke’s tour in writing.', sitFr: 'Après un appel, vous confirmez la visite d’Emma Clarke par écrit.',
    steps: [['Open', 'Dear Ms Clarke,', 'Thank you for your call this morning.'], ['Confirm', 'I’m happy to confirm your tour on Tuesday at 11 a.m.', 'The tour takes about forty minutes.'], ['Invite', 'We would also like to invite you and your father for lunch.', 'Please tell us if there is something he doesn’t eat.'], ['Practical', 'There is a car park in front of the building.', 'I’ll wait for you at reception.'], ['Close', 'I look forward to meeting you both.', 'Kind regards, Véronique']],
    models: { a2: 'Dear Ms Clarke, thank you for your call this morning. I am happy to confirm your tour on Tuesday at 11 a.m. The tour takes about forty minutes. We would also like to invite you and your father for lunch. There is a car park in front of the building. I will wait for you at reception. I look forward to meeting you both. Kind regards, Véronique',
      b1: 'Dear Ms Clarke, thank you for your call this morning. I’m pleased to confirm your tour on Tuesday at 11 a.m. It takes about forty minutes, and I’ll show you two different apartments so that your father can compare them. We would also like to invite you both for lunch with our residents. Could you please let me know if there is something he doesn’t eat? There is a car park in front of the building, and I’ll be waiting for you at reception. I look forward to meeting you. Kind regards, Véronique' } },
  { id: 'procedure', part: 3, icon: '📋', title: 'Explain a new procedure to your team', sit: 'Head office wants every tour in the online calendar. You explain it at the Monday meeting.', sitFr: 'Le siège veut que chaque visite soit dans le calendrier en ligne. Vous l’expliquez à l’équipe.',
    steps: [['Source', 'I’ve just had a message from head office.', 'There’s a new procedure for tours.'], ['When', 'It starts on Monday the first of February.', 'Until then, nothing changes.'], ['Steps', 'First, book the tour in the calendar. Then, call the family the day before.', 'Finally, send an email within 24 hours.'], ['Good news', 'You don’t have to fill in the paper form any more.', 'This will save us time.'], ['Check', 'Is that clear for everyone?', 'Thomas, could you repeat the three steps, please?']],
    models: { a2: 'I have a message from head office. There is a new procedure for tours. It starts on Monday the first of February. First, book the tour in the online calendar. Then, call the family the day before. Finally, send an email within 24 hours. You don’t have to fill in the paper form any more. Is that clear for everyone?',
      b1: 'I’ve just had a message from head office about a new procedure for tours. It starts on Monday the first of February, so until then nothing changes. First, you’ll have to book every tour in the online calendar. Then, call the family the day before to confirm. Finally, send a follow-up email within 24 hours. The good news is that you don’t have to fill in the paper form any more, so this will save us time. Is that clear for everyone? Thomas, could you repeat the three steps, please?' } },
  { id: 'newcolleague', part: 3, icon: '🧑‍💼', title: 'Train a new sales adviser', sit: 'Lucy starts today. You explain how to welcome a family.', sitFr: 'Lucy commence aujourd’hui. Vous lui expliquez comment accueillir une famille.',
    steps: [['Welcome her', 'Welcome to the team, Lucy!', 'Today, I’m going to explain how we welcome families.'], ['Before', 'Before the tour, you have to read the family’s file.', 'Check that the apartment is clean.'], ['During', 'First, offer a coffee and listen.', 'Don’t talk about the price in the first five minutes.'], ['After', 'After the tour, write down what is important for them.', 'You must reply within 24 hours.'], ['Check', 'Do you have any questions?', 'You can come with me this afternoon to watch.']],
    models: { a2: 'Welcome to the team, Lucy! I’m going to explain how we welcome families. Before the tour, you have to read their file and check the apartment. When they arrive, first offer a coffee and listen. Don’t talk about the price too early. After the tour, write down what is important for them. You must send an email within 24 hours. Do you have any questions?',
      b1: 'Welcome to the team, Lucy! Today, I’m going to explain how we welcome families. Before the tour, you have to read their file and check that the apartment is clean and warm. When they arrive, offer them a coffee and listen first, because they are often worried. You don’t have to talk about the price immediately, but you must answer honestly if they ask. After the tour, write down what matters most to them, and send a personal email within 24 hours. Do you have any questions? You can come with me this afternoon to see how it works.' } },
  { id: 'movein', part: 3, icon: '📦', title: 'Explain the moving day to a family', sit: 'Mr Clarke moves in next Friday. You give his family the practical instructions.', sitFr: 'M. Clarke emménage vendredi prochain. Vous donnez les consignes pratiques à sa famille.',
    steps: [['Open', 'We’re looking forward to welcoming your father on Friday.', 'Let me explain how the day will go.'], ['Arrival', 'Please arrive between nine and ten.', 'The moving van can park behind the building.'], ['To do', 'First, we sign the papers. Then, I’ll give you the keys.', 'You’ll have to bring his ID and the insurance certificate.'], ['Rules', 'You can use the big lift until noon.', 'You mustn’t leave boxes in front of the doors.'], ['Reassure', 'Lunch is ready for all of you at half past twelve.', 'Call me if you need anything.']],
    models: { a2: 'We’re looking forward to welcoming your father on Friday. Please arrive between nine and ten. The moving van can park behind the building. First, we sign the papers. Then, I’ll give you the keys. Please bring his ID and the insurance certificate. You can use the big lift until noon, but you mustn’t leave boxes in front of the doors. Lunch is at half past twelve. Is everything clear?',
      b1: 'We’re all looking forward to welcoming your father on Friday, so let me explain how the day will go. If you arrive between nine and ten, the moving van can park behind the building. First, we’ll sign the papers together, so you’ll have to bring his ID and the insurance certificate. Then I’ll give you the keys. You can use the big lift until noon, but you mustn’t leave boxes in front of the doors, for safety reasons. Lunch will be ready for all of you at half past twelve. Is everything clear? Please call me if you need anything.' } },
  { id: 'results', part: 4, icon: '📊', title: 'Present your team’s results', sit: 'You present the quarter to head office: 120 enquiries, 45 tours, 9 new residents. Last quarter: 100, 30, 6.', sitFr: 'Vous présentez le trimestre au siège : 120 demandes, 45 visites, 9 nouveaux résidents. Trimestre précédent : 100, 30, 6.',
    steps: [['Topic', 'I’d like to present our results for this quarter.', 'The results are good.'], ['Numbers', 'We had 120 enquiries and 45 tours.', 'Nine new residents moved in.'], ['Compare', 'That’s better than last quarter, when we had six.', 'The number of tours went up from 30 to 45.'], ['Reason', 'The main reason is that we call families back more quickly.', 'However, we still have some empty apartments.'], ['Next', 'Next quarter, we’re going to organise an open day.', 'Do you have any questions?']],
    models: { a2: 'I’d like to present our results for this quarter. They are good. We had 120 enquiries and 45 tours, and nine new residents moved in. Last quarter, we had only six. The main reason is that we call families back more quickly. However, we still have some empty apartments. Next quarter, we’re going to organise an open day.',
      b1: 'I’d like to present our results for this quarter, and I’m happy to say that they’re better than last time. We had 120 enquiries instead of 100, and the number of tours went up from 30 to 45. As a result, nine new residents moved in, compared with six last quarter. I think the main reason is that my team now calls families back within 24 hours. However, we still have some empty apartments, so next quarter we’re going to organise an open day. Do you have any questions?' } },
  { id: 'openday', part: 4, icon: '🎈', title: 'Convince your director: an open day', sit: 'Your director thinks an open day is too much work. You try to convince him.', sitFr: 'Votre directeur trouve qu’une journée portes ouvertes demande trop de travail. Vous argumentez.',
    steps: [['Idea', 'I recommend organising an open day in the spring.', 'I think it’s the best way to meet families.'], ['Reason', 'Last year, nine families moved in after our open days.', 'It’s also cheaper than adverts.'], ['Result', 'If families visit, they will feel at home.', 'They can talk to our residents.'], ['However', 'You’re right, it takes a lot of time.', 'However, my team can prepare everything.'], ['End', 'So my proposal is a Saturday in March.', 'What do you think?']],
    models: { a2: 'I recommend organising an open day in the spring. I think it’s the best way to meet families. Last year, nine families moved in after our open days. It’s also cheaper than adverts. If families visit, they will feel at home. You’re right, it takes a lot of time. However, my team can help. So my proposal is a Saturday in March. What do you think?',
      b1: 'I recommend organising an open day in the spring, because in my opinion it’s the best way to meet families. Last year, nine families moved in after our two open days, and it cost much less than our newspaper adverts. If people can visit, have a coffee and talk to our residents, they will understand that we are not a nursing home. You’re right, it takes a lot of time. However, my team can prepare everything, and some residents would love to help. So my proposal is a Saturday in March. What do you think?' } },
  { id: 'empty', part: 4, icon: '🔑', title: 'Five empty apartments: find a solution', sit: 'Five apartments are empty. You can lower the rent by 10% or offer a free trial week. Choose and explain.', sitFr: 'Cinq appartements sont vides. Baisser le loyer de 10 % ou offrir une semaine d’essai ? Choisissez et justifiez.',
    steps: [['Problem', 'At the moment, we have five empty apartments.', 'We have two possible solutions.'], ['Compare', 'The first solution is faster, but more expensive.', 'A lower rent costs us money every month.'], ['Choose', 'In my opinion, we should offer a free trial week.', 'It’s better for families, too.'], ['Reason', 'Many families hesitate because they are afraid of a big change.', 'After one week, they will know if they like it.'], ['End', 'However, we have to choose a date to check the results.', 'Let’s try it for three months.']],
    models: { a2: 'At the moment, we have five empty apartments. We have two solutions. A lower rent is faster, but it costs us money every month. In my opinion, we should offer a free trial week. Many families hesitate because they are afraid of a big change. After one week, they will know if they like it. Let’s try it for three months.',
      b1: 'At the moment, we have five empty apartments, and there are two possible solutions. We could lower the rent by 10%. It’s faster, but it would cost us money every month, and our other residents might not be happy. In my opinion, we should offer a free trial week instead. Families often hesitate because they’re afraid of a big change, and if they can try first, the decision will be easier. However, we have to check the results, so I suggest that we try it for three months and look at the numbers in June.' } }
];
function renderStudio() {
  const i = state.studioIdx = Math.max(0, Math.min(STUDIO.length - 1, state.studioIdx || 0)), s = STUDIO[i], lvl = state.studioLvl === 'b1' ? 'b1' : 'a2';
  $('#studioSel').value = i;
  $('#studioCard').innerHTML = `<div class="studio-head"><div class="studio-ic">${s.icon}</div><div><p class="mini-label">SCENARIO ${i + 1} OF ${STUDIO.length} · PART ${s.part} · ${esc(PART_NAMES[s.part - 1].toUpperCase())}</p><h3>${esc(s.title)}</h3><p>${esc(s.sit)}</p><p class="fr">${esc(s.sitFr)}</p></div></div>
    <ol class="studio-steps">${s.steps.map((st, k) => `<li><span class="st-n">${k + 1}</span><div><b>${esc(st[0])}</b>${st.slice(1).map(ph => `<button type="button" class="st-phrase" data-say="${esc(ph)}">▶ ${esc(ph)}</button>`).join('')}</div></li>`).join('')}</ol>
    <div class="model-box studio-model"><div class="model-head"><div><p class="mini-label">MODEL ANSWER</p><h3>Listen, then say it in your own words</h3></div><div class="level-switch" id="studioLevels"><button type="button" data-sl="a2" class="${lvl === 'a2' ? 'active' : ''}">B1</button><button type="button" data-sl="b1" class="${lvl === 'b1' ? 'active' : ''}">B1+</button></div></div>
      <details class="studio-reveal"><summary>👁 Show the model (try first without it!)</summary><p class="model-text">${esc(s.models[lvl])}</p></details>
      <div class="button-row"><button type="button" class="btn secondary" data-say="${esc(s.models[lvl])}">▶ Listen to the model</button><button type="button" class="btn ghost" id="studioCopy">Copy</button></div></div>
    <div class="studio-turn"><p class="mini-label">YOUR TURN · 60 SECONDS</p><div class="button-row"><button type="button" class="btn primary" id="stRec">🎙 Record my answer</button><span class="tiny" id="stClock">Use the five steps above as your plan.</span></div><div id="stOut"></div>
      <label class="studio-done"><input type="checkbox" id="stDone" ${state.studio[s.id] ? 'checked' : ''}> I practised this scenario aloud</label></div>`;
  $$('[data-sl]').forEach(b => b.addEventListener('click', () => { state.studioLvl = b.dataset.sl; save(); renderStudio(); }));
  $('#studioCopy').addEventListener('click', async () => { try { await navigator.clipboard.writeText(s.models[lvl]); toast('Model copied.'); } catch { toast('Copy is not available in this browser.'); } });
  $('#stDone').addEventListener('change', e => { state.studio[s.id] = e.target.checked; save(); updateAll(); paintStudioPill(); });
  $('#stRec').addEventListener('click', () => recordInto($('#stRec'), $('#stClock'), $('#stOut'), 'scenario-' + s.id));
  paintStudioPill();
}
const paintStudioPill = () => { $('#studioPill').textContent = `${STUDIO.filter(x => state.studio[x.id]).length} / ${STUDIO.length} practised`; };
$('#studioSel').innerHTML = STUDIO.map((s, i) => `<option value="${i}">${s.icon} Part ${s.part} · ${esc(s.title)}</option>`).join('');
$('#studioSel').addEventListener('change', e => { stopRec(); state.studioIdx = +e.target.value; save(); renderStudio(); });
$('#studioPrev').addEventListener('click', () => { state.studioIdx = (state.studioIdx - 1 + STUDIO.length) % STUDIO.length; save(); renderStudio(); });
$('#studioNext').addEventListener('click', () => { state.studioIdx = (state.studioIdx + 1) % STUDIO.length; save(); renderStudio(); });
renderStudio();

/* =========================================================
   STEP 13 · REPORT, EVALUATION AND ROUTE
   ========================================================= */
/* Wording copied from the CFL fiche pédagogique */
const SKILLS = ['1- Préparation au test', 'B1.1  Parler - Prendre part à une conversation : Discuter de manière simple sur des sujets d’intérêt personnel ou professionnel.', 'B1.1 Comprendre - Écouter : Comprendre des informations essentielles dans des messages clairs et des discussions simples sur des thèmes familiers.', 'B1.1 Comprendre - Lire : Comprendre des textes narratifs simples ou des informations pratiques comme des consignes.', 'B1.1 Écrire - Rédiger un texte court et structuré sur un sujet familier.', 'B1.1  Parler - S’exprimer oralement en continu : Raconter des événements passés en liant des phrases claires.'];
const MODES = ['Mise en situation/ jeu de rôle', 'Exercices guidés', 'Compréhension (orale/écrite)', 'Auto-évaluation', 'Observation en situation'];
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
  return { parts, sim, hunt, studio, tour: Object.keys(state.tour).length, screens: SCREENS.filter((_, i) => state.screens[i]).length };
}
const ROUTE = [['job', '💼', 'My job title', 'Choose the right words'], ['setup', '🖥️', 'The opening screens', 'Level, job, company'], ['card', '🗂️', 'My answer card', 'Check and print'], ['intro', '🗣️', 'Present myself', 'Choose one version'], ['tour', '🔎', 'The test screen', '8 zones + method'], ['part1', '👋', 'Part 1 · Welcome', 'Accueil et interaction'], ['part2', '📝', 'Part 2 · Write down', 'Recueil et transcription'], ['part3', '📢', 'Part 3 · Pass on', 'Recueil et transmission'], ['part4', '💡', 'Part 4 · Argue', 'Recueil et exploitation'], ['clinic', '🩹', 'My rules & games', 'Your own mistakes'], ['studio', '🎭', 'Scenarios', '12 real situations'], ['simulation', '⏱️', 'Full simulation', '8 new tasks'], ['report', '🏁', 'My report', 'Results & opinion']];
function updateAll() {
  if (!runners.sim) return;
  const c = collect();
  const done = [!!P().role && P().role !== 'care', c.screens === SCREENS.length, !missing() && READY.every((_, i) => state.ready[i]), state.introSaid && Object.values(state.follow).filter(Boolean).length >= 3, c.tour === TOUR.length && state.methodOk, ...c.parts.map(x => x.r.finished), Object.values(state.hunt.tried).filter(x => x === 'solved').length >= HUNT.length || state.mem.wins > 0, c.studio >= 6, c.sim.finished, state.stars > 0];
  const firstOpen = done.indexOf(false);
  $('#routeGrid').innerHTML = ROUTE.map((r, i) => `<a href="#${r[0]}" class="${done[i] ? 'done' : i === firstOpen ? 'next' : ''}"><span>${done[i] ? '✓' : i + 1}</span><strong>${r[1]} ${r[2]}</strong><small>${r[3]}</small></a>`).join('');
  const nx = ROUTE[firstOpen < 0 ? ROUTE.length - 1 : firstOpen]; $('#continueBtn').href = '#' + nx[0]; $('#continueBtn').textContent = done.some(Boolean) ? `Continue: ${nx[2]} →` : 'Start with step 1 →';
  const pct = Math.round(done.filter(Boolean).length / done.length * 100);
  $('#routeBar').style.width = pct + '%'; $('#progressPill').textContent = pct + '% complete';
  c.parts.forEach((x, i) => { const s = $('#sec-part' + (i + 1)); $('#pill-p' + (i + 1)).textContent = x.pct + '% · task ' + Math.min(x.r.done + (x.r.finished ? 0 : 1), x.r.total) + '/' + x.r.total; $('.g-score', s).textContent = `${x.g} / ${x.gt} correct`; $('.o-score', s).textContent = `${x.o} / ${x.ot} correct`; });
  $('#simPill').textContent = c.sim.finished ? `${c.sim.ok}/${c.sim.obj} objective · ${c.sim.oral}/${c.sim.oralTotal} oral` : c.sim.done ? `In progress · ${c.sim.done}/${c.sim.total}` : 'Not started';
  $('#gamesPill').textContent = `Error hunter ${c.hunt}/${HUNT.length} · Memory wins ${state.mem.wins}`;
  $('#reportGrid').innerHTML = c.parts.map((x, i) => `<article><span>Part ${i + 1} · ${esc(PART_NAMES[i])}</span><strong>${x.r.ok}/${x.r.obj}</strong><small>exam tasks · grammar ${x.g}/${x.gt} · order ${x.o}/${x.ot}</small></article>`).join('') +
    `<article><span>Full simulation</span><strong>${c.sim.ok}/${c.sim.obj}</strong><small>objective · oral ${c.sim.oral}/${c.sim.oralTotal} · ${c.sim.mode === 'exam' ? 'exam conditions' : 'guided'}</small></article><article><span>Scenario studio</span><strong>${c.studio}/${STUDIO.length}</strong><small>scenarios practised aloud</small></article><article><span>Error hunter</span><strong>${c.hunt}/${HUNT.length}</strong><small>first-try corrections</small></article><article><span>Memory match</span><strong>${state.mem.best ?? '—'}</strong><small>best number of moves</small></article><article><span>Learner rating</span><strong>${state.stars ? '★'.repeat(state.stars) : '—'}</strong><small>${esc(state.helped || 'satisfaction')}</small></article>`;
}
function reportLines() {
  const c = collect(), p = P();
  return ['SPEAKEASYTISHA · VÉRONIQUE · LILATE IA · MY EXAM PREPARATION', 'Independent training — not an official LILATE result.', '',
    'MA FICHE RÉPONSE', ...cardRows().map(([l, v]) => `${l} : ${v || '—'}`), `Opening screens: ${c.screens}/${SCREENS.length} · Follow-up questions answered aloud: ${Object.values(state.follow).filter(Boolean).length}/${FOLLOW.length}`, '',
    ...c.parts.map((x, i) => `Part ${i + 1} – ${PART_NAMES[i]}: exam tasks ${x.r.ok}/${x.r.obj} (${x.r.done}/${x.r.total} done) · grammar ${x.g}/${x.gt} · word order ${x.o}/${x.ot}`),
    `Scenario studio: ${c.studio}/${STUDIO.length} scenarios practised aloud`,
    `Full simulation (${c.sim.mode === 'exam' ? 'exam conditions' : 'guided'}): ${c.sim.ok}/${c.sim.obj} objective · oral ${c.sim.oral}/${c.sim.oralTotal} · ${c.sim.finished ? 'completed' : `${c.sim.done}/${c.sim.total} tasks`}`,
    `Error hunter: ${c.hunt}/${HUNT.length} first try · Memory best: ${state.mem.best ?? '—'} moves`, '',
    'ÉVALUATION', `Compétences: ${state.evalSkills.map(i => SKILLS[i]).join(' | ')}`, `Modalités: ${state.evalModes.map(i => MODES[i]).join(', ')}`, `Niveau d’acquisition: ${state.evalLevel}`, `Observations: ${state.evalNotes || '—'}`, '',
    'LEARNER FEEDBACK', `Rating: ${state.stars || '—'}/5 · Helped most: ${state.helped || '—'}`, `Comment: ${state.comment || '—'}`, '', `Lesson: ${state.evalUrl}`, `Generated: ${new Date().toLocaleString()}`];
}
function trackLine() {
  const contenu = `LILATE IA – préparation personnalisée (profil commerciale – résidences seniors) : 1. Intitulé de poste 2. Écrans d’ouverture 3. Fiche réponse 4. Présentation 5. Écran du test et méthode 6. Accueil et interaction 7. Recueil et transcription 8. Recueil et transmission 9. Recueil et exploitation 10. Grammaire et jeux 11. Scénarios 12. Simulation complète`;
  return [new Date().toLocaleDateString('fr-FR'), state.evalSkills.map(i => SKILLS[i]).join(', '), state.evalUrl, contenu, state.evalModes.map(i => MODES[i]).join(', '), state.evalLevel, state.evalNotes || ''].map(v => String(v).replace(/[\t\n]/g, ' ')).join('\t');
}
function download(text, name, type) { const blob = new Blob([text], { type }); const url = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 600); }
$('#dlTxt').addEventListener('click', () => { download(reportLines().join('\n'), 'Veronique-LILATE-My-Exam-Report.txt', 'text/plain;charset=utf-8'); $('#reportMsg').textContent = 'TXT report downloaded.'; });
$('#dlHtml').addEventListener('click', () => {
  const lines = reportLines();
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Véronique · LILATE IA · Report</title><style>body{font-family:Arial,sans-serif;background:#f5f7fb;color:#14201c;margin:0;padding:32px}.w{max-width:860px;margin:auto}.h{background:#1b2a4a;color:#fff;border-radius:20px;padding:26px}.h span{color:#ffc46b}section{background:#fff;border:1px solid #d9e0ec;border-radius:16px;padding:18px;margin-top:14px}p{margin:6px 0}</style></head><body><div class="w"><div class="h"><small>SPEAKEASYTISHA · LILATE IA</small><h1>Véronique · <span>My exam preparation</span></h1><p>Independent training report — not an official LILATE or CEFR result.</p></div><section>${lines.slice(3).map(l => l ? `<p>${esc(l)}</p>` : '<br>').join('')}</section></div></body></html>`;
  download(html, 'Veronique-LILATE-My-Exam-Report.html', 'text/html;charset=utf-8'); $('#reportMsg').textContent = 'Readable report downloaded — open it in any browser.';
});
const copy = async (t, ok) => { try { await navigator.clipboard.writeText(t); $('#reportMsg').textContent = ok; toast(ok); } catch { $('#reportMsg').textContent = 'Copy is not available in this browser — use a download button.'; } };
$('#copyReport').addEventListener('click', () => copy(reportLines().join('\n'), 'Results copied.'));
$('#copyTrack').addEventListener('click', () => copy(trackLine(), 'Fiche line copied — paste it into the spreadsheet row.'));

/* =========================================================
   PAGES · one step at a time
   ========================================================= */
const PAGES = ['home', ...ROUTE.map(r => r[0])];
$$('.page').forEach(sec => {
  const i = PAGES.indexOf(sec.dataset.page); if (i < 1) return;
  const n = document.createElement('nav'); n.className = 'page-nav'; n.setAttribute('aria-label', 'Steps');
  n.innerHTML = `<a class="btn ghost" href="#${PAGES[i - 1]}">← ${i === 1 ? 'My route' : ROUTE[i - 2][2]}</a><a class="btn ghost" href="#home">My route</a>${i < PAGES.length - 1 ? `<a class="btn primary" href="#${PAGES[i + 1]}">${ROUTE[i][2]} →</a>` : ''}`;
  $$('a', n).forEach((a, k) => { if (k === 1 && i === 1) a.remove(); });
  (sec.dataset.navhost ? $(sec.dataset.navhost) : sec).append(n);
});
function showPage(p) {
  if (!PAGES.includes(p)) p = 'home';
  hush(); stopMic(); stopRec(); Object.values(runners).forEach(r => r.pause());
  $$('.page').forEach(s => s.classList.toggle('off', s.dataset.page !== p));
  const i = PAGES.indexOf(p); $('#where').textContent = i ? `Step ${i} of ${ROUTE.length} · ${ROUTE[i - 1][2]}` : 'My route';
  state.page = p; save(); window.scrollTo({ top: 0, behavior: 'instant' });
}
function goPage(p) { if (location.hash === '#' + p) showPage(p); else location.hash = p; }
window.addEventListener('hashchange', () => showPage(location.hash.slice(1)));

renderAdvisor(); renderScreen(); renderCard(); renderIntro(); updateAll();
showPage(location.hash.slice(1) || 'home');
window.addEventListener('beforeunload', save);
})();
