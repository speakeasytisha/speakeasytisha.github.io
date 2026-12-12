'use strict';
/* =====================================================================
   LAURA · PROFESSIONAL ENGLISH · LESSON 03 — One invitation. One perfect meeting.
   Files: index.html · style.css · script.js
   ===================================================================== */

/* ---------------------------------------------------------------
   1. DATA · PEOPLE + EMAIL
   --------------------------------------------------------------- */
const CAST = [
  ['LS','c1','Laura Schmitt (you)','Mechanical designer · the chair of the meeting','France · CET'],
  ['SC','c2','Sarah Collins','Programme manager at the airline (the customer)','London 🇬🇧 · 1 hour behind France'],
  ['DM','c3','David Miller','Account manager at the panel supplier','Seattle 🇺🇸 · 9 hours behind France'],
  ['JM','c4','Julien Morel','Stress engineer · your colleague','France · CET'],
  ['AW','c5','Anna Weber','Quality & certification','Hamburg 🇩🇪 · CET']
];

const MAIL_PARTS = [
  {tag:'Subject', text:'Subject: Invitation: Galley G2 design review – Tue 12 Jan 2027, 16:00 CET', fr:'Objet : Invitation : revue de conception Galley G2 – mar. 12 janv., 16 h',
   what:'Short and complete: <b>what</b> + <b>when</b>. People decide from the subject line if they open the email now.',
   phrases:[['formal','Invitation: Galley G2 Preliminary Design Review – 12 Jan 2027','Invitation : revue préliminaire de conception'],['neutral','Galley G2 design review – Tue 12 Jan, 16:00 CET','Revue de conception – mar. 12 janv.'],['friendly','Quick catch-up on the G2 cabinets – Tue 12 Jan?','Petit point rapide sur les caissons G2 ?'],['neutral','Reminder: … / Change of date: … / Follow-up: … minutes and actions','Rappel / Changement de date / Suivi : compte rendu et actions'],['neutral','Action required: please confirm by Fri 8 Jan','Action requise : merci de confirmer avant le…']],
   tip:'No full stop at the end. Never write only “Meeting” or leave the subject empty.'},
  {tag:'Greeting', text:'Dear all,', fr:'Bonjour à tous,',
   what:'Say hello to the reader(s). Use the <b>greeting finder</b> below to choose the right one.',
   phrases:[['formal','Dear Ms Collins, / Dear Mr Miller,','Madame Collins, / Monsieur Miller,'],['formal','Dear all, / Dear colleagues,','Bonjour à tous, / Chers collègues,'],['neutral','Hello everyone,','Bonjour à tous,'],['friendly','Hi team, / Hi Julien,','Salut l’équipe, / Salut Julien,']],
   tip:'Put a comma after the greeting. The next line starts with a capital letter. Never “Hello Mr David” → Mr + surname: “Hello Mr Miller”.'},
  {tag:'Opening line', text:'I hope you are well.', fr:'J’espère que vous allez bien.',
   what:'One short, friendly line before the business. One line only!',
   phrases:[['formal','I hope this email finds you well.','J’espère que vous allez bien.'],['neutral','I hope you are well. / I hope you had a good weekend.','J’espère que vous allez bien / que vous avez passé un bon week-end.'],['friendly','Happy New Year to you all!','Bonne année à tous !'],['neutral','Thank you for your email.','Merci pour votre e-mail.']],
   tip:'In a reply, “Thank you for your email” is a perfect opening line.'},
  {tag:'Purpose', text:'I would like to invite you to a design review meeting for the Galley G2 cabinets. The aim of the meeting is to review Rev C and agree on the panel material.', fr:'Je souhaiterais vous inviter à une réunion de revue de conception… L’objectif est de revoir la Rev C et de choisir le matériau des panneaux.',
   what:'Say <b>why</b> you are writing and <b>what</b> the meeting is for.',
   phrases:[['formal','I am writing to invite you to…','Je vous écris pour vous inviter à…'],['neutral','I’d like to invite you to…','J’aimerais vous inviter à…'],['friendly','Let’s meet to look at…','Retrouvons-nous pour regarder…'],['neutral','The aim / purpose of the meeting is to…','L’objectif de la réunion est de…']],
   tip:'“The aim of the meeting is to + verb”: to review, to agree on, to decide, to discuss.'},
  {tag:'Details', text:'Date: Tuesday 12 January 2027\nTime: 16:00–17:00 CET (15:00 UK time / 7:00 a.m. in Seattle)\nLocation: online – Teams link below', fr:'Date / heure / lieu',
   what:'Date, time, <b>time zones</b>, duration and place (or link). Make it easy to read: one line each.',
   phrases:[['neutral','The meeting will take place on Tuesday 12 January at 16:00 CET.','La réunion aura lieu le…'],['neutral','It will last about one hour.','Elle durera environ une heure.'],['neutral','It will be held online / in meeting room 2B.','Elle se tiendra en ligne / en salle 2B.'],['neutral','Here is the link to join: …','Voici le lien pour participer : …']],
   tip:'International team? Always give the time in each country: “16:00 CET (15:00 UK time)”.'},
  {tag:'Agenda', text:'Please find the agenda below:\n1. Welcome and introductions\n2. Project update\n3. Cabinet design changes – Rev C\n4. Panel material options\n5. Stress results\n6. AOB and next steps', fr:'Veuillez trouver l’ordre du jour ci-dessous',
   what:'The list of topics (items). AOB = any other business (<span class="fr">questions diverses</span>).',
   phrases:[['neutral','Please find the agenda below.','Veuillez trouver l’ordre du jour ci-dessous.'],['neutral','Please find the agenda attached.','… en pièce jointe.'],['neutral','We will discuss the following points:','Nous aborderons les points suivants :'],['friendly','If you’d like to add an item, just let me know.','Si vous souhaitez ajouter un point, dites-le-moi.']],
   tip:'Attached = in a separate file (pièce jointe). Below = in the email.'},
  {tag:'Request', text:'Could you please confirm your attendance by Friday 8 January? David, could you prepare a short presentation (10 minutes) on the panel options?', fr:'Pourriez-vous confirmer votre présence d’ici vendredi 8 janvier ? David, pourriez-vous préparer…',
   what:'What do you need from people? Give a <b>deadline</b> with “by”.',
   phrases:[['formal','I would be grateful if you could confirm your attendance by…','Je vous serais reconnaissante de bien vouloir confirmer…'],['neutral','Could you please confirm by Friday?','Pourriez-vous confirmer d’ici vendredi ?'],['friendly','Can you let me know if you can make it?','Tu peux me dire si tu peux venir ?'],['neutral','Please send me any documents in advance.','Merci de m’envoyer les documents à l’avance.'],['neutral','If you can’t attend, please let me know.','Si vous ne pouvez pas venir, merci de me prévenir.']],
   tip:'“by Friday” = au plus tard vendredi. Name the person when the request is for one person only.'},
  {tag:'Closing line', text:'If you have any questions, please do not hesitate to contact me. I look forward to speaking with you on Tuesday.', fr:'N’hésitez pas à me contacter. Au plaisir d’échanger avec vous mardi.',
   what:'A polite last sentence before you sign.',
   phrases:[['formal','Please do not hesitate to contact me.','N’hésitez pas à me contacter.'],['formal','I look forward to hearing from you.','Dans l’attente de votre réponse.'],['neutral','Let me know if you have any questions.','Dites-moi si vous avez des questions.'],['friendly','See you on Tuesday! / Speak soon!','À mardi ! / À bientôt !']],
   tip:'I look forward to + -ing: speaking, seeing, hearing from you. ✕ “I look forward to see you”.'},
  {tag:'Sign-off', text:'Kind regards,', fr:'Bien cordialement,',
   what:'The goodbye word(s) before your name. Match it to your greeting.',
   phrases:[['formal','Yours sincerely, (UK letter, name known) · Yours faithfully, (Dear Sir or Madam) · Sincerely, (US)','Veuillez agréer…'],['neutral','Kind regards, / Best regards,','Bien cordialement,'],['friendly','Best, / Thanks, / Cheers, (UK, very informal)','Bonne journée, / Merci, / À plus,']],
   tip:'Comma after the sign-off, then your name on the next line.'},
  {tag:'Signature', text:'Laura Schmitt\nMechanical Designer – Cabin Interiors\n+33 6 12 34 56 78', fr:'Signature',
   what:'Your name, job title and contact details. Use the international phone format (+33).',
   phrases:[['neutral','Laura Schmitt · Mechanical Designer – Cabin Interiors','Nom · poste'],['neutral','+33 6 12 34 56 78 (say: plus three three, six, one two…)','Format international']],
   tip:'Keep it short: name, title, company, phone.'}
];

const ORDER_EMAILS = {
  invite:{name:'✉ Invitation', blocks:MAIL_PARTS.map(p => [p.tag, p.text, p.fr])},
  reminder:{name:'⏰ Reminder', blocks:[
    ['Subject','Subject: Reminder: Galley G2 design review tomorrow, 16:00 CET','Objet : Rappel : revue de conception demain'],
    ['Greeting','Hi everyone,','Bonjour à tous,'],
    ['Purpose','Just a quick reminder that our design review is tomorrow, Tuesday 12 January, at 16:00 CET (15:00 UK time / 7:00 a.m. in Seattle).','Petit rappel : notre revue a lieu demain…'],
    ['Details','Here is the Teams link again: [link]','Voici à nouveau le lien Teams.'],
    ['Request','Please have the Rev C drawing open before we start.','Merci d’avoir le plan Rev C ouvert avant de commencer.'],
    ['Closing line','See you tomorrow!','À demain !'],
    ['Sign-off','Best regards,\nLaura','Bien cordialement, Laura']]},
  reschedule:{name:'📆 Change of date', blocks:[
    ['Subject','Subject: Change of date: Galley G2 design review','Objet : Changement de date'],
    ['Greeting','Dear all,','Bonjour à tous,'],
    ['Purpose','I’m sorry, but I need to reschedule our meeting on Tuesday 12 January.','Je suis désolée, mais je dois reporter notre réunion…'],
    ['Reason','Unfortunately, the stress results will not be ready in time.','Malheureusement, les résultats de calcul ne seront pas prêts à temps.'],
    ['New proposal','Would Thursday 14 January at the same time (16:00 CET) work for everyone?','Est-ce que jeudi 14 janvier à la même heure conviendrait à tout le monde ?'],
    ['Request','Please let me know by Monday if this new date suits you.','Merci de me dire d’ici lundi si cette date vous convient.'],
    ['Closing line','Apologies for any inconvenience.','Toutes mes excuses pour la gêne occasionnée.'],
    ['Sign-off','Kind regards,\nLaura','Bien cordialement, Laura']]},
  followup:{name:'📨 Follow-up + minutes', blocks:[
    ['Subject','Subject: Follow-up: Galley G2 design review – minutes and actions','Objet : Suivi : compte rendu et actions'],
    ['Greeting','Hi all,','Bonjour à tous,'],
    ['Opening line','Thank you for attending the design review today.','Merci d’avoir participé à la revue aujourd’hui.'],
    ['Purpose','Please find the minutes attached. Here is a short summary.','Vous trouverez le compte rendu en pièce jointe. Voici un bref résumé.'],
    ['Decision','Decision: we will keep the composite panels for Rev D.','Décision : nous gardons les panneaux composites pour la Rev D.'],
    ['Actions','Actions: David will send the new panel prices by Friday 15 January. Julien will update the stress report by Wednesday 20 January.','Actions : David enverra… Julien mettra à jour…'],
    ['Next meeting','Our next meeting is on Tuesday 26 January at 16:00 CET.','Notre prochaine réunion aura lieu le…'],
    ['Closing line','Please let me know if I have missed anything.','Dites-moi si j’ai oublié quelque chose.'],
    ['Sign-off','Best regards,\nLaura','Bien cordialement, Laura']]}
};

/* ---------------------------------------------------------------
   2. DATA · SORTERS (drag into bins)
   --------------------------------------------------------------- */
const SORTERS = {
  parts:{resultId:'sort-parts', scoreId:'psScore', cols:'c5',
    bins:[['open','Greeting & opening',''],['purpose','Purpose','why?'],['details','Details','when? where?'],['request','Request','what do you need?'],['close','Closing & sign-off','']],
    items:[
      ['Dear Ms Collins,','open'],['Hi everyone,','open'],['I hope you are well.','open'],
      ['I’m writing to invite you to a design review.','purpose'],['The aim of the meeting is to agree on the panel material.','purpose'],['I’d like to set up a call to discuss Rev C.','purpose'],
      ['The meeting will take place on 12 Jan at 16:00 CET.','details'],['It will last about an hour.','details'],['Here is the link to join.','details'],
      ['Could you please confirm your attendance by Friday?','request'],['Please send me your slides in advance.','request'],['I would be grateful if you could prepare a short update.','request'],
      ['I look forward to seeing you on Tuesday.','close'],['Please do not hesitate to contact me.','close'],['Best regards,','close']]},
  ukus:{resultId:'sort-ukus', scoreId:'ukusScore', cols:'c3',
    bins:[['uk','🇬🇧 Mainly UK',''],['us','🇺🇸 Mainly US',''],['both','Both','everyone uses it']],
    items:[
      ['Tuesday 12 January 2027','uk'],['quarter past four','uk'],['at the weekend','uk'],['Yours faithfully,','uk'],['half four (= 4:30)','uk'],
      ['Tuesday, January 12, 2027','us'],['quarter after four','us'],['on the weekend','us'],['Mr. Miller (with a full stop)','us'],['Sincerely,','us'],
      ['four thirty','both'],['Kind regards,','both'],['12 Jan 2027','both'],['four oh five','both'],['noon','both']]},
  dodont:{resultId:'sort-dodont', scoreId:'ddScore', cols:'c2',
    bins:[['do','Do ✓','good presence'],['dont','Don’t ✕','bad habit']],
    items:[
      ['Look at the camera for key points','do'],['Pause after you ask a question','do'],['Keep your hands visible','do'],['Say people’s names to give them the floor','do'],['Slow down for numbers and dates','do'],['Check sound and screen before you start','do'],
      ['Read your slides word for word','dont'],['Cross your arms','dont'],['Look at your own face on the screen','dont'],['Say “euh” to fill every silence','dont'],['Go up at the end of every sentence','dont'],['Speak faster when you are nervous','dont']]},
  thermo:{resultId:'sort-thermo', scoreId:'thermoScore', cols:'c5',
    bins:[['strong','Strongly agree','👍👍'],['agree','Agree','👍'],['partly','Partly agree','👍 + but'],['unsure','Not sure','🤔'],['disagree','Disagree (politely)','👎']],
    items:[
      ['I completely agree.','strong'],['Absolutely.','strong'],['That’s exactly what I think.','strong'],
      ['I agree with you.','agree'],['That’s a good point.','agree'],['Good idea.','agree'],
      ['I agree up to a point, but…','partly'],['You may be right, but…','partly'],['I see what you mean, but…','partly'],
      ['I’m not sure about that.','unsure'],['Let me think about it.','unsure'],['Can I come back to you on that?','unsure'],
      ['I’m afraid I don’t agree.','disagree'],['I don’t think that will work.','disagree'],['I’m not convinced.','disagree']]}
};

/* ---------------------------------------------------------------
   3. DATA · OPENING / CHAIRING / DISCUSSION / CLOSING
   --------------------------------------------------------------- */
const OPENING_GUIDE = [
  ['1 · Welcome','accueillir',['Good afternoon, everyone, and welcome.','Hi everyone, thanks for joining.']],
  ['2 · Tech check (online)','vérifier le son et l’écran',['Can everyone hear me?','Can you all see my screen?']],
  ['3 · Introduce yourself','se présenter',['For those who don’t know me, I’m Laura Schmitt. I’m a mechanical designer on the galley project.']],
  ['4 · Introduce the others','présenter les participants',['Let’s do a quick round of introductions.','I’d like to introduce Sarah Collins, our programme manager at the airline.']],
  ['5 · Purpose','l’objectif',['The purpose of today’s meeting is to review Rev C.','By the end of the meeting, I’d like us to agree on the panel material.']],
  ['6 · Agenda','l’ordre du jour',['We have five items on the agenda. First,… Then,… Finally,…']],
  ['7 · Timing & ground rules','durée et règles',['We have one hour.','Please keep your microphones on mute when you’re not speaking.','Let’s keep questions until the end of each item.']],
  ['8 · Hand over','donner la parole',['So, let’s start with item one. Sarah, over to you.']]
];
const OPEN_ORDER = [
  ['Welcome','Good afternoon, everyone, and welcome.','Bonjour à tous et bienvenue.'],
  ['Tech check','Can everyone hear me and see my screen?','Tout le monde m’entend et voit mon écran ?'],
  ['Introduce yourself','For those who don’t know me, I’m Laura Schmitt, mechanical designer on the galley project.','Pour ceux qui ne me connaissent pas…'],
  ['Introduce the others','I’d like to introduce Sarah Collins from the airline and David Miller, our panel supplier.','Je vous présente…'],
  ['Purpose','The purpose of today’s meeting is to review Rev C and agree on the panel material.','L’objectif de la réunion est de…'],
  ['Agenda','We have five items on the agenda. First, Sarah will give us a project update.','Nous avons cinq points à l’ordre du jour.'],
  ['Ground rules','Please keep your microphones on mute when you’re not speaking.','Merci de couper vos micros quand vous ne parlez pas.'],
  ['Hand over','So, let’s start. Sarah, over to you.','Alors, commençons. Sarah, à vous.']
];
const CLOSING_GUIDE = [
  ['1 · Signal the end','annoncer la fin',['OK, we’re nearly out of time, so let’s wrap up.','Before we finish, does anyone have any other questions?']],
  ['2 · Summarise','résumer',['To sum up, we’ve agreed to keep the composite panels.','So, the main decision today is…']],
  ['3 · Confirm the actions','confirmer les actions',['David, you’ll send the new prices by Friday, is that right?','Julien, could you update the stress report by the 20th?']],
  ['4 · Next meeting','prochaine réunion',['Our next meeting is on Tuesday 26 January, at the same time.']],
  ['5 · Thank people','remercier',['Thank you all for your time and your input.','Thanks for a very useful meeting.']],
  ['6 · Close','clôturer',['Have a good evening, everyone. Bye!','I’ll send the minutes tomorrow. Bye for now!']]
];
const CLOSE_ORDER = [
  ['Signal the end','OK, we’re nearly out of time, so let’s wrap up.','Bon, nous arrivons à la fin, concluons.'],
  ['Summarise','To sum up, we’ve agreed to keep the composite panels for Rev D.','Pour résumer, nous avons convenu de…'],
  ['Actions','Let’s go through the actions. David, you’ll send the new prices by Friday, is that right?','Passons en revue les actions…'],
  ['Next meeting','Our next meeting is on Tuesday 26 January at the same time.','Notre prochaine réunion est le…'],
  ['Thank people','Thank you all for your time and your input.','Merci à tous pour votre temps et vos contributions.'],
  ['Close','I’ll send the minutes tomorrow. Have a good evening, everyone. Bye!','J’enverrai le compte rendu demain. Bonne soirée !']
];

const AGENDA_ITEMS = [
  ['welcome','Welcome and introductions','Laura',5,'we’ll start with a quick welcome and introductions'],
  ['update','Project update and timeline','Sarah',10,'Sarah will give us a project update'],
  ['cabinet','Cabinet design changes – Rev C','Laura',15,'I’ll talk you through the cabinet design changes in Rev C'],
  ['panels','Panel material options','David',15,'David will present the panel material options'],
  ['stress','Stress results','Julien',10,'Julien will share the stress results'],
  ['quality','Inspection and certification plan','Anna',10,'Anna will explain the inspection and certification plan'],
  ['budget','Budget and costs','Sarah',10,'Sarah will go through the budget'],
  ['aob','AOB and next steps','Laura',5,'we’ll finish with any other business and the next steps']
];
const PEOPLE_INTRO = {
  Sarah:['Sarah Collins, our programme manager at the airline','She’s joining us from London.'],
  David:['David Miller, our account manager at the panel supplier','He’s joining us from Seattle — thank you for getting up so early, David!'],
  Julien:['Julien Morel','He’s responsible for the stress calculations.'],
  Anna:['Anna Weber, from quality and certification','She’s joining us from Hamburg.']
};

const CHAIR = [
  ['🕐','David joins the meeting five minutes late.',['Hi David, welcome. We’ve just started item two.','David, you are late.','Good evening David, you arrive in retard.'],'“Welcome + where we are” is friendly and helpful. “En retard” = late, never “in retard”.'],
  ['🔇','Anna is speaking, but nobody can hear her.',['Sorry, Anna, I think you’re on mute.','Anna, we hear nothing, speak louder!','Anna, your micro is cut.'],'“You’re on mute” is the standard phrase online.'],
  ['📶','Sarah’s connection is bad. You missed what she said.',['Sorry, Sarah, you broke up a little. Could you repeat that, please?','What? Repeat.','Sarah, your connection is very bad, you speak not well.'],'“You broke up” = the sound was cut. Then ask politely: “Could you repeat that, please?”'],
  ['🧭','Julien starts talking about the summer holiday planning. It isn’t on the agenda.',['That’s a good point, Julien, but let’s come back to it under AOB.','That’s not the subject. Stop.','Julien, we are out of the subject.'],'Positive + but + a place for the topic (AOB). “Hors sujet” = off-topic.'],
  ['⏳','David has been speaking for 12 minutes. His slot was 10 minutes.',['Sorry to interrupt, David, but we’re running short of time. Could you sum up in one minute?','David, you talk too much.','David, can you make it short? We have not the time.'],'“Sorry to interrupt” + reason + a clear request.'],
  ['🤐','Anna hasn’t said anything. You need her opinion.',['Anna, what do you think from a quality point of view?','Anna, you are very quiet today, why?','Anna, give us your opinion now.'],'Use her name + an open question about her expertise.'],
  ['❓','Julien used the word “creep”. You don’t know what it means.',['Sorry, I didn’t quite catch that. What do you mean by “creep”?','I don’t understand nothing.','Excuse me, what is this word in French?'],'Asking for clarification is professional. (Creep = slow deformation of a material over time.)'],
  ['🏁','Item three is finished. You want to start item four.',['Thanks, David. Let’s move on to item four: the stress results.','OK. Next.','Now we pass to the point four.'],'“Let’s move on to…” — “passer au point 4” is not “pass to the point”.'],
  ['✅','Everyone seems to agree. You want a clear decision.',['So, can we agree to keep the composite panels for Rev D?','So everybody is OK, yes?','We are all agree, no?'],'Name the decision clearly. ✕ “We are agree” → ✓ “We agree”.'],
  ['⚡','Sarah and David disagree strongly about the price.',['I think we all want the same thing: a lighter cabinet at the right price. Let’s look at the numbers together.','Calm down, both of you.','Stop fighting, please.'],'Find the common goal, then move to facts.'],
  ['👋','It’s 17:00. The meeting must end now.',['OK, let’s wrap up. Thank you all for your time.','It’s finished, bye.','The meeting is closed now, you can go.'],'“Let’s wrap up” + thanks.']
];

const TOOLKIT = {
  'Ask for opinions':[['What do you think?','Qu’en pensez-vous ?'],['How do you feel about this option?','Que pensez-vous de cette option ?'],['Julien, what’s your view on this?','Julien, quel est ton avis ?'],['Does anyone have any comments?','Quelqu’un a-t-il des remarques ?']],
  'Give your opinion':[['I think we should keep the composite panels.','Je pense que nous devrions…'],['In my opinion, Rev C is better.','À mon avis,…'],['From a design point of view, it’s too heavy.','Du point de vue de la conception,…'],['As I see it, we have two options.','Selon moi,…'],['I’m convinced that this will work.','Je suis convaincue que…']],
  'Agree':[['I completely agree.','Je suis tout à fait d’accord.'],['Absolutely.','Absolument.'],['That’s a good point.','C’est une bonne remarque.'],['I agree with you. (✕ I am agree)','Je suis d’accord avec vous.']],
  'Partly agree':[['I agree up to a point, but…','Je suis d’accord jusqu’à un certain point, mais…'],['You may be right, but…','Vous avez peut-être raison, mais…'],['I see what you mean, but…','Je vois ce que vous voulez dire, mais…'],['That’s true. However,…','C’est vrai. Cependant,…']],
  'Hesitate / buy time':[['I’m not sure about that.','Je ne suis pas sûre.'],['Let me think about it.','Laissez-moi réfléchir.'],['That’s a good question. I need to check the figures.','Bonne question. Je dois vérifier les chiffres.'],['Can I come back to you on that?','Puis-je revenir vers vous à ce sujet ?'],['I’d need more information before I decide.','J’aurais besoin de plus d’informations.']],
  'Disagree politely':[['I’m afraid I don’t agree.','Je crains de ne pas être d’accord.'],['I see your point, but I don’t think that will work.','Je comprends, mais je ne pense pas que cela fonctionne.'],['I’m not sure that’s the best option.','Je ne suis pas sûre que ce soit la meilleure option.'],['I’m not convinced.','Je ne suis pas convaincue.']],
  'Suggest':[['Why don’t we compare the weights first?','Pourquoi ne pas comparer… ?'],['How about moving the meeting to Thursday?','Et si on déplaçait… ?'],['I suggest we ask the supplier.','Je propose que…'],['What if we tested both options?','Et si on testait… ?'],['Could we consider a second prototype?','Pourrions-nous envisager… ?']],
  'Interrupt / keep the floor':[['Sorry to interrupt, but…','Désolée de vous interrompre, mais…'],['Can I just add something?','Puis-je ajouter quelque chose ?'],['If I could just come in here…','Si je peux intervenir…'],['Can I just finish my point?','Puis-je finir mon idée ?'],['Go ahead, David.','Allez-y, David.']],
  'Clarify':[['Sorry, I didn’t quite catch that.','Désolée, je n’ai pas bien compris.'],['Do you mean that the panels are late?','Vous voulez dire que… ?'],['So what you’re saying is…','Donc, ce que vous dites, c’est que…'],['Could you give me an example?','Pourriez-vous donner un exemple ?'],['Just to be clear,…','Pour être claire,…']],
  'Reach a decision':[['So, do we agree that…?','Alors, sommes-nous d’accord pour… ?'],['Let’s go with option B.','Partons sur l’option B.'],['Can we decide on this today?','Pouvons-nous décider aujourd’hui ?'],['Let’s put it to a vote.','Votons.']]
};

const OPENERS = {
  strong:['I completely agree.','Absolutely, I agree.'],
  agree:['I agree with you.','That’s a good point.'],
  partly:['I agree up to a point, but','You may be right, but'],
  unsure:['I’m not sure yet.','Let me think about it.'],
  disagree:['I’m afraid I don’t agree.','I see your point, but I don’t think that’s the best option.']
};
const RUDE = ['That’s a stupid idea.','No. That’s wrong.','You are not right.'];
const STANCES = [['strong','👍👍 Strongly agree'],['agree','👍 Agree'],['partly','👍👎 Partly agree'],['unsure','🤔 Not sure'],['disagree','👎 Disagree']];
const DEBATE = [
  {who:'David Miller · supplier', ini:'DM', c:'c3', said:'We should switch to aluminium honeycomb panels. They’re cheaper.', pro:['it would reduce the unit cost.','we could deliver them faster.'], con:['they are heavier than our composite panels.','we would need new stress calculations.'], check:'I need to see the weight figures first.'},
  {who:'Sarah Collins · customer', ini:'SC', c:'c2', said:'Can we move the trolley compartment 20 millimetres aft?', pro:['it would give the crew more space at the worktop.','the trolley would line up with the floor rail.'], con:['it would block the waste bin door.','the Rev C drawings are already frozen.'], check:'I need to check the clearance with Julien first.'},
  {who:'Julien Morel · stress engineer', ini:'JM', c:'c4', said:'We don’t need a second prototype. The simulations are good enough.', pro:['the simulation results are very good.','it would save us six weeks.'], con:['certification needs physical tests.','the new hinge has never been tested.'], check:'I’d like to ask Anna about the certification rules first.'},
  {who:'Anna Weber · quality', ini:'AW', c:'c5', said:'We should add an extra inspection step for every cabinet.', pro:['it would reduce the risk of defects.','the customer wants more traceability.'], con:['it would add two hours per unit.','we already inspect all the critical parts.'], check:'I need to know how much time it would add.'},
  {who:'Sarah Collins · customer', ini:'SC', c:'c2', said:'The airline wants the first shipset two weeks earlier.', pro:['the aircraft needs to enter service in May.','our team could start assembly earlier.'], con:['the panels only arrive on 15 March.','we would not have time for the final tests.'], check:'Let me check the production plan and come back to you.'},
  {who:'David Miller · supplier', ini:'DM', c:'c3', said:'Let’s use black handles instead of silver ones.', pro:['they would match the new cabin design.','the airline’s brand colours are dark.'], con:['black handles show scratches more.','it would change the part numbers and the drawings.'], check:'Can I come back to you after I speak to the customer?'}
];

