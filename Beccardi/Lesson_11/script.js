/* =====================================================================
   THE MEETING ROOM — Thomas Beccardi · CFL Welcome · SpeakEasyTisha
   PART 1 · CONTENT  (edit the texts here)
   PART 2 · ENGINE   (further down — no need to touch it)

   Colour code used inside the texts:
     [v|…] verb / tense      [m|…] polite softener    [t|…] time & prepositions
     [c|…] signpost / link   [k|…] key expression
   In every multiple-choice item the FIRST option is the right one:
   the page shuffles the order each time it is displayed.
   ===================================================================== */

/* ---------- The people in the story (all invented) ---------- */
const CAST = {
  thomas: { name: "Thomas", full: "Thomas Beccardi", role: "Meeting host · engineer", place: "France", v: "US", sex: "m", ini: "TB" },
  megan:  { name: "Megan",  full: "Megan Carter",   role: "Program Manager",      place: "Cincinnati, Ohio", v: "US", sex: "f", ini: "MC", style: "Direct, upbeat, loves a decision." },
  jake:   { name: "Jake",   full: "Jake Rivera",    role: "Quality Engineer",     place: "Cincinnati, Ohio", v: "US", sex: "m", ini: "JR", style: "Enthusiastic. One story leads to another." },
  priya:  { name: "Priya",  full: "Priya Shah",     role: "Supply Chain Manager", place: "Bristol, England", v: "UK", sex: "f", ini: "PS", style: "Polite, precise, understated." },
  oliver: { name: "Oliver", full: "Oliver Bennett", role: "Production Planner",   place: "Bristol, England", v: "UK", sex: "m", ini: "OB", style: "Quiet. Says a lot with very few words." },
  claire: { name: "Claire", full: "Claire Martin",  role: "Workshop Supervisor",  place: "France", v: "UK", sex: "f", ini: "CM", style: "Practical. Knows the shop floor." }
};

/* ---------- Phrase bank: [category, English, French, variety, level]
   variety: "" both · "US" · "UK"      level: 1 clear · 2 polished ---------- */
const PHRASES = {
  dates: [
    ["Say the date", "The meeting is [t|on Thursday, January fourteenth].", "La réunion est le jeudi 14 janvier.", "US", 1],
    ["Say the date", "The meeting is [t|on Thursday the fourteenth of January].", "La réunion est le jeudi 14 janvier.", "UK", 1],
    ["Say the time", "Let’s say [t|9 a.m. Eastern], which is [t|3 p.m. my time].", "Disons 9 h heure de l’Est, soit 15 h pour moi.", "US", 1],
    ["Say the time", "Shall we say [t|half past two], UK time?", "On dit 14 h 30, heure britannique ?", "UK", 1],
    ["Check", "[m|Just to double-check], is that your time or mine?", "Juste pour vérifier : c’est votre heure ou la mienne ?", "", 1],
    ["Check", "[m|Can I just confirm] we’re talking about the second of March, not February third?", "Je confirme : on parle bien du 2 mars et non du 3 février ?", "", 2],
    ["Move it", "Could we [v|move it up] an hour?", "Pourrait-on l’avancer d’une heure ?", "US", 1],
    ["Move it", "Could we [v|bring it forward] by an hour?", "Pourrait-on l’avancer d’une heure ?", "UK", 1],
    ["Move it", "Could we [v|push it back] to next week?", "Pourrait-on la repousser à la semaine prochaine ?", "", 1],
    ["Move it", "I’ll [v|pencil it in] for now and confirm [t|by Friday].", "Je le note provisoirement et je confirme d’ici vendredi.", "", 2]
  ],
  invite: [
    ["Greet", "Hi everyone, / Hi all,", "Bonjour à tous,", "", 1],
    ["Greet", "Dear Ms. Carter, (full stop after Ms.)", "Madame,", "US", 2],
    ["Greet", "Dear Ms Shah, (no full stop)", "Madame,", "UK", 2],
    ["Greet", "Dear Quality Team,", "Madame, Monsieur (à une équipe)", "", 2],
    ["Purpose", "[c|I’m writing to] [v|invite] you [t|to] a short call about…", "Je vous écris pour vous inviter à un court appel au sujet de…", "", 1],
    ["Purpose", "[m|I’d like to] [v|set up] a call to [v|go over]…", "J’aimerais organiser un appel pour passer en revue…", "US", 1],
    ["Purpose", "[c|The aim of the meeting is to] [v|agree] a way forward.", "L’objectif de la réunion est de convenir de la suite.", "UK", 2],
    ["Logistics", "The call [v|will take place] [t|on] Thursday [t|at] 9 a.m. ET.", "L’appel aura lieu jeudi à 9 h (heure de l’Est).", "", 1],
    ["Logistics", "You’ll find the link and the agenda below.", "Vous trouverez ci-dessous le lien et l’ordre du jour.", "", 1],
    ["Ask for documents", "[m|Could you please] [v|send] me your figures [t|by] Friday?", "Pourriez-vous m’envoyer vos chiffres d’ici vendredi ?", "", 1],
    ["Ask for documents", "[m|I’d appreciate it if you could] [v|share] the report [t|by close of business on] Friday.", "Je vous serais reconnaissant de partager le rapport avant vendredi soir.", "", 2],
    ["Reply request", "Please [v|let me know] [t|by] Wednesday if you can’t make it.", "Dites-moi d’ici mercredi si vous ne pouvez pas venir.", "US", 1],
    ["Reply request", "[m|Would you mind] [v|letting] me know whether you’re able to attend?", "Pourriez-vous me dire si vous serez en mesure de participer ?", "UK", 2],
    ["Close", "[k|Looking forward to] [v|speaking] with you all.", "Au plaisir de vous parler à tous.", "US", 1],
    ["Close", "I [k|look forward to] [v|hearing] from you.", "Dans l’attente de votre réponse.", "", 2]
  ],
  reply: [
    ["Accept", "Thanks for the invitation. I’ll be there.", "Merci pour l’invitation. Je serai présent.", "", 1],
    ["Accept", "Count me in. I’ve accepted the invite.", "Je suis partant. J’ai accepté l’invitation.", "US", 1],
    ["Decline", "[m|I’m afraid] I can’t [v|make it] on Thursday.", "Je crains de ne pas pouvoir être là jeudi.", "", 1],
    ["Decline", "[m|Unfortunately], I have a prior commitment.", "Malheureusement, j’ai déjà un engagement.", "", 2],
    ["New time", "[m|Would it be possible to] [v|push it back] half an hour?", "Serait-il possible de la décaler d’une demi-heure (plus tard) ?", "", 2],
    ["New time", "[c|How about] 9:30 your time instead?", "Que diriez-vous de 9 h 30 chez vous ?", "", 1],
    ["New time", "I can do 3:30 [c|as long as] we finish [t|by] 4:15.", "15 h 30 me convient à condition de finir à 16 h 15.", "", 2],
    ["Clarify", "Good question. I mean 9 a.m. [k|your time].", "Bonne question. Je veux dire 9 h chez vous.", "", 1],
    ["Clarify", "[m|Sorry, I should have been clearer:] I need the fourth-quarter figures.", "Désolé, j’aurais dû être plus clair : il me faut les chiffres du 4e trimestre.", "", 2],
    ["Chase", "[m|Just a quick reminder] that I need your figures [t|by] tomorrow.", "Petit rappel : j’ai besoin de vos chiffres d’ici demain.", "", 1],
    ["Chase", "[m|I was wondering whether] you’d had a chance to look at my email.", "Je me demandais si vous aviez eu l’occasion de lire mon message.", "UK", 2],
    ["Chase", "Just [v|following up on] my email from Monday.", "Je reviens vers vous au sujet de mon message de lundi.", "US", 1]
  ],
  video: [
    ["Check sound", "Can everyone hear me OK?", "Est-ce que tout le monde m’entend bien ?", "", 1],
    ["Check sound", "Megan, I think you’re [k|on mute].", "Megan, je crois que votre micro est coupé.", "", 1],
    ["Check sound", "You’re [v|breaking up] a little. Could you say that again?", "Ça coupe un peu. Pouvez-vous répéter ?", "", 1],
    ["Check sound", "There’s [m|a bit of] an echo. Would you mind using headphones?", "Il y a un peu d’écho. Pourriez-vous mettre un casque ?", "", 2],
    ["Set the rules", "[m|Could I ask everyone to] [v|stay] on mute when you’re not speaking?", "Puis-je demander à chacun de rester en muet quand il ne parle pas ?", "", 2],
    ["Set the rules", "Please [v|keep] your mic muted and use the [k|raise hand] button.", "Gardez le micro coupé et utilisez le bouton « lever la main ».", "", 1],
    ["Set the rules", "Feel free to [v|drop] your questions in the chat.", "N’hésitez pas à mettre vos questions dans le chat.", "US", 1],
    ["Set the rules", "[m|Is everyone happy for me to] record the call?", "Êtes-vous d’accord pour que j’enregistre l’appel ?", "UK", 2],
    ["Share", "Let me [v|share] my screen. Can everyone see it?", "Je partage mon écran. Tout le monde le voit ?", "", 1],
    ["Share", "I’ll [v|stop sharing] so we can see each other.", "J’arrête le partage pour que nous puissions nous voir.", "", 1],
    ["Manage turns", "Priya, I can see your hand is up. [v|Go ahead].", "Priya, je vois que vous levez la main. Allez-y.", "", 1],
    ["Manage turns", "Sorry, you both spoke at once. Oliver first, then Jake.", "Pardon, vous avez parlé en même temps. Oliver d’abord, puis Jake.", "", 1],
    ["Manage turns", "There’s a question in the chat [m|that’s worth] picking up.", "Il y a dans le chat une question qui mérite d’être reprise.", "", 2],
    ["Leave", "I have a [k|hard stop] at four, so I’ll have to [v|drop off] then.", "Je dois impérativement partir à 16 h, je quitterai donc l’appel.", "US", 1]
  ],
  face: [
    ["Welcome", "Welcome! [v|Did] you [v|find] us OK?", "Bienvenue ! Vous nous avez trouvés facilement ?", "", 1],
    ["Welcome", "It’s great to finally [v|put a face to the name].", "Quel plaisir de mettre enfin un visage sur un nom.", "", 2],
    ["Welcome", "Good to see you again, Megan. How [v|was] your flight?", "Content de vous revoir, Megan. Comment s’est passé le vol ?", "", 1],
    ["Look after people", "[m|Can I get you] a coffee or some water?", "Je peux vous offrir un café ou de l’eau ?", "", 1],
    ["Look after people", "The [k|restrooms] are down the hall, on the left.", "Les toilettes sont au bout du couloir, à gauche.", "US", 1],
    ["Look after people", "The [k|toilets] are along the corridor, on the left.", "Les toilettes sont au bout du couloir, à gauche.", "UK", 1],
    ["Look after people", "Here’s your visitor badge. Please [v|keep] it visible.", "Voici votre badge visiteur. Gardez-le visible.", "", 1],
    ["Get settled", "Please, [v|have a seat] wherever you like.", "Asseyez-vous où vous voulez.", "", 1],
    ["Get settled", "[m|Shall we] [v|make our way] to the meeting room?", "Nous allons à la salle de réunion ?", "UK", 2],
    ["Get settled", "There’s a handout [v|going around]. Please take one and pass it on.", "Un document circule. Prenez-en un et faites passer.", "", 1],
    ["In the room", "[m|Let me] [v|sketch] this on the whiteboard.", "Je vais le dessiner au tableau.", "", 1],
    ["In the room", "I can see a few puzzled faces. [m|Shall I] go over that again?", "Je vois des visages perplexes. Je réexplique ?", "", 2],
    ["In the room", "Let’s take a ten-minute break and [v|be back] [t|by] 10:45.", "Faisons une pause de dix minutes, retour à 10 h 45.", "", 1]
  ],
  open: [
    ["Start", "OK everyone, let’s [v|get started].", "Bon, commençons.", "US", 1],
    ["Start", "Right, shall we [v|make a start]?", "Bien, on commence ?", "UK", 1],
    ["Start", "Thanks for making the time. I know it’s early in Ohio.", "Merci de vous être rendus disponibles. Je sais qu’il est tôt en Ohio.", "", 1],
    ["Introduce yourself", "[c|For those who don’t know me], I’m Thomas, and I’ll be [v|running] today’s meeting.", "Pour ceux qui ne me connaissent pas, je suis Thomas et j’anime la réunion.", "US", 1],
    ["Introduce yourself", "I’m Thomas Beccardi, and I’ll be [v|chairing] today’s meeting.", "Je suis Thomas Beccardi et je préside la réunion.", "UK", 2],
    ["Introduce others", "[m|I’d like to] [v|introduce] Priya, who [v|looks after] supply chain.", "Je vous présente Priya, qui s’occupe de la chaîne d’approvisionnement.", "UK", 1],
    ["Introduce others", "Megan [v|heads up] the program in Cincinnati.", "Megan dirige le programme à Cincinnati.", "US", 1],
    ["Introduce others", "Could we [v|go around] the table and say a quick hello?", "Pouvons-nous faire un rapide tour de table ?", "", 1],
    ["Purpose", "[c|We’re here today to] [v|decide] whether to run a pilot.", "Nous sommes ici pour décider si nous lançons un pilote.", "", 1],
    ["Purpose", "[c|By the end of this meeting], [m|I’d like us to] [v|have agreed] a plan.", "À la fin de cette réunion, j’aimerais que nous ayons convenu d’un plan.", "UK", 2],
    ["Agenda", "There are three items [k|on the agenda].", "Il y a trois points à l’ordre du jour.", "", 1],
    ["Agenda", "[c|First], we’ll look at… [c|Then], we’ll move on to… [c|Finally], we’ll…", "D’abord, nous verrons… Ensuite… Enfin…", "", 1],
    ["Roles", "Claire [v|has kindly agreed to] take the minutes.", "Claire a gentiment accepté de rédiger le compte rendu.", "UK", 2],
    ["Roles", "Jake, would you [v|take notes] for us today?", "Jake, pouvez-vous prendre des notes ?", "US", 1],
    ["Apologies", "We have [k|apologies] from Helen, who can’t join us.", "Helen vous prie de l’excuser, elle ne peut pas être là.", "UK", 2]
  ],
  lead: [
    ["Share information", "[c|Let me start with] the big picture.", "Commençons par la vue d’ensemble.", "", 1],
    ["Share information", "[c|Let me bring you up to speed on] what [v|has happened] [t|since] December.", "Je vous mets au courant de ce qui s’est passé depuis décembre.", "", 2],
    ["Share information", "[c|The key takeaway is] that the delay happens between the steps.", "L’essentiel à retenir : le retard se produit entre les étapes.", "US", 1],
    ["Share information", "[c|What this means in practice is that] we can act quickly.", "Concrètement, cela signifie que nous pouvons agir vite.", "", 2],
    ["Move on", "[c|That brings us to] the second item.", "Cela nous amène au deuxième point.", "", 1],
    ["Move on", "[c|Let’s turn to] the figures.", "Passons aux chiffres.", "", 1],
    ["Move on", "[c|If there are no further questions, shall we] move on?", "S’il n’y a plus de questions, nous poursuivons ?", "UK", 2],
    ["Hand over", "I’ll [v|turn it over to] Jake for the quality side.", "Je passe la parole à Jake pour la partie qualité.", "US", 1],
    ["Hand over", "I’ll [v|hand over to] Priya, who’ll [v|take us through] supply.", "Je passe la parole à Priya, qui va nous présenter l’approvisionnement.", "UK", 1],
    ["Hand over", "Thanks, Jake. Priya, [m|would you like to] [v|pick up] from there?", "Merci Jake. Priya, voulez-vous prendre la suite ?", "", 2],
    ["Take back", "Thank you, Priya. That was really clear.", "Merci Priya. C’était très clair.", "", 1],
    ["Invite views", "Oliver, [m|I’d love to] hear your take on this.", "Oliver, j’aimerais beaucoup avoir votre avis.", "US", 1],
    ["Invite views", "Oliver, what are your thoughts?", "Oliver, qu’en pensez-vous ?", "", 1],
    ["Invite views", "[m|I’d be interested to] hear how this looks from Bristol.", "J’aimerais savoir comment cela se présente vu de Bristol.", "UK", 2]
  ],
  argue: [
    ["Give a view", "[c|The way I see it], the pilot is the safest option.", "De mon point de vue, le pilote est l’option la plus sûre.", "", 1],
    ["Give a view", "[m|I’d argue that] a short pilot costs us very little.", "Je dirais qu’un pilote court nous coûte très peu.", "", 2],
    ["Support it", "[c|The main reason is that] most of the delay is waiting time.", "La raison principale : l’essentiel du retard est du temps d’attente.", "", 1],
    ["Support it", "[c|If you look at] the figures, you’ll see a clear pattern.", "Si vous regardez les chiffres, la tendance est nette.", "", 1],
    ["Agree", "I’m [v|on the same page].", "Je suis du même avis.", "US", 1],
    ["Agree", "I couldn’t agree more.", "Je suis entièrement d’accord.", "", 1],
    ["Disagree", "I [v|see it differently]. Here’s why.", "Je vois les choses autrement. Voici pourquoi.", "US", 1],
    ["Disagree", "[m|I’m not sure I’d go along with that], [c|to be honest].", "Honnêtement, je ne suis pas certain d’être de cet avis.", "UK", 2],
    ["Disagree", "[c|I take your point], but the figures tell another story.", "Je comprends votre point de vue, mais les chiffres disent autre chose.", "", 2],
    ["Concede", "[c|While] it [v|takes] a little time, it [v|saves] us days later.", "Même si cela prend un peu de temps, cela nous fait gagner des jours ensuite.", "", 2],
    ["Concede", "That’s a fair point. [c|That said], we can limit the risk.", "C’est juste. Cela dit, nous pouvons limiter le risque.", "", 1],
    ["Find common ground", "[c|What if we] [v|tried] it for four weeks, [c|then] [v|reviewed] it?", "Et si on essayait pendant quatre semaines, puis on faisait le point ?", "", 1],
    ["Find common ground", "Could we [v|meet halfway]?", "Pourrait-on trouver un compromis ?", "", 1],
    ["Find common ground", "I’d be happy to support that, [c|provided that] we review it in February.", "J’y serais favorable, à condition de faire le point en février.", "", 2]
  ],
  control: [
    ["Off topic", "That’s a great point. Let’s [v|put it in the parking lot] for now.", "Bonne remarque. Mettons-la de côté pour l’instant.", "US", 1],
    ["Off topic", "That’s worth discussing, but [m|perhaps we could] [v|come back to it] later.", "Cela mérite discussion, mais nous pourrions y revenir plus tard.", "UK", 2],
    ["Off topic", "[c|To get back to] the main question: do we run the pilot?", "Pour revenir à la question principale : lançons-nous le pilote ?", "", 1],
    ["Off topic", "Could you two [v|take that offline]?", "Pouvez-vous en parler tous les deux en dehors de la réunion ?", "", 1],
    ["Too long", "Jake, [m|I’m going to jump in here] so everyone gets a turn.", "Jake, je me permets d’intervenir pour que chacun puisse parler.", "US", 1],
    ["Too long", "Jake, [m|if I may], [v|could you give us] the headline?", "Jake, si je peux me permettre, pouvez-vous nous donner l’essentiel ?", "", 2],
    ["Too long", "[m|I’m conscious of the time], so could we have one last point?", "Le temps passe : pouvons-nous entendre un dernier point ?", "UK", 2],
    ["Interruptions", "One moment, Megan. [m|Let’s let] Oliver [v|finish].", "Un instant, Megan. Laissons Oliver terminer.", "", 1],
    ["Interruptions", "[m|Could I just finish] my point? I’ll come straight to you.", "Puis-je finir ? Je vous donne la parole tout de suite après.", "", 2],
    ["Interruptions", "Sorry to interrupt. [m|May I] add something here?", "Désolé de vous interrompre. Puis-je ajouter quelque chose ?", "", 1],
    ["Quiet people", "Oliver, we [v|haven’t heard] from you [t|yet]. What’s your view?", "Oliver, nous ne vous avons pas encore entendu. Votre avis ?", "", 1],
    ["Tension", "[m|I think we all want the same thing here]: shorter turnaround.", "Je crois que nous voulons tous la même chose : un délai plus court.", "", 2],
    ["Time", "We have five minutes left. Let’s [v|focus on] the decision.", "Il reste cinq minutes. Concentrons-nous sur la décision.", "", 1]
  ],
  close: [
    ["Summarize", "[c|To sum up], we [v|’ve agreed] on three things.", "En résumé, nous sommes d’accord sur trois points.", "", 1],
    ["Summarize", "[c|Before we finish], [m|let me just] [v|run through] the actions.", "Avant de terminer, je récapitule rapidement les actions.", "UK", 2],
    ["Assign", "Priya [v|will send] the dates [t|by] Wednesday.", "Priya enverra les dates d’ici mercredi.", "", 1],
    ["Assign", "Jake, [m|can you take that one]?", "Jake, vous pouvez vous en charger ?", "US", 1],
    ["Check", "[v|Have] I [v|missed] anything?", "Ai-je oublié quelque chose ?", "", 1],
    ["Check", "Is everyone [k|comfortable with] that?", "Cela convient à tout le monde ?", "US", 1],
    ["Check", "Is there [k|any other business]?", "Y a-t-il des questions diverses ?", "UK", 2],
    ["Finish", "Let’s [v|wrap up] there. Thanks, everyone.", "Arrêtons-nous là. Merci à tous.", "US", 1],
    ["Finish", "[m|I think we can leave it there]. Thank you all very much.", "Je crois que nous pouvons en rester là. Merci beaucoup.", "UK", 2],
    ["Follow up", "I’ll [v|send out] the minutes [t|by] the end of the day.", "J’enverrai le compte rendu d’ici la fin de la journée.", "", 1],
    ["Follow up", "[c|As agreed], Oliver [v|will check] capacity [t|by] the 18th.", "Comme convenu, Oliver vérifiera la capacité d’ici le 18.", "", 2]
  ]
};
const PHASE_NAMES = { dates: "Dates & times", invite: "Invitation", reply: "Replies", video: "Video call", face: "Face-to-face", open: "Opening", lead: "Leading", argue: "Arguing", control: "Control", close: "Closing" };

/* ---------- Vocabulary: [word, French, definition, example, tag] ---------- */
const VOCAB = {
  invite: [
    ["an agenda", "un ordre du jour", "The list of points you will discuss.", "I’ve attached the agenda.", "Faux ami: un agenda = a calendar (US) / a diary (UK)"],
    ["to attend", "assister à", "To be present at a meeting. No “to” after it.", "Twelve people attended the meeting.", "Faux ami: to assist = aider"],
    ["to run / lead / chair", "animer / présider", "To be in charge of the meeting. “Chair” is more formal and more British.", "Thomas is running the call on Thursday.", "Never “animate” a meeting"],
    ["a deadline", "une date limite", "The last possible date or time.", "The deadline for your figures is January 8.", "Faux ami: a delay = un retard"],
    ["availability", "les disponibilités", "The times when you are free. Always singular.", "Could you send me your availability for next week?", ""],
    ["close of business (COB)", "fin de journée (de travail)", "The end of the working day, about 5 p.m. Always add a time zone.", "Please reply by COB Friday, Eastern time.", "US favorite. EOD = end of day"],
    ["to postpone", "reporter", "To move a meeting to a later date.", "The review has been postponed until March.", "Faux ami: to report = rendre compte"],
    ["the minutes", "le compte rendu", "The written record of a meeting. Always plural.", "I’ll send the minutes tomorrow.", "US: often “meeting notes”"]
  ],
  video: [
    ["on mute", "micro coupé", "When your microphone is off.", "You’re on mute, Priya.", ""],
    ["to freeze", "se figer", "When the picture stops moving.", "Your video has frozen, but we can still hear you.", ""],
    ["to lag / a lag", "avoir du décalage / un décalage", "When sound or video arrives late.", "There’s a slight lag, so let’s leave a short pause.", ""],
    ["to drop off", "quitter l’appel / être déconnecté", "To leave the call, by choice or by accident.", "Jake dropped off. Let’s give him a minute.", ""],
    ["a breakout room", "une salle de sous-groupe", "A smaller online room for group work.", "I’ll put you in breakout rooms for five minutes.", ""],
    ["a hybrid meeting", "une réunion hybride", "Some people are in the room, others are online.", "It’s a hybrid meeting, so please speak near the mic.", ""],
    ["a hard stop", "une heure de fin impérative", "A time when you absolutely have to leave.", "I have a hard stop at ten.", "US favorite"],
    ["to dial in / join", "se connecter", "To enter the call.", "Two people are dialing in from Bristol.", ""]
  ],
  face: [
    ["the first floor", "US: rez-de-chaussée · UK: 1er étage", "In the US it is at street level. In the UK it is one level up.", "The meeting room is on the first floor.", "Say “street level” or “one flight up” to be safe"],
    ["a handout", "un document distribué", "A paper you give to each person.", "There’s a handout on every chair.", ""],
    ["a whiteboard", "un tableau blanc", "The board you write on with markers.", "Could you draw it on the whiteboard?", ""],
    ["safety glasses", "lunettes de sécurité", "Glasses that protect your eyes in a workshop.", "Please put on your safety glasses before the tour.", ""],
    ["to show someone around", "faire visiter", "To take a visitor on a tour.", "Claire will show you around the workshop.", ""],
    ["a side conversation", "un aparté", "Two people talking together during the meeting.", "Let’s keep to one conversation, please.", ""],
    ["to read the room", "sentir l’ambiance", "To notice how people are reacting.", "A good chair reads the room.", ""],
    ["a seating plan", "un plan de table", "Who sits where.", "I mixed the teams in the seating plan.", "US: seating chart"]
  ]
};

