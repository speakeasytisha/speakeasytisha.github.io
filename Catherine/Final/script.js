'use strict';
/* Catherine · A Life That Makes a Difference — v2 · SpeakEasy Tisha */
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

/* ---------- Storage (local only) ---------- */
const KEY = 'catherine-golden-heart-v2';
let saved = {};
try { saved = JSON.parse(localStorage.getItem(KEY) || 'null') || JSON.parse(localStorage.getItem('catherine-final-v1') || '{}') || {}; } catch (e) { saved = {}; }
function persist() { try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch (e) { const s = $('status'); if (s) s.textContent = 'Browser storage is unavailable here — download your letter to keep it.'; } }

/* ---------- Toast & confetti ---------- */
function toast(msg) { const t = $('toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('show'), 2600); }
const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
function confetti(n = 120) {
  if (reduce) return;
  const c = $('confetti'), x = c.getContext('2d'); c.width = innerWidth; c.height = innerHeight;
  const sym = ['♥', 'paw', '✦', '♥', '❀'], cols = ['#e2b45c', '#e79b93', '#cf6f5f', '#86a892', '#f4dcaa'];
  const p = Array.from({ length: n }, () => ({ x: Math.random() * c.width, y: -20 - Math.random() * c.height * .5, v: 2 + Math.random() * 3, s: 14 + Math.random() * 16, r: Math.random() * 6, w: Math.random() * .04 - .02, t: sym[Math.floor(Math.random() * sym.length)], col: cols[Math.floor(Math.random() * cols.length)] }));
  let f = 0;
  (function draw() {
    x.clearRect(0, 0, c.width, c.height);
    p.forEach(o => { o.y += o.v; o.r += o.w; o.x += Math.sin(o.y / 40); x.save(); x.translate(o.x, o.y); x.rotate(o.r); x.fillStyle = o.col; if (o.t === 'paw') { const k = o.s / 20; x.beginPath(); x.ellipse(0, 4 * k, 5 * k, 4 * k, 0, 0, 7); [[-6, -2], [-2, -5], [2, -5], [6, -2]].forEach(([a, b]) => { x.moveTo(a * k + 2 * k, b * k); x.arc(a * k, b * k, 2 * k, 0, 7); }); x.fill(); } else { x.font = o.s + 'px serif'; x.fillText(o.t, 0, 0); } x.restore(); });
    if (++f < 260) requestAnimationFrame(draw); else x.clearRect(0, 0, c.width, c.height);
  })();
}

/* ---------- Hero stars ---------- */
(() => { const s = $('stars'); for (let i = 0; i < 40; i++) { const e = document.createElement('i'); e.style.left = Math.random() * 100 + '%'; e.style.top = Math.random() * 70 + '%'; e.style.animationDelay = (Math.random() * 3) + 's'; s.appendChild(e); } })();

/* ---------- Audio (never automatic) ---------- */
function say(text) {
  if (!('speechSynthesis' in window)) { toast('Audio is not available in this browser.'); return; }
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text), lang = $('accent').value;
  u.lang = lang; u.rate = .9;
  const vs = speechSynthesis.getVoices();
  const v = vs.find(v => v.lang === lang) || vs.find(v => v.lang && v.lang.replace('_', '-').startsWith(lang)) || vs.find(v => /^en/i.test(v.lang));
  if (v) u.voice = v;
  speechSynthesis.speak(u);
}
if ('speechSynthesis' in window) speechSynthesis.getVoices();
$('stop').onclick = () => window.speechSynthesis && speechSynthesis.cancel();
$('fr').onchange = () => document.body.classList.toggle('showfr', $('fr').checked);

/* ---------- Hearts (game completion) ---------- */
const GAMES = [['quiz', 'Our Year Quiz'], ['pairs', 'Kindness Pairs'], ['letters', 'Portrait in Letters'], ['garden', 'Sentence Garden'], ['connect', 'Connect the Thought']];
saved.hearts = saved.hearts || {};
function heartsUI() {
  const n = GAMES.filter(([k]) => saved.hearts[k]).length;
  $('heartCount').textContent = n; $('heartFill').style.width = (n / GAMES.length * 100) + '%';
  document.querySelectorAll('#tabs button').forEach(b => { b.querySelector('.done').textContent = saved.hearts[b.dataset.tab] ? ' ♥' : ''; });
  return n;
}
function winHeart(k) {
  if (saved.hearts[k]) return;
  saved.hearts[k] = true; persist();
  const n = heartsUI();
  if (n === GAMES.length) { confetti(180); toast('♥ All five golden hearts! Scroll down to your award…'); }
  else { confetti(60); toast(`♥ Golden heart won! ${n} / ${GAMES.length}`); }
}

/* ======================================================
   02 · OUR YEAR
   ====================================================== */
const lessons = [{"n": 1, "date": "17/11/2025", "title": "Introduction", "description": "Vérifier les objectifs, introduction", "category": "Life, family & conversations", "links": ["https://docs.google.com/presentation/d/1xfbqBzIjnWhlFFH7YjORRzrX8JRIDTUg/edit?usp=sharing&ouid=109556509326335338714&rtpof=true&sd=true"]}, {"n": 2, "date": "24/11/2025", "title": "Airport part 1", "description": "Vocabulary, exercises, I have/I have got, How many / How much, questions, MODAL VERBS , dialogue, present simple, present continuous", "category": "Travel & new horizons", "links": ["https://docs.google.com/presentation/d/1XZFTpzriqCcvslnCd5DzEhudjZ4TqWI4/edit?usp=sharing&ouid=109556509326335338714&rtpof=true&sd=true"]}, {"n": 3, "date": "01/12/2025", "title": "Airport part 2", "description": "Vocabulary, directions, car rental, exercises, past simple, dialogues, reading comprehension,", "category": "Travel & new horizons", "links": ["https://docs.google.com/presentation/d/1XZFTpzriqCcvslnCd5DzEhudjZ4TqWI4/edit?usp=sharing&ouid=109556509326335338714&rtpof=true&sd=true"]}, {"n": 4, "date": "15/12/2025", "title": "INTRODUCTION AU TEST", "description": "Exam presentation and mock test", "category": "CLOE preparation", "links": ["https://speakeasytisha.github.io/cloe-exam-prep"]}, {"n": 5, "date": "05/01/2026", "title": "Hotel", "description": "Vocabulary, reading comprehension, Using \"Would\" for Preferences, exercises", "category": "Travel & new horizons", "links": ["https://docs.google.com/presentation/d/1voDSMCynGCwYSM2_KDtrw8hGHzgXSkt4/edit?usp=sharing&ouid=109556509326335338714&rtpof=true&sd=true"]}, {"n": 6, "date": "12/01/2026", "title": "Hotel", "description": "Vocabulary, grammar, listening, oral exercises, Would/Could/Can", "category": "Travel & new horizons", "links": ["https://docs.google.com/presentation/d/1HtmTXk4U2We6vmq2Q3bnsiTvH1bPblV3/edit?usp=sharing&ouid=109556509326335338714&rtpof=true&sd=true"]}, {"n": 7, "date": "09/02/2026", "title": "Hotel", "description": "Vocabulary, grammar, reading, oral exercises, Would/Could/Can, prepositions of time, present simple", "category": "Travel & new horizons", "links": ["https://docs.google.com/presentation/d/1CUh0ip75qZnXC4LnXiTxpASsMzQNm4jo/edit?usp=sharing&ouid=109556509326335338714&rtpof=true&sd=true"]}, {"n": 8, "date": "20/02/2026", "title": "Hotel Nikko (cont)", "description": "Time, e-mail, negatives, questions", "category": "Travel & new horizons", "links": ["https://docs.google.com/presentation/d/1-zqB17a4w5Ku0UxQ-2pxnWXuVLDr5YDr/edit?usp=sharing&ouid=109556509326335338714&rtpof=true&sd=true"]}, {"n": 9, "date": "23/02/2026", "title": "Getting around the hotel/FEATURES & REQUESTS", "description": "Vocabulary, exercises, There is / There are , Features, ✅ Look & Describe, Prepositions of Place, Where is/ Where are?, IMPERATIVES (SIMPLE INSTRUCTIONS)", "category": "Travel & new horizons", "links": ["https://docs.google.com/presentation/d/1-zqB17a4w5Ku0UxQ-2pxnWXuVLDr5YDr/edit?usp=drive_link&ouid=109556509326335338714&rtpof=true&sd=true"]}, {"n": 10, "date": "02/03/2026", "title": "About Me:  Youth Justice Volunteer", "description": "describe a volunteer role supporting teenagers in youth justice: roles, tasks, court vocabulary, supportive communication, and follow-up.", "category": "Purpose, justice & animals", "links": ["https://speakeasytisha.github.io/speakeasy-youth-justice-volunteer-A2.html"]}, {"n": 11, "date": "09/03/2026", "title": "About Me: Animal Rescue", "description": "talk about rescue work, daily tasks, motivation, and experience — with grammar, vocabulary, and speaking practice", "category": "Purpose, justice & animals", "links": ["https://speakeasytisha.github.io/animal-volunteer-followup.html", "https://speakeasytisha.github.io/animal-next-step.html"]}, {"n": 12, "date": "16/03/2026", "title": "On the road to conversing:  your real life, in English", "description": "talk about future plans and schedules confidently — for family abroad, youth support, and animal rescue., Future tenses, time clauses, essives + Prepositions, Vocabulary, Dialogue Trainer, Practice Zone, speaking", "category": "Life, family & conversations", "links": ["https://speakeasytisha.github.io/speakeasy-road-to-conversing-future-toolkit-A2A2plus.html"]}, {"n": 13, "date": "23/03/2026", "title": "On the road to conversing: Past Simple", "description": "Tell a short story: Last week, I visited… We went… I met… Ask natural questions: Did you…? What did you do? How was it? React and continue: Really? That’s great! Oh no… Why? Use connectors: because, so, then, after that, however, Do the Grammar course (section 2) + mini checks. Explore Vocabulary (section 3). Play the Dialogue Lab (section 4) with choices. Build your personal story in Story Builder (section 5).", "category": "Life, family & conversations", "links": ["https://speakeasytisha.github.io/speakeasy-road-to-conversing-family-abroad-A2.html"]}, {"n": 14, "date": "30/03/2026", "title": "On the road to conversing: Present Perfect", "description": "🧠 Grammar focus Have/has + past participle already / yet / just / ever / never for / since Past simple: yesterday / last…, Grammar toolkit → Irregular trainer → Dialogue → Practice → Ensemble Builder.", "category": "Life, family & conversations", "links": ["https://speakeasytisha.github.io/speakeasy-road-to-conversing-catching-up-present-perfect-DENMARK-A2A2plus_v4.html"]}, {"n": 15, "date": "10/04/2026", "title": "CLOE", "description": "training simulation. Exam feel + friendly support: instant correction, hints, and why it works", "category": "CLOE preparation", "links": ["https://speakeasytisha.github.io/cloe-exam-simulator-general.html"]}, {"n": 16, "date": "13/04/2026", "title": "Storytelling Quest", "description": "Future tenses in English ✨ Plan a weekend (or a trip) using will, (be) going to, and the present continuous, Sequencing & Storytelling Quest Connectors (EN+FR) + Verb tenses • Safari + Animal rescue + Youth support , Learn connectors + translations (section 1). Review verb tenses (section 2). Do practice (section 3) for instant feedback. Write a guided text + compare with the model (section 5).", "category": "Creativity & storytelling", "links": ["https://speakeasytisha.github.io/future-plans.html", "https://speakeasytisha.github.io/speakeasy-sequencing-storytelling-quest-A2A2plus.html"]}, {"n": 17, "date": "20/04/2026", "title": "Storytelling Sequencing", "description": "Start with a role‑play (Vet / Youth / Safari)., Learn connectors + translations. Review the tenses cards. Do Practice (QCM + Fill‑in + Story builder). Write a guided text and compare with the model.", "category": "Creativity & storytelling", "links": ["https://speakeasytisha.github.io/speakeasy-sequencing-storytelling-quest-A2A2plus_nextlevel_SINGLE_v7.html"]}, {"n": 18, "date": "27/04/2026", "title": "Storytelling Future Plans", "description": "0) Model conversations (read first) 📖 : 1) Why present perfect makes conversations amazing ✨: 2) Present perfect — complete grammar toolkit 🧩: 3) V3 verbs (past participles) 🔥: 4) Practice — very guided 🎯: 5) Conversation order (drag OR tap) 💬: 6) Sentence builder (tap tiles) 🧱: 7) Dialogue trainer (choose reply) 🎭: 8) Writing studio (guided + model) ✍️: 9) Vocabulary (icons + FR) 🧠:", "category": "Creativity & storytelling", "links": ["https://speakeasytisha.github.io/speakeasy-present-perfect-conversation-magic-A2A2plus.html"]}, {"n": 19, "date": "04/05/2026", "title": "MATISSE EXHIBITION", "description": "talk about your Matisse exhibition visit 🖼️ By the end, you can explain your plan, describe what you saw, and give your opinion with clear tenses and art vocabulary.", "category": "Creativity & storytelling", "links": ["https://speakeasytisha.github.io/speakeasy-matisse-exhibition-writing-A2A2plus_v2.html"]}, {"n": 20, "date": "11/05/2026", "title": "DENMARK", "description": "Denmark Family Visit Survival A guided lesson to help you visit your son and daughter-in-law in Denmark, make plans naturally, talk about your work, and communicate clearly during your stay. Warm-up: introduce yourself, ask and answer questions Useful vocabulary with French translation Prepositions lesson for travel, place, movement, and plans Adjectives and adverbs lesson with formation rules Guided family visit dialogues Interactive roleplay for the trip Writing practice", "category": "Travel & new horizons", "links": ["https://speakeasytisha.github.io/denmark-family-visit-survival-v5.html"]}, {"n": 21, "date": "22/05/2026", "title": "DENMARK", "description": "1) Warm-up — your trip in a few words, 2) Reading — a beautiful trip by the sea, 3) Grammar workshop — tell the story clearly, 4) Vocabulary studio — coast, family visit, feelings, 5) Denmark, countries and nationalities,", "category": "Travel & new horizons", "links": ["https://speakeasytisha.github.io/catherine-denmark-coast-followup-v2.html"]}, {"n": 22, "date": "28/05/2026", "title": "Denmark Visit", "description": "6) Real-life dialogues — practical and natural, 7) Writing studio — a thank-you note to your son and daughter-in-law", "category": "Travel & new horizons", "links": ["https://speakeasytisha.github.io/catherine-denmark-coast-followup-v2.html"]}, {"n": 23, "date": "02/06/2026", "title": "Syntax and little words that change meaning", "description": "Vocabulary map , Syntax lab — English vs French in a simple way, Chunk harbor — little words that change meaning , Question café — ask faster, answer more naturally , Roleplay pier — a real family-visit conversation, Postcard studio — guided writing", "category": "Life, family & conversations", "links": ["https://speakeasytisha.github.io/Catherine/Lesson_23/catherine-cloe-coastal-quest.html", "https://speakeasytisha.github.io/Catherine/Lesson_23/catherine-cloe-syntax-chunks.html"]}, {"n": 24, "date": "15/06/2026", "title": "Conversation Flow Café/CLOE", "description": "1) Warm-up — your elegant everyday English, 2) Lifestyle vocabulary studio , 3) Grammar lesson — which / that / where / why / when , 4) Grammar lesson — this / that / these / those , 5) Spa story lab — tell the experience naturally , 6) Interactive roleplay — natural conversation after the spa , 7) Guided writing — from simple sentences to fluid English , https://speakeasytisha.github.io/cloe-exam-perfection-recreation.html https://docs.google.com/document/d/1i_fwh9n3xNP9oGfG53wTkYHLOArIeqycugXhv_KV7V4/edit?usp=sha", "category": "Life, family & conversations", "links": ["https://speakeasytisha.github.io/cloe-exam-perfection-recreation.html", "https://docs.google.com/document/d/1i_fwh9n3xNP9oGfG53wTkYHLOArIeqycugXhv_KV7V4/edit?usp=sharing", "https://speakeasytisha.github.io/Catherine/Lesson_24/catherine-conversation-flow-cafe-v2.html"]}, {"n": 25, "date": "25/06/2026", "title": "Oral Sprint/ How to Talk About Real-Life Situations", "description": "Oral Sprint", "category": "Life, family & conversations", "links": ["https://docs.google.com/document/d/1QniGn3MWQ2FGE2rRFnhC_5RpLGVn3LJLmH7eEDyoqLs/edit?usp=sharing"]}, {"n": 26, "date": "29/06/2026", "title": "Preferences, Comparatives & Superlatives Studio", "description": "1. Preference phrases 2. Vocabulary by category 3. Comparatives lesson 4. Superlatives lesson 5. Adjectives & adverbs 6. Guided speaking 7. Guided writing 8. Final CLOE challenge", "category": "Grammar & building confidence", "links": ["https://speakeasytisha.github.io/Catherine/Lesson_27/catherine-preferences-comparatives-superlatives.html"]}, {"n": 27, "date": "06/07/2026", "title": "Question Masterclass", "description": "recognise the key word of the question, build the question with the correct tense, reuse the question to build your answer, feel more comfortable for real conversation and the CLOE exam.", "category": "Life, family & conversations", "links": ["https://speakeasytisha.github.io/Catherine/Lesson_29/catherine-question-masterclass.html"]}, {"n": 28, "date": "20/07/2026", "title": "Summer in Denmark: Plan, Compare, Speak Naturally", "description": "talk about your summer plans clearly, say what you would like to do, compare different options naturally, answer CLOE-style questions with more confidence. 1. Warm-up 2. Vocabulary studio 3. Grammar toolkit 4. Question → answer builder 5. Real-life dialogues 6. Guided speaking", "category": "Travel & new horizons", "links": ["https://speakeasytisha.github.io/Catherine/Lesson_28/catherine-summer-denmark-plan-speak-naturally.html"]}, {"n": 29, "date": "23/07/2026", "title": "Blast from the Past", "description": "By the end of this lesson, you can: contact someone you have not spoken to in a long time, talk about your present life and your regular routine, talk about the past and shared memories, use present simple, present continuous, past simple, past continuous, and present perfect more naturally, write and speak in a warm, personal, structured way. 1. Warm-up 2. Vocabulary by category 3. Connectors & sequencing 4. Grammar toolkit 5. Step-by-step catch-up guide 6. Memory language 7. Practice zone", "category": "Life, family & conversations", "links": ["https://speakeasytisha.github.io/Catherine/Lesson_29/catherine-blast-from-the-past-v2.html"]}, {"n": 30, "date": "30/07/2026", "title": "Discussion", "description": "Key vocabulary, Important structure: have something done , Model questions and answers", "category": "Life, family & conversations", "links": ["https://docs.google.com/document/d/1lqyHZTvzF3eWbmLi98F2NZBtDzZFBJIv/edit?usp=sharing&ouid=106765992589502752758&rtpof=true&sd=true"]}, {"n": 31, "date": "03/08/2026", "title": "Build your story without facing a blank page.", "description": "Step 3 Pronouns: keep your story clear , Pronoun practice — 22 mixed exercises, Step 4 Choose the tense from the meaning, Tense practice — 22 mixed exercises, Step 5 Interactive practice: from words to meaning, Connect your ideas, Build complete answers https://speakeasytisha.github.io/Catherine/Lesson_31/Catherine-Life-Story-Qualiopi.html,", "category": "Life, family & conversations", "links": ["https://speakeasytisha.github.io/Catherine/Lesson_31/Catherine-Life-Story-Qualiopi.html", "https://speakeasytisha.github.io/Catherine/Lesson_31/catherine-life-story-pronouns-cloe-premium-rebuilt-v2.html"]}, {"n": 32, "date": "06/08/2026", "title": "My Life Journey\nPast · Present · Future", "description": "01 YOUR LIFE TIMELINE Past, present and future — one connected story , 02 SENTENCE CONSTRUCTION LAB Build the sentence before you speak , The Catherine sentence ladder , Build my complete sentence , Put the words in order , 03 GRAMMAR RUNWAY Choose the tense from the meaning, 04 PERSONAL VOCABULARY Your words for family, memories, home and plans ,", "category": "Life, family & conversations", "links": ["https://speakeasytisha.github.io/Catherine/Lesson_33/catherine-life-journey-cloe-premium-v2.html"]}, {"n": 33, "date": "12/08/2026", "title": "Azores and Corsica 🌿🌋🌊", "description": "1 · WARM-UP Your travel compass, 2 · DESTINATION KNOWLEDGE Travel facts you can actually use in conversation , 3 · VOCABULARY Nature & travel vocabulary studio , 4 · READING You and your husband compare two trips,", "category": "Travel & new horizons", "links": ["https://speakeasytisha.github.io/Catherine/Lesson_34/catherine-azores-corsica-studio.html"]}, {"n": 34, "date": "17/08/2026", "title": "Azores and Corsica 🌿🌋🌊 continued", "description": "5 · GRAMMAR LAB Six structures for richer travel English, 6 · LISTENING Listen, understand, respond, 7 · DIALOGUES Real-life conversation studio , 8 · SPEAKING Speaking ladder: from safe sentence to 90-second answer, 9 · WRITING Write a natural trip message, 10 · FINAL CLOE CHALLENGE Make a decision and keep the conversation going", "category": "Travel & new horizons", "links": ["https://speakeasytisha.github.io/Catherine/Lesson_34/catherine-azores-corsica-studio.html"]}, {"n": 35, "date": "24/08/2026", "title": "From Dubrovnik to Mljet & Montenegro", "description": "Activate your real itinerary Destination facts you can reuse 1 · WARM-UP Your real September trip, 2 · DESTINATION KNOWLEDGE Travel facts you can actually say , 3 · VOCABULARY Your Adriatic travel vocabulary studio , 4 · READING A trip that moves from sea to mountains ,", "category": "Travel & new horizons", "links": ["https://speakeasytisha.github.io/Catherine/Lesson_35/catherine-adriatic-travel-studio.html"]}, {"n": 36, "date": "27/08/2026", "title": "From Dubrovnik to Mljet & Montenegro continued", "description": "5 · GRAMMAR LAB Relative clauses first — then the travel structures around them, 6 · LISTENING Travel listening — information you need to catch , 7 · DIALOGUES Real-life conversation studio ,", "category": "Travel & new horizons", "links": ["https://speakeasytisha.github.io/Catherine/Lesson_35/catherine-adriatic-travel-studio.html"]}, {"n": 37, "date": "01/09/2026", "title": "From Dubrovnik to Mljet & Montenegro continued", "description": "8 · SPEAKING Speaking ladder: describe → connect → tell the story, Level 1 · One place Describe one place and say what you can do there. Use where or which. Level 2 · Two places Connect two destinations and explain the contrast between sea, history and nature.", "category": "Travel & new horizons", "links": ["https://speakeasytisha.github.io/Catherine/Lesson_35/catherine-adriatic-travel-studio.html"]}, {"n": 38, "date": "04/09/2026", "title": "From Dubrovnik to Mljet & Montenegro continued", "description": "Level 3 · Your journey, 9 · WRITING Write about your upcoming trip , 10 · FINAL CONVERSATION Tell someone about your trip without reading a script", "category": "Travel & new horizons", "links": ["https://speakeasytisha.github.io/Catherine/Lesson_35/catherine-adriatic-travel-studio.html"]}, {"n": 39, "date": "07/09/2026", "title": "COMPLETE CLOE REVIEW\r\nKnow the exam.\r\nKnow what to do.", "description": "01 THE BIG PICTURE Decode the CLOE before you answer anything", "category": "CLOE preparation", "links": ["https://speakeasytisha.github.io/Catherine/Lesson_39/index.html"]}, {"n": 40, "date": "11/09/2026", "title": "COMPLETE CLOE REVIEW\r\nKnow the exam.\r\nKnow what to do.", "description": "01 THE BIG PICTURE Decode the CLOE before you answer anything, 02 TASK TYPE LAB Recognise the mechanics before solving the English, TYPE 3 Word bank, TYPE 4 Sentence order, TYPE 5 Multiple choice, TYPE 6 Text order, If you do not know the answer…, 03 GRAMMAR SURVIVAL GUIDE The grammar you need to recognise quickly", "category": "CLOE preparation", "links": ["https://speakeasytisha.github.io/Catherine/Lesson_39/index.html"]}, {"n": 41, "date": "28/09/2026", "title": "PREPARATION AU TEST", "description": "03 GRAMMAR SURVIVAL GUIDE The grammar you need to recognise quickly, Present simple vs present continuous, Past & present perfect, will / be going to / present continuous, Auxiliary + subject + verb?, modal + base verb, Conditionals, Passive voice, Relative clauses, Comparisons, Prepositions, Gerund / infinitive, Linking words", "category": "CLOE preparation", "links": ["https://speakeasytisha.github.io/Catherine/Lesson_39/index.html"]}, {"n": 42, "date": "01/10/2026", "title": "PREPARATION AU TEST", "description": "Vocabulary & Exam MechanicsOne section. One hour. One clear objective. Work from left to right. The page starts as a coach and ends as an exam. 01 Exam DNA 8 min · know the mechanics 02 Winning technique 10 min · decode the clue 03 Vocabulary bank 12 min · build range 04 Guided lab 20 min · train every format 05 Real deal 10 min · help comes off, Grammar & Syntax Understand it. Spot it. Build it. Test it. Support is high at the beginning and deliberately reduced as you move toward the mini exam. 01 Grammar DNA 8 mi", "category": "CLOE preparation", "links": ["https://speakeasytisha.github.io/cloe/Mock/Lesson_1/index.html", "https://speakeasytisha.github.io/cloe/Mock/Lesson_2/index.html"]}, {"n": 43, "date": "05/10/2026", "title": "PREPARATION AU TEST", "description": "Expressions & Functional English Read the situation. Hear the intention. Choose the phrase. You begin with strong coaching and finish in a timed environment where the help disappears. 01 Expression DNA 7 min · know the target 02 R.E.A.C.T. 9 min · decode context 03 Expression bank 15 min · phrases by function 04 Guided lab 21 min · every mechanic 05 Real deal 8 min · timed challenge", "category": "CLOE preparation", "links": ["https://speakeasytisha.github.io/cloe/Mock/Lesson_3/index.html"]}, {"n": 44, "date": "08/10/2026", "title": "PREPARATION AU TEST", "description": "Reading Comprehension Understand the task. Scan the text. Prove the answer. Strong coaching comes first. By the final challenge, the hints disappear and the clock takes over. 01 Reading DNA 7 min · know the target 02 S.C.A.N. 9 min · find evidence 03 Text lab 14 min · professional documents 04 Guided lab 22 min · every mechanic 05 Real deal 8 min · timed challenge", "category": "CLOE preparation", "links": ["https://speakeasytisha.github.io/cloe/Mock/Lesson_4/index.html"]}, {"n": 45, "date": "12/10/2026", "title": "PREPARATION AU TEST", "description": "Listening Comprehension Read the question. Listen for meaning. Use listen two wisely. Strong coaching comes first. By the final challenge, the transcript and hints disappear and the two-play limit becomes part of the task. 01 Listening DNA 7 min · know the target 02 L.I.S.T.E.N. 9 min · hear with purpose 03 Audio lab 14 min · professional situations 04 Guided lab 22 min · coached practice 05 Real deal 8 min · timed challenge", "category": "CLOE preparation", "links": ["https://speakeasytisha.github.io/cloe/Mock/Lesson_5/index.html"]}, {"n": 46, "date": "15/10/2026", "title": "PREPARATION AU TEST", "description": "Professional Written Production, https://docs.google.com/document/d/1LrQw-MOQNZvfpJeaRFNFlSrJ9Wyg5r5A/edit?usp=sharing&ouid=106765992589502752758&rtpof=true&sd=true", "category": "CLOE preparation", "links": ["https://docs.google.com/document/d/1LrQw-MOQNZvfpJeaRFNFlSrJ9Wyg5r5A/edit?usp=sharing&ouid=106765992589502752758&rtpof=true&sd=true", "https://speakeasytisha.github.io/cloe/Mock/Lesson_6/index.html"]}, {"n": 47, "date": "19/10/2026", "title": "PREPARATION AU TEST", "description": "Express your opinion. Explain it. Defend it., 00 · Understand the task 01 · Five-step writing method 02 · Language & vocabulary 03 · Grammar before practice 04 · Mixed exercise lab 05 · Choose your subject 06 · Put a paragraph in order 07 · Guided writi", "category": "CLOE preparation", "links": ["https://speakeasytisha.github.io/cloe/Mock/Lesson_6/Lesson_6C/index.html"]}, {"n": 48, "date": "22/10/2026", "title": "PREPARATION AU TEST", "description": "https://docs.google.com/document/d/1opKAabcW3YcKFYVHfBCDrm6pz_77gyYkM2qylk3iSDY/edit?usp=sharing , 01 · Your interview map 02 · Your real-life introduction 03 · Past simple 04 · Present simple 05 · Used to / now 06 · Present perfect 06B · Build B1 answers 07 · Vocabulary & phrases 08 · Guided interview 09 · Exam simulation", "category": "CLOE preparation", "links": ["https://docs.google.com/document/d/1opKAabcW3YcKFYVHfBCDrm6pz_77gyYkM2qylk3iSDY/edit?usp=sharing", "https://speakeasytisha.github.io/Catherine/Lesson_41/index.html"]}, {"n": 49, "date": "03/11/2026", "title": "PREPARATION AU TEST", "description": "https://docs.google.com/document/d/1XHd_XQ8tNJ_uk9pdVdUC0YLhsISaY10t/edit?usp=sharing&ouid=106765992589502752758&rtpof=true&sd=true , 01 · Your interview map 02 · Your real-life introduction 02B · Fix your own sentences 03 · Past simple 04 · Present simple 05 · Used to / now 06 · Present perfect 06B · Build B1 answers 07 · Vocabulary & phrases 08 · Guided questions 09 · Interactive role-plays 10 · Opinion & discussion 11 · Full oral simulation", "category": "CLOE preparation", "links": ["https://docs.google.com/document/d/1XHd_XQ8tNJ_uk9pdVdUC0YLhsISaY10t/edit?usp=sharing&ouid=106765992589502752758&rtpof=true&sd=true", "https://speakeasytisha.github.io/Catherine/Lesson_41/index.html"]}];
const CATS = {
  'Travel & new horizons': ['cat-travel', 'Travel & new horizons'],
  'Life, family & conversations': ['cat-life', 'Life, family & conversations'],
  'Purpose, justice & animals': ['cat-purpose', 'Purpose, justice & animals'],
  'Creativity & storytelling': ['cat-create', 'Creativity & storytelling'],
  'Grammar & building confidence': ['cat-grammar', 'Grammar & confidence'],
  'CLOE preparation': ['cat-cloe', 'CLOE preparation']
};
const catClass = c => (CATS[c] || ['cat-grammar'])[0];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const MOMENTS = {
  '2025-11': 'Our very first steps — introductions and airport English.',
  '2025-12': 'Getting around: directions, car rental and a first look at the CLOE.',
  '2026-01': 'Hotel English — would, could and polite requests.',
  '2026-02': 'Hotel Nikko, e-mails, and describing places.',
  '2026-03': 'You told your own story: youth justice, animal rescue and family abroad.',
  '2026-04': 'Storytelling quests, future plans and a CLOE simulation.',
  '2026-05': 'Matisse — and getting ready for Denmark.',
  '2026-06': 'Conversation flow, little words that change meaning, comparatives.',
  '2026-07': 'Questions, summer in Denmark and a blast from the past.',
  '2026-08': 'Your life journey — and the Azores, Corsica and the Adriatic.',
  '2026-09': 'Dubrovnik to Montenegro, then the complete CLOE review.',
  '2026-10': 'CLOE preparation, skill by skill.',
  '2026-11': 'The final interview preparation — ready!'
};
const tidy = s => String(s).replace(/\s*[\r\n]+\s*/g, ' · ');
const byMonth = {};
lessons.forEach(l => { const [d, m, y] = l.date.split('/'); const k = `${y}-${m}`; (byMonth[k] = byMonth[k] || []).push(l); });
const monthKeys = Object.keys(byMonth).sort();
$('legend').innerHTML = Object.values(CATS).map(([c, n]) => `<span><i class="${c}"></i>${n}</span>`).join('');
$('ribbon').innerHTML = monthKeys.map((k, i) => { const [y, m] = k.split('-'); return `<button type="button" class="month" data-month="${k}" aria-pressed="${i === 0}"><b>${MONTHS[+m - 1].slice(0, 3)}</b><span class="note">${y} · ${byMonth[k].length} lesson${byMonth[k].length > 1 ? 's' : ''}</span><span class="dots">${byMonth[k].map(l => `<i class="${catClass(l.category)}"></i>`).join('')}</span></button>`; }).join('');
function showMonth(k) {
  const [y, m] = k.split('-');
  document.querySelectorAll('.month').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.month === k)));
  $('monthView').innerHTML = `<h3>${MONTHS[+m - 1]} ${y}</h3><p class="note">${esc(MOMENTS[k] || '')}</p>` + byMonth[k].map(l => `<div class="lesson"><div class="num">${l.n}</div><div><b>${esc(tidy(l.title))}</b> <span class="note">· ${esc(l.date)}</span><br><span class="note"><i class="${catClass(l.category)}" style="display:inline-block;width:8px;height:8px;border-radius:50%"></i> ${esc(l.category)}</span>${l.links.filter(u => /^https:\/\//.test(u)).slice(0, 2).map((u, i) => ` · <a href="${esc(u)}" target="_blank" rel="noopener noreferrer">open ${i + 1} ↗</a>`).join('')}</div></div>`).join('');
}
$('ribbon').onclick = e => { const b = e.target.closest('.month'); if (b) showMonth(b.dataset.month); };
showMonth(monthKeys[0]);

