(() => {
'use strict';
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const STORE='se_mc_lesson11_conditionals_v3';
const state={attempts:{},sections:{},mode:'coach',games:{}};
const norm=s=>String(s??'').trim().toLowerCase().replace(/[’‘]/g,"'").replace(/\s+/g,' ').replace(/[.,!?]+$/,'');
const esc=s=>String(s??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[m]));
function toast(msg){const t=$('#toast');t.textContent=msg;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),1900)}
function shuffle(arr){for(let i=arr.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[arr[i],arr[j]]=[arr[j],arr[i]]}return arr}

/* =====================================================================
   LESSON DATA — edit freely. a = index of the correct option (0 = first).
   Options are shuffled automatically on the page.
   ===================================================================== */
const BANK={
 map:[
  {q:'“If you mix blue and yellow, you get green.” How real is it?',o:['Always true → zero','Possible future → first','Imagined → second'],a:0,h:'Is it true every time?',why:'A general fact: every time you mix them, you get green.'},
  {q:'“If my sister visits next month, we’ll go to the coast.”',o:['Always true → zero','Possible future → first','Imagined → second'],a:1,h:'Next month + it can really happen.',why:'A real plan that may happen → first conditional (present + will).'},
  {q:'“If I lived in California, I would see my family every week.”',o:['Always true → zero','Possible future → first','Imagined → second'],a:2,h:'Do you live in California now?',why:'Not true now → you imagine → second conditional (past + would).'},
  {q:'Which French structure matches the SECOND conditional?',o:['Si + imparfait, conditionnel','Si + présent, futur','Si + présent, présent'],a:0,h:'Si j’avais… je ferais…',why:'Si j’avais… je voyagerais = If I had… I would travel.'}
 ],
 zeroMcq:[
  {q:'If you ___ water to 100°C, it boils.',o:['heat','will heat','heated'],a:0,h:'A fact → present simple in both parts.',why:'Zero conditional: If + present, present.'},
  {q:'If the shop is closed, I usually ___ online.',o:['buy','will buy','bought'],a:0,h:'usually = habit.',why:'A habit → present simple.'},
  {q:'If it ___ in winter, the roads are dangerous.',o:['snows','snow','will snow'],a:0,h:'it → verb + s',why:'it snows (third-person -s).'},
  {q:'What ___ if you don’t understand a word?',o:['do you do','you do','are you do'],a:0,h:'Present simple question: What + do + you + verb?',why:'What do you do if…?'},
  {q:'If you feel cold, ___ a jacket. (instruction)',o:['take','you took','taking'],a:0,h:'An instruction uses the imperative (base verb).',why:'If + present, imperative: If you feel cold, take a jacket.'},
  {q:'Which sentence is a correct zero conditional?',o:['If you press this button, the machine stops.','If you will press this button, the machine stops.','If you pressed this button, the machine stops.'],a:0,h:'Present + present.',why:'Zero = present simple in both halves.'}
 ],
 zeroWhen:[
  {q:'If I drink coffee after 6 pm, I can’t sleep.',o:['Yes → zero','No → not zero'],a:0,h:'Every time I drink coffee after 6…?',why:'Every time I drink coffee late, I can’t sleep → zero.'},
  {q:'If it rains tomorrow, I’ll take the car.',o:['Yes → zero','No → not zero'],a:1,h:'“Every time it rains tomorrow” — does that work?',why:'Tomorrow = one future situation → first conditional.'},
  {q:'If you don’t water plants, they die.',o:['Yes → zero','No → not zero'],a:0,h:'Is it a general fact?',why:'Every time you don’t water plants, they die → zero.'},
  {q:'If I won a trip to Boston, I’d take my family.',o:['Yes → zero','No → not zero'],a:1,h:'Is this real or imagined?',why:'Imagined → second conditional.'}
 ],
 firstMcq:[
  {q:'If you ___ me the address, I’ll send the invitation.',o:['give','will give','gave'],a:0,h:'After if → present simple.',why:'If + present, will + verb.'},
  {q:'If we leave now, we ___ the train.',o:['’ll catch','catch','caught'],a:0,h:'The result of one future situation.',why:'Result → will catch / ’ll catch.'},
  {q:'We won’t go out ___ the weather improves.',o:['unless','if','when'],a:0,h:'= if the weather doesn’t improve',why:'unless = if… not.'},
  {q:'___ I arrive at the station, I’ll call you. (You are sure you will arrive.)',o:['When','If','Unless'],a:0,h:'Sure → ?',why:'When = it will definitely happen.'},
  {q:'If the bus ___, I’ll take a taxi.',o:['doesn’t come','won’t come','didn’t come'],a:0,h:'Negative present after if.',why:'If + present: doesn’t come.'},
  {q:'Will you come with us if you ___ time?',o:['have','will have','had'],a:0,h:'After if → present.',why:'Will you…if you have…?'}
 ],
 ifWhen:[
  {q:'___ I get home tonight, I’ll cook dinner. (You will definitely get home.)',o:['When','If'],a:0,h:'Sure or maybe?',why:'Sure → when.'},
  {q:'___ it’s sunny on Saturday, we’ll have a picnic. (Maybe.)',o:['If','When'],a:0,h:'Sure or maybe?',why:'Maybe → if.'},
  {q:'___ my train arrives, I’ll text you. (It will arrive.)',o:['When','If'],a:0,h:'Sure or maybe?',why:'The train will arrive → when.'},
  {q:'___ I don’t understand, I’ll ask you to repeat. (Maybe.)',o:['If','When'],a:0,h:'Sure or maybe?',why:'Maybe → if.'},
  {q:'___ I win the competition, I’ll take you to dinner! (Not sure at all!)',o:['If','When'],a:0,h:'Are you sure you’ll win?',why:'Not sure → if.'},
  {q:'Call me ___ you finish work. (You will finish work.)',o:['when','if'],a:0,h:'Will you finish work?',why:'It will happen → when.'}
 ],
 secondMcq:[
  {q:'If I ___ the lottery, I would buy a house by the sea.',o:['won','win','will win'],a:0,h:'Imagined → past simple after if.',why:'If I won… I would…'},
  {q:'If she ___ more confident, she would speak more.',o:['were','is','will be'],a:0,h:'be in the second conditional → ?',why:'If she were… (were for all persons).'},
  {q:'If I had a car, I ___ drive to work.',o:['would','will','am'],a:0,h:'Past in the condition → ? in the result',why:'had → would.'},
  {q:'What ___ you do if you lost your passport abroad?',o:['would','will','do'],a:0,h:'lost = imagined situation.',why:'What would you do if…?'},
  {q:'If I ___ speak perfect English, I would work abroad.',o:['could','can','will can'],a:0,h:'Past form of can.',why:'If I could = si je pouvais.'},
  {q:'I ___ go to the party if I were you. It’s too late.',o:['wouldn’t','won’t','don’t'],a:0,h:'Advice with If I were you…',why:'If I were you, I wouldn’t go.'}
 ],
 firstOrSecond:[
  {q:'If I see my neighbour later, I’ll ask her.',o:['first','second'],a:0,h:'Likely or imagined?',why:'Likely → present + will → first.'},
  {q:'If I met a famous actor, I’d ask for a photo.',o:['first','second'],a:1,h:'Likely or imagined?',why:'Unlikely → past + would → second.'},
  {q:'If you finish early today, we’ll go for a walk.',o:['first','second'],a:0,h:'Look at the verbs: finish + ’ll go.',why:'Present + will → first.'},
  {q:'If dogs could talk, they would tell us everything.',o:['first','second'],a:1,h:'Can dogs talk?',why:'Impossible → second.'},
  {q:'If the price goes down next week, I’ll buy it.',o:['first','second'],a:0,h:'goes + ’ll buy',why:'Real possibility → first.'},
  {q:'If I were 20 again, I would study abroad.',o:['first','second'],a:1,h:'Can you be 20 again?',why:'Not true → second.'}
 ],
 articles:[
  {q:'She works as ___ nurse in a hospital.',o:['a','an','the','— (no article)'],a:0,h:'Jobs…',why:'Jobs need a/an (FR: elle est infirmière).'},
  {q:'I’d like ___ apple, please.',o:['an','a','the','— (no article)'],a:0,h:'apple starts with a vowel sound.',why:'an + vowel sound.'},
  {q:'Can you close ___ door, please?',o:['the','a','an','— (no article)'],a:0,h:'We both know which door.',why:'Specific → the.'},
  {q:'___ dogs are very loyal animals.',o:['— (no article)','The','A','An'],a:0,h:'Dogs in general.',why:'General plural → no article (FR: Les chiens…).'},
  {q:'I bought a dress and a jacket. ___ dress was very expensive.',o:['The','A','An','— (no article)'],a:0,h:'Second mention.',why:'Already mentioned → the.'},
  {q:'We usually have ___ lunch at 12:30.',o:['— (no article)','a','the','an'],a:0,h:'Meals…',why:'Meals: have lunch / have dinner.'},
  {q:'It takes ___ hour to get there.',o:['an','a','the','— (no article)'],a:0,h:'Listen: the h is silent.',why:'an hour (vowel sound).'},
  {q:'My family lives in ___ United States.',o:['the','— (no article)','a','an'],a:0,h:'States, Kingdom…',why:'the United States, the UK.'},
  {q:'I go to work by ___ train.',o:['— (no article)','the','a','an'],a:0,h:'Fixed expression with by.',why:'by train / by car / by bus.'},
  {q:'___ life is short, so enjoy it!',o:['— (no article)','The','A','An'],a:0,h:'Life in general.',why:'General idea → no article (FR: La vie…).'}
 ],
 preps:[
  {q:'The meeting is ___ Monday.',o:['on','in','at'],a:0,h:'Days…',why:'on + day.'},
  {q:'I’ll call you ___ 3 o’clock.',o:['at','on','in'],a:0,h:'A precise time…',why:'at + clock time.'},
  {q:'My birthday is ___ June.',o:['in','on','at'],a:0,h:'Months…',why:'in + month.'},
  {q:'See you ___ next week!',o:['— (no preposition)','in','on'],a:0,h:'next, last, this, every…',why:'No preposition before next.'},
  {q:'I’m waiting ___ the bus.',o:['for','—','to'],a:0,h:'attendre = wait…',why:'wait for.'},
  {q:'It depends ___ the weather.',o:['on','of','from'],a:0,h:'Not like French « de ».',why:'depend on.'},
  {q:'I’m listening ___ the radio.',o:['to','—','at'],a:0,h:'écouter = listen…',why:'listen to.'},
  {q:'We arrived ___ London at 6 pm.',o:['in','at','to'],a:0,h:'A city…',why:'arrive in + city/country; at + building.'},
  {q:'She’s ___ the train now — she’ll arrive soon.',o:['on','in','at'],a:0,h:'Public transport…',why:'on the train / on the bus (but in the car).'},
  {q:'I’ll be there ___ two days. (= dans deux jours)',o:['in','after','on'],a:0,h:'dans deux jours',why:'in + period = dans.'}
 ],
 pronouns:[
  {q:'Marie-Christine called ___ son yesterday.',o:['her','his','its'],a:0,h:'Who is the owner — a man or a woman?',why:'Owner = Marie-Christine → her (even if the son is male!).'},
  {q:'Paul visited ___ mother at the weekend.',o:['his','her','their'],a:0,h:'Owner = Paul.',why:'Paul → his (even if the mother is female!).'},
  {q:'The company changed ___ logo.',o:['its','it’s','his'],a:0,h:'A thing + possessive.',why:'its = possessive; it’s = it is.'},
  {q:'My parents love ___ garden.',o:['their','his','there'],a:0,h:'Two owners.',why:'they → their.'},
  {q:'Can you help ___? I can’t open this.',o:['me','I','my'],a:0,h:'After a verb → object form.',why:'help me.'},
  {q:'This isn’t my phone. It’s ___.',o:['hers','her','she'],a:0,h:'Possessive alone (without a noun).',why:'hers = le sien (à elle).'},
  {q:'___ raining again!',o:['It’s','Its','It'],a:0,h:'= it is',why:'It’s = it is.'},
  {q:'I broke ___ arm last year.',o:['my','the','—'],a:0,h:'Body parts in English…',why:'English uses a possessive with body parts.'},
  {q:'My friend Anna and ___ husband live in Boston.',o:['her','his','its'],a:0,h:'Owner = Anna.',why:'Anna → her husband.'},
  {q:'Please tell ___ to call me back.',o:['him','he','his'],a:0,h:'After tell → object form.',why:'tell him.'}
 ],
 plurals:[
  {q:'Thank you for the ___.',o:['information','informations'],a:0,h:'Uncountable in English!',why:'information = never with -s.'},
  {q:'Can I give you some ___?',o:['advice','advices','an advice'],a:0,h:'Uncountable!',why:'some advice / a piece of advice.'},
  {q:'The news ___ good today.',o:['is','are'],a:0,h:'news looks plural… but isn’t!',why:'The news is…'},
  {q:'How much ___ do you have?',o:['luggage','luggages'],a:0,h:'Uncountable.',why:'luggage (FR: les bagages).'},
  {q:'There are three ___ in the room.',o:['children','childs','childrens'],a:0,h:'Irregular plural.',why:'child → children.'},
  {q:'___ people were at the party?',o:['How many','How much'],a:0,h:'people = countable plural.',why:'How many + countable.'},
  {q:'Our new ___ very comfortable.',o:['furniture is','furnitures are','furniture are'],a:0,h:'Uncountable → singular verb.',why:'furniture is.'},
  {q:'My ___ hurt after the long walk.',o:['feet','foots','feets'],a:0,h:'Irregular plural.',why:'foot → feet.'},
  {q:'People ___ very friendly here.',o:['are','is'],a:0,h:'people = plural.',why:'People are…'},
  {q:'I have a lot of ___ this week.',o:['work','works'],a:0,h:'du travail',why:'work (uncountable) — a job is countable.'}
 ],
 tenses:[
  {p:'1. I usually ___ (walk) along the coast on Sundays.',a:'walk',h:'Signal: usually → present simple.',why:'usually → present simple.'},
  {p:'2. Look! It ___ (rain) again.',a:"'s raining|is raining",h:'Signal: Look! → present continuous.',why:'Look! = happening now.'},
  {p:'3. Last summer, we ___ (go) to California.',a:'went',h:'Signal: last summer → past simple (irregular).',why:'go → went.'},
  {p:'4. I ___ (never / be) to Scotland.',a:"'ve never been|have never been",h:'Signal: never → present perfect.',why:'have never been.'},
  {p:'5. She ___ (live) in Boston since 2015.',a:"'s lived|has lived|has been living|'s been living",h:'Signal: since → present perfect.',why:'since + present perfect.'},
  {p:'6. I think it ___ (be) sunny tomorrow.',a:"'ll be|will be",h:'Signal: I think + tomorrow → will.',why:'Prediction → will.'},
  {p:'7. If it ___ (be) sunny tomorrow, we’ll go out.',a:"'s|is",h:'After if → present (first conditional).',why:'If + present, will.'},
  {p:'8. Two years ago, I ___ (start) learning English again.',a:'started',h:'Signal: ago → past simple.',why:'ago → past simple.'},
  {p:'9. At the moment, I ___ (read) a novel in English.',a:"'m reading|am reading",h:'Signal: at the moment → present continuous.',why:'at the moment → am reading.'},
  {p:'10. If I ___ (have) more time, I would read more.',a:'had',h:'would in the result → second conditional.',why:'If + past, would.'}
 ],
 particles:[
  {q:'Sorry, I can’t talk now. Can I call you ___ in ten minutes?',o:['back','off','out'],a:0,h:'↩️ return',why:'call back = rappeler.'},
  {q:'If it rains, we’ll put ___ the barbecue until next week.',o:['off','on','up'],a:0,h:'🛑 = postpone',why:'put off = reporter.'},
  {q:'Please hold ___. I’ll put you through.',o:['on','off','down'],a:0,h:'▶️ continue / wait',why:'hold on = patienter.'},
  {q:'If we run ___ of bread, I’ll go to the bakery.',o:['out','off','down'],a:0,h:'🔎 nothing left',why:'run out of = manquer de.'},
  {q:'Can you fill ___ this form, please?',o:['in','on','off'],a:0,h:'remplir',why:'fill in = remplir.'},
  {q:'Our car broke ___ on the motorway.',o:['down','up','out'],a:0,h:'⬇️ stop working',why:'break down = tomber en panne.'},
  {q:'If you don’t know a word, look it ___ in the dictionary.',o:['up','for','on'],a:0,h:'chercher (une info)',why:'look up = chercher.'},
  {q:'If the line is bad, please speak ___!',o:['up','out','on'],a:0,h:'⬆️ louder',why:'speak up = parler plus fort.'}
 ],
 formalNatural:[
  {q:'postpone (reporter)',o:['put off','put on','put up'],a:0,h:'🛑 off',why:'postpone → put off.'},
  {q:'cancel (annuler)',o:['call off','call back','call up'],a:0,h:'🛑 off',why:'cancel → call off.'},
  {q:'investigate (examiner)',o:['look into','look after','look up'],a:0,h:'look + inside…',why:'investigate → look into.'},
  {q:'discover (découvrir)',o:['find out','find in','work up'],a:0,h:'🔎 out',why:'discover → find out.'},
  {q:'continue (continuer)',o:['carry on','carry in','go off'],a:0,h:'▶️ on',why:'continue → carry on.'},
  {q:'arrive (often late / unexpectedly)',o:['turn up','turn off','turn down'],a:0,h:'⬆️ appear',why:'arrive → turn up.'},
  {q:'solve / organise (régler)',o:['sort out','sort in','set off'],a:0,h:'🔎 out',why:'solve → sort out.'},
  {q:'take care of (s’occuper de)',o:['look after','look for','look into'],a:0,h:'look + …',why:'take care of → look after.'}
 ],
 labelModels:[
  {q:'“If the meeting room is free, I will confirm the original appointment.”',o:['zero','first','second'],a:1,h:'present + will',why:'Real future possibility → first.'},
  {q:'“If I don’t understand an important detail, I ask the person to repeat it.”',o:['zero','first','second'],a:0,h:'present + present',why:'Normal strategy → zero.'},
  {q:'“If that happened, I would welcome the visitor and offer a place to wait.”',o:['zero','first','second'],a:2,h:'past + would',why:'Hypothetical → second.'},
  {q:'“If it is already booked, I can move the appointment to 11:30.”',o:['zero','first','second'],a:1,h:'present + can (a solution)',why:'First conditional with can.'},
  {q:'“If I were the receptionist, I would check the room before replying.”',o:['zero','first','second'],a:2,h:'were + would',why:'Imagined role → second.'},
  {q:'“If a visitor arrives early, we always offer a coffee.”',o:['zero','first','second'],a:0,h:'always',why:'A rule / habit → zero.'}
 ],
 listening2:[
  {q:'Why is the delivery delayed?',o:['The van has broken down.','The driver is ill.','The order is wrong.'],a:0,h:'Listen for a phrasal verb about a vehicle.',why:'“Our van has broken down.”'},
  {q:'When can they deliver if you still need the paper this week?',o:['Friday morning','Thursday afternoon','Monday'],a:0,h:'If you still need the paper this week…',why:'“We can bring it on Friday morning.”'},
  {q:'What should you do if Friday doesn’t suit you?',o:['Call Mark back before 5','Send an email','Cancel the order'],a:0,h:'Listen for “call me back”.',why:'“Please call me back before five o’clock today.”'},
  {q:'What will happen if Mark doesn’t hear from you?',o:['He’ll deliver on Monday.','He’ll cancel the order.','He’ll call again tomorrow.'],a:0,h:'If I don’t hear from you…',why:'“If I don’t hear from you, I’ll deliver on Monday.”'},
  {q:'“If I don’t hear from you, I’ll deliver on Monday.” Which conditional?',o:['first','zero','second'],a:0,h:'present + will',why:'Real future possibility → first.'},
  {q:'Which phrasal verb in the message means “postpone”?',o:['put off','break down','call back'],a:0,h:'🛑 off',why:'“We have to put off the delivery.”'}
 ],
 finalExtra:[
  {q:'Which sentence is correct?',o:['If I see her, I’ll tell her.','If I will see her, I’ll tell her.','If I saw her, I’ll tell her.'],a:0,h:'No will after if; don’t mix.',why:'First conditional: If + present, will.',topic:'conditionals'},
  {q:'If I ___ you, I’d call the company.',o:['were','am','will be'],a:0,h:'Advice formula.',why:'If I were you…',topic:'conditionals'},
  {q:'“If you heat chocolate, it melts.” Which structure?',o:['zero','first','second'],a:0,h:'Always true?',why:'A fact → zero.',topic:'conditionals'},
  {q:'The delivery is late. Can you look ___ it?',o:['into','after','up'],a:0,h:'investigate',why:'look into = investigate.',topic:'phrasal verbs'},
  {q:'If the car ___ down, we’ll call a mechanic.',o:['breaks','will break','broke'],a:0,h:'After if → present; it → +s',why:'If the car breaks down, …',topic:'phrasal verbs'},
  {q:'Thank you for all the ___.',o:['information','informations'],a:0,h:'Uncountable.',why:'information (no -s).',topic:'plurals'},
  {q:'Anne visited ___ brother in Lyon.',o:['her','his'],a:0,h:'Owner = Anne.',why:'Anne → her brother.',topic:'possessives'},
  {q:'I’ll see you ___ Friday.',o:['on','in','at'],a:0,h:'Days…',why:'on + day.',topic:'prepositions'},
  {q:'She’s ___ engineer.',o:['an','a','—'],a:0,h:'Job + vowel sound.',why:'an engineer.',topic:'articles'},
  {q:'When I ___ home, I’ll call you.',o:['get','will get','got'],a:0,h:'The French « quand » trap!',why:'After when → present.',topic:'conditionals'}
 ]
};

