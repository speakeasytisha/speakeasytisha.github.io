'use strict';

/* =====================================================================
   LESSON CONTENT  ·  easy to edit
   [word] in a model = a personal fact to change. It shows in orange and is read normally.
   ===================================================================== */

// ---------- PART 1 · QUESTIONS ABOUT YOU ----------
// star = priority · time = the tense to listen for · a = A2+ model · b = B1 model
const aboutQuestions = [
{tab:'Introduce yourself', icon:'👋', star:true, time:'Now · present simple',
 q:'Could you introduce yourself, please?', fr:'Pouvez-vous vous présenter ?', also:'Tell me a little about yourself.',
 start:['My name is…','I live near…','I work for…','In my free time, I…'],
 a:'My name is Frankie and I live near [Lille]. I work in administration at CARSAT. In my free time, I paint and I go swimming with my daughter.',
 b:'My name is Frankie and I live near [Lille], in the north of France. I work in administration at CARSAT, which is part of the French social security system. Outside work, I love painting, especially landscapes, because it helps me to relax. I also enjoy travelling in a campervan with my family.',
 follow:{q:'That sounds interesting. What do you like about the place where you live?', a:'I like it because the people are friendly and there is a lot to do. For example, I can visit museums or [walk in the countryside].'}},
{tab:'Your job', icon:'💼', star:true, time:'Now · present simple',
 q:'What do you do for a living, and what does your job involve?', fr:'Que faites-vous dans la vie, et en quoi consiste votre travail ?', also:'Tell me about your job.',
 start:['I work in…','My job involves checking…','I deal with…','For example, when…, I…'],
 a:'I work in administration at CARSAT. I check documents and I contact partner organisations. If some information is missing, I ask for it.',
 b:'I work in administration at CARSAT. My job involves checking company documents and communicating with partner organisations. For example, when some information is missing, I call or email the partner to ask for it. It’s important to be careful and organised.',
 follow:{q:'I don’t know CARSAT. What kind of organisation is it?', a:'It’s part of the French social security system. It deals with pensions and with health and safety at work.'}},
{tab:'A typical day', icon:'🕘', time:'Habits · present simple',
 q:'Could you describe a typical day at work?', fr:'Pouvez-vous décrire une journée de travail typique ?', also:'What do you usually do in the morning?',
 start:['I usually start at…','First, I…','Then, / After that,…','In the afternoon, I often…'],
 a:'I usually start at [half past eight]. First, I read my emails. Then I check documents. In the afternoon, I often call partners. I finish at about [five].',
 b:'I usually start at [half past eight]. First, I read my emails and decide what is urgent. After that, I check documents, and if something isn’t clear, I contact the partner. In the afternoon, I often finish files or join a meeting. I normally leave at about [five o’clock].',
 follow:{q:'And what did you do at work yesterday?', a:'Yesterday, I answered some emails and checked [several] files. I also spoke to a partner about a missing document.'}},
{tab:'How long…?', icon:'⏳', star:true, time:'Past until now · present perfect',
 q:'How long have you worked there?', fr:'Depuis combien de temps travaillez-vous là-bas ?', also:'How long have you been in your job?',
 start:['I’ve worked there for… years.','I’ve worked there since…','Before that, I worked…','I started in…'],
 a:'I’ve worked there for [ten] years. Before that, I worked [in another office].',
 b:'I’ve worked there for [ten] years, so I know the organisation quite well. I started in [2016]. Before that, I worked [in another office], where I learned to deal with customers. My job has changed a lot since then because we use more digital tools now.',
 follow:{q:'What has changed since you started?', a:'We’ve started using more digital tools. For example, we used to print a lot of documents, but now most of them are online.'}},
{tab:'What you like', icon:'👍', time:'Now · like + -ing',
 q:'What do you like most about your job?', fr:'Qu’est-ce que vous aimez le plus dans votre travail ?', also:'What is the most interesting part of your job?',
 start:['What I like most is…','I enjoy + -ing…','…because…','For example,…'],
 a:'What I like most is helping people. I also enjoy working with documents because I’m organised.',
 b:'What I like most is finding a solution when a file isn’t complete. I enjoy it because it’s useful: the partner is happy and the file can move forward. I also like learning new things, for example how to use a new program.',
 follow:{q:'Is there anything you would like to change?', a:'I’d like to use English a little more often, because I’d feel more confident on the phone.'}},
{tab:'Your English', icon:'🇬🇧', star:true, time:'Now + future · to / so that',
 q:'Why are you learning English?', fr:'Pourquoi apprenez-vous l’anglais ?', also:'Do you use English at work?',
 start:['I’m learning English to…','I’d like to be able to…','I’ve been learning English for…','It’s useful when…'],
 a:'I’m learning English to feel more confident. I don’t use it every day at work, but it’s useful for travelling and for speaking to people.',
 b:'I’m learning English mainly to feel more confident when I speak. I don’t use it every day at work, but I’d like to be able to answer an English-speaking partner without stress. It’s also very useful when I travel. I’ve made a lot of progress since I started, especially in speaking.',
 follow:{q:'What do you find difficult in English, and what is easier now?', a:'Understanding people who speak fast is still difficult. Talking about my life is easier now because I practise it regularly.'}},
{tab:'Free time', icon:'🎨', time:'Habits · present simple',
 q:'What do you enjoy doing in your free time?', fr:'Qu’aimez-vous faire pendant votre temps libre ?', also:'What do you do at the weekend?',
 start:['I really enjoy + -ing…','I usually… at the weekend.','I’ve painted since…','It helps me to…'],
 a:'I really enjoy painting and drawing. I usually paint at the weekend. I also go swimming with my daughter.',
 b:'I really enjoy painting, especially landscapes. I’ve loved drawing since I was a child, and it helps me to relax after work. At the weekend, I also go swimming with my daughter, and sometimes we eat out afterwards.',
 follow:{q:'What did you do last weekend?', a:'Last weekend, I [went swimming with my daughter]. After that, we [had lunch at an Asian restaurant]. On Sunday, I [painted at home].'}},
{tab:'A trip', icon:'🚐', star:true, time:'Finished past · past simple',
 q:'Tell me about a trip that you enjoyed.', fr:'Parlez-moi d’un voyage que vous avez aimé.', also:'Where did you go for your last holiday?',
 start:['We travelled around…','We stayed in…','The weather was…','The best moment was when…'],
 a:'We travelled around France in a campervan for a month. We also rented a house and our children came. The weather was good. I loved the freedom.',
 b:'We spent about a month travelling around France in a campervan. We also rented a house so that our children could join us. What I loved was the freedom: we could stop when we wanted. While we were travelling, I [painted a few landscapes]. It was a wonderful trip because we spent a lot of time together.',
 follow:{q:'Would you prefer a campervan or a hotel next time?', a:'I’d prefer a campervan because it’s more flexible than a hotel. A hotel is more comfortable, but I like my freedom.'}},
{tab:'A problem you solved', icon:'🧩', time:'Finished past · past simple',
 q:'Can you tell me about a small problem you solved at work?', fr:'Pouvez-vous me parler d’un petit problème que vous avez résolu au travail ?', also:'Tell me about a time when you helped someone.',
 start:['One day,…','The problem was that…','So I called… / I asked…','In the end,…'],
 a:'One day, a document was missing from a file. I called the partner and explained the problem. She sent the document by email. In the end, the file was complete.',
 b:'One day, I was checking a file when I noticed that a signature was missing. I called the partner, explained the problem politely and asked for a new copy by the end of the day. She sent it an hour later, so we met the deadline. I learned that a short phone call is sometimes faster than five emails!',
 follow:{q:'What did you learn from that experience?', a:'I learned that it’s important to check everything early and to communicate clearly.'}},
{tab:'Your plans', icon:'🔭', time:'Future · going to / I’d like to',
 q:'What are your plans for the next few months?', fr:'Quels sont vos projets pour les prochains mois ?', also:'What are you going to do for your next holiday?',
 start:['I’m going to…','I’m planning to…','I’d like to…','If I can, I’ll…'],
 a:'I’m going to continue my English lessons. I’m also going to paint more. Next summer, I’d like to visit [Scotland].',
 b:'First, I’m going to continue my English lessons because I don’t want to lose what I’ve learned. I’m also planning to finish some paintings. Next summer, I’d like to go to [Scotland] in the campervan. If the weather is good, I’ll paint some landscapes there.',
 follow:{q:'Why did you choose that destination?', a:'Because the landscapes are beautiful and I can practise my English there.'}}
];