const memories = [
  ['✈', 'The first adventures', 'Airport and hotel English, requests and directions.', 'Where would you feel more independent using English today?', 'Où vous sentiriez-vous plus autonome en anglais aujourd’hui ?'],
  ['⚖', 'A world of purpose', 'Youth justice, social work and supportive communication.', 'What do you wish more people understood about working with young people?', 'Qu’aimeriez-vous que les gens comprennent mieux du travail avec les jeunes ?'],
  ['🐾', 'A place for animals', 'Animal rescue, motivation and caring for others.', 'Why is animal welfare important to you?', 'Pourquoi le bien-être animal est-il important pour vous ?'],
  ['🎨', 'A different way of seeing', 'The Matisse exhibition and expressing opinions about art.', 'What makes an exhibition memorable for you?', 'Qu’est-ce qui rend une exposition mémorable pour vous ?'],
  ['♡', 'Across borders, close at heart', 'Family visits and conversations in Denmark.', 'What do you enjoy most about spending time with your family in Denmark?', 'Qu’appréciez-vous le plus lors de vos séjours en famille au Danemark ?'],
  ['⛰', 'From sea to mountains', 'The Azores, Corsica, Dubrovnik, Mljet and Montenegro.', 'Which landscape would you most enjoy exploring again, and why?', 'Quel paysage aimeriez-vous redécouvrir et pourquoi ?']
];
$('memories').innerHTML = memories.map(([i, t, d, q, f]) => `<details class="card"><summary>${i} ${t}</summary><p style="margin-top:10px">${d}</p><p><b>${q}</b></p><p class="fr">${f}</p><button type="button" class="small" data-say="${esc(q)}">▶ Listen</button><div class="model">Start with: “What I enjoyed most was…” · “I remember when…” · “I think…”</div></details>`).join('');