const SORTS={
 reality:{title:'Reality Sort — zero, first or second?',intro:'Click a sentence, then click the right box (or drag it).',bins:[['zero','✅ Zero — always true','c1'],['first','🤞 First — real future','c2'],['second','💭 Second — imagined','c3']],items:[
  ['If you heat ice, it melts.','zero'],['If I’m stressed, I go for a walk.','zero'],['Plants die if they don’t get water.','zero'],
  ['If it’s sunny on Sunday, we’ll go to the beach.','first'],['If you send me the file, I’ll check it today.','first'],['We’ll miss the bus if we don’t hurry.','first'],
  ['If I won the lottery, I’d buy a boat.','second'],['If I were you, I’d book now.','second'],['If cats could talk, they would complain a lot!','second']]},
 hisher:{title:'His or her? Sort by the OWNER',intro:'Who is the owner — a man or a woman?',bins:[['his','👨 his','c4'],['her','👩 her','c3']],items:[
  ['Paul + ___ wife','his'],['Anne + ___ husband','her'],['my brother + ___ daughter','his'],['my sister + ___ son','her'],['the king + ___ castle','his'],['Marie-Christine + ___ car','her'],['Mr Smith + ___ mother','his'],['the queen + ___ crown','her']]},
 countable:{title:'Countable or uncountable?',intro:'Can you put a number in front of it (one, two, three…)?',bins:[['c','🔢 Countable (a / -s)','c1'],['u','💧 Uncountable (no a, no -s)','c3']],items:[
  ['chair','c'],['information','u'],['suitcase','c'],['luggage','u'],['idea','c'],['advice','u'],['job','c'],['work','u'],['euro','c'],['money','u'],['apple','c'],['furniture','u'],['news','u']]},
 signals:{title:'Tense detective — sort the signal words',intro:'Which tense does each signal word call for?',bins:[['ps','Present simple','c1'],['pc','Present continuous','c2'],['past','Past simple','c3'],['pp','Present perfect','c4'],['fut','Future (will)','c5']],items:[
  ['usually','ps'],['every day','ps'],['now','pc'],['at the moment','pc'],['yesterday','past'],['two years ago','past'],['last week','past'],['already','pp'],['since 2015','pp'],['ever','pp'],['tomorrow','fut'],['next year','fut']]}
};