// ---------- PART 2 · ROLE-PLAYS ----------
// e = the evaluator's line · goal / fr = what to do · s = how to start · twist = the surprise
const scenarios = [
{tab:'Ask for training', icon:'💻', star:true, role:'Sam, from the IT department',
 text:'You have a new computer program at work and you don’t know how to use it. Call the IT department and ask for a day’s training.',
 fr:'Vous avez un nouveau logiciel et ne savez pas l’utiliser. Appelez le service informatique pour demander une journée de formation.',
 words:[['training','formation'],['a beginner','un débutant'],['the basics','les bases'],['in the meantime','en attendant']],
 turns:[
 {e:'Hello, IT department, Sam speaking. How can I help you?', goal:'Say who you are and why you are calling.', fr:'Présentez-vous et dites pourquoi vous appelez.', s:'Hello Sam, this is… I’m calling because…',
  a:'Hello Sam, this is Frankie from administration. I’m calling because we have a new program and I don’t know how to use it.',
  b:'Hello Sam, this is Frankie from the administration team. I’m calling about the new program we started using last week. I’ve tried to use it, but I haven’t had any training yet.'},
 {e:'I see. What exactly do you need?', goal:'Ask politely for a day’s training.', fr:'Demandez poliment une journée de formation.', s:'Would it be possible to…? / I’d like…',
  a:'I’d like a training day, please. Is that possible?',
  b:'Would it be possible to organise a day’s training? I need to learn how to search for a file and how to add a document.'},
 {e:'Have you used a similar program before?', goal:'Answer, and add one detail.', fr:'Répondez et ajoutez un détail.', s:'Yes, I have. / No, I haven’t. I…',
  a:'No, I haven’t. I’m a beginner with this program.',
  b:'Yes, I have. I used a similar program for a few years, but this one is quite different. I can open a file, but I can’t save my changes.'},
 {twist:true, e:'I’m afraid the training is full this month. The next session is in six weeks.', goal:'React politely and suggest another solution.', fr:'Réagissez poliment et proposez une autre solution.', s:'Oh, I see. In that case, could…?',
  a:'Oh, I see. That’s a long time. Could I have a short lesson online, please?',
  b:'Oh, I see. That’s quite late for me because I use the program every day. In that case, could someone show me the basics online? Or is there a guide I could read in the meantime?'},
 {e:'All right. I could show you the basics online on Thursday at ten. Does that suit you?', goal:'Accept, confirm the details and say thank you.', fr:'Acceptez, confirmez les détails et remerciez.', s:'Yes, that’s perfect. So, to confirm…',
  a:'Yes, that’s perfect. So, Thursday at ten, online. Thank you for your help. Goodbye!',
  b:'Yes, that suits me perfectly. So, to confirm: Thursday at ten, online. Could you send me the link by email, please? Thank you very much for your help, Sam.'}]},
{tab:'Missing information', icon:'📄', star:true, role:'Ms Carter, from a partner company',
 text:'You received a form from a partner, but the company’s reference number is missing. Call Ms Carter. You need the number by Friday.',
 fr:'Il manque le numéro de référence sur un formulaire. Appelez Mme Carter. Il vous faut ce numéro d’ici vendredi.',
 words:[['a form','un formulaire'],['missing','manquant'],['by Friday','d’ici vendredi'],['@ = at · . = dot','@ · point']],
 turns:[
 {e:'Good morning, Anna Carter speaking.', goal:'Introduce yourself and say why you are calling.', fr:'Présentez-vous et dites pourquoi vous appelez.', s:'Good morning, Ms Carter. This is… I’m calling about…',
  a:'Good morning, Ms Carter. This is Frankie from CARSAT. I’m calling about your form.',
  b:'Good morning, Ms Carter. This is Frankie from the administration team at CARSAT. I’m calling about the form you sent us on Monday.'},
 {e:'Oh, is there a problem with it?', goal:'Explain the problem.', fr:'Expliquez le problème.', s:'Yes, a small one. …is missing.',
  a:'Yes, a small problem. The reference number is missing.',
  b:'Yes, just a small one. I’ve checked the form and everything is fine, but the reference number is missing.'},
 {e:'I see. What would you like me to do?', goal:'Ask for the number and give the deadline.', fr:'Demandez le numéro et donnez le délai.', s:'Could you send me… by…?',
  a:'Could you send me the number by Friday, please?',
  b:'Could you send me the number by Friday, please? We can’t finish the file without it.'},
 {twist:true, e:'That’s strange. I think I sent it last week.', goal:'Stay polite. Say you don’t have it and ask again.', fr:'Restez polie. Dites que vous ne l’avez pas reçu et redemandez-le.', s:'I’m sorry, but I haven’t received…',
  a:'I’m sorry, but I haven’t received it. Could you send it again, please?',
  b:'I’m sorry about that. I’ve looked in my emails, but I haven’t received it. Would you mind sending it again? Maybe there was a mistake in the address.'},
 {e:'Of course. What’s your email address?', goal:'Give an email address slowly, confirm and say thank you.', fr:'Donnez une adresse e-mail lentement, confirmez et remerciez.', s:'It’s… at… dot… So, you’ll send…',
  a:'It’s frankie, at, example, dot, com. Thank you for your help. Goodbye!',
  b:'It’s frankie, at, example, dot, com. Frankie is F, R, A, N, K, I, E. So, you’ll send me the number by Friday, and I’ll confirm when I receive it. Thank you very much for your help.'}]},
{tab:'Change a meeting', icon:'📅', star:true, role:'Tom, an English-speaking colleague',
 text:'You have a meeting with Tom on Tuesday at 2 p.m., but you can’t go. Call him, apologise and find a new time.',
 fr:'Vous avez une réunion avec Tom mardi à 14 h, mais vous ne pouvez pas y aller. Appelez-le, excusez-vous et trouvez un autre créneau.',
 words:[['I can’t make it','je ne peux pas venir'],['to move a meeting','déplacer une réunion'],['Does… suit you?','Est-ce que… vous convient ?'],['instead','à la place']],
 turns:[
 {e:'Hi, Tom speaking. How are you?', goal:'Greet him and say why you are calling.', fr:'Saluez-le et dites pourquoi vous appelez.', s:'Hi Tom, I’m fine, thank you. I’m calling about…',
  a:'Hi Tom, I’m fine, thank you. And you? I’m calling about our meeting on Tuesday.',
  b:'Hi Tom, I’m very well, thanks. How are you? I’m calling about our meeting on Tuesday afternoon.'},
 {e:'I’m fine, thanks. Is everything OK for Tuesday?', goal:'Apologise and give a short reason.', fr:'Excusez-vous et donnez une raison courte.', s:'I’m sorry, but I can’t make it because…',
  a:'I’m sorry, but I can’t come on Tuesday because I have another appointment.',
  b:'I’m really sorry, but I can’t make it on Tuesday. I have another appointment at the same time. Could we move our meeting?'},
 {e:'No problem. When are you free?', goal:'Offer two possible times.', fr:'Proposez deux créneaux.', s:'I’m free on… or on…',
  a:'I’m free on Wednesday morning or on Thursday at three.',
  b:'I’m free on Wednesday morning or on Thursday at three. Which one suits you best?'},
 {twist:true, e:'I’m sorry, I’m on holiday from Wednesday. I’m back next Monday.', goal:'React and suggest a new solution.', fr:'Réagissez et proposez une nouvelle solution.', s:'No problem. In that case, how about…?',
  a:'No problem. In that case, how about next Monday at ten?',
  b:'Lucky you! In that case, how about next Monday at ten? Or we could have a short video call tomorrow if it’s urgent.'},
 {e:'Next Monday at ten is perfect. Do I need to bring anything?', goal:'Answer, confirm the new time and finish politely.', fr:'Répondez, confirmez le nouveau créneau et terminez poliment.', s:'Yes, could you bring…? So, we’ll meet…',
  a:'Yes, please bring the last report. So, see you next Monday at ten. Have a good holiday!',
  b:'Yes, could you bring the last report, please? So, we’ll meet next Monday at ten. I’ll send you a new invitation. Thank you for being flexible, and enjoy your holiday!'}]},
{tab:'Welcome a visitor', icon:'🧑‍🦽', role:'Mr Lewis, a visitor who uses a wheelchair',
 text:'You welcome Mr Lewis, an English-speaking visitor who uses a wheelchair. His meeting is at ten on the second floor.',
 fr:'Vous accueillez M. Lewis, un visiteur anglophone en fauteuil roulant. Sa réunion est à 10 h au deuxième étage.',
 words:[['the lift','l’ascenseur'],['the ground floor','le rez-de-chaussée'],['accessible toilets','toilettes accessibles'],['on your left','à votre gauche']],
 turns:[
 {e:'Good morning. My name is David Lewis. I have a meeting at ten.', goal:'Welcome him and offer something.', fr:'Accueillez-le et proposez quelque chose.', s:'Good morning, Mr Lewis. Welcome! Would you like…?',
  a:'Good morning, Mr Lewis. Welcome! Would you like a coffee?',
  b:'Good morning, Mr Lewis, and welcome. You’re a little early, so would you like a coffee or some water while you wait?'},
 {e:'No, thank you. Where is the meeting room?', goal:'Give simple directions.', fr:'Donnez des indications simples.', s:'It’s on the… floor. The lift is…',
  a:'It’s on the second floor. The lift is on your left.',
  b:'It’s on the second floor. The lift is at the end of the corridor, on your left. When you come out, the room is opposite you.'},
 {twist:true, e:'Excuse me, but there is a sign on the lift. It says it’s out of order.', goal:'Apologise and find a solution.', fr:'Excusez-vous et trouvez une solution. (out of order = en panne)', s:'I’m so sorry. I’ll… / We can…',
  a:'I’m so sorry. We can have the meeting on the ground floor. I’ll ask my colleague.',
  b:'I’m so sorry about that. Don’t worry, there’s a free meeting room here on the ground floor. I’ll call my colleagues and ask them to come down.'},
 {e:'Thank you, that’s very kind. How long do I have to wait?', goal:'Give a time and reassure him.', fr:'Donnez une durée et rassurez-le.', s:'It will take about…',
  a:'About five minutes. You can wait here.',
  b:'It will only take about five minutes. You can wait here, and I’ll come back as soon as the room is ready.'},
 {e:'Perfect. And where are the accessible toilets, please?', goal:'Give directions and offer more help.', fr:'Indiquez le chemin et proposez votre aide.', s:'They’re… Let me know if…',
  a:'They’re next to reception, on the right. Do you need anything else?',
  b:'They’re just next to reception, on the right. Please let me know if you need anything else. Enjoy your meeting!'}]},
{tab:'A fire drill', icon:'🚨', role:'An English-speaking visitor',
 text:'You are with some English-speaking visitors. There is a fire drill this morning at eleven. Explain what to do.',
 fr:'Vous êtes avec des visiteurs anglophones. Il y a un exercice d’évacuation à 11 h. Expliquez les consignes.',
 words:[['a fire drill','un exercice d’évacuation'],['the stairs','les escaliers'],['the meeting point','le point de rassemblement'],['you mustn’t','il ne faut pas / interdit']],
 turns:[
 {e:'Good morning! Is there anything we need to know before we start?', goal:'Tell them about the fire drill.', fr:'Informez-les de l’exercice.', s:'Yes. There’s… at…',
  a:'Yes. There’s a fire drill at eleven. You’ll hear an alarm.',
  b:'Yes, there is. We’re going to have a fire drill at eleven this morning. You’ll hear an alarm, but don’t worry: it’s only a practice.'},
 {e:'What do we have to do when we hear the alarm?', goal:'Give two clear instructions.', fr:'Donnez deux consignes claires.', s:'You have to… You mustn’t…',
  a:'You have to leave the room and take the stairs. You mustn’t use the lift.',
  b:'You have to leave the room calmly and follow me. We’ll take the stairs. You mustn’t use the lift, even if you’re tired!'},
 {e:'I see. And where do we go?', goal:'Explain where the meeting point is.', fr:'Expliquez où est le point de rassemblement.', s:'The meeting point is…',
  a:'We go outside. The meeting point is in the car park.',
  b:'We go outside to the meeting point. It’s in the car park, in front of the main entrance. Please stay with the group.'},
 {twist:true, e:'What if I forget my bag? Can I go back and get it?', goal:'Say no politely and explain why.', fr:'Refusez poliment et expliquez pourquoi.', s:'I’m sorry, but you can’t… because…',
  a:'No, I’m sorry. You can’t go back because it’s dangerous in a real fire.',
  b:'I’m afraid you can’t go back for it. In a real fire, it would be too dangerous. You can get your bag after the drill.'},
 {e:'OK, that’s clear. How long will it take?', goal:'Give a time and check that everyone understands.', fr:'Donnez une durée et vérifiez que tout est compris.', s:'It will take about… Do you have…?',
  a:'It will take about fifteen minutes. Do you have any questions?',
  b:'It will take about fifteen minutes, and then we’ll come back here. Is everything clear, or do you have any other questions?'}]},
{tab:'A shared file', icon:'🗂️', role:'Emma, an English-speaking colleague',
 text:'Emma, an English-speaking colleague, calls you. She can’t open a shared file, and you have an online meeting together in an hour.',
 fr:'Emma, une collègue anglophone, vous appelle : elle n’arrive pas à ouvrir un fichier partagé, et vous avez une réunion en ligne dans une heure.',
 words:[['a shared file','un fichier partagé'],['to give access','donner l’accès'],['to check','vérifier'],['a link','un lien']],
 turns:[
 {e:'Hi, it’s Emma. I can’t open the shared file. Can you help me?', goal:'Offer help and ask a question.', fr:'Proposez votre aide et posez une question.', s:'Of course. What can you see…?',
  a:'Hi Emma. Of course. What can you see on your screen?',
  b:'Hi Emma. Yes, of course. What happens when you click on the link? Is there a message?'},
 {e:'It says that I don’t have permission.', goal:'Say what you will do and ask for her email address.', fr:'Dites ce que vous allez faire et demandez son adresse.', s:'No problem. I’ll… Which email address…?',
  a:'No problem. I’ll give you access. What’s your email address?',
  b:'Ah, I see. I’ll give you access now. Which email address do you use for work?'},
 {e:'It’s emma at example dot com. Ah, it’s open now! What should I look at?', goal:'Tell her what to check.', fr:'Dites-lui ce qu’il faut vérifier.', s:'Could you check…, please?',
  a:'Great! Could you check the dates on page two, please?',
  b:'Great! Could you check the dates on page two, please? If something is wrong, you can write a comment in the file.'},
 {twist:true, e:'Oh, the file is very long, and I only have ten minutes.', goal:'Reassure her and make the task easier.', fr:'Rassurez-la et simplifiez la tâche.', s:'Don’t worry. You only need to…',
  a:'Don’t worry. You only need to read page two. I’ll check the other pages.',
  b:'Don’t worry, you don’t have to read everything. Just look at page two, and I’ll check the rest before the meeting.'},
 {e:'Thank you! So, what are we going to talk about in the meeting?', goal:'Say what is planned, confirm the time and finish.', fr:'Dites ce qui est prévu, confirmez l’heure et terminez.', s:'We’re going to talk about…',
  a:'We’re going to talk about the dates and the next steps. See you online in an hour!',
  b:'We’re going to talk about the new dates, and then we’ll decide who does what. So, see you online in an hour. Call me if you have another problem!'}]}
];