function library() {
  const q = $('search').value.toLowerCase().trim();
  const found = lessons.filter(l => [l.title, l.description, l.date, l.category, l.n].join(' ').toLowerCase().includes(q));
  $('library').innerHTML = found.map(l => `<details><summary>${l.n} · ${esc(l.date)} · ${esc(tidy(l.title))}</summary><p class="note" style="margin-top:8px">${esc(l.description)}</p>${l.links.filter(u => /^https:\/\//.test(u)).map((u, i) => `<a class="btn small" href="${esc(u)}" target="_blank" rel="noopener noreferrer">Open resource ${i + 1} ↗</a>`).join('')}</details>`).join('') || '<p>No matching lessons.</p>';
}
$('search').oninput = library; library();

/* ======================================================
   03 · GAMES
   ====================================================== */
$('tabs').innerHTML = GAMES.map(([k, n], i) => `<button type="button" role="tab" data-tab="${k}" aria-selected="${i === 0}">${n}<span class="done"></span></button>`).join('');
function openTab(k) {
  document.querySelectorAll('#tabs button').forEach(b => b.setAttribute('aria-selected', String(b.dataset.tab === k)));
  document.querySelectorAll('.game').forEach(g => g.classList.toggle('active', g.id === 'g-' + k));
}
$('tabs').onclick = e => { const b = e.target.closest('button'); if (b) openTab(b.dataset.tab); };
openTab('quiz');
heartsUI();