const MATCHES={
 halves:{title:'Match the halves',intro:'Click the start of a sentence, then its ending. When it matches, you see its type!',pairs:[
  ['If you heat chocolate,','it melts.','zero'],['If I don’t hear from you,','I’ll call you back tomorrow.','first'],['If I were you,','I’d book the hotel now.','second'],['If the line is busy,','you can try again later.','first'],['If you press the red button,','the machine stops.','zero'],['If I had a garden,','I would grow tomatoes.','second'],['If the weather is bad on Saturday,','we might stay inside.','first'],['If I could fly,','I would visit my family every weekend.','second']]}
};

const CHAINS={
 monday:{title:'🙈 A very bad Monday',tag:'first',start:'If I don’t hear my alarm, I’ll get up late.',steps:[
  {o:['If I get up late, I’ll miss the bus.','If I will get up late, I miss the bus.','If I got up late, I’ll miss the bus.'],a:0},
  {o:['If I miss the bus, I’ll be late for work.','If I miss the bus, I would be late for work.','If I’ll miss the bus, I’ll be late for work.'],a:0},
  {o:['If I’m late for work, my manager will be annoyed.','If I’m late for work, my manager is annoyed tomorrow.','If I was late for work, my manager will be annoyed.'],a:0},
  {o:['If my manager is annoyed, I’ll buy her a coffee!','If my manager will be annoyed, I’ll buy her a coffee!','If my manager is annoyed, I bought her a coffee!'],a:0}],
  end:'😄 Moral: if I set two alarms, none of this will happen!'},
 million:{title:'💰 If I won a million euros…',tag:'second',start:'If I won a million euros, I would stop working.',steps:[
  {o:['If I stopped working, I would have lots of free time.','If I stop working, I would have lots of free time.','If I stopped working, I will have lots of free time.'],a:0},
  {o:['If I had lots of free time, I would travel around the world.','If I have lots of free time, I would travel around the world.','If I would have lots of free time, I would travel around the world.'],a:0},
  {o:['If I travelled around the world, I would practise English every day.','If I travelled around the world, I practise English every day.','If I will travel around the world, I would practise English every day.'],a:0},
  {o:['If I practised English every day, I would be fluent in a few months!','If I practised English every day, I will be fluent in a few months!','If I practise English every day, I would be fluent in a few months!'],a:0}],
  end:'😉 …but you don’t need a million euros to practise English every day!'}
};

const SHOWDOWN=[
 ['If you heat ice, it melts.','zero'],['If I’m tired, I go to bed early.','zero'],['If you press this button, the door opens.','zero'],['Plants die if they don’t get water.','zero'],['If it rains, the grass gets wet.','zero'],['If you mix red and white, you get pink.','zero'],['If I drink coffee late, I don’t sleep well.','zero'],['If the light is red, cars stop.','zero'],['What do you do if you feel stressed?','zero'],['If you don’t understand, ask for help.','zero'],
 ['If it rains tomorrow, I’ll stay at home.','first'],['If you call me tonight, I’ll explain.','first'],['We’ll miss the train if we don’t hurry.','first'],['If the room is free, I’ll book it.','first'],['If I finish early, I’ll go for a walk.','first'],['What will you do if the meeting is cancelled?','first'],['If she doesn’t answer, I’ll leave a message.','first'],['I’ll send the file if you give me your email.','first'],['If the weather is nice on Sunday, we’ll go to the coast.','first'],['Unless it snows, we’ll drive.','first'],
 ['If I won the lottery, I’d travel the world.','second'],['If I were you, I’d ask for a discount.','second'],['If I had more time, I would learn the piano.','second'],['What would you do if you lost your keys?','second'],['If I lived by the sea, I’d swim every day.','second'],['If I could fly, I would visit my family every weekend.','second'],['She would be happier if she worked less.','second'],['If cats could speak, they’d complain a lot!','second'],['If I spoke Japanese, I’d move to Tokyo.','second'],['If it were possible, I’d change the appointment.','second']
];

const DREAMS=[
 ['If you could live in any city for a year, where would you live?','If I could live in any city for a year, I would live in Edinburgh. I would walk around the old town every day, and I would practise my English in cafés. I would also visit the Highlands.'],
 ['If you had an extra free day every week, what would you do?','If I had an extra free day every week, I would go for long walks on the coast. I would also cook something new and call my family for a long chat.'],
 ['If you found €500 in the street, what would you do?','If I found five hundred euros in the street, I would take it to the police station. If nobody claimed it, I would probably spend it on a weekend away!'],
 ['If you could speak any language perfectly, which one would you choose?','If I could speak any language perfectly, I would choose Italian, because I love the food and the culture. I would travel around Italy and talk to everybody.'],
 ['If you could have dinner with anyone, who would you invite?','If I could have dinner with anyone, I would invite my grandparents. I would ask them about their lives when they were young.'],
 ['If you could change one thing in your town, what would you change?','If I could change one thing in my town, I would create more cycle paths. People would use their cars less and the town would be quieter.'],
 ['If you were on holiday right now, what would you be doing?','If I were on holiday right now, I would probably be sitting on a beach with a good book and an ice cream!'],
 ['If you could learn a new skill in one week, what would it be?','If I could learn a new skill in one week, I would learn to play the guitar. I would play songs for my family at Christmas.'],
 ['If you could take one person on a trip, who would you take and where?','If I could take one person on a trip, I would take my best friend to New York. We would visit museums and walk in Central Park.']
];

const MEMORY=[['put off','postpone'],['call off','cancel'],['find out','discover'],['look after','take care of'],['set off','start a journey'],['run out of','have no more'],['get on with','have a good relationship'],['hang up','end a phone call']];

