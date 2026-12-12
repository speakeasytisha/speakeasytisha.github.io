"use strict";
const COMMUNICATION_TOOLKIT = [
 {name:"Answering the phone",fr:"Décrocher et accueillir",tip:"Use 'This is … speaking' on the phone. 'How may I help you?' is polite and natural; 'How can I help?' is a little more direct.",grammar:"This is + name + speaking. / How can or may + I + base verb?",phrases:[
 ["Good morning, Swiss Life. This is Marine speaking. How may I help you?","Bonjour, Swiss Life. Marine à l'appareil. Comment puis-je vous aider ?","Standard professional greeting"],
 ["Hello, this is Marine from Swiss Life. How can I help you today?","Bonjour, c'est Marine de Swiss Life. Comment puis-je vous aider aujourd'hui ?","Warm, professional alternative"],
 ["Good afternoon, Marine speaking. What can I do for you?","Bonjour, Marine à l'appareil. Que puis-je faire pour vous ?","Short alternative"],
 ["Thank you for calling. How can I assist you?","Merci de votre appel. Comment puis-je vous aider ?","More formal greeting"],
 ["May I ask who’s calling, please?","Puis-je savoir qui est à l'appareil, s'il vous plaît ?","Identify the caller"],
 ["Could you tell me which company you’re calling from?","Pourriez-vous me dire de quelle entreprise vous appelez ?","Identify the company"]]},
 {name:"Introducing yourself and your work",fr:"Se présenter et expliquer son métier",tip:"Give a 15-second version, then expand to your tasks and a real example. Do not memorise an exact job title unless it matches your official role.",grammar:"I work for + company; I work in + area; I am responsible for + noun / -ing; my role involves + -ing.",phrases:[
 ["My name is Marine, and I work for Swiss Life.","Je m'appelle Marine et je travaille chez Swiss Life.","Short introduction"],
 ["I work in insurance, mainly with company contracts.","Je travaille dans l'assurance, principalement sur les contrats d'entreprise.","Add your field"],
 ["I deal with group health and protection insurance for businesses.","Je m'occupe des assurances collectives santé et prévoyance pour les entreprises.","Specify your area"],
 ["I’m responsible for checking and updating contract information.","Je suis chargée de vérifier et mettre à jour les informations contractuelles.","State a responsibility"],
 ["My role involves checking employee figures and recalculating annual contributions.","Mon travail consiste notamment à vérifier les données des salariés et recalculer les cotisations annuelles.","Describe routine tasks"],
 ["We receive figures from accountants and compare them with the existing records.","Nous recevons les données des comptables et les comparons aux dossiers existants.","Explain a process"],
 ["When something doesn’t match, I investigate the difference and contact the relevant person.","En cas d'écart, je vérifie la différence et contacte la personne concernée.","Explain problem solving"],
 ["During our busy period, we review and update a large number of company files.","Pendant notre période chargée, nous vérifions et mettons à jour de nombreux dossiers d'entreprise.","Describe workload"]]},
 {name:"Clarifying the reason for a call",fr:"Comprendre la demande",tip:"Open questions give the caller room to explain; closed questions check one specific fact.",grammar:"Could you + base verb…? / What seems to be + noun? / Are you calling about + noun/-ing?",phrases:[
 ["How can I help you with your policy today?","Comment puis-je vous aider concernant votre contrat aujourd'hui ?","Open question"],
 ["Could you explain what seems to be the problem?","Pourriez-vous m'expliquer quel semble être le problème ?","Invite explanation"],
 ["Are you calling about your annual contribution notice?","Vous appelez au sujet de votre avis de cotisation annuelle ?","Confirm topic"],
 ["When did you first notice the discrepancy?","Quand avez-vous remarqué l'écart pour la première fois ?","Find timing"],
 ["Could you give me a little more detail?","Pourriez-vous me donner un peu plus de détails ?","Keep conversation going"],
 ["Just to make sure I understand, you received the wrong document. Is that correct?","Pour être sûre d'avoir compris, vous avez reçu le mauvais document, c'est bien cela ?","Reformulate"]]},
 {name:"Checking names, numbers and references",fr:"Vérifier les identifiants et coordonnées",tip:"Repeat sensitive details back. Say each letter of a reference and group digits clearly. Do not request unnecessary personal details.",grammar:"Could I have + noun, please? / Could you spell + noun? / Let me repeat that back: …",phrases:[
 ["Could I have your company name and policy reference, please?","Puis-je avoir le nom de votre société et la référence du contrat, s'il vous plaît ?","Identify a file"],
 ["Could you spell the company name for me?","Pourriez-vous épeler le nom de votre entreprise ?","Spelling"],
 ["Could you read out the reference number slowly, please?","Pourriez-vous lire la référence lentement, s'il vous plaît ?","Numbers"],
 ["Let me repeat that back: S L, four, two, eight. Is that correct?","Je répète : S L, quatre, deux, huit. C'est bien cela ?","Check accuracy"],
 ["Which version of the document are you referring to?","De quelle version du document parlez-vous ?","Verify version"],
 ["May I take your email address and a number where I can reach you?","Puis-je noter votre adresse e-mail et un numéro où vous joindre ?","Collect contact details"],
 ["What is the best time to call you back?","Quel serait le meilleur moment pour vous rappeler ?","Arrange callback"]]},
 {name:"Taking time and promising follow-up",fr:"Prendre le temps et rappeler",tip:"Use a realistic promise. 'I'll look into it' means you will investigate, not that the issue is already fixed.",grammar:"I'll + base verb for an offer/promise; I'll get back to you by + deadline; once + present simple, I'll + verb.",phrases:[
 ["Let me check the file for you.","Laissez-moi vérifier le dossier.","Offer to check"],
 ["I’ll look into this and get back to you.","Je vais examiner cela et revenir vers vous.","Promise investigation"],
 ["I need to check a few details before I can confirm.","Je dois vérifier quelques détails avant de pouvoir confirmer.","Avoid guessing"],
 ["Would it be all right if I called you back this afternoon?","Cela vous conviendrait-il si je vous rappelais cet après-midi ?","Ask permission"],
 ["I’ll send you an update by tomorrow morning.","Je vous enverrai une mise à jour d'ici demain matin.","Specific deadline"],
 ["As soon as I have confirmation, I’ll contact you.","Dès que j'aurai confirmation, je vous contacterai.","Conditional follow-up"],
 ["I can’t confirm the amount yet, but I can explain the next steps.","Je ne peux pas encore confirmer le montant, mais je peux expliquer les prochaines étapes.","Be transparent"]]},
 {name:"Wrong email, wrong document or missing attachment",fr:"Mauvais e-mail ou pièce jointe",tip:"Say what happened without blaming anyone. Ask for the correct version and specify what should happen next.",grammar:"It looks as though + clause; the attachment was missing (past passive); could you resend + noun?",phrases:[
 ["It looks as though the wrong version was attached.","Il semble que la mauvaise version ait été jointe.","Identify issue neutrally"],
 ["I think the attachment may be missing.","Je pense que la pièce jointe est peut-être manquante.","Missing file"],
 ["Could you resend the email with the correct document, please?","Pourriez-vous renvoyer l'e-mail avec le bon document, s'il vous plaît ?","Request correction"],
 ["Please disregard the previous email.","Merci de ne pas tenir compte du précédent e-mail.","Correct a sent email"],
 ["I’m sorry for the confusion. I’ll send you the updated version.","Je suis désolée pour la confusion. Je vous enverrai la version à jour.","Apologise and act"],
 ["Could you confirm that you’ve received the attachment?","Pourriez-vous confirmer la réception de la pièce jointe ?","Confirm receipt"],
 ["For security reasons, I’ll use our approved channel to send the document.","Pour des raisons de sécurité, j'utiliserai notre canal autorisé pour envoyer le document.","Safe handling"]]},
 {name:"Explaining a discrepancy or an upset client",fr:"Expliquer un écart et apaiser",tip:"Acknowledge concern, describe what you know, avoid blaming the client, explain the investigation and next update.",grammar:"The amount seems + adjective; there may have been + noun; if + present, we'll + verb.",phrases:[
 ["I understand why you’re concerned about this amount.","Je comprends que ce montant vous inquiète.","Show empathy"],
 ["I can see why this is frustrating.","Je comprends que cela soit frustrant.","Acknowledge frustration"],
 ["There appears to be a difference between the two sets of figures.","Il semble y avoir un écart entre les deux jeux de données.","Describe discrepancy"],
 ["I’ll compare the new payroll data with the previous records.","Je vais comparer les nouvelles données de paie avec les anciens dossiers.","Explain investigation"],
 ["The amount may need to be recalculated.","Le montant devra peut-être être recalculé.","Avoid premature conclusion"],
 ["If we find an error, we’ll correct the calculation and confirm the result.","Si nous trouvons une erreur, nous corrigerons le calcul et confirmerons le résultat.","Explain conditional action"],
 ["I’ll escalate this to the appropriate team if necessary.","Je transmettrai cela au service compétent si nécessaire.","Escalation"]]},
 {name:"Transferring, holding and closing calls",fr:"Transférer et terminer un appel",tip:"Ask before putting someone on hold. When finishing, summarise what you will do next.",grammar:"Would you mind + -ing? / May I + base verb? / Thank you for + -ing.",phrases:[
 ["May I put you on hold for a moment while I check?","Puis-je vous mettre en attente un instant pendant que je vérifie ?","Ask to hold"],
 ["Thank you for holding.","Merci d'avoir patienté.","Return to call"],
 ["I’ll transfer you to the colleague who handles this type of request.","Je vais vous transférer à la personne qui traite ce type de demande.","Transfer call"],
 ["Let me summarise what we’ve agreed.","Permettez-moi de résumer ce que nous avons convenu.","Close with summary"],
 ["I’ll check the document and contact you by Friday.","Je vais vérifier le document et vous contacter d'ici vendredi.","Confirm next step"],
 ["Is there anything else I can help you with?","Puis-je vous aider pour autre chose ?","Final question"],
 ["Thank you for calling. Have a lovely day.","Merci de votre appel. Excellente journée.","Polite close"]]},
 {name:"Writing professional replies",fr:"Répondre par écrit",tip:"Use a clear subject and short paragraphs: thank/acknowledge → issue → action → deadline → polite close.",grammar:"Thank you for + noun/-ing; following + noun; please find + noun; I will + base verb.",phrases:[
 ["Thank you for your email regarding the annual contribution notice.","Merci pour votre e-mail concernant l'avis de cotisation annuelle.","Acknowledge"],
 ["I’m writing to confirm that we’ve received your updated figures.","Je vous écris pour confirmer la réception de vos données mises à jour.","Confirm receipt"],
 ["Unfortunately, the supporting document was not attached.","Malheureusement, le justificatif n'était pas joint.","Explain missing attachment"],
 ["Could you please send us the corrected version?","Pourriez-vous nous envoyer la version corrigée ?","Make polite request"],
 ["We are currently reviewing the figures and will update you by Thursday.","Nous vérifions actuellement les chiffres et vous tiendrons informé d'ici jeudi.","Update"],
 ["Please find attached the revised document.","Vous trouverez ci-joint le document révisé.","Send correction"],
 ["Please do not hesitate to contact me if you need further information.","N'hésitez pas à me contacter pour toute information complémentaire.","Close politely"]]}
];
const CONVERSATION_PRACTICE = [
 {title:"A new company calls",role:"A company representative is calling for the first time about an insurance contract.",steps:[
 ["Pick up professionally",["Good morning, Swiss Life. This is Marine speaking. How may I help you?","Yeah, what do you want?","I speak Swiss Life."],0,"Greet, name yourself and offer help."],
 ["Ask who is calling",["Who are you?","May I ask who’s calling and which company you’re from?","You have number?"],1,"Use May I / Could you for politeness."],
 ["Locate the contract",["Could I have your policy reference, please?","Tell me everything again.","I need your private password."],0,"Ask only for information needed to locate the file."],
 ["Finish the call",["Bye.","Thank you for calling. Is there anything else I can help you with?","You must send now."],1,"Offer further help and close warmly."]],model:"Good morning, Swiss Life. This is Marine speaking. How may I help you? … May I ask which company you’re calling from? … Could I have your policy reference, please? … Thank you for calling. Have a lovely day."},
 {title:"The caller has the wrong document",role:"A client says the notice they received has the wrong version number.",steps:[
 ["Show that you understand",["That's not my problem.","Just to confirm, you received the wrong version of the notice. Is that right?","Send a letter."],1,"Reformulate before acting."],
 ["Verify the file",["Could you confirm the policy reference and document date?","Give me your bank password.","Wait."],0,"Reference and version matter."],
 ["Offer a next step",["I will fix it now without checking.","I'll look into it and arrange for the correct version to be sent if needed.","It isn't wrong."],1,"Don't promise a correction before checking."],
 ["Arrange contact",["Give me your email.","May I confirm your email address and the best number to call you back?","No contact needed."],1,"Ask for callback details politely."]],model:"I'm sorry for the confusion. Just to confirm, you received the wrong version of the document, correct? Could you confirm your policy reference and the date shown on it? I'll look into the file and get back to you. May I confirm your email address and telephone number?"},
 {title:"An attachment is missing",role:"An accountant says they sent updated payroll figures, but the message contains no attachment.",steps:[
 ["Explain the issue",["I couldn't find the attachment in the email.","Your email bad.","You sent me nothing ever."],0,"Use a neutral observation."],
 ["Make a request",["Send it!","Could you please resend the email with the updated payroll file attached?","Why did you forget?"],1,"Request the document clearly."],
 ["Check the version",["Is this version three, rather than the earlier file?","What is your personal PIN?","Never send other versions."],0,"Avoid using the wrong version."],
 ["Agree on an update",["Once I receive it, I'll check the figures and confirm receipt.","It has been approved.","I can never help."],0,"Once + present; I will + base verb."]],model:"Thank you for your message. Unfortunately, I couldn't find the attachment. Could you resend the updated payroll file, please, and confirm the version? Once I receive it, I'll check the figures and confirm receipt."},
 {title:"A contribution seems too high",role:"A company is upset because the annual contribution notice looks much too high.",steps:[
 ["Acknowledge their concern",["Your accountant made a mistake.","I understand why this amount is concerning.","This is normal."],1,"Acknowledge without assigning blame."],
 ["Ask for a reference",["Could you read out the policy reference and the amount on the notice?","Send your password.","Do not tell me the amount."],0,"Verify the relevant facts."],
 ["Describe your check",["I'll compare the employee figures with the previous records.","I'll cancel the policy.","I promise that the amount is wrong."],0,"Say what you will investigate."],
 ["Promise a realistic update",["I can confirm a refund now.","I'll get back to you after I've checked the calculation.","Never call again."],1,"Do not confirm conclusions too early."]],model:"I understand why you're concerned. Could you confirm your policy reference and the amount shown on the notice? I'll compare the updated employee figures with the previous data. Once I've checked the calculation, I'll get back to you with an update."},
 {title:"You need more time",role:"A client wants an immediate answer, but you need to confirm information with another department.",steps:[
 ["Explain calmly",["I need to check this with the relevant team before I can confirm.","I have no idea.","Call back some day."],0,"State a reason without over-explaining."],
 ["Ask to hold",["Wait a second!","May I put you on hold briefly while I check?","Stop talking."],1,"Ask permission."],
 ["Take contact details",["May I confirm the best email address and callback number?","Do you have a passport?","I won't contact you."],0,"Use the preferred contact details."],
 ["Give a clear commitment",["I'll send an update by tomorrow afternoon, even if the investigation is ongoing.","Everything will definitely be solved today.","No promises."],0,"Promise an update, not a guaranteed resolution."]],model:"I understand this is urgent. I need to check the details with the appropriate team before I can confirm. May I take your preferred email address and callback number? I'll send you an update by tomorrow afternoon, even if we are still investigating."},
 {title:"A professional email after the call",role:"Write a short follow-up email confirming that you are reviewing an incorrect contribution notice.",steps:[
 ["Subject line",["Regarding your contribution notice – policy SL428","Hey!!!","Money thing"],0,"Give a concise, searchable subject."],
 ["Open the email",["Thank you for your call today regarding your annual contribution notice.","I am very busy.","You called too much."],0,"State context politely."],
 ["Explain the action",["We are reviewing the figures and checking the updated payroll information.","We have already refunded your money.","You made an error."],0,"Use present continuous for an action in progress."],
 ["Close with a deadline",["We will update you by Thursday. Kind regards, Marine","No more emails, thanks.","Solved forever."],0,"Give a realistic next contact point."]],model:"Subject: Contribution notice review – policy SL428\n\nDear Ms Taylor,\n\nThank you for your call today. We are reviewing the contribution figures and checking the latest payroll information. I will contact you with an update by Thursday afternoon.\n\nKind regards,\nMarine"}
];
