'use strict';

const dialogue = [
  ['Ellie', 'What do you feel like doing on Saturday? There’s a photography exhibition in town, or we could go for a walk by the sea.', 'Qu’est-ce que tu as envie de faire samedi ? Il y a une exposition de photos en ville, ou on pourrait se balader au bord de la mer.'],
  ['Sam', 'I’d rather go for a walk. I love being by the sea because it helps me switch off. I’m not that keen on busy exhibitions, either.', 'Je préférerais aller me balader. J’adore être au bord de la mer parce que ça me permet de décrocher. Et je ne suis pas très fan des expos bondées.'],
  ['Ellie', 'I get that. The thing is, it’s supposed to rain in the afternoon, and the exhibition is only on until Sunday.', 'Je comprends. Le souci, c’est qu’il devrait pleuvoir l’après-midi et que l’exposition se termine dimanche.'],
  ['Sam', 'In that case, why don’t we walk in the morning and go to the exhibition after lunch? We could book an afternoon slot so we don’t have to queue.', 'Dans ce cas, pourquoi ne pas se balader le matin et aller à l’exposition après le déjeuner ? On pourrait réserver un créneau l’après-midi pour éviter de faire la queue.'],
  ['Ellie', 'That works for me. Are there any other places you’d like to explore this year?', 'Ça me va. Il y a d’autres endroits que tu aimerais découvrir cette année ?'],
  ['Sam', 'I’d love to go back to Norway one day. I haven’t booked anything yet, but I’m going to look at a few routes this winter. Where would you go if you had a week free?', 'J’aimerais beaucoup retourner en Norvège un jour. Je n’ai encore rien réservé, mais je vais regarder quelques itinéraires cet hiver. Où irais-tu si tu avais une semaine de libre ?'],
];

const listening = [
  {
    q: 'What puts Sam off the exhibition at first?',
    opts: ['The price of the tickets.', 'The idea of being in a busy exhibition.', 'The topic of the photos.'],
    a: 1, h: 'Listen to what Sam says after the reason for enjoying the coast.',
    why: '“I’m not that keen on busy exhibitions” gives Sam’s reservation.',
  },
  {
    q: 'How does Sam adapt the plan?',
    opts: ['Go to the exhibition on Sunday.', 'Visit the exhibition first and walk after lunch.', 'Walk in the morning and visit the exhibition after lunch.'],
    a: 2, h: 'After “In that case”, listen for the two parts of the day.',
    why: '“In that case” introduces the change. “After lunch” places the exhibition second.',
  },
  {
    q: 'What has Sam decided to do about Norway?',
    opts: ['Look at some routes in winter.', 'Go back this winter.', 'Book a trip with Ellie.'],
    a: 0, h: 'Listen for the action after “I’m going to”.',
    why: 'Sam intends to look at routes this winter. The trip itself is still a wish.',
  },
];

const grammar = [
  {
    title: 'Say what you enjoy or avoid',
    use: 'Use a verb pattern you can say easily. Add a reason after the preference.',
    forms: ['I enjoy walking. · I love being outdoors.', 'I don’t really enjoy rushing. · I’m not keen on crowds.', 'What do you enjoy doing on holiday?'],
    rule: 'After enjoy, use a noun or -ing. After keen on, use a noun or -ing. With like and love, both -ing and to + verb are possible. Use -ing here to talk about an activity you enjoy.',
    ex: 'I really enjoy visiting small museums. I’m not that keen on waiting in long queues, though.',
    fr: 'J’aime beaucoup visiter les petits musées. Par contre, je ne suis pas très fan des longues files d’attente.',
  },
  {
    title: 'Give an opinion or choose between options',
    use: 'Use “I think” for a view and “I’d rather” to choose in the moment. “I see what you mean” shows you’ve heard the other person.',
    forms: ['I think a shorter walk would suit us. · I’d rather walk in the morning.', 'I don’t think we need a full day. · I’d rather not rush.', 'Would you rather walk or visit the exhibition? · What do you think?'],
    rule: 'Use would rather + base verb. Use would rather not + base verb for a negative. For a general comparison, use prefer + noun or -ing + to + noun or -ing: “I prefer walking to driving.”',
    ex: 'I see what you mean. I’d rather start early, though, because the paths are quieter.',
    fr: 'Je vois ce que tu veux dire. Je préférerais quand même partir tôt parce que les chemins sont plus tranquilles.',
  },
  {
    title: 'Talk about wishes, intentions and arrangements',
    use: 'Show how definite the plan is. A wish can lead to an intention and then to an arrangement.',
    forms: ['Wish · I’d like to visit Scotland one day.', 'Intention · I’m going to look into train routes.', 'Arrangement · I’m meeting a friend on Friday to look at dates.', 'Negative & question · I’m not going to book yet. What are you going to do first?'],
    rule: 'Use would like + to + verb, be going to + base verb, or be + -ing with a future time for an arrangement. Going to can also describe a plan you’ve already arranged. The present continuous highlights the arrangement itself.',
    ex: 'I’d love to spend a week by the sea. For now, I’m going to look at the train times. I’m meeting a friend on Friday to talk it through.',
    fr: 'J’aimerais beaucoup passer une semaine au bord de la mer. Pour l’instant, je vais regarder les horaires de train. Je vois une amie vendredi pour en parler.',
  },
  {
    title: 'Keep a plan moving when something changes',
    use: 'Say what changed, then offer an option or put the steps in order.',
    forms: ['If it rains, we could visit the exhibition first.', 'Once we’ve checked the opening times, we can decide.', 'If we don’t have much time, shall we try the shorter route?'],
    rule: 'For an open future condition, use if + present and then could, can or will + verb in the result. After once in a future time clause, use the present simple or present perfect. “Once we’ve checked” emphasises finishing that step.',
    ex: 'If the weather turns, we could swap the plans around. Once we’ve checked the forecast, we can decide.',
    fr: 'Si le temps se gâte, on pourrait inverser l’ordre des activités. Quand on aura regardé la météo, on pourra décider.',
  },
];

