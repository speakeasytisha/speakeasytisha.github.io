/* Mireille · Lesson 8 — My Power Phrases: choose your favourites, build a toolkit, play with it */
(()=>{'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>Array.from(r.querySelectorAll(s));
const root=$('#powerPhrases');if(!root)return;
const KEY='mireille-lesson8-toolkit-v1';
const PER_JOB=2,MAX=10;

const JOBS=[
 {id:'reason',icon:'🔍',name:'Give a reason',fr:'Donner une raison'},
 {id:'aim',icon:'🎯',name:'Say your aim',fr:'Exprimer un but'},
 {id:'result',icon:'➡️',name:'Show the impact',fr:'Montrer la conséquence'},
 {id:'balance',icon:'⚖️',name:'Balance & nuance',fr:'Nuancer, opposer'},
 {id:'recommend',icon:'✅',name:'Recommend & conclude',fr:'Recommander, conclure'}
];
const job=id=>JOBS.find(j=>j.id===id);

/* key = Tisha's essential starter kit (2 per job, 10 in total) */
const P=[
 // REASON
 {id:'since',job:'reason',key:1,p:'Since / As …',form:'since / as + subject + verb',fr:'puisque / comme',ex:'Since visitor expectations vary, we offer different formats.',
  gap:'___ the gallery is small, groups are limited to ten people.',a:'Since',trap:'Since of',why:'Since + subject + verb (“the gallery is”). Never “since of”.'},
 {id:'dueto',job:'reason',key:1,p:'Due to / Because of …',form:'due to / because of + noun or -ing',fr:'à cause de / en raison de',ex:'The tour was shortened due to the bad weather.',
  gap:'The workshop was cancelled ___ the bad weather.',a:'due to',trap:'because',why:'A noun follows (“the bad weather”) → due to / because of. “Because” needs a subject + verb.'},
 {id:'owing',job:'reason',p:'Owing to …',form:'owing to + noun (formal)',fr:'en raison de (registre soutenu)',ex:'Owing to limited funding, we introduced a pilot.',
  gap:'___ limited funding, we started with a small pilot.',a:'Owing to',trap:'Owing that',why:'Owing to + noun (“limited funding”).'},
 {id:'light',job:'reason',p:'In light of …',form:'in light of + noun',fr:'au vu de / compte tenu de',ex:'In light of visitor feedback, we redesigned the introduction.',
  gap:'___ visitor feedback, we redesigned the introduction.',a:'In light of',trap:'In light that',why:'In light of + noun (“visitor feedback”).'},
 // AIM
 {id:'inorder',job:'aim',key:1,p:'In order to …',form:'in order to + base verb (same subject)',fr:'afin de / pour',ex:'We consulted local residents in order to reflect different perspectives.',
  gap:'We consulted local residents ___ reflect different perspectives.',a:'in order to',trap:'for to',why:'In order to + base verb. Never “for to”.'},
 {id:'sothat',job:'aim',key:1,p:'So that …',form:'so that + NEW subject + can / could',fr:'pour que / afin que',ex:'We open early on Sundays so that families can visit before lunch.',
  gap:'We added large-print labels ___ older visitors can read them easily.',a:'so that',trap:'in order to',why:'A new subject + can follows (“older visitors can”) → so that.'},
 {id:'notto',job:'aim',p:'So as not to …',form:'so as not to / in order not to + base verb',fr:'afin de ne pas',ex:'We used plain language so as not to exclude newcomers.',
  gap:'We used plain language ___ exclude newcomers.',a:'so as not to',trap:'so that not to',why:'So as not to + base verb (“exclude”).'},
 // RESULT
 {id:'asresult',job:'result',key:1,p:'As a result, / Consequently, …',form:'Sentence. As a result, + subject + verb',fr:'par conséquent / résultat',ex:'We opened on Sunday mornings. As a result, more families came.',
  gap:'The labels were too technical. ___, some visitors felt excluded.',a:'As a result',trap:'As a result of',why:'A full sentence follows → “As a result,”. “As a result of” needs a noun.'},
 {id:'leadto',job:'result',key:1,p:'… lead to / result in …',form:'CAUSE + lead to / result in + EFFECT',fr:'entraîner / mener à',ex:'Better signage may lead to greater participation.',
  gap:'Better signage may ___ greater participation.',a:'lead to',trap:'result from',why:'Signage is the cause → lead to. “Result from” goes the other way (effect ← cause).'},
 {id:'thereby',job:'result',p:'…, thereby + -ing',form:'…, thereby + -ing (same sentence)',fr:'ce faisant / et ainsi',ex:'We invited feedback, thereby strengthening trust with the community.',
  gap:'We invited residents to share their stories, ___ strengthening local connections.',a:'thereby',trap:'as a result',why:'Same sentence + -ing (“strengthening”) → thereby.'},
 {id:'enable',job:'result',p:'enable / allow someone to …',form:'enable / allow + person + to + verb',fr:'permettre à quelqu’un de',ex:'The audio guide enables visitors to explore independently.',
  gap:'The audio guide ___ explore independently.',a:'enables visitors to',trap:'enables to visitors',why:'enable + PERSON + to + verb. The French “à quelqu’un” disappears.'},
 {id:'prevent',job:'result',p:'prevent someone from + -ing',form:'prevent / stop + person + from + -ing',fr:'empêcher quelqu’un de',ex:'Clear signs prevent people from getting lost.',
  gap:'Clear signs ___ getting lost.',a:'prevent people from',trap:'prevent people to',why:'prevent + person + FROM + -ing (“getting”).'},
 {id:'notonly',job:'result',p:'not only … but also …',form:'not only + X + but also + Y',fr:'non seulement… mais aussi',ex:'The project not only preserves stories but also strengthens local connections.',
  gap:'The project not only preserves local stories ___ strengthens community ties.',a:'but also',trap:'and also',why:'The pair is always “not only … but also”.'},
 // BALANCE
 {id:'although',job:'balance',key:1,p:'Although / Even though …',form:'although + subject + verb',fr:'bien que / même si',ex:'Although the budget is limited, the pilot is feasible.',
  gap:'___ the weather was bad, many families came.',a:'Although',trap:'Despite',why:'A subject + verb follows (“the weather was”) → although.'},
 {id:'despite',job:'balance',p:'Despite / In spite of …',form:'despite / in spite of + noun or -ing',fr:'malgré',ex:'Despite having a small team, we welcomed 200 visitors.',
  gap:'___ the bad weather, many families came.',a:'Despite',trap:'Despite of',why:'Despite + noun, with no “of”. (But: in spite OF.)'},
 {id:'nevertheless',job:'balance',p:'…; nevertheless, …',form:'Sentence 1. Nevertheless, + sentence 2.',fr:'néanmoins',ex:'The research is incomplete; nevertheless, the exhibition raises useful questions.',
  gap:'The budget is small. ___, we can organise a meaningful visit.',a:'Nevertheless',trap:'Despite',why:'A new, complete sentence follows → Nevertheless,'},
 {id:'whereas',job:'balance',p:'…, whereas …',form:'clause, whereas + clause',fr:'tandis que / alors que',ex:'A lecture informs visitors, whereas a workshop involves them.',
  gap:'A lecture informs visitors, ___ a workshop involves them.',a:'whereas',trap:'despite',why:'You contrast two complete situations → whereas.'},
 {id:'extent',job:'balance',key:1,p:'to some extent',form:'softens a claim (no “always / never”)',fr:'dans une certaine mesure',ex:'Digital tools can, to some extent, widen access.',
  gap:'Digital tools can, ___, widen access — but they cannot replace a human guide.',a:'to some extent',trap:'at some extent',why:'The expression is “TO some extent”.'},
 {id:'drawback',job:'balance',p:'A potential drawback is that …',form:'A potential drawback is that + subject + verb',fr:'un inconvénient possible est que…',ex:'A potential drawback is that the app requires a smartphone.',
  gap:'___ that the app requires a smartphone.',a:'A potential drawback is',trap:'Potential drawback is',why:'Don’t forget the article: “A potential drawback is…”.'},
 // RECOMMEND
 {id:'provided',job:'recommend',key:1,p:'provided that / as long as …',form:'provided that + subject + verb',fr:'à condition que',ex:'The plan can work provided that staff receive training.',
  gap:'The plan can work ___ staff receive proper training.',a:'provided that',trap:'provided to',why:'Provided THAT + subject + verb (“staff receive”).'},
 {id:'unless',job:'recommend',p:'unless …',form:'unless + subject + verb (no “not”)',fr:'à moins que / sauf si',ex:'The trial may fail unless we consult residents.',
  gap:'The trial may fail ___ consult local residents first.',a:'unless we',trap:'unless we don’t',why:'Unless already means “if … not”: unless we consult = if we don’t consult.'},
 {id:'rather',job:'recommend',p:'Rather than …',form:'rather than + noun / -ing',fr:'plutôt que (de)',ex:'Rather than replacing guides, we should support them with digital tools.',
  gap:'___ replacing guides, we should support them with digital tools.',a:'Rather than',trap:'Rather that',why:'Rather THAN + -ing (“replacing”).'},
 {id:'balance',job:'recommend',key:1,p:'On balance, …',form:'On balance, + your conclusion',fr:'tout bien considéré',ex:'On balance, the benefits justify a limited trial.',
  gap:'___, the benefits justify a limited trial.',a:'On balance',trap:'In balance',why:'The expression is “ON balance”.'},
 {id:'grounds',job:'recommend',p:'I would recommend … on the grounds that …',form:'on the grounds that + subject + verb',fr:'je recommanderais… au motif que',ex:'I would recommend this option on the grounds that it is more inclusive.',
  gap:'I would recommend this option ___ it is more inclusive.',a:'on the grounds that',trap:'on the grounds of',why:'A subject + verb follows (“it is”) → on the grounds THAT.'},
 {id:'sustainable',job:'recommend',p:'A more sustainable approach might be to …',form:'might be to + base verb',fr:'une approche plus durable serait de…',ex:'A more sustainable approach might be to train volunteers.',
  gap:'Rather than hiring extra staff, ___ train volunteers.',a:'a more sustainable approach might be to',trap:'a more sustainable approach might to be',why:'might BE TO + base verb (“train”).'},
 {id:'suggests',job:'recommend',p:'What this suggests is that …',form:'What this suggests is that + subject + verb',fr:'ce que cela montre, c’est que…',ex:'What this suggests is that visitors want more interaction.',
  gap:'Visitors stayed longer in the hands-on room. ___ that people want more interaction.',a:'What this suggests is',trap:'What this suggests it is',why:'No extra “it”: What this suggests IS that…'}
];
const byId=id=>P.find(x=>x.id===id);

let st={picked:[],mine:{}};
try{const d=JSON.parse(localStorage.getItem(KEY)||'null');if(d&&Array.isArray(d.picked))st={picked:d.picked.filter(byId),mine:d.mine||{}}}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}};
window.mireilleToolkit=()=>st.picked.map(id=>({phrase:byId(id).p,job:job(byId(id).job).name,my_sentence:st.mine[id]||''}));

