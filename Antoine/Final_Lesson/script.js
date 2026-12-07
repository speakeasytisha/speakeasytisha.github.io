/* SpeakEasyTisha · Antoine · Final lesson — Finish line. Start line.
   All game banks are general English (grammar, vocabulary, syntax, speaking),
   designed to be replayed: every round is shuffled. */
(function () {
'use strict';

/* ================= HELPERS ================= */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = (a, n) => shuffle(a).slice(0, n);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const store = {
  get(k, d) { try { const v = localStorage.getItem('antoine-final-' + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('antoine-final-' + k, JSON.stringify(v)); } catch (e) {} }
};
const gapify = s => esc(s).split('___').join('<span class="gap">___</span>');

/* ================= SPEECH ================= */
const ACCENTS = [['en-AU', '🇦🇺 AU'], ['en-GB', '🇬🇧 UK'], ['en-US', '🇺🇸 US']];
let accentIdx = store.get('accent', 0);
function speak(text) {
  if (!('speechSynthesis' in window)) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  const lang = ACCENTS[accentIdx][0];
  u.lang = lang;
  const voices = speechSynthesis.getVoices();
  const v = voices.find(v => v.lang === lang) || voices.find(v => v.lang.replace('_', '-').startsWith(lang)) ||
            voices.find(v => v.lang.startsWith('en'));
  if (v) u.voice = v;
  u.rate = 0.95;
  speechSynthesis.speak(u);
}
if ('speechSynthesis' in window) speechSynthesis.onvoiceschanged = () => {};

/* ================= RESULTS ================= */
const LEVELS = ['Pre-A1', 'A1', 'A2.1', 'A2.2', 'B1.1', 'B1.2', 'B2.1', 'B2.2', 'C1.1', 'C1.2', 'C2'];
const SKILLS = [
  { name: 'Overall', fr: 'Global', then: 'B1.2', thenLabel: 'B1.2+', now: 'B2.1' },
  { name: 'Listening', fr: 'Compréhension orale', then: 'B2.1', thenLabel: 'B2.1', now: 'C1.2' },
  { name: 'Reading', fr: 'Compréhension écrite', then: 'B2.1', thenLabel: 'B2.1 (4 Qs)', now: 'B1.2' },
  { name: 'Writing', fr: 'Expression écrite', then: 'B1.1', thenLabel: 'B1.1+', now: 'B1.2' },
  { name: 'Speaking', fr: 'Expression orale', then: 'B1.2', thenLabel: 'B1.2-', now: 'B1.2' }
];
function renderBoard() {
  const pct = l => ((LEVELS.indexOf(l) + 1) / LEVELS.length * 100).toFixed(1) + '%';
  let h = '<div class="legend"><span><i style="background:#b9c2cc"></i>September · placement</span><span><i style="background:linear-gradient(90deg,#4f8f80,#e2ad45,#e5603a)"></i>December · VTest</span></div>';
  SKILLS.forEach(s => {
    h += `<div class="skill-row"><div class="skill-name">${s.name}<small>${s.fr}</small></div>
      <div class="track"><div class="bar-then" data-w="${pct(s.then)}" style="width:0"></div><div class="bar-now" data-w="${pct(s.now)}" style="width:0"></div></div>
      <div class="skill-lvl">${s.now}<small>was ${s.thenLabel}</small></div></div>`;
  });
  h += '<div class="scale-labels"><span></span><div><span>Pre-A1</span><span>A2</span><span>B1</span><span>B2</span><span>C1</span><span>C2</span></div><span></span></div>';
  $('#skillBoard').innerHTML = h;
  const grow = () => $$('#skillBoard [data-w]').forEach(b => b.style.width = b.dataset.w);
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { grow(); io.disconnect(); } }, { threshold: .3 });
    io.observe($('#skillBoard'));
  } else grow();
}

/* ================= STORY / PITCH ================= */
const PITCH = [
  { label: '1 · Who you are', opts: [
    "I'm Antoine, and I spent six years at Decathlon as a process analyst.",
    "My background is in process analysis: I worked at Decathlon for six years, improving how teams and workflows operate.",
    "For six years, my job at Decathlon was to understand how things work — and make them work better."] },
  { label: '2 · Your proudest result', opts: [
    "I'm especially proud of one project: I traced recurring duplicate payments to their root cause and came up with the idea for a tracking application. The initiative won an award.",
    "One achievement stands out. I noticed that invoicing errors were costing money, identified exactly where they came from, and proposed an application to prevent them — and it was recognised with an award.",
    "My best moment was spotting a problem nobody had pinned down — duplicate payments — and designing a solution that earned an award."] },
  { label: '3 · The bridge', opts: [
    "Outside work, I compete in HYROX, which has taught me discipline and how to adapt under pressure.",
    "I also train for HYROX races, so I know how to plan, measure my progress and keep going when it gets hard.",
    "Sport is a big part of my life — HYROX in particular — and it uses the same mindset: prepare carefully, then adapt on the day."] },
  { label: '4 · What comes next', opts: [
    "Now my partner Marine and I are heading to Australia on a working holiday, and I'm ready for a completely different kind of work.",
    "Next year, I'm moving to Australia with Marine. The job may be different, but I'll bring the same skills: I notice what isn't working, and I fix it.",
    "Australia is our next adventure. Whatever job I do there, I'll be reliable, curious and quick to learn."] }
];
function renderPitch() {
  const wrap = $('#pitchSteps');
  wrap.innerHTML = PITCH.map((p, i) => `<div class="pitch-step"><label for="pitch${i}">${p.label}</label>
    <select id="pitch${i}">${p.opts.map((o, j) => `<option value="${j}">${esc(o.length > 70 ? o.slice(0, 68) + '…' : o)}</option>`).join('')}</select></div>`).join('');
  const update = () => { $('#pitchOut').textContent = PITCH.map((p, i) => p.opts[+$('#pitch' + i).value]).join(' '); };
  $$('select', wrap).forEach(s => s.addEventListener('change', update));
  update();
  $('#pitchListen').onclick = () => speak($('#pitchOut').textContent);
  $('#pitchHide').onclick = e => {
    const h = $('#pitchOut').classList.toggle('hidden-text');
    e.target.textContent = h ? '👀 Show the text again' : '🙈 Hide text · speak from memory';
  };
}

