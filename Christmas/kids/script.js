/* =====================================================================
   EASY THINGS TO CHANGE
   ---------------------------------------------------------------------
   Families type their child's name on the page. You can also send a
   link with the name already in it:
       .../index.html?name=Ambre&say=Amber
   name = how it is written, say = how Santa should pronounce it
   (leave out &say=... when the English voice already says it well).
   SHOWS : every video link. id = the 11 characters after "v=".
   ===================================================================== */

const SHOWS = {
  "Christmas classics": [
    {id:"UjyKUthmIqM", pic:"🦌", c:"#f2b5a7", t:"Rudolph the Red-Nosed Reindeer", s:"Burl Ives, the voice of the 1964 special", m:"2 min"},
    {id:"N6p6LRtQ2WY", pic:"⛄", c:"#b9dfe9", t:"Frosty the Snowman", s:"The 1969 cartoon", m:"25 min"},
    {id:"egh_DC8GA7E", pic:"💚", c:"#cfe6b0", t:"How the Grinch Stole Christmas", s:"The 1966 Dr. Seuss original: his heart grows!", m:"7 min"},
    {id:"y2YHzfCNyjo", pic:"🌲", c:"#ffe08f", t:"A Charlie Brown Christmas", s:"The 1965 original, first five minutes", m:"5 min"},
    {id:"JljlTFLX9g0", pic:"🔔", c:"#f7c3cd", t:"Jingle Bells", s:"Elmo and friends, Sesame Street", m:"2 min"},
    {id:"3PcmHSPVlKY", pic:"🎅", c:"#bfe3da", t:"Santa, Where Are You?", s:"Super Simple Songs", m:"2 min"}
  ],
  "Songs we all know": [
    {id:"c7kr40Z8zs4", pic:"🚌", c:"#ffe08f", t:"The Wheels on the Bus", s:"Raffi, the one American families grew up with", m:"2 min"},
    {id:"-lsdbtdvTdw", pic:"🐔", c:"#f2b5a7", t:"The Wheels on the Bus", s:"With Abby, Sesame Street", m:"2 min"},
    {id:"lMQcwNZVUO8", pic:"🙆", c:"#bfe3da", t:"Head, Shoulders, Knees and Toes", s:"The slow version to learn it", m:"1 min"},
    {id:"tP4_XQQ8UVg", pic:"🙈", c:"#b9dfe9", t:"Hide and Seek", s:"Super Simple Songs", m:"2 min"},
    {id:"mTr_HS_O4Ek", pic:"🔢", c:"#f7c3cd", t:"Pinball counting", s:"The classic Sesame Street cartoon", m:"12 min"},
    {id:"kbjPHmdjkyI", pic:"🏡", c:"#cfe6b0", t:"Won't You Be My Neighbor?", s:"Mister Rogers through the years", m:"5 min"}
  ],
  "Stories": [
    {id:"3DnnEtpFzm0", pic:"🐮", c:"#bfe3da", t:"Mr. Brown Can Moo! Can You?", s:"Dr. Seuss. Start with this one!", m:"6 min"},
    {id:"yP3S1fHc3IQ", pic:"🐟", c:"#b9dfe9", t:"One Fish, Two Fish, Red Fish, Blue Fish", s:"Dr. Seuss", m:"9 min"},
    {id:"x1Kksn76jZk", pic:"🍳", c:"#cfe6b0", t:"Green Eggs and Ham", s:"Dr. Seuss", m:"6 min"},
    {id:"vkYmvxP0AJI", pic:"🐛", c:"#ffe08f", t:"The Very Hungry Caterpillar", s:"Read by Eric Carle himself", m:"2 min"},
    {id:"qDJiM8tb3PM", pic:"🚂", c:"#f2b5a7", t:"The Little Engine That Could", s:"“I think I can!” The 1930 story", m:"8 min"},
    {id:"EsQP69nxEWM", pic:"🚃", c:"#b9d0ea", t:"Thomas & Friends", s:"Classic episodes. Choose just one!", m:"2 hours in all"}
  ],
  "More to explore": [
    {url:"https://www.youtube.com/@SesameStreet/shows", pic:"🍪", c:"#ffe08f", t:"Sesame Street", s:"The whole channel", m:"opens YouTube"}
  ]
};

/* ---------- words: [picture, English, French, type] ----------
   type: s = one thing, p = several, m = no article, n = a person's name, a = action, c = colour */
const CATS = {
  "Christmas": [["🎅","Santa","le Père Noël","n"],["🎄","Christmas tree","le sapin de Noël","s"],["🎁","gift","le cadeau","s"],["⛄","snowman","le bonhomme de neige","s"],["🦌","reindeer","le renne","s"],["🔔","bell","la cloche","s"],["⭐","star","l'étoile","s"],["🍪","cookie","le biscuit","s"],["🕯️","candle","la bougie","s"],["❄️","snowflake","le flocon de neige","s"]],
  "Animals": [["🐱","cat","le chat","s"],["🐶","dog","le chien","s"],["🐰","bunny","le lapin","s"],["🐻","bear","l'ours","s"],["🐦","bird","l'oiseau","s"],["🐟","fish","le poisson","s"],["🐭","mouse","la souris","s"],["🐘","elephant","l'éléphant","s"],["🦁","lion","le lion","s"],["🐵","monkey","le singe","s"]],
  "On the farm": [["🐮","cow","la vache","s"],["🐷","pig","le cochon","s"],["🐴","horse","le cheval","s"],["🐑","sheep","le mouton","s"],["🐔","hen","la poule","s"],["🐥","chick","le poussin","s"],["🦆","duck","le canard","s"],["🚜","tractor","le tracteur","s"]],
  "Around the house": [["🏠","house","la maison","s"],["🚪","door","la porte","s"],["🪑","chair","la chaise","s"],["🛋️","couch","le canapé","s"],["🛏️","bed","le lit","s"],["🛁","bathtub","la baignoire","s"],["🔑","key","la clé","s"],["🥄","spoon","la cuillère","s"],["📺","TV","la télé","s"],["🕰️","clock","l'horloge","s"]],
  "Good morning": [["🌞","wake up","je me réveille","a"],["🤗","give a big hug","je fais un gros câlin","a"],["🥣","eat breakfast","je prends mon petit-déjeuner","a"],["🥛","drink my milk","je bois mon lait","a"],["🦷","brush my teeth","je me brosse les dents","a"],["🧼","wash my hands","je me lave les mains","a"],["👗","get dressed","je m'habille","a"],["👟","put on my shoes","je mets mes chaussures","a"],["🎒","go to school","je vais à l'école","a"]],
  "Good night": [["🛁","take a bath","je prends un bain","a"],["📖","read a story","je lis une histoire","a"],["🧸","hug my teddy bear","je serre mon nounours","a"],["😘","give a kiss","je fais un bisou","a"],["💡","turn off the light","j'éteins la lumière","a"],["🌙","look at the moon","je regarde la lune","a"],["😴","go to sleep","je m'endors","a"]],
  "Toys and books": [["🧸","teddy bear","le nounours","s"],["⚽","ball","le ballon","s"],["📚","books","les livres","p"],["🚂","train","le train","s"],["🚗","car","la voiture","s"],["🎈","balloon","le ballon de baudruche","s"],["🥁","drum","le tambour","s"],["🧩","puzzle","le puzzle","s"],["🪁","kite","le cerf-volant","s"],["🖍️","crayon","le crayon de couleur","s"]],
  "Yummy food": [["🍎","apple","la pomme","s"],["🍌","banana","la banane","s"],["🥛","milk","le lait","m"],["🍞","bread","le pain","m"],["🧀","cheese","le fromage","m"],["🥚","egg","l'œuf","s"],["🥕","carrot","la carotte","s"],["🍓","strawberry","la fraise","s"],["🍝","spaghetti","les spaghettis","m"],["💧","water","l'eau","m"]],
  "My clothes": [["👗","dress","la robe","s"],["👟","shoes","les chaussures","p"],["🧦","socks","les chaussettes","p"],["🧣","scarf","l'écharpe","s"],["🧤","gloves","les gants","p"],["🧥","coat","le manteau","s"],["👖","pants","le pantalon","p"],["👕","shirt","le t-shirt","s"]],
  "My family": [["👩","Mommy","maman","n"],["👨","Daddy","papa","n"],["👵","Grandma","mamie","n"],["👴","Grandpa","papi","n"],["👶","baby","le bébé","s"],["👧","girl","la fille","s"],["👦","boy","le garçon","s"]],
  "Colors": [["#d62f3a","red","rouge","c"],["#2f72c9","blue","bleu","c"],["#ffd23d","yellow","jaune","c"],["#3d9c57","green","vert","c"],["#f2862e","orange","orange","c"],["#f290b4","pink","rose","c"],["#7f4cb0","purple","violet","c"],["#ffffff","white","blanc","c"],["#222222","black","noir","c"]]
};
const NOUNS = Object.keys(CATS).filter(k => CATS[k][0][3] !== "a");