const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const btn=(x,c)=>{const b=el('button',c,x);b.type='button';return b};
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
function speak(t){if(!t||!('speechSynthesis' in window))return;const accent=($('#accentToggle')?.textContent||'').includes('US')?'en-US':'en-GB';speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang=accent;u.rate=.86;const vs=speechSynthesis.getVoices();const v=vs.find(x=>x.lang.toLowerCase()===accent.toLowerCase())||vs.find(x=>x.lang.toLowerCase().startsWith('en'));if(v)u.voice=v;speechSynthesis.speak(u)}
function celebrate(host){const box=el('div','confetti');const c=['#7a263a','#c4a36b','#256c56','#e8c58e','#a33a40'];for(let i=0;i<26;i++){const k=el('i');k.style.left=(Math.random()*100)+'%';k.style.background=c[i%c.length];k.style.animationDelay=(Math.random()*.35)+'s';box.append(k)}host.append(box);setTimeout(()=>box.remove(),1900)}
const notice=(t,kind)=>{const n=$('#ppNotice');n.textContent=t;n.className='pp-notice'+(kind?' '+kind:'')};

/* ---------- ① CHOOSE: job tabs + phrase cards ---------- */
let currentJob='reason';
const tabs=$('#ppTabs'),bank=$('#ppBank');
JOBS.forEach(j=>{const b=btn('','pp-tab');b.dataset.job=j.id;b.innerHTML='<span class="pp-ti"></span><span class="pp-tn"></span><span class="pp-tc"></span>';$('.pp-ti',b).textContent=j.icon;$('.pp-tn',b).textContent=j.name;b.onclick=()=>{currentJob=j.id;renderBank()};tabs.append(b)});
function countJob(id){return st.picked.filter(p=>byId(p).job===id).length}
function toggle(id){
  const i=st.picked.indexOf(id);
  if(i>-1){st.picked.splice(i,1);notice('Removed from your toolkit.');}
  else{
    const ph=byId(id);
    if(countJob(ph.job)>=PER_JOB)return notice('This basket is full: two phrases per job are enough! Remove one first.','bad');
    if(st.picked.length>=MAX)return notice('Your toolkit is full (10 phrases). Remove one to add another.','bad');
    st.picked.push(id);notice('⭐ Added: '+ph.p,'good');
  }
  save();renderAll();
}
function renderBank(){
  $$('.pp-tab',tabs).forEach(b=>{b.classList.toggle('active',b.dataset.job===currentJob);const n=countJob(b.dataset.job);$('.pp-tc',b).textContent=n+'/'+PER_JOB;b.classList.toggle('full',n>=PER_JOB)});
  const j=job(currentJob);$('#ppJobHead').innerHTML='';const h=$('#ppJobHead');
  h.append(el('b','',j.icon+' '+j.name),el('span','fr',j.fr+' — choisissez 1 ou 2 expressions maximum.'));
  bank.replaceChildren();
  P.filter(x=>x.job===currentJob).forEach(x=>{
    const on=st.picked.includes(x.id);
    const c=el('article','pp-card'+(on?' on':''));
    const top=el('div','pp-ctop');top.append(el('b','pp-phrase',x.p));if(x.key)top.append(el('span','pp-key','🔑 Essential'));
    c.append(top,el('span','pp-form',x.form),el('p','pp-ex',x.ex),el('span','fr pp-fr','= '+x.fr));
    const row=el('div','pp-row');const l=btn('▶ Listen','pp-listen');l.onclick=()=>speak(x.ex);
    const k=btn(on?'✓ In my toolkit':'☆ Keep this one',on?'pp-keep on':'pp-keep');k.setAttribute('aria-pressed',on);k.onclick=()=>toggle(x.id);
    row.append(l,k);c.append(row);bank.append(c);
  });
}