/* ---------- Multiple choice: {q, o:[right, …], h: hint, w: why} ---------- */
const QUIZ = {
  dates: [
    { q: "Megan (Cincinnati) writes: “Let’s meet on 3/9.” You prepare for…", o: ["Tuesday, March 9", "Friday, September 3", "Either one: it’s the same"], h: "Americans put the month first.", w: "US = month/day. A British colleague would read 3 September." },
    { q: "Which date works for everybody in an international email?", o: ["9 March 2027 (or March 9, 2027)", "09/03/27", "3/9/27"], h: "Is there a word in it?", w: "Writing the month as a word removes every doubt." },
    { q: "On Monday, Oliver says: “Let’s say Thursday week.” He means…", o: ["Thursday of the following week", "This Thursday, all day", "Any Thursday that suits you"], h: "British expression: a day + week.", w: "UK: “Thursday week” = one week after the coming Thursday." },
    { q: "Priya says the call is at “half two”. In your calendar you write…", o: ["14:30 UK time", "13:30 UK time", "14:00 UK time"], h: "Put the word “past” in the middle.", w: "UK: “half two” = half past two. It’s a classic trap for German speakers, too." },
    { q: "It’s at 3 p.m. Megan asks to “move it up an hour”. The new time is…", o: ["2 p.m.", "4 p.m.", "3:30 p.m."], h: "Up in the calendar = nearer to now.", w: "US: move up = earlier. UK speakers say “bring it forward”." },
    { q: "Choose the natural sentence for an international team.", o: ["Please send it by 5 p.m. Paris time on Friday.", "Please send it until Friday at 5 p.m.", "Please send it before long on Friday, hour of Paris."], h: "A deadline takes one special preposition.", w: "Deadline = by. “Until” is for something that continues up to that moment." }
  ],
  address: [
    { q: "First contact with Helen Brooks, a British auditor. Her signature says “Ms Helen Brooks”.", o: ["Dear Ms Brooks,", "Dear Helen Brooks,", "Dear Madam Brooks,"], h: "Title + family name.", w: "Title + surname. No full stop after Ms in British English." },
    { q: "She signs her reply “Best wishes, Helen”. Your next email starts…", o: ["Dear Helen,", "Dear Ms Brooks,", "Dear Mrs Helen,"], h: "Her signature is an invitation.", w: "When someone signs with a first name, you can use it." },
    { q: "You’re writing to a supplier’s quality department. You know nobody there.", o: ["Dear Quality Team,", "Dear Sirs,", "Hello Mister or Madam,"], h: "Name the team, not the gender.", w: "Modern, polite, inclusive. “Dear Sir or Madam” still exists, mainly in formal British letters." },
    { q: "Five colleagues in two countries. You know them all.", o: ["Hi everyone,", "Dear colleagues and friends,", "Hi guys,"], h: "Warm and neutral.", w: "“Hi everyone” or “Hi all” suits a mixed group better than “guys”." },
    { q: "Which closing matches “Dear Sir or Madam” in a formal British letter?", o: ["Yours faithfully,", "Yours sincerely,", "Cheers,"], h: "One is for a named person.", w: "UK: unknown name = faithfully; known name = sincerely. US: “Sincerely,” for both." },
    { q: "You close a friendly work email to Megan.", o: ["Best regards,", "Cordially yours,", "Receive my best greetings,"], h: "Think simple.", w: "“Best regards” or “Best” is perfect. “Cordialement” rarely translates as “cordially” in English." }
  ],
  reply: [
    { q: "Oliver writes: “I may struggle to get the figures across by Friday.” He probably means…", o: ["They won’t be ready on Friday.", "They will be ready if he works late.", "He has technical trouble with his email."], h: "British understatement.", w: "“I may struggle” is often a polite way to say “I won’t be able to”." },
    { q: "Megan writes: “Let’s circle back on Monday.” She wants to…", o: ["talk about it again on Monday", "reverse the decision on Monday", "start the project on Monday"], h: "Circle back = return.", w: "US business English: return to a topic later." },
    { q: "Choose the correct form.", o: ["I suggest moving the call to 3:30.", "I suggest you to move the call to 3:30.", "I suggest to move the call to 3:30."], h: "suggest + -ing", w: "suggest + -ing, or suggest (that) we move. Never “suggest you to”." },
    { q: "Choose the natural reminder.", o: ["Just a quick reminder that the figures are due tomorrow.", "I permit myself to remember you the figures.", "I come back to you for the figures that I wait."], h: "remind ≠ remember", w: "“Je me permets de vous rappeler” = “Just a quick reminder that…”" }
  ],
  video: [
    { q: "Jake’s dog is barking and his mic is open.", o: ["Jake, would you mind muting for a moment? Thanks!", "Jake, it is necessary to cut your micro.", "Jake, your dog must stop now, please."], h: "would you mind + -ing", w: "Name + softener + -ing + thanks. Short, friendly, effective." },
    { q: "Priya’s sound keeps cutting out.", o: ["You’re breaking up, Priya. Could you say that again?", "You’re breaking down, Priya. Could you repeat?", "You’re broken, Priya. Could you say again it?"], h: "One of these is for cars and machines.", w: "break up = the sound cuts. break down = stop working (a machine) or cry." },
    { q: "You want to record. What do you say first?", o: ["Is everyone OK with me recording this?", "I record, if nobody is against.", "The recording has started already, for information."], h: "Permission first.", w: "Ask, wait for a clear yes, then press record." },
    { q: "Two people start speaking at the same time.", o: ["Let’s go with Oliver first, then Jake.", "One by one, if it is possible for you!", "Please don’t speak both in the same time."], h: "Give an order by name.", w: "On video, names are your traffic lights." }
  ],
  face: [
    { q: "Megan walks in after a seven-hour flight. Your first question?", o: ["How was your flight?", "How has been your flight?", "Have you made a good travel?"], h: "The flight is finished.", w: "Finished event = past simple: How was…?" },
    { q: "Is it Oliver’s first visit? Ask him.", o: ["Have you been here before?", "Did you already come here before?", "Are you coming here already?"], h: "His whole life up to now.", w: "Experience up to now = present perfect." },
    { q: "You tell Megan “the room is on the first floor”. Where might she go?", o: ["To the rooms at street level", "One level up", "To the basement"], h: "How do Americans count floors?", w: "US first floor = street level. UK first floor = one level up." },
    { q: "Priya arrives in heavy rain. The classic British opening is…", o: ["Lovely weather we’re having!", "The weather makes very bad today.", "You are completely wet, it’s raining strong."], h: "Irony is a British sport.", w: "A light joke about the weather is a perfect British ice-breaker." }
  ],
  open: [
    { q: "Choose the best introduction of a colleague.", o: ["This is Priya, who looks after supply chain in Bristol.", "I present you Priya, she is responsible of supply chain.", "Here is Priya, which makes the supply chain in Bristol."], h: "This is… / I’d like to introduce…", w: "“I present you” is a direct translation. Use “This is” or “I’d like to introduce”." },
    { q: "You explain the next 45 minutes.", o: ["First, we’ll be looking at the figures.", "First, we look at the figures since ten minutes.", "Firstly, we will have looked the figures."], h: "Future + -ing sounds smooth.", w: "Future continuous gives a calm, organised tone to an agenda." },
    { q: "“Oliver sends his apologies” means…", o: ["Oliver can’t attend.", "Oliver made a mistake.", "Oliver is sorry to be late."], h: "It’s a British formula.", w: "UK meetings often begin with “apologies for absence”." }
  ],
  lead: [
    { q: "You tell the team about results from January until now.", o: ["Turnaround has improved since January.", "Turnaround improved since January.", "Turnaround improves since January."], h: "since + up to now", w: "since + present perfect." },
    { q: "Now you give one finished result.", o: ["In December, it fell to eleven days.", "In December, it has fallen to eleven days.", "In December, it was falling at eleven days."], h: "December is finished.", w: "Finished time = past simple. “Fall to” a number." },
    { q: "Choose the natural handover.", o: ["I’ll hand over to Priya, who’ll take us through supply.", "I give the word to Priya for the supply.", "I let the parole to Priya, she will speak us of supply."], h: "Not a literal translation of “donner la parole”.", w: "UK: hand over to. US: turn it over to." }
  ],
  argue: [
    { q: "In a British meeting, Priya says: “With respect, I’m not entirely convinced.” How strong is it?", o: ["Quite strong: she disagrees.", "Weak: she almost agrees.", "Neutral: she has no opinion."], h: "“With respect” often announces something.", w: "It’s polite and clear disagreement. Ask: “What would convince you?”" },
    { q: "Megan says the idea is “quite good”. For many Americans that means…", o: ["very good", "fairly good, nothing special", "surprisingly bad"], h: "US and UK differ here.", w: "US: quite = very. UK: quite good = fairly good. Listen to the tone!" },
    { q: "Complete: “… it takes ten minutes a day, it saves us three days.”", o: ["Although", "Despite", "However"], h: "Subject + verb follow.", w: "although + subject + verb · despite + noun or -ing · however = new sentence." },
    { q: "Choose the correct sentence.", o: ["If we ran a pilot, we would see results by February.", "If we would run a pilot, we would see results by February.", "If we ran a pilot, we see results by February."], h: "No “would” after if here.", w: "If + past simple, … would + verb." },
    { q: "Which answer keeps the discussion open?", o: ["I see your point. What would make it work for you?", "No, you’re wrong, it is not true.", "It’s like that, we have no choice."], h: "Acknowledge, then ask.", w: "A question turns an objection into a condition." }
  ],
  close: [
    { q: "Priya said: “I’ll send the dates.” In the minutes you write…", o: ["Priya said she would send the dates.", "Priya said she will sent the dates.", "Priya told she would send the dates."], h: "will → would · say / tell someone", w: "Reported speech: will → would. “Tell” needs a person: told us." },
    { q: "Which action is complete?", o: ["Oliver to check capacity by January 18.", "Someone will look at capacity soon.", "Capacity: to see with Oliver."], h: "Who + what + by when", w: "One owner, one verb, one date." },
    { q: "Formal minutes. Choose the correct line.", o: ["It was agreed that the pilot would start on January 25.", "It has been agree that the pilot starts the January 25.", "We was agreed for start the pilot on January 25."], h: "Passive + that", w: "It was agreed that + subject + would." }
  ]
};

/* ---------- Typed gaps: {s: sentence with ___, a: accepted answers, h, w} ---------- */
const GAPS = {
  dates: [
    { s: "The call is ___ Thursday, January 14, at 9 a.m. Eastern.", a: ["on"], h: "Day + date", w: "on + day or date" },
    { s: "Please send me your slides ___ noon on Friday. After that, it’s too late.", a: ["by", "before"], h: "Deadline", w: "by = at the latest" },
    { s: "I’m in the workshop ___ 4 p.m., so call me after that.", a: ["until", "till", "til"], h: "It continues up to that moment.", w: "until = up to that moment" },
    { s: "The pilot starts ___ two weeks.", a: ["in"], h: "Today + two weeks", w: "in two weeks = dans deux semaines" },
    { s: "We’ll answer ___ 48 hours of receiving your email. (not later)", a: ["within"], h: "Inside a period", w: "within = in less than" },
    { s: "The review lasts ___ 2:00 to 2:45.", a: ["from"], h: "Start → end", w: "from … to … (US also: from Monday through Friday)" }
  ],
  invite: [
    { s: "I’m writing ___ you to a short video call. (invite)", a: ["to invite"], h: "Purpose", w: "to + verb gives the reason" },
    { s: "I look forward to ___ with you. (speak)", a: ["speaking"], h: "Here “to” is a preposition.", w: "look forward to + -ing" },
    { s: "I’d appreciate it if you ___ send the report by Friday.", a: ["could", "would"], h: "Polite modal", w: "I’d appreciate it if you could…" },
    { s: "Could you tell me whether you ___ able to attend?", a: ["are", "will be", "'re", "'ll be"], h: "Indirect question: normal word order", w: "Could you tell me whether you are… (no inversion)" },
    { s: "Please let me know if you have any questions ___ the agenda.", a: ["about", "on", "regarding", "concerning"], h: "Topic", w: "questions about / regarding" },
    { s: "This call will allow us ___ on a plan. (agree)", a: ["to agree"], h: "allow someone …", w: "allow + person + to + verb" }
  ],
  reply: [
    { s: "I can join as long ___ we finish by four.", a: ["as"], h: "Condition", w: "as long as = à condition que" },
    { s: "If we ___ at 3:30 instead, would that suit you? (start)", a: ["started"], h: "Gentle suggestion: past form", w: "If we started…, would…? The past form sounds softer." },
    { s: "I’m afraid I won’t be able to ___ it on Thursday. (= attend)", a: ["make"], h: "A very common informal verb", w: "make it = be able to come" },
    { s: "Would you mind ___ me the link again? (send)", a: ["sending"], h: "mind + …", w: "would you mind + -ing" },
    { s: "We can keep 9 a.m. ___ Megan objects. (= except if)", a: ["unless"], h: "One word: if not", w: "unless = sauf si" }
  ],
  video: [
    { s: "Please ___ on mute while Jake is presenting. (s…)", a: ["stay", "remain"], h: "Verb + on mute", w: "stay on mute" },
    { s: "Would you mind ___ your camera on? (turn)", a: ["turning", "switching"], h: "mind + -ing", w: "would you mind turning…" },
    { s: "Megan, your video has ___. (freeze)", a: ["frozen"], h: "freeze · froze · …", w: "freeze – froze – frozen" },
    { s: "I ___ my screen now. Can you see the first slide? (share, happening now)", a: ["am sharing", "'m sharing", "’m sharing", "i'm sharing", "i am sharing"], h: "be + -ing", w: "Happening now = present continuous" }
  ],
  open: [
    { s: "Today we ___ at three points. (look, smooth future: will be + -ing)", a: ["will be looking", "'ll be looking", "’ll be looking", "we'll be looking"], h: "will be + -ing", w: "Future continuous for your programme" },
    { s: "I’d like ___ you to Priya Shah. (introduce)", a: ["to introduce"], h: "would like + …", w: "would like to + verb" },
    { s: "By 3:45, we will ___ on a plan. (agree, completed before that time)", a: ["have agreed"], h: "will have + past participle", w: "Future perfect: completed before a future moment" },
    { s: "This is Jake, ___ leads quality in Cincinnati.", a: ["who"], h: "A person", w: "who for people" }
  ],
  lead: [
    { s: "We ___ 120 repairs since January. (complete)", a: ["have completed", "'ve completed", "’ve completed", "we've completed"], h: "since → up to now", w: "Present perfect with since" },
    { s: "Last month, the average ___ from fourteen to eleven days. (fall)", a: ["fell"], h: "fall · … · fallen", w: "Finished month = past simple" },
    { s: "Each part ___ twice before it leaves the workshop. (check, passive)", a: ["is checked"], h: "be + past participle", w: "Passive: the process matters, not the person" },
    { s: "We ___ on this issue for six weeks, and we’re nearly there. (work)", a: ["have been working", "'ve been working", "’ve been working", "have worked", "'ve worked"], h: "Started before, still continuing", w: "Present perfect continuous: activity still in progress" }
  ],
  argue: [
    { s: "___ the cost, I think the pilot is worth it. (= in spite of)", a: ["despite"], h: "+ noun", w: "despite + noun" },
    { s: "If we had started in December, we ___ the results already. (see, third conditional)", a: ["would have seen", "'d have seen", "’d have seen", "could have seen"], h: "would have + past participle", w: "Past hypothesis: if + had done, would have done" },
    { s: "I’d support it, ___ that we review it in four weeks. (p…)", a: ["provided", "providing"], h: "Condition", w: "provided that = à condition que" },
    { s: "It’s a good idea. ___, we need to protect the schedule. (H…)", a: ["however"], h: "New sentence, then a comma", w: "However, + sentence" }
  ],
  control: [
    { s: "I’m going to have to ___ you there, Jake. (= interrupt)", a: ["stop"], h: "A short, direct verb", w: "I’m going to have to stop you there" },
    { s: "Let’s take that ___ and talk after the call. (one word)", a: ["offline"], h: "The opposite of online", w: "take it offline = discuss it outside the meeting" },
    { s: "We’re running out ___ time.", a: ["of"], h: "run out …", w: "run out of time" },
    { s: "Let’s ___ back on track. (g…)", a: ["get"], h: "get back …", w: "get back on track = revenir au sujet" }
  ],
  close: [
    { s: "It ___ agreed that the pilot would start in January.", a: ["was"], h: "Passive, past", w: "It was agreed that…" },
    { s: "Jake said he ___ share the checklist. (will → ?)", a: ["would"], h: "Reported speech", w: "will → would" },
    { s: "Oliver ___ us that capacity was fine. (tell)", a: ["told"], h: "tell + person", w: "told us / said that" },
    { s: "The dates are still ___ be confirmed.", a: ["to"], h: "TBC = …", w: "TBC = to be confirmed (US also: TBD, to be determined)" }
  ]
};

/* ---------- Drag into groups: buckets [id, title, subtitle], items [text, bucket, why] ---------- */
const SORTS = {
  dateflag: {
    title: "Whose English is it?", intro: "Drag each expression to the right side of the Atlantic.",
    buckets: [["us", "United States", "Month first"], ["uk", "United Kingdom", "Day first"], ["all", "Safe everywhere", "Nobody can misread it"]],
    items: [["1/14/2027", "us", "month / day / year"], ["14/01/2027", "uk", "day / month / year"], ["14 Jan 2027", "all", "The month is a word."], ["Monday through Friday", "us", "UK: Monday to Friday"], ["at the weekend", "uk", "US: on the weekend"], ["in a fortnight", "uk", "= in two weeks; rarely used in the US"], ["a quarter of three", "us", "= 2:45. UK: quarter to three"], ["2027-01-14", "all", "ISO format, frequent in engineering"], ["the 14th of January", "uk", "US: January 14th"], ["9 a.m. ET / 3 p.m. Paris", "all", "Two cities, zero doubt"]]
  },
  greet: {
    title: "Who are you writing to?", intro: "Drag each greeting to the person who should receive it.",
    buckets: [["known", "One person I know", "First name"], ["name", "Name known, first contact", "Title + family name"], ["unknown", "No name", "Role or department"], ["team", "A group", "Several people"]],
    items: [["Hi Megan,", "known", "Colleague, first name."], ["Dear Ms. Carter,", "name", "US style: Ms. with a full stop (“period”)."], ["Dear Mr Bennett,", "name", "UK style: no full stop."], ["Dear Customer Support Team,", "unknown", "You know the department, not the person."], ["Hi all,", "team", "Short and friendly."], ["Good morning, everyone,", "team", "A little more formal than “Hi all”."], ["Dear Sir or Madam,", "unknown", "Very formal; mostly UK today."], ["Hello Oliver,", "known", "A step more neutral than “Hi”."], ["To whom it may concern,", "unknown", "For letters of reference or official documents."], ["Dear colleagues,", "team", "Formal, for an internal group."], ["Dear Dr. Nguyen,", "name", "Use the professional title when there is one."]]
  },
  tone: {
    title: "Too blunt, just right, too soft?", intro: "Nine ways to bring Jake back to the agenda. Judge the tone of each one.",
    buckets: [["hard", "Too blunt", "It may hurt the relationship"], ["good", "Just right", "Kind and clear"], ["soft", "Too soft", "Jake won’t notice"]],
    items: [["Jake, stop. That’s not the subject.", "hard", "An order plus a judgement."], ["Great point, Jake. Let’s park it and come back to the pilot.", "good", "Acknowledge → redirect → next step."], ["Maybe, if it’s possible, we might perhaps think about moving on a little…", "soft", "Five softeners: the message disappears."], ["I’m conscious of the time, so let’s hear Priya on this.", "good", "Reason + next speaker."], ["You’re too long.", "hard", "Literal translation of “tu es trop long”."], ["Hmm… interesting… OK… so…", "soft", "No direction at all."], ["I’d like to bring us back to item two, if I may.", "good", "Formal and firm."], ["Nobody is interested in that.", "hard", "Criticises the person."], ["Let me jump in here, Jake, so we can get a decision today.", "good", "Very natural in the US."]]
  },
  format: {
    title: "Video, face-to-face, or both?", intro: "Where would you hear each sentence?",
    buckets: [["video", "Video call", ""], ["face", "Face-to-face", ""], ["both", "Both", ""]],
    items: [["You’re on mute.", "video", ""], ["Have a seat wherever you like.", "face", ""], ["Let’s get started.", "both", ""], ["I’ll drop the link in the chat.", "video", ""], ["Can I take your coat?", "face", ""], ["Shall we move on to item two?", "both", ""], ["Please pass the handouts around.", "face", ""], ["I think we’ve lost Oliver. Let’s give him a minute.", "video", ""], ["Could you speak up a little?", "both", "Useful with a bad line and in a big room."], ["Help yourselves to coffee.", "face", ""], ["I can see your hand is up, Priya.", "both", "A virtual hand or a real one!"]]
  },
  moves: {
    title: "What is this sentence doing?", intro: "Drag each sentence to its job in the argument.",
    buckets: [["claim", "Claim", "My position"], ["proof", "Evidence", "Why it’s true"], ["concede", "Concession", "I hear you"], ["offer", "Proposal", "Let’s do this"]],
    items: [["I’d argue that we need a daily review.", "claim", ""], ["Most of the delay is waiting time between two steps.", "proof", ""], ["I take your point about the workload.", "concede", ""], ["What if we tried it for four weeks?", "offer", ""], ["As far as I’m concerned, this is the safest option.", "claim", ""], ["The December figures show a clear improvement.", "proof", ""], ["Granted, it does add one meeting to the day.", "concede", ""], ["I’d suggest starting with one line only.", "offer", ""]]
  },
  atlantic: {
    title: "Flag sort", intro: "US word or UK word? They mean the same thing, in pairs.",
    buckets: [["us", "United States", ""], ["uk", "United Kingdom", ""]],
    items: [["elevator", "us", "UK: lift"], ["lift", "uk", "US: elevator"], ["parking lot", "us", "UK: car park"], ["car park", "uk", "US: parking lot"], ["calendar (my appointments)", "us", "UK: diary"], ["diary (my appointments)", "uk", "US: calendar"], ["program", "us", "UK: programme"], ["organise", "uk", "US: organize (UK accepts both)"], ["any other business", "uk", "US: any other items?"], ["cell phone", "us", "UK: mobile"], ["mobile", "uk", "US: cell phone"], ["vacation", "us", "UK: holiday"]]
  }
};

/* ---------- Put in order (listed here in the right order) ---------- */
const ORDERS = {
  email: {
    title: "Email jigsaw", intro: "The invitation fell into pieces. Drag the blocks into the right order (or use the arrows).",
    items: ["Subject: Invitation: turnaround review, Thursday, January 14", "Hi everyone,", "I hope you all had a great start to the year.", "I’m writing to invite you to a 45-minute call to review our repair turnaround.", "The call will take place on Thursday, January 14, at 9 a.m. ET (3 p.m. Paris).", "We’ll be covering three items: the figures, the pilot and the next steps.", "Could you please send me your December figures by Friday, January 8?", "If the time doesn’t work for you, let me know by Wednesday.", "I look forward to speaking with you all.", "Best regards,\nThomas"],
    why: "Subject → greeting → warm line → purpose → when → agenda → request + deadline → reply request → closing line → sign-off."
  },
  opening: {
    title: "The first two minutes", intro: "Put Thomas’s opening in a natural order.",
    items: ["Good morning, good afternoon, and thanks for joining.", "Can everyone hear me OK?", "Great. For those who don’t know me, I’m Thomas, and I’ll be running today’s call.", "Let me introduce Priya, who looks after supply chain in Bristol.", "We’re here to decide whether to run a four-week pilot.", "There are three items on the agenda.", "Please stay on mute when you’re not speaking.", "So, let’s start with the figures. Jake, over to you."],
    why: "Welcome → check sound → yourself → others → purpose → agenda → ground rules → first item."
  },
  ladder: {
    title: "The diplomacy ladder", intro: "Jake has been talking for six minutes. Order your interventions from the softest (top) to the firmest (bottom).",
    items: ["(You smile, nod and raise one hand.)", "That’s really useful, Jake. What’s the headline for us?", "Jake, let me jump in, because I’m conscious of the time.", "Jake, I’m going to have to stop you there. Priya, your view?", "We’re closing this item now. Jake, please send the details by email."],
    why: "Signal → question → reason → interruption by name → decision. Climb one step at a time."
  },
  disagree: {
    title: "The disagreement ladder", intro: "From the softest disagreement (top) to the strongest (bottom).",
    items: ["I wonder whether that’s the whole picture.", "I’m not sure I’d go along with that.", "I see it differently.", "I’m afraid I disagree.", "I’m strongly against that."],
    why: "The softer the form, the more you need to listen for it. “I’m not sure” often means “no”."
  }
};

/* ---------- Word tiles ---------- */
const SCRAMBLES = {
  invite: [["I’d appreciate it if you could send me the report by Friday.", "Je vous serais reconnaissant de m’envoyer le rapport d’ici vendredi."], ["We look forward to hearing from you.", "Dans l’attente de votre réponse."], ["Could you let me know whether you’re able to attend?", "Pourriez-vous me dire si vous pouvez participer ?"], ["I suggest moving the call to the following week.", "Je propose de déplacer l’appel à la semaine suivante."]],
  handover: [["I’ll hand over to Priya who’ll take us through the supply side.", "Je passe la parole à Priya, qui va nous présenter la partie approvisionnement."], ["Before we move on does anyone have a question?", "Avant de poursuivre, quelqu’un a-t-il une question ?"], ["Let me bring you up to speed on what has happened since December.", "Je vous mets au courant de ce qui s’est passé depuis décembre."], ["Oliver we haven’t heard from you yet on this point.", "Oliver, nous ne vous avons pas encore entendu sur ce point."]],
  control: [["I’m conscious of the time so let’s get back to the main question.", "Le temps passe, revenons donc à la question principale."], ["Could you two take that offline after the call?", "Pourriez-vous en parler tous les deux après l’appel ?"], ["Let’s put that in the parking lot and come back to it later.", "Mettons cela de côté et revenons-y plus tard."], ["I’m going to have to stop you there because time is short.", "Je vais devoir vous arrêter là, car le temps est compté."]]
};

/* ---------- Memory: [card A, card B] ---------- */
const MEMORIES = {
  jargon: {
    title: "Jargon memory", intro: "Find the pairs: office expression ↔ plain English.",
    pairs: [["touch base", "have a quick chat"], ["circle back", "return to it later"], ["take it offline", "discuss it outside the meeting"], ["a ballpark figure", "a rough estimate"], ["a hard stop", "a time I must leave"], ["EOD", "by the end of the day"], ["on the same page", "in agreement"], ["pencil it in", "book it, not 100% sure yet"], ["a heads-up", "an early warning"], ["the ball is in your court", "it’s your turn to act"], ["play it by ear", "decide as we go"], ["get the ball rolling", "get things started"]]
  },
  atlantic: {
    title: "Transatlantic twins", intro: "Find the pairs: US expression ↔ UK expression.",
    pairs: [["move the meeting up", "bring the meeting forward"], ["turn it over to Jake", "hand over to Jake"], ["Let’s get started.", "Shall we make a start?"], ["Monday through Friday", "Monday to Friday"], ["meeting notes", "minutes"], ["restroom", "toilets"], ["in two weeks", "in a fortnight"], ["elevator", "lift"], ["run the meeting", "chair the meeting"], ["Let’s wrap up.", "Let’s leave it there."]]
  }
};

