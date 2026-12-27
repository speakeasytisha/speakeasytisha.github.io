/* =====================================================================
   EASY THINGS TO CHANGE
   ---------------------------------------------------------------------
   Families type their child's name on the page. You can also send a
   link with the name already in it:
       .../index.html?name=Jack&say=Djèk
   name = how it is written, say = how the French Santa should say it
   (leave out &say=... when the French voice already says it well).
   SHOWS : every video link. id = the 11 characters after "v=".
   ===================================================================== */

const SHOWS = {
  "Chansons de Noël": [
    {id:"WQushjP2Wqk", pic:"🎅", c:"#f2b5a7", t:"Petit Papa Noël", s:"Tino Rossi, the 1946 original every French family knows"},
    {id:"hk_qo5PR8uo", pic:"🌬️", c:"#b9dfe9", t:"Vive le vent d’hiver", s:"The French “Jingle Bells”"},
    {id:"u9j2QedcWyM", pic:"🎄", c:"#cfe6b0", t:"Mon beau sapin", s:"Titounis. The French “O Christmas Tree”"},
    {id:"jui5Hv-SREg", pic:"🐻", c:"#ffe08f", t:"Chante avec Petit Ours Brun", s:"Christmas songs with Little Brown Bear"}
  ],
  "Comptines": [
    {id:"1J_P0JHZTOo", pic:"🙆", c:"#bfe3da", t:"Tête, épaules, genoux et pieds", s:"Titounis, Christmas version. Do the actions!"},
    {id:"6YtFDzZ-kbw", pic:"🚌", c:"#ffe08f", t:"Les roues de l’autobus", s:"“The Wheels on the Bus”"},
    {id:"e4fhqWofgDk", pic:"🐺", c:"#cfe6b0", t:"Promenons-nous dans les bois", s:"Is the wolf there? With actions and words"}
  ],
  "Histoires": [
    {id:"vN2yDBD1Khg", pic:"@galette", c:"#f7c3cd", t:"Roule Galette", s:"Les histoires du Père Castor. A French classic"},
    {id:"WOK11e61TFg", pic:"🐛", c:"#cfe6b0", t:"La chenille qui fait des trous", s:"“The Very Hungry Caterpillar” in French"},
    {id:"606lWkgRxNY", pic:"🐺", c:"#b9d0ea", t:"Le Loup qui n’aimait pas Noël", s:"The wolf who did not like Christmas, read by a teacher"}
  ],
  "Dessins animés": [
    {id:"E05cTtv4rZk", pic:"🐻", c:"#f2b5a7", t:"Le Noël de Petit Ours Brun", s:"Short, slow and gentle. Start with this one!"},
    {id:"t0DctGK5SRQ", pic:"🎅", c:"#b9dfe9", t:"T’choupi et le Père Noël", s:"T’choupi et Doudou"},
    {id:"XZaF4lAQDHs", pic:"🐴", c:"#bfe3da", t:"Trotro décore le sapin", s:"Trotro the little donkey"}
  ]
};

/* ---------- words: [picture, French with its article, English, type, gender] ----------
   type: s = one thing, p = several, m = some of it, n = a person, a = action, c = colour
   gender: m = blue article (le, un), f = red article (la, une)
   A picture that starts with @ is a drawing in index.html (buche, galette, creche). */
const CATS = {
  "Noël": [["🎅","le Père Noël","Santa","n","m"],["🎄","le sapin","Christmas tree","s","m"],["🎁","le cadeau","gift","s","m"],["⛄","le bonhomme de neige","snowman","s","m"],["🦌","le renne","reindeer","s","m"],["🔔","la cloche","bell","s","f"],["⭐","l’étoile","star","s","f"],["🕯️","la bougie","candle","s","f"],["❄️","le flocon","snowflake","s","m"],["@creche","la crèche","nativity scene","s","f"]],
  "La fête en France": [["@buche","la bûche de Noël","Yule log cake","s","f"],["@galette","la galette des rois","kings’ cake","s","f"],["👑","la couronne","crown","s","f"],["🍫","le chocolat","chocolate","m","m"],["🍬","la papillote","wrapped Christmas chocolate","s","f"],["🍊","la clémentine","clementine","s","f"],["🌰","les marrons","chestnuts","p","m"],["🦃","la dinde","turkey","s","f"],["🥖","la baguette","baguette","s","f"],["🧀","le fromage","cheese","m","m"]],
  "Les animaux": [["🐱","le chat","cat","s","m"],["🐶","le chien","dog","s","m"],["🐰","le lapin","bunny","s","m"],["🐻","l’ours","bear","s","m"],["🐦","l’oiseau","bird","s","m"],["🐟","le poisson","fish","s","m"],["🐭","la souris","mouse","s","f"],["🐘","l’éléphant","elephant","s","m"],["🦁","le lion","lion","s","m"],["🐵","le singe","monkey","s","m"]],
  "À la ferme": [["🐮","la vache","cow","s","f"],["🐷","le cochon","pig","s","m"],["🐴","le cheval","horse","s","m"],["🐑","le mouton","sheep","s","m"],["🐔","la poule","hen","s","f"],["🐥","le poussin","chick","s","m"],["🦆","le canard","duck","s","m"],["🚜","le tracteur","tractor","s","m"]],
  "À la maison": [["🏠","la maison","house","s","f"],["🚪","la porte","door","s","f"],["🪑","la chaise","chair","s","f"],["🛋️","le canapé","couch","s","m"],["🛏️","le lit","bed","s","m"],["🛁","la baignoire","bathtub","s","f"],["🔑","la clé","key","s","f"],["🥄","la cuillère","spoon","s","f"],["📺","la télé","TV","s","f"],["🕰️","l’horloge","clock","s","f"]],
  "Bonjour !": [["🌞","je me réveille","I wake up","a"],["🤗","je fais un gros câlin","I give a big hug","a"],["🥣","je prends mon petit-déjeuner","I eat breakfast","a"],["🥛","je bois mon lait","I drink my milk","a"],["🦷","je me brosse les dents","I brush my teeth","a"],["🧼","je me lave les mains","I wash my hands","a"],["👕","je m’habille","I get dressed","a"],["👟","je mets mes chaussures","I put on my shoes","a"],["🎒","je vais à l’école","I go to school","a"]],
  "Bonne nuit !": [["🛁","je prends un bain","I take a bath","a"],["📖","je lis une histoire","I read a story","a"],["🧸","je serre mon nounours","I hug my teddy bear","a"],["😘","je fais un bisou","I give a kiss","a"],["💡","j’éteins la lumière","I turn off the light","a"],["🌙","je regarde la lune","I look at the moon","a"],["😴","je m’endors","I go to sleep","a"]],
  "Les jouets": [["🧸","le nounours","teddy bear","s","m"],["⚽","le ballon","ball","s","m"],["📚","les livres","books","p","m"],["🚂","le train","train","s","m"],["🚗","la voiture","car","s","f"],["🥁","le tambour","drum","s","m"],["🧩","le puzzle","puzzle","s","m"],["🪁","le cerf-volant","kite","s","m"],["🖍️","le crayon","crayon","s","m"],["🚲","le vélo","bike","s","m"]],
  "Miam !": [["🍎","la pomme","apple","s","f"],["🍌","la banane","banana","s","f"],["🥛","le lait","milk","m","m"],["🍞","le pain","bread","m","m"],["🥐","le croissant","croissant","s","m"],["🥚","l’œuf","egg","s","m"],["🥕","la carotte","carrot","s","f"],["🍓","la fraise","strawberry","s","f"],["🍪","le biscuit","cookie","s","m"],["💧","l’eau","water","m","f"]],
  "Mes habits": [["👗","la robe","dress","s","f"],["👟","les chaussures","shoes","p","f"],["🧦","les chaussettes","socks","p","f"],["🧣","l’écharpe","scarf","s","f"],["🧤","les gants","gloves","p","m"],["🧥","le manteau","coat","s","m"],["👖","le pantalon","pants","s","m"],["👕","le t-shirt","T-shirt","s","m"]],
  "Ma famille": [["👩","maman","Mommy","n","f"],["👨","papa","Daddy","n","m"],["👵","mamie","Grandma","n","f"],["👴","papi","Grandpa","n","m"],["👶","le bébé","baby","s","m"],["👧","la fille","girl","s","f"],["👦","le garçon","boy","s","m"]],
  "Les couleurs": [["#d62f3a","rouge","red","c"],["#2f72c9","bleu","blue","c"],["#ffd23d","jaune","yellow","c"],["#3d9c57","vert","green","c"],["#f2862e","orange","orange","c"],["#f290b4","rose","pink","c"],["#7f4cb0","violet","purple","c"],["#ffffff","blanc","white","c"],["#222222","noir","black","c"]]
};
const CAT_EN = {"Noël":"Christmas","La fête en France":"French Christmas treats","Les animaux":"Animals","À la ferme":"On the farm","À la maison":"Around the house","Bonjour !":"Good morning","Bonne nuit !":"Good night","Les jouets":"Toys","Miam !":"Yummy food","Mes habits":"My clothes","Ma famille":"My family","Les couleurs":"Colors"};
const NOUNS = Object.keys(CATS).filter(k => CATS[k][0][3] !== "a");

/* ---------- tiny helpers ---------- */
const $ = (s, r=document) => r.querySelector(s), $$ = (s, r=document) => [...r.querySelectorAll(s)];
const shuffle = a => { a=[...a]; for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]} return a };
const wait = ms => new Promise(r => setTimeout(r, ms));
const pick = a => a[Math.random()*a.length|0];
const cap = s => s[0].toUpperCase()+s.slice(1);
const esc = s => s.replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const store = { get(k,d){try{return JSON.parse(localStorage.getItem("perenoel-"+k))??d}catch(e){return d}}, set(k,v){try{localStorage.setItem("perenoel-"+k,JSON.stringify(v))}catch(e){}} };
const drawing = p => p[0]==="@" ? `<svg class="ico" aria-hidden="true"><use href="#s-${p.slice(1)}"/></svg>` : p;
const picture = c => c[0][0]==="#" ? `<i class="swatch" style="background:${c[0]}"></i>` : drawing(c[0]);
const bare = w => w.replace(/^(le |la |les |l’)/,"");
const vowel = w => /^[aeiouyàâéèêëîïôœùûh]/i.test(w);
/* « C'est un chat. » « C'est du pain. » « Ce sont des livres. » */
const sentence = c => {const w=bare(c[1]); return ({
  s:`C’est ${c[4]==="f"?"une":"un"} ${w}.`, p:`Ce sont des ${w}.`,
  m:`C’est ${vowel(w)?"de l’":c[4]==="f"?"de la ":"du "}${w}.`,
  n:`C’est ${c[1]}.`, a:`${cap(c[1])}.`, c:`C’est ${c[1]}.`}[c[3]])};
const where = c => c[3]==="p" ? `Où sont ${c[1]} ?` : c[3]==="c" ? `Où est la couleur ${c[1]} ?` : `Où est ${c[1]} ?`;
const paint = (t,c) => c[4] ? t.replace(/^(le |la |les |l’)|\b(une?|du|des|de la|de l’)(?= |[^\s])/i, m=>`<span class="g-${c[4]}">${m}</span>`) : t;
const enSpan = t => `<span class="en">${t}</span>`;
const params = new URLSearchParams(location.search);
let childName, spokenName;
if(params.get("name")){ childName=params.get("name").trim().slice(0,24); spokenName=(params.get("say")||"").trim().slice(0,30); store.set("name",childName); store.set("say",spokenName); }
else { childName=store.get("name",""); spokenName=store.get("say",""); }
const dear = () => childName || "petite étoile", dearEn = () => childName || "little star";
const PRAISE = ["Oui ! Bravo !","Hourra !","Super !","Génial !","Youpi ! C’est ça !"];