const connectors = [
  ['Give a reason', 'because / mainly because', 'parce que / surtout parce que', 'Give a reason with a subject and a verb after because.', 'I’d rather walk, mainly because I’ve been indoors all week.'],
  ['Add a concrete detail', 'especially / for example', 'surtout / par exemple', 'Use especially with the detail that matters most. Use for example when you are giving one case.', 'I love exploring smaller towns, especially places I can get to by train.'],
  ['Acknowledge and explain a different view', 'I see what you mean, but… / …, though.', 'Je vois ce que tu veux dire, mais… / …, par contre.', 'A short reaction gives your partner room. Use but before the new point or though at the end of it.', 'I see what you mean. I’d prefer a quieter spot, though.'],
  ['Explain a consequence or adapt', 'so / in that case', 'donc / dans ce cas', 'Use so to connect a situation to its result. Use in that case to react to new information.', 'In that case, let’s keep the afternoon free.'],
  ['Put next steps in order', 'first / then / after that / once / eventually', 'd’abord / puis / ensuite / une fois que / à terme', 'Use then for the next step and eventually for a later goal. A time marker like “after lunch” may be enough.', 'I’ll check the trains first. Then we can pick a date. Eventually, I’d like to do this trip every year.'],
  ['Give the other person a turn', 'What draws you to…? / What would work for you?', 'Qu’est-ce qui t’attire dans… ? / Qu’est-ce qui t’arrangerait ?', 'Ask about something the other person actually mentioned. Pause so they can answer.', 'You mentioned cycling. What do you enjoy about it?'],
];

const vocabulary = {
  '🥾 Outings and travel': [
    ['a coastal path', 'un sentier côtier', 'a path along the sea', 'I’d love to find a quiet coastal path.'],
    ['a day trip', 'une excursion à la journée', 'an outing where you come back the same day', 'I’m thinking about taking a day trip by train.'],
    ['a time slot', 'un créneau horaire', 'a set time when you can visit or do something', 'Shall we book an afternoon time slot?'],
    ['at my own pace', 'à mon rythme', 'at a speed that feels right for me', 'I prefer exploring at my own pace.'],
  ],
  '💬 Likes, dislikes and opinions': [
    ['to switch off', 'décrocher / décompresser', 'to stop thinking about work or worries for a while', 'A walk by the sea helps me switch off.'],
    ['to put me off', 'me décourager / me rebuter', 'to make me less interested', 'The long queue puts me off a bit.'],
    ['to be drawn to', 'être attiré(e) par', 'to find something naturally appealing', 'I’m drawn to places with a strong sense of history.'],
    ['to be worth it', 'en valoir la peine', 'to be good enough for the effort, time or money', 'It takes a while to get there, but it’s worth it.'],
  ],
  '🗓️ Goals and first steps': [
    ['to look into something', 'se renseigner sur quelque chose', 'to find out more before deciding', 'I’m going to look into train routes.'],
    ['to try something out', 'essayer quelque chose', 'to do something once to see if you like it', 'I’d like to try out a photography class.'],
    ['to make time for', 'prendre le temps de', 'to set aside time for something important to you', 'I’d like to make more time for walking.'],
    ['to be up for something', 'être partant(e) pour quelque chose', 'to be willing or keen to do something', 'I’d be up for a short walk before lunch.'],
  ],
  '🤝 Community and compromises': [
    ['a drop-in session', 'un atelier en accès libre', 'a session you can attend without a fixed appointment', 'We could try a drop-in session on Saturday.'],
    ['to fit something in', 'trouver le temps de faire quelque chose', 'to find time in a busy schedule', 'Could we fit a short visit in after lunch?'],
    ['to work for both of us', 'nous convenir à tous les deux', 'to suit both people', 'An afternoon visit could work for both of us.'],
    ['to get people involved', 'faire participer les gens', 'to help people take an active part', 'A hands-on activity might get more people involved.'],
  ],
};

const decisions = [
  {
    q: 'You like the coast, but steep paths put you off. What would you say?',
    opts: ['I enjoy walk by the sea, but steep paths put me off.', 'I enjoy walking by the sea, but steep paths put me off.', 'I enjoy walking by the sea because steep paths put me off.'],
    a: 1, h: 'Use -ing after enjoy and a word that introduces a contrast.',
    why: '“Enjoy walking” names the activity. “But” introduces your reservation.',
  },
  {
    q: 'A friend suggests getting up very early. You want to turn down that choice politely.',
    opts: ['I’d rather not get up that early.', 'I’d rather not to get up that early.', 'I’d rather don’t get up that early.'],
    a: 0, h: 'Use would rather not followed by the base form of the verb.',
    why: '“I’d rather not get up” softens the negative preference.',
  },
  {
    q: 'You haven’t decided where to go. You’ve decided that your first step tomorrow is to check train routes. Which reply communicates that intention?',
    opts: ['I’d love to spend a week in Scotland.', 'I’ve booked a train for tomorrow.', 'I’m going to look into train routes tomorrow.'],
    a: 2, h: 'Choose a sentence about the step you’ve decided to take.',
    why: '“I’m going to look into” expresses a decided intention. “I’d love to” expresses a wish.',
  },
  {
    q: 'Your partner says Saturday is fully booked. Which opener leads naturally into “we could try Sunday”?',
    opts: ['In the same way,', 'In that case,', 'For example,'],
    a: 1, h: 'You’re adjusting to new information.',
    why: '“In that case” connects the alternative to the booking problem.',
  },
  {
    q: 'You want to decide after you have checked the opening times.',
    opts: ['Once we’ve checked the opening times, we can decide.', 'Once we will check the opening times, we can decide.', 'First, we decide. Then we check the opening times.'],
    a: 0, h: 'After once, use a present form to refer to the future step.',
    why: '“Once we’ve checked” gives the step to finish before deciding.',
  },
  {
    q: 'Your partner says, “I really enjoyed visiting a small museum in Scotland.” What would help them say more?',
    opts: ['Do you agree that long flights are tiring?', 'Did you like it?', 'What did you like most about that museum?'],
    a: 2, h: 'Pick an open question about the museum they just mentioned.',
    why: '“What did you like most…?” asks for a detail and builds on your partner’s answer.',
  },
];