/* ---------- tiny helpers ---------- */
const $ = (s, r=document) => r.querySelector(s), $$ = (s, r=document) => [...r.querySelectorAll(s)];
const shuffle = a => { a=[...a]; for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]} return a };
const wait = ms => new Promise(r => setTimeout(r, ms));
const pick = a => a[Math.random()*a.length|0];
const cap = s => s[0].toUpperCase()+s.slice(1);
const store = { get(k,d){try{return JSON.parse(localStorage.getItem("santa-"+k))??d}catch(e){return d}}, set(k,v){try{localStorage.setItem("santa-"+k,JSON.stringify(v))}catch(e){}} };
const an = w => (/^[aeiou]/i.test(w) ? "an " : "a ") + w;
const picture = c => c[0][0]==="#" ? `<i class="swatch" style="background:${c[0]}"></i>` : c[0];
const sentence = c => ({s:`This is ${an(c[1])}.`,p:`These are ${c[1]}.`,m:`This is ${c[1]}.`,n:`This is ${c[1]}.`,a:`I ${c[1]}.`,c:`This is ${c[1]}.`}[c[3]]);
const where = c => ({s:`Where is the ${c[1]}?`,p:`Where are the ${c[1]}?`,m:`Where is the ${c[1]}?`,n:`Where is ${c[1]}?`,c:`Where is ${c[1]}?`}[c[3]]);
const frSpan = t => `<span class="fr">${t}</span>`;
const params = new URLSearchParams(location.search);
let childName, spokenName;
if(params.get("name")){ childName=params.get("name").trim().slice(0,24); spokenName=(params.get("say")||"").trim().slice(0,30); store.set("name",childName); store.set("say",spokenName); }
else { childName=store.get("name",""); spokenName=store.get("say",""); }
const dear = () => childName || "little star";
const PRAISE = ["Yes! Good job!","Hooray!","Wonderful!","You did it!","Yay! That's right!"];

/* ---------- the voice: always English, never the French default ---------- */
let voices = [], slow = false, speakId = 0;
const NOVELTY = /albert|bad news|bahh|bells|boing|bubbles|cellos|good news|jester|organ|superstar|trinoids|whisper|wobble|zarvox|fred|junior|ralph|kathy|grandma|grandpa|eddy|flo|reed|rocko|sandy|shelley/i;
const synth = window.speechSynthesis;
function loadVoices(){ if(synth) voices = synth.getVoices().filter(v => /^en/i.test(v.lang) && !NOVELTY.test(v.name)); checkVoice(); }
function best(list, prefs){ for(const p of prefs){const v=list.find(x=>p.test(x.name)); if(v) return v} return list[0] }
function getVoice(santa){
  const us = voices.filter(v => /en[-_]US/i.test(v.lang)), pool = us.length ? us : voices;
  if(!pool.length) return null;
  return santa ? best(pool,[/\bguy\b/i,/andrew|brian|christopher|roger|eric/i,/aaron|evan|nathan|\btom\b|alex/i,/david|mark/i])
               : best(pool,[/aria|jenny|ava|emma|michelle/i,/samantha|allison|susan|joelle|zoe/i,/google us/i,/zira/i]);
}
function checkVoice(){
  const note=$("#voiceNote"); if(!note) return;
  const missing = !synth || (synth.getVoices().length && !synth.getVoices().some(v=>/^en/i.test(v.lang)));
  note.hidden = !missing;
  note.textContent = missing ? "There is no English voice on this device, so the house is quiet. Add English in the device's text-to-speech settings, or read the words aloud yourself. / Aucune voix anglaise sur cet appareil : ajoutez l'anglais dans les réglages de synthèse vocale." : "";
}
if(synth){ loadVoices(); synth.addEventListener?.("voiceschanged", loadVoices); [400,1500].forEach(t=>setTimeout(loadVoices,t)); } else setTimeout(checkVoice);
function hush(){ speakId++; if(synth) synth.cancel(); }
function say(text, opt={}){
  hush(); const id = speakId;
  return new Promise(res => {
    let done=false; const end=()=>{ if(!done){done=true; clearTimeout(t); res(id===speakId)} };
    const rate = (opt.rate || (opt.santa ? .88 : .85)) * (slow ? .72 : 1);
    if(!opt.raw&&childName&&spokenName) text=text.split(childName).join(spokenName);
    const v = getVoice(opt.santa);
    const t = setTimeout(end, v ? 2500 + text.length*130/rate : 700 + text.length*45);
    if(!v) return;
    setTimeout(()=>{ if(id!==speakId) return end();
      const u=new SpeechSynthesisUtterance(text); u.voice=v; u.lang=v.lang.replace("_","-"); u.rate=rate; u.pitch=opt.santa?.7:1.08;
      u.onend=u.onerror=end; say.keep=u; synth.speak(u);
    },70);
  });
}

/* ---------- little sounds, made by the page itself ---------- */
let ac; const audio=()=>{ try{ ac=ac||new (window.AudioContext||window.webkitAudioContext)(); if(ac.state==="suspended")ac.resume(); }catch(e){} return ac };
let playing=[];
function bell(f,at=0,len=1,vol=.16,type="sine"){
  const a=audio(); if(!a) return; const t=a.currentTime+at, g=a.createGain(); g.connect(a.destination);
  g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(vol,t+.012); g.gain.exponentialRampToValueAtTime(.0008,t+len);
  [[1,1],[2.01,.35],[3.02,.12]].forEach(([m,v])=>{const o=a.createOscillator(),k=a.createGain();o.type=type;o.frequency.value=f*m;k.gain.value=v;o.connect(k).connect(g);o.start(t);o.stop(t+len+.05);playing.push(o)});
}
const ding=()=>[784,988,1175].forEach((f,i)=>bell(f,i*.09,.7));
const tada=()=>[523,659,784,1047].forEach((f,i)=>bell(f,i*.13,1.1));
const boop=()=>bell(294,0,.35,.1);
const choo=()=>[0,.45].forEach(d=>[311,370,466].forEach(f=>bell(f,d,.42,.06,"triangle")));
function stopMusic(){ playing.forEach(o=>{try{o.stop()}catch(e){}}); playing=[]; }

function sparkle(el,set=["⭐","❄️","✨","🎄"]){
  const r=el.getBoundingClientRect();
  for(let i=0;i<12;i++){const b=document.createElement("span");b.className="bit";b.textContent=pick(set);b.style.left=r.left+r.width/2+"px";b.style.top=r.top+r.height/2+"px";b.style.setProperty("--x",(Math.random()*360-180)+"px");b.style.setProperty("--y",(Math.random()*320-210)+"px");document.body.append(b);setTimeout(()=>b.remove(),1300)}
}

/* ---------- the lights on the roof: one for each room the child plays in ---------- */
const PLAY_ROOMS=["letter","cards","find","match","count","teddy","hide","train","songs"];
const BULBS=["#ff5a5f","#ffd23d","#63d471","#57b8ff","#ff9f45","#ff8fc0","#ffd23d","#63d471","#ff5a5f"];
let lit=new Set(store.get("lit",[]));
function drawLights(){
  $("#lights").innerHTML=PLAY_ROOMS.map((r,i)=>`<i class="${lit.has(r)?"on":""}" style="--c:${BULBS[i]}"></i>`).join("");
  $$("[data-room]").forEach(a=>a.classList.toggle("done",lit.has(a.dataset.room)));
  $("#flyBtn").hidden=!PLAY_ROOMS.every(r=>lit.has(r));
}
function light(room){ if(lit.has(room)) return; lit.add(room); store.set("lit",[...lit]); drawLights(); tada(); }

