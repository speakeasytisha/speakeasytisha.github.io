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
   5c. DATA · THE MEETING ROOM (extension: 8 full meetings to play)
   Scene = sc(part, who, line, french, task, phrases to use,
              best [en, fr, reaction], ok [en, why, reaction, meter],
              weak [en, why, reaction, meter], push-back for the live mode)
   part: open · talk · surprise · close    meter: T trust · C clarity · M time
   Two surprises are written for each meeting; one is drawn at random.
   --------------------------------------------------------------- */
Object.assign(SPEAKERS, {
  M:{name:'Mark', ini:'ME', c:'c3', voice:'en-US', vi:1},
  T:{name:'Tom', ini:'TB', c:'c4', voice:'en-GB', vi:4},
  P:{name:'Priya', ini:'PN', c:'c2', voice:'en-GB', vi:1},
  H:{name:'Helen', ini:'HP', c:'c5', voice:'en-GB', vi:3}
});
const PERSON = {
  S:['Sarah Collins','programme manager at the airline · London'], D:['David Miller','panel supplier · Seattle'],
  J:['Julien Morel','stress engineer · your colleague'], A:['Anna Weber','quality & certification · Hamburg'],
  M:['Mark Evans','head of design · your manager'], T:['Tom Barker','production manager · the workshop'],
  P:['Priya Nair','cabin manager at a small airline · Manchester'], H:['Helen Price','external quality auditor · Bristol']
};
const PARTS = {open:['👋','Opening'], talk:['💬','Discussion'], surprise:['⚡','Surprise'], close:['✅','Closing']};
const sc = (part, who, say, fr, task, use, best, ok, weak, push) => ({part, who, say, fr, task, use, best, ok, weak, push});