// ---------- PART 3 · DISCUSSION ----------
const recipe = [
['1','My opinion','In my opinion,… / Personally, I think…','À mon avis…'],
['2','My reason','…because… / The main reason is that…','…parce que…'],
['3','My example','For example, in my job,…','Par exemple, dans mon travail…'],
['4','The other side','However,… / On the other hand,…','Cependant… / D’un autre côté…']
];
const topics = [
{tab:'Working from home', icon:'🏠', star:true, q:'What do you think about working from home?', fr:'Que pensez-vous du télétravail ?',
 plus:[['save time','gagner du temps'],['less travel','moins de trajets'],['quiet, easier to concentrate','calme, plus facile de se concentrer']], minus:[['feel alone','se sentir seul'],['miss your colleagues','ses collègues nous manquent'],['technical problems','problèmes techniques']],
 a:'In my opinion, working from home is a good idea because you save time. For example, you don’t have to drive to the office. However, some people feel alone at home.',
 b:'Personally, I think working from home is a good solution for one or two days a week. The main reason is that you save time and it’s easier to concentrate. For example, checking a long document is easier in a quiet place. On the other hand, it’s important to see your colleagues, because some problems are easier to solve face to face.',
 follow:[{q:'Is it a good solution for every job?', a:'No, I don’t think so. For example, a nurse or a shop assistant can’t work from home. It depends on the job.'},{q:'If a company wants to start, what does it need to think about?', a:'It needs to give people good equipment and clear rules. For example, everyone should know which days they can work from home.'}]},
{tab:'Online or face to face?', icon:'🖥️', star:true, q:'More and more services are online. Is that a good thing for customers?', fr:'De plus en plus de services sont en ligne. Est-ce une bonne chose pour les usagers ?',
 plus:[['available all day','disponible toute la journée'],['faster','plus rapide'],['no need to travel','pas besoin de se déplacer']], minus:[['difficult for some people','difficile pour certains'],['no human contact','pas de contact humain'],['no internet access','pas d’accès à Internet']],
 a:'I think it’s a good thing because it’s fast. For example, you can send a document from home. However, it’s difficult for some older people. They need to speak to a person.',
 b:'In my opinion, online services are very practical because you can use them at any time. For example, it only takes a few minutes to send a document. However, not everyone is comfortable with computers, so I think we should keep both: a website for simple things, and a real person for more complicated questions.',
 follow:[{q:'How can we help people who don’t like computers?', a:'We could offer short lessons, or give them a phone number. I think it’s important that they can talk to a real person.'},{q:'Do you prefer to phone or to write an email?', a:'It depends on the situation. I prefer email for details, but a phone call is faster if it’s urgent.'}]},
{tab:'Online meetings', icon:'🎥', q:'Are online meetings better than face-to-face meetings?', fr:'Les réunions en ligne sont-elles meilleures que les réunions en présentiel ?',
 plus:[['cheaper','moins cher'],['easy to organise','facile à organiser'],['people can join from anywhere','on peut participer de partout']], minus:[['less natural','moins naturel'],['a bad connection','une mauvaise connexion'],['harder to get to know people','plus difficile de faire connaissance']],
 a:'I think online meetings are good for short meetings because they’re easy to organise. But I prefer meeting people face to face. It’s more natural, for example when you meet someone for the first time.',
 b:'I think it depends on the meeting. Online meetings are cheaper and easier to organise, so they’re perfect for a quick update. However, I’d rather meet face to face for the first time, because it’s easier to get to know someone. For example, people often talk more freely during a coffee break.',
 follow:[{q:'What makes a good meeting, in your opinion?', a:'A good meeting is short and clear. Everyone should know the topic before it starts, and everyone should be able to speak.'},{q:'Have you ever had a technical problem in an online meeting?', a:'Yes, I have. Once, [the sound didn’t work], so I [left the meeting and joined again]. After that, everything was fine.'}]},
{tab:'Green at work', icon:'🌱', q:'What can companies do to protect the environment?', fr:'Que peuvent faire les entreprises pour protéger l’environnement ?',
 plus:[['print less','imprimer moins'],['recycle paper','recycler le papier'],['share cars','covoiturer'],['turn off the lights','éteindre les lumières']], minus:[['it takes time','cela prend du temps'],['it can be expensive','cela peut coûter cher'],['habits are hard to change','les habitudes sont difficiles à changer']],
 a:'I think companies can do simple things. For example, they can print less and recycle paper. People can also share cars. It isn’t difficult, but we have to change our habits.',
 b:'In my opinion, small actions are a good start because everybody can take part. For example, offices can print less, recycle paper and turn off the computers at night. Companies could also help people to share cars. However, it takes time to change habits, so it’s important to explain why we’re doing it.',
 follow:[{q:'What do you do at home to help the environment?', a:'At home, I [recycle and try not to waste food]. I also [walk when the distance is short].'},{q:'Should companies make rules, or should people decide for themselves?', a:'I think a few simple rules are useful, but people should understand the reason. If they understand, they’ll follow the rules.'}]},
{tab:'Training at work', icon:'🎓', q:'Is it important to continue learning during your career?', fr:'Est-il important de continuer à se former tout au long de sa carrière ?',
 plus:[['learn new tools','apprendre de nouveaux outils'],['feel more confident','se sentir plus sûr de soi'],['stay motivated','rester motivé']], minus:[['it takes time','cela prend du temps'],['it can be tiring','cela peut être fatigant'],['you need to practise','il faut pratiquer']],
 a:'Yes, I think it’s very important because jobs change. For example, we have to use new computer programs. I’m learning English now, and I feel more confident.',
 b:'Yes, I think it’s essential, because our jobs are changing quickly. For example, I’ve had to learn how to use several new tools. I’ve also been taking English lessons, and I feel much more confident than before. On the other hand, learning takes time, so companies should give people time to practise.',
 follow:[{q:'Do you prefer learning alone or with a teacher?', a:'I prefer learning with a teacher because I can ask questions and speak. But I also like practising alone at home.'},{q:'What would you like to learn next?', a:'I’d like to continue with English, and I’d also like to learn a new painting technique.'}]}
];