/* --- Game 1 · Our Year Quiz (choices shuffled, text-based matching) --- */
const QUIZ = [
  ['Our very first lesson together was in…', 'November 2025', ['September 2025', 'January 2026'], 'It all began on 17 November 2025 — with introductions and your goals.'],
  ['In our first lessons, we practised English for…', 'the airport and the hotel', ['the restaurant and the bank', 'the hospital and the post office'], 'Check-in, directions, car rental, hotel requests — your first travel toolkit.'],
  ['In March, you described two of your volunteer roles. Which ones?', 'youth justice and animal rescue', ['a library and a museum', 'a school canteen and a sports club'], 'Two lessons that showed who you are: supporting teenagers and rescuing animals.'],
  ['Which artist’s exhibition did you tell me about in May?', 'Matisse', ['Monet', 'Picasso'], 'You explained your visit, described what you saw and gave your opinion.'],
  ['Who did you visit in Denmark?', 'your son and your daughter-in-law', ['your old school friends', 'your cousin and her husband'], 'We prepared the trip — and you even wrote them a thank-you note in English.'],
  ['Which islands with volcanoes and green landscapes did we explore?', 'the Azores', ['the Canary Islands', 'the Balearic Islands'], 'The Azores and Corsica — walking, volcanoes, vegetation and climate.'],
  ['Your Adriatic trip started in…', 'Dubrovnik', ['Venice', 'Split'], 'From Dubrovnik to Mljet and Montenegro — from sea to mountains.'],
  ['“Blast from the Past” was a lesson about…', 'contacting someone you have not spoken to in a long time', ['a history exhibition', 'a science-fiction film'], 'Catching up: present life, routines and shared memories.'],
  ['“I had my car repaired.” This structure is called…', 'have something done', ['the passive future', 'used to'], 'We met it in July: someone else does the action for you.'],
  ['How many recorded sessions did we share?', '54', ['29', '39'], 'Fifty-four sessions — from 17 November 2025 to 7 December 2026. Bravo!']
];
let qi = 0, qScore = 0, qOrder = [], qDone = false;
function quizStart() { qOrder = shuffle(QUIZ.map((_, i) => i)); qi = 0; qScore = 0; quizDraw(); }
function quizDraw() {
  $('quizScore').textContent = `${qScore} / ${QUIZ.length}`;
  $('quizBar').style.width = (qi / QUIZ.length * 100) + '%';
  if (qi >= QUIZ.length) {
    $('quizBox').innerHTML = `<h3>You scored ${qScore} / ${QUIZ.length}</h3><p>${qScore >= 8 ? 'What a memory! Our year clearly meant a lot to you, too.' : 'What a year — so many subjects, so many memories!'}</p><button type="button" class="primary" id="quizAgain">↻ Play again</button>`;
    $('quizAgain').onclick = quizStart; winHeart('quiz'); return;
  }
  const [q, right, wrong, why] = QUIZ[qOrder[qi]]; const opts = shuffle([right, ...wrong]);
  qDone = false;
  $('quizBox').innerHTML = `<div class="qnum">QUESTION ${qi + 1} OF ${QUIZ.length}</div><h3>${esc(q)}</h3><div class="opts">${opts.map(o => `<button type="button" data-opt="${esc(o)}">${esc(o)}</button>`).join('')}</div><p class="feedback" id="quizFb" aria-live="polite"></p><button type="button" class="primary" id="quizNext" hidden>Next →</button>`;
  $('quizBox').querySelectorAll('[data-opt]').forEach(b => b.onclick = () => {
    if (qDone) return;
    const ok = b.dataset.opt === right;
    if (ok) { qDone = true; qScore++; b.classList.add('right'); $('quizFb').className = 'feedback correct'; $('quizFb').textContent = '✓ Yes! ' + why; $('quizNext').hidden = false; $('quizScore').textContent = `${qScore} / ${QUIZ.length}`; }
    else { b.classList.add('wrong'); b.disabled = true; $('quizFb').className = 'feedback incorrect'; $('quizFb').textContent = 'Not quite — try another answer.'; if ($('quizBox').querySelectorAll('.wrong').length >= 2) { qDone = true; $('quizBox').querySelectorAll('[data-opt]').forEach(x => { if (x.dataset.opt === right) x.classList.add('right'); }); $('quizFb').textContent = 'The answer: ' + right + '. ' + why; $('quizNext').hidden = false; } }
  });
  $('quizNext').onclick = () => { qi++; quizDraw(); };
}
quizStart();