const MEETINGS = [
 {id:'standup', icon:'☀️', title:'The Monday stand-up', level:'A2+', place:'call', start:[9,0], len:15, with:['M','T','J'],
  hook:'Fifteen minutes, three questions: What did you do? What will you do? What is blocking you?',
  situation:'It’s Monday, 9 a.m. Mark runs the weekly team call. Everyone gives a short update. Be clear, be quick — and ask for the help you need.',
  mission:'Give your update, say what is blocking you, offer some help and leave with one clear action.',
  facts:['Last week: you finished the Rev D shelf drawings.','This week: you are working on the door hinge.','Blocked: you are waiting for David’s panel thickness.','You are free on Tuesday afternoon.'],
  words:[['an update','un point d’avancement'],['to be blocked','être bloqué(e)'],['to be on track','être dans les temps'],['to be behind schedule','être en retard sur le planning'],['to give someone a hand','donner un coup de main'],['a priority','une priorité']],
  scenes:[
   sc('open','M','Morning, Laura! How was your weekend?','Bonjour Laura ! Comment s’est passé ton week-end ?','Answer in one sentence and ask back.',['It was great, thanks.','How about yours?'],
     ['It was great, thanks. We went to the beach. How about yours?','Super, merci. Nous sommes allés à la plage. Et le tien ?','Very quiet, thanks — just what I needed.'],
     ['Good, thanks.','Correct, but it closes the conversation. Ask back: “How about yours?”','Good. … OK then.','T'],
     ['It was good, I have been to the beach yesterday.','Finished time (yesterday) → past simple: “I went to the beach yesterday.”','Oh, nice.','C'],'What did you do exactly?'),
   sc('open','M','Right, let’s start. Laura, would you like to go first?','Bien, commençons. Laura, tu veux commencer ?','Accept, then say what you finished last week.',['Sure.','Last week, I finished…'],
     ['Sure. Last week, I finished the Rev D shelf drawings, and Julien has checked them.','Bien sûr. La semaine dernière, j’ai terminé les plans d’étagère Rev D et Julien les a vérifiés.','Excellent, good work.'],
     ['Sure. I worked on many different things last week.','Too vague. Name one finished result: “I finished the shelf drawings.”','Such as…?','C'],
     ['No, I prefer that someone else starts, I’m not ready.','In a stand-up, be ready to go first. If you need a moment: “Could I go second, please?”','Oh. OK… Tom?','T'],'Are the drawings already in the system?'),
   sc('talk','M','And what are you working on this week?','Et sur quoi travailles-tu cette semaine ?','Say this week’s task and when it will be ready.',['This week, I’m working on…','It should be ready by…'],
     ['This week, I’m working on the door hinge. It should be ready by Thursday.','Cette semaine, je travaille sur la charnière de porte. Ça devrait être prêt d’ici jeudi.','Great. Thursday works for me.'],
     ['This week, the door hinge.','Understandable, but add a verb and a date: “I’m working on… It should be ready by…”','OK. And when will it be ready?','C'],
     ['This week I work on the hinge until Thursday ready.','Now / this week → present continuous: “I’m working on…”. Deadline = “by Thursday”.','Sorry, ready when?','C'],'Is Thursday realistic?'),
   sc('talk','M','Is anything blocking you?','Est-ce que quelque chose te bloque ?','Explain the problem and ask for help.',['I’m waiting for…','Could you…?'],
     ['Yes. I’m still waiting for the panel thickness from David. Could you send him a reminder, please?','Oui. J’attends toujours l’épaisseur des panneaux de David. Pourrais-tu le relancer ?','Of course. I’ll call him this morning.'],
     ['Yes, David hasn’t answered me.','True, but what do you need? Add a request: “Could you send him a reminder?”','Right… so what do you need from me?','C'],
     ['No, everything is OK.','Your facts say you are blocked! Tell the team early: it saves time for everyone.','Good. … So the hinge is on track?','T'],'How many days can you wait?'),
   sc('surprise','T','Laura, sorry, I have a problem. I can’t open your latest drawing, and I need it this morning.','Laura, désolé, j’ai un problème. Je n’arrive pas à ouvrir ton dernier plan et j’en ai besoin ce matin.','React quickly: apologise, give a solution and a time.',['Sorry about that.','I’ll send it again…'],
     ['Sorry about that, Tom. I’ll send you a PDF right after this call.','Désolée, Tom. Je t’envoie un PDF juste après cet appel.','Perfect, thank you!'],
     ['Let’s look at it together now. Can you share your screen?','Kind, but a stand-up is short. Say: “Let’s look at it right after this call.”','Er… now? With everybody?','M'],
     ['It’s not my fault, the file is good.','Don’t defend yourself. Offer a solution first. (And a file is “fine”, not “good”.)','I didn’t say it was your fault…','T'],'I have the same problem with the other drawing too.'),
   sc('surprise','M','Change of plan, everyone. The customer wants the latch drawings this week too.','Changement de programme : le client veut aussi les plans du loquet cette semaine.','Say what is possible, and in which order you will work.',['This week is tight, but…','Is that OK with you?'],
     ['This week is tight, but it’s possible if I do them on Friday, after the hinge. Is that OK with you?','Cette semaine, c’est juste, mais c’est possible si je les fais vendredi, après la charnière. Ça te va ?','Friday is fine. Thank you, Laura.'],
     ['OK, no problem.','Too fast! If it’s tight, say so and discuss priorities.','Great! So you’ll send them tomorrow?','M'],
     ['It’s impossible. You must tell them no.','“Impossible” closes the door. Try: “This week is tight, but…”','Hmm. That’s not very helpful.','T'],'Could I have them on Thursday?'),
   sc('close','J','Before we finish, could someone check my stress report this week?','Avant de finir, quelqu’un pourrait-il relire mon rapport de calcul cette semaine ?','Offer to help and give a precise time.',['I can give you a hand.','Does … suit you?'],
     ['I can give you a hand. I’m free on Tuesday afternoon. Does two o’clock suit you?','Je peux te donner un coup de main. Je suis libre mardi après-midi. Quatorze heures, ça te va ?','Two o’clock is perfect. Thanks, Laura!'],
     ['Yes, I can do it when I have time.','Nice, but vague. Give a day: “I’m free on Tuesday afternoon.”','Thanks… when, do you think?','C'],
     ['I can help you on Tuesday at the afternoon.','“on Tuesday afternoon” or “in the afternoon” — never “at the afternoon”.','Tuesday… at what time?','C'],'It’s about forty pages. Is that OK?'),
   sc('close','M','Great. Laura, could you just remind us of your actions?','Parfait. Laura, peux-tu nous rappeler tes actions ?','Say your actions with I’ll… and a time.',['I’ll…','…by Thursday'],
     ['Sure. I’ll check Julien’s report on Tuesday, and I’ll finish the hinge by Thursday.','Bien sûr. Je relis le rapport de Julien mardi et je termine la charnière d’ici jeudi.','Crystal clear. Have a good week, everyone!'],
     ['The report and the hinge.','Two nouns are not two actions. Use I’ll + verb + a date.','OK… and by when?','C'],
     ['I check the report and I finish the hinge.','For a promise, use will: “I’ll check… I’ll finish…”.','You check it every week?','C'],'And if the thickness doesn’t arrive today?')],
  minutes:['Laura finished the Rev D shelf drawings.','Laura is working on the door hinge.','Mark will remind David about the panel thickness.','Laura will check Julien’s stress report on Tuesday.'],
  endings:['Mark smiles: “That’s how every stand-up should be.” The call ends two minutes early.','The call ends on time. Mark sends you a message to check one detail.','The call runs over, and Mark asks you to stay for five more minutes.']},

 {id:'newclient', icon:'🤝', title:'First call with a new customer', level:'A2+ / B1', place:'call', start:[10,0], len:30, with:['P','M'],
  hook:'She doesn’t know you. She has thirty minutes. Ask the right questions.',
  situation:'Priya is the cabin manager at a small airline in Manchester. She wants new galley cabinets. Mark introduces you as the designer. Your job today: listen, ask questions and understand the need.',
  mission:'Introduce yourself, ask about quantity, date and priorities, rephrase the need and agree on the next step.',
  facts:['You have worked on galley cabinets for two years.','Your last design saved 2.4 kilos per galley.','You cannot give a price: the sales team does that.','You can send a first sketch within two weeks.'],
  words:[['a need / a requirement','un besoin / une exigence'],['a fleet','une flotte'],['storage','le rangement'],['a sketch','un croquis'],['a quote','un devis'],['within two weeks','sous deux semaines']],
  scenes:[
   sc('open','M','Priya, this is Laura Schmitt, our cabinet designer. Laura, would you like to say a few words?','Priya, voici Laura Schmitt, notre conceptrice. Laura, veux-tu dire quelques mots ?','Introduce yourself: job + experience + one result.',['Nice to meet you, Priya.','I’ve worked on… for…'],
     ['Nice to meet you, Priya. I’m a mechanical designer, and I’ve worked on galley cabinets for two years.','Enchantée, Priya. Je suis conceptrice mécanique et je travaille sur les meubles de galley depuis deux ans.','Nice to meet you too, Laura.'],
     ['Hello. I’m Laura, the designer.','Fine, but short. Add your experience: it builds trust.','Hello, Laura.','T'],
     ['Nice to meet you. I work on cabinets since two years.','for + period and present perfect: “I’ve worked on cabinets for two years.”','Sorry, since when?','C'],'What was your last project?'),
   sc('open','P','Thanks for your time today. Where would you like to start?','Merci pour votre temps. Par où voulez-vous commencer ?','Take the lead politely: announce your questions.',['If it’s OK with you,…','I’d like to ask you a few questions.'],
     ['If it’s OK with you, I’d like to ask you a few questions first, to understand your needs.','Si vous êtes d’accord, j’aimerais d’abord vous poser quelques questions pour comprendre vos besoins.','Of course, go ahead.'],
     ['As you want.','“It’s up to you” is the natural phrase — but here, take the lead: you have questions!','Oh. Well… I don’t know your process.','T'],
     ['I have many questions, you must answer them.','“must” sounds like an order. Try “I’d like to ask you a few questions.”','Excuse me?','T'],'Great. But I only have twenty minutes.'),
   sc('talk','P','We want to change the galleys on our aircraft.','Nous voulons changer les galleys de nos avions.','Ask how many aircraft, and when.',['How many…?','When do you need…?'],
     ['How many aircraft do you have, and when do you need the first galley?','Combien d’avions avez-vous, et quand avez-vous besoin du premier galley ?','Twelve aircraft, and we need the first galley in September.'],
     ['OK. And how many aircraft?','Good question, but ask about the date too: it changes everything.','Twelve.','C'],
     ['How much aircrafts do you have?','Countable → “how many”. And “aircraft” has no s: one aircraft, twelve aircraft.','How much…? Oh, how many! Twelve.','C'],'Is September possible for you?'),
   sc('talk','P','Our crew always complain about the old cabinets.','Notre équipage se plaint toujours des anciens meubles.','Show interest and ask for details.',['I see.','Could you tell me what…?'],
     ['I see. Could you tell me what the main problem is?','Je vois. Pourriez-vous me dire quel est le principal problème ?','There isn’t enough storage, and the doors are very noisy.'],
     ['I see. Our new cabinets are much better.','You’re selling before you understand. Ask first, sell later.','Maybe… but you don’t know the problem yet.','T'],
     ['Could you tell me what is the main problem?','Indirect question → normal order: “what the main problem is”.','The main problem? Storage.','C'],'They say it’s everything!'),
   sc('talk','P','So, what do you think? Can you help us?','Alors, qu’en pensez-vous ? Pouvez-vous nous aider ?','Rephrase the need to show that you understood.',['So, if I understand correctly,…','Is that right?'],
     ['I think so. So, if I understand correctly, you need more storage, quieter doors, and the first galley in September. Is that right?','Je pense que oui. Si je comprends bien, il vous faut plus de rangement, des portes plus silencieuses et le premier galley en septembre. C’est bien ça ?','Exactly! You’ve understood perfectly.'],
     ['Yes, of course we can help you.','Friendly! But rephrase the need first, so she knows you listened.','Good. But did you note the points about the doors?','C'],
     ['Yes. You need more storages and more quiet doors for September, no?','storage = uncountable · quiet → quieter · “Is that right?” instead of “no?”.','Er… something like that, yes.','C'],'And weight is important too.'),
   sc('surprise','P','It sounds great. How much will it cost?','C’est parfait. Combien est-ce que ça coûtera ?','You can’t give a price. Say who can, and when.',['I’m afraid I can’t…','Our sales team will…'],
     ['I’m afraid I can’t give you a price today, but our sales team will send you a quote by Friday.','Je ne peux pas vous donner de prix aujourd’hui, mais notre équipe commerciale vous enverra un devis d’ici vendredi.','Friday is fine, thank you.'],
     ['I don’t know, I’m only the designer.','Honest, but it stops there. Add who can answer, and when.','I see. And who does know?','T'],
     ['Not very expensive, don’t worry.','Never promise a price you can’t confirm!','Great! I’ll tell my boss it’s cheap.','T'],'Just an idea? More than last time?'),
   sc('surprise','P','I have to be honest: we’re also talking to another company.','Je dois être honnête : nous parlons aussi avec une autre société.','Stay calm and positive. Ask what matters most.',['Thank you for telling us.','What’s the most important thing for you?'],
     ['Thank you for telling us. What’s the most important thing for you when you choose?','Merci de nous le dire. Qu’est-ce qui compte le plus pour vous dans votre choix ?','Weight, honestly. Every kilo counts for us.'],
     ['That’s normal. No problem.','Calm, good! Now use the moment: ask what she will compare.','Good. So… what makes you different?','C'],
     ['Which company? They’re surely worse than us.','Never criticise a competitor. It sounds unprofessional.','I’d rather not say.','T'],'They say they can deliver in July.'),
   sc('close','P','So, what happens next?','Alors, quelle est la suite ?','Give the next step with a date.',['The next step is…','within two weeks'],
     ['The next step is a first sketch. I’ll send it to you within two weeks, and then we can discuss it on a call.','La prochaine étape est un premier croquis. Je vous l’envoie sous deux semaines, puis nous pourrons en discuter.','Wonderful. I’m looking forward to it.'],
     ['I’ll send you something soon.','“Something” and “soon” are too vague. Say what and when.','OK… do you know roughly when?','C'],
     ['I send you a sketch in the two next weeks.','“I’ll send you a sketch within the next two weeks.” → will, and next BEFORE two.','Which weeks, sorry?','C'],'Could it be one week?'),
   sc('close','P','Well, thank you, Laura. It was a pleasure.','Eh bien merci, Laura. C’était un plaisir.','Thank her and close warmly.',['Thank you for your time.','Feel free to…'],
     ['Thank you for your time, Priya. Feel free to contact me if you have any questions.','Merci pour votre temps, Priya. N’hésitez pas à me contacter si vous avez des questions.','I will. Have a lovely day!'],
     ['Thank you. Goodbye.','Polite, but a little cold for a new customer. Open the door to questions.','Goodbye, Laura.','T'],
     ['It was a pleasure too. Don’t hesitate me to contact.','“Don’t hesitate to contact me” — or the more natural “Feel free to contact me”.','Er… yes. Bye!','C'],'Oh, what’s your email address, by the way?')],
  minutes:['Twelve aircraft; first galley needed in September.','Main needs: more storage and quieter doors.','The next step is a first sketch, then a call to discuss it.','Laura will send a first sketch within two weeks.'],
  endings:['Priya writes to Mark: “Laura really listens. We’d like to work with her.”','Priya is interested. She asks for a second call before she decides.','Priya says: “We’ll think about it.” Ask more questions next time!']},

 {id:'trolley', icon:'🧰', title:'The trolley doesn’t fit!', level:'B1', place:'room', start:[14,0], len:30, with:['T','J','M'],
  hook:'The prototype is ready. The customer comes on Friday. The trolley is stuck.',
  situation:'You are in the workshop with Tom and Julien. The trolley doesn’t go into the new cabinet. Nobody knows why yet. Find the facts, compare two solutions and make a plan before Friday.',
  mission:'Keep everyone calm, find the cause, choose a solution and share out the work.',
  facts:['The drawing says 310 mm. The real opening is 306 mm.','Solution 1: machine the divider — one day, cheap.','Solution 2: make a new divider — five days, perfect finish.','The customer visits on Friday. Today is Tuesday.'],
  words:[['stuck','coincé(e)'],['too narrow / too wide','trop étroit / trop large'],['a gap','un espace / un jeu'],['to measure','mesurer'],['to machine a part','usiner une pièce'],['a mistake','une erreur']],
  scenes:[
   sc('open','T','Laura, we have a big problem. The trolley doesn’t fit!','Laura, gros problème. Le chariot ne rentre pas !','Stay calm. Say you’ll look at it together.',['OK, let’s…','step by step'],
     ['OK, let’s look at it together, step by step. Can you show me where it gets stuck?','D’accord, regardons ensemble, étape par étape. Peux-tu me montrer où ça coince ?','Sure. Look, here, on the left side.'],
     ['Oh no, that’s terrible! The customer is coming on Friday!','True, but it adds stress. As the leader of the moment, bring calm first.','I know! What are we going to do?!','T'],
     ['It’s not possible, my drawing is correct.','Maybe it is — but check the facts before you defend your work.','Well, come and look!','T'],'It’s completely stuck!'),
   sc('open','J','Do we know what happened?','Est-ce qu’on sait ce qui s’est passé ?','Say you don’t know yet, and give the first action.',['Not yet.','Let’s start by…'],
     ['Not yet. Let’s start by measuring the opening. Tom, could you do that, please?','Pas encore. Commençons par mesurer l’ouverture. Tom, peux-tu le faire ?','Good idea. Facts first.'],
     ['Not yet.','Good start, but what do we do now? Add the first action.','So… who checks?','C'],
     ['I think Tom did a mistake.','“make a mistake”, not “do” — and don’t blame anyone before you have the facts.','Hey! Wait a minute…','T'],'Is it the drawing or the part?'),
   sc('talk','T','OK, I’ve measured it. The opening is three hundred and six millimetres.','Voilà, j’ai mesuré. L’ouverture fait 306 millimètres.','Compare with the drawing and say the difference.',['The drawing says…','so it’s … too narrow'],
     ['The drawing says three hundred and ten, so the opening is four millimetres too narrow.','Le plan indique 310, donc l’ouverture est trop étroite de quatre millimètres.','Four millimetres… the divider must be in the wrong place.'],
     ['Ah, so it’s wrong.','How wrong? Give the numbers: expected, real, difference.','Yes, but by how much?','C'],
     ['It’s four millimetres too much narrow.','“too narrow” — never “too much narrow”.','Four millimetres too… narrow? Right.','C'],'How can we be sure about the drawing?'),
   sc('talk','T','We can machine the divider, or we can make a new one.','On peut usiner la cloison ou en fabriquer une nouvelle.','Ask about the time AND the risk for each solution.',['How long would … take?','What’s the risk?'],
     ['How long would each solution take, and what’s the risk?','Combien de temps prendrait chaque solution, et quel est le risque ?','One day to machine it, five days for a new one. The small risk is the finish.'],
     ['Which one is faster?','Useful, but speed isn’t everything. Ask about the risk too.','Machining. But it’s not perfect…','C'],
     ['How long time does it take for make a new?','“How long does it take to make a new one?” → no “time”, to + verb, “one”.','Sorry, to make what?','C'],'It’s your design. You choose!'),
   sc('talk','J','So, what do you recommend?','Alors, que recommandes-tu ?','Give a clear recommendation and one reason.',['I’d recommend…','because…'],
     ['I’d recommend machining the divider now, because the customer is coming on Friday. Then we can make a new one next week.','Je recommanderais d’usiner la cloison maintenant, car le client vient vendredi. Puis on en fera une neuve la semaine prochaine.','That makes sense. I agree.'],
     ['Both solutions are good.','They are, but the team needs a decision. Choose one and say why.','Yes, but we need one for Friday.','M'],
     ['I recommend to machine the divider.','recommend + -ing: “I recommend machining the divider.” And add your reason!','Machining it? Why?','C'],'Is it strong enough if we machine it?'),
   sc('surprise','M','I’ve just heard the news. Should we cancel the customer’s visit?','Je viens d’apprendre la nouvelle. Faut-il annuler la visite du client ?','Reassure your manager with facts and a plan.',['There’s no need to cancel.','We’ve found…'],
     ['There’s no need to cancel. We’ve found the problem, and it’ll be fixed by Thursday.','Pas besoin d’annuler. Nous avons trouvé le problème et ce sera réparé d’ici jeudi.','Great work. Keep me posted.'],
     ['No, don’t worry.','Reassuring, but your manager needs facts: cause, solution, date.','I am worried. What’s the plan?','T'],
     ['Yes, maybe, I don’t know, it’s complicate.','Don’t pass on the stress. (And it’s “complicated”.) You have a plan: say it!','OK, I’ll call the customer now…','T'],'Are you one hundred percent sure?'),
   sc('surprise','T','Bad news. The machine is broken. It won’t be repaired before Thursday.','Mauvaise nouvelle. La machine est en panne. Pas réparée avant jeudi.','Find another way with the team. Ask an open question.',['What other options do we have?','Could we…?'],
     ['OK. What other options do we have? Could another workshop machine it for us tomorrow?','D’accord. Quelles autres options avons-nous ? Un autre atelier pourrait-il l’usiner demain ?','Actually, yes. I know someone in Nantes.'],
     ['So we wait until Thursday.','Risky: the visit is on Friday. Look for a plan B with the team.','That only leaves us one day…','M'],
     ['Why you didn’t say it before?','Blame doesn’t help. And the question is “Why didn’t you…?”','Because it broke five minutes ago!','T'],'The other workshop is expensive.'),
   sc('close','J','OK, who does what?','Bon, qui fait quoi ?','Share out the work: names + tasks + times.',['Tom, could you…?','I’ll…'],
     ['Tom, could you organise the machining for tomorrow? Julien, please check the strength. I’ll correct the drawing today.','Tom, peux-tu organiser l’usinage pour demain ? Julien, vérifie la résistance. Moi, je corrige le plan aujourd’hui.','Clear. I’ll do it this afternoon.'],
     ['Tom does the divider and Julien checks.','Good names, but when? And what about you?','OK. Before when?','C'],
     ['Everybody knows what he has to do, I think.','Never assume! Say each name, each task and each date.','Um… not really, no.','C'],'I’m very busy this afternoon.'),
   sc('close','T','Shall we meet again before Friday?','On se revoit avant vendredi ?','Fix a short check meeting: day, time, place.',['Let’s meet on…','…to test the trolley'],
     ['Yes, let’s meet on Thursday at ten, here in the workshop, to test the trolley.','Oui, retrouvons-nous jeudi à dix heures, ici à l’atelier, pour tester le chariot.','Thursday at ten. I’ll be here. Thanks, Laura!'],
     ['Yes, good idea. Thursday maybe?','Good day! Now fix it: time, place and reason.','What time?','C'],
     ['Yes, we see us on Thursday.','“We see us” ✕ → “Let’s meet” / “See you on Thursday.”','We… yes. At what time?','C'],'I prefer Wednesday evening.')],
  minutes:['The opening is 4 mm too narrow (306 mm instead of 310 mm).','The divider will be machined tomorrow; a new one will be made next week.','Julien will check the strength. Laura will correct the drawing today.','Trolley test: Thursday at 10 a.m. in the workshop.'],
  endings:['On Thursday, the trolley goes in with a perfect click. The team applauds.','The trolley fits on Friday morning, one hour before the customer arrives. Phew!','The team is still arguing on Wednesday. Give clearer actions next time.']},

 {id:'price', icon:'💶', title:'The supplier raises his prices', level:'B1', place:'call', start:[17,0], len:30, with:['D','M'],
  hook:'+12 % from April. Negotiate — and stay friends.',
  situation:'David announces higher prices for the composite panels. You need his panels, and you like working with him. Ask why, explain your limit, and trade something for a better price.',
  mission:'Understand the reason, refuse politely, offer a trade (“If you…, we…”) and confirm the agreement.',
  facts:['David asks for +12 % from 1 April.','Your maximum is +5 %.','You buy 40 shipsets a year.','You can offer a two-year contract.'],
  words:[['a price increase','une hausse de prix'],['to afford','pouvoir se permettre'],['a discount','une remise'],['a two-year contract','un contrat de deux ans'],['raw materials','les matières premières'],['a deal','un accord']],
  scenes:[
   sc('open','D','Hi, Laura. It’s good to see you again. How are things in France?','Bonjour Laura. Content de vous revoir. Comment ça va en France ?','Make some small talk and thank him for joining.',['Things are going well.','Thanks for making time.'],
     ['Things are going well, thanks. And thank you for making time so early in the morning!','Ça va bien, merci. Et merci de vous être libéré si tôt le matin !','No problem. The coffee is already hot!'],
     ['Fine. So, about your prices…','A bit fast! With a partner, thirty seconds of small talk helps the negotiation.','Oh. Straight to business…','T'],
     ['It goes well, and you, how do you go?','“Things are going well. How are you?” — people don’t “go” well.','Er… I’m good, thanks.','C'],'And how’s the weather?'),
   sc('open','M','Laura, could you explain why we’re here today?','Laura, peux-tu expliquer pourquoi nous sommes là ?','State the purpose in a neutral, positive way.',['The purpose of today’s call is…','find a solution'],
     ['Of course. The purpose of today’s call is to discuss the new panel prices and find a solution that works for both of us.','Bien sûr. L’objectif est de parler des nouveaux prix et de trouver une solution qui convienne à tous les deux.','Sounds good to me.'],
     ['We’re here for the prices.','Clear, but cold. Add a positive goal: “find a solution that works for both of us”.','OK.','T'],
     ['We are here because your prices are too expensive.','Prices are “too high”; products are “expensive”. And it’s an attack before the discussion!','That’s a strong start…','T'],'Is it only about the price?'),
   sc('talk','D','As you know, our prices will go up by twelve percent in April.','Comme vous le savez, nos prix augmenteront de douze pour cent en avril.','Don’t say yes or no yet. Ask for the reason.',['Can I ask…?','Could you explain…?'],
     ['Thank you for telling us early. Can I ask what the reason is?','Merci de nous prévenir tôt. Puis-je vous demander quelle est la raison ?','Sure. Raw materials are much more expensive this year.'],
     ['Twelve percent? Why?','Natural with a friend, but a bit sharp here. Soften it: “Can I ask…?”','Well… raw materials.','T'],
     ['OK, we don’t have the choice.','Never accept the first number! (And it’s “We have no choice.”)','Great, I’ll send the new contract!','M'],'I sent you an email about it last week.'),
   sc('talk','D','I know it’s a big change, but the market is very difficult.','Je sais que c’est un grand changement, mais le marché est très difficile.','Show you understand, then explain your limit.',['I understand, but…','We can’t afford…'],
     ['I understand, but we can’t afford twelve percent. Our budget allows five percent at most.','Je comprends, mais nous ne pouvons pas nous permettre douze pour cent. Notre budget permet cinq pour cent au maximum.','Five percent… that’s low. But let’s talk.'],
     ['I understand. It’s difficult for us too.','Good empathy! Now give your limit with a number.','So you accept?','C'],
     ['It’s too much, we will find another supplier.','A threat too early can break the relationship. Explain your limit first.','Well, if you prefer…','T'],'Twelve is already a good price.'),
   sc('talk','D','What can you offer in return?','Que pouvez-vous offrir en échange ?','Make a conditional offer: If you…, we…',['If you…, we can…','Would that work for you?'],
     ['If you keep the increase at five percent, we can sign a two-year contract. Would that work for you?','Si vous limitez la hausse à cinq pour cent, nous pouvons signer un contrat de deux ans. Cela vous conviendrait ?','Two years? Now that’s interesting.'],
     ['We can sign a two-year contract.','A good offer — but you gave it for free! Link it: “If you…, we can…”','Great! And the price is twelve percent, right?','M'],
     ['If you will keep five percent, we will sign two years contract.','No “will” after if: “If you keep…”. And “a two-year contract” (no s).','Sorry, could you say that again?','C'],'Two years isn’t enough for me.'),
   sc('surprise','D','How about eight percent? That’s my final offer.','Que diriez-vous de huit pour cent ? C’est ma dernière offre.','Don’t say yes immediately. Find a middle way.',['We’re getting closer.','What if we…?'],
     ['We’re getting closer. What if we started with five percent this year, and three percent next year?','On se rapproche. Et si on commençait par cinq pour cent cette année, puis trois l’année prochaine ?','Hmm… that’s creative. Yes, I could do that.'],
     ['OK, eight percent.','Your limit is five! Take time: “Can I come back to you on that?”','Excellent, deal!','M'],
     ['No. Five or nothing.','Too hard: it ends the discussion. Try “What if we…?”','Then I’m afraid it’s nothing.','T'],'My boss won’t accept less than eight.'),
   sc('surprise','M','Laura, sorry, I have to leave the call. Can you finish without me?','Laura, désolé, je dois quitter l’appel. Tu peux terminer sans moi ?','Accept with confidence and bring the talk back to David.',['No problem, Mark.','So, David, where were we?'],
     ['No problem, Mark. I’ll send you a summary. So, David, where were we?','Pas de problème, Mark. Je t’enverrai un résumé. Alors David, où en étions-nous ?','We were talking about five percent!'],
     ['Yes, OK. Bye, Mark.','Fine! Then take the lead again: “So, David, where were we?”','So… what now?','C'],
     ['Oh no, I can’t negotiate alone!','Keep that for a private message. In front of a supplier, stay confident.','Interesting…','T'],'Shall we wait for Mark to come back?'),
   sc('close','D','OK, Laura, I think we have a deal.','Bon, Laura, je crois que nous avons un accord.','Repeat the agreement point by point.',['Just to confirm,…','Is that correct?'],
     ['Great! Just to confirm: five percent from the first of April, and a two-year contract. Is that correct?','Parfait ! Pour confirmer : cinq pour cent à partir du premier avril et un contrat de deux ans. C’est bien ça ?','That’s correct.'],
     ['Great, thank you, David!','Say the numbers out loud before you celebrate. It avoids surprises.','You’re welcome. … We said eight, didn’t we?','C'],
     ['Super, we are agree.','✕ “We are agree” → ✓ “We agree.” And confirm the numbers.','We… agree? Yes!','C'],'Remind me, is that for forty shipsets?'),
   sc('close','D','Will you send me something in writing?','M’enverrez-vous quelque chose par écrit ?','Promise a written summary and end on the relationship.',['I’ll email you…','It’s a pleasure working with you.'],
     ['Yes, I’ll email you a summary tomorrow morning. It’s always a pleasure working with you, David.','Oui, je vous envoie un résumé par e-mail demain matin. C’est toujours un plaisir de travailler avec vous, David.','Likewise, Laura. Have a good evening!'],
     ['Yes, tomorrow.','OK, but finish on the relationship: you will work together for two years!','Fine. Bye.','T'],
     ['Yes, I will send you an email resuming our discussion.','“resume” = reprendre ! To summarise: “an email summarising our discussion”.','Resuming? Is it not finished?','C'],'Can I have it today?')],
  minutes:['The panel price will go up by 5 % from 1 April (instead of 12 %).','Laura’s company will sign a two-year contract.','Laura will email a written summary to David tomorrow morning.'],
  endings:['Five percent, two years, and David is still smiling. Mark wants you in every negotiation!','You have an agreement. It’s not perfect, but the relationship is good.','David keeps his price. Next time, link your offer: “If you…, we can…”.']},
 {id:'visit', icon:'🏭', title:'The customer visits the workshop', level:'A2+ / B1', place:'room', start:[10,0], len:154, dur:'a morning', with:['S','T'],
  hook:'No screen today. Welcome Sarah, show her around, explain what she sees.',
  situation:'Sarah has come from London to see the first G2 cabinet. You meet her at reception, take her to the workshop, show the cabinet and answer her questions. Tom is there too.',
  mission:'Welcome your visitor, give directions and safety rules, present the cabinet, handle the unexpected.',
  facts:['Visitors must wear safety glasses and shoes.','Photos are not allowed in the workshop.','The G2 cabinet is 2.4 kilos lighter than the old one.','Lunch is booked at 12:30.'],
  words:[['a visitor’s badge','un badge visiteur'],['safety glasses','des lunettes de sécurité'],['Follow me.','Suivez-moi.'],['Mind the step!','Attention à la marche !'],['to show someone around','faire visiter'],['a fire drill','un exercice d’évacuation']],
  scenes:[
   sc('open','S','Laura! We finally meet in person!','Laura ! On se rencontre enfin en vrai !','Welcome her warmly and ask about the journey.',['It’s lovely to meet you in person.','How was your journey?'],
     ['Welcome, Sarah! It’s lovely to meet you in person. How was your journey?','Bienvenue, Sarah ! Ravie de vous rencontrer en personne. Avez-vous fait bon voyage ?','Very smooth, thank you. The train was on time!'],
     ['Hello, Sarah. How are you?','Polite! But for a first visit, ask about the journey too.','I’m fine, thanks.','T'],
     ['Welcome in France! Did you make a good travel?','Welcome TO France. “Did you have a good trip?” / “How was your journey?”','I… had a good trip, yes!','C'],'My train was two hours late…'),
   sc('open','S','Where shall I put my coat and my suitcase?','Où puis-je mettre mon manteau et ma valise ?','Help her, and offer a drink.',['You can leave them…','Would you like…?'],
     ['You can leave them in my office. Would you like a coffee before we start?','Vous pouvez les laisser dans mon bureau. Voulez-vous un café avant de commencer ?','Oh yes, please. White, no sugar.'],
     ['There, on the chair.','Practical, but a little cold. Add an offer: “Would you like a coffee?”','Oh, OK.','T'],
     ['You can let them in my office. Do you want drink something?','leave (laisser quelque part) ≠ let (permettre). “Would you like something to drink?”','Let them…? Oh, leave them. Thanks!','C'],'Actually, could I have some tea?'),
   sc('talk','T','Morning! Before you come in, there are some safety rules.','Bonjour ! Avant d’entrer, il y a des règles de sécurité.','Explain the safety rules politely to Sarah.',['You need to wear…','Please…'],
     ['Yes. Sarah, you need to wear safety glasses in the workshop. Here’s a pair for you. And please stay behind the yellow line.','Oui. Sarah, il faut porter des lunettes de sécurité dans l’atelier. En voici pour vous. Et restez derrière la ligne jaune.','Of course. How do I look?'],
     ['Glasses, please.','Too short for a visitor. Explain: “You need to wear…”','Sorry? I can see very well!','C'],
     ['Sarah, you have to wear a safety glasses.','glasses = plural: “safety glasses” or “a pair of safety glasses”.','A glass? Oh, glasses!','C'],'Do I need special shoes too?'),
   sc('talk','S','So this is the famous G2! What’s new?','Voilà donc le fameux G2 ! Quoi de neuf ?','Present the main benefit first, with a number.',['The main difference is…','…lighter than the old one'],
     ['The main difference is the weight: it’s two point four kilos lighter than the old one. Would you like to open the door?','La principale différence, c’est le poids : 2,4 kilos de moins que l’ancien. Voulez-vous ouvrir la porte ?','Oh, it’s so light! And so quiet!'],
     ['We changed the shelf, the divider, the hinge, the latch and the panels.','It’s a list. Start with the benefit for her: the weight.','That’s a lot. And what does it change for us?','C'],
     ['It’s more light than the old one of 2.4 kilos.','“It’s 2.4 kilos lighter than the old one.” → light → lighter.','More light? Is there a lamp?','C'],'Can I try the trolley?'),
   sc('talk','S','How is it made? I’d love to understand.','Comment est-ce fabriqué ? J’aimerais comprendre.','Explain three steps with First / Then / Finally + the passive.',['First, the panels are cut.','Then… Finally…'],
     ['First, the panels are cut. Then, they’re glued together. Finally, the doors are fitted and tested.','D’abord, les panneaux sont découpés. Puis ils sont collés. Enfin, les portes sont montées et testées.','Fascinating. I never imagined that.'],
     ['Tom can explain that.','OK to pass the floor, but you know the answer! Give three simple steps first.','Oh, I thought you were the expert!','T'],
     ['First they cut, after they glue, at the final they put the doors.','After that, … Finally, … And use the passive: “the doors are fitted”.','They glue… the doors?','C'],'How long does all that take?'),
   sc('surprise','S','This is beautiful. I’ll just take a few photos for my team.','C’est magnifique. Je vais prendre quelques photos pour mon équipe.','Say no politely, and offer another solution.',['I’m sorry, but…','I can send you…'],
     ['I’m sorry, but photos aren’t allowed in the workshop. I can send you some official pictures today, if you like.','Je suis désolée, mais les photos sont interdites dans l’atelier. Je peux vous envoyer des photos officielles aujourd’hui.','Oh, of course! That would be perfect.'],
     ['I’m sorry, photos aren’t allowed here.','Polite and clear. Make it better: offer a solution.','Oh. That’s a pity.','T'],
     ['No! It’s forbidden!','Too strong for a guest. “I’m sorry, but photos aren’t allowed here.”','Oh! I’m… I’m sorry.','T'],'Not even one? It’s only for my boss.'),
   sc('surprise','T','Don’t panic! That noise is the fire alarm.','Pas de panique ! Ce bruit, c’est l’alarme incendie.','Reassure Sarah and guide her outside.',['Don’t worry, it’s a drill.','Please follow me.'],
     ['Don’t worry, Sarah, it’s just a drill. Please follow me. We need to go outside for a few minutes.','Ne vous inquiétez pas, Sarah, c’est juste un exercice. Suivez-moi. Nous devons sortir quelques minutes.','Well, this visit is full of surprises!'],
     ['We have to go out now.','Right action, but she may be worried. Explain: “It’s just a drill.”','Is it a real fire?!','T'],
     ['It’s an exercise. Go out, quickly!','An “exercise” is for school or sport. Here: “a fire drill”. And say “Please follow me.”','An exercise? Like sport?','C'],'Can I go back and get my bag?'),
   sc('close','S','I’m very impressed. Is there anything left to decide?','Je suis très impressionnée. Reste-t-il quelque chose à décider ?','Ask for one decision and give a date.',['We just need…','by Friday'],
     ['Yes, one thing: we just need your choice of colour for the doors by Friday.','Oui, une chose : il nous faut juste votre choix de couleur pour les portes d’ici vendredi.','Easy. You’ll have it on Thursday.'],
     ['Yes, the colour.','Add when you need it: “by Friday”.','OK, I’ll think about it… one day!','C'],
     ['Yes, you must decide the colour until Friday.','deadline = “by Friday”. And “Could you…?” is softer than “you must”.','Until Friday? I have to decide all week?','C'],'Which colour would you choose?'),
   sc('close','S','Goodness, it’s already twelve fifteen!','Mon Dieu, il est déjà midi et quart !','Invite her to lunch and tell her the plan.',['Are you hungry?','I’ve booked a table…'],
     ['Are you hungry? I’ve booked a table for half past twelve. It’s a five-minute walk.','Avez-vous faim ? J’ai réservé une table pour midi et demi. C’est à cinq minutes à pied.','What a lovely idea. Thank you, Laura!'],
     ['Yes. We can go to lunch.','Nice! Make it warmer: “I’ve booked a table for half past twelve.”','Great. Is it far?','T'],
     ['Do you have hungry? We go to eat.','In English you ARE hungry: “Are you hungry?” + “Shall we go for lunch?”','Do I have… Oh! Yes, I’m hungry!','C'],'I should tell you, I don’t eat meat.')],
  minutes:['Sarah has seen the first G2 cabinet: it is lighter and quieter.','Safety rules explained: glasses on, stay behind the yellow line.','Sarah will confirm the colour of the doors by Friday.'],
  endings:['At lunch, Sarah says: “I’ve visited ten suppliers this year. This was the best welcome.”','Sarah had a good visit. She has two small questions, and she’ll email you.','Sarah leaves a little confused. Next time, explain why and offer solutions.']},

 {id:'audit', icon:'🔎', title:'The quality audit', level:'B1', place:'call', start:[11,0], len:45, with:['H','A'],
  hook:'Every answer counts. Be precise, be honest — and don’t guess.',
  situation:'Helen is an external auditor. She checks how your team manages drawings and changes. Anna from quality is with you. Answer exactly what Helen asks. If you don’t know, say so and find out.',
  mission:'Answer with facts, show where the documents are, admit a gap honestly and propose a corrective action.',
  facts:['Drawing D-214, Rev C, was approved by Julien on 4 January.','Every change is recorded in the project system.','The test report is number TR-08.','One signature is missing on an inspection sheet.'],
  words:[['an audit','un audit'],['to approve','approuver / valider'],['a record','un enregistrement / une trace'],['a signature','une signature'],['evidence','une preuve / des preuves'],['a corrective action','une action corrective']],
  scenes:[
   sc('open','H','Good morning. I’m Helen Price. I’ll be your auditor today.','Bonjour. Je suis Helen Price. Je serai votre auditrice aujourd’hui.','Welcome her and say your name and role.',['Good morning, Helen.','I’m responsible for…'],
     ['Good morning, Helen, and welcome. I’m Laura Schmitt. I’m responsible for the cabinet drawings.','Bonjour Helen, et bienvenue. Je suis Laura Schmitt, responsable des plans des meubles.','Thank you, Laura. Pleased to meet you.'],
     ['Hi Helen! I’m Laura. Nice to meet you!','Friendly, but she needs your role for her report.','Hello. And what is your role, please?','C'],
     ['Good morning. I’m Laura, responsible of the drawings.','responsible FOR something — never “responsible of”.','Responsible for the drawings. Noted.','C'],'How do you spell your surname?'),
   sc('open','H','I’ll ask some questions and look at some documents. Do you have any questions first?','Je poserai des questions et regarderai des documents. Avez-vous d’abord des questions ?','Ask one practical question.',['How long will it take?','Which … would you like to see?'],
     ['Yes, just one. Which documents would you like to see?','Oui, une seule. Quels documents souhaitez-vous voir ?','A drawing, its changes and the test report, please.'],
     ['No, it’s OK.','Possible — but a practical question shows that you’re organised.','Very well.','C'],
     ['Yes. What you want to see?','Question = auxiliary! “What would you like to see?”','I beg your pardon?','T'],'It will take about forty-five minutes. Is that all right?'),
   sc('talk','H','Who approved drawing D two one four?','Qui a validé le plan D-214 ?','Answer precisely: who + when.',['It was approved by…','on the fourth of January'],
     ['It was approved by Julien Morel, our stress engineer, on the fourth of January.','Il a été validé par Julien Morel, notre ingénieur calcul, le quatre janvier.','Thank you. Very precise.'],
     ['Julien.','Right person, but an auditor needs the full name, the role and the date.','Julien… who? And when?','C'],
     ['It is approved by Julien at the 4 January.','Past → “It WAS approved”. Date → “ON the fourth of January”.','Is it approved now, or was it approved then?','C'],'Can anyone else approve a drawing?'),
   sc('talk','H','What happens when you change a drawing?','Que se passe-t-il quand vous modifiez un plan ?','Describe your process in three short steps.',['First, I record…','Then… Finally…'],
     ['First, I record the change in the project system. Then Julien checks it. Finally, Anna approves the new revision.','D’abord, j’enregistre la modification dans le système. Puis Julien la vérifie. Enfin, Anna valide la nouvelle révision.','Good. That’s a clear process.'],
     ['We record everything in the system.','True, but describe the steps: who does what, in which order?','Everything? Could you be more specific?','C'],
     ['Normally, we try to write it somewhere.','“Normally” and “try” worry an auditor. Use the present simple for facts.','Somewhere…? I’ll make a note of that.','T'],'And if it’s a very small change?'),
   sc('talk','H','How many changes were there between Rev B and Rev C?','Combien de modifications y a-t-il eu entre la Rev B et la Rev C ?','You’re not sure. Don’t guess: check.',['Let me check…','I don’t want to guess.'],
     ['Let me check that in the system, because I don’t want to guess. One moment, please.','Laissez-moi vérifier dans le système, car je ne veux pas deviner. Un instant, s’il vous plaît.','Take your time. I appreciate that.'],
     ['Around four or five, I think.','Never guess in an audit. Say “Let me check”.','Four or five?','C'],
     ['I don’t know this information.','Add an action: “I’m not sure, but I can check.”','And who does know?','T'],'You can tell me later if you prefer.'),
   sc('surprise','H','There’s no signature on this inspection sheet. Can you explain that?','Il n’y a pas de signature sur cette fiche de contrôle. Pouvez-vous l’expliquer ?','Be honest. Admit it and propose a corrective action.',['You’re right, it’s missing.','We’ll…'],
     ['You’re right, the signature is missing. We’ll find out why, and we’ll send you a corrective action by Friday.','Vous avez raison, la signature manque. Nous allons chercher pourquoi et vous envoyer une action corrective d’ici vendredi.','Thank you for your honesty. That’s acceptable.'],
     ['Oh, it’s surely just a small mistake.','Maybe, but don’t minimise it. Say what you will do.','Small mistakes matter in aviation.','T'],
     ['No problem, I can sign it now with the old date.','Never! A false date on a record is a serious problem. Be honest and correct it properly.','I’m afraid that would be a much bigger problem.','T'],'Has this happened before?'),
   sc('surprise','A','Sorry, Laura, I have no access to the test report. The system is down.','Désolée Laura, je n’ai pas accès au rapport d’essais. Le système est en panne.','Explain to Helen and suggest continuing.',['I’m afraid the system is down.','Could we…in the meantime?'],
     ['Helen, I’m afraid our system is down. Could we look at the drawing in the meantime? I’ll send you the report this afternoon.','Helen, notre système est en panne. Pourrions-nous regarder le plan en attendant ? Je vous envoie le rapport cet après-midi.','Of course. These things happen.'],
     ['Please wait, we have a problem.','She will wait… for what? Explain, and offer something to do in the meantime.','How long, do you think?','M'],
     ['The system doesn’t walk. It’s always the same!','A system “works” (it doesn’t walk!) — and don’t complain in front of an auditor.','Always? Really?','T'],'How long has it been down?'),
   sc('close','H','I’ve finished. I have one finding: one inspection sheet has no signature.','J’ai terminé. J’ai un constat : une fiche de contrôle n’est pas signée.','Accept it, repeat the action and the deadline.',['Understood.','We’ll send you…by…'],
     ['Understood. We’ll send you the corrective action by Friday. Is there anything else you need?','Compris. Nous vous enverrons l’action corrective d’ici vendredi. Avez-vous besoin d’autre chose ?','No, that’s everything.'],
     ['OK.','A professional “OK” comes with the action and the date.','And when will it be corrected?','C'],
     ['Only one? Then it’s good, we have won!','Be happy later! Accept the finding seriously.','An audit is not a game, Laura.','T'],'Who will be responsible for this action?'),
   sc('close','H','Overall, I’m very satisfied. Thank you both.','Dans l’ensemble, je suis très satisfaite. Merci à toutes les deux.','Thank her and ask when you’ll get the report.',['Thank you for your feedback.','When can we expect…?'],
     ['Thank you for your feedback, Helen. When can we expect the report?','Merci pour votre retour, Helen. Quand pouvons-nous attendre le rapport ?','Within ten working days.'],
     ['Thank you. Goodbye, Helen.','Nice. Ask about the next step too: when will the report arrive?','Goodbye.','C'],
     ['Thank you. We attend your report.','attendre = wait for / expect. “attend” = assister à (a meeting).','You attend my… report?','C'],'Would you like to add anything?')],
  minutes:['Drawing D-214 Rev C: approval checked and correct.','Finding: one missing signature on an inspection sheet.','Corrective action to be sent by Friday.','Audit report expected within ten working days.'],
  endings:['Helen’s report says: “The team is precise, open and well organised.”','You passed the audit. Helen has a few extra questions by email.','Helen would like a second session. Precise facts will help next time.']},

 {id:'complaint', icon:'🌩', title:'The unhappy customer', level:'B1 / B1+', place:'call', start:[16,0], len:30, with:['S','T'],
  hook:'Late, scratched, and she’s not happy. Can you win her back?',
  situation:'The last delivery arrived three days late, and two of the twelve doors are scratched. Sarah is upset. Listen first, apologise once, find the facts and offer a solution you can really deliver.',
  mission:'Calm the situation, take responsibility, give a realistic solution and rebuild trust.',
  facts:['Two doors out of twelve are scratched.','New doors can leave on Thursday and arrive on Monday.','The cause: the packaging was too thin.','You cannot give a discount without Mark’s approval.'],
  words:[['a complaint','une réclamation'],['scratched','rayé(e)'],['upset','contrarié(e)'],['to apologise for','s’excuser de'],['packaging','l’emballage'],['to replace','remplacer']],
  scenes:[
   sc('open','S','Laura, I’ll be direct. I’m very disappointed.','Laura, je serai directe. Je suis très déçue.','Show empathy and let her explain.',['I’m sorry to hear that.','Could you tell me…?'],
     ['I’m really sorry to hear that, Sarah. Could you tell me exactly what happened?','Je suis vraiment désolée de l’apprendre, Sarah. Pouvez-vous me dire exactement ce qui s’est passé ?','Thank you. Well, where do I start…'],
     ['I know. The delivery was late.','You know, but she needs to tell her story first. Ask and listen.','Late? That’s not the only problem!','T'],
     ['Calm down, Sarah, please.','Never say “calm down” to an angry person! Say “I’m sorry to hear that.”','I AM calm!','T'],'This is the second time!'),
   sc('open','S','The delivery was three days late, and two doors are scratched!','La livraison avait trois jours de retard et deux portes sont rayées !','Rephrase both problems and apologise once, clearly.',['So, …and…','I apologise for that.'],
     ['So, the delivery was late, and two doors are scratched. I do apologise for that. It’s not acceptable.','Donc la livraison était en retard et deux portes sont rayées. Je vous présente mes excuses. Ce n’est pas acceptable.','Thank you for saying that.'],
     ['Sorry, sorry, I’m so sorry, really sorry!','One clear apology is stronger than five small ones. Rephrase, then act.','Yes, OK… but what are you going to do?','M'],
     ['I excuse me for the late.','✕ “I excuse me” → ✓ “I apologise for the delay.”','You… excuse yourself?','C'],'My installation team waited for three days!'),
   sc('talk','S','So what are you going to do about the doors?','Alors, qu’allez-vous faire pour les portes ?','Give a concrete solution with dates.',['We’ll replace…','They’ll leave on… and arrive on…'],
     ['We’ll replace both doors. They’ll leave on Thursday and arrive at your workshop on Monday morning.','Nous remplacerons les deux portes. Elles partiront jeudi et arriveront à votre atelier lundi matin.','Monday… OK. That works.'],
     ['We’ll do our best to replace them quickly.','Kind, but an upset customer needs a date, not “our best”.','Quickly? When exactly?','C'],
     ['We will change the doors tomorrow, promise!','Your facts say Thursday! Never promise something you can’t deliver.','Tomorrow? Great, I’ll wait for them.','T'],'Can’t they arrive before the weekend?'),
   sc('talk','S','And how did this happen?','Et comment est-ce arrivé ?','Explain the cause in simple words. Don’t blame anyone.',['The packaging was…','so…'],
     ['The packaging was too thin, so the doors moved during transport. We’ve already changed it.','L’emballage était trop fin, donc les portes ont bougé pendant le transport. Nous l’avons déjà changé.','I see. Good to know.'],
     ['I think there was a problem during transport.','Vague. You know the cause: say it, and say what you changed.','What kind of problem?','C'],
     ['It’s the fault of the driver.','The customer bought from you, not from the driver. Take responsibility.','That’s not my problem, Laura.','T'],'Are you sure it won’t happen again?'),
   sc('talk','T','Sarah, it’s Tom, from production. We check every door before it leaves.','Sarah, c’est Tom, de la production. Nous contrôlons chaque porte avant le départ.','Tom sounds defensive. Bring the talk back to a solution.',['Thanks, Tom.','What we can do is…'],
     ['Thanks, Tom. What we can do is send Sarah photos of each door before it leaves. Would that help, Sarah?','Merci, Tom. Ce que nous pouvons faire, c’est envoyer à Sarah des photos de chaque porte avant le départ. Cela vous aiderait, Sarah ?','Yes, that would help a lot.'],
     ['Yes, Tom is right, we check everything.','Now you both defend yourselves. Sarah wants a solution.','Then why are my doors scratched?','T'],
     ['Tom, it’s not the moment.','Don’t correct a colleague in front of a customer. Thank him and redirect.','…OK. I’ll say nothing.','T'],'So where did the scratches come from?'),
   sc('surprise','S','I think we deserve a discount.','Je pense que nous méritons une remise.','You can’t decide alone. Say so positively.',['I understand.','Let me discuss it with…'],
     ['I understand. I can’t decide that alone, but let me discuss it with Mark and come back to you tomorrow.','Je comprends. Je ne peux pas décider seule, mais laissez-moi en parler avec Mark et revenir vers vous demain.','That’s fair. Thank you.'],
     ['I’m not the right person for that.','Honest, but don’t leave her alone with the problem. Say what YOU will do.','So who do I have to call now?','T'],
     ['OK, we can make you twenty percent.','You don’t have the approval! (And we “give” a discount.)','Twenty percent? Wonderful!','M'],'Ten percent. I think that’s reasonable.'),
   sc('surprise','S','Honestly, I’m thinking about changing supplier.','Honnêtement, je pense changer de fournisseur.','Take it seriously. Ask what she needs to trust you again.',['I understand how you feel.','What would you need…?'],
     ['I understand how you feel, and we really want to keep working with you. What would you need to trust us again?','Je comprends ce que vous ressentez, et nous voulons vraiment continuer avec vous. De quoi auriez-vous besoin pour nous refaire confiance ?','Honestly? Regular news. No more surprises.'],
     ['Please don’t do that! We need you!','Sincere, but emotional. Ask a question and look for a solution.','I need a reason to stay, Laura.','C'],
     ['It’s your choice.','It sounds as if you don’t care. Show that the relationship matters.','Fine. I see.','T'],'Another supplier called me this morning.'),
   sc('close','S','All right. So what happens now?','D’accord. Et maintenant ?','Summarise the actions with dates.',['So, to sum up,…','I’ll call you on…'],
     ['So, to sum up: the new doors arrive on Monday, you’ll get photos before they leave, and I’ll call you on Monday afternoon.','En résumé : les nouvelles portes arrivent lundi, vous aurez des photos avant le départ, et je vous appelle lundi après-midi.','Perfect. That’s exactly what I needed.'],
     ['We send the doors and the photos.','Add dates, and your personal follow-up.','And then? Will anybody call me?','C'],
     ['Now it’s OK, the problem is finished.','It’s not finished until the doors arrive. Summarise the next steps.','It’s finished when I have my doors!','T'],'Can you put that in an email?'),
   sc('close','S','Thank you for listening, Laura. I feel better now.','Merci de m’avoir écoutée, Laura. Je me sens mieux.','Thank her for her feedback and finish positively.',['Thank you for your patience.','I’ll keep you posted.'],
     ['Thank you for your patience, Sarah, and for telling us directly. I’ll keep you posted.','Merci de votre patience, Sarah, et de nous l’avoir dit directement. Je vous tiens au courant.','Thank you. Speak on Monday!'],
     ['You’re welcome. Goodbye.','Correct, but thank her for her patience: it rebuilds the relationship.','Goodbye, Laura.','T'],
     ['It’s nothing. I will keep you in touch.','“I’ll keep you posted” or “I’ll keep in touch”. And it wasn’t “nothing” for her!','Keep me… in touch?','C'],'I hope this is the last time.')],
  minutes:['Two scratched doors out of twelve will be replaced.','New doors leave on Thursday and arrive on Monday morning.','The packaging has been changed; photos will be sent before each delivery.','Laura will call Sarah on Monday afternoon.'],
  endings:['Two weeks later, Sarah orders ten more galleys. A well-handled complaint creates trust!','Sarah accepts the solution, but she’ll watch the next delivery closely.','Sarah asks to speak to your manager. Next time: listen, rephrase, then give dates.']},

 {id:'decision', icon:'🗳', title:'Decision day', level:'B1+', place:'room', start:[14,30], len:67, dur:'60 min', with:['S','D','J','A'],
  hook:'Four people, two doors, one hour. You are the chair.',
  situation:'The team must choose the door for the next galley: option A, a fold-down door, or option B, a sliding door. Everyone has an opinion. You chair the meeting and you must leave with a decision before 3:30.',
  mission:'Set the goal, let everyone speak, manage the conflict, reach a decision and confirm the actions.',
  facts:['Option A (fold-down): 8 % cheaper, simple to repair.','Option B (sliding): saves 6 cm of space in the aisle, but is 1.2 kilos heavier.','You need a decision by 3:30 p.m.','The customer has the final word on the budget.'],
  words:[['a fold-down door','une porte abattante'],['a sliding door','une porte coulissante'],['the aisle','l’allée'],['pros and cons','les avantages et inconvénients'],['to reach a decision','parvenir à une décision'],['a vote','un vote']],
  scenes:[
   sc('open','S','Good afternoon, everybody. Laura, over to you.','Bonjour à tous. Laura, à vous.','Open the meeting: welcome + goal + end time.',['Welcome, everyone.','Our goal today is to…'],
     ['Welcome, everyone. Our goal today is to choose a door for the new galley. We need a decision by half past three.','Bienvenue à tous. Notre objectif est de choisir une porte pour le nouveau galley. Il nous faut une décision d’ici quinze heures trente.','Perfect. A clear goal.'],
     ['Welcome, everyone. Today we’ll talk about the doors.','“Talk about” is not a goal. Say what you must decide, and by when.','Talk about them… and then?','C'],
     ['Welcome at all. We must choose a door until 3:30.','“Welcome, everyone” (not “at all”) and “by 3:30” for a deadline.','Welcome… at all?','C'],'Is one hour enough?'),
   sc('open','D','Laura, how do you want to organise the discussion?','Laura, comment voulez-vous organiser la discussion ?','Explain the method: pros, cons, then decision.',['First, we’ll look at…','Then everyone…'],
     ['First, we’ll look at the pros and cons of each option. Then everyone gives an opinion, and finally we decide.','D’abord, nous regarderons les avantages et inconvénients. Puis chacun donne son avis, et enfin nous décidons.','Sounds like a plan.'],
     ['Everyone can speak when they want.','Open, but with four people it quickly becomes noisy. Give a structure.','Great, I’ll start! I have ten points…','M'],
     ['I don’t know, how do you want?','You’re the chair! Propose a method, then ask “Does that work for everyone?”','Er… you’re the chair.','T'],'Can I start? I have a strong opinion!'),
   sc('talk','J','In my opinion, option A is better. It’s simple and it’s cheap.','À mon avis, l’option A est meilleure. Simple et pas chère.','Thank him and invite a different opinion.',['Thanks, Julien.','Does anyone see it differently?'],
     ['Thanks, Julien. That’s a good point about the cost. Does anyone see it differently?','Merci, Julien. Bonne remarque sur le coût. Quelqu’un a-t-il un avis différent ?','You should ask Sarah. I think she prefers B.'],
     ['Thanks, Julien. I agree with you.','As the chair, stay neutral at the beginning. Let the others speak first.','Good. So it’s decided?','T'],
     ['Thanks, Julien. Who is not agree?','✕ “is not agree” → “Who doesn’t agree?” or, softer, “Does anyone see it differently?”','Who… doesn’t agree? Sarah, I think.','C'],'It’s obvious, isn’t it?'),
   sc('talk','S','I prefer option B. Our crew need more space in the aisle.','Je préfère l’option B. Notre équipage a besoin de plus d’espace dans l’allée.','Ask a question to get a fact or a number.',['How much…?','Could you give us…?'],
     ['That’s important. David, how much space does option B save?','C’est important. David, combien d’espace l’option B fait-elle gagner ?','Six centimetres. But it’s one point two kilos heavier.'],
     ['OK. So we have one vote for A and one vote for B.','Too early to count. Get the facts first: how much space? how much weight?','Wait, we haven’t seen the figures.','M'],
     ['But option B is more heavy!','heavy → heavier. And as the chair, ask for facts instead of arguing.','So you don’t like my idea?','T'],'Six centimetres is a lot in a galley!'),
   sc('talk','A','…','(Anna ne dit rien.)','Anna is silent. Bring her in with an open question.',['Anna, we haven’t heard from you yet.','From a … point of view,…'],
     ['Anna, we haven’t heard from you yet. What do you think, from a quality point of view?','Anna, nous ne t’avons pas encore entendue. Qu’en penses-tu, du point de vue qualité ?','Well, both are safe. But A is easier to repair.'],
     ['Anna, are you OK?','Kind, but it doesn’t ask for her opinion. Use her expertise.','Yes, yes, I’m fine, thanks.','C'],
     ['Anna, why do you say nothing?','It sounds like a criticism. Invite her gently.','Oh… sorry.','T'],'I’m not sure I should say it…'),
   sc('surprise','D','No, no, no! Julien, that’s completely wrong!','Non, non, non ! Julien, c’est complètement faux !','Stop the conflict and bring them back to the facts.',['Let’s stay with the facts.','One at a time, please.'],
     ['One at a time, please. Let’s stay with the facts. David, which figure do you disagree with?','Chacun son tour, s’il vous plaît. Restons sur les faits. David, avec quel chiffre n’êtes-vous pas d’accord ?','Sorry. The repair cost. I have a different number.'],
     ['Please, please, don’t fight.','Gentle, but it doesn’t move the meeting forward. Go back to the facts.','We’re not fighting. He’s wrong!','M'],
     ['David, shut up and let Julien speak!','Very rude! Say “David, could you let Julien finish, please?”','Excuse me?!','T'],'He always says the same thing!'),
   sc('surprise','S','My director has just sent me a message. Our budget is three percent lower now.','Mon directeur vient de m’envoyer un message. Notre budget baisse de trois pour cent.','Include the new fact. Ask how it changes things.',['That’s useful to know.','How does that change…?'],
     ['Thank you, that’s useful to know. How does that change your preference, Sarah?','Merci, c’est utile à savoir. En quoi cela change-t-il votre préférence, Sarah ?','Well… option A looks more interesting now.'],
     ['So it’s option A, it’s cheaper.','Maybe — but let the customer say it. Ask her.','Just a moment, I didn’t say that.','T'],
     ['Oh no, it’s a catastrophe!','Stay calm: it’s new information. (In English, “catastrophe” is very dramatic.)','Well, it’s only three percent…','T'],'It’s not official yet.'),
   sc('close','S','It’s three twenty. Where are we?','Il est quinze heures vingt. Où en sommes-nous ?','Summarise both sides and propose a decision.',['So far, …','I suggest we…'],
     ['So, option A is cheaper and easier to repair. Option B saves space, but it’s heavier. I suggest we choose A. Does everyone agree?','L’option A est moins chère et plus facile à réparer. La B gagne de la place, mais elle est plus lourde. Je propose de choisir la A. Tout le monde est d’accord ?','Yes. I can live with option A.'],
     ['We have ten minutes left.','Good timekeeping! Now use them: summarise and propose.','Yes… so?','M'],
     ['I propose that we will see that next week.','You must decide today. “I suggest we choose…” (suggest + we + verb).','Next week? We need a decision today!','M'],'And if somebody doesn’t agree?'),
   sc('close','J','Great, that’s decided. Who does what?','Super, c’est décidé. Qui fait quoi ?','Give the actions and thank everyone.',['David, could you…?','Thank you all…'],
     ['David, could you update the price by Wednesday? I’ll send the drawing on Friday. Thank you all for a great discussion!','David, pourriez-vous mettre à jour le prix d’ici mercredi ? J’envoie le plan vendredi. Merci à tous pour cette belle discussion !','Will do. Great meeting, Laura!'],
     ['I’ll send an email with everything.','Useful — but say the actions now, while everyone is in the room.','OK… do I have something to do?','C'],
     ['Everybody have to do their part.','Everybody HAS to… — and say exactly who does what.','Which part is mine?','C'],'I’m on holiday next week.')],
  minutes:['Decision: option A (fold-down door).','Reasons: 8 % cheaper, easier to repair, lighter than option B.','David will update the price by Wednesday.','Laura will send the drawing on Friday.'],
  endings:['3:29 p.m. Decision made, everybody heard. Sarah whispers: “You should chair all our meetings.”','You have a decision, but David still has some doubts. Call him tomorrow.','3:45 p.m. and still no decision. Give the structure and the goal earlier.']}
];