/* ---------- Rush: [situation, right answer, wrong, wrong, why] ---------- */
const RUSHES = {
  clock: {
    title: "Beat the clock", secs: 20, intro: "Dates and time zones, 20 seconds each. Check who is speaking: US or UK?",
    items: [
      ["Priya (UK) writes: “Let’s meet on 05/02.”", "February 5", "May 2", "February 2", "UK = day first."],
      ["Jake (US) writes: “Due 4/7.”", "April 7", "July 4", "April 4", "US = month first."],
      ["January: Megan says “9 a.m. Eastern”. In Paris it is…", "3 p.m.", "2 p.m.", "4 p.m.", "Paris = Eastern + 6 hours in January."],
      ["January: Oliver says “2 p.m. UK time”. In Paris it is…", "3 p.m.", "1 p.m.", "2 p.m.", "Paris = UK + 1 hour, all year round."],
      ["Megan: “By noon Eastern on Friday” (January). Your deadline in Paris?", "6 p.m. Friday", "6 a.m. Friday", "noon Friday", "12 + 6 = 18:00."],
      ["Oliver: “Shall we say half three?”", "3:30", "2:30", "3:00", "half three = half past three"],
      ["Jake: “It’s a quarter of ten.”", "9:45", "10:15", "10:25", "US: quarter of = quarter to"],
      ["It’s at 3. Megan: “Can we move it up an hour?”", "2 o’clock", "4 o’clock", "3:30", "US: up = earlier"],
      ["It’s at 3. Priya: “Can we put it back an hour?”", "4 o’clock", "2 o’clock", "2:30", "UK: put back = later"],
      ["March 16, 2027: Megan says “9 a.m. Eastern”. In Paris it is…", "2 p.m.", "3 p.m.", "4 p.m.", "The US changes its clocks on March 14, Europe on March 28. The gap is 5 hours for two weeks!"],
      ["Priya, on Monday: “The report is due in a fortnight.”", "in two weeks", "in four days", "in one month", "a fortnight = 14 nights"],
      ["Megan (Ohio) wants it “by EOD Friday”, January. In Paris that is about…", "11 p.m. Friday", "5 p.m. Friday", "11 a.m. Friday", "5 p.m. + 6 h = 11 p.m."]
    ]
  },
  mute: {
    title: "Mute button mayhem", secs: 15, intro: "Everything goes wrong at once! Choose the best reaction: 15 seconds each.",
    items: [
      ["Megan’s lips are moving. No sound.", "Megan, you’re on mute.", "Megan, you are mute.", "Megan, open your micro.", "on mute = microphone off. “You are mute” means you cannot speak at all!"],
      ["Oliver’s picture hasn’t moved for twenty seconds.", "Oliver, I think you’ve frozen.", "Oliver, you are blocked.", "Oliver, you’re cold.", "freeze – froze – frozen"],
      ["You want to show the graph.", "Let me share my screen.", "I put you my screen.", "I partage the screen.", "share my screen"],
      ["Someone is typing very loudly.", "Could everyone mute, please? I can hear some typing.", "Who is making this noise?", "Stop to type, please.", "Speak to everyone: nobody loses face."],
      ["Jake’s voice arrives in pieces.", "Jake, you’re breaking up.", "Jake, you’re cutting.", "Jake, you’re breaking down.", "break up = poor line"],
      ["Priya has put her virtual hand up.", "Go ahead, Priya.", "Take the word, Priya.", "I listen you, Priya.", "Go ahead = allez-y"],
      ["Claire joins ten minutes late.", "Hi Claire, we’re on item two.", "Claire, you are in late.", "Welcome Claire, we wait you since ten minutes.", "One friendly line, then continue."],
      ["Jake has to leave the call early.", "No problem, Jake. We’ll send you the notes.", "Jake, you can leave us.", "OK Jake, you disappear.", "Reassure and continue."],
      ["There’s a question in the chat.", "There’s a question from Oliver in the chat.", "Oliver has made a chat.", "I read in the tchat a question.", "in the chat (no t!)"],
      ["Your own connection dropped. You’re back.", "Sorry about that, I lost my connection. Where were we?", "Excuse me, I was cut. Where are we?", "I’m come back. Where did we were?", "Where were we? = Où en étions-nous ?"]
    ]
  },
  brit: {
    title: "The Brit decoder", secs: 25, intro: "What British colleagues often mean. It’s a tendency, not a law, but it’s very useful.",
    items: [
      ["“That’s an interesting idea.” (flat voice)", "I have doubts.", "I love it.", "Please start tomorrow.", "A flat “interesting” is often a polite doubt."],
      ["“I’m sure it’s my fault, but I didn’t follow the figures.”", "Your explanation wasn’t clear.", "I apologize: I was sleeping.", "The figures are excellent.", "Politeness protects your feelings."],
      ["“Perhaps you might like to look at it again.”", "Please correct it.", "Look again for pleasure.", "It’s optional.", "“You might like to” can be a real request."],
      ["“It’s not bad at all.”", "It’s good.", "It’s terrible.", "It’s average.", "Understatement: a compliment."],
      ["“We have a slight problem.”", "There may be a serious problem.", "It’s nothing.", "Someone is too thin.", "“Slight” and “a bit” can hide something big."],
      ["“I’ll bear it in mind.”", "Maybe, but don’t count on it.", "I promise I’ll do it.", "I’ll write it in the minutes.", "Friendly, with no commitment."],
      ["“With the greatest respect…”", "I strongly disagree.", "I admire you enormously.", "I agree completely.", "The more respect, the more disagreement."],
      ["“Could we table that?” (in the UK)", "Let’s discuss it now.", "Let’s postpone it.", "Let’s write a table.", "UK: table = put on the agenda. US: table = postpone. Exact opposites!"]
    ]
  },
  french: {
    title: "French trap", secs: 20, intro: "You’re thinking in French. Choose the English a native speaker would say.",
    items: [
      ["animer une réunion", "run a meeting", "animate a meeting", "entertain a meeting", "run, lead or chair"],
      ["assister à la réunion", "attend the meeting", "assist to the meeting", "attend to the meeting", "attend + no preposition"],
      ["l’ordre du jour", "the agenda", "the order of the day", "the planning", "agenda (fr) = calendar / diary"],
      ["On est d’accord.", "We agree.", "We are agree.", "We are OK with.", "agree is a verb"],
      ["le compte rendu", "the minutes", "the account", "the resume", "minutes or meeting notes"],
      ["passer la parole à Priya", "hand over to Priya", "give the word to Priya", "pass the speech to Priya", "hand over / turn it over to"],
      ["actuellement", "currently", "actually", "nowaday", "actually = en fait"],
      ["éventuellement", "possibly", "eventually", "finally", "eventually = finalement"],
      ["Je vous rappelle que…", "Let me remind you that…", "I remember you that…", "I recall you that…", "remind someone = rappeler à quelqu’un"],
      ["un délai de deux semaines", "a two-week turnaround", "a delay of two weeks", "a two-weeks delay", "delay = retard; adjective + no s"],
      ["On fait un point demain.", "Let’s catch up tomorrow.", "Let’s make a point tomorrow.", "We do a dot tomorrow.", "make a point = avancer un argument"],
      ["Je suis disponible jeudi.", "I’m available on Thursday.", "I’m disposable on Thursday.", "I’m at disposal Thursday.", "disposable = jetable!"]
    ]
  }
};

/* ---------- Email doctor: plain strings are healthy; arrays are [wrong, right, why] ---------- */
const HUNTS = {
  email: {
    title: "Email doctor", intro: "This draft has ten problems. Click on each one to cure it. Careful: healthy text costs you a point!",
    parts: [["Dear Mrs. Megan,", "Hi Megan,", "Title + family name, or first name alone."], "\n\n", "I hope you’re well.", "\n\n", ["I permit myself to write you", "I’m writing to you", "“Je me permets de” disappears in English."], " ", ["for inviting you", "to invite you", "Purpose = to + verb."], " to our review.", "\n\n", "The call will take place ", ["the Thursday 14 January", "on Thursday, January 14,", "on + day. For an American reader: month first."], " at 9 a.m. ", ["(French hour)", "ET (3 p.m. Paris time)", "Say the city or the time zone."], ". ", ["We will discuss about", "We will discuss", "discuss + object, no “about”."], " the pilot.", "\n\n", "Could you please ", ["send me your informations", "send me your information", "Information has no plural."], " ", ["until Friday?", "by Friday?", "Deadline = by."], "\n\n", "I look forward to ", ["speak with you.", "speaking with you.", "look forward to + -ing."], "\n\n", ["Cordially,", "Best regards,", "“Cordially” is very rare today."], "\n", "Thomas"]
  }
};

/* ---------- Word bank: drag words into [[gaps]] ---------- */
const BANKS = {
  videorules: {
    title: "Set the rules of the call", intro: "Drag the words into the script. Two extra words stay in the bank.",
    text: "Before we [[start]], a few quick points. Could I ask everyone to stay on [[mute]] when you’re not speaking? If you’d like to say something, please use the raise-[[hand]] button, or [[drop]] your question in the chat. Is everyone [[happy]] for me to record the call? I’ll [[share]] my screen in a moment. And if you lose your [[connection]], don’t worry: just [[rejoin]] with the same link.",
    extra: ["micro", "assist"]
  },
  figures: {
    title: "Present the figures", intro: "Drag the words into Thomas’s update. Pay attention to the tenses.",
    text: "Let me bring you up to [[speed]]. Since October, we [[have reduced]] our average turnaround. In October, it [[was]] fourteen days; in December, it [[fell]] to eleven. We [[have been testing]] a shorter checklist for six weeks, and the first results [[look]] promising. What this [[means]] in practice is that most of the delay now comes from waiting time.",
    extra: ["are falling", "has fell"]
  },
  minutes: {
    title: "Write the minutes", intro: "Drag the words into the formal minutes.",
    text: "Oliver [[sent]] his apologies. Jake [[reported]] that the checklist was ready. It was [[agreed]] that a four-week pilot [[would]] start on January 25. Priya [[said]] she would confirm the delivery dates by January 20. The training plan is still to be [[confirmed]]. The next meeting will be [[held]] on February 22.",
    extra: ["told", "animated"]
  }
};

/* ---------- Cloze with menus: [[right|wrong|wrong]] ---------- */
const CLOZES = {
  formal: {
    title: "Formal invitation to a British auditor", intro: "Choose the best option each time. The reader is Ms Helen Brooks. You’ve never met.",
    text: "[[Dear Ms Brooks,|Hi Helen!|Dear Mrs. Helen,]]\n\nMy name is Thomas Beccardi and I [[am|was|do]] an engineer on the French team. I’m writing [[to invite|for invite|inviting]] you to an on-site review [[on Tuesday, 9 March 2027|the Tuesday 9 March 2027|on 3/9/27]].\n\nThe aim of the visit is [[to review|reviewing|for review]] our repair process and [[to agree|agreeing to|that we agree]] the next steps. We [[will be starting|start since|have started]] at 9.00 and expect to finish [[by|until|since]] 12.30.\n\nI would be grateful if you [[could|can|will]] let me have your list of participants [[by|until|for before]] 26 February. Please do not hesitate to contact me [[should you have|would you have|if you will have]] any questions.\n\n[[Yours sincerely,|Yours faithfully,|See you,]]\nThomas Beccardi"
  },
  polite: {
    title: "Propose a new time", intro: "Priya can’t make 2 p.m. Choose the most natural options.",
    text: "Hi Priya,\n\nThanks for [[letting me know|let me know|having me know]]. [[That’s no problem at all.|It’s not grave.|That makes nothing.]]\n\nHow about [[pushing the call back|to push the call back|push back the call]] half an hour? That [[would be|will being|is been]] 2.30 your time and 9.30 [[for Megan and Jake|at Megan and Jake|by Megan and Jake]]. [[If that suits you|If that you suits|If it would suits you]], I’ll update the invitation this afternoon.\n\nI suggest [[keeping|to keep|you keep to]] the same agenda.\n\nBest regards,\nThomas"
  }
};

/* ---------- The colour-coded model invitation (US/UK · people · format) ---------- */
const EMAIL = {
  blocks: [
    { id: "subject", label: "Subject line", job: "What + when. It must work alone in a full inbox.",
      us: "Invitation: Repair turnaround review, [t|Thursday, January 14], 9 a.m. ET", uk: "Invitation: Repair turnaround review, [t|Thursday 14 January], 2 pm UK time",
      alts: ["Action needed: figures for our January 14 call", "Save the date: on-site workshop, March 9", "New time: turnaround review moved to 9:30 a.m. ET"] },
    { id: "greeting", label: "Greeting", job: "Match the relationship. After the comma, start a new line with a capital letter.",
      us: { team: "Hi everyone,", name: "Dear Ms. Brooks,", unknown: "Dear Quality Team,", friend: "Hi Megan," }, uk: { team: "Hi all,", name: "Dear Ms Brooks,", unknown: "Dear Quality Team,", friend: "Hi Priya," },
      alts: ["Good morning, everyone,", "Hello Oliver,", "Dear Sir or Madam, (very formal)"] },
    { id: "warm", label: "Warm line", job: "One short human sentence. Skip it when the message is urgent.",
      us: { team: "I hope you all had a great start to the year.", name: "Thank you for your interest in our repair process.", unknown: "I’m an engineer on the repair side here in France.", friend: "I hope you had a great weekend." }, uk: { team: "I hope you all had a good break.", name: "Thank you for your interest in our repair process.", unknown: "I’m an engineer on the repair side here in France.", friend: "I hope you had a lovely weekend." },
      alts: ["I hope all is well in Cincinnati.", "Thanks again for your help last week.", "It was great to meet you in October."] },
    { id: "purpose", label: "Why you’re writing", job: "The most important sentence. Purpose = to + verb.",
      us: "[c|I’m writing to] [v|invite] you [t|to] {format} [v|to go over] our repair turnaround and [v|decide] on a four-week pilot.", uk: "[c|I’m writing to] [v|invite] you [t|to] {format} [v|to review] our repair turnaround and [v|agree] a four-week pilot.",
      alts: ["I’d like to set up a call to go over…", "The aim of this meeting is to…", "I’m getting in touch about…"] },
    { id: "when", label: "Date, time, place", job: "Day + date with the month in words + time zone for every city.",
      us: { video: "The call [v|will take place] [t|on Thursday, January 14, 2027], [t|at 9:00 a.m. ET (2:00 p.m. UK, 3:00 p.m. Paris)]. The link is below.", face: "We [v|’ll meet] [t|on Tuesday, March 9, 2027], [t|from 9:00 a.m. to 12:30 p.m.], at our site in France. Please allow ten minutes for reception." }, uk: { video: "The call [v|will take place] [t|on Thursday 14 January 2027] [t|at 2.00 pm UK time (9.00 am ET, 3.00 pm Paris)]. The link is below.", face: "We [v|’ll meet] [t|on Tuesday 9 March 2027], [t|from 9.00 am to 12.30 pm], at our site in France. Please allow ten minutes for reception." },
      alts: ["It should last about 45 minutes.", "Coffee will be served from 8:45.", "I’ve attached a map and a visitor form."] },
    { id: "agenda", label: "Agenda", job: "Three clear points. Use nouns, or verbs, but don’t mix them.",
      us: "[c|We’ll be covering] three items: (1) the December figures, (2) the pilot, (3) next steps.", uk: "[c|We’ll be covering] three points: (1) the December figures, (2) the pilot, (3) next steps.",
      alts: ["Please find the agenda attached.", "If you’d like to add an item, just let me know.", "Item two will need a decision."] },
    { id: "request", label: "Documents + deadline", job: "Polite modal + verb + by + date + time zone.",
      us: "[c|To help us make the most of our time], [m|could you please] [v|send] me your December figures [t|by close of business (ET) on Friday, January 8]?", uk: "[c|To help us make the most of our time], [m|would you mind] [v|sending] me your December figures [t|by close of business on Friday 8 January]?",
      altsFace: true, alts: ["I’d appreciate it if you could bring…", "Please come prepared to discuss…", "One page is plenty."] },
    { id: "rsvp", label: "Reply request", job: "Say how and by when people should answer.",
      us: "Please [v|let me know] [t|by Wednesday, January 6] [c|if] you can’t make it.", uk: "Please [v|let me know] [t|by Wednesday 6 January] [c|whether] you’re able to attend.",
      alts: ["Please accept or decline the calendar invitation.", "If the time is difficult, feel free to suggest another one."] },
    { id: "closing", label: "Closing line", job: "Look to the future. look forward to + -ing.",
      us: "[k|Looking forward to] [v|speaking] with you.", uk: "I [k|look forward to] [v|speaking] to you.",
      alts: ["Thanks in advance for your help.", "See you on the 14th!", "Feel free to reach out with any questions."] },
    { id: "signoff", label: "Sign-off", job: "Short and simple. Name, role, team.",
      us: { team: "Best,\nThomas Beccardi", name: "Sincerely,\nThomas Beccardi", unknown: "Best regards,\nThomas Beccardi", friend: "Thanks,\nThomas" }, uk: { team: "Kind regards,\nThomas Beccardi", name: "Yours sincerely,\nThomas Beccardi", unknown: "Kind regards,\nThomas Beccardi", friend: "Many thanks,\nThomas" },
      alts: ["Best regards, (both)", "Cheers, (UK, friendly)", "Thanks so much, (US, friendly)"] }
  ],
  faceRequest: { us: "[c|To help us prepare], [m|could you please] [v|send] me your list of visitors [t|by Friday, February 26]?", uk: "[c|To help us prepare], [m|would you mind] [v|sending] me your list of visitors [t|by Friday 26 February]?" },
  faceRsvp: { us: "Please [v|let me know] [t|by Friday, February 19] [c|if] you can’t make it.", uk: "Please [v|let me know] [t|by Friday 19 February] [c|whether] you’re able to attend." },
  faceSubject: { us: "Invitation: On-site workshop, [t|Tuesday, March 9], 9 a.m.", uk: "Invitation: On-site workshop, [t|Tuesday 9 March], 9 am" },
  faceWhat: "a half-day workshop", videoWhat: "a 45-minute video call"
};

/* ---------- Writing studio: scenario, checks, two model levels ---------- */
const WRITES = {
  invite: [
    { id: "team", title: "The team you know", who: "Megan, Jake, Priya, Oliver, Claire", task: "Invite your five colleagues to a 45-minute video call on Thursday, January 14, 2027, at 9 a.m. ET. Give three agenda items. Ask for the December figures by Friday, January 8.",
      checks: ["greet", "purpose", "date", "zone", "request", "deadline", "close"],
      b2: "Subject: Invitation: Turnaround review, Thursday, January 14, 9 a.m. ET\n\nHi everyone,\n\nI hope you all had a great start to the year.\n\n[c|I’m writing to] [v|invite] you [t|to] a 45-minute video call about our repair turnaround. The call [v|will take place] [t|on Thursday, January 14, at 9 a.m. ET] (2 p.m. UK, 3 p.m. Paris).\n\nWe [v|will look at] three points:\n1. The December figures\n2. A four-week pilot\n3. Next steps\n\n[m|Could you please] [v|send] me your December figures [t|by Friday, January 8]? [m|Please] [v|let me know] if you can’t make it.\n\nI [k|look forward to] [v|speaking] with you.\n\nBest regards,\nThomas",
      c1: "Subject: Decision needed: Turnaround pilot, Thursday, January 14, 9 a.m. ET\n\nHi all,\n\nI hope the year has got off to a good start on your side of the world.\n\n[c|Following on from] our December results, [m|I’d like to] [v|set up] a 45-minute video call [v|to decide] whether we should run a four-week pilot. [m|I’d suggest] [t|Thursday, January 14, at 9 a.m. ET] (2 p.m. UK, 3 p.m. Paris).\n\n[c|We’ll be covering:]\n1. What the December figures tell us\n2. The pilot: benefits, workload, risks\n3. Decision, owners and dates\n\n[c|So that we can spend our time on the decision rather than the data], [m|I’d appreciate it if you could] [v|share] your figures [t|by close of business (ET) on Friday, January 8]. One page is plenty.\n\n[c|Should the time be difficult], [m|feel free to] [v|suggest] an alternative [t|by Wednesday].\n\n[k|Looking forward to] [v|hearing] your views.\n\nBest regards,\nThomas" },
    { id: "formal", title: "A name, no relationship yet", who: "Ms Helen Brooks, auditor, London", task: "Invite Ms Brooks to a half-day on-site review on Tuesday 9 March 2027, from 9.00 am to 12.30 pm. Ask for her list of participants by 26 February. She is British: choose British dates and a British sign-off.",
      checks: ["greetF", "purpose", "date", "request", "deadline", "closeF"],
      b2: "Subject: Invitation: On-site review, Tuesday 9 March 2027\n\nDear Ms Brooks,\n\nMy name is Thomas Beccardi and I am an engineer on the French team.\n\n[c|I am writing to] [v|invite] you [t|to] an on-site review of our repair process. The visit [v|will take place] [t|on Tuesday 9 March 2027, from 9.00 am to 12.30 pm].\n\n[m|Could you please] [v|send] me your list of participants [t|by Friday 26 February]? We need it for the visitor badges.\n\nI [k|look forward to] [v|meeting] you.\n\nYours sincerely,\nThomas Beccardi",
      c1: "Subject: Invitation to an on-site process review: Tuesday 9 March 2027\n\nDear Ms Brooks,\n\n[c|I am contacting you on behalf of] the French engineering team. [c|In preparation for] your audit, [m|we would be delighted to] [v|welcome] you to our site for a half-day review [t|on Tuesday 9 March 2027, from 9.00 am to 12.30 pm].\n\n[c|The aim of the visit is twofold:] to walk you through our repair process and to agree the scope of the next stage.\n\n[m|I would be grateful if you could] [v|let me have] the names of your participants [t|by Friday 26 February], [c|so that] we can arrange visitor access. A site map and safety guidelines are attached.\n\n[c|Should you have] any questions beforehand, [m|please do not hesitate to] [v|contact] me.\n\nYours sincerely,\nThomas Beccardi" },
    { id: "unknown", title: "No name at all", who: "The quality department of a US supplier", task: "You need someone from the supplier’s quality department on a 30-minute call on Wednesday, January 20, 2027, at 10 a.m. ET. Explain why. Ask them to forward your email to the right person and to send their latest inspection report by Monday, January 18.",
      checks: ["greetU", "purpose", "date", "zone", "request", "deadline", "close"],
      b2: "Subject: Request for a 30-minute call, Wednesday, January 20\n\nDear Quality Team,\n\nI’m an engineer on the repair side in France, and we use your parts every day.\n\n[c|I’m writing to] [v|ask] for a short call [c|because] we [v|have noticed] a difference in two recent deliveries. [m|Would] someone from your team [v|be] available [t|on Wednesday, January 20, at 10 a.m. ET]?\n\n[m|Could you please] [v|forward] this email to the right person and [v|send] us your latest inspection report [t|by Monday, January 18]?\n\nThank you for your help.\n\nBest regards,\nThomas Beccardi",
      c1: "Subject: Two recent deliveries: request for a 30-minute call on January 20\n\nDear Quality Team,\n\nI’m an engineer on the repair side in France. [c|I’m getting in touch because] we [v|’ve noticed] a slight variation in two recent deliveries, and [m|I’d welcome the chance to] [v|compare] our readings with yours.\n\n[m|Would it be possible to] [v|arrange] a 30-minute call with the person in charge of final inspection? [m|I’d suggest] [t|Wednesday, January 20, at 10 a.m. ET (4 p.m. in France)], [c|although] I can be flexible.\n\n[c|If you’re not the right contact], [m|I’d be grateful if you could] [v|pass] this [v|on]. [c|Ahead of the call], [m|it would be extremely helpful to] [v|receive] your latest inspection report, ideally [t|by Monday, January 18].\n\nMany thanks in advance for your help.\n\nBest regards,\nThomas Beccardi" },
    { id: "director", title: "The very busy American", who: "David Cole, Vice President, Ohio. He reads emails on his phone.", task: "Ask David for 20 minutes on Friday, January 29, 2027, at 8:30 a.m. ET. He must approve the next step after the pilot starts. Maximum 70 words: be brief, clear and friendly.",
      checks: ["greet", "purpose", "date", "zone", "short", "close"],
      b2: "Subject: 20 minutes on January 29? Turnaround pilot\n\nHi David,\n\n[m|Could we] [v|talk] for 20 minutes [t|on Friday, January 29, at 8:30 a.m. ET]? We [v|started] our turnaround pilot [t|on Monday], and we [v|need] your approval for the next step.\n\nI [v|’ll send] you one page [t|by Thursday].\n\nThanks,\nThomas",
      c1: "Subject: Your approval: turnaround pilot (20 min, January 29)\n\nHi David,\n\nOur four-week pilot [v|is now under way], and one decision [v|needs] your approval. [m|Would] 20 minutes [t|on Friday, January 29, at 8:30 a.m. ET] [v|work] for you?\n\nYou[v|’ll have] a one-page summary [t|by Thursday noon ET], [c|so] we can go straight to the decision.\n\n[c|If mornings are tight], just name a time.\n\nThanks,\nThomas" }
  ],
  followup: [
    { id: "follow", title: "The follow-up email", who: "Everyone who attended", task: "Write to the team one hour after the meeting. Thank them, confirm the decision (a four-week pilot from January 25), list three actions with an owner and a date, and confirm the next meeting: Monday, February 22.",
      checks: ["greet", "thanks", "decision", "deadline", "date", "close"],
      b2: "Subject: Pilot approved: actions and dates\n\nHi everyone,\n\nThanks for a very productive meeting. [c|As agreed], we [v|will start] a four-week pilot [t|on Monday, January 25].\n\nActions:\n• Jake [v|will share] the checklist [t|by Friday, January 15].\n• Oliver [v|will check] capacity [t|by Monday, January 18].\n• Priya [v|will confirm] the delivery dates [t|by Wednesday, January 20].\n\nOur next meeting [v|is] [t|on Monday, February 22]. [m|Please] [v|let me know] if I’ve missed anything.\n\nBest regards,\nThomas",
      c1: "Subject: Turnaround pilot: decision, owners and dates\n\nHi all,\n\nThank you for your time and for such an open discussion today. [c|To confirm], it [v|was agreed] that we [v|would run] a four-week pilot [t|from Monday, January 25], [c|on the understanding that] we [v|review] the results together before taking it any further.\n\n[c|In the meantime:]\n• Jake [v|is sharing] the revised checklist [t|by Friday, January 15].\n• Oliver [v|is checking] capacity in Bristol [t|by Monday, January 18].\n• Priya [v|is confirming] the delivery dates [t|by Wednesday, January 20].\n\nThe training plan [v|has yet to be finalized]; Claire and I [v|will come back to you] on that [t|next week].\n\nWe[v|’ll regroup] [t|on Monday, February 22]. [c|If anything here doesn’t reflect what we agreed], [m|do] [v|shout].\n\nBest regards,\nThomas" }
  ]
};

