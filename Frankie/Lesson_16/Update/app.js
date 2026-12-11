'use strict';

const vocabulary = [
['Work and administration',[
['handle an application','traiter une demande','Deal with it from receipt to the next step.','I handle applications and check supporting documents.'],
['supporting document','justificatif','Proof that must accompany a request.','Please attach a supporting document.'],
['follow up with a partner','relancer un partenaire','Contact them again about an open request.','I’ll follow up with our partner tomorrow.'],
['reference number','numéro de référence','The identifier of a file or request.','Could you confirm the reference number?'],
['meet a deadline','respecter une échéance','Finish by the required time.','We need the correct form to meet the deadline.'],
['outstanding','en attente / non réglé','Still waiting to be completed.','Two signatures are still outstanding.']]],
['Daily life, family, hobbies and preferences',[
['take the dog for a walk','promener le chien','Go out walking with the dog.','I usually take the dog for a walk after work.'],
['paint a landscape','peindre un paysage','Make a picture of a natural scene.','I enjoy painting landscapes and flowers.'],
['spend time with','passer du temps avec','Be with someone for a while.','I spent time with my family during the trip.'],
['go for a swim','aller nager','Go somewhere to swim.','I went for a swim with my daughter.'],
['eat out','manger au restaurant','Have a meal away from home.','We ate out at an Asian restaurant.'],
['I’d rather','je préférerais','Give a preference, followed by a base verb.','I’d rather paint outside if the weather is good.']]],
['Airport, hotel, transport and food',[
['boarding pass','carte d’embarquement','The document you show before boarding.','Where can I get my boarding pass?'],
['hand luggage','bagage cabine','Bags you take into the cabin.','Is hand luggage included?'],
['declare goods','déclarer des marchandises','Report items to customs.','Do I need to declare these goods?'],
['a return ticket','un billet aller-retour','A ticket to go and come back. US: round-trip ticket.','I’d like a return ticket to Lille.'],
['booking confirmation','confirmation de réservation','The message that confirms a reservation.','I have my booking confirmation here.'],
['a table for two','une table pour deux','A table for two people at a restaurant.','Could we have a table for two?'],
['the bill / the check','l’addition','Bill is common in the UK, check in the US.','Could we have the bill, please?'],
['turn left at','tourner à gauche à','Give a direction and a landmark.','Turn left at the traffic lights.']]],
['Campervan and accommodation',[
['campervan','camping-car','A van equipped for travelling and sleeping.','We travelled around France in a campervan.'],
['pitch','emplacement de camping','An individual space at a campsite.','Is there a pitch available for tonight?'],
['electric hook-up','branchement électrique','A connection for a campervan or caravan.','Does the pitch have an electric hook-up?'],
['rent a house','louer une maison','Pay to use a house for a period.','We rented a house so our family could join us.'],
['set off','partir / prendre la route','Start a journey.','We set off early on Saturday.'],
['a change of plan','un changement de programme','A decision to do something differently.','Heavy rain meant a change of plan.']]],
['News, opinions and conversation',[
['go on strike','faire grève','Stop working as part of a protest.','Some workers went on strike.'],
['take part in a demonstration','participer à une manifestation','Join a public gathering to express a view.','I took part in a demonstration.'],
['the cost of living','le coût de la vie','The cost of everyday goods and services.','People were worried about the cost of living.'],
['carry a banner','porter une banderole','Carry a large sign with a message.','People were carrying banners when I arrived.'],
['raise a concern','soulever une inquiétude','Tell others about a problem or worry.','A colleague raised a concern about the deadline.'],
['Could you rephrase that?','Pourriez-vous reformuler ?','Ask for the question in different words.','Sorry, could you rephrase that?'],
['Let me put it another way.','Je vais le dire autrement.','Restart if the first explanation is unclear.','Let me put it another way. We need your signature before Friday.']]],
['Connectors and sequencing',[
['first / then / after that / finally','d’abord / puis / ensuite / enfin','Put steps or events in order.','First, check the form. Then, update the file. Finally, confirm receipt.'],
['before / after / while / when','avant / après / pendant que / quand','Show the timing of events.','While I was checking the form, my colleague called.'],
['because / because of','parce que / en raison de','Give a reason. Use a clause after because and a noun phrase after because of.','We changed plans because it rained. We changed plans because of the rain.'],
['so / as a result','donc / par conséquent','Give the consequence.','The form was incomplete, so I requested a new copy.'],
['but / although / however','mais / bien que / cependant','Show contrast. Start a new sentence with However, in basic writing.','Although it was late, I called. The office was open. However, nobody answered.'],
['also / in addition','aussi / de plus','Add information.','The pitch is quiet. In addition, it has an electric hook-up.'],
['for example / such as','par exemple / comme','Introduce an illustration. Such as introduces examples in a noun list.','I enjoy outdoor activities such as walking.'],
['in my view / on the one hand / on the other hand','à mon avis / d’une part / d’autre part','Express a view or balance two points.','On the one hand, a campervan is flexible. On the other hand, parking can be difficult.'],
['in the end / to sum up','finalement / pour résumer','Give an outcome or sum up an argument.','In the end, we found a quiet place to stay.']]],
['Email, coordination and problem solving',[
['confirm receipt','confirmer la réception','Tell someone that their message or document arrived.','Could you confirm receipt of the attachment?'],
['reschedule an appointment','reprogrammer un rendez-vous','Move a booked appointment to another time.','Could we reschedule our appointment for Thursday?'],
['Please find attached…','Veuillez trouver ci-joint…','Introduce a file included with your email.','Please find attached the updated form.'],
['I’m afraid…','Je crains que… / Malheureusement…','Soften unwelcome news.','I’m afraid the original room is unavailable.'],
['Would Thursday work for you?','Est-ce que jeudi vous conviendrait ?','Check an alternative politely.','Would Thursday at 10 a.m. work for you?'],
['I’ll keep you updated.','Je vous tiendrai au courant.','Promise to share progress.','I’ll keep you updated if the date changes.']]]
];

const oral = [
{title:'Introduce yourself and your work', task:'Introduce yourself to a new English-speaking partner. Explain where you live, what you do and one interest. Link your English goal to a situation at work.',
 steps:['Location · I’m based near…','Role · I work in… / My role involves…','Example · On a typical day, I…','Personal detail and goal · Outside work, I… / I’d like to improve my English so I can…'],
 a:'I’m based near Lille. I work in administration at CARSAT. I check documents and communicate with partner organisations. In my free time, I enjoy drawing and painting. I’d like to feel more confident when I speak English.',
 b:'I’m based near Lille, in northern France, and I work in administration at CARSAT. My role involves checking company documents and communicating with partner organisations. For example, if information is missing, I ask the partner for the details we need. Outside work, I enjoy painting landscapes. I’d like to use English more confidently so I can explain a procedure clearly and deal with follow-up questions.',
 follow:['What part of your work requires the most attention?','Can you give an example of a time you had to clarify a request?','What would you like to be able to do more easily in English?'],
 back:'Could you tell me a little about your role?'},
{title:'Tell your campervan story',task:'Tell a colleague about your trip around France. Describe the journey, one moment you remember and your preference for a future trip.',
 steps:['Set the time and place · We spent… travelling around…','Give the background · We were… when… / There was…','Add the result · In the end, we…','Compare and look ahead · I’d rather… because… / Next time, I’m going to…'],
 a:'We travelled around France in a campervan. We also rented a house and our children joined us. I enjoyed spending time with my family. Next time, I’d like to visit a new region.',
 b:'We spent about a month travelling around France in a campervan. We could change our plans easily, which made the trip feel relaxed. We also rented a house so the children could join us. Although a campervan gives you more freedom, I think a house is more practical when the whole family wants to spend time together. Next time, I’d like to combine the two again.',
 follow:['How did you decide where to stop each night?','What were you doing when your plans changed? Use a real moment or describe an imagined one.','Would you recommend a campervan to someone travelling with family?'],
 back:'What kind of accommodation would you choose?'},
{title:'Discuss a local event or demonstration',task:'Explain an event you took part in to a colleague. Describe what you saw, explain why it mattered and respond to a different opinion.',
 steps:['Event · On that day, I took part in…','Scene · When I arrived, people were…','Reason · I went because… / I went to…','Balance · In my view… / Although… / I see your point, but…'],
 a:'I took part in a demonstration. There were a lot of people and some were carrying banners. I went because I care about public services. I understand that some people were worried about disruption.',
 b:'I took part in a demonstration because I wanted to make my views heard. When I arrived, people were carrying banners and talking about issues such as the cost of living. In my view, a demonstration can draw attention to a problem. However, I also understand that disruption can be difficult for people who need to travel. I think it’s worth listening to both sides.',
 follow:['What did you notice when you arrived?','Have you followed the topic since then?','How would you respond to someone who disagrees?'],
 back:'What do you think would help both sides understand each other?'},
{title:'Role-play · a missing document',task:'You are calling an English-speaking partner. The file you received has no signature. Ask for a signed version by Thursday at noon, offer a next step and confirm the agreement.',
 steps:['Open · Hello, this is… I’m calling about…','Explain · I received… but…','Request · Could you send… by…?','Confirm · Just to check, you’ll… and I’ll…'],
 a:'Hello, this is Frankie. I’m calling about the form you sent yesterday. It isn’t signed. Could you send a signed copy by noon on Thursday? Thank you. I’ll confirm when I receive it.',
 b:'Hello, this is Frankie from the admin team. I’m calling about the form you sent yesterday. I’ve checked it and noticed that the signature is missing. Could you send a signed PDF by noon on Thursday? If that isn’t possible, please let me know today so we can agree on a new deadline. Just to confirm, you’ll email the PDF and I’ll let you know as soon as it arrives.',
 follow:['Partner: I can’t send it by noon. Would 3 p.m. work?','Partner: Which version should I sign?','Partner: Could you confirm what happens once you receive it?'],
 back:'Could you confirm when you’ll be able to send it?'},
{title:'Role-play · an accommodation problem',task:'You are travelling for a work event. Your booking is for a quiet room, but your room is next to a lift. Ask for an alternative and check the details.',
 steps:['Open politely · Excuse me. Could you help me with…?','Explain · I booked… but…','Suggest · Would it be possible to…?','Check · Is there an extra charge? / Could you confirm…?'],
 a:'Hello. I booked a quiet room, but my room is next to the lift. Could I move to a quieter room, please? Is there an extra charge?',
 b:'Excuse me, could you help me with my booking? I asked for a quiet room because I have an early meeting tomorrow, but the room I’ve been given is next to the lift. Would it be possible to move to a quieter room on another floor? If there’s nothing available now, could you let me know when a room might be ready and whether there would be an extra charge?',
 follow:['Reception: We have a room available after 4 p.m.','Reception: The alternative room costs €15 more.','Reception: Would you like to leave your luggage at reception?'],
 back:'Could you tell me where I can leave my luggage?'},
{title:'Compare options · weekend plans and hobbies',task:'A colleague asks what you do at weekends. Tell a recent weekend story and recommend either a painting workshop or an outdoor event for next weekend.',
 steps:['Habit · I usually…','Past example · Last weekend, I…','Compare · One option is… whereas…','Recommend · I’d choose… because… / If the weather is good, we could…'],
 a:'I usually enjoy painting at weekends. Last weekend, I went swimming with my daughter and we ate out. I’d choose the painting workshop because I like trying new techniques.',
 b:'I usually spend part of the weekend drawing or painting, but I also enjoy going out with family. One recent weekend, I went swimming with my daughter and afterwards we ate at an Asian restaurant. A workshop would be more relaxing than a large outdoor event, and I could learn a new technique. On the other hand, if the weather is good, an outdoor event might be a nice change.',
 follow:['Would you prefer going alone or with someone?','Have you ever tried a different style of painting?','What are you going to do if the workshop is full?'],
 back:'What do you usually do to relax at weekends?'}
];

const writing = [
{title:'Email · request a missing document',task:'A partner, Maya, sent form A17 yesterday without a signature. Email her to thank her, explain what is missing, request a signed PDF by Thursday at noon and say what you will do when it arrives.',
 steps:['Subject and greeting · Include the reference A17.','Purpose and context · Thank Maya and explain what you received.','Action and deadline · Request a signed PDF by noon on Thursday.','Close · Say what you will do on receipt and sign off.'],
 a:'Subject: Signed form A17 needed by Thursday\n\nHi Maya,\n\nThank you for sending form A17 yesterday. The signature is missing. Could you send a signed PDF by noon on Thursday, please?\n\nI’ll confirm when I receive it.\n\nBest regards,\nFrankie',
 b:'Subject: Form A17 – signed PDF needed by Thursday at noon\n\nHi Maya,\n\nThank you for sending form A17 yesterday. I’ve checked the document and noticed that the signature is missing. Could you send a signed PDF by noon on Thursday so that we can update the file?\n\nIf you need more time, please let me know today. I’ll confirm receipt as soon as the document arrives.\n\nKind regards,\nFrankie',
 checks:['My subject names the form.','I asked for the signed PDF and gave the exact deadline.','I said what happens next.'],
 tip:'B1 upgrade · Connect the request to its purpose with so that. Give a realistic alternative if the deadline is difficult.'},
{title:'Email · reschedule a meeting',task:'You have a partner meeting with Ms Carter on Tuesday at 10 a.m. You have a scheduling conflict. Apologise, offer Thursday at 10 or Friday at 2, ask her to choose and offer to send a new invitation.',
 steps:['Greet the named partner formally.','Identify the original meeting and explain briefly.','Offer both alternatives with times.','Ask for a reply and say what you will send.'],
 a:'Subject: Rescheduling Tuesday’s meeting\n\nDear Ms Carter,\n\nI’m sorry, but I can’t attend our meeting on Tuesday at 10 a.m. Could we meet on Thursday at 10 a.m. or on Friday at 2 p.m.?\n\nPlease let me know which time works for you. I’ll send a new invitation.\n\nKind regards,\nFrankie',
 b:'Subject: New time for our Tuesday meeting\n\nDear Ms Carter,\n\nI’m writing to ask whether we could reschedule our meeting planned for Tuesday at 10 a.m. I’m sorry for the inconvenience, but I have a scheduling conflict.\n\nI’m available on Thursday at 10 a.m. or Friday at 2 p.m. Could you let me know which time would suit you better? Once you confirm, I’ll send an updated invitation.\n\nKind regards,\nFrankie',
 checks:['I mentioned the original appointment.','I offered both alternatives.','My tone, greeting and close suit the recipient.'],
 tip:'B1 upgrade · Use statement order after which time in an indirect question. Use once + present, then will for your next action.'},
{title:'Internal note · a change in procedure',task:'Tell your team about a fictional change. From Monday, use the shared folder instead of emailing completed forms. Name each file with its reference number, and contact Alex if access fails.',
 steps:['Heading · Name what is changing.','Opening · Say when it starts and what to do.','Steps · Explain naming and saving in order.','Help · Say who to contact if there is a problem.'],
 a:'New way to save completed forms\n\nFrom Monday, please save completed forms in the shared folder. First, name the file with its reference number. Then save it in the folder. If you can’t open the folder, please contact Alex.',
 b:'Team note · Saving completed forms from Monday\n\nFrom Monday, please use the shared folder for completed forms instead of sending them by email. First, rename each file using the reference number. Then, save it in the shared folder so that everyone can find the latest version.\n\nIf you can’t access the folder, contact Alex before you send any files.',
 checks:['I stated the start date.','I gave the actions in order.','I explained what to do if access fails.'],
 tip:'B1 upgrade · Use instead of + -ing to show what is changing. Keep each instruction short.'},
{title:'Short report · log a service problem',task:'On Wednesday at 9 a.m. the shared portal stopped accepting uploads. Three forms were affected. You notified support at 9:20. The portal works again, but one form still needs uploading. Write a short report for your team lead.',
 steps:['Incident · State when and what happened.','Impact · Say how many forms were affected.','Action · State whom you informed and when.','Status and next step · Say what works now and what remains.'],
 a:'Portal upload problem · Wednesday\n\nAt 9 a.m. on Wednesday, the portal stopped accepting uploads. Three forms were affected. I contacted support at 9:20 a.m. The portal is working again. I still need to upload one form.',
 b:'Incident summary · Shared portal uploads\n\nAt 9 a.m. on Wednesday, the shared portal stopped accepting uploads, which affected three forms. I reported the issue to support at 9:20 a.m.\n\nThe portal is now working again. Two forms have been uploaded and one is still outstanding. I’ll upload the remaining form and confirm when the file is complete.',
 checks:['I reported facts in chronological order.','I distinguished the past incident from the current status.','I stated one concrete next step.'],
 tip:'B1 upgrade · Use past simple for times that are finished, present perfect for the current result and will for the next action.'},
{title:'Short recommendation · organise an event',task:'Your team needs a venue. Venue A is cheaper and close to the station but has no projector. Venue B costs more but includes a projector and help setting up. Recommend one and explain your decision.',
 steps:['State your recommendation immediately.','Compare one advantage and one drawback.','Link the reason to the team’s needs.','Suggest one next action.'],
 a:'I recommend Venue B. It costs more than Venue A, but it has a projector and someone can help us set it up. We need a projector for our presentation. I suggest checking the price before we book.',
 b:'I’d recommend Venue B because we need to show slides during the event. Although Venue A is cheaper and closer to the station, it doesn’t have a projector. Venue B includes both equipment and help with the setup, so it would save us time on the day. Before booking, I suggest confirming that the equipment is included in the quoted price.',
 checks:['I gave a clear recommendation.','I compared both options using the facts.','I proposed a concrete next step.'],
 tip:'B1 upgrade · Give both sides with although, then show why one practical need matters most.'}
];

const passages = [
{title:'Read · partner email', text:'Hi Frankie,\n\nWe received form B28 on Monday. Please send a new copy with the correct reference number by Thursday at 12:30. You don’t need to resend the supporting documents. If you expect a delay, call me before Wednesday at 4 p.m.\n\nThanks,\nMaya',
 q:['What must you send?|A new form with the correct reference|Every supporting document|A new reference by phone|0|Look for the first requested action.',
 'When is the replacement due?|Wednesday at 4 p.m.|Monday at noon|Thursday at 12:30|2|Distinguish the deadline from the time to call.',
 'What should you do if you expect a delay?|Wait until Thursday|Call Maya before Wednesday at 4 p.m.|Resend all documents|1|Find the instruction starting with If.']},
{title:'Read · change to a workplace procedure',text:'From next Monday, visitors must sign in at reception before entering the meeting rooms. If reception is closed, call the host using the number on the invitation. The side entrance is for staff only. Large deliveries should still go to the loading area.',
 q:['What has changed for visitors?|They should go to the loading area.|They must sign in before entering meeting rooms.|They must use the side entrance.|1|Look for the instruction that refers to visitors.',
 'What do visitors do when reception is closed?|Call the host.|Enter with a staff member’s code.|Deliver their invitation to the loading area.|0|Check the instruction following If.',
 'Which instruction remains the same?|Visitors call before every meeting.|Staff must sign in.|Large deliveries go to the loading area.|2|Still signals a continuing procedure.']},
{title:'Listen · a voicemail about a meeting',audio:true,text:'Hello, this is Alex. Thursday’s training will start at half past nine instead of nine. We’re moving to room twelve because the projector in room seven is broken. Please bring your laptop. If you can’t attend, email me by four this afternoon.',
 q:['What time will training now start?|9:00|9:30|12:30|1|Listen for instead of.',
 'Why has the room changed?|Room 12 is closed.|There aren’t enough chairs.|The projector in room 7 is broken.|2|Listen for because.',
 'What should you bring?|A laptop|A projector|A printed form|0|Listen for Please bring.']},
{title:'Listen · respond to a partner update',audio:true,text:'Hi, it’s Nina from the partner team. I’ve sent the two updated forms, but I’m still waiting for the manager’s signature on the third one. Could you check the first two today? I’ll send the final form on Friday morning. If the signature arrives earlier, I’ll ring you.',
 q:['How many updated forms has Nina sent?|Three|One|Two|2|Listen to the first sentence after the greeting.',
 'What does Nina ask you to do today?|Check the first two forms.|Call the manager.|Send the final form.|0|Listen for Could you.',
 'When will Nina call?|When you send a reminder.|If the signature arrives earlier.|At the end of Friday.|1|Listen for the condition in the last sentence.']}
];

const vocabularyQuestions = [
'Our partner hasn’t replied. I’ll ___ with her tomorrow.|set off|follow up|sign in|1|Choose the phrase for contacting someone again.',
'Please attach a ___ to prove your address.|boarding pass|deadline|supporting document|2|It’s evidence for an application.',
'I’d like a ___ to Lille, please. I’ll come back tonight.|return ticket|hand luggage|reference number|0|The ticket covers both directions.',
'Does this campsite have a ___ for a campervan tonight?|pitch|boarding gate|platform|0|Choose the area you can park and stay in.',
'I didn’t catch that. Could you ___?|take part|sign for it|rephrase that|2|Ask to hear the idea in different words.',
'She attended the march. She ___.|went on strike|took part in a demonstration|set off on a trip|1|Attending a march means joining a public gathering.',
'The file was incomplete. ___, we requested another copy.|As a result|On the other hand|For example|0|The second sentence gives the consequence.',
'I’m sorry, Tuesday is difficult. ___?|Could you attach the file|Is the signature outstanding|Would Thursday work for you|2|Suggest a new appointment time.',
'The hotel has an indoor pool. ___, it offers free parking.|However|In addition|Because of|1|Add another benefit.',
'We checked three campsites. ___, we found a quiet pitch.|While|Such as|In the end|2|Give the final outcome.'
];

const mockReading = {title:'Read · a partner’s update', text:'Hello,\n\nThe Thursday workshop has moved to Room 4. Please bring the printed checklist. We will email the slides afterwards, so there is no need to print them. If you have mobility requirements, contact reception by Wednesday afternoon.\n\nThanks, Sam',
 q:['Where will the workshop take place?|At reception|In Room 4|Online|1|Find the updated room.',
 'What should you print?|The slides|The email|The checklist|2|Read the sentence beginning Please.',
 'Who should contact reception?|Anyone with mobility requirements|Everyone attending|Anyone without the slides|0|Find the condition in the final sentence.']};
const mockListening = {title:'Listen · an appointment update',audio:true,text:'Hello, this is Naomi. I can’t make our call at two on Tuesday. Could we speak at eleven on Wednesday instead? I’ll review the documents before the call. Please send me the latest version by Tuesday evening.',
 q:['What time does Naomi propose?|Tuesday at two|Wednesday at two|Wednesday at eleven|2|Listen for instead.',
 'When does she need the latest version?|By Tuesday evening|After the call|Wednesday evening|0|Listen for by.',
 'What will Naomi do before the call?|Cancel Wednesday’s call|Review the documents|Book a room|1|Listen for before the call.']};
const mockWrite = {title:'Email · correct a venue booking',task:'The venue confirmed a room for 12 people on Thursday. Your group needs space for 18 people at 10 a.m. and step-free access. Email the bookings team to explain the issue, request a suitable room and ask for written confirmation by Tuesday.',
 a:'Subject: Change to Thursday’s room booking\n\nDear Bookings Team,\n\nThank you for confirming our room for Thursday. The room is for 12 people, but we need space for 18 at 10 a.m. We also need step-free access. Could you offer a suitable room and confirm it by email by Tuesday?\n\nKind regards,\nFrankie',
 b:'Subject: Thursday at 10 a.m. – room for 18 with step-free access\n\nDear Bookings Team,\n\nThank you for confirming our booking for Thursday. The current room accommodates 12, but our group has increased to 18. We’ll also need step-free access.\n\nWould it be possible to move us to a suitable room for the 10 a.m. session? Please confirm the new room and access arrangements by email no later than Tuesday.\n\nKind regards,\nFrankie'};
const mockReport = {title:'Structured update · a new filing process',task:'Write a structured update for your manager about a trial. The team started testing a shared folder last Monday. The old process required staff to email forms individually. Twelve forms went into the folder during the first week, but two staff members could not access it. Explain the purpose and outcome of the trial, what needs fixing, and what you recommend for next week.',
 a:'Shared folder trial · week one\n\nWe started using a shared folder last Monday. Before the trial, we sent forms by email. The new folder makes it easier to find forms.\n\nWe saved twelve forms in the first week. Two people couldn’t open the folder. Next week, I recommend checking everyone’s access before we continue the trial.',
 b:'Shared folder trial · progress update\n\nPurpose\nWe began testing a shared folder last Monday so the team could find completed forms in one place. Previously, staff emailed each form separately.\n\nResults\nDuring the first week, the team saved twelve forms in the folder. However, two colleagues could not access it, so the process is not ready for the whole team yet.\n\nNext steps\nI recommend checking everyone’s access before we extend the trial next week. Once access has been confirmed, we can use the folder for all new forms and review the process on Friday.'};
const mockLanguage = [
 'Thank you for ___ the meeting time.|confirm|confirming|to confirm|1|Use -ing after for.',
 'If the partner calls, I ___ the new deadline.|explained|would explaining|will explain|2|Use will after a present condition for this future result.',
 'Could you tell me ___?|which form I need|which form do I need|which form need I|0|Use statement order inside the question.',
 'The team is still waiting ___ the final signature.|at|for|since|1|Wait takes for before the thing you expect.'
];
const mockOral = {title:'Workplace interview · organise a visit',task:'1. Introduce yourself and explain one thing you do at work.\n2. Role-play: a partner arrives early. The meeting room is unavailable until ten. Explain the issue, offer somewhere to wait and check whether your solution works.\n3. Discussion: Which is better for a first meeting, a video call or meeting in person? Give a reason and an example.',
 a:'I work in administration. I check documents and answer questions from partners.\n\nI’m sorry, the room isn’t free until ten. You can wait in reception. Would you like some water?\n\nI prefer meeting in person at first because it’s easier to get to know someone.',
 b:'I work in administration, where I check company documents and follow up with partner organisations.\n\nI’m afraid our meeting room is occupied until ten. In the meantime, would you like to wait in reception? I can let the host know you’ve arrived. Does that work for you?\n\nI’d normally choose to meet in person first, because it’s easier to build a relationship. For example, you can introduce the visitor to other colleagues. However, a video call may be more practical if people are travelling.'};

