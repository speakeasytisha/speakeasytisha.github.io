/* Mireille · Lesson 8 — Extras: Ending Arcade, mediation coach, email workshop, project lab games */
(()=>{'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>Array.from(r.querySelectorAll(s));
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const btn=(x,c)=>{const b=el('button',c,x);b.type='button';return b};
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const shuffleDifferent=a=>{if(a.length<2)return a.slice();let s,n=0;do{s=shuffle(a);n++}while(s.join('|')===a.join('|')&&n<10);return s};
function speak(t){if(!t||!('speechSynthesis' in window))return;const accent=($('#accentToggle')?.textContent||'').includes('US')?'en-US':'en-GB';speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang=accent;u.rate=.86;const vs=speechSynthesis.getVoices();const v=vs.find(x=>x.lang.toLowerCase()===accent.toLowerCase())||vs.find(x=>x.lang.toLowerCase().startsWith('en'));if(v)u.voice=v;speechSynthesis.speak(u)}
function celebrate(host){const box=el('div','confetti');const c=['#7a263a','#c4a36b','#256c56','#e8c58e','#a33a40'];for(let i=0;i<26;i++){const k=el('i');k.style.left=(Math.random()*100)+'%';k.style.background=c[i%c.length];k.style.animationDelay=(Math.random()*.35)+'s';box.append(k)}host.append(box);setTimeout(()=>box.remove(),1900)}
const listenBtn=(t,label)=>{const b=btn(label||'▶','l8-listen');b.onclick=()=>speak(t);b.setAttribute('aria-label','Listen: '+t);return b};

/* ---------- autosave for writing boxes (own storage, so the lesson's saved answers are untouched) ---------- */
const KEY='mireille-lesson8-extras-v1';
let store={};try{store=JSON.parse(localStorage.getItem(KEY)||'{}')}catch(e){store={}}
const persist=()=>{try{localStorage.setItem(KEY,JSON.stringify(store))}catch(e){}};
function bindBox(box){const k=box.dataset.l8Key;if(!k||box.dataset.bound)return;box.dataset.bound=1;box.contentEditable='true';box.setAttribute('role','textbox');if(store[k])box.textContent=store[k];box.addEventListener('input',()=>{store[k]=box.innerText.trim();persist()})}
$$('[data-l8-key]').forEach(bindBox);
window.mireilleExtras=()=>store;

/* ---------- tap-to-add phrase chips → existing lesson textareas ---------- */
$$('.l8-chips[data-target]').forEach(box=>{
  const ta=$('textarea[data-label="'+box.dataset.target+'"]');if(!ta)return;
  $$('.l8-chip',box).forEach(c=>{c.type='button';c.onclick=()=>{const v=ta.value.replace(/\s+$/,'');ta.value=(v?v+' ':'')+c.textContent.replace(/…$/,'').trim()+' ';ta.dispatchEvent(new Event('input',{bubbles:true}));ta.dispatchEvent(new Event('change',{bubbles:true}));c.classList.add('used');ta.focus();ta.setSelectionRange(ta.value.length,ta.value.length)}});
});

/* =====================================================================
   1. ENDING ARCADE · spin, say, choose the ending
   ===================================================================== */
const ED=[
 ['worked','t','work → /k/','We worked with local schools.'],['developed','t','develop → /p/','We developed a new trail.'],['discussed','t','discuss → /s/','We discussed the budget.'],['helped','t','help → /p/','A guide helped the group.'],['finished','t','finish → /ʃ/','We finished the tour at noon.'],['watched','t','watch → /tʃ/','The children watched a film.'],['asked','t','ask → /k/','A visitor asked a question.'],['looked','t','look → /k/','We looked at the paintings.'],['produced','t','produce → /s/','The team produced a guide.'],['introduced','t','introduce → /s/','I introduced the artist.'],['stopped','t','stop → /p/','The group stopped at the gate.'],['laughed','t','laugh → /f/','Everybody laughed.'],
 ['played','d','play → vowel /eɪ/','The children played a game.'],['explained','d','explain → /n/','I explained the concept.'],['organised','d','organise → /z/','We organised a workshop.'],['designed','d','design → /n/','She designed the labels.'],['welcomed','d','welcome → /m/','We welcomed fifty visitors.'],['opened','d','open → /n/','The museum opened at ten.'],['listened','d','listen → /n/','They listened carefully.'],['changed','d','change → /dʒ/','We changed the route.'],['followed','d','follow → vowel /əʊ/','The group followed the guide.'],['answered','d','answer → vowel /ə/','I answered every question.'],['improved','d','improve → /v/','Feedback improved the visit.'],['involved','d','involve → /v/','We involved local artists.'],
 ['connected','id','connect → /t/','We connected local partners.'],['guided','id','guide → /d/','I guided a group of students.'],['created','id','create → /t/','We created a bilingual map.'],['visited','id','visit → /t/','We visited the old harbour.'],['invited','id','invite → /t/','We invited a local historian.'],['needed','id','need → /d/','We needed more volunteers.'],['decided','id','decide → /d/','We decided to start a pilot.'],['presented','id','present → /t/','I presented my project.'],['started','id','start → /t/','The tour started at two.'],['wanted','id','want → /t/','Visitors wanted more time.'],['included','id','include → /d/','We included an audio guide.'],['recorded','id','record → /d/','We recorded local memories.']
];
const ES=[
 ['maps','s','map → /p/','The maps show the routes.'],['exhibits','s','exhibit → /t/','The exhibits are fragile.'],['workshops','s','workshop → /p/','We run two workshops.'],['books','s','book → /k/','The shop sells art books.'],['prints','s','print → /t/','These prints are original.'],['groups','s','group → /p/','Groups are limited to ten.'],['tickets','s','ticket → /t/','Tickets are free on Sundays.'],['artists','s','artist → /t/','Local artists took part.'],['helps','s','help → /p/','The app helps visitors.'],['visits','s','visit → /t/','She visits every gallery.'],['cliffs','s','cliff → /f/','The cliffs are protected.'],['months','s','month → /θ/','The pilot lasts three months.'],
 ['visitors','z','visitor → vowel /ə/','Visitors loved the tour.'],['guides','z','guide → /d/','Our guides speak English.'],['stories','z','story → vowel /i/','Residents shared their stories.'],['galleries','z','gallery → vowel /i/','The galleries are upstairs.'],['paintings','z','painting → /ŋ/','The paintings are restored.'],['museums','z','museum → /m/','Many museums are free.'],['tours','z','tour → vowel /ə/','Tours start every hour.'],['partners','z','partner → vowel /ə/','Our partners help us.'],['families','z','family → vowel /i/','Families come on Sundays.'],['ideas','z','idea → vowel /ə/','Visitors shared ideas.'],['shows','z','show → vowel /əʊ/','The map shows the exits.'],['designs','z','design → /n/','Her designs are colourful.'],
 ['places','iz','place → /s/','We visited three places.'],['bridges','iz','bridge → /dʒ/','The bridges are medieval.'],['watches','iz','watch → /tʃ/','She watches every film.'],['buses','iz','bus → /s/','Two buses arrived.'],['languages','iz','language → /dʒ/','Guides speak four languages.'],['pieces','iz','piece → /s/','Some pieces are on loan.'],['boxes','iz','box → /ks/','The boxes contain old letters.'],['courses','iz','course → /s/','The courses start in May.'],['wishes','iz','wish → /ʃ/','Visitors wrote their wishes.'],['changes','iz','change → /dʒ/','We made some changes.'],['voices','iz','voice → /s/','You can hear many voices.'],['spaces','iz','space → /s/','The spaces are accessible.']
];
const SOUND={t:'/t/',d:'/d/',id:'/ɪd/',s:'/s/',z:'/z/',iz:'/ɪz/'};
const RULE={t:'voiceless final sound → /t/, no extra syllable.',d:'voiced final sound → /d/, no extra syllable.',id:'base verb ends in /t/ or /d/ → +1 syllable /ɪd/.',s:'voiceless final sound → /s/, no extra syllable.',z:'voiced final sound → /z/, no extra syllable.',iz:'sibilant final sound → +1 syllable /ɪz/.'};
(function arcade(){
  const host=$('#l8Spin');if(!host)return;
  const ROUNDS=10;let mode='ed',deck=[],i=0,score=0,streak=0,best=0,cur=null,answered=false;
  const modes=el('div','l8-modes');[['ed','-ED verbs'],['s','-S words'],['mix','Mixed 🔥']].forEach(([m,t])=>{const b=btn(t,'l8-mode');b.dataset.m=m;b.onclick=()=>{mode=m;start()};modes.append(b)});
  const hud=el('div','l8-hud');const cnt=el('span');const pts=el('span');hud.append(cnt,pts);
  const stage=el('div','l8-stage');const wheel=el('div','l8-wheel');wheel.innerHTML='<span>/t/</span><span>/d/</span><span>/ɪd/</span><span>/s/</span><span>/z/</span><span>/ɪz/</span><i></i>';
  const card=el('div','l8-word');card.innerHTML='<small>Press SPIN</small><b>?</b>';stage.append(wheel,card);
  const say=el('p','l8-say','');const choices=el('div','l8-endings');const fb=el('div','l8-fb');fb.setAttribute('aria-live','polite');
  const row=el('div','l8-row');const spin=btn('🎡 SPIN','primary l8-spinbtn');row.append(spin);
  host.append(modes,hud,stage,say,choices,fb,row);
  const paint=()=>{cnt.textContent='Word '+Math.min(i+1,ROUNDS)+' / '+ROUNDS;pts.textContent='⭐ '+score+'   🔥 '+streak+(best>2?'   best '+best:'')};
  function start(){$$('.l8-mode',modes).forEach(b=>b.classList.toggle('active',b.dataset.m===mode));const pool=mode==='ed'?ED:mode==='s'?ES:ED.concat(ES);deck=shuffle(pool).slice(0,ROUNDS);i=0;score=0;streak=0;best=0;cur=null;card.innerHTML='<small>Press SPIN</small><b>?</b>';choices.replaceChildren();fb.replaceChildren();say.textContent='';spin.hidden=false;spin.textContent='🎡 SPIN';paint()}
  spin.onclick=()=>{
    if(i>=ROUNDS)return start();
    spin.disabled=true;answered=false;fb.replaceChildren();choices.replaceChildren();say.textContent='';
    wheel.classList.remove('go');void wheel.offsetWidth;wheel.classList.add('go');card.classList.add('blur');
    setTimeout(()=>{cur=deck[i];card.classList.remove('blur');card.innerHTML='';card.append(el('small','',ED.includes(cur)?'PAST -ED':'-S ENDING'),el('b','',cur[0]));
      say.textContent='🗣 Say it out loud — twice! Then choose the ending you said.';
      const opts=ED.includes(cur)?['t','d','id']:['s','z','iz'];
      opts.forEach(o=>{const b=btn(SOUND[o],'l8-end');b.onclick=()=>choose(o,b);choices.append(b)});spin.disabled=false;spin.hidden=true},900);
  };
  function choose(o,b){if(answered)return;answered=true;const ok=o===cur[1];
    $$('.l8-end',choices).forEach(x=>{x.disabled=true;if(x.textContent===SOUND[cur[1]])x.classList.add('ok')});
    if(ok){score++;streak++;best=Math.max(best,streak)}else{streak=0;b.classList.add('no')}
    fb.replaceChildren();
    fb.append(el('p',ok?'good':'bad',(ok?'✓ Yes! ':'✗ Not this time. ')+cur[0]+' = '+SOUND[cur[1]]+' · '+cur[2]+': '+RULE[cur[1]]));
    const r=el('div','l8-row');r.append(listenBtn(cur[0],'▶ Hear the word'),listenBtn(cur[3],'▶ Hear it in a sentence'));fb.append(r);
    fb.append(el('p','l8-sentence','🎤 Now say the sentence: “'+cur[3]+'”'));
    i++;paint();
    if(i>=ROUNDS){const pc=score/ROUNDS;const end=el('p','l8-final',pc>=.8?'🏆 '+score+'/'+ROUNDS+' — your endings are automatic! Ready for the challenge below.':'You scored '+score+'/'+ROUNDS+'. Aim for 8 — press SPIN to play a new round.');fb.append(end);if(pc>=.8)celebrate(host);spin.textContent='↺ New round'}
    else spin.textContent='🎡 SPIN AGAIN';
    spin.hidden=false;spin.focus();
  }
  start();
})();

/* =====================================================================
   2. DRAG-AND-DROP ORDERING (mouse, touch, or ↑ ↓ buttons)
   ===================================================================== */
$$('.l8-reorder[data-config]').forEach(game=>{
  let cfg;try{cfg=JSON.parse(game.dataset.config)}catch(e){return}
  let set=0;
  const top=el('div','g-top');top.append(el('span','g-tag',cfg.tag||'GAME · DRAG & DROP'),el('h4','',cfg.title||''));game.append(top);
  if(cfg.intro)game.append(el('p','g-intro',cfg.intro));if(cfg.introFr)game.append(el('p','fr',cfg.introFr));
  const tabs=el('div','l8-modes');game.append(tabs);
  const ctx=el('p','l8-ctx');const list=el('ol','l8-rlist');const stat=el('div','g-status');stat.setAttribute('aria-live','polite');
  const row=el('div','l8-row');const check=btn('✓ Check my order','primary');const hint=btn('💡 Hint','g-link');const listen=btn('▶ Listen to the correct version','l8-listen');listen.hidden=true;const next=btn('Next scenario →');next.hidden=true;
  row.append(check,hint,listen,next);game.append(ctx,list,stat,row);
  cfg.sets.forEach((s,k)=>{const b=btn((k+1)+' · '+s.title,'l8-mode');b.onclick=()=>{set=k;load()};tabs.append(b)});
  function load(){
    $$('.l8-mode',tabs).forEach((b,k)=>b.classList.toggle('active',k===set));
    const s=cfg.sets[set];ctx.textContent=s.context||'';list.replaceChildren();list.classList.remove('done');listen.hidden=true;next.hidden=true;check.disabled=false;
    stat.textContent='Drag the cards (or use ↑ ↓) to put them in the right order, then check.';stat.className='g-status';
    shuffleDifferent(s.items.map((x,k)=>k)).forEach(k=>list.append(item(k,s.items[k])));
  }
  function item(k,[text,label]){
    const li=el('li','l8-ritem');li.dataset.k=k;
    const h=el('span','l8-handle','⠿');h.setAttribute('aria-hidden','true');
    const tag=el('span','l8-rtag',label||'');const t=el('span','l8-rtext',text);
    const up=btn('↑','l8-mv');up.setAttribute('aria-label','Move up');up.onclick=()=>{if(li.previousElementSibling)list.insertBefore(li,li.previousElementSibling);clear()};
    const dn=btn('↓','l8-mv');dn.setAttribute('aria-label','Move down');dn.onclick=()=>{if(li.nextElementSibling)list.insertBefore(li.nextElementSibling,li);clear()};
    li.append(h,el('span','l8-rnum'),el('span','l8-rbody'),up,dn);li.querySelector('.l8-rbody').append(tag,t);
    li.addEventListener('pointerdown',e=>{if(e.target.closest('button')||list.classList.contains('done'))return;if(e.pointerType!=='mouse'&&e.target!==h)return;e.preventDefault();drag(li,e)});
    return li;
  }
  function drag(li,e){
    li.classList.add('dragging');
    const move=ev=>{ev.preventDefault();const others=$$('.l8-ritem',list).filter(x=>x!==li);let ref=null;for(const o of others){const r=o.getBoundingClientRect();if(ev.clientY<r.top+r.height/2){ref=o;break}}
      if(ref){if(li.nextElementSibling!==ref)list.insertBefore(li,ref)}else if(list.lastElementChild!==li)list.append(li)};
    const up=()=>{li.classList.remove('dragging');window.removeEventListener('pointermove',move);window.removeEventListener('pointerup',up);window.removeEventListener('pointercancel',up);clear()};
    window.addEventListener('pointermove',move,{passive:false});window.addEventListener('pointerup',up);window.addEventListener('pointercancel',up);
  }
  function clear(){$$('.l8-ritem',list).forEach(x=>x.classList.remove('ok','no'));stat.className='g-status'}
  check.onclick=()=>{const items=$$('.l8-ritem',list);let good=0;items.forEach((x,pos)=>{const ok=+x.dataset.k===pos;x.classList.toggle('ok',ok);x.classList.toggle('no',!ok);if(ok)good++});
    if(good===items.length){list.classList.add('done');check.disabled=true;listen.hidden=false;stat.textContent='🏆 Perfect order! Each card now shows its job — read the whole text aloud.';stat.className='g-status good';celebrate(game);if(set<cfg.sets.length-1)next.hidden=false}
    else{stat.textContent='✓ '+good+' / '+items.length+' in the right place (green). Move the red ones and check again.';stat.className='g-status bad'}};
  hint.onclick=()=>{const s=cfg.sets[set];const items=$$('.l8-ritem',list);const wrong=items.findIndex((x,pos)=>+x.dataset.k!==pos);if(wrong<0)return;stat.textContent='💡 Position '+(wrong+1)+' should be the “'+s.items[wrong][1]+'” card'+(cfg.hint?' — '+cfg.hint:'.');stat.className='g-status'};
  listen.onclick=()=>speak(cfg.sets[set].items.map(x=>x[0].replace(/^Subject:.*$/,'')).join(' '));
  next.onclick=()=>{set++;load()};
  load();
});

/* =====================================================================
   3. MEDIATION COACH · the 6 steps, one at a time
   ===================================================================== */
const COACH=[
 {i:'👀',n:'Observe',g:'Start with the visitor’s eyes — not with facts.',fr:'Partir de ce que le visiteur voit, avant toute explication.',ph:[['What do you notice first?','Qu’est-ce que vous remarquez en premier ?'],['Let’s take a moment to look closely.','Prenons un moment pour bien regarder.'],['Which detail catches your eye?','Quel détail attire votre regard ?']],ex:'Before I say anything, what do you notice first?'},
 {i:'🔎',n:'Describe',g:'Name what is visible or audible — no judgement.',fr:'Décrire des faits visibles, sans juger.',ph:[['We can see…','On peut voir…'],['In the centre / On the left, there is…','Au centre / À gauche, il y a…'],['You can also hear…','On entend aussi…']],ex:'We can see a broken wooden chair, and on the wall there is a projected image of a harbour. You can also hear voices in different languages.'},
 {i:'🏛️',n:'Contextualise',g:'Add context only if you really know it.',fr:'Ajouter du contexte seulement s’il est vérifié. Ne rien inventer.',ph:[['We don’t have information about…, but…','Nous n’avons pas d’information sur…, mais…'],['Installations like this often combine…','Ce type d’installation associe souvent…'],['According to the label,…','D’après le cartel,…']],ex:'We don’t have a statement from the artist, but contemporary installations often combine objects, images and sound.'},
 {i:'💭',n:'Interpret',g:'Offer a cautious reading — one possibility, not the truth.',fr:'Proposer une interprétation prudente, jamais une vérité.',ph:[['One possible interpretation is that…','Une interprétation possible est que…'],['It may suggest…','Cela pourrait évoquer…'],['There is room for more than one interpretation.','Il y a de la place pour plusieurs interprétations.']],ex:'One possible interpretation is that the chair and the voices suggest a journey — perhaps the memory of leaving home.'},
 {i:'🤝',n:'Invite',g:'Bring the visitor into the conversation.',fr:'Faire participer le visiteur.',ph:[['How does that relate to your experience?','Est-ce que cela fait écho à votre expérience ?'],['What associations does it bring to mind?','À quoi cela vous fait-il penser ?'],['What title would you give it?','Quel titre lui donneriez-vous ?']],ex:'What does the sound of all these voices make you think of?'},
 {i:'✅',n:'Check',g:'Check what the visitor needs next.',fr:'Vérifier ce dont le visiteur a besoin ensuite.',ph:[['Would you like a little more background?','Voulez-vous un peu plus de contexte ?'],['Does that help?','Est-ce que cela vous aide ?'],['Shall we look at another detail together?','On regarde un autre détail ensemble ?']],ex:'Would you like a little more background, or shall we look at another detail together?'}
];
(function coach(){
  const host=$('#l8Coach');if(!host)return;let cur=0;
  const tabs=el('div','l8-csteps');const panel=el('div','l8-cpanel');host.append(tabs,panel);
  COACH.forEach((c,k)=>{const b=btn('','l8-cstep');b.innerHTML='<span class="l8-cn">'+(k+1)+'</span><span class="l8-ci"></span><span class="l8-cl"></span>';$('.l8-ci',b).textContent=c.i;$('.l8-cl',b).textContent=c.n;b.onclick=()=>show(k);tabs.append(b)});
  function show(k){cur=k;const c=COACH[k];$$('.l8-cstep',tabs).forEach((b,j)=>{b.classList.toggle('active',j===k);b.classList.toggle('seen',!!store['coach-'+(j+1)])});
    panel.replaceChildren();
    const head=el('div','l8-chead');head.append(el('span','l8-cbig',c.i),el('div'));head.lastChild.append(el('small','','STEP '+(k+1)+' OF 6'),el('h4','',c.n),el('p','',c.g));panel.append(head,el('p','fr',c.fr));
    const ph=el('div','l8-cphr');ph.append(el('b','','🔑 Key phrases'));c.ph.forEach(([en,fr])=>{const r=el('div','l8-cline');r.append(listenBtn(en),el('span','l8-en',en),el('span','fr l8-cfr',fr));ph.append(r)});panel.append(ph);
    const ex=el('div','l8-cex');ex.append(el('b','','🖼 With our installation:'),el('p','',c.ex),listenBtn(c.ex,'▶ Listen'));panel.append(ex);
    const yt=el('div','l8-cyou');yt.append(el('b','','✍ Your turn — say it, then write your own version:'));const box=el('div','l8-box');box.dataset.l8Key='coach-'+(k+1);box.dataset.ph='Write your '+c.n.toLowerCase()+' sentence here…';bindBox(box);box.addEventListener('input',()=>$$('.l8-cstep',tabs)[k].classList.toggle('seen',!!box.textContent.trim()));yt.append(box);panel.append(yt);
    const nav=el('div','l8-row');const p=btn('← Previous');p.disabled=k===0;p.onclick=()=>show(k-1);const n=btn(k===5?'🎉 Put it all together':'Next step →','primary');n.onclick=()=>{if(k<5)show(k+1);else{const all=COACH.map((c,j)=>store['coach-'+(j+1)]||c.ex).join(' ');const out=$('#l8CoachAll');out.replaceChildren(el('b','','Your full mediation answer (6 steps):'),el('p','',all),listenBtn(all,'▶ Listen to my answer'));out.hidden=false;out.scrollIntoView({behavior:'smooth',block:'center'})}};nav.append(p,n);panel.append(nav);
  }
  show(0);
})();

/* =====================================================================
   4. EMAIL WORKSHOP · key phrases + builder
   ===================================================================== */
const MAIL=[
 {n:'Subject',i:'📌',tip:'Short and specific. Never “Hello” or “Question”.',ph:[['Request for information – Heritage Night, 14 March','Demande d’informations – …'],['Enquiry about group visits','Demande concernant les visites de groupe'],['Proposal: collaborative workshop','Proposition : atelier collaboratif']]},
 {n:'Greeting',i:'👋',tip:'Name known? Dear Ms Martin, · Team known? Dear Events Team, · Nothing known? Dear Sir or Madam,',ph:[['Dear Ms Martin,','Madame Martin,'],['Dear Visitor Engagement Team,','À l’équipe des publics,'],['Dear Sir or Madam,','Madame, Monsieur,']]},
 {n:'Purpose',i:'🎯',tip:'Say WHY you are writing in the first sentence.',ph:[['I am writing to enquire about…','Je vous écris pour me renseigner sur…'],['I am writing to ask whether…','Je vous écris pour savoir si…'],['I am contacting you regarding…','Je vous contacte au sujet de…']]},
 {n:'Context',i:'🧭',tip:'One or two sentences: who you are and why it matters.',ph:[['I am currently studying cultural mediation and…','Je suis actuellement une formation en médiation culturelle et…'],['I recently saw on your website that…','J’ai vu récemment sur votre site que…'],['I am organising a visit for a group of…','J’organise une visite pour un groupe de…']]},
 {n:'Request',i:'❓',tip:'Polite and precise: one clear question per sentence.',ph:[['Could you please confirm whether…?','Pourriez-vous me confirmer si… ?'],['I would be grateful if you could…','Je vous serais reconnaissante de bien vouloir…'],['I would also like to know if…','J’aimerais également savoir si…']]},
 {n:'Next step',i:'➡️',tip:'A deadline, a call or an offer of more information.',ph:[['Could you let me know by Friday, if possible?','Pourriez-vous me répondre d’ici vendredi, si possible ?'],['I would be happy to arrange a short call.','Je serais ravie d’organiser un court appel.'],['Please let me know if you need any further information.','N’hésitez pas à me dire si vous avez besoin d’autres informations.']]},
 {n:'Thanks',i:'🙏',tip:'Always thank before closing.',ph:[['Thank you in advance for your help.','Merci d’avance pour votre aide.'],['Thank you for your time and consideration.','Merci pour votre temps et votre attention.'],['I look forward to hearing from you.','Dans l’attente de votre réponse.']]},
 {n:'Closing',i:'✍️',tip:'Kind regards, = safe everywhere. Dear Sir or Madam → Yours faithfully, (UK).',ph:[['Kind regards,','Cordialement,'],['Best regards,','Bien cordialement,'],['Yours sincerely, / Yours faithfully,','Je vous prie d’agréer… (très formel)']]}
];
(function mailbank(){
  const host=$('#l8MailBank');if(!host)return;
  const tabs=el('div','l8-modes l8-mailtabs');const panel=el('div','l8-mailpanel');host.append(tabs,panel);
  MAIL.forEach((m,k)=>{const b=btn((k+1)+' '+m.i+' '+m.n,'l8-mode');b.onclick=()=>show(k);tabs.append(b)});
  function show(k){const m=MAIL[k];$$('.l8-mode',tabs).forEach((b,j)=>b.classList.toggle('active',j===k));panel.replaceChildren();
    panel.append(el('h5','',m.i+' Part '+(k+1)+' · '+m.n),el('p','l8-tip','💡 '+m.tip));
    m.ph.forEach(([en,fr])=>{const r=el('div','l8-cline');r.append(listenBtn(en),el('span','l8-en',en),el('span','fr l8-cfr',fr));panel.append(r)});
    const nav=el('div','l8-row');const n=btn(k<MAIL.length-1?'Next part →':'↺ Back to part 1','primary');n.onclick=()=>show(k<MAIL.length-1?k+1:0);nav.append(n);panel.append(nav)}
  show(0);
})();

const BUILD=[
 {t:'Information about a cultural event',parts:[
  ['Subject',['Request for information – Heritage Night, 14 March','Enquiry about the Heritage Night programme']],
  ['Greeting',['Dear Events Team,','Dear Sir or Madam,']],
  ['Purpose',['I am writing to enquire about the Heritage Night you are organising on 14 March.','I am contacting you regarding your Heritage Night on 14 March.']],
  ['Context',['I am currently studying cultural mediation and I am particularly interested in your programme for international visitors.','I recently saw on your website that the evening will include guided tours and live music.']],
  ['Request',['Could you please confirm whether tickets need to be booked in advance? I would also like to know if the guided tours are available in English.','I would be grateful if you could send me the full programme and tell me whether the venue is accessible by wheelchair.']],
  ['Next step',['If possible, could you let me know by 1 March?','Please let me know if you need any further information.']],
  ['Thanks',['Thank you in advance for your help.','I look forward to hearing from you.']],
  ['Closing',['Kind regards,','Yours faithfully,']]]},
 {t:'Book a group visit',parts:[
  ['Subject',['Group visit enquiry – 12 adult learners','Request to book a group visit in April']],
  ['Greeting',['Dear Ms Collins,','Dear Bookings Team,']],
  ['Purpose',['I am contacting you regarding a possible group visit to your museum in April.','I am writing to ask whether you could welcome a group of twelve adults in April.']],
  ['Context',['I am organising a cultural outing for twelve adult learners, several of whom have limited mobility.','The group is interested in local history and would particularly enjoy a guided tour.']],
  ['Request',['I would be grateful if you could tell me which dates are available and whether a step-free route is possible.','Could you please confirm the price for a guided tour and how long it lasts?']],
  ['Next step',['I would be happy to arrange a short call to discuss the details.','Could you let me know by 15 March, if possible?']],
  ['Thanks',['Thank you for your time and consideration.','Thank you in advance for your help.']],
  ['Closing',['Yours sincerely,','Kind regards,']]]},
 {t:'Propose a collaborative workshop',parts:[
  ['Subject',['Proposal – collaborative storytelling workshop','Workshop idea linked to your new exhibition']],
  ['Greeting',['Dear Visitor Engagement Team,','Dear Ms Martin,']],
  ['Purpose',['I am writing to ask whether you would be interested in a collaborative workshop linked to your new exhibition.','I am contacting you to explore the possibility of organising a workshop for local residents and visitors.']],
  ['Context',['The aim would be to bring local residents and visitors together around shared memories of the coast.','As a future cultural mediator, I would like to make the exhibition more accessible and participatory.']],
  ['Request',['Could you please confirm whether a room could be available for a pilot session? I would also like to know if a member of your team could take part.','I would be grateful if you could tell me whether such a project fits your current priorities, and which dates might be possible.']],
  ['Next step',['I would be happy to arrange a short meeting to present the idea.','Please let me know if you need any further information.']],
  ['Thanks',['Thank you for considering my proposal.','I look forward to hearing from you.']],
  ['Closing',['Best regards,','Kind regards,']]]}
];
(function builder(){
  const host=$('#l8Builder');if(!host)return;let sc=0,picks=[];
  const tabs=el('div','l8-modes');const grid=el('div','l8-bgrid');const left=el('div','l8-bparts');const right=el('div','l8-bpreview');grid.append(left,right);host.append(tabs,grid);
  BUILD.forEach((b,k)=>{const t=btn((k+1)+' · '+b.t,'l8-mode');t.onclick=()=>{sc=k;load(false)};tabs.append(t)});
  const prevHead=el('div','l8-mailhead');const subj=el('div','l8-subj');const body=el('div','l8-box l8-mailbody');body.dataset.l8Key='email-builder';body.dataset.ph='Choose one option for each part — your email appears here. Then edit it freely!';
  const row=el('div','l8-row');const lis=btn('▶ Listen','l8-listen');const copy=btn('📋 Copy');const use=btn('⬇ Use it in my writing task','primary');const msg=el('span','mini');row.append(lis,copy,use,msg);
  prevHead.append(el('span','','✉ To: '+''),el('b','l8-to',''));right.append(el('small','l8-ptag','YOUR EMAIL · editable'),prevHead,subj,body,row);bindBox(body);
  function load(first){$$('.l8-mode',tabs).forEach((b,k)=>b.classList.toggle('active',k===sc));picks=BUILD[sc].parts.map(()=>-1);left.replaceChildren();
    $('.l8-to',right).textContent=['events@museum.example','bookings@museum.example','engagement@museum.example'][sc];
    BUILD[sc].parts.forEach(([name,opts],k)=>{const box=el('div','l8-bpart');box.append(el('b','',(k+1)+' · '+MAIL[k].i+' '+name));opts.forEach((o,j)=>{const c=btn(o,'l8-bopt');c.onclick=()=>{picks[k]=j;$$('.l8-bopt',box).forEach((x,jj)=>x.classList.toggle('on',jj===j));render()};box.append(c)});left.append(box)});render(first)}
  function render(init){const P=BUILD[sc].parts;const s=picks[0]>-1?P[0][1][picks[0]]:'';subj.textContent='Subject: '+(s||'…');
    if(init&&store['email-builder'])return;
    const g=k=>picks[k]>-1?P[k][1][picks[k]]:'';
    const lines=[g(1),[g(2),g(3)].filter(Boolean).join(' '),g(4),g(5),g(6),g(7)?g(7)+'\nMireille':''].filter(Boolean);
    body.textContent=lines.join('\n\n');store['email-builder']=body.innerText.trim();persist();
    const n=picks.filter(x=>x>-1).length;msg.textContent=n<8?n+' / 8 parts chosen':'✓ All 8 parts chosen — now personalise it!'}
  lis.onclick=()=>speak(body.innerText);
  copy.onclick=async()=>{const t=subj.textContent+'\n\n'+body.innerText;try{await navigator.clipboard.writeText(t);msg.textContent='Copied ✓'}catch(e){msg.textContent='Select the text and copy it (Ctrl+C).'}};
  use.onclick=()=>{const ta=$('textarea[data-label="Writing task · Request information from a cultural institution"]');if(!ta)return;if(ta.value.trim()&&!confirm('Replace what is already in your writing task?'))return;ta.value=subj.textContent+'\n\n'+body.innerText;ta.dispatchEvent(new Event('change',{bubbles:true}));msg.textContent='✓ Copied into the writing task below — adapt it to the task!';ta.scrollIntoView({behavior:'smooth',block:'center'})};
  load(true);
})();

/* =====================================================================
   5. PROJECT CANVAS → pitch
   ===================================================================== */
(function canvas(){
  const b=$('#l8CanvasGo');if(!b)return;
  b.onclick=()=>{const f=['spark','missing','idea','moment','inclusive','impact'];const starters={spark:'This project matters to me because',missing:'Many people rarely visit museums because',idea:'My project is',moment:'The moment visitors will remember is when',inclusive:'To make it inclusive, I will',impact:'I will know it has worked if'};
    const parts=f.map(k=>{const v=(store['canvas-'+k]||'').trim();return v||('['+starters[k]+' …]')});
    const pitch='Good morning, and thank you for listening. '+parts.join(' ')+' I would be delighted to start with a small pilot and share the results with you.';
    const out=$('#l8CanvasOut');out.replaceChildren(el('small','l8-ptag','YOUR PITCH · ~1 minute'),el('p','',pitch),listenBtn(pitch,'▶ Listen to my pitch'));out.hidden=false;
    const empty=f.filter(k=>!(store['canvas-'+k]||'').trim()).length;if(empty)out.append(el('p','mini','💡 '+empty+' card'+(empty>1?'s are':' is')+' still empty — the [brackets] show what to add.'));else celebrate(out)};
  $$('.l8-cv-ex').forEach(x=>x.onclick=()=>{const box=x.closest('.l8-cvcard').querySelector('[data-l8-key]');if(box.textContent.trim()&&!confirm('Replace your text with the example?'))return;box.textContent=x.dataset.ex;box.dispatchEvent(new Event('input'))});
})();

/* =====================================================================
   6. THE FUNDING PANEL · three judges, six tough questions
   ===================================================================== */
const JUDGES=[{e:'💼',n:'Mrs Laurent',r:'Museum director · worried about money'},{e:'🍎',n:'Mr Dubois',r:'Teacher · thinks about families & schools'},{e:'♿',n:'Ms Okafor',r:'Accessibility officer · checks inclusion'}];
const PANEL=[
 {j:0,q:'Our budget is very limited. Why should we fund your project rather than another exhibition?',o:[
  ['That’s a fair question. I’m not asking for a big investment: I suggest a three-month pilot in one room. As a result, we could test the idea at low cost and use the feedback to decide whether to expand it.',3,'Excellent: you acknowledged the concern, proposed a pilot and showed the impact.'],
  ['Every museum needs this kind of project, so the budget shouldn’t really be a problem.',1,'You ignored her concern. Always acknowledge it first: “That’s a fair question…”'],
  ['Because I think it’s a really nice idea and people will like it.',0,'Too vague: no reason, no evidence, no plan.']]},
 {j:0,q:'How will you know whether it has worked?',o:[
  ['Rather than relying on attendance alone, I would use short feedback cards and a few interviews to check whether visitors understood and enjoyed the experience.',3,'Perfect: “rather than” + two concrete ways to measure success.'],
  ['We could count the number of visitors each day.',1,'Useful, but attendance alone does not show understanding.'],
  ['I’m sure it will work, so we won’t need to measure it.',0,'Never refuse evidence — the panel wants proof.']]},
 {j:1,q:'Children get bored quickly. How will you keep them engaged?',o:[
  ['I would build the visit around a short challenge: children look for three clues in the room, so that they stay active and curious. Each stage lasts no more than ten minutes.',3,'Great: a concrete activity, “so that” + a time limit.'],
  ['Their parents can explain things to them.',1,'You pass the problem to the parents — propose your own solution.'],
  ['Children should learn to be patient in museums.',0,'This sounds judgemental — the panel wants a solution, not a lesson.']]},
 {j:1,q:'Isn’t this too complicated for families with no art background?',o:[
  ['To some extent, yes — that’s exactly why I would use simple language and objects people can touch. Nobody needs prior knowledge: we start with what they can see.',3,'Very convincing: you accepted part of the criticism (“to some extent”) and answered it.'],
  ['They can read the documentation before they come.',1,'Few families will do that — make the visit itself accessible.'],
  ['No, it’s not complicated at all.',0,'Simply denying a concern is not convincing.']]},
 {j:2,q:'How will you make it inclusive for visitors with different needs?',o:[
  ['Provided that we consult visitors with different access needs first, I would offer large-print guides, an audio version and a step-free route. Inclusion would be part of the design, not an extra.',3,'Excellent: a condition (“provided that”), three concrete measures and a strong final sentence.'],
  ['Everybody is welcome, so it is already inclusive.',1,'Being welcome is not the same as being accessible — give concrete measures.'],
  ['We’ll deal with that later if someone asks.',0,'Inclusion must be planned from the start.']]},
 {j:2,q:'What is the main risk of your project?',o:[
  ['A potential drawback is staff time. However, we could train two volunteers, thereby reducing the workload for the team.',3,'Professional and honest: you named the risk and solved it with “thereby”.'],
  ['I don’t really know yet.',1,'Honest, but prepare an answer: every project has a risk.'],
  ['There are no risks.',0,'Every project has risks — saying “none” reduces your credibility.']]}
];
(function panel(){
  const host=$('#l8Panel');if(!host)return;let i=0,stars=0,order=[];
  const judges=el('div','l8-judges');JUDGES.forEach((j,k)=>{const d=el('div','l8-judge');d.dataset.k=k;d.append(el('span','l8-je',j.e),el('b','',j.n),el('small','',j.r),el('span','l8-react',''));judges.append(d)});
  const meter=el('div','l8-fund');meter.innerHTML='<span>💶 Funding</span><div class="l8-fbar"><div></div></div><b>€0</b>';
  const q=el('div','l8-pq');const opts=el('div','l8-popts');const fb=el('div','l8-fb');fb.setAttribute('aria-live','polite');const row=el('div','l8-row');const go=btn('▶ Enter the room','primary');row.append(go);
  host.append(judges,meter,q,opts,fb,row);
  const MAX=PANEL.length*3;
  const paint=()=>{const eur=Math.round(stars/MAX*10000/100)*100;$('.l8-fbar>div',meter).style.width=(100*stars/MAX)+'%';$('b',meter).textContent='€'+eur.toLocaleString('en-GB')+' / €10,000'};
  function start(){i=0;stars=0;order=shuffle(PANEL.map((x,k)=>k));$$('.l8-react',judges).forEach(r=>r.textContent='');paint();ask()}
  function ask(){const p=PANEL[order[i]];$$('.l8-judge',judges).forEach(d=>d.classList.toggle('speaking',+d.dataset.k===p.j));
    q.replaceChildren(el('small','','QUESTION '+(i+1)+' / '+PANEL.length+' · '+JUDGES[p.j].n.toUpperCase()+' ASKS:'),el('p','','“'+p.q+'”'),listenBtn(p.q,'▶ Hear the question'));
    opts.replaceChildren();fb.replaceChildren();row.replaceChildren();
    shuffle(p.o).forEach(([t,s,f])=>{const b=btn(t,'l8-popt');b.onclick=()=>{$$('.l8-popt',opts).forEach(x=>x.disabled=true);stars+=s;b.classList.add(s===3?'ok':s===1?'meh':'no');
      const best=p.o.find(x=>x[1]===3)[0];$$('.l8-popt',opts).forEach(x=>{if(x.textContent===best)x.classList.add('ok')});
      const jd=$$('.l8-judge',judges)[p.j];$('.l8-react',jd).textContent=s===3?'😊 Convinced!':s===1?'🤔 Not sure…':'😒 Not convinced.';
      fb.replaceChildren(el('p',s===3?'good':'bad',('⭐'.repeat(s)||'☆')+'  '+f));if(s<3){const r=el('div','l8-row');r.append(listenBtn(best,'▶ Hear the strongest answer'));fb.append(r)}
      paint();i++;const n=btn(i<PANEL.length?'Next question →':'🏁 Hear the verdict','primary');n.onclick=()=>i<PANEL.length?ask():end();row.append(n);n.focus()};opts.append(b)})}
  function end(){$$('.l8-judge',judges).forEach(d=>d.classList.remove('speaking'));opts.replaceChildren();row.replaceChildren();const pc=stars/MAX;
    q.replaceChildren(el('small','','THE PANEL’S VERDICT'),el('p','',pc>=.8?'🏆 Project funded! The panel is convinced — you defended your idea like a professional.':pc>=.5?'👍 Partly funded. Good ideas — now make every answer as strong as your best one.':'🔁 Not funded yet. Listen to the strongest answers and try again — you will get there!'));
    fb.replaceChildren(el('p','mini','Remember the winning recipe: acknowledge the concern → give a concrete solution → show the impact.'));if(pc>=.8)celebrate(host);
    const again=btn('↺ Pitch again','primary');again.onclick=start;row.append(again)}
  go.onclick=start;paint();q.replaceChildren(el('p','','Three judges will ask you tough questions about your project. Choose the most convincing answer to win funding — up to €10,000!'));
})();
})();