const PV=[
 {c:'📞 Phone & messages',v:'call back',t:'separable',fr:'rappeler',m:'to return a phone call',ex:'If the line is busy, I’ll call back later.',tag:'first'},
 {c:'📞 Phone & messages',v:'hang up',t:'no object',fr:'raccrocher',m:'to end a phone call',ex:'If someone is rude on the phone, I hang up.',tag:'zero'},
 {c:'📞 Phone & messages',v:'hold on',t:'no object',fr:'patienter, ne pas quitter',m:'to wait a moment',ex:'If you hold on a second, I’ll check the information.',tag:'first'},
 {c:'📞 Phone & messages',v:'get through (to)',t:'inseparable',fr:'joindre (au téléphone)',m:'to manage to contact someone',ex:'If I can’t get through to the office, I’ll send an email.',tag:'first'},
 {c:'📞 Phone & messages',v:'speak up',t:'no object',fr:'parler plus fort',m:'to speak more loudly',ex:'If the line is bad, I ask people to speak up.',tag:'zero'},
 {c:'📞 Phone & messages',v:'pick up',t:'separable',fr:'décrocher',m:'to answer the phone',ex:'If nobody picks up, I’ll leave a message.',tag:'first'},
 {c:'📞 Phone & messages',v:'get back to',t:'inseparable',fr:'revenir vers quelqu’un',m:'to contact someone later with an answer',ex:'If you send me the details, I’ll get back to you today.',tag:'first'},
 {c:'📞 Phone & messages',v:'cut off',t:'separable (often: get cut off)',fr:'être coupé',m:'to lose the connection',ex:'If we get cut off, I’ll call you straight back.',tag:'first'},
 {c:'🗓️ Plans & appointments',v:'set up',t:'separable',fr:'organiser, mettre en place',m:'to arrange or organise',ex:'If you’re free on Friday, I’ll set up a call.',tag:'first'},
 {c:'🗓️ Plans & appointments',v:'put off',t:'separable',fr:'reporter',m:'to postpone',ex:'If it rains, we’ll put off the picnic until Sunday.',tag:'first'},
 {c:'🗓️ Plans & appointments',v:'call off',t:'separable',fr:'annuler',m:'to cancel',ex:'If the speaker were ill, they would call off the conference.',tag:'second'},
 {c:'🗓️ Plans & appointments',v:'bring forward',t:'separable',fr:'avancer (une date)',m:'to move to an earlier time',ex:'If the room is free, we can bring the meeting forward to 10.',tag:'first'},
 {c:'🗓️ Plans & appointments',v:'fit in',t:'separable',fr:'trouver un créneau',m:'to find time for someone',ex:'If you come early, I can fit you in at 9.',tag:'first'},
 {c:'🗓️ Plans & appointments',v:'look forward to',t:'inseparable (+ -ing / noun)',fr:'avoir hâte de',m:'to feel happy about a future event',ex:'If the trip is confirmed, I’ll look forward to it all year!',tag:'first'},
 {c:'🗓️ Plans & appointments',v:'turn up',t:'no object',fr:'arriver, se présenter',m:'to arrive (often unexpectedly)',ex:'If the visitor turns up early, I’ll offer him a coffee.',tag:'first'},
 {c:'🗓️ Plans & appointments',v:'sort out',t:'separable',fr:'régler, arranger',m:'to solve or organise',ex:'If there’s a problem with the booking, I’ll sort it out.',tag:'first'},
 {c:'🛠️ Problems & solutions',v:'break down',t:'no object',fr:'tomber en panne',m:'to stop working (car, machine)',ex:'If the car breaks down, we call the insurance company.',tag:'zero'},
 {c:'🛠️ Problems & solutions',v:'run out of',t:'inseparable',fr:'manquer de, être à court de',m:'to have no more of something',ex:'If we run out of milk, I’ll go to the shop.',tag:'first'},
 {c:'🛠️ Problems & solutions',v:'work out',t:'separable',fr:'trouver (une solution)',m:'to find the answer',ex:'If we work together, we’ll work it out.',tag:'first'},
 {c:'🛠️ Problems & solutions',v:'find out',t:'separable',fr:'découvrir, se renseigner',m:'to discover information',ex:'If I find out the price, I’ll tell you.',tag:'first'},
 {c:'🛠️ Problems & solutions',v:'look into',t:'inseparable',fr:'examiner, étudier',m:'to investigate',ex:'If you send me the reference, I’ll look into it.',tag:'first'},
 {c:'🛠️ Problems & solutions',v:'deal with',t:'inseparable',fr:'s’occuper de, gérer',m:'to handle a problem',ex:'If I were the manager, I would deal with complaints quickly.',tag:'second'},
 {c:'🛠️ Problems & solutions',v:'carry on',t:'no object (+ -ing)',fr:'continuer',m:'to continue',ex:'If you make a mistake, don’t stop — carry on!',tag:'zero'},
 {c:'🛠️ Problems & solutions',v:'go wrong',t:'no object',fr:'mal tourner',m:'to have a problem',ex:'If something goes wrong, call me.',tag:'zero'},
 {c:'✈️ Travel & getting around',v:'check in',t:'no object',fr:'s’enregistrer',m:'to register at a hotel or airport',ex:'If you arrive after 10 pm, you check in at the night desk.',tag:'zero'},
 {c:'✈️ Travel & getting around',v:'check out',t:'no object',fr:'quitter l’hôtel',m:'to leave a hotel and pay',ex:'If we check out late, will they charge us?',tag:'first'},
 {c:'✈️ Travel & getting around',v:'set off',t:'no object',fr:'partir, se mettre en route',m:'to start a journey',ex:'If we set off at 7, we’ll avoid the traffic.',tag:'first'},
 {c:'✈️ Travel & getting around',v:'get on / get off',t:'inseparable',fr:'monter / descendre (bus, train)',m:'to enter / leave public transport',ex:'If you get off at the next stop, you’ll see the museum.',tag:'first'},
 {c:'✈️ Travel & getting around',v:'pick up',t:'separable',fr:'aller chercher quelqu’un',m:'to collect someone',ex:'If your train is late, I’ll pick you up at the station.',tag:'first'},
 {c:'✈️ Travel & getting around',v:'drop off',t:'separable',fr:'déposer quelqu’un',m:'to take someone somewhere and leave them',ex:'If I had a car, I would drop you off at the airport.',tag:'second'},
 {c:'✈️ Travel & getting around',v:'look around',t:'no object',fr:'visiter, faire un tour',m:'to explore a place',ex:'If we have time, we’ll look around the old town.',tag:'first'},
 {c:'👨‍👩‍👧 Family & social life',v:'catch up (with)',t:'no object / inseparable',fr:'prendre des nouvelles',m:'to talk after a long time',ex:'If my cousin calls this weekend, we’ll catch up for hours!',tag:'first'},
 {c:'👨‍👩‍👧 Family & social life',v:'get together',t:'no object',fr:'se retrouver',m:'to meet socially',ex:'If everyone is free, we’ll get together at Christmas.',tag:'first'},
 {c:'👨‍👩‍👧 Family & social life',v:'get on (well) with',t:'inseparable',fr:'bien s’entendre avec',m:'to have a good relationship',ex:'If colleagues get on well, they usually work better together.',tag:'zero'},
 {c:'👨‍👩‍👧 Family & social life',v:'look after',t:'inseparable',fr:'s’occuper de',m:'to take care of',ex:'If I lived nearer, I would look after my neighbour’s dog.',tag:'second'},
 {c:'👨‍👩‍👧 Family & social life',v:'grow up',t:'no object',fr:'grandir',m:'to become an adult',ex:'If children grow up with two languages, they often learn others easily.',tag:'zero'},
 {c:'👨‍👩‍👧 Family & social life',v:'come over',t:'no object',fr:'passer (chez quelqu’un)',m:'to visit someone’s home',ex:'If you come over on Saturday, I’ll make a cake.',tag:'first'},
 {c:'📄 Documents & forms',v:'fill in',t:'separable',fr:'remplir (un formulaire)',m:'to complete a form',ex:'If you fill in this form, we’ll process your request.',tag:'first'},
 {c:'📄 Documents & forms',v:'send back',t:'separable',fr:'renvoyer',m:'to return by post or email',ex:'If the product is damaged, send it back.',tag:'zero'},
 {c:'📄 Documents & forms',v:'print out',t:'separable',fr:'imprimer',m:'to print a document',ex:'If you print out the ticket, you won’t need your phone.',tag:'first'},
 {c:'📄 Documents & forms',v:'write down',t:'separable',fr:'noter',m:'to write information on paper',ex:'If I don’t write things down, I forget them.',tag:'zero'},
 {c:'📄 Documents & forms',v:'look up',t:'separable',fr:'chercher (un mot, une info)',m:'to find information in a dictionary or online',ex:'If I don’t know a word, I look it up.',tag:'zero'},
 {c:'📄 Documents & forms',v:'go over',t:'inseparable',fr:'revoir, relire',m:'to check or review',ex:'If we go over the notes together, you’ll feel more confident.',tag:'first'},
 {c:'📄 Documents & forms',v:'hand in',t:'separable',fr:'remettre, rendre',m:'to give a document to someone in charge',ex:'If you hand in the report late, the manager won’t be happy.',tag:'first'}
];

/* ===================== RENDERERS ===================== */
function mcqCard(it,i,label){const opts=it.o.map(o=>`<button type="button" data-value="${esc(o)}">${esc(o)}</button>`).join('');const ans=typeof it.a==='number'?it.o[it.a]:it.a;const topic=it.topic?` <span class="tag none">${esc(it.topic)}</span>`:'';return `<article class="exercise-card mcq" data-answer="${esc(ans)}" data-explanation="${esc(it.why||'')}"><p class="qnum">${label??i+1}${topic}</p><h3>${it.q}</h3><div class="choices">${opts}</div><div class="support-buttons"><button class="hint-btn" type="button" data-hint="${esc(it.h||'Look again at the rule above.')}">Hint</button><button class="answer-btn" type="button">Answer</button></div><p class="feedback" aria-live="polite"></p></article>`}
function fillCard(it){const p=esc(it.p).replace('___','<input type="text" autocomplete="off" aria-label="answer">');return `<article class="exercise-card fill" data-answer="${esc(it.a)}" data-explanation="${esc(it.why||'')}"><p>${p}</p><div class="support-buttons"><button class="hint-btn" type="button" data-hint="${esc(it.h||'')}">Hint</button><button class="check-fill" type="button">Check</button><button class="answer-btn" type="button">Answer</button></div><p class="feedback"></p></article>`}
$$('[data-bank]').forEach(box=>{const data=BANK[box.dataset.bank]||[];const start=parseInt(box.dataset.start||'1',10);box.innerHTML=data.map((it,i)=>it.p?fillCard(it):mcqCard(it,i,start+i)).join('')});