const ROULETTE = [
  ['chair','You are the chair','Open the meeting. Introduce Sarah and David, and present three agenda items.',['Welcome, everyone','I’d like to introduce…','First… Then… Finally…']],
  ['chair','You are the chair','Julien is off-topic. Bring him back politely and move on to the next item.',['That’s a good point, but…','…under AOB','Let’s move on to…']],
  ['chair','You are the chair','Close the meeting: summarise one decision and give two action points with deadlines.',['To sum up,…','…by Friday, is that right?','Thank you all for your time.']],
  ['chair','You are the chair','Two people arrive late and one is on mute. Manage the start of the meeting.',['Welcome, …','I think you’re on mute.','We’ve just started…']],
  ['opinion','You are a participant','Tisha (the customer) wants a cheaper material. You disagree because of the weight. Disagree politely and suggest a solution.',['I see your point, but…','The main reason is…','Why don’t we…?']],
  ['opinion','You are a participant','Tisha suggests moving the meeting to Friday. You partly agree.',['You may be right, but…','On the other hand,…','How about…?']],
  ['opinion','You are a participant','Tisha (your manager) asks your opinion about a second prototype. Give your opinion with two reasons.',['In my opinion,…','First,…','What’s more,…']],
  ['opinion','You are a participant','Tisha proposes a new deadline. You are not sure. Ask for time to check.',['I’m not sure about that.','Can I come back to you on that?','I need to check…']],
  ['problem','You are a participant','Tisha speaks very fast and uses a word you don’t know. Ask her to clarify.',['Sorry, I didn’t quite catch that.','What do you mean by…?','So what you’re saying is…']],
  ['problem','You are the chair','Your screen share is not working. Keep the meeting going.',['Sorry, I’m having technical problems.','Can you see my screen now?','I’ll put the file in the chat.']],
  ['problem','You are the chair','You must reschedule the meeting. Tell the group and propose a new date and time (UK and US time).',['I’m afraid we need to reschedule.','Would Thursday … work for everyone?','…CET, that’s … UK time.']],
  ['problem','You are a participant','Tisha interrupts you. Finish your point politely, then give her the floor.',['Can I just finish my point?','Thanks for waiting.','Go ahead, …']]
];

const TRACK_SCRIPT = 'OK, we’re nearly out of time, so let’s wrap up. To sum up, we’ve agreed to keep the composite panels for Rev D. Now, the actions. David, you’ll send the new panel prices by Friday the fifteenth of January, is that right? Great. Julien, you’ll update the stress report by Wednesday the twentieth. Anna, could you check the certification requirements for the new hinge by Monday the eighteenth? And I’ll update the Rev D drawings and share them before our next meeting, which is on Tuesday the twenty-sixth of January, at the same time. Thank you all for your time and your input. Have a good evening, everyone!';
const TRACK_ROWS = [
  ['Send the new panel prices','David','fri15'],
  ['Update the stress report','Julien','wed20'],
  ['Check the certification requirements for the new hinge','Anna','mon18'],
  ['Update the Rev D drawings and share them','Laura','tue26']
];
const TRACK_OWNERS = ['David','Julien','Anna','Laura','Sarah'];
const TRACK_DATES = [['fri15','Fri 15 Jan','Friday 15 January'],['mon18','Mon 18 Jan','Monday 18 January'],['wed20','Wed 20 Jan','Wednesday 20 January'],['tue26','Before Tue 26 Jan','before our next meeting on Tuesday 26 January'],['thu14','Thu 14 Jan','Thursday 14 January']];

const PAUSE_TEXTS = [
  ['👋 Opening','Good afternoon, everyone, // and welcome. // The purpose of today’s meeting / is to agree / on the *panel* *material*. // We have *five* items / on the agenda.'],
  ['🎯 Attention','Let me start with a number: / *2.4* *kilos*. // That’s the weight / we can save / on each galley. // And that means / lower fuel costs / for the airline.'],
  ['⚖ Disagree','I see your point, / but I’m afraid / I don’t agree. // The main reason is / that the new panels / are *heavier*. // Why don’t we / compare the total weight / *first*?']
];

const STAGES = [
  {t:'Invite', goal:'Tell Tisha the key details of your invitation.', cue:'Tisha (Sarah, London): “Hi Laura, I got your email. Can you remind me of the date and time? I’m in London.”', must:['Tuesday 12 January','16:00 CET — that’s 15:00 UK time','Could you confirm by…?'], sec:45, model:'Of course. The meeting is on Tuesday the twelfth of January at four pm Central European Time, so that’s three pm UK time for you. It will last one hour. Could you confirm your attendance by Friday, please?'},
  {t:'Welcome & tech check', goal:'Welcome everyone and check sound and screen.', cue:'Tisha joins the call: “Hi! Sorry — can you hear me?”', must:['Good afternoon, everyone, and welcome','Yes, I can hear you','Can everyone see my screen?'], sec:30, model:'Hi Sarah, yes, I can hear you perfectly, thank you. Good afternoon, everyone, and welcome. Can everyone see my screen? Great.'},
  {t:'Introductions', goal:'Introduce yourself and two participants.', cue:'Tisha (David, Seattle): “I don’t think I know everyone here.”', must:['For those who don’t know me, I’m…','I’d like to introduce…','…is responsible for…'], sec:60, model:'Let’s do a quick round of introductions. For those who don’t know me, I’m Laura Schmitt, mechanical designer on the galley project. I’d like to introduce Sarah Collins, our programme manager at the airline. And Julien Morel is responsible for the stress calculations.'},
  {t:'Purpose & agenda', goal:'Say why you are meeting and present the agenda.', cue:'Tisha: “So, what’s the plan for today?”', must:['The purpose of today’s meeting is…','We have … items on the agenda','First… Then… Finally…'], sec:60, model:'The purpose of today’s meeting is to review Rev C and agree on the panel material. We have five items on the agenda. First, Sarah will give us a project update. Then, I’ll talk you through the design changes. After that, David will present the panel options. Next, Julien will share the stress results. Finally, we’ll finish with any other business.'},
  {t:'Present with presence', goal:'Present one change in Rev C. Tisha watches your eye contact and pauses.', cue:'Tisha: “Go ahead — show us the main change.”', must:['Let me start with a number: …','(pause)','This means that…'], sec:60, model:'Let me start with a number: two point four kilos. That’s the weight we save on each galley with Rev C. We moved the shelf twenty millimetres up and changed the divider. This means that the trolley fits more easily, and the cabinet is lighter.'},
  {t:'Discussion', goal:'Give your opinion with a reason and a suggestion.', cue:'Tisha (Sarah): “We’d like to move the trolley compartment 20 mm aft.”', must:['I see your point, but… / I agree because…','The main reason is…','Why don’t we…?'], sec:90, model:'I see your point, but I’m afraid it would block the waste bin door. The main reason is the clearance: we only have fifteen millimetres. Why don’t we look at the drawing together and check the clearance with Julien first?'},
  {t:'Manage a problem', goal:'Stop a long speaker politely and bring the meeting back on track.', cue:'Tisha (Julien) talks for too long… then starts talking about the summer holidays.', must:['Sorry to interrupt, but…','Let’s come back to it under AOB','Let’s move on to…'], sec:45, model:'Sorry to interrupt, Julien, but we’re running short of time. That’s a good point about the holidays, but let’s come back to it under AOB. Let’s move on to item five.'},
  {t:'Close & follow up', goal:'Summarise, confirm actions, give the next date and thank people.', cue:'Tisha: “So, what are the next steps?”', must:['To sum up,…','…by Friday, is that right?','Our next meeting is on…','Thank you all for your time.'], sec:60, model:'OK, let’s wrap up. To sum up, we’ve agreed to keep the composite panels for Rev D. David, you’ll send the new prices by Friday, is that right? Our next meeting is on Tuesday the twenty-sixth of January at the same time. I’ll send the minutes tomorrow. Thank you all for your time. Have a good evening!'}
];

const LISTEN_OPEN = 'Good afternoon, everyone, and welcome. Can everyone hear me? Great. For those who don’t know me, I’m Laura Schmitt, and I’m a mechanical designer on the galley project. I’d like to introduce Sarah Collins, our programme manager at the airline. She’s joining us from London. And David Miller is joining us from Seattle — thank you for getting up so early, David! The purpose of today’s meeting is to review the Rev C cabinets and agree on the panel material. We have one hour and five items on the agenda. First, Sarah will give us a project update. Then, I’ll talk you through the design changes. After that, David will present the panel options, and Julien will share the stress results. Finally, we’ll finish with any other business. Please keep your microphones on mute when you’re not speaking. So, let’s start. Sarah, over to you.';

const MODELS = {
  invite:[
    ['A2+','Subject: Meeting – Galley G2 – Tue 12 Jan, 16:00 CET\n\nDear all,\n\nI hope you are well.\nI would like to invite you to a meeting about the Galley G2 cabinets.\n\nDate: Tuesday 12 January 2027\nTime: 16:00–17:00 CET (15:00 UK time)\nPlace: online (Teams)\n\nCould you please confirm by Friday 8 January?\n\nKind regards,\nLaura'],
    ['B1','Subject: Invitation: Galley G2 design review – Tue 12 Jan 2027, 16:00 CET\n\nDear all,\n\nI hope you are well. I would like to invite you to a design review meeting for the Galley G2 cabinets. The aim of the meeting is to review Rev C and agree on the panel material.\n\nDate: Tuesday 12 January 2027\nTime: 16:00–17:00 CET (15:00 UK time / 7:00 a.m. in Seattle)\nLocation: online – Teams link below\n\nPlease find the agenda below:\n1. Welcome and introductions\n2. Project update\n3. Cabinet design changes – Rev C\n4. Panel material options\n5. AOB and next steps\n\nCould you please confirm your attendance by Friday 8 January? If you have any questions, please let me know.\n\nI look forward to speaking with you on Tuesday.\n\nKind regards,\nLaura Schmitt\nMechanical Designer – Cabin Interiors'],
    ['B1+','Subject: Invitation: Galley G2 Preliminary Design Review – 12 Jan 2027, 16:00 CET\n\nDear all,\n\nI hope this email finds you well. I am writing to invite you to the preliminary design review for the Galley G2 cabinets. By the end of the meeting, I would like us to agree on the panel material so that we can freeze Rev D.\n\nDate: Tuesday 12 January 2027\nTime: 16:00–17:00 CET (15:00 UK time / 7:00 a.m. PT)\nLocation: online – the Teams link is below\n\nPlease find the agenda attached. David, could you prepare a ten-minute presentation on the panel options? Julien, it would be great if you could share the latest stress results.\n\nI would be grateful if you could confirm your attendance by Friday 8 January. If you would like to add an item to the agenda, please do not hesitate to contact me.\n\nI look forward to a productive meeting.\n\nBest regards,\nLaura Schmitt\nMechanical Designer – Cabin Interiors\n+33 6 12 34 56 78']
  ],
  opening:[
    ['A2+','Hello everyone, and welcome. Can you hear me? Good. I’m Laura Schmitt, and I’m a mechanical designer. This is Sarah Collins from the airline. Today, we talk about the Galley G2 cabinets. We have three points. First, the project update. Then, the design changes. Finally, the next steps. Sarah, please start.'],
    ['B1','Good afternoon, everyone, and welcome. Can everyone hear me and see my screen? For those who don’t know me, I’m Laura Schmitt, mechanical designer on the galley project. I’d like to introduce Sarah Collins, our programme manager at the airline, and David Miller, our panel supplier. The purpose of today’s meeting is to review Rev C and agree on the panel material. We have five items on the agenda. First, Sarah will give us a project update. Then, I’ll talk you through the design changes. After that, David will present the panel options. Next, Julien will share the stress results. Finally, we’ll finish with any other business. So, let’s start. Sarah, over to you.'],
    ['B1+','Good afternoon, everyone, and thank you for joining — especially David, who is up very early in Seattle. Before we start, can everyone see my screen? Great. For those who don’t know me, I’m Laura Schmitt, and I’m responsible for the cabinet design on the galley project. Today, we have one clear objective: by the end of this hour, I’d like us to agree on the panel material, so that we can freeze Rev D. We have five items. Sarah will open with a project update, I’ll take you through the Rev C changes, and then David and Julien will present the material options and the stress results. We’ll keep any other topics for AOB at the end. Please keep your microphones on mute when you’re not speaking. Right — Sarah, over to you.']
  ],
  closing:[
    ['A2+','OK, we finish now. We agree: we keep the composite panels. David, you send the prices on Friday, OK? The next meeting is on Tuesday 26 January. Thank you very much. Goodbye!'],
    ['B1','OK, we’re nearly out of time, so let’s wrap up. To sum up, we’ve agreed to keep the composite panels for Rev D. David, you’ll send the new prices by Friday, is that right? Julien, you’ll update the stress report by the twentieth. Our next meeting is on Tuesday 26 January at the same time. I’ll send the minutes tomorrow. Thank you all for your time. Have a good evening!'],
    ['B1+','Right, it’s five to five, so let’s wrap up. The key decision today is that we keep the composite panels for Rev D, subject to the new prices. Just to confirm the actions: David, you’ll send the updated prices by Friday the fifteenth; Julien, you’ll update the stress report by Wednesday the twentieth; and Anna, you’ll check the certification requirements for the new hinge. Have I missed anything? Our next review is on Tuesday the twenty-sixth, same time. I’ll circulate the minutes tomorrow morning. Thanks, everyone, for a really productive meeting.']
  ]
};

/* ---------------------------------------------------------------
   4. DATA · QUESTIONS
   --------------------------------------------------------------- */
const QUESTIONS = {
  email:[
    {id:'e1',type:'choice',prompt:'Which subject line is best for an invitation?',options:['Meeting','Invitation: Galley G2 design review – Tue 12 Jan, 16:00 CET','hello, I invite you for a meeting next week about the galley, please come.'],answer:1,hint:'What + when, short.',explain:'A good subject line says what and when, in a few words.'},
    {id:'e2',type:'choice',prompt:'You write to Sarah Collins (the customer) for the first time. Which greeting?',options:['Dear Ms Collins,','Hello Mrs Sarah,','Dear Sarah Collins Madam,'],answer:0,hint:'Title + surname.',explain:'Title + surname. “Ms” is the safe title for a woman (it doesn’t say if she is married).'},
    {id:'e3',type:'choice',prompt:'You don’t know the name of the person in the purchasing department.',options:['Dear Purchasing Team,','Hi you,','Dear Mister or Madame,'],answer:0,hint:'Name the team.',explain:'Name the team or role. “Dear Sir or Madam” is possible but old-fashioned.'},
    {id:'e4',type:'fill',prompt:'Complete with the right form of “see”: I look forward to ___ you on Tuesday.',answer:['seeing'],hint:'look forward to + verb-ing',explain:'“Look forward to” + -ing: seeing, speaking, hearing from you.'},
    {id:'e5',type:'choice',prompt:'Which sign-off matches “Dear Sir or Madam,” in a formal British letter?',options:['Yours faithfully,','Cheers,','See you,'],answer:0,hint:'Name unknown → faithfully.',explain:'UK: Dear Sir or Madam → Yours faithfully. Dear Ms Collins → Yours sincerely (or Kind regards in an email).'},
    {id:'e6',type:'order',prompt:'Build the polite request.',words:['Could you','please','confirm','your attendance','by Friday?'],answer:'Could you please confirm your attendance by Friday?',hint:'Start with “Could you”.',explain:'Could you please + verb + … by + day.'},
    {id:'e7',type:'choice',prompt:'“Veuillez trouver l’ordre du jour en pièce jointe.” → Please find the agenda ___.',options:['attached','joined','in the joined piece'],answer:0,hint:'pièce jointe = attachment',explain:'“Please find … attached.” (Enclosed is for paper letters.)'},
    {id:'e8',type:'choice',prompt:'Your email starts with “Hi Julien,”. Which sign-off fits?',options:['Best,','Yours faithfully,','Respectfully yours,'],answer:0,hint:'Friendly start → friendly end.',explain:'Match the register: Hi → Best, / Thanks, / Cheers (UK).'},
    {id:'e9',type:'fill',prompt:'Complete with one word: I am writing ___ invite you to a design review.',answer:['to'],hint:'writing + to + verb',explain:'I am writing to + verb (purpose).'},
    {id:'e10',type:'choice',prompt:'Which greeting is correct?',options:['Hello Mr Miller,','Hello Mr David,','Hello Mister David Miller,'],answer:0,hint:'Mr + family name.',explain:'Title + surname. Never title + first name.'}
  ],
  time:[
    {id:'t1',type:'choice',prompt:'An American colleague writes 03/04/2027. What is the date?',options:['3 April 2027','4 March 2027','It is the same in the UK and the US.'],answer:1,hint:'US = month first.',explain:'US order is month/day/year → March 4.'},
    {id:'t2',type:'choice',prompt:'How do you say 16:05 in a meeting (24-hour clock)?',options:['sixteen oh five','sixteen zero five o’clock','sixteen and five'],answer:0,hint:'0 in a time = “oh”.',explain:'16:05 = “sixteen oh five”, or “five past four”.'},
    {id:'t3',type:'choice',prompt:'A British colleague says “half four”. What time is it?',options:['4:30','3:30','4:50'],answer:0,hint:'half (past) four',explain:'“Half four” = half past four = 4:30 (informal UK).'},
    {id:'t4',type:'choice',prompt:'Which one is NOT 4:45?',options:['quarter to five','four forty-five','quarter past five'],answer:2,hint:'“past” = after the hour.',explain:'Quarter past five = 5:15.'},
    {id:'t5',type:'fill',prompt:'Complete with a preposition: The meeting is ___ 12 January.',answer:['on'],hint:'on + date / day',explain:'on Tuesday, on 12 January · at 4 pm · in January.'},
    {id:'t6',type:'fill',prompt:'Complete with a preposition: Please send your slides ___ Friday at the latest.',answer:['by'],hint:'deadline',explain:'by Friday = not later than Friday.'},
    {id:'t7',type:'choice',prompt:'A British person reads the phone number 07700 900 123. How does it start?',options:['oh, double seven, double oh…','seven thousand seven hundred…','zero zero seven seven…'],answer:0,hint:'UK: “oh” and “double”.',explain:'UK phone numbers: “oh”, and “double seven” for 77.'},
    {id:'t8',type:'choice',prompt:'A clearance of 0.5 mm. A British engineer often says:',options:['nought point five millimetres','oh comma five millimetres','zero comma five millimetres'],answer:0,hint:'English uses a point, not a comma.',explain:'UK “nought point five”, US “zero point five”. Decimal point, never a comma.'},
    {id:'t9',type:'choice',prompt:'Which date is the safest in an international email?',options:['12 Jan 2027','12/01/27','01/12/27'],answer:0,hint:'Write the month as a word.',explain:'With the month in words, nobody can misread it.'},
    {id:'t10',type:'choice',prompt:'12 pm is…',options:['noon (midday)','midnight','12 in the night'],answer:0,hint:'pm = after noon… starting at noon.',explain:'12 pm = noon, 12 am = midnight. Write “noon” or “12:00” to be safe.'},
    {id:'t11',type:'choice',prompt:'Which one is correct?',options:['four o’clock','sixteen o’clock','four o’clock pm'],answer:0,hint:'o’clock + 12-hour clock only.',explain:'“O’clock” only with 1–12 and without am/pm: “four o’clock” or “four pm”.'}
  ],
  listen:[
    {id:'l1',type:'choice',prompt:'Where is Sarah?',options:['In London','In Seattle','In the meeting room with Laura'],answer:0,hint:'“She’s joining us from…”',explain:'Sarah is joining from London.'},
    {id:'l2',type:'choice',prompt:'Why does Laura thank David?',options:['He got up very early.','He sent the agenda.','He prepared Laura’s slides.'],answer:0,hint:'Seattle is 9 hours behind France.',explain:'“Thank you for getting up so early, David!”'},
    {id:'l3',type:'choice',prompt:'What is the purpose of the meeting?',options:['To review Rev C and agree on the panel material','To choose a new supplier','To plan the summer holidays'],answer:0,hint:'“The purpose of today’s meeting is…”',explain:'Review Rev C and agree on the panel material.'},
    {id:'l4',type:'choice',prompt:'Who speaks first after Laura?',options:['Sarah','David','Julien'],answer:0,hint:'Listen to the last sentence.',explain:'“Sarah, over to you.”'}
  ],
  open:[
    {id:'o1',type:'order',prompt:'Build the purpose sentence.',words:['The purpose','of today’s meeting','is to agree','on the panel material.'],answer:'The purpose of today’s meeting is to agree on the panel material.',hint:'The purpose… is to + verb',explain:'The purpose of today’s meeting is to + verb.'},
    {id:'o2',type:'choice',prompt:'You give the floor to Sarah.',options:['Sarah, over to you.','Sarah, take the word.','Sarah, it’s your turn to play.'],answer:0,hint:'Not a translation of “prendre la parole”.',explain:'“Over to you” = à vous. “Take the word” is a French calque.'},
    {id:'o3',type:'fill',prompt:'Complete with one word: Let’s move ___ to item three.',answer:['on'],hint:'move + ? = continuer',explain:'Let’s move on to… = passons à…'},
    {id:'o4',type:'choice',prompt:'You introduce a participant.',options:['I’d like to introduce David Miller.','I present you David Miller.','I introduce you David.'],answer:0,hint:'“Je vous présente” is not “I present you”.',explain:'I’d like to introduce + name. / This is + name.'},
    {id:'o5',type:'choice',prompt:'What does AOB mean on an agenda?',options:['Any other business','All on board','Agenda of business'],answer:0,hint:'The last item.',explain:'AOB = any other business = questions diverses.'},
    {id:'o6',type:'fill',prompt:'Complete: We have five ___ on the agenda.',answer:['items','points'],hint:'a topic on an agenda',explain:'items / points on the agenda.'},
    {id:'o7',type:'choice',prompt:'Online, you check the sound.',options:['Can everyone hear me?','Do you all listen me?','Are you hearing me well?'],answer:0,hint:'hear = entendre',explain:'Can everyone hear me? / Can you all hear me?'},
    {id:'o8',type:'choice',prompt:'Which start sounds natural?',options:['Hi everyone, thanks for joining.','Hello all the world.','Good evening at everybody.'],answer:0,hint:'tout le monde = everyone',explain:'Hi everyone, thanks for joining. / Good afternoon, everyone, and welcome.'}
  ],
  presence:[
    {id:'pr1',type:'choice',prompt:'Online, where should you look when you make a key point?',options:['At the camera','At your own face','At your notes'],answer:0,hint:'The camera = their eyes.',explain:'Look at the camera: people feel you are looking at them.'},
    {id:'pr2',type:'choice',prompt:'When is a pause most useful?',options:['Before and after an important number','In the middle of a name','Never — silence is bad'],answer:0,hint:'Let the number land.',explain:'Pause before and after key numbers and decisions.'},
    {id:'pr3',type:'choice',prompt:'You correct a number. Which word do you stress? “We need two more weeks, not four.”',options:['two','need','weeks'],answer:0,hint:'Stress the new information.',explain:'Stress the word that carries the important or new information.'},
    {id:'pr4',type:'choice',prompt:'Your voice goes up at the end of every statement. It sounds…',options:['like a question — not sure','more confident','more polite'],answer:0,hint:'Statements go down.',explain:'Go down at the end of a statement to sound sure.'},
    {id:'pr5',type:'choice',prompt:'Instead of “euh… euh…”, you can:',options:['pause silently or say “So…”','say “euh” more quietly','speak faster'],answer:0,hint:'Silence is your friend.',explain:'A short silence sounds confident. “So…” or “Right…” also work.'},
    {id:'pr6',type:'choice',prompt:'The best way to capture attention at the start:',options:['Start with a surprising number or a question','Apologise for your English','Read the first slide word for word'],answer:0,hint:'Make them curious.',explain:'A number, a question or the problem gets attention.'}
  ],
  discuss:[
    {id:'d1',type:'choice',prompt:'Polite disagreement with a customer:',options:['I’m afraid I don’t agree, because…','You are wrong.','I totally disagree with you.'],answer:0,hint:'Soft + reason.',explain:'“I’m afraid…” softens the disagreement. Add a reason.'},
    {id:'d2',type:'fill',prompt:'Complete with one word: I agree ___ to a point, but…',answer:['up'],hint:'jusqu’à un certain point',explain:'I agree up to a point, but…'},
    {id:'d3',type:'order',prompt:'Build the suggestion.',words:['Why don’t we','compare','the total weight','first?'],answer:'Why don’t we compare the total weight first?',hint:'Why don’t we + verb',explain:'Why don’t we + base verb…?'},
    {id:'d4',type:'choice',prompt:'Which sentence is correct?',options:['I agree with you.','I am agree with you.','I’m agree.'],answer:0,hint:'“agree” is a verb.',explain:'“Je suis d’accord” = I agree (no “am”).'},
    {id:'d5',type:'choice',prompt:'You need time before you decide.',options:['Can I come back to you on that?','I decide later, maybe.','Wait, I reflect.'],answer:0,hint:'revenir vers vous',explain:'Can I come back to you on that? / Let me think about it.'},
    {id:'d6',type:'fill',prompt:'On the one hand, it’s cheaper. On the ___ hand, it’s heavier.',answer:['other'],hint:'d’un autre côté',explain:'On the one hand… on the other hand…'},
    {id:'d7',type:'choice',prompt:'Interrupt politely:',options:['Sorry to interrupt, but…','Stop, I speak now.','Wait, it’s my turn.'],answer:0,hint:'Apologise first.',explain:'Sorry to interrupt, but… / Can I just add something?'},
    {id:'d8',type:'choice',prompt:'Check that you understood:',options:['So what you’re saying is…?','You say what?','Repeat, I don’t understand nothing.'],answer:0,hint:'Reformulate.',explain:'Reformulate: “So what you’re saying is…”'}
  ],
  close:[
    {id:'c1',type:'choice',prompt:'You start closing the meeting.',options:['OK, let’s wrap up.','OK, it’s the end, bye.','We go to finish now.'],answer:0,hint:'wrap up = conclure',explain:'Let’s wrap up. / We’re nearly out of time.'},
    {id:'c2',type:'fill',prompt:'Complete: To ___ up, we’ve agreed to keep the composite panels.',answer:['sum'],hint:'pour résumer',explain:'To sum up,… = Pour résumer,…'},
    {id:'c3',type:'choice',prompt:'Confirm an action.',options:['David, you’ll send the prices by Friday, is that right?','David, prices, Friday, OK?','David, you must send prices.'],answer:0,hint:'who + what + by when + question',explain:'Who + will + what + by when + “is that right?”'},
    {id:'c4',type:'choice',prompt:'“Le compte rendu de réunion” in English:',options:['the minutes','the rendered account','the résumé'],answer:0,hint:'Like a unit of time…',explain:'The minutes. (A résumé is a CV in the US.)'},
    {id:'c5',type:'choice',prompt:'Follow-up email, first line after the greeting:',options:['Thank you for attending the meeting today.','Thank you for your presence at the meeting.','I remercie you for coming.'],answer:0,hint:'attend = participer',explain:'“Thank you for attending / joining” is natural. “Your presence” is a French calque.'},
    {id:'c6',type:'fill',prompt:'Complete: Our next meeting is ___ Tuesday 26 January.',answer:['on'],hint:'on + day/date',explain:'on Tuesday 26 January.'}
  ],
  ask:[
    {id:'q1',type:'choice',prompt:'A polite question: “Could you tell me ___?”',options:['when the panels arrive','when do the panels arrive','when arrive the panels'],answer:0,hint:'After “Could you tell me…”: normal order, no “do”.',explain:'Could you tell me + when + subject + verb: “when the panels arrive”.'},
    {id:'q2',type:'order',prompt:'Build the Wh- question.',words:['How long','will','the tests','take?'],answer:'How long will the tests take?',hint:'Question word + will + subject + verb.',explain:'How long + will + the tests + take?'},
    {id:'q3',type:'fill',prompt:'Complete: ___ you agree with the new deadline?',answer:['do'],hint:'Yes/No question in the present.',explain:'Do you agree…? (✕ Are you agree?)'},
    {id:'q4',type:'fill',prompt:'Complete: ___ is responsible for the certification? — Anna is.',answer:['who'],hint:'A person.',explain:'Who = qui. Who is responsible for…?'},
    {id:'q5',type:'choice',prompt:'Sarah: “Is the drawing ready?” It isn’t ready.',options:['Not yet. I’ll send it tomorrow.','No, it doesn’t.','Yes, it ready.'],answer:0,hint:'Short answer + detail.',explain:'“Not yet” + an offer. With “Is…?” the short answer is “No, it isn’t.”'},
    {id:'q6',type:'choice',prompt:'Julien: “Have you seen the stress report?”',options:['Yes, I have.','Yes, I saw.','Yes, I do.'],answer:0,hint:'Have…? → I have.',explain:'Repeat the auxiliary: Have you…? → Yes, I have. / No, I haven’t.'},
    {id:'q7',type:'order',prompt:'Build the polite question.',words:['Do you know','if','David','has sent','the prices?'],answer:'Do you know if David has sent the prices?',hint:'Do you know + if + sentence.',explain:'Do you know if… + normal order (David has sent).'},
    {id:'q8',type:'choice',prompt:'You don’t know the answer. What is the most professional reply?',options:['I’m not sure. Let me check and come back to you.','I don’t know.','No idea.'],answer:0,hint:'Add an action.',explain:'Admit it + promise an action.'},
    {id:'q9',type:'choice',prompt:'Check information: “The meeting is on Tuesday, ___?”',options:['isn’t it','is it','doesn’t it'],answer:0,hint:'is → isn’t it?',explain:'Positive sentence with “is” → “isn’t it?”'},
    {id:'q10',type:'fill',prompt:'Complete: How ___ does the cabinet weigh? — 18 kilos.',answer:['much'],hint:'Weight is not countable.',explain:'How much does it weigh? · How many cabinets? (countable)'}
  ]
};