// ===================== VERB LAB DATA =====================
// Drill line formats:
//   c|prompt|option|option|option|correctIndex|hint      (multiple choice; options are shuffled on screen)
//   f|prompt|hint|accepted answer|other accepted answer  (write the answer; contractions are accepted automatically)
//   t|word / word / word?|hint                           (build the sentence with tiles)
const tenses = [
{
 id:"ps", tab:"Present simple", name:"Present simple", fr:"le présent simple", icon:"🔁", kicker:"HABITS · ROUTINES · FACTS · LIKES",
 intro:"Use it for things that are generally true for you: your routine, your habits, your likes and facts. The big rule: with he / she / it, the verb takes -s.",
 when:[
  ["Habits and routines","habitudes et routines","I paint on Sunday mornings."],
  ["Facts and things that are always true","faits, vérités générales","Lille is in the north of France."],
  ["Likes, feelings and opinions (state verbs)","goûts, opinions, états","I love landscapes. I don’t understand."],
  ["Timetables and programmes","horaires","The train leaves at 8:15."]],
 signal:["always","usually","often","sometimes","rarely","never","every day","every Sunday","once a week","twice a month","on Mondays","in the morning"],
 signalNote:"Frequency words go <b>before</b> the main verb (I <b>usually</b> paint) but <b>after</b> be (I am <b>usually</b> tired).",
 table:{head:["","I / you / we / they","he / she / it"],rows:[
  ["✚ Positive","I <b>paint</b>.","She <b>paints</b>."],
  ["− Negative","I <b>don’t</b> (do not) <b>paint</b>.","She <b>doesn’t</b> (does not) <b>paint</b>."],
  ["? Question","<b>Do</b> you <b>paint</b>?","<b>Does</b> she <b>paint</b>?"],
  ["Short answers","Yes, I <b>do</b>. / No, I <b>don’t</b>.","Yes, she <b>does</b>. / No, she <b>doesn’t</b>."]]},
 spelling:[
  "Most verbs: + <b>s</b> → paint → paints, walk → walks, live → lives.",
  "-s, -sh, -ch, -x, -o: + <b>es</b> → watch → watches, finish → finishes, fix → fixes, go → goes, do → does.",
  "Consonant + y: y → <b>ies</b> → study → studies, carry → carries. But vowel + y: + s → play → plays, buy → buys.",
  "Irregular: have → <b>has</b>. Be → I am / he is / they are.",
  "Sound of -s: /s/ in <i>works</i>, /z/ in <i>plays</i>, /ɪz/ (extra syllable) in <i>watches</i>."],
 traps:[
  "After <b>does / doesn’t</b>, the verb has <b>no -s</b>: Does she paint? ✓ — Does she <s>paints</s>? ✗",
  "<b>Be</b> never uses do: Are you tired? ✓ — <s>Do you are tired?</s> ✗",
  "State verbs stay simple: I <b>like</b>, I <b>want</b>, I <b>need</b>, I <b>know</b> — not <s>I’m liking</s>.",
  "French trap: <i>Je travaille ici depuis 5 ans</i> is NOT present simple → I <b>have worked</b> here for 5 years (see Present perfect)."],
 examples:[
  ["She paints every weekend.","She doesn’t paint during the week.","Does she paint every weekend?"],
  ["We go swimming on Saturdays.","We don’t go swimming on Sundays.","Do you go swimming on Saturdays?"],
  ["My son lives in Lille.","He doesn’t live with me.","Where does he live?"],
  ["It rains a lot in the north.","It doesn’t rain much in July.","Does it rain a lot in Lille?"]],
 drills:[
  ["A · Choose the correct form",[
   "c|My daughter ___ swimming every Saturday.|go|goes|going|1|He / she / it → go + es = goes.",
   "c|I ___ landscapes on Sunday mornings.|paints|paint|painting|1|With I, use the base verb: no -s.",
   "c|___ your son live near you?|Do|Does|Is|1|He / she / it questions use does.",
   "c|She ___ coffee in the evening.|doesn’t drink|don’t drink|doesn’t drinks|0|doesn’t + base verb (no -s).",
   "c|My neighbour ___ his dog twice a day.|walk|walkes|walks|2|Walk → walks (just + s).",
   "c|Where ___ you usually go on holiday?|does|do|are|1|You → do.",
   "c|I ___ usually tired on Monday mornings.|am|do|have|0|Tired is an adjective, so use be: I am usually tired."]],
  ["B · Write the he / she / it form",[
   "f|watch → she ___|-ch → add -es.|watches",
   "f|study → he ___|Consonant + y → ies.|studies",
   "f|play → it ___|Vowel + y → just add -s.|plays",
   "f|have → she ___|Have is irregular.|has",
   "f|go → he ___|Go → add -es.|goes",
   "f|My sister ___ (work) in Lille.|He / she / it → + s.|works"]],
  ["C · Make it negative, a question or a short answer",[
   "f|Make it negative: She paints on Fridays.|doesn’t + base verb.|She doesn’t paint on Fridays",
   "f|Make it negative: They live in Paris.|don’t + base verb.|They don’t live in Paris",
   "f|Make it a question: He likes Asian food.|Does + subject + base verb.|Does he like Asian food",
   "f|Make it a question: You walk to work.|Do + subject + base verb.|Do you walk to work",
   "f|Short answer: Does your daughter like swimming? (✓ yes)|Yes, + she + auxiliary.|Yes, she does",
   "f|Short answer: Do you work on Saturdays? (✗ no)|No, + I + auxiliary + not.|No, I don’t"]],
  ["D · Build the sentence",[
   "t|How / often / does / she / paint?|Question word + does + subject + base verb.",
   "t|My / daughter / doesn’t / like / cold / water.|Subject + doesn’t + base verb.",
   "t|I / am / always / happy / at / the / weekend.|Always goes after be."]],
  ["E · Find the correct sentence",[
   "c|Which sentence is correct?|She doesn’t likes cold weather.|She don’t like cold weather.|She doesn’t like cold weather.|2|doesn’t + base verb.",
   "c|Which sentence is correct?|I always am late.|I am always late.|Always I am late.|1|Frequency words come after be.",
   "c|Which sentence is correct?|Do you are free tonight?|Are you free tonight?|Does you free tonight?|1|Be makes its own questions: no do."]]],
 task:{title:"Describe a typical week",task:"Describe a typical week for you and for one person in your family. Talk about what you usually do, what you never do and what they like.",
  words:["usually","often","every Saturday","never","on Sunday mornings","he / she + -s","doesn’t"],
  steps:["Start with your weekdays: During the week, I usually…","Add your weekend: At the weekend, I often…","Add one negative: I don’t… / I never…","Describe one person with he / she: My daughter goes… She doesn’t…"],
  checks:["I used at least six different verbs.","I added -s / -es for he / she / it.","I used doesn’t or don’t at least once.","I used three frequency words in the right place."],
  a:"During the week, I usually get up at seven. I work and I come home at about six. I often paint on Sunday mornings. I don’t paint every day because I don’t have time. My daughter goes swimming every Saturday. She loves the water, but she doesn’t like cold weather.",
  b:"During the week, I usually get up at about seven and leave after breakfast. In the evening, I relax and I sometimes draw for half an hour. At the weekend, I have more time, so I often paint landscapes on Sunday mornings when the light is good. My daughter goes swimming every Saturday; she says it helps her to relax. She doesn’t like cold water, so she always chooses the indoor pool. We rarely stay at home on Sunday afternoons: we usually go for a walk or eat out together."}
},
{
 id:"pc", tab:"Present continuous", name:"Present continuous", fr:"le présent progressif (être en train de)", icon:"▶️", kicker:"NOW · TEMPORARY · DESCRIBE A PHOTO · ARRANGEMENTS",
 intro:"Use it for what is happening now or around now. It is also your best friend for describing a photo in the CLOE speaking test: In this picture, a man is riding a bike.",
 when:[
  ["An action happening now","maintenant, en ce moment","I’m writing a message right now."],
  ["A temporary situation (around now)","situation temporaire","These days, I’m reading a novel in English."],
  ["Describing a photo or a scene","décrire une photo","In this picture, two people are walking on a beach."],
  ["A fixed plan with a time or a person","rendez-vous prévu","I’m meeting my sister on Saturday."],
  ["Changes in progress","évolution","My English is getting better!"]],
 signal:["now","right now","at the moment","today","this week","these days","currently","Look!","Listen!","in this picture"],
 signalNote:"Compare: I <b>usually</b> paint in the morning (habit), but <b>today</b> I’m painting in the afternoon (temporary).",
 table:{head:["","I","you / we / they","he / she / it"],rows:[
  ["✚ Positive","I’<b>m</b> paint<b>ing</b>.","They’<b>re</b> paint<b>ing</b>.","She’<b>s</b> paint<b>ing</b>."],
  ["− Negative","I’<b>m not</b> painting.","They <b>aren’t</b> painting.","She <b>isn’t</b> painting."],
  ["? Question","<b>Am</b> I painting?","<b>Are</b> they painting?","<b>Is</b> she painting?"],
  ["Short answers","Yes, I <b>am</b>. / No, I’<b>m not</b>.","Yes, they <b>are</b>. / No, they <b>aren’t</b>.","Yes, she <b>is</b>. / No, she <b>isn’t</b>."]]},
 spelling:[
  "Most verbs: + <b>ing</b> → paint → painting, read → reading, walk → walking.",
  "Silent -e: drop the e → make → making, write → writing, take → taking. (But: be → being, see → seeing.)",
  "One short vowel + one consonant: double it → swim → swimming, sit → sitting, run → running, stop → stopping, get → getting.",
  "No doubling when the last syllable is not stressed: visit → visiting, open → opening. UK: travel → travelling / US: traveling.",
  "-ie → -ying: lie → lying, die → dying."],
 traps:[
  "Never forget <b>be</b>: She <s>working</s> ✗ → She <b>is</b> working ✓.",
  "State verbs are not normally used with -ing: like, love, hate, want, need, know, understand, believe, remember, prefer. I <b>need</b> help ✓ — <s>I’m needing</s> ✗.",
  "Some verbs change meaning: I <b>think</b> it’s nice (opinion) / I’m <b>thinking</b> about my trip (process). I <b>have</b> a car / I’m <b>having</b> lunch.",
  "In questions, be goes before the subject: What <b>are you</b> doing? ✓ — <s>What you are doing?</s> ✗"],
 examples:[
  ["I’m painting the garden fence.","I’m not painting a picture today.","What are you painting?"],
  ["My daughter is studying for an exam.","She isn’t going out tonight.","Is she studying in her room?"],
  ["We’re travelling around Brittany this week.","We aren’t staying in a hotel.","Are you staying at a campsite?"],
  ["It’s raining at the moment.","It isn’t raining in Lille.","Is it raining where you are?"]],
 drills:[
  ["A · Choose the correct form",[
   "c|Look! The children ___ in the sea.|swim|are swimming|swimming|1|Look! = now → are + -ing.",
   "c|Please be quiet. I ___ to the radio.|listen|listening|am listening|2|Now → am + -ing.",
   "c|I ___ what you mean.|am understanding|understand|understands|1|Understand is a state verb: no -ing.",
   "c|What ___ you doing this weekend?|do|are|is|1|Arrangement: are you doing…?",
   "c|At the moment, she ___ a novel in English.|reads|is reading|are reading|1|At the moment → is + -ing.",
   "c|I usually paint in the morning, but today I ___ in the afternoon.|paint|am painting|painted|1|Today = temporary change.",
   "c|In this picture, a man ___ a bike.|rides|is riding|ride|1|Describing a photo → is + -ing."]],
  ["B · Write the -ing form",[
   "f|write → ___|Drop the silent e.|writing",
   "f|swim → ___|Short vowel + consonant: double the m.|swimming",
   "f|sit → ___|Double the t.|sitting",
   "f|make → ___|Drop the e.|making",
   "f|lie → ___|-ie → -ying.|lying",
   "f|visit → ___|The stress is on vi-, so no doubling.|visiting"]],
  ["C · Complete, make negatives and questions",[
   "f|My son ___ (study) in Lille this year.|Temporary situation: is + -ing.|is studying",
   "f|Make it negative: They are watching TV.|aren’t + -ing.|They aren’t watching TV",
   "f|Make it a question: She is cooking dinner.|Move is before she.|Is she cooking dinner",
   "f|Short answer: Are you working today? (✗ no)|No, I + ’m not.|No, I’m not",
   "f|Short answer: Is it raining? (✓ yes)|Yes, it + is.|Yes, it is"]],
  ["D · Build the sentence",[
   "t|What / is / he / doing / right / now?|Question word + is + subject + -ing.",
   "t|In / this / picture, / two / women / are / walking / a / dog.|Describe a photo: are + -ing.",
   "t|I’m / not / working / this / afternoon.|I’m not + -ing."]],
  ["E · Simple or continuous? Find the correct sentence",[
   "c|Which sentence is correct?|She working in the garden.|She is work in the garden.|She is working in the garden.|2|is + -ing.",
   "c|Which sentence is correct?|I’m wanting a coffee.|I want a coffee.|I wanting a coffee.|1|Want is a state verb.",
   "c|Which sentence is correct?|What you are doing?|What are you doing?|What do you doing?|1|Be goes before the subject.",
   "c|My daughter ___ to the pool every Saturday. Today she ___ at home.|goes / is staying|is going / stays|go / is staying|0|Habit → present simple. Today → continuous."]]],
 task:{title:"Describe a photo",task:"Imagine a photo of a busy beach on a summer afternoon. Use the people and actions below to describe what is happening. Then add one sentence about what you are doing these days.",
  scene:[["👨‍👩‍👧","a family · have a picnic"],["🏰","two children · build a sandcastle"],["🏊","a man · swim in the sea"],["📖","an older woman · read under an umbrella"],["🐕","a couple · walk their dog"],["🏄","a teenager · windsurf"]],
  words:["In this picture…","In the foreground","In the background","On the left / right","while","It looks like…"],
  steps:["Say where it is: This picture shows… / In this picture, it’s…","Describe 4 actions with is / are + -ing.","Use positions: in the foreground, in the background, on the right…","Add an opinion: It looks like everyone is enjoying…"],
  checks:["I used is / are + -ing at least five times.","I used positions (foreground, background, left, right).","I added one negative (isn’t / aren’t).","I gave an impression: It looks like…"],
  a:"In this picture, it’s a sunny day at the beach. A family is having a picnic. Two children are building a sandcastle. A man is swimming in the sea and an older woman is reading a book under an umbrella. A couple is walking their dog. It looks like a nice day.",
  b:"This picture shows a busy beach on a summer afternoon. In the foreground, a family is having a picnic on a blue blanket, and two children are building a sandcastle next to them. In the background, a man is swimming, while a teenager is windsurfing further out. On the right, an older woman is sitting under an umbrella; she’s reading and she isn’t paying attention to the noise. It looks like everyone is enjoying the good weather. These days, I’m painting a lot of beach scenes, so this picture really inspires me!"}
},
{
 id:"past", tab:"Past simple", name:"Past simple", fr:"le prétérit (passé composé / passé simple)", icon:"⏮️", kicker:"FINISHED ACTIONS · FINISHED TIME · STORIES",
 intro:"Use it for actions that are finished at a finished time: yesterday, last summer, in 2019, two years ago. The same form works for every person — no -s!",
 when:[
  ["A finished action at a finished time","action terminée, moment terminé","I went to Brittany last summer."],
  ["A list of actions in a story","une suite d’actions","We arrived, parked the campervan and went for a swim."],
  ["A finished past habit or situation","habitude passée","When I was a child, I walked to school."],
  ["With ago (= il y a)","il y a… (temps)","I started painting ten years ago."]],
 signal:["yesterday","last night","last week","last summer","… ago","in 2019","when I was young","on Monday (past)","then","after that","What time…?","When…?"],
 signalNote:"<b>Ago</b> comes after the time: two years <b>ago</b> = il y a deux ans.",
 table:{head:["","All persons (I / you / he / she / it / we / they)"],rows:[
  ["✚ Regular verbs","She <b>painted</b>. They <b>visited</b>. (+ -ed)"],
  ["✚ Irregular verbs","She <b>went</b>. They <b>saw</b>. I <b>took</b>. (learn the form)"],
  ["− Negative","She <b>didn’t</b> (did not) <b>go</b>. — didn’t + <b>base verb</b>"],
  ["? Question","<b>Did</b> you <b>go</b>? Where <b>did</b> you <b>go</b>? — did + <b>base verb</b>"],
  ["Short answers","Yes, I <b>did</b>. / No, she <b>didn’t</b>."],
  ["Be: was / were","I / he / she / it <b>was</b> · you / we / they <b>were</b> · <b>wasn’t / weren’t</b> · <b>Was</b> it nice? <b>Were</b> you there? (no did!)"]]},
 spelling:[
  "Most verbs: + <b>ed</b> → walk → walked, paint → painted.",
  "Ends in -e: + <b>d</b> → like → liked, arrive → arrived, decide → decided.",
  "Consonant + y → <b>ied</b>: study → studied, try → tried. Vowel + y → + ed: play → played, stay → stayed.",
  "Short vowel + consonant: double it → stop → stopped, plan → planned. UK travel → travelled / US traveled.",
  "Sound of -ed: /t/ walked, stopped, watched · /d/ played, called, arrived · /ɪd/ (extra syllable) after t or d: painted, visited, needed, decided."],
 traps:[
  "Only <b>one</b> past form: did <b>OR</b> the past verb. Did you <s>saw</s>? ✗ → Did you <b>see</b>? ✓ · I didn’t <s>went</s> ✗ → I didn’t <b>go</b> ✓",
  "No -s for he / she / it: She <b>went</b> ✓ — <s>She wents</s> ✗",
  "Was / were never take did: <b>Were</b> you tired? ✓ — <s>Did you were tired?</s> ✗",
  "French trap: <i>J’ai visité Rome l’année dernière</i> → I <b>visited</b> Rome last year (NOT I have visited — the time is finished).",
  "found = trouvé (find) · founded = fondé (found a company). Learn the irregular verbs in the next tab 📚."],
 examples:[
  ["We travelled around France in a campervan.","We didn’t stay in hotels.","Where did you travel?"],
  ["I painted a landscape last Sunday.","I didn’t finish it.","Did you finish your painting?"],
  ["My daughter went swimming yesterday.","She didn’t swim for long.","Did she go with a friend?"],
  ["The weather was beautiful.","It wasn’t cold.","Was it hot in the south?"],
  ["The children were happy.","They weren’t tired.","Were they happy at the campsite?"]],
 drills:[
  ["A · Write the past form",[
   "f|go → ___|Irregular.|went",
   "f|see → ___|Irregular.|saw",
   "f|eat → ___|Irregular.|ate",
   "f|buy → ___|Irregular: same as bring → brought.|bought",
   "f|take → ___|Irregular.|took",
   "f|write → ___|Irregular.|wrote",
   "f|study → ___|Consonant + y → ied.|studied",
   "f|stop → ___|Double the p.|stopped",
   "f|arrive → ___|Ends in e: just + d.|arrived",
   "f|stay → ___|Vowel + y: just + ed.|stayed"]],
  ["B · Choose the correct form",[
   "c|Last summer we ___ around France in a campervan.|travel|travelled|have travelled|1|Last summer = finished time.",
   "c|I ___ to the beach yesterday.|didn’t go|didn’t went|don’t went|0|didn’t + base verb.",
   "c|___ you enjoy your trip?|Do|Did|Were|1|Past question with a main verb (enjoy) → did.",
   "c|The weather ___ beautiful last weekend.|were|was|did|1|The weather = it → was.",
   "c|___ the children happy at the campsite?|Did|Was|Were|2|The children = they → were.",
   "c|We ___ a lovely restaurant two days ago.|find|founded|found|2|Find → found.",
   "c|Did she ___ her paintings?|sold|sell|sells|1|Did + base verb.",
   "c|I started painting ten years ___.|ago|since|before|0|Ten years ago = il y a dix ans."]],
  ["C · Make it negative, a question or a short answer",[
   "f|Make it negative: I bought a new easel.|didn’t + base verb (buy).|I didn’t buy a new easel",
   "f|Make it a question: She took the train.|Did + she + base verb (take).|Did she take the train",
   "f|Make it negative: It was cold.|was → wasn’t.|It wasn’t cold",
   "f|Make it a question: They were tired.|Were goes first. No did!|Were they tired",
   "f|Short answer: Did you visit Brittany? (✓ yes)|Yes, I + did.|Yes, I did",
   "f|Short answer: Was the hotel expensive? (✗ no)|No, it + wasn’t.|No, it wasn’t"]],
  ["D · Tell the story (one gap at a time)",[
   "f|Last Saturday, I ___ (get) up early.|Get is irregular.|got",
   "f|Then I ___ (drive) to the coast.|Drive is irregular.|drove",
   "f|I ___ (paint) the sea for two hours.|Regular verb: + ed.|painted",
   "f|At lunchtime, I ___ (have) a sandwich in a café.|Have is irregular.|had",
   "f|I ___ (not / stay) late because it was cold.|didn’t + base verb.|didn’t stay",
   "t|Where / did / you / go / last / summer?|Question word + did + subject + base verb."]],
  ["E · Sounds and traps",[
   "c|In which verb does -ed sound like an extra syllable /ɪd/?|walked|played|painted|2|After t or d → /ɪd/: paint-ed.",
   "c|-ed in <i>stopped</i> sounds like…|/t/|/d/|/ɪd/|0|After p → /t/.",
   "c|Which sentence is correct?|Did you saw the sea?|Did you see the sea?|Did you seen the sea?|1|Did + base verb.",
   "c|Which sentence is correct?|I have visited Rome last year.|I visited Rome last year.|I visit Rome last year.|1|Last year is finished → past simple.",
   "c|Which sentence is correct?|Did you were at home?|Were you at home?|Was you at home?|1|You → were, and no did."]]],
 task:{title:"Tell me about your last trip or weekend",task:"Describe your last weekend or your last holiday. Say where you went, who you were with, what you did, what the weather was like, and one thing you didn’t do.",
  words:["last summer / last weekend","first","then","after that","finally","was / were","didn’t"],
  steps:["Set the time and place: Last summer, we went to…","Who with: I was with… / We were…","Three or four actions in order: First… Then… After that…","Weather and feelings: The weather was… It wasn’t…","One negative and an ending: We didn’t… In the end…"],
  checks:["I used at least six past verbs.","I used at least three irregular verbs (went, saw, ate…).","I used didn’t + base verb once.","I used was / were.","I used sequence words."],
  a:"Last weekend, I stayed near home. On Saturday morning, I went swimming with my daughter. After that, we ate at an Asian restaurant. The food was very good. On Sunday, I painted in the garden. I didn’t go out in the evening because I was tired.",
  b:"Last summer, we spent about a month travelling around France in a campervan. First, we drove to Brittany, where we stayed at a small campsite near the sea. The weather wasn’t always good, but we didn’t mind. After that, we went south and rented a house so that the children could join us. We swam, ate outside every evening, and I painted a few landscapes. It was a wonderful holiday, and I came home full of ideas for new paintings."}
},
{
 id:"pastc", tab:"Past continuous", name:"Past continuous", fr:"l’imparfait (être en train de, au passé)", icon:"🎞️", kicker:"IN PROGRESS IN THE PAST · BACKGROUND · INTERRUPTIONS",
 intro:"Use it to describe an action that was in progress at a moment in the past — the background of a story. It often translates the French imparfait: Il pleuvait. Je peignais.",
 when:[
  ["An action in progress at a past moment","en cours à un moment passé","At 8 p.m. yesterday, I was cooking."],
  ["The background of a story","le décor d’une histoire","The sun was shining and people were walking on the beach."],
  ["Two long actions at the same time (while)","deux actions en même temps","While I was painting, my daughter was reading."],
  ["A long action interrupted by a short one","action interrompue","I was driving when my phone rang."]],
 signal:["at 8 o’clock yesterday","at that moment","all evening","all day","while","when (+ interruption)","this time last year"],
 signalNote:"Think of a film: the past continuous is the <b>scene</b>; the past simple is the <b>event</b> that happens in it.",
 table:{head:["","I / he / she / it","you / we / they"],rows:[
  ["✚ Positive","She <b>was</b> paint<b>ing</b>.","They <b>were</b> paint<b>ing</b>."],
  ["− Negative","She <b>wasn’t</b> painting.","They <b>weren’t</b> painting."],
  ["? Question","<b>Was</b> she painting?","<b>Were</b> they painting? · What <b>were</b> you doing?"],
  ["Short answers","Yes, she <b>was</b>. / No, she <b>wasn’t</b>.","Yes, they <b>were</b>. / No, they <b>weren’t</b>."]]},
 spelling:[
  "<b>Was</b> with I / he / she / it — <b>were</b> with you / we / they.",
  "Singular group nouns take was: my family <b>was</b>…, the team <b>was</b>… People = plural → people <b>were</b>…",
  "-ing spelling is the same as the present continuous: swimming, writing, sitting, lying.",
  "In fast speech, was sounds like /wəz/ and were like /wə/: <i>I was painting</i> → /aɪ wəz ˈpeɪntɪŋ/."],
 traps:[
  "State verbs stay in the past simple: I <b>knew</b> ✓ — <s>I was knowing</s> ✗. I <b>wanted</b> ✓ — <s>I was wanting</s> ✗.",
  "Never forget was / were: <s>I painting when…</s> ✗ → I <b>was</b> painting when… ✓",
  "Don’t use it for a complete, finished action: <s>Last year I was going to Spain</s> ✗ → Last year I <b>went</b> to Spain ✓.",
  "French imparfait is not always past continuous! A past <b>habit</b> → past simple or used to: <i>Je nageais tous les jours</i> → I <b>swam</b> / I <b>used to swim</b> every day."],
 examples:[
  ["At 7 o’clock last night, I was painting.","I wasn’t watching TV.","What were you doing at 7?"],
  ["It was raining when we arrived at the campsite.","It wasn’t snowing.","Was it raining when you arrived?"],
  ["The children were playing on the beach.","They weren’t swimming.","Were they playing together?"],
  ["While I was walking by the sea, I saw a seal.","I wasn’t looking at my phone.","What were you doing when you saw it?"]],
 drills:[
  ["A · Was or were? Choose the correct form",[
   "c|At 9 p.m. yesterday, I ___ a film.|watched|was watching|were watching|1|At a precise past moment → was + -ing.",
   "c|The children ___ in the garden.|was playing|were playing|playing|1|The children = they → were.",
   "c|What ___ you doing when I called?|was|were|did|1|You → were.",
   "c|My daughter ___ when I got home. She was in the kitchen.|wasn’t sleeping|didn’t sleeping|weren’t sleeping|0|She → wasn’t + -ing.",
   "c|When we arrived, the sun ___.|shone|was shining|is shining|1|Background description → was + -ing.",
   "c|I ___ the answer.|was knowing|knew|were knowing|1|Know is a state verb.",
   "c|My family ___ dinner when the lights went out.|were having|was having|was have|1|My family (one group) → was."]],
  ["B · Complete with was / were + -ing",[
   "f|I ___ (paint) when the doorbell rang.|I → was + -ing.|was painting",
   "f|They ___ (wait) for the bus.|They → were + -ing.|were waiting",
   "f|It ___ (snow) all day.|It → was + -ing.|was snowing",
   "f|We ___ (drive) along the coast at midnight.|We → were + -ing.|were driving",
   "f|He ___ (not / listen) to the guide.|wasn’t + -ing.|wasn’t listening",
   "f|Make it a question: You were sleeping.|Were + you + -ing.|Were you sleeping"]],
  ["C · Make it negative, a question or a short answer",[
   "f|Make it negative: She was reading a magazine.|was → wasn’t.|She wasn’t reading a magazine",
   "f|Make it a question: They were having dinner.|Were goes first.|Were they having dinner",
   "f|Short answer: Were you sleeping? (✗ no)|No, I + wasn’t.|No, I wasn’t",
   "f|Short answer: Was it raining? (✓ yes)|Yes, it + was.|Yes, it was",
   "t|What / was / she / doing / at / ten / o’clock?|Question word + was + subject + -ing."]],
  ["D · Find the correct sentence",[
   "c|Which sentence is correct?|We was walking on the beach.|We were walking on the beach.|We were walk on the beach.|1|We → were + -ing.",
   "c|Which sentence is correct?|I was wanting to go home.|I wanted to go home.|I were wanting to go home.|1|Want is a state verb.",
   "c|Which sentence is correct? (a finished trip)|In 2019, I was going to Spain for a week.|In 2019, I went to Spain for a week.|In 2019, I were going to Spain.|1|A complete finished action → past simple.",
   "c|<i>Quand j’étais petite, je nageais tous les jours.</i>|When I was little, I was swimming every day.|When I was little, I swam every day.|When I was little, I were swimming every day.|1|A past habit → past simple (or used to)."]]],
 task:{title:"Describe a scene from the past",task:"Think of a moment when you arrived somewhere (a campsite, a beach, a party, a town). Describe the scene: what was the weather like and what were the people doing? Finish with one event in the past simple.",
  words:["When we arrived…","was / were + -ing","while","Meanwhile","Suddenly…"],
  steps:["Set the moment: When I arrived at…, it was…","Weather: The sun was shining / It was raining…","Three people and what they were doing.","Use while for two things at the same time.","End with one event: Suddenly, … (past simple)."],
  checks:["I used was / were + -ing at least four times.","I used while once.","I used was with I / he / she / it and were with you / we / they.","I ended with a past simple event."],
  a:"When we arrived at the campsite, it was raining. Some people were sitting under their tents. Two children were playing with a ball. A man was cooking on a barbecue. My daughter was sleeping in the campervan. Suddenly, the sun came out!",
  b:"When we arrived at the campsite in Brittany, it was late afternoon and a light rain was falling. A few families were sitting under their awnings, chatting and drinking tea, while their children were running between the pitches with a football. Near the entrance, a man was trying to light a barbecue, but the wind was blowing out the flames. Meanwhile, my daughter was sleeping in the back of the campervan. Suddenly, the clouds disappeared, and everybody came out to look at the rainbow over the sea."}
},
{
 id:"story", tab:"Past simple + continuous", name:"Past simple or past continuous?", fr:"prétérit ou imparfait ?", icon:"📖", kicker:"TELL A STORY · WHEN AND WHILE",
 intro:"Good stories mix both tenses: the past continuous paints the background, the past simple tells what happened. This is the key to telling a story in your CLOE speaking test.",
 when:[
  ["Long background action + short event","action longue + événement court","I <b>was painting</b> when it <b>started</b> to rain."],
  ["while + long action (past continuous)","pendant que…","<b>While</b> we <b>were driving</b>, the children <b>were singing</b>."],
  ["when + short event (past simple)","quand…","<b>When</b> the phone <b>rang</b>, I <b>was cooking</b>."],
  ["A series of finished actions → all past simple","une suite d’actions","I <b>opened</b> the door, <b>saw</b> my friend and <b>smiled</b>."],
  ["Meaning changes!","attention au sens","When she arrived, I <b>made</b> tea (after she arrived) / I <b>was making</b> tea (I had already started)."]],
 signal:["when","while","as","suddenly","then","at that moment","in the end"],
 signalNote:"Story recipe: <b>background</b> (was / were + -ing) ➜ <b>event</b> (past simple) ➜ <b>result</b> (past simple) ➜ <b>ending</b> (In the end…).",
 table:{head:["","Past continuous = the scene 🎞️","Past simple = the event ⚡"],rows:[
  ["Form","was / were + -ing","-ed or irregular form"],
  ["Length","long, in progress, unfinished at that moment","short, complete"],
  ["Typical link","<b>while</b> I was walking…","<b>when</b> I saw…"],
  ["Example","I <b>was walking</b> the dog…","…when it <b>started</b> to rain."]]},
 spelling:[
  "You can start with either part: <i>When the phone rang, I was cooking</i> = <i>I was cooking when the phone rang</i>.",
  "Put a comma when the when / while clause comes first: <b>While</b> I was driving<b>,</b> I saw a deer.",
  "Useful story words: First… / At first… / Then… / Suddenly… / Luckily… / Unfortunately… / In the end…"],
 traps:[
  "<s>When I was arriving, they had dinner.</s> ✗ → When I <b>arrived</b>, they <b>were having</b> dinner. ✓ (Arrive is short; dinner is the long action.)",
  "Don’t use while with a short event: <s>While the phone rang…</s> ✗ → <b>When</b> the phone rang… ✓",
  "A list of quick actions = all past simple: I got up, had a coffee and left. (Not was getting up…)"],
 examples:[
  ["I was walking the dog when it started to rain.","I wasn’t carrying an umbrella.","What were you doing when it started to rain?"],
  ["While we were driving, we saw a deer.","We weren’t going fast.","Were you driving when you saw it?"],
  ["When I got home, my daughter was cooking.","She wasn’t watching TV.","Was she cooking when you got home?"]],
 drills:[
  ["A · Choose the correct form",[
   "c|I ___ a shower when the phone rang.|took|was taking|were taking|1|Long action interrupted → was + -ing.",
   "c|While we ___ along the coast, we saw dolphins.|drove|were driving|was driving|1|While + long action → were + -ing.",
   "c|When I got home, my daughter ___ dinner.|was cooking|cooks|were cooking|0|She had already started → was cooking.",
   "c|She ___ when she was walking in the forest.|was falling|fell|falls|1|Short event → past simple.",
   "c|What ___ when the accident happened?|did you do|were you doing|you were doing|1|Activity in progress at that moment.",
   "c|When the film finished, we ___ to bed.|were going|went|go|1|One action after another → past simple.",
   "c|___ the phone rang, I was cooking.|While|When|During|1|When + short event."]],
  ["B · Complete each gap",[
   "f|I ___ (walk) by the sea when it started to rain.|Long background action.|was walking",
   "f|I was walking by the sea when it ___ (start) to rain.|Short event.|started",
   "f|While she ___ (paint), her phone rang.|While + long action.|was painting",
   "f|We ___ (have) dinner when the lights went out.|Long action, we → were.|were having",
   "f|The children were playing when their father ___ (arrive).|Short event.|arrived",
   "f|I ___ (see) an old friend while I was shopping.|Short event: see is irregular.|saw"]],
  ["C · Build the sentence",[
   "t|What / were / you / doing / when / the / storm / started?|What + were + you + -ing + when + past simple.",
   "t|While / I / was / driving, / I / saw / a / deer.|While + past continuous, + past simple.",
   "t|When / we / arrived, / it / was / raining.|When + past simple, + past continuous."]],
  ["D · Find the correct sentence",[
   "c|Which sentence is correct?|When I was arriving, they had dinner.|When I arrived, they were having dinner.|When I arrived, they were have dinner.|1|Arrive = short; dinner = long.",
   "c|Which sentence is correct?|While the phone rang, I was cooking.|When the phone rang, I was cooking.|When the phone was ringing, I cooked.|1|Short event → when + past simple.",
   "c|Which sentence is correct?|I was getting up, having a coffee and leaving.|I got up, had a coffee and left.|I got up, was having a coffee and was leaving.|1|A list of quick actions → past simple.",
   "c|“When she arrived, I made tea.” What does it mean?|I started making tea after she arrived.|I was already making tea.|I made tea every day.|0|Past simple + past simple = one after the other."]]],
 task:{title:"Tell a short story",task:"Tell a short story about a moment when something unexpected happened — on a trip, at the weekend or at home. Set the scene with the past continuous, then tell the events with the past simple.",
  words:["One day / One evening","was / were + -ing","while","when","Suddenly","Luckily","In the end"],
  steps:["Background: One evening last summer, I was… The sun was…","The event: Suddenly, … (past simple)","What you did next: I… Then I…","Ending: In the end, … / Luckily, …"],
  checks:["I set the scene with was / were + -ing.","I used when and while correctly.","I told the main events in the past simple.","I gave an ending with In the end / Luckily."],
  a:"Last summer, we were driving to Brittany. It was raining and the children were sleeping. Suddenly, we heard a strange noise. We had a flat tyre! We stopped by the road. While I was looking for the tools, a kind man stopped and helped us. In the end, we arrived at the campsite at midnight.",
  b:"One evening last summer, I was painting by a lake while my family was preparing dinner at the campsite. The light was perfect and everything was calm. Suddenly, a strong wind started to blow and my easel fell into the water! While I was trying to get it back, a family who were walking nearby came to help me. They didn’t speak French, so we talked in English. In the end, I saved the painting, and we invited them to share our dinner."}
},
{
 id:"pp", tab:"Present perfect", name:"Present perfect", fr:"le present perfect (passé ↔ présent)", icon:"🔗", kicker:"EXPERIENCE · NEWS · JUST / ALREADY / YET · FOR / SINCE",
 intro:"The present perfect connects the past to now. Use it when the time is not given or not finished: your life experience, recent news with a result now, and situations that started in the past and continue today.",
 when:[
  ["Life experience (no time given)","expérience de vie","I have visited Scotland twice. Have you ever tried sushi?"],
  ["Recent news with a result now","nouvelle récente, résultat visible","I’ve lost my keys (I can’t find them now). She’s passed her exam!"],
  ["just / already / yet","juste / déjà / pas encore","I’ve just finished. I’ve already eaten. I haven’t finished yet."],
  ["Started in the past and still true now (for / since)","depuis… (et ça continue)","I’ve lived here for fifteen years. I’ve painted since 2015."],
  ["Unfinished time: today, this week, this year, so far","période pas terminée","I’ve had three coffees today."]],
 signal:["ever","never","before","just","already","yet","still","recently","so far","for","since","How long…?","today","this week","this year","twice","three times"],
 signalNote:"<b>ever / never / just / already</b> go between have and the participle (I’ve <b>never</b> been). <b>yet</b> goes at the end (Have you finished <b>yet</b>?).",
 table:{head:["","I / you / we / they","he / she / it"],rows:[
  ["✚ Positive","I’<b>ve</b> (have) <b>visited</b> Rome.","She’<b>s</b> (has) <b>visited</b> Rome."],
  ["− Negative","I <b>haven’t</b> visited Rome.","She <b>hasn’t</b> visited Rome."],
  ["? Question","<b>Have</b> you <b>ever</b> visited Rome?","<b>Has</b> she visited Rome?"],
  ["Short answers","Yes, I <b>have</b>. / No, I <b>haven’t</b>.","Yes, she <b>has</b>. / No, she <b>hasn’t</b>."],
  ["How long?","<b>How long have</b> you lived here?","<b>How long has</b> she worked there?"]]},
 spelling:[
  "Form = <b>have / has + past participle</b> (the 3rd column of the verb list).",
  "Regular verbs: participle = past simple: visited, played, studied, stopped.",
  "Irregular verbs: learn the 3rd form: go → <b>gone</b>, see → <b>seen</b>, eat → <b>eaten</b>, do → <b>done</b>, be → <b>been</b>, write → <b>written</b>, take → <b>taken</b>.",
  "<b>for</b> + a duration: for ten years, for two weeks, for a long time. <b>since</b> + a starting point: since 2010, since Monday, since I was a child.",
  "<b>been</b> vs <b>gone</b>: She has <b>been</b> to Spain (she went and came back) · She has <b>gone</b> to Spain (she is there now)."],
 traps:[
  "<b>No finished time</b> with the present perfect: <s>I have seen him yesterday</s> ✗ → I <b>saw</b> him yesterday ✓.",
  "French trap: <i>J’habite ici depuis 10 ans</i> → I <b>have lived</b> here <b>for</b> 10 years ✓ — <s>I live here since 10 years</s> ✗.",
  "<i>depuis</i> + duration → <b>for</b>; <i>depuis</i> + date / moment → <b>since</b>.",
  "He / she / it → <b>has</b>: She <b>has</b> finished ✓ — <s>She have finished</s> ✗. (She’s finished = She has finished.)",
  "Use the participle, not the past simple: I have <b>eaten</b> ✓ — <s>I have ate</s> ✗."],
 examples:[
  ["I have visited Scotland twice.","I have never been to Ireland.","Have you ever been to Ireland?"],
  ["My daughter has just passed her driving test.","She hasn’t bought a car yet.","Has she bought a car yet?"],
  ["We’ve lived in this house for twelve years.","We haven’t moved since 2013.","How long have you lived there?"],
  ["I’ve already finished my painting.","I haven’t framed it yet.","Have you framed it yet?"]],
 drills:[
  ["A · Write the past participle",[
   "f|go → have ___|Irregular: 3rd form.|gone|been",
   "f|see → have ___|Irregular: 3rd form.|seen",
   "f|eat → have ___|Irregular: 3rd form.|eaten",
   "f|write → have ___|Irregular: double t.|written",
   "f|take → have ___|Irregular: 3rd form.|taken",
   "f|do → have ___|Irregular: 3rd form.|done",
   "f|buy → have ___|Same as the past simple.|bought",
   "f|swim → have ___|swim · swam · ___|swum",
   "f|visit → have ___|Regular: + ed.|visited"]],
  ["B · Have or has? Choose the correct form",[
   "c|I ___ to Scotland twice.|have been|has been|was|0|Experience, I → have been.",
   "c|My daughter ___ her exam!|have passed|has passed|has pass|1|She → has + participle.",
   "c|___ you ever tried Indian food?|Did|Have|Has|1|Ever + experience → Have you ever…?",
   "c|___ your son ever been to London?|Have|Has|Is|1|Your son = he → has.",
   "c|I ___ my keys. I can’t open the door!|lost|have lost|was losing|1|Result now → present perfect.",
   "c|She isn’t here. She ___ to the shops.|has been|has gone|have gone|1|She is there now → gone."]],
  ["C · Just, already, yet, ever, never",[
   "c|Have you finished your painting ___?|already|yet|just|1|Yet goes at the end of questions.",
   "c|I’ve ___ finished. Look, the paint is still wet!|yet|just|ever|1|Just = a very short time ago.",
   "c|“Shall we book the campsite?” “I’ve ___ booked it!”|yet|ever|already|2|Already = earlier than expected.",
   "c|I’ve ___ been to Corsica. I’d love to go!|ever|never|yet|1|Never = not at any time.",
   "c|We haven’t eaten ___.|yet|already|just|0|Yet goes at the end of negatives.",
   "t|Have / you / ever / been / to / Scotland?|Have + you + ever + participle.",
   "f|Put <i>already</i> in the sentence: I have booked the hotel.|Between have and the participle.|I have already booked the hotel|I’ve already booked the hotel"]],
  ["D · For or since?",[
   "f|___ last summer|A starting point.|since",
   "f|___ three weeks|A duration.|for",
   "f|___ I was a child|A starting point.|since",
   "f|___ Monday|A starting point.|since",
   "f|___ a long time|A duration.|for",
   "c|I’ve lived here ___ 2010.|for|since|from|1|2010 is a starting point.",
   "c|He has worked there ___ fifteen years.|since|for|ago|1|Fifteen years is a duration.",
   "t|How / long / have / you / lived / in / Lille?|How long + have + you + participle."]],
  ["E · Make it negative, a question or a short answer",[
   "f|Make it negative: I have finished the book.|have → haven’t.|I haven’t finished the book",
   "f|Make it a question: She has visited London.|Has goes first.|Has she visited London",
   "f|Make it negative with yet: We have booked the campsite.|haven’t + participle + yet (at the end).|We haven’t booked the campsite yet",
   "f|Short answer: Have you ever painted a portrait? (✗ no)|No, I + haven’t.|No, I haven’t",
   "f|Short answer: Has she finished? (✓ yes)|Yes, she + has.|Yes, she has"]],
  ["F · French traps",[
   "c|<i>J’habite à Lille depuis 20 ans.</i>|I live in Lille since 20 years.|I have lived in Lille for 20 years.|I lived in Lille for 20 years.|1|Still true now + duration → have lived + for.",
   "c|<i>Je peins depuis 2015.</i>|I have painted since 2015.|I paint since 2015.|I am painting for 2015.|0|Still true now + starting point → have painted + since.",
   "c|Which sentence is correct?|I have seen this film last week.|I saw this film last week.|I have saw this film.|1|Last week is finished → past simple.",
   "c|Which sentence is correct?|She have just arrived.|She has just arrive.|She has just arrived.|2|She → has + participle."]]],
 task:{title:"Talk about your experiences",task:"Talk about your life experiences: places you have visited (and how many times), something you have never done but would like to do, and how long you have lived where you live or done your hobby.",
  words:["I’ve been to…","twice / three times","I’ve never…","I’ve already…","I haven’t… yet","for","since","So far this year…"],
  steps:["Where you live: I’ve lived in / near… for / since…","Places: I’ve been to… twice. I’ve never been to…","Your hobby: I’ve painted since… So far this year, I’ve…","Something not done yet: I haven’t… yet, but I’d like to."],
  checks:["I used have / has + participle at least five times.","I used for AND since correctly.","I used never and already or yet.","I didn’t use a finished time (yesterday, last year) with the present perfect."],
  a:"I have lived near Lille for many years. I have visited a lot of regions in France. I have been to Brittany three times, but I have never been to Corsica. I have painted since I was young. This year, I have already finished five paintings, but I haven’t sold any yet.",
  b:"I’ve lived near Lille for most of my life, and I’ve seen the city change a lot. I’ve travelled quite a lot in France — I’ve been to Brittany several times and I’ve explored the south in a campervan — but I’ve never visited Corsica, which is on my list. I’ve loved drawing since I was a child, and over the last few years I’ve started painting landscapes more seriously. So far this year, I’ve finished five paintings, although I haven’t shown them to anyone yet!"}
},
{
 id:"ppps", tab:"Present perfect vs past simple", name:"Present perfect or past simple?", fr:"present perfect ou prétérit ?", icon:"⚖️", kicker:"THE MOST IMPORTANT CHOICE · TIME FINISHED OR NOT?",
 intro:"Ask yourself one question: is the time finished or given? Yes → past simple. No time, or time not finished → present perfect. In conversation, we often ask in the present perfect and give details in the past simple.",
 when:[
  ["Present perfect: no time, the experience is what matters","pas de moment précis","I’ve been to Scotland."],
  ["Past simple: you give the time or details (when, where, how)","moment précis / détails","I went there in 2018. It rained every day!"],
  ["Present perfect: still true now","ça continue","I’ve lived in Lille for ten years. (I still live there.)"],
  ["Past simple: finished situation","c’est fini","I lived in Paris for five years. (I don’t live there now.)"],
  ["When…? questions → always past simple","Quand… ? = prétérit","When did you go? ✓ — When have you gone? ✗"]],
 signal:["PP: ever · never · just · already · yet · for / since (until now) · so far · today · this week","PS: yesterday · last … · … ago · in 2019 · When…? · What time…? · when I was…"],
 signalNote:"<b>This morning</b>: at 10 a.m. → I’ve had two coffees this morning (still morning). At 4 p.m. → I had two coffees this morning (morning finished).",
 table:{head:["","Present perfect 🔗","Past simple ⏮️"],rows:[
  ["Time","not given or not finished","finished and given"],
  ["Form","have / has + participle","-ed or irregular past"],
  ["Question","<b>Have</b> you <b>been</b> to Rome?","<b>When did</b> you <b>go</b>?"],
  ["Example","I’ve lost my phone. (Where is it?)","I lost it on the train yesterday."],
  ["Conversation","Have you ever tried surfing?","Yes, I tried it in Biarritz last year. I fell a lot!"]]},
 spelling:[
  "The classic pattern: ① question in the present perfect ➜ ② short answer ➜ ③ details in the past simple.",
  "“Have you seen the new exhibition?” “Yes, I <b>have</b>. I <b>saw</b> it last Saturday. It <b>was</b> amazing.”",
  "A person who is no longer alive → past simple: My grandfather <b>loved</b> painting."],
 traps:[
  "<s>I have visited Rome in 2019.</s> ✗ → I <b>visited</b> Rome in 2019. ✓",
  "<s>When have you arrived?</s> ✗ → When <b>did</b> you arrive? ✓",
  "<s>Did you ever go to Scotland?</s> (unnatural) → <b>Have</b> you ever <b>been</b> to Scotland? ✓",
  "<s>I live here since ten years.</s> ✗ → I’<b>ve lived</b> here <b>for</b> ten years. ✓"],
 examples:[
  ["I’ve been to Scotland. I went there in 2018.","I haven’t been back since then.","Have you been to Scotland? When did you go?"],
  ["She has lost her phone. She lost it on the train.","She hasn’t found it yet.","Has she found it? Where did she lose it?"],
  ["I’ve lived in Lille for ten years. Before that, I lived in Paris.","I didn’t like living in Paris.","How long have you lived in Lille?"]],
 drills:[
  ["A · Choose the correct form",[
   "c|I ___ to Edinburgh in 2018.|have been|went|have gone|1|In 2018 = finished time.",
   "c|___ you ever ___ snails?|Did / eat|Have / eaten|Have / ate|1|Ever + experience → Have … eaten.",
   "c|“Have you been to Italy?” “Yes, I ___ there two years ago.”|have gone|went|have been|1|Two years ago → past simple.",
   "c|When ___ the exhibition?|have you seen|did you see|you saw|1|When…? → past simple.",
   "c|She ___ in Paris for three years, then she moved to Lille.|has lived|lived|has been|1|Finished situation.",
   "c|We ___ three paintings so far this month.|sold|have sold|were selling|1|So far = until now.",
   "c|I ___ him yesterday.|have seen|saw|see|1|Yesterday → past simple.",
   "c|It’s 10 a.m. I ___ two coffees this morning.|had|have had|was having|1|The morning is not finished.",
   "c|It’s 4 p.m. I ___ two coffees this morning.|had|have had|have|0|The morning is finished.",
   "c|My grandfather ___ painting. He died in 2010.|loved|has loved|has been loving|0|He is no longer alive → past simple."]],
  ["B · Complete each gap",[
   "f|I ___ (visit) Rome last year.|Last year → past simple.|visited",
   "f|Have you ever ___ (try) surfing?|Have + participle.|tried",
   "f|I ___ (never / see) the Northern Lights.|have + never + participle (see → seen).|have never seen",
   "f|We ___ (go) to the coast last weekend.|Last weekend → past simple.|went",
   "f|She ___ (already / finish) her painting.|has + already + participle.|has already finished",
   "f|They ___ (move) here in 2015.|In 2015 → past simple.|moved",
   "f|They ___ (live) here since 2015.|Since → present perfect.|have lived"]],
  ["C · Build the conversation",[
   "t|Have / you / ever / been / to / Brittany?|① Present perfect question.",
   "t|When / did / you / go / there?|② When → past simple.",
   "t|I / went / there / two / years / ago.|③ Details → past simple."]],
  ["D · Find the correct version",[
   "c|Which conversation is correct?|“Have you been to Rome?” “Yes, I have been there in 2019.”|“Did you go to Rome?” “Yes, I have gone in 2019.”|“Have you been to Rome?” “Yes, I went there in 2019.”|2|Question PP → details PS.",
   "c|Which sentence is correct?|When have you started painting?|When did you start painting?|When you started painting?|1|When → past simple.",
   "c|Which sentence is correct?|I live in Lille since ten years.|I’ve lived in Lille for ten years.|I lived in Lille since ten years.|1|Still true + duration → have lived + for.",
   "c|Which sentence is correct?|I’ve finished my painting yesterday.|I finished my painting yesterday.|I’ve finish my painting yesterday.|1|Yesterday → past simple."]]],
 task:{title:"One experience, two tenses",task:"Tell someone about one experience you have had (a place you have visited or something new you have tried). Start with the present perfect, then give the details with the past simple: when, where, who with, what happened and how it was.",
  words:["Have I ever…? Yes, I’ve…","I went / I tried…","in 2018 / last spring / … ago","It was…","Since then, I’ve…"],
  steps:["Introduce the experience: I’ve been to… / I’ve tried…","When and who with: I went there in… with…","What happened: We visited… It rained… (past simple)","How it was: It was… I loved…","Link back to now: Since then, I’ve… / I’ve never…"],
  checks:["I introduced the experience with the present perfect.","I gave the details in the past simple.","I used a finished time expression (in…, last…, … ago).","I came back to now with Since then, I’ve… or I’ve never…"],
  a:"I have been to Scotland once. I went there in 2018 with my family. We visited Edinburgh and we walked a lot. It rained every day, but we loved it. I haven’t been back since then, but I would like to go again.",
  b:"Have I ever done something unusual? Yes — I’ve painted outdoors in the rain! It happened last spring in Brittany. I was painting a small harbour when the weather suddenly changed. I didn’t want to stop, so I put up an umbrella and kept going. The colours ran a little, but the result was surprisingly beautiful. Since then, I’ve painted outside in all kinds of weather, and that painting has become one of my favourites."}
},
{
 id:"fut", tab:"Future forms", name:"Future · will, going to, present continuous", fr:"le futur", icon:"🔮", kicker:"PLANS · ARRANGEMENTS · DECISIONS · PREDICTIONS",
 intro:"English has several futures. Choose by meaning: a plan you have already decided (going to), an arrangement with a time or person (present continuous), or a decision, promise or opinion now (will).",
 when:[
  ["be going to: a plan or intention decided before","projet, intention","I’m going to paint the sea next weekend."],
  ["be going to: evidence now","je le vois venir","Look at those clouds! It’s going to rain."],
  ["Present continuous: a fixed arrangement","rendez-vous fixé","I’m meeting my sister on Saturday at 10."],
  ["will: a decision at the moment of speaking, an offer, a promise","décision immédiate, offre, promesse","It’s cold. I’ll close the window. I’ll help you!"],
  ["will: prediction or opinion (I think…, probably)","prédiction, opinion","I think it will be sunny tomorrow."],
  ["Present simple: timetables","horaires","The train leaves at 8:15."]],
 signal:["tomorrow","next week","next summer","soon","in two days","this weekend","tonight","I think…","I’m sure…","probably","I hope…"],
 signalNote:"After <b>when / if / as soon as</b> about the future, use the present simple: When I <b>arrive</b>, I’ll call you. ✓ — <s>When I will arrive</s> ✗",
 table:{head:["","will","be going to"],rows:[
  ["✚ Positive","I / she / they <b>will</b> (’ll) <b>go</b>.","I’<b>m going to</b> go. She’<b>s going to</b> go. They’<b>re going to</b> go."],
  ["− Negative","I <b>won’t</b> (will not) <b>go</b>.","I’<b>m not going to</b> go. She <b>isn’t going to</b> go."],
  ["? Question","<b>Will</b> you <b>go</b>?","<b>Are</b> you <b>going to</b> go? <b>Is</b> she <b>going to</b> go?"],
  ["Short answers","Yes, I <b>will</b>. / No, I <b>won’t</b>.","Yes, I <b>am</b>. / No, she <b>isn’t</b>."]]},
 spelling:[
  "will + <b>base verb</b>, for every person: she will <b>go</b> (no -s, no to).",
  "going to + <b>base verb</b>: I’m going to <b>visit</b>.",
  "In speech, going to often sounds like <i>gonna</i> — understand it, but write going to.",
  "won’t /wəʊnt/ ≠ want /wɒnt/: listen carefully!"],
 traps:[
  "<s>I will to go.</s> ✗ → I will <b>go</b>. ✓",
  "<s>When I will arrive, I’ll call you.</s> ✗ → When I <b>arrive</b>, I’ll call you. ✓",
  "Plans: <s>I go to the cinema tomorrow.</s> ✗ → I’m <b>going</b> to the cinema tomorrow / I’m <b>going to go</b>… ✓",
  "Instant decision: “The phone’s ringing.” “I’<b>ll</b> answer it!” ✓ — <s>I’m going to answer it</s> (sounds pre-planned)."],
 examples:[
  ["I’m going to visit my son next month.","I’m not going to drive.","Are you going to take the train?"],
  ["I’m meeting a friend for lunch tomorrow.","We aren’t meeting at the restaurant.","Where are you meeting?"],
  ["I think it will be sunny on Saturday.","It won’t rain.","Will it be warm?"]],
 drills:[
  ["A · Choose the best future form",[
   "c|Look at the sky! It ___ rain.|will|is going to|goes to|1|Evidence now → going to.",
   "c|“I’m thirsty.” “I ___ get you a glass of water.”|am going to|will|am getting|1|Offer / instant decision → will.",
   "c|I ___ my sister on Saturday at 11. We’ve booked a table.|will meet|am meeting|meet|1|Fixed arrangement → present continuous.",
   "c|The train ___ at 7:45 tomorrow morning.|leaves|will leaving|is leave|0|Timetable → present simple.",
   "c|I think you ___ love this book.|are going|will|are|1|I think + prediction → will.",
   "c|When I ___ home, I’ll call you.|will get|get|am going to get|1|After when → present simple.",
   "c|We ___ to Scotland next summer. We’ve already decided.|will go|are going to go|go|1|Decided plan → going to.",
   "c|I promise I ___ forget.|won’t|am not going|don’t|0|Promise → will / won’t."]],
  ["B · Complete the sentence",[
   "f|Next year, I ___ (going to / learn) watercolour.|I’m going to + base verb.|am going to learn",
   "f|She ___ (will / not / come) tomorrow.|will not = won’t.|won’t come",
   "f|It’s cold. I ___ (will / close) the window.|Instant decision → ’ll.|will close",
   "f|Make it a question: She is going to paint the kitchen.|Is goes first.|Is she going to paint the kitchen",
   "f|Make it negative: I will be late.|will → won’t.|I won’t be late",
   "f|Short answer: Will you come to my exhibition? (✓ yes)|Yes, I + will.|Yes, I will"]],
  ["C · Build the sentence",[
   "t|What / are / you / going / to / do / this / weekend?|What + are + you + going to + base verb.",
   "t|I’ll / call / you / when / I / arrive.|When + present simple.",
   "t|Are / you / meeting / anyone / tomorrow?|Arrangement question: are + you + -ing."]],
  ["D · Find the correct sentence",[
   "c|Which sentence is correct?|I will to visit Rome.|I will visit Rome.|I will visiting Rome.|1|will + base verb.",
   "c|Which sentence is correct?|When I will see her, I’ll tell her.|When I see her, I’ll tell her.|When I see her, I tell her tomorrow.|1|After when → present simple.",
   "c|Which sentence is correct? (a plan)|I go to the dentist tomorrow.|I’m going to the dentist tomorrow.|I will going to the dentist tomorrow.|1|Arrangement → present continuous."]]],
 task:{title:"Your plans and predictions",task:"Talk about your plans for next weekend and your next holiday. Include one arrangement (present continuous), two plans (going to) and one prediction or promise (will).",
  words:["On Saturday I’m meeting…","I’m going to…","We’re going to…","I think it will…","I’ll…","When I…, I’ll…"],
  steps:["An arrangement: On Saturday morning, I’m…","Two plans: I’m going to… We’re going to…","A prediction: I think it will… / It probably won’t…","A promise or offer: I’ll send you…"],
  checks:["I used the present continuous for an arrangement.","I used going to for two plans.","I used will / won’t for a prediction or promise.","After when / if, I used the present simple."],
  a:"Next weekend, I’m going to paint in the garden if the weather is nice. On Saturday, I’m meeting a friend for lunch. Next summer, we are going to travel to Scotland. I think it will be beautiful, but it will probably rain! I’ll send you a photo.",
  b:"This weekend is quite busy. On Saturday morning I’m taking my daughter to the pool, and in the afternoon I’m meeting a friend for coffee in town. On Sunday, I’m going to start a new painting — I’d like to try a sea view in watercolour. As for next summer, we’re going to travel to Scotland in the campervan. I think the landscapes will be amazing for painting, although I’m sure it will rain more than once! When I get back, I’ll show you my favourite painting from the trip."}
}
];