/* ================= GAME DATA ================= */
// [sentence, options, correctIndex, why]
const TENSES = [
  ["I ___ in Lyon since 2019.", ["have lived", "live", "lived", "am living"], 0, "“Since 2019” + still true now → present perfect."],
  ["We ___ to Thailand two years ago.", ["went", "have gone", "go", "had gone"], 0, "“Two years ago” = finished time → past simple."],
  ["By the time we arrived, the train ___.", ["had already left", "already left", "has already left", "was leaving already"], 0, "An action before another past action → past perfect."],
  ["Look at those clouds! It ___ rain.", ["is going to", "will", "rains", "is raining to"], 0, "Prediction based on what you can see now → going to."],
  ["I ___ my keys. I can't find them anywhere.", ["have lost", "lost", "am losing", "had lost"], 0, "Past action with a result now → present perfect."],
  ["She usually ___ to work by bike.", ["goes", "is going", "go", "has gone"], 0, "Routine + third person → present simple with -s."],
  ["Don't call me at 8 — I ___ dinner then.", ["will be having", "will have had", "have", "had"], 0, "An action in progress at a future moment → future continuous."],
  ["While I ___ , my phone rang.", ["was driving", "drove", "have driven", "drive"], 0, "Long background action interrupted → past continuous."],
  ["How long ___ English?", ["have you been learning", "are you learning", "did you learn", "do you learn"], 0, "Duration up to now → present perfect continuous."],
  ["I ___ to the cinema last night.", ["went", "have been", "go", "had gone"], 0, "“Last night” = finished time → past simple."],
  ["We ___ our flights yet.", ["haven't booked", "didn't book", "don't book", "hadn't book"], 0, "“Yet” in a negative sentence → present perfect."],
  ["If it rains tomorrow, we ___ at home.", ["will stay", "would stay", "stay", "stayed"], 0, "First conditional: if + present, will + verb."],
  ["If I had more time, I ___ a new language.", ["would learn", "will learn", "learn", "learnt"], 0, "Imaginary present → second conditional: would + verb."],
  ["If I had known, I ___ you.", ["would have told", "would tell", "told", "will tell"], 0, "Imaginary past → third conditional: would have + past participle."],
  ["I ___ play football every weekend when I was a kid.", ["used to", "use to", "was used to", "am used to"], 0, "A past habit that stopped → used to + verb."],
  ["I'm not ___ driving on the left yet.", ["used to", "use to", "using to", "used"], 0, "Be used to + -ing = be familiar with something."],
  ["The meeting ___ at 9 tomorrow — it's on the timetable.", ["starts", "will starting", "is start", "has started"], 0, "Fixed timetable → present simple for the future."],
  ["I ___ my cousin on Saturday. We've already booked a table.", ["am meeting", "meet", "will have met", "met"], 0, "Fixed personal arrangement → present continuous."],
  ["This is the best coffee I ___.", ["have ever tasted", "ever tasted", "had ever tasted", "ever taste"], 0, "Superlative + experience up to now → present perfect."],
  ["When I got home, Marine ___ dinner, so we ate straight away.", ["had already cooked", "has already cooked", "already cooks", "was already cook"], 0, "Finished before another past moment → past perfect."],
  ["He ___ here for three years before he moved to Sydney.", ["had worked", "has worked", "works", "is working"], 0, "Duration before a past event → past perfect."],
  ["I think I ___ the blue one. It's cheaper.", ["'ll take", "'m taking", "take", "took"], 0, "Decision made at the moment of speaking → will."],
  ["Water ___ at 100 degrees Celsius.", ["boils", "is boiling", "boil", "has boiled"], 0, "General truth → present simple."],
  ["Shh! The baby ___.", ["is sleeping", "sleeps", "sleep", "has slept"], 0, "Happening right now → present continuous."],
  ["I ___ this film three times!", ["have seen", "saw", "see", "had see"], 0, "Number of times up to now (no finished time) → present perfect."],
  ["She ___ the company in 2015 and still runs it today.", ["founded", "has founded", "had founded", "founds"], 0, "“In 2015” = finished time, even if the result continues → past simple."],
  ["By next June, we ___ in Australia for six months.", ["will have been", "will be", "are", "have been"], 0, "Completed by a future point → future perfect."],
  ["I wish I ___ more free time.", ["had", "have", "would have", "will have"], 0, "Wish about the present → past simple."],
  ["It's time we ___ home.", ["went", "go", "will go", "going"], 0, "“It's time + subject” → past simple form."],
  ["I'd rather you ___ smoke inside.", ["didn't", "don't", "won't", "not"], 0, "“I'd rather + another person” → past simple."],
  ["The parcel ___ yesterday.", ["was delivered", "delivered", "has delivered", "is delivered"], 0, "Passive, finished time → was/were + past participle."],
  ["A new bridge ___ at the moment.", ["is being built", "is building", "builds", "has built"], 0, "Passive in progress → is being + past participle."],
  ["He said he ___ tired.", ["was", "is being", "has", "be"], 0, "Reported speech usually moves back one tense."],
  ["She asked me where I ___.", ["lived", "did I live", "do I live", "living"], 0, "Reported question → normal word order, no do/did."],
  ["I've been running for an hour, so I ___ exhausted.", ["'m", "was", "had been", "have"], 0, "State now → present simple of be."],
  ["Hardly ___ the door when the phone rang.", ["had I opened", "I had opened", "I opened", "did I opened"], 0, "Negative adverb at the start → inversion: had I opened."],
  ["I'll call you as soon as I ___.", ["arrive", "will arrive", "arrived", "am arriving to"], 0, "After as soon as / when (future) → present simple, not will."],
  ["You ___ wear a helmet. It's the law.", ["must", "should", "might", "could"], 0, "Strong obligation → must."],
  ["You ___ have told me! I would have helped.", ["should", "must", "can", "will"], 0, "Criticism of a past action → should have + participle."],
  ["She isn't answering. She ___ be in a meeting.", ["might", "must to", "should to", "can"], 0, "Possibility → might / may / could."]
];
const PREPS = [
  ["We arrived ___ Sydney at midnight.", "in", ["in", "at", "to", "on"], "Arrive in + city or country."],
  ["We arrived ___ the airport early.", "at", ["at", "in", "to", "on"], "Arrive at + a specific place or building."],
  ["I'm going ___ Melbourne next week.", "to", ["to", "in", "at", "on"], "Go to + destination."],
  ["The race is ___ Saturday.", "on", ["on", "in", "at", "for"], "On + days and dates."],
  ["I was born ___ 1998.", "in", ["in", "on", "at", "for"], "In + years, months, seasons."],
  ["See you ___ 7 o'clock.", "at", ["at", "on", "in", "to"], "At + clock times."],
  ["She's good ___ maths.", "at", ["at", "in", "on", "for"], "Good at something."],
  ["I'm interested ___ photography.", "in", ["in", "for", "by", "on"], "Interested in."],
  ["It depends ___ the weather.", "on", ["on", "of", "from", "at"], "Depend on — never 'depend of'."],
  ["We waited ___ the bus for twenty minutes.", "for", ["for", "—", "on", "after"], "Wait for someone or something."],
  ["I've lived here ___ 2020.", "since", ["since", "for", "from", "during"], "Since + a starting point."],
  ["I've lived here ___ five years.", "for", ["for", "since", "during", "from"], "For + a period of time."],
  ["He got ___ the car and drove off.", "into", ["into", "in", "on", "at"], "Into = movement inside."],
  ["Get ___ the bus at the next stop.", "off", ["off", "out", "down", "from"], "Get on / off a bus, train or plane."],
  ["I'll pay ___ card.", "by", ["by", "with", "in", "on"], "Pay by card, by cheque — but in cash."],
  ["I'll pay ___ cash.", "in", ["in", "by", "with", "on"], "Pay in cash."],
  ["We travelled ___ train.", "by", ["by", "with", "in", "on"], "By + means of transport (no article)."],
  ["We travelled ___ foot.", "on", ["on", "by", "with", "at"], "On foot — the exception!"],
  ["She's married ___ an Australian.", "to", ["to", "with", "at", "for"], "Married to — not 'married with'."],
  ["I'm responsible ___ the budget.", "for", ["for", "of", "on", "to"], "Responsible for."],
  ["Thanks ___ your help!", "for", ["for", "to", "about", "of"], "Thank someone for something."],
  ["I'm looking forward ___ the trip.", "to", ["to", "for", "at", "on"], "Look forward to + noun or -ing."],
  ["What's the difference ___ these two?", "between", ["between", "among", "of", "from"], "Difference between two things."],
  ["The hotel is ___ the beach — two minutes on foot.", "near", ["near", "next", "close", "beside of"], "Near the beach / close to the beach."],
  ["It's similar ___ what we have in France.", "to", ["to", "as", "with", "than"], "Similar to."],
  ["He's afraid ___ spiders.", "of", ["of", "from", "by", "for"], "Afraid of."],
  ["We stayed ___ a friend's place.", "at", ["at", "in", "to", "by"], "Stay at someone's place."],
  ["I'll be there ___ Monday ___ Friday.", "from … to", ["from … to", "since … to", "of … at", "between … to"], "From Monday to Friday."],
  ["She lives ___ the third floor.", "on", ["on", "in", "at", "to"], "On + floors."],
  ["We met ___ the weekend.", "at", ["at", "in", "for", "of"], "At the weekend (UK) / on the weekend (US, AU)."],
  ["I apologised ___ being late.", "for", ["for", "about", "of", "to"], "Apologise for something."],
  ["He insisted ___ paying.", "on", ["on", "to", "for", "in"], "Insist on + -ing."],
  ["She succeeded ___ getting the job.", "in", ["in", "to", "at", "on"], "Succeed in + -ing."],
  ["I'm proud ___ what we achieved.", "of", ["of", "for", "about", "on"], "Proud of."],
  ["There's a problem ___ the engine.", "with", ["with", "of", "in", "at"], "A problem with something."],
  ["Let's discuss ___ the plan.", "— (nothing)", ["— (nothing)", "about", "on", "of"], "Discuss the plan — no preposition! (but talk about)."],
  ["Call me ___ you arrive.", "when", ["when", "at", "until", "by"], "When + clause."],
  ["The shop is open ___ 6 pm.", "until", ["until", "by", "since", "for"], "Until = continues up to that time."],
  ["Please send the report ___ Friday.", "by", ["by", "until", "since", "at"], "By = no later than."],
  ["We drove ___ the tunnel.", "through", ["through", "across", "over", "by"], "Through = in one side and out the other."]
];
const ARTICLES = [
  ["She's ___ engineer.", "an", "Jobs take a/an. Engineer starts with a vowel sound → an."],
  ["It took ___ hour to get there.", "an", "Hour has a silent h → vowel sound → an."],
  ["He goes to ___ university in Perth.", "a", "University starts with a 'you' sound → a."],
  ["___ sun is very strong in Australia.", "The", "Only one sun → the."],
  ["I love ___ music.", "—", "General idea, uncountable → no article."],
  ["___ music in this café is great.", "The", "Specific music (in this café) → the."],
  ["We had ___ amazing time.", "an", "Amazing starts with a vowel sound → an."],
  ["I play ___ guitar.", "the", "Play + musical instrument → the."],
  ["I play ___ tennis.", "—", "Play + sport → no article."],
  ["She's ___ best player in the team.", "the", "Superlatives take the."],
  ["___ life is short.", "—", "Life in general → no article."],
  ["We went to ___ USA last year.", "the", "Countries with States / Kingdom / plural names → the."],
  ["We went to ___ Australia.", "—", "Most country names → no article."],
  ["I need ___ advice.", "—", "Advice is uncountable → no a."],
  ["Can you give me ___ piece of advice?", "a", "Countable 'piece' → a."],
  ["He's ___ honest man.", "an", "Silent h → an honest."],
  ["It's ___ one-way street.", "a", "One starts with a 'w' sound → a."],
  ["I'll see you ___ next week.", "—", "Next / last + time word → no article."],
  ["___ Pacific Ocean is huge.", "The", "Oceans, seas and rivers → the."],
  ["We climbed ___ Mount Kosciuszko.", "—", "Single mountains → no article."],
  ["She works as ___ nurse.", "a", "Jobs → a/an."],
  ["I had ___ breakfast at 7.", "—", "Meals in general → no article."],
  ["___ breakfast at that hotel was fantastic.", "The", "A specific meal → the."],
  ["Is there ___ ATM near here?", "an", "A-T-M is said 'ay' → vowel sound → an."],
  ["He's in ___ hospital. (as a patient)", "—", "Hospital, school, prison, bed for their main purpose → no article (UK)."],
  ["___ rich should pay more tax.", "The", "The + adjective = a group of people."],
  ["What ___ beautiful view!", "a", "What + a + adjective + singular noun!"],
  ["What ___ lovely weather!", "—", "Weather is uncountable → no a."],
  ["I bought ___ new laptop. ___ laptop is really fast.", "a … The", "First mention → a; second mention → the."],
  ["She earns 20 dollars ___ hour.", "an", "Rates: an hour, a day, a week."]
];
const ARTICLE_OPTS = ["a", "an", "the", "—"];
const SYNTAX = [
  "I have never been to New Zealand.",
  "We usually play board games on Friday nights.",
  "Could you tell me where the station is?",
  "She has been working here since March.",
  "How long have you been living in France?",
  "I didn't know what to say.",
  "We are going to buy a second-hand van.",
  "Have you ever tried Vegemite on toast?",
  "The job was much harder than I expected.",
  "I am not used to driving on the left.",
  "What time does the last train leave?",
  "Not only is it cheaper, but it is also faster.",
  "If I were you, I would ask for a pay rise.",
  "The man who fixed my bike was really friendly.",
  "I would rather stay in tonight.",
  "Do you know if the shop is still open?",
  "She told me that she had already eaten.",
  "Why didn't you tell me about the meeting?",
  "We always have breakfast together on Sundays.",
  "There are fewer tourists in winter.",
  "I am really looking forward to seeing you.",
  "It took us three hours to get there.",
  "You should have booked the tickets earlier.",
  "Who won the game last Friday?",
  "Despite the rain, we enjoyed the trip.",
  "I have just finished my training session.",
  "Rarely have I seen such a beautiful beach.",
  "The more you practise, the easier it gets.",
  "I can't remember where I parked the car.",
  "Which team are you playing against?"
];
// [question, options, correct, why]
const QUESTIONS = [
  ["You want to know his job.", ["What does he do?", "What he does?", "What does he does?", "What he do?"], 0, "Question with he → does + base verb."],
  ["Ask about yesterday's party.", ["Did you enjoy the party?", "Did you enjoyed the party?", "You enjoyed the party?", "Have you enjoyed the party yesterday?"], 0, "Did + base verb (no -ed)."],
  ["Ask about her experience.", ["Have you ever been to Japan?", "Did you ever been to Japan?", "Are you ever been to Japan?", "Have you ever went to Japan?"], 0, "Experience → Have you ever + past participle."],
  ["Ask who called. (who = the subject)", ["Who called you?", "Who did call you?", "Who did you call?", "Who you called?"], 0, "Who = subject → no did."],
  ["Ask who he called. (who = the object)", ["Who did he call?", "Who called he?", "Who he called?", "Who did he called?"], 0, "Who = object → did + subject + base verb."],
  ["Ask politely about the station.", ["Could you tell me where the station is?", "Could you tell me where is the station?", "Could you tell me where does the station is?", "Can you tell me where is station?"], 0, "Indirect question → normal word order: the station is."],
  ["Ask about the duration.", ["How long have you been waiting?", "How long are you waiting?", "How long you have been waiting?", "Since when are you waiting?"], 0, "Duration up to now → present perfect continuous."],
  ["Check information.", ["You're from Nantes, aren't you?", "You're from Nantes, isn't it?", "You're from Nantes, no?", "You're from Nantes, don't you?"], 0, "Question tag repeats the auxiliary: you are → aren't you."],
  ["Check information.", ["She lives in Perth, doesn't she?", "She lives in Perth, isn't she?", "She lives in Perth, didn't she?", "She lives in Perth, no?"], 0, "Present simple → doesn't she?"],
  ["Ask what he thinks.", ["What do you think of it?", "What you think of it?", "What do you think about it is?", "How do you think about it?"], 0, "What do you think of/about…?"],
  ["Ask about the price.", ["How much does it cost?", "How much it costs?", "How much costs it?", "How many does it cost?"], 0, "How much + does + base verb."],
  ["Ask how far.", ["How far is it from here?", "How far it is from here?", "How long is it far?", "Which distance is it?"], 0, "How far is it…?"],
  ["Ask about frequency.", ["How often do you train?", "How many times you train?", "How often are you train?", "How much often do you train?"], 0, "How often + do + subject + verb."],
  ["Ask about plans.", ["What are you doing this weekend?", "What do you do this weekend?", "What you are doing this weekend?", "What will you doing this weekend?"], 0, "Plans → present continuous."],
  ["Ask for a recommendation.", ["What would you recommend?", "What you would recommend?", "What do you would recommend?", "What recommend you?"], 0, "Would comes before the subject."],
  ["Ask whose it is.", ["Whose phone is this?", "Who's phone is this?", "Whose is this phone of?", "Of who is this phone?"], 0, "Whose = possession; who's = who is."],
  ["Ask about a preference.", ["Which one do you prefer?", "Which one you prefer?", "What one do you prefer?", "Which one are you prefer?"], 0, "Which + limited choice + do you…"],
  ["Ask why (past).", ["Why did you leave?", "Why you left?", "Why did you left?", "Why have you left yesterday?"], 0, "Why did + subject + base verb."],
  ["Ask about ability.", ["Can you drive a manual car?", "Do you can drive a manual car?", "Can you to drive a manual car?", "Are you able drive a manual car?"], 0, "Modals don't take do: Can you…?"],
  ["Ask whether it's open. (indirect)", ["Do you know if it's open?", "Do you know is it open?", "Do you know if is it open?", "Do you know it's open or not?"], 0, "Indirect yes/no question → if + normal order."],
  ["Negative question (surprise).", ["Haven't you finished yet?", "You haven't finished yet?", "Didn't you finished yet?", "Have you not finish yet?"], 0, "Negative auxiliary first: Haven't you…?"],
  ["Ask about the past habit.", ["Did you use to live in Paris?", "Did you used to live in Paris?", "Were you used to live in Paris?", "Used you live in Paris?"], 0, "Did + use to (no -d after did)."],
  ["Ask what happened.", ["What happened?", "What did happen?", "What did it happened?", "What has it happened?"], 0, "What = subject → no did."],
  ["Ask about the weather.", ["What's the weather like?", "How is the weather like?", "What is the weather?", "How's like the weather?"], 0, "What's … like? asks for a description."],
  ["Ask him to repeat.", ["Sorry, could you say that again?", "Sorry, can you repeat again?", "Sorry, you can say again?", "Pardon, could you repeat me?"], 0, "Natural: Could you say that again?"]
];
// [french-style, natural, why]
const FRENGLISH = [
  ["I have 28 years.", "I'm 28.", "Age uses be, not have."],
  ["I am agree.", "I agree.", "Agree is a verb — no am."],
  ["It depends of the weather.", "It depends on the weather.", "Depend on."],
  ["I'm going to make a training.", "I'm going to do a training session.", "Do sport / exercise / training."],
  ["She explained me the rules.", "She explained the rules to me.", "Explain something to someone."],
  ["I have done a mistake.", "I've made a mistake.", "Make a mistake."],
  ["We discussed about the project.", "We discussed the project.", "Discuss has no preposition."],
  ["I'm here since two weeks.", "I've been here for two weeks.", "Present perfect + for + duration."],
  ["Can you borrow me your pen?", "Can you lend me your pen?", "Lend = give temporarily; borrow = take temporarily."],
  ["I passed my exam but I failed it.", "I took my exam but I failed it.", "Passer un examen = take an exam; pass = réussir."],
  ["It's a very actual topic.", "It's a very current topic.", "Actual = real; actuel = current."],
  ["Eventually, we could meet on Tuesday.", "Possibly, we could meet on Tuesday.", "Eventually = finally; éventuellement = possibly."],
  ["The informations are on the website.", "The information is on the website.", "Information is uncountable."],
  ["I have a lot of works this week.", "I have a lot of work this week.", "Work (job) is uncountable."],
  ["He said me that he was tired.", "He told me that he was tired.", "Tell someone / say something."],
  ["I look forward to see you.", "I look forward to seeing you.", "Look forward to + -ing."],
  ["I'm used to wake up early.", "I'm used to waking up early.", "Be used to + -ing."],
  ["We were four at dinner.", "There were four of us at dinner.", "There were + number + of us."],
  ["How do you call this in English?", "What do you call this in English?", "What do you call…?"],
  ["I will call you when I will arrive.", "I'll call you when I arrive.", "No will after when (future)."],
  ["She is more tall than me.", "She is taller than me.", "Short adjectives → -er."],
  ["I didn't went.", "I didn't go.", "Didn't + base verb."],
  ["People is friendly here.", "People are friendly here.", "People is plural."],
  ["I'm searching a job.", "I'm looking for a job.", "Look for / search for."],
  ["It's sympathetic of you.", "It's kind of you.", "Sympathique = nice/kind; sympathetic = compatissant."],
  ["I assisted to a conference.", "I attended a conference.", "Assister à = attend."],
  ["We passed a great weekend.", "We had / spent a great weekend.", "Passer du temps = spend / have."],
  ["Since when do you live here?", "How long have you lived here?", "Natural question with present perfect."],
  ["I'm agree with the fact that…", "I agree that…", "Simpler and natural."],
  ["I'm sorry for the late.", "Sorry I'm late. / Sorry for the delay.", "Retard = delay; être en retard = be late."],
  ["We take a decision tomorrow.", "We'll make a decision tomorrow.", "Make a decision + future."],
  ["I know him since 2015.", "I've known him since 2015.", "Present perfect with since."]
];
// [term, meaning] — Aussie English memory pairs
const AUSSIE = [
  ["arvo", "afternoon"], ["brekkie", "breakfast"], ["servo", "petrol station"], ["thongs", "flip-flops"],
  ["ute", "pick-up truck"], ["bottle-o", "alcohol shop"], ["esky", "cool box"], ["sunnies", "sunglasses"],
  ["barbie", "barbecue"], ["mozzie", "mosquito"], ["no worries", "it's fine"], ["heaps", "a lot"],
  ["reckon", "think"], ["fair dinkum", "genuine, true"], ["G'day", "hello"], ["How ya going?", "How are you?"],
  ["Maccas", "McDonald's"], ["avo", "avocado"], ["footy", "football (AFL / rugby)"], ["chook", "chicken"],
  ["tradie", "tradesperson"], ["uni", "university"], ["swimmers / cossie", "swimsuit"], ["dunny", "toilet"],
  ["bogan", "uncool / rough person"], ["sheila", "woman (old slang)"], ["stoked", "very happy"], ["crook", "ill, sick"],
  ["shout (a round)", "pay for everyone"], ["BYO", "bring your own (drinks)"], ["defo", "definitely"], ["she'll be right", "it'll be OK"]
];
// [phrasal verb, meaning]
const PHRASAL = [
  ["give up", "stop trying"], ["carry on", "continue"], ["set off", "start a journey"], ["look into", "investigate"],
  ["come up with", "think of (an idea)"], ["figure out", "understand / solve"], ["put off", "postpone"], ["turn down", "refuse"],
  ["find out", "discover information"], ["run out of", "have none left"], ["get along with", "have a good relationship"], ["look after", "take care of"],
  ["pick up", "collect / learn informally"], ["take off", "leave the ground / become successful"], ["sort out", "organise / fix"], ["catch up", "reach the same level / chat again"],
  ["back up", "support / save a copy"], ["break down", "stop working (machine)"], ["call off", "cancel"], ["show up", "arrive / appear"],
  ["work out", "exercise / find a solution"], ["fill in", "complete (a form)"], ["hand in", "submit"], ["point out", "draw attention to"],
  ["bring up", "mention (a topic)"], ["cut down on", "reduce"], ["look forward to", "be excited about"], ["deal with", "handle"],
  ["end up", "finally be in a situation"], ["turn up", "arrive (often unexpectedly)"], ["go over", "review"], ["keep up with", "stay at the same pace"],
  ["set up", "establish / organise"], ["take over", "take control"], ["stand out", "be noticeable"], ["come across", "find by chance"]
];
// [word, clue]
const HANG = [
  ["achievement", "something you succeed in doing after effort"], ["accommodation", "a place to stay or live"], ["reliable", "you can trust and depend on it"],
  ["challenge", "something difficult that tests your ability"], ["opportunity", "a chance to do something good"], ["necessary", "needed; essential"],
  ["environment", "the natural world around us"], ["experience", "knowledge you get by doing things"], ["definitely", "without any doubt"],
  ["recommend", "suggest that something is good"], ["successful", "achieving what you wanted"], ["business", "buying and selling; a company"],
  ["receipt", "a paper that proves you paid"], ["schedule", "a plan of when things happen"], ["colleague", "a person you work with"],
  ["neighbour", "someone who lives next to you"], ["temperature", "how hot or cold it is"], ["comfortable", "relaxed; not painful"],
  ["knowledge", "what you know"], ["improvement", "the act of getting better"], ["efficient", "working well without wasting time"],
  ["girlfriend", "a female partner"], ["backpacker", "a traveller with a rucksack and a small budget"], ["kangaroo", "an Australian animal that hops"],
  ["adventure", "an exciting, unusual experience"], ["available", "free; you can get or use it"], ["equipment", "the tools you need for an activity"],
  ["vehicle", "a car, van, truck…"], ["licence", "an official document that allows you to drive (UK/AU spelling)"], ["deadline", "the latest time to finish something"],
  ["weird", "very strange"], ["although", "even though (connector)"], ["therefore", "for this reason (connector)"], ["however", "but (formal connector)"],
  ["whether", "if (for two possibilities)"], ["separate", "apart; not together"], ["beginning", "the start of something"], ["tomorrow", "the day after today"],
  ["embarrassed", "feeling shy and uncomfortable"], ["occasionally", "sometimes, not often"], ["immediately", "right now, without waiting"], ["probably", "very likely"],
  ["surprise", "something unexpected"], ["harvest", "picking the crops on a farm"], ["sunscreen", "cream that protects your skin from the sun"], ["outback", "the remote inland area of Australia"]
];
// [word, forbidden...]
const TABOO = [
  ["beach", "sand", "sea", "swim", "sun"], ["kangaroo", "Australia", "jump", "animal", "pocket"], ["breakfast", "morning", "eat", "meal", "coffee"],
  ["passport", "travel", "country", "document", "airport"], ["teacher", "school", "class", "students", "learn"], ["holiday", "vacation", "travel", "work", "summer"],
  ["birthday", "cake", "age", "party", "candles"], ["umbrella", "rain", "wet", "open", "weather"], ["doctor", "hospital", "ill", "medicine", "nurse"],
  ["football", "ball", "goal", "team", "kick"], ["coffee", "drink", "morning", "cup", "black"], ["smartphone", "call", "apple", "screen", "app"],
  ["camping", "tent", "outside", "fire", "sleep"], ["supermarket", "shop", "buy", "food", "trolley"], ["wedding", "marry", "bride", "ring", "church"],
  ["Christmas", "December", "gift", "tree", "Santa"], ["mirror", "reflect", "look", "glass", "face"], ["guitar", "music", "strings", "play", "instrument"],
  ["shark", "fish", "teeth", "sea", "dangerous"], ["interview", "job", "questions", "recruiter", "CV"], ["airport", "plane", "flight", "travel", "check-in"],
  ["pizza", "Italy", "cheese", "slice", "oven"], ["marathon", "run", "42", "race", "kilometres"], ["gym", "sport", "weights", "train", "muscles"],
  ["invoice", "pay", "bill", "money", "client"], ["deadline", "date", "late", "finish", "project"], ["boss", "manager", "work", "chief", "company"],
  ["snow", "white", "cold", "winter", "ski"], ["wine", "red", "drink", "grapes", "glass"], ["van", "car", "drive", "big", "vehicle"],
  ["sunburn", "sun", "red", "skin", "cream"], ["map", "directions", "lost", "find", "GPS"], ["neighbour", "house", "next", "door", "live"],
  ["dice", "game", "six", "roll", "numbers"], ["chess", "game", "king", "queen", "board"], ["password", "computer", "secret", "login", "letters"],
  ["volcano", "lava", "mountain", "erupt", "hot"], ["dentist", "teeth", "doctor", "mouth", "pain"], ["library", "books", "read", "borrow", "quiet"],
  ["koala", "Australia", "tree", "bear", "sleep"], ["barbecue", "grill", "meat", "outside", "sausage"], ["hangover", "drink", "alcohol", "morning", "headache"],
  ["queue", "wait", "line", "people", "shop"], ["sunrise", "morning", "sun", "early", "east"], ["farm", "animals", "cows", "fields", "tractor"],
  ["podcast", "listen", "episode", "radio", "audio"], ["budget", "money", "plan", "spend", "save"], ["selfie", "photo", "phone", "yourself", "camera"]
];
const MINUTE = [
  "The best trip you've ever taken", "Why everyone should try a sport like HYROX", "Your perfect Friday night", "A problem you solved at work",
  "What you'll miss most about France", "The ideal job in Australia", "Board games vs video games", "A meal you'll never forget",
  "The best piece of advice you've received", "Living in a van: good or bad idea?", "What makes a good manager", "Your hometown",
  "A skill you'd love to learn", "Social media: more good or more bad?", "The perfect weekend in the Vendée", "If you could live anywhere…",
  "The most useful app on your phone", "Cities or countryside?", "A person who inspires you", "Your favourite film and why",
  "How to stay motivated", "What you would do with a million euros", "Working from home: pros and cons", "The best way to learn a language",
  "A time you had to adapt quickly", "Cats or dogs?", "What makes a great team", "Your dream road trip in Australia",
  "Early bird or night owl?", "The best game for a group of friends", "A tradition you love", "Should everyone travel alone once?",
  "Your best memory with friends", "Fast food: why is it so popular?", "The perfect holiday: active or relaxing?", "Something that made you proud",
  "How technology changed the way we travel", "Your morning routine", "Saving money vs enjoying life", "Rules every flatmate should follow"
];
const WYR = [
  ["work on a farm in the outback", "work in a café in Sydney"], ["have a pet kangaroo", "have a pet koala"], ["never use your phone again", "never travel again"],
  ["run a marathon", "climb a mountain"], ["live by the beach", "live in the mountains"], ["speak every language", "play every instrument"],
  ["always be 10 minutes late", "always be 20 minutes early"], ["eat Vegemite every day", "never eat cheese again"], ["travel by van for a year", "stay in a luxury hotel for a month"],
  ["be famous", "be rich but unknown"], ["live without music", "live without films"], ["win every board game", "win every sports match"],
  ["have a 4-day work week", "work from anywhere in the world"], ["see a shark", "see a crocodile"], ["go back in time", "see the future"],
  ["be the best player on a bad team", "be the worst player on a great team"], ["never feel cold", "never feel tired"], ["only speak English for a year", "only speak French for a year"],
  ["give up coffee", "give up dessert"], ["have no internet for a month", "have no hot water for a month"], ["do a HYROX every month", "never exercise again"],
  ["learn to surf", "learn to dive"], ["know every recipe", "know every road"], ["have a personal chef", "have a personal driver"],
  ["live without a smartphone", "live without a car"], ["have a big party", "have a quiet dinner with friends"], ["explore space", "explore the ocean"],
  ["be able to fly", "be able to become invisible"], ["work outside in the heat", "work inside with no windows"], ["host game night every week", "never play games again"]
];