const orderCorrect = [
  'I see why you’d like to fit everything in.',
  'I’d rather start with a short walk, though.',
  'That way, we’ll have time to enjoy the walk.',
  'After lunch, we could visit the museum.',
  'Would that work for you?',
];

const builderSteps = [
  ['preference', 'Give your preference', 'Choose something you genuinely like or a way you prefer doing it.'],
  ['reason', 'Give a reason and a detail', 'Explain why. Think of a real place, moment or example.'],
  ['limit', 'Say what would put you off', 'Name a limit, then suggest a change if it matters.'],
  ['future', 'Say what comes next and ask back', 'Give one step you could take and invite your partner’s opinion.'],
];

const builders = [
  {
    title: 'Go somewhere you’ve wanted to visit',
    hints: ['I’d love to explore… / I’m drawn to…', '… mainly because… / For example,…', 'I’m not that keen on…, though. / If…, I could…', 'First I’m going to… / What would you…?'],
    a2: ['I’d love to visit Scotland.', 'I like quiet places, especially small towns by the sea.', 'I don’t really like driving for hours, though.', 'So I’m going to look at trains first. Where would you go?'],
    b1: ['I’d love to spend a week exploring Scotland.', 'I’m drawn to smaller places because I like discovering them at my own pace.', 'I’m not that keen on driving long distances, though, so I’d rather choose one place to stay.', 'First I’m going to look into the train routes. Is there anywhere you’d especially recommend?'],
  },
  {
    title: 'Try something new closer to home',
    hints: ['I’d like to try… / I think I’d enjoy…', '… because… / What appeals to me is…', 'I’d rather not… / I like the idea, but…', 'If I find…, I might… / Have you ever…?'],
    a2: ['I’d like to try a photography class.', 'I enjoy taking photos when I’m out walking.', 'I’d rather not pay for a long course straight away.', 'I’m going to look for a short class first. Have you ever tried one?'],
    b1: ['I’ve been thinking about trying a photography class.', 'I enjoy taking photos on walks, especially when the light changes near the sea.', 'I’d rather try a one-off class first, though, because I’m still working out what I enjoy.', 'If I find a small group, I might give it a go. What kind of class would you be up for?'],
  },
  {
    title: 'Share a future goal with a friend',
    hints: ['Eventually I’d like to… / I’d like to make time for…', 'What I enjoy about it is… / … especially when…', 'The only thing is… / I’m not so keen on…', 'Once I’ve…, I can… / What would you do first?'],
    a2: ['I’d like to walk more often this year.', 'I enjoy meeting friends and spending time outside.', 'I don’t like walking alone when it’s dark.', 'So I’ll ask a friend about a weekend walk. Would you like to join us?'],
    b1: ['I’d like to make more time for walking this year.', 'It helps me switch off, especially if I can catch up with a friend at the same time.', 'I’m not too keen on going alone after dark, though, so weekends might work better.', 'Once I’ve found a route I like, I’ll ask a friend to join me. Is there a walk near you that you’d recommend?'],
  },
];