$$('.sort-game').forEach(box=>{const d=SORTS[box.dataset.sort];if(!d)return;box.innerHTML=`<div class="game-head"><div><span class="game-badge">🎮 SORTING GAME</span><h3>${esc(d.title)}</h3><p>${esc(d.intro)}</p></div><div><span class="game-score">✓ <b class="sort-done">0</b> / ${d.items.length}</span> <button class="button small sort-reset" type="button">↻</button></div></div><div class="sort-pool">${shuffle(d.items.map((x,i)=>[x,i])).map(([x,i])=>`<button type="button" class="sort-item" draggable="true" data-trackable data-bin="${esc(x[1])}" data-i="${i}">${esc(x[0])}</button>`).join('')}</div><div class="sort-bins">${d.bins.map(b=>`<div class="sort-bin bin-${b[2]}" data-bin="${esc(b[0])}"><h4>${esc(b[1])}</h4></div>`).join('')}</div><p class="game-msg"></p>`});

$$('.match-game').forEach(box=>{const d=MATCHES[box.dataset.match];if(!d)return;box.innerHTML=`<div class="game-head"><div><span class="game-badge">🧩 GAME 2</span><h3>${esc(d.title)}</h3><p>${esc(d.intro)}</p></div><span class="game-score">✓ <b class="match-done">0</b> / ${d.pairs.length}</span></div><div class="match-cols"><div class="m-left-col">${d.pairs.map((p,i)=>`<button type="button" class="m-item m-left" data-key="${i}" data-tag="${p[2]}" data-trackable>${esc(p[0])}</button>`).join('')}</div><div class="m-right-col">${shuffle(d.pairs.map((p,i)=>`<button type="button" class="m-item m-right" data-key="${i}">${esc(p[1])}</button>`)).join('')}</div></div><p class="game-msg"></p>`});

$$('.chain-game').forEach(box=>{const d=CHAINS[box.dataset.chain];if(!d)return;box.innerHTML=`<h4 style="margin:.2rem 0">${esc(d.title)} <span class="tag ${d.tag}">${d.tag}</span></h4><div class="chain"><div class="domino">${esc(d.start)}</div></div>${d.steps.map((s,i)=>`<div class="chain-step${i===0?' active':''}" data-trackable data-step="${i}" data-answer="${esc(s.o[s.a])}"><p class="mini-label">Choose domino ${i+2}</p><div class="choices">${shuffle(s.o.slice()).map(o=>`<button type="button" data-value="${esc(o)}">${esc(o)}</button>`).join('')}</div></div>`).join('')}<div class="chain-end">${esc(d.end)}</div><button class="button small chain-reset" type="button" style="margin-top:.6rem">↻ Restart story</button>`});

// phrasal verb bank
(function(){const sel=$('#pvCat'),grid=$('#pvGrid');if(!sel)return;const cats=[...new Set(PV.map(p=>p.c))];sel.innerHTML=cats.map(c=>`<option>${esc(c)}</option>`).join('')+'<option value="all">🌍 All categories</option>';
 function verbHtml(v){const parts=v.split(' ');return `${esc(parts[0])} <em>${esc(parts.slice(1).join(' '))}</em>`}
 function render(){const c=sel.value;const list=c==='all'?PV:PV.filter(p=>p.c===c);$('#pvCount').textContent=list.length+' phrasal verbs';grid.innerHTML=list.map(p=>`<article class="pv-card"><div class="pv-verb">${verbHtml(p.v)}</div><p class="pv-type">${esc(p.t)}</p><p><strong>${esc(p.m)}</strong></p><p class="fr">🇫🇷 ${esc(p.fr)}</p><div class="pv-example"><span class="tag ${p.tag}">${p.tag}</span> <span class="say">${esc(p.ex)}</span></div></article>`).join('');addSayButtons(grid)}
 sel.addEventListener('change',render);render();})();

// memory game
function buildMemory(box){const grid=$('.memory-grid',box);const cards=shuffle(MEMORY.flatMap((p,i)=>[{k:i,t:p[0],pv:true},{k:i,t:p[1],pv:false}]));grid.innerHTML=cards.map(c=>`<button type="button" class="mem-card" data-k="${c.k}"><span class="face front">?</span><span class="face back${c.pv?' pv':''}">${esc(c.t)}</span></button>`).join('');$('.mem-moves',box).textContent='0';$('.mem-pairs',box).textContent='0';$('.game-msg',box).textContent='';
 let open=[],moves=0,pairs=0,lock=false;
 $$('.mem-card',grid).forEach(card=>card.addEventListener('click',()=>{if(lock||card.classList.contains('flipped'))return;card.classList.add('flipped');open.push(card);if(open.length===2){moves++;$('.mem-moves',box).textContent=moves;const [a,b]=open;if(a.dataset.k===b.dataset.k){a.classList.add('matched');b.classList.add('matched');pairs++;$('.mem-pairs',box).textContent=pairs;open=[];if(pairs===MEMORY.length){const m=$('.game-msg',box);m.textContent=`🎉 Brilliant! All pairs found in ${moves} moves.`;m.className='game-msg good';markAttempt(box,true);state.games.memory={moves,time:Date.now()};save();toast('Memory game complete!')}}else{lock=true;setTimeout(()=>{a.classList.remove('flipped');b.classList.remove('flipped');open=[];lock=false},900)}}}))}
$$('.memory-game').forEach(box=>{buildMemory(box);$('.mem-reset',box)?.addEventListener('click',()=>buildMemory(box))});

// error hunt sentences
$$('.error-hunt').forEach(card=>{const words=card.dataset.sentence.split(' ');$('.eh-sentence',card).innerHTML=words.map((w,i)=>`<button type="button" class="eh-word" data-i="${i}">${esc(w)}</button>`).join('')});

/* ===================== IDs for tracking ===================== */
$$('.exercise-card,[data-trackable]').forEach((el,i)=>{el.dataset.eid='e'+i});
function idFor(el){return el.dataset.eid||(el.dataset.eid='x'+Math.random().toString(36).slice(2,8))}
function groupOf(el){return el.dataset.group||el.closest('[data-group]')?.dataset.group||''}

/* ===================== SAVE / LOAD ===================== */
function save(){const data={state,fields:{}};$$('textarea,input[type="text"],input[type="url"],input[type="number"],input[type="date"],select').forEach(el=>{if(el.id)data.fields[el.id]=el.value});data.productions=$$('.production-done').map(x=>x.checked);try{localStorage.setItem(STORE,JSON.stringify(data))}catch(e){}}
function load(){try{const d=JSON.parse(localStorage.getItem(STORE)||'{}');if(d.state)Object.assign(state,d.state);state.games=state.games||{};Object.entries(d.fields||{}).forEach(([id,v])=>{const el=document.getElementById(id);if(el)el.value=v});$$('.production-done').forEach((x,i)=>x.checked=!!(d.productions||[])[i]);}catch(e){}}

/* ===================== TOOLBAR ===================== */
$('#frToggle')?.addEventListener('change',e=>document.body.classList.toggle('hide-fr',!e.target.checked));
function setFont(delta){const root=document.documentElement;const cur=parseFloat(getComputedStyle(root).getPropertyValue('--base'))||17;root.style.setProperty('--base',Math.max(14,Math.min(22,cur+delta))+'px')}
$('#fontDown')?.addEventListener('click',()=>setFont(-1));$('#fontUp')?.addEventListener('click',()=>setFont(1));$('#fontReset')?.addEventListener('click',()=>document.documentElement.style.setProperty('--base','17px'));
$('#printBtn')?.addEventListener('click',()=>{refreshAll();window.print()});$('#printReport')?.addEventListener('click',()=>{refreshAll();window.print()});
let lessonSeconds=0,lessonTimerId=null;
function renderLessonTimer(){const m=Math.floor(lessonSeconds/60),sec=lessonSeconds%60;$('#lessonTimer').textContent=String(m).padStart(2,'0')+':'+String(sec).padStart(2,'0')}
$('#timerToggle')?.addEventListener('click',()=>{if(lessonTimerId){clearInterval(lessonTimerId);lessonTimerId=null;$('#timerToggle').textContent='▶'}else{lessonTimerId=setInterval(()=>{lessonSeconds++;renderLessonTimer()},1000);$('#timerToggle').textContent='❚❚'}});
$('#timerReset')?.addEventListener('click',()=>{lessonSeconds=0;renderLessonTimer()});

/* ===================== SPEECH ===================== */
function speak(text){if(!('speechSynthesis'in window)){toast('Speech is not available in this browser.');return}speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang=$('#voiceSelect')?.value||'en-GB';u.rate=parseFloat($('#speedSelect')?.value||'.92');const voices=speechSynthesis.getVoices();const lang=u.lang.toLowerCase();const v=voices.find(x=>x.lang.toLowerCase().replace('_','-')===lang)||voices.find(x=>x.lang.toLowerCase().startsWith('en'));if(v)u.voice=v;speechSynthesis.speak(u)}
if('speechSynthesis'in window){speechSynthesis.getVoices();speechSynthesis.onvoiceschanged=()=>speechSynthesis.getVoices()}
$$('.speak-btn').forEach(b=>b.addEventListener('click',()=>speak(b.dataset.speak||b.closest('.model-panel,.scenario-card')?.innerText||'')));
function addSayButtons(root=document){$$('.say',root).forEach(el=>{if(el.querySelector('.say-btn'))return;const txt=el.textContent.trim();const b=document.createElement('button');b.type='button';b.className='say-btn';b.title='Listen';b.textContent='🔊';b.addEventListener('click',e=>{e.stopPropagation();speak(txt)});el.appendChild(b)})}
addSayButtons();

/* ===================== EXPLAINER TABS ===================== */
$$('.explain').forEach(ex=>{const tabs=$$('.explain-tab',ex);function show(id){tabs.forEach(t=>t.classList.toggle('active',t.dataset.panel===id));$$(':scope > .explain-panel',ex).forEach(p=>p.classList.toggle('active',p.id===id))}
 tabs.forEach(t=>t.addEventListener('click',()=>show(t.dataset.panel)));
 $$('button.explain-next',ex).forEach(b=>b.addEventListener('click',()=>{const cur=tabs.findIndex(t=>t.classList.contains('active'));const nxt=tabs[cur+1];if(nxt){show(nxt.dataset.panel);ex.scrollIntoView({behavior:'smooth',block:'start'})}}))});

