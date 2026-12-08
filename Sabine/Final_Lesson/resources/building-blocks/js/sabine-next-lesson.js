(() => {
  'use strict';

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const body = document.body;

  const vocabItems = [
    { cat: 'people', icon: '👰', en: 'client', fr: 'cliente', ex: 'The client wants a romantic reception room.' },
    { cat: 'people', icon: '🌸', en: 'florist', fr: 'fleuriste', ex: 'I called the florist about the centrepieces.' },
    { cat: 'people', icon: '🍽️', en: 'caterer', fr: 'traiteur', ex: 'The caterer confirmed the final menu.' },
    { cat: 'people', icon: '🏛️', en: 'venue manager', fr: 'responsable du lieu', ex: 'The venue manager showed me the ballroom.' },
    { cat: 'places', icon: '🏰', en: 'venue', fr: 'lieu', ex: 'The venue is available on Saturday.' },
    { cat: 'places', icon: '💃', en: 'ballroom', fr: 'salle de bal / grande salle élégante', ex: 'The dinner will take place in the ballroom.' },
    { cat: 'places', icon: '🚪', en: 'reception area', fr: 'zone d’accueil', ex: 'Guests can wait in the reception area.' },
    { cat: 'places', icon: '🥂', en: 'reception hall', fr: 'grande salle de réception', ex: 'The speeches will begin in the reception hall.' },
    { cat: 'actions', icon: '📅', en: 'schedule', fr: 'planning / planifier', ex: 'I schedule the client meeting on Tuesday.' },
    { cat: 'actions', icon: '📞', en: 'contact', fr: 'contacter', ex: 'I contact the suppliers every week.' },
    { cat: 'actions', icon: '✅', en: 'confirm', fr: 'confirmer', ex: 'I confirm the guest count before the meeting.' },
    { cat: 'actions', icon: '📝', en: 'update', fr: 'mettre à jour', ex: 'I updated the timeline after the call.' },
    { cat: 'actions', icon: '📎', en: 'attach', fr: 'joindre', ex: 'I have attached the latest document.' },
    { cat: 'documents', icon: '📄', en: 'timeline', fr: 'planning détaillé', ex: 'The timeline is ready for the client.' },
    { cat: 'documents', icon: '📋', en: 'guest list', fr: 'liste des invités', ex: 'I checked the guest list this morning.' },
    { cat: 'documents', icon: '🪑', en: 'seating plan', fr: 'plan de table', ex: 'The seating plan is almost finished.' },
    { cat: 'documents', icon: '📧', en: 'follow-up email', fr: 'e-mail de suivi', ex: 'I have already sent the follow-up email.' },
    { cat: 'communication', icon: '🙏', en: 'Could you please…?', fr: 'Pourriez-vous… ?', ex: 'Could you please confirm the final room capacity?' },
    { cat: 'communication', icon: '😊', en: 'Thank you for your time.', fr: 'Merci pour votre temps.', ex: 'Thank you for your time today.' },
    { cat: 'communication', icon: '🔜', en: 'next step', fr: 'prochaine étape', ex: 'The next step is the venue visit.' }
  ];

  const quizData = {
    anchors: [
      { prompt: 'Usually I ___ client meetings.', options: ['present simple', 'present continuous', 'past simple', 'present perfect'], answer: 'present simple', why: 'Usually = habit / routine.' },
      { prompt: 'Right now I ___ the supplier list.', options: ['present simple', 'present continuous', 'past simple', 'be going to'], answer: 'present continuous', why: 'Right now = action in progress.' },
      { prompt: 'Last week I ___ a salon in Paris.', options: ['present simple', 'past simple', 'present perfect', 'be going to'], answer: 'past simple', why: 'Last week = finished past action.' },
      { prompt: 'Tomorrow I ___ the florist.', options: ['present simple', 'present continuous', 'be going to', 'past simple'], answer: 'be going to', why: 'Tomorrow = planned next step.' },
      { prompt: 'I have already sent the email.', options: ['present simple', 'past simple', 'be going to', 'present perfect'], answer: 'present perfect', why: 'Already + result now = present perfect.' }
    ],
    ps: [
      { prompt: 'Choose the best form: I ___ weddings every month.', options: ['organise', 'am organising', 'organised'], answer: 'organise', why: 'Routine = present simple.' },
      { prompt: 'Choose the best form: Do you ___ supplier calls on Mondays?', options: ['organise', 'organised', 'organising'], answer: 'organise', why: 'After Do, use the base verb.' },
      { prompt: 'Choose the best form: She ___ the welcome desk every week.', options: ['checks', 'is checking', 'checked'], answer: 'checks', why: 'Every week = present simple.' }
    ],
    pc: [
      { prompt: 'Choose the best form: I ___ the venue right now.', options: ['check', 'am checking', 'checked'], answer: 'am checking', why: 'Right now = present continuous.' },
      { prompt: 'Choose the best form: They ___ the reception room today.', options: ['are preparing', 'prepare', 'prepared'], answer: 'are preparing', why: 'Today / in progress = present continuous.' },
      { prompt: 'Choose the best form: Are you ___ the final menu?', options: ['confirm', 'confirmed', 'confirming'], answer: 'confirming', why: 'After Are you, use verb + ing.' }
    ],
    past: [
      { prompt: 'Choose the best form: Last week I ___ a salon in Paris.', options: ['organise', 'organised', 'have organised'], answer: 'organised', why: 'Last week = past simple.' },
      { prompt: 'Choose the best form: Did you ___ new contacts?', options: ['meet', 'met', 'meeting'], answer: 'meet', why: 'After Did, use the base verb.' },
      { prompt: 'Choose the best form: We ___ the timeline yesterday.', options: ['updated', 'update', 'have updated'], answer: 'updated', why: 'Yesterday = past simple.' }
    ],
    pp: [
      { prompt: 'Choose the best form: I have already ___ the follow-up email.', options: ['send', 'sent', 'sending'], answer: 'sent', why: 'Have + past participle.' },
      { prompt: 'Choose the best form: She has just ___ the supplier.', options: ['call', 'called', 'calling'], answer: 'called', why: 'Has + past participle.' },
      { prompt: 'Choose the best meaning: I have prepared the timeline.', options: ['The timeline is ready now.', 'The timeline will be ready next week.', 'The timeline was ready every week.'], answer: 'The timeline is ready now.', why: 'Present perfect often shows a result now.' }
    ]
  };

  const fluencyColumns = {
    open: [
      { en: 'Usually, I', fr: 'D’habitude, je' },
      { en: 'Right now, I am', fr: 'En ce moment, je suis en train de' },
      { en: 'Last week, I', fr: 'La semaine dernière, j’ai' },
      { en: 'Today, I have already', fr: 'Aujourd’hui, j’ai déjà' }
    ],
    verb: [
      { en: 'organise', fr: 'organiser' },
      { en: 'prepare', fr: 'préparer' },
      { en: 'contacted', fr: 'contacté' },
      { en: 'sent', fr: 'envoyé' }
    ],
    detail: [
      { en: 'the client meeting', fr: 'le rendez-vous client' },
      { en: 'the supplier list', fr: 'la liste des prestataires' },
      { en: 'the venue timeline', fr: 'le planning du lieu' },
      { en: 'the follow-up email', fr: 'l’e-mail de suivi' }
    ],
    connector: [
      { en: 'First,', fr: 'D’abord,' },
      { en: 'Then,', fr: 'Ensuite,' },
      { en: 'After that,', fr: 'Après cela,' },
      { en: 'Finally,', fr: 'Enfin,' }
    ]
  };

  const scenarios = [
    {
      label: 'Venue visit confirmation',
      phone: 'Hello, this is Sabine calling. I am calling to confirm tomorrow’s venue visit at 3 p.m. Could you please confirm the meeting point?',
      meeting: 'Hello, thank you for meeting with me today. I would like to review the reception hall, the timing, and the guest flow.',
      email: 'Dear Madam,\nThank you for your time today. I have attached the updated timeline. Could you please confirm the final room capacity by Friday?\nBest regards,\nSabine'
    },
    {
      label: 'Supplier follow-up after the Paris salon',
      phone: 'Hello, this is Sabine calling. We met last week at the salon in Paris. I would like to follow up about your services and availability.',
      meeting: 'Thank you for coming today. Last week, I discovered your company at the salon in Paris, and I would like to discuss possible collaboration.',
      email: 'Dear Sir,\nIt was a pleasure to meet you last week at the salon in Paris. I have already reviewed your brochure, and I would like to discuss your packages.\nKind regards,\nSabine'
    },
    {
      label: 'Client update before the wedding',
      phone: 'Hello, this is Sabine calling. I am calling to confirm the final guest count and the updated seating plan.',
      meeting: 'Thank you for coming. Today, I would like to confirm the guest count, the seating plan, and the next step for the florist.',
      email: 'Dear Madam,\nThank you for your message. I have updated the seating plan and I am going to send the final version tomorrow.\nBest regards,\nSabine'
    }
  ];

  const selectedFluency = { open: null, verb: null, detail: null, connector: null };

  function setStatus(message) {
    const box = $('#statusBox');
    if (!box) return;
    box.hidden = false;
    box.textContent = message;
  }

  function hideStatus() {
    const box = $('#statusBox');
    if (!box) return;
    box.hidden = true;
    box.textContent = '';
  }

  function safeListen(text) {
    if (!('speechSynthesis' in window)) {
      setStatus('Text-to-speech is not available in this browser.');
      return;
    }
    hideStatus();
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = body.dataset.accent === 'US' ? 'en-US' : 'en-GB';
    utterance.rate = 0.95;
    window.speechSynthesis.speak(utterance);
  }

  function renderVocabulary(filter = 'all') {
    const grid = $('#vocabGrid');
    if (!grid) return;
    grid.innerHTML = '';
    vocabItems
      .filter(item => filter === 'all' || item.cat === filter)
      .forEach(item => {
        const card = document.createElement('article');
        card.className = 'snp-vocab';
        card.innerHTML = `
          <div class="snp-vocab__term"><span>${item.icon}</span><span>${item.en}</span></div>
          <div class="snp-vocab__details">
            <p class="snp-fr" data-fr><strong>FR:</strong> ${item.fr}</p>
            <p><strong>Example:</strong> ${item.ex}</p>
          </div>
        `;
        grid.appendChild(card);
      });
    refreshFr();
  }

  function buildQuiz(containerId, items) {
    const container = $(`#${containerId}`);
    if (!container) return;
    container.innerHTML = '';
    items.forEach((item, index) => {
      const row = document.createElement('div');
      row.className = 'snp-quizrow';
      row.innerHTML = `
        <label for="${containerId}-${index}">${index + 1}. ${item.prompt}</label>
        <select id="${containerId}-${index}">
          <option value="">Choose…</option>
          ${item.options.map(option => `<option value="${option}">${option}</option>`).join('')}
        </select>
      `;
      container.appendChild(row);
    });
  }

  function checkQuiz(containerId, items, feedbackId) {
    const feedback = $(`#${feedbackId}`);
    if (!feedback) return;
    feedback.innerHTML = '';
    let score = 0;
    items.forEach((item, index) => {
      const select = $(`#${containerId}-${index}`);
      const answer = select ? select.value : '';
      const p = document.createElement('p');
      if (answer === item.answer) {
        score += 1;
        p.className = 'snp-ok';
        p.textContent = `✔ ${item.why}`;
      } else {
        p.className = 'snp-bad';
        p.textContent = `✘ Correct answer: ${item.answer}. ${item.why}`;
      }
      feedback.appendChild(p);
    });
    const summary = document.createElement('p');
    summary.innerHTML = `<strong>${score}/${items.length} correct.</strong>`;
    feedback.prepend(summary);
  }

  function renderFluencyColumn(containerId, items, key) {
    const container = $(`#${containerId}`);
    if (!container) return;
    container.innerHTML = '';
    items.forEach(item => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'snp-chip';
      btn.textContent = item.en;
      btn.addEventListener('click', () => {
        selectedFluency[key] = item;
        $$('.snp-chip', container).forEach(chip => chip.classList.remove('active'));
        btn.classList.add('active');
        renderFluencyOutput();
      });
      container.appendChild(btn);
    });
  }

  function renderFluencyOutput() {
    const out = $('#fluencyOutput');
    const fr = $('#fluencyFr');
    if (!out || !fr) return;
    if (!selectedFluency.open || !selectedFluency.verb || !selectedFluency.detail || !selectedFluency.connector) {
      out.textContent = 'Choose one chip in each column.';
      fr.textContent = 'Choisis un bloc dans chaque colonne.';
      return;
    }
    out.textContent = `${selectedFluency.connector.en} ${selectedFluency.open.en} ${selectedFluency.verb.en} ${selectedFluency.detail.en}.`;
    fr.textContent = `${selectedFluency.connector.fr} ${selectedFluency.open.fr} ${selectedFluency.verb.fr} ${selectedFluency.detail.fr}.`;
  }

  function renderScenario(index) {
    const scenario = scenarios[index] || scenarios[0];
    $('#phoneText').innerHTML = `<p>${scenario.phone}</p>`;
    $('#meetingText').innerHTML = `<p>${scenario.meeting}</p>`;
    $('#emailText').innerHTML = `<p>${scenario.email.replace(/\n/g, '<br>')}</p>`;
  }

  function refreshFr() {
    const on = body.classList.contains('fr-on');
    $$('[data-fr]').forEach(node => node.classList.toggle('hidden', !on));
  }

  function toggleAnswer(event) {
    const targetId = event.currentTarget.dataset.target;
    const panel = targetId ? $(`#${targetId}`) : null;
    if (!panel) return;
    const isHidden = panel.hidden;
    panel.hidden = !isHidden;
    event.currentTarget.textContent = isHidden ? 'Hide model answer' : 'Show model answer';
  }

  function init() {
    try {
      renderVocabulary();
      buildQuiz('anchorQuiz', quizData.anchors);
      buildQuiz('psQuiz', quizData.ps);
      buildQuiz('pcQuiz', quizData.pc);
      buildQuiz('pastQuiz', quizData.past);
      buildQuiz('ppQuiz', quizData.pp);

      renderFluencyColumn('colOpen', fluencyColumns.open, 'open');
      renderFluencyColumn('colVerb', fluencyColumns.verb, 'verb');
      renderFluencyColumn('colDetail', fluencyColumns.detail, 'detail');
      renderFluencyColumn('colConnector', fluencyColumns.connector, 'connector');
      renderFluencyOutput();

      const scenarioSelect = $('#scenarioSelect');
      scenarios.forEach((scenario, index) => {
        const option = document.createElement('option');
        option.value = String(index);
        option.textContent = scenario.label;
        scenarioSelect.appendChild(option);
      });
      scenarioSelect.addEventListener('change', () => renderScenario(Number(scenarioSelect.value)));
      renderScenario(0);

      $('#vocabFilter').addEventListener('change', event => renderVocabulary(event.target.value));
      $('#checkAnchors').addEventListener('click', () => checkQuiz('anchorQuiz', quizData.anchors, 'anchorFeedback'));
      $('#checkPs').addEventListener('click', () => checkQuiz('psQuiz', quizData.ps, 'psFeedback'));
      $('#checkPc').addEventListener('click', () => checkQuiz('pcQuiz', quizData.pc, 'pcFeedback'));
      $('#checkPast').addEventListener('click', () => checkQuiz('pastQuiz', quizData.past, 'pastFeedback'));
      $('#checkPp').addEventListener('click', () => checkQuiz('ppQuiz', quizData.pp, 'ppFeedback'));

      $('#frToggle').addEventListener('click', () => {
        body.classList.toggle('fr-on');
        refreshFr();
        $('#frToggle').textContent = body.classList.contains('fr-on') ? 'FR help: ON' : 'FR help: OFF';
      });

      $('#accentToggle').addEventListener('click', () => {
        body.dataset.accent = body.dataset.accent === 'US' ? 'UK' : 'US';
        $('#accentToggle').textContent = `Voice: ${body.dataset.accent}`;
      });

      $('#printBtn').addEventListener('click', () => window.print());
      $('#resetBtn').addEventListener('click', () => window.location.reload());
      $$('.snp-listen').forEach(btn => btn.addEventListener('click', () => safeListen(btn.dataset.listen || btn.closest('.snp-card')?.innerText || '')));
      $$('.toggle-answer').forEach(btn => btn.addEventListener('click', toggleAnswer));

      refreshFr();
      hideStatus();
    } catch (error) {
      console.error(error);
      setStatus('A page element did not load correctly. Please refresh the page.');
    }
  }

  document.addEventListener('DOMContentLoaded', init);
})();