// ---------- RESCUE PHRASES ----------
const rescue = [
['🔁','You didn’t hear','Sorry, could you repeat that, please?','Pardon, pourriez-vous répéter ?'],
['🐢','It was too fast','Could you speak a little more slowly, please?','Pourriez-vous parler un peu plus lentement ?'],
['❓','You don’t know a word','Sorry, what does that word mean?','Que veut dire ce mot ?'],
['✅','You want to check','Do you mean my job now, or my job before?','Vous voulez dire mon travail actuel ou le précédent ?'],
['⏸️','You need time','That’s a good question. Let me think for a second.','Bonne question. Laissez-moi réfléchir un instant.'],
['🧩','You forgot a word','I don’t know the word in English, but it’s something you use to…','Je ne connais pas le mot, mais c’est quelque chose qui sert à…'],
['🛠️','You made a mistake','Sorry, I mean…','Pardon, je veux dire…'],
['🤷','You have no opinion','I’ve never really thought about it, but I think…','Je n’y ai jamais vraiment réfléchi, mais je pense que…']
];

// ---------- QUICK REFLEXES: prompt|option|option|option|correct index|why ----------
const reflexes = [
['🎧 Which time is it?','Listen to the question, then choose the best way to start your answer.',true,[
'How long have you worked there?|I work there since ten years.|I’ve worked there for ten years.|I worked there since ten years.|1|“How long have you…?” → I’ve … for (a period) or since (a date).',
'What did you do last weekend?|I went swimming.|I go swimming.|I’m going to swim.|0|“did” + last weekend → past simple.',
'What are you going to do next summer?|I visited Scotland.|I visit Scotland every year.|I’m going to visit Scotland.|2|“are you going to” → I’m going to + verb.',
'What does your job involve?|It involves checking documents.|It involved to check documents.|I’m involving documents.|0|“does” → present simple: it involves + -ing.',
'Have you ever been to England?|Yes, I did. I’ve been last year.|Yes, I have. I went there last year.|Yes, I am. I go there last year.|1|“Have you…?” → Yes, I have. Then use the past simple for the date.',
'What would you do with more free time?|I painted more.|I paint more.|I’d paint more.|2|“would you” → I’d (I would) + verb.']],
['🛟 What do you say?','Choose the most natural and polite reaction.',false,[
'The evaluator speaks too fast.|Speak slowly!|Could you speak a little more slowly, please?|I don’t understand you.|1|Could you…, please? is polite and shows good interaction.',
'You need a few seconds before you answer.|Let me think for a second.|Wait!|I don’t know. Next question.|0|This phrase gives you time, and you are still speaking English.',
'You don’t know the word “lift”.|I stop because I don’t have the word.|It’s an ascenseur.|It’s a machine that takes you to the second floor.|2|Explain the word. The evaluator will understand, and you keep talking.',
'Role-play: “There are no places this month.”|OK, goodbye.|That’s not possible!|I see. In that case, could I join the next session?|2|React, stay polite, then suggest a solution.',
'You are not sure you understood the question.|Do you mean my job now?|Yes.|Pardon me, again?|0|Check with “Do you mean…?”. Don’t just guess.',
'End of the interview.|It’s finished?|Thank you for your time. Have a nice day!|Bye, I was bad.|1|Finish with confidence and a smile.']],
['🇫🇷 French traps','Choose the natural English sentence.',false,[
'Je suis d’accord avec vous.|I am agree with you.|I agree with you.|I’m agreed with you.|1|Agree is a verb: I agree. There is no “am”.',
'Ça dépend de la situation.|It depends on the situation.|It depends of the situation.|It’s depending the situation.|0|Depend is followed by on.',
'J’ai suivi une formation.|I did a formation.|I followed a formation.|I did a training course.|2|Une formation = a training course, or training.',
'Actuellement, je travaille sur un dossier.|I’m currently working on a file.|Actually, I work on a file.|In this actual moment, I work a file.|0|Actuellement = currently, at the moment. Actually = en fait.',
'J’assiste à des réunions.|I assist at meetings.|I attend meetings.|I assist meetings.|1|Assister à = to attend. Assist = aider.',
'J’ai besoin d’informations.|I need some informations.|I need an information.|I need some information.|2|Information is uncountable: no -s and no “an”.']]
];