/* ===================== ATTEMPTS ===================== */
function markAttempt(el,correct){const id=idFor(el);state.attempts[id]={correct:!!correct,group:groupOf(el),time:Date.now()};if(el.classList.contains('exercise-card')){el.classList.toggle('correct',!!correct);el.classList.toggle('incorrect',!correct)}save();refreshAll()}
function showHint(btn){const card=btn.closest('.exercise-card');let box=$('.hint-box',card);if(!box){box=document.createElement('div');box.className='hint-box';btn.parentElement.after(box)}box.textContent='💡 '+(btn.dataset.hint||'Look again at the rule above.')}
$$('.hint-btn').forEach(b=>b.addEventListener('click',()=>showHint(b)));
function showAnswer(el){if(el.classList.contains('multi-fill')){$$('input',el).forEach(i=>{if(!i.value)i.value=i.dataset.keywords.split('|')[0]});return}if(el.classList.contains('builder')){$$('select',el).forEach(s=>s.value=s.dataset.answer);return}let box=$('.answer-box',el);if(!box){box=document.createElement('div');box.className='answer-box';$('.support-buttons',el)?.after(box)}box.innerHTML='<strong>Answer:</strong> '+esc((el.dataset.answer||'').split('|')[0])}
$$('.answer-btn').forEach(b=>b.addEventListener('click',()=>showAnswer(b.closest('.exercise-card'))));

// MCQs
$$('.mcq .choices').forEach(c=>{shuffle([...c.children]).forEach(x=>c.appendChild(x))});
$$('.mcq .choices button').forEach(b=>b.addEventListener('click',()=>{const card=b.closest('.mcq');$$('.choices button',card).forEach(x=>x.classList.remove('selected','correct-choice','wrong-choice'));b.classList.add('selected');const ok=b.dataset.value===card.dataset.answer;b.classList.add(ok?'correct-choice':'wrong-choice');if(!ok){const good=$$('.choices button',card).find(x=>x.dataset.value===card.dataset.answer);if(good)good.classList.add('correct-choice')}const f=$('.feedback',card);f.textContent=(ok?'✓ Correct! ':'✗ Not yet. ')+(card.dataset.explanation||'');f.className='feedback '+(ok?'good':'bad');markAttempt(card,ok)}));

// fill-ins
function answersFor(card){return(card.dataset.answer||'').split('|').map(norm)}
$$('.check-fill').forEach(b=>b.addEventListener('click',()=>{const card=b.closest('.fill');const inp=$('input',card);const ok=answersFor(card).includes(norm(inp.value));const f=$('.feedback',card);f.textContent=(ok?'✓ Correct! ':'✗ Not yet. ')+(card.dataset.explanation||'');f.className='feedback '+(ok?'good':'bad');markAttempt(card,ok)}));
$$('.fill input').forEach(inp=>inp.addEventListener('keydown',e=>{if(e.key==='Enter')$('.check-fill',inp.closest('.fill'))?.click()}));

// multi-fill notes (keyword matching)
$$('.check-multi').forEach(b=>b.addEventListener('click',()=>{const card=b.closest('.multi-fill');let all=true;$$('input',card).forEach(i=>{const v=norm(i.value);const ok=!!v&&i.dataset.keywords.split('|').some(k=>v.includes(norm(k)));i.classList.toggle('ok',ok);i.classList.toggle('no',!ok);if(!ok)all=false});const f=$('.feedback',card);f.textContent=all?'✓ Excellent notes — you caught every key detail!':'✗ Some notes are missing or unclear. Listen again (or check the transcript).';f.className='feedback '+(all?'good':'bad');markAttempt(card,all)}));

// response builder
$$('.check-builder').forEach(b=>b.addEventListener('click',()=>{const card=b.closest('.builder');let all=true;$$('select',card).forEach(s=>{const ok=s.value===s.dataset.answer;s.classList.toggle('ok',ok);s.classList.toggle('no',!ok);if(!ok)all=false});const f=$('.feedback',card);f.textContent=all?'✓ Perfect email — conditions, prepositions, phrasal verbs and uncountables all correct!':'✗ Check the red boxes: think about if/unless, will, at/on/in, call me back and information.';f.className='feedback '+(all?'good':'bad');markAttempt(card,all)}));
$$('.builder select').forEach(s=>{const opts=[...s.options].slice(1);shuffle(opts).forEach(o=>s.appendChild(o))});

// word order
$$('.word-order').forEach(card=>{let tokens=shuffle(JSON.parse(card.dataset.tokens||'[]').slice());const bank=$('.token-bank',card),build=$('.sentence-build',card);let selected=[];
 function render(){bank.innerHTML='';tokens.forEach((t,i)=>{const btn=document.createElement('button');btn.type='button';btn.className='token'+(selected.includes(i)?' used':'');btn.textContent=t;btn.disabled=selected.includes(i);btn.addEventListener('click',()=>{selected.push(i);render();checkLive()});bank.appendChild(btn)});build.innerHTML='';selected.forEach((idx,pos)=>{const btn=document.createElement('button');btn.type='button';btn.className='built-token';btn.textContent=tokens[idx];btn.title='Click to remove';btn.addEventListener('click',()=>{selected.splice(pos,1);render();checkLive()});build.appendChild(btn)})}
 function phrase(){return selected.map(i=>tokens[i]).join(' ').replace(/\s+([,.!?])/g,'$1')}
 function checkLive(){const f=$('.feedback',card);if(selected.length===tokens.length){const ok=norm(phrase())===norm(card.dataset.answer);f.textContent=ok?'✓ Correct — excellent word order.':'✗ All words are used, but the order is not correct yet.';f.className='feedback '+(ok?'good':'bad');markAttempt(card,ok)}else{f.textContent='';f.className='feedback'}}
 $('.clear-order',card)?.addEventListener('click',()=>{selected=[];render();$('.feedback',card).textContent='';card.classList.remove('correct','incorrect')});render()});

// error hunt
$$('.error-hunt').forEach(card=>{const wrong=card.dataset.wrong.split(',').map(Number);let done=false;$$('.eh-word',card).forEach(w=>w.addEventListener('click',()=>{if(done)return;const f=$('.feedback',card);if(wrong.includes(+w.dataset.i)){done=true;wrong.forEach(i=>$(`.eh-word[data-i="${i}"]`,card)?.classList.add('hit'));const fix=$('.eh-fix',card);fix.textContent='✓ '+card.dataset.answer;fix.classList.add('show');f.textContent='🎯 Found it! '+(card.dataset.explanation||'');f.className='feedback good';markAttempt(card,true)}else{w.classList.remove('shake');void w.offsetWidth;w.classList.add('shake');f.textContent='✗ That word is fine. Look again!';f.className='feedback bad';markAttempt(card,false)}}))});

// sorting games
$$('.sort-game').forEach(box=>{const d=SORTS[box.dataset.sort];if(!d)return;const fresh=box.innerHTML;let sel=null;
 function bind(){const msg=$('.game-msg',box);
  function place(item,bin){if(!item||item.classList.contains('placed-ok'))return;const ok=item.dataset.bin===bin.dataset.bin;markAttempt(item,ok);if(ok){item.classList.remove('selected');item.classList.add('placed-ok');item.draggable=false;bin.appendChild(item);const n=$$('.sort-item.placed-ok',box).length;$('.sort-done',box).textContent=n;msg.textContent='✓ Yes!';msg.className='game-msg good';if(n===d.items.length){msg.textContent='🎉 Perfect — everything is in the right box!';toast('Sorting game complete!')}}else{item.classList.remove('shake');void item.offsetWidth;item.classList.add('shake');msg.textContent='✗ Not that box — think again!';msg.className='game-msg bad'}sel=null}
  $$('.sort-item',box).forEach(it=>{it.addEventListener('click',()=>{if(it.classList.contains('placed-ok'))return;$$('.sort-item',box).forEach(x=>x.classList.remove('selected'));it.classList.add('selected');sel=it});it.addEventListener('dragstart',e=>{sel=it;e.dataTransfer.setData('text/plain',it.dataset.i)})});
  $$('.sort-bin',box).forEach(bin=>{bin.addEventListener('click',e=>{if(e.target.closest('.sort-item'))return;if(sel)place(sel,bin)});bin.addEventListener('dragover',e=>{e.preventDefault();bin.classList.add('over')});bin.addEventListener('dragleave',()=>bin.classList.remove('over'));bin.addEventListener('drop',e=>{e.preventDefault();bin.classList.remove('over');place(sel,bin)})});
  $('.sort-reset',box)?.addEventListener('click',()=>{const ids=$$('.sort-item',box).map(x=>[x.dataset.i,x.dataset.eid]);box.innerHTML=fresh;const map=Object.fromEntries(ids);$$('.sort-item',box).forEach(x=>x.dataset.eid=map[x.dataset.i]);const pool=$('.sort-pool',box);shuffle($$('.sort-item',pool)).forEach(x=>pool.appendChild(x));sel=null;bind()})}
 bind()});

// match game
$$('.match-game').forEach(box=>{let left=null;const msg=$('.game-msg',box);const total=$$('.m-left',box).length;
 $$('.m-left',box).forEach(b=>b.addEventListener('click',()=>{if(b.classList.contains('matched'))return;$$('.m-left',box).forEach(x=>x.classList.remove('selected'));b.classList.add('selected');left=b}));
 $$('.m-right',box).forEach(b=>b.addEventListener('click',()=>{if(b.classList.contains('matched'))return;if(!left){msg.textContent='👉 First click the beginning of a sentence (left).';msg.className='game-msg';return}if(left.dataset.key===b.dataset.key){left.classList.remove('selected');left.classList.add('matched');b.classList.add('matched');const tag=left.dataset.tag;left.insertAdjacentHTML('beforeend',` <span class="tag ${tag}">${tag}</span>`);markAttempt(left,true);const n=$$('.m-left.matched',box).length;$('.match-done',box).textContent=n;msg.textContent='✓ '+left.textContent.replace(/(zero|first|second)$/,'').trim()+' '+b.textContent;msg.className='game-msg good';if(n===total){msg.textContent='🎉 All matched — well done!';toast('Matching game complete!')}left=null}else{b.classList.remove('shake');void b.offsetWidth;b.classList.add('shake');markAttempt(left,false);msg.textContent='✗ Those halves don’t go together — check the verbs!';msg.className='game-msg bad'}}))});

