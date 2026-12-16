const scale='Pas encore|Avec beaucoup d’aide|Avec un peu d’aide|En autonomie|Jamais essayé'
const pages=[
['Mon poste','Votre quotidien au service qualité','Vous nous avez indiqué être technicienne de laboratoire en qualité produit, avec 26 ans d’expérience, dont 13 à ce poste. Inutile de tout réécrire !',
['Ces informations sont-elles toujours exactes ?','Oui|À préciser ensemble','r'],
['Quel type de produit contrôlez-vous ? Vous pouvez aussi préciser votre parcours.','','Ex. emballages, produits finis…'],
['Avec qui échangez-vous en anglais ?','Fournisseurs européens|Clients|Laboratoires externes|Collègues à l’étranger|Auditeurs|Autres intervenants'],
['À quelle fréquence lisez-vous ou rédigez-vous des mails en anglais ?','Tous les jours|Chaque semaine|Plus rarement|Pas encore','r'],
['Et à l’oral ?','Tous les jours|Chaque semaine|Plus rarement|Pas encore','r'],
['Où ont lieu ces échanges ?','Téléphone|Visio|Visites au laboratoire|Réunions|Audits'],
['Quelles langues ou quels accents entendez-vous le plus souvent ?']],
['Mes priorités','Les situations à travailler','Imaginez qu’un partenaire européen vous demande un résultat de contrôle. Qu’aimeriez-vous pouvoir faire plus facilement ? Plusieurs réponses sont possibles.',
['Dans les mails, je souhaite savoir…','Comprendre la demande|Demander une précision|Confirmer la réception d’un échantillon|Transmettre un rapport en pièce jointe|Relancer poliment|Expliquer une non-conformité|Annoncer un délai'],
['À l’oral, je souhaite savoir…','Présenter mon rôle|Accueillir un visiteur|Comprendre une question|Faire répéter ou reformuler|Expliquer un résultat|Confirmer un chiffre ou une date|Convenir de la suite'],
['Quels supports aimeriez-vous travailler ?','Fiches techniques|Rapports de contrôle|Certificats de conformité|Procédures|Mails courts|Longs fils de discussion'],
['Quels mots vous seraient utiles ?','','Ex. échantillon, lot, tolérance, délai…'],
['Si vous ne deviez retenir qu’une priorité pour commencer…','Répondre à un mail|Comprendre un interlocuteur|Oser parler|Lire un document technique|Préparer la certification|Autre, à préciser ci-dessous','r'],
['À la fin des 20 heures, j’aimerais pouvoir…','','Décrivez une situation concrète, même en quelques mots.']],
['Mon aisance','Ce que vous savez déjà faire','Choisissez une réponse par situation. Il s’agit de votre ressenti aujourd’hui. Il n’y a ni note ni bonne réponse.',
['Lire • Repérer dans un mail ou un rapport le résultat attendu et le délai',scale,'r'],
['Écouter • Comprendre une demande et une date annoncée au téléphone',scale,'r'],
['Écrire • Rédiger un mail court pour confirmer l’envoi d’un rapport',scale,'r'],
['Dialoguer • Poser une question et vérifier que j’ai bien compris la réponse',scale,'r'],
['Qu’est-ce qui vous freine le plus ?','Débit rapide|Accents|Manque de vocabulaire technique|Construction des phrases|Temps des verbes|Prononciation|Chiffres et unités|Peur de faire une erreur|Ton des mails'],
['Quelles aides utilisez-vous déjà ?','Traducteur|Dictionnaire|Modèles de mails|Collègues|Outils d’IA|Aucune aide habituelle'],
['Quand avez-vous appris ou pratiqué l’anglais pour la dernière fois ?']],
['En pratique','Un mail au laboratoire','Facultatif • Un partenaire écrit « Hello, have you received our sample? Could you send the quality report by Friday? Thank you, Alex. » Essayez avec vos mots, même si vous ne connaissez que quelques expressions.',
['En français, que souhaite savoir Alex et pour quand ?'],
['Répondez en anglais. Vous avez reçu l’échantillon et vous enverrez le rapport jeudi.','','Hello Alex, …'],
['Au téléphone, comment demanderiez-vous à Alex de répéter la date en anglais ?'],
['Pour cet essai, j’ai…','Travaillé seule|Utilisé une aide|Préféré en parler pendant l’appel','r']],
['Mes cours','Votre rythme et la certification','Connect Learning • 20 heures en cours particuliers en visio du 23 décembre 2026 au 23 avril 2027. Vous avez mentionné le mercredi matin et parfois le soir. Les créneaux seront confirmés ensemble.',
['Quelles activités vous aident à progresser ?','Dialogues guidés|Écouter et répéter|Modèles de mails|Fiches bilingues|Exercices avec correction immédiate|Jeux de rôle|Révisions courtes entre les cours'],
['Pour la correction à l’oral, je préfère…','Tout de suite|À la fin de ma phrase|Après le dialogue|À essayer ensemble','r'],
['Quels horaires précis et quelle fréquence vous conviendraient ?','','Mercredi de … à … / autres créneaux / dates à éviter'],
['Quand seriez-vous disponible pour notre échange téléphonique ?','','Un ou deux créneaux, avec les dates.'],
['Pour la visio, avez-vous un ordinateur, une connexion stable, un micro et une caméra ?','Tout est prêt|Je souhaite faire un essai|À vérifier ensemble','r'],
['Le passage de la certification CLOE Anglais est obligatoire dans cette formation. Où en êtes-vous ?','Je confirme mon engagement à me présenter à la certification|Je souhaite en discuter pendant l’appel','r'],
['Que souhaitez-vous aborder concernant la certification ?','Déroulement|Compréhension écrite et orale|Entretien oral|Gestion du temps et du stress|Entraînement en conditions d’examen'],
['Autre question ou adaptation utile pour les cours ?','','Indiquez uniquement vos préférences pratiques, sans information médicale.']],
['Mon message','Votre réponse à Tisha','Votre synthèse reprend uniquement les réponses renseignées. Vous pouvez encore les modifier avant l’envoi.']]
const $=s=>document.querySelector(s),key='vb-cloe-26-v1'
let current=0
pages.forEach(([tab,title,hint,...questions],i)=>{
 const btn=document.createElement('button');btn.textContent=(i+1)+' · '+tab;btn.onclick=()=>show(i);$('nav').append(btn)
 const section=document.createElement('section')
 questions.forEach(([q,options,type],j)=>{
 const id='q'+i+'_'+j,field=document.createElement('fieldset')
 field.innerHTML='<legend>'+q+'</legend>'+(options?'<div class="opts">'+options.split('|').map(v=>'<label><input name="'+id+'" type="'+(type==='r'?'radio':'checkbox')+'" value="'+v+'">'+v+'</label>').join('')+'</div>':'<textarea aria-label="'+q+'" name="'+id+'" rows="2" placeholder="'+(type||'Quelques mots suffisent…')+'"></textarea>')
 section.append(field)
 })
 $('form').append(section)
})
function data(){return [...new FormData($('form'))].filter(([,v])=>v.trim())}
function summary(){
 const a=data(),parts=[]
 pages.forEach(([tab,title,hint,...qs],i)=>{
 const lines=qs.map(([q],j)=>{const vals=a.filter(([k])=>k==='q'+i+'_'+j).map(([,v])=>v.trim());return vals.length?q+'\n→ '+vals.join(' • '):''}).filter(Boolean)
 if(lines.length)parts.push(title.toUpperCase()+'\n'+lines.join('\n'))
 })
 return parts.length?['Bonjour Tisha,','Voici mes réponses pour préparer notre échange téléphonique.\nAnglais professionnel · Qualité produit · CLOE · 20 h\n'+new Date().toLocaleDateString('fr-FR'),...parts,'Bien cordialement,\nValérie Bernard'].join('\n\n'):''
}
function show(i,move=true){
 current=i
 const last=i===5
 $('h2').textContent=pages[i][1];$('#step').textContent='ÉTAPE '+(i+1)+' / 6'
 $('#intro').textContent=pages[i][2];$('#hello').hidden=i!==0
 Array.from($('form').children).forEach((el,n)=>{el.hidden=n!==i;const b=$('nav').children[n];if(n===i)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current')})
 $('#prev').hidden=!i;$('#next').hidden=last;$('#end').hidden=!last
 $('#next').textContent=i===4?'Générer ma synthèse →':'Continuer →'
 if(last){const msg=summary();$('#end textarea').value=msg;$('pre').textContent=msg;$('#copy').disabled=$('#print').disabled=!msg;$('#status').textContent=msg?'':'Revenez aux questions et ajoutez au moins une réponse.'}
 if(move){$('h2').focus({preventScroll:true});$('nav').scrollIntoView()}
}
$('#next').onclick=()=>show(current+1);$('#prev').onclick=()=>show(current-1)
$('#copy').onclick=async()=>{
 let ok=false
 try{await navigator.clipboard.writeText(summary());ok=true}catch{const box=$('#end textarea');box.focus();box.select();try{ok=document.execCommand('copy')}catch{}}
 $('#status').textContent=ok?'Message copié ! Collez-le maintenant dans votre réponse au mail de Tisha.':'Texte sélectionné. Faites Ctrl + C, ⌘ + C ou un appui long puis Copier.'
}
window.onbeforeprint=()=>$('pre').textContent=summary()||'Aucune réponse renseignée.'
$('#print').onclick=()=>window.print()
const remember=$('#remember')
function save(){
 try{if(remember.checked)localStorage.setItem(key,JSON.stringify(data()));else localStorage.removeItem(key)
 $('#save').textContent=remember.checked?'Brouillon enregistré.':''
 }catch{$('#save').textContent='Stockage inaccessible. Gardez cette page ouverte.'}
}
try{const saved=JSON.parse(localStorage.getItem(key));if(saved){remember.checked=true;for(const [k,v] of saved)for(const e of $('form').elements)if(e.name===k){if(e.type==='textarea')e.value=v;else if(e.value===v)e.checked=true}$('#save').textContent='Brouillon restauré.'}}catch{}
remember.onchange=save;$('form').oninput=save
$('#reset').onclick=()=>{if(confirm('Effacer toutes vos réponses et le brouillon enregistré ?')){$('form').reset();remember.checked=false;save();$('#end textarea').value=$('pre').textContent='';show(0)}}
show(0,false)