const scenes = [
  {
    title: 'A slower trip · plan a few days away',
    context: 'A friend is considering a short break in Norway or somewhere closer to home. Use a place you would genuinely like to visit.',
    role: 'You’re going together. Find a way of travelling that would suit you both.',
    turns: [
      ['Start with what appeals to you', 'I’d love to get away for a few days. Where would you go if we had a long weekend?', 'Name a place, explain what draws you to it and ask what your friend enjoys.', 'I’d love to… / I’m drawn to… / What kind of trip do you enjoy?', 'I’d love to go to Norway. I enjoy walking near water. What kind of trip do you like?', 'I’d love to go back to Norway. I’m drawn to places where I can spend time outdoors without having to rush from sight to sight. What kind of trip do you usually go for?'],
      ['Say what you’d be less keen on', 'I’d like to see as many places as possible. How about staying somewhere different every night?', 'Acknowledge the idea and explain one downside for you. Ask what your friend wants to see most.', 'I see what you mean. / I’m not that keen on… / What would you most like to see?', 'I see what you mean, but I’d rather stay in one place. I don’t like packing every day. What would you like to see most?', 'I can see why you’d want to fit a lot in. I’m not that keen on packing up every morning, though. Which places would you really want to see?'],
      ['Adjust to a practical limit', 'We might only have three days, and I’d rather travel without a car. What could we still do?', 'Offer a realistic alternative and put two activities in order.', 'In that case,… / We could… first. / Then…', 'In that case, we could stay near a station. First we could explore the town, then take a train to somewhere quieter.', 'In that case, I’d pick one place with good train links. We could get to know the town on the first day and then take a day trip if the weather’s good. How does that sound?'],
      ['Turn the wish into a first step', 'That gives us a few options. What would you do first, and where else would you like to go one day?', 'Share a longer-term wish and one step you intend to take soon. Invite your friend to do something.', 'Eventually, I’d like to… / I’m going to look into… / Shall we…?', 'One day I’d love to visit Scotland too. I’m going to check the train times for this trip first. Shall we look at dates on Friday?', 'Eventually, I’d love to do a longer trip around Scotland. For this weekend away, I’m going to look into train routes first. Once I’ve found a couple of options, shall we compare them together?'],
    ],
  },
  {
    title: 'A community idea · find a compromise',
    context: 'A local cultural centre is planning an open day, and the coordinator asks for your opinion. All the details are fictional.',
    role: 'You’re a volunteer. Share your perspective and look for a way to make the event welcoming.',
    turns: [
      ['Explain what you value', 'For our open day, would you prefer a talk about the town’s history or an activity people can join in with?', 'Choose an option, explain why and ask what the coordinator hopes people will get from the event.', 'I’d rather… because… / One thing I like about… / What would you like people to…?', 'I’d rather have an activity because people can talk to each other. What would you like people to learn?', 'I think a hands-on activity would get more people involved. What I like about it is that people can share their own stories as they go. What would you like visitors to take away from the day?'],
      ['Listen for the real concern', 'I like the idea of a talk. Some people might feel more comfortable sitting and listening.', 'Recognise the concern and ask a more specific question before suggesting a change.', 'I hadn’t thought of that. / Do you mean…? / Would it help if…?', 'I see what you mean. Do you think some people would like to listen first and join in later?', 'That’s a good point. Do you think people would prefer an activity where they can listen first and decide later whether to join in?'],
      ['Respond to the new constraint', 'We’ve just found out we only have the room for an hour. What could we fit in?', 'Use the time limit to change your plan. Offer a clear sequence and say why it works.', 'In that case,… / First we could… / That way,…', 'In that case, we could start with a short talk and then share photos. That way, people can join in if they want to.', 'In that case, I’d keep the talk to ten minutes and then invite people to share a photo or a memory. That way, everyone can take part in a way that feels comfortable.'],
      ['Agree on what to do next', 'I like that. What would you like to help with, and what could we do before next week?', 'Say what you’d enjoy doing, suggest a first step and ask what your partner can do.', 'I’d enjoy… / I’m going to… / Once we’ve…, we can…', 'I’d enjoy looking for old photos. I’m going to ask a few neighbours first. Could you check how many people can come?', 'I’d enjoy collecting a few photos and stories. I’m going to ask around this week. Once we’ve got a few examples, we can plan the timings. Would you be able to check what equipment is available?'],
    ],
  },
  {
    title: 'A catch-up · talk about what you want next',
    context: 'You meet an old colleague for coffee. You want to share something you’d like to do more of, try or work towards.',
    role: 'You’re catching up as friends. Use a genuine goal if you have one, or try the model about a walking group.',
    turns: [
      ['Name something you’d like to do', 'It’s lovely to see you. What would you like to make more time for this year?', 'Name a goal and explain what you enjoy about it. Ask what your friend wants to make time for.', 'I’d like to make more time for… / What I enjoy is… / How about you?', 'I’d like to go walking more often. I love being outside, especially near the sea. How about you?', 'I’d like to get into the habit of going for a longer walk at weekends. It helps me switch off, especially when I can catch up with a friend at the same time. What would you like to make more time for?'],
      ['Explain why an option may not suit you', 'Have you thought about joining a big group? You could meet lots of people that way.', 'Say what appeals to you and what you’d prefer to avoid. Find out if your friend has tried it.', 'I like the idea of…, but… / I’m not that keen on… / Have you ever…?', 'I like meeting new people, but I prefer small groups. Have you ever joined a walking group?', 'I like the idea of meeting new people. I’m not that keen on big groups, though, especially if everyone walks at a different pace. Have you tried anything like that yourself?'],
      ['Adapt when the timing changes', 'I know a small group, but they only meet early on weekday mornings. Would that work for you?', 'Accept the option or say when you can do it. Offer a next step that fits your real schedule.', 'That could work if… / I’d rather… / I could look into…', 'I’m usually busy then. I’d rather go at weekends, so I could ask if anyone walks on Sundays.', 'That would be tricky during the week. I’d rather go at weekends, so I could ask if anyone in the group would be up for a Sunday walk. Do you know who organises it?'],
      ['Make the plan more concrete', 'What’s one thing you could do this week to get started?', 'Say what you intend to do. Add a longer-term goal or suggest meeting your friend.', 'This week I’m going to… / If it goes well,… / Would you like to…?', 'I’m going to ask about a Sunday walk. If it goes well, I’d like to go once a month. Would you like to come?', 'I’m going to find out when they next go out and try one walk. If I enjoy it, I’d like to make it a regular thing. Would you be up for trying it with me?'],
    ],
  },
];

const challenges = [
  ['A friend asks where you’d like to spend a few days and what kind of trip you’d enjoy.', ['“What if we could only travel by train?”', '“I’m not keen on changing hotels. Could we stay in one place?”']],
  ['An old colleague asks what you’d like to make time for this year. Share a goal, one reason and a first step.', ['“What if your first option doesn’t fit your schedule?”', '“How could you try it out before you commit?”']],
  ['A friend wants to run on a busy path. You like being outdoors, but you’d prefer something different.', ['“That path closes at lunchtime. What could we do instead?”', '“Could we find a route you’d actually enjoy?”']],
  ['Two friends ask what kind of exhibition you would enjoy and what might put you off.', ['“The only available time slot is during lunch. Would you still go?”', '“What would make it worth a longer trip?”']],
  ['A volunteer asks what would make a local event welcoming. Give your view and make one suggestion.', ['“We only have one hour. What would you keep?”', '“How could people take part if they’d rather listen at first?”']],
];

const $ = id => document.getElementById(id);
const storageKey = 'catherine-voices-that-matter-v1';
const noteFields = ['freeNotes', 'nextStep', 'trainerNotes', 'lessonUrl', 'progressLevel'];

function readProgress() {
  try {
    return JSON.parse(localStorage.getItem(storageKey)) || {};
  } catch {
    return {};
  }
}

const saved = readProgress();
const progress = {
  accent: saved.accent === 'en-US' ? 'en-US' : 'en-GB',
  french: saved.french !== false,
  quizzes: saved.quizzes || {},
  builder: saved.builder || {},
  scenes: saved.scenes || {},
  notes: saved.notes || {},
  reflection: saved.reflection || [],
  topic: builders[saved.topic] ? saved.topic : 0,
  scene: scenes[saved.scene] ? saved.scene : 0,
  order: saved.order || { bank: [], placed: [], revealed: false },
};

function save() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(progress));
    return true;
  } catch {
    $('saveStatus').textContent = 'This browser couldn’t save progress. You can still copy or print your notes.';
    return false;
  }
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[char]);
}

function audioButton(line, label = '▶ Listen') {
  return `<button data-say="${escapeHtml(line)}">${escapeHtml(label)}</button>`;
}

let audioRun = 0;