/* ---------- the voice: always French, never the English default ---------- */
let voices = [], allVoices = [], slow = false, speakId = 0;
const NOVELTY = /eddy|\bflo\b|grandma|grandpa|reed|rocko|sandy|shelley|jacques/i;
const synth = window.speechSynthesis;
const lang = v => (v.lang||"").replace("_","-");
function loadVoices(){ if(synth){ allVoices = synth.getVoices(); voices = allVoices.filter(v => /^fr/i.test(lang(v))); } voiceState(); }
const NARRATOR=/denise|vivienne|[ée]lo[iï]se|audrey|aur[ée]lie|marie|am[ée]lie|hortense|julie|google fran/i, SANTA=/henri|r[ée]my|thomas|paul|nicolas|claude|antoine|thierry|fabrice|g[ée]rard/i;
function ranked(santa){
  const r = v => (/^fr-FR/i.test(lang(v))?0:100)+(NOVELTY.test(v.name)?40:0)+((santa?SANTA:NARRATOR).test(v.name)?0:10)+(/natural|enhanced|premium|online|am[ée]lior/i.test(v.name)?0:5);
  return [...voices].sort((a,b)=>r(a)-r(b));
}
function getVoice(santa){
  const chosen = voices.find(v => v.voiceURI===store.get("voice",""));
  if(santa){ const man = ranked(true)[0]; return man && SANTA.test(man.name) ? man : chosen || man || null; }
  return chosen || ranked(false)[0] || null;
}
/* ok = a French voice is here, no = voices but none in French, maybe = the browser does not tell us */
const voiceKind = () => voices.length ? "ok" : !synth || allVoices.length ? "no" : "maybe";
function hush(){ speakId++; if(synth) synth.cancel(); }
function say(text, opt={}){
  hush(); const id = speakId;
  return new Promise(res => {
    let done=false; const end=()=>{ if(!done){done=true; clearTimeout(t); res(id===speakId)} };
    const rate = (opt.rate || (opt.santa ? .88 : .85)) * (slow ? .72 : 1);
    if(!opt.raw&&childName&&spokenName) text=text.split(childName).join(spokenName);
    const v = getVoice(opt.santa), quiet = voiceKind()==="no";
    const t = setTimeout(end, quiet ? 900 + text.length*50 : 2500 + text.length*130/rate);
    if(quiet) return; /* never read French with an English voice */
    const clean = text.replace(/[\u{1F000}-\u{1FFFF}\u{2600}-\u{27BF}\u{FE0F}«»“”]/gu,"").replace(/’/g,"'").replace(/\u00a0/g," ").trim();
    setTimeout(()=>{ if(id!==speakId) return end();
      const u=new SpeechSynthesisUtterance(clean); if(v) u.voice=v; u.lang=v?lang(v):"fr-FR"; u.rate=rate; u.pitch=opt.santa?.7:1.08;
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
const PLAY_ROOMS=["lettre","cartes","trouve","paires","compte","nounours","cache","buche","galette","soir","train","tour","chansons"];
const BULBS=["#ff5a5f","#ffd23d","#63d471","#57b8ff","#ff9f45","#ff8fc0"];
let lit=new Set(store.get("lit",[]));
function drawLights(){
  $("#lights").innerHTML=PLAY_ROOMS.map((r,i)=>`<i class="${lit.has(r)?"on":""}" style="--c:${BULBS[i%BULBS.length]}"></i>`).join("");
  $$("[data-room]").forEach(a=>a.classList.toggle("done",lit.has(a.dataset.room)));
  $("#flyBtn").hidden=!PLAY_ROOMS.every(r=>lit.has(r));
}
function light(room){ if(lit.has(room)) return; lit.add(room); store.set("lit",[...lit]); drawLights(); tada(); }
const catOptions = list => list.map(c=>`<option value="${c}">${c} (${CAT_EN[c]})</option>`).join("");
const nudge=(b,k)=>{b.classList.remove(k);void b.offsetWidth;b.classList.add(k)};

/* ---------- rooms ---------- */
let visit=0;
const alive=v=>v===visit;
const ROOMS={
lettre:{title:"La lettre du Père Noël",en:"Santa’s letter",bg:"#cfe6ee",tip:["Lisez la lettre ensemble, ligne par ligne. Mimez : frissonnez pour « très froid », bâillez pour « sommeil ». En France, un enfant peut écrire au Père Noël, et son secrétariat, à Libourne, lui répond !","Read it together, one line at a time. Act it out: shiver for « très froid », yawn for « sommeil ». In France, children really can write to Santa: his secretariat in Libourne, run by the French post office, writes back."],build(st,v){
  st.innerHTML=`<p class="ask">Toc, toc ! Une lettre pour <span class="nm"></span> !</p><button class="envelope" aria-label="Ouvre la lettre">✉️</button>`;
  $(".nm",st).textContent=dear();
  const lines=[
    [`Ho ho ho ! Bonjour, ${dear()} !`,`Ho ho ho! Hello, ${dearEn()}!`],
    ["C’est moi, le Père Noël ! J’habite au pôle Nord. Brrr ! Il fait très froid ici.","It’s me, Santa! I live at the North Pole. Brrr! It is very cold here."],
    ["Mes rennes ont sommeil. Mes lutins travaillent. Et moi, je pense à toi !","My reindeer are sleepy. My elves are working. And I am thinking about you!"],
    ["J’ai un cadeau spécial pour toi. Il n’est pas dans une boîte. C’est le français !","I have a special gift for you. It is not in a box. It is French!"],
    ["Viens jouer dans ma maison avec papa et maman. On chante, on compte et on joue à cache-cache !","Come and play in my house with Mommy and Daddy. We sing, we count and we play hide and seek!"],
    ["Quand tu joues, une lumière s’allume. Quand tout est allumé, mes rennes s’envolent !","When you play, a light turns on. When all the lights are on, my reindeer fly away!"],
    ["Le soir de Noël, mets tes chaussures sous le sapin. Et une carotte pour mes rennes, s’il te plaît !","On Christmas Eve, put your shoes under the tree. And a carrot for my reindeer, please!"],
    [`Joyeux Noël, ${dear()} ! Un gros bisou du Père Noël.`,`Merry Christmas, ${dearEn()}! A big kiss from Santa.`]];
  $(".envelope",st).onclick=async()=>{
    ding();
    st.innerHTML=`<svg class="letter-santa" aria-hidden="true"><use href="#santa"/></svg><div class="letter"></div><div class="tools"><button class="btn" id="readAll">🔊 Lis-moi la lettre !</button><button class="btn alt" id="stopRead">Stop</button></div>`;
    const L=$(".letter",st);let run=0;
    lines.forEach(([f,e])=>{const p=document.createElement("p");p.tabIndex=0;p.setAttribute("role","button");p.textContent=f;const s=document.createElement("span");s.className="en";s.lang="en";s.textContent=e;p.append(s);const go=()=>{run++;one(p,f)};p.onclick=go;p.onkeydown=k=>{if(k.key==="Enter"||k.key===" "){k.preventDefault();go()}};L.append(p)});
    const ps=$$("p",L);
    const one=async(p,f)=>{ps.forEach(x=>x.classList.remove("now"));p.classList.add("now");const r=await say(f,{santa:true});p.classList.remove("now");return r};
    const all=async()=>{const me=++run;for(let i=0;i<ps.length;i++){if(me!==run||!alive(v))return;await one(ps[i],lines[i][0]);await wait(350)} if(me===run&&alive(v)){sparkle(L);light("lettre")}};
    $("#readAll",st).onclick=all; $("#stopRead",st).onclick=()=>{run++;hush();ps.forEach(x=>x.classList.remove("now"))};
    all();
  };
}},

cartes:{title:"Les images",en:"Picture cards",bg:"#ffe9b5",tip:["Regardez l’image et attendez un peu, puis retournez la carte. Trouvez-vous le vrai objet à la maison ? Le petit mot est bleu pour « le, un » et rouge pour « la, une ».","Look at the picture first and wait a little. Then flip it. Can you find the real thing in your home? The little word is blue for « le, un » and red for « la, une »: always learn the two words together."],build(st,v){
  st.innerHTML=`<div class="tools"><select id="cat" aria-label="Choisis les mots">${catOptions(Object.keys(CATS))}</select><button class="btn alt" id="print">🖨️ Imprimer</button></div>
   <button class="flip"><span><span class="face f"></span><span class="face b"></span></span></button>
   <div class="tools"><button class="round" id="prev" aria-label="Avant">⬅️</button><button class="round" id="hear" aria-label="Écoute">🔊</button><button class="round" id="next" aria-label="Après">➡️</button></div><p class="small" id="pos"></p>`;
  let set,i,seen=0; const f=$(".flip",st);
  const draw=()=>{const c=set[i];f.classList.remove("back");$(".f",f).innerHTML=picture(c);f.setAttribute("aria-label","Retourne la carte");
    $(".b",f).innerHTML=""; $("#pos",st).textContent=`${i+1} / ${set.length}`;};
  const fill=()=>{const c=set[i];$(".b",f).innerHTML=`<span class="mini">${picture(c)}</span><span class="w${c[1].length>13?" long":""}">${paint(c[1],c)}</span>${c[3]==="a"?"":`<span class="s">${paint(sentence(c),c)}</span>`}${enSpan(c[2])}`;f.setAttribute("aria-label",c[1])};
  const talk=()=>{const c=set[i];say(c[3]==="a"?sentence(c):`${cap(c[1])} ! ${sentence(c)}`)};
  f.onclick=()=>{if(f.classList.toggle("back")){fill();talk();if(++seen===5)light("cartes")}else hush()};
  $("#hear",st).onclick=()=>{f.classList.add("back");fill();talk()};
  const go=d=>{hush();i=(i+d+set.length)%set.length;draw();boop()};
  $("#next",st).onclick=()=>go(1);$("#prev",st).onclick=()=>go(-1);
  const choose=()=>{set=CATS[$("#cat",st).value];i=0;draw()}; $("#cat",st).onchange=()=>{hush();choose()}; choose();
  $("#print",st).onclick=()=>{$("#printSheet").innerHTML=set.map(c=>`<div><span>${picture(c)}</span></div><div>${paint(c[1],c)}</div>`).join("");document.body.classList.add("printing");window.print();};
}},

trouve:{title:"Où est-il ?",en:"Where is it?",bg:"#cfe9d4",tip:["Si votre enfant touche une autre image, il entend aussi son nom. Ici, pas d’erreurs : seulement plus de mots.","If your child touches another picture, they hear its name too. There are no mistakes here, only more words."],build(st,v){
  st.innerHTML=`<div class="tools"><select id="cat" aria-label="Choisis les mots">${catOptions(NOUNS)}</select><select id="n" aria-label="Combien d’images"><option value="2">2 images</option><option value="3" selected>3 images</option><option value="4">4 images</option></select></div><p class="ask"></p><div class="choices"></div><button class="round" id="again" aria-label="Répète">🔊</button>`;
  let target,locked,wins=0,last;
  const round=()=>{ if(!alive(v))return; locked=false;const o=shuffle(CATS[$("#cat",st).value]).slice(0,+$("#n",st).value);target=pick(o.filter(c=>c[1]!==last));last=target[1];
    $(".ask",st).textContent=where(target);say(where(target));
    $(".choices",st).innerHTML="";o.forEach(c=>{const b=document.createElement("button");b.className="choice";b.innerHTML=picture(c);b.setAttribute("aria-label",c[1]);
      b.onclick=async()=>{if(locked)return;if(c===target){locked=true;b.classList.add("yes");ding();sparkle(b);if(++wins===4)light("trouve");await say(`${pick(PRAISE)} ${sentence(c)}`);await wait(500);if(locked)round()}
        else{nudge(b,"no");say(`${sentence(c)} ${where(target)}`)}};$(".choices",st).append(b)})};
  $("#again",st).onclick=()=>say(where(target)); $$("select",st).forEach(s=>s.onchange=()=>{last=null;round()}); round();
}},

paires:{title:"Les paires",en:"Find two",bg:"#f9d3cf",tip:["Jouez chacun votre tour : « À moi ! À toi ! » Deux phrases utiles dans tous les jeux.","Take turns: « À moi ! À toi ! » (My turn! Your turn!). These are two of the most useful phrases in any game."],build(st,v){
  st.innerHTML=`<div class="tools"><select id="cat" aria-label="Choisis les mots">${catOptions(NOUNS)}</select><select id="n" aria-label="Combien de paires"><option value="3">3 paires</option><option value="4">4 paires</option><option value="6">6 paires</option></select></div><p class="ask"></p><div class="memory"></div><button class="btn" id="new">Encore !</button>`;
  const T="Trouve deux images pareilles !";
  const deal=()=>{const n=+$("#n",st).value,m=$(".memory",st);let open=[],left=n,busy=false;const game=deal.id=(deal.id||0)+1;m.style.setProperty("--cols",n===4?4:(n===6?(innerWidth<600?3:4):3));
    $(".ask",st).textContent=T;m.innerHTML="";
    const set=shuffle(CATS[$("#cat",st).value]).slice(0,n);
    shuffle([...set,...set]).forEach(c=>{const b=document.createElement("button");b.className="mem";b.innerHTML=`<span>${picture(c)}</span>`;b.setAttribute("aria-label","Carte cachée");
      b.onclick=async()=>{if(busy||b.classList.contains("open"))return;b.classList.add("open");b.setAttribute("aria-label",c[1]);open.push([b,c]);
        if(open.length<2){say(cap(c[1])+" !");return}
        busy=true;const [[a,x],[d,y]]=open;open=[];
        if(x===y){a.classList.add("ok");d.classList.add("ok");ding();left--;const word=x[1];
          if(!left){$(".ask",st).textContent="Bravo ! Tu as tout trouvé !";sparkle(m);light("paires");busy=false;say(`${cap(word)} et ${word} ! Bravo, ${dear()} ! Tu as tout trouvé !`)}
          else{busy=false;say(`${cap(word)} et ${word} ! C’est pareil !`)}}
        else{await say(`${cap(y[1])} ! Ce n’est pas pareil.`);await wait(350);if(deal.id===game){[a,d].forEach(q=>{q.classList.remove("open");q.setAttribute("aria-label","Carte cachée")})}busy=false}};
      m.append(b)})};
  $$("select",st).forEach(s=>s.onchange=deal);$("#new",st).onclick=()=>{deal();say(`On joue ! ${T}`)};deal();say(T);
}},

compte:{title:"Compte les boules",en:"Count the ornaments",bg:"#bcdfe8",tip:["Comptez tout aujourd’hui : les marches, les fraises, les bisous. Touchez chaque chose en disant le nombre.","Count everything today: stairs, strawberries, kisses. Touch each one as you say the number. (An ornament is « une boule », so the number one is « une ».)"],build(st,v){
  const NUM=["zéro","une","deux","trois","quatre","cinq","six","sept","huit","neuf","dix"],C=["#d62f3a","#ffd23d","#2f72c9","#f290b4","#f2862e","#7f4cb0"];
  const P=[[200,120],[165,185],[238,190],[130,262],[205,255],[272,268],[100,345],[172,335],[240,345],[308,342]];
  st.innerHTML=`<div class="tools"><select id="max" aria-label="Compte jusqu’à"><option value="3">Jusqu’à 3</option><option value="5">Jusqu’à 5</option><option value="10">Jusqu’à 10</option></select></div><p class="ask"></p><div class="basket"></div>
  <svg class="tree" viewBox="0 0 400 450" aria-hidden="true"><path d="M178 380h44v56h-44z" fill="#7a4a33"/><path d="M200 40 L285 170 H245 L318 280 H270 L365 392 H35 L130 280 H82 L155 170 H115Z" fill="#2c7350" stroke="#2c7350" stroke-width="16" stroke-linejoin="round"/><path d="M118 172q40 24 82 4t82-4M86 282q56 28 114 6t114-6" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".85"/><path d="M200 2l11 24 26 3-19 18 5 26-23-13-23 13 5-26-19-18 26-3z" fill="#ffd36b"/><g id="hung"></g></svg>`;
  let wins=0,id=0;
  const round=async()=>{ if(!alive(v))return; const me=++id;const max=+$("#max",st).value,n=wins===0?Math.min(2,max):1+(Math.random()*max|0);let k=0;
    const noun=n===1?"boule":"boules";$("#hung",st).innerHTML="";const q=`Mets ${NUM[n]} ${noun} sur le sapin !`;$(".ask",st).textContent=q;say(q);
    const bk=$(".basket",st);bk.innerHTML="";
    for(let i=0;i<n;i++){const b=document.createElement("button");b.className="orn";const c=C[(i+wins)%C.length];b.style.setProperty("--c",c);b.setAttribute("aria-label","Une boule");
      b.onclick=async()=>{if(b.disabled||me!==id)return;b.disabled=true;b.style.visibility="hidden";const [x,y]=P[k++],num=k;
        $("#hung",st).insertAdjacentHTML("beforeend",`<g><circle cx="${x}" cy="${y}" r="21" fill="${c}"/><circle cx="${x-7}" cy="${y-7}" r="5" fill="#fff" opacity=".7"/><text x="${x}" y="${y+9}" text-anchor="middle" font-size="25" font-weight="700" font-family="Comic Relief" fill="${/ffd|f29/.test(c)?"#4f2e22":"#fff"}">${num}</text></g>`);
        bell(392*Math.pow(2,num/12),0,.6);$(".ask",st).textContent=cap(NUM[num])+" !";
        const last=num===n;await say(cap(NUM[num])+" !");
        if(last&&me===id&&alive(v)){$(".ask",st).textContent=`${cap(NUM[n])} ${noun} !`;sparkle($(".tree",st));tada();if(++wins===2)light("compte");await say(`${cap(NUM[n])} ${noun} ! ${pick(PRAISE)}`);await wait(900);if(me===id)round()}};
      bk.append(b)}};
  $("#max",st).onchange=()=>{wins=0;round()};round();
}},

nounours:{title:"Le nez de Nounours",en:"Teddy’s nose",bg:"#ffdcb8",tip:["Et maintenant, le meilleur : « Où est le nez de papa ? » Laissez votre enfant toucher votre visage, puis chatouillez ses pieds.","Now the best part: « Où est le nez de papa ? » (Where is Daddy’s nose?) Let your child touch your face, then tickle their feet."],build(st,v){
  st.innerHTML=`<p class="ask">Touche Nounours !</p>
  <svg class="teddy" viewBox="0 0 400 480" role="group" aria-label="Nounours">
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
  <div class="tools"><button class="btn" id="play">🔍 Cherche sur Nounours</button><button class="btn alt" id="dance">💃 Bouge avec Nounours</button></div>`;
  /* [article + word, your + word, several?] */
  const B={head:["la tête","ta tête"],ears:["les oreilles","tes oreilles",1],eyes:["les yeux","tes yeux",1],nose:["le nez","ton nez"],mouth:["la bouche","ta bouche"],shoulders:["les épaules","tes épaules",1],hands:["les mains","tes mains",1],tummy:["le ventre","ton ventre"],knees:["les genoux","tes genoux",1],toes:["les pieds","tes pieds",1]};
  const PARTS=Object.keys(B),ask=$(".ask",st);
  let target=null,touched=new Set(),run=0,wins=0;
  const q=p=>`Où ${B[p][2]?"sont":"est"} ${B[p][0]} de Nounours ?`;
  const glow=p=>{$$("[data-part]",st).forEach(g=>g.classList.remove("hot"));const g=$(`[data-part=${p}]`,st);void g.getBoundingClientRect();g.classList.add("hot");setTimeout(()=>g.classList.remove("hot"),1300)};
  const next=()=>{let p;do p=pick(PARTS);while(p===target);target=p;ask.textContent=q(p);say(q(p))};
  $$("[data-part]",st).forEach(g=>{g.setAttribute("tabindex",0);g.setAttribute("role","button");g.setAttribute("aria-label",B[g.dataset.part][0]);
    const tap=async()=>{const p=g.dataset.part,me=++run,w=B[p][0];glow(p);
      if(!target){ask.textContent=cap(w)+" !";touched.add(p);if(touched.size===6)light("nounours");return say(`${cap(w)} ! ${cap(w)} de Nounours !`)}
      if(p===target){ding();sparkle(g);if(++wins===3)light("nounours");ask.textContent="Oui !";await say(`Oui ! ${cap(w)} de Nounours ! Maintenant, touche ${B[p][1]} !`);await wait(1600);if(me===run&&alive(v))next()}
      else say(`Ça, ${B[p][2]?"ce sont":"c’est"} ${w}. ${q(target)}`)};
    g.onclick=tap;g.onkeydown=k=>{if(k.key==="Enter"||k.key===" "){k.preventDefault();tap()}}});
  $("#play",st).onclick=()=>{run++;next()};
  $("#dance",st).onclick=async()=>{const me=++run;target=null;const on=()=>me===run&&alive(v);ask.textContent="Debout !";await say("Debout ! On bouge avec Nounours !");
    for(const p of ["head","shoulders","knees","toes","eyes","ears","mouth","nose"]){if(!on())return;const t=`Touche ${B[p][1]} !`;ask.textContent=t;glow(p);await say(t);await wait(1300)}
    for(const t of ["Saute, saute, saute !","Tourne !","Tape dans tes mains !","Et maintenant, un gros câlin !"]){if(!on())return;ask.textContent=t;await say(t);await wait(1700)}
    if(on()){sparkle($(".teddy",st));light("nounours")}};
  say("Voici Nounours ! Touche Nounours !");
}},

cache:{title:"Cache-cache",en:"Hide and seek",bg:"#e3d6f2",tip:["Jouez-y en vrai avec une peluche. Comptez jusqu’à cinq les yeux fermés, puis demandez : « Il est sous le lit ? Non ! »","Play it for real with a stuffed animal. Count to five with your eyes closed, then ask « Il est sous le lit ? Non ! » (Is it under the bed? No!)"],build(st,v){
  const S=[["🎄","derrière le sapin",15,40],["🚪","derrière la porte",41,35],["🛋️","derrière le canapé",74,47],["🛏️","sous le lit",26,78],["🎁","derrière le cadeau",57,80],["📦","dans la boîte",85,81]];
  const W=CATS["Les animaux"].slice(0,7);
  st.innerHTML=`<p class="ask"></p><div class="scene">${S.map((s,i)=>`<button class="spot" data-i="${i}" style="left:${s[2]}%;top:${s[3]}%" aria-label="Regarde ${s[1]}"><span class="who"></span><span class="thing">${s[0]}</span></button>`).join("")}</div><button class="round" id="again" aria-label="Répète">🔊</button>`;
  let spot,who,busy=true,wins=0;const ask=$(".ask",st);
  const set=async t=>{ask.textContent=t;return say(t)};
  const round=async()=>{if(!alive(v))return;busy=true;let p=spot;while(p===spot)p=Math.random()*S.length|0;spot=p;who=pick(W.filter(w=>w!==who));
    $$(".spot",st).forEach(b=>{b.classList.remove("found");$(".who",b).textContent=""});
    if(wins===0){for(const n of ["Un","Deux","Trois","Quatre","Cinq"]){if(!alive(v))return;await set(n+" !")} if(!alive(v))return;await set("J’arrive !")}
    if(!alive(v))return;busy=false;set(where(who))};
  $$(".spot",st).forEach(b=>b.onclick=async()=>{if(busy)return;const i=+b.dataset.i;
    if(i===spot){busy=true;$(".who",b).textContent=who[0];b.classList.add("found");ding();sparkle(b);if(++wins===3)light("cache");ask.textContent="Coucou !";await say(`Coucou ! ${cap(who[1])} est ${S[i][1]} !`);await wait(1100);round()}
    else{nudge(b,"empty");boop();ask.textContent=`Pas ${S[i][1]} !`;say(`Non ! Pas ${S[i][1]}. ${where(who)}`)}});
  $("#again",st).onclick=()=>{if(!busy)set(where(who))};round();
}},

buche:{title:"La bûche de Noël",en:"Decorate the Yule log cake",bg:"#f6e0c4",tip:["La bûche est le dessert de Noël en France : un gâteau roulé en forme de bûche de bois. Vous pouvez en faire une ensemble avec un biscuit roulé, du chocolat et des fraises.","The bûche is THE French Christmas dessert: a rolled cake shaped like a log for the fire. You can make one together with a Swiss roll, chocolate and strawberries, saying each word as you decorate."],build(st,v){
  const T=[["🍓","la fraise",30,37],["⭐","l’étoile",49,30],["🍄","le champignon",64,36],["🎄","le petit sapin",82,40],["⛄","le bonhomme de neige",16,34],["🍬","le bonbon",41,56]];
  st.innerHTML=`<p class="ask"></p><div class="cake"><svg><use href="#s-buche"/></svg></div><div class="basket tray"></div><div class="tools"><button class="round" id="again" aria-label="Répète">🔊</button><button class="btn" id="new" hidden>Encore une bûche !</button></div>`;
  const ask=$(".ask",st),cake=$(".cake",st),tray=$(".tray",st);let order,k,busy;
  const q=()=>`Mets ${order[k][1]} sur la bûche !`;
  const next=()=>{ask.textContent=q();return say(q())};
  const start=()=>{$$(".top",cake).forEach(x=>x.remove());$("#new",st).hidden=true;$("#again",st).hidden=false;order=shuffle(T);k=0;busy=false;tray.innerHTML="";
    shuffle(T).forEach(t=>{const b=document.createElement("button");b.className="chip-pic";b.textContent=t[0];b.setAttribute("aria-label",t[1]);
      b.onclick=async()=>{if(busy)return;if(t!==order[k]){nudge(b,"no");boop();return say(`Ça, c’est ${t[1]}. ${q()}`)}
        busy=true;b.style.visibility="hidden";b.disabled=true;ding();cake.insertAdjacentHTML("beforeend",`<span class="top" style="left:${t[2]}%;top:${t[3]}%">${t[0]}</span>`);k++;
        if(k<order.length){await say(`${pick(PRAISE)} ${cap(t[1])} !`);if(!alive(v))return;busy=false;next()}
        else{ask.textContent="Oh, la belle bûche ! Miam !";sparkle(cake,["🍓","⭐","✨","🍫"]);light("buche");$("#new",st).hidden=false;$("#again",st).hidden=true;say(`Oh, la belle bûche ! Bravo, ${dear()} ! Bon appétit !`)}};
      tray.append(b)});
    next()};
  $("#again",st).onclick=()=>{if(!busy)next()};$("#new",st).onclick=start;start();
}},

galette:{title:"La galette des rois",en:"Kings’ cake: find the charm",bg:"#fbe3a8",tip:["En janvier, on mange la galette. Une petite fève est cachée dedans : celui qui la trouve porte la couronne ! Le plus jeune se met sous la table et dit pour qui est chaque part.","In January, French families share a kings’ cake with a tiny charm (« la fève ») hidden inside. Whoever finds it wears the crown! The youngest child sits under the table and calls out who gets each slice, so nobody can cheat. (The charm is hard, so watch little ones when you eat a real one.)"],build(st,v){
  st.innerHTML=`<p class="ask"></p><svg class="galette-big" viewBox="0 0 400 400" role="group" aria-label="La galette des rois"><circle cx="200" cy="206" r="190" fill="#fff"/><circle cx="200" cy="206" r="176" fill="#e6eef0"/><g id="slices"></g></svg><p class="guest" aria-hidden="true"></p><div class="tools"><button class="round" id="again" aria-label="Répète">🔊</button><button class="btn" id="new" hidden>Encore une galette !</button></div>`;
  const ask=$(".ask",st),guest=$(".guest",st),G=$("#slices",st);let who,k,bean,busy,line;
  const pt=(a,r)=>[200+r*Math.cos(a),200+r*Math.sin(a)].map(x=>x.toFixed(1)).join(" ");
  const next=()=>{const w=who[k];guest.textContent=w[0];line=w[2]?`Une part pour toi, ${dear()} !`:`C’est pour qui ? C’est pour ${w[1]} !`;ask.textContent=line;return say(line)};
  const start=()=>{$("#new",st).hidden=true;$("#again",st).hidden=false;busy=false;k=0;bean=1+Math.random()*5|0;
    who=shuffle([["👩","maman"],["👨","papa"],["👵","mamie"],["👴","papi"],["🎅","le Père Noël"],["🧒","toi",1]]);
    G.innerHTML=[0,1,2,3,4,5].map(i=>{const a=i*Math.PI/3-Math.PI/2,b=a+Math.PI/3,m=(a+b)/2;return `<g class="slice" tabindex="0" role="button" aria-label="Une part" style="--dx:${(Math.cos(m)*14).toFixed(1)}px;--dy:${(Math.sin(m)*14).toFixed(1)}px"><path d="M200 200L${pt(a,166)}A166 166 0 0 1 ${pt(b,166)}Z" fill="#e2a24a" stroke="#fff6d6" stroke-width="5"/><path d="M200 200L${pt(a+.04,146)}A146 146 0 0 1 ${pt(b-.04,146)}Z" fill="#efbd66"/><path d="M${pt(m-.28,120)}L${pt(m,60)}L${pt(m+.28,120)}M${pt(m-.16,140)}L${pt(m,104)}L${pt(m+.16,140)}" stroke="#c5832f" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`}).join("");
    $$(".slice",G).forEach(s=>{const tap=async()=>{if(busy||s.classList.contains("gone"))return;busy=true;s.classList.add("gone");const w=who[k];
        if(k===bean){ding();guest.textContent=w[0]+"👑";const royal=w[2]?"Tu as la fève ! Tu portes la couronne !":`${cap(w[1])} a la fève ! Vive ${["maman","mamie"].includes(w[1])?"la reine":"le roi"} !`;
          ask.textContent=royal;sparkle(guest,["👑","⭐","✨"]);tada();light("galette");$("#new",st).hidden=false;$("#again",st).hidden=true;return say(`Oh ! La fève ! ${royal}`)}
        boop();const no="Miam ! Pas de fève !";ask.textContent=no;await say(no);if(!alive(v))return;await wait(300);k++;busy=false;next()};
      s.onclick=tap;s.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();tap()}}});
    next()};
  $("#again",st).onclick=()=>say(line);$("#new",st).onclick=start;start();
}},

soir:{title:"Le soir de Noël",en:"Christmas Eve",bg:"#c9d6ea",tip:["En France, beaucoup d’enfants mettent leurs chaussures sous le sapin ou près de la cheminée. Le 24 décembre, la famille fait un grand dîner : le réveillon.","In France, many children put their shoes under the tree or by the fireplace, not a stocking. On December 24, families share a long festive dinner called « le réveillon ». Act out the four steps with real shoes and a real carrot!"],build(st,v){
  const T=[["👞","tes chaussures","Mets tes chaussures sous le sapin !",34,84,"Ça, ce sont tes chaussures."],["🍪","un biscuit","Mets un biscuit pour le Père Noël !",56,82,"Ça, c’est le biscuit."],["🥛","un verre de lait","Mets un verre de lait pour le Père Noël !",68,81,"Ça, c’est le lait."],["🥕","une carotte","Mets une carotte pour les rennes !",80,84,"Ça, c’est la carotte."]];
  st.innerHTML=`<p class="ask"></p><div class="eve"><svg viewBox="0 0 600 420" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="600" height="420" fill="#e9b98c"/><rect y="310" width="600" height="110" fill="#a9683f"/><ellipse cx="300" cy="366" rx="250" ry="38" fill="#c9303a"/><ellipse cx="300" cy="364" rx="222" ry="29" fill="#e9767b"/>
    <rect x="262" y="60" width="110" height="110" rx="8" fill="#17324d" stroke="#fff" stroke-width="10"/><path d="M317 60v110M262 115h110" stroke="#fff" stroke-width="6"/><circle cx="345" cy="88" r="12" fill="#ffd36b"/>
    <rect x="410" y="150" width="160" height="164" fill="#a5483c"/><rect x="396" y="136" width="188" height="24" rx="5" fill="#fff"/><path d="M438 314v-74q52-54 104 0v74z" fill="#3a201a"/><rect x="430" y="0" width="120" height="136" fill="#b85a4a"/><g class="fire"><path d="M464 312q-8-40 20-62q2 20 14 26q4-14 0-26q36 30 18 62z" fill="#f2862e"/><path d="M478 312q0-24 14-34q14 16 10 34z" fill="#ffd36b"/></g>
    <path d="M124 330h28v26h-28z" fill="#7a4a33"/><path d="M138 90L196 176H168L218 250H186L240 334H36L90 250H58L108 176H80Z" fill="#2c7350" stroke="#2c7350" stroke-width="10" stroke-linejoin="round"/><path d="M138 52l10 22 24 3-18 16 5 24-21-12-21 12 5-24-18-16 24-3z" fill="#ffd36b"/><g class="tw"><circle cx="120" cy="180" r="9" fill="#ffd23d"/><circle cx="158" cy="200" r="9" fill="#ff5a5f"/><circle cx="104" cy="240" r="9" fill="#57b8ff"/><circle cx="170" cy="262" r="9" fill="#ffd23d"/><circle cx="86" cy="308" r="9" fill="#ff8fc0"/><circle cx="140" cy="300" r="9" fill="#ff5a5f"/><circle cx="194" cy="312" r="9" fill="#57b8ff"/></g></svg>
    <span class="nightfall"></span><svg class="eve-santa"><use href="#santa"/></svg></div><div class="basket tray"></div><div class="tools"><button class="round" id="again" aria-label="Répète">🔊</button><button class="btn" id="sleep" hidden>🌙 Au lit ! Bonne nuit !</button><button class="btn" id="new" hidden>Encore !</button></div>`;
  const ask=$(".ask",st),room=$(".eve",st),tray=$(".tray",st),sl=$("#sleep",st),nw=$("#new",st),ag=$("#again",st);let k,busy;
  const put=(t,x,y,c="")=>{const s=document.createElement(c==="gift"?"button":"span");s.className="put "+c;s.textContent=t;s.style.left=x+"%";s.style.top=y+"%";room.append(s);return s};
  const talk=t=>{ask.textContent=t;return say(t)};
  const start=()=>{$$(".put",room).forEach(x=>x.remove());room.className="eve";nw.hidden=sl.hidden=true;ag.hidden=false;k=0;busy=false;tray.innerHTML="";
    shuffle(T).forEach(t=>{const b=document.createElement("button");b.className="chip-pic";b.textContent=t[0];b.setAttribute("aria-label",t[1]);
      b.onclick=async()=>{if(busy)return;if(t!==T[k]){nudge(b,"no");boop();return say(`${t[5]} ${T[k][2]}`)}
        busy=true;b.style.visibility="hidden";b.disabled=true;ding();put(t[0],t[3],t[4],k?"food":"shoes");k++;await say(pick(PRAISE));if(!alive(v))return;
        if(k<T.length){busy=false;talk(T[k][2])}else{tray.innerHTML="";ag.hidden=true;sl.hidden=false;talk("Il est tard. Au lit ! Bonne nuit !")}};
      tray.append(b)});
    talk(T[0][2])};
  sl.onclick=async()=>{sl.hidden=true;room.classList.add("night");await talk("Chut ! Le Père Noël arrive…");if(!alive(v))return;
    [0,.16,.32,.48].forEach(d=>bell(1568,d,.3,.05));room.classList.add("visit");ask.textContent="Ho ho ho ! Merci pour le biscuit !";await say("Ho ho ho ! Merci pour le biscuit ! Miam !",{santa:true});if(!alive(v))return;
    $$(".food",room).forEach(x=>x.remove());room.classList.remove("visit");await wait(900);if(!alive(v))return;
    room.classList.remove("night");tada();let left=3;const toys=shuffle(CATS["Les jouets"].filter(c=>c[3]==="s"));
    [[22,88],[46,88],[62,84]].forEach(([x,y],i)=>{const g=put("🎁",x,y,"gift");g.setAttribute("aria-label","Ouvre le cadeau");
      g.onclick=async()=>{if(g.classList.contains("opened"))return;g.classList.add("opened");const c=toys[i];g.textContent=c[0];g.setAttribute("aria-label",c[1]);ding();sparkle(g);const t=cap(sentence(c).replace("C’est ","").replace("."," !"));left--;
        if(left)talk(t);else{light("soir");nw.hidden=false;ask.textContent="Merci, Père Noël !";say(`${t} Merci, Père Noël !`)}}});
    talk(`C’est le matin ! Joyeux Noël, ${dear()} ! Ouvre les cadeaux !`)};
  ag.onclick=()=>{if(!busy)talk(T[k][2])};nw.onclick=start;start();
}},

train:{title:"Le petit train",en:"The little train",bg:"#c7e2c4",tip:["Dites-le ensemble, lentement puis de plus en plus vite : « Je peux le faire ! » Utile aussi pour les chaussures et les fermetures éclair.","Say it together, slowly, then faster and faster: « Je peux le faire ! » (I can do it!) Use it for shoes and zippers too."],build(st,v){
  st.innerHTML=`<p class="ask">Les jouets sont dans le train. La montagne est très haute !</p>
  <svg class="hill" viewBox="0 0 940 470" role="img" aria-label="Un petit train au pied d’une montagne"><rect width="940" height="470" fill="#a9d8e6"/><circle cx="830" cy="80" r="42" fill="#ffe08f"/><g fill="#fff"><ellipse cx="180" cy="90" rx="70" ry="24"/><ellipse cx="225" cy="74" rx="44" ry="26"/><ellipse cx="520" cy="60" rx="60" ry="20"/></g>
   <path id="path" d="M70 392 C260 392 420 350 560 262 C660 198 730 172 800 172" fill="none"/>
   <path d="M0 405 C250 405 420 362 566 274 C670 208 740 184 940 184 V470 H0Z" fill="#f7fbff"/><path d="M0 405 C250 405 420 362 566 274 C670 208 740 184 940 184" fill="none" stroke="#7a4a33" stroke-width="9"/><path d="M0 405 C250 405 420 362 566 274 C670 208 740 184 940 184" fill="none" stroke="#7a4a33" stroke-width="22" stroke-dasharray="6 20"/>
   <g font-size="62"><text x="250" y="464">🌲</text><text x="640" y="440">🌲</text><text x="730" y="396">🌲</text><text x="868" y="174">🏠</text></g>
   <g id="engine"><g transform="translate(0 -14)">
     <g transform="translate(-96 0)"><rect x="-34" y="-38" width="68" height="38" rx="6" fill="#2f72c9"/><text x="-31" y="-34" font-size="32">🧸</text><text x="2" y="-34" font-size="30">🎁</text><circle cx="-18" cy="2" r="12" fill="#4f2e22"/><circle cx="18" cy="2" r="12" fill="#4f2e22"/></g>
     <path d="M-62 -10h30" stroke="#4f2e22" stroke-width="6"/><rect x="-36" y="-72" width="36" height="72" rx="5" fill="#c9303a"/><rect x="-28" y="-62" width="20" height="22" rx="3" fill="#fff6d6"/><rect x="-42" y="-80" width="48" height="11" rx="5" fill="#4f2e22"/><rect x="-4" y="-44" width="52" height="44" rx="14" fill="#c9303a"/><path d="M22 -44v-24h-6v-9h24v9h-6v24z" fill="#4f2e22"/><circle cx="50" cy="-24" r="8" fill="#ffd36b"/><circle cx="-18" cy="0" r="15" fill="#4f2e22"/><circle cx="20" cy="2" r="12" fill="#4f2e22"/><circle cx="42" cy="2" r="10" fill="#4f2e22"/><g fill="#ffd36b"><circle cx="-18" cy="0" r="5"/><circle cx="20" cy="2" r="4"/></g><path d="M-30 -20q12 10 22 0" stroke="#fff" stroke-width="3" fill="none"/></g></g></svg>
   <div class="tools"><button class="btn" id="push" style="font-size:1.6rem;padding:18px 34px">🚂 Pousse !</button></div>`;
  const path=$("#path",st),len=path.getTotalLength(),eng=$("#engine",st),btn=$("#push",st),ask=$(".ask",st),N=6;let k=0,over=false;
  const place=()=>{const a=len*(.12+.88*k/N),p=path.getPointAtLength(a),q=path.getPointAtLength(Math.max(0,a-20)),r=path.getPointAtLength(Math.min(len,a+1)),d=Math.atan2(r.y-q.y,r.x-q.x)*180/Math.PI;eng.style.transform=`translate(${p.x}px,${p.y+12}px) rotate(${d}deg)`};
  place();setTimeout(()=>eng.classList.add("ready"),60);
  const push=async()=>{if(over){over=false;k=0;place();btn.textContent="🚂 Pousse !";ask.textContent="On recommence !";return say("On recommence !")}
    k++;place();bell(150+k*18,0,.25,.12,"triangle");
    if(k<N){const t=k%2?"Je peux le faire !":"Allez, petit train ! Je peux le faire !";ask.textContent=t;say(t,{rate:.75+k*.07})}
    else{over=true;choo();ask.textContent="On a réussi ! Tchou tchou !";btn.textContent="Encore !";sparkle(eng,["⭐","🎁","🧸"]);light("train");await wait(900);if(alive(v))say(`On a réussi ! Tchou tchou ! Les jouets sont là ! Merci, ${dear()} !`)}};
  btn.onclick=push;eng.onclick=push;eng.style.cursor="pointer";
  say("Les jouets sont dans le train. La montagne est très haute ! Pousse le train !");
}},

tour:{title:"Noël en France",en:"Christmas around France",bg:"#d9e4f5",tip:["On appelle la France « l’Hexagone », parce qu’elle a six côtés. Choisissez un endroit par jour et cherchez-le ensemble sur une vraie carte.","The French call their country « l’Hexagone » because it has six sides. This map is only a drawing: choose one place a day and look for it together on a real map."],build(st,v){
  st.innerHTML=`<p class="ask">Où va le Père Noël ?</p><div class="map"><svg viewBox="0 0 600 560" aria-hidden="true"><path d="M310 16L560 132L528 452L304 540L92 446L36 170Z" fill="#fff" stroke="#2f72c9" stroke-width="10" stroke-linejoin="round"/><path d="M36 170L310 16" stroke="#2f72c9" stroke-width="10"/><path d="M560 132L528 452L304 540" stroke="#c9303a" stroke-width="10" fill="none" stroke-linejoin="round" stroke-linecap="round"/><g fill="#eaf3fb"><path d="M430 330l34-56 34 56z"/><path d="M468 344l28-46 28 46z"/></g><rect x="6" y="452" width="150" height="102" rx="18" fill="#9fd8cb" stroke="#fff" stroke-width="6"/></svg>${PLACES.map((p,i)=>`<button class="pin" data-i="${i}" style="left:${p.x}%;top:${p.y}%"><span>${drawing(p.pic)}</span><b>${p.name}</b></button>`).join("")}</div><div class="place" hidden></div>`;
  const box=$(".place",st),seen=new Set();let run=0;
  $$(".pin",st).forEach(b=>b.onclick=async()=>{const p=PLACES[b.dataset.i],me=++run;$$(".pin",st).forEach(x=>x.classList.toggle("now",x===b));b.classList.add("seen");seen.add(p.name);ding();
    $(".ask",st).textContent=p.name+" !";box.hidden=false;box.innerHTML=`<div class="show-pics" style="--c:${p.c}">${p.pics.map(x=>`<span>${drawing(x)}</span>`).join("")}</div><ul class="phrases">${p.lines.map(([f,e])=>`<li><button>🔊 ${f}${enSpan(e)}</button></li>`).join("")}</ul><p class="fact"><strong>Pour les parents :</strong> ${p.fact[0]}${enSpan(p.fact[1])}</p>`;
    const bs=$$(".phrases button",box);bs.forEach((x,i)=>x.onclick=()=>{run++;say(p.lines[i][0])});
    box.scrollIntoView({block:"nearest",behavior:"smooth"});
    for(let i=0;i<bs.length;i++){if(me!==run||!alive(v))return;bs[i].classList.add("now");await say(p.lines[i][0]);bs[i].classList.remove("now");await wait(300)}
    if(me===run&&alive(v)&&seen.size>=4)light("tour")});
  say("Voici la France ! Où va le Père Noël ?");
}},

chansons:{title:"Chante avec moi",en:"Sing with me",bg:"#f7d6e2",tip:["La boîte à musique joue et c’est vous qui chantez. Ajoutez un geste à chaque ligne, et gardez la même chanson toute la semaine. Touchez une ligne pour entendre les mots.","The music box plays and you sing: your voice matters most. Tap a line to hear the words first. Add a gesture to every line and sing the same song all week."],build(st,v){
  st.innerHTML=`<div class="chips" style="justify-content:center">${SONGS.map((s,i)=>`<button data-i="${i}">${s.pic} ${s.t}</button>`).join("")}</div><div class="tools"><button class="btn" id="go">🎶 Musique !</button><button class="btn alt" id="stop">Stop</button></div><p class="lyrics"></p><p class="s" id="move"></p>`;
  let cur=0,run=0;const stop=()=>{run++;stopMusic();hush();$$(".lyrics>span",st).forEach(x=>x.classList.remove("now"))};
  const show=()=>{const s=SONGS[cur];$$(".chips button",st).forEach((b,i)=>b.setAttribute("aria-pressed",i===cur));$(".lyrics",st).innerHTML=s.lines.map(l=>`<span role="button" tabindex="0">${l[0]}${enSpan(l[2])}</span>`).join("");$("#move",st).innerHTML=s.move[0]+enSpan(s.move[1]);
    $$(".lyrics>span",st).forEach((x,i)=>{x.onclick=()=>{stop();x.classList.add("now");say(s.lines[i][0]).then(()=>x.classList.remove("now"))};x.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();x.onclick()}}})};
  $$(".chips button",st).forEach(b=>b.onclick=()=>{stop();cur=+b.dataset.i;show()});$("#stop",st).onclick=stop;
  $("#go",st).onclick=async()=>{stop();audio();const me=run,s=SONGS[cur],beat=s.beat*(slow?1.35:1),sp=$$(".lyrics>span",st);
    for(let i=0;i<s.lines.length;i++){if(me!==run||!alive(v))return;sp.forEach((x,j)=>x.classList.toggle("now",i===j));let t=.05;
      s.lines[i][1].split(" ").forEach(n=>{const [,k,d]=n.match(/^([A-G]b?\d)([\d.]+)$/);bell(freq(k),t,Math.max(.5,d*beat*1.5),.17);t+=d*beat});await wait((t-.05)*1000)}
    if(me===run&&alive(v)){sp.forEach(x=>x.classList.remove("now"));sparkle($(".lyrics",st),["🎵","⭐","🎶"]);light("chansons")}};
  show();
}},

avent:{title:"Calendrier de l’Avent",en:"Advent calendar",bg:"#dcebf3",tip:["Ouvrez une porte chaque jour au même moment, par exemple après le petit-déjeuner. Faites le geste ensemble, puis réutilisez le mot dans la journée.","Open one door every day at the same moment, for example after breakfast. Do the action together, then use the word again during the day. In December the doors open day by day; the rest of the year they are all open."],build(st,v){
  const D=ADVENT, opened=new Set(store.get("avent",[])), today=adventDay();
  st.innerHTML=`<p class="ask"></p><div class="surprise" hidden></div><div class="advent">${ADVENT_ORDER.map(n=>`<button class="adv" data-n="${n}" style="--c:${["#c9303a","#2f7a50","#2f72c9","#d98a1c"][n%4]}"><span class="in">${drawing(D[n-1][0])}</span><span class="flap">${n}</span></button>`).join("")}</div>`;
  const ask=$(".ask",st),box=$(".surprise",st);
  const can=n=>today===null||n<=today;
  const refresh=()=>$$(".adv",st).forEach(b=>{const n=+b.dataset.n;b.classList.toggle("open",opened.has(n));b.classList.toggle("locked",!can(n));b.classList.toggle("today",n===today);
    b.setAttribute("aria-label",opened.has(n)?`Jour ${n} : ${D[n-1][1]}`:can(n)?`Ouvre la porte ${n}`:`Porte ${n}, pas encore`)});
  const show=async n=>{const [pic,w,en,line,act,actEn]=D[n-1],l=line.replace("{name}",dear());box.hidden=false;
    box.innerHTML=`<span class="big">${drawing(pic)}</span><div><span class="day">Jour ${n}</span><span class="w"></span><span class="s"></span><span class="act"></span><span class="en"></span></div>`;
    $(".w",box).textContent=w;$(".s",box).textContent=l;$(".act",box).textContent="👉 "+act;$(".en",box).textContent=`${en} · ${actEn}`;
    box.scrollIntoView({block:"nearest",behavior:"smooth"});
    await say(`${l} ${act}`)};
  $$(".adv",st).forEach(b=>b.onclick=()=>{const n=+b.dataset.n;
    if(!can(n)){nudge(b,"no");boop();const k=n-today,t=`Pas encore ! La porte ${n} s’ouvre dans ${k} ${k===1?"dodo":"dodos"}.`;ask.textContent=t;return say(t.replace("dans 1 ","dans un "))}
    const fresh=!opened.has(n);opened.add(n);store.set("avent",[...opened]);refresh();ask.textContent=fresh?"Oh ! Une surprise !":`Porte ${n}`;
    if(fresh){ding();sparkle(b)}show(n)});
  refresh();
  const q=today===null||new Date().getDate()>24?"Ouvre une porte !":(opened.has(today)?`Tu as ouvert la porte ${today}. À demain !`:`Trouve la porte ${today} !`);
  ask.textContent=q;say(q);
}},
tele:{title:"Histoires et télé",en:"Stories and TV",bg:"#d5e6e1",tip:["Choisissez une seule vidéo et regardez-la ensemble. Si elle parle anglais : roue ⚙️, « Piste audio », puis « Français (original) ».","Choose one and watch it together. If the video speaks English, tap the ⚙️ wheel in the video, then Audio track, then French (original)."],build(st){
  st.innerHTML=`<div class="chips" style="justify-content:center">${Object.keys(SHOWS).map(k=>`<button>${k}</button>`).join("")}</div><div class="tvgrid"></div>`;
  const tabs=$$(".chips button",st),show=k=>{tabs.forEach(b=>b.setAttribute("aria-pressed",b.textContent===k));const g=$(".tvgrid",st);g.innerHTML="";
    SHOWS[k].forEach(s=>{const a=document.createElement("a");a.className="show";a.href=`https://www.youtube.com/watch?v=${s.id}`;a.target="_blank";a.rel="noopener";a.style.setProperty("--c",s.c);a.innerHTML=`<span class="art">${drawing(s.pic)}</span><b>${s.t}</b><small>${s.s}</small>`;
      if(location.protocol!=="file:")a.onclick=e=>{e.preventDefault();openTv(s)};g.append(a)})};
  tabs.forEach(b=>b.onclick=()=>show(b.textContent));show(tabs[0].textContent);
}}
};

/* ---------- Christmas around France ---------- */
const PLACES=[
 {name:"Paris",x:49,y:30,pic:"🗼",c:"#f7c3cd",pics:["🗼","🧸","✨"],lines:[["Voici Paris et la tour Eiffel !","Here is Paris and the Eiffel Tower!"],["Regarde la belle vitrine !","Look at the beautiful shop window!"],["Les nounours dansent !","The teddy bears are dancing!"]],fact:["Les grands magasins de Paris décorent leurs vitrines avec des jouets animés.","The big Paris department stores fill their windows with moving toys, and children press their noses to the glass."]},
 {name:"Strasbourg",x:81,y:30,pic:"🎄",c:"#cfe6b0",pics:["🎄","⭐","🍪"],lines:[["Voici le marché de Noël !","Here is the Christmas market!"],["Le sapin est très grand !","The Christmas tree is very big!"],["Un petit gâteau, s’il vous plaît !","A cookie, please!"]],fact:["En Alsace, on fait des petits gâteaux, les bredele, et on fête la Saint-Nicolas le 6 décembre.","In Alsace, families bake little cookies called bredele and celebrate Saint Nicholas on December 6. The Strasbourg market is one of the most famous in Europe."]},
 {name:"Libourne",x:26,y:62,pic:"✉️",c:"#ffe08f",pics:["✉️","🎅","🧝"],lines:[["Voici le secrétariat du Père Noël !","Here is Santa’s office!"],["Les lutins lisent les lettres.","The elves read the letters."],["Cher Père Noël, merci !","Dear Santa, thank you!"]],fact:["Depuis 1962, La Poste répond aux lettres des enfants. Le secrétariat est à Libourne.","Since 1962, the French post office has answered children’s letters to Santa. The office is in Libourne, near Bordeaux."]},
 {name:"Lyon",x:67,y:52,pic:"🕯️",c:"#b9d0ea",pics:["🕯️","🕯️","🍬"],lines:[["C’est la fête des Lumières !","It is the Festival of Lights!"],["Il y a des bougies aux fenêtres.","There are candles in the windows."],["Une papillote ? Oui, merci !","A wrapped chocolate? Yes, thank you!"]],fact:["Le 8 décembre, les habitants posent des bougies à leurs fenêtres. Les papillotes viennent aussi de Lyon.","On December 8, people in Lyon put candles in their windows. The city is also the home of papillotes, chocolates in shiny paper with a little message inside."]},
 {name:"Provence",x:71,y:78,pic:"@creche",c:"#f2b5a7",pics:["@creche","🐑","🍊"],lines:[["Voici la crèche !","Here is the nativity scene!"],["Bonjour, petit mouton !","Hello, little sheep!"],["Il y a treize desserts !","There are thirteen desserts!"]],fact:["En Provence, on décore la crèche avec des santons et on mange treize desserts.","In Provence, families decorate the nativity scene with little clay people called santons, and serve thirteen desserts: fruit, nuts, nougat and more."]},
 {name:"Guadeloupe",x:13.5,y:88,pic:"🌴",c:"#9fd8cb",pics:["🌴","☀️","🥁"],lines:[["En Guadeloupe, il fait chaud !","In Guadeloupe, it is hot!"],["Le Père Noël est à la plage !","Santa is at the beach!"],["On chante et on danse !","We sing and we dance!"]],fact:["La Guadeloupe est une île française aux Antilles, très loin de Paris. On y chante ensemble aux Chanté Nwèl.","Guadeloupe is a French island in the Caribbean, very far from Paris (that is why it has its own little box). Neighbors gather to sing at parties called Chanté Nwèl."]}
];

/* Traditional songs, all long out of copyright. Line = [French, notes, English]. Note = name + octave + beats. */
const freq=k=>{const n={C:0,D:2,E:4,F:5,G:7,A:9,B:11}[k[0]]-(k[1]==="b"?1:0)+12*(+k.slice(-1)+1);return 440*Math.pow(2,(n-69)/12)};
const SONGS=[
 {t:"Mon beau sapin",pic:"🎄",beat:.62,move:["Lève les bras comme un grand sapin !","Put your arms up like a big tree!"],lines:[["Mon beau sapin,","C4.5 F4.75 F4.25 F41.5","My beautiful tree,"],["roi des forêts,","G4.5 A4.75 A4.25 A41.5","king of the forests,"],["que j’aime ta verdure !","A4.5 G4.5 A4.5 Bb41 E41 G41 F41.5","how I love your green!"],["Quand par l’hiver,","C5.5 C5.5 A4.5 D51.5","When, in winter,"],["bois et guérets","C5.5 C5.5 Bb4.5 Bb41.5","woods and fields"],["sont dépouillés de leurs attraits,","Bb4.5 Bb4.5 G4.5 C51.5 Bb4.5 Bb4.5 A4.5 A41.5","have lost their beauty,"],["mon beau sapin,","C4.5 F4.75 F4.25 F41.5","my beautiful tree,"],["roi des forêts,","G4.5 A4.75 A4.25 A41.5","king of the forests,"],["tu gardes ta parure.","A4.5 G4.5 A4.5 Bb41 E41 G41 F42","you keep your finery."]]},
 {t:"Frère Jacques",pic:"🔔",beat:.46,move:["Fais semblant de dormir, puis sonne la cloche !","Pretend to sleep, then ring the bell!"],lines:[["Frère Jacques,","C41 D41 E41 C41","Brother Jacques,"],["frère Jacques,","C41 D41 E41 C41","brother Jacques,"],["dormez-vous ?","E41 F41 G42","are you sleeping?"],["Dormez-vous ?","E41 F41 G42","Are you sleeping?"],["Sonnez les matines !","G4.5 A4.5 G4.5 F4.5 E41 C41","Ring the morning bells!"],["Sonnez les matines !","G4.5 A4.5 G4.5 F4.5 E41 C41","Ring the morning bells!"],["Ding, dang, dong !","C41 G31 C42","Ding, dang, dong!"],["Ding, dang, dong !","C41 G31 C42","Ding, dang, dong!"]]},
 {t:"Au clair de la lune",pic:"🌙",beat:.5,move:["Montre la lune avec ton doigt.","Point to the moon."],lines:[["Au clair de la lune,","C41 C41 C41 D41 E42 D42","By the light of the moon,"],["mon ami Pierrot,","C41 E41 D41 D41 C44","my friend Pierrot,"],["prête-moi ta plume","C41 C41 C41 D41 E42 D42","lend me your pen"],["pour écrire un mot.","C41 E41 D41 D41 C44","to write a word."]]},
 {t:"Sur le pont d’Avignon",pic:"💃",beat:.36,move:["Donnez-vous la main et tournez en rond !","Hold hands and dance in a circle!"],lines:[["Sur le pont d’Avignon,","F41 F41 F42 G41 G41 G42","On the bridge of Avignon,"],["on y danse, on y danse,","A41 Bb41 C51 F41 E41 F41 G41 C41","we dance there, we dance there,"],["sur le pont d’Avignon,","F41 F41 F42 G41 G41 G42","on the bridge of Avignon,"],["on y danse tous en rond.","A41 Bb41 C51 F41 G41 E41 F42","we all dance in a circle."]]},
 {t:"Ah ! vous dirai-je, maman",pic:"⭐",beat:.5,move:["C’est l’air de « Twinkle, Twinkle » ! Fais briller tes mains.","It is the “Twinkle, Twinkle” tune! Make your hands twinkle."],lines:[["Ah ! vous dirai-je, maman,","C41 C41 G41 G41 A41 A41 G42","Oh, shall I tell you, Mommy,"],["ce qui cause mon tourment ?","F41 F41 E41 E41 D41 D41 C42","what is bothering me?"],["Papa veut que je raisonne","G41 G41 F41 F41 E41 E41 D41 D41","Daddy wants me to think"],["comme une grande personne.","G41 G41 F41 F41 E41 E41 D41 D41","like a grown-up."],["Moi, je dis que les bonbons","C41 C41 G41 G41 A41 A41 G42","But I say that candy"],["valent mieux que la raison !","F41 F41 E41 E41 D41 D41 C42","is better than thinking!"]]}
];

/* ---------- Advent calendar: [picture, word, English, Santa says, action, English action] ---------- */
const ADVENT=[
 ["🎄","le sapin","Christmas tree","C’est un sapin de Noël.","Grandis comme un sapin !","Stretch up tall like a tree!"],
 ["⭐","l’étoile","star","Regarde ! Une étoile.","Ouvre et ferme les mains comme une étoile.","Open and close your hands like a little star."],
 ["⛄","le bonhomme de neige","snowman","Bonjour, bonhomme de neige !","Fonds comme la neige !","Melt like a snowman!"],
 ["🦌","le renne","reindeer","C’est un renne.","Galope comme un renne !","Gallop like a reindeer!"],
 ["🔔","la cloche","bell","Ding, dong ! C’est une cloche.","Secoue-toi comme une cloche !","Shake like a bell!"],
 ["🍊","la clémentine","clementine","C’est la Saint-Nicolas ! Voici une clémentine.","Sens ! Mmm !","Smell it! Mmm! (December 6 is Saint Nicholas Day.)"],
 ["👞","la chaussure","shoe","Une chaussure pour le Père Noël !","Remue tes pieds !","Wiggle your feet!"],
 ["🕯️","la bougie","candle","C’est une bougie.","Souffle ! Fff !","Blow it out! (December 8 is the Festival of Lights in Lyon.)"],
 ["🎁","le cadeau","gift","Un cadeau ! Qu’est-ce que c’est ?","Secoue-le ! Tu entends ?","Shake it! Can you hear it?"],
 ["🧣","l’écharpe","scarf","Brrr ! Il fait froid. Mets ton écharpe.","Frissonne ! Brrr !","Shiver! Brrr!"],
 ["❄️","le flocon","snowflake","Regarde ! Un flocon de neige.","Tourne comme un flocon !","Spin around like a snowflake!"],
 ["☕","le chocolat chaud","hot chocolate","Un chocolat chaud ! C’est chaud.","Souffle dessus ! Fff !","Blow on it!"],
 ["🛷","la luge","sled","Youpi ! C’est une luge.","Glisse ! Youpi !","Slide down the hill!"],
 ["🧤","les gants","gloves","Ce sont des gants.","Tape dans tes mains ! Un, deux, trois !","Clap your hands! One, two, three!"],
 ["🎅","le Père Noël","Santa","C’est le Père Noël !","Dis avec moi : Ho, ho, ho !","Say it with me: Ho, ho, ho!"],
 ["🧝","le lutin","elf","C’est un petit lutin.","Marche sur la pointe des pieds. Chut !","Tiptoe like an elf. Shhh!"],
 ["🍬","la papillote","wrapped chocolate","Une papillote ! C’est du chocolat.","Frotte ton ventre. Miam !","Rub your tummy. Yum!"],
 ["🥕","la carotte","carrot","Une carotte pour les rennes.","Croque, croque, croque !","Crunch, crunch, crunch!"],
 ["🎶","la chanson","song","On chante une chanson de Noël !","Chante avec moi : Mon beau sapin !","Sing with me: Mon beau sapin!"],
 ["🌙","la lune","moon","Regarde la lune. Le Père Noël vole la nuit.","Ferme les yeux. Chut !","Close your eyes. Shhh!"],
 ["@creche","la crèche","nativity scene","Voici la crèche.","Fais le mouton ! Bêê !","Be the sheep! Baa!"],
 ["@buche","la bûche","Yule log cake","Voici la bûche de Noël. Miam !","Roule, roule, roule tes mains !","Roll, roll, roll your hands!"],
 ["🏠","la maison","house","Le Père Noël vient dans ta maison !","Frappe à la porte ! Toc, toc !","Knock on the door! Knock, knock!"],
 ["🌟","le réveillon","Christmas Eve","C’est le réveillon, {name} ! Le Père Noël arrive ce soir !","Fais un gros câlin ! Joyeux Noël !","Give a big hug! Merry Christmas!"]];
const ADVENT_ORDER=[5,17,1,22,9,14,20,3,12,24,7,16,10,2,19,13,6,23,15,8,21,11,4,18];
/* In December each door opens on its day. Outside December every door is open. */
const adventDay=()=>{const d=new Date();return d.getMonth()===11?Math.min(d.getDate(),24):null};

function openTv(s){
  hush();stopMusic();$("#tvTitle").textContent=s.t;$("#tvLink").href=`https://www.youtube.com/watch?v=${s.id}`;
  $("#tvScreen").innerHTML=`<iframe src="https://www.youtube-nocookie.com/embed/${s.id}?rel=0&hl=fr&cc_lang_pref=fr" title="${s.t}" allow="encrypted-media; fullscreen; picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
  $("#tvDialog").showModal();
}
$("#tvClose").onclick=()=>$("#tvDialog").close();
$("#tvDialog").addEventListener("close",()=>$("#tvScreen").innerHTML="");

const SITE="La petite maison française du Père Noël";
let homeScroll=0;
function route(){
  const key=location.hash.slice(1),room=Object.hasOwn(ROOMS,key)?ROOMS[key]:null;visit++;hush();stopMusic();
  $$("dialog").forEach(d=>d.open&&d.close());
  if(!$("#home").hidden)homeScroll=scrollY;
  $("#home").hidden=!!room;const box=$("#rooms");box.innerHTML="";
  if(!room){document.title=SITE;drawLights();scrollTo({top:homeScroll,behavior:"instant"});return}
  document.title=room.title+" | "+SITE;
  box.innerHTML=`<section class="room" style="--bg:${room.bg}"><div class="room-head"><a class="homebtn" href="#home" aria-label="Retour à la maison">🏠</a><h2 tabindex="-1">${room.title}<small class="en">${room.en}</small></h2></div><div class="stage"></div><div class="tip"><p><strong>Pour papa et maman :</strong> ${room.tip[0]}</p>${enSpan("<strong>For Mommy and Daddy:</strong> "+room.tip[1])}</div></section>`;
  scrollTo({top:0,behavior:"instant"});$("h2",box).focus({preventScroll:true});$("h2",box).style.outline="none";
  room.build($(".stage",box),visit);
}
addEventListener("hashchange",route);

/* ---------- the French voice: check it, choose it, install it ---------- */
const TEST_LINE="Bonjour les enfants ! Je suis le Père Noël. Joyeux Noël !";
const VOICE_STEPS={
 ios:["📱 iPhone / iPad",["Open <b>Settings</b>, then <b>Accessibility</b>.","Tap <b>Read &amp; Speak</b> (on iOS 18 and earlier: <b>Spoken Content</b>).","Tap <b>Voices</b>, then <b>French</b>.","Choose a voice, for example <b>Thomas</b> or <b>Audrey</b>, and tap the ☁️ download button.","Close Safari or Chrome completely, then open this page again."],"Most iPhones already have one French voice. The “Enhanced” voices sound much nicer, so they are worth the download."],
 android:["🤖 Android",["Open <b>Settings</b> and type <b>text-to-speech</b> in the search box.","Open <b>Text-to-speech output</b>. The preferred engine should be <b>Speech Services by Google</b>.","Tap the ⚙️ button next to it, then <b>Install voice data</b>.","Choose <b>French (France)</b> and tap download.","Close your browser and open this page again."],"On a <b>Samsung</b> phone: Settings, then <b>General management</b>, then <b>Text-to-speech</b>. Menu names change a little from one phone to another."],
 win:["🪟 Windows",["The easy way: open this page in <b>Microsoft Edge</b>. It has very natural French voices, with nothing to install.","To add a voice for other browsers, open <b>Settings</b>, then <b>Time &amp; language</b>, then <b>Speech</b>.","Under <b>Manage voices</b>, click <b>Add voices</b>.","Search for <b>French (France)</b>, tick it and click <b>Add</b>.","Close the browser completely and open this page again."],"In Chrome on a computer, you can also choose “Google français” in the list above."],
 mac:["🍎 Mac",["Open the Apple menu, then <b>System Settings</b>.","Choose <b>Accessibility</b>, then <b>Read &amp; Speak</b> (<b>Spoken Content</b> on older Macs).","Next to <b>System voice</b>, open the menu and choose <b>Manage Voices…</b> (or click ⓘ).","Find <b>French (France)</b> and download <b>Thomas</b> or <b>Audrey</b>.","Close your browser completely and open this page again."],"You don’t need to change your Mac’s language. You only download the French voice."],
 cros:["💻 Chromebook",["Open <b>Settings</b>, then <b>Accessibility</b>.","Choose <b>Text-to-Speech</b>, then the voice settings.","Choose a <b>French</b> voice and press Play to test it.","Close the browser and open this page again."],"If you don’t see French, open the Google speech engine settings on the same page to add it."]
};
const device=(()=>{const u=navigator.userAgent;return /iPhone|iPad|iPod/.test(u)||(/Macintosh/.test(u)&&navigator.maxTouchPoints>1)?"ios":/Android/.test(u)?"android":/CrOS/.test(u)?"cros":/Mac/.test(u)?"mac":"win"})();
const VOICE_TEXT={ok:"🟢 A French voice is ready on this device. Press the button and listen!",no:"🔴 There is no French voice on this device yet, so the house is quiet. Install one with the steps, it is free.",maybe:"🟠 Press the button and listen. If you hear an English accent, or nothing, follow the steps to install the voice."};
function voiceState(){
  const k=voiceKind(),ok=store.get("voiceok",false)&&k!=="no";
  $("#voiceBtn").dataset.kind=k;$("#voiceStatus").textContent=$("#vdStatus").textContent=VOICE_TEXT[k];
  $("#voiceCard").hidden=ok;$("#voiceOk").hidden=$("#vdOk").hidden=k==="no";
  const n=$("#voiceNote");n.hidden=k!=="no";
  if(k==="no"&&!n.firstChild){n.innerHTML=`There is no French voice on this device yet. <button class="linkbtn dark">Show me how to add it</button>`;$("button",n).onclick=openVoice}
  const s=$("#vdPick");$("#vdPickWrap").hidden=!voices.length;
  const cur=getVoice(),sig=voices.map(v=>v.voiceURI).join()+(cur?cur.voiceURI:"");
  if(s.dataset.sig!==sig){s.dataset.sig=sig;s.innerHTML="";ranked(false).forEach(v=>{const o=document.createElement("option");o.value=v.voiceURI;o.textContent=`${v.name.replace(/^Microsoft /,"")} (${lang(v)})`;o.selected=v===cur;s.append(o)})}
}
function showDevice(k){$$("#vdTabs button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.k===k));$("#vdSteps").innerHTML=VOICE_STEPS[k][1].map(x=>`<li>${x}</li>`).join("");$("#vdTip").innerHTML="💡 "+VOICE_STEPS[k][2]}
function openVoice(){loadVoices();$("#voiceDialog").showModal();$("#voiceDialog").scrollTop=0}
$("#vdTabs").innerHTML=Object.keys(VOICE_STEPS).sort((a,b)=>(b===device)-(a===device)).map(k=>`<button data-k="${k}">${VOICE_STEPS[k][0]}</button>`).join("");
$$("#vdTabs button").forEach(b=>b.onclick=()=>showDevice(b.dataset.k));showDevice(device);
$("#voiceBtn").onclick=$("#howVoice").onclick=openVoice;
$("#vdClose").onclick=()=>$("#voiceDialog").close();
$("#voiceDialog").onclick=e=>{if(e.target===$("#voiceDialog"))$("#voiceDialog").close()};
$("#testVoice").onclick=()=>{loadVoices();say(TEST_LINE,{raw:true})};$("#vdTest").onclick=()=>{loadVoices();say("Bonjour ! Bienvenue dans la maison du Père Noël. Joyeux Noël !",{raw:true})};
$("#vdPick").onchange=e=>{store.set("voice",e.target.value);say("Bonjour ! Joyeux Noël !",{raw:true})};
$("#voiceOk").onclick=$("#vdOk").onclick=()=>{store.set("voiceok",true);if($("#voiceDialog").open)$("#voiceDialog").close();voiceState();ding()};
loadVoices();
if(synth){synth.addEventListener?.("voiceschanged",loadVoices);[400,1500,4000].forEach(t=>setTimeout(loadVoices,t))}
document.addEventListener("visibilitychange",()=>{if(document.hidden){hush();stopMusic()}else loadVoices()});

/* ---------- the parents' part ---------- */
const DAY={
 "Le matin":[["Bonjour, mon cœur !","Good morning, sweetheart!"],["Tu as bien dormi ?","Did you sleep well?"],["On s’habille !","Let’s get dressed!"],["Lève les bras !","Put your arms up!"],["Où sont tes chaussures ?","Where are your shoes?"],["On y va !","Let’s go!"]],
 "À table":[["Tu as faim ?","Are you hungry?"],["Du lait ou de l’eau ?","Milk or water?"],["Tu en veux encore ?","Do you want some more?"],["Miam, c’est bon !","Yum, it’s good!"],["Souffle ! C’est chaud.","Blow! It’s hot."],["C’est fini !","All done!"]],
 "On joue":[["On joue !","Let’s play!"],["À moi ! À toi !","My turn! Your turn!"],["Qu’est-ce que c’est ?","What is this?"],["Lance le ballon !","Throw the ball!"],["Bravo !","Well done!"],["On range !","Time to clean up!"]],
 "Le bain":[["C’est l’heure du bain !","It’s bath time!"],["Plouf, plouf !","Splash, splash!"],["Lave ton ventre.","Wash your tummy."],["Ferme les yeux.","Close your eyes."],["On compte tes doigts !","Let’s count your fingers!"],["C’est tout propre !","All clean!"]],
 "Au lit":[["On lit une histoire.","Let’s read a story."],["Quel livre veux-tu ?","Which book do you want?"],["Tourne la page !","Turn the page!"],["Encore un bisou.","One more kiss."],["Bonne nuit, fais de beaux rêves.","Good night, sweet dreams."],["Je t’aime.","I love you."]],
 "C’est Noël":[["Joyeux Noël !","Merry Christmas!"],["On décore le sapin !","Let’s decorate the tree!"],["Ouvre ton cadeau !","Open your gift!"],["C’est pour toi !","It’s for you!"],["Merci beaucoup !","Thank you very much!"],["Bonne année !","Happy New Year!"]]
};
$("#dayTabs").innerHTML=Object.keys(DAY).map(k=>`<button>${k}</button>`).join("");
function showDay(k){$$("#dayTabs button").forEach(b=>b.setAttribute("aria-pressed",b.textContent===k));const ul=$("#phrases");ul.innerHTML="";
  DAY[k].forEach(([f,e])=>{const li=document.createElement("li");li.innerHTML=`<button>🔊 ${f}${enSpan(e)}</button>`;li.firstChild.onclick=()=>say(f);ul.append(li)})}
$$("#dayTabs button").forEach(b=>b.onclick=()=>showDay(b.textContent));showDay("Le matin");

$("#offscreen").innerHTML=[
 ["🎁 Dans le sac","Cachez une cuillère, une chaussette et une petite voiture dans un sac. « Qu’est-ce que c’est ? C’est une chaussette ? »","Hide a spoon, a sock and a toy car in a bag. Your child puts a hand in and guesses."],
 ["🧸 Jacques a dit","« Jacques a dit : touche ton nez ! Jacques a dit : saute ! » Faites-le ensemble et trompez-vous exprès.","This is the French “Simon says”. Do it together, and get it wrong on purpose."],
 ["🌈 La chasse aux couleurs","« Trouve quelque chose de rouge ! » Courez dans la pièce et revenez avec un trésor.","“Find something red!” Run around the room and come back with a treasure."],
 ["👑 La couronne des rois","Fabriquez une couronne en papier doré. « Vive le roi ! Vive la reine ! »","Make a gold paper crown for your January galette. “Long live the king! Long live the queen!”"],
 ["🍪 Les biscuits du Père Noël","« Mélange, mélange ! Roule, roule ! Une étoile, deux étoiles, trois étoiles ! »","Bake cookies and count the stars, then leave one out for Santa."],
 ["🗿 Un, deux, trois, soleil !","Comptez dos tourné : « Un, deux, trois… » Tout le monde avance. « Soleil ! » Plus personne ne bouge.","The French “Red light, green light”. Count with your back turned while everyone creeps closer. On « Soleil ! », turn around and everybody freezes."]
].map(([t,f,e])=>`<div><h3>${t}</h3><p>${f}</p><p class="en">${e}</p></div>`).join("");

$("#books").innerHTML=[["Pour Noël",["<b>Roule Galette</b> Natha Caputo, Pierre Belvès. The runaway kings’ cake, a classic with a song.","<b>Le Loup qui n’aimait pas Noël</b> Orianne Lallemand, Éléonore Thuillier. A grumpy wolf changes his mind.","<b>T’choupi fête Noël</b> Thierry Courtin. Very simple sentences.","<b>La Grosse Faim de P’tit Bonhomme</b> Pierre Delye, Cécile Hudrisier. For the baguette lovers."]],
 ["Toute l’année",["<b>La Chenille qui fait des trous</b> Eric Carle. You may know it in English already.","<b>Va-t’en, Grand Monstre Vert !</b> Ed Emberley. Colors and parts of the face.","<b>Un livre</b> Hervé Tullet. Press the dots, shake the book!","<b>Pop mange de toutes les couleurs</b> Pierrick Bisinski, Alex Sanders. Food and colors."]]]
 .map(([h,l])=>`<div><h3>${h}</h3><ul>${l.map(x=>{const [,b,a,d]=x.match(/^(<b>.*<\/b>) ([^.]*)\. (.*)$/);return `<li>${b}<br>${a}${enSpan(d)}</li>`}).join("")}</ul></div>`).join("");

/* ---------- buttons on every page ---------- */
function setEn(on){document.body.classList.toggle("show-en",on);$("#enBtn").setAttribute("aria-pressed",on)}
$("#enBtn").onclick=()=>{const on=!document.body.classList.contains("show-en");setEn(on);store.set("en",on)};
setEn(store.get("en",true));
$("#slowBtn").onclick=e=>{slow=!slow;e.currentTarget.setAttribute("aria-pressed",slow);say(slow?"Tout doucement.":"C’est parti !")};
$("#hoho").onclick=e=>{[0,.16,.32,.48].forEach(d=>bell(1568,d,.3,.07));sparkle(e.currentTarget);say(pick([`Ho ho ho ! Joyeux Noël, ${dear()} !`,`Bonjour, ${dear()} ! Je suis le Père Noël !`,"Ho ho ho ! J’adore la bûche !"]),{santa:true})};
$("#flyBtn").onclick=()=>{const f=$("#flight");visit++;f.hidden=false;f.innerHTML=`<div class="ride" aria-hidden="true"><span>🦌🦌🦌🛷🎅</span></div><div><h2></h2><button class="btn">Retour à la maison</button></div>`;f.removeAttribute("aria-hidden");$("h2",f).textContent=`Merci, ${dear()} ! Joyeux Noël !`;[0,.2,.4,.6,.8,1].forEach(d=>bell(1568,d,.35,.06));setTimeout(tada,1200);say(`Regarde le ciel ! Le Père Noël s’envole ! Merci, ${dear()} ! Joyeux Noël à tous !`,{santa:true});$(".btn",f).onclick=()=>{f.hidden=true;f.innerHTML="";hush()};$(".btn",f).focus()};
addEventListener("afterprint",()=>document.body.classList.remove("printing"));
$(".snow").innerHTML=Array.from({length:26},()=>{const s=3+Math.random()*7;return `<i style="left:${Math.random()*100}%;width:${s}px;height:${s}px;animation-duration:${14+Math.random()*16}s;animation-delay:-${Math.random()*30}s"></i>`}).join("");
function applyName(){
  $("#greeting").textContent=`Joyeux Noël, ${dear()} !`;
  $("#noteHi").textContent=childName?`Bonjour ${childName}, et bonjour à toute la famille,`:"Chères familles,";
  $("#noteWish").textContent=childName?`Joyeux Noël, ${childName}, et à toute ta famille !`:"Je vous souhaite un très joyeux Noël !";
  $("#noteHiEn").textContent=childName?`Dear ${childName} and family,`:"Dear families,";
  $("#noteWishEn").textContent=childName?`Have a lovely, happy Christmas, ${childName}, with all your family!`:"Have a lovely, happy Christmas!";
  $("#nameForm").hidden=!!childName;$("#nameLinks").hidden=!childName;$("#childName").value=childName;$("#sayName").value=spokenName;
}
$("#nameForm").onsubmit=e=>{e.preventDefault();childName=$("#childName").value.trim();spokenName=$("#sayName").value.trim();if(spokenName===childName)spokenName="";
  store.set("name",childName);store.set("say",spokenName);applyName();if(childName)say(`Ho ho ho ! Bonjour, ${childName} ! Joyeux Noël !`,{santa:true})};
$("#hearName").onclick=()=>{const n=$("#sayName").value.trim()||$("#childName").value.trim();if(n)say(`Bonjour, ${n} !`,{santa:true,raw:true})};
$("#editName").onclick=()=>{$("#nameForm").hidden=false;$("#nameLinks").hidden=true;$("#childName").focus()};
$("#copyLink").onclick=async e=>{const u=new URL(location.pathname,location.href);u.search="";u.searchParams.set("name",childName);if(spokenName)u.searchParams.set("say",spokenName);
  const b=e.currentTarget;try{await navigator.clipboard.writeText(u.href);b.textContent="✅ Link copied!";setTimeout(()=>b.textContent="🔗 Copy a link with this name",2500)}catch(err){prompt("Copy this link:",u.href)}};
(()=>{const t=adventDay(),d=new Date().getDate();$("#adventToday").textContent=t&&d<=24?`Aujourd’hui : porte ${t} !`:"Ouvre les portes !"})();
applyName();drawLights();route();
