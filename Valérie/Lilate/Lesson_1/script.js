/* =========================================================
   Valérie · LILATE IA · My Exam Preparation · SpeakEasyTisha
   Profile: executive assistant (assistante de direction) · property development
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
const STORE = 'valerie_lilate_ia_prep_v2';
const defaults = () => ({
  profile: { role: '', level: '', sit: '', job: '', sector: '', company: '', size: '', contacts: '', status: 'former', field: 'propdev', hobby: 'travel', why: 'both' },
  page: 'home', screen: 0, screens: {}, photo: null, rules: {}, ready: {},
  introLvl: '15', introSaid: false, follow: {},
  gq: {}, order: {}, runs: {}, tour: {}, methodOk: false, studio: {}, studioIdx: 0, studioLvl: 'a2',
  hunt: { first: {}, tried: {}, idx: 0 }, mem: { wins: 0, best: null },
  evalSkills: [0, 1, 2, 3, 4], evalModes: [0, 1, 2, 3], evalLevel: 'En cours', evalNotes: '', evalUrl: 'https://speakeasytisha.github.io/Valerie/LILATE_My_Exam/index.html', sprintBest: 0,
  stars: 0, helped: '', comment: '', font: 16, fr: true, voice: 'en-GB', rate: '0.9'
});
let state = defaults();
try { const raw = localStorage.getItem(STORE); if (raw) { const s = JSON.parse(raw); state = { ...state, ...s, profile: { ...state.profile, ...(s.profile || {}) }, hunt: { ...state.hunt, ...(s.hunt || {}) }, mem: { ...state.mem, ...(s.mem || {}) } }; } } catch { }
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
async function recordInto(btn, clock, out, file, onDone) {
  if (rec && rec.state === 'recording') { rec.stop(); return; }
  if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') { toast('Recording is not available here. Say your answer aloud, then tick the box.'); return; }
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true }); const chunks = []; let sec = 0, tick = null;
    const r = rec = new MediaRecorder(stream);
    r.ondataavailable = e => { if (e.data.size) chunks.push(e.data); };
    r.onstop = () => {
      clearInterval(tick); stream.getTracks().forEach(x => x.stop());
      const url = URL.createObjectURL(new Blob(chunks, { type: r.mimeType || 'audio/webm' })), ext = (r.mimeType || '').includes('mp4') ? 'm4a' : 'webm';
      out.innerHTML = `<audio controls src="${url}"></audio><a class="btn ghost compact" href="${url}" download="Valerie-${file}.${ext}">⬇ Download</a>`;
      btn.textContent = '🎙 Record again'; clock.textContent = `Recorded · ${fmt(sec)}. Listen and compare with the model.`; if (onDone) onDone();
    };
    r.start(); btn.textContent = '■ Stop'; clock.textContent = '00:00 / 01:00';
    tick = setInterval(() => { sec++; clock.textContent = `${fmt(sec)} / 01:00`; if (sec >= 60 && r.state === 'recording') r.stop(); }, 1000);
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
   STEP 1 · CHOOSE MY PROFILE
   Valérie: executive assistant to a director in property development.
   ========================================================= */
