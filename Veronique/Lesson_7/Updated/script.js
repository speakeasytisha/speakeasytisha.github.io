'use strict';
/* =========================================================
   Véronique · New York Real Talk · Lesson 7 — APP
   ========================================================= */
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const P=id=>PLACES.find(p=>p.id===id);
const SAY={liberty:'the Statue of Liberty and Ellis Island',esb:'the Empire State Building',central:'Central Park',met:'the Met',moma:'MoMA',toprock:'Top of the Rock',stpat:'St Patrick’s Cathedral and Fifth Avenue',broadway:'a Broadway show in Times Square',grand:'Grand Central Terminal',summit:'SUMMIT One Vanderbilt',bryant:'Bryant Park and the Public Library',highline:'the High Line',chelsea:'Chelsea Market',little:'Little Island',whitney:'the Whitney Museum',edge:'Edge at Hudson Yards',flatiron:'the Flatiron Building',village:'Greenwich Village',soho:'SoHo, Little Italy and Chinatown',tenement:'the Tenement Museum','911':'the 9/11 Memorial and Museum',oneworld:'One World Observatory',wallst:'Wall Street and the Charging Bull',battery:'the Battery',siferry:'the Staten Island Ferry',brooklyn:'the Brooklyn Bridge and DUMBO',williamsburg:'Williamsburg',ferry:'the NYC Ferry',tram:'the Roosevelt Island Tram',natural:'the Natural History Museum',guggenheim:'the Guggenheim',intrepid:'the Intrepid Museum',coney:'Coney Island'};
const VERB={broadway:['see','seeing'],ferry:['take','taking'],siferry:['take','taking'],tram:['take','taking'],village:['explore','exploring'],soho:['explore','exploring'],williamsburg:['explore','exploring'],central:['walk in','walking in'],highline:['walk along','walking along'],brooklyn:['walk across','walking across'],chelsea:['have lunch at','having lunch at']};
const nm=p=>SAY[p.id]||p.name;
const act=(p,f='base')=>`${(VERB[p.id]||['visit','visiting'])[f==='ing'?1:0]} ${nm(p)}`;
const cap=t=>t.charAt(0).toUpperCase()+t.slice(1);
const SLOTS=['Morning','Afternoon','Evening'];
const SLOT_ICON={Morning:'☀️',Afternoon:'🌤️',Evening:'🌙'};
const SLOT_CAP={Morning:3.5,Afternoon:4.5,Evening:3.5};
const DAY_COLORS=['#EE352E','#0039A6','#00933C','#FF6319','#B933AD','#00ADD0','#996633','#6CBE45','#D4A100','#808183'];
const NYC={lat:40.7128,lng:-74.0060};
const KEY='veronique_nyc_lesson7_v6';

/* ---------------- STATE ---------------- */
let state;
try{state=JSON.parse(localStorage.getItem(KEY))||null}catch{state=null}
if(!state){
  state={};
  try{ // bring back what Véronique already saved in the previous version
    const old=JSON.parse(localStorage.getItem('veronique_nyc_v2'));
    if(old){state.wish=(old.selected||[]).filter(P);state.plan=old.assignments||{};if(old.start){state.arrive=old.start;}state.trainer=old.trainer||{};if(old.notes)state.trainer.extra=old.notes;}
  }catch{}
}
const D={wish:[],plan:{},dayNotes:{},weather:{},weatherOverride:{},answers:{},awarded:{},points:0,writing:{},scenario:{},trainer:{},unit:'C',accent:'en-US',rate:0.9,hotel:'midtown',companion:'',games:{},spokenNotes:{},speakChecks:{},rescueLog:[],rating:0,ratingComment:''};
for(const k in D) if(state[k]===undefined) state[k]=D[k];
if(!state.arrive) state.arrive='2027-05-03';
if(!state.depart){const d=parseISO(state.arrive);d.setDate(d.getDate()+13);state.depart=iso(d);}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(state))}catch{}};

/* ---------------- DATES ---------------- */
function parseISO(s){const [y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d,12);}
function iso(d){return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');}
function addDays(s,n){const d=parseISO(s);d.setDate(d.getDate()+n);return iso(d);}
const longDay=s=>parseISO(s).toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long'});
const shortDay=s=>parseISO(s).toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short'});
const weekday=s=>parseISO(s).toLocaleDateString('en-GB',{weekday:'long'});
const frDay=s=>parseISO(s).toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'});
function tripDays(){const out=[];let d=state.arrive;if(!d||!state.depart||state.depart<d)return [d||'2027-05-03'];while(d<=state.depart&&out.length<31){out.push(d);d=addDays(d,1);}return out;}
const dayIndex=d=>tripDays().indexOf(d);
const dayColor=d=>DAY_COLORS[Math.max(0,dayIndex(d))%DAY_COLORS.length];
const plannedIds=d=>SLOTS.flatMap(s=>(state.plan[d]?.[s]||[]));
const plannedCount=()=>tripDays().reduce((n,d)=>n+plannedIds(d).length,0);
function placeDays(id){return tripDays().filter(d=>plannedIds(d).includes(id));}

/* ---------------- HELPERS ---------------- */
function hash(str){let h=2166136261;for(const c of str){h^=c.charCodeAt(0);h=Math.imul(h,16777619);}return h>>>0;}
function seeded(seed){let s=hash(String(seed))||1;return()=>{s^=s<<13;s>>>=0;s^=s>>17;s^=s<<5;s>>>=0;return s/4294967296;};}
function order(key,n){return [...Array(n).keys()].sort((a,b)=>hash(key+'#'+a)-hash(key+'#'+b));}
function shuffle(arr,seed){const r=seeded(seed);const a=[...arr];for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function toast(msg){const t=$('#toast');t.textContent=msg;t.classList.add('show');clearTimeout(toast._t);toast._t=setTimeout(()=>t.classList.remove('show'),2300);}
function award(key,n,msg){if(state.awarded[key])return;state.awarded[key]=1;state.points+=n;save();renderHero();toast(`⭐ +${n} ${msg||''}`);}
function joinAnd(a){return a.length<2?a.join(''):a.slice(0,-1).join(', ')+' and '+a[a.length-1];}
const cToF=c=>Math.round(c*9/5+32);
function temp(c){return state.unit==='F'?`${cToF(c)}°F`:`${Math.round(c)}°C`;}
function tempBoth(c){return `${Math.round(c)}°C (${cToF(c)}°F)`;}
function download(name,content){const a=document.createElement('a'),url=URL.createObjectURL(new Blob([content],{type:'text/plain;charset=utf-8'}));a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1500);}

/* ---------------- SPEECH ---------------- */
let voices=[];
function loadVoices(){voices='speechSynthesis' in window?speechSynthesis.getVoices():[];}
if('speechSynthesis' in window){loadVoices();speechSynthesis.onvoiceschanged=loadVoices;}
function pickVoice(){
  const want=state.accent, norm=v=>v.lang.replace('_','-');
  const list=voices.filter(v=>norm(v).toLowerCase()===want.toLowerCase());
  const pref=['Google','Samantha','Daniel','Serena','Aaron','Microsoft Aria','Microsoft Jenny','Microsoft Sonia','Karen'];
  for(const p of pref){const v=list.find(x=>x.name.includes(p));if(v)return v;}
  return list[0]||voices.find(v=>norm(v).startsWith('en'))||null;
}
function speak(text){
  if(!('speechSynthesis' in window)){toast('🔇 Audio is not available in this browser.');return;}
  speechSynthesis.cancel();
  const clean=String(text).replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu,'').replace(/°F/g,' degrees Fahrenheit').replace(/°C/g,' degrees Celsius').replace(/\s+/g,' ').trim();
  const u=new SpeechSynthesisUtterance(clean);const v=pickVoice();if(v)u.voice=v;u.lang=state.accent;u.rate=+state.rate||0.9;speechSynthesis.speak(u);
}
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-say]');if(b){e.preventDefault();speak(b.dataset.say);return;}
  const t=e.target.closest('[data-speak-target]');if(t){const el=$(t.dataset.speakTarget);if(el)speak(el.innerText);}
});

/* ---------------- RECORDER ---------------- */
const recordings={};let recCount=0;
function mountRecorders(root=document){
  root.querySelectorAll('.recorder[data-rec]').forEach(box=>{
    if(box.dataset.ready)return;box.dataset.ready=1;const name=box.dataset.rec;
    box.innerHTML=`<span class="recLabel">🎙️ Record yourself</span><button type="button" class="btn rec" data-act="rec">● Record</button><button type="button" class="btn soft" data-act="stop" disabled>■ Stop</button><button type="button" class="btn soft" data-act="play" ${recordings[name]?'':'disabled'}>▶ Play me</button><button type="button" class="btn soft" data-act="dl" ${recordings[name]?'':'disabled'}>⬇ Download</button><span class="recStatus" aria-live="polite"></span>`;
    let mr=null,chunks=[];const st=box.querySelector('.recStatus');const btn=a=>box.querySelector(`[data-act="${a}"]`);
    btn('rec').onclick=async()=>{
      if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder){st.textContent='Recording is not available in this browser.';return;}
      try{const stream=await navigator.mediaDevices.getUserMedia({audio:true});chunks=[];mr=new MediaRecorder(stream);
        mr.ondataavailable=ev=>ev.data.size&&chunks.push(ev.data);
        mr.onstop=()=>{stream.getTracks().forEach(t=>t.stop());const blob=new Blob(chunks,{type:mr.mimeType||'audio/webm'});if(recordings[name])URL.revokeObjectURL(recordings[name].url);recordings[name]={url:URL.createObjectURL(blob),type:blob.type};recCount++;st.textContent='✓ Saved — listen to yourself!';btn('play').disabled=false;btn('dl').disabled=false;btn('rec').disabled=false;btn('stop').disabled=true;box.classList.remove('on');award('rec:'+name,3,'for speaking!');renderStats();};
        mr.start();box.classList.add('on');st.textContent='Recording… speak now!';btn('rec').disabled=true;btn('stop').disabled=false;
      }catch{st.textContent='Microphone blocked — allow it in your browser settings.';}
    };
    btn('stop').onclick=()=>{if(mr&&mr.state!=='inactive')mr.stop();};
    btn('play').onclick=()=>{if(recordings[name])new Audio(recordings[name].url).play();};
    btn('dl').onclick=()=>{const r=recordings[name];if(!r)return;const a=document.createElement('a');a.href=r.url;a.download=`Veronique_${name}.${r.type.includes('ogg')?'ogg':r.type.includes('mp4')?'m4a':'webm'}`;document.body.appendChild(a);a.click();a.remove();};
  });
}

/* ---------------- MULTIPLE CHOICE (shuffled) ---------------- */
const MCQ_REG={};
function renderMCQ(sel,key,items,opts={}){
  MCQ_REG[key]=items;
  const host=typeof sel==='string'?$(sel):sel;if(!host)return;
  host.innerHTML=items.map((q,i)=>{const k=key+':'+i,ans=state.answers[k],ord=order(k+q[0],q[1].length);
    return `<div class="question"><span class="number">${opts.label||'PRACTICE'} ${i+1} / ${items.length}</span><h4>${esc(q[0])}</h4>
    <div class="answers">${ord.map(j=>`<button type="button" data-i="${i}" data-a="${j}" class="${ans===j?(j===q[2]?'correct':'incorrect'):(ans!==undefined&&j===q[2]?'reveal':'')}" ${ans!==undefined?'disabled':''}>${esc(q[1][j])}</button>`).join('')}</div>
    <div class="helpBtns"><button type="button" class="btn soft small" data-hint="${i}">💡 Hint</button><button type="button" class="btn soft small" data-show="${i}">👁 Answer</button>${ans!==undefined?`<button type="button" class="btn soft small" data-say="${esc(q[1][q[2]])}">▶</button>`:''}</div>
    <p class="feedback ${ans===undefined?'':ans===q[2]?'good':'bad'}" id="fb-${esc(k).replace(/[^a-z0-9]/gi,'_')}">${ans===undefined?'':ans===q[2]?'✓ Correct! '+esc(q[3]):'✗ Not quite. '+esc(q[3])}</p></div>`;}).join('')
    +(opts.reset===false?'':`<button type="button" class="btn soft small resetBtn">↺ Try again</button>`);
  const fb=i=>host.querySelector('#fb-'+(key+':'+i).replace(/[^a-z0-9]/gi,'_'));
  host.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{const i=+b.dataset.i,a=+b.dataset.a;state.answers[key+':'+i]=a;if(a===items[i][2])award('q:'+key+':'+i,1);save();renderMCQ(host,key,items,opts);renderStats();opts.onAnswer&&opts.onAnswer();});
  host.querySelectorAll('[data-hint]').forEach(b=>b.onclick=()=>{fb(+b.dataset.hint).textContent='💡 '+items[+b.dataset.hint][3];});
  host.querySelectorAll('[data-show]').forEach(b=>b.onclick=()=>{const q=items[+b.dataset.show];fb(+b.dataset.show).textContent='👁 '+q[1][q[2]]+' — '+q[3];});
  const r=host.querySelector('.resetBtn');if(r)r.onclick=()=>{items.forEach((q,i)=>delete state.answers[key+':'+i]);save();renderMCQ(host,key,items,opts);renderStats();};
}
function tabs(sel,labels,active,onPick){const host=$(sel);host.innerHTML=labels.map((l,i)=>`<button type="button" class="tab ${i===active?'active':''}" data-tab="${i}">${l}</button>`).join('');host.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{host.querySelectorAll('.tab').forEach(x=>x.classList.remove('active'));b.classList.add('active');onPick(+b.dataset.tab);});onPick(active);}

/* =========================================================
   WEATHER
   ========================================================= */
const W_CODES=[
 [[0],'sun','☀️','sunny','clear skies'],[[1],'sun','🌤️','mostly sunny','sunshine'],[[2],'partly','⛅','partly cloudy','sunny spells'],[[3],'cloud','☁️','cloudy','grey skies'],
 [[45,48],'fog','🌫️','foggy','fog'],[[51,53,55,56,57],'drizzle','🌦️','drizzly','some drizzle'],[[61,63],'rain','🌧️','rainy','rain'],[[65],'rain','🌧️','very rainy','heavy rain'],
 [[66,67],'rain','🧊','icy','freezing rain'],[[71,73,75,77,85,86],'snow','❄️','snowy','snow'],[[80,81],'showers','🌦️','showery','a few showers'],[[82],'rain','⛈️','very rainy','heavy showers'],[[95,96,99],'storm','⛈️','stormy','thunderstorms']];