/* ---------------------------------------------------------------
   5. DATA · VOCABULARY
   --------------------------------------------------------------- */
const VOCAB = {
  'Meeting basics':[
    ['agenda','l’ordre du jour','The list of topics for a meeting.','Please find the agenda below.','📋'],
    ['item / point','un point','One topic on the agenda.','Let’s move on to item three.','🔹'],
    ['the chair','la personne qui anime','The person who leads the meeting.','Laura is chairing the meeting.','🎤'],
    ['attendees / participants','les participants','The people who come to the meeting.','There are five attendees.','👥'],
    ['apologies','les excusés','People who cannot come (in the minutes).','Apologies: Anna Weber.','🙏'],
    ['the minutes','le compte rendu','The written record of a meeting.','I’ll send the minutes tomorrow.','📝'],
    ['AOB (any other business)','questions diverses','The last item: other topics.','Let’s talk about it under AOB.','➕'],
    ['action point (UK) / action item (US)','une action','A task with an owner and a deadline.','We have four action points.','✅'],
    ['to reschedule','changer la date','To change the date or time.','I need to reschedule our meeting.','📆'],
    ['to postpone','reporter','To move to a later date.','We postponed the review to Thursday.','⏭']],
  'Email':[
    ['subject line','l’objet','The title of the email.','Write a clear subject line.','✉'],
    ['greeting','la formule d’appel','The first words: Dear…, Hi…','Choose the right greeting.','👋'],
    ['sign-off','la formule de politesse','The last words: Kind regards,…','Match your sign-off to your greeting.','✍'],
    ['attached / attachment','en pièce jointe / la pièce jointe','A file sent with the email.','Please find the agenda attached.','📎'],
    ['to confirm attendance','confirmer sa présence','To say you will come.','Could you confirm your attendance by Friday?','✔'],
    ['in advance','à l’avance','Before the meeting.','Please send your slides in advance.','⏪'],
    ['to look forward to + -ing','avoir hâte de / au plaisir de','To be happy about a future event.','I look forward to seeing you.','😊'],
    ['reminder','un rappel','A message to help people remember.','Just a quick reminder about tomorrow.','⏰'],
    ['to forward','transférer','To send an email you received to someone else.','Could you forward this to Anna?','↪']],
  'Dates & times':[
    ['o’clock','heure pile','Exact hour, 12-hour clock.','It starts at four o’clock.','🕓'],
    ['half past','et demie','30 minutes after the hour.','half past four = 4:30','🕟'],
    ['quarter past (UK) / after (US)','et quart','15 minutes after the hour.','quarter past four = 4:15','🕓'],
    ['quarter to (UK) / of (US)','moins le quart','15 minutes before the hour.','quarter to five = 4:45','🕓'],
    ['noon / midday','midi','12:00.','Let’s meet at noon.','☀'],
    ['time zone','le fuseau horaire','The time in a region.','16:00 CET — what time zone are you in?','🌍'],
    ['by + day','au plus tard','The deadline.','Please reply by Friday.','⏳'],
    ['until','jusqu’à','All the time up to a moment.','I’m in the office until 6 pm.','➡'],
    ['a.m. / p.m.','du matin / de l’après-midi','Before / after noon.','7:00 a.m. in Seattle','🌗']],
  'Chairing':[
    ['to welcome','accueillir','To say hello and welcome people.','Welcome, everyone.','🤝'],
    ['to introduce','présenter (une personne)','To present a person.','I’d like to introduce Sarah.','🙋'],
    ['over to you','à vous','You give someone the floor.','Sarah, over to you.','🎙'],
    ['to move on to','passer à','To start the next item.','Let’s move on to item four.','⏩'],
    ['to sum up','résumer','To give a short summary.','To sum up, we agree on…','🧾'],
    ['to wrap up','conclure','To finish the meeting.','Let’s wrap up.','🎁'],
    ['to be on mute','avoir le micro coupé','Your microphone is off.','I think you’re on mute.','🔇'],
    ['to share your screen','partager son écran','Show your screen online.','Can you see my screen?','🖥'],
    ['to break up','couper (connexion)','The sound is cut because of a bad connection.','Sorry, you broke up.','📶']],
  'Discussion':[
    ['to agree (with)','être d’accord (avec)','To have the same opinion. ✕ I am agree','I agree with you.','👍'],
    ['to disagree','ne pas être d’accord','To have a different opinion.','I’m afraid I disagree.','👎'],
    ['up to a point','jusqu’à un certain point','Partly.','I agree up to a point, but…','〰'],
    ['to be convinced','être convaincu(e)','To be sure something is true.','I’m not convinced.','🧠'],
    ['to suggest','proposer','To give an idea.','I suggest we compare the weights.','💡'],
    ['point of view','point de vue','An opinion from one position.','From a design point of view,…','👓'],
    ['to come back to someone','revenir vers quelqu’un','To answer later.','Can I come back to you on that?','↩'],
    ['to interrupt','interrompre','To speak while someone is speaking.','Sorry to interrupt, but…','✋'],
    ['trade-off','un compromis','You win something and lose something.','It’s a trade-off between cost and weight.','⚖']],
  'Presence':[
    ['eye contact','le contact visuel','Looking at people’s eyes.','Keep eye contact with the room.','👀'],
    ['to pause','faire une pause','To stop speaking for a moment.','Pause after your question.','⏸'],
    ['to stress a word','accentuer un mot','To say a word stronger.','Stress the number.','🔊'],
    ['gesture','un geste','A movement of the hands.','Use open gestures.','🙌'],
    ['posture','la posture','How you stand or sit.','Good posture shows confidence.','🧍'],
    ['to fidget','gigoter / tripoter','To move small things nervously.','Don’t fidget with your pen.','🖊'],
    ['to capture attention','capter l’attention','To make people listen.','Start with a number to capture attention.','🎯']]
};

/* ---------------------------------------------------------------
   5b. DATA · CONVERSATION STUDIO (asking, answering, several speakers, 10 scenarios)
   --------------------------------------------------------------- */