/* ---------- Inbox: the team answers ---------- */
const INBOX = [
  { from: "megan", subj: "Re: Invitation: Turnaround review", time: "9:12 a.m. ET",
    body: "Hi Thomas,\n\nThanks for setting this up. Count me in! Quick question: are we making a decision on the 14th, or is this just a discussion? Also, I have a hard stop at 9:40, so I’ll need to drop off a little early.\n\nBest,\nMegan",
    q: { q: "What does Megan need from you?", o: ["A clear answer about the decision, and that item early in the agenda", "A new time, because she can’t come", "A longer meeting, so that she can stop and think"], h: "What happens at 9:40?", w: "A hard stop = she really must leave. Put the decision before 9:40." },
    task: "Confirm that you need a decision, and move it to the first 30 minutes.",
    b2: "Hi Megan,\n\nThanks for your reply. Yes, we [v|need] a decision on the 14th. I[v|’ll put] the pilot second on the agenda, [c|so] we [v|can decide] [t|before 9:40].\n\nSpeak to you Thursday,\nThomas",
    c1: "Hi Megan,\n\nGood question. [c|The short answer is yes]: [m|I’d like us to] [v|leave] the call with a decision. [c|Since] you have a hard stop, I[v|’ve moved] the pilot up the agenda, [c|so] we[v|’ll have settled] it [t|by 9:30].\n\nLooking forward to it,\nThomas" },
  { from: "priya", subj: "Re: Invitation: Turnaround review", time: "15:04 UK time",
    body: "Dear Thomas,\n\nThank you very much for the invitation. I’m afraid I have a clash at two on the 14th. Would it be at all possible to push the call back by half an hour? Please don’t worry if it’s a nuisance.\n\nKind regards,\nPriya",
    q: { q: "What new time is Priya proposing?", o: ["2.30 pm UK, 9:30 a.m. ET, 3:30 p.m. Paris", "1.30 pm UK, 8:30 a.m. ET, 2:30 p.m. Paris", "2.30 pm UK, 8:30 a.m. ET, 3:30 p.m. Paris"], h: "push back = later", w: "Half an hour later everywhere. But remember Megan’s hard stop at 9:40!" },
    task: "Megan leaves at 9:40, so 9:30 ET is difficult. Thank Priya and propose another solution.",
    b2: "Hi Priya,\n\nThanks for letting me know. [m|Unfortunately], Megan [v|has to leave] [t|at 2.40 your time], [c|so] 2.30 is difficult. [c|How about] 1.30 UK time? [c|If that doesn’t work], [m|could] a colleague [v|join] for you?\n\nBest regards,\nThomas",
    c1: "Hi Priya,\n\nThank you for letting me know; it’s no trouble at all. [c|The only difficulty is that] Megan [v|has] a hard stop [t|at 2.40 your time]. [m|Would] 1.30 UK time [v|suit] you instead? [c|Failing that], [m|I’d be very happy to] [v|start] with the figures and [v|bring] you in [t|at 2.30] for the decision, [c|provided that] works for you.\n\nKind regards,\nThomas" },
  { from: "jake", subj: "RE: RE: Invitation", time: "8:47 a.m. ET",
    body: "Hey Thomas!\n\nSounds awesome. Two quick things: is that 9 your time or mine? And when you say figures, do you want just December or the whole quarter? I can pull together a ballpark by EOD Friday, no problem.\n\nJake",
    q: { q: "What will Jake send on Friday evening, Ohio time?", o: ["Approximate figures", "Exact, final figures", "Photos of a sports stadium"], h: "ballpark", w: "a ballpark (figure) = a rough estimate. If you need exact numbers, say so now." },
    task: "Answer both questions. Say whether a ballpark is enough.",
    b2: "Hi Jake,\n\nIt[v|’s] 9 a.m. [k|your time]. I only [v|need] December, but [m|could you] [v|send] me the exact figures, please? Friday [t|by the end of your day] [v|is] perfect.\n\nThanks!\nThomas",
    c1: "Hi Jake,\n\n[m|Sorry, I should have been clearer.] It’s 9 a.m. [k|your time], and December [v|is] all I need. [c|As we’ll be making a decision based on these], [m|I’d rather have] the exact numbers [c|than] a ballpark. [c|If that takes you into Monday], that[v|’s] absolutely fine: just give me a heads-up.\n\nThanks a lot,\nThomas" },
  { from: "oliver", subj: "Figures for Friday", time: "16:31 UK time",
    body: "Hi Thomas,\n\nJust a quick note about Friday. I may struggle to get the figures across in time, as we’re a little stretched at the moment. I’ll do my best, though.\n\nMany thanks,\nOliver",
    q: { q: "How serious is the situation?", o: ["Quite serious: expect nothing on Friday unless you help", "Not serious: he’ll do his best, so it’s fine", "Excellent: the team is doing sport"], h: "may struggle + a little stretched", w: "Two understatements in one email. “A little stretched” = short of people or time." },
    task: "Show understanding. Offer a simpler document or a later deadline (Monday, January 11, noon UK time).",
    b2: "Hi Oliver,\n\nThanks for telling me. [m|Please] [v|don’t worry] about the full report. [m|Could you] just [v|send] me the two main numbers [t|by noon on Monday 11 January]? That[v|’s] enough for our meeting.\n\nBest regards,\nThomas",
    c1: "Hi Oliver,\n\nThanks for the early warning, I really appreciate it. [c|Given how stretched you are], [m|let’s keep it simple]: the two headline numbers [v|would be] plenty, and Monday the 11th [t|at noon] [v|would] still [v|give] me time to include them. [c|If it would help], I[v|’d be] happy to jump on a quick call and fill in the table with you.\n\nAll the best,\nThomas" },
  { from: { name: "Office of Ms Helen Brooks", ini: "HB", role: "London", v: "UK" }, subj: "On-site review, 9 March", time: "11:20 UK time",
    body: "Dear Mr Beccardi,\n\nThank you for your kind invitation. Ms Brooks regrets that she will be unable to attend owing to a prior commitment. She wonders whether her deputy might come in her place.\n\nYours sincerely,\nAnna Field\nPA to Ms Helen Brooks",
    q: { q: "What is Anna asking?", o: ["Whether another person can represent Ms Brooks", "Whether the review can move to another place", "Whether Ms Brooks can arrive with her assistant"], h: "a deputy… in her place", w: "deputy = adjoint, the number two. in her place = instead of her." },
    task: "Accept politely. Ask for the deputy’s name and any access needs by 26 February. Keep the formal British register.",
    b2: "Dear Ms Field,\n\nThank you for your email. We [v|would be] very pleased to welcome Ms Brooks’s deputy. [m|Could you please] [v|send] me his or her name [t|by 26 February], for the visitor badge?\n\nYours sincerely,\nThomas Beccardi",
    c1: "Dear Ms Field,\n\nThank you for letting me know. [c|While] we [v|are] sorry that Ms Brooks [v|is] unable to join us, we [v|would be] delighted to welcome her deputy. [m|Might I ask you to] [v|confirm] the name, [c|together with] any access or dietary requirements, [t|by 26 February]?\n\nPlease pass on our best wishes to Ms Brooks.\n\nYours sincerely,\nThomas Beccardi" },
  { from: { name: "No reply yet", ini: "…", role: "The supplier’s quality team", v: "US" }, subj: "(silence since last Tuesday)", time: "Six days later",
    body: "You wrote to the supplier’s quality team six days ago about two recent deliveries. The call is planned for Wednesday, January 20.\n\nNobody has answered.",
    q: { q: "Which subject line is the most effective?", o: ["Following up: call on January 20 about two deliveries", "Second message!!! Urgent!!!", "Hello again"], h: "What + when + calm", w: "Remind them of the topic and the date. Capitals and exclamation marks sound angry." },
    task: "Write a friendly reminder. Make it very easy to answer.",
    b2: "Dear Quality Team,\n\nI[v|’m following up on] my email from last Tuesday about two recent deliveries. [m|Could you] [v|tell] me who [m|can] [v|join] a 30-minute call [t|on Wednesday, January 20, at 10 a.m. ET]?\n\nThank you for your help.\n\nBest regards,\nThomas Beccardi",
    c1: "Dear Quality Team,\n\n[c|I realize this is a busy time of year, so] I[v|’ll be] brief. I [v|wrote] last Tuesday about two recent deliveries, and [m|I was wondering whether] you[v|’d had] a chance to look into it.\n\n[c|All I need at this stage is] a name: the person who [m|could] [v|join] us [t|on Wednesday, January 20, at 10 a.m. ET]. I[v|’ll take] care of the rest.\n\nMany thanks,\nThomas Beccardi" }
];

/* ---------- Listening scenes ---------- */
const SCENES = {
  opening: { title: "Scene 1 · The call begins", intro: "Listen once for the general idea. Listen again and answer. Open the script last.",
    lines: [["thomas", "Good morning, good afternoon, and thanks for joining. Can everyone hear me OK?"], ["megan", "Loud and clear, Thomas. Good morning from a very cold Cincinnati."], ["priya", "Hello, everyone. Yes, I can hear you perfectly. It’s only drizzling here, so I can’t complain."], ["thomas", "Great. Jake, I think you’re on mute."], ["jake", "Sorry about that! I was saying good morning to my keyboard. Hi, everybody."], ["thomas", "Good to have you, Jake. Oliver is going to be a few minutes late, so let’s get started. For those who don’t know me, I’m Thomas, and I’ll be running today’s call."], ["thomas", "We’re here to decide whether to run a four-week pilot. I know Megan has to leave at nine forty, so we’ll take the decision before then."], ["megan", "Appreciate it."], ["thomas", "Claire has kindly agreed to take notes. Jake, could you start us off with the December figures?"], ["jake", "Absolutely. Let me share my screen."]],
    qs: [{ q: "Who is late?", o: ["Oliver", "Jake", "Claire"], h: "Someone will be “a few minutes late”.", w: "“Oliver is going to be a few minutes late.”" }, { q: "Why does Thomas take the decision early?", o: ["Megan has to leave at 9:40.", "Jake’s microphone isn’t working.", "Claire needs time for her notes."], h: "nine forty", w: "He adapts the agenda to Megan’s hard stop." }, { q: "“I can’t complain” means Priya thinks the weather is…", o: ["acceptable", "wonderful", "dangerous"], h: "Drizzle = very light rain", w: "British understatement: it’s fine, all things considered." }] },
  debate: { title: "Scene 2 · The discussion heats up", intro: "Notice how each person disagrees: the Americans say it, the British suggest it.",
    lines: [["thomas", "So, the proposal is a fifteen-minute review every day for four weeks. Megan, what’s your take?"], ["megan", "I’m on board. But I’ll be honest, I see a problem with the start date. January eighteenth is too soon for us."], ["oliver", "Sorry I’m late. If I may, I do wonder whether the team has the capacity, to be honest."], ["thomas", "That’s a fair point, Oliver. Could you tell us a bit more?"], ["oliver", "Well, we’re a little stretched until the twenty-second. After that, it should be manageable."], ["jake", "You know, that reminds me of a project we did in Texas. We had this huge whiteboard, and every morning…"], ["thomas", "I’d love to hear that story, Jake. Let’s keep it for the end. Coming back to the start date: what if we started on Monday the twenty-fifth?"], ["megan", "That works for me."], ["priya", "I’d be happy with that, provided that we review it properly in February."], ["thomas", "Absolutely. So, we start on January twenty-fifth and review it in February. Is everyone comfortable with that?"], ["oliver", "Yes. I think that’s rather sensible."]],
    qs: [{ q: "What exactly worries Oliver?", o: ["His team has too much work until January 22.", "He doesn’t like daily meetings.", "He prefers a whiteboard."], h: "a little stretched", w: "He says it softly. Thomas asks for more detail, and that’s the key." }, { q: "What is Priya’s condition?", o: ["A serious review in February", "A start on January 18", "A shorter pilot"], h: "provided that…", w: "provided that = à condition que" }, { q: "How does Thomas stop Jake’s story?", o: ["He shows interest, postpones it, and returns to the date.", "He says that the story isn’t relevant.", "He asks Megan to interrupt Jake."], h: "Three steps", w: "Acknowledge → park → redirect." }] },
  closing: { title: "Scene 3 · The last three minutes", intro: "Listen and take notes: who does what, and by when?",
    lines: [["thomas", "We have three minutes left, so let me just run through what we’ve agreed."], ["thomas", "We’re going ahead with the pilot. It starts on Monday, January twenty-fifth, for four weeks."], ["thomas", "Jake, you offered to share the new checklist. Can you do that by tomorrow?"], ["jake", "You got it. End of day tomorrow."], ["thomas", "Thanks. Oliver, you’re going to check capacity. Is Monday the eighteenth realistic?"], ["oliver", "Yes, that should be fine."], ["priya", "And I’ll confirm the delivery dates by the twentieth. That’s a Wednesday."], ["thomas", "Perfect. I’ll send out the minutes this evening, and we’ll meet again on February twenty-second. Have I missed anything?"], ["priya", "Just the training plan. That’s still to be confirmed, isn’t it?"], ["thomas", "It is, thank you. Claire and I will come back to you on that. Thanks, everyone. That was really productive."]],
    qs: [] }
};
/* Action table after Scene 3: [owner, action, date]; the page makes the menus */
const ACTIONS = [["Jake", "share the checklist", "Friday, January 15"], ["Oliver", "check capacity", "Monday, January 18"], ["Priya", "confirm the delivery dates", "Wednesday, January 20"], ["Thomas", "send out the minutes", "Thursday, January 14"], ["Everyone", "meet again for the review", "Monday, February 22"]];

/* ---------- Speaking studio ---------- */
const SPEAKS = {
  numbers: [{ t: "Say it for both sides", secs: 45, task: "Your meeting is on 9 March 2027 at 3 p.m. in Paris. Say the date and time once for Megan and once for Priya.", cues: ["US: March ninth", "UK: the ninth of March", "time zone", "at / on"],
    b2: "Megan, the meeting [v|is] [t|on Tuesday, March ninth, at nine a.m. your time]. Priya, for you, it[v|’s] [t|on Tuesday the ninth of March, at two in the afternoon].",
    c1: "Megan, I[v|’ve got] us down for [t|Tuesday, March ninth, at nine a.m. Eastern]. Priya, that[v|’ll be] [t|two o’clock on the ninth of March] for you. [c|Just bear in mind that] the US [v|changes] its clocks the following weekend, [c|so] [m|let’s double-check] the time of the next call." }],
  video: [{ t: "Open a video call", secs: 60, task: "Five people are online. Check the sound, deal with one person on mute, give three ground rules and ask for permission to record.", cues: ["Can everyone…?", "on mute", "raise hand", "chat", "Is everyone OK with…?"],
    b2: "Hello, everyone. [m|Can] everyone [v|hear] me OK? Jake, I think you’re [k|on mute]. Thanks! [c|Before we start], [m|please] [v|stay] on mute when you’re not speaking. [m|If you want to] [v|speak], use the raise-hand button. You [m|can] also [v|write] in the chat. [m|Is everyone OK with] me [v|recording] this call?",
    c1: "Good morning, good afternoon. [c|Before we dive in], [m|can I just check] everyone can hear me? Jake, we [m|can’t quite] hear you: you[m|’re probably] on mute. Perfect. [c|A few quick points to keep things smooth]: [m|could I ask you to] [v|stay] on mute unless you’re speaking, and to use the raise-hand button if you’d like to come in? [m|Feel free to] [v|drop] any questions in the chat; Claire [v|will be keeping] an eye on it. [c|Finally], [m|would anyone object to] my [v|recording] the call for Oliver?" }],
  face: [{ t: "Welcome your visitors", secs: 60, task: "Megan and Priya arrive at reception. Greet them, ask about the trip, offer something, explain the badges and lead them to the room.", cues: ["put a face to the name", "How was…?", "Can I get you…?", "badge", "this way"],
    b2: "Welcome! It[v|’s] great to meet you in person. How [v|was] your trip? Here [v|are] your visitor badges: [m|please] [v|keep] them visible. [m|Can I get you] a coffee or some water? The meeting room [v|is] upstairs. [m|If you’d like to] [v|follow] me, it[v|’s] this way.",
    c1: "Megan, Priya, welcome! It[v|’s] so nice to finally [v|put] a face to the name. How [v|was] the journey? I hope you [v|found] us without too much trouble. [c|Before we head up], here [v|are] your badges; [m|if you could just] [v|keep] them visible while you[v|’re] on site. We[v|’ve got] coffee waiting for you upstairs, and [c|once everyone has settled in], we[v|’ll make] a start. [m|Shall we]? It[v|’s] one flight up, just through here." }],
  intro: [
    { t: "Introduce yourself", secs: 40, task: "Say who you are, what you do and what your role is today. Four sentences are enough.", cues: ["For those who don’t know me", "I work on…", "I’ll be running…", "My job today is to…"],
      b2: "[c|For those who don’t know me], I[v|’m] Thomas Beccardi. I[v|’m] an engineer, and I [v|work] with the repair teams here in France. I[v|’ll be running] today’s meeting. My job [v|is] [v|to keep] us on time and [v|to help] us reach a decision.",
      c1: "[c|For those I haven’t had the pleasure of meeting], I[v|’m] Thomas Beccardi. I[v|’m] an engineer with the repair teams here in France, and some of you [m|may] [v|remember] me from the kickoff in October. I[v|’ll be chairing] today, [c|which really means] two things: [v|keeping] us on time, and [v|making] sure everyone[v|’s had] their say before we decide." },
    { t: "Introduce two colleagues", secs: 45, task: "Introduce Priya (UK) and Jake (US) to the group. Give their role and one useful or friendly detail.", cues: ["I’d like to introduce…", "who looks after…", "who heads up…", "has been working on…"],
      b2: "[m|I’d like to] [v|introduce] Priya Shah. Priya [v|is] our Supply Chain Manager in Bristol, and she [v|knows] every delivery date! [c|And this is] Jake Rivera, [c|who] [v|leads] quality in Cincinnati. He [v|has been working] on our new checklist [t|for six weeks].",
      c1: "[m|Let me] [v|introduce] Priya Shah, [c|who] [v|looks after] supply chain in Bristol. [c|If you’ve ever received a part on time], you probably [v|have] Priya to thank. [c|And joining us from Cincinnati is] Jake Rivera, [c|who] [v|heads up] quality and [v|has spent] the last six weeks [v|putting together] the checklist we[v|’re about to] discuss." },
    { t: "Present the agenda", secs: 45, task: "Explain the purpose and three agenda items, with timing. Finish with a handover to Jake.", cues: ["We’re here to…", "First… Then… Finally…", "we’ll be looking at", "over to you"],
      b2: "[c|We’re here today to] [v|decide] if we start the pilot. There [v|are] three items on the agenda. [c|First], Jake [v|will present] the December figures. [c|Then], we[v|’ll discuss] the pilot. [c|Finally], we[v|’ll agree] on the next steps. We [v|have] 45 minutes. Jake, over to you.",
      c1: "[c|The purpose of today’s call is to] [v|decide] whether we go ahead with the pilot. We[v|’ll be taking] three items. [c|We’ll open with] the December figures, [c|which] should take about ten minutes. [c|From there], we[v|’ll move on to] the pilot itself, [c|and that’s where I’d like us to spend most of our time]. [c|We’ll then wrap up with] owners and dates. [t|By quarter to], we[v|’ll have agreed] a clear way forward. Jake, [m|would you like to] [v|kick us off]?" }
  ],
  lead: [{ t: "Update and hand over", secs: 60, task: "Use these invented figures. October: 14 days. December: 11 days. Target: 9 days. Main cause of delay: waiting time between steps. Present them, say what they mean, then hand over to Priya.", cues: ["since October", "fell from… to…", "the key takeaway", "hand over to"],
    b2: "[m|Let me] [v|start] with the good news. [t|Since October], our turnaround [v|has improved]. It [v|fell] [t|from 14 days to 11 in December]. Our target [v|is] nine days. The main reason for the delay [v|is] waiting time. [c|The key takeaway is that] we [m|can] [v|save] time between the steps. Now, I[v|’ll hand over to] Priya for the supply side.",
    c1: "[c|The headline is encouraging]: turnaround [v|has come down] steadily [t|since October], [t|from 14 days to 11]. [c|That said], we[v|’re] still two days away from our target of nine. [c|What’s interesting is that] the repair work itself [v|isn’t] the issue: most of the remaining time [v|is spent] waiting between steps. [c|In other words], we don’t need to work faster; we [v|need] to wait less. Priya, you[v|’ve been looking] at this from the supply angle. [m|Would you like to] [v|pick up] from there?" }],
  argue: [{ t: "Defend the pilot", secs: 75, task: "Megan says: “I’m worried this will just add another meeting.” Answer with a concession, evidence, a proposal and a question.", cues: ["I take your point", "although", "the main reason", "What if we…?", "How does that sound?"],
    b2: "I [v|understand] your concern, Megan. It [v|is] one more meeting. [c|However], it only [v|takes] 15 minutes, and most of our delay [v|is] waiting time. [c|If we] [v|talked] every morning, we [m|would] [v|solve] problems the same day. [c|What if we] [v|tried] it for four weeks? How does that sound?",
    c1: "I [v|take] your point, and nobody [v|wants] another meeting for the sake of it. [c|While] it [v|does add] fifteen minutes to the day, it [m|should] [v|remove] a good part of the waiting time, [c|which] is where we[v|’re losing] days at the moment. [c|If we had had] this review in December, we [m|would] probably [v|have spotted] the delay a week earlier. [m|So here’s what I’d suggest]: four weeks, one line, and we [v|stop] if it doesn’t pay for itself. What [m|would] you [v|need] to see in February to call it a success?" }],
  close: [{ t: "Close the meeting", secs: 60, task: "Two minutes left. Summarize the decision, confirm three actions with owners and dates, check that everyone agrees, then thank the group.", cues: ["To sum up", "by + date", "Have I missed anything?", "wrap up / leave it there"],
    b2: "We [v|have] two minutes left, [c|so] [m|let me] [v|sum up]. We[v|’ve agreed] to start the pilot [t|on January 25]. Jake [v|will share] the checklist [t|by tomorrow]. Oliver [v|will check] capacity [t|by Monday], and Priya [v|will confirm] the dates [t|by Wednesday]. [v|Have] I [v|missed] anything? Great. Let’s [v|wrap up] there. Thank you, everyone.",
    c1: "I[v|’m conscious of] the time, [c|so] [m|let me just] [v|run through] where we[v|’ve landed]. We[v|’re going ahead] with a four-week pilot [t|from January 25], [c|on the condition that] we [v|review] it properly in February. Jake, you[v|’re sharing] the checklist [t|by tomorrow]; Oliver, you[v|’re looking] at capacity [t|by Monday]; and Priya, you[v|’re confirming] the dates [t|by Wednesday]. [m|Does that reflect what everyone understood?] Wonderful. [c|In that case], [m|I think we can leave it there]. Thank you all: that was time well spent." }]
};

/* ---------- Control desk: derailments with the 3-step formula ---------- */
const CASES = [
  { icon: "🧭", t: "Off topic", who: "jake", line: "That reminds me of the time we redesigned the whole cafeteria…", ack: "I’d love to hear that one over coffee, Jake.", red: "For now, let’s get back to the pilot.", next: "Megan, what’s your main concern?", c1: "I’m going to have to hear that story properly later, Jake! Coming back to the pilot, though: Megan, what would need to be true for you to say yes?" },
  { icon: "⏳", t: "Speaking too long", who: "jake", line: "…and the ninth reason, which is linked to the sixth one, is that…", ack: "That’s really helpful, Jake.", red: "I’m conscious of the time, so could you give us the headline?", next: "Then we’ll hear from Bristol.", c1: "Jake, let me jump in there, because there’s a lot of value in what you’re saying and I don’t want us to lose it. If you had to boil it down to one sentence, what would it be?" },
  { icon: "✋", t: "Interrupting", who: "megan", line: "(Oliver is speaking) No, hold on, that’s not going to work, because…", ack: "I can hear you feel strongly about this, Megan.", red: "Let’s let Oliver finish.", next: "Then I’ll come straight to you.", c1: "Hold that thought, Megan; I’ll come straight back to you. Oliver, you were saying that capacity is the sticking point. Please, go on." },
  { icon: "🤫", t: "Two people whisper", who: "claire", line: "(Claire and Jake are having a side conversation.)", ack: "It sounds like there’s a good discussion over there!", red: "Could we keep to one conversation, please?", next: "Claire, would you like to share it with everyone?", c1: "I have the feeling we’re missing something interesting at that end of the table. Claire, Jake, would you mind bringing the rest of us in on it?" },
  { icon: "🐚", t: "The silent expert", who: "oliver", line: "(Oliver hasn’t spoken for twenty-five minutes.)", ack: "Oliver, you know the planning better than any of us.", red: "We haven’t heard from you yet.", next: "How does this look from your side?", c1: "I’d like to pause there, because we haven’t had the planning perspective yet. Oliver, I’d be interested to hear what you make of this. What are we not seeing?" },
  { icon: "🔥", t: "It’s getting tense", who: "megan", line: "With all due respect, if Bristol had delivered on time, we wouldn’t be here!", ack: "I understand the frustration on both sides.", red: "Let’s focus on the process, not on who did what.", next: "What can we change from Monday?", c1: "Let’s take a step back for a moment. I think we all want the same thing here, which is a shorter turnaround. So rather than looking at who, could we look at where the time goes?" },
  { icon: "🔁", t: "Going round in circles", who: "priya", line: "I’m sorry, but haven’t we already discussed this twice?", ack: "You’re right, Priya, thank you.", red: "I think we’ve covered both sides.", next: "Let’s decide: pilot or no pilot?", c1: "Fair point, Priya. I get the sense that we’ve heard all the arguments, so let me try to summarize: the benefits are clear, and the one open question is capacity. Can we agree on that and move to a decision?" },
  { icon: "📱", t: "The absent mind", who: "jake", line: "(He’s looking at his phone.) Sorry, what was the question?", ack: "No problem, Jake.", red: "We were just talking about the start date.", next: "Does the 25th work for your team?", c1: "No worries. To bring everyone back to the same point: we’re choosing between the 18th and the 25th. Jake, which of the two is more realistic for quality?" }
];

/* ---------- Argument duel ---------- */
const DUEL = [
  { who: "megan", line: "Honestly, Thomas, we don’t have time for another meeting every day.", o: [["I hear you. It’s fifteen minutes, and it could save us three days per repair.", 20, "Concede + evidence", "You recognise the cost, then show a bigger benefit."], ["I understand, but I think it’s a good idea.", 8, "Polite, but thin", "There’s no reason for Megan to change her mind. Add evidence."], ["That’s not true, everybody has fifteen minutes.", -8, "Contradiction", "Megan feels attacked. Start with what’s true in her objection."]] },
  { who: "oliver", line: "I do wonder whether the team has the capacity, to be honest.", o: [["That’s important. Which weeks are the most difficult for you?", 20, "Explore the objection", "You heard the soft “no” and asked for facts."], ["Great, so we can start on Monday.", -10, "Missed signal", "“I do wonder whether…” is British for “I don’t think so”."], ["I’m sure you’ll find a solution, Oliver.", 2, "Pass the problem", "Friendly, but Oliver is alone with the problem."]] },
  { who: "jake", line: "We tried something like this in Texas. It was a total disaster!", o: [["What would you do differently this time, Jake?", 20, "Turn it into advice", "The critic becomes an adviser. Very powerful."], ["Yes, but here we are not in Texas.", -5, "Dismissal", "Witty, but you lose Jake’s experience."], ["Thanks, Jake. We’ll try to avoid that.", 8, "Acknowledge only", "Polite. A question would bring you more."]] },
  { who: "priya", line: "I’d be more comfortable if we had some guarantees.", o: [["We’d stop after four weeks if the figures didn’t improve. Would that work for you?", 20, "Conditional offer", "Second conditional + check. You reduce her risk."], ["We guarantee that it will work perfectly.", -8, "Over-promise", "Nobody can guarantee that, and Priya knows it."], ["There are never any guarantees in life.", -3, "Philosophy", "True, but it doesn’t help her decide."]] },
  { who: "megan", line: "OK, but January 18 is way too soon for us.", o: [["Could we meet halfway: a short kickoff on the 18th and the start on the 25th?", 20, "Compromise", "Both sides win something, with clear dates."], ["All right, let’s postpone everything until March, then.", 0, "Give up too much", "Keep your objective. Offer a smaller concession."], ["The date is in the plan, so we can’t change it.", -8, "Closed door", "“We can’t” ends the conversation."]] },
  { who: "oliver", line: "I suppose that might work.", o: [["I’m glad to hear it. Is there anything that would make it easier for you?", 20, "Secure the yes", "“I suppose” = a cautious yes. One more question makes it solid."], ["Excellent, Oliver loves it! Decision made.", 0, "Over-interpretation", "“I suppose” is not love. He may come back with doubts later."], ["You suppose, or you are sure?", -5, "Pressure", "He’ll say yes today and no tomorrow."]] }
];

