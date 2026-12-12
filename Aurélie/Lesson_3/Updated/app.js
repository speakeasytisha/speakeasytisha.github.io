'use strict';
/* =====================================================================
   Aurélie · Lesson 03 · The International Fleet Challenge
   SpeakEasyTisha · CFL Welcome — interactive engine
   ===================================================================== */
const $ = id => document.getElementById(id);
const KEY = 'aurelie_lesson_03_fleet_challenge_v2';

/* ---------------- DATA: VOCABULARY [EN, FR, definition, example, icon] ---------------- */
const vocab = {
  'Checking information': [
    ['check / verify','vérifier','Make sure that information is correct.','I verify the invoice before approval.','🔎'],
    ['fleet report','rapport de flotte','A document with information about a group of vehicles.','The updated fleet report is ready.','📊'],
    ['vehicle record','fiche véhicule','Stored information about one vehicle.','I update the vehicle record.','🚗'],
    ['reference number','numéro de référence','A code that identifies an item or a file.','Could you confirm the reference number?','#️⃣'],
    ['figure / amount','chiffre / montant','A number, or a sum of money.','The amount on the invoice is different.','💶'],
    ['accurate','exact, précis','Correct, with no errors.','We need accurate vehicle data.','🎯']],
  'Problems & discrepancies': [
    ['discrepancy','écart, différence','A difference between two things that should agree.','I noticed a discrepancy in the figures.','⚖️'],
    ['mismatch','incohérence','Two things that do not correspond.','There is a mismatch between the records.','🧩'],
    ['additional fee','frais supplémentaires','An extra charge added to a price.','An additional fee appears on the invoice.','➕'],
    ['applied in error','appliqué par erreur','Added or used by mistake.','The fee was applied in error.','⚠️'],
    ['outstanding','en attente, non résolu','Not yet finished, answered or paid.','Two requests are still outstanding.','⏳'],
    ['corrected invoice','facture corrigée','A new invoice with the error fixed.','The supplier will issue a corrected invoice.','🧾']],
  'Polite questions': [
    ['Could you confirm…?','Pourriez-vous confirmer… ?','A polite request for confirmation.','Could you confirm which amount is correct?','🙏'],
    ['Would you mind checking…?','Cela vous dérangerait-il de vérifier… ?','Very polite request + verb-ing.','Would you mind checking the latest report?','🤝'],
    ['Could you clarify…?','Pourriez-vous préciser… ?','Ask for an explanation.','Could you clarify the service fee?','💬'],
    ['Have you had a chance to…?','Avez-vous eu l’occasion de… ?','Ask if someone has had time to do something.','Have you had a chance to review my email?','⌛'],
    ['Just to confirm…','Juste pour confirmer…','Check that you both understand the same thing.','Just to confirm, you will reply tomorrow.','✅'],
    ['Could you get back to me…?','Pourriez-vous me recontacter… ?','Ask for an answer later.','Could you get back to me by Friday?','📲']],
  'Actions & follow-up': [
    ['follow up on','faire le suivi de','Check the progress of a situation.','I will follow up on the outstanding request.','🔁'],
    ['look into','examiner, étudier','Investigate a possible problem.','I will look into the discrepancy.','🕵️'],
    ['get back to (someone)','recontacter','Reply to someone later.','I will get back to you tomorrow.','↩️'],
    ['send over','transmettre, envoyer','Send something (informal, at work).','I will send over the report.','📤'],
    ['hold the invoice','mettre la facture en attente','Wait before processing an invoice.','We should hold the invoice until tomorrow.','✋'],
    ['approve / approval','approuver / approbation','Accept something as correct.','We should not approve the invoice yet.','👍']],
  'Connectors & explanations': [
    ['first / then / finally','d’abord / ensuite / enfin','Put actions in a logical order.','First I check, then I compare, and finally I reply.','🔢'],
    ['because','parce que','+ subject + verb: gives a reason.','I called because the figure was unclear.','❓'],
    ['because of','à cause de','+ noun: gives a cause.','There was a delay because of the missing file.','📎'],
    ['although','bien que, même si','+ subject + verb: contrast.','Although it looks correct, I will check again.','↔️'],
    ['however','cependant','New sentence + comma: contrast.','The total looks correct. However, the fee is unusual.','🔀'],
    ['therefore / as a result','donc / par conséquent','Introduce a logical result.','The fee was incorrect. Therefore, we will wait.','➡️']],
  'Professional updates': [
    ['I’ve noticed…','J’ai remarqué…','Introduce a problem you have seen.','I’ve noticed a difference in the amounts.','👀'],
    ['According to our records…','Selon nos données…','Refer to a source of information.','According to our records, the total is €420.','🗂'],
    ['The supplier has confirmed…','Le fournisseur a confirmé…','Report new confirmed information.','The supplier has confirmed the mistake.','📣'],
    ['I recommend…','Je recommande…','Suggest a suitable action (+ -ing).','I recommend waiting for the updated document.','💡'],
    ['I’ll keep you updated.','Je vous tiendrai au courant.','Promise future information.','I’ll keep you updated as soon as I hear back.','🔔'],
    ['Please find attached…','Veuillez trouver ci-joint…','Introduce an email attachment.','Please find attached the updated report.','📎']]
};