function audioStatus(message) {
  $('audioStatus').textContent = message;
}

function stopAudio() {
  audioRun++;
  window.speechSynthesis?.cancel();
  audioStatus('');
}

function playLines(lines) {
  stopAudio();
  const speech = window.speechSynthesis;
  if (!speech || !window.SpeechSynthesisUtterance) {
    audioStatus('Audio is unavailable in this browser. You can open the transcript or read the examples aloud.');
    return;
  }

  const run = audioRun;
  const accent = progress.accent;
  const voices = speech.getVoices();
  const english = voices.filter(voice => /^en\b/i.test(voice.lang));
  const matching = english.filter(voice => voice.lang.replace('_', '-').toLowerCase() === accent.toLowerCase());
  const accentName = accent === 'en-GB' ? 'British' : 'American';
  if (voices.length && !matching.length) {
    audioStatus(`No ${accentName} voice was found. Your browser will use its available speech voice.`);
  }

  function next(index) {
    if (run !== audioRun || index >= lines.length) return;
    const { text, speaker = 0 } = lines[index];
    const utterance = new SpeechSynthesisUtterance(text);
    const voice = matching.length
      ? matching[speaker % matching.length]
      : english.find(candidate => candidate.default) || english[0];
    if (voice) utterance.voice = voice;
    utterance.lang = voice?.lang || accent;
    utterance.rate = 0.9;
    if (lines.length > 1 && matching.length < 2) utterance.pitch = speaker ? 0.9 : 1.1;
    utterance.onend = () => next(index + 1);
    utterance.onerror = event => {
      if (run !== audioRun || ['canceled', 'interrupted'].includes(event.error)) return;
      audioStatus('Audio couldn’t play. You can open the transcript or read the examples aloud.');
    };
    speech.speak(utterance);
  }

  next(0);
}

function applyFrench() {
  document.querySelectorAll('[data-fr]').forEach(element => {
    element.hidden = !progress.french;
  });
}

function renderTranscript() {
  $('transcript').innerHTML = dialogue.map(([who, en, fr]) => `
    <div class="transcriptLine">
      <strong>${escapeHtml(who)}</strong>
      <p>${escapeHtml(en)}</p>
      <p data-fr class="fr" lang="fr">${escapeHtml(fr)}</p>
      ${audioButton(en)}
    </div>`).join('');
}

function renderToolkit() {
  $('grammar').innerHTML = grammar.map(item => `
    <details class="move">
      <summary>${escapeHtml(item.title)}</summary>
      <p>${escapeHtml(item.use)}</p>
      <ul>${item.forms.map(form => `<li>${escapeHtml(form)}</li>`).join('')}</ul>
      <p><b>How to build it</b> ${escapeHtml(item.rule)}</p>
      <p class="english">${escapeHtml(item.ex)}</p>
      <p class="fr" lang="fr" data-fr>${escapeHtml(item.fr)}</p>
      ${audioButton(item.ex)}
    </details>`).join('');
  fillSelect('moveSelect', connectors.map(([name]) => name), 0);
  fillSelect('vocabCat', Object.keys(vocabulary), 0);
  renderConnector();
  renderVocabulary();
}

function fillSelect(id, options, selected) {
  $(id).innerHTML = options.map((option, i) => `<option value="${i}">${escapeHtml(option)}</option>`).join('');
  $(id).value = selected;
}

function renderConnector() {
  const [, phrase, translation, usage, example] = connectors[$('moveSelect').value];
  $('moveAdvice').innerHTML = `
    <b>${escapeHtml(phrase)}</b>
    <p class="fr" lang="fr" data-fr>${escapeHtml(translation)}</p>
    <p>${escapeHtml(usage)}</p>
    <p><i>${escapeHtml(example)}</i></p>
    ${audioButton(example, '▶ Hear it in conversation')}`;
  applyFrench();
}

function renderVocabulary() {
  const words = Object.values(vocabulary)[$('vocabCat').value];
  $('vocabList').innerHTML = words.map(([word, fr, definition, example]) => `
    <div class="vocabrow">
      <div><strong>${escapeHtml(word)}</strong><div data-fr class="fr" lang="fr">${escapeHtml(fr)}</div></div>
      <div>${escapeHtml(definition)}</div><div><i>${escapeHtml(example)}</i></div>
      ${audioButton(example)}
    </div>`).join('');
  applyFrench();
}

const quizzes = { listen: ['listenQuestions', listening], choices: ['choicePractice', decisions] };

function quizFeedback(item, record) {
  if (!record) return ['', ''];
  if (record.revealed) return [`Answer · ${item.opts[item.a]} ${item.why}`, ''];
  if (record.selected === item.a) return [`✓ Correct. ${item.why}`, 'good'];
  return [`Try again. ${item.h}`, 'bad'];
}

function updateQuizCard(card, item, record) {
  const [message, tone] = quizFeedback(item, record);
  const feedback = card.querySelector('.feedback');
  feedback.className = `feedback ${tone}`;
  feedback.textContent = message;
  card.querySelectorAll('[data-option]').forEach(button => {
    const chosen = Number(button.dataset.option) === record?.selected;
    button.classList.toggle('chosen', chosen);
    button.setAttribute('aria-pressed', String(chosen));
  });
}