function codeInfo(c){return W_CODES.find(x=>x[0].includes(c))||W_CODES[2];}
function tempWord(t){return t>=30?'hot':t>=24?'warm':t>=17?'mild':t>=11?'cool':t>=4?'chilly':'freezing';}
const TEMP_EMO={hot:'🥵',warm:'😎',mild:'🙂',cool:'🍂',chilly:'🥶',freezing:'🧊'};
function practiceDay(d){
  const r=seeded('w'+d),m=parseISO(d).getMonth(),[hi,lo]=NYC_NORMALS[m],max=hi+(r()*8-4),min=lo+(r()*6-3);
  const x=r(),wet=x<0.3,snow=wet&&max<3;
  const code=snow?73:wet?(r()<0.25?95:r()<0.5?61:80):[0,1,2,2,3][Math.floor(r()*5)];
  return {code,max:+max.toFixed(1),min:+Math.min(min,max-3).toFixed(1),pp:wet?Math.round(55+r()*35):Math.round(r()*25),rain:wet?+(2+r()*12).toFixed(1):0,wind:Math.round(8+r()*28),src:'practice'};
}
function getW(d){
  const base=state.weather[d]||practiceDay(d);const o=state.weatherOverride[d];
  return o!==undefined?{...base,code:o,pp:[61,63,65,80,81,82,95,96,99,51,53,55,71,73,75].includes(o)?85:5,rain:[61,63,65,80,81,82,95,96,99].includes(o)?10:0,sim:true}:base;
}
function wInfo(d){
  const w=getW(d),[,cat,emo,adj,noun]=codeInfo(w.code);
  const wet=['drizzle','rain','showers','snow','storm'].includes(cat)||(w.pp!=null&&w.pp>=60)||(w.rain>=4);
  const heavy=cat==='storm'||w.code===65||w.code===82||w.rain>=12;
  const windy=w.wind>=30;const tw=tempWord(w.max);
  return {...w,cat,emo,adj,noun,wet,heavy,windy,tw,good:!wet&&w.max>=12&&w.max<=31&&!(windy&&w.max<12)};
}
function weatherSentence(d,{fr=false}={}){
  const i=wInfo(d);const lead=i.src==='history'&&!i.sim?'It will probably be':'It’s going to be';
  let s;
  if(i.cat==='storm') s=`${i.src==='history'&&!i.sim?'There will probably be':'There are going to be'} thunderstorms, and it’ll be ${i.tw}`;
  else if(['showers','drizzle'].includes(i.cat)) s=`${lead} ${i.tw}, with ${i.noun}`;
  else if(i.cat==='rain') s=`${lead} ${i.tw} and ${i.adj}`;
  else if(i.cat==='snow') s=`${lead} ${i.tw} and snowy`;
  else s=`${lead} ${i.tw} and ${i.adj}`;
  s+=`, with a high of ${tempBoth(i.max)}`;
  if(i.windy) s+=`. It’ll be windy, too`;
  return s+'.';
}

async function fetchJSON(url,ms=9000){const c=new AbortController();const t=setTimeout(()=>c.abort(),ms);try{const r=await fetch(url,{signal:c.signal});if(!r.ok)throw new Error(r.status);return await r.json();}finally{clearTimeout(t);}}
let weatherLoading=false;
async function loadWeather(force=false){
  const days=tripDays();if(weatherLoading)return;
  if(!force&&days.every(d=>state.weather[d]&&state.weather[d].src!=='practice'&&state.weatherFetched&&Date.now()-state.weatherFetched<3*3600e3)){renderWeather();return;}
  weatherLoading=true;renderWeather(true);
  const today=iso(new Date()),fcEnd=addDays(today,15),histEnd=addDays(today,-6);
  const fc=days.filter(d=>d>=today&&d<=fcEnd);
  const refOf=d=>{let k=d<=histEnd?0:1;let r;do{const x=parseISO(d);x.setFullYear(x.getFullYear()-k);r=iso(x);k++;}while(r>histEnd&&k<5);return r;};
  const hist=days.filter(d=>!fc.includes(d));const refMap=Object.fromEntries(hist.map(d=>[d,refOf(d)]));
  const base=`latitude=${NYC.lat}&longitude=${NYC.lng}&timezone=America%2FNew_York`;
  let ok=0;
  try{
    if(fc.length){const j=await fetchJSON(`https://api.open-meteo.com/v1/forecast?${base}&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,precipitation_sum,wind_speed_10m_max&start_date=${fc[0]}&end_date=${fc[fc.length-1]}`);
      j.daily.time.forEach((t,i)=>{if(j.daily.temperature_2m_max[i]==null)return;state.weather[t]={code:j.daily.weather_code[i],max:j.daily.temperature_2m_max[i],min:j.daily.temperature_2m_min[i],pp:j.daily.precipitation_probability_max?.[i]??null,rain:j.daily.precipitation_sum[i]||0,wind:j.daily.wind_speed_10m_max[i]||0,src:'forecast'};ok++;});}
  }catch(e){}
  try{
    if(hist.length){const refs=Object.values(refMap).sort();const j=await fetchJSON(`https://archive-api.open-meteo.com/v1/archive?${base}&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,wind_speed_10m_max&start_date=${refs[0]}&end_date=${refs[refs.length-1]}`);
      const byRef={};j.daily.time.forEach((t,i)=>byRef[t]=i);
      hist.forEach(d=>{const i=byRef[refMap[d]];if(i===undefined||j.daily.temperature_2m_max[i]==null)return;state.weather[d]={code:j.daily.weather_code[i],max:j.daily.temperature_2m_max[i],min:j.daily.temperature_2m_min[i],pp:null,rain:j.daily.precipitation_sum[i]||0,wind:j.daily.wind_speed_10m_max[i]||0,src:'history',ref:refMap[d]};ok++;});}
  }catch(e){}
  days.forEach(d=>{if(!state.weather[d])state.weather[d]=practiceDay(d);});
  if(ok)state.weatherFetched=Date.now();
  weatherLoading=false;save();refreshAll();
}
function renderWeather(loading=false){
  const days=tripDays();
  const srcs=new Set(days.map(d=>getW(d).src));
  const note=[];
  if(loading) note.push('<span class="loading">⏳ Loading New York weather…</span>');
  if(srcs.has('forecast')) note.push('📡 <b>Live forecast</b> (Open-Meteo) for the next 16 days — it changes every day, so check again just before you leave.');
  if(srcs.has('history')){const ex=days.find(d=>getW(d).src==='history');note.push(`📊 Your dates are more than 16 days away, so no forecast exists yet. We use the <b>real weather recorded in New York on the same dates</b> ${ex?`(e.g. ${esc(getW(ex).ref)})`:''} — a realistic idea of what to expect.`);}
  if(srcs.has('practice')) note.push('🧪 <b>Practice weather</b> based on New York monthly averages (live data could not load — check your internet connection and press “Update weather”).');
  if(Object.keys(state.weatherOverride).length) note.push('🎲 Some days use <b>simulated weather</b> (from the games). <button type="button" class="linkBtn" id="clearSim">Restore the real data</button>');
  $('#weatherSourceNote').innerHTML=note.map(n=>`<p>${n}</p>`).join('');
  const cs=$('#clearSim');if(cs)cs.onclick=()=>{state.weatherOverride={};save();refreshAll();};
  $$('[data-unit]').forEach(b=>b.classList.toggle('active',b.dataset.unit===state.unit));
  $('#weatherStrip').innerHTML=days.map((d,n)=>{const i=wInfo(d);return `<button type="button" class="wDay ${i.good?'good':i.wet?'wet':''} ${state.activeDay===d?'active':''} ${i.sim?'sim':''}" data-wday="${d}" style="--dc:${dayColor(d)}"><small>Day ${n+1}</small><b>${esc(shortDay(d))}</b><span class="wEmo">${i.emo}</span><span class="wTemp">${temp(i.max)} <em>${temp(i.min)}</em></span><span class="wMeta">${i.pp!=null?'💧'+i.pp+'%':i.rain>=1?'💧'+Math.round(i.rain)+' mm':'💧 dry'}${i.windy?' · 💨':''}</span><span class="wTag">${i.good?'👍 Great outside':i.wet?'☔ Indoor day':'⛅ Mixed'}</span></button>`;}).join('');
  $$('[data-wday]').forEach(b=>b.onclick=()=>{state.activeDay=b.dataset.wday;save();renderWeather();renderDescribe();});
}

/* ---- Describe a day ---- */
const SKY_CHOICES=[['sun','☀️ sunny'],['partly','⛅ partly cloudy'],['cloud','☁️ cloudy'],['showers','🌦️ showery'],['rain','🌧️ rainy'],['storm','⛈️ stormy'],['snow','❄️ snowy'],['fog','🌫️ foggy']];
const TEMP_CHOICES=['hot','warm','mild','cool','chilly','freezing'];
function renderDescribe(){
  const days=tripDays();if(!days.includes(state.activeDay))state.activeDay=days[0];
  const d=state.activeDay,i=wInfo(d),n=dayIndex(d)+1;
  const wish=state.wish.map(P).filter(Boolean);
  const fit=wish.filter(p=>i.wet?p.setting!=='out':true),risky=wish.filter(p=>i.wet&&p.setting==='out');
  const saved=state.games['desc:'+d]||{};
  $('#dayDescribe').innerHTML=`<div class="describeGrid">
   <div class="bigWeather" style="--dc:${dayColor(d)}"><small>DAY ${n} · ${esc(longDay(d).toUpperCase())}</small><div class="bigEmo">${i.emo}</div><b>${esc(i.adj)} · ${TEMP_EMO[i.tw]} ${esc(i.tw)}</b>
   <p>High ${tempBoth(i.max)} · Low ${tempBoth(i.min)}<br>${i.pp!=null?`Chance of rain: ${i.pp}%`:`Rain recorded: ${Math.round(i.rain)} mm`} · Wind: ${Math.round(i.wind)} km/h ${i.windy?'💨':''}</p>
   <label class="tiny">🎲 Simulate other weather (class game)<select id="simSel"><option value="">— real data —</option>${[[0,'☀️ sunny'],[2,'⛅ partly cloudy'],[3,'☁️ cloudy'],[80,'🌦️ showers'],[63,'🌧️ rain'],[95,'⛈️ thunderstorms'],[73,'❄️ snow']].map(([c,l])=>`<option value="${c}" ${state.weatherOverride[d]===c?'selected':''}>${l}</option>`).join('')}</select></label></div>
   <div class="describeSteps">
    <h3>1 · Describe the weather for ${esc(weekday(d))}</h3>
    <div class="sentenceBuilder">On ${esc(weekday(d))}, it’s going to be
     <select id="dsTemp"><option value="">…temperature…</option>${TEMP_CHOICES.map(t=>`<option ${saved.t===t?'selected':''}>${t}</option>`).join('')}</select> and
     <select id="dsSky"><option value="">…sky…</option>${SKY_CHOICES.map(([c,l])=>`<option value="${c}" ${saved.s===c?'selected':''}>${l}</option>`).join('')}</select>, with a high of <b>${temp(i.max)}</b>.</div>
    <div class="helpBtns"><button type="button" class="btn primary" id="dsCheck">✓ Check</button><button type="button" class="btn soft" data-say="${esc(weatherSentence(d))}">▶ Model sentence</button></div>
    <p class="feedback" id="dsFb"></p>
    <h3>2 · So… what kind of day is it?</h3>
    <div class="answers three" id="dsPlan">${[['out','🌳 A perfect day to be outside — walks, parks, bridges!'],['in','🏛️ An indoor day — museums, markets, shows.'],['mix','⛅ Outside in the morning, inside later (or the opposite).']].map(([k,l])=>`<button type="button" data-ds="${k}" class="${saved.p===k?(dsGood(i,k)?'correct':'incorrect'):''}">${l}</button>`).join('')}</div>
    <p class="feedback" id="dsPlanFb">${saved.p?dsFeedback(i,saved.p):''}</p>
    <h3>3 · Your wish list for this day</h3>
    <div class="fitList">${wish.length?`${fit.length?`<p><b>✅ Good choices:</b> ${fit.map(p=>`${p.icon} ${esc(p.name)}`).join(' · ')}</p>`:''}${risky.length?`<p><b>⚠️ Risky in this weather:</b> ${risky.map(p=>`${p.icon} ${esc(p.name)}`).join(' · ')}</p>`:''}`:'<p class="tip">Your wish list is empty — add places in <a href="#explore">Explore</a>.</p>'}</div>
    <div class="bigSentence small" id="dsSentence">${esc(describeModel(d))}</div>
    <div class="helpBtns"><button type="button" class="btn soft" data-speak-target="#dsSentence">▶ Listen</button></div>
    <div class="recorder" data-rec="weather-${d}"></div>
   </div></div>`;
  $('#simSel').onchange=e=>{if(e.target.value==='')delete state.weatherOverride[d];else state.weatherOverride[d]=+e.target.value;save();refreshAll();};
  $('#dsTemp').onchange=$('#dsSky').onchange=()=>{state.games['desc:'+d]={...state.games['desc:'+d],t:$('#dsTemp').value,s:$('#dsSky').value};save();};
  $('#dsCheck').onclick=()=>{
    const t=$('#dsTemp').value,s=$('#dsSky').value,fb=$('#dsFb');if(!t||!s){fb.textContent='Choose a temperature word AND a sky word.';return;}
    const ti=TEMP_CHOICES.indexOf(t),ri=TEMP_CHOICES.indexOf(i.tw);
    const skyOK=s===i.cat||(i.cat==='drizzle'&&['showers','rain'].includes(s))||(i.cat==='sun'&&s==='partly'&&i.code===1)||(i.cat==='partly'&&['sun','cloud'].includes(s));
    const tOK=Math.abs(ti-ri)<=1;
    fb.className='feedback '+(skyOK&&tOK?'good':'bad');
    fb.textContent=skyOK&&tOK?`✓ Great! ${weatherSentence(d)}`:`${tOK?'✓ Temperature OK. ':`✗ Temperature: with ${temp(i.max)}, “${i.tw}” is better. `}${skyOK?'✓ Sky OK.':`✗ Sky: look at the icon ${i.emo} — it’s “${i.adj}”.`}`;
    if(skyOK&&tOK)award('desc:'+d,2,'weather described!');
  };
  $$('[data-ds]').forEach(b=>b.onclick=()=>{state.games['desc:'+d]={...state.games['desc:'+d],p:b.dataset.ds};if(dsGood(i,b.dataset.ds))award('dsplan:'+d,1);save();renderDescribe();});
  mountRecorders($('#dayDescribe'));
}
function dsGood(i,k){return i.wet?(k==='in'||(k==='mix'&&!i.heavy)):i.good?(k==='out'||k==='mix'):(k!=='out'||!i.windy);}
function dsFeedback(i,k){return dsGood(i,k)?`✓ Logical! ${i.wet?'Rain is expected, so an indoor plan is safer.':i.good?'The weather looks good, so make the most of it outside!':'It’s not perfect weather, so a mix is sensible.'}`:`✗ Think again: it’s going to be ${i.adj} and ${i.tw}.`;}
function describeModel(d){
  const i=wInfo(d),wish=state.wish.map(P).filter(Boolean);
  const out=wish.find(p=>p.setting==='out'),inn=wish.find(p=>p.setting==='in')||P('moma');
  let s=weatherSentence(d)+' ';
  if(i.wet) s+=`It might rain${i.heavy?' heavily':''}, so it’s a good day for ${nm(inn)}. We could go there in the morning${out?`, and keep ${nm(out)} for a sunnier day`:''}.`;
  else if(i.good) s+=`It’s a perfect day to be outside, so we’re going to ${out?act(out):'walk in Central Park'}. ${i.max>=27?'It’ll be hot, so let’s take a break indoors after lunch.':'Let’s take a light jacket in case it gets cooler in the evening.'}`;
  else s+=`It isn’t ideal for a long walk, so we could do something outside in the morning and visit ${nm(inn)} in the afternoon.`;
  return s;
}