/* ---------- ② MY TOOLKIT ---------- */
function renderKit(){
  const n=st.picked.length;$('#ppCount').textContent=n+' / '+MAX;$('#ppMeter').style.width=(100*n/MAX)+'%';
  const kit=$('#ppKit');kit.replaceChildren();
  if(!n){kit.append(el('p','pp-empty','Your toolkit is empty. Tap “☆ Keep this one” on your favourite phrases above — or start with the essential kit.'));return}
  JOBS.forEach(j=>{
    const ids=st.picked.filter(id=>byId(id).job===j.id);if(!ids.length)return;
    const g=el('div','pp-group');g.append(el('h5','',j.icon+' '+j.name));
    ids.forEach(id=>{const x=byId(id);const c=el('div','pp-kitcard');
      const head=el('div','pp-ctop');head.append(el('b','pp-phrase',x.p));const rm=btn('✕','pp-rm');rm.title='Remove';rm.setAttribute('aria-label','Remove '+x.p);rm.onclick=()=>toggle(id);head.append(rm);
      c.append(head,el('span','pp-form',x.form),el('p','pp-ex',x.ex));
      const lab=el('span','pp-minelab','✍ My own sentence:');
      const mine=el('div','pp-mine');mine.contentEditable='true';mine.setAttribute('role','textbox');mine.setAttribute('aria-label','My own sentence with '+x.p);mine.dataset.ph='Write your own sentence with “'+x.p.replace(/ …|…/g,'')+'”…';mine.textContent=st.mine[id]||'';
      mine.addEventListener('input',()=>{st.mine[id]=mine.textContent.trim();save()});
      const hear=btn('▶ Hear my sentence','pp-listen');hear.onclick=()=>speak(mine.textContent.trim()||x.ex);
      c.append(lab,mine,hear);g.append(c)});
    kit.append(g);
  });
}
$('#ppEssential').onclick=()=>{if(st.picked.length&&!confirm('Replace your current choices with the essential kit? (Your own sentences are kept.)'))return;st.picked=P.filter(x=>x.key).map(x=>x.id);save();renderAll();notice('✨ Essential kit loaded: 10 phrases, 2 per job. Remove any you do not like!','good')};
$('#ppClear').onclick=()=>{if(!st.picked.length||!confirm('Empty your toolkit?'))return;st.picked=[];save();renderAll();notice('Toolkit emptied.')};
$('#ppDownload').onclick=()=>{
  if(!st.picked.length)return notice('Choose some phrases first.','bad');
  let t='MY POWER PHRASES — Mireille · Lesson 8\n\n';
  JOBS.forEach(j=>{const ids=st.picked.filter(id=>byId(id).job===j.id);if(!ids.length)return;t+=j.icon+' '+j.name.toUpperCase()+'\n';ids.forEach(id=>{const x=byId(id);t+='• '+x.p+'   ('+x.form+')   = '+x.fr+'\n   Example: '+x.ex+'\n'+(st.mine[id]?'   My sentence: '+st.mine[id]+'\n':'')});t+='\n'});
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t],{type:'text/plain;charset=utf-8'}));a.download='Mireille_My_Power_Phrases.txt';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),2500);
};
$('#ppPrint').onclick=()=>{if(!st.picked.length)return notice('Choose some phrases first.','bad');document.body.classList.add('print-toolkit');window.print()};
window.addEventListener('afterprint',()=>document.body.classList.remove('print-toolkit'));

