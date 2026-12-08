/* SpeakEasy Tisha · Sabine · Lesson 20 · The Grand Finale */
(() => {
'use strict';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const on = (s, ev, fn) => { const n = $(s); if (n) n.addEventListener(ev, fn); };
const el = (tag, cls, html) => { const n = document.createElement(tag); if (cls) n.className = cls; if (html !== undefined) n.innerHTML = html; return n; };
const shuffle = a => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
const norm = s => String(s).toLowerCase().replace(/[’‘`]/g, "'").replace(/[.!?,]/g, '').replace(/\s+/g, ' ').trim();
const store = {
  get(k) { try { return localStorage.getItem('sabine-finale-v2:' + k); } catch { return null; } },
  set(k, v) { try { localStorage.setItem('sabine-finale-v2:' + k, v); return true; } catch { return false; } },
  del(k) { try { localStorage.removeItem('sabine-finale-v2:' + k); } catch {} }
};

/* ---------- AUDIO (English voice only, never autoplay) ---------- */
function pickVoice(lang) {
  const voices = window.speechSynthesis.getVoices();
  const l = lang.toLowerCase();
  return voices.find(v => v.lang.toLowerCase().replace('_', '-') === l)
      || voices.find(v => v.lang.toLowerCase().startsWith(l.slice(0, 2)) && v.lang.toLowerCase().includes(l.slice(3)))
      || voices.find(v => v.lang.toLowerCase().startsWith('en'));
}
function speak(text) {
  if (!('speechSynthesis' in window)) { alert('Audio is unavailable in this browser. You can read the text instead.'); return; }
  try {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = $('#accent').value; u.rate = .82;
    const v = pickVoice(u.lang); if (v) u.voice = v;
    window.speechSynthesis.speak(u);
  } catch (e) { alert('Audio is unavailable. Please read the text.'); }
}
if ('speechSynthesis' in window) window.speechSynthesis.onvoiceschanged = () => {};
document.addEventListener('click', e => { const b = e.target.closest('[data-say]'); if (b) speak(b.dataset.say); });
const listenBtn = (text, label = '▶ Listen') => { const b = el('button', 'small listen', label); b.type = 'button'; b.dataset.say = text; return b; };

on('#frToggle', 'click', () => { const s = document.body.classList.toggle('show-fr'); $('#frToggle').textContent = '🇫🇷 French help: ' + (s ? 'on' : 'off'); $('#frToggle').setAttribute('aria-pressed', String(s)); });
on('#stopAudio', 'click', () => { if ('speechSynthesis' in window) window.speechSynthesis.cancel(); });
on('#printPage', 'click', () => window.print());

/* ---------- CONFETTI ---------- */
function confetti(n = 90) {
  const root = $('#confetti'); root.replaceChildren();
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const bits = ['#d0ab69', '#e9c9a0', '#9cbeb0', '#e7a9a0', '#f8e9bb', '#f3c6cf'];
  for (let i = 0; i < n; i++) {
    const p = el('i', 'confetti-piece');
    p.style.left = Math.random() * 100 + '%'; p.style.background = bits[i % bits.length];
    p.style.animationDelay = Math.random() * .6 + 's'; p.style.setProperty('--drift', (Math.random() * 160 - 80) + 'px');
    root.append(p);
  }
  setTimeout(() => root.replaceChildren(), 4200);
}
on('#celebrate', 'click', () => confetti()); on('#celebrate2', 'click', () => confetti());

/* ---------- STARS / TROPHY WALL ---------- */
const games = [];
function registerGame(g) { games.push(g); }
function getStars(id) { return Number(store.get('stars:' + id) || 0); }
function setStars(id, n) { if (n > getStars(id)) store.set('stars:' + id, String(n)); drawTrophies(); }
function drawTrophies() {
  const grid = $('#trophyGrid'); if (!grid) return;
  grid.replaceChildren();
  let total = 0;
  games.forEach(g => {
    const s = getStars(g.id); total += s;
    const a = el('a', 'trophy' + (s ? ' won' : ''), `<span class="t-icon">${g.icon}</span><b>${g.title}</b><span class="t-stars">${'★'.repeat(s)}${'☆'.repeat(3 - s)}</span>`);
    a.href = '#' + g.id; grid.append(a);
  });
  const max = games.length * 3;
  $('#starTotal').textContent = total; $('#starMax').textContent = max; $('#heroStars').textContent = total;
  $('#starBar').style.width = (max ? total / max * 100 : 0) + '%';
  const msg = total === 0 ? 'Start a game to collect your first star!' : total < max / 3 ? 'A beautiful start — keep playing!' : total < max * 2 / 3 ? 'Wonderful! Your trophy wall is filling up.' : total < max ? 'Amazing work, Sabine! Almost every star!' : '🏆 Every star! You are a verb champion!';
  $('#starMsg').textContent = msg;
  $$('.game').forEach(g => { const s = getStars(g.id); const b = $('.badge-stars', g); if (b) b.textContent = '★'.repeat(s) + '☆'.repeat(3 - s); });
}
on('#resetStars', 'click', () => { if (!confirm('Reset all your stars on this browser?')) return; games.forEach(g => store.del('stars:' + g.id)); drawTrophies(); });
const starsFor = (score, total) => total === 0 ? 1 : score / total >= .9 ? 3 : score / total >= .6 ? 2 : 1;

/* ---------- GAME SHELL ---------- */
function shell(parent, g) {
  registerGame(g);
  const card = el('article', 'game panel'); card.id = g.id;
  card.innerHTML = `
    <header class="game-head">
      <span class="g-icon">${g.icon}</span>
      <div><span class="kicker">${g.kicker}</span><h3>${g.title}</h3></div>
      <span class="badge-stars" aria-label="Stars">☆☆☆</span>
    </header>
    <div class="rule"><div class="rule-label">💡 Quick rule</div>${g.rule}<p class="fr">${g.ruleFR}</p></div>
    <p class="how">🎮 ${g.how} <span class="fr">${g.howFR}</span></p>`;
  const body = el('div', 'game-body'); card.append(body);
  parent.append(card);
  return body;
}
function endScreen(body, g, score, total, replay, extra = '') {
  const stars = starsFor(score, total); setStars(g.id, stars);
  const praise = stars === 3 ? ['Fantastic!', 'Magnifique !'] : stars === 2 ? ['Great job!', 'Très bien joué !'] : ['Well done — you finished!', 'Bravo, vous avez terminé !'];
  body.innerHTML = `<div class="end"><div class="end-stars">${'★'.repeat(stars)}<span>${'☆'.repeat(3 - stars)}</span></div>
    <h4>${praise[0]}</h4><p class="fr">${praise[1]}</p>
    <p>${total ? `First-try answers: <b>${score} / ${total}</b>` : ''}</p>${extra}</div>`;
  const b = el('button', 'primary', '↻ Play again'); b.addEventListener('click', replay);
  const a = el('div', 'actions center'); a.append(b); $('.end', body).append(a);
  if (stars === 3) confetti(50);
}

/* ---------- ENGINE 1: CHOICE ROUNDS (bouquet) ---------- */
function choiceGame(parent, g) {
  const body = shell(parent, g);
  function start() {
    const items = shuffle(g.items); let i = 0, score = 0, firstTry = true;
    function show() {
      if (i >= items.length) return endScreen(body, g, score, items.length, start);
      const it = items[i]; firstTry = true;
      body.innerHTML = '';
      const prog = el('div', 'bouquet', items.map((_, k) => `<span class="${k < i ? 'done' : k === i ? 'now' : ''}">${k < i ? g.token || '🌸' : '·'}</span>`).join(''));
      body.append(prog);
      const q = el('div', 'q-card');
      q.innerHTML = `${it.icon ? `<span class="q-icon">${it.icon}</span>` : ''}<p class="q-text">${it.q.replace('___', '<span class="blank">___</span>')}</p>${it.fr ? `<p class="fr">${it.fr}</p>` : ''}`;
      body.append(q);
      const opts = el('div', 'opts');
      shuffle(it.opts).forEach(o => {
        const b = el('button', 'opt', o); b.type = 'button';
        b.addEventListener('click', () => {
          if (b.disabled) return;
          if (o === it.a) {
            b.classList.add('good'); $$('.opt', opts).forEach(x => x.disabled = true);
            if (firstTry) score++;
            const full = it.q.replace('___', it.a);
            $('.blank', q).textContent = it.a; $('.blank', q).classList.add('filled');
            fb.className = 'feedback good'; fb.textContent = shuffle(['✓ Yes! Perfect.', '✓ Exactly right!', '✓ Beautiful!', '✓ Bravo!'])[0] + (it.why ? ' ' + it.why : '');
            nav.replaceChildren(listenBtn(full.replace(/<[^>]+>/g, '')), nextBtn);
          } else {
            firstTry = false; b.classList.add('bad'); b.disabled = true;
            fb.className = 'feedback bad'; fb.textContent = 'Not this one — try again! 💪 ' + (it.hint || '');
          }
        });
        opts.append(b);
      });
      body.append(opts);
      const fb = el('p', 'feedback'); fb.setAttribute('aria-live', 'polite'); body.append(fb);
      const nav = el('div', 'actions');
      const hint = el('button', '', '💡 Hint'); hint.addEventListener('click', () => { fb.className = 'feedback'; fb.textContent = it.hint || g.defaultHint; });
      const nextBtn = el('button', 'primary', i === items.length - 1 ? 'Finish ✦' : 'Next →'); nextBtn.addEventListener('click', () => { i++; show(); });
      nav.append(hint); body.append(nav);
    }
    show();
  }
  start();
}

/* ---------- ENGINE 2: SENTENCE BUILDER ---------- */
function builderGame(parent, g) {
  const body = shell(parent, g);
  function start() {
    const items = shuffle(g.items); let i = 0, score = 0;
    function show() {
      if (i >= items.length) return endScreen(body, g, score, items.length, start);
      const it = items[i]; let firstTry = true;
      let bank = shuffle(it.parts.map((p, k) => ({ p, k })));
      if (bank.every((c, k) => c.k === k)) bank.reverse();
      let ans = [];
      body.innerHTML = `<div class="bouquet">${items.map((_, k) => `<span class="${k < i ? 'done' : k === i ? 'now' : ''}">${k < i ? '❓' : '·'}</span>`).join('')}</div>
        <div class="q-card"><span class="q-icon">${it.icon}</span><p class="fr show-always">🇫🇷 ${it.fr}</p></div>
        <div class="word-bank"></div><div class="answer-zone" aria-label="Your question"></div>
        <p class="feedback" aria-live="polite"></p><div class="actions"></div>`;
      const wb = $('.word-bank', body), az = $('.answer-zone', body), fb = $('.feedback', body), nav = $('.actions', body);
      function draw() {
        [[bank, wb, 'Your question is ready — check it!'], [ans, az, 'Tap the words in order…']].forEach(([list, root, empty]) => {
          root.replaceChildren();
          if (!list.length) root.append(el('span', 'fine', empty));
          list.forEach((c, k) => {
            const b = el('button', 'chip', c.p); b.type = 'button';
            b.addEventListener('click', () => { (list === bank ? ans : bank).push(list.splice(k, 1)[0]); fb.textContent = ''; fb.className = 'feedback'; draw(); });
            root.append(b);
          });
        });
      }
      const check = el('button', 'primary', '✓ Check');
      check.addEventListener('click', () => {
        if (ans.length < it.parts.length) { fb.className = 'feedback'; fb.textContent = 'Use all the words first.'; return; }
        const ok = ans.map(c => c.p).join(' ') === it.parts.join(' ');
        if (ok) {
          if (firstTry) score++;
          fb.className = 'feedback good'; fb.textContent = '✓ Perfect question! Now say it aloud.';
          az.classList.add('solved');
          nav.replaceChildren(listenBtn(it.parts.join(' ')), next);
        } else { firstTry = false; fb.className = 'feedback bad'; fb.textContent = 'Almost! Tap a word to move it back. 💪'; }
      });
      const hint = el('button', '', '💡 Hint'); hint.addEventListener('click', () => { fb.className = 'feedback'; fb.textContent = it.hint; });
      const model = el('button', '', '👀 Show model'); model.addEventListener('click', () => { firstTry = false; fb.className = 'feedback'; fb.textContent = 'Model: ' + it.parts.join(' '); });
      const reset = el('button', '', '↺ Reset'); reset.addEventListener('click', () => { bank = bank.concat(ans); ans = []; draw(); });
      const next = el('button', 'primary', i === items.length - 1 ? 'Finish ✦' : 'Next →'); next.addEventListener('click', () => { i++; show(); });
      nav.append(check, hint, model, reset);
      draw();
    }
    show();
  }
  start();
}

/* ---------- ENGINE 3: TYPE THE VERB ---------- */
function typeGame(parent, g) {
  const body = shell(parent, g);
  function start() {
    const items = shuffle(g.items); let score = 0;
    body.innerHTML = '';
    const list = el('div', 'type-list'); body.append(list);
    items.forEach((it, k) => {
      const row = el('div', 'type-row');
      const [before, after] = it.q.split('___');
      row.innerHTML = `<span class="q-icon sm">${it.icon}</span><div class="type-main"><p>${before}<input type="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Answer ${k + 1}" placeholder="(${it.verb})">${after}</p><p class="fr">${it.fr}</p><p class="feedback" aria-live="polite"></p></div>`;
      const inp = $('input', row), fb = $('.feedback', row);
      let tries = 0, done = false;
      const acts = el('div', 'actions tight');
      const c = el('button', 'small primary', '✓'); c.setAttribute('aria-label', 'Check');
      const h = el('button', 'small', '💡'); h.setAttribute('aria-label', 'Hint');
      const s = el('button', 'small', '👀'); s.setAttribute('aria-label', 'Show answer');
      const doCheck = () => {
        if (done) return;
        if (!inp.value.trim()) { fb.className = 'feedback'; fb.textContent = 'Type your answer first.'; return; }
        const ok = it.a.some(a => norm(a) === norm(inp.value));
        if (ok) { done = true; if (tries === 0) score++; inp.classList.add('good'); inp.readOnly = true; fb.className = 'feedback good'; fb.textContent = '✓ Yes! '; fb.append(listenBtn(it.q.replace('___', it.a[0]))); checkEnd(); }
        else { tries++; inp.classList.add('bad'); setTimeout(() => inp.classList.remove('bad'), 600); fb.className = 'feedback bad'; fb.textContent = tries > 1 ? 'Tip: ' + it.hint : 'Not quite — try again! 💪'; }
      };
      c.addEventListener('click', doCheck);
      inp.addEventListener('keydown', e => { if (e.key === 'Enter') doCheck(); });
      h.addEventListener('click', () => { fb.className = 'feedback'; fb.textContent = it.hint; });
      s.addEventListener('click', () => { if (done) return; tries++; inp.value = it.a[0]; fb.className = 'feedback'; fb.textContent = 'Here is the answer. Read it aloud, then press ✓.'; });
      acts.append(c, h, s); $('.type-main', row).append(acts);
      list.append(row);
    });
    const counter = el('p', 'fine center', ''); body.append(counter);
    function checkEnd() {
      const left = $$('input', list).filter(x => !x.readOnly).length;
      counter.textContent = left ? `${items.length - left} / ${items.length} done` : '';
      if (!left) setTimeout(() => endScreen(body, g, score, items.length, start), 900);
    }
    const r = el('div', 'actions center'); const rb = el('button', '', '↺ Start again'); rb.addEventListener('click', start); r.append(rb); body.append(r);
    checkEnd();
  }
  start();
}

/* ---------- ENGINE 4: MEMORY PAIRS ---------- */
function memoryGame(parent, g) {
  const body = shell(parent, g);
  function start() {
    const cards = shuffle(g.pairs.flatMap((p, k) => [{ k, t: p[0], type: 'base' }, { k, t: p[1], type: 'past' }]));
    let open = [], found = 0, moves = 0, lock = false;
    body.innerHTML = `<p class="fine center">Moves: <b class="moves">0</b> · Pairs: <b class="pairs">0</b> / ${g.pairs.length}</p><div class="memory-board"></div><p class="feedback center" aria-live="polite"></p>`;
    const board = $('.memory-board', body), fb = $('.feedback', body);
    cards.forEach(c => {
      const b = el('button', 'mem ' + c.type, `<span class="mem-back">✦</span><span class="mem-face">${c.t}<small>${c.type === 'base' ? 'today' : 'yesterday'}</small></span>`);
      b.type = 'button'; b.setAttribute('aria-label', 'Hidden card');
      b.addEventListener('click', () => {
        if (lock || b.classList.contains('flip')) return;
        b.classList.add('flip'); b.setAttribute('aria-label', c.t); open.push([b, c]);
        if (open.length === 2) {
          moves++; $('.moves', body).textContent = moves; lock = true;
          const [[b1, c1], [b2, c2]] = open;
          if (c1.k === c2.k && c1.type !== c2.type) {
            b1.classList.add('match'); b2.classList.add('match'); found++; $('.pairs', body).textContent = found;
            const ex = g.pairs[c1.k][2];
            fb.className = 'feedback good center'; fb.innerHTML = `✓ ${g.pairs[c1.k][0]} → <b>${g.pairs[c1.k][1]}</b> · “${ex}” `; fb.append(listenBtn(ex));
            open = []; lock = false;
            if (found === g.pairs.length) {
              const perfect = g.pairs.length + 4;
              const score = moves <= perfect ? g.pairs.length : moves <= perfect + 6 ? Math.ceil(g.pairs.length * .7) : 1;
              setTimeout(() => endScreen(body, g, score, g.pairs.length, start, `<p>You found every pair in <b>${moves}</b> moves.</p>`), 1200);
            }
          } else {
            fb.className = 'feedback center'; fb.textContent = 'Not a pair — remember where they are!';
            setTimeout(() => { b1.classList.remove('flip'); b2.classList.remove('flip'); b1.setAttribute('aria-label', 'Hidden card'); b2.setAttribute('aria-label', 'Hidden card'); open = []; lock = false; }, 1000);
          }
        }
      });
      board.append(b);
    });
    const r = el('div', 'actions center'); const rb = el('button', '', '↺ New game'); rb.addEventListener('click', start);
    const sh = el('button', '', '📜 Show the verb list');
    sh.addEventListener('click', () => { fb.className = 'feedback center'; fb.innerHTML = g.pairs.map(p => `${p[0]} → <b>${p[1]}</b>`).join(' · '); });
    r.append(sh, rb); body.append(r);
  }
  start();
}

/* ---------- ENGINE 5: SORT INTO BASKETS (tap or drag) ---------- */
function sortGame(parent, g) {
  const body = shell(parent, g);
  function start() {
    let selected = null, score = 0, placed = 0;
    const items = shuffle(g.items);
    body.innerHTML = `<div class="sort-pool" aria-label="Cards to sort"></div><div class="baskets b${g.baskets.length}"></div><p class="feedback center" aria-live="polite"></p>`;
    const pool = $('.sort-pool', body), wrap = $('.baskets', body), fb = $('.feedback', body);
    const tries = new Map();
    items.forEach((it, k) => {
      const c = el('button', 'sort-card', it.t); c.type = 'button'; c.draggable = true; c.dataset.k = k;
      c.addEventListener('click', () => { $$('.sort-card', pool).forEach(x => x.classList.remove('sel')); selected = c; c.classList.add('sel'); fb.className = 'feedback center'; fb.textContent = `Now tap a basket for “${it.t}”.`; });
      c.addEventListener('dragstart', e => { selected = c; e.dataTransfer.setData('text/plain', String(k)); });
      pool.append(c);
    });
    g.baskets.forEach((bk, bi) => {
      const b = el('div', 'basket', `<button type="button" class="basket-head"><span>${bk.icon}</span><b>${bk.name}</b><small class="fr">${bk.fr}</small></button><div class="basket-items"></div>`);
      const drop = () => {
        if (!selected) { fb.className = 'feedback center'; fb.textContent = 'First tap a card, then a basket.'; return; }
        const it = items[Number(selected.dataset.k)];
        if (it.b === bi) {
          if (!tries.get(selected)) score++;
          const chip = el('span', 'placed', it.t); $('.basket-items', b).append(chip);
          selected.remove(); selected = null; placed++;
          fb.className = 'feedback good center'; fb.textContent = '✓ ' + (it.why || 'Yes! Well sorted.');
          b.classList.add('pop'); setTimeout(() => b.classList.remove('pop'), 400);
          if (placed === items.length) setTimeout(() => endScreen(body, g, score, items.length, start), 1000);
        } else {
          tries.set(selected, true); selected.classList.add('shake'); const s = selected; setTimeout(() => s.classList.remove('shake'), 500);
          fb.className = 'feedback bad center'; fb.textContent = 'Not this basket — try another! 💪 ' + (it.hint || '');
        }
      };
      $('.basket-head', b).addEventListener('click', drop);
      b.addEventListener('dragover', e => { e.preventDefault(); b.classList.add('over'); });
      b.addEventListener('dragleave', () => b.classList.remove('over'));
      b.addEventListener('drop', e => { e.preventDefault(); b.classList.remove('over'); drop(); });
      wrap.append(b);
    });
    const r = el('div', 'actions center'); const rb = el('button', '', '↺ Start again'); rb.addEventListener('click', start); r.append(rb); body.append(r);
  }
  start();
}

/* ---------- ENGINE 6: VERB WHEEL (speaking) ---------- */
function wheelGame(parent, g) {
  const body = shell(parent, g);
  let said = 0, current = null;
  body.innerHTML = `
    <div class="wheel-stage">
      <div class="reel"><small>VERB</small><strong class="r-verb">?</strong></div>
      <div class="reel plus">+</div>
      <div class="reel"><small>WHEN?</small><strong class="r-time">?</strong></div>
    </div>
    <div class="actions center"><button class="primary big spin">🎡 Spin the wheel!</button></div>
    <div class="wheel-out" hidden>
      <p class="center">Say a sentence with <b>I</b>… <span class="fr">Dites une phrase avec « I »…</span></p>
      <div class="actions center"><button class="tense-hint">💡 Which verb form?</button><button class="show-model">👀 Show model</button><button class="primary said">🗣️ I said it!</button></div>
      <p class="feedback center" aria-live="polite"></p>
    </div>
    <p class="fine center">Sentences said: <b class="said-n">0</b> · Say 3 for ⭐⭐⭐</p>`;
  const vEl = $('.r-verb', body), tEl = $('.r-time', body), out = $('.wheel-out', body), fb = $('.feedback', body);
  $('.spin', body).addEventListener('click', () => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let n = reduce ? 1 : 14; out.hidden = true; fb.textContent = '';
    const tick = () => {
      const v = g.verbs[Math.floor(Math.random() * g.verbs.length)], t = g.times[Math.floor(Math.random() * g.times.length)];
      vEl.textContent = v.base; tEl.textContent = t.t; current = { v, t };
      if (--n > 0) setTimeout(tick, 70 + (14 - n) * 12); else { out.hidden = false; $$('.reel', body).forEach(r => r.classList.add('land')); setTimeout(() => $$('.reel', body).forEach(r => r.classList.remove('land')), 500); }
    };
    tick();
  });
  $('.tense-hint', body).addEventListener('click', () => { fb.className = 'feedback center'; fb.textContent = current.t.hint; });
  $('.show-model', body).addEventListener('click', () => {
    const { v, t } = current; const s = t.make(v);
    fb.className = 'feedback good center'; fb.innerHTML = `“${s}” `; fb.append(listenBtn(s));
  });
  $('.said', body).addEventListener('click', () => {
    said++; $('.said-n', body).textContent = said;
    setStars(g.id, Math.min(3, said));
    fb.className = 'feedback good center'; fb.textContent = said >= 3 ? '🏆 Wonderful speaking! Keep spinning for fun.' : '✓ Bravo! Spin again!';
    if (said === 3) confetti(50);
  });
}

/* =====================================================================
   CONTENT
   ===================================================================== */
const cando = [
  ['👋', 'I can introduce myself.', 'Je peux me présenter.', 'Hello! My name is Sabine. I am a wedding planner.'],
  ['💐', 'I can talk about my job.', 'Je peux parler de mon métier.', 'I organise weddings. I help my clients.'],
  ['🕓', 'I can give a time and a date.', 'Je peux donner une heure et une date.', 'The meeting is on Friday at ten o’clock.'],
  ['🏨', 'I can ask politely at a hotel.', 'Je peux demander poliment à l’hôtel.', 'Could I have a quiet room, please?'],
  ['✉️', 'I can read a short email.', 'Je peux lire un e-mail court.', 'Thank you for your message.'],
  ['🌍', 'I can talk about a dream trip.', 'Je peux parler d’un voyage de rêve.', 'I would like to visit Scotland.']
];
const cg = $('#cando');
cando.forEach(c => { const b = el('button', 'cando', `<span>${c[0]}</span><div><b>${c[1]}</b><small class="fr">${c[2]}</small><em>“${c[3]}”</em></div>`); b.type = 'button'; b.dataset.say = c[3]; b.addEventListener('click', () => b.classList.add('ticked')); cg.append(b); });

const V = $('#verbGames'), A = $('#arcadeGames');

/* 1. TO BE */
choiceGame(V, {
  id: 'g-be', icon: '🙋', kicker: 'Verb game 1 · Bouquet toss', title: 'The verb “to be”', token: '💐',
  rule: `<div class="rule-table"><span><b>I</b> → am</span><span><b>he / she / it</b> → is</span><span><b>you / we / they</b> → are</span></div><p class="ex">I <b>am</b> a wedding planner. · The bride <b>is</b> happy. · The guests <b>are</b> here.</p>`,
  ruleFR: 'Être : I am (je suis), he/she/it is (il/elle est), you/we/they are (tu es, nous sommes, ils sont).',
  how: 'Choose am, is or are. Each right answer adds a flower to your bouquet!', howFR: 'Choisissez am, is ou are. Chaque bonne réponse ajoute une fleur à votre bouquet !',
  defaultHint: 'Look at the subject: I, he/she/it, or you/we/they?',
  items: [
    { q: 'I ___ a wedding planner.', a: 'am', opts: ['am', 'is', 'are'], fr: 'Je suis wedding planner.', hint: 'I → am', icon: '👰' },
    { q: 'The bride ___ very happy.', a: 'is', opts: ['am', 'is', 'are'], fr: 'La mariée est très heureuse.', hint: 'the bride = she → is', icon: '😊' },
    { q: 'The guests ___ in the garden.', a: 'are', opts: ['am', 'is', 'are'], fr: 'Les invités sont dans le jardin.', hint: 'the guests = they → are', icon: '🌳' },
    { q: 'We ___ in Scotland today.', a: 'are', opts: ['am', 'is', 'are'], fr: 'Nous sommes en Écosse aujourd’hui.', hint: 'we → are', icon: '🏔️' },
    { q: 'It ___ a beautiful day!', a: 'is', opts: ['am', 'is', 'are'], fr: 'C’est une belle journée !', hint: 'it → is', icon: '☀️' },
    { q: 'You ___ my favourite client!', a: 'are', opts: ['am', 'is', 'are'], fr: 'Vous êtes ma cliente préférée !', hint: 'you → are', icon: '💖' },
    { q: 'The flowers ___ white and pink.', a: 'are', opts: ['am', 'is', 'are'], fr: 'Les fleurs sont blanches et roses.', hint: 'the flowers = they → are', icon: '🌸' },
    { q: 'My office ___ near the sea.', a: 'is', opts: ['am', 'is', 'are'], fr: 'Mon bureau est près de la mer.', hint: 'my office = it → is', icon: '🌊' }
  ]
});

/* 2. PRESENT SIMPLE */
choiceGame(V, {
  id: 'g-ps', icon: '🔁', kicker: 'Verb game 2 · Bouquet toss', title: 'Every day: the present simple', token: '🌷',
  rule: `<div class="rule-table"><span><b>I / you / we / they</b> → organise</span><span><b>he / she / it</b> → organise<b class="s">s</b></span></div><p class="ex">I <b>call</b> my clients. · Sabine <b>organises</b> weddings. · ⚠️ No “is”: <s>She is work</s> → She <b>works</b>.</p>`,
  ruleFR: 'Pour les habitudes. Avec he/she/it, on ajoute un -s au verbe. Attention : pas de « is » devant le verbe.',
  how: 'Choose the correct verb. Watch for the little “s”!', howFR: 'Choisissez le bon verbe. Attention au petit « s » !',
  defaultHint: 'he / she / it → verb + s. I / you / we / they → no s.',
  items: [
    { q: 'Sabine ___ weddings.', a: 'organises', opts: ['organises', 'organise', 'is organise'], fr: 'Sabine organise des mariages.', hint: 'Sabine = she → +s', icon: '💍' },
    { q: 'I ___ my clients every week.', a: 'call', opts: ['call', 'calls', 'am call'], fr: 'J’appelle mes clients chaque semaine.', hint: 'I → no s', icon: '📞' },
    { q: 'The photographer ___ at 2 p.m.', a: 'arrives', opts: ['arrives', 'arrive', 'is arrive'], fr: 'Le photographe arrive à 14 h.', hint: 'the photographer = he/she → +s', icon: '📸' },
    { q: 'We ___ the menu together.', a: 'choose', opts: ['choose', 'chooses', 'are choose'], fr: 'Nous choisissons le menu ensemble.', hint: 'we → no s', icon: '🍽️' },
    { q: 'The ceremony ___ at 4 p.m.', a: 'starts', opts: ['starts', 'start', 'is start'], fr: 'La cérémonie commence à 16 h.', hint: 'the ceremony = it → +s', icon: '⛪' },
    { q: 'My clients ___ in Paris.', a: 'live', opts: ['live', 'lives', 'are live'], fr: 'Mes clients habitent à Paris.', hint: 'my clients = they → no s', icon: '🗼' },
    { q: 'The DJ ___ music all night.', a: 'plays', opts: ['plays', 'play', 'is play'], fr: 'Le DJ passe de la musique toute la nuit.', hint: 'the DJ = he → +s', icon: '🎶' },
    { q: 'She ___ coffee in the morning.', a: 'drinks', opts: ['drinks', 'drink', 'is drink'], fr: 'Elle boit du café le matin.', hint: 'she → +s', icon: '☕' }
  ]
});

/* 3. QUESTIONS */
builderGame(V, {
  id: 'g-q', icon: '❓', kicker: 'Verb game 3 · Question builder', title: 'Questions with do / does',
  rule: `<div class="rule-table"><span><b>Do</b> + I / you / we / they + verb?</span><span><b>Does</b> + he / she / it + verb?</span></div><p class="ex"><b>Do</b> you work on Saturdays? · <b>Does</b> the bride like roses? · Where <b>do</b> you live?</p><p class="ex">⚠️ After <b>does</b>, no -s: Does she <b>like</b>…? (not <s>likes</s>)</p>`,
  ruleFR: 'Pour poser une question au présent : Do ou Does devant le sujet. Après does, le verbe ne prend pas de -s.',
  how: 'Tap the words to build the question. Tap again to move a word back.', howFR: 'Touchez les mots pour construire la question. Touchez encore pour remettre un mot.',
  items: [
    { parts: ['Do', 'you', 'work', 'on Saturdays?'], fr: 'Vous travaillez le samedi ?', hint: 'Start with Do.', icon: '📅' },
    { parts: ['Does', 'the bride', 'like', 'roses?'], fr: 'La mariée aime-t-elle les roses ?', hint: 'Start with Does.', icon: '🌹' },
    { parts: ['What time', 'does', 'the ceremony', 'start?'], fr: 'À quelle heure commence la cérémonie ?', hint: 'Start with What time.', icon: '🕓' },
    { parts: ['Where', 'do', 'you', 'live?'], fr: 'Où habitez-vous ?', hint: 'Start with Where.', icon: '🏡' },
    { parts: ['Do', 'your guests', 'speak', 'English?'], fr: 'Vos invités parlent-ils anglais ?', hint: 'Start with Do.', icon: '🗣️' },
    { parts: ['How much', 'does', 'the venue', 'cost?'], fr: 'Combien coûte le lieu de réception ?', hint: 'Start with How much.', icon: '💶' }
  ]
});

/* 4. PRESENT CONTINUOUS */
choiceGame(V, {
  id: 'g-pc', icon: '⏳', kicker: 'Verb game 4 · Right now at the wedding', title: 'Right now: am / is / are + -ing', token: '🎉',
  rule: `<div class="rule-table"><span>I <b>am</b> + verb-<b>ing</b></span><span>he / she / it <b>is</b> + verb-<b>ing</b></span><span>you / we / they <b>are</b> + verb-<b>ing</b></span></div><p class="ex">Look! The bride <b>is dancing</b>. · The guests <b>are taking</b> photos. · Key words: <b>now, right now, at the moment, Look!</b></p>`,
  ruleFR: 'Pour une action en train de se passer maintenant : am/is/are + verbe en -ing.',
  how: 'Imagine you are at the wedding right now. Choose the correct verb.', howFR: 'Imaginez : vous êtes au mariage en ce moment. Choisissez le bon verbe.',
  defaultHint: 'You need two parts: am / is / are + verb-ing.',
  items: [
    { q: 'Look! The bride ___.', a: 'is dancing', opts: ['is dancing', 'dances', 'dancing'], fr: 'Regardez ! La mariée danse.', hint: 'she → is + dancing', icon: '💃' },
    { q: 'The guests ___ photos now.', a: 'are taking', opts: ['are taking', 'is taking', 'take'], fr: 'Les invités prennent des photos en ce moment.', hint: 'they → are + taking', icon: '📸' },
    { q: 'I ___ the flowers at the moment.', a: 'am checking', opts: ['am checking', 'check', 'checking'], fr: 'Je vérifie les fleurs en ce moment.', hint: 'I → am + checking', icon: '🌸' },
    { q: 'The band ___ right now.', a: 'is playing', opts: ['is playing', 'plays', 'are play'], fr: 'Le groupe joue en ce moment.', hint: 'the band = it → is + playing', icon: '🎸' },
    { q: 'We ___ the cake now!', a: 'are cutting', opts: ['are cutting', 'is cutting', 'cut'], fr: 'Nous coupons le gâteau maintenant !', hint: 'we → are + cutting', icon: '🎂' },
    { q: 'Shh! The groom ___ his speech.', a: 'is giving', opts: ['is giving', 'gives', 'giving'], fr: 'Chut ! Le marié fait son discours.', hint: 'he → is + giving', icon: '🎤' }
  ]
});

/* 5. GOING TO */
typeGame(V, {
  id: 'g-gt', icon: '🔮', kicker: 'Verb game 5 · Write your plans', title: 'Future plans: going to',
  rule: `<div class="rule-table"><span>I <b>am going to</b> + verb</span><span>he / she / it <b>is going to</b> + verb</span><span>you / we / they <b>are going to</b> + verb</span></div><p class="ex">I <b>am going to visit</b> Scotland. · Key words: <b>tomorrow, next week, next summer</b></p>`,
  ruleFR: 'Pour parler d’un projet : am/is/are + going to + verbe (je vais visiter…).',
  how: 'Type the missing words using the verb in brackets. Press Enter or ✓.', howFR: 'Écrivez les mots manquants avec le verbe entre parenthèses. Appuyez sur Entrée ou ✓.',
  items: [
    { q: 'I ___ Scotland next summer.', verb: 'visit', a: ['am going to visit', "'m going to visit"], fr: 'Je vais visiter l’Écosse l’été prochain.', hint: 'I → am going to visit', icon: '🏔️' },
    { q: 'We ___ near the harbour.', verb: 'stay', a: ['are going to stay', "'re going to stay"], fr: 'Nous allons loger près du port.', hint: 'we → are going to stay', icon: '⚓' },
    { q: 'The couple ___ married in June.', verb: 'get', a: ['is going to get', "'s going to get", 'are going to get'], fr: 'Le couple va se marier en juin.', hint: 'the couple → is going to get', icon: '💒' },
    { q: 'She ___ a hotel in Boston.', verb: 'book', a: ['is going to book', "'s going to book"], fr: 'Elle va réserver un hôtel à Boston.', hint: 'she → is going to book', icon: '🏨' },
    { q: 'They ___ the train to the Highlands.', verb: 'take', a: ['are going to take', "'re going to take"], fr: 'Ils vont prendre le train pour les Highlands.', hint: 'they → are going to take', icon: '🚂' },
    { q: 'I ___ the caterer tomorrow.', verb: 'call', a: ['am going to call', "'m going to call"], fr: 'Je vais appeler le traiteur demain.', hint: 'I → am going to call', icon: '📞' }
  ]
});

/* 6. PAST SIMPLE MEMORY */
memoryGame(V, {
  id: 'g-past', icon: '📜', kicker: 'Verb game 6 · Memory', title: 'The past: find the pairs',
  rule: `<div class="rule-table"><span>Regular: verb + <b>-ed</b> → visit → visit<b>ed</b></span><span>Irregular: learn them! → go → <b>went</b></span></div><p class="ex">Yesterday I <b>visited</b> a venue. · Last year I <b>went</b> to Boston. · Key words: <b>yesterday, last week, ago</b></p>`,
  ruleFR: 'Le passé simple (prétérit) : -ed pour les verbes réguliers ; les verbes irréguliers changent de forme.',
  how: 'Turn two cards. Find the verb today (🟢) and its partner yesterday (🟣).', howFR: 'Retournez deux cartes. Trouvez le verbe au présent et sa forme au passé.',
  pairs: [
    ['go', 'went', 'Yesterday I went to the venue.'],
    ['have', 'had', 'We had a lovely dinner.'],
    ['see', 'saw', 'I saw the sea in Key West.'],
    ['eat', 'ate', 'We ate lobster in Boston.'],
    ['take', 'took', 'I took the train.'],
    ['buy', 'bought', 'She bought a beautiful dress.'],
    ['visit', 'visited', 'I visited Scotland.'],
    ['call', 'called', 'I called my client.']
  ]
});

/* 7. TIME DETECTIVE */
sortGame(V, {
  id: 'g-detect', icon: '🕵️', kicker: 'Verb game 7 · Time detective', title: 'Which verb form? Find the clue!',
  rule: `<p>The <b>time word</b> is your clue. It tells you which verb form to use.</p><div class="rule-table"><span>🔁 every day → <b>I work</b></span><span>⏳ now → <b>I am working</b></span><span>🔮 tomorrow → <b>I am going to work</b></span><span>📜 yesterday → <b>I worked</b></span></div>`,
  ruleFR: 'Le mot de temps est votre indice : il vous dit quelle forme du verbe utiliser.',
  how: 'Tap a time word, then tap its basket (or drag it on a computer).', howFR: 'Touchez un mot de temps, puis touchez son panier (ou glissez-le sur ordinateur).',
  baskets: [
    { icon: '🔁', name: 'Habits · I work', fr: 'Habitudes' },
    { icon: '⏳', name: 'Now · I am working', fr: 'Maintenant' },
    { icon: '🔮', name: 'Plans · I am going to work', fr: 'Projets' },
    { icon: '📜', name: 'Past · I worked', fr: 'Passé' }
  ],
  items: [
    { t: 'every day', b: 0, why: 'every day = a habit.' }, { t: 'usually', b: 0, why: 'usually = a habit.' }, { t: 'on Mondays', b: 0, why: 'on Mondays = every Monday, a habit.' },
    { t: 'now', b: 1, why: 'now = in progress.' }, { t: 'right now', b: 1, why: 'right now = in progress.' }, { t: 'at the moment', b: 1, why: 'at the moment = in progress.' },
    { t: 'tomorrow', b: 2, why: 'tomorrow = a plan.' }, { t: 'next week', b: 2, why: 'next week = a plan.' }, { t: 'next summer', b: 2, why: 'next summer = a plan.' },
    { t: 'yesterday', b: 3, why: 'yesterday = finished.' }, { t: 'last year', b: 3, why: 'last year = finished.' }, { t: 'two days ago', b: 3, why: 'ago = finished.' }
  ]
});

/* 8. VERB WHEEL */
const T = {
  simple: { t: 'every Saturday', hint: '🔁 Habit → I + verb', make: v => `I ${v.base} ${v.obj} every Saturday.` },
  now: { t: 'right now', hint: '⏳ Now → I am + verb-ing', make: v => `I am ${v.ing} ${v.obj} right now.` },
  fut: { t: 'tomorrow', hint: '🔮 Plan → I am going to + verb', make: v => `I am going to ${v.base} ${v.obj} tomorrow.` },
  past: { t: 'yesterday', hint: '📜 Past → I + past verb', make: v => `I ${v.past} ${v.obj} yesterday.` }
};
wheelGame(V, {
  id: 'g-wheel', icon: '🎡', kicker: 'Verb game 8 · Speaking finale', title: 'The verb wheel',
  rule: `<p>Spin! You get <b>one verb</b> and <b>one time word</b>. Use the time word to choose the verb form, then say your sentence aloud.</p><p class="ex">organise + yesterday → “I <b>organised</b> a wedding yesterday.”</p>`,
  ruleFR: 'Tournez la roue : un verbe + un mot de temps. Choisissez la bonne forme et dites la phrase à voix haute.',
  how: 'Spin, think, speak — then check with the model.', howFR: 'Tournez, réfléchissez, parlez — puis vérifiez avec le modèle.',
  verbs: [
    { base: 'organise', ing: 'organising', past: 'organised', obj: 'a wedding' },
    { base: 'call', ing: 'calling', past: 'called', obj: 'a client' },
    { base: 'visit', ing: 'visiting', past: 'visited', obj: 'a venue' },
    { base: 'meet', ing: 'meeting', past: 'met', obj: 'the couple' },
    { base: 'plan', ing: 'planning', past: 'planned', obj: 'a trip' },
    { base: 'buy', ing: 'buying', past: 'bought', obj: 'flowers' },
    { base: 'take', ing: 'taking', past: 'took', obj: 'photos' },
    { base: 'eat', ing: 'eating', past: 'ate', obj: 'at a restaurant' },
    { base: 'go', ing: 'going', past: 'went', obj: 'to the market' },
    { base: 'write', ing: 'writing', past: 'wrote', obj: 'an email' }
  ],
  times: [T.simple, T.now, T.fut, T.past]
});

/* ===== ARCADE ===== */
sortGame(A, {
  id: 'a-art', icon: '🎁', kicker: 'Arcade 1 · Gift wrap', title: 'a or an?',
  rule: `<div class="rule-table"><span><b>an</b> + vowel sound: <b>an</b> invitation, <b>an</b> hour</span><span><b>a</b> + consonant sound: <b>a</b> wedding, <b>a</b> uniform</span></div><p class="ex">Listen to the <b>sound</b>, not the letter! hour = “our” → an hour.</p>`,
  ruleFR: '« an » devant un son voyelle, « a » devant un son consonne. On écoute le son, pas la lettre.',
  how: 'Tap a word, then tap the right gift box.', howFR: 'Touchez un mot, puis la bonne boîte cadeau.',
  baskets: [{ icon: '🎁', name: 'a', fr: 'son consonne' }, { icon: '🎀', name: 'an', fr: 'son voyelle' }],
  items: [
    { t: 'invitation', b: 1 }, { t: 'event', b: 1 }, { t: 'island', b: 1 }, { t: 'airport', b: 1 }, { t: 'hour', b: 1, hint: 'The h is silent.' }, { t: 'umbrella', b: 1 },
    { t: 'wedding', b: 0 }, { t: 'dress', b: 0 }, { t: 'cake', b: 0 }, { t: 'hotel', b: 0, hint: 'You hear the h in hotel.' }, { t: 'ring', b: 0 }, { t: 'uniform', b: 0, hint: 'uniform sounds like “you”.' }
  ]
});

choiceGame(A, {
  id: 'a-prep', icon: '📅', kicker: 'Arcade 2 · Calendar catch', title: 'at, on or in? (time)', token: '📅',
  rule: `<div class="rule-table"><span><b>at</b> + time: at 3 p.m., at midnight</span><span><b>on</b> + day / date: on Saturday, on 14 June</span><span><b>in</b> + month / season / year: in July, in summer</span></div>`,
  ruleFR: 'at + heure ; on + jour ou date ; in + mois, saison, année, ou partie de la journée (in the morning).',
  how: 'Choose the right little word.', howFR: 'Choisissez le bon petit mot.',
  defaultHint: 'Time → at. Day/date → on. Month/season → in.',
  items: [
    { q: 'The ceremony is ___ Saturday.', a: 'on', opts: ['at', 'on', 'in'], fr: 'La cérémonie est samedi.', hint: 'Saturday is a day → on', icon: '💒' },
    { q: 'It starts ___ 3 p.m.', a: 'at', opts: ['at', 'on', 'in'], fr: 'Elle commence à 15 h.', hint: '3 p.m. is a time → at', icon: '🕒' },
    { q: 'We are going to Scotland ___ July.', a: 'in', opts: ['at', 'on', 'in'], fr: 'Nous allons en Écosse en juillet.', hint: 'July is a month → in', icon: '🏔️' },
    { q: 'The wedding is ___ 14 June.', a: 'on', opts: ['at', 'on', 'in'], fr: 'Le mariage est le 14 juin.', hint: '14 June is a date → on', icon: '💍' },
    { q: 'I work ___ the morning.', a: 'in', opts: ['at', 'on', 'in'], fr: 'Je travaille le matin.', hint: 'in the morning / in the afternoon', icon: '🌅' },
    { q: 'The party ends ___ midnight.', a: 'at', opts: ['at', 'on', 'in'], fr: 'La fête se termine à minuit.', hint: 'midnight is a time → at', icon: '🌙' },
    { q: 'Many couples get married ___ summer.', a: 'in', opts: ['at', 'on', 'in'], fr: 'Beaucoup de couples se marient en été.', hint: 'summer is a season → in', icon: '☀️' }
  ]
});

choiceGame(A, {
  id: 'a-comp', icon: '✈️', kicker: 'Arcade 3 · Travel duel', title: 'Comparing: -er / more / the most', token: '✈️',
  rule: `<div class="rule-table"><span>short word: warm → warm<b>er</b> than → the warm<b>est</b></span><span>long word: beautiful → <b>more</b> beautiful → the <b>most</b> beautiful</span><span>⚠️ good → <b>better</b> → the <b>best</b></span></div>`,
  ruleFR: 'Mot court : -er / -est. Mot long : more / the most. Attention : good → better → the best.',
  how: 'Choose the correct form — and travel back to our lessons!', howFR: 'Choisissez la bonne forme et revoyagez dans nos cours !',
  defaultHint: 'Two things → -er / more … than. The number one → the -est / the most.',
  items: [
    { q: 'Key West is ___ than Nantucket.', a: 'warmer', opts: ['warmer', 'warmest', 'more warm'], fr: 'Key West est plus chaud que Nantucket.', hint: 'warm is short → warmer than', icon: '🌴' },
    { q: 'Scotland is ___ than Florida.', a: 'colder', opts: ['colder', 'coldest', 'more cold'], fr: 'L’Écosse est plus froide que la Floride.', hint: 'cold is short → colder than', icon: '🏔️' },
    { q: 'Boston is ___ than Provincetown.', a: 'bigger', opts: ['bigger', 'biggest', 'more big'], fr: 'Boston est plus grande que Provincetown.', hint: 'big → bigger (double g!)', icon: '🏙️' },
    { q: 'It is the ___ wedding of the year!', a: 'most beautiful', opts: ['most beautiful', 'more beautiful', 'beautifulest'], fr: 'C’est le plus beau mariage de l’année !', hint: 'the number one + long word → the most', icon: '👰' },
    { q: 'The train is ___ than the bus.', a: 'more comfortable', opts: ['more comfortable', 'comfortabler', 'most comfortable'], fr: 'Le train est plus confortable que le bus.', hint: 'comfortable is long → more … than', icon: '🚂' },
    { q: 'This is the ___ cake!', a: 'best', opts: ['best', 'better', 'goodest'], fr: 'C’est le meilleur gâteau !', hint: 'good → better → the best', icon: '🎂' }
  ]
});

choiceGame(A, {
  id: 'a-wh', icon: '🔎', kicker: 'Arcade 4 · Question words', title: 'Who, what, where, when…?', token: '🔎',
  rule: `<div class="rule-table"><span><b>Who?</b> a person</span><span><b>Where?</b> a place</span><span><b>When?</b> a day / date</span><span><b>What time?</b> an hour</span><span><b>How much?</b> a price</span><span><b>Why?</b> → because…</span></div>`,
  ruleFR: 'Who = qui ; Where = où ; When = quand ; What time = à quelle heure ; How much = combien ; Why = pourquoi.',
  how: 'Read the answer, then choose the question word.', howFR: 'Lisez la réponse, puis choisissez le mot interrogatif.',
  defaultHint: 'Look at the answer: is it a person, a place, a day, a time, a price or a reason?',
  items: [
    { q: '___ is the wedding? — On Saturday.', a: 'When', opts: ['When', 'Where', 'Who', 'Why'], fr: 'Quand a lieu le mariage ? — Samedi.', hint: 'Saturday is a day.', icon: '📅' },
    { q: '___ is the reception? — At the castle.', a: 'Where', opts: ['Where', 'When', 'How much', 'Who'], fr: 'Où est la réception ? — Au château.', hint: 'The castle is a place.', icon: '🏰' },
    { q: '___ time does it start? — At 4 p.m.', a: 'What', opts: ['What', 'Who', 'Where', 'Why'], fr: 'À quelle heure ça commence ? — À 16 h.', hint: 'What time…?', icon: '🕓' },
    { q: '___ much is the room? — 120 euros.', a: 'How', opts: ['How', 'What', 'When', 'Who'], fr: 'Combien coûte la chambre ? — 120 euros.', hint: 'How much…? = a price', icon: '💶' },
    { q: '___ is the photographer? — Mark, my colleague.', a: 'Who', opts: ['Who', 'Where', 'What', 'When'], fr: 'Qui est le photographe ? — Mark, mon collègue.', hint: 'Mark is a person.', icon: '📸' },
    { q: '___ do you like Scotland? — Because it is peaceful.', a: 'Why', opts: ['Why', 'Where', 'When', 'How'], fr: 'Pourquoi aimez-vous l’Écosse ? — Parce que c’est paisible.', hint: 'because… → Why?', icon: '💭' }
  ]
});

drawTrophies();

/* ---------- LIBRARY FILTER ---------- */
function filter() {
  const cat = $('#category').value, q = $('#search').value.toLowerCase().trim(); let count = 0;
  $$('.resource').forEach(n => { const show = (cat === 'All' || n.dataset.category === cat) && (!q || n.dataset.search.includes(q)); n.hidden = !show; if (show) count++; });
  $('#libraryCount').textContent = count ? `${count} resource${count === 1 ? '' : 's'}` : 'No matches. Try another word or choose All topics.';
}
on('#category', 'change', filter); on('#search', 'input', filter);
on('#clearFilter', 'click', () => { $('#category').value = 'All'; $('#search').value = ''; filter(); });

/* ---------- SAVED NOTES ---------- */
$$('[data-save]').forEach(n => {
  const v = store.get('note:' + n.dataset.save);
  if (v !== null) { if (n.type === 'checkbox') n.checked = v === 'true'; else n.value = v; }
  n.addEventListener(n.type === 'checkbox' ? 'change' : 'input', () => {
    const ok = store.set('note:' + n.dataset.save, n.type === 'checkbox' ? String(n.checked) : n.value);
    $('#saveStatus').textContent = ok ? 'Saved in this browser.' : 'Local saving is unavailable in this browser.';
  });
});

/* ---------- NOTE AUDIO ---------- */
on('#listenNote', 'click', () => speak($$('#noteEN p').map(p => p.innerText.replace(/\n/g, ' ')).join(' ')));

/* ---------- FEEDBACK ---------- */
let rating = 0;
const rr = $('#rating');
for (let i = 1; i <= 5; i++) {
  const b = el('button', 'star-btn', '★'); b.type = 'button'; b.setAttribute('role', 'radio'); b.setAttribute('aria-label', i + ' / 5'); b.setAttribute('aria-checked', 'false');
  b.addEventListener('click', () => { rating = i; $$('.star-btn', rr).forEach((x, k) => { x.classList.toggle('on', k < i); x.setAttribute('aria-checked', String(k === i - 1)); }); });
  rr.append(b);
}
on('#copyFeedback', 'click', async () => {
  const likes = $$('#likes input:checked').map(x => x.value).join(', ') || '—';
  const stars = games.reduce((t, g) => t + getStars(g.id), 0);
  const txt = `Sabine Quirin · Lesson 20 · Satisfaction\nRating: ${rating || '—'} / 5\nEnjoyed most: ${likes}\nComment: ${$('#fbComment').value.trim() || '—'}\nStars collected: ${stars} / ${games.length * 3}\nDate: ${new Date().toLocaleDateString('fr-FR')}`;
  const st = $('#fbStatus');
  try { await navigator.clipboard.writeText(txt); st.className = 'feedback good'; st.textContent = '✓ Copied! Paste it in an email or message to Tisha. Merci !'; }
  catch { st.className = 'feedback'; st.textContent = txt; }
});
})();