const RESCUE = {
  '😕 I’m lost':[['Sorry, I’m a bit lost. Could you go back one step?','Pardon, je suis un peu perdue. Pourriez-vous revenir en arrière ?'],['Could you say that in a different way?','Pourriez-vous le dire autrement ?'],['Which page are we on?','À quelle page sommes-nous ?'],['Could you write that in the chat, please?','Pourriez-vous l’écrire dans le chat ?']],
  '⏸ I need time':[['Let me think about that for a second.','Laissez-moi y réfléchir une seconde.'],['Can I come back to you on that?','Puis-je revenir vers vous à ce sujet ?'],['Let me check before I answer.','Laissez-moi vérifier avant de répondre.'],['Could we take a five-minute break?','Pourrions-nous faire une pause de cinq minutes ?']],
  '🌩 Someone is upset':[['I’m sorry to hear that.','Je suis désolée de l’apprendre.'],['I understand how you feel.','Je comprends ce que vous ressentez.'],['Let’s see what we can do.','Voyons ce que nous pouvons faire.'],['What would help you most right now?','Qu’est-ce qui vous aiderait le plus maintenant ?']],
  '🙈 I made a mistake':[['You’re right, that was my mistake.','Vous avez raison, c’était mon erreur.'],['I’ll correct it today.','Je le corrige aujourd’hui.'],['Let me rephrase that.','Laissez-moi reformuler.'],['Sorry, I meant Tuesday, not Thursday.','Pardon, je voulais dire mardi, pas jeudi.']],
  '🚫 I have to say no':[['I’m afraid that’s not possible, but we could…','Je crains que ce ne soit pas possible, mais nous pourrions…'],['I’d love to help, but I’m fully booked this week.','J’aimerais aider, mais je suis prise toute la semaine.'],['That’s not something I can decide.','Ce n’est pas à moi de décider.'],['Could we find another solution?','Pourrions-nous trouver une autre solution ?']],
  '🗣 Too much talking':[['Sorry to interrupt, but time is short.','Désolée de vous interrompre, mais le temps presse.'],['Could you sum that up in one sentence?','Pourriez-vous résumer en une phrase ?'],['Let’s hear from someone else.','Écoutons quelqu’un d’autre.'],['Let’s park that for now.','Mettons cela de côté pour l’instant.']],
  '🔌 Technical trouble':[['You’re on mute.','Votre micro est coupé.'],['The screen has frozen.','L’écran est figé.'],['I’ll leave the call and join again.','Je quitte l’appel et je me reconnecte.'],['Let me share my screen.','Je partage mon écran.']],
  '🎯 Back on track':[['Going back to our main point,…','Pour revenir au point principal,…'],['That’s interesting, but let’s focus on…','C’est intéressant, mais concentrons-nous sur…'],['So, where were we?','Alors, où en étions-nous ?'],['We have ten minutes left.','Il nous reste dix minutes.']]
};

