(() => {
  'use strict';

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const norm = (s) => String(s || '').toLowerCase().replace(/[’']/g, "'").replace(/[.,!?]/g, '').replace(/\s+/g, ' ').trim();

  let voiceLang = 'en-GB';

  const vocab = {
    'Self-presentation': [
      ['my name', 'mon nom', 'My name is Sabine.'],
      ['I live in…', 'j’habite à…', 'I live in France.'],
      ['I work as…', 'je travaille comme…', 'I work as a wedding planner.'],
      ['client', 'client', 'I speak English with clients.'],
      ['supplier', 'prestataire / fournisseur', 'I contact suppliers by email.'],
      ['venue', 'lieu / salle', 'The venue is near the station.']
    ],
    'Verbs': [
      ['live', 'habiter', 'I live in a small town.'],
      ['work', 'travailler', 'She works as a planner.'],
      ['organise', 'organiser', 'We organise weddings.'],
      ['contact', 'contacter', 'I contact hotels by email.'],
      ['book', 'réserver', 'I book rooms and restaurants.'],
      ['plan', 'prévoir / planifier', 'I plan a surprise trip.']
    ],
    'Prepositions': [
      ['in', 'dans / en', 'I live in France.'],
      ['on', 'le / sur', 'The lesson is on Monday.'],
      ['at', 'à', 'The train leaves at 7:30.'],
      ['near', 'près de', 'The hotel is near the station.'],
      ['from', 'de / depuis', 'We go from the hotel to the restaurant.'],
      ['to', 'à / vers', 'We walk to the beach.']
    ],
    'Adjectives & adverbs': [
      ['calm', 'calme', 'Nantucket is calm.'],
      ['calmer', 'plus calme', 'Nantucket is calmer than Key West.'],
      ['easy', 'facile', 'Boston is easy to visit.'],
      ['easily', 'facilement', 'You can move around easily.'],
      ['more colourful', 'plus coloré', 'Key West is more colourful than Nantucket.'],
      ['the most beautiful', 'le plus beau / la plus belle', 'Charleston is one of the most beautiful places.']
    ],
    'Time, seasons, dates': [
      ['Monday', 'lundi', 'We arrive on Monday.'],
      ['July', 'juillet', 'We travel in July.'],
      ['spring', 'printemps', 'Spring is a beautiful season.'],
      ['on 18 July', 'le 18 juillet', 'We arrive on 18 July.'],
      ['at 7:30 p.m.', 'à 19h30', 'Dinner is at 7:30 p.m.'],
      ['for two nights', 'pour deux nuits', 'We stay for two nights.']
    ],
    'Email phrases': [
      ['Hello,', 'Bonjour,', 'Hello, I would like to book a room.'],
      ['I would like to…', 'Je voudrais…', 'I would like to ask for information.'],
      ['Could you please…?', 'Pourriez-vous… ?', 'Could you please confirm the breakfast?'],
      ['Thank you very much.', 'Merci beaucoup.', 'Thank you very much for your help.'],
      ['Best regards,', 'Cordialement,', 'Best regards,\nSabine'],
      ['under the name', 'au nom de', 'The booking is under the name Sabine.']
    ]
  };

  const sections = {
    verbs: [
      {type:'fill', prompt:'1. I ____ in France.', answer:['live'], explanation:'Use the base verb with I: I live.'},
      {type:'fill', prompt:'2. She ____ as a wedding planner.', answer:['works'], explanation:'Add -s with she: she works.'},
      {type:'fill', prompt:'3. Do you ____ English with clients?', answer:['use','speak'], explanation:'After do, use the base form: use / speak.'},
      {type:'fill', prompt:'4. He does not ____ in Paris.', answer:['live','work'], explanation:'After does not, use the base form.'},
      {type:'mcq', prompt:'5. Choose the best sentence.', options:['She organise weddings.','She organises weddings.','She organising weddings.'], correct:1, explanation:'With she, add -s: organises.'},
      {type:'mcq', prompt:'6. Choose the best self-presentation.', options:['I live in France and I work as a wedding planner.','I lives in France and I work as wedding planner.','I am live in France.'], correct:0, explanation:'This is the correct simple present sentence.'}
    ],
    articles: [
      {type:'mcq', prompt:'1. I would like to book ____ hotel near the station.', options:['a','an','the'], correct:0, explanation:'hotel starts with a consonant sound: a hotel.'},
      {type:'mcq', prompt:'2. Could you send me ____ email?', options:['a','an','the'], correct:1, explanation:'email starts with a vowel sound: an email.'},
      {type:'mcq', prompt:'3. ____ hotel near the beach looks perfect.', options:['A','An','The'], correct:2, explanation:'Use the for a specific hotel.'},
      {type:'mcq', prompt:'4. ____ breakfast is included.', options:['A','The','—'], correct:2, explanation:'No article for breakfast in general here.'},
      {type:'mcq', prompt:'5. We need ____ taxi to the station.', options:['a','an','the'], correct:0, explanation:'One taxi in general: a taxi.'},
      {type:'mcq', prompt:'6. ____ restaurant you recommended was excellent.', options:['A','An','The'], correct:2, explanation:'Specific restaurant = the.'}
    ],
    prepositions: [
      {type:'fill', prompt:'1. I live ____ France.', answer:['in'], explanation:'Use in with countries.'},
      {type:'fill', prompt:'2. The lesson is ____ Monday.', answer:['on'], explanation:'Use on with days.'},
      {type:'fill', prompt:'3. Dinner is ____ 7:30 p.m.', answer:['at'], explanation:'Use at with exact times.'},
      {type:'fill', prompt:'4. The hotel is ____ the station.', answer:['near'], explanation:'near = close to.'},
      {type:'fill', prompt:'5. We are going ____ the restaurant.', answer:['to'], explanation:'go to + place'},
      {type:'fill', prompt:'6. We walk ____ the hotel ____ the beach.', answer:['from to','from the hotel to'], explanation:'Use from…to… for movement.'}
    ],
    adjectives: [
      {type:'mcq', prompt:'1. Choose the comparative of hot.', options:['hoter','hotter','more hot'], correct:1, explanation:'hot → hotter'},
      {type:'mcq', prompt:'2. Choose the comparative of easy.', options:['easyer','easier','more easy'], correct:1, explanation:'easy → easier'},
      {type:'mcq', prompt:'3. Choose the best sentence.', options:['Key West is colourfuller than Nantucket.','Key West is more colourful than Nantucket.','Key West is colorful than Nantucket.'], correct:1, explanation:'Use more colourful.'},
      {type:'mcq', prompt:'4. Choose the adverb.', options:['easy','beautiful','easily'], correct:2, explanation:'easily is an adverb.'},
      {type:'fill', prompt:'5. Nantucket is ____ than Key West. (calm)', answer:['calmer'], explanation:'calm → calmer'},
      {type:'fill', prompt:'6. Charleston is the ____ beautiful place. (most / more)', answer:['most'], explanation:'Use the most + adjective for the superlative.'},
      {type:'mcq', prompt:'7. Choose the correct sentence.', options:['She speaks clear.','She speaks clearly.','She clearly is speak.'], correct:1, explanation:'Use the adverb clearly with speaks.'},
      {type:'mcq', prompt:'8. Choose the best sentence.', options:['Boston is easier to visit than New York.','Boston is easyer to visit than New York.','Boston is more easy to visit than New York.'], correct:0, explanation:'easy → easier'}
    ],
    time: [
      {type:'mcq', prompt:'1. Choose the correct phrase.', options:['in Monday','on Monday','at Monday'], correct:1, explanation:'Use on Monday.'},
      {type:'mcq', prompt:'2. Choose the correct phrase.', options:['on July','in July','at July'], correct:1, explanation:'Use in July.'},
      {type:'mcq', prompt:'3. Choose the correct phrase.', options:['at 7:30 p.m.','on 7:30 p.m.','in 7:30 p.m.'], correct:0, explanation:'Use at with exact times.'},
      {type:'mcq', prompt:'4. Which is a season?', options:['Tuesday','spring','October'], correct:1, explanation:'spring is a season.'},
      {type:'fill', prompt:'5. We arrive ____ Friday, 18 July, ____ 6:00 p.m.', answer:['on at'], explanation:'on + day/date, at + time'},
      {type:'fill', prompt:'6. We stay ____ two nights.', answer:['for'], explanation:'Use for + duration.'}
    ],
    emails: [
      {type:'mcq', prompt:'1. Best email opening?', options:['Hey hotel!','Hello,','Goodbye,'], correct:1, explanation:'Hello, is a polite opening.'},
      {type:'mcq', prompt:'2. Best polite request?', options:['Send me information.','Could you please tell me if breakfast is included?','I want breakfast now.'], correct:1, explanation:'This is polite and clear.'},
      {type:'mcq', prompt:'3. Best email closing?', options:['Best regards,','See ya!','Nothing'], correct:0, explanation:'Best regards, is appropriate.'},
      {type:'mcq', prompt:'4. Read: “The hotel is five minutes from the station.” What is correct?', options:['The hotel is far from the station.','The hotel is near the station.','The hotel is in the station.'], correct:1, explanation:'Five minutes from the station = near.'},
      {type:'fill', prompt:'5. Complete: I would like to ____ a double room.', answer:['book'], explanation:'book a room'},
      {type:'fill', prompt:'6. Complete: Could you please tell me if breakfast is ____?', answer:['included'], explanation:'breakfast is included'},
      {type:'mcq', prompt:'7. Read: “Your booking is under the name Sabine.” What does it mean?', options:['The booking is cancelled.','The booking uses the name Sabine.','Breakfast is extra.'], correct:1, explanation:'under the name = with that name.'},
      {type:'mcq', prompt:'8. Best subject line?', options:['Room enquiry','Hotel thing','Hello'], correct:0, explanation:'Room enquiry is clear and professional.'}
    ]
  };

  const builders = {
    introBuilder: {
      words:['and','I','planner','I','wedding','Saint-Gilles-Croix-de-Vie','work','as','a','live','in'],
      answer:'I live in Saint-Gilles-Croix-de-Vie and I work as a wedding planner'
    },
    compareBuilder: {
      words:['Key','than','Nantucket','more','West','is','colourful'],
      answer:'Key West is more colourful than Nantucket'
    },
    emailBuilder: {
      words:['a','would','for','book','Hello','to','I','double','room','nights','two','like'],
      answer:'Hello I would like to book a double room for two nights'
    }
  };

  function renderVocab() {
    const select = $('#vocabSelect');
    select.innerHTML = '';
    Object.keys(vocab).forEach((cat, idx) => {
      const opt = document.createElement('option');
      opt.value = cat; opt.textContent = cat; if (idx === 0) opt.selected = true; select.appendChild(opt);
    });
    const draw = () => {
      const list = $('#vocabList');
      list.innerHTML = '';
      vocab[select.value].forEach(([en, fr, ex]) => {
        const card = document.createElement('article');
        card.className = 'vocab-card';
        card.innerHTML = `<h4>${en}</h4><span class="fr">${fr}</span><p><em>${ex}</em></p>`;
        list.appendChild(card);
      });
    };
    select.addEventListener('change', draw);
    draw();
  }

  function makeExerciseItem(sectionKey, item, idx) {
    const wrap = document.createElement('div');
    wrap.className = 'exercise-item';
    wrap.dataset.type = item.type;
    wrap.dataset.index = idx;
    wrap.innerHTML = `<p>${item.prompt}</p>`;

    if (item.type === 'mcq') {
      const options = document.createElement('div');
      options.className = 'options';
      item.options.forEach((opt, i) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'choice-btn';
        btn.textContent = opt;
        btn.dataset.value = i;
        options.appendChild(btn);
      });
      wrap.appendChild(options);
    } else if (sectionKey === 'time' && idx === 4) {
      wrap.innerHTML += `<div class="input-row"><input data-answer="${item.answer[0]}" placeholder="Example: on at" /></div>`;
    } else if (sectionKey === 'prepositions' && idx === 5) {
      wrap.innerHTML += `<div class="input-row"><input data-answer="${item.answer[0]}" placeholder="Example: from the hotel to" /></div>`;
    } else {
      wrap.innerHTML += `<div class="input-row"><input data-answer="${item.answer[0]}" placeholder="Your answer" /></div>`;
    }
    const fb = document.createElement('div');
    fb.className = 'question-feedback';
    wrap.appendChild(fb);
    return wrap;
  }

  function renderSections() {
    const map = {
      verbs:'#verbsSection', articles:'#articlesSection', prepositions:'#prepositionsSection',
      adjectives:'#adjectivesSection', time:'#timeSection', emails:'#emailsSection'
    };
    Object.entries(map).forEach(([key, selector]) => {
      const root = $(selector); root.innerHTML = '';
      sections[key].forEach((item, idx) => root.appendChild(makeExerciseItem(key, item, idx)));
    });
  }

  function checkSection(key) {
    const map = {
      verbs:'#verbsSection', articles:'#articlesSection', prepositions:'#prepositionsSection',
      adjectives:'#adjectivesSection', time:'#timeSection', emails:'#emailsSection'
    };
    const feedbackMap = {
      verbs:'#verbsFeedback', articles:'#articlesFeedback', prepositions:'#prepositionsFeedback',
      adjectives:'#adjectivesFeedback', time:'#timeFeedback', emails:'#emailsFeedback'
    };
    const items = $$('.exercise-item', $(map[key]));
    let score = 0;
    items.forEach((el, idx) => {
      const q = sections[key][idx];
      const qfb = $('.question-feedback', el);
      let ok = false;
      if (q.type === 'mcq') {
        const chosen = $('.choice-btn.correct, .choice-btn.wrong', el) || null;
        const clicked = $$('.choice-btn', el).find(b => b.dataset.selected === '1');
        const selected = clicked ? Number(clicked.dataset.value) : -1;
        $$('.choice-btn', el).forEach(btn => {
          btn.classList.remove('correct','wrong');
          if (Number(btn.dataset.value) === q.correct) btn.classList.add(selected === q.correct ? 'correct' : '');
          if (selected !== q.correct && Number(btn.dataset.value) === selected) btn.classList.add('wrong');
        });
        ok = selected === q.correct;
      } else {
        const input = $('input', el);
        const answer = norm(input.value);
        ok = q.answer.some(a => answer === norm(a));
      }
      if (ok) {
        score++;
        qfb.className = 'question-feedback good';
        qfb.textContent = '✓ Correct.';
      } else {
        qfb.className = 'question-feedback bad';
        qfb.textContent = `✗ ${q.explanation}`;
      }
    });
    const fb = $(feedbackMap[key]);
    fb.className = `feedback ${score === items.length ? 'good' : 'bad'}`;
    fb.textContent = `${score}/${items.length} correct.`;
  }

  function resetSection(key) {
    const map = {
      verbs:'#verbsSection', articles:'#articlesSection', prepositions:'#prepositionsSection',
      adjectives:'#adjectivesSection', time:'#timeSection', emails:'#emailsSection'
    };
    const feedbackMap = {
      verbs:'#verbsFeedback', articles:'#articlesFeedback', prepositions:'#prepositionsFeedback',
      adjectives:'#adjectivesFeedback', time:'#timeFeedback', emails:'#emailsFeedback'
    };
    $$('.exercise-item', $(map[key])).forEach(el => {
      $$('.choice-btn', el).forEach(btn => {
        btn.classList.remove('correct','wrong');
        delete btn.dataset.selected;
      });
      const input = $('input', el);
      if (input) input.value = '';
      const qfb = $('.question-feedback', el);
      qfb.className = 'question-feedback';
      qfb.textContent = '';
    });
    $(feedbackMap[key]).className = 'feedback';
    $(feedbackMap[key]).textContent = '';
  }

  function wireMcqClicks() {
    $$('.choice-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const parent = btn.parentElement;
        if (!parent) return;
        $$('.choice-btn', parent).forEach(b => delete b.dataset.selected);
        btn.dataset.selected = '1';
      });
    });
  }

  function initBuilders() {
    $$('.builder').forEach(root => {
      const cfg = builders[root.dataset.builder];
      if (!cfg) return;
      root.innerHTML = `
        <div class="builder-instruction">Tap the words in the order you want. Tap a word again to move it back.</div>
        <div class="word-bank"></div>
        <div class="answer-zone"><span class="builder-placeholder">Your sentence appears here.</span></div>
        <div class="actions-row">
          <button type="button" class="primary builder-check">Check</button>
          <button type="button" class="secondary builder-reset">Clear</button>
          <button type="button" class="mini-btn builder-listen">🔊 Listen</button>
        </div>
        <div class="builder-status"></div>`;
      const bank = $('.word-bank', root);
      const zone = $('.answer-zone', root);
      const status = $('.builder-status', root);

      const makeChip = (word) => {
        const chip = document.createElement('button');
        chip.type = 'button';
        chip.className = 'word-chip';
        chip.textContent = word;
        chip.addEventListener('click', () => {
          if (chip.parentElement === bank) {
            $('.builder-placeholder', zone)?.remove();
            zone.appendChild(chip);
          } else {
            bank.appendChild(chip);
            if (!$('.word-chip', zone)) zone.innerHTML = '<span class="builder-placeholder">Your sentence appears here.</span>';
          }
          status.textContent = '';
          status.className = 'builder-status';
        });
        return chip;
      };
      cfg.words.forEach(w => bank.appendChild(makeChip(w)));
      $('.builder-check', root).addEventListener('click', () => {
        const built = $$('.word-chip', zone).map(x => x.textContent).join(' ');
        if (norm(built) === norm(cfg.answer)) {
          status.className = 'builder-status good';
          status.textContent = '✓ Correct.';
        } else {
          status.className = 'builder-status bad';
          status.textContent = `✗ Model: “${cfg.answer}.”`;
        }
      });
      $('.builder-reset', root).addEventListener('click', () => {
        $$('.word-chip', zone).forEach(ch => bank.appendChild(ch));
        zone.innerHTML = '<span class="builder-placeholder">Your sentence appears here.</span>';
        status.textContent = '';
        status.className = 'builder-status';
      });
      $('.builder-listen', root).addEventListener('click', () => speak(cfg.answer));
    });
  }

  function populateDateSelectors() {
    const days = ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
    const months = ['January','February','March','April','May','June','July','August','September','October','November','December'];
    const times = ['9:00 a.m.','10:30 a.m.','12:00 p.m.','2:15 p.m.','4:45 p.m.','7:30 p.m.'];
    days.forEach(x => $('#daySelect').append(new Option(x, x)));
    months.forEach(x => $('#monthSelect').append(new Option(x, x)));
    for (let i = 1; i <= 31; i++) $('#dateSelect').append(new Option(String(i), String(i)));
    times.forEach(x => $('#timeSelect').append(new Option(x, x)));
    $('#daySelect').value = 'Friday';
    $('#monthSelect').value = 'July';
    $('#dateSelect').value = '18';
    $('#timeSelect').value = '7:30 p.m.';
  }

  function buildDateLine() {
    return `We arrive on ${$('#daySelect').value}, ${$('#dateSelect').value} ${$('#monthSelect').value}, at ${$('#timeSelect').value}.`;
  }

  function speak(text) {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utt = new SpeechSynthesisUtterance(text);
    utt.lang = voiceLang;
    utt.rate = 0.92;
    const voices = speechSynthesis.getVoices() || [];
    const voice = voices.find(v => v.lang === voiceLang) || voices.find(v => v.lang.startsWith('en'));
    if (voice) utt.voice = voice;
    speechSynthesis.speak(utt);
  }

  function initToggles() {
    $('#frToggle').addEventListener('click', () => {
      document.body.classList.toggle('fr-off');
      $('#frToggle').textContent = document.body.classList.contains('fr-off') ? '🇫🇷 French help: OFF' : '🇫🇷 French help: ON';
    });
    $('#ukVoice').addEventListener('click', () => { voiceLang = 'en-GB'; speak('Welcome to your guided CLOE mock exam.'); });
    $('#usVoice').addEventListener('click', () => { voiceLang = 'en-US'; speak('Welcome to your guided CLOE mock exam.'); });
    $('#printBtn').addEventListener('click', () => window.print());
    $$('.hint-toggle').forEach(btn => btn.addEventListener('click', () => $('#' + btn.dataset.target)?.classList.toggle('hidden')));
    $$('.reveal-btn').forEach(btn => btn.addEventListener('click', () => $('#' + btn.dataset.target)?.classList.toggle('hidden')));
    $$('.speak-model').forEach(btn => btn.addEventListener('click', () => speak(btn.dataset.speech)));
  }

  function initSectionButtons() {
    $$('.check-section').forEach(btn => btn.addEventListener('click', () => checkSection(btn.dataset.section)));
    $$('.reset-section').forEach(btn => btn.addEventListener('click', () => resetSection(btn.dataset.section)));
  }

  function initDateBuilder() {
    $('#buildDateLine').addEventListener('click', () => $('#dateLineResult').textContent = buildDateLine());
    $('#speakDateLine').addEventListener('click', () => speak(buildDateLine()));
  }

  function init() {
    renderVocab();
    renderSections();
    wireMcqClicks();
    initBuilders();
    populateDateSelectors();
    initToggles();
    initSectionButtons();
    initDateBuilder();
  }

  init();
})();
