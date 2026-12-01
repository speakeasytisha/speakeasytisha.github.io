/* =========================================================
   THOMAS · GAME ZONE
   Four games in every stage:
   1. Memory match   2. Sort it!   3. Sentence scramble   4. A themed speaking game
   Stars are saved in this browser (separate from the practice score).
   ========================================================= */
(() => {
  "use strict";

  const GAME_KEY = "cfl-thomas-games-v1";
  let gs;
  try { gs = JSON.parse(localStorage.getItem(GAME_KEY)) || {}; } catch { gs = {}; }
  gs.best ??= {};
  gs.special ??= {};
  const saveGames = () => { try { localStorage.setItem(GAME_KEY, JSON.stringify(gs)); } catch { /* storage unavailable */ } };

  const esc = (v = "") => String(v).replace(/[&<>"']/g, (s) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[s]));
  const shuffle = (list) => { const a = [...list]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const pick = (list) => list[Math.floor(Math.random() * list.length)];
  const listen = (text, label = "🔊 Listen") => `<button class="button quiet" type="button" data-speak="${esc(text)}">${esc(label)}</button>`;
  const starText = (n, max = 3) => "★".repeat(n) + "☆".repeat(Math.max(0, max - n));

  /* ---------------------------------------------------------
     DATA — one block per stage
     --------------------------------------------------------- */
  const DATA = {
    family: {
      label: "Family",
      pairs: [
        ["get together", "se retrouver"], ["catch up", "prendre des nouvelles"], ["make time for", "trouver du temps pour"],
        ["keep in touch", "garder le contact"], ["extended family", "famille élargie"], ["a family tradition", "une tradition familiale"],
        ["look forward to", "avoir hâte de"], ["take turns", "faire à tour de rôle"], ["a memorable occasion", "un moment marquant"]
      ],
      buckets: [
        ["Present simple", "habit / routine", "habitude"],
        ["Past simple", "finished event", "événement terminé"],
        ["Used to", "old habit, now different", "ancienne habitude"],
        ["Present perfect", "life up to now", "expérience jusqu’à maintenant"]
      ],
      sort: [
        ["We usually have lunch together on Sundays.", 0, "“usually” + a regular habit → present simple."],
        ["My cousins often call me at the weekend.", 0, "“often” + something that happens regularly → present simple (cousins call)."],
        ["Last summer, we went to the seaside together.", 1, "“Last summer” is a finished time → past simple (went)."],
        ["We celebrated my parents’ anniversary in June.", 1, "“in June” = a finished moment → past simple (celebrated)."],
        ["We used to spend every holiday at my grandparents’ house.", 2, "An old habit that has changed → used to + base verb."],
        ["My brother used to live much closer to us.", 2, "A past situation that is different today → used to."],
        ["We have kept the tradition of a big Christmas meal.", 3, "No finished time, connection to now → present perfect (have kept)."],
        ["Over the years, we have celebrated many birthdays together.", 3, "“Over the years” connects the past to now → present perfect."]
      ],
      scramble: [
        "We usually get together on Sundays.",
        "Last month, we organised a family lunch.",
        "We used to meet more often.",
        "We have kept our traditions alive.",
        "I look forward to seeing everyone.",
        "We take turns hosting family lunches."
      ],
      special: "dice"
    },

    activities: {
      label: "Activities",
      pairs: [
        ["follow a team", "suivre une équipe"], ["support a team", "supporter une équipe"], ["go to a match", "aller à un match"],
        ["take up a hobby", "se mettre à une activité"], ["get into something", "se passionner pour"], ["spare time", "temps libre"],
        ["travel abroad", "voyager à l’étranger"], ["explore a region", "explorer une région"], ["be drawn to", "être attiré par"],
        ["a memorable highlight", "un souvenir marquant"]
      ],
      buckets: [
        ["enjoy + -ing", "what you like now", "ce que vous aimez"],
        ["Past simple", "how it began", "comment ça a commencé"],
        ["Present perfect", "experience until now", "expérience"],
        ["Comparative", "a preference", "une préférence"]
      ],
      sort: [
        ["I really enjoy watching matches with friends.", 0, "enjoy + verb-ing describes what you like doing now."],
        ["I love exploring new regions at the weekend.", 0, "love + verb-ing → a current interest."],
        ["I started playing soccer when I was eight.", 1, "“when I was eight” = finished time → past simple (started)."],
        ["I got into hiking a few years ago.", 1, "“a few years ago” → past simple (got into)."],
        ["I have been to a big final once.", 2, "An experience in your life, no date → present perfect."],
        ["Have you ever visited the Alps?", 2, "“ever” asks about life experience → present perfect."],
        ["Watching a match live is more exciting than watching it on TV.", 3, "more + long adjective + than → comparative."],
        ["The mountains are quieter than the coast in summer.", 3, "short adjective + -er + than → comparative."]
      ],
      scramble: [
        "I really enjoy watching soccer with friends.",
        "I got into hiking a few years ago.",
        "I have been to an important final.",
        "Watching live is more exciting than watching on TV.",
        "I try to make the most of my spare time.",
        "I am drawn to quiet places by the sea."
      ],
      special: "rather"
    },

    association: {
      label: "Association",
      pairs: [
        ["be a member of", "être membre de"], ["join", "adhérer"], ["get involved in", "s’impliquer dans"],
        ["committee", "comité"], ["a themed evening", "une soirée à thème"], ["a guided tasting", "une dégustation commentée"],
        ["exchange ideas", "échanger des idées"], ["share knowledge", "partager ses connaissances"], ["a welcoming atmosphere", "une ambiance conviviale"],
        ["a rewarding experience", "une expérience enrichissante"], ["contribute to", "contribuer à"]
      ],
      buckets: [
        ["Present simple", "how the club works", "fonctionnement"],
        ["Past simple", "why / when you joined", "quand vous avez adhéré"],
        ["Present perfect", "what you have gained", "ce que vous avez acquis"],
        ["Present perfect continuous", "recent ongoing activity", "activité récente en cours"]
      ],
      sort: [
        ["The club meets once a month.", 0, "A regular arrangement → present simple (meets)."],
        ["Each member brings a bottle to share.", 0, "How things normally work → present simple (brings)."],
        ["I joined the association three years ago.", 1, "“three years ago” → past simple (joined)."],
        ["A friend invited me to my first tasting.", 1, "One finished event → past simple (invited)."],
        ["I have learned a lot about different regions.", 2, "A result you still have today → present perfect."],
        ["We have organised several themed evenings.", 2, "Achievements up to now, no date → present perfect."],
        ["I have been helping with the newsletter recently.", 3, "An activity that started recently and continues → have been + -ing."],
        ["We have been planning a trip to Burgundy.", 3, "Ongoing preparation up to now → present perfect continuous."]
      ],
      scramble: [
        "I am a member of a wine-tasting association.",
        "I joined because I wanted to share an interest.",
        "We organise a themed evening every month.",
        "I have learned a lot from other members.",
        "I have been helping with the events recently.",
        "There is a really welcoming atmosphere."
      ],
      special: "pitch"
    },

    tasting: {
      label: "Wine tasting",
      pairs: [
        ["deep ruby", "rubis soutenu"], ["straw-coloured", "jaune paille"], ["clear / bright", "limpide / brillant"],
        ["the nose", "le nez"], ["a hint of…", "une légère note de…"], ["citrus", "agrumes"], ["spicy", "épicé"],
        ["dry", "sec"], ["crisp", "vif"], ["smooth", "souple"], ["full-bodied", "corsé"], ["lingering", "persistant"],
        ["well-balanced", "bien équilibré"], ["pair well with", "bien s’accorder avec"]
      ],
      buckets: [
        ["👁 Look", "colour & clarity", "couleur, limpidité"],
        ["👃 Nose", "aromas", "arômes"],
        ["👅 Palate", "taste & texture", "goût, texture"],
        ["🍽 Finish & pairing", "aftertaste & food", "finale, accord"]
      ],
      sort: [
        ["It has a deep ruby colour.", 0, "Colour → the first step: look."],
        ["It looks clear and bright.", 0, "“looks” + clarity → look."],
        ["I can smell red berries.", 1, "“smell” → the nose."],
        ["There’s a hint of vanilla on the nose.", 1, "“on the nose” = aromas."],
        ["It feels crisp, with lively acidity.", 2, "“feels” + acidity → the palate."],
        ["The tannins are soft and smooth.", 2, "Tannins = texture in the mouth → palate."],
        ["It has a long, lingering finish.", 3, "“finish” = what stays after you swallow."],
        ["It would pair well with roast chicken.", 3, "Food suggestion → pairing."]
      ],
      scramble: [
        "This wine has a deep ruby colour.",
        "I notice a hint of red berries.",
        "It feels crisp, with lively acidity.",
        "This glass is lighter than the first one.",
        "It would pair well with grilled fish.",
        "It has a long, lingering finish."
      ],
      special: "wheel"
    },

    connect: {
      label: "Keep talking",
      pairs: [
        ["What got you interested in…?", "Qu’est-ce qui vous a donné envie de… ?"], ["Tell me more about…", "Parlez-moi de…"],
        ["What do you enjoy most about…?", "Qu’appréciez-vous le plus… ?"], ["That sounds rewarding.", "Ça a l’air enrichissant."],
        ["Could you clarify…?", "Pourriez-vous préciser… ?"], ["As far as we know…", "À notre connaissance…"],
        ["It appears that…", "Il semble que…"], ["Would you mind + -ing?", "Cela vous dérangerait-il de… ?"],
        ["From your perspective…", "De votre point de vue…"], ["Just to recap…", "Pour récapituler…"]
      ],
      buckets: [
        ["Open question", "keeps people talking", "question ouverte"],
        ["Indirect question", "polite & professional", "question indirecte"],
        ["Fact vs hypothesis", "careful about certainty", "fait ou hypothèse"],
        ["First conditional", "agreed next step", "condition réelle"]
      ],
      sort: [
        ["What do you enjoy most about it?", 0, "Starts with What and invites a long answer → open question."],
        ["How did you get involved?", 0, "How… invites a story → open question."],
        ["Could you tell me when the results will be ready?", 1, "Could you tell me + statement word order → indirect question."],
        ["Do you know where the report is?", 1, "“where the report is” (not “where is”) → indirect question."],
        ["As far as we know, the issue is limited to one batch.", 2, "“As far as we know” signals what is known so far."],
        ["The fixture may be involved, but we haven’t confirmed it.", 2, "“may” + “haven’t confirmed” separates hypothesis from fact."],
        ["If the test confirms it, we will change the supplier.", 3, "If + present, will + base → first conditional."],
        ["If we get the data today, we can decide tomorrow.", 3, "If + present, can + base → a realistic next step."]
      ],
      scramble: [
        "What got you interested in wine?",
        "Could you tell me when the meeting starts?",
        "As far as we know, the issue is limited.",
        "If we receive the data today, we can decide tomorrow.",
        "Just to recap, we will repeat the check.",
        "Would you mind sending me the results?"
      ],
      special: "rally"
    }
  };

  /* ---------- special game data ---------- */
  const DICE = {
    who: ["my parents", "my brother", "my sister", "my cousins", "my grandparents", "the whole family"],
    when: [
      { label: "every Sunday", tense: "Present simple", make: (w, p) => `I usually ${w.base} with ${p} on Sundays.`, follow: "How about you? What do you usually do on Sundays?" },
      { label: "once a month", tense: "Present simple", make: (w, p) => `I ${w.base} with ${p} about once a month.`, follow: "That’s nice. Is it always at the same place?" },
      { label: "last weekend", tense: "Past simple", make: (w, p) => `Last weekend, I ${w.past} with ${p}.`, follow: "Oh, lovely! What was the best part?" },
      { label: "last summer", tense: "Past simple", make: (w, p) => `Last summer, I ${w.past} with ${p}, and we had a great time.`, follow: "Where did you go?" },
      { label: "when I was a child", tense: "Used to", make: (w, p) => `When I was a child, I used to ${w.base} with ${p}.`, follow: "Do you still do that today?" },
      { label: "over the years", tense: "Present perfect", make: (w, p) => `Over the years, I have ${w.pp} with ${p} many times.`, follow: "Has it become a family tradition?" }
    ],
    what: [
      { icon: "🍽", base: "share a big meal", past: "shared a big meal", pp: "shared a big meal" },
      { icon: "🚶", base: "go for a long walk", past: "went for a long walk", pp: "gone for a long walk" },
      { icon: "🎂", base: "celebrate a birthday", past: "celebrated a birthday", pp: "celebrated a birthday" },
      { icon: "⚽", base: "watch a soccer match", past: "watched a soccer match", pp: "watched a soccer match" },
      { icon: "📞", base: "catch up on the phone", past: "caught up on the phone", pp: "caught up on the phone" },
      { icon: "🚗", base: "take a short trip", past: "took a short trip", pp: "taken a short trip" }
    ]
  };

  const RATHER = [
    ["watch a big match in the stadium", "watch it at home with friends", "I’d rather watch it in the stadium, because the atmosphere is much more exciting than on TV."],
    ["visit a big city", "explore the countryside", "I’d rather explore the countryside, because it’s quieter and more relaxing than a big city."],
    ["play soccer", "watch soccer", "I’d rather play, because it’s more fun to be part of the game than to watch it."],
    ["travel by train", "travel by car", "I’d rather travel by train, because it’s more comfortable and I can read or look at the view."],
    ["spend a weekend at the beach", "spend a weekend in the mountains", "I’d rather go to the mountains, because the air is fresher and the walks are more beautiful."],
    ["try a new hobby", "get better at an old one", "I’d rather try something new, because I enjoy discovering things I don’t know yet."],
    ["plan every detail of a trip", "improvise", "I’d rather plan the main things and improvise the rest. It’s more relaxing that way."],
    ["go to a concert", "go to a match", "I’d rather go to a match, because the crowd is louder and the result is unpredictable."],
    ["go back to the United States", "discover a completely new country", "I’d rather go back to the United States, because there’s so much more I’d like to see."],
    ["visit a wine region in Italy", "visit one in Portugal", "I’d rather visit Portugal, because I’d love to taste wines I know less well."]
  ];

  const PITCH = [
    { who: "🇺🇸 A new U.S. colleague, at lunch", model: "I’m a member of a local wine-tasting association. We meet regularly to taste wines from different regions and exchange ideas. There’s a really welcoming atmosphere, and I’ve learned a lot. Would you like to come along to one of our themed evenings?" },
    { who: "🧑‍🍳 A neighbour who loves cooking", model: "You’d probably enjoy our wine-tasting club. We often organise themed evenings where we match wines with food. It’s a great way to share knowledge and discover new pairings. Do you have a favourite dish to serve with wine?" },
    { who: "🙋 Someone who knows nothing about wine", model: "Don’t worry, you don’t need to be an expert! Our association welcomes beginners. We do guided tastings, and someone explains everything step by step. It’s relaxed and genuinely rewarding." },
    { who: "💼 Your manager, at a team event", model: "Outside work, I’m involved in a wine-tasting association. I help with some of the events, which has been a rewarding experience. It has also taught me to explain things simply to people with different backgrounds." }
  ];
  const PITCH_WORDS = ["be a member of", "join", "get involved in", "a themed evening", "a guided tasting", "exchange ideas", "share knowledge", "a welcoming atmosphere", "a rewarding experience", "contribute to"];

  const WHEEL = {
    white: {
      colour: ["pale straw", "pale lemon", "golden"],
      aroma: ["citrus", "green apple", "white flowers", "peach", "fresh herbs"],
      texture: ["crisp, with lively acidity", "smooth and round"],
      pairing: ["grilled fish", "goat’s cheese", "seafood", "a creamy chicken dish"]
    },
    red: {
      colour: ["pale ruby", "deep ruby", "deep purple"],
      aroma: ["red berries", "black cherry", "spice", "vanilla", "plum"],
      texture: ["soft, smooth tannins", "firm tannins"],
      pairing: ["roast lamb", "a mushroom risotto", "grilled vegetables", "a hard cheese"]
    },
    body: ["light", "medium-bodied", "full-bodied"],
    finish: ["short, fresh", "pleasant, medium-length", "long, lingering"]
  };

  const RALLY = [
    ["I’ve just come back from a week in Portugal.", "Lovely! What was the highlight of your trip?", ["Did you like it?", "OK. Is the meeting at two?"]],
    ["I’ve started running at the weekend.", "That’s great! What got you interested in running?", ["Oh. I prefer soccer.", "Is it hard?"]],
    ["Our team finally solved the calibration issue.", "Great news! Could you walk me through what you found?", ["Finally!", "Who caused it?"]],
    ["My daughter is learning the piano.", "How lovely! How long has she been playing?", ["The piano is expensive.", "Is she good?"]],
    ["I’m part of a cycling club.", "That sounds fun. What do you enjoy most about it?", ["I don’t cycle.", "Cycling. OK."]],
    ["The latest readings are slightly different from last week.", "Could you clarify which readings have changed?", ["That’s not possible.", "Different. Hmm."]],
    ["We went to a great restaurant in Lyon last weekend.", "Oh, nice! What did you have?", ["Lyon is far.", "Was it expensive?"]],
    ["I think we should repeat the test before deciding.", "From your perspective, what would a second test show us?", ["No, we decide now.", "Why?"]],
    ["I watched the match last night!", "Me too! What did you think of the second half?", ["Matches are boring.", "OK."]],
    ["So, to sum up, we’ll check the fixture tomorrow.", "Just to recap — who will send the results, and by when?", ["OK, bye.", "Whatever you think."]]
  ];
  const RALLY_TIPS = [
    "A yes/no question can stop the ball. Look for an open question that shows interest.",
    "This changes the subject or sounds abrupt. Pick the reply that keeps the focus on the other person.",
    "Short replies close the rally. The best pass is open, friendly and specific."
  ];

  /* ---------------------------------------------------------
     RUNTIME STATE (per stage, per page load)
     --------------------------------------------------------- */
  const run = {};

  function best(stage, game) { return gs.best[stage]?.[game] ?? 0; }
  function setBest(stage, game, stars) {
    gs.best[stage] ??= {};
    if (stars > (gs.best[stage][game] ?? 0)) gs.best[stage][game] = stars;
    saveGames();
  }
  function addSpecial(stage) {
    gs.special[stage] = (gs.special[stage] ?? 0) + 1;
    saveGames();
  }
  function stageStars(stage) {
    return ["match", "sort", "scramble"].reduce((t, g) => t + best(stage, g), 0) + Math.min(3, gs.special[stage] ?? 0);
  }
  window.thomasGameSummary = () => Object.keys(DATA).map((stage) => ({ stage: DATA[stage].label, stars: stageStars(stage), max: 12 }));

  function celebrate(zone, text) {
    const burst = document.createElement("div");
    burst.className = "game-burst";
    burst.setAttribute("aria-hidden", "true");
    burst.innerHTML = Array.from({ length: 18 }, (_, i) => `<span style="--i:${i};--x:${Math.round(Math.random() * 240 - 120)}px">${pick(["⭐", "🎉", "✨", "🏆", "⚽", "🍷"])}</span>`).join("");
    zone.append(burst);
    setTimeout(() => burst.remove(), 1700);
    const live = zone.querySelector(".game-live");
    if (live) live.textContent = text;
    refreshHeader(zone);
  }

  function refreshHeader(zone) {
    const stage = zone.dataset.stage;
    zone.querySelector(".game-total").textContent = `${stageStars(stage)} / 12 ★`;
    zone.querySelectorAll(".game-tab").forEach((tab) => {
      const g = tab.dataset.game;
      const small = tab.querySelector("small");
      if (!small) return;
      small.textContent = g === "special" ? `${Math.min(3, gs.special[stage] ?? 0)}/3 ★` : starText(best(stage, g));
    });
  }

  /* ---------------------------------------------------------
     SHELL
     --------------------------------------------------------- */
  const SPECIAL_NAMES = {
    dice: ["🎲", "Story dice"], rather: ["🤔", "Would you rather?"], pitch: ["🎤", "30-second pitch"],
    wheel: ["🍷", "Wine wheel"], rally: ["⚽", "Keep the rally going"]
  };

  function shell(zone) {
    const stage = zone.dataset.stage;
    const d = DATA[stage];
    const [icon, name] = SPECIAL_NAMES[d.special];
    zone.innerHTML = `
      <div class="game-head">
        <div><p class="game-kicker">GAME ZONE · ${esc(d.label.toUpperCase())}</p>
        <p class="game-sub">Four short games with today’s language. Play in any order, as often as you like.</p></div>
        <div class="game-total" title="Stars earned in this stage">0 / 12 ★</div>
      </div>
      <div class="game-tabs" role="tablist" aria-label="Games">
        <button class="game-tab" role="tab" type="button" data-game="match" aria-selected="true">🃏 <span>Memory match</span><small></small></button>
        <button class="game-tab" role="tab" type="button" data-game="sort" aria-selected="false">🗂 <span>Sort it!</span><small></small></button>
        <button class="game-tab" role="tab" type="button" data-game="scramble" aria-selected="false">🧩 <span>Sentence builder</span><small></small></button>
        <button class="game-tab" role="tab" type="button" data-game="special" aria-selected="false">${icon} <span>${esc(name)}</span><small></small></button>
      </div>
      <div class="game-stage" role="tabpanel"></div>
      <p class="game-live sr-only" aria-live="polite"></p>`;
    run[stage] = { tab: "match" };
    refreshHeader(zone);
    render(zone);
  }

  function render(zone) {
    const stage = zone.dataset.stage;
    const tab = run[stage].tab;
    zone.querySelectorAll(".game-tab").forEach((t) => t.setAttribute("aria-selected", String(t.dataset.game === tab)));
    const panel = zone.querySelector(".game-stage");
    if (tab === "match") panel.innerHTML = matchView(stage);
    if (tab === "sort") panel.innerHTML = sortView(stage);
    if (tab === "scramble") panel.innerHTML = scrambleView(stage);
    if (tab === "special") panel.innerHTML = specialView(stage);
  }

  /* ---------------------------------------------------------
     1 · MEMORY MATCH
     --------------------------------------------------------- */
  function newMatch(stage) {
    const pairs = shuffle(DATA[stage].pairs).slice(0, 6);
    const cards = shuffle(pairs.flatMap(([en, fr], id) => [{ id, side: "en", text: en }, { id, side: "fr", text: fr }]));
    run[stage].match = { cards, open: [], done: new Set(), moves: 0, lock: false, pairs };
  }
  function matchView(stage) {
    if (!run[stage].match) newMatch(stage);
    const m = run[stage].match;
    const finished = m.done.size === m.pairs.length;
    return `<div class="game-intro"><strong>Find the six pairs.</strong> Turn over two cards: an English expression and its French meaning. Fewer moves = more stars.
      <span class="game-meta">Moves: <b>${m.moves}</b> · Pairs: <b>${m.done.size}/6</b> · Best: ${starText(best(stage, "match"))}</span></div>
      <div class="memory-grid">${m.cards.map((c, i) => {
        const up = m.open.includes(i) || m.done.has(c.id);
        return `<button type="button" class="memory-card ${up ? "up" : ""} ${m.done.has(c.id) ? "matched" : ""} side-${c.side}" data-mcard="${i}" ${m.done.has(c.id) ? "disabled" : ""} aria-label="${up ? esc(c.text) : "Hidden card " + (i + 1)}">
          <span class="memory-back" aria-hidden="true">?</span><span class="memory-face">${c.side === "en" ? "🇬🇧 " : "🇫🇷 "}${esc(c.text)}</span></button>`;
      }).join("")}</div>
      ${m.done.size ? `<div class="matched-list"><strong>Matched — listen and say a sentence with each one:</strong> ${m.pairs.filter((_, id) => m.done.has(id)).map(([en]) => listen(en.replace("…", "").replace("+ -ing", ""), "🔊 " + en)).join(" ")}</div>` : ""}
      ${finished ? `<div class="game-win">🏆 All pairs in <b>${m.moves}</b> moves — ${starText(matchStars(m.moves))}<br><em>Speaking bonus:</em> choose two expressions and use them in one sentence about your life.</div>` : ""}
      <div class="game-actions"><button class="button" type="button" data-gact="match-new">🔀 New round</button></div>`;
  }
  const matchStars = (moves) => (moves <= 9 ? 3 : moves <= 13 ? 2 : 1);
  function flip(zone, stage, i) {
    const m = run[stage].match;
    if (m.lock || m.open.includes(i) || m.done.has(m.cards[i].id)) return;
    m.open.push(i);
    if (m.open.length === 2) {
      m.moves++;
      const [a, b] = m.open.map((k) => m.cards[k]);
      if (a.id === b.id && a.side !== b.side) {
        m.done.add(a.id);
        m.open = [];
        if (m.done.size === m.pairs.length) {
          setBest(stage, "match", matchStars(m.moves));
          render(zone);
          celebrate(zone, `All pairs found in ${m.moves} moves.`);
          return;
        }
        zone.querySelector(".game-live").textContent = `Pair found: ${a.side === "en" ? a.text : b.text}.`;
      } else {
        m.lock = true;
        render(zone);
        setTimeout(() => { m.open = []; m.lock = false; render(zone); }, 1100);
        return;
      }
    }
    render(zone);
  }

  /* ---------------------------------------------------------
     2 · SORT IT!
     --------------------------------------------------------- */
  function newSort(stage) {
    run[stage].sort = { order: shuffle(DATA[stage].sort.map((_, i) => i)), pos: 0, right: 0, placed: [], answered: null };
  }
  function sortView(stage) {
    if (!run[stage].sort) newSort(stage);
    const s = run[stage].sort;
    const d = DATA[stage];
    const total = d.sort.length;
    if (s.pos >= total) {
      const stars = s.right >= 8 ? 3 : s.right >= 6 ? 2 : 1;
      return `<div class="game-win">🗂 Finished! <b>${s.right} / ${total}</b> on the first try — ${starText(stars)}</div>
        ${bucketBoard(stage, s)}
        <div class="game-actions"><button class="button primary" type="button" data-gact="sort-new">🔁 Play again</button></div>`;
    }
    const item = d.sort[s.order[s.pos]];
    const a = s.answered;
    return `<div class="game-intro"><strong>Where does this sentence belong?</strong> Read it, find the clue word, then choose the right box.
        <span class="game-meta">Card <b>${s.pos + 1}/${total}</b> · First-try correct: <b>${s.right}</b> · Best: ${starText(best(stage, "sort"))}</span></div>
      <div class="sort-card"><p>“${esc(item[0])}”</p>${listen(item[0])}</div>
      <div class="sort-buttons">${d.buckets.map(([name, sub, fr], i) => {
        let cls = "";
        if (a && i === item[1]) cls = "good";
        else if (a && a.tries.includes(i)) cls = "bad";
        return `<button type="button" class="sort-bucket ${cls}" data-sort="${i}" ${a?.done ? "disabled" : ""}><strong>${esc(name)}</strong><span>${esc(sub)}</span><span class="fr" lang="fr">${esc(fr)}</span></button>`;
      }).join("")}</div>
      ${a ? `<p class="feedback ${a.done ? "correct" : "incorrect"}">${a.done ? "✔ Yes! " + esc(item[2]) : "Not this box — look again at the time word or the verb form."}</p>` : ""}
      ${a?.done ? `<div class="game-actions"><button class="button primary" type="button" data-gact="sort-next">Next card →</button></div>` : ""}
      ${bucketBoard(stage, s)}`;
  }
  function bucketBoard(stage, s) {
    const d = DATA[stage];
    return `<div class="bucket-board">${d.buckets.map(([name], i) => `<div class="bucket-col"><h5>${esc(name)}</h5>${s.placed.filter((p) => d.sort[p][1] === i).map((p) => `<p>${esc(d.sort[p][0])}</p>`).join("") || "<p class=\"empty\">…</p>"}</div>`).join("")}</div>`;
  }
  function sortChoose(zone, stage, b) {
    const s = run[stage].sort;
    const item = DATA[stage].sort[s.order[s.pos]];
    s.answered ??= { tries: [], done: false };
    if (s.answered.done) return;
    if (b === item[1]) {
      if (!s.answered.tries.length) s.right++;
      s.answered.done = true;
      s.placed.push(s.order[s.pos]);
    } else if (!s.answered.tries.includes(b)) s.answered.tries.push(b);
    render(zone);
  }
  function sortNext(zone, stage) {
    const s = run[stage].sort;
    s.pos++;
    s.answered = null;
    if (s.pos >= DATA[stage].sort.length) {
      const stars = s.right >= 8 ? 3 : s.right >= 6 ? 2 : 1;
      setBest(stage, "sort", stars);
      render(zone);
      celebrate(zone, `Sorting finished: ${s.right} correct on the first try.`);
      return;
    }
    render(zone);
  }

  /* ---------------------------------------------------------
     3 · SENTENCE BUILDER (scramble)
     --------------------------------------------------------- */
  function newScramble(stage) {
    run[stage].scr = { order: shuffle(DATA[stage].scramble.map((_, i) => i)), pos: 0, firstTry: 0, built: [], pool: [], state: "play", tries: 0 };
    loadScramble(stage);
  }
  function loadScramble(stage) {
    const r = run[stage].scr;
    const words = DATA[stage].scramble[r.order[r.pos]].split(" ");
    let pool = shuffle(words.map((w, i) => ({ w, i })));
    if (pool.every((t, k) => t.i === k) && pool.length > 1) pool = pool.reverse();
    r.pool = pool; r.built = []; r.state = "play"; r.tries = 0; r.hint = 0;
  }
  function scrambleView(stage) {
    if (!run[stage].scr) newScramble(stage);
    const r = run[stage].scr;
    const list = DATA[stage].scramble;
    if (r.pos >= list.length) {
      const stars = r.firstTry >= 5 ? 3 : r.firstTry >= 3 ? 2 : 1;
      return `<div class="game-win">🧩 All ${list.length} sentences built! First try: <b>${r.firstTry}</b> — ${starText(stars)}</div>
        <div class="game-actions"><button class="button primary" type="button" data-gact="scr-new">🔁 Play again</button></div>`;
    }
    const target = list[r.order[r.pos]];
    const solved = r.state === "ok";
    return `<div class="game-intro"><strong>Tap the words in the right order.</strong> Tap a word in your sentence to send it back.
        <span class="game-meta">Sentence <b>${r.pos + 1}/${list.length}</b> · First try: <b>${r.firstTry}</b> · Best: ${starText(best(stage, "scramble"))}</span></div>
      <div class="scr-line ${solved ? "solved" : ""} ${r.state === "no" ? "shake" : ""}" aria-label="Your sentence">${r.built.map((t, k) => `<button type="button" class="scr-tile in" data-scrout="${k}" ${solved ? "disabled" : ""}>${esc(t.w)}</button>`).join("") || "<span class=\"scr-placeholder\">Your sentence appears here…</span>"}</div>
      <div class="scr-pool">${r.pool.map((t, k) => `<button type="button" class="scr-tile" data-scrin="${k}">${esc(t.w)}</button>`).join("")}</div>
      ${r.hint ? `<p class="feedback">💡 It starts: <b>${esc(target.split(" ").slice(0, r.hint).join(" "))} …</b></p>` : ""}
      ${r.state === "no" ? `<p class="feedback incorrect">Almost — check the word order. Tip: subject → verb → the rest; time words often go first or last.</p>` : ""}
      ${solved ? `<p class="feedback correct">✔ Perfect! Now say it aloud twice — then change one detail to make it true for you.</p>${listen(target, "🔊 Hear it")}` : ""}
      <div class="game-actions">
        ${solved ? `<button class="button primary" type="button" data-gact="scr-next">Next sentence →</button>` : `
        <button class="button primary" type="button" data-gact="scr-check" ${r.pool.length ? "disabled" : ""}>Check</button>
        <button class="button" type="button" data-gact="scr-hint">💡 Hint</button>
        <button class="button quiet" type="button" data-gact="scr-clear">Clear</button>`}
      </div>`;
  }
  function scrCheck(zone, stage) {
    const r = run[stage].scr;
    const target = DATA[stage].scramble[r.order[r.pos]];
    const attempt = r.built.map((t) => t.w).join(" ");
    if (attempt === target) {
      r.state = "ok";
      if (r.tries === 0 && !r.hint) r.firstTry++;
      render(zone);
      zone.querySelector(".game-live").textContent = "Correct sentence.";
    } else {
      r.tries++;
      r.state = "no";
      render(zone);
    }
  }
  function scrNext(zone, stage) {
    const r = run[stage].scr;
    r.pos++;
    if (r.pos >= DATA[stage].scramble.length) {
      setBest(stage, "scramble", r.firstTry >= 5 ? 3 : r.firstTry >= 3 ? 2 : 1);
      render(zone);
      celebrate(zone, "All sentences built.");
      return;
    }
    loadScramble(stage);
    render(zone);
  }
  function scrHint(zone, stage) {
    const r = run[stage].scr;
    const target = DATA[stage].scramble[r.order[r.pos]].split(" ");
    r.hint = Math.min(target.length - 1, r.hint + 1);
    // put the first `hint` words in place automatically
    const all = [...r.built, ...r.pool];
    const used = new Set();
    r.built = target.slice(0, r.hint).map((w) => { const t = all.find((x) => x.w === w && !used.has(x)); used.add(t); return t; });
    r.pool = all.filter((t) => !used.has(t));
    r.state = "play";
    render(zone);
  }

  /* ---------------------------------------------------------
     4 · SPECIAL GAMES
     --------------------------------------------------------- */
  function specialView(stage) {
    const type = DATA[stage].special;
    return { dice: diceView, rather: ratherView, pitch: pitchView, wheel: wineView, rally: rallyView }[type](stage);
  }
  const speakDone = (label = "✅ I said it aloud! (+★)") => `<button class="button primary" type="button" data-gact="said">${label}</button>`;
  const specialMeta = (stage) => `<span class="game-meta">Speaking turns completed: <b>${gs.special[stage] ?? 0}</b> (3 = full stars)</span>`;

  /* --- Story dice (family) --- */
  function diceView(stage) {
    const r = run[stage].dice;
    const intro = `<div class="game-intro"><strong>Roll the three dice and tell a mini-story.</strong> The <em>WHEN</em> die decides the tense. Speak for 20–40 seconds, then compare with the example.${specialMeta(stage)}</div>`;
    if (!r) return `${intro}<div class="dice-row">${["WHO", "WHEN", "WHAT"].map((l) => `<div class="die"><small>${l}</small><b>?</b></div>`).join("")}</div>
      <div class="game-actions"><button class="button primary big" type="button" data-gact="dice-roll">🎲 Roll the dice</button></div>`;
    const example = r.when.make(r.what, r.who);
    return `${intro}<div class="dice-row ${r.rolling ? "rolling" : ""}">
        <div class="die"><small>WHO</small><b>👨‍👩‍👧 ${esc(r.who)}</b></div>
        <div class="die"><small>WHEN</small><b>🗓 ${esc(r.when.label)}</b></div>
        <div class="die"><small>WHAT</small><b>${r.what.icon} ${esc(r.what.base)}</b></div></div>
      <div class="dice-task"><span class="focus-pill">Tense: ${esc(r.when.tense)}</span>
        <p><strong>Your turn:</strong> Say 2–3 sentences. Add <em>where</em>, <em>why</em> or <em>how it felt</em>. Not true for you? Change the person or the activity — that’s part of the game!</p>
        <p class="fr" lang="fr">Le dé « WHEN » indique le temps à utiliser. Adaptez les détails à votre vie.</p></div>
      <details class="game-model"><summary>Show an example</summary><p>${esc(example)}</p>${listen(example)}</details>
      <div class="followup"><strong>Bonus — your partner asks:</strong> “${esc(r.when.follow)}” ${listen(r.when.follow, "🔊")}</div>
      <div class="game-actions">${speakDone()}<button class="button" type="button" data-gact="dice-roll">🎲 Roll again</button></div>`;
  }
  function diceRoll(zone, stage) {
    run[stage].dice = { who: pick(DICE.who), when: pick(DICE.when), what: pick(DICE.what), rolling: true };
    render(zone);
    setTimeout(() => { if (run[stage].dice) run[stage].dice.rolling = false; zone.querySelector(".dice-row")?.classList.remove("rolling"); }, 600);
  }

  /* --- Would you rather? (activities) --- */
  function ratherView(stage) {
    run[stage].rather ??= { order: shuffle(RATHER.map((_, i) => i)), pos: 0 };
    const r = run[stage].rather;
    const [a, b, model] = RATHER[r.order[r.pos % RATHER.length]];
    const q = `Would you rather ${a} or ${b}?`;
    return `<div class="game-intro"><strong>Choose — and explain why with a comparative.</strong> There is no wrong answer; the reason is what counts!${specialMeta(stage)}</div>
      <div class="rather-card"><p class="rather-q">${esc(q)}</p>${listen(q, "🔊 Hear the question")}
        <div class="rather-options"><span>🅰 ${esc(a)}</span><em>or</em><span>🅱 ${esc(b)}</span></div></div>
      <div class="response-build"><strong>Frame:</strong> I’d rather … because it’s more … / …-er than … <br><strong>Upgrade:</strong> add <em>“although…”</em> to show the other side.</div>
      <details class="game-model"><summary>Show a sample answer</summary><p>${esc(model)}</p>${listen(model)}</details>
      <div class="followup"><strong>Now ask back:</strong> “What about you? Which would you choose?”</div>
      <div class="game-actions">${speakDone()}<button class="button" type="button" data-gact="rather-next">🔀 Next card</button></div>`;
  }

  /* --- 30-second pitch (association) --- */
  function pitchView(stage) {
    const r = run[stage].pitch;
    const intro = `<div class="game-intro"><strong>Present your association in 30 seconds.</strong> Draw a listener and three must-use expressions. Tick each one when you say it.${specialMeta(stage)}</div>`;
    if (!r) return `${intro}<div class="game-actions"><button class="button primary big" type="button" data-gact="pitch-draw">🎤 Draw a listener</button></div>`;
    return `${intro}<div class="pitch-card"><small>YOU ARE TALKING TO…</small><p>${esc(r.aud.who)}</p></div>
      <div class="pitch-words">${r.words.map((w, i) => `<label class="pitch-chip"><input type="checkbox" data-pitchword="${i}" ${r.ticked[i] ? "checked" : ""}> ${esc(w)}</label>`).join("")}</div>
      <div class="pitch-timer"><span class="pitch-clock">${r.left}s</span><div class="pitch-bar"><i style="width:${(r.left / 30) * 100}%"></i></div>
        <button class="button" type="button" data-gact="pitch-timer">${r.running ? "⏸ Pause" : r.left === 30 ? "▶ Start 30 s" : r.left === 0 ? "↺ Restart" : "▶ Resume"}</button></div>
      ${r.left === 0 ? `<p class="feedback correct">⏰ Time! ${r.ticked.filter(Boolean).length}/3 expressions used.</p>` : ""}
      <details class="game-model"><summary>Show a model pitch for this listener</summary><p>${esc(r.aud.model)}</p>${listen(r.aud.model)}</details>
      <div class="game-actions">${speakDone()}<button class="button" type="button" data-gact="pitch-draw">🔀 New listener</button></div>`;
  }
  function pitchDraw(zone, stage) {
    stopPitch(stage);
    run[stage].pitch = { aud: pick(PITCH), words: shuffle(PITCH_WORDS).slice(0, 3), ticked: [false, false, false], left: 30, running: false };
    render(zone);
  }
  function stopPitch(stage) {
    const r = run[stage].pitch;
    if (r?.interval) { clearInterval(r.interval); r.interval = null; r.running = false; }
  }
  function pitchTimer(zone, stage) {
    const r = run[stage].pitch;
    if (r.running) { stopPitch(stage); render(zone); return; }
    if (r.left === 0) r.left = 30;
    r.running = true;
    r.interval = setInterval(() => {
      r.left = Math.max(0, r.left - 1);
      if (r.left === 0) { stopPitch(stage); render(zone); zone.querySelector(".game-live").textContent = "Time is up."; return; }
      const clock = zone.querySelector(".pitch-clock");
      const bar = zone.querySelector(".pitch-bar i");
      if (clock) clock.textContent = `${r.left}s`;
      if (bar) bar.style.width = `${(r.left / 30) * 100}%`;
    }, 1000);
    render(zone);
  }

  /* --- Wine wheel (tasting) --- */
  function spinWine() {
    const type = Math.random() < 0.5 ? "white" : "red";
    const p = WHEEL[type];
    const aromas = shuffle(p.aroma).slice(0, 2);
    return {
      type, colour: pick(p.colour), aroma: aromas[0], aroma2: aromas[1], texture: pick(p.texture),
      bodyIndex: Math.floor(Math.random() * 3), finish: pick(WHEEL.finish), pairing: pick(p.pairing)
    };
  }
  function wineText(w) {
    const body = WHEEL.body[w.bodyIndex];
    const feel = w.type === "red" ? `It feels ${body}, with ${w.texture}.` : `It feels ${body} and ${w.texture}.`;
    return `This wine has a ${w.colour} colour. On the nose, I notice ${w.aroma}, with a hint of ${w.aroma2}. ${feel} It has a ${w.finish} finish, and I think it would pair well with ${w.pairing}.`;
  }
  function wineSimple(w) {
    return `It’s a ${w.type} wine. It smells a bit like ${w.aroma}. In the mouth, it feels ${w.bodyIndex === 0 ? "light and fresh" : w.bodyIndex === 1 ? "balanced — not too light, not too heavy" : "rich and powerful"}. I think it would be lovely with ${w.pairing}.`;
  }
  function wineCompare(prev, w) {
    if (!prev) return "";
    if (prev.type !== w.type) return `Unlike the first glass, this one is a ${w.type} wine, so it is ${w.type === "red" ? "darker and has tannins" : "lighter in colour and fresher"}.`;
    if (w.bodyIndex > prev.bodyIndex) return `This glass is fuller-bodied than the first one, and it smells more of ${w.aroma}.`;
    if (w.bodyIndex < prev.bodyIndex) return `This glass is lighter than the first one, and the finish is ${w.finish.includes("long") ? "longer" : "fresher"}.`;
    return `Both glasses are ${WHEEL.body[w.bodyIndex]}, but this one has more ${w.aroma} on the nose.`;
  }
  function wineView(stage) {
    const r = run[stage].wheel;
    const intro = `<div class="game-intro"><strong>Spin a mystery glass and describe it like a pro.</strong> Follow the four steps: look → nose → palate → finish & pairing. Spin twice to practise comparisons!${specialMeta(stage)}</div>`;
    if (!r) return `${intro}<div class="wine-glass-wrap"><div class="wine-glass empty">🍷</div></div>
      <div class="game-actions"><button class="button primary big" type="button" data-gact="wine-spin">🎡 Spin the wine wheel</button></div>`;
    const w = r.now;
    const body = WHEEL.body[w.bodyIndex];
    const cmp = wineCompare(r.prev, w);
    return `${intro}<div class="wine-glass-wrap"><div class="wine-glass ${w.type} ${r.spinning ? "spin" : ""}" aria-hidden="true">${w.type === "red" ? "🍷" : "🥂"}</div>
        <div class="wine-tags">
          <span>👁 ${esc(w.colour)}</span><span>👃 ${esc(w.aroma)} + a hint of ${esc(w.aroma2)}</span>
          <span>👅 ${esc(body)} · ${esc(w.texture)}</span><span>⏳ ${esc(w.finish)} finish</span><span>🍽 ${esc(w.pairing)}</span>
        </div></div>
      <div class="dice-task"><p><strong>Your turn:</strong> Describe this glass in four sentences, one for each step. ${r.prev ? "<strong>Then compare</strong> it with the previous glass." : ""}</p></div>
      <div class="turn-model-pair">
        <details><summary>For a beginner friend (simple)</summary><p>${esc(wineSimple(w))}</p>${listen(wineSimple(w))}</details>
        <details><summary>Like a confident taster (B1+/B2)</summary><p>${esc(wineText(w))}</p>${listen(wineText(w))}</details>
      </div>
      ${cmp ? `<div class="followup"><strong>Compare with the first glass:</strong> ${esc(cmp)} ${listen(cmp, "🔊")}</div>` : ""}
      <div class="game-actions">${speakDone()}<button class="button" type="button" data-gact="wine-spin">🎡 Spin another glass</button></div>`;
  }
  function wineSpin(zone, stage) {
    const r = run[stage].wheel;
    run[stage].wheel = { prev: r?.now ?? null, now: spinWine(), spinning: true };
    render(zone);
    setTimeout(() => { zone.querySelector(".wine-glass")?.classList.remove("spin"); if (run[stage].wheel) run[stage].wheel.spinning = false; }, 700);
  }

  /* --- Keep the rally going (connect) --- */
  function newRally(stage) {
    run[stage].rally = { order: shuffle(RALLY.map((_, i) => i)), pos: 0, streak: 0, bestStreak: 0, answered: null, opts: null };
    loadRally(stage);
  }
  function loadRally(stage) {
    const r = run[stage].rally;
    const [, good, bad] = RALLY[r.order[r.pos]];
    r.opts = shuffle([{ t: good, ok: true }, ...bad.map((t) => ({ t, ok: false }))]);
    r.answered = null;
  }
  function rallyView(stage) {
    if (!run[stage].rally) newRally(stage);
    const r = run[stage].rally;
    if (r.pos >= RALLY.length) {
      return `<div class="game-win">⚽ Full time! Longest rally: <b>${r.bestStreak}</b> passes in a row.</div>
        <div class="game-actions">${speakDone("✅ I practised them aloud (+★)")}<button class="button primary" type="button" data-gact="rally-new">🔁 New match</button></div>`;
    }
    const [line] = RALLY[r.order[r.pos]];
    const a = r.answered;
    return `<div class="game-intro"><strong>Keep the ball in play!</strong> Your partner says something. Choose the reply that keeps the conversation going. Every good reply = one pass.
        <span class="game-meta">Ball <b>${r.pos + 1}/${RALLY.length}</b> · Rally: <b>${"⚽".repeat(Math.min(r.streak, 10)) || "0"}</b> · Longest: <b>${r.bestStreak}</b></span></div>
      <div class="rally-pitch"><p class="partner-label">YOUR PARTNER SAYS</p><blockquote class="partner-question">${esc(line)}</blockquote>${listen(line)}</div>
      <div class="rally-options">${r.opts.map((o, i) => {
        let cls = "";
        if (a && o.ok) cls = "good";
        else if (a && a.tries.includes(i)) cls = "bad";
        return `<button type="button" class="rally-opt ${cls}" data-rally="${i}" ${a?.done ? "disabled" : ""}>${esc(o.t)}</button>`;
      }).join("")}</div>
      ${a ? `<p class="feedback ${a.done ? "correct" : "incorrect"}">${a.done ? "✔ Great pass! Say the reply aloud — then imagine your partner’s answer and ask one more question." : esc(a.tip)}</p>` : ""}
      ${a?.done ? `<div class="game-actions">${listen(r.opts.find((o) => o.ok).t, "🔊 Hear the best reply")}<button class="button primary" type="button" data-gact="rally-next">Next ball →</button></div>` : ""}`;
  }
  function rallyChoose(zone, stage, i) {
    const r = run[stage].rally;
    r.answered ??= { tries: [], done: false };
    if (r.answered.done) return;
    if (r.opts[i].ok) {
      if (!r.answered.tries.length) { r.streak++; r.bestStreak = Math.max(r.bestStreak, r.streak); }
      r.answered.done = true;
    } else {
      if (!r.answered.tries.includes(i)) r.answered.tries.push(i);
      r.streak = 0;
      r.answered.tip = RALLY_TIPS[r.answered.tries.length % RALLY_TIPS.length];
    }
    render(zone);
  }

  /* ---------------------------------------------------------
     EVENTS
     --------------------------------------------------------- */
  document.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    const zone = event.target.closest(".game-zone");
    if (!button || !zone) return;
    const stage = zone.dataset.stage;
    if (button.dataset.game) { stopPitch(stage); run[stage].tab = button.dataset.game; render(zone); return; }
    if (button.dataset.mcard !== undefined) { flip(zone, stage, Number(button.dataset.mcard)); return; }
    if (button.dataset.sort !== undefined) { sortChoose(zone, stage, Number(button.dataset.sort)); return; }
    if (button.dataset.rally !== undefined) { rallyChoose(zone, stage, Number(button.dataset.rally)); return; }
    if (button.dataset.scrin !== undefined) {
      const r = run[stage].scr; const [t] = r.pool.splice(Number(button.dataset.scrin), 1); r.built.push(t); r.state = "play"; render(zone); return;
    }
    if (button.dataset.scrout !== undefined) {
      const r = run[stage].scr; const k = Number(button.dataset.scrout);
      if (k < r.hint) return;
      const [t] = r.built.splice(k, 1); r.pool.push(t); r.state = "play"; render(zone); return;
    }
    const act = button.dataset.gact;
    if (!act) return;
    const actions = {
      "match-new": () => { newMatch(stage); render(zone); },
      "sort-new": () => { newSort(stage); render(zone); },
      "sort-next": () => sortNext(zone, stage),
      "scr-new": () => { newScramble(stage); render(zone); },
      "scr-check": () => scrCheck(zone, stage),
      "scr-next": () => scrNext(zone, stage),
      "scr-hint": () => scrHint(zone, stage),
      "scr-clear": () => { const r = run[stage].scr; r.pool.push(...r.built.splice(r.hint)); r.state = "play"; render(zone); },
      "dice-roll": () => diceRoll(zone, stage),
      "rather-next": () => { run[stage].rather.pos++; render(zone); },
      "pitch-draw": () => pitchDraw(zone, stage),
      "pitch-timer": () => pitchTimer(zone, stage),
      "wine-spin": () => wineSpin(zone, stage),
      "rally-next": () => { const r = run[stage].rally; r.pos++; if (r.pos < RALLY.length) loadRally(stage); render(zone); },
      "rally-new": () => { newRally(stage); render(zone); },
      "said": () => {
        addSpecial(stage);
        button.disabled = true;
        button.textContent = "⭐ Well done!";
        celebrate(zone, "Speaking turn completed.");
      }
    };
    actions[act]?.();
  });

  document.addEventListener("change", (event) => {
    const box = event.target.closest("[data-pitchword]");
    const zone = event.target.closest(".game-zone");
    if (!box || !zone) return;
    const r = run[zone.dataset.stage].pitch;
    r.ticked[Number(box.dataset.pitchword)] = box.checked;
    if (r.ticked.every(Boolean)) zone.querySelector(".game-live").textContent = "All three expressions used!";
  });

  document.querySelectorAll(".game-zone").forEach(shell);
})();