const factLabels = ['Who I am and my job','How long / since when','One example at work','One trip or hobby','One plan for the future'];
const criteria = [
['Vocabulary','I found words, or I explained them.','rescue','Say the “You forgot a word” phrase, then describe three objects on your desk.'],
['Grammar','I used the right time: now, past or future.','rescue','Do “Which time is it?” once more.'],
['Fluency','I gave answers of two or three sentences.','about','Take one question and use A·R·E: answer, reason, example.'],
['Pronunciation','I spoke clearly and not too fast.','about','Listen to one model, then say it sentence by sentence.'],
['Interaction','I reacted, asked questions or asked for help.','scenarios','Replay one role-play and look at the ⚡ line.']
];
const feedbackItems = [['ready','I feel ready to speak'],['useful','The situations were useful'],['level','The level was right for me']];

/* =====================================================================
   APP
   ===================================================================== */
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
const html = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const slots = value => html(value).replace(/\[(.+?)\]/g, '<span class="slot">$1</span>');
const spoken = value => String(value).replace(/[\[\]]/g, '');
const KEY = 'speakeasy-frankie-cloe-oral-v1';
let saved = {};
try { saved = JSON.parse(localStorage.getItem(KEY)) || {}; } catch {}
const state = {scores:{}, drafts:{}, done:{}, checks:{}, ratings:{}, ...saved};
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch {} };
const shuffle = list => { const copy = [...list]; for (let i = copy.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [copy[i], copy[j]] = [copy[j], copy[i]]; } return copy; };
const mmss = seconds => Math.floor(seconds / 60) + ':' + String(Math.floor(seconds % 60)).padStart(2, '0');

const listen = (text, label = 'Listen', rate = '') => `<button class="listen" type="button" data-say="${html(spoken(text))}"${rate ? ` data-rate="${rate}"` : ''}>▶ ${html(label)}</button>`;
const fr = text => `<span class="fr" lang="fr">${html(text)}</span>`;
function models(item, open = false) {
  return `<details class="reference models"${open ? ' open' : ''}><summary>Show the models</summary><div class="model-grid">${[['A2+ · clear and direct', item.a], ['B1 · developed and connected', item.b]].map(([level, text]) =>
    `<article class="model"><b>${level}</b><p>${slots(text)}</p>${listen(text, 'Listen')}</article>`).join('')}</div></details>`;
}
// A question spoken by the evaluator. With "Hide the questions" on, the text stays hidden until you ask for it.
function evaluator(text, {french = '', role = 'Evaluator', hidden = state.listenfirst, twist = false} = {}) {
  return `<div class="bubble them${twist ? ' twist' : ''}"><span class="who">${twist ? '⚡ ' : ''}${html(role)}</span>
    <p class="line"${hidden ? ' hidden' : ''}>${html(text)}${french ? `<br>${fr(french)}` : ''}</p>
    <div class="actions">${listen(text, role === 'Evaluator' ? 'Hear the question' : 'Hear this line')}${hidden ? '<button type="button" data-reveal>Show the text</button>' : ''}</div></div>`;
}

// ---------- AUDIO ----------
// The voice is always chosen among the English voices, so a phone set to French does not read English with a French voice.
let voices = [];
const loadVoices = () => { voices = window.speechSynthesis ? window.speechSynthesis.getVoices() : []; };
if (window.speechSynthesis) { loadVoices(); window.speechSynthesis.addEventListener?.('voiceschanged', loadVoices); }
function pickVoice(lang) {
  const tag = voice => voice.lang.replace('_', '-').toLowerCase();
  const exact = voices.filter(voice => tag(voice) === lang.toLowerCase());
  const pool = exact.length ? exact : voices.filter(voice => tag(voice).startsWith('en'));
  return pool.find(voice => /natural|premium|enhanced|google|samantha|daniel|kate|serena|sonia/i.test(voice.name)) || pool[0];
}
const stopAudio = () => window.speechSynthesis?.cancel();
function hear(text, rate) {
  const feedback = $('#exam-audio-status') || $('#audio-status');
  feedback.textContent = '';
  if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) { feedback.textContent = 'Spoken audio is unavailable in this browser.'; return; }
  if (!voices.length) loadVoices();
  stopAudio();
  const lang = $('#accent').value;
  const voice = pickVoice(lang);
  if (voices.length && !voice) { feedback.textContent = 'No English voice was found on this device. Add one in your device’s language settings, or use another browser.'; return; }
  for (const sentence of text.replace(/([.!?])\s+(?=[A-Z])/g, '$1\n').split('\n')) {
    const speech = new SpeechSynthesisUtterance(sentence.trim());
    speech.lang = voice ? voice.lang.replace('_', '-') : lang;
    if (voice) speech.voice = voice;
    speech.rate = Number(rate || $('#speed').value);
    speech.onerror = event => { if (event.error !== 'canceled' && event.error !== 'interrupted') feedback.textContent = 'Audio could not start. Check that this browser has an English voice.'; };
    window.speechSynthesis.speak(speech);
  }
}

// ---------- RECORDER ----------
const recordings = new Map();
let active = null;
const recorder = id => `<div class="recorder" data-rec="${id}">${recorderInner(id)}</div>`;
function recorderInner(id, message = '') {
  if (active?.id === id) return `<button type="button" class="rec-stop" data-rec-stop>■ Stop</button><span class="rec-live"><span class="rec-dot" aria-hidden="true"></span> Recording <b data-rec-time>0:00</b></span>`;
  const take = recordings.get(id);
  const advice = !take ? '' : take.seconds < 8 ? 'Good start. Say it again and add a reason or an example.' : take.seconds <= 60 ? 'Good length. Did you give an answer, a reason and an example?' : 'Lots to say! In the exam, you can stop earlier and let the evaluator ask a question.';
  return `<button type="button" class="rec-start" data-rec-start>● ${take ? 'Record again' : 'Record my answer'}</button>
    ${take ? `<audio controls src="${take.url}"></audio><a class="rec-save" href="${take.url}" download="${id}.${take.ext}">↓ Save (${mmss(take.seconds)})</a><span class="rec-note">${advice}</span>` : ''}
    ${message ? `<span class="rec-note rec-error" role="alert">${html(message)}</span>` : ''}`;
}
const drawRecorder = (id, message) => $$(`[data-rec="${id}"]`).forEach(box => { box.innerHTML = recorderInner(id, message); });
async function startRecording(id) {
  await stopRecording();
  stopAudio();
  if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) { drawRecorder(id, 'Recording is not available here. You can still answer aloud.'); return; }
  let stream;
  try { stream = await navigator.mediaDevices.getUserMedia({audio:true}); }
  catch { drawRecorder(id, 'The microphone is blocked. Allow it in your browser, or simply answer aloud.'); return; }
  // The page may have moved on while the permission window was open.
  if (!$(`[data-rec="${id}"]`) || active) { stream.getTracks().forEach(track => track.stop()); return; }
  const chunks = [];
  const media = new MediaRecorder(stream);
  const take = {id, media, started:Date.now()};
  take.finished = new Promise(resolve => {
    media.ondataavailable = event => { if (event.data.size) chunks.push(event.data); };
    media.onstop = () => {
      clearInterval(take.timer);
      stream.getTracks().forEach(track => track.stop());
      const type = media.mimeType || 'audio/webm';
      const old = recordings.get(id);
      if (old) URL.revokeObjectURL(old.url);
      recordings.set(id, {url:URL.createObjectURL(new Blob(chunks, {type})), ext:type.includes('mp4') ? 'm4a' : type.includes('ogg') ? 'ogg' : 'webm', seconds:(Date.now() - take.started) / 1000});
      active = null;
      drawRecorder(id);
      resolve();
    };
  });
  active = take;
  media.start();
  drawRecorder(id);
  take.timer = setInterval(() => { const clock = $('[data-rec-time]'); if (clock) clock.textContent = mmss((Date.now() - take.started) / 1000); }, 250);
}
function stopRecording() {
  if (!active) return Promise.resolve();
  const take = active;
  if (take.media.state !== 'inactive') take.media.stop();
  return take.finished;
}