/* ---- Weather words: vocab cards, memory, thermometer, detective, checks ---- */
function initWords(){
  const cats=Object.keys(WEATHER_VOCAB);
  tabs('#vocabTabs',cats,0,i=>{const list=WEATHER_VOCAB[cats[i]];
    $('#vocabCards').innerHTML=list.map(([e,en,fr,ex],j)=>`<div class="flip" tabindex="0" data-flip><div class="flipInner"><div class="front"><span class="fEmo ${PALE_EMO.includes(e)?'pale':''}">${e}</span><b>${esc(en)}</b><small>tap to flip ↻</small></div><div class="back"><b>${esc(fr)}</b><p>${esc(ex)}</p></div></div><button type="button" class="miniPlay" data-say="${esc(en+'. '+ex)}" aria-label="Listen">▶</button></div>`).join('');
    $$('[data-flip]').forEach(f=>{const t=()=>f.classList.toggle('flipped');f.addEventListener('click',e=>{if(!e.target.closest('.miniPlay'))t();});f.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();t();}});});
  });
  newMemory();$('#memoryReset').onclick=newMemory;
  thermoRound();$('#thermoNext').onclick=thermoRound;
  $('#forecastClips').innerHTML=FORECAST_CLIPS.map((c,i)=>`<div class="clip"><div class="clipHead"><span class="clipNum">📻 ${i+1}</span><button type="button" class="btn primary small" data-say="${esc(c.text)}">▶ Listen</button></div><div id="clipQ${i}"></div><details><summary>📄 Show the script</summary><p>${esc(c.text)}</p><p class="french">${esc(c.fr)}</p></details></div>`).join('');
  FORECAST_CLIPS.forEach((c,i)=>renderMCQ('#clipQ'+i,'clip'+i,[[c.q,c.opts,c.a,c.fr]],{label:'LISTEN',reset:false}));
  const checks=[['Choose the natural sentence for “Il fait soleil.”',['It’s sunny.','It makes sun.','It has sun.'],0,'It is + adjective.'],['Rain is falling right now.',['It’s raining.','It rains now.','It’s rainy now.'],0,'Present continuous for now.'],['“Il y a du vent.”',['It’s windy.','There is windy.','It makes wind.'],0,'windy = adjective.'],['“70% chance of showers” means…',['Rain is possible, probably at times.','It will rain all day for sure.','It will snow.'],0,'A percentage = probability.']];
  renderMCQ('#weatherChecks','wcheck',checks);
}
const PALE_EMO=['🌫️','☁️','🌁'];
let mem={cards:[],open:[],moves:0,found:0,lock:false};
function newMemory(){
  const cards=shuffle(MEMORY_PAIRS.flatMap(([e,w],i)=>[{k:i,t:e,type:'e'},{k:i,t:w,type:'w'}]),'mem'+Date.now());
  mem={cards,open:[],moves:0,found:0,lock:false};drawMemory();
}
function drawMemory(){
  $('#memoryGrid').innerHTML=mem.cards.map((c,i)=>`<button type="button" class="mem ${c.done?'done':''} ${mem.open.includes(i)||c.done?'open':''} ${c.type} ${c.type==='e'&&PALE_EMO.includes(c.t)?'pale':''}" data-mem="${i}"><span>${mem.open.includes(i)||c.done?esc(c.t):'🗽'}</span></button>`).join('');
  $('#memoryStatus').textContent=`Moves: ${mem.moves} · Pairs: ${mem.found}/8${mem.found===8?' — 🎉 Bravo!':''}`;
  $$('[data-mem]').forEach(b=>b.onclick=()=>{
    const i=+b.dataset.mem,c=mem.cards[i];if(mem.lock||c.done||mem.open.includes(i))return;
    mem.open.push(i);if(c.type==='w')speak(c.t);
    if(mem.open.length===2){mem.moves++;const [a,bb]=mem.open.map(x=>mem.cards[x]);
      if(a.k===bb.k){a.done=bb.done=true;mem.found++;mem.open=[];if(mem.found===8){award('memory',5,'memory master!');state.games.memoryBest=Math.min(state.games.memoryBest||99,mem.moves);save();}}
      else{mem.lock=true;setTimeout(()=>{mem.open=[];mem.lock=false;drawMemory();},850);}}
    drawMemory();});
}
let thermo={};
function thermoRound(){
  const r=Math.random,toC=r()<0.5;let c=Math.round(-5+r()*40);const f=cToF(c);
  const right=toC?`${c}°C`:`${f}°F`;const ds=new Set([right]);
  while(ds.size<3){const off=(r()<.5?-1:1)*(5+Math.floor(r()*10));ds.add(toC?`${c+off}°C`:`${f+off*2}°F`);}
  thermo={right,opts:shuffle([...ds],String(r()))};
  $('#thermoQ').textContent=toC?`The forecast says ${f}°F. What's that in °C?`:`In Paris it's ${c}°C. What will a New Yorker say?`;
  $('#thermoFb').textContent='';
  $('#thermoOpts').innerHTML=thermo.opts.map(o=>`<button type="button" data-th="${o}">${o}</button>`).join('');
  $$('[data-th]').forEach(b=>b.onclick=()=>{const ok=b.dataset.th===thermo.right;b.classList.add(ok?'correct':'incorrect');$$('[data-th]').forEach(x=>{x.disabled=true;if(x.dataset.th===thermo.right)x.classList.add('correct');});
    const cc=parseInt(thermo.right);const cVal=thermo.right.includes('C')?cc:Math.round((cc-32)*5/9);
    $('#thermoFb').textContent=`${ok?'✓ Yes!':'✗ It’s '+thermo.right+'.'} That’s ${tempWord(cVal)} ${TEMP_EMO[tempWord(cVal)]} — “It’s ${tempWord(cVal)} today.”`;
    if(ok){state.games.thermo=(state.games.thermo||0)+1;award('thermo'+state.games.thermo,1);save();}});
}

/* =========================================================
   TRIP SETUP
   ========================================================= */
function initTrip(){
  $('#hotelArea').innerHTML=HOTEL_AREAS.map(h=>`<option value="${h.id}">${esc(h.label)}</option>`).join('');
  $('#arrive').value=state.arrive;$('#depart').value=state.depart;$('#hotelArea').value=state.hotel;$('#companion').value=state.companion;
  const upd=()=>{let a=$('#arrive').value,dp=$('#depart').value;if(!a)return;const d0=Math.round((parseISO(a)-parseISO(state.arrive))/864e5);if(d0&&dp===state.depart){dp=addDays(dp,d0);$('#depart').value=dp;}if(!dp||dp<a){dp=addDays(a,6);$('#depart').value=dp;}if((parseISO(dp)-parseISO(a))/864e5>30){dp=addDays(a,30);$('#depart').value=dp;toast('Maximum 31 days in this planner.');}
    const changed=a!==state.arrive||dp!==state.depart;const delta=Math.round((parseISO(a)-parseISO(state.arrive))/864e5);if(delta){const mv=o=>Object.fromEntries(Object.entries(o).map(([k,v])=>[addDays(k,delta),v]));state.plan=mv(state.plan);state.dayNotes=mv(state.dayNotes);state.weatherOverride=mv(state.weatherOverride);if(Object.keys(state.plan).length)toast('📅 Your plan moved with your new dates');}state.arrive=a;state.depart=dp;save();if(changed){state.activeDay=a;loadWeather(true);}refreshAll();};
  $('#arrive').onchange=upd;$('#depart').onchange=upd;
  $('#hotelArea').onchange=e=>{state.hotel=e.target.value;save();refreshAll();};
  $('#companion').oninput=e=>{state.companion=e.target.value;save();renderTripSummary();};
}
const hotel=()=>HOTEL_AREAS.find(h=>h.id===state.hotel)||HOTEL_AREAS[0];
function renderTripSummary(){
  const days=tripDays(),n=days.length,nights=n-1,comp=state.companion.trim();
  const month=parseISO(state.arrive).toLocaleDateString('en-GB',{month:'long'});
  $('#tripSummary').innerHTML=`<div class="sumCard"><span>📅</span><b>${n} days · ${nights} nights</b><small>${esc(shortDay(days[0]))} → ${esc(shortDay(days[n-1]))}</small></div><div class="sumCard"><span>🏨</span><b>${esc(hotel().label)}</b><small>starting point for your routes</small></div><div class="sumCard"><span>🌡️</span><b>${esc(month)} in New York</b><small>average high ${tempBoth(NYC_NORMALS[parseISO(state.arrive).getMonth()][0])}</small></div><div class="sumCard"><span>❤️</span><b>${state.wish.length} places</b><small>in your wish list</small></div>`;
  $('#tripSentence').textContent=`We’re flying to New York on ${longDay(days[0])}${comp?`, and I’m travelling with ${comp}`:''}. We’re staying for ${n} days, in ${hotel().label.split(' · ')[0]}, and we’re flying home on ${longDay(days[n-1])}. I can’t wait!`;
  $('#tripSentenceFr').textContent=`(Present continuous = un voyage organisé, avec billets et hôtel. « Nous partons le ${frDay(days[0])}… »)`;
}

/* =========================================================
   EXPLORE
   ========================================================= */
const SET_BADGE={in:['☔','Indoors · rainy-day plan'],out:['☀️','Outdoors · needs good weather'],mix:['⛅','Indoors + outdoors']};
function initExplore(){
  $('#fCategory').innerHTML='<option value="">All categories</option>'+[...new Set(PLACES.map(p=>p.category))].map(c=>`<option>${esc(c)}</option>`).join('');
  $('#fArea').innerHTML='<option value="">All areas</option>'+[...new Set(PLACES.map(p=>p.area))].map(c=>`<option>${esc(c)}</option>`).join('');
  ['fCategory','fArea','fSetting','fMust'].forEach(id=>$('#'+id).onchange=renderPlaces);$('#fSearch').oninput=renderPlaces;
  $('#placeGrid').addEventListener('click',e=>{const b=e.target.closest('[data-wish]');if(b)toggleWish(b.dataset.wish);const m=e.target.closest('[data-mapfocus]');if(m)focusPlace(m.dataset.mapfocus);});
}
function toggleWish(id){
  if(state.wish.includes(id)){if(placeDays(id).length&&!confirm('This place is already in your plan. Remove it from your wish list AND your plan?'))return;state.wish=state.wish.filter(x=>x!==id);tripDays().forEach(d=>SLOTS.forEach(s=>{if(state.plan[d]?.[s])state.plan[d][s]=state.plan[d][s].filter(x=>x!==id);}));toast('Removed from your wish list');}
  else{state.wish.push(id);award('wish:'+id,1,'added to your wish list ❤️');if(state.wish.length===5)award('wish5',3,'5 places — great list!');}
  save();refreshAll();
}
function renderPlaces(){
  const c=$('#fCategory').value,a=$('#fArea').value,s=$('#fSetting').value,m=$('#fMust').checked,q=$('#fSearch').value.toLowerCase().trim();
  const list=PLACES.filter(p=>(!c||p.category===c)&&(!a||p.area===a)&&(!s||p.setting===s)&&(!m||p.must)&&(!q||[p.name,p.desc,p.area,p.district,p.near,p.category].join(' ').toLowerCase().includes(q)))
    .sort((x,y)=>(y.must-x.must)||x.name.localeCompare(y.name));
  $('#placeCount').textContent=`${list.length} place${list.length===1?'':'s'} · ${state.wish.length} in your wish list`;
  $('#placeGrid').innerHTML=list.map(p=>{const inW=state.wish.includes(p.id),days=placeDays(p.id);return `<article class="place ${inW?'wished':''}">
   <div class="placeTop"><span class="placeIcon">${p.icon}</span><div><h3>${esc(p.name)}</h3><div class="meta">${esc(p.category)} · ${esc(p.area)}</div></div></div>
   <div class="badges">${p.must?'<span class="must">⭐ Must-see</span>':''}<span class="badge set-${p.setting}">${SET_BADGE[p.setting][0]} ${SET_BADGE[p.setting][1]}</span><span class="badge">⏱ ${esc(p.duration)}</span><span class="badge">${'👟'.repeat(p.effort)} walking</span></div>
   <p>${esc(p.desc)}</p><p class="why">💡 ${esc(p.why)}</p>
   <details><summary>More info · where, how, when</summary><div class="fact"><b>📍 Where:</b> ${esc(p.district)}<br><b>🧭 Nearby:</b> ${esc(p.near)}<br><b>🚇 Get there:</b> ${esc(p.transit)}<br><b>🕘 Best time:</b> ${esc(p.best)}<br><b>🎟 Price:</b> ${esc(p.cost)}${p.dress?`<br><b>👕 Tip:</b> ${esc(p.dress)}`:''}</div></details>
   ${days.length?`<p class="plannedOn">📅 Planned: ${days.map(d=>esc(shortDay(d))).join(', ')}</p>`:''}
   <div class="placeActions"><button type="button" class="btn ${inW?'wishOn':'primary'}" data-wish="${p.id}">${inW?'✓ In my wish list':'❤️ Add to wish list'}</button><a class="btn soft small" href="${p.url}" target="_blank" rel="noopener">🌐 Website</a><button type="button" class="btn soft small" data-mapfocus="${p.id}">📍 My map</button><a class="btn soft small" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(p.name+', New York, NY')}" target="_blank" rel="noopener">Google Maps ↗</a></div></article>`;}).join('')||'<p>No place found — try another filter.</p>';
}