const SAFETY = [
  ['Sorry, could you repeat the question?','Pardon, pourriez-vous répéter la question ?'],
  ['That’s a good question. Let me think.','Bonne question. Laissez-moi réfléchir.'],
  ['I’m not sure, but I’ll check and come back to you.','Je ne suis pas sûre, mais je vérifie et je reviens vers vous.'],
  ['I don’t have that figure with me. I’ll send it today.','Je n’ai pas ce chiffre sous la main. Je l’envoie aujourd’hui.'],
  ['Julien is the best person to answer that. Julien?','Julien est le mieux placé pour répondre. Julien ?'],
  ['Does that answer your question?','Est-ce que cela répond à votre question ?']
];
const MULTI = {
  'Give the floor':[['Sarah, would you like to comment?','Sarah, souhaitez-vous réagir ?'],['David, what’s your view on this?','David, quel est votre avis ?'],['Over to you, Julien.','À toi, Julien.'],['Anna, we haven’t heard from you yet.','Anna, nous ne t’avons pas encore entendue.']],
  'Take the floor':[['Can I just add something?','Puis-je ajouter quelque chose ?'],['Could I come in here?','Puis-je intervenir ?'],['Sorry to interrupt, but…','Désolée de vous interrompre, mais…'],['Can I just finish my point?','Puis-je finir mon idée ?']],
  'Link to what someone said':[['As Sarah said,…','Comme l’a dit Sarah,…'],['Building on David’s point,…','Pour compléter ce que dit David,…'],['I agree with Julien about the weight.','Je suis d’accord avec Julien sur le poids.'],['Going back to what Anna said,…','Pour revenir à ce qu’a dit Anna,…']],
  'Redirect a question':[['That’s a question for Julien. Julien?','C’est une question pour Julien. Julien ?'],['Anna is the best person to answer that.','Anna est la mieux placée pour répondre.'],['David, could you answer Sarah’s question?','David, pourriez-vous répondre à Sarah ?']],
  'Manage turns':[['One at a time, please.','Chacun son tour, s’il vous plaît.'],['David first, then Julien.','David d’abord, puis Julien.'],['Let David finish, please.','Laissez David terminer, s’il vous plaît.'],['Thanks for waiting, Julien. Go ahead.','Merci d’avoir attendu, Julien. Allez-y.']],
  'Summarise & check':[['So, David thinks…, and Julien thinks…','Donc, David pense que…, et Julien pense que…'],['Does everyone agree?','Tout le monde est d’accord ?'],['Any objections?','Des objections ?'],['So, we all agree that…','Donc, nous sommes tous d’accord pour…']]
};
const SPEAKERS = {
  L:{name:'Laura', ini:'LS', c:'c1', voice:null, vi:0},
  S:{name:'Sarah', ini:'SC', c:'c2', voice:'en-GB', vi:1},
  D:{name:'David', ini:'DM', c:'c3', voice:'en-US', vi:0},
  J:{name:'Julien', ini:'JM', c:'c4', voice:'en-GB', vi:2},
  A:{name:'Anna', ini:'AW', c:'c5', voice:'en-GB', vi:3}
};
const SCENARIOS = [
 {id:'smalltalk', stage:'Before we start', icon:'☕', title:'Small talk & tech check', role:'You are the chair', with:['S','D'],
  situation:'It’s 15:58. Sarah (London) and David (Seattle) have joined early. Julien is not here yet. You chat while you wait, check the sound, then start on time.',
  goal:'Welcome people by name, ask two small-talk questions, check the sound, start on time.',
  words:[['to join','rejoindre (une réunion)'],['on time','à l’heure'],['early','tôt / en avance'],['to wait for','attendre (quelqu’un)'],['the connection','la connexion'],['on mute','micro coupé'],['loud and clear','très bien (son)'],['the weather','la météo']],
  phrases:[['Welcome',[['Hi Sarah, thanks for joining.','Bonjour Sarah, merci d’être là.'],['Good morning, David — it’s early for you!','Bonjour David — c’est tôt pour vous !']]],
           ['Small-talk questions',[['How are you?','Comment allez-vous ?'],['How’s the weather in London?','Quel temps fait-il à Londres ?'],['Did you have a good weekend?','Bon week-end ?']]],
           ['Tech check & start',[['Can you hear me OK?','Vous m’entendez bien ?'],['Let’s give Julien two more minutes.','Laissons encore deux minutes à Julien.'],['OK, it’s four o’clock. Let’s start.','Bien, il est 16 h. Commençons.']]]],
  qa:[['How are you?','Fine, thanks. And you?','Very well, thank you. It’s been a busy week, but a good one. How about you?','Très bien, merci. Semaine chargée mais bonne. Et vous ?'],
      ['How’s the weather in France?','Cold but sunny.','It’s cold but sunny today. What about London?','Froid mais ensoleillé. Et à Londres ?'],
      ['Can you hear me?','Yes, perfectly.','Sorry, you’re breaking up a bit. Could you check your microphone?','Désolée, ça coupe un peu. Pouvez-vous vérifier votre micro ?'],
      ['Are we waiting for anyone?','Yes, for Julien.','Yes, we’re waiting for Julien. He’ll be here in a minute.','Oui, nous attendons Julien. Il arrive dans une minute.']],
  gram:['Present continuous for now','We’re waiting for Julien. · You’re breaking up. · It’s raining in London. → action happening now.'],
  dialogue:[['L','Hi Sarah, hi David. Thanks for joining. Can you hear me OK?','Bonjour Sarah, bonjour David. Merci d’être là. Vous m’entendez bien ?'],['S','Hi Laura. Yes, loud and clear.'],['D','Morning, everyone! I can hear you fine.'],['L','Great. David, it’s very early in Seattle, isn’t it?','Super. David, il est très tôt à Seattle, non ?'],['D','It’s seven a.m., but don’t worry — I’ve had my coffee!'],['L','Good! And Sarah, how’s the weather in London?','Très bien ! Et Sarah, quel temps fait-il à Londres ?'],['S','Grey and rainy, as usual. How about France?'],['L','Cold but sunny today. We’re just waiting for Julien. Let’s give him two more minutes.','Froid mais ensoleillé. On attend juste Julien. Laissons-lui deux minutes.'],['S','No problem.'],['L','OK, it’s four o’clock. Julien will join us soon, so let’s start.','Bien, il est 16 h. Julien va arriver, alors commençons.']],
  quiz:[{type:'choice',prompt:'Sarah asks: “How are you?” What do you answer?',options:['Very well, thanks. And you?','I’m going well.','Yes, thank you.'],answer:0,hint:'Answer + ask back.',explain:'Answer, then ask back: “And you?” / “How about you?”.'},
        {type:'order',prompt:'Build the tech-check question.',words:['Can','you','hear','me','OK?'],answer:'Can you hear me OK?',hint:'Can + you + verb…',explain:'Yes/No question: Can + person + verb.'},
        {type:'choice',prompt:'Julien is late. What do you say to the group?',options:['Let’s give him two more minutes.','We wait Julien.','Julien is in retard.'],answer:0,hint:'Let’s + verb.',explain:'“Let’s give him two more minutes.” · wait FOR someone · late ≠ “in retard”.'}],
  you:['Greet each person by name','Check the sound: “Can you hear me OK?”','Ask two small-talk questions','Answer Tisha’s question with 2 sentences','Start on time: “OK, it’s four o’clock. Let’s start.”'],
  tisha:['Plays Sarah, then David','“Hi Laura! Sorry, can you hear me?”','“How are you?” / “How’s the weather in France?”','“Are we waiting for anyone?”'],
  twist:'“Sorry, my camera isn’t working. Is that a problem?” → Laura: “No problem at all. We can hear you, that’s the main thing.”'},

 {id:'intros', stage:'Introductions', icon:'🤝', title:'A round of introductions', role:'You are the chair', with:['A','S'],
  situation:'Anna Weber (quality, Hamburg) joins the project today. Nobody knows her. You ask everyone to introduce themselves — and you introduce yourself.',
  goal:'Start the round, ask Anna two questions about her role, introduce yourself in three sentences, pass the floor.',
  words:[['a role','un rôle / un poste'],['to be in charge of','être responsable de'],['to be based in','être basé(e) à'],['to work on','travailler sur'],['a newcomer','une nouvelle personne'],['a department / a team','un service / une équipe'],['to design','concevoir'],['Nice to meet you.','Enchantée.']],
  phrases:[['Start the round',[['Let’s do a quick round of introductions.','Faisons un petit tour de table.'],['Anna, would you like to start?','Anna, voulez-vous commencer ?']]],
           ['Introduce yourself',[['I’m Laura Schmitt. I’m a mechanical designer.','Je suis Laura Schmitt, dessinatrice-projeteuse mécanique.'],['I design the cabinets for the galley.','Je conçois les meubles du galley.'],['I’ve worked on this project for two years.','Je travaille sur ce projet depuis deux ans.']]],
           ['Ask about someone',[['Could you tell us a bit about your role?','Pourriez-vous nous parler un peu de votre rôle ?'],['Which team are you in?','Dans quelle équipe êtes-vous ?'],['Where are you based?','Où êtes-vous basée ?']]],
           ['React',[['Welcome to the team, Anna.','Bienvenue dans l’équipe, Anna.'],['Nice to meet you.','Enchantée.']]]],
  qa:[['What do you do, Laura?','I’m a mechanical designer.','I’m a mechanical designer. I design the cabinets for aircraft galleys.','Je suis dessinatrice-projeteuse. Je conçois les meubles des galleys.'],
      ['How long have you worked on this project?','For two years.','I’ve worked on it for two years, since the first concept.','J’y travaille depuis deux ans, depuis le premier concept.'],
      ['Where are you based?','In France.','I’m based in France, near the factory.','Je suis basée en France, près de l’usine.'],
      ['Who should I contact about the drawings?','Me!','You can contact me directly. I’ll send you my details after the meeting.','Vous pouvez me contacter directement. Je vous envoie mes coordonnées après.']],
  gram:['How long + present perfect','How long have you worked here? → I’ve worked here for two years / since 2024. (✕ I work here since two years)'],
  dialogue:[['L','Before we start, let’s do a quick round of introductions. We have a new person today. Anna, would you like to start?','Avant de commencer, faisons un tour de table. Anna, voulez-vous commencer ?'],['A','Sure. Hello everyone. I’m Anna Weber. I work in quality and certification, and I’m based in Hamburg.'],['L','Welcome to the team, Anna. Could you tell us a bit about your role in the project?','Bienvenue Anna. Pourriez-vous nous parler de votre rôle dans le projet ?'],['A','Of course. I’m in charge of the inspection plan, and I check that the cabinets meet the certification rules.'],['L','Thank you. I’m Laura Schmitt. I’m a mechanical designer, and I design the galley cabinets. I’ve worked on this project for two years.','Merci. Je suis Laura Schmitt, je conçois les meubles du galley, depuis deux ans.'],['A','Nice to meet you, Laura. Who should I contact if I have questions about the drawings?'],['L','You can contact me directly. I’ll send you my details after the meeting. Sarah, over to you.','Vous pouvez me contacter directement. Sarah, à vous.'],['S','Thanks. I’m Sarah Collins, programme manager at the airline. I’m based in London.'],['L','Thank you, Sarah. Great — now we all know each other.','Merci Sarah. Parfait, nous nous connaissons tous maintenant.']],
  quiz:[{type:'order',prompt:'Build the polite question for Anna.',words:['Could you','tell us','a bit','about','your role?'],answer:'Could you tell us a bit about your role?',hint:'Could you tell us…',explain:'“Could you tell us a bit about…?” is friendly and professional.'},
        {type:'choice',prompt:'“How long have you worked on this project?”',options:['For two years.','Since two years.','Two years ago.'],answer:0,hint:'for + a period',explain:'for + a period (for two years) · since + a start point (since 2024).'},
        {type:'fill',prompt:'Complete: I’m ___ charge of the cabinet design.',answer:['in'],hint:'One small word.',explain:'to be in charge of = être responsable de.'}],
  you:['Start the round of introductions','Ask Tisha (Anna) two questions about her','Introduce yourself in 3 sentences: job · what you do · how long','Answer her question','Give the floor to the next person'],
  tisha:['Plays Anna (new, quality)','Introduces herself briefly','Asks: “What exactly do you design?”','Asks: “Who should I contact about the drawings?”'],
  twist:'“Sorry, what’s your surname again? Could you spell it?” → Laura: “Of course. Schmitt: S-C-H-M-I-double T.”'},

 {id:'agenda', stage:'Agenda', icon:'📋', title:'Questions about the agenda', role:'You are the chair', with:['S','D'],
  situation:'You present the agenda. Sarah wants to add the budget. David has to leave early and asks to present first.',
  goal:'Check the agenda with the group, accept or postpone a request, ask how much time is needed, give the new order.',
  words:[['an item','un point (de l’ordre du jour)'],['to add','ajouter'],['to change the order','changer l’ordre'],['to leave early','partir plus tôt'],['a time slot','un créneau'],['to postpone','reporter'],['at the end','à la fin'],['AOB','questions diverses']],
  phrases:[['Check the agenda',[['Is everyone happy with the agenda?','L’ordre du jour convient à tout le monde ?'],['Would anyone like to add anything?','Quelqu’un souhaite-t-il ajouter quelque chose ?']]],
           ['Accept / postpone',[['Of course. We can add it under AOB.','Bien sûr. On peut l’ajouter en questions diverses.'],['I’m afraid we don’t have time today. Can we discuss it next week?','Je crains que nous n’ayons pas le temps. On en parle la semaine prochaine ?']]],
           ['Ask & reorganise',[['How much time do you need?','De combien de temps avez-vous besoin ?'],['No problem, let’s move your item up.','Pas de problème, on avance votre point.'],['So, the new order is…','Donc, le nouvel ordre est…']]]],
  qa:[['Could we add the budget to the agenda?','Of course.','Of course. We can discuss it under AOB, at the end. Is that OK for you?','Bien sûr. On en parle en questions diverses, à la fin. Ça vous va ?'],
      ['Could I present first? I have to leave early.','No problem.','No problem, David. Let’s move your item up: you’ll present right after Sarah.','Pas de souci David, vous présentez juste après Sarah.'],
      ['How much time do you need?','About ten minutes.','About ten minutes. I only have three slides.','Environ dix minutes. J’ai seulement trois diapositives.'],
      ['How long is the meeting?','One hour.','One hour. We’ll finish at five o’clock.','Une heure. Nous finirons à 17 h.']],
  gram:['Could I…? / Could we…? = polite requests','Could we add…? · Could I present first? → Answer: Of course. / No problem. / I’m afraid not, because…'],
  dialogue:[['L','So, that’s the agenda. Is everyone happy with it? Would anyone like to add anything?','Voilà l’ordre du jour. Ça convient ? Quelqu’un veut ajouter quelque chose ?'],['S','Yes, could we add the budget? It’s quite urgent.'],['L','Of course. How much time do you need?','Bien sûr. De combien de temps avez-vous besoin ?'],['S','About ten minutes.'],['L','OK. Let’s discuss it under AOB, at the end. Is that OK for you?','D’accord. On en parle en questions diverses, à la fin. Ça vous va ?'],['S','Perfect, thanks.'],['D','Laura, sorry — I have to leave a bit early today. Could I present first?'],['L','No problem, David. Let’s move your item up. You’ll present right after Sarah’s update.','Pas de problème David. Vous présentez juste après Sarah.'],['D','Thanks, I appreciate it.'],['L','You’re welcome. So, the new order is: Sarah, David, then Julien and me, and AOB at the end. Let’s start.','Je vous en prie. Le nouvel ordre : Sarah, David, puis Julien et moi, et les questions diverses. Commençons.']],
  quiz:[{type:'choice',prompt:'Sarah wants to add a topic, but there is no time today. What do you say?',options:['I’m afraid we don’t have time today. Can we discuss it next week?','No. Not today.','It’s not possible, the agenda is closed.'],answer:0,hint:'I’m afraid… + a solution.',explain:'“I’m afraid…” softens the “no”, and you offer another time.'},
        {type:'order',prompt:'Build the question to check the agenda.',words:['Would','anyone','like to','add','anything?'],answer:'Would anyone like to add anything?',hint:'Would anyone like to…',explain:'Would anyone like to + verb …? = Quelqu’un souhaite-t-il…?'},
        {type:'choice',prompt:'“How much time do you need?”',options:['About ten minutes.','Since ten minutes.','During ten minutes ago.'],answer:0,hint:'About = environ.',explain:'About ten minutes = environ dix minutes.'}],
  you:['Present 3 items: First… Then… Finally…','Ask: “Would anyone like to add anything?”','Answer Tisha’s request (accept or postpone)','Ask: “How much time do you need?”','Say the new order clearly'],
  tisha:['Plays Sarah, then David','Sarah: “Could we add the budget?”','David: “Could I present first? I have to leave early.”'],
  twist:'“Could we finish fifteen minutes early today?” → Laura: “Let’s try. I’ll keep each item short — and we can move AOB to the email.”'},

 {id:'qanda', stage:'Presentation Q&A', icon:'🙋', title:'Answering questions after your update', role:'You are the presenter', with:['S','J'],
  situation:'You have just presented the Rev C changes. Sarah and Julien ask you questions. Answer with clear facts — and say it when you don’t know.',
  goal:'Invite questions, answer three of them with facts, say “I’ll check” once, check your answer is clear.',
  words:[['the weight','le poids'],['lighter','plus léger'],['a figure','un chiffre'],['a drawing','un plan'],['a change','une modification'],['to check','vérifier'],['to come back to someone','revenir vers quelqu’un'],['as soon as','dès que']],
  phrases:[['Invite questions',[['Does anyone have any questions?','Avez-vous des questions ?'],['I’m happy to take questions.','Je réponds volontiers à vos questions.']]],
           ['Answer clearly',[['Good question. The short answer is yes.','Bonne question. En bref : oui.'],['We save 2.4 kilos per galley.','Nous gagnons 2,4 kg par galley.'],['The main change is the shelf position.','La principale modification, c’est la position de l’étagère.']]],
           ['When you don’t know',[['I don’t have that figure with me, but I’ll check and send it today.','Je n’ai pas ce chiffre, mais je vérifie et je l’envoie aujourd’hui.'],['I’m not sure. Julien, do you know?','Je ne suis pas sûre. Julien, tu sais ?']]],
           ['Check',[['Does that answer your question?','Cela répond-il à votre question ?'],['Is that clear?','C’est clair ?']]]],
  qa:[['How much weight do we save?','2.4 kilos.','We save two point four kilos per galley.','Nous gagnons 2,4 kg par galley.'],
      ['When will the new drawings be ready?','By Friday.','By Friday. I’ll send them to you as soon as they’re ready.','D’ici vendredi. Je vous les envoie dès qu’ils sont prêts.'],
      ['Did you change the material of the shelf?','No, we didn’t.','No, we didn’t. We only changed the position — twenty millimetres up.','Non. Nous avons seulement changé la position, 20 mm plus haut.'],
      ['What’s the total cost of the change?','I’ll check.','I’m afraid I don’t have that figure with me. I’ll check with purchasing and come back to you today.','Je n’ai pas ce chiffre. Je vérifie avec les achats et je reviens vers vous aujourd’hui.']],
  gram:['Did you…? → Yes, we did. / No, we didn’t.','Past simple questions use DID + base verb: Did you change…? (✕ Did you changed). Short answer: No, we didn’t.'],
  dialogue:[['L','So, that’s the main change in Rev C. Does anyone have any questions?','Voilà la principale modification de la Rev C. Avez-vous des questions ?'],['S','Yes, thank you, Laura. How much weight do we save?'],['L','Good question. We save two point four kilos per galley.','Bonne question. Nous gagnons 2,4 kg par galley.'],['S','That’s great. And when will the new drawings be ready?'],['L','By Friday. I’ll send them to you as soon as they’re ready.','D’ici vendredi. Je vous les envoie dès qu’ils sont prêts.'],['J','Laura, did you change the material of the shelf?'],['L','No, we didn’t. We only changed the position — twenty millimetres up.','Non. Seulement la position, 20 mm plus haut.'],['S','One more question: what’s the total cost of the change?'],['L','I’m afraid I don’t have that figure with me. I’ll check with purchasing and come back to you today. Does that answer your question?','Je n’ai pas ce chiffre. Je vérifie avec les achats et je reviens vers vous. Cela vous convient ?'],['S','Yes, perfectly. Thanks.']],
  quiz:[{type:'choice',prompt:'Julien asks: “Did you change the material?”',options:['No, we didn’t. We only changed the position.','No, we don’t change.','No, we haven’t change it.'],answer:0,hint:'Did → didn’t.',explain:'Short answer with the same auxiliary: Did…? → No, we didn’t.'},
        {type:'choice',prompt:'You don’t know the total cost. What do you say?',options:['I don’t have that figure with me, but I’ll check and come back to you.','I don’t know.','Ask somebody else.'],answer:0,hint:'Not only “I don’t know”.',explain:'Admit it + promise an action. Very professional.'},
        {type:'order',prompt:'Build the checking question.',words:['Does','that','answer','your','question?'],answer:'Does that answer your question?',hint:'Does + that + verb…',explain:'Use it after every important answer.'}],
  you:['Present one change in 3 sentences','Invite questions','Answer 3 questions with facts (numbers, dates)','For one question, say: “I’ll check and come back to you.”','Check: “Does that answer your question?”'],
  tisha:['Plays Sarah (customer) and Julien','Asks about: the weight · the date · the cost','Asks: “Did you change the material?”'],
  twist:'“Why didn’t you tell us about this change before?” → Laura: “You’re right, I’m sorry. We decided it last week. From now on, I’ll inform you immediately.”'},

 {id:'clarify', stage:'Discussion', icon:'🔍', title:'Asking for clarification', role:'You are a participant', with:['J','D'],
  situation:'Julien explains a technical problem very fast and uses a word you don’t know. Then David’s connection breaks. You ask questions to understand — then you rephrase to check.',
  goal:'Ask someone to slow down, ask what a word means, rephrase, ask someone to repeat, confirm.',
  words:[['to catch','saisir / entendre'],['to repeat','répéter'],['to rephrase','reformuler'],['What do you mean by…?','Qu’entendez-vous par… ?'],['slowly','lentement'],['to break up','couper (son / connexion)'],['a misunderstanding','un malentendu'],['creep','fluage (déformation lente)']],
  phrases:[['I didn’t hear',[['Sorry, I didn’t catch that.','Pardon, je n’ai pas saisi.'],['Could you repeat that, please?','Pourriez-vous répéter ?'],['Sorry, you broke up a bit.','Pardon, ça a coupé un peu.']]],
           ['I didn’t understand',[['What do you mean by “creep”?','Qu’entendez-vous par « creep » ?'],['Could you explain that in a different way?','Pourriez-vous l’expliquer autrement ?'],['Could you give me an example?','Pourriez-vous donner un exemple ?'],['Could you speak a bit more slowly, please?','Pourriez-vous parler un peu plus lentement ?']]],
           ['Check you understood',[['So, if I understand correctly,…','Donc, si je comprends bien,…'],['Do you mean that…?','Voulez-vous dire que… ?'],['Just to be clear,…','Pour être sûre,…']]],
           ['When someone asks YOU',[['Sure. What I mean is…','Bien sûr. Ce que je veux dire, c’est…'],['In other words,…','Autrement dit,…']]]],
  qa:[['Do you mean that the panel is too weak?','Not exactly.','Not exactly. It’s strong enough today, but it may bend over time.','Pas exactement. Il est assez solide, mais il peut se déformer avec le temps.'],
      ['Is that clear?','Yes, thanks.','Almost. Could you give me an example?','Presque. Pourriez-vous donner un exemple ?'],
      ['Sorry, what did you say?','The fifteenth of March.','No problem. I said the panels arrive on the fifteenth of March.','Pas de problème. J’ai dit que les panneaux arrivent le 15 mars.'],
      ['Could you spell that?','Sure.','Sure. C-R-E-E-P. Creep.','Bien sûr. C-R-E-E-P.']],
  gram:['Rephrase with “So, …”','So, if I understand correctly, the bracket is strong today, but it may bend later? → statement order + rising voice at the end.'],
  dialogue:[['J','The problem is creep at the hinge: after ten thousand cycles, the bracket deforms by zero point three millimetres.'],['L','Sorry, Julien, I didn’t catch that. Could you speak a bit more slowly, please?','Pardon Julien, je n’ai pas saisi. Tu peux parler plus lentement ?'],['J','Of course. The problem… is creep… at the hinge.'],['L','What do you mean by “creep”?','Qu’entends-tu par « creep » ?'],['J','It’s a slow deformation. The material bends a little over time.'],['L','So, if I understand correctly, the bracket is strong today, but it may bend after many years?','Donc, si je comprends bien, la ferrure est solide, mais elle peut plier après des années ?'],['J','Exactly. After about ten thousand cycles.'],['D','Can I add… we have a thicker… that can…'],['L','Sorry, David, you broke up a bit. Could you repeat that, please?','Pardon David, ça a coupé. Pouvez-vous répéter ?'],['D','Sure. We have a thicker bracket that can solve the problem.'],['L','Great. Just to be clear: you can send us the new bracket for testing?','Super. Pour être sûre : vous pouvez nous envoyer la nouvelle ferrure pour essai ?'],['D','Yes, next week.']],
  quiz:[{type:'choice',prompt:'Julien uses a word you don’t know: “creep”.',options:['What do you mean by “creep”?','Creep? What is it in French?','I don’t understand nothing.'],answer:0,hint:'What do you mean by…?',explain:'Professional and natural. ✕ “I don’t understand nothing” (double negative).'},
        {type:'order',prompt:'Ask Julien to slow down.',words:['Could you','speak','a bit','more slowly,','please?'],answer:'Could you speak a bit more slowly, please?',hint:'Could you + verb…',explain:'Polite request: Could you + verb + please?'},
        {type:'choice',prompt:'David’s sound is cut. What do you say?',options:['Sorry, you broke up a bit. Could you repeat that, please?','Your connection is bad, speak louder.','Repeat.'],answer:0,hint:'You broke up…',explain:'“You broke up” = the sound was cut. Then a polite request.'}],
  you:['Ask Tisha to speak more slowly','Ask what one word means','Rephrase: “So, if I understand correctly,…”','Ask for an example','Confirm: “Just to be clear,…”'],
  tisha:['Plays Julien, then David','Speaks fast and uses a technical word (creep, clearance, tolerance, fatigue)','Pretends the connection is bad'],
  twist:'Tisha explains the word with another difficult word (“It’s a kind of plastic deformation”). → Laura: “Sorry, could you explain that in a simpler way? Could you give me an example?”'},

 {id:'opinion', stage:'Discussion', icon:'💬', title:'Giving a clear opinion', role:'You are a participant', with:['S','J','D'],
  situation:'Sarah asks you to choose between two hinges. Option A is cheaper but heavier. Option B is lighter and more reliable, but 10 % more expensive. You give a clear opinion with reasons, then ask the others.',
  goal:'Give your opinion in one sentence, give two reasons, answer an objection with “Yes, but…”, ask another person.',
  words:[['an option','une option'],['cheaper','moins cher'],['more expensive','plus cher'],['heavier / lighter','plus lourd / plus léger'],['reliable','fiable'],['a reason','une raison'],['to recommend','recommander'],['in the long term','à long terme']],
  phrases:[['Give your opinion',[['In my opinion, option B is better.','À mon avis, l’option B est meilleure.'],['I think we should choose option B.','Je pense que nous devrions choisir l’option B.'],['I’d recommend option B.','Je recommanderais l’option B.']]],
           ['Give reasons',[['For two reasons. First,… Second,…','Pour deux raisons. D’abord,… Ensuite,…'],['The main reason is that…','La raison principale, c’est que…']]],
           ['Compare',[['Option A is cheaper, but it’s heavier.','L’option A est moins chère, mais plus lourde.'],['Option B is more reliable than option A.','L’option B est plus fiable que l’option A.']]],
           ['Answer an objection & ask others',[['Yes, it is. But…','Oui, c’est vrai. Mais…'],['What do you think, Julien?','Qu’en penses-tu, Julien ?'],['Does anyone see it differently?','Quelqu’un a-t-il un autre avis ?']]]],
  qa:[['Which option do you prefer, Laura?','Option B.','In my opinion, option B is better, because it’s lighter and more reliable.','À mon avis, l’option B est meilleure, car plus légère et plus fiable.'],
      ['Why?','Because of the weight.','The main reason is the weight. Option B saves one kilo per galley.','La raison principale, c’est le poids : 1 kg de moins par galley.'],
      ['But isn’t option B more expensive?','Yes, but…','Yes, it is — about ten percent more. But we save fuel, so it’s cheaper in the long term.','Oui, environ 10 % de plus. Mais on économise du carburant : c’est moins cher à long terme.'],
      ['What do you think, Julien?','I agree.','I agree with Laura. Option B is also easier to certify.','Je suis d’accord avec Laura. L’option B est aussi plus facile à certifier.']],
  gram:['Comparatives','short adjective + -er: cheap → cheaper, heavy → heavier, light → lighter · long adjective: more reliable, more expensive · + than'],
  dialogue:[['S','Laura, we need to choose a hinge. Which option do you prefer?'],['L','In my opinion, option B is better.','À mon avis, l’option B est meilleure.'],['S','Why is that?'],['L','For two reasons. First, it’s lighter: it saves one kilo per galley. Second, it’s more reliable. It passed all the tests.','Pour deux raisons : elle est plus légère, et plus fiable. Elle a réussi tous les essais.'],['S','But isn’t option B more expensive?'],['L','Yes, it is — about ten percent more. But we save fuel, so in the long term it’s cheaper.','Oui, environ 10 % de plus. Mais on économise du carburant, donc à long terme c’est moins cher.'],['S','I see. That makes sense.'],['L','What do you think, Julien?','Qu’en penses-tu, Julien ?'],['J','I agree with Laura. Option B is also easier to certify.'],['L','Thanks, Julien. Does anyone see it differently?','Merci Julien. Quelqu’un a-t-il un autre avis ?'],['D','No, I think option B is the right choice.']],
  quiz:[{type:'choice',prompt:'Sarah: “Which option do you prefer?” Choose the best answer.',options:['In my opinion, option B is better, because it’s lighter.','I am prefer option B.','For me, it’s option B, it’s more light.'],answer:0,hint:'Opinion + because + reason.',explain:'Opinion + reason. ✕ “I am prefer” · ✕ “more light” → lighter.'},
        {type:'order',prompt:'Give your main reason.',words:['The main','reason','is','the weight.'],answer:'The main reason is the weight.',hint:'The main reason is…',explain:'A reason makes your opinion professional.'},
        {type:'fill',prompt:'Option A is ___ than option B. (cheap)',answer:['cheaper'],hint:'Short adjective + -er.',explain:'cheap → cheaper than.'}],
  you:['Give your opinion in one sentence','Give two reasons: “First,… Second,…”','Answer Tisha’s objection: “Yes, it is. But…”','Ask another person: “What do you think, …?”'],
  tisha:['Plays Sarah (customer)','“Which option do you prefer?” → “Why?”','Objection: “But isn’t option B more expensive?”'],
  twist:'“Our CEO prefers option A. Can you change your mind?” → Laura: “I understand. Could we show him the weight and fuel figures before he decides?”'},

 {id:'multi', stage:'Discussion', icon:'⚖', title:'Three people, two opinions: lead the discussion', role:'You are the chair', with:['D','J','A'],
  situation:'David proposes aluminium panels (cheaper). Julien disagrees (heavier). They talk at the same time. Anna says nothing. You manage the turns, summarise and reach a decision.',
  goal:'Stop two people talking at once, give the floor in order, summarise both positions, include the quiet person, decide and check.',
  words:[['a proposal','une proposition'],['one at a time','chacun son tour'],['to interrupt','interrompre'],['a position','une position / un avis'],['to sum up','résumer'],['a compromise','un compromis'],['to decide','décider'],['an objection','une objection']],
  phrases:[['Manage turns',[['One at a time, please.','Chacun son tour, s’il vous plaît.'],['David first, then Julien.','David d’abord, puis Julien.'],['Thank you, David. Julien, go ahead.','Merci David. Julien, vas-y.']]],
           ['Include everyone',[['Anna, we haven’t heard from you yet. What do you think?','Anna, on ne t’a pas encore entendue. Qu’en penses-tu ?'],['From a quality point of view?','Du point de vue qualité ?']]],
           ['Summarise positions',[['So, David thinks… and Julien thinks…','Donc David pense que… et Julien pense que…'],['As David said,…','Comme l’a dit David,…']]],
           ['Decide & check',[['Let’s do this: …','Faisons ainsi : …'],['Can we agree to…?','Pouvons-nous nous mettre d’accord pour… ?'],['Any objections? … Then that’s agreed.','Des objections ? … Alors c’est décidé.']]]],
  qa:[['Can I finish my point?','Of course.','Of course, David. Go ahead — Julien, you’re next.','Bien sûr David, allez-y. Julien, tu es le suivant.'],
      ['Anna, what do you think?','Both are OK.','From a quality point of view, both are OK, but aluminium needs new tests.','Du point de vue qualité, les deux vont, mais l’aluminium demande de nouveaux essais.'],
      ['Can we agree to compare the total weight first?','Yes, agreed.','Yes, that’s a good idea. Then we can decide with real figures.','Oui, bonne idée. On pourra décider avec de vrais chiffres.'],
      ['Who will do the comparison?','Julien and David.','Julien, could you do it with David by Friday?','Julien, peux-tu le faire avec David d’ici vendredi ?']],
  gram:['He thinks / she thinks: the -s!','David thinks… · Julien thinks… · Anna says… → third person = verb + s.'],
  dialogue:[['D','I suggest we switch to aluminium panels. They’re twenty percent cheaper.'],['J','Sorry, but that’s not a good idea. Aluminium is much heavier, and —'],['D','— but the price is —'],['L','One at a time, please. David first, then Julien.','Chacun son tour. David d’abord, puis Julien.'],['D','Thanks. The price is twenty percent lower, and we can deliver faster.'],['L','Thank you, David. Julien, go ahead.','Merci David. Julien, vas-y.'],['J','Aluminium is heavier. We’d need new stress calculations.'],['L','So, David thinks aluminium is cheaper and faster, and Julien thinks it’s too heavy. Anna, we haven’t heard from you yet. What do you think?','Donc David pense que c’est moins cher et plus rapide, Julien que c’est trop lourd. Anna, qu’en penses-tu ?'],['A','From a quality point of view, both are OK, but aluminium needs new tests.'],['L','Thank you, Anna. Let’s do this: we compare the total weight and cost first. Julien, could you do it with David by Friday?','Merci Anna. Faisons ainsi : on compare poids et coût. Julien, avec David, d’ici vendredi ?'],['J','Yes, no problem.'],['D','Fine by me.'],['L','Great. Any objections? … No? Then that’s agreed.','Parfait. Des objections ? Non ? Alors c’est décidé.']],
  quiz:[{type:'choice',prompt:'David and Julien are speaking at the same time.',options:['One at a time, please. David first, then Julien.','Stop! Be quiet, both of you.','Everybody speak together, it’s OK.'],answer:0,hint:'One at a time…',explain:'Polite, clear, and you decide the order.'},
        {type:'choice',prompt:'Anna hasn’t said anything. You need her opinion.',options:['Anna, we haven’t heard from you yet. What do you think?','Anna, why don’t you speak?','Anna, say something.'],answer:0,hint:'Name + open question.',explain:'Friendly and inclusive. The others sound like a criticism.'},
        {type:'order',prompt:'Summarise the two positions.',words:['So,','David thinks','it’s cheaper,','and Julien thinks','it’s too heavy.'],answer:'So, David thinks it’s cheaper, and Julien thinks it’s too heavy.',hint:'So, X thinks… and Y thinks…',explain:'Summarising shows you listened — and calms the discussion.'}],
  you:['Stop two people speaking at once','Give the floor in order','Summarise the two positions','Ask the quiet person for her opinion','Propose a decision and ask: “Any objections?”'],
  tisha:['Plays David, Julien AND Anna (changes voice!)','David and Julien interrupt each other','Anna stays silent until Laura asks her'],
  twist:'After the decision, David says: “I still don’t agree.” → Laura: “I understand, David. Let’s look at the figures on Friday and decide then.”'},

 {id:'negotiate', stage:'A problem', icon:'⏳', title:'The customer wants it earlier', role:'You are the project designer', with:['S'],
  situation:'Sarah (the customer) asks for the first shipset two weeks earlier. It’s difficult: the panels only arrive on 15 March. You ask questions, explain the problem and propose a compromise.',
  goal:'Ask why, explain the constraint with “because”, propose a solution with “What if…?”, ask “Would that work?”, promise a confirmation date.',
  words:[['a shipset','un jeu complet (pour un avion)'],['a deadline','une échéance'],['earlier / later','plus tôt / plus tard'],['to deliver','livrer'],['a constraint','une contrainte'],['a partial delivery','une livraison partielle'],['a compromise','un compromis'],['at the latest','au plus tard']],
  phrases:[['Ask questions to understand',[['Can I ask why you need it earlier?','Puis-je vous demander pourquoi vous en avez besoin plus tôt ?'],['What’s the latest date that works for you?','Quelle est la date limite pour vous ?'],['Do you need the full shipset, or only some parts?','Vous avez besoin du jeu complet ou de certaines pièces ?']]],
           ['Explain the problem',[['I’m afraid that’s difficult, because…','Je crains que ce soit difficile, car…'],['The problem is that the panels only arrive on 15 March.','Le problème, c’est que les panneaux n’arrivent que le 15 mars.']]],
           ['Propose & close',[['What if we delivered half of the cabinets first?','Et si nous livrions d’abord la moitié des meubles ?'],['Would that work for you?','Cela vous conviendrait ?'],['Let me check with production and confirm by Thursday.','Je vérifie avec la production et je confirme d’ici jeudi.']]]],
  qa:[['Can you deliver two weeks earlier?','It’s difficult.','I’m afraid that’s difficult, because the panels only arrive on the fifteenth of March.','Je crains que ce soit difficile : les panneaux n’arrivent que le 15 mars.'],
      ['Why do you need it earlier?','For the installation.','The aircraft enters service in May, and we need more time for installation.','L’avion entre en service en mai, il faut plus de temps pour l’installation.'],
      ['Would a partial delivery work for you?','Maybe.','Yes, that could work if we get the galley cabinets first.','Oui, si nous recevons d’abord les meubles du galley.'],
      ['When can you confirm?','By Thursday.','I’ll check with production and confirm by Thursday at the latest.','Je vérifie avec la production et je confirme jeudi au plus tard.']],
  gram:['What if we + past simple…? = a soft suggestion','What if we delivered half first? · What if we started on Monday? (past form, but it means the future — it sounds polite)'],
  dialogue:[['S','Laura, the airline needs the first shipset two weeks earlier. Can you do that?'],['L','I understand. Can I ask why you need it earlier?','Je comprends. Puis-je vous demander pourquoi ?'],['S','The aircraft enters service in May, and we need more time for installation.'],['L','I see. I’m afraid two weeks is difficult, because the panels only arrive on the fifteenth of March.','Je vois. Deux semaines, c’est difficile, car les panneaux arrivent le 15 mars.'],['S','Is there any solution?'],['L','What if we delivered half of the cabinets first, on the first of March, and the rest on the fifteenth?','Et si on livrait la moitié des meubles le 1er mars, et le reste le 15 ?'],['S','Hmm. Which cabinets would come first?'],['L','The galley cabinets. They take the longest to install. Would that work for you?','Les meubles du galley : ce sont les plus longs à installer. Cela vous conviendrait ?'],['S','Yes, that could work.'],['L','Great. Let me check with production, and I’ll confirm by Thursday at the latest.','Parfait. Je vérifie avec la production et je confirme jeudi au plus tard.'],['S','Perfect. Thank you, Laura.']],
  quiz:[{type:'choice',prompt:'You must say it’s difficult — politely.',options:['I’m afraid that’s difficult, because the panels arrive on 15 March.','No, impossible.','You are asking too much.'],answer:0,hint:'I’m afraid… because…',explain:'“I’m afraid” + a reason. You keep the relationship.'},
        {type:'order',prompt:'Propose a compromise.',words:['What if','we delivered','half','of the cabinets','first?'],answer:'What if we delivered half of the cabinets first?',hint:'What if we + past…',explain:'“What if we…?” is a soft, open suggestion.'},
        {type:'choice',prompt:'Sarah: “When can you confirm?”',options:['By Thursday at the latest.','Until Thursday.','Thursday latest maybe.'],answer:0,hint:'by = au plus tard',explain:'by Thursday (at the latest) = jeudi au plus tard · until = jusqu’à.'}],
  you:['Ask why (one question)','Explain the constraint with “because”','Propose a compromise: “What if we…?”','Ask: “Would that work for you?”','Promise a date: “I’ll confirm by…”'],
  tisha:['Plays Sarah (customer, a bit stressed)','“Can you deliver two weeks earlier?”','Asks: “Is there any solution?” / “Which cabinets first?”'],
  twist:'“My manager says partial deliveries are not possible.” → Laura: “I see. What if we asked production to work on Saturdays? Let me check the cost and come back to you.”'},

 {id:'actions', stage:'Close', icon:'✅', title:'Who does what, by when?', role:'You are the chair', with:['D','J','A','S'],
  situation:'It’s the end of the meeting. You confirm the action points. Julien can’t make his deadline, Anna isn’t sure who does the test plan, and Sarah asks about the next meeting.',
  goal:'Give three actions (name + task + deadline), check they are realistic, accept a new date, answer a question, check nothing is missing.',
  words:[['an action point','une action'],['the owner','le/la responsable'],['a deadline','une échéance'],['by Friday','d’ici vendredi (au plus tard)'],['to take care of','s’occuper de'],['realistic','réaliste'],['too soon','trop tôt'],['to confirm','confirmer']],
  phrases:[['Assign',[['David, could you send the prices by Friday?','David, pourriez-vous envoyer les prix d’ici vendredi ?'],['Who can take care of the test plan?','Qui peut s’occuper du plan d’essais ?']]],
           ['Check',[['…, is that right?','…, c’est bien ça ?'],['Is that realistic for you?','C’est réaliste pour toi ?'],['Have I missed anything?','Ai-je oublié quelque chose ?']]],
           ['Answer as the owner',[['Yes, no problem.','Oui, pas de problème.'],['I’m afraid Wednesday is too soon. Could we say Friday?','Mercredi, c’est trop tôt. On dit vendredi ?'],['I’ll take care of it.','Je m’en occupe.']]]],
  qa:[['David, could you send the prices by Friday?','Yes, no problem.','Yes, no problem. I’ll send them on Thursday.','Oui, pas de problème. Je les envoie jeudi.'],
      ['Julien, is Wednesday realistic for you?','No, too soon.','I’m afraid it’s too soon. Could we say Friday?','Je crains que ce soit trop tôt. On dit vendredi ?'],
      ['Who’s taking care of the test plan?','I am.','I’ll take care of it. I’ll send it to you by Monday.','Je m’en occupe. Je vous l’envoie d’ici lundi.'],
      ['Have I missed anything?','No.','Just one thing: when is the next meeting?','Juste une chose : quand est la prochaine réunion ?']],
  gram:['I’ll + verb = a promise / a decision now','I’ll take care of it. · I’ll send the minutes tomorrow. · I’ll check. → will = je m’engage.'],
  dialogue:[['L','OK, let’s confirm the action points. David, could you send the new prices by Friday?','Confirmons les actions. David, les nouveaux prix d’ici vendredi ?'],['D','Yes, no problem.'],['L','Thanks. Julien, could you update the stress report by Wednesday? Is that realistic for you?','Merci. Julien, le rapport de calcul d’ici mercredi ? C’est réaliste ?'],['J','I’m afraid Wednesday is too soon. Could we say Friday?'],['L','Friday is fine. Anna, you had a question?','Vendredi, ça va. Anna, tu avais une question ?'],['A','Yes. Who’s taking care of the test plan?'],['L','I’ll take care of it. I’ll send it to you by Monday. Have I missed anything?','Je m’en occupe, je te l’envoie d’ici lundi. Ai-je oublié quelque chose ?'],['S','Just one thing: when is the next meeting?'],['L','Good point. Our next meeting is on Tuesday the twenty-sixth, at the same time. I’ll send the minutes tomorrow.','Bonne remarque. Prochaine réunion mardi 26, même heure. J’envoie le compte rendu demain.'],['S','Perfect. Thanks, everyone.']],
  quiz:[{type:'choice',prompt:'The deadline is too soon for you. What do you say?',options:['I’m afraid Friday is too soon. Could we say Tuesday?','Friday is impossible for me, no.','I can’t, sorry, bye.'],answer:0,hint:'I’m afraid… + a new date.',explain:'Say no politely AND propose a new date.'},
        {type:'fill',prompt:'Complete: I’ll send it ___ Monday at the latest.',answer:['by'],hint:'au plus tard',explain:'by Monday = lundi au plus tard.'},
        {type:'order',prompt:'Check that nothing is missing.',words:['Have','I','missed','anything?'],answer:'Have I missed anything?',hint:'Have + I + past participle…',explain:'Present perfect question: Have I missed…?'}],
  you:['Give 3 actions: name + task + deadline','Ask: “Is that realistic for you?”','React when Tisha says no: accept a new date','Answer a question about the next meeting','Ask: “Have I missed anything?”'],
  tisha:['Plays David, Julien, Anna and Sarah','Julien: “Wednesday is too soon.”','Anna: “Who’s taking care of the test plan?”','Sarah: “When is the next meeting?”'],
  twist:'David refuses a task: “Sorry, that’s not my job.” → Laura: “OK, no problem. Who would be the best person to do it?”'},

 {id:'catchup', stage:'After the meeting', icon:'📞', title:'Anna missed the meeting: a quick call', role:'You are the chair', with:['A'],
  situation:'Anna missed yesterday’s meeting. She calls you to know what was decided. She asks questions; you summarise the decisions and explain her action.',
  goal:'Answer the call politely, summarise one decision in the past, explain Anna’s action, answer two questions, offer the minutes.',
  words:[['to miss (a meeting)','manquer (une réunion)'],['to catch up','se mettre à jour / rattraper'],['a decision','une décision'],['we decided to…','nous avons décidé de…'],['the outcome','le résultat'],['the minutes','le compte rendu'],['next steps','prochaines étapes'],['Let me know.','Tiens-moi au courant.']],
  phrases:[['Start the call',[['Hi Anna, of course. How can I help?','Bonjour Anna, bien sûr. Que puis-je faire pour toi ?'],['No problem at all.','Aucun problème.']]],
           ['Summarise the past',[['We decided to keep the composite panels.','Nous avons décidé de garder les panneaux composites.'],['The main decision was…','La décision principale était…'],['David agreed, but…','David était d’accord, mais…']]],
           ['Her action & close',[['Could you check the certification rules by Monday?','Pourrais-tu vérifier les règles de certification d’ici lundi ?'],['I’ll send you the minutes today.','Je t’envoie le compte rendu aujourd’hui.'],['Let me know if you have any questions.','N’hésite pas si tu as des questions.']]]],
  qa:[['What did you decide about the panels?','To keep the composite ones.','We decided to keep the composite panels for Rev D. The aluminium option was too heavy.','Nous avons décidé de garder les composites. L’aluminium était trop lourd.'],
      ['Did David agree?','Yes, he did.','Yes, he did. But he’ll send us new prices by Friday.','Oui. Mais il envoie de nouveaux prix d’ici vendredi.'],
      ['Do I need to do anything?','Yes.','Yes. Could you check the certification rules for the new hinge by Monday?','Oui. Pourrais-tu vérifier les règles de certification de la charnière d’ici lundi ?'],
      ['When is the next meeting?','On the 26th.','On Tuesday the twenty-sixth of January, at four pm CET.','Le mardi 26 janvier, à 16 h (heure de Paris).']],
  gram:['Past simple to report a meeting','What did you decide? → We decided… · Did David agree? → Yes, he did. · The option was too heavy.'],
  dialogue:[['A','Hi Laura, it’s Anna. Sorry I missed the meeting yesterday. Do you have five minutes?'],['L','Hi Anna, of course. No problem at all. How can I help?','Bonjour Anna, bien sûr, aucun problème. Que puis-je faire ?'],['A','What did you decide about the panels?'],['L','We decided to keep the composite panels for Rev D. The aluminium option was too heavy.','Nous avons décidé de garder les composites. L’aluminium était trop lourd.'],['A','OK. Did David agree?'],['L','Yes, he did. But he’ll send us new prices by Friday.','Oui, mais il envoie de nouveaux prix d’ici vendredi.'],['A','Good. Do I need to do anything?'],['L','Yes. Could you check the certification rules for the new hinge by Monday?','Oui. Pourrais-tu vérifier les règles de certification de la nouvelle charnière d’ici lundi ?'],['A','Sure, I can do that. When is the next meeting?'],['L','On Tuesday the twenty-sixth, at four pm. I’ll send you the minutes today.','Mardi 26 à 16 h. Je t’envoie le compte rendu aujourd’hui.'],['A','Great. Thanks a lot, Laura.'],['L','You’re welcome. Let me know if you have any questions.','Je t’en prie. N’hésite pas si tu as des questions.']],
  quiz:[{type:'choice',prompt:'Anna: “What did you decide?”',options:['We decided to keep the composite panels.','We have decide to keep the composite panels.','We decide keep the composite panels.'],answer:0,hint:'Past simple: decided.',explain:'Finished meeting (yesterday) → past simple: we decided to + verb.'},
        {type:'choice',prompt:'Anna: “Did David agree?”',options:['Yes, he did.','Yes, he agreed did.','Yes, he does.'],answer:0,hint:'Did → did.',explain:'Did…? → Yes, he did. / No, he didn’t.'},
        {type:'order',prompt:'Anna’s question: build it.',words:['Do','I','need to','do','anything?'],answer:'Do I need to do anything?',hint:'Do + I + need to…',explain:'Do I need to + verb…? = Est-ce que je dois… ?'}],
  you:['Answer the call politely','Summarise one decision: “We decided to…”','Explain Tisha’s (Anna’s) action with a deadline','Answer two questions','Offer the minutes'],
  tisha:['Plays Anna on the phone','“What did you decide?” / “Did David agree?”','“Do I need to do anything?” / “When is the next meeting?”'],
  twist:'“Why did you choose composite? I prefer aluminium.” → Laura: “I understand. The main reason was the weight: aluminium was 1.2 kilos heavier per galley.”'}
];
const CONV_QUESTIONS = SCENARIOS.flatMap(sc => sc.quiz.map((q, i) => ({...q, id:'cv-' + sc.id + '-' + i})));

