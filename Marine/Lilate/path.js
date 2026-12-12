"use strict";
/* Stop 0 · Present yourself — data for Marine's introduction builder and follow-up questions */
const INTRO_STOP = {
  title: "Present yourself",
  fr: "Se présenter",
  aim: "Say who you are, where you work and what you do — simply, in your own words.",
  levels: [
    { tag: "15 seconds", level: "A2+/B1", text: "Hello, my name is Marine. I work for Swiss Life. I handle insurance contracts for companies.", fr: "Bonjour, je m'appelle Marine. Je travaille chez Swiss Life. Je gère les contrats d'assurance des entreprises." },
    { tag: "30 seconds", level: "B1", text: "Hello, I'm Marine. I work for Swiss Life, where I deal with group health and protection insurance for businesses. I check documents, update company records and answer client requests.", fr: "Bonjour, je suis Marine. Je travaille chez Swiss Life sur les assurances collectives santé et prévoyance. Je vérifie les documents, mets à jour les dossiers et réponds aux demandes des clients." },
    { tag: "45 seconds", level: "B1+", text: "Good morning, my name is Marine and I work in group insurance at Swiss Life. One of my main tasks is to review annual contributions. We receive updated employee figures from accountants and I check them against our records. If something doesn't match, I investigate and contact the right person. I really like solving problems for our clients.", fr: "Bonjour, je m'appelle Marine et je travaille dans l'assurance collective chez Swiss Life. Je révise les cotisations annuelles : je compare les données des comptables à nos dossiers et, en cas d'écart, je contacte la bonne personne." }
  ],
  slots: [
    { name: "Hello", icon: "👋", options: [
      ["Hello, my name is Marine.", "Bonjour, je m'appelle Marine."],
      ["Good morning, I'm Marine.", "Bonjour, je suis Marine."],
      ["Hi, I'm Marine. Nice to meet you.", "Bonjour, je suis Marine. Enchantée."] ] },
    { name: "Company", icon: "🏢", options: [
      ["I work for Swiss Life, an insurance company.", "Je travaille chez Swiss Life, une compagnie d'assurance."],
      ["I work in insurance, at Swiss Life.", "Je travaille dans l'assurance, chez Swiss Life."],
      ["I'm part of the group insurance team at Swiss Life.", "Je fais partie de l'équipe assurance collective chez Swiss Life."] ] },
    { name: "My role", icon: "💼", options: [
      ["I handle insurance contracts for companies.", "Je gère des contrats d'assurance pour des entreprises."],
      ["I deal with group health and protection insurance for businesses.", "Je m'occupe des assurances collectives santé et prévoyance."],
      ["I'm responsible for company contracts and client requests.", "Je suis chargée des contrats entreprises et des demandes clients."] ] },
    { name: "An example", icon: "🔎", options: [
      ["For example, I check employee figures and recalculate annual contributions.", "Par exemple, je vérifie les données des salariés et recalcule les cotisations annuelles."],
      ["Every day, I check documents, update records and answer client questions.", "Chaque jour, je vérifie des documents, mets à jour des dossiers et réponds aux clients."],
      ["When something doesn't match, I investigate and contact the right person.", "Quand quelque chose ne correspond pas, je vérifie et contacte la bonne personne."] ] },
    { name: "To finish", icon: "✨", options: [
      ["I enjoy solving problems for our clients.", "J'aime résoudre les problèmes de nos clients."],
      ["I like working with numbers and with people.", "J'aime travailler avec les chiffres et avec les gens."],
      ["How can I help you today?", "Comment puis-je vous aider aujourd'hui ?"] ] }
  ],
  followUps: [
    { q: "What do you do on a typical day?", fr: "Que faites-vous lors d'une journée type ?",
      frame: "On a typical day, I… Then I… I also…",
      model: "On a typical day, I check my emails and client requests. Then I update company files and check employee figures. I also call clients when something is missing.",
      tip: "Present simple for routines: I check, I update, I call." },
    { q: "Who do you work with?", fr: "Avec qui travaillez-vous ?",
      frame: "I work with… and…",
      model: "I work with my colleagues in the group insurance team, and with accountants and HR managers from our client companies.",
      tip: "work with + people: I work with accountants." },
    { q: "How long have you worked there?", fr: "Depuis combien de temps travaillez-vous là-bas ?",
      frame: "I've worked at Swiss Life for … years.",
      model: "I've worked at Swiss Life for ___ years. Before that, I…",
      tip: "Present perfect + for: I've worked there for five years. (Not: I work there since…)" },
    { q: "Why are you learning English?", fr: "Pourquoi apprenez-vous l'anglais ?",
      frame: "I'm learning English because… I want to…",
      model: "I'm learning English because I want to feel more confident on the phone and in emails. It's also important for my plans in Australia.",
      tip: "because + reason · I want to + verb" }
  ]
};