const HOT_ANSWER = [
  ['Is the drawing ready?','Le plan est-il prêt ?','Not yet, but it’ll be ready by Friday.'],
  ['Why is the delivery late?','Pourquoi la livraison est-elle en retard ?','Because the panels arrived late. The new date is Monday.'],
  ['How long have you worked on this project?','Depuis quand travaillez-vous sur ce projet ?','I’ve worked on it for two years.'],
  ['Who is responsible for the tests?','Qui est responsable des essais ?','Anna is. I can give you her email address.'],
  ['Can you send it today?','Pouvez-vous l’envoyer aujourd’hui ?','Yes, of course. I’ll send it before five.'],
  ['What do you think of option B?','Que pensez-vous de l’option B ?','I like it, because it saves space. But it’s heavier.'],
  ['Did you talk to David yesterday?','Avez-vous parlé à David hier ?','Yes, I did. He’ll send the new prices this week.'],
  ['How much does the new cabinet weigh?','Combien pèse le nouveau meuble ?','I’ll check the exact weight, but it’s 2.4 kilos lighter than the old one.'],
  ['Could we meet on Thursday?','Pourrions-nous nous voir jeudi ?','I’m afraid I’m busy on Thursday. How about Friday morning?'],
  ['What’s the biggest risk?','Quel est le plus grand risque ?','The biggest risk is the delivery date of the panels.'],
  ['Are you sure about this figure?','Êtes-vous sûre de ce chiffre ?','Yes, I am. Julien checked it yesterday.'],
  ['What are you working on at the moment?','Sur quoi travaillez-vous en ce moment ?','At the moment, I’m working on the door hinge.'],
  ['Do you have any questions for us?','Avez-vous des questions pour nous ?','Yes, just one. When do you need our answer?'],
  ['Have you finished the report?','Avez-vous terminé le rapport ?','Almost. I just need to add two pictures.'],
  ['What happens if the part breaks?','Que se passe-t-il si la pièce casse ?','If it breaks, the crew can still use the other latch.'],
  ['Shall we take a break?','On fait une pause ?','Good idea. Let’s come back in ten minutes.']
];
const HOT_ASK = [
  ['You want to know the deadline.','Vous voulez connaître l’échéance.','When do you need it?','What’s the deadline?'],
  ['You didn’t hear the last number.','Vous n’avez pas entendu le dernier chiffre.','Sorry, could you repeat the last number?','Sorry, what was the last number?'],
  ['You want to know the price of the hinge.','Vous voulez connaître le prix de la charnière.','How much does the hinge cost?','Could you tell me how much the hinge costs?'],
  ['You want Julien’s opinion.','Vous voulez l’avis de Julien.','What do you think, Julien?','Julien, what’s your view?'],
  ['You want to know the duration of the tests.','Vous voulez connaître la durée des essais.','How long will the tests take?','How long do the tests take?'],
  ['You want to know the number of cabinets.','Vous voulez connaître le nombre de meubles.','How many cabinets do you need?','How many cabinets are there?'],
  ['You want to know the reason for the change.','Vous voulez connaître la raison du changement.','Can I ask why you changed it?','What’s the reason for the change?'],
  ['You want to check that everyone agrees.','Vous voulez vérifier que tout le monde est d’accord.','Does everyone agree?','Is everyone happy with that?'],
  ['You don’t know the word “latch”.','Vous ne connaissez pas le mot « latch ».','What does “latch” mean?','What do you mean by “latch”?'],
  ['You want to know if David sent the prices.','Vous voulez savoir si David a envoyé les prix.','Did David send the prices?','Do you know if David has sent the prices?'],
  ['You want to choose between A and B with Sarah.','Vous voulez choisir entre A et B avec Sarah.','Which option do you prefer, Sarah?','Sarah, which one would you choose?'],
  ['You want to propose a meeting on Tuesday.','Vous voulez proposer une réunion mardi.','Would Tuesday work for you?','Are you free on Tuesday?']
];

const MIXER = {
  who:[['😀','a friendly new customer','un nouveau client sympathique'],['😤','an impatient customer','un client impatient'],['🤓','a very technical engineer','un ingénieur très technique'],['🤐','a very quiet colleague','un collègue très discret'],['🗣','a supplier who talks a lot','un fournisseur très bavard'],['👔','your manager, in a hurry','votre manager, pressé'],['🆕','a new team member','un nouveau membre de l’équipe'],['🧐','a manager who asks “why?”','un responsable qui demande « pourquoi ? »']],
  place:[['💻','on a video call','en visio'],['🏭','in the workshop','dans l’atelier'],['☕','at the coffee machine, before the meeting','à la machine à café'],['📞','on the phone','au téléphone'],['🏢','in a big meeting room','dans une grande salle'],['🍽','at a business lunch','à un déjeuner d’affaires'],['✈️','next to the aircraft','à côté de l’avion'],['🚆','on a very noisy train','dans un train très bruyant']],
  mission:[['📋','present today’s agenda','présenter l’ordre du jour',['The purpose of today’s meeting is…','First,… Then,… Finally,…','Would anyone like to add anything?']],
    ['📅','move a meeting to another day','déplacer une réunion',['I’m afraid I can’t make it on…','Would … work for you?','Let me confirm:…']],
    ['💡','present a new idea','présenter une nouvelle idée',['I’d like to suggest…','The main advantage is…','What do you think?']],
    ['🧩','explain a design problem','expliquer un problème de conception',['The problem is that…','This means that…','We could…']],
    ['🙋','ask for help','demander de l’aide',['I’m waiting for…','Could you…, please?','By when could you…?']],
    ['⚖️','compare two options','comparer deux options',['Option A is …er than…','On the other hand,…','I’d recommend…']],
    ['🙅','say no and offer another solution','dire non et proposer autre chose',['I’m afraid that’s not possible.','What we can do is…','Would that work for you?']],
    ['✅','close the meeting with three actions','clore avec trois actions',['To sum up,…','Could you … by…?','Thank you all for your time.']],
    ['🔍','understand what the person really needs','comprendre le vrai besoin',['Could you tell me more about…?','How many…? / When…?','So, if I understand correctly,…']],
    ['📣','give a progress update','faire un point d’avancement',['We’ve finished…','We’re working on…','The next step is…']]],
  twist:[['🔇','The sound cuts out in the middle of a sentence.','Le son coupe au milieu d’une phrase.','You broke up a bit. Could you repeat that?'],['⏰','You suddenly have only two minutes left.','Il ne reste que deux minutes.','We only have two minutes left, so let’s…'],['❓','The person uses a word you don’t know.','La personne utilise un mot inconnu.','What do you mean by…?'],['😠','The person disagrees with everything.','La personne n’est d’accord avec rien.','I see your point. Could we look at the facts?'],['🚪','Someone joins ten minutes late.','Quelqu’un arrive dix minutes en retard.','Welcome! We’ve just talked about…'],['🔢','You gave the wrong date. Correct yourself!','Vous avez donné une mauvaise date. Corrigez !','Sorry, I meant…, not…'],['🏖','The person starts talking about holidays.','La personne parle de vacances.','That sounds lovely! Going back to our main point,…'],['💶','The person asks for a price. You don’t know it.','On demande un prix que vous ignorez.','I’ll check and come back to you.'],['🤔','The person says: “Are you sure?”','La personne dit : « Vous êtes sûre ? »','Yes, I am. The figures show that…'],['🖥','Your screen freezes.','Votre écran se fige.','My screen has frozen. I’ll join again.'],['⚡','The deadline is now tomorrow!','L’échéance est maintenant demain !','Tomorrow is tight, but we could…'],['🎉','No surprise: lucky you! Add a compliment.','Pas de surprise ! Ajoutez un compliment.','Great work on…!']]
};

const BINGO = ['Thanks for joining.','Can everyone hear me?','The purpose of today’s meeting is…','Let’s start with…','What do you think?','In my opinion,…','I see your point, but…','Could you repeat that, please?','What do you mean by…?','So, if I understand correctly,…','Let’s move on to…','Can I just add something?','Sorry to interrupt, but…','What if we…?','Would that work for you?','I’m afraid…','Let me check.','I’ll come back to you.','That’s a good point.','I agree with…','Just to confirm,…','…by Friday','To sum up,…','Have I missed anything?','Does everyone agree?','Thank you all for your time.','Over to you, …','The main reason is…','How long will it take?','Could you tell me…?'];

const LIVE_CRITERIA = [['I speak clearly and with confidence','Je parle clairement et avec assurance'],['I ask questions and ask for clarification','Je pose des questions et je fais préciser'],['I react to what people say','Je réagis à ce que disent les autres'],['I stay polite when it gets difficult','Je reste polie quand c’est difficile'],['I close with clear actions','Je termine par des actions claires']];

QUESTIONS.room = [
  {id:'rm-1',type:'choice',prompt:'Your manager: “How was your weekend?” You went to the beach on Sunday.',options:['Great, thanks. I went to the beach on Sunday. And yours?','Great, thanks. I have gone to the beach on Sunday. And yours?','Great, thanks. I go to the beach on Sunday. And yours?'],answer:0,hint:'Finished time → past simple.',explain:'on Sunday (finished) → I went.'},
  {id:'rm-2',type:'choice',prompt:'A customer is upset. What is the best first reaction?',options:['Please calm down.','I’m sorry to hear that. Could you tell me what happened?','It’s not our fault.'],answer:1,hint:'Empathy + a question.',explain:'Empathy first, then facts. Never “calm down”.'},
  {id:'rm-3',type:'fill',prompt:'Complete the trade: If you ___ the price at five percent, we can sign for two years. (keep)',answer:['keep'],hint:'No “will” after if.',explain:'If + present simple, … can / will + verb.'},
  {id:'rm-4',type:'order',prompt:'Build the recommendation.',words:['I’d recommend','machining','the divider','before','Friday.'],answer:'I’d recommend machining the divider before Friday.',hint:'recommend + -ing',explain:'recommend + verb-ing: I’d recommend machining…'},
  {id:'rm-5',type:'choice',prompt:'Choose the correct indirect question.',options:['Could you tell me what is the main problem?','Could you tell me what does the main problem?','Could you tell me what the main problem is?'],answer:2,hint:'Normal sentence order after “what”.',explain:'Could you tell me + what + subject + verb.'},
  {id:'rm-6',type:'fill',prompt:'The opening is four millimetres ___ narrow. (= trop)',answer:['too'],hint:'Not “too much”.',explain:'too + adjective: too narrow, too heavy.'},
  {id:'rm-7',type:'choice',prompt:'The auditor asks a question. You’re not sure of the answer.',options:['About four or five, I suppose.','I don’t know, sorry.','Let me check that in the system. One moment, please.'],answer:2,hint:'Don’t guess. Act.',explain:'“Let me check” = honest and active.'},
  {id:'rm-8',type:'fill',prompt:'The drawing was approved ___ Julien on 4 January.',answer:['by'],hint:'Passive: who did it?',explain:'was approved by + person.'},
  {id:'rm-9',type:'order',prompt:'Bring a quiet colleague into the discussion.',words:['Anna,','we haven’t','heard','from you','yet.'],answer:'Anna, we haven’t heard from you yet.',hint:'Present perfect negative … yet.',explain:'A gentle way to invite someone to speak.'},
  {id:'rm-10',type:'choice',prompt:'Your visitor wants to take photos in the workshop. Photos are not allowed.',options:['I’m sorry, but photos aren’t allowed here. I can send you some pictures.','No! It’s forbidden!','You can’t, it’s interdicted.'],answer:0,hint:'Sorry + rule + solution.',explain:'Polite refusal + an alternative.'},
  {id:'rm-11',type:'fill',prompt:'The sliding door is 1.2 kilos ___ than the fold-down door. (heavy)',answer:['heavier'],hint:'-y → -ier',explain:'heavy → heavier than.'},
  {id:'rm-12',type:'order',prompt:'Confirm the agreement.',words:['Just to confirm,','the new doors','will arrive','on Monday.','Is that right?'],answer:'Just to confirm, the new doors will arrive on Monday. Is that right?',hint:'Confirm → fact → check.',explain:'Say the facts, then check: “Is that right?”'}
];
VOCAB['Difficult moments'] = [
  ['to be behind schedule','être en retard sur le planning','To be later than the plan.','We’re two days behind schedule.','📆'],
  ['a complaint','une réclamation','When a customer says something is wrong.','We’ve received a complaint about the doors.','🌩'],
  ['to apologise for','s’excuser de','To say sorry in a professional way.','I do apologise for the delay.','🙏'],
  ['to keep someone posted','tenir quelqu’un au courant','To give someone regular news.','I’ll keep you posted.','📬'],
  ['tight','serré / juste (délai)','Possible, but with very little time.','Wednesday is tight, but it’s possible.','⏱'],
  ['a price increase','une hausse de prix','When a price goes up.','We can’t afford a big price increase.','📈'],
  ['to reach a decision','parvenir à une décision','To decide after a discussion.','We reached a decision at half past three.','🗳'],
  ['a corrective action','une action corrective','Something you do to correct a problem.','We’ll send a corrective action by Friday.','🛠']
];

/* ---------------------------------------------------------------
   6. STATE · PROGRESS
   --------------------------------------------------------------- */