/* ---------------- DATA: MCQ  {q, o:[options], a:answer, why, say?} ---------------- */
const Q = (q, o, a, why, say) => ({q, o, a, why, say});
const quiz = {
  recapQ: [
    Q('A visitor asks: “What do you do?”', ['I’m a Fleet Accountant at FIE.','I’m doing a Fleet Accountant.','I do accounting of fleet at FIE.'], 'I’m a Fleet Accountant at FIE.', 'Job = be + a/an + job title.'),
    Q('Our team ___ with drivers, clients and suppliers every day.', ['works','work','working'], 'works', 'Team = it → present simple + -s.'),
    Q('Who is responsible ___ the lease invoices?', ['for','of','to'], 'for', 'responsible FOR something (≠ responsable de).'),
    Q('Choose the polite way to give an opinion.', ['I think we could improve the process.','The process is bad.','You are wrong about the process.'], 'I think we could improve the process.', 'I think + could = an opinion that sounds constructive.'),
    Q('“How many people work in your department?” — “There ___ twelve people.”', ['are','is','have'], 'are', 'There are + plural.')
  ],
  g1Q: [
    Q('I usually ___ the lease invoices on Mondays.', ['check','am checking','checks'], 'check', 'usually + on Mondays = routine → present simple.'),
    Q('Sorry, I can’t talk — I ___ a supplier right now.', ['am calling','call','calls'], 'am calling', 'right now → am + verb-ing.'),
    Q('My manager ___ the monthly report every Friday.', ['sends','send','is send'], 'sends', 'he/she + present simple → add -s.'),
    Q('___ you working on the FL-204 file at the moment?', ['Are','Do','Is'], 'Are', 'at the moment + you → Are you …-ing?'),
    Q('I ___ what you mean.', ['understand','am understanding','understands'], 'understand', 'understand is a state verb → no -ing.')
  ],
  g2Q: [
    Q('I ___ the corrected invoice. Here it is!', ['’ve just received','just receive','received yesterday'], '’ve just received', 'just + result now → have + past participle.'),
    Q('We ___ the report yesterday afternoon.', ['sent','have sent','has sent'], 'sent', 'yesterday = finished time → past simple.'),
    Q('___ the supplier replied yet?', ['Has','Did','Have'], 'Has', 'the supplier = he/she/it → Has … yet?'),
    Q('I’ve worked at FIE ___ 2019.', ['since','for','ago'], 'since', 'since + a starting point (2019, Monday). for + a duration (two years).'),
    Q('She ___ the file last Monday.', ['checked','has checked','have checked'], 'checked', 'last Monday = finished → past simple.'),
    Q('They haven’t paid the invoice ___.', ['yet','already','ago'], 'yet', 'yet = in negatives and questions, at the end.')
  ],
  g3Q: [
    Q('Could you ___ me the contract number?', ['send','to send','sending'], 'send', 'Could you + base verb (no “to”).'),
    Q('Would you mind ___ the amount again?', ['checking','check','to check'], 'checking', 'Would you mind + verb-ing.'),
    Q('Could you tell me ___?', ['where the invoice is','where is the invoice','where is it the invoice'], 'where the invoice is', 'After “Could you tell me”, use statement order: subject + verb.'),
    Q('“Would you mind calling me back?” — Best answer:', ['Not at all. I’ll call you in five minutes.','Yes, I mind. I’ll call you.','No, I wouldn’t call.'], 'Not at all. I’ll call you in five minutes.', '“Not at all” = it’s no problem = yes, I’ll do it.'),
    Q('Which email request is the most professional?', ['Could you please confirm the amount by Friday?','Confirm the amount by Friday.','You need to confirm the amount.'], 'Could you please confirm the amount by Friday?', 'Could you please + base verb = polite and clear.'),
    Q('Say no politely:', ['I’m afraid I can’t approve it yet.','No. Impossible.','I don’t want to approve it.'], 'I’m afraid I can’t approve it yet.', '“I’m afraid…” softens bad news.')
  ],
  g4Q: [
    Q('If the supplier ___ today, I’ll update the record.', ['calls','will call','call'], 'calls', 'If + present (no will).'),
    Q('When the corrected invoice ___, I’ll approve it.', ['arrives','will arrive','arrived'], 'arrives', 'When + present for the future (≠ French “quand il arrivera”).'),
    Q('We won’t pay ___ the supplier corrects the invoice.', ['unless','if','when'], 'unless', 'unless = if … not: we won’t pay if they don’t correct it.'),
    Q('If we don’t receive the file, we ___ close the case.', ['won’t','don’t','aren’t'], 'won’t', 'Result = will / won’t + base verb.'),
    Q('What will you do if the amount ___ wrong again?', ['is','will be','be'], 'is', 'if + present, even in a question.')
  ],
  g5Q: [
    Q('I called the supplier ___ the invoice was unclear.', ['because','because of','although'], 'because', 'because + subject + verb (the invoice was).'),
    Q('There was a delay ___ a missing reference.', ['because of','because','however'], 'because of', 'because of + noun (a missing reference).'),
    Q('___ the total looks correct, I’d like to double-check it.', ['Although','However','Because'], 'Although', 'Although + clause, main clause (no “but”).'),
    Q('The fee was applied in error. ___, we won’t approve the invoice.', ['Therefore','Although','Because of'], 'Therefore', 'Therefore, = result, at the start of a new sentence.'),
    Q('The system shows €420, ___ the invoice shows €470.', ['whereas','because of','so'], 'whereas', 'whereas compares two different facts.')
  ],
  g6Q: [
    Q('We ___ approve the invoice until the supplier confirms the amount.', ['shouldn’t','should to not','not should'], 'shouldn’t', 'shouldn’t + base verb.'),
    Q('Why ___ contact the supplier directly?', ['don’t we','not we','we don’t'], 'don’t we', 'Why don’t we + base verb?'),
    Q('I suggest ___ for the corrected invoice.', ['waiting','to wait','wait'], 'waiting', 'suggest + -ing (or: suggest that we wait).'),
    Q('The supplier ___ call back today, but I’m not sure.', ['might','should','must'], 'might', 'might = a possibility, not sure.'),
    Q('I recommend ___ both reports before we pay.', ['comparing','to compare','compare'], 'comparing', 'recommend + -ing.')
  ],
  morningQ: [
    Q('What must be checked before 11:00?', ['The updated fleet report','The office address','The holiday calendar'], 'The updated fleet report', 'Look for the deadline “before 11:00”.'),
    Q('Which item is linked to the German colleague?', ['Vehicle FL-204','Vehicle FL-420','Invoice AB-100'], 'Vehicle FL-204', 'Notice the vehicle reference.'),
    Q('What is the final task?', ['Send a short update','Approve a new lease','Book a meeting room'], 'Send a short update', 'The sender asks for an update after the checks.')
  ],
  discrepancyQ: [
    Q('How big is the discrepancy?', ['€50','€40','€90'], '€50', '€470 − €420 = €50.'),
    Q('Choose the most professional opening.', ['I’ve noticed a discrepancy in the figures.','You made a serious mistake!','This invoice is terrible!'], 'I’ve noticed a discrepancy in the figures.', 'Describe the difference neutrally.'),
    Q('Which phrase asks politely for verification?', ['Could you confirm the correct amount?','You must be wrong.','Why can’t you do this correctly?'], 'Could you confirm the correct amount?', 'Could you + base verb = polite request.')
  ],
  listeningQ: [
    Q('What does your colleague ask you to send?', ['The reference number and both amounts','A payment confirmation','A new vehicle request'], 'The reference number and both amounts', 'Listen for: email, reference number, two amounts.'),
    Q('Who will contact the supplier?', ['The colleague','You','No one'], 'The colleague', 'The colleague promises to confirm with the supplier.'),
    Q('When will the colleague get back to you?', ['Tomorrow morning','This evening','Next week'], 'Tomorrow morning', 'Listen for the promised time.')
  ],
  rejoinderQ: [
    Q('“Have you had a chance to check the invoice?”', ['Yes, I’ve just checked it.','Yes, I check it tomorrow.','No, I didn’t have.'], 'Yes, I’ve just checked it.', 'Have you…? → answer with the present perfect.', 'Have you had a chance to check the invoice?'),
    Q('“Would you mind sending me the two amounts?”', ['Not at all, I’ll send them now.','Yes, I mind.','No, I don’t send.'], 'Not at all, I’ll send them now.', '“Not at all” = no problem.', 'Would you mind sending me the two amounts?'),
    Q('“Sorry, the line is bad. What was the reference?”', ['Of course — it’s F, L, two, oh, four.','I don’t know the line.','Yes, it’s bad.'], 'Of course — it’s F, L, two, oh, four.', 'Repeat and spell the information.', 'Sorry, the line is bad. What was the reference?'),
    Q('“Is this a good time to talk?”', ['I’m in a meeting right now. Could I call you back in ten minutes?','Yes, it is a good time to talk is.','I talk every day.'], 'I’m in a meeting right now. Could I call you back in ten minutes?', 'right now → present continuous + polite offer.', 'Is this a good time to talk?'),
    Q('“I’m afraid the supplier hasn’t replied yet.”', ['OK. If we don’t hear back today, I’ll call them tomorrow.','OK. If they will reply, I call.','Good news, thanks!'], 'OK. If we don’t hear back today, I’ll call them tomorrow.', 'Plan the next action with if + present, will.', 'I\'m afraid the supplier hasn\'t replied yet.'),
    Q('“When will the corrected invoice arrive?”', ['The supplier says it should arrive tomorrow.','It arrived tomorrow.','Since tomorrow.'], 'The supplier says it should arrive tomorrow.', 'should = what we expect.', 'When will the corrected invoice arrive?'),
    Q('“Could you spell the supplier’s name?”', ['Sure: L-E-A-S-E-C-O.','Sure, it’s a long name.','Yes, I could.'], 'Sure: L-E-A-S-E-C-O.', 'Spell it letter by letter.', 'Could you spell the supplier\'s name, please?'),
    Q('“Thanks for your help today.”', ['You’re welcome. Speak to you soon.','Yes, it is.','Me too.'], 'You’re welcome. Speak to you soon.', 'Classic polite closing.', 'Thanks for your help today.')
  ],
  readingQ: [
    Q('Why was the invoice higher?', ['An extra service fee was included','The vehicle price doubled','The lease was renewed'], 'An extra service fee was included', 'The €50 service fee explains the total.'),
    Q('What did the supplier confirm?', ['The fee was applied in error','The original lease is €470','Payment is already approved'], 'The fee was applied in error', 'The supplier confirms the error.'),
    Q('What should happen next?', ['Wait for the corrected invoice','Approve the current invoice','Delete the vehicle record'], 'Wait for the corrected invoice', '“Please do not approve the current invoice yet.”')
  ],
  vL1: [
    Q('When should questions be sent?', ['Before four o’clock','After five o’clock','Next week'], 'Before four o’clock', 'Direct detail from the announcement.'),
    Q('What is the finance team doing?', ['Reviewing two invoices','Preparing the vehicle report','Answering questions'], 'Reviewing two invoices', '“still reviewing two invoices”.')
  ],
  vL2: [
    Q('When does the new driver start?', ['3 December','1 December','13 December'], '3 December', '“the third of December, not the first”.'),
    Q('What does Markus want?', ['An updated record and the new contract number','A new vehicle','A meeting in Frankfurt'], 'An updated record and the new contract number', 'Two requests: update + send contract number.')
  ],
  vL3: [
    Q('Which statement is missing?', ['The Belgian fuel-card statement','The German statement','All November statements'], 'The Belgian fuel-card statement', '“We’re still waiting for the Belgian one.”'),
    Q('What will they do if it doesn’t arrive by Thursday?', ['Close the month without it','Wait until December to close','Cancel the fuel cards'], 'Close the month without it', 'If it doesn’t arrive, we’ll close the month without it.')
  ],
  vR1: [
    Q('What is the main purpose of the notice?', ['To tell staff where to park during the work','To announce new company cars','To ask staff to buy electric cars'], 'To tell staff where to park during the work', 'Skim: it’s about the car parks.'),
    Q('Where should a diesel company car park?', ['In the south car park','In the north car park','Anywhere'], 'In the south car park', 'Scan for “petrol or diesel”.'),
    Q('How long will the work last?', ['About three weeks','Until 1 December','Three days'], 'About three weeks', '“expected to last three weeks”.')
  ],
  vR2: [
    Q('When are the mileage reports due?', ['This Friday','In January','Next Monday'], 'This Friday', '“due this Friday”.'),
    Q('What should drivers who changed vehicles do?', ['Include both registration numbers','Send two separate reports','Call Fleet Admin'], 'Include both registration numbers', 'Scan for “changed vehicles”.'),
    Q('What happens to late reports?', ['They are processed in January','They are refused','They are deleted'], 'They are processed in January', '“will be processed in January”.')
  ],
  vS1: [
    Q('“Could you send me the updated report?”', ['Of course, I’ll send it over right away.','Yes, I could.','I send it yesterday.'], 'Of course, I’ll send it over right away.', 'Accept + promise with will.', 'Could you send me the updated report?'),
    Q('“I’m sorry, I think there’s a mistake on my invoice.”', ['No problem, I’ll look into it straight away.','Yes, you are sorry.','It’s not my invoice, goodbye.'], 'No problem, I’ll look into it straight away.', 'Reassure + action (look into).', 'I\'m sorry, I think there\'s a mistake on my invoice.'),
    Q('“How long have you worked at FIE?”', ['For about six years.','Since six years.','I work there six years ago.'], 'For about six years.', 'for + duration. (Never “since six years”.)', 'How long have you worked at F I E?'),
    Q('“Shall we meet on Thursday to review the figures?”', ['Thursday suits me. What time?','Yes, we meet.','I review on Thursday every.'], 'Thursday suits me. What time?', 'Accept + ask a follow-up question.', 'Shall we meet on Thursday to review the figures?')
  ]
};
const boss = [
  ...[ ['I usually ___ fleet data every morning.',['check','am checking','checked'],'check','Every morning = routine → present simple.'],
  ['I ___ the latest invoice right now.',['am reviewing','review','have reviewing'],'am reviewing','Right now → am + verb-ing.'],
  ['She ___ the corrected invoice already.',['has received','have received','received yesterday'],'has received','She + has + past participle.'],
  ['___ you checked the vehicle reference yet?',['Have','Do','Are'],'Have','Have + subject + past participle … yet?'],
  ['Could you ___ the amount, please?',['confirm','to confirm','confirming'],'confirm','Could + base verb.'],
  ['Would you mind ___ the report?',['checking','check','to check'],'checking','Would you mind + -ing.'],
  ['If the report arrives, I ___ it today.',['will review','will reviewing','will reviews'],'will review','if + present, will + base verb.'],
  ['I called because ___.',['the reference was missing','of the reference was missing','the missing reference of'],'the reference was missing','because + subject + verb.'],
  ['The total looks correct. ___, I would like to check the fee.',['However','Because of','Although'],'However','However, = contrast, new sentence.'],
  ['We ___ approve the invoice until the supplier confirms.',['shouldn’t','should to not','not should'],'shouldn’t','shouldn’t + base verb.'],
  ['We sent the file ___.',['two days ago','since two days','already yesterday'],'two days ago','ago = finished time → past simple.'],
  ['I suggest ___ the supplier this afternoon.',['calling','to call','call'],'calling','suggest + -ing.'] ].map(x => Q(...x))
];