/* --- Game 2 · Kindness Pairs --- */
const PAIRS = [['♥', 'compassion', 'la compassion'], ['⚖', 'to stand up for someone', 'défendre quelqu’un'], ['🌱', 'a second chance', 'une seconde chance'], ['🐾', 'an animal shelter', 'un refuge pour animaux'], ['🤲', 'to look after', 'prendre soin de'], ['👂', 'to listen', 'écouter'], ['🏡', 'daughter-in-law', 'la belle-fille'], ['✦', 'to make a difference', 'faire la différence']];
let pOpen = [], pMoves = 0, pFound = 0, pLock = false;
function pairsStart() {
  pOpen = []; pMoves = 0; pFound = 0; pLock = false;
  const deck = shuffle(PAIRS.flatMap(([i, en, fr], k) => [{ k, html: `<em>${i}</em>${esc(en)}`, say: en }, { k, html: `<em>🇫🇷</em>${esc(fr)}` }]));
  $('pairsGrid').innerHTML = deck.map(c => `<button type="button" class="mcard" data-k="${c.k}" ${c.say ? `data-word="${esc(c.say)}"` : ''} aria-label="Hidden card"><span class="inner"><span class="face back">♥</span><span class="face front">${c.html}</span></span></button>`).join('');
  $('pairsFb').textContent = ''; pairsScore();
}
function pairsScore() { $('pairsScore').textContent = `Pairs ${pFound} / ${PAIRS.length} · Moves ${pMoves}`; }
$('pairsGrid').onclick = e => {
  const c = e.target.closest('.mcard'); if (!c || pLock || c.classList.contains('flip') || c.classList.contains('matched')) return;
  c.classList.add('flip'); c.setAttribute('aria-label', c.querySelector('.front').textContent); pOpen.push(c);
  if (pOpen.length < 2) return;
  pMoves++; const [a, b] = pOpen;
  if (a.dataset.k === b.dataset.k) {
    a.classList.add('matched'); b.classList.add('matched'); pOpen = []; pFound++;
    const p = PAIRS[+a.dataset.k]; $('pairsFb').className = 'feedback correct'; $('pairsFb').textContent = `✓ ${p[1]} = ${p[2]}`;
    if (pFound === PAIRS.length) { $('pairsFb').textContent = `Beautiful! All pairs found in ${pMoves} moves.`; winHeart('pairs'); }
  } else { pLock = true; setTimeout(() => { a.classList.remove('flip'); b.classList.remove('flip'); a.setAttribute('aria-label', 'Hidden card'); b.setAttribute('aria-label', 'Hidden card'); pOpen = []; pLock = false; }, 900); }
  pairsScore();
};
$('pairsReset').onclick = pairsStart; pairsStart();