/* ---------------------------------------------------------------
   6. STATE · PROGRESS
   --------------------------------------------------------------- */
const STORAGE_KEY = 'laura-lesson-03-meeting-v1';
const SKILLS = [
  'Write a structured invitation email', 'Use appropriate greetings and sign-offs', 'Write and say dates and times (UK / US)',
  'Open a meeting and introduce participants', 'Present an agenda and manage the floor', 'Express agreement, disagreement and hesitation with reasons',
  'Use eye contact, pauses and posture', 'Close a meeting with a summary and action points', 'Write a follow-up email with minutes',
  'Ask questions and ask for clarification in a meeting', 'Answer questions clearly (direct answer + detail)', 'Interact with several speakers (give/take the floor, summarise, decide)'
];
const GAME_ITEMS = [
  ...Object.keys(ORDER_EMAILS).map(k => ({id:'eb-' + k, label:'Email builder ' + k})),
  {id:'sort-parts', label:'Phrase sorter'}, {id:'clock-read', label:'Clock: read'}, {id:'clock-set', label:'Clock: listen & set'},
  {id:'sort-ukus', label:'UK or US'}, {id:'ord-open', label:'Opening sequence'}, {id:'agenda', label:'Agenda maker'},
  {id:'chair', label:'Chair’s challenge'}, {id:'sort-dodont', label:'Do or don’t'}, {id:'pause', label:'Pause lab'},
  {id:'sort-thermo', label:'Agreement thermometer'}, {id:'debate', label:'Debate arena'}, {id:'roulette', label:'Role-play roulette'},
  {id:'ord-close', label:'Closing sequence'}, {id:'tracker', label:'Action tracker'},
  ...SCENARIOS.map(sc => ({id:'conv-' + sc.id, label:'Role play: ' + sc.title})),
  ...STAGES.map((s, i) => ({id:'stage-' + i, label:'Stage ' + (i + 1)}))
];
const ITEMS = [...Object.values(QUESTIONS).flat(), ...CONV_QUESTIONS, ...GAME_ITEMS];
const $ = id => document.getElementById(id);
const trackedFields = 'textarea:not(#reportText):not(#followDraft), #sessionDate, #lessonUrl, #french, #guided, #accent, #speed, .skillstatus select, .survey select';
let state = {answers:{}, results:{}, fields:{}, counts:{}};
let toastTimer;

function escapeHtml(value) {
  const chars = {'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'};
  return String(value).replace(/[&<>"']/g, char => chars[char]);
}
const nl2br = s => escapeHtml(s).replace(/\n/g, '<br>');
const shuffle = list => {
  const a = list.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
};
const pick = list => list[Math.floor(Math.random() * list.length)];
function shuffledNotSame(list) {
  if (list.length < 2) return list.slice();
  let s = shuffle(list);
  let tries = 0;
  while (s.every((v, i) => v === list[i]) && tries++ < 10) s = shuffle(list);
  return s;
}

function toast(message) {
  const box = $('toast');
  box.textContent = message;
  box.classList.add('visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => box.classList.remove('visible'), 3200);
}
function score() {
  return {
    attempted: ITEMS.filter(item => item.id in state.results).length,
    correct: ITEMS.filter(item => state.results[item.id] === true).length,
    total: ITEMS.length,
    games: GAME_ITEMS.filter(item => state.results[item.id] === true).length
  };
}
function setResult(id, value) {
  // A completed game stays completed.
  if (state.results[id] === true && GAME_ITEMS.some(g => g.id === id)) { save(); return; }
  state.results[id] = value;
  save();
}
function reportData() {
  const {attempted, correct, total, games} = score();
  const statuses = SKILLS.map((skill, index) => skill + ': ' + $('skill-' + index).value).join(' | ');
  const survey = ['sv-useful','sv-games','sv-level'].map(id => $(id).value || '—');
  return [
    $('sessionDate').value || 'Date to complete', 'Laura Schmitt',
    'Lesson 03 — One invitation. One perfect meeting.',
    'Invite people to a meeting by email; write and say dates and times (UK/US); open and chair a meeting; present speakers and the agenda; express clear opinions; ask questions and ask for clarification; answer questions; take part actively and interact with several speakers; express agreement, disagreement and hesitation with reasons; close with a summary and action points; write a follow-up email',
    'Email structure (subject, greeting, opening line, purpose, details, agenda, request, closing line, sign-off, signature); greetings and sign-offs by relationship and country; UK/US date and time formats; o’clock / half past / quarter to; oh vs zero; prepositions of time; opening route; introductions; agenda phrases; chairing phrases; body language, eye contact and pauses; opinion, agreement and disagreement language; argument connectors; closing route; minutes and action points; question forms (yes/no, Wh-, indirect, checking) and short answers; the 3-part answer; turn-taking and multi-speaker phrases; 10 structured meeting conversations (small talk, introductions, agenda, Q&A, clarification, opinion, multi-speaker discussion, negotiation, action points, catch-up call)',
    'Clickable email anatomy; greeting finder; email ordering (4 email types); phrase sorting; clock game (read / listen & set); UK-US sorting; opening and closing sequences; agenda maker with generated script; chairing situations; do/don’t sorting; pause lab; agreement thermometer; debate arena; role-play roulette; scenario studio (10 scenarios: key words, phrases, questions & answers, model dialogues with rehearse mode, quick checks, live role cards); listening action tracker with generated follow-up email; staged full-meeting role play; multiple choice; gap fill; sentence tiles; flashcards; recordings',
    `${correct}/${attempted} checked (${total} available)`,
    `${games}/${GAME_ITEMS.length} game items completed`,
    'Open a meeting, introduce participants, present the agenda; ask and answer questions; ask for clarification; give and defend an opinion; manage a discussion with several speakers; negotiate a deadline; close with actions (role plays with recording)',
    'Invitation email; follow-up email with minutes and actions', 'Model meeting opening; end-of-meeting summary and actions; colleague statements; 10 multi-speaker model dialogues (UK/US voices)',
    'Organise and chair an international design review (aviation cabin interiors)',
    statuses, 'Useful: ' + survey[0] + ' | Games: ' + survey[1] + ' | Level: ' + survey[2],
    $('strengths').value || 'To complete', $('difficulties').value || 'To complete',
    $('nextSteps').value, $('lessonUrl').value || 'To add'
  ];
}
function updateProgress() {
  const {attempted, correct, total} = score();
  $('answeredMetric').textContent = attempted + ' / ' + total;
  $('correctMetric').textContent = correct;
  $('percentMetric').textContent = attempted ? Math.round(correct / attempted * 100) + '%' : '0%';
  $('progressBar').style.width = (attempted / total * 100) + '%';
  $('reportText').value = reportData().map(text => String(text).replace(/\t/g,' ').replace(/[\r\n]+/g,' / ')).join('\t');
  updateGameScores();
}
function save() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch { /* storage unavailable */ }
  updateProgress();
}
function restore() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (saved?.answers && saved.results && saved.fields) state = {counts:{}, ...saved};
  } catch { /* default state */ }
  document.querySelectorAll(trackedFields).forEach(field => {
    if (!(field.id in state.fields)) return;
    if (field.type === 'checkbox') field.checked = state.fields[field.id];
    else field.value = state.fields[field.id];
  });
}
const guided = () => $('guided').checked;

/* ---------------------------------------------------------------
   7. AUDIO · speech synthesis + recorder
   --------------------------------------------------------------- */
const DAYS = {Mon:'Monday', Tue:'Tuesday', Wed:'Wednesday', Thu:'Thursday', Fri:'Friday', Jan:'January'};
function spokenText(text) {
  return text
    .replace(/\[link\]/g, '')
    .replace(/(\d{1,2}):00\s?(a\.m\.|p\.m\.|AM|PM)/g, '$1 $2')
    .replace(/(\d{1,2}):00–(\d{1,2}):00/g, '$1 hundred to $2 hundred')
    .replace(/\b(\d{2}):00\b/g, '$1 hundred')
    .replace(/\b(\d{1,2}):0(\d)\b/g, '$1 oh $2')
    .replace(/(\d+)\s?mm\b/g, '$1 millimetres')
    .replace(/\bCET\b/g, 'C E T').replace(/\bAOB\b/g, 'A O B').replace(/\bPT\b/g, 'Pacific Time')
    .replace(/\b(Mon|Tue|Wed|Thu|Fri|Jan)\b/g, m => DAYS[m])
    .replace(/–/g, ', ').replace(/\n/g, '. ').replace(/\.\s*\./g, '.');
}
let speakQueueId = 0;
function speak(text, onEnd, opts = {}) {
  if (!text || !text.trim()) { toast('Add some text first.'); return; }
  if (!('speechSynthesis' in window)) { toast('Speech is unavailable in this browser.'); return; }
  const speech = window.speechSynthesis;
  if (!opts.keepQueue) { speech.cancel(); speakQueueId++; }
  const utterance = new SpeechSynthesisUtterance(spokenText(text));
  const accent = opts.accent || $('accent').value;
  utterance.lang = accent;
  utterance.rate = Number($('speed').value) * (opts.rateMul || 1);
  const voices = speech.getVoices().filter(voice => voice.lang.toLowerCase().replace('_','-').startsWith('en'));
  const pool = voices.filter(v => v.lang.replace('_','-').toLowerCase() === accent.toLowerCase());
  const voice = (opts.voiceIndex != null && pool.length ? pool[opts.voiceIndex % pool.length] : pool[0]) || voices[0];
  if (voice) utterance.voice = voice;
  utterance.onerror = event => {
    if (!['canceled', 'interrupted'].includes(event.error)) toast('Audio could not play. Check your browser’s English voices.');
  };
  if (onEnd) utterance.onend = onEnd;
  speech.speak(utterance);
}
function setupRecorders() {
  document.querySelectorAll('.recorder').forEach(box => {
    const name = box.dataset.recorder;
    box.innerHTML = `<b class="micro">🎙 RECORD YOURSELF</b>
      <button type="button" class="small rec-start">● Record</button>
      <button type="button" class="small rec-stop" disabled>■ Stop</button>
      <audio controls hidden></audio>
      <a class="small rec-dl" hidden download="Laura_Lesson03_${name}.webm">↓ Download</a>
      <span class="micro rec-status"></span>`;
    const start = box.querySelector('.rec-start'), stop = box.querySelector('.rec-stop');
    const audio = box.querySelector('audio'), dl = box.querySelector('.rec-dl'), status = box.querySelector('.rec-status');
    let recorder, chunks = [], stream;
    start.addEventListener('click', async () => {
      if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) { status.textContent = 'Recording is not available in this browser.'; return; }
      try {
        stream = await navigator.mediaDevices.getUserMedia({audio:true});
        chunks = [];
        recorder = new MediaRecorder(stream);
        recorder.ondataavailable = e => e.data.size && chunks.push(e.data);
        recorder.onstop = () => {
          const blob = new Blob(chunks, {type: recorder.mimeType || 'audio/webm'});
          const url = URL.createObjectURL(blob);
          audio.src = url; audio.hidden = false;
          const ext = (recorder.mimeType || '').includes('mp4') ? 'm4a' : 'webm';
          dl.href = url; dl.download = `Laura_Lesson03_${name}.${ext}`; dl.hidden = false;
          status.textContent = 'Listen to yourself, then try again with keywords only.';
          stream.getTracks().forEach(t => t.stop());
        };
        recorder.start();
        start.classList.add('recording'); start.disabled = true; stop.disabled = false;
        status.textContent = 'Recording… speak now.';
      } catch { status.textContent = 'Microphone access was refused.'; }
    });
    stop.addEventListener('click', () => {
      if (recorder?.state === 'recording') recorder.stop();
      start.classList.remove('recording'); start.disabled = false; stop.disabled = true;
    });
  });
}

/* ---------------------------------------------------------------
   8. QUESTIONS (choice · fill · order)
   --------------------------------------------------------------- */
function normalize(value) {
  return value.toLowerCase().replace(/[’‘]/g, "'").replace(/[.,!?]/g, '').replace(/\s+/g, ' ').trim();
}
function showFeedback(card, message, kind) {
  const box = card.querySelector('.feedback');
  box.textContent = message;
  box.className = 'feedback ' + kind;
}
function showResult(item, card) {
  if (!(item.id in state.results)) { showFeedback(card, '', ''); return; }
  const correct = state.results[item.id];
  const incorrect = guided() ? 'Try again or use Hint.' : 'Try again.';
  showFeedback(card, correct ? '✓ Correct. ' + item.explain : '✕ ' + incorrect, correct ? 'good' : 'bad');
}
function helpButtons() {
  return '<button class="small hint" type="button">◈ Hint</button> <button class="small reveal" type="button">✓ Show answer</button><div class="feedback" role="status"></div>';
}
function questionMarkup(question) {
  let controls, type;
  if (question.type === 'choice') {
    type = 'Choose the best answer';
    controls = '<div class="options">' + shuffledNotSame(question.options.map((o, i) => [o, i])).map(([option, index]) =>
      `<button type="button" class="option" data-index="${index}" aria-pressed="false">${escapeHtml(option)}</button>`).join('') + '</div>';
  } else if (question.type === 'fill') {
    type = 'Fill the gap';
    controls = `<div class="answer-box"><input autocomplete="off" aria-labelledby="${question.id}-prompt" placeholder="Type your answer…"><button type="button" class="small check">Check answer</button></div>`;
  } else {
    type = 'Build the sentence';
    const order = shuffledNotSame(question.words.map((_, i) => i));
    controls = '<p class="micro">Tap a tile to add it. Tap it again in your sentence to remove it.</p><div class="tiles">' +
      order.map(index => `<button type="button" class="tile" data-tile="${index}">${escapeHtml(question.words[index])}</button>`).join('') +
      '</div><div class="arranged" role="group" aria-label="Your sentence"></div>' +
      '<button type="button" class="small check">Check sentence</button> <button type="button" class="small clear">Clear tiles</button>';
  }
  return `<article class="question" id="${question.id}"><div class="tag">${type}</div><h4 id="${question.id}-prompt">${escapeHtml(question.prompt)}</h4>${controls}${helpButtons()}</article>`;
}
function renderTiles(question, card) {
  const selected = state.answers[question.id] || [];
  card.querySelector('.arranged').innerHTML = selected.map(index =>
    `<button type="button" class="arranged-tile" data-remove="${index}" aria-label="Remove ${escapeHtml(question.words[index])}">${escapeHtml(question.words[index])}</button>`).join('');
  card.querySelectorAll('.tile').forEach(tile => tile.disabled = selected.includes(Number(tile.dataset.tile)));
}
function renderChoices(question, card) {
  const chosen = state.answers[question.id];
  const correct = state.results[question.id];
  card.querySelectorAll('.option').forEach(button => {
    const selected = Number(button.dataset.index) === chosen;
    button.setAttribute('aria-pressed', selected);
    button.classList.toggle('correct', selected && correct === true);
    button.classList.toggle('incorrect', selected && correct === false);
  });
}
function recordCheck(item, card, correct) { state.results[item.id] = correct; showResult(item, card); save(); }
function editAnswer(item, card, value) { state.answers[item.id] = value; delete state.results[item.id]; showResult(item, card); save(); }
function checkQuestion(question, card) {
  const value = question.type === 'fill' ? card.querySelector('input').value :
    (state.answers[question.id] || []).map(index => question.words[index]).join(' ');
  if (!value.trim()) { showFeedback(card, 'Add an answer first.', 'help'); return; }
  recordCheck(question, card, [].concat(question.answer).some(answer => normalize(answer) === normalize(value)));
}
function setupQuestion(question) {
  const card = $(question.id);
  const input = card.querySelector('input');
  if (input) {
    input.value = state.answers[question.id] || '';
    input.addEventListener('input', () => editAnswer(question, card, input.value));
    input.addEventListener('keydown', event => { if (event.key === 'Enter') checkQuestion(question, card); });
  }
  if (question.type === 'choice') renderChoices(question, card);
  if (question.type === 'order') renderTiles(question, card);
  showResult(question, card);
  card.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    if (button.matches('.option')) {
      const index = Number(button.dataset.index);
      state.answers[question.id] = index;
      recordCheck(question, card, index === question.answer);
      renderChoices(question, card);
    }
    if (button.matches('.check')) checkQuestion(question, card);
    if (button.matches('[data-tile], [data-remove], .clear')) {
      let selected = state.answers[question.id] || [];
      if (button.matches('[data-tile]')) selected = [...selected, Number(button.dataset.tile)];
      if (button.matches('[data-remove]')) selected = selected.filter(index => index !== Number(button.dataset.remove));
      if (button.matches('.clear')) selected = [];
      editAnswer(question, card, selected);
      renderTiles(question, card);
    }
    const answer = question.type === 'choice' ? question.options[question.answer] : [].concat(question.answer)[0];
    if (button.matches('.hint')) showFeedback(card, 'Hint · ' + question.hint, 'help');
    if (button.matches('.reveal')) showFeedback(card, 'Model answer · ' + answer + ' · ' + question.explain, 'help');
  });
}
function renderQuestions(group) {
  $(group + 'Exercises').innerHTML = QUESTIONS[group].map(questionMarkup).join('');
  QUESTIONS[group].forEach(setupQuestion);
}
function resetGroup(group) {
  QUESTIONS[group].forEach(item => { delete state.answers[item.id]; delete state.results[item.id]; });
  renderQuestions(group);
  save();
  toast('Section reset.');
}

/* ---------------------------------------------------------------
   9. DRAG & DROP ENGINE (mouse, finger, pen + tap-tap + keyboard)
   --------------------------------------------------------------- */
const DND = {drag:null, selected:null};
function chipHtml(id, html, extra = '') {
  return `<button type="button" class="dchip" data-chip="${escapeHtml(id)}" ${extra}>${html}</button>`;
}
function rootOf(el) { return el?.closest('[data-dnd-root]'); }
function clearOver() { document.querySelectorAll('.over').forEach(z => z.classList.remove('over')); }
function selectChip(chip) {
  if (DND.selected) DND.selected.classList.remove('selected');
  DND.selected = chip && DND.selected !== chip ? chip : null;
  if (DND.selected) DND.selected.classList.add('selected');
}
function placeChip(chip, zone) {
  if (!chip || !zone || rootOf(chip) !== rootOf(zone)) return false;
  if (zone.dataset.accept && chip.dataset.kind !== zone.dataset.accept) {
    toast(zone.dataset.accept === 'owner' ? 'This place is for a person.' : 'This place is for a deadline.');
    return false;
  }
  const from = chip.parentElement;
  if (zone.dataset.max === '1') {
    const existing = [...zone.querySelectorAll('.dchip')].find(c => c !== chip);
    if (existing) {
      if (from && from.matches('[data-drop]') && from.dataset.max === '1') from.append(existing);
      else (rootOf(zone).querySelector('[data-drop="pool"]') || from).append(existing);
      existing.classList.remove('ok', 'no');
    }
  }
  zone.append(chip);
  chip.classList.remove('ok', 'no', 'selected');
  if (DND.selected === chip) DND.selected = null;
  rootOf(zone).dispatchEvent(new CustomEvent('dndchange', {bubbles:false}));
  return true;
}
function setupDnD() {
  document.addEventListener('pointerdown', e => {
    const chip = e.target.closest('.dchip');
    if (!chip || e.button > 0) return;
    DND.drag = {chip, x:e.clientX, y:e.clientY, started:false, ghost:null, dx:0, dy:0};
  });
  document.addEventListener('pointermove', e => {
    const d = DND.drag;
    if (!d) return;
    if (!d.started) {
      if (Math.hypot(e.clientX - d.x, e.clientY - d.y) < 7) return;
      d.started = true;
      const r = d.chip.getBoundingClientRect();
      d.dx = d.x - r.left; d.dy = d.y - r.top;
      d.ghost = d.chip.cloneNode(true);
      d.ghost.classList.add('dghost');
      d.ghost.style.width = r.width + 'px';
      document.body.append(d.ghost);
      d.chip.classList.add('dragging');
    }
    e.preventDefault();
    d.ghost.style.left = (e.clientX - d.dx) + 'px';
    d.ghost.style.top = (e.clientY - d.dy) + 'px';
    clearOver();
    const zone = document.elementFromPoint(e.clientX, e.clientY)?.closest('[data-drop]');
    if (zone && rootOf(zone) === rootOf(d.chip)) zone.classList.add('over');
    if (e.clientY < 70) window.scrollBy(0, -14);
    else if (e.clientY > window.innerHeight - 50) window.scrollBy(0, 14);
  }, {passive:false});
  const end = e => {
    const d = DND.drag;
    if (!d) return;
    DND.drag = null;
    clearOver();
    if (d.started) {
      d.ghost.remove();
      d.chip.classList.remove('dragging');
      if (e.type === 'pointercancel') return;
      const zone = document.elementFromPoint(e.clientX, e.clientY)?.closest('[data-drop]');
      if (zone) placeChip(d.chip, zone);
      return;
    }
    if (e.type === 'pointerup') tapChip(d.chip);
  };
  document.addEventListener('pointerup', end);
  document.addEventListener('pointercancel', end);
  document.addEventListener('click', e => {
    const chip = e.target.closest('.dchip');
    if (chip) { if (e.detail === 0) tapChip(chip); return; } // keyboard
    const zone = e.target.closest('[data-drop]');
    if (zone && DND.selected) placeChip(DND.selected, zone);
  });
  document.addEventListener('keydown', e => {
    const zone = e.target.closest?.('[data-drop]');
    if (zone && e.target === zone && (e.key === 'Enter' || e.key === ' ') && DND.selected) { e.preventDefault(); placeChip(DND.selected, zone); }
  });
}
function tapChip(chip) {
  const sel = DND.selected;
  const zone = chip.parentElement?.closest('[data-drop]');
  if (sel && sel !== chip && zone && rootOf(zone) === rootOf(sel) && sel.parentElement !== zone) { placeChip(sel, zone); return; }
  selectChip(chip);
}

/* ---------------------------------------------------------------
   10. GENERIC GAMES · order boards + sorters
   --------------------------------------------------------------- */