/* ================= SCORE / PARTY ================= */
let teams = store.get('teams', []);
let activeTeam = store.get('activeTeam', 0);
function renderTeams() {
  const box = $('#teams');
  if (!teams.length) { box.innerHTML = '<span class="small light">Solo mode — your points stay with you. Add a team to play with friends.</span>'; return; }
  if (activeTeam >= teams.length) activeTeam = 0;
  box.innerHTML = teams.map((t, i) => `<div class="team ${i === activeTeam ? 'active' : ''}" data-i="${i}">
    <input value="${esc(t.name)}" aria-label="Team name" data-name="${i}"><b>${t.score}</b><button class="x" data-del="${i}" aria-label="Remove team">✕</button></div>`).join('');
  $$('[data-name]', box).forEach(inp => inp.addEventListener('change', () => { teams[+inp.dataset.name].name = inp.value || 'Team'; saveTeams(); }));
  $$('[data-del]', box).forEach(b => b.addEventListener('click', e => { e.stopPropagation(); teams.splice(+b.dataset.del, 1); saveTeams(); renderTeams(); }));
  $$('.team', box).forEach(t => t.addEventListener('click', e => { if (e.target.tagName === 'INPUT') return; activeTeam = +t.dataset.i; saveTeams(); renderTeams(); }));
}
function saveTeams() { store.set('teams', teams); store.set('activeTeam', activeTeam); }
const TEAM_NAMES = ['Kangaroos', 'Koalas', 'Wombats', 'Kookaburras'];
$('#addTeam').onclick = () => { if (teams.length >= 4) return; teams.push({ name: TEAM_NAMES[teams.length], score: 0 }); saveTeams(); renderTeams(); };
$('#nextTeam').onclick = () => { if (!teams.length) return; activeTeam = (activeTeam + 1) % teams.length; saveTeams(); renderTeams(); };
$('#resetTeams').onclick = () => { teams.forEach(t => t.score = 0); saveTeams(); renderTeams(); };

