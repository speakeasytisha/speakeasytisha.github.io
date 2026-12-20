'use strict';
/* =========================================================
   California Calling · Valérie · Lesson 03
   Taste, Weather & Your Perfect Trip
   ========================================================= */
(function(){
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const KEY='valerie_l03_trip_v2';
let S={};
try{S=JSON.parse(localStorage.getItem(KEY)||'{}')||{}}catch(e){S={}}
S.outcomes=S.outcomes||{};S.wish=S.wish||[];S.plan=S.plan||{};S.games=S.games||{};S.notes=S.notes||{};S.settings=S.settings||{};S.rp=S.rp||{};S.survey=S.survey||{};S.obj=S.obj||{};S.admin=S.admin||{};
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function pick(a){return a[Math.floor(Math.random()*a.length)]}
let toastT;function toast(msg){const t=$('#toast');t.textContent=msg;t.classList.add('show');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('show'),3200)}
function norm(s){return String(s).toLowerCase().replace(/[’‘`´]/g,"'").replace(/[“”]/g,'"').replace(/\s+/g,' ').replace(/[.!?,;:]+$/,'').replace(/\s+([?.!,])/g,'$1').trim()}
function copyText(s){if(navigator.clipboard&&window.isSecureContext){navigator.clipboard.writeText(s).then(()=>toast('Copied ✓')).catch(()=>fallbackCopy(s))}else fallbackCopy(s)}
function fallbackCopy(s){const a=document.createElement('textarea');a.value=s;document.body.append(a);a.select();try{document.execCommand('copy');toast('Copied ✓')}catch(e){toast('Copy not available')}a.remove()}

/* ---------- speech ---------- */
let voices=[];
function loadVoices(){try{voices=speechSynthesis.getVoices()}catch(e){voices=[]}}
if('speechSynthesis' in window){loadVoices();speechSynthesis.onvoiceschanged=loadVoices}
function say(text){
  if(!('speechSynthesis' in window)){toast('Audio is not available in this browser.');return}
  speechSynthesis.cancel();
  const lang=S.settings.accent||'en-US';
  const u=new SpeechSynthesisUtterance(text);u.lang=lang;
  const v=voices.find(v=>v.lang.replace('_','-')===lang)||voices.find(v=>v.lang.replace('_','-').startsWith(lang.slice(0,2)+'-'+lang.slice(3)))||voices.find(v=>/^en[-_]/i.test(v.lang));
  if(v)u.voice=v;
  u.rate=S.settings.slow?0.72:0.92;
  speechSynthesis.speak(u);
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-say]');if(b){e.preventDefault();e.stopPropagation();say(b.dataset.say)}},true);
document.addEventListener('click',e=>{const b=e.target.closest('.model-toggle');if(b){const el=document.getElementById(b.dataset.target);if(el){el.hidden=!el.hidden;b.textContent=el.hidden?b.textContent.replace('Hide','Show'):b.textContent.replace('Show','Hide')}}});

/* ---------- dates ---------- */
function iso(d){return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function fromIso(s){const [y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d,12)}
function addDays(s,n){const d=fromIso(s);d.setDate(d.getDate()+n);return iso(d)}
const DAYS=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
const MONTHS=['January','February','March','April','May','June','July','August','September','October','November','December'];
function niceDate(s,short){const d=fromIso(s);return short?DAYS[d.getDay()].slice(0,3)+' '+d.getDate()+' '+MONTHS[d.getMonth()].slice(0,3):DAYS[d.getDay()]+', '+MONTHS[d.getMonth()]+' '+d.getDate()}
function todayIso(){return iso(new Date())}
function tripDays(){const st=S.settings.start||addDays(todayIso(),1);return Array.from({length:14},(_,i)=>addDays(st,i))}

/* ---------- hotels (from Lesson 2) ---------- */
const HOTELS=[
  {id:'nikko',name:'Hotel Nikko San Francisco',area:'Union Square',lat:37.7856,lng:-122.4097},
  {id:'beacon',name:'Beacon Grand',area:'Union Square',lat:37.7889,lng:-122.4087},
  {id:'fairmont',name:'Fairmont San Francisco',area:'Nob Hill',lat:37.7923,lng:-122.4102},
  {id:'parker',name:'Parker Guest House',area:'Castro / Mission Dolores',lat:37.7614,lng:-122.4286}
];
function hotel(){return HOTELS.find(h=>h.id===S.settings.hotel)||HOTELS[0]}

/* =========================================================
   01 · VOCABULARY
   [English, French, definition, example, emoji]
   ========================================================= */
const VOCAB=[
 {id:'fish',title:'Fish & seafood',icon:'🐟',words:[
  ['salmon','saumon','A pink fish from the Pacific Ocean.','The wild salmon is grilled with lemon.','🐟'],
  ['halibut','flétan','A large white fish with a mild taste.','I’d like the halibut, please.','🐟'],
  ['petrale sole','sole du Pacifique','A thin, delicate local flatfish.','Tadich Grill is famous for its petrale sole.','🐠'],
  ['cod / rock cod','cabillaud / sébaste','White fish, often fried or baked.','The fish tacos are made with rock cod.','🐟'],
  ['tuna','thon','A big fish, often served raw or seared.','The seared tuna is pink in the middle.','🍣'],
  ['oysters','huîtres','Shellfish you often eat raw.','Could we have half a dozen oysters?','🦪'],
  ['clams','palourdes','Small shellfish in two shells.','The clams come in a white wine sauce.','🐚'],
  ['mussels','moules','Black shellfish, cooked with sauce.','I love mussels with garlic.','🐚'],
  ['Dungeness crab','crabe dormeur','The famous local crab of San Francisco.','Dungeness crab season starts in November.','🦀'],
  ['shrimp (US) / prawns (UK)','crevettes','Small pink shellfish.','The shrimp salad is very fresh.','🦐'],
  ['scallops','coquilles Saint-Jacques','Round, sweet shellfish.','The scallops are seared in butter.','🐚'],
  ['squid / calamari','calamar','Seafood with tentacles, often fried.','Fried calamari is a good starter to share.','🦑'],
  ['lobster','homard','A big shellfish with claws.','Lobster is usually very expensive.','🦞'],
  ['anchovies','anchois','Small, salty fish.','There are anchovies in this salad dressing.','🐟'],
  ['cioppino','ragoût de poissons de San Francisco','A tomato stew with fish and shellfish, invented in San Francisco.','You have to try the cioppino in North Beach.','🍲'],
  ['catch of the day','pêche du jour','The fresh fish the restaurant received today.','What is the catch of the day?','🎣']]},
 {id:'cook',title:'Cooking & taste',icon:'🍳',words:[
  ['grilled','grillé','Cooked over a fire or on a grill.','I prefer grilled fish to fried fish.','🔥'],
  ['pan-fried','poêlé','Cooked in a frying pan with a little oil.','The sole is pan-fried in butter.','🍳'],
  ['deep-fried','frit','Cooked in a lot of hot oil.','Fish and chips are deep-fried.','🍟'],
  ['steamed','cuit à la vapeur','Cooked with hot water vapour.','The vegetables are steamed.','♨️'],
  ['roasted','rôti','Cooked in a hot oven.','Thanh Long is famous for roasted crab.','🔥'],
  ['raw','cru','Not cooked.','Oysters are usually served raw.','🧊'],
  ['smoked','fumé','Flavoured with smoke.','Smoked salmon is great for breakfast.','💨'],
  ['crispy','croustillant','Hard and crunchy outside.','The calamari is light and crispy.','✨'],
  ['tender','tendre','Soft and easy to cut.','The octopus is very tender.','💛'],
  ['creamy','crémeux, onctueux','Soft and rich, with cream.','Clam chowder is a creamy soup.','🥣'],
  ['briny','iodé, salé','With the salty taste of the sea.','These oysters are fresh and briny.','🌊'],
  ['spicy / mild','épicé / doux','With a lot of / a little heat.','Is the sauce spicy or mild?','🌶️'],
  ['tangy','acidulé','With a sharp, fresh taste, like lemon.','The dressing is tangy.','🍋'],
  ['seasoned','assaisonné','With salt, pepper or spices.','The fish is well seasoned.','🧂']]},
 {id:'veg',title:'Vegetables & plant-based',icon:'🥦',words:[
  ['artichoke','artichaut','A green vegetable with many leaves. California grows a lot.','Steamed artichokes are a California classic.','🌿'],
  ['zucchini (US) / courgette (UK)','courgette','A long green summer vegetable.','The grilled zucchini comes with herbs.','🥒'],
  ['eggplant (US) / aubergine (UK)','aubergine','A purple vegetable.','I’d like the spicy eggplant.','🍆'],
  ['bell pepper','poivron','A sweet red, yellow or green vegetable.','There are bell peppers in the salad.','🫑'],
  ['avocado','avocat','A creamy green fruit used in salads.','California avocados are delicious.','🥑'],
  ['mushrooms','champignons','Fungi you can eat.','The mushroom risotto is vegetarian.','🍄'],
  ['kale','chou kale','A dark green leafy vegetable.','Kale salad is very popular in San Francisco.','🥬'],
  ['beet (US) / beetroot (UK)','betterave','A dark red root vegetable.','I love beet salad with goat cheese.','🟣'],
  ['chickpeas','pois chiches','Small round beans.','Hummus is made with chickpeas.','🫘'],
  ['tofu','tofu','Food made from soy beans.','Could I have tofu instead of chicken?','⬜'],
  ['sweet potato','patate douce','An orange, sweet root vegetable.','Sweet potato fries are a good side dish.','🍠'],
  ['corn','maïs','Yellow grains on a cob.','Corn tortillas are gluten-free.','🌽'],
  ['cilantro (US) / coriander (UK)','coriandre','A fresh herb with a strong taste.','There is cilantro in the salsa.','🌿'],
  ['sourdough bread','pain au levain','San Francisco’s famous slightly sour bread.','The chowder is served in a sourdough bread bowl.','🍞']]},
 {id:'diet',title:'Dietary needs',icon:'🚫',words:[
  ['I don’t eat meat','je ne mange pas de viande','A clear way to explain your diet.','I don’t eat meat, but I eat fish.','🚫'],
  ['pescatarian','pescétarien(ne)','Someone who eats fish but no meat.','I’m pescatarian, so seafood is perfect.','🐟'],
  ['vegetarian','végétarien(ne)','No meat and no fish.','Greens is a vegetarian restaurant.','🥗'],
  ['vegan / plant-based','végan / à base de plantes','No animal products at all.','Gracias Madre is completely plant-based.','🌱'],
  ['bacon / pancetta','lardons / pancetta','Pork meat, often hidden in soups and sauces.','Does the chowder contain bacon?','🥓'],
  ['chorizo','chorizo','Spicy pork sausage.','Could I have the clams without chorizo?','🌭'],
  ['chicken stock / broth','bouillon de poulet','Liquid made from chicken, used in soups and risotto.','Is the risotto made with chicken stock?','🍲'],
  ['made with','préparé avec','Used to ask about ingredients.','What is this sauce made with?','❓'],
  ['contain','contenir','To have something inside.','Does this dish contain any meat?','🔍'],
  ['without','sans','Not including.','I’d like it without the bacon, please.','➖'],
  ['instead of','à la place de','Replacing one thing with another.','Could I have fish instead of chicken?','🔄'],
  ['on the side','à part','Served separately.','Could I have the sauce on the side?','🥄'],
  ['dairy-free / gluten-free','sans lactose / sans gluten','Without milk products / without gluten.','Do you have any gluten-free bread?','🥛']]},
 {id:'menu',title:'Menus & restaurants',icon:'🍽️',words:[
  ['raw bar','bar à fruits de mer crus','A counter that serves oysters and raw seafood.','We sat at the raw bar.','🦪'],
  ['half a dozen','une demi-douzaine','Six.','Half a dozen oysters, please.','6️⃣'],
  ['small plates / to share','petites assiettes / à partager','Small dishes for the table.','Let’s order some small plates to share.','🍽️'],
  ['market price (MP)','prix du marché','The price changes every day.','The crab is at market price.','💲'],
  ['bread bowl','pain évidé (bol de pain)','A round loaf used as a bowl for soup.','I’d like the chowder in a bread bowl.','🍞'],
  ['walk-in / no reservations','sans réservation','You can’t book; you just arrive.','Swan Oyster Depot doesn’t take reservations.','🚶'],
  ['waitlist','liste d’attente','A list of people waiting for a table.','Could you put us on the waitlist?','📝'],
  ['counter seating','places au comptoir','Seats at a bar, not at a table.','There is only counter seating.','🪑'],
  ['cash only','espèces uniquement','You can’t pay by card.','Bring cash: it’s cash only.','💵'],
  ['the check (US) / the bill (UK)','l’addition','The paper that shows what you must pay.','Could we have the check, please?','🧾'],
  ['tip / gratuity','pourboire','Extra money for the service (about 18–20% in the US).','Is the gratuity included?','💸'],
  ['to go (US) / takeaway (UK)','à emporter','Food you take with you.','Can I get this to go?','🥡']]},
 {id:'weather',title:'Weather',icon:'🌦️',words:[
  ['forecast','prévisions météo','What the weather will probably be.','The forecast says it will be sunny.','📺'],
  ['sunny / clear','ensoleillé / dégagé','With sun and no clouds.','Tomorrow will be clear and sunny.','☀️'],
  ['partly cloudy','partiellement nuageux','Some sun and some clouds.','It’s going to be partly cloudy.','⛅'],
  ['overcast','couvert','The sky is completely grey.','It’s overcast this morning.','☁️'],
  ['foggy / fog','brumeux / brouillard','Clouds near the ground. Very common in San Francisco!','The bridge is hidden in the fog.','🌫️'],
  ['drizzle','bruine','Very light rain.','It might drizzle this afternoon.','🌦️'],
  ['showers','averses','Short periods of rain.','There will be showers in the afternoon.','🌧️'],
  ['a downpour','une averse violente','Very heavy rain.','We got caught in a downpour!','⛈️'],
  ['breezy / windy','venteux','With some wind / a lot of wind.','It’s always windy on the Golden Gate Bridge.','💨'],
  ['gusts','rafales','Sudden strong winds.','Gusts of up to 50 km/h are expected.','🌬️'],
  ['chilly','frais, frisquet','Cold in a slightly unpleasant way.','It gets chilly in the evening.','🥶'],
  ['mild','doux','Not cold and not hot.','The weather is mild in November.','🙂'],
  ['high / low','maximale / minimale','The highest and lowest temperature of the day.','The high is 18 degrees and the low is 9.','🌡️'],
  ['chance of rain','risque de pluie','How probable rain is, in percent.','There’s a 70% chance of rain.','☔'],
  ['degrees Fahrenheit','degrés Fahrenheit','The US temperature scale. 59°F = 15°C.','It’s 64 degrees Fahrenheit.','🇺🇸'],
  ['microclimate','microclimat','A small area with its own weather.','The Mission has a sunny microclimate.','🗺️'],
  ['to clear up','se dégager','To become sunny after clouds or rain.','The fog usually clears up around noon.','🌤️'],
  ['Karl the Fog','« Karl », le brouillard de SF','The funny nickname locals give to the city’s fog.','Karl the Fog is back today!','👻']]},
 {id:'see',title:'Sightseeing & planning',icon:'📍',words:[
  ['landmark','monument, site emblématique','A famous building or place.','The Golden Gate Bridge is the city’s landmark.','🌉'],
  ['viewpoint / lookout','point de vue','A place with a beautiful view.','Twin Peaks is the best viewpoint.','🔭'],
  ['guided tour / audio tour','visite guidée / audioguide','A visit with a guide / with headphones.','The Alcatraz ticket includes an audio tour.','🎧'],
  ['admission','droit d’entrée','The price to enter.','Admission is free on Mondays.','🎟️'],
  ['to book ahead','réserver à l’avance','To reserve before the day.','You need to book ahead for Alcatraz.','📅'],
  ['sold out','complet','No tickets are left.','The night tour is sold out.','🚫'],
  ['opening hours','horaires d’ouverture','When a place is open.','What are the opening hours?','🕘'],
  ['steep / uphill','raide / en montée','A street that goes up a lot.','The streets in North Beach are very steep.','⛰️'],
  ['within walking distance','à distance de marche','Close enough to walk.','The ferry is within walking distance.','🚶'],
  ['itinerary','itinéraire, programme','A plan of a trip, day by day.','I’m writing my itinerary.','🗓️'],
  ['wish list','liste d’envies','The things you would love to do.','Lombard Street is on my wish list.','♥'],
  ['day trip','excursion à la journée','A trip out of the city that you do in one day.','Muir Woods is a lovely day trip.','🚌'],
  ['Plan B / a rainy-day option','plan B / une option en cas de pluie','What you do if the weather is bad.','My Plan B is a museum.','☂️'],
  ['crowded','bondé','With a lot of people.','PIER 39 is crowded at the weekend.','👥']]},
 {id:'wear',title:'Clothes & packing',icon:'🧳',words:[
  ['layers','plusieurs couches','Several thin clothes you can take off or put on.','Wear layers: it changes all day.','🧅'],
  ['windproof jacket','coupe-vent','A jacket that stops the wind.','Take a windproof jacket to the bridge.','🧥'],
  ['walking shoes','chaussures de marche','Comfortable shoes for walking.','You need walking shoes for Lands End.','👟'],
  ['sweater (US) / jumper (UK)','pull','A warm knitted top.','Bring a sweater for the evening.','🧶'],
  ['scarf','écharpe','A long piece of cloth for your neck.','It’s windy: don’t forget your scarf.','🧣'],
  ['umbrella','parapluie','You open it when it rains.','Take an umbrella: showers are possible.','☂️'],
  ['sunglasses','lunettes de soleil','Dark glasses for the sun.','It’s sunny, so wear sunglasses.','🕶️'],
  ['sunscreen (US) / sun cream (UK)','crème solaire','Cream that protects your skin from the sun.','Put on some sunscreen before the walk.','🧴'],
  ['dress code','code vestimentaire','The clothes a place expects.','The dress code is smart casual.','👔'],
  ['smart casual','tenue décontractée chic','Nice clothes, but not too formal.','Scoma’s is smart casual.','👗'],
  ['backpack','sac à dos','A bag you carry on your back.','My backpack has water and a sweater.','🎒'],
  ['refillable water bottle','gourde','A bottle you can fill again.','Bring a refillable water bottle.','🚰']]}
];
const ALLWORDS=[];VOCAB.forEach(c=>c.words.forEach(w=>ALLWORDS.push(w)));

function renderVocab(catId){
  const tabs=$('#vocab-tabs');
  tabs.innerHTML=VOCAB.map(c=>`<button class="tab${c.id===catId?' active':''}" data-vcat="${c.id}">${c.icon} ${esc(c.title)} <small>(${c.words.length})</small></button>`).join('');
  const cat=VOCAB.find(c=>c.id===catId)||VOCAB[0];
  $('#vocab-grid').innerHTML=cat.words.map((w,i)=>`<div class="vcard" data-i="${i}" tabindex="0" role="button" aria-label="${esc(w[0])}"><div class="vinner">
    <div class="vface vfront"><span class="emo">${w[4]}</span><b>${esc(w[0])}</b><small>click to turn over</small></div>
    <div class="vface vback"><b>${esc(w[0])}</b><span class="fr">🇫🇷 ${esc(w[1])}</span><span class="def">${esc(w[2])}</span><span class="vex">“${esc(w[3])}”</span><button class="audio" data-say="${esc(w[3])}">🔊 Example</button></div>
  </div></div>`).join('');
}
$('#vocab-tabs').addEventListener('click',e=>{const b=e.target.closest('[data-vcat]');if(b){S.settings.vcat=b.dataset.vcat;save();renderVocab(b.dataset.vcat)}});
$('#vocab-grid').addEventListener('click',e=>{if(e.target.closest('[data-say]'))return;const c=e.target.closest('.vcard');if(c){c.classList.toggle('flipped');if(c.classList.contains('flipped')){const w=(VOCAB.find(v=>v.id===(S.settings.vcat||'fish'))||VOCAB[0]).words[+c.dataset.i];say(w[0])}}});
$('#vocab-grid').addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.classList.contains('vcard')){e.preventDefault();e.target.classList.toggle('flipped')}});

/* ---------- Game 1 · memory ---------- */
let mem={cards:[],open:[],moves:0,pairs:0,lock:false};
function memoryNew(){
  const catId=$('#memory-cat').value;
  const pool=catId==='all'?ALLWORDS:(VOCAB.find(c=>c.id===catId)||VOCAB[0]).words;
  const chosen=shuffle(pool).slice(0,8);
  mem={cards:shuffle(chosen.flatMap((w,i)=>[{p:i,t:w[0],lang:'EN'},{p:i,t:w[1],lang:'FR'}])),open:[],moves:0,pairs:0,lock:false};
  drawMemory();
}
function drawMemory(){
  $('#memory-board').innerHTML=mem.cards.map((c,i)=>`<button class="mcard ${c.done?'done':c.shown?'open':'hide'}" data-m="${i}" aria-label="card">${c.shown||c.done?`<span><span class="lang">${c.lang}</span>${esc(c.t)}</span>`:''}</button>`).join('');
  $('#memory-stat').textContent=`Moves: ${mem.moves} · Pairs: ${mem.pairs} / 8`+(S.games.memBest?` · Best: ${S.games.memBest} moves`:'');
}
$('#memory-board').addEventListener('click',e=>{
  const b=e.target.closest('[data-m]');if(!b||mem.lock)return;const c=mem.cards[+b.dataset.m];if(c.done||c.shown)return;
  c.shown=true;mem.open.push(c);if(c.lang==='EN')say(c.t);drawMemory();
  if(mem.open.length===2){mem.moves++;const [x,y]=mem.open;
    if(x.p===y.p){x.done=y.done=true;mem.pairs++;mem.open=[];drawMemory();
      if(mem.pairs===8){S.games.memory=true;if(!S.games.memBest||mem.moves<S.games.memBest)S.games.memBest=mem.moves;save();drawMemory();toast(`🎉 Well done! All pairs in ${mem.moves} moves.`);updateProgress()}}
    else{mem.lock=true;setTimeout(()=>{x.shown=y.shown=false;mem.open=[];mem.lock=false;drawMemory()},950)}}
});
$('#memory-cat').innerHTML='<option value="all">🎲 All categories</option>'+VOCAB.map(c=>`<option value="${c.id}">${c.icon} ${esc(c.title)}</option>`).join('');
$('#memory-cat').value='fish';
$('#memory-cat').onchange=memoryNew;$('#memory-new').onclick=memoryNew;

/* =========================================================
   GRAMMAR TOOLS
   ========================================================= */
const GRAMMAR={
 g1:{title:'Verb patterns · prefer, would rather, avoid, enjoy',level:'A2+ → B1',
  why:'When you don’t eat meat, you need to explain your tastes clearly and politely. These verbs do the job — but each one has its own pattern.',
  whyFr:'Chaque verbe a sa propre construction : prefer … to, would rather + verbe base (sans « to »), avoid / enjoy / don’t mind + -ing.',
  cards:[
   ['PREFER (in general)','I <b>prefer</b> fish <b>to</b> meat.<br>I <b>prefer eating</b> outside. / I <b>prefer to eat</b> outside.<br>Do you <b>prefer</b> oysters or clams?'],
   ['WOULD PREFER (this time)','I<b>’d prefer to sit</b> inside, please.<br>I<b>’d prefer not to sit</b> near the door.<br><b>Would</b> you <b>prefer</b> a table or the counter?'],
   ['WOULD RATHER + base verb','I<b>’d rather have</b> the salmon.<br>I<b>’d rather not wait</b> an hour.<br>I<b>’d rather walk than take</b> a taxi.'],
   ['VERB + -ING','I <b>enjoy trying</b> new places. I <b>avoid eating</b> meat.<br>I <b>don’t mind waiting</b>. I <b>can’t stand</b> very spicy food.']],
  table:[['Verb','Pattern','Example'],['prefer','+ noun + to + noun','I prefer fish to meat.'],['would prefer','+ to + verb','I’d prefer to share.'],['would rather','+ base verb (+ than)','I’d rather have fish than meat.'],['enjoy / avoid / don’t mind','+ verb-ing','I avoid eating bacon.']],
  watch:'✗ I’d rather <s>to</s> have… → ✓ I’d rather have… &nbsp;·&nbsp; ✗ I avoid <s>to eat</s> meat → ✓ I avoid eating meat &nbsp;·&nbsp; ✗ I prefer fish <s>than</s> meat → ✓ I prefer fish <b>to</b> meat (but: I’d rather have fish <b>than</b> meat).',
  upgrade:'“I don’t want meat.” → “I’d rather not have meat — I avoid eating it. Could you recommend a fish dish?”'},
 g2:{title:'Polite indirect questions',level:'B1',
  why:'With staff, on the phone or with strangers, an indirect question sounds softer and more polite than a direct one.',
  whyFr:'Après « Could you tell me… / Do you know… », on garde l’ordre de la phrase affirmative (sujet + verbe) et on supprime do / does / did.',
  cards:[
   ['WH- QUESTIONS','What <b>is</b> the catch of the day?<br>→ Could you tell me what the catch of the day <b>is</b>?<br>Where <b>is</b> the restroom? → Do you know where the restroom <b>is</b>?'],
   ['YES / NO QUESTIONS → IF / WHETHER','Does the chowder contain bacon?<br>→ Do you know <b>if</b> the chowder <b>contains</b> bacon?<br>Is it spicy? → Could you tell me <b>whether</b> it’s spicy?'],
   ['NO DO / DOES / DID','What time <b>does</b> it <b>close</b>?<br>→ Could you tell me what time it <b>closes</b>?<br>How long <b>do</b> we <b>wait</b>? → … how long we <b>wait</b>?'],
   ['USEFUL STARTERS','Could you tell me…? · Do you know…?<br>I’d like to know… · I was wondering if… <i>(B1, very polite — ends with a full stop)</i>']],
  table:[['Direct question','Polite indirect question'],['Where is the ferry?','Could you tell me where the ferry is?'],['How much is the crab?','Do you know how much the crab is?'],['Do you have a table?','I was wondering if you have a table.'],['When does the market open?','Could you tell me when the market opens?']],
  watch:'✗ Could you tell me where <s>is the station</s>? → ✓ where <b>the station is</b>? &nbsp;·&nbsp; ✗ Do you know what time <s>does it close</s>? → ✓ what time <b>it closes</b>?',
  upgrade:'“Is there a table?” → “Good evening, I was wondering whether you have a table for two at seven.”'},
 g3:{title:'Talking about the future & probability',level:'B1',
  why:'A forecast is never 100% sure. English uses different future forms for predictions, plans, arrangements and possibilities.',
  whyFr:'Will = prédiction / décision immédiate ; going to = projet ou indice visible ; présent continu = rendez-vous fixé ; might / may = possibilité.',
  cards:[
   ['WILL · prediction / instant decision','It <b>will be</b> cold tonight. I think it<b>’ll rain</b>.<br>“It’s windy!” — “OK, I<b>’ll take</b> my jacket.”'],
   ['GOING TO · plan / evidence','I<b>’m going to visit</b> Alcatraz on Tuesday.<br>Look at those clouds — it<b>’s going to rain</b>!'],
   ['PRESENT CONTINUOUS · arrangement','I<b>’m having</b> dinner at Scoma’s at 7. (It’s booked.)<br>We<b>’re taking</b> the 9:30 ferry.'],
   ['MIGHT / MAY / COULD · possibility','It <b>might rain</b> in the afternoon.<br>The fog <b>may clear up</b> by noon.<br>It <b>might not be</b> sunny.']],
  table:[['Probability','Sentence'],['100%','It <b>will definitely</b> be sunny.'],['80%','It <b>will probably</b> rain. / Rain <b>is likely</b>.'],['50%','It <b>might / may</b> rain.'],['20%','It <b>probably won’t</b> rain.'],['0%','It <b>definitely won’t</b> snow.']],
  watch:'Word order: ✓ It will <b>probably</b> rain · ✓ It <b>probably</b> won’t rain (✗ It won’t probably rain). After might / may / will: base verb (✗ might <s>to</s> rain).',
  upgrade:'“Tomorrow rain.” → “According to the forecast, it’s going to rain in the morning, but it might clear up in the afternoon.”'},
 g4:{title:'too, enough, so … that, such … that',level:'A2+ → B1',
  why:'Perfect for explaining your choices: what to wear, whether to walk, whether to go outside.',
  whyFr:'too = trop (problème) ; enough = assez (après l’adjectif, avant le nom) ; so + adjectif + that / such a + adjectif + nom + that = si / tellement … que.',
  cards:[
   ['TOO + adjective','It’s <b>too cold</b> for sandals.<br>It’s <b>too far to walk</b>.<br>There’s <b>too much fog</b> (uncountable) / <b>too many people</b> (plural).'],
   ['adjective + ENOUGH','Is it <b>warm enough</b> to eat outside?<br>It isn’t <b>warm enough</b> to swim.<br>Not warm enough = too cold.'],
   ['ENOUGH + noun','We have <b>enough time</b> for the museum.<br>Do we have <b>enough cash</b> for Swan’s?'],
   ['SO / SUCH … THAT','It was <b>so windy that</b> I lost my hat.<br>It was <b>such a beautiful day that</b> we walked for hours.']],
  table:[['Structure','Example'],['too + adjective + for + noun','too cold for a T-shirt'],['too + adjective + to + verb','too far to walk'],['adjective + enough + to + verb','warm enough to sit outside'],['enough + noun','enough time / enough layers']],
  watch:'✗ It’s <s>enough warm</s> → ✓ It’s warm enough · ✗ <s>too much cold</s> → ✓ too cold · <b>very</b> ≠ <b>too</b>: “very cold” is just a description; “too cold” means there is a problem.',
  upgrade:'“Cold. No beach.” → “It’s far too windy and not warm enough for the beach, so we’ll visit a museum instead.”'},
 g5:{title:'Plan B language · if, unless, as soon as, before, after',level:'B1',
  why:'A good trip plan has a Plan B. Use the first conditional and time clauses to say what you will do in different situations.',
  whyFr:'Après if / when / as soon as / before / after / unless, on utilise le PRÉSENT, même pour le futur. Piège : « Quand j’arriverai » = When I arrive (pas « when I will arrive »).',
  cards:[
   ['FIRST CONDITIONAL','<b>If</b> it <b>rains</b>, I<b>’ll visit</b> SFMOMA.<br>I<b>’ll visit</b> SFMOMA <b>if</b> it <b>rains</b>. (no comma)<br>What <b>will</b> you do <b>if</b> it’s foggy?'],
   ['UNLESS = if … not','I’ll walk across the bridge <b>unless</b> it’s too windy.<br>= … <b>if</b> it <b>isn’t</b> too windy.'],
   ['TIME CLAUSES + PRESENT','<b>As soon as</b> the fog <b>clears</b>, we’ll go to Twin Peaks.<br><b>Before</b> I <b>go</b> to Muir Woods, I’ll book parking.<br><b>After</b> we <b>visit</b> Alcatraz, we’ll have lunch.'],
   ['IN CASE (just to be safe)','I’ll take an umbrella <b>in case</b> it rains.<br>(= maybe it will rain, so I prepare.)']],
  table:[['Clause with if / when…','Main clause'],['present simple','will / won’t + base verb'],['If it’s sunny,','I’ll have lunch on the patio.'],['When the market opens,','we’ll buy fruit.'],['Unless it rains,','we’ll take the ferry.']],
  watch:'✗ If it <s>will rain</s> → ✓ If it <b>rains</b> · ✗ When I <s>will arrive</s> → ✓ When I <b>arrive</b> · ✗ unless it <s>doesn’t</s> rain → ✓ unless it rains. · <b>Shall or will?</b> In the main clause, use <b>will / ’ll</b> → see the recap just below.',
  upgrade:'“Rain: museum.” → “If it rains on Thursday, I’ll go to the Academy of Sciences, and as soon as it clears up, I’ll walk in Golden Gate Park.”'},
 g6:{title:'Should, need to, have to, don’t have to, mustn’t',level:'A2+ → B1',
  why:'Every place has its own rules: book ahead, bring cash, wear good shoes. These modals tell you what is advised, necessary, not necessary or forbidden.',
  whyFr:'Attention : <b>mustn’t</b> = c’est interdit ; <b>don’t have to</b> = ce n’est pas obligatoire. Après should / must / had better : verbe base sans « to ».',
  cards:[
   ['ADVICE','You <b>should</b> wear layers.<br>You <b>shouldn’t</b> drive downtown.<br>You<b>’d better</b> arrive early. (strong advice)'],
   ['NECESSARY','You <b>have to</b> book ahead for Alcatraz.<br>You <b>need to</b> bring cash to Swan Oyster Depot.<br><b>Do</b> I <b>have to</b> reserve?'],
   ['NOT NECESSARY','You <b>don’t have to</b> pay to walk on the bridge.<br>You <b>don’t need to</b> book at the market.'],
   ['FORBIDDEN','You <b>mustn’t</b> feed the sea lions.<br>You <b>can’t</b> drive to Alcatraz.']],
  table:[['Meaning','Modal','French'],['advice','should / ought to','tu devrais'],['strong advice / warning','had better (’d better)','tu ferais mieux de'],['necessary','have to / need to / must','il faut'],['not necessary','don’t have to / don’t need to','ce n’est pas la peine'],['forbidden','mustn’t / can’t','il est interdit de']],
  watch:'✗ You should <s>to</s> wear… → ✓ You should wear… · ✗ You <s>don’t must</s> → ✓ You mustn’t / You don’t have to · Question: ✓ <b>Do</b> I have to…? (✗ Have I to…?)',
  upgrade:'“Muir Woods: parking.” → “If you drive to Muir Woods, you have to reserve parking, and you’d better download the ticket because there’s no phone signal.”'},
 g7:{title:'Shall or will? · your question from class',level:'A2+ → B1',
  why:'You asked a great question: can I say “If it rains, I <i>shall</i> visit the museum”? Short answer: for your trip, use <b>will / ’ll</b>. Today, <b>will</b> is the normal future in English for <b>everyone</b> (I, you, she, we, they). <b>Shall</b> is now used almost only in <b>questions with I / we</b> to offer or suggest something — and mostly in British English.',
  whyFr:'Au collège, on apprenait souvent « I shall / we shall » pour le futur. C’est correct mais très <b>formel et un peu démodé</b> (surtout britannique). Aujourd’hui : futur = <b>will / ’ll</b> pour toutes les personnes. <b>Shall I…? / Shall we…?</b> = « Voulez-vous que je… ? / Et si on… ? ». Jamais de shall ni de will après <b>if / when / as soon as</b>.',
  cards:[
   ['✅ FUTURE · FIRST CONDITIONAL → WILL','If it rains, I<b>’ll</b> (= I <b>will</b>) visit SFMOMA.<br>We<b>’ll</b> take the ferry unless it’s too windy.<br>Negative: I <b>won’t</b> (= will not).'],
   ['💁 OFFER · Shall I…?','<b>Shall I</b> book the table? <i>(= Do you want me to…?)</i><br><b>Shall I</b> call the restaurant for you?<br>🇺🇸 Americans usually say: <b>Should I</b> book the table? / <b>Do you want me to</b> book it?'],
   ['🤝 SUGGESTION · Shall we…?','<b>Shall we</b> have lunch on the patio?<br><b>Let’s</b> take the cable car, <b>shall we</b>? 🇬🇧<br>🇺🇸 Americans usually say: <b>Should we</b>…? / <b>Do you want to</b>…? / <b>How about</b>…? / <b>Let’s</b>…'],
   ['⚖️ RULES & CONTRACTS · shall = must','The guest <b>shall</b> pay for any damage.<br>Check-out <b>shall</b> be at 11 a.m.<br>📄 You will <b>read</b> this in contracts and terms & conditions, but you don’t need to <b>say</b> it.']],
  table:[['Situation','🇬🇧 British English','🇺🇸 American English','✅ Your best choice'],
   ['Future / first conditional','I’ll / I will · <i>(I shall = very formal, old-fashioned)</i>','I’ll / I will · <i>(I shall = sounds strange)</i>','<b>I’ll</b> visit SFMOMA if it rains.'],
   ['Offer (I)','Shall I…? (very common)','Should I…? · Do you want me to…? · Want me to…?','<b>Shall I</b>…? or <b>Should I</b>…? — both are understood'],
   ['Suggestion (we)','Shall we…? (very common)','Should we…? · Do you want to…? · How about…?','In California: <b>Should we</b>…? / <b>How about</b>…?'],
   ['With you / he / she / they','will','will','<b>will</b> — never shall'],
   ['Negative','won’t · <i>(shan’t = rare, old-fashioned)</i>','won’t','<b>won’t</b>'],
   ['Contracts, laws, rules','shall (= must)','shall (= must)','Just <b>understand</b> it']],
  watch:'✗ If it <s>shall</s> rain / ✗ If it <s>will</s> rain → ✓ If it <b>rains</b> (present after if / when / as soon as) · ✗ <s>Will I</s> book a table? <i>(sounds like a question about the future, not an offer)</i> → ✓ <b>Shall I</b> / <b>Should I</b> book a table? · ✗ You <s>shall</s> love San Francisco → ✓ You<b>’ll</b> love San Francisco. · 🌍 Australia, Canada, New Zealand, Ireland: like the table (shall = mainly “Shall we…?”). India: “I shall…” is still common in formal writing and emails.',
  upgrade:'“I shall visit the museum if it rains.” → “If it rains, I’ll visit the museum. Shall I book the tickets now, or should we wait for the forecast?”'}
};
function renderGrammar(){
  $$('[data-grammar]').forEach(box=>{const g=GRAMMAR[box.dataset.grammar];if(!g)return;
    box.innerHTML=`<div class="grammar"><span class="label">GRAMMAR · LEARN BEFORE YOU PRACTISE</span><span class="glevel">${g.level}</span>
     <h3>${g.title}</h3><p><b>Why / when?</b> ${g.why}</p><p class="fr">🇫🇷 ${g.whyFr}</p>
     <div class="ggrid">${g.cards.map(c=>`<div><strong>${c[0]}</strong><p>${c[1]}</p></div>`).join('')}</div>
     <table class="gtable"><tr>${g.table[0].map(h=>`<th>${h}</th>`).join('')}</tr>${g.table.slice(1).map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</table>
     <p class="watch">⚠️ <b>Watch out:</b> ${g.watch}</p>
     <p class="watch" style="background:#eaf7f5">⬆️ <b>Upgrade your answer:</b> ${g.upgrade}</p></div>`});
}

/* =========================================================
   EXERCISES · c = choose · f = choose the correct sentence · i = type · t = word tiles
   ========================================================= */
const EX=[
 // g1 · verb patterns
 {g:'g1',t:'c',q:'I prefer grilled fish ___ fried fish.',o:['to','than','that'],a:'to',h:'prefer A to B.'},
 {g:'g1',t:'c',q:'I’d rather ___ the halibut, please.',o:['have','to have','having'],a:'have',h:'would rather + base verb (no “to”).'},
 {g:'g1',t:'c',q:'I avoid ___ meat.',o:['eating','to eat','eat'],a:'eating',h:'avoid + verb-ing.'},
 {g:'g1',t:'i',q:'I don’t mind ___ for a table. (wait)',a:['waiting'],h:'don’t mind + verb-ing.'},
 {g:'g1',t:'c',q:'Would you prefer ___ inside or outside?',o:['to sit','sitting','sit'],a:'to sit',h:'would prefer + to + verb.'},
 {g:'g1',t:'t',q:'Build the sentence (Je préfère ne pas m’asseoir près de la porte).',a:'I’d rather not sit near the door.',h:'I’d rather not + base verb.'},
 {g:'g1',t:'f',q:'Choose the correct sentence.',o:['I’d rather have fish than meat.','I’d rather to have fish than meat.','I’d rather having fish than meat.'],a:'I’d rather have fish than meat.',h:'would rather + base verb + than.'},
 {g:'g1',t:'i',q:'I can’t stand ___ very spicy food. (eat)',a:['eating'],h:'can’t stand + verb-ing.'},
 {g:'g1',t:'c',q:'She really enjoys ___ new restaurants.',o:['trying','to try','try'],a:'trying',h:'enjoy + verb-ing.'},
 {g:'g1',t:'t',q:'Build the question (Préférez-vous partager quelques petites assiettes ?).',a:'Would you prefer to share some small plates?',h:'Would you prefer + to + verb…?'},
 // g2 · indirect questions
 {g:'g2',t:'c',q:'Could you tell me where the restroom ___?',o:['is','is it','does'],a:'is',h:'Indirect question: subject + verb.'},
 {g:'g2',t:'c',q:'Do you know ___ the chowder contains bacon?',o:['if','that','what'],a:'if',h:'Yes/no question → if / whether.'},
 {g:'g2',t:'f',q:'Choose the correct question.',o:['Could you tell me what time it closes?','Could you tell me what time does it close?','Could you tell me what time closes it?'],a:'Could you tell me what time it closes?',h:'No “does” in an indirect question.'},
 {g:'g2',t:'t',q:'Build the question (Savez-vous quelle est la pêche du jour ?).',a:'Do you know what the catch of the day is?',h:'Do you know + what + subject + verb?'},
 {g:'g2',t:'i',q:'How much is the crab? → Could you tell me how much the crab ___?',a:['is'],h:'The verb goes at the end.'},
 {g:'g2',t:'c',q:'I was wondering ___ you have a table for two.',o:['whether','what','that'],a:'whether',h:'Yes/no idea → whether / if.'},
 {g:'g2',t:'f',q:'Choose the correct question.',o:['Do you know where the ferry leaves from?','Do you know where does the ferry leave from?','Do you know from where leaves the ferry?'],a:'Do you know where the ferry leaves from?',h:'Subject + verb, and the preposition stays at the end.'},
 {g:'g2',t:'i',q:'Is the risotto made with chicken stock? → Could you tell me ___ the risotto is made with chicken stock?',a:['if','whether'],h:'Two possible words!'},
 {g:'g2',t:'t',q:'Build the question (Pourriez-vous me dire combien de temps dure l’attente ?).',a:'Could you tell me how long the wait is?',h:'… how long + the wait + is?'},
 // g3 · future & probability
 {g:'g3',t:'c',q:'Look at those black clouds! It ___ rain.',o:['is going to','will','might to'],a:'is going to',h:'Evidence you can see → going to.'},
 {g:'g3',t:'c',q:'I ___ dinner at Scoma’s at 7 tonight. It’s booked.',o:['am having','will have','have'],a:'am having',h:'A fixed arrangement → present continuous.'},
 {g:'g3',t:'c',q:'The forecast isn’t sure: it ___ be foggy in the morning.',o:['might','is going to','will definitely'],a:'might',h:'About 50% → might / may.'},
 {g:'g3',t:'f',q:'Choose the correct sentence.',o:['It will probably be sunny.','It will be probably sunny.','It probably will sunny.'],a:'It will probably be sunny.',h:'will + probably + base verb.'},
 {g:'g3',t:'f',q:'Choose the correct sentence.',o:['It probably won’t rain.','It won’t probably rain.','It probably will not to rain.'],a:'It probably won’t rain.',h:'probably goes BEFORE won’t.'},
 {g:'g3',t:'i',q:'“I’m cold!” — “Don’t worry, I ___ lend you my scarf.” (instant decision)',a:['will','’ll',"'ll"],h:'A decision at the moment of speaking → will.'},
 {g:'g3',t:'t',q:'Build the sentence (Le brouillard pourrait se lever dans l’après-midi).',a:'The fog may clear up in the afternoon.',h:'may + base verb.'},
 {g:'g3',t:'c',q:'There’s a 90% chance of rain. It ___ rain.',o:['will probably','might not','definitely won’t'],a:'will probably',h:'90% is very likely.'},
 {g:'g3',t:'c',q:'We ___ the 9:30 ferry to Alcatraz. We have our tickets.',o:['are taking','will take','take'],a:'are taking',h:'Tickets booked → arrangement.'},
 {g:'g3',t:'i',q:'There’s a 10% chance of rain, so it probably ___ rain.',a:['won’t',"won't",'will not'],h:'Low probability → probably won’t.'},
 // g4 · too / enough
 {g:'g4',t:'c',q:'It’s 12°C. It’s ___ cold for sandals.',o:['too','enough','very enough'],a:'too',h:'There is a problem → too.'},
 {g:'g4',t:'c',q:'Is it warm ___ to eat outside?',o:['enough','too','so'],a:'enough',h:'adjective + enough.'},
 {g:'g4',t:'f',q:'Choose the correct sentence.',o:['It isn’t warm enough to swim.','It isn’t enough warm to swim.','It isn’t too warm enough to swim.'],a:'It isn’t warm enough to swim.',h:'enough goes AFTER the adjective.'},
 {g:'g4',t:'c',q:'It was ___ windy that I lost my hat.',o:['so','such','too'],a:'so',h:'so + adjective + that.'},
 {g:'g4',t:'c',q:'It was ___ a beautiful day that we walked for hours.',o:['such','so','too'],a:'such',h:'such + a + adjective + noun.'},
 {g:'g4',t:'i',q:'Lands End is 9 km from my hotel. It’s too far ___ walk.',a:['to'],h:'too + adjective + to + verb.'},
 {g:'g4',t:'t',q:'Build the sentence (Nous n’avons pas assez de temps pour visiter les deux musées).',a:'We don’t have enough time to visit both museums.',h:'enough + noun + to + verb.'},
 {g:'g4',t:'c',q:'There’s too ___ fog to see the bridge.',o:['much','many','very'],a:'much',h:'fog is uncountable.'},
 {g:'g4',t:'f',q:'Choose the correct sentence.',o:['The water is too cold for swimming.','The water is too much cold for swimming.','The water is very too cold for swimming.'],a:'The water is too cold for swimming.',h:'too + adjective (no “much”).'},
 // g5 · conditionals & time clauses
 {g:'g5',t:'c',q:'If it ___ tomorrow, I’ll visit the Academy of Sciences.',o:['rains','will rain','rain'],a:'rains',h:'If + present simple.'},
 {g:'g5',t:'c',q:'If the fog clears, we ___ to Twin Peaks.',o:['will go','go','would go'],a:'will go',h:'Main clause → will + base verb.'},
 {g:'g5',t:'f',q:'Choose the correct sentence.',o:['As soon as I arrive, I’ll call the restaurant.','As soon as I will arrive, I’ll call the restaurant.','As soon as I arrive, I call the restaurant tomorrow.'],a:'As soon as I arrive, I’ll call the restaurant.',h:'as soon as + present, will in the other part.'},
 {g:'g5',t:'c',q:'I’ll walk across the bridge ___ it’s too windy.',o:['unless','if','when'],a:'unless',h:'= if it isn’t too windy.'},
 {g:'g5',t:'i',q:'Before I ___ to Muir Woods, I’ll book a parking space. (go)',a:['go'],h:'before + present simple.'},
 {g:'g5',t:'t',q:'Build the sentence (S’il fait beau, je déjeunerai en terrasse).',a:'If it’s sunny, I’ll have lunch on the patio.',h:'If + present, will + verb.'},
 {g:'g5',t:'c',q:'We won’t see the sea lions ___ we go to PIER 39.',o:['unless','if','as soon as'],a:'unless',h:'= if we don’t go.'},
 {g:'g5',t:'i',q:'When the market ___ at 8, we’ll buy some fruit. (open)',a:['opens'],h:'when + present simple; the market = it → -s.'},
 {g:'g5',t:'f',q:'Choose the correct sentence.',o:['I’ll book a table after I check the forecast.','I’ll book a table after I will check the forecast.','I book a table after I’ll check the forecast.'],a:'I’ll book a table after I check the forecast.',h:'after + present.'},
 // g6 · modals
 {g:'g6',t:'c',q:'Swan Oyster Depot is cash only. You ___ bring cash.',o:['need to','don’t have to','mustn’t'],a:'need to',h:'It is necessary.'},
 {g:'g6',t:'c',q:'Walking on the Golden Gate Bridge is free. You ___ pay.',o:['don’t have to','mustn’t','should'],a:'don’t have to',h:'It is not necessary.'},
 {g:'g6',t:'c',q:'Feeding the sea lions is forbidden. You ___ feed them.',o:['mustn’t','don’t have to','should'],a:'mustn’t',h:'It is forbidden.'},
 {g:'g6',t:'c',q:'There’s always a long line. You’d ___ arrive early.',o:['better','rather','should'],a:'better',h:'had better = strong advice.'},
 {g:'g6',t:'f',q:'Choose the correct sentence.',o:['You should wear layers.','You should to wear layers.','You should wearing layers.'],a:'You should wear layers.',h:'should + base verb.'},
 {g:'g6',t:'i',q:'Alcatraz often sells out, so you ___ ___ book ahead. (two words: necessity)',a:['have to','need to'],h:'h___ to / n___ to.'},
 {g:'g6',t:'t',q:'Build the sentence (Ce n’est pas la peine de réserver au marché).',a:'You don’t need to book a table at the market.',h:'don’t need to + base verb.'},
 {g:'g6',t:'c',q:'___ I have to reserve parking for Muir Woods?',o:['Do','Must','Am'],a:'Do',h:'Question with have to → Do…?'},
 {g:'g6',t:'c',q:'It’s going to be cold tonight, so you ___ take a sweater.',o:['should','mustn’t','don’t have to'],a:'should',h:'Advice.'}
 // g7 · shall vs will (appended at the end so earlier progress is kept)
 ,{g:'g7',t:'c',q:'If the fog clears, I ___ walk across the Golden Gate Bridge.',o:['’ll','shall','am'],a:'’ll',h:'Future in a first conditional → will / ’ll (shall = very formal, old-fashioned).'}
 ,{g:'g7',t:'c',q:'___ I call the restaurant and book a table for you? (offer)',o:['Shall','Will','Do'],a:'Shall',h:'An offer with I → Shall I…? (🇺🇸 also: Should I…?)'}
 ,{g:'g7',t:'c',q:'It’s a beautiful evening. ___ we have dinner on the patio? (suggestion)',o:['Shall','Will','Are'],a:'Shall',h:'A suggestion with we → Shall we…? (🇺🇸 also: Should we…?)'}
 ,{g:'g7',t:'c',q:'In California, a friend will probably ask: “___ we take the cable car or walk?”',o:['Should','Will','Shall to'],a:'Should',h:'🇺🇸 Americans prefer Should we…? / Do you want to…?'}
 ,{g:'g7',t:'f',q:'Choose the correct sentence.',o:['If it rains, I’ll visit SFMOMA.','If it shall rain, I’ll visit SFMOMA.','If it will rain, I shall visit SFMOMA.'],a:'If it rains, I’ll visit SFMOMA.',h:'if + present · main clause → will / ’ll.'}
 ,{g:'g7',t:'f',q:'Choose the most natural sentence for a friend in San Francisco.',o:['You’ll love the view from Twin Peaks.','You shall love the view from Twin Peaks.','You will to love the view from Twin Peaks.'],a:'You’ll love the view from Twin Peaks.',h:'With you / he / she / they → always will.'}
 ,{g:'g7',t:'c',q:'Hotel rules: “Guests ___ leave their rooms by 11 a.m.” (formal rule = must)',o:['shall','will to','shan’t'],a:'shall',h:'In rules and contracts, shall = must. You only need to understand it.'}
 ,{g:'g7',t:'c',q:'Let’s go to the Ferry Building market, ___ we?',o:['shall','will','don’t'],a:'shall',h:'Let’s…, shall we? (British question tag)'}
 ,{g:'g7',t:'i',q:'I’m sorry, I ___ be late tonight — the bus is very slow. (negative, everyday English)',a:['won’t',"won't",'will not'],h:'Negative future → won’t (shan’t is rare and old-fashioned).'}
 ,{g:'g7',t:'t',q:'Build the offer (Voulez-vous que je réserve le ferry ?).',a:'Shall I book the ferry?',h:'Shall + I + base verb?'}
 ,{g:'g7',t:'t',q:'Build the sentence (S’il y a trop de vent, nous prendrons un taxi).',a:'If it’s too windy, we’ll take a taxi.',h:'If + present, will / ’ll + base verb.'}
];
EX.forEach((e,i)=>{e.id=e.g+'_'+i;if(e.o)e.o=shuffle(e.o);});

function isRight(e,v){const ans=Array.isArray(e.a)?e.a:[e.a];return ans.some(a=>norm(a)===norm(v))}
function renderExercises(){
  const counters={};
  EX.forEach(e=>{
    const box=document.querySelector(`[data-ex="${e.g}"]`);if(!box)return;counters[e.g]=(counters[e.g]||0)+1;
    const w=document.createElement('div');w.className='ex';w.dataset.id=e.id;
    w.innerHTML=`<p class="qtext"><span class="qnum">${counters[e.g]}.</span> ${esc(e.q)}</p><div class="resp"></div>
      <div class="exactions"><button data-act="hint">💡 Hint</button><button data-act="show">👁 Show answer</button><button data-act="reset">↺ Reset</button><button data-act="listen">🔊 Listen</button></div>
      <p class="hintbox hidden"></p><p class="result" aria-live="polite"></p>`;
    const resp=w.querySelector('.resp'),out=w.querySelector('.result'),hint=w.querySelector('.hintbox');
    const answerText=Array.isArray(e.a)?e.a[0]:e.a;
    function mark(ok){out.className='result '+(ok?'ok':'bad');out.textContent=ok?'✓ Correct! '+(e.t==='t'||e.t==='f'?'':'→ '+e.q.replace(/___( ___)?/,answerText)):'✕ Not yet. Try again or use the hint.';S.outcomes[e.id]=ok;save();exScore()}
    function clear(){out.textContent='';out.className='result';delete S.outcomes[e.id];save();exScore()}
    let reset=()=>{};
    if(e.t==='c'||e.t==='f'){
      resp.innerHTML=`<div class="opts${e.t==='f'?' fix':''}">${e.o.map(o=>`<button class="opt">${esc(o)}</button>`).join('')}</div>`;
      resp.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{resp.querySelectorAll('.opt').forEach(x=>x.classList.remove('right','wrong'));const ok=isRight(e,b.textContent);b.classList.add(ok?'right':'wrong');mark(ok)});
      reset=()=>{resp.querySelectorAll('.opt').forEach(x=>x.classList.remove('right','wrong'));clear()};
    }else if(e.t==='i'){
      resp.innerHTML='<input class="typein" placeholder="Type your answer…" aria-label="Your answer">';
      const inp=resp.querySelector('input');let tmr;
      inp.addEventListener('input',()=>{clearTimeout(tmr);if(!inp.value.trim()){clear();return}tmr=setTimeout(()=>mark(isRight(e,inp.value)),450)});
      reset=()=>{inp.value='';clear()};
    }else{
      const words=e.a.split(' ');let order=shuffle(words.map((x,i)=>({x,i})));if(order.every((o,k)=>o.i===k)&&words.length>1)order=order.reverse();let chosen=[];
      resp.innerHTML='<div class="answer-line"></div><div class="tilearea"></div>';
      const line=resp.querySelector('.answer-line'),area=resp.querySelector('.tilearea');
      const draw=()=>{line.innerHTML='';chosen.forEach((c,j)=>{const b=document.createElement('button');b.textContent=c.x;b.title='Remove';b.onclick=()=>{chosen.splice(j,1);draw()};line.append(b)});
        area.innerHTML='';order.forEach(o=>{if(chosen.includes(o))return;const b=document.createElement('button');b.className='tile';b.textContent=o.x;b.onclick=()=>{chosen.push(o);draw()};area.append(b)});
        if(chosen.length===words.length)mark(isRight(e,chosen.map(c=>c.x).join(' ')));else if(chosen.length){out.className='result';out.textContent=`${chosen.length} / ${words.length} words`;delete S.outcomes[e.id];exScore()}else clear()};
      draw();reset=()=>{chosen=[];draw()};
    }
    w.querySelector('[data-act="hint"]').onclick=()=>{hint.classList.toggle('hidden');hint.textContent='💡 '+e.h};
    w.querySelector('[data-act="show"]').onclick=()=>{hint.classList.remove('hidden');hint.textContent='✓ Answer: '+(e.t==='t'||e.t==='f'?answerText:e.q.replace(/___( ___)?/,answerText))};
    w.querySelector('[data-act="reset"]').onclick=reset;
    w.querySelector('[data-act="listen"]').onclick=()=>say(e.t==='t'||e.t==='f'?answerText:e.q.replace(/___( ___)?/,answerText));
    w._reset=reset;box.append(w);
  });
  exScore();
}
function exScore(){
  $$('[data-exscore]').forEach(el=>{const g=el.dataset.exscore,list=EX.filter(e=>e.g===g),ok=list.filter(e=>S.outcomes[e.id]).length;el.textContent=`⭐ ${ok} / ${list.length} correct`});
  updateProgress();
}

/* =========================================================
   03 · RESTAURANTS (no meat focus) & 07 · PLACES
   Prices are approximate (late 2026) — check official sites.
   ========================================================= */
const EAT=[
 {id:'sotto',type:'seafood',emo:'🍲',name:'Sotto Mare',cuisine:'Italian-American seafood',area:'North Beach',addr:'552 Green St, San Francisco',lat:37.7998,lng:-122.4078,price:'$$',budget:'≈ $30–60 per person',cost:45,
  quick:'A lively, old-style Italian seafood house in North Beach, famous for its huge cioppino.',try:'Cioppino (seafood stew), seafood pasta, crab',why:'One of the most famous cioppinos in the city, in the Italian neighbourhood.',
  know:['Small and very busy: arrive early or check the booking policy on the website.','Portions are big — the cioppino is easy to share.'],meat:'Ask whether the tomato sauces contain pancetta or meat stock.',dress:'Casual',energy:1,indoor:'in',slots:['afternoon','evening'],url:'https://www.sottomaresf.com/'},
 {id:'swan',type:'seafood',emo:'🦪',name:'Swan Oyster Depot',cuisine:'Seafood counter',area:'Nob Hill / Polk Street',addr:'1517 Polk St, San Francisco',lat:37.7906,lng:-122.4205,price:'$$',budget:'≈ $30–60 per person (more with crab)',cost:50,
  quick:'A tiny marble counter with 18 stools, serving oysters and crab since 1912.',try:'Oysters, crab cocktail, Sicilian sashimi, clam chowder',why:'A true San Francisco legend. The seafood is incredibly fresh.',
  know:['Cash only — no cards!','No reservations: the line can be 1–2 hours. Go early.','Daytime only (lunch), closed on Sundays. Check today’s hours.'],meat:'Seafood only — but ask about the chowder ingredients.',dress:'Casual',energy:2,indoor:'in',slots:['morning','afternoon'],closed:[0],cash:true,url:'http://www.sfswanoysterdepot.com'},
 {id:'tadich',type:'seafood',emo:'🐟',name:'Tadich Grill',cuisine:'Classic American seafood',area:'Financial District',addr:'240 California St, San Francisco',lat:37.7934,lng:-122.3993,price:'$$$',budget:'≈ $40–70 per person',cost:55,
  quick:'California’s oldest restaurant (1849), with waiters in white jackets and old-school seafood.',try:'Cioppino, pan-fried petrale sole, crab and prawns',why:'A trip back in time — very San Francisco.',
  know:['You can reserve; solo diners can often sit at the counter.','On the California Street cable car line.'],meat:'The menu also has meat and steak: ask the server to recommend a fish dish.',dress:'Smart casual',energy:1,indoor:'in',slots:['afternoon','evening'],url:'https://www.opentable.com/r/tadich-grill-san-francisco'},
 {id:'scomas',type:'seafood',emo:'🦀',name:'Scoma’s',cuisine:'Waterfront seafood',area:'Fisherman’s Wharf (Pier 47)',addr:'1965 Al Scoma Way, Pier 47, San Francisco',lat:37.8091,lng:-122.4185,price:'$$$',budget:'≈ $40–70 per person',cost:60,
  quick:'A family-owned restaurant on the pier since 1965, with a “pier-to-plate” menu.',try:'Cioppino, Dungeness crab, crab & shrimp Louie salad',why:'Fishing boats unload their catch at the restaurant’s own pier.',
  know:['Reservations suggested.','Dress code: smart casual.','Free valet parking — rare at the Wharf!'],meat:'Ask for the catch of the day and avoid dishes with pancetta.',dress:'Smart casual',energy:1,indoor:'in',slots:['afternoon','evening'],book:true,url:'https://scomas.com/'},
 {id:'fogharbor',type:'seafood',emo:'🌊',name:'Fog Harbor Fish House',cuisine:'Sustainable seafood',area:'PIER 39 (level 2)',addr:'Pier 39, San Francisco',lat:37.8087,lng:-122.4098,price:'$$$',budget:'mains ≈ $29–56 · chowder bread bowl ≈ $16',cost:50,
  quick:'Big windows over the bay and a 100% sustainable seafood menu.',try:'Clam chowder in a sourdough bowl, cioppino, whole Dungeness crab',why:'You see Alcatraz and the Golden Gate Bridge while you eat.',
  know:['Open every day.','Very popular: ask for a window table.','Fresh sourdough bread baked in-house.'],meat:'Ask: “Does the clam chowder contain bacon?”',dress:'Casual',energy:1,indoor:'in',slots:['afternoon','evening'],url:'https://fogharbor.com'},
 {id:'hogisland',type:'seafood',emo:'🦪',name:'Hog Island Oyster Co.',cuisine:'Oyster bar',area:'Ferry Building',addr:'1 Ferry Building #11, San Francisco',lat:37.7957,lng:-122.3940,price:'$$$',budget:'≈ $40–60 per person',cost:50,
  quick:'Oysters from their own farm in Tomales Bay, with views of the Bay Bridge.',try:'Raw or grilled oysters, halibut crudo, clam chowder',why:'Super-fresh oysters in a beautiful historic building.',
  know:['Very busy and mostly walk-in: expect a line.','Combine it with the farmers market (Tue, Thu, Sat).'],meat:'The Manila clams can come with chorizo (pork) — ask for them without it.',dress:'Casual',energy:1,indoor:'in',slots:['afternoon','evening'],url:'https://hogislandoysters.com'},
 {id:'thanhlong',type:'seafood',emo:'🦀',name:'Thanh Long',cuisine:'Vietnamese seafood',area:'Outer Sunset',addr:'4101 Judah St, San Francisco',lat:37.7603,lng:-122.5060,price:'$$$$',budget:'roasted crab ≈ $80–90 · garlic noodles ≈ $16',cost:75,
  quick:'A family restaurant since 1971, famous for roasted Dungeness crab and garlic noodles.',try:'Roasted crab, garlic noodles, salt & pepper calamari',why:'The place that made San Francisco fall in love with garlic noodles.',
  know:['Far from the centre: take the N-Judah streetcar or a taxi.','Book ahead — walk-ins wait a long time.','Special-occasion prices.'],meat:'Some dishes contain meat (e.g. shaken beef, spicy eggplant may contain pork): stick to crab, calamari and noodles — and ask.',dress:'Smart casual',energy:1,indoor:'in',slots:['evening'],book:true,url:'https://www.opentable.co.uk/r/thanh-long-san-francisco'},
 {id:'greens',type:'veg',emo:'🥗',name:'Greens Restaurant',cuisine:'Vegetarian',area:'Fort Mason / Marina',addr:'Building A, 2 Marina Blvd, San Francisco',lat:37.8066,lng:-122.4316,price:'$$',budget:'≈ $31–50 per person',cost:50,
  quick:'A famous vegetarian restaurant (since 1979) with views of the Golden Gate Bridge.',try:'Seasonal vegetables from their own farm (Green Gulch), mushroom dishes',why:'It changed the way Americans see vegetarian food — and the view is spectacular.',
  know:['Book ahead, especially for sunset.','Casual elegant atmosphere.','Lots of parking at Fort Mason.'],meat:'100% vegetarian: no questions needed!',dress:'Smart casual',energy:1,indoor:'in',slots:['afternoon','evening'],book:true,url:'https://www.greensrestaurant.com'},
 {id:'gracias',type:'veg',emo:'🌮',name:'Gracias Madre',cuisine:'Plant-based Mexican',area:'Mission',addr:'2211 Mission St, San Francisco',lat:37.7614,lng:-122.4192,price:'$',budget:'≈ $20–30 per person',cost:30,
  quick:'Organic, colourful, 100% plant-based Mexican food.',try:'Enchiladas, jackfruit “carnitas”, chilaquiles at weekend brunch',why:'Fun and relaxed, in the sunniest neighbourhood of the city.',
  know:['Weekend brunch.','Casual dress.','Near BART 16th St Mission.'],meat:'Everything is vegan: the “carnitas” are made from jackfruit, not pork!',dress:'Casual',energy:1,indoor:'in',slots:['afternoon','evening'],url:'https://gracias-madre.com'},
 {id:'market',type:'market',emo:'🧺',name:'Ferry Plaza Farmers Market',cuisine:'Farmers market & street food',area:'Ferry Building',addr:'Ferry Building, Embarcadero & Market St, San Francisco',lat:37.7951,lng:-122.3930,price:'$',budget:'≈ $10–25 per person',cost:20,
  quick:'A big market with local farmers, fruit, vegetables, bread and street food.',try:'Seasonal fruit, mushrooms, fresh bread, hot breakfast stands',why:'The best place to taste California produce and see local life.',
  know:['Tuesday & Thursday 10 a.m.–2 p.m., Saturday 8 a.m.–2 p.m. (the biggest).','Rain or shine.','Some stands may be cash only.'],meat:'Some stands sell meat: ask “Is this vegetarian?”',dress:'Casual + layers',energy:2,indoor:'out',slots:['morning','afternoon'],closed:[0,1,3,5],url:'https://foodwise.org/markets/ferry-plaza-farmers-market/'},
 {id:'boudin',type:'quick',emo:'🍞',name:'Boudin Bakery at the Wharf',cuisine:'Sourdough bakery · quick lunch',area:'Fisherman’s Wharf',addr:'160 Jefferson St, San Francisco',lat:37.8081,lng:-122.4153,price:'$',budget:'≈ $15–25 per person',cost:20,
  quick:'The historic sourdough bakery: watch the bakers, then eat chowder in a bread bowl.',try:'Clam chowder bread bowl, sourdough bread, crab sandwich',why:'Sourdough bread is a symbol of San Francisco.',
  know:['Counter service: a tip is optional.','A quick lunch between the Wharf sights.'],meat:'Chowder sometimes contains bacon or pork: ask before you order!',dress:'Casual',energy:1,indoor:'in',slots:['morning','afternoon'],url:'https://boudinbakery.com'},
 {id:'anchor',type:'seafood',emo:'🦐',name:'Anchor Oyster Bar',cuisine:'Neighbourhood seafood bar',area:'Castro',addr:'579 Castro St, San Francisco',lat:37.7597,lng:-122.4350,price:'$$',budget:'≈ $30–50 per person',cost:40,
  quick:'A small, friendly neighbourhood seafood bar.',try:'Crab cakes, steamed artichoke, oysters, clam chowder',why:'Local atmosphere — and very close to the Parker Guest House.',
  know:['Small: expect to wait.','Casual.'],meat:'Mostly seafood and vegetables — but always check the soups.',dress:'Casual',energy:1,indoor:'in',slots:['afternoon','evening'],url:''}
];
const SEE=[
 {id:'ggbridge',cat:'views',emo:'🌉',name:'Walk the Golden Gate Bridge',area:'Presidio',lat:37.8078,lng:-122.4750,price:'Free',priceTxt:'Free',cost:0,
  quick:'Walk or cycle across the world-famous orange bridge.',why:'The most iconic view in America — and the walk is free.',
  know:['About 2.7 km (1.7 miles) across, one way.','Very windy and cold, even in summer.','Fog can hide the bridge completely: check the forecast!'],wear:'Windproof jacket, layers, walking shoes',energy:3,time:'2–3 hours',indoor:'out',view:true,windy:true,best:'A clear, calm morning',url:'https://www.goldengate.org/bridge/visiting-the-bridge/'},
 {id:'alcatraz',cat:'culture',emo:'🏝️',name:'Alcatraz Island',area:'Pier 33 (ferry)',lat:37.8067,lng:-122.4040,price:'$$',priceTxt:'≈ $45–48 adult Day Tour (ferry + audio tour)',cost:47,
  quick:'The famous former federal prison on an island in the bay.',why:'A fascinating audio tour, told by former guards and prisoners.',
  know:['Book ahead on the official site: tickets often sell out.','Only the official ferry (Alcatraz City Cruises) goes there, from Pier 33.','The path up to the cellhouse is steep.'],wear:'Layers + windproof jacket for the ferry, walking shoes',energy:2,time:'About 3 hours',indoor:'mixed',windy:true,book:true,best:'Any dry day',url:'https://www.nps.gov/alca/planyourvisit/index.htm'},
 {id:'pier39',cat:'hood',emo:'🦭',name:'PIER 39 & the sea lions',area:'Fisherman’s Wharf',lat:37.8093,lng:-122.4100,price:'Free',priceTxt:'Free',cost:0,
  quick:'A lively pier with shops, street performers and hundreds of sea lions.',why:'The sea lions are funny and noisy — and it costs nothing!',
  know:['Very crowded at weekends.','You mustn’t feed the animals.'],wear:'Casual + a warm layer',energy:1,time:'1–2 hours',indoor:'out',best:'Dry weather',url:'https://www.pier39.com/'},
 {id:'wharf',cat:'hood',emo:'🕹️',name:'Fisherman’s Wharf & Musée Mécanique',area:'Fisherman’s Wharf',lat:37.8096,lng:-122.4168,price:'Free',priceTxt:'Free entry · coins for the games',cost:5,
  quick:'The historic waterfront, with a free museum of 100-year-old arcade machines.',why:'Musée Mécanique is indoors and very fun on a grey day.',
  know:['Bring quarters (25-cent coins) for the machines.','Very touristy — perfect for an hour or two.'],wear:'Casual',energy:1,time:'1–2 hours',indoor:'mixed',best:'Any weather',url:'https://en.wikipedia.org/wiki/Mus%C3%A9e_M%C3%A9canique'},
 {id:'chinatown',cat:'culture',emo:'🏮',name:'Chinatown & the Dragon Gate',area:'Chinatown',lat:37.7905,lng:-122.4058,price:'Free',priceTxt:'Free to explore',cost:0,
  quick:'The oldest Chinatown in North America: markets, temples, tea shops and bakeries.',why:'Full of life and history, a short walk from Union Square.',
  know:['Enter through the Dragon Gate on Grant Avenue.','Try a vegetable bun or an egg tart in a bakery.'],wear:'Comfortable shoes',energy:2,time:'2 hours',indoor:'mixed',best:'Any weather',url:'https://www.sftravel.com/neighborhoods/chinatown'},
 {id:'northbeach',cat:'hood',emo:'☕',name:'North Beach & Coit Tower',area:'North Beach / Telegraph Hill',lat:37.8024,lng:-122.4058,price:'$',priceTxt:'Free neighbourhood · small fee for the tower elevator',cost:10,
  quick:'The Italian neighbourhood: cafés, bookshops and a tower on Telegraph Hill.',why:'Great coffee, Italian bakeries and a 360° view from Coit Tower.',
  know:['Telegraph Hill is very steep — take the 39 bus if you’re tired.','City Lights Bookstore is famous for the Beat poets.'],wear:'Walking shoes',energy:3,time:'Half a day',indoor:'mixed',view:true,best:'A clear day',url:'https://en.wikipedia.org/wiki/Coit_Tower'},
 {id:'lombard',cat:'views',emo:'🌸',name:'Lombard Street',area:'Russian Hill',lat:37.8021,lng:-122.4187,price:'Free',priceTxt:'Free',cost:0,
  quick:'The “crookedest street”: eight tight bends between flowers.',why:'A classic photo — combine it with the Powell–Hyde cable car.',
  know:['Walk down the stairs on the sides.','Very steep: comfortable shoes!'],wear:'Walking shoes',energy:2,time:'45 minutes',indoor:'out',best:'Dry weather',url:'https://en.wikipedia.org/wiki/Lombard_Street_(San_Francisco)'},
 {id:'cablecar',cat:'culture',emo:'🚋',name:'Ride a cable car (Powell–Hyde)',area:'Union Square → Hyde St',lat:37.7849,lng:-122.4078,price:'$',priceTxt:'$9 single ride (no transfers)',cost:9,
  quick:'Ride the world’s last manually operated cable cars up and down the hills.',why:'Pure San Francisco magic, with bay views from the top of Hyde Street.',
  know:['Buy your ticket before boarding at the terminals.','The line at Powell & Market can be long — try the Hyde & Beach end.','Hold on tight!'],wear:'A jacket: it’s open-air',energy:1,time:'1 hour',indoor:'out',windy:true,best:'Dry weather',url:'https://www.sfmta.com/getting-around/muni/cable-cars'},
 {id:'ferrybldg',cat:'hood',emo:'🕰️',name:'Ferry Building Marketplace',area:'Embarcadero',lat:37.7955,lng:-122.3937,price:'Free',priceTxt:'Free entry',cost:0,
  quick:'A beautiful 1898 building full of local food shops, under a famous clock tower.',why:'A relaxed morning of tasting, with views of the Bay Bridge.',
  know:['Farmers market outside on Tue, Thu and Sat.','Ferries to Sausalito leave from here.'],wear:'Casual',energy:1,time:'1–2 hours',indoor:'in',best:'Any weather',url:'https://www.ferrybuildingmarketplace.com/'},
 {id:'teagarden',cat:'nature',emo:'⛩️',name:'Japanese Tea Garden',area:'Golden Gate Park',lat:37.7702,lng:-122.4703,price:'$',priceTxt:'$12–16 for visitors · free 9–10 a.m. Mon, Wed & Fri',cost:14,
  quick:'A peaceful garden with a pagoda, koi ponds and an arched drum bridge.',why:'One of the calmest and most beautiful places in the city.',
  know:['Free entry 9–10 a.m. on Mondays, Wednesdays and Fridays.','Closes earlier in winter (around 4:45 p.m.).'],wear:'Comfortable shoes',energy:1,time:'1–1.5 hours',indoor:'out',best:'Dry weather',url:'https://en.wikipedia.org/wiki/Japanese_Tea_Garden_(San_Francisco)'},
 {id:'calacademy',cat:'museum',emo:'🐧',name:'California Academy of Sciences',area:'Golden Gate Park',lat:37.7699,lng:-122.4661,price:'$$$',priceTxt:'≈ $40–50 adult (check online)',cost:45,
  quick:'Aquarium, planetarium, rainforest dome and natural history — under a living roof.',why:'The perfect rainy-day plan. You can easily spend three hours.',
  know:['Buy tickets online to skip the line.','Thursday evenings: NightLife (18+).','Re-entry allowed with a hand stamp.'],wear:'Casual',energy:1,time:'3 hours',indoor:'in',best:'Perfect on a rainy day',url:'https://www.calacademy.org/'},
 {id:'deyoung',cat:'museum',emo:'🖼️',name:'de Young Museum',area:'Golden Gate Park',lat:37.7715,lng:-122.4686,price:'$$',priceTxt:'≈ $20–30 adult (check online) · tower free',cost:25,
  quick:'An art museum with a free observation tower.',why:'The 9th-floor tower gives you a free 360° view.',
  know:['The observation tower is free.','Right next to the Academy of Sciences — combine them.'],wear:'Casual',energy:1,time:'2 hours',indoor:'in',best:'Perfect on a rainy day',url:'https://www.famsf.org/'},
 {id:'sfmoma',cat:'museum',emo:'🎨',name:'SFMOMA',area:'SoMa (near Union Square)',lat:37.7857,lng:-122.4011,price:'$$',priceTxt:'≈ $30 adult (check online)',cost:30,
  quick:'Seven floors of modern and contemporary art.',why:'World-class art, about 10 minutes on foot from Union Square.',
  know:['Book a time online.','Some ground-floor spaces are free to visit.'],wear:'Casual',energy:1,time:'2–3 hours',indoor:'in',best:'Perfect on a rainy day',url:'https://www.sfmoma.org/'},
 {id:'palace',cat:'views',emo:'🏛️',name:'Palace of Fine Arts',area:'Marina',lat:37.8029,lng:-122.4484,price:'Free',priceTxt:'Free',cost:0,
  quick:'A romantic Greek-Roman rotunda beside a lagoon with swans.',why:'Free, beautiful and great for photos — near Crissy Field.',
  know:['Lovely early in the morning, when it’s quiet.'],wear:'Casual',energy:1,time:'45 minutes',indoor:'out',best:'Dry weather',url:'https://en.wikipedia.org/wiki/Palace_of_Fine_Arts'},
 {id:'crissy',cat:'nature',emo:'🚶',name:'Crissy Field waterfront walk',area:'Presidio',lat:37.8037,lng:-122.4630,price:'Free',priceTxt:'Free',cost:0,
  quick:'A flat path along the bay, with the Golden Gate Bridge in front of you.',why:'The best bridge views without a climb.',
  know:['Flat and easy.','Windy in the afternoon.'],wear:'Windproof jacket',energy:2,time:'1–2 hours',indoor:'out',view:true,windy:true,best:'A clear morning',url:'https://en.wikipedia.org/wiki/Crissy_Field'},
 {id:'landsend',cat:'nature',emo:'🌊',name:'Lands End Trail',area:'Outer Richmond',lat:37.7799,lng:-122.5110,price:'Free',priceTxt:'Free',cost:0,
  quick:'A cliff trail with wild ocean views and the ruins of the Sutro Baths.',why:'Nature and dramatic views, about 20 minutes from downtown by car.',
  know:['About 5 km there and back, with some stairs.','Often foggy — but the fog is beautiful too!','Take a taxi or the 38 bus.'],wear:'Trail or walking shoes, layers',energy:3,time:'2–3 hours',indoor:'out',view:true,windy:true,best:'A dry day',url:'https://en.wikipedia.org/wiki/Lands_End_(San_Francisco)'},
 {id:'alamo',cat:'views',emo:'🏠',name:'Alamo Square & the Painted Ladies',area:'Alamo Square',lat:37.7764,lng:-122.4346,price:'Free',priceTxt:'Free',cost:0,
  quick:'A row of colourful Victorian houses with the skyline behind them.',why:'The famous postcard view — sit on the grass and enjoy it.',
  know:['Hilly park: good shoes.'],wear:'Casual',energy:1,time:'45 minutes',indoor:'out',best:'A sunny afternoon',url:'https://en.wikipedia.org/wiki/Alamo_Square,_San_Francisco'},
 {id:'mission',cat:'hood',emo:'🎨',name:'Mission murals & Dolores Park',area:'Mission',lat:37.7596,lng:-122.4269,price:'Free',priceTxt:'Free',cost:0,
  quick:'Colourful street art in Balmy and Clarion Alleys, then a picnic in Dolores Park.',why:'The Mission is often the sunniest part of the city — great when it’s foggy elsewhere!',
  know:['Mission microclimate: often sunny.','Combine with lunch at Gracias Madre.'],wear:'Comfortable shoes, sunglasses',energy:2,time:'Half a day',indoor:'out',sunny:true,best:'Foggy days elsewhere!',url:'https://en.wikipedia.org/wiki/Mission_District,_San_Francisco'},
 {id:'twinpeaks',cat:'views',emo:'⛰️',name:'Twin Peaks viewpoint',area:'Twin Peaks',lat:37.7544,lng:-122.4477,price:'Free',priceTxt:'Free',cost:0,
  quick:'Two hills in the middle of the city with a 360° panorama.',why:'The best view of the whole city — magical at sunset on a clear day.',
  know:['Very windy and cold at the top.','Useless in the fog! Go on a clear day.','Take a taxi: the hill is very steep.'],wear:'Warm jacket',energy:1,time:'1 hour',indoor:'out',view:true,windy:true,best:'A clear evening',url:'https://en.wikipedia.org/wiki/Twin_Peaks_(San_Francisco)'},
 {id:'haight',cat:'hood',emo:'🌼',name:'Haight-Ashbury',area:'Haight',lat:37.7692,lng:-122.4481,price:'Free',priceTxt:'Free',cost:0,
  quick:'The 1960s hippie neighbourhood: vintage shops, music stores and murals.',why:'Fun shopping and history, next to Golden Gate Park.',
  know:['Combine with Golden Gate Park.'],wear:'Casual',energy:2,time:'2 hours',indoor:'mixed',best:'Any weather',url:'https://en.wikipedia.org/wiki/Haight-Ashbury'},
 {id:'japantown',cat:'culture',emo:'🗾',name:'Japantown',area:'Japantown',lat:37.7852,lng:-122.4294,price:'Free',priceTxt:'Free',cost:0,
  quick:'Japanese shops, bookshops and restaurants around the Peace Pagoda.',why:'A good indoor option: the Japan Center malls are covered.',
  know:['Covered malls: good for a rainy afternoon.'],wear:'Casual',energy:1,time:'2 hours',indoor:'in',best:'Any weather',url:'https://www.sftravel.com/neighborhoods/japantown'},
 {id:'exploratorium',cat:'museum',emo:'🔬',name:'Exploratorium',area:'Pier 15, Embarcadero',lat:37.8017,lng:-122.3973,price:'$$$',priceTxt:'≈ $30–40 adult (check online)',cost:38,
  quick:'A hands-on science museum where you can touch and test everything.',why:'Playful and surprising — great on a rainy day.',
  know:['Book online.','Thursday evenings are for adults (18+).'],wear:'Casual',energy:1,time:'2–3 hours',indoor:'in',best:'Perfect on a rainy day',url:'https://www.exploratorium.edu/'},
 {id:'sausalito',cat:'views',emo:'⛴️',name:'Ferry to Sausalito',area:'Sausalito (across the bay)',lat:37.8591,lng:-122.4853,price:'$$',priceTxt:'Ferry fare each way — check Golden Gate Ferry',cost:30,
  quick:'Cross the bay by ferry to a charming seaside town with houseboats.',why:'The ferry ride gives you amazing views of Alcatraz, the bridge and the skyline.',
  know:['Ferries leave from the Ferry Building.','Check the time of the last ferry back.'],wear:'Layers + windproof jacket',energy:2,time:'Half a day',indoor:'out',view:true,windy:true,best:'A clear day',url:'https://www.goldengate.org/ferry/'},
 {id:'muirwoods',cat:'nature',emo:'🌲',name:'Muir Woods (day trip)',area:'Marin County',lat:37.8970,lng:-122.5811,price:'$$',priceTxt:'$15 entry + required parking or shuttle reservation',cost:25,
  quick:'A forest of giant redwood trees, some more than 1,000 years old.',why:'Walking among the tallest trees on Earth is unforgettable.',
  know:['You have to reserve parking or the shuttle in advance (GoMuirWoods.com).','No phone signal: download your reservation first.','About an hour by car from the city.'],wear:'Layers, walking shoes',energy:2,time:'Half a day',indoor:'out',book:true,best:'Any dry day (the trees protect you from the wind)',url:'https://www.nps.gov/muwo/index.htm'}
];
EAT.forEach(p=>p.kind='eat');SEE.forEach(p=>{p.kind='see';p.slots=p.slots||['morning','afternoon','evening']});
const ALL=[...EAT,...SEE];const byId=id=>ALL.find(p=>p.id===id);
const TYPE_LABEL={seafood:'FISH & SEAFOOD',veg:'VEGETARIAN / VEGAN',market:'MARKET',quick:'QUICK LUNCH'};
const CAT_LABEL={views:'VIEWS',culture:'CULTURE & HISTORY',nature:'NATURE',museum:'MUSEUM · RAINY-DAY',hood:'NEIGHBOURHOOD'};
const energyTxt=n=>'⚡'.repeat(n)+' '+['','Easy','Medium','Lots of energy'][n];
const inTxt={in:'🏠 Indoor',out:'🌤️ Outdoor',mixed:'🏠🌤️ Indoor & outdoor'};
const gmaps=p=>'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(p.name+', '+(p.addr||p.area+', San Francisco, CA'));

function cardHTML(p){
  const inWish=S.wish.includes(p.id);
  const grad=p.kind==='eat'?'g-'+p.type:'g-'+p.cat;
  const label=p.kind==='eat'?TYPE_LABEL[p.type]+' · '+p.cuisine:CAT_LABEL[p.cat];
  const badges=[`<span class="badge price">${p.price}</span>`,`<span class="badge">📍 ${esc(p.area)}</span>`,`<span class="badge">${energyTxt(p.energy)}</span>`,`<span class="badge">${inTxt[p.indoor]}</span>`];
  if(p.kind==='eat')badges.push(`<span class="badge">👗 ${esc(p.dress)}</span>`);
  if(p.cash)badges.push('<span class="badge warn">💵 Cash only</span>');
  if(p.book)badges.push('<span class="badge warn">📅 Book ahead</span>');
  if(p.type==='veg')badges.push('<span class="badge good">🌱 100% meat-free</span>');
  if(p.view)badges.push('<span class="badge warn">🌫️ Fog hides the view</span>');
  const rows=p.kind==='eat'?[['🍽️ Try',p.try],['❤️ Why go?',p.why],['💲 Budget',p.budget],['🚫🥩 No-meat tip',p.meat],['👗 Dress',p.dress]]:[['❤️ Why go?',p.why],['💲 Price',p.priceTxt],['👗 Wear',p.wear],['⏱️ Time',p.time],['🌦️ Best weather',p.best]];
  return `<article class="pcard" data-pid="${p.id}">
   <div class="pban ${grad}"><span class="emo">${p.emo}</span><span class="kind">${esc(label)}</span><h4>${esc(p.name)}</h4></div>
   <div class="pbody"><p class="quick">${esc(p.quick)}</p><div class="badges">${badges.join('')}</div>
    <details><summary>What you need to know ▾</summary><dl>${rows.map(r=>`<dt>${r[0]}</dt><dd>${esc(r[1])}</dd>`).join('')}</dl>
     <ul>${p.know.map(k=>`<li>${esc(k)}</li>`).join('')}</ul>
     <button class="audio" data-say="${esc(p.name+'. '+p.quick+' '+(p.why||''))}">🔊 Listen to the description</button></details></div>
   <div class="pfoot"><button class="wishtoggle${inWish?' on':''}" data-wish="${p.id}">${inWish?'♥ In my wish list':'♡ Add to wish list'}</button>
    ${p.url?`<a class="secondary" href="${p.url}" target="_blank" rel="noopener">🌐 Website ↗</a>`:''}
    <a class="secondary" href="${gmaps(p)}" target="_blank" rel="noopener">🗺️ Map ↗</a>
    <button class="secondary" data-showmap="${p.id}">📍 On my map</button></div></article>`;
}
const EAT_FILTERS=[['all','All'],['seafood','🐟 Fish & seafood'],['veg','🥦 Vegetarian & vegan'],['cheap','💲 Budget ($)'],['quick','🧺 Market & quick lunch'],['wish','♥ My wish list']];
const SEE_FILTERS=[['all','All'],['views','🌉 Views'],['culture','🏮 Culture'],['nature','🌲 Nature'],['museum','🖼️ Museums'],['hood','🏘️ Neighbourhoods'],['free','🆓 Free'],['rain','☔ Rainy-day friendly'],['easy','🙂 Low energy'],['wish','♥ My wish list']];
let eatF='all',seeF='all';
function renderCards(){
  $('#eat-filters').innerHTML=EAT_FILTERS.map(f=>`<button class="tab${eatF===f[0]?' active':''}" data-ef="${f[0]}">${f[1]}</button>`).join('');
  $('#see-filters').innerHTML=SEE_FILTERS.map(f=>`<button class="tab${seeF===f[0]?' active':''}" data-sf="${f[0]}">${f[1]}</button>`).join('');
  const e=EAT.filter(p=>eatF==='all'||p.type===eatF||(eatF==='cheap'&&p.price==='$')||(eatF==='quick'&&(p.type==='quick'||p.type==='market'))||(eatF==='wish'&&S.wish.includes(p.id)));
  const s=SEE.filter(p=>seeF==='all'||p.cat===seeF||(seeF==='free'&&p.price==='Free')||(seeF==='rain'&&p.indoor!=='out')||(seeF==='easy'&&p.energy===1)||(seeF==='wish'&&S.wish.includes(p.id)));
  $('#eat-cards').innerHTML=e.map(cardHTML).join('')||'<p class="small">Nothing here yet.</p>';
  $('#see-cards').innerHTML=s.map(cardHTML).join('')||'<p class="small">Nothing here yet — add places with ♡.</p>';
}
document.addEventListener('click',e=>{
  const ef=e.target.closest('[data-ef]');if(ef){eatF=ef.dataset.ef;renderCards();return}
  const sf=e.target.closest('[data-sf]');if(sf){seeF=sf.dataset.sf;renderCards();return}
  const w=e.target.closest('[data-wish]');if(w){toggleWish(w.dataset.wish);return}
  const m=e.target.closest('[data-showmap]');if(m){mapSel=m.dataset.showmap;$('#map-filter').value='all';drawMap();document.getElementById('map').scrollIntoView({behavior:'smooth'})}
});
function toggleWish(id){const i=S.wish.indexOf(id);if(i>=0){S.wish.splice(i,1);toast('Removed from your wish list')}else{S.wish.push(id);toast('♥ Added to your wish list: '+byId(id).name)}save();renderCards();renderWish();drawMap();updateProgress()}

/* ---------- Game 2 · Menu detective ---------- */
const DISHES=[
 ['Cioppino','A tomato stew with crab, clams, mussels and fish.','yes','Only fish and seafood — perfect for you!','I’d like the cioppino, please.'],
 ['New England clam chowder','A creamy soup with clams and potatoes.','ask','Chowder is often made with bacon or salt pork.','Does the chowder contain bacon?'],
 ['Crab Louie salad','Dungeness crab, egg, lettuce, tomato and Louie dressing.','yes','Crab, egg and vegetables: no meat.','Could I have the dressing on the side?'],
 ['Manila clams with chorizo','Clams cooked with white wine, butter and chorizo.','no','Chorizo is a pork sausage — but you can ask for it without!','Could I have the clams without the chorizo?'],
 ['Mushroom risotto','Creamy rice with wild mushrooms and parmesan.','ask','Risotto is often cooked with chicken stock.','Is the risotto made with vegetable stock?'],
 ['Fish tacos','Grilled rock cod, cabbage, lime and salsa.','yes','Fish and vegetables: no meat.','Are the fish tacos spicy?'],
 ['Cobb salad','Lettuce, chicken, bacon, egg, avocado and blue cheese.','no','It contains chicken AND bacon.','Do you have a salad without meat?'],
 ['Steamed artichoke','A whole artichoke with lemon aioli.','yes','A California classic — 100% vegetable.','I’ll have the steamed artichoke to start.'],
 ['French onion soup','Onion soup with a cheese toast on top.','ask','It is usually made with beef stock.','Is the onion soup made with beef stock?'],
 ['Pasta carbonara','Spaghetti with egg, cheese and pancetta.','no','Pancetta is Italian bacon.','Could you recommend a seafood pasta instead?'],
 ['Grilled halibut','Halibut with seasonal vegetables and lemon butter.','yes','Fish and vegetables: perfect.','I’d like the grilled halibut, please.'],
 ['Spicy eggplant','Stir-fried eggplant in a chili-garlic sauce.','ask','In some restaurants, it is cooked with minced pork.','Is there any meat in the spicy eggplant?'],
 ['Jackfruit “carnitas” tacos','Tacos with slow-cooked jackfruit and salsa.','yes','Jackfruit is a fruit: these “carnitas” are plant-based.','The jackfruit tacos, please!'],
 ['Clams casino','Baked clams with breadcrumbs and bacon.','no','The name doesn’t say it, but there’s bacon!','Do you have any clam dishes without bacon?']
];
let det={list:[],i:0,score:0,answered:false};
function detStart(){det={list:shuffle(DISHES).slice(0,12),i:0,score:0,answered:false};detDraw()}
function detDraw(){
  const box=$('#det-box');$('#det-stat').textContent=`Score: ${det.score} · Dish ${Math.min(det.i+1,12)} / 12`;
  if(det.i>=det.list.length){S.games.detective=Math.max(S.games.detective||0,det.score);save();updateProgress();
    box.innerHTML=`<p class="dish">🕵️ Case closed! Your score: ${det.score} / 120</p><p>${det.score>=100?'Excellent — nobody can hide meat from you!':det.score>=70?'Very good detective work.':'Good start — play again to improve.'}</p><p class="small">Remember the key questions: <b>Does it contain…?</b> · <b>Is it made with…?</b> · <b>Could I have it without…?</b></p>`;return}
  const d=det.list[det.i];
  box.innerHTML=`<p class="dish">${esc(d[0])} <button class="audio" data-say="${esc(d[0]+'. '+d[1])}">🔊</button><small>${esc(d[1])}</small></p>
   <div class="det-btns"><button class="det-yes" data-det="yes">✅ I can eat it</button><button class="det-no" data-det="no">🚫 It contains meat</button><button class="det-ask" data-det="ask">❓ I need to ask</button></div><div id="det-fb"></div>`;
  det.answered=false;
}
$('#det-box').addEventListener('click',e=>{const b=e.target.closest('[data-det]');if(!b||det.answered)return;det.answered=true;const d=det.list[det.i];const ok=b.dataset.det===d[2];if(ok)det.score+=10;
  const lab={yes:'✅ You can eat it',no:'🚫 It contains meat',ask:'❓ You need to ask'};
  $('#det-fb').innerHTML=`<div class="det-fb"><b class="${ok?'result ok':'result bad'}">${ok?'✓ Correct!':'✕ Not quite.'}</b> ${lab[d[2]]}. ${esc(d[3])}<br>🗣️ Say: <b>“${esc(d[4])}”</b> <button class="audio" data-say="${esc(d[4])}">🔊</button><br><button class="secondary" id="det-next" style="margin-top:8px">Next dish →</button></div>`;
  $('#det-stat').textContent=`Score: ${det.score} · Dish ${det.i+1} / 12`;
  $('#det-next').onclick=()=>{det.i++;detDraw()}});
$('#det-start').onclick=detStart;

/* =========================================================
   04 · BOOKING BUILDER
   ========================================================= */
const NO_RES=['swan','hogisland','market','boudin','anchor'];
let bkLevel='a2',bkHide=false;
function initBooking(){
  $('#bk-rest').innerHTML=EAT.filter(p=>p.type!=='market').map(p=>`<option value="${p.id}">${esc(p.name)}</option>`).join('');
  $('#bk-rest').value='scomas';
  ['bk-rest','bk-day','bk-time','bk-party','bk-seat','bk-req'].forEach(id=>$('#'+id).addEventListener('change',booking));
  $$('[data-bklevel]').forEach(b=>b.onclick=()=>{bkLevel=b.dataset.bklevel;$$('[data-bklevel]').forEach(x=>x.classList.toggle('active',x===b));booking()});
  $('#bk-hide').onclick=()=>{bkHide=!bkHide;booking()};
  $('#bk-listen').onclick=()=>say(bkLines().map(l=>l[1]).join(' '));
}
function fillBookingDays(){const sel=$('#bk-day'),v=sel.value;sel.innerHTML=tripDays().map(d=>`<option value="${d}">${niceDate(d)}</option>`).join('');if(v&&tripDays().includes(v))sel.value=v}
function bkLines(){
  const p=byId($('#bk-rest').value),day=niceDate($('#bk-day').value||tripDays()[0]),time=$('#bk-time').value,n=$('#bk-party').value,seat=$('#bk-seat').value,req=$('#bk-req').value;
  const H='Host',Y='You';
  if(NO_RES.includes(p.id))return bkLevel==='a2'?[
    [H,`Hello, ${p.name}. How can I help you?`],[Y,`Hello. Can I book a table for ${n} on ${day} at ${time}, please?`],
    [H,'I’m sorry, we don’t take reservations. It’s first come, first served.'],[Y,'Oh, OK. What time do you open? Is there usually a long wait?'],
    [H,'There’s often a line, so I’d recommend arriving early.'],[Y,'Thank you very much. Goodbye!']]:[
    [H,`Good morning, ${p.name}.`],[Y,`Good morning. I was wondering whether I could reserve a table for ${n} on ${day} at around ${time}.`],
    [H,'Unfortunately, we don’t take reservations — it’s walk-in only.'],[Y,'I see. Could you tell me what time the line usually starts, and whether you accept cards?'],
    [H,p.cash?'People start lining up before we open, and we’re cash only.':'It gets busy at lunchtime, and yes, we take cards.'],[Y,'That’s really helpful. In that case, I’ll arrive early. Thanks a lot!']];
  const twist=time==='7:00 p.m.'||time==='7:30 p.m.';
  return bkLevel==='a2'?[
    [H,`Good afternoon, ${p.name}. How can I help?`],[Y,`Hello. I’d like to book a table for ${n} on ${day} at ${time}, please.`],
    [H,twist?`I’m sorry, ${time} is fully booked. We have a table at 8:15. Is that OK?`:'Let me check… Yes, that’s fine. Can I have your name?'],
    [Y,twist?'Yes, 8:15 is fine. My name is Valérie, V-A-L-É-R-I-E.':'My name is Valérie, V-A-L-É-R-I-E.'],
    [H,'Thank you. Do you have any special requests?'],[Y,`Yes. Could we sit ${seat}? And ${req}.`],
    [H,req.includes('meat')?'No problem, we have lots of fish and vegetable dishes.':'Of course, I’ll make a note.'],[Y,'Great. Thank you very much. Goodbye!']]:[
    [H,`Good afternoon, thank you for calling ${p.name}.`],[Y,`Good afternoon. I was wondering if you might have a table for ${n} on ${day} at ${time}.`],
    [H,twist?`I’m afraid ${time} is fully booked. Would 8:15 work for you, or would you prefer an earlier time?`:'Let me have a look… Yes, we can do that. What name is it under?'],
    [Y,twist?'8:15 would be perfect, thank you. It’s under Valérie — V-A-L-É-R-I-E.':'It’s under Valérie — V-A-L-É-R-I-E.'],
    [H,'Lovely. Is there anything we should know?'],[Y,`Yes — if possible, we’d prefer to sit ${seat}. Also, ${req}, so could you tell me whether the chef can adapt some dishes?`],
    [H,req.includes('meat')?'Absolutely. Most of our menu is seafood, and the server can tell you which dishes are completely meat-free.':'Of course, I’ll add that to your reservation.'],
    [Y,'Wonderful. Could you also tell me whether there’s a dress code?'],[H,p.dress==='Smart casual'?'It’s smart casual, nothing too formal.':'No, it’s casual — come as you are!'],[Y,'Perfect. Thank you so much for your help. See you then!']];
}
function booking(){
  const lines=bkLines();
  $('#bk-dialogue').innerHTML=lines.map(l=>`<div class="${l[0]==='You'?'me'+(bkHide?' masked':''):''}"><b>${l[0].toUpperCase()}</b><p>${esc(l[1])}</p><button class="audio" data-say="${esc(l[1])}">🔊</button></div>`).join('');
  const p=byId($('#bk-rest').value);
  $('#bk-note').textContent=NO_RES.includes(p.id)?`ℹ️ ${p.name} doesn’t take reservations: this call shows you what to say when you hear “We don’t take reservations”.`:`ℹ️ Simulation only. Check ${p.name}’s real booking options on its website.`;
}

/* =========================================================
   05 · WEATHER
   ========================================================= */
const CLIM=[[14,8,10,.25],[16,9,10,.25],[17,9,8,.2],[18,10,4,.25],[19,11,2,.4],[20,12,1,.55],[20,12,0,.65],[21,13,0,.65],[22,13,1,.4],[21,12,2,.3],[18,10,6,.25],[14,8,10,.25]];
let LIVE={},liveStatus='loading';
function hash(s){let h=2166136261;for(const c of s){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0}
function rng(seed){return function(){seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function practiceWx(date){
  const m=fromIso(date).getMonth(),[hi,lo,rd,fog]=CLIM[m],r=rng(hash(date+'|'+(S.settings.seed||0)));
  const wet=r()<rd/30*1.2;let code,rain;
  if(wet){code=[61,63,80,51][Math.floor(r()*4)];rain=55+Math.round(r()*40)}
  else if(r()<fog){code=r()<.6?45:3;rain=Math.round(r()*15)}
  else{code=[0,1,2,2][Math.floor(r()*4)];rain=Math.round(r()*12)}
  const h=Math.round(hi+(r()-.5)*5-(wet?2:0)),l=Math.round(lo+(r()-.5)*4);
  return{code,hi:h,lo:Math.min(l,h-3),rain,wind:Math.round(12+r()*22+(wet?8:0)),src:'practice'};
}
function W(date){return LIVE[date]||practiceWx(date)}
function wx(code){
  if(code===0)return{ic:'☀️',txt:'sunny and clear',k:'sun'};if(code===1)return{ic:'🌤️',txt:'mostly sunny',k:'sun'};if(code===2)return{ic:'⛅',txt:'partly cloudy',k:'cloud'};if(code===3)return{ic:'☁️',txt:'overcast',k:'cloud'};
  if(code===45||code===48)return{ic:'🌫️',txt:'foggy',k:'fog'};if(code>=51&&code<=57)return{ic:'🌦️',txt:'drizzly',k:'rain'};if(code>=61&&code<=67)return{ic:'🌧️',txt:code>=65?'very rainy':'rainy',k:'rain'};
  if(code>=71&&code<=77)return{ic:'❄️',txt:'snowy',k:'rain'};if(code>=80&&code<=82)return{ic:'🌦️',txt:'showery',k:'rain'};if(code>=95)return{ic:'⛈️',txt:'stormy',k:'rain'};return{ic:'⛅',txt:'changeable',k:'cloud'};
}
const temp=c=>S.settings.units==='F'?Math.round(c*9/5+32)+'°F':c+'°C';
const spoken=s=>s.replace(/(-?\d+)°C/g,'$1 degrees Celsius').replace(/(-?\d+)°F/g,'$1 degrees Fahrenheit').replace(/(\d+)%/g,'$1 percent').replace(/km\/h/g,'kilometres per hour');
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
function isWet(w){return w.rain>=50||wx(w.code).k==='rain'}
function fcSentence(date,withDay=true){
  const w=W(date),d=wx(w.code);let s=(withDay?niceDate(date)+'. ':'')+`It will be ${d.txt}, with a high of ${temp(w.hi)} and a low of ${temp(w.lo)}. `;
  if(w.rain>=70)s+=`There’s a ${w.rain}% chance of rain, so it’s going to be wet. `;else if(w.rain>=40)s+=`There’s a ${w.rain}% chance of rain, so it might rain. `;else if(w.rain>=20)s+='There’s a small chance of a shower. ';else s+='It probably won’t rain. ';
  if(w.wind>=35)s+=`It will be very windy, with winds of about ${w.wind} km/h. `;else if(w.wind>=25)s+='It will be quite breezy. ';
  if(d.k==='fog')s+='Fog may hide the views, but it might clear up in the afternoon. ';
  return s.trim();
}
async function fetchLive(force){
  liveStatus='loading';renderForecast();
  try{
    const c=S.liveCache;
    if(!force&&c&&Date.now()-c.at<6*3600e3){LIVE=c.data;liveStatus='ok'}
    else{
      const ctrl=new AbortController();const tm=setTimeout(()=>ctrl.abort(),8000);
      const url='https://api.open-meteo.com/v1/forecast?latitude=37.7749&longitude=-122.4194&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,wind_speed_10m_max&timezone=America%2FLos_Angeles&forecast_days=16';
      const r=await fetch(url,{signal:ctrl.signal});clearTimeout(tm);if(!r.ok)throw new Error('HTTP '+r.status);
      const d=(await r.json()).daily;const codes=d.weather_code||d.weathercode;LIVE={};
      d.time.forEach((t,i)=>{if(d.temperature_2m_max[i]==null)return;LIVE[t]={code:codes[i],hi:Math.round(d.temperature_2m_max[i]),lo:Math.round(d.temperature_2m_min[i]),rain:d.precipitation_probability_max?Math.round(d.precipitation_probability_max[i]||0):0,wind:Math.round(d.wind_speed_10m_max[i]||0),src:'live'}});
      S.liveCache={at:Date.now(),data:LIVE};save();liveStatus='ok';
    }
  }catch(e){liveStatus='fail'}
  refreshAll();
}
let fcSel=null;
function renderForecast(){
  const days=tripDays(),liveN=days.filter(d=>LIVE[d]).length,st=$('#fc-status');
  st.className='fc-status'+(liveStatus==='fail'||(!liveN&&liveStatus!=='loading')?' warn':'');
  st.textContent=liveStatus==='loading'?'⏳ Loading the live forecast…':liveN===14?'🟢 LIVE forecast for San Francisco · all 14 days (source: Open-Meteo)':liveN?`🟢 LIVE for ${liveN} days · 🎲 PRACTICE forecast for the other ${14-liveN} (too far ahead)`:liveStatus==='fail'?'🎲 PRACTICE forecast (the live forecast is not available right now)':'🎲 PRACTICE forecast · your dates are too far ahead for a real forecast, so this is based on the usual weather for the month';
  $('#fc-strip').innerHTML=days.map(d=>{const w=W(d),x=wx(w.code);return `<button class="fday${fcSel===d?' sel':''}" data-fday="${d}"><b>${niceDate(d,true)}</b><div class="ic">${x.ic}</div><div class="t">${temp(w.hi)} / ${temp(w.lo)}</div><div class="r">☔ ${w.rain}%</div><div>💨 ${w.wind} km/h</div><span class="src ${w.src}">${w.src==='live'?'LIVE':'PRACTICE'}</span></button>`}).join('');
  renderFcDetail();
}
function renderFcDetail(){
  const d=fcSel||tripDays()[0],w=W(d),x=wx(w.code),txt=fcSentence(d);
  const ideas=SEE.filter(p=>isWet(w)?p.indoor==='in':x.k==='fog'?(p.indoor==='in'||p.sunny):(p.view||p.indoor==='out')).slice(0,6);
  const words=[x.txt,w.rain>=40?'chance of rain':'dry',w.wind>=25?'windy':'calm','high / low',x.k==='fog'?'Karl the Fog':'clear up'];
  $('#fc-detail').innerHTML=`<h4>${x.ic} ${niceDate(d)} <span class="src ${w.src}">${w.src==='live'?'LIVE':'PRACTICE'}</span></h4>
   <p><b>Weather report:</b> ${esc(txt)} <button class="audio" data-say="${esc(spoken(txt))}">🔊 Listen</button></p>
   <p class="small"><b>Weather words:</b></p><div class="wvocab">${words.map(w=>`<span class="badge">${esc(w)}</span>`).join('')}</div>
   <p class="small" style="margin-top:10px"><b>💡 Good ideas for this day:</b> ${ideas.map(p=>`${p.emo} ${esc(p.name)}`).join(' · ')}</p>`;
}
$('#fc-strip').addEventListener('click',e=>{const b=e.target.closest('[data-fday]');if(b){fcSel=b.dataset.fday;renderForecast()}});
$('#fc-reload').onclick=()=>fetchLive(true);
$('#fc-shuffle').onclick=()=>{S.settings.seed=(S.settings.seed||0)+1;save();refreshAll();toast('🎲 New practice forecast! Live days do not change. Check your plan…')};

/* ---------- Game 3 · forecast detective ---------- */
function fcQuestions(){
  const days=tripDays(),ws=days.map(d=>({d,w:W(d)}));
  const best=(f,dir)=>ws.reduce((a,b)=>dir*f(b.w)>dir*f(a.w)?b:a);
  const qs=[
    ['🌡️ Which day will be the warmest?',best(w=>w.hi,1),w=>w.hi],
    ['☔ Which day has the highest chance of rain?',best(w=>w.rain,1),w=>w.rain],
    ['🌉 Which is the best day to walk across the Golden Gate Bridge? (dry, clear, not too windy)',best(w=>w.rain+(wx(w.code).k==='fog'?45:0)+(wx(w.code).k==='rain'?40:0)+w.wind,-1),w=>w.rain+(wx(w.code).k==='fog'?45:0)+(wx(w.code).k==='rain'?40:0)+w.wind],
    ['🥶 Which night will be the coldest?',best(w=>w.lo,-1),w=>w.lo]];
  $('#fc-questions').innerHTML=qs.map((q,i)=>{const val=q[2](q[1].w);const others=shuffle(ws.filter(x=>q[2](x.w)!==val)).slice(0,2);const opts=shuffle([q[1],...others]);
    return `<div class="fq" data-fq="${i}" data-ans="${q[1].d}"><p>${q[0]}</p><div class="opts">${opts.map(o=>`<button class="opt" data-fqopt="${o.d}">${wx(o.w.code).ic} ${niceDate(o.d,true)} · ${temp(o.w.hi)}/${temp(o.w.lo)} · ☔${o.w.rain}% · 💨${o.w.wind}</button>`).join('')}</div><p class="feedback" aria-live="polite"></p></div>`}).join('');
}
$('#fc-questions').addEventListener('click',e=>{const b=e.target.closest('[data-fqopt]');if(!b)return;const box=b.closest('.fq'),ok=b.dataset.fqopt===box.dataset.ans;box.querySelectorAll('.opt').forEach(x=>x.classList.remove('right','wrong'));b.classList.add(ok?'right':'wrong');const fb=box.querySelector('.feedback');fb.className='feedback '+(ok?'ok':'bad');fb.textContent=ok?'✓ Correct! Well read.':'✕ Look at the numbers again.';
  S.games.fcq=S.games.fcq||{};S.games.fcq[box.dataset.fq]=ok;save();updateProgress()});
let lg={d:null};
function lgNew(){const days=tripDays();lg.d=pick(days);const val=W(lg.d);const others=shuffle(days.filter(d=>d!==lg.d&&(W(d).code!==val.code||W(d).hi!==val.hi))).slice(0,2);
  $('#lg-options').innerHTML=shuffle([lg.d,...others]).map(d=>{const w=W(d);return `<button data-lg="${d}">${wx(w.code).ic}<br><b>${niceDate(d,true)}</b><br>${temp(w.hi)} / ${temp(w.lo)} · ☔ ${w.rain}%</button>`}).join('');
  $('#lg-fb').textContent='';$('#lg-text').classList.add('hidden');$('#lg-text').textContent='📝 '+fcSentence(lg.d,false);say(spoken(fcSentence(lg.d,false)))}
$('#lg-new').onclick=lgNew;$('#lg-again').onclick=()=>{if(lg.d)say(spoken(fcSentence(lg.d,false)));else lgNew()};$('#lg-script').onclick=()=>{if(lg.d)$('#lg-text').classList.toggle('hidden')};
$('#lg-options').addEventListener('click',e=>{const b=e.target.closest('[data-lg]');if(!b)return;const ok=b.dataset.lg===lg.d;b.classList.add(ok?'right':'wrong');$('#lg-fb').className='feedback '+(ok?'ok':'bad');$('#lg-fb').textContent=ok?'✓ Yes! You understood the report.':'✕ Not this one. Listen again.';if(ok){S.games.listen=(S.games.listen||0)+1;save();updateProgress()}});

/* =========================================================
   06 · Game 4 · Pack your bag
   ========================================================= */
const ITEMS={umbrella:['☂️','umbrella'],sunglasses:['🕶️','sunglasses'],sunscreen:['🧴','sunscreen'],jacket:['🧥','windproof jacket'],sweater:['🧶','warm sweater'],scarf:['🧣','scarf'],shoes:['👟','walking shoes'],sandals:['🩴','sandals'],tshirt:['👕','T-shirt'],smart:['👗','smart casual outfit'],swimsuit:['🩱','swimsuit'],water:['🚰','water bottle'],cash:['💵','cash']};
const PACK=[
 {t:'🌫️ 14°C · foggy and windy (40 km/h) · Walk across the Golden Gate Bridge',need:['jacket','sweater','shoes','scarf'],bad:['sandals','swimsuit'],why:{jacket:'It’s too windy to walk without a windproof jacket.',sandals:'It’s too cold and too far to walk in sandals.',swimsuit:'The bay is far too cold for swimming!',scarf:'The wind is so strong that a scarf really helps.'}},
 {t:'☀️ 21°C · sunny, light wind · Murals and a picnic in Dolores Park',need:['sunglasses','sunscreen','water','shoes'],bad:['umbrella','scarf'],why:{umbrella:'It’s sunny and dry: you don’t need an umbrella.',scarf:'It’s warm enough without a scarf.',sunscreen:'The sun is strong enough to burn you.'}},
 {t:'🌧️ 13°C · 80% chance of rain · Academy of Sciences + de Young Museum',need:['umbrella','sweater'],bad:['sunglasses','swimsuit','sandals'],why:{sandals:'It’s too wet for sandals.',umbrella:'It’s going to rain between the two museums.',sunglasses:'It’s too cloudy for sunglasses.'}},
 {t:'⛅ 17°C · breezy · Ferry to Sausalito',need:['jacket','sweater','sunglasses'],bad:['swimsuit'],why:{jacket:'It’s always windier on the water.',swimsuit:'The water isn’t warm enough to swim.'}},
 {t:'🌙 15°C · clear evening · Dinner at Scoma’s (smart casual)',need:['smart','sweater'],bad:['swimsuit','sandals'],why:{smart:'The dress code is smart casual.',sweater:'It gets chilly after sunset.',sandals:'It’s too chilly in the evening for sandals.'}},
 {t:'🌲 12°C · dry, shady forest · Day trip to Muir Woods',need:['shoes','sweater','water'],bad:['sandals','swimsuit','sunscreen'],why:{sweater:'It’s cool and shady under the redwoods.',sandals:'The trails are too long for sandals.',sunscreen:'The trees are so tall that the sun hardly reaches you.'}},
 {t:'☁️ 16°C · overcast · Lunch at Swan Oyster Depot, then Chinatown',need:['cash','shoes','sweater'],bad:['swimsuit'],why:{cash:'Swan Oyster Depot is cash only — you need to bring cash!',shoes:'Chinatown and Nob Hill are steep enough to make your legs hurt.'}},
 {t:'☀️ 24°C · a hot October day · Lands End Trail',need:['shoes','water','sunscreen','sunglasses'],bad:['scarf','umbrella'],why:{scarf:'It’s too hot for a scarf today.',water:'It’s a long walk: take enough water.'}}
];
let pk={s:null,sel:new Set(),done:false};
function pkNew(){let s;do{s=pick(PACK)}while(PACK.length>1&&s===pk.s);pk={s,sel:new Set(),done:false};
  $('#pk-card').innerHTML=`<b>Your day:</b> ${esc(s.t)}`;
  $('#pk-items').innerHTML=shuffle(Object.keys(ITEMS)).map(k=>`<button class="pk-item" data-pk="${k}"><span>${ITEMS[k][0]}</span>${ITEMS[k][1]}</button>`).join('');$('#pk-fb').innerHTML=''}
$('#pk-items').addEventListener('click',e=>{const b=e.target.closest('[data-pk]');if(!b||pk.done)return;const k=b.dataset.pk;pk.sel.has(k)?pk.sel.delete(k):pk.sel.add(k);b.classList.toggle('sel')});
$('#pk-new').onclick=pkNew;
$('#pk-check').onclick=()=>{if(!pk.s)return;pk.done=true;const s=pk.s,lines=[];let errors=0;
  $$('#pk-items [data-pk]').forEach(b=>{const k=b.dataset.pk,sel=pk.sel.has(k),need=s.need.includes(k),bad=s.bad.includes(k);b.classList.remove('sel');
    if(sel&&need){b.classList.add('good');lines.push('✅ <b>'+ITEMS[k][1]+'</b>: '+(s.why[k]||'Good choice!'))}
    else if(sel&&bad){b.classList.add('badsel');errors++;lines.push('🚫 <b>'+ITEMS[k][1]+'</b>: '+(s.why[k]||'You don’t need it today.'))}
    else if(!sel&&need){b.classList.add('missed');errors++;lines.push('➕ You forgot your <b>'+ITEMS[k][1]+'</b>. '+(s.why[k]||''))}});
  if(!errors){S.games.pack=(S.games.pack||0)+1;save();updateProgress()}
  $('#pk-stat').textContent='Rounds won: '+(S.games.pack||0);
  $('#pk-fb').innerHTML=`<p><b>${errors?'Almost! '+errors+' thing(s) to fix.':'🎉 Perfect bag!'}</b></p>${lines.join('<br>')}<p class="small">Now say your choices aloud: “I’m taking my … because it’s too … / it isn’t … enough.”</p>`};

/* =========================================================
   08 · MAP
   ========================================================= */
const B={minLng:-122.525,maxLng:-122.355,minLat:37.700,maxLat:37.835},MW=800,MH=804;
function xy(lat,lng){let x=(lng-B.minLng)/(B.maxLng-B.minLng)*MW,y=(B.maxLat-lat)/(B.maxLat-B.minLat)*MH+8;const off=lat>B.maxLat-0.002;return{x:Math.max(14,Math.min(MW-14,x)),y:off?18:y,off}}
const poly=pts=>pts.map(p=>{const q=xy(p[0],p[1]);return q.x.toFixed(1)+','+q.y.toFixed(1)}).join(' ');
const LAND=[[37.7880,-122.5050],[37.7880,-122.4920],[37.7940,-122.4840],[37.8106,-122.4770],[37.8050,-122.4550],[37.8070,-122.4380],[37.8080,-122.4290],[37.8085,-122.4220],[37.8105,-122.4150],[37.8110,-122.4090],[37.8080,-122.4040],[37.8030,-122.3980],[37.7960,-122.3920],[37.7880,-122.3880],[37.7780,-122.3880],[37.7600,-122.3830],[37.7420,-122.3770],[37.7270,-122.3600],[37.7110,-122.3820],[37.7020,-122.3900],[37.7020,-122.5020],[37.7200,-122.5040],[37.7500,-122.5095],[37.7780,-122.5140],[37.7800,-122.5130]];
const MARIN=[[37.84,-122.53],[37.84,-122.468],[37.8265,-122.477],[37.8205,-122.50],[37.8195,-122.53]];
const PRESIDIO=[[37.8085,-122.4770],[37.8040,-122.4480],[37.7880,-122.4470],[37.7870,-122.4790]];
const GGPARK=[[37.7735,-122.5105],[37.7735,-122.4545],[37.7655,-122.4545],[37.7655,-122.5105]];
function km(a,b){const R=6371,dLat=(b.lat-a.lat)*Math.PI/180,dLng=(b.lng-a.lng)*Math.PI/180,s=Math.sin(dLat/2)**2+Math.cos(a.lat*Math.PI/180)*Math.cos(b.lat*Math.PI/180)*Math.sin(dLng/2)**2;return 2*R*Math.asin(Math.sqrt(s))}
const walkMin=k=>Math.round(k*1.25/4.5*60);
let mapSel=null;
function fillMapDays(){const sel=$('#map-day'),v=sel.value;sel.innerHTML='<option value="">(no route)</option>'+tripDays().map((d,i)=>`<option value="${i}">Day ${i+1} · ${niceDate(d,true)}</option>`).join('');sel.value=v}
function drawMap(){
  const f=$('#map-filter').value,dayI=$('#map-day').value,h=hotel();
  let pts=ALL.filter(p=>f==='all'||(f==='wish'&&S.wish.includes(p.id))||p.kind===f);
  let route='';
  if(dayI!==''){const items=dayItems(+dayI).map(x=>x.p);if(items.length){const seq=[h,...items,h];route=`<polyline class="route" points="${seq.map(p=>{const q=xy(p.lat,p.lng);return q.x+','+q.y}).join(' ')}"/>`+items.map((p,i)=>{const q=xy(p.lat,p.lng);return `<g><circle cx="${q.x}" cy="${q.y-18}" r="10" fill="#172c42"/><text x="${q.x}" y="${q.y-14}" text-anchor="middle" fill="#fff" font-size="12" font-weight="800">${i+1}</text></g>`}).join('');pts=[...new Set([...pts,...items])]}}
  const ggA=xy(37.8106,-122.4770),ggB=xy(37.8300,-122.4795),alc=xy(37.8267,-122.4230),hq=xy(h.lat,h.lng);
  const pins=pts.map(p=>{const q=xy(p.lat,p.lng),w=S.wish.includes(p.id),sel=mapSel===p.id,col=p.kind==='eat'?'#e4775c':'#0e7e86';
    return `<g class="pin" data-pin="${p.id}" tabindex="0"><title>${esc(p.name)}</title>${sel?`<circle cx="${q.x}" cy="${q.y}" r="17" fill="none" stroke="#172c42" stroke-width="3"/>`:''}<circle cx="${q.x}" cy="${q.y}" r="${w?11:7}" fill="${col}" stroke="#fff" stroke-width="2"/>${w?`<text x="${q.x}" y="${q.y+4}" text-anchor="middle" fill="#fff">♥</text>`:''}${q.off?`<text x="${q.x+14}" y="${q.y+4}" fill="#172c42">↑ ${esc(p.name.replace(' (day trip)',''))}</text>`:(w||sel)?`<text x="${q.x+13}" y="${q.y+4}" fill="#172c42" style="paint-order:stroke;stroke:#fff;stroke-width:3px">${esc(p.name.length>24?p.name.slice(0,22)+'…':p.name)}</text>`:''}</g>`}).join('');
  $('#sfmap').innerHTML=`<polygon class="land" points="${poly(MARIN)}"/><polygon class="land" points="${poly(LAND)}"/><polygon class="park" points="${poly(PRESIDIO)}"/><polygon class="park" points="${poly(GGPARK)}"/>
   <line x1="${ggA.x}" y1="${ggA.y}" x2="${ggB.x}" y2="${ggB.y}" stroke="#d2462b" stroke-width="6" stroke-linecap="round"/><circle cx="${alc.x}" cy="${alc.y}" r="7" fill="#f4efe4" stroke="#c9bfa9"/>
   <text class="lblw" x="16" y="420">PACIFIC</text><text class="lblw" x="16" y="440">OCEAN</text><text class="lblw" x="560" y="150">San Francisco Bay</text><text class="lbl" x="60" y="40">MARIN</text>
   <text class="lbl" x="${xy(37.7695,-122.505).x}" y="${xy(37.7695,-122.505).y+5}">GOLDEN GATE PARK</text><text class="lbl" x="${xy(37.797,-122.476).x}" y="${xy(37.797,-122.476).y}">PRESIDIO</text>
   <text class="lbl" x="${xy(37.757,-122.424).x}" y="${xy(37.757,-122.424).y+24}">MISSION</text><text class="lbl" x="${xy(37.79,-122.402).x}" y="${xy(37.79,-122.402).y+30}">DOWNTOWN</text><text class="lbl" x="${alc.x+10}" y="${alc.y-8}">Alcatraz</text>
   ${route}${pins}<g><rect x="${hq.x-11}" y="${hq.y-11}" width="22" height="22" rx="5" fill="#172c42"/><text x="${hq.x}" y="${hq.y+5}" text-anchor="middle" font-size="13">🏨</text></g>
   <g transform="translate(740,${MH-30})"><text x="0" y="0" font-size="12" fill="#5c8aa0">N ↑</text></g>`;
  if(mapSel)mapInfo(mapSel);
}
function mapInfo(id){const p=byId(id),h=hotel(),d=km(h,p),w=S.wish.includes(id);
  $('#map-info').innerHTML=`<h4>${p.emo} ${esc(p.name)}</h4><p class="small">${p.kind==='eat'?'🍽️ Restaurant':'📍 Place to visit'} · ${esc(p.area)}</p><p>${esc(p.quick)}</p>
   <p><b>From your hotel:</b> ≈ ${d.toFixed(1)} km · ${d<1.8?`🚶 about ${walkMin(d)} min on foot — within walking distance`:d<4?`🚶 about ${walkMin(d)} min on foot, or take Muni`:'🚋 too far to walk — take public transport or a taxi'}</p>
   <div class="actions"><button class="wishtoggle${w?' on':''}" data-wish="${p.id}">${w?'♥ In my wish list':'♡ Add to wish list'}</button><a class="secondary" href="${gmaps(p)}" target="_blank" rel="noopener">Google Maps ↗</a><button class="secondary" data-realmap="${p.id}">Real map</button></div>`}
$('#sfmap').addEventListener('click',e=>{const g=e.target.closest('[data-pin]');if(g){mapSel=g.dataset.pin;drawMap()}});
$('#sfmap').addEventListener('keydown',e=>{const g=e.target.closest('[data-pin]');if(g&&(e.key==='Enter'||e.key===' ')){e.preventDefault();mapSel=g.dataset.pin;drawMap()}});
document.addEventListener('click',e=>{const b=e.target.closest('[data-realmap]');if(!b)return;const p=byId(b.dataset.realmap),d=0.012;$('#osm').src=`https://www.openstreetmap.org/export/embed.html?bbox=${p.lng-d}%2C${p.lat-d*0.8}%2C${p.lng+d}%2C${p.lat+d*0.8}&layer=mapnik&marker=${p.lat}%2C${p.lng}`;$('.realmap').open=true;$('.realmap').scrollIntoView({behavior:'smooth',block:'center'})});
$('#map-filter').onchange=drawMap;$('#map-day').onchange=drawMap;

/* =========================================================
   09 · PLANNER
   ========================================================= */
const SLOTS=[['morning','☀️ Morning'],['afternoon','🌤️ Afternoon / lunch'],['evening','🌙 Evening / dinner']];
const ACT={ggbridge:'walk across the Golden Gate Bridge',cablecar:'ride a cable car',sausalito:'take the ferry to Sausalito',muirwoods:'go to Muir Woods',crissy:'walk along Crissy Field',landsend:'hike the Lands End Trail',lombard:'see Lombard Street',twinpeaks:'enjoy the view from Twin Peaks',mission:'explore the Mission murals and Dolores Park',alcatraz:'visit Alcatraz',pier39:'see the sea lions at PIER 39',calacademy:'visit the California Academy of Sciences',deyoung:'visit the de Young Museum',ferrybldg:'explore the Ferry Building Marketplace',teagarden:'visit the Japanese Tea Garden',palace:'see the Palace of Fine Arts',exploratorium:'visit the Exploratorium',japantown:'explore Japantown',haight:'explore Haight-Ashbury',wharf:'explore Fisherman’s Wharf and the Musée Mécanique',northbeach:'explore North Beach and climb up to Coit Tower',chinatown:'explore Chinatown',alamo:'see the Painted Ladies at Alamo Square',sfmoma:'visit SFMOMA'};
const act=p=>ACT[p.id]||(p.cat==='hood'?'explore '+p.name:'visit '+p.name);
function dayPlan(i){return S.plan[i]=S.plan[i]||{morning:[],afternoon:[],evening:[]}}
function dayItems(i){const d=S.plan[i];if(!d)return[];return SLOTS.flatMap(s=>(d[s[0]]||[]).map(id=>({p:byId(id),slot:s[0]})).filter(x=>x.p))}
function bestDay(p){const days=tripDays();let best=0,bs=1e9;days.forEach((d,i)=>{const w=W(d),x=wx(w.code),wet=isWet(w);let s=0;
  if(p.indoor==='out')s+=w.rain+(wet?40:0)+(p.view&&x.k==='fog'?50:0)+(p.view&&x.k==='cloud'?10:0)+(p.windy?w.wind*.6:0);else if(p.indoor==='mixed')s+=w.rain*.5;else s+=wet?-25:10;
  if(p.closed&&p.closed.includes(fromIso(d).getDay()))s+=1000;s+=dayItems(i).length*9;if(s<bs){bs=s;best=i}});return best}
function renderWish(){
  $('#wish-count').textContent='♥ Wish list · '+S.wish.length;
  const box=$('#wish-list');
  if(!S.wish.length){box.innerHTML='<p class="small">Your wish list is empty. Go to <a href="#eat">Where to eat</a> and <a href="#explore">Places to visit</a> and press ♡.</p>';return}
  const days=tripDays();
  box.innerHTML=S.wish.map(id=>{const p=byId(id);if(!p)return'';const planned=Object.keys(S.plan).some(k=>SLOTS.some(s=>(S.plan[k][s[0]]||[]).includes(id)));
    return `<div class="wrow" data-wrow="${id}"><span class="nm">${p.emo} ${esc(p.name)}${planned?' ✅':''}<small>${p.kind==='eat'?'🍽️':'📍'} ${esc(p.area)} · ${'⚡'.repeat(p.energy)} · ${inTxt[p.indoor]}</small></span>
     <select data-wday aria-label="Day">${days.map((d,i)=>{const w=W(d);return `<option value="${i}">D${i+1} · ${niceDate(d,true)} ${wx(w.code).ic} ${temp(w.hi)}</option>`}).join('')}</select>
     <select data-wslot aria-label="Time">${SLOTS.filter(s=>p.slots.includes(s[0])).map(s=>`<option value="${s[0]}">${s[1]}</option>`).join('')}</select>
     <button class="add" data-wadd title="Add to the calendar">➕</button><span><button data-wbest title="Suggest the best day">💡</button> <button data-wish="${id}" title="Remove from wish list">✕</button></span></div>`}).join('');
}
$('#wish-list').addEventListener('click',e=>{const row=e.target.closest('[data-wrow]');if(!row)return;const id=row.dataset.wrow,p=byId(id);
  if(e.target.closest('[data-wbest]')){const i=bestDay(p),d=tripDays()[i],w=W(d);row.querySelector('[data-wday]').value=i;const sl=row.querySelector('[data-wslot]');const free=[...sl.options].find(o=>!(dayPlan(i)[o.value]||[]).length);if(free)sl.value=free.value;
    toast(`💡 Best day for ${p.name}: Day ${i+1}, ${niceDate(d,true)} — ${wx(w.code).txt}, ☔ ${w.rain}%`);}
  if(e.target.closest('[data-wadd]')){const i=+row.querySelector('[data-wday]').value,slot=row.querySelector('[data-wslot]').value;dayPlan(i)[slot].push(id);save();calSel=i;refreshPlanner();toast(`✅ ${p.name} → Day ${i+1}, ${slot}`)}});
function evalDay(i){
  const d=tripDays()[i],w=W(d),x=wx(w.code),wet=isWet(w),wd=fromIso(d).getDay(),items=dayItems(i),warns=[],infos=[],pack=new Set();let energy=0,penalty=0;
  items.forEach(({p,slot})=>{energy+=p.energy;
    if(p.closed&&p.closed.includes(wd)){warns.push(`🚫 ${p.name} is closed on ${DAYS[wd]}s — choose another day.`);penalty+=8}
    if(!p.slots.includes(slot)){warns.push(`🕐 ${p.name} isn’t open in the ${slot} — move it to the ${p.slots.join(' or ')}.`);penalty+=6}
    if(p.indoor==='out'&&wet){warns.push(`☔ ${w.rain}% chance of rain and ${p.name} is outdoors. Move it to a drier day, or keep a Plan B.`);penalty+=10}
    else if(p.indoor==='mixed'&&w.rain>=75){warns.push(`🌂 ${p.name} is partly outdoors and it’s going to rain: take an umbrella.`);penalty+=3}
    if(p.view&&x.k==='fog'){warns.push(`🌫️ Fog may hide the view at ${p.name}. A clear day would be better.`);penalty+=4}
    if(p.windy&&w.wind>=30)infos.push(`💨 It will be windy (${w.wind} km/h) at ${p.name}: a windproof jacket is essential.`);
    if(p.book)infos.push(`📅 You need to book ${p.name} ahead.`);if(p.cash)infos.push(`💵 Bring cash: ${p.name} is cash only.`);
    if(p.id==='muirwoods')infos.push('📲 Download your Muir Woods reservation: there’s no phone signal.');
    if(p.id==='teagarden'&&[1,3,5].includes(wd)&&slot==='morning')infos.push('🎟️ Japanese Tea Garden: free entry from 9 to 10 a.m. today!');
    if(p.energy>=2)pack.add('👟 walking shoes');if(p.dress==='Smart casual')pack.add('👗 a smart casual outfit');if(p.cash)pack.add('💵 cash');if(p.windy||w.wind>=25)pack.add('🧥 a windproof jacket');});
  SLOTS.forEach(s=>{if((S.plan[i]&&S.plan[i][s[0]]||[]).length>2){warns.push(`⏳ Your ${s[0]} is too busy (more than 2 things).`);penalty+=4}});
  if(energy>=7){warns.push(`😮‍💨 This is a very tiring day (energy ${energy}). Choose something easier or keep a slot free.`);penalty+=5}
  const legs=[];if(items.length){const seq=[hotel(),...items.map(t=>t.p),hotel()];for(let k=0;k<seq.length-1;k++){const a=seq[k],b=seq[k+1];if(a===b)continue;const dk=km(a,b);legs.push({a,b,k:dk})}}
  legs.forEach(l=>{if(l.k>3.5)infos.push(`🚋 ${l.a.name} → ${l.b.name}: about ${l.k.toFixed(1)} km — too far to walk. Take Muni, a cable car or a taxi.`)});
  if(items.length&&!items.some(t=>t.p.kind==='eat'))infos.push('🍽️ No restaurant yet — add one from your wish list.');
  if(items.length){if(w.rain>=40&&items.some(t=>t.p.indoor!=='in'))pack.add('☂️ an umbrella');if(w.hi<=16||items.some(t=>t.slot==='evening'))pack.add('🧶 a warm layer');if(x.k==='sun'&&items.some(t=>t.p.indoor!=='in')){pack.add('🕶️ sunglasses');if(w.hi>=18)pack.add('🧴 sunscreen')}pack.add('🚰 a water bottle')}
  return{d,w,x,wet,items,warns,infos,pack:[...pack],energy,legs,penalty};
}
function tripScore(){let n=0,eat=0,pen=0,cost=0;const fix=[];tripDays().forEach((d,i)=>{const e=evalDay(i);n+=e.items.length;eat+=e.items.filter(t=>t.p.kind==='eat').length;cost+=e.items.reduce((s,t)=>s+(t.p.cost||0),0);pen+=e.penalty;e.warns.forEach(wn=>fix.push(`D${i+1}: ${wn}`))});
  return{n,eat,score:n?Math.max(0,100-pen):0,fix,cost,days:tripDays().filter((d,i)=>dayItems(i).length).length}}
let calSel=null,planLevel='a2';
function renderCalendar(){
  const days=tripDays();
  $('#calendar').innerHTML=days.map((d,i)=>{const e=evalDay(i);return `<div class="cday${calSel===i?' sel':''}" data-cday="${i}" tabindex="0"><div class="ch"><span>D${i+1} · ${niceDate(d,true)}</span><span>${e.x.ic}</span></div>
    <div class="cw">${temp(e.w.hi)}/${temp(e.w.lo)} · ☔${e.w.rain}% <span class="src ${e.w.src}">${e.w.src==='live'?'LIVE':'PRACTICE'}</span></div>
    ${e.items.map(t=>`<div class="citem ${t.p.kind}">${t.slot==='morning'?'☀️':t.slot==='afternoon'?'🌤️':'🌙'} ${t.p.emo} ${esc(t.p.name.length>22?t.p.name.slice(0,20)+'…':t.p.name)}</div>`).join('')||'<div class="small">+ free day</div>'}
    <div class="cflags">${e.warns.length?`<span title="Warnings">⚠️${e.warns.length}</span>`:e.items.length?'<span title="Looks good">✅</span>':''}${e.pack.some(p=>p.includes('umbrella'))?'<span>☂️</span>':''}${e.pack.some(p=>p.includes('smart'))?'<span>👗</span>':''}${e.energy>=7?'<span>😮‍💨</span>':''}</div></div>`}).join('');
  const t=tripScore();
  $('#tripscore').innerHTML=`<span class="label" style="color:#ffc2a3">PERFECT-TRIP METER</span><div class="big">${t.score}<small style="font-size:18px">/100</small></div><div class="meter"><i style="width:${t.score}%"></i></div>
   <p style="margin:4px 0">📍 ${t.n-t.eat} activities · 🍽️ ${t.eat} meals · 🗓️ ${t.days}/14 days planned<br>💲 Estimated spend ≈ $${t.cost} per person (approx.)</p>
   ${t.n?(t.fix.length?`<p style="margin:6px 0 0;font-weight:800">To fix (${t.fix.length}):</p><ul>${t.fix.slice(0,5).map(f=>`<li>${esc(f)}</li>`).join('')}${t.fix.length>5?`<li>… and ${t.fix.length-5} more</li>`:''}</ul>`:'<p>🎉 No problems found — great planning!</p>'):'<p>Add your first places from the wish list →</p>'}`;
}
function planText(i,level){
  const e=evalDay(i),its=e.items;if(!its.length)return 'This day is still free. Add something from your wish list!';
  const day=niceDate(e.d),wtxt=e.x.txt,first=its[0].p,h=hotel(),dk=km(h,first);
  const planB=(S.wish.map(byId).filter(p=>p&&p.kind==='see'&&p.indoor==='in'&&!its.some(t=>t.p.id===p.id))[0])||byId(e.wet?'calacademy':'sfmoma');
  const doIt=t=>t.p.kind==='eat'?(t.slot==='evening'?'have dinner at ':t.slot==='morning'?'have breakfast at ':'have lunch at ')+t.p.name:act(t.p);
  const slotTxt={morning:'In the morning',afternoon:'In the afternoon',evening:'In the evening'};
  const packTxt=e.pack.map(p=>p.replace(/^\S+\s/,'')).slice(0,3);
  if(level==='a2'){
    const L=[`On ${day}, it’s going to be ${wtxt}, with a high of ${temp(e.w.hi)}.`];
    its.forEach(t=>L.push(`${slotTxt[t.slot]}, I’m going to ${doIt(t)}.`));
    if(packTxt.length)L.push(`I’ll take ${packTxt.join(', ').replace(/, ([^,]*)$/,' and $1')}.`);
    L.push(`If it rains, I’ll ${act(planB)} instead.`);return L.join('\n')}
  const rain=e.w.rain>=50?`, and there’s a ${e.w.rain}% chance of rain`:e.w.rain>=25?`, and it might rain`:', and it probably won’t rain';
  const L=[`${day}: according to the forecast, it’s going to be ${wtxt}, with a high of ${temp(e.w.hi)}${rain}.`];
  L.push(`I’m planning to ${doIt(its[0])} first${dk<1.8?', which is within walking distance of my hotel':dk>3.5?', so I’ll take a taxi or Muni because it’s too far to walk':''}.`);
  for(let k=1;k<its.length;k++){const prev=its[k-1].p,cur=its[k],dd=km(prev,cur.p);L.push(`After I ${doIt(its[k-1]).replace(/^have (dinner|lunch|breakfast) at/,'eat at')}, I’ll ${doIt(cur)}${dd<1.5?' — it’s only a short walk away':dd>3.5?' — I’d rather not walk that far, so I’ll take public transport':''}.`)}
  if(its.some(t=>t.p.book))L.push(`I’ll book ${its.filter(t=>t.p.book).map(t=>t.p.name).join(' and ')} as soon as I can, because ${its.filter(t=>t.p.book).length>1?'they are':'it’s'} often full.`);
  if(packTxt.length)L.push(`Since ${e.w.wind>=25?'it will be windy':e.w.hi<=16?'it won’t be very warm':'I’ll be out all day'}, I’d better take ${packTxt.join(', ').replace(/, ([^,]*)$/,' and $1')}.`);
  L.push(`If the weather turns bad, I’ll ${act(planB)} instead${e.energy>=6?', and I’ll go back to the hotel early unless I still have enough energy':''}.`);
  return L.join('\n');
}
function renderDayDetail(){
  const box=$('#daydetail');if(calSel===null){box.innerHTML='<p class="small">👆 Click a day in the calendar to see the details, the warnings and your plan in English.</p>';return}
  const i=calSel,e=evalDay(i),txt=planText(i,planLevel);
  const tl=SLOTS.map(s=>{const ids=(S.plan[i]&&S.plan[i][s[0]])||[];return ids.map((id,k)=>{const p=byId(id);return p?`<div class="tl"><span class="slot">${s[1]}</span><span>${p.emo} <b>${esc(p.name)}</b> · ${esc(p.area)} · ${'⚡'.repeat(p.energy)}</span><button data-rm="${s[0]}|${k}" title="Remove">✕</button></div>`:''}).join('')}).join('');
  const legs=e.legs.map(l=>`<div class="leg">↓ ${esc(l.a.name)} → ${esc(l.b.name)}: ≈ ${l.k.toFixed(1)} km · ${l.k<1.8?`🚶 ${walkMin(l.k)} min walk`:l.k<3.5?`🚶 ${walkMin(l.k)} min or 🚋 Muni`:'🚋 Muni / 🚕 taxi'}</div>`).join('');
  box.innerHTML=`<h3 style="margin-top:0">${e.x.ic} Day ${i+1} · ${niceDate(e.d)} <span class="src ${e.w.src}">${e.w.src==='live'?'LIVE':'PRACTICE'}</span></h3>
   <p>${esc(fcSentence(e.d,false))} <button class="audio" data-say="${esc(spoken(fcSentence(e.d,false)))}">🔊</button></p>
   <div class="timeline">${tl||'<p class="small">Nothing planned yet. Use ➕ in your wish list.</p>'}</div>${legs?`<details><summary class="small"><b>🧭 Distances between your stops</b></summary>${legs}</details>`:''}
   <div class="warns">${e.warns.map(w=>`<div>${esc(w)}</div>`).join('')}${e.infos.map(w=>`<div class="okline">${esc(w)}</div>`).join('')}</div>
   ${e.pack.length?`<p><b>🎒 Take with you:</b></p><div class="pack">${e.pack.map(p=>`<span>${esc(p)}</span>`).join('')}</div>`:''}
   <p><b>⚡ Energy today:</b> ${e.energy} / 9 ${e.energy>=7?'— very tiring!':e.energy>=4?'— a full day':e.energy?'— relaxed':''}</p>
   <h4>🗣️ Your day in English</h4><div class="tabs small-tabs"><button class="tab${planLevel==='a2'?' active':''}" data-plevel="a2">A2 model</button><button class="tab${planLevel==='b1'?' active':''}" data-plevel="b1">B1 model</button></div>
   <div class="genplan">${esc(txt)}</div><div class="actions" style="margin-top:8px"><button class="secondary" data-say="${esc(spoken(txt))}">🔊 Listen</button><button class="secondary" id="dd-copy">📋 Copy</button></div>
   <label class="small" style="display:block;margin-top:10px"><b>✍️ Now write your own version (or say it to your trainer):</b><textarea id="dd-notes" rows="4" placeholder="On Tuesday, it’s going to be…">${esc(S.notes['d'+i]||'')}</textarea></label>`;
  $('#dd-copy').onclick=()=>copyText(txt);$('#dd-notes').oninput=ev=>{S.notes['d'+i]=ev.target.value;save()};
}
$('#calendar').addEventListener('click',e=>{const c=e.target.closest('[data-cday]');if(c){calSel=+c.dataset.cday;renderCalendar();renderDayDetail();$('#map-day').value=String(calSel);drawMap()}});
$('#calendar').addEventListener('keydown',e=>{const c=e.target.closest('[data-cday]');if(c&&e.key==='Enter'){calSel=+c.dataset.cday;renderCalendar();renderDayDetail()}});
$('#daydetail').addEventListener('click',e=>{const r=e.target.closest('[data-rm]');if(r){const [slot,k]=r.dataset.rm.split('|');S.plan[calSel][slot].splice(+k,1);save();refreshPlanner();return}
  const l=e.target.closest('[data-plevel]');if(l){planLevel=l.dataset.plevel;renderDayDetail()}});
function refreshPlanner(){renderWish();renderCalendar();renderDayDetail();drawMap();updateProgress()}
$('#plan-copy').onclick=()=>{const out=['MY 2 WEEKS IN SAN FRANCISCO · Hotel: '+hotel().name,''];tripDays().forEach((d,i)=>{const e=evalDay(i);out.push(`DAY ${i+1} · ${niceDate(d)} · ${e.x.ic} ${e.x.txt}, ${temp(e.w.hi)}/${temp(e.w.lo)}, rain ${e.w.rain}%`);e.items.forEach(t=>out.push(`  ${t.slot}: ${t.p.name} (${t.p.area})`));if(!e.items.length)out.push('  free day');out.push('')});copyText(out.join('\n'))};
$('#plan-print').onclick=()=>window.print();
$('#plan-clear').onclick=()=>{if(confirm('Empty the whole calendar? Your wish list stays.')){S.plan={};save();refreshPlanner()}};

/* =========================================================
   10 · ROLE-PLAY STUDIO
   ========================================================= */
const RP=[
 {id:'book',icon:'☎️',title:'Book a table by phone',where:'Scoma’s, Fisherman’s Wharf',you:['Greet the host and book a table for two on Friday at 7:30 p.m.','Spell your name.','Explain that you don’t eat meat.','Ask an indirect question about the dress code.'],trainer:['Answer the phone as the host.','Ask for the name and phone number.','Ask: “Any special requests?”'],twist:'7:30 is fully booked. Offer 9:15 p.m. or two seats at the bar at 7:30.',
  phrases:['I was wondering if you have a table for two.','Could you tell me whether there’s a dress code?','I don’t eat meat — is that a problem?','Would 9:15 work? — I’d rather have an earlier table.'],
  a2:[['Host','Scoma’s, good afternoon!'],['You','Hello. I’d like to book a table for two on Friday at 7:30, please.'],['Host','I’m sorry, 7:30 is full. We have 9:15, or two seats at the bar.'],['You','I’d prefer a table. 9:15 is OK.'],['Host','Perfect. Your name, please?'],['You','Valérie. V-A-L-É-R-I-E. I don’t eat meat. Is that OK?'],['Host','Of course! We have lots of fish.']],
  b1:[['Host','Good afternoon, Scoma’s.'],['You','Good afternoon. I was wondering if you might have a table for two this Friday at around 7:30.'],['Host','I’m afraid we’re fully booked at 7:30. I could offer you 9:15, or two seats at the bar at 7:30.'],['You','I’d rather have a proper table, so 9:15 would be fine. Could you tell me whether there’s a dress code?'],['Host','It’s smart casual.'],['You','Great. Just so you know, I don’t eat meat, but I love seafood.']]},
 {id:'order',icon:'🦪',title:'Order with no meat',where:'Hog Island Oyster Co., Ferry Building',you:['Order a drink and half a dozen oysters.','Ask what the catch of the day is.','Check that your main dish contains no meat.','Ask for one change (without… / instead of…).'],trainer:['Be a busy, friendly server.','Recommend the Manila clams.'],twist:'The clams come with chorizo, and the chowder is made with bacon.',
  phrases:['Could you tell me what the catch of the day is?','Does it contain any meat?','Could I have it without the chorizo?','I’d rather have the grilled oysters, then.'],
  a2:[['Server','Hi! What can I get you?'],['You','Half a dozen oysters, please. What is the catch of the day?'],['Server','Halibut. And I recommend the clams with chorizo.'],['You','I don’t eat meat. Can I have the clams without chorizo?'],['Server','Sure, no problem.']],
  b1:[['Server','Hi there! Have you decided?'],['You','Almost. Could you tell me what the catch of the day is?'],['Server','Grilled halibut — and the Manila clams are very popular. They come with chorizo.'],['You','They sound lovely, but I avoid eating meat. Would it be possible to have them without the chorizo?'],['Server','Absolutely.'],['You','And do you know if the chowder is made with bacon? If it is, I’d rather have the halibut.']]},
 {id:'complain',icon:'🥓',title:'There’s bacon in my soup!',where:'A seafood restaurant at the Wharf',you:['Call the server politely.','Explain the problem: there is bacon in your chowder and you don’t eat meat.','Ask for a solution (another dish).','Stay calm and polite, and thank the server.'],trainer:['Be surprised, then helpful.','Apologise.'],twist:'The server says: “It’s just a little bacon, you can take it out.” Insist politely.',
  phrases:['Excuse me, I think there’s a problem with my soup.','I’m sorry, but I don’t eat meat.','I’d rather have something else, if that’s possible.','Could you take it off the check, please?'],
  a2:[['You','Excuse me. There is bacon in my soup. I don’t eat meat.'],['Server','Oh, I’m sorry! It’s only a little bacon.'],['You','Sorry, but I can’t eat it. Can I have the fish, please?'],['Server','Of course. I’ll bring it right away.'],['You','Thank you very much.']],
  b1:[['You','Excuse me, I’m sorry to bother you, but I think there’s bacon in my chowder. I mentioned that I don’t eat meat.'],['Server','I’m so sorry! It’s just a little bacon, though — you could take it out?'],['You','I appreciate that, but I’d really rather not. Would it be possible to change it for the grilled fish instead?'],['Server','Of course, I’ll take care of it.'],['You','Thank you — and could you make sure it isn’t on the check?']]},
 {id:'concierge',icon:'🛎️',title:'Ask the concierge for a Plan B',where:'Your hotel lobby',you:['Say what you wanted to do today.','Explain the forecast (use going to / might).','Ask for a rainy-day idea and how to get there.','Ask an indirect question about opening hours or tickets.'],trainer:['Be the hotel concierge.','Suggest a museum.'],twist:'The Academy of Sciences is sold out this morning. Suggest the de Young or SFMOMA.',
  phrases:['I was going to walk across the bridge, but it’s going to rain.','What would you suggest if it rains?','Do you know what time it opens?','If it clears up, I’ll go out in the afternoon.'],
  a2:[['You','Good morning. I wanted to walk on the Golden Gate Bridge, but it’s going to rain.'],['Concierge','Yes, it’s a wet day. What about a museum?'],['You','Good idea. Which museum do you recommend?'],['Concierge','The Academy of Sciences is sold out this morning, but SFMOMA is close.'],['You','Great. How do I get there?']],
  b1:[['You','Good morning. I was planning to walk across the Golden Gate Bridge, but according to the forecast it’s going to rain all morning.'],['Concierge','I’m afraid so. Would you like an indoor idea?'],['You','Yes, please. What would you suggest if it doesn’t clear up?'],['Concierge','The Academy of Sciences is sold out this morning, but SFMOMA is a ten-minute walk.'],['You','Perfect. Could you tell me what time it opens? If it clears up later, I’ll go to the bridge in the afternoon.']]},
 {id:'alcatraz',icon:'🎟️',title:'Buy Alcatraz tickets',where:'A tour desk / ticket office',you:['Ask about tickets for a specific day.','Ask indirect questions: price, duration, what’s included.','React to the problem and choose an alternative.','Pay and confirm the time.'],trainer:['Be the ticket agent.','Give prices and times.'],twist:'Tuesday is sold out. Offer the Night Tour on Tuesday or a Day Tour on Thursday at 9:10 a.m.',
  phrases:['Could you tell me how much the Day Tour is?','Do you know how long the visit takes?','Is the audio tour included?','I’d rather go on Thursday, then.'],
  a2:[['You','Hello. Two tickets for Alcatraz on Tuesday, please.'],['Agent','Sorry, Tuesday is sold out. We have the Night Tour, or Thursday morning.'],['You','How much is the Day Tour?'],['Agent','About 48 dollars, with the audio tour.'],['You','OK. Thursday morning, please.']],
  b1:[['You','Good morning. I was wondering whether you have two tickets for the Alcatraz Day Tour on Tuesday.'],['Agent','I’m sorry, Tuesday is completely sold out. There’s a Night Tour that evening, or a Day Tour on Thursday at 9:10.'],['You','Could you tell me whether the audio tour is included and how long the visit takes?'],['Agent','Yes, it’s included. Most people stay about three hours.'],['You','Then I’d rather go on Thursday morning. I’ll take the 9:10 ferry.']]},
 {id:'change',icon:'🔁',title:'Change a reservation (bad weather)',where:'Phone call to Greens Restaurant',you:['Say you have a reservation (name, day, time).','Explain why you want to change: the forecast.','Ask to move it to another day or inside.','Confirm the new details.'],trainer:['Be the restaurant host.','Check the reservation book.'],twist:'Thursday is full. Offer Wednesday at 6 p.m., or Thursday but only at the bar.',
  phrases:['I have a reservation under Valérie for Thursday.','It’s going to be very windy, so…','Would it be possible to move it to…?','I’d rather keep the table, then.'],
  a2:[['You','Hello. I have a reservation for Tuesday at 7, name Valérie.'],['Host','Yes, I see it.'],['You','It’s going to rain on Tuesday. Can I change to Thursday?'],['Host','Thursday is full. Wednesday at 6 is possible.'],['You','OK, Wednesday at 6 is perfect. Thank you!']],
  b1:[['You','Hi, I have a reservation under Valérie for Tuesday at seven, on the patio.'],['Host','Yes, I have it here.'],['You','The forecast says it’s going to be very rainy on Tuesday, so I was wondering if it would be possible to move it to Thursday.'],['Host','Thursday is fully booked, I’m afraid. I could do Wednesday at six, or Thursday at the bar.'],['You','I’d rather have a table, so Wednesday at six would be great. Could you confirm it by email?']]},
 {id:'market',icon:'🧺',title:'Small talk at the farmers market',where:'Ferry Plaza Farmers Market',you:['Greet the vendor and comment on the weather.','Ask about a fruit or vegetable you don’t know.','Say where you are from and how long you are staying.','Ask for a recommendation for lunch (no meat!).'],trainer:['Be a chatty farmer.','Ask questions back.'],twist:'The vendor recommends a taco stand… with pork. Find a polite way to refuse.',
  phrases:['Lovely day, isn’t it?','What do you call this?','I’m here for two weeks.','Thanks, but I don’t eat meat. Is there a vegetarian option?'],
  a2:[['Vendor','Morning! Beautiful day, isn’t it?'],['You','Yes, it’s sunny! What is this fruit?'],['Vendor','It’s a persimmon. Try one! Where are you from?'],['You','I’m from France. I’m here for two weeks.'],['Vendor','Lovely! Try the pork tacos over there.'],['You','Thank you, but I don’t eat meat. Is there a vegetarian stand?']],
  b1:[['Vendor','Good morning! At last the fog has cleared, hasn’t it?'],['You','It has! I was afraid it was going to rain. Could you tell me what these orange fruits are?'],['Vendor','Persimmons — they’re in season. Are you visiting?'],['You','Yes, I’m from France and I’m staying for two weeks. I’d love a recommendation for lunch.'],['Vendor','The pork tacos at the end are amazing!'],['You','They sound great, but I avoid eating meat. Do you know if there’s anything vegetarian nearby?']]},
 {id:'directions',icon:'🧭',title:'Is it within walking distance?',where:'A street corner near Union Square',you:['Stop a local politely.','Ask how to get to Lombard Street.','Ask how far it is and how long it takes on foot.','Thank them and react to the advice.'],trainer:['Be a friendly local.','Give directions.'],twist:'The local says it’s very steep and recommends the Powell–Hyde cable car — but the line is long.',
  phrases:['Excuse me, could you tell me how to get to Lombard Street?','Is it within walking distance?','How long does it take on foot?','If the line is too long, I’ll walk.'],
  a2:[['You','Excuse me. How do I get to Lombard Street, please?'],['Local','You can walk, but it’s very steep! Take the cable car.'],['You','Is it far?'],['Local','About 25 minutes on foot.'],['You','OK. If the line is long, I’ll walk. Thank you!']],
  b1:[['You','Excuse me, sorry to bother you. Could you tell me how to get to Lombard Street?'],['Local','Sure! It’s within walking distance, but it’s really steep. The Powell–Hyde cable car stops right at the top.'],['You','Do you know how long the line usually is?'],['Local','It can be thirty minutes at Powell and Market.'],['You','In that case, I’ll walk unless I’m too tired. Thanks so much for your help!']]}
];
let rpSel=null,rpTwist=false,rpLevel='a2';
function renderRP(){
  $('#rp-tabs').innerHTML=RP.map(r=>`<button class="${r.id===rpSel?'active ':''}${S.rp[r.id]?'done':''}" data-rp="${r.id}">${r.icon} ${esc(r.title)}</button>`).join('');
  $('#rp-stat').textContent=`Scenes completed: ${Object.values(S.rp).filter(Boolean).length} / ${RP.length}`;
  const r=RP.find(x=>x.id===rpSel);if(!r){$('#rp-stage').innerHTML='<p class="small">👆 Choose a scene or spin the roulette.</p>';return}
  const dlg=rpLevel==='a2'?r.a2:r.b1;
  $('#rp-stage').innerHTML=`<h3 style="margin-top:0">${r.icon} ${esc(r.title)}</h3><p class="small">📍 ${esc(r.where)}</p>
   <div class="rp-grid"><div class="rp-card you"><b>🎯 YOUR MISSION</b><ul>${r.you.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>
   <div class="rp-card trainer"><b>🧑‍🏫 TRAINER</b><ul>${r.trainer.map(x=>`<li>${esc(x)}</li>`).join('')}</ul><button class="secondary" id="rp-twist">${rpTwist?'🙈 Hide the twist':'🎁 Reveal the twist (trainer only)'}</button>${rpTwist?`<div class="twist">🎁 ${esc(r.twist)}</div>`:''}</div></div>
   <p style="margin-bottom:4px"><b>🔑 Key phrases</b> (click to listen)</p><div class="phrases">${r.phrases.map(p=>`<button data-say="${esc(p)}">🔊 ${esc(p)}</button>`).join('')}</div>
   <details><summary><b>📜 Model dialogue</b> — read it after you try!</summary><div class="tabs small-tabs"><button class="tab${rpLevel==='a2'?' active':''}" data-rplevel="a2">A2</button><button class="tab${rpLevel==='b1'?' active':''}" data-rplevel="b1">B1</button></div>
   <div class="dialogue">${dlg.map(l=>`<div class="${l[0]==='You'?'me':''}"><b>${esc(l[0].toUpperCase())}</b><p>${esc(l[1])}</p><button class="audio" data-say="${esc(l[1])}">🔊</button></div>`).join('')}</div></details>
   <div class="actions" style="margin-top:10px"><button class="primary-btn" id="rp-done">${S.rp[r.id]?'✓ Scene completed':'✓ I played this scene'}</button></div>`;
  $('#rp-twist').onclick=()=>{rpTwist=!rpTwist;renderRP()};
  $('#rp-done').onclick=()=>{S.rp[r.id]=!S.rp[r.id];save();renderRP();updateProgress();if(S.rp[r.id])toast('🎭 Bravo! Scene completed.')};
  $$('#rp-stage [data-rplevel]').forEach(b=>b.onclick=()=>{rpLevel=b.dataset.rplevel;renderRP();$('#rp-stage details').open=true});
}
$('#rp-tabs').addEventListener('click',e=>{const b=e.target.closest('[data-rp]');if(b){rpSel=b.dataset.rp;rpTwist=false;renderRP()}});
$('#rp-spin').onclick=()=>{let n=0;const opts=RP.filter(r=>r.id!==rpSel);const t=setInterval(()=>{rpSel=pick(opts).id;renderRP();if(++n>8){clearInterval(t);rpTwist=false;renderRP();toast('🎡 Your scene: '+RP.find(r=>r.id===rpSel).title)}},120)};
/* recorder */
let mr=null,chunks=[];
$('#rec-start').onclick=async()=>{if(!navigator.mediaDevices||!window.MediaRecorder){$('#rec-status').textContent='Recording is not available in this browser.';return}
  try{const st=await navigator.mediaDevices.getUserMedia({audio:true});chunks=[];mr=new MediaRecorder(st);mr.ondataavailable=e=>chunks.push(e.data);
   mr.onstop=()=>{const blob=new Blob(chunks,{type:mr.mimeType||'audio/webm'}),url=URL.createObjectURL(blob);$('#rec-audio').src=url;$('#rec-audio').classList.remove('hidden');const a=$('#rec-download');a.href=url;a.classList.remove('hidden');st.getTracks().forEach(t=>t.stop());$('#rec-status').textContent='✓ Recording ready. Listen, then download it if you want.'};
   mr.start();$('#rec-start').disabled=true;$('#rec-stop').disabled=false;$('#rec-status').textContent='● Recording… speak now!'}catch(e){$('#rec-status').textContent='Microphone not allowed. Check your browser permissions.'}};
$('#rec-stop').onclick=()=>{if(mr&&mr.state==='recording')mr.stop();$('#rec-start').disabled=false;$('#rec-stop').disabled=true};

/* =========================================================
   11 · GOLD RUSH
   ========================================================= */
let gr={on:false,t:90,score:0,streak:0,q:null,timer:null};
const GRPOOL=EX.filter(e=>e.t==='c'||e.t==='f');
function grNext(){const q=pick(GRPOOL.filter(x=>x!==gr.q));gr.q=q;$('#gr-q').innerHTML=`<span class="small">${GRAMMAR[q.g].title}</span><br>${esc(q.q)}`;$('#gr-opts').removeAttribute('data-locked');$('#gr-opts').innerHTML=shuffle(q.o).map(o=>`<button>${esc(o)}</button>`).join('')}
function grDraw(){$('#gr-time').textContent='⏱ '+gr.t;$('#gr-score').textContent='🪙 '+gr.score;$('#gr-streak').textContent='🔥 '+gr.streak;$('#gr-best').textContent='🏆 Best: '+(S.games.grBest||0)}
$('#gr-start').onclick=()=>{clearInterval(gr.timer);gr={on:true,t:90,score:0,streak:0,q:null,timer:null};grDraw();grNext();$('#gr-start').textContent='↻ Restart';
  gr.timer=setInterval(()=>{gr.t--;grDraw();if(gr.t<=0){clearInterval(gr.timer);gr.on=false;const best=gr.score>(S.games.grBest||0);if(best)S.games.grBest=gr.score;save();grDraw();updateProgress();
    $('#gr-q').innerHTML=`⏱ Time’s up! You found <b>${gr.score}</b> gold coins.${best?' 🏆 New best score!':''}`;$('#gr-opts').innerHTML='';$('#gr-start').textContent='▶ Play again'}},1000)};
$('#gr-opts').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!gr.on||b.parentNode.dataset.locked)return;b.parentNode.dataset.locked='1';const ok=isRight(gr.q,b.textContent);
  if(ok){gr.streak++;gr.score+=10+(gr.streak>=3?5:0);b.classList.add('right')}else{gr.streak=0;b.classList.add('wrong');[...b.parentNode.children].forEach(x=>{if(isRight(gr.q,x.textContent))x.classList.add('right')})}
  grDraw();setTimeout(()=>{if(gr.on)grNext()},ok?450:1300)});

/* =========================================================
   12 · PROGRESS · SURVEY · TRAINER REPORT
   ========================================================= */
const gPct=g=>{const l=EX.filter(e=>e.g===g);return l.filter(e=>S.outcomes[e.id]).length/l.length};
const STAMPS=[
 ['📚','Vocabulary',()=>!!S.games.memory,'Finish the memory game'],
 ['🍽️','Food preferences',()=>gPct('g1')>=.7,'70% in Grammar 1'],
 ['🕵️','Menu detective',()=>(S.games.detective||0)>=70,'70+ points in Menu Detective'],
 ['☎️','Polite questions',()=>gPct('g2')>=.7,'70% in Grammar 2'],
 ['🌦️','Forecast reader',()=>Object.values(S.games.fcq||{}).filter(Boolean).length>=3||(S.games.listen||0)>=2,'Forecast Detective: 3 correct'],
 ['🔮','Future forms',()=>gPct('g3')>=.7,'70% in Grammar 3'],
 ['🧳','What to wear',()=>(S.games.pack||0)>=1&&gPct('g4')>=.7,'Win Pack Your Bag + 70% in Grammar 4'],
 ['♥','Wish list',()=>S.wish.filter(id=>byId(id)&&byId(id).kind==='eat').length>=2&&S.wish.filter(id=>byId(id)&&byId(id).kind==='see').length>=5,'2 restaurants + 5 places'],
 ['📏','Rules & advice',()=>gPct('g6')>=.7,'70% in Grammar modals'],
 ['🔀','Shall or will?',()=>gPct('g7')>=.7,'70% in Shall or will?'],
 ['☂️','Plan B',()=>gPct('g5')>=.7,'70% in Grammar 5'],
 ['🗓️','Trip planner',()=>{const t=tripScore();return t.n>=10&&t.score>=70},'10+ items & trip score 70+'],
 ['🎭','Role plays',()=>Object.values(S.rp).filter(Boolean).length>=3,'3 role plays completed'],
 ['🪙','Gold Rush',()=>(S.games.grBest||0)>=100,'100+ coins in Gold Rush']
];
const OBJECTIVES=['I can explain what I eat and don’t eat, using prefer, would rather and avoid.','I can understand restaurant descriptions, menus and prices.','I can ask polite indirect questions in a restaurant or on the phone.','I can book or change a reservation.','I can read and understand a 14-day weather forecast.','I can talk about the future with will, going to, might and the present continuous.','I can choose clothes for the weather using too and enough.','I can understand advice and rules (should, have to, don’t have to, mustn’t).','I can make a plan with a Plan B (if, unless, as soon as).','I know when to use will and when to use shall (Shall I…? / Shall we…?).','I can present my day in San Francisco to someone else.'];
let progT;function updateProgress(){clearTimeout(progT);progT=setTimeout(updateProgressNow,60)}
function updateProgressNow(){
  const got=STAMPS.filter(s=>{try{return s[2]()}catch(e){return false}});
  $('#passport').innerHTML=STAMPS.map(s=>{let ok=false;try{ok=s[2]()}catch(e){}return `<div class="stamp${ok?' got':''}" title="${esc(s[3])}"><span>${s[0]}</span>${esc(s[1])}<br><small>${ok?'✓ stamped':esc(s[3])}</small></div>`}).join('');
  $('#passport-mini').textContent=`🛂 ${got.length} / ${STAMPS.length} stamps`;
  const ok=Object.values(S.outcomes).filter(Boolean).length,att=Object.keys(S.outcomes).length;
  $('#score').textContent=`⭐ ${ok} correct · ${att} attempted · ${EX.length} grammar exercises · 🛂 ${got.length}/${STAMPS.length} stamps · ♥ ${S.wish.length} in your wish list`;
  report();
}
function renderObjectives(){$('#objectives').innerHTML=OBJECTIVES.map((o,i)=>`<label><input type="checkbox" data-obj="${i}"${S.obj[i]?' checked':''}> ${esc(o)}</label>`).join('');
  $$('[data-obj]').forEach(c=>c.onchange=()=>{S.obj[c.dataset.obj]=c.checked;save();report()})}
const FAVS=['Vocabulary cards','Grammar tools','Games','Restaurant guide','Weather forecast','Places & map','Trip planner','Role plays'];
function renderSurvey(){
  $('#stars').innerHTML=[1,2,3,4,5].map(n=>`<button class="${(S.survey.stars||0)>=n?'on':''}" data-star="${n}" aria-label="${n} stars">⭐</button>`).join('');
  $('#fav-chips').innerHTML=FAVS.map(f=>`<button class="${(S.survey.fav||[]).includes(f)?'on':''}" data-fav="${esc(f)}">${esc(f)}</button>`).join('');
  $('#survey-comment').value=S.survey.comment||'';
}
$('#stars').addEventListener('click',e=>{const b=e.target.closest('[data-star]');if(b){S.survey.stars=+b.dataset.star;save();renderSurvey();report();toast('Thank you for your feedback! 💬')}});
$('#fav-chips').addEventListener('click',e=>{const b=e.target.closest('[data-fav]');if(!b)return;const f=b.dataset.fav,a=S.survey.fav=S.survey.fav||[];a.includes(f)?a.splice(a.indexOf(f),1):a.push(f);save();renderSurvey();report()});
$('#survey-comment').oninput=e=>{S.survey.comment=e.target.value;save();report()};
const AD=['ad-date','ad-dur','ad-url','ad-notes','ad-status','ad-method','ad-obs','ad-next'];
function report(){
  const t=tripScore(),got=STAMPS.filter(s=>{try{return s[2]()}catch(e){return false}}).length;
  const heads=['Centre','Learner','Date','Duration (min)','Lesson','Content','Activities','Exercises correct','Exercises attempted','Stamps','Planner items','Trip score','Role plays','Objectives validated','Satisfaction (/5)','Favourite parts','Learner comment','Status','Evaluation method','Lesson URL','Notes URL','Trainer observations','Next steps'];
  const vals=['CFL Welcome','Valérie',$('#ad-date').value,$('#ad-dur').value,'California Calling · Lesson 03 · Taste, Weather & Your Perfect Trip','Seafood/vegetable vocabulary; dietary needs; verb patterns (prefer/would rather/avoid); indirect questions; future forms & probability; too/enough; first conditional & time clauses; shall vs will (UK/US usage); modals of advice/obligation; weather forecast; SF restaurants & sights; 2-week itinerary','Flip cards; memory game; menu detective; forecast detective (reading + listening); pack-your-bag; Gold Rush quiz; 67 auto-corrected exercises; 8 role plays; planner mission',
    Object.values(S.outcomes).filter(Boolean).length,Object.keys(S.outcomes).length,got+'/'+STAMPS.length,t.n,t.score,Object.values(S.rp).filter(Boolean).length+'/'+RP.length,Object.values(S.obj).filter(Boolean).length+'/'+OBJECTIVES.length,S.survey.stars||'',(S.survey.fav||[]).join(', '),(S.survey.comment||'').replace(/\s+/g,' '),
    $('#ad-status').value,$('#ad-method').value,$('#ad-url').value,$('#ad-notes').value,$('#ad-obs').value.replace(/\s+/g,' '),$('#ad-next').value.replace(/\s+/g,' ')];
  report.h=heads;report.v=vals;$('#ad-preview').textContent=heads.join('\t')+'\n'+vals.join('\t');
}
AD.forEach(id=>{const el=$('#'+id);if(S.admin[id]!=null)el.value=S.admin[id];el.addEventListener('input',()=>{S.admin[id]=el.value;save();report()});el.addEventListener('change',()=>{S.admin[id]=el.value;save();report()})});
if(!$('#ad-date').value)$('#ad-date').value=todayIso();
$('#ad-copy').onclick=()=>{report();copyText(report.v.join('\t'))};
$('#ad-csv').onclick=()=>{report();const q=x=>'"'+String(x).replace(/"/g,'""')+'"';const csv='﻿'+[report.h,report.v].map(r=>r.map(q).join(';')).join('\r\n');const url=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='Valerie_CFL_Lesson_03_Report.csv';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1500)};
$('#reset-ex').onclick=()=>{S.outcomes={};save();$$('.ex').forEach(x=>x._reset&&x._reset());exScore();toast('Exercises reset ↺')};
$('#reset-all').onclick=()=>{if(confirm('Reset everything (exercises, games, wish list, calendar, notes)?')){try{localStorage.removeItem(KEY)}catch(e){}location.reload()}};

/* =========================================================
   SETTINGS & START-UP
   ========================================================= */
function applySettings(){
  document.body.classList.toggle('no-fr',S.settings.fr===false);
  $('#trip-start').value=S.settings.start||tripDays()[0];$('#trip-hotel').value=hotel().id;$('#accent').value=S.settings.accent||'en-US';$('#units').value=S.settings.units||'C';
  $('#fr-toggle').checked=S.settings.fr!==false;$('#slow-toggle').checked=!!S.settings.slow;
}
function refreshAll(){renderForecast();fcQuestions();fillBookingDays();booking();fillMapDays();refreshPlanner()}
$('#trip-hotel').innerHTML=HOTELS.map(h=>`<option value="${h.id}">${esc(h.name)} · ${esc(h.area)}</option>`).join('');
$('#trip-start').onchange=e=>{if(!e.target.value)return;S.settings.start=e.target.value;save();refreshAll();toast('✈️ Trip dates updated: '+niceDate(tripDays()[0],true)+' → '+niceDate(tripDays()[13],true))};
$('#trip-hotel').onchange=e=>{S.settings.hotel=e.target.value;save();refreshAll()};
$('#accent').onchange=e=>{S.settings.accent=e.target.value;save();say('Welcome to San Francisco!')};
$('#units').onchange=e=>{S.settings.units=e.target.value;save();refreshAll()};
$('#fr-toggle').onchange=e=>{S.settings.fr=e.target.checked;save();applySettings()};
$('#slow-toggle').onchange=e=>{S.settings.slow=e.target.checked;save()};
/* highlight the current section in the sidebar */
if('IntersectionObserver' in window){const links=$$('#nav a');const io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting)links.forEach(a=>a.classList.toggle('current',a.getAttribute('href')==='#'+en.target.id))}),{rootMargin:'-40% 0px -55% 0px'});$$('main section[id]').forEach(s=>io.observe(s))}

applySettings();
renderVocab(S.settings.vcat||'fish');memoryNew();
renderGrammar();renderExercises();renderCards();initBooking();
renderObjectives();renderSurvey();renderRP();pkNew();
refreshAll();grDraw();
fetchLive(false);
})();
