/* =====================================================================
   BONNE ANNÉE ! LE NOUVEL AN AUTOUR DU MONDE
   Leçon de français interactive, A2 → B1
   © 2026-2027 Tisha Douty · SpeakEasyTisha · Tous droits réservés.
   Toute reproduction, modification ou diffusion sans l’accord écrit
   de Tisha Douty est interdite.
   (All rights reserved. Do not copy, modify or share without permission.)
   ===================================================================== */
const COPY_YEAR = "2026-2027";

/* the New Year we are waiting for (all through January, it is the one that has just started) */
const NOW = new Date();
const YEAR = NOW.getFullYear() + (NOW.getMonth() === 0 ? 0 : 1);

/* ---------------------------------------------------------
   1. LES SIX VILLES
   dishes : [icône, nom, anglais, explication, type]
   --------------------------------------------------------- */
const CITY_ORDER = ["re", "pa", "br", "dk", "mq", "qc"];
const CITIES = {
 re: { key: "re", city: "Saint-Denis", country: "La Réunion", code: "RUN", at: "à La Réunion", tz: "Indian/Reunion", lang: "fr-FR", season: "summer", saison: "☀️ été", temp: "29 °C",
  family: "La famille Payet", host: { name: "Marie-Annick", av: "👩🏽" }, partner: { name: "Jean-Fred", av: "👨🏽" }, kid: { name: "Loïc", av: "👦🏽" }, elder: { name: "Mémé Lucie", av: "👵🏽" },
  tag: "Le Nouvel An en plein été : pétards, grand repas créole et premier bain de mer de l’année.",
  hello: "Bone ané !", helloEn: "“Bone ané” is Happy New Year in Réunion Creole.",
  welcome: "Bienvenue à La Réunion ! Chez nous, il est minuit trois heures avant Paris. C’est l’été : on mange dehors et on dort peu !", welcomeEn: "Welcome to Réunion! Here, midnight comes three hours before Paris. It’s summer: we eat outside and we don’t sleep much!",
  inv: { event: "un grand repas créole dans la cour", time: "19 h", place: "12 rue des Letchis, Saint-Denis", extra: "Il y aura des samoussas, un bon cari et beaucoup de pétards à minuit ! Le 1er janvier, on va tous pique-niquer à la plage.", short: "Grand repas créole dans la cour !" },
  need: "des letchis et des glaçons", help: "décorer la cour",
  style: "À La Réunion, on mange dans la cour ou sur la terrasse. Les plats sont créoles : du riz, des grains, un cari et un rougail qui pique !", styleEn: "In Réunion, people eat in the yard or on the terrace. The food is Creole: rice, pulses, a “cari” and a spicy “rougail”.",
  word: "Le mot du jour : la <b>varangue</b>, c’est la terrasse couverte d’une maison créole. Et <b>piquer</b>, c’est être très épicé : « Attention, ça pique ! »",
  venues: [["🎆", "Le front de mer de Saint-Pierre", "Dans le sud de l’île, on regarde le feu d’artifice au-dessus de la mer. Il y a de la musique et beaucoup de monde.", "Gratuit", "lively"], ["🏡", "La cour de la famille Payet", "Une grande table, quarante personnes, du séga et des pétards : c’est la fête en famille.", "Gratuit", "lively"], ["🏖️", "La plage de L’Hermitage", "On dîne les pieds dans le sable, sous les filaos. Le lagon est tout près.", "Gratuit", "peaceful"], ["🍽️", "Un restaurant avec vue sur l’océan", "Un menu de fête, une nappe blanche et le bruit des vagues. Il faut réserver.", "€€€", "elegant"], ["⛰️", "Un gîte dans la montagne", "Dans les hauts de l’île, il fait plus frais et on voit des milliers d’étoiles.", "€€", "peaceful"]],
  bagWhy: "Il fait 29 °C, on mange dehors et demain on va à la plage. Qu’est-ce que vous mettez dans votre sac ?",
  bag: [["🩱", "un maillot de bain", 1], ["🧴", "de la crème solaire", 1], ["🦟", "un produit contre les moustiques", 1], ["🎁", "un petit cadeau pour vos hôtes", 1], ["🧣", "une grosse écharpe", 0], ["🧤", "des gants en laine", 0], ["⛷️", "des skis", 0], ["🧥", "un manteau d’hiver", 0]],
  dishes: [["🥟", "des samoussas", "samosas", "de petits triangles frits, au poulet, au fromage ou aux légumes", "apero"], ["🌶️", "des bonbons piment", "chilli fritters", "Ce ne sont pas des bonbons ! Ce sont de petits beignets épicés, faits avec des pois.", "apero"], ["🥧", "du pâté créole", "Creole pie", "une tourte dorée, à la viande ou à la papaye, typique des fêtes de fin d’année", "apero"], ["🍛", "du cari de poulet", "chicken cari", "de la viande cuite avec des tomates, des oignons et du curcuma", "plat"], ["🌭", "du rougail saucisses", "sausage rougail", "des saucisses dans une sauce tomate qui pique", "plat"], ["🫘", "des lentilles", "lentils", "On en mange au Nouvel An : elles portent chance !", "accomp"], ["🔴", "des letchis", "lychees", "de petits fruits rouges et blancs, très sucrés : c’est la saison !", "dessert"], ["🥤", "un jus de goyavier", "strawberry guava juice", "un jus rose, frais et un peu acide", "boisson"]],
  guests: [["Josie", "👩🏽‍🦱", "Alors, c’est votre premier Nouvel An sous les tropiques ?", ["Oui ! Et je n’ai jamais eu aussi chaud un 31 décembre !", "Oui, je suis chaud, merci.", "Non, je suis le premier janvier."]], ["Gilbert", "👴🏽", "Vous avez goûté le rougail ? Il ne pique pas trop ?", ["Un petit peu ! Mais c’est délicieux. Je peux avoir de l’eau ?", "Oui, il est piqué par un moustique.", "Je ne goûte pas trop de monde."]]],
  sayMid: "Bonne année ! Bonne santé ! Bone ané tout le monde !",
  midnight: { A2: "Il est minuit à La Réunion. Il fait chaud. Toute la famille est dans la cour. Loïc allume un pétard avec son père. Ça fait beaucoup de bruit ! Tout le monde s’embrasse et dit « Bonne année ! ». Mémé Lucie met de la musique et on danse le séga jusqu’à trois heures du matin.", B1: "À La Réunion, minuit ne passe jamais inaperçu ! Dès les dernières secondes, les pétards éclatent dans toutes les rues. Selon la tradition, venue de Chine, ce bruit chasse les mauvais esprits de l’année passée. On s’embrasse, on se souhaite surtout une bonne santé, puis quelqu’un monte le son : le séga commence, et même Mémé Lucie se lève pour danser." },
  trad: [["🧨", "Les pétards", "À minuit, on allume des pétards. Le bruit chasse les mauvais esprits. Cette idée vient de Chine."], ["🫘", "Les lentilles", "On mange des lentilles pour avoir de la chance et de l’argent toute l’année."], ["👗", "Les vêtements neufs", "On met des vêtements neufs pour bien commencer l’année."], ["🧹", "Le grand ménage", "Avant le 31, on nettoie toute la maison. La nouvelle année entre dans une maison propre !"]],
  luck: [["faire éclater des pétards", "chasser les mauvais esprits"], ["manger des lentilles", "avoir de la chance et de l’argent"], ["porter des vêtements neufs", "bien commencer l’année"], ["faire le ménage avant le 31", "accueillir l’année dans une maison propre"]],
  day: [["🏖️", "Le premier bain de mer", "Le 1er janvier, beaucoup de familles vont à la plage. On se baigne pour commencer l’année."], ["🧺", "Le pique-nique sous les filaos", "On apporte la marmite, le riz et la nappe, et on mange toute la journée à l’ombre des arbres."], ["👵🏽", "La visite aux gramounes", "Les enfants vont souhaiter la bonne année aux personnes âgées de la famille. En créole, un « gramoune » est une personne âgée."], ["🪙", "Le ti-katsou", "Les enfants reçoivent une petite pièce : le « ti-katsou ». C’est comme les étrennes."]],
  dayEvent: "nous avons pique-niqué sous les filaos", foods: [["des samoussas", "les samoussas"], ["du cari de poulet", "le cari de poulet"], ["des letchis", "les letchis"]] },

 pa: { key: "pa", city: "Paris", country: "France", code: "PAR", at: "à Paris", tz: "Europe/Paris", lang: "fr-FR", season: "winter", saison: "❄️ hiver", temp: "4 °C",
  family: "La famille Morel", host: { name: "Hélène", av: "👩🏻" }, partner: { name: "Karim", av: "👨🏽‍🦱" }, kid: { name: "Inès", av: "👧🏽" }, elder: { name: "Papi Jacques", av: "👴🏻" },
  tag: "Le réveillon de la Saint-Sylvestre : huîtres, champagne, cotillons et les Champs-Élysées.",
  hello: "Bonjour et bienvenue !", helloEn: "Hello and welcome!",
  welcome: "À Paris, le 31 décembre s’appelle aussi la Saint-Sylvestre. On dîne très tard, on se fait beau et on s’embrasse sous le gui !", welcomeEn: "In Paris, December 31st is also called “la Saint-Sylvestre”. People eat late, dress up and kiss under the mistletoe!",
  inv: { event: "un réveillon chic à la maison", time: "20 h 30", place: "8 rue des Lilas, Paris 19e", extra: "On mangera des huîtres, puis on ira voir le feu d’artifice sur les Champs-Élysées. Thème de la soirée : paillettes !", short: "Réveillon à la maison, thème paillettes !" },
  need: "du pain et des cotillons", help: "ouvrir les huîtres",
  style: "À Paris, le réveillon est un long dîner à table. On mange des produits de fête : des huîtres, du saumon, du foie gras… et on trinque au champagne.", styleEn: "In Paris, the “réveillon” is a long sit-down dinner with festive food: oysters, salmon, foie gras… and a champagne toast.",
  word: "Le mot du jour : <b>réveillonner</b>, c’est dîner et rester debout très tard le 24 ou le 31 décembre. Le nom, c’est <b>le réveillon</b>.",
  venues: [["🎆", "Les Champs-Élysées", "Un grand spectacle sur l’Arc de Triomphe, puis un feu d’artifice à minuit. Il y a énormément de monde !", "Gratuit", "lively"], ["⛴️", "Une croisière sur la Seine", "On dîne sur un bateau et on passe devant la tour Eiffel illuminée.", "€€€", "elegant"], ["💃", "Le cabaret", "Un dîner, des plumes, des danseuses et beaucoup de paillettes. Il faut réserver longtemps à l’avance.", "€€€", "elegant"], ["⛪", "Les marches de Montmartre", "Du haut de la colline, on voit tout Paris. On apporte une couverture et du chocolat chaud.", "Gratuit", "peaceful"], ["🏠", "Une soirée jeux chez Hélène", "Dix amis, des jeux de société et une playlist des années 80. Simple et sympa !", "Gratuit", "peaceful"]],
  bagWhy: "Il fait 4 °C et vous allez sur les Champs-Élysées. La police contrôle les sacs : pas de bouteilles en verre, pas d’alcool, pas de parfum ! Qu’est-ce que vous prenez ?",
  bag: [["🧣", "une écharpe", 1], ["🧤", "des gants", 1], ["🎫", "un ticket de métro", 1], ["🔋", "une batterie de téléphone", 1], ["🍾", "une bouteille de champagne en verre", 0], ["🧴", "un gros flacon de parfum", 0], ["🛴", "une trottinette", 0], ["🐶", "un chien", 0]],
  dishes: [["🦪", "des huîtres", "oysters", "On les mange crues, avec du citron ou une petite sauce au vinaigre.", "apero"], ["🍞", "du foie gras", "foie gras", "Une spécialité très riche, faite avec du foie de canard ou d’oie. On la mange sur du pain grillé.", "apero"], ["🐟", "du saumon fumé", "smoked salmon", "On le sert avec de la crème et de petites crêpes : les blinis.", "apero"], ["🍗", "du chapon", "capon", "Une grosse volaille, très tendre, rôtie au four.", "plat"], ["🥔", "un gratin dauphinois", "creamy potato bake", "des pommes de terre cuites au four avec de la crème", "accomp"], ["🧀", "un plateau de fromages", "a cheese board", "En France, le fromage se mange avant le dessert.", "accomp"], ["🍫", "de la bûche glacée", "ice-cream log", "un gâteau glacé en forme de bûche", "dessert"], ["🥂", "une coupe de champagne", "a glass of champagne", "le vin à bulles des grandes fêtes. L’alcool est à consommer avec modération.", "boisson"]],
  guests: [["Solange", "👩🏻‍🦳", "Et vous, vous faites quoi dans la vie ?", ["Je travaille dans un hôtel. Et vous ?", "Je fais la vie, merci.", "Ma vie fait bien, et toi ?"]], ["Antoine", "🧔🏻", "Alors, l’année a été bonne pour vous ?", ["Plutôt bonne, oui ! J’ai changé de travail et j’ai beaucoup voyagé.", "Oui, j’ai un bon an.", "Elle est à vous, bonne année."]]],
  sayMid: "Bonne année ! Bonne année et surtout bonne santé !",
  midnight: { A2: "Il est minuit à Paris. Sur les Champs-Élysées, des milliers de personnes regardent l’Arc de Triomphe. Le feu d’artifice commence. C’est magnifique ! Les gens crient « Bonne année ! » et s’embrassent. Hélène fait la bise à tout le monde. Inès lance des confettis. Papi Jacques est resté à la maison, au chaud.", B1: "Un peu avant minuit, les lumières s’éteignent et des images géantes apparaissent sur l’Arc de Triomphe. La foule compte à voix haute, et le feu d’artifice éclate enfin au-dessus des toits. Pendant dix minutes, plus personne ne parle ! Ensuite, on fait la bise à ses amis, et même à des inconnus. Le plus difficile, c’est de rentrer : le métro est plein, mais tout le monde chante." },
  trad: [["🌿", "Le gui", "On accroche une branche de gui au plafond. On s’embrasse dessous à minuit : ça porte bonheur."], ["💋", "La bise à minuit", "À minuit pile, on s’arrête de manger et on fait la bise à tout le monde."], ["🎊", "Les cotillons", "On met des chapeaux en carton, on lance des confettis et des serpentins, on souffle dans des langues de belle-mère."], ["📺", "Les vœux du président", "Le 31 décembre à 20 heures, le président de la République parle aux Français à la télévision."]],
  luck: [["s’embrasser sous le gui", "avoir du bonheur et de l’amour"], ["trinquer les yeux dans les yeux", "être poli et sincère"], ["donner des étrennes", "remercier et souhaiter une bonne année"], ["trouver la fève", "devenir le roi ou la reine"]],
  day: [["😴", "La grasse matinée", "Le 1er janvier est férié. On dort jusqu’à midi !"], ["📱", "Les vœux", "On appelle la famille et on envoie des messages. En France, on peut souhaiter la bonne année jusqu’au 31 janvier."], ["💶", "Les étrennes", "Les grands-parents donnent un peu d’argent aux enfants. On en donne aussi au gardien de l’immeuble."], ["👑", "La galette des rois", "En janvier, on partage une galette avec une fève cachée dedans. La personne qui la trouve porte la couronne."]],
  dayEvent: "nous avons fait la grasse matinée", foods: [["des huîtres", "les huîtres"], ["du chapon", "le chapon"], ["de la bûche glacée", "la bûche glacée"]] },

 br: { key: "br", city: "Bruxelles", country: "Belgique", code: "BRU", at: "à Bruxelles", tz: "Europe/Brussels", lang: "fr-BE", season: "winter", saison: "❄️ hiver", temp: "3 °C",
  family: "La famille Peeters", host: { name: "Thibault", av: "👨🏼" }, partner: { name: "Amina", av: "👩🏾" }, kid: { name: "Noor", av: "👧🏾" }, elder: { name: "Bonne-maman Odette", av: "👵🏼" },
  tag: "L’Atomium en feu d’artifice, des gaufrettes et les lettres de Nouvel An des enfants.",
  hello: "Bienvenue chez nous !", helloEn: "Welcome to our home!",
  welcome: "En Belgique, on parle français, néerlandais et allemand. On dit septante pour soixante-dix et nonante pour quatre-vingt-dix. Et on aime faire la fête !", welcomeEn: "In Belgium, people speak French, Dutch and German. They say “septante” for 70 and “nonante” for 90. And they love a party!",
  inv: { event: "une raclette party", time: "19 h 30", place: "21 rue des Atomes, Bruxelles", extra: "Après le repas, on prend le métro pour voir le feu d’artifice à l’Atomium. Noor lira sa lettre de Nouvel An le lendemain matin !", short: "Raclette, puis feu d’artifice à l’Atomium !" },
  need: "du chocolat et des boissons sans alcool", help: "préparer les gaufrettes",
  style: "En Belgique, on aime les repas simples et généreux entre amis : une raclette, une fondue, des fromages, et bien sûr du chocolat.", styleEn: "In Belgium, people like simple, generous meals with friends: raclette, fondue, cheese and, of course, chocolate.",
  word: "Le mot du jour : la <b>dringuelle</b>, c’est l’argent de poche que les enfants belges reçoivent au Nouvel An. En France, on dit <b>les étrennes</b>.",
  venues: [["🎆", "Le feu d’artifice de l’Atomium", "De la musique dès 21 heures, un spectacle laser, puis le feu d’artifice à minuit. On y va en métro.", "Gratuit", "lively"], ["🍫", "La Grand-Place illuminée", "Une des plus belles places du monde, avec ses façades dorées et ses lumières.", "Gratuit", "peaceful"], ["🎷", "Un bar à jazz", "Un petit bar, un bon groupe et une ambiance chaleureuse.", "€€", "lively"], ["🍽️", "Un dîner dans une brasserie Art nouveau", "De beaux miroirs, des moules, du homard et des serveurs en costume.", "€€€", "elegant"], ["🎲", "Une soirée raclette chez Thibault", "On fait fondre du fromage et on joue aux cartes jusqu’à minuit.", "Gratuit", "peaceful"]],
  bagWhy: "Il fait 3 °C et vous allez à l’Atomium en métro. Les gros sacs et les parapluies sont déconseillés, et les feux d’artifice personnels sont interdits. Qu’est-ce que vous prenez ?",
  bag: [["🧢", "un bonnet", 1], ["🧥", "un manteau chaud", 1], ["🥾", "de bonnes chaussures", 1], ["🔋", "une batterie de téléphone", 1], ["☂️", "un grand parapluie", 0], ["🧨", "des pétards", 0], ["🛴", "une trottinette électrique", 0], ["🧳", "une grosse valise", 0]],
  dishes: [["🦐", "des croquettes aux crevettes", "shrimp croquettes", "une spécialité belge : croustillante dehors, crémeuse dedans", "apero"], ["🧀", "de la raclette", "melted cheese", "du fromage fondu que l’on mange avec des pommes de terre", "plat"], ["🥬", "de la choucroute", "sauerkraut", "du chou avec des saucisses. À Liège, on cache une pièce de monnaie sous l’assiette !", "plat"], ["🍟", "des frites", "chips / fries", "En Belgique, on les cuit deux fois. C’est une fierté nationale !", "accomp"], ["🥗", "une salade de chicons", "chicory salad", "En Belgique, on dit « un chicon ». En France, on dit « une endive ».", "accomp"], ["🧇", "des gaufrettes", "thin New Year waffles", "de petites gaufres fines et sucrées, une spécialité du Nouvel An", "dessert"], ["🍫", "des pralines", "filled chocolates", "En Belgique, une praline est un chocolat fourré.", "dessert"], ["🍎", "du jus de pomme chaud", "hot apple juice", "une boisson chaude avec de la cannelle, parfaite en hiver", "boisson"]],
  guests: [["Lotte", "👱🏼‍♀️", "Vous parlez néerlandais aussi ?", ["Pas du tout, mais j’aimerais bien apprendre !", "Je parle néerlandais demain midi.", "Non, je suis beaucoup français."]], ["Benoît", "👨🏻‍🦲", "Il y a nonante-neuf invités ici, ou quoi ?", ["Presque ! Nonante-neuf, c’est quatre-vingt-dix-neuf, c’est ça ?", "Non, je préfère neuf.", "Oui, j’ai nonante-neuf ans."]]],
  sayMid: "Bonne année, bonne santé, et encore une gaufrette !",
  midnight: { A2: "Il est minuit à Bruxelles. Nous sommes devant l’Atomium. Il fait froid, mais il y a de la musique et beaucoup de monde. Le feu d’artifice est rouge, vert et or. Noor dit : « Regardez, les boules brillent ! » On s’embrasse sous le gui de Thibault : il a apporté une petite branche dans sa poche !", B1: "Dix minutes avant minuit, un spectacle de lasers illumine les neuf boules de l’Atomium. Puis la foule compte, et le ciel explose de couleurs. Thibault a tout prévu : il sort de sa poche une branche de gui et réclame des bises à tout le monde. Comme les transports sont gratuits cette nuit-là, on rentre tranquillement en métro. Demain matin, Noor lira sa lettre debout sur une chaise." },
  trad: [["🌿", "Les bises sous le gui", "Comme en France, on s’embrasse sous le gui à minuit."], ["🥬", "La pièce sous l’assiette", "À Liège, on mange de la choucroute avec une pièce de monnaie sous l’assiette, pour ne pas manquer d’argent."], ["🧇", "Les gaufrettes", "En famille, on prépare des dizaines de petites gaufres pour les visiteurs."], ["🎶", "La fête à l’Atomium", "Après le feu d’artifice, la musique continue jusqu’à une heure du matin."]],
  luck: [["mettre une pièce sous l’assiette", "ne pas manquer d’argent"], ["s’embrasser sous le gui", "avoir du bonheur"], ["lire une lettre de Nouvel An", "faire plaisir à ses parrains et ses grands-parents"], ["plonger dans la mer du Nord", "commencer l’année avec courage"]],
  day: [["💌", "Les lettres de Nouvel An", "Le 1er janvier, les enfants lisent à voix haute une lettre à leurs parents, à leur parrain et à leur marraine. Cette tradition est surtout très vivante en Flandre."], ["💶", "La dringuelle", "Après la lettre, les enfants reçoivent un peu d’argent : la dringuelle."], ["🧇", "Les gaufrettes en famille", "On rend visite aux grands-parents et on mange des gaufrettes avec du café."], ["🌊", "Le plongeon d’Ostende", "Le premier samedi de janvier, des milliers de personnes plongent dans la mer du Nord glacée !"]],
  dayEvent: "Noor nous a lu sa lettre", foods: [["des croquettes aux crevettes", "les croquettes aux crevettes"], ["de la raclette", "la raclette"], ["des gaufrettes", "les gaufrettes"]] },

 dk: { key: "dk", city: "Dakar", country: "Sénégal", code: "DSS", at: "à Dakar", tz: "Africa/Dakar", lang: "fr-FR", season: "summer", saison: "🌤️ saison sèche", temp: "24 °C",
  family: "La famille Ndiaye", host: { name: "Aminata", av: "👩🏿" }, partner: { name: "Ousmane", av: "👨🏿" }, kid: { name: "Fatou", av: "👧🏿" }, elder: { name: "Mame Khady", av: "👵🏿" },
  tag: "Poulet, beaux habits, mbalax et feux d’artifice sur la place de l’Indépendance.",
  hello: "Teranga et bienvenue !", helloEn: "“Teranga” means hospitality in Wolof, the most widely spoken language in Senegal.",
  welcome: "Au Sénégal, le français est la langue de l’école, et beaucoup de gens parlent wolof. Chez nous, un invité est un roi : c’est la teranga !", welcomeEn: "In Senegal, French is the language of school, and many people speak Wolof. Here, a guest is a king: that’s “teranga”!",
  inv: { event: "une grande soirée en famille", time: "21 h", place: "Villa 45, quartier de Ouakam, Dakar", extra: "Il y aura du poulet, du bissap et du mbalax ! Mettez vos plus beaux habits : on prendra beaucoup de photos avant d’aller voir les feux d’artifice.", short: "Grande soirée : poulet, bissap et mbalax !" },
  need: "des fruits et des jus", help: "installer les chaises",
  style: "À Dakar, la vedette du réveillon, c’est le poulet ! On mange souvent tous ensemble autour d’un grand plat.", styleEn: "In Dakar, the star of New Year’s Eve is chicken! People often eat together around one large dish.",
  word: "Le mot du jour : la <b>teranga</b>. C’est l’art d’accueillir les autres : on partage son repas, son temps et sa maison.",
  venues: [["🎆", "La place de l’Indépendance", "Le centre de la fête : des lumières, un sapin géant, des stands et des feux d’artifice. L’ambiance est folle !", "Gratuit", "lively"], ["🗽", "La place de la Nation", "On l’appelle aussi « l’Obélisque ». Les familles s’y promènent. C’est plus tranquille.", "Gratuit", "peaceful"], ["🎤", "Un concert de mbalax", "On danse au son des tambours jusqu’au matin. Mettez de bonnes chaussures !", "€€", "lively"], ["🍽️", "Un dîner sur la corniche", "Du poisson grillé et une belle vue sur l’océan Atlantique.", "€€€", "elegant"], ["🏠", "La terrasse des Ndiaye", "Les voisins montent avec leurs chaises et on regarde les feux d’artifice du toit.", "Gratuit", "peaceful"]],
  bagWhy: "Il fait 24 °C dans la journée, mais il y a du vent le soir. Tout le monde est très élégant. Qu’est-ce que vous prenez ?",
  bag: [["👗", "une belle tenue", 1], ["👟", "des chaussures pour danser", 1], ["🧥", "une veste légère", 1], ["🍍", "des fruits pour la famille", 1], ["🧤", "des gants de ski", 0], ["⛄", "une combinaison de neige", 0], ["🛌", "un vieux pyjama", 0], ["🔥", "un chauffage électrique", 0]],
  dishes: [["🥟", "des fatayas", "small fried pies", "de petits chaussons frits, au poisson ou à la viande, avec une sauce tomate", "apero"], ["🥜", "des arachides grillées", "roasted peanuts", "Au Sénégal, on dit « arachides ». En France, on dit « cacahuètes ».", "apero"], ["🍗", "du poulet rôti", "roast chicken", "la star du réveillon à Dakar, avec des oignons et des épices", "plat"], ["🍋", "du poulet yassa", "yassa chicken", "du poulet au citron et aux oignons : un grand classique sénégalais", "plat"], ["🍚", "du thiéboudiène", "fish and rice", "du riz, du poisson et des légumes : le plat national, inscrit à l’Unesco", "plat"], ["🍌", "des alocos", "fried plantain", "des bananes plantains frites, un peu sucrées", "accomp"], ["🍍", "une salade de fruits", "a fruit salad", "de la mangue, de l’ananas et de la papaye", "dessert"], ["🌺", "du bissap", "hibiscus drink", "une boisson rouge et sucrée, faite avec des fleurs d’hibiscus", "boisson"]],
  guests: [["Ibrahima", "👨🏿‍🦱", "Ça va ? La famille va bien ?", ["Ça va bien, merci ! Et la vôtre ?", "La famille va à l’école.", "Non, ma famille est au Canada."]], ["Coumba", "👩🏿‍🦱", "Vous dansez le mbalax ?", ["Pas encore ! Vous pouvez me montrer ?", "Oui, avec du riz, s’il vous plaît.", "Non, je suis plein."]]],
  sayMid: "Bonne année ! Que la nouvelle année vous apporte la paix et la santé !",
  midnight: { A2: "Il est minuit à Dakar. Nous sommes sur la terrasse avec les voisins. On voit les feux d’artifice au-dessus de la ville. Les voitures klaxonnent et les gens chantent. Tout le monde est très beau. Fatou danse avec sa grand-mère. Ousmane distribue du bissap. On se souhaite la paix, la santé et le bonheur.", B1: "Vers minuit, tout Dakar est dehors. Sur la place de l’Indépendance, on se presse pour admirer les lumières, et les feux d’artifice partent de plusieurs quartiers à la fois. De la terrasse des Ndiaye, on a la meilleure vue ! À minuit pile, les klaxons se mélangent à la musique. On se souhaite la paix et la santé, et le mbalax repart de plus belle." },
  trad: [["🍗", "Le poulet du réveillon", "Avant le 31, on fait la queue au marché : tout le monde veut son poulet !"], ["👗", "Les beaux habits", "On va chez le tailleur ou chez le coiffeur. Le 31, tout le monde est très élégant."], ["📺", "Le message du président", "Le soir du 31, le président adresse un message à la Nation. On l’écoute en famille."], ["🥁", "Le mbalax", "On danse sur les tambours, le sabar et le tama, jusqu’au petit matin."]],
  luck: [["partager son repas", "montrer sa teranga"], ["porter une belle tenue", "honorer la fête et ses invités"], ["souhaiter la paix et la santé", "bien accueillir la nouvelle année"], ["danser le mbalax", "faire la fête ensemble"]],
  day: [["🏘️", "Les visites", "On rend visite à la famille et aux voisins pour leur souhaiter la bonne année."], ["🍚", "Le grand plat à partager", "Le midi, on mange un thiéboudiène ou un yassa tous ensemble, autour du même plat."], ["🌊", "La plage", "L’après-midi, on se promène au bord de l’océan. Les jeunes jouent au football sur le sable."], ["🗿", "Le monument de la Renaissance africaine", "On monte les marches jusqu’à cette statue immense : elle mesure 52 mètres. La vue sur Dakar est superbe !"]],
  dayEvent: "nous avons rendu visite aux voisins", foods: [["des fatayas", "les fatayas"], ["du poulet yassa", "le poulet yassa"], ["des alocos", "les alocos"]] },

 mq: { key: "mq", city: "Fort-de-France", country: "Martinique", code: "FDF", at: "en Martinique", tz: "America/Martinique", lang: "fr-FR", season: "summer", saison: "🌴 chaud toute l’année", temp: "27 °C",
  family: "La famille Césaire-Lamour", host: { name: "Nadia", av: "👩🏾" }, partner: { name: "Steeve", av: "👨🏾" }, kid: { name: "Kylian", av: "👦🏾" }, elder: { name: "Man Tine", av: "👵🏾" },
  tag: "Boucans de la baie, zouk, boudin créole et bain démarré pour laisser l’année derrière soi.",
  hello: "Bon lanné !", helloEn: "“Bon lanné” is Happy New Year in Martinican Creole.",
  welcome: "Bienvenue en Martinique ! Ici, la fête commence le 30 décembre avec un immense feu d’artifice sur la baie. Et en janvier, on prend un bain spécial…", welcomeEn: "Welcome to Martinique! Here, the party starts on December 30th with a huge firework display over the bay. And in January, people take a special bath…",
  inv: { event: "un réveillon zouk sur la terrasse", time: "20 h", place: "5 allée des Balisiers, Fort-de-France", extra: "Venez dès le 30 : on ira voir les Boucans de la baie ensemble ! Le 31, on mange, on danse, et on mange encore.", short: "Réveillon zouk sur la terrasse !" },
  need: "des fruits et de la musique", help: "faire les accras",
  style: "En Martinique, la table du réveillon est créole : des accras, du boudin, du porc, des ignames… et ça sent bon les épices !", styleEn: "In Martinique, the New Year table is Creole: cod fritters, blood sausage, pork, yams… and it smells of spices!",
  word: "Le mot du jour : le <b>boucan</b>. En français familier, « faire du boucan », c’est faire beaucoup de bruit !",
  venues: [["🎆", "Les Boucans de la baie", "Le 30 décembre, un très grand feu d’artifice éclaire la baie de Fort-de-France. Avant, il y a de la musique et des stands créoles.", "Gratuit", "lively"], ["🎶", "Une soirée zouk", "On danse le zouk toute la nuit, sous les étoiles.", "€€", "lively"], ["⛵", "Un dîner sur un catamaran", "Un repas créole sur l’eau, avec les lumières de la ville au loin.", "€€€", "elegant"], ["🏖️", "La plage des Salines", "Une longue plage de sable blanc avec des cocotiers. Apportez une nappe et une lampe !", "Gratuit", "peaceful"], ["🏡", "La terrasse de Nadia", "La famille, les cousins, les voisins : vingt-cinq personnes et une seule règle, tout le monde danse !", "Gratuit", "lively"]],
  bagWhy: "Il fait 27 °C et vous allez danser dehors, puis vous baigner. Qu’est-ce que vous mettez dans votre sac ?",
  bag: [["🩱", "un maillot de bain", 1], ["🧴", "de la crème solaire", 1], ["👕", "des vêtements légers", 1], ["👡", "des sandales pour danser", 1], ["🧥", "une doudoune", 0], ["🧣", "une écharpe en laine", 0], ["🥾", "des bottes de neige", 0], ["🧤", "des moufles", 0]],
  dishes: [["🧆", "des accras de morue", "cod fritters", "de petits beignets de poisson, chauds et épicés", "apero"], ["🌭", "du boudin créole", "Creole blood sausage", "une petite saucisse noire et pimentée, star des fêtes antillaises", "apero"], ["🍖", "du ragoût de porc", "pork stew", "du porc cuit très lentement avec des épices", "plat"], ["🦞", "de la langouste grillée", "grilled lobster", "un grand crustacé, cuit au barbecue avec du citron vert", "plat"], ["🍠", "de l’igname", "yam", "un gros légume qui ressemble un peu à la pomme de terre", "accomp"], ["🫛", "des pois d’Angole", "pigeon peas", "de petits pois verts, typiques des fêtes de fin d’année", "accomp"], ["🥥", "du blanc-manger coco", "coconut pudding", "un dessert blanc et doux, au lait de coco", "dessert"], ["🍊", "du shrubb", "orange-peel rum liqueur", "une liqueur de rhum et d’écorces d’orange. L’alcool est à consommer avec modération.", "boisson"]],
  guests: [["Rosita", "👩🏾‍🦳", "Vous restez jusqu’à quand en Martinique ?", ["Jusqu’au 6 janvier. J’aimerais rester plus longtemps !", "Je reste depuis le 6 janvier prochain.", "Je suis restée jusqu’à la table."]], ["Teddy", "👨🏾‍🦲", "On danse ?", ["Avec plaisir ! Mais je ne connais pas les pas.", "Non, on ne danse personne.", "Oui, j’ai dansé demain."]]],
  sayMid: "Bon lanné ! Bonne année tout le monde ! Allez, on danse !",
  midnight: { A2: "Il est minuit en Martinique. Il fait doux et on entend de la musique partout. Nous sommes sur la terrasse. Tout le monde compte : cinq, quatre, trois, deux, un… « Bon lanné ! » Nadia embrasse sa mère. Steeve monte le son et on danse le zouk. Kylian mange encore des accras !", B1: "Sur la terrasse, il fait encore vingt-cinq degrés à minuit. Au moment où le compte à rebours se termine, toute la rue crie « Bon lanné ! » et les klaxons répondent. Man Tine prend chacun dans ses bras et murmure un vœu à l’oreille. Puis Steeve met un vieux zouk que tout le monde connaît par cœur. On dansera jusqu’à l’aube, parce qu’ici, une année qui commence en musique est forcément une bonne année." },
  trad: [["🛁", "Le bain démarré", "Au début de janvier, on se baigne dans la mer, dans une rivière ou à la maison, avec des plantes. On laisse les problèmes de l’année passée dans l’eau."], ["🎆", "Les Boucans de la baie", "Le 30 décembre, la baie de Fort-de-France s’illumine : c’est un très grand feu d’artifice, vu par des milliers de personnes."], ["🌭", "Le boudin créole", "Pas de fête sans boudin ! On en mange à Noël et au Nouvel An."], ["🎶", "Le zouk", "Cette musique est née aux Antilles. On la danse à deux, tout près l’un de l’autre."]],
  luck: [["prendre un bain démarré", "laisser les problèmes derrière soi"], ["se frotter avec des plantes", "se purifier"], ["commencer l’année en musique", "passer une année joyeuse"], ["manger tous ensemble", "garder la famille unie"]],
  day: [["🛁", "Le bain démarré", "Dans les premiers jours de janvier, on va à la mer ou à la rivière avec des feuilles et des fleurs. On se frotte, on se rince et on repart « à neuf »."], ["🍲", "Les restes en famille", "Le 1er janvier, on finit le ragoût et le boudin chez la grand-mère."], ["🏖️", "La plage", "On passe l’après-midi à l’ombre des cocotiers."], ["👑", "Les galettes de janvier", "En janvier, on partage aussi des galettes des rois, souvent à la frangipane ou à la goyave."]],
  dayEvent: "nous avons pris un bain démarré à la plage", foods: [["des accras de morue", "les accras"], ["du ragoût de porc", "le ragoût de porc"], ["du blanc-manger coco", "le blanc-manger coco"]] },

 qc: { key: "qc", city: "Québec", country: "Canada", code: "YQB", at: "à Québec", tz: "America/Toronto", lang: "fr-CA", season: "winter", saison: "❄️ hiver", temp: "−14 °C",
  family: "La famille Tremblay", host: { name: "Marc-André", av: "🧔🏻" }, partner: { name: "Geneviève", av: "👩🏻‍🦰" }, kid: { name: "Zoé", av: "👧🏻" }, elder: { name: "Grand-papa Réal", av: "👴🏼" },
  tag: "Une fête géante dans la neige, le Bye Bye à la télé, de la tourtière et la bénédiction du grand-père.",
  hello: "Allô et bienvenue au Québec !", helloEn: "Hello and welcome to Quebec!",
  welcome: "Chez nous, il fait moins quatorze, mais on fête dehors ! Mettez plusieurs couches de vêtements et une bonne tuque. Bonne et heureuse année !", welcomeEn: "It’s minus fourteen here, but we party outside! Wear several layers and a warm “tuque” (woolly hat).",
  inv: { event: "un party du jour de l’An", time: "18 h", place: "77 rue des Érables, Québec", extra: "On soupera à la maison, puis on ira danser dehors, près du Parlement. Apporte ta tuque et tes mitaines ! Au retour, on regardera le Bye Bye.", short: "Party du jour de l’An, dehors et dedans !" },
  need: "du ketchup aux fruits et des croustilles", help: "pelleter l’entrée",
  style: "Au Québec, le repas du soir s’appelle le souper. Au temps des Fêtes, on mange des plats qui tiennent chaud : de la tourtière, du ragoût, et un dessert très sucré !", styleEn: "In Quebec, the evening meal is called “le souper”. In the festive season, people eat warming dishes: meat pie, stew and a very sweet dessert!",
  word: "Le mot du jour : un <b>party</b>. Au Québec, on dit <b>un party</b> (masculin) pour une fête. Et <b>le jour de l’An</b>, c’est le 1er janvier.",
  venues: [["🎆", "La fête du jour de l’An", "Près du Parlement, on danse autour de la fontaine de Tourny. À minuit : compte à rebours et feu d’artifice !", "Gratuit", "lively"], ["🎻", "La veillée de danse, place George-V", "Un violon, un « calleur » et des danses traditionnelles : les rigodons.", "Gratuit", "lively"], ["🏰", "Un souper au grand hôtel", "Le Château Frontenac, une robe longue et une vue sur le fleuve.", "€€€", "elegant"], ["♨️", "Un bain nordique", "On se détend dans l’eau très chaude pendant que la neige tombe.", "€€", "peaceful"], ["📺", "Le Bye Bye chez les Tremblay", "On se met en pyjama et on rit devant l’émission de fin d’année.", "Gratuit", "peaceful"]],
  bagWhy: "Il fait moins quatorze et la fête est dehors ! Qu’est-ce que vous mettez pour ne pas avoir froid ?",
  bag: [["🧢", "une tuque", 1], ["🧤", "des mitaines", 1], ["🥾", "des bottes d’hiver", 1], ["🧦", "deux paires de bas de laine", 1], ["🩴", "des tongs", 0], ["👒", "un chapeau de paille", 0], ["🩳", "un short", 0], ["🩱", "un bikini", 0]],
  dishes: [["🥚", "des œufs dans le vinaigre", "pickled eggs", "un grand classique des partys de famille", "apero"], ["🥧", "de la tourtière", "meat pie", "une tarte salée à la viande et aux épices, typique du temps des Fêtes", "plat"], ["🍲", "du ragoût de boulettes", "meatball stew", "de petites boules de viande dans une sauce brune", "plat"], ["🍅", "du ketchup aux fruits", "fruit relish", "une sauce maison avec des tomates, des pommes et des poires", "accomp"], ["🥔", "des patates pilées", "mashed potatoes", "Au Québec, on dit « des patates pilées ». En France, on dit « de la purée ».", "accomp"], ["🍬", "du sucre à la crème", "creamy fudge", "de petits carrés très sucrés : impossible d’en manger un seul !", "dessert"], ["🍁", "de la tarte au sirop d’érable", "maple syrup pie", "Le sirop d’érable vient de la sève d’un arbre, l’érable.", "dessert"], ["☕", "un chocolat chaud", "a hot chocolate", "la boisson parfaite après une heure dans la neige", "boisson"]],
  guests: [["Ti-Guy", "👨🏻‍🦳", "Pas trop frette dehors ?", ["Un peu ! « Frette », ça veut dire très froid, c’est ça ?", "Non merci, je n’aime pas les frites.", "Je suis froid depuis hier."]], ["Maude", "👱🏻‍♀️", "Tu viens-tu danser un rigodon ?", ["Avec plaisir, mais il faut me montrer les pas !", "Je ne viens-tu pas.", "Non, je n’ai pas de rigodon chez moi."]]],
  sayMid: "Bonne et heureuse année ! Santé pour toute la famille !",
  midnight: { A2: "Il est minuit à Québec. Il neige et il fait très froid, mais nous sommes dehors avec des milliers de personnes. La foule compte et le feu d’artifice commence. Zoé crie : « Bonne année, grand-papa ! » Ensuite, on rentre vite à la maison. On boit un chocolat chaud et on regarde le Bye Bye en pyjama.", B1: "Autour de la fontaine de Tourny, la foule saute pour se réchauffer. Avec trois paires de bas et une tuque, on ne sent presque plus le froid ! Après le compte à rebours, le feu d’artifice colore la neige en rose et en bleu. De retour à la maison, on enlève ses bottes, on se sert un chocolat chaud et on rit devant le Bye Bye, qui se moque de tous les événements de l’année. Demain, Marc-André demandera la bénédiction à son père, comme on le faisait autrefois." },
  trad: [["📺", "Le Bye Bye", "Le 31 décembre, presque tout le Québec regarde cette émission drôle. Elle se moque des événements de l’année. Elle existe depuis 1968."], ["🎻", "Le rigodon", "On danse au son du violon et des cuillères. Quelqu’un annonce les pas : c’est le « calleur »."], ["🥧", "La tourtière", "On prépare plusieurs tourtières à l’avance et on les partage pendant tout le temps des Fêtes."], ["🎁", "La guignolée", "En décembre, des bénévoles collectent de la nourriture et de l’argent pour les familles qui en ont besoin."]],
  luck: [["demander la bénédiction paternelle", "commencer l’année avec l’amour de son père"], ["donner à la guignolée", "aider les familles qui en ont besoin"], ["regarder le Bye Bye", "rire de l’année qui se termine"], ["danser un rigodon", "se réchauffer et s’amuser ensemble"]],
  day: [["🙏", "La bénédiction paternelle", "Le matin du 1er janvier, l’aîné des enfants demande au père de bénir la famille. C’est une vieille tradition, encore vivante dans certaines familles."], ["🛷", "Les glissades", "On sort la luge et on glisse sur la neige. Attention aux joues rouges !"], ["🥧", "Le souper du jour de l’An", "La famille se retrouve autour de la tourtière et du ragoût."], ["⛸️", "Le patin", "On patine sur la glace, puis on se réchauffe avec un chocolat chaud."]],
  dayEvent: "Marc-André a demandé la bénédiction à son père", foods: [["de la tourtière", "la tourtière"], ["du ragoût de boulettes", "le ragoût de boulettes"], ["du sucre à la crème", "le sucre à la crème"]] }
};

/* ---------------------------------------------------------
   2. LE VOCABULAIRE : [icône, mot, anglais, définition, exemple, note]
   --------------------------------------------------------- */
const VOCAB = [
 { id: "nuit", name: "🌙 La nuit du 31", intro: "Les mots essentiels de la soirée du 31 décembre.", words: [
  ["🌙", "le réveillon", "New Year’s Eve party / dinner", "le grand repas de fête, tard le soir du 24 ou du 31 décembre", "Cette année, le réveillon est chez nous."],
  ["🥳", "réveillonner", "to celebrate New Year’s Eve", "dîner et faire la fête très tard dans la nuit", "Nous réveillonnons avec des amis."],
  ["📅", "la Saint-Sylvestre", "December 31st", "l’autre nom du 31 décembre", "Que faites-vous à la Saint-Sylvestre ?"],
  ["🎆", "un feu d’artifice", "fireworks", "des lumières de toutes les couleurs dans le ciel", "On regarde le feu d’artifice à minuit.", "pluriel : des feux"],
  ["⏳", "le compte à rebours", "the countdown", "compter de dix à un avant minuit", "Le compte à rebours commence : dix, neuf, huit…"],
  ["🕛", "minuit", "midnight", "l’heure où le jour change : 0 h 00", "À minuit, tout le monde s’embrasse."],
  ["👥", "la foule", "the crowd", "un très grand nombre de personnes au même endroit", "La foule chante devant la tour Eiffel."],
  ["🌃", "une nuit blanche", "a sleepless night", "une nuit sans dormir", "On a fait une nuit blanche !"],
  ["🧨", "un pétard", "a firecracker", "un petit objet qui explose et qui fait du bruit", "Les pétards éclatent dans la rue."],
  ["🎉", "faire la fête", "to party", "s’amuser avec des gens, danser, manger", "On va faire la fête jusqu’à trois heures."] ] },
 { id: "inviter", name: "💌 Inviter et répondre", intro: "Pour organiser une soirée ou répondre à une invitation.", words: [
  ["💌", "une invitation", "an invitation", "un message pour demander à quelqu’un de venir", "J’ai reçu une invitation pour le 31."],
  ["🙋", "inviter", "to invite", "demander à quelqu’un de venir", "J’invite mes voisins au réveillon."],
  ["🏠", "recevoir des invités", "to host, to have guests", "avoir des gens chez soi", "Cette année, nous recevons vingt invités."],
  ["😀", "accepter", "to accept", "dire oui", "J’accepte ton invitation avec plaisir !"],
  ["😔", "refuser", "to decline", "dire non", "Je dois refuser : je travaille ce soir-là."],
  ["👜", "apporter", "to bring (something)", "venir avec un objet, un plat, une boisson", "Qu’est-ce que je peux apporter ?", "≠ amener"],
  ["👫", "amener", "to bring (someone)", "venir avec une personne", "Tu peux amener ta sœur !", "≠ apporter"],
  ["🏡", "un hôte / une hôtesse", "a host", "la personne qui reçoit des invités", "Notre hôte nous a accueillis avec un grand sourire."],
  ["📞", "prévenir", "to let someone know", "donner une information à l’avance", "Préviens-moi si tu es en retard."],
  ["🎁", "les mains vides", "empty-handed", "sans rien apporter", "On n’arrive jamais les mains vides !"] ] },
 { id: "prepa", name: "📝 Les préparatifs", intro: "Tout ce qu’on fait avant l’arrivée des invités.", words: [
  ["🛒", "faire les courses", "to do the food shopping", "acheter à manger et à boire", "Je fais les courses le 30, c’est plus calme."],
  ["🍽️", "mettre la table", "to lay the table", "placer les assiettes et les verres", "Loïc met la table pour douze personnes."],
  ["🧹", "faire le ménage", "to clean the house", "nettoyer la maison", "On fait le ménage avant la fête."],
  ["🎈", "gonfler des ballons", "to blow up balloons", "mettre de l’air dans des ballons", "Qui veut gonfler les ballons ?"],
  ["✨", "accrocher une guirlande", "to hang up a garland", "fixer une longue décoration au mur ou au plafond", "On accroche une guirlande au plafond."],
  ["📋", "une liste de choses à faire", "a to-do list", "une liste pour ne rien oublier", "J’ai une longue liste de choses à faire."],
  ["🍳", "cuisiner", "to cook", "préparer à manger", "Karim cuisine depuis ce matin."],
  ["⏰", "à la dernière minute", "at the last minute", "juste avant, très tard", "Je fais toujours tout à la dernière minute !"],
  ["🤝", "donner un coup de main", "to lend a hand", "aider quelqu’un", "Tu peux me donner un coup de main ?", "familier"],
  ["✅", "être prêt / prête", "to be ready", "avoir tout fini", "Ça y est, tout est prêt !"] ] },
 { id: "deco", name: "🎊 Les décorations", intro: "Des paillettes, des ballons et des cotillons.", words: [
  ["🎊", "des confettis", "confetti", "de petits morceaux de papier de toutes les couleurs", "Il y a des confettis partout !"],
  ["🎀", "un serpentin", "a party streamer", "un long ruban de papier que l’on lance", "Inès lance des serpentins."],
  ["🎩", "les cotillons", "party hats, streamers and favours", "les petits accessoires de fête : chapeaux, confettis, sifflets…", "N’oublie pas les cotillons !"],
  ["🌿", "le gui", "mistletoe", "une plante verte aux petites boules blanches", "On s’embrasse sous le gui."],
  ["🎈", "un ballon", "a balloon", "une boule remplie d’air", "Il y a des ballons dorés au plafond."],
  ["🪩", "une boule à facettes", "a disco ball", "une boule brillante qui tourne", "La boule à facettes tourne au-dessus de la piste."],
  ["🕯️", "une bougie", "a candle", "On l’allume pour avoir une lumière douce.", "Les bougies sont sur la table."],
  ["✨", "des paillettes", "glitter, sequins", "de tout petits morceaux brillants", "Elle a des paillettes sur les joues."],
  ["🎺", "une langue de belle-mère", "a party blower", "un sifflet en papier qui se déroule quand on souffle", "Papi souffle dans une langue de belle-mère.", "mot à mot : “mother-in-law’s tongue”"],
  ["🪔", "une guirlande lumineuse", "fairy lights", "un fil avec beaucoup de petites lampes", "La guirlande lumineuse est autour de la fenêtre."] ] },
 { id: "tenue", name: "👗 Les vêtements", intro: "Se faire beau, ou avoir bien chaud !", words: [
  ["👗", "une robe à paillettes", "a sequin dress", "une robe qui brille", "Elle porte une robe à paillettes."],
  ["🤵", "un costume", "a suit", "une veste et un pantalon assortis", "Karim a mis son beau costume.", "≠ costume (EN)"],
  ["🎀", "un nœud papillon", "a bow tie", "on le met autour du cou, avec une chemise", "Le nœud papillon de Loïc est de travers !"],
  ["👠", "des talons hauts", "high heels", "des chaussures hautes", "Impossible de danser avec ces talons hauts !"],
  ["💇", "se faire beau / belle", "to dress up", "mettre de beaux vêtements, se coiffer…", "Tout le monde se fait beau pour le 31."],
  ["🧥", "un manteau", "a coat", "un vêtement chaud pour l’extérieur", "Donnez-moi votre manteau."],
  ["🧣", "une écharpe", "a scarf", "on la met autour du cou en hiver", "J’ai oublié mon écharpe."],
  ["🧢", "un bonnet", "a woolly hat", "un chapeau en laine", "Mets ton bonnet, il gèle !", "🍁 une tuque"],
  ["👕", "porter", "to wear", "avoir un vêtement sur soi", "Qu’est-ce que vous portez ce soir ?"],
  ["🌡️", "s’habiller chaudement", "to wrap up warm", "mettre des vêtements chauds", "Il faut s’habiller chaudement à Québec."] ] },
 { id: "table", name: "🍽️ À table", intro: "Le grand repas du réveillon, du début à la fin.", words: [
  ["🥟", "l’apéritif", "pre-dinner drinks and nibbles", "les petites choses à manger et à boire avant le repas", "On prend l’apéritif au salon.", "familier : l’apéro"],
  ["🦪", "des huîtres", "oysters", "des fruits de mer que l’on mange crus", "Tu aimes les huîtres ?", "on prononce : lé-zuitr"],
  ["🍽️", "un buffet", "a buffet", "une grande table où chacun se sert", "Il y a un grand buffet dans le salon."],
  ["👩‍🍳", "fait maison", "homemade", "préparé à la maison, pas acheté", "Le gâteau est fait maison."],
  ["🥄", "se servir", "to help oneself", "prendre soi-même à manger", "Servez-vous, je vous en prie !"],
  ["🍰", "reprendre de", "to have some more", "prendre une deuxième fois", "Je reprends du dessert !"],
  ["🌶️", "épicé / épicée", "spicy", "avec des épices ou du piment", "Ce plat est très épicé."],
  ["🤤", "se régaler", "to really enjoy the food", "aimer beaucoup ce qu’on mange", "On s’est régalés !"],
  ["🙅", "avoir trop mangé", "to have eaten too much", "ne plus avoir faim du tout", "Non merci, j’ai trop mangé !"],
  ["🥡", "les restes", "leftovers", "ce qui reste après le repas", "On mange les restes le 1er janvier."] ] },
 { id: "ambiance", name: "💃 L’ambiance et la musique", intro: "Danser, chanter, rencontrer des gens.", words: [
  ["💃", "danser", "to dance", "bouger sur la musique", "On danse jusqu’au matin."],
  ["🕺", "la piste de danse", "the dance floor", "l’endroit où l’on danse", "Tout le monde est sur la piste de danse !"],
  ["🔊", "monter le son", "to turn up the volume", "mettre la musique plus fort", "J’adore cette chanson, monte le son !"],
  ["🎶", "l’ambiance", "the atmosphere", "l’énergie d’un lieu ou d’une soirée", "Il y a une super ambiance."],
  ["💬", "faire connaissance", "to get to know someone", "parler avec quelqu’un pour la première fois", "J’ai fait connaissance avec les voisins."],
  ["😂", "s’amuser", "to have fun", "passer un moment joyeux", "Vous vous amusez bien ?"],
  ["😴", "s’ennuyer", "to be bored", "trouver le temps long", "On ne s’ennuie jamais chez eux."],
  ["🎤", "chanter faux", "to sing out of tune", "chanter mal, sans les bonnes notes", "Je chante faux, mais j’adore ça."],
  ["🥁", "un tambour", "a drum", "un instrument sur lequel on tape", "On entend les tambours du mbalax."],
  ["🌅", "jusqu’au petit matin", "until the early hours", "jusqu’à très tôt le matin", "Ils ont dansé jusqu’au petit matin."] ] },
 { id: "minuit", name: "🥂 À minuit", intro: "Le moment le plus important de la soirée !", words: [
  ["🥂", "trinquer", "to clink glasses", "toucher le verre des autres avec son verre", "On trinque à la nouvelle année !"],
  ["🍾", "porter un toast", "to make a toast", "dire quelques mots avant de boire ensemble", "Papi veut porter un toast."],
  ["😘", "faire la bise", "to kiss on the cheek", "s’embrasser sur les joues", "En France, on fait la bise à minuit."],
  ["🤗", "serrer dans ses bras", "to hug", "tenir quelqu’un contre soi avec affection", "Il a serré sa fille dans ses bras."],
  ["🎇", "éclater", "to burst, to explode", "exploser avec du bruit", "Le feu d’artifice éclate dans le ciel."],
  ["📣", "crier", "to shout", "parler très, très fort", "Tout le monde crie « Bonne année ! »"],
  ["🔢", "compter", "to count", "dire les nombres : un, deux, trois…", "On compte tous ensemble."],
  ["🥹", "être ému / émue", "to be moved", "sentir une émotion forte", "Je suis toujours ému à minuit."],
  ["🍹", "Santé !", "Cheers!", "le mot que l’on dit quand on trinque", "Santé ! À la vôtre !"],
  ["🙏", "faire un vœu", "to make a wish", "demander quelque chose dans son cœur", "Ferme les yeux et fais un vœu."] ] },
 { id: "voeux", name: "💝 Les vœux", intro: "Ce qu’on souhaite aux autres en janvier.", words: [
  ["💝", "les vœux", "wishes, greetings", "les bonnes choses que l’on souhaite aux autres", "Je vous présente mes meilleurs vœux."],
  ["🗣️", "souhaiter", "to wish", "dire à quelqu’un qu’on veut du bien pour lui", "Je te souhaite une bonne année."],
  ["💪", "la santé", "health", "le fait de ne pas être malade", "Et surtout, la santé !"],
  ["😊", "le bonheur", "happiness", "être heureux", "Je vous souhaite beaucoup de bonheur."],
  ["🏆", "la réussite", "success", "obtenir ce qu’on veut", "Je te souhaite la réussite dans ton travail."],
  ["🕊️", "la paix", "peace", "l’absence de guerre et de disputes", "Que la nouvelle année apporte la paix."],
  ["✉️", "une carte de vœux", "a New Year card", "une carte pour souhaiter la bonne année", "J’envoie mes cartes de vœux en janvier."],
  ["🎁", "les étrennes", "a New Year’s gift of money", "de l’argent ou un cadeau que l’on donne au Nouvel An", "Mamie a donné des étrennes aux enfants."],
  ["🌟", "Que tous vos rêves se réalisent !", "May all your dreams come true!", "un vœu très courant", "Que tous vos rêves se réalisent !"],
  ["🫶", "Pareillement !", "Same to you!", "la réponse à un vœu", "– Bonne année ! – Pareillement !"] ] },
 { id: "chance", name: "🍀 La chance et les superstitions", intro: "Ce qui porte bonheur… ou malheur.", words: [
  ["🍀", "porter bonheur", "to bring good luck", "donner de la chance", "Le gui porte bonheur."],
  ["🐈‍⬛", "porter malheur", "to bring bad luck", "donner de la malchance", "Un miroir cassé porte malheur."],
  ["🌠", "la chance", "luck", "un hasard heureux", "Bonne chance pour cette année !"],
  ["🔮", "prédire l’avenir", "to predict the future", "dire ce qui va se passer", "Personne ne peut prédire l’avenir."],
  ["🫣", "superstitieux / superstitieuse", "superstitious", "qui croit à la chance et à la malchance", "Je ne suis pas superstitieuse, mais…"],
  ["👻", "chasser les mauvais esprits", "to drive away evil spirits", "faire partir les fantômes et la malchance", "Le bruit chasse les mauvais esprits."],
  ["🤞", "croiser les doigts", "to keep one’s fingers crossed", "espérer très fort", "Je croise les doigts pour toi !"],
  ["🪙", "une pièce de monnaie", "a coin", "de l’argent rond, en métal", "Il y a une pièce sous l’assiette."],
  ["🫘", "la fève", "the charm hidden in the cake", "le petit objet caché dans la galette des rois", "J’ai la fève ! Je suis la reine !"],
  ["🪵", "toucher du bois", "to touch wood", "un geste pour garder la chance", "Je ne suis jamais malade, je touche du bois !"] ] },
 { id: "resol", name: "🎯 Les bonnes résolutions", intro: "Ce qu’on veut changer l’année prochaine.", words: [
  ["🎯", "une bonne résolution", "a New Year’s resolution", "une promesse que l’on se fait en janvier", "Ma bonne résolution : marcher tous les jours."],
  ["🤞", "tenir une promesse", "to keep a promise", "faire ce qu’on a promis", "C’est difficile de tenir ses promesses."],
  ["🚭", "arrêter de", "to stop (doing)", "ne plus faire quelque chose", "J’arrête de fumer !"],
  ["🌱", "commencer à", "to start (doing)", "faire pour la première fois", "Je commence à apprendre le piano."],
  ["🏃", "se mettre au sport", "to take up sport", "commencer à faire du sport", "En janvier, tout le monde se met au sport."],
  ["💶", "faire des économies", "to save money", "garder son argent, dépenser moins", "Je fais des économies pour voyager."],
  ["📵", "décrocher de son téléphone", "to get off one’s phone", "utiliser moins son téléphone", "Le soir, je décroche de mon téléphone."],
  ["🧘", "prendre soin de soi", "to take care of oneself", "faire attention à sa santé et à son repos", "Cette année, je prends soin de moi."],
  ["🏳️", "abandonner", "to give up", "arrêter parce que c’est trop difficile", "N’abandonnez pas en février !"],
  ["🌄", "prendre un nouveau départ", "to make a fresh start", "recommencer autrement", "Janvier, c’est le moment de prendre un nouveau départ."] ] },
 { id: "monde", name: "🌍 Les fêtes d’ici et d’ailleurs", intro: "Les traditions du monde francophone et du reste du monde. Cliquez sur les mots soulignés pour en savoir plus !", words: [
  ["🛁", "le bain démarré", "the “fresh start” bath (Martinique)", "un bain de début janvier, en Martinique, pour laisser l’année passée derrière soi", "On prend un bain démarré à la plage."],
  ["🥣", "la soupe joumou", "pumpkin soup (Haiti)", "la soupe de l’indépendance, le 1er janvier en Haïti", "La soupe joumou est faite avec du giraumon."],
  ["📺", "le Bye Bye", "Quebec’s end-of-year comedy show", "l’émission drôle du 31 décembre au Québec", "On regarde le Bye Bye en famille."],
  ["🤲", "la teranga", "hospitality (Senegal)", "l’art d’accueillir les autres au Sénégal", "Merci pour votre teranga !"],
  ["👑", "la galette des rois", "the kings’ cake", "un gâteau de janvier avec une fève cachée", "On mange la galette des rois en janvier."],
  ["💌", "une lettre de Nouvel An", "a New Year’s letter (Belgium)", "une lettre que l’enfant lit à sa famille le 1er janvier", "Noor lit sa lettre de Nouvel An."],
  ["🎶", "le séga", "a dance and music from Réunion and Mauritius", "une musique joyeuse de l’océan Indien", "On danse le séga dans la cour."],
  ["🎺", "le carnaval du 2 janvier", "Cape Town’s January 2nd carnival", "la grande parade du Cap, en Afrique du Sud", "Au Cap, le carnaval du 2 janvier est très coloré."],
  ["🔔", "les 108 coups de cloche", "the 108 bell strokes (Japan)", "la tradition des temples japonais à minuit", "On écoute les 108 coups de cloche."],
  ["🍇", "les douze grains de raisin", "the twelve grapes (Spain)", "la tradition espagnole : un grain à chaque coup de minuit", "Il faut manger les douze grains de raisin très vite !"] ] }
];
const FR_QC = [["Bonne année !", "Bonne et heureuse année !"], ["une fête, une soirée", "un party"], ["le 1er janvier", "le jour de l’An"], ["le dîner", "le souper"], ["un bonnet", "une tuque"], ["des moufles", "des mitaines"], ["des chaussettes", "des bas"], ["de la purée", "des patates pilées"], ["des chips", "des croustilles"], ["un e-mail", "un courriel"], ["le week-end", "la fin de semaine"], ["Il fait très froid.", "Il fait frette ! (familier)"], ["soixante-dix, quatre-vingt-dix (en Belgique : septante, nonante)", "soixante-dix, quatre-vingt-dix"], ["les étrennes (en Belgique : la dringuelle)", "les étrennes"]];

/* ---------------------------------------------------------
   3. LA GRAMMAIRE : règle + 4 niveaux
   mcq : [phrase, [bonne réponse, erreur, erreur], indice]
   gap : [phrase, réponse|autre réponse, indice]
   order : [ordre 1, ordre 2 possible]   fix : [erreur, correction|autre, indice]
   --------------------------------------------------------- */
const GRAMMAR = [
 { id: "g1", icon: "🚀", title: "Ce soir, on va… : le futur proche",
   rule: `<p>Pour un <b>projet</b> ou une action <b>très bientôt</b> : <b>aller (au présent) + verbe à l’infinitif</b>.</p>
   <table class="rule-table"><tr><th></th><th>aller</th><th>+ infinitif</th></tr>
   <tr><td>je</td><td><b>vais</b></td><td rowspan="6">danser · manger · faire la fête · dormir · <b>me</b> reposer, <b>te</b> reposer, <b>se</b> reposer…</td></tr>
   <tr><td>tu</td><td><b>vas</b></td></tr><tr><td>il / elle / on</td><td><b>va</b></td></tr><tr><td>nous</td><td><b>allons</b></td></tr><tr><td>vous</td><td><b>allez</b></td></tr><tr><td>ils / elles</td><td><b>vont</b></td></tr></table>
   <p>⚠️ Négation : <b>ne</b> + aller + <b>pas</b> + infinitif → <i>Je <b>ne vais pas</b> dormir.</i></p>
   <p>⚠️ Avec <b>se coucher, s’amuser…</b> le pronom est <b>avant l’infinitif</b> → <i>Nous allons <b>nous</b> amuser.</i></p>`,
   en: "Going to + verb = aller (present) + infinitive. The negative goes around aller: je ne vais pas dormir. With reflexive verbs, the pronoun goes just before the infinitive and matches the person: nous allons nous amuser.",
   examples: ["Ce soir, nous allons fêter le Nouvel An.", "Le feu d’artifice va commencer !", "Je ne vais pas dormir avant deux heures.", "On va s’amuser !"],
   mcq: [["Ce soir, nous ___ danser.", ["allons", "allez", "vont"], "nous → allons"], ["Le compte à rebours ___ commencer.", ["va", "vas", "vont"], "le compte à rebours = il"], ["Mes amis ___ arriver vers 20 heures.", ["vont", "va", "sont"], "mes amis = ils"], ["Tu vas ___ une robe rouge ?", ["mettre", "mets", "mis"], "aller + infinitif"], ["Je ___ boire d’alcool ce soir.", ["ne vais pas", "vais ne pas", "ne pas vais"], "ne + aller + pas"], ["Vous allez ___ à quelle heure ?", ["vous coucher", "se coucher", "coucher vous"], "vous → vous coucher"]],
   gap: [["On ___ (aller) regarder le feu d’artifice.", "va", "on = comme il / elle"], ["Je ___ (aller) appeler ma grand-mère à minuit.", "vais", "je → vais"], ["Demain, nous allons ___ (faire) la grasse matinée.", "faire", "Le deuxième verbe reste à l’infinitif."], ["Les enfants ___ (aller) lancer des confettis.", "vont", "les enfants = ils"], ["Tu ___ (ne pas aller) travailler le 1er janvier !", "ne vas pas", "ne + vas + pas : trois mots"], ["Nous allons ___ (se reposer) demain.", "nous reposer", "nous → nous + infinitif"]],
   order: [["Nous|allons|danser|toute la nuit."], ["Le feu d’artifice|va|commencer|à minuit."], ["Je|ne vais pas|dormir|ce soir."], ["Est-ce que|tu|vas|mettre|un costume ?"]],
   fix: [["Nous allons dansons ce soir.", "Nous allons danser ce soir.", "Après aller, le verbe est à l’infinitif."], ["Je vais ne pas dormir.", "Je ne vais pas dormir.", "ne + aller + pas"], ["Ils va arriver à huit heures.", "Ils vont arriver à huit heures.", "ils → vont"], ["Nous allons se coucher tard.", "Nous allons nous coucher tard.", "nous → nous + infinitif"]] },

 { id: "g2", icon: "🕰️", title: "À minuit, le 31, en janvier : le temps",
   rule: `<table class="rule-table"><tr><th>On dit…</th><th>pour…</th><th>Exemples</th></tr>
   <tr><td><b>à</b></td><td>l’heure</td><td><b>à</b> minuit, <b>à</b> 20 h 30</td></tr>
   <tr><td><b>le</b></td><td>la date, un moment de la journée</td><td><b>le</b> 31 décembre, <b>le</b> matin <i>(⚠️ jamais « sur le 31 »)</i></td></tr>
   <tr><td><b>en</b></td><td>le mois, l’année, la saison</td><td><b>en</b> janvier, <b>en</b> ${YEAR}, <b>en</b> hiver <i>(mais <b>au</b> printemps)</i></td></tr>
   <tr><td><b>dans</b></td><td>le futur, à partir de maintenant</td><td>Minuit, c’est <b>dans</b> dix minutes !</td></tr>
   <tr><td><b>il y a</b></td><td>le passé (ago)</td><td>Je suis arrivé <b>il y a</b> deux jours.</td></tr>
   <tr><td><b>depuis</b></td><td>ça a commencé et ça continue</td><td>Il danse <b>depuis</b> deux heures. <i>(au présent !)</i></td></tr>
   <tr><td><b>pendant</b></td><td>une durée</td><td>On a dansé <b>pendant</b> trois heures.</td></tr>
   <tr><td><b>jusqu’à</b></td><td>la fin</td><td>La fête dure <b>jusqu’à</b> l’aube.</td></tr></table>`,
   en: "No “on” before dates in French: le 31 décembre. Dans dix minutes = in ten minutes (from now). Il y a deux jours = two days ago. Depuis + present tense = for / since (it is still true): il danse depuis deux heures = he has been dancing for two hours.",
   examples: ["La fête commence à 20 heures.", "Le 1er janvier est un jour férié.", "Il est minuit dans cinq minutes !", "Nous habitons ici depuis dix ans."],
   mcq: [["La soirée commence ___ 21 heures.", ["à", "en", "le"], "l’heure → à"], ["On fête le Nouvel An ___ 31 décembre.", ["le", "sur le", "au"], "la date → le"], ["Il fait très froid à Québec ___ janvier.", ["en", "à", "dans"], "le mois → en"], ["Vite ! Il est minuit ___ une minute !", ["dans", "depuis", "il y a"], "le futur, à partir de maintenant"], ["Aminata danse ___ trois heures : elle n’est pas fatiguée !", ["depuis", "il y a", "dans"], "Elle danse encore maintenant."], ["Marc-André a rencontré Geneviève ___ quinze ans.", ["il y a", "depuis", "dans"], "un moment dans le passé"]],
   gap: [["Rendez-vous ___ 23 h 30 devant l’Atomium.", "à", "l’heure"], ["Nous sommes partis ___ 2 janvier.", "le", "la date"], ["Nous avons regardé le ciel ___ dix minutes.", "pendant", "une durée"], ["Mémé Lucie habite à La Réunion ___ 1950.", "depuis", "Elle y habite encore."], ["À La Réunion, on fête le Nouvel An ___ été !", "en", "la saison"], ["En France, on peut souhaiter la bonne année ___ 31 janvier.", "jusqu’au|jusqu'au", "jusqu’à + le = …"]],
   order: [["La fête|commence|à 20 heures."], ["Il est|minuit|dans|dix minutes !"], ["Nous|dansons|depuis|deux heures."], ["Le 1er janvier,|on|dort|jusqu’à midi."]],
   fix: [["La fête est sur le 31 décembre.", "La fête est le 31 décembre.", "Pas de « sur » avec une date."], ["Je vais partir en dix minutes.", "Je vais partir dans dix minutes.", "in ten minutes (from now) = dans"], ["J’ai habité à Dakar depuis trois ans, et j’y suis encore.", "J’habite à Dakar depuis trois ans, et j’y suis encore.", "C’est encore vrai → le présent"], ["Je suis arrivé deux jours avant maintenant.", "Je suis arrivé il y a deux jours.|Je suis arrivée il y a deux jours.", "ago = il y a"]] },

 { id: "g3", icon: "📸", title: "Cette année, j’ai… : le passé composé",
   rule: `<p>Pour faire le <b>bilan</b> de l’année : <b>avoir</b> ou <b>être</b> (au présent) + <b>participe passé</b>.</p>
   <table class="rule-table"><tr><th>avec AVOIR (presque tous les verbes)</th><th>avec ÊTRE (aller, venir, partir, arriver, rester, naître… et se + verbe)</th></tr>
   <tr><td>j’<b>ai</b> dansé · tu <b>as</b> choisi · on <b>a</b> bu</td><td>je <b>suis</b> allé(<b>e</b>) · elle <b>est</b> parti<b>e</b> · ils <b>sont</b> venu<b>s</b></td></tr></table>
   <p>⚠️ Participes irréguliers : faire → <b>fait</b> · voir → <b>vu</b> · boire → <b>bu</b> · prendre → <b>pris</b> · mettre → <b>mis</b> · avoir → <b>eu</b> · être → <b>été</b> · lire → <b>lu</b></p>
   <p>⚠️ <b>déjà</b>, <b>beaucoup</b>, <b>bien</b> et <b>pas</b> vont entre les deux verbes : <i>Je n’ai <b>pas</b> dormi. J’ai <b>déjà</b> mangé.</i></p>`,
   en: "Use avoir (most verbs) or être (coming, going, staying… and all reflexive verbs) + past participle. With être, the participle agrees with the subject: elle est partie, ils sont venus. Short adverbs and pas go between the two parts.",
   examples: ["Cette année, j’ai changé de travail.", "Nous sommes allés au Sénégal en mars.", "Elle n’a pas encore fait sa valise.", "Ils se sont embrassés à minuit."],
   mcq: [["Cette année, nous ___ déménagé.", ["avons", "sommes", "allons"], "déménager → avoir"], ["Hélène ___ restée à la maison.", ["est", "a", "va"], "rester → être"], ["J’ai ___ le feu d’artifice de la terrasse.", ["vu", "voir", "vis"], "voir → vu"], ["Les cousins sont ___ de Dakar.", ["venus", "venu", "venir"], "ils → + s"], ["On ___ beaucoup amusés !", ["s’est", "s’a", "est"], "s’amuser → être"], ["Je ___ pris de photos.", ["n’ai pas", "ai ne pas", "ne pas ai"], "ne + avoir + pas"]],
   gap: [["Nous avons ___ (danser) jusqu’à trois heures.", "dansé", "-er → -é"], ["Vous avez ___ (boire) du bissap ?", "bu", "boire est irrégulier : deux lettres"], ["Aminata est ___ (partir) à minuit dix.", "partie", "Aminata = elle → + e"], ["Loïc a ___ (mettre) sa plus belle chemise.", "mis", "mettre est irrégulier"], ["Ils sont ___ (aller) sur les Champs-Élysées.", "allés", "ils → + s"], ["J’ai ___ (faire) une liste de résolutions.", "fait", "faire est irrégulier"]],
   order: [["Cette année,|j’ai|appris|à nager."], ["Nous|sommes|restés|à la maison."], ["Je|n’ai pas|encore|dormi."], ["Elle|a|beaucoup|dansé|hier soir."]],
   fix: [["J’ai allé à la fête.", "Je suis allé à la fête.|Je suis allée à la fête.", "aller → être"], ["Elle est resté à Paris.", "Elle est restée à Paris.", "elle → + e"], ["Nous avons prendre des photos.", "Nous avons pris des photos.", "prendre → pris"], ["Je n’ai mangé pas d’huîtres.", "Je n’ai pas mangé d’huîtres.", "pas va avant le participe"]] },

 { id: "g4", icon: "📢", title: "Il faut, tu dois, prends ! : les conseils",
   rule: `<table class="rule-table"><tr><th>Forme</th><th>Exemple</th><th>Anglais</th></tr>
   <tr><td><b>il faut</b> + infinitif</td><td>Il faut réserver.</td><td>You have to… / We need to…</td></tr>
   <tr><td><b>devoir</b> : je dois, tu dois, il doit, nous devons, vous devez, ils doivent</td><td>Tu dois partir tôt.</td><td>must, have to</td></tr>
   <tr><td><b>tu devrais / vous devriez</b> + infinitif</td><td>Vous devriez mettre un bonnet.</td><td>you should (conseil poli)</td></tr>
   <tr><td><b>impératif</b> (sans sujet !)</td><td><b>Mets</b> un manteau ! <b>Apportez</b> un dessert ! <b>Dansons</b> !</td><td>Put on… ! Bring… ! Let’s dance!</td></tr></table>
   <p>⚠️ À l’impératif avec <b>tu</b>, les verbes en <b>-er</b> perdent le <b>s</b> : <i>tu dans<b>es</b> → Dans<b>e</b> !</i></p>
   <p>⚠️ <b>Il ne faut pas</b> crier = c’est interdit. <b>Tu n’es pas obligé de</b> venir = tu peux choisir.</p>`,
   en: "Il faut + infinitive = you have to / we need to (it never changes). Tu devrais = you should. The imperative has no subject: Mets ton manteau ! Careful: il ne faut pas = you must NOT. For “you don’t have to”, say tu n’es pas obligé(e) de.",
   examples: ["Il faut réserver avant le 20 décembre.", "Tu devrais prendre une écharpe.", "Apportez vos maillots de bain !", "N’oublie pas les cotillons !"],
   mcq: [["Il ___ acheter du pain.", ["faut", "fait", "dois"], "il faut + infinitif"], ["Vous ___ arriver avant minuit.", ["devez", "devons", "doivent"], "vous → devez"], ["Il fait moins quatorze : tu ___ mettre une tuque.", ["devrais", "devrait", "devriez"], "tu → -ais"], ["Loïc, ___ la table, s’il te plaît !", ["mets", "mettre", "mettons-tu"], "l’impératif, sans sujet"], ["___ les vêtements légers, on va à la plage !", ["Apportez", "Apporter", "Vous apportent"], "vous, sans sujet"], ["Chut ! Il ne ___ pas réveiller Mémé.", ["faut", "faux", "fait"], "il ne faut pas = c’est interdit"]],
   gap: [["Il ___ prendre le métro : tout est fermé aux voitures.", "faut", "Ça commence par f, et ça ne change jamais."], ["Nous ___ (devoir) partir à 21 heures.", "devons", "nous → -ons"], ["Vous ___ (devoir, conseil poli) réserver une table.", "devriez", "le conditionnel : vous → -iez"], ["Inès, ___ (danser) avec nous !", "danse", "tu + verbe en -er : pas de s"], ["___ (attendre, vous) le compte à rebours !", "Attendez", "vous → -ez"], ["N’___ (oublier, tu) pas ton manteau !", "oublie", "tu + verbe en -er : pas de s"]],
   order: [["Il faut|réserver|une table."], ["Vous devriez|prendre|le métro."], ["N’oublie pas|d’apporter|le dessert !"], ["Tu dois|appeler|ta grand-mère|à minuit."]],
   fix: [["Tu faut mettre un manteau.", "Il faut mettre un manteau.|Tu dois mettre un manteau.", "falloir : toujours « il »"], ["Danses avec moi !", "Danse avec moi !", "tu + verbe en -er : pas de s"], ["Vous devez de partir maintenant.", "Vous devez partir maintenant.", "devoir + infinitif, sans « de »"], ["Il faut nous prenons le métro.", "Il faut prendre le métro.", "il faut + infinitif"]] },

 { id: "g5", icon: "🧺", title: "Un peu de, trop de, j’en veux ! : les quantités",
   rule: `<table class="rule-table"><tr><th>Quantité</th><th>+ de / d’</th></tr>
   <tr><td>un peu, assez, beaucoup, trop, combien</td><td>beaucoup <b>de</b> confettis · trop <b>de</b> bruit · assez <b>d’</b>eau</td></tr>
   <tr><td>une bouteille, un verre, un kilo, une part, une douzaine</td><td>une douzaine <b>d’</b>huîtres · une part <b>de</b> tourtière</td></tr>
   <tr><td>pas, plus</td><td>Il n’y a <b>plus de</b> glace !</td></tr></table>
   <p>Pour ne pas répéter : le pronom <b>en</b>, avant le verbe.</p>
   <ul><li>Tu veux <b>du bissap</b> ? → Oui, j’<b>en</b> veux bien.</li><li>Il y a <b>des verres</b> ? → Oui, il y <b>en</b> a douze.</li><li>Tu as mangé <b>des accras</b> ? → J’<b>en</b> ai mangé <b>beaucoup</b> !</li></ul>`,
   en: "After a quantity word, use de / d’, never du or des: beaucoup de, trop de, un verre de. En replaces du / de la / des + noun, or a number + noun: J’en veux = I want some; il y en a douze = there are twelve (of them). Keep the number after the verb.",
   examples: ["Il y a trop de bruit !", "Nous avons acheté trois bouteilles de jus.", "Des accras ? J’en ai mangé dix !", "Il n’y a plus de gaufrettes."],
   mcq: [["Il y a beaucoup ___ monde sur la place.", ["de", "du", "des"], "beaucoup + de"], ["Je voudrais une part ___ tourtière.", ["de", "de la", "la"], "une part + de"], ["Des letchis ? Oui, j’___ veux bien !", ["en", "y", "les"], "des letchis → en"], ["Il n’y a plus ___ glaçons.", ["de", "des", "les"], "plus + de"], ["Combien ___ invités avez-vous ?", ["d’", "des", "de les"], "combien + de / d’"], ["Des ballons ? Il y ___ a vingt.", ["en", "les", "y"], "vingt ballons → il y en a vingt"]],
   gap: [["Une douzaine ___ huîtres, s’il vous plaît.", "d’|d'", "devant une voyelle ou un h muet"], ["J’ai mangé trop ___ gaufrettes !", "de", "trop + de"], ["– Tu prends du café ? – Oui, j’___ prends.", "en", "du café → …"], ["Il faut un kilo ___ crevettes.", "de", "quantité + de"], ["– Vous avez des enfants ? – Oui, j’___ ai trois.", "en", "trois enfants → j’en ai trois"], ["Il n’y a pas assez ___ chaises.", "de", "assez + de"]],
   order: [["Il y a|beaucoup de|confettis|par terre."], ["Je voudrais|un verre|d’eau."], ["J’en|ai|mangé|trois."], ["Il n’y a|plus de|dessert."]],
   fix: [["Il y a trop du bruit.", "Il y a trop de bruit.", "trop + de"], ["Des huîtres ? J’ai mangé douze.", "Des huîtres ? J’en ai mangé douze.", "Il manque un petit mot : en."], ["Nous avons beaucoup des amis.", "Nous avons beaucoup d’amis.", "beaucoup + de / d’"], ["Je voudrais un verre du jus.", "Je voudrais un verre de jus.", "un verre + de"]] },

 { id: "g6", icon: "🎯", title: "J’arrête de, je commence à : les résolutions",
   rule: `<table class="rule-table"><tr><th>verbe + <b>de</b> + infinitif</th><th>verbe + <b>à</b> + infinitif</th><th>verbe + infinitif (sans rien)</th></tr>
   <tr><td>arrêter <b>de</b> · essayer <b>de</b> · décider <b>de</b> · promettre <b>de</b> · oublier <b>de</b> · avoir envie <b>de</b> · avoir besoin <b>de</b></td><td>commencer <b>à</b> · continuer <b>à</b> · apprendre <b>à</b> · réussir <b>à</b> · se mettre <b>à</b></td><td>vouloir · pouvoir · devoir · aimer · espérer · préférer</td></tr>
   <tr><td><i>J’arrête <b>de</b> fumer.</i></td><td><i>J’apprends <b>à</b> nager.</i></td><td><i>Je veux dormir plus.</i></td></tr></table>
   <p>⚠️ Négation d’un infinitif : <b>ne pas</b> reste ensemble → <i>J’ai décidé de <b>ne pas</b> abandonner.</i></p>`,
   en: "Each French verb has its own little word before an infinitive: de, à or nothing. Learn them as a pair: arrêter de, commencer à. After arrêter, use de + infinitive for “stop doing”: j’arrête de fumer. To make an infinitive negative, keep ne pas together.",
   examples: ["J’ai décidé d’apprendre l’espagnol.", "Je commence à courir lundi.", "Je promets de t’appeler plus souvent.", "Je veux passer plus de temps en famille."],
   mcq: [["J’arrête ___ fumer le 1er janvier.", ["de", "à", "—"], "arrêter de"], ["Zoé apprend ___ patiner.", ["à", "de", "—"], "apprendre à"], ["Nous voulons ___ voyager plus.", ["—", "de", "à"], "vouloir + infinitif, sans rien"], ["Karim a décidé ___ changer de travail.", ["de", "à", "—"], "décider de"], ["Je n’ai pas réussi ___ tenir ma résolution.", ["à", "de", "—"], "réussir à"], ["J’ai décidé de ___ regarder mon téléphone au lit.", ["ne pas", "ne … pas", "pas ne"], "ne pas + infinitif : les deux mots ensemble"]],
   gap: [["Je vais essayer ___ me coucher plus tôt.", "de", "essayer …"], ["Ousmane commence ___ apprendre le piano.", "à", "commencer …"], ["Tu as promis ___ m’aider !", "de", "promettre …"], ["En janvier, elle se met ___ courir.", "à", "se mettre …"], ["J’ai envie ___ apprendre une nouvelle langue.", "d’|d'", "avoir envie de, devant une voyelle"], ["Continuez ___ parler français tous les jours !", "à|de", "continuer …"]],
   order: [["J’arrête|de|manger|devant la télévision."], ["Je commence|à|économiser|en janvier."], ["Nous avons décidé|de ne pas|abandonner."], ["Je veux|passer|plus de temps|avec mes enfants."]],
   fix: [["J’arrête fumer.", "J’arrête de fumer.", "arrêter de"], ["Je veux de dormir plus.", "Je veux dormir plus.", "vouloir + infinitif, sans rien"], ["Elle apprend de danser le séga.", "Elle apprend à danser le séga.", "apprendre à"], ["J’ai décidé de ne manger pas de sucre.", "J’ai décidé de ne pas manger de sucre.", "ne pas + infinitif"]] },

 { id: "g7", icon: "🍀", title: "Si je trouve la fève… : si + présent",
   rule: `<p>Pour une <b>condition possible</b> et son résultat :</p>
   <table class="rule-table"><tr><th>la condition</th><th>le résultat</th></tr>
   <tr><td><b>Si</b> + <b>présent</b></td><td><b>futur simple</b> : Si je trouve la fève, je <b>serai</b> le roi.</td></tr>
   <tr><td><b>Si</b> + <b>présent</b></td><td><b>présent</b> (toujours vrai) : Si on mange des lentilles, on <b>a</b> de la chance.</td></tr>
   <tr><td><b>Si</b> + <b>présent</b></td><td><b>impératif</b> : Si tu as froid, <b>mets</b> un pull !</td></tr></table>
   <p>Le futur simple : infinitif + <b>-ai, -as, -a, -ons, -ez, -ont</b> → <i>je danser<b>ai</b>, nous finir<b>ons</b></i>. Irréguliers : être → <b>ser</b>ai · avoir → <b>aur</b>ai · aller → <b>ir</b>ai · faire → <b>fer</b>ai · voir → <b>verr</b>ai · venir → <b>viendr</b>ai · pouvoir → <b>pourr</b>ai</p>
   <p>⚠️ Jamais de futur juste après <b>si</b> ! Et <b>si + il</b> = <b>s’il</b> (mais <b>si elle</b>, <b>si on</b>).</p>`,
   en: "Just like in English: if + present, future. Never put the future right after si. Si + il becomes s’il, but si elle and si on don’t change.",
   examples: ["Si je trouve la fève, je serai la reine !", "S’il neige, nous resterons à la maison.", "Si tu viens, on ira voir le feu d’artifice.", "Si vous êtes fatigués, rentrez en taxi."],
   mcq: [["Si nous ___ à Dakar, nous danserons le mbalax.", ["allons", "irons", "aller"], "si + présent"], ["Si tu trouves la fève, tu ___ la couronne.", ["porteras", "portais", "as porté"], "le résultat → futur"], ["___ pleut, on regardera le Bye Bye.", ["S’il", "Si il", "S’elle"], "si + il = s’il"], ["Si vous mangez trop vite, vous ___ mal au ventre.", ["aurez", "serez", "avoir"], "avoir mal → aur-"], ["Si on économise, on ___ en Martinique l’hiver prochain.", ["ira", "allera", "allait"], "aller → ir-"], ["Si tu as froid, ___ une couverture !", ["prends", "prenait", "prendre"], "un conseil → l’impératif"]],
   gap: [["Si je gagne au loto, j’___ (acheter) une maison à la plage.", "achèterai", "acheter + ai. Attention : è"], ["Si tu ___ (venir), Mémé sera contente.", "viens", "si + présent"], ["S’il fait beau, nous ___ (faire) un pique-nique.", "ferons", "faire → fer-"], ["Si vous arrivez tôt, vous ___ (voir) mieux le feu d’artifice.", "verrez", "voir → verr-"], ["Si elle ___ (finir) tôt, elle nous rejoindra.", "finit", "si + présent"], ["Si on danse, on n’___ (avoir) pas froid.", "aura", "avoir → aur-"]],
   order: [["Si|je trouve|la fève,|je serai|le roi."], ["S’il|neige,|nous resterons|à la maison."], ["Si tu veux,|on ira|à la plage|demain.", "Si tu veux,|on ira|demain|à la plage."], ["Si|vous êtes|en retard,|appelez-moi !"]],
   fix: [["Si je serai libre, je viendrai.", "Si je suis libre, je viendrai.", "Pas de futur après si."], ["Si il pleut, on dansera dedans.", "S’il pleut, on dansera dedans.", "si + il = s’il"], ["Si tu viens, on allera au concert.", "Si tu viens, on ira au concert.", "aller → ir-"], ["Si nous mangeons des lentilles, nous serons de la chance.", "Si nous mangeons des lentilles, nous aurons de la chance.", "avoir de la chance"]] },

 { id: "g8", icon: "💝", title: "Je vous souhaite… : exprimer des vœux",
   rule: `<table class="rule-table"><tr><th>Structure</th><th>Exemple</th></tr>
   <tr><td><b>souhaiter + nom</b> (à quelqu’un)</td><td>Je <b>te</b> souhaite <b>une bonne année</b>. Je <b>vous</b> souhaite <b>beaucoup de bonheur</b>.</td></tr>
   <tr><td><b>j’espère que</b> + présent ou futur</td><td>J’espère que tu <b>seras</b> heureuse.</td></tr>
   <tr><td><b>Que</b> + <b>subjonctif</b> (style soigné)</td><td><b>Que</b> cette année vous <b>apporte</b> la santé ! <b>Que</b> tous vos rêves <b>se réalisent</b> !</td></tr>
   <tr><td><b>je voudrais / j’aimerais</b> + infinitif</td><td>J’aimerais <b>remercier</b> nos hôtes.</td></tr></table>
   <p>Le pronom est <b>avant</b> le verbe : je <b>te / vous / lui / leur</b> souhaite.</p>
   <p>⚠️ Le subjonctif de quelques verbes : être → que tu <b>sois</b>, que vous <b>soyez</b> · avoir → que tu <b>aies</b> · pouvoir → que tu <b>puisses</b></p>`,
   en: "Souhaiter à quelqu’un = to wish someone. The pronoun goes before the verb: je te souhaite, je vous souhaite. After j’espère que, use the present or future (not the subjunctive). “Que… !” + subjunctive = May… ! (B1): Que tous vos rêves se réalisent = May all your dreams come true.",
   examples: ["Je vous souhaite une très bonne année !", "J’espère que nous nous reverrons bientôt.", "Que tous vos rêves se réalisent !", "J’aimerais porter un toast."],
   mcq: [["Je ___ souhaite une bonne année, Mamie !", ["te", "tu", "toi"], "pronom avant le verbe : te"], ["J’espère que vous ___ en forme cette année.", ["serez", "soyez", "être"], "j’espère que + futur"], ["Que cette année vous ___ la joie !", ["apporte", "apporter", "apportons"], "que + subjonctif : elle apporte"], ["Je souhaite ___ mes amis beaucoup de bonheur.", ["à", "pour", "de"], "souhaiter quelque chose à quelqu’un"], ["J’aimerais ___ un toast à nos hôtes.", ["porter", "porte", "porté"], "j’aimerais + infinitif"], ["Que tu ___ heureuse !", ["sois", "es", "seras"], "être au subjonctif → sois"]],
   gap: [["Nous ___ souhaitons une bonne santé, chers clients.", "vous", "vous, chers clients"], ["J’espère que tu ___ (trouver) un bon travail.", "trouveras", "j’espère que + futur : -as"], ["Que tous vos rêves se ___ (réaliser) !", "réalisent", "vos rêves = ils"], ["Je souhaite une bonne année ___ toute la famille.", "à", "souhaiter … à quelqu’un"], ["J’aimerais ___ (remercier) Nadia et Steeve.", "remercier", "l’infinitif ne change pas"], ["Je ___ souhaite un bon anniversaire. (à Papi)", "lui", "à Papi → …"]],
   order: [["Je|vous|souhaite|une bonne année."], ["J’espère que|vous|passerez|de bonnes fêtes."], ["Que|tous vos rêves|se réalisent !"], ["Nous|leur|souhaitons|beaucoup de bonheur."]],
   fix: [["Je souhaite vous une bonne année.", "Je vous souhaite une bonne année.", "Le pronom est avant le verbe."], ["Je te souhaite bon année.", "Je te souhaite une bonne année.", "une année : féminin, avec un article"], ["J’espère que tu sois heureux.", "J’espère que tu seras heureux.|J’espère que tu es heureux.", "j’espère que + futur"], ["Que tous vos rêves se réalise !", "Que tous vos rêves se réalisent !", "vos rêves = pluriel"]] }
];
const SPEAK_DICE = {
 g1: ["Qu’est-ce que vous allez faire ce soir ?", "Racontez votre prochain 31 décembre.", "Qu’est-ce que vous n’allez pas faire demain ?", "Où allez-vous partir en vacances ?", "Qu’est-ce que vous allez cuisiner cette semaine ?", "Posez trois questions à votre professeur sur ses projets."],
 g2: ["À quelle heure vous couchez-vous le 31 décembre ?", "Depuis quand apprenez-vous le français ?", "Qu’est-ce que vous avez fait il y a deux jours ?", "Où serez-vous dans dix ans ?", "Racontez votre 1er janvier, heure par heure.", "Que faites-vous en été ? Et en hiver ?"],
 g3: ["Qu’est-ce que vous avez appris cette année ?", "Quel est le plus beau moment de votre année ?", "Racontez votre dernier réveillon.", "Où êtes-vous allé(e) cette année ?", "Quels films avez-vous vus ? Quels livres avez-vous lus ?", "Qu’est-ce que vous n’avez pas encore fait ?"],
 g4: ["Donnez cinq conseils pour un réveillon réussi.", "Un ami va à Québec en janvier. Qu’est-ce qu’il doit prendre ?", "Que faut-il faire pour bien dormir ?", "Donnez des ordres à votre professeur : il ou elle doit les mimer !", "Qu’est-ce qu’il ne faut pas faire chez des amis ?", "Donnez une recette simple avec des impératifs."],
 g5: ["Qu’est-ce qu’il y a dans votre frigo ? Donnez les quantités.", "Faites la liste des courses pour vingt invités.", "Combien de cafés buvez-vous par jour ? Utilisez « en ».", "Qu’est-ce qu’il y a trop dans votre ville ? Et pas assez ?", "Commandez un repas de fête au restaurant.", "Combien de cousins avez-vous ? Et de pulls ? Utilisez « en »."],
 g6: ["Qu’est-ce que vous voulez arrêter de faire ?", "Qu’est-ce que vous aimeriez apprendre à faire ?", "Qu’est-ce que vous oubliez toujours de faire ?", "Qu’est-ce que vous avez réussi à faire cette année ?", "Donnez trois bonnes résolutions.", "De quoi avez-vous besoin en ce moment ?"],
 g7: ["Si vous gagnez au loto, que ferez-vous ?", "S’il pleut dimanche, qu’est-ce que vous ferez ?", "Si vous trouvez la fève, qui sera votre roi ou votre reine ?", "Si vous allez en Martinique, qu’est-ce que vous visiterez ?", "Si votre voisin fait trop de bruit, que faites-vous ?", "Si vous n’avez plus de téléphone, que se passera-t-il ?"],
 g8: ["Souhaitez la bonne année à votre professeur.", "Présentez vos vœux à un client (avec vous).", "Portez un toast à votre famille.", "Que souhaitez-vous au monde pour la nouvelle année ?", "Laissez un message vocal à un ami pour la bonne année.", "Souhaitez quelque chose à chaque membre de votre famille."]
};

/* ---------------------------------------------------------
   4. L’EXPÉRIENCE : les onze chapitres
   --------------------------------------------------------- */
const CHAPTERS = [
 { icon: "💌", title: "L’invitation" }, { icon: "📱", title: "Proposer son aide" }, { icon: "🗺️", title: "Où aller ?" }, { icon: "🎀", title: "Se préparer" },
 { icon: "🍽️", title: "Le repas" }, { icon: "🪩", title: "La fête" }, { icon: "⏳", title: "Le compte à rebours" }, { icon: "🍀", title: "Après minuit" },
 { icon: "🌅", title: "Le jour de l’An" }, { icon: "🎯", title: "Les résolutions" }, { icon: "💝", title: "Dire merci" }
];
const NCH = CHAPTERS.length;
const KEY_PHRASES = [
 [["Ça te dirait de venir ?", "Would you like to come?"], ["Avec grand plaisir !", "With great pleasure!"], ["C’est gentil, mais je ne peux pas.", "That’s kind, but I can’t."], ["Je te confirme avant vendredi.", "I’ll confirm by Friday."]],
 [["Qu’est-ce que je peux apporter ?", "What can I bring?"], ["Je peux te donner un coup de main ?", "Can I give you a hand?"], ["Je m’en occupe !", "I’ll take care of it!"], ["Ne t’inquiète pas, tout est prêt.", "Don’t worry, everything’s ready."]],
 [["On se retrouve où ?", "Where shall we meet?"], ["Il faut réserver ?", "Do we need to book?"], ["C’est gratuit ou payant ?", "Is it free or do you have to pay?"], ["Comment est-ce qu’on rentre ?", "How are we getting home?"]],
 [["Je n’ai pas encore fini.", "I haven’t finished yet."], ["Tu me trouves comment ?", "How do I look?"], ["Ça te va très bien !", "It really suits you!"], ["On est en retard !", "We’re late!"]],
 [["Je peux en reprendre ?", "Can I have some more?"], ["C’est délicieux, bravo !", "It’s delicious, well done!"], ["Qu’est-ce qu’il y a dedans ?", "What’s in it?"], ["Non merci, j’ai très bien mangé.", "No thank you, I’ve eaten very well."]],
 [["Vous connaissez beaucoup de monde ici ?", "Do you know many people here?"], ["Enchanté ! / Enchantée !", "Nice to meet you! (man / woman)"], ["Vous faites quoi dans la vie ?", "What do you do for a living?"], ["On danse ?", "Shall we dance?"]],
 [["Plus que dix secondes !", "Only ten seconds left!"], ["Tout le monde est prêt ?", "Is everybody ready?"], ["Bonne année et bonne santé !", "Happy New Year and good health!"], ["Santé ! À la vôtre !", "Cheers!"]],
 [["Ça porte bonheur !", "It brings good luck!"], ["Tu y crois, toi ?", "Do you believe in it?"], ["Il se fait tard, je vais y aller.", "It’s getting late, I’m going to go."], ["Rentrez bien !", "Get home safely!"]],
 [["Bien dormi ?", "Did you sleep well?"], ["On a passé une super soirée.", "We had a great evening."], ["Je vous présente mes meilleurs vœux.", "I send you my best wishes."], ["Il en reste ?", "Is there any left?"]],
 [["Cette année, j’arrête de…", "This year, I’m going to stop…"], ["Je vais essayer de…", "I’m going to try to…"], ["Je me donne trois mois.", "I’m giving myself three months."], ["Un petit pas à la fois.", "One small step at a time."]],
 [["Merci mille fois pour votre accueil.", "Thank you so much for your hospitality."], ["J’ai passé une soirée inoubliable.", "I had an unforgettable evening."], ["La prochaine fois, c’est chez moi !", "Next time, it’s at my place!"], ["Gardons le contact !", "Let’s keep in touch!"]]
];
const YOUR_TURN = [
 { q: "Est-ce que vous invitez du monde pour le Nouvel An ? Comment ?", A2: "Oui, j’invite cinq ou six amis. J’envoie un message au début de décembre. Je donne la date, l’heure et l’adresse.", B1: "En général, je crée un groupe de discussion au début du mois de décembre. J’y donne la date et l’adresse, puis chacun écrit ce qu’il apporte. C’est rapide et, comme ça, on évite d’avoir six desserts et aucune salade !" },
 { q: "Qu’est-ce que vous apportez quand vous êtes invité(e) ?", A2: "J’apporte un dessert ou des fleurs. Je demande toujours : « Qu’est-ce que je peux apporter ? »", B1: "Ça dépend des gens. Chez des amis proches, j’apporte un plat ou je viens plus tôt pour aider en cuisine. Chez des personnes que je connais moins bien, je préfère offrir des fleurs ou une boîte de chocolats." },
 { q: "Où aimeriez-vous passer le prochain réveillon ?", A2: "J’aimerais aller en Martinique. Il fait chaud et je veux voir les Boucans de la baie.", B1: "J’aimerais beaucoup passer le réveillon à Québec. Danser dehors par moins quatorze degrés, ça doit être une expérience incroyable ! Mais il faudrait que je m’achète de vrais vêtements d’hiver." },
 { q: "Comment vous préparez-vous pour une fête ?", A2: "Je prends une douche, je choisis mes vêtements et je mets de la musique. Je mets une heure !", B1: "Je suis du genre à tout faire à la dernière minute. Je mets de la musique, j’essaie trois tenues différentes et je finis toujours par choisir la première. Heureusement, mes amis sont encore plus en retard que moi !" },
 { q: "Quel est votre repas de fête idéal ?", A2: "Je voudrais des huîtres, du poulet et un gâteau au chocolat. Je n’aime pas le foie gras.", B1: "Mon repas idéal, c’est un grand buffet où chacun apporte une spécialité de son pays. On goûte à tout, on se ressert, et surtout on ne passe pas des heures assis à table. Et pour finir, une bûche glacée !" },
 { q: "Vous êtes à une fête et vous ne connaissez personne. Que faites-vous ?", A2: "Je souris et je dis : « Bonsoir, je m’appelle Alex. Vous êtes un ami de Nadia ? »", B1: "Au début, je suis un peu timide, alors je propose mon aide en cuisine : c’est le meilleur endroit pour parler aux gens ! Ensuite, je pose une question simple, par exemple : « Vous connaissez Nadia depuis longtemps ? »" },
 { q: "Racontez un minuit que vous n’oublierez jamais.", A2: "En 2019, j’étais à la plage avec ma sœur. Il faisait chaud. À minuit, nous avons nagé dans la mer !", B1: "Il y a quelques années, je suis resté coincé dans un train le soir du 31. À minuit, le contrôleur a fait le compte à rebours au micro et tout le wagon s’est embrassé. C’était mon réveillon le plus étrange, et aussi le plus drôle !" },
 { q: "Est-ce que vous êtes superstitieux ou superstitieuse ?", A2: "Un petit peu. Je n’ouvre jamais un parapluie dans la maison. Et je touche du bois !", B1: "Je dis toujours que non, mais ce n’est pas tout à fait vrai. Je sais bien qu’un morceau de gui ne change pas la vie, et pourtant j’en accroche tous les ans. On ne sait jamais !" },
 { q: "Que faites-vous le 1er janvier ?", A2: "Je dors jusqu’à onze heures. Ensuite, je mange les restes et j’appelle ma famille.", B1: "Le 1er janvier, je prends mon temps. Je fais la grasse matinée, puis je vais marcher pour prendre l’air. Le soir, j’appelle tous ceux que je n’ai pas vus et on finit les restes devant un vieux film." },
 { q: "Quelle est votre bonne résolution, et comment allez-vous la tenir ?", A2: "Je vais marcher vingt minutes par jour. Je vais mettre mes baskets près de la porte.", B1: "J’ai décidé de parler français tous les jours, même dix minutes. Pour ne pas abandonner, je vais écouter un podcast en allant au travail et écrire trois phrases chaque soir. Si je tiens jusqu’en mars, je m’offre un week-end à Bruxelles !" },
 { q: "Comment remerciez-vous vos hôtes ?", A2: "J’envoie un message le lendemain. J’écris : « Merci beaucoup, la soirée était super ! »", B1: "J’envoie toujours un message le lendemain, avec une ou deux photos. J’essaie d’être précis : je parle d’un plat que j’ai aimé ou d’un moment drôle. Et si l’on m’a reçu plusieurs jours, j’écris une vraie carte." }
];
const MEDIUMS = [
 { id: "post", icon: "💌", name: "Une carte", fly: "💌", tip: "Une carte, c’est élégant et un peu plus formel. Elle met deux ou trois jours à arriver." },
 { id: "email", icon: "📧", name: "Un e-mail", fly: "📧", tip: "N’oubliez pas l’objet ! Au Québec, on dit « un courriel »." },
 { id: "sms", icon: "💬", name: "Un SMS", fly: "💬", tip: "Court et rapide, pour les amis. On écrit souvent « dispo » pour « disponible »." },
 { id: "whatsapp", icon: "📲", name: "WhatsApp", fly: "📲", tip: "Très courant dans les familles et entre amis, avec beaucoup d’émojis !" },
 { id: "event", icon: "📅", name: "Un événement en ligne", fly: "📅", tip: "Pratique pour les grandes fêtes : on voit tout de suite qui vient." }
];
const GLOSS = { "Ça te dirait": "would you like", "Merci de nous répondre": "please reply", "serions très heureux": "would be very happy", "dis-moi": "tell me", "dispo": "free, available", "Affectueusement": "with love", "Bises": "kisses (= love)", "soupera": "will have dinner (Quebec)", "la cour": "the yard", "paillettes": "glitter, sequins", "Tu viens": "are you coming", "Biz": "xx" };
const CHAT = [
 { h: "Super, tu viens ! Ça me fait très plaisir ! 😍", o: [["À moi aussi ! Qu’est-ce que je peux apporter ?", "✅ Parfait : « apporter » pour un objet ou un plat."], ["Moi trop ! Qu’est-ce que je peux porter ?", "“Me too” = « moi aussi ». Et « porter » veut dire “to wear” ou “to carry”."], ["À moi aussi ! Quoi est-ce que je peux apporter ?", "On dit « Qu’est-ce que je peux apporter ? », jamais « Quoi est-ce que »."]] },
 { h: "C’est gentil ! On a presque tout. Il manque juste {need}.", o: [["Pas de problème, je m’en occupe !", "✅ « Je m’en occupe » = I’ll take care of it."], ["Pas de problème, je prends soin de ça !", "« Prendre soin de », c’est pour une personne, un animal ou une plante."], ["Pas de problème, je suis occupé !", "« Je suis occupé » veut dire “I’m busy”. Quel dommage !"]] },
 { h: "Merci ! Et dis-moi, tu manges de tout ?", o: [["Oui, sauf les noix. Je suis allergique.", "✅ Clair et poli."], ["Oui, je mange tout le monde.", "Attention ! « Tout le monde » = everybody. Vous êtes cannibale ? 😂"], ["Oui, excepté que je ne peux pas des noix.", "Il manque un verbe. Dites : « sauf les noix »."]] },
 { h: "Parfait. Tu penses arriver vers quelle heure ?", o: [["Vers 18 heures. Comme ça, je peux t’aider à {help} !", "✅ « Comme ça » + une proposition d’aide : très naturel."], ["À 18 heures. Je veux aider toi à {help} !", "Le pronom se met avant le verbe : « t’aider »."], ["Dans 18 heures. Je t’aide à {help} !", "« Dans 18 heures » = 18 hours from now. Dites « à » ou « vers »."]] },
 { h: "Tu es adorable ! Tu veux dormir à la maison après la fête ?", o: [["Volontiers, si ça ne vous dérange pas !", "✅ Très poli."], ["Non, je suis bon, merci.", "“I’m good” ne se traduit pas mot à mot. Dites : « Non merci, ça va aller »."], ["Oui, je voudrais aimer ça !", "“I would love to” = « avec plaisir » ou « j’aimerais beaucoup »."]] },
 { h: "Bien sûr que non ! Alors, à très vite !", o: [["J’ai vraiment hâte ! À très vite !", "✅ « J’ai hâte » = I can’t wait."], ["Je suis très excité ! À très vite !", "Attention, faux ami : « excité » veut dire agité. Dites « J’ai hâte ! »"], ["Je regarde en avant ! À très vite !", "“I look forward to it” ne se traduit pas mot à mot. Dites « J’ai hâte ! »"]] }
];
const OFFER_SORT = [["Tu as besoin d’aide ?", "O"], ["Oui, volontiers, merci !", "Y"], ["C’est gentil, mais tout est prêt.", "N"], ["Je peux mettre la table, si tu veux.", "O"], ["Ce n’est pas de refus !", "Y", "Attention : « ce n’est pas de refus » veut dire OUI !"], ["Non, ne te dérange pas !", "N"], ["Je te donne un coup de main ?", "O"], ["Avec plaisir, tu me sauves la vie !", "Y"], ["Laisse, je m’en occupe.", "N"], ["Veux-tu que j’apporte des verres ?", "O"]];
/* [icône, tâche, participe passé avec « nous avons »] */
const TODO = [["🛒", "faire les courses", "fait les courses"], ["🧹", "nettoyer le salon", "nettoyé le salon"], ["🍽️", "mettre la table", "mis la table"], ["🎈", "gonfler les ballons", "gonflé les ballons"], ["🎶", "choisir la musique", "choisi la musique"], ["🍰", "préparer le dessert", "préparé le dessert"], ["🧊", "acheter des glaçons", "acheté des glaçons"], ["📞", "appeler un taxi", "appelé un taxi"]];
const DECOR = [["🎈", "le ballon"], ["🎊", "les confettis"], ["🌿", "le gui"], ["🪩", "la boule à facettes"], ["🕯️", "la bougie"], ["💐", "les fleurs"], ["🕰️", "l’horloge"], ["🎩", "les chapeaux"]];
const DECOR_TASKS = [["Accrochez la boule à facettes au plafond.", "🪩", "ceiling"], ["Mettez la bougie sur la table.", "🕯️", "table"], ["Accrochez le gui au plafond.", "🌿", "ceiling"], ["Fixez l’horloge au mur.", "🕰️", "wall"], ["Posez les fleurs sur la table.", "💐", "table"], ["Jetez les confettis par terre.", "🎊", "floor"], ["Mettez le ballon devant la fenêtre.", "🎈", "window"], ["Posez les chapeaux sur la table.", "🎩", "table"], ["Laissez le ballon monter au plafond.", "🎈", "ceiling"]];
const ZONE_WORDS = { ceiling: "au plafond", wall: "au mur", window: "devant la fenêtre", floor: "par terre", table: "sur la table" };
const PLAYLIST = [
 ["Zouk la sé sèl médikaman nou ni", "Kassav’", "Le grand classique du zouk antillais. Impossible de rester assis !"], ["Alors on danse", "Stromae", "Un tube électro belge, avec un texte plus triste qu’on ne le croit."], ["7 Seconds", "Youssou N’Dour et Neneh Cherry", "Une chanson douce en wolof, en français et en anglais."],
 ["Les Champs-Élysées", "Joe Dassin", "Tout le monde connaît le refrain. Parfait pour chanter ensemble !"], ["Dernière danse", "Indila", "Une mélodie magnifique, avec un clip tourné à Paris."], ["Dégénérations", "Mes Aïeux", "Une chanson québécoise qui mélange musique traditionnelle et moderne."],
 ["Papaoutai", "Stromae", "Un rythme fou et un refrain facile à retenir."], ["Laisse tomber les filles", "France Gall", "Du rock des années 60, parfait pour danser."]];
/* 7 conversations + 1 pour dire au revoir : [question, [bonne réponse, erreur, erreur]] */
const SMALL_TALK = [
 ["Bonsoir ! Je m’appelle {n}. On ne se connaît pas, je crois ?", ["Non, pas encore ! Enchanté, je suis un ami de la famille.", "Non, je ne te sais pas.", "Oui, je connais croire."]],
 ["La musique est super, non ?", ["Oui, j’adore ! Tu connais le chanteur ?", "Oui, je l’écoute des oreilles.", "Non, la musique est musicale."]],
 ["Tu habites dans le quartier ?", ["Non, je suis en vacances. Et toi ?", "Non, je habite pas quartier.", "Oui, j’habite depuis demain."]],
 ["Je te sers quelque chose à boire ?", ["Volontiers ! Un jus de fruits, s’il te plaît.", "Oui, je suis servi à boire.", "Non, je ne sers à rien."]],
 ["Tu as des projets pour l’année prochaine ?", ["Oui, je vais changer de travail en mars !", "Oui, j’ai allé en Espagne.", "Non, l’année est déjà projetée."]],
 ["Tu connais nos hôtes depuis longtemps ?", ["Depuis cinq ans. On travaillait ensemble.", "Pendant hier matin.", "Il y a demain cinq ans."]],
 ["Il fait un peu chaud ici, tu ne trouves pas ?", ["Si, un peu. On ouvre la fenêtre ?", "Oui, je suis chaud, merci.", "Non, je n’ai rien trouvé."]],
 ["Quelle heure est-il ? J’ai oublié ma montre !", ["Bientôt minuit ! Il faut se préparer.", "Il est une montre.", "L’heure est très grande."]]
];
const DANCE = [["🙌", "Levez les bras !", "Raise your arms!"], ["👏", "Tapez dans vos mains !", "Clap your hands!"], ["🌀", "Tournez sur vous-même !", "Turn around!"], ["🦘", "Sautez !", "Jump!"], ["⬅️", "Un pas à gauche !", "One step to the left!"], ["➡️", "Un pas à droite !", "One step to the right!"], ["🦆", "Baissez-vous !", "Bend down!"], ["🤝", "Prenez la main de votre voisin !", "Take your neighbour’s hand!"], ["🗿", "Ne bougez plus !", "Freeze!"]];
const NUMBER_WORDS = ["zéro", "un", "deux", "trois", "quatre", "cinq", "six", "sept", "huit", "neuf", "dix"];
const WISHES = ["la santé", "l’amour", "la paix", "la réussite", "de beaux voyages", "beaucoup de rires", "de la chance", "de nouveaux amis", "du temps libre", "de belles surprises", "du courage", "une année pleine de joie"];
const TOASTS = [["À la nouvelle année !", "To the New Year!"], ["À nos hôtes, merci pour cette belle soirée !", "To our hosts, thank you for this lovely evening!"], ["À ceux que nous aimons, ici et ailleurs !", "To those we love, here and elsewhere!"], ["À la santé, à l’amour et aux bons moments !", "To health, love and good times!"]];
/* Paroles originales écrites pour cette leçon, sur un air écossais traditionnel */
const SONG = [
 { t: "L’année s’en va, donnons la main", en: "The year is leaving, let’s hold hands", gap: ["main", "table", "porte"] },
 { t: "À nos amis de toujours", en: "To our lifelong friends", gap: ["amis", "assiettes", "taxis"] },
 { t: "Chantons ensemble ce refrain", en: "Let’s sing this chorus together", gap: ["ensemble", "dimanche", "jamais"] },
 { t: "Et fêtons ce nouveau jour", en: "And celebrate this new day", gap: ["jour", "pull", "chien"] },
 { t: "Que l’an nouveau soit doux pour nous", en: "May the new year be sweet for us", gap: ["doux", "froid", "vieux"] },
 { t: "Plein de rires et d’amour", en: "Full of laughter and love", gap: ["rires", "factures", "bruits"] },
 { t: "Minuit nous donne rendez-vous", en: "Midnight is waiting for us", gap: ["Minuit", "Midi", "Lundi"] },
 { t: "On se reverra un jour", en: "We’ll see each other again one day", gap: ["reverra", "oubliera", "trompera"] }
];
const PHOTOS = [["🚪", "Nous ___ (arriver) chez Mia vers vingt heures.", "sommes arrivés"], ["🍽️", "On ___ (manger) beaucoup trop !", "a mangé"], ["💃", "Tout le monde ___ (danser).", "a dansé"], ["😂", "Mia ___ (faire) une blague très drôle.", "a fait"], ["🎆", "À minuit, nous ___ (voir) un feu d’artifice magnifique.", "avons vu"], ["😘", "On s’___ (embrasser) sous les étoiles.", "est embrassés"], ["📱", "J’___ (prendre) cinquante photos !", "ai pris"], ["🛏️", "Je ___ (aller) me coucher à quatre heures.", "suis allé"]];
const PHOTO_ALT = { "suis allé": "suis allé|suis allée", "sommes arrivés": "sommes arrivés|sommes arrivées", "est embrassés": "est embrassés|est embrassé|est embrassées" };
const RESOLUTIONS = [
 { i: "🏃", t: "faire plus de sport", en: "to do more sport", s: ["descendre du bus un arrêt plus tôt", "nager tous les samedis matin", "marcher vingt minutes après le déjeuner"], no: "courir un marathon demain matin", p: ["Il pleut et je n’ai pas envie de sortir.", "Faites dix minutes d’exercices dans votre salon, en musique."] },
 { i: "🥗", t: "mieux manger", en: "to eat better", s: ["cuisiner deux fois par semaine", "ajouter un légume à chaque repas", "boire de l’eau au lieu de sodas"], no: "ne plus jamais manger de chocolat de ma vie", p: ["Je rentre tard et je commande une pizza.", "Préparez deux plats le dimanche et mettez-les au congélateur."] },
 { i: "💶", t: "faire des économies", en: "to save money", s: ["mettre vingt euros de côté chaque mois", "apporter mon déjeuner au travail", "annuler un abonnement inutile"], no: "gagner au loto en février", p: ["Il y a des soldes partout !", "Attendez trois jours avant d’acheter. Souvent, l’envie passe."] },
 { i: "🗣️", t: "parler français plus souvent", en: "to speak French more often", s: ["écouter un podcast français dix minutes par jour", "écrire trois phrases chaque soir", "commander en français au restaurant"], no: "oublier complètement ma langue maternelle", p: ["J’ai peur de faire des erreurs.", "Les erreurs sont normales ! Parlez d’abord avec quelqu’un de patient."] },
 { i: "📵", t: "passer moins de temps sur mon téléphone", en: "to spend less time on my phone", s: ["laisser mon téléphone hors de la chambre", "supprimer deux applications", "lire un livre dans le train"], no: "jeter mon téléphone à la mer", p: ["Je le prends sans y penser.", "Rangez-le dans un tiroir pendant le dîner."] },
 { i: "👨‍👩‍👧", t: "voir plus souvent ma famille", en: "to see my family more often", s: ["appeler mes parents tous les dimanches", "organiser un repas par mois", "envoyer une vraie carte aux anniversaires"], no: "habiter à douze dans mon studio", p: ["Nous habitons loin les uns des autres.", "Fixez un appel vidéo, toujours le même jour, à la même heure."] },
 { i: "😴", t: "dormir davantage", en: "to sleep more", s: ["me coucher à vingt-trois heures en semaine", "arrêter les écrans une demi-heure avant de dormir", "ne plus boire de café après seize heures"], no: "dormir quinze heures par jour au bureau", p: ["Je regarde « encore un épisode »…", "Mettez une alarme le soir : elle vous dira d’aller au lit !"] },
 { i: "🎸", t: "apprendre quelque chose de nouveau", en: "to learn something new", s: ["m’inscrire à un cours du soir", "m’entraîner quinze minutes par jour", "demander à un ami de me montrer"], no: "devenir célèbre avant Pâques", p: ["Je n’ai pas le temps.", "Remplacez une série par une leçon, une seule fois par semaine."] }
];

const RES_START = [["Cette année, je vais", "I’m going to"], ["J’ai décidé de", "I’ve decided to"], ["J’aimerais", "I’d like to"], ["Je vais essayer de", "I’m going to try to"], ["Je me promets de", "I promise myself to"]];
const RES_SORT = [["Je vais être une meilleure personne.", "V", "Meilleure comment ?"], ["Je vais marcher vingt minutes tous les jours.", "C", "On sait quoi, combien de temps et quand."], ["J’aimerais peut-être faire un peu de sport, un jour.", "V", "Quand ? Quel sport ?"], ["Je vais mettre cinquante euros de côté chaque mois.", "C", "C’est facile à vérifier."], ["Je veux changer toute ma vie.", "V", "C’est beaucoup trop grand !"], ["Je vais appeler ma grand-mère tous les dimanches.", "C", "Un petit geste régulier."], ["Je vais moins manger de tout.", "V", "Moins de quoi ?"], ["Je vais lire dix pages avant de dormir.", "C", "Petit, clair et facile à retenir."]];

/* ---------------------------------------------------------
   5. LE TOUR DU MONDE
   STOPS : [lieu, icône, longitude, latitude, heure (UTC) de minuit à partir du 31 décembre 0 h, texte]
   --------------------------------------------------------- */
const STOPS = [
 ["Les îles Kiribati", "🏝️", -157, 2, 10, "Bienvenue dans la nouvelle année ! Les îles Kiribati, dans le Pacifique, sont parmi les premières à la fêter."],
 ["Auckland, Nouvelle-Zélande", "🗼", 174.8, -36.8, 11, "La première grande ville à fêter minuit. Le feu d’artifice part de la Sky Tower."],
 ["Nouméa, Nouvelle-Calédonie", "🐠", 166.4, -22.3, 13, "Un bout de France dans le Pacifique ! À Nouméa, on fête la Saint-Sylvestre au bord de l’eau, dix heures avant Paris."],
 ["Sydney, Australie", "🌉", 151.2, -33.9, 13, "Un feu d’artifice géant éclaire le pont et l’opéra. C’est l’été, et la ville pique-nique dans les parcs."],
 ["Tokyo, Japon", "🔔", 139.7, 35.7, 15, "Dans les temples, on entend les 108 coups de cloche. On mange aussi des nouilles : les soba du réveillon."],
 ["Saint-Denis, La Réunion", "🌋", 55.5, -20.9, 20, "Pétards, lentilles et séga : La Réunion fête minuit trois heures avant Paris."],
 ["Le Cap, Afrique du Sud", "🎺", 18.4, -33.9, 22, "Ici, la fête dure deux jours ! Le 2 janvier, c’est le grand carnaval du Cap, avec des visages peints, des banjos et des costumes brillants."],
 ["Madrid, Espagne", "🍇", -3.7, 40.4, 23, "On mange douze grains de raisin, un à chaque coup de minuit. Il faut aller vite !"],
 ["Paris, France", "🗼", 2.35, 48.85, 23, "Un grand spectacle sur l’Arc de Triomphe, un feu d’artifice et des millions de bises."],
 ["Bruxelles, Belgique", "⚛️", 4.35, 50.85, 23, "L’Atomium brille sous le feu d’artifice, et demain les enfants lisent leur lettre de Nouvel An."],
 ["Genève, Suisse", "⛲", 6.15, 46.2, 23, "Concerts et feu d’artifice au bord du lac. Dans les montagnes d’Appenzell, des hommes masqués vont chanter de ferme en ferme : les Silvesterchläuse."],
 ["Abidjan, Côte d’Ivoire", "🥁", -4, 5.35, 24, "Le ciel s’illumine au-dessus de la lagune. On danse et on mange de l’attiéké avec du poisson."],
 ["Dakar, Sénégal", "🌍", -17.4, 14.7, 24, "Beaux habits, poulet et mbalax : tout Dakar est dehors."],
 ["Édimbourg, Écosse", "🏴", -3.2, 55.95, 24, "Le Nouvel An s’appelle Hogmanay. La première personne qui entre chez vous après minuit porte bonheur : c’est le « first-footing »."],
 ["Rio de Janeiro, Brésil", "🌊", -43.2, -22.9, 27, "On s’habille en blanc pour attirer la paix, et on regarde le feu d’artifice sur la plage de Copacabana."],
 ["Fort-de-France, Martinique", "🌴", -61, 14.6, 28, "Zouk, boudin et shrubb jusqu’à l’aube. Dans quelques jours, on prendra un bain démarré."],
 ["Port-au-Prince, Haïti", "🥣", -72.3, 18.5, 29, "Le 1er janvier est aussi le jour de l’Indépendance, gagnée en 1804. On partage la soupe joumou, symbole de liberté."],
 ["Québec, Canada", "❄️", -71.2, 46.8, 29, "On danse dans la neige, puis on regarde le Bye Bye à la télévision."],
 ["New York, États-Unis", "🗽", -74, 40.7, 29, "À Times Square, une boule de cristal géante descend pendant la dernière minute."],
 ["Papeete, Tahiti", "🌺", -149.6, -17.5, 34, "Encore un bout de France ! La Polynésie française fête minuit onze heures après Paris."]
].sort((a, b) => a[4] - b[4]);
/* [sujet, La Réunion, Paris, Bruxelles, Dakar, Martinique, Québec] */
const COMPARE_TOPICS = [
 ["Le temps qu’il fait", "C’est l’été : 29 °C", "C’est l’hiver : 4 °C", "C’est l’hiver : 3 °C", "Saison sèche : 24 °C", "Il fait chaud : 27 °C", "Il gèle : −14 °C"],
 ["Minuit, c’est…", "3 heures avant Paris", "l’heure de Paris !", "à la même heure qu’à Paris", "1 heure après Paris", "5 heures après Paris", "6 heures après Paris"],
 ["À table", "du cari, du rougail et des lentilles", "des huîtres, du foie gras et du chapon", "de la raclette, de la choucroute et des gaufrettes", "du poulet, du yassa et du thiéboudiène", "des accras, du boudin et du porc", "de la tourtière et du ragoût de boulettes"],
 ["La grande fête", "un feu d’artifice à Saint-Pierre et des pétards partout", "un spectacle sur l’Arc de Triomphe", "un feu d’artifice à l’Atomium", "une foule sur la place de l’Indépendance", "les Boucans de la baie, le 30 décembre", "une fête dans la neige, près du Parlement"],
 ["On danse sur…", "le séga et le maloya", "toutes les musiques", "de l’électro et des tubes belges", "le mbalax", "le zouk", "des rigodons, au violon"],
 ["Ça porte bonheur", "manger des lentilles", "s’embrasser sous le gui", "mettre une pièce sous l’assiette", "souhaiter la paix et la santé", "prendre un bain démarré", "recevoir la bénédiction de son père"],
 ["Le 1er janvier", "un pique-nique à la plage", "la grasse matinée et les vœux", "les lettres de Nouvel An", "des visites à la famille et aux voisins", "un repas avec les restes, puis la plage", "un souper de famille et des glissades"]
];
const CULTURE_QUIZ = [["On fait un pique-nique sous les filaos le 1er janvier.", "re"], ["Les Boucans de la baie ont lieu le 30 décembre.", "mq"], ["On danse autour de la fontaine de Tourny, par moins quatorze degrés.", "qc"], ["On regarde l’Arc de Triomphe un peu avant minuit.", "pa"], ["Un enfant lit sa lettre à son parrain et à sa marraine.", "br"], ["Le plat vedette du réveillon, c’est le poulet, et on danse le mbalax.", "dk"], ["On mange des lentilles et on fait éclater des pétards.", "re"], ["Toute la famille regarde le Bye Bye.", "qc"], ["On prend un bain démarré au début de janvier.", "mq"], ["On dit « nonante » et on reçoit une dringuelle.", "br"], ["Accueillir un invité comme un roi, cela s’appelle la teranga.", "dk"], ["Il ne faut pas apporter de bouteille en verre : la police contrôle les sacs.", "pa"]];

/* ---------------------------------------------------------
   6. PARLER ET ÉCRIRE
   --------------------------------------------------------- */
const DIALOGUES = [
 { title: "1. 📞 Hélène invite Emma (au téléphone)", setting: "Hélène, à Paris, appelle Emma, une collègue anglaise.", en: "Hélène, in Paris, calls Emma, an English colleague.", lines: [
  ["Hélène", "Allô, Emma ? C’est Hélène. Je ne te dérange pas ?", "Hello, Emma? It’s Hélène. Am I disturbing you?"], ["Emma", "Pas du tout ! Comment vas-tu ?", "Not at all! How are you?"], ["Hélène", "Très bien ! Dis-moi, tu fais quoi pour le réveillon du 31 ?", "Very well! Tell me, what are you doing for New Year’s Eve?"], ["Emma", "Pour l’instant, je n’ai rien de prévu.", "I haven’t got any plans at the moment."], ["Hélène", "Ça te dirait de venir à la maison ? On sera une dizaine.", "Would you like to come to our place? There’ll be about ten of us."], ["Emma", "Avec grand plaisir ! Qu’est-ce que je peux apporter ?", "With great pleasure! What can I bring?"], ["Hélène", "Des cotillons, si tu veux. Et mets des paillettes, c’est le thème !", "Party hats and streamers, if you like. And wear something sparkly, that’s the theme!"], ["Emma", "Génial ! J’arrive vers quelle heure ?", "Great! What time should I come?"], ["Hélène", "Vers huit heures et demie. Karim t’attendra au métro.", "Around half past eight. Karim will wait for you at the metro."]] },
 { title: "2. 😔 Désolé, je ne peux pas", setting: "Thibault, à Bruxelles, a invité son ami Daniel. Daniel doit refuser.", en: "Thibault, in Brussels, has invited his friend Daniel. Daniel has to say no.", lines: [
  ["Thibault", "Alors, tu viens à notre soirée raclette ?", "So, are you coming to our raclette party?"], ["Daniel", "C’est vraiment gentil, mais malheureusement, je travaille ce soir-là.", "That’s really kind, but unfortunately I’m working that night."], ["Thibault", "Oh non, quel dommage ! Tu finis à quelle heure ?", "Oh no, what a shame! What time do you finish?"], ["Daniel", "Pas avant deux heures du matin.", "Not before two in the morning."], ["Thibault", "Et le lendemain ? On mange des gaufrettes vers quatre heures.", "What about the next day? We’re having little waffles at around four."], ["Daniel", "Ah oui, ça, c’est possible ! Noor lira sa lettre ?", "Oh yes, that’s possible! Will Noor read her letter?"], ["Thibault", "Bien sûr ! Elle la prépare depuis deux semaines.", "Of course! She’s been preparing it for two weeks."], ["Daniel", "Alors, je viens. Je ne veux pas rater ça !", "Then I’m coming. I don’t want to miss that!"]] },
 { title: "3. 🛒 Au marché de Saint-Denis", setting: "Jean-Fred fait les courses avec son amie Kate.", en: "Jean-Fred is shopping at the market with his friend Kate.", lines: [
  ["Le marchand", "Bonjour ! Qu’est-ce que je vous sers ?", "Hello! What can I get you?"], ["Kate", "Bonjour ! Je voudrais deux kilos de letchis, s’il vous plaît.", "Hello! I’d like two kilos of lychees, please."], ["Le marchand", "Voilà, bien rouges ! Et avec ceci ?", "There you are, nice and red! Anything else?"], ["Jean-Fred", "Il nous faut aussi des lentilles, pour la chance !", "We also need lentils, for luck!"], ["Kate", "Pour la chance ? C’est une tradition ?", "For luck? Is it a tradition?"], ["Jean-Fred", "Oui ! Si tu en manges au Nouvel An, tu auras de l’argent toute l’année.", "Yes! If you eat some at New Year, you’ll have money all year."], ["Kate", "Alors, donnez-m’en trois kilos !", "Then give me three kilos!"], ["Le marchand", "Ah ah ! Ça fait dix-huit euros en tout. Bonne année en avance !", "Ha ha! That’s eighteen euros altogether. Happy New Year in advance!"]] },
 { title: "4. 🍽️ À table chez Nadia", setting: "En Martinique, Nadia sert le repas à Chloé, une amie canadienne.", en: "In Martinique, Nadia serves dinner to Chloé, a Canadian friend.", lines: [
  ["Nadia", "Sers-toi, Chloé ! Tu veux goûter le boudin créole ?", "Help yourself, Chloé! Would you like to try the Creole blood sausage?"], ["Chloé", "Volontiers. Qu’est-ce qu’il y a dedans ?", "Gladly. What’s in it?"], ["Nadia", "Du porc, du pain, des herbes… et un peu de piment.", "Pork, bread, herbs… and a little chilli."], ["Chloé", "Oh là là, ça pique ! Mais c’est très bon.", "Wow, it’s hot! But it’s very good."], ["Steeve", "Un peu ? Elle a mis trois piments !", "A little? She put three chillies in!"], ["Nadia", "Tiens, prends de l’igname, ça calme.", "Here, have some yam, it cools things down."], ["Chloé", "Merci. Et tu me donneras la recette des accras ?", "Thanks. And will you give me the recipe for the cod fritters?"], ["Nadia", "Bien sûr ! Mais garde de la place pour le dessert.", "Of course! But save some room for dessert."]] },
 { title: "5. 🥂 La dernière minute avant minuit", setting: "À Dakar, tout le monde est sur la terrasse des Ndiaye.", en: "In Dakar, everybody is on the Ndiaye family’s terrace.", lines: [
  ["Aminata", "Vite, montez tous ! Il est minuit dans une minute !", "Quick, everybody come up! It’s midnight in one minute!"], ["Fatou", "Maman, je ne trouve pas Papa !", "Mum, I can’t find Dad!"], ["Aminata", "Il est dans la cuisine, il apporte le bissap.", "He’s in the kitchen, he’s bringing the bissap."], ["Ousmane", "Me voilà, me voilà ! J’ai les verres.", "Here I am, here I am! I’ve got the glasses."], ["Fatou", "Dix, neuf, huit, sept, six…", "Ten, nine, eight, seven, six…"], ["Aminata", "Cinq, quatre, trois, deux, un… Bonne année !", "Five, four, three, two, one… Happy New Year!"], ["Ousmane", "Bonne année, ma chérie ! Je te souhaite la paix et la santé.", "Happy New Year, my darling! I wish you peace and health."], ["Fatou", "Oh, regardez ! Les feux d’artifice commencent !", "Oh, look! The fireworks are starting!"]] },
 { title: "6. 🚕 Rentrer à trois heures du matin", setting: "À Paris, Emma cherche un taxi. Il est trois heures du matin.", en: "In Paris, Emma is looking for a taxi. It’s three in the morning.", lines: [
  ["Emma", "Bonsoir ! Vous êtes libre ?", "Good evening! Are you free?"], ["Le chauffeur", "Bonsoir, madame, et bonne année ! Vous allez où ?", "Good evening, madam, and Happy New Year! Where are you going?"], ["Emma", "Rue de la Gaîté, dans le quatorzième, s’il vous plaît.", "Rue de la Gaîté, in the 14th district, please."], ["Le chauffeur", "D’accord. Il y a beaucoup de circulation, ça va prendre quarante minutes.", "OK. There’s a lot of traffic, it’s going to take forty minutes."], ["Emma", "Ce n’est pas grave. J’ai mal aux pieds, je suis contente d’être assise !", "It doesn’t matter. My feet hurt, I’m happy to be sitting down!"], ["Le chauffeur", "Vous avez passé une bonne soirée ?", "Did you have a good evening?"], ["Emma", "Inoubliable ! J’ai même mangé des huîtres.", "Unforgettable! I even ate oysters."], ["Le chauffeur", "Ah, ça, c’est une belle façon de commencer l’année !", "Ah, that’s a lovely way to start the year!"]] },
 { title: "7. ☕ Les vœux au bureau", setting: "Le 4 janvier, à Québec, Geneviève retrouve son collègue Peter.", en: "On January 4th in Quebec, Geneviève meets her colleague Peter.", lines: [
  ["Geneviève", "Bonne et heureuse année, Peter !", "A happy New Year, Peter!"], ["Peter", "Merci, pareillement ! Et surtout, la santé !", "Thank you, same to you! And above all, good health!"], ["Geneviève", "As-tu regardé le Bye Bye ?", "Did you watch the Bye Bye show?"], ["Peter", "Oui, mais je n’ai pas compris toutes les blagues.", "Yes, but I didn’t understand all the jokes."], ["Geneviève", "C’est normal, ça parle de politique et de vedettes d’ici.", "That’s normal, it’s about politics and local celebrities."], ["Peter", "Et toi, tu as pris une bonne résolution ?", "What about you, have you made a resolution?"], ["Geneviève", "Oui, je vais patiner tous les dimanches. Tu veux venir ?", "Yes, I’m going to skate every Sunday. Do you want to come?"], ["Peter", "Avec plaisir ! Mais je te préviens : je tombe beaucoup.", "With pleasure! But I warn you: I fall over a lot."]] },
 { title: "8. 🌍 « C’est quoi, le bain démarré ? »", setting: "Kylian explique une tradition martiniquaise à Tom, un touriste.", en: "Kylian explains a Martinican tradition to Tom, a tourist.", lines: [
  ["Tom", "Excuse-moi, qu’est-ce que les gens font avec ces feuilles ?", "Excuse me, what are people doing with those leaves?"], ["Kylian", "Ils prennent un bain démarré ! C’est une tradition de janvier.", "They’re having a “bain démarré”! It’s a January tradition."], ["Tom", "Un bain démarré ? Ça veut dire quoi ?", "A “bain démarré”? What does that mean?"], ["Kylian", "On entre dans l’eau et on se frotte avec des plantes.", "You go into the water and rub yourself with plants."], ["Tom", "Et ça sert à quoi ?", "And what is it for?"], ["Kylian", "À laisser les problèmes de l’année passée derrière soi.", "To leave last year’s problems behind you."], ["Tom", "C’est une belle idée ! Je peux essayer ?", "That’s a lovely idea! Can I try?"], ["Kylian", "Bien sûr ! Ma grand-mère va vous donner des feuilles.", "Of course! My grandmother will give you some leaves."]] }
];
const AVATARS = { "Hélène": "👩🏻", Emma: "👱🏼‍♀️", Thibault: "👨🏼", Daniel: "👨🏽", "Le marchand": "🧔🏽", Kate: "👩🏼‍🦰", "Jean-Fred": "👨🏽", Nadia: "👩🏾", "Chloé": "👩🏻", Steeve: "👨🏾", Aminata: "👩🏿", Fatou: "👧🏿", Ousmane: "👨🏿", "Le chauffeur": "🧔🏻", "Geneviève": "👩🏻‍🦰", Peter: "👨🏼‍🦱", Kylian: "👦🏾", Tom: "👨🏻" };
const PHRASES = [
 { icon: "🎆", title: "Souhaiter la bonne année", items: [["Bonne année !", "Happy New Year!"], ["Bonne année et bonne santé !", "Happy New Year and good health!"], ["Je vous présente mes meilleurs vœux.", "I send you my best wishes. (formal)"], ["Bon réveillon !", "Have a great New Year’s Eve!"], ["Bonnes fêtes de fin d’année !", "Happy holidays!"], ["Merci, à vous aussi !", "Thank you, you too!"], ["Pareillement !", "Same to you!"], ["Que cette année vous apporte la joie !", "May this year bring you joy!"]] },
 { icon: "🚪", title: "Arriver chez quelqu’un", items: [["Bonsoir ! Entrez, je vous en prie !", "Good evening! Please, come in!"], ["Donnez-moi votre manteau.", "Let me take your coat."], ["Tenez, c’est pour vous.", "Here, this is for you."], ["Oh, il ne fallait pas !", "Oh, you shouldn’t have!"], ["Faites comme chez vous.", "Make yourself at home."], ["Qu’est-ce que je vous sers ?", "What can I get you to drink?"]] },
 { icon: "🥂", title: "Pendant la soirée", items: [["Vous passez une bonne soirée ?", "Are you having a good evening?"], ["Quelle ambiance !", "What an atmosphere!"], ["Santé ! À la vôtre !", "Cheers! (vous)"], ["À la tienne !", "Cheers! (tu)"], ["Servez-vous !", "Help yourself!"], ["Je suis fatigué, je fais une pause.", "I’m tired, I’m taking a break."]] },
 { icon: "❓", title: "Demander une explication", items: [["C’est quoi, exactement ?", "What is it, exactly?"], ["Qu’est-ce que ça veut dire ?", "What does it mean?"], ["Ça se fait dans quelle région ?", "Which region do they do that in?"], ["Pourquoi est-ce qu’on fait ça ?", "Why do people do that?"], ["Ça vient d’où, cette tradition ?", "Where does this tradition come from?"], ["Chez nous, c’est différent.", "Where I come from, it’s different."]] },
 { icon: "🎯", title: "Parler de l’année", items: [["C’était une année difficile, mais je suis content.", "It was a difficult year, but I’m happy."], ["Le temps passe vite !", "Time flies!"], ["J’ai pris une bonne résolution.", "I’ve made a New Year’s resolution."], ["Je n’ai pas tenu ma résolution !", "I didn’t keep my resolution!"], ["Cette année, tout va changer.", "This year, everything will change."], ["On verra bien !", "We’ll see!"]] },
 { icon: "👋", title: "Partir poliment", items: [["Il se fait tard, je vais y aller.", "It’s getting late, I’m going to go."], ["Merci pour cette belle soirée.", "Thank you for this lovely evening."], ["C’était un plaisir.", "It was a pleasure."], ["Rentrez bien !", "Get home safely!"], ["À l’année prochaine !", "See you next year! (a joke for December 31st)"], ["On se rappelle bientôt.", "We’ll speak again soon."]] }
];
const WRITING = [
 { id: "inv", title: "📩 Une invitation", en: "An invitation", tips: ["Commencez par « Cher… » (homme), « Chère… » (femme) ou « Bonjour… ».", "Donnez la date, l’heure et l’adresse.", "Dites ce qui est prévu : repas, musique, thème.", "Demandez une réponse avant une date précise.", "Terminez par « Bises » (un ami) ou « Cordialement » (un collègue)."], tipsEn: "Greeting → date, time, address → what’s planned → ask for a reply → ending: “Bises” for friends, “Cordialement” for colleagues.",
  models: { A2: "Objet : Réveillon du 31 à la maison 🎆\n\nBonjour Emma,\n\nCette année, je fais une fête pour le Nouvel An. Tu veux venir ?\n\nC’est le 31 décembre à 20 h 30, chez moi. On va manger, danser et regarder le feu d’artifice.\n\nTu peux me répondre avant le 20 décembre ?\n\nBises,\nHélène", B1: "Objet : Et si on finissait l’année ensemble ? 🎆\n\nChère Emma,\n\nL’année est passée à toute vitesse et nous ne nous sommes presque pas vues ! Alors, que dirais-tu de la terminer avec nous ?\n\nNous organisons un réveillon à la maison le 31 décembre, à partir de 20 h 30. Le thème, c’est « paillettes » : sors ta plus belle tenue ! Vers onze heures, nous irons voir le feu d’artifice tous ensemble.\n\nPourrais-tu me donner ta réponse avant le 20 décembre ? Si tu veux dormir ici, le canapé t’attend.\n\nJ’espère vraiment que tu pourras venir !\n\nJe t’embrasse,\nHélène" } },
 { id: "voeux", title: "💝 Une carte de vœux", en: "A New Year card", tips: ["Commencez par une formule : « Bonne année ! » ou « Meilleurs vœux ! ».", "Souhaitez deux ou trois choses : la santé, le bonheur, la réussite…", "Ajoutez une nouvelle personnelle.", "Proposez de vous revoir.", "En France, on peut envoyer ses vœux jusqu’au 31 janvier."], tipsEn: "Opening wish → wish two or three things → a piece of news → suggest meeting up. In France, you can send New Year wishes until January 31st.",
  models: { A2: `Chère Mamie,\n\nBonne année ${YEAR} !\n\nJe te souhaite une bonne santé et beaucoup de bonheur.\n\nIci, tout va bien. J’ai un nouveau travail et j’apprends le français.\n\nJe viens te voir en février.\n\nGros bisous,\nAlex`, B1: `Chers amis,\n\nEn ce début d’année, nous vous présentons nos meilleurs vœux ! Que ${YEAR} vous apporte la santé, la paix et plein de belles surprises.\n\nDe notre côté, l’année a été bien remplie : nous avons déménagé et les enfants ont changé d’école. Nous avons souvent repensé à nos vacances ensemble.\n\nEt si nous nous retrouvions au printemps ? La chambre d’amis est enfin prête !\n\nNous vous embrassons bien fort,\nAlex et Sam` } },
 { id: "pro", title: "💼 Des vœux professionnels", en: "New Year wishes at work", tips: ["Utilisez « vous » et des formules complètes.", "Remerciez la personne pour l’année passée.", "Souhaitez la réussite, à elle et à son équipe.", "Terminez par « Bien cordialement »."], tipsEn: "Use “vous”, thank the person for the past year, wish success to them and their team, and end with “Bien cordialement”.",
  models: { A2: `Objet : Bonne année ${YEAR}\n\nBonjour Madame Laurent,\n\nJe vous souhaite une très bonne année et une bonne santé.\n\nMerci beaucoup pour votre confiance. J’espère vous voir bientôt.\n\nBien cordialement,\nAlex Martin`, B1: `Objet : Meilleurs vœux pour ${YEAR}\n\nChère Madame,\n\nPermettez-moi de vous présenter, ainsi qu’à toute votre équipe, mes meilleurs vœux de santé, de bonheur et de réussite pour cette nouvelle année.\n\nJe tiens à vous remercier pour la qualité de nos échanges au cours des derniers mois. J’espère que nous aurons l’occasion de poursuivre nos projets communs.\n\nJe reste à votre disposition et vous prie de recevoir mes cordiales salutations.\n\nAlex Martin` } },
 { id: "thanks", title: "🙏 Un message de remerciement", en: "A thank-you message", tips: ["Remerciez dès la première phrase.", "Parlez d’un moment précis ou d’un plat.", "Faites un compliment.", "Proposez une prochaine rencontre."], tipsEn: "Say thank you first → mention a precise moment or dish → give a compliment → suggest meeting again.",
  models: { A2: "Bonjour Nadia et Steeve,\n\nMerci beaucoup pour la soirée ! C’était super.\n\nJ’ai adoré les accras et la musique. J’ai dansé le zouk pour la première fois !\n\nJe vous souhaite une très bonne année.\n\nÀ bientôt,\nAlex", B1: "Chers Nadia et Steeve,\n\nJe voulais vous remercier encore une fois pour votre accueil si chaleureux. J’ai passé un réveillon inoubliable !\n\nTout était délicieux, et je pense encore à vos accras. Mais ce que j’ai préféré, c’est le moment où Man Tine nous a appris à danser. Je n’avais jamais autant ri !\n\nLa prochaine fois, c’est à mon tour de vous recevoir. Je ne vous promets pas la même météo, mais vous aurez un bon repas.\n\nTrès belle année à toute la famille,\nAlex" } }
];
const DISCUSS = [
 { title: "🌙 Mon réveillon", grammar: "le présent et le futur proche", qs: [["Où passez-vous le 31 décembre, en général ?", "En général, je le passe chez des amis.", "En général, je le passe chez des amis, mais cette année nous allons louer une maison à la montagne."], ["Vous préférez une grande fête ou une soirée tranquille ?", "Je préfère une soirée tranquille avec ma famille.", "Avant, j’adorais les grandes fêtes. Maintenant, je préfère un bon repas avec des gens que j’aime."], ["À quelle heure vous couchez-vous ce soir-là ?", "Je me couche vers deux heures.", "J’essaie de tenir jusqu’à minuit, mais l’année dernière, je me suis endormi sur le canapé à onze heures !"], ["Est-ce que minuit est un moment important pour vous ?", "Oui, j’aime le compte à rebours.", "Oui, parce que c’est un moment où l’on pense à ceux qui ne sont pas là. Je suis toujours un peu ému."]] },
 { title: "🍽️ La table de fête", grammar: "les quantités, le pronom en", qs: [["Que mange-t-on chez vous au Nouvel An ?", "On mange du poisson et beaucoup de desserts.", "Il n’y a pas vraiment de plat traditionnel, alors chacun apporte quelque chose et on partage."], ["Quel plat francophone aimeriez-vous goûter ?", "J’aimerais goûter le poulet yassa.", "J’aimerais goûter le thiéboudiène, parce que j’adore le riz et le poisson, et qu’il est inscrit à l’Unesco."], ["Est-ce que vous mangez des choses qui portent bonheur ?", "Non, mais je veux essayer les lentilles.", "Non, mais l’idée des lentilles me plaît : c’est bon, ce n’est pas cher, et si en plus ça apporte de l’argent…"], ["Est-ce qu’on peut faire la fête sans alcool ?", "Oui, bien sûr. Le bissap est très bon !", "Tout à fait ! L’important, c’est l’ambiance. Il existe d’ailleurs de délicieuses boissons, comme le bissap ou le jus de goyavier."]] },
 { title: "🌍 Les traditions du monde", grammar: "comparer, demander une explication", qs: [["Quelle tradition de cette leçon préférez-vous ?", "Je préfère le bain démarré, en Martinique.", "Ce que je préfère, c’est le bain démarré : l’idée de laisser ses soucis dans l’eau est très poétique."], ["Le Nouvel An dans votre pays : c’est comment ?", "On regarde le feu d’artifice et on chante.", "Chez nous, c’est plus simple qu’en France : on sort avec des amis, on compte ensemble et on chante au milieu de la rue."], ["Préférez-vous fêter le Nouvel An au soleil ou dans la neige ?", "Au soleil ! Je n’aime pas le froid.", "Dans la neige, sans hésiter ! Je trouve que le froid rend le chocolat chaud encore meilleur."], ["Pourquoi les traditions sont-elles importantes ?", "Parce que la famille est ensemble.", "Parce qu’elles relient les générations. Quand je prépare la recette de ma grand-mère, j’ai l’impression qu’elle est avec nous."]] },
 { title: "🍀 La chance et les superstitions", grammar: "si + présent", qs: [["Qu’est-ce qui porte bonheur dans votre pays ?", "Un trèfle à quatre feuilles porte bonheur.", "Chez moi, si on trouve un trèfle à quatre feuilles, on le garde dans un livre toute l’année."], ["Avez-vous un objet porte-bonheur ?", "Oui, j’ai une vieille pièce dans mon sac.", "Oui, je garde toujours une petite pierre que ma fille a trouvée sur une plage. Je sais que c’est idiot, mais elle me rassure."], ["Croyez-vous aux horoscopes ?", "Non, mais je les lis pour rire.", "Je n’y crois pas du tout, et pourtant je les lis chaque semaine. S’ils sont bons, je suis content ; s’ils sont mauvais, je les oublie !"], ["La chance existe-t-elle vraiment ?", "Oui, un peu. Mais il faut travailler aussi.", "Je crois que la chance sourit à ceux qui essaient. Si on reste chez soi, il n’arrive jamais rien !"]] },
 { title: "📸 L’année qui se termine", grammar: "le passé composé", qs: [["Quel a été votre meilleur moment de l’année ?", "Je suis allé en vacances avec mes enfants.", "Mon meilleur moment, c’est quand toute la famille s’est retrouvée pour les quatre-vingts ans de mon père."], ["Qu’avez-vous appris cette année ?", "J’ai appris à faire du pain.", "J’ai appris à dire non ! C’est la chose la plus difficile et la plus utile que j’aie faite cette année."], ["Qui avez-vous rencontré ?", "J’ai rencontré de nouveaux voisins.", "J’ai rencontré une voisine sénégalaise qui m’a appris à cuisiner le yassa. Nous sommes devenues amies."], ["Qu’est-ce qui vous a fait rire ?", "Mon chien a mangé le gâteau !", "Le jour de mon anniversaire, mon chien a mangé le gâteau juste avant l’arrivée des invités. On a fini à la pizzeria !"]] },
 { title: "🎯 Les bonnes résolutions", grammar: "verbes + à / de", qs: [["Prenez-vous de bonnes résolutions ?", "Oui, mais je ne les tiens pas !", "J’en prends chaque année, et en général je les abandonne vers le 15 janvier. Cette fois, j’en ai choisi une seule."], ["Que voulez-vous commencer à faire ?", "Je veux commencer à nager.", "Je voudrais commencer à courir, mais doucement : deux fois par semaine, avec une amie, pour rester motivé."], ["Que voulez-vous arrêter de faire ?", "Je veux arrêter de manger devant la télé.", "J’aimerais arrêter de regarder mon téléphone avant de dormir. Je vais le laisser dans la cuisine le soir."], ["Quel conseil donnez-vous à quelqu’un qui veut changer ?", "Il faut commencer petit.", "Il devrait choisir un petit objectif, en parler à un ami et se féliciter à chaque étape."]] }
];

/* ---------------------------------------------------------
   7. LES JEUX : les données
   --------------------------------------------------------- */
const CHIMES = [
 ["Comment s’appelle aussi le 31 décembre ?", ["la Saint-Sylvestre", "la Saint-Valentin", "la Toussaint"], "Le 31 décembre est le jour de saint Sylvestre."],
 ["Que veut dire « trinquer » ?", ["toucher le verre des autres avec son verre", "manger très vite", "tomber dans la piscine"], "On trinque, puis on dit « Santé ! »."],
 ["Complétez : « Le feu d’artifice ___ commencer ! »", ["va", "vas", "vont"], "le feu d’artifice = il → va"],
 ["Quelle plante accroche-t-on au plafond ?", ["le gui", "le basilic", "la tulipe"], "On s’embrasse sous le gui."],
 ["Dans quelle île mange-t-on des lentilles pour avoir de la chance ?", ["à La Réunion", "en Islande", "à Malte"], "Les lentilles apportent de l’argent !"],
 ["Quel jour a lieu le grand carnaval du Cap ?", ["le 2 janvier", "le 25 décembre", "le 14 juillet"], "On l’appelle « Tweede Nuwe Jaar » : le deuxième Nouvel An."],
 ["Complétez : « Je vous ___ une bonne année. »", ["souhaite", "souhaites", "désire de"], "je souhaite"],
 ["Qu’est-ce que la dringuelle ?", ["de l’argent de poche, en Belgique", "une danse", "un fromage"], "Les enfants la reçoivent après leur lettre."],
 ["Que regarde-t-on au Québec le 31 décembre ?", ["le Bye Bye", "le Tour de France", "l’Eurovision"], "Une émission drôle sur l’année passée."],
 ["Le contraire de « porter bonheur », c’est…", ["porter malheur", "porter un manteau", "apporter le bonheur"], "Bonheur ≠ malheur."],
 ["Complétez : « Si je trouve la fève, je ___ le roi. »", ["serai", "suis été", "serais-je"], "si + présent → futur"],
 ["À minuit, combien de coups sonnent ?", ["douze", "deux", "vingt-quatre"], "Un coup pour chaque heure : douze !"]
];
const SORT_FOODS = { re: ["des bonbons piment", "du rougail saucisses", "des letchis"], pa: ["des huîtres", "du foie gras", "du chapon"], br: ["des croquettes aux crevettes", "des gaufrettes", "des pralines"], dk: ["du bissap", "du poulet yassa", "du thiéboudiène"], mq: ["des accras de morue", "du boudin créole", "du blanc-manger coco"], qc: ["de la tourtière", "du sucre à la crème", "des patates pilées"] };
const POPPERS = [["Vous allez rencontrer quelqu’un de très important.", "Décrivez votre meilleur ami en cinq phrases."], ["Vous allez voyager dans un pays où l’on parle français.", "Quel pays francophone voulez-vous visiter ? Pourquoi ?"], ["Vous trouverez de l’argent dans une vieille poche.", "Que faites-vous avec cent euros ? Donnez trois idées."], ["Vous apprendrez à danser le séga.", "Parlez d’une musique qui vous rend heureux."], ["Un animal va entrer dans votre vie.", "Chien ou chat ? Donnez trois raisons."], ["Vous dormirez mieux que l’année dernière.", "Racontez votre soirée idéale à la maison."], ["Vous trouverez la fève dans la galette !", "Vous êtes roi ou reine : donnez trois ordres !"], ["Vous parlerez français avec beaucoup de confiance.", "Présentez-vous en trente secondes, sans vous arrêter."], ["Vous recevrez une lettre surprise.", "À qui aimeriez-vous écrire ? Que diriez-vous ?"], ["Vous mangerez le meilleur repas de votre vie.", "Expliquez votre recette préférée."], ["Vous changerez quelque chose dans votre maison.", "Décrivez votre pièce préférée."], ["Vous rirez au moins une fois par jour.", "Racontez quelque chose de drôle."]];
const TRUE_FALSE = [["Le Nouvel An est en été à La Réunion.", true], ["À Québec, il fait plus chaud qu’à Dakar en décembre.", false], ["Les Boucans de la baie ont lieu en Martinique.", true], ["« Nonante » veut dire quatre-vingt-dix.", true], ["Le mbalax est un gâteau.", false], ["Les bonbons piment sont sucrés.", false], ["Le 1er janvier est un jour férié en France.", true], ["La soupe joumou vient du Japon.", false], ["En Espagne, on mange douze grains de raisin à minuit.", true], ["Le rigodon est une danse.", true], ["On trouve une fève dans la tourtière.", false], ["En France, on peut souhaiter la bonne année jusqu’à la fin de janvier.", true], ["L’Atomium a neuf boules.", true], ["Une tuque est une paire de chaussures.", false], ["Le carnaval du 2 janvier a lieu au Cap.", true], ["Le bissap est fait avec des fleurs d’hibiscus.", true]];
const SCRAMBLE_WORDS = [["ballon", "a balloon", "un"], ["minuit", "midnight", ""], ["bougie", "a candle", "une"], ["foule", "a crowd", "la"], ["janvier", "January", ""], ["fève", "a cake charm", "la"], ["galette", "a flat round cake", "une"], ["santé", "health", "la"], ["bonheur", "happiness", "le"], ["pétard", "a firecracker", "un"], ["paillettes", "glitter, sequins", "des"], ["huîtres", "oysters", "des"], ["invité", "a guest", "un"], ["chance", "luck", "la"], ["musique", "music", "la"], ["tambour", "a drum", "un"], ["écharpe", "a scarf", "une"], ["promesse", "a promise", "une"], ["vœux", "wishes", "les"], ["réveillon", "New Year’s Eve party", "le"]];
const BALL_WORDS = [["RÉVEILLON", "Le grand repas du 31 décembre."], ["FEU D ARTIFICE", "Des lumières dans le ciel."], ["COMPTE À REBOURS", "Dix, neuf, huit, sept…"], ["CONFETTIS", "De petits papiers de toutes les couleurs."], ["GALETTE DES ROIS", "On y cache une fève."], ["RÉSOLUTION", "Une promesse de janvier."], ["BONNE ANNÉE", "On le dit à minuit."], ["TOURTIÈRE", "Une tarte à la viande du Québec."], ["LENTILLES", "À La Réunion, elles portent chance."], ["TERANGA", "L’art d’accueillir, au Sénégal."], ["BAIN DÉMARRÉ", "Une tradition de janvier en Martinique."], ["NUIT BLANCHE", "Une nuit sans dormir."], ["DRINGUELLE", "L’argent de poche des enfants belges."], ["ÉTRENNES", "Un petit cadeau d’argent au Nouvel An."]];
const WS_WORDS = ["MINUIT", "BALLON", "CONFETTIS", "GALETTE", "SANTÉ", "BONHEUR", "FOULE", "BOUGIE", "PÉTARD", "GUI", "DANSER", "VŒUX"].map(w => w.replace("Œ", "OE"));
const POP_SETS = [
 { name: "décorations", ok: ["un ballon", "une guirlande", "le gui", "un serpentin", "des confettis", "une bougie", "des paillettes", "une boule à facettes", "des cotillons", "des fleurs"], no: ["une huître", "le bus", "la pluie", "un oncle", "la grasse matinée", "le fromage"] },
 { name: "mots au féminin (avec « une »)", ok: ["fête", "bougie", "nuit", "robe", "fève", "danse", "chanson", "galette", "année", "promesse"], no: ["ballon", "repas", "verre", "manteau", "toast", "cadeau"] },
 { name: "vœux", ok: ["Bonne santé !", "Bonne année !", "Meilleurs vœux !", "Beaucoup de bonheur !", "Bon réveillon !", "Pareillement !", "Belle année !", "Joie et réussite !", "Bonnes fêtes !", "À vous aussi !"], no: ["Au secours !", "Quelle heure est-il ?", "J’ai froid !", "C’est cassé !", "Où est le taxi ?", "Pas de sel !"] },
 { name: "choses à manger", ok: ["un accra", "la tourtière", "une gaufrette", "le chapon", "des lentilles", "le yassa", "un letchi", "la raclette", "une praline", "l’igname"], no: ["le zouk", "une tuque", "le séga", "un pétard", "la foule", "un tambour"] },
 { name: "participes passés", ok: ["dansé", "bu", "pris", "fait", "vu", "mangé", "ri", "mis", "allé", "eu"], no: ["danser", "boire", "prendre", "nous faisons", "tu vois", "allez"] }
];
const QUIZ_SHOW = [
 { cat: "📚 Mots", qs: [["Comment dit-on “fireworks” en français ?", "un feu d’artifice"], ["Citez trois décorations de fête.", "par exemple : des ballons, une guirlande, des confettis, des serpentins…"], ["Quel est le contraire de « s’amuser » ?", "s’ennuyer"], ["Quelle est la différence entre « apporter » et « amener » ?", "On apporte une chose ; on amène une personne."], ["Que veut dire « faire une nuit blanche » ?", "ne pas dormir de la nuit"]] },
 { cat: "🌍 Lieux", qs: [["Où peut-on voir l’Atomium ?", "à Bruxelles"], ["Dans quelle ville fête-t-on minuit en premier : Dakar ou Paris ?", "à Paris, une heure avant Dakar"], ["Dans quel océan se trouve La Réunion ?", "dans l’océan Indien"], ["Où danse-t-on autour de la fontaine de Tourny ?", "à Québec"], ["Citez trois territoires français d’outre-mer.", "par exemple : la Martinique, la Guadeloupe, La Réunion, la Guyane, Mayotte, la Nouvelle-Calédonie, la Polynésie française"]] },
 { cat: "🍽️ Cuisine", qs: [["Avec quelle fleur prépare-t-on le bissap ?", "l’hibiscus"], ["Qu’est-ce qu’on cache dans la galette des rois ?", "une fève"], ["Quel plat québécois ressemble à une tarte à la viande ?", "la tourtière"], ["Les bonbons piment sont-ils sucrés ?", "Non ! Ce sont des beignets salés et épicés."], ["Quelle soupe mange-t-on en Haïti le 1er janvier ?", "la soupe joumou"]] },
 { cat: "✏️ Grammaire", qs: [["Complétez : Nous ___ (aller) danser.", "allons"], ["Complétez : La fête est ___ 31 décembre.", "le"], ["Quel est le participe passé de « boire » ?", "bu"], ["Corrigez : « Si je serai libre, je viendrai. »", "Si je suis libre, je viendrai."], ["Corrigez : « J’arrête fumer. »", "J’arrête de fumer."]] },
 { cat: "🍀 Traditions", qs: [["Sous quelle plante s’embrasse-t-on à minuit ?", "sous le gui"], ["Que lisent les enfants belges le 1er janvier ?", "une lettre de Nouvel An"], ["Que mange-t-on en Espagne à chaque coup de minuit ?", "un grain de raisin (douze en tout)"], ["Que fait-on pendant un bain démarré ?", "On se baigne, on se frotte avec des plantes et on laisse les problèmes de l’année passée."], ["Pourquoi le 2 janvier est-il important au Cap ?", "C’était le seul jour de repos des esclaves. Aujourd’hui, c’est un grand carnaval."]] }
];
const TABOO = [["le feu d’artifice", ["ciel", "minuit", "couleurs", "bruit"]], ["le gui", ["plante", "embrasser", "plafond", "vert"]], ["une bonne résolution", ["janvier", "promesse", "changer", "sport"]], ["le champagne", ["boire", "bulles", "verre", "vin"]], ["la galette des rois", ["gâteau", "fève", "couronne", "janvier"]], ["le compte à rebours", ["dix", "minuit", "compter", "secondes"]], ["un ballon", ["air", "rond", "gonfler", "fête"]], ["la foule", ["gens", "beaucoup", "rue", "monde"]], ["une nuit blanche", ["dormir", "matin", "fatigué", "lit"]], ["les huîtres", ["mer", "citron", "crues", "manger"]], ["la plage", ["mer", "sable", "nager", "soleil"]], ["un taxi", ["voiture", "chauffeur", "payer", "conduire"]], ["la tour Eiffel", ["Paris", "haute", "fer", "monument"]], ["le Bye Bye", ["Québec", "télévision", "rire", "émission"]], ["le bain démarré", ["Martinique", "eau", "plantes", "janvier"]], ["une tuque", ["tête", "Québec", "froid", "bonnet"]], ["un pétard", ["bruit", "exploser", "rue", "feu"]], ["la grasse matinée", ["dormir", "lit", "tard", "matin"]], ["les étrennes", ["argent", "enfants", "cadeau", "donner"]], ["un tambour", ["musique", "taper", "bruit", "instrument"]]];
const WOULD_RATHER = [["fêter minuit à la plage 🏖️", "fêter minuit dans la neige ❄️"], ["danser le séga 🌺", "danser le rigodon 🎻"], ["cuisiner pour vingt personnes 👩‍🍳", "faire la vaisselle pour vingt personnes 🧽"], ["manger douze grains de raisin en douze secondes 🍇", "manger un bonbon piment entier 🌶️"], ["porter une robe à paillettes ✨", "porter un pyjama 🛌"], ["plonger dans la mer du Nord en janvier 🌊", "rester au lit toute la journée 😴"], ["trouver la fève 👑", "recevoir les étrennes 💶"], ["voir le feu d’artifice de Paris 🗼", "voir les Boucans de la baie 🌴"], ["organiser la fête", "être invité"], ["chanter devant tout le monde 🎤", "faire un discours devant tout le monde 🗣️"], ["revivre l’année passée ⏪", "connaître l’année prochaine 🔮"], ["ne plus jamais avoir froid ☀️", "ne plus jamais avoir trop chaud ⛄"], ["fêter le Nouvel An deux fois", "ne jamais ranger après la fête"], ["passer la soirée avec cent inconnus", "passer la soirée avec trois amis"]];
const MYSTERY_ITEMS = [["🕶️", "des lunettes de soleil"], ["🎫", "un ticket de concert"], ["🔑", "des clés"], ["💄", "un rouge à lèvres"], ["🧤", "des gants"], ["📱", "un téléphone"], ["🍫", "une tablette de chocolat"], ["🩹", "un pansement"], ["🔋", "une batterie"], ["🧣", "une écharpe"], ["💶", "un billet de vingt euros"], ["🎈", "un ballon"], ["📷", "un appareil photo"], ["🩴", "des tongs"], ["🖊️", "un stylo"], ["🍬", "un bonbon"], ["🧴", "de la crème solaire"], ["🧦", "des chaussettes"], ["🎭", "un masque"], ["💊", "un médicament contre le mal de tête"]];
const ITEM_QUESTIONS = ["Est-ce que ça se mange ?", "Est-ce que c’est petit ?", "Est-ce que c’est en papier ?", "Est-ce qu’on peut le porter ?", "Est-ce qu’on l’utilise quand il fait froid ?", "Est-ce que ça coûte cher ?", "Est-ce que c’est électronique ?", "Est-ce que tout le monde en a un ?", "Est-ce qu’on l’utilise pendant une fête ?", "Est-ce que c’est utile après la fête ?", "Est-ce qu’il y en a deux ?", "Est-ce que ça peut se casser ?"];
const TWO_TRUTHS = [["À La Réunion, le Nouvel An est en été.", "À Dakar, il neige le 31 décembre.", "En Belgique, « septante » veut dire soixante-dix.", 1], ["Le Bye Bye existe depuis 1968.", "La soupe joumou est haïtienne.", "Le gui est une danse.", 2], ["L’Atomium est à Genève.", "On peut trouver une fève dans une galette.", "Le bissap est rouge.", 0], ["Les Boucans de la baie ont lieu le 30 décembre.", "À Québec, on danse le rigodon.", "À Paris, on mange la galette des rois en juillet.", 2], ["Au Japon, les cloches sonnent 108 fois.", "À Madrid, on mange douze pizzas à minuit.", "À Rio, on s’habille en blanc.", 1], ["La teranga est un poisson.", "Le thiéboudiène est inscrit à l’Unesco.", "Une tuque se porte sur la tête.", 0], ["Les étrennes sont un cadeau.", "Le shrubb contient de l’orange.", "La Martinique est dans l’océan Indien.", 2], ["Au Cap, il y a un carnaval le 2 janvier.", "Le zouk est né en Suisse.", "Les lentilles portent chance.", 1]];
const MINUTE_TOPICS = ["Mon meilleur réveillon", "Mon pire réveillon", "Une tradition que j’aime dans cette leçon", "Le Nouvel An dans mon pays", "Pourquoi les résolutions ne durent pas", "Ma chanson préférée pour danser", "Un plat que je sais cuisiner", "L’année qui se termine", "Mes projets pour cette année", "Un invité étrange", "Si j’étais minuit…", "Fêter dehors ou à la maison ?", "Mon voyage idéal dans un pays francophone", "La meilleure façon de passer le 1er janvier"];
const TEN_SEC = ["Dites cinq choses à manger à une fête.", "Dites quatre pays où l’on parle français.", "Dites cinq verbes au passé composé.", "Comptez de vingt à dix, à l’envers.", "Dites quatre vêtements d’hiver.", "Dites trois vœux de Nouvel An.", "Dites cinq décorations.", "Dites quatre moyens de transport.", "Dites trois choses qui portent bonheur.", "Dites cinq mois de l’année.", "Dites trois questions pour faire connaissance.", "Dites quatre choses à mettre dans un sac.", "Dites trois traditions de cette leçon.", "Dites quatre desserts.", "Dites trois phrases pour partir poliment."];
const ROLE_CARDS = [
 { s: "📞 Une invitation difficile", a: "Vous invitez B à votre réveillon. B hésite : trouvez trois arguments pour le ou la convaincre !", b: "Vous êtes très fatigué(e). Vous voulez rester à la maison, mais vous ne voulez pas vexer votre ami(e).", m: { A2: "– Tu viens chez moi le 31 ?\n– Merci, mais je suis très fatigué.\n– On mange bien, il y a de la musique et tu peux dormir ici !\n– D’accord, je viens, mais je pars à minuit et quart.", B1: "– Allez, viens ! Tu ne vas pas rester tout seul le 31 !\n– C’est adorable, mais j’ai travaillé toute la semaine et je rêve de mon lit.\n– Justement ! Tu n’as rien à préparer, je m’occupe de tout. Et si tu es fatigué, il y a une chambre pour toi.\n– Bon, tu m’as convaincu. Mais je te préviens, je risque de m’endormir avant minuit !" } },
 { s: "🍽️ Un plat inconnu", a: "Vous recevez B. Vous avez préparé un plat de votre région. Expliquez ce qu’il y a dedans et invitez B à goûter.", b: "Vous ne connaissez pas ce plat et vous avez une allergie. Posez des questions, puis goûtez… ou refusez poliment.", m: { A2: "– Tu veux goûter la tourtière ?\n– Qu’est-ce qu’il y a dedans ?\n– Du porc, des oignons et des épices.\n– Il y a des noix ? Je suis allergique.\n– Non, pas de noix !\n– Alors oui, volontiers !", B1: "– Je t’ai fait une spécialité de chez moi : de la tourtière.\n– Ça sent très bon ! C’est quoi, exactement ?\n– C’est une tarte salée, avec du porc et un mélange d’épices. C’est la recette de ma grand-mère.\n– Est-ce que tu sais s’il y a des noix ? J’y suis allergique.\n– Aucune, tu peux y aller.\n– Dans ce cas, j’en prends une grosse part !" } },
 { s: "🚕 Pas de taxi !", a: "Il est deux heures du matin et vous ne trouvez pas de taxi. Appelez B et demandez de l’aide.", b: "A vous appelle au milieu de la nuit ! Posez des questions et proposez deux solutions.", m: { A2: "– Allô ? Je suis désolé, il est tard. Je ne trouve pas de taxi !\n– Tu es où ?\n– Place de la gare.\n– Prends le métro, il est gratuit cette nuit. Ou viens dormir chez moi !", B1: "– Excuse-moi de t’appeler si tard, mais je suis coincé en ville : il n’y a plus un seul taxi.\n– Ne t’inquiète pas, je ne dormais pas. Tu es loin du métro ?\n– À dix minutes à pied, je crois.\n– Alors vas-y, il roule toute la nuit. Sinon, viens chez moi, je te prépare le canapé.\n– Tu me sauves la vie, merci !" } },
 { s: "🔊 Trop de bruit", a: "Votre fête est très bruyante. Votre voisin(e) sonne à la porte. Excusez-vous et trouvez une solution.", b: "Il est une heure du matin et votre bébé pleure. Allez voir A et demandez poliment de baisser le son.", m: { A2: "– Bonsoir. Excusez-moi, la musique est très forte. Mon bébé ne dort pas.\n– Oh, je suis désolé ! Je vais baisser le son.\n– Merci beaucoup. Et bonne année !\n– Bonne année ! Vous voulez du gâteau ?", B1: "– Bonsoir, je suis désolée de vous déranger pendant votre fête, mais mon bébé n’arrive pas à s’endormir.\n– C’est à moi de m’excuser ! On ne s’est pas rendu compte du bruit. On va baisser la musique et fermer les fenêtres.\n– C’est très gentil, merci.\n– Attendez, prenez au moins une part de bûche ! Et bonne année à vous et à votre petit." } },
 { s: "🎯 Le coach de résolutions", a: "Vous voulez changer trois choses dans votre vie. Expliquez vos problèmes à votre coach.", b: "Vous êtes coach. Donnez des conseils avec « vous devriez », « il faut » et l’impératif.", m: { A2: "– Je veux faire du sport, mais je n’ai pas le temps.\n– Vous devriez marcher vingt minutes par jour.\n– Et quand il pleut ?\n– Prenez un parapluie !", B1: "– Chaque année, je m’inscris à la salle de sport et j’abandonne en février.\n– C’est très courant ! Vous devriez commencer par un objectif plus petit.\n– Par exemple ?\n– Marchez vingt minutes après le déjeuner. Il faut que ce soit facile, sinon vous arrêterez.\n– Et si je n’ai pas envie ?\n– Demandez à un collègue de venir avec vous." } },
 { s: "❓ « C’est quoi, cette fête ? »", a: "Vous venez de La Réunion, de Martinique, du Québec, de Belgique ou du Sénégal. Expliquez une tradition de votre région, sans dire son nom.", b: "Posez des questions pour comprendre la tradition. Ensuite, devinez son nom !", m: { A2: "– Chez nous, en janvier, on va à la mer avec des plantes.\n– Pourquoi ?\n– Pour laisser les problèmes de l’année passée.\n– Ah, c’est le bain démarré !", B1: "– Chez nous, le 31 au soir, toute la famille se met devant la télévision.\n– Pour regarder un film ?\n– Non, une émission qui se moque de tout ce qui s’est passé pendant l’année.\n– Et ça existe depuis longtemps ?\n– Depuis 1968 ! C’est presque sacré.\n– Je sais, c’est le Bye Bye ! Tu es québécois !" } }
];
const SURVEY_Q = [["Le cours était clair et bien organisé.", "The lesson was clear and well organised."], ["Le vocabulaire et la grammaire étaient utiles.", "The vocabulary and grammar were useful."], ["Les exercices m’ont aidé(e) à pratiquer.", "The exercises helped me practise."], ["J’ai aimé les jeux.", "I enjoyed the games."], ["Je me sens plus à l’aise pour parler du Nouvel An en français.", "I feel more confident talking about New Year in French."]];

/* ---------------------------------------------------------
   8. « C’EST QUOI ? » : toutes les fêtes et tous les mots de culture
   Chaque mot trouvé dans la leçon devient cliquable, avec une explication et un lien.
   { i: icône, t: titre, g: groupe, v: mots à repérer, fr, en, u: lien }
   Pour ajouter une explication, copiez une ligne et changez-la.
   --------------------------------------------------------- */
const wiki = p => "https://fr.wikipedia.org/wiki/" + encodeURI(p);
const wikiSearch = q => "https://fr.wikipedia.org/w/index.php?search=" + encodeURIComponent(q);
const INFO_GROUPS = [["fr", "🥖 En France métropolitaine"], ["om", "🌴 Dans l’outre-mer"], ["be", "🍟 En Belgique et en Suisse"], ["sn", "🥁 Au Sénégal et en Côte d’Ivoire"], ["qc", "🍁 Au Québec"], ["ww", "🌐 Dans le reste du monde"]];
const INFO = [
 { i: "🌙", t: "Le réveillon", g: "fr", v: ["réveillon", "réveillons", "Saint-Sylvestre"], fr: "C’est le grand repas que l’on fait tard le soir, le 24 décembre (Noël) ou le 31 décembre (Nouvel An). Le 31 décembre s’appelle aussi la Saint-Sylvestre, parce que c’est le jour de saint Sylvestre.", en: "The late-night festive meal on December 24th or 31st. December 31st is also called la Saint-Sylvestre, after Saint Sylvester.", u: wiki("Réveillon_de_la_Saint-Sylvestre") },
 { i: "🌿", t: "Le gui", g: "fr", v: ["gui"], fr: "Le gui est une plante qui pousse sur les arbres. On en accroche une branche au plafond. S’embrasser dessous à minuit porte bonheur. La tradition viendrait des druides gaulois.", en: "Mistletoe. Kissing under it at midnight brings good luck. The custom is said to come from the druids of ancient Gaul.", u: "https://www.1001salles.com/blog/article/2784/nouvel-an-en-france-d-ou-viennent-les-traditions-du-31-decembre" },
 { i: "🎩", t: "Les cotillons", g: "fr", v: ["cotillons", "langue de belle-mère", "langues de belle-mère", "serpentins", "serpentin"], fr: "Ce sont les petits accessoires de fête : chapeaux en carton, confettis, serpentins, sifflets en papier (les « langues de belle-mère »). À l’origine, le cotillon était une danse de fin de bal.", en: "Party favours: paper hats, confetti, streamers and party blowers. The word originally meant a dance at the end of a ball.", u: wiki("Cotillon") },
 { i: "💶", t: "Les étrennes", g: "fr", v: ["étrennes"], fr: "Un petit cadeau ou un peu d’argent que l’on donne au Nouvel An : aux enfants, au facteur, au gardien de l’immeuble… Le mot vient de Strena, une déesse romaine.", en: "A small gift or some money given at New Year to children, the postman, the caretaker… The word comes from Strena, a Roman goddess.", u: wiki("Étrennes") },
 { i: "👑", t: "La galette des rois et la fève", g: "fr", v: ["galette des rois", "galettes des rois", "fève", "galette"], fr: "Un gâteau que l’on mange en janvier, autour de l’Épiphanie (le 6 janvier). On cache dedans une fève : un petit objet en porcelaine. La personne qui la trouve devient le roi ou la reine et porte une couronne.", en: "A cake eaten in January, around Epiphany (January 6th). A small china charm, la fève, is hidden inside: whoever finds it is king or queen and wears the paper crown.", u: "https://www.rtbf.be/article/au-fait-d-ou-vient-la-tradition-de-la-galette-des-rois-9803764" },
 { i: "📺", t: "Les vœux du président", g: "fr", v: ["vœux du président"], fr: "Le 31 décembre à 20 heures, le président de la République parle aux Français à la télévision. Il fait le bilan de l’année et présente ses vœux.", en: "On December 31st at 8 pm, the French president speaks to the nation on TV.", u: wiki("Réveillon_de_la_Saint-Sylvestre") },
 { i: "🎆", t: "Le 31 sur les Champs-Élysées", g: "fr", v: ["Champs-Élysées", "Arc de Triomphe"], fr: "La grande avenue de Paris. Le soir du 31, des images géantes sont projetées sur l’Arc de Triomphe, puis un feu d’artifice éclate à minuit. C’est gratuit, mais les sacs sont contrôlés.", en: "Paris’s most famous avenue. On December 31st there is a light show on the Arc de Triomphe and fireworks at midnight. It’s free, but bags are checked.", u: "https://www.paris.fr/evenements/le-feu-d-artifice-du-31-sur-les-champs-elysees-129226" },
 { i: "😘", t: "La bise", g: "fr", v: ["la bise", "bises"], fr: "Un petit baiser sur la joue pour dire bonjour ou bonne année. Deux, trois ou quatre bises : cela dépend de la région ! Dans une lettre, « Bises » veut dire « je t’embrasse ».", en: "A light kiss on the cheek to say hello or Happy New Year. Two, three or four, depending on the region! At the end of a message, “Bises” means “love”.", u: wikiSearch("faire la bise") },
 { i: "🍞", t: "Le foie gras", g: "fr", v: ["foie gras"], fr: "Une spécialité faite avec le foie d’un canard ou d’une oie. C’est cher et très riche. Certaines personnes n’en mangent pas, pour protéger les animaux.", en: "A rich delicacy made from duck or goose liver. Some people don’t eat it, for animal welfare reasons.", u: wikiSearch("foie gras") },
 { i: "🍗", t: "Le chapon", g: "fr", v: ["chapon"], fr: "Une grosse volaille (un coq) à la viande très tendre. On la mange pour les fêtes, comme la dinde.", en: "Capon: a large, very tender cockerel eaten on special occasions, like turkey.", u: wikiSearch("chapon volaille") },
 { i: "🥔", t: "Le gratin dauphinois", g: "fr", v: ["gratin dauphinois"], fr: "Des pommes de terre en tranches, cuites au four avec de la crème. Le plat vient du Dauphiné, une région des Alpes.", en: "Sliced potatoes baked in cream, from the Dauphiné region in the Alps.", u: wikiSearch("gratin dauphinois") },
 { i: "🍫", t: "La bûche", g: "fr", v: ["bûche glacée", "bûche"], fr: "Un dessert en forme de morceau de bois. On en mange à Noël, et souvent aussi au Nouvel An. Glacée, elle est faite avec de la glace.", en: "A log-shaped dessert eaten at Christmas and often at New Year too. The frozen version is made of ice cream.", u: wikiSearch("bûche de Noël") },
 { i: "💌", t: "Les vœux de janvier", g: "fr", v: ["meilleurs vœux", "cartes de vœux", "carte de vœux"], fr: "En France, on souhaite la bonne année pendant tout le mois de janvier, jusqu’au 31. Au bureau, on écrit « Meilleurs vœux » ; en famille, on dit surtout « Bonne année, bonne santé ! ».", en: "In France, people exchange New Year wishes all through January, until the 31st. “Meilleurs vœux” is more formal.", u: "https://www.24matins.fr/quand-est-il-trop-tard-pour-souhaiter-la-bonne-annee-tradition-et-usage-nous-repondent-1385522" },

 { i: "🎆", t: "Les Boucans de la baie", g: "om", v: ["Boucans de la baie"], fr: "Un très grand feu d’artifice sur la baie de Fort-de-France, en Martinique. Il a lieu le 30 décembre, la veille du réveillon, après un après-midi de musique et de stands créoles. « Faire du boucan » veut dire « faire beaucoup de bruit ».", en: "A huge, free firework display over the bay of Fort-de-France, Martinique, on December 30th, after an afternoon of music and Creole food stalls. “Faire du boucan” means to make a racket.", u: "https://outremers360.com/bassin-atlantique-appli/ribote-culturelle-et-gastronomique-feu-dartifice-et-prestations-musicales-au-menu-de-la-27eme-edition-des-boucans-de-la-baie-de-fort-de-france-pour-finir-en-beaute-lannee-2026" },
 { i: "🛁", t: "Le bain démarré", g: "om", v: ["bain démarré"], fr: "Une tradition de Martinique, dans les premiers jours de janvier. On se baigne dans la mer, dans une rivière ou à la maison, et on se frotte avec des plantes. On laisse dans l’eau les problèmes de l’année passée.", en: "A Martinican tradition in early January: people bathe in the sea, a river or at home, rubbing themselves with plants, to wash away last year’s troubles and start afresh.", u: "https://rci.fm/martinique/infos/Culture/Le-bain-demarre-en-Martinique-une-tradition-qui-se-modernise" },
 { i: "🎶", t: "Le zouk", g: "om", v: ["zouk", "Kassav’"], fr: "Une musique et une danse nées aux Antilles françaises vers 1980, avec le groupe Kassav’. On la danse à deux.", en: "Music and dance from the French Caribbean, born around 1980 with the band Kassav’. It is danced in couples.", u: wiki("Zouk") },
 { i: "🍊", t: "Le shrubb", g: "om", v: ["shrubb"], fr: "Une liqueur antillaise des fêtes de fin d’année : du rhum dans lequel on a laissé des écorces d’orange, avec du sucre et des épices.", en: "A Caribbean festive liqueur: rum infused with orange peel, sugar and spices.", u: wiki("Shrubb") },
 { i: "🌭", t: "Le boudin créole", g: "om", v: ["boudin créole", "boudin"], fr: "Une petite saucisse noire faite avec du sang de porc, du pain, des herbes et du piment. C’est la star des fêtes aux Antilles.", en: "A small, spicy black pudding (blood sausage) eaten at every party in the French Caribbean.", u: wiki("Boudin_créole") },
 { i: "🧆", t: "Les accras de morue", g: "om", v: ["accras de morue", "accras", "accra"], fr: "De petits beignets frits, à la morue (un poisson séché et salé), avec des herbes et du piment. On les mange à l’apéritif. On écrit aussi « acras ».", en: "Small fried salt-cod fritters with herbs and chilli, eaten as a starter or snack.", u: "https://www.routard.com/fr/mag/dossier/a/recette-des-acras-de-morue" },
 { i: "🍠", t: "L’igname et les pois d’Angole", g: "om", v: ["igname", "ignames", "pois d’Angole"], fr: "L’igname est un gros légume blanc qui pousse sous la terre. Les pois d’Angole sont de petits pois verts. En Martinique, on les sert ensemble avec le porc, à Noël et au Nouvel An.", en: "Yam (a large white root vegetable) and pigeon peas, served with pork over the festive season in Martinique.", u: "https://www.aircaraibes.com/gastronomie-martinique" },
 { i: "🥥", t: "Le blanc-manger coco", g: "om", v: ["blanc-manger coco"], fr: "Un dessert antillais blanc et doux, au lait de coco. Il ressemble un peu à la panna cotta.", en: "A soft white coconut-milk pudding from the French Caribbean, a little like panna cotta.", u: wikiSearch("blanc-manger coco") },
 { i: "🧨", t: "Les pétards du Nouvel An à La Réunion", g: "om", v: ["pétards", "pétard"], fr: "À La Réunion, on fait éclater des pétards à minuit. L’idée vient de Chine : le bruit chasse les mauvais esprits. Attention, leur vente et leur usage sont réglementés, parce qu’ils sont dangereux.", en: "Firecrackers. In Réunion people set them off at midnight; the Chinese-inspired idea is that the noise scares off evil spirits. Their sale and use are regulated because they are dangerous.", u: "https://www.jumbocar.com/fr-FR/reunion/blog/culture-traditions/nouvel-an" },
 { i: "🫘", t: "Les lentilles porte-bonheur", g: "om", v: ["lentilles"], fr: "À La Réunion, on mange des lentilles au Nouvel An. Elles ont la forme de petites pièces : elles attirent l’argent et la chance.", en: "Lentils eaten in Réunion at New Year for luck and money: they look like little coins.", u: "https://www.jumbocar.com/fr-FR/reunion/blog/culture-traditions/nouvel-an" },
 { i: "🪙", t: "Le ti-katsou", g: "om", v: ["ti-katsou"], fr: "Une petite pièce que les enfants réunionnais reçoivent le 1er janvier quand ils vont souhaiter la bonne année aux personnes âgées. C’est l’équivalent des étrennes.", en: "A small coin given to children in Réunion on January 1st when they visit their elders.", u: "https://www.jumbocar.com/fr-FR/reunion/blog/culture-traditions/nouvel-an" },
 { i: "👵🏽", t: "Les gramounes", g: "om", v: ["gramounes", "gramoune", "Mémé"], fr: "En créole réunionnais, un « gramoune » est une personne âgée. Le 1er janvier, on va d’abord saluer les gramounes : c’est une marque de respect. « Mémé » et « Mamie » veulent dire « grand-mère ».", en: "“Gramoune” is Réunion Creole for an elderly person. On January 1st, families visit them first, as a mark of respect. “Mémé” means Granny.", u: "https://freedom.fr/nouvel-an-lontan-a-la-reunion-quand-toute-lile-se-souhaitait-la-bonne-annee-ces-traditions-qui-nous-manquent-aujourdhui/" },
 { i: "🎵", t: "Le séga", g: "om", v: ["séga"], fr: "Une musique et une danse joyeuses de l’océan Indien : La Réunion, l’île Maurice, les Seychelles. On danse avec les hanches, sans se toucher.", en: "A joyful music and dance from the Indian Ocean islands (Réunion, Mauritius, Seychelles).", u: wiki("Séga") },
 { i: "🥁", t: "Le maloya", g: "om", v: ["maloya"], fr: "La musique traditionnelle des esclaves de La Réunion, avec des tambours et des chants. Elle est inscrite au patrimoine de l’Unesco.", en: "Traditional music of Réunion’s enslaved people, with drums and singing; it is on UNESCO’s heritage list.", u: wiki("Maloya") },
 { i: "🍛", t: "Le cari", g: "om", v: ["cari"], fr: "Le plat principal de La Réunion : de la viande ou du poisson cuit avec des oignons, des tomates et du curcuma. On le mange avec du riz, des « grains » (lentilles ou haricots) et un rougail.", en: "Réunion’s main dish: meat or fish cooked with onions, tomatoes and turmeric, eaten with rice, pulses and a spicy side called rougail.", u: wiki("Cuisine_réunionnaise") },
 { i: "🌶️", t: "Le rougail", g: "om", v: ["rougail saucisses", "rougail"], fr: "Le mot a deux sens : une petite sauce froide et piquante, ou un plat chaud, comme le rougail saucisses (des saucisses dans une sauce tomate épicée).", en: "Either a cold spicy relish or a hot dish, such as rougail saucisses (sausages in spicy tomato sauce).", u: wiki("Rougail_saucisse") },
 { i: "🌶️", t: "Les bonbons piment", g: "om", v: ["bonbons piment", "bonbon piment"], fr: "Attention, ce ne sont pas des bonbons ! Ce sont de petits beignets épicés faits avec des pois. On les mange à l’apéritif à La Réunion.", en: "Not sweets at all! Small spicy fritters made from pulses, eaten as a snack in Réunion.", u: wiki("Bonbon_piment") },
 { i: "🥟", t: "Les samoussas", g: "om", v: ["samoussas"], fr: "De petits triangles frits, garnis de viande, de poisson, de fromage ou de légumes. Ils viennent d’Inde et sont très populaires à La Réunion.", en: "Samosas. They came from India and are hugely popular in Réunion.", u: wiki("Cuisine_réunionnaise") },
 { i: "🥧", t: "Le pâté créole", g: "om", v: ["pâté créole"], fr: "Une tourte réunionnaise des fêtes, à la viande de porc ou à la papaye. La pâte est un peu sucrée.", en: "A festive pie from Réunion, filled with pork or papaya, in slightly sweet pastry.", u: "https://www.jumbocar.com/fr-FR/reunion/blog/culture-traditions/nouvel-an" },
 { i: "🔴", t: "Les letchis", g: "om", v: ["letchis", "letchi"], fr: "Des fruits à la peau rouge et à la chair blanche, très sucrés. À La Réunion, la saison des letchis tombe juste à Noël et au Nouvel An. En métropole, on écrit aussi « litchis ».", en: "Lychees. In Réunion they are in season exactly at Christmas and New Year.", u: wikiSearch("litchi fruit") },
 { i: "🌲", t: "Les filaos", g: "om", v: ["filaos"], fr: "De grands arbres fins qui poussent au bord des plages de La Réunion. Leur ombre est parfaite pour un pique-nique.", en: "Tall, feathery trees (casuarinas) along Réunion’s beaches: perfect shade for a picnic.", u: wikiSearch("filao arbre") },
 { i: "🏡", t: "La varangue", g: "om", v: ["varangue"], fr: "La terrasse couverte d’une maison créole. On y mange, on y discute et on y fait la sieste.", en: "The covered veranda of a Creole house.", u: wikiSearch("varangue architecture créole") },

 { i: "⚛️", t: "L’Atomium", g: "be", v: ["Atomium"], fr: "Un monument de Bruxelles, haut de 102 mètres, construit en 1958. Ses neuf boules représentent un cristal de fer agrandi 165 milliards de fois. Le 31 décembre, on y tire un feu d’artifice.", en: "A 102-metre Brussels landmark built in 1958: nine spheres representing an iron crystal magnified 165 billion times. Fireworks are launched there on December 31st.", u: "https://bx1.be/categories/news/nouvel-an-a-bruxelles-horaires-acces-transports-parkings-tout-savoir-sur-le-feu-dartifice-a-latomium/" },
 { i: "💌", t: "Les lettres de Nouvel An", g: "be", v: ["lettres de Nouvel An", "lettre de Nouvel An", "sa lettre"], fr: "En Belgique, surtout en Flandre, les enfants écrivent une lettre à l’école. Le 1er janvier, ils la lisent à voix haute à leurs parents, à leurs grands-parents, à leur parrain et à leur marraine.", en: "In Belgium, especially in Flanders, children write a letter at school and read it aloud to their parents, grandparents and godparents on January 1st.", u: "https://www.vrt.be/vrtnws/fr/2020/01/01/la-tradition-des-lettres-de-nouvel-an-encore-bien-vivante-en-fla" },
 { i: "💶", t: "La dringuelle", g: "be", v: ["dringuelle"], fr: "Le mot belge pour l’argent de poche ou les étrennes. Les enfants en reçoivent après avoir lu leur lettre.", en: "The Belgian word for pocket money or New Year’s money, given to children after they read their letter.", u: "https://roydespagne.be/blog/traditions-nouvel-an-belgique/" },
 { i: "🧇", t: "Les gaufrettes", g: "be", v: ["gaufrettes", "gaufrette"], fr: "De petites gaufres fines et sucrées. Les familles belges en préparent des dizaines pour les visiteurs du Nouvel An.", en: "Thin, sweet little waffles that Belgian families bake by the dozen for their New Year visitors.", u: "https://roydespagne.be/blog/traditions-nouvel-an-belgique/" },
 { i: "🥬", t: "La choucroute et la pièce de monnaie", g: "be", v: ["choucroute"], fr: "À Liège, au Nouvel An, on mange du chou avec des saucisses et on met une pièce de monnaie sous son assiette. Comme ça, on ne manquera pas d’argent !", en: "In Liège, people eat sauerkraut at New Year with a coin under the plate, so they won’t be short of money.", u: "https://roydespagne.be/blog/traditions-nouvel-an-belgique/" },
 { i: "🌊", t: "Le plongeon d’Ostende", g: "be", v: ["plongeon d’Ostende"], fr: "Le premier samedi de janvier, des milliers de personnes plongent dans la mer du Nord, à Ostende. L’eau est glacée ! Cela existe depuis 1987.", en: "On the first Saturday of January, thousands of people plunge into the icy North Sea in Ostend. It has existed since 1987.", u: "https://roydespagne.be/blog/traditions-nouvel-an-belgique/" },
 { i: "🔢", t: "Septante et nonante", g: "be", v: ["septante", "nonante", "nonante-neuf"], fr: "En Belgique et en Suisse, on dit « septante » (70) et « nonante » (90). En France, on dit « soixante-dix » et « quatre-vingt-dix ». C’est plus logique en Belgique, non ?", en: "70 and 90 in Belgian and Swiss French. Much more logical than soixante-dix (60 + 10) and quatre-vingt-dix (4 × 20 + 10)!", u: wikiSearch("septante octante nonante") },
 { i: "🦐", t: "Les croquettes aux crevettes", g: "be", v: ["croquettes aux crevettes"], fr: "Une entrée belge très aimée : une pâte crémeuse avec de petites crevettes grises, frite et croustillante.", en: "A much-loved Belgian starter: creamy grey-shrimp filling in a crisp fried coating.", u: wikiSearch("croquette aux crevettes grises Belgique") },
 { i: "🍫", t: "Les pralines", g: "be", v: ["pralines", "praline"], fr: "En Belgique, une praline est un chocolat fourré. En France, une praline est une amande couverte de sucre !", en: "In Belgium, a praline is a filled chocolate. In France, it’s a sugar-coated almond!", u: wikiSearch("praline chocolat belge") },
 { i: "🧀", t: "La raclette", g: "be", v: ["raclette"], fr: "Un repas d’hiver venu de Suisse : on fait fondre du fromage et on le mange avec des pommes de terre et de la charcuterie.", en: "A winter meal from Switzerland: melted cheese with potatoes and cold meats.", u: wikiSearch("raclette fromage plat") },
 { i: "👹", t: "Les Silvesterchläuse", g: "be", v: ["Silvesterchläuse"], fr: "Dans la région d’Appenzell, en Suisse, des hommes portent des masques, de grands chapeaux et des cloches. Ils vont de ferme en ferme pour chanter et souhaiter la bonne année, le 31 décembre et le 13 janvier.", en: "In Appenzell, Switzerland, masked men with huge headdresses and bells go from farm to farm singing New Year wishes, on December 31st and again on January 13th. (The linked article is in English.)", u: "https://www.swissinfo.ch/eng/swiss-oddities/in-appenzell-a-new-year-like-no-other/92566330" },
 { i: "⛲", t: "Le réveillon de Genève", g: "be", v: ["Genève"], fr: "À Genève, la fête a lieu au bord du lac, avec des concerts gratuits et un feu d’artifice à minuit.", en: "Geneva’s party takes place beside the lake, with concerts and fireworks at midnight.", u: "https://www.geneve.com/fr/evenements/reveillon-2026-au-bord-de-leau" },

 { i: "🤲", t: "La teranga", g: "sn", v: ["teranga"], fr: "Un mot wolof qui veut dire « hospitalité ». Au Sénégal, on accueille l’invité comme un roi et on partage son repas. L’équipe nationale de football s’appelle même « les Lions de la Teranga » !", en: "A Wolof word for hospitality: guests are treated like kings and meals are shared. Senegal’s football team is even called the Lions of Teranga.", u: "https://au-senegal.com/que-signifie-reellement-la-teranga-voyage-au-coeur-d-une-valeur-qui-fait-la-reputation-du-senegal,18437.html" },
 { i: "🥁", t: "Le mbalax", g: "sn", v: ["mbalax", "sabar", "tama"], fr: "La musique la plus populaire du Sénégal, rendue célèbre par Youssou N’Dour. Le rythme vient de deux tambours : le sabar et le tama.", en: "Senegal’s most popular dance music, made famous by Youssou N’Dour, driven by the sabar and tama drums.", u: wiki("Mbalax") },
 { i: "🍗", t: "Le poulet du réveillon à Dakar", g: "sn", v: ["poulet rôti", "Poulet du réveillon"], fr: "À Dakar, tout le monde veut du poulet le soir du 31. Les marchés sont pleins, et les prix montent !", en: "In Dakar, everybody wants chicken on December 31st, so the markets are packed.", u: "https://lequotidien.sn/diner-du-reveillon-le-poulet-tres-prise-a-dakar/" },
 { i: "🍋", t: "Le yassa", g: "sn", v: ["poulet yassa", "yassa"], fr: "Du poulet (ou du poisson) cuit avec beaucoup d’oignons, du citron et de la moutarde. Le plat vient de Casamance, dans le sud du Sénégal.", en: "Chicken (or fish) cooked with lots of onions, lemon and mustard, from Casamance in southern Senegal.", u: wiki("Poulet_yassa") },
 { i: "🍚", t: "Le thiéboudiène", g: "sn", v: ["thiéboudiène"], fr: "Le plat national du Sénégal : du riz, du poisson et des légumes. On dit aussi « ceebu jën ». On le partage dans un grand plat. Il est inscrit au patrimoine de l’Unesco depuis 2021.", en: "Senegal’s national dish of rice, fish and vegetables, shared from one large dish. On UNESCO’s heritage list since 2021.", u: "https://ich.unesco.org/fr/RL/le-ceebu-jen-art-culinaire-au-senegal-01748" },
 { i: "🌺", t: "Le bissap", g: "sn", v: ["bissap"], fr: "Une boisson froide, rouge et sucrée, faite avec des fleurs d’hibiscus. Elle est sans alcool.", en: "A cold, sweet red drink made from hibiscus flowers. Alcohol-free.", u: wiki("Bissap") },
 { i: "🥟", t: "Les fatayas", g: "sn", v: ["fatayas"], fr: "De petits chaussons frits, garnis de poisson ou de viande, que l’on trempe dans une sauce tomate. On les mange à l’apéritif ou dans la rue.", en: "Small fried pasties filled with fish or meat, served with tomato sauce.", u: wikiSearch("fataya Sénégal beignet") },
 { i: "🍌", t: "Les alocos", g: "sn", v: ["alocos"], fr: "Des morceaux de banane plantain frits. Le plat vient de Côte d’Ivoire. On écrit aussi « alloco ».", en: "Fried pieces of ripe plantain, originally from Côte d’Ivoire. Also spelled alloco.", u: wiki("Alloco") },
 { i: "🍚", t: "L’attiéké", g: "sn", v: ["attiéké"], fr: "Une sorte de couscous fait avec du manioc, une racine. C’est la spécialité de la Côte d’Ivoire.", en: "A kind of couscous made from cassava, Côte d’Ivoire’s speciality.", u: wikiSearch("attiéké") },
 { i: "🎆", t: "La place de l’Indépendance", g: "sn", v: ["place de l’Indépendance"], fr: "La grande place du centre de Dakar. Pour les fêtes, elle est pleine de lumières et de stands, avec un sapin géant. L’autre place très aimée est la place de la Nation, qu’on appelle aussi « l’Obélisque ».", en: "Dakar’s central square, full of lights and stalls in the festive season. Place de la Nation (“l’Obélisque”) is the quieter alternative.", u: "https://fr.allafrica.com/stories/202412290137.html" },
 { i: "🗿", t: "Le monument de la Renaissance africaine", g: "sn", v: ["monument de la Renaissance africaine"], fr: "Une statue immense (52 mètres) sur une colline de Dakar : un homme, une femme et un enfant regardent vers l’océan.", en: "A 52-metre bronze statue of a man, a woman and a child, on a hill in Dakar.", u: wiki("Monument_de_la_Renaissance_africaine") },
 { i: "📺", t: "Le message à la Nation", g: "sn", v: ["message à la Nation"], fr: "Le soir du 31 décembre, le président du Sénégal parle à la télévision et présente ses vœux.", en: "On December 31st, Senegal’s president addresses the nation on television.", u: "https://primature.sn/publications/actualites/message-la-nation-du-president-de-la-republique-bassirou-diomaye-diakhar" },
 { i: "🗣️", t: "Le wolof", g: "sn", v: ["wolof"], fr: "La langue la plus parlée au Sénégal. Beaucoup de Sénégalais parlent wolof à la maison et français à l’école.", en: "The most widely spoken language in Senegal.", u: wikiSearch("wolof langue") },
 { i: "🎇", t: "Le Nouvel An à Abidjan", g: "sn", v: ["Abidjan"], fr: "La plus grande ville de Côte d’Ivoire. Le 31 au soir, des feux d’artifice éclatent au-dessus de la lagune.", en: "Côte d’Ivoire’s largest city, with fireworks over the lagoon on December 31st.", u: "https://news.abidjan.net/articles/738149/les-abidjanais-celebrent-la-nouvelle-annee-sous-leclat-de-feux-dartifice" },

 { i: "📺", t: "Le Bye Bye", g: "qc", v: ["Bye Bye"], fr: "Une émission drôle de Radio-Canada, diffusée le 31 décembre au soir. Des comédiens se moquent des événements et des vedettes de l’année. Elle existe depuis 1968 et finit par un compte à rebours.", en: "Radio-Canada’s comedy review of the year, broadcast on December 31st since 1968 and watched by most of Quebec. It ends with the countdown.", u: "https://www.lesasdelinfo.com/articles/4007/le-bye-bye-en-5-mots" },
 { i: "🙏", t: "La bénédiction paternelle", g: "qc", v: ["bénédiction paternelle", "bénédiction"], fr: "Une vieille tradition catholique du Québec : le matin du 1er janvier, l’aîné des enfants demande au père de bénir toute la famille. Certaines familles le font encore.", en: "An old Catholic custom in Quebec: on New Year’s morning, the eldest child asks the father to bless the family. Some families still do it.", u: "https://fr.aleteia.org/2018/12/31/la-benediction-du-jour-de-lan-cest-quoi/" },
 { i: "🎁", t: "La guignolée", g: "qc", v: ["guignolée"], fr: "Une grande collecte de décembre : des bénévoles vont de maison en maison pour recevoir de la nourriture et de l’argent, puis les donnent aux familles pauvres. Autrefois, on la faisait le 31 décembre, en chantant.", en: "A December charity collection of food and money for families in need. It used to be done on New Year’s Eve, door to door, with singing.", u: "https://thecanadianencyclopedia.ca/fr/article/la-guignolee" },
 { i: "🎻", t: "Le rigodon et la veillée de danse", g: "qc", v: ["rigodons", "rigodon", "calleur", "veillée de danse"], fr: "Une danse rapide sur un air de violon. Pendant une « veillée », quelqu’un annonce les pas à voix haute : c’est le « calleur » (de l’anglais “to call”).", en: "A lively fiddle dance. At a “veillée”, a caller (“calleur”) shouts out the steps, as in square dancing.", u: "https://vitrinelinguistique.oqlf.gouv.qc.ca/fiche-gdt/fiche/17048146/rigodon" },
 { i: "⛲", t: "La fête du jour de l’An à Québec", g: "qc", v: ["fontaine de Tourny", "place George-V"], fr: "Le 31 décembre dès 20 heures, on danse dehors, gratuitement : des rigodons place George-V, puis des DJ autour de la fontaine de Tourny, devant le Parlement. À minuit : compte à rebours et feu d’artifice.", en: "Quebec City’s free outdoor party on December 31st: folk dancing at place George-V and music around the fontaine de Tourny, then a countdown and fireworks.", u: "https://www.quebec-cite.com/fr/quoi-faire-quebec/evenements/le-jour-de-lan-a-quebec" },
 { i: "🥧", t: "La tourtière", g: "qc", v: ["tourtières", "tourtière"], fr: "Une tarte salée à la viande (souvent du porc), avec des épices. C’est le plat des Fêtes au Québec. On la mange avec du ketchup aux fruits.", en: "A spiced meat pie (usually pork), Quebec’s classic holiday dish, served with fruit relish.", u: wiki("Tourtière") },
 { i: "🍬", t: "Le sucre à la crème", g: "qc", v: ["sucre à la crème"], fr: "De petits carrés sucrés, faits avec de la crème, du sucre et du beurre, souvent avec du sirop d’érable.", en: "Quebec fudge: little squares of cream, sugar and butter, often with maple syrup.", u: wiki("Sucre_à_la_crème") },
 { i: "🍅", t: "Le ketchup aux fruits", g: "qc", v: ["ketchup aux fruits"], fr: "Une sauce maison, aigre-douce, avec des tomates, des pommes, des poires et des épices. Rien à voir avec le ketchup en bouteille !", en: "A homemade sweet-and-sour relish of tomatoes, apples, pears and spices. Nothing like bottled ketchup!", u: wikiSearch("ketchup aux fruits Québec") },
 { i: "🧢", t: "Une tuque et des mitaines", g: "qc", v: ["tuque", "mitaines"], fr: "Au Québec, une tuque est un bonnet de laine, et des mitaines sont des moufles. Indispensables en janvier !", en: "Quebec words for a woolly hat and mittens.", u: wikiSearch("tuque bonnet Québec") },
 { i: "🎉", t: "Le temps des Fêtes et les partys", g: "qc", v: ["temps des Fêtes", "partys"], fr: "Au Québec, « le temps des Fêtes » va de Noël à l’Épiphanie. On va de party en party, dans la famille, chez les amis et au travail.", en: "In Quebec, “le temps des Fêtes” is the holiday season from Christmas to Epiphany, with one party after another.", u: "https://thecanadianencyclopedia.ca/fr/article/la-guignolee" },
 { i: "❄️", t: "« Frette » et « Tu viens-tu ? »", g: "qc", v: ["frette", "viens-tu", "Tu viens-tu"], fr: "Deux exemples de français parlé au Québec. « Il fait frette » veut dire « il fait très froid ». Et « -tu » après le verbe sert à poser une question : « Tu viens-tu ? » = « Est-ce que tu viens ? »", en: "Spoken Quebec French: “frette” = freezing cold; the extra “-tu” just marks a question.", u: wikiSearch("français québécois") },

 { i: "🎺", t: "Le carnaval du Cap (Kaapse Klopse)", g: "ww", v: ["carnaval du 2 janvier", "carnaval du Cap", "Tweede Nuwe Jaar", "Kaapse Klopse", "Le Cap", "au Cap"], fr: "Au Cap, en Afrique du Sud, le 2 janvier s’appelle « Tweede Nuwe Jaar », le « deuxième Nouvel An ». Autrefois, c’était le seul jour de repos des esclaves. Aujourd’hui, des milliers de musiciens défilent en costumes brillants, le visage peint, avec des banjos et des tambours : c’est le Kaapse Klopse.", en: "In Cape Town, January 2nd is Tweede Nuwe Jaar, “Second New Year”. It was once the only day off for enslaved people. Today thousands of musicians parade in shiny costumes with painted faces, banjos and drums: the Kaapse Klopse, or Cape Town Minstrel Carnival.", u: "https://www.globe-trotting.com/post/nouvel-an-carnaval-cape-town" },
 { i: "🥣", t: "La soupe joumou", g: "ww", v: ["soupe joumou", "giraumon", "Port-au-Prince"], fr: "Une soupe haïtienne au giraumon (une sorte de courge). Avant 1804, les esclaves la préparaient pour leurs maîtres, mais n’avaient pas le droit d’en manger. Le 1er janvier 1804, Haïti est devenue indépendante : depuis, tous les Haïtiens la partagent ce jour-là. Elle est inscrite à l’Unesco depuis 2021.", en: "Haitian pumpkin soup. Enslaved people cooked it for their masters but were forbidden to eat it. Since independence on January 1st 1804, Haitians share it every New Year’s Day as a symbol of freedom. On UNESCO’s list since 2021.", u: "https://ich.unesco.org/fr/RL/la-soupe-joumou-01853" },
 { i: "🔔", t: "Les 108 coups de cloche", g: "ww", v: ["108 coups de cloche", "108 fois", "soba"], fr: "Au Japon, le 31 décembre, les cloches des temples bouddhistes sonnent 108 fois : un coup pour chaque défaut ou désir humain. On mange aussi des soba, de longues nouilles, symbole d’une longue vie.", en: "In Japan, Buddhist temple bells ring 108 times on December 31st, once for each human desire. People also eat long soba noodles for a long life.", u: "https://www.nippon.com/fr/features/jg00100/" },
 { i: "🍇", t: "Les douze grains de raisin", g: "ww", v: ["douze grains de raisin", "grain de raisin"], fr: "En Espagne, on mange un grain de raisin à chaque coup de minuit : douze grains pour douze mois de chance. Des milliers de personnes le font sur la Puerta del Sol, à Madrid.", en: "In Spain, people eat one grape at each stroke of midnight: twelve grapes for twelve lucky months.", u: "https://www.spain.info/fr/decouvrir-espagne/reveillon-nouvel-an-espagne/" },
 { i: "🤍", t: "Le Réveillon de Rio", g: "ww", v: ["Copacabana", "À Rio"], fr: "À Rio de Janeiro, on s’habille en blanc pour attirer la paix. Des millions de personnes regardent le feu d’artifice sur la plage de Copacabana.", en: "In Rio, people wear white for peace and watch the fireworks on Copacabana beach.", u: "https://www.routard.com/guide_agenda_detail/12220/reveillon_du_nouvel_an_a_rio_de_janeiro.htm" },
 { i: "🏴", t: "Hogmanay et le first-footing", g: "ww", v: ["Hogmanay", "first-footing"], fr: "Hogmanay est le Nouvel An écossais. Après minuit, la première personne qui entre dans la maison apporte la chance. Elle offre souvent du charbon, du pain ou du whisky.", en: "Hogmanay is Scottish New Year. The first person through your door after midnight (the “first-foot”) brings luck, often with coal, bread or whisky.", u: "https://www.visitscotland.com/fr-fr/things-to-do/events/christmas-winter-festivals/hogmanay" },
 { i: "🗽", t: "La boule de Times Square", g: "ww", v: ["Times Square"], fr: "À New York, une grosse boule de cristal descend le long d’un mât pendant les soixante dernières secondes de l’année. Cela existe depuis 1907.", en: "In New York, a crystal ball slides down a pole during the last sixty seconds of the year. It started in 1907.", u: wiki("Times_Square_Ball") },
 { i: "🌉", t: "Le feu d’artifice de Sydney", g: "ww", v: ["Sydney"], fr: "Un des feux d’artifice les plus célèbres du monde, tiré depuis le grand pont, le Harbour Bridge.", en: "One of the world’s most famous displays, fired from Sydney Harbour Bridge.", u: "https://pvt.fr/pvt-australie/nouvel-an-sydney" },
 { i: "🎶", t: "« Ce n’est qu’un au revoir »", g: "ww", v: ["Ce n’est qu’un au revoir", "Auld Lang Syne"], fr: "La version française de la chanson écossaise « Auld Lang Syne ». Les Français la chantent plutôt quand ils se quittent : à la fin d’une fête, d’un voyage ou de l’école.", en: "The French version of Auld Lang Syne. In France it is a farewell song, sung when friends part, more than a midnight song.", u: "https://www.visitscotland.com/fr-fr/things-to-do/events/christmas-winter-festivals/hogmanay/auld-lang-syne" }
];

const LAND = "M312 383L315 385L319 385L318 387L315 387L314 386L313 387L311 388L308 387L306 387L303 386L299 385L296 383L293 380L295 381L299 383L302 384L304 382L305 380L307 379L309 380L310 381L312 383ZM337 375L340 377L339 378L335 378L334 377L331 379L330 377L333 376L336 376L337 375ZM695 371L691 372L691 370L691 369L691 368L693 369L696 370L695 371ZM904 347L907 348L908 347L910 347L912 347L912 350L911 351L911 353L910 353L908 355L907 354L906 354L904 352L904 350L902 348L902 346L904 347ZM981 347L981 348L983 347L984 348L984 349L983 351L981 353L980 354L981 355L979 355L976 356L976 358L974 361L972 362L970 363L968 363L966 362L963 362L963 361L964 359L968 356L969 355L971 354L974 353L975 351L977 349L978 349L978 347L980 346L981 347ZM985 334L987 337L987 335L988 336L989 338L991 339L993 339L994 338L996 338L995 341L994 342L992 342L991 343L992 344L991 345L990 346L989 348L987 349L986 348L985 348L987 346L986 344L983 343L983 342L985 341L985 339L985 337L984 335L983 334L981 331L980 329L981 329L982 331L984 331L985 334ZM964 295L963 296L962 295L960 294L958 292L956 290L956 289L957 289L958 290L960 291L960 292L963 294L964 295ZM995 281L996 282L996 284L994 284L993 284L992 283L994 282L995 282L995 281ZM0 279L-2 280L-4 281L-4 280L-3 279L-2 279L0 278L1 278L0 279ZM1000 279L998 280L996 281L996 280L997 279L998 279L1000 278L1001 278L1000 279ZM966 279L965 279L964 278L964 277L966 279ZM964 275L965 277L964 277L963 277L963 276L963 274L964 275ZM639 271L639 274L640 276L640 277L639 278L639 276L638 277L639 279L638 280L637 281L637 283L636 286L635 290L633 296L632 299L631 303L629 303L626 304L625 304L622 303L622 301L621 299L620 297L620 295L621 293L622 292L622 291L623 289L624 287L623 286L622 284L622 282L623 280L623 278L625 278L626 278L627 277L629 277L630 276L633 274L633 272L633 271L634 272L636 270L636 268L637 267L638 268L638 269L639 271ZM899 272L900 274L902 273L902 274L904 275L904 276L904 279L905 280L906 283L906 284L907 286L910 287L912 289L913 290L913 291L915 292L916 295L917 295L918 296L919 296L919 299L921 300L922 301L925 304L925 306L925 307L925 309L927 311L926 314L926 315L925 318L925 319L925 321L923 324L921 325L920 327L919 329L919 331L918 332L917 334L917 336L917 337L915 338L912 338L909 339L908 341L906 342L904 341L902 340L903 339L901 339L899 341L897 340L895 340L893 340L891 339L889 337L888 335L888 334L886 333L884 332L885 331L884 329L883 331L880 331L882 330L882 328L883 327L883 325L881 327L879 328L878 330L876 329L876 328L874 326L872 325L873 324L869 322L867 322L865 321L860 321L856 322L853 323L850 323L847 324L845 325L845 326L843 327L841 328L839 328L837 327L835 328L833 328L831 329L829 330L828 331L826 331L824 331L821 329L820 328L820 327L821 326L821 325L822 323L821 321L820 318L819 317L820 315L818 313L817 311L817 309L815 307L815 306L816 307L815 305L816 305L817 306L817 305L816 303L816 302L815 301L815 299L816 299L816 297L816 296L817 294L817 296L818 294L821 293L822 292L824 291L825 291L826 291L828 290L830 290L831 289L833 289L836 288L837 287L838 285L840 284L840 283L840 281L842 279L843 281L844 281L843 279L844 278L845 279L845 277L847 275L848 274L849 274L849 273L850 273L850 272L852 272L853 272L855 273L857 275L858 275L860 275L859 273L861 271L862 270L863 268L865 267L866 268L868 267L868 266L866 265L868 264L869 265L871 266L873 267L874 267L876 267L877 267L878 267L879 266L880 268L880 269L879 270L878 270L878 271L877 273L876 274L876 275L879 277L881 277L882 278L884 280L885 280L886 281L887 282L889 283L891 282L892 280L892 279L893 277L894 275L893 274L893 273L893 271L893 269L894 269L894 268L894 266L895 265L895 264L896 263L897 264L897 266L898 266L898 268L899 269L899 271L899 272ZM950 262L951 263L949 263L948 262L950 262ZM835 262L834 262L830 260L833 259L835 260L835 261L835 262ZM947 261L946 261L944 261L943 260L944 259L945 259L946 260L947 261ZM949 260L949 261L947 258L946 256L947 256L948 259L949 260ZM846 261L843 262L843 261L844 259L847 258L847 257L850 257L852 257L853 256L854 257L853 257L850 259L847 259L846 261ZM827 256L828 257L830 256L831 258L828 258L826 258L824 258L825 257L827 257L827 256ZM841 256L841 257L837 258L833 258L833 257L835 256L837 257L839 257L841 256ZM944 256L944 257L942 256L941 255L939 254L940 254L941 254L943 256L944 256ZM938 254L937 254L936 253L935 252L936 253L938 254ZM802 252L807 252L808 251L813 253L814 254L818 255L821 257L818 258L815 257L813 257L810 256L807 256L804 255L802 255L801 255L796 254L795 253L793 252L795 250L798 250L800 251L801 251L802 252ZM874 251L873 252L873 250L873 249L874 248L874 249L874 251ZM933 252L932 253L931 251L930 250L929 248L930 247L930 248L931 249L932 251L933 251L933 252ZM922 249L921 249L920 250L919 250L917 251L916 251L914 250L912 249L912 248L915 249L916 249L917 247L917 249L919 248L920 248L921 247L921 245L923 245L923 247L922 249ZM853 243L852 244L851 243L850 242L853 242L853 243ZM862 242L863 244L861 243L859 243L857 243L855 243L856 241L859 241L862 242ZM925 246L925 247L924 245L923 244L922 243L921 242L919 241L919 240L921 241L922 242L923 242L924 244L925 244L925 246ZM873 237L873 241L876 243L879 240L882 238L884 238L887 239L889 240L892 241L896 242L902 244L904 245L905 247L906 249L910 250L911 252L908 252L909 254L911 256L913 259L915 259L915 260L917 260L916 261L919 262L919 263L917 263L916 262L914 262L911 261L909 260L907 258L906 256L902 255L900 255L898 256L898 258L896 259L895 259L892 259L889 256L886 256L886 257L882 257L883 254L885 254L884 251L883 248L878 246L875 246L871 243L870 245L869 245L869 244L869 243L867 241L870 240L872 240L871 239L867 239L866 238L864 237L863 236L866 235L868 234L872 235L873 237ZM848 229L846 232L844 233L841 232L836 232L834 233L833 235L836 237L837 236L843 235L842 236L841 236L840 238L838 239L840 242L840 243L842 246L842 248L841 249L840 248L841 246L838 247L837 246L838 245L836 243L836 241L834 241L834 245L835 249L833 249L832 248L832 246L832 243L831 243L830 241L831 239L831 237L833 233L833 232L836 230L838 231L841 231L845 231L847 229L848 229ZM857 230L857 233L856 232L855 234L857 235L856 236L855 234L854 231L854 228L855 227L856 229L857 229L857 230ZM794 250L791 250L789 247L785 245L784 243L782 241L780 239L778 235L776 233L775 230L774 228L771 227L770 224L768 223L765 220L765 218L766 218L771 219L773 221L775 223L777 225L780 228L782 228L785 229L786 232L788 233L787 235L789 236L790 236L790 238L791 240L793 240L795 242L794 245L794 250ZM827 228L831 231L827 231L826 233L826 236L824 237L824 240L823 244L822 243L819 245L818 243L816 243L815 242L811 243L810 242L808 242L806 241L806 238L804 237L803 235L803 232L803 230L805 228L807 229L809 228L809 226L811 225L814 225L816 223L817 221L818 220L821 218L823 216L824 214L825 214L827 215L827 217L829 217L831 218L831 219L829 220L829 221L827 222L826 224L828 227L827 228ZM851 210L851 212L851 213L851 216L850 213L848 214L849 217L848 218L845 216L844 214L845 213L843 212L842 213L841 213L839 214L839 213L840 211L842 210L843 209L844 210L846 210L847 208L849 208L848 206L851 208L851 209L851 210ZM726 216L723 217L722 215L721 211L723 206L725 208L726 210L727 212L727 215L726 216ZM331 205L328 206L328 205L329 205L329 203L330 203L331 203L331 205ZM844 205L843 206L843 207L842 208L840 206L841 206L841 205L842 203L843 203L843 205L845 202L844 205ZM829 207L825 210L827 208L829 206L831 205L832 202L832 204L831 206L829 207ZM839 200L840 201L842 201L842 202L841 203L839 204L839 203L839 202L839 200ZM849 200L849 203L847 202L847 203L848 205L847 205L847 203L846 203L845 201L847 202L847 201L845 198L848 199L849 200ZM838 197L837 199L836 198L834 196L837 196L838 197ZM837 182L839 183L840 182L840 183L839 184L840 186L840 188L838 189L838 191L838 194L840 194L841 194L844 195L844 197L845 197L845 199L842 197L841 196L841 197L839 195L836 195L835 195L835 194L836 193L835 192L835 193L834 192L833 191L833 188L834 189L834 184L835 182L837 182ZM318 183L317 183L315 183L313 183L313 182L314 182L316 182L317 182L318 183ZM286 184L284 184L282 183L283 182L284 182L285 182L286 182L288 183L288 184L286 184ZM298 178L301 179L301 178L303 178L305 179L306 179L306 180L308 180L308 181L309 181L310 182L309 183L308 182L307 182L306 182L305 183L304 183L304 182L303 183L302 184L301 184L301 183L299 183L298 183L296 183L295 183L293 182L293 181L296 182L298 182L299 181L298 180L298 179L296 179L297 178L298 178ZM806 181L804 183L802 182L802 180L803 178L806 177L808 178L808 179L807 180L806 181ZM68 180L68 181L67 180L66 179L67 178L67 177L68 178L69 178L70 179L69 180L68 180ZM66 176L65 176L65 175L66 175L67 176L66 176ZM65 175L64 175L63 175L63 174L65 175ZM62 174L61 174L60 174L60 173L61 173L62 174ZM57 172L57 173L56 172L57 172ZM279 170L280 171L282 171L283 171L286 173L287 174L288 174L290 175L290 176L292 176L294 177L294 178L292 178L290 178L288 178L284 178L286 177L285 176L283 176L282 175L281 173L280 173L277 173L276 172L273 172L272 171L273 170L270 170L268 172L267 172L265 173L264 173L265 172L266 171L267 170L269 169L271 169L274 169L276 169L279 170ZM285 167L284 167L283 166L282 165L283 163L284 163L285 166L285 167ZM837 170L835 172L834 170L834 168L835 165L837 163L839 164L838 166L837 170ZM284 159L281 160L281 159L282 159L284 159ZM286 159L286 161L285 161L285 160L284 159L284 158L286 159ZM874 138L874 139L873 141L872 140L870 141L869 142L868 142L868 140L869 139L871 139L872 138L874 138ZM596 134L594 135L594 136L592 137L590 137L590 136L591 136L592 135L594 135L596 134ZM566 134L567 135L570 135L572 135L572 136L573 135L573 136L569 136L565 135L566 134ZM543 127L542 129L543 130L542 132L540 131L538 130L535 129L535 127L538 128L541 127L543 127ZM526 119L527 121L527 125L526 124L524 125L523 125L523 121L523 120L524 120L526 119ZM892 130L891 132L891 134L890 136L886 137L881 137L877 140L875 139L875 137L870 138L867 139L864 139L867 141L865 146L863 147L862 146L862 144L861 143L859 141L862 140L864 138L866 137L868 135L874 134L877 135L880 130L882 131L886 128L887 127L889 124L889 121L890 119L893 118L894 122L894 124L892 127L892 130ZM527 116L526 118L524 118L524 116L524 115L526 114L527 116ZM900 111L902 111L904 110L904 113L900 114L898 117L893 115L892 118L889 118L888 115L890 113L893 113L894 109L894 107L898 110L900 111ZM323 104L325 104L328 104L326 105L325 106L322 104L321 104L322 103L323 104ZM328 97L327 97L323 96L321 95L322 95L325 95L328 96L328 97ZM157 99L156 99L151 98L150 97L148 96L147 95L144 94L143 93L143 92L146 93L148 93L151 94L152 95L153 96L156 97L157 99ZM344 93L342 95L344 94L346 95L345 96L347 96L349 96L351 97L351 99L353 98L353 100L354 101L353 104L351 104L350 103L350 101L349 101L346 103L344 103L346 102L344 101L341 101L335 101L335 100L337 99L335 99L338 97L341 92L342 91L345 90L346 90L346 91L344 93ZM131 83L134 83L133 86L136 88L135 88L133 87L132 86L130 85L130 84L130 83L131 83ZM899 92L902 97L898 96L896 100L899 103L899 105L897 103L895 106L894 103L894 101L894 98L895 96L895 92L893 89L894 85L896 84L895 83L896 82L897 84L898 87L898 90L899 92ZM481 88L476 90L472 89L475 86L473 84L477 81L479 80L481 80L484 82L483 84L483 86L481 88ZM535 79L534 81L531 80L530 78L534 77L535 79ZM75 75L72 76L71 75L70 74L73 73L74 72L76 72L77 73L75 75ZM492 70L489 73L492 73L495 73L494 75L491 78L494 78L497 82L499 82L501 85L501 86L505 87L504 89L503 89L504 91L502 92L498 92L493 93L492 93L490 94L487 93L485 95L484 94L488 91L491 90L486 90L485 89L488 88L487 87L487 85L491 85L492 83L490 82L487 81L486 80L487 79L486 78L484 80L484 77L483 76L484 73L486 70L488 71L492 70ZM40 67L38 67L37 67L35 66L38 66L40 66L40 67ZM280 61L279 62L278 62L277 61L278 60L279 60L280 61ZM273 59L269 61L267 61L267 60L269 59L273 59ZM23 56L25 57L26 56L29 57L31 58L29 58L27 58L26 57L23 57L23 56ZM263 51L264 52L265 52L267 52L270 53L273 54L273 56L276 55L277 56L275 57L271 57L269 55L266 57L262 58L261 57L258 57L260 55L260 53L261 51L263 51ZM460 49L459 51L462 52L459 55L451 56L448 57L445 57L437 56L440 54L433 53L438 53L438 52L432 51L434 49L439 49L443 51L447 49L451 50L455 49L460 49ZM289 47L286 47L285 46L287 44L289 44L291 44L291 46L289 47ZM0 42L7 44L14 47L14 48L16 49L15 47L23 47L28 50L25 51L21 52L21 54L20 55L17 55L15 54L11 53L11 52L8 51L5 52L3 51L4 50L0 50L2 52L0 53L0 53L-4 54L-7 54L-5 55L-3 58L-2 58L-1 60L-2 60L-7 60L-15 62L-18 62L-22 64L-26 66L-27 67L-31 65L-38 67L-39 66L-42 67L-46 67L-47 69L-50 72L-50 73L-47 73L-47 77L-50 77L-51 80L-50 81L-55 82L-55 86L-60 86L-60 89L-64 92L-66 90L-67 86L-68 79L-67 76L-65 74L-64 73L-60 72L-55 69L-50 66L-45 63L-43 60L-47 60L-48 62L-55 65L-57 62L-65 63L-72 67L-69 69L-76 70L-80 70L-80 68L-84 68L-87 69L-96 69L-105 69L-114 75L-125 81L-120 82L-119 83L-116 84L-114 83L-111 83L-107 86L-107 88L-109 91L-110 94L-111 99L-115 103L-116 105L-120 108L-124 111L-125 113L-129 114L-131 114L-133 113L-136 115L-137 116L-138 116L-139 117L-140 118L-140 120L-141 120L-142 121L-143 122L-145 122L-146 123L-146 124L-145 125L-143 126L-141 129L-140 131L-140 134L-141 136L-144 136L-146 138L-149 138L-149 136L-148 134L-150 131L-148 131L-150 128L-151 128L-152 129L-152 128L-153 128L-154 127L-153 126L-152 126L-152 125L-152 124L-152 123L-154 123L-155 122L-159 123L-161 125L-164 125L-162 124L-163 123L-161 121L-162 120L-165 121L-168 123L-169 124L-172 124L-174 126L-172 128L-170 128L-170 129L-167 130L-164 128L-162 129L-160 129L-160 131L-164 132L-165 133L-168 134L-169 136L-166 138L-165 141L-163 143L-161 145L-161 147L-163 148L-162 150L-161 150L-161 153L-162 155L-164 155L-166 158L-168 162L-170 165L-174 168L-178 170L-181 170L-183 172L-184 171L-185 172L-189 173L-192 174L-193 177L-195 177L-195 175L-195 174L-199 173L-200 173L-204 176L-206 178L-206 180L-204 183L-202 187L-199 189L-198 191L-196 196L-197 201L-199 203L-202 205L-204 207L-208 209L-209 208L-208 206L-210 204L-213 204L-214 202L-215 199L-218 198L-220 198L-220 196L-222 196L-222 199L-224 203L-225 206L-224 208L-223 208L-221 210L-221 213L-219 214L-218 215L-216 216L-214 218L-213 220L-213 222L-213 223L-213 224L-212 226L-210 229L-210 230L-212 230L-215 228L-218 226L-219 224L-220 222L-221 220L-222 219L-221 217L-222 215L-223 214L-224 213L-225 211L-226 210L-227 212L-227 210L-227 208L-226 206L-227 204L-226 202L-227 200L-226 197L-227 195L-228 192L-229 189L-230 186L-232 188L-235 190L-237 189L-238 189L-237 185L-238 183L-240 180L-240 179L-241 178L-243 176L-244 174L-244 173L-245 172L-246 170L-249 170L-248 171L-249 173L-250 172L-251 173L-252 172L-253 172L-253 173L-255 173L-258 174L-258 176L-260 177L-264 179L-267 182L-269 184L-272 186L-272 187L-273 188L-276 189L-277 189L-278 191L-277 195L-277 197L-278 200L-278 205L-280 205L-281 207L-280 208L-283 209L-283 210L-285 211L-287 209L-289 205L-290 202L-291 201L-292 198L-293 194L-293 193L-296 189L-297 184L-298 180L-298 177L-298 174L-302 176L-304 175L-308 172L-307 171L-307 170L-311 168L-313 167L-313 165L-316 163L-321 163L-325 163L-329 164L-334 163L-337 162L-341 162L-342 158L-343 158L-345 158L-348 160L-351 159L-354 157L-357 156L-359 153L-361 150L-362 150L-364 149L-365 150L-367 150L-366 151L-366 152L-366 154L-364 156L-363 157L-363 158L-361 159L-361 160L-361 161L-360 162L-360 163L-359 164L-359 165L-359 163L-358 161L-357 162L-357 163L-357 165L-357 166L-356 166L-356 167L-354 166L-352 166L-350 166L-348 164L-346 163L-344 161L-343 160L-343 161L-344 162L-343 164L-342 166L-341 167L-339 167L-337 168L-336 169L-335 170L-334 171L-335 173L-335 174L-336 175L-338 177L-339 176L-339 177L-340 179L-339 180L-340 181L-341 181L-343 182L-343 183L-344 184L-345 184L-346 184L-346 185L-348 186L-349 186L-351 187L-352 187L-354 188L-355 189L-355 190L-358 191L-362 192L-365 194L-366 195L-367 194L-368 196L-370 196L-373 196L-374 197L-375 197L-375 198L-376 198L-377 198L-379 198L-380 197L-380 195L-380 194L-381 192L-382 191L-381 191L-381 190L-381 189L-381 188L-382 187L-382 186L-383 185L-384 184L-385 181L-386 179L-388 177L-389 177L-391 174L-392 172L-391 171L-393 168L-394 166L-396 166L-397 164L-397 162L-398 162L-399 160L-401 157L-402 155L-404 155L-403 154L-403 153L-403 152L-403 151L-404 153L-404 155L-405 156L-406 157L-407 156L-408 154L-410 150L-410 151L-409 154L-407 156L-405 161L-404 162L-403 164L-401 167L-401 169L-398 172L-397 175L-397 178L-396 182L-395 182L-393 183L-392 187L-391 189L-389 190L-386 193L-384 195L-383 196L-382 197L-380 198L-380 199L-380 200L-381 201L-380 201L-379 202L-379 203L-377 204L-376 204L-373 204L-370 203L-368 202L-367 202L-366 202L-364 202L-363 202L-362 201L-360 201L-359 200L-358 200L-358 201L-358 202L-358 204L-359 205L-360 208L-361 211L-363 214L-365 219L-367 222L-371 225L-373 228L-378 230L-380 233L-383 236L-384 237L-384 238L-386 239L-387 240L-388 240L-389 242L-389 244L-390 245L-391 246L-392 250L-392 251L-390 252L-390 253L-391 255L-391 256L-391 257L-390 259L-389 261L-388 262L-388 263L-388 266L-387 268L-387 273L-387 274L-388 276L-389 278L-390 280L-393 281L-396 282L-399 285L-400 286L-402 288L-403 288L-404 290L-402 292L-402 294L-402 295L-401 295L-401 297L-402 299L-401 299L-402 300L-403 301L-405 302L-408 304L-410 305L-409 306L-409 308L-410 310L-410 312L-411 313L-412 315L-413 315L-414 316L-415 318L-417 320L-420 323L-422 324L-424 326L-427 327L-428 327L-428 328L-430 327L-431 328L-434 327L-436 328L-437 327L-440 328L-443 329L-444 330L-446 330L-447 329L-448 329L-449 328L-449 327L-449 326L-450 324L-449 323L-449 321L-451 319L-453 316L-455 313L-457 311L-458 309L-458 306L-459 304L-460 300L-460 296L-460 295L-461 294L-463 291L-464 288L-465 286L-467 284L-467 281L-468 280L-467 277L-466 275L-466 273L-465 271L-465 270L-463 268L-462 267L-462 265L-462 263L-463 262L-464 260L-464 259L-464 258L-463 257L-464 254L-465 253L-466 251L-466 250L-466 249L-467 247L-469 244L-472 242L-474 239L-476 236L-475 235L-474 233L-474 231L-474 230L-473 227L-473 225L-474 223L-475 222L-476 221L-476 220L-479 221L-480 221L-481 222L-484 221L-485 220L-486 218L-488 216L-490 216L-493 216L-495 216L-497 217L-501 218L-503 219L-505 220L-508 219L-509 219L-511 219L-513 219L-516 219L-518 220L-521 221L-522 221L-525 220L-528 218L-530 216L-532 214L-533 214L-535 213L-536 212L-536 211L-537 209L-538 207L-539 206L-540 206L-540 205L-541 204L-541 203L-542 203L-544 202L-545 201L-545 200L-546 200L-546 199L-547 197L-546 196L-548 193L-549 192L-548 192L-546 190L-546 189L-546 187L-545 186L-545 183L-545 180L-545 179L-545 178L-546 176L-547 175L-547 174L-547 173L-546 172L-545 170L-545 169L-544 167L-543 166L-542 165L-541 164L-541 162L-540 160L-538 159L-536 157L-535 155L-532 155L-530 153L-529 153L-527 150L-527 147L-526 144L-526 143L-524 141L-521 140L-519 139L-517 136L-516 134L-514 134L-513 135L-510 135L-507 136L-506 136L-503 134L-500 134L-499 132L-496 132L-491 131L-487 131L-485 131L-483 130L-480 130L-479 131L-477 131L-474 130L-472 130L-472 131L-469 130L-469 131L-471 132L-471 133L-470 134L-470 137L-472 138L-471 139L-470 140L-469 141L-468 141L-465 142L-464 142L-461 142L-458 144L-456 146L-454 147L-450 148L-447 149L-446 149L-444 147L-445 145L-444 144L-442 142L-440 142L-436 143L-435 144L-434 144L-431 145L-430 146L-426 146L-424 146L-421 147L-420 148L-418 147L-416 146L-414 146L-412 146L-411 147L-411 146L-408 147L-406 147L-405 147L-404 146L-403 144L-403 142L-403 141L-402 141L-401 139L-400 137L-400 135L-400 134L-401 133L-400 132L-401 132L-404 131L-405 133L-410 133L-412 132L-415 131L-416 133L-418 133L-420 131L-423 132L-425 129L-427 127L-426 125L-427 124L-424 121L-420 121L-419 119L-413 119L-410 117L-407 117L-402 117L-397 119L-393 120L-390 119L-388 119L-385 118L-384 117L-385 115L-386 114L-388 114L-389 113L-393 110L-396 109L-398 108L-396 107L-394 105L-395 104L-391 103L-391 102L-394 102L-396 103L-398 104L-400 104L-403 105L-403 107L-401 107L-399 107L-399 108L-402 109L-406 110L-407 110L-407 108L-410 107L-409 107L-407 106L-408 105L-412 105L-412 104L-415 104L-416 105L-418 108L-419 109L-420 109L-421 112L-422 113L-423 115L-422 117L-422 118L-419 119L-420 119L-423 119L-424 120L-427 122L-428 121L-428 120L-429 120L-431 120L-434 120L-432 122L-434 122L-435 122L-437 121L-437 122L-437 123L-435 124L-436 125L-435 126L-433 127L-433 129L-436 128L-435 129L-437 130L-436 132L-438 132L-440 131L-441 129L-441 127L-442 126L-444 124L-444 123L-445 123L-445 122L-446 122L-446 120L-446 118L-446 117L-447 117L-448 116L-449 115L-451 114L-453 113L-456 112L-458 110L-457 110L-459 109L-459 108L-460 108L-461 109L-462 108L-462 107L-461 107L-463 106L-466 107L-466 109L-465 111L-462 112L-461 115L-458 117L-456 117L-455 117L-456 118L-453 119L-451 120L-449 121L-449 122L-449 123L-451 121L-453 121L-454 123L-452 124L-453 125L-454 125L-455 128L-456 128L-456 127L-456 126L-455 125L-456 123L-457 122L-458 122L-459 121L-461 120L-462 119L-464 119L-466 117L-469 116L-471 114L-472 111L-473 111L-475 110L-477 110L-478 112L-479 112L-482 114L-487 113L-491 114L-492 115L-492 117L-494 119L-498 119L-498 120L-500 122L-501 124L-500 126L-501 127L-502 129L-504 129L-506 131L-509 132L-512 131L-514 132L-515 133L-516 133L-517 132L-518 131L-521 130L-522 131L-523 131L-525 131L-524 129L-525 127L-526 127L-526 126L-526 124L-525 123L-525 122L-524 120L-524 119L-525 118L-525 117L-525 115L-526 114L-522 112L-519 112L-515 112L-512 113L-510 113L-505 113L-504 111L-503 106L-506 103L-508 101L-512 100L-513 98L-509 97L-504 98L-505 95L-503 96L-496 94L-495 92L-493 91L-491 91L-489 90L-487 86L-483 85L-481 85L-480 84L-478 84L-477 85L-476 83L-476 82L-476 81L-477 79L-478 76L-477 76L-476 75L-474 75L-473 74L-471 73L-471 74L-472 75L-471 76L-470 77L-470 78L-471 77L-473 79L-472 81L-472 82L-470 82L-470 83L-467 83L-465 82L-462 83L-461 84L-459 83L-455 82L-451 81L-448 81L-448 82L-445 82L-445 81L-441 80L-442 78L-441 76L-440 74L-437 73L-435 75L-433 75L-432 73L-432 71L-433 72L-435 71L-435 69L-432 68L-428 68L-425 68L-422 68L-419 67L-422 65L-427 65L-432 67L-436 67L-438 66L-441 65L-440 62L-442 59L-440 58L-438 56L-431 53L-429 52L-430 51L-434 50L-438 51L-441 53L-441 54L-445 57L-450 59L-452 63L-450 65L-448 66L-450 70L-453 70L-454 75L-456 77L-459 77L-461 79L-464 80L-465 77L-467 74L-469 70L-471 68L-477 71L-480 72L-484 71L-485 68L-486 61L-484 59L-476 57L-471 54L-466 50L-459 45L-454 43L-447 39L-441 38L-436 38L-432 36L-427 36L-422 36L-413 38L-417 38L-414 40L-411 39L-406 41L-399 41L-388 45L-386 46L-386 48L-389 49L-393 50L-406 48L-408 48L-403 50L-403 54L-399 55L-397 56L-397 55L-399 53L-397 52L-390 54L-388 53L-390 51L-383 49L-381 49L-378 50L-376 48L-379 46L-377 45L-379 43L-372 44L-370 45L-373 46L-373 47L-371 48L-367 48L-366 46L-360 44L-351 42L-349 42L-351 44L-348 44L-346 43L-341 43L-337 42L-333 44L-330 42L-333 40L-332 39L-324 40L-320 41L-310 44L-308 43L-311 41L-314 40L-313 39L-315 37L-315 36L-310 34L-308 31L-306 30L-298 31L-298 33L-300 35L-299 36L-298 38L-298 42L-295 43L-297 45L-302 49L-299 50L-298 49L-295 48L-294 46L-292 45L-293 44L-292 42L-295 41L-296 40L-293 37L-297 35L-292 33L-293 31L-291 31L-290 33L-291 35L-288 36L-289 34L-285 33L-279 32L-274 34L-276 32L-276 29L-272 28L-265 28L-259 28L-261 27L-258 25L-255 25L-249 23L-242 23L-241 22L-234 22L-231 22L-225 21L-220 21L-219 20L-217 19L-210 18L-205 18L-209 19L-203 20L-202 21L-200 20L-191 20L-185 22L-183 23L-184 24L-187 25L-194 26L-196 27L-193 28L-189 28L-186 28L-185 30L-183 29L-179 28L-170 29L-169 30L-158 31L-158 29L-152 29L-147 29L-143 30L-142 32L-143 33L-140 36L-135 37L-133 34L-128 35L-123 34L-118 35L-116 34L-111 35L-113 32L-110 31L-85 33L-82 34L-75 37L-64 36L-58 36L-56 38L-56 40L-53 40L-49 40L-44 40L-39 40L-34 40L-29 43L-26 42L-28 40L-27 39L-18 39L-12 39L-4 41L0 42ZM1000 42L1007 44L1014 47L1014 48L1016 49L1015 47L1023 47L1028 50L1025 51L1021 52L1021 54L1020 55L1017 55L1015 54L1011 53L1011 52L1008 51L1005 52L1003 51L1004 50L1000 50L1002 52L1000 53L1000 53L996 54L993 54L995 55L997 58L998 58L999 60L998 60L993 60L985 62L982 62L978 64L974 66L973 67L969 65L962 67L961 66L958 67L954 67L953 69L950 72L950 73L953 73L953 77L950 77L949 80L950 81L945 82L945 86L940 86L940 89L936 92L934 90L933 86L932 79L933 76L935 74L936 73L940 72L945 69L950 66L955 63L957 60L953 60L952 62L945 65L943 62L935 63L928 67L931 69L924 70L920 70L920 68L916 68L913 69L904 69L895 69L886 75L875 81L880 82L881 83L884 84L886 83L889 83L893 86L893 88L891 91L890 94L889 99L885 103L884 105L880 108L876 111L875 113L871 114L869 114L867 113L864 115L863 116L862 116L861 117L860 118L860 120L859 120L858 121L857 122L855 122L854 123L854 124L855 125L857 126L859 129L860 131L860 134L859 136L856 136L854 138L851 138L851 136L852 134L850 131L852 131L850 128L849 128L848 129L848 128L847 128L846 127L847 126L848 126L848 125L848 124L848 123L846 123L845 122L841 123L839 125L836 125L838 124L837 123L839 121L838 120L835 121L832 123L831 124L828 124L826 126L828 128L830 128L830 129L833 130L836 128L838 129L840 129L840 131L836 132L835 133L832 134L831 136L834 138L835 141L837 143L839 145L839 147L837 148L838 150L839 150L839 153L838 155L836 155L834 158L832 162L830 165L826 168L822 170L819 170L817 172L816 171L815 172L811 173L808 174L807 177L805 177L805 175L805 174L801 173L800 173L796 176L794 178L794 180L796 183L798 187L801 189L802 191L804 196L803 201L801 203L798 205L796 207L792 209L791 208L792 206L790 204L787 204L786 202L785 199L782 198L780 198L780 196L778 196L778 199L776 203L775 206L776 208L777 208L779 210L779 213L781 214L782 215L784 216L786 218L787 220L787 222L787 223L787 224L788 226L790 229L790 230L788 230L785 228L782 226L781 224L780 222L779 220L778 219L779 217L778 215L777 214L776 213L775 211L774 210L773 212L773 210L773 208L774 206L773 204L774 202L773 200L774 197L773 195L772 192L771 189L770 186L768 188L765 190L763 189L762 189L763 185L762 183L760 180L760 179L759 178L757 176L756 174L756 173L755 172L754 170L751 170L752 171L751 173L750 172L749 173L748 172L747 172L747 173L745 173L742 174L742 176L740 177L736 179L733 182L731 184L728 186L728 187L727 188L724 189L723 189L722 191L723 195L723 197L722 200L722 205L720 205L719 207L720 208L717 209L717 210L715 211L713 209L711 205L710 202L709 201L708 198L707 194L707 193L704 189L703 184L702 180L702 177L702 174L698 176L696 175L692 172L693 171L693 170L689 168L687 167L687 165L684 163L679 163L675 163L671 164L666 163L663 162L659 162L658 158L657 158L655 158L652 160L649 159L646 157L643 156L641 153L639 150L638 150L636 149L635 150L633 150L634 151L634 152L634 154L636 156L637 157L637 158L639 159L639 160L639 161L640 162L640 163L641 164L641 165L641 163L642 161L643 162L643 163L643 165L643 166L644 166L644 167L646 166L648 166L650 166L652 164L654 163L656 161L657 160L657 161L656 162L657 164L658 166L659 167L661 167L663 168L664 169L665 170L666 171L665 173L665 174L664 175L662 177L661 176L661 177L660 179L661 180L660 181L659 181L657 182L657 183L656 184L655 184L654 184L654 185L652 186L651 186L649 187L648 187L646 188L645 189L645 190L642 191L638 192L635 194L634 195L633 194L632 196L630 196L627 196L626 197L625 197L625 198L624 198L623 198L621 198L620 197L620 195L620 194L619 192L618 191L619 191L619 190L619 189L619 188L618 187L618 186L617 185L616 184L615 181L614 179L612 177L611 177L609 174L608 172L609 171L607 168L606 166L604 166L603 164L603 162L602 162L601 160L599 157L598 155L596 155L597 154L597 153L597 152L597 151L596 153L596 155L595 156L594 157L593 156L592 154L590 150L590 151L591 154L593 156L595 161L596 162L597 164L599 167L599 169L602 172L603 175L603 178L604 182L605 182L607 183L608 187L609 189L611 190L614 193L616 195L617 196L618 197L620 198L620 199L620 200L619 201L620 201L621 202L621 203L623 204L624 204L627 204L630 203L632 202L633 202L634 202L636 202L637 202L638 201L640 201L641 200L642 200L642 201L642 202L642 204L641 205L640 208L639 211L637 214L635 219L633 222L629 225L627 228L622 230L620 233L617 236L616 237L616 238L614 239L613 240L612 240L611 242L611 244L610 245L609 246L608 250L608 251L610 252L610 253L609 255L609 256L609 257L610 259L611 261L612 262L612 263L612 266L613 268L613 273L613 274L612 276L611 278L610 280L607 281L604 282L601 285L600 286L598 288L597 288L596 290L598 292L598 294L598 295L599 295L599 297L598 299L599 299L598 300L597 301L595 302L592 304L590 305L591 306L591 308L590 310L590 312L589 313L588 315L587 315L586 316L585 318L583 320L580 323L578 324L576 326L573 327L572 327L572 328L570 327L569 328L566 327L564 328L563 327L560 328L557 329L556 330L554 330L553 329L552 329L551 328L551 327L551 326L550 324L551 323L551 321L549 319L547 316L545 313L543 311L542 309L542 306L541 304L540 300L540 296L540 295L539 294L537 291L536 288L535 286L533 284L533 281L532 280L533 277L534 275L534 273L535 271L535 270L537 268L538 267L538 265L538 263L537 262L536 260L536 259L536 258L537 257L536 254L535 253L534 251L534 250L534 249L533 247L531 244L528 242L526 239L524 236L525 235L526 233L526 231L526 230L527 227L527 225L526 223L525 222L524 221L524 220L521 221L520 221L519 222L516 221L515 220L514 218L512 216L510 216L507 216L505 216L503 217L499 218L497 219L495 220L492 219L491 219L489 219L487 219L484 219L482 220L479 221L478 221L475 220L472 218L470 216L468 214L467 214L465 213L464 212L464 211L463 209L462 207L461 206L460 206L460 205L459 204L459 203L458 203L456 202L455 201L455 200L454 200L454 199L453 197L454 196L452 193L451 192L452 192L454 190L454 189L454 187L455 186L455 183L455 180L455 179L455 178L454 176L453 175L453 174L453 173L454 172L455 170L455 169L456 167L457 166L458 165L459 164L459 162L460 160L462 159L464 157L465 155L468 155L470 153L471 153L473 150L473 147L474 144L474 143L476 141L479 140L481 139L483 136L484 134L486 134L487 135L490 135L493 136L494 136L497 134L500 134L501 132L504 132L509 131L513 131L515 131L517 130L520 130L521 131L523 131L526 130L528 130L528 131L531 130L531 131L529 132L529 133L530 134L530 137L528 138L529 139L530 140L531 141L532 141L535 142L536 142L539 142L542 144L544 146L546 147L550 148L553 149L554 149L556 147L555 145L556 144L558 142L560 142L564 143L565 144L566 144L569 145L570 146L574 146L576 146L579 147L580 148L582 147L584 146L586 146L588 146L589 147L589 146L592 147L594 147L595 147L596 146L597 144L597 142L597 141L598 141L599 139L600 137L600 135L600 134L599 133L600 132L599 132L596 131L595 133L590 133L588 132L585 131L584 133L582 133L580 131L577 132L575 129L573 127L574 125L573 124L576 121L580 121L581 119L587 119L590 117L593 117L598 117L603 119L607 120L610 119L612 119L615 118L616 117L615 115L614 114L612 114L611 113L607 110L604 109L602 108L604 107L606 105L605 104L609 103L609 102L606 102L604 103L602 104L600 104L597 105L597 107L599 107L601 107L601 108L598 109L594 110L593 110L593 108L590 107L591 107L593 106L592 105L588 105L588 104L585 104L584 105L582 108L581 109L580 109L579 112L578 113L577 115L578 117L578 118L581 119L580 119L577 119L576 120L573 122L572 121L572 120L571 120L569 120L566 120L568 122L566 122L565 122L563 121L563 122L563 123L565 124L564 125L565 126L567 127L567 129L564 128L565 129L563 130L564 132L562 132L560 131L559 129L559 127L558 126L556 124L556 123L555 123L555 122L554 122L554 120L554 118L554 117L553 117L552 116L551 115L549 114L547 113L544 112L542 110L543 110L541 109L541 108L540 108L539 109L538 108L538 107L539 107L537 106L534 107L534 109L535 111L538 112L539 115L542 117L544 117L545 117L544 118L547 119L549 120L551 121L551 122L551 123L549 121L547 121L546 123L548 124L547 125L546 125L545 128L544 128L544 127L544 126L545 125L544 123L543 122L542 122L541 121L539 120L538 119L536 119L534 117L531 116L529 114L528 111L527 111L525 110L523 110L522 112L521 112L518 114L513 113L509 114L508 115L508 117L506 119L502 119L502 120L500 122L499 124L500 126L499 127L498 129L496 129L494 131L491 132L488 131L486 132L485 133L484 133L483 132L482 131L479 130L478 131L477 131L475 131L476 129L475 127L474 127L474 126L474 124L475 123L475 122L476 120L476 119L475 118L475 117L475 115L474 114L478 112L481 112L485 112L488 113L490 113L495 113L496 111L497 106L494 103L492 101L488 100L487 98L491 97L496 98L495 95L497 96L504 94L505 92L507 91L509 91L511 90L513 86L517 85L519 85L520 84L522 84L523 85L524 83L524 82L524 81L523 79L522 76L523 76L524 75L526 75L527 74L529 73L529 74L528 75L529 76L530 77L530 78L529 77L527 79L528 81L528 82L530 82L530 83L533 83L535 82L538 83L539 84L541 83L545 82L549 81L552 81L552 82L555 82L555 81L559 80L558 78L559 76L560 74L563 73L565 75L567 75L568 73L568 71L567 72L565 71L565 69L568 68L572 68L575 68L578 68L581 67L578 65L573 65L568 67L564 67L562 66L559 65L560 62L558 59L560 58L562 56L569 53L571 52L570 51L566 50L562 51L559 53L559 54L555 57L550 59L548 63L550 65L552 66L550 70L547 70L546 75L544 77L541 77L539 79L536 80L535 77L533 74L531 70L529 68L523 71L520 72L516 71L515 68L514 61L516 59L524 57L529 54L534 50L541 45L546 43L553 39L559 38L564 38L568 36L573 36L578 36L587 38L583 38L586 40L589 39L594 41L601 41L612 45L614 46L614 48L611 49L607 50L594 48L592 48L597 50L597 54L601 55L603 56L603 55L601 53L603 52L610 54L612 53L610 51L617 49L619 49L622 50L624 48L621 46L623 45L621 43L628 44L630 45L627 46L627 47L629 48L633 48L634 46L640 44L649 42L651 42L649 44L652 44L654 43L659 43L663 42L667 44L670 42L667 40L668 39L676 40L680 41L690 44L692 43L689 41L686 40L687 39L685 37L685 36L690 34L692 31L694 30L702 31L702 33L700 35L701 36L702 38L702 42L705 43L703 45L698 49L701 50L702 49L705 48L706 46L708 45L707 44L708 42L705 41L704 40L707 37L703 35L708 33L707 31L709 31L710 33L709 35L712 36L711 34L715 33L721 32L726 34L724 32L724 29L728 28L735 28L741 28L739 27L742 25L745 25L751 23L758 23L759 22L766 22L769 22L775 21L780 21L781 20L783 19L790 18L795 18L791 19L797 20L798 21L800 20L809 20L815 22L817 23L816 24L813 25L806 26L804 27L807 28L811 28L814 28L815 30L817 29L821 28L830 29L831 30L842 31L842 29L848 29L853 29L857 30L858 32L857 33L860 36L865 37L867 34L872 35L877 34L882 35L884 34L889 35L887 32L890 31L915 33L918 34L925 37L936 36L942 36L944 38L944 40L947 40L951 40L956 40L961 40L966 40L971 43L974 42L972 40L973 39L982 39L988 39L996 41L1000 42ZM234 41L233 42L229 41L227 42L223 41L225 40L227 38L230 39L232 40L233 40L234 41ZM0 35L0 37L-3 37L-4 36L0 35ZM1000 35L1000 37L997 37L996 36L1000 35ZM0 35L3 35L7 35L6 36L4 36L0 37L0 35ZM248 40L248 43L252 41L256 43L255 45L257 47L260 45L262 42L262 39L266 39L270 40L274 41L274 43L272 44L274 46L274 47L268 49L265 49L262 48L261 50L258 52L257 53L254 55L250 55L248 57L248 58L245 59L241 61L238 64L237 66L237 70L241 70L242 73L244 75L248 74L253 75L255 76L257 78L261 79L264 80L268 80L271 80L271 83L272 85L274 88L278 91L280 90L282 87L280 83L278 81L283 80L286 78L287 76L287 74L285 72L282 70L285 67L284 65L283 60L285 60L290 60L293 61L295 60L297 61L301 62L302 64L307 64L307 66L308 70L310 70L312 72L316 70L319 67L321 66L323 68L326 72L329 75L328 77L332 78L335 80L339 81L341 82L342 84L344 84L345 85L345 88L343 90L341 90L337 91L333 94L329 94L323 94L318 94L316 94L313 96L310 97L306 101L302 103L305 103L309 99L315 97L319 97L322 98L319 100L320 103L321 105L325 106L329 106L332 103L332 105L334 106L330 108L324 109L322 110L318 112L316 112L316 110L321 108L317 108L314 108L314 109L311 110L308 111L305 112L304 114L303 114L303 116L304 117L305 117L305 116L306 117L306 118L304 118L302 118L300 119L299 119L298 119L295 120L299 119L300 120L296 120L294 120L295 120L294 121L295 121L294 123L292 125L292 124L291 124L290 124L291 125L291 126L292 127L291 128L289 130L290 128L288 127L288 125L287 126L288 128L286 127L288 128L288 131L289 131L289 132L290 135L288 137L285 137L283 139L282 139L280 140L280 141L277 143L275 144L274 146L274 148L274 150L275 152L276 154L276 155L278 159L278 161L277 162L277 163L276 164L275 163L274 162L273 161L272 159L270 157L270 156L270 154L270 152L267 150L266 150L264 151L263 151L262 150L260 149L257 149L254 149L252 149L251 150L252 150L252 151L252 152L251 152L250 152L248 152L245 151L243 151L241 151L239 151L237 151L234 154L232 155L230 156L230 157L230 159L230 161L229 164L229 166L228 170L228 171L229 173L229 174L230 176L232 178L233 180L234 181L237 182L238 183L240 182L242 182L244 181L246 181L248 180L249 178L249 176L249 175L251 174L254 174L257 174L258 173L259 174L259 175L257 177L257 179L257 180L256 183L255 182L255 183L255 184L255 185L255 186L255 187L254 188L253 189L254 190L254 189L255 190L256 189L257 189L259 190L260 189L261 189L262 189L263 189L264 189L265 189L266 189L266 190L267 190L268 191L269 192L269 193L269 194L268 195L268 196L268 197L268 198L268 199L267 200L268 201L267 202L268 203L268 204L269 206L271 207L272 208L273 208L274 209L275 209L276 208L278 207L279 207L280 207L282 207L283 208L284 208L285 209L287 209L289 207L290 207L290 206L290 204L292 203L294 202L296 202L298 201L299 200L301 199L302 199L302 200L302 201L300 202L301 203L301 204L300 206L301 208L302 208L303 206L302 205L302 203L305 202L305 200L306 200L307 202L309 202L310 203L311 204L313 204L316 204L318 205L320 205L321 204L325 204L328 204L326 204L327 206L329 206L331 207L331 209L333 209L334 210L336 211L338 213L338 214L339 214L340 216L341 217L345 217L347 217L350 217L351 218L353 218L356 221L357 222L358 223L360 228L361 229L361 230L359 233L360 234L365 234L365 237L367 235L371 236L375 238L377 239L376 241L379 240L385 241L389 241L393 244L397 247L399 248L401 248L402 249L403 252L404 254L402 258L401 260L397 264L395 267L393 270L392 272L392 277L391 281L391 283L390 284L390 288L387 291L386 294L384 295L383 297L380 297L376 298L374 299L371 300L368 302L365 305L365 307L365 309L365 312L364 313L362 315L359 319L357 322L355 323L354 326L352 327L351 329L347 330L345 330L344 330L341 329L339 329L338 328L338 329L341 331L341 333L342 334L342 336L340 339L335 341L330 341L327 341L327 343L327 345L327 346L326 347L323 348L320 347L319 347L320 350L321 351L323 350L324 352L321 352L319 354L319 357L318 358L315 358L313 360L312 362L315 364L318 365L317 367L313 369L312 372L309 373L308 374L309 377L311 379L310 379L307 379L306 379L303 380L303 383L302 383L298 382L295 380L292 379L291 377L292 375L290 373L290 369L291 366L294 364L290 363L293 360L293 356L297 357L298 351L296 350L295 354L294 353L294 349L295 344L297 342L296 340L296 337L297 336L298 332L300 328L302 323L301 319L302 317L301 314L303 310L304 305L304 299L305 293L305 288L305 284L302 283L301 282L296 279L291 276L289 274L288 272L288 271L286 267L283 262L280 257L279 255L278 253L276 252L274 250L275 249L274 246L275 245L277 243L278 241L278 240L277 241L275 240L276 239L275 236L276 236L277 234L278 232L278 231L279 231L281 229L282 228L281 227L282 226L284 226L285 224L286 223L285 222L285 220L285 218L285 217L285 215L284 213L283 212L282 211L283 210L282 210L282 209L280 208L279 209L278 209L277 210L276 211L278 212L277 213L275 213L275 212L274 212L273 211L272 211L271 210L270 210L270 211L270 210L268 210L267 209L268 209L268 208L267 208L266 207L265 207L265 206L264 205L264 206L264 207L263 206L262 206L262 205L262 204L262 203L261 203L262 203L261 202L260 201L259 200L258 199L256 197L257 197L257 196L256 196L256 197L254 197L253 196L252 196L251 196L250 195L248 195L247 195L245 194L244 193L241 190L239 189L237 188L235 189L233 190L232 190L230 189L228 189L225 187L223 187L220 186L218 184L217 184L215 183L213 183L211 181L208 180L207 178L206 177L207 176L208 175L208 174L207 173L206 171L205 170L203 167L200 165L199 163L197 162L196 162L196 160L195 159L193 158L193 156L191 156L190 154L188 153L188 152L187 150L186 148L186 147L184 146L183 146L181 145L181 146L181 147L181 150L182 151L184 153L185 153L186 154L187 156L188 157L188 158L190 159L191 162L192 163L192 164L193 166L194 166L195 167L196 168L196 169L195 170L194 170L194 168L192 167L190 165L188 165L188 163L188 161L187 160L185 159L184 159L182 158L180 156L181 156L182 156L183 155L183 154L181 152L179 151L178 149L177 148L176 145L175 143L174 142L172 140L171 140L171 139L169 139L168 138L166 138L165 137L165 136L162 133L160 129L160 128L158 127L156 125L156 123L154 121L155 119L155 117L154 115L155 112L156 107L155 103L154 101L154 99L158 100L159 103L160 102L160 99L159 97L158 97L153 94L151 93L146 92L144 90L145 88L141 87L141 85L137 83L137 81L136 80L133 79L133 77L129 75L128 72L125 72L120 72L117 71L111 68L109 67L104 66L100 67L95 65L91 64L88 65L89 67L87 67L84 67L82 68L79 69L78 67L79 65L82 64L82 63L78 65L76 66L72 68L74 70L72 72L69 73L66 74L65 75L61 76L60 78L57 79L55 79L52 80L49 80L47 81L42 82L45 80L48 80L51 78L54 78L55 77L59 75L60 74L62 73L62 71L64 70L61 71L60 70L58 71L56 70L56 71L55 69L52 70L50 70L50 69L50 68L49 67L45 67L43 66L41 65L41 64L39 63L40 61L42 59L43 58L45 58L47 58L49 57L51 57L53 56L53 55L51 54L53 53L52 53L49 54L48 55L46 54L42 54L38 54L37 53L33 51L37 50L43 48L45 48L45 50L51 50L49 48L45 47L43 46L41 44L37 43L38 42L43 42L47 41L47 39L50 38L53 38L58 36L61 37L65 35L69 36L71 37L73 36L77 37L81 38L84 37L90 38L95 39L97 39L101 38L105 39L108 40L114 40L118 42L121 42L123 41L127 40L131 40L135 39L139 38L141 40L143 39L144 38L146 38L151 40L154 38L155 41L158 40L159 39L163 39L167 41L173 42L177 42L180 42L184 43L180 45L185 45L192 45L195 44L198 46L201 45L198 44L200 43L203 43L205 42L207 43L210 44L213 44L218 45L222 45L227 45L226 43L229 43L233 44L233 46L235 44L237 44L238 41L235 40L232 39L232 36L236 34L239 34L242 35L246 38L243 40L248 40ZM183 30L181 32L188 31L192 32L195 31L197 32L199 34L201 33L199 30L201 30L204 30L207 31L209 34L210 36L214 38L220 39L219 40L215 40L216 41L215 42L210 42L206 41L202 41L197 42L189 43L185 43L184 42L180 41L177 41L174 39L176 39L180 38L184 38L188 38L182 37L176 37L172 37L171 36L177 35L173 35L168 35L171 32L173 31L180 30L183 30ZM210 29L207 31L203 29L204 29L208 29L210 29ZM288 30L288 31L285 31L282 31L279 31L278 31L275 30L275 29L277 28L283 29L288 30ZM260 30L262 32L264 30L271 28L276 31L276 33L281 32L284 31L290 33L294 34L294 35L299 35L302 36L309 37L311 39L314 41L309 42L315 44L320 45L324 47L328 48L327 50L322 53L319 52L315 49L311 49L311 51L314 52L317 54L319 54L320 57L319 59L316 58L309 56L313 59L316 60L316 61L309 60L303 59L299 57L300 56L296 55L292 54L284 55L282 54L284 52L289 52L295 52L294 51L295 49L298 46L297 45L296 44L292 43L286 42L288 41L285 40L283 39L281 38L279 39L274 40L264 39L258 38L254 38L251 37L254 36L250 35L249 33L252 30L254 29L262 28L260 30ZM221 28L225 29L230 28L230 29L228 31L232 32L231 34L227 35L224 35L222 34L215 32L215 31L221 31L218 30L221 28ZM899 30L895 30L889 30L891 28L895 28L899 29L899 30ZM241 31L238 33L235 33L233 31L233 29L235 28L237 27L243 27L249 28L244 31L241 31ZM165 35L158 36L157 35L150 34L151 33L153 30L156 29L153 27L162 27L166 27L173 27L176 28L179 29L176 30L169 32L165 34L165 35ZM919 25L915 26L911 26L906 25L907 24L912 24L919 25ZM240 25L238 26L234 26L231 25L233 24L237 23L239 24L240 25ZM903 23L901 25L891 25L886 26L880 24L882 22L886 22L893 22L903 23ZM226 20L229 22L229 23L227 25L223 25L220 25L220 23L215 23L215 21L218 21L222 20L226 21L226 20ZM199 22L201 23L203 22L206 22L206 24L205 25L195 25L188 27L184 27L184 26L189 25L177 25L173 24L177 22L179 21L187 22L192 23L197 24L193 21L196 20L198 20L199 22ZM660 37L658 37L649 37L648 36L643 35L643 33L646 33L646 31L651 29L649 28L655 26L655 25L661 23L670 22L679 21L684 20L689 20L691 21L689 22L680 23L671 24L662 27L658 30L654 32L655 35L660 37ZM237 19L240 20L246 20L248 21L247 22L250 23L252 23L256 23L260 24L264 23L270 23L275 23L278 24L278 25L277 26L272 27L269 26L261 27L255 27L251 26L243 25L242 24L242 23L239 21L233 21L230 20L231 19L237 19ZM177 18L177 20L175 21L172 21L167 22L163 23L159 22L163 20L169 18L173 18L177 18ZM239 18L238 18L233 18L232 17L238 17L240 18L239 18ZM194 18L189 18L185 17L187 17L191 16L195 17L194 18ZM569 17L562 18L558 18L559 17L558 16L564 15L565 16L569 17ZM195 15L192 16L187 16L187 15L190 14L192 14L195 15ZM234 17L230 17L227 16L226 15L226 14L230 14L231 15L235 16L234 17ZM222 16L223 17L219 17L214 16L208 16L211 15L207 14L207 13L212 13L220 14L222 16ZM792 16L776 17L781 13L784 13L786 13L793 15L792 16ZM551 12L560 14L553 15L551 17L549 18L548 20L544 20L538 18L541 17L537 17L531 14L529 12L537 11L538 12L542 12L543 11L547 11L551 12ZM571 10L576 11L572 12L564 13L556 12L555 12L551 11L548 10L557 9L561 10L564 9L571 10ZM642 10L638 10L636 10L635 11L632 11L629 10L631 10L625 9L630 9L634 9L635 10L636 9L639 9L643 9L642 10ZM778 14L772 15L764 14L759 13L757 11L753 10L760 8L766 8L772 9L778 12L778 14ZM258 12L262 13L258 14L253 16L248 16L242 16L239 15L239 14L241 13L236 13L233 12L231 11L233 9L235 9L238 8L237 8L243 8L247 9L252 10L256 10L258 12ZM310 2L317 3L323 3L328 4L328 5L321 6L315 6L312 7L318 7L312 9L307 9L302 12L297 12L295 13L286 13L290 13L288 14L291 15L288 16L284 17L282 18L278 19L279 19L284 19L284 20L276 22L269 21L261 21L257 21L251 21L251 20L256 19L255 17L257 17L264 18L260 16L256 16L258 15L263 14L264 13L260 12L259 10L266 11L268 11L273 10L266 10L257 10L252 9L249 8L246 7L246 6L250 5L253 5L258 5L263 4L266 4L269 5L271 3L275 3L280 2L288 2L290 3L298 2L304 2L310 2ZM425 1L442 4L437 5L426 5L411 5L413 5L423 5L431 6L436 5L439 6L436 8L443 7L456 6L465 6L466 8L455 10L453 10L444 11L451 11L448 13L445 15L445 18L449 19L444 20L440 20L445 22L446 24L443 25L446 27L440 27L443 28L442 29L438 30L435 30L438 32L438 33L433 32L431 32L435 33L439 35L440 37L435 38L432 37L429 35L430 37L427 38L434 38L438 39L430 41L423 43L415 44L412 44L409 45L405 48L399 50L397 50L393 51L389 52L387 53L387 55L386 57L381 59L382 61L381 64L380 66L376 67L371 64L366 64L363 63L361 60L357 57L355 55L355 52L351 50L352 48L350 47L353 43L357 42L358 41L359 39L356 40L354 40L352 41L348 40L348 38L349 37L352 37L357 37L352 36L350 35L347 35L345 34L348 32L346 31L344 29L341 26L337 25L337 24L330 22L324 22L316 22L310 22L306 21L302 19L309 19L315 18L303 18L296 17L297 15L307 14L317 13L319 12L311 11L313 10L323 8L327 7L326 6L333 5L341 5L350 5L353 6L360 4L367 5L371 6L376 6L370 5L370 4L379 2L389 2L393 1L403 1L425 1Z";

/* =========================================================
   LE MOTEUR DE LA LEÇON
   ========================================================= */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
function el(tag, attrs = {}, html = "") {
  const e = document.createElement(tag);
  for (const k in attrs) {
    if (k === "class") e.className = attrs[k];
    else if (k.startsWith("on")) e.addEventListener(k.slice(2), attrs[k]);
    else e.setAttribute(k, attrs[k]);
  }
  if (html) e.innerHTML = html;
  return e;
}
function shuffle(a) { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; }
/* shuffle options but never leave the correct answer always in the first place */
function shuffleOpts(opts) { let s = shuffle(opts); let tries = 0; while (s[0] === opts[0] && Math.random() < 0.67 && tries++ < 5) s = shuffle(opts); return s; }
function norm(s) {
  return String(s).toLowerCase().normalize("NFC").replace(/[’‘`]/g, "'").replace(/[“”]/g, '"')
    .replace(/[.,!?;:"«»…]/g, "").replace(/\s+/g, " ").trim();
}
/* same text without accents, œ or hyphens: used to be kind with learners who have an English keyboard */
function plain(s) {
  return norm(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/œ/g, "oe").replace(/æ/g, "ae").replace(/-/g, " ").replace(/\s+/g, " ").trim();
}
/* "exact" = perfect · "accent" = only accents or hyphens are missing · "" = wrong */
function matches(input, answers, strict) {
  const list = answers.split("|"), n = norm(input);
  if (list.some(a => norm(a) === n)) return "exact";
  if (!strict && list.some(a => plain(a).length > 2 && plain(a) === plain(input))) return "accent";
  return "";
}
function accentNote(input, answers) { const a = answers.split("|").find(x => plain(x) === plain(input)) || answers.split("|")[0]; return `✅ Presque parfait ! Attention aux accents : <b>${a}</b> `; }
const esc = t => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;");
function stripTags(s) { return String(s).replace(/<[^>]+>/g, ""); }
function toast(msg) { const t = $("#toast"); t.textContent = msg; t.classList.add("show"); clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove("show"), 2200); }
function confetti(n = 40) {
  const icons = ["🎉", "✨", "🎊", "⭐", "🥂", "🎆", "💛"];
  for (let i = 0; i < n; i++) {
    const c = el("span", { class: "confetti" }, icons[i % icons.length]);
    c.style.left = Math.random() * 100 + "vw";
    c.style.animationDuration = 2 + Math.random() * 2.5 + "s";
    c.style.animationDelay = Math.random() * 0.6 + "s";
    document.body.appendChild(c);
    setTimeout(() => c.remove(), 5500);
  }
}

/* ---------- state ---------- */
const STORE = "speakeasy-nouvelan-monde-v1";
let state = { ex: {}, stars: {}, chimes: {}, plan: [], av: "", survey: {}, comments: "", name: "", home: null, chap: 0, chapDone: {}, passport: {}, mute: false, voice: {}, accent: "fr-FR", voiceOk: false };
try { const s = JSON.parse(localStorage.getItem(STORE)); if (s) state = Object.assign(state, s); } catch (e) { }
function save() { try { localStorage.setItem(STORE, JSON.stringify(state)); } catch (e) { } updateStats(); }

/* ---------- speech: FRENCH VOICES ONLY, never autoplay ---------- */
let VOICES = [];
const vLang = v => (v.lang || "").replace("_", "-").toLowerCase();
const frVoices = () => VOICES.filter(v => vLang(v).startsWith("fr"));
const hasExactVoice = lang => frVoices().some(v => vLang(v) === lang.toLowerCase());
function loadVoices() { if ("speechSynthesis" in window) VOICES = speechSynthesis.getVoices() || []; }
if ("speechSynthesis" in window) {
  loadVoices();
  speechSynthesis.onvoiceschanged = () => { loadVoices(); renderVoiceStatus(); };
}
const PREFERRED = {
  "fr-fr": /thomas|audrey|aur[ée]lie|marie|denise|henri|vivienne|hortense|julie|paul|google fran/i,
  "fr-ca": /am[ée]lie|chantal|nicolas|sylvie|jean|antoine|thierry|caroline|claude/i,
  "fr-be": /aude|charline|g[ée]rard/i,
  "fr-ch": /ariane|fabrice|guillaume/i
};
const NOVELTY = /eddy|flo\b|grandma|grandpa|reed|rocko|sandy|shelley|jacques/i;
function sortedVoices(lang) {
  const want = lang.toLowerCase();
  const rank = v => (vLang(v) === want ? 0 : 100) + (NOVELTY.test(v.name) ? 40 : 0) + (/natural|enhanced|premium|online/i.test(v.name) ? 0 : 5) + ((PREFERRED[want] || PREFERRED["fr-fr"]).test(v.name) ? 0 : 10);
  return frVoices().slice().sort((a, b) => rank(a) - rank(b));
}
function pickVoice(lang) {
  if (!VOICES.length) loadVoices();
  const chosen = state.voice && state.voice[lang] && frVoices().find(v => v.voiceURI === state.voice[lang]);
  return chosen || sortedVoices(lang)[0] || null;
}
let warned = 0;
function speak(text, opts = {}) {
  const giveUp = () => { if (opts.onend) setTimeout(opts.onend, 900 + String(text).length * 60); };
  if (!("speechSynthesis" in window)) { toast("L’audio n’est pas disponible sur ce navigateur."); giveUp(); return; }
  const clean = stripTags(text).replace(/[\u{1F000}-\u{1FFFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}\u{200D}]/gu, "").replace(/[«»]/g, "").replace(/\s+/g, " ").trim();
  if (!clean) { giveUp(); return; }
  if (!opts.queue) speechSynthesis.cancel();
  const lang = $("#accentSel").value, v = pickVoice(lang);
  if (!v && VOICES.length) { /* voices exist, but none is French: do not read French with an English voice */
    if (Date.now() - warned > 8000) { warned = Date.now(); toast("🔇 Pas de voix française sur cet appareil : cliquez sur « 🔊 Voix » en haut."); }
    giveUp(); return;
  }
  const u = new SpeechSynthesisUtterance(clean);
  u.lang = v ? v.lang.replace("_", "-") : lang;
  if (v) u.voice = v;
  u.rate = parseFloat($("#rateSel").value) * (opts.rate || 1);
  u.pitch = opts.pitch || 1;
  if (opts.onend) u.onend = opts.onend;
  speechSynthesis.speak(u);
  return u;
}
const hush = () => { try { speechSynthesis.cancel(); } catch (e) { } };
function sayBtn(text, opts) { const b = el("button", { class: "say", title: "Écouter", "aria-label": "Écouter", type: "button" }, "🔊"); b.addEventListener("click", e => { e.stopPropagation(); speak(text, opts); }); return b; }

/* =========================================================
   STEP 0 · INSTALL A FRENCH VOICE
   ========================================================= */
const VOICE_STEPS = {
  win: { icon: "🪟", name: "Windows", steps: [
    "Open <b>Settings</b> (Windows key + I).",
    "Choose <b>Time &amp; language</b>, then <b>Speech</b>.",
    "Under <b>Manage voices</b>, click <b>Add voices</b>.",
    "Search for <b>French (France)</b>, tick it and click <b>Add</b>. For the Quebec accent, add <b>French (Canada)</b> too.",
    "Wait for the download, then <b>close your browser completely</b> and open this lesson again."],
    tip: "💡 The easiest way on Windows: open this lesson in <b>Microsoft Edge</b>. It has very natural French voices, with nothing to install. In <b>Chrome</b> on a computer, look for the voice “Google français” in the list above." },
  mac: { icon: "🍎", name: "Mac", steps: [
    "Open the Apple menu (top left of the screen), then <b>System Settings</b>.",
    "In the list on the left, choose <b>Accessibility</b>, then <b>Read &amp; Speak</b> (it is called <b>Spoken Content</b> on older versions).",
    "Next to <b>System voice</b>, open the menu and choose <b>Manage Voices…</b> (or click the ⓘ button).",
    "Find <b>French (France)</b> and download a voice, for example <b>Thomas</b> or <b>Audrey</b>. Choose “Enhanced” or “Premium” if you can: it sounds more natural. For Quebec: <b>French (Canada)</b>.",
    "Close your browser completely and open this lesson again."],
    tip: "💡 You don’t need to change your Mac’s language or its main voice. You only download the French voice." },
  ios: { icon: "📱", name: "iPhone / iPad", steps: [
    "Open <b>Settings</b>, then <b>Accessibility</b>.",
    "Tap <b>Read &amp; Speak</b> (on iOS 18 and earlier: <b>Spoken Content</b>).",
    "Tap <b>Voices</b>, then <b>French</b>.",
    "Choose a voice, for example <b>Thomas</b> or <b>Audrey</b>, and tap the ☁️ download button.",
    "Close Safari or Chrome completely, then open this lesson again."],
    tip: "💡 No sound at all? Turn the volume up and check that your iPhone is not in silent mode." },
  android: { icon: "🤖", name: "Android", steps: [
    "Open <b>Settings</b>, then <b>Accessibility</b> (or search for “text-to-speech” in Settings).",
    "Tap <b>Text-to-speech output</b>.",
    "Choose <b>Speech Services by Google</b> as the preferred engine, then tap the ⚙️ button.",
    "Tap <b>Install voice data</b>, choose <b>French (France)</b> and tap download. For Quebec: <b>French (Canada)</b>.",
    "Close your browser and open this lesson again."],
    tip: "💡 The names of the menus change a little from one phone to another. The search box in Settings is the quickest way." },
  chromeos: { icon: "💻", name: "Chromebook", steps: [
    "Open <b>Settings</b>, then <b>Accessibility</b>.",
    "Choose <b>Text-to-Speech</b>, then open the <b>Text-to-Speech voice settings</b>.",
    "Choose a voice for <b>French</b> and press Play to test it.",
    "Close the browser and open this lesson again."],
    tip: "💡 If you don’t see French, open the settings of the Google speech engine on the same page to add it." }
};
function detectOS() {
  const ua = navigator.userAgent;
  if (/iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1)) return "ios";
  if (/Android/.test(ua)) return "android";
  if (/CrOS/.test(ua)) return "chromeos";
  if (/Mac/.test(ua)) return "mac";
  return "win";
}
const TEST_LINE = "Bonjour et bienvenue ! Je vous souhaite une très bonne année en français.";
function renderVoiceGuide() {
  const box = $("#voiceGuide"); if (!box) return;
  const open = !state.voiceOk || box.dataset.open === "1";
  box.innerHTML = "";
  box.classList.toggle("folded", !open);
  if (!open) {
    const b = el("button", { class: "vg-folded", type: "button" }, `<span class="vg-dot"></span> 🔊 Étape 0 : la voix française <small>· change or install a voice</small> <span class="chev">▼</span>`);
    b.addEventListener("click", () => { box.dataset.open = "1"; renderVoiceGuide(); });
    box.appendChild(b); renderVoiceStatus(); return;
  }
  box.appendChild(el("div", { class: "vg-head" }, `<span class="vg-num">Étape 0</span><div><h2>🔊 Installez la voix française</h2><p>Before you start, let’s make sure you hear a real <b>French accent</b>. It takes about two minutes, and you only do it once.</p></div>`));
  const grid = el("div", { class: "vg-grid" });
  const left = el("div", { class: "vg-test" });
  left.append(el("h3", {}, "1. Test your voice"), el("div", { class: "vg-status", id: "vgStatus", role: "status" }));
  const t = el("button", { class: "btn red big", type: "button" }, "🔊 Tester la voix");
  t.addEventListener("click", () => { warned = 0; speak(TEST_LINE); });
  left.append(t, el("p", { class: "vg-line" }, `« ${TEST_LINE} »`), el("div", { id: "vgPicker" }));
  const ok = el("button", { class: "btn gold", type: "button" }, "✅ J’entends l’accent français ! <small>(I can hear it)</small>");
  ok.addEventListener("click", () => { state.voiceOk = true; box.dataset.open = ""; save(); renderVoiceGuide(); toast("🎆 Parfait ! Choisissez une ville et bon voyage !"); $("#tabs").scrollIntoView({ behavior: "smooth" }); });
  left.appendChild(ok);
  const right = el("div", { class: "vg-install" }, `<h3>2. No French voice? Install one (free)</h3>`);
  const tabs = el("div", { class: "vg-tabs" }), area = el("div", { class: "vg-steps" });
  const show = k => {
    const o = VOICE_STEPS[k];
    $$(".vg-tab", tabs).forEach(x => x.classList.toggle("active", x.dataset.os === k));
    area.innerHTML = `<ol>${o.steps.map(x => `<li>${x}</li>`).join("")}</ol><p class="vg-tip">${o.tip}</p>`;
  };
  const mine = detectOS();
  Object.entries(VOICE_STEPS).forEach(([k, o]) => {
    const b = el("button", { class: "vg-tab", type: "button", "data-os": k }, `${o.icon} ${o.name}${k === mine ? " <small>(your device)</small>" : ""}`);
    b.addEventListener("click", () => show(k)); tabs.appendChild(b);
  });
  right.append(tabs, area);
  grid.append(left, right); box.appendChild(grid);
  show(mine); renderVoiceStatus();
}
function renderVoiceStatus() {
  const list = frVoices(), kind = list.length ? "ok" : VOICES.length ? "no" : "maybe";
  const btn = $("#voiceBtn"); if (btn) btn.dataset.kind = kind;
  const box = $("#voiceGuide"); if (box) box.dataset.kind = kind;
  const st = $("#vgStatus"); if (!st) return;
  st.className = "vg-status " + kind;
  st.innerHTML = kind === "ok" ? `🟢 <b>${list.length} French ${list.length === 1 ? "voice" : "voices"} found</b> on this device. Press the button and listen!`
    : kind === "no" ? "🔴 <b>No French voice on this device yet.</b> Follow the steps to install one, then come back."
    : "🟠 Your browser hasn’t shown its list of voices yet. Press the button. If you hear an English accent or nothing, follow the steps.";
  const p = $("#vgPicker"); p.innerHTML = "";
  if (!list.length) return;
  const lang = $("#accentSel").value, cur = pickVoice(lang);
  const sel = el("select", { class: "gap-select" });
  sortedVoices(lang).forEach(v => { const o = el("option", {}); o.value = v.voiceURI; o.textContent = `${v.name} (${v.lang})`; if (v === cur) o.selected = true; sel.appendChild(o); });
  sel.addEventListener("change", () => { state.voice = state.voice || {}; state.voice[lang] = sel.value; save(); speak(TEST_LINE); });
  const lab = el("label", { class: "vg-pick" }, "Choose the voice you like best:"); lab.appendChild(sel); p.appendChild(lab);
}
$("#voiceBtn").addEventListener("click", () => { const b = $("#voiceGuide"); b.dataset.open = "1"; renderVoiceGuide(); b.scrollIntoView({ behavior: "smooth", block: "start" }); });

/* ---------- accent keys: appear when you write ---------- */
(function accentKeys() {
  const bar = $("#accentBar"); let field = null;
  const typing = e => e.matches && e.matches("input[type=text], input[type=search], input:not([type]), textarea");
  "é è ê ë à â ç ù û ô î ï œ ’".split(" ").forEach(c => {
    const b = el("button", { type: "button", tabindex: "-1" }, c);
    b.addEventListener("pointerdown", e => e.preventDefault());
    b.addEventListener("mousedown", e => e.preventDefault());
    b.addEventListener("click", () => {
      if (!field) return;
      const a = field.selectionStart ?? field.value.length, z = field.selectionEnd ?? a;
      field.setRangeText(c, a, z, "end"); field.focus();
      field.dispatchEvent(new Event("input", { bubbles: true }));
    });
    bar.appendChild(b);
  });
  document.addEventListener("focusin", e => { if (typing(e.target)) { field = e.target; bar.classList.add("show"); } else if (!bar.contains(e.target)) bar.classList.remove("show"); });
  document.addEventListener("focusout", () => setTimeout(() => { if (!typing(document.activeElement || document.body)) bar.classList.remove("show"); }, 150));
})();


/* ---------- global toggles ---------- */
function applyEn() { document.body.classList.toggle("no-en", !$("#enToggle").checked); }
$("#enToggle").addEventListener("change", applyEn);
$("#muteToggle").addEventListener("change", () => { state.mute = !$("#muteToggle").checked; save(); });
$("#accentSel").value = state.accent || "fr-FR";
$("#accentSel").addEventListener("change", () => {
  state.accent = $("#accentSel").value; save(); renderVoiceGuide();
  const n = { "fr-FR": "Accent de France", "fr-CA": "🍁 Accent du Québec", "fr-BE": "Accent belge", "fr-CH": "Accent suisse" }[state.accent];
  toast(hasExactVoice(state.accent) ? n : n + " : cette voix n’est pas installée sur votre appareil.");
});

/* ---------- tabs ---------- */
$$(".tab").forEach(t => t.addEventListener("click", () => openTab(t.dataset.tab)));
function openTab(name) {
  $$(".tab").forEach(x => x.classList.toggle("active", x.dataset.tab === name));
  $$(".panel").forEach(p => p.classList.toggle("active", p.id === "panel-" + name));
  if (name === "review") renderSummary();
  const top = $("#tabs").getBoundingClientRect().top + window.scrollY - 60;
  if (window.scrollY > top) window.scrollTo({ top, behavior: "smooth" });
}

/* ---------- stats ---------- */
const TOTAL_EX = GRAMMAR.length * 4 + 1; /* + the culture quiz */
const totalGames = () => GAMES.length + LIVE_GAMES.length;
function exStats() {
  let score = 0, done = 0;
  for (const id in state.ex) {
    const e = state.ex[id]; const vals = Object.values(e.res || {});
    score += vals.filter(Boolean).length;
    if (vals.length >= e.total) done++;
  }
  return { score, done };
}
function updateStats() {
  const { score, done } = exStats();
  const stars = Object.values(state.stars).reduce((a, b) => a + b, 0);
  const played = Object.keys(state.stars).length;
  $("#statScore").textContent = score;
  $("#statDone").textContent = done;
  $("#statStars").textContent = stars;
  const pct = Math.min(100, Math.round((done + played + chaptersDoneCount()) / (TOTAL_EX + totalGames() + NCH) * 100));
  $("#progressFill").style.width = pct + "%";
  $("#progressText").textContent = pct + "%";
  $$(".unit-btn").forEach(b => {
    const u = GRAMMAR.find(g => g.id === b.dataset.unit); let s = 0, t = 0;
    ["mcq", "gap", "order", "fix"].forEach(k => { const e = state.ex[u.id + "-" + k]; t += u[k].length; if (e) s += Object.values(e.res).filter(Boolean).length; });
    b.querySelector(".u-score").textContent = s + "/" + t;
  });
  $$(".game-tile").forEach(t => { const s = state.stars[t.dataset.game] || 0; t.querySelector(".gstars").textContent = s ? "⭐".repeat(s) : ""; });
  const sc = $("#statChapters"); if (sc) sc.textContent = chaptersDoneCount();
}
function award(game, stars) {
  stars = Math.max(0, Math.min(3, stars));
  const prev = state.stars[game];
  if (prev === undefined || stars > prev) state.stars[game] = stars;
  save();
  if (stars >= 2) { confetti(); SFX.win(); }
}

/* =========================================================
   2. VOCABULARY
   ========================================================= */
let vocabMode = "list", flashIdx = 0, flashList = [];
function renderVocabSelect() {
  const sel = $("#vocabCat");
  sel.appendChild(el("option", { value: "all" }, "🌟 Toutes les catégories"));
  VOCAB.forEach(c => sel.appendChild(el("option", { value: c.id }, `${c.name} (${c.words.length})`)));
  sel.value = VOCAB[0].id;
  sel.addEventListener("change", renderVocab);
  $("#vocabSearch").addEventListener("input", renderVocab);
  $$(".seg-btn").forEach(b => b.addEventListener("click", () => { $$(".seg-btn").forEach(x => x.classList.toggle("active", x === b)); vocabMode = b.dataset.mode; renderVocab(); }));
  $("#flashcard").addEventListener("click", () => $("#flashcard").classList.toggle("flipped"));
  $("#flashcard").addEventListener("keydown", e => { if (e.key === " " || e.key === "Enter") { e.preventDefault(); $("#flashcard").classList.toggle("flipped"); } });
  $("#fPrev").addEventListener("click", () => { flashIdx = (flashIdx - 1 + flashList.length) % flashList.length; showFlash(); });
  $("#fNext").addEventListener("click", () => { flashIdx = (flashIdx + 1) % flashList.length; showFlash(); });
  $("#fSay").addEventListener("click", () => { const w = flashList[flashIdx]; if (w) speak(w[1] + ". " + w[4]); });
  $("#fEnFirst").addEventListener("change", showFlash);
  const t = $("#frQcTable");
  t.appendChild(el("div", { class: "ukus-item head" }, "<b>🥖 En France</b><b>🍁 Au Québec</b>"));
  FR_QC.forEach(([fr, qc]) => t.appendChild(el("div", { class: "ukus-item" }, `<span>${fr}</span><span>${qc}</span>`)));
}
function currentWords() {
  const id = $("#vocabCat").value, q = plain($("#vocabSearch").value);
  let words = id === "all" ? VOCAB.flatMap(c => c.words) : VOCAB.find(c => c.id === id).words;
  if (q) words = VOCAB.flatMap(c => c.words).filter(w => plain(w[1]).includes(q) || plain(w[2]).includes(q));
  return words;
}
function renderVocab() {
  const id = $("#vocabCat").value;
  const cat = VOCAB.find(c => c.id === id);
  $("#catIntro").textContent = $("#vocabSearch").value ? "Résultats de la recherche" : (cat ? cat.intro : "Tous les mots du Nouvel An au même endroit !");
  const words = currentWords();
  $("#vocabList").classList.toggle("hidden", vocabMode !== "list");
  $("#flashArea").classList.toggle("hidden", vocabMode !== "cards");
  if (vocabMode === "list") {
    const list = $("#vocabList"); list.innerHTML = "";
    words.forEach(w => {
      const c = el("div", { class: "vcard" });
      if (w[5]) c.appendChild(el("span", { class: "vtag" }, w[5]));
      const top = el("div", { class: "vtop" }, `<span class="vicon">${w[0]}</span><div><div class="vword">${w[1]}</div><div class="vfr en">${w[2]}</div></div>`);
      const b = sayBtn(w[1]); b.style.marginLeft = "auto"; top.appendChild(b);
      c.appendChild(top);
      c.appendChild(el("div", { class: "vdef" }, w[3]));
      const ex = el("div", { class: "vex" }); ex.appendChild(sayBtn(w[4])); ex.appendChild(el("i", {}, w[4])); c.appendChild(ex);
      list.appendChild(c);
    });
    if (!words.length) list.innerHTML = "<p class='center'>Aucun mot trouvé. Essayez une autre recherche !</p>";
  } else { flashList = shuffle(words); flashIdx = 0; showFlash(); }
}
function showFlash() {
  const w = flashList[flashIdx]; if (!w) return;
  $("#flashcard").classList.remove("flipped");
  const enFirst = $("#fEnFirst").checked;
  setTimeout(() => {
    $("#fIcon").textContent = w[0];
    $("#fFront").textContent = enFirst ? w[2] : w[1];
    $("#fWord").textContent = enFirst ? w[1] : w[2];
    $("#fDef").textContent = w[3];
    $("#fEx").textContent = "« " + w[4] + " »";
    $("#fCount").textContent = (flashIdx + 1) + " / " + flashList.length;
  }, 150);
}

/* =========================================================
   EXERCISE ENGINE
   ========================================================= */
function exState(id, total) { if (!state.ex[id]) state.ex[id] = { res: {}, total }; state.ex[id].total = total; return state.ex[id]; }
function record(id, total, idx, ok, box) {
  const s = exState(id, total);
  if (s.res[idx] === undefined) { s.res[idx] = ok; save(); }
  ok ? SFX.ok() : SFX.no();
  refreshScore(id, total, box);
  if (Object.keys(s.res).length === total) {
    const good = Object.values(s.res).filter(Boolean).length;
    if (good === total) { confetti(30); toast("🌟 Parfait ! " + good + "/" + total); }
    else toast("✅ Exercice terminé : " + good + "/" + total);
  }
}
function refreshScore(id, total, box) {
  const s = state.ex[id]; const good = s ? Object.values(s.res).filter(Boolean).length : 0;
  const n = s ? Object.keys(s.res).length : 0;
  $(".ex-score", box).textContent = `Score : ${good} / ${total}` + (n && n < total ? ` · encore ${total - n}` : "");
}
/* "Je ___ mange ___" + "ne / pas" → "Je ne mange pas" */
function fillBlanks(q, right) { const p = right.split(" / "); let k = 0; return q.split("___").length > 2 ? q.replace(/___/g, () => p[Math.min(k++, p.length - 1)]) : fullSentence(q, right); }
function fullSentence(q, ans) { return q.replace(/\s*\([^)]*\)/, "").replace("___", ans.split("|")[0]); }

function renderExercise(container, cfg) {
  const { id, title, level, instr, type, items } = cfg;
  const total = items.length;
  const box = el("div", { class: "ex-box" });
  box.appendChild(el("div", { class: "ex-head" }, `<h4>${title} <span class="level">${"⭐".repeat(level)}</span></h4><span class="ex-score"></span>`));
  box.appendChild(el("p", { class: "ex-instr" }, instr + (cfg.en ? `<span class="en">${cfg.en}</span>` : "")));
  const list = el("div"); box.appendChild(list);
  const draw = () => {
    list.innerHTML = "";
    items.forEach((it, i) => list.appendChild(ITEM[type](it, i, (ok) => record(id, total, i, ok, box))));
    refreshScore(id, total, box);
  };
  const foot = el("div", { class: "ex-foot" });
  foot.appendChild(el("button", { class: "btn ghost small", onclick: () => { delete state.ex[id]; save(); draw(); toast("♻️ Exercice remis à zéro"); } }, "♻️ Recommencer cet exercice"));
  box.appendChild(foot);
  draw();
  container.appendChild(box);
}

const ITEM = {
  mcq(it, i, done) {
    const [q, opts, hint] = it, right = opts[0];
    const d = el("div", { class: "q" });
    d.appendChild(el("div", { class: "q-text" }, `<span class="q-num">${i + 1}</span>${q.replace(/___/g, "<b>_____</b>")}`));
    const o = el("div", { class: "opts" });
    const fb = el("div", { class: "fb" });
    shuffleOpts(opts).forEach(op => {
      const b = el("button", { class: "opt", type: "button" }, op);
      b.addEventListener("click", () => {
        const ok = op === right;
        $$(".opt", o).forEach(x => { x.disabled = true; if (x.textContent === right) x.classList.add("right"); });
        if (!ok) b.classList.add("wrongpick");
        d.classList.add(ok ? "correct" : "wrong");
        fb.className = "fb " + (ok ? "ok" : "no");
        fb.innerHTML = ok ? "✅ Correct ! " : `❌ Pas tout à fait. La réponse est : <b>${right}</b>. ${hint ? "💡 " + hint : ""} `;
        if (q.includes("___")) fb.appendChild(sayBtn(fillBlanks(q, right)));
        done(ok);
      });
      o.appendChild(b);
    });
    d.append(o, fb);
    return d;
  },
  gap(it, i, done) {
    const [q, ans, hint] = it;
    const d = el("div", { class: "q" });
    const parts = q.split("___");
    const inp = el("input", { class: "gap-input", type: "text", autocomplete: "off", autocapitalize: "off", spellcheck: "false", "aria-label": "Votre réponse" });
    const t = el("div", { class: "q-text" }, `<span class="q-num">${i + 1}</span>`);
    t.appendChild(document.createTextNode(parts[0])); t.appendChild(inp); t.appendChild(document.createTextNode(parts[1] || ""));
    d.appendChild(t);
    const fb = el("div", { class: "fb" }), hintBox = el("div", { class: "hint hidden" });
    let tried = false;
    const check = () => {
      if (!inp.value.trim()) { inp.classList.add("shake"); setTimeout(() => inp.classList.remove("shake"), 400); return; }
      const m = matches(inp.value, ans), ok = !!m;
      inp.classList.toggle("ok", ok); inp.classList.toggle("no", !ok);
      d.classList.toggle("correct", ok); d.classList.toggle("wrong", !ok);
      fb.className = "fb " + (ok ? "ok" : "no");
      fb.innerHTML = m === "exact" ? "✅ Correct ! " : m ? accentNote(inp.value, ans) : "❌ Essayez encore, ou cliquez sur 💡 Indice.";
      if (ok) fb.appendChild(sayBtn(fullSentence(q, m === "exact" ? inp.value : ans.split("|").find(x => plain(x) === plain(inp.value)))));
      if (!tried) { tried = true; done(ok); }
    };
    inp.addEventListener("keydown", e => { if (e.key === "Enter") check(); });
    const act = el("div", { class: "q-actions" });
    act.appendChild(el("button", { class: "btn small", type: "button", onclick: check }, "✔ Vérifier"));
    act.appendChild(el("button", { class: "btn ghost small", type: "button", onclick: () => { const a = ans.split("|")[0]; hintBox.innerHTML = `💡 ${hint || ""} · Ça commence par <b>${a.slice(0, 1)}…</b> (${a.length} caractères)`; hintBox.classList.remove("hidden"); } }, "💡 Indice"));
    act.appendChild(el("button", { class: "btn ghost small", type: "button", onclick: () => { inp.value = ans.split("|")[0]; if (!tried) { tried = true; done(false); } inp.classList.add("ok"); fb.className = "fb ok"; fb.innerHTML = "👀 Voici la réponse. "; fb.appendChild(sayBtn(fullSentence(q, inp.value))); } }, "👀 Réponse"));
    d.append(act, hintBox, fb);
    return d;
  },
  order(it, i, done) {
    const [main, alt] = it;
    const END = /\s*[.?!]$/, punct = (main.match(END) || [""])[0];
    const chunks = main.replace(END, "").split("|");
    const answers = [chunks.join(" ")];
    if (alt) answers.push(alt.replace(END, "").split("|").join(" "));
    const d = el("div", { class: "q" });
    d.appendChild(el("div", { class: "q-text" }, `<span class="q-num">${i + 1}</span>Construisez la phrase : cliquez sur les mots dans le bon ordre.`));
    const built = el("div", { class: "built" }), bank = el("div", { class: "tiles" });
    const punctSpan = el("span", { style: "font-weight:900;font-size:1.3rem;align-self:center" }, punct);
    const fb = el("div", { class: "fb" });
    let tried = false;
    const reset = () => {
      built.innerHTML = ""; bank.innerHTML = ""; built.appendChild(punctSpan);
      let mix = shuffle(chunks); let n = 0; while (mix.join(" ") === chunks.join(" ") && n++ < 10) mix = shuffle(chunks);
      mix.forEach(c => bank.appendChild(tile(c)));
    };
    const tile = (txt) => {
      const b = el("button", { class: "tile", type: "button" }, txt);
      b.addEventListener("click", () => { if (b.parentElement === bank) built.insertBefore(b, punctSpan); else bank.appendChild(b); });
      return b;
    };
    const sentence = () => $$(".tile", built).map(t => t.textContent).join(" ");
    const act = el("div", { class: "q-actions" });
    act.appendChild(el("button", { class: "btn small", type: "button", onclick: () => {
      if ($$(".tile", bank).length) { fb.className = "fb no"; fb.textContent = "Utilisez d’abord tous les mots !"; return; }
      const ok = answers.some(a => norm(a) === norm(sentence()));
      d.classList.toggle("correct", ok); d.classList.toggle("wrong", !ok);
      fb.className = "fb " + (ok ? "ok" : "no"); fb.innerHTML = ok ? "✅ L’ordre est parfait ! " : "❌ Pas tout à fait. Cliquez sur un mot pour l’enlever et essayez encore.";
      if (ok) fb.appendChild(sayBtn(sentence() + punct));
      if (!tried) { tried = true; done(ok); }
    } }, "✔ Vérifier"));
    act.appendChild(el("button", { class: "btn ghost small", type: "button", onclick: () => { reset(); fb.textContent = ""; d.classList.remove("correct", "wrong"); } }, "↺ Recommencer"));
    act.appendChild(el("button", { class: "btn ghost small", type: "button", onclick: () => { fb.className = "fb"; fb.innerHTML = `💡 La phrase commence par <b>${chunks[0]}</b>.`; } }, "💡 Indice"));
    act.appendChild(el("button", { class: "btn ghost small", type: "button", onclick: () => {
      built.innerHTML = ""; bank.innerHTML = ""; chunks.forEach(c => built.appendChild(tile(c))); built.appendChild(punctSpan);
      if (!tried) { tried = true; done(false); }
      fb.className = "fb ok"; fb.innerHTML = "👀 Voici la réponse. "; fb.appendChild(sayBtn(chunks.join(" ") + punct));
    } }, "👀 Réponse"));
    reset();
    d.append(built, bank, act, fb);
    return d;
  },
  fix(it, i, done) {
    const [wrong, ans, hint] = it;
    const d = el("div", { class: "q" });
    d.appendChild(el("div", { class: "q-text" }, `<span class="q-num">${i + 1}</span>🔎 <span style="text-decoration:underline wavy #ff8fa3">${wrong}</span>`));
    const inp = el("input", { class: "gap-input", type: "text", style: "width:100%", autocomplete: "off", spellcheck: "false" });
    inp.value = wrong;
    const fb = el("div", { class: "fb" }), hintBox = el("div", { class: "hint hidden" });
    let tried = false;
    const check = () => {
      const strict = ans.split("|").some(a => plain(a) === plain(wrong)); /* the mistake IS the accent */
      const m = matches(inp.value, ans, strict), ok = !!m;
      inp.classList.toggle("ok", ok); inp.classList.toggle("no", !ok);
      d.classList.toggle("correct", ok); d.classList.toggle("wrong", !ok);
      fb.className = "fb " + (ok ? "ok" : "no");
      fb.innerHTML = m === "exact" ? "✅ Bravo, la phrase est corrigée ! " : m ? accentNote(inp.value, ans) : "❌ Il y a encore une erreur. Cliquez sur 💡 Indice.";
      if (ok) fb.appendChild(sayBtn(inp.value));
      if (!tried) { tried = true; done(ok); }
    };
    inp.addEventListener("keydown", e => { if (e.key === "Enter") check(); });
    const act = el("div", { class: "q-actions" });
    act.appendChild(el("button", { class: "btn small", type: "button", onclick: check }, "✔ Vérifier"));
    act.appendChild(el("button", { class: "btn ghost small", type: "button", onclick: () => { hintBox.textContent = "💡 " + hint; hintBox.classList.remove("hidden"); } }, "💡 Indice"));
    act.appendChild(el("button", { class: "btn ghost small", type: "button", onclick: () => { inp.value = ans.split("|")[0]; inp.classList.add("ok"); if (!tried) { tried = true; done(false); } fb.className = "fb ok"; fb.innerHTML = "👀 La phrase correcte : "; fb.appendChild(sayBtn(inp.value)); } }, "👀 Réponse"));
    d.append(inp, act, hintBox, fb);
    return d;
  }
};

/* =========================================================
   4. GRAMMAR
   ========================================================= */
function renderGrammar() {
  const p = $("#unitPicker");
  GRAMMAR.forEach((u, i) => {
    const b = el("button", { class: "unit-btn" + (i === 0 ? " active" : ""), "data-unit": u.id }, `${u.icon} ${i + 1}. ${u.title}<span class="u-score">0/0</span>`);
    b.addEventListener("click", () => { $$(".unit-btn").forEach(x => x.classList.toggle("active", x === b)); showUnit(u); });
    p.appendChild(b);
  });
  showUnit(GRAMMAR[0]);
}
function showUnit(u) {
  const a = $("#unitArea"); a.innerHTML = "";
  const rc = el("div", { class: "rule-card" }, `<h3>${u.icon} ${u.title}</h3>${u.rule}<p class="en"><b>EN</b> · ${u.en}</p><p><b>Exemples :</b></p>`);
  u.examples.forEach(x => { const r = el("div", { class: "rule-ex" }); r.appendChild(sayBtn(x)); r.appendChild(el("span", {}, x)); rc.appendChild(r); });
  a.appendChild(rc);
  renderExercise(a, { id: u.id + "-mcq", title: "Niveau 1 · Choisissez la bonne réponse", level: 1, instr: "Cliquez sur la bonne réponse. La correction est immédiate. ", en: "Click the correct answer.", type: "mcq", items: u.mcq });
  renderExercise(a, { id: u.id + "-gap", title: "Niveau 2 · Complétez", level: 2, instr: "Écrivez le ou les mots manquants, puis cliquez sur Vérifier. Besoin d’aide ? 💡 Indice. ", en: "Type the missing word(s). Use the accent keys at the bottom of the screen.", type: "gap", items: u.gap });
  renderExercise(a, { id: u.id + "-order", title: "Niveau 3 · L’ordre des mots", level: 3, instr: "Cliquez sur les mots pour construire la phrase. ", en: "Click the words to build the sentence. Click a word again to remove it.", type: "order", items: u.order });
  renderExercise(a, { id: u.id + "-fix", title: "Niveau 4 · Trouvez et corrigez l’erreur", level: 4, instr: "Il y a UNE erreur dans chaque phrase. Corrigez la phrase dans la case. ", en: "Each sentence has ONE mistake. Correct it in the box.", type: "fix", items: u.fix });
  speakDice(u, a);
  const nav = el("div", { class: "btn-row", style: "justify-content:center" });
  const idx = GRAMMAR.indexOf(u);
  if (idx < GRAMMAR.length - 1) nav.appendChild(el("button", { class: "btn gold", onclick: () => { $$(".unit-btn")[idx + 1].click(); $("#unitPicker").scrollIntoView({ behavior: "smooth" }); } }, "Unité suivante ▶"));
  a.appendChild(nav);
  updateStats();
}

/* =========================================================
   5. SPEAK & WRITE
   ========================================================= */
$$(".sub-tab").forEach(b => b.addEventListener("click", () => {
  $$(".sub-tab").forEach(x => x.classList.toggle("active", x === b));
  $$(".sub-panel").forEach(p => p.classList.toggle("active", p.id === "sub-" + b.dataset.sub));
}));

let playing = false;
function renderDialogues() {
  const sel = $("#dialogueSel");
  DIALOGUES.forEach((d, i) => sel.appendChild(el("option", { value: i }, d.title)));
  sel.addEventListener("change", () => showDialogue(DIALOGUES[sel.value]));
  showDialogue(DIALOGUES[0]);
}
function showDialogue(d) {
  hush(); playing = false;
  const a = $("#dialogueArea"); a.innerHTML = "";
  const speakers = [...new Set(d.lines.map(l => l[0]))];
  const pitch = { [speakers[0]]: 1.08, [speakers[1]]: 0.9, [speakers[2]]: 1.2 };
  const scene = el("div", { class: "scene" });
  scene.appendChild(el("div", { class: "scene-intro" }, `🎬 <b>${d.setting}</b><br><span class="en">${d.en}</span>`));
  const ctrl = el("div", { class: "btn-row" });
  const roleSel = el("select", { class: "gap-select" }, `<option value="">🎭 Jeu de rôle : j’écoute seulement</option>` + speakers.map(s => `<option value="${s}">🎭 Je suis ${s}</option>`).join(""));
  const bubbles = el("div", { class: "bubbles" });
  const playBtn = el("button", { class: "btn" }, "▶ Écouter tout le dialogue");
  const stopBtn = el("button", { class: "btn ghost" }, "⏹ Arrêter");
  const hideBtn = el("button", { class: "btn ghost" }, "🙈 Cacher le texte (défi d’écoute)");
  hideBtn.addEventListener("click", () => { bubbles.classList.toggle("hide-text"); hideBtn.textContent = bubbles.classList.contains("hide-text") ? "👀 Montrer le texte (transcription)" : "🙈 Cacher le texte (défi d’écoute)"; });
  stopBtn.addEventListener("click", () => { playing = false; speechSynthesis.cancel(); $$(".bubble", bubbles).forEach(b => b.style.outline = ""); });
  playBtn.addEventListener("click", () => {
    speechSynthesis.cancel(); playing = true; let i = 0;
    const nodes = $$(".bubble", bubbles);
    const next = () => {
      nodes.forEach(n => n.style.outline = "");
      if (!playing || i >= d.lines.length) { playing = false; return; }
      const [who, en] = d.lines[i]; const node = nodes[i]; i++;
      node.style.outline = "3px solid var(--gold)"; node.scrollIntoView({ behavior: "smooth", block: "nearest" });
      if (roleSel.value === who) setTimeout(next, 1800 + en.length * 70);
      else speak(en, { pitch: pitch[who], onend: () => setTimeout(next, 350) });
    };
    next();
  });
  ctrl.append(playBtn, stopBtn, hideBtn, roleSel);
  scene.appendChild(ctrl);
  d.lines.forEach(([who, en, fr]) => {
    const side = who === speakers[0] ? "a" : "b";
    const b = el("div", { class: "bubble " + side });
    b.appendChild(el("span", { class: "b-av" }, avatarFor(who)));
    b.appendChild(sayBtn(en, { pitch: pitch[who] }));
    b.appendChild(el("div", {}, `<span class="who">${who}</span><span class="btext">${en}</span><span class="en btext">${fr}</span>`));
    bubbles.appendChild(b);
  });
  scene.appendChild(el("p", { class: "tiny" }, "🎭 Jeu de rôle : choisissez votre personnage. Quand c’est votre tour, l’audio s’arrête et vous lisez la phrase à voix haute.<span class=\"en\"> Role-play: choose a character. On your turn, the audio pauses so you can say the line.</span>"));
  scene.appendChild(bubbles);
  a.appendChild(scene);
}

function renderPhrases() {
  const wrap = el("div", { class: "phrase-groups" });
  PHRASES.forEach(g => {
    const c = el("div", { class: "card phrase-group" }, `<h3>${g.icon} ${g.title}</h3>`);
    const ul = el("ul", { class: "phr-list" });
    g.items.forEach(([en, fr]) => { const li = el("li"); li.appendChild(sayBtn(en)); li.appendChild(el("div", {}, `<b>${en}</b><span class="en">${fr}</span>`)); ul.appendChild(li); });
    c.appendChild(ul); wrap.appendChild(c);
  });
  $("#phraseArea").appendChild(wrap);
}

function renderWriting() {
  const area = $("#writingArea");
  WRITING.forEach(w => {
    const c = el("div", { class: "card", style: "margin-bottom:16px" });
    c.appendChild(el("h3", {}, `${w.title} <span class="en" style="font-size:.9rem">(${w.en})</span>`));
    c.appendChild(el("ol", {}, w.tips.map(t => `<li>${t}</li>`).join("")));
    c.appendChild(el("p", { class: "en tiny" }, "EN · " + w.tipsEn));
    const showBtn = el("button", { class: "btn ghost small" }, "👀 Montrer les modèles");
    const models = el("div", { class: "models" });
    const tabs = el("div", { class: "level-tabs" });
    const txt = el("div", { class: "letter" });
    const listen = el("button", { class: "btn small" }, "🔊 Écouter");
    let cur = "A2";
    ["A2", "B1"].forEach(lv => {
      const b = el("button", { class: "level-tab" + (lv === "A2" ? " active" : "") }, lv === "A2" ? "🟢 Modèle A2" : "🔵 Modèle B1");
      b.addEventListener("click", () => { cur = lv; $$(".level-tab", tabs).forEach(x => x.classList.toggle("active", x === b)); txt.textContent = w.models[lv]; });
      tabs.appendChild(b);
    });
    txt.textContent = w.models.A2;
    listen.addEventListener("click", () => speak(w.models[cur].replace(/Objet\s:/, "")));
    const copy = el("button", { class: "btn ghost small" }, "📋 Copier");
    copy.addEventListener("click", () => copyText(w.models[cur]));
    models.append(tabs, txt, el("div", { class: "btn-row" }));
    $(".btn-row", models).append(listen, copy);
    showBtn.addEventListener("click", () => { models.classList.toggle("show"); showBtn.textContent = models.classList.contains("show") ? "🙈 Cacher les modèles" : "👀 Montrer les modèles"; });
    c.append(showBtn, models);
    area.appendChild(c);
  });
  // builder
  const b = el("div", { class: "card" });
  b.innerHTML = `<h3>🛠️ J’écris mon message</h3><p>Remplissez les cases : votre message apparaît en dessous. Ensuite, changez-le, copiez-le et envoyez-le !</p><p class="en">Fill in the boxes: your message appears below. Then change it, copy it and send it!</p>`;
  const f = el("div", { class: "builder" }, `
    <label>Type de message<select id="bType"><option value="thanks">💌 Remercier</option><option value="inv">📩 Inviter</option><option value="yes">✅ Accepter</option><option value="no">❌ Refuser</option></select></label>
    <label>J’écris à…<select id="bReg"><option value="chere">une amie (Chère… / tu)</option><option value="cher">un ami (Cher… / tu)</option><option value="vous">une personne que je vouvoie (vous)</option></select></label>
    <label>Prénom ou nom<input id="bTo" value="Sophie"></label>
    <label>Mon prénom<input id="bFrom" value="${state.name || "Alex"}"></label>
    <label>Quand ?<input id="bWhen" value="le 31 décembre"></label>
    <label class="bf-inv">À quelle heure ?<input id="bTime" value="20 heures"></label>
    <label class="bf-inv">Qui vient ?<input id="bWho" value="Mes parents et ma sœur"></label>
    <label class="bf-thanks">J’ai adoré… (un plat)<input id="bFood" value="la bûche glacée"></label>
    <label class="bf-thanks">Mon moment préféré<input id="bMoment" value="le compte à rebours"></label>
    <label class="bf-thanks">Merci aussi pour…<input id="bGift" value="la jolie photo"></label>
    <label class="bf-no">Ma raison<input id="bReason" value="je travaille ce soir-là"></label>`);
  const out = el("textarea", { class: "letter", rows: 12, style: "width:100%;font-family:inherit" });
  const row = el("div", { class: "btn-row" });
  row.append(el("button", { class: "btn small", onclick: () => speak(out.value) }, "🔊 Écouter"), el("button", { class: "btn ghost small", onclick: () => copyText(out.value) }, "📋 Copier mon message"));
  b.append(f, out, row);
  area.appendChild(b);
  const v = id => $("#" + id).value.trim();
  const build = () => {
    const t = v("bType");
    $$(".bf-inv", f).forEach(x => x.classList.toggle("hidden", t !== "inv"));
    $$(".bf-thanks", f).forEach(x => x.classList.toggle("hidden", t !== "thanks"));
    $$(".bf-no", f).forEach(x => x.classList.toggle("hidden", t !== "no"));
    const vous = v("bReg") === "vous", hi = v("bReg") === "chere" ? "Chère" : v("bReg") === "cher" ? "Cher" : "Bonjour";
    const p = (tu, vo) => vous ? vo : tu, bye = p("Bises", "Cordialement"), bye2 = p("Je t’embrasse", "Bien cordialement");
    const T = {
      thanks: `${hi} ${v("bTo")},\n\nMerci beaucoup pour ${p("ton", "votre")} accueil ${v("bWhen")}. J’ai passé un très bon moment !\n\nJ’ai adoré ${v("bFood")}, et mon moment préféré, c’était ${v("bMoment")}.\n\nMerci aussi pour ${v("bGift")} : ça me plaît beaucoup !\n\nJe ${p("te", "vous")} souhaite une très belle année, pleine de joie et de santé.\n\n${bye2},\n${v("bFrom")}`,
      inv: `${hi} ${v("bTo")},\n\nCette année, je fête le Nouvel An à la maison et ${p(v("bReg") === "cher" ? "tu es le bienvenu" : "tu es la bienvenue", "ce serait un plaisir de vous accueillir")} !\n\nC’est ${v("bWhen")} à ${v("bTime")}, chez moi. Il y aura aussi ${v("bWho").charAt(0).toLowerCase() + v("bWho").slice(1)}.\n\n${p("Tu peux", "Pourriez-vous")} me répondre avant le 20 décembre ?\n\nÀ très bientôt !\n${bye},\n${v("bFrom")}`,
      yes: `${hi} ${v("bTo")},\n\nMerci beaucoup pour ${p("ton", "votre")} invitation. Je viens avec grand plaisir ${v("bWhen")} !\n\nÀ quelle heure est-ce que je peux arriver ? Est-ce que je peux apporter quelque chose ? Un dessert, peut-être ?\n\nÀ bientôt,\n${v("bFrom")}`,
      no: `${hi} ${v("bTo")},\n\nMerci beaucoup pour ${p("ton", "votre")} invitation. Malheureusement, je ne peux pas venir ${v("bWhen")} : ${v("bReason")}.\n\nC’est vraiment dommage ! On peut se voir en janvier pour manger la galette des rois ?\n\n${p("Passe", "Passez")} une très belle soirée !\n${bye},\n${v("bFrom")}`
    };
    out.value = T[t];
  };
  f.addEventListener("input", build); f.addEventListener("change", build); build();
}

function renderDiscuss() {
  const sel = $("#discussSel");
  DISCUSS.forEach((d, i) => sel.appendChild(el("option", { value: i }, d.title)));
  sel.addEventListener("change", () => showDiscuss(DISCUSS[sel.value]));
  showDiscuss(DISCUSS[0]);
}
function showDiscuss(d) {
  const a = $("#discussArea"); a.innerHTML = "";
  a.appendChild(el("p", { class: "tiny" }, `🧠 Grammaire à utiliser : <b>${d.grammar}</b>. Répondez avec <b>je</b>, puis comparez avec les modèles.<span class="en"> Answer with “je”, then compare with the models.</span>`));
  d.qs.forEach(([q, a2, b1], i) => {
    const box = el("div", { class: "discuss-q" });
    const line = el("div", { class: "qline" }); line.appendChild(sayBtn(q)); line.appendChild(el("span", {}, `${i + 1}. ${q}`));
    const btn = el("button", { class: "btn ghost small", style: "margin-top:8px" }, "👀 Montrer les réponses modèles");
    const m = el("div", { class: "models" });
    [["🟢 A2", a2], ["🔵 B1", b1]].forEach(([lv, t]) => { const r = el("div", { class: "rule-ex" }); r.appendChild(sayBtn(t)); r.appendChild(el("span", {}, `<b>${lv}</b> · ${t}`)); m.appendChild(r); });
    btn.addEventListener("click", () => { m.classList.toggle("show"); btn.textContent = m.classList.contains("show") ? "🙈 Cacher les réponses modèles" : "👀 Montrer les réponses modèles"; });
    box.append(line, btn, m); a.appendChild(box);
  });
}

/* ---------- recorder ---------- */
let mediaRec = null, recChunks = [], recTimerInt = null, recCount = 0;
$("#recStart").addEventListener("click", async () => {
  if (!navigator.mediaDevices || !window.MediaRecorder) { toast("L’enregistrement n’est pas disponible sur ce navigateur."); return; }
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    mediaRec = new MediaRecorder(stream); recChunks = [];
    mediaRec.ondataavailable = e => e.data.size && recChunks.push(e.data);
    mediaRec.onstop = () => {
      stream.getTracks().forEach(t => t.stop());
      const type = mediaRec.mimeType || "audio/webm";
      const blob = new Blob(recChunks, { type });
      const url = URL.createObjectURL(blob);
      const ext = type.includes("mp4") ? "m4a" : type.includes("ogg") ? "ogg" : "webm";
      recCount++;
      const item = el("div", { class: "rec-item" }, `<b>🎙️ Enregistrement ${recCount}</b>`);
      const au = el("audio", { controls: "", src: url });
      const dl = el("a", { class: "btn ghost small", href: url, download: `mon-enregistrement-nouvel-an-${recCount}.${ext}` }, "⬇️ Télécharger");
      const del = el("button", { class: "btn ghost small" }, "🗑️");
      del.addEventListener("click", () => item.remove());
      item.append(au, dl, del); $("#recList").prepend(item);
    };
    mediaRec.start();
    $("#recorder").classList.add("recording");
    $("#recStart").disabled = true; $("#recStop").disabled = false;
    const t0 = Date.now();
    recTimerInt = setInterval(() => { const s = Math.floor((Date.now() - t0) / 1000); $("#recTimer").textContent = String(Math.floor(s / 60)).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0"); }, 500);
  } catch (e) { toast("🎙️ Autorisez le micro pour vous enregistrer."); }
});
$("#recStop").addEventListener("click", () => {
  if (mediaRec && mediaRec.state !== "inactive") mediaRec.stop();
  clearInterval(recTimerInt); $("#recorder").classList.remove("recording");
  $("#recStart").disabled = false; $("#recStop").disabled = true;
});

function copyText(t) {
  if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(t).then(() => toast("📋 Copié !"), () => fallbackCopy(t));
  else fallbackCopy(t);
}
function fallbackCopy(t) { const ta = el("textarea"); ta.value = t; document.body.appendChild(ta); ta.select(); try { document.execCommand("copy"); toast("📋 Copié !"); } catch (e) { toast("Copiez le texte à la main, s’il vous plaît."); } ta.remove(); }

/* =========================================================
   SOUND EFFECTS (tiny, generated, can be muted)
   ========================================================= */
let AC = null;
function tone(freq, dur = 0.12, type = "sine", vol = 0.15, delay = 0) {
  if (state.mute) return;
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    const o = AC.createOscillator(), g = AC.createGain();
    o.type = type; o.frequency.value = freq; o.connect(g); g.connect(AC.destination);
    const t = AC.currentTime + delay;
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    o.start(t); o.stop(t + dur + 0.02);
  } catch (e) { }
}
const SFX = {
  ok() { tone(880, .12, "triangle"); tone(1320, .18, "triangle", .12, .1); },
  no() { tone(200, .22, "sawtooth", .08); },
  win() { [523, 659, 784, 1047].forEach((f, i) => tone(f, .22, "triangle", .14, i * .12)); },
  whoosh() { tone(400, .3, "sine", .06); tone(800, .25, "sine", .05, .08); },
  pop() { tone(660, .08, "square", .06); },
  bell() { tone(1568, .5, "sine", .1); tone(2093, .6, "sine", .06, .05); }
};

function person(av, name, line, opts = {}) {
  const p = el("div", { class: "person" + (opts.cls ? " " + opts.cls : "") });
  p.appendChild(el("div", { class: "p-av" }, av));
  if (name) p.appendChild(el("div", { class: "p-name" }, name));
  if (line) { const b = el("div", { class: "p-bubble" }, line); b.addEventListener("click", () => speak(line)); p.appendChild(b); }
  return p;
}
function glossify(text) {
  let html = text.replace(/&/g, "&amp;").replace(/</g, "&lt;");
  Object.keys(GLOSS).sort((a, b) => b.length - a.length).forEach(k => {
    const re = new RegExp("(^|[^\\w>])(" + k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")(?![\\w<])", "i");
    html = html.replace(re, `$1<span class="gloss" data-g="${GLOSS[k]}">$2</span>`);
  });
  return html;
}
function bindGloss(root) {
  $$(".gloss", root).forEach(g => g.addEventListener("click", e => { e.stopPropagation(); toast(g.textContent + " = " + g.dataset.g); speak(g.textContent); }));
}
function fly(stage, from, to, icon, dur = 1300, cb) {
  const f = el("div", { class: "flyer" }, icon);
  stage.appendChild(f); SFX.whoosh();
  const a = f.animate([
    { left: from[0] + "%", top: from[1] + "%", transform: "scale(.6) rotate(-10deg)" },
    { left: (from[0] + to[0]) / 2 + "%", top: Math.min(from[1], to[1]) - 30 + "%", transform: "scale(1.4) rotate(10deg)", offset: .5 },
    { left: to[0] + "%", top: to[1] + "%", transform: "scale(.7) rotate(0)" }
  ], { duration: dur, easing: "ease-in-out", fill: "forwards" });
  a.onfinish = () => { f.remove(); cb && cb(); };
}
function miniGameBox(title, instr) {
  const b = el("div", { class: "mini-game" }, `<div class="mg-head"><span class="mg-badge">🎮 Mini-jeu</span><h4>${title}</h4></div><p class="ex-instr">${instr}</p>`);
  return b;
}

/* ---------- drapeaux dessinés (Windows n’affiche pas les drapeaux en emoji) ---------- */
const FR3 = `<rect width="10" height="20" fill="#0a2a8c"/><rect x="10" width="10" height="20" fill="#fff"/><rect x="20" width="10" height="20" fill="#e1303f"/>`;
const LYS = (x, y) => `<path transform="translate(${x} ${y})" d="M0-3C1.3-1.6 1.2-.2.5 1H2.2C1.6-.2 2.2-1.5 3.1-1.2 3.9-.8 3.2.9 1.9 1.3H.6L1.1 3H-1.1L-.6 1.3H-1.9C-3.2.9-3.9-.8-3.1-1.2-2.2-1.5-1.6-.2-2.2 1H-.5C-1.2-.2-1.3-1.6 0-3z" fill="#fff"/>`;
const FLAG_SVG = {
  re: FR3, pa: FR3,
  br: `<rect width="10" height="20" fill="#111"/><rect x="10" width="10" height="20" fill="#ffd90c"/><rect x="20" width="10" height="20" fill="#ef3340"/>`,
  dk: `<rect width="10" height="20" fill="#00853f"/><rect x="10" width="10" height="20" fill="#fdef42"/><rect x="20" width="10" height="20" fill="#e31b23"/><polygon points="15,6.4 15.9,9 18.6,9 16.4,10.7 17.2,13.4 15,11.8 12.8,13.4 13.6,10.7 11.4,9 14.1,9" fill="#00853f"/>`,
  mq: `<rect width="30" height="10" fill="#00853f"/><rect y="10" width="30" height="10" fill="#111"/><polygon points="0,0 15,10 0,20" fill="#e31b23"/>`,
  qc: `<rect width="30" height="20" fill="#003da5"/><path d="M15 0v20M0 10h30" stroke="#fff" stroke-width="4"/>${LYS(6.5, 4)}${LYS(23.5, 4)}${LYS(6.5, 16)}${LYS(23.5, 16)}`
};
CITY_ORDER.forEach(k => { CITIES[k].flag = `<svg class="flag" viewBox="0 0 30 20" role="img" aria-label="Drapeau : ${CITIES[k].country}">${FLAG_SVG[k]}</svg>`; });

/* ---------- six villes dessinées : nuit, coucher de soleil, jour ---------- */
const SKY = {
  night: ["#070720", "#1b1650", "#4a2a7a"], dusk: ["#2b1c5c", "#a0416f", "#f7a65a"],
  day: ["#58b4ea", "#a9dcf5", "#e6f6fd"], winterday: ["#8fa9c4", "#c4d3e2", "#edf2f7"]
};
let sceneId = 0;
function citySVG(key, mode = "night", cls = "") {
  const id = "sc" + (++sceneId), day = mode === "day", dusk = mode === "dusk";
  const winter = CITIES[key].season === "winter";
  const sky = SKY[day && winter ? "winterday" : mode];
  const C = day ? { far: "#93a5bd", mid: "#6f83a0", near: "#4f6283", win: "#dbe8f5", water: winter ? "#7f97ad" : "#2f9fd0" } : dusk ? { far: "#6b3a72", mid: "#4a2a62", near: "#2c1b4b", win: "#ffd98a", water: "#5a3270" } : { far: "#2a2560", mid: "#1d1a4a", near: "#12103a", win: "#ffd36b", water: "#141245" };
  const W = `url(#${id}w)`, T = (d, u, n) => day ? d : dusk ? u : n;
  const b = (x, w, h, c = C.mid, base = 345) => `<rect x="${x}" y="${base - h}" width="${w}" height="${h}" fill="${c}"/><rect x="${x + 3}" y="${base - h + 5}" width="${w - 6}" height="${h - 8}" fill="${W}"/>`;
  const palm = (x, y, s = 1, f = 1) => { const g = T("#2f7d4f", "#2a1a45", "#0f2f3f"), t = T("#8a6a4a", "#2a1a45", "#1a1838"); return `<g transform="translate(${x} ${y}) scale(${s * f} ${s})"><path d="M-5 0Q2-60 14-112L20-110Q10-58 7 0z" fill="${t}"/><g fill="${g}"><path d="M17-112Q-18-140-52-108Q-20-122 17-106z"/><path d="M17-112Q-6-160-44-152Q-10-146 15-108z"/><path d="M17-112Q24-164 64-160Q34-146 20-108z"/><path d="M17-112Q56-138 84-104Q50-120 18-106z"/><path d="M17-110Q46-104 58-66Q38-94 14-104z"/><path d="M17-110Q-10-100-26-62Q-10-90 18-104z"/></g></g>`; };
  const boat = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})" fill="${T("#fff", "#ffdcae", "#a39ee0")}"><path d="M-20 0H22L15 9H-14z"/><path d="M0-3V-46L-18-3z"/><path d="M4-3V-38L20-3z"/></g>`;
  let art = "", water = true;
  if (key === "re") {
    const a = T("#7d9a7a", "#6b356d", "#29245f"), c = T("#5b8562", "#4c2760", "#1c1a4b"), e = T("#3f7350", "#331c4d", "#121238");
    art = `<path d="M0 345V268L70 236L130 176L176 196L238 112L276 142L330 84L372 128L430 104L486 172L548 150L616 214L690 236L800 280V345z" fill="${a}"/><path d="M330 84L352 150L372 128zM238 112L250 176L276 142zM548 150L560 208L590 186z" fill="${c}" opacity=".55"/><path d="M0 345V300L90 268L190 292L300 246L420 290L520 262L640 296L800 268V345z" fill="${c}"/><path d="M0 345V322Q200 300 400 322T800 316V345z" fill="${e}"/>
    <g><polygon points="520,272 640,272 622,240 538,240" fill="${T("#c0503f", "#8e2f4c", "#6a2a5e")}"/><path d="M520 272h120v7H520z" fill="#fff" opacity=".85"/><path d="M522 279l5 8 5-8 5 8 5-8 5 8 5-8 5 8 5-8 5 8 5-8 5 8 5-8 5 8 5-8 5 8 5-8 5 8 5-8 5 8 5-8 5 8 5-8z" fill="#fff" opacity=".85"/><rect x="528" y="284" width="104" height="60" fill="${T("#ffe9a8", "#e9a66b", "#a98a4e")}"/><rect x="570" y="300" width="20" height="44" fill="${T("#2f9f98", "#5c2f63", "#2a2560")}"/><rect x="542" y="300" width="16" height="20" fill="${day ? "#2f9f98" : "#ffe08a"}"/><rect x="602" y="300" width="16" height="20" fill="${day ? "#2f9f98" : "#ffe08a"}"/></g>
    ${palm(96, 348, 1.15)}${palm(168, 350, .85, -1)}${palm(706, 350, 1.05, -1)}<path d="M0 345Q180 334 380 345T800 342V356H0z" fill="${T("#f4dca6", "#c98a6b", "#5b4e9e")}"/>`;
  }
  if (key === "pa") {
    const st = T("#7b6a58", "#3b2050", "#c79a4a"), st2 = T("#8b7a67", "#4a2a62", "#e0b45c");
    const h = (x, w, ht) => `${b(x, w, ht, T("#d9ceb8", "#6a3f6e", "#2a2560"))}<path d="M${x} ${345 - ht}l5-22h${w - 10}l5 22z" fill="${T("#6d7888", "#3a2356", "#191642")}"/><rect x="${x + w * .25}" y="${345 - ht - 16}" width="7" height="9" fill="${C.win}"/><rect x="${x + w * .6}" y="${345 - ht - 16}" width="7" height="9" fill="${C.win}"/>`;
    let lat = ""; for (let y = 150; y < 236; y += 14) { const t = (y - 60) / 180, w = 6 + t * t * 26; lat += `M${400 - w} ${y}L${400 + w} ${y + 13}M${400 + w} ${y}L${400 - w} ${y + 13}`; }
    art = `${h(0, 74, 92)}${h(76, 62, 108)}${h(140, 70, 88)}${h(610, 66, 98)}${h(678, 58, 84)}${h(738, 62, 104)}
    <path d="M396 60h8l4 74 8 74 20 62 40 75h-32q-14-46-44-46t-44 46h-32l40-75 20-62 8-74z" fill="${st}"/><path d="M400 34v30" stroke="${st}" stroke-width="3"/><path d="${lat}" stroke="${T("#5e5042", "#24133a", "#7a5a22")}" stroke-width="1.4" fill="none"/><rect x="380" y="134" width="40" height="8" fill="${st2}"/><rect x="352" y="244" width="96" height="12" rx="2" fill="${st2}"/>
    ${mode === "night" ? Array.from({ length: 34 }, (_, i) => { const y = 66 + i * 8, w = 4 + Math.pow((y - 60) / 180, 2) * 26; return `<circle cx="${(400 + ((i * 37) % 21 - 10) / 10 * w).toFixed(0)}" cy="${y}" r="1.8" fill="#fff8d8"/>`; }).join("") + `<path d="M400 38L170 0H250zM400 38L640 0H560z" fill="#fff4c4" opacity=".16"/>` : ""}
    <g fill="${T("#cdbd9f", "#8a5a72", "#8f84c9")}"><path d="M218 345v-88h108v88h-30v-34q0-24-24-24t-24 24v34z"/><rect x="212" y="246" width="120" height="13"/><rect x="224" y="232" width="96" height="14"/></g><g stroke="${T("#8c7d62", "#4a2a62", "#5a50a0")}" stroke-width="2" fill="none"><path d="M224 276h20M300 276h20M224 300h16M304 300h16"/></g>`;
  }
  if (key === "br") {
    water = false; const m = T("#dfe7ee", "#d79ab0", "#b9b6ea"), k = `url(#${id}m)`;
    const P = [[190, 92], [136, 138], [244, 138], [190, 178], [136, 224], [244, 224], [190, 262], [96, 190], [284, 190]];
    const L = [[0, 1], [0, 2], [0, 3], [1, 4], [2, 5], [3, 6], [4, 6], [5, 6], [1, 3], [2, 3], [7, 1], [7, 4], [8, 2], [8, 5]];
    const gable = (x, w, ht, c) => `<path d="M${x} 345V${345 - ht}h${w * .14}v-14h${w * .14}v-14h${w * .14}q${w * .08}-16 ${w * .16} 0h${w * .14}v14h${w * .14}v14h${w * .14}V345z" fill="${c}"/><rect x="${x + 5}" y="${345 - ht + 6}" width="${w - 10}" height="${ht - 26}" fill="${W}"/>`;
    const g1 = T("#c9a56a", "#8a4e5e", "#5b4a86"), g2 = T("#b98d5c", "#6d3a5c", "#463a76");
    art = `${b(0, 60, 66, C.far)}${b(300, 60, 80, C.far)}<path d="M136 224L104 345M244 224L276 345M190 262V345" stroke="${m}" stroke-width="7"/><path d="${L.map(([i, j]) => `M${P[i][0]} ${P[i][1]}L${P[j][0]} ${P[j][1]}`).join("")}" stroke="${m}" stroke-width="6"/>${P.map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="24" fill="${k}"/>`).join("")}
    ${gable(430, 58, 118, g1)}${gable(488, 54, 132, g2)}<rect x="542" y="226" width="106" height="119" fill="${g1}"/><rect x="548" y="234" width="94" height="86" fill="${W}"/><path d="M542 226l10-14h86l10 14z" fill="${C.near}"/><path d="M582 226V128l13-66 13 66v98z" fill="${T("#d8bd8b", "#b56f74", "#8a7bd0")}"/><path d="M587 150h16M587 172h16M587 194h16" stroke="${T("#8d713f", "#5c2f55", "#ffd36b")}" stroke-width="4"/><path d="M595 62V46" stroke="${T("#a98a4e", "#ffcf6b", "#ffd36b")}" stroke-width="3"/>${gable(648, 54, 126, g2)}${gable(702, 56, 114, g1)}${b(758, 42, 88, C.far)}
    <rect y="345" width="800" height="75" fill="${T("#c3c7cd", "#4b2857", "#1b1848")}"/><path d="M0 362H800M0 384H800M60 345l-40 75M200 345l-26 75M340 345l-10 75M480 345l8 75M620 345l28 75M740 345l44 75" stroke="${T("#a7adb6", "#6b3a72", "#322c70")}" stroke-width="2"/>`;
  }
  if (key === "dk") {
    const br = T("#b47a46", "#7c3f3e", "#8a5a4a"), st = T("#ede4d2", "#d8977a", "#b7a6e8"), bb = T("#8d6f56", "#3a1f45", "#1a1740"), lf = T("#5d8a4a", "#2f1b45", "#14304a");
    art = `${b(0, 46, 70, C.far)}${b(48, 54, 96, C.far)}${b(106, 44, 78, C.mid)}${b(560, 48, 88, C.far)}${b(612, 54, 62, C.mid)}
    <path d="M150 345Q250 236 372 262Q440 286 486 345z" fill="${T("#c9a06a", "#7a3d5a", "#2b2560")}"/><path d="M288 262l60-4 40 40-120 6z" fill="${T("#dcb884", "#8f4b5c", "#3a3278")}"/>
    <g fill="${br}"><path d="M300 262L312 176Q316 158 332 152L346 162L352 262z"/><circle cx="338" cy="140" r="12"/><path d="M330 160L286 122L292 116L340 150z"/><circle cx="282" cy="112" r="8"/><path d="M276 112L250 96L252 91L282 104z"/><path d="M346 166L382 196L404 236L394 240L370 206L346 194z"/><circle cx="380" cy="178" r="9"/><path d="M376 188L396 206L408 262L384 262z"/></g>
    <path d="M512 345L520 150h22l8 195z" fill="${st}"/><path d="M517 230h29M516 270h31" stroke="${T("#c9b896", "#a96a63", "#8a7bd0")}" stroke-width="3"/><polygon points="531,112 536,126 551,126 539,135 543,149 531,141 519,149 523,135 511,126 526,126" fill="${T("#1f9a54", "#ffd36b", "#ffd36b")}"/>
    <g fill="${bb}"><path d="M690 345Q700 290 694 246L664 214L700 236L690 196L712 232L726 190L732 234L768 204L744 244Q738 296 752 345z"/></g><g fill="${lf}"><ellipse cx="664" cy="208" rx="26" ry="13"/><ellipse cx="692" cy="190" rx="26" ry="13"/><ellipse cx="728" cy="184" rx="28" ry="13"/><ellipse cx="768" cy="200" rx="28" ry="13"/></g>
    <path d="M0 345Q200 336 420 345T800 343V354H0z" fill="${T("#efcf97", "#c07a62", "#4b3f8c")}"/>`;
  }
  if (key === "mq") {
    const v = T("#5f8a72", "#5c2f66", "#25215a"), v2 = T("#477a5c", "#42245a", "#191746");
    art = `<path d="M260 345L380 262L452 176L486 140L512 128L534 142L560 178L640 256L800 320V345z" fill="${v}"/><path d="M486 140L500 200L512 128zM534 142L540 210L560 178z" fill="${v2}" opacity=".6"/><ellipse cx="516" cy="122" rx="62" ry="12" fill="#fff" opacity="${T(.85, .4, .16)}"/><path d="M0 345V306Q110 262 240 300T480 306T800 300V345z" fill="${v2}"/>
    <g><rect x="196" y="244" width="26" height="100" fill="${T("#f3ead8", "#d99a86", "#a79be0")}"/><polygon points="194,244 224,244 209,166" fill="${T("#c8573f", "#8f2f4c", "#ff8ac4")}"/><path d="M209 166V150M203 157H215" stroke="${T("#666", "#ffcf6b", "#fff")}" stroke-width="2.5"/><rect x="203" y="262" width="12" height="20" fill="${C.win}"/></g>
    ${[[120, "#ffb84d"], [154, "#6fd3ff"], [230, "#ff8a7a"], [266, "#ffe08a"], [302, "#8fe0a8"], [338, "#ffb8dc"]].map(([x, c], i) => `<g opacity="${T(1, .8, .62)}"><rect x="${x}" y="${296 + i % 2 * 5}" width="32" height="${49 - i % 2 * 5}" fill="${c}"/><polygon points="${x - 3},${297 + i % 2 * 5} ${x + 35},${297 + i % 2 * 5} ${x + 16},${280 + i % 2 * 5}" fill="${T("#b9503f", "#7a2f4c", "#5a2a5e")}"/></g><rect x="${x + 6}" y="312" width="7" height="10" fill="${C.win}"/><rect x="${x + 19}" y="312" width="7" height="10" fill="${C.win}"/>`).join("")}
    ${palm(52, 352, 1.2)}${palm(724, 354, 1.25, -1)}${palm(660, 350, .8)}`;
  }
  if (key === "qc") {
    water = false; const ro = T("#4d8f7d", "#46306a", "#2f6a72"), br = T("#b5714f", "#8a4660", "#5a3a78"), sn = T("#fff", "#f3d2dc", "#a8a3e4");
    const tur = (x, w, y, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${br}"/><rect x="${x + 3}" y="${y + 5}" width="${w - 6}" height="${h - 8}" fill="${W}"/><polygon points="${x - 3},${y} ${x + w + 3},${y} ${x + w / 2},${y - w * 1.05}" fill="${ro}"/><path d="M${x + w / 2} ${y - w * 1.05}l${w * .24} ${w * .5}h-${w * .48}z" fill="${sn}" opacity=".85"/>`;
    const hs = (x, w, h, c) => `<rect x="${x}" y="${345 - h}" width="${w}" height="${h}" fill="${c}"/><rect x="${x + 4}" y="${352 - h}" width="${w - 8}" height="${h - 16}" fill="${W}"/><polygon points="${x - 4},${346 - h} ${x + w + 4},${346 - h} ${x + w / 2},${316 - h}" fill="${sn}"/>`;
    art = `<path d="M0 345Q120 286 250 300T520 292T800 312V345z" fill="${T("#c3d0dd", "#6b3a72", "#2a2560")}"/><path d="M150 345L186 286L230 262H580L626 288L664 345z" fill="${T("#8f8a86", "#52305f", "#2b2762")}"/><path d="M186 286L230 262H580L626 288L560 282L500 294L430 280L350 294L280 280L226 292z" fill="${sn}"/>
    ${tur(232, 34, 206, 58)}<rect x="262" y="196" width="96" height="68" fill="${br}"/><rect x="266" y="202" width="88" height="56" fill="${W}"/><polygon points="258,196 362,196 346,166 274,166" fill="${ro}"/>
    <rect x="356" y="136" width="92" height="128" fill="${br}"/><rect x="360" y="142" width="84" height="116" fill="${W}"/><polygon points="350,136 454,136 424,76 380,76" fill="${ro}"/><path d="M380 76h44l5 10H375z" fill="${sn}"/><path d="M402 76V52" stroke="${ro}" stroke-width="4"/>${tur(344, 22, 158, 106)}${tur(438, 22, 158, 106)}
    <rect x="452" y="188" width="92" height="76" fill="${br}"/><rect x="456" y="194" width="84" height="64" fill="${W}"/><polygon points="448,188 548,188 532,156 464,156" fill="${ro}"/>${tur(540, 40, 200, 64)}
    ${hs(12, 44, 58, "#c8573f")}${hs(60, 40, 48, "#e0aa3e")}${hs(104, 44, 62, "#4f86a8")}${hs(656, 44, 58, "#d98a4a")}${hs(704, 42, 66, "#a34a6a")}${hs(750, 44, 52, "#5a9a7a")}
    <rect y="344" width="800" height="76" fill="${T("#eef4f8", "#8a5a86", "#3a3478")}"/><ellipse cx="190" cy="352" rx="270" ry="15" fill="${sn}" opacity=".8"/><ellipse cx="620" cy="356" rx="250" ry="15" fill="${sn}" opacity=".8"/>${Array.from({ length: 34 }, (_, i) => `<circle cx="${(i * 131) % 800}" cy="${(i * 89) % 330}" r="${1.6 + i % 3 * .7}" fill="#fff" opacity=".75"/>`).join("")}`;
  }
  const star = day ? "" : Array.from({ length: 46 }, (_, i) => `<circle cx="${(i * 173) % 800}" cy="${(i * 97) % 190}" r="${i % 5 ? 0.9 : 1.7}" fill="#fff" opacity="${dusk ? 0.4 : 0.35 + (i % 4) * 0.18}"/>`).join("");
  const sun = day ? `<circle cx="690" cy="66" r="${winter ? 24 : 34}" fill="${winter ? "#fff7dc" : "#ffd84d"}"/>` : dusk ? `<circle cx="650" cy="${winter ? 300 : 286}" r="42" fill="#ffcf6b" opacity=".9"/>` : `<path d="M716 50a24 24 0 1 0 22 34a19 19 0 1 1 -22 -34z" fill="#fff3c4"/>`;
  const boats = key === "dk" ? `<g>${[[250, 372, "#e31b23", "#fdef42"], [430, 386, "#00853f", "#fff"], [620, 370, "#1d9bd1", "#fdef42"]].map(([x, y, c, d]) => `<path d="M${x - 52} ${y - 14}Q${x} ${y + 8} ${x + 52} ${y - 14}Q${x + 34} ${y + 14} ${x} ${y + 14}T${x - 52} ${y - 14}z" fill="${c}"/><path d="M${x - 38} ${y - 3}Q${x} ${y + 9} ${x + 38} ${y - 3}" stroke="${d}" stroke-width="3" fill="none"/>`).join("")}</g>` : key === "pa" ? `<g fill="${T("#fff", "#ffdcae", "#d9d4ff")}"><path d="M300 376h190l-14 14H314z"/><rect x="326" y="362" width="140" height="13" rx="3" opacity=".8"/></g>` : boat(110, 380, 1) + boat(470, 392, 1.2) + (key === "mq" ? boat(320, 372, .8) + boat(600, 376, .9) : "");
  const wat = water ? `<rect y="345" width="800" height="75" fill="${C.water}"/>${key === "re" ? `<path d="M0 345Q180 336 380 346T800 343V356Q600 350 400 357T0 354z" fill="${T("#f4dca6", "#c98a6b", "#5b4e9e")}"/>` : ""}${key === "dk" ? `<path d="M0 345H800V352Q500 360 0 351z" fill="${T("#efcf97", "#c07a62", "#4b3f8c")}"/>` : ""}<path d="M20 366h90M180 378h120M360 364h80M520 382h140M700 368h70M60 400h110M300 406h150M560 404h90" stroke="${day ? "#fff" : "#ff8ac4"}" stroke-width="2" opacity=".35"/>${boats}` : "";
  return `<svg class="city-svg ${cls}" viewBox="0 0 800 420" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><linearGradient id="${id}s" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="${sky[0]}"/><stop offset=".6" stop-color="${sky[1]}"/><stop offset="1" stop-color="${sky[2]}"/></linearGradient><pattern id="${id}w" width="11" height="15" patternUnits="userSpaceOnUse"><rect x="3" y="4" width="4" height="6" fill="${C.win}" opacity="${day ? .55 : .75}"/></pattern><radialGradient id="${id}m" cx=".35" cy=".3"><stop offset="0" stop-color="#fff"/><stop offset=".5" stop-color="${T("#c5d0da", "#e3a0ac", "#a9a4ec")}"/><stop offset="1" stop-color="${T("#7f8d9c", "#7a3f6a", "#4b3fa0")}"/></radialGradient></defs><rect width="800" height="420" fill="url(#${id}s)"/>${star}${sun}${art}${wat}</svg>`;
}

/* ---------- fireworks on a canvas ---------- */
const CALM = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
class Fireworks {
  constructor(cv) { this.cv = cv; this.ctx = cv.getContext("2d"); this.p = []; this.r = []; this.on = false; this.fit(); addEventListener("resize", () => this.fit()); }
  fit() { const b = this.cv.getBoundingClientRect(); if (!b.width) return; const d = Math.min(2, devicePixelRatio || 1); this.cv.width = b.width * d; this.cv.height = b.height * d; this.ctx.setTransform(d, 0, 0, d, 0, 0); this.w = b.width; this.h = b.height; }
  launch(x, y, label, quiet) {
    if (!this.w) this.fit(); if (!this.w) return;
    this.r.push({ x, y: this.h, ty: y, v: Math.max(4, (this.h - y) / 32), hue: Math.random() * 360, label, quiet }); this.start();
  }
  burst(r) {
    const n = CALM ? 24 : 64, ring = Math.random() < .35;
    for (let i = 0; i < n; i++) { const a = Math.PI * 2 * i / n, s = ring ? 2.6 : .6 + Math.random() * 2.8; this.p.push({ x: r.x, y: r.y, dx: Math.cos(a) * s, dy: Math.sin(a) * s, l: 1, hue: r.hue + (i % 2 ? 40 : 0), s: 1 + Math.random() * 1.6 }); }
    if (r.label) this.p.push({ x: r.x, y: r.y, dx: 0, dy: -.25, l: 1.6, text: r.label });
    if (!r.quiet) { tone(90, .35, "triangle", .13); tone(1900, .15, "sine", .02, .08); }
  }
  start() { if (this.on) return; this.on = true; requestAnimationFrame(() => this.loop()); }
  loop() {
    const c = this.ctx; c.clearRect(0, 0, this.w, this.h);
    if (!this.cv.isConnected || (!this.p.length && !this.r.length)) { this.on = false; return; }
    this.r = this.r.filter(r => { r.y -= r.v; c.fillStyle = `hsl(${r.hue} 100% 80%)`; c.fillRect(r.x - 1, r.y, 2, 12); if (r.y <= r.ty) { this.burst(r); return false; } return true; });
    this.p = this.p.filter(p => {
      p.x += p.dx; p.y += p.dy; p.l -= p.text ? .012 : .014; if (p.l <= 0) return false;
      if (p.text) { c.globalAlpha = Math.min(1, p.l); c.font = "700 20px 'Josefin Sans',sans-serif"; c.textAlign = "center"; c.fillStyle = "#fff"; c.shadowColor = "#000"; c.shadowBlur = 8; c.fillText(p.text, Math.max(60, Math.min(this.w - 60, p.x)), p.y); c.shadowBlur = 0; }
      else { p.dy += .028; p.dx *= .985; p.dy *= .985; c.globalAlpha = Math.min(1, p.l * 1.2); c.fillStyle = `hsl(${p.hue} 100% ${55 + p.l * 20}%)`; c.beginPath(); c.arc(p.x, p.y, p.s, 0, 7); c.fill(); }
      return true;
    });
    c.globalAlpha = 1; requestAnimationFrame(() => this.loop());
  }
  show(n = 14, gap = 330, labels) { this.fit(); for (let i = 0; i < n; i++) setTimeout(() => { if (this.cv.isConnected) this.launch(this.w * (.1 + Math.random() * .8), this.h * (.08 + Math.random() * .4), labels && labels[i % labels.length]); }, i * gap); }
}

/* ---------- real time: how long until midnight in each city? ---------- */
function tzOffset(tz, date) {
  const p = new Intl.DateTimeFormat("en-US", { timeZone: tz, hourCycle: "h23", year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric", second: "numeric" }).formatToParts(date).reduce((a, x) => (a[x.type] = +x.value, a), {});
  return Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second) - Math.floor(date.getTime() / 1000) * 1000;
}
function nextMidnight(tz) {
  const now = Date.now();
  for (let y = new Date(now).getUTCFullYear(); ; y++) {
    const guess = Date.UTC(y, 0, 1); const t = guess - tzOffset(tz, new Date(guess));
    if (t + 12 * 3600e3 > now) return { t, y };
  }
}
function countdownText(tz) {
  const { t, y } = nextMidnight(tz); let s = Math.floor((t - Date.now()) / 1000);
  if (s <= 0) return `🎉 On est en ${y} !`;
  const d = Math.floor(s / 86400); s %= 86400; const p = n => String(n).padStart(2, "0");
  return `${d ? d + (d === 1 ? " jour " : " jours ") : ""}${p(Math.floor(s / 3600))}:${p(Math.floor(s % 3600 / 60))}:${p(s % 60)}`;
}
setInterval(() => $$("[data-tz]").forEach(e => { if (e.offsetParent) e.textContent = countdownText(e.dataset.tz); }), 1000);

/* =========================================================
   L’EXPÉRIENCE : 6 villes x 11 chapitres
   ========================================================= */
const YOU = () => (state.name || "").trim() || "Camille";
function curHome() { return CITIES[state.home] || null; }
function chapDoneKey(i) { return state.home + "-" + i; }
function markChapter(i, msg) {
  const first = !state.chapDone[chapDoneKey(i)];
  state.chapDone[chapDoneKey(i)] = true; save();
  if (first) { SFX.win(); confetti(25); toast(msg || "🏅 Chapitre terminé !"); }
  renderChapterNav(); updateStats();
}
function chaptersDoneCount() { return new Set(Object.keys(state.chapDone || {}).map(k => k.split("-")[1])).size; }
function goChapter(i) { state.chap = i; save(); renderChapterNav(); renderChapter(); $("#expArea").scrollIntoView({ behavior: "smooth" }); }
const doneIn = k => CHAPTERS.filter((c, i) => (state.chapDone || {})[k + "-" + i]).length;
const elide = (s, next) => /\bde$/.test(s) && /^[aeiouyéèêhâîô]/i.test(next) ? s.replace(/de$/, "d’") + next : s + " " + next;
const lower1 = t => t.charAt(0).toLowerCase() + t.slice(1);
const cap1 = t => t.charAt(0).toUpperCase() + t.slice(1);

function useAccent(h) { const s = $("#accentSel"); s.value = hasExactVoice(h.lang) ? h.lang : "fr-FR"; if (!hasExactVoice(s.value) && frVoices().length) s.value = [...s.options].map(o => o.value).find(hasExactVoice) || s.value; }
function renderExperience() {
  const p = $("#homePicker"); p.innerHTML = "";
  CITY_ORDER.forEach((k, n) => {
    const h = CITIES[k], done = doneIn(k);
    const c = el("button", { class: "pass", type: "button", "aria-label": "Partir : " + h.city });
    c.innerHTML = `<div class="pass-view">${citySVG(k, "night")}<span class="pass-n">${n + 1}</span></div>
      <div class="pass-info"><div class="pass-top"><span class="pass-code">${h.code}</span><div><h3>${h.flag} ${h.city}</h3><small>${h.country}</small></div></div>
      <p>${h.tag}</p><div class="pass-row"><span><small>Temps</small>${h.saison}</span><span><small>Vos hôtes</small>${h.host.name} et ${h.partner.name}</span></div>
      <div class="pass-clock"><small>Minuit là-bas dans</small><b data-tz="${h.tz}">${countdownText(h.tz)}</b></div>
      <span class="btn gold">✈️ ${done ? `Y retourner · ${done}/${NCH}` : "J’y vais !"}</span></div>`;
    c.addEventListener("click", () => enterHome(k, c)); p.appendChild(c);
  });
  const showPick = !state.home;
  $("#expArea").classList.toggle("hidden", showPick); $("#homePicker").classList.toggle("hidden", !showPick); $("#pickerIntro").classList.toggle("hidden", !showPick);
  if (!showPick) showHome();
}
(function traveller() {
  const n = $("#travName"), row = $("#travAv"); n.value = state.name || "";
  n.addEventListener("input", () => { state.name = n.value; $("#learnerName").value = n.value; save(); });
  ["🙂", "👩🏻", "👩🏽", "👩🏿", "👱🏼‍♀️", "👨🏻", "👨🏽", "👨🏿", "🧔🏼", "👵🏻", "👴🏻"].forEach(a => { const b = el("button", { type: "button", class: "av-pick" + (state.av === a ? " on" : ""), "aria-label": "Choisir ce visage" }, a); b.addEventListener("click", () => { state.av = a; save(); $$(".av-pick", row).forEach(x => x.classList.toggle("on", x === b)); }); row.appendChild(b); });
})();
function enterHome(key, card) {
  SFX.whoosh(); card.classList.add("boarding"); useAccent(CITIES[key]);
  setTimeout(() => { state.home = key; state.chap = 0; save(); showHome(); $("#panel-experience").scrollIntoView({ behavior: "smooth" }); }, 700);
}
function leaveHome() { hush(); state.home = null; save(); renderExperience(); $("#panel-experience").scrollIntoView({ behavior: "smooth" }); }
function showHome() {
  const h = curHome();
  $("#homePicker").classList.add("hidden"); $("#pickerIntro").classList.add("hidden"); $("#expArea").classList.remove("hidden");
  const t = $("#expTop"); t.innerHTML = "";
  t.append(el("div", { class: "exp-family" }, `<span class="ef-flag">${h.flag}</span><div><b>${h.city}, ${h.country}</b><small>${h.family} : ${h.host.av} ${h.host.name} · ${h.partner.av} ${h.partner.name} · ${h.kid.av} ${h.kid.name} · ${h.elder.av} ${h.elder.name}</small></div>`), el("button", { class: "btn ghost small", onclick: leaveHome }, "✈️ Partir ailleurs"));
  renderChapterNav(); renderChapter();
}
function renderChapterNav() {
  const n = $("#chapterNav"); if (!curHome()) return; n.innerHTML = "";
  CHAPTERS.forEach((c, i) => {
    const done = state.chapDone[chapDoneKey(i)];
    const b = el("button", { class: "chap-btn" + (i === state.chap ? " active" : "") + (done ? " done" : ""), type: "button" }, `<span class="cb-ic">${done ? "🏅" : c.icon}</span><span class="cb-t">${i + 1}. ${c.title}</span>`);
    b.addEventListener("click", () => goChapter(i)); n.appendChild(b);
    if (i === state.chap) requestAnimationFrame(() => { n.scrollLeft = b.offsetLeft - n.clientWidth / 2 + b.clientWidth / 2; });
  });
}
let stageRun = 0; /* change à chaque chapitre : arrête les anciens minuteurs */
function renderChapter() {
  hush(); playing = false; stageRun++;
  const h = curHome(), i = Math.min(state.chap || 0, NCH - 1), s = $("#chapterStage"), c = CHAPTERS[i];
  s.innerHTML = "";
  s.appendChild(el("div", { class: "chap-head" }, `<span class="ch-num">${i + 1} / ${NCH}</span><h3>${c.icon} ${c.title}</h3>`));
  const body = el("div", { class: "chap-body" }); s.appendChild(body);
  CH[i](h, body, i);
  s.append(yourTurn(i));
  const d = el("details", { class: "key-phrases" }, "<summary>🗣️ Les phrases clés de ce chapitre</summary>"), ul = el("ul", { class: "phr-list" });
  KEY_PHRASES[i].forEach(p => { const li = el("li"); li.appendChild(sayBtn(p[0])); li.appendChild(el("div", {}, `<b>${p[0]}</b><span class="en">${p[1]}</span>`)); ul.appendChild(li); });
  d.appendChild(ul); s.appendChild(d);
  const nav = el("div", { class: "btn-row chap-nav-foot" });
  if (i > 0) nav.appendChild(el("button", { class: "btn ghost", onclick: () => goChapter(i - 1) }, "◀ " + CHAPTERS[i - 1].title));
  if (i < NCH - 1) nav.appendChild(el("button", { class: "btn gold", onclick: () => goChapter(i + 1) }, CHAPTERS[i + 1].title + " ▶"));
  s.appendChild(nav);
}
const lead = (fr, en) => { const d = el("div", { class: "lead-wrap" }, `<p class="lead">${fr}</p>${en ? `<p class="en">${en}</p>` : ""}`); $(".lead", d).prepend(sayBtn(fr), " "); return d; };
function bubble(p, t, say = true, opts) { let b = $(".p-bubble", p); if (!b) { b = el("div", { class: "p-bubble" }); p.appendChild(b); } b.textContent = t; b.onclick = () => speak(t, opts); if (say) speak(t, opts); }

/* un texte à deux niveaux : lire, écouter, cacher */
function levelText(models, opts = {}) {
  const w = el("div", { class: "level-text" + (opts.closed ? " closed" : "") });
  const bar = el("div", { class: "level-tabs" }), txt = el("div", { class: "lt-body" }); let cur = "A2";
  ["A2", "B1"].forEach(lv => {
    const b = el("button", { class: "level-tab" + (lv === "A2" ? " active" : ""), type: "button" }, lv === "A2" ? "🟢 A2" : "🔵 B1");
    b.addEventListener("click", () => { cur = lv; $$(".level-tab", bar).forEach(x => x.classList.toggle("active", x === b)); txt.textContent = models[lv]; });
    bar.appendChild(b);
  });
  txt.textContent = models.A2;
  bar.append(el("button", { class: "btn small", type: "button", onclick: () => speak(models[cur]) }, "🔊 Écouter"), el("button", { class: "btn ghost small", type: "button", onclick: hush }, "⏹ Arrêter"));
  const hide = el("button", { class: "btn ghost small", type: "button" }, opts.closed ? "👀 Montrer le texte" : "🙈 Cacher le texte");
  hide.addEventListener("click", () => { w.classList.toggle("closed"); hide.textContent = w.classList.contains("closed") ? "👀 Montrer le texte" : "🙈 Cacher le texte"; });
  bar.appendChild(hide); w.append(bar, txt); return w;
}
function yourTurn(i) {
  const t = YOUR_TURN[i];
  const c = el("div", { class: "your-turn" }, `<div class="mg-head"><span class="mg-badge talk">🎤 À vous !</span><h4>${t.q}</h4></div>`);
  $(".mg-head", c).appendChild(sayBtn(t.q));
  const ta = el("textarea", { rows: 3, placeholder: "Dites-le à voix haute, ou écrivez votre réponse ici…", "aria-label": "Votre réponse" });
  const m = levelText(t); m.classList.add("hidden");
  const S = "👀 Montrer les réponses modèles (A2 et B1)", H = "🙈 Cacher les réponses modèles", b = el("button", { class: "btn small gold", type: "button" }, S);
  b.addEventListener("click", () => { m.classList.toggle("hidden"); b.textContent = m.classList.contains("hidden") ? S : H; });
  const row = el("div", { class: "btn-row" }); row.append(b, el("button", { class: "btn ghost small", type: "button", onclick: () => ta.value.trim() ? speak(ta.value) : toast("Écrivez d’abord quelque chose !") }, "🔊 Écouter mon texte"), el("button", { class: "btn ghost small", type: "button", onclick: () => { openTab("speak"); $$(".sub-tab").find(x => x.dataset.sub === "discuss").click(); setTimeout(() => $("#recorder").scrollIntoView({ behavior: "smooth", block: "center" }), 400); } }, "🎙️ M’enregistrer"));
  c.append(ta, row, m); return c;
}
/* petit jeu de tri avec 2 ou 3 boutons */
function sortGame(title, instr, items, buttons, onDone) {
  const mg = miniGameBox(title, instr), list = shuffle(items); let k = 0, good = 0;
  const q = el("div", { class: "mg-q" }), fb = el("div", { class: "fb" }), row = el("div", { class: "btn-row" });
  const next = () => { if (k >= list.length) { q.innerHTML = `🎉 ${good}/${list.length} ! ${good >= list.length - 2 ? "Excellent !" : "Bien essayé !"}`; row.innerHTML = ""; row.appendChild(el("button", { class: "btn ghost small", onclick: () => { mg.replaceWith(sortGame(title, instr, items, buttons, onDone)); } }, "↺ Rejouer")); onDone && onDone(); return; } q.innerHTML = `<span class="pill">${k + 1}/${list.length}</span> <span>${list[k][0]}</span>`; q.appendChild(sayBtn(list[k][0])); };
  buttons.forEach(([v, label, cls]) => row.appendChild(el("button", { class: "btn " + (cls || ""), onclick: () => { const ok = list[k][1] === v; ok ? (good++, SFX.ok()) : SFX.no(); fb.className = "fb " + (ok ? "ok" : "no"); fb.innerHTML = (ok ? "✅ Oui ! " : `❌ Non : ${buttons.find(b => b[0] === list[k][1])[1]}. `) + (list[k][2] ? "💡 " + list[k][2] : ""); k++; next(); } }, label)));
  mg.append(q, row, fb); next(); return mg;
}
const CH = [];

/* ---------- 1. L’invitation ---------- */
function inviteText(h, m) {
  const i = h.inv, who = YOU(), g = `${h.host.name} et ${h.partner.name}`;
  if (m === "post") return `Bonjour ${who},\n\nCette année, nous organisons ${i.event} et nous serions très heureux de vous avoir parmi nous !\n\nNous vous attendons le 31 décembre à ${i.time}, au ${i.place}. ${i.extra}\n\nMerci de nous répondre avant le 20 décembre.\n\nAffectueusement,\n${g}`;
  if (m === "email") return `Objet : ${cap1(i.event.replace(/^une? /, ""))}, le 31 décembre\n\nBonjour ${who},\n\nComment vas-tu ? Cette année, on organise ${i.event}. Ça te dirait de venir ?\n\nQuand : le 31 décembre à ${i.time}\nOù : ${i.place}\n\n${i.extra}\n\nPeux-tu me répondre avant le 20 décembre ?\n\nÀ bientôt,\n${h.host.name}`;
  if (m === "sms") return `Salut ${who} ! Dispo le 31 ? ${i.short} RDV à ${i.time} chez nous. Tu viens ? Bises, ${h.host.name}`;
  if (m === "whatsapp") return `Coucou ${who} ! 👋\n${i.short}\n📅 31 décembre\n🕗 ${i.time}\n📍 ${i.place}\nDis oui !! 🙏😄`;
  return `${h.host.name} vous invite à un événement :\n${i.short}\n📅 31 décembre, ${i.time}\n📍 ${i.place}\n✅ Je participe   🤔 Peut-être   ❌ Je ne peux pas`;
}
const REPLIES = {
  yes: { b: "😀 Accepter", face: "🥰", host: "Oh, quelle bonne nouvelle ! J’ai hâte de te voir !", A2: "Bonjour {h},\nMerci pour l’invitation ! Oui, je viens avec plaisir.\nQu’est-ce que je peux apporter ?\nÀ bientôt !\n{me}", B1: "Bonjour {h},\nMerci beaucoup pour ton invitation, ça me fait très plaisir ! Je viendrai, bien sûr. La soirée s’annonce magnifique.\nDis-moi ce que je peux apporter. Et si tu veux, je peux arriver un peu plus tôt pour t’aider.\nJ’ai vraiment hâte d’y être !\n{me}", r: ["C’est une super nouvelle !", "Je suis tellement contente ! / Je suis tellement content !", "Génial, à très vite !"] },
  no: { b: "😔 Refuser", face: "😢", host: "Oh, quel dommage ! Tu vas nous manquer. On se voit en janvier ?", A2: "Bonjour {h},\nMerci pour l’invitation. Malheureusement, je ne peux pas venir. Je travaille le 31 décembre.\nBonne fête, et bonne année !\n{me}", B1: "Bonjour {h},\nMerci mille fois d’avoir pensé à moi. J’aurais adoré venir, mais malheureusement je travaille ce soir-là.\nC’est vraiment dommage ! Et si on dînait ensemble en janvier ? Tu me raconteras tout.\nJe vous souhaite une merveilleuse soirée et une très bonne année à tous !\n{me}", r: ["Oh non, quel dommage !", "Ce n’est pas grave, ce sera pour une autre fois !", "Tu vas nous manquer !"] },
  maybe: { b: "🤔 Je ne sais pas encore", face: "🙂", host: "Pas de souci ! Dis-le-moi avant le 20, d’accord ?", A2: "Bonjour {h},\nMerci pour l’invitation ! Je ne sais pas encore. Je dois demander à mon chef.\nJe peux te répondre vendredi ?\n{me}", B1: "Bonjour {h},\nMerci beaucoup pour l’invitation. J’aimerais vraiment venir, mais j’attends la réponse de mon chef pour mes congés. Est-ce que je peux te confirmer d’ici vendredi ?\nJe croise les doigts !\n{me}", r: ["Pas de souci, prends ton temps.", "Je croise les doigts !", "Tiens-moi au courant."] }
};
CH[0] = function (h, body, ci) {
  body.appendChild(el("div", { class: "welcome" }, `<b>${h.hello}</b> <span class="en">${h.helloEn}</span> ${h.welcome}<span class="en">${h.welcomeEn}</span>`));
  $(".welcome", body).prepend(sayBtn(h.welcome), " ");
  body.appendChild(lead(`C’est le début du mois de décembre. ${h.host.name} pense à vous. Cliquez sur l’enveloppe pour lire l’invitation, puis décidez comment l’envoyer.`, `It’s early December. ${h.host.name} is thinking of you. Click the envelope to read your invitation, then decide how it should be sent.`));
  let medium = "post", busy = false;
  const stage = el("div", { class: "stage st-inv" }, citySVG(h.key, "dusk"));
  const hostP = person(h.host.av, h.host.name, `J’invite ${YOU()} !`, { cls: "pos-left" }), you = person(state.av || "🙂", YOU() + " (vous)", "", { cls: "pos-right" });
  const env = el("div", { class: "envelope", role: "button", tabindex: "0", "aria-label": "Ouvrir l’invitation" }, `<div class="env-back"></div><div class="env-card"><div class="env-text"></div></div><div class="env-front"></div><div class="env-flap"></div><div class="env-seal">🥂</div>`);
  stage.append(hostP, env, you); body.appendChild(stage);
  const text = $(".env-text", env), show = () => { text.innerHTML = glossify(inviteText(h, medium)).replace(/\n/g, "<br>"); bindGloss(text); }; show();
  const open = () => { if (!env.classList.contains("open")) { env.classList.add("open"); SFX.pop(); } };
  env.addEventListener("click", open); env.addEventListener("keydown", e => { if (e.key === "Enter") open(); });
  const tools = el("div", { class: "card inv-tools" });
  tools.append(el("h4", {}, `1. Lisez l’invitation <span class="tiny">(cliquez sur les <span class="gloss-demo">mots soulignés</span> pour avoir l’anglais)</span>`));
  const rr = el("div", { class: "btn-row" }); rr.append(el("button", { class: "btn small", onclick: () => { open(); speak(inviteText(h, medium).replace("Objet :", "").replace("RDV", "Rendez-vous")); } }, "🔊 Écouter"), el("button", { class: "btn ghost small", onclick: () => env.classList.toggle("open") }, "✉️ Ouvrir / fermer")); tools.appendChild(rr);
  tools.appendChild(el("h4", {}, "2. Comment voulez-vous l’envoyer ?"));
  const mrow = el("div", { class: "medium-row" }), tip = el("p", { class: "medium-tip" }, "💡 " + MEDIUMS[0].tip);
  MEDIUMS.forEach(m => { const b = el("button", { class: "medium" + (m.id === medium ? " active" : ""), type: "button" }, `<span>${m.icon}</span>${m.name}`); b.addEventListener("click", () => { medium = m.id; $$(".medium", mrow).forEach(x => x.classList.toggle("active", x === b)); env.className = "envelope open fmt-" + m.id; show(); tip.textContent = "💡 " + m.tip; SFX.pop(); }); mrow.appendChild(b); });
  const send = el("button", { class: "btn red big" }, "📤 Envoyer l’invitation");
  const ans = el("div", { class: "hidden" }, `<h4>4. Que répondez-vous ?</h4>`), arow = el("div", { class: "btn-row" }), out = el("div", { class: "react-box" });
  const plane = () => MEDIUMS.find(x => x.id === medium).fly;
  send.addEventListener("click", () => {
    if (busy) return; busy = true; env.classList.remove("open"); bubble(hostP, "J’espère que c’est possible…", false);
    fly(stage, [14, 45], [80, 45], plane(), 1400, () => { busy = false; you.classList.add("buzz"); SFX.bell(); bubble(you, medium === "post" ? "Oh ! Une carte pour moi !" : "Oh ! Un message pour moi !"); ans.classList.remove("hidden"); setTimeout(() => you.classList.remove("buzz"), 900); });
  });
  Object.keys(REPLIES).forEach((k, n) => {
    const R = REPLIES[k];
    arow.appendChild(el("button", { class: "btn " + ["", "red", "ghost"][n], onclick: () => {
      out.innerHTML = ""; const fill = t => t.replace("{h}", h.host.name).replace("{me}", YOU());
      const L = levelText({ A2: fill(R.A2), B1: fill(R.B1) }); L.prepend(el("b", {}, "Votre réponse : choisissez votre niveau, lisez, puis envoyez."));
      const sendR = el("button", { class: "btn red" }, "📤 Envoyer ma réponse");
      sendR.addEventListener("click", () => { if (busy) return; busy = true; stage.scrollIntoView({ behavior: "smooth", block: "center" }); fly(stage, [80, 45], [14, 45], plane(), 1300, () => { busy = false; $(".p-av", hostP).textContent = R.face; bubble(hostP, R.host); setTimeout(() => { if (hostP.isConnected) $(".p-av", hostP).textContent = h.host.av; }, 5000); }); });
      L.appendChild(sendR);
      const ph = el("div", { class: "react-phr" }, `<b>${h.host.name} peut réagir comme ça :</b>`); R.r.forEach(x => { const l = el("div", { class: "rule-ex" }); l.append(sayBtn(x), el("span", {}, x)); ph.appendChild(l); });
      out.append(L, ph); } }, R.b));
  });
  ans.append(arow, out);
  tools.append(mrow, tip, el("h4", {}, "3. Envoyez-la !"), send, ans); body.appendChild(tools);
  const mg = miniGameBox("Détective de l’invitation", "Regardez encore l’invitation et trouvez les informations.<span class=\"en\"> Read the invitation again and find the information.</span>");
  const others = f => shuffle(CITY_ORDER.filter(k => CITIES[k].inv[f] !== h.inv[f]).map(k => CITIES[k].inv[f])).filter((x, i, a) => a.indexOf(x) === i).slice(0, 2);
  const Q = [["C’est quel type de fête ?", [h.inv.event, ...others("event")]], ["Ça commence à quelle heure ?", ["à " + h.inv.time, ...others("time").map(x => "à " + x)]], ["C’est où ?", [h.inv.place, ...others("place")]], ["Quand faut-il répondre ?", ["avant le 20 décembre", "le 31 décembre", "après la fête"]], ["« Ça te dirait de venir ? », ça veut dire…", ["Tu veux venir ?", "Tu dois venir.", "Tu as dit que tu venais."]]];
  let n = 0; Q.forEach((q, i) => mg.appendChild(ITEM.mcq([q[0], q[1], "Ouvrez l’enveloppe et relisez."], i, ok => { ok ? SFX.ok() : SFX.no(); if (++n === Q.length) markChapter(ci); })));
  body.appendChild(mg);
};

/* ---------- 2. Proposer son aide : la messagerie ---------- */
CH[1] = function (h, body, ci) {
  const f = t => t.replace("{need}", h.need).replace("{help}", h.help);
  body.appendChild(lead(`Vous avez dit oui ! Un bon invité propose toujours son aide. Écrivez à ${h.host.name} : choisissez la réponse la plus naturelle. Attention aux faux amis !`, `You said yes! A good guest always offers to help. Choose the most natural answer. The other answers are typical mistakes made by English speakers!`));
  const wrap = el("div", { class: "phone-wrap" }), ph = el("div", { class: "phone" }, `<div class="ph-top"><span>${h.host.av}</span><div><b>${h.host.name}</b><small>en ligne</small></div></div>`), log = el("div", { class: "ph-log" });
  ph.appendChild(log); const side = el("div", { class: "ph-side" }); wrap.append(ph, side); body.appendChild(wrap);
  let k = 0, first = 0, miss = false; const run = stageRun;
  const msg = (t, me) => { const m = el("div", { class: "msg " + (me ? "me" : "") }, `<span>${t}</span>`); m.appendChild(sayBtn(t)); log.appendChild(m); log.scrollTop = 1e6; };
  const step = () => {
    if (run !== stageRun) return; side.innerHTML = "";
    if (k >= CHAT.length) { side.innerHTML = `<div class="result-big">🎉 ${first}/${CHAT.length} du premier coup !</div><p>${h.host.name} sait ce que vous apportez, et vous avez proposé votre aide. Vous êtes l’invité parfait !</p>`; const all = $$(".msg > span", log).map(x => x.textContent); side.append(el("button", { class: "btn small", onclick: () => { hush(); all.forEach((t, i) => speak(t, { queue: true, pitch: i % 2 ? .95 : 1.1 })); } }, "🔊 Écouter toute la conversation"), " ", el("button", { class: "btn ghost small", onclick: () => { k = 0; first = 0; log.innerHTML = ""; step(); } }, "↺ Recommencer")); markChapter(ci); return; }
    const c = CHAT[k]; log.appendChild(el("div", { class: "typing" }, "<i></i><i></i><i></i>")); log.scrollTop = 1e6; miss = false;
    setTimeout(() => {
      if (run !== stageRun) return; $$(".typing", log).forEach(x => x.remove()); msg(f(c.h)); SFX.pop();
      side.appendChild(el("p", { class: "tiny" }, `Votre réponse (${k + 1}/${CHAT.length}) :`)); const o = el("div", { class: "opts col" }), fb = el("div", { class: "fb" });
      shuffleOpts(c.o.map((x, i) => i)).forEach(i => { const [t, why] = c.o[i], b = el("button", { class: "opt big-opt" }, f(t)); b.addEventListener("click", () => {
        if (i === 0) { if (!miss) first++; SFX.ok(); $$(".opt", o).forEach(x => x.disabled = true); b.classList.add("right"); fb.className = "fb ok"; fb.textContent = why; msg(f(t), true); k++; setTimeout(step, 1500); }
        else { miss = true; SFX.no(); b.classList.add("wrongpick"); b.disabled = true; fb.className = "fb no"; fb.textContent = "❌ " + why; } }); o.appendChild(b); });
      side.append(o, fb);
    }, 900);
  };
  step();
  body.appendChild(sortGame("Il propose, il accepte ou il refuse ?", "Est-ce que cette personne propose de l’aide, accepte de l’aide ou la refuse poliment ?<span class=\"en\"> Offering, accepting or politely refusing help?</span>", OFFER_SORT, [["O", "🤝 Proposer", ""], ["Y", "✅ Accepter", "gold"], ["N", "✋ Refuser", "red"]]));
};

/* ---------- 3. Où aller ? ---------- */
const MOODS = { lively: "animé", elegant: "élégant", peaceful: "calme" };
CH[2] = function (h, body, ci) {
  body.appendChild(lead(`Il y a mille façons de passer la soirée ${h.at}. Cliquez sur les lieux pour les découvrir, puis choisissez votre préféré.`, `There are many ways to spend the evening. Click on the places to discover them, then choose your favourite.`));
  const st = el("div", { class: "stage st-tall" }, citySVG(h.key, "dusk")); st.appendChild(el("div", { class: "stage-title" }, `${h.city} · 31 décembre, 17 h · ${h.temp}`));
  const sp = el("div", { class: "hotspots" }), info = el("div", { class: "spot-info" }, "👆 Cliquez sur un lieu."), dlg = el("div", { class: "dialogue-mini" });
  h.venues.forEach(v => { const b = el("button", { class: "hotspot", type: "button", "data-mood": v[4] }, `<span>${v[0]}</span><small>${v[1]}</small>`); b.addEventListener("click", () => {
    $$(".hotspot", sp).forEach(x => x.classList.toggle("on", x === b)); SFX.pop(); dlg.innerHTML = "";
    info.innerHTML = `<b>${v[0]} ${v[1]}</b> <span class="pill">${v[3] === "Gratuit" ? "Gratuit 🎉" : v[3]}</span> <p>${v[2]}</p>`; const r = el("div", { class: "btn-row" }); r.append(sayBtn(v[1] + ". " + v[2]), el("button", { class: "btn gold small", onclick: () => choose(v) }, "✨ Je choisis ce lieu !")); info.appendChild(r); }); sp.appendChild(b); });
  st.appendChild(sp);
  const moods = el("div", { class: "btn-row" }, "<b class='mood-q'>Quelle ambiance voulez-vous ?</b>");
  [["lively", "🔥 animée"], ["elegant", "✨ élégante"], ["peaceful", "🌿 calme"]].forEach(([m, t]) => moods.appendChild(el("button", { class: "btn ghost small", onclick: () => { $$(".hotspot", sp).forEach(x => x.classList.toggle("glow", x.dataset.mood === m)); speak("J’aimerais quelque chose de " + MOODS[m] + "."); toast("🗣️ J’aimerais quelque chose de " + MOODS[m] + "."); } }, t)));
  const choose = v => {
    const free = v[3] === "Gratuit"; dlg.innerHTML = ""; const p = h.partner, a = state.av || "🙂", T = lower1(v[1]);
    const L = free ? [[a, YOU(), `Moi, j’ai choisi : ${T}. Qu’est-ce que tu en penses ?`], [p.av, p.name, "Excellente idée ! En plus, c’est gratuit, donc pas besoin de réserver."], [a, YOU(), "Il faut arriver à quelle heure ?"], [p.av, p.name, "Le plus tôt possible. Il y aura du monde !"], [a, YOU(), "Et comment est-ce qu’on rentre ?"], [p.av, p.name, "Regardons tout de suite les horaires, ou demandons à un voisin."]]
      : [[a, YOU(), `Ça me tente bien : ${T}. C’est cher ?`], [p.av, p.name, "Ce n’est pas donné, mais c’est une soirée spéciale !"], [a, YOU(), "Est-ce qu’il faut réserver ?"], [p.av, p.name, "Oui, je les appelle maintenant."], ["☎️", "L’accueil", "Bonjour ! C’est pour combien de personnes ?"], [p.av, p.name, "Quatre, s’il vous plaît. Il vous reste de la place pour le 31 ?"], ["☎️", "L’accueil", "Vous avez de la chance : il me reste quatre places !"]];
    dlg.appendChild(el("b", {}, `🎭 Organisez votre soirée : ${v[1]}`)); L.forEach(([av, n, t]) => { const r = el("div", { class: "dm-line" + (n === YOU() ? " you" : "") }, `<span>${av}</span><b>${n} :</b> <span>${t}</span>`); r.appendChild(sayBtn(t, { pitch: n === YOU() ? 1.05 : .9 })); dlg.appendChild(r); });
    const r = el("div", { class: "btn-row" }); r.appendChild(el("button", { class: "btn small", onclick: () => { hush(); L.forEach(x => speak(x[2], { queue: true, pitch: x[1] === YOU() ? 1.05 : .9 })); } }, "🔊 Écouter la conversation")); dlg.appendChild(r); SFX.ok();
  };
  body.append(moods, st, info, dlg, infoChips(h.venues.map(v => v[1] + " " + v[2])), el("div", { class: "links" }, `<b>📷 Voir de vraies photos :</b> ` + [`feu d’artifice Nouvel An ${h.key === "re" ? "La Réunion" : h.city}`, `${h.key === "mq" ? "Boucans de la baie" : h.venues[0][1]} ${h.country}`].map(t => `<a href="https://www.google.com/search?tbm=isch&q=${encodeURIComponent(t)}" target="_blank" rel="noopener">${t}</a>`).join(" · ")));
  const mg = miniGameBox("Préparez votre sac", h.bagWhy); $(".ex-instr", mg).append(" ", sayBtn(h.bagWhy)); mg.appendChild(el("p", { class: "tiny" }, "Cliquez sur les quatre choses utiles. Laissez les autres à la maison !<span class=\"en\"> Click the four useful things.</span>"));
  const g = el("div", { class: "shelf" }), say = el("div", { class: "spot-info" }, "🎒 Votre sac est vide."), fb = el("div", { class: "fb" }); let inb = 0;
  shuffle(h.bag).forEach(([e, n, ok]) => { const b = el("button", { class: "shelf-item", type: "button" }, `<span>${e}</span>${n}`); b.addEventListener("click", () => { if (b.classList.contains("in") || b.classList.contains("out")) return; const s = ok ? `Je dois prendre ${n}.` : `Je ne dois pas prendre ${neg(n)}.`; b.classList.add(ok ? "in" : "out"); ok ? SFX.ok() : SFX.no(); say.innerHTML = (ok ? "✅ " : "🚫 ") + `<b>${s}</b> `; say.appendChild(sayBtn(s)); speak(s); if (ok && ++inb === h.bag.filter(x => x[2]).length) { fb.className = "fb ok"; fb.textContent = "🎒 Votre sac est prêt !"; markChapter(ci); } }); g.appendChild(b); });
  mg.append(g, say, fb); body.appendChild(mg);
};
/* « pas un manteau » → « pas de manteau » */
const neg = n => n.replace(/^(une?|des|du|de la|de l’) ?/, "").replace(/^(.)/, (m) => (/[aeiouéèêîœ]/i.test(m) || /^huîtres|^hôte/.test(n) ? "d’" : "de ") + m);

/* ---------- 4. Se préparer ---------- */
CH[3] = function (h, body, ci) {
  body.appendChild(lead("Nous sommes le 31 décembre et il y a beaucoup à faire ! Visitez les quatre ateliers : la liste, la décoration, la tenue et la musique.", "It’s December 31st, and there’s a lot to do! Visit the four stations: the to-do list, the decorations, your outfit and the playlist."));
  const tabs = el("div", { class: "station-tabs" }), area = el("div", { class: "station-area" });
  const ST = [["📝", "La liste", stTodo], ["🎈", "La décoration", stDecor], ["👗", "La tenue", stOutfit], ["🎶", "La musique", stPlaylist]];
  ST.forEach(([ic, n, fn], k) => { const b = el("button", { class: "station" + (k ? "" : " active"), type: "button" }, `<span>${ic}</span>${n}`); b.addEventListener("click", () => { $$(".station", tabs).forEach(x => x.classList.toggle("active", x === b)); area.innerHTML = ""; fn(h, area, ci); SFX.pop(); }); tabs.appendChild(b); });
  body.append(tabs, area); stTodo(h, area, ci);
};
function stTodo(h, a) {
  a.appendChild(el("p", {}, "Cliquez sur une tâche quand elle est finie. Regardez les phrases changer : <b>déjà</b> pour ce qui est fait, <b>ne… pas encore</b> pour le reste.<span class=\"en\"> Click a task when it’s done: déjà = already, pas encore = not yet.</span>"));
  const g = el("div", { class: "todo" }), out = el("div", { class: "spot-info" }); const done = new Set();
  const yes = t => { const [p, ...r] = t[2].split(" "); return `Nous avons déjà ${p} ${r.join(" ")}.`; }, no = t => { const [p, ...r] = t[2].split(" "); return `Nous n’avons pas encore ${p} ${r.join(" ").replace(/^(des|un) /, "de ")}.`; };
  const upd = () => { out.innerHTML = ""; TODO.forEach((t, i) => { const s = done.has(i) ? yes(t) : no(t); const r = el("div", { class: "rule-ex" + (done.has(i) ? " is-done" : "") }); r.append(sayBtn(s), el("span", {}, (done.has(i) ? "✅ " : "⏳ ") + s)); out.appendChild(r); }); };
  TODO.forEach((t, i) => { const b = el("button", { class: "todo-item", type: "button" }, `<span>${t[0]}</span> ${t[1]}`); b.addEventListener("click", () => { done.has(i) ? done.delete(i) : done.add(i); b.classList.toggle("on", done.has(i)); SFX.pop(); upd(); if (done.has(i)) speak(yes(t)); if (done.size === TODO.length) { confetti(20); toast("🎉 Tout est prêt !"); } }); g.appendChild(b); });
  a.append(el("div", { class: "todo-wrap" })); $(".todo-wrap", a).append(g, out); upd();
}
function stDecor(h, a, ci) {
  a.appendChild(el("p", {}, `Choisissez une décoration, puis cliquez à l’endroit où vous voulez la mettre dans le salon de ${h.host.name}.<span class="en"> Choose a decoration, then click where you want to put it.</span>`));
  const st = el("div", { class: "stage st-party" }, `<div class="z ceil" data-zone="ceiling"></div><div class="z wall" data-zone="wall"></div><div class="z win" data-zone="window">${citySVG(h.key, "dusk")}</div><div class="z flo" data-zone="floor"></div><div class="z tab" data-zone="table"></div>`);
  st.appendChild(person(h.kid.av, h.kid.name, "Je peux aider ?", { cls: "pos-corner" }));
  const box = el("div", { class: "deco-box" }), say = el("div", { class: "spot-info" }, "👆 Choisissez d’abord une décoration."); let sel = null, task = null, n = 0, list = [], score = 0, firstTry = true;
  DECOR.forEach(d => { const b = el("button", { class: "deco", type: "button" }, `${d[0]}<small>${d[1]}</small>`); b.addEventListener("click", () => { sel = d; $$(".deco", box).forEach(x => x.classList.toggle("on", x === b)); SFX.pop(); }); box.appendChild(b); });
  const tq = el("div", { class: "mg-q" }), fb = el("div", { class: "fb" });
  st.addEventListener("click", e => {
    const z = e.target.closest("[data-zone]"); if (!z) return; if (!sel) { toast("Choisissez d’abord une décoration 👇"); return; }
    const r = st.getBoundingClientRect(), it = el("span", { class: "placed" }, sel[0]); it.style.left = (e.clientX - r.left) / r.width * 100 + "%"; it.style.top = (e.clientY - r.top) / r.height * 100 + "%"; st.appendChild(it); SFX.pop();
    const zone = z.dataset.zone, s = `Je ${zone === "ceiling" ? "suspends" : "mets"} ${sel[1]} ${ZONE_WORDS[zone]}.`; say.innerHTML = `🗣️ <b>${s}</b> `; say.appendChild(sayBtn(s));
    if (task) { if (sel[0] === task[1] && zone === task[2]) { SFX.ok(); if (firstTry) score++; n++; nextT(); } else { SFX.no(); firstTry = false; it.classList.add("wrong-place"); setTimeout(() => it.remove(), 900); fb.className = "fb no"; fb.textContent = "❌ Pas tout à fait. Écoutez encore !"; } } else speak(s);
  });
  const mg = miniGameBox("Écoutez et décorez !", "Écoutez la consigne, puis mettez la bonne décoration au bon endroit.<span class=\"en\"> Listen, then put the right decoration in the right place.</span>"), hide = el("label", { class: "mini-check" }, `<input type="checkbox"> 🎧 Cacher le texte (défi d’écoute)`);
  const nextT = () => { firstTry = true; fb.textContent = ""; if (n >= list.length) { task = null; tq.innerHTML = `🎉 ${score}/${list.length} du premier coup ! Quel beau salon !`; markChapter(ci); return; } task = list[n]; tq.innerHTML = `<span class="pill">${n + 1}/${list.length}</span> ${$("input", hide).checked ? "🎧 <i>Écoutez…</i>" : `<b>${task[0]}</b>`}`; tq.appendChild(sayBtn(task[0])); speak(task[0]); };
  const row = el("div", { class: "btn-row" }); row.append(el("button", { class: "btn red", onclick: () => { list = shuffle(DECOR_TASKS).slice(0, 6); n = 0; score = 0; nextT(); st.scrollIntoView({ behavior: "smooth", block: "center" }); } }, "▶ Commencer le défi"), hide);
  mg.append(row, tq, fb); a.append(st, box, say, el("button", { class: "btn ghost small", onclick: () => $$(".placed", st).forEach(x => x.remove()) }, "🧹 Tout enlever"), mg);
}
const OUTFIT = {
  hat: [["none", "rien sur la tête"], ["party", "un chapeau de fête"], ["beanie", "un bonnet"], ["sunhat", "un chapeau de paille"], ["tiara", "un diadème"]],
  top: [["sequin", "un haut à paillettes"], ["shirt", "une chemise blanche et un nœud papillon"], ["coat", "un manteau chaud"], ["tee", "un tee-shirt"], ["flower", "une chemise à fleurs"]],
  bottom: [["trousers", "un pantalon noir"], ["skirt", "une jupe à paillettes"], ["kilt", "un kilt écossais"], ["shorts", "un short"]],
  shoes: [["heels", "des talons hauts"], ["trainers", "des baskets"], ["boots", "des bottes"], ["flops", "des tongs"]],
  extra: [["none", "rien d’autre"], ["scarf", "une écharpe"], ["glasses", "des lunettes de soleil"], ["gloves", "des gants"], ["bag", "un petit sac à main"]]
};
const WARM = { beanie: 1, coat: 3, trousers: 1, boots: 1, scarf: 1, gloves: 1, shorts: -2, flops: -2, tee: -1, sunhat: -1, flower: -1, glasses: 0 };
function dollSVG(o) {
  const skin = "#e9b98f", top = { sequin: "#e0aa3e", shirt: "#fff", coat: "#9c2050", tee: "#36a3d9", flower: "#ff8a5c" }[o.top], sleeveLong = o.top === "coat" || o.top === "shirt";
  const seq = o.top === "sequin" ? Array.from({ length: 26 }, (_, i) => `<circle cx="${76 + (i * 17) % 50}" cy="${112 + (i * 23) % 62}" r="2" fill="#fff3c4"/>`).join("") : o.top === "flower" ? Array.from({ length: 9 }, (_, i) => `<circle cx="${80 + (i * 19) % 42}" cy="${116 + (i * 29) % 56}" r="5" fill="${i % 2 ? "#fff" : "#1aa57a"}"/>`).join("") : "";
  const legs = c => `<rect x="76" y="186" width="20" height="98" rx="8" fill="${c}"/><rect x="104" y="186" width="20" height="98" rx="8" fill="${c}"/>`;
  const bot = { trousers: `<rect x="74" y="176" width="52" height="22" fill="#23203f"/><rect x="74" y="186" width="23" height="94" rx="5" fill="#23203f"/><rect x="103" y="186" width="23" height="94" rx="5" fill="#23203f"/>`, skirt: `<polygon points="76,176 124,176 142,238 58,238" fill="#c21d6a"/>${Array.from({ length: 14 }, (_, i) => `<circle cx="${70 + (i * 23) % 62}" cy="${190 + (i * 13) % 44}" r="1.8" fill="#ffd0f0"/>`).join("")}`, kilt: `<polygon points="74,176 126,176 136,236 64,236" fill="#1d6b4a"/><path d="M84 176L78 236M100 176V236M116 176L122 236M71 196H129M67 216H133" stroke="#c8382e" stroke-width="3"/><circle cx="100" cy="206" r="9" fill="#efe6d8"/>`, shorts: `<rect x="74" y="176" width="52" height="20" fill="#e3c27a"/><rect x="73" y="188" width="25" height="34" fill="#e3c27a"/><rect x="102" y="188" width="25" height="34" fill="#e3c27a"/>` }[o.bottom];
  const sh = { heels: `<path d="M74 280h22l4 12h-14l-8-3v9h-4zM126 280h-22l-4 12h14l8-3v9h4z" fill="#c21d6a"/>`, trainers: `<rect x="68" y="280" width="30" height="14" rx="6" fill="#fff" stroke="#36a3d9" stroke-width="3"/><rect x="102" y="280" width="30" height="14" rx="6" fill="#fff" stroke="#36a3d9" stroke-width="3"/>`, boots: `<path d="M74 254h24v40H66v-10l8-6zM126 254h-24v40h32v-10l-8-6z" fill="#5b3a24"/>`, flops: `<rect x="70" y="288" width="28" height="6" rx="3" fill="#ff8a5c"/><rect x="102" y="288" width="28" height="6" rx="3" fill="#ff8a5c"/><path d="M84 288v-7M116 288v-7" stroke="#ff8a5c" stroke-width="3"/>` }[o.shoes];
  const hat = { none: "", party: `<polygon points="100,2 78,42 122,42" fill="#7b4be0"/><path d="M94 14L112 24M86 28L118 38" stroke="#ffd36b" stroke-width="4"/><circle cx="100" cy="4" r="6" fill="#ffd36b"/>`, beanie: `<path d="M70 50Q72 16 100 16T130 50z" fill="#c21d6a"/><rect x="67" y="44" width="66" height="11" rx="5" fill="#ff8ac4"/><circle cx="100" cy="14" r="8" fill="#ff8ac4"/>`, sunhat: `<ellipse cx="100" cy="42" rx="52" ry="9" fill="#e9cd8a"/><path d="M76 42Q78 18 100 18T124 42z" fill="#e9cd8a"/><path d="M76 38h48" stroke="#c21d6a" stroke-width="5"/>`, tiara: `<path d="M76 42L82 24L91 36L100 16L109 36L118 24L124 42z" fill="#ffd36b"/><circle cx="100" cy="30" r="3" fill="#ff5fa8"/>` }[o.hat];
  const ex = { none: "", scarf: `<rect x="82" y="90" width="36" height="12" rx="6" fill="#1aa57a"/><rect x="104" y="96" width="11" height="42" rx="4" fill="#1aa57a"/>`, glasses: `<rect x="80" y="56" width="17" height="11" rx="4" fill="#111"/><rect x="103" y="56" width="17" height="11" rx="4" fill="#111"/><path d="M97 60h6" stroke="#111" stroke-width="3"/>`, gloves: "", bag: `<path d="M134 142Q146 120 154 176" fill="none" stroke="#ffd36b" stroke-width="3"/><rect x="138" y="174" width="32" height="24" rx="5" fill="#ffd36b"/>` }[o.extra];
  const hand = o.extra === "gloves" ? "#1aa57a" : skin, arm = sleeveLong ? top : skin;
  return `<svg viewBox="0 0 200 306" role="img" aria-label="Votre tenue">${legs(skin)}${bot}${sh}<path d="M76 108L54 172M124 108L146 172" stroke="${arm}" stroke-width="16" stroke-linecap="round"/>${sleeveLong ? "" : `<path d="M77 110L67 138M123 110L133 138" stroke="${top}" stroke-width="18" stroke-linecap="round"/>`}<circle cx="53" cy="177" r="9" fill="${hand}"/><circle cx="147" cy="177" r="9" fill="${hand}"/><rect x="92" y="84" width="16" height="18" fill="${skin}"/><path d="M72 104Q100 92 128 104L126 ${o.top === "coat" ? 220 : 182}H74z" fill="${top}" stroke="#0002"/>${seq}${o.top === "shirt" ? `<path d="M100 112L88 104v16zM100 112L112 104v16z" fill="#c8382e"/><path d="M100 124v50" stroke="#ccc" stroke-dasharray="2 9" stroke-width="3"/>` : ""}${o.top === "coat" ? `<path d="M100 100V220" stroke="#6d1236" stroke-width="3"/><g fill="#ffd36b"><circle cx="107" cy="126" r="3"/><circle cx="107" cy="150" r="3"/><circle cx="107" cy="174" r="3"/></g>` : ""}<path d="M68 92Q64 26 100 26T132 92Q122 78 122 56H78Q78 78 68 92z" fill="#5a3420"/><circle cx="100" cy="62" r="27" fill="${skin}"/><path d="M74 54Q88 32 126 52Q114 24 100 26T74 54z" fill="#5a3420"/><circle cx="90" cy="62" r="3" fill="#222"/><circle cx="110" cy="62" r="3" fill="#222"/><path d="M90 74Q100 83 110 74" fill="none" stroke="#b3405a" stroke-width="3" stroke-linecap="round"/>${hat}${ex}</svg>`;
}

function stOutfit(h, a, ci) {
  const w = n => h.key === "qc" ? n.replace("un bonnet", "une tuque").replace("des gants", "des mitaines").replace("des tongs", "des gougounes") : n;
  const cold = h.season === "winter";
  a.appendChild(el("p", {}, `Ce soir, il fait <b>${h.temp}</b> ${h.at}. Qu’est-ce que vous allez porter ? Choisissez vos vêtements, puis demandez l’avis de ${h.host.name}.<span class="en"> Choose your clothes, then ask what ${h.host.name} thinks.</span>`));
  const o = { hat: "none", top: "tee", bottom: "trousers", shoes: "trainers", extra: "none" }, wrap = el("div", { class: "dress" }), doll = el("div", { class: "doll" }), f = el("div", { class: "dress-ctrl" }), out = el("div", { class: "spot-info" });
  const nm = k => w(OUTFIT[k].find(x => x[0] === o[k])[1]);
  const sentence = () => `Je porte ${nm("top")}, ${nm("bottom")} et ${nm("shoes")}.` + (o.hat !== "none" ? ` J’ai ${nm("hat")} sur la tête.` : "") + (o.extra !== "none" ? ` J’ai aussi ${nm("extra")}.` : "");
  const upd = () => { doll.innerHTML = dollSVG(o); out.innerHTML = `🗣️ <b>${sentence()}</b> `; out.appendChild(sayBtn(sentence())); };
  const LBL = { hat: "Sur la tête", top: "En haut", bottom: "En bas", shoes: "Aux pieds", extra: "En plus" };
  Object.keys(OUTFIT).forEach(k => { const g = el("div", { class: "dress-row" }, `<small>${LBL[k]}</small>`); const r = el("div", { class: "opts" }); OUTFIT[k].forEach(([id, n]) => { const b = el("button", { class: "opt" + (o[k] === id ? " sel" : ""), type: "button" }, w(n)); b.addEventListener("click", () => { o[k] = id; $$(".opt", r).forEach(x => x.classList.toggle("sel", x === b)); upd(); SFX.pop(); }); r.appendChild(b); }); g.appendChild(r); f.appendChild(g); });
  const op = el("div", { class: "host-says" }), ask = el("button", { class: "btn red" }, `💬 « Tu me trouves comment ? » Demander à ${h.host.name}`);
  ask.addEventListener("click", () => { const s = Object.values(o).reduce((x, v) => x + (WARM[v] || 0), 0); let t, good = false; if (cold && s < 3) t = "C’est très joli, mais tu vas geler ! Tu devrais mettre quelque chose de plus chaud."; else if (!cold && s >= 3) t = "C’est très joli, mais il fait chaud ici ! Tu devrais mettre quelque chose de plus léger."; else { t = "Waouh, ça te va à merveille ! C’est parfait pour ce soir. On y va !"; good = true; } op.innerHTML = `<span class="p-av">${h.host.av}</span><b>« ${t} »</b>`; op.appendChild(sayBtn(t)); speak(t); good ? (SFX.ok(), markChapter(ci)) : SFX.no(); });
  wrap.append(doll, f); a.append(wrap, out, ask, op); upd();
}
function stPlaylist(h, a) {
  a.appendChild(el("p", {}, "Choisissez trois chansons pour la fête. Ensuite, expliquez votre choix : <i>« J’ai choisi… parce que… »</i><span class=\"en\"> Choose three songs, then explain why.</span>"));
  const g = el("div", { class: "songs" }), out = el("div", { class: "spot-info" }, "🎧 Votre playlist est vide."), pl = [];
  PLAYLIST.forEach(([t, who, d]) => { const c = el("div", { class: "song" }, `<div class="vinyl">💿</div><div><b>${t}</b><small>${who}</small><p>${d}</p></div>`), r = el("div", { class: "btn-row" }), b = el("button", { class: "btn small" }, "➕ Ajouter"); b.addEventListener("click", () => { const i = pl.indexOf(t); if (i >= 0) pl.splice(i, 1); else if (pl.length === 3) { toast("Trois chansons seulement ! Enlevez-en une."); return; } else pl.push(t); c.classList.toggle("on", pl.includes(t)); b.textContent = pl.includes(t) ? "➖ Enlever" : "➕ Ajouter"; SFX.pop(); const s = pl.length ? `J’ai choisi « ${pl.join(" », « ")} », parce que c’est parfait pour danser !` : ""; out.innerHTML = s ? `🗣️ <b>${s}</b> ` : "🎧 Votre playlist est vide."; if (s) out.appendChild(sayBtn(s)); }); r.append(b, el("a", { class: "btn ghost small", target: "_blank", rel: "noopener", href: "https://www.youtube.com/results?search_query=" + encodeURIComponent(t + " " + who) }, "▶ YouTube")); c.appendChild(r); g.appendChild(c); });
  a.append(out, g);
}

/* ---------- 5. Le repas ---------- */
CH[4] = function (h, body, ci) {
  body.appendChild(lead(h.style, h.styleEn));
  body.appendChild(el("div", { class: "medium-tip" }, "🗣️ " + h.word));
  const st = el("div", { class: "stage st-dining" }), pe = el("div", { class: "table-people" }); pe.append(person(h.elder.av, h.elder.name, "Sers-toi, je t’en prie !"), person(h.partner.av, h.partner.name, "Tu as faim ?"), person(h.kid.av, h.kid.name, "J’ai une faim de loup !"));
  const tb = el("div", { class: "table" }), info = el("div", { class: "spot-info" }, "👆 Cliquez sur un plat pour le découvrir.");
  const TY = { apero: "🥟 apéritif", plat: "🍽️ plats", accomp: "🥗 accompagnements", dessert: "🍰 desserts", boisson: "🥤 boissons" };
  h.dishes.forEach(([e, n, en, d, ty]) => { const b = el("button", { class: "dish", type: "button", "data-ty": ty }, `<span>${e}</span><small>${n}</small>`); b.addEventListener("click", () => { SFX.pop(); $$(".dish", tb).forEach(x => x.classList.toggle("on", x === b)); info.innerHTML = `<b>${e} ${n}</b> <span class="pill">${TY[ty]}</span> <span class="en">${en}</span><p>${cap1(d)}${/[.!]$/.test(d) ? "" : "."}</p>`; const r = el("div", { class: "btn-row" }); r.append(sayBtn(n + ". " + d)); [[`Je pourrais avoir ${n}, s’il te plaît ?`, "🙋 Demander"], [`Tu veux ${n} ?`, "🤲 Proposer"], ["Non merci, j’ai très bien mangé !", "🙅 Refuser poliment"]].forEach(([s, l]) => r.appendChild(el("button", { class: "btn ghost small", onclick: () => { speak(s); toast("🗣️ " + s); } }, l))); info.appendChild(r); }); tb.appendChild(b); });
  const fl = el("div", { class: "btn-row" }, "<b class='mood-q'>Trouvez les…</b>"); [...new Set(h.dishes.map(d => d[4]))].forEach(t => fl.appendChild(el("button", { class: "btn ghost small", onclick: () => $$(".dish", tb).forEach(x => x.classList.toggle("dim", x.dataset.ty !== t)) }, TY[t]))); fl.appendChild(el("button", { class: "btn ghost small", onclick: () => $$(".dish", tb).forEach(x => x.classList.remove("dim")) }, "✨ Tout montrer"));
  st.append(pe, tb); body.append(fl, st, info, infoChips(h.dishes.map(d => d[1])));
  const mg = miniGameBox("Maintenant, c’est vous qui servez !", `${h.host.name} a besoin d’une pause. Écoutez les invités et mettez les bonnes choses dans leur assiette.<span class="en"> Listen to the guests and put the right things on their plate.</span>`), hide = el("label", { class: "mini-check" }, `<input type="checkbox"> 🎧 Cacher le texte (défi d’écoute)`);
  const names = shuffle([h.elder, h.partner, h.kid, { name: h.guests[0][0], av: h.guests[0][1] }, { name: h.guests[1][0], av: h.guests[1][1] }]);
  const pat = ["Je pourrais avoir A et B, s’il te plaît ?", "Je voudrais bien A. Ah, et B aussi, s’il te plaît !", "Tu me sers A ? Et peut-être B.", "J’ai une faim de loup ! Donne-moi A et B !", "Est-ce que je peux goûter A et B, s’il te plaît ?"];
  let k = 0, plate = [], good = 0, first = true, ask; const q = el("div", { class: "order" }), pl = el("div", { class: "plate" }), sh = el("div", { class: "shelf" }), fb = el("div", { class: "fb" });
  h.dishes.forEach(d => { const b = el("button", { class: "shelf-item", type: "button" }, `<span>${d[0]}</span>${d[1]}`); b.addEventListener("click", () => { if (!ask) { toast("Cliquez d’abord sur « Commencer le service »."); return; } const i = plate.indexOf(d); i >= 0 ? plate.splice(i, 1) : plate.push(d); b.classList.toggle("in", plate.includes(d)); SFX.pop(); pl.textContent = "🍽️ " + (plate.map(x => x[0]).join(" ") || "…"); }); sh.appendChild(b); });
  const nextO = () => { plate = []; first = true; pl.textContent = "🍽️ …"; $$(".shelf-item", sh).forEach(x => x.classList.remove("in")); if (k >= 5) { ask = null; q.innerHTML = `<div class="result-big">🎉 Tout le monde est content ! ${good}/5 du premier coup.</div>`; markChapter(ci); return; } const two = shuffle(h.dishes).slice(0, 2), g = names[k]; ask = { two, t: pat[k].replace(/\bA\b(?!h)/, "{1}").replace(/\bB\b/, "{2}").replace("{1}", two[0][1]).replace("{2}", two[1][1]) }; q.innerHTML = `<span class="p-av">${g.av}</span><div><b>${g.name}</b> <span class="pill">${k + 1}/5</span><p>${$("input", hide).checked ? "🎧 <i>Écoutez…</i>" : "« " + ask.t + " »"}</p></div>`; q.appendChild(sayBtn(ask.t)); speak(ask.t); };
  const go = el("button", { class: "btn red" }, "▶ Commencer le service"); go.addEventListener("click", () => { k = 0; good = 0; go.textContent = "↺ Recommencer"; nextO(); });
  const serve = el("button", { class: "btn" }, "🤲 « Tenez, bon appétit ! »"); serve.addEventListener("click", () => { if (!ask) return; if (plate.length === 2 && ask.two.every(d => plate.includes(d))) { SFX.ok(); if (first) good++; fb.className = "fb ok"; fb.textContent = "✅ « Merci, ça a l’air délicieux ! »"; k++; setTimeout(nextO, 900); } else { SFX.no(); first = false; fb.className = "fb no"; fb.textContent = "❌ « Euh… ce n’est pas ce que j’ai demandé ! » Écoutez encore."; } });
  const row = el("div", { class: "btn-row" }); row.append(go, hide); mg.append(row, q, sh, pl, serve, fb); body.appendChild(mg);
};

/* ---------- 6. La fête ---------- */
CH[5] = function (h, body, ci) {
  body.appendChild(lead("La fête a commencé ! Promenez-vous et parlez avec les invités. Chaque bonne conversation vous rapproche de minuit.", "The party has started! Walk around and talk to the guests. Every good conversation moves the clock closer to midnight."));
  const st = el("div", { class: "stage st-party disco" }, `<div class="z win">${citySVG(h.key, "night")}</div><div class="mirror">🪩</div>`), clock = el("div", { class: "stage-title" }, "🕘 21 h"), row = el("div", { class: "people-row" }), panel = el("div", { class: "talk-panel" }, "<p>👆 Cliquez sur un invité pour dire bonjour.</p>");
  const extra = shuffle([["Samir", "🧑🏽‍🎤"], ["Lola", "👩🏻‍🎨"], ["Kofi", "👨🏿‍💼"], ["Mei", "👩🏻‍💼"], ["Léo", "👨🏼‍🦱"]]).slice(0, 4), talks = shuffle(SMALL_TALK.slice(0, 7)).slice(0, 3);
  const G = [...h.guests.map(g => [g[0], g[1], g[2], g[3]]), ...extra.slice(0, 3).map((e, i) => [e[0], e[1], talks[i][0].replace("{n}", e[0]), talks[i][1]]), [extra[3][0], extra[3][1], ...SMALL_TALK[7]]];
  const T = ["21 h", "21 h 30", "22 h", "22 h 30", "23 h", "23 h 30", "23 h 55"]; let n = 0;
  G.forEach(g => { const p = person(g[1], g[0], ""); p.setAttribute("role", "button"); p.tabIndex = 0; const talk = () => { if (p.classList.contains("talked")) return; $$(".person", row).forEach(x => x.classList.toggle("on", x === p)); panel.innerHTML = `<div class="order"><span class="p-av">${g[1]}</span><div><b>${g[0]}</b><p>« ${g[2]} »</p></div></div><p class="tiny">Quelle est la meilleure réponse ?</p>`; $(".order", panel).appendChild(sayBtn(g[2])); speak(g[2], { pitch: .9 + Math.random() * .3 }); const o = el("div", { class: "opts col" }), fb = el("div", { class: "fb" });
      shuffleOpts(g[3]).forEach(t => { const b = el("button", { class: "opt big-opt" }, t); b.addEventListener("click", () => { if (t === g[3][0]) { SFX.ok(); $$(".opt", o).forEach(x => x.disabled = true); b.classList.add("right"); fb.className = "fb ok"; fb.textContent = "✅ Parfait, la conversation continue !"; speak(t); if (!p.classList.contains("talked")) { p.classList.add("talked"); n++; } clock.textContent = "🕘 " + T[n]; if (n === G.length) { panel.appendChild(el("div", { class: "result-big" }, "🕚 Il est presque minuit ! Vous avez rencontré tout le monde.")); markChapter(ci); } } else { SFX.no(); b.classList.add("wrongpick"); b.disabled = true; fb.className = "fb no"; fb.textContent = "❌ C’est bizarre en français. Essayez une autre réponse."; } }); o.appendChild(b); }); panel.append(o, fb); };
    p.addEventListener("click", talk); p.addEventListener("keydown", e => { if (e.key === "Enter") talk(); }); row.appendChild(p); });
  st.append(clock, row); body.append(st, panel);
  const mg = miniGameBox("Suivez le DJ !", "Écoutez le DJ et cliquez sur le bon mouvement. Vous avez six secondes. Levez-vous et dansez aussi !<span class=\"en\"> Listen to the DJ and click the right move. Six seconds each!</span>");
  const d = el("div", { class: "dancer" }, "🕺💃"), call = el("div", { class: "dj" }, "🎧 Prêts ?"), mv = el("div", { class: "moves" }), sc = pill("✅ 0/9"); let cur = null, list = [], i = 0, ok = 0, to = null, beat = null; const run = stageRun;
  const stopD = () => { clearTimeout(to); clearInterval(beat); }; let step = 0;
  DANCE.forEach(m => { const b = el("button", { class: "move", type: "button", "aria-label": m[1] }, m[0]); b.addEventListener("click", () => { if (!cur) return; if (m === cur) { ok++; SFX.ok(); d.className = "dancer"; void d.offsetWidth; d.classList.add("mv" + DANCE.indexOf(m)); } else { SFX.no(); call.classList.add("shake"); setTimeout(() => call.classList.remove("shake"), 400); } sc.textContent = `✅ ${ok}/9`; i++; cur = null; clearTimeout(to); to = setTimeout(nextM, 700); }); mv.appendChild(b); });
  const nextM = () => { if (run !== stageRun) return stopD(); if (i >= list.length) { cur = null; stopD(); call.innerHTML = `🎉 ${ok}/9 ! ${ok >= 7 ? "Vous êtes la star de la piste !" : "Jolis pas ! On recommence ?"}`; return; } cur = list[i]; call.innerHTML = `<b>${cur[1]}</b><span class="en">${cur[2]}</span>`; speak(cur[1]); to = setTimeout(() => { i++; cur = null; SFX.no(); nextM(); }, 6000); };
  const go = el("button", { class: "btn red" }, "▶ Lancer la musique"); go.addEventListener("click", () => { stopD(); list = shuffle(DANCE); i = 0; ok = 0; sc.textContent = "✅ 0/9"; beat = setInterval(() => { if (run !== stageRun) return stopD(); step++; tone(step % 2 ? 60 : 85, .16, "sine", .16); if (step % 2 === 0) tone(6000, .03, "square", .012); tone([220, 262, 330, 392][Math.floor(step / 2) % 4], .1, "triangle", .03); }, 300); nextM(); });
  const r2 = el("div", { class: "btn-row" }); r2.append(go, el("button", { class: "btn ghost", onclick: () => { stopD(); cur = null; call.textContent = "🎧 Prêts ?"; } }, "⏹ Arrêter"), sc); mg.append(r2, call, d, mv); body.appendChild(mg);
};

/* ---------- 7. Le compte à rebours ---------- */
CH[6] = function (h, body, ci) {
  body.appendChild(lead(`Ça y est ! Dans quelques secondes, ce sera ${YEAR} ${h.at}. Comptez à voix haute avec la foule, ou menez vous-même le compte à rebours !`, `This is it! In a few seconds it will be ${YEAR}. Count aloud with the crowd, or lead the countdown yourself!`));
  const st = el("div", { class: "stage count-stage" }, citySVG(h.key, "night")), cv = el("canvas", { class: "fw", "aria-hidden": "true" }), num = el("div", { class: "big-num" }, "23:59"), crowd = el("div", { class: "crowd" }, "🙋🏽‍♀️🙋🏻‍♂️🎉🙋🏿‍♀️🙋🏼🥳🙋🏾‍♂️🙋🏻‍♀️🎊🙋🏽");
  const hp = person(h.host.av, h.host.name, "Tout le monde est prêt ?", { cls: "pos-left" }); st.append(cv, num, crowd, hp); body.appendChild(st);
  const fw = new Fireworks(cv), run = stageRun; let busy = false, party = false, taps = 0;
  const zero = () => { busy = false; party = true; num.innerHTML = `<small>Bonne année !</small>${YEAR}`; num.classList.add("party"); st.classList.add("party"); crowd.classList.add("jump"); SFX.win(); fw.show(16, 320); confetti(60); $(".p-av", hp).textContent = "🥳"; bubble(hp, h.sayMid); tip.innerHTML = "🎆 <b>À vous de jouer : cliquez sur le ciel pour lancer vos propres feux d’artifice !</b> Chaque feu porte un vœu. Dites-le : « Je vous souhaite… »"; markChapter(ci, `🎆 Bonne année ${h.at} !`); };
  const reset = () => { party = false; num.className = "big-num"; st.classList.remove("party"); crowd.classList.remove("jump"); $(".p-av", hp).textContent = h.host.av; };
  const tip = el("div", { class: "spot-info" }, "👇 Choisissez comment vous voulez compter.");
  const digits = el("div", { class: "digits hidden" });
  const beatN = n => { num.textContent = n; num.classList.remove("beat"); void num.offsetWidth; num.classList.add("beat"); };
  const auto = el("button", { class: "btn red big" }, "▶ Compter avec la foule"), lead2 = el("button", { class: "btn gold big" }, "🎤 C’est moi qui compte !");
  auto.addEventListener("click", () => { if (busy) return; busy = true; reset(); digits.classList.add("hidden"); tip.innerHTML = "🗣️ <b>Comptez à voix haute !</b>"; let n = 10; st.scrollIntoView({ behavior: "smooth", block: "center" }); const t = () => { if (run !== stageRun) return; if (n === 0) return zero(); beatN(n); speak(NUMBER_WORDS[n] + " !", { rate: 1.1 }); tone(n <= 3 ? 880 : 520, .1, "triangle", .08); n--; setTimeout(t, 1150); }; setTimeout(t, 600); });
  lead2.addEventListener("click", () => { if (busy) return; reset(); digits.classList.remove("hidden"); digits.innerHTML = ""; num.textContent = "?"; tip.innerHTML = "🎤 <b>Cliquez sur les mots dans le bon ordre, de dix à un.</b>"; let n = 10; shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]).forEach(v => { const b = el("button", { class: "digit", type: "button" }, NUMBER_WORDS[v]); b.addEventListener("click", () => { if (v === n) { b.classList.add("ok"); b.disabled = true; beatN(n); speak(NUMBER_WORDS[n] + " !"); n--; if (n === 0) setTimeout(() => { if (run === stageRun) { digits.classList.add("hidden"); zero(); } }, 900); } else { SFX.no(); b.classList.add("shake"); setTimeout(() => b.classList.remove("shake"), 400); } }); digits.appendChild(b); }); st.scrollIntoView({ behavior: "smooth", block: "start" }); });
  st.addEventListener("click", e => { if (!party || e.target.closest(".person")) return; const r = st.getBoundingClientRect(), w = WISHES[taps++ % WISHES.length]; fw.launch(e.clientX - r.left, e.clientY - r.top, cap1(w.replace(/^(de la|du|de|des|d’) ?/, m => /^(beaucoup)/.test(w) ? m : ""))); if (taps % 3 === 1) speak("Je vous souhaite " + w + " !"); });
  const row = el("div", { class: "btn-row" }); row.append(auto, lead2); body.append(row, digits, tip);
  body.appendChild(el("h4", {}, `📖 Minuit ${h.at} : lisez ou écoutez`)); body.appendChild(levelText(h.midnight));
  body.appendChild(el("h4", {}, "🥂 Portez un toast")); const ts = el("div", { class: "toast-box" }), gl = el("div", { class: "glasses" }, "<span>🥂</span><span>🥂</span>");
  TOASTS.forEach(([t, en]) => { const b = el("button", { class: "opt big-opt", type: "button" }, `${t}<span class="en">${en}</span>`); b.addEventListener("click", () => { speak(t + " Santé !"); gl.classList.remove("clink"); void gl.offsetWidth; gl.classList.add("clink"); setTimeout(() => { tone(2637, .5, "sine", .08); tone(3520, .4, "sine", .05, .03); }, 350); }); ts.appendChild(b); }); body.append(gl, ts);
  songGame(body);
};
/* La mélodie (air écossais traditionnel) est jouée note par note */
const N = { C: 261.6, D: 293.7, F: 349.2, G: 392, A: 440, c: 523.3, d: 587.3 };
const TUNE = [["C1 F1.5 F.5 F1 A1 G1.5 F.5 G1"], ["A1 F1.5 F.5 A1 c1 d3"], ["d1 c1.5 A.5 A1 F1 G1.5 F.5 G1"], ["A1 F1.5 D.5 D1 C1 F3"], ["d1 c1.5 A.5 A1 F1 G1.5 F.5 G1"], ["d1 c1.5 A.5 A1 c1 d3"], ["d1 c1.5 A.5 A1 F1 G1.5 F.5 G1"], ["A1 F1.5 D.5 D1 C1 F3"]].map(x => x[0].split(" ").map(n => [N[n[0]], +n.slice(1)]));
function songGame(body) {
  const mg = miniGameBox("Chantez en cercle", "Dans beaucoup de pays, on chante « Auld Lang Syne » à minuit en se tenant la main. En France, on connaît l’air sous le nom « Ce n’est qu’un au revoir ». Voici de nouvelles paroles, écrites pour cette leçon : complétez-les, puis chantez !<span class=\"en\"> New lyrics written for this lesson, to the traditional Scottish tune. Complete them, then sing!</span>");
  const ly = el("div", { class: "lyrics" }), lines = SONG.map(l => { const d = el("div", { class: "ly" }); const s = el("select", { class: "gap-select", "aria-label": "Mot manquant" }, `<option value="">…</option>` + shuffle(l.gap).map(x => `<option>${x}</option>`).join("")); s._a = l.gap[0]; const at = l.t.indexOf(l.gap[0]); d.append(document.createTextNode(l.t.slice(0, at)), s, document.createTextNode(l.t.slice(at + l.gap[0].length)), el("small", { class: "en" }, l.en)); ly.appendChild(d); return d; });
  let tk = 0; const run = stageRun, fb = el("div", { class: "fb" });
  const play = el("button", { class: "btn red" }, "🎵 Jouer la mélodie"); play.addEventListener("click", () => { if (state.mute) { toast("🔔 Activez d’abord les sons (en haut)."); return; } const me = ++tk; let i = 0; const line = () => { lines.forEach((x, j) => x.classList.toggle("on", j === i)); if (me !== tk || run !== stageRun || i >= TUNE.length) { lines.forEach(x => x.classList.remove("on")); return; } let t = 0; TUNE[i].forEach(([f, d]) => { tone(f, d * .5 + .12, "triangle", .16, t); tone(f / 2, d * .5 + .1, "sine", .06, t); t += d * .5; }); i++; setTimeout(line, t * 1000); }; line(); });
  const row = el("div", { class: "btn-row" }); row.append(play, el("button", { class: "btn ghost", onclick: () => { tk++; } }, "⏹ Arrêter"), el("button", { class: "btn ghost", onclick: () => speak(SONG.map(l => l.t).join(", ")) }, "🔊 Écouter les paroles"), el("button", { class: "btn", onclick: () => { let g = 0; $$("select", ly).forEach(s => { const ok = s.value === s._a; s.style.outline = `3px solid var(--${ok ? "ok" : "bad"})`; g += ok; }); fb.className = "fb " + (g === 8 ? "ok" : "no"); fb.textContent = `${g}/8 ${g === 8 ? "🎉 Parfait ! Maintenant, chantez !" : "Essayez encore !"}`; g === 8 ? (SFX.win(), confetti(20)) : SFX.no(); } }, "✔ Vérifier"), el("button", { class: "btn ghost", onclick: () => $$("select", ly).forEach(s => { s.value = s._a; s.style.outline = "3px solid var(--ok)"; }) }, "👀 Montrer les mots"));
  mg.append(row, ly, fb); body.appendChild(mg);
}

/* ---------- 8. Après minuit ---------- */
CH[7] = function (h, body, ci) {
  body.appendChild(lead("Minuit a sonné. Que fait-on maintenant ? Ouvrez les cartes pour découvrir les habitudes locales et les porte-bonheur.", "The clock has struck twelve. What do people do now? Open the cards to discover local habits and good-luck traditions."));
  const g = el("div", { class: "trads" }); h.trad.forEach(([e, t, d]) => { const b = el("button", { class: "trad", type: "button" }, `<span>${e}</span><b>${t}</b><p>${d}</p>`); b.addEventListener("click", () => { if (!b.classList.contains("on")) { b.classList.add("on"); SFX.bell(); } speak(t + ". " + d); }); g.appendChild(b); }); body.append(g, infoChips(h.trad.map(t => t[1] + " " + t[2])));
  const mg = miniGameBox("Qu’est-ce que ça veut dire ?", "Cliquez sur une tradition à gauche, puis sur son sens à droite.<span class=\"en\"> Click a tradition, then its meaning.</span>"); const w = el("div", { class: "match" }), L = el("div"), Rr = el("div"), fb = el("div", { class: "fb" }); let sel = null, n = 0;
  shuffle(h.luck).forEach(p => { const b = el("button", { class: "opt big-opt", type: "button" }, p[0]); b._p = p; b.addEventListener("click", () => { sel = b; $$(".opt", L).forEach(x => x.classList.toggle("sel", x === b)); speak(p[0]); }); L.appendChild(b); });
  shuffle(h.luck).forEach(p => { const b = el("button", { class: "opt big-opt", type: "button" }, p[1]); b.addEventListener("click", () => { if (!sel) { toast("👈 Choisissez d’abord une tradition."); return; } if (sel._p === p) { [sel, b].forEach(x => { x.classList.remove("sel"); x.classList.add("right"); x.disabled = true; }); SFX.ok(); sel = null; n++; fb.className = "fb ok"; fb.textContent = "✅ Oui !"; if (n === h.luck.length) { fb.textContent = "🍀 Tout est juste. Bonne chance pour toute l’année !"; markChapter(ci); } } else { SFX.no(); b.classList.add("shake"); setTimeout(() => b.classList.remove("shake"), 400); fb.className = "fb no"; fb.textContent = "❌ Essayez encore !"; } }); Rr.appendChild(b); });
  w.append(L, Rr); mg.append(w, fb); body.appendChild(mg);
  body.appendChild(orderGame("Partir poliment", "Il est tard. Mettez la conversation dans l’ordre pour partir gentiment.<span class=\"en\"> Put the conversation in order to leave politely.</span>", ["Vous : Bon, il se fait tard. Je vais y aller.", `${h.host.name} : Déjà ? Oh, reste encore un peu !`, "Vous : J’aimerais bien, mais je me lève tôt demain.", `${h.host.name} : D’accord. Tu rentres comment ?`, "Vous : En taxi. Merci mille fois pour cette belle soirée !", `${h.host.name} : C’était un plaisir. Envoie-moi un message en arrivant !`]));
};
function orderGame(title, instr, lines, onDone) {
  const mg = miniGameBox(title, instr), ol = el("ol", { class: "steps-done" }), pool = el("div", { class: "steps-pool" }), fb = el("div", { class: "fb" }); let n = 0, er = 0;
  shuffle(lines.map((s, i) => [s, i])).forEach(([s, i]) => { const b = el("button", { class: "step-chip", type: "button" }, s); b.addEventListener("click", () => { if (i === n) { n++; ol.appendChild(el("li", {}, s)); b.remove(); SFX.ok(); speak(s.replace(/^[^:]{1,14}\s:\s/, "")); if (n === lines.length) { fb.className = "fb ok"; fb.textContent = `🎉 L’ordre est parfait ! (${er} erreur${er > 1 ? "s" : ""})`; onDone && onDone(); } } else { er++; SFX.no(); b.classList.add("shake"); setTimeout(() => b.classList.remove("shake"), 400); } }); pool.appendChild(b); });
  mg.append(ol, pool, fb); return mg;
}

/* ---------- 9. Le jour de l’An ---------- */
CH[8] = function (h, body, ci) {
  body.appendChild(lead(`Bonjour ! Nous sommes en janvier ${h.at}. Que fait-on le jour de l’An et les jours suivants ? Cliquez pour participer.`, `Good morning! It’s January. What do people do on New Year’s Day and in the days that follow? Click to join in.`));
  const st = el("div", { class: "stage st-tall" }, citySVG(h.key, "day")); st.appendChild(el("div", { class: "stage-title" }, `1er janvier, 11 h · ${h.temp}`)); const sp = el("div", { class: "hotspots" }), info = el("div", { class: "spot-info" }, "👆 Cliquez sur une activité.");
  h.day.forEach(([e, t, d]) => { const b = el("button", { class: "hotspot", type: "button" }, `<span>${e}</span><small>${t}</small>`); b.addEventListener("click", () => { $$(".hotspot", sp).forEach(x => x.classList.toggle("on", x === b)); SFX.pop(); info.innerHTML = `<b>${e} ${t}</b><p>${d}</p>`; info.appendChild(sayBtn(t + ". " + d)); }); sp.appendChild(b); }); st.appendChild(sp); body.append(st, info, infoChips(h.day.map(t => t[1] + " " + t[2])));
  const mg = miniGameBox("Les photos d’hier soir", "Regardez les photos sur votre téléphone et racontez la soirée. Écrivez chaque verbe au passé composé.<span class=\"en\"> Tell the story: write each verb in the passé composé (two words!).</span>"), g = el("div", { class: "photos" }); let n = 0; const done = new Set();
  PHOTOS.forEach(([e, s, a], i) => { const [p, q] = s.replace("Mia", h.host.name).split("___"), c = el("div", { class: "photo" }, `<div class="ph-pic">${e}</div>`), l = el("div", {}), inp = el("input", { class: "gap-input", autocomplete: "off", autocapitalize: "off", spellcheck: "false", "aria-label": "verbe au passé composé" }), b = el("button", { class: "btn small", type: "button", "aria-label": "Vérifier" }, "✔"), hb = el("button", { class: "btn ghost small", type: "button", title: "Montrer la réponse", "aria-label": "Montrer la réponse" }, "👀"), alts = PHOTO_ALT[a] || a;
    const win = v => { inp.value = v; inp.classList.remove("no"); inp.classList.add("ok"); c.classList.add("ok"); if (!done.has(i)) { done.add(i); if (++n === PHOTOS.length) markChapter(ci); } speak(p + v + q.replace(/ \([^)]*\)/, "")); };
    const check = () => { const m = matches(inp.value, alts); if (m) { SFX.ok(); const v = alts.split("|").find(x => plain(x) === plain(inp.value)) || a; if (m !== "exact") toast("✅ Oui ! N’oubliez pas les accents : " + v); win(v); } else { SFX.no(); inp.classList.add("no"); } };
    b.addEventListener("click", check); inp.addEventListener("keydown", x => { if (x.key === "Enter") check(); }); hb.addEventListener("click", () => win(a)); l.append(p, inp, q); c.append(l, b, hb); g.appendChild(c); }); mg.appendChild(g); body.appendChild(mg);
  body.appendChild(orderGame("Racontez toute l’histoire", "Mettez la soirée dans l’ordre. Regardez les petits mots : d’abord, ensuite, juste avant, à, après, enfin.<span class=\"en\"> Use the linking words to put the evening in order.</span>", [`D’abord, ${h.host.name} nous a accueillis à la porte.`, `Ensuite, nous avons mangé ${h.foods[0][0]} et ${h.foods[1][0]}.`, "Juste avant minuit, tout le monde s’est préparé à compter.", "À minuit, nous avons regardé le feu d’artifice et nous nous sommes embrassés.", "Après, nous avons dansé pendant des heures.", `Enfin, quelques jours plus tard, ${h.dayEvent}.`.replace("quelques jours plus tard", h.key === "mq" ? "quelques jours plus tard" : "le 1er janvier")]));
};

/* ---------- 10. Les résolutions ---------- */
const RES_YOU = t => t.replace(/\bma\b/g, "votre").replace(/\bmon\b/g, "votre").replace(/\bmes\b/g, "vos");
CH[9] = function (h, body, ci) {
  body.appendChild(lead("Une nouvelle année, un nouveau départ ! Qu’est-ce que vous aimeriez changer ? Choisissez une résolution et découvrez comment la tenir.", "A new year, a fresh start! What would you like to change? Choose a resolution and find out how to keep it."));
  const g = el("div", { class: "res-grid" }), pan = el("div", { class: "card res-panel" }, "<p>👆 Choisissez une résolution.</p>"); body.append(g, pan);
  const wall = el("div", { class: "plan" });
  const drawPlan = () => { wall.innerHTML = `<h4>📌 Mon mur des résolutions</h4>`; if (!state.plan.length) wall.appendChild(el("p", { class: "tiny" }, "Votre mur est vide. Ajoutez votre première résolution !")); const w = el("div", { class: "notes" }); state.plan.forEach((t, i) => { const n = el("div", { class: "note n" + i % 4 }, ""); n.append(el("span", {}, "")); $("span", n).textContent = t; const x = el("button", { type: "button", class: "note-x", "aria-label": "Enlever" }, "✕"); x.addEventListener("click", () => { state.plan.splice(i, 1); save(); drawPlan(); }); n.append(sayBtn(t), x); w.appendChild(n); }); wall.appendChild(w); if (state.plan.length) wall.appendChild(el("button", { class: "btn ghost small", onclick: () => copyText(state.plan.join("\n")) }, "📋 Copier mes résolutions")); };
  RESOLUTIONS.forEach(r => { const b = el("button", { class: "res", type: "button" }, `<span>${r.i}</span><b>${r.t}</b><small class="en">${r.en}</small>`); b.addEventListener("click", () => {
    $$(".res", g).forEach(x => x.classList.toggle("on", x === b)); SFX.pop(); pan.innerHTML = `<h4>${r.i} Comment ${RES_YOU(r.t)} ?</h4><p>Quelles étapes sont réalistes ? Choisissez-en <b>une</b>. Attention : une idée n’est pas très sérieuse !</p>`;
    let step = null, start = RES_START[0][0]; const o = el("div", { class: "opts col" }), fb = el("div", { class: "fb" });
    shuffle([...r.s, r.no]).forEach(s => { const x = el("button", { class: "opt big-opt", type: "button" }, s); x.addEventListener("click", () => { if (s === r.no) { SFX.no(); fb.className = "fb no"; fb.textContent = "😂 Hum, ce n’est pas très réaliste. Choisissez une petite étape !"; x.classList.add("wrongpick"); x.disabled = true; return; } step = s; $$(".opt", o).forEach(y => y.classList.toggle("sel", y === x)); SFX.ok(); fb.textContent = ""; upd(); }); o.appendChild(x); });
    const f = el("div", { class: "builder" }, `<label>Comment voulez-vous le dire ?<select class="r-st">${RES_START.map(x => `<option value="${x[0]}">${x[0]}… (${x[1]})</option>`).join("")}</select></label>`); const out = el("div", { class: "spot-info hidden" });
    const text = () => `${elide(start, r.t)}. Pour commencer, je vais ${step}.`;
    const upd = () => { if (!step) return; out.classList.remove("hidden"); out.innerHTML = `🗣️ <b>${text()}</b> `; const rr = el("div", { class: "btn-row" }); rr.append(sayBtn(text()), el("button", { class: "btn gold small", onclick: () => { if (!state.plan.includes(text())) state.plan.push(text()); save(); drawPlan(); SFX.win(); markChapter(ci, "🎯 Votre résolution est au mur !"); wall.scrollIntoView({ behavior: "smooth", block: "center" }); } }, "📌 L’ajouter à mon mur")); out.appendChild(rr); };
    f.addEventListener("change", () => { start = $(".r-st", f).value; upd(); });
    const pb = el("div", { class: "problem" }); [["😩", r.p[0]], ["💡", r.p[1]]].forEach(([e, t]) => { const l = el("div", { class: "dm-line" + (e === "💡" ? " you" : "") }, `<span>${e}</span><span>${t}</span>`); l.appendChild(sayBtn(t)); pb.appendChild(l); });
    pan.append(o, fb, f, out, el("h4", {}, "Et si c’est difficile ?"), pb); }); g.appendChild(b); });
  drawPlan(); body.appendChild(wall);
  body.appendChild(sortGame("Projet clair ou promesse vide ?", "Une bonne résolution est claire : quoi, quand, combien de fois ? Décidez !<span class=\"en\"> A clear plan or an empty promise?</span>", RES_SORT, [["C", "🎯 Projet clair", ""], ["V", "☁️ Promesse vide", "red"]]));
};

/* ---------- 11. Dire merci ---------- */
CH[10] = function (h, body, ci) {
  body.appendChild(lead(`Votre séjour ${h.at} est presque fini. Écrivez un mot de remerciement à ${h.host.name} et ${h.partner.name}, choisissez comment l’envoyer et souhaitez-leur une bonne année.`, `Your trip is almost over. Write a thank-you note to your hosts, choose how to send it, and wish them a Happy New Year.`));
  const sel = (c, l, a) => `<label>${l}<select class="${c}">${a.map(x => `<option>${x}</option>`).join("")}</select></label>`;
  const f = el("div", { class: "builder" }, sel("a", "Merci pour…", ["votre invitation", "votre accueil si chaleureux", "cette merveilleuse soirée", "votre gentillesse"]) + sel("b", "J’ai passé…", ["un moment magnifique", "une soirée inoubliable", "un super réveillon"]) + sel("c", "J’ai adoré…", [...h.foods.map(x => x[1]), "la musique", "le feu d’artifice"]) + sel("d", "Mon moment préféré, c’était…", ["le compte à rebours", "quand on a dansé tous ensemble", "votre toast", "la chanson de minuit", "le feu d’artifice"]) + sel("e", "Je vous souhaite…", ["la santé et le bonheur", "beaucoup de réussite", "plein d’amour et de rires", "une année pleine d’aventures"]) + sel("g", "Pour finir", ["L’année prochaine, c’est chez moi !", "J’espère vous revoir très bientôt !", "Gardons le contact !"]));
  const note = el("textarea", { class: "letter", rows: 11, "aria-label": "Votre mot" }), v = c => $("select." + c, f).value; const upd = () => { note.value = `Bonjour ${h.host.name} et ${h.partner.name},\n\nMerci beaucoup pour ${v("a")}. J’ai passé ${v("b")} ! J’ai adoré ${v("c")}, et mon moment préféré, c’était ${v("d")}.\n\nPour ${YEAR}, je vous souhaite ${v("e")}. ${v("g")}\n\nBonne année !\n${YOU()}`; }; f.addEventListener("change", upd); upd();
  body.append(f, note, el("p", { class: "tiny" }, "✏️ Vous pouvez aussi changer le texte vous-même dans la case."));
  const st = el("div", { class: "stage small-stage" }, citySVG(h.key, "day")), me = person(state.av || "🙂", YOU(), "", { cls: "pos-left" }), hp = person(h.host.av, h.host.name, "", { cls: "pos-right" }); st.append(me, hp);
  let m = MEDIUMS[0], busy = false; const mrow = el("div", { class: "medium-row" }); MEDIUMS.slice(0, 4).forEach((x, k) => { const b = el("button", { class: "medium" + (k ? "" : " active"), type: "button" }, `<span>${x.icon}</span>${x.name}`); b.addEventListener("click", () => { m = x; $$(".medium", mrow).forEach(y => y.classList.toggle("active", y === b)); }); mrow.appendChild(b); });
  const fin = el("div", { class: "finale hidden" }), next = CITY_ORDER[(CITY_ORDER.indexOf(h.key) + 1) % 6];
  const send = el("button", { class: "btn red big" }, "📤 Envoyer mon mot"); send.addEventListener("click", () => { if (busy) return; busy = true; fly(st, [14, 40], [80, 40], m.fly, 1300, () => { busy = false; $(".p-av", hp).textContent = "🥰"; bubble(hp, "Oh, comme c’est gentil ! Merci de ta visite, et bonne année !"); fin.classList.remove("hidden"); markChapter(ci, "💌 Votre voyage est complet !"); confetti(40); }); });
  const row = el("div", { class: "btn-row" }); row.append(el("button", { class: "btn small", onclick: () => speak(note.value) }, "🔊 Écouter"), el("button", { class: "btn ghost small", onclick: () => copyText(note.value) }, "📋 Copier"));
  fin.innerHTML = `<h3>🎆 Vous avez fêté le Nouvel An ${h.at} !</h3><p>Minuit continue son voyage autour du monde. Suivez-le !</p>`; fin.append(el("button", { class: "btn gold", onclick: () => { state.home = next; state.chap = 0; save(); useAccent(CITIES[next]); showHome(); $("#panel-experience").scrollIntoView({ behavior: "smooth" }); } }, `✈️ Partir ${CITIES[next].at}`), " ", el("button", { class: "btn ghost", onclick: leaveHome }, "🌍 Voir toutes les villes"));
  body.append(row, el("h4", {}, "Comment voulez-vous l’envoyer ?"), mrow, send, st, fin);
};

/* =========================================================
   LA CARTE DE MINUIT, le passeport, le guide des fêtes
   ========================================================= */
const mapX = lon => (lon + 180) * 1000 / 360, mapY = lat => (84 - lat) * 1000 / 360;
function hourLabel(h) { const x = ((h % 24) + 24) % 24; return `${Math.floor(x) === 0 ? "minuit" : Math.floor(x) + " h"}${x % 1 ? " 30" : ""}, le ${h >= 24 ? "1er janvier" : "31 décembre"}`; }
function renderCulture() {
  const a = $("#cultureArea"); a.innerHTML = "";
  const c = el("div", { class: "card map-card" }, `<h3>🌐 Suivez minuit autour du monde</h3><p>Minuit voyage pendant plus d’une journée ! Déplacez le curseur, appuyez sur lecture ou cliquez sur une lumière.</p><p class="en">Midnight travels for more than a whole day! Move the slider, press play, or click on a light.</p>`);
  const map = el("div", { class: "worldmap" });
  map.innerHTML = `<svg viewBox="0 0 1000 395" role="img" aria-label="Carte du monde"><defs><linearGradient id="ngt" x1="0" x2="1"><stop offset="0" stop-color="#ffc94d" stop-opacity=".55"/><stop offset=".25" stop-color="#ff5fa8" stop-opacity=".22"/><stop offset="1" stop-color="#8d5cff" stop-opacity=".12"/></linearGradient></defs>
    <path class="land" d="${LAND}"/><rect class="newyear" y="0" height="395" x="1000" width="0" fill="url(#ngt)"/><line class="midline" y1="0" y2="395" x1="1000" x2="1000"/></svg>`;
  const info = el("div", { class: "map-info" }), dots = STOPS.map((s, i) => { const b = el("button", { class: "dot", type: "button", "aria-label": s[0] }, `<i></i><span>${s[1]}</span>`); b.style.left = mapX(s[2]) / 10 + "%"; b.style.top = mapY(s[3]) / 3.95 + "%"; b.addEventListener("click", () => { stop(); go(i, true); }); map.appendChild(b); return b; });
  const slide = el("input", { type: "range", min: 0, max: STOPS.length - 1, value: 0, class: "clock-range", "aria-label": "Suivre minuit" });
  const P = "▶ Regarder minuit voyager", play = el("button", { class: "btn red" }, P); let cur = 0, timer = null;
  const stop = () => { clearInterval(timer); timer = null; play.innerHTML = P; };
  const go = (i, talk) => {
    cur = i; slide.value = i; const s = STOPS[i], lon = Math.max(-180, Math.min(180, (24 - s[4]) * 15)), x = mapX(lon);
    const ny = $(".newyear", map); ny.style.x = x + "px"; ny.setAttribute("x", x); ny.setAttribute("width", 1000 - x); $(".midline", map).setAttribute("x1", x); $(".midline", map).setAttribute("x2", x);
    dots.forEach((d, j) => { d.classList.toggle("lit", j <= i); d.classList.toggle("now", j === i); });
    info.innerHTML = `<div class="mi-top"><span>${s[1]}</span><div><b>${s[0]}</b><small>Quand il est minuit ici, à Paris il est <b>${hourLabel(s[4] + 1)}</b>.</small></div></div><p>${s[5]}</p>`; $(".mi-top", info).appendChild(sayBtn(s[0] + ". " + s[5]));
    if (talk) speak(s[0] + ". " + s[5]);
  };
  slide.addEventListener("input", () => { stop(); go(+slide.value); SFX.pop(); });
  play.addEventListener("click", () => { if (timer) return stop(); play.innerHTML = "⏸ Pause"; if (cur >= STOPS.length - 1) go(0); SFX.pop(); timer = setInterval(() => { if (!map.isConnected || !map.offsetParent) return stop(); if (cur >= STOPS.length - 1) { stop(); confetti(25); return; } go(cur + 1); tone(500 + cur * 40, .15, "triangle", .06); }, 3200); });
  const row = el("div", { class: "btn-row" }); row.append(play, el("button", { class: "btn ghost", "aria-label": "Lieu précédent", onclick: () => { stop(); go(Math.max(0, cur - 1)); } }, "◀"), el("button", { class: "btn ghost", "aria-label": "Lieu suivant", onclick: () => { stop(); go(Math.min(STOPS.length - 1, cur + 1)); } }, "▶"));
  c.append(map, slide, row, info); a.appendChild(c); go(0);
  const bd = el("div", { class: "board" }, `<h3>🛫 En direct : le temps avant le prochain Nouvel An</h3>`); CITY_ORDER.forEach(k => { const h = CITIES[k]; bd.appendChild(el("div", { class: "bd-row" }, `<span class="bd-code">${h.code}</span><span class="bd-city">${h.flag} ${h.city}</span><b data-tz="${h.tz}">${countdownText(h.tz)}</b>`)); }); a.appendChild(bd);
  /* le guide des fêtes */
  a.appendChild(renderGuide());
  /* le passeport */
  state.passport = state.passport || {};
  const pp = el("div", { class: "card passport" }, `<h3>🛂 Votre passeport du Nouvel An</h3><p>Pour chaque sujet, retournez les six cartes. Quand les six sont ouvertes, vous gagnez un tampon ! <span class="pill" id="stampCount"></span></p><p class="en">For each topic, turn over the six cards to win a stamp.</p>`), g = el("div", { class: "pp-grid" });
  const count = () => { $("#stampCount", pp).textContent = `🏅 ${Object.keys(state.passport).length}/${COMPARE_TOPICS.length} tampons`; };
  const IC = ["🌤️", "⏳", "🍽️", "🎉", "💃", "🍀", "🗓️"];
  COMPARE_TOPICS.forEach((t, ti) => { const r = el("div", { class: "pp-row" + (state.passport[ti] ? " stamped" : "") }, `<div class="pp-topic">${IC[ti]} ${t[0]}<span class="stamp">🏅</span></div>`), seen = new Set(); CITY_ORDER.forEach((k, n) => { const f = el("button", { class: "flip", type: "button", "aria-label": `${CITIES[k].city} : ${t[0]}` }, `<div class="flip-in"><div class="flip-front">${CITIES[k].flag}<small>${CITIES[k].key === "re" || CITIES[k].key === "mq" ? CITIES[k].country : CITIES[k].city}</small></div><div class="flip-back">${t[n + 1]}</div></div>`); f.addEventListener("click", () => { f.classList.toggle("on"); SFX.pop(); if (!f.classList.contains("on")) return; speak(t[n + 1]); seen.add(k); if (seen.size === 6 && !state.passport[ti]) { state.passport[ti] = true; r.classList.add("stamped"); SFX.ok(); save(); count(); if (Object.keys(state.passport).length === COMPARE_TOPICS.length) { confetti(); toast("🛂 Votre passeport est complet !"); } } }); r.appendChild(f); }); g.appendChild(r); });
  pp.appendChild(g); pp.appendChild(infoChips(COMPARE_TOPICS.map(t => t.join(" ")))); a.appendChild(pp); count();
  const det = el("details", { class: "key-phrases" }, "<summary>📊 Voir tout dans un tableau (facile à imprimer)</summary>"), tw = el("div", { class: "table-wrap" });
  tw.innerHTML = `<table class="compare"><thead><tr><th></th>${CITY_ORDER.map(k => `<th>${CITIES[k].flag} ${CITIES[k].city}</th>`).join("")}</tr></thead><tbody>${COMPARE_TOPICS.map(t => `<tr>${t.map(x => `<td>${x}</td>`).join("")}</tr>`).join("")}</tbody></table>`; det.appendChild(tw); a.appendChild(det);
  a.appendChild(el("p", { class: "tiny on-dark" }, "Chaque famille est différente ! C’est ce que font beaucoup de gens, pas tout le monde."));
  const q = el("div"), nm = k => k === "re" || k === "mq" ? CITIES[k].at : CITIES[k].at, names = CITY_ORDER.map(nm); a.appendChild(q);
  renderExercise(q, { id: "culture", title: "C’est où ?", level: 1, instr: "Lisez chaque phrase et choisissez le lieu.", en: " Read each sentence and choose the place.", type: "mcq", items: CULTURE_QUIZ.map(([s, k], i) => { const n = nm(k); return [s, [n, ...names.filter(x => x !== n).sort((x, y) => ((names.indexOf(x) + i) % 6) - ((names.indexOf(y) + i) % 6)).slice(0, 3)], "Regardez votre passeport !"]; }) });
}

/* =========================================================
   « C’EST QUOI ? » : explications et liens
   ========================================================= */
const INFO_LOOKUP = {}; INFO.forEach((x, i) => x.v.forEach(v => { INFO_LOOKUP[v.toLowerCase()] = i; }));
const INFO_ALT = INFO.flatMap(x => x.v).sort((a, b) => b.length - a.length).map(v => v.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/’/g, "[’']")).join("|");
const infoRE = () => new RegExp("(?<![\\p{L}\\p{N}])(" + INFO_ALT + ")(?![\\p{L}\\p{N}])", "giu");
const infoIdx = s => INFO_LOOKUP[s.toLowerCase().replace(/'/g, "’")];
/* noms propres : la majuscule compte (« Le Cap », mais pas « le cap ») */
const INFO_ALLV = INFO.flatMap(x => x.v);
const infoOK = s => { const v = INFO_ALLV.find(v => v.toLowerCase() === s.toLowerCase().replace(/'/g, "’")); if (!v) return false; if (v.slice(1) !== v.slice(1).toLowerCase()) return v.slice(1) === s.slice(1).replace(/'/g, "’"); return v[0] === v[0].toLowerCase() || s[0] === v[0]; };
function openInfo(i) {
  hush(); const x = INFO[i], m = el("div", { class: "modal info-modal" }), b = el("div", { class: "modal-box", role: "dialog", "aria-modal": "true", "aria-label": x.t });
  b.append(el("div", { class: "im-top" }, `<span class="im-ic">${x.i}</span><div><small>C’est quoi ?</small><h3>${x.t}</h3></div>`));
  const p = el("p", { class: "im-fr" }, x.fr), row = el("div", { class: "btn-row" });
  const search = x.u.includes("search=");
  row.append(el("button", { class: "btn", type: "button", onclick: () => speak(x.fr) }, "🔊 Écouter"), el("a", { class: "btn gold", href: x.u, target: "_blank", rel: "noopener" }, search ? "🔗 Chercher sur Wikipédia" : "🔗 En savoir plus"), el("a", { class: "btn ghost", href: "https://www.google.com/search?tbm=isch&q=" + encodeURIComponent(x.t.replace(/^(Le|La|Les|L’|Un|Une) ?/, "") + " " + (INFO_GROUPS.find(g => g[0] === x.g)[1].replace(/^\S+ (En|Dans|Au) /, ""))), target: "_blank", rel: "noopener" }, "📷 Photos"));
  const close = el("button", { class: "btn ghost im-close", type: "button" }, "✕ Fermer"), end = () => { hush(); m.remove(); removeEventListener("keydown", esc); };
  const esc = e => { if (e.key === "Escape") end(); }; addEventListener("keydown", esc);
  close.addEventListener("click", end); m.addEventListener("click", e => { if (e.target === m) end(); });
  b.append(p, el("p", { class: "en" }, x.en), row, close); m.appendChild(b); document.body.appendChild(m); close.focus();
}
document.addEventListener("click", e => { const t = e.target.closest(".info-t"); if (!t) return; e.preventDefault(); e.stopPropagation(); openInfo(+t.dataset.i); }, true);
document.addEventListener("keydown", e => { if ((e.key === "Enter" || e.key === " ") && e.target.classList && e.target.classList.contains("info-t")) { e.preventDefault(); e.stopPropagation(); openInfo(+e.target.dataset.i); } }, true);
function infoFind(text) { const s = new Set(); for (const m of text.matchAll(infoRE())) if (infoOK(m[0])) s.add(infoIdx(m[0])); return [...s]; }
/* une ligne de boutons « C’est quoi ? » pour les textes placés sur des cartes à cliquer */
function infoChips(texts) {
  const ids = infoFind(texts.join(" · ")), d = el("div", { class: "info-chips" }); if (!ids.length) { d.classList.add("hidden"); return d; }
  d.appendChild(el("b", {}, "ℹ️ C’est quoi ?")); ids.forEach(i => d.appendChild(el("button", { type: "button", class: "info-t chip-t", "data-i": i }, `${INFO[i].i} ${INFO[i].t}`))); return d;
}
/* repère automatiquement les mots dans toute la page */
const infoDone = new WeakSet(), INFO_SKIP = "button,a,input,select,textarea,summary,script,style,svg,h1,h2,h3,h4,.en,.info-t,.modal,.toast,.gloss,.topbar,.voice-guide,.qualiopi,.stage-title,.p-bubble,.taboo-card,.caller,.scramble-word,.hang-word,.chime-q,.tabs,#gameMenu,[data-noinfo]";
function markInfo(root) {
  if (root.nodeType === 1 && root.closest(INFO_SKIP)) return; if (root.nodeType === 3 && (!root.parentElement || root.parentElement.closest(INFO_SKIP))) return;
  const nodes = []; if (root.nodeType === 3) nodes.push(root); else if (root.nodeType === 1) { const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); while (w.nextNode()) nodes.push(w.currentNode); }
  const seen = new Map();
  nodes.forEach(n => {
    if (infoDone.has(n) || !n.nodeValue || n.nodeValue.length < 3 || !n.parentElement || n.parentElement.closest(INFO_SKIP)) return;
    const t = n.nodeValue, block = n.parentElement.closest("p,li,td,.bubble,.card,.q,.vcard,div") || n.parentElement; if (!seen.has(block)) seen.set(block, new Set($$(".info-t", block).map(x => +x.dataset.i))); const used = seen.get(block);
    const f = document.createDocumentFragment(); let at = 0, hit = false;
    for (const m of t.matchAll(infoRE())) { if (!infoOK(m[0])) continue; const i = infoIdx(m[0]); if (used.has(i)) continue; used.add(i); hit = true; const pre = document.createTextNode(t.slice(at, m.index)); infoDone.add(pre); f.appendChild(pre); const s = document.createElement("span"); s.className = "info-t"; s.dataset.i = i; s.tabIndex = 0; s.setAttribute("role", "button"); s.title = "C’est quoi ? Cliquez !"; s.textContent = m[0]; f.appendChild(s); at = m.index + m[0].length; }
    if (!hit) { infoDone.add(n); return; } const rest = document.createTextNode(t.slice(at)); infoDone.add(rest); f.appendChild(rest); n.replaceWith(f);
  });
}
new MutationObserver(list => list.forEach(r => r.addedNodes.forEach(n => { if (n.isConnected) markInfo(n); }))).observe($("main"), { childList: true, subtree: true });
function renderGuide() {
  const c = el("div", { class: "card guide", id: "guide", "data-noinfo": "1" }, `<h3>📖 Le guide des fêtes : « C’est quoi ? »</h3><p>Toutes les fêtes, tous les plats et toutes les traditions de la leçon, avec une explication et un lien. Dans la leçon, les mots <span class="info-demo">soulignés comme ceci</span> ouvrent la même explication.</p><p class="en">Every celebration, dish and custom in this lesson, explained, with a link to find out more. Anywhere in the lesson, click a word underlined like this for the same explanation.</p>`);
  const bar = el("div", { class: "guide-bar" }), s = el("input", { type: "search", placeholder: "🔎 Chercher une fête, un plat…", "aria-label": "Chercher dans le guide" }), sel = el("select", { class: "gap-select", "aria-label": "Région" }, `<option value="">🌍 Toutes les régions</option>` + INFO_GROUPS.map(g => `<option value="${g[0]}">${g[1]}</option>`).join("")), list = el("div", { class: "guide-list" });
  const draw = () => { list.innerHTML = ""; const q = plain(s.value); INFO_GROUPS.forEach(([id, name]) => { if (sel.value && sel.value !== id) return; const it = INFO.map((x, i) => [x, i]).filter(([x]) => x.g === id && (!q || plain(x.t + " " + x.v.join(" ") + " " + x.fr + " " + x.en).includes(q))); if (!it.length) return; list.appendChild(el("h4", {}, name)); const g = el("div", { class: "guide-grid" }); it.forEach(([x, i]) => g.appendChild(el("button", { type: "button", class: "guide-item info-t", "data-i": i }, `<span>${x.i}</span><b>${x.t}</b>`))); list.appendChild(g); }); if (!list.children.length) list.innerHTML = "<p>Rien trouvé. Essayez un autre mot !</p>"; };
  s.addEventListener("input", draw); sel.addEventListener("change", draw); bar.append(sel, s); c.append(bar, list); draw(); return c;
}

function speakDice(u, a) {
  const box = el("div", { class: "dice-box" }, `<div class="mg-head"><span class="mg-badge live">👩‍🏫 À jouer ensemble</span><h4>🎲 Le dé qui parle : ${u.title}</h4></div><p class="ex-instr">Lancez le dé et répondez à voix haute avec la grammaire de cette unité. Votre professeur peut jouer aussi !<span class="en"> Roll the dice and answer out loud, using the grammar of this unit.</span></p>`);
  const die = el("button", { class: "die", type: "button" }, "🎲");
  const out = el("div", { class: "dice-out" }, "Cliquez sur le dé !");
  const timer = el("span", { class: "pill red" }, "");
  let t = null;
  die.addEventListener("click", () => {
    die.classList.remove("roll"); void die.offsetWidth; die.classList.add("roll"); SFX.pop();
    const p = SPEAK_DICE[u.id]; const n = Math.floor(Math.random() * p.length);
    setTimeout(() => {
      die.textContent = ["⚀", "⚁", "⚂", "⚃", "⚄", "⚅"][n];
      out.innerHTML = `<b>${p[n]}</b> `; out.appendChild(sayBtn(p[n]));
      clearInterval(t); let s = 45; timer.textContent = "⏱ " + s;
      t = setInterval(() => { s--; timer.textContent = s > 0 ? "⏱ " + s : "⏰ Terminé !"; if (s <= 0 || !document.body.contains(timer)) { clearInterval(t); if (s <= 0) SFX.bell(); } }, 1000);
    }, 600);
  });
  const row = el("div", { class: "dice-row" }); row.append(die, out, timer);
  box.appendChild(row); a.appendChild(box);
}

function gameShell(title, info) {
  const a = $("#gameArea"); a.innerHTML = "";
  const c = el("div", { class: "game-card" });
  const top = el("div", { class: "game-top" }, `<h3>${title}</h3><div class="btn-row" style="margin:0"></div>`);
  c.appendChild(top);
  if (info) c.appendChild(el("p", { class: "ex-instr" }, info));
  a.appendChild(c);
  return { card: c, pills: $(".btn-row", top) };
}
function pill(txt, cls = "") { return el("span", { class: "pill " + cls }, txt); }
const allWords = () => VOCAB.flatMap(c => c.words);
const shortFr = w => w[1].split(" / ")[0].replace(/\s*\(.*\)/, "");
const isNoun = w => /^(un|une|des|le|la|les|du|de la) |^(l|de l)[’']/i.test(w[1]);

function gameMemory() {
  const { card, pills } = gameShell("🃏 Le memory", "Trouvez les paires : une image et son mot en français.<span class=\"en\"> Find the pairs: a picture and its French word.</span>");
  const movesP = pill("Coups : 0"); const again = el("button", { class: "btn ghost small" }, "🔀 Nouvelle partie");
  pills.append(movesP, again); again.addEventListener("click", gameMemory);
  const seen = new Set(); const pool = [];
  shuffle(allWords()).forEach(w => { if (!seen.has(w[0]) && shortFr(w).length < 21) { seen.add(w[0]); pool.push(w); } });
  const pick = pool.slice(0, 8);
  const cards = shuffle(pick.flatMap((w, i) => [{ k: i, html: `<span class="emo">${w[0]}</span>`, say: shortFr(w) }, { k: i, html: shortFr(w), say: shortFr(w) }]));
  const grid = el("div", { class: "mem-grid" }); card.appendChild(grid);
  let open = [], moves = 0, found = 0, lock = false;
  cards.forEach(c => {
    const b = el("button", { class: "mem" }, c.html);
    b.addEventListener("click", () => {
      if (lock || b.classList.contains("up") || b.classList.contains("matched")) return;
      b.classList.add("up"); open.push([b, c]);
      if (open.length === 2) {
        moves++; movesP.textContent = "Coups : " + moves; lock = true;
        const [[b1, c1], [b2, c2]] = open;
        if (c1.k === c2.k) {
          setTimeout(() => { b1.classList.add("matched"); b2.classList.add("matched"); speak(c1.say); open = []; lock = false; found++;
            if (found === 8) { const s = moves <= 12 ? 3 : moves <= 18 ? 2 : 1; award("memory", s); card.appendChild(el("div", { class: "result-big" }, `🎉 Toutes les paires en ${moves} coups ! ${"⭐".repeat(s)}`)); } }, 350);
        } else setTimeout(() => { b1.classList.remove("up"); b2.classList.remove("up"); open = []; lock = false; }, 900);
      }
    });
    grid.appendChild(b);
  });
}

/* ---- 3. Scramble ---- */
function gameScramble() {
  const { card, pills } = gameShell("🔀 Les lettres mélangées", "Remettez les lettres dans l’ordre. L’indice en anglais va vous aider !<span class=\"en\"> Put the letters in the right order.</span>");
  const words = shuffle(SCRAMBLE_WORDS).slice(0, 10);
  let i = 0, score = 0, hintN = 0;
  const sp = pill(""); pills.appendChild(sp);
  const body = el("div", { class: "center" }); card.appendChild(body);
  const show = () => {
    sp.textContent = `Mot ${Math.min(i + 1, 10)}/10 · ✅ ${score}`;
    body.innerHTML = "";
    if (i >= 10) { const s = score >= 9 ? 3 : score >= 6 ? 2 : score >= 3 ? 1 : 0; award("scramble", s); body.innerHTML = `<div class="result-big">🎉 ${score}/10 ${"⭐".repeat(s)}</div>`; body.appendChild(el("button", { class: "btn", onclick: gameScramble }, "🔀 Rejouer")); return; }
    const [w, en, art] = words[i]; hintN = 0; const full = art + " " + w;
    let mix = w; while (mix === w) mix = shuffle(w.split("")).join("");
    body.appendChild(el("div", { class: "scramble-word" }, mix.toUpperCase()));
    body.appendChild(el("p", {}, `Indice : <b>${en}</b> · ${art} …`));
    const inp = el("input", { class: "gap-input", style: "font-size:1.3rem;text-align:center", autocomplete: "off", spellcheck: "false" });
    const fb = el("div", { class: "fb" });
    const check = () => {
      if ([plain(w), plain(full)].includes(plain(inp.value))) { score++; fb.className = "fb ok"; fb.textContent = "✅ Oui ! " + full; speak(full); setTimeout(() => { i++; show(); }, 900); }
      else { fb.className = "fb no"; fb.textContent = "❌ Pas encore, essayez encore !"; inp.classList.add("shake"); setTimeout(() => inp.classList.remove("shake"), 400); }
    };
    inp.addEventListener("keydown", e => { if (e.key === "Enter") check(); });
    const row = el("div", { class: "btn-row", style: "justify-content:center" });
    row.append(el("button", { class: "btn", onclick: check }, "✔ Vérifier"),
      el("button", { class: "btn ghost", onclick: () => { hintN++; fb.className = "fb"; fb.textContent = "💡 " + w.slice(0, hintN) + "…"; } }, "💡 Indice"),
      el("button", { class: "btn ghost", onclick: () => { fb.className = "fb no"; fb.textContent = "C’était : " + full; speak(full); setTimeout(() => { i++; show(); }, 1300); } }, "⏭ Passer"));
    body.append(inp, row, fb); inp.focus();
  };
  show();
}

const bare = c => c.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
let speedTimer = null;
function gameSpeed() {
  clearInterval(speedTimer);
  const { card, pills } = gameShell("⚡ Contre la montre", "Vous avez 60 secondes. Regardez l’image et cliquez sur le bon mot, le plus vite possible !<span class=\"en\"> You have 60 seconds. Look at the picture and click the right word!</span>");
  const seen = new Set(); const pool = [];
  allWords().forEach(w => { if (!seen.has(w[0])) { seen.add(w[0]); pool.push(w); } });
  let score = 0, time = 60, cur = null;
  const sp = pill("✅ 0"), tp = pill("⏱ 60", "red"); pills.append(sp, tp);
  const bar = el("div", { class: "timer-bar" }, "<div style='width:100%'></div>");
  const emo = el("div", { class: "speed-emoji" }); const o = el("div", { class: "opts", style: "justify-content:center" });
  const start = el("button", { class: "btn red", style: "display:block;margin:10px auto;font-size:1.2rem" }, "▶ Partez !");
  card.append(bar, start, emo, o);
  const next = () => {
    cur = pool[Math.floor(Math.random() * pool.length)];
    emo.textContent = cur[0]; o.innerHTML = "";
    const wrong = shuffle(pool.filter(w => w !== cur)).slice(0, 3);
    shuffle([cur, ...wrong]).forEach(w => {
      const b = el("button", { class: "opt" }, shortFr(w));
      b.addEventListener("click", () => {
        if (time <= 0) return;
        if (w === cur) { score++; sp.textContent = "✅ " + score; b.classList.add("right"); setTimeout(next, 200); }
        else { b.classList.add("wrongpick"); b.disabled = true; emo.classList.add("shake"); setTimeout(() => emo.classList.remove("shake"), 400); }
      });
      o.appendChild(b);
    });
  };
  start.addEventListener("click", () => {
    start.remove(); next();
    speedTimer = setInterval(() => {
      time--; tp.textContent = "⏱ " + time; $("div", bar).style.width = (time / 60 * 100) + "%";
      if (time <= 0 || !document.body.contains(card)) {
        clearInterval(speedTimer); if (!document.body.contains(card)) return;
        const s = score >= 18 ? 3 : score >= 12 ? 2 : score >= 6 ? 1 : 0; award("speed", s);
        o.innerHTML = ""; emo.innerHTML = `<div class="result-big">⏰ C’est fini ! ${score} mots ${"⭐".repeat(s)}</div>`;
        o.appendChild(el("button", { class: "btn", onclick: gameSpeed }, "⚡ Rejouer"));
      }
    }, 1000);
  });
}

/* ---- 6. Word search ---- */
function gameSearch() {
  const { card, pills } = gameShell("🔍 Les mots mêlés", "Cliquez sur la PREMIÈRE lettre d’un mot, puis sur la DERNIÈRE. Les mots vont → ↓ ou ↘.<span class=\"en\"> Click the FIRST letter of a word, then the LAST letter.</span>");
  const N = 12; let grid, placed;
  for (let attempt = 0; attempt < 50; attempt++) {
    grid = Array.from({ length: N }, () => Array(N).fill("")); placed = [];
    const dirs = [[0, 1], [1, 0], [1, 1]]; let ok = true;
    for (const w of shuffle(WS_WORDS)) {
      let done = false;
      for (let t = 0; t < 200 && !done; t++) {
        const [dr, dc] = dirs[Math.floor(Math.random() * 3)];
        const r = Math.floor(Math.random() * (N - dr * (w.length - 1))), c = Math.floor(Math.random() * (N - dc * (w.length - 1)));
        let fits = true;
        for (let k = 0; k < w.length; k++) { const g = grid[r + dr * k][c + dc * k]; if (g && g !== w[k]) { fits = false; break; } }
        if (fits) { for (let k = 0; k < w.length; k++) grid[r + dr * k][c + dc * k] = w[k]; placed.push({ w, r, c, dr, dc }); done = true; }
      }
      if (!done) { ok = false; break; }
    }
    if (ok) break;
  }
  const L = "ABCDEFGHIJKLMNOPRSTUVWY";
  grid = grid.map(row => row.map(x => x || L[Math.floor(Math.random() * L.length)]));
  let found = 0; const sp = pill(`0/${WS_WORDS.length}`); pills.appendChild(sp);
  pills.appendChild(el("button", { class: "btn ghost small", onclick: gameSearch }, "🔀 Nouvelle grille"));
  const wrap = el("div", { class: "ws-wrap" });
  const g = el("div", { class: "ws-grid", style: `grid-template-columns:repeat(${N},auto)` });
  const list = el("ul", { class: "ws-list" }, WS_WORDS.map(w => `<li data-w="${w}">${w.toLowerCase()}</li>`).join(""));
  const cells = [];
  let first = null;
  grid.forEach((row, r) => row.forEach((ch, c) => {
    const cell = el("div", { class: "ws-cell" }, ch); cell.dataset.r = r; cell.dataset.c = c; cells.push(cell);
    cell.addEventListener("click", () => {
      if (!first) { first = cell; cell.classList.add("sel"); return; }
      const r1 = +first.dataset.r, c1 = +first.dataset.c, r2 = r, c2 = c;
      first.classList.remove("sel");
      const hit = placed.find(p => !p.found && p.r === r1 && p.c === c1 && p.r + p.dr * (p.w.length - 1) === r2 && p.c + p.dc * (p.w.length - 1) === c2);
      if (hit) {
        hit.found = true; found++;
        for (let k = 0; k < hit.w.length; k++) cells[(hit.r + hit.dr * k) * N + hit.c + hit.dc * k].classList.add("found");
        $(`li[data-w="${hit.w}"]`, list).classList.add("found"); speak(hit.w.toLowerCase());
        sp.textContent = `${found}/${WS_WORDS.length}`;
        const s = found >= 12 ? 3 : found >= 8 ? 2 : found >= 4 ? 1 : 0; if (s) award("search", s);
        if (found === WS_WORDS.length) { card.appendChild(el("div", { class: "result-big" }, "🎉 Vous avez trouvé tous les mots ! ⭐⭐⭐")); }
      } else { first.classList.add("shake"); setTimeout(() => cells.forEach(x => x.classList.remove("shake")), 400); }
      first = null;
    });
    g.appendChild(cell);
  }));
  wrap.append(g, list); card.appendChild(wrap);
}

/* ---- 7. Sort the feast ---- */
function gameSort() {
  const { card, pills } = gameShell("🍽️ Le grand buffet", "Glissez chaque plat vers la bonne ville (3 plats par ville). Sur un téléphone : touchez un plat, puis un panier.<span class=\"en\"> Drag each dish to the right city (3 dishes each). On a phone: tap a dish, then a basket.</span>");
  const items = shuffle(Object.entries(SORT_FOODS).flatMap(([c, fs]) => fs.map(f => ({ f, c }))));
  const bank = el("div", { class: "sort-bank" });
  const bins = el("div", { class: "bins" });
  let picked = null;
  const chip = (it) => {
    const ch = el("span", { class: "chip", draggable: "true" }, it.f); ch._it = it;
    ch.addEventListener("dragstart", e => { picked = ch; e.dataTransfer.setData("text/plain", it.f); });
    ch.addEventListener("click", () => { $$(".chip", card).forEach(x => x.classList.remove("picked")); if (picked === ch) { picked = null; return; } picked = ch; ch.classList.add("picked"); });
    return ch;
  };
  items.forEach(it => bank.appendChild(chip(it)));
  const drop = (zone) => { if (!picked) return; picked.classList.remove("picked", "ok", "no"); zone.appendChild(picked); picked = null; };
  [...Object.keys(SORT_FOODS)].forEach(c => {
    const b = el("div", { class: "bin" }, `<h4>${CITIES[c].flag} ${CITIES[c].city}</h4>`); const z = el("div", { class: "chips" }); b.appendChild(z); b._c = c;
    b.addEventListener("dragover", e => { e.preventDefault(); b.classList.add("over"); });
    b.addEventListener("dragleave", () => b.classList.remove("over"));
    b.addEventListener("drop", e => { e.preventDefault(); b.classList.remove("over"); drop(z); });
    b.addEventListener("click", e => { if (e.target.classList.contains("chip")) return; drop(z); });
    bins.appendChild(b);
  });
  bank.addEventListener("dragover", e => e.preventDefault());
  bank.addEventListener("drop", e => { e.preventDefault(); drop(bank); });
  bank.addEventListener("click", e => { if (e.target === bank) drop(bank); });
  const res = el("div", { class: "result-big" });
  const row = el("div", { class: "btn-row", style: "justify-content:center" });
  row.append(el("button", { class: "btn", onclick: () => {
    let good = 0;
    $$(".bin", bins).forEach(b => $$(".chip", b).forEach(ch => { const ok = ch._it.c === b._c; ch.classList.toggle("ok", ok); ch.classList.toggle("no", !ok); if (ok) good++; }));
    const left = $$(".chip", bank).length;
    res.textContent = `✅ ${good}/${items.length}` + (left ? ` · encore ${left} plat${left > 1 ? "s" : ""} à placer` : "");
    if (!left) { const s = good === items.length ? 3 : good >= 14 ? 2 : good >= 9 ? 1 : 0; award("sort", s); if (good === items.length) res.textContent += " 🎉 ⭐⭐⭐"; }
  } }, "✔ Vérifier"), el("button", { class: "btn ghost", onclick: gameSort }, "♻️ Recommencer"));
  pills.appendChild(pill("18 plats"));
  card.append(bank, bins, row, res);
}

function renderGameMenu() {
  const m = $("#gameMenu"); m.innerHTML = "";
  const sec = (title, sub, list, cls) => {
    m.appendChild(el("div", { class: "lobby-head" }, `<h3>${title}</h3><p>${sub}</p>`));
    const g = el("div", { class: "lobby-grid" });
    list.forEach((x, i) => {
      const b = el("button", { class: "game-tile " + cls + " gt" + (i % 9), "data-game": x.id }, `<span class="gstars"></span><span class="gi">${x.icon}</span><b>${x.name}</b><small>${x.sub}</small><span class="play-now">▶ Jouer</span>`);
      b.addEventListener("click", () => { $$(".game-tile").forEach(t => t.classList.toggle("active", t === b)); SFX.pop(); x.fn(); $("#gameArea").scrollIntoView({ behavior: "smooth", block: "start" }); });
      g.appendChild(b);
    });
    m.appendChild(g);
  };
  sec("🎮 Jouer seul", "Entre deux cours, gagnez jusqu’à 3 étoiles ⭐ dans chaque jeu.<span class=\"en\"> Play on your own, between lessons.</span>", GAMES, "solo");
  sec("👩‍🏫 Jouer ensemble en cours", "Des jeux en direct avec votre professeur (sur Google Meet : partagez l’écran !).<span class=\"en\"> Play live with your teacher.</span>", LIVE_GAMES, "live");
}
function liveShell(title, how) {
  const s = gameShell(title, "");
  s.card.classList.add("live-card");
  s.card.insertBefore(el("div", { class: "how-to" }, "👩‍🏫 <b>Règle du jeu :</b> " + how), s.card.children[1]);
  return s;
}

/* ---- Quiz show ---- */
let QS = null;
function liveQuizShow() {
  const { card, pills } = liveShell("🏆 Le grand quiz du Nouvel An", "Deux équipes : le professeur contre l’apprenant, ou deux apprenants. Choisissez une catégorie et un nombre de points. Le professeur montre la réponse et donne les points !<span class=\"en\"> Two teams. Choose a category and a value; the teacher shows the answer and gives the points.</span>");
  QS = QS || { a: "Les Étoiles ⭐", b: "Les Fusées 🚀", sa: 0, sb: 0, used: {} };
  const sc = el("div", { class: "scoreboard" });
  const drawScore = () => { sc.innerHTML = ""; [["a", "sa"], ["b", "sb"]].forEach(([n, s]) => { const t = el("div", { class: "team" }); const inp = el("input", { value: QS[n] }); inp.addEventListener("input", () => QS[n] = inp.value); t.append(inp, el("b", {}, QS[s])); sc.appendChild(t); }); };
  const board = el("div", { class: "qs-board" });
  QUIZ_SHOW.forEach(c => board.appendChild(el("div", { class: "qs-cat" }, c.cat)));
  for (let v = 0; v < 5; v++) QUIZ_SHOW.forEach((c, ci) => {
    const key = ci + "-" + v; const b = el("button", { class: "qs-cell" + (QS.used[key] ? " used" : "") }, String((v + 1) * 100));
    b.addEventListener("click", () => {
      if (QS.used[key]) return;
      const [q, a] = c.qs[v]; SFX.bell();
      const m = el("div", { class: "modal" }); const box = el("div", { class: "modal-box qs-modal" }, `<small>${c.cat} · ${(v + 1) * 100} points</small><h3>${q}</h3>`);
      box.appendChild(sayBtn(q)); const ans = el("div", { class: "qs-ans hidden" }, "✅ " + a);
      const row = el("div", { class: "btn-row" });
      const give = (s) => { if (s) QS[s] += (v + 1) * 100; QS.used[key] = true; b.classList.add("used"); drawScore(); m.remove(); s ? SFX.win() : SFX.no(); if (Object.keys(QS.used).length === QUIZ_SHOW.length * 5) { award("quizshow", 3); card.appendChild(el("div", { class: "result-big" }, `🏆 ${QS.sa === QS.sb ? "Égalité !" : "Victoire : " + (QS.sa > QS.sb ? QS.a : QS.b) + " !"}`)); confetti(60); } else award("quizshow", 1); };
      row.append(el("button", { class: "btn ghost", onclick: () => ans.classList.remove("hidden") }, "👀 Montrer la réponse"), el("button", { class: "btn", onclick: () => give("sa") }, "+ " + QS.a), el("button", { class: "btn red", onclick: () => give("sb") }, "+ " + QS.b), el("button", { class: "btn ghost", onclick: () => give(null) }, "Personne"));
      ans.appendChild(infoChips([q + " · " + a])); box.append(ans, row); m.appendChild(box); document.body.appendChild(m);
    });
    board.appendChild(b);
  });
  pills.appendChild(el("button", { class: "btn ghost small", onclick: () => { QS = null; liveQuizShow(); } }, "♻️ Nouvelle partie"));
  card.append(sc, board); drawScore();
}

/* ---- Wheel ---- */
let wheelRot = 0;
function liveWheel() {
  const { card } = liveShell("🎡 La roue", "Tournez la roue et répondez à voix haute pendant 30 secondes. Ensuite, le professeur pose une autre question. Chacun son tour !<span class=\"en\"> Spin the wheel and answer out loud for 30 seconds. Take turns!</span>");
  const wrap = el("div", { class: "wheel-wrap" });
  const cv = el("canvas", { width: 380, height: 380, class: "wheel" });
  const ptr = el("div", { class: "wheel-ptr" }, "▼");
  const out = el("div", { class: "wheel-out" }, "Cliquez sur « Tourner » !");
  const spin = el("button", { class: "btn red big" }, "🎡 Tourner !");
  const ctx = cv.getContext("2d"); const n = WHEEL_SEGMENTS.length, A = Math.PI * 2 / n;
  const draw = () => {
    ctx.clearRect(0, 0, 380, 380);
    WHEEL_SEGMENTS.forEach((s, i) => {
      ctx.beginPath(); ctx.moveTo(190, 190); ctx.arc(190, 190, 180, wheelRot + i * A, wheelRot + (i + 1) * A); ctx.fillStyle = s.color; ctx.fill();
      ctx.strokeStyle = "#fff"; ctx.lineWidth = 3; ctx.stroke();
      ctx.save(); ctx.translate(190, 190); ctx.rotate(wheelRot + (i + .5) * A); ctx.fillStyle = "#fff"; ctx.font = "bold 15px Nunito, sans-serif"; ctx.textAlign = "right"; ctx.fillText(s.name, 168, 5); ctx.restore();
    });
    ctx.beginPath(); ctx.arc(190, 190, 26, 0, Math.PI * 2); ctx.fillStyle = "#fff"; ctx.fill(); ctx.font = "26px serif"; ctx.textAlign = "center"; ctx.fillText("⭐", 190, 199);
  };
  draw();
  let spinning = false, timer = null;
  spin.addEventListener("click", () => {
    if (spinning) return; spinning = true; clearInterval(timer);
    const start = wheelRot, extra = Math.PI * 2 * (4 + Math.random() * 3), t0 = performance.now(), D = 4200;
    const step = (t) => {
      const p = Math.min(1, (t - t0) / D), e = 1 - Math.pow(1 - p, 4);
      wheelRot = start + extra * e; draw();
      if (Math.floor(p * 40) !== Math.floor(((t - 16 - t0) / D) * 40)) tone(900, .02, "square", .03);
      if (p < 1) requestAnimationFrame(step);
      else {
        spinning = false;
        const ang = ((-Math.PI / 2 - wheelRot) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2);
        const seg = WHEEL_SEGMENTS[Math.floor(ang / A)];
        const qs = seg.src(); const q = qs[Math.floor(Math.random() * qs.length)];
        SFX.bell(); out.innerHTML = `<span class="pill" style="background:${seg.color};color:#fff">${seg.name}</span><h3>${q}</h3>`; out.appendChild(sayBtn(q));
        const tp = el("div", { class: "big-timer" }, "30"); out.appendChild(tp); let s = 30;
        timer = setInterval(() => { s--; tp.textContent = s > 0 ? s : "⏰"; if (s <= 0 || !document.body.contains(tp)) { clearInterval(timer); if (s <= 0) SFX.bell(); } }, 1000);
        award("wheel", 1);
      }
    };
    requestAnimationFrame(step);
  });
  const left = el("div", { class: "wheel-left" }); left.append(ptr, cv);
  wrap.append(left, el("div", { class: "wheel-right" })); $(".wheel-right", wrap).append(spin, out);
  card.appendChild(wrap);
}

/* ---- Taboo ---- */
function liveTaboo() {
  const { card, pills } = liveShell("🤐 Le Tabou du Nouvel An", "Une personne voit la carte et décrit le mot, SANS dire le mot ni les 4 mots interdits. L’autre personne devine. 60 secondes par manche !<span class=\"en\"> Describe the word without saying it or the 4 forbidden words. The other person guesses.</span>");
  const deck = shuffle(TABOO); let i = 0, score = 0, time = 60, t = null, hidden = false;
  const sp = pill("✅ 0"), tp = pill("⏱ 60", "red"); pills.append(sp, tp);
  const cardEl = el("div", { class: "taboo-card" });
  const draw = () => { const [w, f] = deck[i % deck.length]; cardEl.innerHTML = hidden ? `<div class="tb-word">🙈</div><p>La carte est cachée : écoutez et devinez !</p>` : `<div class="tb-word">${w}</div><div class="tb-no">${f.map(x => `<span>🚫 ${x}</span>`).join("")}</div>`; };
  const row = el("div", { class: "btn-row", style: "justify-content:center" });
  const start = el("button", { class: "btn red" }, "▶ Commencer (60 s)");
  start.addEventListener("click", () => { clearInterval(t); time = 60; score = 0; sp.textContent = "✅ 0"; t = setInterval(() => { time--; tp.textContent = "⏱ " + time; if (time <= 0 || !document.body.contains(tp)) { clearInterval(t); if (time <= 0) { SFX.win(); cardEl.innerHTML = `<div class="tb-word">⏰ ${score} mot${score > 1 ? "s" : ""} !</div>`; award("taboo", score >= 6 ? 3 : score >= 3 ? 2 : 1); } } }, 1000); });
  row.append(start,
    el("button", { class: "btn", onclick: () => { score++; sp.textContent = "✅ " + score; SFX.ok(); i++; draw(); } }, "✅ Trouvé !"),
    el("button", { class: "btn ghost", onclick: () => { i++; draw(); } }, "⏭ Passer"),
    el("button", { class: "btn ghost", onclick: () => { SFX.no(); score = Math.max(0, score - 1); sp.textContent = "✅ " + score; i++; draw(); } }, "🚫 Mot interdit !"),
    el("button", { class: "btn ghost", onclick: () => { hidden = !hidden; draw(); } }, "🙈 Cacher / montrer la carte"));
  card.append(cardEl, row); draw();
}

/* ---- Would you rather ---- */
function liveRather() {
  const { card } = liveShell("🤔 Vous préférez… ?", "Choisissez une option et expliquez pourquoi. Puis posez la question à votre professeur ! Utilisez : Je préfère… parce que… / J’aimerais mieux… / Personnellement, je choisis…<span class=\"en\"> Choose one option and explain why. Then ask your teacher!</span>");
  const deck = shuffle(WOULD_RATHER); let i = 0;
  const area = el("div");
  const draw = () => {
    area.innerHTML = ""; const [a, b] = deck[i % deck.length];
    area.appendChild(el("h3", { class: "center" }, "Vous préférez…"));
    const r = el("div", { class: "rather" });
    const frame = el("div", { class: "spot-info" }, "👆 Choisissez !");
    [a, b].forEach((o, k) => {
      const btn = el("button", { class: "rather-opt ro" + k }, o);
      btn.addEventListener("click", () => { $$(".rather-opt", r).forEach(x => x.classList.toggle("on", x === btn)); SFX.pop(); const s = `Je préfère ${o.replace(/[\u{1F000}-\u{1FFFF}\u{2600}-\u{27BF}\u{FE0F}]/gu, "").trim()} parce que…`; frame.innerHTML = `🗣️ <b>${s}</b> <br><span class="tiny">Puis demandez : « Et vous ? Vous préférez… ou… ? »</span>`; });
      r.appendChild(btn); if (k === 0) r.appendChild(el("div", { class: "or" }, "OU"));
    });
    area.append(r, frame);
    const q = `Vous préférez ${a} ou ${b} ?`; area.appendChild(sayBtn(q));
    area.appendChild(el("button", { class: "btn gold", style: "margin-left:8px", onclick: () => { i++; draw(); award("rather", 1); } }, "Question suivante ▶"));
  };
  card.appendChild(area); draw();
}

/* ---- Guess the gift ---- */
function liveBag() {
  const { card } = liveShell("👜 Le sac mystère (20 questions)", "Un objet est caché dans le sac. Une personne le regarde en secret. L’autre pose des questions (réponse : oui ou non) pour deviner. Maximum 20 questions !<span class=\"en\"> One person peeks into the bag; the other asks yes/no questions to guess the object.</span>");
  let gift = null, n = 0;
  const box = el("div", { class: "mystery" }, "👜"); const info = el("div", { class: "center" });
  const counter = pill("Questions : 0/20");
  const log = el("div", { class: "gift-log" });
  const row = el("div", { class: "btn-row", style: "justify-content:center" });
  const wrapBtn = el("button", { class: "btn red" }, "👜 Cacher un nouvel objet");
  const peek = el("button", { class: "btn ghost" }, "👀 Regarder (secret !)");
  wrapBtn.addEventListener("click", () => { gift = MYSTERY_ITEMS[Math.floor(Math.random() * MYSTERY_ITEMS.length)]; n = 0; counter.textContent = "Questions : 0/20"; log.innerHTML = ""; box.textContent = "👜"; box.classList.remove("open"); info.textContent = "Un nouvel objet est dans le sac !"; SFX.pop(); });
  peek.addEventListener("click", () => { if (!gift) return; box.textContent = gift[0]; info.textContent = gift[1]; setTimeout(() => { box.textContent = "👜"; info.textContent = "Chut ! 🤫"; }, 1600); });
  const ans = (yes) => { if (!gift) return; n++; counter.textContent = `Questions : ${n}/20`; log.prepend(el("span", { class: "chip " + (yes ? "ok" : "no") }, `${n}. ${yes ? "Oui ✅" : "Non ❌"}`)); yes ? SFX.ok() : SFX.no(); if (n >= 20) { info.innerHTML = "⏰ 20 questions ! Dernière chance…"; } };
  const reveal = el("button", { class: "btn gold" }, "🎉 Montrer l’objet");
  reveal.addEventListener("click", () => { if (!gift) return; box.textContent = gift[0]; box.classList.add("open"); info.innerHTML = `${itIs(gift)} <b>${gift[1]}</b> ! Trouvé en ${n} question${n > 1 ? "s" : ""}.`; speak(itIs(gift) + " " + gift[1] + " !"); SFX.win(); award("bag", n <= 10 ? 3 : n <= 15 ? 2 : 1); });
  row.append(wrapBtn, peek, el("button", { class: "btn", onclick: () => ans(true) }, "✅ Oui"), el("button", { class: "btn red", onclick: () => ans(false) }, "❌ Non"), reveal);
  const helpers = el("div", { class: "card" }, "<h4>💡 Des questions à poser</h4>");
  const hl = el("div", { class: "opts" });
  ITEM_QUESTIONS.forEach(q => { const b = el("button", { class: "opt" }, q); b.addEventListener("click", () => speak(q)); hl.appendChild(b); });
  helpers.appendChild(hl);
  const cRow = el("div", { class: "btn-row", style: "justify-content:center" }); cRow.appendChild(counter);
  card.append(box, info, cRow, row, log, helpers);
}

/* ---- Two truths ---- */
function liveTruths() {
  const { card } = liveShell("🤥 Deux vérités, un mensonge", "Lisez les trois phrases : deux sont vraies, une est fausse. Trouvez le mensonge ! Ensuite, dites trois phrases sur VOTRE Nouvel An et l’autre personne devine.<span class=\"en\"> Two sentences are true, one is a lie. Find it! Then say three sentences about your own New Year.</span>");
  const deck = shuffle(TWO_TRUTHS); let i = 0, score = 0;
  const area = el("div");
  const draw = () => {
    area.innerHTML = "";
    if (i >= deck.length) { area.innerHTML = `<div class="result-big">🎉 ${score}/${deck.length}</div>`; award("truths", score >= 6 ? 3 : score >= 4 ? 2 : 1); return; }
    const s = deck[i]; const o = el("div", { class: "opts col" }); const fb = el("div", { class: "fb" });
    area.appendChild(el("p", {}, `<span class="pill">${i + 1}/${deck.length}</span> Quel est le mensonge ? 🤥`));
    [0, 1, 2].forEach(k => {
      const b = el("button", { class: "opt big-opt" }, s[k]);
      b.addEventListener("click", () => {
        const ok = k === s[3]; if (ok) score++;
        $$(".opt", o).forEach((x, j) => { x.disabled = true; if (j === s[3]) x.classList.add("wrongpick"); else x.classList.add("right"); });
        ok ? SFX.ok() : SFX.no(); fb.className = "fb " + (ok ? "ok" : "no"); fb.textContent = ok ? "✅ Bien vu ! Le mensonge est en rouge." : "❌ Non ! Le mensonge est en rouge, les phrases vraies sont en vert.";
        setTimeout(() => { i++; draw(); }, 2200);
      });
      o.appendChild(b);
    });
    area.append(o, fb);
  };
  const yourTurnT = () => el("div", { class: "card" }, `<h4>🗣️ À vous !</h4><p>Dites trois phrases sur votre Nouvel An à votre professeur. Deux sont vraies, une est fausse !</p><ul><li>Tous les ans, je… / Quand j’étais enfant, je…</li><li>Au dernier Nouvel An, j’ai… / Je n’ai jamais…</li><li>Dans ma famille, on… / Le 31, nous…</li></ul><p><b>Pour deviner :</b> « Je pense que le mensonge, c’est la phrase numéro 2, parce que… »</p>`);
  card.append(area, yourTurnT()); draw();
}

/* ---- Bingo ---- */
function liveBingo() {
  const { card, pills } = liveShell("🎯 Le loto du Nouvel An", "Le professeur (ou l’ordinateur 🔊) lit une DÉFINITION. Vous avez le mot ? Cliquez dessus ! Quatre mots en ligne, en colonne ou en diagonale = LOTO !<span class=\"en\"> Listen to the definition. If you have the word, click it. Four in a row wins!</span>");
  const seen = new Set(), pool = [];
  shuffle(allWords()).forEach(w => { if (!seen.has(w[0]) && pool.length < 24 && isNoun(w) && shortFr(w).length <= 22) { seen.add(w[0]); pool.push(w); } });
  const cardWords = shuffle(pool).slice(0, 16); const called = new Set(); let order = shuffle(pool);
  const grid = el("div", { class: "bingo" });
  cardWords.forEach(w => { const c = el("button", { class: "bingo-cell" }, `<span>${w[0]}</span>${shortFr(w)}`); c._w = w; c.addEventListener("click", () => { c.classList.toggle("marked"); SFX.pop(); }); grid.appendChild(c); });
  const caller = el("div", { class: "caller" }, "📣 Cliquez sur « Tirer un mot » pour commencer !");
  const callBtn = el("button", { class: "btn red" }, "📣 Tirer un mot");
  const reveal = el("button", { class: "btn ghost small" }, "👀 Montrer le mot");
  let cur = null;
  callBtn.addEventListener("click", () => {
    if (!order.length) { caller.textContent = "Tous les mots sont sortis !"; return; }
    cur = order.pop(); called.add(cur); SFX.bell();
    caller.innerHTML = `<span class="pill">${called.size}</span> <b>${cur[3]}</b> `; caller.appendChild(sayBtn(cur[3])); speak(cur[3]);
  });
  reveal.addEventListener("click", () => { if (cur) { caller.innerHTML += ` → <b>${cur[1]}</b> ${cur[0]}`; } });
  const check = el("button", { class: "btn gold" }, "🎉 LOTO !");
  check.addEventListener("click", () => {
    const cells = $$(".bingo-cell", grid); const ok = i => cells[i].classList.contains("marked") && called.has(cells[i]._w);
    const lines = []; for (let r = 0; r < 4; r++) { lines.push([0, 1, 2, 3].map(c => r * 4 + c)); lines.push([0, 1, 2, 3].map(c => c * 4 + r)); }
    lines.push([0, 5, 10, 15], [3, 6, 9, 12]);
    const win = lines.find(l => l.every(ok));
    if (win) { win.forEach(i => cells[i].classList.add("win")); SFX.win(); confetti(60); award("bingo", 3); toast("🎯 LOTO !"); }
    else { SFX.no(); toast("Pas encore ! Vérifiez vos mots…"); }
  });
  pills.appendChild(el("button", { class: "btn ghost small", onclick: liveBingo }, "🔀 Nouvelle carte"));
  const row = el("div", { class: "btn-row" }); row.append(callBtn, reveal, check);
  card.append(caller, row, grid);
}

/* ---- Just a minute ---- */
function liveMinute() {
  const { card } = liveShell("⏱️ Une minute, top chrono !", "Parlez du sujet pendant 60 secondes, sans vous arrêter ! L’autre personne compte les hésitations (« euh… ») et les répétitions. Puis changez de rôle !<span class=\"en\"> Speak for 60 seconds without stopping. The listener counts hesitations and repetitions. Then swap!</span>");
  const sel = el("select", { class: "gap-select" }, MINUTE_TOPICS.map(t => `<option>${t}</option>`).join(""));
  const rnd = el("button", { class: "btn ghost small" }, "🎲 Un sujet au hasard");
  rnd.addEventListener("click", () => { sel.selectedIndex = Math.floor(Math.random() * MINUTE_TOPICS.length); topic.textContent = sel.value; SFX.pop(); });
  const topic = el("h3", { class: "center minute-topic" }, MINUTE_TOPICS[0]);
  sel.addEventListener("change", () => topic.textContent = sel.value);
  const big = el("div", { class: "big-timer huge" }, "60");
  let t = null, s = 60, hes = 0, rep = 0;
  const hp = pill("😶 Hésitations : 0"), rp = pill("🔁 Répétitions : 0");
  const start = el("button", { class: "btn red big" }, "▶ Commencer");
  start.addEventListener("click", () => { clearInterval(t); s = 60; hes = 0; rep = 0; hp.textContent = "😶 Hésitations : 0"; rp.textContent = "🔁 Répétitions : 0"; big.textContent = s; SFX.bell(); t = setInterval(() => { s--; big.textContent = s; if (s <= 10) big.classList.add("hot"); if (s <= 0 || !document.body.contains(big)) { clearInterval(t); big.classList.remove("hot"); if (s <= 0) { big.textContent = "⏰"; SFX.win(); award("minute", hes + rep <= 2 ? 3 : hes + rep <= 5 ? 2 : 1); } } }, 1000); });
  const row = el("div", { class: "btn-row", style: "justify-content:center" });
  row.append(start, el("button", { class: "btn ghost", onclick: () => { hes++; hp.textContent = "😶 Hésitations : " + hes; SFX.no(); } }, "+ 😶 Hésitation"), el("button", { class: "btn ghost", onclick: () => { rep++; rp.textContent = "🔁 Répétitions : " + rep; SFX.no(); } }, "+ 🔁 Répétition"), el("button", { class: "btn ghost", onclick: () => { clearInterval(t); } }, "⏸ Pause"));
  const top = el("div", { class: "btn-row", style: "justify-content:center" }); top.append(sel, rnd);
  const counts = el("div", { class: "btn-row", style: "justify-content:center" }); counts.append(hp, rp);
  card.append(top, topic, big, row, counts);
}

const itIs = g => /^des /.test(g[1]) ? "Ce sont" : "C’est";

/* ---- Les douze coups de minuit ---- */
function gameChimes() {
  state.chimes = state.chimes || {};
  const { card, pills } = gameShell("🔔 Les douze coups de minuit", "Faites sonner minuit ! Répondez aux douze questions autour de l’horloge. À chaque bonne réponse, la cloche sonne.<span class=\"en\"> Answer the twelve questions around the clock. Each correct answer rings the bell.</span>");
  const sp = pill(""), again = el("button", { class: "btn ghost small", onclick: () => { state.chimes = {}; save(); gameChimes(); } }, "↺ Recommencer"); pills.append(sp, again);
  const clock = el("div", { class: "chime-clock" }, `<div class="ch-hand"></div><div class="ch-mid"></div>`), box = el("div", { class: "chime-q" }, "<p>👆 Cliquez sur un chiffre.</p>"), wrap = el("div", { class: "chime-wrap" }); wrap.append(clock, box); card.appendChild(wrap);
  const upd = () => { const n = Object.keys(state.chimes).length, good = Object.values(state.chimes).filter(Boolean).length; sp.textContent = `🔔 ${good}/12`; $(".ch-hand", clock).style.transform = `rotate(${n * 30}deg)`; $(".ch-mid", clock).textContent = n === 12 ? "🎆" : "🕛"; if (n === 12) { const s = good >= 11 ? 3 : good >= 8 ? 2 : 1; award("chimes", s); box.innerHTML = `<div class="result-big">🎆 Il est minuit ! ${good}/12 ${"⭐".repeat(s)}</div><p>Bonne année !</p>`; for (let i = 0; i < 12; i++) tone(164.8, 1.4, "sine", .12, i * .8); } };
  CHIMES.forEach(([q, o, why], i) => { const n = i + 1, a = n * 30 * Math.PI / 180, b = el("button", { class: "ch-n" + (i in state.chimes ? (state.chimes[i] ? " ok" : " no") : ""), type: "button" }, String(n)); b.style.left = 50 + 41 * Math.sin(a) + "%"; b.style.top = 50 - 41 * Math.cos(a) + "%"; b.addEventListener("click", () => {
    if (i in state.chimes) { toast(why); return; } $$(".ch-n", clock).forEach(x => x.classList.toggle("on", x === b)); box.innerHTML = `<p class="q-text">${n}. ${q}</p>`; $(".q-text", box).appendChild(sayBtn(q)); const r = el("div", { class: "opts col" }), fb = el("div", { class: "fb" });
    shuffleOpts(o).forEach(t => { const x = el("button", { class: "opt big-opt" }, t); x.addEventListener("click", () => { const ok = t === o[0]; $$(".opt", r).forEach(y => { y.disabled = true; if (y.textContent === o[0]) y.classList.add("right"); }); if (!ok) { x.classList.add("wrongpick"); SFX.no(); } else tone(164.8, 1.6, "sine", .15); state.chimes[i] = ok; save(); b.classList.remove("on"); b.classList.add(ok ? "ok" : "no"); fb.className = "fb " + (ok ? "ok" : "no"); fb.textContent = (ok ? "🔔 Dong ! " : "❌ Non. ") + why; box.appendChild(infoChips([q + " · " + o[0] + " · " + why])); setTimeout(() => { if (box.isConnected) upd(); }, Object.keys(state.chimes).length === 12 ? 2600 : 0); }); r.appendChild(x); }); box.append(r, fb); }); clock.appendChild(b); });
  upd();
}
/* ---- La boule de minuit : trouver le mot avant qu’elle arrive en bas ---- */
let ballWon = 0, ballPlayed = 0, ballDeck = [];
function gameBall() {
  const { card, pills } = gameShell("🟡 La boule de minuit", "Devinez le mot, lettre par lettre. À chaque erreur, la boule descend. Trouvez le mot avant qu’elle arrive en bas ! La touche E montre aussi É, È et Ê.<span class=\"en\"> Guess the word before the ball lands. The key E also finds É, È and Ê.</span>");
  if (!ballDeck.length) ballDeck = shuffle(BALL_WORDS); const [word, clue] = ballDeck.pop(); let lives = 7; const got = new Set(), sp = pill(`🏆 ${ballWon}/${ballPlayed}`); pills.appendChild(sp);
  const B = bare(word).replace(/Œ/g, "OE"), letter = c => /[A-ZŒ]/.test(bare(c)), has = c => bare(c) === "Œ" ? got.has("O") && got.has("E") : got.has(bare(c));
  const pole = el("div", { class: "pole" }, `<div class="pole-ball"></div><div class="pole-base">🌃</div>`), right = el("div", { class: "ball-right" }), w = el("div", { class: "hang-word" }), keys = el("div", { class: "keys" }), fb = el("div", { class: "result-big" }), info = el("p", {}, `💡 <b>Indice :</b> ${clue} <span class="pill red">❤️ <b class="bl">7</b></span>`); info.appendChild(sayBtn(clue));
  const draw = () => { w.innerHTML = word.split(" ").map(x => `<span>${x.split("").map(c => `<i>${!letter(c) || has(c) ? c : ""}</i>`).join("")}</span>`).join(""); };
  const nice = word.replace("D ARTIFICE", "D’ARTIFICE");
  const end = ok => { ballPlayed++; if (ok) ballWon++; sp.textContent = `🏆 ${ballWon}/${ballPlayed}`; $$(".key", keys).forEach(k => k.disabled = true); fb.innerHTML = (ok ? `🎉 Bravo ! <b>${nice}</b>` : `💥 La boule est arrivée en bas ! C’était : <b>${nice}</b>.`) + "<br>"; ok ? confetti(15) : 0; speak(nice.toLowerCase()); award("ball", Math.min(3, ballWon)); fb.appendChild(el("button", { class: "btn", onclick: gameBall }, "🟡 Mot suivant")); };
  "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").forEach(L => { const k = el("button", { class: "key", type: "button" }, L); k.addEventListener("click", () => { k.disabled = true; got.add(L); if (B.includes(L)) { k.classList.add("hit"); SFX.pop(); draw(); if (B.split("").every(c => !/[A-Z]/.test(c) || got.has(c))) end(true); } else { k.classList.add("miss"); SFX.no(); lives--; $(".bl", info).textContent = lives; $(".pole-ball", pole).style.top = (7 - lives) / 7 * 74 + "%"; if (!lives) end(false); } }); keys.appendChild(k); });
  right.append(info, w, keys, fb); const wrap = el("div", { class: "ball-wrap" }); wrap.append(pole, right); card.appendChild(wrap); draw();
}
/* ---- Les cotillons ---- */
let popped = 0;
const nOpen = () => `🎉 ${popped} ouvert${popped > 1 ? "s" : ""}`;
function gamePoppers() {
  const { card, pills } = gameShell("🎉 Les canons à confettis", "Ouvrez un canon à confettis : il contient une prédiction pour la nouvelle année et un défi à l’oral. Répondez à voix haute !<span class=\"en\"> Pull a party popper: you get a prediction and a speaking challenge.</span>"), cp = pill(nOpen()); pills.appendChild(cp);
  const st = el("div", { class: "poppers" }), out = el("div", { class: "cracker-out" }); let deck = shuffle(POPPERS);
  for (let i = 0; i < 5; i++) { const b = el("button", { class: "popper", type: "button", "aria-label": "Ouvrir" }, "🎉"); b.addEventListener("click", () => { if (!deck.length) deck = shuffle(POPPERS); const [pre, ch] = deck.pop(); b.classList.remove("bang"); void b.offsetWidth; b.classList.add("bang"); tone(120, .2, "square", .1); popped++; cp.textContent = nOpen(); award("poppers", Math.min(3, Math.floor(popped / 3))); out.innerHTML = `<p><b>🔮 Votre prédiction pour ${YEAR} :</b><br>${pre} </p><p><b>🎤 Votre défi :</b><br>${ch} </p>`; const P = $$("p", out); P[0].appendChild(sayBtn(pre)); P[1].appendChild(sayBtn(ch)); out.classList.remove("show"); void out.offsetWidth; out.classList.add("show"); confetti(18); }); st.appendChild(b); }
  card.append(st, out);
}
/* ---- Taxi pour minuit ---- */
function gameTaxi() {
  const { card, pills } = gameShell("🚕 Taxi pour minuit", "Il est 23 h 50 et vous êtes encore dans le taxi ! À chaque bonne réponse, vous vous rapprochez de la fête. Vrai ou faux ?<span class=\"en\"> Each correct answer moves you closer to the party. True or false?</span>"), qs = shuffle(TRUE_FALSE).slice(0, 10); let i = 0, score = 0, lock = false;
  const sp = pill("✅ 0/10"); pills.appendChild(sp); const tr = el("div", { class: "taxi-track" }, `<span class="taxi">🚕</span><span class="party-end">🥳</span>`), q = el("p", { class: "q-text center taxi-q" }), bt = el("div", { class: "tf-btns" }), fb = el("div", { class: "fb center" });
  const show = () => { lock = false; if (i >= 10) { bt.remove(); const s = score >= 9 ? 3 : score >= 7 ? 2 : score >= 5 ? 1 : 0; award("taxi", s); q.innerHTML = `<span class="result-big">${score >= 7 ? "🎉 Vous arrivez juste à temps !" : "🕛 Vous avez raté le compte à rebours !"} ${score}/10 ${"⭐".repeat(s)}</span>`; fb.innerHTML = ""; fb.appendChild(el("button", { class: "btn", onclick: gameTaxi }, "🚕 Repartir")); return; } q.textContent = qs[i][0] + " "; q.appendChild(sayBtn(qs[i][0])); };
  const ans = v => { if (lock || i >= 10) return; lock = true; const ok = qs[i][1] === v; if (ok) { score++; $(".taxi", tr).style.left = score * 8.4 + "%"; SFX.ok(); fb.className = "fb ok center"; fb.textContent = "✅ Exact !"; } else { SFX.no(); fb.className = "fb no center"; fb.textContent = `❌ Non, c’est ${qs[i][1] ? "VRAI" : "FAUX"}.`; } sp.textContent = `✅ ${score}/10`; i++; setTimeout(show, 1200); };
  bt.append(el("button", { class: "btn", onclick: () => ans(true) }, "✅ VRAI"), el("button", { class: "btn red", onclick: () => ans(false) }, "❌ FAUX")); card.append(tr, q, bt, fb); show();
}
/* ---- Les mots feux d’artifice ---- */
let popSet = 0;
function gamePop() {
  const S = POP_SETS[popSet++ % POP_SETS.length], { card, pills } = gameShell("🎆 Les mots feux d’artifice", `Des mots montent dans le ciel ! Cliquez seulement sur les <b>${S.name}</b>. Soyez rapide, mais attention : vous avez trois vies.<span class="en"> Click only the right words. You have three lives.</span>`); let score = 0, lives = 3, run = false, made = 0;
  const sp = pill("🎆 0"), lp = pill("❤️❤️❤️", "red"); pills.append(sp, lp); const sky = el("div", { class: "pop-sky" }), cv = el("canvas", { class: "fw", "aria-hidden": "true" }), go = el("button", { class: "btn red big" }, `▶ Commencer : ${S.name}`), res = el("div", { class: "result-big" }); sky.append(cv, go); card.append(sky, res); const fw = new Fireworks(cv);
  const deck = shuffle([...S.ok.map(x => [x, 1]), ...S.no.map(x => [x, 0])]);
  const end = () => { if (!run) return; run = false; $$(".pop-w", sky).forEach(x => x.remove()); const s = score >= 9 ? 3 : score >= 6 ? 2 : score >= 3 ? 1 : 0; award("pop", s); res.innerHTML = `🎆 ${score}/${S.ok.length} ${"⭐".repeat(s)}<br>`; res.appendChild(el("p", { class: "tiny" }, `Il fallait cliquer sur : ${S.ok.join(", ")}.`)); res.appendChild(el("button", { class: "btn", onclick: gamePop }, "🎆 Catégorie suivante")); };
  const lose = () => { lives--; lp.textContent = "❤️".repeat(Math.max(0, lives)) || "💔"; SFX.no(); if (lives <= 0) end(); };
  const spawn = () => { if (!run || !sky.isConnected) return; if (made >= deck.length) { setTimeout(end, 7200); return; } const [w, ok] = deck[made++], b = el("button", { class: "pop-w", type: "button" }, w); b.style.left = 4 + Math.random() * 62 + "%"; b.style.setProperty("--h", Math.floor(Math.random() * 360)); let hit = false; b.addEventListener("click", () => { if (hit || !run) return; hit = true; const r = sky.getBoundingClientRect(), p = b.getBoundingClientRect(); if (ok) { score++; sp.textContent = "🎆 " + score; fw.fit(); fw.burst({ x: p.left - r.left + p.width / 2, y: p.top - r.top, hue: Math.random() * 360 }); fw.start(); b.remove(); } else { b.classList.add("bad"); lose(); setTimeout(() => b.remove(), 400); } }); b.addEventListener("animationend", e => { if (e.animationName === "rise") b.remove(); }); sky.appendChild(b); setTimeout(spawn, 1500); };
  go.addEventListener("click", () => { go.remove(); run = true; fw.fit(); speak("Cliquez sur les " + S.name); spawn(); });
}
/* ---- En cours : dix secondes ---- */
function liveTen() {
  const { card, pills } = liveShell("⏳ Le défi des dix secondes", "Une personne lit la carte. L’autre a dix secondes pour dire tous les mots. C’est réussi ? Cliquez sur ✅ ou ❌, puis changez de rôle.<span class=\"en\"> One player reads the card; the other has ten seconds to say all the words.</span>"); let deck = [], t = null, s = 10, good = 0, n = 0; const sp = pill("✅ 0/0"); pills.appendChild(sp);
  const q = el("div", { class: "taboo-card" }, `<div class="tb-word">Prêts ?</div>`), big = el("div", { class: "big-timer huge" }, "10"), row = el("div", { class: "btn-row centered" });
  const mark = ok => { if (!n || row.dataset.done === "1") return; row.dataset.done = "1"; clearInterval(t); if (ok) { good++; SFX.win(); } else SFX.no(); sp.textContent = `✅ ${good}/${n}`; if (n >= 5) award("ten", good >= n * .7 ? 3 : good >= n * .4 ? 2 : 1); };
  row.append(el("button", { class: "btn red", onclick: () => { clearInterval(t); if (!deck.length) deck = shuffle(TEN_SEC); const c = deck.pop(), me = ++n; row.dataset.done = "0"; q.innerHTML = `<div class="tb-word sm">${c}</div>`; speak(c); s = 10; big.textContent = s; big.classList.remove("hot"); setTimeout(() => { if (me !== n || row.dataset.done === "1") return; clearInterval(t); t = setInterval(() => { if (!big.isConnected) return clearInterval(t); s--; big.textContent = s; tone(s <= 3 ? 900 : 600, .06, "square", .05); if (s <= 3) big.classList.add("hot"); if (s <= 0) { clearInterval(t); big.textContent = "⏰"; big.classList.remove("hot"); SFX.bell(); } }, 1000); }, 2500); } }, "🃏 Nouvelle carte"), el("button", { class: "btn", onclick: () => mark(true) }, "✅ Réussi !"), el("button", { class: "btn ghost", onclick: () => mark(false) }, "❌ Pas cette fois")); card.append(q, big, row);
}
/* ---- En cours : jeux de rôle ---- */
function liveRoles() {
  const { card, pills } = liveShell("🎭 Les jeux de rôle", "Choisissez qui est A et qui est B. Lisez votre carte, puis improvisez pendant deux minutes. Ensuite, regardez les modèles et rejouez en changeant de rôle.<span class=\"en\"> Read your card, improvise for two minutes, look at the models, then swap roles.</span>"); let i = 0, played = 0; const list = shuffle(ROLE_CARDS), sp = pill(""), area = el("div"); pills.appendChild(sp);
  const draw = () => { const r = list[i % list.length]; sp.textContent = `${i % list.length + 1}/${list.length}`; area.innerHTML = `<h3 class="center">${r.s}</h3><div class="roles"><div class="role ra"><b>🅰️ Personne A</b><p>${r.a}</p></div><div class="role rb"><b>🅱️ Personne B</b><p>${r.b}</p></div></div>`; $$(".role", area).forEach((x, k) => x.appendChild(sayBtn(k ? r.b : r.a))); const m = levelText(r.m); m.classList.add("hidden"); const row = el("div", { class: "btn-row centered" }); row.append(el("button", { class: "btn gold", onclick: () => m.classList.toggle("hidden") }, "👀 Montrer / cacher les modèles (A2 et B1)"), el("button", { class: "btn red", onclick: () => { i++; played++; award("roles", Math.min(3, played)); draw(); } }, "✅ C’est joué : carte suivante ▶")); area.append(row, m); }; card.appendChild(area); draw();
}

function avatarFor(n) { return AVATARS[n] || "🙂"; }
const WHEEL_COLORS = ["#c21d6a", "#4b2fb3", "#b07400", "#0f7f8c", "#7a2ea8", "#2456c7", "#c2452b", "#1b7f53"];
const WHEEL_SEGMENTS = [["Mon réveillon", 0], ["À table !", 1], ["Le monde", 2], ["La chance", 3], ["L’année passée", 4], ["Résolutions", 5]].map(([name, k], i) => ({ name, color: WHEEL_COLORS[i], src: () => DISCUSS[k].qs.map(q => q[0]) })).concat([{ name: "Vous préférez…", color: WHEEL_COLORS[6], src: () => WOULD_RATHER.map(([a, b]) => `Vous préférez ${a} ou ${b} ? Pourquoi ?`) }, { name: "Défi", color: WHEEL_COLORS[7], src: () => POPPERS.map(p => p[1]) }]);
const GAMES = [
  { id: "chimes", icon: "🔔", name: "Les douze coups", sub: "Faire sonner minuit", fn: gameChimes },
  { id: "memory", icon: "🃏", name: "Le memory", sub: "Trouver les paires", fn: gameMemory },
  { id: "scramble", icon: "🔀", name: "Les lettres mélangées", sub: "Retrouver les mots", fn: gameScramble },
  { id: "ball", icon: "🟡", name: "La boule de minuit", sub: "Deviner avant qu’elle arrive", fn: gameBall },
  { id: "speed", icon: "⚡", name: "Contre la montre", sub: "60 secondes, partez !", fn: gameSpeed },
  { id: "search", icon: "🔍", name: "Les mots mêlés", sub: "Trouver 12 mots", fn: gameSearch },
  { id: "sort", icon: "🍽️", name: "Le grand buffet", sub: "Quel plat, quelle ville ?", fn: gameSort },
  { id: "poppers", icon: "🎉", name: "Canons à confettis", sub: "Prédictions et défis", fn: gamePoppers },
  { id: "taxi", icon: "🚕", name: "Taxi pour minuit", sub: "Vrai ou faux ?", fn: gameTaxi },
  { id: "pop", icon: "🎆", name: "Mots feux d’artifice", sub: "Cliquer sur les bons mots", fn: gamePop }
];
const LIVE_GAMES = [
  { id: "quizshow", icon: "🏆", name: "Le grand quiz", sub: "En équipes · 25 questions", fn: liveQuizShow },
  { id: "wheel", icon: "🎡", name: "La roue", sub: "Des questions pour parler", fn: liveWheel },
  { id: "taboo", icon: "🤐", name: "Le Tabou", sub: "Décrire sans dire le mot…", fn: liveTaboo },
  { id: "rather", icon: "🤔", name: "Vous préférez… ?", sub: "Donner son opinion", fn: liveRather },
  { id: "bag", icon: "👜", name: "Le sac mystère", sub: "20 questions", fn: liveBag },
  { id: "truths", icon: "🤥", name: "Deux vérités, un mensonge", sub: "Trouver le mensonge !", fn: liveTruths },
  { id: "bingo", icon: "🎯", name: "Le loto", sub: "Écouter et cocher", fn: liveBingo },
  { id: "minute", icon: "⏱️", name: "Une minute, top chrono !", sub: "Parler pendant 60 secondes", fn: liveMinute },
  { id: "ten", icon: "⏳", name: "Dix secondes !", sub: "Dire cinq choses, vite !", fn: liveTen },
  { id: "roles", icon: "🎭", name: "Les jeux de rôle", sub: "Improviser, puis comparer", fn: liveRoles }
];

function renderSurvey() {
  const s = $("#survey");
  SURVEY_Q.forEach(([q, en], i) => {
    const d = el("div", { class: "survey-q" }, `<div>${q}<span class="en"> ${en}</span></div>`);
    const st = el("div", { class: "stars" });
    for (let n = 1; n <= 5; n++) {
      const b = el("button", { type: "button", "aria-label": n + " étoiles" }, "⭐");
      b.addEventListener("click", () => { state.survey[i] = n; save(); paint(); });
      st.appendChild(b);
    }
    const paint = () => $$("button", st).forEach((b, k) => b.classList.toggle("on", k < (state.survey[i] || 0)));
    paint(); d.appendChild(st); s.appendChild(d);
  });
  $("#comments").value = state.comments || "";
  $("#comments").addEventListener("input", e => { state.comments = e.target.value; save(); });
  $("#learnerName").value = state.name || "";
  $("#learnerName").addEventListener("input", e => { state.name = e.target.value; save(); });
}
const goodIn = id => state.ex[id] ? Object.values(state.ex[id].res).filter(Boolean).length : 0;
function resultsText() {
  const { score, done } = exStats();
  const lines = [];
  lines.push("BONNE ANNÉE ! LE NOUVEL AN AUTOUR DU MONDE · SpeakEasyTisha");
  lines.push("© " + COPY_YEAR + " Tisha Douty · Tous droits réservés");
  lines.push("Apprenant(e) : " + (state.name || "-"));
  lines.push("Date : " + new Date().toLocaleDateString("fr-FR"));
  lines.push("");
  lines.push("GRAMMAIRE");
  GRAMMAR.forEach((u, i) => {
    let s = 0, t = 0, a = 0;
    ["mcq", "gap", "order", "fix"].forEach(k => { const e = state.ex[u.id + "-" + k]; t += u[k].length; if (e) { s += Object.values(e.res).filter(Boolean).length; a += Object.keys(e.res).length; } });
    lines.push(`  ${i + 1}. ${u.title} : ${s}/${t}` + (a < t ? ` (${t - a} à faire)` : ""));
  });
  lines.push("");
  lines.push("QUIZ DE CULTURE : " + goodIn("culture") + "/" + CULTURE_QUIZ.length);
  lines.push(""); lines.push("JEUX");
  GAMES.concat(LIVE_GAMES).forEach(g => lines.push(`  ${g.name} : ${state.stars[g.id] !== undefined ? state.stars[g.id] + " étoile(s)" : "pas encore joué"}`));
  lines.push(""); lines.push("L’EXPÉRIENCE");
  Object.values(CITIES).forEach(h => lines.push(`  ${h.city} (${h.family}) : ${CHAPTERS.filter((c, i) => (state.chapDone || {})[h.key + "-" + i]).length}/${NCH} chapitres`));
  lines.push(`  Passeport du Nouvel An : ${Object.keys(state.passport || {}).length}/${COMPARE_TOPICS.length} tampons`);
  if (state.plan && state.plan.length) { lines.push(""); lines.push("MES RÉSOLUTIONS"); state.plan.forEach(p => lines.push("  - " + p)); }
  lines.push(""); lines.push(`TOTAL : ${score} bonnes réponses · ${done}/${TOTAL_EX} exercices terminés · ${Object.values(state.stars).reduce((a, b) => a + b, 0)} étoiles`);
  lines.push(""); lines.push("SATISFACTION (de 1 à 5)");
  SURVEY_Q.forEach(([q], i) => lines.push(`  ${q} ${state.survey[i] ? state.survey[i] + "/5" : "-"}`));
  lines.push(""); lines.push("COMMENTAIRES : " + (state.comments || "-"));
  return lines.join("\r\n");
}
function renderSummary() {
  const r = $("#resultsSummary"); r.innerHTML = "";
  GRAMMAR.forEach((u, i) => {
    let s = 0, t = 0;
    ["mcq", "gap", "order", "fix"].forEach(k => { const e = state.ex[u.id + "-" + k]; t += u[k].length; if (e) s += Object.values(e.res).filter(Boolean).length; });
    r.appendChild(el("div", { class: "sum-row" }, `<span>${u.icon} ${u.title}</span><b>${s}/${t}</b>`));
  });
  [["🌍 Quiz de culture", "culture", CULTURE_QUIZ]].forEach(([n, id, list]) => r.appendChild(el("div", { class: "sum-row" }, `<span>${n}</span><b>${goodIn(id)}/${list.length}</b>`)));
  Object.values(CITIES).forEach(h => r.appendChild(el("div", { class: "sum-row" }, `<span>${h.flag} ${h.city}</span><b>${CHAPTERS.filter((c, i) => (state.chapDone || {})[h.key + "-" + i]).length}/${NCH} chapitres</b>`)));
  r.appendChild(el("div", { class: "sum-row" }, `<span>🛂 Passeport du Nouvel An</span><b>${Object.keys(state.passport || {}).length}/${COMPARE_TOPICS.length}</b>`));
  r.appendChild(el("div", { class: "sum-row" }, `<span>🎮 Étoiles gagnées</span><b>${Object.values(state.stars).reduce((a, b) => a + b, 0)}</b>`));
}
$("#copyResults").addEventListener("click", () => copyText(resultsText()));
$("#downloadResults").addEventListener("click", () => {
  const blob = new Blob(["\ufeff" + resultsText()], { type: "text/plain;charset=utf-8" });
  const a = el("a", { href: URL.createObjectURL(blob), download: `resultats-nouvel-an-${(state.name || "apprenant").replace(/\s+/g, "-")}.txt` });
  document.body.appendChild(a); a.click(); a.remove();
});
$("#printPage").addEventListener("click", () => window.print());
$("#resetAll").addEventListener("click", () => {
  const box = el("div", { class: "modal" });
  const m = el("div", { class: "modal-box" }, "<h3>♻️ Recommencer toute la leçon ?</h3><p>Vos scores, vos étoiles et vos réponses au questionnaire seront effacés.</p><p class=\"en\">All your scores, stars and survey answers will be deleted.</p>");
  const row = el("div", { class: "btn-row" });
  row.append(el("button", { class: "btn red", onclick: () => { localStorage.removeItem(STORE); location.reload(); } }, "Oui, recommencer"), el("button", { class: "btn ghost", onclick: () => box.remove() }, "Annuler"));
  m.appendChild(row); box.appendChild(m); document.body.appendChild(box);
});

/* ---------- feux d’artifice dans l’en-tête ---------- */
(function heroSky() {
  const cv = $("#heroSky"), fw = new Fireworks(cv), t = $("#skyToggle"); if (CALM) t.checked = false;
  const shot = () => { if (t.checked && !document.hidden && scrollY < 500) { fw.fit(); fw.launch(fw.w * (.06 + Math.random() * .88), fw.h * (.1 + Math.random() * .45), null, true); } };
  setInterval(shot, 1500); setTimeout(shot, 400);
  $(".hero").addEventListener("click", e => { if (e.target.closest("button,input,a")) return; const r = cv.getBoundingClientRect(); fw.fit(); fw.launch(e.clientX - r.left, e.clientY - r.top, null, true); });
})();
$$("[data-year]").forEach(e => { e.textContent = YEAR; });
$$("[data-copy]").forEach(e => { e.textContent = COPY_YEAR; });
$$("[data-guide]").forEach(b => b.addEventListener("click", () => { openTab("culture"); setTimeout(() => $("#guide").scrollIntoView({ behavior: "smooth" }), 250); }));

/* =========================================================
   C’EST PARTI !
   ========================================================= */
state.home = CITIES[state.home] ? state.home : null;
renderVoiceGuide();
renderExperience();
$("#muteToggle").checked = !state.mute;
renderVocabSelect(); renderVocab();
renderCulture();
renderGrammar();
renderDialogues(); renderPhrases(); renderWriting(); renderDiscuss();
renderGameMenu();
renderSurvey();
applyEn();
updateStats();
markInfo($("main"));