let gScore = 0, gStreak = 0, currentGame = null;
function updateStats() {
  $('#gScore').textContent = gScore; $('#gStreak').textContent = gStreak;
  $('#gBest').textContent = store.get('best-' + currentGame, 0);
}
function award(ok, pts = 10) {
  if (ok) {
    gStreak++;
    const gain = pts + (gStreak >= 3 ? 5 : 0);
    gScore += gain;
    if (teams.length) { teams[activeTeam].score += gain; saveTeams(); renderTeams(); }
  } else gStreak = 0;
  if (gScore > store.get('best-' + currentGame, 0)) store.set('best-' + currentGame, gScore);
  updateStats();
}
function teamPoint(n) { if (teams.length) { teams[activeTeam].score += n; saveTeams(); renderTeams(); } gScore += n; if (gScore > store.get('best-' + currentGame, 0)) store.set('best-' + currentGame, gScore); updateStats(); }

/* ================= GENERIC MCQ ENGINE ================= */
function mcqRound(area, items, render, opts = {}) {
  // items: array of {prompt(html), options[], answer, why}
  let i = 0, right = 0; const total = items.length;
  function show() {
    if (i >= total) return end();
    const it = items[i];
    const options = opts.keepOrder ? it.options : shuffle(it.options);
    area.innerHTML = `<div class="small">Question ${i + 1} / ${total}</div>
      <div class="prompt">${it.prompt}</div>
      ${it.fr ? `<p class="fr-help inline">${esc(it.fr)}</p>` : ''}
      <div class="options">${options.map(o => `<button class="opt" data-o="${esc(o)}">${esc(o)}</button>`).join('')}</div>
      <div class="feedback" id="fb"></div>
      <div class="game-foot"><span></span><button class="primary" id="nextQ" style="display:none">Next →</button></div>`;
    $$('.opt', area).forEach(b => b.onclick = () => {
      const ok = b.dataset.o === it.answer;
      $$('.opt', area).forEach(x => { x.disabled = true; if (x.dataset.o === it.answer) x.classList.add('correct'); });
      if (!ok) b.classList.add('wrong'); else right++;
      const fb = $('#fb', area); fb.className = 'feedback ' + (ok ? 'ok' : 'bad');
      fb.innerHTML = (ok ? '✅ <b>Correct!</b> ' : `❌ <b>Not quite.</b> Answer: <b>${esc(it.answer)}</b>. `) + esc(it.why || '');
      award(ok);
      const n = $('#nextQ', area); n.style.display = 'inline-block'; n.focus();
      n.onclick = () => { i++; show(); };
    });
  }
  function end() {
    area.innerHTML = `<div class="end-panel"><div class="dice">🎲</div><div class="big">${right} / ${total}</div>
      <p>${right === total ? 'Perfect round — legend!' : right >= total * .7 ? 'Strong round. One more?' : 'Good practice — play again and beat it.'}</p>
      <button class="primary" id="again">Play a new round</button></div>`;
    $('#again', area).onclick = () => startGame(currentGame);
  }
  show();
}

