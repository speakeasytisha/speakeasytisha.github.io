'use strict';
/* =========================================================
   California Calling · Valérie · Lesson 04
   How Was It? Opinions, Stories & Reviews
   ========================================================= */
(function(){
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const KEY='valerie_l04_reviews_v1', L3KEY='valerie_l03_trip_v2';
let S={};
try{S=JSON.parse(localStorage.getItem(KEY)||'{}')||{}}catch(e){S={}}
['outcomes','games','settings','rp','survey','obj','admin','exit','meals','cc','emails'].forEach(k=>S[k]=S[k]||{});
S.reviews=S.reviews||[];S.visited=S.visited||null;
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function pick(a){return a[Math.floor(Math.random()*a.length)]}
let toastT;function toast(msg){const t=$('#toast');t.textContent=msg;t.classList.add('show');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('show'),3200)}
function norm(s){return String(s).toLowerCase().replace(/[’‘`´]/g,"'").replace(/[“”]/g,'"').replace(/\s+/g,' ').replace(/[.!?,;:]+$/,'').replace(/\s+([?.!,])/g,'$1').trim()}
function copyText(s){if(navigator.clipboard&&window.isSecureContext){navigator.clipboard.writeText(s).then(()=>toast('Copied ✓')).catch(()=>fallbackCopy(s))}else fallbackCopy(s)}
function fallbackCopy(s){const a=document.createElement('textarea');a.value=s;document.body.append(a);a.select();try{document.execCommand('copy');toast('Copied ✓')}catch(e){toast('Copy not available')}a.remove()}
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const lc=s=>s.charAt(0).toLowerCase()+s.slice(1);
function todayIso(){const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}

/* ---------- speech ---------- */
let voices=[];
function loadVoices(){try{voices=speechSynthesis.getVoices()}catch(e){voices=[]}}
if('speechSynthesis' in window){loadVoices();speechSynthesis.onvoiceschanged=loadVoices}
function say(text){
  if(!('speechSynthesis' in window)){toast('Audio is not available in this browser.');return}
  speechSynthesis.cancel();
  const lang=S.settings.accent||'en-US';
  const u=new SpeechSynthesisUtterance(String(text).replace(/°C/g,' degrees').replace(/km\/h/g,'kilometres per hour'));u.lang=lang;
  const v=voices.find(v=>v.lang.replace('_','-')===lang)||voices.find(v=>/^en[-_]/i.test(v.lang)&&v.lang.replace('_','-').endsWith(lang.slice(3)))||voices.find(v=>/^en[-_]/i.test(v.lang));
  if(v)u.voice=v;
  u.rate=S.settings.slow?0.72:0.92;
  speechSynthesis.speak(u);
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-say]');if(b){e.preventDefault();e.stopPropagation();say(b.dataset.say)}},true);
document.addEventListener('click',e=>{const b=e.target.closest('.model-toggle');if(b){const el=document.getElementById(b.dataset.target);if(el){el.hidden=!el.hidden;b.textContent=el.hidden?b.textContent.replace('Hide','Show'):b.textContent.replace('Show','Hide')}}});
const lvl=()=>S.settings.level||'b1';
let progT;function updateProgress(){clearTimeout(progT);progT=setTimeout(updateProgressNow,60)}

/* ---------- hotels & places (from Lessons 2 & 3) ---------- */
const HOTELS=[
  {id:'nikko',name:'Hotel Nikko San Francisco',area:'Union Square'},
  {id:'beacon',name:'Beacon Grand',area:'Union Square'},
  {id:'fairmont',name:'Fairmont San Francisco',area:'Nob Hill'},
  {id:'parker',name:'Parker Guest House',area:'Castro / Mission Dolores'}
];
function hotel(){return HOTELS.find(h=>h.id===S.settings.hotel)||HOTELS[0]}
const PLACES=[
 // restaurants
 ['sotto','Sotto Mare','🍲','eat','North Beach'],['swan','Swan Oyster Depot','🦪','eat','Polk Street'],['tadich','Tadich Grill','🐟','eat','Financial District'],
 ['scomas','Scoma’s','🦀','eat','Fisherman’s Wharf'],['fogharbor','Fog Harbor Fish House','🌊','eat','PIER 39'],['hogisland','Hog Island Oyster Co.','🦪','eat','Ferry Building'],
 ['thanhlong','Thanh Long','🦀','eat','Outer Sunset'],['greens','Greens Restaurant','🥗','eat','Fort Mason'],['gracias','Gracias Madre','🌮','eat','Mission'],
 ['market','Ferry Plaza Farmers Market','🧺','eat','Ferry Building'],['boudin','Boudin Bakery at the Wharf','🍞','eat','Fisherman’s Wharf'],['anchor','Anchor Oyster Bar','🦐','eat','Castro'],
 // sights
 ['ggbridge','Golden Gate Bridge','🌉','see','Presidio'],['alcatraz','Alcatraz Island','🏝️','see','Pier 33'],['pier39','PIER 39 & the sea lions','🦭','see','Fisherman’s Wharf'],
 ['wharf','Fisherman’s Wharf & Musée Mécanique','🕹️','see','Fisherman’s Wharf'],['chinatown','Chinatown','🏮','see','Chinatown'],['northbeach','North Beach & Coit Tower','☕','see','North Beach'],
 ['lombard','Lombard Street','🌸','see','Russian Hill'],['cablecar','Powell–Hyde cable car','🚋','see','Union Square'],['ferrybldg','Ferry Building Marketplace','🕰️','see','Embarcadero'],
 ['teagarden','Japanese Tea Garden','⛩️','see','Golden Gate Park'],['calacademy','California Academy of Sciences','🐧','see','Golden Gate Park'],['deyoung','de Young Museum','🖼️','see','Golden Gate Park'],
 ['sfmoma','SFMOMA','🎨','see','SoMa'],['palace','Palace of Fine Arts','🏛️','see','Marina'],['crissy','Crissy Field','🚶','see','Presidio'],['landsend','Lands End Trail','🌊','see','Outer Richmond'],
 ['alamo','Alamo Square & the Painted Ladies','🏠','see','Alamo Square'],['mission','Mission murals & Dolores Park','🎨','see','Mission'],['twinpeaks','Twin Peaks','⛰️','see','Twin Peaks'],
 ['haight','Haight-Ashbury','🌼','see','Haight'],['japantown','Japantown','🗾','see','Japantown'],['exploratorium','Exploratorium','🔬','see','Embarcadero'],
 ['sausalito','Ferry to Sausalito','⛴️','see','Sausalito'],['muirwoods','Muir Woods','🌲','see','Marin County']
].map(p=>({id:p[0],name:p[1],emo:p[2],kind:p[3],area:p[4]}));
HOTELS.forEach(h=>PLACES.push({id:'hotel_'+h.id,name:h.name,emo:'🏨',kind:'hotel',area:h.area}));
const placeById=id=>PLACES.find(p=>p.id===id);
const DEFAULT_VISITED=['alcatraz','ggbridge','twinpeaks','muirwoods','calacademy','teagarden','sausalito','pier39','cablecar','mission','sotto','swan','scomas','greens','thanhlong','fogharbor','boudin'];
function visited(){return S.visited||DEFAULT_VISITED}

function renderVisited(){
  const v=visited();
  $('#visited').innerHTML=PLACES.filter(p=>p.kind!=='hotel').map(p=>`<button class="${v.includes(p.id)?'on':''}" data-vis="${p.id}">${p.emo} ${esc(p.name)}</button>`).join('');
}
$('#visited').addEventListener('click',e=>{const b=e.target.closest('[data-vis]');if(!b)return;const v=visited().slice(),id=b.dataset.vis,i=v.indexOf(id);i>=0?v.splice(i,1):v.push(id);S.visited=v;save();renderVisited();fillReviewPlaces()});
$('#import-l3').onclick=()=>{
  let L=null;try{L=JSON.parse(localStorage.getItem(L3KEY)||'null')}catch(e){}
  if(!L){$('#import-status').innerHTML='ℹ️ No Lesson 3 trip was found in this browser. No problem: choose the places you visited below.';return}
  if(L.settings&&L.settings.hotel){S.settings.hotel=L.settings.hotel}
  if(L.settings&&L.settings.accent){S.settings.accent=L.settings.accent}
  const w=(L.wish||[]).filter(id=>placeById(id));
  if(w.length)S.visited=Array.from(new Set(w));
  save();applySettings();renderVisited();fillReviewPlaces();coHotel();
  $('#import-status').innerHTML=`✅ Lesson 3 trip imported: <b>${esc(hotel().name)}</b> and <b>${w.length}</b> places from your wish list.`;toast('⤵ Your Lesson 3 trip is back!');
};

/* =========================================================
   01 · VOCABULARY · [English, French, definition, example, emoji]
   ========================================================= */
const VOCAB=[
 {id:'wow',title:'Wow! Positive',icon:'✨',words:[
  ['breathtaking','à couper le souffle','So beautiful that you stop and stare.','The view from Lands End was breathtaking.','🤩'],
  ['stunning','magnifique','Extremely beautiful or impressive.','The bridge looked stunning at sunset.','🌅'],
  ['charming','charmant','Pretty and pleasant, with character.','Sausalito is a charming little town.','🏡'],
  ['cosy (UK) / cozy (US)','douillet, chaleureux','Small, warm and comfortable.','We found a cozy café in North Beach.','☕'],
  ['lively','animé','Full of people, energy and noise (positive).','The Mission is lively on Saturday nights.','🎉'],
  ['peaceful','paisible','Calm and quiet.','Muir Woods was so peaceful in the morning.','🕊️'],
  ['impressive','impressionnant','It makes you admire it.','The cellhouse at Alcatraz is impressive.','🏛️'],
  ['unforgettable','inoubliable','You will remember it forever.','Riding the cable car was unforgettable.','💫'],
  ['spotless','impeccable (propre)','Perfectly clean.','Our room was spotless every day.','✨'],
  ['mouth-watering','alléchant','It looks or smells delicious.','The smell of garlic noodles was mouth-watering.','🤤'],
  ['worth it / worth the wait','ça vaut le coup / l’attente','Good enough to justify the time or money.','The line was long, but it was worth the wait.','👍'],
  ['a hidden gem','une pépite cachée','A great place that few tourists know.','Anchor Oyster Bar is a hidden gem.','💎'],
  ['a must-see','un incontournable','You absolutely have to see it.','Alcatraz is a must-see.','📍'],
  ['gorgeous','superbe','Very beautiful (informal, strong).','The Painted Ladies are gorgeous.','😍']]},
 {id:'meh',title:'Not great',icon:'😒',words:[
  ['overrated','surfait','Not as good as people say.','Honestly, I found Lombard Street a bit overrated.','🙄'],
  ['overpriced','trop cher','Too expensive for what you get.','The gift shop was totally overpriced.','💸'],
  ['crowded / packed','bondé','Full of people (packed = very full).','PIER 39 was packed on Saturday.','👥'],
  ['touristy','très touristique','Made for tourists, not very authentic.','The Wharf is fun but very touristy.','📸'],
  ['a tourist trap','un attrape-touristes','A place that takes tourists’ money for little value.','That souvenir shop is a tourist trap.','🪤'],
  ['disappointing','décevant','Not as good as you hoped.','The view was disappointing because of the fog.','😞'],
  ['run-down','délabré','Old and in bad condition.','The motel near the airport was run-down.','🏚️'],
  ['noisy','bruyant','Full of loud noise.','Our room was noisy because of the street.','🔊'],
  ['filthy','très sale','Extremely dirty.','The bathroom on the ferry was filthy.','🤢'],
  ['cramped','exigu','Too small, not enough space.','The seats on the shuttle were cramped.','📦'],
  ['rude','impoli','Not polite.','The cashier was a bit rude.','😠'],
  ['chaotic','chaotique','Disorganised and confusing.','Boarding the ferry was chaotic.','🌀'],
  ['a letdown','une déception','A disappointment (informal).','After all the photos, it was a bit of a letdown.','📉']]},
 {id:'weather',title:'Weather gone wrong',icon:'🌪️',words:[
  ['freezing','glacial','Extremely cold.','It was freezing on the ferry deck.','🥶'],
  ['chilly','frais, frisquet','Cold in an unpleasant way, but not extreme.','The evenings were chilly.','🧣'],
  ['soaked (to the skin)','trempé (jusqu’aux os)','Completely wet.','We got soaked at Lands End.','💦'],
  ['drizzle','bruine','Very light, fine rain.','There was a drizzle all afternoon.','🌦️'],
  ['pouring (rain)','pluie battante','Raining very hard.','It was pouring when we left the museum.','🌧️'],
  ['gusty / a gust of wind','venteux / une rafale','With sudden strong wind.','A gust of wind took my hat!','🌬️'],
  ['socked in (SF slang)','noyé dans le brouillard','Completely covered by fog.','Twin Peaks was socked in all day.','🌫️'],
  ['the fog rolled in','le brouillard est arrivé','The fog arrived and covered everything.','The fog rolled in at about four.','🌁'],
  ['it cleared up','ça s’est dégagé','The clouds or fog disappeared.','Luckily, it cleared up after lunch.','🌤️'],
  ['scorching','brûlant, caniculaire','Extremely hot.','It was scorching in the Mission in September.','🔥'],
  ['choppy (water)','agitée (mer)','Water with lots of small, rough waves.','The bay was choppy and I felt seasick.','🌊'],
  ['slippery','glissant','Easy to slip on.','The steps were slippery after the rain.','⚠️'],
  ['visibility','visibilité','How far you can see.','Visibility was zero on the bridge.','👁️']]},
 {id:'service',title:'Service & staff',icon:'🙋',words:[
  ['attentive','attentionné, aux petits soins','Watching and taking care of your needs.','Our server was very attentive.','👀'],
  ['helpful','serviable','Happy to help.','The concierge was incredibly helpful.','🤝'],
  ['welcoming','accueillant','Friendly to new people.','The staff were warm and welcoming.','🤗'],
  ['knowledgeable','qui connaît son sujet','Knowing a lot about something.','Our guide was very knowledgeable.','🎓'],
  ['efficient','efficace','Fast and well organised.','Check-in was quick and efficient.','⚡'],
  ['went out of their way','se sont mis en quatre','Did more than necessary to help.','The staff went out of their way to help us.','🌟'],
  ['unprofessional','pas professionnel','Not acceptable for someone at work.','The way he spoke to us was unprofessional.','🚫'],
  ['the front desk / reception','la réception','Where you check in at a hotel.','I asked at the front desk for a map.','🛎️'],
  ['the manager','le/la responsable','The person in charge.','Could I speak to the manager, please?','👔'],
  ['a refund','un remboursement','Money given back to you.','I asked for a refund for the cancelled cruise.','💳'],
  ['a voucher / a discount','un bon / une réduction','A paper or code that reduces the price.','They offered us a voucher for breakfast.','🎟️'],
  ['to apologise (UK) / apologize (US)','s’excuser','To say sorry.','The manager apologized immediately.','🙏'],
  ['to handle (a problem)','gérer (un problème)','To deal with something.','They handled the problem very well.','🛠️']]},
 {id:'food',title:'Food & value',icon:'🍽️',words:[
  ['fresh','frais','Recently caught, picked or made.','The oysters were incredibly fresh.','🦪'],
  ['tasty / flavourful','savoureux','Full of good taste.','The cioppino was really flavourful.','😋'],
  ['bland','fade','Without much taste.','The pasta was a bit bland.','😐'],
  ['overcooked / undercooked','trop cuit / pas assez cuit','Cooked too much / not enough.','My fish was slightly overcooked.','🍳'],
  ['greasy','gras, graisseux','Covered in too much oil.','The fries were greasy.','🍟'],
  ['generous portions','portions généreuses','Big servings of food.','Sotto Mare has generous portions.','🍝'],
  ['value for money','bon rapport qualité-prix','Good quality for the price.','The market is great value for money.','⚖️'],
  ['a rip-off','une arnaque (prix)','Much too expensive (informal).','Twelve dollars for water? What a rip-off!','🤑'],
  ['the check (US) / the bill (UK)','l’addition','The paper that says how much you pay.','Could we have the check, please?','🧾'],
  ['the tip','le pourboire','Extra money for the server.','We left a 20% tip.','💵'],
  ['worth every cent','vaut chaque centime','Expensive, but completely justified.','The crab was worth every cent.','💯'],
  ['to send something back','renvoyer (un plat)','To return a dish to the kitchen.','I had to send the soup back.','↩️']]},
 {id:'feel',title:'Feelings · -ed / -ing',icon:'🎭',words:[
  ['amazed / amazing','émerveillé / incroyable','-ed = how I feel · -ing = what causes it.','I was amazed. The sea lions were amazing.','😲'],
  ['disappointed / disappointing','déçu / décevant','I feel sad because it wasn’t good.','I was disappointed. The view was disappointing.','😞'],
  ['exhausted / exhausting','épuisé / épuisant','Extremely tired / extremely tiring.','The hike was exhausting. I was exhausted!','😮‍💨'],
  ['bored / boring','qui s’ennuie / ennuyeux','Not interested / not interesting.','The film was boring, so I was bored.','🥱'],
  ['impressed / impressive','impressionné / impressionnant','I admire it / it makes me admire it.','I was impressed by the redwoods.','🌲'],
  ['frustrated / frustrating','frustré / frustrant','Annoyed because you can’t do something.','The slow Wi-Fi was frustrating.','😤'],
  ['annoyed / annoying','agacé / agaçant','A little angry / making you a little angry.','The noise was annoying.','😒'],
  ['relieved','soulagé','Happy because a worry has gone.','I was relieved when the fog cleared.','😌'],
  ['thrilled','ravi, aux anges','Extremely happy and excited.','I was thrilled with our table by the window.','🥳'],
  ['surprised / surprising','surpris / surprenant','You didn’t expect it.','The price was surprising: so cheap!','😮'],
  ['moved / moving','ému / émouvant','Touched emotionally.','The stories of the prisoners were moving.','🥹']]},
 {id:'link',title:'Connectors',icon:'🔗',words:[
  ['but','mais','Contrast, in the middle of a sentence.','It was beautiful, but very cold.','↔️'],
  ['although / even though','bien que, même si','Contrast + subject + verb.','Although it was foggy, we loved it.','🔀'],
  ['however','cependant','Contrast at the start of a new sentence.','The food was great. However, it was noisy.','⤴️'],
  ['despite / in spite of','malgré','Contrast + noun or -ing.','Despite the rain, we had fun.','☔'],
  ['whereas / while','alors que','Compares two different things.','Muir Woods was quiet, whereas the Wharf was packed.','⚖️'],
  ['on top of that','en plus de ça','Adds another point (often negative).','The room was tiny. On top of that, it was noisy!','➕'],
  ['what’s more','de plus','Adds a point (formal-ish).','It’s free. What’s more, the view is superb.','➕'],
  ['so / as a result','donc / par conséquent','Gives the result.','It was too windy, so we turned back.','➡️'],
  ['because / because of','parce que / à cause de','Gives the reason (+ clause / + noun).','We left because of the fog.','❓'],
  ['in the end','finalement','After a long time or many events.','In the end, the sun came out.','🏁'],
  ['overall','dans l’ensemble','Your general conclusion.','Overall, it was a wonderful day.','🌐'],
  ['to be honest','pour être honnête','Introduces a sincere (often negative) opinion.','To be honest, it was a bit overrated.','🫣']]},
 {id:'review',title:'Review language',icon:'⭐',words:[
  ['I’d highly recommend…','je recommande vivement…','A strong recommendation.','I’d highly recommend the audio tour.','👍'],
  ['don’t miss…','ne manquez pas…','You must not forget to do it.','Don’t miss the view from Hyde Street.','👀'],
  ['skip it / give it a miss','passez votre chemin','Don’t go; it’s not worth it.','If it’s foggy, give Twin Peaks a miss.','⏭️'],
  ['I wouldn’t go back','je n’y retournerais pas','A clear negative conclusion.','The food was cold. I wouldn’t go back.','🚪'],
  ['the highlight','le temps fort','The best part.','The highlight was the penguins.','🌟'],
  ['pros and cons','les avantages et inconvénients','Good points and bad points.','Here are the pros and cons.','⚖️'],
  ['tip: go early','conseil : allez-y tôt','Practical advice for other visitors.','Tip: go early to avoid the crowds.','💡'],
  ['a rating','une note','The number of stars you give.','I gave it a four-star rating.','⭐'],
  ['to post a review','publier un avis','To put your opinion online.','I posted a review on the map app.','📲'],
  ['a verified stay / diner','séjour / client vérifié','The site confirms you were really there.','Only verified guests can review hotels on some sites.','✅'],
  ['I can’t fault it','rien à redire','It was perfect (British, very positive).','The service was excellent. I can’t fault it.','💯'],
  ['it didn’t live up to the hype','ça n’était pas à la hauteur','Not as good as everyone said.','The famous burger didn’t live up to the hype.','📣']]}
];
const ALLWORDS=[];VOCAB.forEach(c=>c.words.forEach(w=>ALLWORDS.push(w)));
function renderVocab(catId){
  $('#vocab-tabs').innerHTML=VOCAB.map(c=>`<button class="tab${c.id===catId?' active':''}" data-vcat="${c.id}">${c.icon} ${esc(c.title)} <small>(${c.words.length})</small></button>`).join('');
  const cat=VOCAB.find(c=>c.id===catId)||VOCAB[0];
  $('#vocab-grid').innerHTML=cat.words.map((w,i)=>`<div class="vcard" data-i="${i}" tabindex="0" role="button" aria-label="${esc(w[0])}"><div class="vinner">
    <div class="vface vfront"><span class="emo">${w[4]}</span><b>${esc(w[0])}</b><small>click to turn over</small></div>
    <div class="vface vback"><b>${esc(w[0])}</b><span class="fr">🇫🇷 ${esc(w[1])}</span><span class="def">${esc(w[2])}</span><span class="vex">“${esc(w[3])}”</span><button class="audio" data-say="${esc(w[3])}">🔊 Example</button></div>
  </div></div>`).join('');
}
$('#vocab-tabs').addEventListener('click',e=>{const b=e.target.closest('[data-vcat]');if(b){S.settings.vcat=b.dataset.vcat;save();renderVocab(b.dataset.vcat)}});
$('#vocab-grid').addEventListener('click',e=>{if(e.target.closest('[data-say]'))return;const c=e.target.closest('.vcard');if(c){c.classList.toggle('flipped');if(c.classList.contains('flipped')){const w=(VOCAB.find(v=>v.id===(S.settings.vcat||'wow'))||VOCAB[0]).words[+c.dataset.i];say(w[0].split(' (')[0].split(' / ')[0])}}});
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
  c.shown=true;mem.open.push(c);if(c.lang==='EN')say(c.t.split(' (')[0].split(' / ')[0]);drawMemory();
  if(mem.open.length===2){mem.moves++;const [x,y]=mem.open;
    if(x.p===y.p){x.done=y.done=true;mem.pairs++;mem.open=[];drawMemory();
      if(mem.pairs===8){S.games.memory=true;if(!S.games.memBest||mem.moves<S.games.memBest)S.games.memBest=mem.moves;save();drawMemory();toast(`🎉 Well done! All pairs in ${mem.moves} moves.`);updateProgress()}}
    else{mem.lock=true;setTimeout(()=>{x.shown=y.shown=false;mem.open=[];mem.lock=false;drawMemory()},950)}}
});
$('#memory-cat').innerHTML='<option value="all">🎲 All categories</option>'+VOCAB.map(c=>`<option value="${c.id}">${c.icon} ${esc(c.title)}</option>`).join('');
$('#memory-cat').value='wow';
$('#memory-cat').onchange=memoryNew;$('#memory-new').onclick=memoryNew;

/* =========================================================
   GRAMMAR TOOLS
   ========================================================= */
const GRAMMAR={
 g1:{title:'Adjectives · position, -ed / -ing, strong adjectives, order',level:'B1 → B2',
  why:'An opinion is only as good as its adjectives. “Nice” and “good” say nothing. Precise, strong adjectives make people see the place.',
  whyFr:'L’adjectif est invariable (pas de -s) et se place AVANT le nom, ou après be / look / seem / feel / taste. -ED = ce que je ressens ; -ING = ce qui provoque le sentiment.',
  cards:[
   ['POSITION','a <b>stunning</b> view · <b>charming</b> houses (no -s!)<br>The view <b>was</b> stunning. It <b>looked</b> amazing.<br>The chowder <b>tasted</b> delicious. The room <b>felt</b> cramped.'],
   ['-ED or -ING?','<b>-ED</b> = how I feel: I was <b>bored</b>, <b>amazed</b>, <b>exhausted</b>.<br><b>-ING</b> = what made me feel it: the tour was <b>boring</b>, the hike was <b>exhausting</b>.<br>⚠️ “I was boring” = I was a boring person!'],
   ['STRONG (EXTREME) ADJECTIVES','<b>very</b> + normal: very cold, very good, very big<br><b>absolutely</b> + strong: absolutely freezing, absolutely delicious, absolutely huge<br><b>really</b> works with both!'],
   ['ORDER OF SEVERAL ADJECTIVES','opinion → size → age → shape → colour → origin → material + NOUN<br>a <b>charming little Victorian</b> house<br>a <b>lovely old wooden</b> pier<br>a <b>delicious</b> <b>fresh</b> <b>local</b> oyster']],
  table:[['Normal','Strong','Use with'],['good','excellent · superb · outstanding','absolutely / really'],['bad','awful · dreadful · terrible','absolutely / really'],['cold / hot','freezing / boiling · scorching','absolutely / really'],['beautiful','stunning · gorgeous · breathtaking','absolutely / really'],['tired','exhausted','absolutely / completely'],['big / small','huge · enormous / tiny','absolutely / really'],['interesting','fascinating','absolutely / really'],['crowded / dirty','packed / filthy','absolutely / completely']],
  watch:'✗ <s>very delicious</s> → ✓ absolutely delicious / really delicious · ✗ <s>beautifuls views</s> → ✓ beautiful views · ✗ I was <s>interesting</s> by the guide → ✓ I was interested in… / The guide was interesting.',
  upgrade:'“It was nice. The view was good.” → “It was an absolutely breathtaking walk, and I was genuinely amazed by the view of the bridge.”'},
 g2:{title:'Comparatives & superlatives · the quick reminder',level:'B1',
  why:'Travellers compare all the time: this chowder or that one, the Wharf or Sausalito, today or yesterday. Comparisons make your opinion precise.',
  whyFr:'Adjectif court : -er / the -est (cold → colder → the coldest). Adjectif long : more / the most. On ne mélange jamais : ✗ more colder. « Que » = THAN.',
  cards:[
   ['SHORT ADJECTIVES (1 syllable, or 2 ending in -y)','cold → colder → <b>the coldest</b><br>big → bigger → <b>the biggest</b> (double the consonant)<br>foggy → foggier → <b>the foggiest</b> (y → i)<br>nice → nicer → <b>the nicest</b>'],
   ['LONG ADJECTIVES (2+ syllables)','crowded → <b>more</b> crowded → <b>the most</b> crowded<br>expensive → <b>more</b> expensive → <b>the most</b> expensive<br>Less: <b>less</b> touristy · <b>the least</b> expensive'],
   ['IRREGULAR','good → <b>better</b> → <b>the best</b><br>bad → <b>worse</b> → <b>the worst</b><br>far → <b>further / farther</b> → <b>the furthest</b><br>much / many → <b>more</b> → <b>the most</b>'],
   ['SOUND NATURAL','<b>much / far / a lot</b> better (big difference)<br><b>a bit / slightly</b> cheaper (small difference)<br><b>not as</b> busy <b>as</b> PIER 39 · <b>as</b> good <b>as</b> I expected<br><b>The</b> higher we climbed, <b>the</b> colder it got.<br><b>the best</b> chowder <b>I’ve ever</b> had']],
  table:[['Structure','Example from the trip'],['A is + -er / more … than B','Sausalito was quieter than the Wharf.'],['A isn’t as … as B','Boudin wasn’t as expensive as Scoma’s.'],['the + -est / most … (in / of)','It was the foggiest day of the trip.'],['much / far + comparative','Muir Woods was far more peaceful than I expected.'],['the + superlative + I’ve ever + past participle','It’s the best crab I’ve ever eaten.']],
  watch:'✗ <s>more colder</s> / <s>more better</s> → ✓ colder / better · ✗ cheaper <s>that</s> → ✓ cheaper <b>than</b> · ✗ <s>very</s> better → ✓ <b>much</b> better · ✗ the <s>most good</s> → ✓ the best',
  upgrade:'“Alcatraz good. Wharf less good.” → “Alcatraz was far more interesting than the Wharf, and it was easily the best visit of the week.”'},
 g3:{title:'Telling the story · past simple & past continuous',level:'B1 → B2',
  why:'“How was it?” is a question about the past. The past simple gives the events, one after the other. The past continuous sets the scene and shows an action that was in progress when something happened.',
  whyFr:'Prétérit = actions terminées, en séquence (nous avons pris, nous avons vu). Past continuous (was/were + -ing) = l’arrière-plan, l’action en cours quand une autre l’interrompt (= imparfait souvent).',
  cards:[
   ['PAST SIMPLE · the events','We <b>took</b> the 9:10 ferry, <b>listened</b> to the audio tour and <b>had</b> lunch on the pier.<br>Regular: visit<b>ed</b>, walk<b>ed</b>, enjoy<b>ed</b> · Irregular: go → <b>went</b>, see → <b>saw</b>, eat → <b>ate</b>'],
   ['QUESTIONS & NEGATIVES','<b>Did</b> you <b>enjoy</b> it? (base verb!)<br>We <b>didn’t see</b> the bridge.<br>BUT with be: How <b>was</b> it? The guides <b>were</b> great. It <b>wasn’t</b> crowded.'],
   ['PAST CONTINUOUS · the background','It <b>was raining</b> and the wind <b>was blowing</b>.<br>Lots of people <b>were waiting</b> for the cable car.<br>= was / were + verb-ing'],
   ['INTERRUPTED ACTION: when / while','We <b>were walking</b> across the bridge <b>when</b> the fog <b>rolled</b> in.<br><b>While</b> we <b>were having</b> lunch, a seagull <b>stole</b> my bread!<br>long action (continuous) + short action (simple)']],
  table:[['Irregular verbs you need for travel stories','',''],['go → went','see → saw','take → took'],['eat → ate','buy → bought','feel → felt'],['leave → left','catch → caught','ride → rode'],['wear → wore','forget → forgot','freeze → froze'],['blow → blew','get → got','have → had'],['find → found','spend → spent','think → thought']],
  watch:'✗ Did you <s>went</s>? → ✓ Did you go? · ✗ It <s>was rain</s> → ✓ It was raining / It rained · ✗ The staff <s>was</s> great (UK: were; US: both OK) · Pronunciation: walk<b>ed</b> /t/, enjoy<b>ed</b> /d/, wait<b>ed</b> /ɪd/.',
  upgrade:'“Bridge. Wind. Fog.” → “We were halfway across the bridge when the fog rolled in, and suddenly we couldn’t see a thing.”'},
 g4:{title:'Experiences · present perfect vs past simple',level:'B1 → B2',
  why:'In reviews and conversations, you mix your life experience (present perfect: “I’ve been to many aquariums”) with the specific visit (past simple: “I went on Tuesday”).',
  whyFr:'Present perfect (have + participe passé) = expérience, sans date précise, ou lien avec maintenant. Dès qu’il y a un moment terminé (yesterday, last week, on Tuesday, in 2019, ago) → prétérit.',
  cards:[
   ['EXPERIENCE (no time)','<b>Have</b> you ever <b>been</b> to Alcatraz?<br>I<b>’ve</b> never <b>seen</b> such tall trees.<br>We<b>’ve tried</b> three different chowders so far.'],
   ['FINISHED TIME → PAST SIMPLE','Yes, I <b>went</b> there <b>on Tuesday</b>.<br>We <b>saw</b> the sea lions <b>two days ago</b>.<br>Q: Have you been? A: Yes, I <b>went</b> last week. (the details switch to past simple)'],
   ['JUST · ALREADY · YET · SINCE / FOR','I’ve <b>just</b> come back from Sausalito.<br>We’ve <b>already</b> booked Alcatraz.<br>Have you seen the murals <b>yet</b>? — Not <b>yet</b>!<br>We’ve been here <b>for</b> five days / <b>since</b> Sunday.'],
   ['SUPERLATIVE + EVER · BEEN / GONE · CONTINUOUS','It’s <b>the most beautiful</b> garden I’ve <b>ever</b> visited.<br>She’s <b>been</b> to Sausalito (she’s back). She’s <b>gone</b> to Sausalito (she’s there now).<br>B2: I’ve <b>been walking</b> all day: my feet hurt!']],
  table:[['Present perfect ✓','Past simple ✓'],['ever · never · before','yesterday · last week / month'],['just · already · yet','on Tuesday · at 9 a.m. · in 2019'],['so far · this week (not finished)','two days ago · when I was a child'],['for · since (until now)','the day before yesterday · then']],
  watch:'✗ I <s>have visited</s> Alcatraz yesterday → ✓ I visited Alcatraz yesterday · ✗ I <s>am here since</s> Sunday → ✓ I’ve been here since Sunday · 🇺🇸 In spoken American English, “Did you eat yet?” is common, but in reviews and exams use the present perfect: “Have you eaten yet?”',
  upgrade:'“I see many museums. This museum best.” → “I’ve visited a lot of science museums, but I’ve never seen anything like the rainforest dome. We spent four hours there on Wednesday!”'},
 g5:{title:'Adverbs · manner, intensity & comment',level:'B1 → B2',
  why:'Adverbs answer “how?” and “how much?”. They let you describe the service (they served us quickly), control the strength of your opinion (fairly good / incredibly good) and react (unfortunately, luckily).',
  whyFr:'Adverbe de manière = adjectif + -ly (quick → quickly). Irréguliers : good → well, fast → fast, hard → hard (hardly = à peine !). Un adjectif en -ly (friendly) n’a pas d’adverbe : in a friendly way.',
  cards:[
   ['MANNER · how?','quick → <b>quickly</b> · clear → <b>clearly</b> · warm → <b>warmly</b><br>happy → <b>happily</b> · terrible → <b>terribly</b> · basic → <b>basically</b><br>The guide explained the history <b>clearly</b>.'],
   ['IRREGULAR & TRAPS','good → <b>well</b> (She speaks English <b>well</b>.)<br>fast → <b>fast</b> · hard → <b>hard</b> · late → <b>late</b><br>⚠️ <b>hardly</b> = almost not · <b>lately</b> = recently<br>friendly, lovely, lively, costly → <b>in a friendly way</b>'],
   ['INTENSITY · how much?','softer → stronger:<br><b>slightly · a bit · fairly · quite · rather · really · extremely · incredibly</b><br><b>absolutely / totally / completely</b> + strong adjective<br><b>far too</b> salty · <b>not … at all</b>'],
   ['COMMENT · your reaction','<b>Unfortunately</b>, it was closed. <b>Luckily</b>, the fog cleared.<br><b>Surprisingly</b>, it wasn’t crowded. <b>Honestly</b>, it was overrated.<br><b>Apparently</b>, it’s busier in summer.']],
  table:[['Type','Position','Example'],['manner','after the verb (+ object)','They served us quickly.'],['intensity','before the adjective','It was incredibly windy.'],['comment','at the start + comma','Luckily, we had our jackets.'],['frequency','before the main verb / after be','We often took the bus. It was always crowded.']],
  watch:'✗ The guide spoke very <s>good</s> → ✓ very well · ✗ He smiled <s>friendly</s> → ✓ He smiled in a friendly way · ✗ They worked <s>hardly</s> → ✓ They worked hard · ✗ <s>very hilarious</s> → ✓ absolutely hilarious',
  upgrade:'“The waiter was quick and nice.” → “Our waiter was incredibly attentive: he took our order quickly, explained every dish patiently and, luckily, knew exactly which dishes had no meat.”'},
 g6:{title:'Connectors for balanced opinions',level:'B1 → B2',
  why:'Real opinions are mixed. A balanced review sounds fair and intelligent, and people trust it more. The secret is the right connector with the right grammar after it.',
  whyFr:'Although / even though + sujet + verbe. Despite / in spite of + nom ou -ing. However en début de phrase, suivi d’une virgule. Jamais « although… but » dans la même phrase.',
  cards:[
   ['CONTRAST · in one sentence','It was beautiful, <b>but</b> very cold.<br><b>Although</b> it was foggy, we loved it.<br><b>Even though</b> the line was long, it was worth it. (stronger)'],
   ['CONTRAST · new sentence or + noun','The oysters were superb. <b>However</b>, the service was slow.<br><b>Despite</b> the rain, we had a great day.<br><b>In spite of</b> waiting for an hour, we enjoyed it.'],
   ['COMPARING TWO THINGS','Muir Woods was peaceful, <b>whereas</b> the Wharf was chaotic.<br>The museum was great. The café, <b>on the other hand</b>, was overpriced.'],
   ['ADDING · RESULT · CONCLUSION','<b>On top of that</b>, it started to rain! (adds a problem)<br><b>What’s more</b>, entry is free.<br>It was too windy, <b>so</b> we turned back. <b>As a result</b>, …<br><b>Overall</b>, <b>In the end</b>, <b>All in all</b>, …']],
  table:[['Connector','+ what?','Example'],['but / so','clause (in the middle)','It was nice, but crowded.'],['although / even though / whereas','subject + verb','Although it rained, …'],['however / on top of that / overall','new sentence + comma','However, it was cold.'],['despite / in spite of / because of','noun or -ing','Despite the fog, … · because of the wind'],['because','subject + verb','because it was windy']],
  watch:'✗ <s>Although</s> it was expensive, <s>but</s> it was worth it → ✓ Although it was expensive, it was worth it. · ✗ Despite <s>it was raining</s> → ✓ Despite the rain / Although it was raining · ✗ It was cold, <s>however</s> we went → ✓ It was cold. However, we went.',
  upgrade:'“It was nice but it was cold and crowded.” → “Although it was freezing on the deck, the ferry ride was unforgettable. On top of that, we saw dolphins! Overall, I’d highly recommend it — just bring a warm jacket.”'},
 g7:{title:'Bad timing · past perfect, should have, I wish, third conditional',level:'B2',
  why:'When things go wrong, you need to show what happened BEFORE something else (past perfect) and talk about regrets and imaginary pasts. This is advanced English that sounds very natural.',
  whyFr:'Past perfect (had + participe) = plus-que-parfait. Should have + participe = « j’aurais dû ». I wish I had + participe = « si seulement j’avais ». If + had + participe, would have + participe = conditionnel passé (3e conditionnel).',
  cards:[
   ['PAST PERFECT · before another past event','<b>By the time</b> we got to the top, the fog <b>had covered</b> the city.<br>When we arrived, the last ferry <b>had</b> already <b>left</b>.<br>B2: We <b>had been waiting</b> for an hour when the bus finally came.'],
   ['SHOULD HAVE / SHOULDN’T HAVE','I <b>should have checked</b> the forecast. (= I didn’t: mistake!)<br>We <b>shouldn’t have gone</b> on such a windy day.<br>We <b>could have taken</b> a taxi. (= it was possible)'],
   ['I WISH + PAST PERFECT','I <b>wish I had brought</b> my gloves!<br>I <b>wish we hadn’t booked</b> the evening tour.<br>(= I regret it now)'],
   ['THIRD CONDITIONAL · an imaginary past','<b>If</b> we <b>had gone</b> in the morning, we <b>would have seen</b> the bridge.<br>We <b>wouldn’t have got</b> soaked <b>if</b> we <b>had taken</b> an umbrella.<br>If + had + participle, would have + participle']],
  table:[['Meaning','Structure','Example'],['earlier past','had + past participle','The tickets had sold out.'],['regret / criticism','should(n’t) have + past participle','We should have booked.'],['wish about the past','I wish + had + past participle','I wish I’d worn trainers.'],['imaginary past','If + had + pp, would have + pp','If it hadn’t rained, we’d have had a picnic.']],
  watch:'✗ If I <s>would have known</s> → ✓ If I had known · ✗ I should <s>have went</s> → ✓ I should have gone · ✗ I wish I <s>took</s> my jacket yesterday → ✓ I wish I had taken my jacket · In speech: should’ve /ʃʊdəv/, would’ve, I’d (= I had / I would).',
  upgrade:'“Wrong day. Bad.” → “We’d chosen the windiest day of the month! If we’d checked the forecast, we would have gone to the museum instead — I really wish we had.”'},
 g8:{title:'Firm but polite · formal & diplomatic English',level:'B2',
  why:'An angry message gets an angry (or no) answer. A formal, factual, polite email gets a refund. The secret: facts, dates, softeners and indirect requests.',
  whyFr:'À l’écrit formel : pas de contractions (I am, I would), des faits et des dates, des adoucisseurs (unfortunately, I was disappointed to find…), des demandes indirectes (I would be grateful if you could…).',
  cards:[
   ['STRUCTURE','<b>Subject:</b> Complaint regarding my stay (12–16 March, room 512)<br>1. Why you are writing · 2. What happened (past) · 3. The impact · 4. What you want · 5. Polite closing'],
   ['SOFTENERS','<b>Unfortunately</b>, … · <b>I’m afraid</b> that … · <b>I was disappointed to find</b> that …<br><b>It seems</b> there has been a mistake.<br><b>I’m sure</b> you will understand that …'],
   ['INDIRECT REQUESTS','<b>I would be grateful if you could</b> refund the charge.<br><b>I would appreciate</b> a partial refund.<br><b>Could you please</b> look into this?<br><b>I look forward to hearing</b> from you.'],
   ['DIPLOMATIC PASSIVE','You didn’t clean our room. → Our room <b>had not been cleaned</b>.<br>You charged me twice. → I <b>was charged</b> twice.<br>(the fact, not the person)']],
  table:[['Too direct / angry','Firm but polite'],['I want my money back!','I would be grateful if you could issue a refund.'],['Your staff were useless.','Unfortunately, the staff were unable to help.'],['This is unacceptable!!!','I was very disappointed by this situation.'],['Fix it now.','Could you please look into this as soon as possible?'],['Bye.','I look forward to hearing from you. Kind regards,']],
  watch:'UK: Dear Sir or Madam → <b>Yours faithfully</b> · Dear Mr Chen → <b>Yours sincerely</b> · 🇺🇸 US: <b>Sincerely,</b> for both · Modern & safe everywhere: <b>Kind regards,</b> · No CAPITALS, no “!!!”, no contractions.',
  upgrade:'“Your room was dirty and I want a refund!!!” → “Unfortunately, our room had not been cleaned on two consecutive days. I would be grateful if you could consider a partial refund for these nights.”'},
 g9:{title:'The anatomy of a great review',level:'B1 → B2',
  why:'Helpful reviews follow the same shape. Readers want your overall opinion fast, then the story, then the balance, then practical tips.',
  whyFr:'Un bon avis : une phrase d’accroche (opinion forte), le récit (au passé), les + et les −, un conseil, une conclusion. Les avis rapides (carte) = 2 à 4 phrases ; les avis détaillés (forum) = 80 à 150 mots avec un titre.',
  cards:[
   ['1 · THE HOOK','Strong opinion + strong adjective:<br>“An <b>absolutely unforgettable</b> morning.”<br>“<b>Honestly</b>, a bit of a tourist trap.”'],
   ['2 · THE STORY (past)','“We <b>went</b> on a Tuesday in November. While we <b>were waiting</b> for the ferry, …”<br>+ an experience: “I’<b>ve been</b> to many prisons… but never like this!”'],
   ['3 · THE BALANCE','“The audio tour was superb. <b>However</b>, the café was <b>overpriced</b>.”<br>“<b>Although</b> it was crowded, it was <b>worth the wait</b>.”'],
   ['4 · TIP + CONCLUSION','“<b>Tip:</b> book at least a week ahead and bring layers.”<br>“<b>Overall</b>, <b>I’d highly recommend</b> it.” / “<b>I wouldn’t go back.</b>”']],
  table:[['Quick review (map app)','Detailed review (travel forum)'],['2–4 sentences · 20–60 words','80–150 words · a title'],['stars + a few tags','stars + date + trip type + sub-ratings'],['for locals and quick decisions','for travellers planning a trip'],['“Fresh oysters, tiny place, cash only. Worth the wait!”','“Breathtaking… once the fog lifted!” + full story']],
  watch:'Be fair and specific: say <b>when</b> you went and <b>what</b> you ordered or did. Avoid ONLY capitals and insults: they make readers trust you less. Write about your real experience only.',
  upgrade:'“Good. 5 stars.” → “Absolutely worth it! We visited on a rainy Wednesday and spent four hours inside. The penguins were the highlight. Tip: book online to skip the line.”'}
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
 // g1 · adjectives
 {g:'g1',t:'c',q:'The view from Twin Peaks was absolutely ___.',o:['breathtaking','nice','good'],a:'breathtaking',h:'absolutely + a strong (extreme) adjective.'},
 {g:'g1',t:'c',q:'The Alcatraz audio tour was so ___ — I learned so much!',o:['fascinating','fascinated','fascinate'],a:'fascinating',h:'-ing = the thing that causes the feeling.'},
 {g:'g1',t:'c',q:'I was really ___ when I saw the price of the crab.',o:['surprised','surprising','surprise'],a:'surprised',h:'-ed = how the person feels.'},
 {g:'g1',t:'f',q:'Choose the correct sentence.',o:['We stayed in a charming little Victorian hotel.','We stayed in a Victorian little charming hotel.','We stayed in a little charming Victorian hotel.'],a:'We stayed in a charming little Victorian hotel.',h:'opinion → size → age / style → noun.'},
 {g:'g1',t:'i',q:'It was 8°C with a strong wind on the bridge. It was absolutely ___. (f…)',a:['freezing'],h:'The strong form of “cold”.'},
 {g:'g1',t:'c',q:'The museum was ___ crowded.',o:['really','absolutely','a lot'],a:'really',h:'“crowded” is a normal adjective: really / very. “absolutely” goes with strong ones (packed).'},
 {g:'g1',t:'f',q:'Choose the correct sentence.',o:['The sea lions were absolutely hilarious.','The sea lions were very hilarious.','The sea lions were absolutely funny.'],a:'The sea lions were absolutely hilarious.',h:'hilarious is already strong → absolutely hilarious.'},
 {g:'g1',t:'t',q:'Build the sentence (Le guide était vraiment ennuyeux, alors nous nous sommes ennuyés).',a:'The guide was really boring, so we were bored.',h:'boring = the guide · bored = how we felt.'},
 {g:'g1',t:'c',q:'The staff were friendly and our room was ___ every day.',o:['spotless','spotlessly','spot'],a:'spotless',h:'After “was” → an adjective.'},
 {g:'g1',t:'f',q:'Choose the correct sentence.',o:['We saw beautiful views of the bay.','We saw beautifuls views of the bay.','We saw views beautiful of the bay.'],a:'We saw beautiful views of the bay.',h:'Adjectives never take -s and go before the noun.'},
 // g2 · comparisons
 {g:'g2',t:'c',q:'Swan Oyster Depot is ___ than Scoma’s: only 18 stools!',o:['smaller','more small','smallest'],a:'smaller',h:'short adjective + -er.'},
 {g:'g2',t:'c',q:'Thursday was ___ day of the whole trip.',o:['the foggiest','the most foggy','foggier'],a:'the foggiest',h:'foggy → y becomes i + -est.'},
 {g:'g2',t:'c',q:'The chowder at Boudin was good, but the one at Fog Harbor was even ___.',o:['better','more good','best'],a:'better',h:'good → better → the best.'},
 {g:'g2',t:'f',q:'Choose the correct sentence.',o:['Alcatraz was far more interesting than I expected.','Alcatraz was far interesting than I expected.','Alcatraz was far more interested than I expected.'],a:'Alcatraz was far more interesting than I expected.',h:'far + more + long adjective (+ -ing for the thing).'},
 {g:'g2',t:'i',q:'Twin Peaks was cold, but the bridge was even ___. (cold)',a:['colder'],h:'cold → colder.'},
 {g:'g2',t:'c',q:'The ferry wasn’t ___ I thought.',o:['as expensive as','as expensive than','expensive as'],a:'as expensive as',h:'not as + adjective + as.'},
 {g:'g2',t:'c',q:'It’s the best clam chowder I ___ tasted!',o:['have ever','ever have','did ever'],a:'have ever',h:'superlative + I have ever + past participle.'},
 {g:'g2',t:'t',q:'Build the sentence (Plus on montait, plus il faisait froid).',a:'The higher we climbed, the colder it got.',h:'The + comparative …, the + comparative …'},
 {g:'g2',t:'f',q:'Choose the correct sentence.',o:['The weather was worse on Tuesday than on Monday.','The weather was badder on Tuesday than on Monday.','The weather was more bad on Tuesday than on Monday.'],a:'The weather was worse on Tuesday than on Monday.',h:'bad → worse → the worst.'},
 {g:'g2',t:'c',q:'The Painted Ladies were ___ prettier in real life than in photos.',o:['a lot','very','more'],a:'a lot',h:'much / far / a lot + comparative (never “very”).'},
 // g3 · past simple & continuous
 {g:'g3',t:'c',q:'We ___ the ferry to Alcatraz at 9:10.',o:['took','taked','were take'],a:'took',h:'take → took (irregular).'},
 {g:'g3',t:'c',q:'How ___ your visit to Muir Woods?',o:['was','were','did'],a:'was',h:'How was…? (be in the past).'},
 {g:'g3',t:'c',q:'___ you enjoy the tour?',o:['Did','Were','Was'],a:'Did',h:'Did + subject + base verb?'},
 {g:'g3',t:'i',q:'We ___ across the bridge when the fog rolled in. (walk · past continuous)',a:['were walking'],h:'we + were + verb-ing.'},
 {g:'g3',t:'c',q:'While we ___ lunch on the pier, a seagull stole my bread!',o:['were having','had','was having'],a:'were having',h:'The long background action → past continuous (we were…).'},
 {g:'g3',t:'f',q:'Choose the correct sentence.',o:['It was raining when we left the museum.','It was rain when we left the museum.','It rained when we were leave the museum.'],a:'It was raining when we left the museum.',h:'background = was raining · short action = left.'},
 {g:'g3',t:'c',q:'I ___ my jacket at the hotel. Big mistake!',o:['forgot','forgetted','was forgetting'],a:'forgot',h:'forget → forgot.'},
 {g:'g3',t:'t',q:'Build the sentence (Nous n’avons pas vu le pont à cause du brouillard).',a:'We didn’t see the bridge because of the fog.',h:'didn’t + base verb · because of + noun.'},
 {g:'g3',t:'i',q:'The wind ___ so hard that I lost my hat. (blow · past)',a:['blew','was blowing'],h:'blow → blew (or the background: was blowing).'},
 {g:'g3',t:'c',q:'The guides ___ really helpful.',o:['were','was','did'],a:'were',h:'plural → were.'},
 // g4 · present perfect
 {g:'g4',t:'c',q:'___ ever been to Sausalito?',o:['Have you','Did you','Are you'],a:'Have you',h:'Experience → Have you ever + past participle?'},
 {g:'g4',t:'c',q:'I ___ the Golden Gate Bridge on Tuesday.',o:['crossed','have crossed','have cross'],a:'crossed',h:'“on Tuesday” = finished time → past simple.'},
 {g:'g4',t:'c',q:'It’s the most beautiful garden I’ve ever ___.',o:['seen','saw','see'],a:'seen',h:'have + past participle (see – saw – seen).'},
 {g:'g4',t:'i',q:'We’ve ___ arrived at the hotel: we’re unpacking now. (one word: very recently)',a:['just'],h:'have + just + past participle.'},
 {g:'g4',t:'c',q:'Have you visited Alcatraz ___?',o:['yet','already','ago'],a:'yet',h:'yet in questions and negatives, at the end.'},
 {g:'g4',t:'f',q:'Choose the correct sentence.',o:['I’ve been to Muir Woods twice.','I’ve been to Muir Woods twice last year.','I went to Muir Woods twice since Monday.'],a:'I’ve been to Muir Woods twice.',h:'No finished time → present perfect. “last year” needs the past simple.'},
 {g:'g4',t:'c',q:'We’ve been in San Francisco ___ five days.',o:['for','since','during'],a:'for',h:'for + a period · since + a starting point.'},
 {g:'g4',t:'c',q:'“Where’s Marc?” — “He’s ___ to Sausalito. He’ll be back tonight.”',o:['gone','been','went'],a:'gone',h:'gone = he is there now; been = he went and came back.'},
 {g:'g4',t:'t',q:'Build the sentence (Je n’ai jamais mangé un crabe aussi délicieux).',a:'I’ve never had such delicious crab.',h:'I’ve never + past participle + such + adjective + noun.'},
 {g:'g4',t:'i',q:'My feet hurt! I’ve ___ walking all day. (present perfect continuous)',a:['been'],h:'have been + verb-ing.'},
 // g5 · adverbs
 {g:'g5',t:'c',q:'The guide explained the history very ___.',o:['clearly','clear','clearness'],a:'clearly',h:'How did he explain? → adverb.'},
 {g:'g5',t:'c',q:'The staff greeted us ___.',o:['warmly','warm','friendly'],a:'warmly',h:'warm → warmly. (friendly is an adjective!)'},
 {g:'g5',t:'f',q:'Choose the correct sentence.',o:['She spoke to us in a friendly way.','She spoke to us friendly.','She spoke to us friendlily.'],a:'She spoke to us in a friendly way.',h:'friendly has no adverb → in a friendly way.'},
 {g:'g5',t:'c',q:'Our waiter worked really ___ all evening.',o:['hard','hardly','hardy'],a:'hard',h:'hard (adverb) = with effort. hardly = almost not.'},
 {g:'g5',t:'i',q:'The cable car moved ___ up the hill. (slow)',a:['slowly'],h:'slow → slowly.'},
 {g:'g5',t:'c',q:'___, the fog cleared just before sunset.',o:['Luckily','Lucky','Luck'],a:'Luckily',h:'A comment adverb at the start + comma.'},
 {g:'g5',t:'c',q:'The chowder was ___ salty: I couldn’t finish it.',o:['far too','very much','too much'],a:'far too',h:'far too + adjective = much more than OK.'},
 {g:'g5',t:'f',q:'Choose the correct sentence.',o:['The tour guide spoke very well.','The tour guide spoke very good.','The tour guide spoke very goodly.'],a:'The tour guide spoke very well.',h:'good → well.'},
 {g:'g5',t:'t',q:'Build the sentence (Malheureusement, le musée était complètement plein).',a:'Unfortunately, the museum was completely full.',h:'Comment adverb + comma … completely + adjective.'},
 {g:'g5',t:'c',q:'The view was ___ stunning.',o:['absolutely','very','fairly'],a:'absolutely',h:'stunning is strong → absolutely.'},
 // g6 · connectors
 {g:'g6',t:'c',q:'The view was amazing, ___ it was freezing at the top.',o:['but','so','because'],a:'but',h:'Contrast in the middle of the sentence.'},
 {g:'g6',t:'c',q:'___ it was raining, we really enjoyed the tour.',o:['Although','Despite','However'],a:'Although',h:'+ subject + verb → although.'},
 {g:'g6',t:'c',q:'We loved the oysters. ___, the service was very slow.',o:['However','Although','Despite'],a:'However',h:'New sentence + comma → however.'},
 {g:'g6',t:'c',q:'___ the long line, the cable car ride was worth it.',o:['Despite','Although','However'],a:'Despite',h:'+ noun → despite.'},
 {g:'g6',t:'f',q:'Choose the correct sentence.',o:['Although it was expensive, it was worth every cent.','Although it was expensive, but it was worth every cent.','Despite it was expensive, it was worth every cent.'],a:'Although it was expensive, it was worth every cent.',h:'Never “although … but”. Despite + noun only.'},
 {g:'g6',t:'i',q:'It was far too windy, ___ we didn’t walk across the bridge. (result)',a:['so'],h:'Result → so.'},
 {g:'g6',t:'c',q:'The room was tiny. On ___ of that, the walls were thin!',o:['top','side','the top'],a:'top',h:'On top of that = and another problem!'},
 {g:'g6',t:'c',q:'Golden Gate Park was peaceful, ___ Fisherman’s Wharf was packed.',o:['whereas','despite','so'],a:'whereas',h:'Comparing two different things → whereas.'},
 {g:'g6',t:'t',q:'Build the sentence (Malgré le brouillard, nous avons passé une excellente journée).',a:'Despite the fog, we had a great day.',h:'Despite + noun, + clause.'},
 {g:'g6',t:'c',q:'We arrived late ___ the traffic.',o:['because of','because','although'],a:'because of',h:'+ noun → because of.'},
 // g7 · past perfect & regrets
 {g:'g7',t:'c',q:'When we got to Twin Peaks, the fog ___ already covered the city.',o:['had','has','was'],a:'had',h:'The earlier past → had + past participle.'},
 {g:'g7',t:'c',q:'I ___ checked the forecast!',o:['should have','should','must'],a:'should have',h:'Regret about the past → should have + past participle.'},
 {g:'g7',t:'c',q:'We ___ gone on such a windy day.',o:['shouldn’t have','didn’t have','mustn’t'],a:'shouldn’t have',h:'It was a mistake → shouldn’t have + past participle.'},
 {g:'g7',t:'i',q:'If I had brought a warmer jacket, I ___ have enjoyed the bridge more.',a:['would'],h:'If + had + pp, would have + pp.'},
 {g:'g7',t:'c',q:'If we ___ booked earlier, we would have got a table by the window.',o:['had','have','would have'],a:'had',h:'If + past perfect (never “would” in the if-part).'},
 {g:'g7',t:'f',q:'Choose the correct sentence.',o:['I wish I had taken the morning ferry.','I wish I took the morning ferry yesterday.','I wish I have taken the morning ferry.'],a:'I wish I had taken the morning ferry.',h:'Wish about the past → I wish + had + past participle.'},
 {g:'g7',t:'c',q:'By the time we arrived at Swan Oyster Depot, they ___ out of crab.',o:['had run','have run','run'],a:'had run',h:'It happened before we arrived → past perfect.'},
 {g:'g7',t:'t',q:'Build the sentence (Nous attendions depuis une heure quand le bus est enfin arrivé).',a:'We had been waiting for an hour when the bus finally arrived.',h:'had been + -ing for … when + past simple.'},
 {g:'g7',t:'i',q:'I wish I ___ worn sandals: my feet were frozen! (negative)',a:['hadn’t',"hadn't",'had not'],h:'I wish + hadn’t + past participle.'},
 {g:'g7',t:'c',q:'If it hadn’t rained, we ___ a picnic in Dolores Park.',o:['would have had','would have','had had'],a:'would have had',h:'would have + past participle (had).'},
 // g8 · formal & diplomatic
 {g:'g8',t:'c',q:'Choose the best opening for a complaint email to a hotel.',o:['Dear Sir or Madam,','Hey guys,','To the hotel!'],a:'Dear Sir or Madam,',h:'Formal, when you don’t know the name.'},
 {g:'g8',t:'f',q:'Choose the most effective request.',o:['I would be grateful if you could refund the minibar charge.','Refund the minibar charge now.','You have to give me my money back!!!'],a:'I would be grateful if you could refund the minibar charge.',h:'Indirect, polite, specific.'},
 {g:'g8',t:'c',q:'I am writing to ___ about my stay from 12 to 16 March.',o:['complain','complaining','complaint'],a:'complain',h:'I am writing to + base verb.'},
 {g:'g8',t:'c',q:'I was disappointed ___ that our room had not been cleaned.',o:['to find','finding','find'],a:'to find',h:'disappointed + to + verb.'},
 {g:'g8',t:'f',q:'Which sentence is the most diplomatic?',o:['Our room had not been cleaned when we returned.','You didn’t clean our room, obviously.','Nobody bothered to clean the room.'],a:'Our room had not been cleaned when we returned.',h:'The passive focuses on the fact, not the person.'},
 {g:'g8',t:'i',q:'I look forward to ___ from you. (hear)',a:['hearing'],h:'look forward to + verb-ing.'},
 {g:'g8',t:'c',q:'Choose the best closing for a modern formal email.',o:['Kind regards,','Kindly,','Cheers mate,'],a:'Kind regards,',h:'Kind regards / Best regards = safe everywhere.'},
 {g:'g8',t:'t',q:'Build the sentence (Je vous serais reconnaissante de bien vouloir me rembourser).',a:'I would be grateful if you could issue a refund.',h:'I would be grateful if you could + verb.'},
 {g:'g8',t:'c',q:'“We waited for ages.” → Formal: “We had to wait for a ___ amount of time.”',o:['considerable','massive','crazy'],a:'considerable',h:'considerable = formal for “big”.'},
 {g:'g8',t:'c',q:'In British English, which closing goes with “Dear Mr Chen,”?',o:['Yours sincerely,','Yours faithfully,','Love,'],a:'Yours sincerely,',h:'Known name → sincerely. Dear Sir/Madam → faithfully. (US: Sincerely, for both.)'}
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
    const full=()=>e.t==='t'||e.t==='f'||!e.q.includes('___')?answerText:e.q.replace(/\s*\([^)]*\)\s*$/,'').replace(/___/,answerText);
    function mark(ok){out.className='result '+(ok?'ok':'bad');out.textContent=ok?'✓ Correct! '+(e.t==='t'||e.t==='f'?'':'→ '+full()):'✕ Not yet. Try again or use the hint.';S.outcomes[e.id]=ok;save();exScore()}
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
    w.querySelector('[data-act="show"]').onclick=()=>{hint.classList.remove('hidden');hint.textContent='✓ Answer: '+full()};
    w.querySelector('[data-act="reset"]').onclick=reset;
    w.querySelector('[data-act="listen"]').onclick=()=>say(full());
    w._reset=reset;box.append(w);
  });
  exScore();
}
function exScore(){
  $$('[data-exscore]').forEach(el=>{const g=el.dataset.exscore,list=EX.filter(e=>e.g===g),ok=list.filter(e=>S.outcomes[e.id]).length;el.textContent=`⭐ ${ok} / ${list.length} correct`});
  updateProgress();
}
const gPct=g=>{const l=EX.filter(e=>e.g===g);return l.filter(e=>S.outcomes[e.id]).length/l.length};

/* =========================================================
   STEP GAMES
   ========================================================= */
/* ---------- Game 2 · thermometer ---------- */
const THERMO=[
 ['How good was it?',['awful','poor','okay','good','outstanding']],
 ['How hot was it?',['freezing','chilly','mild','warm','scorching']],
 ['How busy was it?',['deserted','quiet','busy','crowded','packed']],
 ['How expensive was it?',['a bargain','cheap','reasonable','expensive','a rip-off']],
 ['How big was it?',['tiny','small','medium-sized','large','enormous']],
 ['How clean was it?',['filthy','dirty','clean','spotless']],
 ['How tasty was it?',['disgusting','bland','decent','tasty','delicious']],
 ['How beautiful was it?',['ugly','plain','pretty','beautiful','breathtaking']],
 ['How wet were you?',['dry','damp','wet','soaked']],
 ['How did you feel?',['furious','annoyed','fine','pleased','thrilled']],
 ['How strong is the adverb?',['slightly','fairly','really','extremely']],
 ['How tired were you?',['full of energy','a bit tired','tired','exhausted']]
];
let th={set:null,chosen:[],done:false};
function thNew(){let s;do{s=pick(THERMO)}while(THERMO.length>1&&s===th.set);th={set:s,chosen:[],pool:shuffle(s[1]),done:false};thDraw()}
function thDraw(){const s=th.set,n=s[1].length,pct=th.chosen.length/n*100;
  $('#th-box').innerHTML=`<div class="tube"><i style="height:${pct}%"></i></div><div class="th-right"><h4>🌡️ ${esc(s[0])}</h4><p class="small">Click from the <b>lowest</b> to the <b>highest</b>.</p>
   <div class="th-chosen">${th.chosen.map(w=>`<span>${esc(w)}</span>`).join('')}</div>
   <div class="th-pool">${th.pool.filter(w=>!th.chosen.includes(w)).map(w=>`<button data-th="${esc(w)}">${esc(w)}</button>`).join('')}</div>
   <p class="feedback" id="th-fb"></p></div>`;
  $('#th-stat').textContent=`Thermometers solved: ${S.games.thermo||0}`;
}
$('#th-box').addEventListener('click',e=>{const b=e.target.closest('[data-th]');if(!b||th.done)return;const w=b.dataset.th,want=th.set[1][th.chosen.length];
  if(w===want){th.chosen.push(w);say(w);thDraw();if(th.chosen.length===th.set[1].length){th.done=true;S.games.thermo=(S.games.thermo||0)+1;save();thDraw();$('#th-fb').className='feedback ok';$('#th-fb').textContent='🎉 Perfect order! '+th.set[1].join(' → ');updateProgress()}}
  else{$('#th-fb').className='feedback bad';$('#th-fb').textContent=`✕ Not “${w}” yet: there is a weaker word before it.`;b.animate([{transform:'translateX(-4px)'},{transform:'translateX(4px)'},{transform:'none'}],{duration:250})}});
$('#th-new').onclick=thNew;

/* ---------- Game 3 · comparison duel ---------- */
// [id, price $/person, wait (min), crowds 1-5, view 1-5]
const DUEL=[
 ['sotto',45,40,5,1],['swan',55,90,4,1],['scomas',65,15,3,4],['greens',50,10,2,5],['thanhlong',85,20,3,1],['fogharbor',50,25,4,5],['boudin',18,15,5,2],['gracias',28,10,3,1],
 ['alcatraz',47,30,4,4],['twinpeaks',0,0,2,1],['calacademy',45,20,5,2],['teagarden',14,5,2,4],['muirwoods',25,10,3,4],['pier39',0,0,5,3],['cablecar',9,45,4,5],['sausalito',30,15,3,5],['deyoung',25,5,2,4]
].map(r=>({id:r[0],p:placeById(r[0]),price:r[1],wait:r[2],crowd:r[3],view:r[4]}));
const DUEL_T={
 price:{good:[(H,L)=>`${H} was more expensive than ${L}.`,(H,L)=>`${L} was cheaper than ${H}.`,(H,L)=>`${L} wasn’t as expensive as ${H}.`],
  bad:[[(H,L)=>`${H} was expensiver than ${L}.`,'expensive is long → more expensive.'],[(H,L)=>`${L} was more cheap than ${H}.`,'cheap is short → cheaper.'],[(H,L)=>`${L} wasn’t as expensive than ${H}.`,'not as … AS (not than).']]},
 wait:{good:[(H,L)=>`The wait at ${H} was longer than at ${L}.`,(H,L)=>`The wait at ${L} was much shorter than at ${H}.`,(H,L)=>`We waited far longer at ${H} than at ${L}.`],
  bad:[[(H,L)=>`The wait at ${H} was more long than at ${L}.`,'long is short → longer.'],[(H,L)=>`The wait at ${L} was very shorter than at ${H}.`,'much / far + comparative, never very.'],[(H,L)=>`The wait at ${H} was longer that at ${L}.`,'comparative + THAN.']]},
 crowd:{good:[(H,L)=>`${H} was more crowded than ${L}.`,(H,L)=>`${L} was less crowded than ${H}.`,(H,L)=>`${L} wasn’t as crowded as ${H}.`],
  bad:[[(H,L)=>`${H} was crowdeder than ${L}.`,'crowded is long → more crowded.'],[(H,L)=>`${L} was less crowded as ${H}.`,'less … THAN.'],[(H,L)=>`${H} was the more crowded than ${L}.`,'no “the” with a comparative.']]},
 view:{good:[(H,L)=>`${H} had a better view than ${L}.`,(H,L)=>`The view from ${H} was far better than from ${L}.`,(H,L)=>`${L} had a worse view than ${H}.`],
  bad:[[(H,L)=>`${H} had a more good view than ${L}.`,'good → better.'],[(H,L)=>`${H} had a gooder view than ${L}.`,'good → better (irregular).'],[(H,L)=>`${L} had a more bad view than ${H}.`,'bad → worse.']]}
};
const ATTR_LBL={price:'💲 Price per person',wait:'⏳ Wait',crowd:'👥 Crowds',view:'🌉 View'};
const fmtAttr=(k,v)=>k==='price'?(v?'$'+v:'free'):k==='wait'?(v?v+' min':'no wait'):k==='crowd'?'👥'.repeat(v):'⭐'.repeat(v);
let duel=null;
function duelNew(){
  let a,b,attr,tries=0;
  do{const kind=Math.random()<.5?0:1;const pool=DUEL.filter(d=>(d.p.kind==='eat')===(kind===0));[a,b]=shuffle(pool);attr=pick(['price','wait','crowd','view']);tries++}while(a[attr]===b[attr]&&tries<50);
  const H=a[attr]>b[attr]?a:b,L=H===a?b:a,T=DUEL_T[attr];
  const good=pick(T.good),bad=pick(T.bad),falseGood=pick(T.good);
  const opts=shuffle([{t:good(H.p.name,L.p.name),k:'ok'},{t:falseGood(L.p.name,H.p.name),k:'false'},{t:bad[0](H.p.name,L.p.name),k:'gram',why:bad[1]}]);
  duel={a,b,attr,opts,done:false};
  $('#duel-box').innerHTML=`<div class="duel-head"><div class="duel-card"><span class="emo">${a.p.emo}</span><b>${esc(a.p.name)}</b><small>${esc(a.p.area)}</small></div><div class="vs">vs</div><div class="duel-card"><span class="emo">${b.p.emo}</span><b>${esc(b.p.name)}</b><small>${esc(b.p.area)}</small></div></div>
   <table><tr><th>Your notes</th><th>${esc(a.p.name)}</th><th>${esc(b.p.name)}</th></tr>${['price','wait','crowd','view'].map(k=>`<tr${k===attr?' style="background:#fff7e8"':''}><th>${ATTR_LBL[k]}</th><td>${fmtAttr(k,a[k])}</td><td>${fmtAttr(k,b[k])}</td></tr>`).join('')}</table>
   <div class="duel-opts">${opts.map((o,i)=>`<button data-duel="${i}">${esc(o.t)}</button>`).join('')}</div><div class="duel-fb" id="duel-fb"></div>`;
  $('#duel-stat').textContent=`Duels won: ${S.games.duel||0}`;
}
$('#duel-box').addEventListener('click',e=>{const b=e.target.closest('[data-duel]');if(!b||!duel||duel.done)return;const o=duel.opts[+b.dataset.duel];duel.done=true;
  $$('#duel-box [data-duel]').forEach((x,i)=>{if(duel.opts[i].k==='ok')x.classList.add('right')});
  if(o.k==='ok'){S.games.duel=(S.games.duel||0)+1;save();$('#duel-fb').innerHTML='✅ <b>Perfect!</b> True and correct. '+'<button class="audio" data-say="'+esc(o.t)+'">🔊</button>';say(o.t);updateProgress()}
  else{b.classList.add('wrong');const f=duel.opts.find(x=>x.k==='gram'),fa=duel.opts.find(x=>x.k==='false');$('#duel-fb').innerHTML=(o.k==='false'?'✕ Grammatically correct, but <b>false</b>: look at your notes again! ':'✕ True, but there’s a <b>grammar mistake</b>. ')+`<br>• Grammar trap: “${esc(f.t)}” → ${esc(f.why)}<br>• False sentence: “${esc(fa.t)}”`}
  $('#duel-stat').textContent=`Duels won: ${S.games.duel||0}`});
$('#duel-new').onclick=duelNew;

/* ---------- Game 4 · story order ---------- */
const STORIES=[
 {id:'alc',title:'🏝️ Our morning at Alcatraz',s:['First, we picked up our tickets at Pier 33.','Then we took the 9:10 ferry across the bay.','While we were crossing, the wind was blowing hard and I felt a bit seasick.','When we arrived, a ranger welcomed us at the dock.','After that, we listened to the audio tour in the cellhouse.','In the end, we caught the 1 p.m. ferry back, exhausted but amazed.']},
 {id:'tp',title:'⛰️ The Twin Peaks sunset that never was',s:['We had an early dinner at Fog Harbor Fish House.','After dinner, we took a taxi up to Twin Peaks for the sunset.','While the taxi was climbing the hill, the fog started to roll in.','By the time we reached the top, the city had completely disappeared.','We waited for twenty minutes, but it didn’t clear up.','In the end, we went back to the hotel and laughed about it.']},
 {id:'swan',title:'🦪 The famous line at Swan Oyster Depot',s:['We got to Polk Street at 10:30, half an hour before opening.','There was already a long line, so we joined it.','While we were waiting, a local told us what to order.','Finally, after ninety minutes, two stools became free.','The oysters were the freshest I’ve ever tasted.','Before we left, we paid in cash and thanked the men behind the counter.']},
 {id:'muir',title:'🌲 A day among the redwoods',s:['A week before, we had booked the shuttle online.','On the day, the shuttle picked us up at 9 a.m.','When we arrived, the forest was quiet and misty.','We walked slowly along the main trail, looking up at the giant trees.','Then we took the Hillside Trail, which was much quieter.','By the time we got back, we had walked twelve kilometres!']}
];
let story={s:null,chosen:[],pool:[]};
function storyNew(){const s=STORIES.find(x=>x.id===$('#story-pick').value)||STORIES[0];let pool=shuffle(s.s.map((t,i)=>({t,i})));if(pool[0].i===0)pool.push(pool.shift());story={s,chosen:[],pool,done:false};storyDraw()}
function storyDraw(){
  $('#story-box').innerHTML=`<h4 style="margin-top:0">${esc(story.s.title)}</h4><div class="story-line">${story.chosen.map((c,j)=>`<button data-sline="${j}" class="${story.done?(c.i===j?'ok':'no'):''}">${esc(c.t)}</button>`).join('')}</div>
   <div class="story-pool">${story.pool.filter(p=>!story.chosen.includes(p)).map(p=>`<button data-spool="${p.i}">${esc(p.t)}</button>`).join('')}</div><p class="feedback" id="story-fb"></p>
   ${story.done?`<div class="actions"><button class="secondary" data-say="${esc(story.s.s.join(' '))}">🔊 Listen to the story</button></div>`:''}`;
  $('#story-stat').textContent=`Stories solved: ${Object.keys(S.games.stories||{}).length} / ${STORIES.length}`;
}
$('#story-box').addEventListener('click',e=>{
  const p=e.target.closest('[data-spool]');if(p&&!story.done){story.chosen.push(story.pool.find(x=>x.i===+p.dataset.spool));if(story.chosen.length===story.s.s.length){story.done=true;const ok=story.chosen.every((c,j)=>c.i===j);storyDraw();const fb=$('#story-fb');
    if(ok){S.games.stories=S.games.stories||{};S.games.stories[story.s.id]=true;save();fb.className='feedback ok';fb.textContent='🎉 Perfect! You found the right order.';updateProgress()}
    else{fb.className='feedback bad';fb.innerHTML='✕ Not quite: red sentences are in the wrong place. Look at the time clues. <button class="secondary" id="story-retry">↺ Try again</button>';$('#story-retry').onclick=()=>{story.chosen=[];story.done=false;storyDraw()}}
    $('#story-stat').textContent=`Stories solved: ${Object.keys(S.games.stories||{}).length} / ${STORIES.length}`}else storyDraw();return}
  const l=e.target.closest('[data-sline]');if(l&&!story.done){story.chosen.splice(+l.dataset.sline,1);storyDraw()}
});
$('#story-pick').innerHTML=STORIES.map(s=>`<option value="${s.id}">${esc(s.title)}</option>`).join('');
$('#story-pick').onchange=storyNew;$('#story-new').onclick=storyNew;

/* ---------- Game 5 · tense sort ---------- */
const SORT=[
 ['ever','pp','Have you ever tried garlic noodles?'],['never','pp','I’ve never seen such big trees.'],['just','pp','We’ve just come back from the market.'],['already','pp','I’ve already booked the ferry.'],['yet','pp','Have you been to Japantown yet?'],
 ['so far','pp','We’ve visited six museums so far.'],['since Monday','pp','It’s been foggy since Monday.'],['since we arrived','pp','We’ve walked 60 km since we arrived.'],['in my life','pp','It’s the best crab I’ve had in my life.'],['up to now','pp','Up to now, the weather has been great.'],
 ['yesterday','ps','We went to Alcatraz yesterday.'],['last night','ps','We had dinner at Greens last night.'],['on Tuesday','ps','I crossed the bridge on Tuesday.'],['two days ago','ps','We arrived two days ago.'],['in 2019','ps','I visited New York in 2019.'],
 ['at 9 a.m.','ps','The ferry left at 9 a.m.'],['the day before yesterday','ps','It rained the day before yesterday.'],['when I was a child','ps','When I was a child, I went to Spain.'],['last week','ps','We booked the tour last week.'],['a moment ago','ps','The fog cleared a moment ago.'],['in November','ps','We flew to San Francisco in November.'],['after lunch','ps','After lunch, we walked to Lombard Street.']
];
let srt={on:false,t:45,score:0,cur:null,timer:null};
function sortNext(){let c;do{c=pick(SORT)}while(srt.cur&&c===srt.cur);srt.cur=c;$('#sort-box').innerHTML=`<p class="small">Which tense goes with…</p><div class="sort-word">${esc(c[0])}</div><div class="sort-btns"><button class="pp" data-sort="pp">✨ Present perfect<br><small>have / has + participle</small></button><button class="ps" data-sort="ps">📅 Past simple<br><small>finished time</small></button></div><div class="sort-fb" id="sort-fb"></div>`}
function sortStat(){$('#sort-stat').textContent=`⏱ ${srt.t} · Score ${srt.score} · Best ${S.games.sortBest||0}`}
$('#sort-start').onclick=()=>{clearInterval(srt.timer);srt={on:true,t:45,score:0,cur:null,timer:null,lock:false};sortStat();sortNext();$('#sort-start').textContent='↻ Restart';
  srt.timer=setInterval(()=>{srt.t--;sortStat();if(srt.t<=0){clearInterval(srt.timer);srt.on=false;const best=srt.score>(S.games.sortBest||0);if(best)S.games.sortBest=srt.score;save();sortStat();updateProgress();$('#sort-box').innerHTML=`<p class="sort-word">⏱ ${srt.score} points</p><p>${best?'🏆 New best score!':'Can you beat '+S.games.sortBest+'?'}</p>`;$('#sort-start').textContent='▶ Play again'}},1000)};
$('#sort-box').addEventListener('click',e=>{const b=e.target.closest('[data-sort]');if(!b||!srt.on||srt.lock)return;srt.lock=true;const ok=b.dataset.sort===srt.cur[1];
  if(ok)srt.score++;const fb=$('#sort-fb');fb.className='sort-fb '+(ok?'feedback ok':'feedback bad');fb.textContent=(ok?'✓ ':'✕ ')+srt.cur[2];sortStat();
  setTimeout(()=>{srt.lock=false;if(srt.on)sortNext()},ok?700:1600)});

/* ---------- experience interview ---------- */
const EVER=[
 ['Have you ever eaten oysters?','Where were you? Did you like them?'],['Have you ever been seasick?','When did it happen? What did you do?'],['Have you ever ridden a cable car or a funicular?','Where was it? Was it scary?'],
 ['Have you ever walked across a famous bridge?','Which one? What was the weather like?'],['Have you ever been to a prison or a castle museum?','What did you learn there?'],['Have you ever got lost in a foreign city?','What happened? Who helped you?'],
 ['Have you ever written an online review?','What was it about? How many stars did you give?'],['Have you ever complained in a restaurant?','What went wrong? How did they react?'],['Have you ever seen a whale, a dolphin or a sea lion?','Where were you? How close was it?'],
 ['What’s the most beautiful view you’ve ever seen?','When did you see it? Who were you with?'],['What’s the best meal you’ve had on this trip so far?','Where did you have it? What did you order?'],['Have you ever chosen the wrong day for a visit?','What went wrong? What should you have done?']
];
$('#ever-spin').onclick=()=>{const q=pick(EVER);$('#ever-q').innerHTML=`<div class="card"><div class="big">🎤 ${esc(q[0])}</div><p>➡️ Answer: <i>Yes, I have. / No, I’ve never…</i> then one detail in the past simple.</p><p class="small">🧑‍🏫 Trainer follow-up: <b>${esc(q[1])}</b></p><button class="audio" data-say="${esc(q[0])}">🔊 Listen</button></div>`;say(q[0])};

/* ---------- intensity slider ---------- */
const INTENS=[['It was okay, I suppose.','okay = neutral, a little negative','c’était correct, je suppose'],['It was fairly nice.','fairly = a little positive','c’était assez sympa'],['It was quite nice.','quite (UK) = fairly · (US) = very!','c’était plutôt sympa'],['It was really nice.','really = clearly positive','c’était vraiment sympa'],['It was extremely beautiful.','extremely = very, very','c’était extrêmement beau'],['It was incredibly beautiful.','incredibly = strong, emotional','c’était incroyablement beau'],['It was absolutely breathtaking!','absolutely + strong adjective = maximum!','c’était absolument à couper le souffle']];
function intDraw(){const i=+$('#int-range').value,x=INTENS[i];$('#int-line').innerHTML=`${esc(x[0]).replace(/(okay|fairly|quite|really|extremely|incredibly|absolutely)/,'<b>$1</b>')} <button class="audio" data-say="${esc(x[0])}">🔊</button><span class="small" style="display:block">${esc(x[1])}</span><span class="fr">🇫🇷 ${esc(x[2])}</span>`}
$('#int-range').oninput=()=>{intDraw();say(INTENS[+$('#int-range').value][0])};

/* ---------- connector line ---------- */
const CONN_IDEAS=[
 {but:'The audio tour was fascinating, <b>but</b> the ferry was freezing.',although:'<b>Although</b> the ferry was freezing, the audio tour was fascinating.',eventhough:'<b>Even though</b> the ferry was freezing, we loved the audio tour.',however:'The audio tour was fascinating. <b>However</b>, the ferry was freezing.',despite:'<b>Despite</b> the freezing ferry, the audio tour was fascinating.',inspite:'<b>In spite of</b> feeling cold on the ferry, I loved the audio tour.'},
 {but:'The oysters were incredibly fresh, <b>but</b> we waited for ninety minutes.',although:'<b>Although</b> we waited for ninety minutes, the oysters were incredibly fresh.',eventhough:'<b>Even though</b> we waited for ninety minutes, it was worth it.',however:'The oysters were incredibly fresh. <b>However</b>, we waited for ninety minutes.',despite:'<b>Despite</b> the ninety-minute wait, the oysters were worth it.',inspite:'<b>In spite of</b> waiting for ninety minutes, we left delighted.'},
 {but:'The Painted Ladies were gorgeous, <b>but</b> the park was packed.',although:'<b>Although</b> the park was packed, the Painted Ladies were gorgeous.',eventhough:'<b>Even though</b> the park was packed, we found a spot on the grass.',however:'The Painted Ladies were gorgeous. <b>However</b>, the park was packed.',despite:'<b>Despite</b> the crowds, the Painted Ladies were gorgeous.',inspite:'<b>In spite of</b> the crowds, we had a lovely picnic.'}
];
const CONN_WHY={but:'but + clause, in the middle (comma before).',although:'although + subject + verb. No “but” after it!',eventhough:'even though = a stronger although: the contrast is surprising.',however:'However starts a NEW sentence, followed by a comma.',despite:'despite + NOUN (the freezing ferry, the rain, the wait).',inspite:'in spite of + noun or verb-ing (feeling, waiting).'};
const CONN_LBL={but:'but',although:'although',eventhough:'even though',however:'however',despite:'despite',inspite:'in spite of'};
let connK='but',connI=0;
function connDraw(){$('#conn-tabs').innerHTML=Object.keys(CONN_LBL).map(k=>`<button class="tab${k===connK?' active':''}" data-conn="${k}">${CONN_LBL[k]}</button>`).join('')+'<button class="tab" data-conn="next">🎲 Another idea</button>';
  const s=CONN_IDEAS[connI][connK];$('#conn-line').innerHTML=`${s} <button class="audio" data-say="${esc(s.replace(/<[^>]+>/g,''))}">🔊</button><span class="why">💡 ${esc(CONN_WHY[connK])}</span>`}
$('#conn-tabs').addEventListener('click',e=>{const b=e.target.closest('[data-conn]');if(!b)return;if(b.dataset.conn==='next')connI=(connI+1)%CONN_IDEAS.length;else connK=b.dataset.conn;connDraw()});

/* =========================================================
   08 · THE EXIT DOOR
   ========================================================= */
const EXIT=[
 {id:'alcatraz',who:'A park ranger at the dock',q:'So, how did you like the island?',wx:'☁️ Grey and windy · 13°C / 55°F',
  good:['The audio tour is told by former guards and prisoners','You walked through Cellblock D','A superb view of the city skyline'],bad:['The ferry back was freezing','The gift shop was overpriced'],
  opts:[['It was absolutely fascinating! The audio tour was so vivid, although the ferry ride back was freezing.',1,'Perfect: strong adjective + absolutely, past simple, and “although” to balance.'],
        ['It was very fascinating. The audio tour is vivid, although it was freezing but we liked.',0,'“fascinating” is strong → absolutely / really (not very). Never “although … but”. And keep the past: was vivid.'],
        ['I have visited it at nine o’clock and I was fascinated by the gift shop prices, they were very cheaps.',0,'A finished time (at nine o’clock) → past simple: I visited. Adjectives never take -s.']],
  det:['the audio tour was incredibly vivid','the view of the skyline was breathtaking','we saw the tiny cells where the prisoners slept'],
  prob:[['the ferry ride back was freezing','the freezing ferry ride'],['the gift shop was overpriced','the overpriced gift shop'],['the path up to the cellhouse was really steep','the steep path']],
  tips:['book at least a week ahead.','bring a windproof jacket for the ferry.'],
  b1:'It was fascinating, thank you! The audio tour was really vivid. The ferry back was freezing, though!',
  b2:'Honestly, it was one of the most powerful visits I’ve ever made. Listening to former guards while we were walking through Cellblock D gave me goosebumps. The only downside was the ferry back: absolutely freezing!'},
 {id:'ggbridge',who:'A volunteer at the Welcome Center',q:'Did you walk all the way across?',wx:'🌬️ Gusts of 55 km/h + thick fog · 11°C / 52°F',
  good:['You walked about halfway','The foghorns sounded magical'],bad:['You couldn’t see the towers','The wind blew your hat into the bay!','Your jacket wasn’t warm enough'],
  opts:[['Only halfway! It was far too windy, and the fog was so thick that we couldn’t see the towers. I wish we’d come on a clear morning.',1,'Excellent: far too + adjective, so … that, and a regret with I wish + past perfect.'],
        ['Yes, we walked all across, it was very windy enough and we haven’t seen nothing.',0,'“very windy enough” mixes two structures: far too windy. “haven’t seen nothing” is a double negative and the wrong tense → we didn’t see anything.'],
        ['No, because it is too much windy, we should not go.',0,'Tell the story in the past: it was. “too much windy” → far too windy. Regret → we shouldn’t have gone.']],
  det:['the foghorns sounded magical','we managed to walk halfway','the bridge looked mysterious in the fog'],
  prob:[['we couldn’t see the towers','the thick fog'],['the wind was far too strong','the strong wind'],['I was freezing in my light jacket','the freezing wind']],
  tips:['go on a clear, calm morning.','check the wind forecast before you go.'],
  b1:'Only halfway! It was too windy and very foggy. We couldn’t see the towers. We should have come on a sunny morning.',
  b2:'We made it halfway before we gave up! The fog was so thick that the towers had completely disappeared, and a gust of wind blew my hat into the bay. In hindsight, we should have waited for a clear morning.'},
 {id:'muirwoods',who:'The shuttle driver',q:'So, did you enjoy the redwoods?',wx:'🌫️ Misty, then sunny · 14°C / 57°F',
  good:['Trees over 1,000 years old','The Hillside Trail was quiet','The shuttle was easy'],bad:['The main trail was crowded','No phone signal'],
  opts:[['We loved it! The trees were absolutely enormous. The main trail was a bit crowded, but the Hillside Trail was wonderfully peaceful.',1,'Great: absolutely + enormous (strong), a bit + crowded, and an adverb (wonderfully) to intensify.'],
        ['We loved it! The trees were absolutely big and the trail was peacefully.',0,'big is a normal adjective → very big / absolutely enormous. After “was” we need an adjective: peaceful.'],
        ['Yes. The trees was very enormous and the trail was the more peaceful of the park.',0,'trees → were. enormous is strong → absolutely. Superlative → the most peaceful in the park.']],
  det:['the trees were absolutely enormous','the Hillside Trail was wonderfully peaceful','the shuttle was easy and comfortable'],
  prob:[['the main trail was quite crowded','the crowds on the main trail'],['there was no phone signal','the lack of phone signal'],['the café was closed','the closed café']],
  tips:['take the Hillside Trail to escape the crowds.','download your shuttle ticket before you go: there’s no signal.'],
  b1:'Yes, we loved it! The trees were enormous and so old. The main trail was crowded, but the Hillside Trail was really quiet.',
  b2:'Absolutely! I’ve never felt so small in my life. The main trail was quite busy, but as soon as we took the Hillside Trail, it was wonderfully silent, just us and the redwoods.'},
 {id:'twinpeaks',who:'Your taxi driver on the way down',q:'Great view up there, huh?',wx:'🌫️ Completely socked in · 10°C / 50°F',
  good:['The fog moving was strangely beautiful','You laughed a lot','The driver was funny'],bad:['You saw nothing!','The wind was freezing','The taxi was expensive'],
  opts:[['What view? We were standing inside a cloud! By the time we got to the top, the fog had covered everything. We should have come at lunchtime.',1,'Brilliant: humour, past continuous for the scene, past perfect (had covered) and a regret (should have come).'],
        ['No, we didn’t saw anything, the fog has covered everything.',0,'didn’t + base verb: didn’t see. The fog covered the city BEFORE you arrived → had covered.'],
        ['Yes, it was absolutely breathtaking!',0,'Grammatically perfect… but not true! The fog hid everything. An honest, funny answer is much more natural.']],
  det:['watching the fog move was strangely beautiful','we laughed a lot','the driver told us funny stories about the fog'],
  prob:[['we couldn’t see a single building','the thick fog'],['the wind at the top was freezing','the freezing wind'],['the taxi was expensive','the expensive taxi ride']],
  tips:['check the fog before you go: a clear lunchtime is often better than sunset.','bring a warm jacket, even in summer.'],
  b1:'What view? It was very foggy and we didn’t see anything! We should have come earlier.',
  b2:'Honestly, we were standing in a cloud! By the time we reached the top, the fog had swallowed the whole city. It was strangely beautiful, though. Next time, I’ll check the fog forecast first.'},
 {id:'calacademy',who:'A staff member at the exit',q:'Did you have a good time today?',wx:'🌧️ Pouring rain · 13°C / 55°F',
  good:['The penguins!','The rainforest dome','The planetarium show'],bad:['Packed with school groups','The café was overpriced'],
  opts:[['A wonderful time, thank you! It was the perfect place on such a rainy day. The penguins were the highlight, although the café was quite overpriced.',1,'Perfect: such + a + adjective + noun, “the highlight”, and a balanced although.'],
        ['Yes, we have had a wonderful time yesterday and the penguins were very amazed.',0,'A finished time → past simple: we had. The penguins weren’t amazed: they were amazing!'],
        ['Yes thanks. The penguins were cute, however the café was too much expensive.',0,'However starts a new sentence: “… cute. However, the café…”. too much expensive → far too expensive.']],
  det:['the penguins were adorable','the rainforest dome was amazing','the planetarium show was breathtaking'],
  prob:[['it was packed with school groups','the school groups'],['the café was overpriced','the overpriced café'],['we had to queue for the planetarium','the long queue for the planetarium']],
  tips:['buy your tickets online to skip the line.','go after 2 p.m., when the school groups leave.'],
  b1:'Yes, thank you! It was perfect for a rainy day. We loved the penguins. The café was expensive, but the museum was great.',
  b2:'Absolutely! It was the perfect escape from the rain. We spent four hours inside and I’ve never seen anything like the rainforest dome. The café was a bit overpriced, but I can’t fault the rest.'},
 {id:'teagarden',who:'The attendant at the gate',q:'How was your visit?',wx:'☀️ Sunny and calm · 17°C / 63°F',
  good:['Free entry before 10 a.m. on Monday','The drum bridge','The koi ponds'],bad:['The tea was lukewarm','Busy after 11'],
  opts:[['Lovely, thank you! It was so peaceful early in the morning. The tea was a little lukewarm, but the garden was absolutely gorgeous.',1,'Natural and balanced: so + adjective, a little + adjective, absolutely + strong adjective.'],
        ['Lovely! It was so peacefully early in the morning.',0,'After “was” → an adjective: peaceful (not the adverb peacefully).'],
        ['It was lovely, despite the tea was lukewarm.',0,'despite + NOUN: despite the lukewarm tea. Or: although the tea was lukewarm.']],
  det:['it was so peaceful early in the morning','the drum bridge was gorgeous','the koi ponds were so relaxing'],
  prob:[['the tea was a little lukewarm','the lukewarm tea'],['it got busy after eleven','the crowds after eleven'],['the drum bridge was steep and slippery','the slippery drum bridge']],
  tips:['go between 9 and 10 a.m. on Monday, Wednesday or Friday: it’s free.','wear shoes with a good grip for the drum bridge.'],
  b1:'Lovely, thank you! It was very peaceful. The tea was not very hot, but the garden was beautiful.',
  b2:'It was absolutely magical. We arrived just after nine, so it was wonderfully quiet. The tea was a little lukewarm, to be honest, but the drum bridge and the koi ponds more than made up for it.'},
 {id:'sausalito',who:'A ferry crew member as you get off',q:'Good trip?',wx:'⛅ Sunny in Sausalito, foggy in the city · choppy bay',
  good:['Charming houseboats','Sunny on the Marin side','Views of Alcatraz from the ferry'],bad:['Choppy water: you felt seasick','Lunch was pricey'],
  opts:[['Great, thanks! Sausalito was charming and sunny, whereas the city was foggy all day. I felt a bit seasick on the way back, though!',1,'Very natural: whereas to compare two places, and “though” at the end for a light contrast.'],
        ['Great! Sausalito was more charming that San Francisco and I was feel seasick.',0,'comparative + THAN. was feel ✗ → I felt seasick.'],
        ['Great! I have felt seasick on the way back yesterday.',0,'yesterday = finished time → I felt (past simple).']],
  det:['the houseboats were charming','it was sunny on the Marin side','the views of Alcatraz from the ferry were stunning'],
  prob:[['the water was choppy and I felt seasick','the choppy water'],['lunch was a bit pricey','the pricey lunch'],['the last ferry was packed','the packed last ferry']],
  tips:['sit outside at the back of the ferry if you get seasick.','check the time of the last ferry back.'],
  b1:'Great, thank you! Sausalito was very charming and it was sunny. The water was choppy and I felt a bit sick!',
  b2:'Wonderful! It’s funny: Sausalito was bathed in sunshine, whereas the city stayed under the fog all day. The crossing back was rather choppy, but the view of Alcatraz made up for it.'},
 {id:'pier39',who:'A street performer packing up',q:'What did you think of PIER 39?',wx:'⛅ Sunny spells, breezy · 16°C / 61°F',
  good:['The sea lions!','The street performers','The view of Alcatraz'],bad:['The smell!','Packed on Saturday','Touristy shops'],
  opts:[['The sea lions were absolutely hilarious! It was a bit touristy and packed, but we had a great time.',1,'Lovely: absolutely + hilarious (strong), a bit + touristy, but + a positive conclusion.'],
        ['The sea lions were very hilarious and the shops were very touristics.',0,'hilarious is strong → absolutely. Adjectives never take -s: touristy.'],
        ['The sea lions were funny. However it was touristy, however we had fun.',0,'However + comma, in a new sentence, and only once! “… funny. However, it was touristy, but we had fun.”']],
  det:['the sea lions were absolutely hilarious','the street performers were brilliant','the view of Alcatraz was lovely'],
  prob:[['it was a bit touristy','the touristy shops'],['it was packed','the crowds'],['the smell was quite strong','the smell']],
  tips:['go early on a weekday to avoid the crowds.','listen to the sea lions before you see them: K-Dock is on the west side.'],
  b1:'The sea lions were so funny! It was very touristy and crowded, but we had a good time.',
  b2:'The sea lions were absolutely hilarious: I could have watched them for hours! Admittedly, the pier itself is very touristy, and it was packed on Saturday, but it was a fun afternoon.'},
 {id:'cablecar',who:'The conductor at the end of the line',q:'Enjoy the ride?',wx:'☀️ Clear and crisp · 15°C / 59°F',
  good:['The view of Alcatraz from Hyde Street','Hanging on to the pole!','The conductor rang the bell'],bad:['A 45-minute wait at Powell & Market','Cold on the outside step'],
  opts:[['Loved it! Although we’d waited for forty-five minutes at Powell and Market, the view of Alcatraz from Hyde Street made it worth it.',1,'Superb: although + past perfect (we’d waited, before the ride) and “made it worth it”.'],
        ['Loved it! Although we waited forty-five minutes, but the view was worth.',0,'Never “although … but”. And: it was worth it (don’t forget “it”).'],
        ['Yes! It was the most thrilling ride I ever had in my life yesterday.',0,'superlative + I’ve ever had (present perfect), and no “yesterday”.']],
  det:['the view of Alcatraz from Hyde Street was breathtaking','hanging on to the pole was thrilling','the conductor rang the bell all the way'],
  prob:[['we waited for forty-five minutes at Powell and Market','the forty-five-minute wait'],['it was cold on the outside step','the cold wind on the step'],['the car was packed','the crowds']],
  tips:['start at the Hyde & Beach end: the line is much shorter.','hold on tight and sit on the bay side.'],
  b1:'Yes, it was great! We waited a long time, but the view of Alcatraz was amazing.',
  b2:'It was absolutely thrilling! We’d been waiting for forty-five minutes and I was starting to lose patience, but the moment we came over Hyde Street and saw Alcatraz, it was totally worth it.'},
 {id:'mission',who:'A friend you meet for coffee',q:'So, how was the Mission?',wx:'☀️ Sunny and warm · 21°C / 70°F (foggy everywhere else!)',
  good:['The murals in Balmy Alley','A picnic in Dolores Park','Lunch at Gracias Madre'],bad:['The park was packed','You got sunburnt!'],
  opts:[['Amazing! It was sunny and warm there, whereas the rest of the city was foggy. The murals were stunning. I should have brought sunscreen, though!',1,'Excellent: whereas to compare, a strong adjective, and a regret with should have + past participle.'],
        ['Amazing! It was sunnier from the rest of the city and the murals was stunning.',0,'comparative + THAN. murals (plural) → were.'],
        ['Amazing! But I should bring sunscreen.',0,'A regret about the past → I should HAVE BROUGHT sunscreen.']],
  det:['the murals in Balmy Alley were stunning','we had a lovely picnic in Dolores Park','lunch at Gracias Madre was delicious'],
  prob:[['the park was absolutely packed','the crowds in the park'],['I got sunburnt','my sunburn'],['some streets felt a bit run-down','the run-down streets']],
  tips:['go to the Mission when the rest of the city is foggy.','bring sunscreen and a hat!'],
  b1:'It was great! It was sunny there, but foggy in the rest of the city. The murals were beautiful. I forgot my sunscreen!',
  b2:'It was the sunniest day of the whole trip! While the rest of the city was hiding under the fog, we were having a picnic in Dolores Park. The murals were stunning, but I really should have brought sunscreen.'}
];
EXIT.forEach(x=>{x.p=placeById(x.id);x.opts=shuffle(x.opts)});
const REACT=[['😍 Positive',['It was absolutely amazing!','We loved it!','Wonderful, thank you!']],['🤔 Mixed',['It was a bit of a mixed experience, to be honest.','It was good overall.','Honestly? Good, but not perfect.']],['😒 Negative',['To be honest, it was quite disappointing.','It wasn’t really what we expected.']]];
const ENDS=['I’d highly recommend it.','It was definitely worth it.','I’d go back in a heartbeat.','Next time, I’ll check the forecast first.','I’m not sure I’d go back, to be honest.'];
const CONNS=[['but','but'],['although','although'],['eventhough','even though'],['however','however'],['despite','despite']];
function buildExit(sc,r,d,c,p,end){
  const D=sc.det[d],P=sc.prob[p];let mid;
  if(c==='but')mid=`${cap(D)}, but ${P[0]}.`;
  else if(c==='although')mid=`${cap(D)}, although ${P[0]}.`;
  else if(c==='eventhough')mid=`Even though ${P[0]}, ${D}.`;
  else if(c==='however')mid=`${cap(D)}. However, ${P[0]}.`;
  else mid=`Despite ${P[1]}, ${D}.`;
  return `${r} ${mid} ${end}`;
}
let exitSel=null;
function renderExitTabs(){$('#exit-tabs').innerHTML=EXIT.map(x=>`<button class="${x.id===exitSel?'active ':''}${S.exit[x.id]?'done':''}" data-exit="${x.id}">${x.p.emo} ${esc(x.p.name.replace(' & the sea lions','').replace(' & Dolores Park',''))}</button>`).join('')}
function renderExit(){
  renderExitTabs();const sc=EXIT.find(x=>x.id===exitSel);
  if(!sc){$('#exit-stage').innerHTML='<p class="small" style="padding:20px">👆 Choose a place you are leaving.</p>';return}
  const endOpts=ENDS.concat(sc.tips.map(t=>'Tip: '+t));
  $('#exit-stage').innerHTML=`<div class="exit-scene"><div class="exit-left"><span class="emo">${sc.p.emo}</span><h3>${esc(sc.p.name)}</h3><span class="wx">${esc(sc.wx)}</span>
     <p class="small" style="color:#cfe0e8;margin:8px 0 0">What happened during your visit:</p>
     <ul>${sc.good.map(g=>`<li>✅ ${esc(g)}</li>`).join('')}${sc.bad.map(b=>`<li>⚠️ ${esc(b)}</li>`).join('')}</ul></div>
   <div class="exit-right"><div class="bubble"><small>🚪 ${esc(sc.who)}</small>“${esc(sc.q)}” <button class="audio" data-say="${esc(sc.q)}">🔊</button></div>
    <p><b>① Choose the best reply</b></p>
    <div class="reply-opts">${sc.opts.map((o,i)=>`<button data-reply="${i}">${esc(o[0])}</button>`).join('')}</div><div class="reply-fb" id="reply-fb"></div>
    <div class="mybuild"><h4>② Now build your own answer</h4>
     <div class="fields">
      <label>Reaction<select id="xb-r">${REACT.map(g=>`<optgroup label="${g[0]}">${g[1].map(x=>`<option>${esc(x)}</option>`).join('')}</optgroup>`).join('')}</select></label>
      <label>Something good<select id="xb-d">${sc.det.map((x,i)=>`<option value="${i}">${esc(x)}</option>`).join('')}</select></label>
      <label>Connector<select id="xb-c">${CONNS.map(c=>`<option value="${c[0]}">${c[1]}</option>`).join('')}</select></label>
      <label>Something not so good<select id="xb-p">${sc.prob.map((x,i)=>`<option value="${i}">${esc(x[0])}</option>`).join('')}</select></label>
      <label>Ending<select id="xb-e">${endOpts.map(x=>`<option>${esc(x)}</option>`).join('')}</select></label>
     </div>
     <div class="built" id="xb-out"></div>
     <div class="actions"><button class="secondary" id="xb-say">🔊 Listen</button><button class="secondary" id="xb-copy">📋 Copy</button></div>
     <p class="small">🎙️ Say it to your trainer, then try <b>without</b> reading. Change the connector: how does the sentence change?</p></div>
    <details style="margin-top:12px"><summary><b>📜 Model answers</b></summary>
     <p><b>B1:</b> ${esc(sc.b1)} <button class="audio" data-say="${esc(sc.b1)}">🔊</button></p>
     <p><b>B2:</b> ${esc(sc.b2)} <button class="audio" data-say="${esc(sc.b2)}">🔊</button></p></details>
   </div></div>`;
  const upd=()=>{$('#xb-out').textContent=buildExit(sc,$('#xb-r').value,+$('#xb-d').value,$('#xb-c').value,+$('#xb-p').value,$('#xb-e').value)};
  ['#xb-r','#xb-d','#xb-c','#xb-p','#xb-e'].forEach(s=>$(s).onchange=upd);upd();
  $('#xb-say').onclick=()=>say($('#xb-out').textContent);$('#xb-copy').onclick=()=>copyText($('#xb-out').textContent);
  $$('#exit-stage [data-reply]').forEach(b=>b.onclick=()=>{const o=sc.opts[+b.dataset.reply];$$('#exit-stage [data-reply]').forEach(x=>x.classList.remove('right','wrong'));b.classList.add(o[1]?'right':'wrong');
    $('#reply-fb').innerHTML=(o[1]?'✅ ':'✕ ')+esc(o[2]);if(o[1]){say(o[0]);if(!S.exit[sc.id]){S.exit[sc.id]=true;save();renderExitTabs();updateProgress();toast('🚪 Great answer! '+Object.keys(S.exit).length+' / '+EXIT.length+' places')}}});
}
$('#exit-tabs').addEventListener('click',e=>{const b=e.target.closest('[data-exit]');if(b){exitSel=b.dataset.exit;renderExit()}});

/* ---------- Game 6 · overheard at the exit ---------- */
const OVER=[
 ['We were standing in a cloud! Honestly, we didn’t see a single building.','twinpeaks','neg'],
 ['The penguins were adorable, and it was the perfect plan for a rainy day.','calacademy','pos'],
 ['Those sea lions were so loud! Funny, but the smell… and it was really packed.','pier39','mixed'],
 ['Ninety minutes in line, cash only, eighteen stools… but honestly, the freshest oysters I’ve ever had.','swan','mixed'],
 ['The trees were enormous and so quiet. I’ve never felt so small in my life.','muirwoods','pos'],
 ['The audio tour gave me goosebumps. What a powerful place! I’d go back tomorrow.','alcatraz','pos'],
 ['We waited forty-five minutes, and then we were freezing on the outside step. Never again!','cablecar','neg'],
 ['The drum bridge was gorgeous, but the tea was cold and it got crowded by eleven.','teagarden','mixed'],
 ['We couldn’t even see the towers, and the wind nearly blew me over. We should have stayed in bed!','ggbridge','neg'],
 ['Sunny, warm, colourful murals everywhere, while the rest of the city was grey. Perfect!','mission','pos'],
 ['Charming little town, but I felt seasick on the way back and lunch was a rip-off.','sausalito','mixed'],
 ['Twenty dollars for a bread bowl, and the seagulls stole half of it! What a tourist trap.','boudin','neg'],
 ['The view of the bridge at sunset from our table was stunning, and the vegetables were superb.','greens','pos'],
 ['The cioppino was huge and delicious, but it was so noisy that we couldn’t hear each other.','sotto','mixed']
];
const MOODS={pos:'😍 Positive',mixed:'🤔 Mixed',neg:'😒 Negative'};
let oh={c:null,place:null,mood:null};
function ohNew(){let c;do{c=pick(OVER)}while(oh.c&&c===oh.c);oh={c,place:null,mood:null};
  const others=shuffle(OVER.filter(x=>x[1]!==c[1]).map(x=>x[1]).filter((v,i,a)=>a.indexOf(v)===i)).slice(0,3);
  $('#oh-places').innerHTML=shuffle([c[1],...others]).map(id=>{const p=placeById(id);return `<button data-ohp="${id}">${p.emo} ${esc(p.name)}</button>`}).join('');
  $('#oh-moods').innerHTML=Object.keys(MOODS).map(k=>`<button data-ohm="${k}" class="dim">${MOODS[k]}</button>`).join('');
  $('#oh-text').classList.add('hidden');$('#oh-text').textContent='“'+c[0]+'”';$('#oh-fb').textContent='';say(c[0]);}
function ohStat(){$('#oh-stat').textContent=`Points: ${S.games.overheard||0}`}
$('#oh-new').onclick=ohNew;$('#oh-again').onclick=()=>{if(oh.c)say(oh.c[0])};$('#oh-script').onclick=()=>{if(oh.c)$('#oh-text').classList.toggle('hidden')};
$('#oh-places').addEventListener('click',e=>{const b=e.target.closest('[data-ohp]');if(!b||!oh.c||oh.place)return;oh.place=b.dataset.ohp;const ok=oh.place===oh.c[1];
  $$('#oh-places button').forEach(x=>{if(x.dataset.ohp===oh.c[1])x.classList.add('right')});if(!ok)b.classList.add('wrong');if(ok){S.games.overheard=(S.games.overheard||0)+1;save()}
  $$('#oh-moods button').forEach(x=>x.classList.remove('dim'));$('#oh-fb').className='feedback '+(ok?'ok':'bad');$('#oh-fb').textContent=(ok?'✓ Right place! ':'✕ It was '+placeById(oh.c[1]).name+'. ')+'Now: what was the mood?';ohStat();updateProgress()});
$('#oh-moods').addEventListener('click',e=>{const b=e.target.closest('[data-ohm]');if(!b||!oh.c||!oh.place||oh.mood)return;oh.mood=b.dataset.ohm;const ok=oh.mood===oh.c[2];
  $$('#oh-moods button').forEach(x=>{if(x.dataset.ohm===oh.c[2])x.classList.add('right')});if(!ok)b.classList.add('wrong');if(ok){S.games.overheard=(S.games.overheard||0)+1;save()}
  $('#oh-fb').className='feedback '+(ok?'ok':'bad');$('#oh-fb').textContent=(ok?'✓ Exactly! ':'✕ It was '+MOODS[oh.c[2]]+'. ')+'📝 “'+oh.c[0]+'”';ohStat();updateProgress()});

/* =========================================================
   09 · WRONG DAY · Game 7 · the bad-timing wheel
   story: strings = text · arrays = [correct, wrong, wrong]
   ========================================================= */
const DISASTERS=[
 {id:'tp',place:'twinpeaks',title:'Sunset in a cloud',wx:'🌫️ Thick fog · 10°C',
  story:['On Thursday evening, we ',['took','were taking','have taken'],' a taxi up to Twin Peaks for the sunset. While we ',['were climbing','climbed','had climbed'],' the last few steps, the fog ',['rolled','has rolled','rolls'],' in. By the time we reached the top, it ',['had completely covered','has completely covered','completely covers'],' the city. We ',['didn’t see','haven’t seen','didn’t saw'],' a thing!'],
  regret:['We should have checked the fog forecast.','We should had checked the fog forecast.','We should check the fog forecast yesterday.'],
  cond:['If we had gone at lunchtime, we would have seen the whole city.','If we would have gone at lunchtime, we had seen the whole city.','If we went at lunchtime, we will see the whole city.'],
  next:['Next time, I’ll go up as soon as the fog clears.','Next time, I go up as soon as the fog will clear.','Next time, I’ll go up as soon as the fog will clear.']},
 {id:'gg',place:'ggbridge',title:'Gone with the wind',wx:'🌬️ Gusts of 60 km/h',
  story:['We ',['had planned','have planned','plan'],' this walk for weeks, so we ',['set off','have set off','were set off'],' early. We ',['were walking','walk','have walked'],' towards the north tower when a huge gust of wind ',['blew','was blowing','has blown'],' my hat into the bay! The fog was so thick that we ',['couldn’t','can’t','didn’t can'],' see the towers.'],
  regret:['We shouldn’t have gone on such a windy day.','We shouldn’t go on such a windy day yesterday.','We mustn’t have gone on such a windy day.'],
  cond:['If I had worn a hood, I wouldn’t have lost my hat.','If I wore a hood, I wouldn’t lose my hat yesterday.','If I would have worn a hood, I hadn’t lost my hat.'],
  next:['Next time, I’ll go unless it’s too windy.','Next time, I’ll go unless it won’t be too windy.','Next time, I go if it will be calm.']},
 {id:'picnic',place:'mission',title:'Picnic in the drizzle',wx:'🌦️ Drizzle, then pouring rain',
  story:['We ',['had bought','have bought','buy'],' bread and fruit at the market. We ',['were having','have had','are having'],' our picnic in Dolores Park when it ',['started','has started','starts'],' to drizzle. Ten minutes later, it ',['was pouring','is pouring','has poured'],'. By the time we found shelter, we ',['were','have been','are'],' soaked to the skin.'],
  regret:['I wish I had brought an umbrella.','I wish I brought an umbrella yesterday.','I wish I have brought an umbrella.'],
  cond:['If we had checked the radar, we would have had lunch inside.','If we checked the radar, we would had lunch inside.','If we had checked the radar, we would have lunch inside yesterday.'],
  next:['Next time, I’ll take an umbrella in case it rains.','Next time, I’ll take an umbrella in case it will rain.','Next time, I take an umbrella in case it rain.']},
 {id:'alc',place:'alcatraz',title:'The stormy crossing',wx:'⛈️ Storm warning · choppy bay',
  story:['The forecast ',['had warned','has warned','warns'],' us about the storm, but we ',['had already bought','have already bought','already buy'],' non-refundable tickets. While the ferry ',['was crossing','crossed over','has crossed'],' the bay, huge waves ',['hit','were hit','have hit'],' the windows and I ',['felt','have felt','feel'],' terribly seasick.'],
  regret:['We should have booked a flexible ticket.','We should booked a flexible ticket.','We should have book a flexible ticket.'],
  cond:['If we had booked a flexible ticket, we could have changed the date.','If we booked a flexible ticket, we could have changed the date yesterday.','If we had booked a flexible ticket, we can change the date.'],
  next:['Next time, I’ll book a ticket that I can change.','Next time, I’ll book a ticket who I can change.','Next time, I book a ticket I could change.']},
 {id:'le',place:'landsend',title:'Mud at Lands End',wx:'🌧️ Rain all night · slippery trail',
  story:['It ',['had rained','has rained','rains'],' all night, so the trail was muddy. We ',['were walking','have walked','walk'],' down the steps to the Sutro Baths when I ',['slipped','was slipping','have slipped'],' and ',['fell','fallen','was falling'],' in the mud. My white trainers ',['were','have been','are'],' ruined!'],
  regret:['I should have worn my hiking boots.','I should have wore my hiking boots.','I should wear my hiking boots yesterday.'],
  cond:['If we had waited a day, the trail would have been dry.','If we waited a day, the trail would be dry yesterday.','If we had waited a day, the trail will have been dry.'],
  next:['Next time, I won’t go unless the trail is dry.','Next time, I won’t go unless the trail isn’t dry.','Next time, I don’t go if the trail will be wet.']},
 {id:'cc',place:'cablecar',title:'The frozen queue',wx:'🥶 Cold wind · 9°C',
  story:['We ',['had been waiting','have been waiting','were wait'],' for forty-five minutes at Powell and Market when the wind ',['started','has started','starts'],' to blow. When the cable car finally ',['arrived','was arrive','has arrived'],', there was only space on the outside step. By the end of the ride, my hands ',['were','have been','are'],' frozen!'],
  regret:['I should have started at the Hyde Street end.','I should have start at the Hyde Street end.','I should had started at the Hyde Street end.'],
  cond:['If I had brought gloves, I wouldn’t have been so cold.','If I brought gloves, I won’t have been so cold.','If I had brought gloves, I wouldn’t be so cold yesterday.'],
  next:['Next time, I’ll get on before the morning rush.','Next time, I’ll get on before the morning rush will start.','Next time, I get on before the rush starts tomorrow.']},
 {id:'crissy',place:'crissy',title:'Sandblasted at Crissy Field',wx:'💨 Strong afternoon wind',
  story:['When we ',['arrived','were arriving','have arrived'],' at Crissy Field, it was sunny, but by three o’clock the wind ',['had picked up','has picked up','picks up'],'. Sand ',['was blowing','is blowing','has blown'],' into our eyes, and soon our sandwiches ',['were','have been','are'],' full of sand!'],
  regret:['We should have gone in the morning, when it’s calmer.','We should have went in the morning, when it’s calmer.','We should go in the morning yesterday.'],
  cond:['If we had gone in the morning, we would have avoided the wind.','If we had gone in the morning, we would avoided the wind.','If we would go in the morning, we avoided the wind.'],
  next:['Next time, I’ll go before the afternoon wind picks up.','Next time, I’ll go before the afternoon wind will pick up.','Next time, I go before the wind picks up tomorrow.']},
 {id:'mw',place:'muirwoods',title:'No parking at Muir Woods!',wx:'🌲 Perfect weather… but',
  story:['We ',['drove','were drive','have driven'],' for an hour to Muir Woods, but when we arrived, all the parking spaces ',['had already been booked','have already been booked','already booked'],'. We ',['hadn’t known','haven’t known','didn’t knew'],' that you need a reservation! In the end, we ',['had to','have had to','must'],' turn back.'],
  regret:['We should have reserved parking online.','We should reserved parking online.','We should have reserve parking online.'],
  cond:['If we had read the website, we would have known about the reservation.','If we read the website, we would know about the reservation yesterday.','If we had read the website, we will have known about the reservation.'],
  next:['Next time, I’ll book the shuttle before I go.','Next time, I’ll book the shuttle before I will go.','Next time, I book the shuttle after I will go.']}
];
DISASTERS.forEach(d=>{d.p=placeById(d.place);d.story=d.story.map(s=>Array.isArray(s)?{a:s[0],o:shuffle(s)}:s);['regret','cond','next'].forEach(k=>d[k]={a:d[k][0],o:shuffle(d[k])})});
let wheelRot=0,disSel=null;
function drawWheel(){const n=DISASTERS.length,step=360/n,cols=['#f1a17d','#7fc6c0','#f6d38a','#9fb7e0','#e4775c','#86b45a','#c79ad6','#6fb3d6'];
  $('#wheel-inner').style.background='conic-gradient('+DISASTERS.map((d,i)=>`${cols[i%cols.length]} ${i*step}deg ${(i+1)*step}deg`).join(',')+')';
  $('#wheel-inner').innerHTML=DISASTERS.map((d,i)=>{const a=(i+.5)*step-90;return `<span style="transform:rotate(${a}deg) translate(70px) rotate(${-a}deg) translate(-50%,-50%)">${d.p.emo}</span>`}).join('');
  $('#wheel-stat').textContent=`Disasters survived: ${Object.keys(S.games.wheel||{}).length} / ${DISASTERS.length}`;
}
$('#wheel-spin').onclick=()=>{const n=DISASTERS.length,step=360/n;let i;do{i=Math.floor(Math.random()*n)}while(n>1&&DISASTERS[i]===disSel);
  const center=(i+.5)*step;const cur=((wheelRot%360)+360)%360;wheelRot+=1440+((360-center-cur)%360+360)%360;
  $('#wheel-inner').style.transform=`rotate(${wheelRot}deg)`;$('#wheel-spin').disabled=true;
  setTimeout(()=>{$('#wheel-spin').disabled=false;disSel=DISASTERS[i];renderDisaster();say(disSel.title)},3300)};
function renderDisaster(){const d=disSel;if(!d)return;
  let k=0;const story=d.story.map(s=>typeof s==='string'?esc(s):`<select data-dsel="${k++}"><option value="">…</option>${s.o.map(o=>`<option>${esc(o)}</option>`).join('')}</select>`).join('');
  const choice=(key,label)=>`<div class="dpart"><h5>${label}</h5><div class="opts fix" data-dch="${key}">${d[key].o.map(o=>`<button class="opt">${esc(o)}</button>`).join('')}</div><p class="result" data-dres="${key}"></p></div>`;
  $('#disaster').innerHTML=`<h4>${d.p.emo} ${esc(d.title)}</h4><p class="small">📍 ${esc(d.p.name)} · ${esc(d.wx)}</p>
   <div class="dpart" style="border:0;margin:0;padding:0"><h5>① TELL THE STORY</h5><div class="dstory">${story}</div><p class="result" id="dstory-res"></p></div>
   ${choice('regret','② THE REGRET · should have / I wish')}${choice('cond','③ THE IMAGINARY PAST · third conditional')}${choice('next','④ NEXT TIME · first conditional (Lesson 3!)')}
   <div class="actions"><button class="secondary" id="dis-listen">🔊 Listen to the full story</button></div>`;
  const sels=d.story.filter(s=>typeof s!=='string');
  const check=()=>{const allStory=$$('#disaster [data-dsel]').every((el,i)=>el.value===sels[i].a);const parts=['regret','cond','next'].every(k=>$(`#disaster [data-dres="${k}"]`).classList.contains('ok'));
    if(allStory)$('#dstory-res').className='result ok',$('#dstory-res').textContent='✓ Perfect story!';
    if(allStory&&parts){S.games.wheel=S.games.wheel||{};if(!S.games.wheel[d.id]){S.games.wheel[d.id]=true;save();toast('🌪️ Disaster survived! '+Object.keys(S.games.wheel).length+' / '+DISASTERS.length);updateProgress()}drawWheel()}};
  $$('#disaster [data-dsel]').forEach((el,i)=>el.onchange=()=>{const ok=el.value===sels[i].a;el.className=el.value?(ok?'ok':'no'):'';const r=$('#dstory-res');if(!ok&&el.value){r.className='result bad';r.textContent='✕ Look again: is it a background action (was/were + -ing), an event (past simple) or something that happened before (had + participle)?'}else{r.textContent=''}check()});
  $$('#disaster [data-dch]').forEach(box=>{const key=box.dataset.dch;box.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{box.querySelectorAll('.opt').forEach(x=>x.classList.remove('right','wrong'));const ok=b.textContent===d[key].a;b.classList.add(ok?'right':'wrong');const r=$(`#disaster [data-dres="${key}"]`);r.className='result '+(ok?'ok':'bad');r.textContent=ok?'✓ Correct!':'✕ Not yet. Check: should have + participle · If + had + participle, would have + participle · after if / before / as soon as / in case → present.';if(ok)say(d[key].a);check()})});
  $('#dis-listen').onclick=()=>say(d.story.map(s=>typeof s==='string'?s:s.a).join('')+' '+d.regret.a+' '+d.cond.a);
}

/* =========================================================
   10 · HOW WAS EVERYTHING? · restaurant memories
   ========================================================= */
const MEALS=[
 {id:'sotto',dish:'Cioppino (seafood stew) for two',food:5,service:4,value:4,notes:['Huge portion, delicious','Very noisy','Waited 40 minutes for a table'],
  qs:[['The server, mid-meal: “How’s the cioppino?”',[['It’s delicious, thank you! It’s huge, too!',1,'Short, warm, one detail: perfect mid-meal.'],['It is very delicious and very much big.',0,'delicious is strong → really / absolutely. “very much big” → huge.'],['Good.',0,'Correct, but it sounds cold. Add a little detail or enthusiasm.']]],
      ['At the door: “Thanks for coming! Did you enjoy your meal?”',[['We loved it. The cioppino was the best I’ve ever had, although it was a bit noisy.',1,'Superlative + present perfect + a gentle although.'],['We loved it. The cioppino was the better I ever had.',0,'the best + I’ve ever had.'],['Yes, despite it was noisy, the food was great.',0,'despite + noun: despite the noise.']]]]},
 {id:'swan',dish:'Oysters & Sicilian-style sashimi at the counter',food:5,service:5,value:4,notes:['Freshest oysters ever','Cash only','90-minute line','Small stools'],
  qs:[['The man behind the counter: “How are those oysters?”',[['Incredibly fresh! Honestly, they’re the best I’ve ever tasted.',1,'Adverb + adjective, superlative + ever: natural and enthusiastic.'],['Incredible fresh! They are the best I have never tasted.',0,'incredibly (adverb) + fresh. ever, not never.'],['Fresh. OK.',0,'Too short and cold after a 90-minute wait!']]],
      ['As you pay: “Come back soon! Was it worth the wait?”',[['Absolutely! Although we’d waited for ninety minutes, it was worth every cent.',1,'Past perfect for the earlier wait + a strong conclusion.'],['Absolutely! We have waited ninety minutes yesterday, but it was worth.',0,'Finished time → past simple. And “worth it”.'],['Yes, it was worthy the wait.',0,'worth (not worthy) the wait.']]]]},
 {id:'scomas',dish:'Crab Louie salad & the catch of the day',food:5,service:5,value:3,notes:['Attentive waiter','Stunning view','Pricey'],
  qs:[['The waiter, mid-meal: “How is everything tasting?”',[['Everything’s great, thanks!',1,'Exactly what Americans say mid-meal: short and positive.'],['Everything is great, but bring me the check now.',0,'Too abrupt. “Could we have the check when you have a moment?”'],['It is tasting very good the crab.',0,'Word order: The crab tastes great.']]],
      ['The manager: “I hope you enjoyed your evening with us.”',[['We did, thank you. Our waiter was incredibly attentive, and the view was stunning. It was a little pricey, but worth it.',1,'Specific praise + a gentle negative + a positive conclusion.'],['We did. The waiter was very attentively and the view was very stunning.',0,'was + adjective (attentive). stunning is strong → absolutely.'],['Yes, but it was too much expensive.',0,'too much expensive → a bit too expensive. And start with something positive!']]]]},
 {id:'greens',dish:'Wild mushroom risotto & seasonal vegetables',food:4,service:5,value:4,notes:['Sunset over the bridge','100% vegetarian','Risotto slightly bland'],
  qs:[['The server: “Is everything all right with your risotto?”',[['It’s lovely, thank you. Could I possibly have a little more salt?',1,'Polite and positive, with a soft request.'],['The risotto is bland. Bring salt.',0,'Far too direct: add “It’s lovely, but…” and “Could I…?”.'],['It’s very blandly.',0,'After “is” → an adjective (bland), and it sounds like a complaint.']]],
      ['At the door: “Thank you! How was your evening?”',[['Wonderful! It was the most beautiful sunset we’ve seen so far, and everything was meat-free, which was perfect for me.',1,'Superlative + present perfect + so far. Lovely.'],['Wonderful! It was the more beautiful sunset we saw so far.',0,'the most beautiful + we’ve seen (so far → present perfect).'],['Wonderful! We have seen the sunset yesterday.',0,'yesterday → we saw.']]]]},
 {id:'thanhlong',dish:'Roasted Dungeness crab & garlic noodles',food:5,service:4,value:3,notes:['Garlic noodles: addictive!','Crab: messy','A special-occasion price'],
  qs:[['The server: “How are the garlic noodles?”',[['Absolutely addictive! I can see why they’re so famous.',1,'Strong adjective + absolutely, plus a nice comment.'],['Very addictive delicious!',0,'Two adjectives need “and”: addictive and delicious. With strong ones: absolutely.'],['They are good, I suppose.',0,'Sounds unenthusiastic: is that really what you mean?']]],
      ['At the door: “How was everything tonight?”',[['Delicious, thank you. The roasted crab was messy but absolutely worth it.',1,'Natural contrast with but + strong conclusion.'],['Delicious. The crab was messily but worth.',0,'was + adjective (messy). And: worth it.'],['Delicious, however expensive.',0,'However starts a new sentence: “Delicious. However, it was expensive.”']]]]},
 {id:'fogharbor',dish:'Clam chowder in a bread bowl… with bacon!',food:3,service:5,value:4,notes:['You asked for no meat','The chowder arrived with bacon','The manager fixed it quickly'],
  qs:[['The server: “How’s the chowder?” (You can see bacon!)',[['I’m sorry, but I think there’s bacon in it. I mentioned that I don’t eat meat.',1,'Polite, factual, calm: the best way to get a quick solution.'],['There is bacon! I said no meat! This is unacceptable!',0,'True, but aggressive. Stay calm and factual: it works better.'],['It’s fine, thanks.',0,'Don’t eat something you don’t want! Say it politely.']]],
      ['The manager: “I’m so sorry about the soup. Was the rest of your meal OK?”',[['Yes, thank you. The halibut was perfectly cooked, and you handled the problem very well.',1,'Two adverbs (perfectly, well) and a generous comment.'],['Yes. The halibut was perfect cooked and you handled the problem very good.',0,'perfectly cooked (adverb + participle). handled it very well.'],['Yes, despite you made a mistake.',0,'despite + noun: despite the mistake.']]]]}
];
function renderMeals(){
  $('#meals').innerHTML=MEALS.map(m=>{const p=placeById(m.id);return `<article class="meal" data-meal="${m.id}"><div class="pban g-seafood${m.id==='greens'?' g-veg':''}"><span class="emo">${p.emo}</span><span class="kind">YOUR MEAL ${S.meals[m.id]?'· ✓ DONE':''}</span><h4>${esc(p.name)}</h4></div>
   <div class="pbody"><p class="quick">🍽️ ${esc(m.dish)}</p><div class="mrate"><span class="badge">Food ${'⭐'.repeat(m.food)}</span><span class="badge">Service ${'⭐'.repeat(m.service)}</span><span class="badge">Value ${'⭐'.repeat(m.value)}</span></div>
   <p class="small">📝 ${m.notes.map(esc).join(' · ')}</p>
   ${m.qs.map((q,qi)=>`<div class="mq"><p>${esc(q[0])} <button class="audio" data-say="${esc(q[0].replace(/^[^“]*“|”.*$/g,''))}">🔊</button></p><div class="opts">${shuffle(q[1].map((o,oi)=>({o,oi}))).map(x=>`<button class="opt" data-mo="${m.id}|${qi}|${x.oi}">${esc(x.o[0])}</button>`).join('')}</div><p class="result"></p></div>`).join('')}
   </div></article>`}).join('');
}
$('#meals').addEventListener('click',e=>{const b=e.target.closest('[data-mo]');if(!b)return;const [id,qi,oi]=b.dataset.mo.split('|');const m=MEALS.find(x=>x.id===id),o=m.qs[+qi][1][+oi];
  const box=b.closest('.mq');box.querySelectorAll('.opt').forEach(x=>x.classList.remove('right','wrong'));b.classList.add(o[1]?'right':'wrong');const r=box.querySelector('.result');r.className='result '+(o[1]?'ok':'bad');r.textContent=(o[1]?'✓ ':'✕ ')+o[2];
  if(o[1]){say(o[0]);box.dataset.ok='1';const card=b.closest('.meal');if([...card.querySelectorAll('.mq')].every(q=>q.dataset.ok)&&!S.meals[id]){S.meals[id]=true;save();card.querySelector('.kind').textContent='YOUR MEAL · ✓ DONE';toast('🍽️ Meal reviewed! '+Object.keys(S.meals).length+' / '+MEALS.length);updateProgress()}}});

/* =========================================================
   11 · CHECKING OUT
   ========================================================= */
const CO_POS=[['staff','the staff were incredibly helpful'],['location','the location was perfect for walking everywhere'],['bed','the bed was really comfortable'],['breakfast','breakfast was delicious'],['clean','the room was spotless every day'],['concierge','the concierge found us a table at Scoma’s']];
const CO_NEG=[['noise','the room was quite noisy at night','I’m sorry to hear that. The street can be noisy; next time, ask for a room at the back.'],['wifi','the Wi-Fi kept cutting out','I do apologise. I’ll let our IT team know today.'],['shower','the shower took ages to get hot','I’m sorry about that. I’ll report it to maintenance.'],['view','our view was of a brick wall','Oh dear, I’m sorry. I’ll make a note on your profile for your next stay.'],['heating','the heating was very loud','I’m sorry. I’ll ask maintenance to check it.'],['elevator','the elevator was very slow','Yes, I’m afraid we’re aware of it. It’s being repaired next month.']];
const CO_BILL={minibar:['There’s a minibar charge of eighteen dollars, but I didn’t use the minibar.','There’s an eighteen-dollar minibar charge, but I’m afraid I didn’t use the minibar at all.'],parking:['There’s a parking charge, but we didn’t have a car.','I’ve been charged for parking, but we didn’t actually have a car.'],night:['You charged fifteen nights, but we stayed fourteen.','I think I’ve been charged for fifteen nights, whereas we only stayed fourteen.']};
const CO_REQ={luggage:['Could you hold my luggage until 3 p.m.? Our flight is this evening.','Of course. Here’s your ticket: just show it at the bell desk.'],taxi:['Could you call me a taxi to the airport, please?','Certainly. It’ll be here in about ten minutes.'],receipt:['Could you email me the receipt, please?','Of course. It’s on its way to your inbox.']};
S.co=S.co||{pos:['staff','location'],neg:['noise']};
let coHide=false;
function coHotel(){$('#co-hotel').innerHTML=HOTELS.map(h=>`<option value="${h.id}">${esc(h.name)}</option>`).join('');$('#co-hotel').value=hotel().id;renderCheckout()}
const joinAnd=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' and '+a[a.length-1];
function coLines(){
  const b2=lvl()==='b2',room=$('#co-room').value||'512',h=HOTELS.find(x=>x.id===$('#co-hotel').value)||hotel();
  const pos=CO_POS.filter(p=>S.co.pos.includes(p[0])).slice(0,2),neg=CO_NEG.filter(n=>S.co.neg.includes(n[0])).slice(0,2),bill=$('#co-bill').value,req=$('#co-req').value;
  const L=[['Receptionist',`Good morning, and welcome to the front desk of the ${h.name}! Are you checking out?`],['You',b2?`Good morning! Yes, I’m checking out: room ${room}, under Valérie.`:`Yes, please. Room ${room}, Valérie.`],['Receptionist','Of course. How was your stay?']];
  const P=pos.length?cap(joinAnd(pos.map(p=>p[1]))):'Everything was fine';
  if(!neg.length)L.push(['You',b2?`It was wonderful, thank you. ${P}. I honestly can’t fault it!`:`It was lovely, thank you. ${P}.`]);
  else L.push(['You',b2?`Overall, it was a lovely stay. ${P}. Just one small thing, though: ${joinAnd(neg.map(n=>n[1]))}.`:`It was lovely, thank you. ${P}. However, ${joinAnd(neg.map(n=>n[1]))}.`]);
  L.push(['Receptionist',neg.length?neg.map(n=>n[2]).join(' '):'That’s wonderful to hear! I’ll pass it on to the team.']);
  L.push(['Receptionist','Here’s your bill. Could you check it for me?']);
  if(bill){L.push(['You',(b2?'Actually, I think there might be a mistake. ':'I think there’s a mistake. ')+CO_BILL[bill][b2?1:0]+(b2?' Could you take it off, please?':'')]);L.push(['Receptionist','Let me check… You’re absolutely right. I’m sorry about that: I’ve removed it.'])}
  else L.push(['You','That all looks fine, thank you.']);
  L.push(['You',CO_REQ[req][0]]);L.push(['Receptionist',CO_REQ[req][1]+' Thank you for staying with us, Valérie. Have a safe trip home!']);
  L.push(['You',neg.length||bill?(b2?'Thank you for sorting everything out. Despite the small problems, I’d happily stay here again.':'Thank you. Despite the small problems, it was a lovely stay.'):(b2?'Thank you for everything. I’ll definitely leave you a glowing review!':'Thank you for everything. I’ll leave you a good review!')]);
  return L;
}
function renderCheckout(){
  $('#co-pos').innerHTML=CO_POS.map(p=>`<button class="${S.co.pos.includes(p[0])?'on':''}" data-cop="${p[0]}">${esc(p[1])}</button>`).join('');
  $('#co-neg').innerHTML=CO_NEG.map(n=>`<button class="${S.co.neg.includes(n[0])?'on':''}" data-con="${n[0]}">${esc(n[1])}</button>`).join('');
  $('#co-dialogue').innerHTML=coLines().map(l=>`<div class="${l[0]==='You'?'me'+(coHide?' masked':''):''}"><b>${esc(l[0].toUpperCase())}</b><p>${esc(l[1])}</p><button class="audio" data-say="${esc(l[1])}">🔊</button></div>`).join('');
}
$('#co-pos').addEventListener('click',e=>{const b=e.target.closest('[data-cop]');if(!b)return;const a=S.co.pos,k=b.dataset.cop;a.includes(k)?a.splice(a.indexOf(k),1):(a.length>=2?(a.shift(),a.push(k)):a.push(k));S.games.checkout=true;save();renderCheckout();updateProgress()});
$('#co-neg').addEventListener('click',e=>{const b=e.target.closest('[data-con]');if(!b)return;const a=S.co.neg,k=b.dataset.con;a.includes(k)?a.splice(a.indexOf(k),1):(a.length>=2?(a.shift(),a.push(k)):a.push(k));S.games.checkout=true;save();renderCheckout();updateProgress()});
['#co-hotel','#co-room','#co-bill','#co-req'].forEach(s=>$(s).addEventListener('input',()=>{S.games.checkout=true;save();renderCheckout();updateProgress()}));
$('#co-hide').onclick=()=>{coHide=!coHide;renderCheckout()};
$('#co-listen').onclick=()=>say(coLines().filter(l=>l[0]!=='You').map(l=>l[1]).join(' '));
$('#co-copy').onclick=()=>copyText(coLines().map(l=>l[0]+': '+l[1]).join('\n'));
/* comment card */
const CC=[['room','🛏️ Your room','The room was…'],['clean','🧽 Cleanliness','It was…'],['staff','🙋 Staff','The staff were…'],['breakfast','🥐 Breakfast','Breakfast was…'],['location','📍 Location','The location was…'],['value','💲 Value for money','For the price, …']];
function renderCC(){$('#comment-card').innerHTML=CC.map(c=>{const v=S.cc[c[0]]||{};return `<div class="cc-row"><b>${c[1]}</b><span class="mini-stars">${[1,2,3,4,5].map(n=>`<button class="${(v.s||0)>=n?'on':''}" data-ccs="${c[0]}|${n}">⭐</button>`).join('')}</span><input data-cct="${c[0]}" value="${esc(v.t||'')}" placeholder="${esc(c[2])}"></div>`}).join('')}
$('#comment-card').addEventListener('click',e=>{const b=e.target.closest('[data-ccs]');if(!b)return;const [k,n]=b.dataset.ccs.split('|');S.cc[k]=S.cc[k]||{};S.cc[k].s=+n;save();renderCC();updateProgress()});
$('#comment-card').addEventListener('input',e=>{const i=e.target.closest('[data-cct]');if(!i)return;const k=i.dataset.cct;S.cc[k]=S.cc[k]||{};S.cc[k].t=i.value;save();updateProgress()});

/* =========================================================
   12 · REVIEW STUDIO
   ========================================================= */
const PLATFORMS=[
 ['🗺️','Google Maps','The most used everywhere. Stars from 1 to 5, a short text, photos and quick tags. Locals and travellers read it to decide fast.',['quick','everything']],
 ['🦉','Tripadvisor','For travellers. Detailed reviews with a title, the date of your visit and the type of trip (couple, solo, family…).',['travel','hotels','attractions']],
 ['🔴','Yelp','Very popular in the US for restaurants, cafés and local businesses. Americans check it before they eat out.',['US','restaurants']],
 ['🍽️','OpenTable','After a reservation, you receive an email to rate the food, service and ambience: only real diners can review.',['restaurants','verified']],
 ['🛏️','Booking.com · Expedia · Hotels.com','Only guests who booked through the site can write a review (a “verified stay”). Booking.com uses a score out of 10.',['hotels','verified']],
 ['📧','The hotel’s own survey','Often emailed after check-out. It goes directly to the manager: perfect for private feedback or a small problem.',['private']],
 ['📸','Instagram & Facebook','Tag the place in your photo and write a caption. More personal and visual, read by your friends.',['photos','friends']]
];
function renderPlatforms(){$('#platforms').innerHTML=PLATFORMS.map(p=>`<div class="plat"><span class="pi">${p[0]}</span><b>${esc(p[1])}</b><p>${esc(p[2])}</p>${p[3].map(t=>`<span class="tag">${esc(t)}</span>`).join('')}</div>`).join('')+
 `<div class="plat" style="background:#fff7e8"><span class="pi">⚖️</span><b>The golden rules</b><p>Write about <b>your own real experience</b> only. Most platforms remove fake, paid or copied reviews. Be specific, be fair, and never post private information about a staff member.</p></div>`}

/* ---------- Game 8 · guess the stars ---------- */
const GS=[
 [5,'Marta G. · Lisbon','Alcatraz Island','Absolutely unforgettable! We took the first ferry of the day and the audio tour gave me goosebumps. I’ve visited many museums, but nothing like this. Tip: book two weeks ahead and bring layers.',['Absolutely unforgettable','goosebumps','nothing like this']],
 [2,'Dan K. · Chicago','Powell–Hyde cable car','Honestly, a tourist trap. We waited over an hour, and when the car finally arrived, it was packed. The view from Hyde Street was nice, but not worth the wait or the price.',['tourist trap','packed','nice','not worth']],
 [4,'Yuki T. · Osaka','Swan Oyster Depot','Fresh, simple and delicious. The line was long and it’s cash only, which was annoying. However, the oysters were the best I’ve had in years. Would go back.',['delicious','annoying','However','the best I’ve had','Would go back']],
 [1,'Paul R. · Manchester','A downtown hotel (sample)','Dreadful experience. Our room hadn’t been cleaned, the Wi-Fi didn’t work and nobody at the front desk seemed to care. We checked out a day early. Avoid.',['Dreadful','hadn’t been cleaned','didn’t work','Avoid']],
 [3,'Inès B. · Lyon','Japanese Tea Garden','It was okay. The garden is pretty, but it was far too crowded by eleven and the tea was lukewarm. Go early or don’t bother.',['okay','pretty','far too crowded','lukewarm']],
 [5,'Sam & Joe · Seattle','California Academy of Sciences','We came on a rainy day and spent four hours here. The penguins were adorable and the rainforest dome was incredible. Pricey, but worth every cent.',['adorable','incredible','Pricey','worth every cent']],
 [2,'Helga S. · Hamburg','Twin Peaks','Disappointing. The fog was so thick that we couldn’t see anything from the top. Not the place’s fault, but there’s nothing else to do up there. Check the weather first!',['Disappointing','couldn’t see anything','Not the place’s fault']],
 [4,'Laura M. · Toronto','Sausalito ferry trip','Charming little town with lovely houseboats. The ferry ride was a highlight, although it was a bit choppy. Lunch was overpriced, so bring a picnic.',['Charming','lovely','a highlight','although','overpriced']],
 [3,'Ravi P. · London','A seafood restaurant at the Wharf (sample)','Mixed feelings. The crab was superb, but our server was slow and we waited forty minutes for the check. On top of that, it was very noisy.',['Mixed feelings','superb','slow','On top of that','noisy']],
 [5,'Claire D. · Brussels','A boutique hotel in Union Square (sample)','I can’t fault it. The staff went out of their way to help us, the room was spotless and the location was perfect. We’ll definitely be back!',['can’t fault it','went out of their way','spotless','perfect','definitely be back']]
];
const POSW=/absolutely|unforgettable|goosebumps|nothing like|delicious|best|would go back|adorable|incredible|worth every|charming|lovely|highlight|superb|can’t fault|out of their way|spotless|perfect|definitely be back|nice|pretty/i;
const NEGW=/trap|packed|not worth|annoying|dreadful|hadn’t been|didn’t work|avoid|crowded|lukewarm|disappointing|couldn’t see|overpriced|slow|noisy|pricey|okay|fault/i;
let gs={r:null,done:false};
function gsNew(){let r;do{r=pick(GS)}while(gs.r&&r===gs.r);gs={r,done:false};
  $('#gs-box').innerHTML=`<div class="rcard"><div class="rc-place">📍 <b>${esc(r[2])}</b></div><div class="rc-top"><div class="rc-av" style="background:${pick(['#7b4fa0','#1a73e8','#188038','#c5221f','#e37400'])}">${esc(r[1][0])}</div><div><div class="rc-name">${esc(r[1])}</div><div class="rc-meta">Sample review · written for this lesson</div></div></div>
   <div class="rc-stars">?????<span>How many stars?</span></div><div class="rc-text" id="gs-text">${esc(r[3])}</div></div>
   <div class="gs-pick">${[1,2,3,4,5].map(n=>`<button data-gs="${n}">${'⭐'.repeat(n)}</button>`).join('')}</div><p class="feedback" id="gs-fb"></p><button class="audio" data-say="${esc(r[3])}">🔊 Listen</button>`;}
function gsStat(){$('#gs-stat').textContent=`Points: ${S.games.stars||0}`}
$('#gs-box').addEventListener('click',e=>{const b=e.target.closest('[data-gs]');if(!b||!gs.r||gs.done)return;gs.done=true;const n=+b.dataset.gs,r=gs.r,d=Math.abs(n-r[0]),pts=d===0?2:d===1?1:0;
  S.games.stars=(S.games.stars||0)+pts;S.games.starsRounds=(S.games.starsRounds||0)+1;save();gsStat();updateProgress();
  $$('#gs-box [data-gs]').forEach(x=>{const v=+x.dataset.gs;if(v===r[0])x.classList.add('right');else if(x===b)x.classList.add(d===1?'close':'wrong')});
  $('#gs-box .rc-stars').innerHTML='★'.repeat(r[0])+'<span style="color:#ddd">'+'★'.repeat(5-r[0])+'</span>';
  let t=esc(r[3]);r[4].forEach(c=>{const cls=POSW.test(c)&&!/not worth|fault/.test(c)?'pos':NEGW.test(c)?'neg':'';t=t.replace(esc(c),`<mark class="clue ${cls}">${esc(c)}</mark>`)});$('#gs-text').innerHTML=t;
  $('#gs-fb').className='feedback '+(pts?'ok':'bad');$('#gs-fb').textContent=(pts===2?'🎯 Exactly! +2':pts===1?'👌 Very close! +1':'✕ Not quite.')+` It was ${r[0]} star${r[0]>1?'s':''}. Look at the highlighted clues: green = positive, red = negative.`});
$('#gs-new').onclick=gsNew;

/* ---------- composer ---------- */
S.draft=S.draft||{mode:'quick',place:'',stars:0,text:'',title:'',trip:'Couple',date:'',sub:{}};
const SUBS={eat:['Food','Service','Value','Atmosphere'],see:['Value','Queues','Staff','Atmosphere'],hotel:['Rooms','Cleanliness','Service','Location','Value','Sleep quality']};
function fillReviewPlaces(){const v=visited(),sel=$('#rv-place'),cur=S.draft.place;
  const vis=PLACES.filter(p=>v.includes(p.id)),hot=PLACES.filter(p=>p.kind==='hotel'),oth=PLACES.filter(p=>!v.includes(p.id)&&p.kind!=='hotel');
  sel.innerHTML=`<optgroup label="📍 Places I visited">${vis.map(p=>`<option value="${p.id}">${p.emo} ${esc(p.name)}</option>`).join('')}</optgroup><optgroup label="🏨 Hotels">${hot.map(p=>`<option value="${p.id}">${p.emo} ${esc(p.name)}</option>`).join('')}</optgroup><optgroup label="Other places">${oth.map(p=>`<option value="${p.id}">${p.emo} ${esc(p.name)}</option>`).join('')}</optgroup>`;
  sel.value=cur&&placeById(cur)?cur:(vis[0]||PLACES[0]).id;S.draft.place=sel.value;renderComposer()}
function monthsList(){const out=[],d=new Date();d.setDate(1);d.setMonth(d.getMonth()-3);for(let i=0;i<6;i++){out.push(d.toLocaleString('en-US',{month:'long',year:'numeric'}));d.setMonth(d.getMonth()+1)}return out}
const STARTERS={
 5:{b1:'Absolutely wonderful! We visited {name} on a sunny morning and loved every minute. The staff were really helpful and the views were stunning. It was a bit crowded, but it was worth it. I’d highly recommend it!',
    b2:'An unforgettable experience. I’ve visited a lot of places like this, but {name} is easily the best. We went on a Tuesday morning, while the rest of the city was still sleeping under the fog, and it was wonderfully quiet. Although it isn’t cheap, it’s worth every cent. Tip: go early and bring layers.'},
 3:{b1:'It was a mixed experience. {name} was interesting and the location was great. However, it was very crowded and quite expensive. It was nice, but I’m not sure I’d go back.',
    b2:'Good, but not quite as good as I’d expected. We went to {name} on a Saturday afternoon, which was probably a mistake: it was absolutely packed. The highlight was definitely the view; the service, on the other hand, was rather slow. Worth a visit, but go on a weekday.'},
 1:{b1:'Very disappointing. We waited for an hour at {name} and the staff were not very helpful. The prices were too high and it was dirty. I wouldn’t go back.',
    b2:'Sadly, a real letdown. By the time we were finally served, we had been waiting for over an hour, and nobody apologised. I’ve had far better experiences for half the price. Unless things improve, I’d give it a miss.'}
};
const COACH=[
 ['A strong adjective (breathtaking, stunning, delicious…)',/\b(breathtaking|stunning|gorgeous|amazing|fantastic|superb|outstanding|excellent|delicious|fascinating|unforgettable|incredible|magnificent|spotless|freezing|scorching|awful|dreadful|terrible|filthy|exhausting|exhausted|huge|enormous|tiny|packed|hilarious|astonishing|disgusting|adorable|wonderful|brilliant|perfect|overpriced|overrated|charming|mouth-watering)\b/i,'Replace “good” or “nice” with a strong adjective.'],
 ['A comparative or superlative',/\b(\w+er than|more \w+ than|less \w+ than|as \w+ as|the (best|worst|most|least)\b|the (?!rest\b|west\b|test\b|guest\b|request\b|interest\b|forest\b)\w+est\b)/i,'Compare: “far better than…”, “the best … I’ve ever…”.'],
 ['The past simple (was, went, saw, -ed…)',/\b(was|were|went|saw|took|ate|did|didn['’]t|wasn['’]t|weren['’]t|felt|got|bought|found|spent|left|came|made|told|gave|thought|\w{3,}ed)\b/i,'Tell what happened: “We went on a Tuesday…”.'],
 ['The present perfect (I’ve been, I’ve never…)',/\b(have|has|['’]ve|haven['’]t|hasn['’]t)\s+(never\s+|ever\s+|just\s+|already\s+|not\s+|always\s+)?(been|seen|had|eaten|tried|visited|tasted|stayed|done|gone|met|taken|found|enjoyed|loved|experienced|felt|heard|travelled|traveled|known|waited|walked|ridden|come)\b/i,'Add an experience: “I’ve never seen…” / “It’s the best … I’ve ever had.”'],
 ['B2 bonus: past continuous or past perfect',/\b(was|were)\s+(?!(amazing|interesting|stunning|charming|disappointing|boring|exhausting|fascinating|breathtaking|frustrating|annoying|relaxing|surprising|thrilling|exciting|refreshing|nothing|something|everything|amusing|confusing|welcoming|missing|outstanding|appealing|inviting|terrifying|astonishing|mouth-watering|worth)\b)\w+ing\b|\b(had|['’]d)\s+(already\s+|never\s+|just\s+)?(been|gone|seen|taken|left|eaten|done|known|come|made|found|run|sold|booked|\w+ed)\b/i,'“While we were waiting, …” / “By the time we arrived, it had…”'],
 ['An adverb (incredibly, quickly, unfortunately…)',/\b(?!(friendly|lovely|lively|only|family|early|ugly|silly|daily|costly|chilly|holy|reply|july|italy|apply|supply|elderly|belly|jelly|rally|lonely|likely|sly|curly|hilly|smelly|bubbly|homely|weekly|monthly|yearly|nightly|deadly|orderly)\b)\w{3,}ly\b|\bwell\b/i,'“incredibly fresh”, “they served us quickly”, “Unfortunately, …”.'],
 ['A contrast connector (but, although, however, despite…)',/\b(but|although|even though|though|however|despite|in spite of|whereas|on the other hand)\b/i,'Balance your opinion: “Although…, …” / “However, …”.'],
 ['A tip or a recommendation',/\b(recommend|must-see|must see|worth|don['’]t miss|skip|give it a miss|go early|book|tip|next time|go back|avoid|bring|make sure)\b/i,'Help the next traveller: “Tip: book ahead.”']
];
function words(t){return (t.trim().match(/\S+/g)||[]).length}
function coachHTML(t,mode){const res=COACH.map(c=>({c,ok:c[1].test(t)})),n=res.filter(r=>r.ok).length,w=words(t),tgt=mode==='forum'?[80,150]:[20,60];
  const wl=w<tgt[0]?`✏️ ${w} words · aim for ${tgt[0]}–${tgt[1]}`:w>tgt[1]?`✂️ ${w} words · a little long (aim for ${tgt[0]}–${tgt[1]})`:`✅ ${w} words · perfect length`;
  const miss=res.find(r=>!r.ok);
  return `<h4>🧑‍🏫 Review coach · ${n} / ${COACH.length}</h4><div class="meter"><i style="width:${n/COACH.length*100}%"></i></div><p class="small">${wl}</p><ul>${res.map(r=>`<li class="${r.ok?'ok':''}">${r.ok?'✅':'⬜'} ${esc(r.c[0])}</li>`).join('')}</ul>${miss&&t.trim()?`<p class="tip">💡 Next: ${esc(miss.c[2])}</p>`:''}`;}
const starsTxt=n=>'★'.repeat(n)+'☆'.repeat(5-n);
function previewHTML(d,opts={}){const p=placeById(d.place)||PLACES[0],kind=p.kind;
  if(d.mode==='forum'){const subs=SUBS[kind]||SUBS.see;
    return `<div class="fcard"><div class="rc-place">${p.emo} <b>${esc(p.name)}</b> · ${esc(p.area)}</div><div class="rc-top"><div class="rc-av" style="background:#00aa6c">V</div><div><div class="rc-name">Valérie <span class="rc-meta">· France · ${opts.count||1} contribution${(opts.count||1)>1?'s':''}</span></div></div></div>
     <div class="bubbles">${'●'.repeat(d.stars||0)}${'○'.repeat(5-(d.stars||0))}</div><div class="ft">${esc(d.title||'Your title…')}</div><div class="fm">Visited ${esc(d.date||'')} · ${esc(d.trip||'')}</div>
     <div class="rc-text" style="margin-top:8px">${esc(d.text||'')}</div><div class="fsub">${subs.map(s=>`<div>${esc(s)} <span>${'●'.repeat((d.sub||{})[s]||0)}${'○'.repeat(5-((d.sub||{})[s]||0))}</span></div>`).join('')}</div>
     <div class="helpful">👍 Helpful · 🔗 Share · Written ${opts.when||'today'} · <i>Simulation for learning</i></div></div>`}
  const attrs=kind==='eat'?['Dine in','Price per person: '+(['','$1–10','$10–20','$20–30','$30–50','$50–100'][Math.max(1,Math.min(5,(d.stars||3)))])]:kind==='hotel'?['Trip type: '+(d.trip||'Holiday'),'Rooms','Service']:['Wait time: 10–30 min','Visited on a weekday'];
  return `<div class="rcard"><div class="rc-place">${p.emo} <b>${esc(p.name)}</b> · ${esc(p.area)}</div><div class="rc-top"><div class="rc-av">V</div><div><div class="rc-name">Valérie</div><div class="rc-meta">Local traveller · ${opts.count||1} review${(opts.count||1)>1?'s':''} · 📷 2 photos</div></div></div>
   <div class="rc-stars">${starsTxt(d.stars||0)}<span>${opts.when||'Just now'}</span></div><div class="rc-text">${esc(d.text||'')}</div>
   <div class="rc-attrs">${attrs.map(a=>`<span>${esc(a)}</span>`).join('')}</div><div class="rc-actions"><span>👍 Like</span><span>↗ Share</span><span style="margin-left:auto;font-style:italic">Simulation</span></div></div>`}
function renderComposer(){const d=S.draft;document.body.classList.toggle('forum',d.mode==='forum');
  $$('#rv-mode [data-mode]').forEach(b=>b.classList.toggle('active',b.dataset.mode===d.mode));
  $('#rv-stars').innerHTML=[1,2,3,4,5].map(n=>`<button class="${(d.stars||0)>=n?'on':''}" data-rs="${n}" aria-label="${n} stars">★</button>`).join('');
  const kind=(placeById(d.place)||{}).kind||'see';$('#rv-sub').innerHTML=(SUBS[kind]||SUBS.see).map(s=>`<div>${esc(s)} <span>${[1,2,3,4,5].map(n=>`<button class="${((d.sub||{})[s]||0)>=n?'on':''}" data-sub="${esc(s)}|${n}">●</button>`).join('')}</span></div>`).join('');
  $('#rv-preview').innerHTML=previewHTML(d,{count:S.reviews.length+1});$('#coach').innerHTML=coachHTML(d.text||'',d.mode);}
$('#rv-mode').addEventListener('click',e=>{const b=e.target.closest('[data-mode]');if(b){S.draft.mode=b.dataset.mode;save();renderComposer()}});
$('#rv-stars').addEventListener('click',e=>{const b=e.target.closest('[data-rs]');if(b){S.draft.stars=+b.dataset.rs;save();renderComposer()}});
$('#rv-sub').addEventListener('click',e=>{const b=e.target.closest('[data-sub]');if(!b)return;const [k,n]=b.dataset.sub.split('|');S.draft.sub=S.draft.sub||{};S.draft.sub[k]=+n;save();renderComposer()});
$('#rv-place').onchange=e=>{S.draft.place=e.target.value;save();renderComposer()};
const rvField=(sel,key)=>{$(sel).addEventListener('input',e=>{S.draft[key]=e.target.value;save();$('#rv-preview').innerHTML=previewHTML(S.draft,{count:S.reviews.length+1});$('#coach').innerHTML=coachHTML(S.draft.text||'',S.draft.mode)})};
rvField('#rv-text','text');rvField('#rv-title','title');rvField('#rv-trip','trip');rvField('#rv-date','date');
$('#rv-starter').innerHTML='<option value="">✨ Insert a starter model…</option>'+[5,3,1].map(n=>['b1','b2'].map(l=>`<option value="${n}|${l}">${'⭐'.repeat(n)} · ${l.toUpperCase()} model</option>`).join('')).join('');
$('#rv-starter').onchange=e=>{if(!e.target.value)return;const [n,l]=e.target.value.split('|');const p=placeById(S.draft.place)||PLACES[0];
  if(S.draft.text&&S.draft.text.trim()&&!confirm('Replace your text with the model? (You can then change it to make it yours.)')){e.target.value='';return}
  S.draft.text=STARTERS[n][l].replace('{name}',p.name);S.draft.stars=+n;if(!S.draft.title)S.draft.title=n==5?'Worth every minute!':n==3?'Good, but not perfect':'A real letdown';$('#rv-text').value=S.draft.text;$('#rv-title').value=S.draft.title;e.target.value='';save();renderComposer();toast('✨ Model inserted: now change at least three things to make it yours!')};
$('#rv-listen').onclick=()=>say(($('#rv-title').value&&S.draft.mode==='forum'?$('#rv-title').value+'. ':'')+$('#rv-text').value);
$('#rv-clear').onclick=()=>{if(!confirm('Clear your review?'))return;S.draft.text='';S.draft.title='';$('#rv-text').value='';$('#rv-title').value='';save();renderComposer()};
$('#rv-copy').onclick=()=>{const p=placeById(S.draft.place);copyText((S.draft.mode==='forum'&&S.draft.title?S.draft.title+'\n':'')+starsTxt(S.draft.stars||0)+' · '+(p?p.name:'')+'\n'+(S.draft.text||''))};
$('#rv-post').onclick=()=>{const d=S.draft;if(!d.stars){toast('⭐ Choose a rating first.');return}if(words(d.text||'')<12){toast('✏️ Write a little more (at least 12 words).');return}
  const n=COACH.filter(c=>c[1].test(d.text)).length;S.reviews.unshift({...JSON.parse(JSON.stringify(d)),ts:Date.now(),coach:n});save();renderWall();updateProgress();toast(`📌 Posted! Coach score: ${n} / ${COACH.length}`);document.getElementById('wall').scrollIntoView({behavior:'smooth',block:'center'})};
function renderWall(){$('#review-count').textContent='⭐ My reviews · '+S.reviews.length;
  $('#wall').innerHTML=S.reviews.length?S.reviews.map((r,i)=>`<div><button class="del" data-delr="${i}" title="Delete">✕</button>${previewHTML(r,{count:S.reviews.length-i,when:new Date(r.ts).toLocaleDateString('en-US',{month:'short',day:'numeric'})})}<p class="small">🧑‍🏫 Coach: ${r.coach} / ${COACH.length}</p></div>`).join(''):'<p class="small">Your posted reviews will appear here.</p>'}
$('#wall').addEventListener('click',e=>{const b=e.target.closest('[data-delr]');if(b&&confirm('Delete this review?')){S.reviews.splice(+b.dataset.delr,1);save();renderWall();updateProgress()}});
function initComposer(){$('#rv-date').innerHTML=monthsList().map(m=>`<option>${m}</option>`).join('');if(!S.draft.date)S.draft.date=monthsList()[3];$('#rv-date').value=S.draft.date;
  $('#rv-text').value=S.draft.text||'';$('#rv-title').value=S.draft.title||'';$('#rv-trip').value=S.draft.trip||'Couple';fillReviewPlaces();renderWall()}

/* =========================================================
   13 · COMPLAINT DESK
   ========================================================= */
const CHAN={speak:'🗣️ Speak to the staff now',post:'⭐ Write a public review',email:'✉️ Formal email to the manager'};
const CHANNEL=[
 ['Your soup arrives with bacon, and you told the server you don’t eat meat.','speak','Tell the server now, politely: they can fix it immediately.'],
 ['You loved a small café in North Beach and want to help other travellers find it.','post','A public review is perfect to share a hidden gem.'],
 ['After check-out, you see an $80 “resort fee” on your credit card that nobody mentioned.','email','You need a written record and a refund: a formal email with your booking reference.'],
 ['It’s 10 p.m. and your hotel room is next to a very noisy ice machine.','speak','Call the front desk now: they may move you to another room tonight.'],
 ['A bay cruise was cancelled, and the company refused to refund you on the phone.','email','Put it in writing: dates, booking reference, what they told you, and what you want.'],
 ['The museum was great, but the café was overpriced.','post','A small, balanced point: perfect for a public review.'],
 ['Your restaurant check includes two drinks you didn’t order.','speak','Ask politely before you pay: “I think there’s a mistake on the check.”'],
 ['A tour guide was rude to your group, and you think the company should know.','email','A review is possible too, but the company can only act if you write to them with the date and the details.'],
 ['You had a perfect stay and want to thank the concierge by name.','post','Managers read reviews: naming great staff really helps them.'],
 ['As you leave the rental shop, you notice your bike’s brakes don’t work properly.','speak','Safety first: go back and tell them immediately!']
];
let ch={list:[],i:0,score:0,answered:false};
function chStart(){ch={list:shuffle(CHANNEL),i:0,score:0,answered:false};chDraw()}
function chDraw(){if(ch.i>=ch.list.length){const best=ch.score>(S.games.channel||0);if(best)S.games.channel=ch.score;save();updateProgress();$('#ch-box').innerHTML=`<p class="dish">🏁 ${ch.score} / ${ch.list.length}</p><p>${ch.score>=8?'Excellent judgement!':'Read the explanations and try again!'}</p>`;$('#ch-stat').textContent=`Score: ${ch.score} · done`;return}
  const c=ch.list[ch.i];ch.answered=false;$('#ch-stat').textContent=`Score: ${ch.score} · ${ch.i+1} / ${ch.list.length}`;
  $('#ch-box').innerHTML=`<p class="dish">${esc(c[0])}</p><div class="det-btns">${Object.keys(CHAN).map(k=>`<button class="${k==='speak'?'det-ask':k==='post'?'det-yes':'det-no'}" data-ch="${k}">${CHAN[k]}</button>`).join('')}</div><div id="ch-fb"></div>`}
$('#ch-box').addEventListener('click',e=>{const b=e.target.closest('[data-ch]');if(!b||ch.answered)return;ch.answered=true;const c=ch.list[ch.i],ok=b.dataset.ch===c[1];if(ok)ch.score++;
  $('#ch-fb').innerHTML=`<div class="det-fb">${ok?'✅ Yes!':'✕ Best first step: '+CHAN[c[1]]+'.'} ${esc(c[2])}</div><div class="actions" style="margin-top:8px"><button class="primary-btn" id="ch-next">Next ▶</button></div>`;$('#ch-next').onclick=()=>{ch.i++;chDraw()};$('#ch-stat').textContent=`Score: ${ch.score} · ${ch.i+1} / ${ch.list.length}`});
$('#ch-start').onclick=chStart;

/* ---------- tone tuner ---------- */
const SLOT_LBL={subject:'SUBJECT LINE',greeting:'GREETING',opening:'① WHY YOU ARE WRITING',problem:'② WHAT HAPPENED',impact:'③ THE IMPACT',request:'④ WHAT YOU WANT',closing:'⑤ CLOSING'};
const GREET=[['Dear Sir or Madam,','ok','Formal and safe when you don’t know the name.'],['Hi guys,','casual','Far too casual for a complaint.'],['To whoever is responsible for this mess,','angry','Aggressive from the first line: the reader becomes defensive.']];
const CLOSE=[['I look forward to hearing from you.\n\nKind regards,\nValérie','ok','Polite, modern and firm: it shows you expect an answer.'],['Cheers!\nV','casual','Too casual: it doesn’t sound serious.'],['I’m waiting.\nV.','angry','Sounds threatening and cold.']];
const EMAILS=[
 {id:'fee',title:'🏨 A hidden hotel fee',to:'guestrelations@unionsquaregrand.example',brief:'You stayed at <b>The Union Square Grand</b> (a fictional hotel) from 3 to 17 December, room 512, booking ref. USG-48213. After check-out, you saw a “destination fee” of $35 per night ($490 in total) on your card. It was not shown when you booked.',
  subject:[['Unexpected charge after my stay (Booking ref. USG-48213)','ok','Clear, factual, with a reference: easy to find and process.'],['YOU STOLE MY MONEY!!!','angry','Capitals and “!!!” = shouting. It will be ignored or escalated badly.'],['hey, quick question about money','casual','Vague and too casual: the manager doesn’t know what it’s about.']],
  opening:[['I am writing regarding my stay at your hotel from 3 to 17 December (room 512).','ok','Purpose + dates + room number: perfect.'],['So I was at your hotel a while ago.','casual','Too vague: which dates? which room?'],['I have never been treated so badly in my life.','angry','Emotional exaggeration: no facts.']],
  problem:[['After checking out, I noticed that I had been charged a “destination fee” of $35 per night, $490 in total. Unfortunately, this fee was not shown when I made my booking.','ok','Facts, numbers, past perfect passive (had been charged) and a softener.'],['You charged me a ridiculous fee that nobody told me about. It’s a scam.','angry','Accusing words (“scam”, “ridiculous”) make the reader defensive.'],['There’s some weird fee on my card, not sure what it is lol.','casual','Not precise, and “lol” is not appropriate.']],
  impact:[['As a result, my final bill was considerably higher than the price I had agreed to.','ok','A formal connector + a clear consequence.'],['Thanks to you, my holiday budget is ruined.','angry','Sarcasm doesn’t help.'],['Kind of annoying, you know?','casual','Too informal and weak.']],
  request:[['I would be grateful if you could refund this charge, or explain why it was not included in the original price.','ok','Indirect, polite and specific: exactly what you want.'],['Refund me immediately or I will destroy you in reviews.','angry','A threat: they may refuse to cooperate.'],['Can you maybe sort it out whenever?','casual','No clear request, no urgency.']]},
 {id:'cruise',title:'⛴️ A cancelled bay cruise',to:'bookings@baybreezecruises.example',brief:'You booked two tickets ($78 in total) with <b>Bay Breeze Cruises</b> (a fictional company) for the sunset cruise on 9 December, booking ref. BB-7731. The cruise was cancelled one hour before departure because of “technical problems”. On the phone, they offered only a voucher valid for 30 days, but you are flying home on 17 December.',
  subject:[['Refund request: cancelled sunset cruise on 9 December (Ref. BB-7731)','ok','Precise: what, when, reference.'],['Worst company ever','angry','An insult is not a subject line.'],['cruise thing','casual','Too vague.']],
  opening:[['I am writing about the sunset cruise I had booked for 9 December (two tickets, ref. BB-7731).','ok','Clear purpose and booking details.'],['Your cruise was a joke.','angry','Emotional and vague.'],['Hello, it’s me, the lady from the phone yesterday.','casual','They don’t know who you are: give the reference.']],
  problem:[['Unfortunately, the cruise was cancelled one hour before departure due to technical problems. When I called your office, I was told that only a voucher could be offered.','ok','Facts in the past + passive (was cancelled, I was told).'],['You cancelled at the last minute and your staff were useless on the phone.','angry','Attacks the staff instead of describing the facts.'],['So the boat didn’t go and the guy on the phone said voucher.','casual','Too informal and unclear.']],
  impact:[['As I am returning to France on 17 December, I will not be able to use a voucher valid for 30 days.','ok','A logical reason why the solution doesn’t work.'],['Your voucher is completely worthless.','angry','Insulting, and it doesn’t explain why.'],['I’m going home soon so yeah.','casual','Not clear enough.']],
  request:[['I would therefore appreciate a full refund of $78 to the card I used for the booking.','ok','Firm, polite, specific amount and method.'],['Give me my money back now.','angry','An order, not a request.'],['Maybe you could do something?','casual','Too vague: what exactly do you want?']]},
 {id:'bacon',title:'🥓 Bacon in the “vegetarian” soup',to:'manager@pierseven.example',brief:'On 11 December at <b>Pier Seven Seafood Grill</b> (a fictional restaurant), you ordered the “vegetarian” vegetable soup and told the server you don’t eat meat. After eating half, you found pieces of bacon. The server said “It’s only a little bacon” and you were charged full price.',
  subject:[['Incorrect menu information and service on 11 December','ok','Neutral, factual, dated.'],['DISGUSTING!!!','angry','Shouting: it won’t be taken seriously.'],['about my soup','casual','Too vague.']],
  opening:[['I am writing about my lunch at your restaurant on 11 December, at around 1 p.m.','ok','Purpose + date + time.'],['Your restaurant is a disgrace.','angry','An insult, no facts.'],['Hey, I ate at your place last week.','casual','Too casual and vague.']],
  problem:[['I ordered the vegetable soup, which is described as vegetarian on your menu, and I informed the server that I do not eat meat. Unfortunately, after eating half of it, I found several pieces of bacon. When I mentioned this, I was told that it was “only a little bacon”.','ok','Precise facts, quotation, past simple and passive.'],['You lied on your menu and your waiter laughed at me.','angry','Accusation and exaggeration.'],['There was bacon lol, and the waiter didn’t care.','casual','Too informal.']],
  impact:[['This was very upsetting, as I do not eat meat, and I was nevertheless charged the full price.','ok','Explains the impact calmly, with a formal connector.'],['I will never recover from this.','angry','Exaggeration reduces your credibility.'],['Not cool.','casual','Far too short and informal.']],
  request:[['I would be grateful if you could refund the cost of the soup and check the information on your menu, so that this does not happen to other customers.','ok','A clear request + a constructive suggestion.'],['I demand compensation for my suffering.','angry','Disproportionate.'],['Maybe change the soup?','casual','Unclear request.']]},
 {id:'bike',title:'🚲 A rental bike with bad brakes',to:'info@goldenwheels.example',brief:'On 8 December you rented a bike from <b>Golden Wheels Bike Rental</b> (a fictional shop) to ride across the Golden Gate Bridge to Sausalito (order no. GW-2290, $55). On the descent to Sausalito, the brakes were very weak. Back at the shop, they refused to check the bike or give any refund.',
  subject:[['Safety issue with a rental bike on 8 December (Order GW-2290)','ok','Clear: safety + date + order number.'],['You almost killed me!!!','angry','Dramatic and shouted.'],['bike problem','casual','Too vague.']],
  opening:[['I am writing to report a safety problem with the bike I rented from your shop on 8 December (order no. GW-2290).','ok','Purpose, date, order number.'],['I can’t believe you rent bikes like that.','angry','Emotional, no facts.'],['So I rented a bike from you guys.','casual','Too casual.']],
  problem:[['While I was riding down to Sausalito, I noticed that the brakes were extremely weak, and I had to stop several times to avoid an accident. When I returned the bike, your staff refused to check it.','ok','Past continuous + past simple, precise facts.'],['Your brakes are garbage and your staff don’t care about anything.','angry','Insulting language.'],['The brakes were kind of bad and nobody wanted to look.','casual','Too vague and informal.']],
  impact:[['As a result, the ride was stressful and potentially dangerous.','ok','Calm, factual consequence.'],['I nearly died because of you.','angry','Exaggerated and accusing.'],['It wasn’t super fun.','casual','Too weak for a safety issue.']],
  request:[['I would appreciate a partial refund, and I would strongly recommend that the bike be checked before it is rented again.','ok','Polite request + a firm safety recommendation (formal subjunctive “be checked”).'],['Pay me back and fix your bikes, or else.','angry','A threat.'],['Could you maybe look at the bike sometime?','casual','No clear request.']]}
];
EMAILS.forEach(m=>{m.greeting=GREET;m.closing=CLOSE;});
const SLOTS_E=['subject','greeting','opening','problem','impact','request','closing'];
let emSel=EMAILS[0].id,emPick={};
function renderEmail(){const m=EMAILS.find(x=>x.id===emSel);emPick=S.emails['pick_'+m.id]||{};
  $('#em-brief').innerHTML='📋 <b>The situation:</b> '+m.brief;
  $('#em-slots').innerHTML=SLOTS_E.map(k=>{const order=shuffle(m[k].map((o,i)=>i));return `<div class="slot"><h5>${SLOT_LBL[k]}</h5><div class="opts">${order.map(i=>`<button class="opt${emPick[k]===i?(m[k][i][1]==='ok'?' right':' wrong'):''}" data-em="${k}|${i}">${esc(m[k][i][0]).replace(/\n/g,'<br>')}</button>`).join('')}</div><p class="why small">${emPick[k]!=null?(m[k][emPick[k]][1]==='ok'?'✅ ':'✕ '+(m[k][emPick[k]][1]==='angry'?'😡 Too angry. ':'😎 Too casual. '))+esc(m[k][emPick[k]][2]):''}</p></div>`}).join('');
  emPreview()}
function emText(m){const g=k=>emPick[k]!=null?m[k][emPick[k]][0]:null;return {subj:g('subject'),body:[g('greeting'),'',[g('opening'),g('problem')].filter(Boolean).join(' '),'',[g('impact'),g('request')].filter(Boolean).join(' '),'',g('closing')]}}
function emPreview(){const m=EMAILS.find(x=>x.id===emSel),t=emText(m);
  const gap=s=>`<span class="gap">[${s}]</span>`;
  const body=[emPick.greeting!=null?esc(t.body[0]):gap('greeting'),'',[emPick.opening!=null?esc(m.opening[emPick.opening][0]):gap('why you are writing'),emPick.problem!=null?esc(m.problem[emPick.problem][0]):gap('what happened')].join(' '),'',[emPick.impact!=null?esc(m.impact[emPick.impact][0]):gap('the impact'),emPick.request!=null?esc(m.request[emPick.request][0]):gap('what you want')].join(' '),'',emPick.closing!=null?esc(m.closing[emPick.closing][0]):gap('closing')].join('\n');
  $('#em-preview').innerHTML=`<div class="mh"><div><b>From:</b> Valérie</div><div><b>To:</b> ${esc(m.to)}</div><div><b>Subject:</b> ${t.subj?esc(t.subj):gap('subject')}</div></div><div class="mb">${body}</div>`;
  const allOk=SLOTS_E.every(k=>emPick[k]!=null&&m[k][emPick[k]][1]==='ok');
  if(allOk&&!S.emails[m.id]){S.emails[m.id]=true;save();toast('✉️ Email ready to send: firm, factual and polite!');updateProgress()}}
$('#em-slots').addEventListener('click',e=>{const b=e.target.closest('[data-em]');if(!b)return;const [k,i]=b.dataset.em.split('|');const m=EMAILS.find(x=>x.id===emSel);emPick[k]=+i;S.emails['pick_'+m.id]=emPick;save();
  const box=b.closest('.slot');box.querySelectorAll('.opt').forEach(x=>x.classList.remove('right','wrong'));const o=m[k][+i];b.classList.add(o[1]==='ok'?'right':'wrong');
  box.querySelector('.why').innerHTML=(o[1]==='ok'?'✅ ':'✕ '+(o[1]==='angry'?'😡 Too angry. ':'😎 Too casual. '))+esc(o[2]);emPreview()});
$('#em-scen').innerHTML=EMAILS.map(m=>`<option value="${m.id}">${m.title}</option>`).join('');
$('#em-scen').onchange=e=>{emSel=e.target.value;renderEmail()};
$('#em-copy').onclick=()=>{const m=EMAILS.find(x=>x.id===emSel),t=emText(m);copyText('Subject: '+(t.subj||'')+'\n\n'+t.body.filter(x=>x!==null).join('\n'))};
$('#em-listen').onclick=()=>{const m=EMAILS.find(x=>x.id===emSel),t=emText(m);say(t.body.filter(Boolean).join(' ').replace(/\n/g,' '))};
/* own email coach */
const FCOACH=[
 ['A formal greeting (Dear …,)',t=>/^\s*dear\s/im.test(t)],
 ['Your purpose: “I am writing to / about / regarding…”',t=>/\bI am writing\b/i.test(t)],
 ['Precise facts: a date, a number or a reference',t=>/\b\d{1,2}\s+(January|February|March|April|May|June|July|August|September|October|November|December)\b|\b(January|February|March|April|May|June|July|August|September|October|November|December)\s+\d{1,2}\b|\bref(erence)?\b|\border\b|\$\s?\d+|\b\d{3,}\b/i.test(t)],
 ['A softener (Unfortunately, I was disappointed to…)',t=>/\b(unfortunately|I am afraid|I[’']m afraid|disappointed|it seems|regrettably|sadly)\b/i.test(t)],
 ['A past perfect or a passive (had been, was charged, I was told…)',t=>/\b(had been|had not been|hadn[’']t been|was charged|were charged|was told|were told|was cancelled|was canceled|had \w+ed|had (already|not|never))\b/i.test(t)],
 ['A polite request (I would be grateful if you could…)',t=>/\b(I would be grateful|I would appreciate|could you please|I would like to request|would it be possible|I would therefore)\b/i.test(t)],
 ['“I look forward to hearing from you.”',t=>/\blook forward to hearing\b/i.test(t)],
 ['A formal closing (Kind regards, Yours sincerely…)',t=>/\b(kind regards|best regards|yours sincerely|yours faithfully|sincerely)\b/i.test(t)],
 ['No contractions (I am, not I’m)',t=>t.trim().length>20&&!/\b\w+[’'](t|re|ve|ll|d|m)\b/i.test(t)],
 ['No shouting (no CAPITALS, no “!!”)',t=>t.trim().length>20&&!/\b[A-Z]{5,}\b|!!/.test(t)]
];
function fcoach(){const t=$('#own-mail').value,s=$('#own-subj').value,res=FCOACH.map(c=>({c,ok:c[1](t)})),subjOk=s.trim().length>8&&!/[A-Z]{5,}|!!/.test(s),n=res.filter(r=>r.ok).length+(subjOk?1:0),tot=FCOACH.length+1;
  S.emails.own={subj:s,text:t,score:n};save();
  $('#fcoach').innerHTML=`<h4>🧑‍🏫 Formal coach · ${n} / ${tot}</h4><div class="meter"><i style="width:${n/tot*100}%"></i></div><ul><li class="${subjOk?'ok':''}">${subjOk?'✅':'⬜'} A clear subject line</li>${res.map(r=>`<li class="${r.ok?'ok':''}">${r.ok?'✅':'⬜'} ${esc(r.c[0])}</li>`).join('')}</ul><p class="small">${words(t)} words · aim for 120–200.</p>`;updateProgress()}
$('#own-mail').addEventListener('input',fcoach);$('#own-subj').addEventListener('input',fcoach);

/* =========================================================
   14 · ROLE-PLAY STUDIO
   ========================================================= */
const RP=[
 {id:'ranger',icon:'🏝️',title:'Chat with the ranger',where:'The dock at Alcatraz, waiting for the ferry back',you:['Say how your visit was, with a strong adjective.','Give one detail in the past simple.','Compare it with another place you’ve visited (present perfect).','Ask an indirect question: what the Night Tour is like.'],trainer:['Be a chatty park ranger.','Ask: “What was your favourite part?”'],twist:'The ranger asks: “Would you recommend it to a friend who gets seasick?” Give a balanced answer.',
  phrases:['It was absolutely fascinating.','The highlight was…','I’ve visited a few prisons, but never one like this.','Could you tell me what the Night Tour is like?'],
  b1:[['Ranger','So, how was your visit?'],['You','It was fascinating! The audio tour was really vivid.'],['Ranger','What was your favourite part?'],['You','The cells in Cellblock D. They were so small!'],['Ranger','Would you recommend it to a friend who gets seasick?'],['You','Yes, but the ferry was a bit choppy, so I’d tell them to sit outside.']],
  b2:[['Ranger','So, how did you like the island?'],['You','Honestly, it was one of the most powerful visits I’ve ever made. I’ve been to a couple of castle prisons in France, but nothing quite like this.'],['Ranger','What stood out for you?'],['You','Listening to the former guards while we were walking through Cellblock D. It gave me goosebumps. Could you tell me what the Night Tour is like?'],['Ranger','It’s spookier, and you see the city lights.'],['You','I’d recommend it to anyone, even a friend who gets seasick, as long as they sit outside at the back of the ferry.']]},
 {id:'concierge',icon:'🛎️',title:'Tell the concierge about your disaster',where:'Your hotel lobby, after the windy bridge walk',you:['Tell the story with the past continuous and the past simple.','Use the past perfect: what had happened before.','Express a regret with should have.','Ask for a better plan for tomorrow (indirect question).'],trainer:['Be a sympathetic concierge.','Suggest a plan for tomorrow.'],twist:'The concierge says: “Oh no! Didn’t you see my note about the wind? I left it in your room.” React!',
  phrases:['We were walking across the bridge when…','By the time we got to the middle, the fog had…','We should have checked the forecast.','Do you know what the weather will be like tomorrow?'],
  b1:[['Concierge','Welcome back! How was the bridge?'],['You','Terrible! We were walking across it when the wind blew my hat into the bay!'],['Concierge','Oh no! Didn’t you see my note about the wind?'],['You','No, I didn’t! We should have checked the forecast. What do you suggest for tomorrow?'],['Concierge','Tomorrow will be calm and sunny in the morning.'],['You','Perfect. We’ll try again in the morning, then.']],
  b2:[['Concierge','Welcome back! How was the bridge?'],['You','Well, it’s a story! We were halfway across when a huge gust blew my hat into the bay, and by then the fog had completely hidden the towers.'],['Concierge','Oh dear! Didn’t you see my note about the wind? I left it on your desk.'],['You','I’m afraid I didn’t! I really should have read it. Do you know whether tomorrow morning will be any calmer?'],['Concierge','Much calmer, and clear until about eleven.'],['You','In that case, we’ll go as soon as we’ve had breakfast.']]},
 {id:'manager',icon:'🍽️',title:'Honest feedback to the restaurant manager',where:'The door of a seafood restaurant',you:['Thank the manager and praise one dish precisely.','Mention one problem politely (although / however).','Suggest an improvement.','React to the manager’s offer.'],trainer:['Be a manager who really wants feedback.','Ask: “Is there anything we could do better?”'],twist:'The manager offers you a free dessert next time. Accept graciously (even though you leave in two days).',
  phrases:['The halibut was perfectly cooked.','Although the food was excellent, …','If I could suggest one thing…','That’s very kind of you.'],
  b1:[['Manager','Thank you for coming! Did you enjoy your meal?'],['You','Yes, very much. The halibut was perfectly cooked.'],['Manager','Is there anything we could do better?'],['You','Well, the service was a bit slow. We waited forty minutes for the check.'],['Manager','I’m sorry. Next time, dessert is on us!'],['You','That’s very kind of you, thank you!']],
  b2:[['Manager','Thanks so much for coming in! How was everything?'],['You','The food was outstanding: the halibut was cooked to perfection. Since you ask, though, the service was rather slow towards the end.'],['Manager','I really appreciate you telling me. How long did you wait?'],['You','About forty minutes for the check. If I could suggest one thing, maybe an extra server on Friday nights?'],['Manager','Great idea. And please, next time, dessert’s on us.'],['You','That’s very kind. We’re leaving on Sunday, but I’ll mention it in my review!']]},
 {id:'checkout',icon:'🧾',title:'A mistake on the bill',where:'The front desk on your last morning',you:['Say how your stay was (positive + one negative).','Point out a mistake on the bill politely.','Explain what happened (past simple).','Ask for a request: luggage, taxi or receipt.'],trainer:['Be a receptionist.','Check the bill slowly.'],twist:'The receptionist says: “The sensor shows you moved a bottle in the minibar.” Explain that you only moved it to make space for your water.',
  phrases:['I think there’s a mistake on the bill.','I didn’t use the minibar at all.','I only moved it to make space for…','Could you take it off, please?'],
  b1:[['Receptionist','How was your stay?'],['You','Lovely, thank you. The room was quiet. I think there’s a mistake on the bill: I didn’t use the minibar.'],['Receptionist','The sensor shows you moved a bottle.'],['You','Yes, I moved it to make space for my water, but I didn’t drink it.'],['Receptionist','No problem, I’ll remove it.'],['You','Thank you. Could you call me a taxi to the airport, please?']],
  b2:[['Receptionist','Good morning! How was your stay?'],['You','Wonderful overall, thank you. Just one thing: I think there might be a mistake on the bill. There’s a minibar charge, but I didn’t use it.'],['Receptionist','Hmm, the sensor shows that a bottle was moved.'],['You','Ah, that explains it! I moved it to make room for my own water, but I didn’t open it.'],['Receptionist','That happens a lot. I’ve taken it off.'],['You','Thank you so much. Would it be possible to hold my luggage until three?']]},
 {id:'bar',icon:'🍸',title:'Compare notes with another traveller',where:'The hotel bar, in the evening',you:['Ask: “Have you been to…?”','Compare two places (comparatives, superlatives).','Tell a short story about one visit.','Disagree politely about one place.'],trainer:['Be a traveller from Australia.','Have different opinions!'],twist:'The traveller absolutely loved a place you found disappointing. Disagree politely: “I can see why, but…”',
  phrases:['Have you been to … yet?','It was far better than…','I can see why you liked it, but…','The best thing I’ve done so far is…'],
  b1:[['Traveller','Have you been to Twin Peaks yet?'],['You','Yes, we went on Thursday, but it was very foggy. We didn’t see anything!'],['Traveller','Oh, I loved it! It was the best view of the trip.'],['You','I can see why, but for me, Lands End was better.'],['Traveller','I haven’t been there yet.'],['You','You should go! It’s more beautiful than Twin Peaks, and it’s quieter.']],
  b2:[['Traveller','Have you made it up to Twin Peaks yet?'],['You','We tried on Thursday, but by the time we reached the top, the fog had swallowed everything.'],['Traveller','Really? I went yesterday and it was the most spectacular view I’ve ever seen.'],['You','I can totally see why you loved it on a clear day, but honestly, Lands End was far more memorable for me.'],['Traveller','I haven’t done Lands End yet. Is it worth it?'],['You','Absolutely: it’s wilder and much less crowded. Go in the morning, before the wind picks up.']]},
 {id:'review',icon:'📞',title:'The manager calls about your 2-star review',where:'A phone call, the day after your review',you:['Explain calmly why you gave 2 stars (past, facts).','Accept the apology.','Say what would make you update your review.','Stay polite but firm: don’t delete it just because they ask.'],trainer:['Be a manager who wants the review removed.','Offer something.'],twist:'The manager offers you a free night… but you fly home tomorrow. Negotiate something better.',
  phrases:['I gave two stars because…','I appreciate your call.','I’d be happy to update my review if…','I’m afraid that doesn’t really help, as I’m leaving tomorrow.'],
  b1:[['Manager','Hello, I saw your review. I’m very sorry. Could you remove it?'],['You','I gave two stars because our room was not cleaned for two days.'],['Manager','I understand. Can we offer you a free night?'],['You','Thank you, but I’m leaving tomorrow. Could you refund one night instead?'],['Manager','Yes, we can do that.'],['You','Thank you. I’ll update my review and mention that you solved the problem.']],
  b2:[['Manager','Good afternoon. I’ve just read your review and I’m truly sorry. I was wondering if you might consider removing it?'],['You','I appreciate your call. I gave two stars because our room hadn’t been cleaned for two consecutive days, and nobody at the desk seemed concerned.'],['Manager','That’s unacceptable. Could we offer you a complimentary night?'],['You','That’s kind, but I’m afraid it doesn’t really help, as I’m flying home tomorrow. A partial refund would be more appropriate.'],['Manager','Of course. I’ll refund one night today.'],['You','Thank you. I won’t delete the review, but I’ll happily update it to say how well you handled the problem.']]},
 {id:'friend',icon:'📱',title:'Video call: your trip so far',where:'A video call with an American friend',you:['Say how long you’ve been in San Francisco (present perfect + for/since).','Tell the best moment and the worst moment.','Use at least two superlatives.','Say what you haven’t done yet.'],trainer:['Be a curious friend.','Ask lots of follow-up questions.'],twist:'Your friend asks: “What was the worst moment?” Tell a funny bad-timing story.',
  phrases:['We’ve been here for ten days.','The best thing we’ve done so far is…','The worst moment was when…','We haven’t been to … yet.'],
  b1:[['Friend','Hi! How’s San Francisco?'],['You','Amazing! We’ve been here for ten days. The best thing we’ve done is Muir Woods.'],['Friend','And the worst moment?'],['You','Twin Peaks! It was so foggy that we didn’t see anything.'],['Friend','Ha! What haven’t you done yet?'],['You','We haven’t been to Sausalito yet. We’re going on Friday.']],
  b2:[['Friend','Hey! So, how’s the trip going?'],['You','It’s been incredible. We’ve been here for ten days, and I think Muir Woods is the most peaceful place I’ve ever been to.'],['Friend','Any disasters?'],['You','Oh, plenty! The worst was Twin Peaks: we’d been looking forward to the sunset all week, and by the time we got up there, we were literally standing in a cloud.'],['Friend','Classic San Francisco! What’s left on the list?'],['You','We haven’t done Sausalito yet. We’re taking the ferry on Friday, as long as the bay isn’t too choppy.']]},
 {id:'phone',icon:'☎️',title:'Phone the cruise company',where:'Phone call to Bay Breeze Cruises (fictional)',you:['Give your name and booking reference.','Explain what happened (passive: was cancelled).','Explain why a voucher doesn’t work for you.','Make a clear, polite request and ask for confirmation by email.'],trainer:['Be a customer-service agent.','Read from a script: offer a voucher.'],twist:'The agent puts you on hold and transfers you to a supervisor. Summarise everything again in three sentences!',
  phrases:['My booking reference is…','The cruise was cancelled an hour before departure.','I’m afraid a voucher isn’t suitable, as…','Could you confirm that by email, please?'],
  b1:[['Agent','Bay Breeze Cruises, how can I help?'],['You','Hello. My booking reference is BB-7731. Our cruise was cancelled on the 9th.'],['Agent','I can offer you a voucher.'],['You','I’m sorry, but I’m going home on the 17th. I would like a refund, please.'],['Agent','Let me transfer you to my supervisor.'],['You','Thank you. Could you confirm the refund by email, please?']],
  b2:[['Agent','Bay Breeze Cruises, Megan speaking.'],['You','Good morning. I’m calling about booking BB-7731. Our sunset cruise on the 9th was cancelled an hour before departure.'],['Agent','I’m sorry about that. I can offer you a voucher valid for 30 days.'],['You','I’m afraid that isn’t suitable, as I’m flying back to France on the 17th. I’d like a full refund to my card.'],['Supervisor','Hi, I’m the supervisor. Could you summarise the issue?'],['You','Certainly. The cruise was cancelled, a voucher is useless to me, and I’m requesting a refund of $78. Could you confirm it by email?']]}
];
let rpSel=null,rpTwist=false;
function renderRP(){
  $('#rp-tabs').innerHTML=RP.map(r=>`<button class="${r.id===rpSel?'active ':''}${S.rp[r.id]?'done':''}" data-rp="${r.id}">${r.icon} ${esc(r.title)}</button>`).join('');
  $('#rp-stat').textContent=`Scenes completed: ${Object.values(S.rp).filter(Boolean).length} / ${RP.length}`;
  const r=RP.find(x=>x.id===rpSel);if(!r){$('#rp-stage').innerHTML='<p class="small">👆 Choose a scene or spin the roulette.</p>';return}
  const L=lvl(),dlg=L==='b2'?r.b2:r.b1;
  $('#rp-stage').innerHTML=`<h3 style="margin-top:0">${r.icon} ${esc(r.title)}</h3><p class="small">📍 ${esc(r.where)}</p>
   <div class="rp-grid"><div class="rp-card you"><b>🎯 YOUR MISSION</b><ul>${r.you.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>
   <div class="rp-card trainer"><b>🧑‍🏫 TRAINER</b><ul>${r.trainer.map(x=>`<li>${esc(x)}</li>`).join('')}</ul><button class="secondary" id="rp-twist">${rpTwist?'🙈 Hide the twist':'🎁 Reveal the twist (trainer only)'}</button>${rpTwist?`<div class="twist">🎁 ${esc(r.twist)}</div>`:''}</div></div>
   <p style="margin-bottom:4px"><b>🔑 Key phrases</b> (click to listen)</p><div class="phrases">${r.phrases.map(p=>`<button data-say="${esc(p)}">🔊 ${esc(p)}</button>`).join('')}</div>
   <details><summary><b>📜 Model dialogue</b> (read it after you try!)</summary><div class="tabs small-tabs"><button class="tab${L==='b1'?' active':''}" data-rplevel="b1">B1</button><button class="tab${L==='b2'?' active':''}" data-rplevel="b2">B2</button></div>
   <div class="dialogue">${dlg.map(l=>`<div class="${l[0]==='You'?'me':''}"><b>${esc(l[0].toUpperCase())}</b><p>${esc(l[1])}</p><button class="audio" data-say="${esc(l[1])}">🔊</button></div>`).join('')}</div></details>
   <div class="actions" style="margin-top:10px"><button class="primary-btn" id="rp-done">${S.rp[r.id]?'✓ Scene completed':'✓ I played this scene'}</button></div>`;
  $('#rp-twist').onclick=()=>{rpTwist=!rpTwist;renderRP()};
  $('#rp-done').onclick=()=>{S.rp[r.id]=!S.rp[r.id];save();renderRP();updateProgress();if(S.rp[r.id])toast('🎭 Bravo! Scene completed.')};
  $$('#rp-stage [data-rplevel]').forEach(b=>b.onclick=()=>{S.settings.level=b.dataset.rplevel;save();applySettings();renderRP();renderCheckout();$('#rp-stage details').open=true});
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
   15 · FIVE-STAR RUSH
   ========================================================= */
let gr={on:false,t:90,score:0,streak:0,q:null,timer:null};
const GRPOOL=EX.filter(e=>e.t==='c'||e.t==='f');
const rushStars=s=>{const n=Math.min(5,Math.floor(s/25));return '★'.repeat(n)+'☆'.repeat(5-n)};
function grNext(){const q=pick(GRPOOL.filter(x=>x!==gr.q));gr.q=q;$('#gr-q').innerHTML=`<span class="small">${GRAMMAR[q.g].title}</span><br>${esc(q.q)}`;$('#gr-opts').removeAttribute('data-locked');$('#gr-opts').innerHTML=shuffle(q.o).map(o=>`<button>${esc(o)}</button>`).join('')}
function grDraw(){$('#gr-time').textContent='⏱ '+gr.t;$('#gr-score').textContent='⭐ '+gr.score;$('#gr-streak').textContent='🔥 '+gr.streak;$('#gr-best').textContent='🏆 Best: '+(S.games.grBest||0);$('#gr-rating').textContent=rushStars(gr.score)}
$('#gr-start').onclick=()=>{clearInterval(gr.timer);gr={on:true,t:90,score:0,streak:0,q:null,timer:null};grDraw();grNext();$('#gr-start').textContent='↻ Restart';
  gr.timer=setInterval(()=>{gr.t--;grDraw();if(gr.t<=0){clearInterval(gr.timer);gr.on=false;const best=gr.score>(S.games.grBest||0);if(best)S.games.grBest=gr.score;save();grDraw();updateProgress();
    $('#gr-q').innerHTML=`⏱ Time’s up! <b>${gr.score}</b> points · ${rushStars(gr.score)}${best?' 🏆 New best score!':''}`;$('#gr-opts').innerHTML='';$('#gr-start').textContent='▶ Play again'}},1000)};
$('#gr-opts').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!gr.on||b.parentNode.dataset.locked)return;b.parentNode.dataset.locked='1';const ok=isRight(gr.q,b.textContent);
  if(ok){gr.streak++;gr.score+=10+(gr.streak>=3?5:0);b.classList.add('right')}else{gr.streak=0;b.classList.add('wrong');[...b.parentNode.children].forEach(x=>{if(isRight(gr.q,x.textContent))x.classList.add('right')})}
  grDraw();setTimeout(()=>{if(gr.on)grNext()},ok?450:1300)});

/* =========================================================
   16 · PROGRESS · SURVEY · TRAINER REPORT
   ========================================================= */
const STAMPS=[
 ['📚','Vocabulary',()=>!!S.games.memory,'Finish the memory game'],
 ['✨','Adjectives',()=>gPct('g1')>=.7&&(S.games.thermo||0)>=2,'70% in Step 1 + 2 thermometers'],
 ['⚖️','Comparing',()=>gPct('g2')>=.7&&(S.games.duel||0)>=5,'70% in Step 2 + 5 duels won'],
 ['📖','Storyteller',()=>gPct('g3')>=.7&&Object.keys(S.games.stories||{}).length>=2,'70% in Step 3 + 2 stories'],
 ['🌍','Experiences',()=>gPct('g4')>=.7&&(S.games.sortBest||0)>=12,'70% in Step 4 + 12 in Tense Sort'],
 ['🏃','Adverbs',()=>gPct('g5')>=.7,'70% in Step 5'],
 ['🔗','Nuance',()=>gPct('g6')>=.7,'70% in Step 6'],
 ['🚪','Exit door',()=>Object.keys(S.exit).length>=6,'6 exit conversations'],
 ['👂','Good listener',()=>(S.games.overheard||0)>=12,'12 points in Overheard'],
 ['🌪️','Wrong day',()=>gPct('g7')>=.7&&Object.keys(S.games.wheel||{}).length>=3,'70% regrets + 3 disasters'],
 ['🍽️','Restaurants',()=>Object.keys(S.meals).length>=4,'4 meals reviewed'],
 ['🛎️','Check-out',()=>!!S.games.checkout&&Object.values(S.cc).filter(v=>v.s&&v.t&&v.t.trim()).length>=4,'Builder + 4 comment-card lines'],
 ['⭐','Star reader',()=>(S.games.stars||0)>=10,'10 points in Guess the stars'],
 ['📝','Reviewer',()=>S.reviews.length>=2&&S.reviews.some(r=>r.coach>=6),'2 reviews, one with 6+ in the coach'],
 ['🗣️','Right channel',()=>(S.games.channel||0)>=8,'8 / 10 in Post, email or speak'],
 ['✉️','Complaint',()=>gPct('g8')>=.7&&EMAILS.some(m=>S.emails[m.id]),'70% formal + 1 perfect email'],
 ['🎭','Role plays',()=>Object.values(S.rp).filter(Boolean).length>=3,'3 role plays completed'],
 ['🏆','Five-star rush',()=>(S.games.grBest||0)>=100,'100+ points in the Rush']
];
const OBJECTIVES=['I can describe places precisely with strong adjectives, -ed / -ing adjectives and the correct order.','I can compare places and experiences (comparatives, superlatives, not as … as, much / far).','I can tell what happened during a visit using the past simple and the past continuous.','I can talk about my experiences with the present perfect and choose between it and the past simple.','I can use adverbs to describe actions and to control the strength of my opinion.','I can give a balanced opinion with but, although, however, despite and whereas.','I can answer “How was it?” naturally when I leave a place.','I can talk about bad timing and regrets (past perfect, should have, I wish, third conditional).','I can give polite feedback in a restaurant and at hotel check-out, including a mistake on the bill.','I can write a clear online review (quick and detailed).','I can choose the right channel and write a firm, polite complaint email.'];
function updateProgressNow(){
  const got=STAMPS.filter(s=>{try{return s[2]()}catch(e){return false}});
  $('#passport').innerHTML=STAMPS.map(s=>{let ok=false;try{ok=s[2]()}catch(e){}return `<div class="stamp${ok?' got':''}" title="${esc(s[3])}"><span>${s[0]}</span>${esc(s[1])}<br><small>${ok?'✓ stamped':esc(s[3])}</small></div>`}).join('');
  $('#passport-mini').textContent=`🛂 ${got.length} / ${STAMPS.length} stamps`;
  const ok=Object.values(S.outcomes).filter(Boolean).length,att=Object.keys(S.outcomes).length;
  $('#score').textContent=`⭐ ${ok} correct · ${att} attempted · ${EX.length} grammar exercises · 🛂 ${got.length}/${STAMPS.length} stamps · 🚪 ${Object.keys(S.exit).length}/${EXIT.length} exits · 📝 ${S.reviews.length} review(s)`;
  $('#review-count').textContent='⭐ My reviews · '+S.reviews.length;
  report();
}
function renderObjectives(){$('#objectives').innerHTML=OBJECTIVES.map((o,i)=>`<label><input type="checkbox" data-obj="${i}"${S.obj[i]?' checked':''}> ${esc(o)}</label>`).join('');
  $$('[data-obj]').forEach(c=>c.onchange=()=>{S.obj[c.dataset.obj]=c.checked;save();report()})}
const FAVS=['Vocabulary cards','Grammar steps','Games','The Exit Door','The bad-timing wheel','Restaurants','Hotel check-out','Review studio','Complaint desk','Role plays'];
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
  const got=STAMPS.filter(s=>{try{return s[2]()}catch(e){return false}}).length;
  const heads=['Centre','Learner','Date','Duration (min)','Lesson','Content','Activities','Exercises correct','Exercises attempted','Stamps','Exit conversations','Disasters solved','Reviews posted','Best review coach score','Complaint email (tone tuner)','Own email coach','Role plays','Objectives validated','Satisfaction (/5)','Favourite parts','Learner comment','Status','Evaluation method','Lesson URL','Notes URL','Trainer observations','Next steps'];
  const vals=['CFL Welcome','Valérie',$('#ad-date').value,$('#ad-dur').value,'California Calling · Lesson 04 · How Was It? Opinions, Stories & Reviews',
    'Opinion vocabulary; adjectives (-ed/-ing, strong adjectives, order); comparatives & superlatives; past simple & past continuous; present perfect vs past simple; adverbs; contrast connectors; past perfect, should have, I wish, third conditional; formal & diplomatic register; online reviews; complaint emails',
    'Flip cards; memory game; thermometer; comparison duel; story order; tense sort; 10 exit conversations + builder; Overheard listening game; bad-timing wheel; restaurant feedback; check-out builder + comment card; Guess the stars; review studio with live coach; Post/email/speak game; email tone tuner; '+EX.length+' auto-corrected exercises; 8 role plays; Five-Star Rush',
    Object.values(S.outcomes).filter(Boolean).length,Object.keys(S.outcomes).length,got+'/'+STAMPS.length,Object.keys(S.exit).length+'/'+EXIT.length,Object.keys(S.games.wheel||{}).length+'/'+DISASTERS.length,S.reviews.length,S.reviews.reduce((m,r)=>Math.max(m,r.coach||0),0)+'/'+COACH.length,
    EMAILS.filter(m=>S.emails[m.id]).length+'/'+EMAILS.length,(S.emails.own&&S.emails.own.score!=null?S.emails.own.score:0)+'/'+(FCOACH.length+1),Object.values(S.rp).filter(Boolean).length+'/'+RP.length,Object.values(S.obj).filter(Boolean).length+'/'+OBJECTIVES.length,S.survey.stars||'',(S.survey.fav||[]).join(', '),(S.survey.comment||'').replace(/\s+/g,' '),
    $('#ad-status').value,$('#ad-method').value,$('#ad-url').value,$('#ad-notes').value,$('#ad-obs').value.replace(/\s+/g,' '),$('#ad-next').value.replace(/\s+/g,' ')];
  report.h=heads;report.v=vals;$('#ad-preview').textContent=heads.join('\t')+'\n'+vals.join('\t');
}
AD.forEach(id=>{const el=$('#'+id);if(S.admin[id]!=null)el.value=S.admin[id];el.addEventListener('input',()=>{S.admin[id]=el.value;save();report()});el.addEventListener('change',()=>{S.admin[id]=el.value;save();report()})});
if(!$('#ad-date').value)$('#ad-date').value=todayIso();
$('#ad-copy').onclick=()=>{report();copyText(report.v.join('\t'))};
$('#ad-csv').onclick=()=>{report();const q=x=>'"'+String(x).replace(/"/g,'""')+'"';const csv='﻿'+[report.h,report.v].map(r=>r.map(q).join(';')).join('\r\n');const url=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='Valerie_CFL_Lesson_04_Report.csv';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1500)};
$('#reset-ex').onclick=()=>{S.outcomes={};save();$$('.ex').forEach(x=>x._reset&&x._reset());exScore();toast('Exercises reset ↺')};
$('#reset-all').onclick=()=>{if(confirm('Reset everything (exercises, games, reviews, emails, notes)?')){try{localStorage.removeItem(KEY)}catch(e){}location.reload()}};

/* =========================================================
   SETTINGS & START-UP
   ========================================================= */
function applySettings(){
  document.body.classList.toggle('no-fr',S.settings.fr===false);
  $('#trip-hotel').value=hotel().id;$('#accent').value=S.settings.accent||'en-US';$('#level').value=lvl();
  $('#fr-toggle').checked=S.settings.fr!==false;$('#slow-toggle').checked=!!S.settings.slow;
}
$('#trip-hotel').innerHTML=HOTELS.map(h=>`<option value="${h.id}">${esc(h.name)} · ${esc(h.area)}</option>`).join('');
$('#trip-hotel').onchange=e=>{S.settings.hotel=e.target.value;save();coHotel()};
$('#accent').onchange=e=>{S.settings.accent=e.target.value;save();say('How was your visit?')};
$('#level').onchange=e=>{S.settings.level=e.target.value;save();renderRP();renderCheckout();toast(e.target.value==='b2'?'🚀 B2 models on':'🙂 B1 models on')};
$('#fr-toggle').onchange=e=>{S.settings.fr=e.target.checked;save();applySettings()};
$('#slow-toggle').onchange=e=>{S.settings.slow=e.target.checked;save()};
if('IntersectionObserver' in window){const links=$$('#nav a');const io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting)links.forEach(a=>a.classList.toggle('current',a.getAttribute('href')==='#'+en.target.id))}),{rootMargin:'-40% 0px -55% 0px'});$$('main section[id]').forEach(s=>io.observe(s))}

applySettings();renderVisited();
renderVocab(S.settings.vcat||'wow');memoryNew();
renderGrammar();renderExercises();
thNew();duelNew();storyNew();intDraw();connDraw();
renderExit();drawWheel();renderMeals();coHotel();renderCC();
renderPlatforms();initComposer();renderEmail();
if(S.emails.own){$('#own-subj').value=S.emails.own.subj||'';$('#own-mail').value=S.emails.own.text||''}fcoach();
renderRP();renderObjectives();renderSurvey();grDraw();updateProgress();
})();