/* ---------- Argument builder: [label, colour, options] ---------- */
const BUILDER = [
  ["Concession", "m", ["I take your point about the workload.", "Granted, it does add one more meeting to the day.", "I completely understand the concern about capacity."]],
  ["Link", "c", ["That said,", "At the same time,", "Having said that,"]],
  ["Claim", "v", ["I’d argue that a short pilot is the safest option.", "the way I see it, waiting is the bigger risk.", "I’m convinced that we can gain two days per repair."]],
  ["Evidence", "t", ["Since October, we’ve already gone from 14 days to 11.", "Most of the delay is waiting time, not repair time.", "If we had talked earlier in December, we would have avoided that delay."]],
  ["Proposal", "k", ["What if we ran it for four weeks and then reviewed it?", "I’d suggest starting with one line only.", "Could we start on the 25th, provided that Bristol has the capacity?"]],
  ["Check", "m", ["How does that sound?", "What would make that work for you?", "Is there anything you’d like to add?"]]
];

/* ---------- Meeting simulator ---------- */
const SIMS = {
  video: {
    title: "The video call", sub: "Thursday, January 14 · 45 minutes · Ohio, Bristol, France", goal: "Leave with a decision, owners and dates.",
    scenes: [
      { clock: "15:00", who: "megan", say: "(Her lips are moving, but there’s no sound.)", ask: "Four people are online. What do you say?", o: [["Good morning, good afternoon! Megan, I think you’re on mute.", 0, 8, 6, "“Got it, thanks! Good morning, everyone.”"], ["Hello. Megan, your micro does not work.", 1, -2, -3, "Megan looks at her headset. It works perfectly: she’s just on mute."], ["Let’s start without Megan.", 0, -10, -5, "Megan types in the chat: “I’M HERE!!”"]] },
      { clock: "15:02", who: "oliver", say: "(He isn’t here yet.)", ask: "Oliver is late. Megan leaves at 3:40 your time.", o: [["Oliver will be joining us shortly, so let’s get started.", 0, 6, 8, "Everyone nods. You’re on time."], ["Let’s wait for Oliver. He’s important.", 6, 0, -4, "Six minutes of silence. Jake describes his breakfast."], ["Oliver is late, as always.", 0, -12, 0, "Priya, his colleague, raises an eyebrow."]] },
      { clock: "15:04", who: "jake", say: "So, what are we doing today, exactly?", ask: "State the purpose.", o: [["We’re here to decide whether to run a four-week pilot.", 0, 5, 12, "“Awesome. Clear goal.”"], ["We’re going to speak about many interesting things.", 2, 0, -8, "Priya opens another window on her screen."], ["It was written in my email, Jake.", 0, -8, 2, "“Right… sorry.” Jake is quiet for a moment."]] },
      { clock: "15:08", who: "jake", say: "So here are the figures, and, oh, funny story about this graph! Back in 2019…", ask: "Jake has the figures, and a story.", o: [["Hold that story for the end, Jake! What’s the headline?", 1, 7, 10, "“Eleven days in December, down from fourteen.”"], ["(You let him finish the story.)", 9, 2, -6, "It was a very long story. There was a horse in it."], ["Jake, no stories please. Only the figures.", 1, -8, 6, "He reads the numbers in a flat voice."]] },
      { clock: "15:14", who: "priya", say: "With respect, I’m not entirely sure the figures tell the whole story.", ask: "Priya is being very polite…", o: [["That’s helpful, Priya. What do you feel is missing?", 2, 9, 9, "“The waiting time between sites. It isn’t shown.”"], ["So you agree, more or less. Great!", 0, -9, -6, "Silence. Priya writes something down."], ["The figures are correct, Priya.", 1, -6, 0, "“I’m sure they are,” she says. She isn’t."]] },
      { clock: "15:21", who: "megan", say: "I’m sorry, Oliver, but that just won’t wor—", ask: "Megan interrupts Oliver, who has just arrived.", o: [["One moment, Megan. Let’s let Oliver finish, then I’ll come to you.", 1, 9, 6, "Oliver explains the real issue: capacity until January 22."], ["Please, don’t speak at the same time!", 0, -5, 0, "Now nobody speaks."], ["(You say nothing and wait.)", 4, -6, -6, "Megan wins. You’ll never know what Oliver wanted to say."]] },
      { clock: "15:28", who: "megan", say: "January 18 is too soon. If that’s the plan, I’m out.", ask: "You need a solution.", o: [["What if we started on Monday the 25th and reviewed it in February?", 2, 9, 14, "“That, I can support.” Priya nods, too."], ["The date is fixed, I’m afraid.", 0, -10, -8, "Megan folds her arms."], ["OK, so we forget the pilot.", 0, -2, -15, "Jake: “Wait, what?”"]] },
      { clock: "15:36", who: "megan", say: "I have four minutes, Thomas.", ask: "Megan’s hard stop is coming.", o: [["Then let’s decide now. We start on the 25th: is everyone comfortable with that?", 1, 7, 15, "Four people say yes. It’s decided!"], ["No problem, we’ll decide after you leave.", 2, -8, -10, "“Then who approves it?”"], ["Quickly, quickly! Yes or no?", 0, -7, 6, "They say yes, but it doesn’t feel good."]] },
      { clock: "15:41", who: "claire", say: "Thomas, what should I write for the actions?", ask: "Confirm the first action.", o: [["Jake will share the checklist by the end of the day tomorrow.", 1, 4, 14, "Owner, verb, date. Claire is happy."], ["We need to do something about the checklist.", 1, 0, -8, "Everybody thinks that somebody else will do it."], ["Jake, checklist. Oliver, capacity. Go!", 0, -4, 3, "By when? Nobody knows."]] },
      { clock: "15:44", who: "priya", say: "That was a jolly useful meeting, I must say.", ask: "Close the call.", o: [["Thanks, everyone. I’ll send out the minutes this evening. Have a great day!", 0, 8, 8, "The call ends at 15:45 exactly."], ["OK, it’s finished. Bye.", 0, -3, 0, "Click. Click. Click."], ["One last thing! I forgot to tell you about the budget…", 8, -8, -6, "Three people leave the call."]] }
    ]
  },
  face: {
    title: "The on-site workshop", sub: "Tuesday, March 9 · 9:00 to 12:30 · France", goal: "Make your guests comfortable and agree on the next phase.",
    scenes: [
      { clock: "08:50", who: "megan", say: "Hi! Wow, so this is the site! Great to be here.", ask: "Megan and Priya arrive at reception.", o: [["Welcome, Megan! How was your flight?", 0, 9, 4, "“Long, but good. I slept like a baby!”"], ["Hello. You are in advance.", 0, -4, 0, "She thinks: in advance of what? (early = en avance)"], ["Good morning. The meeting is at nine.", 0, -5, 2, "“Yes… I know.”"]] },
      { clock: "08:54", who: "priya", say: "Lovely to meet you at last. Is it always this wet here?", ask: "A British ice-breaker.", o: [["Only when we have British visitors! Coffee?", 0, 10, 2, "Priya laughs. You’re friends for life."], ["The average rainfall is 800 millimetres.", 1, -2, 0, "“How… precise.”"], ["No.", 0, -6, 0, "The conversation is over."]] },
      { clock: "09:00", who: "jake", say: "Where do you want us?", ask: "The group enters the room.", o: [["Please, have a seat wherever you like. Coffee’s at the back.", 1, 7, 5, "Everyone settles in and relaxes."], ["Sit down.", 0, -8, 2, "They sit. It feels like school."], ["You can install yourselves.", 1, -2, -2, "Jake wonders what he should install."]] },
      { clock: "09:05", who: "oliver", say: "(He’s looking at two people he doesn’t know.)", ask: "Two new faces. What next?", o: [["Let’s go around the table. Name, role, and one thing you’d like from today.", 4, 8, 9, "Five minutes later, everyone knows everyone."], ["I think you all know each other.", 0, -6, -4, "They don’t."], ["Introductions would take too long, so let’s start.", 0, -5, 1, "Oliver spends the morning calling Claire “um…”."]] },
      { clock: "09:40", who: "jake", say: "(He’s whispering to Claire while Priya presents.)", ask: "A side conversation begins.", o: [["Jake, Claire, would you like to share that with the group?", 1, 4, 7, "It’s a good question about training. Into the notes it goes."], ["Shhh!", 0, -9, 1, "Jake turns red."], ["(You continue and hope that they stop.)", 3, -4, -5, "They don’t stop. Priya loses her place."]] },
      { clock: "10:20", who: "oliver", say: "(He’s frowning at the diagram.)", ask: "You read the room.", o: [["I can see a few puzzled faces. Shall I go over that again?", 3, 8, 9, "“Would you? That’s very kind.” Three people write it down."], ["Is it clear? Yes? Good.", 0, -3, -7, "Nobody dares to say no."], ["Oliver, you don’t understand.", 0, -10, 0, "Never do this to a Brit. Or to anybody."]] },
      { clock: "11:15", who: "megan", say: "Let’s table the second line and focus on the first.", ask: "Priya looks delighted: “Yes, let’s discuss it right now!” What happened?", o: [["Just to be clear: Megan, you’d like to postpone it. Is that right?", 1, 9, 12, "US table = postpone. UK table = discuss now. You saved the day!"], ["Yes, let’s put it on the table.", 5, -2, -9, "For ten minutes, they discuss two different topics."], ["There is a table here, Megan.", 1, -2, -4, "Jake laughs. Megan doesn’t."]] },
      { clock: "12:20", who: "priya", say: "Thank you, Thomas. What happens next?", ask: "Close the workshop.", o: [["We’ve agreed on phase two. I’ll send the actions by tomorrow. Now, who’s hungry?", 0, 10, 12, "Applause. Claire has booked a table. A real one."], ["Nothing special.", 0, -8, -10, "Three flights for “nothing special”?"], ["We will see. Goodbye!", 0, -7, -8, "They look at each other. Is there no lunch?"]] }
    ]
  }
};

/* ---------- Curveballs for the final mission ---------- */
const CURVES = [
  ["🎧", "Your microphone cuts out for ten seconds. Apologize and continue.", "Sorry about that, I lost my connection for a second. As I was saying…"],
  ["🐕", "Jake’s dog joins the meeting. Loudly.", "I think we have a new participant! Jake, would you mind muting for a moment?"],
  ["⏰", "Megan: “I need to leave ten minutes early.”", "Thanks for letting us know. Let’s take the decision now, then."],
  ["🧊", "Nobody answers your question. Five seconds of silence.", "Let me put it another way. Oliver, how would this affect your planning?"],
  ["🌶️", "Oliver: “I’m not sure I’d go along with that, to be honest.”", "That’s good to know. Which part concerns you most?"],
  ["📈", "Megan: “Where does that number come from?”", "Good question. It’s the December average, and I can share the details after the call."],
  ["🤷", "You don’t know the answer.", "I don’t have that to hand. Let me check and get back to you by tomorrow."],
  ["🗣️", "Two people speak at the same time.", "Sorry, you both spoke at once. Priya first, then Jake."],
  ["🌀", "The group is discussing the next team lunch.", "I’m getting hungry, too! Let’s finish item two first, though."],
  ["🏃", "Claire arrives late.", "Hi Claire, good to see you. We’re on item two: the start date."],
  ["📅", "Priya: “So that’s 3/2, yes?”", "Let me say it in words: that’s the second of March."],
  ["🧱", "Megan: “This isn’t going to work.”", "I hear you. What would need to change for it to work?"]
];

/* ---------- Tracking ---------- */
const SKILLS = [["email", "Écrire une invitation claire, adaptée au destinataire"], ["dates", "Gérer dates, heures et fuseaux US / UK"], ["reply", "Répondre, proposer un autre horaire, relancer"], ["video", "Animer une visioconférence"], ["face", "Accueillir et animer en présentiel"], ["open", "Ouvrir la réunion, se présenter, présenter les autres"], ["lead", "Transmettre l’information et passer la parole"], ["argue", "Argumenter et nuancer un désaccord"], ["control", "Recentrer et gérer le temps avec tact"], ["close", "Conclure, attribuer les actions, rédiger le suivi"]];
const LEVELS = ["", "Découverte", "En cours", "Acquis", "Maîtrisé"];
const SURVEY = [["useful", "Cette leçon est utile pour mon travail"], ["clear", "Les explications sont claires"], ["fun", "Les jeux et les simulations sont motivants"], ["ready", "Je me sens prêt à animer une réunion en anglais"]];

/* =====================================================================
   PART 2 · ENGINE
   ===================================================================== */