/* ================= GAMES ================= */
const GAMES = {
  tense: { icon: '⏳', name: 'Tense Trap', cat: 'Grammar · verb tenses', how: 'Ten sentences, four verb forms. Spot the time clue first, then choose. 3 in a row = streak bonus.',
    start(a) { mcqRound(a, pick(TENSES, 10).map(t => ({ prompt: gapify(t[0]), options: t[1], answer: t[1][t[2]], why: t[3] }))); } },
  prep: { icon: '📍', name: 'Preposition Blitz', cat: 'Grammar · prepositions · 60 s', how: 'Beat the clock: as many prepositions as you can in 60 seconds. Small words, big difference.',
    start(a) { timedRound(a, 60, () => { const p = PREPS[Math.floor(Math.random() * PREPS.length)]; return { prompt: gapify(p[0]), options: p[2], answer: p[1], why: p[3] }; }); } },
  art: { icon: '🅰️', name: 'Article Attack', cat: 'Grammar · a / an / the / —', how: 'a, an, the — or nothing at all? Ten quick decisions.',
    start(a) { mcqRound(a, pick(ARTICLES, 10).map(t => {
      const multi = t[1].includes('…');
      const opts = multi ? shuffle(["a … The", "the … A", "a … A", "the … The"]) : ARTICLE_OPTS;
      return { prompt: gapify(t[0]), options: opts, answer: t[1], why: t[2] };
    }), { keepOrder: true }); } },
  syntax: { icon: '🧩', name: 'Syntax Shuffle', cat: 'Syntax · word order', how: 'Click the words in the right order. Questions, adverbs, inversions — English word order is strict!',
    start(a) { syntaxGame(a); } },
  question: { icon: '❓', name: 'Question Master', cat: 'Syntax · asking questions', how: 'Read the situation and pick the perfectly built question. Watch the auxiliary!',
    start(a) { mcqRound(a, pick(QUESTIONS, 10).map(q => ({ prompt: '<span style="font-size:1.05rem;color:#5f6b78">Situation:</span><br>' + esc(q[0]), options: q[1], answer: q[1][q[2]], why: q[3] }))); } },
  frenglish: { icon: '🕵️', name: 'Frenglish Detective', cat: 'Vocabulary · avoid French traps', how: 'One sentence is "Frenglish", one is natural English. Choose the one an Australian would actually say.',
    start(a) { mcqRound(a, pick(FRENGLISH, 10).map(f => ({ prompt: 'Which sounds natural?', options: [f[0], f[1]], answer: f[1], why: f[2] }))); } },
  aussie: { icon: '🦘', name: 'Aussie Memory', cat: 'Vocabulary · Australian English', how: 'Flip two cards: find each Aussie word and its meaning. Fewer flips = more points. Perfect for game night.',
    start(a) { memoryGame(a); } },
  phrasal: { icon: '🔗', name: 'Phrasal Connect', cat: 'Vocabulary · phrasal verbs', how: 'Click a phrasal verb, then its meaning. Clear the board as fast as you can.',
    start(a) { matchGame(a); } },
  hang: { icon: '🔤', name: 'Hangword', cat: 'Spelling · vocabulary', how: 'Read the clue and guess the word letter by letter. Six lives. (Remember: girlfriend, backpacker…)',
    start(a) { hangGame(a); } },
  taboo: { icon: '🚫', name: 'Taboo', cat: 'Speaking · party game', how: 'Make your team guess the word without saying it — or any of the forbidden words. 60 seconds per team.',
    start(a) { tabooGame(a); } },
  minute: { icon: '⏱️', name: 'Just a Minute', cat: 'Speaking · fluency', how: 'Roll a topic. Speak for 60 seconds: no long pauses, no French, no repeating the same idea. Your friends judge!',
    start(a) { minuteGame(a); } },
  wyr: { icon: '🤔', name: 'Would You Rather', cat: 'Speaking · conditionals', how: 'Choose — then justify with a conditional. “I’d rather… because if I…, I would…” Debate with the table!',
    start(a) { wyrGame(a); } }
};