// chain games
$$('.chain-game').forEach(box=>{const d=CHAINS[box.dataset.chain];if(!d)return;
 $$('.chain-step',box).forEach((step,i)=>{$$('button',step).forEach(btn=>btn.addEventListener('click',()=>{if(btn.dataset.value===step.dataset.answer){markAttempt(step,true);const dom=document.createElement('div');dom.className='domino';dom.textContent=btn.dataset.value;$('.chain',box).appendChild(dom);step.classList.remove('active');const next=$$('.chain-step',box)[i+1];if(next)next.classList.add('active');else{$('.chain-end',box).classList.add('show');toast('Story complete!')}}else{btn.classList.add('wrong-choice','shake');markAttempt(step,false);setTimeout(()=>btn.classList.remove('shake'),400)}}))});
 $('.chain-reset',box)?.addEventListener('click',()=>{$$('.chain .domino',box).slice(1).forEach(x=>x.remove());$$('.chain-step',box).forEach((s,i)=>{s.classList.toggle('active',i===0);$$('button',s).forEach(b=>b.classList.remove('wrong-choice'))});$('.chain-end',box).classList.remove('show')})});

/* ===================== REALITY SLIDER ===================== */
(function(){const s=$('#realitySlider');if(!s)return;const zones=[
 {max:33,tag:'second',label:'second conditional',sentence:'If I had free time this weekend, I would walk along the coast.',why:'You are imagining: you don’t really have free time this weekend → past + would.'},
 {max:79,tag:'first',label:'first conditional',sentence:'If I have free time this weekend, I will walk along the coast.',why:'A real possibility: maybe you will have time, maybe not → present + will.'},
 {max:100,tag:'zero',label:'zero conditional',sentence:'If I have free time at the weekend, I walk along the coast.',why:'It’s your habit — every weekend, every time → present + present.'}];
 function upd(){const z=zones.find(z=>+s.value<=z.max);const t=$('#sliderTag');t.className='tag '+z.tag;t.textContent=z.label;$('#sliderSentence').textContent=z.sentence;$('#sliderWhy').textContent=z.why}
 s.addEventListener('input',upd);$('#sliderSpeak')?.addEventListener('click',()=>speak($('#sliderSentence').textContent));upd()})();

/* ===================== DREAM MACHINE ===================== */
(function(){let cur=null;const p=$('#dreamPrompt');if(!p)return;
 $('#dreamSpin').addEventListener('click',()=>{let n;do{n=Math.floor(Math.random()*DREAMS.length)}while(DREAMS.length>1&&n===cur);cur=n;p.classList.remove('spin');void p.offsetWidth;p.classList.add('spin');p.textContent=DREAMS[n][0];$('#dreamModel').classList.remove('show')});
 $('#dreamListen').addEventListener('click',()=>{if(cur===null){toast('Spin first!');return}speak(DREAMS[cur][0])});
 $('#dreamShow').addEventListener('click',()=>{if(cur===null){toast('Spin first!');return}const m=$('#dreamModel');m.innerHTML=`<p><span class="tag second">second</span> ${esc(DREAMS[cur][1])}</p>`;const b=document.createElement('button');b.type='button';b.className='button small';b.textContent='▶ Listen';b.addEventListener('click',()=>speak(DREAMS[cur][1]));m.appendChild(b);m.classList.add('show')})})();

/* ===================== SHOWDOWN ===================== */
(function(){const root=$('#showdown');if(!root)return;let deck=[],cur=null,score=0,streak=0,lives=3,time=60,timer=null,mistakes=[],answered=0,correct=0,busy=false;
 const labels={zero:'ZERO',first:'FIRST',second:'SECOND'};
 function stats(){$('#sdTime').textContent=time;$('#sdScore').textContent=score;$('#sdStreak').textContent=streak;$('#sdLives').textContent='❤️'.repeat(lives)||'0';$('#sdBest').textContent=state.games.showdown?.best||0;$('#sdBar').style.width=(time/60*100)+'%'}
 function next(){if(!deck.length)deck=shuffle(SHOWDOWN.slice());cur=deck.pop();$('#sdSentence').textContent=cur[0];busy=false}
 function end(){clearInterval(timer);timer=null;$('#sdButtons').hidden=true;$('#sdStart').hidden=false;$('#sdStart').textContent='↻ Play again';const best=Math.max(score,state.games.showdown?.best||0);state.games.showdown={best,last:score,answered,correct,played:(state.games.showdown?.played||0)+1};save();refreshAll();$('#sdSentence').textContent=`Game over! Score: ${score} ⭐ (${correct}/${answered} correct)`;const r=$('#sdReview');r.hidden=false;r.innerHTML=mistakes.length?'<strong>📘 Review your mistakes:</strong><ul>'+mistakes.map(m=>`<li>“${esc(m[0])}” → <span class="tag ${m[1]}">${m[1]}</span></li>`).join('')+'</ul>':'<strong>🏆 No mistakes — amazing!</strong>';stats()}
 $('#sdStart').addEventListener('click',()=>{score=0;streak=0;lives=3;time=60;mistakes=[];answered=0;correct=0;deck=shuffle(SHOWDOWN.slice());$('#sdStart').hidden=true;$('#sdReview').hidden=true;$('#sdButtons').hidden=false;$('#sdFeedback').textContent='';stats();next();timer=setInterval(()=>{time--;stats();if(time<=0)end()},1000)});
 $$('#sdButtons button').forEach(b=>b.addEventListener('click',()=>{if(!cur||busy||!timer)return;busy=true;answered++;const ok=b.dataset.type===cur[1];const fb=$('#sdFeedback');if(ok){correct++;streak++;const bonus=streak>=3?5:0;score+=10+bonus;fb.textContent='✓ '+labels[cur[1]]+'!'+(bonus?` 🔥 +${bonus} streak bonus`:'');root.classList.add('flash-good')}else{streak=0;lives--;mistakes.push(cur);fb.textContent=`✗ It was ${labels[cur[1]]}.`;root.classList.add('flash-bad')}stats();setTimeout(()=>{root.classList.remove('flash-good','flash-bad');if(lives<=0)end();else next()},ok?450:1100)}));
 stats()})();

/* ===================== TRANSCRIPTS / MODELS / MODES ===================== */
function bindTranscript(btn,box){$(btn)?.addEventListener('click',()=>{const t=$(box);t.hidden=!t.hidden;$(btn).textContent=t.hidden?'Show transcript':'Hide transcript'})}
bindTranscript('#transcriptToggle','#lilateTranscript');bindTranscript('#transcriptToggle2','#lilateTranscript2');
$$('.model-tab').forEach(btn=>btn.addEventListener('click',()=>{const target=document.getElementById(btn.dataset.model);if(!target)return;const wrap=btn.closest('.model-card,.production-card');$$('.model-tab',wrap).forEach(x=>x.classList.remove('active'));$$('.model-panel',wrap).forEach(x=>x.classList.remove('active'));btn.classList.add('active');target.classList.add('active')}));
$$('.mode-btn').forEach(btn=>btn.addEventListener('click',()=>{state.mode=btn.dataset.mode;$$('.mode-btn').forEach(x=>x.classList.toggle('active',x===btn));document.body.classList.toggle('independent',state.mode==='independent');$('#modeLabel').textContent=state.mode==='independent'?'Try first. Use support only after your attempt.':'Hints and answers are available.';save()}));

/* ===================== SECTIONS ===================== */
$$('section[data-track-title]').forEach((sec,i)=>{sec.dataset.trackId='s'+i;const b=$('.complete-toggle',sec);if(!b)return;b.addEventListener('click',()=>{const id=sec.dataset.trackId;state.sections[id]=!state.sections[id];b.classList.toggle('done',state.sections[id]);b.textContent=state.sections[id]?'✓ Section done':'✓ Mark section done';save();refreshAll()})});
function restoreSectionButtons(){$$('section[data-track-title]').forEach(sec=>{const b=$('.complete-toggle',sec);if(b&&state.sections[sec.dataset.trackId]){b.classList.add('done');b.textContent='✓ Section done'}})}

/* ===================== RECORDER ===================== */
let mediaRecorder=null,chunks=[],recStart=0,recTimer=null;
function setRecTime(){if(!recStart)return;const s=Math.floor((Date.now()-recStart)/1000);$('#recordTimer').textContent=String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0')}
$('#recordBtn')?.addEventListener('click',async()=>{try{const stream=await navigator.mediaDevices.getUserMedia({audio:true});chunks=[];mediaRecorder=new MediaRecorder(stream);mediaRecorder.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};mediaRecorder.onstop=()=>{const blob=new Blob(chunks,{type:mediaRecorder.mimeType||'audio/webm'});const url=URL.createObjectURL(blob);const audio=$('#audioPlayback');audio.src=url;audio.hidden=false;const dl=$('#downloadRecording');dl.href=url;dl.hidden=false;stream.getTracks().forEach(t=>t.stop())};mediaRecorder.start();recStart=Date.now();recTimer=setInterval(setRecTime,500);$('#recordStatus').textContent='Recording';document.body.classList.add('recording');$('#recordBtn').disabled=true;$('#stopBtn').disabled=false}catch(e){toast('Microphone access was not available.')}});
$('#stopBtn')?.addEventListener('click',()=>{if(mediaRecorder&&mediaRecorder.state!=='inactive')mediaRecorder.stop();clearInterval(recTimer);$('#recordStatus').textContent='Recorded';document.body.classList.remove('recording');$('#recordBtn').disabled=false;$('#stopBtn').disabled=true});

$$('textarea,input,select').forEach(el=>el.addEventListener('change',()=>{save();refreshAll()}));$$('textarea,input[type="text"],input[type="url"],input[type="number"]').forEach(el=>el.addEventListener('input',save));

