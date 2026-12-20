/* =========================================================
   Sandrine · London Calling · Lesson 03 · v5 "PLAY" add-on
   Games, debates and together-activities for Section 03 (modals)
   and Section 04 (hotel · map · food · Plan B · family).
   Uses the data and helpers of lesson3.js (state, save, listen,
   HOTELS, RESTAURANTS, ACTS, hotel(), travelAdvice …).
   ========================================================= */
(function(){
'use strict';
const E = escapeHtml;
const shuffle = a => {a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const rand = a => a[Math.floor(Math.random()*a.length)];
const norm = s => String(s||'').toLowerCase().replace(/[’‘`´]/g,"'").replace(/[“”]/g,'"').replace(/\s+/g,' ').replace(/\s+([?.!,])/g,'$1').replace(/[.!?]+$/,'').trim();
const P = () => (state.fields.play ??= {});            // all v5 game memory lives here
const mark = (id, ok) => { state.results[id] = {selected: ok?1:0, correct: !!ok, time: Date.now()}; save(); };
const sayB = (t, l='▶') => sayBtn(t, l);
const modelBox = (html, label='👀 Model') => `<details class="pl-model"><summary>${label}</summary><div>${html}</div></details>`;
const howTo = t => `<p class="pl-howto">👩‍🏫 <b>How to play:</b> ${t}</p>`;

/* ---------- small helpers for the map ---------- */
const SOUTH = new Set(['eye','globe','borough','cutty','observatory','tate','cinema','r_wagamama','r_sbmarket','r_anchor','r_goddards','r_gmarket','countyhall','greenwich']);
function bearing(a,b){const t=x=>x*Math.PI/180;const y=Math.sin(t(b[1]-a[1]))*Math.cos(t(b[0])),x=Math.cos(t(a[0]))*Math.sin(t(b[0]))-Math.sin(t(a[0]))*Math.cos(t(b[0]))*Math.cos(t(b[1]-a[1]));return (Math.atan2(y,x)*180/Math.PI+360)%360;}
const DIRS=['north','north-east','east','south-east','south','south-west','west','north-west'];
const compass = (a,b) => DIRS[Math.round(bearing(a,b)/45)%8];
const kmTxt = k => k<1 ? `about ${Math.round(k*10)*100} metres` : `about ${k<3?k.toFixed(1):Math.round(k)} kilometres`;
const isFood = id => !!ACTS[id]?.food;
const mid = a => a.short||a.name;   // 'the London Eye' inside a sentence
function kindOf(id){const a=ACTS[id];if(!a)return 'place';if(a.food)return /market|stalls/i.test(a.kind||'')?'a food market':/pub/i.test(a.kind||'')?'a pub':'a place to eat';
  const k=(a.kind||'')+' '+a.name;if(/museum|gallery|tate/i.test(k))return 'a museum';if(/market/i.test(k))return 'a market';if(/park|heath|picnic/i.test(k))return 'a park';if(/eye|views|garden|observatory/i.test(k))return 'a place with great views';if(/ship|sark|boat/i.test(k))return 'something on the water';if(/theatre|globe|cinema|imax/i.test(k))return 'a theatre or cinema';if(/oxford|shopping/i.test(k))return 'a shopping area';return 'a famous sight';}
function neighbour(id){const a=ACTS[id];if(!a?.ll)return null;let best=null;Object.values(ACTS).forEach(b=>{if(b.id===id||!b.ll||b.id==='r_picnic')return;const k=kmBetween(a.ll,b.ll);if(!best||k<best.k)best={k,b};});return best&&best.k<0.6?best:null;}
const sideTxt = (fromSouth,id) => SOUTH.has(id)===fromSouth ? 'on the same side of the river' : 'on the other side of the river';
function where(id){ // full 3-part sentence (WHERE · HOW FAR · HOW) from the chosen hotel
 const h=hotel(),a=ACTS[id]; if(!a?.ll) return null; const adv=travelAdvice(h.ll,a.ll); const n=neighbour(id);
 const hSouth=SOUTH.has(h.id);
 const w=`${nm(a)} is ${compass(h.ll,a.ll)} of our hotel, ${sideTxt(hSouth,id)}.`;
 const f=`It's ${kmTxt(adv.k)} away${adv.k>=1.6?` (${(adv.k*0.621).toFixed(1)} miles)`:''}.`;
 const how= adv.mode==='walk' ? `It's ${adv.m<=5?'just round the corner — ':''}a ${adv.m}-minute walk.` : adv.mode==='mix' ? `It's a ${adv.m}-minute walk, so we might take the bus if we're tired.` : adv.mode==='dlr' ? `It's too far to walk, so we'll take the DLR, a train or the river boat.` : `It's too far to walk, so we'll take the Tube or a bus.`;
 const nb = n ? (n.k<0.25?`It's right next to ${mid(n.b)}.`:`It's near ${mid(n.b)}.`) : '';
 return {w,f,how,nb,adv,dir:compass(h.ll,a.ll),side:sideTxt(hSouth,id),all:[w,f,how,nb].filter(Boolean).join(' ')};
}

/* ---------- generic: sort / drop game (drag OR tap) ---------- */
function dropGame(boxId, gid, buckets, items, opts={}){
 const box=$(boxId); if(!box) return;
 const st=(P()[gid] ??= {placed:{},checked:false,order:shuffle(items.map((_,i)=>i))});
 if(!st.order || st.order.length!==items.length) st.order=shuffle(items.map((_,i)=>i));
 let sel=null;
 const draw=()=>{
  const free=st.order.filter(i=>st.placed[i]===undefined);
  const chip=i=>{const ok=st.checked?(st.placed[i]===items[i][1]):null;return `<span class="pl-chip ${ok===true?'ok':ok===false?'no':''} ${sel===i?'sel':''}" draggable="true" data-chip="${i}">${E(items[i][0])}</span>`;};
  box.innerHTML=`<div class="pl-drop ${opts.cls||''}">${opts.intro?`<p class="small">${opts.intro}</p>`:''}
   <div class="pl-bank" data-bucket="__bank">${free.length?free.map(chip).join(''):'<span class="small">✓ Everything is placed — press <b>Check</b>.</span>'}</div>
   <div class="pl-buckets" style="--n:${buckets.length}">${buckets.map(([k,lab,sub])=>`<div class="pl-bucket" data-bucket="${k}"><h5>${lab}</h5>${sub?`<small>${sub}</small>`:''}<div class="pl-in">${st.order.filter(i=>st.placed[i]===k).map(chip).join('')}</div></div>`).join('')}</div>
   <div class="actions"><button type="button" data-dcheck>✅ Check</button><button type="button" class="secondary" data-dreset>↺ Start again</button><span class="pl-score" data-dscore></span></div>
   <div class="feedback" data-dfb></div></div>`;
  if(st.checked){const right=items.filter((it,i)=>st.placed[i]===it[1]).length;box.querySelector('[data-dscore]').textContent=`${right} / ${items.length}`;
   const fb=box.querySelector('[data-dfb]');fb.className='feedback '+(right===items.length?'ok':'no');
   fb.innerHTML=right===items.length?`✓ Perfect! ${opts.win||''}`:`✗ ${items.length-right} in the wrong place (red). Move them and check again.${isExam()?'':' 💡 '+(opts.hint||'')}`;}
  box.querySelectorAll('[data-chip]').forEach(c=>{
   c.onclick=e=>{e.stopPropagation();const i=+c.dataset.chip;if(sel!==null&&sel!==i){const k=c.closest('[data-bucket]').dataset.bucket;if(k==='__bank')delete st.placed[sel];else st.placed[sel]=k;st.checked=false;sel=null;save();draw();return;}sel=sel===i?null:i;draw();};
   c.ondragstart=e=>{e.dataTransfer.setData('text/plain',c.dataset.chip);};
  });
  box.querySelectorAll('[data-bucket]').forEach(b=>{
   b.onclick=()=>{if(sel===null)return;const k=b.dataset.bucket;if(k==='__bank')delete st.placed[sel];else st.placed[sel]=k;st.checked=false;sel=null;save();draw();};
   b.ondragover=e=>{e.preventDefault();b.classList.add('over');};b.ondragleave=()=>b.classList.remove('over');
   b.ondrop=e=>{e.preventDefault();const i=+e.dataTransfer.getData('text/plain');const k=b.dataset.bucket;if(k==='__bank')delete st.placed[i];else st.placed[i]=k;st.checked=false;sel=null;save();draw();};
  });
  box.querySelector('[data-dcheck]').onclick=()=>{if(Object.keys(st.placed).length<items.length){toast('Place every card first!');return;}st.checked=true;const right=items.filter((it,i)=>st.placed[i]===it[1]).length;mark(gid,right===items.length);draw();if(right===items.length)burst(box);};
  box.querySelector('[data-dreset]').onclick=()=>{st.placed={};st.checked=false;st.order=shuffle(items.map((_,i)=>i));delete state.results[gid];save();draw();};
 };
 draw();
}

/* ---------- generic: gap-fill with draggable chips ---------- */
function gapGame(boxId, gid, chips, items, opts={}){
 const box=$(boxId); if(!box) return;
 const st=(P()[gid] ??= {fill:{},checked:false});
 let sel=null;
 const draw=()=>{
  const right=items.filter((it,i)=>norm(st.fill[i])===norm(it[1])).length;
  box.innerHTML=`<div class="pl-gap">${opts.intro?`<p class="small">${opts.intro}</p>`:''}
   <div class="pl-bank">${chips.map(c=>`<span class="pl-chip ${sel===c?'sel':''}" draggable="true" data-gchip="${E(c)}">${E(c)}</span>`).join('')}</div>
   <ol class="pl-gaplist">${items.map((it,i)=>{const [a,b]=it[0].split('___');const v=st.fill[i];const ok=st.checked&&v?norm(v)===norm(it[1]):null;
     return `<li class="${ok===true?'ok':ok===false?'no':''}">${E(a)}<span class="pl-slot ${v?'full':''}" data-gslot="${i}">${v?E(v):'&nbsp;?&nbsp;'}</span>${E(b||'')} ${ok?sayB((a+it[1]+(b||'')).replace(/^\s*(\w)/,(m,c)=>c.toUpperCase())):''}${ok===false&&!isExam()?`<small class="pl-why">💡 ${E(it[2]||'')}</small>`:''}</li>`;}).join('')}</ol>
   <div class="actions"><button type="button" data-gcheck>✅ Check</button><button type="button" class="secondary" data-greset>↺ Clear</button><span class="pl-score">${st.checked?right+' / '+items.length:''}</span></div></div>`;
  box.querySelectorAll('[data-gchip]').forEach(c=>{c.onclick=()=>{sel=sel===c.dataset.gchip?null:c.dataset.gchip;draw();};c.ondragstart=e=>e.dataTransfer.setData('text/plain',c.dataset.gchip);});
  box.querySelectorAll('[data-gslot]').forEach(s=>{const i=+s.dataset.gslot;
   s.onclick=()=>{if(sel){st.fill[i]=sel;sel=null;}else delete st.fill[i];st.checked=false;save();draw();};
   s.ondragover=e=>{e.preventDefault();s.classList.add('over');};s.ondragleave=()=>s.classList.remove('over');
   s.ondrop=e=>{e.preventDefault();st.fill[i]=e.dataTransfer.getData('text/plain');st.checked=false;save();draw();};});
  box.querySelector('[data-gcheck]').onclick=()=>{if(Object.keys(st.fill).length<items.length){toast('Fill every gap first! (tap a word, then tap a gap)');return;}st.checked=true;const r=items.filter((it,i)=>norm(st.fill[i])===norm(it[1])).length;mark(gid,r===items.length);draw();if(r===items.length)burst(box);};
  box.querySelector('[data-greset]').onclick=()=>{st.fill={};st.checked=false;delete state.results[gid];save();draw();};
 };
 draw();
}

/* ---------- generic: countdown timer ---------- */
function timer(el, secs, onEnd){let t=secs;el.textContent=`⏱️ ${t}s`;el.classList.add('running');const iv=setInterval(()=>{t--;el.textContent=`⏱️ ${t}s`;if(t<=10)el.classList.add('hurry');if(t<=0){clearInterval(iv);el.classList.remove('running','hurry');el.textContent='⏰ Time!';onEnd&&onEnd();}},1000);return ()=>{clearInterval(iv);el.classList.remove('running','hurry');};}

/* =========================================================
   SECTION 03 · LET'S ARGUE (modals)
   ========================================================= */
const MODALS=[
 ['could','une idée · on pourrait','We could go to the Science Museum this afternoon.'],
 ['might','peut-être (50/50)','It might rain later, so take your brolly.'],
 ['should','un bon conseil · on devrait','We should book the London Eye online — it\'s cheaper.'],
 ["shouldn't",'on ne devrait pas',"We shouldn't walk to Greenwich — it's much too far."],
 ["'d better (had better)",'on ferait mieux de… (sinon, problème !)',"We'd better leave now, or we'll miss the boat."],
 ['have to / must','il faut · pas le choix','We have to show our tickets at the entrance.'],
 ["don't have to",'pas obligé (≠ mustn\'t !)',"We don't have to pay — the museum is free."],
 ["mustn't",'interdit',"You mustn't touch the dinosaur skeleton!"],
 ['Shall we…? 🇬🇧','On… ? (proposition)','Shall we have lunch at Borough Market?'],
 ["Why don't we…?",'Et si on… ?',"Why don't we take the bus instead?"],
 ['How about + -ing?','Que dirais-tu de… ?','How about taking a river boat to Greenwich?'],
 ["I'd rather… (than…)",'je préférerais… (plutôt que…)',"I'd rather stay inside than get soaked."],
 ["If I were you, I'd…",'à ta place, je…',"If I were you, I'd take a jumper."],
 ['It would be a shame to…','ce serait dommage de…','It would be a shame to miss the view from the top.']
];
function renderModalCards(){
 const box=$('modalCards'); if(!box) return; const st=(P().cards ??= {known:{}});
 const order=P().cardOrder||MODALS.map((_,i)=>i);
 const known=Object.values(st.known).filter(Boolean).length;
 box.innerHTML=`${howTo('tap a card to turn it over · ▶ listen · say the example aloud · then press ✓ if you know it. Turn on 🇫🇷 French support to see the French side.')}
  <div class="pl-flipgrid">${order.map(i=>{const [m,fr,ex]=MODALS[i];return `<div class="pl-flip ${st.known[i]?'known':''}" data-flip="${i}" tabindex="0"><div class="pl-face front"><b>${E(m)}</b><small>tap to turn over</small></div><div class="pl-face back"><span class="pl-fr">🇫🇷 ${E(fr)}</span><p>“${E(ex)}”</p><div class="pl-row">${sayB(ex)}<button type="button" class="pl-mini" data-know="${i}">${st.known[i]?'✓ I know it':'＋ I know it'}</button></div></div></div>`;}).join('')}</div>
  <div class="actions"><span class="pl-score">⭐ ${known} / ${MODALS.length} known</span><button type="button" class="secondary" data-cshuf>🔀 Shuffle</button><button type="button" class="secondary" data-cfront>↩ Turn all face down</button></div>`;
 box.querySelectorAll('[data-flip]').forEach(c=>{c.onclick=e=>{if(e.target.closest('button'))return;c.classList.toggle('flipped');};c.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();c.classList.toggle('flipped');}};});
 box.querySelectorAll('[data-know]').forEach(b=>b.onclick=e=>{e.stopPropagation();const i=b.dataset.know;st.known[i]=!st.known[i];save();renderModalCards();if(st.known[i])box.querySelector(`[data-flip="${i}"]`)?.classList.add('flipped');});
 box.querySelector('[data-cshuf]').onclick=()=>{P().cardOrder=shuffle(MODALS.map((_,i)=>i));save();renderModalCards();};
 box.querySelector('[data-cfront]').onclick=()=>box.querySelectorAll('.pl-flip').forEach(c=>c.classList.remove('flipped'));
}
const LADDER_ITEMS=[
 ['We could go to Camden Market.','idea'],['How about taking the boat?','idea'],['It might be busy at the weekend.','idea'],
 ['We should book the tickets online.','advice'],["If I were you, I'd wear trainers.",'advice'],["You shouldn't walk in this heat.",'advice'],
 ["We'd better take the bus — it's pouring!",'warning'],["We'd better leave now, or we'll miss the boat.",'warning'],
 ['We have to show our tickets at the door.','must'],["You mustn't take photos in this gallery.",'must']
];
function renderLadder(){dropGame('modalLadder','ladder',[['idea','💡 Just an idea','could · might · how about'],['advice','👍 Good advice','should · if I were you'],['warning',"⚠️ Warning","'d better (or else…)"],['must','🚫 No choice','have to · must · mustn\'t']],LADDER_ITEMS,{intro:'Drag each sentence to the right step of the ladder — or tap a sentence, then tap a step.',hint:"Look at the modal: could/might = idea · should = advice · 'd better = warning · have to/must = no choice.",win:'You can now hear how strong a suggestion is!'});}
const FIX=[
 ['We should to take the bus.',['we should take the bus'],'After should: base verb, no “to”.'],
 ["You'd better to leave now.",["you'd better leave now","you had better leave now"],"After 'd better: base verb, no “to”."],
 ['Shall we going to the market?',['shall we go to the market?','shall we go to the market'],'Shall we + base verb.'],
 ["If it will rain, we'll go to the museum.",["if it rains, we'll go to the museum","if it rains we'll go to the museum","if it rains, we will go to the museum"],'If + present simple (not will).'],
 ["I'd rather to stay at the hotel.",["i'd rather stay at the hotel","i would rather stay at the hotel"],"I'd rather + base verb."],
 ["We don't must pay for the museum.",["we don't have to pay for the museum","we do not have to pay for the museum"],"“Not necessary” = don't have to."],
 ['How about to take a boat?',['how about taking a boat?','how about taking a boat'],'How about + -ing.'],
 ["Why we don't go to the park?",["why don't we go to the park?","why don't we go to the park"],"Question order: Why don't we + verb?"]
];
function renderFix(){
 const box=$('modalFix'); if(!box) return; const st=(P().fix ??= {});
 box.innerHTML=`${howTo('each sentence has <b>one</b> mistake. Type the correct sentence and press ✓ (or Enter). Your trainer can read it aloud first so you <i>hear</i> the mistake.')}
 <div class="pl-fixlist">${FIX.map(([w,acc,why],i)=>{const v=st[i]||{};return `<div class="pl-fix ${v.ok?'ok':''}" data-fix="${i}"><span class="tasklabel">FIX ${i+1}</span><p class="pl-wrong">✗ ${E(w)}</p>
  <div class="pl-row"><input type="text" value="${E(v.text||'')}" placeholder="Type the correct sentence…" ${v.ok?'disabled':''}><button type="button" data-fixgo>✓</button>${v.tries>=2&&!v.ok?'<button type="button" class="secondary" data-fixshow>👀 Show me</button>':''}</div>
  <div class="feedback ${v.ok?'ok':v.tries?'no':''}">${v.ok?`✓ Correct! ${E(why)} ${sayB(cap(acc[0]).replace(/ i /g,' I ').replace(/^i'/,"I'")+(acc[0].endsWith('?')?'':'.'))}`:v.tries?`✗ Not yet. ${isExam()?'':'💡 '+E(why)}`:''}</div></div>`;}).join('')}</div>
 <p class="pl-score">⭐ ${FIX.filter((_,i)=>st[i]?.ok).length} / ${FIX.length} fixed</p>`;
 box.querySelectorAll('[data-fix]').forEach(card=>{const i=+card.dataset.fix,inp=card.querySelector('input');
  const go=()=>{const v=(st[i] ??= {tries:0});v.text=inp.value;if(!inp.value.trim())return;const ok=FIX[i][1].some(a=>norm(a)===norm(inp.value));v.tries=(v.tries||0)+(ok?0:1);v.ok=ok;mark('fix_'+i,ok);renderFix();if(ok)burst($('modalFix').querySelector(`[data-fix="${i}"]`));};
  card.querySelector('[data-fixgo]').onclick=go;inp.onkeydown=e=>{if(e.key==='Enter')go();};
  card.querySelector('[data-fixshow]')?.addEventListener('click',()=>{inp.value=cap(FIX[i][1][0]).replace(/^i'/,"I'");inp.focus();});});
 REG.fix=FIX.length;
}
/* --- the great day debate --- */
const DEBATES=[
 {wx:'🌦️ Sunny spells · 40% chance of showers · 17°C',mood:'😴 The teenagers are tired after yesterday\'s long walk.',a:'🌳 A picnic and pedalos in Hyde Park',b:'🔬 The Science Museum (indoors, interactive)',
  ma:["It's free and we can relax on the grass — nobody has to walk much.","If it starts to rain, we could shelter in the café by the lake.","It would be a shame to stay inside on a sunny day."],
  mb:["It might rain, so we'd better plan something indoors.","Since everyone's tired, we should choose something where we can sit down.","The interactive galleries would be more fun for the teenagers."],
  obj:["But it isn't raining yet!","Museums are boring!","What if the park is too crowded?","I'd rather sleep at the hotel!"],c:"OK, let's compromise: we'll have a short picnic in Hyde Park, and if it starts to rain, we'll go straight to the Science Museum — it isn't far."},
 {wx:'🌫️ Fog all morning · clear and sunny from 2 pm',mood:'🎉 Everyone is full of energy.',a:'🎡 The London Eye this morning',b:'🎡 The London Eye this afternoon (museum first)',
  ma:["The queue is shorter in the morning, so we should go early.","We've already booked the 10 am slot — we'd better not change it."],
  mb:["If we go up in the fog, we won't see anything!","We could visit the museum this morning and go up the Eye at three, when it's clear.","It would be a shame to pay for the views and miss them."],
  obj:["But the queue will be longer this afternoon!","Can we change the tickets?","I don't want to wait all morning!"],c:"OK, let's compromise: we'll visit a museum this morning and go up the Eye at three, when the fog has lifted — if we can change the tickets."},
 {wx:'☀️ 28°C · very hot and sunny',mood:'🥵 Your partner hates the heat.',a:'⛴️ A river boat to Greenwich',b:'🏬 Shopping and lunch in Covent Garden',
  ma:["There's a breeze on the river, so it'll feel cooler.","We should sit on the open deck and enjoy the views of the city."],
  mb:["It's going to be very hot, so we'd better stay close to the hotel.","We could shop in the morning and have a long, cool lunch inside."],
  obj:["The boat will be packed!","Shopping is so expensive in central London.","We have to see Greenwich one day — why not today?"],c:"Why don't we take the boat early in the morning, before it gets too hot, and have a long lunch inside in Greenwich?"},
 {wx:'🌧️ Heavy rain all day · 12°C',mood:'😤 The teenagers are bored and grumpy.',a:'🎬 The BFI IMAX cinema + Wagamama',b:'🦕 The Natural History Museum + Comptoir Libanais',
  ma:["We could watch a film on one of the biggest screens in Britain — it's a real treat.","Wagamama is a short walk from the cinema, so we won't get soaked."],
  mb:["The museum is free, so we don't have to spend money on tickets.","The café is only a few minutes from the museum — we'll stay dry."],
  obj:["The museum queue will be huge when it rains!","Cinema tickets aren't cheap!","We can watch a film at home in France!"],c:"OK, let's compromise: the museum this morning, because it's free, and the cinema this afternoon as a treat."},
 {wx:'🌬️ Windy · 45 km/h gusts · dry',mood:'📸 One teenager wants photos for social media.',a:'🌇 The Sky Garden (free, but book ahead)',b:'🌳 A walk on Hampstead Heath (Parliament Hill)',
  ma:["The Sky Garden is indoors, so the wind won't be a problem.","We should book the free tickets online — they go fast."],
  mb:["The view from Parliament Hill is amazing, and it's free without booking.","If I were you, I'd bring a warm jacket — it'll be windy up there."],
  obj:["Have we booked the Sky Garden?","Hampstead is so far!","It might be too windy for photos."],c:"Let's go to the Sky Garden if we can still book free tickets; otherwise, we'll go to Parliament Hill — with warm jackets!"},
 {wx:'⛅ Cloudy · 19°C · no rain',mood:'💷 Your partner says: "We\'ve spent too much this week!"',a:'🛍️ Borough Market + Tate Modern (free)',b:'⚔️ The Tower of London (expensive tickets)',
  ma:["Tate Modern is free, so we don't have to spend a penny on tickets.","We could share a few dishes at the market for lunch."],
  mb:["It's our only chance to see the Crown Jewels — it would be a shame to miss them.","We should look for a family ticket online — it might be cheaper."],
  obj:["Markets are expensive too!","Modern art is so weird!","The Tower will be full of tourists."],c:"OK, let's compromise: a free day today at the market and Tate Modern, and we'll keep the Tower for the last day if we still have some money."},
 {wx:'🌦️ Showers this morning · dry this afternoon',mood:'🩹 One teenager has blisters.',a:'🚶 A long walk along the South Bank',b:'🚌 A double-decker bus ride + a short visit',
  ma:["We could walk slowly and stop at the cafés along the river.","If the showers stop, it'll be the best walk in London."],
  mb:["Since your feet hurt, we'd better take the bus today.","We should sit upstairs at the front — it's the best free tour of London!"],
  obj:["The bus is slower than walking!","But the South Bank is so beautiful!","We can't sit on a bus all day!"],c:"Let's take the bus this morning while it's raining, and if the sun comes out this afternoon, we'll walk a short part of the South Bank."},
 {wx:'☀️ Perfect weather · 22°C',mood:'🤔 Last day! Everybody wants something different.',a:'🎭 A matinee show in the West End',b:'🌳 One last picnic in Greenwich Park',
  ma:["We should do something special on our last day.","I'd rather see a show than sit on the grass again."],
  mb:["It would be a shame to spend the last sunny day indoors.","We could buy food at Greenwich Market and watch the sunset over the city."],
  obj:["The show tickets are sold out!","Greenwich is so far from the hotel.","We've already done a picnic!"],c:"Why don't we have a quick picnic in a park near the theatre, and then see the matinee at half past two?"}
];
const DEBATE_CHIPS=['could','should',"'d better","I'd rather… than…","Shall we / Why don't we…?",'If…, we\'ll…',"I see your point, but…",'It would be a shame to…'];
let debateStop=null;
function renderDebate(){
 const box=$('dayDebate'); if(!box) return; const st=(P().debate ??= {i:0,side:'a',used:[],score:{me:0,trainer:0,deal:0},rounds:0,obj:0});
 const d=DEBATES[st.i%DEBATES.length], mine=st.side==='a'?d.a:d.b, theirs=st.side==='a'?d.b:d.a;
 box.innerHTML=`${howTo('① read the day card aloud · ② choose sides (or 🎲) · ③ press ▶ 60 s and defend <b>your</b> plan — tick every phrase you use (1 point each) · ④ your trainer answers with a 💬 counter-argument · ⑤ decide together who convinced the family — or find a compromise!')}
 <div class="pl-debate">
  <div class="pl-daycard"><span class="tasklabel">DAY ${st.i%DEBATES.length+1} / ${DEBATES.length}</span><p class="pl-wx">${E(d.wx)}</p><p class="pl-mood">${E(d.mood)}</p>
   <div class="pl-vs"><div class="${st.side==='a'?'me':'tr'}"><small>${st.side==='a'?'🙋 SANDRINE':'👩‍🏫 TRAINER'}</small><b>${E(d.a)}</b></div><span>VS</span><div class="${st.side==='b'?'me':'tr'}"><small>${st.side==='b'?'🙋 SANDRINE':'👩‍🏫 TRAINER'}</small><b>${E(d.b)}</b></div></div>
   <div class="actions"><button type="button" class="secondary" data-dswap>⇄ Swap sides</button><button type="button" class="secondary" data-drand>🎲 Random sides</button>${sayB(`${d.wx.replace(/^\S+\s/,'')}. ${d.mood.replace(/^\S+\s/,'')} Option A: ${d.a.replace(/^\S+\s/,'')}. Option B: ${d.b.replace(/^\S+\s/,'')}.`,'▶ Read the card')}</div></div>
  <div class="pl-arena">
   <div class="pl-row"><button type="button" data-dgo>▶ Start my 60 seconds</button><span class="pl-timer" data-dtimer>⏱️ 60s</span></div>
   <p class="small"><b>Defend:</b> ${E(mine)} — tick what you use:</p>
   <div class="pl-tickrow">${DEBATE_CHIPS.map((c,k)=>`<button type="button" class="pl-tick ${st.used.includes(k)?'on':''}" data-dtick="${k}">${E(c)}</button>`).join('')}</div>
   <p class="pl-points">Phrases used: <b>${st.used.length}</b> / ${DEBATE_CHIPS.length}</p>
   <div class="pl-counter"><button type="button" class="secondary" data-dobj>💬 Trainer's counter-argument</button><div data-dobjtxt>${st.objShown?`<p class="pl-bubble">“${E(d.obj[(st.obj-1+d.obj.length)%d.obj.length])}” ${sayB(d.obj[(st.obj-1+d.obj.length)%d.obj.length])}</p><p class="small">➡️ Answer it: <i>I see your point, but… / That's true, but if… / OK, so why don't we…?</i></p>`:''}</div></div>
   ${modelBox(`<p><b>For ${E(d.a)}:</b></p><ul>${d.ma.map(x=>`<li>${E(x)} ${sayB(x)}</li>`).join('')}</ul><p><b>For ${E(d.b)}:</b></p><ul>${d.mb.map(x=>`<li>${E(x)} ${sayB(x)}</li>`).join('')}</ul><p><b>🤝 A compromise:</b> “${E(d.c)}” ${sayB(d.c)}</p>`,'👀 Model arguments (both sides + a compromise)')}
   <p class="small"><b>Who convinced the family?</b></p>
   <div class="actions"><button type="button" data-dwin="me">🙋 Sandrine did!</button><button type="button" class="secondary" data-dwin="trainer">👩‍🏫 The trainer did</button><button type="button" class="secondary" data-dwin="deal">🤝 We found a compromise</button></div>
  </div>
  <div class="pl-scoreboard"><div><b>${st.score.me}</b><small>Sandrine</small></div><div><b>${st.score.trainer}</b><small>Trainer</small></div><div><b>${st.score.deal}</b><small>Compromises</small></div><div><b>${st.rounds}</b><small>Debates</small></div></div>
 </div>`;
 const next=()=>{st.i++;st.used=[];st.objShown=false;st.obj=0;save();renderDebate();};
 box.querySelector('[data-dswap]').onclick=()=>{st.side=st.side==='a'?'b':'a';save();renderDebate();};
 box.querySelector('[data-drand]').onclick=()=>{st.side=Math.random()<.5?'a':'b';save();renderDebate();toast(`🎲 Sandrine defends ${st.side==='a'?'option A':'option B'}!`);};
 box.querySelectorAll('[data-dtick]').forEach(b=>b.onclick=()=>{const k=+b.dataset.dtick;st.used=st.used.includes(k)?st.used.filter(x=>x!==k):[...st.used,k];save();renderDebate();});
 box.querySelector('[data-dgo]').onclick=()=>{debateStop&&debateStop();debateStop=timer(box.querySelector('[data-dtimer]'),60,()=>toast('⏰ Time! Now the trainer answers.'));};
 box.querySelector('[data-dobj]').onclick=()=>{st.obj=(st.obj||0)+1;st.objShown=true;save();renderDebate();};
 box.querySelectorAll('[data-dwin]').forEach(b=>b.onclick=()=>{debateStop&&debateStop();const w=b.dataset.dwin;st.score[w]++;if(w==='me')st.score.me+=Math.floor(st.used.length/3);st.rounds++;mark('debate_'+(st.i%DEBATES.length),st.used.length>=3);
   toast(w==='deal'?'🤝 Great compromise! Next day…':w==='me'?`🏆 +${1+Math.floor(st.used.length/3)} points! Next day…`:'Next time! Next day…');burst(box);next();});
}
function _unusedCompromise(d){const A=d.a.replace(/^\S+\s/,'').replace(/^(A|An|The)\s/,m=>m.toLowerCase()),B=d.b.replace(/^\S+\s/,'').replace(/^(A|An|The)\s/,m=>m.toLowerCase()).replace(/\s*\(.*\)/,'');return `OK, let's compromise: why don't we do ${A.replace(/\s*\(.*\)/,'')} first, and if the weather changes, we'll switch to ${B}?`;}
const WYR=[
 ['queue for an hour at the London Eye','pay £10 more for a fast-track ticket',"I'd rather pay a bit more, because the teenagers hate queuing — and time is precious on holiday."],
 ['eat fish and chips by the river','eat curry at Dishoom',"I'd rather have fish and chips by the river, because it's so typically British."],
 ['visit London in December','visit London in July',"I'd rather go in December, because of the Christmas lights — even if it's cold."],
 ['take the Tube','take a double-decker bus',"I'd rather take the bus, because you can see the city from the top deck."],
 ['stay in a central hotel with a tiny room','stay further out in a big room',"I'd rather stay in a small central room, because we'll only sleep there."],
 ['spend a rainy day in a museum','spend a rainy day in a cinema',"I'd rather go to a museum, because it's free and we'll learn something."],
 ['go up the Shard','go up the London Eye',"I'd rather go up the Shard, because it's higher — but it's more expensive."],
 ['plan every hour of the trip','plan nothing and improvise',"I'd rather plan the main things and improvise the rest — otherwise we'll argue every morning!"],
 ['have a full English breakfast','have a croissant and a coffee',"I'd rather try a full English breakfast once — but not every day!"],
 ['walk 15 km in one day','take taxis everywhere',"I'd rather walk, because you discover so much more on foot — with good trainers!"],
 ['see a musical in the West End','watch a football match',"I'd rather see a musical, because the West End is famous all over the world."],
 ['lose your phone','lose your umbrella in London',"I'd rather lose my umbrella — in London you can buy one on every corner!"]
];
function renderWYR(){
 const box=$('wouldRather'); if(!box) return; const st=(P().wyr ??= {i:0,done:0});
 const [a,b,model]=WYR[st.i%WYR.length]; const q=`Would you rather ${a} or ${b}?`;
 box.innerHTML=`${howTo('your trainer reads the question. Answer in one or two sentences with <b>I\'d rather… because…</b> — then ask the question back: <b>What about you?</b> Take turns, quickly!')}
 <div class="pl-wyr"><span class="tasklabel">QUESTION ${st.i%WYR.length+1} / ${WYR.length}</span><h4>🤔 ${E(q)} ${sayB(q)}</h4>
  <div class="pl-vs small"><div class="tr">${E(cap(a))}</div><span>OR</span><div class="tr">${E(cap(b))}</div></div>
  <p class="pl-frame">🪜 I'd rather ___ because ___. / I wouldn't like to ___ because ___. → And you? What would you rather do?</p>
  ${modelBox(`“${E(model)}” ${sayB(model)}<p class="small">Variation: <i>I'd much rather…</i> · <i>To be honest, I'd prefer to…</i> · <i>It depends: if it's raining, I'd rather…</i></p>`)}
  <div class="actions"><button type="button" data-wnext>Next question ➜</button><button type="button" class="secondary" data-wrand>🎲 Random</button><span class="pl-score">🗣️ ${st.done} answered</span></div></div>`;
 box.querySelector('[data-wnext]').onclick=()=>{st.i++;st.done++;save();renderWYR();};
 box.querySelector('[data-wrand]').onclick=()=>{st.i=Math.floor(Math.random()*WYR.length);save();renderWYR();};
}

/* =========================================================
   STEP 1 · HOTEL TOP TRUMPS & PERSUADE ME
   ========================================================= */
const TT_CATS=[
 {k:'central',lab:'📍 Central',comp:'more central',sup:'the most central',as:'central'},
 {k:'quiet',lab:'🤫 Quiet at night',comp:'quieter',sup:'the quietest',as:'quiet'},
 {k:'value',lab:'💷 Good value',comp:'better value',sup:'the best value',as:'good value'},
 {k:'museums',lab:'🦕 Rainy-day museums nearby',comp:'closer to the museums',sup:'the closest to the museums',as:'close to the museums'},
 {k:'river',lab:'🌊 River & views',comp:'closer to the river',sup:'the closest to the river',as:'close to the river'},
 {k:'transport',lab:'🚇 Transport links',comp:'better connected',sup:'the best connected',as:'well connected'}
];
const TT={resident:{central:5,quiet:1,value:3,museums:4,river:3,transport:5},countyhall:{central:4,quiet:2,value:5,museums:3,river:5,transport:5},ampersand:{central:3,quiet:4,value:1,museums:5,river:1,transport:3},greenwich:{central:1,quiet:5,value:4,museums:4,river:4,transport:2}};
const hname = id => {const n=HOTELS.find(h=>h.id===id).name.replace(/^The /,'');return n.replace('Premier Inn London County Hall','the Premier Inn').replace('Novotel London Greenwich','the Novotel').replace('Resident Covent Garden','the Resident').replace('Ampersand Hotel','the Ampersand');};
function renderTrumps(){
 const box=$('hotelTrumps'); if(!box) return; const st=(P().tt ??= {deck:null,turn:0,me:0,tr:0,reveal:false,cat:null,log:[]});
 if(!st.deck){const d=shuffle(HOTELS.map(h=>h.id));st.deck=d;}
 const pair=[st.deck[(st.turn*2)%4],st.deck[(st.turn*2+1)%4]]; const [mine,theirs]=pair;
 const card=(id,hidden)=>{const h=HOTELS.find(x=>x.id===id);return `<div class="pl-tt ${hidden?'hidden':''}"><div class="pl-tt-top"><span>${hidden?'🂠':h.icon}</span><em class="pl-owner">${hidden?'👩‍🏫 TRAINER':'🙋 YOUR CARD'}</em><b>${hidden?'❓ Hidden card':E(h.name)}</b><small>${hidden?'Hidden until you choose!':E(h.area)}</small></div>
  <ul>${TT_CATS.map(c=>`<li class="${st.cat===c.k?'pick':''}"><span>${c.lab}</span><b>${hidden?'?':'●'.repeat(TT[id][c.k])+'○'.repeat(5-TT[id][c.k])}</b></li>`).join('')}</ul></div>`;};
 let result='';
 if(st.reveal&&st.cat){const c=TT_CATS.find(x=>x.k===st.cat),m=TT[mine][c.k],t=TT[theirs][c.k];const A=cap(hname(mine)),B=hname(theirs);
  const s1=m===t?`${A} is as ${c.as} as ${B}.`:m>t?`${A} is ${c.comp} than ${B}.`:`${cap(B)} is ${c.comp} than ${hname(mine)}.`;
  const s2=m===t?`They're both ${c.as}.`:m>t?`${cap(B)} isn't as ${c.as} as ${hname(mine)}.`:`${A} isn't as ${c.as} as ${B}.`;
  result=`<div class="pl-ttres ${m>t?'win':m<t?'lose':'draw'}"><b>${m>t?'🏆 You win this round!':m<t?'👩‍🏫 The trainer wins this round.':'🤝 Draw!'}</b> (${m} vs ${t})
   <p>🗣️ ${E(s1)} ${sayB(s1)}</p><p>🗣️ ${E(s2)} ${sayB(s2)} <small>(not as … as = moins … que)</small></p>
   <p class="small">Your turn: say both sentences aloud, then press <b>Next round</b>.</p><button type="button" data-ttnext>Next round ➜</button></div>`;}
 box.innerHTML=`${howTo('you see <b>your</b> hotel card. Choose the category where you think you\'ll win and <b>say a comparative sentence before you reveal</b>: “My hotel is quieter than yours!” Then press the category. Lesson scores are our estimate (1–5), not official ratings.')}
 <div class="pl-ttboard">${card(mine,false)}<div class="pl-ttmid"><p class="small">Choose a category:</p>${TT_CATS.map(c=>`<button type="button" class="${st.cat===c.k?'':'secondary'}" data-ttc="${c.k}" ${st.reveal?'disabled':''}>${c.lab}</button>`).join('')}</div>${card(theirs,!st.reveal)}</div>
 ${result}
 <div class="pl-scoreboard"><div><b>${st.me}</b><small>Sandrine</small></div><div><b>${st.tr}</b><small>Trainer</small></div><div><b>${st.turn+1}</b><small>Round</small></div></div>
 <div class="actions"><button type="button" class="secondary" data-ttnew>🔀 New game</button></div>`;
 box.querySelectorAll('[data-ttc]').forEach(b=>b.onclick=()=>{st.cat=b.dataset.ttc;st.reveal=true;const m=TT[mine][st.cat],t=TT[theirs][st.cat];if(m>t){st.me++;burst(box);}else if(t>m)st.tr++;mark('tt_'+st.turn%12,true);save();renderTrumps();});
 box.querySelector('[data-ttnext]')?.addEventListener('click',()=>{st.turn++;st.cat=null;st.reveal=false;if(st.turn%2===0)st.deck=shuffle(st.deck);save();renderTrumps();});
 box.querySelector('[data-ttnew]').onclick=()=>{P().tt={deck:shuffle(HOTELS.map(h=>h.id)),turn:0,me:0,tr:0,reveal:false,cat:null};save();renderTrumps();};
}
const PERSUADE={
 resident:[["It's going to be so noisy in Covent Garden at night!","Yes, it's a lively area, but we'll be out all day anyway — and we could ask for a quiet room at the back."],["It's more expensive than the Premier Inn.","That's true, but we'll save money on transport, because we can walk almost everywhere."],["Greenwich is miles away!","I know, but we'll only go to Greenwich once — and the river boat will be part of the fun."]],
 countyhall:[["The rooms are so basic!","They're simple, but they're clean and comfortable — and we won't spend much time in the room."],["It's really touristy round there.","It is busy, but it's right next to the London Eye and the river. It would be a shame to stay far away."],["Camden is a long way from here.","That's true, so we'd better take the Tube that day — the Northern line goes straight from Waterloo to Camden Town in about twenty minutes."]],
 ampersand:[["It's the most expensive one!","It isn't cheap, but the museums are free and just round the corner — so we'll save on rainy days."],["We'll need the Tube to get to the South Bank.","Yes, but it's only a few stops, and the station is two minutes from the hotel."],["Isn't South Kensington a bit quiet for the teenagers?","It's calmer, but Hyde Park is close, and if they want shopping, we could go to Oxford Street by Tube."]],
 greenwich:[["It's so far from central London!","I see your point, but it takes about 30–40 minutes, and the boat into town is like a free tour."],["The Royal Observatory is closed!","Unfortunately, yes — but the National Maritime Museum is free, and the view from the park is still amazing."],["The evenings will be boring.","They're quieter, that's true — but after a long day in London, I'd rather have a calm evening by the river."]]
};
const PERSUADE_GEN=[["Why didn't you choose a hotel with a swimming pool?","Because location is more important. If I were you, I'd rather be close to the sights than swim!"],["What if it rains all week?","Then we'll use the museums and covered markets near the hotel — I've got a Plan B for every day."]];
function renderPersuade(){
 const box=$('hotelPersuade'); if(!box) return; const h=hotel(); const deck=[...(PERSUADE[h.id]||[]),...PERSUADE_GEN];
 const st=(P().pers ??= {}); const s=(st[h.id] ??= {i:0,mood:0});
 const [obj,model]=deck[s.i%deck.length]; const faces=['😒','😕','😐','🙂','😍'];
 box.innerHTML=`${howTo(`your trainer plays your <b>doubtful partner</b> and reads the objection. Defend <b>${E(h.name)}</b> with <i>Yes, but… · That's true, but… · I see your point, but… · Don't worry, we could…</i>. If the answer is convincing, the trainer presses <b>😊 Convinced</b>. Five convinced answers = booked!`)}
 <div class="pl-persuade"><div class="pl-partner"><span class="pl-face">${faces[Math.min(s.mood,4)]}</span><div><small>YOUR PARTNER SAYS…</small><p class="pl-bubble">“${E(obj)}” ${sayB(obj)}</p></div></div>
  <div class="pl-meter"><span style="width:${Math.min(s.mood,5)*20}%"></span></div><p class="small">Persuasion meter: ${Math.min(s.mood,5)} / 5 ${s.mood>=5?'· ✅ <b>Booked!</b> Your partner agrees.':''}</p>
  <p class="pl-frame">🪜 Yes, ___, but ___. · That's true, but ___. · Don't worry: if ___, we'll ___.</p>
  ${modelBox(`“${E(model)}” ${sayB(model)}`)}
  <div class="actions"><button type="button" data-pyes>😊 Convinced!</button><button type="button" class="secondary" data-pno>😕 Not convinced — try again</button><button type="button" class="secondary" data-pnext>Next objection ➜</button></div></div>`;
 box.querySelector('[data-pyes]').onclick=()=>{s.mood++;s.i++;mark('pers_'+h.id+'_'+(s.i%deck.length),true);if(s.mood===5){toast('✅ Booked! Your partner is convinced.');burst(box);}renderPersuade();};
 box.querySelector('[data-pno]').onclick=()=>{toast('Try again: give a reason with “because” or offer a solution with “we could…”');};
 box.querySelector('[data-pnext]').onclick=()=>{s.i++;save();renderPersuade();};
}

/* =========================================================
   STEP 2 · MAP TOOLS · MY MAP IN WORDS · DETECTIVE · TALK
   ========================================================= */
let wheelOn=false, det=null;
function renderMapTools(){
 const box=$('mapTools'); if(!box) return;
 if(!window.L){box.innerHTML='<p class="small">🔌 The interactive map needs an internet connection. The games below still work with the buttons.</p>';return;}
 const places=myPlaces().filter(id=>ACTS[id]?.ll);
 box.innerHTML=`<div class="pl-maptools"><div class="pl-row"><button type="button" data-mz="in">＋ Zoom in</button><button type="button" data-mz="out">－ Zoom out</button><button type="button" class="secondary" data-mz="hotel">🏨 My hotel</button><button type="button" class="secondary" data-mz="fit">🗺️ All my places</button><button type="button" class="secondary" data-mz="full">⛶ Big map</button><button type="button" class="secondary ${wheelOn?'is-picked':''}" data-mz="wheel">🖱️ Mouse-wheel zoom: ${wheelOn?'ON':'OFF'}</button></div>
  ${places.length?`<div class="pl-fly"><small>Fly to:</small>${places.map(id=>`<button type="button" class="pl-chip" data-fly="${id}">${ACTS[id].icon} ${E(nm(ACTS[id]))}</button>`).join('')}</div>`:''}</div>`;
 box.querySelectorAll('[data-mz]').forEach(b=>b.onclick=()=>{if(!MYMAP)return;const k=b.dataset.mz;
  if(k==='in')MYMAP.zoomIn();if(k==='out')MYMAP.zoomOut();if(k==='hotel')MYMAP.flyTo(hotel().ll,16);
  if(k==='fit'){const pts=[hotel().ll,...myPlaces().map(id=>ACTS[id]?.ll).filter(Boolean)];pts.length>1?MYMAP.fitBounds(pts,{padding:[40,40]}):MYMAP.setView(hotel().ll,14);}
  if(k==='wheel'){wheelOn=!wheelOn;wheelOn?MYMAP.scrollWheelZoom.enable():MYMAP.scrollWheelZoom.disable();renderMapTools();}
  if(k==='full')bigMap(true);});
 box.querySelectorAll('[data-fly]').forEach(b=>b.onclick=()=>{const a=ACTS[b.dataset.fly];MYMAP.flyTo(a.ll,17);$('myMapWrap').scrollIntoView({behavior:'smooth',block:'center'});});
}
function bigMap(on){const w=$('myMapWrap');if(!w)return;w.classList.toggle('pl-full',on);document.body.classList.toggle('pl-noscroll',on);
 let x=w.querySelector('.pl-exit');if(on&&!x){x=document.createElement('button');x.type='button';x.className='pl-exit';x.textContent='✕ Close the big map';x.onclick=()=>bigMap(false);w.prepend(x);}if(!on)x?.remove();
 if(MYMAP){MYMAP.scrollWheelZoom[on||wheelOn?'enable':'disable']();setTimeout(()=>MYMAP.invalidateSize(),120);}}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('myMapWrap')?.classList.contains('pl-full'))bigMap(false);});

function renderMapTour(){
 const box=$('mapTour'); if(!box) return; const h=hotel();
 const ids=myPlaces().filter(id=>ACTS[id]?.ll);
 if(!ids.length){box.innerHTML='<p class="small pulse-tip">👉 Add some places to your map first (＋ Add to my list &amp; map in Section 02, or the restaurant cards in Step 3). Then this box describes <b>your</b> map, place by place.</p>';return;}
 const rows=ids.map(id=>({id,a:ACTS[id],w:where(id)})).sort((x,y)=>x.w.adv.k-y.w.adv.k);
 const cl=rows[0],far=rows[rows.length-1];
 let pairBest=null;for(let i=0;i<rows.length;i++)for(let j=i+1;j<rows.length;j++){const k=kmBetween(rows[i].a.ll,rows[j].a.ll);if(!pairBest||k<pairBest.k)pairBest={k,a:rows[i].a,b:rows[j].a};}
 const sup=[`${nm(cl.a)} is the closest place to our hotel — ${cl.w.adv.mode==='walk'?`only ${cl.w.adv.m} minutes on foot`:kmTxt(cl.w.adv.k)+' away'}.`];
 if(rows.length>1)sup.push(`${nm(far.a)} is the furthest: ${kmTxt(far.w.adv.k)} away, so ${far.w.adv.mode==='walk'?'we can still walk':'we\'ll need '+(far.w.adv.mode==='dlr'?'the DLR or the river boat':'the Tube')}.`);
 if(pairBest){const m=walkMin(pairBest.k);sup.push(`${nm(pairBest.a)} and ${mid(pairBest.b)} are only ${m<=35?m+' minutes apart on foot':pairBest.k.toFixed(1)+' km apart'}, so we could visit them on the same day.`);}
 box.innerHTML=`${howTo('each card gives you the <b>facts</b> (direction · distance · how). Look at the facts, <b>say the sentence yourself</b>, then open 👀 Model to compare. Use the 📍 button to zoom in on the place.')}
 <div class="pl-tourgrid">${rows.map(r=>`<div class="pl-tour"><div class="pl-tour-top"><span>${r.a.icon}</span><b>${E(r.a.name)}</b><button type="button" class="pl-mini" data-tfly="${r.id}">📍</button></div>
  <div class="pl-facts"><span>🧭 ${E(r.w.dir)}</span><span>🌊 ${r.w.side.includes('same')?'same side':'other side'} of the river</span><span>📏 ${r.w.adv.k.toFixed(1)} km</span><span>${r.w.adv.icon} ${r.w.adv.mode==='walk'||r.w.adv.mode==='mix'?r.w.adv.m+' min':E(r.w.adv.label)}</span></div>
  <p class="pl-frame">___ is ___ of our hotel, ___. It's about ___ away, so ___.</p>
  ${modelBox(`<p><b>WHERE</b> ${E(r.w.w)}</p><p><b>HOW FAR</b> ${E(r.w.f)}</p><p><b>HOW</b> ${E(r.w.how)} ${E(r.w.nb)}</p>${sayB(r.w.all,'▶ Listen')}`)}</div>`).join('')}</div>
 <div class="say-order"><b>🏆 The superlatives of my map</b>${sup.map(s=>`<p>${E(s)} ${sayB(s)}</p>`).join('')}</div>`;
 box.querySelectorAll('[data-tfly]').forEach(b=>b.onclick=()=>{if(!MYMAP)return;MYMAP.flyTo(ACTS[b.dataset.tfly].ll,17);$('myMapWrap').scrollIntoView({behavior:'smooth',block:'center'});});
}

/* --- map detective --- */
function detPool(){return Object.values(ACTS).filter(a=>a.ll&&a.id!=='r_picnic');}
function detClues(id){const w=where(id),a=ACTS[id];return [`It's ${w.dir} of your hotel, ${w.side}.`,`It's ${kmTxt(w.adv.k)} from your hotel. ${w.adv.mode==='walk'?'You can walk there.':w.adv.mode==='mix'?'It\'s a long walk.':'It\'s too far to walk.'}`,`It's ${kindOf(id)}.`,w.nb?w.nb.replace(/^It's/,'It\'s'):`It's in ${a.area?a.area.split(' · ')[0]:'London'}.`];}
function renderDetective(){
 const box=$('mapDetective'); if(!box) return; const st=(P().det ??= {score:0,found:0,played:0});
 if(!det){box.innerHTML=`${howTo('the game hides the names on the map. Read the clue aloud, then <b>tap the pin</b> you think is right. Fewer clues = more points (4 → 1). Then swap roles: <b>you</b> describe a place, your trainer finds it!')}
  <div class="pl-detective"><div class="pl-row"><button type="button" data-dstart>🔍 Start a mystery</button><span class="pl-score">⭐ ${st.score} points · ${st.found} found</span></div>
  <div class="pl-swap"><b>🔄 Swap roles · you describe, your trainer guesses</b><p class="pl-frame">I'm thinking of a place. It's ___ of our hotel (north / south-east…). It's on the same side / the other side of the river. It's about ___ away. It's a museum / a market / a place with great views. It's near ___.</p></div></div>`;
  box.querySelector('[data-dstart]').onclick=startDet;return;}
 const a=ACTS[det.id],clues=detClues(det.id);
 box.innerHTML=`<div class="pl-detective active"><span class="tasklabel">MYSTERY PLACE</span>
  <ol class="pl-clues">${clues.slice(0,det.shown).map(c=>`<li>${E(c)} ${sayB(c)}</li>`).join('')}</ol>
  ${det.msg?`<div class="feedback ${det.ok?'ok':'no'}">${det.msg}</div>`:''}
  <div class="actions">${det.ok?`<button type="button" data-dstart>🔍 Next mystery</button><button type="button" class="secondary" data-dstop>Stop the game</button>`:`<button type="button" class="secondary" data-dmore ${det.shown>=clues.length?'disabled':''}>💡 Another clue (−1 point)</button><button type="button" class="secondary" data-dgive>🏳️ Show me</button><button type="button" class="secondary" data-dstop>Stop</button>`}<span class="pl-score">Worth: ${Math.max(1,5-det.shown)} pt${5-det.shown>1?'s':''} · ⭐ ${st.score}</span></div>
  ${window.L?'<p class="small">👆 Tap a pin on the map above (names are hidden while you play). Zoom with ＋ / －.</p>':`<div class="pl-row">${det.opts.map(o=>`<button type="button" class="pl-chip" data-dpick="${o}">${ACTS[o].icon} ${E(ACTS[o].name)}</button>`).join('')}</div>`}</div>`;
 box.querySelector('[data-dstart]')?.addEventListener('click',startDet);
 box.querySelector('[data-dstop]')?.addEventListener('click',()=>{det=null;renderMyMap();renderDetective();});
 box.querySelector('[data-dmore]')?.addEventListener('click',()=>{det.shown++;renderDetective();});
 box.querySelector('[data-dgive]')?.addEventListener('click',()=>{det.ok=true;det.msg=`It was <b>${E(a.name)}</b>. ${E(where(det.id).all)} ${sayB(where(det.id).all)}`;if(MYMAP)MYMAP.flyTo(a.ll,16);st.played++;save();renderDetective();});
 box.querySelectorAll('[data-dpick]').forEach(b=>b.onclick=()=>detGuess(b.dataset.dpick));
}
function startDet(){const pool=detPool().filter(a=>!det||a.id!==det.id);const t=rand(pool);det={id:t.id,shown:1,ok:false,msg:'',opts:shuffle([t.id,...shuffle(pool.filter(a=>a.id!==t.id)).slice(0,3).map(a=>a.id)])};
 if(window.L){state.base.mapView='all';save();if($('mapView'))$('mapView').value='all';renderMyMap();if(MYMAP)setTimeout(()=>MYMAP.fitBounds(detPool().map(a=>a.ll),{padding:[30,30]}),150);$('myMapWrap')?.scrollIntoView({behavior:'smooth',block:'center'});}
 renderDetective();}
function detGuess(id){if(!det||det.ok)return;const st=P().det;const target=ACTS[det.id];
 if(id===det.id){const pts=Math.max(1,5-det.shown);st.score+=pts;st.found++;st.played++;det.ok=true;mark('det_'+det.id,true);
  det.msg=`✓ Yes! It's <b>${E(target.name)}</b> (+${pts} point${pts>1?'s':''}). Now say the full sentence: <i>${E(where(det.id).all)}</i> ${sayB(where(det.id).all)}`;burst($('mapDetective'));if(MYMAP)MYMAP.flyTo(target.ll,16);}
 else{const g=ACTS[id]||HOTELS.find(h=>h.id===id);const w=ACTS[id]?where(id):null;det.msg=`✗ No — that's <b>${E(g?.name||'a hotel')}</b>. ${w?E(w.w):''} Try again!`;if(det.shown<4)det.shown++;}
 save();renderDetective();}
function attachDetective(){ // hides names and listens for taps while the game is on
 if(!det||!window.L||!MAPLAYER)return;
 MAPLAYER.eachLayer(l=>{if(!(l instanceof L.Marker))return;l.unbindTooltip();l.unbindPopup();const ll=l.getLatLng();
  const hit=Object.values(ACTS).find(a=>a.ll&&Math.abs(a.ll[0]-ll.lat)<1e-6&&Math.abs(a.ll[1]-ll.lng)<1e-6)||HOTELS.find(h=>Math.abs(h.ll[0]-ll.lat)<1e-6&&Math.abs(h.ll[1]-ll.lng)<1e-6);
  if(hit)l.on('click',()=>detGuess(hit.id));});}

/* --- talk about my map (trainer asks) --- */
function renderMapTalk(){
 const box=$('mapTalk'); if(!box) return; const h=hotel(); const ids=myPlaces().filter(id=>ACTS[id]?.ll);
 const rows=ids.map(id=>({id,a:ACTS[id],adv:travelAdvice(h.ll,ACTS[id].ll)})).sort((x,y)=>x.adv.k-y.adv.k);
 const near15=rows.filter(r=>r.adv.mode==='walk'&&r.adv.m<=15);
 const other=rows.filter(r=>SOUTH.has(r.id)!==SOUTH.has(h.id));
 const museum=rows.find(r=>/museum|tate/i.test(r.a.name)&&!r.a.food); const eat=museum&&RESTAURANTS.filter(r=>r.ll).map(r=>({r,k:kmBetween(r.ll,museum.a.ll)})).sort((x,y)=>x.k-y.k)[0];
 const Q=[
  ['Which place on your map is the closest to your hotel?','The closest place is ___. It\'s only ___ minutes\' walk.',rows[0]?`The closest place is ${mid(rows[0].a)}. ${rows[0].adv.mode==='walk'?`It's only ${rows[0].adv.m} minutes' walk from our hotel.`:`It's ${kmTxt(rows[0].adv.k)} away.`}`:''],
  ['And the furthest? How will you get there?','The furthest is ___. It\'s about ___ km away, so we\'ll ___.',rows.length>1?`The furthest is ${mid(rows[rows.length-1].a)}. It's ${kmTxt(rows[rows.length-1].adv.k)} away, so we'll take ${rows[rows.length-1].adv.mode==='dlr'?'the DLR or the river boat':rows[rows.length-1].adv.mode==='tube'?'the Tube':'a bus, or walk if we feel energetic'}.`:''],
  ['If it\'s raining, which places can you reach in less than 15 minutes on foot?','We can walk to ___ and ___ — they\'re both under fifteen minutes away.',near15.length?`We can walk to ${listJoin(near15.map(r=>mid(r.a)))} — ${near15.length>1?"they're all":"it's"} less than fifteen minutes away, so we won't get too wet.`:`None of my places is under fifteen minutes away, so if it rains, we'd better take the bus.`],
  ['What\'s on the other side of the river from your hotel?','___ is on the other side of the river, so we\'ll cross ___ Bridge.',other.length?`${cap(listJoin(other.map(r=>mid(r.a))))} ${other.length>1?'are':'is'} on the other side of the river from our hotel, so we'll cross one of the bridges — it's a lovely walk.`:'All my places are on the same side of the river as our hotel — very convenient!'],
  ['On your museum day, where will you have lunch? How far is it from the museum?','We\'ll have lunch at ___. It\'s only ___ from the museum.',museum&&eat?`On our museum day, we'll have lunch at ${eat.r.short}. It's only ${walkMin(eat.k)} minutes' walk from ${mid(museum.a)}.`:'Add a museum to your map to answer this one!'],
  ['Describe the way from your hotel to one of your places in three steps.','First, we ___. Then we ___. Finally, ___.',rows[0]?`First, we leave the hotel and head ${compass(h.ll,rows[0].a.ll)}. Then we walk for about ${rows[0].adv.m} minutes${SOUTH.has(rows[0].id)!==SOUTH.has(h.id)?' and cross the river':''}. Finally, we arrive at ${mid(rows[0].a)}.`:''],
  ['Which two places would you visit on the same day? Why?','I\'d visit ___ and ___ on the same day, because they\'re close together.','']
 ];
 const st=(P().talk ??= {});
 box.innerHTML=`${howTo('your trainer asks the question (▶). You answer <b>looking at your map</b>, using the frame. Then open the model — it is built from <b>your</b> hotel and <b>your</b> places. Tick ✓ when you\'ve answered.')}
 ${!rows.length?'<p class="small pulse-tip">👉 Add places to your map first — the models need your places.</p>':''}
 <div class="pl-talk">${Q.map(([q,f,m],i)=>`<div class="pl-talkq ${st[i]?'ok':''}"><span class="tasklabel">Q${i+1}</span><h4>${E(q)} ${sayB(q)}</h4><p class="pl-frame">🪜 ${E(f)}</p>${m?modelBox(`“${E(m)}” ${sayB(m)}`,'👀 Model from my map'):''}<label class="rp-done"><input type="checkbox" data-talk="${i}" ${st[i]?'checked':''}> I answered ✓</label></div>`).join('')}</div>`;
 box.querySelectorAll('[data-talk]').forEach(c=>c.onchange=()=>{st[c.dataset.talk]=c.checked;save();c.closest('.pl-talkq').classList.toggle('ok',c.checked);});
}

/* =========================================================
   STEP 3 · GOOD IDEA / BAD IDEA · FAMILY FOOD FIGHT
   ========================================================= */
function goodBadRound(){
 const at=rand(ATTRACTIONS.filter(a=>a.ll)); const r=rand(RESTAURANTS.filter(x=>x.ll)); const k=kmBetween(at.ll,r.ll), m=walkMin(k);
 const sits=[
  {t:`☔ It's pouring. You're at ${nm(at).replace(/^The /,'the ')} and it's lunchtime.`,ok:r.wx!=='outdoor'&&m<=15,why:r.wx==='outdoor'?`${r.short} is open-air — we'd get soaked!`:m>15?`${cap(r.short)} is ${m<=35?m+' minutes':k.toFixed(1)+' km'} away — too far in the rain.`:`It's indoors${r.wx==='covered'?' (covered)':''} and only ${m} minutes from ${nm(at).replace(/^The /,'the ')}.`},
  {t:`🌱 Your vegetarian teenager chooses lunch. You're near ${nm(at).replace(/^The /,'the ')}.`,ok:r.veg&&m<=20,why:!r.veg?`There aren't many vegetarian options at ${r.short}.`:m>20?`It has veggie options, but it's ${m<=35?m+' minutes':k.toFixed(1)+' km'} away from ${nm(at).replace(/^The /,'the ')}.`:`There are vegetarian options and it's only ${m} minutes away.`},
  {t:`💷 Money is tight today. You're near ${nm(at).replace(/^The /,'the ')}.`,ok:(r.price==='£'||r.price==='£–££')&&m<=20,why:!(r.price==='£'||r.price==='£–££')?`${cap(r.short)} is ${r.price} — not the cheapest option.`:m>20?`It's cheap, but it's too far from ${nm(at).replace(/^The /,'the ')}.`:`It's cheap (${r.price}) and close by.`}
 ];
 return Object.assign(rand(sits),{r,at});
}
function renderGoodBad(){
 const box=$('goodBad'); if(!box) return; const st=(P().gb ??= {right:0,total:0,streak:0,best:0});
 const cur=(P().gbCur ??= null)||(P().gbCur=(()=>{const x=goodBadRound();return {t:x.t,ok:x.ok,why:x.why,rid:x.r.id};})());
 const r=ACTS[cur.rid];
 box.innerHTML=`${howTo('read the situation and the restaurant. Tap 👍 or 👎 — then <b>say why</b> with the frame. Build a streak!')}
 <div class="pl-gb"><div class="scenario-card">${E(cur.t)}</div>
  <div class="pl-gbcard"><span>${r.icon}</span><div><b>${E(r.name)}</b><small>${E(r.kind)} · ${E(r.area)} · ${r.price} · ${WXTAG[r.wx]} · ${r.veg?'🌱 veggie options':'🥩 few veggie options'}</small></div></div>
  ${cur.answered===undefined?`<div class="pl-row pl-big"><button type="button" data-gb="1">👍 Good idea</button><button type="button" data-gb="0" class="secondary">👎 Bad idea</button></div>`:
   `<div class="feedback ${cur.answered===cur.ok?'ok':'no'}">${cur.answered===cur.ok?'✓ Right!':'✗ Not quite!'} It's a ${cur.ok?'good':'bad'} idea: ${E(cur.why)}</div>
    <p class="pl-frame">🗣️ Say it: “${cur.ok?`${cap(r.short)} is a good idea, because`:`I don't think ${r.short} is a good idea, because`} ${E(lcFirst(cur.why))}” ${sayB(`${cur.ok?`${cap(r.short)} is a good idea, because`:`I don't think ${r.short} is a good idea, because`} ${lcFirst(cur.why)}`)}</p>
    <button type="button" data-gbnext>Next situation ➜</button>`}
  <div class="pl-scoreboard"><div><b>${st.right}/${st.total}</b><small>Correct</small></div><div><b>🔥 ${st.streak}</b><small>Streak</small></div><div><b>${st.best}</b><small>Best streak</small></div></div></div>`;
 box.querySelectorAll('[data-gb]').forEach(b=>b.onclick=()=>{const ans=b.dataset.gb==='1';cur.answered=ans;st.total++;if(ans===cur.ok){st.right++;st.streak++;st.best=Math.max(st.best,st.streak);burst(box);}else st.streak=0;mark('gb_'+(st.total%10),ans===cur.ok);renderGoodBad();});
 box.querySelector('[data-gbnext]')?.addEventListener('click',()=>{P().gbCur=null;save();renderGoodBad();});
}
const lcFirst = s => s.charAt(0).toLowerCase()+s.slice(1);
function renderFoodFight(){
 const box=$('foodFight'); if(!box) return; const h=hotel(); const st=(P().ff ??= {a:'',b:'',happy:{},choice:''});
 const eats=RESTAURANTS.filter(r=>r.ll);
 const def=[...state.base.eats.filter(id=>ACTS[id]?.ll),...eats.map(r=>r.id)];
 if(!st.picked||!ACTS[st.a])st.a=def[0]; if(!st.picked||!ACTS[st.b]||st.b===st.a)st.b=def.find(x=>x!==st.a);
 const A=ACTS[st.a],B=ACTS[st.b],aA=travelAdvice(h.ll,A.ll),aB=travelAdvice(h.ll,B.ll),kAB=kmBetween(A.ll,B.ll),mAB=walkMin(kAB);
 const near=r=>{let best=null;state.wishlist.filter(id=>ACTS[id]?.ll).forEach(id=>{const k=kmBetween(ACTS[id].ll,r.ll);if(!best||k<best.k)best={k,id};});return best;};
 const nA=near(A),nB=near(B);
 const dist=a=>a.mode==='walk'||a.mode==='mix'?`${a.m} min walk`:`${a.k.toFixed(1)} km · ${a.icon}`;
 const cheaper=A.price.length===B.price.length?null:(A.price.length<B.price.length?A:B);
 const closer=aA.k<aB.k?A:B;
 const S=[`${cap(closer.short)} is closer to our hotel than ${closer===A?B.short:A.short}.`,
  cheaper?`${cap(cheaper.short)} is cheaper than ${cheaper===A?B.short:A.short}.`:`They're both about the same price (${A.price}).`,
  `${cap(A.short)} and ${B.short} are ${mAB<=35?`about ${mAB} minutes apart on foot`:`${kAB.toFixed(1)} kilometres apart — too far to walk`}.`,
  A.wx!=='outdoor'&&B.wx==='outdoor'?`If it rains, ${A.short} is a better choice, because ${B.short} is open-air.`:B.wx!=='outdoor'&&A.wx==='outdoor'?`If it rains, ${B.short} is a better choice, because ${A.short} is open-air.`:`Both places are fine if it rains.`];
 const FAM=[
  {k:'veg',who:'🌱 Your vegetarian teenager',q:'Is there anything I can eat there?',m:A.veg&&B.veg?`Yes, don't worry — both places have vegetarian options.`:A.veg?`At ${A.short}, yes. At ${B.short}, there isn't much for you, so I'd rather go to ${A.short}.`:B.veg?`At ${B.short}, yes. At ${A.short}, there isn't much for you, so I'd rather go to ${B.short}.`:`Not much, to be honest — so we'd better choose another place.`},
  {k:'nut',who:'🥜 Your teenager with a nut allergy',q:"What about my allergy?",m:`We'll tell the staff about your nut allergy as soon as we arrive, and we'll ask for the allergen information. In the UK, restaurants have to give it to you.`},
  {k:'money',who:'💷 Your partner',q:'Which one is cheaper?',m:cheaper?`${cap(cheaper.short)} is cheaper (${cheaper.price}). ${cheaper===A?B.short:A.short} is a bit more expensive (${(cheaper===A?B:A).price}).`:`They're about the same price, so let's choose the closer one.`},
  {k:'legs',who:'🦵 Everybody (tired legs!)',q:'Which one is closer? My feet hurt!',m:`${cap(closer.short)} is closer: it's ${dist(closer===A?aA:aB)} from the hotel${(closer===A?nA:nB)?`, and only ${walkMin((closer===A?nA:nB).k)} minutes from ${mid(ACTS[(closer===A?nA:nB).id])}`:''}.`},
  {k:'rain',who:'☔ The weather forecast',q:'And if it rains?',m:S[3]}
 ];
 const happy=FAM.filter(f=>st.happy[f.k]).length;
 const opt=id=>eats.map(r=>`<option value="${r.id}" ${r.id===id?'selected':''}>${r.icon} ${E(r.name)}${state.base.eats.includes(r.id)?' ★':''}</option>`).join('');
 box.innerHTML=`${howTo('choose <b>two</b> places (★ = on your map). Read the comparison, then each family member asks a question. Answer with a <b>comparative</b> and a <b>reason</b>; the trainer taps 😊 if the answer is clear. Finally, announce the decision!')}
 <div class="pl-ff"><div class="formgrid"><label>Place A<select data-ffa>${opt(st.a)}</select></label><label>Place B<select data-ffb>${opt(st.b)}</select></label></div>
  <table class="dist-table pl-fftable"><thead><tr><th></th><th>${A.icon} ${E(A.short)}</th><th>${B.icon} ${E(B.short)}</th></tr></thead><tbody>
   <tr><td>From ${E(h.name)}</td><td>${dist(aA)}</td><td>${dist(aB)}</td></tr>
   <tr><td>Nearest of my places</td><td>${nA?`${walkMin(nA.k)} min from ${E(mid(ACTS[nA.id]))}`:'—'}</td><td>${nB?`${walkMin(nB.k)} min from ${E(mid(ACTS[nB.id]))}`:'—'}</td></tr>
   <tr><td>Price guide</td><td>${A.price}</td><td>${B.price}</td></tr><tr><td>Vegetarian</td><td>${A.veg?'🌱 yes':'🥩 few options'}</td><td>${B.veg?'🌱 yes':'🥩 few options'}</td></tr>
   <tr><td>Rain</td><td>${WXTAG[A.wx]}</td><td>${WXTAG[B.wx]}</td></tr><tr><td>A ↔ B</td><td colspan="2">${mAB<=35?`🚶 ${mAB} min apart`:`${kAB.toFixed(1)} km apart`}</td></tr></tbody></table>
  ${modelBox(S.map(s=>`<p>${E(s)} ${sayB(s)}</p>`).join(''),'👀 Four comparison sentences')}
  <div class="pl-famgrid">${FAM.map(f=>`<div class="pl-fam ${st.happy[f.k]?'happy':''}"><small>${E(f.who)}</small><p class="pl-bubble">“${E(f.q)}” ${sayB(f.q)}</p>${modelBox(`“${E(f.m)}” ${sayB(f.m)}`)}<button type="button" class="${st.happy[f.k]?'is-picked':'secondary'}" data-ffhappy="${f.k}">${st.happy[f.k]?'😊 Happy!':'😐 → 😊'}</button></div>`).join('')}</div>
  <div class="pl-meter"><span style="width:${happy/FAM.length*100}%"></span></div><p class="small">Family happiness: ${happy} / ${FAM.length}</p>
  <div class="actions"><button type="button" data-ffpick="a">🏁 We choose ${E(A.short)}</button><button type="button" data-ffpick="b">🏁 We choose ${E(B.short)}</button></div>
  ${st.choice?(()=>{const C=st.choice==='a'?A:B,O=st.choice==='a'?B:A,t=`So, we've decided to go to ${C.short}, because ${C===closer?"it's closer to the hotel":cheaper===C?"it's cheaper":C.veg&&!O.veg?"there are more vegetarian options":"it suits everybody"}. We could try ${O.short} another day.`;return `<div class="say-order chosen-box"><b>📣 Announce it:</b><p>“${E(t)}” ${sayB(t)}</p></div>`;})():''}</div>`;
 box.querySelector('[data-ffa]').onchange=e=>{st.picked=true;st.a=e.target.value;st.happy={};st.choice='';save();renderFoodFight();};
 box.querySelector('[data-ffb]').onchange=e=>{st.picked=true;st.b=e.target.value;st.happy={};st.choice='';save();renderFoodFight();};
 box.querySelectorAll('[data-ffhappy]').forEach(b=>b.onclick=()=>{const k=b.dataset.ffhappy;st.happy[k]=!st.happy[k];save();renderFoodFight();if(FAM.every(f=>st.happy[f.k])){toast('🎉 The whole family is happy!');burst($('foodFight'));}});
 box.querySelectorAll('[data-ffpick]').forEach(b=>b.onclick=()=>{st.choice=b.dataset.ffpick;mark('foodfight',true);save();renderFoodFight();});
}

/* =========================================================
   STEP 5 · CONNECTORS & PLAN B CARD GAME
   ========================================================= */
const CONN=[
 ['Take a brolly ___ it rains.','in case','Precaution = in case.'],
 ["We'll walk ___ it rains.",'unless','unless = if it doesn\'t.'],
 ["Let's leave now, ___ we'll miss the boat.",'otherwise','otherwise = or else / sinon.'],
 ["The Eye is closed, so let's go to Tate Modern ___.",'instead','instead = à la place (at the end).'],
 ["___ the Tube is on strike, we'll take the river boat.",'If','If + present → will.'],
 ['Bring some water ___ it gets really hot.','in case','A precaution again: in case.'],
 ["We'll have a picnic ___ it's too windy.",'unless','= if it isn\'t too windy.'],
 ["Book the tickets online, ___ you'll queue for ages.",'otherwise','otherwise = if you don\'t.']
];
function renderConn(){gapGame('connectorDrop','conn',['If','unless','in case','otherwise','instead'],CONN,{intro:'Tap a connector, then tap the gap (or drag it). You can use a connector more than once.'});}
const PLANB_EXTRA=[
 {sc:"🏨 It's 11 am. Your room isn't ready — check-in is at 3 pm.",say:"Our room isn't ready yet, so could we leave our bags here? We'll explore the area and come back at three."},
 {sc:"⛴️ The river boat is cancelled because of strong winds.",say:"The boat's cancelled because of the wind, so we'd better take the DLR instead. Otherwise we'll be late."},
 {sc:"🎟️ The Sky Garden is fully booked today.",say:"It's fully booked today. Why don't we book for Thursday morning, and go to Tate Modern instead? The view from the top floor is free too."},
 {sc:"🛍️ It's Monday and the market you wanted is closed.",say:"Unfortunately the market is closed today, so let's swap: we'll go to the museum today and the market on Saturday."},
 {sc:"🌱 The restaurant has nothing for your vegetarian teenager.",say:"There's nothing vegetarian on the menu, so we'd better try another place. There's a Lebanese café nearby with lots of veggie dishes — shall we go there instead?"},
 {sc:"🚶 Google Maps says 40 minutes on foot — the teenagers refuse to walk.",say:"Forty minutes is too far, I agree. Let's take the bus — it's only fifteen minutes, and we can sit upstairs."}
];
let pbStop=null;
function renderPlanB(){
 const box=$('planBCards'); if(!box) return; const deck=[...WHATIF.map(w=>({sc:w.sc,say:w.say})),...PLANB_EXTRA];
 const st=(P().pb ??= {i:0,stars:0,rounds:0,ticks:[],drawn:false});
 const c=deck[st.i%deck.length]; const ING=['① I say what\'s wrong','② a modal (could / should / \'d better)','③ a connector (if / unless / in case / otherwise / instead)','④ a reason (because / so / since)'];
 box.innerHTML=`${howTo('press 🃏 Draw a card. Read the problem aloud, then you have <b>45 seconds</b> to solve it out loud. Your trainer ticks each ingredient you use (1 ⭐ each). Then compare with the model. Swap roles sometimes: the trainer solves, you tick!')}
 <div class="pl-pb">${st.drawn?`<div class="pl-pbcard"><span class="tasklabel">PROBLEM ${st.i%deck.length+1} / ${deck.length}</span><p>${E(c.sc)}</p>${sayB(c.sc.replace(/^\S+\s/,''),'▶ Read it')}</div>
  <div class="pl-row"><button type="button" data-pbgo>▶ 45 seconds</button><span class="pl-timer" data-pbtimer>⏱️ 45s</span></div>
  <div class="pl-tickrow">${ING.map((t,k)=>`<button type="button" class="pl-tick ${st.ticks.includes(k)?'on':''}" data-pbt="${k}">${E(t)}</button>`).join('')}</div>
  ${modelBox(`“${E(c.say)}” ${sayB(c.say)}`)}
  <div class="actions"><button type="button" data-pbdone>⭐ Score it (${st.ticks.length}) & draw the next card</button></div>`:`<div class="pl-pbback" data-pbdraw>🃏<b>Draw a card</b><small>${deck.length} problems in the deck</small></div>`}
  <div class="pl-scoreboard"><div><b>⭐ ${st.stars}</b><small>Stars</small></div><div><b>${st.rounds}</b><small>Problems solved</small></div><div><b>${st.rounds?(st.stars/st.rounds).toFixed(1):'—'}</b><small>Stars per card</small></div></div></div>`;
 box.querySelector('[data-pbdraw]')?.addEventListener('click',()=>{st.drawn=true;st.ticks=[];save();renderPlanB();});
 box.querySelector('[data-pbgo]')?.addEventListener('click',()=>{pbStop&&pbStop();pbStop=timer(box.querySelector('[data-pbtimer]'),45,()=>toast('⏰ Time! Trainer: tick the ingredients.'));});
 box.querySelectorAll('[data-pbt]').forEach(b=>b.onclick=()=>{const k=+b.dataset.pbt;st.ticks=st.ticks.includes(k)?st.ticks.filter(x=>x!==k):[...st.ticks,k];save();renderPlanB();});
 box.querySelector('[data-pbdone]')?.addEventListener('click',()=>{pbStop&&pbStop();st.stars+=st.ticks.length;st.rounds++;mark('pbc_'+(st.i%deck.length),st.ticks.length>=3);if(st.ticks.length===4){toast('⭐⭐⭐⭐ Perfect Plan B!');burst(box);}st.i++;st.ticks=[];save();renderPlanB();});
}

/* =========================================================
   STEP 6 · FAMILY SHOWDOWN
   ========================================================= */
function showdownDeck(){
 const h=hotel(), f=typeof planFacts==='function'?safe(planFacts):{}; const eats=state.base.eats.map(id=>ACTS[id]).filter(Boolean);
 const nonVeg=eats.find(r=>!r.veg); const anyEat=eats[0];
 let longDay=null;try{for(let i=0;i<14;i++){const legs=dayLegs(i).filter(l=>l.adv.mode==='walk'||l.adv.mode==='mix');const m=legs.reduce((s,l)=>s+l.adv.m,0);if(m&&(!longDay||m>longDay.m))longDay={i,m};}}catch(e){}
 const D=[
  {who:'t1',q:`Why do we have to stay at ${h.name.replace(/^The /,'the ')}?`,m:{reason:`Because it's in ${h.area.split(' · ')[0]}, so ${(()=>{const p=h.pros.find(x=>!x.includes(h.area.split(' · ')[0]))||h.pros[0];return p.charAt(0).toLowerCase()+p.slice(1);})()}`,deal:`I know it isn't perfect, but if you don't like it, you can choose the restaurant every evening — deal?`,promise:`I'll show you on the map — you'll see, everything is close. I promise you'll love it.`}},
  {who:'t2',q:'Museums are SO boring!',m:{reason:`They aren't all boring! The Science Museum is interactive, and it's free — so we don't have to pay.`,deal:`OK, let's compromise: one museum in the morning, and you choose the afternoon activity.`,promise:`We'll only stay two hours, and then we'll go somewhere you choose. I promise!`}},
  {who:'p',q:'This holiday is going to cost a fortune!',m:{reason:`Not really — lots of museums are free, and we'll have a picnic on sunny days, so we'll save money.`,deal:`Why don't we set a budget for each day? If we spend less one day, we can treat ourselves the next.`,promise:`I'll check the prices before we book anything, and I'll keep all the receipts.`}},
  {who:'t1',q:"Can't we have a lie-in one morning?",m:{reason:`Yes — on Sunday we're staying near the hotel, so we don't have to get up early.`,deal:`OK: we'll start at ten on Wednesday, but on the London Eye day we'd better be early, because the queue is shorter.`,promise:`I'll let you sleep on Sunday morning. I won't even knock on your door!`}},
  {who:'t2',q:anyEat?`What can I eat at ${anyEat.short}?`:'Where are we going to eat?',m:{reason:anyEat?(anyEat.veg?`There are vegetarian options at ${anyEat.short}, so you'll be fine.`:`To be honest, not much — so we should choose another place for you.`):`I've chosen places with vegetarian options, because you're vegetarian.`,deal:nonVeg?`${cap(nonVeg.short)} hasn't got many veggie dishes, so why don't we go there only once — and you choose the next restaurant?`:`If you don't like the menu, we'll go somewhere else — there are lots of cafés nearby.`,promise:`I'll check every menu online before we go. I promise.`}},
  {who:'p',q:longDay?`${cap(weekday(longDay.i))} looks exhausting — that's ${longDay.m} minutes of walking!`:'What if it rains every day?',m:{reason:longDay?`I know, but the walks are short and flat, and we'll stop for lunch in the middle.`:`I've planned an indoor Plan B for every outdoor day, so we won't get soaked.`,deal:longDay?`OK, if we're tired, we'll take the bus for the last part. Shall we decide on the day?`:`If it rains, we'll swap the days around — the museums are our rainy-day treasure.`,promise:`I'll keep an eye on the forecast every evening and we'll adapt the plan.`}},
  {who:'t1',q:'Why can\'t we go shopping on Oxford Street?',m:{reason:`We can — but it's very crowded at the weekend, so we'd better go on a weekday morning.`,deal:`Why don't we go on Thursday afternoon? You'll have two hours, and we'll meet in a café.`,promise:`I'll put it in the calendar right now. Promise!`}},
  {who:'t2',q:'Can I invite my friend to come with us?',m:{reason:`I'm afraid not — the hotel room is only for four people, and the tickets are already booked.`,deal:`Not this time, but you could video-call her from the top of the London Eye!`,promise:`We'll bring her a souvenir from Camden Market, I promise.`}}
 ];
 return D;
}
function safe(fn){try{return fn()||{};}catch(e){return {};}}
const FAMILY={t1:{icon:'😴',name:'Teenager 1',sub:'hates early mornings'},t2:{icon:'🌱',name:'Teenager 2',sub:'vegetarian · bored easily'},p:{icon:'💷',name:'Your partner',sub:'watches the budget'}};
const STRAT=[['reason','🧠 Give a reason','because · so · since'],['deal','🤝 Offer a compromise','OK, let\'s… · Why don\'t we…? · If…, we\'ll…'],['promise','🙌 Make a promise','I\'ll… · We\'ll… · I promise / I won\'t…']];
function renderShowdown(){
 const box=$('familyShowdown'); if(!box) return; const deck=showdownDeck(); const st=(P().sd ??= {i:0,mood:{t1:0,t2:0,p:0},strat:'',wins:0});
 const c=deck[st.i%deck.length], who=FAMILY[c.who]; const allHappy=Object.values(st.mood).every(v=>v>=3);
 box.innerHTML=`${howTo('your trainer plays the family and reads the objection. Choose a <b>strategy</b>, answer aloud, then compare with the model. If the family member is convinced, the trainer taps <b>😊 Convinced</b> (+1). Get all three to ❤️❤️❤️!')}
 <div class="pl-sd"><div class="pl-sdfam">${Object.entries(FAMILY).map(([k,f])=>`<div class="pl-sdp ${k===c.who?'speaking':''} ${st.mood[k]>=3?'won':''}"><span>${st.mood[k]>=3?'😍':f.icon}</span><b>${f.name}</b><small>${f.sub}</small><em>${'❤️'.repeat(Math.min(3,st.mood[k]))}${'🤍'.repeat(Math.max(0,3-st.mood[k]))}</em></div>`).join('')}</div>
  ${allHappy?`<div class="say-order chosen-box"><b>🎉 Family approved! Everyone agrees with your plan.</b><p class="small">Now present the whole plan in one go (Step 6 above → 🎤 Put it all together), then play again with harder objections.</p><button type="button" data-sdreset>🔁 Play again</button></div>`:`
  <div class="pl-sdq"><small>${who.icon} ${E(who.name.toUpperCase())} SAYS…</small><p class="pl-bubble">“${E(c.q)}” ${sayB(c.q)}</p></div>
  <p class="small"><b>Choose your strategy:</b></p>
  <div class="pl-strats">${STRAT.map(([k,l,h])=>`<button type="button" class="${st.strat===k?'':'secondary'}" data-sds="${k}">${l}<small>${E(h)}</small></button>`).join('')}</div>
  ${st.strat?`<p class="pl-frame">🗣️ Now answer aloud with that strategy.</p>${modelBox(`“${E(c.m[st.strat])}” ${sayB(c.m[st.strat])}`,'👀 Model for this strategy')}`:''}
  <div class="actions"><button type="button" data-sdyes>😊 Convinced (+1)</button><button type="button" class="secondary" data-sdnext>😒 Not convinced — next objection</button></div>`}
  <p class="small">🏆 Families convinced so far: ${st.wins}</p></div>`;
 box.querySelectorAll('[data-sds]').forEach(b=>b.onclick=()=>{st.strat=b.dataset.sds;save();renderShowdown();});
 box.querySelector('[data-sdyes]')?.addEventListener('click',()=>{st.mood[c.who]=Math.min(3,st.mood[c.who]+1);mark('sd_'+(st.i%deck.length),true);st.i++;st.strat='';if(Object.values(st.mood).every(v=>v>=3)){st.wins++;toast('🎉 Family approved!');burst(box);}save();renderShowdown();});
 box.querySelector('[data-sdnext]')?.addEventListener('click',()=>{st.i++;st.strat='';save();renderShowdown();});
 box.querySelector('[data-sdreset]')?.addEventListener('click',()=>{st.mood={t1:0,t2:0,p:0};st.i++;save();renderShowdown();});
}

/* =========================================================
   WIRING · re-render when the hotel / map / places change
   ========================================================= */
const _renderMyMap=renderMyMap;
renderMyMap=function(...a){_renderMyMap.apply(this,a);attachDetective();renderMapTools();renderMapTour();renderMapTalk();};
const _chooseHotel=chooseHotel;
chooseHotel=function(...a){_chooseHotel.apply(this,a);renderPersuade();renderFoodFight();renderShowdown();if(det)renderDetective();};
const _togglePlace=togglePlace;
togglePlace=function(...a){_togglePlace.apply(this,a);renderFoodFight();renderShowdown();renderMapTools();renderMapTour();renderMapTalk();};

function all(){
 renderModalCards();renderLadder();renderFix();renderDebate();renderWYR();
 renderTrumps();renderPersuade();
 renderMapTools();renderMapTour();renderDetective();renderMapTalk();
 renderGoodBad();renderFoodFight();
 renderConn();renderPlanB();renderShowdown();
}
all();
// the "Check my plan" calendar changes the family objections
document.getElementById('checkPlan')?.addEventListener('click',()=>setTimeout(renderShowdown,50));
window.SANDRINE_PLAY={rerender:all};
})();