function timedRound(area, secs, next) {
  let left = secs, right = 0, done = 0, timer = null, it = null;
  area.innerHTML = `<div class="center"><p>Ready? You have <b>${secs} seconds</b>.</p><button class="primary" id="go">▶ Start</button></div>`;
  $('#go', area).onclick = begin;
  function begin() {
    area.innerHTML = `<div class="game-foot" style="margin-top:0"><span class="timer" id="tm">${left}</span><span class="small" id="tally">0 correct</span></div><div id="q"></div>`;
    timer = setInterval(() => { left--; const t = $('#tm', area); if (!t) return clearInterval(timer); t.textContent = left; if (left <= 10) t.classList.add('low'); if (left <= 0) { clearInterval(timer); finish(); } }, 1000);
    area._cleanup = () => clearInterval(timer);
    ask();
  }
  function ask() {
    it = next(); const q = $('#q', area); if (!q) return;
    q.innerHTML = `<div class="prompt">${it.prompt}</div><div class="options">${shuffle(it.options).map(o => `<button class="opt" data-o="${esc(o)}">${esc(o)}</button>`).join('')}</div><div class="feedback" id="fb"></div>`;
    $$('.opt', q).forEach(b => b.onclick = () => {
      if (left <= 0) return;
      const ok = b.dataset.o === it.answer; done++; if (ok) right++;
      award(ok, 5);
      $$('.opt', q).forEach(x => { x.disabled = true; if (x.dataset.o === it.answer) x.classList.add('correct'); });
      if (!ok) { b.classList.add('wrong'); const fb = $('#fb', q); fb.className = 'feedback bad'; fb.textContent = '❌ ' + it.answer + ' — ' + it.why; }
      $('#tally', area).textContent = right + ' correct';
      setTimeout(() => { if (left > 0) ask(); }, ok ? 350 : 1500);
    });
  }
  function finish() {
    area.innerHTML = `<div class="end-panel"><div class="dice">⏱️</div><div class="big">${right} / ${done}</div><p>correct answers in ${secs} seconds</p><button class="primary" id="again">Go again</button></div>`;
    $('#again', area).onclick = () => startGame(currentGame);
  }
}

function syntaxGame(area) {
  const set = pick(SYNTAX, 8); let i = 0, right = 0;
  function show() {
    if (i >= set.length) {
      area.innerHTML = `<div class="end-panel"><div class="dice">🧩</div><div class="big">${right} / ${set.length}</div><p>sentences rebuilt perfectly</p><button class="primary" id="again">New sentences</button></div>`;
      $('#again', area).onclick = () => startGame(currentGame); return;
    }
    const target = set[i];
    const words = target.replace(/[.?!]$/, '').split(' ');
    const end = target.slice(-1);
    let tiles = shuffle(words.map((w, k) => ({ w, k })));
    if (tiles.map(t => t.w).join(' ') === words.join(' ')) tiles = tiles.reverse();
    const placed = [];
    area.innerHTML = `<div class="small">Sentence ${i + 1} / ${set.length} · ends with “${end}”</div>
      <div class="answer-line" id="line"></div><div class="tiles" id="pool"></div>
      <div class="feedback" id="fb"></div>
      <div class="game-foot"><button class="ghost" id="undo">↶ Undo</button><button class="primary" id="nextQ" style="display:none">Next →</button></div>`;
    const draw = () => {
      $('#line', area).innerHTML = placed.map((t, j) => `<button class="tile" data-j="${j}">${esc(t.w)}</button>`).join('') || '<span class="small">Click the words below…</span>';
      $('#pool', area).innerHTML = tiles.filter(t => !placed.includes(t)).map(t => `<button class="tile" data-k="${t.k}">${esc(t.w)}</button>`).join('');
      $$('#pool .tile', area).forEach(b => b.onclick = () => { placed.push(tiles.find(t => t.k === +b.dataset.k)); draw(); check(); });
      $$('#line .tile', area).forEach(b => b.onclick = () => { if (placed.length === words.length) return; placed.splice(+b.dataset.j, 1); draw(); });
    };
    const check = () => {
      if (placed.length !== words.length) return;
      const said = placed.map(t => t.w).join(' ');
      const ok = said === words.join(' ');
      const fb = $('#fb', area); fb.className = 'feedback ' + (ok ? 'ok' : 'bad');
      fb.innerHTML = ok ? `✅ <b>Perfect:</b> ${esc(target)} <button class="listen" id="lst">🔊</button>` : `❌ <b>Correct order:</b> ${esc(target)} <button class="listen" id="lst">🔊</button>`;
      $('#lst', area).onclick = () => speak(target);
      if (ok) right++; award(ok, 15);
      $('#undo', area).style.display = 'none';
      const n = $('#nextQ', area); n.style.display = 'inline-block'; n.onclick = () => { i++; show(); };
    };
    $('#undo', area).onclick = () => { if (placed.length < words.length) { placed.pop(); draw(); } };
    draw();
  }
  show();
}