function renderOrderBoard(container, blocks, {resultId, bar, onCheck}) {
  const order = shuffledNotSame(blocks.map((_, i) => i));
  container.innerHTML = `<div class="order-wrap" data-dnd-root>
      <div><div class="pool-title">Blocks</div><div class="pool" data-drop="pool">${order.map(i =>
        chipHtml('b' + i, nl2br(blocks[i][1]) + (blocks[i][2] ? `<span class="fr">${escapeHtml(blocks[i][2])}</span>` : ''), `data-idx="${i}"`)).join('')}</div></div>
      <div><div class="email-window"><div class="email-bar"><i></i><i></i><i></i><span>${escapeHtml(bar)}</span></div>
        <div class="slots">${blocks.map((b, i) => `<div class="slot" data-drop="slot" data-max="1" data-slot="${i}" tabindex="0"><b>${i + 1}</b><span class="slot-label hideable">${escapeHtml(b[0])}</span></div>`).join('')}</div></div>
        <div class="inline-actions"><button class="small" data-ob="check" type="button">✓ Check</button><button class="small" data-ob="show" type="button">Show answer</button><button class="small listen" data-ob="listen" type="button">▶ Listen (correct order)</button><button class="reset" data-ob="reset" type="button">↻ Shuffle again</button></div>
        <div class="feedback" role="status"></div></div></div>`;
  const root = container.firstElementChild;
  const fb = root.querySelector('.feedback');
  root.addEventListener('click', e => {
    const b = e.target.closest('[data-ob]');
    if (!b) return;
    const act = b.dataset.ob;
    if (act === 'reset') { renderOrderBoard(container, blocks, {resultId, bar, onCheck}); return; }
    if (act === 'listen') { speak(blocks.map(x => x[1]).join('\n')); return; }
    if (act === 'show') {
      const pool = root.querySelector('[data-drop="pool"]');
      root.querySelectorAll('.slot').forEach(slot => {
        const chip = root.querySelector(`.dchip[data-idx="${slot.dataset.slot}"]`);
        slot.querySelector('.dchip')?.parentElement === slot && slot.querySelector('.dchip') !== chip && pool.append(slot.querySelector('.dchip'));
        slot.append(chip); chip.classList.add('ok'); chip.classList.remove('no');
      });
      fb.textContent = 'Here is the model order. Read it aloud, then press “Shuffle again” and try without help.';
      fb.className = 'feedback help';
      return;
    }
    if (act === 'check') {
      let ok = 0, filled = 0;
      root.querySelectorAll('.slot').forEach(slot => {
        const chip = slot.querySelector('.dchip');
        if (!chip) return;
        filled++;
        const good = chip.dataset.idx === slot.dataset.slot;
        chip.classList.toggle('ok', good); chip.classList.toggle('no', !good);
        if (good) ok++;
      });
      if (!filled) { fb.textContent = 'Drag some blocks into the email first.'; fb.className = 'feedback help'; return; }
      const all = ok === blocks.length;
      fb.textContent = all ? '✓ Perfect order! Now listen and read it aloud.' : `${ok} / ${blocks.length} in the right place.` + (filled < blocks.length ? ' Some lines are still empty.' : ' Move the red blocks and check again.');
      fb.className = 'feedback ' + (all ? 'good' : 'bad');
      setResult(resultId, all);
      if (onCheck) onCheck(all);
    }
  });
}
function renderSorter(key) {
  const cfg = SORTERS[key];
  const host = document.querySelector(`[data-sorter="${key}"]`);
  const items = shuffle(cfg.items.map((it, i) => [it, i]));
  host.innerHTML = `<div data-dnd-root>
    <div class="pool wrap" data-drop="pool">${items.map(([it, i]) => chipHtml('s' + i, escapeHtml(it[0]), `data-bin="${it[1]}"`)).join('')}</div>
    <div class="bins ${cfg.cols}">${cfg.bins.map(([k, t, sub]) => `<div class="bincol" data-drop="bin" data-binkey="${k}" tabindex="0"><h4>${escapeHtml(t)}${sub ? `<small>${escapeHtml(sub)}</small>` : ''}</h4></div>`).join('')}</div>
    <div class="inline-actions"><button class="small" data-st="check" type="button">✓ Check</button><button class="small" data-st="show" type="button">Show answers</button><button class="reset" data-st="reset" type="button">↻ Reset</button></div>
    <div class="feedback" role="status"></div></div>`;
  const root = host.firstElementChild;
  const fb = root.querySelector('.feedback');
  root.addEventListener('click', e => {
    const b = e.target.closest('[data-st]');
    if (!b) return;
    if (b.dataset.st === 'reset') { renderSorter(key); return; }
    if (b.dataset.st === 'show') {
      root.querySelectorAll('.dchip').forEach(chip => { root.querySelector(`[data-binkey="${chip.dataset.bin}"]`).append(chip); chip.classList.add('ok'); chip.classList.remove('no'); });
      fb.textContent = 'All cards are in the right place. Reset and try again from memory.'; fb.className = 'feedback help';
      return;
    }
    let ok = 0;
    const placed = [...root.querySelectorAll('.bincol .dchip')];
    placed.forEach(chip => {
      const good = chip.dataset.bin === chip.parentElement.dataset.binkey;
      chip.classList.toggle('ok', good); chip.classList.toggle('no', !good);
      if (good) ok++;
    });
    const total = cfg.items.length;
    if (!placed.length) { fb.textContent = 'Drag some cards first.'; fb.className = 'feedback help'; return; }
    const all = ok === total;
    fb.textContent = all ? '✓ Excellent — everything is in the right place!' : `${ok} / ${total} correct.` + (placed.length < total ? ` ${total - placed.length} card(s) still to place.` : ' Move the red cards and check again.');
    fb.className = 'feedback ' + (all ? 'good' : 'bad');
    $(cfg.scoreId).textContent = `${ok} / ${total} correct`;
    setResult(cfg.resultId, all);
  });
}

/* ---------------------------------------------------------------
   11. SECTION 01–02 · cast, email anatomy, greeting finder, email builder
   --------------------------------------------------------------- */
function renderCast() {
  $('castList').innerHTML = CAST.map(([ini, c, name, role, where]) =>
    `<div><span class="avatar ${c}" style="width:40px;height:40px;font-size:.85rem">${ini}</span><span><strong>${escapeHtml(name)}</strong> · ${escapeHtml(role)}<br><span class="micro">${escapeHtml(where)}</span></span></div>`).join('');
}
function renderAnatomy() {
  $('mailParts').innerHTML = MAIL_PARTS.map((p, i) =>
    `<button type="button" class="mail-part" data-part="${i}" data-tag="${escapeHtml(p.tag)}">${nl2br(p.text)}</button>`).join('');
  $('mailParts').addEventListener('click', e => {
    const b = e.target.closest('[data-part]');
    if (b) showPart(Number(b.dataset.part));
  });
  showPart(0);
}
function showPart(i) {
  const p = MAIL_PARTS[i];
  document.querySelectorAll('.mail-part').forEach(b => b.classList.toggle('active', Number(b.dataset.part) === i));
  $('partInfo').innerHTML = `<div class="kicker">PART ${i + 1} / ${MAIL_PARTS.length}</div><h3>${escapeHtml(p.tag)}</h3>
    <p>${p.what}</p>
    <table class="ph-table"><tr><th>Register</th><th>Phrase</th></tr>${p.phrases.map(([reg, en, fr]) =>
      `<tr><td><span class="reg ${reg}">${reg}</span></td><td>${escapeHtml(en)} <button class="listen" type="button" data-say="${escapeHtml(en.replace(/\(.*?\)/g, ''))}">▶</button><div class="fr">${escapeHtml(fr)}</div></td></tr>`).join('')}</table>
    <div class="callout"><b class="t">Tip</b>${escapeHtml(p.tip)}</div>
    <div class="inline-actions"><button class="small" type="button" data-partnav="${i - 1}" ${i === 0 ? 'disabled' : ''}>← Previous part</button><button class="small" type="button" data-partnav="${i + 1}" ${i === MAIL_PARTS.length - 1 ? 'disabled' : ''}>Next part →</button></div>`;
}
function wizard() {
  const n = $('wzName').value, r = $('wzRel').value, us = $('wzCountry').value === 'us', g = $('wzGender').value;
  const t = g === 'f' ? 'Ms' : g === 'm' ? 'Mr' : '';
  const title = t ? t + (us ? '.' : '') + ' ' : '';
  const sur = g === 'f' ? 'Collins' : g === 'm' ? 'Miller' : 'Sam Taylor';
  const first = g === 'f' ? 'Sarah' : g === 'm' ? 'David' : 'Sam';
  let greet, alt, sign, signAlt, note = '';
  if (n === 'name') {
    if (r === 'first') { greet = `Dear ${title}${sur},`; alt = g === 'x' ? 'Not sure if it’s a man or a woman? Use the full name, no title.' : `${us ? 'In a very formal US letter: “Dear ' + title + sur + ':” (colon).' : 'Very formal letter: same greeting.'}`; sign = us ? 'Sincerely,' : 'Kind regards,'; signAlt = us ? 'Best regards,' : 'Yours sincerely, (formal letter)'; }
    else if (r === 'known') { greet = us ? `Hi ${first},` : `Dear ${first},`; alt = `Hello ${first},`; sign = 'Best regards,'; signAlt = 'Kind regards,'; }
    else { greet = `Hi ${first},`; alt = `Hello ${first}, (or just “${first},”)`; sign = 'Thanks,'; signAlt = us ? 'Best,' : 'Best, / Cheers, (UK, very informal)'; }
  } else if (n === 'noname') {
    if (r === 'first') { greet = 'Dear Purchasing Team,'; alt = us ? '“Dear Hiring Manager,” / “To whom it may concern,” (very formal)' : '“Dear Sir or Madam,” (old-fashioned, formal letters)'; sign = us ? 'Sincerely,' : 'Kind regards,'; signAlt = us ? 'Best regards,' : 'Yours faithfully, (after Dear Sir or Madam)'; note = 'Name the team or the job: Dear Quality Team, Dear Customer Service Team…'; }
    else { greet = 'Hello,'; alt = 'Hi there, (friendly)'; sign = 'Best regards,'; signAlt = 'Thanks,'; }
  } else {
    if (r === 'first') { greet = 'Dear all,'; alt = 'Dear colleagues, / Hello everyone,'; sign = 'Kind regards,'; signAlt = 'Best regards,'; }
    else if (r === 'known') { greet = 'Hello everyone,'; alt = 'Hi all,'; sign = 'Best regards,'; signAlt = 'Thanks,'; }
    else { greet = 'Hi team,'; alt = 'Hi everyone, / Hi all,'; sign = 'Thanks,'; signAlt = us ? 'Best,' : 'Cheers, (UK)'; }
  }
  $('wizOut').innerHTML = `<span class="kicker">YOUR GREETING</span><div class="big">${escapeHtml(greet)} <button class="listen" type="button" data-say="${escapeHtml(greet)}">▶</button></div>
    <p>Also possible: ${escapeHtml(alt)}</p>
    <span class="kicker">YOUR SIGN-OFF</span><div class="big">${escapeHtml(sign)} <button class="listen" type="button" data-say="${escapeHtml(sign)}">▶</button></div>
    <p>Also possible: ${escapeHtml(signAlt)}</p>
    ${note ? `<p>💡 ${escapeHtml(note)}</p>` : ''}
    <div class="warn">⚠ Common mistakes: ✕ Hello Mr David → ✓ Hello Mr Miller · ✕ Mrs when you don’t know → ✓ Ms · Punctuation: ${us ? '🇺🇸 Mr. / Ms. with a full stop' : '🇬🇧 Mr / Ms without a full stop'}, comma after the greeting and the sign-off.</div>`;
}
let ebType = 'invite';
function renderEmailBuilder() {
  $('ebTabs').innerHTML = Object.entries(ORDER_EMAILS).map(([k, v]) => `<button type="button" data-eb="${k}" class="${k === ebType ? 'active' : ''}">${escapeHtml(v.name)}${state.results['eb-' + k] === true ? ' ✓' : ''}</button>`).join('');
  renderOrderBoard($('ebBoard'), ORDER_EMAILS[ebType].blocks, {resultId:'eb-' + ebType, bar:'EMAIL · ' + ORDER_EMAILS[ebType].name.replace(/^\S+\s/, '').toUpperCase(), onCheck:() => {
    $('ebTabs').querySelectorAll('button').forEach(b => { const k = b.dataset.eb; b.textContent = ORDER_EMAILS[k].name + (state.results['eb-' + k] === true ? ' ✓' : ''); });
  }});
}

/* ---------------------------------------------------------------
   12. SECTION 03 · CLOCK STUDIO
   --------------------------------------------------------------- */
const ONES = ['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen'];
const TENS = ['','','twenty','thirty','forty','fifty'];
function numWord(n) { return n < 20 ? ONES[n] : TENS[Math.floor(n / 10)] + (n % 10 ? '-' + ONES[n % 10] : ''); }
const pad2 = n => String(n).padStart(2, '0');
function h24of(h, pm) { return pm ? (h === 12 ? 12 : h + 12) : (h === 12 ? 0 : h); }
function timeWays(h, m, pm) {
  const ways = [];
  const hw = numWord(h), nh = h % 12 + 1, nhw = numWord(nh), mw = numWord(m);
  const dig = m === 0 ? '' : (m < 10 ? 'oh ' + mw : mw);
  if (m === 0) {
    if (h === 12) ways.push([pm ? 'noon / midday' : 'midnight', 'both']);
    ways.push([hw + ' o’clock', 'both']);
    ways.push([hw + (pm ? ' p.m.' : ' a.m.'), 'both']);
  } else if (m === 15) { ways.push(['quarter past ' + hw, 'uk'], ['quarter after ' + hw, 'us'], [hw + ' fifteen', 'both']); }
  else if (m === 30) { ways.push(['half past ' + hw, 'uk'], ['half ' + hw + ' (informal)', 'uk'], [hw + ' thirty', 'both']); }
  else if (m === 45) { ways.push(['quarter to ' + nhw, 'uk'], ['quarter of ' + nhw, 'us'], [hw + ' forty-five', 'both']); }
  else if (m < 30) { ways.push([mw + ' past ' + hw, 'uk'], [mw + ' after ' + hw, 'us'], [hw + ' ' + dig, 'both']); }
  else { ways.push([numWord(60 - m) + ' to ' + nhw, 'uk'], [numWord(60 - m) + ' of ' + nhw, 'us'], [hw + ' ' + dig, 'both']); }
  const h24 = h24of(h, pm);
  if (!(h24 === 0 && m === 0)) ways.push([(h24 === 0 ? 'zero' : numWord(h24)) + ' ' + (m === 0 ? 'hundred' : dig), '24']);
  return ways;
}
const clk = {h:4, m:0, pm:true, mode:'free', round:0, score:0, target:null, answered:false, phrase:'', results:[]};
function drawClockFace() {
  let s = '<circle cx="150" cy="150" r="140" fill="#fff" stroke="#123c47" stroke-width="8"/>';
  for (let i = 0; i < 60; i++) {
    const a = i * 6 * Math.PI / 180, big = i % 5 === 0;
    const r1 = big ? 118 : 126, r2 = 132;
    s += `<line x1="${150 + r1 * Math.sin(a)}" y1="${150 - r1 * Math.cos(a)}" x2="${150 + r2 * Math.sin(a)}" y2="${150 - r2 * Math.cos(a)}" stroke="${big ? '#123c47' : '#9fb7b4'}" stroke-width="${big ? 4 : 1.5}"/>`;
  }
  for (let n = 1; n <= 12; n++) {
    const a = n * 30 * Math.PI / 180;
    s += `<text x="${150 + 100 * Math.sin(a)}" y="${150 - 100 * Math.cos(a) + 8}" text-anchor="middle" font-size="24" font-weight="800" fill="#123c47" font-family="Manrope,Arial">${n}</text>`;
  }
  s += '<text x="150" y="208" text-anchor="middle" font-size="12" letter-spacing="2" fill="#a57339" id="clkPeriod"></text>';
  s += '<g class="hand" id="hourHand"><line x1="150" y1="160" x2="150" y2="85" stroke="#123c47" stroke-width="9" stroke-linecap="round"/></g>';
  s += '<g class="hand" id="minHand"><line x1="150" y1="165" x2="150" y2="42" stroke="#c58b4d" stroke-width="5" stroke-linecap="round"/></g>';
  s += '<circle cx="150" cy="150" r="8" fill="#e9b87b" stroke="#123c47" stroke-width="3"/>';
  $('clockSvg').innerHTML = s;
}
let clkMinDeg = 0, clkHourDeg = 0;
function renderClock() {
  const targetMin = clk.m * 6, targetHour = (clk.h % 12) * 30 + clk.m * 0.5;
  // rotate the shortest way so hands don't spin backwards
  const step = (cur, tgt) => { let d = ((tgt - cur) % 360 + 540) % 360 - 180; return cur + d; };
  clkMinDeg = step(clkMinDeg, targetMin); clkHourDeg = step(clkHourDeg, targetHour);
  $('minHand').style.transform = `rotate(${clkMinDeg}deg)`;
  $('hourHand').style.transform = `rotate(${clkHourDeg}deg)`;
  const h24 = h24of(clk.h, clk.pm);
  $('clkPeriod').textContent = clk.pm ? (h24 >= 18 ? 'EVENING' : 'AFTERNOON') : (h24 < 5 ? 'NIGHT' : 'MORNING');
  const hideDigital = clk.mode === 'read' || (clk.mode === 'set' && !clk.answered);
  $('clockDigital').innerHTML = hideDigital ? '?? : ??' : `${pad2(h24)}:${pad2(clk.m)}<small>${clk.h}:${pad2(clk.m)} ${clk.pm ? 'p.m.' : 'a.m.'}</small>`;
  $('clockCtrl').hidden = clk.mode === 'read';
}
function waysHtml(h, m, pm) {
  const label = {uk:'<span class="flag uk">UK</span>', us:'<span class="flag us">US</span>', both:'<span class="flag both">BOTH</span>', '24':'<span class="flag both">24 h</span>'};
  return `<div class="ways">${timeWays(h, m, pm).map(([txt, tag]) => `<div class="way">${label[tag]}<b>${escapeHtml(txt)}</b><button type="button" class="listen" data-say="${escapeHtml(txt.replace(/\(.*\)/, '').replace(' / midday', ''))}" ${tag === 'us' ? 'data-accent="en-US"' : tag === 'uk' ? 'data-accent="en-GB"' : ''}>▶</button></div>`).join('')}</div>`;
}
function randomTime() {
  let t;
  do { t = {h:1 + Math.floor(Math.random() * 12), m:5 * Math.floor(Math.random() * 12), pm:Math.random() < .7}; }
  while (clk.target && t.h === clk.target.h && t.m === clk.target.m);
  return t;
}
function clockDots(total) {
  return `<div class="dots">${Array.from({length:total}, (_, i) => `<i class="${clk.results[i] === true ? 'ok' : clk.results[i] === false ? 'no' : i === clk.round ? 'cur' : ''}"></i>`).join('')}</div>`;
}
function clockPanel() {
  const P = $('clockPanel');
  if (clk.mode === 'free') {
    $('clockHow').innerHTML = '<b>Free play:</b> move the hands with the buttons. You see every way to say the time — UK, US and the 24-hour clock. Press ▶ to hear each one.';
    P.innerHTML = `<div class="round-box"><h4>All the ways to say it</h4>${waysHtml(clk.h, clk.m, clk.pm)}<p class="micro">In a meeting with Americans, avoid the 24-hour clock when you speak: “four pm” is clearer than “sixteen hundred”.</p></div>`;
    return;
  }
  const total = clk.mode === 'read' ? 10 : 8;
  if (clk.round >= total) {
    const pass = clk.score >= (clk.mode === 'read' ? 7 : 6);
    setResult(clk.mode === 'read' ? 'clock-read' : 'clock-set', pass);
    P.innerHTML = `<div class="round-box"><h4>${pass ? '🏆 Well done!' : 'Good practice!'}</h4><p class="big-prompt">${clk.score} / ${total}</p><p>${pass ? 'You passed this game.' : 'Try again to get ' + (clk.mode === 'read' ? '7' : '6') + ' or more.'}</p><button class="primary" type="button" data-clkgame="restart">↻ Play again</button></div>`;
    return;
  }
  if (clk.mode === 'read') {
    $('clockHow').innerHTML = '<b>Read the clock:</b> look at the clock and choose the correct way to say the time. The colour word under the 12 tells you if it’s morning or afternoon.';
    const ways = timeWays(clk.h, clk.m, clk.pm);
    const accentUS = $('accent').value === 'en-US';
    const pool = ways.filter(([, t]) => t !== '24' && (accentUS ? t !== 'uk' : t !== 'us'));
    const correct = (pool.length ? pick(pool) : ways[0])[0];
    if (!clk.opts) {
      const valid = new Set(ways.map(w => w[0]));
      const wrong = [];
      const alts = [[clk.h % 12 + 1, clk.m], [(clk.h + 10) % 12 + 1, clk.m], [clk.h, (60 - clk.m) % 60], [clk.h, (clk.m + 15) % 60]];
      shuffle(alts).forEach(([h, m]) => timeWays(h, m, clk.pm).forEach(([txt, t]) => { if (t !== '24' && !valid.has(txt) && !wrong.includes(txt)) wrong.push(txt); }));
      clk.opts = shuffle([correct, ...shuffle(wrong).slice(0, 3)]);
      clk.correct = correct;
    }
    P.innerHTML = `<div class="round-box"><h4>Round ${clk.round + 1} / ${total}</h4>${clockDots(total)}<p class="big-prompt">What time is it?</p>
      <div class="options">${clk.opts.map(o => `<button type="button" class="option" data-clkopt="${escapeHtml(o)}">${escapeHtml(o)}</button>`).join('')}</div>
      <div class="feedback" id="clkFb"></div><div id="clkAfter"></div></div>`;
  } else {
    $('clockHow').innerHTML = '<b>Listen &amp; set:</b> listen to the time, then move the hands to show it. Press <b>Check</b>.';
    if (!clk.phrase) {
      const ways = timeWays(clk.target.h, clk.target.m, clk.target.pm);
      const w = pick(ways);
      clk.phrase = w[0].replace(/\s*\(.*\)/, '').replace(' / midday', '');
      clk.phraseTag = w[1];
      clk.phraseFull = w;
    }
    P.innerHTML = `<div class="round-box"><h4>Round ${clk.round + 1} / ${total}</h4>${clockDots(total)}<p class="big-prompt">🎧 Listen and set the clock.</p>
      <div class="inline-actions"><button class="primary" type="button" data-clkgame="listen">▶ Listen</button><button class="small" type="button" data-clkgame="check" ${clk.answered ? 'disabled' : ''}>✓ Check</button>${guided() ? '<button class="small" type="button" data-clkgame="hint">◈ Show the words</button>' : ''}</div>
      <div class="feedback" id="clkFb"></div><div id="clkAfter"></div></div>`;
  }
}
function clockSetMode(mode) {
  clk.mode = mode; clk.round = 0; clk.score = 0; clk.results = []; clk.answered = false; clk.opts = null; clk.phrase = '';
  document.querySelectorAll('[data-cmode]').forEach(b => b.classList.toggle('active', b.dataset.cmode === mode));
  if (mode !== 'free') { clk.target = randomTime(); if (mode === 'read') Object.assign(clk, clk.target); else Object.assign(clk, {h:12, m:0, pm:clk.target.pm}); }
  renderClock(); clockPanel(); updateGameScores();
}
function clockNext() {
  clk.round++; clk.answered = false; clk.opts = null; clk.phrase = '';
  clk.target = randomTime();
  if (clk.mode === 'read') Object.assign(clk, clk.target); else clk.pm = clk.target.pm;
  renderClock(); clockPanel(); updateGameScores();
}
function setupClock() {
  drawClockFace(); renderClock(); clockPanel();
  $('clockTabs').addEventListener('click', e => { const b = e.target.closest('[data-cmode]'); if (b) clockSetMode(b.dataset.cmode); });
  $('clockCtrl').addEventListener('click', e => {
    const b = e.target.closest('[data-clk]');
    if (!b || (clk.mode === 'set' && clk.answered)) return;
    const a = b.dataset.clk;
    if (a === 'h+') clk.h = clk.h % 12 + 1;
    if (a === 'h-') clk.h = (clk.h + 10) % 12 + 1;
    if (a === 'm+') { clk.m = (clk.m + 5) % 60; if (clk.m === 0) clk.h = clk.h % 12 + 1; }
    if (a === 'm-') { if (clk.m === 0) clk.h = (clk.h + 10) % 12 + 1; clk.m = (clk.m + 55) % 60; }
    if (a === 'ampm') clk.pm = !clk.pm;
    renderClock();
    if (clk.mode === 'free') clockPanel();
  });
  $('clockPanel').addEventListener('click', e => {
    const opt = e.target.closest('[data-clkopt]');
    if (opt && clk.mode === 'read' && !clk.answered) {
      clk.answered = true;
      const good = opt.dataset.clkopt === clk.correct;
      clk.results[clk.round] = good; if (good) clk.score++;
      document.querySelectorAll('[data-clkopt]').forEach(b => { if (b.dataset.clkopt === clk.correct) b.classList.add('correct'); else if (b === opt) b.classList.add('incorrect'); });
      $('clkFb').textContent = good ? '✓ Correct!' : '✕ Not this time. The correct answer is highlighted.';
      $('clkFb').className = 'feedback ' + (good ? 'good' : 'bad');
      $('clkAfter').innerHTML = `<p class="micro" style="margin-top:12px">All the ways to say it:</p>${waysHtml(clk.h, clk.m, clk.pm)}<div class="inline-actions"><button class="primary" type="button" data-clkgame="next">Next round →</button></div>`;
      renderClock(); updateGameScores();
      return;
    }
    const g = e.target.closest('[data-clkgame]');
    if (!g) return;
    const a = g.dataset.clkgame;
    if (a === 'restart') clockSetMode(clk.mode);
    if (a === 'next') clockNext();
    if (a === 'listen') speak(clk.phrase, null, clk.phraseTag === 'us' ? {accent:'en-US'} : clk.phraseTag === 'uk' ? {accent:'en-GB'} : {});
    if (a === 'hint') { $('clkFb').textContent = 'You heard: “' + clk.phrase + '”'; $('clkFb').className = 'feedback help'; }
    if (a === 'check' && !clk.answered) {
      const t = clk.target;
      const needPm = clk.phraseTag === '24' || /a\.m\.|p\.m\.|noon|midnight/.test(clk.phrase);
      const good = clk.h === t.h && clk.m === t.m && (!needPm || clk.pm === t.pm);
      clk.answered = true; clk.results[clk.round] = good; if (good) clk.score++;
      $('clkFb').textContent = (good ? '✓ Correct! ' : '✕ Not quite. ') + `You heard “${clk.phrase}” = ${pad2(h24of(t.h, t.pm))}:${pad2(t.m)}.`;
      $('clkFb').className = 'feedback ' + (good ? 'good' : 'bad');
      if (!good) Object.assign(clk, {h:t.h, m:t.m, pm:t.pm});
      renderClock();
      $('clkAfter').innerHTML = `${waysHtml(t.h, t.m, t.pm)}<div class="inline-actions"><button class="primary" type="button" data-clkgame="next">Next round →</button></div>`;
      g.disabled = true; updateGameScores();
    }
  });
}

/* ---------------------------------------------------------------
   13. SECTION 04 · guides, agenda maker, chair's challenge, listening
   --------------------------------------------------------------- */
