"use strict";

const LILATE_CONTENT = (() => {
  const choose = (prompt, options, keys, hint, why) => ({ kind: keys.length === 1 ? "single" : "multi", prompt, options, keys, hint, why });
  const order = (prompt, options, keys, hint, why) => ({ kind: "order", prompt, options, keys, hint, why });
  const gap = (prompt, answers, hint, why) => ({ kind: "gap", prompt, answers, hint, why });
  const term = (category, word, fr, meaning, example) => ({ category, word, fr, meaning, example });
  const phrase = (purpose, line, fr, use, exercise) => ({ purpose, line, fr, use, exercise });
  const rule = (title, use, pattern, examples, caution, fr) => ({ title, use, pattern, examples, caution, fr });
  const doc = (type, title, meta, paragraphs, table = null) => ({ type, title, meta, paragraphs, table });
  const audio = (id, title, transcript, voice = "slt") => ({ type: "Voicemail", id, title, transcript, voice });
  const response = (prompt, plan, checklist, clear, stretch) => ({ prompt, plan, checklist, clear, stretch });

  const sections = [
    {
      title: "Welcome & interaction", fr: "Accueil et interaction", short: "Welcome",
      aim: "Introduce your role, identify the request and agree on a next step.",
      method: ["Give your name or role.", "Say what you handle and give one example.", "Check the caller’s need.", "Offer a realistic next step."],
      words: [
        term("Your role", "handle company insurance contracts", "gérer les contrats d’assurance d’entreprise", "Manage insurance contracts for business customers.", "I handle company insurance contracts at Swiss Life."),
        term("Your role", "group health cover", "complémentaire santé collective", "Health cover provided through an employer’s group plan.", "I work with employers that have group health cover."),
        term("Your role", "group protection cover", "prévoyance collective", "An employer’s group cover for risks such as incapacity, disability or death, depending on the policy.", "My team also works on group protection cover."),
        term("Client contact", "policy reference", "référence du contrat", "The code that identifies the insurance contract.", "Could I take your policy reference, please?"),
        term("Client contact", "updated employee figures", "données actualisées sur les salariés", "The latest employee numbers or payroll figures, depending on the file.", "The accountant usually sends us updated employee figures."),
        term("Client contact", "get back to someone", "revenir vers quelqu’un", "Contact someone again when you have more information.", "I’ll get back to you by Thursday afternoon.")
      ],
      phrases: [
        phrase("Describe your role", "I work for Swiss Life, where I handle insurance contracts for companies.", "Je travaille chez Swiss Life, où je gère des contrats d’assurance pour des entreprises.", "Name your employer, then add the work you do.", choose("Which ending describes what you do?", ["where I handled yesterday", "where I handle company insurance contracts", "where I work for insurance contracts"], [1], "Use the present simple for your usual responsibilities.", "“Handle” means manage. “Where” introduces what you do at the company.")),
        phrase("Give a concrete example", "One of my main tasks is to recalculate annual contributions.", "L’une de mes tâches principales est de recalculer les cotisations annuelles.", "Add one concrete task after describing your role.", choose("Complete “One of my main tasks is …”", ["to check employee figures.", "check employee figures.", "to checking employee figures."], [0], "Use the infinitive with to after “my task is”.", "After “my task is”, use to + base verb to name the action.")),
        phrase("Identify the caller", "Could I take your company name and policy reference, please?", "Puis-je avoir le nom de votre entreprise et la référence de votre contrat, s’il vous plaît ?", "Ask for the details you need to find the right file.", choose("Which question politely identifies the file?", ["What you reference?", "Could you to send the reference?", "Could you confirm your policy reference?"], [2], "After could, use the subject and the base form.", "“Could you confirm …?” makes a complete, polite request.")),
        phrase("Clarify the request", "Just to check, are you calling about the revised contribution notice?", "Pour être sûre d’avoir bien compris, vous appelez au sujet de l’avis de cotisation rectifié ?", "Restate the need as a short question. Let the caller confirm.", choose("The caller says the old amount is still showing. Clarify the problem.", ["Just to check, are you still seeing the previous amount?", "The old amount is definitely right.", "You’ll receive an invoice next month."], [0], "Ask about the amount they can see now.", "The question confirms the issue before you take action.")),
        phrase("Acknowledge and offer a next step", "I understand your concern. I’ll check the file and get back to you by 3 p.m.", "Je comprends votre inquiétude. Je vais vérifier le dossier et vous recontacter d’ici 15 h.", "Acknowledge the concern and promise an update you can give.", choose("Which promise leaves room to investigate?", ["I’ll guarantee a lower bill today.", "I’ll update you by 3 p.m.", "You must wait and see."], [1], "Promise a time for an update.", "You can commit to giving an update while the amount is still being checked."))
      ],
      grammar: [
        rule("Present simple for your role", "Use it for your job, usual tasks and regular steps. Add a specific example so your introduction sounds like you.", "I work for + employer · I work in + field · I deal with + noun · I’m responsible for + noun or -ing.", ["I work in group insurance.", "I’m responsible for checking employee figures.", "Our team doesn’t set the rate."], "Use responsible for checking. Use “I work as …” if you know the job title you want to give.", "Présent simple pour le poste et les tâches habituelles. Après responsible for, un verbe prend -ing."),
        rule("Polite questions and commitments", "Use a could-question for a request, then will to promise a clear action.", "Could + subject + base verb …? · I’ll + base verb + by + deadline.", ["Could you send the updated file?", "Could you tell me which amount you can see?", "I’ll call you back by 3 p.m."], "An indirect question keeps statement order: “which amount you can see”. “By 3” means at or before 3.", "Could adoucit la demande. By indique au plus tard à.")
      ],
      drills: [
        gap("Complete “I’m responsible for ___ annual contributions.” Use recalculate.", ["recalculating"], "After for, use the -ing form.", "Responsible for is followed by a noun or an -ing form."),
        order("Build a polite question.", ["your policy reference", "confirm", "please?", "Could you"], [3, 1, 0, 2], "Start with Could you.", "Could you + base verb + the detail + please.")
      ],
      cases: [
        {
          id: "a-intro", title: "Meet a new colleague", source: doc("Team chat", "Welcome to the group insurance team", "From · Jamie, new account coordinator", ["Hi! I’ll be helping the account team from Monday. Could you tell me what you do and when I should contact you? I’d like to know what your team does with the employee figures we get from accountants."]),
          focus: ["What you work on", "Two regular actions", "A reason to contact you"],
          questions: [
            choose("Which reply gives Jamie a useful reason to contact you?", ["Contact me whenever you want to sell an individual policy.", "Contact me if updated employee figures affect a company contribution.", "I used to travel last year."], [1], "Connect the invitation to a real part of your role.", "Changes to employee figures are relevant to annual company contributions."),
            choose("Select two duties to include in your introduction.", ["Check updated employee figures.", "Approve medical treatment.", "Recalculate annual contributions.", "Set tax rates."], [0, 2], "Choose duties connected to the annual cycle.", "Checking the figures and recalculating contributions are part of the work described.")
          ],
          oral: response("Introduce yourself to Jamie in 30–45 seconds. Explain your work and ask one follow-up question.", ["Start with your employer and area of work.", "Add two duties using the present simple.", "Say when Jamie should contact you. Ask about Jamie’s work."], ["I named my area of work.", "I described two tasks.", "I asked Jamie one question."],
            "Hi Jamie, I work for Swiss Life. I handle group health and protection insurance for companies. I check employee figures and recalculate annual contributions. If the figures change, you can contact me. What kind of accounts will you work on?",
            "Hi Jamie, nice to meet you. I look after company insurance contracts, mainly group health and protection cover. During the annual review, I check the employee figures we receive from accountants and recalculate contributions when needed. If you spot a change or a discrepancy, feel free to get in touch. Which accounts will you be supporting?"),
          written: response("Write Jamie a short introduction in the team chat. Say what information helps you find a file.", ["Say hello and name your area.", "Give one example of when Jamie can contact you.", "Ask for a policy reference if Jamie has a question."], ["I used a friendly work tone.", "I gave a relevant example.", "I said which reference I need."],
            "Hi Jamie, welcome! I work on group insurance contracts. If a company sends new employee figures, please let me know and include the policy reference. I can then check the file.",
            "Hi Jamie, welcome to the team! I handle group health and protection contracts for employers. If you get revised employee figures or a question about an annual contribution, please send me the policy reference and a short summary. I’ll be happy to check the file.")
        },
        {
          id: "a-document", title: "Wrong attachment", source: doc("Support ticket", "The attachment is for the previous year", "Client · Rowan Kitchens · Policy RK-417 · 09:10", ["I have a meeting with our finance team tomorrow morning. The notice you sent shows last year’s contribution. Could I have the current notice today? Please let me know by 3 p.m. whether it will be ready." ]),
          focus: ["Identify the client and file", "Confirm which notice is needed", "Give an update by 3 p.m."],
          questions: [
            choose("What does the client need today?", ["An appointment with their accountant", "Figures for the previous year", "The current contribution notice"], [2], "Focus on the document needed for tomorrow.", "They need the current notice. The attachment contains last year’s information."),
            choose("Which two details should you confirm in your reply?", ["The client’s bank details", "The policy reference", "The names of everyone at the meeting", "That the client needs this year’s notice"], [1, 3], "Choose details that identify the request and the file.", "The reference identifies the file, and confirming the year avoids repeating the error.")
          ],
          oral: response("Call the client. Acknowledge the problem, confirm the request and say what you’ll do.", ["Acknowledge the wrong attachment.", "Check policy RK-417 and this year’s notice.", "Promise to check and update the client by 3 p.m."], ["I acknowledged the problem.", "I confirmed the policy and notice.", "I gave the requested update time."],
            "Hello, I’m calling about policy RK-417. I’m sorry about the wrong attachment. Just to check, do you need this year’s notice for tomorrow’s meeting? I’ll check the file and call you back by 3 p.m.",
            "Hello, I’m following up on the attachment for policy RK-417. I understand you need this year’s contribution notice for tomorrow morning’s meeting. I’ll verify the current version and let you know by 3 p.m. whether I can send it today. Is this the best number to reach you?"),
          written: response("Reply to the support ticket. Confirm the document and commit to an update.", ["Thank the client for flagging the issue.", "Name the notice and policy.", "State what you’ll check and when you’ll update them."], ["I identified the policy.", "I confirmed the current notice.", "I promised an update by 3 p.m."],
            "Hello, thank you for letting me know. I’ll check the current contribution notice for policy RK-417. I’ll update you by 3 p.m. today so you can prepare for tomorrow’s meeting.",
            "Hello, thank you for flagging the attachment. I understand you need this year’s notice for policy RK-417 before tomorrow morning’s meeting. I’ll verify which version is ready to send and confirm the next step by 3 p.m. today.")
        },
        {
          id: "a-salon", title: "An unexpected bill", source: audio("salon", "Call from Willow Hair Studio", "Hello, this is Alex from Willow Hair Studio. Our policy reference is W H S, two eight zero. The latest notice says thirty thousand euros. That seems much too high for our salon. Our accountant sent updated figures on Monday. Could you check whether they were used? I need an update by Thursday at noon.", "slt"),
          focus: ["Acknowledge a concern calmly", "Check the latest figures", "Offer an update by Thursday at noon"],
          questions: [
            choose("What is the caller asking you to check?", ["Whether the accountant’s updated figures were used", "Whether the salon can cancel its group cover", "Whether their accountant has paid the bill"], [0], "Listen for the request after the reference to Monday.", "The caller wants to know whether the updated figures were used."),
            choose("Which two details did the caller give?", ["A figure of €13,000", "An update deadline of Thursday at noon", "A policy reference of WHS-280", "A request for a refund by tomorrow"], [1, 2], "Listen once for the amount, then once for the reference and deadline.", "The deadline is Thursday noon and the reference is WHS-280. The amount was €30,000.")
          ],
          oral: response("Call Alex back. Acknowledge the concern and explain your next step without deciding the amount yet.", ["Acknowledge Alex’s concern about €30,000.", "Confirm the file and refer to Monday’s figures.", "Promise to update Alex by Thursday at noon."], ["I acknowledged the concern.", "I said what I’ll verify.", "I gave the correct deadline."],
            "Hello Alex. I understand your concern about the €30,000 notice. I’ll check policy WHS-280 and see whether we used the figures your accountant sent on Monday. I’ll call you back by noon on Thursday.",
            "Hello Alex, I can see why an amount of €30,000 would be worrying. I’ll check the calculation against the employee figures your accountant sent on Monday and find out which version was used. I’ll update you by Thursday at noon, even if the review is still in progress."),
          written: response("Write Alex a brief acknowledgement after the call.", ["Use a useful subject line.", "Mention the reference, the discrepancy and Monday’s data.", "Set a deadline for your update."], ["I used a meaningful subject.", "I included the file reference.", "I gave a time for an update without promising a correction."],
            "Subject: Review of notice WHS-280\n\nHello Alex, I’ll check the €30,000 notice against the figures sent on Monday. I’ll send you an update by Thursday at noon.\n\nBest regards",
            "Subject: WHS-280 | Contribution review\n\nHello Alex, thank you for bringing the €30,000 notice to my attention. I’ll verify which employee figures were used and compare them with the file your accountant sent on Monday. You’ll hear from me by noon on Thursday.\n\nBest regards")
        }
      ]
    },
    {
      title: "Gather & transcribe", fr: "Recueil et transcription", short: "Transcribe",
      aim: "Extract key facts from a message or document and turn them into a usable note or summary.",
      method: ["Identify who is contacting you and why.", "Note references, numbers and deadlines.", "Separate confirmed information from open points.", "Restate the essentials in your own words."],
      words: [
        term("Evidence", "headcount", "effectif", "The number of employees in a group.", "The updated headcount is 41."),
        term("Evidence", "payroll total", "masse salariale totale", "The total amount paid in wages over the relevant period.", "The accountant will confirm the payroll total on Monday."),
        term("Evidence", "supporting document", "justificatif", "A document that provides evidence for the reported figures.", "Please attach the supporting document."),
        term("Status", "pending", "en attente", "Still waiting for completion or confirmation.", "The payroll figures are pending."),
        term("Status", "provisional", "provisoire", "Temporary and subject to change after verification.", "This amount is provisional until we receive the new figures."),
        term("Status", "follow-up", "suivi / relance", "A contact or action taken after the original request.", "I scheduled a follow-up for Monday.")
      ],
      phrases: [
        phrase("Identify the source", "According to the accountant’s email, the headcount is now 41.", "D’après le courriel du comptable, l’effectif est désormais de 41 personnes.", "Name the source when passing on a fact you received.", choose("Which sentence attributes the number to its source?", ["According the accountant, there are 41 employees.", "I approved 41 employees.", "According to the accountant, there are 41 employees."], [2], "According needs a preposition.", "“According to” introduces the source.")),
        phrase("Report a request", "The accountant asked us to hold the notice until Monday.", "Le comptable nous a demandé de mettre l’avis en attente jusqu’à lundi.", "State the requested action precisely.", choose("Complete “The accountant asked us …”", ["to hold the notice.", "holding the notice.", "hold the notice."], [0], "Use ask + person + to + verb.", "“Asked us to hold” reports a request.")),
        phrase("Keep uncertainty visible", "The headcount is confirmed, but the payroll total is still pending.", "L’effectif est confirmé, mais la masse salariale est toujours en attente.", "Use this when you know one fact and still need another.", choose("Payroll hasn’t been checked. How should your note say this?", ["Payroll is definitely accurate.", "The payroll total has yet to be confirmed.", "Payroll was approved yesterday."], [1], "Keep the status open.", "“Has yet to be confirmed” means the confirmation is still pending.")),
        phrase("Close with an action", "The next step is to follow up with the accountant on Monday.", "La prochaine étape consiste à relancer le comptable lundi.", "End a summary with a person, action and time when you have them.", choose("Which action is specific enough for a handover note?", ["Follow up with the accountant on Monday.", "Sort it out later.", "Something needs doing."], [0], "Look for who and when.", "A colleague can act on a specific contact and date.")),
        phrase("Summarise a change", "The headcount has increased from 38 to 41.", "L’effectif est passé de 38 à 41.", "Keep the starting and ending numbers in the right order.", choose("What was the new headcount in “from 38 to 41”?", ["38", "79", "41"], [2], "After to comes the new figure.", "From gives the starting number. To gives the new one."))
      ],
      grammar: [
        rule("Reported requests and information", "Use said or confirmed for facts. Use asked when you are reporting someone’s request.", "X confirmed that + statement · X asked us to + verb · X asked us not to + verb.", ["The accountant confirmed that the headcount is 41.", "She asked us to hold the notice.", "He asked us not to send it yet."], "You may keep the present for a figure that is still current. Use past simple with a finished time: “She sent it on Monday.”", "Confirmed that introduit un fait. Asked us to introduce une demande."),
        rule("Present perfect for current status", "Use it when an earlier action affects what can happen now, especially with yet, already or still.", "has/have + past participle · hasn’t/haven’t + past participle + yet.", ["We’ve received the employee list.", "We haven’t received the payroll total yet.", "Has the accountant confirmed the total?"], "With a finished time, use past simple. “We received the list yesterday.”", "Present perfect pour un bilan actuel. Au passé daté, utilisez le prétérit.")
      ],
      drills: [
        choose("The payroll total is still missing. Choose the accurate update.", ["We didn’t received it yet.", "We haven’t received the total yet.", "We have received it tomorrow."], [1], "Use have not + past participle.", "Present perfect connects the missing item to the current situation."),
        gap("Complete “The accountant asked us ___ hold the notice.”", ["to"], "Use asked + person + to + verb.", "“Asked us to hold” turns a direct instruction into a reported request.")
      ],
      cases: [
        {
          id: "b-payroll", title: "Three more employees", source: doc("Email", "Northgate Engineering | Figures for annual review", "From · Priya Shah, accountant · Policy NG-582", ["Please update the employee headcount from 38 to 41. The payroll total on the spreadsheet is provisional. I’ll confirm it on Monday after our final check.", "Could you hold the revised contribution notice until the payroll figure is confirmed? You can use the employee list attached to update the headcount now."]),
          focus: ["38 → 41", "Payroll provisional until Monday", "Hold the revised notice"],
          questions: [
            choose("Which figure can be updated now?", ["The final contribution", "The final payroll total", "The headcount, to 41"], [2], "Identify what the attachment confirms.", "The employee list confirms the new headcount. Payroll is provisional."),
            choose("Select two accurate notes for the file.", ["Expect payroll confirmation on Monday.", "Send the revised notice immediately.", "Hold the revised notice for now.", "Reduce the headcount to 38."], [0, 2], "Keep the action and its condition together.", "The accountant will confirm the payroll total on Monday and asks you to hold the notice.")
          ],
          oral: response("Give a 30-second handover to a colleague who hasn’t read the email.", ["Name the client and source.", "Report the confirmed change and open point.", "Say what to hold and when to follow up."], ["I gave the new headcount.", "I distinguished confirmed and pending data.", "I relayed the instruction about the notice."],
            "Priya, the accountant for Northgate Engineering, confirmed that the headcount is now 41. The payroll total is still provisional. We’ll get confirmation on Monday. Please hold the revised notice until then and only send it after confirmation.",
            "For Northgate Engineering, policy NG-582, Priya’s confirmed an increase in headcount from 38 to 41. We can update the employee count using the attachment. The payroll total is still provisional, so hold the revised notice until Priya confirms the figure, which she expects to do on Monday."),
          written: response("Create a short internal case note with reference, confirmed data, pending data and next action.", ["Lead with NG-582.", "Use status words such as confirmed and pending.", "Record the release condition for the notice."], ["I recorded NG-582.", "I gave 41 and the Monday update.", "I wrote when the notice can be sent."],
            "NG-582 · Northgate Engineering\nHeadcount confirmed: 41 (previously 38). Payroll total pending. The accountant expects to confirm it on Monday. Hold the revised notice until payroll is confirmed.",
            "NG-582 | Annual review\nPriya Shah confirmed the new headcount of 41, up from 38. Use the attached employee list to update the file. The payroll total remains provisional, with confirmation expected on Monday. Hold the revised contribution notice until the final total is confirmed.")
        },
        {
          id: "b-voicemail", title: "The missing attachment", source: audio("orchard", "Voicemail from Orchard Catering", "Hi, it’s Lee from Orchard Catering, policy O C, seven one four. I emailed the revised payroll this morning, but I forgot to attach the supporting document. I’ll send that by two p.m. today. Please use the new payroll file, not last Friday’s copy, and let me know when you’ve received the attachment.", "slt"),
          focus: ["New payroll file received in the message context", "Supporting document due at 2 p.m.", "Confirm receipt after arrival"],
          questions: [
            choose("Which item is still missing according to Lee?", ["The supporting document", "The policy reference", "The revised payroll file"], [0], "Listen for “I forgot to attach …”.", "Lee says the revised payroll was emailed but the supporting document was omitted."),
            choose("Select two correct handover instructions.", ["Use last Friday’s payroll copy.", "Use the new payroll file.", "Confirm receipt once the attachment arrives.", "Send the contribution notice at 2 p.m."], [1, 2], "Listen for what to use and whom to update.", "Lee asked you to use the revised payroll and confirm receipt of the supporting document.")
          ],
          oral: response("Summarise Lee’s voicemail for a teammate. Include what Lee says was sent and what is still missing.", ["Name Lee, the company and the reference.", "Report which payroll file to use.", "Relay the deadline and confirmation request."], ["I gave OC-714.", "I made clear which file to use.", "I gave the 2 p.m. deadline and the follow-up."],
            "Lee from Orchard Catering called about policy OC-714. Lee says the new payroll was emailed this morning. The supporting document is missing, but Lee will send it by 2 p.m. Please use the new file and confirm when the attachment arrives.",
            "Lee left a voicemail about Orchard Catering, policy OC-714. The revised payroll file was reportedly sent this morning and should replace last Friday’s version. Lee expects to send the missing supporting document by 2 p.m. today and would like us to confirm receipt once it comes through."),
          written: response("Turn the voicemail into a short handover note.", ["Name the caller and file.", "State what was reported and what is pending.", "Specify which version to use and when to acknowledge the attachment."], ["I distinguished reported and missing information.", "I indicated which version to use.", "I included the follow-up request."],
            "OC-714 · Lee, Orchard Catering\nLee says the revised payroll was emailed this morning. Use that version. Supporting document due by 2 p.m. today. Confirm receipt to Lee when it arrives.",
            "OC-714 | Voicemail from Lee\nLee reported that the revised payroll file was sent this morning. Use it in place of last Friday’s copy. The supporting document was omitted and is due by 2 p.m. today. Please confirm receipt with Lee once the attachment arrives.")
        },
        {
          id: "b-ticket", title: "Turn a ticket into an update", source: doc("Case log", "Rosewood Dental | RW-246", "Internal case record · Tuesday, 10:15", ["Client’s finance team asked for an update before its Wednesday meeting. Record the checks that are complete and identify what the team is still waiting for."], { heads: ["Item", "Status", "Detail"], rows: [["Policy reference", "Checked", "RW-246"], ["Employee list", "Received", "Tuesday, 9:20"], ["Contribution calculation", "Pending", "Recalculate after payroll validation"], ["Payroll validation", "Scheduled", "Wednesday, 9 a.m."], ["Client contact", "Requested", "Status update by Wednesday, 11 a.m."]] }),
          focus: ["What is on file", "What depends on validation", "When to update the client"],
          questions: [
            choose("Which step must happen before you can recalculate?", ["Payroll validation", "A new case reference", "The client’s Wednesday meeting"], [0], "Read the detail beside contribution calculation.", "The log says to recalculate after payroll validation."),
            choose("What should appear in the client update?", ["The revised amount is ready now.", "We’ve received the employee list.", "We’ll provide a status update by Wednesday at 11 a.m.", "The policy reference is still missing."], [1, 2], "Report a completed step and a confirmed deadline.", "The list has been received and a status update is due by 11 a.m. Wednesday.")
          ],
          oral: response("Leave a voicemail for the client about the status. Include one completed step and one next step.", ["Give the reference and reason for calling.", "Say what you already have and what is scheduled.", "Promise a status update by the requested time."], ["I said the list had arrived.", "I made the calculation conditional on validation.", "I gave Wednesday at 11 a.m."],
            "Hello, I’m calling about RW-246. We’ve received the employee list. We plan to validate the payroll on Wednesday at 9 a.m. and recalculate after that. I’ll update you by 11 a.m. on Wednesday.",
            "Hello, this is a progress update on policy RW-246. Your employee list is on file. Payroll validation is scheduled for 9 a.m. on Wednesday, and we’ll recalculate the contribution once the figures are validated. I’ll let you know where things stand by 11 a.m."),
          written: response("Write a short client status email from the log.", ["Use the policy reference in your subject.", "Put completed and pending information in two sentences.", "Close with the time of the next update."], ["I named the source file.", "I distinguished received and scheduled items.", "I gave a status-update deadline."],
            "Subject: Update on RW-246\n\nHello, we’ve received the employee list. Payroll will be checked on Wednesday at 9 a.m., and we’ll recalculate the contribution after validation. I’ll update you by 11 a.m. that day.\n\nBest regards",
            "Subject: RW-246 | Annual review status\n\nHello, thank you for sending the employee list. We have it on file and have scheduled the payroll check for Wednesday at 9 a.m. We’ll recalculate the contribution after that check and send you a progress update by 11 a.m., ahead of your meeting.\n\nBest regards")
        }
      ]
    },
    {
      title: "Gather & relay", fr: "Recueil et transmission", short: "Relay",
      aim: "Listen for the sequence and restrictions, then give usable instructions to someone else.",
      method: ["Listen for the person who needs the information.", "Note the order and any condition.", "Say who must do each action.", "Check that the final instruction is clear."],
      words: [
        term("Actions", "compare the two files", "comparer les deux fichiers", "Look at both versions to spot changes.", "Compare the current file with last year’s version."),
        term("Actions", "flag a discrepancy", "signaler un écart", "Tell someone that two figures or records do not match.", "Flag any discrepancy to the review team."),
        term("Actions", "recalculate the contribution", "recalculer la cotisation", "Calculate the amount again using the checked figures.", "Recalculate the contribution once the file is complete."),
        term("Handover", "escalate", "faire remonter", "Refer an issue to a team or person who can decide what to do.", "Escalate the case to the review team."),
        term("Handover", "prior-year figures", "chiffres de l’année précédente", "Figures from the previous year.", "Use the prior-year figures for a provisional calculation."),
        term("Handover", "release a notice", "diffuser / envoyer un avis", "Make the checked notice available to the client.", "Release the notice after approval.")
      ],
      phrases: [
        phrase("Set the first step", "First, compare the updated file with last year’s version.", "Commencez par comparer le fichier actualisé à celui de l’année dernière.", "Say exactly what to compare.", choose("What does “compare the file with last year’s version” ask you to do?", ["Delete both copies.", "Look at both copies for differences.", "Send the previous copy to the client."], [1], "Compare means look at two things together.", "The first action is to inspect both versions.")),
        phrase("Link action to a condition", "Once the payroll is validated, recalculate the contribution.", "Une fois la masse salariale validée, recalculez la cotisation.", "Put the condition first if the order matters.", choose("Which action comes first?", ["Recalculate the contribution.", "Send the notice.", "Validate the payroll."], [2], "Look at the words after once.", "Validation must be complete before recalculation.")),
        phrase("Say what to do if something goes wrong", "If the figures don’t match, flag the discrepancy to the review team.", "Si les chiffres ne concordent pas, signalez l’écart à l’équipe de contrôle.", "Name the trigger and the team.", choose("Complete “If the figures ___, flag the discrepancy.”", ["don’t match", "won’t match", "doesn’t match"], [0], "Figures is plural. Use the present after if.", "Use “don’t match” in the if clause and an instruction in the main clause.")),
        phrase("Make a restriction clear", "Don’t send the notice until the reviewer signs off.", "N’envoyez pas l’avis tant que la personne chargée du contrôle n’a pas validé.", "State the action that must wait and exactly what releases it.", choose("What releases the notice?", ["The end of the day", "The reviewer’s approval", "A request from the client"], [1], "Sign off means approve.", "Only the reviewer’s approval releases the notice.")),
        phrase("Confirm ownership", "I’ll log the case. Could you contact the accountant?", "Je vais enregistrer le dossier. Pourriez-vous contacter le comptable ?", "Use I and you to make it clear who does what.", choose("Who contacts the accountant in the example?", ["The client", "You, the colleague being addressed", "I, the speaker"], [1], "Read the question after the first sentence.", "The speaker logs the case. The colleague contacts the accountant."))
      ],
      grammar: [
        rule("Sequence with imperatives and time clauses", "Use imperatives to give practical instructions. Use before, after, once and until to show which steps depend on others.", "First/then + base verb · Once + present clause, + base verb · Don’t + base verb + until + present clause.", ["First, verify the file. Then update the record.", "Once approval comes through, send the notice.", "Don’t send it until the reviewer approves it."], "In a future time clause, say “once the reviewer approves it”. The main clause can still use will.", "Impératif pour les étapes. Après once ou until, le présent suffit pour un événement futur."),
        rule("Real conditions and responsibilities", "Use this for a possible problem and the action that follows. Add a person or team if the recipient needs to know who acts.", "If + present simple, + imperative or will + base verb.", ["If the new figures arrive, update the file.", "If they don’t match, the reviewer will check both versions.", "What will we do if the file is late?"], "With a singular subject, use doesn’t. With a plural subject, use don’t.", "If + présent, puis un ordre ou will + base verbale.")
      ],
      drills: [
        order("Put the procedure in order.", ["then recalculate the contribution.", "First,", "validate the payroll,", "After approval, send the notice."], [1, 2, 0, 3], "Validation comes before calculation, and approval comes before sending.", "The sequence is validate, recalculate, then send after approval."),
        gap("Complete “Don’t send it until the reviewer ___ it.” Use approve.", ["approves"], "Use present simple after until and add -s for the reviewer.", "The time clause uses the present simple even though approval is in the future.")
      ],
      cases: [
        {
          id: "c-fallback", title: "When new figures arrive late", source: audio("late", "Instructions from the review lead", "For Meadow Works, the new employee file hasn’t arrived. Check the inbox at eleven. If it’s still missing, use last year’s figures for a provisional calculation and add a note to the case. Don’t send the notice. Once the new file arrives, compare both versions and send the revised calculation to me for approval.", "rms"),
          focus: ["11 a.m. inbox check", "Provisional only if missing", "Compare and seek review before release"],
          questions: [
            choose("When may you use last year’s figures?", ["After the notice is sent", "If the updated file is still missing at 11", "Only once the new file arrives"], [1], "Listen for the first if clause.", "Last year’s figures are a fallback if the new file is still missing at 11."),
            choose("Which two actions should happen after the new file arrives?", ["Compare both versions.", "Send the client the provisional calculation.", "Send the revised calculation to the review lead.", "Delete the prior-year file."], [0, 2], "Listen for what follows “once”.", "After arrival, compare the versions and send the revised calculation for approval.")
          ],
          oral: response("Brief the colleague taking over Meadow Works. Relay the order and the restriction.", ["Start with the 11 a.m. check.", "Explain the provisional fallback and case note.", "Tell the colleague what to compare and who approves."], ["I gave the checkpoint.", "I explained the fallback condition.", "I stated that the provisional notice must stay on hold."],
            "First, check the inbox at 11. If the new file is still missing, use last year’s figures for a provisional calculation and add a note. Don’t send the notice. When the file arrives, compare both versions and send the revised calculation to the review lead.",
            "For Meadow Works, check the inbox at 11. If the updated file hasn’t arrived, calculate a provisional amount using the prior-year figures and record the basis in the case. Keep the notice on hold. Once the new data comes in, compare both versions and forward the revised calculation to the review lead for approval."),
          written: response("Write the handover in three short steps for a colleague.", ["Use numbers or First / Then / Once.", "Mark the provisional status explicitly.", "Finish with the approval condition."], ["I wrote all three steps.", "I named the release restriction.", "I included who gets the revised calculation."],
            "1. Check the inbox at 11 a.m.\n2. If the updated file is missing, use last year’s figures for a provisional calculation and log it. Hold the notice.\n3. When the file arrives, compare the versions and send the revised calculation to the review lead.",
            "Meadow Works | Handover\n1. Check the inbox at 11 a.m. for the latest employee file.\n2. If it’s still missing, use prior-year data for a provisional calculation, document the source and keep the notice on hold.\n3. Once the updated file arrives, compare both versions and forward the revised calculation to the review lead for approval.")
        },
        {
          id: "c-correction", title: "Correct the duplicate entry", source: audio("duplicate", "Message from the data team", "I’ve found a duplicate entry in the payroll file for Coastline Bakery. Use the spreadsheet marked version three. Remove the duplicate and recalculate the contribution. Save the corrected file in the shared folder by four p.m. If the total still looks wrong, flag it to me before creating a new notice.", "slt"),
          focus: ["Use version 3", "Remove, recalculate, save by 4 p.m.", "Escalate if the total still looks unusual"],
          questions: [
            choose("Which version should the colleague use?", ["The first version", "Version 2", "Version 3"], [2], "Listen for the words after “marked”.", "The data team specifies version three."),
            choose("Select two instructions from the message.", ["Save the corrected file by 4 p.m.", "Send the new notice before checking the total.", "Flag it if the total still looks wrong.", "Add the duplicate again."], [0, 2], "Listen for the deadline and the final condition.", "Save the corrected file by four and raise any remaining discrepancy.")
          ],
          oral: response("Brief your teammate on how to fix the duplicate.", ["Name the correct version.", "Give the actions and save deadline in order.", "Say when to involve the data team."], ["I gave version 3.", "I sequenced the actions correctly.", "I explained when to flag the case."],
            "Use version 3 for Coastline Bakery. Remove the duplicate entry, recalculate the contribution and save the file in the shared folder by 4 p.m. If the total still looks wrong, speak to the data team before creating a new notice.",
            "For Coastline Bakery, open version 3 and remove the duplicate payroll entry. Then recalculate the contribution and save the corrected file in the shared folder by 4 p.m. If there’s still a discrepancy, flag it to the data team before preparing a new notice."),
          written: response("Send your teammate a short message with the procedure and the exception.", ["Use the company name as a heading.", "State the version, shared folder and deadline.", "Put the exception in a separate sentence."], ["I specified the version.", "I included 4 p.m. and the shared folder.", "I gave the condition for escalating."],
            "Coastline Bakery: please use version 3. Remove the duplicate, recalculate the contribution and save the corrected file in the shared folder by 4 p.m. Flag any remaining problem to the data team before creating a notice.",
            "Coastline Bakery | Payroll correction\nPlease remove the duplicate entry from version 3 and recalculate the contribution. Save the corrected file to the shared folder by 4 p.m. today. If the revised total still looks unusual, contact the data team before generating a new notice.")
        },
        {
          id: "c-deadline", title: "A time-sensitive handover", source: audio("deadline", "End-of-day message from your manager", "Birch Design needs a status update by ten tomorrow. The new employee list is in the case file. Please verify the list before you recalculate the contribution. If there’s a mismatch, flag it to Sam and tell the client we’re still checking the figures. In either case, send the status update by ten.", "rms"),
          focus: ["Validate before recalculating", "Sam handles mismatches", "The update is due either way"],
          questions: [
            choose("Who should be told about a mismatch?", ["The accountant", "Sam", "The whole finance team"], [1], "Listen for the name after “flag it to”.", "The manager asks you to flag a mismatch to Sam."),
            choose("Which two instructions from the voicemail apply?", ["Send a status update by 10 either way.", "Send the final amount by 10 either way.", "Verify the employee list first.", "Ask for the employee list again immediately."], [0, 2], "Distinguish a progress update from a final amount.", "Verification comes first. The update deadline applies whatever the result.")
          ],
          oral: response("Pass on the manager’s message to a teammate who will handle the case tomorrow.", ["Name the case and location of the list.", "Explain the check and the mismatch route.", "Stress that the deadline applies in both cases."], ["I named the case.", "I explained Sam’s role.", "I kept the status-update deadline clear."],
            "The list for Birch Design is in the case file. Check it first, then recalculate if it’s correct. If the figures don’t match, flag it to Sam and say we’re still checking. Send the client a status update by 10 tomorrow either way.",
            "Birch Design’s updated employee list is already on file. Verify it before recalculating. If you find a mismatch, escalate it to Sam and tell the client the review is still in progress. Either way, the client needs a status update by 10 tomorrow."),
          written: response("Write an internal chat message with both possible outcomes.", ["Start with the check and its source.", "Use a short if-sentence for the exception.", "Finish with the deadline that applies to both outcomes."], ["I explained the normal path.", "I explained the exception.", "I included the next-day deadline."],
            "Birch Design: check the updated employee list in the file before recalculating. If there’s a mismatch, flag it to Sam and tell the client we’re still checking. Please send a status update by 10 tomorrow in either case.",
            "Birch Design | Tomorrow morning\nVerify the employee list on file and recalculate if the figures match. If they don’t, flag the discrepancy to Sam and tell the client the figures are still under review. A status update is due by 10 a.m. regardless of the outcome.")
        }
      ]
    },
    {
      title: "Gather & use evidence", fr: "Recueil et exploitation", short: "Analyse",
      aim: "Compare information, choose an action and justify your decision with evidence.",
      method: ["Read the question first.", "Scan headers, units and dates.", "Compare facts and check what is still open.", "Recommend one action and give a reason."],
      words: [
        term("Analysis", "discrepancy", "écart / incohérence", "A difference between figures that should agree.", "There’s a discrepancy between the two notices."),
        term("Analysis", "contribution notice", "avis de cotisation", "A document stating the amount due for insurance cover.", "The client received a draft contribution notice."),
        term("Analysis", "outlier", "valeur atypique", "A figure that stands out from the others.", "The €48,000 draft is an outlier."),
        term("Decision", "hold the release", "suspendre l’envoi", "Keep the notice on hold until a check is complete.", "Hold the release until Finance confirms the result."),
        term("Decision", "sign off on", "valider officiellement", "Give approval for something to go ahead.", "Finance must sign off on the corrected notice."),
        term("Decision", "prioritise", "traiter en priorité", "Handle the most important or urgent item first.", "We should prioritise the case with the closest deadline.")
      ],
      phrases: [
        phrase("Introduce evidence", "The dashboard shows that the draft is €48,000.", "Le tableau de suivi indique que le montant provisoire est de 48 000 €.", "Cite the source and a specific fact.", choose("Which sentence uses evidence?", ["I feel the number is unusual.", "The dashboard shows a draft of €48,000.", "Everyone knows the number is wrong."], [1], "Look for a source and a figure.", "Stating the source and amount lets someone verify the point.")),
        phrase("Compare two figures", "The draft is €42,000 higher than the last confirmed amount.", "Le montant provisoire dépasse de 42 000 € le dernier montant confirmé.", "Give the difference with a unit and point of comparison.", choose("A draft is €48,000 and the prior confirmed amount is €6,000. What’s the difference?", ["€54,000 lower", "€48,000 higher", "€42,000 higher"], [2], "Subtract the prior amount from the draft.", "€48,000 − €6,000 = €42,000.")),
        phrase("Separate a clue from a cause", "This could explain the discrepancy, but we need to verify it.", "Cela pourrait expliquer l’écart, mais nous devons le vérifier.", "Use could to signal a plausible explanation.", choose("The file may contain a duplicate. Which statement is accurate?", ["A duplicate may be contributing to the discrepancy.", "The duplicate definitely caused the difference.", "The figures have already been validated."], [0], "Choose the option that keeps the uncertainty.", "“May be contributing” expresses a possibility.")),
        phrase("Make a recommendation", "I recommend checking the payroll file before issuing the notice.", "Je recommande de vérifier le fichier de paie avant d’émettre l’avis.", "Recommend an action and say when to do it.", choose("Complete “I recommend ___ the file.”", ["to check", "checking", "check"], [1], "Use an -ing form after recommend.", "“Recommend checking” is a compact way to propose an action.")),
        phrase("Justify your priority", "I’d prioritise this case because the client’s deadline is today.", "Je traiterais ce dossier en priorité, car l’échéance du client est aujourd’hui.", "Give the deciding reason with because.", choose("Which recommendation includes a reason from the document?", ["I’d leave it until tomorrow.", "This is the case I prefer.", "I’d handle it first because the status update is due at noon."], [2], "Find a verifiable deadline.", "The recommendation includes a concrete reason."))
      ],
      grammar: [
        rule("Comparison and degree", "Use higher/lower than for amounts. Use more urgent than for longer adjectives. Add the difference or the unit.", "X is €N higher than Y · X is more urgent than Y · X rose from A to B.", ["The draft is €42,000 higher than last year’s amount.", "This issue is more urgent than a routine filing request.", "The headcount rose from 38 to 41."], "Use much higher or significantly higher to describe a large gap. Keep higher and more urgent as distinct patterns.", "Higher/lower than pour les montants. More urgent than pour l’urgence. From indique le départ, to l’arrivée."),
        rule("Recommend, justify and qualify", "Use should or recommend for an action, because for the reason, may or could for an uncertain cause.", "I recommend + -ing · We should + base verb · It may/could + base verb · … because + clause.", ["I recommend holding the notice because the data is still provisional.", "We should verify the payroll total.", "A duplicate could explain the discrepancy."], "Use “I recommend checking” or “I recommend that we check”. After should and could, use the base verb.", "Recommander une action avec recommend + -ing, la justifier avec because, et nuancer avec may/could.")
      ],
      drills: [
        gap("Complete “I recommend ___ the revised notice.” Use hold.", ["holding"], "Use the -ing form after recommend.", "“Recommend holding” introduces the action in the -ing form."),
        choose("An error is suspected. Which sentence presents it as a possibility?", ["There is definitely a duplicate.", "A duplicate could account for the difference.", "The payroll has already been validated."], [1], "Use could to show uncertainty.", "“Could account for” suggests a possible explanation.")
      ],
      cases: [
        {
          id: "d-table", title: "Spot the outlier", source: doc("Review dashboard", "Annual contribution comparison", "Internal dashboard · Draft amounts may change", ["A reviewer has flagged one draft for a second check. Use the data below to recommend the next action."], { heads: ["Client", "Last confirmed", "Draft", "Review note"], rows: [["Cedar Salon", "€6,000", "€48,000", "Possible duplicate payroll row"], ["Lakeside Garage", "€12,100", "€12,800", "Employee count verified"], ["Oak Dental", "€9,200", "€9,100", "Payroll total verified"]] }),
          focus: ["Compare draft and confirmed amounts", "Use €42,000 as evidence", "Keep the duplicate tentative"],
          questions: [
            choose("Which client has the largest absolute difference?", ["Oak Dental", "Cedar Salon", "Lakeside Garage"], [1], "Subtract each last confirmed amount from the draft.", "Cedar Salon’s draft is €42,000 higher, the biggest change in this table."),
            choose("Which two statements are supported?", ["The duplicate row is a possibility.", "The corrected amount is definitely €6,000.", "The draft is eight times the last confirmed amount.", "Oak Dental’s draft is €100 higher."], [0, 2], "Look at the review note and divide €48,000 by €6,000.", "The note says possible duplicate and the draft is eight times the last amount.")
          ],
          oral: response("Recommend a decision to the reviewer. Give two pieces of evidence.", ["Name Cedar Salon and the difference.", "Use the review note as a possible explanation.", "Recommend what to check before issuing the notice."], ["I compared the right figures.", "I treated the duplicate as possible.", "I recommended a clear next action."],
            "I’d hold Cedar Salon’s notice. The draft is €48,000, which is €42,000 higher than the last confirmed amount. The dashboard mentions a possible duplicate. We should check the payroll file before we send the notice.",
            "I’d prioritise Cedar Salon for review. Its draft contribution is eight times the last confirmed amount, a gap of €42,000. The review note points to a potential duplicate payroll row, which could explain the discrepancy. I recommend holding the notice until we’ve checked the underlying data."),
          written: response("Write a short recommendation for the review log.", ["Lead with your recommendation.", "Cite both amounts and the possible cause.", "Give a condition for release."], ["I led with a recommendation.", "I used the dashboard figures accurately.", "I gave a release condition."],
            "Cedar Salon: hold the notice. The draft is €48,000, compared with €6,000 last time. Check the possible duplicate payroll row. Release the notice after the revised calculation has been checked.",
            "Recommendation | Cedar Salon\nHold the draft notice pending payroll validation. The draft is €48,000, €42,000 above the last confirmed amount. The dashboard flags a potential duplicate row. Check the source file, recalculate if needed and ask the reviewer to approve the amount before release.")
        },
        {
          id: "d-priority", title: "Choose what to handle first", source: doc("Inbox dashboard", "Three open requests · Tuesday, 10 a.m.", "Team rule for this exercise · Serve the earliest promised client update first.", ["Your teammate asks which request to handle first and what can be done next."], { heads: ["Client", "Update due", "Status"], rows: [["Maple Fitness", "Tuesday, noon", "Wrong notice attached. Current version verified."], ["Harbour Foods", "Tuesday, 4 p.m.", "Payroll missing. Follow-up needed."], ["Summit Tools", "Wednesday, 10 a.m.", "Routine review. File complete."]] }),
          focus: ["Use the team rule", "Earliest deadline is Tuesday noon", "Verified attachment can be sent"],
          questions: [
            choose("Which request comes first under the rule?", ["Harbour Foods", "Summit Tools", "Maple Fitness"], [2], "Compare the promised update times.", "Maple Fitness has the earliest update, Tuesday at noon."),
            choose("Which two actions are supported by the table?", ["Send Maple Fitness the verified current notice.", "Tell Harbour Foods that payroll is confirmed.", "Contact Harbour Foods about the missing payroll.", "Move Summit Tools ahead of Maple Fitness."], [0, 2], "Read the status column for each of the first two cases.", "Maple has a verified version. Harbour is still waiting for payroll.")
          ],
          oral: response("Explain your priority order to a colleague and justify your first action.", ["Name the team rule and earliest deadline.", "Explain why Maple can be resolved now.", "Add the next follow-up for Harbour."], ["I prioritised Maple.", "I used a deadline and one status fact.", "I explained the next action."],
            "I’d contact Maple Fitness first. Their update is due at noon, and the current notice is already verified, so we can send it. Next I’d follow up with Harbour Foods about the missing payroll before their 4 p.m. update.",
            "I’d handle Maple Fitness first because their promised update is due at noon, the earliest deadline. The current notice has already been verified, so we can send it with a brief acknowledgement. After that, I’d follow up on Harbour Foods’ missing payroll and leave the routine Summit review until those updates are covered."),
          written: response("Write a brief message with the first two actions and your reason.", ["Start with your priority.", "Cite the two relevant times and statuses.", "Assign a concrete action to each case."], ["I used the deadline rule.", "I supplied the right actions for both cases.", "I used concise work language."],
            "Please handle Maple Fitness first. Their update is due at noon, and the verified notice is ready to send. Then chase the missing payroll for Harbour Foods before their 4 p.m. update.",
            "Priority for this morning is Maple Fitness: the noon update is our earliest commitment, and the verified notice can go out now. Next, contact Harbour Foods for the outstanding payroll and prepare a progress update by 4 p.m.")
        },
        {
          id: "d-policy", title: "Decide whether to release", source: doc("Procedure excerpt + email", "Version approval | Riverview Services", "Internal procedure and email · Practice document", ["Procedure: A corrected notice may be sent only after a reviewer approves the corrected amount. If the client deadline falls before approval, send a progress update and keep the notice on hold.", "Email from Finance, 11:15 a.m.: We’ve checked the employee file and the revised draft is ready. The reviewer can check it at 2 p.m. The client asked for an update by noon." ]),
          focus: ["Noon client deadline", "Review at 2 p.m.", "Update now, release after approval"],
          questions: [
            choose("What can you send by noon?", ["A progress update", "The approved corrected notice", "The unapproved draft marked as final"], [0], "When the deadline is before approval, apply the second sentence of the procedure.", "A progress update is allowed before approval."),
            choose("Which two facts support that decision?", ["The client wants an update by noon.", "Finance says the reviewer already approved it.", "The reviewer can check the draft at 2 p.m.", "The notice automatically went out at 11:15."], [0, 2], "Compare the time of the update with the time of the review.", "The client needs an update before the reviewer is available.")
          ],
          oral: response("Explain the decision to Finance. Quote the two times and justify what you’ll send.", ["State the recommendation.", "Compare noon with 2 p.m.", "Explain which condition permits release."], ["I gave the correct times.", "I applied the rule.", "I avoided promising the exact release time."],
            "We should send a progress update by noon. The reviewer can only check the draft at 2 p.m. The procedure says we need approval first, so I’ll keep the notice on hold until then.",
            "I’d send the client a status update before noon and keep the revised notice on hold. Their deadline comes before the review slot at 2 p.m., and the procedure requires approval before release. I’ll send the notice once the reviewer has approved the corrected amount."),
          written: response("Email the client a progress update. Say what is complete and what happens next.", ["Refer to the corrected contribution notice.", "Report that the figures have been checked and the draft is under review.", "Offer to send the notice once approval comes through."], ["I mentioned the current review status.", "I gave a next step.", "I kept the tone professional."],
            "Hello, we’ve checked the employee figures and prepared the revised notice. It still needs approval. I’ll send the corrected notice as soon as it has been approved.\n\nBest regards",
            "Subject: Riverview Services | Contribution notice update\n\nHello, the employee figures have been checked and the updated notice is ready for review. I’ll keep you informed and send the corrected notice once the revised amount has been approved.\n\nBest regards")
        }
      ]
    }
  ];

  function examPart(source, single, multi, oral, written) {
    return { source, tasks: [
      { ...single, seconds: 60 },
      { ...multi, seconds: 75 },
      { kind: "oral", seconds: 135, ...oral },
      { kind: "written", seconds: 150, ...written }
    ] };
  }

  const exam = [
    examPart(
      doc("Client message", "Request for an updated notice", "From · Jordan, Silverline Print · Policy SP-936", [
        "I’m the new finance contact. Our contribution notice still shows the old employee count. The accountant sent a revised list on Tuesday, and I need to prepare a budget on Friday morning.",
        "Could you tell me what your team handles, check whether the new list is on file and get back to me by Thursday at 4 p.m.?"
      ]),
      choose("What does Jordan want you to check?", ["Whether the account was closed", "Whether the updated employee list is on file", "Whether Friday’s meeting was cancelled"], [1], "", "Jordan asks you to check whether Tuesday’s updated employee list is on file."),
      choose("Select two details that should shape your response.", ["Jordan’s budget meeting is Thursday afternoon.", "The policy reference is SP-936.", "The contribution has already been corrected.", "Jordan expects an update by Thursday at 4 p.m."], [1, 3], "", "The reference and promised update time belong in your reply."),
      response("Record a reply to Jordan. Introduce yourself and describe two usual duties. Confirm the request and say what you’ll do and when.", [], ["Role and two duties", "Tuesday’s updated list", "Thursday at 4 p.m."],
        "Hello Jordan. I work in group insurance at Swiss Life. I check employee figures and recalculate annual contributions. I’ll check whether Tuesday’s list is on file for policy SP-936. I’ll get back to you by 4 p.m. on Thursday.",
        "Hello Jordan, nice to meet you. I look after group insurance contracts for employers. Part of my role is to check the figures we receive from accountants and recalculate contributions when required. I’ll verify whether Tuesday’s list is on file for SP-936 and whether it was used. You’ll hear from me by Thursday at 4 p.m."),
      response("Write a short acknowledgement to Jordan. Include the policy reference, the check you will make and the update deadline.", [], ["SP-936", "Check the revised list", "Thursday at 4 p.m."],
        "Subject: SP-936 | Updated employee list\n\nHello Jordan, thank you for your message. I’ll check whether Tuesday’s employee list is on file for SP-936 and update you by Thursday at 4 p.m.\n\nBest regards",
        "Subject: SP-936 | Contribution notice query\n\nHello Jordan, I’ll check which employee list is on file for SP-936 and whether the figures on the notice reflect the list sent on Tuesday. I’ll send you an update by 4 p.m. on Thursday, ahead of your Friday budget work.\n\nBest regards")
    ),
    examPart(
      audio("exam-note", "Message from the accountant", "Hi, it’s Morgan, the accountant for Brookfield Cycles, policy B C, six one nine. I’ve checked the headcount. It’s twenty-nine, not twenty-six. The payroll total is still under review. I’ll send the final figure by Wednesday at three p.m. Please update the headcount now, and keep the revised notice on hold until I send the final payroll total.", "rms"),
      choose("What is the confirmed headcount?", ["29", "26", "39"], [0], "", "Morgan corrected the headcount from 26 to 29."),
      choose("Which two details belong in your handover?", ["Send the revised notice now.", "The final payroll total was confirmed yesterday.", "The final payroll total is due Wednesday at 3 p.m.", "Keep the notice on hold until payroll arrives."], [2, 3], "", "Payroll is still pending and the notice must wait for the final total."),
      response("Leave a voice note for a teammate. Report the confirmed information, the open point and the next action.", [], ["Confirmed headcount", "Pending figure and deadline", "Hold the notice"],
        "For Brookfield Cycles, policy BC-619, Morgan confirmed a headcount of 29. The payroll total is still pending. Morgan will send it by Wednesday at 3 p.m. Update the headcount now and hold the notice until the total arrives.",
        "Morgan, Brookfield Cycles’ accountant, confirmed the headcount for BC-619 has gone from 26 to 29. We can update that field now. The final payroll total is expected by 3 p.m. on Wednesday, and the revised notice should stay on hold until we receive it."),
      response("Turn the voicemail into an internal case note. Include the reference, both information statuses and a follow-up action.", [], ["BC-619", "29 confirmed and payroll due Wednesday at 3", "Hold until receipt"],
        "BC-619 | Brookfield Cycles\nHeadcount confirmed at 29, previously 26. Update now. Final payroll due Wednesday at 3 p.m. Keep the revised notice on hold until it arrives.",
        "BC-619 | Morgan’s voicemail\nHeadcount confirmed at 29, up from 26. Update the employee record now. Payroll remains under review and the final total is due by Wednesday at 3 p.m. Monitor for receipt and keep the revised notice on hold until the final figure comes through.")
    ),
    examPart(
      audio("exam-relay", "Instructions from the account lead", "For Stonebridge Motors, open the file marked version two. Verify the payroll total against the accountant’s email. If they match, recalculate and send the calculation to Riley for approval. If they don’t, ask the accountant to confirm the figures. Either way, log what you did before four p.m. Keep the client notice on hold until Riley approves it.", "slt"),
      choose("What should you do before you recalculate?", ["Send the notice to the client", "Ask Riley to log the case", "Verify payroll against the accountant’s email"], [2], "", "The account lead asks you to verify payroll against the email."),
      choose("Which two instructions match the message?", ["Ask the accountant to confirm any mismatch.", "Log what you did before 4 p.m.", "Use version 1.", "Send the notice without approval if the figures match."], [0, 1], "", "If the figures differ, contact the accountant. Log either outcome before 4 p.m."),
      response("Brief the teammate covering Stonebridge Motors. Give the steps in order, both possible outcomes, the logging deadline and the release condition.", [], ["Version 2 and the comparison", "Both outcomes and 4 p.m.", "Riley’s approval before release"],
        "Use version 2 and check the payroll total against the accountant’s email. If they match, recalculate and send the amount to Riley. If not, check with the accountant. Log what you do before 4 p.m. and hold the notice until Riley approves it.",
        "For Stonebridge Motors, first compare the payroll total in version 2 with the accountant’s email. If they match, recalculate and send the result to Riley for approval. If there’s a discrepancy, ask the accountant to confirm which figure is correct. Log the outcome before 4 p.m. and keep the notice on hold until Riley signs off."),
      response("Write a short handover message a teammate can follow without hearing the audio.", [], ["An ordered procedure", "Clear if / if not outcomes", "Deadline and release condition"],
        "Stonebridge Motors: use version 2. Compare payroll with the accountant’s email. If it matches, recalculate and send the result to Riley. If it doesn’t, ask the accountant to confirm. Log the action before 4 p.m. Hold the notice until Riley approves.",
        "Stonebridge Motors | Handover\n1. Open version 2 and verify payroll against the accountant’s email.\n2. If the figures match, recalculate the contribution and send the result to Riley for approval. Otherwise, ask the accountant to confirm the figures.\n3. Log the action before 4 p.m. and keep the notice on hold until Riley approves it.")
    ),
    examPart(
      doc("Dashboard + procedure", "Quarterly review | Open contribution notices", "Review rule · Hold drafts with unresolved discrepancies. Only an approved notice may be sent.", [
        "The client at Juniper Florists expects an update by 11 a.m. The reviewer can investigate at 1 p.m. The updated payroll file is on record, but a duplicate entry has not yet been confirmed."
      ], { heads: ["Client", "Last approved", "Current amount", "Status"], rows: [["Juniper Florists", "€4,500", "€31,500", "Draft · possible duplicate"], ["Parkway Joinery", "€8,200", "€8,640", "Approved"], ["Pine Childcare", "€11,600", "€11,100", "Approved"]] }),
      choose("By how much does Juniper’s draft exceed the last approved amount?", ["€36,000", "€27,000", "€4,500"], [1], "", "€31,500 minus €4,500 equals €27,000."),
      choose("Which two conclusions are supported?", ["Send Juniper a progress update by 11 a.m.", "The suspected duplicate definitely caused the difference.", "Keep the Juniper draft on hold pending review and approval.", "Juniper’s draft has been approved."], [0, 2], "", "The progress update can go out by the deadline. The unapproved draft stays on hold."),
      response("Recommend a course of action to your reviewer. Compare amounts, discuss the possible cause and explain what you can send before the review.", [], ["Both numbers or the difference", "The duplicate is possible", "Update by 11, hold until approval"],
        "I’d hold the Juniper draft. It’s €31,500, €27,000 above the last approved amount. There may be a duplicate in the payroll file. I’ll send a progress update by 11 and wait for approval before releasing the notice.",
        "I recommend keeping Juniper’s draft on hold. It’s seven times the last approved contribution, a gap of €27,000. The status suggests a possible duplicate, so I’d have the reviewer verify that at 1 p.m. In the meantime, I’d send a progress update before 11 and release the corrected notice only after approval."),
      response("Write a short internal recommendation. Justify your decision with the dashboard and the review rule.", [], ["Recommendation", "Figures and uncertainty", "Correct sequence and times"],
        "Juniper Florists: hold the draft. It shows €31,500 compared with €4,500 previously. A duplicate may explain the difference. Send a progress update by 11 a.m. and review the payroll at 1 p.m. Release the notice after approval.",
        "Recommendation | Juniper Florists\nHold the €31,500 draft because it exceeds the previous approved amount by €27,000 and the suspected duplicate is still unverified. Send the client a progress update by 11 a.m. Have the reviewer check the payroll file at 1 p.m. and release the corrected notice only once it has been approved.")
    )
  ];

  return { sections, exam };
})();