/* --- Game 3 · Portrait in Letters --- */
const WORDS = [
  ['BRIGHT', 'Someone very intelligent, with a quick mind.', 'brillante', 'You often recognised the right structure before I had finished explaining it.'],
  ['KIND', 'Gentle, caring and good to others.', 'bienveillante', 'Young people, animals, family — your kindness reaches everyone around you.'],
  ['HONEST', 'Someone who always tells the truth.', 'honnête', 'You always said what you really thought — which made every conversation real.'],
  ['CURIOUS', 'Someone who always wants to learn and discover.', 'curieuse', 'From Matisse to the Azores, you were always ready to discover something new.'],
  ['GENEROUS', 'Someone who gives a lot — time, energy, attention.', 'généreuse', 'Even in retirement, you keep giving your time to those who need it.'],
  ['ENERGETIC', 'Full of life and energy.', 'pleine d’énergie', 'Running, travelling, volunteering… your energy is contagious!'],
  ['DETERMINED', 'Someone who keeps going until the goal is reached.', 'déterminée', 'Forty-nine sessions and a CLOE certificate: that is determination.'],
  ['COMPASSIONATE', 'Someone who feels and understands the pain of others.', 'pleine de compassion', 'You see the person behind every situation. That is a rare gift.']
];
let wi = 0, typed = [], tilesState = [];
saved.portrait = saved.portrait || [];
function lettersDraw() {
  const [w, clue, fr] = WORDS[wi];
  $('lettersScore').textContent = `Word ${wi + 1} / ${WORDS.length}`;
  $('lClue').innerHTML = `${esc(clue)} <span class="fr">(${esc(fr)})</span> · ${w.length} letters`;
  let mix; do { mix = shuffle(w.split('')); } while (mix.join('') === w && w.length > 2);
  tilesState = mix.map((ch, i) => ({ ch, i, used: false })); typed = [];
  $('lReveal').hidden = true; lettersRender();
}
function lettersRender() {
  const w = WORDS[wi][0];
  $('lSlots').innerHTML = w.split('').map((_, i) => `<span class="slot">${typed[i] ? typed[i].ch : ''}</span>`).join('');
  $('lTiles').innerHTML = tilesState.map(t => `<button type="button" class="tile${t.used ? ' used' : ''}" data-t="${t.i}" aria-label="Letter ${t.ch}">${t.ch}</button>`).join('');
  $('lPortrait').innerHTML = saved.portrait.length ? '<b style="width:100%">Your portrait so far:</b>' + saved.portrait.map(p => `<span>${esc(p)}</span>`).join('') : '';
}
function lettersSolved() {
  const [w, , fr, msg] = WORDS[wi];
  if (!saved.portrait.includes(w.toLowerCase())) { saved.portrait.push(w.toLowerCase()); persist(); }
  $('lReveal').hidden = false;
  const last = wi === WORDS.length - 1;
  $('lReveal').innerHTML = `<p><b>✓ ${w.toLowerCase()}</b> <span class="fr">— ${esc(fr)}</span></p><p>“${esc(msg)}” — Tisha</p><button type="button" class="small" data-say="You are ${w.toLowerCase()}. ${esc(msg)}">▶ Listen</button> <button type="button" class="primary small" id="lNext">${last ? 'See your whole portrait ✦' : 'Next word →'}</button>`;
  lettersRender();
  $('lNext').onclick = () => { if (last) { $('lReveal').innerHTML = `<p><b>This is you, Catherine:</b> ${WORDS.map(x => x[0].toLowerCase()).join(', ')}.</p><button type="button" class="small" id="lAgain">↻ Play again</button>`; $('lAgain').onclick = () => { wi = 0; lettersDraw(); }; winHeart('letters'); } else { wi++; lettersDraw(); } };
}
$('lTiles').onclick = e => {
  const b = e.target.closest('.tile'); if (!b) return;
  const t = tilesState.find(x => x.i === +b.dataset.t); if (t.used) return;
  t.used = true; typed.push(t); lettersRender();
  const w = WORDS[wi][0];
  if (typed.length === w.length) {
    if (typed.map(x => x.ch).join('') === w) lettersSolved();
    else { $('lReveal').hidden = false; $('lReveal').innerHTML = '<p class="incorrect">Almost! Tap ⌫ Undo and try another order.</p>'; }
  }
};
$('lUndo').onclick = () => { const t = typed.pop(); if (t) { t.used = false; $('lReveal').hidden = true; lettersRender(); } };
$('lHint').onclick = () => { const w = WORDS[wi][0]; typed.forEach(t => t.used = false); typed = []; const t = tilesState.find(x => x.ch === w[0]); t.used = true; typed.push(t); $('lReveal').hidden = true; lettersRender(); };
$('lShow').onclick = () => { const w = WORDS[wi][0]; tilesState.forEach(t => t.used = false); typed = []; w.split('').forEach(ch => { const t = tilesState.find(x => x.ch === ch && !x.used); t.used = true; typed.push(t); }); lettersSolved(); };
lettersDraw();

/* --- Game 4 · Sentence Garden --- */
const SENTENCES = [
  ['Everyone deserves a second chance.', 'Tout le monde mérite une seconde chance.'],
  ['I have always wanted to help young people.', 'J’ai toujours voulu aider les jeunes.'],
  ['Animals cannot speak, so we must speak for them.', 'Les animaux ne peuvent pas parler, alors nous devons parler pour eux.'],
  ['My family is the heart of my life.', 'Ma famille est le cœur de ma vie.'],
  ['Small actions can make a big difference.', 'De petites actions peuvent faire une grande différence.'],
  ['I will keep practising my English every week.', 'Je continuerai à pratiquer mon anglais chaque semaine.']
];
let si = 0, sLine = [], sPool = [], flowers = 0;
const norm = s => s.replace(/[.,]/g, '').trim().toLowerCase();
function gardenDraw() {
  if (si >= SENTENCES.length) { $('gFb').className = 'feedback correct'; $('gFb').textContent = '🌼 Your garden is in full bloom! Every sentence is a little piece of you.'; $('gLine').innerHTML = ''; $('gWords').innerHTML = `<button type="button" id="gAgain">↻ Plant again</button>`; $('gAgain').onclick = () => { ['gCheck','gClear','gHelp','gListen'].forEach(id => $(id).hidden = false); si = 0; flowers = 0; $('gardenSvg').querySelectorAll('.flower').forEach(f => f.remove()); gardenDraw(); }; $('gFr').textContent = ''; ['gCheck','gClear','gHelp','gListen'].forEach(id => $(id).hidden = true); winHeart('garden'); return; }
  const s = SENTENCES[si][0].replace(/\.$/, '');
  let words = s.split(' '), mix; do { mix = shuffle(words); } while (mix.join(' ') === words.join(' '));
  sPool = mix.map((w, i) => ({ w, i, used: false })); sLine = [];
  $('gFr').textContent = SENTENCES[si][1]; $('gFb').textContent = '';
  $('gardenScore').textContent = `Flowers ${flowers} / ${SENTENCES.length}`;
  gardenRender();
}
function gardenRender() {
  $('gLine').innerHTML = sLine.map((t, k) => `<button type="button" class="word" data-back="${k}">${esc(t.w)}</button>`).join('') || '<span class="note">Tap the words below…</span>';
  $('gWords').innerHTML = sPool.filter(t => !t.used).map(t => `<button type="button" class="word" data-w="${t.i}">${esc(t.w)}</button>`).join('');
}
$('gWords').onclick = e => { const b = e.target.closest('[data-w]'); if (!b) return; const t = sPool.find(x => x.i === +b.dataset.w); t.used = true; sLine.push(t); gardenRender(); };
$('gLine').onclick = e => { const b = e.target.closest('[data-back]'); if (!b) return; const [t] = sLine.splice(+b.dataset.back, 1); t.used = false; gardenRender(); };
$('gClear').onclick = () => { sPool.forEach(t => t.used = false); sLine = []; $('gFb').textContent = ''; gardenRender(); };
$('gHelp').onclick = () => { $('gFb').className = 'feedback'; $('gFb').textContent = 'Answer: ' + SENTENCES[si][0]; };
$('gListen').onclick = () => say(SENTENCES[Math.min(si, SENTENCES.length - 1)][0]);
function plantFlower(n) {
  const cols = ['#e79b93', '#e2b45c', '#cf6f5f', '#a98bc9', '#7ea6c9', '#f4dcaa'];
  const x = 50 + n * 100, h = 60 + (n % 3) * 14, c = cols[n % cols.length];
  const g = document.createElementNS('http://www.w3.org/2000/svg', 'g'); g.setAttribute('class', 'flower');
  g.innerHTML = `<path d="M${x} 132 Q${x - 6} ${132 - h / 2} ${x} ${132 - h}" stroke="#4f7a64" stroke-width="4" fill="none"/><ellipse cx="${x - 12}" cy="${132 - h / 2}" rx="10" ry="4" fill="#86a892" transform="rotate(-25 ${x - 12} ${132 - h / 2})"/>` +
    [0, 72, 144, 216, 288].map(a => `<ellipse cx="${x}" cy="${132 - h - 11}" rx="7" ry="12" fill="${c}" transform="rotate(${a} ${x} ${132 - h})"/>`).join('') + `<circle cx="${x}" cy="${132 - h}" r="6" fill="#fff3d2"/>`;
  $('gardenSvg').appendChild(g);
}
$('gCheck').onclick = () => {
  const target = SENTENCES[si] && SENTENCES[si][0]; if (!target) return;
  if (sPool.some(t => !t.used)) { $('gFb').className = 'feedback incorrect'; $('gFb').textContent = 'Use all the words first.'; return; }
  if (norm(sLine.map(t => t.w).join(' ')) === norm(target)) {
    $('gFb').className = 'feedback correct'; $('gFb').textContent = '✓ ' + target + ' — a new flower grows!';
    plantFlower(flowers++); $('gardenScore').textContent = `Flowers ${flowers} / ${SENTENCES.length}`;
    si++; setTimeout(gardenDraw, 1500);
  } else { $('gFb').className = 'feedback incorrect'; $('gFb').textContent = 'Not quite — tap a word in your sentence to send it back, then try again.'; }
};
gardenDraw();