function renderQuiz(group) {
  const [id, questions] = quizzes[group];
  const container = $(id);
  container.innerHTML = questions.map((item, index) => `
    <div class="question" data-question="${index}">
      <h4>${escapeHtml(item.q)}</h4>
      <div class="options">
        ${item.opts.map((option, i) => `<button data-option="${i}" aria-pressed="false">${escapeHtml(option)}</button>`).join('')}
      </div>
      <div class="actions"><button class="secondary" data-hint>Hint</button><button class="secondary" data-reveal>Show answer</button></div>
      <p class="feedback" role="status"></p>
    </div>`).join('');
  container.querySelectorAll('[data-question]').forEach((card, i) => {
    updateQuizCard(card, questions[i], progress.quizzes[`${group}-${i}`]);
  });
  container.onclick = event => {
    const button = event.target.closest('button');
    if (!button) return;
    const card = button.closest('[data-question]');
    const index = Number(card.dataset.question);
    const item = questions[index];
    const key = `${group}-${index}`;

    if (button.hasAttribute('data-hint')) {
      const feedback = card.querySelector('.feedback');
      feedback.className = 'feedback';
      feedback.textContent = `Hint · ${item.h}`;
      return;
    }

    const record = progress.quizzes[key] ??= { first: null, selected: null };
    if (button.hasAttribute('data-reveal')) {
      record.revealed = true;
    } else {
      const selected = Number(button.dataset.option);
      if (record.first === null && !record.revealed && record.selected === null) {
        record.first = selected === item.a;
      }
      record.selected = selected;
      record.revealed = false;
    }
    updateQuizCard(card, item, record);
    updateScore();
    save();
  };
}

function scoreText() {
  const attempts = Object.values(progress.quizzes).map(result => result.first).filter(first => typeof first === 'boolean');
  return `${attempts.filter(Boolean).length} / ${attempts.length}`;
}

function updateScore() {
  $('score').textContent = scoreText();
  $('scoreCoverage').textContent = `· ${Object.values(quizzes).reduce((total, [, items]) => total + items.length, 0)} questions available`;
}

function resetQuiz(group) {
  quizzes[group][1].forEach((_, i) => delete progress.quizzes[`${group}-${i}`]);
  renderQuiz(group);
  updateScore();
  save();
}

function shuffleOrder() {
  const bank = orderCorrect.map((_, i) => i);
  do {
    for (let i = bank.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [bank[i], bank[j]] = [bank[j], bank[i]];
    }
  } while (bank.every((value, i) => value === i));
  progress.order = { bank, placed: [], revealed: false };
}

function renderOrder(focusIndex = null) {
  const { bank, placed, revealed } = progress.order;
  const orderButton = (index, action) =>
    `<button draggable="true" data-order="${index}" data-action="${action}">${escapeHtml(orderCorrect[index])}</button>`;
  $('wordBank').innerHTML = bank.filter(index => !placed.includes(index)).map(index => orderButton(index, 'add')).join('');
  $('wordAnswer').innerHTML = placed.map(index => orderButton(index, 'remove')).join('');
  if (focusIndex !== null) document.querySelector(`[data-order="${focusIndex}"]`)?.focus();

  const prefixMatches = placed.every((index, i) => index === i);
  const complete = prefixMatches && placed.length === orderCorrect.length;
  const feedback = $('orderFeedback');
  feedback.className = `feedback ${complete ? 'good' : prefixMatches ? '' : 'bad'}`;
  feedback.textContent = '';
  if (complete) {
    feedback.textContent = `${revealed ? 'Model reply.' : '✓ That flows.'} You’ve acknowledged the idea, offered a preference, explained the benefit, added the next step and checked with your partner.`;
  } else if (placed.length) {
    feedback.textContent = prefixMatches
      ? '✓ So far, so good. Add the next phrase.'
      : 'One phrase is out of place. Tap it to move it back, or use the hint.';
  }
  $('playOrder').hidden = !complete;
}

function moveOrder(index, toAnswer, focus = false) {
  const { placed } = progress.order;
  if (!Number.isInteger(index) || !orderCorrect[index] || toAnswer === placed.includes(index)) return;
  progress.order.placed = toAnswer ? [...placed, index] : placed.filter(value => value !== index);
  progress.order.revealed = false;
  renderOrder(focus ? index : null);
  save();
}

function initOrder() {
  if (!progress.order.bank.length) shuffleOrder();
  renderOrder();
  ['wordBank', 'wordAnswer'].forEach(id => {
    const box = $(id);
    box.addEventListener('click', event => {
      const button = event.target.closest('[data-order]');
      if (button) moveOrder(Number(button.dataset.order), button.dataset.action === 'add', true);
    });
    box.addEventListener('dragstart', event => {
      const button = event.target.closest('[data-order]');
      if (button) event.dataTransfer.setData('application/x-lesson-tile', button.dataset.order);
    });
    box.addEventListener('dragover', event => {
      if (event.dataTransfer.types.includes('application/x-lesson-tile')) event.preventDefault();
    });
    box.addEventListener('drop', event => {
      const tile = event.dataTransfer.getData('application/x-lesson-tile');
      if (tile === '') return;
      event.preventDefault();
      moveOrder(Number(tile), id === 'wordAnswer');
    });
  });
  $('hintOrder').onclick = () => {
    const { placed } = progress.order;
    const mismatch = placed.findIndex((item, i) => item !== i);
    const next = mismatch < 0 ? placed.length : mismatch;
    const cues = ['Begin by recognising your partner’s idea.', 'Say what you’d prefer to do.', 'Explain why a short walk helps.', 'Say what you could do after lunch.', 'Check whether the plan suits your partner.'];
    $('orderFeedback').className = 'feedback';
    $('orderFeedback').textContent = cues[next] || 'The reply is complete. Try saying it aloud.';
  };
  $('revealOrder').onclick = () => {
    progress.order.placed = orderCorrect.map((_, index) => index);
    progress.order.revealed = true;
    renderOrder();
    save();
  };
  $('resetOrder').onclick = () => {
    shuffleOrder();
    renderOrder();
    save();
  };
  $('playOrder').onclick = () => playLines([{ text: orderCorrect.join(' ') }]);
}

function model(text, level) {
  return `<details class="model">
    <summary>${level}</summary>
    <p class="exampleline">${escapeHtml(text)}</p>
    ${audioButton(text, '▶ Listen to model')}
  </details>`;
}