/* ===================== SCORES & CFL ===================== */
function category(g){if(g.startsWith('acc'))return'acc';if(g.startsWith('pv'))return'pv';if(g==='listening'||g==='listening2'||g.startsWith('cert'))return'listen';if(g==='final')return'final';return'grammar'}
function scoreFor(filter){const all=Object.values(state.attempts).filter(filter);const c=all.filter(x=>x.correct).length;return{attempted:all.length,correct:c,pct:all.length?Math.round(c/all.length*100):0}}
function scoreLabel(o){return `${o.pct}% (${o.correct}/${o.attempted})`}
function setScore(prefix,o){const a=$('#score'+prefix),b=$('#score'+prefix+'Raw');if(a)a.textContent=o.pct+'%';if(b)b.textContent=`${o.correct} / ${o.attempted} attempted`}
function scores(){return{grammar:scoreFor(x=>category(x.group)==='grammar'),acc:scoreFor(x=>category(x.group)==='acc'),pv:scoreFor(x=>category(x.group)==='pv'),listening:scoreFor(x=>category(x.group)==='listen'),final:scoreFor(x=>category(x.group)==='final'),overall:scoreFor(()=>true)}}
function sectionStats(sec){const cards=$$('.exercise-card,[data-trackable]',sec);let attempted=0,correct=0;cards.forEach(c=>{const a=state.attempts[c.dataset.eid];if(a){attempted++;if(a.correct)correct++}});const prods=$$('.production-done',sec);const done=!!state.sections[sec.dataset.trackId]||(prods.length>0&&prods.every(x=>x.checked));return{attempted,correct,total:cards.length,done}}
function buildActivitySummary(){const wrap=$('#activitySummary');if(!wrap)return;let html='<div class="activity-row header"><span>#</span><span>Section</span><span>What was addressed</span><span>Exercise types</span><span>Status</span></div>';$$('section[data-track-title]').forEach((sec,i)=>{const st=sectionStats(sec);const status=st.done?'Done':st.attempted?'In progress':'Not started';html+=`<div class="activity-row"><span>${String(i).padStart(2,'0')}</span><strong>${esc(sec.dataset.trackTitle)}</strong><span>${esc(sec.dataset.trackFocus)}</span><span>${esc(sec.dataset.trackTypes)}</span><span><span class="activity-status ${st.done?'done':''}">${status}${st.attempted?` · ${st.correct}/${st.attempted}`:''}</span></span></div>`});wrap.innerHTML=html}
function completedSections(){return $$('section[data-track-title]').filter(sec=>{const s=sectionStats(sec);return s.done||s.attempted>0})}
function showdownText(){const s=state.games.showdown;return s?`Conditional Showdown — meilleur score ${s.best} (dernière partie : ${s.last} pts, ${s.correct}/${s.answered} bonnes réponses)`:'Conditional Showdown — non joué'}
function populateCfl(){const sc=scores();const secs=completedSections();const titles=secs.map(s=>s.dataset.trackTitle);const types=[...new Set(secs.flatMap(s=>s.dataset.trackTypes.split(';').map(x=>x.trim())))];
 $('#cflTitle').value='Lesson 11 — Conditions, consequences and solutions · Zero, First & Second Conditional · Accuracy repair · Phrasal verbs · B1 bridge toward LILATE';
 $('#cflObjectives').value='Comprendre quoi/quand/comment/pourquoi utiliser les zero, first et second conditionals (parallèle avec le français) ; distinguer règle/habitude, possibilité future réelle et situation hypothétique ; éviter will/would après if/when (piège « quand » + futur) ; utiliser unless et If I were you ; choisir will/can/might/should ; corriger les erreurs récurrentes (articles, prépositions, his/her et possessifs, pluriels et indénombrables, choix du temps) ; utiliser des phrasal verbs courants dans des situations réelles ; prendre des notes à partir d’un message et formuler une réponse adaptée.';
 $('#cflContent').value='Grammaire : zero conditional (if + présent, présent), first conditional (if + présent, will), second conditional (if + prétérit, would), If I were you, unless, if vs when, formes négatives et interrogatives, ordre des propositions et ponctuation, will/can/might/should. Réparation : a/an/the/article zéro ; at/on/in (temps et lieu) et prépositions dépendantes (depend on, wait for, listen to, married to…) ; pronoms sujets/compléments, his/her selon le possesseur, its/it’s ; pluriels irréguliers et indénombrables (information, advice, news, luggage…) ; mots-signaux et choix du temps. Lexique : ~45 phrasal verbs par thème (téléphone, rendez-vous, problèmes, voyage, famille, documents), types séparables/inséparables et place du pronom.';
 $('#cflActivities').value=(titles.length?titles:['Aucune section validée pour le moment']).join(' ; ')+'\nTypes d’activités : '+(types.length?types.join(', '):'—')+'\nJeux : '+showdownText()+(state.games.memory?` ; Memory phrasal verbs terminé en ${state.games.memory.moves} coups`:'');
 $('#cflSkills').value='Compréhension orale (prise de notes, repérage des conditions) et écrite ; précision grammaticale ; construction de phrases B1 ; interaction orale (jeu de rôle téléphonique) ; clarification et reformulation ; proposition de solution ; production écrite courte et structurée ; lexique naturel (phrasal verbs).';
 $('#cflResults').value=`Résultats automatiques — Conditionnels & jeux : ${scoreLabel(sc.grammar)} ; Réparation (articles, prépositions, pronoms, pluriels, temps) : ${scoreLabel(sc.acc)} ; Phrasal verbs : ${scoreLabel(sc.pv)} ; Compréhension/certification : ${scoreLabel(sc.listening)} ; Retrieval final : ${scoreLabel(sc.final)} ; Global : ${scoreLabel(sc.overall)}. ${showdownText()}. Oral : ${$('#speakingStatus').value}. Écrit : ${$('#writingStatus').value}. Préparation certification : ${$('#certStatus').value}.`;
 $('#cflNext').value='Prochaine étape : questions indirectes (Could you tell me…? Do you know whether…?) et transmission d’informations (reported information) ; réactiver rapidement la distinction first/second et les « petits mots » réparés aujourd’hui ; puis intégration dans des tâches professionnelles complètes avant la simulation finale LILATE.'}
function refreshAll(){const sc=scores();setScore('Grammar',sc.grammar);setScore('Accuracy',sc.acc);setScore('Phrasal',sc.pv);setScore('Listening',sc.listening);setScore('Final',sc.final);setScore('Overall',sc.overall);const n=$('#showdownNote');if(n){const s=state.games.showdown;n.textContent=s?`⚡ Conditional Showdown — best ${s.best} pts · last game ${s.last} pts (${s.correct}/${s.answered} correct)`:'⚡ Conditional Showdown: not played yet.'}buildActivitySummary();populateCfl()}
$('#refreshSummary')?.addEventListener('click',()=>{refreshAll();toast('Tracking refreshed.')});
function activityPlain(){return $$('section[data-track-title]').map((sec,i)=>{const st=sectionStats(sec);const status=st.done?'Terminé':st.attempted?'En cours':'Non commencé';return `${String(i).padStart(2,'0')} — ${sec.dataset.trackTitle}\n   Contenu: ${sec.dataset.trackFocus}\n   Activités: ${sec.dataset.trackTypes}\n   Statut: ${status}${st.attempted?` · score ${st.correct}/${st.attempted}`:''}`}).join('\n')}
function reportText(){refreshAll();return['CFL — COMPTE RENDU DE SÉANCE','',`Intitulé: ${$('#cflTitle').value}`,`Date: ${$('#lessonDate').value||'—'}`,`Durée: ${$('#lessonDuration').value||'—'} min`,`URL: ${$('#lessonUrl').value||'—'}`,'','OBJECTIFS PÉDAGOGIQUES',$('#cflObjectives').value,'','CONTENUS / NOTIONS ABORDÉES',$('#cflContent').value,'','ACTIVITÉS RÉALISÉES',$('#cflActivities').value,'','COMPÉTENCES TRAVAILLÉES',$('#cflSkills').value,'','ÉVALUATION / RÉSULTATS',$('#cflResults').value,'',`Oral — ${$('#speakingStatus').value}: ${$('#speakingComment').value||'—'}`,`Écrit — ${$('#writingStatus').value}: ${$('#writingComment').value||'—'}`,`Certification — ${$('#certStatus').value}: ${$('#certComment').value||'—'}`,'','DÉTAIL DES SECTIONS',activityPlain(),'','NOTES FORMATEUR',$('#trainerNotes').value||'—','','SUITE / AXES DE PROGRESSION',$('#cflNext').value,'',`Generated: ${new Date().toLocaleString('fr-FR')}`].join('\n')}
async function copy(text){try{await navigator.clipboard.writeText(text);return true}catch(e){const ta=document.createElement('textarea');ta.value=text;document.body.appendChild(ta);ta.select();document.execCommand('copy');ta.remove();return true}}
$('#copySummary')?.addEventListener('click',async()=>{await copy(activityPlain());toast('Activity summary copied.')});
$('#copyCflReport')?.addEventListener('click',async()=>{await copy(reportText());$('#reportMessage').textContent='✓ Complete CFL record copied';toast('CFL record copied.')});
function download(name,content,type='text/plain;charset=utf-8'){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([content],{type}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}
$('#downloadTxt')?.addEventListener('click',()=>download('Lesson_11_CFL_Tracking.txt',reportText()));
function csvEscape(v){return '"'+String(v??'').replace(/"/g,'""')+'"'}
$('#downloadCsv')?.addEventListener('click',()=>{refreshAll();const rows=[['Field','Value'],['Title',$('#cflTitle').value],['Date',$('#lessonDate').value],['Duration',$('#lessonDuration').value],['URL',$('#lessonUrl').value],['Objectives',$('#cflObjectives').value],['Content',$('#cflContent').value],['Activities',$('#cflActivities').value],['Skills',$('#cflSkills').value],['Results',$('#cflResults').value],['Speaking status',$('#speakingStatus').value],['Speaking comments',$('#speakingComment').value],['Writing status',$('#writingStatus').value],['Writing comments',$('#writingComment').value],['Certification status',$('#certStatus').value],['Certification comments',$('#certComment').value],['Trainer notes',$('#trainerNotes').value],['Next steps',$('#cflNext').value]];download('Lesson_11_CFL_Tracking.csv','﻿'+rows.map(r=>r.map(csvEscape).join(';')).join('\n'),'text/csv;charset=utf-8')});
$('#resetAll')?.addEventListener('click',()=>{if(!confirm('Reset all exercise answers, scores and saved notes for this lesson?'))return;localStorage.removeItem(STORE);location.reload()});

/* ===================== INIT ===================== */
load();
if(!$('#lessonDate').value)$('#lessonDate').value=new Date().toISOString().slice(0,10);
if(state.mode==='independent'){document.body.classList.add('independent');$$('.mode-btn').forEach(x=>x.classList.toggle('active',x.dataset.mode==='independent'));$('#modeLabel').textContent='Try first. Use support only after your attempt.'}
// re-render phrasal bank if category restored from storage
$('#pvCat')?.dispatchEvent(new Event('change'));
restoreSectionButtons();refreshAll();save();
})();