const STORAGE_KEY = 'laura-lesson-03-meeting-v1';
const SKILLS = [
  'Write a structured invitation email', 'Use appropriate greetings and sign-offs', 'Write and say dates and times (UK / US)',
  'Open a meeting and introduce participants', 'Present an agenda and manage the floor', 'Express agreement, disagreement and hesitation with reasons',
  'Use eye contact, pauses and posture', 'Close a meeting with a summary and action points', 'Write a follow-up email with minutes',
  'Ask questions and ask for clarification in a meeting', 'Answer questions clearly (direct answer + detail)', 'Interact with several speakers (give/take the floor, summarise, decide)',
  'Handle an unexpected situation (problem, complaint, refusal, change of plan)',
  'Chair a complete meeting from start to finish (online or face to face)'
];
const GAME_ITEMS = [
  ...Object.keys(ORDER_EMAILS).map(k => ({id:'eb-' + k, label:'Email builder ' + k})),
  {id:'sort-parts', label:'Phrase sorter'}, {id:'clock-read', label:'Clock: read'}, {id:'clock-set', label:'Clock: listen & set'},
  {id:'sort-ukus', label:'UK or US'}, {id:'ord-open', label:'Opening sequence'}, {id:'agenda', label:'Agenda maker'},
  {id:'chair', label:'Chair’s challenge'}, {id:'sort-dodont', label:'Do or don’t'}, {id:'pause', label:'Pause lab'},
  {id:'sort-thermo', label:'Agreement thermometer'}, {id:'debate', label:'Debate arena'}, {id:'roulette', label:'Role-play roulette'},
  {id:'ord-close', label:'Closing sequence'}, {id:'tracker', label:'Action tracker'},
  ...SCENARIOS.map(sc => ({id:'conv-' + sc.id, label:'Role play: ' + sc.title})),
  ...STAGES.map((s, i) => ({id:'stage-' + i, label:'Stage ' + (i + 1)})),
  ...MEETINGS.map(m => ({id:'sim-' + m.id, label:'Meeting room: ' + m.title})),
  {id:'hotseat', label:'Hot seat'}, {id:'mixer', label:'Scenario mixer'}, {id:'bingo', label:'Phrase bingo'}, {id:'reh', label:'Dress rehearsal (full meeting)'}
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
    'Email structure (subject, greeting, opening line, purpose, details, agenda, request, closing line, sign-off, signature); greetings and sign-offs by relationship and country; UK/US date and time formats; o’clock / half past / quarter to; oh vs zero; prepositions of time; opening route; introductions; agenda phrases; chairing phrases; body language, eye contact and pauses; opinion, agreement and disagreement language; argument connectors; closing route; minutes and action points; question forms (yes/no, Wh-, indirect, checking) and short answers; the 3-part answer; turn-taking and multi-speaker phrases; 10 structured meeting conversations (small talk, introductions, agenda, Q&A, clarification, opinion, multi-speaker discussion, negotiation, action points, catch-up call); 8 simulated meetings with unexpected events (team stand-up, new customer, design problem, price negotiation, workshop visit, quality audit, complaint, decision meeting)',
    'Clickable email anatomy; greeting finder; email ordering (4 email types); phrase sorting; clock game (read / listen & set); UK-US sorting; opening and closing sequences; agenda maker with generated script; chairing situations; do/don’t sorting; pause lab; agreement thermometer; debate arena; role-play roulette; scenario studio (10 scenarios: key words, phrases, questions & answers, model dialogues with rehearse mode, quick checks, live role cards); listening action tracker with generated follow-up email; staged full-meeting role play; dress rehearsal: full meeting in 10 steps with dice for the scene and each step, 3 levels of help (plan, sentence starters, full answer A2+/B1) and follow-up questions; meeting simulator (full or partial meetings; game, speak-first and live modes); hot seat questions; scenario mixer; phrase bingo; multiple choice; gap fill; sentence tiles; flashcards; recordings',
    `${correct}/${attempted} checked (${total} available)`,
    `${games}/${GAME_ITEMS.length} game items completed`,
    'Open a meeting, introduce participants, present the agenda; ask and answer questions; ask for clarification; give and defend an opinion; manage a discussion with several speakers; negotiate a deadline; close with actions; handle unexpected situations, complaints and negotiations (role plays with recording)' + (liveSummary() ? ' — Live scorecard: ' + liveSummary() : ''),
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
   17b. SECTION 10 · THE MEETING ROOM
        Game 16 simulator · 17 hot seat · 18 scenario mixer · 19 bingo
   --------------------------------------------------------------- */
const mmss = s => `${Math.floor(Math.max(s, 0) / 60)}:${pad2(Math.max(s, 0) % 60)}`;
/* One small countdown helper for the games of this section */
function makeTimer(clockId, btnId, label, seconds, onEnd) {
  const t = {id:null, left:seconds};
  t.reset = () => { clearInterval(t.id); t.id = null; t.left = seconds; if ($(clockId)) { $(clockId).textContent = mmss(seconds); $(clockId).classList.remove('low'); } if ($(btnId)) $(btnId).textContent = label; };
  t.toggle = () => {
    if (t.id) { t.reset(); return; }
    $(btnId).textContent = '■ Stop';
    t.id = setInterval(() => {
      t.left--;
      $(clockId).textContent = mmss(t.left);
      $(clockId).classList.toggle('low', t.left <= 10);
      if (t.left <= 0) { t.reset(); onEnd(); }
    }, 1000);
  };
  return t;
}

/* ---- faces ---- */
const LOOKS = {
  L:{bg:'#f3d3a6', skin:'#f1c9a5', hair:'#6b4128', cut:'long', top:'#246b70'},
  S:{bg:'#bfe0d7', skin:'#f3d0b3', hair:'#d9a94e', cut:'bob', top:'#7a4d6e'},
  D:{bg:'#e2d4f3', skin:'#d9a57c', hair:'#3b2a22', cut:'short', top:'#33566b', beard:true},
  J:{bg:'#f7cfc5', skin:'#efc6a0', hair:'#2e2522', cut:'short', top:'#52733f', glasses:true},
  A:{bg:'#cfe0f7', skin:'#f4d6bd', hair:'#8d4a2b', cut:'bun', top:'#35506b'},
  M:{bg:'#dfe6c8', skin:'#8d5a3b', hair:'#1f1815', cut:'short', top:'#b5763a'},
  T:{bg:'#d8dde0', skin:'#eec1a0', hair:'#a5a5a2', cut:'short', top:'#c58b4d', beard:true},
  P:{bg:'#f4dcc0', skin:'#b97c53', hair:'#1d1614', cut:'long', top:'#ad4a42'},
  H:{bg:'#d3e6e8', skin:'#f0cdb2', hair:'#b9b4ae', cut:'bob', top:'#10343f', glasses:true}
};
function faceSvg(k, mood = 'ok') {
  const f = LOOKS[k];
  const back = {long:`<path d="M24 48C20 14 80 14 76 48L80 84H20Z" fill="${f.hair}"/>`, bob:`<path d="M23 66C16 14 84 14 77 66Z" fill="${f.hair}"/>`, bun:`<circle cx="50" cy="13" r="10" fill="${f.hair}"/>`, short:''}[f.cut];
  const fringe = {long:'M25 46C22 15 78 15 75 46C64 41 53 34 47 28C43 36 35 42 25 46Z', bob:'M28 42C30 18 70 18 72 42C60 30 42 30 28 42Z', bun:'M28 42C28 14 72 14 72 42C64 28 36 28 28 42Z', short:'M27 41C24 12 76 12 73 41C69 29 62 27 50 28C38 27 31 29 27 41Z'}[f.cut];
  const mouth = {happy:'<path d="M40 60Q50 72 60 60Z" fill="#fff" stroke="#7a3a30" stroke-width="2" stroke-linejoin="round"/>', ok:'<path d="M42 62Q50 66 58 62" fill="none" stroke="#7a3a30" stroke-width="2.4" stroke-linecap="round"/>', sad:'<path d="M42 66Q50 59 58 66" fill="none" stroke="#7a3a30" stroke-width="2.4" stroke-linecap="round"/>'}[mood];
  const brow = mood === 'sad' ? 'M36 41L45 37M64 41L55 37' : mood === 'happy' ? 'M36 37Q41 33 45 37M55 37Q59 33 64 37' : 'M36 38H45M55 38H64';
  return `<svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMax meet" style="background:${f.bg}" aria-hidden="true"><rect width="100" height="100" fill="${f.bg}"/>${back}<path d="M14 102C16 80 34 77 50 77S84 80 86 102Z" fill="${f.top}"/><path d="M42 68H58V80Q50 87 42 80Z" fill="${f.skin}"/><ellipse cx="50" cy="48" rx="22" ry="25" fill="${f.skin}"/>${f.beard ? `<path d="M28 50C29 84 71 84 72 50C68 58 62 56 50 56S32 58 28 50Z" fill="${f.hair}" opacity=".9"/><ellipse cx="50" cy="63" rx="11" ry="6.5" fill="${f.skin}"/>` : ''}<path d="${fringe}" fill="${f.hair}"/><circle cx="41" cy="46" r="2.7" fill="#22343a"/><circle cx="59" cy="46" r="2.7" fill="#22343a"/><path d="${brow}" stroke="${f.hair}" stroke-width="2.4" fill="none" stroke-linecap="round"/>${f.glasses ? '<g fill="none" stroke="#22343a" stroke-width="2"><circle cx="41" cy="46" r="7.5"/><circle cx="59" cy="46" r="7.5"/><path d="M48.5 46H51.5"/></g>' : ''}${mouth}</svg>`;
}

/* ---- GAME 16 · MEETING SIMULATOR ---- */
const sim = {m:0, mode:'game', part:'all', view:'lobby', scenes:[], i:0, log:[], chosen:null, opened:false, order:[0,1,2], auto:false, trust:60, clarity:60, time:60};
const simStars = id => state.counts['sim-' + id] || 0;
const starRow = (n, max = 3) => `<span class="stars" aria-label="${n} out of ${max} stars">${'★'.repeat(n)}<i>${'★'.repeat(max - n)}</i></span>`;
const SIM_MODES = {
  game:['🎮','Game','Choose the best reply. See how people react.'],
  speak:['🎙','Speak first','Say your own reply aloud. Then compare it with three replies.'],
  live:['🎭','Live with Tisha','Tisha plays everyone. No choices: only your goal and useful phrases.']
};
function simShow(scroll = true) {
  ({lobby:simLobby, brief:simBrief, play:simPlay, end:simEnd})[sim.view]();
  if (scroll) $('simGame').scrollIntoView({block:'start', behavior:'smooth'});
}
function simLobby() {
  $('simBox').innerHTML = `<div class="room-grid">${MEETINGS.map((m, i) => `<button type="button" class="room-card" data-sim="open" data-n="${i}">
      <span class="room-faces">${m.with.map(k => `<span>${faceSvg(k, m.id === 'complaint' && k === 'S' ? 'sad' : 'ok')}</span>`).join('')}</span>
      <small>MEETING ${i + 1} · ${m.level}</small><b>${m.icon} ${escapeHtml(m.title)}</b><span class="room-hook">${escapeHtml(m.hook)}</span>
      <span class="room-foot"><span>${m.place === 'call' ? '💻 Online' : '🏢 Face to face'} · ${m.dur || m.len + ' min'}</span>${starRow(simStars(m.id))}</span></button>`).join('')}</div>`;
}
function simBrief() {
  const m = MEETINGS[sim.m];
  const parts = [['all', '🎬', 'The full meeting'], ...Object.entries(PARTS).map(([k, [ico, l]]) => [k, ico, l])];
  $('simBox').innerHTML = `<div class="sim-brief">
    <button type="button" class="small" data-sim="lobby">← All the meetings</button>
    <div class="kicker" style="margin-top:16px">MEETING ${sim.m + 1} / ${MEETINGS.length} · ${m.level} · ${m.place === 'call' ? 'ONLINE' : 'FACE TO FACE'}</div>
    <h3>${m.icon} ${escapeHtml(m.title)}</h3>
    <p>${escapeHtml(m.situation)}</p>
    <div class="callout"><b class="t">Your mission</b>${escapeHtml(m.mission)}</div>
    <div class="two">
      <div><div class="pool-title">Your facts · use them in the meeting</div><ul class="fact-list">${m.facts.map(f => `<li>${escapeHtml(f)}</li>`).join('')}</ul>
        <div class="pool-title">Who is there</div><div class="who-list">${m.with.map(k => `<div><span class="mini-face">${faceSvg(k)}</span><span><b>${PERSON[k][0]}</b><small>${escapeHtml(PERSON[k][1])}</small></span></div>`).join('')}</div></div>
      <div><div class="pool-title">Words you will need</div><div class="kw-grid">${m.words.map(([en, fr]) => `<div class="kw"><b>${escapeHtml(en)}</b><span class="fr">${escapeHtml(fr)}</span><button type="button" class="listen tiny" data-say="${escapeHtml(en)}" aria-label="Listen: ${escapeHtml(en)}">▶</button></div>`).join('')}</div></div>
    </div>
    <div class="pool-title">1 · What do you want to play?</div>
    <div class="seg" role="group" aria-label="Part of the meeting">${parts.map(([k, ico, l]) => `<button type="button" data-sim="part" data-n="${k}" class="${sim.part === k ? 'active' : ''}" aria-pressed="${sim.part === k}">${ico} ${l}</button>`).join('')}</div>
    <div class="pool-title">2 · How do you want to play?</div>
    <div class="mode-row" role="group" aria-label="Way to play">${Object.entries(SIM_MODES).map(([k, [ico, l, d]]) => `<button type="button" data-sim="mode" data-n="${k}" class="${sim.mode === k ? 'active' : ''}" aria-pressed="${sim.mode === k}"><b>${ico} ${l}</b><small>${d}</small></button>`).join('')}</div>
    <div class="inline-actions"><button type="button" class="primary" data-sim="start">${m.place === 'call' ? '📞 Join the meeting' : '🚪 Walk into the room'}</button>
      <label class="setting" style="margin:0"><input type="checkbox" id="simAuto" ${sim.auto ? 'checked' : ''}> 🔊 Play each person’s voice automatically</label></div>
  </div>`;
}
function simStart(only) {
  const m = MEETINGS[sim.m];
  const surprises = m.scenes.filter(s => s.part === 'surprise');
  // draw the other surprise when the same meeting is played again
  const prev = sim.lastSurprise?.[m.id];
  const drawn = pick(surprises.filter(s => s !== prev));
  if (!only) sim.lastSurprise = {...sim.lastSurprise, [m.id]:drawn};
  const full = m.scenes.filter(s => s.part !== 'surprise' || s === drawn);
  sim.slots = full;
  // "Surprise" alone = both surprises; otherwise the scenes of the chosen part
  sim.scenes = only || (sim.part === 'all' ? full : m.scenes.filter(s => s.part === sim.part));
  sim.replay = !!only;
  sim.i = 0; sim.log = []; sim.trust = sim.clarity = sim.time = 60;
  sim.view = 'play';
  simNewScene(); simShow(); simAutoplay();
}
function simNewScene() { sim.chosen = null; sim.opened = sim.mode === 'game'; sim.order = shuffle([0, 1, 2]); }
function simAutoplay() { if (sim.auto && sim.view === 'play') simSay(); }
function simSay(text) {
  const s = sim.scenes[sim.i], t = text || s.say;
  if (t === '…') { toast('Silence… Anna says nothing.'); return; }
  speak(t, null, {...speakerOpts(s.who), keepQueue:false});
}
function simClock() {
  const m = MEETINGS[sim.m], n = sim.slots.length;
  let at = sim.slots.indexOf(sim.scenes[sim.i]);
  if (at < 0) at = sim.slots.findIndex(s => s.part === 'surprise');
  const min = m.start[0] * 60 + m.start[1] + Math.round(at / n * m.len);
  return `${pad2(Math.floor(min / 60))}:${pad2(min % 60)}`;
}
const meterHtml = (ico, label, v) => `<div class="meter-chip"><span>${ico} ${label}</span><div class="bar"><i class="${v < 40 ? 'low' : v < 65 ? 'mid' : ''}" style="width:${v}%"></i></div></div>`;
function simPlay() {
  const m = MEETINGS[sim.m], s = sim.scenes[sim.i], done = sim.chosen !== null;
  const react = !done ? null : sim.mode === 'live' ? null : [s.best[2], s.ok[2], s.weak[2]][sim.chosen];
  const mood = sim.chosen === null ? (m.id === 'complaint' && s.who === 'S' && s.part !== 'close' ? 'sad' : 'ok') : ['happy', 'ok', 'sad'][sim.chosen];
  const opts = [s.best, s.ok, s.weak];
  const [pIco, pName] = PARTS[s.part];
  const caption = react || s.say;
  $('simBox').innerHTML = `
    <div class="sim-top"><button type="button" class="small" data-sim="leave">← Leave the meeting</button>
      <div class="meters">${meterHtml('🤝', 'Trust', sim.trust)}${meterHtml('💡', 'Clarity', sim.clarity)}${meterHtml('⏱', 'Time', sim.time)}</div></div>
    <div class="call ${m.place}">
      <div class="call-bar"><span>${m.place === 'call' ? '<i class="rec"></i> LIVE CALL' : '🏢 IN THE ROOM'} · ${escapeHtml(m.title)}</span><span class="call-clock">${simClock()}</span></div>
      <div class="tiles-call">${[...m.with, 'L'].map(k => `<div class="tile-p ${k === s.who ? 'talking' : ''} ${k === 'L' && !done ? 'turn' : ''}">${faceSvg(k, k === s.who ? mood : k === 'L' && sim.chosen === 0 ? 'happy' : 'ok')}<span>${k === 'L' ? 'You' : SPEAKERS[k].name}</span></div>`).join('')}</div>
      <div class="caption ${s.part === 'surprise' && !done ? 'alert' : ''}" aria-live="polite"><small>${s.part === 'surprise' && !done ? '⚡ SURPRISE · ' : ''}${SPEAKERS[s.who].name}${react ? ' reacts' : ''}</small><p>${caption === '…' ? '<i>…says nothing and looks at her notes.</i>' : '“' + escapeHtml(caption) + '”'}</p>${react ? '' : `<p class="fr">${escapeHtml(s.fr)}</p>`}<button type="button" class="listen" data-sim="${react ? 'react' : 'say'}">▶ Listen</button></div>
    </div>
    <div class="sim-turn">
      <div class="row-between"><div class="kicker">${pIco} ${pName.toUpperCase()} · MOMENT ${sim.i + 1} / ${sim.scenes.length}</div><div class="dots" style="margin:0">${sim.scenes.map((_, i) => `<i class="${sim.log[i] ? (sim.log[i].pts === 2 ? 'ok' : sim.log[i].pts === 1 ? 'mid' : 'no') : i === sim.i ? 'cur' : ''}"></i>`).join('')}</div></div>
      <h4>Your turn: ${escapeHtml(s.task)}</h4>
      <details class="facts-drop"><summary>📎 My facts</summary><ul class="fact-list">${m.facts.map(f => `<li>${escapeHtml(f)}</li>`).join('')}</ul></details>
      ${sim.mode === 'live' ? simLiveHtml(s, done) : simChoiceHtml(s, opts, done)}
    </div>`;
}
const useChips = s => `<div class="must sim-use">${s.use.map(u => `<span>${escapeHtml(u)}</span>`).join('')}</div>`;
function simChoiceHtml(s, opts, done) {
  if (!sim.opened) return `<div class="speak-box"><b>🎙 Say your reply aloud now.</b><p>One or two sentences are enough.</p>${useChips(s)}<button type="button" class="primary" data-sim="reveal">I said it — show three replies</button></div>`;
  let html = `${sim.mode === 'speak' && !done ? '<p class="micro">Which reply is closest to the best one? Compare it with yours.</p>' : ''}<div class="options">${sim.order.map(k => `<button type="button" class="option ${done ? (k === 0 ? 'correct' : k === sim.chosen ? (k === 1 ? 'almost' : 'incorrect') : '') : ''}" data-sim="pick" data-n="${k}" ${done ? 'disabled' : ''}>${escapeHtml(opts[k][0])}</button>`).join('')}</div>`;
  if (done) {
    const k = sim.chosen;
    html += `<div class="feedback ${k === 0 ? 'good' : k === 1 ? 'help' : 'bad'}" role="status">${k === 0 ? '✓ Excellent! Clear, polite and natural.' : (k === 1 ? 'Almost. ' : '✕ Careful. ') + escapeHtml(opts[k][1])}</div>${simModelHtml(s)}${simNextHtml()}`;
  }
  return html;
}
const simModelHtml = s => `<div class="built"><small class="pool-title">A strong reply</small><div>${escapeHtml(s.best[0])} <button type="button" class="listen tiny" data-say="${escapeHtml(s.best[0])}" aria-label="Listen to the strong reply">▶</button></div><div class="fr">${escapeHtml(s.best[1])}</div></div>`;
const simNextHtml = () => `<div class="inline-actions"><button type="button" class="primary" data-sim="next">${sim.i < sim.scenes.length - 1 ? 'Continue the meeting →' : 'End the meeting 🏁'}</button></div>`;
function simLiveHtml(s, done) {
  return `<p class="micro" style="margin-bottom:2px">Useful phrases:</p>${useChips(s)}
    <div class="inline-actions"><button type="button" class="small model" data-sim="model">👁 Show a strong reply</button><button type="button" class="small" data-sim="push">🎭 Tisha: push back</button></div>
    <div id="simModel" hidden>${simModelHtml(s)}</div>
    <div class="twist" id="simPush" hidden style="margin-top:10px"><b>${SPEAKERS[s.who].name.toUpperCase()} ADDS</b>“${escapeHtml(s.push)}”</div>
    <div class="rate-row"><b>How was it?</b><button type="button" data-sim="rate" data-n="0">★★★ Natural</button><button type="button" data-sim="rate" data-n="1">★★ Nearly</button><button type="button" data-sim="rate" data-n="2">★ Let’s repeat it later</button></div>`;
}
function simScore(k) {
  const s = sim.scenes[sim.i];
  sim.chosen = k;
  sim.log[sim.i] = {s, pts:2 - k};
  const clamp = v => Math.max(5, Math.min(100, v));
  const key = {T:'trust', C:'clarity', M:'time'};
  if (k === 0) { sim.trust = clamp(sim.trust + 6); sim.clarity = clamp(sim.clarity + 6); sim.time = clamp(sim.time + 5); }
  if (k === 1) { const f = key[sim.mode === 'live' ? 'C' : s.ok[3]]; sim[f] = clamp(sim[f] - 7); }
  if (k === 2) { const f = key[sim.mode === 'live' ? 'C' : s.weak[3]]; sim[f] = clamp(sim[f] - 18); }
}
function simNext() {
  if (sim.i < sim.scenes.length - 1) { sim.i++; simNewScene(); simShow(); simAutoplay(); return; }
  sim.view = 'end';
  const m = MEETINGS[sim.m];
  const pts = sim.log.reduce((a, l) => a + l.pts, 0), max = sim.log.length * 2;
  sim.stars = pts / max >= .85 ? 3 : pts / max >= .5 ? 2 : 1;
  if (!sim.replay && sim.part === 'all') {
    state.counts['sim-' + m.id] = Math.max(simStars(m.id), sim.stars);
    setResult('sim-' + m.id, true);
  }
  simShow();
}
function simEnd() {
  const m = MEETINGS[sim.m], full = !sim.replay && sim.part === 'all';
  const missed = sim.log.filter(l => l.pts < 2);
  const nextPart = {open:'talk', talk:'surprise', surprise:'close', close:'all'}[sim.part];
  $('simBox').innerHTML = `<div class="sim-end">
    <div class="end-hero"><div class="end-stars">${starRow(sim.stars)}</div><h3>${['Good practice!', 'Well handled!', 'Brilliant meeting!'][sim.stars - 1]}</h3>
      <p>${full ? escapeHtml(m.endings[3 - sim.stars]) : sim.replay ? 'You went back to the difficult moments. That’s how you improve.' : `You played one part: ${PARTS[sim.part][1].toLowerCase()}. Ready for the next one?`}</p>
      <div class="meters">${meterHtml('🤝', 'Trust', sim.trust)}${meterHtml('💡', 'Clarity', sim.clarity)}${meterHtml('⏱', 'Time', sim.time)}</div></div>
    <div class="two">
      <div class="role-card you"><div class="kicker">STRONG REPLIES TO KEEP</div><div class="ways">${sim.log.map(l => `<div class="way"><b>${l.pts === 2 ? '✓' : '↻'} ${escapeHtml(l.s.best[0])}</b><button type="button" class="listen tiny" data-say="${escapeHtml(l.s.best[0])}" aria-label="Listen">▶</button></div>`).join('')}</div></div>
      <div><div class="role-card tisha"><div class="kicker">THE MINUTES</div><p class="micro">Cover the list. Can you summarise the meeting aloud? Then compare.</p><button type="button" class="small" data-sim="minutes">Show the minutes</button><ul id="simMinutes" hidden>${m.minutes.map(t => `<li>${escapeHtml(t)}</li>`).join('')}</ul></div>
      <div class="inline-actions">${missed.length ? `<button type="button" class="primary" data-sim="missed">↻ Replay ${missed.length === 1 ? 'the difficult moment' : `the ${missed.length} difficult moments`}</button>` : ''}
        ${!full && !sim.replay ? `<button type="button" class="primary" data-sim="nextpart" data-n="${nextPart}">${nextPart === 'all' ? '🎬 Play the full meeting' : 'Next part: ' + PARTS[nextPart][1]} →</button>` : ''}
        <button type="button" class="small" data-sim="brief">Play again${full ? ' (new surprise)' : ''}</button><button type="button" class="small" data-sim="copy">⧉ Copy for Google Docs</button><button type="button" class="small" data-sim="lobby">All the meetings</button></div></div>
    </div></div>`;
}
function simText() {
  const m = MEETINGS[sim.m];
  return [`MEETING ${sim.m + 1} · ${m.title.toUpperCase()} (${m.level})`, m.situation, '', 'KEY WORDS', ...m.words.map(([e, f]) => `• ${e} = ${f}`), '', 'THE CONVERSATION',
    ...sim.log.flatMap(({s}) => [`${SPEAKERS[s.who].name}: ${s.say}`, `Laura: ${s.best[0]}`]), '', 'MINUTES', ...m.minutes.map(t => '• ' + t)].join('\n');
}
function setupSim() {
  simShow(false);
  $('simBox').addEventListener('change', e => { if (e.target.id === 'simAuto') sim.auto = e.target.checked; });
  $('simBox').addEventListener('click', e => {
    const b = e.target.closest('[data-sim]');
    if (!b) return;
    const a = b.dataset.sim, n = b.dataset.n;
    const go = view => { speakQueueId++; window.speechSynthesis?.cancel(); sim.view = view; simShow(); };
    if (a === 'open') { sim.m = Number(n); sim.part = 'all'; go('brief'); }
    if (a === 'lobby') go('lobby');
    if (a === 'brief' || a === 'leave') go('brief');
    if (a === 'part') { sim.part = n; simShow(false); }
    if (a === 'mode') { sim.mode = n; simShow(false); }
    if (a === 'start') simStart();
    if (a === 'say') simSay();
    if (a === 'react') { const s = sim.scenes[sim.i]; simSay([s.best, s.ok, s.weak][sim.chosen][2]); }
    if (a === 'reveal') { sim.opened = true; simShow(false); }
    if (a === 'pick' && sim.chosen === null) { simScore(Number(n)); simShow(false); if (sim.auto) { const s = sim.scenes[sim.i]; simSay([s.best, s.ok, s.weak][sim.chosen][2]); } }
    if (a === 'rate') { simScore(Number(n)); simNext(); }
    if (a === 'next') simNext();
    if (a === 'model') $('simModel').hidden = !$('simModel').hidden;
    if (a === 'push') $('simPush').hidden = !$('simPush').hidden;
    if (a === 'minutes') { $('simMinutes').hidden = !$('simMinutes').hidden; b.textContent = $('simMinutes').hidden ? 'Show the minutes' : 'Hide the minutes'; }
    if (a === 'missed') simStart(sim.log.filter(l => l.pts < 2).map(l => l.s));
    if (a === 'nextpart') { sim.part = n; simStart(); }
    if (a === 'copy') copyText(simText());
  });
}

/* ---- RESCUE KIT ---- */
function setupRescue() {
  const keys = Object.keys(RESCUE);
  const draw = k => {
    $('rescueTabs').innerHTML = keys.map(x => `<button type="button" data-rescue="${x}" class="${x === k ? 'active' : ''}">${x}</button>`).join('');
    $('rescueList').innerHTML = RESCUE[k].map(wayHtml).join('');
  };
  draw(keys[0]);
  $('rescueTabs').addEventListener('click', e => { const b = e.target.closest('[data-rescue]'); if (b) draw(b.dataset.rescue); });
}

/* ---- GAME 17 · HOT SEAT ---- */
const hot = {mode:'answer', deck:[], i:0, got:0, shown:false, timer:null, left:10};
function hotStop() { clearInterval(hot.timer); hot.timer = null; }
function hotStart(mode) { hot.mode = mode || hot.mode; hot.deck = shuffle(hot.mode === 'answer' ? HOT_ANSWER : HOT_ASK).slice(0, 10); hot.i = 0; hot.got = 0; hot.on = true; hotCard(); }
function hotCard() {
  hotStop(); hot.shown = false; hot.left = 10;
  document.querySelectorAll('#hotTabs button').forEach(b => b.classList.toggle('active', b.dataset.hot === hot.mode));
  updateGameScores();
  if (!hot.on) { $('hotBox').innerHTML = '<div class="hot-card"><p class="big-prompt">Ten cards. Ten seconds each.</p><button type="button" class="primary" data-hota="start">▶ Sit in the hot seat</button></div>'; return; }
  if (hot.i >= hot.deck.length) {
    setResult('hotseat', true); hot.on = false;
    $('hotBox').innerHTML = `<div class="hot-card"><p class="big-prompt">${hot.got >= 8 ? '🔥 You’re on fire!' : 'Good training!'} ${hot.got} / ${hot.deck.length}</p><p>${hot.got >= 8 ? 'Quick, clear answers.' : 'Play again: the questions come back in a new order.'}</p><button type="button" class="primary" data-hota="start">↻ Play again</button></div>`;
    updateGameScores(); return;
  }
  const c = hot.deck[hot.i];
  $('hotBox').innerHTML = `<div class="hot-card"><div class="kicker">${hot.mode === 'answer' ? 'ANSWER THE QUESTION' : 'ASK THE QUESTION'} · ${hot.i + 1} / ${hot.deck.length}</div>
    <p class="big-prompt">${hot.mode === 'answer' ? '“' + escapeHtml(c[0]) + '”' : escapeHtml(c[0])}</p><p class="fr">${escapeHtml(c[1])}</p>
    <div class="inline-actions">${hot.mode === 'answer' ? `<button type="button" class="small listen" data-say="${escapeHtml(c[0])}">▶ Listen</button>` : ''}<button type="button" class="small" data-hota="timer">⏱ Start 10 s</button><span class="timer-chip" id="hotClock">0:10</span><button type="button" class="primary" data-hota="show">Show a model</button></div>
    <div id="hotModel"></div></div>`;
}
function hotShow() {
  if (hot.shown) return;
  hotStop(); hot.shown = true;
  const c = hot.deck[hot.i], alt = hot.mode === 'ask' ? c[3] : null;
  const line = t => `<div>${escapeHtml(t)} <button type="button" class="listen tiny" data-say="${escapeHtml(t)}" aria-label="Listen to the model">▶</button></div>`;
  $('hotModel').innerHTML = `<div class="built">${line(c[2])}${alt ? line(alt) : ''}</div><div class="rate-row"><b>Did you say something similar?</b><button type="button" data-hota="got">✓ Yes</button><button type="button" data-hota="again">↻ Not yet</button></div>`;
}
function setupHot() {
  hotCard();
  $('hotTabs').addEventListener('click', e => { const b = e.target.closest('[data-hot]'); if (b) hotStart(b.dataset.hot); });
  $('hotBox').addEventListener('click', e => {
    const a = e.target.closest('[data-hota]')?.dataset.hota;
    if (a === 'start') hotStart();
    if (a === 'show') hotShow();
    if (a === 'got') { hot.got++; hot.i++; hotCard(); }
    if (a === 'again') { hot.i++; hotCard(); }
    if (a === 'timer' && !hot.timer && !hot.shown) {
      hot.left = 10;
      hot.timer = setInterval(() => {
        hot.left--; $('hotClock').textContent = mmss(hot.left); $('hotClock').classList.toggle('low', hot.left <= 3);
        if (hot.left <= 0) hotShow();
      }, 1000);
    }
  });
}

/* ---- GAME 18 · SCENARIO MIXER ---- */
const REELS = [['who','WHO?'], ['place','WHERE?'], ['mission','YOUR MISSION'], ['twist','THE SURPRISE']];
const mixer = {cur:{}, held:{}, timer:null};
function mixerDraw(spin) {
  $('mixReels').innerHTML = REELS.map(([k, label]) => {
    const c = mixer.cur[k];
    if (k === 'twist' && c && !mixer.open) return `<div class="reel hidden-card ${spin ? 'spin' : ''}"><small>${label}</small><span class="reel-ico">🎁</span><b>Face down</b><span class="fr">Carte cachée</span><button type="button" data-reveal>⚡ Reveal it now</button></div>`;
    return `<div class="reel ${spin && !mixer.held[k] ? 'spin' : ''} ${mixer.held[k] ? 'held' : ''}"><small>${label}</small><span class="reel-ico">${c ? c[0] : '❔'}</span><b>${c ? escapeHtml(c[1]) : '…'}</b>${c ? `<span class="fr">${escapeHtml(c[2])}</span>` : ''}${k === 'twist' ? '' : `<button type="button" data-hold="${k}" aria-pressed="${!!mixer.held[k]}" ${c ? '' : 'disabled'}>${mixer.held[k] ? '🔒 Kept' : 'Keep this'}</button>`}</div>`;
  }).join('');
  const {who, place, mission, twist} = mixer.cur;
  $('mixCard').hidden = !who;
  if (who) $('mixCard').innerHTML = `<span class="kicker">YOUR SCENARIO</span><h4>You are with ${escapeHtml(who[1])}, ${escapeHtml(place[1])}. You need to ${escapeHtml(mission[1])}.</h4><div class="need">${mission[3].map(p => `<span>${escapeHtml(p)}</span>`).join('')}</div>${mixer.open ? `<p><b>⚡ ${escapeHtml(twist[1])}</b><br>You can say: “${escapeHtml(twist[3])}”</p>` : '<p>Start the conversation. After one minute, reveal the surprise!</p>'}`;
}
function setupMixer() {
  mixer.timer = makeTimer('mixClock', 'mixTimer', '⏱ Start 2 min', 120, () => toast('Time! Close the conversation politely.'));
  mixerDraw(false);
  $('mixSpin').addEventListener('click', () => {
    REELS.forEach(([k]) => { if (!mixer.held[k] || !mixer.cur[k]) mixer.cur[k] = pick(MIXER[k].filter(x => x !== mixer.cur[k])); });
    mixer.open = false; mixer.timer.reset(); mixerDraw(true);
  });
  $('mixReels').addEventListener('click', e => { if (e.target.closest('[data-reveal]')) { mixer.open = true; mixerDraw(false); return; } const b = e.target.closest('[data-hold]'); if (b) { mixer.held[b.dataset.hold] = !mixer.held[b.dataset.hold]; mixerDraw(false); } });
  $('mixTimer').addEventListener('click', () => mixer.timer.toggle());
  $('mixDone').addEventListener('click', () => {
    if (!mixer.cur.who) { toast('Spin a scenario first.'); return; }
    state.counts.mixer = (state.counts.mixer || 0) + 1;
    setResult('mixer', true); mixer.timer.reset();
    toast('Well played! Spin again for a new scenario.');
  });
}

/* ---- GAME 19 · PHRASE BINGO ---- */
const bingo = {size:3, cells:[], on:new Set(), won:false};
function bingoNew(size) { if (size) bingo.size = size; bingo.cells = shuffle(BINGO).slice(0, bingo.size ** 2); bingo.on = new Set(); bingo.won = false; bingoDraw(); }
function bingoLines() {
  const n = bingo.size, r = [...Array(n).keys()];
  return [...r.map(i => r.map(j => i * n + j)), ...r.map(i => r.map(j => j * n + i)), r.map(i => i * n + i), r.map(i => i * n + n - 1 - i)].filter(l => l.every(c => bingo.on.has(c)));
}
function bingoDraw() {
  const win = new Set(bingoLines().flat());
  document.querySelectorAll('#bingoTabs button').forEach(b => b.classList.toggle('active', Number(b.dataset.bsize) === bingo.size));
  $('bingoBoard').style.setProperty('--n', bingo.size);
  $('bingoBoard').innerHTML = bingo.cells.map((t, i) => `<button type="button" data-bcell="${i}" aria-pressed="${bingo.on.has(i)}" class="${bingo.on.has(i) ? 'on' : ''} ${win.has(i) ? 'win' : ''}">${escapeHtml(t)}</button>`).join('');
  $('bingoMsg').textContent = win.size ? '🎉 BINGO! Continue and fill the whole card.' : `${bingo.on.size} / ${bingo.cells.length} phrases used`;
  if (win.size && !bingo.won) { bingo.won = true; setResult('bingo', true); toast('🎉 BINGO!'); }
}
function setupBingo() {
  bingoNew();
  $('bingoTabs').addEventListener('click', e => { const b = e.target.closest('[data-bsize]'); if (b) bingoNew(Number(b.dataset.bsize)); });
  $('bingoNew').addEventListener('click', () => bingoNew());
  $('bingoBoard').addEventListener('click', e => { const b = e.target.closest('[data-bcell]'); if (!b) return; const i = Number(b.dataset.bcell); bingo.on.has(i) ? bingo.on.delete(i) : bingo.on.add(i); bingoDraw(); $('bingoBoard').querySelector(`[data-bcell="${i}"]`).focus(); });
}

/* ---- LIVE SCORECARD ---- */
function setupScorecard() {
  const draw = () => {
    $('liveCard').innerHTML = LIVE_CRITERIA.map(([en, fr], i) => `<div class="crit"><span><b>${en}</b><span class="fr">${fr}</span></span><span class="crit-stars" role="group" aria-label="${en}">${[1, 2, 3, 4].map(n => `<button type="button" data-crit="${i}" data-n="${n}" class="${n <= (state.counts['live-' + i] || 0) ? 'on' : ''}" aria-label="${n} out of 4" aria-pressed="${n === state.counts['live-' + i]}">★</button>`).join('')}</span></div>`).join('');
  };
  draw();
  $('liveCard').addEventListener('click', e => {
    const b = e.target.closest('[data-crit]');
    if (!b) return;
    const k = 'live-' + b.dataset.crit, n = Number(b.dataset.n);
    state.counts[k] = state.counts[k] === n ? 0 : n;
    save(); draw();
    $('liveCard').querySelector(`[data-crit="${b.dataset.crit}"][data-n="${n}"]`).focus();
  });
}
const liveSummary = () => LIVE_CRITERIA.map(([en], i) => state.counts['live-' + i] ? `${en}: ${state.counts['live-' + i]}/4` : '').filter(Boolean).join(' ; ');
function setupRoom() { setupSim(); setupRescue(); setupHot(); setupMixer(); setupBingo(); setupScorecard(); }

/* ---------------------------------------------------------------
   5d. DATA · DRESS REHEARSAL (extension 2)
   Roll the dice for the meeting (format, people, topic, time),
   then roll again at each of the 10 steps of a real meeting.
   Placeholders: {A} {B} {C} first names · {Afull} {Arole} …
   {greet} {time} {timeN} {end} · topic: {goal} {fact} {mean}
   {optA} {optB} {pro} {con} {done} {doing} {next} {task} {i1} {i2} {i3}
   Variant = v(who, line, french, task, plan [[en, fr]×3], starters,
              simple A2+, stronger B1, follow-up line, seconds, format?)
   --------------------------------------------------------------- */
const REH_ROLE = {
  S:'programme manager at the airline, in London', D:'our panel supplier, in Seattle', J:'stress engineer in our team',
  A:'quality and certification manager, in Hamburg', M:'head of design and my manager', T:'production manager in our workshop',
  P:'cabin manager at the airline, in Manchester'
};
const REH_FORMATS = [
  {k:'video', ico:'💻', en:'Video call', fr:'Visioconférence', long:'a video call on Teams'},
  {k:'room', ico:'🏢', en:'Meeting room', fr:'En salle de réunion', long:'a meeting in the meeting room'},
  {k:'hybrid', ico:'🔀', en:'Hybrid', fr:'Hybride', long:'a hybrid meeting (some people in the room, one person on screen)'}
];
const REH_TIMES = [
  {h:9, m:0, greet:'Good morning', time:'nine o’clock', end:'ten o’clock'},
  {h:10, m:30, greet:'Good morning', time:'half past ten', end:'half past eleven'},
  {h:14, m:0, greet:'Good afternoon', time:'two o’clock', end:'three o’clock'},
  {h:16, m:30, greet:'Good afternoon', time:'half past four', end:'half past five'}
];
const REH_TOPICS = [
  {ico:'🍽', title:'Galley G2 design review', fr:'Revue de conception du galley G2',
   goal:'choose the panel material for Rev D', fact:'Rev C is two point four kilos lighter than Rev B', mean:'the airline saves fuel on every flight',
   optA:'the composite solution', optB:'the aluminium solution', pro:'lighter and already certified', con:'the price is six percent higher',
   done:'finished the Rev C drawings', doing:'testing the new hinge', next:'freeze the design by the end of the month', task:'send the new prices',
   i1:'the project update', i2:'the panel material', i3:'the next steps'},
  {ico:'🔒', title:'The new trolley latch', fr:'Le nouveau loquet de chariot',
   goal:'choose the latch for the new trolley compartment', fact:'the new latch opens with one hand in under two seconds', mean:'the crew can work faster during the meal service',
   optA:'latch A', optB:'latch B', pro:'lighter and easier to use', con:'it’s still in testing',
   done:'finished the 3D model', doing:'preparing the test samples', next:'start the vibration tests next week', task:'send the test report',
   i1:'the test results', i2:'the two latch options', i3:'the planning'},
  {ico:'🥂', title:'The business-class bar cabinet', fr:'Le meuble bar de la classe affaires',
   goal:'choose the finish for the bar cabinet', fact:'the new bar has thirty percent more storage', mean:'the crew can serve more drinks without going back to the galley',
   optA:'the wood veneer', optB:'the painted finish', pro:'more elegant and easier to repair', con:'it takes two weeks longer to produce',
   done:'finished the first design', doing:'working on the drawers', next:'build a prototype in March', task:'send samples of the finishes',
   i1:'the new design', i2:'the finish', i3:'the budget and dates'},
  {ico:'🚚', title:'The delivery delay', fr:'Le retard de livraison',
   goal:'agree on a recovery plan for the delivery', fact:'we are two weeks behind schedule', mean:'the first aircraft could fly without its new galley',
   optA:'a delivery in two parts', optB:'Saturday work in the workshop', pro:'faster, and there’s no extra cost', con:'the airline has to install the galley in two steps',
   done:'found the cause of the delay', doing:'checking the new dates with the workshop', next:'confirm the new plan to the airline', task:'update the delivery schedule',
   i1:'the cause of the delay', i2:'the two recovery options', i3:'the new dates'}
];
const v = (who, say, fr, task, plan, start, simple, strong, more, sec, fmt) => ({who, say, fr, task, plan, start, simple, strong, more, sec, fmt});
const REH_STEPS = [
 {ico:'☕', t:'Before it starts', fr:'Avant de commencer', v:[
  v('A','Hi Laura! Sorry, can you hear me? My camera isn’t working today.','Bonjour Laura ! Pardon, tu m’entends ? Ma caméra ne marche pas aujourd’hui.','Greet {A}, say the camera is not a problem, check the sound with everyone.',
    [['Greet {A} by name','Saluer {A} par son prénom'],['Say the camera is not a problem','Dire que la caméra n’est pas un problème'],['Check the sound with everyone','Vérifier le son avec tout le monde']],
    ['Hi {A}, yes, I can…','Don’t worry about…','Can everyone else…?'],
    'Hi {A}! Yes, I can hear you. No problem for the camera. Can everyone hear me?',
    'Hi {A}, yes, I can hear you perfectly. Don’t worry about the camera — sound is the important thing. Can everyone else hear me OK?',
    '{B}: “Sorry, Laura, I can hear you, but your voice is breaking up a little.”',30,'video'),
  v('B','Hello, Laura! I’m a bit early. How are things in France?','Bonjour Laura ! Je suis un peu en avance. Comment ça va en France ?','Make small talk: answer, add a detail, ask back.',
    [['Answer in one sentence','Répondre en une phrase'],['Add one detail (the weather, your week)','Ajouter un détail (la météo, votre semaine)'],['Ask a question back','Poser une question en retour']],
    ['Thanks for joining early!','Things are…','How about you?'],
    'Hello {B}! Things are good, thanks. It’s cold but sunny here. And how are you?',
    'Hi {B}, thanks for joining early! Things are going well, thank you — it’s a busy week, but a good one. How about you? Is it very cold where you are?',
    '{B}: “It’s raining here, as usual! Did you have a good weekend?”',45,'video'),
  v(null,'{C} joins the call. You can see {C} talking, but there’s no sound.','{C} rejoint l’appel. On voit {C} parler, mais il n’y a pas de son.','Tell {C} kindly about the microphone.',
    [['Say hello to {C}','Dire bonjour à {C}'],['Explain the problem: “on mute”','Expliquer le problème : micro coupé'],['Say how to fix it','Dire comment régler le problème']],
    ['Hi {C}, welcome!','I’m afraid we can’t…','I think you’re…'],
    'Hi {C}! Sorry, we can’t hear you. I think you’re on mute.',
    'Hi {C}, welcome! I’m afraid we can’t hear you — I think you’re on mute. The microphone button is at the bottom of your screen.',
    '{C}: “Oh, sorry! Is that better now?”',30,'video'),
  v('A','Sorry, Laura, I’m on a train. The connection isn’t very good.','Désolé(e), Laura, je suis dans un train. La connexion n’est pas très bonne.','Reassure {A} and adapt: camera off, use the chat.',
    [['Show you understand','Montrer que vous comprenez'],['Suggest turning the camera off','Proposer de couper la caméra'],['Offer the chat for questions','Proposer le chat pour les questions']],
    ['No problem at all, {A}.','If it helps, you can…','Feel free to…'],
    'No problem, {A}. You can turn your camera off. And you can write in the chat.',
    'No problem at all, {A}. If it helps, you can turn your camera off — the sound will be better. And if it cuts out, feel free to write your questions in the chat.',
    '{A}: “Thanks. I’ll be in a tunnel in about ten minutes…”',40,'video'),
  v('A','Hello! Am I in the right room for the meeting?','Bonjour ! Je suis bien dans la bonne salle pour la réunion ?','Welcome {A}, confirm, show where to sit, offer a drink.',
    [['Welcome {A} and confirm','Accueillir {A} et confirmer'],['Show where to sit','Montrer où s’asseoir'],['Offer a drink','Proposer une boisson']],
    ['Yes, you’re in the right…','Please take a seat…','Would you like…?'],
    'Yes, you are! Welcome, {A}. Please sit here. Would you like a coffee?',
    'Yes, you’re in the right place. Welcome, {A}! Please take a seat wherever you like. Would you like a coffee or some water before we start?',
    '{A}: “A coffee would be lovely. Black, please. Who else is coming?”',40,'room'),
  v('B','Where can I connect my laptop? I have some slides.','Où puis-je brancher mon ordinateur ? J’ai quelques diapos.','Help {B} and explain the order of the meeting.',
    [['Say where to connect it','Dire où le brancher'],['Say when {B} will present','Dire quand {B} présentera'],['Thank {B}','Remercier {B}']],
    ['You can plug it in…','I’ll start with…, and then…','Thanks for…'],
    'You can connect it here, with this cable. You can present after me. Thank you!',
    'You can plug it in here — the cable is on the table. I’ll start with a short introduction, and then you can share your slides. Thanks for preparing them!',
    '{B}: “Great. How long do I have for my slides?”',40,'room'),
  v(null,'The projector doesn’t work, and everyone is looking at you.','Le projecteur ne marche pas et tout le monde vous regarde.','Stay calm, propose a solution and continue.',
    [['Say what the problem is — calmly','Dire le problème, calmement'],['Give a solution','Donner une solution'],['Continue the meeting','Continuer la réunion']],
    ['Sorry about that — the projector…','While…, let’s…','Could you all…?'],
    'Sorry, the projector doesn’t work. I can show you the drawings on my laptop. Let’s start.',
    'Sorry about that — the projector doesn’t seem to be working. While someone from IT has a look, let’s use my laptop screen. Could you all come a little closer?',
    '{B}: “I can’t see very well from here.”',40,'room'),
  v('C','Sorry I’m late! I couldn’t find a parking space.','Désolé(e) pour le retard ! Je n’ai pas trouvé de place pour me garer.','Welcome {C}, reassure, say what is happening.',
    [['Reassure {C}','Rassurer {C}'],['Say we haven’t started yet','Dire qu’on n’a pas encore commencé'],['Offer a seat and a coffee','Proposer une place et un café']],
    ['Don’t worry, {C}…','We haven’t…','There’s coffee…'],
    'Don’t worry, {C}. We haven’t started yet. Please sit down.',
    'Don’t worry, {C}, you’re just in time — we haven’t started yet. Please take a seat. There’s coffee on the table if you’d like some.',
    '{C}: “Thanks! Did I miss anything important?”',30,'room')]},
 {ico:'👋', t:'Open the meeting', fr:'Ouvrir la réunion', v:[
  v(null,'It’s {timeN}. Everyone is here, and everyone is waiting for you to start.','Il est {timeN}. Tout le monde est là et attend que vous commenciez.','Start the meeting: get attention, greet, thank, check.',
    [['Get attention: “Right, …”','Attirer l’attention : « Bien, … »'],['Greet and thank everyone','Saluer et remercier tout le monde'],['Check sound or screen','Vérifier le son ou l’écran']],
    ['Right, it’s…, so let’s…','{greet}, everyone, and…','Before we begin, can everyone…?'],
    'OK, everyone. {greet}, and welcome. Thank you for coming. Can everyone hear me?',
    'Right, it’s {time}, so let’s get started. {greet}, everyone, and welcome. Thank you all for making time today. Before we begin, can everyone hear me and see my screen?',
    '{A}: “Yes, all good. Thanks, Laura.”',40),
  v(null,'It’s {timeN}. {C} isn’t here yet, and {A} is looking at the time.','Il est {timeN}. {C} n’est pas encore là, et {A} regarde l’heure.','Decide to start on time, and explain why.',
    [['Greet everyone','Saluer tout le monde'],['Say who is missing','Dire qui manque'],['Decide to start, and say why','Décider de commencer et dire pourquoi']],
    ['{greet}, everyone…','{C} isn’t here yet, but…','…so we can finish on time.'],
    '{greet}, everyone. {C} is not here yet, but we can start. {C} can join later.',
    '{greet}, everyone, and welcome. {C} isn’t here yet, but I suggest we start on time, so we can finish on time. {C} can catch up when they arrive.',
    '{A}: “Good idea. Shall I send {C} a quick message?”',40),
  v('A','Shall we start, Laura?','On commence, Laura ?','Say yes and open the meeting.',
    [['Say yes','Dire oui'],['Greet and thank everyone','Saluer et remercier tout le monde'],['Promise to keep to time','Promettre de respecter l’horaire']],
    ['Yes, let’s…','{greet}, everyone, and thank you for…','I know you’re all busy, so…'],
    'Yes, let’s start. {greet}, everyone, and thank you for coming.',
    'Yes, absolutely, let’s get started. {greet}, everyone, and thank you for joining. I know you’re all very busy, so I’ll try to keep us on time.',
    '{A}: “Perfect. And how long will the meeting take?”',40),
  v('B','Just so you know, Laura, my English isn’t perfect. Please speak slowly.','Pour info, Laura, mon anglais n’est pas parfait. Parle lentement, s’il te plaît.','Reassure {B} and give everyone a friendly rule.',
    [['Thank {B} for saying it','Remercier {B} de l’avoir dit'],['Reassure: “Mine isn’t perfect either”','Rassurer : « Le mien non plus »'],['Invite everyone to ask to repeat','Inviter tout le monde à faire répéter']],
    ['Thanks for telling me, {B}…','English isn’t my first language either…','If something isn’t clear, please…'],
    'Thank you for telling me, {B}. Don’t worry, English isn’t my first language either. If you don’t understand, please ask.',
    'Thanks for telling me, {B} — English isn’t my first language either, so we’re in the same boat. Everyone, if something isn’t clear, please just ask me to repeat or to slow down.',
    '{B}: “That’s very kind. Thank you, Laura.”',40)]},
 {ico:'🤝', t:'Introduce people', fr:'Présenter les participants', v:[
  v('B','Sorry, I don’t think I know everyone here.','Pardon, je crois que je ne connais pas tout le monde.','Introduce yourself, then {A} and {C}.',
    [['Yourself: name + job','Vous : nom + métier'],['Present {A}: name + role','Présenter {A} : nom + rôle'],['Present {C}: name + role','Présenter {C} : nom + rôle']],
    ['For those who don’t know me, I’m…','I’d like to introduce…','And … is with us too —'],
    'Of course. I’m Laura Schmitt, I’m a mechanical designer. This is {Afull}, {Arole}. And this is {Cfull}, {Crole}.',
    'Of course, let’s do a quick round of introductions. For those who don’t know me, I’m Laura Schmitt, and I design the cabinets for aircraft cabins. I’d like to introduce {Afull}, {Arole}. And {Cfull} is with us too — {Crole}.',
    '{B}: “Nice to meet you all. Laura, how long have you worked on this project?”',60),
  v(null,'{C} is at a meeting with the team for the first time. Nobody knows {C} yet.','{C} participe pour la première fois à une réunion avec l’équipe. Personne ne connaît encore {C}.','Welcome {C}, present {C} to the group, invite {C} to speak.',
    [['Welcome {C}','Accueillir {C}'],['Present {C} to the others','Présenter {C} aux autres'],['Invite {C} to say a few words','Inviter {C} à dire quelques mots']],
    ['Welcome to the team, {C}!','Everyone, I’d like to introduce…','{C}, would you like to…?'],
    'Welcome, {C}! Everyone, this is {Cfull}, {Crole}. {C}, would you like to say a few words?',
    'Welcome to the team, {C}! Everyone, I’d like to introduce {Cfull}, {Crole}. It’s {C}’s first meeting with us. {C}, would you like to say a few words about yourself?',
    '{C}: “Thanks! And could everyone tell me their role, please?”',50),
  v('A','Laura, could you remind me what exactly your role is on this project?','Laura, peux-tu me rappeler quel est exactement ton rôle sur ce projet ?','Explain your role clearly in two or three sentences.',
    [['Your job title','Votre poste'],['What you are responsible for','Ce dont vous êtes responsable'],['When people should contact you','Quand vous contacter']],
    ['I’m the… on the project,','so I’m responsible for…','If you have any questions about…, …'],
    'Of course. I’m a mechanical designer. I’m responsible for the cabinet drawings. If you have a question about the design, you can ask me.',
    'Of course. I’m the mechanical designer on the project, so I’m responsible for the cabinet design, from the first sketch to the final drawings. If you have any questions about the design, I’m your contact.',
    '{A}: “Great. And how long have you worked on this kind of project?”',50),
  v(null,'Not everyone knows each other. You decide to do a round of introductions.','Tout le monde ne se connaît pas. Vous décidez de faire un tour de table.','Announce the round, introduce yourself first, then give the floor to {A}.',
    [['Announce the round of introductions','Annoncer le tour de table'],['Go first: name + role','Commencer : nom + rôle'],['Pass the floor to {A}','Donner la parole à {A}']],
    ['Let’s start with a quick round of…','I’ll go first: I’m…','{A}, would you like to go next?'],
    'Let’s introduce ourselves. I’m Laura, I’m a mechanical designer. {A}, can you continue?',
    'Since we don’t all know each other, let’s start with a quick round of introductions — just your name and your role. I’ll go first: I’m Laura Schmitt, and I design aircraft cabinets. {A}, would you like to go next?',
    '{A}: “Sure! I’m {Afull}, {Arole}. … Who’s next?”',50)]},
 {ico:'📋', t:'Purpose & agenda', fr:'Objectif et ordre du jour', v:[
  v('A','So, what’s the plan for today?','Alors, quel est le programme aujourd’hui ?','Give the purpose and the three items on the agenda.',
    [['Say why we are here (the purpose)','Dire pourquoi nous sommes là (l’objectif)'],['Say how many items','Dire combien de points'],['List them: First, Then, Finally','Les lister : D’abord, Ensuite, Enfin']],
    ['The purpose of today’s meeting is to…','We have three items on the agenda.','First,… Then,… And finally,…'],
    'The purpose of today’s meeting is to {goal}. We have three points. First, {i1}. Then, {i2}. Finally, {i3}.',
    'Good question. The purpose of today’s meeting is to {goal}. We have three items on the agenda. First, {i1}. Then, we’ll look at {i2}. And finally, we’ll agree on {i3}. We should finish by {end}.',
    '{A}: “Sounds good. Who’s going to present the first point?”',60),
  v('B','Before we start, could we also talk about the budget?','Avant de commencer, pourrait-on aussi parler du budget ?','Accept politely, but protect your agenda.',
    [['Thank {B}','Remercier {B}'],['Say where it fits: at the end (AOB)','Dire où le placer : à la fin (divers)'],['Check that it’s OK for {B}','Vérifier que ça convient à {B}']],
    ['Thanks, {B}, that’s a good point.','Let’s add it under…','Does that work for you?'],
    'Good idea, {B}. We can talk about it at the end, in AOB. Is that OK?',
    'Thanks, {B}, that’s a good point. Let’s add it under any other business at the end, so we can keep to our three main items first. Does that work for you?',
    '{B}: “Fine, but I’ll need about five minutes.”',40),
  v('A','Sorry, Laura, I have to leave in thirty minutes, not one hour.','Désolé(e), Laura, je dois partir dans trente minutes, pas une heure.','Change the agenda: the most important item first.',
    [['Thank {A} for saying it','Remercier {A} de le dire'],['Change the order: most important first','Changer l’ordre : le plus important d’abord'],['Check with everyone','Vérifier avec tout le monde']],
    ['Thanks for letting me know, {A}.','In that case, let’s start with…, because…','Is everyone OK with that?'],
    'Thank you for telling me, {A}. So let’s start with {i2}. It’s the most important point.',
    'Thanks for letting me know, {A}. In that case, let’s change the order and start with {i2}, because that’s where we need your opinion. We’ll do {i1} after that. Is everyone OK with that?',
    '{B}: “Fine by me. But can we still do everything?”',45),
  v(null,'You want each person to present one part of the agenda.','Vous voulez que chaque personne présente une partie de l’ordre du jour.','Give the objective, then say who presents each item.',
    [['Give the objective','Donner l’objectif'],['Each item + who presents it','Chaque point + qui le présente'],['Check that everyone agrees','Vérifier que tout le monde est d’accord']],
    ['Our objective today is to…','To start with, {A} will talk us through…','{B}, could you take us through…?'],
    'Today we want to {goal}. First, {A} will talk about {i1}. Then {B} will present {i2}. And I will do {i3}.',
    'Our objective today is to {goal}. To start with, {A} will talk us through {i1}. After that, {B}, could you take us through {i2}? And I’ll finish with {i3}. Does that sound OK to everyone?',
    '{A}: “Sure. How long do I have?”',60)]},
 {ico:'🎤', t:'Take the floor & present', fr:'Prendre la parole et présenter', v:[
  v('A','Laura, can you show us the main change?','Laura, peux-tu nous montrer le principal changement ?','Present with a key fact, a pause, and what it means.',
    [['Start with the key fact','Commencer par le fait clé'],['Pause… let people take it in','Faire une pause… laisser le temps'],['Say what it means for them','Dire ce que ça signifie pour eux']],
    ['Let me start with the key fact:…','(pause)','This is important, because it means that…'],
    'Yes. The key fact is this: {fact}. This means that {mean}.',
    'Of course. Let me start with the key fact: {fact}. … This is important, because it means that {mean}. Let me show you how we did it.',
    '{A}: “Impressive. How did you do that?”',60),
  v('B','Why should we change? The old solution works fine.','Pourquoi changer ? L’ancienne solution fonctionne bien.','Convince {B}: agree a little, then give the benefit and the proof.',
    [['Recognise {B}’s point','Reconnaître le point de {B}'],['Give the benefit and the fact','Donner l’avantage et le fait'],['End with a question','Finir par une question']],
    ['You’re right, the old solution…','But…, and that means…','What would convince you?'],
    'Yes, the old solution works. But {fact}. So {mean}. I think it’s a good change.',
    'You’re right, the old solution works. But {fact}, and that means {mean}. So I really believe this change is worth it. What would convince you?',
    '{B}: “Hmm. And what about the risks?”',60),
  v('A','Can you explain the two options to us?','Peux-tu nous expliquer les deux options ?','Compare the two options clearly, then recommend one.',
    [['Option 1 + its advantage','Option 1 + son avantage'],['Its drawback, then option 2','Son inconvénient, puis l’option 2'],['Your recommendation + reason','Votre recommandation + la raison']],
    ['The first option is…: it’s…','The only drawback is that…','On balance, I’d recommend…, because…'],
    'The first option is {optA}. It’s {pro}. The second option is {optB}. I recommend {optA}.',
    'Sure. The first option is {optA}: it’s {pro}. The only drawback is that {con}. The second option is {optB}. On balance, I’d recommend {optA}, because it’s {pro}.',
    '{C}: “Why not {optB}? Can you explain?”',75),
  v('A','Where are we with the project?','Où en sommes-nous du projet ?','Give a short update: done, now, next.',
    [['What you have done','Ce que vous avez fait'],['What you are doing now','Ce que vous faites en ce moment'],['The next step','La prochaine étape']],
    ['We’ve…','At the moment, we’re…','The next step is to…'],
    'We have {done}. Now we are {doing}. The next step is to {next}.',
    'Good progress so far. We’ve {done}, and at the moment, we’re {doing}. The next step is to {next}. I’ll keep you posted.',
    '{A}: “Great. Any problems so far?”',50)]},
 {ico:'❓', t:'Ask & clarify', fr:'Questionner et faire préciser', v:[
  v('B','To be honest, we have a bottleneck in the workshop, so the lead time is longer.','Pour être honnête, on a un goulot d’étranglement à l’atelier, donc le délai est plus long.','Ask what “bottleneck” means, then rephrase to check.',
    [['Ask what the word means','Demander ce que le mot veut dire'],['Listen to the answer','Écouter la réponse'],['Rephrase to check','Reformuler pour vérifier']],
    ['Sorry, {B}, what do you mean by…?','So, if I understand correctly,…','Is that right?'],
    'Sorry, {B}, what do you mean by “bottleneck”?',
    'Sorry, {B}, could you explain what you mean by “bottleneck”? … So, if I understand correctly, one step in the workshop is slowing everything down. Is that right?',
    '{B}: “Exactly. It’s the slowest step in the process.”',40),
  v('A','It should be ready soon, I think.','Ça devrait être prêt bientôt, je pense.','Ask for a precise date and what it depends on.',
    [['Thank {A}','Remercier {A}'],['Ask for an exact date','Demander une date précise'],['Ask what could delay it','Demander ce qui pourrait retarder']],
    ['Thanks, {A}. Could you give us…?','We need it for…','Is there anything that could…?'],
    'Thank you, {A}. When exactly will it be ready? Can you give us a date?',
    'Thanks, {A}. Could you give us a more precise date? We need it for our planning. And is there anything that could delay it?',
    '{A}: “Probably the end of next week… if everything goes well.”',45),
  v(null,'{C} hasn’t said anything for twenty minutes.','{C} n’a rien dit depuis vingt minutes.','Invite {C} to give an opinion.',
    [['Say {C}’s name','Dire le prénom de {C}'],['Say you value {C}’s opinion','Dire que l’avis de {C} compte'],['Ask an open question','Poser une question ouverte']],
    ['{C}, we haven’t heard from you yet…','I’d really value your opinion.','What do you think about…?'],
    '{C}, what do you think about this?',
    '{C}, we haven’t heard from you yet, and I’d really value your opinion. What do you think about {optA}?',
    '{C}: “Well… I’m not sure. It depends on the price.”',40),
  v('B','…so, basically, it’s complicated, because the parts come from two different suppliers, and one of them changed the process last month, and now we’re waiting for new documents, and…','…en gros, c’est compliqué, parce que les pièces viennent de deux fournisseurs, l’un a changé son procédé le mois dernier, et maintenant on attend de nouveaux documents, et…','Interrupt politely and summarise to check you understood.',
    [['Interrupt politely','Interrompre poliment'],['Rephrase in one sentence','Reformuler en une phrase'],['Check: “Is that right?”','Vérifier : « C’est bien ça ? »']],
    ['Sorry to interrupt, {B} — can I just check…?','So, if I understand correctly,…','Is that right?'],
    'Sorry, {B}, can I check? One supplier changed the process, so we are waiting for new documents. Is that right?',
    'Sorry to interrupt, {B} — can I just check I’ve understood? One of the two suppliers changed their process last month, so we’re waiting for new documents before we can continue. Is that right?',
    '{B}: “Yes, exactly. And it could take two weeks.”',45)]},
 {ico:'⚖️', t:'Agree, disagree, convince', fr:'Être d’accord, pas d’accord, convaincre', v:[
  v('A','Honestly, I’d prefer {optB}.','Honnêtement, je préférerais {optB}.','Disagree politely: give a reason and a suggestion.',
    [['Show you listened','Montrer que vous avez écouté'],['Give your main reason','Donner votre raison principale'],['Make a suggestion','Faire une suggestion']],
    ['I see your point, {A}, but…','The main reason is that…','What if we…?'],
    'I understand, {A}, but I prefer {optA}, because it’s {pro}.',
    'I see your point, {A}, but I’m not sure {optB} is the best choice. The main reason is that {optA} is {pro}. What if we compared the total cost before we decide?',
    '{A}: “But {optB} is what we know. Why take a risk?”',60),
  v('B','I agree with Laura. {optA} is the better option.','Je suis d’accord avec Laura. {optA} est la meilleure option.','Thank {B}, add an argument, then invite other views.',
    [['Thank {B}','Remercier {B}'],['Add one more argument','Ajouter un argument'],['Invite a different opinion','Inviter un avis différent']],
    ['Thanks, {B}.','And I’d add that…','Does anyone see it differently?'],
    'Thank you, {B}. Also, {fact}. Does anyone have a different opinion?',
    'Thanks, {B}. And I’d add that {fact}, so {mean}. But I don’t want to decide too fast. Does anyone see it differently?',
    '{C}: “Actually, I have a concern…”',50),
  v(null,'{A} and {B} disagree, and they’re getting louder.','{A} et {B} ne sont pas d’accord, et le ton monte.','Calm things down: summarise both sides, find common ground.',
    [['Stop politely','Arrêter poliment'],['Summarise each view','Résumer chaque point de vue'],['Remind the common goal','Rappeler l’objectif commun']],
    ['OK, let’s pause for a second.','So, {A}, you’re worried about…, and {B}, you think…','We all want…, so let’s…'],
    'OK, wait a moment, please. {A} prefers {optB}, and {B} prefers {optA}. We all want the best solution. Let’s look at the facts.',
    'OK, let’s pause for a second. So, {A}, you’re worried about the risk, and {B}, you think {optA} is better. Those are both fair points. We all want a solution that works, so let’s look at the facts together.',
    '{A}: “Fine. But I want to see the numbers.”',60),
  v('C','We’ve always done it this way. Why change now?','On a toujours fait comme ça. Pourquoi changer maintenant ?','Convince {C} with empathy and a benefit.',
    [['Recognise {C}’s experience','Reconnaître l’expérience de {C}'],['Give the benefit','Donner l’avantage'],['Propose a small first step','Proposer un petit premier pas']],
    ['I understand, {C}, and…','But…, which means…','Why don’t we try it once, and then…?'],
    'I understand, {C}. The old way works well. But {fact}. Why don’t we try it once?',
    'I understand, {C}, and the current method has worked well for years. But {fact}, which means {mean}. Why don’t we try it once, and then decide together?',
    '{C}: “And if it doesn’t work?”',60)]},
 {ico:'⚡', t:'Handle a surprise', fr:'Gérer une surprise', v:[
  v('B','…and another thing: when I worked on the A320 programme, we had exactly the same problem, and we…','…et autre chose : quand je travaillais sur le programme A320, on avait exactement le même problème, et on…','Interrupt politely and bring the meeting back on track.',
    [['Name + “Sorry to interrupt”','Prénom + « Désolée de vous interrompre »'],['Give the reason: time','Donner la raison : le temps'],['Park it and move on','Mettre de côté et avancer']],
    ['Sorry to interrupt, {B}, but…','That sounds interesting — could we…?','Let’s come back to…'],
    'Sorry to interrupt, {B}, but we don’t have much time. Can we talk about it after the meeting?',
    'Sorry to interrupt, {B}, but we’re running short of time. That sounds really interesting — could we talk about it after the meeting? Let’s come back to {i2}.',
    '{B}: “Oh, sorry! Yes, of course. Where were we?”',40),
  v('A','I’ve just had a message: our budget is five percent lower than planned.','Je viens d’avoir un message : notre budget est inférieur de cinq pour cent.','Take the news calmly and ask how it changes things.',
    [['Thank {A} for the information','Remercier {A} pour l’info'],['Ask about the impact','Demander l’impact'],['Propose a next step','Proposer une suite']],
    ['Thanks for telling us, {A}.','How does it change things…?','Maybe we should…'],
    'Thank you, {A}. That’s important. Does it change our choice?',
    'Thanks for telling us, {A}, that’s useful to know. How does it change things for you? Maybe we should look at the cost of {optA} again before we decide.',
    '{A}: “Honestly, I don’t know yet. What do you suggest?”',45),
  v('C','By the way, is anyone going skiing in February? I’m going to the Alps!','Au fait, quelqu’un va au ski en février ? Moi, je vais dans les Alpes !','React kindly, then bring everyone back to the topic.',
    [['React in a friendly way','Réagir gentiment'],['Suggest later (coffee)','Proposer plus tard (au café)'],['Go back to the main point','Revenir au point principal']],
    ['That sounds lovely, {C}…','Let’s talk about it over coffee.','Going back to our main point,…'],
    'Oh, lovely, {C}! We can talk about it later. Let’s go back to {i2}.',
    'That sounds lovely, {C} — I’m a bit jealous! Let’s talk about it over coffee. Going back to our main point, {i2}…',
    '{C}: “Sorry, sorry! Yes, back to work.”',35),
  v(null,'You realise that you gave the wrong date earlier: you said Thursday, but it’s Tuesday.','Vous vous rendez compte que vous avez donné une mauvaise date : vous avez dit jeudi, mais c’est mardi.','Correct yourself clearly and calmly.',
    [['Say sorry and correct','S’excuser et corriger'],['Repeat the right information','Répéter la bonne information'],['Check everyone has it','Vérifier que tout le monde l’a noté']],
    ['Sorry, I need to correct something…','My mistake. So, again,…','Is that clear for everyone?'],
    'Sorry, I made a mistake. It’s Tuesday, not Thursday.',
    'Sorry, I need to correct something I said earlier: the date is Tuesday, not Thursday. My mistake. So, again: Tuesday. Is that clear for everyone?',
    '{A}: “Thanks for clarifying. Tuesday at what time?”',35)]},
 {ico:'🗳', t:'Reach a decision', fr:'Prendre une décision', v:[
  v(null,'It’s ten minutes before the end. You need a decision.','Il reste dix minutes. Il vous faut une décision.','Summarise both sides and propose a decision.',
    [['Say how much time is left','Dire combien de temps il reste'],['Summarise: one hand / other hand','Résumer : d’un côté / de l’autre'],['Propose a decision + ask','Proposer une décision + demander']],
    ['We have ten minutes left, so…','On the one hand,… On the other hand,…','On balance, I suggest we… Does everyone agree?'],
    'We have ten minutes left. I suggest {optA}, because it’s {pro}. Do you agree?',
    'We have ten minutes left, so let’s make a decision. On the one hand, {optA} is {pro}. On the other hand, {con}. On balance, I suggest we go with {optA}. Does everyone agree?',
    '{B}: “I agree. But what about the cost?”',60),
  v('A','I’m still not convinced.','Je ne suis toujours pas convaincu(e).','Find out what worries {A}, and offer a compromise.',
    [['Ask what worries {A}','Demander ce qui inquiète {A}'],['Show you understand','Montrer que vous comprenez'],['Offer a compromise','Proposer un compromis']],
    ['What exactly worries you?','OK, that’s fair.','What if we…, and review it in…?'],
    'OK, {A}. What is the problem for you? … What if we try it and check the results in one month?',
    'I understand, {A}. What exactly worries you? … OK, that’s fair. What if we go with {optA}, but we review the results together in one month? If it doesn’t work, we change.',
    '{A}: “A review in one month… OK, I can accept that.”',60),
  v('B','We can’t decide today. The director isn’t here.','On ne peut pas décider aujourd’hui. Le directeur n’est pas là.','Decide what you can today, and plan the rest.',
    [['Agree with {B}','Être d’accord avec {B}'],['Decide what you can today','Décider ce qu’on peut aujourd’hui'],['Give an action + a date','Donner une action + une date']],
    ['Good point, {B}.','So let’s decide what we can today:…','{B}, could you… by…?'],
    'You’re right. We can prepare the decision today. {B}, can you ask the director by Friday?',
    'Good point, {B}. So let’s decide what we can today: we recommend {optA}. {B}, could you present it to the director and give us an answer by Friday?',
    '{B}: “Yes, I can do that. Can you send me the figures?”',50),
  v(null,'Everyone has spoken. You ask each person for a final yes or no.','Tout le monde a parlé. Vous demandez à chacun un oui ou un non final.','Do a quick round, then announce the decision.',
    [['Announce a quick round','Annoncer un tour rapide'],['Ask each person by name','Demander à chacun par son prénom'],['Announce the decision','Annoncer la décision']],
    ['OK, let’s do a quick round…','{A}? … {B}? … {C}?','Great, so we have a decision:…'],
    'OK, a quick round. {A}? {B}? {C}? … Great, so we choose {optA}.',
    'OK, let’s do a quick round: I’d like a short answer from everyone. {A}? … {B}? … {C}? … Great, so we have a decision: we’re going with {optA}. Thank you all.',
    '{C}: “I said yes, but I have one condition…”',50)]},
 {ico:'✅', t:'Close & follow up', fr:'Clôturer et assurer le suivi', v:[
  v('A','So, what are the next steps?','Alors, quelles sont les prochaines étapes ?','Summarise: decision, actions (who, what, when), next meeting, thanks.',
    [['To sum up: the decision','En résumé : la décision'],['Actions: name + task + date','Actions : nom + tâche + date'],['Minutes, next meeting, thanks','Compte rendu, prochaine réunion, merci']],
    ['OK, let’s wrap up. To sum up,…','{B}, you’ll… by Friday, is that right?','Thank you all for your time.'],
    'To sum up, we choose {optA}. {B}, you will {task} by Friday. I will send the minutes tomorrow. Thank you all!',
    'OK, let’s wrap up. To sum up, we’ve agreed to go with {optA}. {B}, you’ll {task} by Friday, is that right? I’ll send the minutes tomorrow, and our next meeting is on the fifteenth, at the same time. Thank you all for your time.',
    '{B}: “Sorry, Laura — by Friday this week, or next week?”',75),
  v('C','Sorry, Laura, I have to leave in two minutes.','Désolé(e), Laura, je dois partir dans deux minutes.','Close quickly, but completely.',
    [['Say “no problem” and speed up','Dire « pas de problème » et accélérer'],['Decision + actions in one go','Décision + actions d’un coup'],['Thank everyone','Remercier tout le monde']],
    ['No problem, {C}, let’s wrap up quickly.','We’ve agreed on…, {B} will…','Thank you, everyone.'],
    'No problem, {C}. Quickly: we choose {optA}, and I will send the minutes tomorrow. Thank you!',
    'No problem, {C}, let’s wrap up quickly. We’ve agreed on {optA}, {B} will {task} by Friday, and I’ll send the minutes this afternoon. Thank you, everyone. {C}, have a good day!',
    '{C}: “Thanks, Laura. Bye, everyone!”',45),
  v('B','Will you send us a summary?','Vas-tu nous envoyer un résumé ?','Confirm what you will send and when, then close.',
    [['Yes + when','Oui + quand'],['What it will contain','Ce qu’il contiendra'],['Ask if anything is missing + thanks','Demander s’il manque quelque chose + merci']],
    ['Yes, of course. I’ll send the minutes by…','…with the decisions, the actions and…','If I’ve missed anything, just let me know.'],
    'Yes, I will send the minutes tomorrow, with the decisions and the actions. Thank you all.',
    'Yes, of course. I’ll send the minutes by tomorrow midday, with the decisions, the actions and the deadlines. If I’ve missed anything, just let me know. Thank you all for a very productive meeting.',
    '{A}: “Could you add the slides too?”',50),
  v(null,'The meeting is nearly over. Everything went well.','La réunion est presque finie. Tout s’est bien passé.','Check that nothing is missing, then end warmly.',
    [['Check if anything is missing','Vérifier s’il manque quelque chose'],['Thank people for something specific','Remercier pour quelque chose de précis'],['Say goodbye','Dire au revoir']],
    ['Before we finish, have I missed anything?','Thank you all for your…','Speak soon, and have a good…!'],
    'Have I forgotten anything? … No? Good. Thank you very much for your help. Have a nice day!',
    'Before we finish, have I missed anything? … No? Great. Thank you all for your ideas and your time today — it was a really useful meeting. Speak soon, and have a good day!',
    '{A}: “Actually, one small thing…”',45)]}
];
const REH_PEOPLE = ['S','D','J','A','M','T','P'];

/* ---------------------------------------------------------------
   17c. SECTION 10 · DRESS REHEARSAL (the meeting, step by step)
   --------------------------------------------------------------- */
const PIPS = {1:[[50,50]], 2:[[28,28],[72,72]], 3:[[26,26],[50,50],[74,74]], 4:[[28,28],[72,28],[28,72],[72,72]], 5:[[26,26],[74,26],[50,50],[26,74],[74,74]], 6:[[28,24],[72,24],[28,50],[72,50],[28,76],[72,76]]};
const dieSvg = n => `<svg viewBox="0 0 100 100" aria-hidden="true"><rect x="6" y="6" width="88" height="88" rx="20" fill="#fff" stroke="#123c47" stroke-width="5"/>${PIPS[n].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="8.5" fill="#123c47"/>`).join('')}</svg>`;
const reh = {view:'setup', mode:'guided', fmt:0, people:['S','D','J'], topic:0, time:2, i:0, pick:[], rated:[], help:0, lvl:'strong', spoken:false, rolled:false, rolling:false, timer:null, only:null};
const rehCap = s => s.replace(/(^|[.!?…]\s+|“)([a-z])/g, (m, a, b) => a + b.toUpperCase());
function rehFill(s) {
  if (!s) return '';
  const [a, b, c] = reh.people, tp = REH_TOPICS[reh.topic], tm = REH_TIMES[reh.time];
  const map = {...tp, A:SPEAKERS[a].name, B:SPEAKERS[b].name, C:SPEAKERS[c].name, Afull:PERSON[a][0], Bfull:PERSON[b][0], Cfull:PERSON[c][0],
    Arole:REH_ROLE[a], Brole:REH_ROLE[b], Crole:REH_ROLE[c], greet:tm.greet, time:tm.time, end:tm.end, timeN:`${tm.h}:${pad2(tm.m)}`};
  return rehCap(s.replace(/\{(\w+)\}/g, (m, k) => map[k] ?? m));
}
const rehPool = i => i === 0 ? REH_STEPS[0].v.filter(x => REH_FORMATS[reh.fmt].k === 'hybrid' || x.fmt === REH_FORMATS[reh.fmt].k) : REH_STEPS[i].v;
const rehCur = () => rehPool(reh.i)[reh.pick[reh.i] ?? 0];
const rehWho = role => role ? reh.people['ABC'.indexOf(role)] : null;
const rehMoreWho = line => rehWho((line.match(/^\{([ABC])\}/) || [])[1]);
function rehRollContext(which) {
  const all = !which;
  if (all || which === 'fmt') reh.fmt = Math.floor(Math.random() * REH_FORMATS.length);
  if (all || which === 'people') reh.people = shuffle(REH_PEOPLE).slice(0, 3);
  if (all || which === 'topic') reh.topic = Math.floor(Math.random() * REH_TOPICS.length);
  if (all || which === 'time') reh.time = Math.floor(Math.random() * REH_TIMES.length);
}
function rehShow(scroll = true) {
  ({setup:rehSetup, step:rehStep, end:rehEnd})[reh.view]();
  if (scroll) $('rehGame').scrollIntoView({block:'start', behavior:'smooth'});
}
function rehMap() {
  return `<div class="step-map" role="group" aria-label="The ten steps of the meeting">${REH_STEPS.map((s, i) => {
    const r = reh.rated[i];
    return `<button type="button" data-reh="go" data-n="${i}" class="${i === reh.i && reh.view === 'step' ? 'cur' : ''} ${r === 0 ? 'ok' : r === 1 ? 'mid' : r === 2 ? 'again' : ''}" title="${escapeHtml(s.t)}"><span>${s.ico}</span><b>${i + 1}</b><small>${escapeHtml(s.t)}</small></button>`;
  }).join('')}</div>`;
}
function rehBriefing() {
  const f = REH_FORMATS[reh.fmt], tp = REH_TOPICS[reh.topic], tm = REH_TIMES[reh.time];
  return `At ${tm.h}:${pad2(tm.m)}, you have ${f.long} with ${reh.people.map(k => PERSON[k][0] + ' (' + REH_ROLE[k] + ')').join(', ').replace(/, ([^,]*)$/, ' and $1')}. The topic is “${tp.title}”. You are the chair. Your goal: ${tp.goal}.`;
}
function rehSetup() {
  const f = REH_FORMATS[reh.fmt], tp = REH_TOPICS[reh.topic], tm = REH_TIMES[reh.time];
  const card = (k, label, ico, val, fr) => `<div class="reel"><small>${label}</small><span class="reel-ico">${ico}</span><b>${val}</b><span class="fr">${fr}</span><button type="button" data-reh="reroll" data-n="${k}">🎲 Roll again</button></div>`;
  $('rehBox').innerHTML = `
    <div class="reh-setup-head"><div class="kicker">STEP 0 · SET THE SCENE</div><button type="button" class="primary" data-reh="rollall">🎲 Roll all the dice</button></div>
    <div class="reels">${card('fmt', 'FORMAT', f.ico, f.en, f.fr)}
      ${card('people', 'WHO IS THERE', '👥', reh.people.map(k => SPEAKERS[k].name).join(' · '), reh.people.map(k => escapeHtml(REH_ROLE[k])).join(' · '))}
      ${card('topic', 'TOPIC', tp.ico, escapeHtml(tp.title), escapeHtml(tp.fr))}
      ${card('time', 'TIME', '🕓', `${tm.h}:${pad2(tm.m)} · 1 hour`, tm.greet)}</div>
    <div class="roulette-card reh-brief"><span class="kicker">YOUR BRIEFING</span><h4>${escapeHtml(rehBriefing())}</h4>
      <div class="reh-facts"><span>📌 Key fact: ${escapeHtml(rehFill('{fact}'))}</span><span>✅ You recommend: ${escapeHtml(rehFill('{optA}'))} (${escapeHtml(tp.pro)})</span><span>↔ The other option: ${escapeHtml(rehFill('{optB}'))}</span></div>
      <p><b>What will you say first?</b> Think about it for ten seconds… then start the meeting.</p></div>
    <div class="pool-title">How do you want to rehearse?</div>
    <div class="mode-row" role="group" aria-label="Way to rehearse">
      <button type="button" data-reh="mode" data-n="guided" class="${reh.mode === 'guided' ? 'active' : ''}" aria-pressed="${reh.mode === 'guided'}"><b>🧭 Guided</b><small>The three levels of help are open from the start.</small></button>
      <button type="button" data-reh="mode" data-n="challenge" class="${reh.mode === 'challenge' ? 'active' : ''}" aria-pressed="${reh.mode === 'challenge'}"><b>🔥 Challenge</b><small>Speak first. The help opens after you have spoken.</small></button>
      <button type="button" data-reh="mode" data-n="flow" class="${reh.mode === 'flow' ? 'active' : ''}" aria-pressed="${reh.mode === 'flow'}"><b>🎬 Non-stop</b><small>No help at all: the whole meeting, one step after the other.</small></button>
    </div>
    <div class="inline-actions"><button type="button" class="primary" data-reh="start">${f.k === 'room' ? '🚪 Walk into the room' : '📞 Join the meeting'} →</button><span class="micro">${state.counts['reh-runs'] ? `Meetings rehearsed so far: <b>${state.counts['reh-runs']}</b>` : 'Ten steps · about 20 minutes'}</span></div>`;
}
function rehClock() {
  const tm = REH_TIMES[reh.time], min = tm.h * 60 + tm.m - 2 + Math.round(reh.i * 62 / REH_STEPS.length);
  return `${pad2(Math.floor(min / 60))}:${pad2(min % 60)}`;
}
function rehStep() {
  const st = REH_STEPS[reh.i], x = rehCur(), f = REH_FORMATS[reh.fmt], who = rehWho(x.who);
  const locked = reh.mode === 'flow' || (reh.mode === 'challenge' && !reh.spoken);
  const tiles = [...reh.people, 'L'].map((k, n) => `<div class="tile-p ${reh.rolled && k === who ? 'talking' : ''} ${k === 'L' ? 'turn' : ''}">${faceSvg(k, reh.rolled && k === who ? 'ok' : k === 'L' && reh.spoken ? 'happy' : 'ok')}<span>${k === 'L' ? 'You' : SPEAKERS[k].name}${f.k === 'hybrid' && n === 0 ? ' · 💻 online' : ''}</span></div>`).join('');
  const die = `<span class="die ${reh.rolling ? 'rolling' : ''}" id="rehDie">${dieSvg((reh.pick[reh.i] ?? 0) % 6 + 1)}</span>`;
  const cue = !reh.rolled ? `<div class="caption reh-wait"><small>STEP ${reh.i + 1} · ${escapeHtml(st.t.toUpperCase())}</small><p>Roll the dice to see what happens…</p><button type="button" class="primary roll-btn" data-reh="roll">🎲 Roll the dice</button></div>`
    : `<div class="caption ${reh.i === 7 ? 'alert' : ''}" aria-live="polite"><small>${who ? SPEAKERS[who].name + ' says' : 'What happens'}</small><p>${who ? '“' + escapeHtml(rehFill(x.say)) + '”' : '<i>' + escapeHtml(rehFill(x.say)) + '</i>'}</p><p class="fr">${escapeHtml(rehFill(x.fr))}</p><button type="button" class="listen" data-reh="say">▶ Listen</button></div>`;
  let body = '';
  if (reh.rolled) {
    const helpBtn = (n, ico, label) => `<button type="button" data-reh="help" data-n="${n}" class="${reh.help >= n ? 'active' : ''}" ${locked ? 'disabled' : ''}>${ico} ${label}</button>`;
    body = `<h4>Your turn: ${escapeHtml(rehFill(x.task))}</h4>
      ${reh.mode === 'flow' ? '' : `<div class="help-ladder"><span class="micro">${locked ? '🔒 Speak first — the help opens afterwards.' : 'Need help? Open one level at a time:'}</span>
        <div class="seg">${helpBtn(1, '💡', 'Level 1 · How to start')}${helpBtn(2, '🧩', 'Level 2 · Sentence starters')}${helpBtn(3, '✅', 'Level 3 · Full answer')}</div>
        ${reh.help >= 1 && !locked ? `<ol class="reh-plan">${x.plan.map(([en, fr]) => `<li><b>${escapeHtml(rehFill(en))}</b> <span class="fr">${escapeHtml(rehFill(fr))}</span></li>`).join('')}</ol>` : ''}
        ${reh.help >= 2 && !locked ? `<div class="sim-use">${x.start.map(s => `<span>${escapeHtml(rehFill(s))}</span>`).join('')}</div>` : ''}
        ${reh.help >= 3 && !locked ? `<div class="tabs reh-lvl"><button type="button" data-reh="lvl" data-n="simple" class="${reh.lvl === 'simple' ? 'active' : ''}">Simple · A2+</button><button type="button" data-reh="lvl" data-n="strong" class="${reh.lvl === 'strong' ? 'active' : ''}">Stronger · B1</button></div>
          <div class="built" id="rehModel"><div>${escapeHtml(rehFill(x[reh.lvl]))} <button type="button" class="listen tiny" data-say="${escapeHtml(rehFill(x[reh.lvl]).replace(/…/g, ', '))}" aria-label="Listen to the full answer">▶</button></div></div>
          <button type="button" class="small" data-reh="hide">🙈 Hide everything and say it again in my own words</button>` : ''}
      </div>`}
      <div class="speak-box"><b>🎙 Speak now — about ${x.sec} seconds.</b>
        <div class="inline-actions"><button type="button" class="small" id="rehTimer">⏱ Start ${x.sec} s</button><span class="timer-chip" id="rehClock">${mmss(x.sec)}</span>
        ${reh.spoken ? '' : '<button type="button" class="primary" data-reh="spoken">✓ I’ve spoken</button>'}<button type="button" class="small" data-reh="roll">🎲 Another situation</button></div></div>
      ${reh.spoken ? `<div class="twist reh-more"><b>➕ KEEP TALKING · TISHA CONTINUES</b>${escapeHtml(rehFill(x.more))} <button type="button" class="listen tiny" data-reh="more" aria-label="Listen">▶</button><p class="micro">Answer this too. Then react once more if you can!</p></div>
        <div class="rate-row"><b>How did it feel?</b><button type="button" data-reh="rate" data-n="0">★★★ I’ve got it</button><button type="button" data-reh="rate" data-n="1">★★ Almost</button><button type="button" data-reh="rate" data-n="2">↻ Again later</button></div>` : ''}`;
  }
  $('rehBox').innerHTML = `${rehMap()}
    <div class="sim-top"><button type="button" class="small" data-reh="setup">← Change the scene</button><span class="micro">${escapeHtml(REH_TOPICS[reh.topic].title)} · ${REH_FORMATS[reh.fmt].ico} ${REH_FORMATS[reh.fmt].en} · ${{guided:'🧭 Guided', challenge:'🔥 Challenge', flow:'🎬 Non-stop'}[reh.mode]}</span></div>
    <div class="call ${f.k === 'room' ? 'room' : ''}"><div class="call-bar"><span>${f.k === 'room' ? '🏢 IN THE ROOM' : '<i class="rec"></i> LIVE'} · STEP ${reh.i + 1} / ${REH_STEPS.length} · ${st.ico} ${escapeHtml(st.t)}</span><span class="call-clock">${rehClock()}</span></div>
      <div class="tiles-call">${tiles}</div><div class="reh-cue">${die}${cue}</div></div>
    <div class="sim-turn">${body}</div>`;
  if (reh.rolled) {
    reh.timer = makeTimer('rehClock', 'rehTimer', `⏱ Start ${x.sec} s`, x.sec, () => toast('Time! Finish your sentence.'));
    $('rehTimer').addEventListener('click', () => reh.timer.toggle());
  }
}
function rehGo(i) {
  reh.timer?.reset();
  reh.i = i; reh.help = 0; reh.spoken = false; reh.rolled = false;
  reh.view = 'step'; rehShow();
}
function rehRoll() {
  if (reh.rolling) return;
  reh.timer?.reset();
  const pool = rehPool(reh.i);
  const prev = reh.pick[reh.i];
  let n = Math.floor(Math.random() * pool.length);
  if (pool.length > 1 && n === prev) n = (n + 1) % pool.length;
  reh.rolling = true; reh.rolled = false; reh.help = 0; reh.spoken = false;
  rehShow(false);
  let k = 0;
  const spin = setInterval(() => {
    const d = $('rehDie');
    if (d) d.innerHTML = dieSvg(Math.floor(Math.random() * 6) + 1);
    if (++k >= 9) {
      clearInterval(spin);
      reh.pick[reh.i] = n; reh.rolling = false; reh.rolled = true;
      rehShow(false);
      if ($('rehAuto')?.checked) rehSay(rehCur().say, rehWho(rehCur().who));
    }
  }, 75);
}
function rehSay(text, who) {
  const t = rehFill(text).replace(/^\w+: /, '');
  speak(t, null, who ? {...speakerOpts(who), keepQueue:false} : {});
}
function rehNext() {
  const order = reh.only || REH_STEPS.map((_, i) => i);
  const at = order.indexOf(reh.i);
  if (at >= 0 && at < order.length - 1) { rehGo(order[at + 1]); return; }
  reh.timer?.reset();
  if (!reh.only && reh.rated.filter(r => r != null).length === REH_STEPS.length) {
    state.counts['reh-runs'] = (state.counts['reh-runs'] || 0) + 1;
    setResult('reh', true);
  }
  reh.view = 'end'; rehShow();
}
function rehEnd() {
  const n = r => reh.rated.filter(x => x === r).length;
  const again = REH_STEPS.map((_, i) => i).filter(i => reh.rated[i] === 2 || reh.rated[i] === 1);
  const missing = REH_STEPS.map((_, i) => i).filter(i => reh.rated[i] == null);
  $('rehBox').innerHTML = `${rehMap()}
    <div class="end-hero"><div class="end-stars"><span class="stars">${'★'.repeat(Math.max(1, Math.round(3 * n(0) / REH_STEPS.length)))}<i>${'★'.repeat(3 - Math.max(1, Math.round(3 * n(0) / REH_STEPS.length)))}</i></span></div>
      <h3>${missing.length ? 'Good rehearsal!' : 'You chaired the whole meeting!'}</h3>
      <p>★★★ ${n(0)} steps · ★★ ${n(1)} · ↻ ${n(2)}${missing.length ? ` · ${missing.length} not played yet` : ''}. ${n(0) >= 8 ? 'You’re ready for the real thing.' : 'Replay the steps marked ↻ or ★★, then roll a brand-new meeting.'}</p></div>
    <div class="two"><div class="role-card you"><div class="kicker">YOUR MEETING · STEP BY STEP</div><div class="ways">${REH_STEPS.map((s, i) => reh.pick[i] == null ? '' : `<div class="way"><b>${['✓', '≈', '↻'][reh.rated[i]] || '·'} ${i + 1}. ${escapeHtml(s.t)}</b><button type="button" class="listen tiny" data-say="${escapeHtml(rehFill(rehPool(i)[reh.pick[i]].strong).replace(/…/g, ', '))}" aria-label="Listen to the full answer">▶</button><div class="fr" style="flex-basis:100%">${escapeHtml(rehFill(rehPool(i)[reh.pick[i]].strong))}</div></div>`).join('')}</div></div>
      <div><div class="role-card tisha"><div class="kicker">WHAT NEXT?</div><p class="micro">The best rehearsal is a new one: same steps, new dice.</p></div>
        <div class="inline-actions">${again.length ? `<button type="button" class="primary" data-reh="again">↻ Replay ${again.length} step${again.length > 1 ? 's' : ''}</button>` : ''}
          <button type="button" class="primary" data-reh="samescene">🎲 Same people, new situations</button>
          <button type="button" class="small" data-reh="newscene">🎲 A brand-new meeting</button>
          <button type="button" class="small" data-reh="flowrun">🎬 Now non-stop, no help</button>
          <button type="button" class="small" data-reh="copy">⧉ Copy my meeting script (Google Docs)</button></div></div></div>`;
}
function rehText() {
  return ['DRESS REHEARSAL · ' + REH_TOPICS[reh.topic].title.toUpperCase(), rehBriefing(), '',
    ...REH_STEPS.flatMap((s, i) => {
      if (reh.pick[i] == null) return [];
      const x = rehPool(i)[reh.pick[i]];
      return [`${i + 1}. ${s.t.toUpperCase()}`, `Situation: ${rehFill(x.say)}`, `How to start: ${x.plan.map(p => rehFill(p[0])).join(' → ')}`, `Simple (A2+): ${rehFill(x.simple)}`, `Stronger (B1): ${rehFill(x.strong)}`, ''];
    })].join('\n');
}
function setupRehearsal() {
  rehRollContext();
  rehShow(false);
  $('rehBox').addEventListener('click', e => {
    const b = e.target.closest('[data-reh]');
    if (!b) return;
    const a = b.dataset.reh, n = b.dataset.n;
    const x = reh.view === 'step' && reh.rolled ? rehCur() : null;
    if (a === 'rollall') { rehRollContext(); rehShow(false); }
    if (a === 'reroll') { rehRollContext(n); rehShow(false); }
    if (a === 'mode') { reh.mode = n; rehShow(false); }
    if (a === 'start') { reh.pick = []; reh.rated = []; reh.only = null; rehGo(0); }
    if (a === 'setup') { reh.timer?.reset(); speakQueueId++; window.speechSynthesis?.cancel(); reh.view = 'setup'; rehShow(); }
    if (a === 'go') { reh.only = null; rehGo(Number(n)); }
    if (a === 'roll') rehRoll();
    if (a === 'say' && x) rehSay(x.say, rehWho(x.who));
    if (a === 'more' && x) rehSay(x.more, rehMoreWho(x.more));
    if (a === 'help') { reh.help = Math.max(reh.help, Number(n)); rehShow(false); }
    if (a === 'lvl') { reh.lvl = n; rehShow(false); }
    if (a === 'hide') { reh.help = 0; rehShow(false); toast('Now say it again, in your own words!'); }
    if (a === 'spoken') { reh.timer?.reset(); reh.spoken = true; rehShow(false); }
    if (a === 'rate') { reh.rated[reh.i] = Number(n); save(); rehNext(); }
    if (a === 'again') { reh.only = REH_STEPS.map((_, i) => i).filter(i => reh.rated[i] === 1 || reh.rated[i] === 2); rehGo(reh.only[0]); }
    if (a === 'samescene') { reh.pick = []; reh.rated = []; reh.only = null; rehGo(0); }
    if (a === 'newscene') { rehRollContext(); reh.view = 'setup'; rehShow(); }
    if (a === 'flowrun') { reh.mode = 'flow'; reh.pick = []; reh.rated = []; reh.only = null; rehGo(0); }
    if (a === 'copy') copyText(rehText());
  });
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
  $('simScore').textContent = `${MEETINGS.filter(m => r('sim-' + m.id) === true).length} / ${MEETINGS.length} meetings · ${MEETINGS.reduce((a, m) => a + simStars(m.id), 0)} / ${MEETINGS.length * 3} ★`;
  $('hotScore').textContent = hot.on ? `${hot.got} / ${hot.i}` : r('hotseat') === true ? '✓ played' : 'not played';
  $('mixScore').textContent = `${state.counts?.mixer || 0} played`;
  $('rehScore').textContent = `${state.counts?.['reh-runs'] || 0} meeting${state.counts?.['reh-runs'] === 1 ? '' : 's'} rehearsed`;
  $('bingoScore').textContent = r('bingo') === true ? '✓ bingo!' : 'no bingo yet';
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
  const fields = [['Invitation email draft','inviteDraft'],['Speaking keywords','speechDraft'],['My five best sentences','bestLines'],['Trainer notes: corrections and new words','liveNotes'],['Learner reflections','reflection']];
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
  setupRoom();
  setupRehearsal();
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