/* ---------- ③ PLAY · Game 1: Meaning match ---------- */
function poolFor(min){const ids=st.picked.length>=min?st.picked.slice():P.filter(x=>x.key).map(x=>x.id);return {ids,own:st.picked.length>=min}}
function matchGame(){
  const g=$('#ppMatch');g.classList.remove('won');const body=$('.pp-gbody',g);body.replaceChildren();
  const {ids,own}=poolFor(4);const set=shuffle(ids).slice(0,6);
  $('.pp-gsrc',g).textContent=own?'Using YOUR toolkit':'Using the essential kit (choose 4+ phrases to play with yours)';
  const L=el('div','pp-col'),R=el('div','pp-col');let sel=null,done=0,errors=0;
  const stat=$('.g-status',g);stat.textContent='Tap an English phrase, then its French meaning.';stat.className='g-status';
  shuffle(set).forEach(id=>{const b=btn(byId(id).p,'pp-m');b.dataset.id=id;b.onclick=()=>{if(b.classList.contains('ok'))return;$$('.pp-m',L).forEach(x=>x.classList.remove('sel'));b.classList.add('sel');sel=id};L.append(b)});
  shuffle(set).forEach(id=>{const b=btn(byId(id).fr,'pp-m fr-m');b.dataset.id=id;b.onclick=()=>{if(b.classList.contains('ok'))return;if(!sel){stat.textContent='First tap an English phrase.';return}
    const left=$('.pp-m[data-id="'+sel+'"]',L);
    if(id===sel){b.classList.add('ok');left.classList.remove('sel');left.classList.add('ok');done++;sel=null;stat.textContent='✓ Well matched!';stat.className='g-status good';
      if(done===set.length){stat.textContent='🏆 All matched'+(errors?' ('+errors+' mistake'+(errors>1?'s':'')+')':' — perfect!');g.classList.add('won');celebrate(g)}}
    else{errors++;b.classList.add('shake');setTimeout(()=>b.classList.remove('shake'),450);stat.textContent='✗ Not this one — try again.';stat.className='g-status bad'}};R.append(b)});
  body.append(L,R);
}