// ---------- TABS ----------
function drawTabs(kind, items, current) {
  $(`#${kind}-tabs`).innerHTML = items.map((item, i) => `<button type="button" data-tab="${kind}-${i}" aria-pressed="${i === current}">${item.star ? '<span class="star" title="Start here">★</span>' : ''}<span aria-hidden="true">${item.icon}</span> ${html(item.tab)}${state.done[`${kind}-${i}`] ? ' <span class="tab-count complete">✓</span>' : ''}</button>`).join('');
}
const doneButton = (kind, i) => `<button type="button" class="done-btn" data-done="${kind}-${i}" aria-pressed="${Boolean(state.done[`${kind}-${i}`])}">${state.done[`${kind}-${i}`] ? '✓ I can do this' : 'I can do this'}</button>`;
const nextButton = (kind, i, items) => i < items.length - 1 ? `<button type="button" class="primary" data-tab="${kind}-${i + 1}">Next: ${html(items[i + 1].tab)} →</button>` : '';

// ---------- PART 1 ----------
let aboutIndex = 0;
function renderAbout() {
  const i = aboutIndex, item = aboutQuestions[i];
  drawTabs('about', aboutQuestions, i);
  $('#about-panel').innerHTML = `${evaluator(item.q, {french:item.fr})}
    <p class="also">You may also hear: <b>${html(item.also)}</b> ${listen(item.also)}</p>
    <div class="answer-box"><p class="answer-title">🎙️ Your turn <span class="time-chip">⏱ ${html(item.time)}</span></p>
      <p class="starter-label">You can start with:</p><div class="chips">${item.start.map(text => `<span class="chip">${html(text)}</span>`).join('')}</div>
      <label for="kw-about-${i}">My key words <small>(no full sentences)</small></label><input id="kw-about-${i}" type="text" data-draft="kw-about-${i}" value="${html(state.drafts[`kw-about-${i}`] || '')}" autocomplete="off">
      ${recorder('about-' + i)}</div>
    ${models(item)}
    <details class="reference"><summary>Answer the follow-up question</summary><div class="follow-body">${evaluator(item.follow.q)}${recorder('about-follow-' + i)}
      <details class="mini"><summary>Show a possible answer</summary><p>${slots(item.follow.a)} ${listen(item.follow.a)}</p></details></div></details>
    <div class="actions panel-actions">${doneButton('about', i)}${nextButton('about', i, aboutQuestions)}</div>`;
}

// ---------- PART 2 ----------
let scenarioIndex = 0, turnIndex = 0;
function turnMarkup(scenario, si, ti) {
  const turn = scenario.turns[ti];
  return `${evaluator(turn.e, {role:scenario.role, twist:turn.twist})}
    <div class="answer-box"><p class="answer-title">🎙️ Your turn <span class="time-chip">${ti + 1} of ${scenario.turns.length}</span></p>
      <p><b>${html(turn.goal)}</b><br>${fr(turn.fr)}</p>
      <details class="mini"><summary>Help me start</summary><p><span class="chip">${html(turn.s)}</span></p></details>
      ${recorder(`scenario-${si}-${ti}`)}</div>
    ${models(turn)}`;
}
function renderScenario() {
  const i = scenarioIndex, item = scenarios[i], last = turnIndex >= item.turns.length;
  drawTabs('scenario', scenarios, i);
  $('#scenario-panel').innerHTML = `<div class="prompt situation"><h3>${item.icon} ${html(item.tab)}</h3><p>${html(item.text)}</p><p>${fr(item.fr)}</p>
      <p class="small-note">The evaluator plays <b>${html(item.role)}</b>.</p><div class="chips">${item.words.map(([en, french]) => `<span class="chip">${html(en)} <span class="fr" lang="fr">· ${html(french)}</span></span>`).join('')}</div></div>
    ${turnIndex ? `<details class="reference"><summary>The conversation so far</summary><div class="follow-body">${item.turns.slice(0, turnIndex).map(turn => `<div class="bubble them${turn.twist ? ' twist' : ''}"><span class="who">${html(item.role)}</span><p class="line">${html(turn.e)}</p></div><div class="bubble me"><span class="who">You · example</span><p class="line">${slots(turn.a)}</p></div>`).join('')}</div></details>` : ''}
    ${last ? `<div class="prompt finish"><h3>🎉 You finished the conversation!</h3><p>Now do it again without the help or the models. Check three things:</p><ul><li>Did I say who I am and why I’m calling or helping?</li><li>Did I suggest a solution for the ⚡ surprise?</li><li>Did I confirm the details and finish politely?</li></ul></div>` : turnMarkup(item, i, turnIndex)}
    <div class="actions panel-actions">${turnIndex ? '<button type="button" data-turn="-1">← Back</button>' : ''}
      ${last ? `<button type="button" data-turn="restart">↺ Play it again</button>${doneButton('scenario', i)}${nextButton('scenario', i, scenarios)}` : `<button type="button" class="primary" data-turn="1">${turnIndex === item.turns.length - 1 ? 'Finish the conversation' : 'Next line'} →</button>`}</div>`;
}

// ---------- PART 3 ----------
let topicIndex = 0;
function renderOpinion() {
  const i = topicIndex, item = topics[i];
  drawTabs('opinion', topics, i);
  const ideas = (title, list) => `<div class="rule-card"><h5>${title}</h5><ul>${list.map(([en, french]) => `<li>${html(en)} ${fr('· ' + french)}</li>`).join('')}</ul></div>`;
  $('#opinion-panel').innerHTML = `${evaluator(item.q, {french:item.fr})}
    <details class="reference"><summary>I need some ideas</summary><div class="rule-cards">${ideas(i === 3 ? '💚 What they can do' : '👍 For', item.plus)}${ideas(i === 3 ? '🤔 What is difficult' : '👎 Against', item.minus)}</div></details>
    <div class="answer-box"><p class="answer-title">🎙️ Your turn <span class="time-chip">Four sentences</span></p>
      <label for="kw-opinion-${i}">My key words <small>(opinion · reason · example · other side)</small></label><input id="kw-opinion-${i}" type="text" data-draft="kw-opinion-${i}" value="${html(state.drafts[`kw-opinion-${i}`] || '')}" autocomplete="off">
      ${recorder('opinion-' + i)}</div>
    ${models(item)}
    <details class="reference"><summary>The evaluator continues the discussion</summary><div class="follow-body">${item.follow.map((follow, j) => `${evaluator(follow.q)}${recorder(`opinion-follow-${i}-${j}`)}<details class="mini"><summary>Show a possible answer</summary><p>${slots(follow.a)} ${listen(follow.a)}</p></details>`).join('')}
      <p class="also">Give the question back: <b>And you, what do you think?</b> ${listen('And you, what do you think?')}</p></div></details>
    <div class="actions panel-actions">${doneButton('opinion', i)}${nextButton('opinion', i, topics)}</div>`;
}

// ---------- RESCUE + REFLEXES ----------
function renderRescue() {
  $('#opinion-recipe').innerHTML = `<div class="recipe-row">${recipe.map(([n, title, phrase, french]) => `<div class="recipe-step"><span class="step-no">${n}</span><b>${html(title)}</b><em>${html(phrase)}</em>${fr(french)}</div>`).join('')}</div>`;
  $('#rescue-list').innerHTML = rescue.map(([icon, when, phrase, french]) => `<article class="rescue-card"><span class="rescue-icon" aria-hidden="true">${icon}</span><div><small>${html(when)}</small><b>${html(phrase)}</b>${fr(french)}${listen(phrase.replace('…', ''), 'Listen and repeat')}</div></article>`).join('');
}
function renderReflexes() {
  $('#reflexes').innerHTML = reflexes.map(([title, intro, audio, lines], s) => `<details class="topic"${s === 0 ? ' open' : ''}><summary>${html(title)} <span class="set-count" data-set="${s}"></span></summary><p>${html(intro)}</p><div class="quiz-grid">${lines.map((line, q) => {
    const [prompt, ...rest] = line.split('|');
    const key = `${s}-${q}`;
    return `<article class="exercise" data-key="${key}"><p><b>${html(prompt)}</b> ${audio ? listen(prompt) : ''}</p><div class="options" role="group" aria-label="Select one answer">${shuffle([0, 1, 2]).map(o => `<button type="button" data-choice="${o}" aria-pressed="false">${html(rest[o])}</button>`).join('')}</div><p class="status${state.scores[key] ? ' good' : ''}" role="status">${state.scores[key] ? '✓ Previously answered correctly.' : ''}</p></article>`;
  }).join('')}</div></details>`).join('');
}
function answerReflex(button, card) {
  const [s, q] = card.dataset.key.split('-').map(Number);
  const parts = reflexes[s][3][q].split('|');
  const correct = button.dataset.choice === parts[4];
  $$('[data-choice]', card).forEach(option => { option.classList.toggle('chosen', option === button); option.setAttribute('aria-pressed', String(option === button)); });
  const result = $('.status', card);
  result.className = 'status ' + (correct ? 'good' : 'bad');
  result.textContent = (correct ? '✓ Correct. ' : '✗ Not yet, try again. ') + parts[5] + (correct ? ' Now say it aloud.' : '');
  state.scores[card.dataset.key] = correct;
  save();
  progress();
}