// Irregular verbs: [base, past simple, past participle, French]
const irregularGroups = [
 ["All the same (A · A · A)","Easy! The three forms are identical.",[
  ["cost","cost","cost","coûter"],["cut","cut","cut","couper"],["hit","hit","hit","frapper"],["let","let","let","laisser"],["put","put","put","mettre"],["read","read (said “red”)","read (said “red”)","lire"],["set","set","set","fixer / régler"],["shut","shut","shut","fermer"]]],
 ["Past = participle (A · B · B)","Learn one new form and use it twice.",[
  ["bring","brought","brought","apporter"],["build","built","built","construire"],["buy","bought","bought","acheter"],["catch","caught","caught","attraper"],["feel","felt","felt","ressentir"],["find","found","found","trouver"],["get","got","got (US: gotten)","obtenir / devenir"],["have","had","had","avoir"],["hear","heard","heard","entendre"],["keep","kept","kept","garder"],["leave","left","left","partir / laisser"],["lose","lost","lost","perdre"],["make","made","made","faire / fabriquer"],["meet","met","met","rencontrer"],["pay","paid","paid","payer"],["say","said","said","dire"],["sell","sold","sold","vendre"],["send","sent","sent","envoyer"],["sit","sat","sat","s’asseoir"],["sleep","slept","slept","dormir"],["spend","spent","spent","dépenser / passer (du temps)"],["stand","stood","stood","être debout"],["teach","taught","taught","enseigner"],["tell","told","told","raconter / dire"],["think","thought","thought","penser"],["understand","understood","understood","comprendre"],["win","won","won","gagner"]]],
 ["Back to the start (A · B · A)","The participle looks like the base verb.",[
  ["become","became","become","devenir"],["come","came","come","venir"],["run","ran","run","courir"]]],
 ["All different (A · B · C)","Three forms to learn. Say them aloud as a little song.",[
  ["be","was / were","been","être"],["begin","began","begun","commencer"],["break","broke","broken","casser"],["choose","chose","chosen","choisir"],["do","did","done","faire"],["draw","drew","drawn","dessiner"],["drink","drank","drunk","boire"],["drive","drove","driven","conduire"],["eat","ate","eaten","manger"],["fall","fell","fallen","tomber"],["fly","flew","flown","voler (avion)"],["forget","forgot","forgotten","oublier"],["give","gave","given","donner"],["go","went","gone / been","aller"],["know","knew","known","savoir / connaître"],["ride","rode","ridden","faire du vélo / cheval"],["ring","rang","rung","sonner"],["see","saw","seen","voir"],["sing","sang","sung","chanter"],["speak","spoke","spoken","parler"],["swim","swam","swum","nager"],["take","took","taken","prendre"],["wake","woke","woken","se réveiller"],["wear","wore","worn","porter (vêtement)"],["write","wrote","written","écrire"]]]
];

// ===================== QUESTION LAB DATA =====================
const auxMap = [
 ["Present simple","do / does","<b>Do</b> you paint? <b>Does</b> she paint?","Yes, I do. / No, she doesn’t."],
 ["Be (present)","am / is / are","<b>Are</b> you tired? <b>Is</b> it far?","Yes, I am. / No, it isn’t."],
 ["Present continuous","am / is / are","What <b>are</b> you doing? <b>Is</b> she working?","Yes, she is. / No, she isn’t."],
 ["Past simple","did","Where <b>did</b> you go? <b>Did</b> she call?","Yes, I did. / No, she didn’t."],
 ["Be (past)","was / were","<b>Was</b> it nice? <b>Were</b> they there?","Yes, it was. / No, they weren’t."],
 ["Past continuous","was / were","What <b>were</b> you doing? <b>Was</b> it raining?","Yes, it was. / No, I wasn’t."],
 ["Present perfect","have / has","<b>Have</b> you ever been…? <b>Has</b> she finished?","Yes, I have. / No, she hasn’t."],
 ["Future · will","will","<b>Will</b> you come?","Yes, I will. / No, I won’t."],
 ["Future · going to","am / is / are","<b>Are</b> you going to paint?","Yes, I am. / No, I’m not."],
 ["Modals","can / could / should / would","<b>Can</b> you swim? <b>Could</b> you help me?","Yes, I can. / No, I can’t."]
];
const questionWords = [
 ["What","Qu’est-ce que / quoi","What do you paint?"],["Where","Où","Where did you go?"],["When","Quand","When did you arrive?"],
 ["Who","Qui","Who did you meet?"],["Why","Pourquoi","Why are you learning English?"],["How","Comment","How was your trip?"],
 ["Which","Lequel / quel (choix)","Which colour do you prefer?"],["Whose","À qui","Whose bag is this?"],
 ["How long","Combien de temps / depuis quand","How long have you lived here?"],["How often","À quelle fréquence","How often do you swim?"],
 ["How many","Combien (dénombrable)","How many children do you have?"],["How much","Combien (indénombrable / prix)","How much does it cost?"],
 ["What time","À quelle heure","What time does the train leave?"],["What kind of","Quel genre de","What kind of music do you like?"]
];
const questionRules = [
 ["The golden order: Q · A · S · V","Question word + <b>Auxiliary</b> + <b>Subject</b> + <b>Verb</b> (+ the rest). Where | <b>did</b> | <b>you</b> | <b>go</b> | last summer?"],
 ["Only ONE auxiliary carries the tense","<s>Does she paints?</s> ✗ → Does she <b>paint</b>? ✓ · <s>Did you went?</s> ✗ → Did you <b>go</b>? ✓ · <s>Have you saw?</s> ✗ → Have you <b>seen</b>? ✓"],
 ["Be and modals do the job alone","<b>Are</b> you ready? · <b>Can</b> you help? — <s>Do you are…?</s> <s>Do you can…?</s> ✗"],
 ["Subject questions: no do / did","<b>Who called</b> you? (someone called you) vs <b>Who did you call</b>? (you called someone). <b>What happened</b>? ✓ — <s>What did happen?</s> ✗"],
 ["Prepositions go at the end","<b>Who</b> did you go <b>with</b>? · What are you talking <b>about</b>? · Where are you <b>from</b>?"],
 ["Polite / indirect questions keep statement order","Where <b>is the station</b>? → Could you tell me where <b>the station is</b>? · Do you know what time <b>it starts</b>?"]
];
const questionDrills = [
 ["A · Choose the auxiliary",[
  "c|___ you like painting? (in general)|Do|Does|Are|0|Present simple, you → do.",
  "c|___ your daughter go swimming every week?|Do|Does|Is|1|Present simple, she → does.",
  "c|___ you go to the beach yesterday?|Do|Were|Did|2|Past simple + main verb → did.",
  "c|___ she ever been to Scotland?|Has|Have|Did|0|Present perfect, she → has.",
  "c|___ they watching TV when you arrived?|Did|Were|Was|1|Past continuous, they → were.",
  "c|___ it raining when you left?|Did|Is|Was|2|Past continuous, it → was.",
  "c|___ you come to my exhibition next week?|Will|Do|Are|0|Future decision / request → will.",
  "c|___ you tired now?|Do|Are|Have|1|Tired = adjective → be.",
  "c|How long ___ you lived here?|did|do|have|2|How long + still true → present perfect.",
  "c|What ___ you doing right now?|do|are|did|1|Now → present continuous.",
  "c|What time ___ the museum open? (every day)|does|is|do|0|Timetable, it → does.",
  "c|___ the weather nice in Brittany last week?|Did|Was|Were|1|Be in the past, it → was."]],
 ["B · Choose the question word",[
  "c|___ do you go swimming? — Twice a week.|How long|How often|How many|1|Frequency → how often.",
  "c|___ have you lived in Lille? — For twelve years.|How long|When|How often|0|Duration → how long.",
  "c|___ did you go with? — With my daughter.|Who|Which|Whose|0|A person → who (+ with at the end).",
  "c|___ paintings have you sold? — About ten.|How much|How many|How long|1|Paintings = countable → how many.",
  "c|___ does the course cost? — €120.|How much|How many|What|0|Price → how much.",
  "c|___ are you learning English? — Because I love travelling.|What|Why|How|1|A reason → why.",
  "c|___ colour do you prefer, blue or green?|Which|Who|Where|0|A choice between options → which.",
  "c|___ was your trip? — Wonderful, thanks!|What|How|Which|1|Opinion / impression → how."]],
 ["C · Write the question (add the auxiliary)",[
  "f|Words: when · you · usually · paint → Answer: “On Sunday mornings.”|When + do + you + usually + paint.|When do you usually paint|When do you paint",
  "f|Words: where · you · go · last summer → Answer: “To Brittany.”|Past → did.|Where did you go last summer",
  "f|Words: what · you · do · at 8 p.m. yesterday → Answer: “I was cooking.”|Past continuous → were + doing.|What were you doing at 8 pm yesterday|What were you doing at 8 p.m. yesterday|What were you doing at 8 p.m yesterday|What were you doing at 8pm yesterday",
  "f|Words: you · ever · try · surfing → Answer: “No, I haven’t.”|Have + you + ever + participle.|Have you ever tried surfing",
  "f|Words: how long · she · live · in Lille → Answer: “Since 2010.”|How long + has + she + participle.|How long has she lived in Lille",
  "f|Words: what · you · do · this weekend → Answer: “I’m meeting a friend.”|Arrangement → are you doing.|What are you doing this weekend",
  "f|Words: your son · like · cooking → Answer: “Yes, he does.”|He → does + base verb.|Does your son like cooking",
  "f|Words: it · rain · tomorrow → Answer: “Probably not.”|Prediction → will.|Will it rain tomorrow"]],
 ["D · Subject or object question?",[
  "c|Someone called you. You ask:|Who did call you?|Who called you?|Who you called?|1|Who is the subject → no did.",
  "c|You called someone. Your friend asks:|Who did you call?|Who called you?|Who you did call?|0|You is the subject → did you.",
  "c|Something happened. You ask:|What did happen?|What happened?|What it happened?|1|What is the subject → no did.",
  "c|Your friend saw something. You ask:|What saw you?|What did you see?|What you saw?|1|You is the subject → did you see.",
  "c|You want to know which person won the prize.|Who did win the prize?|Who won the prize?|Who won did the prize?|1|Who is the subject → no did.",
  "c|You want to know which painting she bought.|Which painting bought she?|Which painting did she buy?|Which painting she bought?|1|She is the subject → did she buy."]],
 ["E · Short answers",[
  "c|Do you like swimming? — Yes, I ___.|like|do|am|1|Use the auxiliary from the question.",
  "c|Has she finished? — No, she ___.|didn’t|hasn’t|doesn’t|1|Has → hasn’t.",
  "c|Were you at home? — Yes, I ___.|was|were|did|0|I → was.",
  "c|Did they enjoy the trip? — Yes, they ___.|enjoyed|did|were|1|Did → did.",
  "c|Is it raining? — No, it ___.|doesn’t|isn’t|wasn’t|1|Is → isn’t.",
  "c|Will you be there? — Yes, I ___.|will|am|do|0|Will → will."]],
 ["F · Build the question",[
  "t|Where / did / you / stay / in / Scotland?|Question word + did + subject + base verb.",
  "t|Who / did / you / go / with?|The preposition goes at the end.",
  "t|What / kind / of / music / do / you / like?|What kind of + noun + do + you + verb.",
  "t|How / many / paintings / have / you / finished?|How many + noun + have + you + participle.",
  "t|Could / you / tell / me / where / the / station / is?|Polite question: statement order at the end."]],
 ["G · Find the correct question",[
  "c|Which question is correct?|Where you went last summer?|Where did you go last summer?|Where did you went last summer?|1|did + base verb.",
  "c|Which question is correct?|Does she likes painting?|Do she like painting?|Does she like painting?|2|does + base verb.",
  "c|Which question is correct?|Do you can swim?|Can you swim?|Are you can swim?|1|Modals make their own questions.",
  "c|Which question is correct?|How long do you live here?|How long have you lived here?|How long are you living here since?|1|How long + until now → present perfect.",
  "c|Which question is correct?|Are you agree?|Do you agree?|Have you agree?|1|Agree is a verb → do you agree?",
  "c|Which question is correct?|Could you tell me where is the station?|Could you tell me where the station is?|Could you tell me where does the station?|1|Indirect question → statement order."]]
];
const questionTask = {title:"Interview a new friend",task:"You are going to meet an English-speaking painter at an exhibition. Prepare eight questions to get to know them: use a different tense or auxiliary in each one (do / does, did, was / were, have / has, will, going to, can). Then say them aloud.",
 words:["Do you…?","Where did you…?","What were you doing when…?","Have you ever…?","How long have you…?","Are you going to…?","Will you…?","Who did you… with?"],
 steps:["Present simple: their habits and likes.","Past simple: a past trip or how they started.","Present perfect: experience and how long.","Future: their plans.","Add one follow-up question: Why? / What was it like?"],
 checks:["I used eight different auxiliaries or tenses.","Every question has the auxiliary BEFORE the subject.","The verb after do / does / did is the base verb.","I added at least one follow-up question (Why…? / What was it like?)."],
 a:"Where do you live?\nWhat do you like painting?\nWhen did you start painting?\nWhere did you study art?\nHave you ever painted in Scotland?\nHow long have you lived here?\nAre you going to show more paintings next year?\nCan you give me some advice?",
 b:"Where are you from, and what brought you to this exhibition?\nWhat kind of subjects do you usually paint, and why?\nHow did you start painting — did someone teach you?\nWhat were you doing before you became a painter?\nHave you ever exhibited abroad? What was it like?\nHow long have you been working on this series?\nWhat are you going to work on next?\nWould you mind if I took a photo of this painting?"};

// ===================== QUESTION QUEST GAME =====================
const auxButtons = ["Do","Does","Did","Am","Is","Are","Was","Were","Have","Has","Will","Can"];
const rushItems = [
 ["___ you like painting?","in general","Do","Present simple, you → do."],
 ["___ your daughter go swimming every week?","habit","Does","Present simple, she → does."],
 ["___ you go to the beach yesterday?","yesterday","Did","Past simple → did."],
 ["___ she ever been to Scotland?","experience","Has","Present perfect, she → has."],
 ["___ you ever tried sushi?","experience","Have","Present perfect, you → have."],
 ["___ they watching TV when you arrived?","in progress, past","Were","Past continuous, they → were."],
 ["___ it raining when you left?","in progress, past","Was","Past continuous, it → was."],
 ["___ you come to my exhibition next week?","future request","Will/Can","Will + base verb (Can also works for a request)."],
 ["___ you tired?","now","Are","Be + adjective, you → are."],
 ["___ your son live in Lille?","now, in general","Does","Present simple, he → does."],
 ["Where ___ you go last summer?","last summer","Did","Past simple → did."],
 ["What ___ you doing right now?","now","Are","Present continuous → are."],
 ["How long ___ you lived here?","until now","Have","Present perfect → have."],
 ["What time ___ the train leave?","timetable","Does","Present simple, it → does."],
 ["___ he at home yesterday?","yesterday","Was","Be in the past, he → was."],
 ["Why ___ she crying?","now","Is","Present continuous, she → is."],
 ["___ you swim?","ability","Can","Ability → can."],
 ["What ___ you doing at 8 p.m. yesterday?","in progress, past","Were","Past continuous, you → were."],
 ["How often ___ you paint?","habit","Do","Present simple, you → do."],
 ["Who ___ you see at the party?","last night","Did","Past simple, object question → did."],
 ["___ your parents ever visited Italy?","experience","Have","Present perfect, they → have."],
 ["Where ___ your brother work?","now, in general","Does","Present simple, he → does."],
 ["___ the weather nice in Brittany?","last week","Was","Be in the past → was."],
 ["What ___ you going to cook tonight?","plan","Are","Going to, you → are."],
 ["___ it rain tomorrow?","prediction","Will","Prediction → will."],
 ["How many paintings ___ you sold this year?","so far this year","Have","Present perfect → have."],
 ["When ___ they arrive?","answer: yesterday","Did","Past simple → did."],
 ["___ I late?","now","Am","Be, I → am."],
 ["___ your friends at the concert?","last Saturday","Were","Be in the past, they → were."],
 ["___ she finished her painting yet?","yet","Has","Present perfect + yet, she → has."],
 ["___ you help me, please?","polite request","Can/Will","Request → can / could (will also works)."],
 ["Where ___ you staying this week?","temporary, now","Are","Present continuous → are."],
 ["___ your daughter like cold water?","in general","Does","Present simple, she → does."],
 ["What ___ you do last weekend?","last weekend","Did","Past simple → did."],
 ["___ you been to the new museum?","experience","Have","Present perfect → have."],
 ["___ it snowing when you woke up?","in progress, past","Was","Past continuous, it → was."]
];
const matchItems = [
 ["Twice a week.",["How often do you go swimming?","How long do you go swimming?","How many do you go swimming?"]],
 ["For twelve years — and I still live there.",["How long have you lived there?","When did you live there?","How long do you live there?"]],
 ["Yes, twice! I loved Edinburgh.",["Have you ever been to Scotland?","Did you ever went to Scotland?","Are you been to Scotland?"]],
 ["To Brittany, with my family.",["Where did you go last summer?","Where have you gone last summer?","Where you went last summer?"]],
 ["I was painting in the garden.",["What were you doing when I called?","What did you do when I called?","What you were doing when I called?"]],
 ["No, she hasn’t. She’s still working on it.",["Has she finished her painting yet?","Did she finish her painting yesterday?","Does she finish her painting?"]],
 ["I’m meeting a friend for lunch.",["What are you doing on Saturday?","What do you do on Saturday?","What did you do on Saturday?"]],
 ["My daughter. She has a lot of talent!",["Who painted this picture?","Who did paint this picture?","Who did you paint this picture?"]],
 ["My neighbour. We go every Sunday.",["Who do you go swimming with?","Who goes swimming with?","With who you go swimming?"]],
 ["Landscapes, mostly. And the sea.",["What do you like painting?","What are you liking to paint?","What does you like painting?"]],
 ["About €40, I think.",["How much did it cost?","How many did it cost?","How much it cost?"]],
 ["Yes, I will. I promise!",["Will you call me tomorrow?","Are you call me tomorrow?","Do you will call me tomorrow?"]],
 ["Because I love travelling.",["Why are you learning English?","Why you are learning English?","Why do you learning English?"]],
 ["It was amazing, but it rained a lot.",["How was your trip?","How did your trip?","How is your trip yesterday?"]],
 ["No, it wasn’t. It was sunny.",["Was it raining when you arrived?","Did it raining when you arrived?","Was it rain when you arrived?"]],
 ["Yes, I am. I’ve already booked it.",["Are you going to visit Rome?","Do you going to visit Rome?","Will you going to visit Rome?"]],
 ["At 7:45, from platform 3.",["What time does the train leave?","What time the train leaves?","What time does the train leaves?"]],
 ["Since I was a child.",["How long have you painted?","When do you paint?","How long do you paint?"]]
];
const fixItems = [
 ["Where did you go last summer?",""],
 ["Where you went last summer?","Where did you go last summer?"],
 ["Does she likes painting?","Does she like painting?"],
 ["Have you ever been to Scotland?",""],
 ["Did you ever been to Scotland?","Have you ever been to Scotland?"],
 ["What are you doing?",""],
 ["What you are doing?","What are you doing?"],
 ["Who called you yesterday?",""],
 ["Who did call you yesterday?","Who called you yesterday?"],
 ["Do you can swim?","Can you swim?"],
 ["How long have you lived in Lille?",""],
 ["How long do you live in Lille?","How long have you lived in Lille?"],
 ["Were you sleeping when I called?",""],
 ["Did you sleeping when I called?","Were you sleeping when I called?"],
 ["Is she going to visit her son?",""],
 ["Will you to come tomorrow?","Will you come tomorrow?"],
 ["Who did you go with?",""],
 ["With who you went?","Who did you go with?"],
 ["Are you agree?","Do you agree?"],
 ["How much paintings have you sold?","How many paintings have you sold?"],
 ["What time does the train leave?",""],
 ["When have you arrived?","When did you arrive?"],
 ["Was the weather nice?",""],
 ["Did the weather was nice?","Was the weather nice?"],
 ["Has your son finished his studies?",""],
 ["Have your son finished his studies?","Has your son finished his studies?"]
];
const diceTopics = [
 ["🎨","painting"],["🏖️","holidays"],["👨‍👩‍👧","family"],["🍽️","food and restaurants"],["🏊","sport"],["🏠","home"],["🚐","travel by campervan"],["🎬","films and music"]
];
const diceTenses = ["Present simple","Past simple","Present perfect","Past continuous","Future (going to)","Present continuous"];
const diceModels = {
 "painting":["What do you like painting?","When did you start painting?","Have you ever sold a painting?","What were you painting when I called?","What are you going to paint next?","What are you painting at the moment?"],
 "holidays":["Where do you usually go on holiday?","Where did you go last summer?","Have you ever been abroad on holiday?","What were you doing when the storm started?","Where are you going to go next summer?","Are you planning a trip at the moment?"],
 "family":["Does your daughter live with you?","What did you do together last weekend?","How long have you lived in your house?","What were the children doing when you got home?","Are you going to see your family this weekend?","What is your daughter studying at the moment?"],
 "food and restaurants":["What kind of food do you like?","Where did you eat last weekend?","Have you ever tried Japanese food?","What were you cooking when the phone rang?","Are you going to eat out this weekend?","What are you cooking tonight?"],
 "sport":["How often do you go swimming?","Did you play any sport when you were young?","Have you ever run a race?","Were you swimming when it started to rain?","Are you going to try a new sport this year?","Are you training for anything at the moment?"],
 "home":["Do you live in a house or a flat?","When did you move to your home?","How long have you lived there?","What were you doing at home last night at 8?","Are you going to change anything in your home?","Are you redecorating at the moment?"],
 "travel by campervan":["Do you like travelling by campervan?","Where did you sleep on your campervan trip?","Have you ever had a problem on the road?","Where were you driving when you saw the sea?","Are you going to travel by campervan again?","Are you looking for a campsite for next summer?"],
 "films and music":["What kind of music do you listen to?","What film did you see last?","Have you ever been to a big concert?","What were you watching when I arrived?","Are you going to see a film this weekend?","What are you reading or watching these days?"]
};