/* ---------- rooms ---------- */
let visit=0;
const alive=v=>v===visit;
const ROOMS={
letter:{title:"Santa's letter",bg:"#cfe6ee",tip:["Read it together, one line at a time. Act it out: shiver for “very cold”, yawn for “sleepy”.","Lisez la lettre ensemble, ligne par ligne. Mimez : frissonnez pour « very cold », bâillez pour « sleepy »."],build(st,v){
  st.innerHTML=`<p class="ask">Knock, knock! A letter for <span class="nm"></span>!</p><button class="envelope" aria-label="Open the letter">✉️</button>`;
  $(".nm",st).textContent=dear();
  const lines=[
    [`Ho ho ho! Hello, ${dear()}!`,`Ho ho ho ! Bonjour, ${childName||"petite étoile"} !`],
    ["It's me, Santa! I live at the North Pole. Brrr! It is very cold here.","C'est moi, le Père Noël ! J'habite au pôle Nord. Brrr ! Il fait très froid ici."],
    ["My reindeer are sleepy. My elves are busy. And I am thinking about you!","Mes rennes ont sommeil. Mes lutins sont très occupés. Et moi, je pense à toi !"],
    ["I have a special gift for you. It is not in a box. It is English!","J'ai un cadeau spécial pour toi. Il n'est pas dans une boîte. C'est l'anglais !"],
    ["Come and play in my house with Mommy and Daddy. We can sing. We can count. We can play hide and seek!","Viens jouer dans ma maison avec maman et papa. On peut chanter, compter et jouer à cache-cache !"],
    ["Every time you play, a light turns on. When all the lights are on, my reindeer can fly!","Chaque fois que tu joues, une lumière s'allume. Quand elles sont toutes allumées, mes rennes peuvent s'envoler !"],
    ["Can you leave me a cookie, please? Cookies are yummy!","Peux-tu me laisser un biscuit, s'il te plaît ? C'est trop bon !"],
    [`Merry Christmas, ${dear()}! A big hug from Santa.`,`Joyeux Noël, ${childName||"petite étoile"} ! Un gros câlin du Père Noël.`]];
  $(".envelope",st).onclick=async()=>{
    ding();
    st.innerHTML=`<svg class="letter-santa" aria-hidden="true"><use href="#santa"/></svg><div class="letter"></div><div class="tools"><button class="btn" id="readAll">🔊 Santa, read to me!</button><button class="btn alt" id="stopRead">Stop</button></div>`;
    const L=$(".letter",st);
    lines.forEach(([e,f])=>{const p=document.createElement("p");p.tabIndex=0;p.setAttribute("role","button");p.textContent=e;const s=document.createElement("span");s.className="fr";s.textContent=f;p.append(s);const go=()=>{run++;one(p,e)};p.onclick=go;p.onkeydown=k=>{if(k.key==="Enter"||k.key===" "){k.preventDefault();go()}};L.append(p)});
    let run=0; const ps=$$("p",L);
    const one=async(p,e)=>{ps.forEach(x=>x.classList.remove("now"));p.classList.add("now");const r=await say(e,{santa:true});p.classList.remove("now");return r};
    const all=async()=>{const me=++run;for(let i=0;i<ps.length;i++){if(me!==run||!alive(v))return;await one(ps[i],lines[i][0]);await wait(350)} if(me===run&&alive(v)){sparkle(L);light("letter")}};
    $("#readAll",st).onclick=all; $("#stopRead",st).onclick=()=>{run++;hush();ps.forEach(x=>x.classList.remove("now"))};
    all();
  };
}},

cards:{title:"Picture cards",bg:"#ffe9b5",tip:["Look at the picture first and wait a little. Then flip it. Can you find the real thing in your home?","Regardez l'image et attendez un peu, puis retournez la carte. Trouvez-vous le vrai objet à la maison ?"],build(st,v){
  st.innerHTML=`<div class="tools"><label>Choose: <select id="cat">${Object.keys(CATS).map(c=>`<option>${c}</option>`).join("")}</select></label><button class="btn alt" id="print">🖨️ Print these cards</button></div>
   <button class="flip"><span><span class="face f"></span><span class="face b"></span></span></button>
   <div class="tools"><button class="round" id="prev" aria-label="Back">⬅️</button><button class="round" id="hear" aria-label="Listen">🔊</button><button class="round" id="next" aria-label="Next">➡️</button></div><p class="small" id="pos"></p>`;
  let set,i,seen=0; const f=$(".flip",st);
  const draw=()=>{const c=set[i];f.classList.remove("back");$(".f",f).innerHTML=picture(c);f.setAttribute("aria-label","Turn the card");
    $(".b",f).innerHTML=""; $("#pos",st).textContent=`${i+1} of ${set.length}`;};
  const fill=()=>{const c=set[i];$(".b",f).innerHTML=`<span class="mini">${picture(c)}</span><span class="w">${c[1]}</span><span class="s">${sentence(c)}</span>${frSpan(c[2])}`;f.setAttribute("aria-label",c[1])};
  const talk=()=>{const c=set[i];say(`${cap(c[1])}! ${sentence(c)}`)};
  f.onclick=()=>{if(f.classList.toggle("back")){fill();talk();if(++seen===5)light("cards")}else hush()};
  $("#hear",st).onclick=()=>{f.classList.add("back");fill();talk()};
  const go=d=>{hush();i=(i+d+set.length)%set.length;draw();boop()};
  $("#next",st).onclick=()=>go(1);$("#prev",st).onclick=()=>go(-1);
  const choose=()=>{set=CATS[$("#cat",st).value];i=0;draw()}; $("#cat",st).onchange=()=>{hush();choose()}; choose();
  $("#print",st).onclick=()=>{$("#printSheet").innerHTML=set.map(c=>`<div><span>${picture(c)}</span></div><div>${c[1]}</div>`).join("");document.body.classList.add("printing");window.print();};
}},

find:{title:"Where is it?",bg:"#cfe9d4",tip:["If your child touches another picture, they hear its name too. There are no mistakes here, only more words.","Si votre enfant touche une autre image, il entend aussi son nom. Ici, pas d'erreurs : seulement plus de mots."],build(st,v){
  st.innerHTML=`<div class="tools"><select id="cat" aria-label="Choose the words">${NOUNS.map(c=>`<option>${c}</option>`).join("")}</select><select id="n" aria-label="How many pictures"><option value="2">2 pictures</option><option value="3" selected>3 pictures</option><option value="4">4 pictures</option></select></div><p class="ask"></p><div class="choices"></div><button class="round" id="again" aria-label="Say it again">🔊</button>`;
  let target,locked,wins=0,last;
  const round=()=>{ if(!alive(v))return; locked=false;const o=shuffle(CATS[$("#cat",st).value]).slice(0,+$("#n",st).value);target=pick(o.filter(c=>c[1]!==last));last=target[1];
    $(".ask",st).textContent=where(target);say(where(target));
    $(".choices",st).innerHTML="";o.forEach(c=>{const b=document.createElement("button");b.className="choice";b.innerHTML=picture(c);b.setAttribute("aria-label",c[1]);
      b.onclick=async()=>{if(locked)return;if(c===target){locked=true;b.classList.add("yes");ding();sparkle(b);if(++wins===4)light("find");await say(`${pick(PRAISE)} ${sentence(c)}`);await wait(500);if(locked)round()}
        else{b.classList.remove("no");void b.offsetWidth;b.classList.add("no");say(`${sentence(c)} ${where(target)}`)}};$(".choices",st).append(b)})};
  $("#again",st).onclick=()=>say(where(target)); $$("select",st).forEach(s=>s.onchange=()=>{last=null;round()}); round();
}},

match:{title:"Find two",bg:"#f9d3cf",tip:["Take turns: “My turn! Your turn!” These are two of the most useful phrases in any game.","Jouez chacun votre tour : « My turn! Your turn! » Deux phrases utiles dans tous les jeux."],build(st,v){
  st.innerHTML=`<div class="tools"><select id="cat" aria-label="Choose the words">${NOUNS.map(c=>`<option>${c}</option>`).join("")}</select><select id="n" aria-label="How many"><option value="3">Easy: 3 pairs</option><option value="4">4 pairs</option><option value="6">6 pairs</option></select></div><p class="ask">Find two the same!</p><div class="memory"></div><button class="btn" id="new">Play again</button>`;
  const deal=()=>{const n=+$("#n",st).value,m=$(".memory",st);let open=[],left=n,busy=false;const game=deal.id=(deal.id||0)+1;m.style.setProperty("--cols",n===4?4:(n===6?(innerWidth<600?3:4):3));
    $(".ask",st).textContent="Find two the same!";m.innerHTML="";
    const set=shuffle(CATS[$("#cat",st).value]).slice(0,n);
    shuffle([...set,...set]).forEach(c=>{const b=document.createElement("button");b.className="mem";b.innerHTML=`<span>${picture(c)}</span>`;b.setAttribute("aria-label","Hidden card");
      b.onclick=async()=>{if(busy||b.classList.contains("open"))return;b.classList.add("open");b.setAttribute("aria-label",c[1]);open.push([b,c]);
        if(open.length<2){say(cap(c[1])+"!");return}
        busy=true;const [[a,x],[d,y]]=open;open=[];
        if(x===y){a.classList.add("ok");d.classList.add("ok");ding();left--;const word=x[1];
          if(!left){$(".ask",st).textContent="You found them all!";sparkle(m);light("match");busy=false;say(`${cap(word)} and ${word}! You found them all! Good job, ${dear()}!`)}
          else{busy=false;say(`${cap(word)} and ${word}! They match!`)}}
        else{await say(`${cap(y[1])}! Not the same.`);await wait(350);if(deal.id===game){[a,d].forEach(q=>{q.classList.remove("open");q.setAttribute("aria-label","Hidden card")})}busy=false}};
      m.append(b)})};
  $$("select",st).forEach(s=>s.onchange=deal);$("#new",st).onclick=()=>{deal();say("Let's play! Find two the same!")};deal();say("Find two the same!");
}},

count:{title:"Count the ornaments",bg:"#bcdfe8",tip:["Count everything today: stairs, strawberries, kisses. Touch each one as you say the number.","Comptez tout aujourd'hui : les marches, les fraises, les bisous. Touchez chaque chose en disant le nombre."],build(st,v){
  const NUM=["zero","one","two","three","four","five","six","seven","eight","nine","ten"],C=["#d62f3a","#ffd23d","#2f72c9","#f290b4","#f2862e","#7f4cb0"];
  const P=[[200,120],[165,185],[238,190],[130,262],[205,255],[272,268],[100,345],[172,335],[240,345],[308,342]];
  st.innerHTML=`<div class="tools"><select id="max" aria-label="Count up to"><option value="3">Count to 3</option><option value="5">Count to 5</option><option value="10">Count to 10</option></select></div><p class="ask"></p><div class="basket"></div>
  <svg class="tree" viewBox="0 0 400 450" aria-hidden="true"><path d="M178 380h44v56h-44z" fill="#7a4a33"/><path d="M200 40 L285 170 H245 L318 280 H270 L365 392 H35 L130 280 H82 L155 170 H115Z" fill="#2c7350" stroke="#2c7350" stroke-width="16" stroke-linejoin="round"/><path d="M118 172q40 24 82 4t82-4M86 282q56 28 114 6t114-6" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".85"/><path d="M200 2l11 24 26 3-19 18 5 26-23-13-23 13 5-26-19-18 26-3z" fill="#ffd36b"/><g id="hung"></g></svg>`;
  let wins=0,id=0;
  const round=async()=>{ if(!alive(v))return; const me=++id;const max=+$("#max",st).value,n=wins===0?Math.min(2,max):1+(Math.random()*max|0);let k=0;
    const noun=n===1?"ornament":"ornaments";$("#hung",st).innerHTML="";const q=`Put ${NUM[n]} ${noun} on the tree!`;$(".ask",st).textContent=q;say(q);
    const bk=$(".basket",st);bk.innerHTML="";
    for(let i=0;i<n;i++){const b=document.createElement("button");b.className="orn";const c=C[(i+wins)%C.length];b.style.setProperty("--c",c);b.setAttribute("aria-label","Ornament");
      b.onclick=async()=>{if(b.disabled||me!==id)return;b.disabled=true;b.style.visibility="hidden";const [x,y]=P[k++],num=k;
        $("#hung",st).insertAdjacentHTML("beforeend",`<g><circle cx="${x}" cy="${y}" r="21" fill="${c}"/><circle cx="${x-7}" cy="${y-7}" r="5" fill="#fff" opacity=".7"/><text x="${x}" y="${y+9}" text-anchor="middle" font-size="25" font-weight="700" font-family="Comic Relief" fill="${/ffd|f29/.test(c)?"#4f2e22":"#fff"}">${num}</text></g>`);
        bell(392*Math.pow(2,num/12),0,.6);$(".ask",st).textContent=cap(NUM[num])+"!";
        const last=num===n;await say(cap(NUM[num])+"!");
        if(last&&me===id&&alive(v)){$(".ask",st).textContent=`${cap(NUM[n])} ${noun}!`;sparkle($(".tree",st));tada();if(++wins===2)light("count");await say(`${cap(NUM[n])} ${noun}! ${pick(PRAISE)}`);await wait(900);if(me===id)round()}};
      bk.append(b)}};
  $("#max",st).onchange=()=>{wins=0;round()};round();
}},

teddy:{title:"Teddy's nose",bg:"#ffdcb8",tip:["Now the best part: “Where is Daddy's nose?” Let your child touch your face, then tickle their toes.","Et maintenant, le meilleur : « Where is Daddy's nose? » Laissez votre enfant toucher votre visage, puis chatouillez ses orteils."],build(st,v){
  st.innerHTML=`<p class="ask">Touch Teddy!</p>
  <svg class="teddy" viewBox="0 0 400 480" role="group" aria-label="Teddy bear">
   <g data-part="toes"><ellipse cx="128" cy="440" rx="52" ry="32" fill="#a9683f"/><ellipse cx="272" cy="440" rx="52" ry="32" fill="#a9683f"/><g fill="#f0c796"><circle cx="98" cy="432" r="10"/><circle cx="123" cy="424" r="10"/><circle cx="148" cy="428" r="10"/><circle cx="252" cy="428" r="10"/><circle cx="277" cy="424" r="10"/><circle cx="302" cy="432" r="10"/></g></g>
   <path d="M108 262C58 284 46 326 52 350M292 262C342 284 354 326 348 350" stroke="#a9683f" stroke-width="44" fill="none" stroke-linecap="round"/>
   <g data-part="hands"><circle cx="54" cy="352" r="30" fill="#b87546"/><circle cx="346" cy="352" r="30" fill="#b87546"/><circle cx="54" cy="354" r="15" fill="#f0c796"/><circle cx="346" cy="354" r="15" fill="#f0c796"/></g>
   <ellipse cx="200" cy="318" rx="106" ry="92" fill="#b87546"/>
   <g data-part="shoulders"><ellipse cx="118" cy="262" rx="38" ry="27" fill="#a9683f"/><ellipse cx="282" cy="262" rx="38" ry="27" fill="#a9683f"/></g>
   <g data-part="tummy"><ellipse cx="200" cy="332" rx="66" ry="62" fill="#f0c796"/><circle cx="200" cy="336" r="5" fill="#b87546"/></g>
   <g data-part="knees"><ellipse cx="132" cy="392" rx="38" ry="42" fill="#b87546"/><ellipse cx="268" cy="392" rx="38" ry="42" fill="#b87546"/><path d="M112 390q20 14 40 0M248 390q20 14 40 0" stroke="#8a5230" stroke-width="5" fill="none" stroke-linecap="round"/></g>
   <g data-part="ears"><circle cx="102" cy="100" r="38" fill="#b87546"/><circle cx="298" cy="100" r="38" fill="#b87546"/><circle cx="102" cy="100" r="20" fill="#f0c796"/><circle cx="298" cy="100" r="20" fill="#f0c796"/></g>
   <g data-part="head"><ellipse cx="200" cy="156" rx="116" ry="102" fill="#b87546"/></g>
   <ellipse cx="200" cy="194" rx="56" ry="45" fill="#f0c796" pointer-events="none"/>
   <g data-part="eyes"><circle cx="150" cy="142" r="22" fill="transparent"/><circle cx="250" cy="142" r="22" fill="transparent"/><circle cx="150" cy="142" r="12" fill="#2b2220"/><circle cx="250" cy="142" r="12" fill="#2b2220"/><circle cx="154" cy="138" r="4" fill="#fff"/><circle cx="254" cy="138" r="4" fill="#fff"/></g>
   <g data-part="nose"><circle cx="200" cy="172" r="24" fill="transparent"/><ellipse cx="200" cy="172" rx="20" ry="14" fill="#2b2220"/></g>
   <g data-part="mouth"><rect x="160" y="196" width="80" height="38" fill="transparent"/><path d="M200 188v10M172 204q14 22 28 0q14 22 28 0" stroke="#2b2220" stroke-width="6" fill="none" stroke-linecap="round"/></g>
   <g pointer-events="none"><path d="M118 82C138 22 208 4 262 44C288 64 300 84 302 108C290 94 280 86 270 84Z" fill="#c9303a"/><path d="M112 88q84-46 166 4" stroke="#fff" stroke-width="24" fill="none" stroke-linecap="round"/><circle cx="304" cy="114" r="17" fill="#fff"/></g>
   <g pointer-events="none"><path d="M200 250l-40-18v38zM200 250l40-18v38z" fill="#2f7a50"/><circle cx="200" cy="250" r="10" fill="#ffd36b"/></g>
  </svg>
  <div class="tools"><button class="btn" id="play">🔍 Find it on Teddy</button><button class="btn alt" id="dance">💃 Move with Teddy</button></div>`;
  const PARTS=["head","ears","eyes","nose","mouth","shoulders","hands","tummy","knees","toes"],ONE=["head","nose","mouth","tummy"],ask=$(".ask",st);
  let target=null,touched=new Set(),run=0,wins=0;
  const q=p=>ONE.includes(p)?`Where is Teddy's ${p}?`:`Where are Teddy's ${p}?`;
  const glow=p=>{$$("[data-part]",st).forEach(g=>g.classList.remove("hot"));const g=$(`[data-part=${p}]`,st);void g.getBoundingClientRect();g.classList.add("hot");setTimeout(()=>g.classList.remove("hot"),1300)};
  const next=()=>{let p;do p=pick(PARTS);while(p===target);target=p;ask.textContent=q(p);say(q(p))};
  $$("[data-part]",st).forEach(g=>{g.setAttribute("tabindex",0);g.setAttribute("role","button");g.setAttribute("aria-label",g.dataset.part);
    const tap=async()=>{const p=g.dataset.part,me=++run;glow(p);
      if(!target){ask.textContent=cap(p)+"!";touched.add(p);if(touched.size===6)light("teddy");return say(`${cap(p)}! Teddy's ${p}!`)}
      if(p===target){ding();sparkle(g);if(++wins===3)light("teddy");ask.textContent="Yes!";await say(`Yes! Teddy's ${p}! Now touch your ${p}!`);await wait(1600);if(me===run&&alive(v))next()}
      else say(`That's Teddy's ${p}. ${q(target)}`)};
    g.onclick=tap;g.onkeydown=k=>{if(k.key==="Enter"||k.key===" "){k.preventDefault();tap()}}});
  $("#play",st).onclick=()=>{run++;next()};
  $("#dance",st).onclick=async()=>{const me=++run;target=null;const on=()=>me===run&&alive(v);ask.textContent="Stand up!";await say("Stand up! Let's move with Teddy!");
    for(const p of ["head","tummy","nose","knees","ears","shoulders","toes"]){if(!on())return;ask.textContent=`Touch your ${p}!`;glow(p);await say(`Touch your ${p}!`);await wait(1300)}
    for(const t of ["Jump, jump, jump!","Turn around!","Clap your hands!","Now give a big hug!"]){if(!on())return;ask.textContent=t;await say(t);await wait(1700)}
    if(on()){sparkle($(".teddy",st));light("teddy")}};
  say("This is Teddy! Touch Teddy!");
}},

hide:{title:"Hide and seek",bg:"#e3d6f2",tip:["Play it for real with a stuffed animal. Count to five with your eyes closed, then ask “Is it under the bed? No!”","Jouez-y en vrai avec une peluche. Comptez jusqu'à cinq les yeux fermés, puis demandez : « Is it under the bed? No! »"],build(st,v){
  const S=[["🎄","behind the Christmas tree",15,40],["🚪","behind the door",41,35],["🛋️","behind the couch",74,47],["🛏️","under the bed",26,78],["🎁","behind the gift",57,80],["📦","in the box",85,81]];
  const W=CATS["Animals"].slice(0,7);
  st.innerHTML=`<p class="ask"></p><div class="scene">${S.map((s,i)=>`<button class="spot" data-i="${i}" style="left:${s[2]}%;top:${s[3]}%" aria-label="Look ${s[1]}"><span class="who"></span><span class="thing">${s[0]}</span></button>`).join("")}</div><button class="round" id="again" aria-label="Say it again">🔊</button>`;
  let spot,who,busy=true,wins=0;const ask=$(".ask",st);
  const set=async t=>{ask.textContent=t;return say(t)};
  const round=async()=>{if(!alive(v))return;busy=true;let p=spot;while(p===spot)p=Math.random()*S.length|0;spot=p;who=pick(W.filter(w=>w!==who));
    $$(".spot",st).forEach(b=>{b.classList.remove("found");$(".who",b).textContent=""});
    if(wins===0){for(const n of ["One","Two","Three","Four","Five"]){if(!alive(v))return;await set(n+"!")} if(!alive(v))return;await set("Ready or not, here I come!")}
    if(!alive(v))return;busy=false;set(where(who))};
  $$(".spot",st).forEach(b=>b.onclick=async()=>{if(busy)return;const i=+b.dataset.i;
    if(i===spot){busy=true;$(".who",b).textContent=who[0];b.classList.add("found");ding();sparkle(b);if(++wins===3)light("hide");ask.textContent="Peekaboo!";await say(`Peekaboo! The ${who[1]} is ${S[i][1]}!`);await wait(1100);round()}
    else{b.classList.remove("empty");void b.offsetWidth;b.classList.add("empty");boop();ask.textContent=`Not ${S[i][1]}!`;say(`No! Not ${S[i][1]}. ${where(who)}`)}});
  $("#again",st).onclick=()=>{if(!busy)set(where(who))};round();
}},

train:{title:"The little train",bg:"#c7e2c4",tip:["Say it together, slowly, then faster and faster: “I think I can, I think I can!” Use it for shoes and zippers too.","Dites-le ensemble, lentement puis de plus en plus vite : « I think I can! » Utile aussi pour les chaussures et les fermetures éclair."],build(st,v){
  st.innerHTML=`<p class="ask">The toys are on the train. The hill is so big!</p>
  <svg class="hill" viewBox="0 0 940 470" role="img" aria-label="A little train at the bottom of a hill"><rect width="940" height="470" fill="#a9d8e6"/><circle cx="830" cy="80" r="42" fill="#ffe08f"/><g fill="#fff"><ellipse cx="180" cy="90" rx="70" ry="24"/><ellipse cx="225" cy="74" rx="44" ry="26"/><ellipse cx="520" cy="60" rx="60" ry="20"/></g>
   <path id="path" d="M70 392 C260 392 420 350 560 262 C660 198 730 172 800 172" fill="none"/>
   <path d="M0 405 C250 405 420 362 566 274 C670 208 740 184 940 184 V470 H0Z" fill="#f7fbff"/><path d="M0 405 C250 405 420 362 566 274 C670 208 740 184 940 184" fill="none" stroke="#7a4a33" stroke-width="9"/><path d="M0 405 C250 405 420 362 566 274 C670 208 740 184 940 184" fill="none" stroke="#7a4a33" stroke-width="22" stroke-dasharray="6 20"/>
   <g font-size="62"><text x="250" y="464">🌲</text><text x="640" y="440">🌲</text><text x="730" y="396">🌲</text><text x="868" y="174">🏠</text></g>
   <g id="engine"><g transform="translate(0 -14)">
     <g transform="translate(-96 0)"><rect x="-34" y="-38" width="68" height="38" rx="6" fill="#2f72c9"/><text x="-31" y="-34" font-size="32">🧸</text><text x="2" y="-34" font-size="30">🎁</text><circle cx="-18" cy="2" r="12" fill="#4f2e22"/><circle cx="18" cy="2" r="12" fill="#4f2e22"/></g>
     <path d="M-62 -10h30" stroke="#4f2e22" stroke-width="6"/><rect x="-36" y="-72" width="36" height="72" rx="5" fill="#c9303a"/><rect x="-28" y="-62" width="20" height="22" rx="3" fill="#fff6d6"/><rect x="-42" y="-80" width="48" height="11" rx="5" fill="#4f2e22"/><rect x="-4" y="-44" width="52" height="44" rx="14" fill="#c9303a"/><path d="M22 -44v-24h-6v-9h24v9h-6v24z" fill="#4f2e22"/><circle cx="50" cy="-24" r="8" fill="#ffd36b"/><circle cx="-18" cy="0" r="15" fill="#4f2e22"/><circle cx="20" cy="2" r="12" fill="#4f2e22"/><circle cx="42" cy="2" r="10" fill="#4f2e22"/><g fill="#ffd36b"><circle cx="-18" cy="0" r="5"/><circle cx="20" cy="2" r="4"/></g><path d="M-30 -20q12 10 22 0" stroke="#fff" stroke-width="3" fill="none"/></g></g></svg>
   <div class="tools"><button class="btn" id="push" style="font-size:1.6rem;padding:18px 34px">🚂 Push!</button></div>`;
  const path=$("#path",st),len=path.getTotalLength(),eng=$("#engine",st),btn=$("#push",st),ask=$(".ask",st),N=6;let k=0,over=false;
  const place=()=>{const a=len*(.12+.88*k/N),p=path.getPointAtLength(a),q=path.getPointAtLength(Math.max(0,a-20)),r=path.getPointAtLength(Math.min(len,a+1)),d=Math.atan2(r.y-q.y,r.x-q.x)*180/Math.PI;eng.style.transform=`translate(${p.x}px,${p.y+12}px) rotate(${d}deg)`};
  place();setTimeout(()=>eng.classList.add("ready"),60);
  const push=async()=>{if(over){over=false;k=0;place();btn.textContent="🚂 Push!";ask.textContent="Let's go again!";return say("Let's go again!")}
    k++;place();bell(150+k*18,0,.25,.12,"triangle");
    if(k<N){const t=k%2?"I think I can!":"I think I can, I think I can!";ask.textContent=t;say(t,{rate:.75+k*.07})}
    else{over=true;choo();ask.textContent="We did it! Choo choo!";btn.textContent="Play again";sparkle(eng,["⭐","🎁","🧸"]);light("train");await wait(900);say(`We did it! Choo choo! The toys are here! Thank you, ${dear()}!`)}};
  btn.onclick=push;eng.onclick=push;eng.style.cursor="pointer";
  say("The toys are on the train. The hill is so big! Push the train!");
}},

songs:{title:"Sing with me",bg:"#f7d6e2",tip:["The music box plays and you sing: your voice matters most. Add a gesture to every line and sing the same song all week.","La boîte à musique joue et c'est vous qui chantez. Ajoutez un geste à chaque ligne, et gardez la même chanson toute la semaine."],build(st,v){
  st.innerHTML=`<div class="chips" style="justify-content:center">${SONGS.map((s,i)=>`<button data-i="${i}">${s.pic} ${s.t}</button>`).join("")}</div><p class="lyrics"></p><p class="s" id="move"></p><div class="tools"><button class="btn" id="go">🎶 Play the music</button><button class="btn alt" id="stop">Stop</button></div>`;
  let cur=0,run=0;const show=()=>{const s=SONGS[cur];$$(".chips button",st).forEach((b,i)=>b.setAttribute("aria-pressed",i===cur));$(".lyrics",st).innerHTML=s.lines.map(l=>`<span>${l[0]}</span>`).join("");$("#move",st).textContent=s.move};
  const stop=()=>{run++;stopMusic();hush();$$(".lyrics span",st).forEach(x=>x.classList.remove("now"))};
  $$(".chips button",st).forEach(b=>b.onclick=()=>{stop();cur=+b.dataset.i;show()});$("#stop",st).onclick=stop;
  $("#go",st).onclick=async()=>{stop();audio();const me=run,s=SONGS[cur],beat=s.beat*(slow?1.35:1),sp=$$(".lyrics span",st);
    for(let i=0;i<s.lines.length;i++){if(me!==run||!alive(v))return;sp.forEach((x,j)=>x.classList.toggle("now",i===j));let t=.05;
      s.lines[i][1].split(" ").forEach(n=>{const [,k,d]=n.match(/^([A-G]\d)([\d.]+)$/);bell(freq(k),t,Math.max(.5,d*beat*1.5),.17);t+=d*beat});await wait((t-.05)*1000)}
    if(me===run&&alive(v)){sp.forEach(x=>x.classList.remove("now"));sparkle($(".lyrics",st),["🎵","⭐","🎶"]);light("songs")}};
  show();
}},

advent:{title:"Advent calendar",bg:"#dcebf3",tip:["Open one door every day at the same moment, for example after breakfast. Do the action together, then use the word again during the day.","Ouvrez une porte chaque jour au même moment, par exemple après le petit-déjeuner. Faites le geste ensemble, puis réutilisez le mot dans la journée."],build(st,v){
  const D=ADVENT, opened=new Set(store.get("advent",[])), today=adventDay();
  st.innerHTML=`<p class="ask"></p><div class="surprise" hidden></div><div class="advent">${ADVENT_ORDER.map(n=>`<button class="adv" data-n="${n}" style="--c:${["#c9303a","#2f7a50","#2f72c9","#d98a1c"][n%4]}"><span class="in">${D[n-1][0]}</span><span class="flap">${n}</span></button>`).join("")}</div>`;
  const ask=$(".ask",st),box=$(".surprise",st);
  const can=n=>today===null||n<=today;
  const refresh=()=>$$(".adv",st).forEach(b=>{const n=+b.dataset.n;b.classList.toggle("open",opened.has(n));b.classList.toggle("locked",!can(n));b.classList.toggle("today",n===today);
    b.setAttribute("aria-label",opened.has(n)?`Day ${n}: ${D[n-1][1]}`:can(n)?`Open door ${n}`:`Door ${n}, not yet`)});
  const show=async n=>{const [pic,w,fr,line,act,frAct]=D[n-1];box.hidden=false;
    box.innerHTML=`<span class="big">${pic}</span><div><span class="day">Day ${n}</span><span class="w"></span><span class="s"></span><span class="act"></span><span class="fr"></span></div>`;
    $(".w",box).textContent=w;$(".s",box).textContent=line.replace("{name}",dear());$(".act",box).textContent="👉 "+act;$(".fr",box).textContent=`${fr} · ${frAct}`;
    await say(`${line.replace("{name}",dear())} ${act}`)};
  $$(".adv",st).forEach(b=>b.onclick=()=>{const n=+b.dataset.n;
    if(!can(n)){b.classList.remove("no");void b.offsetWidth;b.classList.add("no");boop();const k=n-today,t=`Not yet! Door ${n} opens in ${k} ${k===1?"sleep":"sleeps"}.`;ask.textContent=t;return say(t)}
    const fresh=!opened.has(n);opened.add(n);store.set("advent",[...opened]);refresh();ask.textContent=fresh?"Look! A surprise!":`Door ${n}`;
    if(fresh){ding();sparkle(b);light("advent")}show(n)});
  refresh();
  const q=today===null?"Open any door you like!":(opened.has(today)?`You opened door ${today}! Open the others or come back tomorrow.`:`Today is day ${today}. Can you find door ${today}?`);
  ask.textContent=q;say(q);
}},
tv:{title:"Stories and TV",bg:"#d5e6e1",tip:["Choose one and watch it together. If the video speaks French, tap the ⚙️ wheel in the video, then Audio track, then English (original).","Choisissez une seule vidéo et regardez-la ensemble. Si elle parle français : roue ⚙️, « Piste audio », puis « Anglais (original) »."],build(st){
  st.innerHTML=`<div class="chips" style="justify-content:center">${Object.keys(SHOWS).map(k=>`<button>${k}</button>`).join("")}</div><div class="tvgrid"></div>`;
  const tabs=$$(".chips button",st),show=k=>{tabs.forEach(b=>b.setAttribute("aria-pressed",b.textContent===k));const g=$(".tvgrid",st);g.innerHTML="";
    SHOWS[k].forEach(s=>{const a=document.createElement("a");a.className="show";a.href=s.url||`https://www.youtube.com/watch?v=${s.id}`;a.target="_blank";a.rel="noopener";a.style.setProperty("--c",s.c);a.innerHTML=`<span class="art">${s.pic}</span><b>${s.t}</b><small>${s.s}</small><small>${s.m}</small>`;
      if(s.id&&location.protocol!=="file:")a.onclick=e=>{e.preventDefault();openTv(s)};g.append(a)})};
  tabs.forEach(b=>b.onclick=()=>show(b.textContent));show(tabs[0].textContent);
}}
};