// ---------- FULL SIMULATION ----------
let session = null, clock;
const exam = $('#exam-panel');
function examHome() {
  exam.innerHTML = `<div class="prompt"><h3>Before you start</h3><ul><li>Find a quiet place and sit up straight.</li><li>Click <b>Hear the evaluator</b> and answer aloud. The text is hidden, as in the real interview.</li><li>The buttons are the phrases you would say: use them!</li><li>In a live lesson, your teacher can read the questions instead.</li></ul><p class="fr" lang="fr">Cliquez pour écouter, puis répondez à voix haute. Le texte est caché, comme le jour de l’examen.</p><button class="primary" type="button" id="start-mock">Start the interview</button></div>`;
}
function startExam() {
  const pick = (list, last) => { const options = list.map((_, i) => i).filter(i => i !== last); return options[Math.floor(Math.random() * options.length)]; };
  // Introduction first, then two questions about now / the past, then plans or a story.
  const middle = shuffle([1, 2, 3, 4, 5, 6]).slice(0, 2).sort((x, y) => x - y);
  const about = [0, ...middle, shuffle([7, 8, 9])[0]];
  const si = pick(scenarios, state.lastScenario), ti = pick(topics, state.lastTopic);
  state.lastScenario = si; state.lastTopic = ti; save();
  const steps = [];
  about.forEach((q, n) => {
    const item = aboutQuestions[q];
    steps.push({part:1, say:(n === 0 ? 'Hello, and welcome. Thank you for showing me your ID. Let’s begin. ' : '') + item.q, model:item, role:'Evaluator'});
    if (n === 1 || n === 3) steps.push({part:1, say:item.follow.q, model:item.follow, role:'Evaluator'});
  });
  scenarios[si].turns.forEach((turn, n) => steps.push({part:2, say:turn.e, model:turn, role:scenarios[si].role, scenario:n === 0 ? scenarios[si] : null, situation:scenarios[si].text}));
  steps.push({part:3, say:'Thank you. Let’s talk about something more general. ' + topics[ti].q, model:topics[ti], role:'Evaluator'});
  topics[ti].follow.forEach(follow => steps.push({part:3, say:follow.q, model:follow, role:'Evaluator'}));
  steps.forEach((_, n) => { const old = recordings.get('interview-' + (n + 1)); if (old) { URL.revokeObjectURL(old.url); recordings.delete('interview-' + (n + 1)); } });
  session = {steps, index:0, started:Date.now(), ratings:{}};
  document.body.classList.add('mock-active');
  for (const section of $$('main > section')) if (section.id !== 'exam') section.inert = true;
  $('nav').inert = true;
  clock = setInterval(tick, 500);
  examStep();
}
const partNames = {1:'Questions about you', 2:'Role-play', 3:'Discussion'};
function tick() { const box = $('.clock', exam); if (box) box.textContent = mmss((Date.now() - session.started) / 1000); }
function examStep() {
  const {steps, index} = session, step = steps[index];
  exam.innerHTML = `<div class="exam-layout"><div><p class="badge">PART ${step.part} OF 3</p><h3 tabindex="-1">${partNames[step.part]}</h3>
      ${step.scenario ? `<div class="prompt situation"><p><b>The situation:</b> ${html(step.scenario.text)}</p>${listen('Now, a role-play. ' + step.scenario.text + ' I will play the other person.', 'Hear the situation')}</div>` : step.situation ? `<details class="mini"><summary>See the situation again</summary><p>${html(step.situation)}</p></details>` : ''}
      <div class="bubble them"><span class="who">${html(step.role)}</span><p class="line" hidden>${html(step.say)}</p><div class="actions">
        <button class="listen big" type="button" data-say="${html(step.say)}">▶ Hear the evaluator</button>
        <button class="listen" type="button" data-say="${html('Of course. ' + step.say)}">“Could you repeat that, please?”</button>
        <button class="listen" type="button" data-rate="0.68" data-say="${html('Of course. ' + step.say)}">“More slowly, please.”</button>
        <button type="button" data-reveal>Show the text</button></div></div>
      ${recorder('interview-' + (index + 1))}<p id="exam-audio-status" class="small-note" role="status"></p></div>
    <aside class="stage"><div class="clock" role="timer" aria-label="Time since the start"></div><p class="small-note">The real interview lasts about 15 to 20 minutes. There is no time limit here.</p>
      <div class="progress-track" aria-hidden="true"><span style="width:${Math.round(index / steps.length * 100)}%"></span></div><p class="small-note">Step ${index + 1} of ${steps.length}</p>
      <p><b>A·R·E</b><br>Answer → reason → example</p>
      <div class="actions"><button type="button" class="primary" id="exam-next">${index === steps.length - 1 ? 'Finish the interview' : 'I’ve answered →'}</button><button type="button" id="exam-exit">Exit</button></div></aside></div>`;
  tick();
  $('h3', exam).focus({preventScroll:true});
  $('#exam').scrollIntoView({block:'start'});
}
function closeExam() {
  clearInterval(clock);
  stopAudio();
  document.body.classList.remove('mock-active');
  for (const section of $$('main > section')) section.inert = false;
  $('nav').inert = false;
}
function finishExam() {
  const minutes = mmss((Date.now() - session.started) / 1000);
  closeExam();
  state.interviews = (state.interviews || 0) + 1;
  save();
  progress();
  exam.innerHTML = `<div class="prompt finish"><h3 tabindex="-1">👏 You completed a whole interview in English!</h3><p>It took you <b>${minutes}</b>. Now look back calmly: what went well?</p></div>
    <h3>How did it feel?</h3><div class="rating-list">${criteria.map(([name, text], i) => `<div class="rating-row"><div><b>${name}</b><small>${text}</small></div><div class="rating-buttons" role="group" aria-label="${name}">${['To practise','OK','Good'].map((label, v) => `<button type="button" data-rate-self="${i}-${v}" aria-pressed="false">${label}</button>`).join('')}</div></div>`).join('')}</div>
    <div id="self-advice" role="status"></div>
    <h3>Listen back and compare</h3>${session.steps.map((step, n) => {
      const take = recordings.get('interview-' + (n + 1));
      return `<details class="reference"><summary>${n + 1}. ${html(step.say.replace(/^.*(Let’s begin\.|something more general\.) /, ''))}</summary><div class="follow-body">${take ? `<audio controls src="${take.url}"></audio> <a class="rec-save" href="${take.url}" download="interview-${n + 1}.${take.ext}">↓ Save</a>` : '<p class="small-note">No recording for this answer.</p>'}${step.model.b ? `<div class="model-grid"><article class="model"><b>A2+</b><p>${slots(step.model.a)}</p>${listen(step.model.a)}</article><article class="model"><b>B1</b><p>${slots(step.model.b)}</p>${listen(step.model.b)}</article></div>` : `<article class="model"><b>Possible answer</b><p>${slots(step.model.a)}</p>${listen(step.model.a)}</article>`}</div></details>`;
    }).join('')}
    <label for="exam-note">One answer I want to say again</label><textarea id="exam-note" rows="2" data-draft="exam-note">${html(state.drafts['exam-note'] || '')}</textarea>
    <div class="actions"><button type="button" class="primary" id="start-mock">Try a different interview</button><a class="secondary-link" href="#ready">Go to my exam-day card →</a></div>`;
  $('h3', exam).focus({preventScroll:true});
  $('#exam').scrollIntoView({block:'start'});
}
function rateSelf(button) {
  const [i, v] = button.dataset.rateSelf.split('-').map(Number);
  $$(`[data-rate-self^="${i}-"]`).forEach(other => other.setAttribute('aria-pressed', String(other === button)));
  session.ratings[i] = v;
  state.selfCheck = criteria.map(([name], n) => session.ratings[n] === undefined ? null : `${name}: ${['To practise','OK','Good'][session.ratings[n]]}`).filter(Boolean);
  save();
  if (Object.keys(session.ratings).length < criteria.length) return;
  const weakest = criteria.map((_, n) => n).sort((x, y) => session.ratings[x] - session.ratings[y])[0];
  const good = criteria.filter((_, n) => session.ratings[n] === 2).map(([name]) => name.toLowerCase());
  $('#self-advice').innerHTML = session.ratings[weakest] === 2
    ? '<p class="status good">Everything feels good. Stop here, rest and trust yourself.</p>'
    : `<p class="status good">${good.length ? `You feel good about your ${html(good.join(', ').replace(/, ([^,]*)$/, ' and $1'))}. ` : 'You spoke English for a whole interview, and that is the hardest part. '}One small thing to practise: <b>${criteria[weakest][0].toLowerCase()}</b>. ${html(criteria[weakest][3])} <a href="#${criteria[weakest][2]}">Go there →</a></p>`;
}