function renderGuide(id, data) {
  $(id).innerHTML = data.map(([t, fr, lines]) => `<div><dt><strong>${escapeHtml(t)}</strong> <span class="fr">· ${escapeHtml(fr)}</span></dt><dd>${lines.map(l => `“${escapeHtml(l)}”`).join('<br>')} <button class="listen tiny" type="button" data-say="${escapeHtml(lines.join(' '))}">▶</button></dd></div>`).join('');
}
function renderAgendaMaker() {
  $('agPool').closest('.order-wrap').setAttribute('data-dnd-root', '');
  $('agPool').innerHTML = shuffle(AGENDA_ITEMS).map(([id, title, who, mins]) =>
    chipHtml('ag-' + id, `${escapeHtml(title)}<span class="meta">👤 ${who} · ⏱ ${mins} min</span>`, `data-ag="${id}"`)).join('');
  $('agSlots').innerHTML = Array.from({length:6}, (_, i) => `<div class="slot" data-drop="slot" data-max="1" tabindex="0"><b>${i + 1}</b><span class="slot-label">${i === 0 ? 'Start here' : i === 5 ? 'Last item (optional)' : 'Item ' + (i + 1)}</span></div>`).join('');
  $('agScriptBox').hidden = true;
  $('agFeedback').textContent = '';
  agendaTime();
}
function agendaChosen() { return [...$('agSlots').querySelectorAll('.dchip')].map(c => AGENDA_ITEMS.find(a => a[0] === c.dataset.ag)); }
function agendaTime() {
  const total = agendaChosen().reduce((s, a) => s + a[3], 0);
  $('agTime').textContent = `${total} / 60 min`;
  $('agTime').classList.toggle('over', total > 60);
  return total;
}
function buildAgenda() {
  const items = agendaChosen();
  const fb = $('agFeedback');
  const problems = [];
  if (items.length < 4) problems.push('choose at least 4 items');
  if (items.length && items[0][0] !== 'welcome') problems.push('start with “Welcome and introductions” in line 1');
  if (items.length && items[items.length - 1][0] !== 'aob') problems.push('finish with “AOB and next steps”');
  const total = agendaTime();
  if (total > 60) problems.push(`cut ${total - 60} minutes (you have 60)`);
  if (problems.length) {
    fb.textContent = '✕ Almost! Please ' + problems.join(', ') + '.';
    fb.className = 'feedback bad';
    setResult('agenda', false);
    return;
  }
  const body = items.filter(a => a[0] !== 'welcome');
  const connectors = body.length === 1 ? ['First'] : ['First', ...['Then', 'After that', 'Next', 'After that'].slice(0, body.length - 2), 'Finally'];
  const presenters = [...new Set(items.map(a => a[2]).filter(p => p !== 'Laura'))];
  const intro = presenters.map((p, i) => ` ${i === 0 ? 'I’d like to introduce' : 'We also have'} ${PEOPLE_INTRO[p][0]}. ${PEOPLE_INTRO[p][1]}`).join('');
  const first = body.find(a => a[2] !== 'Laura');
  const script = `Good afternoon, everyone, and welcome. Can everyone hear me and see my screen? Great.\nFor those who don’t know me, I’m Laura Schmitt, mechanical designer on the galley project.${intro}\nThe purpose of today’s meeting is to review the Galley G2 cabinets and agree on the next steps. We have ${numWord(items.length)} items on the agenda and ${total} minutes.\n` +
    body.map((a, i) => `${connectors[i]}, ${a[4]}.`).join(' ') +
    `\nPlease keep your microphones on mute when you’re not speaking, and let’s keep questions until the end of each item.\nSo, let’s start. ${body[0][2] === 'Laura' ? 'I’ll begin with the first item.' : body[0][2] + ', over to you.'}`;
  $('agScript').innerHTML = nl2br(script);
  $('agScriptBox').hidden = false;
  fb.textContent = `✓ Great agenda: ${items.length} items, ${total} minutes. Now listen to your opening, then read it aloud and record yourself.` + (first ? '' : '');
  fb.className = 'feedback good';
  setResult('agenda', true);
}
const chair = {i:0, score:0, order:[], answered:false, timer:null, left:15, results:[]};
function chairStart() {
  chair.order = shuffle(CHAIR.map((_, i) => i)); chair.i = 0; chair.score = 0; chair.results = [];
  chairRender();
}
function chairRender() {
  clearInterval(chair.timer);
  const box = $('chairBox');
  if (!chair.order.length) { box.innerHTML = '<p class="micro" style="margin-top:12px">Press “Start” to begin.</p>'; return; }
  if (chair.i >= chair.order.length) {
    const pass = chair.score >= 8;
    setResult('chair', pass);
    box.innerHTML = `<div class="round-box" style="margin-top:12px"><h4>${pass ? '🏆 You are a great chair!' : 'Good practice!'}</h4><p class="big-prompt">${chair.score} / ${chair.order.length}</p><p>${pass ? 'Passed.' : 'Get 8 or more to pass. Try again!'}</p></div>`;
    updateGameScores();
    return;
  }
  const [ico, sit, opts, explain] = CHAIR[chair.order[chair.i]];
  chair.answered = false;
  const shown = shuffledNotSame(opts.map((o, i) => [o, i]));
  box.innerHTML = `<div class="dots">${chair.order.map((_, i) => `<i class="${chair.results[i] === true ? 'ok' : chair.results[i] === false ? 'no' : i === chair.i ? 'cur' : ''}"></i>`).join('')}</div>
    <div class="scene"><span class="avatar c1" style="font-size:1.6rem">${ico}</span><div><div class="who">SITUATION ${chair.i + 1} / ${chair.order.length}${$('chairTimer').checked ? ' · <span class="timer-chip" id="chairClock">15</span>' : ''}</div><div class="said">${escapeHtml(sit)}</div></div></div>
    <div class="options">${shown.map(([o, i]) => `<button type="button" class="option" data-chair="${i}">${escapeHtml(o)}</button>`).join('')}</div>
    <div class="feedback" id="chairFb"></div><div id="chairAfter"></div>`;
  if ($('chairTimer').checked) {
    chair.left = 15;
    chair.timer = setInterval(() => {
      chair.left--;
      const c = $('chairClock'); if (c) { c.textContent = chair.left; c.classList.toggle('low', chair.left <= 5); }
      if (chair.left <= 0) { clearInterval(chair.timer); chairAnswer(-1); }
    }, 1000);
  }
  updateGameScores();
}
function chairAnswer(idx) {
  if (chair.answered) return;
  chair.answered = true; clearInterval(chair.timer);
  const [, , opts, explain] = CHAIR[chair.order[chair.i]];
  const good = idx === 0;
  chair.results[chair.i] = good; if (good) chair.score++;
  document.querySelectorAll('[data-chair]').forEach(b => { if (b.dataset.chair === '0') b.classList.add('correct'); else if (Number(b.dataset.chair) === idx) b.classList.add('incorrect'); });
  $('chairFb').textContent = (idx === -1 ? '⏱ Time’s up! ' : good ? '✓ Perfect. ' : '✕ Not the best choice. ') + explain;
  $('chairFb').className = 'feedback ' + (good ? 'good' : 'bad');
  $('chairAfter').innerHTML = `<div class="inline-actions"><button class="small listen" type="button" data-say="${escapeHtml(opts[0])}">▶ Listen to the best answer</button><button class="primary" type="button" id="chairNext">Next →</button></div>`;
  updateGameScores();
}

/* ---------------------------------------------------------------
   14. SECTION 05 · PAUSE LAB
   --------------------------------------------------------------- */
const pauseLab = {idx:0, words:[], gaps:[], stress:[], model:null, playing:false};
function parsePause(text) {
  const words = [], gaps = [], stress = [];
  text.split(/\s+/).forEach(tok => {
    if (tok === '/' || tok === '//') { if (words.length) gaps[words.length - 1] = tok === '//' ? 2 : 1; return; }
    const st = /^\*.*\*[.,?!:]*$/.test(tok);
    words.push(tok.replace(/\*/g, ''));
    stress[words.length - 1] = st;
  });
  return {words, gaps:words.map((_, i) => gaps[i] || 0), stress:words.map((_, i) => !!stress[i])};
}
function pauseLoad(i) {
  pauseLab.idx = i;
  const m = parsePause(PAUSE_TEXTS[i][1]);
  pauseLab.model = m;
  pauseLab.words = m.words;
  pauseLab.gaps = m.words.map(() => 0);
  pauseLab.stress = m.words.map(() => false);
  document.querySelectorAll('[data-ptab]').forEach(b => b.classList.toggle('active', Number(b.dataset.ptab) === i));
  pauseRender();
}
function pauseRender() {
  $('pauseText').innerHTML = pauseLab.words.map((w, i) =>
    `<span class="w${pauseLab.stress[i] ? ' stress' : ''}" data-w="${i}" role="button" tabindex="0">${escapeHtml(w)}</span>` +
    (i < pauseLab.words.length - 1 ? `<button type="button" class="gap${pauseLab.gaps[i] ? ' on' : ''}${pauseLab.gaps[i] === 2 ? ' long' : ''}" data-g="${i}" aria-label="Pause after ${escapeHtml(w)}"></button>` : '')).join('');
}
function pausePlay(gaps, words = pauseLab.words) {
  const chunks = [];
  let cur = [];
  words.forEach((w, i) => { cur.push(i); if (gaps[i] || i === words.length - 1) { chunks.push({ids:cur, pause:gaps[i] === 2 ? 1000 : 500}); cur = []; } });
  window.speechSynthesis?.cancel();
  const myId = ++speakQueueId;
  let k = 0;
  const next = () => {
    document.querySelectorAll('#pauseText .speaking').forEach(x => x.classList.remove('speaking'));
    if (myId !== speakQueueId || k >= chunks.length) return;
    const c = chunks[k++];
    c.ids.forEach(i => document.querySelector(`#pauseText [data-w="${i}"]`)?.classList.add('speaking'));
    speak(c.ids.map(i => words[i]).join(' '), () => setTimeout(next, c.pause), {keepQueue:true});
  };
  next();
}
function setupPauseLab() {
  $('pauseTabs').innerHTML = PAUSE_TEXTS.map(([t], i) => `<button type="button" data-ptab="${i}">${escapeHtml(t)}</button>`).join('');
  $('pauseTabs').addEventListener('click', e => { const b = e.target.closest('[data-ptab]'); if (b) pauseLoad(Number(b.dataset.ptab)); });
  $('pauseText').addEventListener('click', e => {
    const g = e.target.closest('[data-g]'), w = e.target.closest('[data-w]');
    if (g) { const i = Number(g.dataset.g); pauseLab.gaps[i] = (pauseLab.gaps[i] + 1) % 3; pauseRender(); }
    if (w) { const i = Number(w.dataset.w); pauseLab.stress[i] = !pauseLab.stress[i]; pauseRender(); }
  });
  document.querySelectorAll('[data-pause]').forEach(b => b.addEventListener('click', () => {
    const a = b.dataset.pause;
    if (a === 'flat') speak(pauseLab.words.join(' ').replace(/[,.:;]/g, ''), null, {rateMul:1.15});
    if (a === 'mine') {
      const n = pauseLab.gaps.filter(Boolean).length;
      if (!n) { toast('Click between words to add pauses first.'); return; }
      pausePlay(pauseLab.gaps);
      if (n >= 3) { setResult('pause', true); $('pauseScore').textContent = '✓ tried'; }
    }
    if (a === 'model') { pauseLab.gaps = pauseLab.model.gaps.slice(); pauseLab.stress = pauseLab.model.stress.slice(); pauseRender(); toast('Model pauses and stressed words shown.'); }
    if (a === 'playmodel') pausePlay(pauseLab.model.gaps, pauseLab.model.words);
    if (a === 'clear') { pauseLab.gaps = pauseLab.words.map(() => 0); pauseLab.stress = pauseLab.words.map(() => false); pauseRender(); }
  }));
  pauseLoad(0);
}

/* ---------------------------------------------------------------
   15. SECTION 06 · toolkit, debate arena, roulette
   --------------------------------------------------------------- */
function renderToolkit() {
  $('toolCat').innerHTML = Object.keys(TOOLKIT).map(k => `<option>${escapeHtml(k)}</option>`).join('');
  const draw = () => {
    $('toolList').innerHTML = TOOLKIT[$('toolCat').value].map(([en, fr]) =>
      `<div class="way"><b>${escapeHtml(en)}</b><button type="button" class="listen" data-say="${escapeHtml(en.replace(/\(.*\)/, ''))}">▶</button><div class="fr" style="flex-basis:100%">${escapeHtml(fr)}</div></div>`).join('');
  };
  $('toolCat').addEventListener('change', draw);
  draw();
}
const debate = {i:0, score:0, stance:null, opener:null, reason:null, done:[], openerOpts:null, reasonOpts:null};
function debateRender() {
  const box = $('debateBox');
  if (debate.i >= DEBATE.length) {
    const pass = debate.score >= 9;
    setResult('debate', pass);
    box.innerHTML = `<div class="round-box"><h4>${pass ? '🏆 Great arguments!' : 'Good practice!'}</h4><p class="big-prompt">${debate.score} / ${DEBATE.length * 2}</p><p>${pass ? 'Passed.' : 'Get 9 or more to pass.'} Now play the same statements live with Tisha — this time, invent your own reasons.</p><button class="primary" type="button" data-db="restart">↻ Play again</button></div>`;
    updateGameScores();
    return;
  }
  const r = DEBATE[debate.i];
  let html = `<div class="dots">${DEBATE.map((_, i) => `<i class="${debate.done[i] === 2 ? 'ok' : debate.done[i] !== undefined ? 'no' : i === debate.i ? 'cur' : ''}"></i>`).join('')}</div>
    <div class="scene"><span class="avatar ${r.c}">${r.ini}</span><div><div class="who">${escapeHtml(r.who)} · ROUND ${debate.i + 1} / ${DEBATE.length}</div><div class="said">“${escapeHtml(r.said)}”</div><button class="listen" type="button" data-say="${escapeHtml(r.said)}" ${r.ini === 'DM' ? 'data-accent="en-US"' : 'data-accent="en-GB"'}>▶ Listen</button></div></div>
    <p><b>1 · Your position</b></p><div class="stance-row">${STANCES.map(([k, l]) => `<button type="button" data-stance="${k}" class="${debate.stance === k ? 'active' : ''}">${l}</button>`).join('')}</div>`;
  if (debate.stance) {
    if (!debate.openerOpts) {
      const WRONG = {strong:['unsure','disagree'], agree:['unsure','disagree'], partly:['strong','unsure'], disagree:['strong','agree','unsure'], unsure:['strong','agree','disagree']};
      const others = WRONG[debate.stance];
      debate.openerOpts = shuffle([[pick(OPENERS[debate.stance]), true], [pick(OPENERS[pick(others)]), false], [pick(RUDE), false]]);
    }
    html += `<p><b>2 · Your opener</b> <span class="micro">(it must match your position — and stay polite)</span></p><div class="options">${debate.openerOpts.map(([o], i) => `<button type="button" class="option${debate.opener === i ? ' selected' : ''}" data-opener="${i}" ${debate.reason !== null ? 'disabled' : ''}>${escapeHtml(o)}</button>`).join('')}</div>`;
  }
  if (debate.opener !== null) {
    if (!debate.reasonOpts) {
      const s = debate.stance;
      let good, bad;
      if (s === 'strong' || s === 'agree') { good = r.pro; bad = [pick(r.con), r.check]; }
      else if (s === 'disagree' || s === 'partly') { good = r.con; bad = [pick(r.pro), r.check]; }
      else { good = [r.check]; bad = [pick(r.pro), pick(r.con)]; }
      debate.reasonOpts = shuffle([[pick(good), true], ...bad.map(b => [b, false])]);
    }
    html += `<p><b>3 · Your reason</b> <span class="micro">(it must support your position)</span></p><div class="options">${debate.reasonOpts.map(([o], i) => `<button type="button" class="option" data-reason="${i}" ${debate.reason !== null ? 'disabled' : ''}>${escapeHtml(o)}</button>`).join('')}</div>`;
  }
  html += '<div id="debateAfter"></div>';
  box.innerHTML = html;
  if (debate.reason !== null) debateShowResult();
}
function debateSentence(op, reason) {
  const s = debate.stance;
  const r = /^I[ ’']/.test(reason) ? reason : reason.charAt(0).toLowerCase() + reason.slice(1);
  if (s === 'strong' || s === 'agree') return `${op} The main reason is that ${r}`;
  if (s === 'disagree') return `${op} The problem is that ${r}`;
  if (s === 'partly') return `${op} ${r}`;
  return `${op} ${reason.charAt(0).toUpperCase() + reason.slice(1)}`;
}
function debateShowResult() {
  const [op, opOk] = debate.openerOpts[debate.opener];
  const [rs, rsOk] = debate.reasonOpts[debate.reason];
  document.querySelectorAll('[data-opener]').forEach((b, i) => { if (i === debate.opener) b.classList.add(opOk ? 'correct' : 'incorrect'); });
  document.querySelectorAll('[data-reason]').forEach((b, i) => { if (i === debate.reason) b.classList.add(rsOk ? 'correct' : 'incorrect'); });
  const sentence = debateSentence(op, rs);
  const pts = (opOk ? 1 : 0) + (rsOk ? 1 : 0);
  const goodOp = debate.openerOpts.find(o => o[1])[0], goodRs = debate.reasonOpts.find(o => o[1])[0];
  $('debateAfter').innerHTML = `<div class="feedback ${pts === 2 ? 'good' : 'bad'}">${pts === 2 ? '✓ 2 / 2 — a clear, polite and logical answer!' : `${pts} / 2. ${!opOk ? 'The opener doesn’t match your position or isn’t polite. ' : ''}${!rsOk ? 'The reason doesn’t support your position.' : ''}`}</div>
    <div class="built">${escapeHtml(sentence)}</div>
    ${pts < 2 ? `<p class="micro">A better answer: <b>${escapeHtml(debateSentence(goodOp, goodRs))}</b></p>` : ''}
    <p class="micro">Now say it aloud. Then add a suggestion: “Why don’t we…?” / “How about…?”</p>
    <div class="inline-actions"><button class="small listen" type="button" data-say="${escapeHtml(pts === 2 ? sentence : debateSentence(goodOp, goodRs))}">▶ Listen</button><button class="primary" type="button" data-db="next">Next statement →</button></div>`;
}
function setupDebate() {
  $('debateBox').addEventListener('click', e => {
    const st = e.target.closest('[data-stance]'), op = e.target.closest('[data-opener]'), rs = e.target.closest('[data-reason]'), db = e.target.closest('[data-db]');
    if (st && debate.reason === null) { debate.stance = st.dataset.stance; debate.opener = null; debate.openerOpts = null; debate.reasonOpts = null; debateRender(); }
    if (op && debate.reason === null) { debate.opener = Number(op.dataset.opener); debate.reasonOpts = null; debateRender(); }
    if (rs && debate.reason === null) {
      debate.reason = Number(rs.dataset.reason);
      const pts = (debate.openerOpts[debate.opener][1] ? 1 : 0) + (debate.reasonOpts[debate.reason][1] ? 1 : 0);
      debate.done[debate.i] = pts; debate.score += pts;
      debateRender(); updateGameScores();
    }
    if (db?.dataset.db === 'next') { debate.i++; Object.assign(debate, {stance:null, opener:null, reason:null, openerOpts:null, reasonOpts:null}); debateRender(); updateGameScores(); }
    if (db?.dataset.db === 'restart') { Object.assign(debate, {i:0, score:0, stance:null, opener:null, reason:null, done:[], openerOpts:null, reasonOpts:null}); debateRender(); updateGameScores(); }
  });
  debateRender();
}
const roulette = {cur:null, timer:null, left:90, last:-1};
function setupRoulette() {
  $('rouletteSpin').addEventListener('click', () => {
    const type = $('rouletteType').value;
    const pool = ROULETTE.map((r, i) => [r, i]).filter(([r, i]) => (type === 'all' || r[0] === type) && i !== roulette.last);
    const [r, i] = pick(pool);
    roulette.cur = r; roulette.last = i;
    const card = $('rouletteCard');
    card.classList.remove('spin'); void card.offsetWidth; card.classList.add('spin');
    card.innerHTML = `<span class="kicker">${escapeHtml(r[1].toUpperCase())}</span><h4>${escapeHtml(r[2])}</h4><div class="micro" style="color:#bcd4d3">YOU MUST USE:</div><div class="need">${r[3].map(p => `<span>${escapeHtml(p)}</span>`).join('')}</div>`;
    resetRouletteTimer();
  });
  $('rouletteTimer').addEventListener('click', () => {
    if (roulette.timer) { resetRouletteTimer(); return; }
    roulette.left = 90;
    $('rouletteTimer').textContent = '■ Stop';
    roulette.timer = setInterval(() => {
      roulette.left--;
      $('rouletteClock').textContent = `${Math.floor(roulette.left / 60)}:${pad2(roulette.left % 60)}`;
      $('rouletteClock').classList.toggle('low', roulette.left <= 15);
      if (roulette.left <= 0) { resetRouletteTimer(); toast('Time’s up! Did you use all three phrases?'); }
    }, 1000);
  });
  $('rouletteDone').addEventListener('click', () => {
    if (!roulette.cur) { toast('Spin a situation first.'); return; }
    state.counts.roulette = (state.counts.roulette || 0) + 1;
    setResult('roulette', true);
    resetRouletteTimer();
    toast('Well done! Spin again for a new situation.');
  });
}
function resetRouletteTimer() {
  clearInterval(roulette.timer); roulette.timer = null; roulette.left = 90;
  $('rouletteTimer').textContent = '⏱ Start 90 s';
  $('rouletteClock').textContent = '1:30'; $('rouletteClock').classList.remove('low');
}

/* ---------------------------------------------------------------
   16. SECTION 07 · ACTION TRACKER + follow-up email
   --------------------------------------------------------------- */
function renderTracker() {
  $('followUp').setAttribute('data-dnd-root', '');
  $('trackTranscript').textContent = TRACK_SCRIPT;
  $('trackPool').innerHTML = '<span class="pool-title" style="flex-basis:100%">People &amp; deadlines</span>' + shuffle([
    ...TRACK_OWNERS.map(o => chipHtml('o-' + o, '👤 ' + o, `data-kind="owner" data-val="${o}"`)),
    ...TRACK_DATES.map(([k, l]) => chipHtml('d-' + k, '📅 ' + escapeHtml(l), `data-kind="deadline" data-val="${k}"`))
  ]).join('').replace(/class="dchip"/g, 'class="dchip inline"');
  $('trackTable').innerHTML = '<tr><th>Action</th><th>Who?</th><th>By when?</th></tr>' + TRACK_ROWS.map(([task], i) =>
    `<tr><td>${escapeHtml(task)}</td><td><div class="tslot" data-drop="slot" data-max="1" data-accept="owner" data-row="${i}" tabindex="0"></div></td><td><div class="tslot" data-drop="slot" data-max="1" data-accept="deadline" data-row="${i}" tabindex="0"></div></td></tr>`).join('');
  $('trackFeedback').textContent = '';
  $('followDraft').hidden = true; $('copyFollow').hidden = true;
}
function trackValues() {
  return TRACK_ROWS.map((_, i) => ({
    owner:document.querySelector(`.tslot[data-accept="owner"][data-row="${i}"] .dchip`)?.dataset.val,
    date:document.querySelector(`.tslot[data-accept="deadline"][data-row="${i}"] .dchip`)?.dataset.val
  }));
}
function setupTracker() {
  renderTracker();
  $('trackListen').addEventListener('click', () => speak(TRACK_SCRIPT));
  $('trackReset').addEventListener('click', renderTracker);
  $('trackCheck').addEventListener('click', () => {
    let ok = 0, filled = 0;
    TRACK_ROWS.forEach(([, owner, date], i) => {
      [['owner', owner], ['deadline', date]].forEach(([kind, val]) => {
        const chip = document.querySelector(`.tslot[data-accept="${kind}"][data-row="${i}"] .dchip`);
        if (!chip) return;
        filled++;
        const good = chip.dataset.val === val;
        chip.classList.toggle('ok', good); chip.classList.toggle('no', !good);
        if (good) ok++;
      });
    });
    const fb = $('trackFeedback');
    if (!filled) { fb.textContent = 'Listen, then drag people and deadlines into the table.'; fb.className = 'feedback help'; return; }
    const all = ok === TRACK_ROWS.length * 2;
    fb.textContent = all ? '✓ All the action points are correct! Now write the follow-up email.' : `${ok} / ${TRACK_ROWS.length * 2} correct. Listen again and fix the red cards.`;
    fb.className = 'feedback ' + (all ? 'good' : 'bad');
    $('trackScore').textContent = `${ok} / ${TRACK_ROWS.length * 2} correct`;
    setResult('tracker', all);
  });
  $('trackShow').addEventListener('click', () => {
    TRACK_ROWS.forEach(([, owner, date], i) => {
      placeChip(document.querySelector(`#trackPool .dchip[data-val="${owner}"], #trackTable .dchip[data-val="${owner}"]`), document.querySelector(`.tslot[data-accept="owner"][data-row="${i}"]`));
      placeChip(document.querySelector(`.dchip[data-kind="deadline"][data-val="${date}"]`), document.querySelector(`.tslot[data-accept="deadline"][data-row="${i}"]`));
    });
    $('trackFeedback').textContent = 'Here are the answers. Listen again and follow the transcript.';
    $('trackFeedback').className = 'feedback help';
  });
  $('trackEmail').addEventListener('click', () => {
    const vals = trackValues();
    const lines = TRACK_ROWS.map(([task], i) => {
      const o = vals[i].owner, d = TRACK_DATES.find(x => x[0] === vals[i].date);
      return `• ${o ? (o === 'Laura' ? 'Laura (me)' : o) : '[who?]'}: ${task.charAt(0).toLowerCase() + task.slice(1)} – ${d ? (d[0] === 'tue26' ? d[2] : 'by ' + d[2]) : '[by when?]'}`;
    });
    const email = `Subject: Follow-up: Galley G2 design review – minutes and actions\n\nHi all,\n\nThank you for attending the design review today. Please find the minutes attached. Here is a short summary.\n\nDecision:\n• We will keep the composite panels for Rev D.\n\nAction points:\n${lines.join('\n')}\n\nOur next meeting is on Tuesday 26 January 2027 at 16:00 CET (15:00 UK time / 7:00 a.m. in Seattle).\n\nPlease let me know if I have missed anything.\n\nBest regards,\nLaura`;
    $('followDraft').value = email; $('followDraft').hidden = false; $('copyFollow').hidden = false;
    if (vals.some(v => !v.owner || !v.date)) toast('Some actions are incomplete: look for [who?] or [by when?].');
  });
  $('copyFollow').addEventListener('click', () => copyText($('followDraft').value));
}

/* ---------------------------------------------------------------
   16b. SECTION 08 · CONVERSATION STUDIO
   --------------------------------------------------------------- */
const wayHtml = ([en, fr]) => `<div class="way"><b>${escapeHtml(en)}</b><button type="button" class="listen" data-say="${escapeHtml(en.replace(/…/g, ' '))}">▶</button><div class="fr" style="flex-basis:100%">${escapeHtml(fr)}</div></div>`;
const conv = {i:0, playing:false, rehearse:false, pos:-1, waiting:false, timer:null, left:180};
function speakerOpts(key) {
  const sp = SPEAKERS[key];
  return {keepQueue:true, accent: sp.voice || $('accent').value, voiceIndex: sp.vi};
}
function renderPicker() {
  const done = id => state.results['conv-' + id] === true;
  $('scenPicker').innerHTML = SCENARIOS.map((sc, i) => `<button type="button" data-scen="${i}" class="${i === conv.i ? 'active' : ''} ${done(sc.id) ? 'done' : ''}">
      <span class="sp-ico">${sc.icon}</span><small>${i + 1} · ${escapeHtml(sc.stage)}</small><b>${escapeHtml(sc.title)}</b></button>`).join('');
}
function avatarsHtml(keys) {
  return ['L', ...keys].map(k => `<span class="avatar ${SPEAKERS[k].c}" title="${SPEAKERS[k].name}">${SPEAKERS[k].ini}</span>`).join('');
}
function renderScenario() {
  convStop();
  const sc = SCENARIOS[conv.i];
  const qs = CONV_QUESTIONS.filter(q => q.id.startsWith('cv-' + sc.id + '-'));
  $('scenCard').innerHTML = `
    <div class="scen-top">
      <div><div class="kicker">SCENARIO ${conv.i + 1} / ${SCENARIOS.length} · ${escapeHtml(sc.stage.toUpperCase())}</div><h3>${sc.icon} ${escapeHtml(sc.title)}</h3></div>
      <div class="scen-people">${avatarsHtml(sc.with)}</div>
    </div>

    <div class="sstep"><div class="sstep-h"><span>1</span>The situation &amp; key words</div>
      <div class="two" style="margin:8px 0 0">
        <div>
          <p><b>${escapeHtml(sc.role)}.</b> ${escapeHtml(sc.situation)}</p>
          <div class="callout"><b class="t">Your goal</b>${escapeHtml(sc.goal)}</div>
          <div class="gram"><b>Grammar spotlight · ${escapeHtml(sc.gram[0])}</b><p>${escapeHtml(sc.gram[1])}</p></div>
        </div>
        <div class="kw-grid">${sc.words.map(([en, fr]) => `<div class="kw"><b>${escapeHtml(en)}</b><span class="fr">${escapeHtml(fr)}</span><button type="button" class="listen tiny" data-say="${escapeHtml(en)}">▶</button></div>`).join('')}</div>
      </div>
    </div>

    <div class="sstep"><div class="sstep-h"><span>2</span>Key phrases · by function</div>
      <div class="phrase-cols">${sc.phrases.map(([fn, list]) => `<div class="pcol"><h4>${escapeHtml(fn)}</h4><div class="ways">${list.map(wayHtml).join('')}</div></div>`).join('')}</div>
    </div>

    <div class="sstep"><div class="sstep-h"><span>3</span>The questions — and how to answer them</div>
      <p class="micro">Read the question. Try to answer aloud. Then show the answers: a <b>short</b> answer (safe) and a <b>complete</b> answer (direct answer + detail).</p>
      <div class="qa-list">${sc.qa.map(([q, short, full, fr], k) => `
        <div class="qa">
          <div class="qa-q"><span class="qmark">Q</span><b>${escapeHtml(q)}</b><button type="button" class="listen tiny" data-say="${escapeHtml(q)}">▶</button></div>
          <button type="button" class="small qa-toggle" data-qa="${k}">Show the answers</button>
          <div class="qa-a" id="qa-${k}" hidden>
            <p><span class="lvl">SHORT</span>${escapeHtml(short)}</p>
            <p><span class="lvl b1">COMPLETE</span>${escapeHtml(full)} <button type="button" class="listen tiny" data-say="${escapeHtml(full)}">▶</button></p>
            <p class="fr">${escapeHtml(fr)}</p>
          </div>
        </div>`).join('')}</div>
    </div>

    <div class="sstep"><div class="sstep-h"><span>4</span>Model dialogue · listen, then rehearse as Laura</div>
      <p class="micro"><b>▶ Play</b> = listen to everyone (Sarah 🇬🇧, David 🇺🇸). <b>🎭 Rehearse</b> = the others speak; when it’s your turn, the audio stops, your line is hidden, you say it — then press <b>Continue</b>. <b>Hide my lines</b> = read the dialogue and say Laura’s lines from memory.</p>
      <div class="inline-actions" style="margin-top:6px">
        <button type="button" class="small listen" id="dlPlay">▶ Play the whole dialogue</button>
        <button type="button" class="primary" id="dlRehearse">🎭 Rehearse as Laura</button>
        <button type="button" class="small" id="dlStop">■ Stop</button>
        <label class="setting" style="margin:0"><input type="checkbox" id="dlHide"> Hide my lines</label>
      </div>
      <div class="rehearse-bar" id="rehearseBar" hidden></div>
      <div class="dialogue" id="dialogue">${sc.dialogue.map(([k, text, fr], n) => `
        <div class="dl-line ${k === 'L' ? 'me' : ''}" data-line="${n}">
          <span class="avatar ${SPEAKERS[k].c}">${SPEAKERS[k].ini}</span>
          <div class="dl-bubble"><small>${SPEAKERS[k].name}${k === 'L' ? ' (you)' : ''}</small><div class="dl-text">${escapeHtml(text)}</div>${fr ? `<div class="fr">${escapeHtml(fr)}</div>` : ''}</div>
          <button type="button" class="listen tiny" data-dlsay="${n}" aria-label="Listen to this line">▶</button>
        </div>`).join('')}</div>
    </div>

    <div class="sstep"><div class="sstep-h"><span>5</span>Quick check</div>
      <div id="scenQuiz">${qs.map(questionMarkup).join('')}</div>
      <button class="reset" type="button" id="scenQuizReset">↻ Reset this quick check</button>
    </div>

    <div class="sstep"><div class="sstep-h"><span>6</span>Live role play with Tisha</div>
      <div class="two" style="margin:8px 0 0">
        <div class="role-card you">
          <div class="kicker">YOUR ROLE CARD · LAURA</div>
          <p><b>${escapeHtml(sc.role)}.</b></p>
          <ol class="role-steps">${sc.you.map(t => `<li><label><input type="checkbox"> ${escapeHtml(t)}</label></li>`).join('')}</ol>
          <p class="micro">Tick each step when you have done it. Keep steps 2 and 3 open on screen; hide the dialogue.</p>
        </div>
        <div class="role-card tisha">
          <div class="row-between"><div class="kicker">TISHA’S CARD · TRAINER</div><button type="button" class="small" id="tishaToggle">Show</button></div>
          <div id="tishaCard" hidden>
            <ul>${sc.tisha.map(t => `<li>${escapeHtml(t)}</li>`).join('')}</ul>
            <label class="setting" style="margin:8px 0">Level <select id="convLevel"><option value="easy">Round 1 · Easy — follow the model</option><option value="challenge">Round 2 · Challenge — add the surprise</option></select></label>
            <div class="twist" id="convTwist" hidden><b>⚡ SURPRISE</b>${escapeHtml(sc.twist)}</div>
          </div>
        </div>
      </div>
    </div>`;
  qs.forEach(setupQuestion);
  applyHide();
}
function applyHide() {
  const hide = $('dlHide')?.checked;
  document.querySelectorAll('#dialogue .dl-line.me').forEach(l => l.classList.toggle('masked', !!hide));
}
function markLine(n) {
  document.querySelectorAll('#dialogue .dl-line').forEach(l => l.classList.toggle('current', Number(l.dataset.line) === n));
  const cur = document.querySelector(`#dialogue .dl-line[data-line="${n}"]`);
  if (cur) cur.scrollIntoView({block:'nearest', behavior:'smooth'});
}
function convStop() {
  speakQueueId++;
  window.speechSynthesis?.cancel();
  conv.playing = false; conv.rehearse = false; conv.waiting = false; conv.pos = -1;
  if ($('rehearseBar')) $('rehearseBar').hidden = true;
  document.querySelectorAll('#dialogue .dl-line').forEach(l => l.classList.remove('current'));
  applyHide();
}
function convStep(myId) {
  if (myId !== speakQueueId) return;
  const sc = SCENARIOS[conv.i];
  if (conv.pos >= sc.dialogue.length) {
    const was = conv.rehearse;
    convStop();
    toast(was ? '🎭 Rehearsal complete! Now try it live with Tisha (step 6).' : 'End of the dialogue.');
    return;
  }
  const [k, text, fr] = sc.dialogue[conv.pos];
  markLine(conv.pos);
  if (conv.rehearse && k === 'L') {
    conv.waiting = true;
    const line = document.querySelector(`#dialogue .dl-line[data-line="${conv.pos}"]`);
    line.classList.add('masked');
    const firstWords = text.split(' ').slice(0, 2).join(' ') + ' …';
    $('rehearseBar').hidden = false;
    $('rehearseBar').innerHTML = `<b>🎙 YOUR TURN — say Laura’s line</b>
      <p>${guided() ? `<span class="fr">${escapeHtml(fr || '')}</span><br>Starts with: <i>${escapeHtml(firstWords)}</i>` : 'Exam mode: no hint.'}</p>
      <div class="inline-actions" style="margin-top:6px"><button type="button" class="small" id="rhReveal">👁 Show my line</button><button type="button" class="small listen" id="rhHear">▶ Hear the model</button><button type="button" class="primary" id="rhNext">I said it — continue ▶</button></div>`;
    return;
  }
  speak(text, () => { conv.pos++; convStep(myId); }, k === 'L' ? {keepQueue:true} : speakerOpts(k));
}
function convStart(rehearse) {
  convStop();
  speakQueueId++;
  const myId = speakQueueId;
  conv.playing = true; conv.rehearse = rehearse; conv.pos = 0;
  if (rehearse) document.querySelectorAll('#dialogue .dl-line.me').forEach(l => l.classList.add('masked'));
  convStep(myId);
}
function scenarioText() {
  const sc = SCENARIOS[conv.i];
  const L = [];
  L.push(`SCENARIO ${conv.i + 1} · ${sc.stage.toUpperCase()} · ${sc.title}`);
  L.push(`${sc.role}. ${sc.situation}`, `Goal: ${sc.goal}`, '');
  L.push('KEY WORDS', ...sc.words.map(([e, f]) => `• ${e} = ${f}`), '');
  L.push('KEY PHRASES');
  sc.phrases.forEach(([fn, list]) => { L.push(fn + ':'); list.forEach(([e, f]) => L.push(`  • ${e} (${f})`)); });
  L.push('', 'QUESTIONS & ANSWERS');
  sc.qa.forEach(([q, s, full]) => L.push(`Q: ${q}`, `   A (short): ${s}`, `   A (complete): ${full}`));
  L.push('', `GRAMMAR: ${sc.gram[0]} — ${sc.gram[1]}`, '', 'MODEL DIALOGUE');
  sc.dialogue.forEach(([k, t]) => L.push(`${SPEAKERS[k].name}: ${t}`));
  L.push('', 'MY ROLE CARD', ...sc.you.map((t, i) => `${i + 1}. ${t}`));
  return L.join('\n');
}
function convTimerReset() { clearInterval(conv.timer); conv.timer = null; conv.left = 180; if ($('convClock')) { $('convClock').textContent = '3:00'; $('convClock').classList.remove('low'); } if ($('convTimer')) $('convTimer').textContent = '⏱ Start 3 min'; }
function setupStudio() {
  $('safetyList').innerHTML = SAFETY.map(wayHtml).join('');
  $('multiCat').innerHTML = Object.keys(MULTI).map(k => `<option>${escapeHtml(k)}</option>`).join('');
  const drawMulti = () => { $('multiList').innerHTML = MULTI[$('multiCat').value].map(wayHtml).join(''); };
  $('multiCat').addEventListener('change', drawMulti);
  drawMulti();
  renderPicker();
  renderScenario();
  $('scenPicker').addEventListener('click', e => {
    const b = e.target.closest('[data-scen]');
    if (!b) return;
    conv.i = Number(b.dataset.scen);
    convTimerReset();
    renderPicker(); renderScenario();
    $('scenCard').scrollIntoView({block:'start', behavior:'smooth'});
  });
  $('scenCard').addEventListener('change', e => {
    if (e.target.id === 'dlHide') applyHide();
    if (e.target.id === 'convLevel') $('convTwist').hidden = e.target.value !== 'challenge';
  });
  $('scenCard').addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.qa !== undefined) {
      const box = $('qa-' + b.dataset.qa);
      box.hidden = !box.hidden;
      b.textContent = box.hidden ? 'Show the answers' : 'Hide the answers';
    }
    if (b.dataset.dlsay !== undefined) {
      convStop();
      const [k, text] = SCENARIOS[conv.i].dialogue[Number(b.dataset.dlsay)];
      speak(text, null, k === 'L' ? {} : {...speakerOpts(k), keepQueue:false});
    }
    if (b.id === 'dlPlay') convStart(false);
    if (b.id === 'dlRehearse') convStart(true);
    if (b.id === 'dlStop') convStop();
    if (b.id === 'rhReveal') document.querySelector(`#dialogue .dl-line[data-line="${conv.pos}"]`)?.classList.remove('masked');
    if (b.id === 'rhHear') { window.speechSynthesis?.cancel(); speak(SCENARIOS[conv.i].dialogue[conv.pos][1], null, {keepQueue:true}); }
    if (b.id === 'rhNext' && conv.waiting) {
      document.querySelector(`#dialogue .dl-line[data-line="${conv.pos}"]`)?.classList.remove('masked');
      window.speechSynthesis?.cancel();
      conv.waiting = false; $('rehearseBar').hidden = true;
      conv.pos++;
      convStep(speakQueueId);
    }
    if (b.id === 'tishaToggle') { const t = $('tishaCard'); t.hidden = !t.hidden; b.textContent = t.hidden ? 'Show' : 'Hide'; }
    if (b.id === 'scenQuizReset') {
      CONV_QUESTIONS.filter(q => q.id.startsWith('cv-' + SCENARIOS[conv.i].id + '-')).forEach(q => { delete state.answers[q.id]; delete state.results[q.id]; });
      save(); renderScenario(); toast('Quick check reset.');
    }
  });
  $('convTimer').addEventListener('click', () => {
    if (conv.timer) { convTimerReset(); return; }
    conv.left = 180; $('convTimer').textContent = '■ Stop';
    conv.timer = setInterval(() => {
      conv.left--;
      $('convClock').textContent = `${Math.floor(Math.max(conv.left, 0) / 60)}:${pad2(Math.max(conv.left, 0) % 60)}`;
      $('convClock').classList.toggle('low', conv.left <= 20);
      if (conv.left <= 0) { convTimerReset(); toast('Time! Finish your sentence and close the conversation.'); }
    }, 1000);
  });
  $('convDone').addEventListener('click', () => {
    convTimerReset();
    setResult('conv-' + SCENARIOS[conv.i].id, true);
    renderPicker();
    toast(conv.i < SCENARIOS.length - 1 ? '✓ Role play done! Choose the next scenario when you are ready.' : '🏆 All the scenarios are in your toolbox!');
  });
  $('convCopy').addEventListener('click', () => copyText(scenarioText()));
}