/* Traditional songs, all long out of copyright. Note = name + octave + beats. */
const freq=k=>{const n={C:0,D:2,E:4,F:5,G:7,A:9,B:11}[k[0]]+12*(+k[1]+1);return 440*Math.pow(2,(n-69)/12)};
const SONGS=[
 {t:"Jingle Bells",pic:"🔔",beat:.36,move:"Shake your keys like little bells!",lines:[["Jingle bells, jingle bells,","E51 E51 E52 E51 E51 E52"],["Jingle all the way!","E51 G51 C51.5 D50.5 E54"],["Oh, what fun it is to ride","F51 F51 F51.5 F50.5 F51 E51 E51"],["In a one-horse open sleigh, hey!","E50.5 E50.5 E51 D51 D51 E51 D52 G52"],["Jingle bells, jingle bells,","E51 E51 E52 E51 E51 E52"],["Jingle all the way!","E51 G51 C51.5 D50.5 E54"],["Oh, what fun it is to ride","F51 F51 F51.5 F50.5 F51 E51 E51"],["In a one-horse open sleigh!","E50.5 E50.5 G51 G51 F51 D51 C54"]]},
 {t:"Twinkle, Twinkle",pic:"⭐",beat:.5,move:"Open and close your hands like little stars.",lines:[["Twinkle, twinkle, little star,","C51 C51 G51 G51 A51 A51 G52"],["How I wonder what you are!","F51 F51 E51 E51 D51 D51 C52"],["Up above the world so high,","G51 G51 F51 F51 E51 E51 D52"],["Like a diamond in the sky.","G51 G51 F51 F51 E51 E51 D52"],["Twinkle, twinkle, little star,","C51 C51 G51 G51 A51 A51 G52"],["How I wonder what you are!","F51 F51 E51 E51 D51 D51 C52"]]},
 {t:"Row Your Boat",pic:"🚣",beat:.21,move:"Sit face to face, hold hands and rock.",lines:[["Row, row, row your boat,","C53 C53 C52 D51 E53"],["Gently down the stream.","E52 D51 E52 F51 G56"],["Merrily, merrily, merrily, merrily,","C61 C61 C61 G51 G51 G51 E51 E51 E51 C51 C51 C51"],["Life is but a dream.","G52 F51 E52 D51 C56"]]},
 {t:"Mary Had a Little Lamb",pic:"🐑",beat:.4,move:"Walk around the room. Baa, baa!",lines:[["Mary had a little lamb,","E51 D51 C51 D51 E51 E51 E52"],["Little lamb, little lamb,","D51 D51 D52 E51 G51 G52"],["Mary had a little lamb,","E51 D51 C51 D51 E51 E51 E51"],["Its fleece was white as snow.","E51 D51 D51 E51 D51 C54"]]}
];