/* ---------------- DATA: SORT GAMES ---------------- */
const sorts = {
  g1Sort: {buckets: [['s','📅 Present simple'],['c','⏳ Present continuous']],
    items: [['usually','s'],['every month','s'],['on Fridays','s'],['never','s'],['always','s'],['right now','c'],['at the moment','c'],['this week','c'],['currently','c'],['today','c']]},
  g2Sort: {buckets: [['pp','⭐ Present perfect (have + pp)'],['ps','📅 Past simple (finished)']],
    items: [['already','pp'],['just','pp'],['yet','pp'],['since Monday','pp'],['so far','pp'],['yesterday','ps'],['last week','ps'],['two days ago','ps'],['in 2024','ps'],['on 17 November','ps']]},
  g3Sort: {buckets: [['ok','😊 Professional'],['no','😬 Too direct']],
    items: [['Could you send me the file?','ok'],['Would you mind checking this?','ok'],['I was wondering if you could help me.','ok'],['Could you possibly call me back?','ok'],['Send me the file now.','no'],['I need it today. Do it.','no'],['Why didn’t you send it?','no'],['You must answer today.','no']]},
  g4Sort: {buckets: [['if','❓ if'],['when','📆 when'],['unless','🚧 unless']],
    items: [['___ there is a problem, I’ll call you.','if'],['___ the fee is wrong, we’ll ask for a credit note.','if'],['The report arrives tomorrow — it’s planned. ___ it arrives, I’ll check it.','when'],['___ I finish this call, I’ll read your email.','when'],['I won’t approve it ___ you confirm the amount.','unless'],['We can’t close the month ___ we receive the Belgian statement.','unless']]},
  g5Sort: {buckets: [['r','🟦 Reason'],['res','🟨 Result'],['c','🟪 Contrast']],
    items: [['because','r'],['because of','r'],['due to','r'],['so','res'],['therefore','res'],['as a result','res'],['although','c'],['however','c'],['whereas','c'],['but','c']]},
  g6Sort: {buckets: [['p','🌫 Possibility (might)'],['o','🔀 Option (could)'],['a','👉 Advice (should)']],
    items: [['It might be a typing mistake.','p'],['The supplier may call later.','p'],['We could call them or send an email.','o'],['Alternatively, we could wait until Monday.','o'],['You should double-check the figures.','a'],['I recommend waiting for the new invoice.','a']]},
  m4Sort: {buckets: [['who','👤 WHO'],['what','📌 WHAT'],['why','❓ WHY'],['when','📆 WHEN'],['next','➡️ NEXT']],
    items: [['The supplier','who'],['An extra €50 service fee','what'],['It was applied in error','why'],['Corrected invoice tomorrow','when'],['Don’t approve the current invoice yet','next']]}
};

/* ---------------- DATA: ORDER / SEQUENCE ---------------- */
const orders = {
  orderQ: [
    'I have noticed a difference between the two amounts .',
    'Could you confirm which figure is correct ?',
    'If the invoice arrives tomorrow , I will check it .'],
  vW1: [
    'The invoice was late , so we couldn’t close the month .',
    'I called the supplier because the amount was wrong .',
    'If the file arrives today , I’ll send it to you .',
    'Although the report is ready , two invoices are still missing .']
};
const sequences = {
  seqQ: ['I’d like to give you a quick update on vehicle FL-204.',
    'We noticed a €50 difference between our system and the invoice.',
    'The supplier has confirmed that the fee was applied in error.',
    'So I recommend waiting for the corrected invoice before we approve it.']
};

/* ---------------- DATA: FIGURES HOTLINE ---------------- */
const numbers = [
  {say:'The total is four hundred and seventy euros.', ans:['470','470.00'], show:'€470'},
  {say:'The vehicle reference is F, L, two, oh, four.', ans:['FL204'], show:'FL-204', ref:true},
  {say:'The amount is one thousand, two hundred and fifty euros fifty.', ans:['1250.50','1,250.50','1250.5'], show:'€1,250.50', dec:true},
  {say:'The service fee is thirty euros. Thirty.', ans:['30','30.00'], show:'€30 (thirTY, not thirTEEN)'},
  {say:'The contract number is L, C, three, three, eight, one.', ans:['LC3381'], show:'LC-3381', ref:true},
  {say:'We have a discount of fifteen per cent.', ans:['15','15%'], show:'15%'},
  {say:'The monthly allowance is two thousand five hundred kilometres.', ans:['2500','2,500','2500KM','2,500KM'], show:'2,500 km'},
  {say:'The new driver starts on the third of December.', ans:['3/12','03/12','3DECEMBER','DECEMBER3','3RDDECEMBER','03.12','3.12','3DEC','DEC3','12/3','12/03'], show:'3 December (3/12)'}
];

/* ---------------- DATA: DETECTIVE ---------------- */
const detective = [
  ['Vehicle reference','FL-317','FL-317'],
  ['Driver','J. Weber','J. Weber'],
  ['Contract number','LC-3381','LC-3318','The contract number is LC-3381 in our system, whereas the invoice shows LC-3318. Could you check it?'],
  ['Period','November 2026','November 2026'],
  ['Contract end','31 August 2027','31 August 2028','Our records show that the contract ends on 31 August 2027, but the invoice says 2028.'],
  ['Monthly lease (excl. VAT)','€385.00','€385.00'],
  ['Insurance','included','included'],
  ['Service fee','—','€35.00','I’ve noticed a €35 service fee on the invoice. It isn’t in our system — could you clarify it?'],
  ['Total (excl. VAT)','€385.00','€420.00','As a result, the total is €420 instead of €385.']
];

/* ---------------- DATA: AUDIO SCRIPTS ---------------- */
const callScript = [
  [0,'Hi, I’m calling about vehicle F L two oh four. Have you had a chance to check the invoice?'],
  [1,'Yes, I’ve checked it. There seems to be a difference between the invoice and the system.'],
  [0,'I see. Could you email me the reference number and the two amounts?'],
  [1,'Of course. I’ll send the details this afternoon. Could you confirm the correct amount with the supplier?'],
  [0,'Yes, I’ll get back to you tomorrow morning.']];
const labAudio = [
  [[0,'The updated vehicle report is ready, but the finance team is still reviewing two invoices. Please send your questions before four o’clock so we can reply today.']],
  [[1,'Hi, it’s Markus from the Frankfurt office. I’m calling about the driver change for vehicle F L five one two. The new driver starts on the third of December, not the first. Could you update the record and send me the new contract number? Thanks.']],
  [[0,'Have we received all the fuel card statements for November?'],[1,'Almost. We’re still waiting for the Belgian one.'],[0,'OK. If it doesn’t arrive by Thursday, we’ll close the month without it and add it in December.']]];

const badgesDef = {
  recap:['⚡','Warm Start'], memory:['🃏','Memory Master'], figures:['🔢','Figures Expert'], toolkit:['🧰','Toolkit Complete'],
  boss:['🐉','Dragon Slayer'], detective:['🕵️','Detective'], call:['📞','Call Pro'], exam:['🎯','Exam Ready']};
