/* Verb Mania · Kitchen Rush — engine */
(function(){
'use strict';
const $=s=>document.querySelector(s);
const el=(t,c,html)=>{const x=document.createElement(t);if(c)x.className=c;if(html!==undefined)x.innerHTML=html;return x};
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const store={get(k,d){try{const v=localStorage.getItem('verbmania2-'+k);return v===null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem('verbmania2-'+k,JSON.stringify(v))}catch(e){}}};
function shuffle(a){a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const ST={};STATIONS.forEach(s=>ST[s.key]=s);
const colorOf=ch=>ST[ch.st].color;

/* ---------- answer normalising (contractions) ---------- */
function variants(s){
  let b=s.toLowerCase().replace(/[’‘`]/g,"'").replace(/…/g,' ').replace(/[.,?!;:“”"]/g,' ');
  b=b.replace(/\bwon't\b/g,'will not').replace(/\bcan't\b/g,'can not').replace(/\bcannot\b/g,'can not').replace(/\bshan't\b/g,'shall not').replace(/(\w+)n't\b/g,'$1 not');
  b=b.replace(/'m\b/g,' am').replace(/'re\b/g,' are').replace(/'ve\b/g,' have').replace(/'ll\b/g,' will');
  const out=new Set();
  [['is','would'],['has','had']].forEach(([s1,d1])=>{out.add(b.replace(/(\w)'s\b/g,'$1 '+s1).replace(/'d\b/g,' '+d1).replace(/\s+/g,' ').trim())});
  return out;
}
function same(a,b){const A=variants(a),B=variants(b);for(const x of A)if(B.has(x))return true;return false}

/* ---------- speech ---------- */
function speak(t){
  if(!('speechSynthesis' in window)){alert('Audio is not available in this browser.');return}
  speechSynthesis.cancel();
  const u=new SpeechSynthesisUtterance(String(t).replace(/___/g,'blank'));
  u.lang=$('#accent').value;u.rate=.95;
  const vs=speechSynthesis.getVoices();
  u.voice=vs.find(v=>v.lang===u.lang)||vs.find(v=>v.lang.replace('_','-')===u.lang)||vs.find(v=>/^en/i.test(v.lang))||null;
  speechSynthesis.speak(u);
}
if('speechSynthesis' in window)speechSynthesis.getVoices();

/* ---------- colour highlighting ---------- */
const sigSrc=[...SIGNALS].sort((a,b)=>b.length-a.length).map(s=>/[\\(]/.test(s)?s:s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'));
const SIGRX=new RegExp('(?<![A-Za-z’\'])(?:'+sigSrc.join('|')+')(?![A-Za-z])','gi');
const ING_EX=new Set(['thing','something','anything','nothing','everything','morning','evening','during','ceiling','string','spring','bring','catering','wedding','pudding','sibling','king','ring','sing','wing','building']);
const ED_EX=/(eed|hundred)$/i;
const GR=/\b([A-Za-z]+?)(n[’']t)\b|\b(I|you|we|they|he|she|it|that|there|what|who|where|here)([’'](?:m|s|re|ve|d|ll))(?![A-Za-z])|\b(going to|am|is|are|was|were|be|been|being|do|does|did|have|has|had|will|would|shall|should|could|might|must|can)\b|\b(not)\b|\b([A-Za-z]{2,}?)(ing)\b|\b([A-Za-z]{2,}?)(ed)\b/gi;
function hl(text,opt){
  opt=opt||{};let s=esc(text);const keep=[];
  if(opt.sig!==false)s=s.replace(SIGRX,m=>{keep.push(m);return '\u0001'+(keep.length-1)+'\u0002'});
  if(opt.gram!==false)s=s.replace(GR,(m,a1,a2,p1,p2,aux,neg,i1,i2,e1,e2)=>{
    if(a1)return '<b class="aux">'+a1+'</b><b class="neg">'+a2+'</b>';
    if(p1)return p1+'<b class="aux">'+p2+'</b>';
    if(aux)return '<b class="aux">'+aux+'</b>';
    if(neg)return '<b class="neg">'+neg+'</b>';
    if(i1){const w=(i1+i2).toLowerCase();return(ING_EX.has(w)||w.length<5)?m:i1+'<u class="end">'+i2+'</u>'}
    if(e1){const w=(e1+e2);return(ED_EX.test(w)||w.length<4)?m:e1+'<u class="end">'+e2+'</u>'}
    return m});
  s=s.replace(/___/g,'<span class="blank">____</span>');
  return s.replace(/\u0001(\d+)\u0002/g,(m,i)=>'<mark class="sig">'+esc(keep[+i])+'</mark>');
}
function filled(p,a){
  const parts=a.split(/\s\/\s|\s…\s/);const n=(p.match(/___/g)||[]).length;let i=0;
  if(n!==parts.length)return p.replace('___','⟦'+a+'⟧');
  return p.replace(/___/g,()=>'⟦'+parts[i++]+'⟧');
}
function hlFilled(p,a){return hl(filled(p,a)).replace(/⟦/g,'<span class="answer-in">').replace(/⟧/g,'</span>')}

/* ---------- timelines ---------- */
function timeline(type,c){
  if(!type)return '';
  const X=(x,y=60,s=11)=>`<path d="M${x-s} ${y-s}L${x+s} ${y+s}M${x+s} ${y-s}L${x-s} ${y+s}" stroke="${c}" stroke-width="5" stroke-linecap="round"/>`;
  const wave=(x1,x2,y=60)=>{let d=`M${x1} ${y}`;for(let x=x1;x<x2;x+=20)d+=` q5 -14 10 0 q5 14 10 0`;return `<path d="${d}" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round"/>`};
  const lab=(x,t,y=100,col='#617083')=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="13" font-weight="800" fill="${col}">${t}</text>`;
  const flag=(x,t)=>`<path d="M${x} 20V75" stroke="#172033" stroke-width="3"/><path d="M${x} 20h34l-8 9 8 9h-34z" fill="#f4b63f"/>${lab(x,t,100,'#172033')}`;
  const anchor=(x,t)=>`<path d="M${x} 30V90" stroke="#9aa6b5" stroke-width="3" stroke-dasharray="5 5"/>${lab(x,t,104,'#172033')}`;
  let g='';
  switch(type){
    case'routine':[110,170,230,290,370,430,490].forEach(x=>g+=X(x,60,7));g+=lab(300,'again and again → habit',22,c);break;
    case'now-wave':g+=wave(260,400);g+=lab(330,'in progress now',22,c);break;
    case'past-dot':g+=X(160);g+=lab(160,'finished',22,c);break;
    case'past-wave':g+=wave(90,250);g+=`<path d="M190 18l-10 22h12l-10 24" fill="none" stroke="#c94747" stroke-width="4" stroke-linejoin="round"/>`+lab(110,'in progress…',22,c)+lab(232,'interrupted!',22,'#c94747');break;
    case'to-now':g+=X(130,60,8)+X(200,60,8)+`<path d="M200 50 Q265 8 324 46" fill="none" stroke="${c}" stroke-width="3" stroke-dasharray="6 5"/><circle cx="330" cy="60" r="12" fill="${c}"/>`+lab(200,'past action…',22,c)+lab(400,'…result NOW',22,c);break;
    case'to-now-wave':g+=wave(140,330)+`<circle cx="330" cy="60" r="9" fill="${c}"/>`+lab(235,'started → still going',22,c);break;
    case'pastperf':g+=X(110)+lab(110,'① earlier',22,c)+anchor(240,'② past moment');break;
    case'pastperf-wave':g+=wave(70,240)+lab(150,'duration before…',22,c)+anchor(240,'past moment');break;
    case'future-dot':g+=X(480)+lab(480,'future',22,c);break;
    case'future-wave':g+=wave(420,540)+anchor(480,'tomorrow at 6')+lab(480,'in progress then',22,c);break;
    case'deadline':g+=X(420)+lab(420,'done',22,c)+flag(500,'by Friday');break;
    case'deadline-wave':g+=wave(250,500)+lab(370,'duration up to…',22,c)+flag(500,'by June');break;
    case'intention':g+=`<circle cx="330" cy="60" r="8" fill="#172033"/>`+lab(330,'decided / evidence',22,'#172033')+`<path d="M338 56 Q410 10 470 50" fill="none" stroke="${c}" stroke-width="4" marker-end="url(#arr)"/>`+X(482);break;
  }
  return `<svg class="tl-svg" viewBox="0 0 600 112" role="img" aria-label="Timeline"><defs><marker id="arr" markerWidth="10" markerHeight="10" refX="6" refY="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="${c}"/></marker></defs>
  <path d="M30 60H566" stroke="#c9d4e2" stroke-width="4"/><path d="M558 52l12 8-12 8" fill="none" stroke="#c9d4e2" stroke-width="4"/>
  <path d="M330 40V80" stroke="#172033" stroke-width="3"/>${lab(60,'PAST',100)}${type.startsWith('pastperf')?'':lab(330,'NOW',100,'#172033')}${type.startsWith('pastperf')?lab(330,'NOW',100,'#172033'):''}${lab(545,'FUTURE',100)}${g}</svg>`;
}

/* ---------- recipe chips ---------- */
function recipe(r){
  if(!r)return '';
  const chip=t=>{let c='aux';if(t==='S'){return '<span class="chip subj">Subject</span>'}
    if(t==='?')return '<span class="chip q">?</span>'; if(t===',')return '<span class="chip plain">,</span>';
    if(/not|n’t|won’t/.test(t))c='neg';else if(/^V|past|present|Object/.test(t))c='verb';else if(/^(If|Unless|What|you|do|if)$/.test(t))c='plain';
    return `<span class="chip ${c}">${esc(t)}</span>`};
  return ['aff','neg','q'].map((k,i)=>`<div class="recipe-line"><span class="rl">${['✅ Affirmative','⛔ Negative','❓ Question'][i]}</span>${r[k].split('|').map(chip).join('<i>+</i>')}</div>`).join('');
}

/* ---------- state & points ---------- */
let mastered=store.get('mastered',{});let points=store.get('points',0);
const RANKS=[[0,'🥄','Commis'],[300,'🔪','Chef de partie'],[1000,'🍳','Sous-chef'],[2500,'👨‍🍳','Head chef'],[5000,'⭐','Michelin chef']];
chapters.forEach(ch=>ch._qs=(ch.forms?drills(ch.forms):[]).concat(ch.qs));
const TOTAL=chapters.reduce((n,c)=>n+c._qs.length,0);
function addPoints(n){points+=n;store.set('points',points);updateRank(n)}
function updateRank(gain){
  let r=RANKS[0],next=null;for(let i=0;i<RANKS.length;i++){if(points>=RANKS[i][0]){r=RANKS[i];next=RANKS[i+1]||null}}
  $('#rankName').textContent=r[1]+' '+r[2];$('#rankPts').textContent=points+' pts';
  $('#rankBar').style.width=next?Math.min(100,100*(points-r[0])/(next[0]-r[0]))+'%':'100%';
  $('#ptsBig').textContent=points;$('#rankBig').textContent=r[1];$('#rankBigName').textContent=r[2]+(next?' · next: '+next[2]+' at '+next[0]:' · top rank!');
  const prev=store.get('rankIdx',0),idx=RANKS.indexOf(r);
  if(gain&&idx>prev){toast(`🎉 Promotion! You are now ${r[1]} ${r[2]}!`)}
  store.set('rankIdx',idx);
}
function toast(msg){const t=el('div','toast',msg);document.body.append(t);setTimeout(()=>t.classList.add('show'),20);setTimeout(()=>{t.classList.remove('show');setTimeout(()=>t.remove(),400)},3200)}
function master(key){if(!mastered[key]){mastered[key]=true;store.set('mastered',mastered);addPoints(5);updateProgress()}}
function chDone(ch){return ch._qs.filter((_,j)=>mastered[ch.k+':'+j]).length}
function updateProgress(){
  const n=Object.keys(mastered).filter(k=>mastered[k]).length;
  $('#score').textContent=n+' / '+TOTAL;$('#pct').textContent=Math.round(100*n/TOTAL)+'%';
  document.querySelectorAll('[data-chprog]').forEach(b=>{const ch=chapters.find(c=>c.k===b.dataset.chprog);const d=chDone(ch);b.querySelector('.cnt').textContent=d+'/'+ch._qs.length;b.classList.toggle('done',d===ch._qs.length)});
  document.querySelectorAll('[data-stprog]').forEach(b=>{const cs=chapters.filter(c=>c.st===b.dataset.stprog);const t=cs.reduce((s,c)=>s+c._qs.length,0),d=cs.reduce((s,c)=>s+chDone(c),0);b.style.width=(100*d/t)+'%'});
}

/* ---------- exercise widgets ---------- */
function btn(txt,fn,cls){const b=el('button',cls||'btn line small',txt);b.type='button';b.onclick=fn;return b}
function shake(x){x.classList.remove('shake');void x.offsetWidth;x.classList.add('shake')}
function exercise(ch,q,j,num){
  const key=ch.k+':'+j,box=el('div','exercise k-'+q.k);let revealed=false;
  const head=el('div','ex-head',`<span class="qnum">${num}</span><p class="prompt">${hl(q.p)}</p>`+(mastered[key]?'<span class="badge-ok">✓ mastered</span>':''));
  box.append(head);
  const fb=el('p','feedback');fb.setAttribute('aria-live','polite');
  const hint=el('div','hint-box');hint.hidden=true;
  const full=q.k==='spot'?q.fix:(/___/.test(q.p)?filled(q.p,q.a).replace(/[⟦⟧]/g,''):q.a);
  function good(extra){fb.className='feedback good';fb.innerHTML='✅ Correct! '+(extra||'')+(revealed?' <em>(practice — answer was shown)</em>':'');if(!revealed)master(key)}
  function bad(msg,target){fb.className='feedback bad';fb.innerHTML='❌ '+msg;shake(target||box)}
  if(q.k==='choice'){
    const opts=el('div','choices');
    shuffle(q.opts).forEach(v=>{const b=btn(v,()=>{
      if(v===q.a){[...opts.children].forEach(x=>{x.disabled=true});b.classList.add('right');head.querySelector('.prompt').innerHTML=hlFilled(q.p,q.a);good('<span class="why">💡 '+esc(q.h)+'</span>')}
      else{b.classList.add('wrong');bad('Not quite — look at the clue in yellow and try again.',b)}
    },'opt');opts.append(b)});
    box.append(opts);
  }else if(q.k==='fill'){
    const row=el('div','fill-row');const inp=el('input');inp.placeholder='Type your answer…';inp.setAttribute('aria-label',q.p);inp.autocomplete='off';inp.spellcheck=false;
    const ok=v=>same(v,q.a)||(q.alt||[]).some(a=>same(v,a));
    const check=()=>{if(!inp.value.trim())return;if(ok(inp.value)){inp.classList.add('right');inp.classList.remove('wrong');head.querySelector('.prompt').innerHTML=hlFilled(q.p,q.a);good('<span class="why">💡 '+esc(q.h)+'</span>')}else{inp.classList.add('wrong');bad('Not yet. 💡 '+esc(q.h),inp)}};
    inp.addEventListener('keydown',e=>{if(e.key==='Enter')check()});
    inp.addEventListener('input',()=>{inp.classList.remove('wrong');if(ok(inp.value))check()});
    row.append(inp,btn('Check',check,'btn gold small'));box.append(row);
  }else if(q.k==='order'){
    const words=q.a.split(' ');let items=shuffle(words.map((w,i)=>({w,i})));if(items.every((a,i)=>a.i===i))items.reverse();
    const pool=el('div','pool'),drop=el('div','dropzone');let chosen=[];
    const draw=()=>{pool.innerHTML='';drop.innerHTML='';
      items.filter(x=>!chosen.includes(x.i)).forEach(x=>{const b=btn(x.w,()=>add(x.i),'word');b.draggable=true;b.ondragstart=e=>e.dataTransfer.setData('text/plain',String(x.i));pool.append(b)});
      chosen.forEach(i=>drop.append(btn(words[i],()=>{chosen=chosen.filter(x=>x!==i);fb.textContent='';draw()},'word placed')));
      if(!chosen.length)drop.append(el('span','fine','👉 Click or drag the words here'))};
    const add=i=>{if(chosen.includes(i))return;chosen.push(i);draw();
      const ok=chosen.every((v,k)=>words[v].toLowerCase()===words[k].toLowerCase());
      if(chosen.length===words.length&&ok){head.querySelector('.prompt').innerHTML=esc(q.p)+'<br><span class="answer-in">'+hl(q.a)+'</span>';good('<span class="why">💡 '+esc(q.h)+'</span>')}
      else if(ok){fb.className='feedback good';fb.textContent='👍 Correct so far…'}
      else bad('Check the word order — click a placed word to remove it.',drop)};
    drop.ondragover=e=>e.preventDefault();drop.ondrop=e=>{e.preventDefault();add(+e.dataTransfer.getData('text/plain'))};
    draw();box.append(pool,drop,btn('↺ Clear',()=>{chosen=[];fb.textContent='';draw()}));
  }else if(q.k==='spot'){
    const line=el('div','spot-line');let done=false;
    q.s.split(' ').forEach(w=>{const clean=w.toLowerCase().replace(/[.,!?;:]/g,'');const b=btn(w,()=>{
      if(done)return;
      if(q.bad.includes(clean)){done=true;[...line.children].forEach(x=>{if(q.bad.includes(x.textContent.toLowerCase().replace(/[.,!?;:]/g,'')))x.classList.add('found')});good('Well spotted! <span class="answer-in">'+hl(q.fix)+'</span> <span class="why">💡 '+esc(q.h)+'</span>')}
      else{b.classList.add('ok-word');bad('This word is fine — look again.',b)}
    },'sword');line.append(b)});
    box.append(line);
  }
  const acts=el('div','ex-actions');
  acts.append(btn('💡 Hint',()=>{hint.hidden=!hint.hidden;hint.innerHTML=esc(q.h)||'Find the clue in yellow first!'},'btn hint small'),
    btn('👁 Show answer',()=>{revealed=true;hint.hidden=false;hint.innerHTML='Model answer: <span class="answer-in">'+hl(full)+'</span>'}),
    btn('▶ Listen',()=>speak(full),'btn listen small'));
  box.append(acts,hint,fb);
  return box;
}

/* ---------- chapter page ---------- */
let idx=store.get('idx',0);if(idx>=chapters.length)idx=0;
function renderStations(){
  const tabs=$('#stationTabs');tabs.innerHTML='';
  STATIONS.forEach(s=>{const b=btn(s.icon+' '+s.name,()=>{render(chapters.findIndex(c=>c.st===s.key),true)},'st-tab');b.dataset.st=s.key;b.style.setProperty('--sc',s.color);tabs.append(b)});
}
function render(i,scroll){
  idx=Math.max(0,Math.min(chapters.length-1,i));store.set('idx',idx);
  const ch=chapters[idx],s=ST[ch.st],root=$('#content');
  document.querySelectorAll('.st-tab').forEach(b=>b.classList.toggle('active',b.dataset.st===ch.st));
  const pills=$('#chapterPills');pills.innerHTML='';
  chapters.forEach((c,ci)=>{if(c.st!==ch.st)return;const b=btn(`${c.short} <span class="cnt"></span>`,()=>render(ci,true),'ch-pill'+(ci===idx?' active':''));b.dataset.chprog=c.k;b.style.setProperty('--sc',s.color);pills.append(b)});
  root.innerHTML='';root.style.setProperty('--tc',s.color);root.style.setProperty('--ts',s.soft);
  const n=chapters.filter(c=>c.st===ch.st).indexOf(ch)+1;
  root.append(el('div','ch-banner',`<div><div class="ch-kicker">${s.icon} ${esc(s.name)} · ${esc(s.sub)} · chapter ${idx+1}/${chapters.length}</div><h2>${esc(ch.t)}</h2></div><span class="lvl">${esc(ch.lvl)}</span>`));
  const grid=el('div','rule-grid');
  grid.append(el('article','card use'+(ch.kw?'':' wide'),`<h3>🎯 When do I use it?</h3><p class="big">${hl(ch.use,{gram:false})}</p><p class="fr">🇫🇷 ${esc(ch.fr)}</p>`));
  if(ch.kw)grid.append(el('article','card',`<h3>🔎 Clues to listen for</h3><div class="kw">${ch.kw.map(k=>`<span><mark class="sig">${esc(k[0])}</mark><small class="fr">${esc(k[1])}</small></span>`).join('')}</div>`));
  if(ch.vs)grid.append(el('article','card vs',`<h3>⚖️ How to decide</h3><div class="vs-grid">${ch.vs.map(v=>`<div><b>${esc(v[0])}</b><p>${hl(v[1])}</p></div>`).join('')}</div>`));
  if(ch.recipe)grid.append(el('article','card recipe',`<h3>🧑‍🍳 The recipe</h3>${recipe(ch.recipe)}`));
  if(ch.warn)grid.append(el('article','card warn',`<h3>⚠️ Watch out!</h3><p>${hl(ch.warn)}</p>`));
  root.append(grid);
  if(ch.tl)root.append(el('div','timeline',timeline(ch.tl,s.color)));
  const ex=el('div','models');ex.append(el('h3','','🍽️ Model sentences — read, listen, notice the colours'));
  ch.ex.forEach(([en,fr])=>{const r=el('div','model-row',`<p class="en">${hl(en)}</p><p class="fr">${esc(fr)}</p>`);r.prepend(btn('▶',()=>speak(en),'btn listen round'));ex.append(r)});
  root.append(ex);
  if(ch.forms){const t=el('div','forms');const lab=['I ✅','I ⛔','I ❓','he ✅','he ⛔','he ❓'];
    ch.forms.forEach((f,k)=>{const a=el('div','form',`<small>${lab[k]}</small><p>${hl(f)}</p>`);a.append(btn('▶',()=>speak(f),'btn listen round'));t.append(a)});
    root.append(el('h3','sub','📐 The conjugation card'),t)}
  const groups=[['drill','🧱 Step 1 · Build the forms'],['choice','🎯 Step 2 · Choose the right tense'],['write','✍️ Step 3 · Write it & build it'],['spot','🔍 Step 4 · Spot the mistake']];
  const nDrill=ch.forms?5:0;const cat=(q,j)=>j<nDrill?'drill':q.k==='choice'?'choice':q.k==='spot'?'spot':'write';
  let num=0;
  groups.forEach(([g,title])=>{const list=ch._qs.map((q,j)=>[q,j]).filter(([q,j])=>cat(q,j)===g);if(!list.length)return;
    const sec=el('div','step');sec.append(el('h3','step-title',title+` <small>(${list.length})</small>`));
    list.forEach(([q,j])=>sec.append(exercise(ch,q,j,++num)));root.append(sec)});
  root.append(chapterGames(ch));
  root.append(btn('↺ Reset this chapter',()=>{if(confirm('Reset this chapter?')){ch._qs.forEach((_,j)=>delete mastered[ch.k+':'+j]);store.set('mastered',mastered);render(idx)}},'btn line small'));
  $('#prev').disabled=idx===0;$('#next').disabled=idx===chapters.length-1;
  updateProgress();
  if(scroll)$('#lesson').scrollIntoView({behavior:'smooth'});
}

/* ---------- game data builders ---------- */
const tenseCh=chapters.filter(c=>c.clues);
function clueItems(pool){const out=[];pool.forEach(c=>c.clues.forEach(cl=>out.push({c,cl})));return out}
function optsFor(c,pool,n){const others=shuffle(pool.filter(x=>x!==c)).slice(0,n-1);return shuffle([c,...others])}
function mkClue(pool,n){return shuffle(clueItems(pool)).map(({c,cl})=>{const o=optsFor(c,pool,Math.min(n,pool.length));return{prompt:`<div class="clue-ticket">🧾 <mark class="sig">${esc(cl)}</mark></div><p class="game-q">Which tense does this clue call for?</p>`,options:o.map(x=>x.short),answer:c.short,explain:`${c.short}: ${c.use}`,color:colorOf(c)}})}
function mkListen(pool){const out=[];pool.forEach(c=>(c.ls||[]).forEach(s=>out.push({c,s})));return shuffle(out).map(({c,s})=>{const o=optsFor(c,pool,4);return{audio:s,prompt:'<p class="game-q">Press ▶, listen carefully (contractions!) and choose the tense you hear.</p>',options:o.map(x=>x.short),answer:c.short,explain:`<span class="answer-in">${hl(s)}</span> → ${esc(c.short)}`,color:colorOf(c)}})}
function choiceQs(chs){const out=[];chs.forEach(c=>c._qs.forEach(q=>{if(q.k==='choice'&&/___/.test(q.p))out.push({c,q})}));return out}
function mkRush(chs){return shuffle(choiceQs(chs)).map(({c,q})=>({prompt:`<p class="game-sentence">${hl(q.p)}</p>`,options:shuffle(q.opts),answer:q.a,explain:`<span class="answer-in">${hlFilled(q.p,q.a)}</span> — ${esc(q.h)}`,color:colorOf(c)}))}
function mkQuick(c){const out=c._qs.filter(q=>q.k==='choice').map(q=>({prompt:`<p class="game-sentence">${hl(q.p)}</p>`,options:shuffle(q.opts),answer:q.a,explain:/___/.test(q.p)?`<span class="answer-in">${hlFilled(q.p,q.a)}</span> — ${esc(q.h)}`:esc(q.a+' — '+q.h),color:colorOf(c)}));return shuffle(out)}
function mkError(chs){const out=[];chs.forEach(c=>c._qs.forEach(q=>{if(q.k==='spot'){out.push({s:q.s,ok:false,q,c});out.push({s:q.fix,ok:true,q,c})}}));
  return shuffle(out).map(x=>({prompt:`<p class="game-sentence">${hl(x.s,{gram:false})}</p><p class="game-q">Is this sentence correct?</p>`,options:['✅ Correct','❌ Mistake'],answer:x.ok?'✅ Correct':'❌ Mistake',explain:`<span class="answer-in">${hl(x.q.fix)}</span> — ${esc(x.q.h)}`,color:colorOf(x.c)}))}

/* ---------- timed game engine ---------- */
let active=null;
function stopActive(){if(active){clearInterval(active.int);active.dead=true;active=null}}
function runGame(stage,cfg){
  stopActive();stage.hidden=false;stage.innerHTML='';
  const items=cfg.items.slice(0,cfg.rounds||cfg.items.length);
  if(!items.length){stage.innerHTML='<p>No items for this selection — choose other stations.</p>';return}
  const G={i:0,score:0,combo:0,bestCombo:0,right:0,lives:cfg.lives||0,misses:[],int:null,dead:false};active=G;
  const top=el('div','game-top');const bar=el('div','timer'),fillB=el('b');bar.append(fillB);
  const body=el('div','game-body'),opts=el('div','game-opts'),fb=el('div','game-fb');
  stage.append(el('div','game-title',`<h3>${cfg.title}</h3>`+(cfg.sub?`<p>${cfg.sub}</p>`:'')),top,bar,body,opts,fb);
  stage.append(btn('✖ Stop game',()=>{stopActive();finish(true)},'btn line small stopg'));
  let t0=0,left=cfg.secs,answered=false,started=false;
  const hud=()=>{top.innerHTML=`<span>🧾 ${Math.min(G.i+1,items.length)}/${items.length}</span><span>⭐ ${G.score}</span><span class="combo ${G.combo>=3?'hot':''}">🔥 ×${G.combo}</span>`+(cfg.lives?`<span>${'🍽️'.repeat(Math.max(0,G.lives))}${'💥'.repeat(Math.max(0,cfg.lives-G.lives))}</span>`:'')};
  function startTimer(){if(started)return;started=true;t0=Date.now();clearInterval(G.int);G.int=setInterval(()=>{if(G.dead)return;left=Math.max(0,cfg.secs-(Date.now()-t0)/1000);fillB.style.width=(100*left/cfg.secs)+'%';fillB.className=left<cfg.secs*.3?'low':'';if(left<=0){clearInterval(G.int);answer(null)}},50)}
  function show(){
    if(G.dead)return;answered=false;started=false;left=cfg.secs;fillB.style.width='100%';fillB.className='';hud();
    const it=items[G.i];body.innerHTML=it.prompt;body.style.setProperty('--tc',it.color||'#0b2b57');fb.innerHTML='';fb.className='game-fb';opts.innerHTML='';
    if(it.audio){const p=btn('▶ Play the sentence',()=>{speak(it.audio);startTimer()},'btn gold big-play');body.append(p)}
    it.options.forEach((o,k)=>{const b=btn(`<kbd>${k+1}</kbd> ${esc(o)}`,()=>answer(o,b),'gopt');b.dataset.v=o;opts.append(b)});
    if(!it.audio)startTimer();
  }
  function answer(v,b){
    if(answered||G.dead)return;answered=true;clearInterval(G.int);const it=items[G.i];
    [...opts.children].forEach(x=>{x.disabled=true;if(x.dataset.v===it.answer)x.classList.add('right')});
    if(v===it.answer){G.combo++;G.bestCombo=Math.max(G.bestCombo,G.combo);G.right++;const p=10+Math.min(G.combo,10)*2+Math.ceil(left);G.score+=p;
      fb.className='game-fb good';fb.innerHTML=`✅ +${p} ${G.combo>=3?'🔥 Combo ×'+G.combo+'!':''}`+(cfg.explainRight?'<div class="ex">'+it.explain+'</div>':'');hud();setTimeout(next,cfg.explainRight?1600:850)}
    else{G.combo=0;if(cfg.lives)G.lives--;G.misses.push(it);if(b){b.classList.add('wrong');shake(b)}
      fb.className='game-fb bad';fb.innerHTML=(v===null?'⏰ Time’s up! ':'❌ ')+'Answer: <b>'+esc(it.answer)+'</b><div class="ex">'+it.explain+'</div>';hud();
      if(cfg.lives&&G.lives<=0){setTimeout(()=>finish(),1800);return}
      const nb=btn('Next ticket → <kbd>Enter</kbd>',next,'btn gold small');nb.dataset.next='1';fb.append(nb)}
  }
  function next(){if(G.dead)return;G.i++;if(G.i>=items.length)finish();else show()}
  function finish(stopped){
    clearInterval(G.int);const id='best-'+cfg.id,best=store.get(id,0),rec=G.score>best;if(rec)store.set(id,G.score);
    if(G.score)addPoints(G.score);if(active===G)active=null;
    const played=Math.max(1,G.right+G.misses.length);
    stage.innerHTML='';const end=el('div','game-end',`<h3>${stopped?'Service stopped':'🔔 Service over!'}</h3>
      <div class="end-stats"><div><strong>${G.score}</strong>points</div><div><strong>${Math.round(100*G.right/played)}%</strong>accuracy</div><div><strong>🔥 ${G.bestCombo}</strong>best combo</div><div><strong>${Math.max(best,G.score)}</strong>${rec&&G.score?'🎉 NEW RECORD':'record'}</div></div>`);
    if(G.misses.length){end.append(el('h4','','📒 Review your misses'));const ul=el('ul','misses');G.misses.forEach(m=>ul.append(el('li','',m.explain)));end.append(ul)}
    else if(!stopped)end.append(el('p','perfect','⭐ Perfect service — no mistakes! Chef’s kiss. 👌'));
    end.append(btn('↻ Play again',()=>cfg.restart(),'btn gold'));stage.append(end);
  }
  G.next=()=>{if(answered)next()};G.pick=k=>{const b=opts.children[k];if(b&&!b.disabled)b.click()};
  show();
}
document.addEventListener('keydown',e=>{if(!active||/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName))return;
  if(/^[1-5]$/.test(e.key)){active.pick(+e.key-1);e.preventDefault()}else if(e.key==='Enter'){active.next();e.preventDefault()}});

/* ---------- chapter games ---------- */
function chapterGames(ch){
  const s=ST[ch.st],box=el('div','ch-games');const stage=el('div','game-stage');stage.hidden=true;
  box.append(el('h3','step-title','🎮 Game time — train your speed'));
  const row=el('div','ch-game-btns');
  const qf=()=>runGame(stage,{id:'quick-'+ch.k,title:'⚡ Quick-fire · '+esc(ch.short),sub:'10 seconds per ticket. Keys 1-2-3.',items:mkQuick(ch),secs:10,rounds:12,restart:qf});
  row.append(btn('⚡ Quick-fire round <small>10 s per ticket</small>',qf,'game-btn'));
  const pool=tenseCh.filter(c=>c.st===ch.st);
  if(pool.length>=2){
    const cc=()=>runGame(stage,{id:'clue-'+ch.st,title:'🎯 Clue Catcher · '+esc(s.name),sub:'A clue appears: fire the right tense!',items:mkClue(pool,pool.length),secs:7,rounds:12,restart:cc});
    const ht=()=>runGame(stage,{id:'hear-'+ch.st,title:'👂 Hear the tense · '+esc(s.name),sub:'The timer starts when you press ▶.',items:mkListen(pool),secs:10,rounds:10,explainRight:true,restart:ht});
    row.append(btn('🎯 Clue Catcher <small>station tenses · 7 s</small>',cc,'game-btn'),btn('👂 Hear the tense <small>listening reflex</small>',ht,'game-btn'));
  }else{
    const sp=ch._qs.some(q=>q.k==='spot');const chs=chapters.filter(c=>c.st===ch.st);
    const er=()=>runGame(stage,{id:'err-'+ch.st,title:'🔍 Error hunt · '+esc(s.name),sub:'Correct or mistake? 6 seconds!',items:mkError(chs),secs:6,rounds:12,restart:er});
    if(chs.some(c=>c._qs.some(q=>q.k==='spot')))row.append(btn('🔍 Error hunt <small>correct or not? 6 s</small>',er,'game-btn'));
    const ru=()=>runGame(stage,{id:'rush-'+ch.st,title:'🍽️ Station rush · '+esc(s.name),sub:'3 plates — don’t break them all!',items:mkRush(chs),secs:9,lives:3,rounds:20,restart:ru});
    if(chs.length>1)row.append(btn('🍽️ Station rush <small>all chapters here · 3 lives</small>',ru,'game-btn'));
  }
  box.append(row,stage);return box;
}

/* ---------- Game zone ---------- */
function gameZone(){
  const f=$('#gameFilter');f.append(new Option('All stations','all'));STATIONS.forEach(s=>f.append(new Option(s.icon+' '+s.name,s.key)));
  const stage=$('#gameStage');
  const chs=()=>f.value==='all'?chapters:chapters.filter(c=>c.st===f.value);
  const tpool=()=>{const p=tenseCh.filter(c=>f.value==='all'||c.st===f.value);return p.length>=2?p:tenseCh};
  const games=[
    {icon:'🎯',name:'Clue Catcher',desc:'A signal word appears on the ticket. Choose the tense in 7 seconds. 3 lives.',run(){const g=()=>runGame(stage,{id:'z-clue-'+f.value,title:'🎯 Clue Catcher',sub:'See the clue → fire the tense.',items:mkClue(tpool(),4),secs:7,lives:3,rounds:20,restart:g});g()}},
    {icon:'👂',name:'Hear the Clue',desc:'Listen to a real sentence with contractions (I’ve, she’d, they’ll) and identify the tense.',run(){const g=()=>runGame(stage,{id:'z-hear-'+f.value,title:'👂 Hear the Clue',sub:'Press ▶ — the timer starts when you listen.',items:mkListen(tpool()),secs:10,rounds:12,explainRight:true,restart:g});g()}},
    {icon:'🍽️',name:'Service Rush',desc:'Survival mode! Complete the sentences in 8 seconds. 3 broken plates = end of service.',run(){const g=()=>runGame(stage,{id:'z-rush-'+f.value,title:'🍽️ Service Rush',sub:'How long can you survive?',items:mkRush(chs()),secs:8,lives:3,rounds:40,restart:g});g()}},
    {icon:'🔍',name:'Error Hunt',desc:'Correct or mistake? Decide in 6 seconds. Perfect for VTEST reflexes.',run(){const g=()=>runGame(stage,{id:'z-err-'+f.value,title:'🔍 Error Hunt',sub:'Trust your ear!',items:mkError(chs()),secs:6,lives:3,rounds:24,restart:g});g()}},
    {icon:'🗂️',name:'Tense Sort',desc:'Sort 10 sentences into the right station as fast as possible. Beat your best time!',run(){sortGame(stage,tpool())}}
  ];
  games.forEach(g=>{const c=el('div','game-card',`<div class="gi">${g.icon}</div><h3>${g.name}</h3><p>${g.desc}</p><p class="best" data-best="${g.name}"></p>`);c.append(btn('Play ▶',()=>{g.run();stage.scrollIntoView({behavior:'smooth',block:'start'})},'btn gold'));$('#gameCards').append(c)});
}
function sortGame(stage,pool){
  stopActive();stage.hidden=false;stage.innerHTML='';
  const fams=[...new Set(pool.map(c=>c.st))].map(k=>ST[k]);
  let items=[];pool.forEach(c=>(c.ls||[]).forEach(s=>items.push({s,c})));items=shuffle(items).slice(0,10);
  let sel=null,done=0,errs=0;const t0=Date.now();
  stage.append(el('div','game-title','<h3>🗂️ Tense Sort</h3><p>Click a sentence, then click its station (or drag it).</p>'));
  const clock=el('div','game-top','<span id="sortClock">⏱️ 0 s</span><span id="sortErr">❌ 0</span>');stage.append(clock);
  const iv=setInterval(()=>{const c=document.getElementById('sortClock');if(!c){clearInterval(iv);return}c.textContent='⏱️ '+Math.round((Date.now()-t0)/1000)+' s'},250);
  active={int:iv,dead:false,next(){},pick(){}};
  const cards=el('div','sort-cards'),bins=el('div','sort-bins');
  items.forEach(it=>{const c=el('button','sort-card',hl(it.s,{gram:false}));c.type='button';c.draggable=true;
    c.onclick=()=>{[...cards.children].forEach(x=>x.classList.remove('sel'));c.classList.add('sel');sel={c,it}};
    c.ondragstart=e=>{sel={c,it};e.dataTransfer.setData('text/plain','x')};cards.append(c)});
  fams.forEach(f=>{const b=el('div','bin',`<h4>${f.icon} ${esc(f.name)}</h4><div class="bin-in"></div>`);b.style.setProperty('--sc',f.color);
    const drop=()=>{if(!sel)return;if(sel.it.c.st===f.key){sel.c.classList.remove('sel');sel.c.disabled=true;sel.c.draggable=false;sel.c.innerHTML=hl(sel.it.s);sel.c.style.setProperty('--tc',f.color);b.querySelector('.bin-in').append(sel.c);sel=null;done++;
        if(done===items.length){clearInterval(iv);active=null;const secs=Math.round((Date.now()-t0)/1000),pts=Math.max(40,300-secs*4-errs*20);addPoints(pts);const best=store.get('best-sort',9999);if(secs<best)store.set('best-sort',secs);
          stage.append(el('div','game-end',`<h3>🔔 All sorted!</h3><div class="end-stats"><div><strong>${secs} s</strong>time</div><div><strong>${errs}</strong>mistakes</div><div><strong>+${pts}</strong>points</div><div><strong>${Math.min(best,secs)} s</strong>${secs<best?'🎉 NEW RECORD':'best time'}</div></div>`));stage.lastChild.append(btn('↻ Play again',()=>sortGame(stage,pool),'btn gold'))}}
      else{errs++;document.getElementById('sortErr').textContent='❌ '+errs;shake(b);shake(sel.c)}};
    b.onclick=drop;b.ondragover=e=>e.preventDefault();b.ondrop=e=>{e.preventDefault();drop()};bins.append(b)});
  stage.append(cards,bins);
}

/* ---------- map, reference ---------- */
function mapAndLegend(){
  $('#stationLegend').innerHTML=STATIONS.map(s=>`<span style="--sc:${s.color}">${s.icon} ${esc(s.name)}</span>`).join('');
  const m=$('#stationMap');
  STATIONS.forEach(s=>{const cs=chapters.filter(c=>c.st===s.key);const card=el('div','station-card');card.style.setProperty('--sc',s.color);card.style.setProperty('--ss',s.soft);
    card.innerHTML=`<div class="sc-head"><span class="sc-icon">${s.icon}</span><div><h3>${esc(s.name)}</h3><small>${esc(s.sub)}</small></div></div><div class="sc-bar"><b data-stprog="${s.key}"></b></div>`;
    const list=el('div','sc-list');cs.forEach(c=>{const b=btn(`${esc(c.short)} <span class="cnt"></span>`,()=>render(chapters.indexOf(c),true),'sc-ch');b.dataset.chprog=c.k;list.append(b)});card.append(list);m.append(card)});
}
function reference(){
  const rows=$('#referenceRows');
  chapters.filter(c=>c.forms).forEach(c=>{const tr=el('tr');tr.style.setProperty('--tc',colorOf(c));tr.append(el('td','ref-name',`<span class="dot"></span>${esc(c.t)}`));[3,4,5].forEach(i=>tr.append(el('td','',hl(c.forms[i]))));rows.append(tr)});
  const d=$('#signalDict');
  tenseCh.forEach(c=>{const b=el('div','sig-row');b.style.setProperty('--tc',colorOf(c));b.innerHTML=`<h4><span class="dot"></span>${esc(c.short)}</h4><div>${c.clues.map(x=>`<mark class="sig">${esc(x)}</mark>`).join(' ')}</div>`+(c.kw?`<p class="fr">${c.kw.map(k=>esc(k[0])+' = '+esc(k[1])).join(' · ')}</p>`:'');d.append(b)});
  const vt=()=>{const term=$('#verbSearch').value.toLowerCase();const tb=$('#verbs');tb.innerHTML='';
    irregular.filter(v=>v.join(' ').toLowerCase().includes(term)).forEach(v=>{const tr=el('tr');v.forEach((s,i)=>tr.append(el('td',i===3?'fr':i===0?'v1':'v23',esc(s))));const td=el('td');td.append(btn('▶',()=>speak(v.slice(0,3).join(', ')),'btn listen round'));tr.append(td);tb.append(tr)})};
  $('#verbSearch').oninput=vt;vt();
}

/* ---------- speaking & writing ---------- */
function tasks(){
  const wrap=$('#tasks');const tenseChips=['present simple','present continuous','past simple','past continuous','present perfect','past perfect','going to','will','future continuous','future perfect','conditional','should have'];
  TASKS.forEach((t,i)=>{const a=el('article','task card');a.innerHTML=`<h3>${t.title}</h3><p>${hl(t.brief,{gram:false})}</p>`;
    const tools=el('div','task-tools');const timer=el('span','timer-txt');let int=null;
    tools.append(btn('⏱️ Start timer ('+(t.secs>=120?Math.round(t.secs/60)+' min':t.secs+' s')+')',()=>{clearInterval(int);const end=Date.now()+t.secs*1000;const tick=()=>{const n=Math.max(0,Math.ceil((end-Date.now())/1000));timer.textContent=Math.floor(n/60)+':'+String(n%60).padStart(2,'0');timer.classList.toggle('low',n<15);if(!n){clearInterval(int);timer.textContent='⏰ Time!'}};tick();int=setInterval(tick,250)},'btn gold small'),timer);
    a.append(tools);
    if(t.type==='speak'){const rec=el('div','recorder');let mr=null,chunks=[];const st=el('span','rec-st','');const au=el('audio');au.controls=true;au.hidden=true;const dl=el('a','btn line small','⬇️ Download my recording');dl.hidden=true;dl.download='sylvain-speaking-'+(i+1)+'.webm';
      const r=btn('🔴 Record',async()=>{try{const s=await navigator.mediaDevices.getUserMedia({audio:true});chunks=[];mr=new MediaRecorder(s);mr.ondataavailable=e=>chunks.push(e.data);mr.onstop=()=>{const b=new Blob(chunks,{type:mr.mimeType||'audio/webm'});const u=URL.createObjectURL(b);au.src=u;au.hidden=false;dl.href=u;dl.hidden=false;s.getTracks().forEach(x=>x.stop());st.textContent='✅ Recorded — listen and compare with the models.'};mr.start();st.textContent='🎙️ Recording…';r.disabled=true;sp.disabled=false}catch(e){st.textContent='Microphone not available in this browser.'}},'btn small rec');
      const sp=btn('⏹ Stop',()=>{if(mr&&mr.state!=='inactive')mr.stop();r.disabled=false;sp.disabled=true},'btn line small');sp.disabled=true;
      rec.append(r,sp,st,au,dl);a.append(rec)}
    const ta=el('textarea');ta.placeholder=t.type==='write'?'Write your text here…':'Speaking notes (key words only!)';ta.value=store.get('task'+i,'');
    const wc=el('p','wc');const cnt=()=>{const n=(ta.value.match(/\b[\w’']+\b/g)||[]).length;wc.textContent='📝 '+n+' words'};ta.oninput=()=>{store.set('task'+i,ta.value);cnt()};cnt();a.append(ta,wc);
    const chk=el('div','tense-check',`<b>✔️ Tenses I used:</b> `);const used=store.get('used'+i,[]);
    tenseChips.forEach(tc=>{const b=btn(tc,()=>{b.classList.toggle('on');const u=[...chk.querySelectorAll('.on')].map(x=>x.textContent);store.set('used'+i,u)},'tchip'+(used.includes(tc)?' on':''));chk.append(b)});a.append(chk);
    const tabs=el('div','model-tabs'),panel=el('div','model-panel');
    Object.keys(t.models).forEach((lv,k)=>{const b=btn('Model '+lv,()=>{[...tabs.children].forEach(x=>x.classList.remove('active'));b.classList.add('active');panel.innerHTML=`<p>${hl(t.models[lv])}</p>`;panel.append(btn('▶ Listen to the model',()=>speak(t.models[lv]),'btn listen small'));panel.hidden=false},'tab');tabs.append(b)});
    panel.hidden=true;a.append(el('p','fine','👀 Look at the models AFTER your own try. The colours show you every tense used.'),tabs,panel);
    wrap.append(a)});
  $('#notes').value=store.get('notes','');$('#notes').oninput=e=>store.set('notes',e.target.value);
}

/* ---------- evaluation ---------- */
function evaluation(){
  const f=$('#evalForm');const qs=['I understand when to use each tense. / Je comprends quand utiliser chaque temps.','The colours and highlights help me. / Les couleurs m’aident.','The games help me react faster. / Les jeux m’aident à réagir plus vite.','I feel more confident for the VTEST. / Je me sens plus confiant pour le VTEST.'];
  const ev=store.get('eval',{});
  qs.forEach((q,i)=>{const r=el('div','eval-row',`<p>${esc(q)}</p>`);const stars=el('div','stars');
    for(let s=1;s<=5;s++){const b=btn('★',()=>{ev[i]=s;store.set('eval',ev);[...stars.children].forEach((x,k)=>x.classList.toggle('on',k<s))},'star'+((ev[i]||0)>=s?' on':''));b.setAttribute('aria-label',s+' stars');stars.append(b)}
    r.append(stars);f.append(r)});
  const c=el('textarea');c.placeholder='Comments, what you want to practise next… / Commentaires, ce que vous voulez travailler ensuite…';c.value=store.get('evalc','');c.oninput=()=>store.set('evalc',c.value);f.append(c);
  const out=el('textarea','report');out.readOnly=true;out.hidden=true;
  f.append(btn('📋 Copy my results for Tisha',()=>{
    const n=Object.keys(mastered).filter(k=>mastered[k]).length;
    const lines=['Verb Mania · Kitchen Rush — Sylvain Bailly','Date: '+new Date().toLocaleDateString('en-GB'),'Exercises mastered: '+n+' / '+TOTAL+' ('+Math.round(100*n/TOTAL)+'%)','Kitchen points: '+points+' · Rank: '+$('#rankName').textContent,'Best Tense Sort time: '+(store.get('best-sort',null)??'—')+' s','',...qs.map((q,i)=>'• '+q.split(' / ')[0]+' → '+(ev[i]?ev[i]+'/5':'—')),'','Comment: '+(c.value||'—')];
    out.value=lines.join('\n');out.hidden=false;out.select();
    (navigator.clipboard?navigator.clipboard.writeText(out.value):Promise.reject()).then(()=>toast('📋 Copied! Paste it in an email to Tisha.')).catch(()=>{document.execCommand&&document.execCommand('copy');toast('Select the text below and copy it.')});
  },'btn gold'),out);
}

/* ---------- init ---------- */
mapAndLegend();renderStations();gameZone();reference();tasks();evaluation();
$('#prev').onclick=()=>render(idx-1,true);$('#next').onclick=()=>render(idx+1,true);
$('#resetAll').onclick=()=>{if(confirm('Reset all exercises and points?')){mastered={};points=0;store.set('mastered',{});store.set('points',0);store.set('rankIdx',0);updateRank();render(idx)}};
$('#fr').onchange=e=>document.body.classList.toggle('hide-fr',!e.target.checked);
window.addEventListener('scroll',()=>{const h=document.documentElement;$('#scrollbar').style.width=(100*h.scrollTop/(h.scrollHeight-h.clientHeight))+'%';$('#toTop').classList.toggle('show',h.scrollTop>800)});
$('#toTop').onclick=()=>scrollTo({top:0,behavior:'smooth'});
updateRank();render(idx);
})();