// ===================== GRAMMAR LAB DATA =====================
// Same drill formats as the verb lab:
//   c|prompt|option|option|option|correctIndex|hint   ·   f|prompt|hint|accepted|other accepted   ·   t|word / word / word|hint
const grammarTopics = [
{
 id:"mod", tab:"Modals & conditionals", name:"Modals and conditionals", fr:"les modaux et les conditions", icon:"🧭", kicker:"OBLIGATION · ADVICE · POSSIBILITY · IF…",
 rule:"modal + base verb · If + present, will · If + past, would",
 intro:"Modals are small verbs that change the meaning of the main verb: must, have to, should, can, could, might, would. Conditionals let you talk about real situations (If it rains, I’ll stay in) and imaginary ones (If I had more time, I’d paint every day).",
 when:[
  ["must / have to: obligation","obligation","You must sign the form. I have to leave at five."],
  ["mustn’t: forbidden · don’t have to: not necessary","interdit · pas obligatoire","You mustn’t share your password. You don’t have to print it."],
  ["should: advice","conseil","You should keep a copy of the email."],
  ["can / could: ability, permission, polite requests","capacité, permission, demande polie","I can paint with watercolours. Could you send it today?"],
  ["might / could: possibility","possibilité","It might rain this afternoon."],
  ["First conditional: a real future possibility","situation réelle","If it rains tomorrow, we’ll stay in the campervan."],
  ["Second conditional: an imaginary situation","situation imaginaire","If I had more time, I’d paint every day."]],
 signal:["must","have to","should","can","could","might","may","would","Shall I…?","If…","unless","If I were you…"],
 signalNote:"After a modal, use the <b>base verb</b>: she <b>can paint</b> ✓ — <s>she can paints</s> ✗ — <s>she can to paint</s> ✗.",
 table:{head:["","Form","Example"],rows:[
  ["✚ Positive","modal + base verb","You <b>should call</b> her. She <b>can swim</b>."],
  ["− Negative","modal + not + base verb","You <b>shouldn’t wait</b>. I <b>can’t come</b>. You <b>mustn’t park</b> here."],
  ["? Question","modal + subject + base verb","<b>Could</b> you <b>help</b> me? <b>Should</b> I <b>call</b>?"],
  ["have to (− / ?)","do / does + have to","I <b>don’t have to</b> work. <b>Does</b> she <b>have to</b> go?"],
  ["Zero conditional","If + present, present","If I <b>paint</b> outside, I <b>need</b> good light."],
  ["First conditional","If + present, will + base","If it <b>rains</b>, we<b>’ll stay</b> in the campervan."],
  ["Second conditional","If + past, would + base","If I <b>had</b> a bigger garden, I<b>’d paint</b> there."]]},
 spellingTitle:"✍️ Patterns and tips",
 spelling:[
  "Modals never take -s: she <b>must</b>, he <b>can</b>, it <b>might</b>.",
  "Have to is a normal verb: she <b>has to</b>, she <b>doesn’t have to</b>, she <b>had to</b> (past).",
  "Past of must = <b>had to</b>: Yesterday I <b>had to</b> leave early. Past of can = <b>could</b>: When I was young, I <b>could</b> swim for hours.",
  "<b>If I were you, I’d…</b> is the classic way to give advice. <b>Unless</b> = if… not: I’ll come <b>unless</b> it rains.",
  "The if-part can come first or second. Use a comma when it comes first: <b>If</b> it rains<b>,</b> we’ll stay inside."],
 traps:[
  "<b>mustn’t ≠ don’t have to</b>: You mustn’t come = <i>interdit</i>. You don’t have to come = <i>pas obligatoire</i>.",
  "No will after if: <s>If it will rain…</s> ✗ → If it <b>rains</b>, … ✓",
  "No would after if: <s>If I would have time…</s> ✗ → If I <b>had</b> time, I’d… ✓",
  "French trap: <i>je dois partir</i> → I <b>have to</b> leave / I <b>must</b> leave — not <s>I must to leave</s>.",
  "<i>tu devrais</i> = you <b>should</b> · <i>tu pourrais</i> = you <b>could</b> · <i>je voudrais</i> = I <b>would like</b>."],
 exHead:["✚ Positive","− Negative","? Question"],
 examples:[
  ["You must show your ticket.","You mustn’t take photos inside.","Must I show my ticket?"],
  ["I have to work on Friday.","I don’t have to work on Saturday.","Do you have to work on Saturday?"],
  ["You should visit the museum.","You shouldn’t go on Monday.","Should I book in advance?"],
  ["If it rains, we’ll stay inside.","If it doesn’t rain, we’ll go to the beach.","What will you do if it rains?"],
  ["If I had more time, I’d paint every day.","If I didn’t work, I wouldn’t get up early.","What would you do if you had more time?"]],
 drills:[
  ["A · Obligation, advice, permission or possibility?",[
   "c|You ___ show your ID at reception. It’s the rule.|must|should|might|0|A rule → must.",
   "c|You look tired. You ___ go to bed early.|must|should|can|1|Advice → should.",
   "c|You ___ smoke in the hospital. It’s forbidden.|don’t have to|mustn’t|shouldn’t to|1|Forbidden → mustn’t.",
   "c|Tomorrow is Sunday, so I ___ get up early.|mustn’t|don’t have to|can’t to|1|Not necessary → don’t have to.",
   "c|___ you open the window, please?|Could|Should|Must|0|A polite request → could.",
   "c|Take an umbrella. It ___ rain later.|might|must|should|0|A possibility → might.",
   "c|Yesterday I ___ stay late.|must|had to|have to|1|Past obligation → had to."]],
  ["B · Modal + base verb · write the answer",[
   "f|She can ___ (paint) very well.|Modal + base verb: no -s, no to.|paint",
   "f|Make it negative: You should wait.|should + not = shouldn’t.|You shouldn’t wait|You should not wait",
   "f|Make it a question: I have to sign here.|Do + I + have to + base verb.|Do I have to sign here",
   "f|Make it a question: You can help me.|Can goes first.|Can you help me",
   "f|My daughter ___ (have to) train three times a week.|She → has to.|has to",
   "f|Past: I must call the hotel. → Yesterday I ___ call the hotel.|Past of must = had to.|had to"]],
  ["C · Conditionals · real or imaginary?",[
   "c|If the parcel ___ today, I’ll open it tonight.|arrives|will arrive|would arrive|0|If + present simple.",
   "c|If it rains tomorrow, we ___ in the campervan.|stay|will stay|would stayed|1|First conditional → will + base.",
   "c|If I ___ more time, I would paint every day.|have|had|will have|1|Imaginary → if + past.",
   "c|If I won the lottery, I ___ a house by the sea.|will buy|would buy|bought|1|Second conditional → would + base.",
   "c|If I ___ you, I’d call her today.|am|was being|were|2|Advice → If I were you.",
   "c|We’ll go to the beach ___ it rains.|if|unless|when|1|unless = if… not.",
   "f|If you ___ (heat) water to 100°C, it boils.|Zero conditional: present + present.|heat",
   "f|If she calls, I ___ (tell) her the news.|First conditional → will + base.|will tell|’ll tell"]],
  ["D · Build the sentence",[
   "t|If / it / rains, / we’ll / stay / at / home.|If + present, will + base verb.",
   "t|You / don’t / have / to / print / the / tickets.|don’t have to = not necessary.",
   "t|What / would / you / do / if / you / won?|What + would + you + base verb + if + past."]],
  ["E · Find the correct sentence",[
   "c|Which sentence is correct?|She can speaks English.|She can speak English.|She can to speak English.|1|Modal + base verb.",
   "c|Which sentence is correct?|If it will rain, I’ll stay home.|If it rains, I’ll stay home.|If it rains, I stay home tomorrow.|1|No will after if.",
   "c|Which sentence is correct?|If I would have time, I’d travel.|If I had time, I’d travel.|If I have time, I’d travel.|1|Second conditional: if + past, would.",
   "c|<i>Tu n’es pas obligée de venir.</i>|You mustn’t come.|You don’t have to come.|You shouldn’t come.|1|Not obligatory → don’t have to."]]],
 task:{title:"Rules, advice and dreams",task:"A friend is joining you on a campervan trip for the first time. Give them three rules and two pieces of advice. Then imagine: what would you do if you didn’t have to work for a year?",
  words:["You have to…","You mustn’t…","You don’t have to…","You should…","If I were you, I’d…","If you…, you’ll…","If I didn’t have to work, I’d…"],
  steps:["Two rules: You have to… / You must…","One thing forbidden and one not necessary: You mustn’t… You don’t have to…","Two pieces of advice: You should… If I were you, I’d…","Your dream: If I didn’t have to work for a year, I’d… because…"],
  checks:["I used a base verb after every modal.","I used mustn’t and don’t have to correctly.","I used a first conditional (If + present, will).","I used a second conditional (If + past, would)."],
  a:"Welcome to the campervan! You have to keep it tidy because it’s small. You must turn off the gas at night. You mustn’t leave food outside. You don’t have to cook every day. You should bring warm clothes. If it rains, we’ll play cards. If I didn’t have to work for a year, I’d travel around Europe and paint landscapes.",
  b:"Welcome aboard! Life in a campervan is easy, but there are a few rules. You have to keep everything in its place, because there isn’t much space, and you must always turn off the gas before we drive. You mustn’t leave food outside at night, or the animals will visit us! You don’t have to bring sheets — we have plenty. If I were you, I’d pack a warm jumper, because the evenings can be cold, and you should bring a good book in case it rains. As for me, if I didn’t have to work for a year, I’d drive around Europe slowly and I’d paint a landscape in every country we visited."}
},
{
 id:"noun", tab:"Nouns & quantities", name:"Nouns, articles and quantities", fr:"noms, articles et quantités", icon:"📦", kicker:"A / AN / THE · COUNTABLE · MUCH / MANY · SOME / ANY",
 rule:"a / an / the · much (💧) / many (🍎) · some (+) / any (− ?)",
 intro:"First ask: is the noun countable (one form, two forms) or uncountable (information, advice, water)? The answer decides which article and which quantity word you use.",
 when:[
  ["a / an: one countable thing, first mention or any one","un / une (première mention)","I need a form. She’s an artist."],
  ["the: a specific thing, already known or unique","le / la / les (identifié)","The form is on my desk. The sun is shining."],
  ["No article: general plurals and uncountables","pas d’article (généralités)","I love landscapes. Coffee is expensive. (Not <s>the</s> coffee)"],
  ["many / a few / few: plural countables","beaucoup / quelques / peu (dénombrable)","How many copies? A few friends."],
  ["much / a little / little: uncountables","beaucoup / un peu / peu (indénombrable)","How much time? A little advice."],
  ["some (positive, offers) / any (negatives, questions)","du, des, quelques · aucun","I have some paint. I don’t have any paint. Do you have any questions?"]],
 signal:["a","an","the","some","any","much","many","a lot of","a few","a little","How much…?","How many…?","a piece of"],
 signalNote:"Choose a / an by the <b>sound</b>, not the letter: <b>an</b> hour, <b>an</b> email, <b>a</b> university, <b>a</b> European trip.",
 table:{head:["","Countable 🍎 (form, painting, friend)","Uncountable 💧 (information, advice, water)"],rows:[
  ["Singular","<b>a</b> form · <b>an</b> email","information (never a / an!)"],
  ["Plural","form<b>s</b>, painting<b>s</b>","no plural: <s>informations</s>"],
  ["✚ Positive","<b>some</b> forms · <b>a lot of</b> forms · <b>a few</b> forms","<b>some</b> advice · <b>a lot of</b> advice · <b>a little</b> advice"],
  ["− Negative","I don’t have <b>many</b> / <b>any</b> forms.","I don’t have <b>much</b> / <b>any</b> time."],
  ["? Question","<b>How many</b> forms? <b>Are there any</b> forms?","<b>How much</b> time? <b>Is there any</b> information?"],
  ["Counting","one form, two forms","<b>a piece of</b> advice · <b>a bottle of</b> water · <b>a tube of</b> paint"]]},
 spellingTitle:"✍️ Patterns and tips",
 spelling:[
  "Common uncountables: information, advice, news, equipment, luggage, furniture, work, money, homework, bread, weather, paint (the substance).",
  "Make them countable with a unit: <b>a piece of</b> information, <b>a tube of</b> paint, <b>two bags of</b> luggage, <b>a loaf of</b> bread.",
  "<b>a lot of</b> works everywhere. <b>much</b> in a positive sentence sounds formal: <s>I have much time</s> → I have <b>a lot of</b> time.",
  "<b>a few / a little</b> = some 😊 · <b>few / little</b> = not enough 😟: <i>Few people came. We had little time.</i>",
  "Offers and requests use some: <b>Would you like some</b> tea? <b>Could I have some</b> water?"],
 traps:[
  "French trap: <i>J’aime la peinture</i> → I like painting (no <s>the</s>). General ideas take no article.",
  "<s>an information</s>, <s>an advice</s>, <s>a news</s> ✗ → some information, a piece of advice, some news ✓",
  "News is singular: The news <b>is</b> good ✓ — <s>the news are</s> ✗.",
  "Jobs need a / an: She’s <b>a</b> nurse. I’m <b>an</b> artist. (<i>Elle est infirmière</i> has no article in French!)",
  "People is plural: People <b>are</b> friendly ✓ — <s>people is</s> ✗."],
 exHead:["✚ Positive","− Negative","? Question"],
 examples:[
  ["I need some information.","I don’t need any information.","Do you need any information?"],
  ["There are a few campsites near the coast.","There aren’t many campsites in the mountains.","How many campsites are there?"],
  ["We have a lot of time.","We don’t have much time.","How much time do we have?"],
  ["She’s an artist.","She isn’t a professional artist.","Is she an artist?"]],
 drills:[
  ["A · a, an, the or nothing (—)?",[
   "c|My son is ___ engineer.|a|an|the|1|Engineer starts with a vowel sound → an.",
   "c|I’m waiting for ___ email from the campsite. I wrote to them yesterday.|an|a|—|0|One email, not identified yet → an.",
   "c|Could you close ___ door, please? (the door of this room)|a|the|—|1|We both know which door → the.",
   "c|I love ___ landscapes.|the|a|—|2|A general plural → no article.",
   "c|It takes ___ hour to drive to the coast.|a|an|—|1|Hour: silent h → an.",
   "c|She studies at ___ university in Lille.|an|a|—|1|University sounds like /juː/ → a.",
   "c|___ coffee in this café is excellent.|—|The|A|1|Specific coffee (in this café) → the."]],
  ["B · Countable or uncountable?",[
   "c|Could you give me some ___ about the museum?|informations|information|an information|1|Information is uncountable.",
   "c|How ___ paintings have you sold?|much|many|a little|1|Paintings: countable → many.",
   "c|How ___ money did the trip cost?|many|much|few|1|Money: uncountable → much.",
   "c|We only have ___ time before the train. Let’s be quick.|a few|a little|many|1|Time: uncountable → a little.",
   "c|She gave me a good ___.|advice|piece of advice|advices|1|Count advice with a piece of.",
   "c|The news ___ very good today.|are|is|were|1|News is singular."]],
  ["C · some or any?",[
   "f|I’ve got ___ paint left. Do you need it?|Positive sentence → some.|some",
   "f|We don’t have ___ milk.|Negative → any.|any",
   "f|Are there ___ questions?|Question → any.|any",
   "f|Would you like ___ tea?|An offer → some.|some",
   "f|There isn’t ___ information on the website.|Negative → any.|any"]],
  ["D · Build the sentence",[
   "t|How / much / luggage / can / I / take?|How much + uncountable noun.",
   "t|Could / I / have / a / piece / of / advice?|a piece of + advice.",
   "t|There / are / a / few / pitches / available.|a few + plural countable."]],
  ["E · Find the correct sentence",[
   "c|Which sentence is correct?|I like the painting. (in general)|I like painting.|I like a painting.|1|A general activity → no article.",
   "c|Which sentence is correct?|She is nurse.|She is a nurse.|She is the nurse in general.|1|Jobs take a / an.",
   "c|Which sentence is correct?|I have many work today.|I have a lot of work today.|I have a lot of works today.|1|Work is uncountable.",
   "c|Which sentence is correct?|There aren’t some chairs.|There aren’t any chairs.|There isn’t any chairs.|1|A negative plural → aren’t any."]]],
 task:{title:"Pack for a painting trip",task:"You are preparing a weekend painting trip in the campervan. Say what you have, what you need to buy and what you don’t need. Use countable and uncountable nouns.",
  words:["some","any","a lot of","a few","a little","How much…?","How many…?","a tube of / a bottle of"],
  steps:["What you have: I’ve got some… and a few…","What you need: I need a… and some…","What you don’t have: I don’t have any… / We haven’t got much…","A question for a friend: How much… / How many… should I take?"],
  checks:["I used a / an for single countable things.","I used some and any correctly.","I used much or many with the right kind of noun.","I counted an uncountable noun (a tube of, a bottle of…)."],
  a:"I’m going on a painting trip this weekend. I have some brushes and a few canvases. I need a new easel and some paint. I don’t have any blue paint. We have a lot of food, but we don’t have much water. How many bottles of water should I take?",
  b:"This weekend, I’m going on a painting trip in the campervan, so I’m checking what I need. I’ve got a few small canvases and some good brushes, but I don’t have any white paint left, so I’ll buy two tubes of it. I need a little equipment for outdoor painting too — a folding stool would be useful. We’ve got a lot of food, but not much water, so I’ll fill up a few bottles at the campsite. My only question is: how much luggage can we fit in the van with all my art materials?"}
},
{
 id:"apos", tab:"Plurals & possessives", name:"Plurals and possessives · s, ’s or s’?", fr:"pluriel ou possession ?", icon:"🔑", kicker:"PLURAL -S · ’S · S’ · IT’S / ITS · WHOSE · MY / MINE",
 rule:"plural: cats · one owner: my cat’s bowl · several owners: my cats’ bowls",
 intro:"The letter s has three jobs in English. <b>Plural</b>: cats = more than one cat. <b>One owner</b>: my daughter’s bag = the bag of my daughter. <b>Several owners</b>: my parents’ house = the house of my parents. The apostrophe shows who something belongs to — never use it just to make a plural!",
 when:[
  ["Plural: more than one → -s, NO apostrophe","pluriel","two cats · three paintings · the Martins"],
  ["One owner → noun + ’s","un seul possesseur","my daughter’s swimming bag · Frankie’s painting"],
  ["Several owners ending in -s → s’","plusieurs possesseurs","my parents’ house · my colleagues’ office"],
  ["Irregular plural (no -s) → + ’s","pluriel irrégulier","the children’s room · women’s football · people’s ideas"],
  ["Time expressions can be possessive","expressions de temps","today’s meeting · a week’s holiday · two weeks’ holiday"],
  ["Pronouns use possessive words, never ’s","adjectifs et pronoms possessifs","my / mine · your / yours · its (no apostrophe!)"]],
 signal:["’s","s’","whose?","of","its / it’s","who’s / whose","my / mine","your / yours","his","her / hers","our / ours","their / theirs"],
 signalNote:"Quick test: say it with <b>“of”</b>. <i>The house of my parents</i> → the owners are <b>parents</b> (plural, ends in s) → my parents<b>’</b> house. <i>The bag of my daughter</i> → one owner → my daughter<b>’s</b> bag.",
 table:{head:["","Plural (no owner)","One owner","Several owners"],rows:[
  ["Regular noun","my sister<b>s</b>","my sister<b>’s</b> car","my sister<b>s’</b> car (2 sisters)"],
  ["Irregular plural","child → children","the child<b>’s</b> toy","the children<b>’s</b> toys"],
  ["Names","the Martin<b>s</b> (the family)","Frankie<b>’s</b> painting · James<b>’s</b> car","the Martin<b>s’</b> garden"],
  ["Pronouns","—","<b>its</b> colour · <b>her</b> bag · it’s <b>hers</b>","<b>their</b> house · it’s <b>theirs</b>"],
  ["Question","—","<b>Whose</b> bag is this? — It’s Léa<b>’s</b>.","<b>Whose</b> idea was it? — The children<b>’s</b>."]]},
 spellingTitle:"✍️ Plural spelling",
 spelling:[
  "Most nouns: + <b>s</b> → form → forms, painting → paintings.",
  "-s, -sh, -ch, -x: + <b>es</b> → bus → buses, brush → brushes, beach → beaches, box → boxes.",
  "Consonant + y → <b>ies</b>: family → families, city → cities. Vowel + y → + s: day → days, holiday → holidays.",
  "-f / -fe → <b>ves</b>: shelf → shelves, knife → knives, life → lives, leaf → leaves.",
  "Irregular: child → <b>children</b>, person → <b>people</b>, man → <b>men</b>, woman → <b>women</b>, foot → <b>feet</b>, tooth → <b>teeth</b>, mouse → <b>mice</b>.",
  "No change: sheep → sheep, fish → fish. Always plural: trousers, glasses, scissors."],
 traps:[
  "<b>Never</b> use an apostrophe for a simple plural: <s>two coffee’s</s> ✗ → two coffee<b>s</b> ✓ · <s>the 1990’s</s> → the 1990<b>s</b>.",
  "<b>it’s</b> = it is / it has · <b>its</b> = possessive: <b>It’s</b> a nice campsite. <b>Its</b> pool is heated.",
  "<b>who’s</b> = who is · <b>whose</b> = <i>à qui</i>: <b>Who’s</b> coming? <b>Whose</b> car is this?",
  "The French order is reversed! <i>la voiture de ma sœur</i> → my sister’s car (owner first). <i>le bureau de mes collègues</i> → my colleagues’ office.",
  "For things, we usually use <b>of</b>: the end <b>of</b> the film, the top <b>of</b> the page.",
  "Possessive pronouns have <b>no apostrophe</b>: yours, hers, ours, theirs ✓ — <s>your’s</s>, <s>her’s</s> ✗."],
 exHead:["Plural (-s)","One owner (’s)","Several owners (s’)"],
 examples:[
  ["My sisters live in Lille.","My sister’s flat is near the station.","My sisters’ children are cousins."],
  ["The painters exhibited their work.","The painter’s studio is tiny.","The painters’ studios are by the sea."],
  ["The children are at the pool.","My daughter’s pool is indoors.","The children’s pool is outside."],
  ["We have two neighbours.","Our neighbour’s dog is called Max.","Our neighbours’ garden is beautiful."]],
 drills:[
  ["A · Plural spelling · write the plural",[
   "f|beach → two ___|-ch → + es.|beaches",
   "f|family → two ___|Consonant + y → ies.|families",
   "f|holiday → two ___|Vowel + y → just + s.|holidays",
   "f|shelf → two ___|-f → ves.|shelves",
   "f|child → two ___|Irregular.|children",
   "f|person → two ___|Irregular.|people",
   "f|brush → two ___|-sh → + es.|brushes"]],
  ["B · Plural or possessive? Choose",[
   "c|My ___ flat is in Lille. (I have one son.)|sons|son’s|sons’|1|One owner → son’s.",
   "c|I have two ___. They both live in Lille.|son’s|sons|sons’|1|A simple plural → no apostrophe.",
   "c|My ___ bedroom is very big. (two sons share it)|son’s|sons|sons’|2|Two owners, plural in -s → sons’.",
   "c|The ___ playground is next to the campsite.|childrens’|children’s|childrens|1|Irregular plural + ’s.",
   "c|We stayed in my ___ garden. (my mother and my father)|parent’s|parents’|parents|1|Two owners → parents’.",
   "c|We bought three ___ for the trip.|map’s|maps|maps’|1|A simple plural.",
   "c|Have you seen ___ new painting? (one artist)|the artist’s|the artists|the artists’|0|One owner → artist’s."]],
  ["C · it’s or its? who’s or whose?",[
   "c|The campsite is lovely. ___ pool is heated.|It’s|Its|Its’|1|Possessive → its (no apostrophe).",
   "c|___ raining again!|Its|It’s|Its’|1|It is raining → it’s.",
   "c|___ painting is this? — It’s mine.|Who’s|Whose|Who|1|À qui → whose.",
   "c|___ coming to the exhibition tonight?|Whose|Who’s|Who|1|Who is coming → who’s.",
   "c|The museum changed ___ opening hours.|it’s|its|their’s|1|Possessive → its."]],
  ["D · Make it possessive · write the answer",[
   "f|the bag of my daughter → my ___ bag|One owner → ’s.|daughter’s",
   "f|the house of my friends → my ___ house|Plural owners in -s → s’.|friends’",
   "f|the toys of the children → the ___ toys|Irregular plural → ’s.|children’s",
   "f|the swim of today → ___ swim|Time expression → ’s.|today’s",
   "f|the painting of Frankie → ___ painting|A name → ’s.|Frankie’s",
   "f|This easel belongs to me. → It’s ___.|Possessive pronoun.|mine",
   "f|This campervan belongs to us. → It’s ___.|Possessive pronoun.|ours"]],
  ["E · Find the correct sentence",[
   "c|Which sentence is correct?|We sell coffee’s and tea’s.|We sell coffees and teas.|We sell coffees’ and teas’.|1|Plurals → no apostrophe.",
   "c|Which sentence is correct?|Is this pen your’s?|Is this pen yours?|Is this pen yours’?|1|Possessive pronouns: no apostrophe.",
   "c|<i>la voiture de ma sœur</i>|the car of my sister’s|my sister’s car|my sisters car|1|Owner + ’s + thing.",
   "c|<i>le jardin de nos voisins</i> (two neighbours)|our neighbour’s garden|our neighbours’ garden|our neighbours garden|1|Plural owners → s’."]]],
 task:{title:"Whose is it? A family photo",task:"Imagine a family photo from your campervan trip. Describe who is in it and whose things you can see. Use plurals (no apostrophe), ’s for one owner and s’ for several owners.",
  scene:[["🚐","my parents · campervan"],["🚲","the children · bikes"],["🐕","my sister · dog"],["⛺","the neighbours · tent"],["🎨","me · easel"],["🧺","my son · picnic basket"]],
  words:["my sister’s…","my parents’…","the children’s…","the neighbours’…","its","whose","mine / ours"],
  steps:["Who is in the photo: In this photo, you can see my… and my… (plurals).","One owner: On the left, there’s my sister’s dog.","Several owners: Behind them, you can see my parents’ campervan.","Irregular plural: The children’s bikes are…","Finish with a pronoun: The easel is mine. The tent isn’t ours."],
  checks:["I used at least three plurals with no apostrophe.","I used ’s for one owner.","I used s’ for several owners.","I used children’s or people’s.","I used its or a possessive pronoun (mine, ours, theirs)."],
  a:"In this photo, you can see my two children and my parents. On the left, there’s my parents’ campervan. In front of it, you can see the children’s bikes. My sister’s dog is sleeping under a tree. The easel is mine. The tent on the right isn’t ours. It’s the neighbours’ tent.",
  b:"This photo was taken on the last day of our trip. In the background, you can see my parents’ campervan — its door is open because my mother was making coffee. In the foreground, the children’s bikes are lying on the grass next to my sister’s dog, who looks very tired after a long walk. On the right, there’s a big green tent, but it isn’t ours: it’s our neighbours’ tent. The easel in the corner is mine, of course, and my son’s picnic basket is next to it — empty, as usual!"}
},
{
 id:"prep", tab:"Prepositions & dates", name:"Prepositions of time, dates and movement", fr:"prépositions de temps, dates et mouvement", icon:"📍", kicker:"AT · ON · IN · BY · UNTIL · FOR · TO · INTO · PAST · ALONG",
 rule:"at 10:30 · on Monday · in May · by = deadline · until = continues",
 intro:"Think of a pyramid: <b>AT</b> for a precise point (at 10:30), <b>ON</b> for a day or a date (on Monday, on 21 May), <b>IN</b> for longer periods (in May, in 2026, in the morning). Then use by, until and from… to for deadlines and ranges, and to, into, past, along for movement.",
 when:[
  ["at + clock time and fixed points","à + heure","at 10:30, at noon, at night, at the weekend (UK)"],
  ["on + day, date, day + part of the day","le + jour / la date","on Monday, on 21 May, on Friday morning, on my birthday"],
  ["in + month, season, year, part of the day","en / au + mois, saison, année","in May, in summer, in 2026, in the morning"],
  ["by = deadline · until = continuation","d’ici / avant · jusqu’à","Send it by Thursday. The pool is open until eight."],
  ["for = duration · during = an event · from… to = a range","pendant / durant / de… à","for two hours, during the film, from 9 to 5"],
  ["Movement: to, into, out of, along, past, through, across","déplacement","Walk along the beach. Go past the station. Go into the museum."]],
 signal:["at","on","in","by","until","from… to","for","during","next / last (no preposition!)","to","into","past","along","through","across"],
 signalNote:"No preposition before <b>next, last, this, every, today, tomorrow, yesterday</b>: See you <b>next Friday</b> ✓ — <s>on next Friday</s> ✗.",
 table:{head:["","Time","Place","Movement"],rows:[
  ["AT · a point","<b>at</b> 7:45, <b>at</b> noon, <b>at</b> night","<b>at</b> the station, <b>at</b> home, <b>at</b> reception","arrive <b>at</b> the station / the campsite"],
  ["ON · a surface / a day","<b>on</b> Monday, <b>on</b> 21 May","<b>on</b> the table, <b>on</b> the wall, <b>on</b> the left","get <b>on</b> the bus / the train"],
  ["IN · inside / a period","<b>in</b> May, <b>in</b> 2026, <b>in</b> the evening","<b>in</b> Lille, <b>in</b> the kitchen, <b>in</b> France","arrive <b>in</b> Lille / France · get <b>in</b> the car"],
  ["Deadline / range","<b>by</b> noon · <b>until</b> six · <b>from</b> 9 <b>to</b> 5","<b>between</b> the bank and the café","<b>from</b> Lille <b>to</b> Brittany"],
  ["Position / direction","—","<b>next to</b>, <b>opposite</b>, <b>behind</b>, <b>in front of</b>","go <b>to</b>, go <b>into</b>, walk <b>along</b>, go <b>past</b>, go <b>through</b>, go <b>across</b>"]]},
 spellingTitle:"📅 Dates, times and fixed expressions",
 spelling:[
  "Write <b>21 May</b> (UK) or <b>May 21</b> (US). Say <i>the twenty-first of May</i> (UK) or <i>May twenty-first</i> (US).",
  "Ordinals: 1st first, 2nd second, 3rd third, 4th fourth, 5th fifth, 12th twelfth, 20th twentieth, 21st twenty-first, 31st thirty-first.",
  "Years: 2026 = <i>twenty twenty-six</i> · 1998 = <i>nineteen ninety-eight</i> · 2008 = <i>two thousand and eight</i>.",
  "Times: 10:30 = <i>half past ten</i> / <i>ten thirty</i> · 9:45 = <i>quarter to ten</i> · 4:15 = <i>quarter past four</i>.",
  "<b>at</b> the weekend (UK) / <b>on</b> the weekend (US) · <b>on</b> time = punctual · <b>in</b> time = early enough.",
  "<b>go home</b>, <b>come home</b>, <b>get home</b> — no <s>to</s> before home!"],
 traps:[
  "<b>by ≠ until</b>: Send it <b>by</b> Friday (an action with a deadline). I’m on holiday <b>until</b> Friday (it continues).",
  "French trap: <i>pendant</i> → <b>for</b> (a duration) / <b>during</b> (an event) · <i>dans deux jours</i> → <b>in</b> two days.",
  "<b>arrive at</b> a building or small place, <b>arrive in</b> a city or country — never <s>arrive to</s>.",
  "<s>in Monday</s>, <s>at May</s>, <s>on 2026</s> ✗ → <b>on</b> Monday, <b>in</b> May, <b>in</b> 2026 ✓",
  "<b>in</b> the morning / afternoon / evening, but <b>at</b> night and <b>on</b> Monday morning."],
 exHead:["Time","Deadline / range","Movement / place"],
 examples:[
  ["The exhibition opens on Tuesday at 6 p.m.","Please book by Friday.","Go past the station and turn left."],
  ["We go on holiday in August.","The campsite is open from April to October.","We drove along the coast to Brittany."],
  ["My daughter swims on Saturday mornings.","The pool is open until eight.","She walked into the pool building."],
  ["I started painting in 2015.","I painted for three hours.","The museum is opposite the station."]],
 drills:[
  ["A · at, on or in?",[
   "c|The class starts ___ 9:30.|at|on|in|0|A clock time → at.",
   "c|My birthday is ___ 12 March.|in|on|at|1|A date → on.",
   "c|We always go to Brittany ___ August.|on|at|in|2|A month → in.",
   "c|I usually paint ___ the morning.|on|in|at|1|A part of the day → in the morning.",
   "c|I never drive ___ night.|in|on|at|2|Fixed expression → at night.",
   "c|See you ___ Friday morning!|in|on|at|1|Day + part of the day → on.",
   "c|I started painting ___ 2015.|in|on|at|0|A year → in.",
   "c|I’ll see you ___ next week.|on|in|— (nothing)|2|No preposition before next."]],
  ["B · by, until, for, during, from… to",[
   "c|Please send me your answer ___ Thursday.|until|by|during|1|A deadline for an action → by.",
   "c|The museum is open ___ six o’clock.|by|until|for|1|It continues → until.",
   "c|I painted ___ three hours.|during|for|since|1|A duration → for.",
   "c|My phone rang ___ the film.|for|during|while|1|during + noun (an event).",
   "c|The pool is open ___ 9 a.m. ___ 8 p.m.|from / to|since / until|at / by|0|A range → from … to.",
   "c|The train leaves ___ ten minutes.|in|for|after|0|<i>dans dix minutes</i> → in ten minutes."]],
  ["C · Movement and place · write the preposition",[
   "f|We arrived ___ Lille at midnight.|A city → arrive in.|in",
   "f|We arrived ___ the campsite at 6 p.m.|A place / building → arrive at.|at",
   "f|Walk ___ the beach until you see the lighthouse.|Follow a line → along.|along",
   "f|Go ___ the church, then turn left.|Pass it → past.|past",
   "f|She went ___ the kitchen and closed the door.|Movement inside → into.|into",
   "f|The café is ___ the museum, on the other side of the street.|Face to face → opposite.|opposite"]],
  ["D · Dates and times aloud",[
   "c|How do you say <b>21/05</b> in British English?|the twenty-one of May|the twenty-first of May|the twenty first May|1|Use the ordinal: twenty-first.",
   "c|9:45 is…|quarter past nine|quarter to ten|nine and three quarters|1|15 minutes before ten.",
   "c|How do you say <b>2026</b>?|twenty twenty-six|two hundred twenty-six|twenty-six twenty|0|Say the year in two halves.",
   "c|10:30 is…|half past ten|half ten past|half to eleven|0|half past + the hour.",
   "f|3rd → the ___|An irregular ordinal.|third",
   "f|12th → the ___|twelve → twelfth.|twelfth",
   "t|My / birthday / is / on / the / twenty-first / of / May.|on + date."]],
  ["E · Find the correct sentence",[
   "c|Which sentence is correct?|See you on next Monday.|See you next Monday.|See you at next Monday.|1|No preposition before next.",
   "c|Which sentence is correct?|We arrived to Paris at noon.|We arrived in Paris at noon.|We arrived at Paris in noon.|1|arrive in + city, at + time.",
   "c|Which sentence is correct?|I’m going to home.|I’m going home.|I’m going at home.|1|go home: no to.",
   "c|<i>J’habite ici depuis 2010.</i>|I live here since 2010.|I’ve lived here since 2010.|I’ve lived here for 2010.|1|A starting point → since + present perfect."]]],
 task:{title:"Invite a friend and give directions",task:"An English-speaking friend is visiting you in Lille. Write or say a short message with the date and time you’ll meet, how to get from the station to your favourite café or museum, and a deadline to confirm.",
  words:["on Saturday 14 June","at 10:30","by Thursday","until noon","go past…","walk along…","turn left at…","opposite…","next to…"],
  steps:["Date and time: Let’s meet on… at…","Directions: When you come out of the station, go past… then walk along…","Place: The café is opposite… / next to…","Range: I’m free from… to…","Deadline: Please confirm by…"],
  checks:["I used at, on and in correctly for time.","I used by for a deadline.","I used at least three movement prepositions.","I wrote the date the English way."],
  a:"Let’s meet on Saturday 14 June at 10:30. When you come out of the station, turn left and go past the bank. The café is opposite the old church. I’m free from ten until two. Could you confirm by Thursday?",
  b:"I’m so happy you’re coming to Lille! Let’s meet on Saturday 14 June at 10:30 at my favourite café. From the station, it’s about a ten-minute walk: go straight across the square, walk along the main street and go past the opera house. The café is on the corner, opposite a small bookshop and next to a flower shop. I’m free from ten until about four, so after coffee we could visit the art museum together. Could you confirm by Thursday, so that I can book a table?"}
},
{
 id:"comp", tab:"Comparing & preferences", name:"Comparatives, superlatives and preferences", fr:"comparatifs, superlatifs et préférences", icon:"🏆", kicker:"-ER · MORE · THE -EST · AS… AS · PREFER · I’D RATHER",
 rule:"cheaper than · the cheapest · as cheap as · I’d rather + base verb",
 intro:"Compare two things with a comparative (bigger, more relaxing… than), the top of a group with a superlative (the biggest, the most relaxing) and say what you like more with prefer and would rather. Perfect for the CLOE question: Which would you choose, and why?",
 when:[
  ["Comparative: two things","comparer deux choses","A campervan is more flexible than a hotel."],
  ["Superlative: the top of a group","le plus / le moins","This is the most beautiful beach in Brittany."],
  ["as… as: equality","aussi… que","The train is as fast as the car."],
  ["not as… as: less","pas aussi… que","The hotel isn’t as cheap as the campsite."],
  ["prefer A to B · I’d rather + base verb","préférer · je préférerais","I prefer painting to drawing. I’d rather stay at home."]],
 signal:["than","the … -est","the most","the least","as … as","not as … as","much / a lot / a bit + comparative","prefer … to","would rather … than","in my family / of the year"],
 signalNote:"Make it stronger or softer: <b>much</b> bigger, <b>a lot</b> more expensive, <b>a bit</b> cheaper, <b>slightly</b> faster.",
 table:{head:["Adjective","Comparative","Superlative"],rows:[
  ["One syllable: cheap","cheap<b>er</b> than","the cheap<b>est</b>"],
  ["One vowel + consonant: big","big<b>ger</b> than","the big<b>gest</b>"],
  ["Ends in -e: nice","nice<b>r</b> than","the nice<b>st</b>"],
  ["Consonant + y: easy, busy","eas<b>ier</b> than","the eas<b>iest</b>"],
  ["Two or more syllables: relaxing","<b>more</b> relaxing than","the <b>most</b> relaxing"],
  ["Irregular: good · bad · far","<b>better</b> · <b>worse</b> · <b>further</b>","the <b>best</b> · the <b>worst</b> · the <b>furthest</b>"]]},
 spellingTitle:"✍️ Spelling and patterns",
 spelling:[
  "Double the final consonant after one short vowel: hot → hotter, big → biggest, wet → wetter. But: cheap → cheaper (two vowels).",
  "Some two-syllable adjectives can do both: quieter / more quiet, simpler / more simple.",
  "<b>less / the least</b> is the opposite of more / the most: This route is <b>less</b> crowded. It’s <b>the least</b> expensive option.",
  "After a superlative, use <b>in</b> for places and groups (the best café <b>in</b> Lille, the youngest <b>in</b> my family) and <b>of</b> for periods (the best day <b>of</b> the trip).",
  "<b>prefer</b> + noun / -ing + <b>to</b>: I prefer the sea <b>to</b> the mountains. <b>would rather</b> + base verb + <b>than</b>: I’d rather walk <b>than</b> drive."],
 traps:[
  "Never more and -er together: <s>more cheaper</s> ✗ → cheaper ✓",
  "<b>than</b>, not that: bigger <b>than</b> ✓ — <s>bigger that</s> ✗ (French <i>que</i>).",
  "A superlative needs <b>the</b>: It’s <b>the</b> best ✓ — <s>It’s best restaurant</s> ✗.",
  "good → <b>better</b> (not <s>gooder</s>) · bad → <b>worse</b> (not <s>badder</s>).",
  "I’d rather + <b>base verb</b>: I’d rather <b>stay</b> ✓ — <s>I’d rather to stay</s> ✗ — <s>I’d rather staying</s> ✗."],
 exHead:["Comparative","Superlative","Preference"],
 examples:[
  ["A campervan is more flexible than a hotel.","It’s the most flexible way to travel.","I prefer campervans to hotels."],
  ["Brittany is cooler than the south.","August is the hottest month.","I’d rather go in June than in August."],
  ["Watercolour is harder than acrylic.","Portraits are the hardest subject for me.","I prefer painting landscapes."],
  ["The train is faster than the car.","The plane is the fastest option.","I’d rather take the train."]],
 drills:[
  ["A · Write the comparative",[
   "f|cheap → ___ than|One syllable → + er.|cheaper",
   "f|big → ___ than|Double the g.|bigger",
   "f|easy → ___ than|y → ier.|easier",
   "f|expensive → ___ than|A long adjective → more.|more expensive",
   "f|good → ___ than|Irregular.|better",
   "f|bad → ___ than|Irregular.|worse",
   "f|quiet → ___ than|Two syllables: both forms work.|quieter|more quiet"]],
  ["B · Write the superlative",[
   "f|hot → the ___|Double the t.|hottest",
   "f|beautiful → the ___|A long adjective → most.|most beautiful",
   "f|busy → the ___|y → iest.|busiest",
   "f|good → the ___|Irregular.|best",
   "f|far → the ___|Irregular.|furthest|farthest",
   "f|nice → the ___|Ends in e → + st.|nicest"]],
  ["C · Choose the correct form",[
   "c|A campervan is ___ a hotel.|more flexible than|flexibler than|more flexible that|0|A long adjective → more … than.",
   "c|This is ___ beach in the region.|the more beautiful|the most beautiful|most beautiful|1|Superlative → the most.",
   "c|The train isn’t ___ the car.|as cheap as|as cheaper as|so cheap than|0|not as + adjective + as.",
   "c|Today is ___ than yesterday.|more cold|colder|coldest|1|One syllable → -er.",
   "c|It was the best day ___ the trip.|in|of|than|1|A period → of.",
   "c|My son is the tallest ___ the family.|of|in|than|1|A group → in.",
   "c|This road is ___ busier than the motorway.|very|much|more|1|Make a comparative stronger with much."]],
  ["D · Preferences · prefer and would rather",[
   "c|I prefer painting ___ drawing.|than|to|that|1|prefer A to B.",
   "c|I’d rather ___ at home tonight.|stay|to stay|staying|0|would rather + base verb.",
   "c|I’d rather walk ___ drive.|to|than|that|1|would rather A than B.",
   "f|Make it a question: You would rather go to the sea.|Would + you + rather.|Would you rather go to the sea",
   "t|I’d / rather / take / the / train / than / drive.|would rather + base verb + than + base verb.",
   "t|Which / do / you / prefer, / the / sea / or / the / mountains?|Which do you prefer…?"]],
  ["E · Find the correct sentence",[
   "c|Which sentence is correct?|This hotel is more cheaper.|This hotel is cheaper.|This hotel is more cheap.|1|Never more + -er.",
   "c|Which sentence is correct?|It’s the most good restaurant.|It’s the best restaurant.|It’s the better restaurant in town.|1|good → the best.",
   "c|Which sentence is correct?|Lille is bigger that Arras.|Lille is bigger than Arras.|Lille is more big than Arras.|1|Comparative + than.",
   "c|Which sentence is correct?|I’d rather to go by car.|I’d rather go by car.|I’d rather going by car.|1|would rather + base verb."]]],
 task:{title:"Which would you choose?",task:"A friend is planning a holiday and asks your advice: a week in a campervan or a week in a seaside hotel? Compare the two options, give the best and worst points, and say what you would rather do.",
  words:["more … than","-er than","as … as","the best / the worst","much / a bit","I prefer … to …","I’d rather … than …"],
  steps:["Compare two points: A campervan is more… than… A hotel is… -er","Equality: The hotel isn’t as… as…","Superlative: The best thing about… is… The worst thing is…","Preference: Personally, I prefer… to… / I’d rather… than…","Advice: If I were you, I’d choose… because…"],
  checks:["I used at least three comparatives.","I used one superlative with the.","I used as … as or not as … as.","I used prefer … to or would rather … than."],
  a:"A campervan is cheaper than a hotel, and it’s more flexible. A hotel is more comfortable. The campervan isn’t as relaxing as the hotel because you cook and clean. The best thing about a campervan is the freedom. Personally, I prefer campervans to hotels. I’d rather sleep near the sea than in a town.",
  b:"Both options have advantages, but they’re very different. A campervan is much more flexible than a hotel: you can change your plans whenever you want, and it’s usually a bit cheaper. On the other hand, a seaside hotel is more comfortable, and it’s certainly more relaxing because you don’t have to cook. The best thing about a campervan is waking up somewhere new; the worst thing is looking for a pitch late in the evening. Personally, I prefer freedom to comfort, so I’d rather travel by campervan than stay in one place. If I were you, I’d try the campervan — it’s the most memorable way to see the coast."}
},
{
 id:"vpat", tab:"Verb patterns & purpose", name:"Verb patterns and purpose", fr:"construction des verbes et expression du but", icon:"🔀", kicker:"ENJOY + -ING · WANT + TO · TO = POUR · STOP / REMEMBER / TRY",
 rule:"enjoy + -ing · want + to · I called to check (= pour) · for + -ing",
 intro:"Some verbs are followed by -ing (I enjoy painting), others by to + verb (I want to paint). To explain <b>why</b> you do something, use to + verb: I called to check the booking (= <i>pour vérifier</i>).",
 when:[
  ["-ing after: enjoy, avoid, finish, mind, suggest, keep, practise","après ces verbes : -ing","I enjoy painting outdoors. I avoid driving at night."],
  ["to + verb after: want, need, plan, decide, hope, learn, would like","après ces verbes : to + verbe","I want to visit Scotland. I’d like to learn watercolour."],
  ["Purpose: to + verb (= pour)","le but : pour + infinitif","I called to confirm the booking."],
  ["After a preposition: always -ing","après une préposition : -ing","Thank you for helping. I’m good at drawing."],
  ["stop, remember, try: the meaning changes","le sens change","I stopped to buy bread. I stopped buying bread."]],
 signal:["enjoy","avoid","finish","mind","suggest","keep","want","need","plan","decide","hope","would like","to (purpose)","for / at / about / without + -ing"],
 signalNote:"Purpose in French = <i>pour</i> + infinitif. In English: <b>to</b> + verb — never <s>for to</s> or <s>for + verb</s>. I went to the shop <b>to buy</b> paint ✓.",
 table:{head:["Pattern","Verbs","Example"],rows:[
  ["verb + <b>-ing</b>","enjoy, avoid, finish, mind, suggest, keep, practise, can’t stand","I <b>enjoy painting</b>. Would you <b>mind closing</b> the window?"],
  ["verb + <b>to</b> + verb","want, need, plan, decide, hope, learn, agree, offer, would like","We <b>decided to rent</b> a house."],
  ["verb + person + <b>to</b>","ask, tell, want, remind, help","I <b>asked her to send</b> the photos."],
  ["make / let + person + base verb","make, let","It <b>makes me smile</b>. She <b>let me leave</b> early."],
  ["preposition + <b>-ing</b>","for, at, about, without, before, after, interested in","<b>Thank you for checking</b>. I’m <b>interested in learning</b>."],
  ["purpose","to + verb · so that + clause","I called <b>to check</b>. I left early <b>so that</b> I could park."]]},
 spellingTitle:"✍️ Patterns and tips",
 spelling:[
  "would like / would love / would prefer + <b>to</b>: I’d like <b>to book</b> a table. (But: I like painting = in general.)",
  "<b>stop + -ing</b> = <i>arrêter de faire</i> · <b>stop + to</b> = <i>s’arrêter pour faire</i>.",
  "<b>remember + -ing</b> = a memory of the past · <b>remember + to</b> = don’t forget (future): Remember <b>to send</b> it!",
  "<b>try + -ing</b> = test a solution · <b>try + to</b> = make an effort: Try <b>restarting</b> it. I’m trying <b>to understand</b>.",
  "Negative purpose: <b>so that … don’t / won’t</b>: I left early <b>so that</b> I <b>wouldn’t</b> miss the train."],
 traps:[
  "<s>I went there for buy bread.</s> ✗ → I went there <b>to buy</b> bread ✓.",
  "<s>I enjoy to paint.</s> ✗ → I enjoy <b>painting</b> ✓.",
  "<s>I look forward to see you.</s> ✗ → I look forward to <b>seeing</b> you ✓ (here to is a preposition).",
  "<s>I want that you come.</s> ✗ → I want <b>you to come</b> ✓ (French <i>je veux que tu viennes</i>).",
  "<s>Thank you for send it.</s> ✗ → Thank you for <b>sending</b> it ✓."],
 exHead:["verb + -ing","verb + to","Purpose (to = pour)"],
 examples:[
  ["I enjoy painting by the sea.","I’d like to paint in Scotland.","I went to Brittany to paint the coast."],
  ["My daughter loves swimming.","She wants to join a club.","She trains every week to improve."],
  ["We avoid driving at night.","We decided to stop early.","We stopped to have lunch."],
  ["Thank you for helping me.","I need to buy more paint.","I called the shop to check the price."]],
 drills:[
  ["A · -ing or to?",[
   "c|I really enjoy ___ landscapes.|to paint|painting|paint|1|enjoy + -ing.",
   "c|We decided ___ a house for the summer.|renting|to rent|rent|1|decide + to.",
   "c|Would you mind ___ the door?|to close|closing|close|1|mind + -ing.",
   "c|I’d like ___ a table for two, please.|booking|to book|book|1|would like + to.",
   "c|She finished ___ her painting at six.|to paint|painting|paint|1|finish + -ing.",
   "c|I’m planning ___ Scotland next year.|visiting|to visit|visit|1|plan + to.",
   "c|Please avoid ___ your password by email.|to send|sending|send|1|avoid + -ing.",
   "c|My friend suggested ___ a picnic.|to have|having|have|1|suggest + -ing."]],
  ["B · Purpose · why? Use to + verb",[
   "f|I called the campsite. Why? ___ (check) the price.|Purpose → to + base verb.|to check",
   "f|We stopped in Rouen ___ (visit) the cathedral.|Purpose → to + verb.|to visit",
   "f|My daughter goes to the pool ___ (relax).|Purpose → to + verb.|to relax",
   "t|I’m / learning / English / to / travel / more / easily.|Purpose: to + base verb.",
   "t|I / went / to / the / shop / to / buy / some / paint.|Purpose: to + base verb (not for)."]],
  ["C · After a preposition → -ing",[
   "f|Thank you for ___ (send) the photos.|After for → -ing.|sending",
   "f|I’m interested in ___ (learn) watercolour.|After in → -ing.|learning",
   "f|I look forward to ___ (meet) you.|Here to is a preposition → -ing.|meeting",
   "f|She left without ___ (say) goodbye.|After without → -ing.|saying",
   "f|Before ___ (paint), I always look at the light.|After before → -ing.|painting"]],
  ["D · stop, remember, try",[
   "c|We were tired, so we stopped ___ a coffee.|having|to have|have|1|stop to = stop in order to do something.",
   "c|My neighbour stopped ___ two years ago. He feels much better.|smoking|to smoke|smoke|0|stop + -ing = quit.",
   "c|Remember ___ the door when you leave!|locking|to lock|lock|1|Don’t forget (future) → remember to.",
   "c|I remember ___ my grandmother’s paintings when I was a child.|seeing|to see|see|0|A memory of the past → remember + -ing.",
   "c|The printer doesn’t work. Try ___ it off and on again.|turning|to turn|turn|0|Test a solution → try + -ing."]],
  ["E · Find the correct sentence",[
   "c|Which sentence is correct?|I went to Lille for buy a present.|I went to Lille to buy a present.|I went to Lille for to buy a present.|1|Purpose → to + verb.",
   "c|Which sentence is correct?|I want that you call me.|I want you to call me.|I want you call me.|1|want + person + to.",
   "c|Which sentence is correct?|I look forward to hear from you.|I look forward to hearing from you.|I look forward hearing from you.|1|look forward to + -ing.",
   "c|Which sentence is correct?|She’s good at draw.|She’s good at drawing.|She’s good at to draw.|1|A preposition + -ing."]]],
 task:{title:"Your hobbies and your goals",task:"Talk about what you enjoy doing in your free time, what you avoid, what you’d like to do in the future and why you are learning English.",
  words:["I enjoy … -ing","I love … -ing","I avoid … -ing","I’d like to…","I’m planning to…","I’m interested in … -ing","I’m learning English to…"],
  steps:["What you enjoy: In my free time, I enjoy… I also love…","What you avoid: I avoid… because…","The future: I’d like to… / I’m planning to…","Purpose: I’m learning English to… / so that I can…"],
  checks:["I used three verbs + -ing.","I used three verbs + to.","I explained a purpose with to + verb.","I used -ing after a preposition (interested in, good at…)."],
  a:"In my free time, I enjoy painting and drawing. I also love swimming with my daughter. I avoid going out when it’s very cold. I’d like to visit Scotland. I’m planning to paint some landscapes there. I’m learning English to travel more easily.",
  b:"In my free time, I really enjoy painting landscapes, and I love going to the pool with my daughter at the weekend. I try to avoid driving long distances at night, so we usually stop early when we travel. In the future, I’d like to spend a few weeks in Scotland: I’m planning to take my easel and paint the lochs. I’m also interested in learning new watercolour techniques. Above all, I’m learning English to feel more confident and so that I can chat with people when I travel."}
},
{
 id:"conn", tab:"Connectors", name:"Connectors and sequencing", fr:"connecteurs et chronologie", icon:"🧩", kicker:"BECAUSE · SO · BUT · ALTHOUGH · HOWEVER · FIRST / THEN · IN THE END",
 rule:"because + clause · because of + noun · Although…, … · However, …",
 intro:"Connectors turn short sentences into a clear, connected answer — exactly what the CLOE examiner listens for at B1. Use them to give a reason, a result or a contrast, and to put your ideas in order.",
 when:[
  ["Reason: because + clause · because of + noun","la cause","We stayed in because it rained. / because of the rain."],
  ["Result: so · as a result","la conséquence","It was late, so I called the next day."],
  ["Contrast: but · although · however","l’opposition","Although it was busy, we found a pitch."],
  ["Adding: also · too · in addition","l’ajout","The pitch is quiet. In addition, it has electricity."],
  ["Order: first, then, after that, finally","l’ordre","First, choose a spot. Then, sketch it. Finally, add colour."],
  ["Example and opinion: for example, such as, in my view","l’exemple, l’opinion","I like outdoor activities such as walking."]],
 signal:["because","because of","so","as a result","but","although","however","also","in addition","first","then","after that","finally","in the end","for example","such as","on the one hand / on the other hand"],
 signalNote:"Punctuation: <b>Although</b> it rained<b>,</b> we went out. · It rained<b>. However,</b> we went out. · It rained<b>, but</b> we went out.",
 table:{head:["Function","Connector","Example"],rows:[
  ["Reason","because + clause · because of + noun","I’m tired <b>because</b> I slept badly. / <b>because of</b> the noise."],
  ["Result","so · as a result","The museum was closed, <b>so</b> we went to the beach."],
  ["Contrast (same sentence)","but · although","<b>Although</b> it was expensive, it was worth it."],
  ["Contrast (new sentence)","However,","The hotel was nice. <b>However,</b> it was noisy."],
  ["Order","First, … Then, … After that, … Finally, …","<b>First</b>, we had breakfast. <b>Then</b>, we set off."],
  ["Outcome","in the end · at the end of","<b>In the end</b>, we found a campsite. <b>At the end of</b> the day, we were tired."]]},
 spellingTitle:"✍️ Patterns and tips",
 spelling:[
  "<b>because</b> answers <i>why?</i> · <b>so</b> gives the result. I was tired, <b>so</b> I went to bed. = I went to bed <b>because</b> I was tired.",
  "<b>although</b> + clause = <i>bien que</i> — no subjunctive in English: Although it <b>was</b> late…",
  "<b>However</b> is a little formal. It starts a new sentence and takes a comma.",
  "<b>In the end</b> = finally, after some changes · <b>At the end of</b> + something = the final moment of it.",
  "<b>such as</b> + nouns: hobbies such as painting and swimming. <b>For example,</b> can start a sentence."],
 traps:[
  "<s>Because of it rained</s> ✗ → Because <b>it rained</b> / Because of <b>the rain</b> ✓",
  "<s>Although it was late, but I called.</s> ✗ — use only one: Although it was late, I called ✓",
  "<s>In the end of the film</s> ✗ → <b>At</b> the end of the film ✓",
  "French trap: <i>donc</i> → so · <i>pourtant / cependant</i> → however · <i>alors que</i> → whereas / while."],
 exHead:["Reason / result","Contrast","Order"],
 examples:[
  ["We stayed in because it was raining.","Although it was raining, we went out.","First, we had breakfast. Then, we set off."],
  ["The museum was closed, so we went to the beach.","The beach was lovely. However, it was windy.","After that, we had lunch by the sea."],
  ["We changed our plans because of the storm.","It was expensive, but it was worth it.","In the end, we found a quiet pitch."]],
 drills:[
  ["A · Reason, result or contrast?",[
   "c|We stayed in the campervan ___ it was raining.|so|because|although|1|A reason → because.",
   "c|It was raining, ___ we stayed in the campervan.|so|because|although|0|A result → so.",
   "c|___ it was raining, we went for a walk.|Because|So|Although|2|A contrast → although.",
   "c|We changed our plans ___ the storm.|because|because of|so|1|+ noun → because of.",
   "c|The hotel was lovely. ___, it was very noisy.|However|Although|Because|0|A new sentence + contrast → However.",
   "c|The road was closed. ___, we arrived two hours late.|For example|As a result|Although|1|A consequence → as a result."]],
  ["B · Put the story in order",[
   "c|___, choose a good spot for your easel.|Finally|First|In the end|1|The first step → First.",
   "c|We looked at three campsites. ___, we found a perfect pitch.|In the end|At the end|For example|0|The final outcome → In the end.",
   "c|We left ___ the end of the concert.|in|at|on|1|at the end of + event.",
   "c|I enjoy outdoor activities ___ walking and swimming.|such as|for example,|because|0|such as + a list of nouns.",
   "c|We had breakfast. ___, we drove to the coast.|After that|At the end|Although|0|The next step → After that."]],
  ["C · Join the sentences",[
   "f|It was late. I called her. → ___ it was late, I called her.|A contrast at the start.|Although",
   "f|I was tired. I went to bed early. → I was tired, ___ I went to bed early.|A result.|so",
   "f|We were late ___ the traffic.|+ noun → because of.|because of",
   "t|Although / it / was / expensive, / it / was / worth / it.|Although + clause, + clause.",
   "t|First, / open / the / box. / Then, / read / the / instructions.|First… Then…"]],
  ["D · Find the correct sentence",[
   "c|Which sentence is correct?|Although it was cold, but we swam.|Although it was cold, we swam.|Although it was cold, however we swam.|1|Only one contrast word.",
   "c|Which sentence is correct?|We cancelled because of it rained.|We cancelled because it rained.|We cancelled because of rained.|1|because + clause.",
   "c|Which sentence is correct?|In the end of the day, we were tired.|At the end of the day, we were tired.|On the end of the day, we were tired.|1|at the end of."]]],
 task:{title:"A day when your plans changed",task:"Tell a friend about a day when your plans changed (bad weather, a closed museum, a problem on the road…). Put the events in order and explain the reasons, results and contrasts.",
  words:["First","Then","After that","because / because of","so","although","However,","In the end"],
  steps:["The plan: First, we planned to… because…","The problem: However, … / Unfortunately, …","The reaction: so we decided to…","A contrast: Although…, …","The ending: In the end, … / At the end of the day, …"],
  checks:["I used at least three sequence words.","I gave a reason with because or because of.","I gave a result with so.","I used although or however correctly."],
  a:"Last summer, we planned to visit Mont-Saint-Michel. First, we drove there early because we wanted to avoid the crowds. However, it started to rain, so we went to a café. Although the weather was bad, we enjoyed the day. In the end, the sun came out and I took some photos.",
  b:"Last summer, we planned a day at Mont-Saint-Michel. First, we set off very early because we wanted to arrive before the crowds. However, just after we parked, a storm started, so we had to change our plans. We waited in a small café, and then we visited a local museum instead. Although it wasn’t the day we had imagined, it was actually very pleasant. In the end, the rain stopped in the late afternoon, and I was able to sketch the abbey in the evening light — the best moment of the trip."}
},
{
 id:"pron", tab:"Pronouns", name:"Pronouns, someone / anyone and object order", fr:"les pronoms", icon:"👥", kicker:"I / ME · MY / MINE · SOMEONE / ANYONE · PICK IT UP",
 rule:"subject I → object me · someone (+) / anyone (− ?) · pick it up",
 intro:"Pronouns replace nouns so you don’t repeat yourself. The subject pronoun does the action (She called), the object pronoun receives it (I called her). And with phrasal verbs, the pronoun goes in the middle: pick it up.",
 when:[
  ["Subject pronoun before the verb","pronom sujet","I, you, he, she, it, we, they → She called."],
  ["Object pronoun after a verb or a preposition","pronom complément","me, you, him, her, it, us, them → I called her. Come with us."],
  ["someone / something: positive sentences","quelqu’un / quelque chose","Someone left a message."],
  ["anyone / anything: negatives and questions","personne / rien · quelqu’un ? quelque chose ?","I didn’t see anyone. Did anyone call?"],
  ["no one / nothing + a positive verb","personne / rien (seuls)","Nobody called. Nothing happened."],
  ["Reflexive: myself, yourself…","moi-même","I painted it myself."]],
 signal:["me","him","her","us","them","someone","anyone","no one / nobody","something","anything","nothing","everyone","myself"],
 signalNote:"Phrasal verbs with a pronoun: put it <b>in the middle</b>: pick <b>it</b> up ✓ — <s>pick up it</s> ✗. Fill <b>it</b> in, send <b>them</b> back, turn <b>it</b> off.",
 table:{head:["Subject","Object","Possessive adjective","Possessive pronoun","Reflexive"],rows:[
  ["I","me","my","mine","myself"],["you","you","your","yours","yourself"],["he","him","his","his","himself"],
  ["she","her","her","hers","herself"],["it","it","its","—","itself"],["we","us","our","ours","ourselves"],["they","them","their","theirs","themselves"]]},
 spellingTitle:"✍️ Patterns and tips",
 spelling:[
  "<b>it</b> for things and animals (unless it’s your pet!), <b>they</b> for plural people and things.",
  "After a preposition: an object pronoun → for <b>me</b>, with <b>her</b>, between <b>us</b>.",
  "<b>no one / nobody / nothing</b> already mean “not”: use a <b>positive</b> verb.",
  "<b>everyone / everybody</b> takes a singular verb: Everyone <b>is</b> here.",
  "Two objects: Send <b>me</b> the photos / Send the photos <b>to me</b>. With two pronouns: Send <b>them to me</b>."],
 traps:[
  "French double negative: <i>Je n’ai vu personne</i> → I didn’t see <b>anyone</b> / I saw <b>no one</b> — never <s>I didn’t see nobody</s>.",
  "<s>Me and my daughter went…</s> (very informal) → My daughter and <b>I</b> went… ✓",
  "<i>il</i> for a thing = <b>it</b>: The easel? <b>It</b>’s in the van (not <s>he</s>).",
  "<s>Explain me</s> ✗ → Explain <b>to me</b> / Explain it <b>to me</b> ✓."],
 exHead:["Positive","Negative","Question"],
 examples:[
  ["Someone called you.","No one called you. / Nobody called.","Did anyone call me?"],
  ["I need something from the shop.","I don’t need anything.","Do you need anything?"],
  ["I called them yesterday.","I didn’t call them.","Did you call them?"]],
 drills:[
  ["A · Subject or object?",[
   "c|I called my sister and spoke to ___.|she|her|hers|1|After a preposition → object pronoun.",
   "c|The photos are ready. Can you bring ___ on Sunday?|they|them|their|1|After a verb → object.",
   "c|My daughter and ___ went swimming.|me|I|my|1|Subject position → I.",
   "c|Could you explain the rules ___?|me|to me|for me to|1|explain + to + person.",
   "c|My easel? ___’s in the van.|He|It|She|1|A thing → it.",
   "c|I painted this ___.|me|myself|mine|1|Reflexive → myself."]],
  ["B · some-, any-, no-",[
   "f|___ left a message for you. (positive)|Positive → someone / somebody.|Someone|Somebody",
   "f|I didn’t see ___ at the pool.|Negative verb → anyone / anybody.|anyone|anybody",
   "f|Did ___ call this morning?|Question → anyone / anybody.|anyone|anybody",
   "f|___ happened. Everything was calm. (= rien)|A positive verb + nothing.|Nothing",
   "f|Is there ___ to eat? I’m hungry.|A question, a thing → anything.|anything"]],
  ["C · Phrasal verbs and object order",[
   "c|Your coat is on the floor. Please pick ___.|up it|it up|it|1|The pronoun goes in the middle.",
   "c|The form is incomplete. Can you fill ___?|it in|in it|it|0|fill it in.",
   "t|Could / you / send / them / to / me?|send + them + to + me.",
   "t|Please / turn / it / off / when / you / leave.|The pronoun in the middle: turn it off."]],
  ["D · Find the correct sentence",[
   "c|Which sentence is correct?|I didn’t see nobody.|I didn’t see anybody.|I saw anybody.|1|didn’t + anybody.",
   "c|Which sentence is correct?|Nobody didn’t call.|Nobody called.|Anybody called.|1|Nobody + a positive verb.",
   "c|Which sentence is correct?|Can you pick up it?|Can you pick it up?|Can you up pick it?|1|pick it up."]]],
 task:{title:"Back from a weekend away",task:"You come home after a weekend away. Your neighbour looked after your house. Tell her what you noticed and ask her questions: who came, what arrived, what you need from her.",
  words:["Did anyone…?","Someone…","Nobody…","I didn’t find anything…","Could you give it to me?","I did it myself","Thank you for looking after it"],
  steps:["Thank her: Thank you for looking after it!","Questions: Did anyone come? Did anything arrive?","What you noticed: Someone left… / Nothing was…","A request: Could you give them back to me? / Could you pick it up?"],
  checks:["I used object pronouns after verbs and prepositions.","I used someone / anyone / nobody correctly.","I put the pronoun in the middle of a phrasal verb.","I didn’t use a double negative."],
  a:"Thank you for looking after my house! Did anyone come on Saturday? I found a parcel, but I didn’t find any letters. Did you take them? Could you give them to me, please? The plants look great. Did you water them yourself?",
  b:"Thank you so much for looking after the house — everything looks perfect! I just have a couple of questions. Someone left a parcel by the door: did you see who it was? I didn’t find any letters in the box, so I think you kept them for me — could you bring them over this evening? Also, nobody answered the phone when my son called on Sunday; did anything happen? Finally, I bought you something in Brittany to say thank you. I chose it myself, so I hope you like it!"}
},
{
 id:"adv", tab:"Adverbs & instructions", name:"Adverbs, adjective order and instructions", fr:"adverbes, ordre des adjectifs et consignes", icon:"✨", kicker:"QUICK / QUICKLY · GOOD / WELL · A SMALL BLUE BAG · DON’T…",
 rule:"adjective → noun · adverb → how · a lovely little old house · Don’t + base",
 intro:"Adjectives describe things (a clear message), adverbs describe how you do something (she explained it clearly). Put several adjectives in a natural order, and give instructions with the base verb.",
 when:[
  ["Adjective: describes a noun (before the noun or after be)","adjectif","a clear message · The message is clear."],
  ["Adverb of manner: describes how you do something","adverbe de manière","She explained it clearly."],
  ["After look, feel, seem, sound, taste: an adjective","après ces verbes : adjectif","You look tired. It sounds great."],
  ["Several adjectives: opinion → size → age → colour → material","ordre des adjectifs","a lovely small old blue wooden boat"],
  ["Instructions: base verb · Don’t + base verb","consignes","Open the box. Don’t touch the paint."]],
 signal:["-ly","well","fast","hard","late","early","hardly","carefully","quickly","clearly","Don’t…","Please…","Make sure you…"],
 signalNote:"Adjective order: <b>O</b>pinion · <b>S</b>ize · <b>A</b>ge · <b>C</b>olour · <b>O</b>rigin · <b>M</b>aterial → OSACOM: a <b>lovely little old red French</b> car.",
 table:{head:["Adjective","Adverb","Example"],rows:[
  ["quick","quick<b>ly</b>","She replied <b>quickly</b>."],
  ["careful","careful<b>ly</b>","Read the instructions <b>carefully</b>."],
  ["easy","eas<b>ily</b>","We found the campsite <b>easily</b>."],
  ["gentle / simple","gent<b>ly</b> / simp<b>ly</b>","Close the door <b>gently</b>."],
  ["good","<b>well</b>","She paints <b>well</b>."],
  ["fast / hard / early / late","<b>fast</b> / <b>hard</b> / <b>early</b> / <b>late</b> (no change!)","She trains <b>hard</b>. We arrived <b>late</b>."]]},
 spellingTitle:"✍️ Spelling and position",
 spelling:[
  "Most adjectives: + <b>ly</b> → slow → slowly, clear → clearly.",
  "-y → <b>ily</b>: easy → easily, happy → happily · -le → <b>ly</b>: gentle → gently, simple → simply · -ic → <b>ically</b>: basic → basically.",
  "Position: usually after the verb + object: She speaks English <b>well</b> ✓ — <s>She speaks well English</s> ✗.",
  "Instructions sound polite with <b>please</b> and softer with <b>Make sure you…</b> / <b>Remember to…</b>"],
 traps:[
  "<b>hard</b> = <i>dur, avec effort</i> · <b>hardly</b> = <i>à peine</i>: I worked hard ✓ ≠ I hardly worked (= almost not).",
  "<b>late</b> = <i>en retard, tard</i> · <b>lately</b> = <i>récemment</i>.",
  "<i>Je vais bien</i> → I’m <b>well</b> / I’m fine · <i>C’est bien</i> → It’s <b>good</b>.",
  "French order: <i>une voiture rouge</i> → a <b>red car</b> (adjective before the noun, never plural: <s>reds cars</s>)."],
 exHead:["Adjective","Adverb","Instruction"],
 examples:[
  ["Her English is good.","She speaks English well.","Speak slowly, please."],
  ["The instructions are clear.","He explained them clearly.","Read them carefully."],
  ["It’s a fast train.","It goes fast.","Don’t run on the platform."]],
 drills:[
  ["A · Adjective or adverb?",[
   "c|Could you speak more ___, please?|slow|slowly|slowness|1|How you speak → adverb.",
   "c|Your painting looks ___!|beautifully|beautiful|beauty|1|After look → adjective.",
   "c|My daughter swims very ___.|good|well|goodly|1|good → well.",
   "c|Read the instructions ___ before you start.|careful|carefully|care|1|How you read → adverb.",
   "c|This soup tastes ___.|delicious|deliciously|delicacy|0|After taste → adjective.",
   "c|She trains very ___. She swims every day.|hardly|hard|hardy|1|hard = with effort."]],
  ["B · Write the adverb",[
   "f|easy → ___|y → ily.|easily",
   "f|gentle → ___|-le → -ly.|gently",
   "f|clear → ___|+ ly.|clearly",
   "f|good → ___|Irregular.|well",
   "f|fast → ___|The same as the adjective.|fast"]],
  ["C · Adjective order",[
   "c|Choose the natural order:|a blue small bag|a small blue bag|a bag small blue|1|Size before colour.",
   "c|Choose the natural order:|an old lovely house|a lovely old house|a house lovely old|1|Opinion before age.",
   "c|Choose the natural order:|a wooden big table|a big wooden table|a table big wooden|1|Size before material.",
   "t|We / stayed / in / a / lovely / little / white / cottage.|Opinion → size → colour."]],
  ["D · Instructions",[
   "f|Make it negative: Touch the painting.|Don’t + base verb.|Don’t touch the painting|Do not touch the painting",
   "t|Please / read / the / instructions / carefully.|Please + base verb … + adverb.",
   "t|Make / sure / you / clean / the / brushes.|Make sure you + base verb.",
   "c|Which sentence is correct?|She speaks well English.|She speaks English well.|She well speaks English.|1|Verb + object + adverb."]]],
 task:{title:"Explain how to paint outdoors",task:"Give a friend clear instructions for painting a landscape outdoors (or another activity you know well). Use instructions, adverbs, and describe your equipment with adjectives in the right order.",
  words:["First,","Make sure you…","Don’t…","carefully","slowly","quickly","a small wooden box","Remember to…"],
  steps:["Equipment: You need a small folding easel and a few good brushes.","Steps: First, choose your spot carefully. Then…","Warnings: Don’t… / Make sure you…","Finish: Remember to… / Take your time."],
  checks:["I used at least four instructions with the base verb.","I used Don’t + base verb.","I used three adverbs in -ly.","I used two adjectives in the right order."],
  a:"You need a small wooden easel, a few good brushes and some paint. First, choose your place carefully. Look at the light. Paint the sky first. Work quickly because the light changes. Don’t use too much water. Remember to clean your brushes.",
  b:"Painting outdoors is easier than it looks if you prepare carefully. You’ll need a light folding easel, a small wooden box for your paints and a few good-quality brushes. First, choose your spot slowly: make sure the sun isn’t directly on your paper. Then, sketch the main shapes lightly before you add any colour. Work quite quickly, because the light changes constantly. Don’t try to paint every detail — simply capture the atmosphere. Finally, remember to take a photo of the scene so that you can finish the painting calmly at home."}
},
{
 id:"pass", tab:"Relatives & passive · B1", name:"B1 stretch · relative clauses and the passive", fr:"propositions relatives et voix passive", icon:"🧱", kicker:"WHO · WHICH · THAT · WHERE · WHOSE · BE + PAST PARTICIPLE",
 rule:"who (people) · which (things) · where (places) · be + past participle",
 intro:"Relative clauses add information without starting a new sentence: the painter who lives next door. The passive puts the focus on the action or the result, not the person: The painting was sold yesterday.",
 when:[
  ["who: people","qui (personnes)","The painter who lives next door is very talented."],
  ["which: things","qui / que (choses)","The painting which I sold was small."],
  ["that: people or things (defining)","qui / que","The pool that my daughter uses is indoors."],
  ["where: places · whose: possession","où · dont","The campsite where we stayed. The woman whose dog barks."],
  ["Passive: be + past participle","voix passive","The exhibition was opened yesterday. Has the prize been announced?"]],
 signal:["who","which","that","where","whose","is made","was painted","has been sold","will be shown","by (who did it)"],
 signalNote:"The tense of a passive = the tense of <b>be</b>: is painted (present) · was painted (past) · has been painted (present perfect) · will be painted (future).",
 table:{head:["Tense","Active","Passive"],rows:[
  ["Present simple","They <b>clean</b> the pool every day.","The pool <b>is cleaned</b> every day."],
  ["Past simple","Monet <b>painted</b> this picture.","This picture <b>was painted</b> by Monet."],
  ["Present perfect","They <b>have sold</b> my painting!","My painting <b>has been sold</b>!"],
  ["Future","They <b>will show</b> the paintings in May.","The paintings <b>will be shown</b> in May."],
  ["Modal","You <b>must book</b> the tickets.","The tickets <b>must be booked</b>."],
  ["Question","Did they sell it?","<b>Was</b> it <b>sold</b>?"]]},
 spellingTitle:"✍️ Patterns and tips",
 spelling:[
  "You can drop who / which / that when it is the <b>object</b>: the painting (that) I sold ✓. Keep it when it is the <b>subject</b>: the painter <b>who</b> lives next door.",
  "No commas in defining clauses: The painting <b>that</b> I sold was small.",
  "Use <b>by</b> only when the person is important: It was bought <b>by</b> a gallery.",
  "Useful passive phrases: <i>It was built in 1890.</i> <i>The museum is closed on Mondays.</i> <i>You are invited to…</i> <i>The event has been cancelled.</i>"],
 traps:[
  "<s>The painter which…</s> ✗ → The painter <b>who</b>… ✓ (people → who).",
  "Don’t repeat the pronoun: <s>The painting that I sold it</s> ✗ → The painting that I sold ✓.",
  "The passive needs be: <s>The house built in 1890</s> ✗ → The house <b>was</b> built in 1890 ✓.",
  "French <i>on</i> is often passive in English: <i>On m’a dit…</i> → I <b>was told</b>… · <i>On parle anglais ici</i> → English <b>is spoken</b> here."],
 exHead:["Relative clause","Passive","Question"],
 examples:[
  ["The painter who lives next door is Anna.","Her paintings are sold in Lille.","Are her paintings sold in Lille?"],
  ["This is the campsite where we stayed.","The pitch has been booked.","Has the pitch been booked?"],
  ["The painting that I sold was small.","It was bought by a gallery.","Who was it bought by?"]],
 drills:[
  ["A · who, which, that, where, whose?",[
   "c|The man ___ teaches my painting class is Italian.|which|who|where|1|A person → who.",
   "c|The bike ___ I bought is too small.|who|which|where|1|A thing → which / that.",
   "c|That’s the café ___ we met.|which|who|where|2|A place → where.",
   "c|The woman ___ dog barks all night lives upstairs.|who|whose|which|1|Possession → whose.",
   "f|This is the painting ___ won the prize. (a thing, subject)|A thing → which / that.|which|that"]],
  ["B · Make it passive",[
   "c|This castle ___ in the 12th century.|has built|was built|built|1|Past → was + past participle.",
   "c|The pool ___ every morning.|is cleaned|cleans|is clean|0|Present → is + past participle.",
   "c|The results ___ next week.|will announce|will be announced|will announced|1|Future → will be + past participle.",
   "f|Make it passive: Someone stole my bike. → My bike ___.|was + past participle.|was stolen",
   "f|Make it passive: They have cancelled the concert. → The concert ___.|has been + past participle.|has been cancelled|has been canceled",
   "t|Has / the / winner / been / announced?|Has + subject + been + past participle."]],
  ["C · Find the correct sentence",[
   "c|Which sentence is correct?|The painter which lives here is Anna.|The painter who lives here is Anna.|The painter who she lives here is Anna.|1|People → who.",
   "c|Which sentence is correct?|The book that I read it was great.|The book that I read was great.|The book I read it was great.|1|Don’t repeat it.",
   "c|<i>On m’a offert un pinceau.</i>|I was given a brush.|I gave a brush.|Someone was given me a brush.|0|French on → passive."]]],
 task:{title:"How is a local art exhibition organised?",task:"Explain how a local art exhibition is organised, from choosing the paintings to the opening night. Use the passive (the paintings are chosen…) and at least two relative clauses.",
  words:["are chosen","is booked","are hung","is sent","has been organised","the artists who…","the room where…","the painting which / that…"],
  steps:["Before: First, the paintings are chosen by…","The place: A room is booked in the town hall, where…","Preparation: The paintings are hung… / Invitations are sent…","The opening: The exhibition is opened by… The artist whose painting…"],
  checks:["I used the passive at least four times.","I used who for a person and which / that for a thing.","I used where for a place.","I used by when the person matters."],
  a:"First, the paintings are chosen by a small group. Then, a room is booked in the town hall. The paintings are hung on the walls. Invitations are sent to the artists who take part. Finally, the exhibition is opened by the mayor.",
  b:"Our local exhibition is organised every spring. First, the paintings are chosen by a small committee of artists who have exhibited before. Then, a large room is booked in the town hall, where the light is excellent. A few days before the opening, the paintings are hung and labels which give the title and the price are added. Invitations are sent by email, and posters are put up in the shops. On the opening night, the exhibition is opened by the mayor, and a prize is given to the artist whose painting has received the most votes."}
},
{
 id:"ppcpp", tab:"Perfect stretch · B1", name:"B1 stretch · present perfect continuous and past perfect", fr:"present perfect continu et plus-que-parfait", icon:"⏳", kicker:"HAVE BEEN + -ING · HAD + PAST PARTICIPLE",
 rule:"I’ve been waiting for 20 minutes · When I arrived, it had closed",
 intro:"Two B1 tenses that make your stories more precise. The present perfect continuous shows an activity that started in the past and is still going on (I’ve been learning English since January). The past perfect shows the earlier of two past events (When we arrived, the museum had closed).",
 when:[
  ["Present perfect continuous: an activity from the past until now","activité qui dure jusqu’à maintenant","I’ve been waiting for twenty minutes."],
  ["… or with a visible result now","résultat visible","You look tired. Have you been running?"],
  ["How long…? + have been + -ing","depuis combien de temps ?","How long have you been learning English?"],
  ["Past perfect: the earlier of two past events","plus-que-parfait","When I arrived, the shop had closed."],
  ["by the time / already / before + past perfect","avant un moment passé","By the time we got there, everyone had left."]],
 signal:["for","since","How long…?","all day","recently","lately","by the time","already (past)","before","when"],
 signalNote:"State verbs stay simple: I’ve <b>known</b> her for years ✓ — <s>I’ve been knowing</s> ✗.",
 table:{head:["","Present perfect continuous","Past perfect"],rows:[
  ["✚ Positive","I’<b>ve been painting</b>. She’<b>s been painting</b>.","I’<b>d</b> (had) <b>finished</b>."],
  ["− Negative","I <b>haven’t been waiting</b> long.","They <b>hadn’t left</b>."],
  ["? Question","<b>Have</b> you <b>been waiting</b> long?","<b>Had</b> they <b>left</b> when you arrived?"],
  ["Short answers","Yes, I <b>have</b>. / No, she <b>hasn’t</b>.","Yes, they <b>had</b>. / No, they <b>hadn’t</b>."]]},
 spellingTitle:"✍️ Forms and choices",
 spelling:[
  "Present perfect continuous: <b>have / has + been + -ing</b>.",
  "Past perfect: <b>had + past participle</b>, the same for every person.",
  "Present perfect simple = a result or a number: I’ve painted <b>three</b> pictures. Continuous = the activity / how long: I’ve been painting <b>all morning</b>.",
  "If the order is clear, the past simple is enough: I finished my painting and cleaned the brushes."],
 traps:[
  "French trap: <i>J’attends depuis 20 minutes</i> → I’<b>ve been waiting</b> for 20 minutes — not <s>I wait since 20 minutes</s>.",
  "<i>When I arrived, the train left</i> = it left after I arrived. When I arrived, the train <b>had left</b> = it left before ✓.",
  "Don’t overuse the past perfect: <s>Yesterday I had gone to the pool</s> ✗ → Yesterday I <b>went</b> to the pool ✓."],
 exHead:["✚ Positive","− Negative","? Question"],
 examples:[
  ["I’ve been learning English since January.","I haven’t been practising enough.","How long have you been learning English?"],
  ["She’s been swimming all morning.","She hasn’t been training this week.","Has she been swimming?"],
  ["The museum had already closed.","We hadn’t checked the opening times.","Had it closed when you arrived?"]],
 drills:[
  ["A · Present perfect continuous",[
   "c|I ___ for the bus for twenty minutes!|wait|’ve been waiting|was waiting|1|From the past until now → have been + -ing.",
   "c|How long ___ you been painting today?|did|have|are|1|How long + have + been + -ing.",
   "c|You’re wet! ___ you been swimming?|Have|Did|Are|0|A visible result → Have you been…?",
   "c|I’ve ___ her for ten years.|been knowing|known|knew|1|know = state verb → present perfect simple.",
   "f|She ___ (paint) since 2015. (an activity, still now)|has been + -ing.|has been painting|’s been painting"]],
  ["B · Past perfect",[
   "c|By the time we got there, the museum ___.|has already closed|had already closed|already closing|1|The earlier past → had + past participle.",
   "c|When we arrived, the film ___. We missed the start!|started|had started|has started|1|Before we arrived → had started.",
   "c|___ you ever visited Scotland before that trip?|Have|Had|Did|1|Before a past moment → had.",
   "f|I couldn’t open the door because I ___ (lose) my keys.|had + past participle.|had lost|’d lost",
   "t|Had / they / left / when / you / arrived?|Had + subject + past participle."]],
  ["C · Find the correct sentence",[
   "c|Which sentence is correct?|I wait here since ten minutes.|I’ve been waiting here for ten minutes.|I’m waiting here since ten minutes.|1|Until now → have been + -ing + for.",
   "c|Which sentence is correct?|I’ve been painting three pictures.|I’ve painted three pictures.|I’ve been paint three pictures.|1|A number / result → present perfect simple.",
   "c|Which sentence is correct?|When I got to the station, the train has left.|When I got to the station, the train had left.|When I got to the station, the train had leave.|1|The earlier past → had + past participle."]]],
 task:{title:"How long… and what had happened?",task:"Talk about an activity you’ve been doing for a long time (painting, English, a sport). Then tell a short story about arriving somewhere too late, using the past perfect.",
  words:["I’ve been … -ing for / since…","Recently, I’ve been…","How long have you been…?","When I arrived, … had already…","By the time…"],
  steps:["A long activity: I’ve been … since / for…","A recent activity: Recently, I’ve been…","The story: Once, when I arrived at…, … had already…","The result: so I… / In the end, …"],
  checks:["I used have been + -ing with for or since.","I used the past perfect for the earlier action.","I used the past simple for the main events.","I didn’t use -ing with a state verb."],
  a:"I’ve been painting since I was young. Recently, I’ve been painting a lot of beach scenes. I’ve been learning English for a few months. Last year, when I arrived at the museum, it had already closed. I was disappointed, so we went to a café.",
  b:"I’ve been painting seriously for about ten years, and lately I’ve been experimenting with watercolour, which is much harder than I expected. I’ve also been learning English since the beginning of the year, mainly to feel more confident when I travel. Last summer, we drove for two hours to see a famous garden in Normandy, but by the time we arrived, it had already closed for the day because we hadn’t checked the opening times. In the end, we had a picnic by the river, and I sketched the bridge instead."}
}
];