const ROLES = {
  assistant: { badge: '★ Best match', cls: 'best', title: 'Assistante de direction – promotion immobilière', en: 'Executive assistant · property development', job: 'executive assistant',
    why: 'This is your real experience: the director’s diary, his business trips, meetings and preparatory files. The test will give you situations you know well.',
    fr: 'C’est votre vraie expérience : l’agenda du directeur, ses déplacements, les réunions et les dossiers préparatoires. Le test vous donnera des situations que vous maîtrisez.',
    expect: ['A partner calls to move a meeting with the director', 'You book a hotel for the director’s trip', 'You pass on a change of plan to the project team', 'You present the key figures of a project file'] },
  general: { badge: 'Possible', cls: 'ok', title: 'Assistante de direction', en: 'Executive assistant · no specific field', job: 'executive assistant',
    why: 'The same job, without the field. The situations stay very general: diary, travel, meetings, emails.',
    fr: 'Le même métier, sans le secteur : les situations restent très générales (agenda, déplacements, réunions, e-mails).',
    expect: ['A visitor arrives for the director', 'You confirm a meeting by email', 'You explain a new office procedure'] },
  reception: { badge: 'Possible', cls: 'ok', title: 'Accueil et relation client – profil général', en: 'Reception & customer relations', job: 'customer relations',
    why: 'Simple and safe, but it doesn’t show your real experience of organising a director’s work.',
    fr: 'Simple et sûr, mais il ne met pas en valeur votre expérience d’organisation auprès d’un directeur.',
    expect: ['Welcoming visitors', 'Phone calls and messages', 'Small customer problems'] },
  tech: { badge: '✗ Avoid', cls: 'no', title: 'Promotrice / responsable de programmes immobiliers', en: 'Property developer · project manager', job: '',
    why: 'This is your director’s job, not yours. It could bring technical topics: financing, building permits, construction contracts.',
    fr: 'C’est le métier de votre directeur, pas le vôtre : vous pourriez avoir des sujets techniques (financement, permis, marchés de travaux).',
    expect: ['Financing a project', 'Building regulations', 'Construction contracts'] }
};
function renderAdvisor() {
  $('#advisorGrid').innerHTML = Object.entries(ROLES).map(([k, r]) => `<article class="adv ${r.cls} ${k === P().role ? 'chosen' : ''}"><div class="adv-top"><span class="adv-badge">${r.badge}</span></div><h4 lang="fr">${esc(r.title)}</h4><p class="tiny">${esc(r.en)}</p><p>${esc(r.why)}</p><p class="fr">${esc(r.fr)}</p><p class="mini-label">SITUATIONS YOU COULD GET</p><ul>${r.expect.map(e => `<li>${esc(e)}</li>`).join('')}</ul><button type="button" class="btn ${k === P().role ? 'primary' : 'ghost'} compact" data-pick="${k}" aria-pressed="${k === P().role}">${k === P().role ? '✓ My choice' : 'Choose this profile'}</button></article>`).join('');
  $$('[data-pick]').forEach(b => b.addEventListener('click', () => {
    const k = b.dataset.pick, old = ROLES[P().role]?.title;
    P().role = k;
    if (k !== 'tech' && (!P().job.trim() || P().job === old)) P().job = ROLES[k].title;
    save(); renderAdvisor(); renderScreen(); renderCard(); renderIntro(); updateAll();
    toast(k === 'tech' ? 'Think again: choose the job you really did — executive assistant.' : 'Saved. Your profile is now on screen 5.');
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
  sector: { immo: 'Promotion immobilière / immobilier', admin: 'Administration / services aux entreprises', accueil: 'Accueil / relation client', btp: 'Construction / BTP', autre: 'Autre secteur' },
  size: { xs: 'Moins de 10 salariés', s: '10 à 49 salariés', m: '50 à 249 salariés', l: '250 salariés et plus' },
  contacts: { partenaires: 'Partenaires, architectes et investisseurs', clients: 'Clients et acquéreurs', collegues: 'Collègues internationaux', aucun: 'Personne pour le moment' }
};
function fieldFb(k) {
  const v = String(P()[k] || '').trim(); if (!v) return ['', '', ''];
  const ok = (en, fr) => ['ok', '✓ ' + en, fr], look = (en, fr) => ['look', '⚠ ' + en, fr];
  switch (k) {
    case 'level': return v === 'B1' ? ok('A safe, honest start for your good level. Confirm it with Tisha before the exam.', 'Un point de départ sûr pour votre bon niveau. À confirmer avec Tisha avant l’examen.')
      : v === 'B2' ? ok('Possible — choose B2 only if Tisha confirms it after your mock tests.', 'Possible : choisissez B2 seulement si Tisha le confirme après vos tests blancs.')
      : v[0] === 'A' ? look('This is lower than your level. You have a good level: B1 or B2.', 'C’est en dessous de votre niveau : vous êtes en B1 ou B2.') : look('This is too high as a starting level. Choose B1 or B2 with Tisha.', 'C’est trop élevé : choisissez B1 ou B2 avec Tisha.');
    case 'sit': return v === 'etudiant' ? look('Choose the situation that is true for you today.', 'Choisissez la situation qui est vraie pour vous aujourd’hui.')
      : v !== 'poste' ? ok('Fine. Your job line can be your last job: assistante de direction in promotion immobilière. Check it with Tisha.', 'D’accord : la ligne « métier » peut être votre dernier poste, assistante de direction en promotion immobilière. À vérifier avec Tisha.')
      : ok('Fine, if this is true for you today.', 'D’accord, si c’est vrai pour vous aujourd’hui.');
    case 'job': return /promotrice|promoteur|responsable de programme|ing[ée]nieu|conducteur|juri|notaire|financ/i.test(v) ? look('This is not the job you did. It brings technical topics. Write “Assistante de direction”.', 'Ce n’est pas votre métier et il amène des sujets techniques. Indiquez « Assistante de direction ».')
      : /^assistante?$/i.test(v) ? look('Too short. Write “Assistante de direction” and your field.', 'Trop court : « Assistante de direction » + votre domaine.')
      : v.length < 8 ? look('Be a little more precise: job + field.', 'Soyez un peu plus précise : métier + domaine.') : ok('Clear and true. The test will give you situations about a director’s diary, trips and meetings.', 'Clair et vrai : le test vous donnera des situations d’agenda, de déplacements et de réunions.');
    case 'sector': return v === 'immo' ? ok('Yes. Expect building projects, architects, site visits — seen from the director’s office.', 'Oui : programmes, architectes, visites de chantier, vus depuis le bureau du directeur.')
      : v === 'btp' ? look('This could bring construction vocabulary. “Promotion immobilière” is closer to your job.', 'Cela pourrait amener du vocabulaire de chantier. « Promotion immobilière » est plus proche de votre métier.')
      : v === 'autre' ? look('Choose your real field: promotion immobilière.', 'Choisissez votre vrai secteur : la promotion immobilière.') : ok('Possible, if you prefer more general situations.', 'Possible, si vous préférez des situations plus générales.');
    case 'company': return ok('Write it exactly as it is written officially. If you are not in a job now, ask Tisha what to write.', 'Écrivez le nom officiel. Si vous n’êtes pas en poste, demandez à Tisha quoi indiquer.');
    case 'size': return ok('Think about the whole company. Check the number if you are not sure.', 'Pensez à toute l’entreprise. Vérifiez si vous hésitez.');
    case 'contacts': return v === 'aucun' ? ok('That’s fine. The test still uses everyday professional situations.', 'Pas de problème : le test reste sur des situations professionnelles courantes.') : ok('Good, if this is true for you. This page trains you with partners, architects, visitors and colleagues.', 'Bien, si c’est vrai pour vous. Cette page vous entraîne avec des partenaires, architectes, visiteurs et collègues.');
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
  ['Keep the camera and the microphone on', true, 'They stay on during the whole test.'], ['Ask someone to help you', false, 'You must be alone on the screen.'],
  ['Correct yourself when you speak', true, 'Say “Sorry, I mean…” and continue.'], ['Read your notes from this page', false, 'No notes during the test. Learn the phrases before.'],
  ['Look at the timer', true, 'Every question has its own timer.'], ['Answer a phone call', false, 'Put your phone away after the identity check.']
];
const PHOTOS = [['😎', 'A holiday photo with sunglasses', 'Your eyes must be visible. Choose another photo.', false], ['🙂', 'A recent, clear photo on a plain background', 'Yes! Recent, clear, plain background. It will appear on your certificate.', true], ['👨‍👩‍👧', 'A family photo', 'Only you must be in the photo. Choose another one.', false]];

const SCREENS = [
  { ic: '🔐', t: 'Log in and start', fr: 'Connexion', see: 'Your personal area on app.lilate.org, with a button « Commencer le test ».', doit: 'Log in with your email and password, then click the button.', tip: 'Create your password a few days before the test, not on the day.',
    body: () => `<h4 lang="fr">Bonjour Valérie</h4><p lang="fr">Votre test d’anglais est prêt.</p><button type="button" class="scr-btn" data-next lang="fr">Commencer le test</button>` },
  { ic: '✉️', t: 'Enter the code', fr: 'Code reçu par e-mail', see: 'A box for a verification code. The code arrives by email.', doit: 'Open the email, then type the code.', tip: 'Open your mailbox before you start, so you find the code quickly.',
    body: () => `<div class="mail"><small lang="fr">E-mail d’entraînement</small><p lang="fr">Votre code de vérification : <b>415 207</b></p></div><label class="scr-label" lang="fr">Saisissez le code<input type="text" id="codeInp" inputmode="numeric" maxlength="7" placeholder="000 000" autocomplete="off"></label><p class="pf-fb" id="codeFb" role="status"></p>` },
  { ic: '🪪', t: 'Check your personal details', fr: 'Informations personnelles', see: 'Your name and personal information.', doit: 'Check every line. Your name must be the same as on your ID card.', tip: 'If there is a mistake, stop and contact your training centre before you continue.',
    body: () => `<dl class="scr-dl"><div><dt lang="fr">Prénom</dt><dd>Valérie</dd></div><div><dt lang="fr">Nom</dt><dd><em>as on your ID card</em></dd></div><div><dt lang="fr">Date de naissance</dt><dd>•• / •• / ••••</dd></div></dl><p class="tiny">This training page does not ask for your real details.</p><label class="scr-check"><input type="checkbox" data-tick="details" ${state.screens.tick_details ? 'checked' : ''}><span>I will check the spelling and the accent in my name (é).</span></label>` },
  { ic: '📶', t: 'Choose your starting level', fr: 'Niveau de départ', key: true, see: 'A question about your level in English.', doit: 'Choose your real level today, not your dream level.', tip: 'You have a good level. B1 is a safe start; choose B2 only if Tisha confirms it.',
    body: () => field('Votre niveau de départ', 'Your level today', choice('level'), 'level') },
  { ic: '💼', t: 'Describe your situation and job', fr: 'Activité professionnelle', key: true, see: 'Questions about your situation, your job and your field.', doit: 'Be precise: job + field. The test uses your answer to choose your situations.', tip: 'Use the profile from step 1: Assistante de direction – promotion immobilière.',
    body: () => { const s = ROLES[P().role && P().role !== 'tech' ? P().role : 'assistant'].title; return field('Votre situation actuelle', 'Your situation today', choice('sit'), 'sit') + field('Votre métier', 'Your job title', inp('job', 'Votre métier + votre domaine') + `<button type="button" class="linkish" data-fill="job" data-v="${esc(s)}">Use: ${esc(s)}</button>`, 'job') + field('Secteur d’activité', 'Your field', sel('sector'), 'sector'); } },
  { ic: '🏢', t: 'Describe your company', fr: 'Votre entreprise', key: true, see: 'The company’s name, its size and the people you speak to.', doit: 'Copy the exact name of the company (your last employer if you are not in a job now).', tip: 'Check the official name and the number of employees this week, so you don’t hesitate on the day.',
    body: () => `<div class="pf-cols">${field('Nom de l’entreprise', 'Company name', inp('company', 'Employeur actuel ou dernier employeur'), 'company')}${field('Taille de l’entreprise', 'Number of employees', sel('size'), 'size')}</div>${field('Vos interlocuteurs en anglais', 'People you speak to in English', sel('contacts'), 'contacts')}` },
  { ic: '♿', t: 'Specific needs', fr: 'Besoins spécifiques', see: 'A question about a disability or another specific need. It is optional.', doit: 'Answer only if this is for you. If not, continue.', tip: 'You can talk to your training centre about this in private.',
    body: () => `<p lang="fr">Avez-vous un besoin particulier à nous signaler ? <em>(facultatif)</em></p><p class="tiny">There is nothing to write on this training page.</p><button type="button" class="scr-btn" data-next lang="fr">Continuer</button>` },
  { ic: '🖼️', t: 'Add your photo', fr: 'Photo de profil', see: 'A box to add a photo.', doit: 'Choose a recent, clear photo on a plain background.', tip: 'The photo appears on your certificate. Prepare the file before the day.',
    body: () => `<p><strong>Which photo is right?</strong></p><div class="photo-row">${PHOTOS.map((p, i) => `<button type="button" data-photo="${i}" class="${state.photo === i ? (p[3] ? 'good' : 'bad') : ''}"><span>${p[0]}</span>${esc(p[1])}</button>`).join('')}</div><p class="pf-fb ${state.photo === null ? '' : PHOTOS[state.photo][3] ? 'ok' : 'look'}" role="status">${state.photo === null ? '' : esc(PHOTOS[state.photo][2])}</p>` },
  { ic: '📱', t: 'Identity check', fr: 'Vérification d’identité', see: 'A button « Accepter et continuer », then a QR code.', doit: 'Scan the QR code with your phone. Take a photo of your ID, front and back, then a selfie. Wait for the computer page to change.', tip: 'Put your ID card and your charged phone next to the computer.',
    body: () => `<div class="id-row"><div class="qr" aria-hidden="true">${Array.from({ length: 49 }, (_, i) => `<i class="${[0, 1, 2, 4, 6, 7, 9, 12, 13, 14, 15, 16, 18, 19, 22, 24, 27, 28, 30, 31, 33, 35, 38, 40, 42, 43, 44, 46, 48].includes(i) ? 'on' : ''}"></i>`).join('')}</div><ol><li>📱 Scan the QR code</li><li>🪪 Photo of my ID: front</li><li>🪪 Photo of my ID: back</li><li>🤳 Selfie</li><li>⏳ Wait, then put the phone away</li></ol></div><p class="tiny">This drawing is not a real code. Nothing is sent.</p>` },
  { ic: '🎧', t: 'Sound, camera, microphone', fr: 'Test technique', see: 'A sound test, your picture, and a bar that moves when you speak.', doit: 'Listen, check your picture, then speak. The bar must move.', tip: 'Use a headset and Google Chrome. Close your other programs first.',
    body: () => `<div class="tech"><div><b>1 · Sound</b><button type="button" class="btn secondary compact" data-say="Hello Valérie. If you can hear me, click the button.">▶ Play the test sound</button></div><div><b>2 · Microphone</b><button type="button" class="btn secondary compact" id="micBtn">🎙 Test my microphone</button><div class="mic-bar"><span id="micBar"></span></div><small class="tiny" id="micMsg">Say: “Hello, my name is Valérie.”</small></div><div><b>3 · Camera</b><p class="tiny">The real test shows your picture here. This page does not use your camera.</p></div></div>` },
  { ic: '📋', t: 'The rules of the test', fr: 'Conditions de surveillance', see: 'The rules, with boxes to tick.', doit: 'Read the rules, tick the boxes and continue.', tip: 'Be alone in a quiet room with an empty desk.',
    body: () => `<p><strong>Allowed or not allowed?</strong></p><div class="rules-game">${RULES_GAME.map((r, i) => { const a = state.rules[i], d = a !== undefined; return `<div class="${d ? (a === r[1] ? 'good' : 'bad') : ''}"><span>${esc(r[0])}${d ? `<small>${a === r[1] ? '✓ Yes,' : '✗ No,'} this is ${r[1] ? 'allowed' : 'not allowed'}. ${esc(r[2])}</small>` : ''}</span><span class="rg-b"><button type="button" data-rule="${i}" data-a="1" aria-label="Allowed: ${esc(r[0])}">👍</button><button type="button" data-rule="${i}" data-a="0" aria-label="Not allowed: ${esc(r[0])}">🚫</button></span></div>`; }).join('')}</div>` },
  { ic: '🎬', t: 'The video, then the test', fr: 'Vidéo et lancement', see: 'A short video shows the texts, the sounds and the recordings. Then you start the test.', doit: 'Watch the video to the end. Breathe. Start.', tip: 'You can’t pause the test, so drink some water before.',
    body: () => `<div class="vid" aria-hidden="true">▶</div><ul class="three"><li><b>≈ 30 min</b> in total</li><li><b>4 parts</b> of about 7 minutes</li><li><b>1 timer</b> for each question</li></ul><button type="button" class="scr-btn" data-finish>I know the opening screens ✓</button>` }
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
  const ci = $('#codeInp', r); if (ci) ci.addEventListener('input', () => { const v = ci.value.replace(/\D/g, ''), f = $('#codeFb', r); if (v.length < 6) { f.textContent = ''; f.className = 'pf-fb'; } else { const ok = v === '415207'; f.className = 'pf-fb ' + (ok ? 'ok' : 'look'); f.textContent = ok ? '✓ Code accepted. Continue to the next screen.' : '⚠ Check the code and try again.'; } });
  const mb = $('#micBtn', r); if (mb) mb.addEventListener('click', testMic);
}
function setP(k, v) { P()[k] = v; save(); const b = $(`[data-fb="${k}"]`); if (b) b.outerHTML = fbHtml(k); renderCard(); renderIntro(); updateAll(); }

/* =========================================================
   STEP 3 · MY ANSWER CARD + READY CHECKLIST
   ========================================================= */
const KEYS = ['level', 'sit', 'job', 'sector', 'company', 'size', 'contacts'];
const cardRows = () => { const p = P(), o = (k) => OPT[k][p[k]]; return [['Niveau de départ', o('level') ? o('level') + ' (à confirmer avec Tisha)' : '', 3], ['Situation actuelle', o('sit')?.replace(/^\S+ /, ''), 4], ['Métier', p.job, 4], ['Secteur d’activité', o('sector'), 4], ['Entreprise', p.company, 5], ['Taille de l’entreprise', o('size'), 5], ['Interlocuteurs en anglais', o('contacts'), 5]]; };
const missing = () => KEYS.filter(k => !String(P()[k] || '').trim()).length;
const warnings = () => KEYS.filter(k => fieldFb(k)[0] === 'look');
function renderCard() {
  const m = missing(), w = warnings();
  $('#cardStatus').className = 'pf-fb ' + (m || w.length ? 'look' : 'ok');
  $('#cardStatus').textContent = m ? `⚠ ${m} answer${m > 1 ? 's are' : ' is'} missing. Click a line to complete it.` : w.length ? `⚠ Complete, but look again at ${w.length} answer${w.length > 1 ? 's' : ''}.` : '✓ Your card is complete and consistent.';
  $('#answerCard').innerHTML = cardRows().map(([l, v, s]) => `<button type="button" data-edit="${s}"><span lang="fr">${esc(l)}</span><strong lang="fr">${v ? esc(v) : '<em>To complete</em>'}</strong><i aria-hidden="true">✎</i></button>`).join('');
  $$('[data-edit]').forEach(b => b.addEventListener('click', () => { state.screen = +b.dataset.edit; save(); renderScreen(); goPage('setup'); }));
}
$('#cardCopy').addEventListener('click', async () => { const t = 'LILATE IA · Ma fiche réponse · Valérie\n' + cardRows().map(([l, v]) => `${l} : ${v || '…'}`).join('\n'); try { await navigator.clipboard.writeText(t); toast('Your card is copied.'); } catch { toast('Copy is not available. Use Print instead.'); } });
$('#cardPrint').addEventListener('click', () => window.print());
const READY = [['Tisha and I agree on my starting level and my profile.', 'Tisha et moi sommes d’accord sur mon niveau de départ et mon profil.'], ['My answer card is complete.', 'Ma fiche réponse est complète.'], ['I have a computer with Google Chrome, a webcam and a headset.', 'Un ordinateur avec Google Chrome, une webcam et un casque.'], ['My ID, my phone and my photo are ready.', 'Ma pièce d’identité, mon téléphone et ma photo sont prêts.'], ['I know my password and I can open my email.', 'Je connais mon mot de passe et j’ai accès à mes e-mails.'], ['I have one quiet hour, alone in the room.', 'J’ai une heure au calme, seule dans la pièce.']];
$('#readyList').innerHTML = READY.map((r, i) => `<label><input type="checkbox" data-ready="${i}" ${state.ready[i] ? 'checked' : ''}><span>${esc(r[0])}<span class="fr">${esc(r[1])}</span></span></label>`).join('');
$$('[data-ready]').forEach(c => c.addEventListener('change', () => { state.ready[c.dataset.ready] = c.checked; save(); updateAll(); }));

/* =========================================================
   STEP 4 · PRESENT MYSELF
   General profile: work now, retired, or between jobs.
   ========================================================= */
const STATUS = { former: 'For many years, I worked…', work: 'I work at the moment', retired: 'I’m retired', between: 'I’m between jobs' };
const FIELD = {
  propdev: ['an executive assistant to the director of a property development company', 'assistante de direction dans une société de promotion immobilière', 'managing the director’s diary, organising his business trips and meetings, and preparing briefing files for specific projects', 'à gérer l’agenda du directeur, à organiser ses déplacements et ses réunions, et à préparer des dossiers sur des projets précis'],
  assistant: ['an executive assistant', 'assistante de direction', 'managing the director’s diary, organising meetings and trips, and preparing files', 'à gérer l’agenda du directeur, à organiser réunions et déplacements, et à préparer des dossiers']
};
const HOBBY = {
  travel: ['In my free time, I love travelling and discovering new food. I don’t eat meat, so I always look for good fish and seafood restaurants.', 'Pendant mon temps libre, j’adore voyager et découvrir de nouvelles cuisines. Je ne mange pas de viande, alors je cherche toujours de bons restaurants de poisson et de fruits de mer.'],
  outdoors: ['In my free time, I love walking, being outdoors and cooking for my friends.', 'Pendant mon temps libre, j’adore marcher, être dehors et cuisiner pour mes amis.'],
  culture: ['In my free time, I enjoy reading, watching films in English and meeting my friends.', 'Pendant mon temps libre, j’aime lire, regarder des films en anglais et voir mes amis.']
};
const WHY = {
  both: ['I’m learning English for two reasons: I want to feel more confident when I speak, and I’m dreaming of a trip to San Francisco.', 'J’apprends l’anglais pour deux raisons : je veux être plus à l’aise à l’oral, et je rêve d’un voyage à San Francisco.'],
  travel: ['I’m learning English because I’d really like to visit San Francisco, and I want my trip to be perfect.', 'J’apprends l’anglais parce que j’aimerais vraiment visiter San Francisco et je veux que mon voyage soit parfait.'],
  confidence: ['I’m learning English because I want to feel confident with people from other countries, at work and when I travel.', 'J’apprends l’anglais pour être à l’aise avec des personnes d’autres pays, au travail et en voyage.']
};
[['statusSel', 'status', STATUS, (v) => v], ['fieldSel', 'field', FIELD, (v, k) => ({ propdev: 'Executive assistant · property development', assistant: 'Executive assistant · no field' }[k])], ['hobbySel', 'hobby', HOBBY, v => v[0].replace(/^In my free time, I (love|enjoy) /, '').replace(/\..*$/, '')], ['whySel', 'why', WHY, v => v[0].replace(/^I’m learning English /, '')]].forEach(([id, k, o, f]) => { const s = $('#' + id); Object.entries(o).forEach(([v, x]) => s.add(new Option(f(x, v), v))); s.value = o[P()[k]] ? P()[k] : Object.keys(o)[0]; P()[k] = s.value; s.addEventListener('change', () => { P()[k] = s.value; save(); renderIntro(); }); });
function introText(l) {
  const p = P(), f = FIELD[p.field] || FIELD.propdev, st = p.status || 'former', now = st === 'work';
  const where = now ? `I’m ${f[0]}.` : st === 'retired' ? `I’m retired now. For many years, I was ${f[0]}.` : st === 'between' ? `At the moment, I’m between jobs. Before, I was ${f[0]}.` : `For many years, I was ${f[0]}.`;
  const day = now ? `My job is ${f[2]}.` : `My job was ${f[2]}.`;
  const like = now ? 'What I like most is organising everything so that the director can concentrate on his projects.' : 'What I liked most was organising everything so that the director could concentrate on his projects.';
  if (l === '15') return `Hello, my name is Valérie. ${where} ${day}`;
  if (l === '30') return `Hello, my name is Valérie. ${where} ${day} ${like} ${WHY[p.why][0]}`;
  return `Good morning, I’m Valérie. ${where} ${day} ${now ? 'On a typical day, I read his emails, answer calls from partners and architects, and prepare the documents for his next meetings.' : 'On a typical day, I read his emails, answered calls from partners and architects, and prepared the documents for his next meetings.'} ${like} ${HOBBY[p.hobby][0]} ${WHY[p.why][0]}`;
}
function introFr(l) {
  const p = P(), f = FIELD[p.field] || FIELD.propdev, st = p.status || 'former', now = st === 'work';
  const where = now ? `Je suis ${f[1]}.` : st === 'retired' ? `Je suis à la retraite. Pendant de nombreuses années, j’ai été ${f[1]}.` : st === 'between' ? `En ce moment, je suis entre deux emplois. Avant, j’étais ${f[1]}.` : `Pendant de nombreuses années, j’ai été ${f[1]}.`;
  const day = now ? `Mon travail consiste ${f[3]}.` : `Mon travail consistait ${f[3]}.`;
  const like = now ? 'Ce que je préfère, c’est tout organiser pour que le directeur puisse se concentrer sur ses projets.' : 'Ce que je préférais, c’était tout organiser pour que le directeur puisse se concentrer sur ses projets.';
  if (l === '15') return `Bonjour, je m’appelle Valérie. ${where} ${day}`;
  if (l === '30') return `Bonjour, je m’appelle Valérie. ${where} ${day} ${like} ${WHY[p.why][1]}`;
  return `Bonjour, je suis Valérie. ${where} ${day} ${now ? 'Au quotidien, je lis ses e-mails, je réponds aux partenaires et aux architectes, et je prépare les documents de ses prochaines réunions.' : 'Au quotidien, je lisais ses e-mails, je répondais aux partenaires et aux architectes, et je préparais les documents de ses prochaines réunions.'} ${like} ${HOBBY[p.hobby][1]} ${WHY[p.why][1]}`;
}
function renderIntro() {
  $$('#introLevels button').forEach(b => b.classList.toggle('active', b.dataset.lvl === state.introLvl));
  $('#introText').textContent = introText(state.introLvl); $('#introFr').textContent = introFr(state.introLvl);
}
$$('#introLevels button').forEach(b => b.addEventListener('click', () => { state.introLvl = b.dataset.lvl; save(); renderIntro(); }));
$('#introListen').addEventListener('click', () => speak(introText(state.introLvl)));
$('#introRec').addEventListener('click', () => recordInto($('#introRec'), $('#introClock'), $('#introOut'), 'introduction'));
$('#introSaid').checked = !!state.introSaid;
$('#introSaid').addEventListener('change', e => { state.introSaid = e.target.checked; save(); updateAll(); });

const FOLLOW = [
  { q: 'Can you tell me about your work as an executive assistant?', fr: 'Parlez-moi de votre travail d’assistante de direction.', frame: 'I was / I am an executive assistant in… My main tasks were / are… What I liked / like most…', a: 'I was an executive assistant to the director of a property development company. My main tasks were to manage his diary, organise his business trips and meetings, and prepare files for specific projects. What I liked most was the variety.', b: 'For many years, I worked as an executive assistant to the director of a property development company. I was in charge of his diary, so I organised his meetings with architects, banks and partners, and I booked all his business trips. Before important meetings, I also prepared briefing files with the key figures of the project. It was a demanding job, but I loved being at the heart of every project.', tip: 'in charge OF · a briefing file = un dossier préparatoire · his diary = son agenda (⚠ an agenda = l’ordre du jour)' },
  { q: 'How did you organise a business trip for your director?', fr: 'Comment organisiez-vous un déplacement pour votre directeur ?', frame: 'First, I… Then, I… Before he left, I… Finally, I…', a: 'First, I checked his diary and the dates of the meetings. Then, I booked the train or the flight and a hotel near the meetings. Before he left, I gave him a file with his tickets, the addresses and the documents. Finally, I kept in touch in case there was a problem.', b: 'First, I checked his diary to find the best dates and made sure nothing clashed. Then I booked his train or flight and a hotel within walking distance of his meetings, because he hated wasting time in taxis. A few days before he left, I prepared a travel file with his tickets, the addresses, the contacts and the documents for each meeting. And while he was away, I stayed available in case anything went wrong — a delayed train, for example.', tip: 'Sequence words: first, then, before…, finally · in case + present / past' },
  { q: 'Tell me about a difficult situation at work and how you solved it.', fr: 'Racontez une situation difficile au travail et comment vous l’avez résolue.', frame: 'One day,… The problem was that… So I… In the end,…', a: 'One day, the director’s train was cancelled, and he had an important meeting with a bank in Paris. I called the bank and moved the meeting to the afternoon. Then I found him another train. In the end, the meeting went very well.', b: 'One morning, the director’s train was cancelled while he had a key meeting with the bank about a new project. I immediately called the bank to explain, and they agreed to move the meeting to two o’clock. Meanwhile, I had found him a seat on another train and sent the briefing file to his phone. In the end, the meeting went perfectly, and he thanked me for staying so calm.', tip: 'Past simple for the story; past perfect (had found) for what happened before.' },
  { q: 'If you could travel anywhere next year, where would you go?', fr: 'Si vous pouviez voyager n’importe où l’an prochain, où iriez-vous ?', frame: 'If I could…, I would go to… because… I would love to…', a: 'If I could travel anywhere, I would go to San Francisco. I would love to walk across the Golden Gate Bridge and eat seafood by the bay. I would also visit Alcatraz.', b: 'If I could travel anywhere, I’d definitely choose San Francisco. I’ve been dreaming about it for a long time. I’d love to cycle across the Golden Gate Bridge, take a cable car and try the seafood at Fisherman’s Wharf, since I don’t eat meat. And after organising so many trips for my director, I’d finally organise the perfect trip for myself!', tip: 'If + past → would + verb (imaginary situation).' },
  { q: 'Why are you taking this English test?', fr: 'Pourquoi passez-vous ce test d’anglais ?', frame: 'I’m taking this test because… It will help me…', a: 'I’m taking this test because I want to show my level of English. It will help me feel more confident, and I’d like to travel more easily.', b: 'I’m taking this test for two reasons. First, I’d like an official certificate that shows my real level. Second, it’s a great motivation: since I started preparing, I’ve been speaking much more confidently, and that will help me on my next trip to the United States.', tip: 'since + starting point · I’ve been + -ing (it continues today).' }
];
$('#followList').innerHTML = FOLLOW.map((f, i) => `<details class="follow" data-f="${i}"><summary><span>${i + 1}</span><b>${esc(f.q)}</b><em class="f-ok">${state.follow[i] ? '✓' : ''}</em></summary><div class="follow-body"><p class="fr">${esc(f.fr)}</p><div class="button-row"><button type="button" class="btn secondary compact" data-say="${esc(f.q)}">▶ Hear the question</button></div><p class="frame"><b>Start like this:</b> ${esc(f.frame)}</p><p class="setup-tip">💡 ${esc(f.tip)}</p>
  <details class="studio-reveal"><summary>👁 Show the model answers (try first!)</summary><p class="model-text"><b>B1+</b> · ${esc(f.a)}</p><button type="button" class="btn ghost compact" data-say="${esc(f.a)}">▶ Listen B1+</button><p class="model-text"><b>B2</b> · ${esc(f.b)}</p><button type="button" class="btn ghost compact" data-say="${esc(f.b)}">▶ Listen B2</button></details>
  <div class="button-row"><button type="button" class="btn primary compact f-rec">🎙 Record my answer</button><span class="tiny f-clock">60 seconds maximum</span></div><div class="f-out"></div><label class="studio-done"><input type="checkbox" class="f-done" ${state.follow[i] ? 'checked' : ''}> I answered aloud</label></div></details>`).join('');
$$('.follow').forEach(d => { const i = d.dataset.f; $('.f-rec', d).addEventListener('click', () => recordInto($('.f-rec', d), $('.f-clock', d), $('.f-out', d), 'question-' + (+i + 1))); $('.f-done', d).addEventListener('change', e => { state.follow[i] = e.target.checked; $('.f-ok', d).textContent = e.target.checked ? '✓' : ''; save(); updateAll(); }); });

/* =========================================================
   STEP 5 · THE TEST SCREEN + THE METHOD
   ========================================================= */
const TOUR = [
  ['① Test time', 'The time since the beginning. The test takes about 30 minutes.', 'Le temps écoulé. Le test dure environ 30 minutes.'],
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
  what: 'You welcome a visitor for your director or answer a call — often a partner from another country. You say who you are, find out what the person needs, check the details and offer a solution.',
  whatFr: 'Vous accueillez un visiteur pour votre directeur ou répondez à un appel, souvent d’un partenaire étranger. Vous vous présentez, vous identifiez le besoin, vous vérifiez les détails et vous proposez une solution.',
  steps: [['WELCOME', 'Greet, use the person’s name, offer something.'], ['PRESENT', 'Your name + your role in one sentence.'], ['FIND THE NEED', 'Indirect questions: “Could you tell me…?”'], ['CHECK', '“So, if I’ve understood correctly…”'], ['SOLVE + CLOSE', 'Offer a solution + “Is there anything else?”']],
  vocab: [
    { c: 'Reception & visitors', icon: '🛎️', items: [['a visitor’s badge', 'un badge visiteur', 'Here is your visitor’s badge. Please wear it at all times.'], ['to sign in', 's’enregistrer à l’accueil', 'Could you sign in here, please?'], ['to be expected', 'être attendu(e)', 'Ms Kim, Mr Martin is expecting you at ten.'], ['to show someone the way', 'indiquer le chemin à quelqu’un', 'Let me show you the way to the meeting room.'], ['to be running late', 'avoir du retard', 'Mr Martin is running a few minutes late.'], ['the lounge · the lifts', 'le salon d’attente · les ascenseurs', 'The lifts are just behind the lounge.']] },
    { c: 'On the phone', icon: '📞', items: [['to put someone through', 'passer quelqu’un (au téléphone)', 'I’ll put you through to the sales department.'], ['to hold the line', 'patienter (au téléphone)', 'Could you hold the line, please?'], ['to be out of the office', 'être absent(e) du bureau', 'I’m afraid she’s out of the office today.'], ['to take a message', 'prendre un message', 'Would you like me to take a message?'], ['to get back to someone', 'revenir vers quelqu’un', 'She’ll get back to you this afternoon.'], ['an extension', 'un poste (téléphonique)', 'You can reach him on extension 214.']] },
    { c: 'Needs & problems', icon: '🤝', items: [['a request', 'une demande', 'I’ve received your request this morning.'], ['to deal with', 'traiter, s’occuper de', 'I’ll deal with it right away.'], ['to sort something out', 'régler un problème', 'Don’t worry, we’ll sort it out.'], ['a complaint', 'une réclamation', 'We take every complaint seriously.'], ['to apologise for', 's’excuser pour', 'I apologise for the inconvenience.'], ['convenient', 'pratique, qui convient (⚠ not “convenable”)', 'Is Thursday convenient for you?']] },
    { c: 'The director’s diary', icon: '📅', items: [['to manage the director’s diary', 'gérer l’agenda du directeur (⚠ an agenda = l’ordre du jour)', 'I managed the director’s diary for many years.'], ['to schedule a meeting', 'planifier une réunion', 'I’ve scheduled the meeting for Thursday at ten.'], ['to reschedule', 'reprogrammer, déplacer', 'Could we reschedule the meeting to next week?'], ['a time slot', 'un créneau', 'He has a free time slot on Friday morning.'], ['to clash with', 'tomber en même temps que', 'The new date clashes with a site visit.'], ['to be fully booked', 'avoir un agenda complet', 'I’m afraid he’s fully booked this week.']] },
    { c: 'Small talk', icon: '☕', items: [['How was your flight?', 'Comment s’est passé votre vol ?', 'How was your flight from San Francisco?'], ['jet lag', 'le décalage horaire (fatigue)', 'You must be tired with the jet lag.'], ['a nine-hour time difference', 'neuf heures de décalage', 'There’s a nine-hour time difference with California.'], ['to recommend', 'recommander', 'I’d recommend the seafood restaurant near the harbour.'], ['Make yourself at home.', 'Faites comme chez vous.', 'Please make yourself at home.'], ['Enjoy your stay!', 'Bon séjour !', 'Enjoy your stay in France!']] }
  ],
  phrases: [
    { f: '1 · Greet & welcome', items: [['Good morning, Ms Kim. Welcome to Horizon Promotion!', 'Bonjour Mme Kim. Bienvenue chez Horizon Promotion !'], ['Good morning, Mr Martin’s office, Valérie speaking. How may I help you?', 'Bonjour, bureau de M. Martin, Valérie à l’appareil. En quoi puis-je vous aider ?'], ['Did you find us easily?', 'Vous nous avez trouvés facilement ?'], ['Can I get you a coffee or some water while you wait?', 'Puis-je vous apporter un café ou de l’eau en attendant ?']] },
    { f: '2 · Say who you are', items: [['I’m Valérie, Mr Martin’s assistant.', 'Je suis Valérie, l’assistante de M. Martin.'], ['I manage Mr Martin’s diary, so I can find you a new time slot.', 'Je gère l’agenda de M. Martin : je peux vous trouver un nouveau créneau.'], ['If you need anything, just let me know.', 'Si vous avez besoin de quoi que ce soit, dites-le-moi.']] },
    { f: '3 · Find the need', items: [['Could you tell me what the meeting is about?', 'Pourriez-vous me dire quel est l’objet de la réunion ?'], ['Do you know who you would like to speak to?', 'Savez-vous à qui vous souhaitez parler ?'], ['Would you mind spelling your surname?', 'Cela vous dérangerait-il d’épeler votre nom ?'], ['What time would suit you best?', 'Quelle heure vous conviendrait le mieux ?']] },
    { f: '4 · Check & reformulate', items: [['So, if I’ve understood correctly, you’d like to move the meeting to Friday.', 'Donc, si j’ai bien compris, vous souhaitez déplacer la réunion à vendredi.'], ['Just to make sure: did you say fifteen or fifty?', 'Pour être sûre : vous avez dit quinze ou cinquante ?'], ['Let me read that back to you: 415 555 0142.', 'Je vous relis le numéro : 415 555 0142.']] },
    { f: '5 · Offer & solve', items: [['I’m afraid Mr Martin is on a site visit. Would you like to leave a message?', 'Je crains que M. Martin ne soit en visite de chantier. Voulez-vous laisser un message ?'], ['He has a free slot on Thursday at ten. Would that suit you?', 'Il a un créneau jeudi à 10 h. Cela vous conviendrait-il ?'], ['I’ll make sure he gets your message.', 'Je veillerai à ce qu’il ait votre message.']] },
    { f: '6 · Close', items: [['Is there anything else I can do for you?', 'Puis-je faire autre chose pour vous ?'], ['Thank you for calling. Have a lovely day!', 'Merci de votre appel. Très bonne journée !'], ['Enjoy your stay in France!', 'Bon séjour en France !']] }
  ],
  grammar: { title: 'Indirect questions — polite and natural', intro: 'Direct: Where is the meeting room? Indirect, more polite: Could you tell me where the meeting room is? After “Could you tell me / Do you know / I was wondering”, use normal order — subject + verb — and no do / does / did. For a yes/no question, add IF or WHETHER. “Would you mind” is followed by -ing.', introFr: 'Question indirecte (plus polie) : après « Could you tell me / Do you know / I was wondering », ordre normal sujet + verbe, sans do / does / did. Question fermée : if / whether. « Would you mind » + -ing.',
    table: [['direct question', 'What time does the meeting start?'], ['indirect: normal order', 'Could you tell me what time the meeting starts?'], ['yes/no → if / whether', 'Do you know if Mr Martin is in today?'], ['very polite request', 'Would you mind waiting a few minutes?']],
    note: 'Could you tell me where is the room? ✗ → where the room is ✓ · Would you mind to wait? ✗ → Would you mind waiting? ✓',
    quiz: [{ q: 'Could you tell me what time ___?', o: ['the meeting starts', 'does the meeting start', 'starts the meeting'], h: 'Indirect question → normal order, no “does”.', e: 'what time the meeting starts' },
      { q: 'Do you know ___ Mr Martin is in today?', o: ['if', 'that', 'does'], h: 'A yes/no question inside another question.', e: 'Do you know if…?' },
      { q: 'Would you mind ___ your surname?', o: ['spelling', 'to spell', 'spell'], h: 'mind + -ing', e: 'Would you mind spelling…?' },
      { q: 'I was wondering ___ we could move the meeting to Friday.', o: ['whether', 'what', 'that'], h: 'whether = if, a little more formal.', e: 'I was wondering whether…' },
      { q: 'Can you tell me where ___?', o: ['the lifts are', 'are the lifts', 'the lifts is'], h: 'Normal order, and “lifts” is plural.', e: 'where the lifts are' },
      { q: 'How long ___ you been waiting?', o: ['have', 'are', 'did'], h: 'Present perfect continuous: have + been + -ing.', e: 'How long have you been waiting?' }] },
  order: [{ s: 'Could you tell me when you will arrive?', fr: 'Pourriez-vous me dire quand vous arriverez ?' }, { s: 'Would you mind waiting a few minutes?', fr: 'Cela vous dérangerait-il de patienter quelques minutes ?' }, { s: 'Do you know if she is available today?', fr: 'Savez-vous si elle est disponible aujourd’hui ?' }, { s: 'I will make sure he gets your message.', fr: 'Je veillerai à ce qu’il ait votre message.' }],
  tasks: [
    { id: 'p1t1', part: 1, type: 'single', scen: 'SITUATION · RECEPTION · MONDAY MORNING', title: 'Welcome an architect from San Francisco', context: 'You are the executive assistant of Pierre Martin, director of Horizon Promotion, a property development company. A woman arrives at your office.',
      audio: 'Good morning! I’m Rachel Kim, an architect from Golden Gate Studio in San Francisco. I have a meeting with Mr Martin at ten about the Les Terrasses project.', instruction: 'Choose the best first answer.',
      opts: ['Good morning, Ms Kim, and welcome! I’m Valérie, Mr Martin’s assistant. He is expecting you. Could you sign in here, please? Can I get you a coffee while you wait?', 'Hello. Mr Martin is busy now. Sit down over there.', 'Good morning. Do you have an appointment with somebody?', 'Welcome. San Francisco is very far! Why did you come?'], ans: 0, time: 90,
      criteria: ['You greet the visitor and use her name.', 'You say who you are.', 'You give practical information and make her feel welcome.'], hint: 'Look for a greeting + her name + who you are + a practical step + a kind offer.', answer: 'The first answer greets Ms Kim by name, presents you, confirms the meeting and offers a coffee. The others are cold, ignore what she said, or are too personal.' },
    { id: 'p1t2', part: 1, type: 'multi', scen: 'SITUATION · PHONE CALL FROM CALIFORNIA', title: 'Reschedule a meeting', context: 'A partner calls from San Francisco about a meeting in your director’s diary.',
      audio: 'Hi, this is Daniel Reyes from Golden Gate Studio. I’m supposed to meet Mr Martin next Tuesday morning, but my flight has been changed. I won’t land in Paris until Tuesday evening, so I’m afraid I’ll miss the meeting.', instruction: 'Choose the TWO questions that help you most. Select exactly two answers.',
      opts: ['Would Wednesday or Thursday suit you better for the meeting?', 'Could you tell me when you expect to arrive at our office?', 'Why did you choose that airline?', 'How much did your new ticket cost?'], ans: [0, 1], time: 100,
      criteria: ['Your questions help you find a new time slot.', 'Your questions are polite and useful.'], hint: 'What do you need to know to reschedule a meeting in the director’s diary?', answer: 'A new day and his arrival time help you reschedule the meeting. The airline and the price are not your business here.' },
    { id: 'p1t3', part: 1, type: 'single', scen: 'SITUATION · PHONE CALL · A COMPLAINT', title: 'Reformulate the problem', context: 'An English-speaking buyer calls the director’s office.',
      audio: 'Hello, my name is Linda Hayes. I’m buying an apartment in your new residence, Les Terrasses. Two weeks ago, Mr Martin promised to send me three documents: the floor plan, the price list for the options and the schedule of the works. I’ve only received the floor plan. I really need the other two before my appointment at the bank on the twelfth.', instruction: 'Choose the best reformulation.',
      opts: ['So, if I’ve understood correctly, you received the floor plan, but you still need the price list and the schedule before the twelfth. Is that right?', 'So you didn’t receive anything, and you would like to cancel your purchase?', 'So you would like a new floor plan for your bank?', 'OK, I’ll tell Mr Martin. Goodbye.'], ans: 0, time: 90,
      criteria: ['You repeat the key facts correctly.', 'You check with a question.'], hint: 'Which document did she receive? Which two does she need, and when?', answer: 'The first answer repeats the exact facts (floor plan received; price list and schedule missing; before the 12th) and checks. She doesn’t want to cancel or a new plan.' },
    { id: 'p1t4', part: 1, type: 'oral', scen: 'SITUATION · PHONE CALL WITH LINDA HAYES', title: 'Apologise and solve the problem', context: 'Linda Hayes is still on the phone. She received the floor plan, but not the price list or the schedule, and her bank appointment is on the 12th.', instruction: 'Apologise, introduce yourself, ask two questions to check the details and offer a solution. Speak for 45 to 60 seconds.', time: 150,
      criteria: ['You apologise and say who you are.', 'You ask two useful questions.', 'You offer a clear solution and close politely.'], hint: 'I’m so sorry… → I’m Valérie, Mr Martin’s assistant → Could you tell me…? Do you know if…? → I’ll… by… → Is there anything else?',
      models: { a2: 'Good morning, Ms Hayes. I’m so sorry about this. My name is Valérie, and I’m Mr Martin’s assistant. Could you confirm your email address, please? And could you tell me which apartment you are buying? I’ll prepare the price list and the schedule of the works today, and I’ll send them to you by email this afternoon. I’ll also ask Mr Martin to check them. So you will have them before your appointment at the bank. Is there anything else I can do for you?',
        b1: 'Good morning, Ms Hayes, and thank you for letting me know. I’m really sorry about this — I understand why you’re worried with your bank appointment coming up. My name is Valérie, I’m Mr Martin’s assistant, and I’ll deal with it personally. Could you confirm your email address, and do you know whether your bank needs paper copies or whether a PDF is enough? I’ll prepare the price list for the options and the schedule of the works straight away, have them checked by Mr Martin, and send them to you by the end of the day, well before the twelfth. Is there anything else I can help you with?' } }
  ] },
/* ---------------- PART 2 ---------------- */
{ n: 2, fr: 'Recueil et transcription', en: 'Gather & write down', icon: '📝',
  what: 'You listen to a message or read a document. You find the key information and write it in another form: a message slip, a booking form or a short email for a colleague.',
  whatFr: 'Vous écoutez un message ou lisez un document. Vous repérez l’essentiel et vous l’écrivez sous une autre forme : fiche message, formulaire de réservation ou court e-mail à une collègue.',
  steps: [['FIRST LISTEN', 'General idea: who is calling, and why?'], ['SECOND LISTEN', 'Details: names, numbers, dates, requests.'], ['NOTE', 'Keywords only, not full sentences.'], ['WRITE', 'He said that… · He asked us to…'], ['CHECK', 'Spelling, dates, numbers, every request.']],
  vocab: [
    { c: 'Messages', icon: '📞', items: [['a voicemail', 'un message vocal', 'There’s a voicemail from California.'], ['to leave a message', 'laisser un message', 'He left a message late last night.'], ['to call back', 'rappeler', 'She asked us to call her back today.'], ['to spell', 'épeler', 'Could you spell that, please?'], ['at · dot', 'arobase · point (adresse e-mail)', 'dreyes at goldengate dot example'], ['a reminder', 'un rappel', 'I’ll send you a reminder on Monday.']] },
    { c: 'Business trips', icon: '🧳', items: [['a booking', 'une réservation', 'Could you make a booking for four people?'], ['a single · a double room', 'une chambre simple · double', 'They need four single rooms.'], ['breakfast included', 'petit-déjeuner compris', 'The rate is €129, breakfast included.'], ['within walking distance', 'accessible à pied', 'The hotel is within walking distance of the office.'], ['to check in · to check out', 'arriver à l’hôtel · libérer la chambre', 'They check out on Thursday morning.'], ['a rate', 'un tarif', 'What is the rate per night?']] },
    { c: 'Property development', icon: '🏗️', items: [['a property development company', 'une société de promotion immobilière', 'I worked for a property development company.'], ['a residential project', 'un programme immobilier', 'Les Terrasses is a residential project of 48 apartments.'], ['a building site', 'un chantier', 'They’d like to visit the building site.'], ['a building permit', 'un permis de construire', 'The building permit was granted in May.'], ['the show apartment', 'l’appartement témoin', 'The show apartment opens on Saturday.'], ['off-plan', 'sur plan (VEFA)', 'Most apartments were sold off-plan.']] },
    { c: 'Food & requests', icon: '🍽️', items: [['a dietary requirement', 'un régime alimentaire particulier', 'Does anyone have dietary requirements?'], ['to be vegetarian', 'être végétarien(ne)', 'Two of my colleagues are vegetarian.'], ['to not eat meat', 'ne pas manger de viande', 'I don’t eat meat, but I love fish.'], ['seafood', 'les fruits de mer', 'The restaurant is famous for its seafood.'], ['to keep in mind', 'garder à l’esprit', 'Please keep that in mind for the dinner.'], ['a team dinner', 'un dîner d’équipe', 'The team dinner is on Tuesday evening.']] }
  ],
  phrases: [
    { f: '1 · Say who called', items: [['Daniel Reyes called last night from San Francisco.', 'Daniel Reyes a appelé hier soir de San Francisco.'], ['I have a message from Golden Gate Studio.', 'J’ai un message de Golden Gate Studio.'], ['It’s about their visit next month to see Les Terrasses.', 'C’est au sujet de leur visite le mois prochain pour voir Les Terrasses.']] },
    { f: '2 · Report the message', items: [['He said that there would be four of them.', 'Il a dit qu’ils seraient quatre.'], ['He told me that two colleagues didn’t eat meat.', 'Il m’a dit que deux collègues ne mangeaient pas de viande.'], ['He asked us to book a hotel near the office.', 'Il nous a demandé de réserver un hôtel près du bureau.'], ['He reminded us that the dinner was on Tuesday.', 'Il nous a rappelé que le dîner était mardi.']] },
    { f: '3 · Organise an email', items: [['Just a quick message about…', 'Un petit message au sujet de…'], ['First, … Then, … Finally, …', 'D’abord, … Ensuite, … Enfin, …'], ['Hotel A is the only one that matches their budget.', 'L’hôtel A est le seul qui correspond à leur budget.'], ['Please find attached the list of hotels.', 'Veuillez trouver ci-joint la liste des hôtels.']] },
    { f: '4 · Ask & close', items: [['Could you please confirm the dates?', 'Pourriez-vous confirmer les dates ?'], ['Let me know if you need anything else.', 'Dis-moi si tu as besoin d’autre chose.'], ['I look forward to hearing from you.', 'Dans l’attente de votre réponse.'], ['Best regards, Valérie', 'Bien cordialement, Valérie']] }
  ],
  grammar: { title: 'Reporting a message: said · told · asked · reminded · suggested', intro: 'SAID (that): no person after it. TOLD + person. ASKED + person + TO + verb (a request) or ASKED IF (a yes/no question). REMINDED + person + TO + verb / THAT… SUGGESTED + -ing, or SUGGESTED THAT we + base verb. Tenses move back: is → was, will → would, can → could, has done / did → had done.', introFr: 'SAID sans personne · TOLD + personne · ASKED + personne + TO (demande) / ASKED IF · REMINDED + personne + TO · SUGGESTED + -ing ou THAT + sujet + base verbale. Les temps reculent : is → was, will → would, has done / did → had done.',
    table: [['said (that)', 'He said that there would be four of them.'], ['told + person', 'He told me that they had changed their flight.'], ['asked + person + to', 'He asked us to book a hotel.'], ['suggested + -ing', 'He suggested meeting on Wednesday.']],
    note: 'He said me ✗ → He told me ✓ · He suggested to meet ✗ → He suggested meeting / that we meet ✓',
    quiz: [{ q: 'He ___ us to book a hotel near the office.', o: ['asked', 'said', 'suggested'], h: 'A request: verb + person + TO.', e: 'asked us to book' },
      { q: '“I have already sent the file.” → She said she ___ the file.', o: ['had already sent', 'has already send', 'already sends'], h: 'have done → had done.', e: 'had already sent' },
      { q: 'He ___ meeting on Wednesday instead.', o: ['suggested', 'asked', 'told'], h: 'Which verb is followed by -ing?', e: 'suggested meeting' },
      { q: 'She ___ me that two colleagues don’t eat meat.', o: ['told', 'said', 'asked'], h: 'There is a person after the verb.', e: 'told me that…' },
      { q: '“We will arrive on Monday.” → He said they ___ on Monday.', o: ['would arrive', 'will arrived', 'arrive'], h: 'will → ?', e: 'will → would' },
      { q: 'He reminded us ___ a vegetarian option for the dinner.', o: ['to book', 'booking', 'book'], h: 'remind + person + TO + verb.', e: 'reminded us to book' }] },
  order: [{ s: 'He asked us to book a hotel near the office.', fr: 'Il nous a demandé de réserver un hôtel près du bureau.' }, { s: 'She told me that they would arrive on Monday.', fr: 'Elle m’a dit qu’ils arriveraient lundi.' }, { s: 'He suggested meeting on Wednesday instead.', fr: 'Il a proposé de se réunir mercredi à la place.' }],
  tasks: (() => {
    const audio = 'Hello, this is Daniel Reyes from Golden Gate Studio. That’s R, E, Y, E, S. I’m calling about our visit next month to see the Les Terrasses project with Mr Martin. There will be four of us, and we’ll arrive on Monday the ninth of March. We’d like to stay for three nights, so we’ll leave on Thursday the twelfth. Could you book a hotel near your office, with breakfast, for less than one hundred and forty euros a night? Also, two of my colleagues don’t eat meat, so please keep that in mind for the team dinner on Tuesday. The best way to reach me is by email: d reyes at goldengate dot example. Thanks so much!';
    const table = `<p><strong>HOTELS NEAR HORIZON PROMOTION · MARCH</strong><br><em>Prices per room, per night.</em></p>
<table><tr><th>Hotel</th><th>Distance from the office</th><th>Breakfast</th><th>Price</th><th>Rooms free 9–12 March</th></tr>
<tr><td>A · Hôtel du Port</td><td>10 min on foot</td><td>Included</td><td>€129</td><td>5</td></tr>
<tr><td>B · Grand Central</td><td>5 min on foot</td><td>Extra: €18</td><td>€125</td><td>6</td></tr>
<tr><td>C · Résidence Atlantique</td><td>25 min by bus</td><td>Included</td><td>€98</td><td>8</td></tr>
<tr><td>D · Hôtel Lumière</td><td>3 min on foot</td><td>Included</td><td>€165</td><td class="full">2</td></tr></table>`;
    return [
      { id: 'p2t1', part: 2, type: 'multi', scen: 'SITUATION · VOICEMAIL FROM CALIFORNIA', title: 'Catch the key details', context: 'You organise the visit of the architects working on Les Terrasses. There is a voicemail from San Francisco.', audio, instruction: 'Select the TWO true statements. Select exactly two answers.',
        opts: ['Four people from Golden Gate Studio are coming.', 'They will leave on Thursday 12 March.', 'They would like to stay for four nights.', 'Their budget is €114 a night.'], ans: [0, 1], time: 130,
        criteria: ['You understand how many people are coming.', 'You catch the dates.'], hint: 'Listen for the number of people, the nights and the price. One wrong answer uses a number that sounds similar.', answer: 'Four people are coming, from Monday 9 to Thursday 12 March. That is three nights, not four, and the budget is €140 (a hundred and forty), not €114 (a hundred and fourteen).' },
      { id: 'p2t2', part: 2, type: 'form', formHead: '📝 VISIT REQUEST — GOLDEN GATE STUDIO', scen: 'SITUATION · TAKE NOTES', title: 'Complete the visit form', context: 'You write down Mr Reyes’s request in the visit file for Mr Martin.', audio, audioLabel: 'Replay Mr Reyes’s message', instruction: 'Complete the form with keywords.', time: 240,
        fields: [{ l: 'Caller (surname)', a: ['reyes'], m: 'Reyes (Daniel)' }, { l: 'Company', a: ['golden gate'], m: 'Golden Gate Studio, San Francisco' }, { l: 'Number of people', a: ['4', 'four'], m: '4' }, { l: 'Arrival', a: ['9', 'ninth', 'monday'], m: 'Monday 9 March' }, { l: 'Departure', a: ['12', 'twelfth', 'thursday'], m: 'Thursday 12 March (3 nights)' }, { l: 'Hotel: max. price per night', a: ['140'], m: '€140, breakfast included, near the office' }, { l: 'Special request', a: ['meat', 'vegetarian', 'veggie'], m: '2 colleagues don’t eat meat (team dinner on Tuesday)' }, { l: 'Best contact', a: ['email', 'mail', 'dreyes', 'd reyes'], m: 'Email: dreyes@goldengate.example' }],
        criteria: ['You write the name correctly.', 'The numbers and the dates are exact.', 'You note the special request.'], hint: 'Listen once for the idea, then use “Sentence by sentence” for the name, the dates and the price.', answer: 'Reyes · Golden Gate Studio · 4 people · Monday 9 March → Thursday 12 March · max. €140 with breakfast · 2 don’t eat meat · by email.' },
      { id: 'p2t3', part: 2, type: 'single', scen: 'SITUATION · HOTEL LIST', title: 'Find the right hotel', context: 'The team needs four rooms near the office, with breakfast, for €140 a night or less.', doc: table, instruction: 'Which hotel is right for them?',
        opts: ['Hotel A', 'Hotel B', 'Hotel C', 'Hotel D'], ans: 0, time: 110, criteria: ['You check every condition: distance, breakfast, price, number of rooms.', 'You choose the only right hotel.'], hint: 'Four conditions. Careful with “extra”: add it to the price!', answer: 'Hotel A: 10 minutes on foot, breakfast included, €129, 5 rooms free. B costs €125 + €18 = €143, C is 25 minutes by bus, D is too expensive and has only 2 rooms.' },
      { id: 'p2t4', part: 2, type: 'write', scen: 'SITUATION · EMAIL TO YOUR COLLEAGUE', title: 'Pass on the message by email', context: 'Your colleague Sophie will book the hotel and the restaurant. Write to her.', audio, audioLabel: 'Replay Mr Reyes’s message', instruction: 'Write a short email (5 to 7 sentences): who called, how many people, the dates, the hotel, the dinner request, and what Sophie should do.', time: 300,
        keywords: [['reyes', 'golden gate'], ['four', '4'], ['9', 'monday'], ['12', 'thursday'], ['140', 'hotel a', 'du port'], ['meat', 'vegetarian']], kwLabels: ['the caller', 'the number of people', 'the arrival (Monday 9)', 'the departure (Thursday 12)', 'the hotel or the budget', 'the dinner request'], threshold: 5,
        criteria: ['Your email has all the key information.', 'You use said / told me / asked us to.', 'Your sentences are linked: so, also, because.'], hint: 'Hi Sophie, → Daniel Reyes called about… → He said that… → He asked us to… → He also told me that… → Could you…? → Thanks, Valérie',
        models: { a2: 'Hi Sophie, Daniel Reyes from Golden Gate Studio called last night about their visit next month. He said that there would be four people. They will arrive on Monday 9 March and leave on Thursday 12 March. He asked us to book a hotel near the office with breakfast, for less than €140 a night. I think Hôtel du Port is perfect: it’s €129. He also told me that two colleagues don’t eat meat, so we need a vegetarian option for the dinner on Tuesday. Could you book the rooms and reply to him by email? Thanks, Valérie',
          b1: 'Hi Sophie, just a quick message about the Golden Gate Studio visit. Daniel Reyes left a voicemail last night: he said that four of them would arrive on Monday 9 March and leave on Thursday 12, so they need three nights. He asked us to book a hotel within walking distance of the office, breakfast included, for less than €140 a night. Hôtel du Port seems to be the only one that matches: €129 with breakfast, and there are still five rooms free. He also reminded us that two of his colleagues don’t eat meat, so could you make sure the restaurant has a vegetarian option for Tuesday’s dinner? He’d rather be contacted by email. Thanks a lot, Valérie' } }
    ];
  })() },
/* ---------------- PART 3 ---------------- */
{ n: 3, fr: 'Recueil et transmission', en: 'Gather & pass on', icon: '📢',
  what: 'You receive a change, a rule or an instruction from your director, then you pass it on to the project team or to a visitor: in order, with the key facts, the reason, and a final check.',
  whatFr: 'Vous recevez un changement, une règle ou une consigne de votre directeur, puis vous la transmettez à l’équipe projet ou à un visiteur : dans l’ordre, avec les faits essentiels, la raison et une vérification finale.',
  steps: [['SOURCE', '“I’ve just had a message from Mr Martin.”'], ['CHANGE', 'What is new, when, and where?'], ['ACTIONS', 'First… Then… Finally…'], ['REASON', 'because / so that / in case'], ['CHECK', '“Is that clear for everyone?”']],
  vocab: [
    { c: 'Meetings & files', icon: '🗂️', items: [['the agenda', 'l’ordre du jour (⚠ not “l’agenda”)', 'Could you send the agenda before the meeting?'], ['the minutes', 'le compte rendu (de réunion)', 'I’ll circulate the minutes tomorrow.'], ['a briefing file', 'un dossier préparatoire', 'I prepared a briefing file for the meeting with the bank.'], ['to circulate', 'diffuser, faire circuler', 'Please circulate the plans to the team.'], ['the attendees', 'les participants', 'There will be six attendees.'], ['a notary', 'un notaire', 'The signing will take place at the notary’s office.']] },
    { c: 'Changes', icon: '🔄', items: [['to be moved to', 'être déplacé(e) à', 'The site visit has been moved to Thursday.'], ['to be held', 'avoir lieu (réunion)', 'The meeting will be held by video.'], ['to be cancelled', 'être annulé(e)', 'The meeting has been cancelled.'], ['to postpone', 'reporter', 'We have to postpone the signing.'], ['until further notice', 'jusqu’à nouvel ordre', 'The car park is closed until further notice.'], ['instead · instead of', 'à la place · au lieu de', 'The meeting will be held by video instead.']] },
    { c: 'Rules & safety', icon: '⚠️', items: [['a helmet', 'un casque (de chantier)', 'Everyone must wear a helmet on site.'], ['safety shoes', 'des chaussures de sécurité', 'Safety shoes will be provided.'], ['the site office', 'le bureau de chantier', 'Please meet at the site office.'], ['to be required to', 'être tenu(e) de', 'Visitors are required to sign in.'], ['to be allowed to', 'avoir le droit de', 'Visitors aren’t allowed on the upper floors.'], ['the shared drive', 'le dossier partagé', 'The plans are on the shared drive.']] }
  ],
  phrases: [
    { f: '1 · Say where it comes from', items: [['I’ve just had a message from Mr Martin.', 'Je viens d’avoir un message de M. Martin.'], ['Marc from IT has just called me.', 'Marc, du service informatique, vient de m’appeler.'], ['I have some changes for next week.', 'J’ai quelques changements pour la semaine prochaine.']] },
    { f: '2 · Explain the change', items: [['The site visit has been moved from Tuesday to Thursday.', 'La visite de chantier a été déplacée de mardi à jeudi.'], ['The meeting with the bank will be held by video.', 'La réunion avec la banque se tiendra en visio.'], ['The signing has been postponed until further notice.', 'La signature a été reportée jusqu’à nouvel ordre.']] },
    { f: '3 · Give the steps', items: [['First, please update your diaries.', 'D’abord, mettez à jour vos agendas.'], ['Then, meet at the site office at a quarter to ten.', 'Ensuite, rendez-vous au bureau de chantier à 9 h 45.'], ['Finally, put the plans on the shared drive.', 'Enfin, déposez les plans sur le dossier partagé.']] },
    { f: '4 · Obligation & permission', items: [['Everyone must wear a helmet on site.', 'Tout le monde doit porter un casque sur le chantier.'], ['You don’t need to bring your own helmet.', 'Vous n’avez pas besoin d’apporter votre casque.'], ['Visitors aren’t allowed on the upper floors.', 'Les visiteurs n’ont pas le droit d’aller dans les étages.']] },
    { f: '5 · Give a reason', items: [['…because the architect isn’t available on Tuesday.', '…car l’architecte n’est pas disponible mardi.'], ['…so that everyone has the latest version.', '…pour que tout le monde ait la dernière version.'], ['Bring a raincoat in case it rains.', 'Prenez un imperméable au cas où il pleuvrait.']] },
    { f: '6 · Check', items: [['Is that clear for everyone?', 'Est-ce clair pour tout le monde ?'], ['Does anyone have any questions?', 'Quelqu’un a-t-il des questions ?'], ['Sophie, could you sum up the three changes, please?', 'Sophie, peux-tu résumer les trois changements, s’il te plaît ?']] }
  ],
  grammar: { title: 'The passive + obligation (your B2 must-haves)', intro: 'Use the passive when the action matters more than the person: BE + past participle. Future: will be held · Present perfect: has been moved · Continuous: is being built · With must: must be worn. Obligation: must / have to / be required to. No obligation: don’t need to / don’t have to. Forbidden: mustn’t / aren’t allowed to / can’t.', introFr: 'Passif = BE + participe passé (will be held, has been moved, is being built, must be worn). Obligation : must / have to / be required to. Pas d’obligation : don’t need to / don’t have to. Interdiction : mustn’t / aren’t allowed to.',
    table: [['present perfect passive', 'The site visit has been moved to Thursday.'], ['future passive', 'The meeting will be held by video.'], ['must + be + participle', 'Helmets must be worn at all times.'], ['don’t need to', 'You don’t need to print the plans any more.']],
    note: 'The visit has been move ✗ → has been moved ✓ · You don’t must ✗ → You don’t have to (pas nécessaire) / You mustn’t (interdit) ✓ — not the same meaning!',
    quiz: [{ q: 'The site visit ___ to Thursday.', o: ['has been moved', 'has been move', 'has moved to be'], h: 'has + been + past participle.', e: 'has been moved' },
      { q: 'Helmets ___ worn at all times on site.', o: ['must be', 'must', 'must to be'], h: 'must + be + past participle, no “to”.', e: 'must be worn' },
      { q: 'The meeting with the bank ___ by video on Wednesday.', o: ['will be held', 'will held', 'will be hold'], h: 'will + be + past participle of “hold”.', e: 'will be held' },
      { q: 'You ___ print the plans any more. They’re on the shared drive.', o: ['don’t need to', 'mustn’t', 'aren’t allowed to'], h: 'Not necessary — but not forbidden.', e: 'don’t need to' },
      { q: 'Visitors ___ go to the upper floors. It’s dangerous.', o: ['aren’t allowed to', 'don’t need to', 'don’t have to'], h: 'It is forbidden.', e: 'aren’t allowed to / mustn’t' },
      { q: 'On Monday morning, you ___ to change your password.', o: ['will be asked', 'will ask', 'are asking'], h: 'Somebody will ask you → passive.', e: 'will be asked' }] },
  order: [{ s: 'The site visit has been moved to Thursday.', fr: 'La visite de chantier a été déplacée à jeudi.' }, { s: 'Helmets will be provided at the site office.', fr: 'Des casques seront fournis au bureau de chantier.' }, { s: 'You don’t need to print the plans any more.', fr: 'Vous n’avez plus besoin d’imprimer les plans.' }],
  tasks: (() => {
    const boss = 'Hi Valérie, it’s Pierre Martin. A few changes for next week. The visit of the Les Terrasses building site has been moved from Tuesday to Thursday the nineteenth, at ten a.m., because the architect isn’t available on Tuesday. Everyone who comes must wear a helmet and safety shoes, but you don’t need to bring your own: they’ll be provided at the site office. The meeting with the bank will be held by video on Wednesday at three, instead of in our offices. And please don’t print the plans any more: put them on the shared drive, so that everyone has the latest version. Could you update my diary and let the project team know? Thanks!';
    const it = 'Hi Valérie, it’s Marc from IT. The network will be updated on Friday the twentieth, from six p.m. until Saturday at eight a.m. During that time, emails and the shared drive won’t be available. Please save your documents before you leave on Friday, and make sure your computer is switched off. On Monday morning, you’ll be asked to change your password. If you have a problem, you can call the help desk on extension three hundred. Thanks!';
    return [
      { id: 'p3t1', part: 3, type: 'multi', scen: 'SITUATION · MESSAGE FROM YOUR DIRECTOR', title: 'Understand the changes', context: 'Pierre Martin, your director, leaves you a message.', audio: boss, instruction: 'Select the TWO correct pieces of information. Select exactly two answers.',
        opts: ['The site visit is now on Thursday 19 at 10 a.m.', 'Helmets and safety shoes will be provided at the site office.', 'The meeting with the bank will take place in your offices.', 'The team must print the plans before the visit.'], ans: [0, 1], time: 130,
        criteria: ['You identify the changes.', 'You notice “instead of” and “don’t… any more”.'], hint: 'Listen carefully to “by video… instead of in our offices” and “don’t print”.', answer: 'The visit is on Thursday 19 at 10, and the equipment is provided on site. The bank meeting will be held BY VIDEO, and the plans go on the shared drive — no printing.' },
      { id: 'p3t2', part: 3, type: 'single', scen: 'SITUATION · YOUR COLLEAGUE ASKS YOU', title: 'Correct a misunderstanding', context: 'Sophie, from the project team, comes to your desk.', audio: 'Valérie, the site visit is still on Tuesday, isn’t it? And I need to bring my own helmet, right?', instruction: 'Choose the best answer.',
        opts: ['Not any more — it’s been moved to Thursday the 19th at 10, because the architect isn’t available on Tuesday. And you don’t need to bring a helmet: they’ll be provided at the site office.', 'Yes, Tuesday as planned, and bring your helmet.', 'No, the visit has been cancelled.', 'I don’t know. You’d better ask Mr Martin.'], ans: 0, time: 90,
        criteria: ['You correct her politely.', 'You give the new date, the reason and the rule.'], hint: 'Two corrections: the day, and the helmet.', answer: 'The first answer corrects both points: Thursday 19 at 10, and helmets provided on site.' },
      { id: 'p3t3', part: 3, type: 'oral', scen: 'SITUATION · PROJECT TEAM MEETING', title: 'Brief the project team', context: 'You are in a short meeting with the Les Terrasses project team. You have Mr Martin’s message.', audio: boss, audioLabel: 'Replay Mr Martin’s message', instruction: 'Explain the changes in 5 or 6 sentences: the site visit, the safety rule, the bank meeting and the plans. Check that everyone understands.', time: 170,
        criteria: ['You say where the information comes from.', 'You give the changes clearly, with the reasons.', 'You use the passive at least once and you check understanding.'], hint: 'I’ve just had a message from Mr Martin → The site visit has been moved… because… → must wear… will be provided… → The bank meeting will be held… → Please don’t print… so that… → Is that clear?',
        models: { a2: 'Good morning, everyone. I have a message from Mr Martin. The site visit has been moved from Tuesday to Thursday the 19th, at ten o’clock, because the architect isn’t available on Tuesday. Everyone must wear a helmet and safety shoes, but you don’t need to bring them: they will be provided at the site office. The meeting with the bank will be held by video on Wednesday at three. And please don’t print the plans any more: put them on the shared drive. Is that clear for everyone?',
          b1: 'Good morning, everyone. I’ve just had a message from Mr Martin with a few changes for next week. First, the Les Terrasses site visit has been moved from Tuesday to Thursday the 19th at 10 a.m., because the architect isn’t available on Tuesday — so please update your diaries. As usual, helmets and safety shoes must be worn on site, but there’s no need to bring your own, since they’ll be provided at the site office. Second, the meeting with the bank will be held by video on Wednesday at three, instead of here. Finally, please stop printing the plans and put them on the shared drive, so that we all work on the latest version. Is that clear for everyone? Sophie, could you sum up the three changes?' } },
      { id: 'p3t4', part: 3, type: 'write', scen: 'SITUATION · MESSAGE FROM IT', title: 'Write to your colleagues about the network', context: 'Marc from IT leaves you a message.', audio: it, instruction: 'Write a short message to your colleagues (4 to 6 sentences): what will happen, when, what is not available, what to do and who to call.', time: 270,
        keywords: [['network', 'update'], ['friday', '20'], ['6', 'six', '18'], ['email', 'shared drive'], ['save', 'switch off', 'switched off'], ['password', '300', 'help desk']], kwLabels: ['the network update', 'Friday 20', 'from 6 p.m.', 'what won’t be available', 'what to do before leaving', 'Monday: password / help desk'], threshold: 4,
        criteria: ['You give the date, the time and what is affected.', 'You give clear instructions.', 'You use the passive or must / need to correctly.'], hint: 'Hi everyone, → The network will be updated on… → During that time… won’t be available → Please… before you leave → On Monday, you’ll be asked to… → If you have a problem…',
        models: { a2: 'Hi everyone, the network will be updated on Friday 20, from 6 p.m. until Saturday at 8 a.m. During that time, emails and the shared drive won’t be available. Please save your documents before you leave on Friday and switch off your computer. On Monday morning, you will be asked to change your password. If you have a problem, call the help desk on extension 300. Thanks, Valérie',
          b1: 'Hi everyone, Marc from IT has just told me that the network will be updated on Friday 20, from 6 p.m. until 8 a.m. on Saturday, so emails and the shared drive won’t be available during that time. Before you leave on Friday, please make sure your documents are saved and your computer is switched off, in case anything goes wrong. When you log in on Monday morning, you’ll be asked to change your password. If you have any problems, the help desk can be reached on extension 300. Thanks, Valérie' } }
    ];
  })() },
/* ---------------- PART 4 ---------------- */
{ n: 4, fr: 'Recueil et exploitation', en: 'Gather & use: analyse and argue', icon: '💡',
  what: 'You study a document or a video, choose the useful facts and give your opinion to your director: a recommendation, your reasons with numbers, a “however”, and a clear conclusion — just like a good briefing file.',
  whatFr: 'Vous étudiez un document ou une vidéo, vous choisissez les faits utiles et vous donnez votre avis à votre directeur : une recommandation, vos raisons chiffrées, une nuance et une conclusion claire, comme dans un bon dossier préparatoire.',
  steps: [['TOPIC', 'What is the document about?'], ['FACTS', 'Choose two or three useful numbers.'], ['OPINION', '“I’d recommend…” / “I suggest that we…”'], ['CONTRAST', 'although · despite · whereas · however'], ['CONCLUDE', '“So, all things considered, my proposal is…”']],
  vocab: [
    { c: 'Numbers & trends', icon: '📊', items: [['a figure', 'un chiffre', 'Here are the key figures of the project.'], ['an increase · a decrease', 'une hausse · une baisse', 'There was a sharp increase in travel costs.'], ['to rise · to fall', 'augmenter · baisser', 'Travel expenses rose by 20%.'], ['twice as… as', 'deux fois plus… que', 'It is twice as expensive as a video call.'], ['on average', 'en moyenne', 'On average, a trip to Paris takes five hours.'], ['the majority of', 'la majorité de', 'The majority of decisions are made face to face.']] },
    { c: 'Meetings & travel', icon: '🚆', items: [['face to face · in person', 'en présentiel', 'First meetings work better face to face.'], ['a video call', 'une visioconférence', 'Follow-up meetings can be video calls.'], ['travel time', 'le temps de trajet', 'He spent 120 hours in travel time last year.'], ['travel expenses', 'les frais de déplacement', 'Travel expenses reached €12,700.'], ['a follow-up meeting', 'une réunion de suivi', 'We could hold follow-up meetings by video.'], ['to cut down on', 'réduire (sa consommation de)', 'He wants to cut down on travel.']] },
    { c: 'Arguing your opinion', icon: '🗣️', items: [['in my view', 'selon moi', 'In my view, it’s the best option.'], ['the main drawback', 'le principal inconvénient', 'The main drawback is the lack of contact.'], ['to be worth it', 'en valoir la peine', 'The trip is long, but it’s worth it.'], ['despite + noun', 'malgré', 'Despite the cost, site visits are essential.'], ['whereas', 'alors que (comparaison)', 'Video calls cost nothing, whereas a trip costs €420.'], ['all things considered', 'tout bien considéré', 'All things considered, I’d choose option B.']] }
  ],
  phrases: [
    { f: '1 · Present the document', items: [['This table shows how the director’s meetings were organised last year.', 'Ce tableau montre comment les réunions du directeur ont été organisées l’an dernier.'], ['The main idea is that video calls save time, but lead to fewer decisions.', 'L’idée principale est que les visios font gagner du temps mais aboutissent à moins de décisions.'], ['According to the video, …', 'D’après la vidéo, …']] },
    { f: '2 · Recommend', items: [['I’d recommend holding follow-up meetings by video.', 'Je recommanderais de faire les réunions de suivi en visio.'], ['I suggest that we keep first meetings face to face.', 'Je propose que nous gardions les premières réunions en présentiel.'], ['It would be better to send a briefing file 48 hours before.', 'Il vaudrait mieux envoyer un dossier préparatoire 48 heures avant.']] },
    { f: '3 · Use numbers & compare', items: [['82% of the meetings in Paris ended with a decision.', '82 % des réunions à Paris ont abouti à une décision.'], ['A meeting in Paris costs about €420, whereas a video call costs nothing.', 'Une réunion à Paris coûte environ 420 €, alors qu’une visio ne coûte rien.'], ['He spent 120 hours travelling.', 'Il a passé 120 heures en déplacement.']] },
    { f: '4 · Contrast', items: [['Although video calls are cheaper, they lead to fewer decisions.', 'Bien que les visios coûtent moins cher, elles aboutissent à moins de décisions.'], ['Despite the travel time, site visits are essential.', 'Malgré le temps de trajet, les visites de chantier sont indispensables.'], ['However, a good briefing file makes a big difference.', 'Cependant, un bon dossier préparatoire change tout.']] },
    { f: '5 · Conclude', items: [['So, all things considered, my proposal is…', 'Donc, tout bien considéré, je propose…'], ['If we sent the files earlier, video calls would be more effective.', 'Si nous envoyions les dossiers plus tôt, les visios seraient plus efficaces.'], ['What do you think?', 'Qu’en pensez-vous ?']] }
  ],
  grammar: { title: 'Argue like a B2: contrast, condition, recommendation', intro: 'Contrast: although + sentence · despite + noun or -ing · whereas to compare two things · however at the start of a new sentence. Condition: If + present → will (real possibility) · If + past → would (imaginary). Recommend: I’d recommend + -ing · I suggest that we + base verb · It would be better to + verb.', introFr: 'Contraste : although + phrase, despite + nom / -ing, whereas pour comparer, however en début de phrase. Condition : if + présent → will (réel), if + prétérit → would (imaginaire). Recommander : recommend + -ing, suggest that we + base verbale.',
    table: [['despite + noun', 'Despite the travel time, site visits are essential.'], ['whereas (compare)', 'Video calls cost nothing, whereas trips are expensive.'], ['If + past → would', 'If we sent the files earlier, meetings would be shorter.'], ['recommend + -ing', 'I’d recommend holding follow-ups by video.']],
    note: 'Despite it is expensive ✗ → Although it is expensive / Despite the cost ✓ · If we would send ✗ → If we sent ✓ · I suggest to start ✗ → I suggest starting / that we start ✓',
    quiz: [{ q: '___ the travel time, site visits are essential.', o: ['Despite', 'Although', 'However'], h: 'Followed by a noun, not a sentence.', e: 'Despite + noun' },
      { q: 'Video calls cost nothing, ___ a trip to Paris costs about €420.', o: ['whereas', 'despite', 'because of'], h: 'You compare two different things.', e: 'whereas' },
      { q: 'If we ___ the briefing files earlier, meetings would be shorter.', o: ['sent', 'would send', 'send'], h: 'Imaginary: If + past, would + verb.', e: 'If we sent…' },
      { q: 'I’d recommend ___ follow-up meetings by video.', o: ['holding', 'to hold', 'hold'], h: 'recommend + -ing', e: 'recommend holding' },
      { q: 'I suggest that we ___ first meetings face to face.', o: ['keep', 'keeping', 'to keep'], h: 'suggest THAT + subject + base verb.', e: 'that we keep' },
      { q: 'Site visits are ___ type of meeting for decisions.', o: ['the most effective', 'the more effective', 'most effective than'], h: 'A superlative: the most + adjective.', e: 'the most effective' }] },
  order: [{ s: 'I would recommend holding follow-up meetings by video.', fr: 'Je recommanderais de faire les réunions de suivi en visio.' }, { s: 'Despite the travel time, site visits are essential.', fr: 'Malgré le temps de trajet, les visites de chantier sont indispensables.' }, { s: 'If we sent the files earlier, meetings would be shorter.', fr: 'Si nous envoyions les dossiers plus tôt, les réunions seraient plus courtes.' }],
  tasks: (() => {
    const doc = `<p><strong>THE DIRECTOR’S MEETINGS · LAST YEAR</strong><br><em>Prepared for Pierre Martin by his office</em></p>
<table><tr><th>Type of meeting</th><th>Number</th><th>Travel expenses</th><th>Travel time</th><th>Meetings that ended with a decision</th></tr>
<tr><td>Meetings in Paris (train + taxi)</td><td>24</td><td>€10,000</td><td>120 h</td><td>82%</td></tr>
<tr><td>Site visits</td><td>18</td><td>€2,700</td><td>36 h</td><td>90%</td></tr>
<tr><td>Video calls</td><td>60</td><td>€0</td><td>0 h</td><td>55%</td></tr></table>
<p><em>Note from Pierre Martin: “Next year, I want to spend 30% less time travelling. How should we organise my meetings?”</em></p>`;
    const video = 'Are video meetings as effective as face-to-face meetings? Researchers studied four hundred business meetings. For a first meeting with a new partner, face-to-face meetings worked much better: people trusted each other more and decided faster. But for follow-up meetings, video calls were almost as effective — on one condition. When the participants received a short briefing file at least forty-eight hours before, the number of meetings that ended with a decision rose from fifty-five to seventy-five per cent. So the key is not the screen, it’s the preparation.';
    return [
      { id: 'p4t1', part: 4, type: 'single', scen: 'SITUATION · THE DIRECTOR’S FIGURES', title: 'Find the main idea', context: 'Mr Martin gives you this table before a planning meeting.', doc, instruction: 'What is the main idea of the document?',
        opts: ['Video calls cost nothing and take no travel time, but they lead to fewer decisions than meetings in person.', 'Video calls lead to the most decisions.', 'Site visits are the most expensive type of meeting.', 'The director wants to stop travelling completely next year.'], ans: 0, time: 120,
        criteria: ['You compare cost, time and decisions.', 'You choose an idea that the table really proves.'], hint: 'Compare the last column with the cost and time columns.', answer: 'Video calls: €0 and 0 h, but only 55% decisions, against 82% in Paris and 90% on site. Meetings in Paris are the most expensive, and he wants 30% LESS travel, not zero.' },
      { id: 'p4t2', part: 4, type: 'multi', scen: 'SITUATION · VIDEO (SOUNDTRACK)', title: 'Select the useful facts', context: 'You watch a short video about video meetings. Here you only have the sound.', audio: video, instruction: 'You want to propose video calls for follow-up meetings, with a briefing file sent in advance. Choose the TWO facts that help you most. Select exactly two answers.',
        opts: ['With a briefing file sent 48 hours before, decisions rose from 55% to 75%.', 'For follow-up meetings, video calls were almost as effective as meeting in person.', 'The researchers studied 400 business meetings.', 'Video calls work better than face-to-face meetings for first meetings.'], ans: [0, 1], time: 140,
        criteria: ['You choose facts that support your idea.', 'You don’t choose a detail that proves nothing.'], hint: 'Which facts explain WHY video follow-ups + a briefing file are a good idea?', answer: 'The result with a briefing file (55% → 75%) and the follow-up finding support your proposal. “400 meetings” is only a detail, and first meetings work better face to face.' },
      { id: 'p4t3', part: 4, type: 'oral', scen: 'SITUATION · PLANNING MEETING WITH YOUR DIRECTOR', title: 'Recommend how to organise his meetings', context: 'Mr Martin wants to spend 30% less time travelling next year. He asks for your opinion.', doc, instruction: 'Say how you would organise his meetings and why. Use at least two numbers from the table, a contrast word and a conclusion. Speak for 60 to 90 seconds.', time: 180,
        criteria: ['You give a clear recommendation.', 'You use at least two numbers.', 'You add a contrast (although / despite / whereas) and a conclusion.'], hint: 'According to the table… → I’d recommend + -ing → because… → whereas… / despite… → So, all things considered…',
        models: { a2: 'According to the table, you spent 120 hours travelling to Paris last year, and it cost €10,000. Video calls cost nothing, but only 55% of them ended with a decision, whereas 82% of meetings in Paris ended with a decision. So I recommend keeping first meetings in Paris and doing follow-up meetings by video. Site visits are very important: 90% ended with a decision, so I would keep them. If we do this, you will travel much less. What do you think?',
          b1: 'Looking at last year’s figures, your meetings in Paris took 120 hours of travel and cost €10,000, which is clearly where we can save time. However, they were effective: 82% ended with a decision, whereas only 55% of video calls did. So I’d recommend keeping first meetings with new partners in Paris, but holding most follow-up meetings by video. Despite the travel time, I would keep all the site visits, since 90% of them led to a decision and you need to see the work. If we moved half of the Paris meetings online, you would save about 60 hours — that’s more than 30% of your travel time. All things considered, that’s my proposal. What do you think?' } },
      { id: 'p4t4', part: 4, type: 'write', scen: 'SITUATION · AFTER THE VIDEO', title: 'Write a short note to your director', context: 'Mr Martin asks: “Can video calls really replace some of my trips?”', audio: video, audioLabel: 'Replay the video soundtrack', instruction: 'Write 6 to 8 sentences: what the video shows, your recommendation, a contrast, and a conclusion.', time: 330,
        keywords: [['follow-up', 'follow up'], ['briefing', 'file', '48'], ['75', 'seventy-five', '55'], ['recommend', 'suggest', 'should', 'proposal'], ['although', 'despite', 'whereas', 'however']], kwLabels: ['follow-up meetings', 'the briefing file (48 h before)', 'the result (55% → 75%)', 'a recommendation', 'a contrast word'], threshold: 4,
        criteria: ['You summarise the video correctly.', 'You recommend a clear solution.', 'You use a fact and a contrast word.'], hint: 'According to the video… → However, for follow-up meetings… → With a briefing file… → I’d recommend… → Although… → So…',
        models: { a2: 'Dear Mr Martin, according to the video, first meetings work better face to face. However, for follow-up meetings, video calls are almost as effective. When the participants receive a briefing file 48 hours before, decisions rise from 55% to 75%. So I recommend keeping first meetings in person and doing follow-up meetings by video. I suggest that I send a short briefing file to everyone two days before. Although it takes some time to prepare, it will save you many trips. Best regards, Valérie',
          b1: 'Dear Mr Martin, the video shows that video calls cannot replace every trip, but they can replace many of them. For a first meeting with a new partner, face-to-face meetings remain more effective, whereas for follow-up meetings video calls are almost as good — provided that people are well prepared. When a briefing file was sent 48 hours in advance, the proportion of meetings ending with a decision rose from 55% to 75%. I would therefore recommend keeping first meetings and site visits in person, and holding follow-ups by video. I suggest that I prepare a one-page briefing file for each video call. Although it means a little more preparation, it would save you a lot of travel time. Best regards, Valérie' } }
    ];
  })() }
];

/* ---------------- Full simulation (new situations) ---------------- */
const SIM_HOTEL = 'Good morning, this is Kevin Brooks from the Bay View Hotel in San Francisco. That’s B, R, O, O, K, S. I’m calling to confirm Mr Pierre Martin’s booking. He’ll arrive on Sunday the third of May and leave on Thursday the seventh, so that’s four nights. The rate is one hundred and ninety-five dollars a night, breakfast included. If he’d like our airport shuttle from SFO, it costs twenty-five dollars, but we need his flight number forty-eight hours in advance. Could you also tell us if he’d prefer a quiet room? You can call me back on four one five, five five five, zero one seven eight. Thank you!';
const SIM_DAY = 'Hi Valérie, it’s Pierre Martin. Here’s the plan for the launch of Les Terrasses on Friday the twenty-seventh. The coach for our guests will leave from the office at eight fifteen sharp, so the team must be here by eight. I’ll give a short presentation at nine thirty, and then the architect will present the model of the building. Lunch will be served at the sales office at half past twelve, and there will be a vegetarian option. In the afternoon, we’ll visit the show apartment, so please bring the brochures. You don’t need to bring your laptops. We should be back at about six. Can you pass this on to the team? Thanks!';
const SIM_TWO = `<p><em>Horizon Promotion organises its yearly meeting with partners and investors. Choose ONE venue.</em></p>
<table><tr><th></th><th>A · City-centre hotel</th><th>B · Seaside venue</th></tr>
<tr><td>Cost</td><td>€8,500</td><td>€6,200</td></tr>
<tr><td>Capacity</td><td>150 guests</td><td>100 guests</td></tr>
<tr><td>Distance from the station</td><td>5 minutes</td><td>40 minutes (shuttle possible)</td></tr>
<tr><td>Guests who want “something different”</td><td colspan="2">68% (survey of last year’s guests)</td></tr>
<tr><td>Expected guests this year</td><td colspan="2">90</td></tr>
<tr><td>Problem</td><td>Same place for the last 3 years</td><td>Needs a bad-weather plan</td></tr></table>`;
const SIM = [
  { id: 's1', part: 1, type: 'single', scen: 'PART 1 · RECEPTION', title: 'A visitor arrives very early', context: 'An American visitor arrives at reception.', audio: 'Hi, I’m Tom Walker. I know I’m forty minutes early, I’m so sorry! My meeting with Mr Martin is at eleven.', instruction: 'Choose the best answer.',
    opts: ['No problem at all, Mr Walker, and welcome! I’m Valérie, Mr Martin’s assistant. He’s in a meeting until eleven, but you’re welcome to wait in our lounge. Can I get you a coffee?', 'You are too early. Please come back at eleven.', 'Mr Martin is busy. I don’t know what to do.', 'Why are you so early?'], ans: 0, time: 80, criteria: ['You reassure the visitor.', 'You give information and offer something.'], hint: 'Reassure first, then explain and offer.', answer: 'The first answer reassures him, explains the situation and offers a solution. The others are impolite or unhelpful.' },
  { id: 's2', part: 1, type: 'oral', scen: 'PART 1 · RECEPTION', title: 'Welcome a tired traveller', context: 'Ms Jennifer Lowe, an investor, has just arrived from Los Angeles for a two-day meeting with your director. She looks tired. The meeting starts in 20 minutes.', instruction: 'Welcome her, make some small talk, give two pieces of practical information (Wi-Fi, meeting room, lunch…) and ask if she needs anything. Speak for 45 to 60 seconds.', time: 140,
    criteria: ['You welcome her and present yourself.', 'You make natural small talk.', 'You give practical information and offer help.'], hint: 'Welcome → How was your flight? → jet lag → The meeting room is… → The Wi-Fi code is… → Is there anything else…?',
    models: { a2: 'Good morning, Ms Lowe, and welcome to Horizon Promotion! I’m Valérie. How was your flight? You must be tired with the jet lag. Your meeting starts in twenty minutes, in room 204 on the second floor. Here is your visitor’s badge, and the Wi-Fi code is on this card. Lunch is at half past twelve in our restaurant. Can I get you a coffee? Is there anything else I can do for you?',
      b1: 'Good morning, Ms Lowe, and welcome to Horizon Promotion! I’m Valérie, and I’ll be looking after you today. How was your flight? With a nine-hour time difference, you must be exhausted! Don’t worry, you have twenty minutes before your meeting, so you’ve got time for a coffee. The meeting is in room 204, on the second floor — the lifts are just behind you. Here’s your badge, and the Wi-Fi code is on this card. Lunch will be served at half past twelve, and if you have any dietary requirements, just let me know. Is there anything else I can do for you?' } },
  { id: 's3', part: 2, type: 'form', formHead: '📝 BUSINESS TRIP — HOTEL BOOKING', scen: 'PART 2 · VOICEMAIL FROM SAN FRANCISCO', title: 'Complete the booking form', context: 'You organise your director’s trip to a conference in San Francisco. The hotel leaves a message.', audio: SIM_HOTEL, instruction: 'Complete the form with keywords.', time: 220,
    fields: [{ l: 'Caller', a: ['brooks', 'kevin'], m: 'Kevin Brooks' }, { l: 'Hotel', a: ['bay view'], m: 'Bay View Hotel, San Francisco' }, { l: 'Guest', a: ['martin', 'pierre'], m: 'Mr Pierre Martin' }, { l: 'Dates', a: ['3', '7'], m: 'Sunday 3 → Thursday 7 May (4 nights)' }, { l: 'Rate per night', a: ['195'], m: '$195, breakfast included' }, { l: 'Airport shuttle', a: ['25', 'flight', '48'], m: '$25 · flight number 48 h in advance' }, { l: 'Call back', a: ['0178', '017 8', '01 78'], m: '415 555 0178' }],
    criteria: ['You write the names and dates correctly.', 'You note the price and the shuttle condition.'], hint: 'Who is calling, and who is the guest? They are two different people.', answer: 'Kevin Brooks · Bay View Hotel · Pierre Martin · 3 to 7 May, 4 nights · $195 with breakfast · shuttle $25, flight number 48 hours before · 415 555 0178.' },
  { id: 's4', part: 2, type: 'write', scen: 'PART 2 · EMAIL TO THE HOTEL', title: 'Reply to the hotel', context: 'Mr Martin’s flight is AF 084, landing at SFO at 1:40 p.m. on 3 May. He would like the shuttle and a quiet room.', audio: SIM_HOTEL, audioLabel: 'Replay Mr Brooks’s message', instruction: 'Write a short email to Kevin Brooks (5 to 7 sentences): confirm the booking, give the flight details and his two requests.', time: 270,
    keywords: [['martin'], ['3', '7', 'four nights', '4 nights'], ['shuttle'], ['084', 'af'], ['quiet']], kwLabels: ['Mr Martin’s name', 'the dates', 'the shuttle', 'the flight number (AF 084)', 'the quiet room'], threshold: 4,
    criteria: ['You confirm the key information.', 'Your email is polite, clear and well organised.'], hint: 'Dear Mr Brooks, → Thank you for… → I’m happy to confirm… → Mr Martin would like… → His flight… → Could you…? → Best regards,',
    models: { a2: 'Dear Mr Brooks, thank you for your message. I am happy to confirm Mr Martin’s booking from 3 to 7 May. He would like to use your airport shuttle. His flight number is AF 084, and it lands at SFO at 1:40 p.m. on 3 May. He would also prefer a quiet room, if possible. Could you please send me a written confirmation? Best regards, Valérie',
      b1: 'Dear Mr Brooks, thank you for your message. I’m pleased to confirm Mr Martin’s booking for four nights, from Sunday 3 to Thursday 7 May, at $195 per night with breakfast. He would like to book your airport shuttle: his flight, AF 084, is due to land at SFO at 1:40 p.m. on 3 May, so I’m sending you the details well over 48 hours in advance. He would also appreciate a quiet room, ideally away from the lifts. Could you please send me a written confirmation, including the shuttle? Best regards, Valérie' } },
  { id: 's5', part: 3, type: 'single', scen: 'PART 3 · MESSAGE FROM YOUR DIRECTOR', title: 'Understand the instructions', context: 'Mr Martin leaves a message about the launch of Les Terrasses.', audio: SIM_DAY, instruction: 'What time must the team be at the office?',
    opts: ['At 8:00.', 'At 8:15.', 'At 9:30.', 'At 6:00.'], ans: 0, time: 110, criteria: ['You distinguish the meeting time and the departure time.'], hint: 'The coach leaves at one time, but people must arrive before.', answer: 'The team must be there by 8:00. The coach leaves at 8:15, the presentation starts at 9:30 and they come back at about 6.' },
  { id: 's6', part: 3, type: 'oral', scen: 'PART 3 · TEAM MEETING', title: 'Explain the launch-day plan', context: 'You pass on Mr Martin’s instructions to the team.', audio: SIM_DAY, audioLabel: 'Replay Mr Martin’s message', instruction: 'Explain the plan in 5 or 6 sentences: date, times, programme, what to bring and what not to bring. Check understanding.', time: 170,
    criteria: ['You give the date and the important times.', 'You explain the programme in order.', 'You say what to bring / not bring and you check understanding.'], hint: 'The launch is on… → must be here by… because… → First… Then… In the afternoon… → bring… / don’t need to… → Any questions?',
    models: { a2: 'The launch of Les Terrasses is on Friday the 27th. Everyone must be at the office by eight, because the coach for our guests leaves at a quarter past eight. First, Mr Martin will give a presentation at half past nine. Then the architect will present the model of the building. Lunch will be served at the sales office at half past twelve, with a vegetarian option. In the afternoon, we’ll visit the show apartment, so please bring the brochures. You don’t need to bring your laptops. We’ll be back at about six. Is that clear?',
      b1: 'Mr Martin has just sent me the plan for the launch of Les Terrasses on Friday the 27th. The coach for our guests will leave at 8:15 sharp, so please make sure you’re here by eight — it won’t wait! The day will start with Mr Martin’s presentation at half past nine, followed by the architect, who will present the model of the building. Lunch will be served at the sales office at half past twelve, with a vegetarian option for those who don’t eat meat. In the afternoon, we’ll show our guests the show apartment, so do bring plenty of brochures, whereas you won’t need your laptops at all. We should be back around six. Is everything clear? Any questions?' } },
  { id: 's7', part: 4, type: 'multi', scen: 'PART 4 · COMPARE TWO VENUES', title: 'Choose the useful facts', context: 'You want to recommend venue B for the investors’ meeting.', doc: SIM_TWO, instruction: 'Choose the TWO facts that support venue B. Select exactly two answers.',
    opts: ['It costs €2,300 less than the hotel.', '68% of guests would like something different.', 'It is 40 minutes from the station.', 'It needs a bad-weather plan.'], ans: [0, 1], time: 110, criteria: ['Your two facts are correct.', 'They support your choice.'], hint: 'Check the numbers: 8,500 − 6,200 = ?', answer: 'B costs €6,200 instead of €8,500 (€2,300 less), and 68% of clients want something different. The distance and the weather plan are disadvantages.' },
  { id: 's8', part: 4, type: 'write', scen: 'PART 4 · YOUR RECOMMENDATION', title: 'Write to your manager', context: 'Mr Martin wants your opinion before Friday.', doc: SIM_TWO, instruction: 'Recommend A or B in 6 to 8 sentences: your choice, two facts, one contrast and a conclusion.', time: 330,
    keywords: [['recommend', 'suggest', 'should', 'prefer', 'choose', 'opinion', 'view'], ['8,500', '8500', '8 500', '6,200', '6200', '6 200', '2,300', '2300', '2 300', 'cheap', 'expensive'], ['68', '90', '100', '150', 'three years', '3 years'], ['although', 'despite', 'whereas', 'however'], ['because', 'so ', 'if ']], kwLabels: ['a clear choice', 'the cost', 'another number from the table', 'a contrast word', 'a linking word (because, so, if)'], threshold: 4,
    criteria: ['Your choice is clear.', 'You use two facts from the table.', 'You add a contrast and a conclusion.'], hint: 'I’d recommend… → because… → whereas… → Despite… / Although… → If we…, we could… → So, all things considered…',
    models: { a2: 'Dear Mr Martin, I recommend venue B, by the sea. It costs €6,200, so it is €2,300 cheaper than the hotel. Also, 68% of our guests want something different. There is enough space, because we expect 90 guests and the venue can take 100. Although it is 40 minutes from the station, we could organise a shuttle. We also need a bad-weather plan. In my opinion, it is worth it. Best regards, Valérie',
      b1: 'Dear Mr Martin, having compared the two venues, I’d recommend the seaside venue. Not only is it €2,300 cheaper than the hotel, but 68% of last year’s guests said they would like something different, whereas we’ve used the hotel for the last three years. With 90 guests expected, its capacity of 100 is enough. Although it is 40 minutes from the station, we could easily organise a shuttle with part of the money we save. Of course, we will need a bad-weather plan, so I suggest that we ask them about indoor options before we sign. All things considered, I think it would give our partners and investors a more memorable experience. Best regards, Valérie' } }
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
      ${hasModel ? '<button type="button" data-coach="a2">🗣 Model B1+</button><button type="button" data-coach="b1">🗣 Model B2</button>' : '<button type="button" data-coach="answer">✓ Show the answer</button>'}
      ${t.type === 'form' ? '' : ''}</div></div><div class="coach-panel hidden"></div></div>`;
  }
  function feedbackHtml(t) {
    const r = R(), res = r.res[t.id];
    if (!res) return '';
    const next = `<div class="button-row"><button type="button" class="btn primary next-btn">${r.idx < tasks.length - 1 ? 'Tâche suivante →' : 'Voir mes résultats →'}</button>${t.models ? `<button type="button" class="btn ghost" data-say="${esc(getModel(t, 'b1'))}">▶ Listen to the B2 model</button>` : ''}</div>`;
    if (res.skipped) return `<div class="lx-feedback neutral"><strong>Skipped.</strong> In the real test, a short simple answer is better than nothing. Here is what was expected:<div class="model">${esc(t.answer || getModel(t, 'a2') || '')}</div>${t.models ? `<div class="model"><b>B2:</b> ${esc(getModel(t, 'b1'))}</div>` : ''}${next}</div>`;
    if (t.type === 'single' || t.type === 'multi') return `<div class="lx-feedback ${res.ok ? 'good' : 'bad'}"><strong>${res.ok ? '✓ Correct.' : '✗ Not quite.'}</strong> ${esc(t.answer)}${next}</div>`;
    if (t.type === 'form') return `<div class="lx-feedback ${res.ok ? 'good' : 'bad'}"><strong>${res.score} / ${res.max} fields correct.</strong> Expected information:<div class="model">${t.fields.map((f, i) => `${res.per[i] ? '✓' : '✗'} <b>${esc(f.l)}:</b> ${esc(f.m)}`).join('<br>')}</div>${next}</div>`;
    if (t.type === 'write') { const miss = t.kwLabels.filter((_, i) => !res.per[i]); return `<div class="lx-feedback ${res.ok ? 'good' : 'bad'}"><strong>${res.ok ? '✓ Your message contains the essential information.' : '◐ Some key information is missing.'}</strong> ${res.score} / ${res.max} key elements found.${miss.length ? `<br>Check: ${miss.map(esc).join(' · ')}.` : ''}<br><small>Automatic check of key facts only — grammar and style are reviewed with Tisha.</small><div class="model"><b>B1+ model:</b> ${esc(getModel(t, 'a2'))}</div><div class="model"><b>B2 model:</b> ${esc(getModel(t, 'b1'))}</div>${next}</div>`; }
    if (t.type === 'oral') { const sc = r.self[t.id] || []; return `<div class="lx-feedback neutral"><strong>🎙 Compare your answer with the models, then tick what you did.</strong><div class="model"><b>B1+ model:</b> ${esc(getModel(t, 'a2'))}</div><div class="model"><b>B2 model:</b> ${esc(getModel(t, 'b1'))}</div><div class="selfcheck">${t.criteria.map((c, i) => `<label><input type="checkbox" data-self="${i}" ${sc[i] ? 'checked' : ''}> ${esc(c)}</label>`).join('')}</div>${next}</div>`; }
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
      if (k === 'a2' || k === 'b1') panel.innerHTML = `<h5>🗣 MODEL ${k === 'a2' ? 'B1+' : 'B2'}</h5><div class="model">${esc(getModel(t, k))}</div><button type="button" class="btn secondary compact" data-say="${esc(getModel(t, k))}">▶ Listen</button>`;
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
        out.innerHTML = `<audio controls src="${recUrl}"></audio><a class="btn ghost compact" href="${recUrl}" download="Valerie-${t.id}-recording.${ext}">⬇ Download</a>`;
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
        const model = t.models ? `<b>B1+:</b> ${esc(getModel(t, 'a2'))}<br><b>B2:</b> ${esc(getModel(t, 'b1'))}` : t.type === 'form' ? t.fields.map(f => `<b>${esc(f.l)}:</b> ${esc(f.m)}`).join(' · ') : esc(t.answer);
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
  <div class="block"><div class="block-title"><h3>③ Grammar spotlight · ${esc(p.grammar.title)}</h3><span class="tag g-score">0 / ${p.grammar.quiz.length}</span></div>
    <div class="grammar-box"><div class="rule-card"><h4>The rule</h4><p>${esc(p.grammar.intro)}</p><p class="fr">${esc(p.grammar.introFr)}</p><div class="rule-table">${p.grammar.table.map(r => `<div><span>${esc(r[0])}</span><b>${esc(r[1])}</b></div>`).join('')}</div><div class="notice warning">${esc(p.grammar.note)}</div></div><div class="g-quiz"></div></div></div>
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
  showBlock(0);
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
   STEP 10 · MY RULES (from her level test and lessons)
   ========================================================= */
/* =========================================================
   STEP 10 · MY RULES (typical B1+ → B2 traps for French speakers)
   ========================================================= */
const RULES = [
  ['Present perfect + for / since', 'I live here since 2010. · I work here for five years.', 'I’ve lived here since 2010. · I’ve worked here for five years.', 'From the past until now → have + past participle. FOR + a duration, SINCE + a starting point.', '« Depuis » + présent en français = present perfect en anglais.'],
  ['I agree — no “am”', 'I am agree with you. · Are you agree?', 'I agree with you. · Do you agree?', 'AGREE is a verb, not an adjective.', '« Je suis d’accord » = I agree.'],
  ['Uncountable nouns', 'Thank you for the informations and the advices.', 'Thank you for the information and the advice. · a piece of advice', 'information, advice, luggage, furniture, news, progress: no -s, no “an”.', 'Ces noms sont indénombrables : pas de -s.'],
  ['The right preposition', 'It depends of the price. · Can you explain me the plan?', 'It depends on the price. · Can you explain the plan to me?', 'depend ON · explain something TO someone · listen TO · wait FOR · arrive IN a city / AT a place', 'Mémorisez le verbe avec sa préposition.'],
  ['Suggest & recommend', 'I suggest you to book early. · I recommend to visit Alcatraz.', 'I suggest booking early. · I suggest that you book early. · I recommend visiting Alcatraz.', 'suggest / recommend + -ing, or + THAT + person + base verb. Never + to.', 'Jamais « suggest to » ni « recommend to + verbe ».'],
  ['False friends of your job', 'I managed the director’s agenda. · Actually, he is in Paris. (= today)', 'I managed the director’s diary. · He is currently in Paris. · Please send the agenda of the meeting.', 'diary / schedule = l’agenda · an agenda = l’ordre du jour · actually = en fait · currently = actuellement · eventually = finalement', 'Agenda = diary ; « agenda » en anglais = l’ordre du jour !']
];
$('#rulesGrid').innerHTML = RULES.map((r, i) => `<article class="rule"><div class="n">${i + 1}</div><h4>${esc(r[0])}</h4><p class="bad-ex">✗ ${esc(r[1])}</p><p class="good-ex">✓ ${esc(r[2])}</p><p>${esc(r[3])}</p><p class="fr">${esc(r[4])}</p><button type="button" class="btn secondary compact" data-say="${esc(r[2])}">▶ Listen</button></article>`).join('');

/* =========================================================
   GAMES · Memory match · Error hunter · 60-second sprint
   ========================================================= */
$$('[data-game]').forEach(b => b.addEventListener('click', () => { $$('[data-game]').forEach(x => x.classList.toggle('active', x === b)); $('#gameMemory').classList.toggle('hidden', b.dataset.game !== 'memory'); $('#gameHunter').classList.toggle('hidden', b.dataset.game !== 'hunter'); $('#gameSprint').classList.toggle('hidden', b.dataset.game !== 'sprint'); if (b.dataset.game !== 'sprint') stopSprint(); }));
// Memory
const PAIRS = [['the director’s diary', 'l’agenda du directeur'], ['the agenda', 'l’ordre du jour'], ['the minutes', 'le compte rendu'], ['a briefing file', 'un dossier préparatoire'], ['to reschedule', 'reprogrammer'], ['a time slot', 'un créneau'], ['a building site', 'un chantier'], ['a building permit', 'un permis de construire'], ['the show apartment', 'l’appartement témoin'], ['travel expenses', 'les frais de déplacement'], ['to put someone through', 'passer quelqu’un (téléphone)'], ['convenient', 'qui convient'], ['jet lag', 'le décalage horaire'], ['currently', 'actuellement'], ['whereas', 'alors que'], ['seafood', 'les fruits de mer']];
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
  { w: ['I’ve', 'lived', 'here', 'since', 'ten', 'years.'], x: 3, fix: 'for', rule: 'for + a duration · since + a starting point.' },
  { w: ['Thank', 'you', 'for', 'all', 'the', 'informations.'], x: 5, fix: 'information.', rule: 'information is uncountable: no -s.' },
  { w: ['It', 'depends', 'of', 'the', 'price', 'of', 'the', 'flight.'], x: 2, fix: 'on', rule: 'depend ON.' },
  { w: ['She', 'said', 'me', 'that', 'the', 'meeting', 'was', 'cancelled.'], x: 1, fix: 'told', rule: 'told + person · said without a person.' },
  { w: ['I', 'suggest', 'to book', 'the', 'hotel', 'early.'], x: 2, fix: 'booking', rule: 'suggest + -ing (or suggest that you book).' },
  { w: ['Would', 'you', 'mind', 'to wait', 'a', 'few', 'minutes?'], x: 3, fix: 'waiting', rule: 'mind + -ing.' },
  { w: ['The', 'meeting', 'has', 'been', 'cancel', 'this', 'morning.'], x: 4, fix: 'cancelled', rule: 'Passive: been + past participle.' },
  { w: ['If', 'I', 'had', 'more', 'time,', 'I', 'will', 'travel', 'more.'], x: 6, fix: 'would', rule: 'If + past → would + verb.' },
  { w: ['Despite', 'it', 'was', 'expensive,', 'we', 'loved', 'the', 'trip.'], x: 0, fix: 'Although', rule: 'although + sentence · despite + noun.' },
  { w: ['We', 'spent', 'a', 'week', 'in', 'California', 'and', 'it', 'is', 'amazing.'], x: 8, fix: 'was', rule: 'The story is in the past: spent… was.' }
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
// 60-second sprint (the first option is always the correct one; options are shuffled on screen)
const SPRINT = [
  { q: 'Let me ___ you through to the sales department.', o: ['put', 'pass', 'give'], r: 'put someone through = passer quelqu’un' },
  { q: 'Could you ___ the line, please?', o: ['hold', 'keep', 'stay'], r: 'hold the line = patienter' },
  { q: 'I’m looking forward to ___ you.', o: ['meeting', 'meet', 'met'], r: 'look forward to + -ing' },
  { q: 'I apologise ___ the delay.', o: ['for', 'of', 'about'], r: 'apologise FOR' },
  { q: 'I’m afraid she’s ___ of the office today.', o: ['out', 'off', 'outside'], r: 'out of the office' },
  { q: 'Is Friday ___ for you?', o: ['convenient', 'convenable', 'comfortable'], r: 'convenient = qui convient' },
  { q: 'Don’t worry, we’ll ___ it out.', o: ['sort', 'fix', 'take'], r: 'sort something out = régler' },
  { q: 'She’ll get ___ to you this afternoon.', o: ['back', 'again', 'return'], r: 'get back to someone' },
  { q: 'Can I ___ a message?', o: ['take', 'make', 'do'], r: 'take a message' },
  { q: 'I’ve been learning English ___ two years.', o: ['for', 'since', 'during'], r: 'for + duration' },
  { q: 'The museum is really ___ a visit.', o: ['worth', 'worthy', 'value'], r: 'be worth + noun / -ing' },
  { q: '___ the rain, we walked across the Golden Gate Bridge.', o: ['Despite', 'Although', 'Even'], r: 'despite + noun' },
  { q: 'Could you ___ me to send the file tomorrow?', o: ['remind', 'remember', 'recall'], r: 'remind someone to do something' },
  { q: 'The hotel is within walking ___ of the office.', o: ['distance', 'way', 'length'], r: 'within walking distance' },
  { q: 'Thank you for the ___.', o: ['information', 'informations', 'an information'], r: 'information: uncountable' },
  { q: 'It depends ___ the weather.', o: ['on', 'of', 'from'], r: 'depend ON' },
  { q: 'I ___ with you completely.', o: ['agree', 'am agree', 'am agreeing'], r: 'agree is a verb' },
  { q: 'If I ___ more time, I would visit Alcatraz.', o: ['had', 'have', 'would have'], r: 'If + past → would' },
  { q: 'The meeting has been ___ until Friday.', o: ['postponed', 'postpone', 'postponing'], r: 'passive: been + participle' },
  { q: 'I’d recommend ___ a table in advance.', o: ['booking', 'to book', 'book'], r: 'recommend + -ing' },
  { q: 'She has made a lot of ___ this year.', o: ['progress', 'progresses', 'a progress'], r: 'make progress (uncountable)' },
  { q: 'Two colleagues don’t eat meat, so please keep it in ___.', o: ['mind', 'head', 'memory'], r: 'keep in mind' },
  { q: 'I managed the director’s ___ for twelve years.', o: ['diary', 'agenda', 'calendar book'], r: 'diary = agenda · agenda = ordre du jour' },
  { q: 'Could you send everyone the ___ before the meeting?', o: ['agenda', 'diary', 'order of the day'], r: 'the agenda = l’ordre du jour' },
  { q: 'I’ll circulate the ___ of the meeting tomorrow.', o: ['minutes', 'report count', 'resume'], r: 'the minutes = le compte rendu' },
  { q: 'The new date ___ with a site visit.', o: ['clashes', 'crashes', 'fights'], r: 'clash with = tomber en même temps' },
  { q: 'He’s fully ___ this week, I’m afraid.', o: ['booked', 'reserved', 'busy'], r: 'fully booked = agenda complet' },
  { q: 'The meeting will be ___ by video.', o: ['held', 'hold', 'holding'], r: 'hold → held (passive)' }
];
let spr = { t: null, left: 60, score: 0, done: 0, order: [], i: 0, live: false };
function stopSprint() { clearInterval(spr.t); spr.live = false; }
function drawSprint() {
  const s = SPRINT[spr.order[spr.i % spr.order.length]];
  const opts = shuffle(s.o.map((_, k) => k));
  $('#sprintQ').textContent = s.q;
  $('#sprintOpts').innerHTML = opts.map(k => `<button type="button" data-so="${k}">${esc(s.o[k])}</button>`).join('');
  $$('#sprintOpts button').forEach(b => b.addEventListener('click', () => {
    if (!spr.live) return;
    const ok = +b.dataset.so === 0; spr.done++; if (ok) spr.score++;
    const f = $('#sprintFb'); f.className = 'feedback-line ' + (ok ? 'good' : 'bad'); f.textContent = ok ? '✓ ' + s.r : `✗ ${s.o[0]} — ${s.r}`;
    $('#sprintScore').textContent = spr.score; spr.i++; drawSprint();
  }));
}
function startSprint() {
  stopSprint(); spr = { t: null, left: 60, score: 0, done: 0, order: shuffle(SPRINT.map((_, i) => i)), i: 0, live: true };
  $('#sprintScore').textContent = 0; $('#sprintTime').textContent = '01:00'; $('#sprintFb').textContent = ''; $('#sprintBox').classList.remove('hidden');
  drawSprint();
  spr.t = setInterval(() => {
    spr.left--; $('#sprintTime').textContent = fmt(spr.left);
    if (spr.left <= 0) {
      stopSprint(); const best = state.sprintBest || 0; if (spr.score > best) state.sprintBest = spr.score; $('#sprintBest').textContent = state.sprintBest || 0; save(); updateAll();
      $('#sprintOpts').innerHTML = ''; $('#sprintQ').textContent = `⏱ Time’s up! ${spr.score} correct out of ${spr.done}.`;
      const f = $('#sprintFb'); f.className = 'feedback-line good'; f.textContent = spr.score > best ? `🎉 New record: ${spr.score}!` : `Your record: ${state.sprintBest}. Try again!`;
    }
  }, 1000);
}
$('#sprintStart').addEventListener('click', startSprint);
$('#sprintBest').textContent = state.sprintBest || 0;

/* =========================================================
   STEP 11 · SCENARIOS · 12 situations: the director’s office + travel
   ========================================================= */
const STUDIO = [
  { id: 'welcome', part: 1, icon: '🛎️', title: 'Welcome an architect from San Francisco', sit: 'Rachel Kim, an architect, arrives from San Francisco for a meeting with your director, Mr Martin. He is running ten minutes late.', sitFr: 'Rachel Kim arrive de San Francisco pour une réunion avec M. Martin, qui a dix minutes de retard.',
    steps: [['Greet', 'Good morning, Ms Kim, and welcome to Horizon Promotion!', 'I’m Valérie, Mr Martin’s assistant.'], ['Small talk', 'How was your flight?', 'You must be tired with the jet lag.'], ['Explain', 'I’m afraid Mr Martin is running ten minutes late.', 'He apologises for the delay.'], ['Practical', 'Could you sign in here, please? Here is your badge.', 'The Wi-Fi code is on this card.'], ['Offer', 'Can I get you a coffee while you wait?', 'Please make yourself at home.']],
    models: { a2: 'Good morning, Ms Kim, and welcome to Horizon Promotion! I’m Valérie, Mr Martin’s assistant. How was your flight? You must be tired with the jet lag. I’m afraid Mr Martin is running ten minutes late. He apologises. Could you sign in here, please? Here is your visitor’s badge, and the Wi-Fi code is on this card. Can I get you a coffee while you wait?',
      b1: 'Good morning, Ms Kim, and welcome to Horizon Promotion! I’m Valérie, Mr Martin’s assistant, and I’ll be looking after you this morning. How was your flight from San Francisco? With the time difference, you must be exhausted. I’m afraid Mr Martin is running about ten minutes late — he asked me to apologise for the delay. In the meantime, could you sign in here? Here’s your badge, and the Wi-Fi code is on this card. Can I get you a coffee or some water? Please make yourself at home.' } },
  { id: 'absent', part: 1, icon: '📞', title: 'A partner wants the director, who is on a site visit', sit: 'Mark Taylor, from the bank, calls for Mr Martin, who is on a building site until 4 p.m. He needs a meeting this week about the Les Terrasses loan.', sitFr: 'Mark Taylor, de la banque, appelle M. Martin, en visite de chantier jusqu’à 16 h. Il veut une réunion cette semaine au sujet du prêt des Terrasses.',
    steps: [['Answer', 'Good morning, Mr Martin’s office, Valérie speaking.', 'How may I help you?'], ['Explain', 'I’m afraid Mr Martin is on a site visit until four.', 'I manage his diary, so I can help you.'], ['Find the need', 'Could you tell me what the meeting is about?', 'How long do you think you’ll need?'], ['Offer a slot', 'He has a free slot on Thursday at ten. Would that suit you?', 'Would you prefer to meet here or by video?'], ['Confirm', 'Let me read that back to you: Thursday at ten, by video.', 'I’ll send you an invitation and he’ll call you back today.']],
    models: { a2: 'Good morning, Mr Martin’s office, Valérie speaking. I’m afraid Mr Martin is on a site visit until four. I manage his diary, so I can help you. Could you tell me what the meeting is about? I see. He has a free slot on Thursday at ten. Would that suit you? Would you prefer to meet here or by video? Perfect: Thursday at ten, by video. I’ll send you an invitation now.',
      b1: 'Good morning, Mr Martin’s office, Valérie speaking. I’m afraid Mr Martin is on a site visit until four, but I manage his diary, so I can certainly find you a time slot. Could you tell me briefly what the meeting is about, and how long you think you’ll need? I see — the Les Terrasses loan. He’s quite busy this week, but he has a free slot on Thursday at ten. Would that suit you, and would you prefer to meet here or by video? Let me read that back to you: Thursday at ten, by video, one hour. I’ll send you an invitation right away, and I’ll ask him to call you back this afternoon.' } },
  { id: 'smalltalk', part: 1, icon: '☕', title: 'Small talk with an American client', sit: 'During a coffee break, Daniel Reyes asks you what to do in your town this weekend, and where to eat.', sitFr: 'Pendant une pause, Daniel Reyes vous demande quoi faire ce week-end dans votre ville et où manger.',
    steps: [['React', 'Oh, that’s a great question!', 'It depends on what you like.'], ['Suggest', 'If you like walking, I’d recommend the coastal path.', 'The old town is worth a visit.'], ['Food', 'For dinner, I’d suggest a seafood restaurant by the harbour.', 'I don’t eat meat, so I always go there for the fish.'], ['Share', 'By the way, I’m dreaming of visiting San Francisco.', 'What would you recommend there?'], ['Close', 'Enjoy your weekend!', 'Let me know how it goes.']],
    models: { a2: 'Oh, that’s a great question! It depends on what you like. If you like walking, I’d recommend the coastal path. The old town is also worth a visit. For dinner, I suggest a seafood restaurant near the harbour. I don’t eat meat, so I always go there for the fish. By the way, I’d love to visit San Francisco. What would you recommend there?',
      b1: 'That’s a great question — it really depends on what you enjoy. If the weather is nice, I’d definitely recommend the coastal path; the views are stunning. The old town is also worth a visit, especially on Saturday morning when there’s a market. For dinner, I’d suggest a little seafood restaurant by the harbour. I don’t eat meat, so I’ve tried all their fish dishes, and they’re delicious! By the way, I’ve been dreaming of visiting San Francisco for years. What would you recommend for a first visit?' } },
  { id: 'hotelsf', part: 1, icon: '🏨', title: 'Your trip: a problem with your hotel room', sit: 'You are in San Francisco! Your room is next to the lift and very noisy, and you booked a room with a view of the bay.', sitFr: 'Vous êtes à San Francisco ! Votre chambre est à côté de l’ascenseur, très bruyante, et vous aviez réservé une vue sur la baie.',
    steps: [['Open politely', 'Hi, I’m sorry to bother you.', 'I’m in room 512.'], ['Explain', 'The room is right next to the lift, so it’s very noisy.', 'I booked a room with a view of the bay, but it looks onto the car park.'], ['Proof', 'Here is my booking confirmation.', 'I booked it three months ago.'], ['Ask', 'Would it be possible to change rooms?', 'Do you know if a quieter room is available?'], ['Accept', 'That would be perfect, thank you so much.', 'What time can I move?']],
    models: { a2: 'Hi, I’m sorry to bother you. I’m in room 512. The room is next to the lift, so it’s very noisy. Also, I booked a room with a view of the bay, but it looks onto the car park. Here is my booking confirmation. Would it be possible to change rooms, please? That would be perfect. Thank you so much.',
      b1: 'Hi, I’m sorry to bother you. I’m staying in room 512, and I’m afraid there’s a problem. The room is right next to the lift, so it’s really noisy, and I hardly slept last night. Also, I had booked a room with a view of the bay — here’s my confirmation — but mine looks onto the car park. Would it be possible to move to another room? Do you know if a quieter one with a bay view is available? That would be wonderful, thank you. What time could I move my luggage?' } },
  { id: 'report', part: 2, icon: '🗒️', title: 'Report a voicemail to a colleague', sit: 'You listened to Daniel Reyes’s voicemail. You tell Sophie about it face to face.', sitFr: 'Vous avez écouté le message de Daniel Reyes. Vous le résumez à Sophie de vive voix.',
    steps: [['Who', 'Daniel Reyes called last night.', 'It’s about their visit next month.'], ['How many & when', 'He said that there would be four of them.', 'They’re arriving on Monday the 9th and leaving on Thursday the 12th.'], ['Request', 'He asked us to book a hotel near the office, with breakfast.', 'Their budget is 140 euros a night.'], ['Detail', 'He also told me that two colleagues don’t eat meat.', 'We need a vegetarian option for Tuesday’s dinner.'], ['Action', 'Could you book Hôtel du Port?', 'He’d rather be contacted by email.']],
    models: { a2: 'Sophie, Daniel Reyes called last night about their visit. He said that there would be four people. They’re arriving on Monday the 9th and leaving on Thursday the 12th. He asked us to book a hotel near the office, with breakfast, for less than 140 euros a night. He also told me that two colleagues don’t eat meat. Could you book Hôtel du Port and reply by email?',
      b1: 'Sophie, Daniel Reyes left a voicemail last night about the Golden Gate visit. He said there would be four of them, arriving on Monday the 9th and leaving on Thursday the 12th, so three nights. He asked us to find a hotel within walking distance, breakfast included, for under 140 euros a night — Hôtel du Port seems perfect at 129. He also reminded me that two of his colleagues don’t eat meat, so we’ll need a vegetarian option for Tuesday’s dinner. Could you book it and send him a confirmation by email?' } },
  { id: 'confirm', part: 2, icon: '✉️', title: 'Confirm a meeting by email', sit: 'After a phone call, you confirm Ms Hayes’s meeting with Mr Martin: Thursday 14 May, 3 p.m., room 204.', sitFr: 'Après un appel, vous confirmez par écrit le rendez-vous de Mme Hayes avec M. Martin : jeudi 14 mai, 15 h, salle 204.',
    steps: [['Open', 'Dear Ms Hayes,', 'Thank you for your call this morning.'], ['Confirm', 'I’m pleased to confirm your meeting with Mr Martin on Thursday 14 May at 3 p.m.', 'It will take place in room 204.'], ['Practical', 'Please sign in at reception when you arrive.', 'There is a public car park opposite the building.'], ['Ask', 'Could you let me know if anyone else will be attending?', 'Please tell me if you have any dietary requirements.'], ['Close', 'I look forward to welcoming you.', 'Best regards, Valérie']],
    models: { a2: 'Dear Ms Hayes, thank you for your call this morning. I am pleased to confirm your meeting with Mr Martin on Thursday 14 May at 3 p.m., in room 204. Please sign in at reception when you arrive. There is a public car park opposite the building. Could you let me know if anyone else will come with you? I look forward to welcoming you. Best regards, Valérie',
      b1: 'Dear Ms Hayes, thank you for your call this morning. I’m pleased to confirm your meeting with Mr Martin on Thursday 14 May at 3 p.m.; it will take place in room 204, on the second floor. When you arrive, please sign in at reception, where you’ll be given a visitor’s badge. If you come by car, there’s a public car park just opposite the building. Could you let me know whether anyone else will be attending, so that I can prepare the badges in advance? I look forward to welcoming you. Best regards, Valérie' } },
  { id: 'directions', part: 3, icon: '🧭', title: 'Explain the way and the rules to a visitor', sit: 'A visitor must go to room 104 (first floor, temporary reception). Badges are compulsory and the lift is out of order.', sitFr: 'Un visiteur doit aller en salle 104 (1er étage, accueil provisoire). Badge obligatoire et ascenseur en panne.',
    steps: [['Start', 'Let me explain how to get there.', 'It’s very easy.'], ['Way', 'Go through the double doors and take the stairs on your right.', 'Room 104 is the second door on the left.'], ['Problem', 'I’m afraid the lift is out of order today.', 'It’s being repaired this morning.'], ['Rule', 'You must wear your badge at all times.', 'You aren’t allowed to go to the second floor without a colleague.'], ['Check', 'Is that clear?', 'If you get lost, just call reception on extension 9.']],
    models: { a2: 'Let me explain how to get there. Go through the double doors and take the stairs on your right. Room 104 is the second door on the left. I’m sorry, the lift is out of order today. You must wear your badge at all times, and you aren’t allowed to go to the second floor alone. If you get lost, call reception on extension 9.',
      b1: 'Let me explain how to get there — it’s very easy. Go through the double doors behind me and take the stairs on your right; room 104 is the second door on the left. I’m afraid the lift is out of order today, as it’s being repaired this morning. Please make sure you wear your badge at all times, and bear in mind that visitors aren’t allowed on the second floor unless they’re with a colleague. If you get lost, just call reception on extension 9 and I’ll come and find you.' } },
  { id: 'change', part: 3, icon: '🔄', title: 'Pass on a change of plan to your team', sit: 'The Golden Gate visit has been moved from Tuesday to Wednesday because of a flight change. The dinner is moved too.', sitFr: 'La visite de Golden Gate est déplacée de mardi à mercredi à cause d’un changement de vol. Le dîner aussi.',
    steps: [['Source', 'I’ve just had an email from Daniel Reyes.', 'There’s a change of plan.'], ['Change', 'The meeting has been moved from Tuesday to Wednesday.', 'Their flight has been changed.'], ['Actions', 'First, could you update the calendar?', 'Then, the restaurant needs to be told.'], ['Detail', 'The vegetarian option must still be included.', 'Everything else stays the same.'], ['Check', 'Is that clear for everyone?', 'Sophie, could you call the restaurant today?']],
    models: { a2: 'I’ve just had an email from Daniel Reyes. Their flight has been changed, so the meeting has been moved from Tuesday to Wednesday. First, please update the calendar. Then, we need to call the restaurant to move the dinner. The vegetarian option must still be included. Everything else stays the same. Is that clear for everyone?',
      b1: 'I’ve just had an email from Daniel Reyes: their flight has been changed, so the meeting has been moved from Tuesday to Wednesday at the same time. That means a few things need to be done today. First, could everyone update their calendar? Then the restaurant needs to be told, because the team dinner will be on Wednesday evening instead — and the vegetarian option must still be included. Apart from that, everything stays the same. Is that clear? Sophie, would you mind calling the restaurant this afternoon?' } },
  { id: 'trip', part: 3, icon: '✈️', title: 'Brief your director on his San Francisco trip', sit: 'Mr Martin is going to a conference in San Francisco. You explain his travel file: flight, shuttle, hotel, meetings and two tips.', sitFr: 'M. Martin part à une conférence à San Francisco. Vous lui présentez son dossier de voyage : vol, navette, hôtel, rendez-vous et deux conseils.',
    steps: [['Start', 'Here is your travel file for San Francisco.', 'Everything is in this folder and on your phone.'], ['Flight & shuttle', 'Your flight lands at 1:40 p.m. on Sunday the 3rd.', 'The hotel shuttle will be waiting for you at arrivals.'], ['Hotel & meetings', 'You’re staying at the Bay View Hotel for four nights.', 'Your first meeting is on Monday at nine, within walking distance.'], ['Tips', 'There’s a nine-hour time difference, so try to sleep on the plane.', 'Take a warm jacket: it can be cold and windy, even in May.'], ['Close', 'If there’s a problem, call me at any time.', 'Have a great trip!']],
    models: { a2: 'Here is your travel file for San Francisco. Your flight lands at 1:40 p.m. on Sunday the 3rd. The hotel shuttle will wait for you at arrivals. You are staying at the Bay View Hotel for four nights, and breakfast is included. Your first meeting is on Monday at nine, and it is near the hotel. There is a nine-hour time difference, so try to sleep on the plane. And take a warm jacket. If there is a problem, call me. Have a great trip!',
      b1: 'Here’s your travel file for San Francisco — everything is in this folder and on your phone. Your flight lands at 1:40 p.m. on Sunday the 3rd, and the hotel shuttle will be waiting for you at arrivals, so you won’t need a taxi. You’re staying at the Bay View Hotel for four nights, breakfast included, and I’ve asked for a quiet room. Your first meeting is on Monday at nine, within walking distance of the hotel. Two tips: with the nine-hour time difference, try to sleep on the plane, and take a warm jacket, because it can be surprisingly cold and windy, even in May. If anything goes wrong, call me at any time. Have a great trip!' } },
  { id: 'briefing', part: 4, icon: '🗂️', title: 'Present a briefing file to your director', sit: 'Before a meeting with the bank, you summarise the Les Terrasses file: 48 apartments, 31 sold (65%), works 2 weeks late because of the rain, delivery planned for June.', sitFr: 'Avant un rendez-vous à la banque, vous résumez le dossier des Terrasses : 48 logements, 31 vendus (65 %), travaux en retard de 2 semaines à cause de la pluie, livraison prévue en juin.',
    steps: [['Topic', 'Here’s a quick summary of the Les Terrasses file.', 'You’ll find all the details in the folder.'], ['Key figures', 'Thirty-one apartments out of forty-eight have been sold.', 'That’s sixty-five per cent.'], ['Problem', 'However, the works are two weeks late because of the rain.', 'Delivery is still planned for June.'], ['Recommendation', 'I’d suggest mentioning the delay at the start of the meeting.', 'The bank will appreciate it if you’re transparent.'], ['Close', 'I’ve put the latest figures on page two.', 'Do you need anything else before the meeting?']],
    models: { a2: 'Here is a quick summary of the Les Terrasses file. Thirty-one apartments out of forty-eight have been sold. That’s sixty-five per cent. However, the works are two weeks late because of the rain. Delivery is still planned for June. I suggest mentioning the delay at the start of the meeting. The latest figures are on page two. Do you need anything else?',
      b1: 'Here’s a quick summary of the Les Terrasses file before your meeting with the bank. Sales are going well: thirty-one apartments out of forty-eight have already been sold, which is sixty-five per cent. However, the works are two weeks behind schedule because of the rain, although delivery is still planned for June. I’d suggest mentioning the delay at the very start of the meeting, because the bank will appreciate it if you’re transparent. I’ve put the latest figures and the updated schedule on page two. Do you need anything else before you go?' } },
  { id: 'tool', part: 4, icon: '💬', title: 'Give your opinion: a shared online diary', sit: 'Mr Martin wonders whether the whole team should see and book his diary online, instead of asking you.', sitFr: 'M. Martin se demande si toute l’équipe devrait voir et réserver son agenda en ligne, au lieu de passer par vous.',
    steps: [['Position', 'In my view, a shared diary is a good idea, with some limits.', 'I’m in favour of it, but not for everything.'], ['Advantages', 'People could see your free slots immediately.', 'It would save time for everyone.'], ['However', 'However, some meetings need to be prepared.', 'If everyone could book, your diary would be fully booked.'], ['Solution', 'I suggest that the team can see the diary, but only I can book.', 'We could keep two slots a week for internal meetings.'], ['Conclude', 'All things considered, I think it’s worth trying.', 'We could review it after three months.']],
    models: { a2: 'In my opinion, a shared online diary is a good idea. People could see your free slots, and it would save time. However, some meetings need to be prepared, and if everyone can book, your diary will be full. I suggest that the team can see your diary, but only I can book meetings. I think it’s worth trying for three months.',
      b1: 'In my view, a shared online diary could be very useful, provided that we set some limits. The team would see your free slots immediately, which would save everyone a lot of time. However, if everyone could book directly, your diary would quickly be fully booked, and some meetings really need a briefing file beforehand. I’d therefore suggest that the team can see your diary, whereas only I can book or move meetings. We could also keep two time slots a week for internal meetings. All things considered, I think it’s worth trying, and we could review it after three months.' } },
  { id: 'sfny', part: 4, icon: '🌉', title: 'Convince your friends: San Francisco or New York?', sit: 'Your friends hesitate between New York and San Francisco for a 10-day trip. You argue for San Francisco.', sitFr: 'Vos amis hésitent entre New York et San Francisco pour 10 jours. Vous défendez San Francisco.',
    steps: [['Position', 'If I were you, I’d choose San Francisco.', 'It’s the trip I’ve been dreaming of.'], ['Arguments', 'You can visit the city and the coast in the same trip.', 'The food is amazing, especially the seafood.'], ['Compare', 'New York is exciting, whereas San Francisco is more relaxed.', 'It’s smaller, so you can walk everywhere.'], ['However', 'Despite the long flight, it’s worth it.', 'Hotels are expensive, so book early.'], ['Conclude', 'All things considered, San Francisco is the best choice.', 'And I’d love to come with you!']],
    models: { a2: 'If I were you, I would choose San Francisco. You can visit the city and the coast in the same trip. The food is amazing, especially the seafood. New York is exciting, whereas San Francisco is more relaxed, and you can walk almost everywhere. The flight is long, but it’s worth it. Hotels are expensive, so book early. I think San Francisco is the best choice!',
      b1: 'If I were you, I’d definitely choose San Francisco — it’s the trip I’ve been dreaming of for years! In ten days, you could explore the city, cycle across the Golden Gate Bridge and then drive down the coast to Monterey. The food is incredible, especially the seafood, which is perfect for me since I don’t eat meat. New York is exciting, whereas San Francisco feels more relaxed, and it’s small enough to discover on foot. Despite the long flight, it’s really worth it — just book your hotel early, because prices go up quickly. All things considered, San Francisco wins!' } }
];
function renderStudio() {
  const i = state.studioIdx = Math.max(0, Math.min(STUDIO.length - 1, state.studioIdx || 0)), s = STUDIO[i], lvl = state.studioLvl === 'b1' ? 'b1' : 'a2';
  $('#studioSel').value = i;
  $('#studioCard').innerHTML = `<div class="studio-head"><div class="studio-ic">${s.icon}</div><div><p class="mini-label">SCENARIO ${i + 1} OF ${STUDIO.length} · PART ${s.part} · ${esc(PART_NAMES[s.part - 1].toUpperCase())}</p><h3>${esc(s.title)}</h3><p>${esc(s.sit)}</p><p class="fr">${esc(s.sitFr)}</p></div></div>
    <ol class="studio-steps">${s.steps.map((st, k) => `<li><span class="st-n">${k + 1}</span><div><b>${esc(st[0])}</b>${st.slice(1).map(ph => `<button type="button" class="st-phrase" data-say="${esc(ph)}">▶ ${esc(ph)}</button>`).join('')}</div></li>`).join('')}</ol>
    <div class="model-box studio-model"><div class="model-head"><div><p class="mini-label">MODEL ANSWER</p><h3>Listen, then say it in your own words</h3></div><div class="level-switch" id="studioLevels"><button type="button" data-sl="a2" class="${lvl === 'a2' ? 'active' : ''}">B1+</button><button type="button" data-sl="b1" class="${lvl === 'b1' ? 'active' : ''}">B2</button></div></div>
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
/* B1+ → B2 descriptors (same format as the fiche pédagogique) */
const SKILLS = ['1- Préparation au test', 'B2 Parler - Prendre part à une conversation : Interagir avec aisance et spontanéité sur des sujets personnels ou professionnels.', 'B2 Comprendre - Écouter : Comprendre l’essentiel et les détails de messages et d’échanges sur des sujets familiers ou professionnels.', 'B2 Comprendre - Lire : Comprendre des documents professionnels et en extraire les informations utiles.', 'B2 Écrire - Rédiger un message clair et détaillé qui transmet des informations et un point de vue.', 'B2 Parler - S’exprimer oralement en continu : Présenter et défendre un point de vue avec des arguments.'];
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
const ROUTE = [['job', '💼', 'My job title', 'Executive assistant'], ['setup', '🖥️', 'The opening screens', 'Level, job, company'], ['card', '🗂️', 'My answer card', 'Check and print'], ['intro', '🗣️', 'Present myself', '15, 30, 60 seconds'], ['tour', '🔎', 'The test screen', '8 zones + method'], ['part1', '👋', 'Part 1 · Welcome', 'Accueil et interaction'], ['part2', '📝', 'Part 2 · Write down', 'Recueil et transcription'], ['part3', '📢', 'Part 3 · Pass on', 'Recueil et transmission'], ['part4', '💡', 'Part 4 · Argue', 'Recueil et exploitation'], ['clinic', '🎲', 'My rules & games', 'B2 traps + 3 games'], ['studio', '🎭', 'Scenarios', '12 office & travel role-plays'], ['simulation', '⏱️', 'Full simulation', '8 new tasks'], ['report', '🏁', 'My report', 'Results & opinion']];
function updateAll() {
  if (!runners.sim) return;
  const c = collect();
  const done = [!!P().role && P().role !== 'tech', c.screens === SCREENS.length, !missing() && READY.every((_, i) => state.ready[i]), state.introSaid && Object.values(state.follow).filter(Boolean).length >= 3, c.tour === TOUR.length && state.methodOk, ...c.parts.map(x => x.r.finished), Object.values(state.hunt.tried).filter(x => x === 'solved').length >= HUNT.length || state.mem.wins > 0 || (state.sprintBest || 0) >= 10, c.studio >= 6, c.sim.finished, state.stars > 0];
  const firstOpen = done.indexOf(false);
  $('#routeGrid').innerHTML = ROUTE.map((r, i) => `<a href="#${r[0]}" class="${done[i] ? 'done' : i === firstOpen ? 'next' : ''}"><span>${done[i] ? '✓' : i + 1}</span><strong>${r[1]} ${r[2]}</strong><small>${r[3]}</small></a>`).join('');
  const nx = ROUTE[firstOpen < 0 ? ROUTE.length - 1 : firstOpen]; $('#continueBtn').href = '#' + nx[0]; $('#continueBtn').textContent = done.some(Boolean) ? `Continue: ${nx[2]} →` : 'Start with step 1 →';
  const pct = Math.round(done.filter(Boolean).length / done.length * 100);
  $('#routeBar').style.width = pct + '%'; $('#progressPill').textContent = pct + '% complete';
  c.parts.forEach((x, i) => { const s = $('#sec-part' + (i + 1)); $('#pill-p' + (i + 1)).textContent = x.pct + '% · task ' + Math.min(x.r.done + (x.r.finished ? 0 : 1), x.r.total) + '/' + x.r.total; $('.g-score', s).textContent = `${x.g} / ${x.gt} correct`; $('.o-score', s).textContent = `${x.o} / ${x.ot} correct`; });
  $('#simPill').textContent = c.sim.finished ? `${c.sim.ok}/${c.sim.obj} objective · ${c.sim.oral}/${c.sim.oralTotal} oral` : c.sim.done ? `In progress · ${c.sim.done}/${c.sim.total}` : 'Not started';
  $('#gamesPill').textContent = `Error hunter ${c.hunt}/${HUNT.length} · Memory wins ${state.mem.wins} · Sprint record ${state.sprintBest || 0}`;
  $('#reportGrid').innerHTML = c.parts.map((x, i) => `<article><span>Part ${i + 1} · ${esc(PART_NAMES[i])}</span><strong>${x.r.ok}/${x.r.obj}</strong><small>exam tasks · grammar ${x.g}/${x.gt} · order ${x.o}/${x.ot}</small></article>`).join('') +
    `<article><span>Full simulation</span><strong>${c.sim.ok}/${c.sim.obj}</strong><small>objective · oral ${c.sim.oral}/${c.sim.oralTotal} · ${c.sim.mode === 'exam' ? 'exam conditions' : 'guided'}</small></article><article><span>Scenario studio</span><strong>${c.studio}/${STUDIO.length}</strong><small>scenarios practised aloud</small></article><article><span>Error hunter</span><strong>${c.hunt}/${HUNT.length}</strong><small>first-try corrections</small></article><article><span>Memory match</span><strong>${state.mem.best ?? '—'}</strong><small>best number of moves</small></article><article><span>60-second sprint</span><strong>${state.sprintBest || 0}</strong><small>best score</small></article><article><span>Learner rating</span><strong>${state.stars ? '★'.repeat(state.stars) : '—'}</strong><small>${esc(state.helped || 'satisfaction')}</small></article>`;
}
function reportLines() {
  const c = collect(), p = P();
  return ['SPEAKEASYTISHA · VALÉRIE · LILATE IA · MY EXAM PREPARATION', 'Independent training — not an official LILATE result.', '',
    'MA FICHE RÉPONSE', ...cardRows().map(([l, v]) => `${l} : ${v || '—'}`), `Opening screens: ${c.screens}/${SCREENS.length} · Follow-up questions answered aloud: ${Object.values(state.follow).filter(Boolean).length}/${FOLLOW.length}`, '',
    ...c.parts.map((x, i) => `Part ${i + 1} – ${PART_NAMES[i]}: exam tasks ${x.r.ok}/${x.r.obj} (${x.r.done}/${x.r.total} done) · grammar ${x.g}/${x.gt} · word order ${x.o}/${x.ot}`),
    `Scenario studio: ${c.studio}/${STUDIO.length} scenarios practised aloud`,
    `Full simulation (${c.sim.mode === 'exam' ? 'exam conditions' : 'guided'}): ${c.sim.ok}/${c.sim.obj} objective · oral ${c.sim.oral}/${c.sim.oralTotal} · ${c.sim.finished ? 'completed' : `${c.sim.done}/${c.sim.total} tasks`}`,
    `Error hunter: ${c.hunt}/${HUNT.length} first try · Memory best: ${state.mem.best ?? '—'} moves · Sprint record: ${state.sprintBest || 0}`, '',
    'ÉVALUATION', `Compétences: ${state.evalSkills.map(i => SKILLS[i]).join(' | ')}`, `Modalités: ${state.evalModes.map(i => MODES[i]).join(', ')}`, `Niveau d’acquisition: ${state.evalLevel}`, `Observations: ${state.evalNotes || '—'}`, '',
    'LEARNER FEEDBACK', `Rating: ${state.stars || '—'}/5 · Helped most: ${state.helped || '—'}`, `Comment: ${state.comment || '—'}`, '', `Lesson: ${state.evalUrl}`, `Generated: ${new Date().toLocaleString()}`];
}
function trackLine() {
  const contenu = `LILATE IA – préparation personnalisée (profil assistante de direction – promotion immobilière, objectif B2) : 1. Intitulé de poste 2. Écrans d’ouverture 3. Fiche réponse 4. Présentation 5. Écran du test et méthode 6. Accueil et interaction 7. Recueil et transcription 8. Recueil et transmission 9. Recueil et exploitation 10. Grammaire et jeux 11. Scénarios 12. Simulation complète`;
  return [new Date().toLocaleDateString('fr-FR'), state.evalSkills.map(i => SKILLS[i]).join(', '), state.evalUrl, contenu, state.evalModes.map(i => MODES[i]).join(', '), state.evalLevel, state.evalNotes || ''].map(v => String(v).replace(/[\t\n]/g, ' ')).join('\t');
}
function download(text, name, type) { const blob = new Blob([text], { type }); const url = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 600); }
$('#dlTxt').addEventListener('click', () => { download(reportLines().join('\n'), 'Valerie-LILATE-My-Exam-Report.txt', 'text/plain;charset=utf-8'); $('#reportMsg').textContent = 'TXT report downloaded.'; });
$('#dlHtml').addEventListener('click', () => {
  const lines = reportLines();
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Valérie · LILATE IA · Report</title><style>body{font-family:Arial,sans-serif;background:#f5f7fb;color:#14201c;margin:0;padding:32px}.w{max-width:860px;margin:auto}.h{background:#0f3a4f;color:#fff;border-radius:20px;padding:26px}.h span{color:#ffb27a}section{background:#fff;border:1px solid #d9e0ec;border-radius:16px;padding:18px;margin-top:14px}p{margin:6px 0}</style></head><body><div class="w"><div class="h"><small>SPEAKEASYTISHA · LILATE IA</small><h1>Valérie · <span>My exam preparation</span></h1><p>Independent training report — not an official LILATE or CEFR result.</p></div><section>${lines.slice(3).map(l => l ? `<p>${esc(l)}</p>` : '<br>').join('')}</section></div></body></html>`;
  download(html, 'Valerie-LILATE-My-Exam-Report.html', 'text/html;charset=utf-8'); $('#reportMsg').textContent = 'Readable report downloaded — open it in any browser.';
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