function memoryGame(area) {
  const pairs = pick(AUSSIE, 8);
  let cards = shuffle(pairs.flatMap((p, k) => [{ k, t: p[0], term: true }, { k, t: p[1] }]));
  let open = [], matched = 0, flips = 0, lock = false;
  area.innerHTML = `<div class="game-foot" style="margin-top:0"><span class="small">Flips: <b id="flips">0</b></span><span class="small">Tip: say each card aloud — <i>“arvo means afternoon”</i></span></div><div class="memory" id="mem"></div>`;
  $('#mem', area).innerHTML = cards.map((c, i) => `<button class="mcard" data-i="${i}" aria-label="Card"><span class="face back">🦘</span><span class="face front" style="${c.term ? 'color:#e5603a;font-family:Georgia,serif;font-size:1.05rem' : ''}">${esc(c.t)}</span></button>`).join('');
  $$('.mcard', area).forEach(el => el.onclick = () => {
    const c = cards[+el.dataset.i];
    if (lock || el.classList.contains('flip')) return;
    el.classList.add('flip'); open.push(el); flips++; $('#flips', area).textContent = flips;
    if (c.term) speak(c.t);
    if (open.length === 2) {
      const [a, b] = open.map(e => cards[+e.dataset.i]);
      if (a.k === b.k) { open.forEach(e => e.classList.add('matched')); open = []; matched++; award(true, 10);
        if (matched === pairs.length) setTimeout(() => {
          const bonus = Math.max(0, 40 - (flips - 16) * 2); if (bonus) teamPoint(bonus);
          area.insertAdjacentHTML('beforeend', `<div class="end-panel"><div class="big">🎉 ${flips} flips</div><p>Efficiency bonus: +${bonus}. A true process analyst!</p><button class="primary" id="again">New board</button></div>`);
          $('#again', area).onclick = () => startGame(currentGame);
        }, 400);
      } else { lock = true; gStreak = 0; updateStats(); setTimeout(() => { open.forEach(e => e.classList.remove('flip')); open = []; lock = false; }, 900); }
    }
  });
}

function matchGame(area) {
  const set = pick(PHRASAL, 6);
  const left = shuffle(set.map((p, k) => ({ k, t: p[0] })));
  const right = shuffle(set.map((p, k) => ({ k, t: p[1] })));
  let sel = null, done = 0, mistakes = 0; const t0 = Date.now();
  area.innerHTML = `<div class="match"><div class="match-col" id="L">${left.map(x => `<button class="mitem" data-k="${x.k}" style="font-weight:700">${esc(x.t)}</button>`).join('')}</div>
    <div class="match-col" id="R">${right.map(x => `<button class="mitem" data-k="${x.k}">${esc(x.t)}</button>`).join('')}</div></div><div id="end"></div>`;
  $$('#L .mitem', area).forEach(b => b.onclick = () => { if (b.classList.contains('done')) return; $$('#L .mitem', area).forEach(x => x.classList.remove('sel')); b.classList.add('sel'); sel = b; speak(b.textContent); });
  $$('#R .mitem', area).forEach(b => b.onclick = () => {
    if (!sel || b.classList.contains('done')) return;
    if (sel.dataset.k === b.dataset.k) { sel.classList.remove('sel'); sel.classList.add('done'); b.classList.add('done'); sel.disabled = b.disabled = true; sel = null; done++; award(true, 10);
      if (done === set.length) { const s = Math.round((Date.now() - t0) / 1000);
        $('#end', area).innerHTML = `<div class="end-panel"><div class="big">${s}s</div><p>${mistakes} mistake${mistakes === 1 ? '' : 's'}. Now make a sentence with two of them!</p><button class="primary" id="again">New set</button></div>`;
        $('#again', area).onclick = () => startGame(currentGame); }
    } else { mistakes++; award(false); b.classList.add('shake'); setTimeout(() => b.classList.remove('shake'), 400); }
  });
}

function hangGame(area) {
  const [word, clue] = HANG[Math.floor(Math.random() * HANG.length)];
  const guessed = new Set(); let lives = 6, over = false;
  function draw() {
    const shown = word.split('').map(ch => /[a-z]/.test(ch) ? (guessed.has(ch) || over ? ch : '') : ch);
    const won = word.split('').every(ch => !/[a-z]/.test(ch) || guessed.has(ch));
    area.innerHTML = `<div class="clue">💡 ${esc(clue)} <span class="small">(${word.length} letters)</span></div>
      <div class="hang-word">${shown.map((c, i) => `<span class="${word[i] === ' ' ? 'space' : ''}" style="${over && !guessed.has(word[i]) ? 'color:#b4483c' : ''}">${esc(c)}</span>`).join('')}</div>
      <div class="lives">${'❤️'.repeat(lives)}${'🤍'.repeat(6 - lives)}</div>
      <div class="keys">${'abcdefghijklmnopqrstuvwxyz'.split('').map(l => `<button class="key ${guessed.has(l) ? (word.includes(l) ? 'hit' : 'miss') : ''}" data-l="${l}" ${guessed.has(l) || over || won ? 'disabled' : ''}>${l}</button>`).join('')}</div>
      <div id="end"></div>`;
    $$('.key', area).forEach(k => k.onclick = () => guess(k.dataset.l));
    if (won && !over) { over = true; award(true, 10 + lives * 3); finish(true); }
    else if (over && !won) finish(false);
  }
  function guess(l) { if (over || guessed.has(l)) return; guessed.add(l); if (!word.includes(l)) { lives--; if (lives <= 0) { over = true; award(false); } } draw(); }
  function finish(win) {
    $('#end', area).innerHTML = `<div class="end-panel" style="padding:16px"><p>${win ? '🎉 Well spelled!' : '💀 The word was'} <b>${esc(word)}</b> <button class="listen" id="lst">🔊</button></p><button class="primary" id="again">Next word</button></div>`;
    $('#lst', area).onclick = () => speak(word);
    $('#again', area).onclick = () => startGame(currentGame);
  }
  area._keys = e => { if (/^[a-z]$/i.test(e.key) && document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'TEXTAREA') guess(e.key.toLowerCase()); };
  document.addEventListener('keydown', area._keys);
  area._cleanup = () => document.removeEventListener('keydown', area._keys);
  draw();
}

function tabooGame(area) {
  let deck = shuffle(TABOO), left = 60, timer = null, got = 0, card = null;
  area.innerHTML = `<div class="center"><p>${teams.length ? `It's <b>${esc(teams[activeTeam].name)}</b>'s turn.` : 'Tip: add teams in Party mode above.'} One person explains, the others guess. The person explaining holds the screen!</p>
    <button class="primary" id="go">▶ Start 60 seconds</button></div>`;
  $('#go', area).onclick = () => {
    area.innerHTML = `<div class="game-foot" style="margin-top:0"><span class="timer" id="tm">60</span><span class="small" id="tally">0 guessed</span></div>
      <div class="bigcard" id="card"></div>
      <div class="btn-row center"><button class="primary" id="got">✅ Got it (+10)</button><button class="ghost" id="skip">⏭ Skip</button><button class="ghost" id="buzz" style="border-color:#b4483c;color:#b4483c">🚫 Said a taboo word (−5)</button></div>`;
    const next = () => { if (!deck.length) deck = shuffle(TABOO); card = deck.pop(); $('#card', area).innerHTML = `<small>Make them say</small><div class="word">${esc(card[0])}</div><small>Don't say:</small><ul>${card.slice(1).map(w => `<li>${esc(w)}</li>`).join('')}</ul>`; };
    $('#got', area).onclick = () => { got++; $('#tally', area).textContent = got + ' guessed'; teamPoint(10); next(); };
    $('#skip', area).onclick = next;
    $('#buzz', area).onclick = () => { teamPoint(-5); next(); };
    next();
    timer = setInterval(() => { left--; const t = $('#tm', area); if (!t) return clearInterval(timer); t.textContent = left; if (left <= 10) t.classList.add('low');
      if (left <= 0) { clearInterval(timer);
        area.innerHTML = `<div class="end-panel"><div class="dice">🚫</div><div class="big">${got} words</div><p>${teams.length ? 'Pass to the next team!' : 'Nice! Play again?'}</p><button class="primary" id="again">${teams.length ? 'Next team ▶' : 'Play again'}</button></div>`;
        $('#again', area).onclick = () => { if (teams.length) { activeTeam = (activeTeam + 1) % teams.length; saveTeams(); renderTeams(); } startGame(currentGame); };
      } }, 1000);
    area._cleanup = () => clearInterval(timer);
  };
}

