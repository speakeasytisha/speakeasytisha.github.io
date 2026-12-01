/* Mireille · Lesson 8 — Grammar missions: stepper, badges, games and voice recorder */
(()=>{'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>Array.from(r.querySelectorAll(s));
const KEY='mireille-lesson8-games-v1';
let state={};try{state=JSON.parse(localStorage.getItem(KEY)||'{}')}catch(e){state={}}
const saveState=()=>{try{localStorage.setItem(KEY,JSON.stringify(state))}catch(e){}};
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const shuffleDifferent=a=>{if(a.length<2)return a.slice();let s;let n=0;do{s=shuffle(a);n++}while(s.join('|')===a.join('|')&&n<10);return s};
const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e};
const btn=(text,cls)=>{const b=el('button',cls,text);b.type='button';return b};

function speakEN(t){
  if(!t||!('speechSynthesis' in window))return;
  const accent=($('#accentToggle')?.textContent||'').includes('US')?'en-US':'en-GB';
  speechSynthesis.cancel();
  const u=new SpeechSynthesisUtterance(t);u.lang=accent;u.rate=.86;
  const vs=speechSynthesis.getVoices();
  const v=vs.find(x=>x.lang.toLowerCase()===accent.toLowerCase())||vs.find(x=>x.lang.toLowerCase().startsWith('en'));
  if(v)u.voice=v;speechSynthesis.speak(u);
}

/* ---------- celebration + badges ---------- */
function celebrate(host){
  const box=el('div','confetti');
  const colours=['#7a263a','#c4a36b','#256c56','#e8c58e','#a33a40'];
  for(let i=0;i<26;i++){const c=el('i');c.style.left=(Math.random()*100)+'%';c.style.background=colours[i%colours.length];c.style.animationDelay=(Math.random()*.35)+'s';c.style.transform='rotate('+(Math.random()*360)+'deg)';box.append(c)}
  host.append(box);setTimeout(()=>box.remove(),1900);
}
function win(game,msg){
  const s=$('.g-status',game);s.textContent=msg;s.className='g-status good';
  game.classList.add('won');celebrate(game);
  const step=game.closest('.gstep');
  if(step&&step.dataset.badge){state[step.dataset.badge]=true;saveState();refreshBadges()}
}
function status(game,text,kind){const s=$('.g-status',game);s.textContent=text;s.className='g-status'+(kind?' '+kind:'')}

/* ---------- mission map / stepper ---------- */
const steppers=[];
function refreshBadges(){steppers.forEach(st=>st.refresh())}
$$('.stepper').forEach(root=>{
  const steps=$$(':scope > .gstep',root);if(!steps.length)return;
  const head=el('div','mission-head');
  const title=el('div','mission-title');title.innerHTML='<small>MISSION MAP</small><b></b>';
  const bar=el('div','mission-track');const fill=el('div');bar.append(fill);
  const map=el('div','mission-map');
  const badges=el('div','badge-shelf');
  head.append(title,bar,map,badges);root.prepend(head);
  let current=0;
  const tabs=steps.map((s,i)=>{const b=btn('','mission-tab');b.innerHTML='<span class="m-num">'+(i+1)+'</span><span class="m-label"></span><span class="m-tick">✓</span>';$('.m-label',b).textContent=s.dataset.title;b.onclick=()=>show(i,true);map.append(b);return b});
  const shelfItems=steps.filter(s=>s.dataset.badge).map(s=>{const d=el('div','badge');d.innerHTML='<span class="b-icon"></span><span class="b-name"></span>';$('.b-icon',d).textContent=s.dataset.icon||'★';$('.b-name',d).textContent=s.dataset.badgeName||s.dataset.title;d.title='Win the game in “'+s.dataset.title+'” to earn this badge';d.dataset.badge=s.dataset.badge;badges.append(d);return d});
  const resetBadges=btn('Reset badges','badge-reset');resetBadges.onclick=()=>{steps.forEach(s=>{if(s.dataset.badge)delete state[s.dataset.badge]});saveState();refreshBadges()};badges.append(resetBadges);
  steps.forEach((s,i)=>{
    const nav=el('div','step-nav');
    const prev=btn('← Previous step');prev.disabled=i===0;prev.onclick=()=>show(i-1,true);
    const lbl=el('span','step-count','Step '+(i+1)+' of '+steps.length);
    const next=btn(i===steps.length-1?'Back to step 1 ↺':'Next step →','primary');next.onclick=()=>show(i===steps.length-1?0:i+1,true);
    nav.append(prev,lbl,next);s.append(nav);
  });
  function show(i,scroll){current=i;steps.forEach((s,j)=>s.classList.toggle('active',j===i));tabs.forEach((t,j)=>t.classList.toggle('active',j===i));$('b',title).textContent=steps[i].dataset.title;if(scroll)root.scrollIntoView({behavior:'smooth',block:'start'})}
  function refresh(){let n=0;steps.forEach((s,i)=>{const done=!!(s.dataset.badge&&state[s.dataset.badge]);tabs[i].classList.toggle('done',done);if(done)n++});shelfItems.forEach(d=>d.classList.toggle('earned',!!state[d.dataset.badge]));fill.style.width=(100*n/steps.length)+'%'}
  steppers.push({refresh});show(0,false);refresh();
});

/* ---------- game shell ---------- */
function shell(game,cfg){
  game.replaceChildren();
  const top=el('div','g-top');
  const tag=el('span','g-tag',cfg.tag||'GAME');const h=el('h4','',cfg.title||'');
  top.append(tag,h);game.append(top);
  if(cfg.intro){const p=el('p','g-intro',cfg.intro);game.append(p)}
  if(cfg.introFr){const p=el('p','fr',cfg.introFr);game.append(p)}
  const body=el('div','g-body');game.append(body);
  const st=el('div','g-status');st.setAttribute('aria-live','polite');game.append(st);
  const tools=el('div','g-tools');const again=btn('↺ Play again','g-again');again.onclick=()=>{game.classList.remove('won');build(game)};tools.append(again);game.append(tools);
  return {body,tools};
}

/* 1. Sentence builder */
function tiles(game,cfg){
  const {body,tools}=shell(game,cfg);let idx=0;
  const counter=el('div','g-counter');const prompt=el('p','fr');const line=el('div','g-line');const bank=el('div','g-bank');
  const row=el('div','g-row');const check=btn('Check','primary');const clear=btn('Clear');const listen=btn('▶ Listen');const show=btn('Show answer','g-link');const next=btn('Next sentence →');next.hidden=true;
  row.append(check,clear,listen,show,next);body.append(counter,prompt,line,bank,row);
  function load(){const it=cfg.items[idx];counter.textContent='Sentence '+(idx+1)+' / '+cfg.items.length;prompt.textContent=it.fr||'Build the sentence.';line.replaceChildren();bank.replaceChildren();next.hidden=true;check.disabled=false;status(game,'Tap the words in the right order.');
    shuffleDifferent(it.s.split(' ')).forEach(w=>{const t=btn(w,'tile');t.onclick=()=>{(t.parentElement===bank?line:bank).append(t);line.classList.remove('ok','no')};bank.append(t)})}
  check.onclick=()=>{const it=cfg.items[idx];const got=$$('.tile',line).map(t=>t.textContent).join(' ');
    if(got===it.s){line.classList.add('ok');check.disabled=true;speakEN(it.s);
      if(idx<cfg.items.length-1){status(game,'✓ Perfect! '+(it.why||''),'good');next.hidden=false}else win(game,'🏆 Brilliant — every sentence built correctly!')}
    else{line.classList.add('no');status(game,bank.children.length?'Use all the words, then check again.':'Not quite — look at what follows the connector.','bad')}};
  clear.onclick=()=>{$$('.tile',line).forEach(t=>bank.append(t));line.classList.remove('ok','no')};
  listen.onclick=()=>speakEN(cfg.items[idx].s);
  show.onclick=()=>status(game,'Answer: '+cfg.items[idx].s);
  next.onclick=()=>{idx++;load()};load();
}

/* 2. Sort into two baskets */
function sort(game,cfg){
  const {body}=shell(game,cfg);let selected=null,errors=0;
  const pool=el('div','g-pool');const bins=el('div','g-bins');body.append(pool,bins);
  const binEls=cfg.bins.map((b,i)=>{const d=el('div','g-bin');const h=btn(b,'g-bin-head');const list=el('div','g-bin-list');d.append(h,list);bins.append(d);h.onclick=()=>drop(i);d.onclick=e=>{if(e.target===d||e.target===list)drop(i)};return {d,list}});
  shuffle(cfg.items).forEach(([text,bin])=>{const c=btn(text,'chip');c.dataset.bin=bin;c.onclick=()=>{if(c.parentElement!==pool)return;$$('.chip.sel',pool).forEach(x=>x.classList.remove('sel'));c.classList.add('sel');selected=c;status(game,'Now choose a basket for “'+text+'”.')};pool.append(c)});
  status(game,'Tap a card, then tap the correct basket.');
  function drop(i){if(!selected)return status(game,'First tap a card.');
    if(+selected.dataset.bin===i){selected.classList.remove('sel');selected.classList.add('placed');binEls[i].list.append(selected);selected=null;
      if(!pool.children.length)win(game,errors?'🏆 All sorted! ('+errors+' correction'+(errors>1?'s':'')+')':'🏆 Perfect sort — no mistakes!');else status(game,'✓ Correct!','good')}
    else{errors++;selected.classList.add('shake');const s=selected;setTimeout(()=>s.classList.remove('shake'),500);status(game,'✗ '+(cfg.tip||'Look at what follows: a full clause, or a noun?'),'bad')}}
}

/* 3. Match the halves */
function match(game,cfg){
  const {body}=shell(game,cfg);let left=null,done=0,errors=0;
  const wrap=el('div','g-match');const L=el('div','g-col');const R=el('div','g-col');wrap.append(L,R);body.append(wrap);
  cfg.pairs.forEach((p,i)=>{const b=btn(p[0],'m-card');b.dataset.i=i;b.onclick=()=>{if(b.disabled)return;$$('.m-card.sel',L).forEach(x=>x.classList.remove('sel'));b.classList.add('sel');left=b};L.append(b)});
  shuffleDifferent(cfg.pairs.map((p,i)=>i)).forEach(i=>{const b=btn(cfg.pairs[i][1],'m-card right');b.dataset.i=i;b.onclick=()=>{if(b.disabled)return;if(!left)return status(game,'Start with a card on the left.');
    if(left.dataset.i===b.dataset.i){[left,b].forEach(x=>{x.classList.remove('sel');x.classList.add('matched');x.disabled=true});speakEN(cfg.pairs[i][0]+' '+cfg.pairs[i][1]);left=null;done++;
      if(done===cfg.pairs.length)win(game,errors?'🏆 All pairs matched!':'🏆 Flawless — all pairs matched first time!');else status(game,'✓ Good match!','good')}
    else{errors++;b.classList.add('shake');setTimeout(()=>b.classList.remove('shake'),500);status(game,'✗ Not this one — read both halves aloud.','bad')}};R.append(b)});
  status(game,'Tap a beginning (left), then its ending (right).');
}

/* 4. Beat the clock: correct or incorrect */
function speed(game,cfg){
  const {body}=shell(game,cfg);const secs=cfg.seconds||45;let timer=null,left=secs,i=0,score=0,streak=0,best=0,order=[],log=[];
  const hud=el('div','g-hud');const clock=el('span','g-clock');const pts=el('span','g-pts');const stk=el('span','g-streak');hud.append(clock,pts,stk);
  const card=el('div','g-card','Ready? You have '+secs+' seconds.');const row=el('div','g-row');
  const start=btn('▶ Start','primary');const yes=btn('✓ Correct','g-yes');const no=btn('✗ Incorrect','g-no');yes.hidden=no.hidden=true;row.append(start,yes,no);
  const review=el('div','g-review');body.append(hud,card,row,review);
  const paint=()=>{clock.textContent='⏱ '+left+'s';pts.textContent='Score '+score+'/'+cfg.items.length;stk.textContent=streak>1?'🔥 '+streak+' in a row':''};paint();
  start.onclick=()=>{order=shuffle(cfg.items.map((x,k)=>k));i=0;score=0;streak=0;best=0;left=secs;log=[];review.replaceChildren();start.hidden=true;yes.hidden=no.hidden=false;status(game,'');ask();paint();clearInterval(timer);timer=setInterval(()=>{left--;paint();if(left<=0)end(true)},1000)};
  function ask(){card.textContent=cfg.items[order[i]][0];card.className='g-card'}
  function answer(v){const it=cfg.items[order[i]];const ok=(v===it[1]);if(ok){score++;streak++;best=Math.max(best,streak)}else streak=0;log.push([it,ok]);card.className='g-card '+(ok?'ok':'no');status(game,(ok?'✓ ':'✗ ')+(it[1]?'Correct sentence.':'Incorrect. ')+(it[2]?' '+it[2]:''),ok?'good':'bad');paint();yes.disabled=no.disabled=true;
    setTimeout(()=>{yes.disabled=no.disabled=false;i++;if(i>=order.length)end(false);else ask()},ok?650:1700)}
  yes.onclick=()=>answer(true);no.onclick=()=>answer(false);
  function end(timeout){clearInterval(timer);yes.hidden=no.hidden=true;start.hidden=false;start.textContent='▶ Try again';
    card.textContent=(timeout?'⏱ Time is up! ':'Finished! ')+'You scored '+score+' / '+cfg.items.length+(best>2?' · best streak '+best:'');
    const need=Math.ceil(cfg.items.length*.7);
    if(score>=need)win(game,'🏆 Great speed and accuracy!');else status(game,'You need '+need+' to win the badge. Read the review, then try again!','bad');
    const ul=el('ul');cfg.items.forEach(it=>{const li=el('li','',(it[1]?'✓ ':'✗ ')+it[0]+(it[2]?' — '+it[2]:''));li.className=it[1]?'good':'bad';ul.append(li)});review.replaceChildren(el('b','','Review'),ul)}
}

/* 5. Memory pairs */
function memory(game,cfg){
  const {body}=shell(game,cfg);let open=[],found=0,moves=0,lock=false;
  const hud=el('div','g-hud');const mv=el('span','g-pts');hud.append(mv);const grid=el('div','g-memory');body.append(hud,grid);
  const paint=()=>mv.textContent='Moves: '+moves+' · Pairs: '+found+'/'+cfg.pairs.length;paint();
  const cards=shuffle(cfg.pairs.flatMap((p,i)=>[[p[0],i,'en'],[p[1],i,'fr']]));
  cards.forEach(([t,i,lang])=>{const c=btn('','mem');c.dataset.i=i;c.innerHTML='<span class="mem-back">✧</span><span class="mem-face"></span>';$('.mem-face',c).textContent=t;c.classList.add(lang);
    c.onclick=()=>{if(lock||c.classList.contains('flip'))return;c.classList.add('flip');if(lang==='en')speakEN(t);open.push(c);
      if(open.length===2){moves++;lock=true;const [a,b]=open;
        if(a.dataset.i===b.dataset.i){setTimeout(()=>{a.classList.add('got');b.classList.add('got');open=[];lock=false;found++;paint();if(found===cfg.pairs.length)win(game,'🏆 Memory master — '+moves+' moves!');else status(game,'✓ Pair found!','good')},350)}
        else setTimeout(()=>{a.classList.remove('flip');b.classList.remove('flip');open=[];lock=false;paint();status(game,'Not a pair — try to remember where they are!')},950)}};grid.append(c)});
  status(game,'Find each English expression and its French meaning.');
}

/* 6. Chain reaction: put the steps in order */
function order(game,cfg){
  const {body}=shell(game,cfg);let set=0,nextIdx=0;
  const counter=el('div','g-counter');const chain=el('div','g-chain');const pile=el('div','g-pile');body.append(counter,chain,pile);
  function load(){const s=cfg.sets[set];counter.textContent='Chain '+(set+1)+' / '+cfg.sets.length;chain.replaceChildren();pile.replaceChildren();nextIdx=0;status(game,'Tap the sentences in logical order: cause → action → result.');
    shuffleDifferent(s.map((t,k)=>k)).forEach(k=>{const b=btn(s[k],'o-card');b.onclick=()=>{if(k===nextIdx){const n=el('div','o-link');n.innerHTML='<span class="o-num">'+(k+1)+'</span>';n.append(document.createTextNode(s[k]));chain.append(n);b.remove();nextIdx++;
      if(nextIdx===s.length){speakEN(s.join(' '));if(set<cfg.sets.length-1){status(game,'✓ Chain complete!','good');const nx=btn('Next chain →','primary');nx.onclick=()=>{set++;load()};pile.append(nx)}else win(game,'🏆 Every chain is logical — well reasoned!')}else status(game,'✓ Yes!','good')}
      else{b.classList.add('shake');setTimeout(()=>b.classList.remove('shake'),500);status(game,'✗ Not yet. '+(cfg.tip||'Which sentence comes first logically?'),'bad')}};pile.append(b)})}
  load();
}

/* 7. Error hunt: tap the wrong word */
function errorhunt(game,cfg){
  const {body}=shell(game,cfg);let idx=0,errors=0;
  const counter=el('div','g-counter');const sent=el('div','g-sentence');const fix=el('div','g-fix');const row=el('div','g-row');const show=btn('Show answer','g-link');const next=btn('Next sentence →');next.hidden=true;row.append(show,next);body.append(counter,sent,fix,row);
  function load(){const it=cfg.items[idx];counter.textContent='Sentence '+(idx+1)+' / '+cfg.items.length;sent.replaceChildren();fix.textContent='';next.hidden=true;status(game,'🔎 One word is wrong. Tap it!');
    let solved=false;
    it.s.split(' ').forEach((w,k)=>{const b=btn(w,'word');b.onclick=()=>{if(solved)return;if(k===it.wrong){solved=true;b.classList.add('caught');fix.replaceChildren(el('p','','✎ '+it.fix));if(it.correct)fix.append(el('p','g-correct','✓ '+it.correct));speakEN(it.correct||'');
      if(idx<cfg.items.length-1){status(game,'✓ Caught it!','good');next.hidden=false}else win(game,errors?'🏆 All mistakes found!':'🏆 Eagle eye — no wrong guesses!')}
      else{errors++;b.classList.add('shake');setTimeout(()=>b.classList.remove('shake'),500);status(game,'That word is fine. Look again!','bad')}};sent.append(b,' ')})}
  show.onclick=()=>{const it=cfg.items[idx];status(game,'Answer: “'+it.s.split(' ')[it.wrong]+'” → '+it.fix)};
  next.onclick=()=>{idx++;load()};load();
}

/* 8. Quiz show with lives */
function quizshow(game,cfg){
  const {body}=shell(game,cfg);let lives=3,i=0,points=0,streak=0,order=[];
  const hud=el('div','g-hud');const hearts=el('span','g-hearts');const pts=el('span','g-pts');const stk=el('span','g-streak');hud.append(hearts,pts,stk);
  const card=el('div','g-card','Answer as many as you can. You have 3 lives — streaks earn bonus points!');const opts=el('div','g-row g-opts');const start=btn('▶ Start the show','primary');opts.append(start);body.append(hud,card,opts);
  const paint=()=>{hearts.textContent='❤'.repeat(lives)+'♡'.repeat(3-lives);pts.textContent=points+' pts · Q '+Math.min(i+1,cfg.items.length)+'/'+cfg.items.length;stk.textContent=streak>1?'🔥 ×'+streak:''};paint();
  start.onclick=begin;
  function begin(){lives=3;i=0;points=0;streak=0;order=shuffle(cfg.items.map((x,k)=>k));status(game,'');ask()}
  function ask(){paint();const it=cfg.items[order[i]];card.textContent=it[0];card.className='g-card';opts.replaceChildren();
    shuffle(it[1].map((o,k)=>k)).forEach(k=>{const b=btn(it[1][k],'g-opt');b.onclick=()=>{$$('.g-opt',opts).forEach(x=>x.disabled=true);const ok=k===it[2];
      if(ok){streak++;points+=10+(streak>1?5*(streak-1):0);b.classList.add('ok');card.className='g-card ok';status(game,'✓ '+(streak>2?'On fire! ':'')+(it[3]||''),'good');speakEN(it[0].replace(/_{2,}/,it[1][it[2]]))}
      else{lives--;streak=0;b.classList.add('no');$$('.g-opt',opts).find(x=>x.textContent===it[1][it[2]])?.classList.add('ok');card.className='g-card no';status(game,'✗ Answer: '+it[1][it[2]]+'. '+(it[3]||''),'bad')}
      paint();setTimeout(()=>{if(lives<=0){card.textContent='Game over — '+points+' points. Read the rule again and have another go!';opts.replaceChildren();const r=btn('↺ Try again','primary');r.onclick=begin;opts.append(r)}else{i++;if(i>=order.length){card.textContent='🎉 Show complete — '+points+' points with '+lives+' '+(lives>1?'lives':'life')+' left!';opts.replaceChildren();win(game,'🏆 Champion of the show!')}else ask()}},ok?900:2000)};opts.append(b)})}
}

const engines={tiles,sort,match,speed,memory,order,errorhunt,quizshow};
function build(game){let cfg;try{cfg=JSON.parse(game.dataset.config)}catch(e){game.textContent='Game data error';return}(engines[game.dataset.game]||(()=>{}))(game,cfg)}
$$('.game[data-game]').forEach(build);

/* ---------- voice recorder (no autoplay) ---------- */
$$('.recorder').forEach(box=>{
  const label=box.dataset.label||'my-answer';
  const rec=btn('● Record','rec-btn');const stop=btn('■ Stop');const dl=el('a','rec-dl','⬇ Download');const msg=el('span','mini');const audio=el('audio');audio.controls=true;audio.hidden=true;
  stop.disabled=true;dl.hidden=true;box.append(el('b','','🎙 Record yourself '),rec,stop,dl,msg,audio);
  if(!(navigator.mediaDevices&&window.MediaRecorder)){rec.disabled=true;msg.textContent='Recording is not supported in this browser — try Chrome or Safari.';return}
  let mr=null,chunks=[],stream=null,t0=0,tick=null;
  rec.onclick=async()=>{try{stream=await navigator.mediaDevices.getUserMedia({audio:true})}catch(e){msg.textContent='Please allow microphone access to record.';return}
    chunks=[];mr=new MediaRecorder(stream);mr.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};
    mr.onstop=()=>{const type=mr.mimeType||'audio/webm';const blob=new Blob(chunks,{type});const url=URL.createObjectURL(blob);audio.src=url;audio.hidden=false;dl.href=url;dl.download='Mireille_'+label.replace(/[^a-z0-9]+/gi,'_')+(type.includes('mp4')?'.m4a':'.webm');dl.hidden=false;stream.getTracks().forEach(t=>t.stop());clearInterval(tick);msg.textContent='Listen back and compare with the models.'};
    mr.start();t0=Date.now();rec.disabled=true;stop.disabled=false;box.classList.add('recording');tick=setInterval(()=>{msg.textContent='Recording… '+Math.round((Date.now()-t0)/1000)+'s'},500)};
  stop.onclick=()=>{if(mr&&mr.state!=='inactive')mr.stop();rec.disabled=false;stop.disabled=true;box.classList.remove('recording')};
});
})();