/* ---------------------------------------------------------------
   17. SECTION 09 · STAGES + vocabulary + flashcards
   --------------------------------------------------------------- */
const stage = {i:0, timer:null, left:0};
function renderStages() {
  $('stageList').innerHTML = STAGES.map((s, i) => `<button type="button" data-stage="${i}" class="${i === stage.i ? 'active' : ''} ${state.results['stage-' + i] === true ? 'done' : ''}">${i + 1} · ${escapeHtml(s.t)}</button>`).join('');
  const s = STAGES[stage.i];
  $('stageCard').innerHTML = `<div class="kicker">STAGE ${stage.i + 1} / ${STAGES.length} · ⏱ ABOUT ${s.sec} SECONDS</div><h3>${escapeHtml(s.t)}</h3>
    <p><b>Your goal:</b> ${escapeHtml(s.goal)}</p>
    <div class="cue"><b>TISHA’S CUE</b>${escapeHtml(s.cue)}</div>
    <p><b>Must-use phrases:</b></p><div class="must">${s.must.map(m => `<span>${escapeHtml(m)}</span>`).join('')}</div>
    <div class="inline-actions"><button class="small" type="button" id="stageTimerBtn">⏱ Start ${s.sec} s</button><span class="timer-chip" id="stageClock">${Math.floor(s.sec / 60)}:${pad2(s.sec % 60)}</span>
      <button class="small model" type="button" id="stageModelBtn">Show a model</button><button class="small listen" type="button" data-say="${escapeHtml(s.model)}">▶ Listen to the model</button></div>
    <p class="model-out" id="stageModel" hidden>${escapeHtml(s.model)}</p>
    <div class="inline-actions"><button class="small" type="button" data-stagenav="${stage.i - 1}" ${stage.i === 0 ? 'disabled' : ''}>← Previous</button><button class="primary" type="button" id="stageDone">✓ Stage done${stage.i < STAGES.length - 1 ? ' — next stage' : ''}</button></div>`;
}
function stageStopTimer() { clearInterval(stage.timer); stage.timer = null; }
function setupStages() {
  renderStages();
  document.querySelector('.stepper').addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.stage) { stageStopTimer(); stage.i = Number(b.dataset.stage); renderStages(); }
    if (b.dataset.stagenav) { stageStopTimer(); stage.i = Number(b.dataset.stagenav); renderStages(); }
    if (b.id === 'stageModelBtn') { $('stageModel').hidden = !$('stageModel').hidden; }
    if (b.id === 'stageDone') {
      stageStopTimer();
      setResult('stage-' + stage.i, true);
      if (stage.i < STAGES.length - 1) stage.i++;
      else toast('🏆 Full meeting complete! Fantastic work.');
      renderStages();
    }
    if (b.id === 'stageTimerBtn') {
      if (stage.timer) { stageStopTimer(); b.textContent = `⏱ Start ${STAGES[stage.i].sec} s`; return; }
      stage.left = STAGES[stage.i].sec;
      b.textContent = '■ Stop';
      stage.timer = setInterval(() => {
        stage.left--;
        const c = $('stageClock');
        if (c) { c.textContent = `${Math.floor(stage.left / 60)}:${pad2(Math.max(stage.left, 0) % 60)}`; c.classList.toggle('low', stage.left <= 10); }
        if (stage.left <= 0) { stageStopTimer(); toast('Time! Finish your sentence.'); }
      }, 1000);
    }
  });
}
const flash = {deck:[], i:0, known:new Set(), dir:'en', current:null};
function renderVocabulary() {
  const category = $('vocabCategory').value;
  $('vocabList').innerHTML = VOCAB[category].map(([term, french, definition, example, icon]) => `
    <article class="vocab-item">
      <strong>${icon ? icon + ' ' : ''}${escapeHtml(term)}</strong>
      <div class="fr fr-term">${escapeHtml(french)}</div>
      <p>${escapeHtml(definition)}</p>
      <p><em>“${escapeHtml(example)}”</em></p>
      <div class="inline-actions">
        <button type="button" class="listen" data-say="${escapeHtml(term.replace(/\s*\((UK|US)[^)]*\)/g, '').replace(/\(.*?\)/g, '').replaceAll(' / ', '. '))}">▶ Term</button>
        <button type="button" class="listen" data-say="${escapeHtml(example)}">▶ Example</button>
      </div>
    </article>`).join('');
  flashLoad();
}
function flashLoad(shuffleDeck = false) {
  const deck = VOCAB[$('vocabCategory').value].map((v, i) => ({v, key:$('vocabCategory').value + i}));
  flash.deck = shuffleDeck ? shuffle(deck) : deck;
  flash.i = 0;
  flashShow();
}
function flashShow() {
  const remaining = flash.deck.filter(c => !flash.known.has(c.key));
  $('flashCard').classList.remove('flipped');
  const total = flash.deck.length, known = total - remaining.length;
  $('flashProgress').textContent = `Known: ${known} / ${total}`;
  if (!remaining.length) {
    $('flashFront').innerHTML = '<div class="ficon">🏆</div><div class="fterm">All cards known!</div><small>Choose another category or shuffle to start again.</small>';
    $('flashBack').innerHTML = ''; flash.current = null;
    return;
  }
  const c = remaining[flash.i % remaining.length];
  const [term, fr, def, ex, icon] = c.v;
  const front = flash.dir === 'en' ? term : fr;
  $('flashFront').innerHTML = `<div class="ficon">${icon || '💬'}</div><div class="fterm">${escapeHtml(front)}</div><small>Say it in ${flash.dir === 'en' ? 'French' : 'English'}, then press the card to check.</small>`;
  $('flashBack').innerHTML = `<div class="fterm" style="font:800 1.3rem Manrope,Arial">${escapeHtml(term)}</div><div class="fr-big">${escapeHtml(fr)}</div><p>${escapeHtml(def)}</p><p><em>“${escapeHtml(ex)}”</em></p>`;
  flash.current = c;
}
function setupFlashcards() {
  $('vocabCategory').innerHTML = Object.keys(VOCAB).map(category => `<option>${escapeHtml(category)}</option>`).join('');
  $('vocabCategory').addEventListener('change', renderVocabulary);
  $('flashCard').addEventListener('click', () => $('flashCard').classList.toggle('flipped'));
  $('flashGot').addEventListener('click', () => { if (flash.current) flash.known.add(flash.current.key); flashShow(); });
  $('flashAgain').addEventListener('click', () => { flash.i++; flashShow(); });
  $('flashShuffle').addEventListener('click', () => { flash.known = new Set([...flash.known].filter(k => !k.startsWith($('vocabCategory').value))); flashLoad(true); });
  $('flashDir').addEventListener('click', () => { flash.dir = flash.dir === 'en' ? 'fr' : 'en'; $('flashDir').textContent = 'Direction: ' + (flash.dir === 'en' ? 'English → French' : 'French → English'); flashShow(); });
  $('flashListen').addEventListener('click', () => { if (flash.current) speak(flash.current.v[0].replace(/\s*\((UK|US)[^)]*\)/g, '').replace(/\(.*?\)/g, '').replaceAll(' / ', '. ') + '. ' + flash.current.v[3]); });
  document.querySelectorAll('[data-vview]').forEach(b => b.addEventListener('click', () => {
    document.querySelectorAll('[data-vview]').forEach(x => x.classList.toggle('active', x === b));
    const cards = b.dataset.vview === 'cards';
    $('vocabList').hidden = cards; $('flashBox').hidden = !cards;
  }));
  renderVocabulary();
}

/* ---------------------------------------------------------------
   18. SCORES · MODE · EXPORT · BOOT
   --------------------------------------------------------------- */
function updateGameScores() {
  if (!$('ebScore')) return;
  const r = id => state.results[id];
  $('ebScore').textContent = `${Object.keys(ORDER_EMAILS).filter(k => r('eb-' + k) === true).length} / ${Object.keys(ORDER_EMAILS).length} emails`;
  Object.values(SORTERS).forEach(cfg => { if (r(cfg.resultId) === true) $(cfg.scoreId).textContent = '✓ completed'; });
  const clockTxt = `Read: ${r('clock-read') === true ? '✓' : '–'} · Set: ${r('clock-set') === true ? '✓' : '–'}`;
  $('clockScore').textContent = clk.mode === 'free' ? clockTxt : `${clk.score} / ${clk.round + (clk.answered ? 1 : 0)} · ${clockTxt}`;
  $('openScore').textContent = r('ord-open') === true ? '✓ completed' : r('ord-open') === false ? 'try again' : 'not checked';
  $('closeScore').textContent = r('ord-close') === true ? '✓ completed' : r('ord-close') === false ? 'try again' : 'not checked';
  $('agendaScore').textContent = r('agenda') === true ? '✓ agenda built' : 'not built';
  $('chairScore').textContent = chair.order.length && chair.i < chair.order.length ? `${chair.score} / ${chair.order.length}` : (r('chair') === true ? '✓ passed' : r('chair') === false ? 'try again' : 'not played');
  $('debateScore').textContent = `${debate.score} / ${DEBATE.length * 2}` + (r('debate') === true ? ' · ✓ passed' : '');
  $('pauseScore').textContent = r('pause') === true ? '✓ tried' : 'not tried';
  $('rouletteScore').textContent = `${state.counts?.roulette || 0} played`;
  if (r('tracker') === true) $('trackScore').textContent = '✓ completed';
  $('convScore').textContent = `${SCENARIOS.filter(sc => r('conv-' + sc.id) === true).length} / ${SCENARIOS.length} role plays · ${CONV_QUESTIONS.filter(q => r(q.id) === true).length} / ${CONV_QUESTIONS.length} checks`;
  $('stageScore').textContent = `${STAGES.filter((_, i) => r('stage-' + i) === true).length} / ${STAGES.length} stages`;
}
function applyMode() {
  document.body.classList.toggle('hide-french', !$('french').checked);
  document.body.classList.toggle('exam-mode', !guided());
  document.querySelectorAll('.question').forEach(card => {
    const item = ITEMS.find(entry => entry.id === card.id);
    if (item) showResult(item, card);
  });
  if (!guided()) {
    document.querySelectorAll('.model-out').forEach(panel => panel.hidden = true);
    document.querySelectorAll('.model').forEach(button => button.setAttribute('aria-expanded', 'false'));
  }
  if (clk.mode !== 'free') clockPanel();
}
async function copyText(text) {
  if (!text) { toast('Nothing to copy yet.'); return; }
  try { await navigator.clipboard.writeText(text); toast('Copied to clipboard.'); }
  catch {
    const field = document.createElement('textarea');
    field.value = text; field.style.position = 'fixed'; field.style.opacity = '0';
    document.body.append(field); field.select();
    const copied = document.execCommand('copy');
    field.remove();
    toast(copied ? 'Copied to clipboard.' : 'Select the text and copy it manually.');
  }
}
function downloadNotes() {
  const labels = ['Date','Learner','Lesson','Objectives','Content','Exercise types','Score','Games','Oral','Written','Listening','Professional skills','Skill statuses','Learner feedback','Strengths','Difficulties','Next steps','Lesson URL'];
  const data = reportData();
  const fields = [['Invitation email draft','inviteDraft'],['Speaking keywords','speechDraft'],['Learner reflections','reflection']];
  const done = GAME_ITEMS.filter(g => state.results[g.id] === true).map(g => '  ✓ ' + g.label).join('\n') || '  (none yet)';
  const text = `LAURA SCHMITT · PROFESSIONAL ENGLISH · LESSON 03 — THE PERFECT MEETING\nExported: ${new Date().toLocaleString('en-GB')}\n${'='.repeat(64)}\n\n` +
    labels.map((l, i) => `${l.toUpperCase()}\n${String(data[i]).replace(/ \| /g, '\n')}\n`).join('\n') +
    `\nGAMES COMPLETED\n${done}\n\n` +
    fields.map(([l, id]) => `${l.toUpperCase()}\n${$(id).value || '—'}\n`).join('\n');
  const link = document.createElement('a');
  link.href = URL.createObjectURL(new Blob(['﻿' + text.replace(/\n/g, '\r\n')], {type:'text/plain;charset=utf-8'}));
  link.download = 'Laura_Lesson_03_Notes.txt';
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
}

function boot() {
  $('skillStatuses').innerHTML = SKILLS.map((skill, index) => `<label class="skillstatus">${skill}
    <select id="skill-${index}"><option>Not assessed</option><option>Acquis</option><option>En cours</option><option>Non acquis</option></select></label>`).join('');
  restore();
  setupDnD();
  renderCast();
  renderAnatomy();
  ['wzName','wzRel','wzCountry','wzGender'].forEach(id => $(id).addEventListener('change', wizard));
  wizard();
  renderEmailBuilder();
  $('ebTabs').addEventListener('click', e => { const b = e.target.closest('[data-eb]'); if (b) { ebType = b.dataset.eb; renderEmailBuilder(); } });
  Object.keys(SORTERS).forEach(renderSorter);
  Object.keys(QUESTIONS).forEach(renderQuestions);
  setupClock();
  renderGuide('openingGuide', OPENING_GUIDE);
  renderGuide('closingGuide', CLOSING_GUIDE);
  renderOrderBoard($('openBoard'), OPEN_ORDER, {resultId:'ord-open', bar:'MY OPENING · 8 LINES'});
  renderOrderBoard($('closeBoard'), CLOSE_ORDER, {resultId:'ord-close', bar:'MY CLOSING · 6 LINES'});
  renderAgendaMaker();
  $('agPool').closest('[data-dnd-root]').addEventListener('dndchange', agendaTime);
  $('agBuild').addEventListener('click', buildAgenda);
  $('agReset').addEventListener('click', renderAgendaMaker);
  $('agListen').addEventListener('click', () => speak($('agScript').innerText));
  $('agCopy').addEventListener('click', () => copyText($('agScript').innerText));
  $('chairStart').addEventListener('click', chairStart);
  $('chairBox').addEventListener('click', e => {
    const b = e.target.closest('[data-chair]');
    if (b) chairAnswer(Number(b.dataset.chair));
    if (e.target.id === 'chairNext') { chair.i++; chairRender(); }
  });
  chairRender();
  $('openTranscript').textContent = LISTEN_OPEN;
  $('openListen').addEventListener('click', () => speak(LISTEN_OPEN));
  setupPauseLab();
  renderToolkit();
  setupDebate();
  setupRoulette();
  setupTracker();
  setupStudio();
  setupStages();
  setupFlashcards();
  setupRecorders();
  applyMode();
  updateProgress();

  document.querySelectorAll(trackedFields).forEach(field => {
    field.addEventListener(field.tagName === 'TEXTAREA' || field.id === 'lessonUrl' ? 'input' : 'change', () => {
      state.fields[field.id] = field.type === 'checkbox' ? field.checked : field.value;
      if (field.id === 'french' || field.id === 'guided') applyMode();
      save();
    });
  });
  document.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    if (button.dataset.say) speak(button.dataset.say, null, button.dataset.accent ? {accent:button.dataset.accent} : {});
    if (button.dataset.read) speak($(button.dataset.read).value);
    if (button.dataset.reset) resetGroup(button.dataset.reset);
    if (button.dataset.partnav !== undefined && !button.disabled) showPart(Number(button.dataset.partnav));
    if (button.dataset.toggle) {
      const t = $(button.dataset.toggle);
      t.hidden = !t.hidden;
      button.textContent = t.hidden ? 'Show transcript' : 'Hide transcript';
      button.setAttribute('aria-expanded', String(!t.hidden));
    }
    if (button.dataset.model) {
      const panel = $('model-' + button.dataset.model);
      if (panel.hidden && !panel.hasChildNodes()) {
        panel.innerHTML = MODELS[button.dataset.model].map(([level, text]) =>
          `<p><b>${level}</b><br>${nl2br(text)} <button type="button" class="listen" data-say="${escapeHtml(text)}">▶ Listen</button></p>`).join('');
      }
      panel.hidden = !panel.hidden;
      button.setAttribute('aria-expanded', String(!panel.hidden));
    }
  });
  $('readInvite').addEventListener('click', () => speak(MAIL_PARTS.map(p => p.text).join('\n')));
  $('stopAudio').addEventListener('click', () => { speakQueueId++; window.speechSynthesis?.cancel(); });
  $('printBtn').addEventListener('click', () => window.print());
  $('copyInvite').addEventListener('click', () => copyText($('inviteDraft').value));
  $('copyReport').addEventListener('click', () => copyText($('reportText').value));
  $('downloadNotes').addEventListener('click', downloadNotes);
  $('resetAll').addEventListener('click', () => {
    if (!confirm('Reset all saved answers, scores and notes for this lesson?')) return;
    state = {answers:{}, results:{}, fields:{}, counts:{}};
    try { localStorage.removeItem(STORAGE_KEY); } catch {}
    location.reload();
  });
  if ('speechSynthesis' in window) window.speechSynthesis.getVoices();
}
document.addEventListener('DOMContentLoaded', boot);