/* ---------- Advent calendar: [picture, word, French, Santa says, action, French action] ---------- */
const ADVENT=[
 ["🎄","Christmas tree","le sapin de Noël","This is a Christmas tree.","Stretch up tall like a tree!","Grandis comme un sapin !"],
 ["⭐","star","l'étoile","Look! A star. Twinkle, twinkle!","Open and close your hands like a little star.","Ouvre et ferme les mains comme une étoile."],
 ["⛄","snowman","le bonhomme de neige","Hello, snowman!","Melt like a snowman. Down, down, down!","Fonds comme un bonhomme de neige."],
 ["🦌","reindeer","le renne","This is a reindeer.","Gallop like a reindeer!","Galope comme un renne !"],
 ["🔔","bell","la cloche","Ding, dong! This is a bell.","Shake, shake, shake like a bell!","Secoue-toi comme une cloche !"],
 ["🍪","cookie","le biscuit","Yummy! A cookie for Santa.","Rub your tummy. Mmm!","Frotte ton ventre. Miam !"],
 ["🧦","stocking","la chaussette de Noël","This is a Christmas stocking.","Wiggle your feet!","Remue tes pieds !"],
 ["🎁","gift","le cadeau","A gift! What's inside?","Shake it! Can you hear it?","Secoue-le ! Tu entends ?"],
 ["❄️","snowflake","le flocon de neige","Look! A snowflake.","Spin around like a snowflake!","Tourne comme un flocon !"],
 ["🧣","scarf","l'écharpe","Brrr! It's cold. Put on your scarf.","Shiver! Brrr!","Frissonne ! Brrr !"],
 ["🕯️","candle","la bougie","This is a candle.","Blow it out! Whoo!","Souffle ! Whoo !"],
 ["🥛","milk","le lait","A glass of milk for Santa.","Drink it up! Glug, glug, glug!","Bois tout ! Glou, glou !"],
 ["🛷","sled","la luge","Wheee! This is a sled.","Slide down the hill! Wheee!","Glisse ! Wheee !"],
 ["🧤","mittens","les moufles","These are mittens.","Clap your hands! One, two, three!","Tape dans tes mains : un, deux, trois !"],
 ["🎅","Santa","le Père Noël","It's Santa!","Say it with me: Ho, ho, ho!","Dis avec moi : Ho, ho, ho !"],
 ["🧝","elf","le lutin","This is a little elf.","Tiptoe like an elf. Shhh!","Marche sur la pointe des pieds. Chut !"],
 ["🐧","penguin","le manchot","This is a penguin.","Waddle like a penguin!","Marche comme un manchot !"],
 ["🥕","carrot","la carotte","A carrot for the snowman's nose.","Touch your nose!","Touche ton nez !"],
 ["🎶","song","la chanson","Let's sing a Christmas song!","Sing with me: Jingle bells, jingle bells!","Chante avec moi : Jingle bells !"],
 ["🌙","moon","la lune","Look at the moon. Santa flies at night.","Close your eyes. Shhh!","Ferme les yeux. Chut !"],
 ["☕","hot chocolate","le chocolat chaud","Hot chocolate! It's hot.","Blow on it! Whoo!","Souffle dessus ! Whoo !"],
 ["🎀","bow","le nœud","A big red bow!","Find something red!","Trouve quelque chose de rouge !"],
 ["🏠","house","la maison","Santa is coming to your house!","Knock, knock! Knock on the door.","Toc, toc ! Frappe à la porte."],
 ["🌟","Christmas Eve","le réveillon de Noël","It's Christmas Eve, {name}! Santa is coming tonight!","Give a big hug! Merry Christmas!","Fais un gros câlin ! Joyeux Noël !"]];