/* --- Game 5 · Connect the Thought --- */
const CONNECT = [
  ['I enjoy walking ___ it helps me clear my mind.', 'because', ['however', 'for instance'], '“Because” introduces the reason.'],
  ['Helping young people takes time. ___, it is worth it.', 'However', ['Because', 'For instance'], '“However” introduces a contrast between two sentences.'],
  ['There are many ways to help animals. ___, we can volunteer at a shelter.', 'For instance', ['Although', 'As a result'], '“For instance” introduces an example.'],
  ['___ it was difficult, I kept going.', 'Although', ['Because of', 'However'], '“Although” + a clause introduces a contrast in the same sentence.'],
  ['I practised every week. ___, I passed the CLOE.', 'As a result', ['On the other hand', 'Although'], '“As a result” introduces a consequence.'],
  ['I love travelling. ___, nothing is better than coming home to my family.', 'On the other hand', ['Because', 'For instance'], '“On the other hand” presents the other side of an idea.']
];
let cAns = {};
function connectDraw() {
  cAns = {};
  $('connectBox').innerHTML = CONNECT.map(([q, right, wrong], i) => `<div class="card" style="margin-bottom:12px"><p><b>${i + 1}.</b> ${esc(q)}</p>${shuffle([right, ...wrong]).map(o => `<button type="button" data-c="${i}" data-opt="${esc(o)}">${esc(o)}</button>`).join('')}<button type="button" class="small" data-chint="${i}">💡 Hint</button><p class="feedback" id="cfb${i}" aria-live="polite"></p></div>`).join('');
  connectScore();
}
function connectScore() { const n = Object.values(cAns).filter(Boolean).length; $('connectScore').textContent = `${n} / ${CONNECT.length}`; if (n === CONNECT.length) winHeart('connect'); }
$('connectBox').onclick = e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.chint !== undefined) { const i = +b.dataset.chint; $('cfb' + i).className = 'feedback'; $('cfb' + i).textContent = CONNECT[i][3]; return; }
  if (b.dataset.c === undefined) return;
  const i = +b.dataset.c, ok = b.dataset.opt === CONNECT[i][1];
  b.parentNode.querySelectorAll('[data-opt]').forEach(x => x.classList.remove('right', 'wrong'));
  b.classList.add(ok ? 'right' : 'wrong'); b.style.background = ok ? '#e3f1e8' : '#f9e4df';
  b.parentNode.querySelectorAll('[data-opt]').forEach(x => { if (x !== b) x.style.background = ''; });
  if (!cAns[i]) cAns[i] = ok;
  const f = $('cfb' + i); f.className = 'feedback ' + (ok ? 'correct' : 'incorrect'); f.textContent = ok ? '✓ ' + CONNECT[i][3] : 'Try again.';
  connectScore();
};
$('connectReset').onclick = connectDraw; connectDraw();

/* ======================================================
   04 · CONVERSATION CARDS & VOCAB
   ====================================================== */
const cards = [
  ['⚖', 'The power of a second chance', 'What helps a young person build a better future?', 'Qu’est-ce qui aide un jeune à construire un avenir meilleur ?', 'a second chance — une seconde chance; to take responsibility — assumer ses responsabilités; to rebuild trust — rétablir la confiance; to get back on your feet — se remettre sur pied', 'In my opinion… → because… → For example… → What do you think?', 'I think young people need support because they can learn from their mistakes. For example, an adult can help them make better choices.', 'In my view, a second chance can make a real difference. However, support and responsibility need to go together.', 'How can we be fair while still encouraging change?'],
  ['🛡', 'Standing up for children', 'Why is it so important that children have an adult on their side?', 'Pourquoi est-il si important qu’un enfant ait un adulte à ses côtés ?', 'to stand up for — défendre; to protect — protéger; to be heard — être entendu(e); a safe place — un lieu sûr', 'For me… → That is why… → One thing I have learned is…', 'Children need an adult who listens to them. That is why I want to help them.', 'For me, every child deserves to be heard and protected. One thing I have learned is that a single caring adult can change everything.', 'What qualities does a good advocate for children need?'],
  ['♡', 'The things we pass on', 'What values would you like to pass on to younger generations?', 'Quelles valeurs aimeriez-vous transmettre aux jeunes générations ?', 'kindness — la bienveillance; honesty — l’honnêteté; to set an example — montrer l’exemple', 'What matters to me is… → Another important thing is… → That is why…', 'Honesty is important to me because I want people to trust each other. I also think kindness is important.', 'What matters most to me is treating people with respect. In addition, I believe that we can teach values through our own actions.', 'Is it better to give advice or to lead by example?'],
  ['🐾', 'Speaking for those without a voice', 'How can ordinary people make a difference for animals?', 'Comment chacun peut-il agir pour les animaux ?', 'animal welfare — le bien-être animal; to raise awareness — sensibiliser; to adopt — adopter; a shelter — un refuge', 'One way to… is… → For instance… → On the other hand…', 'People can help animals by giving time to a rescue organisation. They can also adopt responsibly.', 'I believe small actions matter. For instance, people can support shelters or raise awareness. However, adopting an animal is a long-term responsibility.', 'If you could start a small project, what would it be?'],
  ['🏃', 'The joy of moving forward', 'What does running or walking bring to your life?', 'Que vous apporte la course ou la marche ?', 'to clear my mind — me vider la tête; a sense of freedom — un sentiment de liberté; to keep going — persévérer', 'For me… → especially when… → As a result…', 'I enjoy walking because I can relax. Running also helps me stay active.', 'For me, being outdoors is a way to clear my mind. Even when I feel tired, a walk can give me a sense of freedom.', 'Would you rather walk alone or with someone else? Why?'],
  ['🧭', 'A world of encounters', 'Is travelling more about places or about people?', 'Voyager, est-ce surtout découvrir des lieux ou des personnes ?', 'to broaden my horizons — élargir mes horizons; to meet people — rencontrer des gens; a shared experience — une expérience partagée', 'On the one hand… → On the other hand… → Personally…', 'I like seeing beautiful places, but I also enjoy meeting people. For me, both are important.', 'On the one hand, landscapes can be unforgettable. On the other hand, meeting people helps us understand different ways of life. Personally, I value both.', 'What would you say to someone visiting France for the first time?']
];
$('cards').innerHTML = cards.map(([i, t, q, f, v, steps, a, b, next], n) => `<details class="card"><summary>${i} ${t}</summary><h3>${q}</h3><button type="button" class="small" data-say="${esc(q)}">▶ Listen to the question</button><p class="fr">${f}</p><details><summary>Useful vocabulary</summary>${v.split('; ').map(x => { const [en, fr] = x.split(' — '); return `<div class="vrow">${esc(en)} <button type="button" class="small" data-say="${esc(en)}">▶</button> <span class="fr">${esc(fr)}</span></div>`; }).join('')}</details><div class="model"><b>Build your answer</b><p style="margin:4px 0 0">${steps}</p></div><details><summary>Model answer · A2</summary><p>${a}</p><button type="button" class="small" data-say="${esc(a)}">▶ Listen</button></details><details><summary>Model answer · B1</summary><p>${b}</p><button type="button" class="small" data-say="${esc(b)}">▶ Listen</button></details><p><b>Continue the conversation:</b> ${next}</p><label>My ideas (optional)<textarea data-save="card${n}" placeholder="Keywords or a few sentences…"></textarea></label></details>`).join('');