/* =========================================================
   MAP (Leaflet)
   ========================================================= */
let map=null,layer=null;
function initMap(){
  if(!window.L){$('#map').hidden=true;const f=$('#mapFallback');f.hidden=false;f.innerHTML='<p>🗺️ The interactive map needs an internet connection. Meanwhile, use the 📍 Google Maps links below.</p>';return;}
  map=L.map('map',{scrollWheelZoom:false}).setView([40.745,-73.99],12);
  /* Key-free map tiles (CARTO now needs an API key). OpenStreetMap first; if it fails or the page is opened from a local file, switch to Esri streets. */
  const TILES={
    osm:['https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors'}],
    esri:['https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}',{maxZoom:19,attribution:'Tiles &copy; Esri &mdash; Esri, HERE, Garmin, &copy; OpenStreetMap contributors'}]
  };
  let base=null,errs=0;
  const useTiles=k=>{if(base)map.removeLayer(base);errs=0;base=L.tileLayer(TILES[k][0],TILES[k][1]).addTo(map);base.__k=k;
    base.on('tileerror',()=>{if(base.__k==='osm'&&++errs>=3)useTiles('esri');});};
  useTiles(location.protocol==='file:'?'esri':'osm');
  layer=L.layerGroup().addTo(map);
  map.on('click',()=>map.scrollWheelZoom.enable());
  map.on('popupopen',e=>{const el=e.popup.getElement();el&&el.querySelectorAll('[data-wish]').forEach(b=>b.onclick=ev=>{ev.preventDefault();map.closePopup();toggleWish(b.dataset.wish);});});
  if('IntersectionObserver' in window){new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)map.invalidateSize();})).observe($('#map'));}
  $('#mapDay').onchange=()=>{state.mapDay=$('#mapDay').value;save();renderMap(true);};
}
const markers={};
function pin(html,cls){return L.divIcon({html,className:'pin '+cls,iconSize:[30,30],iconAnchor:[15,15],popupAnchor:[0,-14]});}
function popupHTML(p){const inW=state.wish.includes(p.id),days=placeDays(p.id);return `<div class="pop"><b>${p.icon} ${esc(p.name)}</b><br><small>${esc(p.area)} · ${SET_BADGE[p.setting][0]} · ⏱ ${esc(p.duration)}</small>${days.length?`<br><small>📅 ${days.map(d=>esc(shortDay(d))).join(', ')}</small>`:''}<div class="popBtns"><button type="button" data-wish="${p.id}">${inW?'✓ In wish list':'❤️ Add'}</button><a href="${p.url}" target="_blank" rel="noopener">Website ↗</a></div></div>`;}
function renderMap(fit=false){
  const sel=$('#mapDay');const days=tripDays();const cur=state.mapDay||'';
  sel.innerHTML='<option value="">All my places</option>'+days.map((d,i)=>`<option value="${d}" ${cur===d?'selected':''}>Day ${i+1} · ${esc(shortDay(d))}${plannedIds(d).length?` (${plannedIds(d).length})`:''}</option>`).join('');
  if(cur&&!days.includes(cur))state.mapDay='';
  renderMapSide();
  if(!map)return;
  layer.clearLayers();for(const k in markers)delete markers[k];
  const h=hotel();L.marker([h.lat,h.lng],{icon:pin('🏨','hotel'),zIndexOffset:1000}).bindPopup(`<b>🏨 Your hotel area</b><br>${esc(h.label)}`).addTo(layer);
  const bounds=[[h.lat,h.lng]];
  PLACES.forEach(p=>{const days=placeDays(p.id),inW=state.wish.includes(p.id);let m;
    if(days.length){const d=days[0];m=L.marker([p.lat,p.lng],{icon:pin(`<span style="background:${dayColor(d)}">${dayIndex(d)+1}</span>`,'day'),zIndexOffset:500});bounds.push([p.lat,p.lng]);}
    else if(inW){m=L.marker([p.lat,p.lng],{icon:pin('❤️','wish'),zIndexOffset:300});bounds.push([p.lat,p.lng]);}
    else m=L.circleMarker([p.lat,p.lng],{radius:6,color:'#fff',weight:2,fillColor:'#8796a0',fillOpacity:.85});
    m.bindPopup(()=>popupHTML(p));m.bindTooltip(p.icon+' '+p.name,{direction:'top',offset:[0,-10]});m.addTo(layer);markers[p.id]=m;});
  const d=state.mapDay;
  if(d){const stops=dayStops(d);if(stops.length){const pts=[[h.lat,h.lng],...stops.map(p=>[p.lat,p.lng]),[h.lat,h.lng]];L.polyline(pts,{color:dayColor(d),weight:5,opacity:.85,dashArray:'2 10',lineCap:'round'}).addTo(layer);
      stops.forEach((p,i)=>{markers[p.id]?.setIcon(pin(`<span style="background:${dayColor(d)}">${i+1}</span>`,'day'));});
      if(fit)map.fitBounds(pts,{padding:[40,40]});return;}}
  if(fit&&bounds.length>1)map.fitBounds(bounds,{padding:[40,40],maxZoom:14});
}
function renderMapSide(){
  const d=state.mapDay;
  $('#mapLegend').innerHTML=`<span><i class="lg hotel">🏨</i> Hotel</span><span><i class="lg">❤️</i> Wish list</span><span><i class="lg num">1</i> Planned (day colour)</span><span><i class="lg dot"></i> Other places</span>`;
  if(!d){const wish=state.wish.map(P).filter(Boolean);$('#mapRoute').innerHTML=wish.length?`<h4>❤️ Wish list (${wish.length})</h4>${wish.map(p=>`<button type="button" class="routeStop" data-focus="${p.id}">${p.icon} ${esc(p.name)} <small>${esc(p.area)}</small></button>`).join('')}`:'<p class="tip">Add places to your wish list to see them here.</p>';}
  else{const legs=dayLegs(d);const i=wInfo(d);
    $('#mapRoute').innerHTML=`<h4 style="color:${dayColor(d)}">Day ${dayIndex(d)+1} · ${esc(longDay(d))} ${i.emo} ${temp(i.max)}</h4>`+(legs.length?legs.map(l=>legHTML(l)).join(''):'<p class="tip">Nothing planned on this day yet.</p>');}
  $$('#mapRoute [data-focus]').forEach(b=>b.onclick=()=>focusPlace(b.dataset.focus,false));
}
function focusPlace(id,scroll=true){const p=P(id);if(!p)return;if(scroll)$('#mymap').scrollIntoView({behavior:'smooth'});
  if(!map){window.open(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(p.name+', New York, NY')}`,'_blank','noopener');return;}
  setTimeout(()=>{map.invalidateSize();map.setView([p.lat,p.lng],15);markers[id]?.openPopup();},scroll?450:0);}

/* =========================================================
   ROUTES, TRAVEL TIME, WHAT TO WEAR
   ========================================================= */
function km(a,b){const R=6371,t=x=>x*Math.PI/180,dLa=t(b.lat-a.lat),dLo=t(b.lng-a.lng);const h=Math.sin(dLa/2)**2+Math.cos(t(a.lat))*Math.cos(t(b.lat))*Math.sin(dLo/2)**2;return 2*R*Math.asin(Math.sqrt(h));}
function dayStops(d){return SLOTS.flatMap(s=>(state.plan[d]?.[s]||[]).map(P).filter(Boolean));}
function leg(a,b,wet){
  const dist=km(a,b),walkMin=Math.max(2,Math.round(dist*1.3/4.8*60));
  const walk=walkMin<=(wet?12:22);
  const subMin=Math.round(10+dist*1.35/22*60);
  const mode=walk?'walk':'subway';
  return {from:a,to:b,dist,walkMin,subMin,mode,min:walk?walkMin:subMin,url:`https://www.google.com/maps/dir/?api=1&origin=${a.lat},${a.lng}&destination=${b.lat},${b.lng}&travelmode=${walk?'walking':'transit'}`};
}
function dayLegs(d){
  const stops=dayStops(d);if(!stops.length)return [];const h={...hotel(),name:'your hotel',icon:'🏨'};const wet=wInfo(d).wet;
  const pts=[h,...stops,h];const out=[];for(let i=0;i<pts.length-1;i++)out.push(leg(pts[i],pts[i+1],wet));return out;
}
function legHTML(l){
  const to=l.to.name==='your hotel'?'🏨 back to the hotel':`${l.to.icon} ${esc(l.to.name)}`;
  const how=l.mode==='walk'?`🚶 <b>${l.walkMin} min walk</b> (${l.dist.toFixed(1)} km)`:`🚇 <b>about ${l.subMin} min</b> by subway <small>(${l.dist.toFixed(1)} km — too far to walk: ${l.walkMin} min)</small>`;
  const extra=l.to.id==='liberty'?'<small>⛴️ + ferry to Liberty Island (≈15 min) — arrive early for security.</small>':l.to.id==='coney'?'<small>🚇 It’s a long ride — about 1 hour from Midtown.</small>':'';
  return `<div class="leg ${l.mode}"><div>${to}</div><div>${how} ${extra}</div><a href="${l.url}" target="_blank" rel="noopener">Directions ↗</a></div>`;
}
function walkTotal(d){const legs=dayLegs(d);return legs.reduce((n,l)=>n+(l.mode==='walk'?l.dist*1.3:0.6),0)+dayStops(d).reduce((n,p)=>n+p.walkKm,0);}
function wardrobe(d){
  const i=wInfo(d),stops=dayStops(d),walk=walkTotal(d),out=[];const T=i.max;
  if(T>=30)out.push(['🩳','Wear light, breathable clothes — it’s going to be hot.'],['💧','Take a bottle of water and plan a break indoors.']);
  else if(T>=24)out.push(['👕','A T-shirt or a light dress is perfect.']);
  else if(T>=17)out.push(['🧥','Wear layers: a T-shirt and a light jacket for the evening.']);
  else if(T>=10)out.push(['🧶','You’ll need a sweater and a jacket.']);
  else if(T>=3)out.push(['🧥','You’ll need a warm coat.']);
  else out.push(['🧣','Bundle up: a warm coat, a hat, a scarf and gloves!']);
  if(i.cat==='snow')out.push(['🥾','Wear waterproof boots — the pavements can be slippery.']);
  else if(i.heavy)out.push(['🌂','Take a raincoat and an umbrella — heavy rain or storms are expected.']);
  else if(i.wet)out.push(['☂️','Bring an umbrella in case it rains.']);
  if(['sun','partly'].includes(i.cat)&&T>=20)out.push(['🕶️','Don’t forget sunglasses and sunscreen.']);
  const breezy=stops.some(p=>/ferry|Liberty|Bridge|Edge|Rock|Empire|Little Island|Tram/i.test(p.name));
  if(i.windy||(breezy&&T<24))out.push(['💨',`Bring a windproof jacket — it’s ${i.windy?'windy today':'breezy on the water and up high'}.`]);
  if(T>=24&&stops.some(p=>p.setting==='in'))out.push(['🧥','Carry a light layer: museums are air-conditioned.']);
  if(stops.length){
    const show=stops.some(p=>p.id==='broadway'),hard=stops.some(p=>p.effort===3);
    if(walk>=5||hard)out.unshift(['👟',`You’ll need comfortable walking shoes: you’re going to walk about ${Math.round(walk)} km.`]);
    else if(show&&walk<3.5)out.unshift(['👞',`You can wear nicer shoes — you won’t walk much today (about ${Math.max(1,Math.round(walk))} km).`]);
    else out.unshift(['👟',`Comfortable shoes are a good idea — about ${Math.max(1,Math.round(walk))} km of walking today.`]);
  }
  stops.forEach(p=>{if(!p.dress)return;if(p.id==='broadway'&&walk>=5){out.push(['✨','For the show tonight, you could change into nicer shoes at the hotel.']);return;}const sp=p.dress.indexOf(' '),e=p.dress.slice(0,sp),t=p.dress.slice(sp+1);if(['⛴️','💨'].includes(e)&&out.some(o=>o[0]==='💨'))return;if(!out.some(o=>o[1]===t))out.push([e,t]);});
  return out;
}

/* =========================================================
   PLAN BOARD
   ========================================================= */
let picked=null;
function slotWarnings(d,slot,p){
  const i=wInfo(d),w=[];
  if(p.setting==='out'&&i.wet)w.push(`${i.emo} Outdoor visit + ${i.adj} weather`);
  if(p.setting==='out'&&i.max>=31&&slot==='Afternoon')w.push('🥵 Very hot in the afternoon');
  if(slot==='Evening'&&p.category==='Museums & culture')w.push('🕔 Most museums close around 5 p.m.');
  if(p.id==='liberty'&&slot!=='Morning')w.push('⛴️ Ferries: better in the morning');
  if(p.id==='broadway'&&slot!=='Evening')w.push('🎭 Most shows are in the evening');
  return w;
}
function renderWishPanel(){
  const wish=state.wish.map(P).filter(Boolean);
  $('#wishCount').textContent=wish.length;
  $('#wishList').innerHTML=wish.length?wish.map(p=>{const n=placeDays(p.id).length;return `<button type="button" draggable="true" class="wishChip ${picked===p.id?'picked':''} ${n?'used':''}" data-pick="${p.id}"><span>${p.icon}</span><b>${esc(p.name)}</b><small>${SET_BADGE[p.setting][0]} ${esc(p.area)} · ⏱ ${p.hours}h${n?` · ✓ ${n}×`:''}</small></button>`;}).join(''):'<p class="tip">Your wish list is empty. Go to <a href="#explore">Explore</a> and tap ❤️.</p>';
  $$('[data-pick]').forEach(b=>{b.onclick=()=>{picked=picked===b.dataset.pick?null:b.dataset.pick;renderWishPanel();renderBoard();if(picked)toast('Now tap “＋ Add here” on a day 👉');};
    b.ondragstart=e=>{e.dataTransfer.setData('text/plain',JSON.stringify({id:b.dataset.pick}));};});
}
function renderBoard(){
  const days=tripDays();
  $('#dayBoard').innerHTML=days.map((d,n)=>{const i=wInfo(d),load=SLOTS.map(s=>(state.plan[d]?.[s]||[]).reduce((t,id)=>t+(P(id)?.hours||0),0));
   return `<article class="dayCol" style="--dc:${dayColor(d)}"><header><div><small>DAY ${n+1}</small><b>${esc(shortDay(d))}</b></div><span class="wBadge ${i.good?'good':i.wet?'wet':''}" title="${esc(weatherSentence(d))}">${i.emo} ${temp(i.max)}${i.pp!=null?` · 💧${i.pp}%`:''}</span></header>
   ${SLOTS.map((s,k)=>{const ids=state.plan[d]?.[s]||[];const over=load[k]>SLOT_CAP[s],longOne=over&&ids.length===1;return `<div class="slot ${picked?'canDrop':''}" data-drop="${d}|${s}"><div class="slotHead"><span>${SLOT_ICON[s]} ${s}</span><span class="load ${over?'over':''}">${load[k]?load[k]+'h':''}${longOne?' ⏳ long visit — keep the next part free':over?' ⚠️ too much!':''}</span></div>
     ${ids.map((id,j)=>{const p=P(id);if(!p)return'';const warn=slotWarnings(d,s,p);return `<div class="planChip ${warn.length?'warn':''}" draggable="true" data-chip="${d}|${s}|${j}"><span>${p.icon} ${esc(p.name)}</span><button type="button" data-unplan="${d}|${s}|${j}" aria-label="Remove">×</button>${warn.map(x=>`<small>⚠️ ${esc(x)}</small>`).join('')}</div>`;}).join('')}
     ${picked?`<button type="button" class="addHere" data-addhere="${d}|${s}">＋ Add here</button>`:ids.length?'':'<span class="emptySlot">free</span>'}</div>`;}).join('')}
   <label class="dayNote">🍽️ Notes / restaurant (next lesson!)<input type="text" data-daynote="${d}" value="${esc(state.dayNotes[d]||'')}" placeholder="Lunch at…, tickets at…"></label></article>`;}).join('');
  $$('[data-addhere]').forEach(b=>b.onclick=()=>{const [d,s]=b.dataset.addhere.split('|');addToPlan(picked,d,s);});
  $$('[data-unplan]').forEach(b=>b.onclick=()=>{const [d,s,j]=b.dataset.unplan.split('|');state.plan[d][s].splice(+j,1);save();refreshAll();});
  $$('[data-chip]').forEach(c=>c.ondragstart=e=>{const [d,s,j]=c.dataset.chip.split('|');e.dataTransfer.setData('text/plain',JSON.stringify({id:state.plan[d][s][+j],from:[d,s,+j]}));});
  $$('[data-drop]').forEach(z=>{z.ondragover=e=>{e.preventDefault();z.classList.add('over');};z.ondragleave=()=>z.classList.remove('over');
    z.ondrop=e=>{e.preventDefault();z.classList.remove('over');let data;try{data=JSON.parse(e.dataTransfer.getData('text/plain'));}catch{return;}const [d,s]=z.dataset.drop.split('|');if(data.from){const [fd,fs,fj]=data.from;if(fd===d&&fs===s)return;state.plan[fd][fs].splice(fj,1);}addToPlan(data.id,d,s,true);};});
  $$('[data-daynote]').forEach(inp=>inp.oninput=()=>{state.dayNotes[inp.dataset.daynote]=inp.value;save();});
}
function addToPlan(id,d,s,quiet){
  if(!id||!P(id))return;state.plan[d]||={};state.plan[d][s]||=[];
  if(state.plan[d][s].includes(id)){toast('Already there!');save();refreshAll();return;}
  state.plan[d][s].push(id);if(!state.wish.includes(id))state.wish.push(id);picked=null;
  const w=slotWarnings(d,s,P(id));award('plan:'+id,1,'planned!');save();refreshAll();
  toast(w.length?`Added — but ⚠️ ${w[0]}`:`✓ ${P(id).name} → ${shortDay(d)} ${s.toLowerCase()}`);
}

/* =========================================================
   GET READY (routes + wardrobe + pack game)
   ========================================================= */
function renderReady(){
  const days=tripDays(),sel=$('#readyDay');const cur=state.readyDay&&days.includes(state.readyDay)?state.readyDay:(days.find(d=>plannedIds(d).length)||days[0]);
  sel.innerHTML=days.map((d,i)=>`<option value="${d}" ${d===cur?'selected':''}>Day ${i+1} · ${esc(longDay(d))} ${wInfo(d).emo}${plannedIds(d).length?` · ${plannedIds(d).length} visit(s)`:' · free'}</option>`).join('');
  sel.onchange=()=>{state.readyDay=sel.value;save();renderReady();};
  const d=cur,i=wInfo(d),legs=dayLegs(d),wr=wardrobe(d);
  $('#readyBox').innerHTML=`<div class="readyGrid"><div class="readyCol"><h4>${i.emo} ${esc(weatherSentence(d))}</h4><h4>🗺️ Your route</h4>${legs.length?legs.map(legHTML).join('')+`<p class="tip">Total walking today: about <b>${Math.round(walkTotal(d))} km</b>. Times are estimates — check Directions ↗ on the day.</p>`:'<p class="tip">Nothing planned on this day yet — go to <a href="#plan">Plan</a>.</p>'}</div>
   <div class="readyCol"><h4>👕 What to wear &amp; bring</h4><ul class="wearList">${wr.map(([e,t])=>`<li><span>${e}</span>${esc(t)}</li>`).join('')}</ul>
   <div class="bigSentence small" id="readySentence">${esc(gettingSentence(d))}</div><div class="helpBtns"><button type="button" class="btn soft" data-speak-target="#readySentence">▶ Listen</button></div><div class="recorder" data-rec="ready-${d}"></div></div></div>`;
  mountRecorders($('#readyBox'));
}
function gettingSentence(d){
  const legs=dayLegs(d),wr=wardrobe(d);if(!legs.length)return 'Nothing is planned yet. Choose places for this day, then come back!';
  const lead=['To get to','Then, to get to','After that, to get to','Next, for','Finally, for'];const parts=legs.slice(0,-1).map((l,k)=>{const name=nm(l.to);const how=l.mode==='walk'?`we can walk there — it’s only ${l.walkMin} minutes on foot`:`it’s too far to walk, so we’re taking the subway (about ${l.subMin} minutes)`;return `${lead[Math.min(k,lead.length-1)]} ${name}, ${how}.`;});
  const shoe=wr.find(x=>['👟','👞'].includes(x[0]));const rain=wr.find(x=>['☂️','🌂','🥾'].includes(x[0]));
  return parts.join(' ')+(shoe?' '+shoe[1]:'')+(rain?' '+rain[1]:'');
}
function initPack(){
  const myDay=()=>{const d=state.readyDay||tripDays().find(x=>plannedIds(x).length);if(!d)return null;const i=wInfo(d);return {title:`My day · ${shortDay(d)}`,icon:i.emo,desc:`${weatherSentence(d)} ${dayStops(d).map(p=>p.name).join(', ')||'No visits planned yet.'}`,w:{sun:['sun','partly'].includes(i.cat),t:i.max,rain:i.wet,wind:i.windy,walk:walkTotal(d)>=4}};};
  const draw=k=>{const sc=k<PACK_SCENARIOS.length?PACK_SCENARIOS[k]:myDay();if(!sc){$('#packGame').innerHTML='<p class="tip">Plan a day first to play with your own weather!</p>';return;}
    const chosen=new Set();
    $('#packGame').innerHTML=`<div class="packCard"><span class="packIcon">${sc.icon}</span><div><b>${esc(sc.title)}</b><p>${esc(sc.desc)}</p></div></div><div class="packItems">${PACK_ITEMS.map(it=>`<button type="button" class="packItem" data-item="${it.id}"><span>${it.e}</span>${esc(it.n)}</button>`).join('')}</div><div class="helpBtns"><button type="button" class="btn primary" id="packCheck">🧳 Check my bag</button></div><div id="packFb" class="packFb"></div>`;
    $$('[data-item]').forEach(b=>b.onclick=()=>{const id=b.dataset.item;chosen.has(id)?chosen.delete(id):chosen.add(id);b.classList.toggle('on');});
    $('#packCheck').onclick=()=>{let good=0,total=0;const lines=[];
      PACK_ITEMS.forEach(it=>{const need=it.when(sc.w),has=chosen.has(it.id);if(need)total++;const el=$(`[data-item="${it.id}"]`);el.classList.remove('ok','bad','miss');
        if(need&&has){good++;el.classList.add('ok');}else if(has&&!need){el.classList.add('bad');lines.push(`✗ You don’t need ${it.n}.`);}else if(need&&!has){el.classList.add('miss');lines.push(`➕ You should bring ${it.n}.`);}});
      const perfect=good===total&&!lines.some(l=>l.startsWith('✗'));
      $('#packFb').innerHTML=`<p class="${perfect?'good':''}"><b>${perfect?'🎉 Perfect bag!':`${good}/${total} useful items`}</b></p>${lines.map(l=>`<p>${esc(l)}</p>`).join('')}<p class="french">Say it: “I’m taking ${PACK_ITEMS.filter(it=>it.when(sc.w)).slice(0,2).map(x=>x.n).join(' and ')||'…'} because…”</p>`;
      if(perfect)award('pack'+k+(k===PACK_SCENARIOS.length?state.readyDay:''),3,'perfect bag!');};
  };
  tabs('#packTabs',[...PACK_SCENARIOS.map(s=>s.icon+' '+s.title.split(' · ')[0]),'⭐ My own day'],0,draw);
}

/* =========================================================
   PART 3 · CONNECTORS, LINK IT, RESCUE, BUILDER
   ========================================================= */
function initConnectors(){
  $('#connectorCards').innerHTML=CONNECTORS.map(c=>`<div class="conCard" style="--c:${c.color}"><div class="conHead"><b>${esc(c.w)}</b><span>${esc(c.fr)}</span></div><p class="conForm">${esc(c.form)}</p><p class="conEx">${esc(c.ex)} <button type="button" class="miniPlay inline" data-say="${esc(c.ex)}">▶</button></p><p class="conTip">${esc(c.tip)}</p></div>`).join('');
  $('#linkReset').onclick=()=>{state.games.link={i:0,score:0,streak:0,best:state.games.link?.best||0};save();drawLink();};
  drawLink();
}
function drawLink(){
  const g=state.games.link||(state.games.link={i:0,score:0,streak:0,best:0});
  $('#linkScore').textContent=`Score ${g.score}/${CONNECTOR_GAME.length} · Streak ${g.streak} 🔥 · Best ${g.best}`;
  if(g.i>=CONNECTOR_GAME.length){$('#linkGame').innerHTML=`<div class="finish"><span>🏆</span><b>${g.score}/${CONNECTOR_GAME.length}</b><p>${g.score>=10?'Excellent — you can link ideas like a New Yorker!':g.score>=7?'Good job! Review the coloured cards and try again.':'Look at the coloured cards again, then restart.'}</p></div>`;if(g.score>=10)award('linkwin',5,'Link it champion!');return;}
  const [s,ans,opts]=CONNECTOR_GAME[g.i];const ord=shuffle(opts,'link'+g.i);
  const col=w=>(CONNECTORS.find(c=>c.w.toLowerCase()===w.toLowerCase()||w.toLowerCase().startsWith(c.w))||{color:'#555'}).color;
  $('#linkGame').innerHTML=`<div class="linkCard"><span class="number">ROUND ${g.i+1} / ${CONNECTOR_GAME.length}</span><p class="linkSentence">${esc(s).replace('___','<span class="gap">?</span>')}</p><div class="answers three">${ord.map(o=>`<button type="button" class="conBtn" style="--c:${col(o)}" data-link="${esc(o)}">${esc(o)}</button>`).join('')}</div><p class="feedback" id="linkFb"></p></div>`;
  $$('[data-link]').forEach(b=>b.onclick=()=>{const ok=b.dataset.link===ans;const full=s.replace('___',ans);
    $$('[data-link]').forEach(x=>{x.disabled=true;if(x.dataset.link===ans)x.classList.add('correct');});if(!ok)b.classList.add('incorrect');
    g.score+=ok?1:0;g.streak=ok?g.streak+1:0;g.best=Math.max(g.best,g.streak);
    const con=CONNECTORS.find(c=>ans.toLowerCase().startsWith(c.w));
    $('#linkFb').innerHTML=`${ok?'✓ Yes!':'✗ Not this time.'} <b>${esc(full)}</b> <button type="button" class="miniPlay inline" data-say="${esc(full)}">▶</button><br><small>${esc(con?con.tip:'')}</small><br><button type="button" class="btn primary small" id="linkNext">Next →</button>`;
    $('#linkGame .gap').textContent=ans;$('#linkGame .gap').classList.add(ok?'okGap':'badGap');
    if(ok&&g.streak===5)award('streak5',3,'5 in a row! 🔥');
    save();$('#linkScore').textContent=`Score ${g.score}/${CONNECTOR_GAME.length} · Streak ${g.streak} 🔥 · Best ${g.best}`;
    $('#linkNext').onclick=()=>{g.i++;save();drawLink();};});
}

/* ---- Weather alert rescue ---- */
const ALERTS=[
 {code:95,emo:'⛈️',title:'Thunderstorm warning',reason:'the forecast says there are going to be thunderstorms',noun:'the thunderstorms',heavy:true},
 {code:65,emo:'🌧️',title:'Heavy rain all day',reason:'it’s going to pour all day',noun:'the heavy rain',heavy:true},
 {code:3,emo:'💨',title:'Strong wind alert',reason:'it’s going to be extremely windy',noun:'the strong wind',heavy:true,wind:true},
 {code:0,emo:'🥵',title:'Heatwave: 36°C (97°F)',reason:'it’s going to be far too hot',noun:'the heatwave',heavy:true,heat:true},
 {code:80,emo:'🌦️',title:'A few light showers',reason:'there might be a few showers',noun:'a few showers',heavy:false}
];
let rescue=null;
function newRescue(){
  const days=tripDays();const cands=[];
  days.forEach(d=>SLOTS.forEach(s=>(state.plan[d]?.[s]||[]).forEach(id=>{const p=P(id);if(p&&p.setting!=='in')cands.push({d,s,p});})));
  const r=Math.random;let c=cands.length?cands[Math.floor(r()*cands.length)]:{d:days[Math.min(1,days.length-1)],s:'Morning',p:P('highline'),demo:true};
  const alert=ALERTS[Math.floor(r()*ALERTS.length)];
  const indoor=(state.wish.map(P).filter(p=>p&&p.setting==='in'&&p.id!==c.p.id)[0])||P(['moma','met','natural','whitney'][Math.floor(r()*4)]);
  const better=days.find(d=>d!==c.d&&wInfo(d).good&&(state.plan[d]?.[c.s]||[]).length===0)||days.find(d=>d!==c.d)||c.d;
  rescue={...c,alert,indoor,better,step:1,choice:null,built:[]};drawRescue();
}
function rescueTiles(){
  const r=rescue,day=`on ${weekday(r.d)} ${r.s.toLowerCase()},`;
  const base=['We were going to',act(r.p),day,'but',r.alert.reason+','];
  if(r.choice==='swap')return {tiles:[...base,'so',`we’re going to ${act(r.indoor)}`,'instead.'],extra:['because of','although']};
  if(r.choice==='move')return {tiles:[...base,'so',`let’s move it to ${weekday(r.better)} ${r.s.toLowerCase()}`,'instead.'],extra:['because of','otherwise']};
  return {tiles:['We’re still going to',act(r.p),day.replace(/,$/,''),'but','let’s take an umbrella','in case','it rains.'],extra:['because of','so']};
}
function drawRescue(){
  if(!rescue){newRescue();return;}
  const r=rescue,box=$('#rescueGame');
  const head=`<div class="alertBanner"><span>${r.alert.emo}</span><div><b>WEATHER ALERT · ${esc(r.alert.title)}</b><p>${esc(longDay(r.d))} · ${r.s.toLowerCase()} — you planned <b>${r.p.icon} ${esc(r.p.name)}</b> ${r.p.setting==='out'?'(outdoors!)':'(partly outdoors)'}${r.demo?' <small>(example — plan outdoor visits to use your own!)</small>':''}</p></div><button type="button" class="btn soft small" id="rescueNew">🎲 New alert</button></div>`;
  if(r.step===1){
    box.innerHTML=head+`<h4>Step 1 · What’s the best decision?</h4><div class="answers three">${[['swap',`🏛️ Swap it: visit ${r.indoor.name} instead`],['move',`📅 Move it to ${weekday(r.better)} (${wInfo(r.better).emo} ${wInfo(r.better).adj})`],['keep','☂️ Keep it — just take an umbrella']].map(([k,l])=>`<button type="button" data-rc="${k}">${esc(l)}</button>`).join('')}</div><p class="feedback" id="rcFb"></p>`;
    $$('[data-rc]').forEach(b=>b.onclick=()=>{const k=b.dataset.rc,ok=k!=='keep'||!r.alert.heavy;const fb=$('#rcFb');
      if(!ok){b.classList.add('incorrect');fb.className='feedback bad';fb.textContent=`✗ Hmm… with ${r.alert.noun}, an umbrella won’t be enough. Choose another option!`;return;}
      r.choice=k;r.step=2;r.built=[];r.pool=null;drawRescue();});
  } else if(r.step===2){
    const {tiles,extra}=rescueTiles();r.pool||=shuffle([...tiles,...extra].map((t,i)=>({t,i})),'pool'+Date.now());
    const target=tiles.join(' ');
    box.innerHTML=head+`<h4>Step 2 · Build your sentence — tap the tiles in order <small>(2 tiles are traps!)</small></h4><div class="buildLine" id="buildLine">${r.built.map((t,k)=>`<button type="button" class="tile placed" data-unbuild="${k}">${esc(t.t)}</button>`).join('')||'<span class="tip">Tap a tile below…</span>'}</div><div class="tilePool">${r.pool.filter(t=>!r.built.includes(t)).map(t=>`<button type="button" class="tile" data-build="${t.i}">${esc(t.t)}</button>`).join('')}</div><div class="helpBtns"><button type="button" class="btn primary" id="rbCheck">✓ Check</button><button type="button" class="btn soft" id="rbHint">💡 Next tile</button><button type="button" class="btn soft" id="rbClear">↺ Clear</button></div><p class="feedback" id="rbFb"></p>`;
    $$('[data-build]').forEach(b=>b.onclick=()=>{r.built.push(r.pool.find(t=>t.i===+b.dataset.build));drawRescue();});
    $$('[data-unbuild]').forEach(b=>b.onclick=()=>{r.built.splice(+b.dataset.unbuild,1);drawRescue();});
    $('#rbClear').onclick=()=>{r.built=[];drawRescue();};
    $('#rbHint').onclick=()=>{const k=r.built.findIndex((t,j)=>t.t!==tiles[j]);$('#rbFb').textContent=k>=0?`💡 Tile ${k+1} should be “${tiles[k]}”.`:`💡 Next: “${tiles[r.built.length]||'—'}”`;};
    $('#rbCheck').onclick=()=>{const got=r.built.map(t=>t.t).join(' ');const fb=$('#rbFb');
      if(got===target){r.step=3;r.sentence=target;award('rescue:'+r.p.id+r.choice,3,'plan rescued!');drawRescue();}
      else{fb.className='feedback bad';fb.textContent=r.built.some(t=>t.i>=tiles.length)?'✗ One of your tiles is a trap — check the linking word!':'✗ Not yet — check the order (original plan → but → reason → so → new plan).';}};
  } else {
    const changeTxt=r.choice==='swap'?`Replace ${r.p.name} with ${r.indoor.name} on ${shortDay(r.d)}`:r.choice==='move'?`Move ${r.p.name} to ${shortDay(r.better)} ${r.s.toLowerCase()}`:'';
    box.innerHTML=head+`<h4>Step 3 · Say it out loud! 🎙️</h4><div class="bigSentence">${esc(r.sentence)}</div><div class="helpBtns"><button type="button" class="btn soft" data-say="${esc(r.sentence)}">▶ Listen</button>${changeTxt&&!r.demo?`<button type="button" class="btn primary" id="rcApply">✅ ${esc(changeTxt)}</button>`:''}<button type="button" class="btn soft" id="rescueNew2">🎲 Another alert</button></div><div class="recorder" data-rec="rescue"></div><p class="french">Structure : We were going to… (plan initial) · but + raison · so + nouvelle solution · instead.</p>`;
    $('#rescueNew2').onclick=newRescue;
    const ap=$('#rcApply');if(ap)ap.onclick=()=>{const arr=state.plan[r.d]?.[r.s]||[];const j=arr.indexOf(r.p.id);
      if(r.choice==='swap'){if(j>=0)arr[j]=r.indoor.id;if(!state.wish.includes(r.indoor.id))state.wish.push(r.indoor.id);state.weatherOverride[r.d]=r.alert.code;}
      else{if(j>=0)arr.splice(j,1);state.plan[r.better]||={};state.plan[r.better][r.s]||=[];state.plan[r.better][r.s].push(r.p.id);state.weatherOverride[r.d]=r.alert.code;}
      state.rescueLog.push(r.sentence);save();refreshAll();toast('✓ Your plan has been updated');ap.disabled=true;};
    mountRecorders(box);
  }
  $('#rescueNew').onclick=newRescue;
}

/* ---- Builder (kept, now personal) ---- */
function renderBuilder(){
  const opts=[];tripDays().forEach(d=>SLOTS.forEach(s=>(state.plan[d]?.[s]||[]).forEach(id=>opts.push(`${act(P(id))} on ${weekday(d)} ${s.toLowerCase()}`))));
  ['walk along the High Line on Tuesday morning','visit the Met on Wednesday afternoon','take the Statue of Liberty ferry on Thursday morning'].forEach(x=>opts.length<3&&opts.push(x));
  const keep=$('#bOriginal').value;$('#bOriginal').innerHTML=opts.map(o=>`<option ${o===keep?'selected':''}>${esc(o)}</option>`).join('');
  $('#bReason').innerHTML=[['weather','☔ because the forecast says it might rain'],['becauseof','💨 because of the strong wind'],['tired','😴 because we’ll probably be tired after the ferry'],['near','📍 because the two places are in the same neighbourhood'],['tickets','🎟️ because there are no tickets left'],['air','🌿 because I feel like getting some fresh air']].map(([v,l])=>`<option value="${v}">${l}</option>`).join('');
  const indoor=state.wish.map(P).filter(p=>p&&p.setting==='in')[0]||P('moma');
  $('#bAlt').innerHTML=[`${act(indoor)} instead`,'move it to another day','take a taxi instead of walking','go there in the morning instead','do something more relaxing instead'].map(o=>`<option>${esc(o)}</option>`).join('');
  $('#bBuild').onclick=()=>{
    const o=$('#bOriginal').value,rk=$('#bReason').value,alt=$('#bAlt').value;
    const reason={weather:'because the forecast says it might rain',becauseof:'because of the strong wind',tired:'because we’ll probably be tired after the ferry',near:'because the two places are in the same neighbourhood',tickets:'because there are no tickets left',air:'because I feel like getting some fresh air'}[rk];
    const comp=state.companion.trim()||'Anna';
    const lines=[`👩 Véronique: We were going to ${o}, but I think we should change it ${reason}.`,`🧑 ${comp}: Oh, really? So what do you suggest?`,`👩 Véronique: We could ${alt}. ${rk==='weather'?'Let’s take an umbrella in case it rains anyway!':rk==='becauseof'?'Otherwise, we’ll be freezing on the bridge!':'It would be more relaxing.'}`,`🧑 ${comp}: That sounds good. Let’s check the opening hours first.`,`👩 Véronique: Perfect — I’ll look at the website now.`];
    $('#bResult').innerHTML=lines.map(l=>`<p>${esc(l)}</p>`).join('')+`<div class="helpBtns"><button type="button" class="btn soft" data-say="${esc(lines.map(l=>l.replace(/^\S+ [^:]+: /,'')).join(' '))}">▶ Listen</button></div><div class="recorder" data-rec="builder"></div>`;
    state.builder=lines.join('\n');award('builder',2,'conversation built!');save();mountRecorders($('#bResult'));
  };
}

/* =========================================================
   GRAMMAR STUDIO
   ========================================================= */
function initGrammar(){
  $('#futureReset').onclick=()=>{state.games.future={i:0,score:0};save();drawFuture();};drawFuture();
  const GL=['Going to','Present continuous','Will','Might / may','Compare','Where & when'];tabs('#grammarTabs',GRAMMAR.map((g,i)=>`<i style="--c:${g.color}">${g.bullet}</i>${GL[i]}`),state.gTab||0,i=>{state.gTab=i;save();drawTopic(i);});
  const mixed=shuffle(GRAMMAR.flatMap(g=>g.quiz.slice(2,4)),'mixed');
  const upd=()=>{const ans=mixed.map((q,i)=>state.answers['mixed:'+i]);const a=ans.filter(x=>x!==undefined).length,c=mixed.filter((q,i)=>ans[i]===q[2]).length;$('#mixedScore').textContent=a?`${c} correct / ${a} answered (${mixed.length} questions)`:'No answers yet';};
  renderMCQ('#mixedQuiz','mixed',mixed,{label:'MIXED',reset:false,onAnswer:upd});upd();
  $('#mixedReset').onclick=()=>{mixed.forEach((q,i)=>delete state.answers['mixed:'+i]);save();renderMCQ('#mixedQuiz','mixed',mixed,{label:'MIXED',reset:false,onAnswer:upd});upd();renderStats();};
}
function drawFuture(){
  const g=state.games.future||(state.games.future={i:0,score:0});
  $('#futureScore').textContent=`${g.score} / ${FUTURE_GAME.length}`;
  if(g.i>=FUTURE_GAME.length){$('#futureGame').innerHTML=`<div class="finish"><span>🚦</span><b>${g.score}/${FUTURE_GAME.length}</b><p>${g.score>=8?'You choose the right future like a native speaker!':'Read the four coloured routes again, then restart.'}</p></div>`;if(g.score>=8)award('futurewin',5,'future expert!');return;}
  const [sit,ans,model]=FUTURE_GAME[g.i];
  $('#futureGame').innerHTML=`<div class="linkCard"><span class="number">SITUATION ${g.i+1} / ${FUTURE_GAME.length}</span><p class="linkSentence">${esc(sit)}</p><div class="answers four">${Object.entries(FUTURE_LABELS).map(([k,[e,l]])=>`<button type="button" class="conBtn" style="--c:${({going:'#00933C',continuous:'#0039A6',will:'#EE352E',might:'#FF6319'})[k]}" data-fut="${k}">${e} ${esc(l)}</button>`).join('')}</div><p class="feedback" id="futFb"></p></div>`;
  $$('[data-fut]').forEach(b=>b.onclick=()=>{const ok=b.dataset.fut===ans;$$('[data-fut]').forEach(x=>{x.disabled=true;if(x.dataset.fut===ans)x.classList.add('correct');});if(!ok)b.classList.add('incorrect');
    g.score+=ok?1:0;save();$('#futureScore').textContent=`${g.score} / ${FUTURE_GAME.length}`;
    $('#futFb').innerHTML=`${ok?'✓ Exactly!':'✗ Better: '+FUTURE_LABELS[ans][1]+'.'} <b>“${esc(model)}”</b> <button type="button" class="miniPlay inline" data-say="${esc(model)}">▶</button><br><button type="button" class="btn primary small" id="futNext">Next →</button>`;
    $('#futNext').onclick=()=>{g.i++;save();drawFuture();};});
}
function tripExample(id){
  const all=[];tripDays().forEach(d=>SLOTS.forEach(s=>(state.plan[d]?.[s]||[]).forEach(x=>all.push({d,s,p:P(x)}))));
  const a=all[0],b=all[1],wish=state.wish.map(P).filter(Boolean),un=wish.find(p=>!placeDays(p.id).length);
  const w1=wish[0]||P('met'),w2=wish[1]||P('moma');
  switch(id){
    case 'going':return `We’re going to ${act(w1)}. ${wInfo(tripDays()[0]).wet?'Look at those clouds — it’s going to rain!':'We’re going to take lots of photos!'}`;
    case 'continuous':return a?`On ${weekday(a.d)} ${a.s.toLowerCase()}, we’re ${act(a.p,'ing')}.${b?` Then we’re ${act(b.p,'ing')}.`:''}`:'On Tuesday morning, we’re visiting the Met. (Plan a day to see YOUR sentence here!)';
    case 'will':return `If it rains, we’ll ${act(wish.find(p=>p.setting==='in')||P('moma'))}. I’ll book the tickets tonight!`;
    case 'might':return `We might ${act(un||w2)} if we have time. It might be windy on the ferry.`;
    case 'compare':{const x=w1,y=w2;return `${cap(nm(x))} takes ${x.hours>y.hours?'longer':x.hours<y.hours?'less time':'about the same time'} than ${nm(y)}. ${x.setting==='in'?`${cap(nm(x))} is a better choice on a rainy day.`:`${cap(nm(x))} is more fun when it’s sunny.`}`;}
    case 'directions':return `${cap(nm(w1))} ${nm(w1).includes(' and ')?'are':'is'} in ${w1.area}, near ${w1.near.split(',')[0]}. ${(()=>{const l=leg(hotel(),w1,false);return l.mode==='walk'?`It’s a ${l.walkMin}-minute walk from our hotel.`:`It’s too far to walk from our hotel, so we’re taking the subway.`;})()}`;
  }
  return '';
}
function drawTopic(i){
  const g=GRAMMAR[i];
  $('#grammarTopic').innerHTML=`<article class="topic" style="--c:${g.color}"><header><i>${g.bullet}</i><div><h3>${esc(g.title)}</h3><p>${esc(g.sub)}</p></div></header>
   <div class="topicCols">
    <div><h4>1 · WHEN &amp; WHY</h4>${g.when.map(([e,h,en,fr])=>`<div class="whenCard"><span>${e}</span><div><b>${esc(h)}</b><p>${esc(en)} <button type="button" class="miniPlay inline" data-say="${esc(en)}">▶</button></p><p class="french">${esc(fr)}</p></div></div>`).join('')}</div>
    <div><h4>2 · HOW TO FORM IT</h4><table class="formTable">${g.form.map(([s,f,ex])=>`<tr><th>${s}</th><td><b>${esc(f)}</b><br><span>${esc(ex)}</span></td></tr>`).join('')}</table>
     <h4>3 · WATCH OUT (French speakers!)</h4>${g.watch.map(([bad,good,why])=>`<div class="watch"><s>✗ ${esc(bad)}</s><b>✓ ${esc(good)}</b><small>${esc(why)}</small></div>`).join('')}</div>
   </div>
   <h4>4 · PRACTISE</h4><div id="topicQuiz"></div>
   <div class="yourTrip"><h4>5 · ABOUT YOUR TRIP 🗽</h4><p class="bigSentence small" id="topicTrip">${esc(tripExample(g.id))}</p><p>Now say <b>two more sentences</b> about your trip using <b>${esc(g.title.toLowerCase())}</b>.</p><div class="helpBtns"><button type="button" class="btn soft" data-speak-target="#topicTrip">▶ Listen</button></div><div class="recorder" data-rec="grammar-${g.id}"></div></div></article>`;
  renderMCQ('#topicQuiz','g-'+g.id,g.quiz);mountRecorders($('#grammarTopic'));
}

/* =========================================================
   CONVERSATIONS
   ========================================================= */
function initTalk(){
  tabs('#situationTabs',SITUATIONS.map(s=>s.icon+' '+s.title.split(' · ')[1].split(':')[0]),0,i=>{
    const s=SITUATIONS[i];
    $('#situationBox').innerHTML=`<article class="scenarioCard"><h3>${esc(s.title)}</h3><p><b>The situation:</b> ${esc(s.setup)}</p>
     <div class="dialogue"><span class="staff">Staff:</span> “${esc(s.staff)}” <button type="button" class="btn soft small" data-say="${esc(s.staff)}">▶ Listen</button></div>
     <div class="callout"><b>💬 What would you actually say?</b><div class="sayList">${s.say.map(x=>`<button type="button" class="sayChip" data-say="${esc(x)}">▶ ${esc(x)}</button>`).join('')}</div><p class="french">${esc(s.note)}</p></div>
     <h4>📖 Useful words</h4><div class="vocabList">${s.words.map(w=>`<details><summary>${esc(w[0])}</summary><p><b>FR:</b> ${esc(w[1])}</p><p><b>Example:</b> ${esc(w[2])} <button type="button" class="miniPlay inline" data-say="${esc(w[2])}">▶</button></p></details>`).join('')}</div>
     <h4>🪜 Your reply in four steps</h4><ol class="steps4">${s.steps.map(x=>`<li>${esc(x)}</li>`).join('')}</ol>
     <textarea id="scAns" rows="4" placeholder="Prepare your answer (or just key words), then say it out loud…"></textarea>
     <div class="helpBtns"><button type="button" class="btn soft" id="scA2">A2 model</button><button type="button" class="btn soft" id="scB1">B1/B1+ model</button><button type="button" class="btn soft" id="scHear">▶ Hear my answer</button></div><div id="scModel" class="model" hidden></div>
     <div class="recorder" data-rec="situation-${i}"></div>
     <h4>✅ Check what you understood</h4><div id="scQuiz"></div></article>`;
    $('#scAns').value=state.scenario[i]||'';$('#scAns').oninput=e=>{state.scenario[i]=e.target.value;save();};
    const show=t=>{$('#scModel').hidden=false;$('#scModel').innerHTML=`${esc(t)} <button type="button" class="miniPlay inline" data-say="${esc(t.replace(/^[^:]+: /,''))}">▶</button>`;};
    $('#scA2').onclick=()=>show('A2: '+s.a2);$('#scB1').onclick=()=>show('B1/B1+: '+s.b1);$('#scHear').onclick=()=>speak($('#scAns').value.trim()||s.a2);
    renderMCQ('#scQuiz','sit'+i,s.qs);mountRecorders($('#situationBox'));
  });
}

/* =========================================================
   MISSIONS (writing + speaking)
   ========================================================= */
function planMessage(d,level){
  const stops=dayStops(d),comp=state.companion.trim().split(' ').pop()||'Anna',i=wInfo(d);
  if(!stops.length)return `Hi ${comp}! ${weatherSentence(d)} Nothing is planned yet for ${weekday(d)} — any ideas?`;
  if(level==='a2'){const bySlot=SLOTS.map(s=>(state.plan[d]?.[s]||[]).map(id=>act(P(id)))).map((a,k)=>a.length?`In the ${SLOTS[k].toLowerCase()}, we’re going to ${joinAnd(a)}.`:'').filter(Boolean);return `Hi ${comp}!\n${weekday(d)} is going to be ${i.adj}. ${bySlot.join(' ')}\n${(wardrobe(d)[0]||['',''])[1]}\nOK for you?\nVéronique`;}
  return `Hi ${comp}!\nHere’s our plan for ${longDay(d)}. ${weatherSentence(d)}\n${dayStory(d)}\n${wardrobe(d).slice(0,3).map(x=>x[1]).join(' ')}\nWhat do you think? Shall I book the tickets?\nSee you soon,\nVéronique`;
}
function initMissions(){
  $('#phraseCat').innerHTML=Object.keys(WRITING_BANK).map(k=>`<option>${esc(k)}</option>`).join('');
  const sp=()=>$('#phraseList').innerHTML=WRITING_BANK[$('#phraseCat').value].map(([en,fr])=>`<div class="phrasePair"><b>${esc(en)}</b><span>${esc(fr)}</span><button type="button" class="btn soft small" data-copy="${esc(en)}">Copy</button></div>`).join('');
  $('#phraseCat').onchange=sp;sp();
  $('#phraseList').addEventListener('click',e=>{const b=e.target.closest('[data-copy]');if(b){navigator.clipboard?.writeText(b.dataset.copy);toast('Copied ✓');}});
  tabs('#missionTabs',MISSIONS.map(m=>m.title),0,drawMission);
  tabs('#speakTabs',SPEAKING.map((m,i)=>`🎙️ ${i+1}`),0,drawSpeak);
}
function drawMission(k){
  const m=MISSIONS[k];const days=tripDays();const pd=days.find(d=>plannedIds(d).length)||days[0];
  $('#missionBox').innerHTML=`<article class="missionCard"><h3>${esc(m.title)}</h3><p><b>To:</b> ${esc(m.audience)}</p><p><b>Your mission:</b> ${esc(m.brief)}</p>
   ${m.auto?`<label class="wide">Which day?<select id="msDay">${days.map((d,i)=>`<option value="${d}" ${d===pd?'selected':''}>Day ${i+1} · ${esc(longDay(d))}${plannedIds(d).length?'':' (free)'}</option>`).join('')}</select></label>`:''}
   <ol class="steps4">${m.steps.map(s=>`<li>${esc(s)}</li>`).join('')}</ol>
   <textarea id="msAns" rows="8" placeholder="Write your message here…"></textarea><p class="tip" id="msCount"></p>
   <div class="helpBtns"><button type="button" class="btn soft" id="msA2">A2 model</button><button type="button" class="btn soft" id="msB1">B1/B1+ model</button><button type="button" class="btn soft" id="msHear">▶ Listen to the model</button><button type="button" class="btn soft" id="msCopy">Copy my message</button></div>
   <pre id="msModel" class="model" hidden></pre></article>`;
  const model=lv=>m.auto?planMessage($('#msDay').value,lv):m[lv];
  const ta=$('#msAns');ta.value=state.writing[m.id]||'';const cnt=()=>{$('#msCount').textContent=`${ta.value.trim().split(/\s+/).filter(Boolean).length} words · saved automatically`;};cnt();
  ta.oninput=()=>{state.writing[m.id]=ta.value;save();cnt();if(ta.value.trim().split(/\s+/).length>=40)award('write:'+m.id,3,'message written!');};
  $('#msA2').onclick=()=>{$('#msModel').hidden=false;$('#msModel').textContent='A2 MODEL\n'+model('a2');};
  $('#msB1').onclick=()=>{$('#msModel').hidden=false;$('#msModel').textContent='B1/B1+ MODEL\n'+model('b1');};
  $('#msHear').onclick=()=>speak(($('#msModel').hidden?model('b1'):$('#msModel').textContent).replace(/^.*MODEL\n/,''));
  $('#msCopy').onclick=()=>{navigator.clipboard?.writeText(ta.value);toast('Copied ✓');};
}
function drawSpeak(k){
  const m=SPEAKING[k];
  $('#speakBox').innerHTML=`<div class="scenarioCard"><h4>${esc(m.title)}</h4><div class="dialogue">${esc(m.prompt)} <button type="button" class="btn soft small" data-say="${esc(m.prompt.replace(/^[^:]+: /,''))}">▶ Listen</button></div>
   <ol class="steps4">${m.steps.map(s=>`<li>${esc(s)}</li>`).join('')}</ol>
   <textarea id="spNotes" rows="2" placeholder="Key words only — then speak without reading!"></textarea>
   <div class="recorder" data-rec="speaking-${k}"></div>
   <div class="helpBtns"><button type="button" class="btn soft" id="spA2">A2 model</button><button type="button" class="btn soft" id="spB1">B1/B1+ model</button></div><div id="spModel" class="model" hidden></div>
   <fieldset class="selfCheck"><legend>After speaking, tick what you did</legend>${['I answered clearly.','I gave a reason (because / so…).','I used the right future.','I asked a question at the end.'].map((t,j)=>`<label><input type="checkbox" data-spc="${j}" ${state.speakChecks[k]?.[j]?'checked':''}> ${t}</label>`).join('')}</fieldset></div>`;
  $('#spNotes').value=state.spokenNotes[k]||'';$('#spNotes').oninput=e=>{state.spokenNotes[k]=e.target.value;save();};
  const show=t=>{$('#spModel').hidden=false;$('#spModel').innerHTML=`${esc(t)} <button type="button" class="miniPlay inline" data-say="${esc(t.replace(/^[^:]+: /,''))}">▶</button>`;};
  $('#spA2').onclick=()=>show('A2: '+m.a2);$('#spB1').onclick=()=>show('B1/B1+: '+m.b1);
  $$('[data-spc]').forEach(c=>c.onchange=()=>{state.speakChecks[k]||={};state.speakChecks[k][c.dataset.spc]=c.checked;save();renderStats();});
  mountRecorders($('#speakBox'));
}

/* =========================================================
   TRIP BOOK
   ========================================================= */
function dayStory(d){
  const legs=dayLegs(d);if(!legs.length)return 'It’s a free day — nothing is planned yet.';
  let k=0;const out=[];
  SLOTS.forEach(s=>{const ids=state.plan[d]?.[s]||[];ids.forEach((id,j)=>{const p=P(id),l=legs[k++];
    const how=l.mode==='walk'?`walking there (${l.walkMin} minutes)`:`taking the subway (about ${l.subMin} minutes)`;
    out.push(j===0?`In the ${s.toLowerCase()}, we’re ${act(p,'ing')} — we’re ${how}.`:`After that, we’re ${act(p,'ing')} — we’re ${how}.`);});});
  const risky=dayStops(d).filter(p=>p.setting==='out'&&wInfo(d).wet);
  if(risky.length)out.push(`The weather might not be great for ${nm(risky[0])}, so we might move it to another day.`);
  return out.join(' ');
}
function renderBook(){
  const days=tripDays(),unplanned=state.wish.map(P).filter(p=>p&&!placeDays(p.id).length);
  $('#tripBook').innerHTML=`<div class="bookCover"><div><small>MY NEW YORK TRIP BOOK</small><h3>${esc(shortDay(days[0]))} → ${esc(shortDay(days[days.length-1]))}</h3><p>${days.length} days · 🏨 ${esc(hotel().label)}${state.companion?` · 👥 with ${esc(state.companion)}`:''} · 📅 ${plannedCount()} visits planned</p></div>${unplanned.length?`<p class="notYet">❤️ Still in my wish list (not planned): ${unplanned.map(p=>p.icon+' '+esc(p.name)).join(' · ')}</p>`:''}</div>`+
  days.map((d,n)=>{const i=wInfo(d),legs=dayLegs(d),wr=wardrobe(d);let k=0;
    return `<article class="bookDay" style="--dc:${dayColor(d)}"><header><span class="bookNum">${n+1}</span><div><b>${esc(longDay(d))}</b><small>${i.emo} ${esc(i.adj)} · ${tempBoth(i.max)} / ${tempBoth(i.min)}${i.pp!=null?` · rain ${i.pp}%`:''}${i.sim?' · 🎲 simulated':''}</small></div></header>
    <div class="bookBody"><div class="timeline">${SLOTS.map(s=>{const ids=state.plan[d]?.[s]||[];return `<div class="tl"><span class="tlSlot">${SLOT_ICON[s]} ${s}</span><div>${ids.length?ids.map(id=>{const p=P(id),l=legs[k++];return `<div class="tlItem"><b>${p.icon} ${esc(p.name)}</b><small>${l.mode==='walk'?`🚶 ${l.walkMin} min walk`:`🚇 ≈${l.subMin} min subway`} · ⏱ ${esc(p.duration)}</small></div>`;}).join(''):'<span class="free">free time</span>'}</div></div>`;}).join('')}${state.dayNotes[d]?`<p class="bookNote">🍽️ ${esc(state.dayNotes[d])}</p>`:''}</div>
    <div class="bookSide">${wr.length&&plannedIds(d).length?`<ul class="wearList small">${wr.slice(0,5).map(([e,t])=>`<li><span>${e}</span>${esc(t)}</li>`).join('')}</ul>`:''}<p class="bookStory" id="story-${d}">${esc(weatherSentence(d)+' '+dayStory(d))}</p><button type="button" class="miniPlay inline" data-say="${esc(weatherSentence(d)+' '+dayStory(d))}">▶</button></div></div></article>`;}).join('');
}
function bookText(){
  const days=tripDays(),L=['VÉRONIQUE · MY NEW YORK TRIP BOOK',`${longDay(days[0])} → ${longDay(days[days.length-1])} · ${days.length} days`,`Hotel area: ${hotel().label}${state.companion?' · with '+state.companion:''}`,''];
  days.forEach((d,n)=>{const i=wInfo(d),legs=dayLegs(d);let k=0;L.push(`DAY ${n+1} · ${longDay(d).toUpperCase()}`,`Weather: ${i.adj}, ${tempBoth(i.max)} / ${tempBoth(i.min)}${i.src==='history'?' (based on the same dates last year)':i.src==='practice'?' (practice data)':''}`);
    SLOTS.forEach(s=>{const ids=state.plan[d]?.[s]||[];L.push(`  ${s}: ${ids.length?ids.map(id=>{const l=legs[k++];return `${P(id).name} (${l.mode==='walk'?l.walkMin+' min walk':'≈'+l.subMin+' min subway'})`;}).join(' + '):'free'}`);});
    if(plannedIds(d).length)L.push('  Wear/bring: '+wardrobe(d).map(x=>x[1]).join(' '));
    if(state.dayNotes[d])L.push('  Notes: '+state.dayNotes[d]);
    L.push('  In English: '+weatherSentence(d)+' '+dayStory(d),'');});
  L.push('Check opening hours, tickets and the latest forecast on official websites before you go.');
  return L.join('\n');
}
function initBook(){
  $('#bookTxt').onclick=()=>download('Veronique_New_York_Trip_Book.txt',bookText());
  $('#bookPrint').onclick=()=>{document.body.classList.add('printBook');window.print();setTimeout(()=>document.body.classList.remove('printBook'),500);};
  $('#bookListen').onclick=()=>speak(tripDays().filter(d=>plannedIds(d).length).map(d=>`${longDay(d)}. ${weatherSentence(d)} ${dayStory(d)}`).join(' ')||'Your trip book is empty. Plan a day first!');
  $('#bookStop').onclick=()=>'speechSynthesis' in window&&speechSynthesis.cancel();
}

/* =========================================================
   TRAINER, STATS, HERO, RATING
   ========================================================= */
function quizStats(){let c=0,a=0;for(const [k,v] of Object.entries(state.answers)){const j=k.lastIndexOf(':');const q=MCQ_REG[k.slice(0,j)]?.[+k.slice(j+1)];if(!q)continue;a++;if(q[2]===v)c++;}return {answered:a,correct:c};}
function renderStats(){
  const q=quizStats();
  $('#stats').innerHTML=[['❤️',state.wish.length,'places in wish list'],['📅',plannedCount(),'planned visits'],['✅',`${q.correct}/${q.answered}`,'quiz answers correct'],['🔗',`${state.games.link?.score??0}/${CONNECTOR_GAME.length}`,'Link it! score'],['🚦',`${state.games.future?.score??0}/${FUTURE_GAME.length}`,'Which future? score'],['🎙️',Object.keys(state.awarded).filter(k=>k.startsWith('rec:')).length,'recordings made'],['⭐',state.points,'points']].map(([e,n,l])=>`<div><span>${e}</span><b>${n}</b><small>${l}</small></div>`).join('');
}
function renderHero(){
  const days=tripDays();$('#heroDates').textContent=`${shortDay(days[0])} → ${shortDay(days[days.length-1])} · ${days.length} days`;
  $('#heroWish').textContent=state.wish.length;$('#heroPlanned').textContent=plannedCount();$('#heroPoints').textContent=state.points;$('#fabCount').textContent=state.wish.length;
}
function reportText(){
  const t=Object.fromEntries($$('[data-trainer]').map(e=>[e.dataset.trainer,e.value]));const q=quizStats();
  const L=['VÉRONIQUE SEROR · NEW YORK REAL TALK · LESSON 7','Explore · Plan · Communicate — B1.1 · Travel English & LILATE','',`Date: ${t.date||'—'} · Duration: ${t.duration||'—'} h`,`Overall: ${t.level} · Speaking: ${t.speaking} · Writing: ${t.writing} · Listening: ${t.listening}`,'','OBJECTIFS DE LA SÉANCE',t.objectives,'','CONTENU ET ACTIVITÉS',t.activities,'','COMPÉTENCES ÉVALUÉES',t.competencies,'','MODALITÉS D’ÉVALUATION',t.methods,'','RÉSULTATS AUTOMATIQUES',
  `Quiz answers: ${q.correct} correct / ${q.answered} answered`,`Link it! (connectors): ${state.games.link?.score??0}/${CONNECTOR_GAME.length} · best streak ${state.games.link?.best??0}`,`Which future?: ${state.games.future?.score??0}/${FUTURE_GAME.length}`,`Weather memory: ${state.games.memoryBest?'completed in '+state.games.memoryBest+' moves':'not completed'}`,`Recordings made: ${Object.keys(state.awarded).filter(k=>k.startsWith('rec:')).length}`,`Points: ${state.points}`,'',
  'GRAMMAR BY TOPIC',...GRAMMAR.map(g=>{const a=g.quiz.filter((x,i)=>state.answers['g-'+g.id+':'+i]!==undefined).length,c=g.quiz.filter((x,i)=>state.answers['g-'+g.id+':'+i]===x[2]).length;return `  ${g.title}: ${c}/${a} (${g.quiz.length} questions)`;}),'',
  `WISH LIST (${state.wish.length}): ${state.wish.map(id=>P(id)?.name).filter(Boolean).join(', ')}`,'','TRIP PLAN',bookText(),'','PLAN CHANGES (weather alert game)',...(state.rescueLog.length?state.rescueLog:['—']),'','BUILT CONVERSATION',state.builder||'—','','WRITTEN MISSIONS',...MISSIONS.map(m=>`${m.title}\n${state.writing[m.id]||'(not completed)'}`),'','ROLE-PLAY NOTES',...SITUATIONS.map((s,i)=>`${s.title}: ${state.scenario[i]||'—'}`),'',
  `LEARNER FEEDBACK: ${state.rating?state.rating+'/5':'—'} ${state.ratingComment||''}`,'','OBSERVATIONS / DIFFICULTÉS',t.observations||'—','','ACTIONS / PROCHAINE SÉANCE',t.next||'—','',state.trainer.extra?'NOTES\n'+state.trainer.extra:''];
  return L.join('\n');
}
function initTrainer(){
  $$('[data-trainer]').forEach(el=>{if(state.trainer[el.dataset.trainer]!==undefined)el.value=state.trainer[el.dataset.trainer];el.addEventListener('input',()=>{state.trainer[el.dataset.trainer]=el.value;save();});});
  $('#exportReport').onclick=()=>download('Veronique_Lesson7_pedagogical_report.txt',reportText());
  $('#previewReport').onclick=()=>{const p=$('#reportPreview');p.hidden=!p.hidden;p.textContent=reportText();};
  $('#clearData').onclick=()=>{if(confirm('Reset ALL lesson data (dates, wish list, plan, answers)?')){localStorage.removeItem(KEY);location.reload();}};
  const drawR=()=>{$('#rating').innerHTML=[1,2,3,4,5].map(n=>`<button type="button" data-rate="${n}" class="${n<=state.rating?'on':''}" aria-label="${n} stars">★</button>`).join('');$$('[data-rate]').forEach(b=>b.onclick=()=>{state.rating=+b.dataset.rate;save();drawR();toast('Thank you! 💛');});};
  drawR();$('#ratingComment').value=state.ratingComment;$('#ratingComment').oninput=e=>{state.ratingComment=e.target.value;save();};
}
function initChrome(){
  $$('.accentBtn').forEach(b=>{b.classList.toggle('active',b.dataset.accent===state.accent);b.onclick=()=>{state.accent=b.dataset.accent;save();$$('.accentBtn').forEach(x=>x.classList.toggle('active',x===b));speak(state.accent==='en-GB'?'Hello! This is a British voice.':'Hi there! This is an American voice.');};});
  $('#voiceRate').value=String(state.rate);$('#voiceRate').onchange=e=>{state.rate=+e.target.value;save();};
  $('#menuBtn').onclick=()=>$('#nav').classList.toggle('open');$$('#nav a').forEach(a=>a.addEventListener('click',()=>$('#nav').classList.remove('open')));
  $$('[data-unit]').forEach(b=>b.onclick=()=>{state.unit=b.dataset.unit;save();refreshAll();});
  $('#reloadWeather').onclick=()=>loadWeather(true);
  const dr=$('#drawer');$('#wishFab').onclick=()=>{dr.hidden=!dr.hidden;renderDrawer();};$('#drawerClose').onclick=()=>dr.hidden=true;$('#drawerPlan').onclick=$('#drawerMap').onclick=()=>dr.hidden=true;
  $('#drawerList').addEventListener('click',e=>{const b=e.target.closest('[data-wish]');if(b)toggleWish(b.dataset.wish);const m=e.target.closest('[data-mapfocus]');if(m){dr.hidden=true;focusPlace(m.dataset.mapfocus);}});
}
function renderDrawer(){const w=state.wish.map(P).filter(Boolean);$('#drawerList').innerHTML=w.length?w.map(p=>`<div class="drawerItem"><span>${p.icon}</span><div><b>${esc(p.name)}</b><small>${esc(p.area)} · ${placeDays(p.id).length?'📅 '+placeDays(p.id).map(shortDay).join(', '):'not planned yet'}</small></div><button type="button" data-mapfocus="${p.id}" title="Map">📍</button><button type="button" data-wish="${p.id}" title="Remove">×</button></div>`).join(''):'<p class="tip">Empty — tap ❤️ on the places you like!</p>';}
function initWhere(){renderMCQ('#whereGame','where',[['The Met is ___ Fifth Avenue.',['on','in','at'],0,'Street / avenue → ON.'],['MoMA is ___ Midtown.',['in','on','at'],0,'Neighbourhood → IN.'],['Let’s meet ___ Grand Central, under the clock.',['at','on','in'],0,'Exact meeting point → AT.'],['Chelsea Market is very ___ the High Line — a 2-minute walk.',['close to','far from','next'],0,'close to / near = pas loin.'],['The Statue of Liberty is ___ Liberty Island.',['on','in','at'],0,'Island → ON.']]);}

/* =========================================================
   REFRESH & INIT
   ========================================================= */
function refreshAll(){
  renderHero();renderTripSummary();renderWeather();renderDescribe();renderPlaces();renderWishPanel();renderBoard();renderMap();renderReady();renderBuilder();renderBook();renderStats();
  if(!$('#drawer').hidden)renderDrawer();
  if(rescue&&rescue.demo&&rescue.step===1&&plannedCount())newRescue();
}
function init(){
  if(!state.activeDay)state.activeDay=state.arrive;
  initChrome();initTrip();initWords();initExplore();initMap();initPack();initConnectors();initGrammar();initTalk();initMissions();initBook();initTrainer();initWhere();
  refreshAll();renderMap(true);newRescue();mountRecorders();
  loadWeather();
}
document.addEventListener('DOMContentLoaded',init);