/* ---------- ③ PLAY · Game 2: Toolkit challenge (gap fill with traps) ---------- */
function quizGame(){
  const g=$('#ppQuiz');g.classList.remove('won');const body=$('.pp-gbody',g);body.replaceChildren();
  const {ids,own}=poolFor(3);const order=shuffle(ids);
  $('.pp-gsrc',g).textContent=own?'Using YOUR toolkit':'Using the essential kit (choose 3+ phrases to play with yours)';
  let i=0,score=0,streak=0,best=0;
  const head=el('div','pp-qhead');const counter=el('span','g-counter');const pts=el('span','pp-pts');head.append(counter,pts);
  const jobl=el('div','pp-qjob');const card=el('div','pp-qcard');const opts=el('div','pp-opts');const why=el('p','pp-why');const next=btn('Next →','primary');next.hidden=true;
  body.append(head,jobl,card,opts,why,next);const stat=$('.g-status',g);
  function paint(){counter.textContent='Question '+(i+1)+' / '+order.length;pts.textContent='⭐ '+score+'   🔥 streak '+streak}
  function ask(){
    const x=byId(order[i]);paint();why.textContent='';next.hidden=true;stat.textContent='Choose the correct option.';stat.className='g-status';
    const j=job(x.job);jobl.textContent=j.icon+' Job: '+j.name;
    card.innerHTML='';x.gap.split('___').forEach((part,k,arr)=>{card.append(document.createTextNode(part));if(k<arr.length-1)card.append(el('span','pp-blank','_____'))});
    const others=P.filter(o=>o.job!==x.job&&o.a.toLowerCase()!==x.a.toLowerCase()&&o.a.toLowerCase()!==x.trap.toLowerCase());
    const pref=others.filter(o=>st.picked.includes(o.id));const d=(pref.length?shuffle(pref):shuffle(others))[0];
    opts.replaceChildren();
    const start=/(^|[.!?] )___/.test(x.gap);const fmt=t=>start?t.charAt(0).toUpperCase()+t.slice(1):t.charAt(0).toLowerCase()+t.slice(1);const ans=fmt(x.a);
    shuffle([[fmt(x.a),1],[fmt(x.trap),0],[fmt(d.a),0]]).forEach(([t,ok])=>{const b=btn(t,'pp-opt');b.onclick=()=>{
      $$('.pp-opt',opts).forEach(o=>o.disabled=true);
      if(ok){score++;streak++;best=Math.max(best,streak);b.classList.add('ok');$('.pp-blank',card).textContent=ans;$('.pp-blank',card).classList.add('ok');stat.textContent='✓ Correct!'+(streak>=3?' 🔥 '+streak+' in a row!':'');stat.className='g-status good'}
      else{streak=0;b.classList.add('no');b.classList.add('shake');$$('.pp-opt',opts).forEach(o=>{if(o.textContent===ans)o.classList.add('ok')});stat.textContent='✗ Not quite.';stat.className='g-status bad'}
      why.textContent='💡 '+x.why;paint();next.hidden=false;next.textContent=i===order.length-1?'See my score':'Next →';next.focus()};opts.append(b)});
  }
  next.onclick=()=>{i++;if(i<order.length)return ask();
    jobl.textContent='';card.textContent='';opts.replaceChildren();next.hidden=true;
    const pc=Math.round(100*score/order.length);why.textContent='Best streak: '+best+'. '+(pc>=80?'Your toolkit is under control — you are ready to use it when you speak!':'Review the 💡 tips, then play again: every round is shuffled.');
    counter.textContent='Final score';pts.textContent='⭐ '+score+' / '+order.length+' ('+pc+'%)';
    if(pc>=80){stat.textContent='🏆 Toolkit master!';stat.className='g-status good';g.classList.add('won');celebrate(g)}else{stat.textContent='Good effort — aim for 80% to win.';stat.className='g-status'}};
  ask();
}