// ---------- PROGRESS ----------
function progress() {
  const speaking = aboutQuestions.length + scenarios.length + topics.length;
  const done = Object.values(state.done).filter(Boolean).length;
  const right = Object.values(state.scores).filter(Boolean).length;
  const reflexTotal = reflexes.reduce((sum, set) => sum + set[3].length, 0);
  $('#score').textContent = `${done} of ${speaking} speaking tasks marked “I can do this” · ${right} of ${reflexTotal} quick reflexes · ${state.interviews || 0} full interview${state.interviews === 1 ? '' : 's'}`;
  $('#completion-bar').style.width = Math.round((done + right) / (speaking + reflexTotal) * 100) + '%';
  reflexes.forEach((set, s) => { $(`[data-set="${s}"]`).textContent = `${set[3].filter((_, q) => state.scores[`${s}-${q}`]).length}/${set[3].length}`; });
}
function exportSummary() {
  const lines = ['Frankie’s CLOE Oral Masterclass', $('#score').textContent, ''];
  const list = (title, kind, items) => { lines.push(title); items.forEach((item, i) => { lines.push(`${state.done[`${kind}-${i}`] ? '[x]' : '[ ]'} ${item.tab}${state.drafts[`kw-${kind}-${i}`] ? ' · ' + state.drafts[`kw-${kind}-${i}`] : ''}`); }); lines.push(''); };
  list('Part 1 · About you', 'about', aboutQuestions);
  list('Part 2 · Role-plays', 'scenario', scenarios);
  list('Part 3 · Opinions', 'opinion', topics);
  lines.push('My five key facts');
  factLabels.forEach((label, i) => lines.push(`${label}: ${state.drafts['fact-' + i] || ''}`));
  lines.push('', 'Self-check after the last interview', ...(state.selfCheck?.length ? state.selfCheck : ['Not done yet']));
  if (state.drafts['exam-note']) lines.push('Answer to say again: ' + state.drafts['exam-note']);
  lines.push('', 'Lesson feedback (1 = not really, 5 = completely)');
  feedbackItems.forEach(([id, label]) => lines.push(`${label}: ${state.ratings[id] || '-'}`));
  if (state.drafts['fb-comment']) lines.push('Comment: ' + state.drafts['fb-comment']);
  const url = URL.createObjectURL(new Blob(['﻿' + lines.join('\r\n')], {type:'text/plain;charset=utf-8'}));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Frankie_CLOE_Oral_Summary.txt';
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

// ---------- EVENTS ----------
const renderers = {about:renderAbout, scenario:renderScenario, opinion:renderOpinion};
async function openTab(value) {
  await stopRecording();
  stopAudio();
  const [kind, number] = value.split('-');
  if (kind === 'about') aboutIndex = Number(number);
  if (kind === 'scenario') { scenarioIndex = Number(number); turnIndex = 0; }
  if (kind === 'opinion') topicIndex = Number(number);
  renderers[kind]();
  $(`#${kind}-panel`).scrollIntoView({block:'start', behavior:'smooth'});
}
document.addEventListener('click', async event => {
  const button = event.target.closest('button');
  if (!button) return;
  const data = button.dataset;
  if (data.say) { await stopRecording(); hear(data.say, data.rate); }
  else if (data.reveal !== undefined) { $('.line', button.closest('.bubble')).hidden = false; button.remove(); }
  else if (data.recStart !== undefined) startRecording(button.closest('[data-rec]').dataset.rec);
  else if (data.recStop !== undefined) stopRecording();
  else if (data.tab) openTab(data.tab);
  else if (data.turn) {
    await stopRecording(); stopAudio();
    turnIndex = data.turn === 'restart' ? 0 : turnIndex + Number(data.turn);
    renderScenario();
    $('#scenario-panel').scrollIntoView({block:'start', behavior:'smooth'});
  }
  else if (data.done) {
    state.done[data.done] = !state.done[data.done];
    save();
    const kind = data.done.split('-')[0], on = state.done[data.done];
    button.setAttribute('aria-pressed', String(on));
    button.textContent = on ? '✓ I can do this' : 'I can do this';
    ({about:() => drawTabs('about', aboutQuestions, aboutIndex), scenario:() => drawTabs('scenario', scenarios, scenarioIndex), opinion:() => drawTabs('opinion', topics, topicIndex)})[kind]();
    progress();
  }
  else if (data.choice) answerReflex(button, button.closest('.exercise'));
  else if (data.reset !== undefined) { state.scores = {}; save(); renderReflexes(); progress(); }
  else if (data.rateSelf) rateSelf(button);
  else if (data.star) {
    const [id, value] = data.star.split('-');
    state.ratings[id] = Number(value); save(); renderFeedback();
  }
  else if (button.id === 'start-mock') { await stopRecording(); stopAudio(); startExam(); }
  else if (button.id === 'exam-next') { await stopRecording(); stopAudio(); session.index++; session.index < session.steps.length ? examStep() : finishExam(); }
  else if (button.id === 'exam-exit') { await stopRecording(); closeExam(); session = null; examHome(); $('#exam').scrollIntoView({block:'start'}); }
  else if (button.id === 'stop') stopAudio();
  else if (button.id === 'notice') showNotice();
  else if (button.id === 'print') window.print();
  else if (button.id === 'export') exportSummary();
});
document.addEventListener('input', event => {
  const key = event.target.dataset.draft;
  if (key) { state.drafts[key] = event.target.value; save(); }
});
document.addEventListener('change', event => {
  if (event.target.dataset.check) { state.checks[event.target.dataset.check] = event.target.checked; save(); }
});

function renderFeedback() {
  $('#feedback').innerHTML = feedbackItems.map(([id, label]) => `<div class="rating-row"><div><b>${html(label)}</b><small>1 = not really · 5 = completely</small></div><div class="rating-buttons" role="group" aria-label="${html(label)}">${[1, 2, 3, 4, 5].map(n => `<button type="button" data-star="${id}-${n}" aria-pressed="${state.ratings[id] === n}">${n}</button>`).join('')}</div></div>`).join('');
}
$('#facts').innerHTML = factLabels.map((label, i) => `<label for="fact-${i}">${html(label)}</label><input type="text" id="fact-${i}" data-draft="fact-${i}" value="${html(state.drafts['fact-' + i] || '')}" autocomplete="off">`).join('');
$('#fb-comment').value = state.drafts['fb-comment'] || '';
$$('[data-check]').forEach(box => { box.checked = Boolean(state.checks[box.dataset.check]); });
$('#accent').value = state.accent === 'en-US' ? 'en-US' : 'en-GB';
$('#accent').addEventListener('change', event => { stopAudio(); state.accent = event.target.value; save(); });
$('#speed').value = state.speed === '0.72' ? '0.72' : '0.92';
$('#speed').addEventListener('change', event => { stopAudio(); state.speed = event.target.value; save(); });
$('#french').checked = state.french !== false;
const applyFrench = () => document.body.classList.toggle('no-fr', !$('#french').checked);
$('#french').addEventListener('change', event => { state.french = event.target.checked; applyFrench(); save(); });
applyFrench();
$('#listenfirst').checked = Boolean(state.listenfirst);
$('#listenfirst').addEventListener('change', async event => { state.listenfirst = event.target.checked; save(); await stopRecording(); renderAbout(); renderScenario(); renderOpinion(); });
const dialog = $('#disclaimer');
function showNotice() { if (!dialog.open) dialog.showModal(); }

renderAbout();
renderScenario();
renderOpinion();
renderRescue();
renderReflexes();
renderFeedback();
examHome();
progress();
showNotice();

// Highlight the current section in the navigation.
if ('IntersectionObserver' in window) {
  const links = $$('nav.section-nav a[href^="#"]');
  const sections = links.map(link => $(link.getAttribute('href')));
  const visible = new Map();
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => visible.set(entry.target.id, entry.isIntersecting));
    const current = sections.find(section => visible.get(section.id));
    links.forEach(link => link.classList.toggle('active', Boolean(current) && link.getAttribute('href') === '#' + current.id));
  }, {rootMargin:'-15% 0px -70% 0px', threshold:0});
  sections.forEach(section => observer.observe(section));
}