const ADVENT_ORDER=[5,17,1,22,9,14,20,3,12,24,7,16,10,2,19,13,6,23,15,8,21,11,4,18];
/* In December each door opens on its day. Outside December every door is open. */
const adventDay=()=>{const d=new Date();return d.getMonth()===11?Math.min(d.getDate(),24):null};

function openTv(s){
  hush();stopMusic();$("#tvTitle").textContent=s.t;$("#tvLink").href=`https://www.youtube.com/watch?v=${s.id}`;
  $("#tvScreen").innerHTML=`<iframe src="https://www.youtube-nocookie.com/embed/${s.id}?rel=0&hl=en&cc_lang_pref=en" title="${s.t}" allow="encrypted-media; fullscreen; picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
  $("#tvDialog").showModal();
}
$("#tvClose").onclick=()=>$("#tvDialog").close();
$("#tvDialog").addEventListener("close",()=>$("#tvScreen").innerHTML="");

let homeScroll=0;
function route(){
  const key=location.hash.slice(1),room=ROOMS[key];visit++;hush();stopMusic();
  if($("#tvDialog").open)$("#tvDialog").close();
  if(!$("#home").hidden)homeScroll=scrollY;
  $("#home").hidden=!!room;const box=$("#rooms");box.innerHTML="";
  if(!room){document.title="Santa's Little English House";drawLights();scrollTo({top:homeScroll,behavior:"instant"});return}
  document.title=room.title+" | Santa's Little English House";
  box.innerHTML=`<section class="room" style="--bg:${room.bg}"><div class="room-head"><a class="homebtn" href="#home" aria-label="Back to Santa's house">🏠</a><h2 tabindex="-1">${room.title}</h2></div><div class="stage"></div><div class="tip"><p><strong>For Mommy and Daddy:</strong> ${room.tip[0]}</p>${frSpan(room.tip[1])}</div></section>`;
  scrollTo({top:0,behavior:"instant"});$("h2",box).focus({preventScroll:true});$("h2",box).style.outline="none";
  room.build($(".stage",box),visit);
}
addEventListener("hashchange",route);

/* ---------- the parents' part ---------- */
const DAY={
 "Morning":[["Good morning, sweetheart!","Bonjour, ma chérie !"],["Did you sleep well?","Tu as bien dormi ?"],["Let's get dressed!","On s'habille !"],["Put your arms up!","Lève les bras !"],["Where are your shoes?","Où sont tes chaussures ?"],["Let's go!","On y va !"]],
 "At the table":[["Are you hungry?","Tu as faim ?"],["Milk or water?","Du lait ou de l'eau ?"],["Do you want some more?","Tu en veux encore ?"],["Yummy!","Miam !"],["Blow! It's hot.","Souffle ! C'est chaud."],["All done!","Fini !"]],
 "Playing":[["Let's play!","On joue !"],["My turn. Your turn!","À moi. À toi !"],["What is this?","Qu'est-ce que c'est ?"],["Roll the ball to me!","Fais rouler le ballon vers moi !"],["Well done!","Bravo !"],["Time to clean up.","C'est l'heure de ranger."]],
 "Bath time":[["It's bath time!","C'est l'heure du bain !"],["Splash, splash!","Plouf, plouf !"],["Wash your tummy.","Lave ton ventre."],["Close your eyes.","Ferme les yeux."],["Let's count your toes!","On compte tes orteils !"],["All clean!","Toute propre !"]],
 "Bedtime":[["Let's read a story.","On lit une histoire."],["Which book do you want?","Quel livre veux-tu ?"],["Turn the page!","Tourne la page !"],["One more kiss.","Encore un bisou."],["Good night, sleep tight.","Bonne nuit, dors bien."],["I love you.","Je t'aime."]]
};
$("#dayTabs").innerHTML=Object.keys(DAY).map(k=>`<button>${k}</button>`).join("");
function showDay(k){$$("#dayTabs button").forEach(b=>b.setAttribute("aria-pressed",b.textContent===k));const ul=$("#phrases");ul.innerHTML="";
  DAY[k].forEach(([e,f])=>{const li=document.createElement("li");li.innerHTML=`<button>🔊 ${e}${frSpan(f)}</button>`;li.firstChild.onclick=()=>say(e);ul.append(li)})}
$$("#dayTabs button").forEach(b=>b.onclick=()=>showDay(b.textContent));showDay("Morning");

$("#offscreen").innerHTML=[
 ["🎁 What's in the bag?","Hide a spoon, a sock and a toy car in a bag. Your child puts a hand in: “What is it? Is it a sock?”","Cachez une cuillère, une chaussette et une petite voiture dans un sac. Votre enfant touche et devine."],
 ["🧸 Teddy says","“Teddy says: touch your nose! Teddy says: jump!” Do it together, and get it wrong on purpose.","« Teddy says: touch your nose! » Faites-le ensemble et trompez-vous exprès."],
 ["🌈 Color hunt","“Find something red!” Run around the room and come back with a treasure.","« Find something red! » Courez dans la pièce et revenez avec un trésor."],
 ["🧦 Sock match","Put the clean socks on the bed. Find two the same: “Big sock, little sock!”","Mettez les chaussettes propres sur le lit et trouvez les paires."],
 ["🍪 Cookies for Santa","“Stir, stir, stir. Roll, roll, roll. One star, two stars, three stars!” Then leave one out for him.","Faites des biscuits en comptant les étoiles, puis laissez-en un au Père Noël."],
 ["🚦 Stop and go","“Go!” and everyone dances. “Stop!” and everyone freezes. Add “slow” and “fast”.","« Go! » on danse, « Stop! » on ne bouge plus. Ajoutez « slow » et « fast »."]
].map(([t,e,f])=>`<div><h3>${t}</h3><p>${e}</p><p class="fr">${f}</p></div>`).join("");

$("#books").innerHTML=[["The classics",["<b>Mr. Brown Can Moo! Can You?</b> Dr. Seuss. All sounds, perfect to begin.","<b>Hop on Pop</b> Dr. Seuss. Very short rhymes.","<b>Brown Bear, Brown Bear, What Do You See?</b> Bill Martin Jr. and Eric Carle. Animals and colors.","<b>Goodnight Moon</b> Margaret Wise Brown. For bedtime.","<b>The Snowy Day</b> Ezra Jack Keats. For the first snow."]],
 ["Newer favorites",["<b>Little Blue Truck</b> Alice Schertle. Beep beep and farm sounds.","<b>Llama Llama Red Pajama</b> Anna Dewdney. Bedtime and Mama.","<b>Don't Let the Pigeon Drive the Bus!</b> Mo Willems. Your child gets to shout “No!”","<b>The Pout-Pout Fish</b> Deborah Diesen. Feelings, with a kiss at the end.","<b>Bear Stays Up for Christmas</b> Karma Wilson. A cozy Christmas story."]]]
 .map(([h,l])=>`<div><h3>${h}</h3><ul>${l.map(x=>`<li>${x.replace("</b> ","</b><br>")}</li>`).join("")}</ul></div>`).join("");

/* ---------- buttons on every page ---------- */
$("#frBtn").onclick=e=>{const on=document.body.classList.toggle("show-fr");e.currentTarget.setAttribute("aria-pressed",on);store.set("fr",on)};
if(store.get("fr",false)){document.body.classList.add("show-fr");$("#frBtn").setAttribute("aria-pressed",true)}
$("#slowBtn").onclick=e=>{slow=!slow;e.currentTarget.setAttribute("aria-pressed",slow);say(slow?"Nice and slow.":"Ready!")};
function greet(){$("#greeting").textContent=`Merry Christmas, ${dear()}!`}
$("#hoho").onclick=e=>{[0,.16,.32,.48].forEach(d=>bell(1568,d,.3,.07));sparkle(e.currentTarget);say(pick([`Ho ho ho! Merry Christmas, ${dear()}!`,`Hello, ${dear()}! I am Santa!`,"Ho ho ho! I like cookies!"]),{santa:true})};
$("#flyBtn").onclick=()=>{const f=$("#flight");visit++;f.hidden=false;f.innerHTML=`<div class="ride" aria-hidden="true"><span>🦌🦌🦌🛷🎅</span></div><div><h2></h2><button class="btn">Back to the house</button></div>`;f.removeAttribute("aria-hidden");$("h2",f).textContent=`Thank you, ${dear()}! Merry Christmas!`;[0,.2,.4,.6,.8,1].forEach(d=>bell(1568,d,.35,.06));setTimeout(tada,1200);say(`Look up! Santa is flying! Thank you, ${dear()}! Merry Christmas to all!`,{santa:true});$(".btn",f).onclick=()=>{f.hidden=true;f.innerHTML="";hush()};$(".btn",f).focus()};
addEventListener("afterprint",()=>document.body.classList.remove("printing"));
$(".snow").innerHTML=Array.from({length:26},(_,i)=>{const s=3+Math.random()*7;return `<i style="left:${Math.random()*100}%;width:${s}px;height:${s}px;animation-duration:${14+Math.random()*16}s;animation-delay:-${Math.random()*30}s"></i>`}).join("");
function noteFor(){
  $("#noteHi").textContent=childName?`Dear ${childName} and family,`:"Dear families,";
  $("#noteWish").textContent=childName?`Have a lovely, happy Christmas, ${childName}, with all your family!`:"Have a lovely, happy Christmas!";
  $("#noteHiFr").textContent=childName?`Bonjour ${childName}, et bonjour à toute la famille,`:"Chères familles,";
  $("#noteWishFr").textContent=childName?`Joyeux Noël, ${childName}, et à toute ta famille !`:"Je vous souhaite un très joyeux Noël !";
}
function applyName(){greet();noteFor();$("#nameForm").hidden=!!childName;$("#nameLinks").hidden=!childName;$("#childName").value=childName;$("#sayName").value=spokenName;}
$("#nameForm").onsubmit=e=>{e.preventDefault();childName=$("#childName").value.trim();spokenName=$("#sayName").value.trim();if(spokenName===childName)spokenName="";
  store.set("name",childName);store.set("say",spokenName);applyName();if(childName)say(`Ho ho ho! Hello, ${childName}! Merry Christmas!`,{santa:true})};
$("#hearName").onclick=()=>{const n=$("#sayName").value.trim()||$("#childName").value.trim();if(n)say(`Hello, ${n}!`,{santa:true,raw:true})};
$("#editName").onclick=()=>{$("#nameForm").hidden=false;$("#nameLinks").hidden=true;$("#childName").focus()};
$("#copyLink").onclick=async e=>{const u=new URL(location.pathname,location.href);u.search="";u.searchParams.set("name",childName);if(spokenName)u.searchParams.set("say",spokenName);
  const b=e.currentTarget;try{await navigator.clipboard.writeText(u.href);b.textContent="✅ Link copied!";setTimeout(()=>b.textContent="🔗 Copy a link with this name",2500)}catch(err){prompt("Copy this link:",u.href)}};
(()=>{const t=adventDay();$("#adventToday").textContent=t?`Today: door ${t}!`:"Open a door every day!"})();
applyName();drawLights();route();