/* ---------- ④ USE IT · Convince me! spinner ---------- */
const SITUATIONS=[
 'Your manager wants to replace all guided tours with an app. Give your opinion.',
 'A school asks for a free workshop for 30 pupils. Explain your proposal.',
 'Explain why you want to study cultural mediation.',
 'Convince your team to open the museum on one evening a month.',
 'A visitor complains that the labels are too difficult. Respond and suggest a solution.',
 'Recommend one change to make a heritage site more accessible.',
 'Present the advantages and limits of digital tools in museums.',
 'Explain how your previous career will help you in the cultural sector.'
];
$('#ppSpin').onclick=()=>{
  const {ids,own}=poolFor(2);const two=shuffle(ids).slice(0,2).map(byId);
  const s=SITUATIONS[Math.floor(Math.random()*SITUATIONS.length)];
  const box=$('#ppSpinOut');box.replaceChildren();box.classList.remove('spin');void box.offsetWidth;box.classList.add('spin');
  box.append(el('p','pp-sit','🎭 '+s));
  const ul=el('div','pp-use');two.forEach(x=>{const c=el('div','pp-usecard');c.append(el('b','',job(x.job).icon+' '+x.p),el('span','pp-form',x.form));ul.append(c)});
  box.append(ul,el('p','mini',(own?'From your toolkit. ':'From the essential kit. ')+'Say 3–4 sentences: your opinion → a reason → the impact → a recommendation. Use both phrases!'));
};

function renderAll(){renderBank();renderKit()}
$('#ppMatchAgain').onclick=matchGame;$('#ppQuizStart').onclick=()=>{$('#ppQuizStart').textContent='↺ New round';quizGame()};
renderAll();matchGame();

/* shortcut buttons in sections 4 and 5 */
$$('[data-goto-toolkit]').forEach(b=>b.addEventListener('click',()=>{const idx=$$('.panel').indexOf(root);const nb=$$('#nav button')[idx];if(nb)nb.click();window.scrollTo({top:0,behavior:'smooth'})}));
})();