const vocab = [
  ['Give an opinion', [['In my view…', 'À mon avis…', 'In my view, everyone deserves respect.'], ['What matters to me is…', 'Ce qui compte pour moi, c’est…', 'What matters to me is honesty.']]],
  ['Explain and illustrate', [['because + clause', 'parce que + proposition', 'I walk because it helps me relax.'], ['For instance…', 'Par exemple…', 'For instance, we can volunteer.'], ['As a result…', 'Par conséquent…', 'I practise regularly. As a result, I feel more confident.']]],
  ['Balance ideas', [['Although + clause', 'Bien que / même si', 'Although it takes time, it is rewarding.'], ['However…', 'Cependant…', 'It takes time. However, it is rewarding.'], ['On the other hand…', 'D’un autre côté…', 'On the other hand, we need clear rules.']]],
  ['Keep talking', [['What do you think?', 'Qu’en pensez-vous ?', 'What do you think about that idea?'], ['Could you tell me more?', 'Pourriez-vous m’en dire plus ?', 'Could you tell me more about your trip?'], ['Above all…', 'Avant tout…', 'Above all, keep enjoying English.']]]
];
$('vocab').innerHTML = vocab.map(([t, rows]) => `<details class="card"><summary>${t}</summary>${rows.map(([en, fr, ex]) => `<div class="vrow"><b>${esc(en)}</b> <span class="fr">${esc(fr)}</span><br>${esc(ex)} <button type="button" class="small" data-say="${esc(ex)}">▶</button></div>`).join('')}</details>`).join('');

/* ======================================================
   05 · HABITS
   ====================================================== */
const HABITS = [
  ['📖', 'Read for 10 minutes', 'A short article, a page of a novel, or one of your old lessons.', 'Lire 10 minutes'],
  ['🎧', 'Listen to English', 'A podcast or the radio while you walk or run — BBC Learning English is free.', 'Écouter de l’anglais'],
  ['💬', 'Send a message in English', 'A few lines to your family in Denmark, or to a friend.', 'Envoyer un message en anglais'],
  ['🎬', 'Watch with English subtitles', 'A film or a series you love — first with French, then English subtitles.', 'Regarder avec des sous-titres anglais'],
  ['✍', 'Write three sentences', 'After a run, a walk or a visit: what you did, what you saw, how you felt.', 'Écrire trois phrases'],
  ['🗣', 'Talk to yourself aloud', 'Describe your day in English while you cook or drive. It really works!', 'Parler à voix haute'],
  ['✈', 'Use English on your travels', 'Order, ask for directions, chat with other travellers.', 'Utiliser l’anglais en voyage'],
  ['🔁', 'Revisit one old lesson a month', 'Your 49 lessons are in the library above — they are yours.', 'Revoir un ancien cours par mois']
];
saved.habits = saved.habits || {};
function habitsDraw() {
  $('habits').innerHTML = HABITS.map(([i, t, d, fr], k) => `<label class="habit${saved.habits[k] ? ' on' : ''}"><input type="checkbox" data-habit="${k}" ${saved.habits[k] ? 'checked' : ''}><span><b>${i} ${t}</b><span class="note">${d}</span><span class="fr">${fr}</span></span></label>`).join('');
  const n = Object.values(saved.habits).filter(Boolean).length;
  $('habitNote').textContent = n ? `You have chosen ${n} habit${n > 1 ? 's' : ''}. A little English every week is all it takes. ♥` : 'Tick the habits you want to keep.';
}
$('habits').onchange = e => { const c = e.target.closest('[data-habit]'); if (!c) return; saved.habits[c.dataset.habit] = c.checked; persist(); habitsDraw(); };
habitsDraw();

/* ======================================================
   06 · LETTER TO FUTURE SELF
   ====================================================== */
const prompts = ['I am proud of myself because…', 'Something I have learned about myself is…', 'What matters most to me is…', 'In the future, I would love to…', 'One promise I want to make to myself is…'];
$('prompts').innerHTML = prompts.map((p, i) => `<label style="display:block;margin:16px 0"><b>${p}</b><textarea data-save="letter${i}" placeholder="Your words…"></textarea></label>`).join('');
function letterText() { return 'A MESSAGE TO MY FUTURE SELF\n\n' + prompts.map((p, i) => [p, (saved['letter' + i] || '').trim()]).filter(x => x[1]).map(x => x.join('\n')).join('\n\n') + '\n\nOne step at a time. One conversation at a time.\n— Catherine'; }
function preview() { $('preview').textContent = letterText(); }
document.querySelectorAll('[data-save]').forEach(el => { el.value = saved[el.dataset.save] || ''; el.addEventListener('input', () => { saved[el.dataset.save] = el.value; persist(); preview(); }); });
preview();
$('download').onclick = () => { const u = URL.createObjectURL(new Blob([letterText()], { type: 'text/plain;charset=utf-8' })); const a = document.createElement('a'); a.href = u; a.download = 'My_Future_Self.txt'; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 1000); };
$('clear').onclick = () => { if (!confirm('Clear your personal letter?')) return; prompts.forEach((_, i) => { saved['letter' + i] = ''; }); document.querySelectorAll('[data-save^="letter"]').forEach(el => el.value = ''); persist(); preview(); };

/* ---------- Print modes ---------- */
function printMode(mode) { document.body.dataset.print = mode; window.print(); }
window.addEventListener('afterprint', () => { delete document.body.dataset.print; });
$('printKeep').onclick = () => printMode('keepsake');
$('printAward').onclick = () => printMode('award');
$('printMsg').onclick = () => printMode('message');
$('cheer').onclick = () => confetti(160);

/* ======================================================
   08 · FEEDBACK
   ====================================================== */
const RATES = [['The lessons met my goals', 'Les cours ont répondu à mes objectifs'], ['The materials were clear and useful', 'Les supports étaient clairs et utiles'], ['I feel more confident in English', 'Je me sens plus à l’aise en anglais'], ['Overall satisfaction', 'Satisfaction globale']];
saved.rates = saved.rates || {};
function ratesDraw() {
  $('rates').innerHTML = RATES.map(([en, fr], i) => `<div class="rate"><div><b>${en}</b><span class="fr">${fr}</span></div><div class="stars-in" role="radiogroup" aria-label="${esc(en)}">${[1, 2, 3, 4, 5].map(s => `<button type="button" role="radio" aria-checked="${saved.rates[i] === s}" aria-label="${s} star${s > 1 ? 's' : ''}" data-rate="${i}" data-star="${s}" class="${(saved.rates[i] || 0) >= s ? 'on' : ''}">★</button>`).join('')}</div></div>`).join('');
}
$('rates').onclick = e => { const b = e.target.closest('[data-rate]'); if (!b) return; saved.rates[b.dataset.rate] = +b.dataset.star; persist(); ratesDraw(); };
ratesDraw();
$('copyFb').onclick = async () => {
  const txt = 'END-OF-TRAINING FEEDBACK — Catherine\n' + RATES.map(([en], i) => `${en}: ${saved.rates[i] ? '★'.repeat(saved.rates[i]) + '☆'.repeat(5 - saved.rates[i]) + ` (${saved.rates[i]}/5)` : 'not rated'}`).join('\n') + '\n\nComment: ' + ((saved.fbComment || '').trim() || '—');
  try { await navigator.clipboard.writeText(txt); toast('Copied! Paste it into an e-mail to Tisha.'); }
  catch (e) { const t = document.createElement('textarea'); t.value = txt; document.body.appendChild(t); t.select(); try { document.execCommand('copy'); toast('Copied!'); } catch (_) { alert(txt); } t.remove(); }
};

/* ======================================================
   09 · ENVELOPE & LETTER
   ====================================================== */
$('envelope').onclick = () => {
  const env = $('envelope'), open = !env.classList.contains('open');
  env.classList.toggle('open', open); env.setAttribute('aria-expanded', String(open));
  if (open) { setTimeout(() => { $('message').hidden = false; $('message').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' }); confetti(140); }, reduce ? 0 : 650); }
  else $('message').hidden = true;
};
document.querySelectorAll('[data-lang]').forEach(b => b.onclick = () => {
  document.querySelectorAll('[data-lang]').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
  document.querySelectorAll('[data-letter]').forEach(d => d.hidden = d.dataset.letter !== b.dataset.lang);
});
$('listenLetter').onclick = () => say([...document.querySelectorAll('[data-letter="en"] p:not(.ps)')].map(p => p.textContent.replace('Tisha Douty · SpeakEasy Tisha', '')).join(' '));

/* ---------- Global listen buttons ---------- */
document.addEventListener('click', e => { const b = e.target.closest('[data-say]'); if (b) say(b.dataset.say); });