// ===================== GRAMMAR ARCADE DATA =====================
// rush / apostrophe lines: topic|sentence|option|option|(option…)|correctIndex|why
const rushLines = [
 "mod|You ___ wear a seatbelt. It’s the law.|must|might|could|0|A law → must.",
 "mod|It’s a holiday tomorrow, so I ___ work.|mustn’t|don’t have to|can’t|1|Not necessary → don’t have to.",
 "mod|If I ___ rich, I’d buy a house by the sea.|am|were|will be|1|Second conditional → If I were…",
 "mod|If it’s sunny tomorrow, we ___ to the beach.|go|will go|would go|1|First conditional → will + base.",
 "mod|You ___ try the local seafood. It’s delicious!|should|mustn’t|have|0|Advice → should.",
 "mod|___ I open the window for you?|Shall|Must|Have|0|An offer → Shall I…?",
 "noun|I’d like ___ apple, please.|a|an|the|1|Apple starts with a vowel sound → an.",
 "noun|We don’t have ___ bread left.|some|any|many|1|Negative → any.",
 "noun|How ___ people came to the exhibition?|much|many|little|1|People → many.",
 "noun|There’s ___ milk in the fridge, but not much.|a few|a little|many|1|Milk: uncountable → a little.",
 "noun|My luggage ___ very heavy.|are|is|were|1|Luggage is uncountable → is.",
 "noun|I need ___ advice about my easel.|an|some|many|1|Uncountable → some advice.",
 "prep|The shop opens ___ 9 a.m.|at|on|in|0|A clock time → at.",
 "prep|We met ___ a Sunday afternoon.|on|in|at|0|A day → on.",
 "prep|Please reply ___ Friday at the latest.|until|by|for|1|A deadline → by.",
 "prep|I lived in Paris ___ five years.|since|for|during|1|A duration → for.",
 "prep|Turn left ___ the traffic lights.|at|on|in|0|A point → at.",
 "prep|We drove ___ Lille ___ Brittany.|from / to|since / until|at / in|0|A journey → from … to.",
 "comp|My son is ___ than me now!|tall|taller|tallest|1|Two people → taller than.",
 "comp|It was ___ film I’ve ever seen.|the worse|the worst|the baddest|1|bad → the worst.",
 "comp|This hotel is ___ than the other one.|more comfortable|comfortabler|most comfortable|0|A long adjective → more.",
 "comp|Lille isn’t as big ___ Paris.|than|as|that|1|as … as.",
 "comp|I’d rather ___ by train.|travel|to travel|travelling|0|would rather + base verb.",
 "comp|I prefer tea ___ coffee.|than|to|as|1|prefer A to B.",
 "vpat|I’m looking forward to ___ you.|see|seeing|to see|1|look forward to + -ing.",
 "vpat|My friend agreed ___ me the photos.|sending|to send|send|1|agree + to.",
 "vpat|I called the hotel ___ the booking.|for confirm|to confirm|confirming|1|Purpose → to + verb.",
 "vpat|Do you enjoy ___?|to swim|swimming|swim|1|enjoy + -ing.",
 "vpat|I need ___ more paint.|buy|buying|to buy|2|need + to.",
 "vpat|My mother let me ___ her car.|use|to use|using|0|let + person + base verb.",
 "conn|I was hungry, ___ I made a sandwich.|so|because|although|0|A result → so.",
 "conn|We enjoyed the trip ___ it rained every day.|although|because|so|0|A contrast → although.",
 "conn|The flight was cancelled ___ the strike.|because|because of|so|1|+ noun → because of.",
 "conn|___, open the box. Then, read the instructions.|Finally|First|In the end|1|The first step → First.",
 "conn|The room was small. ___, it was very clean.|However|Because|So|0|A contrast, new sentence → However.",
 "pron|Can you help ___?|I|me|my|1|Object → me.",
 "pron|Is there ___ in the garden? I can hear a noise.|anyone|nobody|no one|0|A question → anyone.",
 "pron|This book is ___. My name is inside.|my|mine|me|1|A possessive pronoun.",
 "pron|The photos are ready. I’ll send ___ today.|it|them|they|1|A plural object → them.",
 "adv|She drives very ___.|careful|carefully|care|1|How → adverb.",
 "adv|You speak English very ___!|good|well|nice|1|Adverb → well.",
 "adv|That sounds ___!|greatly|great|greatful|1|After sound → adjective.",
 "adv|___ forget your passport!|Not|Don’t|No|1|A negative instruction → Don’t.",
 "pass|English ___ all over the world.|speaks|is spoken|is speaking|1|Passive present → is spoken.",
 "pass|The concert ___ to next Saturday.|has moved|has been moved|has be moved|1|Present perfect passive.",
 "pass|The man ___ lives next door is a painter.|which|who|where|1|A person → who.",
 "ppcpp|I ___ English since January.|learn|’ve been learning|was learning|1|Until now → have been + -ing.",
 "ppcpp|When we arrived, everyone ___ home.|went|had gone|has gone|1|The earlier past → had gone."
];
const aposLines = [
 "apos|I have three ___.|sister’s|sisters|sisters’|1|A plural, no owner → sisters.",
 "apos|My ___ name is Léa. (one sister)|sisters|sister’s|sisters’|1|One owner → sister’s.",
 "apos|My ___ husbands are both teachers. (two sisters)|sister’s|sisters|sisters’|2|Several owners in -s → sisters’.",
 "apos|The ___ room is upstairs. (more than one child)|childrens’|children’s|childrens|1|An irregular plural + ’s.",
 "apos|___ a beautiful day!|Its|It’s|Its’|1|It is → it’s.",
 "apos|The dog is wagging ___ tail.|it’s|its|its’|1|Possessive → its (no apostrophe).",
 "apos|___ umbrella is this?|Who’s|Whose|Who|1|À qui → whose.",
 "apos|___ at the door?|Whose|Who’s|Whos|1|Who is → who’s.",
 "apos|We visited my ___ new flat. (my mother)|mother’s|mothers|mothers’|0|One owner → mother’s.",
 "apos|All the ___ cars are in the car park. (the visitors)|visitor’s|visitors|visitors’|2|Several owners in -s → visitors’.",
 "apos|I bought two ___ of paint.|tube’s|tubes|tubes’|1|A simple plural → no apostrophe.",
 "apos|___ swim was cancelled.|Todays|Today’s|Todays’|1|A time expression → today’s.",
 "apos|Is this bag ___?|your’s|yours|yours’|1|No apostrophe in possessive pronouns.",
 "apos|The ___ changing rooms are on the left. (women)|womens|women’s|womens’|1|An irregular plural → women’s.",
 "apos|My ___ garden is full of flowers. (my mother and father)|parent’s|parents|parents’|2|Two owners → parents’.",
 "apos|We sell ___ and cakes.|coffee’s|coffees|coffees’|1|A plural → no apostrophe.",
 "apos|The ___ studio is on the top floor. (one artist)|artist’s|artists|artists’|0|One owner → artist’s.",
 "apos|All the ___ paintings were sold. (the students)|student’s|students|students’|2|Several owners → students’.",
 "apos|I need two ___ holiday!|week’s|weeks|weeks’|2|Two weeks → weeks’ (a time expression).",
 "apos|That painting isn’t mine. It’s ___.|her’s|hers|hers’|1|No apostrophe in hers.",
 "apos|___ phone is ringing?|Whose|Who’s|Whos’|0|À qui → whose.",
 "apos|The ___ are coming for dinner. (the Martin family)|Martin’s|Martins|Martins’|1|A family name in the plural → the Martins.",
 "apos|We stayed at the ___ house. (the Martin family)|Martin’s|Martins|Martins’|2|The family owns it → the Martins’.",
 "apos|___ car is new. (James)|James’s|Jame’s|Jameses|0|A name ending in -s → James’s (or James’).",
 "apos|My two ___ are called Max and Leo.|dog’s|dogs|dogs’|1|A simple plural.",
 "apos|The ___ toys are everywhere! (my two dogs)|dog’s|dogs|dogs’|2|Several owners → dogs’."
];
// fix lines: topic|sentence|correction (empty correction = the sentence is right)
const fixLines = [
 "mod|She can speaks three languages.|She can speak three languages.",
 "mod|If it rains, we’ll stay at home.|",
 "mod|If I would have time, I’d travel more.|If I had time, I’d travel more.",
 "mod|You mustn’t to park here.|You mustn’t park here.",
 "mod|You don’t have to print the tickets.|",
 "noun|Can you give me an information?|Can you give me some information?",
 "noun|She’s a nurse in Lille.|",
 "noun|I love the nature.|I love nature.",
 "noun|How many money do you need?|How much money do you need?",
 "noun|The news is good today.|",
 "apos|We sell fresh tomato’s.|We sell fresh tomatoes.",
 "apos|My parents’ house is near Lille.|",
 "apos|The campsite has it’s own pool.|The campsite has its own pool.",
 "apos|Whose coat is this?|",
 "apos|The childrens’ bikes are outside.|The children’s bikes are outside.",
 "apos|My sister’s husband is Spanish.|",
 "apos|Is this easel your’s?|Is this easel yours?",
 "prep|See you on next Friday!|See you next Friday!",
 "prep|The concert is on Monday at 8 p.m.|",
 "prep|We arrived to Lille at midnight.|We arrived in Lille at midnight.",
 "prep|Please send it until Thursday.|Please send it by Thursday.",
 "prep|I usually paint in the morning.|",
 "comp|This route is more faster.|This route is faster.",
 "comp|It’s the best restaurant in town.|",
 "comp|My car is older that yours.|My car is older than yours.",
 "comp|I’d rather to stay at home.|I’d rather stay at home.",
 "vpat|I enjoy to paint outside.|I enjoy painting outside.",
 "vpat|I called to confirm the booking.|",
 "vpat|Thank you for send the photos.|Thank you for sending the photos.",
 "vpat|I went to the shop for buy bread.|I went to the shop to buy bread.",
 "conn|Although it was cold, but we swam.|Although it was cold, we swam.",
 "conn|We stayed in because of the rain.|",
 "pron|I didn’t see nobody.|I didn’t see anybody.",
 "pron|Can you pick it up?|",
 "adv|She speaks English very good.|She speaks English very well.",
 "adv|We stayed in a lovely old cottage.|",
 "pass|The castle built in 1190.|The castle was built in 1190.",
 "pass|The painter who lives here is Anna.|"
];
// sort sets: the learner puts each word into a box
const sortSets = [
 {topic:"noun", title:"Countable or uncountable?", bins:["🍎 Countable","💧 Uncountable"], items:[
  ["form",0,"a form, two forms"],["information",1,"some information — no plural"],["advice",1,"a piece of advice"],["painting",0,"a painting, two paintings"],
  ["luggage",1,"some luggage — no plural"],["suitcase",0,"a suitcase, two suitcases"],["money",1,"some money"],["euro",0,"one euro, ten euros"],
  ["furniture",1,"some furniture"],["chair",0,"a chair, four chairs"],["news",1,"some news — always singular"],["equipment",1,"some equipment"],
  ["brush",0,"a brush, three brushes"],["bread",1,"some bread / a loaf of bread"],["water",1,"some water / a bottle of water"],["work",1,"a lot of work"],["job",0,"a job, two jobs"]]},
 {topic:"vpat", title:"Followed by -ing or by to?", bins:["😊 + -ing","🎯 + to + verb"], items:[
  ["enjoy",0,"I enjoy painting."],["avoid",0,"I avoid driving at night."],["finish",0,"She finished writing."],["mind",0,"Do you mind waiting?"],
  ["suggest",0,"He suggested having a picnic."],["keep",0,"It kept raining."],["practise",0,"I practise speaking."],["look forward to",0,"I look forward to seeing you."],
  ["want",1,"I want to travel."],["need",1,"I need to buy paint."],["decide",1,"We decided to stop."],["plan",1,"I plan to visit Scotland."],
  ["hope",1,"I hope to see you."],["would like",1,"I’d like to book a table."],["learn",1,"She’s learning to drive."],["agree",1,"They agreed to help."]]},
 {topic:"prep", title:"AT, ON or IN?", bins:["AT","ON","IN"], items:[
  ["10:30",0,"at + clock time"],["Monday",1,"on + day"],["May",2,"in + month"],["2026",2,"in + year"],["night",0,"at night"],
  ["21 May",1,"on + date"],["the morning",2,"in the morning"],["Friday evening",1,"on + day + part of day"],["summer",2,"in + season"],
  ["noon",0,"at noon"],["the weekend (UK)",0,"at the weekend (UK) / on the weekend (US)"],["my birthday",1,"on + a special day"],["the 1990s",2,"in + decade"],["Christmas Day",1,"on + a special day"]]},
 {topic:"apos", title:"Who owns it?", bins:["👤 One owner","👥 Several owners","📦 Just a plural"], items:[
  ["the girl’s room",0,"’s → one girl"],["the girls’ room",1,"s’ → several girls"],["the girls are here",2,"no apostrophe → a plural"],
  ["my brother’s car",0,"’s → one brother"],["my brothers’ car",1,"s’ → two or more brothers"],["the children’s toys",1,"children = plural + ’s"],
  ["the teacher’s desk",0,"’s → one teacher"],["the teachers’ room",1,"s’ → several teachers"],["three teachers",2,"a simple plural"],
  ["the women’s team",1,"women = plural + ’s"],["my friend’s house",0,"’s → one friend"],["two friends",2,"a simple plural"],["my parents’ car",1,"s’ → two parents"]]},
 {topic:"pass", title:"who, which or where?", bins:["who","which","where"], items:[
  ["the painter … lives here",0,"A person → who."],["the bike … I bought",1,"A thing → which."],["the campsite … we stayed",2,"A place → where."],
  ["my neighbour … has a dog",0,"A person → who."],["the email … arrived",1,"A thing → which."],["the town … I grew up",2,"A place → where."],
  ["the woman … called",0,"A person → who."],["the painting … won",1,"A thing → which."],["the café … we met",2,"A place → where."]]},
 {topic:"comp", title:"-er / -est, more / most or irregular?", bins:["-er / -est","more / most","Irregular"], items:[
  ["cheap",0,"cheaper, the cheapest"],["beautiful",1,"more beautiful, the most beautiful"],["good",2,"better, the best"],["big",0,"bigger, the biggest"],
  ["expensive",1,"more expensive, the most expensive"],["bad",2,"worse, the worst"],["easy",0,"easier, the easiest"],["comfortable",1,"more comfortable"],
  ["far",2,"further, the furthest"],["nice",0,"nicer, the nicest"],["relaxing",1,"more relaxing"],["busy",0,"busier, the busiest"],["interesting",1,"more interesting"]]},
 {topic:"conn", title:"Reason, result or contrast?", bins:["❓ Reason","➡️ Result","↔️ Contrast"], items:[
  ["because",0,"gives a reason"],["because of",0,"reason + noun"],["so",1,"gives a result"],["as a result",1,"gives a result"],["that’s why",1,"gives a result"],
  ["but",2,"shows a contrast"],["although",2,"shows a contrast"],["however",2,"shows a contrast"],["whereas",2,"shows a contrast"]]},
 {topic:"mod", title:"must, mustn’t or don’t have to?", bins:["✅ You must","⛔ You mustn’t","🤷 You don’t have to"], items:[
  ["Show your ticket on the train.",0,"Obligatory → must."],["Smoke in the hospital.",1,"Forbidden → mustn’t."],["Print the tickets (your phone is fine).",2,"Not necessary → don’t have to."],
  ["Wear a seatbelt.",0,"The law → must."],["Use your phone while driving.",1,"Forbidden → mustn’t."],["Bring towels (the hotel has them).",2,"Not necessary."],
  ["Pay before you leave.",0,"Obligatory → must."],["Feed the animals at the zoo.",1,"Forbidden → mustn’t."],["Book a table on Monday (it’s quiet).",2,"Not necessary."]]},
 {topic:"adv", title:"Adjective or adverb?", bins:["🏷️ Adjective","⚙️ Adverb"], items:[
  ["quick",0,"quick → quickly"],["carefully",1,"how you do it"],["good",0,"good → well"],["well",1,"the adverb of good"],["easily",1,"how you do it"],
  ["beautiful",0,"describes a noun"],["slowly",1,"how you do it"],["happy",0,"describes a noun"],["clearly",1,"how you do it"],["friendly",0,"-ly but an adjective! a friendly person"]]}
];
// forge lines: topic|prompt|accepted / accepted|why
const forgeLines = [
 "comp|cheap → comparative|cheaper|One syllable → + er.",
 "comp|big → comparative|bigger|Double the g.",
 "comp|happy → comparative|happier|y → ier.",
 "comp|expensive → comparative|more expensive|A long adjective → more.",
 "comp|good → superlative|best / the best|Irregular: good, better, best.",
 "comp|bad → comparative|worse|Irregular: bad, worse, worst.",
 "comp|hot → superlative|hottest / the hottest|Double the t.",
 "comp|beautiful → superlative|most beautiful / the most beautiful|A long adjective → most.",
 "apos|child → plural|children|Irregular plural.",
 "apos|family → plural|families|Consonant + y → ies.",
 "apos|knife → plural|knives|-fe → ves.",
 "apos|woman → plural|women|Irregular plural.",
 "apos|box → plural|boxes|-x → + es.",
 "apos|person → plural|people|Irregular plural.",
 "apos|tooth → plural|teeth|Irregular plural.",
 "apos|the car of my brother → my ___ car|brother’s|One owner → ’s.",
 "apos|the room of the girls → the ___ room|girls’|Several owners in -s → s’.",
 "apos|the toys of the children → the ___ toys|children’s|An irregular plural → ’s.",
 "apos|This is my bag. → This bag is ___.|mine|A possessive pronoun.",
 "adv|careful → adverb|carefully|+ ly.",
 "adv|easy → adverb|easily|y → ily.",
 "adv|good → adverb|well|Irregular.",
 "adv|gentle → adverb|gently|-le → ly.",
 "vpat|enjoy + swim → I enjoy ___.|swimming|enjoy + -ing (double the m).",
 "vpat|want + travel → I want ___.|to travel|want + to.",
 "vpat|Thank you for + help → Thank you for ___.|helping|A preposition + -ing.",
 "mod|must (past) → Yesterday I ___ leave early.|had to|Past of must → had to.",
 "prep|1st → the ___|first|An irregular ordinal.",
 "prep|22nd → the ___|twenty-second|twenty + second.",
 "prep|9:30 → half past ___|nine|half past + the hour.",
 "pron|I → object pronoun|me|I → me.",
 "pron|they → possessive pronoun|theirs|They → their → theirs.",
 "pass|They clean the pool. → The pool ___.|is cleaned|Present passive: is + past participle.",
 "pass|Someone stole it. → It ___.|was stolen|Past passive: was + past participle."
];
const diceStructures = [
 ["🧭","First conditional","If + present, will + base verb"],
 ["💭","Second conditional","If + past, would + base verb"],
 ["📏","Comparative","-er than / more … than"],
 ["🏆","Superlative","the -est / the most"],
 ["❤️","Preference","I prefer … to … / I’d rather … than …"],
 ["🔀","Verb + -ing or to","enjoy + -ing / want + to"],
 ["🎯","Purpose","… to + verb (= pour)"],
 ["🔑","Possessive ’s / s’","my daughter’s… / my parents’…"]
];
const diceGrammarTopics = [["🎨","painting"],["🏖️","holidays"],["👨‍👩‍👧","family"],["🏡","home and town"],["🍽️","food"],["🚐","campervan trips"]];
const diceGrammarModels = [
 ["If the weather is nice on Sunday, I’ll paint in the garden.","If we have time next summer, we’ll visit Scotland.","If my daughter wins her race, we’ll celebrate at a restaurant.","If the new café opens next week, I’ll try it.","If we eat out tonight, we’ll try the new Asian restaurant.","If the campsite is full, we’ll look for another one nearby."],
 ["If I had a bigger studio, I’d paint larger canvases.","If I could go anywhere, I’d visit New Zealand.","If my son lived nearer, I’d see him every weekend.","If I had a bigger garden, I’d grow my own vegetables.","If I were a better cook, I’d invite friends more often.","If we had a bigger campervan, we’d travel with the whole family."],
 ["Watercolour is harder than acrylic.","Brittany is cooler than the south of France.","My daughter is more patient than me!","Lille is busier than my village.","Asian food is spicier than French food.","A campervan is more flexible than a hotel."],
 ["Landscapes are the easiest subject for me.","That was the best holiday of my life.","My son is the tallest person in our family.","Saturday is the busiest day in town.","This is the most delicious dessert I’ve ever eaten.","The hardest part of campervan life is finding a pitch."],
 ["I prefer painting outdoors to painting inside.","I’d rather go to the coast than to the mountains.","I’d rather spend Sunday with my family than go out.","I prefer living in a small town to living in a big city.","I prefer fish to meat.","I’d rather sleep in a campervan than in a tent."],
 ["I enjoy painting the sea, and I’d like to try portraits.","We’re planning to visit Italy, but we want to avoid August.","My daughter loves swimming and hopes to join a club.","I don’t mind living in a flat, but I’d love to have a garden.","I’d like to learn to cook Thai food.","We decided to buy a campervan because we enjoy travelling slowly."],
 ["I bought a small easel to paint outdoors.","We went to Brittany to see the coast.","I call my son every Sunday to hear his news.","I walk into town to buy fresh bread.","We booked a table to celebrate my daughter’s birthday.","We stopped at a campsite to charge the batteries."],
 ["My daughter’s favourite painting is the one of the lighthouse.","We stayed in my parents’ holiday house.","My children’s school is near our house.","Our neighbours’ garden is full of roses.","My mother’s apple tart is the best!","Our friends’ campervan is bigger than ours."]
];

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
const html = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const normalize = value => value.trim().toLowerCase().replace(/[’‘]/g, "'").replace(/[.!?]+$/, '').replace(/\s+/g, ' ');
const KEY = 'speakeasy-frankie-cloe-masterclass-v1';
let saved = {};
try { saved = JSON.parse(localStorage.getItem(KEY)) || {}; } catch {}
const state = {scores:{}, drafts:{}, ...saved};
const bank = new Map();