function renderBuilder() {
  const topic = builders[progress.topic];
  const notes = progress.builder[progress.topic] ??= {};
  $('fullModels').open = false;
  $('ladder').innerHTML = builderSteps.map(([key, title, guidance], index) => `
    <article class="step">
      <h4>${index + 1}. ${escapeHtml(title)}</h4><p>${escapeHtml(guidance)}</p>
      <details><summary>Show sentence starters</summary><p>${escapeHtml(topic.hints[index])}</p></details>
      <label class="field">Your keywords or sentence <textarea rows="2" data-builder="${key}" placeholder="Try saying it aloud first…">${escapeHtml(notes[key] || '')}</textarea></label>
      <div class="twoCols">${model(topic.a2[index], 'A2 model')}${model(topic.b1[index], 'B1 model')}</div>
    </article>`).join('');
  $('combinedModels').innerHTML = `<div class="twoCols">${model(topic.a2.join(' '), 'A2 full reply')}${model(topic.b1.join(' '), 'B1 full reply')}</div>`;
  $('ladder').oninput = event => {
    notes[event.target.dataset.builder] = event.target.value;
    save();
  };
}

function currentScene() {
  return progress.scenes[progress.scene] ??= { stage: 0, answers: {} };
}

function renderScene(moveFocus = false) {
  const scene = scenes[progress.scene];
  const record = currentScene();
  const { stage } = record;
  const [title, partner, goal, starters, a2, b1] = scene.turns[stage];
  $('sceneIntro').innerHTML = `<h3>${escapeHtml(scene.title)}</h3><p>${escapeHtml(scene.context)}</p><p class="tiny">${escapeHtml(scene.role)}</p>`;
  $('stagebar').innerHTML = scene.turns.map((_, index) =>
    `<button data-stage="${index}"${index === stage ? ' class="active" aria-current="step"' : ''}>Turn ${index + 1}</button>`).join('');
  $('stageBody').innerHTML = `
    <article class="step stageBody">
      <h4 class="stageTitle" id="stageTitle" tabindex="-1">${escapeHtml(title)}</h4>
      <div class="twoCols">
        <div class="turn-card"><b>Your partner says</b><p>“${escapeHtml(partner)}”</p>${audioButton(partner, '▶ Hear your partner')}</div>
        <div class="turn-card"><b>Your task</b><p>${escapeHtml(goal)}</p>
          <details><summary>Show sentence starters</summary><div class="phrasebank">${starters.split(' / ').map(line => `<span>${escapeHtml(line)}</span>`).join('')}</div></details>
        </div>
      </div>
      <label class="field">Your keywords or reply <textarea id="stageAnswer" rows="3" placeholder="Answer aloud. Use this space if you want to keep a note.">${escapeHtml(record.answers[stage] || '')}</textarea></label>
      <div class="twoCols">${model(a2, 'A2 model')}${model(b1, 'B1 model')}</div>
      <p class="tiny">After answering, pause for your partner to respond. If you’re practising alone, continue to the next turn.</p>
    </article>`;
  $('prevStage').disabled = stage === 0;
  $('nextStage').textContent = stage === scene.turns.length - 1 ? 'Finish scene ✓' : 'Next turn →';
  $('stageAnswer').oninput = event => {
    record.answers[stage] = event.target.value;
    save();
  };
  if (moveFocus) $('stageTitle').focus();
}

function changeStage(stage) {
  currentScene().stage = stage;
  renderScene(true);
  save();
}

function initSpeaking() {
  fillSelect('builderTopic', builders.map(topic => topic.title), progress.topic);
  renderBuilder();
  $('builderTopic').onchange = event => {
    progress.topic = Number(event.target.value);
    renderBuilder();
    save();
  };
  $('resetLadder').onclick = () => {
    delete progress.builder[progress.topic];
    renderBuilder();
    save();
  };
  fillSelect('scene', scenes.map(scene => scene.title), progress.scene);
  renderScene();
  $('scene').onchange = event => {
    progress.scene = Number(event.target.value);
    renderScene();
    save();
  };
  $('stagebar').onclick = event => {
    const button = event.target.closest('[data-stage]');
    if (button) changeStage(Number(button.dataset.stage));
  };
  $('prevStage').onclick = () => changeStage(currentScene().stage - 1);
  $('nextStage').onclick = () => {
    const record = currentScene();
    if (record.stage < scenes[progress.scene].turns.length - 1) {
      changeStage(record.stage + 1);
    } else {
      const heading = $('challenge').querySelector('h2');
      heading.tabIndex = -1;
      heading.focus({ preventScroll: true });
      $('challenge').scrollIntoView();
    }
  };
  $('resetScene').onclick = () => changeStage(0);
}

let challengeIndex = -1;
let followupIndex = -1;
let deadline = null;
let timer = null;

function randomOther(current, length) {
  if (current === -1) return Math.floor(Math.random() * length);
  return (current + 1 + Math.floor(Math.random() * (length - 1))) % length;
}

function chooseChallenge() {
  challengeIndex = randomOther(challengeIndex, challenges.length);
  followupIndex = -1;
  $('challengePrompt').textContent = challenges[challengeIndex][0];
  $('challengeFollowup').hidden = true;
  $('challengeFollowup').textContent = '';
  $('newFollowup').textContent = 'Reveal a follow-up';
  resetTimer();
}

function chooseFollowup() {
  const options = challenges[challengeIndex][1];
  followupIndex = randomOther(followupIndex, options.length);
  $('challengeFollowup').hidden = false;
  $('challengeFollowup').textContent = options[followupIndex];
  $('newFollowup').textContent = 'Try another follow-up';
}

function resetTimer() {
  clearInterval(timer);
  deadline = null;
  $('timerDisplay').textContent = '1:00';
  $('startTimer').disabled = false;
  $('timerStatus').textContent = '';
}

function startTimer() {
  resetTimer();
  deadline = Date.now() + 60000;
  $('startTimer').disabled = true;
  $('timerStatus').textContent = 'Speak from your keywords.';
  timer = setInterval(() => {
    const remaining = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
    $('timerDisplay').textContent = remaining === 60 ? '1:00' : `0:${String(remaining).padStart(2, '0')}`;
    if (remaining) return;
    clearInterval(timer);
    deadline = null;
    $('startTimer').disabled = false;
    $('timerStatus').textContent = 'Time’s up. Reveal the follow-up when you’re ready.';
  }, 200);
}