(() => {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const KEY = "thomas-meeting-room-v1";
  const blank = () => ({ points: {}, stars: {}, drafts: {}, toolkit: [], skills: {}, survey: {}, notes: "", comment: "", url: "", fr: true, accent: "en-US", rate: "1", cards: {} });
  let S = blank();
  try { S = { ...blank(), ...JSON.parse(localStorage.getItem(KEY) || "{}") }; } catch { /* storage unavailable: the lesson still works */ }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { /* ignore */ } };

  const esc = (t = "") => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const fmt = (t) => esc(t).replace(/\[([vmtck])\|(.*?)\]/g, '<span class="hl hl-$1">$2</span>').replace(/\n/g, "<br>");
  const plain = (t) => String(t).replace(/\[([vmtck])\|(.*?)\]/g, "$2");
  const shuffle = (a) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  const shuffleDiff = (n) => { const base = [...Array(n).keys()]; let s; do { s = shuffle(base); } while (n > 1 && s.every((v, i) => v === i)); return s; };
  const starText = (n) => "★".repeat(n) + "☆".repeat(3 - n);
  const pill = (v) => (v ? `<span class="pill pill-${v.toLowerCase()}">${v}</span>` : "");
  const frP = (t) => `<span class="fr" lang="fr">${esc(t)}</span>`;
  const sayBtn = (t, v = "", label = "▶") => `<button class="say" type="button" data-say="${esc(plain(t))}" ${v ? `data-v="${v}"` : ""} aria-label="Listen: ${esc(plain(t)).slice(0, 60)}">${label}</button>`;
  const person = (w) => (typeof w === "string" ? CAST[w] : w);
  const avatar = (w) => { const p = person(w); return `<span class="avatar av-${(p.v || "US").toLowerCase()} ${w === "thomas" ? "av-me" : ""}" aria-hidden="true">${esc(p.ini)}</span>`; };
  const announce = (t) => { $("#announcement").textContent = t; };
  const toast = (t) => { const el = $("#toast"); el.textContent = t; el.hidden = false; clearTimeout(toast.t); toast.t = setTimeout(() => { el.hidden = true; }, 2600); };

  /* ---------- points & stars ---------- */
  const POINTS = {};
  for (const [k, l] of Object.entries(QUIZ)) l.forEach((_, i) => { POINTS[`q-${k}-${i}`] = k; });
  for (const [k, l] of Object.entries(SCENES)) l.qs.forEach((_, i) => { POINTS[`q-scene-${k}-${i}`] = "listening"; });
  INBOX.forEach((_, i) => { POINTS[`q-inbox${i}-0`] = "reply"; });
  for (const [k, l] of Object.entries(GAPS)) l.forEach((_, i) => { POINTS[`g-${k}-${i}`] = k; });
  const GROUPS = { dates: "Dates & time zones", address: "Addressing people", invite: "Invitation grammar", reply: "Replies", video: "Video call", face: "Face-to-face", open: "Opening", lead: "Leading", argue: "Arguing", control: "Control", close: "Closing", listening: "Listening scenes" };
  const GAMES = { "sort-dateflag": "Whose English is it?", "rush-clock": "Beat the clock", "sort-greet": "Who are you writing to?", "order-email": "Email jigsaw", "hunt-email": "Email doctor", "cloze-formal": "Formal invitation", "scramble-invite": "Sentence builder · emails", "cloze-polite": "Propose a new time", "bank-videorules": "Rules of the call", "rush-mute": "Mute button mayhem", "sort-format": "Video, face-to-face, or both?", "order-opening": "The first two minutes", "bank-figures": "Present the figures", "scramble-handover": "Sentence builder · leading", "sort-moves": "Argument moves", "order-disagree": "Disagreement ladder", "duel-main": "Win them over", "sort-tone": "Tone judge", "order-ladder": "Diplomacy ladder", "cases-main": "Control desk", "scramble-control": "Sentence builder · control", "actions-main": "Minutes hunter", "bank-minutes": "Write the minutes", "memory-jargon": "Jargon memory", "memory-atlantic": "Transatlantic twins", "sort-atlantic": "Flag sort", "rush-brit": "The Brit decoder", "rush-french": "French trap", "sim-video": "Simulator · video call", "sim-face": "Simulator · on-site workshop" };
  const pointsNow = () => Object.keys(S.points).filter((k) => S.points[k] && POINTS[k]).length;
  const starsNow = () => Object.entries(S.stars).reduce((a, [k, v]) => a + (GAMES[k] ? v : 0), 0);
  function refreshScore() {
    $("#score-top").textContent = `${pointsNow()} / ${Object.keys(POINTS).length}`;
    $("#stars-top").textContent = `★ ${starsNow()} / ${Object.keys(GAMES).length * 3}`;
  }
  function point(id) { if (!S.points[id]) { S.points[id] = true; save(); refreshScore(); } }
  function star(id, n) { if (n > (S.stars[id] || 0)) { S.stars[id] = n; save(); refreshScore(); } }
  function win(id, n, text) {
    star(id, n);
    return `<div class="game-win" role="status"><strong class="win-stars">${starText(n)}</strong> ${text}</div>${burst()}`;
  }
  const burst = () => `<div class="game-burst" aria-hidden="true">${["★", "✦", "●", "★", "✦", "●", "★", "✦", "★", "●"].map((s, i) => `<span style="--i:${i};--x:${(i - 4.5) * 46}px;color:${["#f2b822", "#07595e", "#a8324f"][i % 3]}">${s}</span>`).join("")}</div>`;
  const gameHead = (id, g) => `<div class="g-head"><div><p class="game-kicker">GAME</p><h4>${esc(g.title)}</h4><p class="g-intro">${esc(g.intro)}</p></div><span class="g-best">Best ${starText(S.stars[id] || 0)}</span></div>`;

  /* ---------- speech: English voices only, never another language ---------- */
  const synth = window.speechSynthesis;
  let speaking = null;
  const FEM = /samantha|zira|jenny|aria|ava\b|allison|susan|joanna|michelle|emma|female|hazel|sonia|libby|kate|serena|martha|maisie|amy|salli|google us english/i;
  const MAL = /david|guy|mark\b|alex\b|fred|christopher|eric|andrew|brian|roger|steffan|daniel|george|ryan|arthur|thomas|oliver|(?<!fe)male|matthew|joey/i;
  function pickVoice(lang, sex) {
    const all = (synth?.getVoices() || []).map((v) => ({ v, l: v.lang.replace("_", "-").toLowerCase() }));
    let pool = all.filter((x) => x.l === lang.toLowerCase());
    if (!pool.length) pool = all.filter((x) => x.l.startsWith("en"));
    if (!pool.length) return null;
    const natural = (x) => (/natural|premium|enhanced|neural|online/i.test(x.v.name) ? 1 : 0);
    pool.sort((a, b) => natural(b) - natural(a));
    const re = sex === "m" ? MAL : sex === "f" ? FEM : null;
    const hit = re && pool.find((x) => re.test(x.v.name) && !(sex === "m" && /female/i.test(x.v.name)));
    return { voice: (hit || pool[0]).v, matched: !re || !!hit };
  }
  function stopSpeech() {
    if (!speaking) return;
    const s = speaking; speaking = null;
    synth?.cancel();
    if (s.btn?.isConnected) { s.btn.textContent = s.label; s.btn.classList.remove("on"); }
    s.onEnd?.();
  }
  /* lines: [{text, lang, sex}] */
  function speak(btn, lines, onLine, onEnd) {
    if (speaking?.btn === btn) { stopSpeech(); return; }
    stopSpeech();
    const alert = $("#audio-alert");
    alert.hidden = true;
    if (!synth || !pickVoice("en-US")) {
      alert.textContent = "No English voice is installed on this device yet, so audio is paused rather than read with another accent. Tip: Chrome or Edge on a computer includes English voices. You can open the script and read aloud.";
      alert.hidden = false; onEnd?.(); return;
    }
    const me = { btn, label: btn.textContent, onEnd };
    speaking = me;
    btn.textContent = btn.classList.contains("say") ? "■" : "■ Stop"; btn.classList.add("on");
    const queue = [];
    lines.forEach((l, i) => (plain(l.text).replace(/[•\n]+/g, ". ").match(/[^.!?…]+[.!?…]*["”)]*\s*/g) || [plain(l.text)]).reduce((acc, p) => {
      const last = acc[acc.length - 1];
      if (last && (last.length < 24 || /\b(Ms|Mr|Mrs|Dr|a\.m|p\.m|a|p)\.\s*$/i.test(last) || /\d\.$/.test(last))) acc[acc.length - 1] = last + p; else acc.push(p);
      return acc;
    }, []).forEach((p) => p.trim() && queue.push({ ...l, text: p.trim(), i })));
    let n = 0, lastLine = -1;
    const next = () => {
      if (speaking !== me) return;
      if (n >= queue.length) { stopSpeech(); return; }
      const q = queue[n++];
      if (q.i !== lastLine) { lastLine = q.i; onLine?.(q.i); }
      const u = new SpeechSynthesisUtterance(q.text);
      const p = pickVoice(q.lang || S.accent, q.sex);
      u.voice = p.voice; u.lang = p.voice.lang; u.rate = Number(S.rate);
      u.pitch = p.matched ? 1 : q.sex === "m" ? 0.8 : 1.15;
      me.u = u;
      u.onend = () => setTimeout(next, 160);
      u.onerror = () => { if (speaking === me) stopSpeech(); };
      synth.speak(u);
    };
    next();
  }
  const langOf = (v) => (v === "UK" ? "en-GB" : v === "US" ? "en-US" : S.accent);

  /* ---------- drag & drop: mouse, finger and keyboard (tap, then tap) ---------- */
  function dnd(root, onDrop) {
    let d = null, eat = false;
    root.addEventListener("pointerdown", (e) => {
      const el = e.target.closest("[data-drag]");
      if (!el || e.button > 0 || e.target.closest("[data-nodrag]")) return;
      d = { el, x: e.clientX, y: e.clientY, on: false, id: e.pointerId };
    });
    const move = (e) => {
      if (!d || e.pointerId !== d.id) return;
      if (!d.on && Math.hypot(e.clientX - d.x, e.clientY - d.y) > 6) {
        d.on = true;
        const r = d.el.getBoundingClientRect();
        d.ghost = d.el.cloneNode(true); d.ghost.className += " ghost"; d.ghost.style.width = `${r.width}px`;
        d.dx = d.x - r.left; d.dy = d.y - r.top;
        document.body.append(d.ghost); d.el.classList.add("dragging"); document.body.classList.add("is-dragging");
      }
      if (!d.on) return;
      e.preventDefault();
      d.ghost.style.transform = `translate(${e.clientX - d.dx}px, ${e.clientY - d.dy}px) rotate(-1.5deg)`;
      if (e.clientY > innerHeight - 60) scrollBy(0, 14); else if (e.clientY < 190) scrollBy(0, -14);
      const over = document.elementFromPoint(e.clientX, e.clientY)?.closest("[data-drop]");
      if (d.over !== over) { d.over?.classList.remove("over"); d.over = over && root.contains(over) ? over : null; d.over?.classList.add("over"); }
    };
    const end = (e) => {
      if (!d || e.pointerId !== d.id) return;
      const { el, on, ghost, over } = d; d = null;
      ghost?.remove(); el.classList.remove("dragging"); over?.classList.remove("over"); document.body.classList.remove("is-dragging");
      if (on) { eat = true; setTimeout(() => { eat = false; }, 60); if (over && e.type !== "pointercancel") onDrop(el, over); }
    };
    window.addEventListener("pointermove", move, { passive: false });
    window.addEventListener("pointerup", end); window.addEventListener("pointercancel", end);
    root.addEventListener("click", (e) => { if (eat) { e.stopPropagation(); e.preventDefault(); eat = false; } }, true);
  }

  /* ---------- multiple choice ---------- */
  function quiz(el, key, list) {
    const draw = () => {
      el.classList.add("w", "question-grid"); el.classList.toggle("one", list.length === 1);
      el.innerHTML = list.map((it, i) => {
        const id = `q-${key}-${i}`;
        return `<div class="question" data-i="${i}"><h4>${list.length > 1 ? `<span class="q-n">${i + 1}</span>` : ""}${fmt(it.q)}</h4><div class="choices">${shuffle(it.o.map((o, j) => [o, j])).map(([o, j]) => `<button class="choice" type="button" data-j="${j}">${fmt(o)}</button>`).join("")}</div>
          <div class="question-controls"><button class="link-btn" type="button" data-hint>Hint</button>${S.points[id] ? '<span class="done-mark">✓ already earned</span>' : ""}</div><p class="feedback" role="status"></p></div>`;
      }).join("");
    };
    draw();
    el.addEventListener("click", (e) => {
      const card = e.target.closest(".question"); if (!card) return;
      const i = +card.dataset.i, it = list[i], fb = $(".feedback", card);
      if (e.target.closest("[data-hint]")) { fb.className = "feedback hint"; fb.textContent = `Hint: ${it.h}`; return; }
      const b = e.target.closest(".choice"); if (!b) return;
      if (b.dataset.j === "0") {
        b.classList.add("correct"); $$(".choice", card).forEach((x) => { x.disabled = true; });
        fb.className = "feedback correct"; fb.innerHTML = `✓ Correct. ${fmt(it.w)}`; point(`q-${key}-${i}`);
      } else { b.classList.add("incorrect"); b.disabled = true; fb.className = "feedback incorrect"; fb.textContent = `✗ Not this one. ${it.h}`; }
    });
  }

  /* ---------- typed gaps ---------- */
  const norm = (t) => t.toLowerCase().replace(/[’‘`´]/g, "'").replace(/[.,!?;:]+$/g, "").replace(/\s+/g, " ").trim();
  function gaps(el, key) {
    const list = GAPS[key];
    el.className = "w question-grid";
    el.innerHTML = list.map((it, i) => {
      const [a, b] = it.s.split("___");
      return `<form class="question gap-q" data-i="${i}" autocomplete="off"><p class="gap-s"><span class="q-n">${i + 1}</span>${esc(a)}<input type="text" aria-label="Missing words" spellcheck="false" autocapitalize="off">${esc(b)}</p>
        <div class="question-controls"><button class="button primary sm" type="submit">Check</button><button class="link-btn" type="button" data-hint>Hint</button><button class="link-btn" type="button" data-show>Answer</button></div><p class="feedback" role="status"></p></form>`;
    }).join("");
    el.addEventListener("submit", (e) => {
      e.preventDefault(); const f = e.target, it = list[+f.dataset.i], inp = $("input", f), fb = $(".feedback", f);
      if (!inp.value.trim()) { inp.focus(); return; }
      if (it.a.some((a) => norm(a) === norm(inp.value))) {
        inp.className = "ok"; fb.className = "feedback correct"; fb.textContent = `✓ Correct. ${it.w}`;
        if (!f.dataset.shown) point(`g-${key}-${f.dataset.i}`);
      } else { inp.className = "no"; fb.className = "feedback incorrect"; fb.textContent = `✗ Try again. ${it.h}`; }
    });
    el.addEventListener("click", (e) => {
      const f = e.target.closest("form"); if (!f) return; const it = list[+f.dataset.i], fb = $(".feedback", f);
      if (e.target.closest("[data-hint]")) { fb.className = "feedback hint"; fb.textContent = `Hint: ${it.h}`; }
      if (e.target.closest("[data-show]")) { f.dataset.shown = 1; fb.className = "feedback hint"; fb.innerHTML = `<strong>${esc(it.a[0])}</strong> · ${esc(it.w)}`; }
    });
  }

  /* ---------- drag into groups ---------- */
  function sort(el, key) {
    const g = SORTS[key], gid = `sort-${key}`; let st;
    const reset = () => { st = { order: shuffle(g.items.map((_, i) => i)), placed: {}, sel: null, err: 0, msg: "" }; };
    const draw = () => {
      const left = st.order.filter((i) => !(i in st.placed));
      el.className = "w game";
      el.innerHTML = `${gameHead(gid, g)}
        <div class="pool" aria-label="Cards to place">${left.map((i) => `<button type="button" class="chip ${st.sel === i ? "sel" : ""}" data-drag data-i="${i}">${esc(g.items[i][0])}</button>`).join("") || '<span class="pool-empty">All placed</span>'}</div>
        <p class="feedback ${st.cls || ""}" role="status">${st.msg || "Drag a card into a box. Or tap a card, then tap its box."}</p>
        <div class="boxes n${g.buckets.length}">${g.buckets.map(([b, t, s]) => `<div class="box box-${b}" data-drop="${b}" role="button" tabindex="0" aria-label="Box: ${esc(t)}"><strong>${esc(t)}</strong>${s ? `<small>${esc(s)}</small>` : ""}${Object.keys(st.placed).filter((i) => g.items[i][1] === b).map((i) => `<div class="placed">${esc(g.items[i][0])}${g.items[i][2] ? `<em>${esc(g.items[i][2])}</em>` : ""}</div>`).join("")}</div>`).join("")}</div>
        ${left.length ? "" : win(gid, st.err <= 1 ? 3 : st.err <= 3 ? 2 : 1, st.err ? `Finished with ${st.err} second ${st.err > 1 ? "tries" : "try"}.` : "Perfect, first time!")}
        <div class="game-actions"><button class="button quiet" type="button" data-again>↺ Play again</button></div>`;
    };
    const put = (i, b) => {
      if (g.items[i][1] === b) { st.placed[i] = b; st.sel = null; st.cls = "correct"; st.msg = `✓ ${esc(g.items[i][0])}${g.items[i][2] ? ` · ${esc(g.items[i][2])}` : ""}`; }
      else { st.err++; st.cls = "incorrect"; st.msg = `✗ “${esc(g.items[i][0])}” belongs somewhere else. Think again!`; }
      draw();
    };
    reset(); draw();
    dnd(el, (c, b) => put(+c.dataset.i, b.dataset.drop));
    const click = (e) => {
      if (e.target.closest("[data-again]")) { reset(); draw(); return; }
      const c = e.target.closest(".chip"); if (c) { const i = +c.dataset.i; st.sel = st.sel === i ? null : i; st.msg = st.sel === null ? "" : "Now tap the right box."; st.cls = ""; draw(); return; }
      const b = e.target.closest(".box"); if (b && st.sel !== null) put(st.sel, b.dataset.drop);
    };
    el.addEventListener("click", click);
    el.addEventListener("keydown", (e) => { if ((e.key === "Enter" || e.key === " ") && e.target.matches(".box")) { e.preventDefault(); click(e); } });
  }

  /* ---------- put in order ---------- */
  function order(el, key) {
    const g = ORDERS[key], gid = `order-${key}`; let st;
    const reset = () => { st = { seq: shuffleDiff(g.items.length), checks: 0, marks: null, done: false, shown: false }; };
    const draw = () => {
      el.className = "w game";
      el.innerHTML = `${gameHead(gid, g)}<ol class="order ${st.done ? "solved" : ""}">${st.seq.map((v, p) => `<li ${st.done ? "" : "data-drag data-drop"} data-p="${p}" class="${st.marks ? (st.marks[p] ? "good" : "bad") : ""}"><span class="grip" aria-hidden="true">${st.done ? p + 1 : "⠿"}</span><span class="o-text">${esc(g.items[v]).replace(/\n/g, "<br>")}</span>${st.done ? "" : `<span class="o-btns" data-nodrag><button type="button" data-mv="-1" aria-label="Move up" ${p ? "" : "disabled"}>▲</button><button type="button" data-mv="1" aria-label="Move down" ${p < st.seq.length - 1 ? "" : "disabled"}>▼</button></span>`}</li>`).join("")}</ol>
        <p class="feedback ${st.marks && !st.done ? "incorrect" : ""}" role="status">${st.marks && !st.done ? `${st.marks.filter(Boolean).length} of ${st.seq.length} in the right place. Move the others.` : ""}</p>
        ${st.done ? (st.shown ? `<div class="game-win">${esc(g.why)}</div>` : win(gid, st.checks <= 1 ? 3 : st.checks <= 3 ? 2 : 1, esc(g.why))) : ""}
        <div class="game-actions">${st.done ? "" : '<button class="button primary" type="button" data-check>Check the order</button><button class="button quiet" type="button" data-show>Show the order</button>'}<button class="button quiet" type="button" data-again>↺ Shuffle again</button></div>`;
    };
    const mv = (from, to) => { const [x] = st.seq.splice(from, 1); st.seq.splice(to, 0, x); st.marks = null; draw(); };
    reset(); draw();
    dnd(el, (a, b) => mv(+a.dataset.p, +b.dataset.p));
    el.addEventListener("click", (e) => {
      const m = e.target.closest("[data-mv]");
      if (m) { const p = +m.closest("li").dataset.p, d = +m.dataset.mv; mv(p, p + d); $$("li", el)[p + d]?.querySelector(`[data-mv="${d}"]`)?.focus(); }
      if (e.target.closest("[data-check]")) { st.checks++; st.marks = st.seq.map((v, i) => v === i); st.done = st.marks.every(Boolean); draw(); }
      if (e.target.closest("[data-show]")) { st.seq = g.items.map((_, i) => i); st.marks = null; st.done = true; st.shown = true; draw(); }
      if (e.target.closest("[data-again]")) { reset(); draw(); }
    });
  }

  /* ---------- word tiles ---------- */
  function scramble(el, key) {
    const list = SCRAMBLES[key], gid = `scramble-${key}`, g = { title: "Sentence builder", intro: "Tap the words in the right order. Tap a word in your sentence to send it back." };
    let n = 0, helps = 0, st;
    const load = () => { const w = list[n][0].split(" "); st = { w, pool: shuffleDiff(w.length), line: [], ok: false, msg: "" }; };
    const draw = (shake) => {
      const last = n === list.length - 1;
      el.className = "w game";
      el.innerHTML = `${gameHead(gid, g)}<p class="scr-fr"><span class="pill pill-fr">FR</span> <span lang="fr">${esc(list[n][1])}</span> <small>${n + 1} / ${list.length}</small></p>
        <div class="scr-line ${st.ok ? "solved" : ""} ${shake ? "shake" : ""}">${st.line.map((i, p) => `<button type="button" class="scr-tile in" data-out="${p}" ${st.ok ? "disabled" : ""}>${esc(st.w[i])}</button>`).join("") || '<span class="scr-placeholder">Your sentence…</span>'}</div>
        <div class="scr-pool">${st.pool.filter((i) => !st.line.includes(i)).map((i) => `<button type="button" class="scr-tile" data-in="${i}">${esc(st.w[i])}</button>`).join("")}</div>
        <p class="feedback ${st.ok ? "correct" : "hint"}" role="status">${st.msg}</p>
        ${st.ok && last ? win(gid, helps <= 1 ? 3 : helps <= 4 ? 2 : 1, "All the sentences are built. Say them aloud once more!") : ""}
        <div class="game-actions">${st.ok ? `${sayBtn(list[n][0], "", "▶ Listen")}${last ? "" : '<button class="button primary" type="button" data-next>Next sentence →</button>'}` : '<button class="button quiet" type="button" data-hint>Give me the next word</button>'}<button class="button quiet" type="button" data-again>↺ Start again</button></div>`;
    };
    const test = () => {
      if (st.line.length < st.w.length) { draw(); return; }
      st.ok = st.line.every((i, p) => st.w[i] === st.w[p]);
      if (st.ok) { st.msg = "✓ Exactly right."; draw(); } else { helps++; const good = st.line.findIndex((i, p) => st.w[i] !== st.w[p]); st.msg = `Good up to word ${good}. Send the rest back and continue.`; draw(true); }
    };
    load(); draw();
    el.addEventListener("click", (e) => {
      const a = e.target.closest("[data-in]"), b = e.target.closest("[data-out]");
      if (a) { st.line.push(+a.dataset.in); st.msg = ""; test(); }
      if (b) { st.line.splice(+b.dataset.out, 1); draw(); }
      if (e.target.closest("[data-hint]")) {
        helps++; let p = st.line.findIndex((i, k) => st.w[i] !== st.w[k]); if (p < 0) p = st.line.length; st.line = st.line.slice(0, p);
        const i = st.pool.find((x) => !st.line.includes(x) && st.w[x] === st.w[p]); if (i !== undefined) st.line.push(i); st.msg = ""; test();
      }
      if (e.target.closest("[data-next]")) { n++; load(); draw(); }
      if (e.target.closest("[data-again]")) { n = 0; helps = 0; load(); draw(); }
    });
  }

  /* ---------- memory ---------- */
  function memory(el, key) {
    const g = MEMORIES[key], gid = `memory-${key}`; let st;
    const reset = () => { const p = shuffle(g.pairs.map((_, i) => i)).slice(0, 6); st = { cards: shuffle(p.flatMap((i) => [[i, 0], [i, 1]])), up: [], ok: [], moves: 0, lock: false }; };
    const draw = () => {
      const done = st.ok.length === 6;
      el.className = "w game";
      el.innerHTML = `${gameHead(gid, g)}<div class="memory-grid">${st.cards.map(([i, s], c) => { const m = st.ok.includes(i), up = m || st.up.includes(c); return `<button type="button" class="memory-card ${up ? "up" : ""} ${m ? "matched" : ""} side-${s}" data-c="${c}" ${m ? "disabled" : ""} aria-label="${up ? esc(g.pairs[i][s]) : `Card ${c + 1}`}"><span class="memory-back">?</span><span class="memory-face">${esc(g.pairs[i][s])}</span></button>`; }).join("")}</div>
        <p class="feedback" role="status">${st.moves} moves · ${st.ok.length} / 6 pairs</p>${done ? win(gid, st.moves <= 11 ? 3 : st.moves <= 16 ? 2 : 1, `All pairs found in ${st.moves} moves.`) : ""}
        <div class="game-actions"><button class="button quiet" type="button" data-again>↺ New cards</button></div>`;
    };
    reset(); draw();
    el.addEventListener("click", (e) => {
      if (e.target.closest("[data-again]")) { reset(); draw(); return; }
      const c = e.target.closest(".memory-card"); if (!c || st.lock) return; const k = +c.dataset.c;
      if (st.up.includes(k)) return; st.up.push(k);
      if (st.up.length === 2) {
        st.moves++; const [a, b] = st.up; const mine = st;
        if (st.cards[a][0] === st.cards[b][0]) { st.ok.push(st.cards[a][0]); st.up = []; } else { st.lock = true; setTimeout(() => { mine.up = []; mine.lock = false; if (st === mine) draw(); }, 1100); }
      }
      draw();
    });
  }

  /* ---------- timed choices ---------- */
  function rush(el, key) {
    const g = RUSHES[key], gid = `rush-${key}`; let st = null, t = null, timed = true;
    const idle = () => { el.className = "w game"; el.innerHTML = `${gameHead(gid, g)}<div class="rush-start"><button class="button primary big" type="button" data-go="1">▶ Start the clock</button><button class="button" type="button" data-go="0">Play without a timer</button></div>`; };
    const stop = () => { clearInterval(t); t = null; };
    const ask = () => {
      const it = g.items[st.seq[st.n]]; st.open = true; st.left = g.secs; st.opts = shuffle([0, 1, 2]);
      el.innerHTML = `${gameHead(gid, g)}<div class="rush-bar"><span>${st.n + 1} / ${st.seq.length}</span><span>Streak ${st.streak}</span><span class="rush-clock">${timed ? g.secs : "∞"}</span></div>${timed ? `<div class="pitch-bar"><i style="width:100%"></i></div>` : ""}
        <p class="rush-q">${esc(it[0])}</p><div class="rally-options">${st.opts.map((o) => `<button type="button" class="rally-opt" data-o="${o}">${esc(it[1 + o])}</button>`).join("")}</div><div class="rush-fb" role="status"></div>`;
      stop();
      if (timed) t = setInterval(() => {
        if (!el.offsetParent) return; /* paused while another page is open */
        st.left--; const c = $(".rush-clock", el); if (c) c.textContent = st.left; const i = $(".pitch-bar i", el); if (i) i.style.width = `${(st.left / g.secs) * 100}%`;
        if (st.left <= 0) answer(-1);
      }, 1000);
    };
    const answer = (o) => {
      if (!st.open) return; st.open = false; stop();
      const it = g.items[st.seq[st.n]], ok = o === 0;
      if (ok) { st.good++; st.streak++; st.best = Math.max(st.best, st.streak); } else st.streak = 0;
      $$(".rally-opt", el).forEach((b) => { b.disabled = true; if (b.dataset.o === "0") b.classList.add("good"); else if (+b.dataset.o === o) b.classList.add("bad"); });
      $(".rush-fb", el).innerHTML = `<p class="feedback ${ok ? "correct" : "incorrect"}">${ok ? "✓ Yes!" : o < 0 ? "⏱ Time!" : "✗ Look at the green answer."} ${esc(it[4])}</p><button class="button primary" type="button" data-next>${st.n + 1 < st.seq.length ? "Next →" : "See my result"}</button>`;
      $("[data-next]", el).focus({ preventScroll: true });
    };
    const end = () => { const r = st.good / st.seq.length; el.innerHTML = `${gameHead(gid, g)}${win(gid, r >= 0.9 ? 3 : r >= 0.6 ? 2 : 1, `${st.good} / ${st.seq.length} correct · best streak ${st.best}.`)}<div class="game-actions"><button class="button primary" type="button" data-go="1">↺ Play again</button><button class="button" type="button" data-go="0">Play without a timer</button></div>`; };
    idle();
    el.addEventListener("click", (e) => {
      const go = e.target.closest("[data-go]"); if (go) { timed = go.dataset.go === "1"; st = { seq: shuffle(g.items.map((_, i) => i)).slice(0, 10), n: 0, good: 0, streak: 0, best: 0 }; ask(); return; }
      const o = e.target.closest(".rally-opt"); if (o) { answer(+o.dataset.o); return; }
      if (e.target.closest("[data-next]")) { st.n++; if (st.n < st.seq.length) ask(); else end(); }
    });
  }

  /* ---------- email doctor ---------- */
  function hunt(el, key) {
    const g = HUNTS[key], gid = `hunt-${key}`, bad = g.parts.filter(Array.isArray).length; let found = new Set(), miss = 0, msg = "";
    const draw = () => {
      const done = found.size === bad;
      el.className = "w game";
      el.innerHTML = `${gameHead(gid, g)}<div class="hunt-top"><span><strong>${found.size}</strong> / ${bad} cured</span><span>${miss} false alarm${miss === 1 ? "" : "s"}</span></div>
        <div class="mail-paper hunt">${g.parts.map((p, i) => Array.isArray(p) ? (found.has(i) ? `<span class="cured"><del>${esc(p[0])}</del> <ins>${esc(p[1])}</ins></span>` : `<span class="seg" role="button" tabindex="0" data-i="${i}">${esc(p[0])}</span>`) : /\w/.test(p) ? `<span class="seg" role="button" tabindex="0" data-ok>${esc(p)}</span>` : esc(p).replace(/\n/g, "<br>")).join("")}</div>
        <p class="feedback" role="status">${msg}</p>${done ? win(gid, miss <= 1 ? 3 : miss <= 3 ? 2 : 1, "The patient is in excellent health. Now read the new email aloud.") : ""}
        <div class="game-actions">${done ? "" : '<button class="button quiet" type="button" data-hint>Cure one for me</button>'}<button class="button quiet" type="button" data-again>↺ Start again</button></div>`;
    };
    const cure = (i) => { found.add(i); msg = `<span class="ok-t">✓ ${esc(g.parts[i][1])}</span> · ${esc(g.parts[i][2])}`; draw(); };
    draw();
    const act = (e) => {
      if (e.target.closest("[data-again]")) { found = new Set(); miss = 0; msg = ""; draw(); return; }
      if (e.target.closest("[data-hint]")) { miss++; cure(g.parts.findIndex((p, i) => Array.isArray(p) && !found.has(i))); return; }
      const s = e.target.closest(".seg"); if (!s) return;
      if ("ok" in s.dataset) { miss++; msg = "This part is healthy. Keep looking!"; draw(); } else cure(+s.dataset.i);
    };
    el.addEventListener("click", act);
    el.addEventListener("keydown", (e) => { if ((e.key === "Enter" || e.key === " ") && e.target.matches(".seg")) { e.preventDefault(); act(e); } });
  }

  /* ---------- drag words into a text ---------- */
  function bank(el, key) {
    const g = BANKS[key], gid = `bank-${key}`, parts = g.text.split(/\[\[(.+?)\]\]/), answers = parts.filter((_, i) => i % 2), words = [...answers, ...g.extra]; let st;
    const reset = () => { st = { order: shuffle(words.map((_, i) => i)), slot: {}, sel: null, checks: 0, marks: null, done: false }; };
    const draw = () => {
      const used = Object.values(st.slot); let s = -1;
      el.className = "w game";
      el.innerHTML = `${gameHead(gid, g)}<div class="pool">${st.order.filter((i) => !used.includes(i)).map((i) => `<button type="button" class="chip ${st.sel === i ? "sel" : ""}" data-drag data-i="${i}">${esc(words[i])}</button>`).join("")}</div>
        <p class="bank-text">${parts.map((p, i) => { if (i % 2 === 0) return esc(p); s++; const w = st.slot[s]; const m = st.marks?.[s]; return `<button type="button" class="slot ${w !== undefined ? "full" : ""} ${m === true ? "good" : m === false ? "bad" : ""}" data-drop="${s}" ${w !== undefined && m !== true ? `data-drag data-i="${w}"` : ""} ${m === true ? "disabled" : ""}>${w !== undefined ? esc(words[w]) : "&nbsp;"}</button>`; }).join("")}</p>
        <p class="feedback ${st.marks && !st.done ? "incorrect" : ""}" role="status">${st.marks && !st.done ? "The green words are locked. Try the others again." : "Drag a word into a gap. Or tap a word, then tap a gap."}</p>
        ${st.done ? win(gid, st.checks <= 1 ? 3 : st.checks <= 3 ? 2 : 1, "Now read the whole text aloud, with energy.") : ""}
        <div class="game-actions">${st.done ? sayBtn(g.text.replace(/\[\[|\]\]/g, ""), "", "▶ Listen") : `<button class="button primary" type="button" data-check ${Object.keys(st.slot).length === answers.length ? "" : "disabled"}>Check</button>`}<button class="button quiet" type="button" data-again>↺ Start again</button></div>`;
    };
    const put = (w, s) => { if (st.marks?.[s] === true) return; for (const k of Object.keys(st.slot)) if (st.slot[k] === w) delete st.slot[k]; st.slot[s] = w; st.sel = null; if (st.marks) st.marks[s] = null; draw(); };
    reset(); draw();
    dnd(el, (c, s) => put(+c.dataset.i, +s.dataset.drop));
    el.addEventListener("click", (e) => {
      if (e.target.closest("[data-again]")) { reset(); draw(); return; }
      if (e.target.closest("[data-check]")) { st.checks++; st.marks = answers.map((a, i) => words[st.slot[i]] === a); answers.forEach((_, i) => { if (!st.marks[i]) delete st.slot[i]; }); st.done = st.marks.every(Boolean); if (!st.done) st.marks = st.marks.map((m) => (m ? true : null)); draw(); return; }
      const c = e.target.closest(".chip"); if (c) { st.sel = st.sel === +c.dataset.i ? null : +c.dataset.i; draw(); return; }
      const s = e.target.closest(".slot"); if (s) { const k = +s.dataset.drop; if (st.sel !== null) put(st.sel, k); else if (st.slot[k] !== undefined) { delete st.slot[k]; draw(); } }
    });
  }

  /* ---------- menus in a text ---------- */
  function cloze(el, key) {
    const g = CLOZES[key], gid = `cloze-${key}`, parts = g.text.split(/\[\[(.+?)\]\]/); let checks = 0;
    const draw = () => {
      checks = 0; el.className = "w game"; let n = 0;
      el.innerHTML = `${gameHead(gid, g)}<div class="mail-paper cloze">${parts.map((p, i) => { if (i % 2 === 0) return esc(p).replace(/\n/g, "<br>"); const o = p.split("|"); n++; return `<select aria-label="Gap ${n}"><option value="">choose…</option>${shuffle(o.map((x, j) => [x, j])).map(([x, j]) => `<option value="${j}">${esc(x)}</option>`).join("")}</select>`; }).join("")}</div>
        <p class="feedback" role="status"></p><div class="cz-win"></div><div class="game-actions"><button class="button primary" type="button" data-check>Check my email</button><button class="button quiet" type="button" data-show>Show the answers</button><button class="button quiet" type="button" data-again>↺ Start again</button></div>`;
    };
    draw();
    el.addEventListener("click", (e) => {
      const sel = $$("select", el), fb = $(".feedback", el);
      if (e.target.closest("[data-check]")) {
        checks++; let ok = 0; sel.forEach((s) => { const r = s.value === "0"; s.classList.toggle("ok", r); s.classList.toggle("no", !r); s.disabled = r; if (r) ok++; });
        fb.className = `feedback ${ok === sel.length ? "correct" : "incorrect"}`; fb.textContent = `${ok} / ${sel.length} correct.${ok === sel.length ? "" : " Change the pink ones."}`;
        if (ok === sel.length) $(".cz-win", el).innerHTML = win(gid, checks <= 1 ? 3 : checks <= 3 ? 2 : 1, "Ready to send!");
      }
      if (e.target.closest("[data-show]")) { checks = 9; sel.forEach((s) => { s.value = "0"; s.className = "ok"; s.disabled = true; }); fb.className = "feedback hint"; fb.textContent = "Read it aloud, then start again without help."; }
      if (e.target.closest("[data-again]")) draw();
    });
  }

  /* ---------- phrases, vocabulary, toolkit ---------- */
  const phraseId = (k, i) => `${k}:${i}`;
  const phraseRow = (k, i) => {
    const [, en, fr, v, lv] = PHRASES[k][i], id = phraseId(k, i), on = S.toolkit.includes(id);
    return `<li class="phrase"><button type="button" class="keep ${on ? "on" : ""}" data-keep="${id}" aria-pressed="${on}" title="Keep in my toolkit" aria-label="Keep in my toolkit">${on ? "★" : "☆"}</button><div><p>${fmt(en)} ${pill(v)}${lv === 2 ? '<span class="pill pill-c1">polished</span>' : ""}</p>${frP(fr)}</div>${sayBtn(en.replace(/…/g, "").replace(/\(.*?\)/g, "").replace(" / ", ". "), v)}</li>`;
  };
  function phrases(el, key) {
    const cats = [...new Set(PHRASES[key].map((p) => p[0]))];
    el.className = "w phrase-cols";
    el.innerHTML = cats.map((c) => `<section class="phrase-card"><h4>${esc(c)}</h4><ul>${PHRASES[key].map((p, i) => (p[0] === c ? phraseRow(key, i) : "")).join("")}</ul></section>`).join("");
  }
  function vocab(el, key) {
    el.className = "w topic-vocab";
    el.innerHTML = VOCAB[key].map(([w, fr, def, ex, tip]) => `<details class="topic-word"><summary><strong>${esc(w)}</strong>${`<span class="word-fr fr-inline" lang="fr">${esc(fr)}</span>`}</summary><div class="vocab-block"><span class="vocab-label">Meaning</span><p>${esc(def)}</p></div><div class="vocab-block example"><span class="vocab-label">Example</span><p>${esc(ex)} ${sayBtn(ex)}</p></div>${tip ? `<p class="vocab-tip">${esc(tip)}</p>` : ""}</details>`).join("");
  }
  function phrasebook(el) {
    let phase = "all", v = "all", q = "";
    el.innerHTML = `<div class="pb-tools"><label>Search<input type="search" id="pb-q" placeholder="English or French…"></label><label>Meeting phase<select id="pb-p"><option value="all">All phases</option>${Object.entries(PHASE_NAMES).map(([k, n]) => `<option value="${k}">${n}</option>`).join("")}<option value="kit">★ My toolkit</option></select></label><label>English<select id="pb-v"><option value="all">US + UK</option><option value="US">US only</option><option value="UK">UK only</option></select></label></div><p class="feedback" role="status" id="pb-n"></p><ul class="phrase-list" id="pb-l"></ul>`;
    const draw = () => {
      const rows = []; for (const k of Object.keys(PHRASES)) PHRASES[k].forEach((p, i) => { if ((phase === "all" || phase === k || (phase === "kit" && S.toolkit.includes(phraseId(k, i)))) && (v === "all" || p[3] === v) && (!q || (plain(p[1]) + p[2]).toLowerCase().includes(q))) rows.push(phraseRow(k, i)); });
      $("#pb-l", el).innerHTML = rows.join(""); $("#pb-n", el).textContent = rows.length ? `${rows.length} phrases` : phase === "kit" ? "Your toolkit is empty for now. Tap ☆ next to a phrase to keep it." : "No phrase matches. Try another word.";
    };
    el.addEventListener("input", () => { phase = $("#pb-p", el).value; v = $("#pb-v", el).value; q = $("#pb-q", el).value.trim().toLowerCase(); draw(); });
    draw(); el.refresh = draw;
  }

  /* ---------- time-zone desk ---------- */
  const ORD = ["", "first", "second", "third", "fourth", "fifth", "sixth", "seventh", "eighth", "ninth", "tenth", "eleventh", "twelfth", "thirteenth", "fourteenth", "fifteenth", "sixteenth", "seventeenth", "eighteenth", "nineteenth", "twentieth", "twenty-first", "twenty-second", "twenty-third", "twenty-fourth", "twenty-fifth", "twenty-sixth", "twenty-seventh", "twenty-eighth", "twenty-ninth", "thirtieth", "thirty-first"];
  const zoneParts = (ms, tz) => Object.fromEntries(new Intl.DateTimeFormat("en-GB", { timeZone: tz, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(ms).map((p) => [p.type, p.value]));
  const offset = (ms, tz) => { const p = zoneParts(ms, tz); return (Date.UTC(+p.year, p.month - 1, +p.day, +p.hour, +p.minute) - ms) / 60000; };
  function toUTC(date, time, tz) { const [y, m, d] = date.split("-").map(Number), [h, mi] = time.split(":").map(Number); const guess = Date.UTC(y, m - 1, d, h, mi); let ms = guess - offset(guess, tz) * 60000; ms = guess - offset(ms, tz) * 60000; return ms; }
  function timezone(el) {
    const Z = [["France", "Europe/Paris", "UK"], ["United Kingdom", "Europe/London", "UK"], ["Ohio · New York (ET)", "America/New_York", "US"], ["Texas · Chicago (CT)", "America/Chicago", "US"], ["California (PT)", "America/Los_Angeles", "US"]];
    el.className = "w tz";
    el.innerHTML = `<div class="tz-in"><label>Date<input type="date" value="2027-01-14"></label><label>Time in France<input type="time" value="15:00"></label><div class="tz-quick"><span>Try:</span>${[["2027-01-14", "14 Jan"], ["2027-03-09", "9 Mar"], ["2027-03-16", "16 Mar (trap!)"], ["2027-07-06", "6 Jul"]].map(([d, t]) => `<button type="button" class="button quiet" data-d="${d}">${t}</button>`).join("")}</div></div><div class="tz-out" aria-live="polite"></div>`;
    const draw = () => {
      const d = $("input[type=date]", el).value, t = $("input[type=time]", el).value, out = $(".tz-out", el); if (!d || !t) { out.textContent = "Choose a date and a time."; return; }
      const ms = toUTC(d, t, "Europe/Paris"), gap = (offset(ms, "Europe/Paris") - offset(ms, "America/New_York")) / 60;
      const cards = Z.map(([n, tz, v]) => {
        const p = zoneParts(ms, tz), h = +p.hour, ok = h >= 9 && h < 17 ? "ok" : h >= 7 && h < 19 ? "edge" : "out", h12 = ((h + 11) % 12) + 1, day = new Date(Date.UTC(+p.year, p.month - 1, +p.day));
        const wd = day.toLocaleDateString("en-GB", { weekday: "long", timeZone: "UTC" }), mo = day.toLocaleDateString("en-GB", { month: "long", timeZone: "UTC" });
        const time = v === "US" ? `${h12}:${p.minute} ${h < 12 ? "a.m." : "p.m."}` : `${h12}.${p.minute} ${h < 12 ? "am" : "pm"}`;
        return `<div class="tz-card tz-${ok}"><span class="tz-city">${n}</span><strong>${time}</strong><span class="tz-date">${v === "US" ? `${wd}, ${mo} ${+p.day}` : `${wd} ${+p.day} ${mo}`}</span><small>${ok === "ok" ? "● office hours" : ok === "edge" ? "◐ early or late" : "○ outside office hours"}</small></div>`;
      }).join("");
      const [y, m, dd] = d.split("-").map(Number), mon = new Date(Date.UTC(y, m - 1, dd)).toLocaleDateString("en-GB", { month: "long", timeZone: "UTC" }), wd = new Date(Date.UTC(y, m - 1, dd)).toLocaleDateString("en-GB", { weekday: "long", timeZone: "UTC" });
      out.innerHTML = `<div class="tz-cards">${cards}</div><p class="tz-gap ${gap === 6 ? "" : "warn"}">${gap === 6 ? "France is <strong>6 hours</strong> ahead of Eastern Time on this date." : `Careful! On this date, France is only <strong>${gap} hours</strong> ahead of Eastern Time. The US and Europe don’t change their clocks on the same weekend.`}</p>
        <div class="tz-say"><div><span class="pill pill-us">US</span> <strong>${mon} ${dd}, ${y}</strong> · ${m}/${dd}/${y}<br>“${mon} ${ORD[dd]}” ${sayBtn(`${wd}, ${mon} ${ORD[dd]}`, "US")}</div><div><span class="pill pill-uk">UK</span> <strong>${dd} ${mon} ${y}</strong> · ${String(dd).padStart(2, "0")}/${String(m).padStart(2, "0")}/${y}<br>“the ${ORD[dd]} of ${mon}” ${sayBtn(`${wd} the ${ORD[dd]} of ${mon}`, "UK")}</div></div>`;
    };
    el.addEventListener("input", draw);
    el.addEventListener("click", (e) => { const b = e.target.closest("[data-d]"); if (b) { $("input[type=date]", el).value = b.dataset.d; draw(); } });
    draw();
  }

  /* ---------- email anatomy ---------- */
  function anatomy(el) {
    const st = { v: "us", who: "team", f: "video", b: "purpose" };
    const opt = (k, list) => `<div class="seg-group" role="group">${list.map(([x, t]) => `<button type="button" data-k="${k}" data-x="${x}" aria-pressed="${st[k] === x}">${t}</button>`).join("")}</div>`;
    const textOf = (b) => {
      let t = b[st.v];
      if (st.f === "face") { if (b.id === "subject") t = EMAIL.faceSubject[st.v]; if (b.id === "request") t = EMAIL.faceRequest[st.v]; if (b.id === "rsvp") t = EMAIL.faceRsvp[st.v]; if (b.id === "closing") t = st.v === "us" ? "[k|Looking forward to] [v|welcoming] you." : "I [k|look forward to] [v|welcoming] you."; }
      if (typeof t === "object") t = t[st.who] || t[st.f];
      return t.replace("{format}", st.f === "face" ? EMAIL.faceWhat : EMAIL.videoWhat);
    };
    const draw = () => {
      const cur = EMAIL.blocks.find((b) => b.id === st.b);
      el.className = "w anatomy";
      el.innerHTML = `<div class="an-ctrl"><div><span>English</span>${opt("v", [["us", "US"], ["uk", "UK"]])}</div><div><span>Reader</span>${opt("who", [["team", "A team"], ["friend", "A colleague I know"], ["name", "Name known, first contact"], ["unknown", "No name"]])}</div><div><span>Meeting</span>${opt("f", [["video", "Video call"], ["face", "Face-to-face"]])}</div></div>
        <div class="an-main"><div class="mail-paper">${EMAIL.blocks.map((b, i) => `<button type="button" class="an-block ${st.b === b.id ? "on" : ""}" data-b="${b.id}"><span class="an-lab">${i + 1} · ${b.label}</span><span>${fmt(textOf(b))}</span></button>`).join("")}</div>
        <aside class="an-side"><p class="game-kicker">${esc(cur.label)}</p><p class="an-job">${esc(cur.job)}</p><h5>Other good options</h5><ul>${cur.alts.map((a) => `<li>${esc(a)}</li>`).join("")}</ul><div class="actions">${sayBtn(textOf(cur), st.v.toUpperCase(), "▶ Listen")}<button class="button quiet" type="button" data-copy>Copy the whole email</button></div></aside></div>`;
    };
    draw();
    el.addEventListener("click", (e) => {
      const k = e.target.closest("[data-k]"), b = e.target.closest("[data-b]");
      if (k) { st[k.dataset.k] = k.dataset.x; draw(); } else if (b) { st.b = b.dataset.b; draw(); }
      if (e.target.closest("[data-copy]")) copy(EMAIL.blocks.map((x) => (x.id === "subject" ? "Subject: " : "") + plain(textOf(x))).join("\n\n"));
    });
  }

  /* ---------- models at two levels ---------- */
  const models = (b2, c1, label = "Show the two models") => `<details class="models"><summary>${label}</summary><div class="model-pair"><article class="model lv-b2"><header><span class="lv">Level 1 · B2 · Clear</span>${sayBtn(b2)}</header><p>${fmt(b2)}</p></article><article class="model lv-c1"><header><span class="lv">Level 2 · C1 · Polished</span>${sayBtn(c1)}</header><p>${fmt(c1)}</p></article></div></details>`;

  /* ---------- writing studio with live coach ---------- */
  const MONTH = "(january|february|march|april|may|june|july|august|september|october|november|december)";
  const CHECKS = {
    greet: ["A greeting", /(^|\n)\s*(hi|hello|dear|good (morning|afternoon))\b/i], greetF: ["“Dear Ms Brooks,”", /dear ms\.? brooks,/i], greetU: ["A greeting to a team or department", /dear [^\n]*(team|department|sir or madam|colleagues)/i],
    purpose: ["Why you’re writing", /(writing to|like to (invite|set up|arrange|organi[sz]e)|(aim|purpose|goal) of|getting in touch|contacting you|set up a|could we|approval|invite you|would it be possible)/i],
    date: ["A date with the month in words", new RegExp(`\\b(\\d{1,2}(st|nd|rd|th)?( of)? ${MONTH}|${MONTH} \\d{1,2})`, "i")], zone: ["A time zone", /\b(ET|EST|eastern|CET|paris|UK time|GMT|your time|my time)\b/i],
    request: ["A polite request", /(could|would) you|appreciate it if|grateful if|would you mind|please/i], deadline: ["A deadline with “by”", new RegExp(`\\bby\\s+(the |close|cob|eod|end|noon|tomorrow|mon|tue|wed|thu|fri|${MONTH}|\\d)`, "i")],
    close: ["A sign-off", /(best regards|kind regards|warm regards|\bregards|best,|thanks,|many thanks|sincerely|all the best|best wishes)/i], closeF: ["A formal British sign-off", /(yours sincerely|kind regards)/i],
    thanks: ["A thank-you", /thank/i], decision: ["The decision", /(agreed|decided|to confirm|going ahead|go ahead|approved|will start|will run)/i], short: ["25 to 70 words", (t) => { const n = words(t); return n >= 25 && n <= 70; }]
  };
  const words = (t) => (t.trim().match(/\S+/g) || []).length;
  const TIPS = [[/\b\d{1,2}\/\d{1,2}(\/\d{2,4})?\b/, "Write the month as a word: numbers are read differently in the US and the UK."], [/\binformations\b/i, "“Information” has no plural."], [/\bdiscuss about\b/i, "discuss + topic, without “about”."], [/look(ing)? forward to (hear|speak|meet|see|talk|work|welcome)\b/i, "look forward to + -ing: “look forward to hearing”."], [/suggest (you )?to\b/i, "suggest + -ing, or “I suggest (that) we…”."], [/\bcordially\b/i, "“Best regards” sounds more natural than “Cordially”."], [/\bassist (to|at)\b/i, "assister à = attend."], [/\b(send|answer|reply|confirm)[^.\n]{0,60} until\b/i, "For a deadline, use “by”, not “until”."], [/\bfor (invite|inviting|ask|asking)\b/i, "Purpose = to + verb: “to invite”."], [/\bplanning\b/i, "un planning = a schedule."], [/\bthe (monday|tuesday|wednesday|thursday|friday) \d/i, "on Thursday, January 14 (no “the” before the day)."]];
  function write(el, key) {
    const list = WRITES[key]; let n = 0;
    const draw = () => {
      const w = list[n], id = `${key}-${w.id}`;
      el.className = "w studio";
      el.innerHTML = `${list.length > 1 ? `<div class="scenario-list">${list.map((x, i) => `<button type="button" class="scenario-button" data-n="${i}" aria-pressed="${i === n}"><strong>${esc(x.title)}</strong><span>${esc(x.who)}</span></button>`).join("")}</div>` : ""}
        <div class="st-brief"><p class="game-kicker">YOUR MISSION</p><p>${esc(w.task)}</p></div>
        <div class="st-main"><div><label for="d-${id}">Your email</label><textarea id="d-${id}" rows="13" placeholder="Subject: …" spellcheck="true" lang="en">${esc(S.drafts[id] || "")}</textarea><div class="actions"><output class="wc"></output><button class="button quiet" type="button" data-copy>Copy my email</button><button class="button quiet" type="button" data-clear>Clear</button></div></div>
        <aside class="coach"><p class="game-kicker">LIVE COACH</p><ul></ul><div class="coach-tips"></div><p class="coach-note">The coach looks for key elements. Tisha checks the rest!</p></aside></div>${models(w.b2, w.c1)}`;
      coach();
    };
    const coach = () => {
      const w = list[n], t = $("textarea", el).value; $(".wc", el).textContent = `${words(t)} words`;
      $(".coach ul", el).innerHTML = w.checks.map((c) => { const [lab, r] = CHECKS[c], ok = typeof r === "function" ? r(t) : r.test(t); return `<li class="${ok ? "ok" : ""}"><span aria-hidden="true">${ok ? "✓" : "○"}</span> ${lab}</li>`; }).join("");
      const tips = TIPS.filter(([r]) => r.test(t)); $(".coach-tips", el).innerHTML = tips.map(([, m]) => `<p>💡 ${m}</p>`).join("");
    };
    draw();
    el.addEventListener("input", (e) => { if (e.target.matches("textarea")) { S.drafts[`${key}-${list[n].id}`] = e.target.value; save(); coach(); } });
    el.addEventListener("click", (e) => {
      const b = e.target.closest("[data-n]"); if (b) { n = +b.dataset.n; draw(); }
      if (e.target.closest("[data-copy]")) copy($("textarea", el).value);
      if (e.target.closest("[data-clear]") && $("textarea", el).value && confirm("Clear this draft?")) { delete S.drafts[`${key}-${list[n].id}`]; save(); draw(); }
    });
  }

  /* ---------- inbox ---------- */
  function inbox(el) {
    let n = 0;
    const draw = () => {
      const m = INBOX[n], p = person(m.from), id = `inbox-${n}`;
      el.className = "w inbox";
      el.innerHTML = `<div class="in-list" role="group" aria-label="Messages">${INBOX.map((x, i) => { const q = person(x.from); return `<button type="button" data-n="${i}" aria-pressed="${i === n}">${avatar(x.from)}<span><strong>${esc(q.name)}</strong><small>${esc(x.subj)}</small></span>${S.points[`q-inbox${i}-0`] ? '<em>✓</em>' : ""}</button>`; }).join("")}</div>
        <div class="in-read"><div class="mail-paper"><header class="mail-head">${avatar(m.from)}<div><strong>${esc(p.full || p.name)}</strong> ${pill(p.v)}<br><small>${esc(p.role)}${p.place ? ` · ${esc(p.place)}` : ""} · ${esc(m.time)}</small></div></header><h4>${esc(m.subj)}</h4><p>${fmt(m.body)}</p>${sayBtn(m.body, p.v, "▶ Listen")}</div>
        <h4 class="in-h"><span class="q-n">1</span>Read between the lines</h4><div class="in-q"></div>
        <h4 class="in-h"><span class="q-n">2</span>Reply</h4><p>${esc(m.task)}</p><textarea rows="7" aria-label="Your reply" placeholder="Hi…" lang="en">${esc(S.drafts[id] || "")}</textarea>${models(m.b2, m.c1)}</div>`;
      quiz($(".in-q", el), `inbox${n}`, [m.q]);
    };
    draw();
    el.addEventListener("input", (e) => { if (e.target.matches("textarea")) { S.drafts[`inbox-${n}`] = e.target.value; save(); } });
    el.addEventListener("click", (e) => { const b = e.target.closest(".in-list [data-n]"); if (b) { n = +b.dataset.n; draw(); } });
  }

  /* ---------- listening scenes ---------- */
  function scene(el, key) {
    const sc = SCENES[key]; el.className = "w scene";
    el.innerHTML = `<div class="sc-head"><div><h4>${esc(sc.title)}</h4><p>${esc(sc.intro)}</p></div><button class="button primary" type="button" data-play>▶ Play the scene</button></div>
      <div class="sc-cast">${[...new Set(sc.lines.map((l) => l[0]))].map((w) => `<div class="sc-p" data-w="${w}">${avatar(w)}<span>${CAST[w].name}</span>${w === "thomas" ? "" : pill(CAST[w].v)}</div>`).join("")}</div>
      <details class="transcript"><summary>Open the script</summary><ol>${sc.lines.map(([w, t]) => `<li data-l>${avatar(w)}<p><strong>${CAST[w].name}</strong> ${esc(t)}</p>${`<button class="say" type="button" data-one aria-label="Listen to this line">▶</button>`}</li>`).join("")}</ol></details><div class="sc-q"></div>`;
    if (sc.qs.length) quiz($(".sc-q", el), `scene-${key}`, sc.qs);
    const line = ([w, t]) => ({ text: t, lang: langOf(CAST[w].v), sex: CAST[w].sex });
    const mark = (i) => { $$(".sc-p", el).forEach((p) => p.classList.toggle("talk", i >= 0 && p.dataset.w === sc.lines[i][0])); $$("[data-l]", el).forEach((l, k) => l.classList.toggle("talk", k === i)); };
    el.addEventListener("click", (e) => {
      const p = e.target.closest("[data-play]"); if (p) speak(p, sc.lines.map(line), mark, () => mark(-1));
      const o = e.target.closest("[data-one]"); if (o) { const i = $$("[data-one]", el).indexOf(o); speak(o, [line(sc.lines[i])]); }
    });
  }
  function actions(el) {
    const gid = "actions-main"; let tries = 0;
    const opts = (k) => `<option value="">choose…</option>${shuffle(ACTIONS.map((a) => a[k])).map((x) => `<option>${esc(x)}</option>`).join("")}`;
    const draw = () => { tries = 0; el.className = "w game"; el.innerHTML = `${gameHead(gid, { title: "Minutes hunter", intro: "Complete the action table from Scene 3. Who does what, by when?" })}<div class="table-wrap"><table class="us-uk act"><thead><tr><th>Owner</th><th>Action</th><th>Date</th></tr></thead><tbody>${ACTIONS.map(([w], i) => `<tr><th scope="row">${w}</th><td><select data-r="${i}" data-c="1" aria-label="${w}: action">${opts(1)}</select></td><td><select data-r="${i}" data-c="2" aria-label="${w}: date">${opts(2)}</select></td></tr>`).join("")}</tbody></table></div><p class="feedback" role="status"></p><div class="cz-win"></div><div class="game-actions"><button class="button primary" type="button" data-check>Check the minutes</button><button class="button quiet" type="button" data-again>↺ Start again</button></div>`; };
    draw();
    el.addEventListener("click", (e) => {
      if (e.target.closest("[data-again]")) draw();
      if (e.target.closest("[data-check]")) { tries++; const s = $$("select", el); let ok = 0; s.forEach((x) => { const r = x.value === ACTIONS[x.dataset.r][x.dataset.c]; x.className = r ? "ok" : "no"; if (r) ok++; }); const f = $(".feedback", el); f.className = `feedback ${ok === s.length ? "correct" : "incorrect"}`; f.textContent = `${ok} / ${s.length} correct.${ok === s.length ? "" : " Listen again for the pink ones."}`; if (ok === s.length) $(".cz-win", el).innerHTML = win(gid, tries <= 2 ? 3 : tries <= 4 ? 2 : 1, "Every action has an owner, a verb and a date."); }
    });
  }

  /* ---------- timers & recorder ---------- */
  const mmss = (s) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
  const recorderHTML = (id) => `<div class="rec" data-rec="${id}"><button class="button" type="button" data-rs><i class="rec-dot"></i> Record myself</button><button class="button" type="button" data-rx hidden>■ Stop</button><span class="rec-st" role="status"></span><audio controls hidden></audio><a class="button quiet" hidden>Download my recording</a></div>`;
  const recs = new WeakMap();
  document.addEventListener("click", async (e) => {
    const box = e.target.closest("[data-rec]"); if (!box) return; const st = $(".rec-st", box);
    if (e.target.closest("[data-rs]")) {
      if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) { st.textContent = "Recording needs a recent browser and an online (https) page."; return; }
      try {
        stopSpeech(); const stream = await navigator.mediaDevices.getUserMedia({ audio: true }), mr = new MediaRecorder(stream), ch = [];
        mr.ondataavailable = (x) => x.data.size && ch.push(x.data);
        mr.onstop = () => { stream.getTracks().forEach((t) => t.stop()); const url = URL.createObjectURL(new Blob(ch, { type: mr.mimeType || "audio/webm" })), a = $("audio", box), l = $("a", box); a.src = url; a.hidden = false; l.href = url; l.download = `Thomas-${box.dataset.rec}.${/mp4/.test(mr.mimeType) ? "m4a" : "webm"}`; l.hidden = false; st.textContent = "Listen back, then try the polished version."; };
        mr.start(); recs.set(box, mr); $("[data-rs]", box).hidden = true; $("[data-rx]", box).hidden = false; st.textContent = "Recording…";
      } catch { st.textContent = "The microphone is not available. Allow it in the browser, or speak aloud without recording."; }
    }
    if (e.target.closest("[data-rx]")) { const mr = recs.get(box); if (mr?.state !== "inactive") mr?.stop(); $("[data-rs]", box).hidden = false; $("[data-rx]", box).hidden = true; }
  });
  function countdown(secs, onTick, onEnd) { let left = secs, t = null; return { toggle() { if (t) { clearInterval(t); t = null; return false; } if (left <= 0) left = secs; t = setInterval(() => { left--; onTick(left); if (left <= 0) { clearInterval(t); t = null; onEnd?.(); } }, 1000); return true; }, reset() { clearInterval(t); t = null; left = secs; onTick(left); }, get left() { return left; }, get on() { return !!t; } }; }

  function speakTask(el, key) {
    const list = SPEAKS[key]; let n = 0, cd = null;
    const draw = () => {
      cd?.reset(); const s = list[n]; el.className = "w speakbox";
      el.innerHTML = `${list.length > 1 ? `<div class="seg-group wide" role="group">${list.map((x, i) => `<button type="button" data-n="${i}" aria-pressed="${i === n}">${esc(x.t)}</button>`).join("")}</div>` : `<h4>${esc(s.t)}</h4>`}
        <p class="st-task">${esc(s.task)}</p><div class="cue-row" aria-label="Useful words">${s.cues.map((c) => `<label class="pitch-chip"><input type="checkbox">${esc(c)}</label>`).join("")}</div>
        <div class="pitch-timer"><span class="pitch-clock">${mmss(s.secs)}</span><div class="pitch-bar"><i style="width:100%"></i></div><button class="button primary" type="button" data-t>Start speaking</button><button class="button quiet" type="button" data-tr>Reset</button></div>${recorderHTML(`${key}-${n + 1}`)}${models(s.b2, s.c1)}`;
      cd = countdown(s.secs, (l) => { $(".pitch-clock", el).textContent = mmss(l); $(".pitch-bar i", el).style.width = `${(l / s.secs) * 100}%`; }, () => { $("[data-t]", el).textContent = "Again"; toast("Time! How many cues did you use?"); });
    };
    draw();
    el.addEventListener("click", (e) => { const b = e.target.closest("[data-n]"); if (b) { n = +b.dataset.n; draw(); } const t = e.target.closest("[data-t]"); if (t) t.textContent = cd.toggle() ? "Pause" : "Continue"; if (e.target.closest("[data-tr]")) { cd.reset(); $("[data-t]", el).textContent = "Start speaking"; } });
  }

  /* ---------- control desk ---------- */
  function cases(el) {
    const gid = "cases-main"; let n = 0, tiles, pick, msg;
    const load = () => { tiles = shuffle(["ack", "red", "next"]); if (tiles.join() === "ack,red,next") tiles.reverse(); pick = []; msg = ""; };
    const F = { ack: "Acknowledge", red: "Redirect", next: "Next step" };
    const draw = () => {
      const c = CASES[n], done = pick.length === 3, count = Object.keys(S.cards).length;
      el.className = "w game";
      el.innerHTML = `${gameHead(gid, { title: "Control desk", intro: "Eight classic problems. Say your own version first, then tap the three parts in the right order: acknowledge, redirect, next step." })}
        <div class="case-tabs">${CASES.map((x, i) => `<button type="button" data-n="${i}" aria-pressed="${i === n}"><span aria-hidden="true">${x.icon}</span>${esc(x.t)}${S.cards[i] ? " ✓" : ""}</button>`).join("")}</div>
        <div class="bubble">${avatar(c.who)}<p><strong>${CAST[c.who].name}</strong> ${esc(c.line)}</p></div>
        <ol class="formula">${["ack", "red", "next"].map((k, i) => `<li class="f-${k} ${pick[i] ? "full" : ""}"><small>${i + 1} · ${F[k]}</small>${pick[i] ? esc(c[pick[i]]) : "…"}</li>`).join("")}</ol>
        <div class="rally-options">${tiles.filter((t) => !pick.includes(t)).map((t) => `<button type="button" class="rally-opt" data-t="${t}">${esc(c[t])}</button>`).join("")}</div>
        <p class="feedback ${done ? "correct" : "incorrect"}" role="status">${msg}</p>
        ${done ? `<div class="model lv-c1"><header><span class="lv">Level 2 · C1 · Polished</span>${sayBtn(c.c1)}</header><p>${esc(c.c1)}</p></div>` : ""}
        ${done && count === CASES.length ? win(gid, 3, "All eight situations are under control.") : ""}
        <div class="game-actions">${done ? `${sayBtn([c.ack, c.red, c.next].join(" "), "", "▶ Level 1")}${n < CASES.length - 1 ? '<button class="button primary" type="button" data-next>Next situation →</button>' : ""}` : ""}<button class="button quiet" type="button" data-rand>🎲 Surprise me</button></div>`;
    };
    load(); draw();
    el.addEventListener("click", (e) => {
      const b = e.target.closest("[data-n]"), t = e.target.closest("[data-t]");
      if (b) { n = +b.dataset.n; load(); draw(); }
      if (t) { const want = ["ack", "red", "next"][pick.length]; if (t.dataset.t === want) { pick.push(want); msg = pick.length === 3 ? "✓ Firm and friendly. Now say it in one breath." : ""; if (pick.length === 3) { S.cards[n] = 1; const k = Object.keys(S.cards).length; star(gid, k >= 8 ? 3 : k >= 5 ? 2 : k >= 2 ? 1 : 0); save(); } } else msg = `Not yet. First you need to ${{ ack: "acknowledge the person", red: "redirect the discussion", next: "give the next step" }[want]}.`; draw(); }
      if (e.target.closest("[data-next]")) { n++; load(); draw(); }
      if (e.target.closest("[data-rand]")) { let r; do { r = Math.floor(Math.random() * CASES.length); } while (r === n); n = r; load(); draw(); }
    });
  }

  /* ---------- argument duel ---------- */
  const toggleSpeak = (on) => `<label class="first-say"><input type="checkbox" data-first ${on ? "checked" : ""}> Speak first: hide the options until I’ve answered aloud</label>`;
  function duel(el) {
    const gid = "duel-main", max = DUEL.reduce((a, d) => a + d.o[0][1], 0); let st, first = false;
    const reset = () => { st = { n: 0, s: 0, pick: null, open: !first, ord: shuffle([0, 1, 2]), firsts: 0 }; };
    const draw = () => {
      const pc = Math.max(0, Math.round((st.s / max) * 100)); el.className = "w game";
      const head = `${gameHead(gid, { title: "Win them over", intro: "Six objections to your pilot. Choose the reply that moves people towards yes." })}<div class="meter" aria-label="Support ${pc}%"><span>Support for the pilot</span><div class="pitch-bar"><i style="width:${pc}%"></i></div><strong>${pc}%</strong></div>`;
      if (st.n >= DUEL.length) { el.innerHTML = `${head}${win(gid, pc >= 85 ? 3 : pc >= 50 ? 2 : 1, pc >= 85 ? "Everyone is behind you, and they feel heard." : pc >= 50 ? "You have a majority. Play again to bring everyone on board." : "A good start. Look for the answers that ask a question.")}<div class="game-actions"><button class="button primary" type="button" data-again>↺ Play again</button></div>`; return; }
      const d = DUEL[st.n];
      el.innerHTML = `${head}${toggleSpeak(first)}<div class="bubble">${avatar(d.who)}<p><strong>${CAST[d.who].name}</strong> ${esc(d.line)} ${sayBtn(d.line, CAST[d.who].v)}</p></div>
        ${st.open ? `<div class="rally-options">${st.ord.map((i) => `<button type="button" class="rally-opt ${st.pick !== null ? (i === 0 ? "good" : i === st.pick ? "bad" : "") : ""}" data-o="${i}" ${st.pick !== null ? "disabled" : ""}>${esc(d.o[i][0])}</button>`).join("")}</div>` : '<button class="button primary" type="button" data-open>I’ve answered. Show the options</button>'}
        ${st.pick !== null ? `<p class="feedback ${st.pick === 0 ? "correct" : "incorrect"}" role="status"><strong>${esc(d.o[st.pick][2])}.</strong> ${esc(d.o[st.pick][3])}${st.pick ? ` <br>Strongest reply: <strong>${esc(d.o[0][2])}</strong>.` : ""}</p><button class="button primary" type="button" data-next>${st.n + 1 < DUEL.length ? "Next objection →" : "See the vote"}</button>` : ""}`;
    };
    reset(); draw();
    el.addEventListener("change", (e) => { if (e.target.matches("[data-first]")) { first = e.target.checked; if (st.pick === null) st.open = !first; draw(); } });
    el.addEventListener("click", (e) => {
      const o = e.target.closest("[data-o]"); if (o) { st.pick = +o.dataset.o; st.s += DUEL[st.n].o[st.pick][1]; draw(); }
      if (e.target.closest("[data-open]")) { st.open = true; draw(); }
      if (e.target.closest("[data-next]")) { st.n++; st.pick = null; st.open = !first; st.ord = shuffle([0, 1, 2]); draw(); }
      if (e.target.closest("[data-again]")) { reset(); draw(); }
    });
  }
  function builder(el) {
    const p = BUILDER.map(() => 0);
    const draw = () => { el.className = "w builder"; const t = BUILDER.map((b, i) => b[2][p[i]]);
      el.innerHTML = `<div class="b-cols">${BUILDER.map(([l, c, o], i) => `<fieldset class="b-col bc-${c}"><legend>${i + 1} · ${l}</legend>${o.map((x, j) => `<button type="button" data-i="${i}" data-j="${j}" aria-pressed="${p[i] === j}">${esc(x)}</button>`).join("")}</fieldset>`).join("")}</div><div class="b-out"><p>${t.map((x, i) => `<span class="hl hl-${BUILDER[i][1]}">${esc(x)}</span>`).join(" ")}</p><div class="actions">${sayBtn(t.join(" "), "", "▶ Listen")}<button type="button" class="button quiet" data-mix>🎲 Mix</button><button type="button" class="button quiet" data-copy>Copy</button></div></div>`; };
    draw();
    el.addEventListener("click", (e) => { const b = e.target.closest("[data-j]"); if (b) { p[+b.dataset.i] = +b.dataset.j; draw(); } if (e.target.closest("[data-mix]")) { BUILDER.forEach((x, i) => { p[i] = Math.floor(Math.random() * x[2].length); }); draw(); } if (e.target.closest("[data-copy]")) copy(BUILDER.map((x, i) => x[2][p[i]]).join(" ")); });
  }

  /* ---------- simulator ---------- */
  function sim(el) {
    let st = null, first = false;
    const best = (sc, k) => sc.scenes.reduce((a, s) => a + s.o[0][k], 0);
    const menu = () => { el.className = "w sim"; el.innerHTML = `<div class="sim-menu">${Object.entries(SIMS).map(([k, s]) => `<article class="sim-card"><p class="game-kicker">${k === "video" ? "SCENARIO A" : "SCENARIO B"}</p><h3>${esc(s.title)}</h3><p>${esc(s.sub)}</p><p><strong>Goal:</strong> ${esc(s.goal)}</p><p class="g-best">Best ${starText(S.stars[`sim-${k}`] || 0)}</p><button class="button primary" type="button" data-go="${k}">Enter the meeting →</button></article>`).join("")}</div>${toggleSpeak(first)}`; };
    const start = (k) => { st = { k, n: 0, d: 0, r: 0, c: 0, pick: null, log: [], ord: shuffle([0, 1, 2]), open: !first }; draw(); };
    const gauges = () => { const sc = SIMS[st.k], r = Math.max(0, Math.min(100, Math.round(40 + (st.r * 60) / best(sc, 2)))), c = Math.max(0, Math.min(100, Math.round((st.c * 100) / best(sc, 3)))), base = best(sc, 1), late = Math.max(0, st.d - sc.scenes.slice(0, st.log.length).reduce((a, s) => a + s.o[0][1], 0)), t = Math.max(0, 100 - late * 4); st.out = { r, c, t, late, base }; return `<div class="gauges">${[["Trust", r, "g-r"], ["Progress", c, "g-c"], ["Time", t, "g-t"]].map(([n, v, k]) => `<div class="${k}"><span>${n}</span><div class="pitch-bar"><i style="width:${v}%"></i></div><strong>${k === "g-t" ? (late ? `${late} min lost` : "on time") : `${v}%`}</strong></div>`).join("")}</div>`; };
    const draw = () => {
      const sc = SIMS[st.k]; el.className = "w sim";
      if (st.n >= sc.scenes.length) {
        const g = gauges(), avg = (st.out.r + st.out.c + st.out.t) / 3, n = avg >= 88 ? 3 : avg >= 62 ? 2 : 1;
        el.innerHTML = `<div class="sim-room end"><h3>${n === 3 ? "A meeting people will want to come back to" : n === 2 ? "A good meeting, with room for polish" : "The meeting is over, and you know what to try next"}</h3>${g}</div>${win(`sim-${st.k}`, n, sc.goal)}<h4>Your replay</h4><ol class="replay">${st.log.map((p, i) => `<li class="${p ? "" : "ok"}"><strong>${esc(sc.scenes[i].ask)}</strong><br>You: ${esc(sc.scenes[i].o[p][0])}${p ? `<br><span class="ok-t">Stronger: ${esc(sc.scenes[i].o[0][0])}</span>` : ""}</li>`).join("")}</ol><div class="game-actions"><button class="button primary" type="button" data-go="${st.k}">↺ Play again</button><button class="button" type="button" data-menu>Choose another meeting</button></div>`; return;
      }
      const s = sc.scenes[st.n], seats = ["megan", "jake", "priya", "oliver", "claire"], o = st.pick;
      el.innerHTML = `<div class="sim-room ${st.k}"><div class="sim-bar"><strong>${esc(sc.title)}</strong><span>${st.n + 1} / ${sc.scenes.length}</span><span class="sim-clock">${s.clock}</span></div><div class="seats">${["thomas", ...seats].map((w) => `<div class="seat ${w === s.who ? "talk" : ""}">${avatar(w)}<span>${CAST[w].name}${w === "thomas" ? " (you)" : ""}</span></div>`).join("")}</div><div class="bubble">${avatar(s.who)}<p><strong>${CAST[s.who].name}</strong> ${esc(s.say)} ${s.say.startsWith("(") && s.say.endsWith(")") ? "" : sayBtn(s.say.replace(/\(.*?\)/g, ""), CAST[s.who].v)}</p></div>${gauges()}</div>
        <h4 class="sim-ask">${esc(s.ask)}</h4>${st.open ? `<div class="rally-options">${st.ord.map((i) => `<button type="button" class="rally-opt ${o !== null ? (i === 0 ? "good" : i === o ? "bad" : "") : ""}" data-o="${i}" ${o !== null ? "disabled" : ""}>${esc(s.o[i][0])}</button>`).join("")}</div>` : '<button class="button primary" type="button" data-open>I’ve said my version. Show the options</button>'}
        ${o !== null ? `<div class="react ${o ? "" : "ok"}" role="status"><p>${esc(s.o[o][4])}</p>${o ? `<p class="ok-t">The green answer keeps trust and progress together.</p>` : ""}<button class="button primary" type="button" data-next>${st.n + 1 < sc.scenes.length ? "Continue →" : "End the meeting"}</button></div>` : ""}`;
    };
    menu();
    el.addEventListener("change", (e) => { if (e.target.matches("[data-first]")) first = e.target.checked; });
    el.addEventListener("click", (e) => {
      const g = e.target.closest("[data-go]"); if (g) { start(g.dataset.go); return; }
      if (e.target.closest("[data-menu]")) { st = null; menu(); return; }
      const o = e.target.closest("[data-o]"); if (o) { const p = +o.dataset.o, x = SIMS[st.k].scenes[st.n].o[p]; st.pick = p; st.d += x[1]; st.r += x[2]; st.c += x[3]; st.log.push(p); draw(); }
      if (e.target.closest("[data-open]")) { st.open = true; draw(); }
      if (e.target.closest("[data-next]")) { st.n++; st.pick = null; st.open = !first; st.ord = shuffle([0, 1, 2]); draw(); }
    });
  }

  /* ---------- final mission ---------- */
  function mission(el) {
    const P = [["Open", 120, "Welcome · yourself · others · purpose · agenda"], ["Inform", 120, "Share the figures · hand over · take back"], ["Discuss", 180, "Invite views · argue · find common ground"], ["Control", 60, "Off topic, too long, silence: bring everyone back"], ["Close", 120, "Decision · actions · thanks"]];
    const C = ["I introduced myself and two colleagues", "I gave a clear purpose", "I handed over by name", "I used one concession (although, while, that said)", "I brought the group back politely", "I gave every action an owner and a date", "I checked a date or a time zone", "I thanked the group"];
    let n = 0, last = -1, deck = []; el.className = "w mission";
    el.innerHTML = `<div class="mi-grid"><div class="mi-run"><p class="game-kicker">10-MINUTE MEETING</p><ol class="mi-ph">${P.map(([t, s, d], i) => `<li data-i="${i}"><button type="button" data-ph="${i}"><strong>${t}</strong><span>${d}</span><em>${mmss(s)}</em></button></li>`).join("")}</ol><div class="pitch-timer"><span class="pitch-clock"></span><div class="pitch-bar"><i></i></div><button class="button primary" type="button" data-t>Start</button><button class="button" type="button" data-nx>Next phase →</button></div>${recorderHTML("final-meeting")}</div>
      <div class="mi-curve"><p class="game-kicker">CURVEBALL CARDS</p><p>Your trainer plays the team. Draw a card at any moment!</p><div class="curve" role="status"><span aria-hidden="true">🎴</span><p>No card yet.</p></div><button class="button primary" type="button" data-draw>🎲 Draw a curveball</button></div></div>
      <fieldset class="mi-check"><legend>Did you do it?</legend>${C.map((c) => `<label class="check-row"><input type="checkbox"> ${c}</label>`).join("")}</fieldset>`;
    let cd; const set = (i) => { cd?.reset(); n = i; $$(".mi-ph li", el).forEach((l, k) => { l.classList.toggle("on", k === n); l.classList.toggle("past", k < n); }); const show = (l) => { $(".pitch-clock", el).textContent = mmss(l); $(".mi-run .pitch-bar i", el).style.width = `${(l / P[n][1]) * 100}%`; }; cd = countdown(P[n][1], show, () => { toast(`${P[n][0]}: time! Move to the next phase.`); $("[data-t]", el).textContent = "Start"; }); show(P[n][1]); $("[data-t]", el).textContent = "Start"; };
    set(0);
    el.addEventListener("click", (e) => {
      const t = e.target.closest("[data-t]"), p = e.target.closest("[data-ph]");
      if (t) t.textContent = cd.toggle() ? "Pause" : "Continue";
      if (p) set(+p.dataset.ph);
      if (e.target.closest("[data-nx]")) { const run = cd.on; if (n < P.length - 1) { set(n + 1); if (run) { cd.toggle(); $("[data-t]", el).textContent = "Pause"; } } else { cd.reset(); toast("Meeting closed. Well done!"); $("[data-t]", el).textContent = "Start"; } }
      if (e.target.closest("[data-draw]")) { if (!deck.length) { deck = shuffle(CURVES.map((_, i) => i)); if (deck[0] === last) deck.push(deck.shift()); } last = deck.shift(); const [ic, q, a] = CURVES[last]; $(".curve", el).innerHTML = `<span aria-hidden="true">${ic}</span><p><strong>${esc(q)}</strong></p><details><summary>One possible reply</summary><p>${esc(a)} ${sayBtn(a)}</p></details>`; }
    });
  }

  /* ---------- arcade ---------- */
  function arcade(el) {
    const T = [["memory", "jargon", "🃏", "Jargon memory"], ["memory", "atlantic", "🌍", "Transatlantic twins"], ["sort", "atlantic", "🚩", "Flag sort"], ["rush", "brit", "☕", "Brit decoder"], ["rush", "french", "🥐", "French trap"], ["scramble", "control", "🧩", "Sentence builder"]]; let n = 0;
    el.className = "w"; el.innerHTML = `<div class="game-tabs six">${T.map(([, , i, t], k) => `<button type="button" class="game-tab" data-n="${k}" aria-selected="${!k}"><i aria-hidden="true">${i}</i><span>${t}</span><small></small></button>`).join("")}</div><div class="arcade-body"></div>`;
    const draw = () => { $$(".game-tab", el).forEach((b, k) => { b.setAttribute("aria-selected", k === n); $("small", b).textContent = starText(S.stars[`${T[k][0]}-${T[k][1]}`] || 0); }); const h = document.createElement("div"); $(".arcade-body", el).replaceChildren(h); W[T[n][0]](h, T[n][1]); };
    draw(); el.addEventListener("click", (e) => { const b = e.target.closest(".game-tab"); if (b) { n = +b.dataset.n; draw(); } });
  }

  /* ---------- progress & report ---------- */
  const groupRows = () => Object.entries(GROUPS).map(([k, n]) => { const ids = Object.keys(POINTS).filter((i) => POINTS[i] === k); return ids.length ? `<tr><th scope="row">${n}</th><td>${ids.filter((i) => S.points[i]).length} / ${ids.length}</td></tr>` : ""; }).join("");
  const gameRows = () => Object.entries(GAMES).filter(([k]) => S.stars[k]).map(([k, n]) => `<tr><th scope="row">${esc(n)}</th><td class="st">${starText(S.stars[k])}</td></tr>`).join("") || '<tr><td colspan="2">Your stars will appear here.</td></tr>';
  const kit = () => S.toolkit.map((id) => { const [k, i] = id.split(":"); return PHRASES[k]?.[i]; }).filter(Boolean);
  function progress(el) {
    el.className = "w";
    el.innerHTML = `<div class="split equal"><article class="panel"><h3>Practice results</h3><table class="progress-table"><tbody>${groupRows()}</tbody></table></article><article class="panel"><h3>Game stars</h3><table class="progress-table"><tbody>${gameRows()}</tbody></table></article></div>
      <article class="panel tracking"><h3>My toolkit</h3><p>${kit().length ? "The phrases you want to use in your next meeting:" : "Tap ☆ next to any phrase to keep it here."}</p><ul class="kit">${kit().map((p) => `<li>${esc(plain(p[1]))} ${pill(p[3])}</li>`).join("")}</ul></article>
      <article class="panel tracking"><h3>Compétences observées · suivi Qualiopi</h3><div class="skill-grid">${SKILLS.map(([id, n]) => `<label>${esc(n)}<select data-skill="${id}">${LEVELS.map((l) => `<option value="${l}" ${(S.skills[id] || "") === l ? "selected" : ""}>${l || "À compléter"}</option>`).join("")}</select></label>`).join("")}</div>
        <label for="pg-notes">Feedback et prochaine étape</label><textarea id="pg-notes" rows="4">${esc(S.notes)}</textarea><label for="pg-url">Lien du cours</label><input id="pg-url" type="url" placeholder="https://…" value="${esc(S.url)}"></article>
      <article class="panel tracking"><h3>Votre avis sur la leçon</h3><div class="survey">${SURVEY.map(([id, q]) => `<div><span id="sv-${id}">${esc(q)}</span><div class="stars-in" role="group" aria-labelledby="sv-${id}">${[1, 2, 3, 4, 5].map((i) => `<button type="button" data-sv="${id}" data-i="${i}" aria-label="${i} sur 5" aria-pressed="${S.survey[id] === i}">${i <= (S.survey[id] || 0) ? "★" : "☆"}</button>`).join("")}</div></div>`).join("")}</div><label for="pg-com">Commentaire</label><textarea id="pg-com" rows="3">${esc(S.comment)}</textarea></article>
      <div class="actions exp"><button class="button primary" type="button" data-x="html">Download my report</button><button class="button" type="button" data-x="print">Print / save as PDF</button><button class="button" type="button" data-x="copy">Copy a summary</button><button class="button quiet" type="button" data-x="reset">Start a fresh session</button></div>`;
  }
  function report() {
    const d = new Date().toLocaleDateString("fr-FR", { dateStyle: "long" }), drafts = [];
    for (const [k, l] of Object.entries(WRITES)) l.forEach((w) => { const t = S.drafts[`${k}-${w.id}`]; if (t?.trim()) drafts.push([w.title, t]); });
    INBOX.forEach((m, i) => { const t = S.drafts[`inbox-${i}`]; if (t?.trim()) drafts.push([`Reply: ${person(m.from).name}`, t]); });
    return `<p>CFL Welcome · SpeakEasyTisha · Suivi pédagogique Qualiopi</p><h2>Thomas Beccardi · The Meeting Room</h2><p>${d}</p><h3>Objectifs</h3><p>Organiser et animer une réunion en anglais, en visioconférence et en présentiel : invitation, réponses, ouverture, transmission d’informations, argumentation, gestion des échanges, conclusion et suivi écrit. Comparaison des usages américains et britanniques.</p>
      <h3>Exercices : ${pointsNow()} / ${Object.keys(POINTS).length}</h3><table class="progress-table">${groupRows()}</table><h3>Jeux et simulations : ${starsNow()} étoiles</h3><table class="progress-table">${gameRows()}</table>
      <h3>Compétences observées</h3><table class="progress-table">${SKILLS.map(([id, n]) => `<tr><th>${esc(n)}</th><td>${esc(S.skills[id] || "À compléter")}</td></tr>`).join("")}</table>
      ${kit().length ? `<h3>Boîte à outils personnelle</h3><ul>${kit().map((p) => `<li>${esc(plain(p[1]))}</li>`).join("")}</ul>` : ""}${drafts.map(([t, x]) => `<h3>${esc(t)}</h3><p>${esc(x).replace(/\n/g, "<br>")}</p>`).join("")}${S.notes ? `<h3>Feedback et prochaine étape</h3><p>${esc(S.notes).replace(/\n/g, "<br>")}</p>` : ""}
      <h3>Avis de l’apprenant</h3><table class="progress-table">${SURVEY.map(([id, q]) => `<tr><th>${esc(q)}</th><td>${S.survey[id] ? `${S.survey[id]} / 5` : "À compléter"}</td></tr>`).join("")}</table>${S.comment ? `<p>${esc(S.comment)}</p>` : ""}${S.url ? `<p>Lien du cours : ${esc(S.url)}</p>` : ""}`;
  }
  async function copy(t) {
    if (!t.trim()) { toast("Nothing to copy yet."); return; }
    try { await navigator.clipboard.writeText(t); toast("Copied."); } catch { const a = document.createElement("textarea"); a.value = t; document.body.append(a); a.select(); const ok = document.execCommand("copy"); a.remove(); toast(ok ? "Copied." : "Select the text and copy it with Ctrl + C."); }
  }
  function printWith(cls) { document.body.classList.add(cls); const off = () => { document.body.classList.remove(cls); removeEventListener("afterprint", off); }; addEventListener("afterprint", off); print(); }
  function exportAs(k) {
    if (k === "print") { $("#print-report").innerHTML = report(); printWith("print-rep"); }
    if (k === "copy") copy(`Thomas Beccardi · The Meeting Room · ${new Date().toLocaleDateString("fr-FR")}\nExercices : ${pointsNow()} / ${Object.keys(POINTS).length}\nÉtoiles : ${starsNow()} / ${Object.keys(GAMES).length * 3}\n${SKILLS.map(([id, n]) => `- ${n} : ${S.skills[id] || "à compléter"}`).join("\n")}${S.notes ? `\nFeedback : ${S.notes}` : ""}`);
    if (k === "html") { const u = URL.createObjectURL(new Blob([`<!doctype html><html lang="fr"><meta charset="utf-8"><title>Thomas · The Meeting Room · Bilan</title><style>body{font:16px/1.55 system-ui,sans-serif;max-width:820px;margin:32px auto;padding:0 18px;color:#242322}h2{font:700 2rem Georgia,serif}h3{border-top:3px solid #f2b822;padding-top:10px;margin-top:26px}table{border-collapse:collapse;width:100%;text-align:left}td,th{border-bottom:1px solid #e9e2d5;padding:7px;vertical-align:top;font-weight:400}</style>${report()}</html>`], { type: "text/html" })), a = document.createElement("a"); a.href = u; a.download = "Thomas_Meeting_Room_Report.html"; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 2000); toast("Report downloaded."); }
    if (k === "reset" && confirm("Erase all answers, stars and drafts on this device?")) { const { fr, accent, rate } = S; S = { ...blank(), fr, accent, rate }; save(); location.hash = "#start"; location.reload(); }
  }

  /* ---------- mounting & navigation ---------- */
  const W = { quiz: (el, k) => quiz(el, k, QUIZ[k]), gaps, sort, order, scramble, memory, rush, hunt, bank, cloze, phrases, vocab, phrasebook, timezone, anatomy, write, inbox, scene, actions, speak: speakTask, cases, duel, builder, sim, mission, arcade, progress };
  const sections = $$(".lesson-section");
  function show(id, focus) {
    const i = Math.max(0, sections.findIndex((s) => s.id === id)), s = sections[i]; stopSpeech();
    sections.forEach((x) => { x.hidden = x !== s; });
    $$("[data-w]", s).filter((e) => e.classList.contains("w") && !e.dataset.ready).forEach((e) => { e.dataset.ready = 1; W[e.dataset.w](e, e.dataset.id); });
    if (s.id === "progress") progress($('[data-w="progress"]', s)); if (s.id === "toolbox") $('[data-w="phrasebook"]', s).refresh?.();
    $$("#step-nav a").forEach((a, k) => (k === i ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current")));
    const cur = $("#step-nav [aria-current]"), nav = $("#step-nav"); nav.scrollLeft = cur.offsetLeft - nav.clientWidth / 2;
    $("#section-label").textContent = s.dataset.title; $("#section-count").textContent = `${i + 1} / ${sections.length}`; $("#progress-bar").style.width = `${((i + 1) / sections.length) * 100}%`;
    $("#back").hidden = i === 0; $("#next").hidden = i === sections.length - 1;
    if (i < sections.length - 1) $("#next").textContent = `${sections[i + 1].dataset.title} →`;
    scrollTo(0, 0); if (focus) { const h = $("h1,h2", s); h.tabIndex = -1; h.focus({ preventScroll: true }); announce(s.dataset.title); }
  }
  const go = (d) => { const i = sections.findIndex((s) => !s.hidden); const t = sections[i + d]; if (t) location.hash = `#${t.id}`; };
  $("#step-nav").innerHTML = sections.map((s) => `<a href="#${s.id}">${s.dataset.title}</a>`).join("");
  addEventListener("hashchange", () => { const id = location.hash.slice(1); if (sections.some((s) => s.id === id)) show(id, true); });
  $("#back").addEventListener("click", () => go(-1)); $("#next").addEventListener("click", () => go(1));

  document.addEventListener("click", (e) => {
    const s = e.target.closest("[data-say]"); if (s) { speak(s, [{ text: s.dataset.say, lang: s.dataset.v ? langOf(s.dataset.v) : undefined }]); return; }
    const k = e.target.closest("[data-keep]"); if (k) { const id = k.dataset.keep, on = !S.toolkit.includes(id); S.toolkit = on ? [...S.toolkit, id] : S.toolkit.filter((x) => x !== id); save(); $$(`[data-keep="${id}"]`).forEach((b) => { b.classList.toggle("on", on); b.textContent = on ? "★" : "☆"; b.setAttribute("aria-pressed", on); }); toast(on ? "Added to your toolkit." : "Removed from your toolkit."); }
    const x = e.target.closest("[data-x]"); if (x && x.closest(".exp")) exportAs(x.dataset.x);
    const v = e.target.closest("[data-sv]"); if (v) { S.survey[v.dataset.sv] = +v.dataset.i; save(); $$(`[data-sv="${v.dataset.sv}"]`).forEach((b) => { b.textContent = +b.dataset.i <= +v.dataset.i ? "★" : "☆"; b.setAttribute("aria-pressed", b.dataset.i === v.dataset.i); }); }
    const j = e.target.closest("[data-jump]"); if (j) { e.preventDefault(); document.getElementById(j.dataset.jump)?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); }
  });
  document.addEventListener("input", (e) => { const m = { "pg-notes": "notes", "pg-com": "comment", "pg-url": "url" }[e.target.id]; if (m) { S[m] = e.target.value; save(); } if (e.target.dataset?.skill) { S.skills[e.target.dataset.skill] = e.target.value; save(); } });
  const frBtn = $("#fr-toggle"), applyFr = () => { document.body.classList.toggle("show-fr", S.fr); frBtn.setAttribute("aria-pressed", S.fr); frBtn.textContent = S.fr ? "FR on" : "FR off"; };
  frBtn.addEventListener("click", () => { S.fr = !S.fr; save(); applyFr(); });
  $("#accent").value = S.accent; $("#rate").value = S.rate;
  $("#accent").addEventListener("change", (e) => { S.accent = e.target.value; save(); }); $("#rate").addEventListener("change", (e) => { S.rate = e.target.value; save(); });
  $("#print-button").addEventListener("click", () => printWith("print-sec"));
  const ses = countdown(3600, (l) => { $("#session-time").textContent = mmss(l); }, () => { $("#session-start").textContent = "Start"; toast("Lesson time!"); });
  $("#session-start").addEventListener("click", (e) => { e.target.textContent = ses.toggle() ? "Pause" : "Start"; }); $("#session-reset").addEventListener("click", () => { ses.reset(); $("#session-start").textContent = "Start"; });
  synth?.getVoices(); addEventListener("beforeunload", () => synth?.cancel());
  applyFr(); refreshScore(); show(sections.some((s) => s.id === location.hash.slice(1)) ? location.hash.slice(1) : "start");
})();