const levels = [[0,'Trainee'],[150,'Assistant'],[350,'Specialist'],[600,'Expert'],[900,'Fleet Champion ⭐']];
const surveyItems = [['clear','The lesson was clear · La séance était claire'],['useful','Useful for my job · Utile pour mon travail'],['fun','I enjoyed the games · J’ai aimé les jeux'],['confident','I feel more ready for VTEST · Je me sens plus prête pour le VTEST']];

/* ---------------- STATE ---------------- */
let S = {f:{}, a:{}, xp:0, badges:[], sorts:{}, orders:{}, nums:{}, det:[], detWrong:0, mem:[], survey:{}, boss:false, plays:{}};
const truth = {}, sectionKeys = {}, ruleKeys = {};
let streak = 0;
function save(){ try{ S.f = readFields(); localStorage.setItem(KEY, JSON.stringify(S)); }catch(e){} }
function load(){ try{ const d = JSON.parse(localStorage.getItem(KEY)||'null'); if(d) S = Object.assign(S, d); }catch(e){} }

/* ---------------- HELPERS ---------------- */
function esc(t){ return String(t).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
function shuffle(a){ a=[...a]; for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; }
function toast(msg){ const e=$('toast'); e.textContent=msg; e.classList.add('show'); clearTimeout(toast._t); toast._t=setTimeout(()=>e.classList.remove('show'),2800); }
const exam = () => $('mode').value === 'exam';
function sectionOf(el){ const s = el.closest('[data-section]'); return s ? s.dataset.section : 'other'; }
function register(el, key){ const s = sectionOf(el); (sectionKeys[s] = sectionKeys[s] || new Set()).add(key); const r = el.closest('.gpanel'); if(r) (ruleKeys[r.id] = ruleKeys[r.id] || new Set()).add(key); }
function isDone(key){ return S.a[key] && S.a[key].ok; }

/* ---------------- SPEECH ---------------- */
let voices = [];
function loadVoices(){ if('speechSynthesis' in window) voices = speechSynthesis.getVoices(); }
function pickVoices(){
  const lang = $('accent').value;
  let v = voices.filter(x => x.lang.replace('_','-') === lang);
  if(!v.length) v = voices.filter(x => x.lang.toLowerCase().startsWith('en'));
  return v;
}
function utter(text, who=0){
  const u = new SpeechSynthesisUtterance(text.replace(/€(\d)/g,'$1 euros '));
  u.lang = $('accent').value; u.rate = +$('speed').value;
  const v = pickVoices(); if(v.length){ u.voice = v[who % v.length]; }
  if(v.length < 2) u.pitch = who ? 0.85 : 1.15;
  return u;
}
function speak(text){ speakSeq([[0,text]]); }
function speakSeq(lines, onend){
  if(!text_ok()) return;
  speechSynthesis.cancel();
  lines.forEach(([who,t],i) => { const u = utter(t, who); if(i === lines.length-1 && onend) u.onend = onend; u.onerror = () => {}; speechSynthesis.speak(u); });
}
function text_ok(){ if(!('speechSynthesis' in window)){ toast('Audio is not available in this browser.'); return false; } return true; }
function stopSpeech(){ if('speechSynthesis' in window) speechSynthesis.cancel(); const p=$('playStatus'); if(p) p.textContent='Stopped.'; }
function speakValue(id){ const n=$(id); if(n && n.value.trim()) speak(n.value); else toast('Write something first ✍'); }
function playOnce(id, fn){ if(exam() && S.plays[id]){ toast('Exam mode: one listen only — like the real VTEST.'); return; } S.plays[id]=(S.plays[id]||0)+1; save(); fn(); }
function playListening(){ playOnce('call', () => { $('playStatus').textContent='▶ Playing…'; speakSeq(callScript, () => $('playStatus').textContent='✓ Finished. Answer the questions.'); }); }
function playLab(i){ playOnce('lab'+i, () => speakSeq(labAudio[i])); }

/* ---------------- XP, BADGES, SCORE ---------------- */
function addXP(n){ S.xp += n; renderXP(); pop('+'+n+' XP'); }
function pop(t){ const p=document.createElement('div'); p.className='xp-pop'; p.textContent=t; document.body.appendChild(p); setTimeout(()=>p.remove(),1200); }
function badge(id){ if(S.badges.includes(id)) return; S.badges.push(id); save(); renderXP(); confetti(); toast('🏅 New badge: '+badgesDef[id][0]+' '+badgesDef[id][1]+'!'); }
function renderXP(){
  $('xpNum').textContent = S.xp;
  let cur = levels[0], next = null;
  levels.forEach((l,i) => { if(S.xp >= l[0]){ cur = l; next = levels[i+1]; } });
  $('levelName').textContent = cur[1];
  $('xpFill').style.width = next ? Math.min(100, Math.round(100*(S.xp-cur[0])/(next[0]-cur[0]))) + '%' : '100%';
  const html = Object.entries(badgesDef).map(([id,[ic,name]]) => `<span class="badge ${S.badges.includes(id)?'on':''}" title="${esc(name)}">${ic}<small>${esc(name)}</small></span>`).join('');
  $('badgeShelf').innerHTML = html; $('badgeShelf2').innerHTML = html;
}
function updateScore(){
  const keys = Object.keys(S.a).filter(k => truth[k]);
  const first = keys.filter(k => S.a[k].first).length;
  $('score').textContent = keys.length ? `✓ ${keys.filter(isDone).length} answered · 🎯 ${Math.round(100*first/keys.length)}% first try` : '0 answered';
  $('streak').textContent = streak >= 3 ? '🔥 ' + streak : '';
  $('accuracy').textContent = keys.length ? `${first} / ${keys.length} correct on the first try (${Math.round(100*first/keys.length)}%)` : 'No answers checked yet';
  $('progressFill').style.width = keys.length ? Math.round(100*first/keys.length)+'%' : '0%';
  // section progress
  document.querySelectorAll('#routeMap a').forEach(a => {
    const set = sectionKeys[a.dataset.sec]; let pct = 0;
    if(set && set.size){ pct = Math.round(100*[...set].filter(isDone).length/set.size); }
    else if(a.dataset.sec === 'reflect'){ pct = S.survey && Object.keys(S.survey).length ? 100 : 0; }
    a.querySelector('em').style.width = pct+'%'; a.classList.toggle('complete', pct === 100);
  });
  document.querySelectorAll('.gtabs button').forEach(b => {
    const set = ruleKeys[b.dataset.tab]; let pct = 0;
    if(b.dataset.tab === 'boss') pct = S.boss ? 100 : 0;
    else if(set && set.size) pct = Math.round(100*[...set].filter(isDone).length/set.size);
    b.querySelector('em').style.width = pct+'%'; b.classList.toggle('complete', pct === 100);
  });
  checkBadges();
}
function allDone(keys){ return keys.length && keys.every(isDone); }
function checkBadges(){
  const ks = p => Object.keys(truth).filter(k => k.startsWith(p));
  if(allDone(ks('recapQ_'))) badge('recap');
  if(['g1','g2','g3','g4','g5','g6'].every(r => ruleKeys[r] && allDone([...ruleKeys[r]]))) badge('toolkit');
  if(allDone(ks('rejoinderQ_'))) badge('call');
  if(allDone(ks('num_'))) badge('figures');
  if(allDone([...ks('vL'),...ks('vR'),...ks('vW1'),...ks('vS1')])) badge('exam');
}

/* ---------------- MCQ COMPONENT ---------------- */
function renderMCQ(group){
  const host = $(group); if(!host) return;
  host.classList.add('mcq');
  host.innerHTML = quiz[group].map((it,i) => {
    const key = group+'_'+i; truth[key] = it; register(host, key);
    const opts = shuffle(it.o);
    return `<div class="question" id="box_${key}">
      <p class="qtext"><span class="qn">${i+1}</span>${it.say ? `<button class="mini listen-q" data-k="${key}" title="Listen">▶</button>` : ''}<b>${esc(it.q)}</b></p>
      <div class="opts">${opts.map(o => `<button class="opt" data-k="${key}" data-v="${esc(o)}">${esc(o)}</button>`).join('')}</div>
      <p class="qfeedback" id="fb_${key}" aria-live="polite"></p></div>`;
  }).join('');
  host.querySelectorAll('.opt').forEach(b => b.addEventListener('click', () => answer(b.dataset.k, b)));
  host.querySelectorAll('.listen-q').forEach(b => b.addEventListener('click', () => playOnce('rq_'+b.dataset.k, () => speak(truth[b.dataset.k].say))));
  quiz[group].forEach((_,i) => paintMCQ(group+'_'+i));
}
function answer(key, btn){
  const st = S.a[key] || (S.a[key] = {tries:0, wrong:[]});
  if(st.ok || st.locked) return;
  const it = truth[key], ok = btn.dataset.v === it.a;
  st.tries++;
  if(ok){ st.ok = true; st.first = st.tries === 1; streak = st.first ? streak+1 : 0; addXP(st.first ? 10 : 5); if(streak && streak % 5 === 0) toast('🔥 '+streak+' in a row — brilliant!'); }
  else { st.wrong.push(btn.dataset.v); streak = 0; if(exam()){ st.locked = true; st.ok = true; st.first = false; } }
  paintMCQ(key); save(); updateScore();
}
function paintMCQ(key){
  const st = S.a[key], box = $('box_'+key), fb = $('fb_'+key); if(!box) return;
  if(!st){ fb.textContent=''; fb.className='qfeedback'; return; }
  const it = truth[key];
  box.querySelectorAll('.opt').forEach(b => {
    b.classList.toggle('bad', st.wrong.includes(b.dataset.v));
    b.disabled = st.wrong.includes(b.dataset.v) || !!st.ok;
    b.classList.toggle('good', !!st.ok && b.dataset.v === it.a);
  });
  if(st.ok && st.locked){ fb.innerHTML = `✗ The answer was <b>${esc(it.a)}</b>. ${esc(it.why)}`; fb.className='qfeedback wrong'; }
  else if(st.ok){ fb.innerHTML = `✓ ${st.first?'Correct!':'Got it!'} <span>${esc(it.why)}</span>`; fb.className='qfeedback good'; box.classList.add('solved'); }
  else { fb.innerHTML = '↻ Not quite — try again.' + (exam() ? '' : ` <span class="hinttxt">💡 ${esc(it.why.split(/[→=:]/)[0])}…</span>`); fb.className='qfeedback wrong'; box.classList.remove('shake'); void box.offsetWidth; box.classList.add('shake'); }
}

/* ---------------- SORT COMPONENT ---------------- */
function renderSort(id){
  const host = $(id), d = sorts[id]; if(!host) return;
  const key = 'sort_'+id; truth[key] = {sort:true}; register(host, key);
  const locked = S.sorts[id] || [];
  host.className = 'sort';
  host.innerHTML = `<div class="pool" data-b="">${shuffle(d.items.map((x,i)=>i)).map(i => `<span class="chip" draggable="true" data-i="${i}" tabindex="0">${esc(d.items[i][0])}</span>`).join('')}</div>
    <div class="buckets b${d.buckets.length}">${d.buckets.map(([b,l]) => `<div class="bucket" data-b="${b}"><h5>${esc(l)}</h5><div class="drop"></div></div>`).join('')}</div>
    <div class="button-row"><button class="secondary" data-act="check">✔ Check</button><button class="secondary" data-act="reset">↺ Restart</button><span class="sort-msg"></span></div>`;
  const pool = host.querySelector('.pool'); let sel = null;
  const place = (chip, bucketEl) => { (bucketEl.dataset.b ? bucketEl.querySelector('.drop') : bucketEl).appendChild(chip); chip.classList.remove('sel','bad'); sel = null; };
  host.addEventListener('click', e => {
    const chip = e.target.closest('.chip');
    if(chip && !chip.classList.contains('ok')){ if(sel) sel.classList.remove('sel'); sel = chip; chip.classList.add('sel'); return; }
    const b = e.target.closest('.bucket, .pool');
    if(b && sel){ place(sel, b); return; }
    const act = e.target.dataset.act;
    if(act === 'check') checkSort(id, host);
    if(act === 'reset'){ host.querySelectorAll('.chip:not(.ok)').forEach(c => pool.appendChild(c)); }
  });
  host.querySelectorAll('.chip').forEach(c => { c.addEventListener('dragstart', e => { e.dataTransfer.setData('text', c.dataset.i); c.classList.add('drag'); }); c.addEventListener('dragend', () => c.classList.remove('drag')); c.addEventListener('keydown', e => { if(e.key==='Enter'||e.key===' '){ e.preventDefault(); c.click(); } }); });
  host.querySelectorAll('.bucket, .pool').forEach(b => { b.addEventListener('dragover', e => { e.preventDefault(); b.classList.add('over'); }); b.addEventListener('dragleave', () => b.classList.remove('over')); b.addEventListener('drop', e => { e.preventDefault(); b.classList.remove('over'); const c = host.querySelector(`.chip[data-i="${e.dataTransfer.getData('text')}"]`); if(c && !c.classList.contains('ok')) place(c, b); }); });
  locked.forEach(i => { const c = host.querySelector(`.chip[data-i="${i}"]`); const b = host.querySelector(`.bucket[data-b="${d.items[i][1]}"] .drop`); if(c && b){ b.appendChild(c); c.classList.add('ok'); c.draggable=false; } });
  if(S.a[key] && S.a[key].ok) host.querySelector('.sort-msg').textContent = '🏆 Complete!';
}
function checkSort(id, host){
  const d = sorts[id], key = 'sort_'+id; let wrong = 0, placed = 0;
  const pool = host.querySelector('.pool');
  host.querySelectorAll('.bucket').forEach(b => b.querySelectorAll('.chip:not(.ok)').forEach(c => {
    placed++;
    if(d.items[+c.dataset.i][1] === b.dataset.b){ c.classList.add('ok'); c.draggable=false; (S.sorts[id] = S.sorts[id] || []).push(+c.dataset.i); }
    else { wrong++; c.classList.add('bad'); setTimeout(() => { c.classList.remove('bad'); pool.appendChild(c); }, 700); }
  }));
  const msg = host.querySelector('.sort-msg');
  if(!placed){ msg.textContent = 'Place some cards first.'; return; }
  const st = S.a[key] || (S.a[key] = {tries:0, wrong:[]}); st.tries++;
  if((S.sorts[id]||[]).length === d.items.length){ if(!st.ok){ st.ok = true; st.first = st.tries === 1; addXP(20); confetti(); } msg.textContent = '🏆 Complete! Every card is in the right box.'; }
  else msg.textContent = wrong ? `❌ ${wrong} card(s) went back — look at the rule again.` : '✓ So far so good — keep going!';
  save(); updateScore();
}

/* ---------------- ORDER / SEQUENCE COMPONENT ---------------- */
function renderOrder(group, list, seq){
  const host = $(group); if(!host) return;
  host.innerHTML = list.map((s,i) => {
    const key = group+'_'+i, words = seq ? s : s.split(' ');
    truth[key] = {answer: words.join('|'), first: words[0]}; register(host, key);
    const tiles = shuffle(words.map((w,j)=>({w,j})));
    return `<div class="question order ${seq?'seq':''}" id="box_${key}"><p><b>${seq ? 'Click the sentences in the right order.' : (i+1)+'. Build the sentence.'}</b></p>
      <div class="order-result" id="chosen_${key}"></div>
      <div class="order-tiles" id="tiles_${key}">${tiles.map(t => `<button type="button" data-t="${t.j}" data-w="${esc(t.w)}">${esc(t.w)}</button>`).join('')}</div>
      <div class="button-row"><button class="secondary" onclick="checkOrder('${key}')">✔ Check</button><button class="secondary" onclick="clearOrder('${key}')">✖ Clear</button><button class="secondary guided-only" onclick="orderHint('${key}')">💡 Hint</button></div>
      <p class="qfeedback" id="fb_${key}"></p></div>`;
  }).join('');
  host.querySelectorAll('.order-tiles, .order-result').forEach(box => box.addEventListener('click', e => {
    const b = e.target.closest('button'); if(!b) return; const key = box.id.replace(/^(tiles|chosen)_/,'');
    if(S.a[key] && S.a[key].ok) return;
    (box.id.startsWith('tiles') ? $('chosen_'+key) : $('tiles_'+key)).appendChild(b); saveOrder(key);
  }));
  list.forEach((_,i) => { const key = group+'_'+i, saved = S.orders[key];
    if(saved) saved.forEach(t => { const n = $('tiles_'+key).querySelector(`[data-t="${t}"]`); if(n) $('chosen_'+key).appendChild(n); });
    if(S.a[key] && S.a[key].ok){ $('box_'+key).classList.add('solved'); $('fb_'+key).textContent='✓ Perfect!'; $('fb_'+key).className='qfeedback good'; } });
}
function saveOrder(key){ S.orders[key] = [...$('chosen_'+key).children].map(b => b.dataset.t); save(); }
function checkOrder(key){
  const words = [...$('chosen_'+key).children].map(b => b.dataset.w), fb = $('fb_'+key);
  if(!words.length) return toast('Click the tiles to build your answer.');
  const st = S.a[key] || (S.a[key] = {tries:0, wrong:[]}); if(st.ok) return;
  st.tries++;
  const ok = words.join('|') === truth[key].answer;
  if(ok){ st.ok = true; st.first = st.tries === 1; addXP(st.first ? 10 : 5); fb.textContent = '✓ Perfect!'; fb.className = 'qfeedback good'; $('box_'+key).classList.add('solved'); }
  else { fb.textContent = '↻ Not yet — check the order and try again.'; fb.className = 'qfeedback wrong'; const b=$('box_'+key); b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake'); }
  save(); updateScore();
}
function clearOrder(key){ if(S.a[key] && S.a[key].ok) return; [...$('chosen_'+key).children].forEach(n => $('tiles_'+key).appendChild(n)); saveOrder(key); $('fb_'+key).textContent=''; }
function orderHint(key){ if(exam()) return toast('Hints are off in Exam mode.'); const fb=$('fb_'+key); fb.textContent = '💡 Start with: “'+truth[key].first+'”. Find the subject, then the verb.'; fb.className='qfeedback'; }

/* ---------------- VOCAB + MEMORY ---------------- */
function renderVocab(){
  const data = vocab[$('category').value];
  $('vocabCards').innerHTML = data.map((a,i) => `<article class="vocab-item"><span class="v-ic">${a[4]}</span><h3>${esc(a[0])}</h3><p class="frhelp meaning">🇫🇷 ${esc(a[1])}</p><p>${esc(a[2])}</p><p class="ex"><i>${esc(a[3])}</i></p><button class="mini" data-v="${i}">▶ Listen</button></article>`).join('');
  $('vocabCards').querySelectorAll('[data-v]').forEach(b => b.addEventListener('click', () => { const x = data[+b.dataset.v]; speak(x[0].replace(/…/g,'')+'. '+x[3]); }));
  visibility(); startMemory();
}
function listenCategory(){ speak(vocab[$('category').value].map(x => x[0].replace(/…/g,'')+'. '+x[3]).join(' ')); }
let mem = {open:[], moves:0, pairs:0, lock:false};
function startMemory(){
  const cat = $('category').value, data = vocab[cat];
  mem = {open:[], moves:0, pairs:0, lock:false, cat};
  const cards = shuffle(data.flatMap((x,i) => [{p:i, t:x[0], l:'en', ic:x[4]}, {p:i, t:x[1], l:'fr', ic:'🇫🇷'}]));
  $('memoryGrid').innerHTML = cards.map((c,i) => `<button class="mcard" data-p="${c.p}" data-i="${i}" aria-label="Hidden card"><span class="back">?</span><span class="front ${c.l}"><i>${c.ic}</i>${esc(c.t)}</span></button>`).join('');
  $('memoryGrid').querySelectorAll('.mcard').forEach(c => c.addEventListener('click', () => flip(c)));
  $('memMoves').textContent = 0; $('memPairs').textContent = 0;
}
function flip(c){
  if(mem.lock || c.classList.contains('up')) return;
  c.classList.add('up'); mem.open.push(c);
  if(mem.open.length < 2) return;
  mem.moves++; $('memMoves').textContent = mem.moves;
  const [a,b] = mem.open;
  if(a.dataset.p === b.dataset.p){ a.classList.add('matched'); b.classList.add('matched'); mem.open = []; mem.pairs++; $('memPairs').textContent = mem.pairs;
    const x = vocab[mem.cat][+a.dataset.p]; speak(x[0].replace(/…/g,''));
    if(mem.pairs === 6){ const first = !S.mem.includes(mem.cat); if(first){ S.mem.push(mem.cat); addXP(S.mem.length === 1 ? 30 : 10); } badge('memory'); toast(`🎉 All pairs in ${mem.moves} moves!` + (mem.moves <= 9 ? ' Amazing memory!' : '')); confetti(); save(); } }
  else { mem.lock = true; setTimeout(() => { a.classList.remove('up'); b.classList.remove('up'); mem.open = []; mem.lock = false; }, 900); }
}

/* ---------------- FIGURES HOTLINE ---------------- */
function normNum(s){ return String(s).toUpperCase().replace(/[€\s]|EUROS?|KM|KILOMETRES?/g,'').replace(/ST|ND|RD|TH(?=DEC)/g,''); }
function renderNumbers(){
  const host = $('numbersLab');
  host.innerHTML = numbers.map((n,i) => { const key = 'num_'+i; truth[key] = n; register(host, key);
    return `<div class="num-row" id="box_${key}"><button class="mini" data-play="${i}">▶ Call ${i+1}</button><input id="in_${key}" placeholder="type here…" autocomplete="off" value="${esc(S.nums[key]||'')}"><button class="secondary" data-chk="${i}">Check</button><span class="qfeedback" id="fb_${key}"></span></div>`; }).join('');
  host.addEventListener('click', e => { const p = e.target.dataset.play, c = e.target.dataset.chk;
    if(p !== undefined) playOnce('num'+p, () => speak(numbers[+p].say));
    if(c !== undefined) checkNum(+c); });
  host.querySelectorAll('input').forEach(inp => inp.addEventListener('keydown', e => { if(e.key === 'Enter') checkNum(+inp.id.split('_')[2]); }));
  numbers.forEach((_,i) => { if(isDone('num_'+i)) paintNum(i); });
}
function checkNum(i){
  const key = 'num_'+i, n = numbers[i], raw = $('in_'+key).value.trim(); if(!raw) return toast('Type what you hear first.');
  S.nums[key] = raw; const st = S.a[key] || (S.a[key] = {tries:0, wrong:[]}); if(st.ok) return;
  st.tries++;
  let v = normNum(raw); if(n.ref) v = v.replace(/[-–]/g,''); if(!n.ref) v = v.replace(/,(?=\d{3}\b)/g,'');
  const ok = n.ans.map(a => normNum(a).replace(n.ref ? /[-–]/g : /,(?=\d{3}\b)/g,'')).includes(v);
  const fb = $('fb_'+key);
  if(ok){ st.ok = true; st.first = st.tries === 1; addXP(st.first ? 10 : 5); paintNum(i); }
  else { fb.className = 'qfeedback wrong';
    fb.textContent = (n.dec && /,\d{1,2}$/.test(raw)) ? '💡 Almost! In English, decimals use a POINT: 1,250.50' : (exam() ? '✗ Not quite.' : '↻ Listen again (▶) and try once more.'); }
  save(); updateScore();
}
function paintNum(i){ const key='num_'+i, fb=$('fb_'+key); fb.className='qfeedback good'; fb.textContent='✓ '+numbers[i].show; $('in_'+key).disabled = true; $('box_'+key).classList.add('solved'); }

/* ---------------- DETECTIVE ---------------- */
function renderDetective(){
  const host = $('detB'); const key = 'det'; truth[key] = {det:true}; register(host, key);
  $('detA').innerHTML = detective.map(r => `<div class="drow"><span>${esc(r[0])}</span><b>${esc(r[1])}</b></div>`).join('');
  host.innerHTML = detective.map((r,i) => `<button class="drow" data-i="${i}"><span>${esc(r[0])}</span><b>${esc(r[2])}</b></button>`).join('');
  host.addEventListener('click', e => { const b = e.target.closest('.drow'); if(!b) return; const i = +b.dataset.i;
    if(S.det.includes(i)) return;
    if(detective[i][3]){ S.det.push(i); addXP(10); paintDet(); speak(detective[i][3]); if(S.det.length === 4){ S.a[key] = {ok:true, first:S.detWrong===0, tries:1, wrong:[]}; badge('detective'); } }
    else { S.detWrong++; b.classList.remove('nope'); void b.offsetWidth; b.classList.add('nope'); $('detWrong').textContent = S.detWrong; }
    save(); updateScore(); });
  paintDet();
}
function paintDet(){
  $('detB').querySelectorAll('.drow').forEach(b => b.classList.toggle('found', S.det.includes(+b.dataset.i)));
  $('detA').querySelectorAll('.drow').forEach((b,i) => b.classList.toggle('found', S.det.includes(i)));
  $('detFound').textContent = S.det.length; $('detWrong').textContent = S.detWrong;
  $('detSentences').innerHTML = S.det.map(i => `<p>🗣 ${esc(detective[i][3])} <button class="mini" onclick="speak(detective[${i}][3])">▶</button></p>`).join('');
}

/* ---------------- BOSS BATTLE ---------------- */
let B = null;
function bossStart(){ B = {q: shuffle(boss), i:0, hp:10, lives:3}; bossRender(); }
function bossRender(){
  const host = $('bossGame');
  if(S.boss && !B){ host.innerHTML = `<div class="boss-end win"><p class="dragon">🐉💥</p><h3>Dragon defeated!</h3><p>You already won this battle. Play again for fun?</p><button onclick="bossStart()">⚔️ Play again</button></div>`; return; }
  if(!B){ host.innerHTML = `<div class="boss-end"><p class="dragon">🐉</p><h3>The Invoice Dragon is waiting…</h3><p>Hit it 10 times with correct answers before you lose 3 lives.</p><button onclick="bossStart()">⚔️ Start the battle</button></div>`; return; }
  if(B.hp <= 0){ host.innerHTML = `<div class="boss-end win"><p class="dragon">🐉💥</p><h3>Victory! You defeated the Invoice Dragon!</h3><p>Lives left: ${'❤️'.repeat(B.lives)}</p><button onclick="bossStart()">⚔️ Play again</button></div>`;
    if(!S.boss){ S.boss = true; addXP(50); badge('boss'); save(); updateScore(); } B = null; return; }
  if(B.lives <= 0 || B.i >= B.q.length){ host.innerHTML = `<div class="boss-end"><p class="dragon">🐉😏</p><h3>The dragon survived this time…</h3><p>Dragon HP left: ${B.hp}. Review the rule tabs, then try again!</p><button onclick="bossStart()">↻ Try again</button></div>`; B = null; return; }
  const it = B.q[B.i];
  host.innerHTML = `<div class="boss-hud"><span>Lives ${'❤️'.repeat(B.lives)}${'🤍'.repeat(3-B.lives)}</span><span>Question ${B.i+1}</span><div class="hp"><i style="width:${B.hp*10}%"></i><small>Dragon HP ${B.hp}/10</small></div></div>
    <div class="boss-arena"><span class="dragon" id="dragon">🐉</span></div>
    <p class="boss-q"><b>${esc(it.q)}</b></p><div class="opts">${shuffle(it.o).map(o => `<button class="opt" data-v="${esc(o)}">${esc(o)}</button>`).join('')}</div><p class="qfeedback" id="bossFb"></p>`;
  host.querySelectorAll('.opt').forEach(b => b.addEventListener('click', () => {
    if(B.answered) return; B.answered = true; const ok = b.dataset.v === it.a;
    host.querySelectorAll('.opt').forEach(x => { x.disabled = true; if(x.dataset.v === it.a) x.classList.add('good'); });
    if(ok){ B.hp--; $('dragon').classList.add('hit'); $('bossFb').innerHTML = '⚔️ Hit! '+esc(it.why); $('bossFb').className='qfeedback good'; }
    else { b.classList.add('bad'); B.lives--; $('bossFb').innerHTML = '🔥 The dragon breathes fire! '+esc(it.why); $('bossFb').className='qfeedback wrong'; }
    setTimeout(() => { B.i++; B.answered = false; bossRender(); }, ok ? 1300 : 2600);
  }));
}

/* ---------------- TIMERS (prep → speak/write) ---------------- */
let activeTimer = null;
function beep(f=880, d=.18){ try{ const c = beep.c || (beep.c = new (window.AudioContext||window.webkitAudioContext)()); const o=c.createOscillator(), g=c.createGain(); o.frequency.value=f; o.connect(g); g.connect(c.destination); g.gain.setValueAtTime(.15,c.currentTime); o.start(); o.stop(c.currentTime+d); }catch(e){} }
function fmt(s){ return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0'); }
function renderTimers(){
  document.querySelectorAll('.ptimer').forEach(t => {
    const [l1,l2] = (t.dataset.labels || 'Prepare|Speak').split('|');
    t.innerHTML = `<span class="ph">⏱ ${esc(l1)} ${fmt(+t.dataset.prep)} → ${esc(l2)} ${fmt(+t.dataset.speak)}</span><strong class="td">${fmt(+t.dataset.prep)}</strong><button class="mini go">▶ Start</button><button class="mini stop">■ Reset</button>`;
    t.querySelector('.go').onclick = () => runTimer(t, l1, l2);
    t.querySelector('.stop').onclick = () => { stopTimer(); t.querySelector('.td').textContent = fmt(+t.dataset.prep); t.className='ptimer'; t.querySelector('.ph').textContent = `⏱ ${l1} ${fmt(+t.dataset.prep)} → ${l2} ${fmt(+t.dataset.speak)}`; };
  });
}
function stopTimer(){ if(activeTimer){ clearInterval(activeTimer.id); activeTimer.el.classList.remove('prep','go'); activeTimer = null; } }
function runTimer(t, l1, l2){
  stopTimer(); let phase = 'prep', left = +t.dataset.prep; const td = t.querySelector('.td'), ph = t.querySelector('.ph');
  t.className = 'ptimer prep'; ph.textContent = '🧠 '+l1+'…'; td.textContent = fmt(left);
  activeTimer = {el:t, id:setInterval(() => { left--; td.textContent = fmt(Math.max(left,0));
    if(left <= 0 && phase === 'prep'){ phase = 'go'; left = +t.dataset.speak; t.className = 'ptimer go'; ph.textContent = '🎙 '+l2+' now!'; beep(); }
    else if(left <= 0){ beep(660,.4); ph.textContent = '✓ Time’s up — well done!'; stopTimer(); t.className = 'ptimer'; }
  }, 1000)};
}

/* ---------------- RECORDER ---------------- */
let rec = null;
function renderRecorders(){
  document.querySelectorAll('.recorder').forEach(r => {
    const name = r.dataset.rec;
    r.innerHTML = `<button class="rec-btn">● Record</button><span class="rec-st">Practise aloud, then listen back.</span><audio controls hidden></audio><a class="dl" hidden>⬇ Download</a>`;
    r.querySelector('.rec-btn').onclick = () => toggleRec(r, name);
  });
}
async function toggleRec(r, name){
  const btn = r.querySelector('.rec-btn'), st = r.querySelector('.rec-st');
  if(rec && rec.r === r){ rec.m.stop(); return; }
  if(rec){ return toast('Stop the other recording first.'); }
  if(!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) return toast('Recording needs Chrome, Edge or Safari on https:// (GitHub Pages is fine).');
  try{
    const stream = await navigator.mediaDevices.getUserMedia({audio:true}); const parts = [];
    const m = new MediaRecorder(stream); rec = {r, m};
    m.ondataavailable = e => { if(e.data.size) parts.push(e.data); };
    m.onstop = () => { const type = m.mimeType || 'audio/webm', blob = new Blob(parts, {type}), url = URL.createObjectURL(blob);
      const au = r.querySelector('audio'), a = r.querySelector('.dl'); au.src = url; au.hidden = false;
      a.href = url; a.download = `Aurelie_L03_${name}.${type.includes('mp4') ? 'm4a' : type.includes('ogg') ? 'ogg' : 'webm'}`; a.hidden = false;
      st.textContent = '✓ Listen back, then download it for your trainer.'; btn.textContent = '● Record again'; btn.classList.remove('on');
      stream.getTracks().forEach(t => t.stop()); rec = null; if(!S.f['rec_'+name]){ S.f['rec_'+name] = true; addXP(5); save(); } };
    m.start(); btn.textContent = '■ Stop'; btn.classList.add('on'); st.textContent = '🔴 Recording…';
  }catch(e){ rec = null; toast('Microphone not allowed. Check the browser permissions (🔒 in the address bar).'); }
}

/* ---------------- WORD COUNT + ESSAY CHECK ---------------- */
function wc(id){ const t = $(id); return t && t.value.trim() ? t.value.trim().split(/\s+/).length : 0; }
function updateWC(){
  document.querySelectorAll('.wc').forEach(s => { const t = $(s.dataset.for); if(!t) return; const n = wc(s.dataset.for), min = +t.dataset.min || 0;
    s.textContent = `${n} words` + (min ? ` · minimum ${min}` : ''); s.classList.toggle('okmin', !!min && n >= min); });
  const v = ($('vW3').value || '').toLowerCase();
  const checks = [[/advantage|benefit|positive/,'① an advantage'],[/disadvantage|drawback|problem|negative/,'② a disadvantage'],[/in my opinion|i think|personally|i believe|i agree|i disagree/,'③ your opinion'],[/because|since|as a result|so |therefore/,'a reason (because / so)'],[/however|although|whereas|but /,'a contrast (however / although)'],[/for example|for instance|such as/,'an example']];
  $('essayCheck').innerHTML = checks.map(([r,l]) => `<span class="${r.test(v)?'on':''}">${r.test(v)?'✔':'○'} ${l}</span>`).join('');
}

/* ---------------- VISIBILITY / MODELS / TABS ---------------- */
function visibility(){
  const fr = $('french').checked, ex = exam();
  document.querySelectorAll('.frhelp').forEach(n => { if(n.classList.contains('hint')) return; n.style.display = fr ? '' : 'none'; });
  document.querySelectorAll('.transcript').forEach(n => n.hidden = ex || !$('transcript').checked);
  document.querySelectorAll('.guided-only').forEach(n => n.style.display = ex ? 'none' : '');
  if(ex) document.querySelectorAll('.models, .hint').forEach(n => n.hidden = true);
  document.body.classList.toggle('exam-mode', ex);
}
function toggleModel(id){ if(exam()) return toast('Switch to 🧭 Guided mode to see the models.'); const e = $(id); e.hidden = !e.hidden; }
function showHintText(id){ if(exam()) return toast('Switch to 🧭 Guided mode for hints.'); const e = $(id); e.hidden = !e.hidden; if(!e.hidden) e.style.display = ''; }
function tabs(sel, attr){
  document.querySelectorAll(sel).forEach(b => b.addEventListener('click', () => {
    const grp = b.parentElement; grp.querySelectorAll('button').forEach(x => { x.classList.toggle('active', x === b); const p = $(x.dataset[attr]); if(p) p.hidden = x !== b; });
    if(b.dataset.vtab === 'vX') renderResults();
  }));
}

/* ---------------- VTEST RESULTS ---------------- */
function scoreOf(prefixes){ const ks = Object.keys(truth).filter(k => prefixes.some(p => k.startsWith(p+'_'))); const ans = ks.filter(k => S.a[k]); return {total:ks.length, done:ans.filter(isDone).length, first:ans.filter(k => S.a[k].first).length}; }
function renderResults(){
  const rows = [['🎧 Listening',['vL1','vL2','vL3']],['📖 Reading',['vR1','vR2']],['✍ Writing · part 1',['vW1']],['🎙 Speaking · part 1',['vS1']]];
  const recs = ['readaloud','sq1','sq2','pq1','pq2','pq3'].filter(n => S.f['rec_'+n]).length;
  $('vtestResults').innerHTML = rows.map(([l,p]) => { const s = scoreOf(p), pct = s.total ? Math.round(100*s.first/s.total) : 0;
    return `<div class="res"><span>${l}</span><div class="bar"><div style="width:${pct}%"></div></div><b>${s.first}/${s.total}</b></div>`; }).join('') +
    `<div class="res"><span>✍ Writing · parts 2–3</span><div class="bar soft"><div style="width:${Math.min(100, Math.round(100*(Math.min(wc('vW2'),80)+Math.min(wc('vW3'),100))/180))}%"></div></div><b>${wc('vW2')} + ${wc('vW3')} words</b></div>` +
    `<div class="res"><span>🎙 Speaking · parts 2–3</span><div class="bar soft"><div style="width:${Math.round(100*recs/6)}%"></div></div><b>${recs}/6 recorded</b></div>`;
}

/* ---------------- SURVEY ---------------- */
function renderSurvey(){
  $('survey').innerHTML = surveyItems.map(([k,l]) => `<div class="srow"><span>${esc(l)}</span><div class="stars" data-k="${k}">${[1,2,3,4,5].map(n => `<button data-n="${n}" aria-label="${n} stars" class="${(S.survey[k]||0) >= n ? 'on' : ''}">★</button>`).join('')}</div></div>`).join('');
  $('survey').querySelectorAll('.stars button').forEach(b => b.addEventListener('click', () => { const k = b.parentElement.dataset.k; S.survey[k] = +b.dataset.n; renderSurvey(); save(); updateScore(); }));
}

/* ---------------- EXPORT ---------------- */
function readFields(){ const d = Object.assign({}, S.f); document.querySelectorAll('[data-save]').forEach(e => d[e.id] = e.type === 'checkbox' ? e.checked : e.value); return d; }
function workText(){
  const L = [], line = '─'.repeat(50);
  L.push('AURÉLIE · LESSON 03 · THE INTERNATIONAL FLEET CHALLENGE', 'SpeakEasyTisha · CFL Welcome', 'Date: '+new Date().toLocaleString('en-GB'), line);
  L.push(`XP: ${S.xp} · Level: ${$('levelName').textContent}`, 'Badges: '+(S.badges.map(b => badgesDef[b].join(' ')).join(', ') || '—'), 'Accuracy (first try): '+$('accuracy').textContent, line);
  L.push('PROGRESS BY SECTION');
  document.querySelectorAll('#routeMap a').forEach(a => { const set = sectionKeys[a.dataset.sec]; if(set && set.size) L.push(`  ${a.querySelector('span').textContent}: ${[...set].filter(isDone).length}/${set.size}`); });
  L.push('', 'VTEST LAB (auto-scored, first try)');
  [['Listening',['vL1','vL2','vL3']],['Reading',['vR1','vR2']],['Writing part 1',['vW1']],['Speaking part 1',['vS1']]].forEach(([l,p]) => { const s = scoreOf(p); L.push(`  ${l}: ${s.first}/${s.total}`); });
  L.push(`  Boss Battle: ${S.boss ? 'won 🐉' : 'not yet'} · Detective: ${S.det.length}/4 · Figures: ${Object.keys(truth).filter(k=>k.startsWith('num_')).filter(isDone).length}/8`, line, 'MY WRITTEN ANSWERS');
  document.querySelectorAll('textarea[data-label]').forEach(t => { if(t.value.trim()) L.push('', '▸ '+t.dataset.label+` (${wc(t.id)} words)`, t.value.trim()); });
  L.push(line, 'TODAY I CAN');
  document.querySelectorAll('[id^=canDo]').forEach(c => L.push(`  [${c.checked?'x':' '}] ${c.parentElement.textContent.trim()}`));
  L.push(line, 'SATISFACTION');
  surveyItems.forEach(([k,l]) => L.push(`  ${l}: ${S.survey[k] ? '★'.repeat(S.survey[k])+'☆'.repeat(5-S.survey[k]) : 'not rated'}`));
  return L.join('\n');
}
function download(name, text, type){ const blob = new Blob(['﻿'+text], {type:type+';charset=utf-8'}), url = URL.createObjectURL(blob), a = document.createElement('a'); a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 1500); }
function downloadTxt(){ save(); download('Aurelie_Lesson_03_my_work.txt', workText(), 'text/plain'); toast('⬇ Saved as a text file — attach it to an email to Tisha.'); }
function copyWork(){ save(); const t = workText(); navigator.clipboard?.writeText(t).then(() => toast('📋 Copied! Paste it into an email.'), () => toast('Copy blocked — use Download instead.')); }
function report(){ const ks = Object.keys(S.a).filter(k => truth[k]), first = ks.filter(k => S.a[k].first).length;
  return {title:'Aurélie – Lesson 03 – The International Fleet Challenge', date:$('sessionDate').value, hours:$('sessionHours').value,
    objectives:'Present simple/continuous; present perfect vs past simple; polite requests; first conditional (if/when/unless); reasons & contrast; recommendations; figures & references; VTEST 4-skill practice',
    exerciseTypes:'MCQ, sorting games, memory game, figures dictation, spot-the-difference, rejoinders, word order, sequencing, boss quiz, listening, reading, timed writing, recorded speaking',
    score: ks.length ? `${first}/${ks.length} first-try correct · XP ${S.xp}` : 'Not yet checked', skills:$('skillsNotes').value, status:$('acquisition').value, observations:$('trainerNotes').value, nextSteps:$('nextSteps').value, lessonURL:$('lessonURL').value}; }
function copyReport(){ const t = Object.entries(report()).map(([k,v]) => k+': '+v).join('\n'); $('reportPreview').textContent = t; navigator.clipboard?.writeText(t).then(() => toast('Report copied.'), () => toast('Select the report below to copy it.')); }
function downloadTSV(){ const r = report(), c = Object.keys(r), clean = s => String(s).replace(/[\t\r\n]+/g,' '); download('Aurelie_Lesson_03_CFL_tracking.tsv', c.map(clean).join('\t')+'\n'+c.map(k => clean(r[k])).join('\t')+'\n', 'text/tab-separated-values'); }
function exportBackup(){ save(); download('Aurelie_Lesson_03_backup.json', JSON.stringify(S), 'application/json'); }
function resetAll(){ if(!confirm('Reset this lesson and clear all saved answers and XP on this device?')) return; stopSpeech(); localStorage.removeItem(KEY); location.reload(); }

/* ---------------- CONFETTI ---------------- */
function confetti(){
  const c = $('confetti'), x = c.getContext('2d'); c.width = innerWidth; c.height = innerHeight; c.style.display = 'block';
  const cols = ['#e6b85a','#167a80','#f1cc81','#163947','#7fd1c7','#e98a6b'];
  const P = Array.from({length:140}, () => ({x:Math.random()*c.width, y:-20-Math.random()*c.height*.4, r:4+Math.random()*6, c:cols[Math.random()*cols.length|0], vy:2+Math.random()*4, vx:-2+Math.random()*4, a:Math.random()*6}));
  let t = 0; (function f(){ x.clearRect(0,0,c.width,c.height); P.forEach(p => { p.y += p.vy; p.x += p.vx; p.a += .1; x.fillStyle = p.c; x.save(); x.translate(p.x,p.y); x.rotate(p.a); x.fillRect(-p.r/2,-p.r/2,p.r,p.r*.6); x.restore(); });
    if(++t < 150) requestAnimationFrame(f); else { x.clearRect(0,0,c.width,c.height); c.style.display = 'none'; } })();
}

/* ---------------- INIT ---------------- */
function init(){
  load();
  // restore settings & text first
  document.querySelectorAll('[data-save]').forEach(n => { const v = S.f[n.id]; if(v === undefined) return; if(n.type === 'checkbox') n.checked = !!v; else n.value = v; });
  Object.keys(vocab).forEach(k => { const o = document.createElement('option'); o.value = o.textContent = k; $('category').appendChild(o); });
  Object.keys(quiz).forEach(renderMCQ);
  Object.keys(sorts).forEach(renderSort);
  Object.keys(orders).forEach(g => renderOrder(g, orders[g], false));
  Object.keys(sequences).forEach(g => renderOrder(g, [sequences[g]], true));
  renderNumbers(); renderDetective(); renderVocab(); renderTimers(); renderRecorders(); renderSurvey(); bossRender();
  tabs('.gtabs button', 'tab'); tabs('.vtabs button', 'vtab');
  $('category').addEventListener('change', renderVocab);
  document.querySelectorAll('[data-save]').forEach(n => n.addEventListener(n.tagName === 'SELECT' || n.type === 'checkbox' ? 'change' : 'input', () => { visibility(); updateWC(); save(); }));
  $('mode').addEventListener('change', () => { Object.keys(quiz).forEach(g => quiz[g].forEach((_,i) => paintMCQ(g+'_'+i))); toast(exam() ? '⏱ Exam mode: no hints, audio plays once.' : '🧭 Guided mode: hints and models are back.'); });
  document.querySelectorAll('.listen').forEach(b => b.addEventListener('click', () => speak(b.dataset.say)));
  $('restoreFile').addEventListener('change', async e => { const f = e.target.files[0]; if(!f) return; try{ S = Object.assign(S, JSON.parse(await f.text())); save(); location.reload(); }catch(err){ toast('This backup file could not be read.'); } });
  if('speechSynthesis' in window){ loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; }
  window.addEventListener('beforeunload', () => { if(rec) rec.m.stop(); save(); });
  visibility(); updateWC(); renderXP(); updateScore();
}
document.addEventListener('DOMContentLoaded', init);