const CONNECTORS = ['First of all,', 'What I mean is…', 'On the other hand,', 'For example,', 'As a result,', 'Although…', 'To be honest,', 'All in all,'];
function minuteGame(area) {
  let timer = null;
  const roll = () => {
    const topic = MINUTE[Math.floor(Math.random() * MINUTE.length)];
    area.innerHTML = `<div class="bigcard"><span class="dice">🎲</span><div class="topic">${esc(topic)}</div><small>Speak for 60 seconds. Use at least 3 of these:</small>
      <ul style="margin-top:10px">${pick(CONNECTORS, 5).map(c => `<li style="text-decoration:none;background:rgba(79,143,128,.3);border-color:#4f8f80">${esc(c)}</li>`).join('')}</ul></div>
      <div class="game-foot" style="justify-content:center;gap:16px"><span class="timer" id="tm">60</span></div>
      <div class="btn-row center"><button class="primary" id="start">▶ Start</button><button class="ghost" id="reroll">🎲 Another topic</button></div>
      <div class="model"><b>Rules:</b> no pause longer than 3 seconds · no French · don't repeat the same idea. The table decides: if you made it, +20 for your team.</div>
      <div id="verdict"></div>`;
    $('#reroll', area).onclick = () => { clearInterval(timer); roll(); };
    $('#start', area).onclick = () => {
      let left = 60; $('#start', area).disabled = true; clearInterval(timer);
      timer = setInterval(() => { left--; const t = $('#tm', area); if (!t) return clearInterval(timer); t.textContent = left; if (left <= 10) t.classList.add('low');
        if (left <= 0) { clearInterval(timer); t.textContent = '⏰';
          $('#verdict', area).innerHTML = `<div class="btn-row center"><button class="primary" id="yes">🏆 Made it! (+20)</button><button class="ghost" id="no">Not this time</button></div>`;
          $('#yes', area).onclick = () => { teamPoint(20); gStreak++; updateStats(); roll(); };
          $('#no', area).onclick = () => { gStreak = 0; updateStats(); roll(); };
        } }, 1000);
    };
  };
  area._cleanup = () => clearInterval(timer);
  roll();
}

function wyrGame(area) {
  const deal = () => {
    const [a, b] = WYR[Math.floor(Math.random() * WYR.length)];
    area.innerHTML = `<div class="bigcard"><small>Would you rather…</small>
      <div class="topic">${esc(a)}</div><small>— or —</small><div class="topic">${esc(b)}?</div></div>
      <div class="pill-row"><button class="pill" data-c="0">Option 1</button><button class="pill" data-c="1">Option 2</button></div>
      <div id="frame"></div>
      <div class="btn-row center"><button class="ghost" id="deal">🎴 New card</button><button class="ghost" id="lst">🔊 Listen to the question</button></div>`;
    $('#lst', area).onclick = () => speak(`Would you rather ${a}, or ${b}?`);
    $('#deal', area).onclick = deal;
    $$('.pill', area).forEach(p => p.onclick = () => {
      $$('.pill', area).forEach(x => x.classList.remove('on')); p.classList.add('on');
      const choice = p.dataset.c === '0' ? a : b, other = p.dataset.c === '0' ? b : a;
      $('#frame', area).innerHTML = `<div class="model"><b>Build your answer (B2 frame):</b><br>
        “I'd rather <b>${esc(choice)}</b>. If I had to ${esc(other)}, I would probably… Besides, … That's why…”</div>
        <input class="text-in" id="wyrIn" placeholder="Type or say your answer…" style="margin-top:10px">
        <div class="btn-row"><button class="primary" id="chk">Check my frame</button><span class="small" id="chkMsg"></span></div>`;
      $('#chk', area).onclick = () => {
        const v = $('#wyrIn', area).value.toLowerCase();
        const has = { rather: /\b(i'd rather|i would rather)\b/.test(v), cond: /\bif i\b/.test(v), would: /\b(would|'d)\b/.test(v.replace(/i'd rather|i would rather/, '')) , because: /\b(because|since|as|that's why|besides)\b/.test(v) };
        const n = Object.values(has).filter(Boolean).length;
        $('#chkMsg', area).innerHTML = `${has.rather ? '✅' : '⬜'} I'd rather · ${has.cond ? '✅' : '⬜'} if I… · ${has.would ? '✅' : '⬜'} would · ${has.because ? '✅' : '⬜'} reason`;
        if (n === 4 && !$('#wyrIn', area).dataset.scored) { $('#wyrIn', area).dataset.scored = 1; award(true, 15); }
      };
    });
  };
  deal();
}

/* ================= SHELF ================= */
function renderShelf() {
  $('#gameShelf').innerHTML = Object.entries(GAMES).map(([k, g]) =>
    `<button class="game-tile" role="tab" data-g="${k}"><span class="gi">${g.icon}</span><b>${g.name}</b><small>${g.cat.split('·')[0].trim()}</small></button>`).join('');
  $$('.game-tile').forEach(t => t.onclick = () => startGame(t.dataset.g));
}
function startGame(key) {
  const area = $('#gameArea');
  if (area._cleanup) { area._cleanup(); area._cleanup = null; }
  if (currentGame !== key) { gScore = 0; gStreak = 0; }
  currentGame = key; store.set('lastGame', key);
  const g = GAMES[key];
  $$('.game-tile').forEach(t => { const on = t.dataset.g === key; t.classList.toggle('active', on); t.setAttribute('aria-selected', on); });
  $('#gameCat').textContent = g.cat; $('#gameTitle').textContent = g.icon + ' ' + g.name; $('#gameHow').textContent = g.how;
  updateStats();
  g.start(area);
}

/* ================= TOOLBAR / PRINT / SPEAK ================= */
function initToolbar() {
  const fr = store.get('fr', false);
  const setFr = on => { document.body.classList.toggle('show-fr', on); $('#frToggle').setAttribute('aria-pressed', on); $('#frToggle').textContent = '🇫🇷 FR help: ' + (on ? 'ON' : 'OFF'); store.set('fr', on); };
  setFr(fr);
  $('#frToggle').onclick = () => setFr(!document.body.classList.contains('show-fr'));
  const setAcc = () => { $('#accentToggle').textContent = '🔊 Accent: ' + ACCENTS[accentIdx][1]; store.set('accent', accentIdx); };
  setAcc();
  $('#accentToggle').onclick = () => { accentIdx = (accentIdx + 1) % ACCENTS.length; setAcc(); speak('G\'day Antoine! This is my accent.'); };
  const printOnly = cls => {
    document.body.classList.add(cls);
    let st = null;
    if (cls === 'print-cert') { st = document.createElement('style'); st.textContent = '@page{size:A4 landscape;margin:8mm}'; document.head.appendChild(st); }
    const done = () => { document.body.classList.remove(cls); if (st) st.remove(); window.removeEventListener('afterprint', done); };
    window.addEventListener('afterprint', done);
    window.print();
    setTimeout(done, 1500);
  };
  $('#printAll').onclick = () => window.print();
  $('#printCert').onclick = () => printOnly('print-cert');
  $('#printNote').onclick = () => printOnly('print-note');
  $$('[data-speak-target]').forEach(b => b.onclick = () => speak(b.previousElementSibling.dataset.speak));
}

/* ================= FOOTER EVALUATION ================= */
function initRating() {
  const r = $('#rating'); let val = store.get('rating', 0);
  const draw = () => { r.innerHTML = [1, 2, 3, 4, 5].map(n => `<button role="radio" aria-checked="${n === val}" class="${n <= val ? 'on' : ''}" data-n="${n}">${n}</button>`).join('');
    $$('button', r).forEach(b => b.onclick = () => { val = +b.dataset.n; store.set('rating', val); draw(); saved(); }); };
  const saved = () => { $('#evalSaved').textContent = val ? `Saved on this device · rating ${val}/5 · ${new Date().toLocaleDateString('en-GB')}` : ''; };
  draw(); saved();
  const c = $('#evalComment'); c.value = store.get('comment', '');
  c.addEventListener('input', () => { store.set('comment', c.value); saved(); });
}

/* ================= INIT ================= */
renderBoard();
renderPitch();
renderTeams();
renderShelf();
initToolbar();
initRating();
startGame(store.get('lastGame', 'tense') in GAMES ? store.get('lastGame', 'tense') : 'tense');
})();