function save() {
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch {}
}
function listen(text, label = 'Listen') {
  return `<button class="listen" type="button" data-say="${html(text)}">▶ ${label}</button>`;
}
function choice(line) {
  const [prompt, one, two, three, correct, hint] = line.split('|');
  const options = [one, two, three];
  return {type:'choice', prompt, options, correct:Number(correct), answer:options[Number(correct)], hint};
}
function fill(line, hint) {
  const [prompt, ...accepted] = line.split('|');
  return {type:'fill', prompt, accepted, answer:accepted.join(' / '), hint};
}
function tiles(line, hint) {
  const tokens = line.split(' / ');
  return {type:'tiles', prompt:'Build the full sentence or question. Click a chosen tile to move it back.', tokens, answer:tokens.join(' '), hint};
}
function shuffled(tokens) {
  const values = tokens.map((word, id) => ({word, id}));
  for (let i = values.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [values[i], values[j]] = [values[j], values[i]];
  }
  if (values.every((item, index) => item.word === tokens[index])) {
    const other = values.findIndex(item => item.word !== values[0].word);
    if (other > 0) [values[0], values[other]] = [values[other], values[0]];
  }
  return values;
}
function quizMarkup(key, question, mock = false) {
  bank.set(key, question);
  let controls = '';
  if (question.type === 'choice') {
    if (!question.order) question.order = shuffled(question.options).map(item => item.id);
    controls = `<div class="options" role="group" aria-label="Select one answer">${question.order.map(i => `<button type="button" data-choice="${i}" aria-pressed="false">${html(question.options[i])}</button>`).join('')}</div>`;
  } else if (question.type === 'fill') {
    controls = `<form><input aria-label="Your answer" type="text" autocomplete="off" autocapitalize="off" spellcheck="false"><button type="submit">Check</button></form>`;
  } else {
    controls = '<div class="tiles" data-built role="group" aria-label="Your sentence"></div><div class="tiles" data-tiles role="group" aria-label="Available words"></div>';
  }
  return `<article class="exercise" data-key="${key}" ${mock ? 'data-mock' : ''}><p><b>${rich(question.prompt)}</b></p>${controls}
    ${mock ? '' : '<div class="actions"><button type="button" data-hint>Hint</button><button type="button" data-answer>Show answer</button></div>'}
    <p class="status ${state.scores[key] ? 'good' : ''}" role="status">${!mock && state.scores[key] ? '✓ Previously answered correctly.' : ''}</p><p class="assist" hidden></p></article>`;
}
function setFeedback(card, correct, message) {
  const result = $('.status', card);
  result.textContent = message;
  result.className = 'status ' + (correct ? 'good' : 'bad');
  state.scores[card.dataset.key] = correct;
  save();
  progress();
}
// Accept contracted and full forms: don't = do not, she's = she is / she has, etc.
function variants(value) {
  let text = normalize(value).replace(/[,;:"“”]/g, ' ');
  text = text.replace(/\bcan't\b/g, 'cannot').replace(/\bcan not\b/g, 'cannot').replace(/\bwon't\b/g, 'will not')
    .replace(/n't\b/g, ' not').replace(/'m\b/g, ' am').replace(/'re\b/g, ' are').replace(/'ve\b/g, ' have').replace(/'ll\b/g, ' will').replace(/'d\b/g, ' would')
    .replace(/\s+/g, ' ').trim();
  return [text, text.replace(/'s\b/g, ' is'), text.replace(/'s\b/g, ' has')];
}
function accepts(question, value) {
  if (!value.trim()) return false;
  const typed = variants(value);
  return question.accepted.some(answer => variants(answer).some(form => typed.includes(form)));
}
function gradeFill(card) {
  const question = bank.get(card.dataset.key);
  const correct = accepts(question, $('input', card).value);
  setFeedback(card, correct, correct ? '✓ Correct. Say the full sentence aloud.' : '✗ Not yet. Check the form and try again — use Hint if you need help.');
}
function drawTiles(card, focusId) {
  const built = card.built;
  const tileButton = ({word, id}) => `<button type="button" data-tile="${id}">${html(word)}</button>`;
  $('[data-built]', card).innerHTML = built.map(tileButton).join('');
  $('[data-tiles]', card).innerHTML = card.scrambled.filter(item => !built.includes(item)).map(tileButton).join('');
  if (focusId !== undefined) $(`[data-tile="${focusId}"]`, card).focus();
}
function setupTiles(root) {
  $$('[data-tiles]', root).forEach(container => {
    const card = container.closest('.exercise');
    card.scrambled = shuffled(bank.get(card.dataset.key).tokens);
    card.built = [];
    drawTiles(card);
  });
}
function renderVocabulary() {
  $('#words').innerHTML = vocabulary.map(([title, words]) => `<details class="topic"><summary>${html(title)}</summary>${words.map(([word, french, meaning, example]) =>
    `<div class="term"><b>${html(word)}</b> <span class="fr" lang="fr">· ${html(french)}</span> ${listen(word + '. ' + example)}<br>${html(meaning)} <em>${html(example)}</em></div>`).join('')}</details>`).join('');
  $('#vocab-quiz').innerHTML = vocabularyQuestions.map((line, i) => quizMarkup('vocab-' + i, choice(line))).join('');
}
function passageMarkup(passage, mock) {
  if (!passage.audio) return `<p class="passage">${html(passage.text)}</p>`;
  return listen(passage.text, 'Play recording') + (mock ? '' : `<details class="reference"><summary>Transcript</summary><p>${html(passage.text)}</p></details>`);
}
function renderComprehension() {
  $('#comprehension-items').innerHTML = passages.map((passage, i) => `<details class="topic"><summary>${html(passage.title)}</summary>${passageMarkup(passage, false)}
    <div class="quiz-grid">${passage.q.map((line, j) => quizMarkup('comp-' + i + '-' + j, choice(line))).join('')}</div></details>`).join('');
}
function models(task, audio = false) {
  return `<details class="reference"><summary>Compare the A2+ and B1 models</summary><div class="model-grid">${[['A2+ · clear and direct',task.a],['B1 · developed and connected',task.b]].map(([level, text]) =>
    `<article class="model"><b>${level}</b><pre>${html(text)}</pre>${audio ? listen(text, 'Listen to model') : ''}</article>`).join('')}</div></details>`;
}
function draft(key, label) {
  return `<label for="draft-${key}">${label}</label><textarea rows="6" id="draft-${key}" data-draft="${key}">${html(state.drafts[key] || '')}</textarea>`;
}
function coachingSteps(task) {
  return `<h3>Build it step by step</h3><ol>${task.steps.map(item => `<li>${html(item)}</li>`).join('')}</ol>`;
}
function setOptions(select, tasks) {
  select.innerHTML = tasks.map((task, i) => `<option value="${i}">${html(task.title)}</option>`).join('');
}
function oralLadder(index, task) {
  return `<details class="reference"><summary>Rehearse one answer at a time</summary>
    <ol class="ladder">${task.steps.map((step, i) => `<li><p>${html(step)}</p><label for="oral-step-${index}-${i}">Your key words</label>
    <input id="oral-step-${index}-${i}" type="text" data-draft="oralstep-${index}-${i}" value="${html(state.drafts[`oralstep-${index}-${i}`] || '')}"></li>`).join('')}</ol>
    <p>Say each piece once. Then put them together and answer a follow-up without reading your notes.</p></details>`;
}
function renderOral() {
  const index = Number($('#oral-select').value);
  const task = oral[index];
  $('#oral-task').innerHTML = `<div class="task-grid"><div class="prompt"><h3>Situation</h3><p>${html(task.task)}</p>${listen(task.task,'Listen to the task')}${coachingSteps(task)}</div>
    <div class="prompt"><h3>Respond to a follow-up</h3><ol>${task.follow.map(line => `<li>${html(line)} ${listen(line)}</li>`).join('')}</ol><p><b>Switch roles and ask</b> · ${html(task.back)}</p>
    <p><b>If you need a moment</b> · “Let me think for a second.” <b>If you need help</b> · “Could you say that again, please?”</p></div></div>
    ${oralLadder(index, task)}${models(task, true)}${draft('oral-' + index, 'My key words and one sentence to improve')}`;
}
function renderWriting() {
  const index = Number($('#write-select').value);
  const task = writing[index];
  $('#write-task').innerHTML = `<div class="task-grid"><div class="prompt"><h3>Your task</h3><p>${html(task.task)}</p>${coachingSteps(task)}<p><b>${html(task.tip)}</b></p></div>
    <div class="checklist"><h3>Check your message</h3>${task.checks.map(line => `<label><input type="checkbox"> ${html(line)}</label>`).join('')}<p>Read your last sentence aloud. Can the reader tell exactly what to do next?</p></div></div>
    ${draft('write-' + index,'My draft')}<p class="status" data-word-count></p>${models(task)}`;
  wordCount($('[data-draft]', $('#write-task')));
}
function wordCount(input) {
  const output = $('[data-word-count]', input.parentElement);
  if (output) output.textContent = (input.value.trim().match(/\S+/g)?.length || 0) + ' words';
}
function progress() {
  const questions = [...bank.keys()].filter(key => !key.startsWith('mock-'));
  const done = questions.filter(key => state.scores[key]).length;
  $('#score').textContent = `${done} of ${questions.length} guided questions answered correctly.`;
  const bar = $('#completion-bar');
  if (bar) bar.style.width = `${questions.length ? Math.round(done / questions.length * 100) : 0}%`;
  updateCounts();
}

// ===================== VERB LAB + QUESTION LAB RENDERING =====================
// Trusted lesson text may contain <b>, <i>, <s> and <em>; everything typed by the learner is escaped.
const rich = value => html(value).replace(/&lt;(\/?)(b|i|s|em)&gt;/g, '<$1$2>');
const plain = value => String(value).replace(/<[^>]+>/g, '');

function parseDrill(line) {
  const [type, ...rest] = line.split('|');
  if (type === 'c') return choice(rest.join('|'));
  if (type === 't') return tiles(rest[0], rest[1]);
  const [prompt, hint, ...accepted] = rest;
  return {type:'fill', prompt, accepted, answer:accepted.join(' / '), hint};
}
function drillGroups(prefix, groups) {
  return groups.map(([label, lines], g) => `<div class="drill-group"><h5><span class="drill-step">${html(label.split(' · ')[0])}</span> ${html(label.split(' · ').slice(1).join(' · '))}<small>${lines.length} questions</small></h5>
    <div class="quiz-grid">${lines.map((line, n) => quizMarkup(`${prefix}-${g}-${n}`, parseDrill(line))).join('')}</div></div>`).join('');
}
function produceMarkup(key, task) {
  const scene = task.scene ? `<div class="scene">${task.scene.map(([icon, text]) => `<span><b aria-hidden="true">${icon}</b>${html(text)}</span>`).join('')}</div>` : '';
  return `<div class="produce"><div class="produce-head"><span class="produce-badge">YOUR TURN · SPEAK IT, THEN WRITE IT</span><h4>${html(task.title)}</h4></div>
    <div class="task-grid"><div class="prompt"><h3>Your task</h3><p>${html(task.task)}</p>${scene}${listen(task.task, 'Listen to the task')}
      <h3>Build it step by step</h3><ol>${task.steps.map(step => `<li>${html(step)}</li>`).join('')}</ol>
      <p class="useful"><b>Useful words</b> ${task.words.map(word => `<span class="chip">${html(word)}</span>`).join('')}</p></div>
    <div class="checklist"><h3>Check your answer</h3>${task.checks.map(line => `<label><input type="checkbox"> ${html(line)}</label>`).join('')}
      <p>Say your answer aloud first. Then write it, check the list and compare with the two models below.</p></div></div>
    <div class="draft-box">${draft(key, 'My answer')}<p class="status" data-word-count></p></div>
    ${models(task, true)}</div>`;
}
function tensePanel(t, index) {
  const prefix = 'v' + t.id;
  const table = `<div class="table-wrap"><table class="form-table"><thead><tr>${t.table.head.map(cell => `<th>${rich(cell)}</th>`).join('')}</tr></thead>
    <tbody>${t.table.rows.map(row => `<tr>${row.map((cell, i) => i ? `<td>${rich(cell)}</td>` : `<th scope="row">${rich(cell)}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  const examples = `<div class="table-wrap"><table class="example-table"><thead><tr><th>✚ Positive</th><th>− Negative</th><th>? Question</th><th><span class="sr">Listen</span></th></tr></thead>
    <tbody>${t.examples.map(row => `<tr>${row.map(cell => `<td>${rich(cell)}</td>`).join('')}<td>${listen(row.map(plain).join(' '), 'Listen')}</td></tr>`).join('')}</tbody></table></div>`;
  const total = t.drills.reduce((sum, [, lines]) => sum + lines.length, 0);
  return `<div class="tense-panel" id="panel-${t.id}" role="tabpanel" aria-labelledby="tab-${t.id}" ${index ? 'hidden' : ''}>
    <div class="tense-head"><span class="tense-icon" aria-hidden="true">${t.icon}</span><div><p class="section-kicker">${html(t.kicker)}</p>
      <h3>${html(t.name)} <span class="fr" lang="fr">· ${html(t.fr)}</span></h3><p>${html(t.intro)}</p></div></div>
    <div class="lesson-step"><span class="step-no">1</span><h4>When do I use it?</h4></div>
    <div class="rule-cards"><div class="rule-card"><ul class="use-list">${t.when.map(([use, fr, example]) => `<li><b>${rich(use)}</b> <span class="fr" lang="fr">· ${html(fr)}</span><em>${rich(example)}</em></li>`).join('')}</ul></div>
      <div class="rule-card rule-signal"><h5>🔎 Signal words · <span class="fr" lang="fr">mots-clés</span></h5><div class="chips">${t.signal.map(word => `<span class="chip">${html(word)}</span>`).join('')}</div><p>${rich(t.signalNote)}</p></div></div>
    <div class="lesson-step"><span class="step-no">2</span><h4>How do I build it? · + / − / ? / short answers</h4></div>${table}
    <div class="rule-cards"><div class="rule-card"><h5>✍️ Spelling, sound and patterns</h5><ul>${t.spelling.map(item => `<li>${rich(item)}</li>`).join('')}</ul></div>
      <div class="rule-card rule-warn"><h5>⚠️ Watch out · exceptions and French traps</h5><ul>${t.traps.map(item => `<li>${rich(item)}</li>`).join('')}</ul></div></div>
    <div class="lesson-step"><span class="step-no">3</span><h4>Examples in every form · listen and repeat</h4></div>${examples}
    <div class="lesson-step"><span class="step-no">4</span><h4>Practise step by step · ${total} questions</h4></div>
    <p class="step-tip">Work from A to the end. After each correct answer, say the full sentence aloud.</p>
    ${drillGroups(prefix, t.drills)}
    <div class="lesson-step"><span class="step-no">5</span><h4>Use it · describe something in this tense</h4></div>
    ${produceMarkup('verb-' + t.id, t.task)}
    <button type="button" data-reset="${prefix}">↺ Reset the ${html(t.tab.toLowerCase())} questions</button></div>`;
}
function irregularPanel() {
  return `<div class="tense-panel" id="panel-irr" role="tabpanel" aria-labelledby="tab-irr" hidden>
    <div class="tense-head"><span class="tense-icon" aria-hidden="true">📚</span><div><p class="section-kicker">PAST SIMPLE · PAST PARTICIPLE · LEARN BY PATTERN</p>
      <h3>Irregular verbs <span class="fr" lang="fr">· les verbes irréguliers</span></h3>
      <p>You need column 2 for the past simple (I <b>went</b>) and column 3 for the present perfect (I have <b>gone</b>). Learn them in groups: verbs with the same pattern are easier to remember.</p></div></div>
    <div class="trainer" id="irr-trainer"></div>
    <label class="search-label" for="irr-search">🔍 Find a verb (English or French)</label><input id="irr-search" type="search" placeholder="e.g. went, nager, buy…" autocomplete="off">
    ${irregularGroups.map(([title, note, verbs]) => `<div class="irr-group"><h5>${html(title)} <small>${html(note)}</small></h5><div class="table-wrap"><table class="form-table irr-table">
      <thead><tr><th>Base verb</th><th>Past simple</th><th>Past participle</th><th class="fr-col">Français</th><th><span class="sr">Listen</span></th></tr></thead>
      <tbody>${verbs.map(([base, past, participle, fr]) => `<tr data-verb="${html([base, past, participle, fr].join(' ').toLowerCase())}"><th scope="row">${html(base)}</th><td>${html(past)}</td><td>${html(participle)}</td><td class="fr-col"><span class="fr" lang="fr">${html(fr)}</span></td>
      <td>${listen([base, past, participle].map(form => form.replace(/\(.*?\)/g, '')).join(', '), 'Listen')}</td></tr>`).join('')}</tbody></table></div></div>`).join('')}
    <p class="irr-empty" hidden>No verb found. Try another spelling.</p></div>`;
}
function renderVerbLab() {
  const tabs = tenses.flatMap((t, i) => {
    const tab = `<button type="button" role="tab" id="tab-${t.id}" data-tense="${t.id}" aria-controls="panel-${t.id}" aria-selected="${i === 0}"><span aria-hidden="true">${t.icon}</span> ${html(t.tab)} <span class="tab-count" data-count="v${t.id}"></span></button>`;
    return t.id === 'past' ? [tab, '<button type="button" role="tab" id="tab-irr" data-tense="irr" aria-controls="panel-irr" aria-selected="false"><span aria-hidden="true">📚</span> Irregular verbs</button>'] : [tab];
  });
  const map = `<details class="reference tense-map"><summary>The big picture · all the tenses on one page</summary><div class="table-wrap"><table class="form-table">
    <thead><tr><th>Tense</th><th>Form</th><th>Main use</th><th>Signal words</th></tr></thead><tbody>
    <tr><th scope="row">Present simple</th><td>I paint · she paint<b>s</b></td><td>habits, facts, likes</td><td>usually, every…, never</td></tr>
    <tr><th scope="row">Present continuous</th><td>am / is / are + -ing</td><td>now, temporary, photos, arrangements</td><td>now, at the moment, today</td></tr>
    <tr><th scope="row">Past simple</th><td>-ed / irregular · did</td><td>finished action, finished time</td><td>yesterday, last…, … ago, in 2019</td></tr>
    <tr><th scope="row">Past continuous</th><td>was / were + -ing</td><td>in progress in the past, background</td><td>while, when, at 8 p.m. yesterday</td></tr>
    <tr><th scope="row">Present perfect</th><td>have / has + participle</td><td>experience, news, until now</td><td>ever, never, just, already, yet, for, since</td></tr>
    <tr><th scope="row">Future</th><td>will · going to · am / is / are + -ing</td><td>decisions, plans, arrangements</td><td>tomorrow, next…, I think…</td></tr></tbody></table></div>
    <p>Not sure which tense to use? Ask: <b>Is it finished?</b> <b>Is there a time?</b> <b>Is it a habit or happening now?</b></p></details>`;
  $('#verb-lab').innerHTML = `${map}<div class="tense-tabs" role="tablist" aria-label="Choose a tense">${tabs.join('')}</div>
    ${tenses.map((t, i) => tensePanel(t, i)).join('')}${irregularPanel()}`;
  setupTiles($('#verb-lab'));
  $$('#verb-lab [data-draft]').forEach(wordCount);
  renderTrainer();
  if (state.tense) showTense(state.tense, false);
}
function showTense(id, scroll = true) {
  if (!$(`#panel-${id}`)) return;
  $$('[data-tense]').forEach(tab => tab.setAttribute('aria-selected', String(tab.dataset.tense === id)));
  $$('#verb-lab .tense-panel').forEach(panel => { panel.hidden = panel.id !== 'panel-' + id; });
  state.tense = id;
  save();
  if (scroll) $('.tense-tabs').scrollIntoView?.({block:'start', behavior:'smooth'});
}
function updateCounts() {
  $$('[data-count]').forEach(badge => {
    const keys = [...bank.keys()].filter(key => key.startsWith(badge.dataset.count + '-'));
    const done = keys.filter(key => state.scores[key]).length;
    badge.textContent = `${done}/${keys.length}`;
    badge.classList.toggle('complete', keys.length > 0 && done === keys.length);
  });
}

// ----- Irregular verb trainer -----
const allIrregulars = irregularGroups.flatMap(([, , verbs]) => verbs);
let trainer = null;
function newTrainerRound() {
  const pool = [...allIrregulars];
  for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
  trainer = {items:pool.slice(0, 10), index:0, score:0, checked:false, mistakes:[]};
}
const formsOf = value => value.replace(/\(.*?\)/g, ' ').split('/').map(form => normalize(form.replace(/:.*$/, ''))).filter(Boolean)
  .concat((value.match(/US: (\w+)/) || []).slice(1));
function renderTrainer() {
  const box = $('#irr-trainer');
  if (!trainer) {
    box.innerHTML = `<div class="trainer-intro"><div><h5>🏋️ Irregular verb trainer</h5><p>10 random verbs. Write the past simple and the past participle. Your best score is saved.</p></div>
      <div><span class="best">Best: ${state.trainerBest ?? '–'}/10</span><button class="primary" type="button" data-trainer="start">Start a round</button></div></div>`;
    return;
  }
  if (trainer.index >= trainer.items.length) {
    state.trainerBest = Math.max(state.trainerBest || 0, trainer.score);
    save();
    box.innerHTML = `<div class="trainer-end"><h5>Round complete · ${trainer.score}/10 ${trainer.score >= 8 ? '🎉' : trainer.score >= 5 ? '👍' : '💪'}</h5>
      ${trainer.mistakes.length ? `<p>Practise these again:</p><ul>${trainer.mistakes.map(([base, past, participle]) => `<li><b>${html(base)}</b> → ${html(past)} → ${html(participle)} ${listen(`${base}, ${past}, ${participle}`.replace(/\(.*?\)/g, ''), 'Listen')}</li>`).join('')}</ul>` : '<p>Perfect round — no mistakes!</p>'}
      <button class="primary" type="button" data-trainer="start">New round</button> <button type="button" data-trainer="close">Close</button></div>`;
    return;
  }
  const [base, , , fr] = trainer.items[trainer.index];
  box.innerHTML = `<div class="trainer-card"><div class="trainer-top"><span>Verb ${trainer.index + 1} of 10</span><span>Score ${trainer.score}</span></div>
    <p class="trainer-verb">${html(base)} <span class="fr" lang="fr">· ${html(fr)}</span></p>
    <form class="trainer-form" data-trainer-form><label>Past simple <input type="text" name="past" autocomplete="off" autocapitalize="off"></label>
    <label>Past participle <input type="text" name="participle" autocomplete="off" autocapitalize="off"></label><button type="submit" class="primary">Check</button></form>
    <p class="status" role="status"></p></div>`;
  $('input', box).focus();
}
function checkTrainer(form) {
  const box = $('#irr-trainer');
  const [base, past, participle] = trainer.items[trainer.index];
  if (trainer.checked) { trainer.index++; trainer.checked = false; renderTrainer(); return; }
  const okPast = formsOf(past).includes(normalize(form.past.value));
  const okPart = formsOf(participle).includes(normalize(form.participle.value));
  const correct = okPast && okPart;
  if (correct) trainer.score++; else trainer.mistakes.push(trainer.items[trainer.index]);
  trainer.checked = true;
  const status = $('.status', box);
  status.className = 'status ' + (correct ? 'good' : 'bad');
  status.innerHTML = (correct ? '✓ Correct! ' : '✗ Not quite. ') + `<b>${html(base)} → ${html(past)} → ${html(participle)}</b>. Press Enter or Next.`;
  $('button[type=submit]', form).textContent = 'Next →';
  $('button[type=submit]', form).focus();
  hear(`${base}, ${past}, ${participle}`.replace(/\(.*?\)/g, ''));
}

// ----- Question lab -----
function renderQuestionLab() {
  $('#question-lab').innerHTML = `
    <div class="lesson-step"><span class="step-no">1</span><h4>Which auxiliary do I use? · the auxiliary map</h4></div>
    <p class="step-tip">The auxiliary is the little “helper” verb that comes <b>before the subject</b> in a question. Find the tense → you find the auxiliary.</p>
    <div class="table-wrap"><table class="form-table aux-table"><thead><tr><th>Tense</th><th>Auxiliary</th><th>Questions</th><th>Short answers</th></tr></thead>
    <tbody>${auxMap.map(([tense, aux, example, short]) => `<tr><th scope="row">${html(tense)}</th><td><span class="aux-pill">${html(aux)}</span></td><td>${rich(example)}</td><td>${html(short)}</td></tr>`).join('')}</tbody></table></div>
    <div class="lesson-step"><span class="step-no">2</span><h4>Six rules for perfect questions</h4></div>
    <div class="rule-grid">${questionRules.map(([title, text], i) => `<div class="rule-card"><h5><span class="rule-no">${i + 1}</span> ${html(title)}</h5><p>${rich(text)}</p></div>`).join('')}</div>
    <div class="qasi" aria-label="Question order"><span><small>Question word</small>Where</span><span class="hl"><small>Auxiliary</small>did</span><span><small>Subject</small>you</span><span><small>Verb</small>go</span><span><small>The rest</small>last summer?</span>${listen('Where did you go last summer?', 'Listen')}</div>
    <details class="reference"><summary>Question words · <span class="fr" lang="fr">les mots interrogatifs</span></summary><div class="table-wrap"><table class="form-table">
      <thead><tr><th>English</th><th class="fr-col">Français</th><th>Example</th></tr></thead><tbody>${questionWords.map(([word, fr, example]) => `<tr><th scope="row">${html(word)}</th><td class="fr-col"><span class="fr" lang="fr">${html(fr)}</span></td><td>${html(example)} ${listen(example, 'Listen')}</td></tr>`).join('')}</tbody></table></div></details>
    <div class="lesson-step"><span class="step-no">3</span><h4>Practise step by step · ${questionDrills.reduce((sum, [, lines]) => sum + lines.length, 0)} questions <span class="tab-count" data-count="q"></span></h4></div>
    ${drillGroups('q', questionDrills)}
    <div class="lesson-step"><span class="step-no">4</span><h4>Use it · prepare your own questions</h4></div>
    ${produceMarkup('verb-questions', questionTask)}
    <button type="button" data-reset="q">↺ Reset the question practice</button>`;
  setupTiles($('#question-lab'));
  $$('#question-lab [data-draft]').forEach(wordCount);
}

// ----- Question Quest game -----
const gameModes = {
  rush:{icon:'⚡', name:'Auxiliary rush', text:'Choose the missing auxiliary as fast as you can.'},
  match:{icon:'🎯', name:'Answer → question', text:'Read the answer. Which question was asked?'},
  fix:{icon:'🕵️', name:'Right or wrong?', text:'Is the question correct? Spot the mistakes!'},
  dice:{icon:'🎲', name:'Question dice', text:'Roll a topic and a tense, then ask the question aloud.'}
};
let game = null;
let gameTimer;
const shuffle = list => { const copy = [...list]; for (let i = copy.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [copy[i], copy[j]] = [copy[j], copy[i]]; } return copy; };
function gameHome() {
  clearInterval(gameTimer);
  game = null;
  const best = state.gameBest || {};
  $('#game').innerHTML = `<div class="game-home"><div class="game-title"><span aria-hidden="true">🏆</span><div><h4>Question Quest</h4><p>Choose a game. Each correct answer = 10 points. Three in a row = streak bonus! 🔥</p></div></div>
    <div class="game-modes">${Object.entries(gameModes).map(([id, mode]) => `<button type="button" class="game-mode" data-game-start="${id}"><span class="gm-icon" aria-hidden="true">${mode.icon}</span><b>${mode.name}</b><small>${mode.text}</small>${id !== 'dice' ? `<span class="gm-best">Best: ${best[id] ?? '–'}</span>` : '<span class="gm-best">Speaking</span>'}</button>`).join('')}</div>
    <label class="game-timed"><input type="checkbox" id="game-timed" ${state.gameTimed === false ? '' : 'checked'}> ⏱ 90-second challenge (untick for a relaxed round of 15 questions)</label></div>`;
}
function startGame(mode) {
  clearInterval(gameTimer);
  const timed = $('#game-timed')?.checked ?? true;
  state.gameTimed = timed;
  save();
  const pool = mode === 'rush' ? shuffle(rushItems) : mode === 'match' ? shuffle(matchItems) : mode === 'fix' ? shuffle(fixItems) : [];
  game = {mode, pool, index:0, score:0, streak:0, bestStreak:0, right:0, total:0, mistakes:[], locked:false, timed, rolls:0};
  if (mode !== 'dice' && timed) {
    game.deadline = Date.now() + 90000;
    gameTimer = setInterval(gameTick, 250);
  }
  renderRound();
}
function gameTick() {
  if (!game?.deadline) return;
  const left = Math.max(0, game.deadline - Date.now());
  const bar = $('#game .timebar span');
  const text = $('#game .time-left');
  if (bar) bar.style.width = (left / 900) + '%';
  if (text) text.textContent = Math.ceil(left / 1000) + 's';
  if (left <= 0) endGame();
}
function gameHud() {
  return `<div class="game-hud"><span>${gameModes[game.mode].icon} <b>${gameModes[game.mode].name}</b></span><span>⭐ ${game.score}</span><span class="${game.streak >= 3 ? 'hot' : ''}">🔥 ${game.streak}</span>
    <span class="time-left">${game.timed ? '90s' : `${Math.min(game.index + 1, 15)} / 15`}</span><button type="button" data-game="quit" class="game-quit">✕ Quit</button></div>${game.timed ? '<div class="timebar"><span></span></div>' : ''}`;
}
function renderRound() {
  const box = $('#game');
  if (game.mode === 'dice') return renderDice();
  if (!game.timed && game.index >= 15) return endGame();
  if (game.index >= game.pool.length) game.pool = game.pool.concat(shuffle(game.pool));
  const item = game.pool[game.index];
  let body = '';
  if (game.mode === 'rush') {
    const [sentence, context] = item;
    body = `<p class="game-q">${html(sentence).replace('___', '<span class="gap">___</span>')}</p><p class="game-ctx">⏱ ${html(context)}</p>
      <div class="aux-grid">${auxButtons.map(aux => `<button type="button" data-game-answer="${aux}">${aux}</button>`).join('')}</div>`;
  } else if (game.mode === 'match') {
    const [answer, options] = item;
    game.order = shuffle(options.map((_, i) => i));
    body = `<p class="game-label">The answer was:</p><p class="game-q answer-bubble">“${html(answer)}”</p><p class="game-label">Which question was asked?</p>
      <div class="match-grid">${game.order.map(i => `<button type="button" data-game-answer="${i}">${html(options[i])}</button>`).join('')}</div>`;
  } else {
    const [question] = item;
    body = `<p class="game-label">Is this question correct?</p><p class="game-q">${html(question)}</p>
      <div class="fix-grid"><button type="button" class="yes" data-game-answer="right">✓ Right</button><button type="button" class="no" data-game-answer="wrong">✗ Wrong</button></div>`;
  }
  box.innerHTML = `${gameHud()}<div class="game-stage">${body}<p class="game-feedback" role="status"></p></div>`;
  game.locked = false;
  gameTick();
}
function answerRound(value) {
  if (!game || game.locked) return;
  const item = game.pool[game.index];
  let correct, solution, why;
  if (game.mode === 'rush') {
    const accepted = item[2].split('/');
    correct = accepted.includes(value);
    solution = item[0].replace('___', accepted[0]);
    why = item[3];
  } else if (game.mode === 'match') {
    correct = Number(value) === 0;
    solution = item[1][0];
    why = `Answer: “${item[0]}”`;
  } else {
    const isRight = item[1] === '';
    correct = (value === 'right') === isRight;
    solution = isRight ? item[0] : item[1];
    why = isRight ? 'This question is correct.' : `Wrong: “${item[0]}”`;
  }
  game.total++;
  if (correct) {
    game.right++;
    game.streak++;
    game.bestStreak = Math.max(game.bestStreak, game.streak);
    game.score += 10 + (game.streak >= 3 ? 5 : 0);
  } else {
    game.streak = 0;
    game.mistakes.push([solution, why]);
  }
  game.locked = true;
  const feedback = $('#game .game-feedback');
  feedback.className = 'game-feedback ' + (correct ? 'good' : 'bad');
  feedback.innerHTML = correct ? `✓ ${game.streak >= 3 ? '🔥 Streak bonus! ' : 'Yes! '}<b>${html(solution)}</b>` : `✗ The correct question is: <b>${html(solution)}</b><br><small>${html(why)}</small>`;
  $$('#game [data-game-answer]').forEach(button => { button.disabled = true; });
  const chosen = $(`#game [data-game-answer="${CSS.escape(value)}"]`);
  chosen?.classList.add(correct ? 'right' : 'wrong');
  setTimeout(() => {
    if (!game || game.mode === 'dice') return;
    game.index++;
    if (game.timed && Date.now() >= game.deadline) endGame(); else renderRound();
  }, correct ? 900 : 2300);
}
function endGame() {
  clearInterval(gameTimer);
  if (!game) return;
  const {mode, score, right, total, bestStreak, mistakes} = game;
  state.gameBest = state.gameBest || {};
  const record = score > (state.gameBest[mode] || 0);
  if (record) state.gameBest[mode] = score;
  save();
  game.locked = true;
  $('#game').innerHTML = `<div class="game-end"><p class="game-trophy" aria-hidden="true">${record ? '🏆' : right / Math.max(total, 1) >= .7 ? '🌟' : '💪'}</p>
    <h4>${record ? 'New best score!' : 'Round finished!'} ${score} points</h4>
    <p>${right} correct out of ${total} · best streak 🔥 ${bestStreak}</p>
    ${mistakes.length ? `<div class="game-review"><h5>Learn from your mistakes</h5><ol>${mistakes.map(([solution, why]) => `<li><b>${html(solution)}</b> ${listen(solution, 'Listen')}<br><small>${html(why)}</small></li>`).join('')}</ol></div>` : (total ? '<p>No mistakes. Brilliant! 🎉</p>' : '')}
    <div class="actions"><button class="primary" type="button" data-game-start="${mode}">Play again</button><button type="button" data-game="home">Choose another game</button></div></div>`;
  game = null;
}
function renderDice(reveal = false) {
  const box = $('#game');
  if (!game.current) {
    box.innerHTML = `${gameHud()}<div class="game-stage dice-stage"><p class="game-q">Roll the dice to get a topic and a tense.</p><button class="primary dice-roll" type="button" data-game="roll">🎲 Roll the dice</button>
      <p class="game-ctx">Say your question aloud, then check the model. Even better: ask a real person and listen to the answer!</p></div>`;
    $('#game .time-left').textContent = `${game.rolls} rolled`;
    return;
  }
  const [icon, topic] = game.current.topic;
  const tense = game.current.tense;
  const model = diceModels[topic][diceTenses.indexOf(tense)];
  box.innerHTML = `${gameHud()}<div class="game-stage dice-stage"><div class="dice-faces"><span class="die"><b aria-hidden="true">${icon}</b>${html(topic)}</span><span class="die die-tense"><b aria-hidden="true">⏱</b>${html(tense)}</span></div>
    <p class="game-q">Ask a question about <b>${html(topic)}</b> in the <b>${html(tense.toLowerCase())}</b>.</p>
    ${reveal ? `<p class="game-feedback good">Model: <b>${html(model)}</b> ${listen(model, 'Listen')}</p><p class="game-ctx">Did you put the auxiliary before the subject? Now answer your own question in one or two sentences!</p>` : '<button type="button" data-game="reveal">👀 Show a model question</button>'}
    <div class="actions"><button class="primary" type="button" data-game="roll">🎲 Roll again</button></div></div>`;
  $('#game .time-left').textContent = `${game.rolls} rolled`;
}
function rollDice() {
  game.rolls++;
  game.current = {topic:diceTopics[Math.floor(Math.random() * diceTopics.length)], tense:diceTenses[Math.floor(Math.random() * diceTenses.length)]};
  renderDice();
}
function handleGameClick(button) {
  if (button.dataset.gameStart) return startGame(button.dataset.gameStart);
  if (button.dataset.gameAnswer !== undefined) return answerRound(button.dataset.gameAnswer);
  const action = button.dataset.game;
  if (action === 'quit') return game && game.mode !== 'dice' && game.total ? endGame() : gameHome();
  if (action === 'home') return gameHome();
  if (action === 'roll') return rollDice();
  if (action === 'reveal') return renderDice(true);
}

// ===================== GRAMMAR LAB RENDERING =====================
const topicById = id => grammarTopics.find(t => t.id === id);
function grammarPanel(t, index) {
  const prefix = 'g' + t.id;
  const table = `<div class="table-wrap"><table class="form-table"><thead><tr>${t.table.head.map(cell => `<th>${rich(cell)}</th>`).join('')}</tr></thead>
    <tbody>${t.table.rows.map(row => `<tr>${row.map((cell, i) => i ? `<td>${rich(cell)}</td>` : `<th scope="row">${rich(cell)}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  const head = t.exHead || ['✚ Positive', '− Negative', '? Question'];
  const examples = `<div class="table-wrap"><table class="example-table"><thead><tr>${head.map(cell => `<th>${html(cell)}</th>`).join('')}<th><span class="sr">Listen</span></th></tr></thead>
    <tbody>${t.examples.map(row => `<tr>${row.map(cell => `<td>${rich(cell)}</td>`).join('')}<td>${listen(row.map(plain).join(' '), 'Listen')}</td></tr>`).join('')}</tbody></table></div>`;
  const total = t.drills.reduce((sum, [, lines]) => sum + lines.length, 0);
  const games = [['rush', '⚡ Grammar rush']];
  if (t.id === 'apos') games.unshift(['apos', '🔍 Apostrophe detective']);
  if (fixLines.some(line => line.startsWith(t.id + '|'))) games.push(['fix', '🕵️ Error hunter']);
  if (sortSets.some(set => set.topic === t.id)) games.push(['sort', '🗂️ Sort it!']);
  if (forgeLines.some(line => line.startsWith(t.id + '|'))) games.push(['forge', '🔨 Word forge']);
  return `<div class="tense-panel" id="gpanel-${t.id}" role="tabpanel" aria-labelledby="gtab-${t.id}" ${index ? 'hidden' : ''}>
    <div class="tense-head"><span class="tense-icon" aria-hidden="true">${t.icon}</span><div><p class="section-kicker">${html(t.kicker)}</p>
      <h3>${html(t.name)} <span class="fr" lang="fr">· ${html(t.fr)}</span></h3><p>${rich(t.intro)}</p></div></div>
    <div class="lesson-step"><span class="step-no">1</span><h4>When do I use it?</h4></div>
    <div class="rule-cards"><div class="rule-card"><ul class="use-list">${t.when.map(([use, fr, example]) => `<li><b>${rich(use)}</b> <span class="fr" lang="fr">· ${html(fr)}</span><em>${rich(example)}</em></li>`).join('')}</ul></div>
      <div class="rule-card rule-signal"><h5>🔎 Key words · <span class="fr" lang="fr">mots-clés</span></h5><div class="chips">${t.signal.map(word => `<span class="chip">${html(word)}</span>`).join('')}</div><p>${rich(t.signalNote)}</p></div></div>
    <div class="lesson-step"><span class="step-no">2</span><h4>How do I build it?</h4></div>${table}
    <div class="rule-cards"><div class="rule-card"><h5>${html(t.spellingTitle || '✍️ Patterns and tips')}</h5><ul>${t.spelling.map(item => `<li>${rich(item)}</li>`).join('')}</ul></div>
      <div class="rule-card rule-warn"><h5>⚠️ Watch out · exceptions and French traps</h5><ul>${t.traps.map(item => `<li>${rich(item)}</li>`).join('')}</ul></div></div>
    <div class="lesson-step"><span class="step-no">3</span><h4>Examples · listen and repeat</h4></div>${examples}
    <div class="lesson-step"><span class="step-no">4</span><h4>Practise step by step · ${total} questions</h4></div>
    <p class="step-tip">Work from A to the end. After each correct answer, say the full sentence aloud.</p>
    ${drillGroups(prefix, t.drills)}
    <div class="lesson-step"><span class="step-no">5</span><h4>Play · turn this topic into a game</h4></div>
    <div class="topic-play"><p><b>🎮 Ready to play?</b> These games use only ${html(t.tab.toLowerCase())} sentences. Can you beat your best score?</p>
      ${games.map(([mode, label]) => `<button type="button" data-arcade-play="${mode}" data-arcade-topic="${t.id}">${label}</button>`).join('')}</div>
    <div class="lesson-step"><span class="step-no">6</span><h4>Use it · speak, then write</h4></div>
    ${produceMarkup('gram-' + t.id, t.task)}
    <button type="button" data-reset="${prefix}">↺ Reset the ${html(t.tab.toLowerCase())} questions</button></div>`;
}
function renderGrammarLab() {
  const tabs = grammarTopics.map((t, i) => `<button type="button" role="tab" id="gtab-${t.id}" data-gtopic="${t.id}" aria-controls="gpanel-${t.id}" aria-selected="${i === 0}"><span aria-hidden="true">${t.icon}</span> ${html(t.tab)} <span class="tab-count" data-count="g${t.id}"></span></button>`).join('');
  const map = `<details class="reference tense-map"><summary>The big picture · every grammar topic on one page</summary><div class="table-wrap"><table class="form-table">
    <thead><tr><th>Topic</th><th>The key rule</th><th><span class="sr">Open</span></th></tr></thead><tbody>
    ${grammarTopics.map(t => `<tr><th scope="row">${t.icon} ${html(t.name)}</th><td>${rich(t.rule)}</td><td><button type="button" data-gtopen="${t.id}">Open →</button></td></tr>`).join('')}</tbody></table></div></details>`;
  $('#grammar-lab').innerHTML = `${map}<div class="tense-tabs" role="tablist" aria-label="Choose a grammar topic">${tabs}</div>${grammarTopics.map(grammarPanel).join('')}`;
  setupTiles($('#grammar-lab'));
  $$('#grammar-lab [data-draft]').forEach(wordCount);
  if (state.gtopic) showTopic(state.gtopic, false);
}
function showTopic(id, scroll = true) {
  if (!$(`#gpanel-${id}`)) return;
  $$('[data-gtopic]').forEach(tab => tab.setAttribute('aria-selected', String(tab.dataset.gtopic === id)));
  $$('#grammar-lab .tense-panel').forEach(panel => { panel.hidden = panel.id !== 'gpanel-' + id; });
  state.gtopic = id;
  save();
  if (scroll) $('#grammar-lab .tense-tabs').scrollIntoView?.({block:'start', behavior:'smooth'});
}

// ===================== GRAMMAR ARCADE =====================
const arcadeModes = {
  rush:{icon:'⚡', name:'Grammar rush', text:'Choose the right word as fast as you can.'},
  apos:{icon:'🔍', name:'Apostrophe detective', text:'s, ’s or s’? it’s or its? Solve every case!'},
  fix:{icon:'🕵️', name:'Error hunter', text:'Right or wrong? Find the grammar mistakes.'},
  sort:{icon:'🗂️', name:'Sort it!', text:'Put each word or phrase in the right box.'},
  forge:{icon:'🔨', name:'Word forge', text:'Type the form: bigger, children’s, carefully…'},
  dice:{icon:'🎲', name:'Sentence dice', text:'Roll a structure and a topic, then say a sentence.'}
};
let arc = null;
let arcTimer;
const parseRush = line => {
  const parts = line.split('|');
  return {topic:parts[0], q:parts[1], options:parts.slice(2, -2), answer:Number(parts.at(-2)), why:parts.at(-1)};
};
const topicLabel = id => { const t = topicById(id); return t ? `${t.icon} ${t.tab}` : '🌈 All topics'; };
function arcadePool(mode, topic) {
  let pool = [];
  if (mode === 'rush') {
    pool = rushLines.map(parseRush);
    grammarTopics.forEach(t => t.drills.forEach(([, lines]) => lines.filter(line => line.startsWith('c|')).forEach(line => {
      const q = choice(line.slice(2));
      pool.push({topic:t.id, q:q.prompt, options:q.options, answer:q.correct, why:q.hint});
    })));
  } else if (mode === 'apos') {
    pool = aposLines.map(parseRush);
  } else if (mode === 'fix') {
    pool = fixLines.map(line => {
      const [topic, q, fix] = line.split('|');
      return {topic, q, kind:'fix', fixed:true, options:['✓ Right', '✗ Wrong'], answer:fix ? 1 : 0, solution:fix || q, why:fix ? `Wrong: “${q}”` : 'This sentence is correct.'};
    });
  } else if (mode === 'sort') {
    pool = sortSets.flatMap(set => set.items.map(([word, bin, why]) => ({topic:set.topic, ctx:set.title, q:word, options:set.bins, answer:bin, why, kind:'sort', fixed:true})));
  } else if (mode === 'forge') {
    pool = forgeLines.map(line => {
      const [topic, q, accepted, why] = line.split('|');
      return {topic, q, accepted:accepted.split(' / '), why, kind:'forge'};
    });
  }
  let note = '';
  if (topic !== 'all' && mode !== 'apos') {
    const filtered = pool.filter(item => item.topic === topic);
    if (filtered.length >= 5) pool = filtered;
    else note = `This game has no ${topicLabel(topic)} round yet, so here is a mix of all the topics.`;
  }
  return {pool:shuffle(pool), note};
}
function arcadeHome() {
  clearInterval(arcTimer);
  arc = null;
  const best = state.arcadeBest || {};
  const topic = state.arcadeTopic || 'all';
  $('#arcade').innerHTML = `<div class="game-home"><div class="game-title"><span aria-hidden="true">🕹️</span><div><h4>Grammar Arcade</h4><p>Six games for every grammar topic. Each correct answer = 10 points. Three in a row = +5 streak bonus! 🔥</p></div></div>
    <div class="arcade-controls"><label for="arcade-topic">🎯 Topic</label><select id="arcade-topic"><option value="all">🌈 All topics (mixed)</option>${grammarTopics.map(t => `<option value="${t.id}" ${t.id === topic ? 'selected' : ''}>${t.icon} ${html(t.tab)}</option>`).join('')}</select>
    <label class="game-timed"><input type="checkbox" id="arcade-timed" ${state.arcadeTimed === false ? '' : 'checked'}> ⏱ 90-second challenge (untick for a relaxed round of 15)</label></div>
    <div class="game-modes">${Object.entries(arcadeModes).map(([id, mode]) => `<button type="button" class="game-mode" data-arc-start="${id}"><span class="gm-icon" aria-hidden="true">${mode.icon}</span><b>${mode.name}</b><small>${mode.text}</small><span class="gm-best">${id === 'dice' ? 'Speaking' : `Best: ${best[id] ?? '–'}`}</span></button>`).join('')}</div></div>`;
}
function startArcade(mode, topicOverride) {
  clearInterval(arcTimer);
  const timedBox = $('#arcade-timed');
  if (timedBox) state.arcadeTimed = timedBox.checked;
  const select = $('#arcade-topic');
  if (topicOverride) state.arcadeTopic = topicOverride;
  else if (select) state.arcadeTopic = select.value;
  const topic = state.arcadeTopic || 'all';
  save();
  const {pool, note} = mode === 'dice' ? {pool:[], note:''} : arcadePool(mode, topic);
  const timed = mode !== 'dice' && state.arcadeTimed !== false;
  arc = {mode, pool, note, topic, index:0, score:0, streak:0, bestStreak:0, right:0, total:0, mistakes:[], locked:false, timed, rolls:0};
  if (timed) {
    arc.deadline = Date.now() + 90000;
    arcTimer = setInterval(arcTick, 250);
  }
  renderArcRound();
}
function arcTick() {
  if (!arc?.deadline) return;
  const left = Math.max(0, arc.deadline - Date.now());
  const bar = $('#arcade .timebar span');
  const text = $('#arcade .time-left');
  if (bar) bar.style.width = (left / 900) + '%';
  if (text) text.textContent = Math.ceil(left / 1000) + 's';
  if (left <= 0) endArcade();
}
function arcHud() {
  const mode = arcadeModes[arc.mode];
  const progressText = arc.mode === 'dice' ? `${arc.rolls} rolled` : arc.timed ? '90s' : `${Math.min(arc.index + 1, 15)} / 15`;
  return `<div class="game-hud"><span>${mode.icon} <b>${mode.name}</b></span>${arc.mode !== 'dice' && arc.mode !== 'apos' ? `<span class="arc-topic">${html(topicLabel(arc.topic))}</span>` : ''}
    ${arc.mode !== 'dice' ? `<span>⭐ ${arc.score}</span><span class="${arc.streak >= 3 ? 'hot' : ''}">🔥 ${arc.streak}</span>` : ''}
    <span class="time-left">${progressText}</span><button type="button" data-arc="quit" class="game-quit">✕ Quit</button></div>${arc.timed ? '<div class="timebar"><span></span></div>' : ''}`;
}
const withGap = text => rich(text).replace('___', '<span class="gap">___</span>');
function renderArcRound() {
  if (arc.mode === 'dice') return renderArcDice();
  if (!arc.timed && arc.index >= 15) return endArcade();
  if (arc.index >= arc.pool.length) arc.pool = arc.pool.concat(shuffle(arc.pool));
  const item = arc.pool[arc.index];
  let body;
  if (item.kind === 'forge') {
    body = `<p class="game-label">${html(topicLabel(item.topic))} · type the form</p><p class="game-q">${withGap(item.q)}</p>
      <form class="forge-form" data-arc-form><input type="text" aria-label="Your answer" autocomplete="off" autocapitalize="off" spellcheck="false"><button type="submit" class="primary">Check</button></form>`;
  } else {
    const order = item.fixed ? item.options.map((_, i) => i) : shuffle(item.options.map((_, i) => i));
    const long = item.options.some(option => plain(option).length > 16);
    const layout = item.kind === 'fix' ? 'two' : item.kind === 'sort' ? 'bins' : long ? 'long' : '';
    const label = item.kind === 'fix' ? 'Is this sentence correct?' : item.kind === 'sort' ? item.ctx : topicLabel(item.topic);
    body = `<p class="game-label">${html(label)}</p><p class="game-q${item.kind === 'sort' ? ' answer-bubble' : ''}">${withGap(item.q)}</p>
      <div class="arc-options ${layout}">${order.map(i => `<button type="button" data-arc-answer="${i}">${rich(item.options[i])}</button>`).join('')}</div>`;
  }
  $('#arcade').innerHTML = `${arcHud()}${arc.note ? `<p class="arc-note">${html(arc.note)}</p>` : ''}<div class="game-stage">${body}<p class="game-feedback" role="status"></p></div>`;
  arc.locked = false;
  arcTick();
  if (item.kind === 'forge') $('#arcade input').focus({preventScroll:true});
}
function arcResult(correct, solution, why) {
  arc.total++;
  if (correct) {
    arc.right++;
    arc.streak++;
    arc.bestStreak = Math.max(arc.bestStreak, arc.streak);
    arc.score += 10 + (arc.streak >= 3 ? 5 : 0);
  } else {
    arc.streak = 0;
    arc.mistakes.push([solution, why]);
  }
  arc.locked = true;
  const feedback = $('#arcade .game-feedback');
  feedback.className = 'game-feedback ' + (correct ? 'good' : 'bad');
  feedback.innerHTML = correct ? `✓ ${arc.streak >= 3 ? '🔥 Streak bonus! ' : 'Yes! '}<b>${html(solution)}</b><br><small>${html(plain(why))}</small>`
    : `✗ The answer is: <b>${html(solution)}</b><br><small>${html(plain(why))}</small>`;
  $$('#arcade [data-arc-answer], #arcade .forge-form input, #arcade .forge-form button').forEach(control => { control.disabled = true; });
  const round = arc;
  setTimeout(() => {
    if (arc !== round) return;
    arc.index++;
    if (arc.timed && Date.now() >= arc.deadline) endArcade(); else renderArcRound();
  }, correct ? 1100 : 2600);
}
function arcAnswer(value) {
  if (!arc || arc.locked) return;
  const item = arc.pool[arc.index];
  const correct = Number(value) === item.answer;
  const right = item.options[item.answer];
  const solution = item.kind === 'fix' ? item.solution : item.kind === 'sort' ? `${item.q} → ${plain(right)}` : item.q.includes('___') ? item.q.replace('___', right) : right;
  $(`#arcade [data-arc-answer="${value}"]`)?.classList.add(correct ? 'right' : 'wrong');
  if (!correct) $(`#arcade [data-arc-answer="${item.answer}"]`)?.classList.add('right');
  arcResult(correct, plain(solution), item.why);
}
function arcForge(form) {
  if (!arc || arc.locked) return;
  const item = arc.pool[arc.index];
  const input = $('input', form);
  if (!input.value.trim()) return;
  const correct = accepts(item, input.value);
  input.classList.add(correct ? 'right' : 'wrong');
  arcResult(correct, `${plain(item.q).replace('___', '…')} → ${item.accepted[0]}`, item.why);
}
function endArcade() {
  clearInterval(arcTimer);
  if (!arc) return;
  const {mode, score, right, total, bestStreak, mistakes} = arc;
  state.arcadeBest = state.arcadeBest || {};
  const record = score > (state.arcadeBest[mode] || 0);
  if (record) state.arcadeBest[mode] = score;
  save();
  $('#arcade').innerHTML = `<div class="game-end"><p class="game-trophy" aria-hidden="true">${record ? '🏆' : right / Math.max(total, 1) >= .7 ? '🌟' : '💪'}</p>
    <h4>${record ? 'New best score!' : 'Round finished!'} ${score} points</h4>
    <p>${right} correct out of ${total} · best streak 🔥 ${bestStreak}</p>
    ${mistakes.length ? `<div class="game-review"><h5>Learn from your mistakes</h5><ol>${mistakes.map(([solution, why]) => `<li><b>${html(solution)}</b> ${listen(solution.replace(/→/g, ','), 'Listen')}<br><small>${html(plain(why))}</small></li>`).join('')}</ol></div>` : (total ? '<p>No mistakes. Brilliant! 🎉</p>' : '')}
    <div class="actions"><button class="primary" type="button" data-arc-start="${mode}">Play again</button><button type="button" data-arc="home">Choose another game</button></div></div>`;
  arc = null;
}
function renderArcDice(reveal = false) {
  const box = $('#arcade');
  if (!arc.current) {
    box.innerHTML = `${arcHud()}<div class="game-stage dice-stage"><p class="game-q">Roll the dice to get a grammar structure and a topic.</p><button class="primary" type="button" data-arc="roll">🎲 Roll the dice</button>
      <p class="game-ctx">Say your sentence aloud, then add a second sentence with a reason (because…). Check the model afterwards.</p></div>`;
    return;
  }
  const [sIcon, sName, sForm] = diceStructures[arc.current.s];
  const [tIcon, tName] = diceGrammarTopics[arc.current.t];
  const model = diceGrammarModels[arc.current.s][arc.current.t];
  box.innerHTML = `${arcHud()}<div class="game-stage dice-stage"><div class="dice-faces"><span class="die die-tense"><b aria-hidden="true">${sIcon}</b>${html(sName)}</span><span class="die"><b aria-hidden="true">${tIcon}</b>${html(tName)}</span></div>
    <p class="game-q">Say a sentence about <b>${html(tName)}</b> with a <b>${html(sName.toLowerCase())}</b>.</p><p class="game-ctx">Pattern · ${html(sForm)}</p>
    ${reveal ? `<p class="game-feedback good">Model: <b>${html(model)}</b> ${listen(model, 'Listen')}</p><p class="game-ctx">Now make it true for you, and add a reason or an example!</p>` : '<button type="button" data-arc="reveal">👀 Show a model sentence</button>'}
    <div class="actions"><button class="primary" type="button" data-arc="roll">🎲 Roll again</button></div></div>`;
}
function rollArcDice() {
  arc.rolls++;
  arc.current = {s:Math.floor(Math.random() * diceStructures.length), t:Math.floor(Math.random() * diceGrammarTopics.length)};
  renderArcDice();
}
function handleArcadeClick(button) {
  if (button.dataset.arcStart) return startArcade(button.dataset.arcStart);
  if (button.dataset.arcAnswer !== undefined) return arcAnswer(button.dataset.arcAnswer);
  const action = button.dataset.arc;
  if (action === 'quit') return arc && arc.mode !== 'dice' && arc.total ? endArcade() : arcadeHome();
  if (action === 'home') return arcadeHome();
  if (action === 'roll') return rollArcDice();
  if (action === 'reveal') return renderArcDice(true);
}


const examStages = [
  {title:'Reading', minutes:4, passage:mockReading},
  {title:'Listening', minutes:4, passage:mockListening},
  {title:'Language use', minutes:3, questions:mockLanguage},
  {title:'Writing · short message', minutes:7, task:mockWrite, draftKey:'mock-writing'},
  {title:'Writing · structured update', minutes:10, task:mockReport, draftKey:'mock-report'},
  {title:'Oral interview', minutes:8, task:mockOral}
];
let session = null;
let clockInterval;
const exam = $('#exam-panel');

function renderExamHome() {
  exam.innerHTML = '<div class="prompt"><h3>36-minute practice route</h3><p>Reading → Listening → Language use → Short message → Structured update → Oral interview. For the oral stage, have someone read the prompts and ask you a follow-up aloud. Work at your own pace in Guided mode above whenever you need a model.</p><button class="primary" type="button" id="start-mock">Start timed mock</button></div>';
}
function renderExamStage() {
  const {index} = session;
  const stage = examStages[index];
  const content = stage.passage
    ? passageMarkup(stage.passage, true) + stage.passage.q.map((line, i) => quizMarkup(`mock-${index}-${i}`, choice(line), true)).join('')
    : stage.questions ? stage.questions.map((line, i) => quizMarkup(`mock-${index}-${i}`, choice(line), true)).join('')
    : stage.draftKey ? draft(stage.draftKey, 'My timed response') + '<p class="status" data-word-count></p>'
    : '<p>Answer aloud. Ask for clarification if needed and give a reason or example. After the interview, you can note one answer to rework.</p>';
  const prompt = stage.task?.task || (index === 0 ? 'Read the message and select an answer for each question.' : index === 1 ? 'Play the voicemail and select an answer for each question.' : 'Choose the best phrase to complete each workplace sentence.');
  exam.innerHTML = `<div class="exam-layout"><div><p class="badge">PART ${index + 1} OF ${examStages.length}</p><h3 tabindex="-1">${stage.title}</h3>${content}</div><aside class="stage"><div class="clock" role="timer" aria-label="Time remaining"></div><h4>Instructions</h4>
    <p class="passage">${html(prompt)}</p>${stage.task === mockOral ? listen(prompt, 'Listen to the prompts') : ''}
    ${stage.passage?.audio || stage.task === mockOral ? '<button id="exam-stop" type="button">Stop audio</button><p id="exam-audio-status" role="status"></p>' : ''}
    <button type="button" class="primary" id="submit-stage">${index === examStages.length - 1 ? 'Finish mock' : 'Submit and continue'}</button> <button type="button" id="exit-mock">Exit mock</button></aside></div>`;
  // Only the timed practice workspace is interactive during a mock.
  document.body.classList.add('mock-active');
  for (const section of $$('main > section')) if (section.id !== 'exam') section.inert = true;
  $('nav').inert = true;
  if (stage.draftKey) wordCount($('[data-draft]', exam));
  $('h3', exam).focus();
  $('#exam').scrollIntoView?.({block:'start'});
  session.deadline = Date.now() + stage.minutes * 60000;
  tick();
  clockInterval = setInterval(tick, 250);
}
function tick() {
  const seconds = Math.max(0, Math.ceil((session.deadline - Date.now()) / 1000));
  $('.clock', exam).textContent = Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2, '0');
  if (seconds === 0) {
    clearInterval(clockInterval);
    if (examStages[session.index].draftKey) $('[data-draft]', exam).readOnly = true;
    $('.clock', exam).textContent = '0:00 · Time is up';
    $$('[data-choice]', exam).forEach(button => { button.disabled = true; });
    $('#submit-stage').focus();
  }
}
function advanceExam() {
  clearInterval(clockInterval);
  window.speechSynthesis?.cancel();
  session.index++;
  if (session.index < examStages.length) renderExamStage();
  else finishExam();
}
function finishExam() {
  const review = [mockReading,mockListening,{title:'Language use',q:mockLanguage}].map((passage, i) => {
    const results = passage.q.map((line, j) => {
      const question = choice(line);
      const selected = session.responses[`mock-${i}-${j}`];
      const answer = selected === undefined ? 'Skipped' : question.options[selected];
      return {question, answer, correct:selected === question.correct};
    });
    return `<div class="prompt"><h3>${html(passage.title)} · ${results.filter(r => r.correct).length}/${results.length}</h3>${passage.audio ? passageMarkup(passage,false) : ''}<ol>${results.map(r => `<li>${html(r.question.prompt)} <b>${r.correct ? '✓' : '✗'}</b> Your answer: ${html(r.answer)}. Model: ${html(r.question.answer)}.</li>`).join('')}</ol></div>`;
  }).join('');
  document.body.classList.remove('mock-active');
  for (const section of $$('main > section')) section.inert = false;
  $('nav').inert = false;
  session = null;
  exam.innerHTML = `<h3 tabindex="-1">Review your practice</h3><div class="model-grid">${review}</div>
    <h3>Writing</h3><p class="passage">${html(state.drafts['mock-writing'] || 'No response entered.')}</p><p>Did you include the date, time, 18 people, step-free access and a reply deadline?</p>${models(mockWrite)}
    <h3>Structured update</h3><p class="passage">${html(state.drafts['mock-report'] || 'No response entered.')}</p><p>Did you report the trial’s purpose, the twelve forms, the access issue and a practical recommendation?</p>${models(mockReport)}
    <h3>Oral interview</h3><p>Check whether you developed your introduction, asked if your solution worked and supported your opinion with an example.</p>${models(mockOral,true)}
    ${draft('mock-reflection','One oral answer I want to improve')}<button type="button" id="start-mock">Start a new attempt</button>`;
  $('h3', exam).focus();
  $('#exam').scrollIntoView?.({block:'start'});
}

function hear(text) {
  const feedback = $('#exam-audio-status') || $('#audio-status');
  feedback.textContent = '';
  if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) {
    feedback.textContent = 'Spoken audio is unavailable in this browser.';
    return;
  }
  const lang = $('#accent').value;
  const speech = new SpeechSynthesisUtterance(text);
  speech.lang = lang;
  const voice = window.speechSynthesis.getVoices().find(item => item.lang.toLowerCase() === lang.toLowerCase());
  if (voice) speech.voice = voice;
  speech.rate = .91;
  speech.onerror = event => {
    if (event.error === 'canceled' || event.error === 'interrupted') return;
    feedback.textContent = 'Audio could not start. Check that this browser has an English voice.';
  };
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(speech);
}
function resetQuiz(prefix) {
  const cards = $$('[data-key]').filter(card => card.dataset.key.startsWith(prefix + '-'));
  for (const card of cards) {
    const key = card.dataset.key;
    delete state.scores[key];
    delete bank.get(key).order;
    card.outerHTML = quizMarkup(key, bank.get(key));
  }
  for (const card of $$('[data-key]').filter(card => card.dataset.key.startsWith(prefix + '-'))) {
    if ($('[data-tiles]', card)) setupTiles(card);
  }
  save();
  progress();
}
function handleExercise(button, card) {
  const question = bank.get(card.dataset.key);
  if (button.hasAttribute('data-choice')) {
    const selected = Number(button.dataset.choice);
    $$('[data-choice]', card).forEach(option => {
      const active = option === button;
      option.classList.toggle('chosen', active);
      option.setAttribute('aria-pressed', String(active));
    });
    if (card.hasAttribute('data-mock')) {
      if (Date.now() < session.deadline) session.responses[card.dataset.key] = selected;
      return;
    }
    const correct = selected === question.correct;
    setFeedback(card, correct, correct ? '✓ Correct. ' + question.hint : '✗ Try again. ' + question.hint);
    return;
  }
  if (button.hasAttribute('data-tile')) {
    const id = Number(button.dataset.tile);
    const item = card.scrambled.find(word => word.id === id);
    if (card.built.includes(item)) card.built = card.built.filter(word => word !== item);
    else card.built.push(item);
    drawTiles(card, id);
    const prefix = card.built.every((word, index) => word.word === question.tokens[index]);
    const correct = prefix && card.built.length === question.tokens.length;
    const message = correct ? '✓ Correct. Your sentence is complete.' :
      !prefix ? '✗ Check the order. Click a tile to remove it.' : '✓ Correct so far. Keep going.';
    setFeedback(card, correct, card.built.length ? message : 'Choose a tile to start.');
    if (prefix) $('.status', card).classList.replace('bad','good');
    return;
  }
  if (button.hasAttribute('data-hint') || button.hasAttribute('data-answer')) {
    const help = $('.assist', card);
    help.hidden = false;
    help.textContent = button.hasAttribute('data-answer') ? 'Model answer: ' + question.answer : 'Hint: ' + question.hint;
  }
}
document.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;
  const card = button.closest('.exercise');
  if (button.dataset.say) hear(button.dataset.say);
  if (button.dataset.tense) showTense(button.dataset.tense, false);
  if (button.closest('#game')) handleGameClick(button);
  if (button.closest('#arcade')) handleArcadeClick(button);
  if (button.dataset.gtopic) showTopic(button.dataset.gtopic, false);
  if (button.dataset.gtopen) { $('#grammar-lab .tense-map').open = false; showTopic(button.dataset.gtopen, true); }
  if (button.dataset.arcadePlay) { startArcade(button.dataset.arcadePlay, button.dataset.arcadeTopic); $('#arcade').scrollIntoView?.({block:'start', behavior:'smooth'}); }
  if (button.dataset.trainer === 'start') { newTrainerRound(); renderTrainer(); }
  if (button.dataset.trainer === 'close') { trainer = null; renderTrainer(); }
  if (button.dataset.reset) resetQuiz(button.dataset.reset);
  if (card) handleExercise(button, card);
  if (button.id === 'start-mock') {
    state.drafts['mock-writing'] = '';
    state.drafts['mock-report'] = '';
    save();
    session = {index:0,responses:{}};
    renderExamStage();
  }
  if (button.id === 'exam-stop') window.speechSynthesis?.cancel();
  if (button.id === 'submit-stage') advanceExam();
  if (button.id === 'exit-mock') {
    clearInterval(clockInterval);
    window.speechSynthesis?.cancel();
    session = null;
    document.body.classList.remove('mock-active');
    for (const section of $$('main > section')) section.inert = false;
    $('nav').inert = false;
    renderExamHome();
    $('#start-mock').focus();
  }
});
document.addEventListener('submit', event => {
  if (event.target.matches('[data-trainer-form]')) { event.preventDefault(); checkTrainer(event.target); return; }
  if (event.target.matches('[data-arc-form]')) { event.preventDefault(); arcForge(event.target); return; }
  const card = event.target.closest('.exercise');
  if (!card) return;
  event.preventDefault();
  gradeFill(card);
});
document.addEventListener('input', event => {
  const input = event.target;
  if (input.matches('[data-draft]')) {
    state.drafts[input.dataset.draft] = input.value;
    wordCount(input);
    save();
  }
  if (input.id === 'irr-search') {
    const query = normalize(input.value);
    let shown = 0;
    $$('#panel-irr tr[data-verb]').forEach(row => { row.hidden = Boolean(query) && !row.dataset.verb.includes(query); if (!row.hidden) shown++; });
    $$('#panel-irr .irr-group').forEach(group => { group.hidden = !$$('tr[data-verb]', group).some(row => !row.hidden); });
    $('#panel-irr .irr-empty').hidden = shown > 0;
    return;
  }
  const fillCard = input.closest('.exercise');
  if (fillCard && input.type === 'text') {
    const question = bank.get(fillCard.dataset.key);
    if (accepts(question, input.value)) gradeFill(fillCard);
    else {
      delete state.scores[fillCard.dataset.key];
      $('.status', fillCard).textContent = '';
      save();
      progress();
    }
  }
});
document.addEventListener('change', event => {
  if (event.target.id === 'arcade-topic') { state.arcadeTopic = event.target.value; save(); }
  if (event.target.id === 'arcade-timed') { state.arcadeTimed = event.target.checked; save(); }
});
$('#notes').value = state.notes || '';
$('#notes').addEventListener('input', event => { state.notes = event.target.value; save(); });
$('#stop').addEventListener('click', () => window.speechSynthesis?.cancel());
$('#accent').value = state.accent === 'en-US' ? 'en-US' : 'en-GB';
$('#accent').addEventListener('change', event => {
  window.speechSynthesis?.cancel();
  state.accent = event.target.value;
  save();
});
$('#french').checked = state.french !== false;
function applyFrench() {
  document.body.classList.toggle('no-fr', !$('#french').checked);
}
$('#french').addEventListener('change', event => {
  state.french = event.target.checked;
  applyFrench();
  save();
});
applyFrench();
const dialog = $('#disclaimer');
function showNotice() {
  if (!dialog.open) dialog.showModal();
}
$('#notice').addEventListener('click', showNotice);
$('#print').addEventListener('click', () => window.print());
$('#export').addEventListener('click', () => {
  const lines = ['Frankie’s CLOE Masterclass', $('#score').textContent, '', 'Grammar lab'];
  grammarTopics.forEach(t => {
    const keys = [...bank.keys()].filter(key => key.startsWith(`g${t.id}-`));
    lines.push(`${t.name} · ${keys.filter(key => state.scores[key]).length}/${keys.length}`);
  });
  const arcadeBest = state.arcadeBest || {};
  lines.push(`Grammar Arcade · best scores: ${Object.entries(arcadeModes).filter(([id]) => id !== 'dice').map(([id, mode]) => `${mode.name} ${arcadeBest[id] ?? '–'}`).join(', ')}`);
  lines.push('', 'Verb lab');
  tenses.forEach(t => {
    const keys = [...bank.keys()].filter(key => key.startsWith(`v${t.id}-`));
    lines.push(`${t.name} · ${keys.filter(key => state.scores[key]).length}/${keys.length}`);
  });
  const questionKeys = [...bank.keys()].filter(key => key.startsWith('q-'));
  lines.push(`Questions · ${questionKeys.filter(key => state.scores[key]).length}/${questionKeys.length}`);
  lines.push(`Irregular verb trainer · best ${state.trainerBest ?? '–'}/10`);
  const best = state.gameBest || {};
  lines.push(`Question Quest · best scores: rush ${best.rush ?? '–'}, answer → question ${best.match ?? '–'}, right or wrong ${best.fix ?? '–'}`);
  lines.push('', 'Practice notes', state.notes || '', '', 'Saved drafts');
  for (const [key, value] of Object.entries(state.drafts)) {
    if (!value.trim()) continue;
    const [kind, number, step] = key.split('-');
    const title = kind === 'gram' ? `${topicById(number)?.name} · ${topicById(number)?.task.title}` : kind === 'verb' ? (number === 'questions' ? questionTask.title : tenses.find(t => t.id === number)?.name + ' · ' + tenses.find(t => t.id === number)?.task.title) : kind === 'oral' ? oral[number]?.title : kind === 'oralstep' ? oral[number]?.title + ' · step ' + (Number(step) + 1) : kind === 'write' ? writing[number]?.title :
      ({writing:mockWrite.title, report:mockReport.title, reflection:'Mock interview reflection'})[number];
    lines.push(title || key, value, '');
  }
  const url = URL.createObjectURL(new Blob([lines.join('\n')], {type:'text/plain;charset=utf-8'}));
  const download = document.createElement('a');
  download.href = url;
  download.download = 'Frankie_CLOE_Practice_Summary.txt';
  download.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
});
renderVerbLab();
renderQuestionLab();
gameHome();
renderGrammarLab();
arcadeHome();
renderVocabulary();
renderComprehension();
setOptions($('#oral-select'), oral);
setOptions($('#write-select'), writing);
$('#oral-select').addEventListener('change', renderOral);
$('#write-select').addEventListener('change', renderWriting);
renderOral();
renderWriting();
renderExamHome();
progress();
showNotice();

// Highlight the learning section on navigation without changing the lesson logic.
if ('IntersectionObserver' in window) {
  const links = $$('nav.section-nav a[href^="#"]');
  const headings = links.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  const visible = new Map();
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => visible.set(entry.target.id, entry.isIntersecting));
    const active = headings.find(section => visible.get(section.id)) || headings[0];
    links.forEach(link => link.classList.toggle('active', active && link.getAttribute('href') === '#' + active.id));
  }, {rootMargin:'-15% 0px -70% 0px',threshold:0});
  headings.forEach(heading => observer.observe(heading));
}