function speakingNotes() {
  const sections = [];
  builders.forEach((topic, i) => {
    const notes = builderSteps.map(([key, title]) => {
      const value = progress.builder[i]?.[key]?.trim();
      return value ? `${title}\n${value}` : '';
    }).filter(Boolean);
    if (notes.length) sections.push([topic.title, notes.join('\n\n')]);
  });
  scenes.forEach((scene, i) => {
    const notes = scene.turns.map(([title], stage) => {
      const value = progress.scenes[i]?.answers[stage]?.trim();
      return value ? `${title}\n${value}` : '';
    }).filter(Boolean);
    if (notes.length) sections.push([scene.title, notes.join('\n\n')]);
  });
  if (progress.notes.freeNotes?.trim()) sections.push(['Speaking keywords', progress.notes.freeNotes.trim()]);
  if (progress.notes.nextStep?.trim()) sections.push(['Next step', progress.notes.nextStep.trim()]);
  return sections;
}

async function copyText(value, success) {
  const fallback = $('copyFallback');
  fallback.hidden = true;
  try {
    await navigator.clipboard.writeText(value);
    $('saveStatus').textContent = success;
  } catch {
    fallback.hidden = false;
    $('copyText').value = value;
    $('copyText').focus();
    $('copyText').select();
    $('saveStatus').textContent = 'The text is selected below. Use your browser’s copy command.';
  }
}

function copyTracking() {
  const labels = [...document.querySelectorAll('.reflection:checked')].map(box => box.parentElement.textContent.trim());
  const firstTry = scoreText().split(' / ').join(' sur ');
  const columns = [
    'Chapter 02 · Voices That Matter',
    'Preferences and opinions, connectors and sequencing, goals and first steps',
    'Listening, language choices, phrase ordering, answer builder, role-play, free speaking',
    `First try: ${firstTry}`,
    labels.join(' | '),
    progress.notes.nextStep || '',
    progress.notes.progressLevel || '',
    progress.notes.lessonUrl || '',
    progress.notes.trainerNotes || '',
  ];
  const row = columns.map(value => {
    const cell = value.replace(/[\t\r\n]+/g, ' ').trim();
    return /^[=+\-@]/.test(cell) ? `'${cell}` : cell;
  }).join('\t');
  copyText(row, 'Spreadsheet row copied.');
}

function updatePrint() {
  const sections = speakingNotes();
  if (progress.notes.trainerNotes?.trim()) sections.push(['Trainer notes', progress.notes.trainerNotes.trim()]);
  if (progress.notes.lessonUrl?.trim()) sections.push(['Lesson link', progress.notes.lessonUrl.trim()]);
  if (progress.notes.progressLevel) sections.push(['Speaking progress', progress.notes.progressLevel]);
  $('printNotes').innerHTML = sections.length ? `<h3>Session notes</h3>${sections.map(([title, text]) => `<h4>${escapeHtml(title)}</h4><p>${escapeHtml(text)}</p>`).join('')}` : '';
}

function initProgress() {
  noteFields.forEach(id => {
    $(id).value = progress.notes[id] || '';
    $(id).oninput = event => {
      progress.notes[id] = event.target.value;
      save();
    };
  });
  const reflections = [...document.querySelectorAll('.reflection')];
  reflections.forEach(box => {
    box.checked = progress.reflection.includes(box.value);
    box.onchange = () => {
      progress.reflection = reflections.filter(item => item.checked).map(item => item.value);
      save();
    };
  });
  $('clearFree').onclick = () => {
    $('freeNotes').value = '';
    progress.notes.freeNotes = '';
    save();
  };
  $('saveProgress').onclick = () => {
    if (save()) $('saveStatus').textContent = '✓ Progress saved in this browser.';
  };
  $('copyNotes').onclick = () => {
    const notes = speakingNotes();
    if (notes.length) {
      copyText(['Chapter 02 · Voices That Matter', ...notes.map(([title, text]) => `${title}\n${text}`)].join('\n\n'), 'Speaking notes copied.');
    } else {
      $('copyFallback').hidden = true;
      $('saveStatus').textContent = 'Add a few speaking keywords or a next step to copy.';
    }
  };
  $('copyTracking').onclick = copyTracking;
  $('printPage').onclick = () => window.print();
  window.addEventListener('beforeprint', updatePrint);
  $('resetPractice').onclick = () => {
    progress.quizzes = {};
    Object.keys(quizzes).forEach(renderQuiz);
    shuffleOrder();
    renderOrder();
    updateScore();
    if (save()) $('saveStatus').textContent = '✓ Listening answers, language choices and tiles reset. Your notes are still available.';
  };
}

function init() {
  $('accent').value = progress.accent;
  $('frenchToggle').checked = progress.french;
  $('accent').onchange = event => {
    progress.accent = event.target.value;
    stopAudio();
    save();
  };
  $('frenchToggle').onchange = event => {
    progress.french = event.target.checked;
    applyFrench();
    save();
  };
  document.addEventListener('click', event => {
    const audio = event.target.closest('[data-say]');
    if (audio) playLines([{ text: audio.dataset.say }]);
    if (event.target.closest('#stopAudio, [data-stop]')) stopAudio();
  });
  $('playDialogue').onclick = () => {
    playLines(dialogue.map(([person, text]) => ({ text, speaker: Number(person === 'Sam') })));
  };
  renderTranscript();
  renderToolkit();
  $('moveSelect').onchange = renderConnector;
  $('vocabCat').onchange = renderVocabulary;
  Object.keys(quizzes).forEach(renderQuiz);
  $('resetListening').onclick = () => resetQuiz('listen');
  $('resetChoices').onclick = () => resetQuiz('choices');
  updateScore();
  initOrder();
  initSpeaking();
  chooseChallenge();
  $('newPrompt').onclick = chooseChallenge;
  $('newFollowup').onclick = chooseFollowup;
  $('startTimer').onclick = startTimer;
  $('resetTimer').onclick = resetTimer;
  initProgress();
  applyFrench();
}

init();
