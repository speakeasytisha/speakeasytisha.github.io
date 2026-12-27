/* =========================================================
   Noël de A à Z · SpeakEasyTisha
   script.js — data first, then the interactive engine
   French lesson (help language: English)
   ========================================================= */
"use strict";

/* ---------------------------------------------------------
   1. THE SIX HOMES
   --------------------------------------------------------- */
const GROUPS = [
 { id:"metro", icon:"🏔️", title:"En France métropolitaine", en:"In mainland France (in Europe)" },
 { id:"om", icon:"🌴", title:"En outre-mer", en:"In overseas France. These islands are part of France! (People used to say “les DOM-TOM”.)" },
 { id:"franco", icon:"🌍", title:"Dans la francophonie", en:"In other French-speaking places: not France, but people speak French there." }
];
const HOMES = {
 al:{ key:"al", group:"metro", flag:"🥨", country:"en Alsace", short:"Alsace", family:"La famille Keller", chez:"chez les Keller", city:"Strasbourg, Alsace", house:"🏘️",
   host:{name:"Céline", av:"👩🏻", f:1}, partner:{name:"Marc", av:"👨🏼"}, kids:[{name:"Léa", av:"👧🏼"},{name:"Hugo", av:"👦🏻"}], grandma:{name:"Mamie Josette", av:"👵🏼"},
   guest:{name:"Emily", av:"👱🏻‍♀️", f:1}, cur:"€", summer:false,
   inv:{event:"le réveillon de Noël", subject:"Réveillon de Noël à la maison 🎄", when:"le 24 décembre à 19 h 30", whenShort:"le 24 à 19 h 30", place:"chez nous, à Strasbourg",
        extra:"Au menu : foie gras, dinde aux marrons et bredele faits maison !", extraShort:"Foie gras et bredele ! 🥨"},
   welcome:"Bienvenue à Strasbourg ! Les Keller habitent dans une maison à colombages, tout près de la cathédrale. En décembre, la ville sent le pain d’épices et le vin chaud.",
   welcomeEn:"Welcome to Strasbourg! The Kellers live in a half-timbered house near the cathedral. In December, the city smells of gingerbread and mulled wine.",
   shopLine:"Maman, on peut goûter les bredele ?", eveLine:"Le Père Noël est passé !", morning:"🕗 Il est 8 heures, le 25 décembre. Hier soir, on a dîné très tard, mais les enfants sont déjà debout !",
   dinner:"Le réveillon est servi !", snack:"🥛🍪", shoes:true, left:"La fin de la dinde, des bredele avec le café… et une bonne soupe !", afterBg:"market",
   bake:"🥨 En Alsace, chaque famille a ses recettes de <b>bredele</b> : au beurre, à l’anis, à la cannelle… On les offre dans de jolies boîtes.", bakeEn:"In Alsace, every family has its own bredele recipes. People give them as presents in pretty tins." },
 pr:{ key:"pr", group:"metro", flag:"🫒", country:"en Provence", short:"Provence", family:"La famille Roux", chez:"chez les Roux", city:"Aix-en-Provence, Provence", house:"🏡",
   host:{name:"Magali", av:"👩🏽", f:1}, partner:{name:"Laurent", av:"👨🏻"}, kids:[{name:"Manon", av:"👧🏽"},{name:"Théo", av:"👦🏼"}], grandma:{name:"Mamie Mireille", av:"👵🏻"},
   guest:{name:"James", av:"🧔🏼"}, cur:"€", summer:false,
   inv:{event:"le gros souper", subject:"Le gros souper et les treize desserts ! ⭐", when:"le 24 décembre à 19 heures", whenShort:"le 24 à 19 h", place:"chez nous, à Aix-en-Provence",
        extra:"C’est un repas traditionnel sans viande, avec treize desserts. Viens avec un bon appétit !", extraShort:"Treize desserts ! 😋"},
   welcome:"Bienvenue à Aix-en-Provence ! Les Roux habitent dans un mas, une vieille maison en pierre avec des oliviers. Dans le salon, il y a une grande crèche avec des santons.",
   welcomeEn:"Welcome to Aix-en-Provence! The Rouxs live in a “mas”, an old stone house with olive trees. In the living room, there is a big nativity scene with little clay figures (santons).",
   shopLine:"Papa, on achète un nouveau santon ?", eveLine:"Le Père Noël est passé !", morning:"🕗 Il est 8 heures, le 25 décembre. Il fait froid, mais le soleil brille !",
   dinner:"Le gros souper est servi !", snack:"🥛🍪", shoes:true, left:"Les treize desserts, bien sûr ! La tradition dit qu’ils restent sur la table pendant trois jours.", afterBg:"walk",
   bake:"🫒 En Provence, on prépare la <b>pompe à l’huile</b> (ou gibassié), un pain sucré à l’huile d’olive. On la rompt avec les mains, on ne la coupe pas !", bakeEn:"In Provence, people make “pompe à l’huile”, a sweet olive oil bread. You break it with your hands; you don’t cut it!" },
 gp:{ key:"gp", group:"om", flag:"🌴", country:"en Guadeloupe", short:"Guadeloupe", family:"La famille Célestin", chez:"chez les Célestin", city:"Sainte-Anne, Guadeloupe", house:"🏝️",
   host:{name:"Murielle", av:"👩🏾", f:1}, partner:{name:"Fred", av:"👨🏾"}, kids:[{name:"Naïs", av:"👧🏾"},{name:"Kylian", av:"👦🏾"}], grandma:{name:"Mamie Ginette", av:"👵🏾"},
   guest:{name:"Sarah", av:"👩🏻‍🦰", f:1}, cur:"€", summer:true,
   inv:{event:"le réveillon de Noël", subject:"Noël sous les tropiques 🌴🎶", when:"le 24 décembre à 20 heures", whenShort:"le 24 à 20 h", place:"chez nous, à Sainte-Anne",
        extra:"On va chanter des cantiques, danser et manger du jambon de Noël. Il fait 27 °C : pas besoin de manteau !", extraShort:"Musique, jambon et boudin ! 🥁"},
   welcome:"Bienvenue en Guadeloupe ! Les Célestin habitent dans une case colorée, à cinq minutes de la plage. En décembre, on chante tous les week-ends : ce sont les Chanté Nwèl !",
   welcomeEn:"Welcome to Guadeloupe! The Célestins live in a colourful Creole house, five minutes from the beach. In December, people sing every weekend: these parties are called Chanté Nwèl!",
   shopLine:"Maman, je peux avoir un sorbet coco ?", eveLine:"Le Père Noël est passé !", morning:"⏰ Il est 7 heures, le 25 décembre. Il fait déjà 25 °C et les enfants sont réveillés !",
   dinner:"Le réveillon est servi, sur la terrasse !", snack:"🥥🍪", shoes:false, left:"Du jambon, encore du jambon ! Avec du riz, en salade… et des accras pour l’apéritif.", afterBg:"beach",
   bake:"🌴 En Guadeloupe, on prépare le <b>schrubb</b> : une liqueur de rhum avec des écorces d’orange. Pour les enfants, il y a du blanc-manger coco !", bakeEn:"In Guadeloupe, people make schrubb, a rum liqueur with orange peel. For the children, there is coconut blancmange!" },
 re:{ key:"re", group:"om", flag:"🌋", country:"à La Réunion", short:"La Réunion", family:"La famille Hoarau", chez:"chez les Hoarau", city:"Saint-Gilles, La Réunion", house:"🌺",
   host:{name:"Vanessa", av:"👩🏽", f:1}, partner:{name:"Jean-Luc", av:"👨🏽"}, kids:[{name:"Lucie", av:"👧🏽"},{name:"Mathis", av:"👦🏽"}], grandma:{name:"Mamie Rose", av:"👵🏽"},
   guest:{name:"Daniel", av:"👨🏻"}, cur:"€", summer:true,
   inv:{event:"le repas de Noël", subject:"Noël en été : tu viens ? ☀️", when:"le 25 décembre à midi", whenShort:"le 25 à midi", place:"chez nous, à Saint-Gilles",
        extra:"On va manger un bon cari dans le jardin, puis on ira au lagon. Apporte ton maillot de bain !", extraShort:"Cari, letchis et plage ! 🏖️"},
   welcome:"Bienvenue à La Réunion ! Les Hoarau habitent près du lagon. Ici, décembre, c’est l’été : les flamboyants sont en fleurs, les letchis sont mûrs et il fait 30 °C.",
   welcomeEn:"Welcome to Reunion Island! The Hoaraus live near the lagoon. Here, December is summer: the flame trees are in bloom, the lychees are ripe and it is 30°C.",
   shopLine:"Papa, on achète des letchis ?", eveLine:"Le Père Noël est passé !", morning:"⏰ Il est 6 heures, le 25 décembre. Il fait déjà jour, il fait chaud et les enfants sont debout !",
   dinner:"Le repas est servi, dans le jardin !", snack:"🥤🍪", shoes:false, left:"Le cari est encore meilleur le lendemain ! Et on finit les letchis.", afterBg:"beach",
   bake:"🌺 À La Réunion, on fait un <b>gâteau patate</b> (à la patate douce) et des bûches aux fruits : letchi, mangue, ananas Victoria.", bakeEn:"In Reunion Island, people make sweet potato cake, and Yule logs with fruit: lychee, mango, Victoria pineapple." },
 qc:{ key:"qc", group:"franco", flag:"🍁", country:"au Québec", short:"Québec", family:"La famille Tremblay", chez:"chez les Tremblay", city:"Québec, Canada", house:"🏠",
   host:{name:"Geneviève", av:"👩🏼", f:1}, partner:{name:"Martin", av:"🧔🏻"}, kids:[{name:"Rosalie", av:"👧🏻"},{name:"Félix", av:"👦🏼"}], grandma:{name:"Grand-maman Lise", av:"👵🏼"},
   guest:{name:"Kate", av:"👩🏽‍🦱", f:1}, cur:"$", summer:false,
   inv:{event:"le réveillon de Noël", subject:"Réveillon chez les Tremblay ❄️", when:"le 24 décembre à 21 heures", whenShort:"le 24 à 21 h", place:"chez nous, à Québec",
        extra:"On va manger de la tourtière et ouvrir les cadeaux à minuit. Mets ta tuque et tes mitaines : il fait -15 °C !", extraShort:"Tourtière et cadeaux à minuit ! ❄️"},
   welcome:"Bienvenue à Québec ! Les Tremblay habitent dans une maison en bois, près du Vieux-Québec. Dehors, tout est blanc. Dedans, il y a un feu de foyer et ça sent la tourtière.",
   welcomeEn:"Welcome to Quebec City! The Tremblays live in a wooden house near Old Quebec. Outside, everything is white. Inside, there is a fire and it smells of meat pie.",
   shopLine:"Maman, est-ce qu’on peut boire un chocolat chaud ?", eveLine:"Le Père Noël est passé !", morning:"🕛 Il est minuit ! Au Québec, beaucoup de familles ouvrent les cadeaux pendant le réveillon.",
   dinner:"Le réveillon est servi !", snack:"🥛🍪🥕", shoes:false, left:"De la tourtière avec du ketchup aux fruits, et des sandwichs à la dinde !", afterBg:"mall",
   bake:"🍁 Au Québec, on prépare du <b>sucre à la crème</b>, une petite douceur très sucrée, et on l’offre aux voisins.", bakeEn:"In Quebec, people make “sucre à la crème”, a very sweet fudge, and give it to the neighbours." },
 ci:{ key:"ci", group:"franco", flag:"🐘", country:"en Côte d’Ivoire", short:"Côte d’Ivoire", family:"La famille Kouassi", chez:"chez les Kouassi", city:"Abidjan, Côte d’Ivoire", house:"🏙️",
   host:{name:"Aya", av:"👩🏿", f:1}, partner:{name:"Serge", av:"👨🏿"}, kids:[{name:"Grâce", av:"👧🏿"},{name:"Yann", av:"👦🏿"}], grandma:{name:"Mamie Adjoua", av:"👵🏿"},
   guest:{name:"Michael", av:"👨🏼"}, cur:"F", summer:true,
   inv:{event:"le repas de Noël", subject:"Noël à Abidjan, tu es invité ! 🎉", when:"le 25 décembre à 13 heures", whenShort:"le 25 à 13 h", place:"chez nous, à Abidjan",
        extra:"On va manger du kedjenou et de l’attiéké, et danser avec toute la famille. Les voisins viennent aussi !", extraShort:"Kedjenou, attiéké et musique ! 💃🏿"},
   welcome:"Bienvenue à Abidjan ! Les Kouassi habitent à Cocody, un quartier de la ville. Il fait 30 °C, les rues sont illuminées et la maison est pleine : cousins, oncles, tantes et voisins !",
   welcomeEn:"Welcome to Abidjan! The Kouassis live in Cocody, a district of the city. It is 30°C, the streets are lit up and the house is full: cousins, uncles, aunts and neighbours!",
   shopLine:"Maman, je veux cette belle robe pour Noël !", eveLine:"Le Père Noël est passé !", morning:"⏰ Il est 7 heures, le 25 décembre. Les enfants mettent leurs beaux habits de fête !",
   dinner:"Le repas est servi ! Il y a à manger pour toute la famille et les voisins.", snack:"🥤🍪", shoes:false, left:"Le riz gras et le poulet : on partage les plats avec les voisins !", afterBg:"summer",
   bake:"🐘 En Côte d’Ivoire, on boit du <b>bissap</b>, un jus rouge à la fleur d’hibiscus. En dessert, il y a souvent des fruits… et parfois une bûche.", bakeEn:"In Côte d’Ivoire, people drink bissap, a red hibiscus drink. For dessert, there is often fruit… and sometimes a Yule log." }
};
const HK = Object.keys(HOMES);

const CHAPTERS = [
 {icon:"📩", title:"L’invitation"}, {icon:"🛍️", title:"Les achats"}, {icon:"🎄", title:"La décoration"},
 {icon:"🍪", title:"Les préparatifs"}, {icon:"🌙", title:"Le 24 décembre"}, {icon:"🎅", title:"La nuit du Père Noël"},
 {icon:"🎁", title:"Les cadeaux"}, {icon:"🍽️", title:"Le repas de Noël"}, {icon:"🛋️", title:"Le lendemain"}, {icon:"💌", title:"Merci !"}
];

/* key phrases for the 10 steps [French, English] */
const STEPS = [
 [["Tu veux passer Noël avec nous ?","Do you want to spend Christmas with us?"],["Nous vous invitons pour le réveillon.","We are inviting you for Christmas Eve dinner."],["Avec plaisir ! Qu’est-ce que je peux apporter ?","I’d love to! What can I bring?"],["Je suis désolé(e), je ne peux pas venir.","I’m sorry, I can’t come."],["Merci de répondre avant le 15 décembre.","Please reply before December 15th."]],
 [["Je n’ai pas encore fini mes achats de Noël !","I haven’t finished my Christmas shopping yet!"],["C’est combien, s’il vous plaît ?","How much is it, please?"],["Vous pouvez faire un paquet cadeau ?","Can you gift-wrap it?"],["Je cherche un cadeau pour ma mère.","I’m looking for a present for my mother."],["Je peux payer par carte ?","Can I pay by card?"]],
 [["On décore le sapin ce week-end ?","Shall we decorate the tree this weekend?"],["Tu peux me passer la guirlande ?","Can you pass me the garland?"],["Qui veut mettre l’étoile en haut du sapin ?","Who wants to put the star on top of the tree?"],["Attention, les boules sont fragiles !","Careful, the baubles are fragile!"],["Que c’est beau !","How beautiful!"]],
 [["Tu as écrit ta lettre au Père Noël ?","Have you written your letter to Santa?"],["Ça sent bon la cannelle !","It smells of cinnamon!"],["J’ouvre une case du calendrier de l’Avent.","I open a door of the advent calendar."],["J’envoie mes cartes de vœux.","I’m sending my greeting cards."],["On regarde un film de Noël ce soir ?","Shall we watch a Christmas film tonight?"]],
 [["Bon réveillon !","Have a great Christmas Eve!"],["À quelle heure est la messe de minuit ?","What time is midnight Mass?"],["Les invités arrivent à 20 heures.","The guests arrive at 8 pm."],["Entrez, entrez ! Donnez-moi vos manteaux.","Come in, come in! Give me your coats."],["Au lit, les enfants ! Le Père Noël va passer.","Bedtime, children! Santa is coming."]],
 [["Le Père Noël descend par la cheminée.","Santa comes down the chimney."],["Tu as été sage cette année ?","Have you been good this year?"],["Chut ! Écoute, j’entends un bruit !","Shh! Listen, I can hear a noise!"],["Il dépose les cadeaux au pied du sapin.","He leaves the presents under the tree."],["Son traîneau est tiré par des rennes.","His sleigh is pulled by reindeer."]],
 [["Joyeux Noël ! Tiens, c’est pour toi.","Merry Christmas! Here, this is for you."],["Oh, merci ! Il ne fallait pas !","Oh, thank you! You shouldn’t have!"],["C’est exactement ce que je voulais !","It’s exactly what I wanted!"],["Ça te plaît ?","Do you like it?"],["J’adore ! C’est magnifique !","I love it! It’s beautiful!"]],
 [["À table ! C’est prêt !","Dinner’s ready!"],["Bon appétit !","Enjoy your meal!"],["Tu peux me passer le pain, s’il te plaît ?","Can you pass me the bread, please?"],["C’est délicieux ! J’en reprends un peu.","It’s delicious! I’ll have a little more."],["Santé ! À la tienne !","Cheers!"]],
 [["On mange les restes aujourd’hui.","We’re eating the leftovers today."],["Tu as passé un bon Noël ?","Did you have a good Christmas?"],["Je voudrais échanger ce pull.","I would like to exchange this jumper."],["Allons nous promener !","Let’s go for a walk!"],["Qu’est-ce que tu fais pour le Nouvel An ?","What are you doing for New Year?"]],
 [["Merci pour votre accueil !","Thank you for having us!"],["Nous avons passé une excellente soirée.","We had a wonderful evening."],["Tout était délicieux.","Everything was delicious."],["Merci encore pour le cadeau.","Thank you again for the present."],["Je vous souhaite une bonne année !","I wish you a happy New Year!"]]
];
/* a cultural note for each home, in each of the 10 steps */
const NOTES = {
 al:["En Alsace, on invite souvent la famille pour les <b>dimanches de l’Avent</b> : on allume une bougie chaque dimanche.",
     "Le marché de Noël de Strasbourg existe depuis <b>1570</b>. C’est un des plus anciens d’Europe.",
     "La première mention écrite d’un arbre de Noël à Sélestat, en Alsace, date de <b>1521</b>. On décorait les arbres avec des <b>pommes rouges</b>.",
     "On fait des <b>bredele</b> pendant tout le mois de décembre.",
     "Dans la tradition, le <b>Christkindel</b> apporte les cadeaux et le terrible <b>Hans Trapp</b> fait peur aux enfants !",
     "En France, les enfants mettent leurs <b>chaussures</b> au pied du sapin ou près de la cheminée.",
     "On ouvre les cadeaux le <b>24 au soir</b> ou le <b>25 au matin</b> : chaque famille a sa tradition.",
     "Le <b>foie gras</b> est une spécialité alsacienne. On le mange avec du pain grillé.",
     "Le 26 décembre, la <b>Saint-Étienne</b>, est un jour férié en Alsace et en Moselle, mais pas dans le reste de la France.",
     "En France, on envoie ses <b>vœux</b> pendant tout le mois de janvier."],
 pr:["Le grand repas du 24 s’appelle le <b>gros souper</b>. Mais « gros » ne veut pas dire « riche » : c’est un repas sans viande !",
     "On achète des <b>santons</b> à la foire aux santons. La première foire a eu lieu à Marseille en <b>1803</b>.",
     "Le 4 décembre, à la <b>Sainte-Barbe</b>, on plante du blé dans trois petites assiettes. Le 24, on les met sur la table.",
     "On prépare la <b>crèche</b> avec tous les habitants du village : le berger, le boulanger, la poissonnière…",
     "Sur la table, il y a <b>trois nappes blanches</b>. Après minuit, on place l’enfant Jésus dans la crèche.",
     "Pendant la nuit, les santons « gardent » la maison… et le Père Noël dépose les cadeaux.",
     "On ouvre les cadeaux après la messe de minuit ou le matin du 25.",
     "Les <b>treize desserts</b> représentent Jésus et ses douze apôtres. Il faut goûter à tous les desserts !",
     "Les treize desserts restent sur la table pendant <b>trois jours</b>. En janvier, on va voir une <b>pastorale</b>, une pièce de théâtre sur Noël.",
     "On garde la crèche jusqu’au <b>2 février</b>, à la Chandeleur."],
 gp:["En décembre, les amis vous invitent à un <b>Chanté Nwèl</b>. On arrive, on chante, on mange et on danse !",
     "Au marché, on achète des épices, du rhum et des <b>pois d’Angole</b> pour le repas.",
     "On décore un sapin, mais aussi les palmiers et les balcons !",
     "En octobre ou en novembre, on commence à préparer le <b>schrubb</b> avec des écorces d’orange.",
     "Le 24, beaucoup de familles vont à la <b>messe de minuit</b>, puis elles réveillonnent.",
     "Pas de neige et souvent pas de cheminée : le Père Noël entre par la porte… ou par la fenêtre ouverte !",
     "Le matin du 25, on joue dehors avec les nouveaux jouets : il fait chaud.",
     "Le <b>jambon de Noël</b> est caramélisé avec du sucre et de l’ananas. On le mange avec du <b>riz aux pois d’Angole</b>.",
     "Après Noël, on pense déjà au <b>carnaval</b> : il commence en janvier !",
     "En créole, « merci beaucoup » se dit <b>« mèsi anpil »</b>."],
 re:["À La Réunion, on mange souvent en grande famille, dehors, sous les arbres.",
     "En décembre, on achète des <b>letchis</b> au bord de la route. C’est le fruit de Noël !",
     "Certaines familles décorent une branche de <b>filao</b>, un arbre de l’île.",
     "Le <b>20 décembre</b> est un jour férié : on fête la fin de l’esclavage, abolie en 1848. C’est la <b>Fèt Kaf</b>, avec du maloya.",
     "Après la messe de minuit, on se souhaite un joyeux Noël devant l’église, puis on va manger.",
     "C’est l’été : le Père Noël a très chaud dans son manteau rouge !",
     "Les <b>flamboyants</b> ont des fleurs rouges en décembre : la nature aussi est décorée pour Noël.",
     "Le <b>cari</b> se mange avec du riz, des grains et du <b>rougail</b>, une sauce qui pique.",
     "Le lendemain, on va au <b>lagon</b> ou on pique-nique dans les montagnes.",
     "En créole réunionnais, « merci » s’écrit <b>« mersi »</b> : on le comprend facilement !"],
 qc:["Au Québec, on dit souvent <b>« Joyeuses Fêtes ! »</b> et un <b>courriel</b> pour un e-mail.",
     "Au Québec, on <b>magasine</b> ses cadeaux. Et on va choisir son sapin dans une plantation : c’est l’<b>autocueillette</b>.",
     "Beaucoup de familles décorent l’<b>extérieur</b> de la maison avec des lumières, sous la neige.",
     "Des <b>lutins</b> visitent les maisons la nuit et font des bêtises. Les enfants découvrent la surprise le matin !",
     "Le <b>réveillon</b> commence tard, souvent après la messe de minuit.",
     "Les enfants laissent un verre de <b>lait</b> et un biscuit pour le Père Noël.",
     "Dans beaucoup de familles, on ouvre les cadeaux <b>à minuit</b> ou après la messe.",
     "La <b>tourtière</b> est un pâté à la viande. On la mange avec du ketchup aux fruits.",
     "Le 26, c’est l’<b>Après-Noël</b> (Boxing Day) : il y a beaucoup de soldes dans les magasins.",
     "Au Québec, quand on dit merci, on répond souvent <b>« Bienvenue ! »</b> (= de rien)."],
 ci:["À Abidjan, la porte est ouverte : les cousins et les voisins sont toujours les bienvenus !",
     "On achète de <b>nouveaux vêtements</b> et des jouets pour les enfants.",
     "En décembre, les rues d’Abidjan sont illuminées. Les grands carrefours et le quartier du <b>Plateau</b> brillent !",
     "Les entreprises et les mairies organisent des <b>arbres de Noël</b> : une fête avec des cadeaux pour les enfants.",
     "Le 24 au soir, les églises sont pleines : on chante, on danse et on prie.",
     "Il fait chaud et il n’y a pas de cheminée, mais le Père Noël trouve toujours la maison !",
     "Le matin du 25, les enfants sont très élégants. Beaucoup de familles vont à la <b>messe</b>.",
     "Le <b>kedjenou</b> est un poulet cuit lentement avec des légumes et des épices. On le mange avec de l’<b>attiéké</b>.",
     "On continue la fête avec les amis au <b>maquis</b>, un petit restaurant populaire avec de la musique.",
     "On souhaite les <b>« meilleurs vœux »</b> à toute la famille au téléphone et sur WhatsApp."]
};

const GLOSS = {
 "réveillon":"Christmas Eve dinner", "serions ravis":"would be delighted", "accueillir":"to welcome", "gros souper":"“big supper”: the traditional meal of the 24th",
 "faits maison":"homemade", "Merci de nous répondre":"please reply", "dis-moi":"tell me", "Affectueusement":"with love", "maillot de bain":"swimsuit",
 "cantiques":"carols", "bredele":"little Alsatian biscuits", "attiéké":"cassava couscous", "kedjenou":"slow-cooked spicy chicken", "tourtière":"meat pie", "tuque":"woolly hat (Quebec)", "mitaines":"mittens (Quebec)",
 "cari":"Reunion curry", "lagon":"lagoon", "letchis":"lychees", "voisins":"neighbours", "Tu viens":"are you coming?", "Bises":"kisses (= love)", "Je t’embrasse":"love (at the end of a letter)", "marrons":"chestnuts", "sans viande":"without meat", "appétit":"appetite", "pas besoin":"no need"
};

const MEDIUMS = [
 {id:"post", icon:"📮", name:"Une carte", fly:"✉️", tip:"La carte est plus traditionnelle. On commence par « Cher… » (homme) ou « Chère… » (femme).", en:"A card is more traditional. Start with “Cher” (man) or “Chère” (woman)."},
 {id:"email", icon:"📧", name:"Un e-mail", fly:"📧", tip:"Un e-mail a un objet. On donne tous les détails : le jour, l’heure et le lieu.", en:"An email has a subject line (objet). Give all the details: day, time and place."},
 {id:"sms", icon:"📱", name:"Un SMS / un texto", fly:"💬", tip:"Un SMS est court. On écrit « Bises » ou « Bisous » à la fin pour ses amis.", en:"A text is short. Write “Bises” or “Bisous” (kisses) at the end to friends."},
 {id:"whatsapp", icon:"🟢", name:"WhatsApp", fly:"💚", tip:"C’est familier : on oublie souvent le « ne » (« je peux pas ») et on ajoute des emojis.", en:"It’s informal: people often drop the “ne” and add emojis."},
 {id:"social", icon:"📸", name:"Un message privé", fly:"📲", tip:"Sur Instagram ou Facebook, on écrit « Coucou ! » et on tutoie ses amis.", en:"On Instagram or Facebook, write “Coucou!” (hey!) and use “tu” with friends."}
];

/* ---------- Shopping ---------- */
const IMG = q => "https://www.google.com/search?tbm=isch&q=" + encodeURIComponent(q);
const SHOP_PLACES = {
 al:{ title:"🏰 Le marché de Noël de Strasbourg", bg:"market",
   intro:"Strasbourg s’appelle « la capitale de Noël ». Son marché existe depuis 1570. Il y a des centaines de petits chalets en bois et un très grand sapin sur la place Kléber.",
   en:"Strasbourg calls itself “the capital of Christmas”. Its market dates back to 1570. There are hundreds of little wooden chalets and a very big tree on Place Kléber.",
   spots:[["🛖","Les chalets","On vend des décorations, des bougies et des jouets en bois dans les chalets."],["🍷","Le vin chaud","C’est du vin avec de la cannelle, de l’orange et du sucre. Ça réchauffe !"],["🍪","Les bredele","Ce sont des petits gâteaux de Noël alsaciens. Il y a beaucoup de formes différentes."],["🍞","Le pain d’épices","C’est un gâteau au miel et aux épices. On l’achète souvent en forme de cœur."],["🎄","Le grand sapin","Il mesure environ trente mètres. On le voit de très loin !"],["🥨","Les bretzels","Ils sont salés et délicieux. On les mange dans la rue."]],
   links:[["Marché de Noël de Strasbourg","marché de noël strasbourg"],["Colmar à Noël","colmar noël"],["Les bredele","bredele alsace"]]},
 pr:{ title:"🐑 La foire aux santons", bg:"market",
   intro:"En Provence, on va à la foire aux santons. Les santons sont des petits personnages en argile, peints à la main. Chaque année, on en achète un nouveau pour la crèche.",
   en:"In Provence, people go to the santon fair. Santons are little hand-painted clay figures. Every year, families buy a new one for the nativity scene.",
   spots:[["🐑","Le berger","C’est un santon très connu. Il porte un grand manteau et il a un mouton."],["👼","L’ange Boufareu","C’est l’ange qui souffle dans une trompette pour annoncer la bonne nouvelle."],["🧺","Le marché provençal","On achète des amandes, des figues sèches et des dattes pour les treize desserts."],["🍬","Les calissons","Ce sont des bonbons d’Aix-en-Provence, à l’amande et au melon confit."],["🫒","L’huile d’olive","On l’utilise pour faire la pompe à l’huile, un pain sucré."],["🌾","Le blé de la Sainte-Barbe","On le plante le 4 décembre. S’il est bien vert à Noël, l’année sera bonne !"]],
   links:[["Santons de Provence","santons de provence crèche"],["Foire aux santons, Marseille","foire aux santons marseille"],["Les treize desserts","treize desserts provence"]]},
 gp:{ title:"🌶️ Le marché aux épices", bg:"summer",
   intro:"En Guadeloupe, on prépare Noël au marché. Il fait chaud, les couleurs sont magnifiques et les marchandes portent des robes en madras. On achète tout pour le jambon et le schrubb !",
   en:"In Guadeloupe, people get ready for Christmas at the market. It’s hot, the colours are beautiful and the sellers wear madras dresses. You buy everything for the ham and the schrubb!",
   spots:[["🌶️","Les épices","De la cannelle, de la muscade, des clous de girofle… Tout sent bon !"],["🍊","Les oranges","On garde l’écorce pour faire le schrubb, la liqueur de Noël."],["🍍","L’ananas","On le met sur le jambon de Noël, avec du sucre."],["🫛","Les pois d’Angole","Ce sont des petits pois verts. On les mange avec du riz."],["🥥","Le sorbet coco","La marchande le prépare devant vous. C’est frais et délicieux !"],["🥁","Le tambour ka","Avec ce tambour, on joue du gwoka, la musique traditionnelle de l’île."]],
   links:[["Marché aux épices, Pointe-à-Pitre","marché aux épices pointe-à-pitre"],["Chanté Nwèl en Guadeloupe","chanté nwel guadeloupe"],["Jambon de Noël antillais","jambon de noël antillais ananas"]]},
 re:{ title:"🌺 Au bord de la route, à La Réunion", bg:"summer",
   intro:"À La Réunion, Noël tombe en été. Au bord de la route, on vend des letchis, des mangues et des branches de filao pour faire un arbre de Noël. On porte un chapeau et de la crème solaire !",
   en:"In Reunion Island, Christmas is in summer. Along the road, people sell lychees, mangoes and casuarina branches to make a Christmas tree. You wear a hat and sunscreen!",
   spots:[["🍒","Les letchis","Ce sont des petits fruits rouges, blancs à l’intérieur. C’est le fruit de Noël !"],["🌳","La branche de filao","Le filao ressemble un peu à un pin. On décore une grande branche à la maison."],["🌺","Le flamboyant","C’est un arbre avec des centaines de fleurs rouges en décembre."],["🍍","L’ananas Victoria","Il est petit, très sucré et très parfumé."],["🧴","La crème solaire","Il fait 30 °C : protégez votre peau et buvez de l’eau !"],["🌋","Le volcan","Le Piton de la Fournaise est un des volcans les plus actifs du monde."]],
   links:[["Letchis de La Réunion","letchis la réunion marché"],["Flamboyant en fleurs","flamboyant la réunion décembre"],["Lagon de l’Ermitage","lagon ermitage la réunion"]]},
 qc:{ title:"🌲 La plantation de sapins", bg:"farm",
   intro:"Au Québec, beaucoup de familles vont dans une plantation pour choisir leur sapin. Elles marchent dans la neige, elles coupent l’arbre et elles boivent un chocolat chaud.",
   en:"In Quebec, many families go to a tree farm to choose their tree. They walk in the snow, cut the tree and drink hot chocolate.",
   spots:[["🌲","Les sapins","On marche entre les arbres et on cherche le plus beau."],["🪚","La scie","Avec une scie, on coupe son sapin. C’est l’autocueillette !"],["🛷","Le traîneau","On met le sapin sur le traîneau et on le tire dans la neige."],["🧣","La tuque et les mitaines","Au Québec, un bonnet s’appelle une tuque et des moufles s’appellent des mitaines."],["☕","Le chocolat chaud","Il réchauffe les mains… et le cœur !"],["🚗","Sur le toit de la voiture","On attache le sapin sur le toit et on rentre doucement à la maison."]],
   links:[["Autocueillette de sapins","autocueillette sapin de noël québec"],["Vieux-Québec à Noël","vieux-québec noël neige"],["Maisons décorées au Québec","maison décorée noël québec"]]},
 ci:{ title:"👗 Le grand marché d’Abidjan", bg:"summer",
   intro:"À Abidjan, avant Noël, les marchés et les magasins sont pleins. On cherche des vêtements neufs, des jouets et de quoi préparer un grand repas. On discute le prix avec le sourire !",
   en:"In Abidjan, before Christmas, the markets and shops are full. People look for new clothes, toys and everything for a big meal. You bargain with a smile!",
   spots:[["👗","Les pagnes","Ce sont des tissus aux couleurs vives. La couturière en fait de belles robes."],["🧸","Les jouets","Chaque enfant espère un nouveau jouet pour Noël."],["🍌","Les bananes plantains","On les fait frire pour préparer l’alloco."],["🍗","Le poulet","C’est l’ingrédient principal du kedjenou."],["🌺","Le bissap","C’est une boisson rouge et fraîche, à la fleur d’hibiscus."],["💡","Les illuminations","Le soir, on se promène en famille pour voir les lumières de la ville."]],
   links:[["Illuminations d’Abidjan","abidjan ville lumière noël"],["Tissus en pagne","pagne tissu abidjan marché"],["Attiéké et alloco","attiéké alloco poisson"]]}
};
/* trees: g = "m" / "f"; p = price in euros (converted for each home) */
const T_FIR = [
 {icon:"🌲", name:"Le sapin Nordmann", g:"m", h:"1,80 m", p:45, scale:1, desc:"Il est beau et il ne perd pas ses aiguilles.", pick:"Bon choix ! C’est le sapin le plus populaire."},
 {icon:"🌲", name:"Le grand épicéa", g:"m", h:"2,40 m", p:60, scale:1.25, desc:"Il est plus grand et il sent très bon la forêt.", pick:"Oh là là, c’est le plus grand ! Vous avez de la place dans le salon ?"},
 {icon:"🌲", name:"Le petit sapin en pot", g:"m", h:"1,20 m", p:25, scale:.75, desc:"Il est plus petit et moins cher. Parfait pour un appartement !", pick:"Très bien ! C’est le moins cher, et vous pouvez le replanter."}
];
const TREES = { al:T_FIR, pr:T_FIR, qc:T_FIR,
 gp:[{icon:"🌲", name:"Le sapin naturel", g:"m", h:"1,80 m", p:75, scale:1, desc:"Il arrive en bateau. Il est plus cher, mais il sent très bon.", pick:"Bon choix ! Mais donnez-lui beaucoup d’eau : il fait chaud ici."},
     {icon:"🎄", name:"Le sapin artificiel", g:"m", h:"2,10 m", p:50, scale:1.2, desc:"Il est plus grand et on le garde plusieurs années.", pick:"Très pratique ! C’est le plus grand, et il ne perd pas ses aiguilles."},
     {icon:"🌴", name:"La petite palme décorée", g:"f", h:"1 m", p:20, scale:.8, desc:"Elle est plus petite, moins chère et très originale !", pick:"Quelle bonne idée ! C’est la moins chère et la plus tropicale."}],
 re:[{icon:"🌳", name:"La branche de filao", g:"f", h:"1,80 m", p:5, scale:1, desc:"C’est l’arbre de Noël traditionnel de l’île. Elle est légère et pas chère.", pick:"Bon choix ! C’est la plus traditionnelle."},
     {icon:"🎄", name:"Le sapin artificiel", g:"m", h:"2,10 m", p:50, scale:1.2, desc:"Il est plus grand et on le garde plusieurs années.", pick:"Très pratique ! C’est le plus grand."},
     {icon:"🌲", name:"La branche de cryptomeria", g:"f", h:"1,50 m", p:8, scale:.85, desc:"Elle vient des forêts de montagne et elle sent bon.", pick:"Excellent choix ! Elle sent très bon."}],
 ci:[{icon:"🎄", name:"Le grand sapin artificiel", g:"m", h:"2,10 m", p:60, scale:1.2, desc:"Il est grand et déjà illuminé. Les enfants l’adorent !", pick:"C’est le plus beau du magasin !"},
     {icon:"🎄", name:"Le petit sapin de table", g:"m", h:"60 cm", p:10, scale:.7, desc:"Il est plus petit et moins cher.", pick:"Très mignon ! Et c’est le moins cher."},
     {icon:"🌴", name:"La plante du salon", g:"f", h:"1,50 m", p:18, scale:1, desc:"Elle est naturelle et on la garde toute l’année.", pick:"Bonne idée ! Avec une guirlande, elle sera magnifique."}]
};
const SHOP_ITEMS = [
 ["⭐","une étoile",12],["💡","une guirlande lumineuse",18],["🔴","une boîte de boules",15],["🎁","un cadeau surprise",20],["🧻","du papier cadeau",6],["🎀","du ruban",4],
 ["🍬","des sucres d’orge",3],["👼","un ange",14],["🌿","une couronne",25],["🏷️","des étiquettes",3],["💌","des cartes de vœux",5],["🕯️","des bougies",8]
];

/* ---------- Decorating ---------- */
const DECOS = [
 {e:"🔴", n:"une boule rouge", zone:"tree"}, {e:"🟡", n:"une boule dorée", zone:"tree"}, {e:"🔵", n:"une boule bleue", zone:"tree"},
 {e:"🍬", n:"un sucre d’orge", zone:"tree"}, {e:"🦌", n:"un petit renne", zone:"tree"}, {e:"⭐", n:"l’étoile", zone:"top"},
 {e:"👼", n:"l’ange", zone:"top"}, {e:"🎁", n:"un cadeau", zone:"under"}, {e:"🧦", n:"une chaussette", zone:"fireplace"},
 {e:"🌿", n:"la couronne", zone:"door"}, {e:"🕯️", n:"une bougie", zone:"window"}, {e:"🐈", n:"le chat", zone:"any"}
];
const DECO_TASKS = [
 ["Mettez l’étoile en haut du sapin.","⭐","top"], ["Accrochez une chaussette à la cheminée.","🧦","fireplace"], ["Mettez un cadeau sous le sapin.","🎁","under"],
 ["Accrochez la couronne à la porte.","🌿","door"], ["Mettez une bougie à la fenêtre.","🕯️","window"], ["Accrochez une boule rouge dans le sapin.","🔴","tree"],
 ["Mettez l’ange en haut du sapin.","👼","top"], ["Accrochez un sucre d’orge dans le sapin.","🍬","tree"]
];
const ZONE_NAMES = { top:"en haut du sapin", tree:"dans le sapin", under:"sous le sapin", fireplace:"à la cheminée", door:"à la porte", window:"à la fenêtre" };

const SONGS = {
 al:[["Petit Papa Noël","Tino Rossi","1946","C’est la chanson de Noël française la plus célèbre. Tous les enfants la connaissent !"],
     ["Vive le vent","paroles de Francis Blanche","1948","C’est la version française de « Jingle Bells »."],
     ["Mon beau sapin","chant traditionnel","XIXe siècle","Cette chanson vient d’Allemagne. En allemand, elle s’appelle « O Tannenbaum »."],
     ["Douce nuit","chant traditionnel","1818","C’est « Silent Night » en français. Elle vient d’Autriche."]],
 pr:[["La Marche des Rois","chant provençal","traditionnel","Elle raconte le voyage des Rois mages. Bizet l’a utilisée dans « L’Arlésienne »."],
     ["Minuit, chrétiens","Adolphe Adam","1847","Un chant solennel. En anglais, il s’appelle « O Holy Night »."],
     ["Il est né, le divin enfant","chant traditionnel","XIXe siècle","On le chante souvent à la messe de minuit."],
     ["Trois anges sont venus ce soir","Augusta Holmès","1884","Une chanson douce, écrite par une femme compositrice."]],
 gp:[["Joseph, mon cher fidèle","cantique des Chanté Nwèl","traditionnel","Tout le monde répond au chanteur : c’est facile et très joyeux."],
     ["Michaud veillait","cantique des Chanté Nwèl","traditionnel","L’histoire d’un berger pendant la nuit de Noël. Avec les tambours, tout le monde danse !"],
     ["Allez, mon voisin","cantique des Chanté Nwèl","traditionnel","Une invitation à venir voir l’enfant dans la crèche."],
     ["Oh ! la bonne nouvelle","cantique des Chanté Nwèl","traditionnel","Un chant très vivant pour annoncer Noël."]],
 re:[["Le séga","musique de l’océan Indien","style musical","Un rythme joyeux. À La Réunion, on danse le séga à toutes les fêtes."],
     ["Le maloya","musique traditionnelle réunionnaise","UNESCO, 2009","La musique des esclaves. On l’écoute beaucoup le 20 décembre, pour la Fèt Kaf."],
     ["Petit Papa Noël","Tino Rossi","1946","La chanson parle de neige… mais ici, il fait 30 °C !"],
     ["Noël blanc","adaptation de « White Christmas »","années 1940","À La Réunion, un Noël blanc ? Oui, le blanc du sable !"]],
 qc:[["23 décembre","Beau Dommage","1974","Un grand classique québécois : un enfant raconte ses vacances de Noël."],
     ["Minuit, chrétiens","Adolphe Adam","1847","Un moment très attendu de la messe de minuit au Québec."],
     ["D’où viens-tu, bergère ?","chant traditionnel","traditionnel","Un vieux chant français, encore très populaire au Québec."],
     ["Promenade en traîneau","Roch Voisine","chanson d’hiver","La version française de « Sleigh Ride »."]],
 ci:[["Le zouglou","musique ivoirienne","années 1990","Une musique née à Abidjan, avec des paroles drôles. Le groupe Magic System est célèbre dans le monde entier."],
     ["Le coupé-décalé","musique ivoirienne","années 2000","Une musique très rapide : impossible de rester assis !"],
     ["Petit Papa Noël","Tino Rossi","1946","Les enfants la chantent souvent à l’école."],
     ["Les chorales de Noël","chants d’église","chaque année","Les chorales chantent et dansent à l’église le 24 au soir."]]
};

/* ---------- Getting ready ---------- */
const CARD_GREETINGS = ["Joyeux Noël !","Joyeuses fêtes !","Bonnes fêtes de fin d’année !","Meilleurs vœux !","Joyeux Noël et bonne année !"];
const CARD_MESSAGES = ["Je te souhaite un merveilleux Noël en famille.","Je t’envoie plein de bisous pour Noël !","Je te souhaite du bonheur, de la joie et beaucoup de chocolat !","J’espère te voir bientôt. Passe de belles fêtes !","Je pense bien à toi. Profite bien des vacances !"];
const CARD_PICS = ["🎄","⛄","🦌","🎅","⭐","🔔"];
const RECIPE = {
 ingredients:[["🌾","250 grammes de farine","flour"],["🧈","125 grammes de beurre mou","soft butter"],["🍚","125 grammes de sucre","sugar"],["🥚","quatre jaunes d’œufs","four egg yolks"],["🟤","une cuillère à café de cannelle","a teaspoon of cinnamon"],["🧂","une pincée de sel","a pinch of salt"]],
 steps:["Lavez-vous les mains et sortez tous les ingrédients.","Dans un grand bol, mélangez le beurre et le sucre.","Ajoutez trois jaunes d’œufs, puis la farine, la cannelle et le sel.","Faites une boule et laissez reposer la pâte deux heures au frais.","Étalez la pâte avec un rouleau.","Découpez des étoiles, des cœurs et des sapins.","Dorez les gâteaux avec le dernier jaune d’œuf.","Mettez-les au four à 180 degrés pendant dix minutes."],
 stepsEn:"Wash · mix · add · rest the dough · roll out · cut out · brush · bake"
};
const CANDIES = ["🍬","🍭","❄️","🍫","⭐","🔴","🟢","🍒","⛄","🎀"];
const SWEATER = {
 colors:[["rouge","#c0283a"],["vert","#1f7a4a"],["bleu marine","#22315e"],["blanc","#efe3c8"],["violet","#6b3fa0"]],
 motifs:[["un renne","🦌"],["un bonhomme de neige","⛄"],["le Père Noël","🎅"],["un sapin","🎄"],["un pingouin","🐧"],["un chat","🐱"]],
 patterns:[["des flocons de neige","❄️"],["des étoiles","⭐"],["des sucres d’orge","🍬"],["des cœurs","❤️"],["rien","" ]],
 extras:[["des petites cloches","🔔"],["des pompons","🟡"],["des lumières qui clignotent","💡"],["rien",""]]
};
const CAROLS = [
 { title:"Il est né, le divin enfant", origin:"Chant traditionnel, XIXe siècle", lines:[
   ["Il est né, le divin {enfant},", ["enfant","éléphant","argent"]], ["{Jouez}, hautbois, résonnez, musettes !", ["Jouez","Mangez","Dormez"]],
   ["Il est né, le divin enfant,", null], ["{Chantons} tous son avènement !", ["Chantons","Mangeons","Achetons"]] ]},
 { title:"Mon beau sapin", origin:"Paroles françaises, XIXe siècle", lines:[
   ["Mon beau {sapin}, roi des forêts,", ["sapin","lapin","jardin"]], ["Que j’{aime} ta verdure !", ["aime","achète","écoute"]],
   ["Quand, par l’{hiver}, bois et guérets", ["hiver","été","avion"]], ["Sont dépouillés de leurs attraits,", null], ["Mon beau sapin, roi des {forêts},", ["forêts","maisons","enfants"]], ["Tu gardes ta parure.", null] ]},
 { title:"Douce nuit", origin:"Autriche, 1818", lines:[
   ["Douce {nuit}, sainte nuit !", ["nuit","pluie","amie"]], ["Dans les {cieux}, l’astre luit.", ["cieux","yeux","jeux"]],
   ["Le mystère annoncé s’accomplit.", null], ["Cet enfant sur la paille {endormi},", ["endormi","fini","petit"]], ["C’est l’{amour} infini !", ["amour","humour","tambour"]] ]},
 { title:"Les anges dans nos campagnes", origin:"Chant traditionnel, XVIIIe siècle", lines:[
   ["Les {anges} dans nos campagnes", ["anges","oranges","enfants"]], ["Ont entonné l’hymne des cieux,", null],
   ["Et l’écho de nos {montagnes}", ["montagnes","magasins","manteaux"]], ["Redit ce {chant} mélodieux.", ["chant","champ","chat"]] ]},
 { title:"D’où viens-tu, bergère ?", origin:"Chant traditionnel, très populaire au Québec", lines:[
   ["D’où {viens}-tu, bergère, d’où viens-tu ?", ["viens","vas","veux"]], ["Je viens de l’étable, de m’y {promener} ;", ["promener","laver","coucher"]],
   ["J’ai {vu} un miracle ce soir arrivé.", ["vu","bu","lu"]] ]}
];

/* ---------- December 24th: the tour ---------- */
const EVE_PLACES = {
 al:[
  {icon:"🏠", name:"Le réveillon chez les Keller", bg:"night-in", chars:[["👩🏻","À table ! Le foie gras est prêt !"],["👨🏼","J’ouvre le champagne !"],["👵🏼","Hugo, ne mange pas tous les bredele !"]],
   text:"Le 24 décembre au soir, c’est le réveillon. Toute la famille est autour de la table. On mange du foie gras, du saumon fumé et une dinde aux marrons. Le repas dure longtemps, parfois jusqu’à minuit !",
   en:"The evening of December 24th is the réveillon. The whole family sits around the table: foie gras, smoked salmon and turkey with chestnuts. The meal lasts a long time, sometimes until midnight!"},
  {icon:"⛪", name:"La cathédrale", bg:"church", chars:[["👵🏼","Dépêchez-vous, la messe commence !"],["👧🏼","Regardez la grande crèche !"]],
   text:"Certaines familles vont à la messe de Noël à la cathédrale de Strasbourg. Il y a des bougies, un grand orgue et une crèche. D’autres familles ne sont pas religieuses, mais elles aiment aussi écouter les chants.",
   en:"Some families go to Christmas Mass at Strasbourg cathedral. There are candles, a great organ and a nativity scene. Other families are not religious, but they also enjoy listening to the carols."},
  {icon:"👼", name:"Le Christkindel et Hans Trapp", bg:"night-out", chars:[["👦🏻","J’ai été sage, je vous promets !"],["👨🏼","Alors Hans Trapp ne viendra pas !"]],
   text:"Dans la tradition alsacienne, le Christkindel, une jeune fille en blanc avec une couronne de bougies, apporte des cadeaux aux enfants sages. Hans Trapp, un homme avec une grande barbe noire, fait peur aux autres !",
   en:"In Alsatian tradition, the Christkindel, a young girl in white with a crown of candles, brings presents to good children. Hans Trapp, a man with a big black beard, scares the others!"}],
 pr:[
  {icon:"🏠", name:"Le gros souper chez les Roux", bg:"night-in", chars:[["👩🏽","J’ai mis les trois nappes blanches."],["👦🏼","Il y a vraiment treize desserts ?"],["👵🏻","Oui, et il faut goûter à tout !"]],
   text:"Le 24 au soir, on mange le gros souper. Sur la table, il y a trois nappes blanches, trois bougies et le blé de la Sainte-Barbe. On mange du poisson et des légumes, mais pas de viande. Ensuite, il y a les treize desserts !",
   en:"On the evening of the 24th, people eat the “gros souper”. On the table there are three white tablecloths, three candles and the Saint Barbara’s wheat. They eat fish and vegetables, but no meat. Then come the thirteen desserts!"},
  {icon:"⛪", name:"La messe de minuit", bg:"church", chars:[["👵🏻","Écoutez, ils chantent en provençal !"],["👧🏽","Oh, un vrai mouton dans l’église !"]],
   text:"Dans certains villages, des bergers viennent à la messe de minuit avec un agneau. Il y a de la musique, des costumes et des chants en provençal.",
   en:"In some villages, shepherds come to midnight Mass with a lamb. There is music, there are costumes and there are carols in Provençal."},
  {icon:"🐑", name:"La crèche", bg:"night-in", chars:[["👧🏽","Je peux mettre l’enfant Jésus dans la crèche ?"],["👨🏻","Oui, il est presque minuit !"]],
   text:"La crèche provençale représente tout un village : le boulanger, le pêcheur, la marchande de poisson, le berger… À minuit, le plus jeune de la famille place l’enfant Jésus dans la crèche.",
   en:"The Provençal nativity scene shows a whole village: the baker, the fisherman, the fish seller, the shepherd… At midnight, the youngest in the family places baby Jesus in the crib."}],
 gp:[
  {icon:"🥁", name:"Le Chanté Nwèl", bg:"night-out", chars:[["👨🏾","Tout le monde connaît le refrain ?"],["👵🏾","Bien sûr ! Je chante depuis soixante ans !"],["👧🏾","Et moi, je joue du tambour !"]],
   text:"Pendant tout le mois de décembre, les voisins et les amis se réunissent pour chanter des cantiques de Noël. Ce sont les Chanté Nwèl. Il y a des tambours, on danse et on mange des accras et du boudin.",
   en:"All through December, neighbours and friends get together to sing Christmas carols. These are the Chanté Nwèl. There are drums, people dance and eat cod fritters and black pudding."},
  {icon:"⛪", name:"La messe de minuit", bg:"church", chars:[["👩🏾","L’église est déjà pleine !"],["👦🏾","Il fait chaud, maman !"]],
   text:"Le soir du 24, beaucoup de familles vont à la messe de minuit. Tout le monde est très élégant. Après la messe, on rentre à la maison pour réveillonner.",
   en:"On the evening of the 24th, many families go to midnight Mass. Everybody is very elegant. After Mass, they go home for the Christmas Eve feast."},
  {icon:"🏠", name:"Le réveillon chez les Célestin", bg:"night-in", chars:[["👩🏾","Le jambon de Noël est prêt !"],["👨🏾","Un petit verre de schrubb ?"]],
   text:"Sur la table, il y a du boudin créole, du jambon caramélisé à l’ananas, du riz aux pois d’Angole et des gratins. Après le repas, on met de la musique et on danse jusqu’au matin !",
   en:"On the table there is Creole black pudding, ham caramelised with pineapple, rice with pigeon peas and gratins. After the meal, they put on music and dance until morning!"}],
 re:[
  {icon:"⛪", name:"La messe de minuit", bg:"church", chars:[["👵🏽","Joyeux Noël à tous !"],["👧🏽","Regardez, la crèche a des fleurs de flamboyant !"]],
   text:"Le soir du 24, beaucoup de Réunionnais vont à la messe de minuit. Après la messe, on discute devant l’église et on se souhaite un joyeux Noël. Ensuite, tout le monde rentre manger.",
   en:"On the evening of the 24th, many people in Reunion go to midnight Mass. After Mass, they chat in front of the church and wish each other a merry Christmas. Then everyone goes home to eat."},
  {icon:"🏠", name:"Le réveillon chez les Hoarau", bg:"night-in", chars:[["👩🏽","Goûtez les samoussas !"],["👨🏽","Attention, le piment est très fort !"],["👦🏽","Moi, je mange des letchis !"]],
   text:"Pour l’apéritif, il y a des samoussas, des bouchons et du rhum arrangé. Ensuite, on mange un cari avec du riz, des lentilles et du rougail. En dessert, il y a des letchis, des mangues et une bûche.",
   en:"With the drinks there are samosas, steamed dumplings and infused rum. Then people eat a curry with rice, lentils and spicy chutney. For dessert, there are lychees, mangoes and a Yule log."},
  {icon:"🏖️", name:"Le lagon", bg:"beach", chars:[["👨🏽","L’eau est à 28 degrés !"],["👧🏽","Le Père Noël arrive en pirogue ?"]],
   text:"À La Réunion, c’est l’été ! Pendant les fêtes, les familles se retrouvent au bord du lagon. On nage, on pique-nique et on se repose à l’ombre des filaos.",
   en:"In Reunion Island, it’s summer! During the holidays, families meet by the lagoon. They swim, have a picnic and rest in the shade of the casuarina trees."}],
 qc:[
  {icon:"⛪", name:"La messe de minuit", bg:"church", chars:[["👵🏼","J’adore quand on chante « Minuit, chrétiens » !"],["🧔🏻","Mets ta tuque, il fait froid !"]],
   text:"Au Québec, la messe de Noël est une vieille tradition. L’église est souvent pleine le 24 au soir. Tout le monde attend le grand chant : « Minuit, chrétiens ».",
   en:"In Quebec, Christmas Mass is an old tradition. The church is often full on the evening of the 24th. Everyone waits for the big carol, “Minuit, chrétiens” (O Holy Night)."},
  {icon:"🏠", name:"Le réveillon chez les Tremblay", bg:"night-in", chars:[["👩🏼","La tourtière est chaude !"],["👦🏼","On ouvre les cadeaux maintenant ?"],["👵🏼","Attends minuit, mon petit loup !"]],
   text:"Après la messe, c’est le réveillon. On mange de la tourtière, du ragoût de boulettes, de la dinde avec des atocas et une bûche. On ouvre les cadeaux et on danse. La fête finit très tard !",
   en:"After Mass comes the réveillon. People eat meat pie, meatball stew, turkey with cranberries and a Yule log. They open the presents and dance. The party ends very late!"},
  {icon:"🧝", name:"Les lutins farceurs", bg:"night-in", chars:[["👧🏻","Les lutins ont mis du papier de toilette dans le sapin !"],["🧔🏻","Oh non, encore une bêtise !"]],
   text:"En décembre, des petits lutins habitent dans les maisons québécoises. La nuit, ils font des bêtises. Le 24, ils repartent au pôle Nord avec le Père Noël.",
   en:"In December, little elves live in Quebec homes. At night, they play tricks. On the 24th, they go back to the North Pole with Santa."}],
 ci:[
  {icon:"⛪", name:"La veillée à l’église", bg:"church", chars:[["👩🏿","La chorale est magnifique !"],["👧🏿","J’ai mis ma nouvelle robe !"]],
   text:"Le 24 au soir, les églises d’Abidjan sont pleines. Les chorales chantent, les gens dansent et applaudissent. Tout le monde porte ses plus beaux habits.",
   en:"On the evening of the 24th, the churches of Abidjan are full. The choirs sing, people dance and clap. Everybody wears their best clothes."},
  {icon:"💡", name:"Les lumières d’Abidjan", bg:"night-out", chars:[["👦🏿","Regarde, papa, le pont brille !"],["👨🏿","C’est la ville lumière !"]],
   text:"En décembre, on installe des milliers de lumières dans les rues d’Abidjan. Le soir, les familles se promènent au Plateau, prennent des photos et mangent une glace.",
   en:"In December, thousands of lights are put up in the streets of Abidjan. In the evening, families walk around Le Plateau, take photos and eat ice cream."},
  {icon:"🎶", name:"Le maquis", bg:"pub", chars:[["👨🏿","Un poisson braisé et de l’alloco, s’il vous plaît !"],["👩🏿","Et deux jus de bissap bien frais !"]],
   text:"Un maquis est un petit restaurant populaire, souvent en plein air. Le soir de Noël, on y retrouve ses amis. On mange du poisson ou du poulet braisé, on écoute de la musique et on danse.",
   en:"A “maquis” is a small, popular restaurant, often in the open air. On Christmas night, people meet their friends there. They eat grilled fish or chicken, listen to music and dance."}]
};
const SANTA_PLACE = {icon:"🎅", name:"Le pôle Nord", bg:"pole", chars:[["🎅","Ho ho ho ! Quelle grande nuit !"],["🧝","Le traîneau est prêt, Père Noël !"],["🦌","Nous sommes prêts à partir !"]],
  text:"Au pôle Nord, le 24 décembre est le jour le plus important de l’année. Les lutins emballent les derniers cadeaux, le Père Noël vérifie sa liste et les rennes se préparent.",
  en:"At the North Pole, December 24th is the most important day of the year. The elves wrap the last presents, Santa checks his list and the reindeer get ready."};
const SANTA_SCHEDULE = [
 ["7 h","___ la liste des enfants sages.",["Vérifier","Manger","Boire"]],
 ["10 h","___ les derniers cadeaux avec les lutins.",["Emballer","Dormir","Chanter"]],
 ["14 h","___ le traîneau avec tous les paquets.",["Remplir","Porter","Lire"]],
 ["16 h","___ à manger aux rennes : des carottes !",["Donner","Acheter","Boire"]],
 ["17 h","___ le manteau rouge et les bottes noires.",["Mettre","Écrire","Ouvrir"]],
 ["18 h","___ du pôle Nord. Ho ho ho !",["Partir","Rester","Finir"]]
];

/* ---------- Presents ---------- */
const GIFTS = [
 {from:"Mamie", e:"🧣", n:"une écharpe tricotée à la main", en:"a hand-knitted scarf",
  r:[["Oh, elle est magnifique ! Merci, Mamie !",1],["Elle est un peu moche, non ?",0],["J’ai déjà une écharpe.",0]]},
 {from:"le Père Noël", e:"🚲", n:"un nouveau vélo", en:"a new bike",
  r:[["Génial ! C’est exactement ce que je voulais !",1],["C’est tout ?",0],["Je voulais un vélo rouge.",0]]},
 {from:"votre sœur", e:"📚", n:"un livre sur Paris", en:"a book about Paris",
  r:[["Comme c’est gentil ! Tu sais que j’adore Paris !",1],["Un livre ? C’est nul !",0],["Je n’aime pas lire.",0]]},
 {from:"un collègue", e:"☕", n:"une tasse rigolote", en:"a funny mug",
  r:[["Ha ha, j’adore ! Elle est parfaite pour mon café !",1],["Qui a acheté ça ?",0],["Je ne bois pas de café.",0]]},
 {from:"Papa", e:"🧦", n:"des chaussettes… encore !", en:"socks… again!",
  r:[["Des chaussettes ! Merci, Papa, c’est toujours utile !",1],["Encore des chaussettes ?",0],["Je vais les donner au chien.",0]]},
 {from:"votre meilleur ami", e:"🎫", n:"deux places de concert", en:"two concert tickets",
  r:[["Oh, il ne fallait pas ! On y va ensemble ?",1],["Seulement deux ?",0],["C’était cher ?",0]]}
];

/* ---------- The meal [icon, with "le/la", English, description, with "du/de la"] ---------- */
const DISHES = {
 al:[["🦆","le foie gras","foie gras","On le mange en entrée, avec du pain grillé et de la confiture de figues.","du foie gras"],
     ["🐟","le saumon fumé","smoked salmon","On le sert froid, avec de la crème et du citron.","du saumon fumé"],
     ["🦃","la dinde aux marrons","turkey with chestnuts","C’est le plat principal. Elle cuit au four pendant des heures.","de la dinde aux marrons"],
     ["🥬","le chou rouge","red cabbage","Il cuit doucement avec des pommes.","du chou rouge"],
     ["🧀","le munster","Munster cheese","C’est un fromage alsacien. Il sent très fort, mais il est doux !","du munster"],
     ["🍞","le pain d’épices","gingerbread","Il est fait avec du miel, de la cannelle et du gingembre.","du pain d’épices"],
     ["🪵","la bûche de Noël","Yule log","C’est un gâteau roulé en forme de morceau de bois.","de la bûche"],
     ["🍪","les bredele","little Christmas biscuits","Des petits gâteaux secs, à manger avec le café.","des bredele"],
     ["🍷","le vin blanc d’Alsace","white wine from Alsace","Un riesling ou un gewurztraminer, servi bien frais.","du vin blanc"]],
 pr:[["🐟","la morue","salt cod","Un poisson salé, servi avec des légumes et de l’ail.","de la morue"],
     ["🐌","les escargots","snails","Une entrée traditionnelle dans certaines familles.","des escargots"],
     ["🥬","le gratin de cardons","cardoon gratin","Le cardon est un légume d’hiver. Il ressemble au céleri.","du gratin de cardons"],
     ["🥣","la soupe à l’ail","garlic soup","Une soupe simple, avec de l’ail et de l’huile d’olive.","de la soupe à l’ail"],
     ["🫓","la pompe à l’huile","sweet olive oil bread","Un pain sucré. On le rompt avec les mains.","de la pompe à l’huile"],
     ["🍫","le nougat noir et blanc","black and white nougat","Un bonbon au miel et aux amandes. Il y a le noir et le blanc.","du nougat"],
     ["🌰","les quatre mendiants","dried fruit and nuts","Des figues, des raisins, des amandes et des noix.","des mendiants"],
     ["🍬","les calissons","calissons (almond sweets)","La spécialité d’Aix-en-Provence, à l’amande et au melon.","des calissons"],
     ["🍊","les mandarines","tangerines","Des fruits frais et sucrés pour finir le repas.","des mandarines"]],
 gp:[["🧆","les accras de morue","cod fritters","Des petits beignets de poisson, bien chauds et un peu pimentés.","des accras"],
     ["🌭","le boudin créole","Creole black pudding","Une saucisse noire aux épices. On la mange très chaude.","du boudin"],
     ["🍖","le jambon de Noël","Christmas ham","Il est caramélisé au four avec du sucre et de l’ananas.","du jambon"],
     ["🍚","le riz aux pois d’Angole","rice with pigeon peas","Du riz avec des petits pois verts. Le classique de Noël !","du riz aux pois d’Angole"],
     ["🍲","le ragoût de porc","pork stew","De la viande qui cuit longtemps avec des herbes et des épices.","du ragoût de porc"],
     ["🥔","l’igname","yam","Un gros légume blanc. Il ressemble à une pomme de terre.","de l’igname"],
     ["🥥","le blanc-manger coco","coconut blancmange","Un dessert blanc et frais, au lait de coco.","du blanc-manger"],
     ["🍊","le schrubb","schrubb (orange rum liqueur)","La liqueur de Noël : du rhum, des écorces d’orange et des épices.","du schrubb"],
     ["🍍","l’ananas","pineapple","Un fruit sucré, parfait après un grand repas.","de l’ananas"]],
 re:[["🥟","les samoussas","samosas","Des petits triangles frits, au poulet, au poisson ou au fromage.","des samoussas"],
     ["🍗","le cari de volaille","poultry curry","Un plat avec des oignons, des tomates, de l’ail et du curcuma.","du cari"],
     ["🦞","le cari de langouste","spiny lobster curry","Le cari des grandes fêtes !","du cari de langouste"],
     ["🍚","le riz","rice","À La Réunion, il y a du riz à tous les repas.","du riz"],
     ["🫘","les lentilles de Cilaos","Cilaos lentils","Des petites lentilles cultivées dans la montagne.","des lentilles"],
     ["🌶️","le rougail","spicy chutney","Une sauce froide avec des tomates, du gingembre et du piment.","du rougail"],
     ["🍒","les letchis","lychees","Le fruit de Noël ! On enlève la peau rouge avec les doigts.","des letchis"],
     ["🥭","la mangue José","José mango","Un fruit très sucré et très juteux.","de la mangue"],
     ["🍹","le rhum arrangé","infused rum","Du rhum avec des fruits, de la vanille et des épices. Pour les adultes !","du rhum arrangé"]],
 qc:[["🥧","la tourtière","meat pie","Un pâté à la viande avec des épices. C’est le plat le plus typique !","de la tourtière"],
     ["🍲","le ragoût de boulettes","meatball stew","Des boulettes de viande dans une sauce brune.","du ragoût"],
     ["🦃","la dinde farcie","stuffed turkey","Une grosse dinde rôtie au four pendant des heures.","de la dinde"],
     ["🍒","la sauce aux atocas","cranberry sauce","Au Québec, on dit « atoca » ou « canneberge ».","de la sauce aux atocas"],
     ["🥔","la purée","mashed potatoes","Des pommes de terre écrasées avec du beurre et du lait.","de la purée"],
     ["🍅","le ketchup aux fruits","fruit ketchup","Une sauce maison sucrée-salée. On la mange avec la tourtière.","du ketchup aux fruits"],
     ["🪵","la bûche de Noël","Yule log","Un gâteau roulé, au chocolat ou à l’érable.","de la bûche"],
     ["🍬","le sucre à la crème","Quebec fudge","Un petit carré très, très sucré !","du sucre à la crème"],
     ["🥛","le lait de poule","eggnog","Une boisson avec du lait, des œufs, du sucre et de la muscade.","du lait de poule"]],
 ci:[["🍗","le kedjenou","slow-cooked spicy chicken","Du poulet qui cuit très lentement avec des tomates et du piment.","du kedjenou"],
     ["🥣","l’attiéké","cassava couscous","Une semoule de manioc, très légère. C’est la spécialité du pays !","de l’attiéké"],
     ["🐟","le poisson braisé","grilled fish","Un poisson entier, cuit au feu de bois.","du poisson braisé"],
     ["🍌","l’alloco","fried plantain","Des bananes plantains frites, un peu sucrées.","de l’alloco"],
     ["🍚","le riz gras","rice cooked in tomato and meat sauce","Du riz rouge, cuit avec de la viande, des tomates et des légumes.","du riz gras"],
     ["🫓","le foutou","pounded plantain and cassava","Une pâte de banane et de manioc. On la mange avec une sauce.","du foutou"],
     ["🌺","le jus de bissap","hibiscus drink","Une boisson rouge, sucrée et bien fraîche.","du bissap"],
     ["🍍","l’ananas","pineapple","La Côte d’Ivoire produit de délicieux ananas.","de l’ananas"],
     ["🪵","la bûche de Noël","Yule log","Ce dessert français devient populaire à Abidjan.","de la bûche"]]
};
const TOASTS = { al:"Levons nos verres ! À la famille, à l’amitié et à ce beau Noël ! Santé !", pr:"À la nôtre ! Que l’année prochaine soit belle pour tout le monde ! Santé !", gp:"Levons nos verres ! À la famille, à la musique et à la vie ! Santé, et joyeux Noël !",
 re:"À la vôtre ! À la famille, au soleil et aux letchis ! Joyeux Noël à tous !", qc:"Santé, tout le monde ! À Grand-maman, à la famille et à l’hiver ! Joyeuses Fêtes !", ci:"Santé et bonheur à toute la famille ! Merci d’être là. Joyeux Noël !" };

/* ---------- The day after ---------- */
const AFTER = {
 al:{ title:"🎄 Le 26 décembre : la Saint-Étienne", text:"En Alsace et en Moselle, le 26 décembre est un jour férié. On ne travaille pas. On mange les restes, on se promène et on rend visite à la famille.",
   en:"In Alsace and Moselle, December 26th is a public holiday. People don’t work. They eat the leftovers, go for a walk and visit family.", other:"👴🏻",
   turns:[["Bonjour ! Vous avez passé un bon Noël ?",["Oui, excellent, merci ! Et vous ?","Oui, je passe bon Noël hier.","Noël est fini moi."]],
          ["Vous ne travaillez pas aujourd’hui ?",["Non, c’est férié en Alsace !","Non, je ne travaille hier.","Oui, je suis travail."]],
          ["Qu’est-ce que vous allez faire ?",["Nous allons nous promener en ville.","Nous allons promené.","Nous aller en ville demain hier."]],
          ["Alors, bonne promenade !",["Merci, bonne journée à vous !","Oui, moi aussi promenade.","Merci, bonne nuit !"]]]},
 pr:{ title:"🚶 Le 26 décembre : une promenade au soleil", text:"En Provence, le 26 décembre est un jour normal. Mais beaucoup de gens sont en vacances. On se promène dans les collines et on finit les treize desserts.",
   en:"In Provence, December 26th is a normal day. But many people are on holiday. They walk in the hills and finish the thirteen desserts.", other:"👩🏻‍🦳",
   turns:[["Bonjour ! Alors, ce gros souper ?",["C’était délicieux ! J’ai goûté aux treize desserts.","C’est délicieux hier.","J’ai goûter treize dessert."]],
          ["Quel dessert avez-vous préféré ?",["J’ai préféré les calissons.","Je préfère le calissons hier.","Mon dessert a préféré calisson."]],
          ["Vous avez acheté un santon ?",["Oui, j’en ai acheté un : le berger !","Oui, j’ai acheter le berger.","Oui, je suis un santon."]],
          ["Bonne fin d’année !",["Merci, à vous aussi !","Merci, je suis bien.","Oui, la fin."]]]},
 gp:{ title:"🏖️ Le 26 décembre : à la plage", text:"En Guadeloupe, après Noël, on se repose à la plage. On apporte les restes de jambon dans une glacière. Et on parle déjà du carnaval !",
   en:"In Guadeloupe, after Christmas, people relax at the beach. They bring the leftover ham in a cool box. And they are already talking about Carnival!", other:"👨🏾‍🦱",
   turns:[["Salut ! Tu as bien dansé hier soir ?",["Oui, j’ai dansé jusqu’à trois heures du matin !","Oui, je danse hier.","Oui, je suis dansé."]],
          ["Tu viens te baigner ?",["Avec plaisir ! L’eau est bonne ?","Oui, je baigner.","Oui, je suis venu demain."]],
          ["Tu veux un sandwich au jambon ?",["Oui, merci, j’ai très faim !","Oui, je suis faim.","Oui, je veux le faim."]],
          ["On se voit au carnaval ?",["Bien sûr ! J’ai hâte !","Oui, on se voir.","Oui, c’était bien demain."]]]},
 re:{ title:"🧺 Le 26 décembre : un pique-nique", text:"À La Réunion, on adore les pique-niques. Le lendemain de Noël, on apporte une grande marmite de cari au bord du lagon ou dans la montagne.",
   en:"In Reunion Island, people love picnics. The day after Christmas, they bring a big pot of curry to the lagoon or to the mountains.", other:"👩🏽‍🦱",
   turns:[["Bonjour ! C’est votre premier Noël en été ?",["Oui, et j’adore ! Il fait très chaud.","Oui, je suis très chaud été.","Oui, il est chaud Noël."]],
          ["Vous avez déjà goûté les letchis ?",["Oui, j’en ai mangé beaucoup !","Oui, je mange letchis hier.","Oui, j’ai mangé beaucoup le letchi."]],
          ["Vous voulez un peu de cari ?",["Volontiers ! Mais sans piment, s’il vous plaît.","Oui, je veux piment non.","Oui, donne cari."]],
          ["Demain, je monte au volcan. Vous venez ?",["Quelle bonne idée ! À quelle heure ?","Oui, je venir demain.","Oui, j’ai allé au volcan."]]]},
 qc:{ title:"🛍️ Le 26 décembre : l’Après-Noël", text:"Au Québec, le 26 décembre, c’est l’Après-Noël, ou « Boxing Day ». Il y a beaucoup de soldes. Les gens vont magasiner ou échanger un cadeau. D’autres vont patiner !",
   en:"In Quebec, December 26th is “l’Après-Noël”, or Boxing Day. There are lots of sales. People go shopping or exchange a present. Others go ice skating!", other:"🧑🏾‍💼",
   turns:[["Bonjour ! Est-ce que je peux vous aider ?",["Oui, je voudrais échanger ce chandail, s’il vous plaît.","Oui, je veux un autre.","Oui, changer chandail."]],
          ["Avez-vous la facture ?",["Oui, la voici.","Oui, je l’ai eu hier.","Oui, il est facture."]],
          ["Quelle taille voulez-vous ?",["Une taille plus grande, s’il vous plaît.","Le plus gros.","Je suis grand taille."]],
          ["Voilà ! Merci et bonne journée !",["Merci beaucoup ! Joyeuses Fêtes !","De rien, bonjour !","Oui, au revoir demain."]]]},
 ci:{ title:"📞 Le 26 décembre : on prend des nouvelles", text:"En Côte d’Ivoire, le 26 décembre, la fête continue souvent en famille. On partage les restes avec les voisins et on appelle les cousins qui habitent loin.",
   en:"In Côte d’Ivoire, on December 26th, the celebration often continues with the family. People share the leftovers with the neighbours and call the cousins who live far away.", other:"👩🏿‍🦱",
   turns:[["Allô ! Bonjour ! Et la famille ?",["Tout le monde va bien, merci ! Et chez toi ?","La famille est bon.","Oui, famille merci."]],
          ["Alors, tu as aimé le kedjenou ?",["Oui, c’était délicieux, mais un peu pimenté !","Oui, je suis aimé.","Oui, j’aime hier."]],
          ["Les enfants ont eu des cadeaux ?",["Oui, ils ont eu des jouets et des habits neufs.","Oui, ils eu des jouets.","Oui, les enfants est contents."]],
          ["Bon, je t’embrasse ! À bientôt !",["Moi aussi, je t’embrasse ! Bonne année !","D’accord, bonsoir hier.","Oui, je suis embrassé."]]]}
};


/* ---------------------------------------------------------
   2. VOCABULARY  [icon, French, English, definition, example, tag]
   --------------------------------------------------------- */
const VOCAB = [
 { id:"invite", name:"📩 Les invitations", intro:"Inviting people and organising the celebration.", words:[
  ["💌","une invitation","an invitation","un message pour demander à quelqu’un de venir","J’ai reçu une invitation pour le réveillon."],
  ["🙋","inviter","to invite","demander à quelqu’un de venir chez soi","J’invite mes parents pour Noël."],
  ["🏠","recevoir","to host, to have guests","avoir des invités à la maison","Cette année, nous recevons toute la famille."],
  ["👋","un invité / une invitée","a guest","une personne qui vient chez vous","Nous avons douze invités ce soir."],
  ["✅","accepter","to accept","dire oui","J’accepte avec plaisir !"],
  ["❌","refuser","to decline","dire non","Je suis obligé de refuser, je travaille."],
  ["📮","répondre","to reply","donner une réponse","Merci de répondre avant vendredi."],
  ["🥂","des retrouvailles","a reunion, a get-together","le moment où on se retrouve en famille ou entre amis","Noël, c’est le temps des retrouvailles."],
  ["👨‍👩‍👧‍👦","la belle-famille","the in-laws","la famille du mari ou de la femme","On passe le 25 dans ma belle-famille."],
  ["🗓️","prévoir","to plan","décider à l’avance","Qu’est-ce que vous avez prévu pour Noël ?"],
  ["🎒","apporter","to bring (a thing)","venir avec quelque chose","J’apporte le dessert !"]
 ]},
 { id:"tree", name:"🎄 Le sapin et les décorations", intro:"Everything you need to decorate the tree and the house.", words:[
  ["🎄","un sapin de Noël","a Christmas tree","l’arbre que l’on décore à Noël","Nous avons un grand sapin dans le salon."],
  ["🔴","une boule de Noël","a bauble, an ornament","une décoration ronde pour le sapin","Attention, cette boule est en verre !"],
  ["💡","une guirlande lumineuse","fairy lights, string lights","des petites lumières pour le sapin","La guirlande lumineuse ne marche plus !"],
  ["✨","une guirlande","a garland, tinsel","une longue décoration brillante","Ma grand-mère adore les guirlandes dorées."],
  ["⭐","une étoile","a star","on la met en haut du sapin","Mon fils met l’étoile en haut du sapin."],
  ["👼","un ange","an angel","un personnage avec des ailes","Il y a un ange sur la table."],
  ["🌿","une couronne","a wreath (also: a crown)","une décoration ronde pour la porte","J’accroche une couronne à la porte."],
  ["🌱","le gui","mistletoe","une plante : on s’embrasse dessous !","On s’embrasse sous le gui au Nouvel An."],
  ["🍃","le houx","holly","une plante verte avec des petites boules rouges","La table est décorée avec du houx."],
  ["🐑","une crèche","a nativity scene","des personnages autour de l’enfant Jésus","La crèche est sous le sapin."],
  ["🕯️","une bougie","a candle","elle donne de la lumière quand on l’allume","On allume les bougies à table."],
  ["🔨","accrocher","to hang","mettre une décoration sur l’arbre ou au mur","Les enfants accrochent les boules."],
  ["🎨","décorer","to decorate","rendre une chose plus belle","On décore la maison en décembre."]
 ]},
 { id:"gifts", name:"🛍️ Les achats et les cadeaux", intro:"Buying, wrapping and giving presents.", words:[
  ["🎁","un cadeau","a present, a gift","un objet que l’on offre","Ce cadeau est pour toi !"],
  ["💝","offrir","to give (a present)","donner un cadeau","J’offre un livre à ma sœur."],
  ["🧻","le papier cadeau","wrapping paper","un joli papier pour les cadeaux","Il n’y a plus de papier cadeau !"],
  ["🎀","un ruban","a ribbon","on le met autour du cadeau","Elle met un ruban rouge sur la boîte."],
  ["🏷️","une étiquette","a gift tag, a label","un petit papier avec un nom","Écris ton nom sur l’étiquette."],
  ["📝","une liste de Noël","a wish list","la liste des cadeaux que l’on veut","Mon fils a écrit une longue liste."],
  ["📦","emballer / déballer","to wrap / to unwrap","mettre du papier autour d’un cadeau / l’enlever","J’ai emballé les cadeaux hier soir."],
  ["💳","une carte cadeau","a gift card","une carte avec de l’argent pour un magasin","Je lui offre une carte cadeau."],
  ["🏪","un marché de Noël","a Christmas market","des petits magasins en bois, dehors","On va au marché de Noël ce soir ?"],
  ["💸","les soldes","the sales","la période où les prix baissent","En France, les soldes d’hiver commencent en janvier."],
  ["🔄","échanger","to exchange","changer un cadeau dans le magasin","Je voudrais échanger ce pull."],
  ["🧸","un jouet","a toy","un objet pour jouer","Les enfants regardent les jouets."]
 ]},
 { id:"santa", name:"🎅 Le Père Noël et la magie", intro:"Santa, his helpers and the magic of Christmas night.", words:[
  ["🎅","le Père Noël","Santa Claus, Father Christmas","il apporte les cadeaux","Le Père Noël est passé cette nuit !"],
  ["🧝","un lutin","an elf","un petit assistant du Père Noël","Les lutins fabriquent les jouets."],
  ["🦌","un renne","a reindeer","l’animal qui tire le traîneau","Les rennes aiment les carottes."],
  ["🛷","un traîneau","a sleigh, a sledge","un véhicule pour la neige","Le traîneau est plein de cadeaux."],
  ["🧱","une cheminée","a chimney, a fireplace","on y fait du feu ; le Père Noël passe par là !","Il descend par la cheminée."],
  ["🎒","une hotte","Santa’s big basket or sack","le grand sac du Père Noël","Il porte une hotte sur le dos."],
  ["🧔","une barbe","a beard","les poils sur le visage d’un homme","Il a une longue barbe blanche."],
  ["❄️","le pôle Nord","the North Pole","l’endroit où habite le Père Noël","Le Père Noël habite au pôle Nord."],
  ["😇","sage","good, well-behaved","un enfant calme et gentil","Tu as été sage cette année ?"],
  ["✉️","une lettre","a letter","un message sur du papier","J’écris une lettre au Père Noël."],
  ["🌟","magique","magical","extraordinaire, comme dans un conte","C’est une nuit magique."],
  ["👞","une chaussure","a shoe","en France, on la met au pied du sapin","Le cadeau est dans ma chaussure !"]
 ]},
 { id:"eve", name:"🌙 Le réveillon (24 décembre)", intro:"The big evening in many French-speaking families.", words:[
  ["🌙","le réveillon","Christmas Eve dinner (also: New Year’s Eve)","le grand repas du 24 au soir","Le réveillon commence à 20 heures."],
  ["🎉","réveillonner","to celebrate the réveillon","faire la fête le 24 ou le 31 décembre","On réveillonne chez mes parents."],
  ["📅","la veille de Noël","Christmas Eve","le jour avant Noël","La veille de Noël, je cuisine toute la journée."],
  ["⛪","la messe de minuit","midnight Mass","une cérémonie à l’église, le 24 au soir","Ma grand-mère va à la messe de minuit."],
  ["🎶","un chant de Noël","a Christmas carol","une chanson pour Noël","On chante des chants de Noël."],
  ["🍽️","mettre la table","to set the table","préparer les assiettes et les verres","Les enfants mettent la table."],
  ["👗","se faire beau / belle","to dress up","mettre de beaux vêtements","Tout le monde se fait beau pour le réveillon."],
  ["🛏️","se coucher tard","to go to bed late","aller au lit après minuit","On se couche très tard !"],
  ["🕛","minuit","midnight","00 h 00","À minuit, on ouvre les cadeaux."],
  ["🤗","s’embrasser","to kiss, to hug each other","se faire la bise","À minuit, tout le monde s’embrasse."]
 ]},
 { id:"meal", name:"🍽️ À table !", intro:"Words for the big Christmas meal.", words:[
  ["🥂","l’apéritif","pre-dinner drinks and snacks","ce qu’on boit et mange avant le repas","On prend l’apéritif au salon."],
  ["🥗","une entrée","a starter (US: appetizer)","le premier plat du repas","En entrée, il y a du saumon."],
  ["🍛","le plat principal","the main course","le plat le plus important","Le plat principal est une dinde."],
  ["🍰","le dessert","the dessert","le plat sucré, à la fin","Tu veux du dessert ?"],
  ["🦪","les huîtres","oysters","on les mange crues, avec du citron","Mon père ouvre les huîtres."],
  ["🦆","le foie gras","foie gras","une entrée de fête, à base de canard ou d’oie","On mange le foie gras avec du pain."],
  ["🦃","la dinde","turkey","une grosse volaille de Noël","La dinde est au four."],
  ["🌰","les marrons","chestnuts","des fruits d’automne, chauds et doux","J’adore la dinde aux marrons."],
  ["🪵","la bûche de Noël","the Yule log","un gâteau en forme de bois","La bûche est au chocolat."],
  ["🍾","le champagne","champagne","un vin qui fait des bulles","On ouvre le champagne !"],
  ["🧀","un plateau de fromages","a cheese platter","plusieurs fromages sur une planche","Après le plat, il y a le plateau de fromages."],
  ["🍬","les papillotes","chocolates in shiny wrappers","des chocolats avec un petit message","Dans la papillote, il y a une blague !"],
  ["😋","se régaler","to really enjoy the food","manger quelque chose de très bon","On s’est régalés, merci !"]
 ]},
 { id:"francefood", name:"🥨🫒 Alsace et Provence", intro:"Special words from two regions of mainland France.", words:[
  ["🍪","les bredele","little Alsatian Christmas biscuits","des petits gâteaux de Noël alsaciens","On fait des bredele à la cannelle.","Alsace"],
  ["🍷","le vin chaud","mulled wine","du vin chaud avec des épices","Un vin chaud, s’il vous plaît !","Alsace"],
  ["🍞","le pain d’épices","gingerbread","un gâteau au miel et aux épices","Ce pain d’épices sent bon.","Alsace"],
  ["🛖","un chalet","a wooden hut, a chalet","une petite maison en bois","Chaque chalet vend des décorations.","Alsace"],
  ["🐏","un santon","a little clay figure (nativity scene)","un petit personnage en argile","J’ai acheté un santon à Marseille.","Provence"],
  ["🍇","les treize desserts","the thirteen desserts","une tradition : treize petites douceurs","Il faut goûter les treize desserts !","Provence"],
  ["🫓","la pompe à l’huile","sweet olive oil bread","un pain sucré à l’huile d’olive","On rompt la pompe à l’huile avec les mains.","Provence"],
  ["🍫","le nougat","nougat","un bonbon au miel et aux amandes","Tu préfères le nougat noir ou blanc ?","Provence"],
  ["🌾","le blé","wheat","la plante pour faire de la farine","On plante le blé le 4 décembre.","Provence"]
 ]},
 { id:"islands", name:"🌴🌋 Guadeloupe et La Réunion", intro:"Christmas in the sun, in overseas France.", words:[
  ["🥁","un Chanté Nwèl","a carol-singing party (Caribbean)","une fête où on chante des cantiques","Samedi, il y a un Chanté Nwèl chez Fred.","Antilles"],
  ["🍖","le jambon de Noël","Christmas ham","un jambon caramélisé à l’ananas","Le jambon de Noël est au four.","Antilles"],
  ["🌭","le boudin créole","Creole black pudding","une saucisse noire avec des épices","Le boudin créole est un peu pimenté.","Antilles"],
  ["🧆","les accras","cod fritters","des petits beignets de poisson","Je mange des accras à l’apéritif.","Antilles"],
  ["🍊","le schrubb","orange rum liqueur","du rhum avec des écorces d’orange","Un petit verre de schrubb ?","Antilles"],
  ["🍒","les letchis","lychees","des petits fruits rouges, blancs à l’intérieur","J’ai mangé un kilo de letchis !","Réunion"],
  ["🍲","un cari","a Reunion curry","un plat avec de la viande ou du poisson et du riz","Le cari cuit au feu de bois.","Réunion"],
  ["🌶️","le piment","chilli pepper","un petit légume qui pique","Attention, il y a du piment !","Réunion"],
  ["🌺","un flamboyant","a flame tree","un arbre aux fleurs rouges","Le flamboyant fleurit en décembre.","Réunion"],
  ["🏖️","le lagon","the lagoon","la mer calme près de la plage","On nage dans le lagon.","Réunion"],
  ["🧴","la crème solaire","sunscreen","elle protège la peau du soleil","Mets de la crème solaire !"]
 ]},
 { id:"world", name:"🍁🐘 Québec et Côte d’Ivoire", intro:"Christmas words from two French-speaking places outside France.", words:[
  ["🥧","une tourtière","a meat pie","un pâté à la viande du Québec","La tourtière de grand-maman est la meilleure.","Québec"],
  ["🧶","une tuque","a woolly hat","un bonnet, en québécois","Mets ta tuque, il fait froid !","Québec"],
  ["🧤","des mitaines","mittens","des moufles, en québécois","J’ai perdu mes mitaines dans la neige.","Québec"],
  ["🛒","magasiner","to go shopping","faire du shopping, en québécois","On va magasiner samedi.","Québec"],
  ["🫐","les atocas","cranberries","des petits fruits rouges, un peu acides","La dinde est servie avec des atocas.","Québec"],
  ["🍗","le kedjenou","slow-cooked spicy chicken","du poulet cuit lentement","Le kedjenou de ma tante est délicieux.","Côte d’Ivoire"],
  ["🥣","l’attiéké","cassava couscous","de la semoule de manioc","On mange l’attiéké avec du poisson.","Côte d’Ivoire"],
  ["🍌","l’alloco","fried plantain","des bananes plantains frites","J’adore l’alloco bien chaud !","Côte d’Ivoire"],
  ["🥤","le bissap","hibiscus drink","un jus rouge à la fleur d’hibiscus","Le bissap est très frais.","Côte d’Ivoire"],
  ["👘","un pagne","colourful African cloth","un tissu aux couleurs vives","Elle porte une robe en pagne.","Côte d’Ivoire"],
  ["🎵","un maquis","a small open-air restaurant","un petit restaurant populaire","On se retrouve au maquis ce soir.","Côte d’Ivoire"]
 ]},
 { id:"weather", name:"⛄☀️ La météo et les activités", intro:"Snow or beach? Talk about the weather and what you do.", words:[
  ["⛄","un bonhomme de neige","a snowman","un personnage fait avec de la neige","Les enfants font un bonhomme de neige."],
  ["☃️","une boule de neige","a snowball","une petite boule de neige pour jouer","Il m’a lancé une boule de neige !"],
  ["🌨️","il neige","it’s snowing","la neige tombe","Regarde, il neige !"],
  ["🥶","il fait froid","it’s cold","la température est basse","Il fait froid, mets ton manteau."],
  ["🥵","il fait chaud","it’s hot","la température est haute","Il fait chaud à La Réunion en décembre."],
  ["⛸️","patiner","to ice-skate","glisser sur la glace","On va patiner dimanche."],
  ["🏊","se baigner","to go swimming, to bathe","aller dans la mer ou la piscine","On se baigne le jour de Noël !"],
  ["🧥","un manteau","a coat","un vêtement chaud pour l’hiver","Donnez-moi votre manteau."],
  ["📆","un calendrier de l’Avent","an advent calendar","24 petites cases à ouvrir avant Noël","J’ouvre mon calendrier de l’Avent tous les matins."],
  ["🧩","un jeu de société","a board game","un jeu pour jouer à plusieurs","On joue à un jeu de société."],
  ["🎬","un film de Noël","a Christmas film","un film avec une histoire de Noël","On regarde un film de Noël sur le canapé."]
 ]},
 { id:"after", name:"💌 Après Noël et les vœux", intro:"The days after Christmas, wishes and thanks.", words:[
  ["🥪","les restes","leftovers","ce qu’on n’a pas mangé pendant le repas","On mange les restes pendant trois jours."],
  ["🙏","remercier","to thank","dire merci","Je vous remercie pour votre accueil."],
  ["💐","un mot de remerciement","a thank-you note","un petit message pour dire merci","J’ai écrit un mot de remerciement."],
  ["😊","passer un bon moment","to have a good time","être content avec des gens","Nous avons passé un très bon moment."],
  ["🎆","le Nouvel An","New Year","le 1er janvier","Qu’est-ce que tu fais pour le Nouvel An ?"],
  ["💪","une bonne résolution","a New Year’s resolution","une promesse pour la nouvelle année","Ma bonne résolution : parler français !"],
  ["💖","les vœux","wishes, New Year greetings","les souhaits pour la nouvelle année","On envoie ses vœux en janvier."],
  ["👑","la galette des rois","the Epiphany cake","un gâteau de janvier avec une fève cachée","On mange la galette des rois en janvier."],
  ["🫘","une fève","the charm hidden in the cake","un petit objet caché dans la galette","J’ai la fève : je suis le roi !"],
  ["🧹","ranger","to tidy up, to put away","remettre les choses à leur place","On range les décorations en janvier."]
 ]},
 { id:"feelings", name:"💬 Souhaits et émotions", intro:"Greetings and words to describe the Christmas atmosphere.", words:[
  ["🔔","Joyeux Noël !","Merry Christmas!","la phrase du 24 et du 25 décembre","Joyeux Noël à toute la famille !"],
  ["🥳","Bonnes fêtes !","Happy Holidays!","un souhait pour Noël et le Nouvel An","Bonnes fêtes de fin d’année !"],
  ["🍀","Bonne année !","Happy New Year!","on le dit à partir du 1er janvier","Bonne année et bonne santé !"],
  ["🍻","Santé !","Cheers!","on le dit quand on boit ensemble","Santé ! À la vôtre !"],
  ["🤩","impatient / impatiente","excited, impatient","qui a du mal à attendre","Les enfants sont impatients !"],
  ["😌","chaleureux / chaleureuse","warm, friendly","agréable et plein d’amitié","L’ambiance est chaleureuse."],
  ["🥹","ému / émue","moved, touched","qui ressent une émotion forte","Je suis très ému, merci."],
  ["🥰","avoir hâte de","to look forward to","être impatient de","J’ai hâte de vous voir !"],
  ["😢","manquer à quelqu’un","to be missed by someone","⚠️ Tu me manques = I miss you","Ma famille me manque."],
  ["🫶","partager","to share","donner une partie de quelque chose","Noël, c’est partager."]
 ]}
];

const FR_QC = [["un e-mail","un courriel"],["un SMS","un texto"],["le week-end","la fin de semaine"],["faire du shopping","magasiner"],["un pull","un chandail"],["un bonnet","une tuque"],["des moufles","des mitaines"],["le petit-déjeuner","le déjeuner"],["le déjeuner","le dîner"],["le dîner","le souper"],["une airelle, une cranberry","une canneberge, un atoca"],["Joyeuses fêtes !","Joyeuses Fêtes !"],["De rien !","Bienvenue !"],["un copain / une copine (en couple)","un chum / une blonde"]].filter(x => x[0].toLowerCase() !== x[1].toLowerCase());

/* ---------------------------------------------------------
   3. CULTURE
   --------------------------------------------------------- */
/* rows: [moment, al, pr, gp, re, qc, ci] */
const CLOCK = [
 ["24 déc. · 18 h","🎄 On met la table et on se fait beau. Ça sent la dinde !","🕯️ On met les trois nappes blanches et on allume les bougies.","🥁 On prépare le jambon et on chante déjà !","🌅 Il fait encore jour et très chaud. On prépare l’apéritif.","❄️ Il fait nuit et il neige. La tourtière est au four.","👗 Les enfants mettent leurs nouveaux habits."],
 ["24 déc. · 21 h","🦆 Le réveillon : foie gras, saumon, dinde…","🐟 Le gros souper, sans viande, puis les treize desserts.","🍖 On mange du boudin et du jambon sur la terrasse.","🥟 On mange des samoussas avec les cousins.","🥂 Les invités arrivent avec leurs bottes pleines de neige.","⛪ On chante et on danse à l’église."],
 ["24 déc. · minuit","🎁 Dans certaines familles, on ouvre les cadeaux.","🐑 On met l’enfant Jésus dans la crèche.","⛪ Beaucoup de gens sortent de la messe et vont réveillonner.","🔔 On se souhaite un joyeux Noël devant l’église.","🎁 On ouvre les cadeaux, puis on mange !","🎉 On s’embrasse et la fête commence."],
 ["25 déc. · 8 h","👞 Les enfants regardent dans leurs chaussures.","🎁 On ouvre les cadeaux près de la crèche.","☀️ Il fait 25 °C. Les enfants jouent dehors.","🍒 On prend le petit-déjeuner avec des letchis.","😴 Tout le monde dort encore !","🧸 Les enfants reçoivent leurs jouets."],
 ["25 déc. · 13 h","🍽️ Un long déjeuner en famille.","🍽️ Un repas avec de la viande, cette fois !","🍚 On mange encore : riz, ragoût, igname…","🍛 Le grand cari de Noël dans le jardin.","🥪 Un brunch en pyjama.","🍗 Le grand repas : kedjenou, attiéké, riz gras."],
 ["25 déc. · 16 h","🚶 Une promenade au marché ou en ville.","☕ Un café au soleil et quelques calissons.","🏖️ On va à la plage.","🏊 On se baigne dans le lagon.","🛷 On fait de la luge ou on patine.","💃🏿 On danse avec les voisins."],
 ["25 déc. · 20 h","🥣 Une soupe et au lit !","🎲 On joue au loto en famille.","🎶 On chante encore des cantiques.","🌠 On regarde les étoiles.","🎬 Un film de Noël sous une couverture.","🎵 On retrouve les amis au maquis."],
 ["26 déc.","🎄 C’est la Saint-Étienne : jour férié !","💼 C’est un jour normal.","💼 C’est un jour normal, mais on parle du carnaval.","💼 C’est un jour normal, mais on pique-nique !","🛍️ C’est l’Après-Noël : les soldes !","🥘 On partage les restes avec les voisins."]
];
const COMPARE = [
 ["Le temps qu’il fait","froid, parfois de la neige","frais et souvent ensoleillé","chaud : environ 27 °C","c’est l’été : 30 °C","très froid, avec de la neige","chaud : environ 30 °C"],
 ["L’arbre","un sapin","un sapin et une crèche","un sapin (naturel ou artificiel)","un sapin ou une branche de filao","un sapin coupé à la plantation","souvent un sapin artificiel"],
 ["Le grand repas","le réveillon, le 24 au soir","le gros souper, le 24 au soir","le réveillon, le 24 au soir","après la messe du 24, et le 25 à midi","le réveillon, tard le 24","le 25 à midi"],
 ["Le plat typique","la dinde aux marrons","du poisson et des légumes","le jambon de Noël à l’ananas","le cari","la tourtière","le kedjenou"],
 ["Le dessert","les bredele et la bûche","les treize desserts","le blanc-manger coco","les letchis et la bûche","la bûche et le sucre à la crème","des fruits, parfois une bûche"],
 ["La boisson","le vin chaud","le vin cuit","le schrubb","le rhum arrangé","le lait de poule","le bissap"],
 ["La musique","« Mon beau sapin »","« La Marche des Rois »","les cantiques des Chanté Nwèl","le séga et le maloya","« Minuit, chrétiens »","les chorales et le zouglou"],
 ["La tradition spéciale","le marché de Noël","les santons de la crèche","les Chanté Nwèl","la Fèt Kaf, le 20 décembre","les lutins farceurs","les habits neufs et les arbres de Noël des entreprises"],
 ["Le 26 décembre","un jour férié","un jour normal","un jour normal","un jour normal","l’Après-Noël : les soldes","on continue en famille"]
];
const COUNTRIES = {
 al:["On visite les <b>marchés de Noël</b> et on boit du vin chaud.","On prépare des <b>bredele</b> en famille.","Le <b>24 au soir</b>, on mange le réveillon : foie gras, dinde, bûche.","Les enfants mettent leurs <b>chaussures</b> sous le sapin.","Le <b>26 décembre</b> est un jour férié."],
 pr:["Le <b>4 décembre</b>, on plante le blé de la Sainte-Barbe.","On installe une crèche avec des <b>santons</b>.","Le 24, on mange le <b>gros souper</b>, sans viande.","On goûte aux <b>treize desserts</b>.","On garde la crèche jusqu’au <b>2 février</b>."],
 gp:["En décembre, on chante aux <b>Chanté Nwèl</b>.","On prépare le <b>schrubb</b> avec des écorces d’orange.","On mange du <b>boudin</b>, du <b>jambon</b> et du riz aux pois d’Angole.","Le 24, beaucoup de familles vont à la <b>messe de minuit</b>.","Le 25, on peut aller à la <b>plage</b> !"],
 re:["Noël tombe en <b>été</b>.","Le <b>20 décembre</b>, on fête la fin de l’esclavage.","On décore parfois une branche de <b>filao</b>.","On mange un <b>cari</b> avec du riz et du rougail.","Le fruit de Noël est le <b>letchi</b>."],
 qc:["On coupe son <b>sapin</b> dans une plantation.","Les <b>lutins</b> font des bêtises la nuit.","On va à la messe, puis on <b>réveillonne</b>.","On mange de la <b>tourtière</b> et de la dinde.","On ouvre souvent les cadeaux à <b>minuit</b>."],
 ci:["Les rues d’<b>Abidjan</b> sont illuminées.","Les enfants reçoivent des <b>habits neufs</b> et des jouets.","On va à l’<b>église</b> le 24 ou le 25.","On mange du <b>kedjenou</b>, de l’<b>attiéké</b> et du riz gras.","On fait la fête avec la famille et les <b>voisins</b>."]
};
const HOME_LABEL = k => HOMES[k].flag + " " + HOMES[k].short;
const CULTURE_QUIZ = [
 ["Le 26 décembre est un jour férié.","al"],["On fait des bredele et on boit du vin chaud.","al"],["Le marché de Noël existe depuis 1570.","al"],
 ["On mange treize desserts.","pr"],["On décore la crèche avec des santons.","pr"],["Le 4 décembre, on plante du blé dans une assiette.","pr"],
 ["On chante des cantiques avec des tambours aux Chanté Nwèl.","gp"],["On boit du schrubb, une liqueur à l’orange.","gp"],["Le jambon est caramélisé à l’ananas.","gp"],
 ["Le 20 décembre, on fête la fin de l’esclavage.","re"],["On mange des letchis : c’est l’été !","re"],["On décore une branche de filao.","re"],
 ["On mange de la tourtière.","qc"],["On met une tuque et des mitaines.","qc"],["Le 26 décembre, on va magasiner.","qc"],
 ["On mange du kedjenou et de l’attiéké.","ci"],["Les rues d’Abidjan sont illuminées.","ci"],["On retrouve ses amis au maquis.","ci"]
];
/* Where do people speak French? */
const WORLD = [
 { icon:"🏔️", title:"La France métropolitaine", en:"Mainland France, in Europe. People also say “la métropole” or “l’Hexagone”, because of its shape.", list:"L’Alsace, la Provence, la Bretagne, la Normandie, la Corse…" },
 { icon:"🌴", title:"L’outre-mer", en:"Overseas France: these places are French, with French passports, but far from Europe. The official word is “DROM-COM”. You will still hear the old name, “DOM-TOM”.", list:"La Guadeloupe, la Martinique, la Guyane, La Réunion, Mayotte, la Polynésie française, la Nouvelle-Calédonie…" },
 { icon:"🌍", title:"La francophonie", en:"All the places in the world where people speak French. Most of them are independent countries. More than 300 million people speak French!", list:"La Belgique, la Suisse, le Québec (une province du Canada), la Côte d’Ivoire, le Sénégal, Haïti…" }
];
const WORLD_QUIZ = [
 ["La Martinique, c’est…",["en outre-mer","en France métropolitaine","un pays indépendant"],"C’est une île française des Caraïbes."],
 ["La Belgique, c’est…",["un pays francophone","une région française","en outre-mer"],"C’est un pays voisin de la France."],
 ["La Réunion, c’est…",["en outre-mer","un pays indépendant","en France métropolitaine"],"C’est une île française de l’océan Indien."],
 ["La Provence, c’est…",["en France métropolitaine","en outre-mer","un pays francophone"],"C’est dans le sud de la France."],
 ["La Côte d’Ivoire, c’est…",["un pays francophone","en outre-mer","une région française"],"C’est un pays d’Afrique de l’Ouest."],
 ["Le Québec, c’est…",["une province francophone du Canada","un pays indépendant","en outre-mer"],"On y parle français, mais c’est au Canada."],
 ["Le nom actuel des « DOM-TOM », c’est…",["l’outre-mer (DROM-COM)","la francophonie","la métropole"],"« DOM-TOM » est l’ancien nom."]
];
const POSTCARDS = [
 ["🌺","Martinique","outre-mer","Comme en Guadeloupe, on va aux Chanté Nwèl et on mange des petits pâtés salés.","As in Guadeloupe, people go to Chanté Nwèl parties and eat little savoury pies."],
 ["🐠","Polynésie française","outre-mer","Noël tombe pendant la saison chaude. On mange du poisson cru au lait de coco.","Christmas is in the hot season. People eat raw fish in coconut milk."],
 ["🏝️","Nouvelle-Calédonie","outre-mer","C’est l’été et les grandes vacances : on va camper ou à la plage !","It’s summer and the long school holidays: people go camping or to the beach!"],
 ["🍫","Belgique","pays francophone","Le 6 décembre, saint Nicolas apporte des bonbons. À Noël, on mange un cougnou, une brioche.","On December 6th, Saint Nicholas brings sweets. At Christmas, people eat a “cougnou”, a sweet brioche."],
 ["🫕","Suisse","pays francophone","Beaucoup de familles mangent une fondue chinoise : de la viande cuite dans un bouillon.","Many families eat “fondue chinoise”: meat cooked in hot broth."],
 ["🏮","Haïti","pays francophone","Les enfants fabriquent des fanaux : des lanternes en papier découpé.","Children make “fanaux”: lanterns made of cut paper."],
 ["🔥","Louisiane","région des États-Unis","Le 24 décembre, on allume de grands feux au bord du Mississippi pour guider Papa Noël.","On December 24th, people light big bonfires along the Mississippi to guide Papa Noël."]
];


/* ---------------------------------------------------------
   4. GRAMMAR UNITS
   mcq:   [question, [correct, wrong, wrong], hint]
   gap:   [sentence with ___, "answer|alternative", hint]
   order: ["chunk|chunk|chunk.", "alternative order (optional)"]
   fix:   [wrong sentence, "correct|alternative", hint]
   --------------------------------------------------------- */
const GRAMMAR = [
 { id:"g1", icon:"🔁", title:"Le présent : nos traditions",
   rule:`<p>On utilise le <b>présent</b> pour parler des <b>traditions</b> et des <b>habitudes</b>.</p>
   <table class="rule-table"><tr><th></th><th>décorer (-er)</th><th>finir (-ir)</th><th>⚠️ faire</th><th>⚠️ aller</th><th>⚠️ prendre</th></tr>
   <tr><td>je</td><td>décor<b>e</b></td><td>fin<b>is</b></td><td>fais</td><td>vais</td><td>prends</td></tr>
   <tr><td>tu</td><td>décor<b>es</b></td><td>fin<b>is</b></td><td>fais</td><td>vas</td><td>prends</td></tr>
   <tr><td>il / elle / on</td><td>décor<b>e</b></td><td>fin<b>it</b></td><td>fait</td><td>va</td><td>prend</td></tr>
   <tr><td>nous</td><td>décor<b>ons</b></td><td>fin<b>issons</b></td><td>faisons</td><td>allons</td><td>prenons</td></tr>
   <tr><td>vous</td><td>décor<b>ez</b></td><td>fin<b>issez</b></td><td>faites</td><td>allez</td><td>prenez</td></tr>
   <tr><td>ils / elles</td><td>décor<b>ent</b></td><td>fin<b>issent</b></td><td>font</td><td>vont</td><td>prennent</td></tr></table>
   <p>Négation : <b>ne</b> + verbe + <b>pas</b> → <i>Je <b>ne</b> mange <b>pas</b> d’huîtres.</i> · Fréquence : <b>toujours, souvent, parfois, jamais</b> → après le verbe.</p>`,
   en:"Use the present for traditions and habits. On = we (in everyday French) and takes the same ending as il/elle. The negative goes around the verb: ne… pas. Adverbs like toujours and souvent go after the verb.",
   examples:["Nous décorons toujours le sapin en décembre.","On mange de la dinde à Noël.","Ma mère fait la bûche tous les ans.","Je ne vais pas à la messe de minuit."],
   mcq:[
    ["Nous ___ le sapin le premier décembre.",["décorons","décorez","décorent"],"nous → -ons"],
    ["Ma grand-mère ___ toujours une bûche.",["fait","fais","font"],"ma grand-mère = elle"],
    ["Les enfants ___ une lettre au Père Noël.",["écrivent","écrit","écrivez"],"les enfants = ils"],
    ["On ___ les cadeaux à minuit.",["ouvre","ouvrons","ouvrent"],"on = comme il / elle"],
    ["Vous ___ à la messe de minuit ?",["allez","allons","vont"],"vous → -ez"],
    ["Je ___ mange ___ de viande.",["ne / pas","pas / ne","ne / non"],"ne + verbe + pas"]],
   gap:[
    ["Chaque année, ma sœur ___ (envoyer) des cartes de vœux.","envoie","elle → -e. Attention : y → i"],
    ["Nous ___ (manger) des huîtres au réveillon.","mangeons","nous → -ons. On garde le e après g."],
    ["Mes parents ___ (faire) un grand repas.","font","mes parents = ils"],
    ["Tu ___ (aller) au marché de Noël ?","vas","aller est irrégulier."],
    ["Mon mari ___ (choisir) toujours le vin.","choisit","comme finir : -it"],
    ["Ils ___ (prendre) des photos devant le sapin.","prennent","ils → deux n"]],
   order:[["Nous|décorons|toujours|le sapin|en décembre."],["Je|ne|mange|pas|d’huîtres."],["Est-ce que|vous|ouvrez|les cadeaux|à minuit ?"],["Ma mère|fait|souvent|une bûche|au chocolat."]],
   fix:[
    ["Les enfants ouvre les cadeaux.","Les enfants ouvrent les cadeaux.","ils → -ent"],
    ["Nous allez chez mes parents.","Nous allons chez mes parents.","nous → -ons"],
    ["Je mange ne pas de dinde.","Je ne mange pas de dinde.","ne + verbe + pas"],
    ["On chantons des chants de Noël.","On chante des chants de Noël.|Nous chantons des chants de Noël.","on = comme il / elle"]]
 },
 { id:"g2", icon:"🥖", title:"Un, le ou du ? Les articles",
   rule:`<table class="rule-table"><tr><th></th><th>masculin</th><th>féminin</th><th>+ voyelle ou h</th><th>pluriel</th></tr>
   <tr><td>🔍 une chose précise, ou les goûts<br><i>(the / in general)</i></td><td><b>le</b> sapin</td><td><b>la</b> dinde</td><td><b>l’</b>étoile</td><td><b>les</b> cadeaux</td></tr>
   <tr><td>1️⃣ une chose parmi d’autres<br><i>(a / some)</i></td><td><b>un</b> sapin</td><td><b>une</b> boule</td><td>un ange, une étoile</td><td><b>des</b> cadeaux</td></tr>
   <tr><td>🥄 une quantité, une partie<br><i>(some)</i></td><td><b>du</b> pain</td><td><b>de la</b> dinde</td><td><b>de l’</b>eau</td><td><b>des</b> marrons</td></tr></table>
   <p>⚠️ Après <b>pas</b> et après une <b>quantité</b> → <b>de / d’</b> : <i>pas <b>de</b> vin · beaucoup <b>de</b> cadeaux · un verre <b>d’</b>eau</i></p>
   <p>⚠️ Avec <b>aimer, adorer, détester</b> → <b>le, la, les</b> : <i>J’adore <b>le</b> chocolat, mais je mange <b>du</b> chocolat.</i></p>`,
   en:"Le/la/les = the, but also things in general (I love chocolate = j’adore le chocolat). Un/une/des = a, some. Du/de la/de l’ = some (food, drinks: things you don’t count). After pas and after a quantity, use de.",
   examples:["J’adore le chocolat.","Je voudrais de la dinde, s’il vous plaît.","Il n’y a pas de neige cette année.","Nous avons beaucoup de cadeaux."],
   mcq:[
    ["Je voudrais ___ dinde, s’il vous plaît.",["de la","du","le"],"une partie de la dinde (féminin)"],
    ["J’adore ___ foie gras.",["le","du","de"],"adorer + le / la / les"],
    ["Il n’y a pas ___ neige en Guadeloupe.",["de","de la","la"],"pas + de"],
    ["Nous avons acheté ___ grand sapin.",["un","une","du"],"sapin = masculin"],
    ["Tu veux ___ vin chaud ?",["du","le","de la"],"une quantité, masculin"],
    ["Les enfants ont beaucoup ___ jouets.",["de","des","les"],"beaucoup + de"]],
   gap:[
    ["Je bois ___ eau avec le repas.","de l’","eau commence par une voyelle."],
    ["Il y a ___ étoile en haut du sapin.","une","étoile = féminin"],
    ["Tu prends ___ pain avec le foie gras ?","du","pain = masculin, une quantité"],
    ["Je ne mange pas ___ huîtres.","d’","pas + de / d’ (voyelle)"],
    ["Ma fille déteste ___ chou rouge.","le","détester + le / la / les"],
    ["Il faut un kilo ___ farine.","de","quantité + de"]],
   order:[["Je|voudrais|de la|bûche."],["Il n’y a|pas|de|neige."],["J’adore|le|pain d’épices."],["Nous|avons|beaucoup de|cadeaux."]],
   fix:[
    ["J’adore du chocolat.","J’adore le chocolat.","adorer + le / la / les"],
    ["Il n’y a pas du vin.","Il n’y a pas de vin.","pas + de"],
    ["Nous avons beaucoup des invités.","Nous avons beaucoup d’invités.","beaucoup + de / d’"],
    ["Je voudrais du dinde.","Je voudrais de la dinde.","dinde = féminin"]]
 },
 { id:"g3", icon:"📍", title:"À, en, au ou aux ? Parler des lieux",
   rule:`<table class="rule-table"><tr><th>à + une ville<br>(et certaines îles)</th><th>en + un pays féminin,<br>une région féminine</th><th>au + un pays masculin</th><th>aux + un nom pluriel</th></tr>
   <tr><td><b>à</b> Paris<br><b>à</b> Abidjan<br><b>à</b> La Réunion ⚠️</td><td><b>en</b> France<br><b>en</b> Provence<br><b>en</b> Côte d’Ivoire<br><b>en</b> Guadeloupe<br><b>en</b> Alsace</td><td><b>au</b> Québec<br><b>au</b> Canada<br><b>au</b> Sénégal</td><td><b>aux</b> États-Unis<br><b>aux</b> Antilles</td></tr></table>
   <p>Chez une personne → <b>chez</b> : <i>chez mes parents, chez moi, chez les Tremblay</i>.</p>
   <p>Pour la maison : <b>dans</b> le salon · <b>sur</b> la table · <b>sous</b> le sapin · <b>devant</b> la porte · <b>à côté de</b> la cheminée.</p>
   <p>⚠️ à + le = <b>au</b> · à + les = <b>aux</b> → <i>Je vais <b>au</b> marché.</i></p>`,
   en:"Cities take à. Feminine countries and regions (often ending in -e) take en. Masculine countries take au; plural names take aux. Chez = at someone’s home. The same word works for “in” and “to”.",
   examples:["Je passe Noël en Guadeloupe.","Ma sœur habite au Québec.","Nous allons à Strasbourg.","Les cadeaux sont sous le sapin."],
   mcq:[
    ["Cette année, nous allons ___ Québec, une belle province du Canada.",["au","en","aux"],"le Québec = masculin"],
    ["Les Hoarau habitent ___ La Réunion.",["à","en","au"],"Attention : à La Réunion"],
    ["Mon cousin travaille ___ États-Unis.",["aux","en","au"],"les États-Unis = pluriel"],
    ["On mange du kedjenou ___ Côte d’Ivoire.",["en","au","à"],"la Côte d’Ivoire = féminin"],
    ["Le 24, je vais ___ mes parents.",["chez","à","en"],"une personne → chez"],
    ["Les cadeaux sont ___ le sapin.",["sous","sur","chez"],"🎁 en bas du sapin"]],
   gap:[
    ["Il fait chaud ___ Guadeloupe en décembre.","en","la Guadeloupe → en"],
    ["Le grand marché de Noël est ___ Strasbourg.","à","une ville → à"],
    ["Ce soir, on va ___ marché de Noël.","au","à + le = ?"],
    ["Il fait très froid ___ Canada.","au","le Canada = masculin"],
    ["Viens ___ moi pour le réveillon !","chez","la maison d’une personne"],
    ["La dinde est ___ la table.","sur","🦃 au-dessus de la table"]],
   order:[["Nous|passons|Noël|en|Provence."],["Je|vais|chez|ma grand-mère|demain."],["Les cadeaux|sont|sous|le sapin."],["Il|neige|souvent|au|Québec."]],
   fix:[
    ["J’habite en Paris.","J’habite à Paris.","une ville → à"],
    ["Je vais à mes parents pour Noël.","Je vais chez mes parents pour Noël.","une personne → chez"],
    ["Il neige en Canada.","Il neige au Canada.","le Canada = masculin"],
    ["Nous allons à le marché.","Nous allons au marché.","à + le = au"]]
 },
 { id:"g4", icon:"⏰", title:"Quand ? Les dates et les heures",
   rule:`<table class="rule-table"><tr><th>le + une date, un jour</th><th>en + un mois, une année, une saison</th><th>à + une heure, une fête</th></tr>
   <tr><td><b>le</b> 24 décembre<br><b>le</b> 1<sup>er</sup> janvier ⚠️<br><b>le</b> matin, <b>le</b> soir<br><b>le</b> dimanche (tous les dimanches)</td><td><b>en</b> décembre<br><b>en</b> 2026<br><b>en</b> hiver, <b>en</b> été<br>⚠️ <b>au</b> printemps</td><td><b>à</b> 20 heures<br><b>à</b> minuit<br><b>à</b> Noël<br><b>à</b> Pâques</td></tr></table>
   <p><b>avant</b> Noël ⬅️ · <b>pendant</b> les vacances ↔️ · <b>après</b> le repas ➡️ · <b>depuis</b> 1570 (ça continue) · <b>jusqu’à</b> minuit</p>
   <p>⚠️ On ne dit pas « sur le 24 décembre » : on dit <b>le 24 décembre</b>.</p>`,
   en:"Use le for dates and days (no word for “on”), en for months, years and most seasons (but au printemps), à for clock times and for Christmas. Depuis = since, jusqu’à = until.",
   examples:["Le réveillon est le 24 décembre.","Qu’est-ce que vous faites à Noël ?","Il fait chaud à La Réunion en décembre.","La fête dure jusqu’à minuit."],
   mcq:[
    ["Le réveillon commence ___ 20 heures.",["à","en","le"],"une heure → à"],
    ["On décore la maison ___ décembre.",["en","à","le"],"un mois → en"],
    ["Noël, c’est ___ 25 décembre.",["le","en","sur le"],"une date → le"],
    ["Qu’est-ce que tu fais ___ Noël ?",["à","en","sur"],"une fête → à"],
    ["À La Réunion, Noël est ___ été.",["en","au","à"],"une saison → en"],
    ["Le marché existe ___ 1570.",["depuis","pendant","jusqu’à"],"Ça a commencé en 1570 et ça continue."]],
   gap:[
    ["Les cadeaux arrivent ___ minuit.","à","une heure précise"],
    ["Mon anniversaire est ___ 24 décembre !","le","une date"],
    ["Il fait froid ___ hiver.","en","une saison"],
    ["On fait les achats ___ Noël, pas après !","avant","⬅️ le contraire de « après »"],
    ["On danse ___ trois heures du matin !","jusqu’à","until"],
    ["Les enfants jouent ___ les vacances.","pendant","during"]],
   order:[["Le repas|commence|à|vingt heures."],["Nous|décorons|le sapin|en|décembre.","En|décembre|nous|décorons|le sapin."],["Qu’est-ce que|vous|faites|à|Noël ?"],["La fête|dure|jusqu’à|minuit."]],
   fix:[
    ["Noël est sur le 25 décembre.","Noël est le 25 décembre.","une date → le"],
    ["On mange la bûche en Noël.","On mange la bûche à Noël.","une fête → à"],
    ["Il neige à janvier.","Il neige en janvier.","un mois → en"],
    ["Le repas commence en 20 heures.","Le repas commence à 20 heures.","une heure → à"]]
 },
 { id:"g5", icon:"⏪", title:"Le passé composé : Noël dernier",
   rule:`<p>Pour raconter ce qui <b>s’est passé</b> : <b>avoir</b> ou <b>être</b> (au présent) + <b>participe passé</b>.</p>
   <table class="rule-table"><tr><th>avec AVOIR (la plupart des verbes)</th><th>avec ÊTRE (aller, venir, arriver, partir, rester, rentrer…)</th></tr>
   <tr><td>j’<b>ai</b> mangé · tu <b>as</b> fini · il <b>a</b> reçu<br>nous <b>avons</b> fait · vous <b>avez</b> vu · ils <b>ont</b> ouvert</td><td>je <b>suis</b> allé(<b>e</b>) · elle <b>est</b> arrivé<b>e</b><br>nous <b>sommes</b> parti<b>s</b> · elles <b>sont</b> venu<b>es</b><br>⚠️ le participe s’accorde</td></tr></table>
   <p>-er → <b>é</b> (chanté) · -ir → <b>i</b> (fini) · irréguliers : faire → <b>fait</b>, voir → <b>vu</b>, boire → <b>bu</b>, recevoir → <b>reçu</b>, offrir → <b>offert</b>, ouvrir → <b>ouvert</b>, prendre → <b>pris</b>, mettre → <b>mis</b></p>
   <p>Négation : <i>Je <b>n’</b>ai <b>pas</b> mangé.</i></p>`,
   en:"Passé composé = avoir or être in the present + past participle. Most verbs use avoir. Verbs of movement (aller, venir, partir, arriver, rentrer…) and reflexive verbs use être, and the participle agrees: elle est allée.",
   examples:["Noël dernier, nous sommes allés chez mes parents.","J’ai reçu un beau livre.","Les enfants ont ouvert leurs cadeaux.","Elle n’a pas mangé de bûche."],
   mcq:[
    ["Noël dernier, nous ___ allés en Provence.",["sommes","avons","sont"],"aller → être"],
    ["J’___ reçu une belle écharpe.",["ai","suis","as"],"recevoir → avoir"],
    ["Les enfants ont ___ les cadeaux.",["ouvert","ouvri","ouvré"],"ouvrir → ouvert"],
    ["Ma sœur est ___ à 19 heures.",["arrivée","arrivé","arriver"],"ma sœur = féminin → -e"],
    ["Tu ___ fait un gâteau ?",["as","es","a"],"faire → avoir ; tu"],
    ["Je n’ai ___ mangé d’huîtres.",["pas","ne","non"],"ne… pas autour de « ai »"]],
   gap:[
    ["Hier, j’ai ___ (acheter) le dernier cadeau.","acheté","-er → -é"],
    ["Nous avons ___ (boire) du vin chaud.","bu","boire est irrégulier."],
    ["Mamie a ___ (faire) trois desserts.","fait","faire est irrégulier."],
    ["Ils ___ venus en train.","sont","venir → être ; ils"],
    ["Mon fils m’a ___ (offrir) une jolie carte.","offert","offrir → comme ouvrir"],
    ["Vous ___ passé un bon Noël ?","avez","passer du temps → avoir ; vous"]],
   order:[["Nous|avons|acheté|un vrai|sapin."],["Où|est-ce que|tu|as|passé Noël ?"],["Je|n’ai|pas|vu|le Père Noël."],["Ma tante|est|arrivée|à midi."]],
   fix:[
    ["J’ai allé à la messe de minuit.","Je suis allé à la messe de minuit.|Je suis allée à la messe de minuit.","aller → être"],
    ["Nous avons mangés trop de chocolat.","Nous avons mangé trop de chocolat.","Avec avoir, pas de -s ici."],
    ["Elle est rentré tard.","Elle est rentrée tard.","elle → -e"],
    ["Il a prendu une photo.","Il a pris une photo.","prendre → pris"]]
 },
 { id:"g6", icon:"📖", title:"Passé composé ou imparfait ?",
   rule:`<table class="rule-table"><tr><th>L’imparfait 🖼️ le décor, les habitudes</th><th>Le passé composé 🎬 l’action, l’événement</th></tr>
   <tr><td>Il <b>neigeait</b>. Il <b>faisait</b> nuit.<br>Quand j’<b>étais</b> petit, on <b>allait</b> chez Mamie.<br>J’<b>étais</b> très content.</td><td>Soudain, on <b>a entendu</b> un bruit.<br>Le Père Noël <b>est arrivé</b>.<br>J’<b>ai ouvert</b> la porte.</td></tr></table>
   <p>Former l’imparfait : <b>nous</b> au présent, sans -ons + <b>-ais, -ais, -ait, -ions, -iez, -aient</b> → nous mang<s>ons</s>… je mange<b>ais</b>, nous faisons → il fais<b>ait</b>. ⚠️ être → j’<b>étais</b></p>
   <p>Mots utiles : <b>avant, d’habitude, quand j’étais petit(e)</b> → imparfait · <b>soudain, un jour, hier, tout à coup</b> → passé composé.</p>`,
   en:"Imparfait = the background: description, weather, feelings, what you used to do. Passé composé = what happened: one finished event. In stories, you need both: it was snowing (imparfait) when Santa arrived (passé composé).",
   examples:["Quand j’étais petite, on chantait autour du sapin.","Il neigeait et tout le monde dormait.","Soudain, j’ai entendu un bruit.","Avant, nous allions chez mes grands-parents."],
   mcq:[
    ["Quand j’___ petit, je croyais au Père Noël.",["étais","ai été","suis"],"une période du passé → imparfait"],
    ["Il ___ froid ce soir-là.",["faisait","a fait","fait"],"la météo, le décor → imparfait"],
    ["Soudain, le téléphone ___.",["a sonné","sonnait","sonne"],"soudain → passé composé"],
    ["Avant, on ___ toujours de la dinde.",["mangeait","a mangé","mange"],"une habitude du passé"],
    ["Hier, les enfants ___ leurs cadeaux à 6 heures !",["ont ouvert","ouvraient","ouvrent"],"une action finie, hier"],
    ["Tout le monde dormait quand le Père Noël ___.",["est arrivé","arrivait","arrive"],"l’événement"]],
   gap:[
    ["Quand j’étais petite, nous ___ (aller) à la ferme.","allions","nous → -ions"],
    ["Ma grand-mère ___ (faire) des crêpes tous les dimanches.","faisait","une habitude, elle → -ait"],
    ["Un jour, j’___ (voir) mon père avec les cadeaux !","ai vu","un jour → passé composé"],
    ["Il ___ (être) minuit et tout était calme.","était","le décor → imparfait"],
    ["Les enfants ___ (être) très contents.","étaient","une émotion ; ils → -aient"],
    ["Hier soir, on ___ (chanter) jusqu’à minuit.","a chanté","une action finie, hier soir"]],
   order:[["Quand|j’étais|petit,|je|croyais|au Père Noël."],["Il|neigeait|et|il|faisait nuit."],["Soudain,|nous|avons|entendu|un bruit."],["Avant,|on|mangeait|toujours|une dinde."]],
   fix:[
    ["Quand j’ai été petit, j’adorais Noël.","Quand j’étais petit, j’adorais Noël.","une période → imparfait"],
    ["Hier, je mangeais une bûche entière.","Hier, j’ai mangé une bûche entière.","une action finie → passé composé"],
    ["Soudain, il entrait par la fenêtre.","Soudain, il est entré par la fenêtre.","soudain → passé composé (être)"],
    ["Il a fait beau et les oiseaux chantaient.","Il faisait beau et les oiseaux chantaient.","la météo, le décor → imparfait"]]
 },
 { id:"g7", icon:"⏩", title:"Le futur : projets et promesses",
   rule:`<table class="rule-table"><tr><th>Futur proche : aller + infinitif</th><th>Futur simple : infinitif + -ai, -as, -a, -ons, -ez, -ont</th></tr>
   <tr><td>📝 un projet, une intention<br><i>Je <b>vais préparer</b> une bûche.</i><br><i>On <b>va inviter</b> les voisins.</i></td><td>🤝 une promesse, 🔮 une prévision<br><i>Je t’<b>appellerai</b> à Noël.</i><br><i>Il <b>fera</b> froid demain.</i></td></tr></table>
   <p>⚠️ Irréguliers : être → je <b>serai</b> · avoir → j’<b>aurai</b> · aller → j’<b>irai</b> · faire → je <b>ferai</b> · venir → je <b>viendrai</b> · pouvoir → je <b>pourrai</b> · voir → je <b>verrai</b></p>
   <p>Négation : <i>Je <b>ne vais pas</b> travailler. · Il <b>ne</b> neigera <b>pas</b>.</i></p>`,
   en:"Futur proche (aller + infinitive) = going to: plans and intentions. Futur simple = will: promises, predictions, more distant plans. The endings are the same for all verbs; only some stems are irregular.",
   examples:["Nous allons passer Noël au Québec.","Je t’appellerai le 25 décembre.","Il fera chaud à La Réunion.","On ne va pas travailler demain."],
   mcq:[
    ["Cette année, nous ___ inviter les voisins.",["allons","irons à","allez"],"nous + aller + infinitif"],
    ["Je vais ___ une bûche.",["préparer","prépare","préparé"],"aller + infinitif"],
    ["C’est promis, je t’___ demain !",["appellerai","appeler","appelais"],"une promesse → futur simple"],
    ["Demain, il ___ très froid à Québec.",["fera","faira","va fait"],"faire → fer-"],
    ["Mes parents ___ le 23.",["viendront","veniront","viendra"],"venir → viendr- ; ils → -ont"],
    ["On ne ___ pas travailler le 25 !",["va","allons","aller"],"on = comme il / elle"]],
   gap:[
    ["Qu’est-ce que tu ___ faire à Noël ?","vas","tu + aller"],
    ["Nous ___ (être) quinze à table !","serons","être → ser- + -ons"],
    ["Un jour, j’___ (aller) en Guadeloupe.","irai","aller → ir-"],
    ["Ma sœur va ___ (apporter) le dessert.","apporter","aller + infinitif"],
    ["Les enfants ___ (avoir) une belle surprise !","auront","avoir → aur- ; ils → -ont"],
    ["Tu ___ (voir), c’est magique !","verras","voir → verr- ; tu → -as"]],
   order:[["Nous|allons|faire|une grande fête."],["Je|ne|vais pas|travailler|demain."],["Qu’est-ce que|tu|vas|préparer ?"],["Il|neigera|peut-être|à Noël."]],
   fix:[
    ["Je vais fais un gâteau.","Je vais faire un gâteau.","aller + infinitif"],
    ["Demain, nous allerons au marché.","Demain, nous irons au marché.|Demain, nous allons aller au marché.","aller → ir-"],
    ["Il va neiger pas.","Il ne va pas neiger.","ne va pas + infinitif"],
    ["Tu sera content !","Tu seras content !","tu → -as"]]
 },
 { id:"g8", icon:"💌", title:"Inviter, proposer, répondre",
   rule:`<table class="rule-table"><tr><th>Inviter</th><th>Accepter 😀</th><th>Refuser poliment 😔</th></tr>
   <tr><td><b>Tu veux</b> venir… ? (un ami)<br><b>Vous voulez</b> venir… ? / <b>Voudriez-vous</b>… ?<br><b>Ça te dit de</b> + infinitif ? (familier)</td><td><b>Avec plaisir !</b><br><b>Bonne idée !</b><br><b>Volontiers !</b></td><td><b>Je suis désolé(e), mais</b>…<br><b>C’est gentil, mais</b> je ne peux pas.<br><b>Malheureusement</b>, …</td></tr>
   <tr><th>Demander poliment</th><th>Proposer son aide</th><th>⚠️ Tu ou vous ?</th></tr>
   <tr><td><b>Je voudrais</b>…<br><b>Pourriez-vous</b>… ? / <b>Tu pourrais</b>… ?<br><b>J’aimerais</b>…</td><td><b>Je peux</b> t’aider ?<br><b>Qu’est-ce que</b> j’apporte ?</td><td><b>tu</b> : famille, amis, enfants<br><b>vous</b> : une personne que l’on ne connaît pas bien, ou plusieurs personnes</td></tr></table>`,
   en:"Voudrais, pourriez, aimerais are conditional forms: they make you sound polite (I would like, could you…). Use tu with family, friends and children; use vous with people you don’t know well, or with more than one person.",
   examples:["Voudriez-vous venir pour le réveillon ?","Avec plaisir ! Qu’est-ce que je peux apporter ?","C’est gentil, mais je ne peux pas : je travaille.","Pourriez-vous me passer le sel, s’il vous plaît ?"],
   mcq:[
    ["(À un ami) ___ venir au réveillon ?",["Tu veux","Vous voulez","Il veut"],"un ami → tu"],
    ["(À votre directrice) ___ venir à notre fête ?",["Voudriez-vous","Tu veux","Veux-tu"],"votre directrice → vous"],
    ["Je ___ de la dinde, s’il vous plaît.",["voudrais","veut","voulez"],"une demande polie"],
    ["— Tu viens ? — ___ ! J’arrive à 20 heures.",["Avec plaisir","Malheureusement","Je suis désolé"],"La personne accepte."],
    ["C’est gentil, ___ je ne peux pas.",["mais","et","donc"],"un contraste"],
    ["___-vous me passer le sel ?",["Pourriez","Pourrais","Pouvoir"],"vous → -iez"]],
   gap:[
    ["Ça te dit ___ venir chez nous ?","de","Ça te dit de + infinitif"],
    ["Je suis ___, mais je travaille ce jour-là.","désolé|désolée","sorry"],
    ["Merci ___ l’invitation !","pour|de","merci pour + nom"],
    ["Qu’est-ce que je peux ___ ? Un dessert ?","apporter","to bring"],
    ["Avec ___ ! J’adore les fêtes de famille.","plaisir|joie|grand plaisir","with pleasure"],
    ["J’___ (aimer) venir, mais je suis malade.","aimerais","conditionnel : -ais"]],
   order:[["Voudriez-vous|venir|pour|le réveillon ?"],["Merci|beaucoup|pour|votre invitation !"],["Je|suis désolée,|mais|je ne peux pas|venir."],["Pourriez-vous|me passer|le pain,|s’il vous plaît ?"]],
   fix:[
    ["Tu voulez venir ce soir ?","Tu veux venir ce soir ?|Vous voulez venir ce soir ?","tu → veux"],
    ["Merci pour invites-moi.","Merci pour l’invitation.|Merci pour ton invitation.|Merci pour votre invitation.|Merci de m’inviter.","merci pour + nom"],
    ["Je voudrais viens avec un ami.","Je voudrais venir avec un ami.","je voudrais + infinitif"],
    ["Pourriez-vous passes-moi le sel ?","Pourriez-vous me passer le sel ?","pourriez-vous + infinitif"]]
 },
 { id:"g9", icon:"⚖️", title:"Comparer les Noëls",
   rule:`<table class="rule-table"><tr><th></th><th>avec un adjectif</th><th>avec un nom</th></tr>
   <tr><td>➕</td><td><b>plus</b> grand <b>que</b></td><td><b>plus de</b> neige <b>que</b></td></tr>
   <tr><td>➖</td><td><b>moins</b> froid <b>que</b></td><td><b>moins de</b> cadeaux <b>que</b></td></tr>
   <tr><td>🟰</td><td><b>aussi</b> beau <b>que</b></td><td><b>autant de</b> desserts <b>que</b></td></tr>
   <tr><td>🏆</td><td><b>le / la / les plus</b> beau(x) / belle(s)</td><td><b>le plus de</b> cadeaux</td></tr></table>
   <p>⚠️ bon → <b>meilleur(e)</b> → <b>le meilleur / la meilleure</b> · bien → <b>mieux</b> → <b>le mieux</b></p>
   <p><i>La bûche est <b>meilleure</b> que la tarte. (adjectif) · Ma mère cuisine <b>mieux</b> que moi. (verbe)</i></p>`,
   en:"Plus/moins/aussi + adjective + que; plus de/moins de/autant de + noun + que. Careful: bon becomes meilleur (better, with a noun), bien becomes mieux (better, with a verb). The adjective agrees with the noun.",
   examples:["Il fait plus chaud en Guadeloupe qu’au Québec.","Le 24 est aussi important que le 25.","C’est le plus beau sapin de la ville.","La bûche de ma mère est meilleure que ma bûche."],
   mcq:[
    ["Il fait ___ froid à Québec qu’à Marseille.",["plus","moins","aussi"],"Québec : -15 °C ; Marseille : 8 °C"],
    ["Cette bûche est ___ que l’autre.",["meilleure","plus bonne","mieux"],"bon → meilleur"],
    ["Notre sapin est ___ grand que votre sapin : deux mètres tous les deux.",["aussi","autant","plus"],"🟰 avec un adjectif"],
    ["Il y a ___ neige en Alsace qu’à La Réunion.",["plus de","plus","moins"],"➕ avec un nom → de"],
    ["C’est ___ beau marché de Noël de France !",["le plus","plus","la plus"],"🏆 marché = masculin"],
    ["Mon père cuisine ___ que moi.",["mieux","meilleur","plus bien"],"avec un verbe → mieux"]],
   gap:[
    ["En décembre, il fait ___ chaud à Abidjan qu’à Paris.","plus","➕"],
    ["Un petit sapin est ___ cher qu’un grand sapin.","moins","➖"],
    ["Le 25 est ___ important que le 24 pour moi : j’aime les deux !","aussi","🟰 avec un adjectif"],
    ["J’ai reçu ___ de cadeaux que toi : cinq chacun !","autant","🟰 avec un nom"],
    ["C’est la ___ (bon) dinde de ma vie !","meilleure","bon → ? (féminin)"],
    ["Noël est plus calme ___ le Nouvel An.","que","la comparaison"]],
   order:[["Il|fait|plus chaud|en Guadeloupe|qu’à Paris."],["C’est|le plus beau|cadeau|de ma vie !"],["Ma mère|cuisine|mieux|que|moi."],["Il y a|moins de|neige|que l’année dernière."]],
   fix:[
    ["Ce gâteau est plus bon que l’autre.","Ce gâteau est meilleur que l’autre.","bon → meilleur"],
    ["Il est plus grand de moi.","Il est plus grand que moi.","la comparaison → que"],
    ["Elle chante meilleure que moi.","Elle chante mieux que moi.","avec un verbe → mieux"],
    ["J’ai plus cadeaux que toi.","J’ai plus de cadeaux que toi.","plus + de + nom"]]
 }
];


/* ---------------------------------------------------------
   5. SPEAK & WRITE
   --------------------------------------------------------- */
const DIALOGUES = [
 { title:"1. 📞 L’invitation (au téléphone)", setting:"Céline, à Strasbourg, appelle son amie anglaise Emily au début du mois de décembre.",
   en:"Céline, in Strasbourg, calls her English friend Emily in early December.",
   lines:[
    ["Céline","Allô, Emily ? C’est Céline. Comment vas-tu ?","Hello, Emily? It’s Céline. How are you?"],
    ["Emily","Très bien, merci ! Et toi ?","Very well, thanks! And you?"],
    ["Céline","Ça va ! Dis-moi, qu’est-ce que tu fais à Noël ?","I’m fine! Tell me, what are you doing for Christmas?"],
    ["Emily","Rien de spécial. Pourquoi ?","Nothing special. Why?"],
    ["Céline","Nous faisons le réveillon à la maison. Tu veux venir ?","We’re having Christmas Eve dinner at home. Do you want to come?"],
    ["Emily","Oh, avec plaisir ! C’est très gentil. À quelle heure ?","Oh, I’d love to! That’s very kind. What time?"],
    ["Céline","Vers 19 h 30. On mange à 20 heures.","Around 7.30 pm. We eat at 8."],
    ["Emily","Parfait. Qu’est-ce que je peux apporter ?","Perfect. What can I bring?"],
    ["Céline","Juste ta bonne humeur… et peut-être un dessert anglais !","Just your good mood… and maybe an English dessert!"]]},
 { title:"2. 🌲 Choisir le sapin (Québec)", setting:"Martin et sa fille Rosalie sont dans une plantation de sapins, au Québec.",
   en:"Martin and his daughter Rosalie are at a tree farm in Quebec.",
   lines:[
    ["Rosalie","Papa, regarde celui-là ! Il est énorme !","Dad, look at that one! It’s huge!"],
    ["Martin","Il est trop grand, ma belle. Il ne va pas entrer dans le salon.","It’s too big, sweetheart. It won’t fit in the living room."],
    ["Rosalie","Et celui-ci ? Il est plus petit, mais il est très beau.","And this one? It’s smaller, but it’s very beautiful."],
    ["Martin","Parfait ! Bonjour, monsieur. Il coûte combien, ce sapin ?","Perfect! Hello, sir. How much is this tree?"],
    ["Le vendeur","Soixante dollars. Voulez-vous une scie ?","Sixty dollars. Would you like a saw?"],
    ["Martin","Oui, s’il vous plaît. On va le couper nous-mêmes.","Yes, please. We’re going to cut it ourselves."],
    ["Le vendeur","Et il y a du chocolat chaud dans la cabane.","And there’s hot chocolate in the cabin."],
    ["Rosalie","Oh oui ! J’ai froid aux mains, j’ai oublié mes mitaines !","Oh yes! My hands are cold, I forgot my mittens!"]]},
 { title:"3. 🐑 À la foire aux santons (Provence)", setting:"James visite la foire aux santons avec Magali.",
   en:"James is visiting the santon fair with Magali.",
   lines:[
    ["James","Qu’est-ce que c’est, ces petits personnages ?","What are these little figures?"],
    ["Magali","Ce sont des santons. On les met dans la crèche.","They’re santons. We put them in the nativity scene."],
    ["James","Ils sont magnifiques ! Celui-ci, c’est un boulanger ?","They’re beautiful! Is this one a baker?"],
    ["Magali","Oui ! Et là, c’est le berger avec son mouton.","Yes! And there, that’s the shepherd with his sheep."],
    ["James","Bonjour, madame. Je voudrais le berger, s’il vous plaît.","Hello. I would like the shepherd, please."],
    ["La vendeuse","Très bon choix ! Il coûte dix-huit euros. C’est pour offrir ?","Very good choice! It’s eighteen euros. Is it a present?"],
    ["James","Oui, c’est pour ma mère. Vous pouvez faire un paquet cadeau ?","Yes, it’s for my mother. Can you gift-wrap it?"],
    ["La vendeuse","Bien sûr ! Et voilà. Joyeux Noël !","Of course! Here you are. Merry Christmas!"]]},
 { title:"4. 🥁 Au Chanté Nwèl (Guadeloupe)", setting:"Sarah arrive à un Chanté Nwèl chez la famille Célestin.",
   en:"Sarah arrives at a carol-singing party at the Célestins’ house.",
   lines:[
    ["Murielle","Sarah ! Entre, entre ! Tu as trouvé facilement ?","Sarah! Come in, come in! Did you find it easily?"],
    ["Sarah","Oui, j’ai entendu les tambours dans la rue !","Yes, I heard the drums in the street!"],
    ["Fred","Tiens, voilà les paroles des chants. Tu vas chanter avec nous !","Here are the words of the carols. You’re going to sing with us!"],
    ["Sarah","Oh là là, je chante très mal !","Oh dear, I sing very badly!"],
    ["Fred","Ce n’est pas grave ! L’important, c’est de s’amuser.","It doesn’t matter! The important thing is to have fun."],
    ["Murielle","Tu veux goûter les accras ? Attention, ils sont chauds.","Do you want to try the cod fritters? Careful, they’re hot."],
    ["Sarah","Mmm, c’est délicieux ! Un peu pimenté, mais délicieux.","Mmm, they’re delicious! A bit spicy, but delicious."],
    ["Murielle","Alors, prends encore du boudin. Et après, on danse !","Then have some more black pudding. And after that, we dance!"]]},
 { title:"5. 🎁 On ouvre les cadeaux", setting:"Le matin du 25 décembre, autour du sapin.",
   en:"The morning of December 25th, around the tree.",
   lines:[
    ["Hugo","Réveillez-vous ! Le Père Noël est passé !","Wake up! Santa has been!"],
    ["Mamie","Oh, mon chéri, il est six heures du matin…","Oh, darling, it’s six in the morning…"],
    ["Hugo","Tiens, Mamie, ce cadeau est pour toi.","Here, Grandma, this present is for you."],
    ["Mamie","Pour moi ? Il ne fallait pas ! Oh, un livre de cuisine !","For me? You shouldn’t have! Oh, a cookbook!"],
    ["Hugo","Ça te plaît ? Je l’ai choisi tout seul.","Do you like it? I chose it all by myself."],
    ["Mamie","J’adore ! C’est une très bonne idée. Et toi, qu’est-ce que tu as reçu ?","I love it! It’s a very good idea. And you, what did you get?"],
    ["Hugo","Un vélo ! C’est exactement ce que je voulais !","A bike! It’s exactly what I wanted!"],
    ["Mamie","Tu as été très sage, alors ! Viens me faire un bisou.","You’ve been very good, then! Come and give me a kiss."]]},
 { title:"6. 🍽️ À table ! (Abidjan)", setting:"Le 25 décembre, chez la famille Kouassi. Michael est invité.",
   en:"December 25th, at the Kouassis’ home in Abidjan. Michael is a guest.",
   lines:[
    ["Aya","À table, tout le monde ! Michael, assieds-toi ici.","Dinner’s ready, everyone! Michael, sit here."],
    ["Michael","Merci ! Ça sent très bon. Qu’est-ce que c’est ?","Thank you! It smells very good. What is it?"],
    ["Aya","C’est du kedjenou. C’est du poulet qui cuit très lentement.","It’s kedjenou. It’s chicken that cooks very slowly."],
    ["Serge","Et ça, c’est de l’attiéké. Tu en veux un peu ?","And this is attiéké. Would you like a little?"],
    ["Michael","Volontiers ! C’est pimenté ?","Yes, please! Is it spicy?"],
    ["Serge","Un petit peu… Prends du bissap avec !","A little bit… Have some bissap with it!"],
    ["Michael","C’est vraiment délicieux. Je peux en reprendre ?","It’s really delicious. Can I have some more?"],
    ["Aya","Bien sûr ! Ici, on ne quitte pas la table avec la faim !","Of course! Here, nobody leaves the table hungry!"]]},
 { title:"7. ☕ Au bureau : comparer les Noëls", setting:"Deux collègues parlent de leurs traditions pendant la pause-café. Ils se disent « vous ».",
   en:"Two colleagues talk about their traditions during the coffee break. They use “vous”.",
   lines:[
    ["Mme Hoarau","Alors, monsieur Martin, vous partez en vacances à Noël ?","So, Mr Martin, are you going away for Christmas?"],
    ["M. Martin","Non, nous restons à Lyon. Nous recevons la famille. Et vous ?","No, we’re staying in Lyon. We have family coming. And you?"],
    ["Mme Hoarau","Moi, je rentre à La Réunion. Là-bas, c’est l’été !","I’m going home to Reunion Island. It’s summer there!"],
    ["M. Martin","Quelle chance ! Et qu’est-ce que vous mangez ?","Lucky you! And what do you eat?"],
    ["Mme Hoarau","Un bon cari, et beaucoup de letchis. Et ensuite, nous allons à la plage.","A good curry, and lots of lychees. And then we go to the beach."],
    ["M. Martin","À la plage, à Noël ? C’est plus amusant que chez nous !","To the beach, at Christmas? That’s more fun than at our place!"],
    ["Mme Hoarau","Oui, mais il n’y a pas de neige. Ça me manque un peu !","Yes, but there’s no snow. I miss it a little!"],
    ["M. Martin","Eh bien, passez de très bonnes fêtes !","Well, have a wonderful holiday!"],
    ["Mme Hoarau","Merci, vous aussi ! Et à l’année prochaine !","Thank you, you too! See you next year!"]]},
 { title:"8. 👋 Partir et remercier", setting:"Il est une heure du matin. Emily quitte la maison de Céline et Marc.",
   en:"It’s one in the morning. Emily is leaving Céline and Marc’s house.",
   lines:[
    ["Emily","Il est tard, je vais rentrer. Merci beaucoup pour cette soirée !","It’s late, I’m going to go home. Thank you so much for this evening!"],
    ["Céline","Merci à toi d’être venue ! Et ton dessert était excellent.","Thank you for coming! And your dessert was excellent."],
    ["Emily","J’ai passé un très bon moment. Tout était délicieux.","I had a very good time. Everything was delicious."],
    ["Marc","Attends, prends une boîte de bredele pour demain.","Wait, take a box of biscuits for tomorrow."],
    ["Emily","Oh, c’est trop gentil ! La prochaine fois, c’est chez moi.","Oh, that’s so kind! Next time, it’s at my place."],
    ["Marc","Avec plaisir ! Fais attention sur la route, il y a du verglas.","With pleasure! Be careful on the road, it’s icy."],
    ["Céline","Envoie-nous un message quand tu arrives !","Send us a message when you get home!"],
    ["Emily","Promis ! Bonne nuit, et encore joyeux Noël !","I promise! Good night, and merry Christmas again!"]]}
];

const PHRASES = [
 { icon:"🎄", title:"Souhaiter de bonnes fêtes", items:[
  ["Joyeux Noël !","Merry Christmas!"],["Bonnes fêtes de fin d’année !","Happy Holidays!"],["Bon réveillon !","Have a great Christmas Eve / New Year’s Eve!"],["Bonne année et bonne santé !","Happy New Year and good health!"],["Meilleurs vœux !","Best wishes!"],["Merci, à vous aussi !","Thank you, you too!"],["Passez de belles fêtes en famille !","Have a lovely holiday with your family!"]]},
 { icon:"🚪", title:"Arriver chez quelqu’un", items:[
  ["Entrez, je vous en prie !","Please, come in!"],["Donnez-moi votre manteau.","Let me take your coat."],["Tenez, c’est pour vous.","Here, this is for you."],["Oh, il ne fallait pas !","Oh, you shouldn’t have!"],["Faites comme chez vous.","Make yourself at home."],["Qu’est-ce que je vous sers ?","What can I get you to drink?"],["Votre sapin est magnifique !","Your tree is beautiful!"]]},
 { icon:"🍽️", title:"À table", items:[
  ["Bon appétit !","Enjoy your meal!"],["Pourriez-vous me passer le sel ?","Could you pass me the salt?"],["Vous en reprenez un peu ?","Would you like a little more?"],["Volontiers, c’est délicieux !","Yes please, it’s delicious!"],["Non merci, j’ai très bien mangé.","No thank you, I’ve eaten very well."],["Santé ! À la vôtre !","Cheers!"],["Je peux vous aider à débarrasser ?","Can I help you clear the table?"]]},
 { icon:"🎁", title:"Offrir et recevoir un cadeau", items:[
  ["Tiens, c’est pour toi. J’espère que ça va te plaire !","Here, it’s for you. I hope you’ll like it!"],["C’est juste une petite attention.","It’s just a little something."],["Comme c’est gentil !","How kind!"],["C’est exactement ce que je voulais !","It’s exactly what I wanted!"],["Ça me plaît beaucoup.","I like it a lot."],["Merci, ça me touche.","Thank you, I’m touched."]]},
 { icon:"💬", title:"Bavarder à Noël", items:[
  ["Qu’est-ce que vous faites pour Noël ?","What are you doing for Christmas?"],["Vous partez ou vous restez ici ?","Are you going away or staying here?"],["Vous êtes prêt pour les fêtes ?","Are you ready for the holidays?"],["Vous avez passé un bon Noël ?","Did you have a good Christmas?"],["Qu’est-ce que tu as reçu ?","What did you get?"],["Et pour le Nouvel An, tu as des projets ?","And do you have plans for New Year?"]]},
 { icon:"👋", title:"Partir et remercier", items:[
  ["Merci beaucoup pour votre accueil.","Thank you very much for having us."],["Nous avons passé une excellente soirée.","We had an excellent evening."],["C’était un vrai plaisir.","It was a real pleasure."],["La prochaine fois, c’est chez nous !","Next time, it’s at our place!"],["Rentrez bien !","Get home safely!"],["À l’année prochaine !","See you next year!"]]}
];

const WRITING = [
 { id:"inv", title:"📩 Une invitation", en:"An invitation",
  tips:["Commencez par « Cher… » (homme), « Chère… » (femme) ou « Bonjour… ».","Donnez le jour, l’heure et le lieu.","Dites qui vient et ce qu’on va manger.","Demandez une réponse.","Terminez avec « Bises » (un ami) ou « Cordialement » (un collègue)."],
  tipsEn:"Greeting → day, time, place → who and what → ask for a reply → ending: “Bises” for friends, “Cordialement” for colleagues.",
  models:{
   A2:"Objet : Noël à la maison 🎄\n\nBonjour Emily,\n\nCette année, je fais le réveillon à la maison. Tu veux venir ?\n\nC’est le 24 décembre à 19 h 30. Mes parents et ma sœur viennent aussi.\n\nTu peux me répondre avant le 15 décembre ?\n\nBises,\nCéline",
   B1:"Objet : Et si on passait Noël ensemble ? 🎄\n\nChère Emily, cher Tom,\n\nCette année, c’est nous qui organisons le réveillon, et nous serions ravis de vous accueillir à Strasbourg.\n\nNous vous attendons le 24 décembre à partir de 19 h 30. Mes parents et la famille de mon frère seront là, donc les enfants ne s’ennuieront pas !\n\nNe vous inquiétez pas pour le repas : nous nous occupons de tout. Pourriez-vous me donner votre réponse avant le 15 décembre ?\n\nEn espérant vous voir très bientôt,\n\nBien amicalement,\nCéline"}},
 { id:"yes", title:"✅ Accepter", en:"Accepting an invitation",
  tips:["Remerciez la personne.","Dites oui avec enthousiasme.","Confirmez l’heure ou posez une question.","Proposez d’apporter quelque chose."],
  tipsEn:"Say thank you → say yes → confirm the time → offer to bring something.",
  models:{
   A2:"Bonjour Céline,\n\nMerci beaucoup pour ton invitation ! Je viens avec plaisir.\n\nJ’arrive à 19 h 30. Je peux apporter un dessert ?\n\nÀ bientôt !\nEmily",
   B1:"Chère Céline,\n\nQuelle bonne surprise ! Nous acceptons ton invitation avec grand plaisir. Nous n’avons jamais passé Noël en France, alors nous sommes très impatients.\n\nNous arriverons vers 19 h 30. Est-ce que tu veux que j’apporte quelque chose ? Je pourrais préparer un dessert anglais.\n\nEncore merci et à très bientôt,\nEmily"}},
 { id:"no", title:"❌ Refuser poliment", en:"Declining politely",
  tips:["Remerciez la personne.","Dites que vous êtes désolé(e) et donnez une raison.","Proposez un autre moment.","Souhaitez de bonnes fêtes."],
  tipsEn:"Say thank you → say sorry and give a reason → suggest another time → send your wishes.",
  models:{
   A2:"Bonjour Céline,\n\nMerci pour l’invitation, c’est très gentil. Je suis désolée, je ne peux pas venir : je vais chez mes parents en Écosse.\n\nOn peut se voir en janvier ?\n\nJoyeux Noël !\nEmily",
   B1:"Chère Céline,\n\nMerci beaucoup d’avoir pensé à nous. Malheureusement, nous ne pourrons pas venir cette année, car nous avons déjà promis aux parents de Tom de passer Noël avec eux à Édimbourg.\n\nJe suis vraiment désolée de manquer ton réveillon ! Et si on se retrouvait en janvier pour manger la galette des rois ?\n\nNous vous souhaitons de très belles fêtes,\nEmily"}},
 { id:"thanks", title:"💌 Un mot de remerciement", en:"A thank-you note",
  tips:["Dites merci pour l’accueil ou pour le cadeau.","Racontez un bon moment (passé composé, imparfait).","Faites un compliment sur le repas.","Terminez avec un souhait pour la nouvelle année."],
  tipsEn:"Say thank you → remember a nice moment → compliment the food → a New Year wish.",
  models:{
   A2:"Chers Murielle et Fred,\n\nMerci pour ce merveilleux Noël ! J’ai passé un très bon moment avec votre famille.\n\nLe jambon était délicieux et j’ai adoré la musique.\n\nBonne année !\nBises,\nSarah",
   B1:"Chers Murielle et Fred,\n\nJe voulais vous remercier encore une fois pour votre accueil. C’était mon premier Noël sous les tropiques, et je ne l’oublierai jamais !\n\nLe repas était délicieux ; je rêve encore de votre jambon à l’ananas. Mon moment préféré, c’était quand tout le monde chantait et dansait dans le jardin.\n\nMerci aussi pour la bouteille de schrubb : je l’ai fait goûter à mes parents, qui ont adoré.\n\nJe vous souhaite une très belle année, pleine de joie et de musique. La prochaine fois, c’est moi qui vous invite !\n\nJe vous embrasse,\nSarah"}},
 { id:"card", title:"🎴 Une carte de vœux", en:"A greeting card",
  tips:["Écrivez un message court et chaleureux.","Utilisez « Je te souhaite… » ou « Je vous souhaite… » + un nom.","Pour un client ou un collègue : « Meilleurs vœux » et « Cordialement »."],
  tipsEn:"Short and warm. “Je te / vous souhaite” + noun. For clients or colleagues: “Meilleurs vœux”, “Cordialement”.",
  models:{
   A2:"Joyeux Noël et bonne année ! 🎄\nGros bisous,\nAnna\n\n—\n\nBonnes fêtes à toute la famille !\nAmicalement,\nPaul",
   B1:"Je vous souhaite un Noël plein de douceur et une très belle année. Que tous vos projets se réalisent !\nJe vous embrasse,\nAnna\n\n—\n\nToute l’équipe vous présente ses meilleurs vœux pour la nouvelle année et vous remercie de votre confiance.\nCordialement,\nL’équipe SpeakEasyTisha"}}
];

const DISCUSS = [
 { title:"🎄 Mes traditions de Noël", grammar:"le présent, toujours / souvent / jamais",
   qs:[
    ["Où est-ce que vous passez Noël, d’habitude ?","D’habitude, je passe Noël chez mes parents.","D’habitude, je passe Noël avec ma famille chez mes parents. Nous sommes une quinzaine, alors c’est très animé !"],
    ["Est-ce que vous ouvrez les cadeaux le 24 ou le 25 ?","J’ouvre les cadeaux le 25, le matin.","Dans ma famille, on ouvre les cadeaux le 25 au matin. Les enfants se réveillent toujours trop tôt !"],
    ["Vous préférez un vrai sapin ou un sapin artificiel ?","Je préfère un vrai sapin. Il sent bon.","Je préfère un vrai sapin parce que j’adore son odeur, même s’il perd ses aiguilles partout."],
    ["Quelle est votre tradition préférée ?","Ma tradition préférée, c’est décorer le sapin.","Ce que je préfère, c’est décorer le sapin avec mes enfants, en musique et avec un bon chocolat chaud."]]},
 { title:"🍽️ La cuisine de Noël", grammar:"les articles, la comparaison",
   qs:[
    ["Qu’est-ce que vous mangez à Noël ?","Je mange de la dinde et des légumes.","En général, nous mangeons de la dinde avec des pommes de terre et beaucoup de sauce. En dessert, il y a un gâteau aux fruits."],
    ["Qui fait la cuisine dans votre famille ?","Ma mère fait la cuisine. Je l’aide.","C’est surtout mon père qui cuisine, mais je m’occupe toujours des desserts. C’est un travail d’équipe !"],
    ["Quel plat français ou francophone voulez-vous goûter ?","Je voudrais goûter la tourtière.","J’aimerais beaucoup goûter le jambon à l’ananas de Guadeloupe, parce que j’adore le mélange sucré-salé."],
    ["Aimez-vous les longs repas ?","Oui, j’aime les longs repas en famille.","Oui, parce qu’on a le temps de parler. Mais après quatre heures à table, j’ai besoin de marcher un peu !"]]},
 { title:"🎁 Les cadeaux", grammar:"le passé composé",
   qs:[
    ["Quel est le plus beau cadeau que vous avez reçu ?","Mon plus beau cadeau, c’est un vélo.","Le plus beau cadeau que j’ai reçu, c’est un voyage à Paris. Mes enfants avaient tout organisé, j’étais très émue !"],
    ["Vous préférez offrir ou recevoir des cadeaux ?","Je préfère offrir des cadeaux.","Je préfère offrir des cadeaux. J’adore voir le visage des gens quand ils ouvrent un paquet que j’ai choisi pour eux."],
    ["Avez-vous déjà reçu un cadeau bizarre ?","Oui, j’ai reçu un pull très moche !","Oui ! Un jour, ma tante m’a offert un vase vraiment étrange. J’ai dit : « Oh, comme c’est original ! »"],
    ["Quand est-ce que vous achetez vos cadeaux ?","J’achète mes cadeaux en novembre.","Je me dis toujours que je vais les acheter en novembre, mais finalement je cours dans les magasins le 23 décembre !"]]},
 { title:"🧒 Souvenirs d’enfance", grammar:"l’imparfait et le passé composé",
   qs:[
    ["Que faisiez-vous à Noël quand vous étiez enfant ?","J’allais chez mes grands-parents.","Quand j’étais enfant, nous allions à la ferme de mes grands-parents. On jouait dehors et ma grand-mère préparait des gâteaux."],
    ["Est-ce que vous croyiez au Père Noël ?","Oui, je croyais au Père Noël jusqu’à sept ans.","Oui, j’y croyais jusqu’à huit ans. Un soir, j’ai vu mon père qui mettait les cadeaux sous le sapin !"],
    ["Racontez un Noël inoubliable.","Un jour, il a neigé. C’était magnifique !","Une année, il a tellement neigé que nous sommes restés bloqués chez ma tante pendant trois jours. C’était génial !"],
    ["Est-ce que vous écriviez au Père Noël ?","Oui, j’écrivais une longue lettre.","Oui, je lui écrivais de très longues lettres avec des dessins, et je demandais toujours trop de jouets !"]]},
 { title:"🌍 Comparer les cultures", grammar:"plus, moins, aussi… que",
   qs:[
    ["Quelle est la différence entre un Noël en France et dans votre pays ?","En France, on fait un grand repas le 24.","La plus grande différence, c’est qu’en France, le repas le plus important est souvent le 24 au soir. Chez moi, c’est le 25 à midi."],
    ["Quelle maison avez-vous préférée ? Pourquoi ?","J’ai préféré la Guadeloupe, parce que j’aime la musique.","J’ai préféré la maison en Guadeloupe : l’ambiance est chaleureuse, tout le monde chante et on peut aller à la plage !"],
    ["Quelle tradition voulez-vous adopter ?","Je veux adopter les treize desserts !","J’aimerais adopter la tradition des treize desserts, parce que chacun peut en apporter un."],
    ["Préférez-vous un Noël sous la neige ou à la plage ?","Je préfère un Noël sous la neige.","Pour moi, un Noël sous la neige est plus magique, mais je voudrais essayer la plage au moins une fois !"]]},
 { title:"📆 Mes projets", grammar:"le futur proche et le futur simple",
   qs:[
    ["Qu’est-ce que vous allez faire au prochain Noël ?","Je vais rester chez moi avec ma famille.","Au prochain Noël, nous allons inviter toute la famille pour la première fois. Je suis un peu stressé, mais très content !"],
    ["Qu’est-ce que vous allez cuisiner ?","Je vais faire une bûche au chocolat.","Je vais essayer une nouvelle recette : une bûche au chocolat et aux marrons. J’espère que ce sera réussi !"],
    ["Quelles sont vos bonnes résolutions ?","Je vais parler français tous les jours.","Cette année, je parlerai français tous les jours, même cinq minutes. Et je ferai plus de sport… peut-être !"],
    ["Dans quel lieu francophone voulez-vous aller ?","Je voudrais aller au Québec.","Un jour, j’irai au Québec en hiver. Je mangerai de la tourtière et je mettrai une tuque !"]]},
 { title:"🏠 Recevoir et être invité", grammar:"le conditionnel de politesse, tu / vous",
   qs:[
    ["Vous préférez recevoir ou être invité ?","Je préfère être invité. C’est moins de travail !","Je préfère recevoir, parce que j’adore décorer la table et cuisiner pour mes amis, même si c’est fatigant."],
    ["Qu’est-ce que vous apportez quand vous êtes invité ?","J’apporte du vin ou des fleurs.","En général, j’apporte une bouteille de vin ou un bouquet de fleurs. Pour des amis proches, je fais un gâteau."],
    ["Que dites-vous si vous n’aimez pas un plat ?","Je dis : « Non merci, j’ai bien mangé. »","Je goûte toujours un petit peu, puis je dis : « C’est très bon, mais je n’ai plus très faim. »"],
    ["À qui dites-vous « tu » et à qui dites-vous « vous » ?","Je dis « tu » à mes amis et « vous » à mon directeur.","Je tutoie ma famille et mes amis, mais je vouvoie les personnes que je ne connais pas. Si j’hésite, je dis « vous »."]]}
];

/* ---------------------------------------------------------
   6. GAME DATA
   --------------------------------------------------------- */
const ADVENT = [
 ["Comment s’appelle le grand repas du 24 décembre ?",["le réveillon","le petit-déjeuner","le goûter"],"On réveillonne aussi le 31 décembre, pour le Nouvel An."],
 ["Complétez : ___ étoile est en haut du sapin.",["L’","Le","La"],"Devant une voyelle, le et la deviennent l’."],
 ["Dans quelle région mange-t-on treize desserts ?",["en Provence","en Alsace","au Québec"],"Treize : Jésus et ses douze apôtres."],
 ["Que mettent les enfants français au pied du sapin ?",["leurs chaussures","leurs chapeaux","leurs livres"],"Le Père Noël met les cadeaux dans les chaussures ou à côté."],
 ["Que veut dire « Il ne fallait pas ! » ?",["You shouldn’t have!","You must not!","It wasn’t there!"],"On le dit pour remercier après un cadeau."],
 ["Quel est le fruit de Noël à La Réunion ?",["le letchi","la pomme","la fraise"],"C’est l’été là-bas : les letchis sont mûrs."],
 ["Complétez : Nous ___ le sapin.",["décorons","décorez","décorent"],"nous → -ons"],
 ["Une « tuque », au Québec, c’est…",["un bonnet","un gâteau","un sapin"],"Et les moufles s’appellent des mitaines."],
 ["Un santon, c’est…",["un petit personnage en argile","un bonbon","une chanson"],"On les met dans la crèche provençale."],
 ["Le Père Noël descend par…",["la cheminée","la fenêtre","l’ascenseur"],"Et s’il n’y a pas de cheminée ? C’est de la magie !"],
 ["Complétez : Il n’y a pas ___ neige à Abidjan.",["de","de la","la"],"Après « pas » → de."],
 ["Où chante-t-on aux « Chanté Nwèl » ?",["en Guadeloupe","en Alsace","à Paris"],"Et aussi en Martinique, avec des tambours !"],
 ["La tourtière, c’est…",["un pâté à la viande","une tortue","une danse"],"C’est le grand classique du réveillon québécois."],
 ["Quel animal tire le traîneau ?",["le renne","la reine","le raisin"],"Attention : un renne (reindeer), une reine (queen) !"],
 ["Complétez : J’habite ___ Québec.",["au","en","aux"],"le Québec = masculin → au. Mais on dit « à Québec » pour la ville."],
 ["La bûche de Noël est un gâteau en forme de…",["morceau de bois","sapin","étoile"],"Avant, on brûlait une vraie bûche dans la cheminée."],
 ["Le féminin de « bon », au comparatif ?",["meilleure","plus bonne","mieux"],"Cette bûche est meilleure que l’autre."],
 ["Que dit-on avant de boire ensemble ?",["Santé !","Pardon !","Bonne nuit !"],"On dit aussi « À la vôtre ! » ou « Tchin-tchin ! »"],
 ["Complétez : Hier, elle ___ arrivée à midi.",["est","a","as"],"arriver → être"],
 ["Le 20 décembre est un jour férié…",["à La Réunion","en Provence","au Québec"],"On fête la fin de l’esclavage, abolie en 1848."],
 ["Tu me manques =",["I miss you","You miss me","You missed the bus"],"En français, c’est l’inverse : « tu manques à moi »."],
 ["L’attiéké, c’est de la semoule de…",["manioc","maïs","chocolat"],"C’est une spécialité de Côte d’Ivoire."],
 ["Que mange-t-on en janvier ?",["la galette des rois","le gros souper","les accras de Pâques"],"Si vous trouvez la fève, vous êtes le roi ou la reine !"],
 ["Que souhaite-t-on à partir du 1er janvier ?",["Bonne année !","Bon appétit !","Bon voyage !"],"Et aussi « Bonne santé ! » et « Meilleurs vœux ! » 🎆"]
];
const SORT_FOODS = { al:["les bredele","la dinde aux marrons","le munster"], pr:["les calissons","la pompe à l’huile","le nougat noir et blanc"], gp:["le jambon à l’ananas","les accras de morue","le schrubb"],
 re:["les letchis","le cari et le rougail","les samoussas"], qc:["la tourtière","le sucre à la crème","le ketchup aux fruits"], ci:["le kedjenou","l’attiéké","le jus de bissap"] };

/* jokes: [question, answer, English explanation, speaking challenge] */
const PAPILLOTES = [
 ["Que dit un sapin qui arrive en retard le soir de Noël ?","« Je vais me faire enguirlander ! »","“Se faire enguirlander” = to get told off, and also to be covered in garlands!","Décrivez votre sapin (ou le sapin de vos rêves)."],
 ["Comment appelle-t-on un chat tombé dans un pot de peinture à Noël ?","Un chat-peint de Noël !","“Chat peint” (painted cat) sounds like “sapin”, a Christmas tree.","Est-ce que vous avez un animal ? Parlez de lui."],
 ["Que mange un bonhomme de neige au petit-déjeuner ?","Des flocons !","“Flocons” are snowflakes, and also cereal flakes.","Que mangez-vous au petit-déjeuner le 25 décembre ?"],
 ["Quel est le fruit préféré des professeurs d’histoire ?","Les dattes !","“Dattes” (the fruit) sounds exactly like “dates”.","Quelle est votre date préférée de l’année ? Pourquoi ?"],
 ["Que fait une fraise sur un cheval ?","Tagada, tagada, tagada !","“Tagada” is the sound of a horse, and also a famous French strawberry sweet.","Quels bonbons aimiez-vous quand vous étiez enfant ?"],
 ["Quel est l’animal le plus heureux ?","Le hibou, parce que sa femme est chouette !","“Une chouette” is an owl; “chouette” also means great.","Qu’est-ce qui vous rend heureux à Noël ?"],
 ["Quel est le comble pour un électricien le soir de Noël ?","Ne pas être au courant !","“Être au courant” = to be informed; “courant” is also electric current.","Est-ce que vous aimez les maisons très décorées ?"],
 ["Que dit une imprimante dans l’eau ?","« J’ai papier ! »","It sounds like “J’ai pas pied !” (I’m out of my depth).","Aimeriez-vous passer Noël à la plage ?"],
 ["Pourquoi les sapins de Noël sont-ils inquiets ?","Parce qu’ils ont les boules !","“Avoir les boules” = to be upset or scared (informal).","De quoi aviez-vous peur quand vous étiez petit(e) ?"],
 ["Quelle est la danse préférée du Père Noël ?","La valse des cadeaux… il les emballe tous !","“Emballer” = to wrap, and also to charm (informal).","Quel cadeau allez-vous offrir au prochain Noël ?"]
];
const TRUE_FALSE = [
 ["En Alsace, le 26 décembre est un jour férié.",true],["Le gros souper de Provence est un repas avec beaucoup de viande.",false],["À La Réunion, Noël est en hiver.",false],
 ["Le Québec est une province du Canada.",true],["La Guadeloupe est une île française.",true],["On dit « J’habite en Paris ».",false],["Un lutin aide le Père Noël.",true],
 ["Le schrubb est une boisson sans alcool.",false],["« Offrir » veut dire « donner un cadeau ».",true],["Le participe passé de « ouvrir » est « ouvert ».",true],["Au Québec, « magasiner » veut dire « cuisiner ».",false],
 ["Le kedjenou est un dessert au chocolat.",false],["On dit « beaucoup de cadeaux ».",true],["Le marché de Noël de Strasbourg existe depuis 1570.",true],["La Côte d’Ivoire est en Europe.",false],
 ["« Tu me manques » veut dire « I miss you ».",true],["Il y a douze desserts en Provence à Noël.",false],["« Réveillonner », c’est faire la fête le soir du 24 ou du 31 décembre.",true]
];
const QUIZ_SHOW = [
 { cat:"📚 Mots", qs:[["Comment dit-on « a gift » en français ?","un cadeau"],["Citez trois décorations du sapin.","par exemple : une boule, une guirlande, une étoile, un ange…"],["Comment dit-on « leftovers » ?","les restes"],["Quel est le contraire de « emballer » ?","déballer"],["Quelle est la différence entre « un renne » et « une reine » ?","Un renne est l’animal du Père Noël ; une reine est la femme du roi."]]},
 { cat:"🏠 Maisons", qs:[["Dans quelle maison mange-t-on de la tourtière ?","au Québec"],["Où fait-on des bredele ?","en Alsace"],["Où boit-on du bissap ?","en Côte d’Ivoire"],["Quelle île fête la fin de l’esclavage le 20 décembre ?","La Réunion"],["Que plante-t-on en Provence le 4 décembre ?","du blé (le blé de la Sainte-Barbe)"]]},
 { cat:"🍽️ Cuisine", qs:[["Quel gâteau ressemble à un morceau de bois ?","la bûche de Noël"],["Avec quel fruit prépare-t-on le jambon de Noël en Guadeloupe ?","l’ananas"],["Qu’est-ce que l’attiéké ?","de la semoule de manioc"],["Citez deux des treize desserts.","par exemple : le nougat, les calissons, les dattes, les noix, la pompe à l’huile…"],["Comment s’appellent les plats du repas, dans l’ordre ?","l’apéritif, l’entrée, le plat principal, le fromage, le dessert"]]},
 { cat:"✏️ Grammaire", qs:[["Complétez : Nous ___ (manger) de la dinde.","mangeons"],["Au, en ou à : Il neige ___ Québec (la province).","au"],["Quel est le participe passé de « offrir » ?","offert"],["Corrigez : « J’ai allé à la messe. »","Je suis allé(e) à la messe."],["Mettez à l’imparfait : « Nous faisons des gâteaux. »","Nous faisions des gâteaux."]]},
 { cat:"🌍 Francophonie", qs:[["Citez une île française.","par exemple : la Guadeloupe, la Martinique, La Réunion, la Corse…"],["Dans quel pays est la ville d’Abidjan ?","en Côte d’Ivoire"],["Quel est le nom actuel des « DOM-TOM » ?","l’outre-mer (ou DROM-COM)"],["Citez deux pays francophones en Europe.","par exemple : la Belgique, la Suisse, le Luxembourg, Monaco…"],["Que veut dire « un courriel » au Québec ?","un e-mail"]]},
 { cat:"🎁 Traditions", qs:[["Que dit-on le 25 décembre ?","Joyeux Noël !"],["Comment s’appelle le grand repas du 24 au soir ?","le réveillon"],["Quel gâteau mange-t-on en janvier, avec une fève ?","la galette des rois (ou le gâteau des rois en Provence)"],["Que place-t-on dans la crèche provençale ?","des santons"],["Racontez votre meilleur souvenir de Noël en trois phrases !","(réponse libre : au passé composé et à l’imparfait)"]]}
];
const TABOO = [
 ["le Père Noël",["barbe","rouge","cadeaux","pôle Nord"]],["un renne",["traîneau","animal","Père Noël","tirer"]],["une cheminée",["feu","toit","descendre","chaud"]],["un sapin",["arbre","vert","décorer","boules"]],
 ["un bonhomme de neige",["froid","carotte","blanc","hiver"]],["la dinde",["manger","oiseau","four","marrons"]],["le papier cadeau",["emballer","paquet","couleur","ruban"]],["la bûche",["gâteau","dessert","bois","chocolat"]],
 ["un lutin",["petit","aider","Père Noël","jouets"]],["le calendrier de l’Avent",["décembre","24","chocolat","ouvrir"]],["les restes",["manger","lendemain","frigo","fini"]],["une étoile",["haut","sapin","ciel","briller"]],
 ["la neige",["blanc","froid","tomber","hiver"]],["une bougie",["lumière","feu","allumer","table"]],["la plage",["mer","sable","nager","soleil"]],["les huîtres",["mer","citron","ouvrir","manger"]],
 ["un santon",["crèche","Provence","argile","petit"]],["la tourtière",["Québec","viande","pâté","manger"]],["les letchis",["fruit","rouge","La Réunion","été"]],["un tambour",["musique","taper","bruit","Guadeloupe"]],
 ["une tuque",["tête","chaud","Québec","bonnet"]],["le réveillon",["24","repas","soir","famille"]],["une invitation",["venir","fête","carte","répondre"]],["un cadeau",["offrir","paquet","Noël","recevoir"]]
];
const WOULD_RATHER = [
 ["passer Noël à la plage 🏖️","passer Noël sous la neige ❄️"],["ouvrir les cadeaux le 24","ouvrir les cadeaux le 25"],["manger treize desserts 🍬","manger une énorme bûche 🪵"],["offrir des cadeaux 🎁","recevoir des cadeaux 🎁"],
 ["organiser le réveillon","être invité"],["chanter devant tout le monde 🎤","danser devant tout le monde 💃"],["avoir un grand cadeau","avoir dix petits cadeaux"],["être le Père Noël pendant un jour 🎅","être un lutin pendant un jour 🧝"],
 ["manger des huîtres 🦪","manger de la tourtière 🥧"],["fêter Noël avec 30 personnes","fêter Noël avec 3 personnes"],["regarder un film 🎬","jouer à un jeu de société 🎲"],["aller au marché de Noël 🛖","aller patiner ⛸️"],
 ["visiter Strasbourg 🥨","visiter la Guadeloupe 🌴"],["dormir dans un igloo ❄️","dormir dans un hamac 🌺"],["cuisiner pour vingt personnes 👩‍🍳","faire la vaisselle pour vingt personnes 🧽"],["voir un volcan 🌋","voir des aurores boréales 🌌"]
];
const MYSTERY_GIFTS = [
 ["🧸","un ours en peluche"],["🚲","un vélo"],["🧣","une écharpe"],["📱","un téléphone"],["📚","un livre"],["🍫","une boîte de chocolats"],["🎲","un jeu de société"],["🌸","du parfum"],["🧦","des chaussettes"],
 ["⌚","une montre"],["🎸","une guitare"],["🧩","un puzzle"],["☕","une tasse"],["🎧","un casque audio"],["🪴","une plante"],["📖","un livre de cuisine"],["🎮","un jeu vidéo"],["🕯️","une bougie parfumée"]
];
const GIFT_QUESTIONS = ["Est-ce que c’est grand ?","Est-ce que c’est en bois ?","Est-ce que c’est en plastique ?","Est-ce que ça se mange ?","Est-ce qu’on peut le porter ?","Est-ce que c’est pour les enfants ?","Est-ce qu’on l’utilise dans la cuisine ?","Est-ce que ça coûte cher ?","Est-ce qu’on peut jouer avec ?","Est-ce que c’est électronique ?","Est-ce qu’on l’utilise tous les jours ?","Est-ce que c’est doux ?"];
const TWO_TRUTHS = [
 ["En Provence, on mange treize desserts.","En Alsace, le 26 décembre est férié.","En Guadeloupe, il neige à Noël.",2],
 ["À La Réunion, Noël est en été.","Le Québec est en Belgique.","Un santon est un petit personnage.",1],
 ["Le renne est un oiseau.","La bûche est un gâteau.","Le schrubb contient du rhum.",0],
 ["L’attiéké vient de Côte d’Ivoire.","Une tuque est un bonnet.","Le réveillon est un petit-déjeuner.",2],
 ["Le marché de Strasbourg existe depuis 1570.","On ouvre le calendrier de l’Avent en juillet.","Les letchis sont des fruits.",1],
 ["La Martinique est en outre-mer.","On parle français à Abidjan.","« Joyeux Noël » se dit au mois d’août.",2]
];
const MINUTE_TOPICS = ["Mon Noël idéal","Le plus beau cadeau de ma vie","Le repas de Noël dans ma famille","Un souvenir de Noël quand j’étais enfant","Noël en France et Noël dans mon pays","Mon film ou ma chanson de Noël","Comment décorer un sapin","Mes bonnes résolutions","Les achats de Noël : j’adore ou je déteste ?","Un cadeau bizarre","Si j’étais le Père Noël…","Mon voyage dans un pays francophone","Noël à la plage : pour ou contre ?"];
const WHEEL_SEGMENTS = [
 {name:"Traditions", color:"#b3202c", src:()=>DISCUSS[0].qs.map(q=>q[0])},{name:"Cuisine", color:"#1f7a58", src:()=>DISCUSS[1].qs.map(q=>q[0])},
 {name:"Cadeaux", color:"#d4a73c", src:()=>DISCUSS[2].qs.map(q=>q[0])},{name:"Souvenirs", color:"#1d3a8a", src:()=>DISCUSS[3].qs.map(q=>q[0])},
 {name:"Cultures", color:"#6a1b4d", src:()=>DISCUSS[4].qs.map(q=>q[0])},{name:"Projets", color:"#145a6b", src:()=>DISCUSS[5].qs.map(q=>q[0])},
 {name:"Invités", color:"#7a1022", src:()=>DISCUSS[6].qs.map(q=>q[0])},{name:"Tu préfères ?", color:"#8a5a00", src:()=>WOULD_RATHER.map(w=>`Vous préférez ${w[0]} ou ${w[1]} ?`)}
];
const SPEAK_DICE = {
 g1:["Décrivez ce que votre famille fait le 24 décembre.","Est-ce que vous envoyez des cartes de vœux ?","Qu’est-ce que votre mère ou votre père cuisine toujours à Noël ?","Qu’est-ce que vous ne faites jamais à Noël ?","Posez trois questions à votre professeur sur ses traditions.","Décrivez une tradition de votre ville."],
 g2:["Qu’est-ce qu’il y a dans votre frigo le 26 décembre ?","Qu’est-ce que vous adorez manger ? Et qu’est-ce que vous détestez ?","Donnez cinq ingrédients pour faire un gâteau.","Qu’est-ce que vous ne mangez pas ?","Commandez un repas de Noël au restaurant.","Décrivez votre sapin : il y a un, une, des…"],
 g3:["Où est-ce que vous habitez ? Et votre famille ?","Dans quels pays francophones voulez-vous aller ?","Où sont les cadeaux ? Donnez trois idées (sous, sur, dans…).","Chez qui passez-vous Noël ?","Décrivez votre salon.","Où fait-il chaud en décembre ? Où fait-il froid ?"],
 g4:["À quelle heure mangez-vous le 25 décembre ?","Quand est votre anniversaire ?","Qu’est-ce que vous faites avant Noël ? Et après ?","Que faites-vous en été ? Et en hiver ?","Depuis quand apprenez-vous le français ?","Racontez votre 25 décembre, heure par heure."],
 g5:["Qu’est-ce que vous avez fait à Noël dernier ?","Qu’est-ce que vous avez mangé ?","Quels cadeaux avez-vous reçus ?","Où êtes-vous allé(e) pendant les dernières vacances ?","Qu’est-ce que vous avez fait hier ?","Posez trois questions au passé composé à votre professeur."],
 g6:["Quand vous étiez petit(e), comment était Noël ?","Croyiez-vous au Père Noël ? Racontez.","Décrivez la maison de vos grands-parents.","Racontez une surprise : il faisait…, soudain…","Que faisiez-vous à dix ans ?","Racontez un Noël raté !"],
 g7:["Qu’est-ce que vous allez faire ce soir ?","Faites trois promesses pour la nouvelle année.","Quel temps fera-t-il demain ?","Où irez-vous pendant les prochaines vacances ?","Qu’est-ce que vous allez cuisiner au prochain Noël ?","Imaginez Noël en 2050."],
 g8:["Invitez votre professeur au réveillon (avec vous).","Invitez un ami (avec tu).","Acceptez une invitation avec enthousiasme.","Refusez une invitation poliment et donnez une raison.","À table, demandez poliment trois choses.","Remerciez la personne qui vous a invité(e)."],
 g9:["Comparez un Noël à Québec et un Noël à La Réunion.","Quel est le meilleur dessert du monde ?","Comparez un vrai sapin et un sapin artificiel.","Qui cuisine le mieux dans votre famille ?","Comparez Noël et le Nouvel An.","Comparez Noël aujourd’hui et quand vous étiez enfant."]
};
/* word games: accents are shown when the letter is found */
const SCRAMBLE_WORDS = [["renne","a reindeer","un"],["cheminée","a chimney","une"],["cadeau","a present","un"],["traîneau","a sleigh","un"],["bougie","a candle","une"],["étoile","a star","une"],["sapin","a Christmas tree","un"],["dinde","a turkey","une"],["guirlande","a garland","une"],["lutin","an elf","un"],["bûche","a Yule log","une"],["neige","snow","la"],["marrons","chestnuts","des"],["huîtres","oysters","des"],["jouet","a toy","un"],["crèche","a nativity scene","une"],["ruban","a ribbon","un"],["réveillon","Christmas Eve dinner","le"],["manteau","a coat","un"],["ananas","a pineapple","un"],["tambour","a drum","un"],["berger","a shepherd","un"]];
const SNOW_WORDS = [["CHEMINÉE","Le Père Noël descend par là."],["TRAÎNEAU","Le véhicule du Père Noël."],["RÉVEILLON","Le grand repas du 24 décembre."],["GUIRLANDE","Une longue décoration brillante."],["BONHOMME DE NEIGE","Il a une carotte pour le nez."],["PAPIER CADEAU","On l’utilise pour emballer."],["PÈRE NOËL","Il a une barbe blanche."],["TREIZE DESSERTS","Une tradition de Provence."],["TOURTIÈRE","Un pâté à la viande du Québec."],["LETCHI","Le fruit de Noël à La Réunion."],["PÔLE NORD","Le Père Noël y habite."],["PAIN D’ÉPICES","Un gâteau au miel."],["JOYEUX NOËL","On le dit le 25 décembre."],["CALENDRIER","Il a 24 petites cases."],["TAMBOUR","On en joue aux Chanté Nwèl."],["MARCHÉ DE NOËL","Strasbourg a le plus célèbre."]];
const WS_WORDS = ["SAPIN","ÉTOILE","CADEAU","RENNE","LUTIN","BOUGIE","NEIGE","BÛCHE","DINDE","ANGE","CRÈCHE","TRAÎNEAU"];
const AVATARS = { "Céline":"👩🏻", Emily:"👱🏻‍♀️", Rosalie:"👧🏻", Martin:"🧔🏻", "Le vendeur":"🧑‍🌾", James:"🧔🏼", Magali:"👩🏽", "La vendeuse":"👩🏻‍🦳", Murielle:"👩🏾", Sarah:"👩🏻‍🦰", Fred:"👨🏾", Hugo:"👦🏻", Mamie:"👵🏼", Aya:"👩🏿", Michael:"👨🏼", Serge:"👨🏿", "Mme Hoarau":"👩🏽", "M. Martin":"👨🏻", Marc:"👨🏼" };
const SURVEY_Q = [["Le cours était clair et bien organisé.","The lesson was clear and well organised."],["Le vocabulaire et la grammaire étaient utiles.","The vocabulary and grammar were useful."],["Les exercices m’ont aidé(e) à pratiquer.","The exercises helped me practise."],["J’ai aimé les jeux.","I enjoyed the games."],["Je me sens plus à l’aise pour parler de Noël en français.","I feel more confident talking about Christmas in French."]];

/* =========================================================
   ENGINE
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
  const icons = ["❄️", "⭐", "🎁", "🎄", "✨", "🔴", "🟢"];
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
const STORE = "speakeasy-noel-a2z-v1";
let state = { ex: {}, stars: {}, advent: {}, survey: {}, comments: "", name: "", home: null, chap: 0, chapDone: {}, passport: {}, mute: false, voice: {}, accent: "fr-FR", voiceOk: false };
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
  speechSynthesis.cancel();
  const lang = $("#accentSel").value, v = pickVoice(lang);
  if (!v && VOICES.length) { /* voices exist, but none is French: do not read French with an English voice */
    if (Date.now() - warned > 8000) { warned = Date.now(); toast("🔇 Pas de voix française sur cet appareil : cliquez sur « 🔊 Voix » en haut."); }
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
const TEST_LINE = "Bonjour et bienvenue ! Je vous souhaite un très joyeux Noël en français.";
function renderVoiceGuide() {
  const box = $("#voiceGuide"); if (!box) return;
  const open = !state.voiceOk || box.dataset.open === "1";
  box.innerHTML = "";
  box.classList.toggle("folded", !open);
  if (!open) {
    const b = el("button", { class: "vg-folded", type: "button" }, `<span class="vg-dot"></span> 🔊 Étape 0 : la voix française <small>· change or install a voice</small> <span class="chev">▼</span>`);
    b.addEventListener("click", () => { box.dataset.open = "1"; renderVoiceGuide(); });
    box.appendChild(b); renderVoiceStatus(); return;
  }
  box.appendChild(el("div", { class: "vg-head" }, `<span class="vg-num">Étape 0</span><div><h2>🔊 Installez la voix française</h2><p>Before you start, let’s make sure you hear a real <b>French accent</b>. It takes about two minutes, and you only do it once.</p></div>`));
  const grid = el("div", { class: "vg-grid" });
  const left = el("div", { class: "vg-test" });
  left.append(el("h3", {}, "1. Test your voice"), el("div", { class: "vg-status", id: "vgStatus", role: "status" }));
  const t = el("button", { class: "btn red big", type: "button" }, "🔊 Tester la voix");
  t.addEventListener("click", () => { warned = 0; speak(TEST_LINE); });
  left.append(t, el("p", { class: "vg-line" }, `« ${TEST_LINE} »`), el("div", { id: "vgPicker" }));
  const ok = el("button", { class: "btn gold", type: "button" }, "✅ J’entends l’accent français ! <small>(I can hear it)</small>");
  ok.addEventListener("click", () => { state.voiceOk = true; box.dataset.open = ""; save(); renderVoiceGuide(); toast("🎄 Parfait ! Choisissez une maison et entrez !"); $("#tabs").scrollIntoView({ behavior: "smooth" }); });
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

/* summer homes: no falling snow on the screen while you are visiting them */
function setSeason() { const h = HOMES[state.home]; document.body.classList.toggle("summer", !!(h && h.summer && $("#panel-experience").classList.contains("active"))); }

/* ---------- global toggles ---------- */
function applyEn() { document.body.classList.toggle("no-en", !$("#enToggle").checked); }
$("#enToggle").addEventListener("change", applyEn);
$("#snowToggle").addEventListener("change", () => document.body.classList.toggle("no-snow", !$("#snowToggle").checked));
$("#muteToggle").addEventListener("change", () => { state.mute = !$("#muteToggle").checked; save(); });
$("#accentSel").value = state.accent || "fr-FR";
$("#accentSel").addEventListener("change", () => {
  state.accent = $("#accentSel").value; save(); renderVoiceGuide();
  const n = { "fr-FR": "🇫🇷 Accent de France", "fr-CA": "🍁 Accent du Québec", "fr-BE": "🇧🇪 Accent belge", "fr-CH": "🇨🇭 Accent suisse" }[state.accent];
  toast(hasExactVoice(state.accent) ? n : n + " : cette voix n’est pas installée sur votre appareil.");
});

/* ---------- tabs ---------- */
$$(".tab").forEach(t => t.addEventListener("click", () => openTab(t.dataset.tab)));
function openTab(name) {
  $$(".tab").forEach(x => x.classList.toggle("active", x.dataset.tab === name));
  $$(".panel").forEach(p => p.classList.toggle("active", p.id === "panel-" + name));
  if (name === "review") renderSummary();
  setSeason();
  const top = $("#tabs").getBoundingClientRect().top + window.scrollY - 60;
  if (window.scrollY > top) window.scrollTo({ top, behavior: "smooth" });
}

/* ---------- stats ---------- */
const TOTAL_EX = GRAMMAR.length * 4 + 2; /* + the culture quiz and the "world" quiz */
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
  const pct = Math.min(100, Math.round((done + played + chaptersDoneCount()) / (TOTAL_EX + totalGames() + 10) * 100));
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
  t.appendChild(el("div", { class: "ukus-item head" }, "<b>🇫🇷 En France</b><b>🍁 Au Québec</b>"));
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
  $("#catIntro").textContent = $("#vocabSearch").value ? "Résultats de la recherche" : (cat ? cat.intro : "Tous les mots de Noël au même endroit !");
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
    $("#fEx").textContent = "« " + w[4] + " »";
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
        fb.innerHTML = ok ? "✅ Correct ! " : `❌ Pas tout à fait. La réponse est : <b>${right}</b>. ${hint ? "💡 " + hint : ""} `;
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
    d.appendChild(el("div", { class: "q-text" }, `<span class="q-num">${i + 1}</span>Construisez la phrase : cliquez sur les mots dans le bon ordre.`));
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
    d.appendChild(el("div", { class: "q-text" }, `<span class="q-num">${i + 1}</span>🔎 <span style="text-decoration:underline wavy #c0392b">${wrong}</span>`));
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
  const rc = el("div", { class: "rule-card" }, `<h3>${u.icon} ${u.title}</h3>${u.rule}<p class="en">🇬🇧 ${u.en}</p><p><b>Exemples :</b></p>`);
  u.examples.forEach(x => { const r = el("div", { class: "rule-ex" }); r.appendChild(sayBtn(x)); r.appendChild(el("span", {}, x)); rc.appendChild(r); });
  a.appendChild(rc);
  renderExercise(a, { id: u.id + "-mcq", title: "Niveau 1 · Choisissez la bonne réponse", level: 1, instr: "Cliquez sur la bonne réponse. La correction est immédiate. ", en: "Click the correct answer.", type: "mcq", items: u.mcq });
  renderExercise(a, { id: u.id + "-gap", title: "Niveau 2 · Complétez", level: 2, instr: "Écrivez le ou les mots manquants, puis cliquez sur Vérifier. Besoin d’aide ? 💡 Indice. ", en: "Type the missing word(s). Use the accent keys at the bottom of the screen.", type: "gap", items: u.gap });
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
  speechSynthesis && speechSynthesis.cancel(); playing = false;
  const a = $("#dialogueArea"); a.innerHTML = "";
  const speakers = [...new Set(d.lines.map(l => l[0]))];
  const pitch = { [speakers[0]]: 1.08, [speakers[1]]: 0.9, [speakers[2]]: 1.2 };
  const scene = el("div", { class: "scene" });
  scene.appendChild(el("div", { class: "scene-intro" }, `🎬 <b>${d.setting}</b><br><span class="en">${d.en}</span>`));
  const ctrl = el("div", { class: "btn-row" });
  const roleSel = el("select", { class: "gap-select" }, `<option value="">🎭 Jeu de rôle : j’écoute seulement</option>` + speakers.map(s => `<option value="${s}">🎭 Je suis ${s}</option>`).join(""));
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
  scene.appendChild(el("p", { class: "tiny" }, "🎭 Jeu de rôle : choisissez votre personnage. Quand c’est votre tour, l’audio s’arrête et vous lisez la phrase à voix haute.<span class=\"en\"> Role-play: choose a character. On your turn, the audio pauses so you can say the line.</span>"));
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
    c.appendChild(el("p", { class: "en tiny" }, "🇬🇧 " + w.tipsEn));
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
  b.innerHTML = `<h3>🛠️ J’écris mon message</h3><p>Remplissez les cases : votre message apparaît en dessous. Ensuite, changez-le, copiez-le et envoyez-le !</p><p class="en">Fill in the boxes: your message appears below. Then change it, copy it and send it!</p>`;
  const f = el("div", { class: "builder" }, `
    <label>Type de message<select id="bType"><option value="thanks">💌 Remercier</option><option value="inv">📩 Inviter</option><option value="yes">✅ Accepter</option><option value="no">❌ Refuser</option></select></label>
    <label>J’écris à…<select id="bReg"><option value="chere">une amie (Chère… / tu)</option><option value="cher">un ami (Cher… / tu)</option><option value="vous">une personne que je vouvoie (vous)</option></select></label>
    <label>Prénom ou nom<input id="bTo" value="Céline"></label>
    <label>Mon prénom<input id="bFrom" value="${state.name || "Alex"}"></label>
    <label>Quand ?<input id="bWhen" value="le 24 décembre"></label>
    <label class="bf-inv">À quelle heure ?<input id="bTime" value="19 h 30"></label>
    <label class="bf-inv">Qui vient ?<input id="bWho" value="Mes parents et ma sœur"></label>
    <label class="bf-thanks">J’ai adoré… (un plat)<input id="bFood" value="la bûche au chocolat"></label>
    <label class="bf-thanks">Mon moment préféré<input id="bMoment" value="l’ouverture des cadeaux"></label>
    <label class="bf-thanks">Merci aussi pour… (un cadeau)<input id="bGift" value="la belle écharpe"></label>
    <label class="bf-no">Ma raison<input id="bReason" value="je vais chez mes beaux-parents"></label>`);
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
      thanks: `${hi} ${v("bTo")},\n\nMerci beaucoup pour ${p("ton", "votre")} accueil ${v("bWhen")}. J’ai passé un très bon moment !\n\nJ’ai adoré ${v("bFood")}, et mon moment préféré, c’était ${v("bMoment")}.\n\nMerci aussi pour ${v("bGift")} : ça me plaît beaucoup !\n\nJe ${p("te", "vous")} souhaite une très bonne année.\n\n${bye2},\n${v("bFrom")}`,
      inv: `${hi} ${v("bTo")},\n\nCette année, je fête Noël à la maison et ${p(v("bReg") === "cher" ? "tu es le bienvenu" : "tu es la bienvenue", "ce serait un plaisir de vous accueillir")} !\n\nC’est ${v("bWhen")} à ${v("bTime")}, chez moi. Il y aura aussi ${v("bWho").charAt(0).toLowerCase() + v("bWho").slice(1)}.\n\n${p("Tu peux", "Pourriez-vous")} me répondre avant le 15 décembre ?\n\nJoyeux Noël !\n${bye},\n${v("bFrom")}`,
      yes: `${hi} ${v("bTo")},\n\nMerci beaucoup pour ${p("ton", "votre")} invitation. Je viens avec grand plaisir ${v("bWhen")} !\n\nÀ quelle heure est-ce que je peux arriver ? Est-ce que je peux apporter quelque chose ? Un dessert, peut-être ?\n\nÀ bientôt,\n${v("bFrom")}`,
      no: `${hi} ${v("bTo")},\n\nMerci beaucoup pour ${p("ton", "votre")} invitation. Malheureusement, je ne peux pas venir ${v("bWhen")} : ${v("bReason")}.\n\nC’est vraiment dommage ! On peut se voir en janvier pour manger la galette des rois ?\n\nJoyeux Noël !\n${bye},\n${v("bFrom")}`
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
      const dl = el("a", { class: "btn ghost small", href: url, download: `mon-enregistrement-noel-${recCount}.${ext}` }, "⬇️ Télécharger");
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

/* =========================================================
   THE CHRISTMAS EXPERIENCE
   ========================================================= */
function curHome() { return HOMES[state.home] || null; }
function chapDoneKey(i) { return state.home + "-" + i; }
function markChapter(i, msg) {
  state.chapDone = state.chapDone || {};
  const first = !state.chapDone[chapDoneKey(i)];
  state.chapDone[chapDoneKey(i)] = true; save();
  if (first) { SFX.win(); confetti(25); toast(msg || "🏅 Chapitre terminé !"); }
  renderChapterNav();
}
function chaptersDoneCount() { const s = new Set(Object.keys(state.chapDone || {}).map(k => k.split("-")[1])); return s.size; }

function person(av, name, line, opts = {}) {
  const p = el("div", { class: "person" + (opts.cls ? " " + opts.cls : "") });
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
  $$(".gloss", root).forEach(g => g.addEventListener("click", e => { e.stopPropagation(); toast("🇬🇧 " + g.textContent + " = " + g.dataset.g); speak(g.textContent); }));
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
function keyPhrases(i, h) {
  const d = el("details", { class: "key-phrases" });
  d.appendChild(el("summary", {}, "🗣️ Les phrases clés de cette étape (cliquez pour ouvrir)"));
  const ul = el("ul", { class: "phr-list" });
  STEPS[i].forEach(p => { const li = el("li"); li.appendChild(sayBtn(p[0])); li.appendChild(el("div", {}, `<b>${p[0]}</b><span class="en">${p[1]}</span>`)); ul.appendChild(li); });
  d.appendChild(ul);
  const w = el("div");
  w.append(d, el("div", { class: "flag-note" }, `${h.flag} <b>Le saviez-vous ?</b> ${NOTES[h.key][i]} `));
  w.lastChild.appendChild(sayBtn(NOTES[h.key][i]));
  return w;
}
/* prices: each home uses its own money */
function price(h, euros) { return h.cur === "$" ? Math.round(euros * 1.5) : h.cur === "F" ? Math.max(500, Math.round(euros * 650 / 500) * 500) : euros; }
const money = (h, n) => String(n).replace(/\B(?=(\d{3})+$)/g, "\u00a0") + "\u00a0" + h.cur;
const moneySay = (h, n) => n + (h.cur === "$" ? " dollars" : h.cur === "F" ? " francs" : " euros");
function miniGameBox(title, instr) {
  const b = el("div", { class: "mini-game" }, `<div class="mg-head"><span class="mg-badge">🎮 Mini-jeu</span><h4>${title}</h4></div><p class="ex-instr">${instr}</p>`);
  return b;
}

/* ---------- home picker ---------- */
function renderExperience() {
  const p = $("#homePicker"); p.innerHTML = "";
  GROUPS.forEach(g => {
    p.appendChild(el("div", { class: "home-group" }, `<h3>${g.icon} ${g.title}</h3><p class="en">${g.en}</p>`));
    Object.values(HOMES).filter(h => h.group === g.id).forEach(h => {
      const done = CHAPTERS.filter((c, i) => (state.chapDone || {})[h.key + "-" + i]).length;
      const c = el("button", { class: "home-card hc-" + h.key + (h.summer ? " hc-summer" : ""), type: "button" });
      c.innerHTML = `<div class="hc-sky"><span class="hc-moon">${h.summer ? "☀️" : "🌙"}</span><div class="hc-house"><div class="hc-roof"></div><div class="hc-chimney"></div><div class="hc-body"><span class="hc-win w1"></span><span class="hc-win w2"></span><span class="hc-door">🚪</span><span class="hc-wreath">${h.summer ? "🌺" : "🌿"}</span></div><div class="hc-lights"></div></div><div class="hc-snow"></div></div>
        <div class="hc-info"><div class="hc-flag">${h.flag}</div><h3>${h.family}</h3><p>${h.city}</p><div class="hc-avs">${h.host.av}${h.partner.av}${h.kids[0].av}${h.kids[1].av}${h.grandma.av}</div>
        <div class="hc-progress">${done ? "🏅 " + done + "/10 chapitres" : "Pas encore visitée"}</div><span class="btn red">🚪 Frapper à la porte</span></div>`;
      c.addEventListener("click", () => enterHome(h.key, c));
      p.appendChild(c);
    });
  });
  if (state.home && !HOMES[state.home]) state.home = null;
  setSeason();
  if (state.home) showHome(); else { $("#expArea").classList.add("hidden"); $("#homePicker").classList.remove("hidden"); $("#pickerIntro").classList.remove("hidden"); }
}
function enterHome(key, card) {
  SFX.bell();
  card.classList.add("knock");
  speak("Toc, toc, toc ! Joyeux Noël !");
  setTimeout(() => { state.home = key; state.chap = 0; save(); showHome(); $("#panel-experience").scrollIntoView({ behavior: "smooth" }); }, 900);
}
function showHome() {
  const h = curHome();
  $("#homePicker").classList.add("hidden"); $("#pickerIntro").classList.add("hidden");
  $("#expArea").classList.remove("hidden"); $("#expArea").dataset.home = h.key; $("#expArea").dataset.season = h.summer ? "summer" : "winter"; setSeason();
  $("#expTop").innerHTML = "";
  const left = el("div", { class: "exp-family" }, `<span class="ef-flag">${h.flag}</span><div><b>${h.family}</b><small>${h.city} · ${h.host.av} ${h.host.name} · ${h.partner.av} ${h.partner.name} · ${h.kids[0].av} ${h.kids[0].name} · ${h.kids[1].av} ${h.kids[1].name} · ${h.grandma.av} ${h.grandma.name}</small></div>`);
  const change = el("button", { class: "btn ghost small" }, "🏘️ Visiter une autre maison");
  change.addEventListener("click", () => { state.home = null; save(); renderExperience(); });
  $("#expTop").append(left, change);
  renderChapterNav();
  renderChapter();
}
function renderChapterNav() {
  const n = $("#chapterNav"); if (!n || !curHome()) return; n.innerHTML = "";
  CHAPTERS.forEach((c, i) => {
    const done = (state.chapDone || {})[chapDoneKey(i)];
    const b = el("button", { class: "chap-btn" + (i === state.chap ? " active" : "") + (done ? " done" : ""), type: "button", title: c.title }, `<span class="cb-ic">${done ? "🏅" : c.icon}</span><span class="cb-t">${i + 1}. ${c.title}</span>`);
    b.addEventListener("click", () => { state.chap = i; save(); renderChapterNav(); renderChapter(); });
    n.appendChild(b);
  });
}
function renderChapter() {
  speechSynthesis && speechSynthesis.cancel();
  const h = curHome(), i = state.chap || 0, s = $("#chapterStage");
  s.innerHTML = "";
  const c = CHAPTERS[i];
  s.appendChild(el("div", { class: "chap-head" }, `<span class="ch-num">Chapitre ${i + 1} / 10</span><h3>${c.icon} ${c.title}</h3><span class="ch-where">${h.flag} ${h.family} · ${h.city}</span>`));
  if (i === 0) { const w = el("div", { class: "welcome" }, `<div>${h.house} ${h.welcome}<span class="en">${h.welcomeEn}</span></div>`); w.prepend(sayBtn(h.welcome)); s.appendChild(w); }
  const body = el("div", { class: "chap-body" }); s.appendChild(body);
  CH[i](h, body, i);
  s.appendChild(keyPhrases(i, h));
  const nav = el("div", { class: "btn-row chap-nav-foot" });
  if (i > 0) nav.appendChild(el("button", { class: "btn ghost", onclick: () => { state.chap = i - 1; save(); renderChapterNav(); renderChapter(); $("#chapterNav").scrollIntoView({ behavior: "smooth" }); } }, "◀ " + CHAPTERS[i - 1].title));
  if (i < 9) nav.appendChild(el("button", { class: "btn gold", onclick: () => { state.chap = i + 1; save(); renderChapterNav(); renderChapter(); $("#chapterNav").scrollIntoView({ behavior: "smooth" }); } }, CHAPTERS[i + 1].title + " ▶"));
  s.appendChild(nav);
}

const CH = [];

/* ---------- 1. Invitation ---------- */
const dear = p => (p.f ? "Chère " : "Cher ") + p.name;
function invitationText(h, m) {
  const i = h.inv, g = h.guest, host = h.host.name;
  switch (m) {
    case "post": return `${dear(g)},\n\nCette année, nous organisons ${i.event} et nous serions ravis de t’accueillir !\n\nNous t’attendons ${i.when}, ${i.place}.\n\n${i.extra}\n\nMerci de nous répondre avant le 15 décembre.\n\nAffectueusement,\n${host} et toute la famille`;
    case "email": return `Objet : ${i.subject}\n\nBonjour ${g.name},\n\nCette année, nous organisons ${i.event} et tu es invité${g.f ? "e" : ""} ! C’est ${i.when}, ${i.place}.\n\n${i.extra}\n\nEst-ce que tu peux me répondre avant le 15 ?\n\nJe t’embrasse,\n${host}`;
    case "sms": return `Salut ${g.name} ! 🎄 On fait ${i.event} chez nous ${i.whenShort}. Tu viens ? ${i.extraShort} Bises, ${host}`;
    case "whatsapp": return `Coucou ${g.name} !! 🎅🎄\nOn fait ${i.event} ${i.whenShort} 🥳\n${i.extraShort}\nTu viens ? Dis-moi ! 😘`;
    default: return `Coucou ${g.name} ! 👋 On fait ${i.event} ${i.whenShort} 🎄✨ Ça te dit de venir ? Dis-moi ! 😊`;
  }
}
function replyText(h, m, yes) {
  const g = h.guest, formal = (m === "post" || m === "email"), e = g.f ? "e" : "";
  if (yes) return formal ? `${dear(h.host)},\n\nMerci beaucoup pour ton invitation ! Je viens avec grand plaisir. Est-ce que je peux apporter quelque chose ?\n\nÀ très bientôt,\n${g.name}` : `Trop bien !! 😍 Je viens avec plaisir ! Merci ! J’apporte quelque chose ? Bises, ${g.name}`;
  return formal ? `${dear(h.host)},\n\nMerci d’avoir pensé à moi. Malheureusement, je ne peux pas venir : cette année, je vais chez mes parents. Je suis vraiment désolé${e} !\n\nJoyeux Noël à toute la famille,\n${g.name}` : `Oh non 😢 Je suis trop déçu${e}, je peux pas venir, je suis chez mes parents ce jour-là. Amusez-vous bien ! Bises, ${g.name}`;
}
CH[0] = function (h, body, ci) {
  let medium = "post", answered = false;
  const stage = el("div", { class: "stage st-room st-inv" });
  const hostP = person(h.host.av, h.host.name, `J’écris une invitation pour ${h.guest.name} !`, { cls: "pos-left" });
  const guestP = person(h.guest.av, h.guest.name, "", { cls: "pos-right" });
  const env = el("div", { class: "envelope" }, `<div class="env-back"></div><div class="env-card"><div class="env-text"></div></div><div class="env-front"></div><div class="env-flap"></div><div class="env-seal">🎄</div>`);
  stage.append(hostP, env, guestP);
  body.appendChild(el("p", { class: "lead" }, `📩 Cette année, ${h.host.name} organise ${h.inv.event}. Aidez ${h.host.name} à inviter ${h.guest.name} ! <b>Cliquez sur l’enveloppe</b> pour l’ouvrir.<span class="en"> Help ${h.host.name} invite ${h.guest.name}. Click the envelope to open it.</span>`));
  body.appendChild(stage);
  const text = $(".env-text", env);
  const showText = () => { text.innerHTML = glossify(invitationText(h, medium)).replace(/\n/g, "<br>"); bindGloss(text); };
  showText();
  env.addEventListener("click", () => { if (!env.classList.contains("open")) { env.classList.add("open"); SFX.pop(); } });
  const tools = el("div", { class: "card inv-tools" });
  tools.innerHTML = `<h4>1️⃣ Lisez l’invitation <span class="tiny">(cliquez sur les <span class="gloss-demo">mots soulignés</span> pour voir l’anglais)</span></h4>`;
  const readRow = el("div", { class: "btn-row" });
  readRow.append(el("button", { class: "btn small", onclick: () => { env.classList.add("open"); speak(invitationText(h, medium).replace(/Objet\s:/, "")); } }, "🔊 Écouter l’invitation"));
  tools.appendChild(readRow);
  tools.appendChild(el("h4", {}, "2️⃣ Comment voulez-vous l’envoyer ?"));
  const tipOf = m => `💡 ${m.tip}<span class="en"> ${m.en}</span>`;
  const mrow = el("div", { class: "medium-row" }); const tip = el("p", { class: "medium-tip" });
  MEDIUMS.forEach(m => {
    const b = el("button", { class: "medium" + (m.id === medium ? " active" : ""), type: "button" }, `<span>${m.icon}</span>${m.name}`);
    b.addEventListener("click", () => { medium = m.id; $$(".medium", mrow).forEach(x => x.classList.toggle("active", x === b)); env.className = "envelope open fmt-" + m.id; showText(); tip.innerHTML = tipOf(m); SFX.pop(); });
    mrow.appendChild(b);
  });
  tip.innerHTML = tipOf(MEDIUMS[0]);
  tools.append(mrow, tip);
  tools.appendChild(el("h4", {}, "3️⃣ Envoyez-la !"));
  const sendBtn = el("button", { class: "btn red big" }, "📤 Envoyer l’invitation");
  const answerRow = el("div", { class: "btn-row hidden" });
  const reactBox = el("div", { class: "react-box hidden" });
  sendBtn.addEventListener("click", () => {
    env.classList.add("open");
    const m = MEDIUMS.find(x => x.id === medium);
    sendBtn.disabled = true;
    $(".p-bubble", hostP).textContent = "C’est envoyé ! J’espère que " + h.guest.name + " peut venir…";
    fly(stage, [14, 45], [80, 45], m.fly, 1400, () => {
      guestP.classList.add("buzz"); SFX.bell();
      setGuestLine(`Oh ! ${m.id === "post" ? "Une carte" : "Un message"} de ${h.host.name} ! 😮`);
      answerRow.classList.remove("hidden");
      setTimeout(() => guestP.classList.remove("buzz"), 900);
    });
  });
  const setGuestLine = (t) => { let b = $(".p-bubble", guestP); if (!b) { b = el("div", { class: "p-bubble" }); guestP.appendChild(b); } b.textContent = t; b.onclick = () => speak(t); };
  const reply = (yes) => {
    if (answered) { return; }
    answered = true;
    const r = replyText(h, medium, yes);
    $(".p-av", guestP).textContent = yes ? "🥳" : "😢";
    setGuestLine(yes ? "Super ! Je viens avec plaisir !" : "Oh non… Je ne peux pas venir. 😔");
    speak(yes ? "Super ! Je viens avec plaisir !" : "Oh non. Je ne peux pas venir.");
    setTimeout(() => fly(stage, [80, 45], [14, 45], MEDIUMS.find(x => x.id === medium).fly, 1300, () => {
      $(".p-av", hostP).textContent = yes ? "🥰" : "😞";
      $(".p-bubble", hostP).textContent = yes ? "Quelle bonne nouvelle ! J’ai hâte !" : "Oh, quel dommage ! L’année prochaine, peut-être…";
      speak(yes ? "Quelle bonne nouvelle ! J’ai hâte !" : "Oh, quel dommage ! L’année prochaine, peut-être.", { pitch: 1.1 });
      reactBox.classList.remove("hidden");
      reactBox.innerHTML = `<div class="reply-msg"><b>La réponse de ${h.guest.name} :</b><div>${r.replace(/\n/g, "<br>")}</div></div>
       <div class="react-phr"><b>${yes ? "😀 Réagir à une bonne nouvelle" : "😔 Réagir à une mauvaise nouvelle"}</b><ul>${(yes ? ["Quelle bonne nouvelle !", "Génial ! J’ai hâte !", "Super ! À très bientôt !", "Je suis très contente !"] : ["Oh, quel dommage !", "Ce n’est pas grave, une autre fois !", "Tu vas nous manquer !", "Tant pis ! L’année prochaine, alors."]).map(x => `<li>${x}</li>`).join("")}</ul></div>`;
      const again = el("button", { class: "btn ghost small" }, "↺ Essayer l’autre réponse");
      again.addEventListener("click", () => { answered = false; $(".p-av", hostP).textContent = h.host.av; $(".p-av", guestP).textContent = h.guest.av; reactBox.classList.add("hidden"); setGuestLine("Euh… je réfléchis."); });
      reactBox.appendChild(again);
    }), 700);
  };
  answerRow.append(el("button", { class: "btn", onclick: () => reply(true) }, `😀 ${h.guest.name} accepte`), el("button", { class: "btn red", onclick: () => reply(false) }, `😔 ${h.guest.name} refuse`));
  tools.append(sendBtn, el("h4", { class: "mt" }, "4️⃣ Que répond " + h.guest.name + " ?"), answerRow, reactBox);
  body.appendChild(tools);
  // mini-game: formal or informal
  const mg = miniGameBox("Carte, e-mail ou SMS ?", "Cette phrase est-elle plutôt formelle (carte, e-mail) ou familière (SMS, WhatsApp) ? <span class=\"en\">Formal (card, email) or informal (text)?</span>");
  const items = shuffle([["Nous serions ravis de vous accueillir.", "F"], ["Tu viens ? Bisous !", "I"], ["Merci de nous répondre avant le 15 décembre.", "F"], ["Coucou !! 🎅🎄", "I"], ["Chère Madame,", "F"], ["Dis-moi vite ! 😘", "I"], ["Cordialement,", "F"], ["À + ! 🥳", "I"], ["Nous vous remercions de votre aimable invitation.", "F"], ["Désolé, je peux pas 😢", "I"]]);
  let k = 0, good = 0; const q = el("div", { class: "mg-q" }); const fb = el("div", { class: "fb" });
  const brow = el("div", { class: "btn-row" });
  const next = () => {
    if (k >= items.length) { q.innerHTML = `🎉 ${good}/${items.length} !`; brow.remove(); markChapter(ci); return; }
    q.innerHTML = `<span class="pill">${k + 1}/${items.length}</span> « ${items[k][0]} »`;
  };
  const ans = (v) => { const ok = items[k][1] === v; ok ? (good++, SFX.ok()) : SFX.no(); fb.className = "fb " + (ok ? "ok" : "no"); fb.textContent = ok ? "✅ Oui !" : "❌ Non, c’est " + (items[k][1] === "F" ? "formel (carte ou e-mail)." : "familier (SMS ou WhatsApp)."); k++; next(); };
  brow.append(el("button", { class: "btn", onclick: () => ans("F") }, "📮📧 Carte / e-mail"), el("button", { class: "btn gold", onclick: () => ans("I") }, "📱💬 SMS / WhatsApp"));
  mg.append(q, brow, fb); body.appendChild(mg); next();
};

/* ---------- 2. Shopping ---------- */
CH[1] = function (h, body, ci) {
  const P = SHOP_PLACES[h.key];
  const intro = el("p", { class: "lead" }, P.intro + " "); intro.appendChild(sayBtn(P.intro)); body.appendChild(intro);
  body.appendChild(el("p", { class: "en" }, P.en));
  const stage = el("div", { class: "stage st-" + P.bg });
  stage.appendChild(el("div", { class: "stage-title" }, P.title));
  const spots = el("div", { class: "hotspots" });
  const info = el("div", { class: "spot-info" }, "👆 Cliquez sur les images pour les découvrir.");
  P.spots.forEach(([e, n, t]) => {
    const b = el("button", { class: "hotspot", type: "button" }, `<span>${e}</span><small>${n}</small>`);
    b.addEventListener("click", () => { $$(".hotspot", spots).forEach(x => x.classList.remove("on")); b.classList.add("on"); info.innerHTML = `<b>${e} ${n}</b> · ${t} `; info.appendChild(sayBtn(n + ". " + t)); SFX.pop(); });
    spots.appendChild(b);
  });
  stage.append(spots, person(h.kids[0].av, h.kids[0].name, h.shopLine, { cls: "pos-corner" }));
  body.append(stage, info);
  body.appendChild(el("div", { class: "links" }, `<b>📷 Voir de vraies photos (Google Images) :</b> ` + P.links.map(([t, u]) => `<a href="${IMG(u)}" target="_blank" rel="noopener">${t}</a>`).join(" · ")));
  // choose a tree
  const tc = el("div", { class: "card" }, `<h4>🎄 Choisissez votre arbre de Noël</h4><p class="tiny">Comparez : lequel est le plus grand ? le moins cher ? le plus original ?<span class="en"> Compare: which one is the tallest? the cheapest? the most original?</span></p>`);
  const trees = el("div", { class: "tree-pick" }); const dlg = el("div", { class: "dialogue-mini" });
  TREES[h.key].forEach(t => {
    const p = price(h, t.p), le = t.g === "f" ? "la" : "le", il = t.g === "f" ? "Elle" : "Il";
    const b = el("button", { class: "tree-opt", type: "button" }, `<span class="tp-tree" style="font-size:${3.4 * t.scale}rem">${t.icon}</span><b>${t.name}</b><small>${t.h} · ${money(h, p)}</small><small>${t.desc}</small>`);
    b.addEventListener("click", () => {
      $$(".tree-opt", trees).forEach(x => x.classList.toggle("on", x === b)); SFX.ok();
      const lines = [["🧑‍🌾", "Le vendeur", t.pick], [h.partner.av, h.partner.name, `Je ${le} prends ! ${il} coûte combien ?`], ["🧑‍🌾", "Le vendeur", `${il} coûte ${moneySay(h, p)}. Je vous ${le} mets dans la voiture ?`], [h.partner.av, h.partner.name, "Oui, s’il vous plaît. Merci beaucoup !"]];
      dlg.innerHTML = ""; lines.forEach(([a, n, l]) => { const r = el("div", { class: "dm-line" }, `<span>${a}</span><b>${n} :</b> ${l} `); r.appendChild(sayBtn(l)); dlg.appendChild(r); });
    });
    trees.appendChild(b);
  });
  tc.append(trees, dlg); body.appendChild(tc);
  // mini-game: shopping list
  const mg = miniGameBox("Le magasin de décorations", `Achetez <b>exactement</b> ce qui est sur la liste, puis payez ! <span class="en">Buy exactly what is on the list. Click an item to add it; click it in the basket to remove it.</span>`);
  const list = shuffle(SHOP_ITEMS).slice(0, 4);
  const listEl = el("div", { class: "shop-list" }, `📝 <b>Liste de courses :</b> ` + list.map(x => `${x[0]} ${x[1]}`).join(" · "));
  const shelf = el("div", { class: "shelf" }); const basket = el("div", { class: "basket" }, "<b>🧺 Mon panier :</b> ");
  const total = el("div", { class: "pill" }, `Total : ${money(h, 0)}`); const fb = el("div", { class: "fb" });
  let inBasket = [];
  const draw = () => {
    basket.innerHTML = "<b>🧺 Mon panier :</b> ";
    inBasket.forEach((it, idx) => { const c = el("span", { class: "chip" }, `${it[0]} ${it[1]}`); c.addEventListener("click", () => { inBasket.splice(idx, 1); draw(); }); basket.appendChild(c); });
    total.textContent = `Total : ${money(h, inBasket.reduce((a, b) => a + price(h, b[2]), 0))}`;
  };
  SHOP_ITEMS.forEach(it => {
    const b = el("button", { class: "shelf-item", type: "button" }, `<span>${it[0]}</span>${it[1]}<small>${money(h, price(h, it[2]))}</small>`);
    b.addEventListener("click", () => { if (!inBasket.includes(it)) { inBasket.push(it); SFX.pop(); speak(it[1]); draw(); } });
    shelf.appendChild(b);
  });
  const pay = el("button", { class: "btn red" }, "💳 Payer");
  pay.addEventListener("click", () => {
    const ok = inBasket.length === list.length && list.every(x => inBasket.includes(x));
    if (ok) { const t = moneySay(h, inBasket.reduce((a, b) => a + price(h, b[2]), 0)); fb.className = "fb ok"; fb.innerHTML = `✅ Parfait ! La vendeuse : « Ça fait ${t}, s’il vous plaît. » Vous : « Tenez. » La vendeuse : « Merci ! Joyeux Noël ! » `; fb.appendChild(sayBtn(`Ça fait ${t}, s’il vous plaît. Tenez. Merci ! Joyeux Noël !`)); SFX.ok(); markChapter(ci); }
    else { SFX.no(); fb.className = "fb no"; fb.textContent = "❌ Vérifiez votre panier : ce n’est pas la même chose que la liste."; }
  });
  mg.append(listEl, shelf, basket, el("div", { class: "btn-row" }), fb);
  $(".btn-row", mg).append(total, pay);
  mg.appendChild(el("p", { class: "tiny" }, "🗣️ Utile : C’est combien ? · Ils coûtent combien ? · Je peux payer par carte ? · Vous pouvez faire un paquet cadeau ?"));
  body.appendChild(mg); draw();
};

/* ---------- 3. Decorating ---------- */
function treeSVG() {
  let lights = ""; const pts = [[50, 28], [42, 40], [58, 42], [36, 55], [50, 52], [64, 57], [30, 70], [44, 68], [58, 70], [70, 72], [26, 84], [40, 83], [54, 85], [68, 86], [76, 84]];
  const cols = ["#ff4d5e", "#ffd44d", "#59c3ff", "#7dff8a", "#ff9ff3"];
  pts.forEach((p, i) => lights += `<circle class="light l${i % 3}" cx="${p[0]}" cy="${p[1]}" r="1.8" fill="${cols[i % 5]}"/>`);
  return `<svg viewBox="0 0 100 100" preserveAspectRatio="none"><polygon points="50,8 18,46 30,46 12,70 26,70 6,94 94,94 74,70 88,70 70,46 82,46" fill="#1f6b45"/><polygon points="50,8 18,46 30,46 12,70 26,70 6,94 50,94" fill="#185a3a"/><rect x="44" y="94" width="12" height="6" fill="#7a4a24"/><g class="tree-lights">${lights}</g></svg>`;
}
/* summer homes have a shelf instead of a fireplace */
const atHome = (h, t) => h.summer ? t.replace("la cheminée", "l’étagère") : t;
CH[2] = function (h, body, ci) {
  body.appendChild(el("p", { class: "lead" }, `De retour à la maison ! C’est le moment de décorer. Choisissez une décoration, puis cliquez à l’endroit où vous voulez la mettre. Allumez les lumières et mettez de la musique ! 🎶<span class="en"> Choose a decoration, then click where you want to put it. Turn on the lights and play some music!</span>`));
  const stage = el("div", { class: "stage st-living" });
  stage.innerHTML = `<div class="lv-window" data-zone="window"><span class="snowfall">❄️ · ❄ · ❄️ · ❄<br>· ❄️ · ❄ · ❄️</span><span class="snowfall s2">❄ · ❄️ · ❄<br>❄️ · ❄ · ❄️ ·</span></div><div class="lv-door" data-zone="door"></div>
    <div class="lv-fireplace" data-zone="fireplace"><div class="fire">${h.summer ? "📚 🪴<br>🐚 📖" : "🔥"}</div></div>
    <div class="lv-tree" data-zone="tree">${treeSVG()}<div class="tree-top" data-zone="top"></div></div><div class="lv-under" data-zone="under"></div><div class="music-notes"></div><div class="now-playing hidden"></div>`;
  stage.appendChild(person(h.kids[1].av, h.kids[1].name, "Je peux mettre l’étoile en haut ?", { cls: "pos-corner" }));
  body.appendChild(stage);
  const box = el("div", { class: "deco-box" });
  let sel = null, mode = "free", task = null, tasks = [], tScore = 0, tDone = 0, firstTry = true;
  DECOS.forEach(d => {
    const b = el("button", { class: "deco", type: "button", title: d.n }, `${d.e}<small>${d.n}</small>`);
    b.addEventListener("click", () => { sel = d; $$(".deco", box).forEach(x => x.classList.toggle("on", x === b)); SFX.pop(); });
    box.appendChild(b);
  });
  const ctrl = el("div", { class: "btn-row" });
  const lightsBtn = el("button", { class: "btn gold" }, "💡 Allumer les lumières");
  lightsBtn.addEventListener("click", () => { stage.classList.toggle("lights-on"); lightsBtn.textContent = stage.classList.contains("lights-on") ? "🌑 Éteindre les lumières" : "💡 Allumer les lumières"; SFX.bell(); speak(stage.classList.contains("lights-on") ? "Oh ! Que c’est beau !" : "Les lumières sont éteintes."); });
  const clearBtn = el("button", { class: "btn ghost" }, "🧹 Tout enlever");
  clearBtn.addEventListener("click", () => $$(".placed", stage).forEach(x => x.remove()));
  ctrl.append(lightsBtn, clearBtn);
  body.append(box, ctrl);
  const say = el("div", { class: "spot-info" }, "👆 Choisissez une décoration, puis cliquez sur le sapin, " + (h.summer ? "l’étagère" : "la cheminée") + ", la porte ou la fenêtre.");
  body.appendChild(say);
  stage.addEventListener("click", e => {
    const z = e.target.closest("[data-zone]"); if (!z || !sel) return;
    let zone = z.dataset.zone;
    const r = stage.getBoundingClientRect();
    const it = el("span", { class: "placed" }, sel.e);
    it.style.left = (e.clientX - r.left) / r.width * 100 + "%"; it.style.top = (e.clientY - r.top) / r.height * 100 + "%";
    stage.appendChild(it); SFX.pop();
    const verb = ["tree", "fireplace", "door"].includes(zone) ? "J’accroche" : "Je mets";
    const sentence = `${verb} ${sel.n} ${atHome(h, ZONE_NAMES[zone])}.`;
    say.innerHTML = `🗣️ <b>${sentence}</b> `; say.appendChild(sayBtn(sentence)); speak(sentence);
    if (mode === "task" && task) {
      const ok = sel.e === task[1] && zone === task[2];
      if (ok) { SFX.ok(); if (firstTry) tScore++; tDone++; nextTask(); }
      else { SFX.no(); firstTry = false; it.classList.add("wrong-place"); setTimeout(() => it.remove(), 900); tfb.className = "fb no"; tfb.textContent = "❌ Pas tout à fait ! Écoutez encore."; }
    }
  });
  // mini-game: listen and decorate
  const mg = miniGameBox("Écoutez et décorez !", "Écoutez la consigne, choisissez la bonne décoration et mettez-la au bon endroit. <span class=\"en\">Listen, choose the right decoration and put it in the right place.</span>");
  const tq = el("div", { class: "mg-q" }); const tfb = el("div", { class: "fb" });
  const hideT = el("label", { class: "mini-check" }, `<input type="checkbox"> 🙈 Défi d’écoute (cacher le texte)`);
  const startT = el("button", { class: "btn red" }, "▶ Commencer le défi");
  const nextTask = () => {
    firstTry = true;
    if (tDone >= tasks.length) { mode = "free"; task = null; tq.innerHTML = `🎉 Bravo ! ${tScore}/${tasks.length} du premier coup !`; tfb.textContent = ""; markChapter(ci); return; }
    task = tasks[tDone];
    const hidden = $("input", hideT).checked;
    tq.innerHTML = `<span class="pill">${tDone + 1}/${tasks.length}</span> ${hidden ? "🎧 <i>Écoutez…</i>" : "<b>" + task[0] + "</b>"} `;
    tq.appendChild(sayBtn(task[0])); speak(task[0]); tfb.textContent = "";
  };
  startT.addEventListener("click", () => { mode = "task"; tasks = shuffle(DECO_TASKS).slice(0, 6).map(t => [atHome(h, t[0]), t[1], t[2]]); tScore = 0; tDone = 0; nextTask(); });
  mg.append(el("div", { class: "btn-row" }), tq, tfb);
  $(".btn-row", mg).append(startT, hideT);
  body.appendChild(mg);
  // music
  const mu = el("div", { class: "card jukebox" }, `<h4>🎶 Mettez de la musique ! <span class="tiny">Qu’est-ce qu’on écoute ${h.chez} ?</span></h4>`);
  const songs = el("div", { class: "songs" });
  const showSongs = (k) => {
    songs.innerHTML = "";
    SONGS[k].forEach(([t, a, y, d]) => {
      const c = el("div", { class: "song" }, `<div class="vinyl">💿</div><div><b>${t}</b><small>${a} · ${y}</small><p>${d}</p></div>`);
      const row = el("div", { class: "btn-row" });
      const play = el("button", { class: "btn small" }, "🎵 Mettre");
      play.addEventListener("click", () => { stage.classList.add("music"); const np = $(".now-playing", stage); np.classList.remove("hidden"); np.textContent = "🎵 En ce moment : " + t + " (" + a + ")"; $$(".song", songs).forEach(x => x.classList.remove("on")); c.classList.add("on"); speak("En ce moment, on écoute : " + t + "."); });
      row.append(play, el("a", { class: "btn ghost small", href: "https://www.youtube.com/results?search_query=" + encodeURIComponent(t + " " + a), target: "_blank", rel: "noopener" }, "▶ Écouter sur YouTube"));
      c.appendChild(row); songs.appendChild(c);
    });
  };
  const tabs = el("div", { class: "level-tabs" });
  HK.map(k => [k, HOME_LABEL(k)]).forEach(([k, l]) => {
    const b = el("button", { class: "level-tab" + (k === h.key ? " active" : "") }, l);
    b.addEventListener("click", () => { $$(".level-tab", tabs).forEach(x => x.classList.toggle("active", x === b)); showSongs(k); });
    tabs.appendChild(b);
  });
  mu.append(tabs, songs); body.appendChild(mu); showSongs(h.key);
};

/* ---------- 4. Getting ready ---------- */
const topWord = h => h.summer ? "t-shirt" : h.key === "qc" ? "chandail" : "pull";
CH[3] = function (h, body, ci) {
  body.appendChild(el("p", { class: "lead" }, `Avant Noël, il y a beaucoup de choses à faire ! Écrivez une carte, faites des sablés, décorez une maison en pain d’épices, créez votre ${topWord(h)} de Noël et chantez !<span class="en"> Visit each station: a card, some biscuits, a gingerbread house, a Christmas top and carols.</span>`));
  const tabs = el("div", { class: "station-tabs" }); const area = el("div", { class: "station-area" });
  const ST = [["✉️", "La carte", stCards], ["🍪", "Les sablés", stBaking], ["🏠", "La maison en pain d’épices", stHouse], [h.summer ? "👕" : "🧶", `Le ${topWord(h)} de Noël`, stSweater], ["🎶", "Les chants", stCarols]];
  ST.forEach(([ic, n, fn], k) => {
    const b = el("button", { class: "station" + (k === 0 ? " active" : "") }, `<span>${ic}</span>${n}`);
    b.addEventListener("click", () => { $$(".station", tabs).forEach(x => x.classList.toggle("active", x === b)); area.innerHTML = ""; fn(h, area, ci); SFX.pop(); });
    tabs.appendChild(b);
  });
  body.append(tabs, area); stCards(h, area, ci);
};
function stCards(h, a) {
  a.appendChild(el("p", {}, "Créez une carte de vœux pour un ami ou une amie. Choisissez une image, une formule et un message, puis ouvrez la carte !<span class=\"en\"> Design a card for a friend, then open it!</span>"));
  const wrap = el("div", { class: "card-designer" });
  const f = el("div", { class: "builder" });
  f.innerHTML = `<label>Image<select class="cd-pic">${CARD_PICS.map(p => `<option>${p}</option>`).join("")}</select></label>
   <label>Formule<select class="cd-gr">${CARD_GREETINGS.map(p => `<option>${p}</option>`).join("")}</select></label>
   <label>Message<select class="cd-msg">${CARD_MESSAGES.map(p => `<option>${p}</option>`).join("")}</select></label>
   <label>Début<select class="cd-hi"><option>${h.guest.f ? "Chère" : "Cher"}</option><option>${h.guest.f ? "Cher" : "Chère"}</option></select></label><label>À<input class="cd-to" value="${h.guest.name}"></label><label>De la part de<input class="cd-from" value="${state.name || "Alex"}"></label>`;
  const card = el("div", { class: "xcard" }, `<div class="xc-front"><span class="xc-pic"></span><b class="xc-gr"></b></div><div class="xc-inside"></div>`);
  const upd = () => {
    $(".xc-pic", card).textContent = $(".cd-pic", f).value; $(".xc-gr", card).textContent = $(".cd-gr", f).value;
    $(".xc-inside", card).innerHTML = `${$(".cd-hi", f).value} ${esc($(".cd-to", f).value)},<br><br>${$(".cd-msg", f).value}<br><br>Je t’embrasse,<br>${esc($(".cd-from", f).value)}`;
  };
  f.addEventListener("input", upd); f.addEventListener("change", upd); upd();
  card.addEventListener("click", () => { card.classList.toggle("opened"); SFX.pop(); });
  const row = el("div", { class: "btn-row" });
  row.append(el("button", { class: "btn small", onclick: () => card.classList.toggle("opened") }, "📖 Ouvrir / fermer la carte"), el("button", { class: "btn ghost small", onclick: () => speak($(".xc-gr", card).textContent + " " + $(".xc-inside", card).innerText) }, "🔊 Écouter"));
  wrap.append(f, card); a.append(wrap, row);
}
function stBaking(h, a, ci) {
  a.appendChild(el("h4", {}, "🍪 Les petits sablés de Noël : la recette"));
  const ing = el("div", { class: "ingredients" });
  RECIPE.ingredients.forEach(([e, t, fr]) => { const c = el("div", { class: "ing" }, `<span>${e}</span><div><b>${t}</b><small class="en">${fr}</small></div>`); c.appendChild(sayBtn(t)); ing.appendChild(c); });
  a.appendChild(ing);
  const bk = el("div", { class: "flag-note" }, h.bake + ` <span class="en">${h.bakeEn}</span> `); bk.appendChild(sayBtn(h.bake)); a.appendChild(bk);
  const mg = miniGameBox("Remettez la recette dans l’ordre", "Cliquez sur les étapes dans le bon ordre. 🧑‍🍳 <span class=\"en\">Click the steps in the right order. Look at the verbs: " + RECIPE.stepsEn + "</span>");
  const order = el("ol", { class: "steps-done" }); const pool = el("div", { class: "steps-pool" }); const fb = el("div", { class: "fb" });
  let n = 0, errors = 0;
  shuffle(RECIPE.steps.map((s, i) => [s, i])).forEach(([s, i]) => {
    const b = el("button", { class: "step-chip", type: "button" }, s);
    b.addEventListener("click", () => {
      if (i === n) { n++; order.appendChild(el("li", {}, s)); b.remove(); SFX.ok(); speak(s); if (n === RECIPE.steps.length) { fb.className = "fb ok"; fb.textContent = `🎉 Vos sablés sont prêts ! (${errors} erreur${errors > 1 ? "s" : ""})`; markChapter(ci); a.querySelector(".oven") && a.querySelector(".oven").classList.add("done"); } }
      else { errors++; SFX.no(); b.classList.add("shake"); setTimeout(() => b.classList.remove("shake"), 400); }
    });
    pool.appendChild(b);
  });
  mg.append(el("div", { class: "oven" }, "♨️🍪🍪🍪"), order, pool, fb); a.appendChild(mg);
}
function stHouse(h, a) {
  a.appendChild(el("p", {}, "Décorez votre maison en pain d’épices ! Choisissez un bonbon, puis cliquez sur la maison. Ensuite, décrivez-la : <i>« Il y a trois sucres d’orge sur le toit et… »</i><span class=\"en\"> Decorate the house, then describe it out loud.</span>"));
  const st = el("div", { class: "stage st-kitchen" }, `<div class="gb-house" data-zone="house"><div class="gb-roof" data-zone="house"></div><div class="gb-body" data-zone="house"><div class="gb-door"></div><div class="gb-win"></div></div></div>`);
  const pal = el("div", { class: "deco-box" }); let cur = CANDIES[0];
  CANDIES.forEach((c, k) => { const b = el("button", { class: "deco" + (k === 0 ? " on" : "") }, c); b.addEventListener("click", () => { cur = c; $$(".deco", pal).forEach(x => x.classList.toggle("on", x === b)); }); pal.appendChild(b); });
  st.addEventListener("click", e => { if (!e.target.closest("[data-zone]")) return; const r = st.getBoundingClientRect(); const it = el("span", { class: "placed small" }, cur); it.style.left = (e.clientX - r.left) / r.width * 100 + "%"; it.style.top = (e.clientY - r.top) / r.height * 100 + "%"; st.appendChild(it); SFX.pop(); });
  a.append(st, pal, el("p", { class: "tiny" }, "🗣️ Utile : il y a… · sur le toit · à côté de la porte · au-dessus de la fenêtre · autour de la porte · à gauche · à droite"));
}
function stSweater(h, a) {
  const word = topWord(h);
  a.appendChild(el("p", {}, `Créez le ${word} de Noël le plus moche du monde ! Puis lisez la description à voix haute.<span class="en"> Design the ugliest Christmas ${h.summer ? "T-shirt" : "jumper"} in the world, then read the description aloud.</span>`));
  if (h.summer) a.appendChild(el("p", { class: "tiny" }, `${h.flag} Ici, il fait environ 30 °C en décembre : pas besoin de pull ! On préfère un t-shirt… et un bonnet de Père Noël.`));
  const f = el("div", { class: "builder" });
  const sel = (cls, arr) => `<select class="${cls}">${arr.map((x, i) => `<option value="${i}">${x[0]}</option>`).join("")}</select>`;
  f.innerHTML = `<label>Couleur${sel("sw-c", SWEATER.colors)}</label><label>Devant${sel("sw-m", SWEATER.motifs)}</label><label>Partout${sel("sw-p", SWEATER.patterns)}</label><label>En plus${sel("sw-e", SWEATER.extras)}</label>`;
  const view = el("div", { class: "sweater-view" }); const desc = el("div", { class: "spot-info" });
  const upd = () => {
    const c = SWEATER.colors[$(".sw-c", f).value], m = SWEATER.motifs[$(".sw-m", f).value], p = SWEATER.patterns[$(".sw-p", f).value], x = SWEATER.extras[$(".sw-e", f).value];
    const row = p[1] ? `<text x="50" y="22" font-size="7" text-anchor="middle">${(p[1] + " ").repeat(6)}</text><text x="50" y="94" font-size="7" text-anchor="middle">${(p[1] + " ").repeat(6)}</text>` : "";
    const ex = x[1] ? `<text x="16" y="58" font-size="7">${x[1]}</text><text x="78" y="58" font-size="7">${x[1]}</text>` : "";
    view.innerHTML = `<svg viewBox="0 0 100 100"><path d="M30 8 L42 8 Q50 16 58 8 L70 8 L96 30 L86 46 L76 38 L76 98 L24 98 L24 38 L14 46 L4 30 Z" fill="${c[1]}" stroke="#0003" stroke-width="1"/><rect x="24" y="90" width="52" height="8" fill="#fff3"/>${row}${ex}<text x="50" y="66" font-size="26" text-anchor="middle">${m[1]}</text></svg>`;
    const s = `Mon ${word} est ${c[0]}. Devant, il y a ${m[0]}` + (p[1] ? `, avec ${p[0]} partout` : "") + (x[1] ? `. En plus, il a ${x[0]}` : "") + `. Je le trouve génial !`;
    desc.innerHTML = `🗣️ <b>${s}</b> `; desc.appendChild(sayBtn(s));
  };
  f.addEventListener("change", upd); upd();
  a.append(f, view, desc);
}
function stCarols(h, a, ci) {
  a.appendChild(el("p", {}, "Voici des chants de Noël traditionnels en français. Complétez les paroles, puis chantez !<span class=\"en\"> Complete the lyrics of these traditional French carols, then sing along!</span>"));
  const sel = el("select", { class: "gap-select" }, CAROLS.map((c, i) => `<option value="${i}">🎶 ${c.title}</option>`).join(""));
  const box = el("div");
  const show = () => {
    const c = CAROLS[sel.value]; box.innerHTML = "";
    const lyr = el("div", { class: "lyrics" }, `<small>${c.origin}</small>`);
    const selects = [];
    c.lines.forEach(([line, opts]) => {
      const p = el("div", { class: "lyr-line" });
      if (!opts) { p.textContent = line; }
      else {
        const [pre, rest] = line.split("{"); const [ans, post] = rest.split("}");
        const s = el("select", { class: "gap-select" }, `<option value="">…</option>` + shuffle(opts).map(o => `<option>${o}</option>`).join(""));
        s._a = ans; selects.push(s);
        p.append(document.createTextNode(pre), s, document.createTextNode(post));
      }
      lyr.appendChild(p);
    });
    const fb = el("div", { class: "fb" });
    const row = el("div", { class: "btn-row" });
    row.append(el("button", { class: "btn", onclick: () => {
      let good = 0; selects.forEach(s => { const ok = s.value === s._a; s.style.borderColor = ok ? "var(--ok)" : "var(--bad)"; if (ok) good++; });
      fb.className = "fb " + (good === selects.length ? "ok" : "no"); fb.textContent = good === selects.length ? "🎉 Parfait ! Maintenant, chantez ! 🎤" : `${good}/${selects.length} : essayez encore !`;
      if (good === selects.length) { SFX.win(); markChapter(ci); } else SFX.no();
    } }, "✔ Vérifier"), el("button", { class: "btn ghost", onclick: () => speak(c.lines.map(l => l[0].replace(/[{}]/g, "")).join(" ")) }, "🔊 Écouter les paroles"),
      el("a", { class: "btn ghost", href: "https://www.youtube.com/results?search_query=" + encodeURIComponent(c.title + " paroles chant de Noël"), target: "_blank", rel: "noopener" }, "▶ Chanter avec YouTube"));
    box.append(lyr, row, fb);
  };
  sel.addEventListener("change", show); a.append(sel, box); show();
}

/* ---------- 5. Christmas Eve ---------- */
CH[4] = function (h, body, ci) {
  body.appendChild(el("p", { class: "lead" }, `C’est le 24 décembre. Faites une visite ! Cliquez sur un lieu de la carte pour y aller.<span class="en"> Click a place on the map to go there.</span>`));
  const map = el("div", { class: "stage st-map" });
  const places = [...EVE_PLACES[h.key], SANTA_PLACE];
  const pos = [[14, 58], [42, 30], [68, 62], [86, 18]];
  const walker = el("div", { class: "walker" }, "🚶"); walker.style.left = "4%"; walker.style.top = "80%";
  map.appendChild(walker);
  const scene = el("div", { class: "eve-scene" });
  places.forEach((p, k) => {
    const b = el("button", { class: "pin", type: "button" }, `<span>${p.icon}</span><small>${p.name}</small>`);
    b.style.left = pos[k][0] + "%"; b.style.top = pos[k][1] + "%";
    b.addEventListener("click", () => {
      $$(".pin", map).forEach(x => x.classList.toggle("on", x === b));
      walker.animate([{ left: walker.style.left, top: walker.style.top }, { left: pos[k][0] + "%", top: (pos[k][1] + 12) + "%" }], { duration: 900, easing: "ease-in-out", fill: "forwards" });
      walker.style.left = pos[k][0] + "%"; walker.style.top = (pos[k][1] + 12) + "%";
      SFX.whoosh();
      setTimeout(() => showPlace(p, p === SANTA_PLACE), 700);
    });
    map.appendChild(b);
  });
  map.appendChild(el("div", { class: "stage-title" }, "🗺️ La visite du 24 décembre"));
  body.append(map, scene);
  const showPlace = (p, isSanta) => {
    scene.innerHTML = "";
    const st = el("div", { class: "stage st-" + p.bg });
    st.appendChild(el("div", { class: "stage-title" }, `${p.icon} ${p.name}`));
    const row = el("div", { class: "people-row" });
    p.chars.forEach(([a, l]) => row.appendChild(person(a, "", l)));
    st.appendChild(row);
    const t = el("p", { class: "lead" }, p.text + " "); t.appendChild(sayBtn(p.text));
    scene.append(st, t, el("p", { class: "en" }, p.en));
    if (isSanta) {
      const mg = miniGameBox("La journée du Père Noël", "Choisissez le bon verbe pour chaque tâche. <span class=\"en\">Choose the right verb for each task on Santa’s list.</span>");
      const fb = el("div", { class: "fb" }); const sels = [];
      SANTA_SCHEDULE.forEach(([time, task, opts]) => {
        const r = el("div", { class: "sched" }, `<span class="pill">${time}</span>`);
        const s = el("select", { class: "gap-select" }, `<option value="">…</option>` + shuffle(opts).map(o => `<option>${o}</option>`).join(""));
        s._a = opts[0]; sels.push(s);
        const [pre, post] = task.split("___");
        r.append(document.createTextNode(" " + pre), s, document.createTextNode(post)); mg.appendChild(r);
      });
      mg.append(el("button", { class: "btn", onclick: () => {
        let g = 0; sels.forEach(s => { const ok = s.value === s._a; s.style.borderColor = ok ? "var(--ok)" : "var(--bad)"; g += ok; });
        fb.className = "fb " + (g === sels.length ? "ok" : "no"); fb.textContent = g === sels.length ? "🎅 Ho ho ho ! Le Père Noël est prêt !" : `${g}/${sels.length} : essayez encore !`;
        if (g === sels.length) markChapter(ci); else SFX.no();
      } }, "✔ Vérifier"), fb);
      scene.appendChild(mg);
    } else scene.appendChild(el("p", { class: "tiny" }, "🎅 N’oubliez pas de visiter le pôle Nord : le Père Noël a besoin de vous !"));
    scene.scrollIntoView({ behavior: "smooth", block: "nearest" });
  };
  showPlace(places[0], false);
};

/* ---------- 6. Santa's night ---------- */
function santaStory(h) {
  const door = { gp: "la fenêtre ouverte", re: "la fenêtre ouverte", ci: "la porte" }[h.key];
  const drink = { gp: "l’eau de coco", re: "le jus bien frais", ci: "le jus de bissap" }[h.key] || "le verre de lait";
  return [
    ["Il est minuit. Tout le monde dort.", "Il était minuit. Tout le monde dormait."],
    ["Le traîneau du Père Noël arrive dans le ciel.", "Le traîneau du Père Noël est arrivé dans le ciel."],
    ["Les rennes se posent sur le toit.", "Les rennes se sont posés sur le toit."],
    door ? [`Il n’y a pas de cheminée : le Père Noël entre par ${door}.`, `Il n’y avait pas de cheminée : le Père Noël est entré par ${door}.`] : ["Le Père Noël descend par la cheminée.", "Le Père Noël est descendu par la cheminée."],
    h.shoes ? ["Il met des bonbons dans les chaussures des enfants.", "Il a mis des bonbons dans les chaussures des enfants."] : h.key === "qc" ? ["Il remplit les bas de Noël.", "Il a rempli les bas de Noël."] : ["Il marche sans faire de bruit.", "Il a marché sans faire de bruit."],
    ["Il dépose les cadeaux au pied du sapin.", "Il a déposé les cadeaux au pied du sapin."],
    [`Il boit ${drink} et il mange un biscuit.`, `Il a bu ${drink} et il a mangé un biscuit.`],
    ["Il remonte dans son traîneau et il part.", "Il est remonté dans son traîneau et il est parti."]
  ];
}
CH[5] = function (h, body, ci) {
  const story = santaStory(h); let step = 0, past = false, auto = false;
  body.appendChild(el("p", { class: "lead" }, `Chut… c’est la nuit du 24. Regardez ! Cliquez sur <b>Suivant</b> ou écoutez toute l’histoire. Ensuite, passez au <b>passé</b> pour raconter l’histoire le lendemain matin.<span class="en"> Watch the story in the present, then switch to the past to tell it the next morning.</span>`));
  const st = el("div", { class: "stage st-night santa-stage s0" });
  const snack = h.snack;
  st.innerHTML = `<div class="moon">🌕</div><div class="stars">✦ · ✧ · ✦ · ✧ · ✦</div>
   <div class="sn-house"><div class="sn-roof"></div><div class="sn-chimney"></div><div class="sn-room"><div class="sn-fire">🔥</div><div class="sn-stock">${h.shoes ? "👞👞" : h.key === "qc" ? "🧦🧦" : ""}</div><div class="sn-tree">🎄</div><div class="sn-gifts">🎁🎁🎁</div><div class="sn-snack">${snack}</div><div class="sn-bed">🛏️<span class="zz">💤</span></div></div></div>
   <div class="sn-sleigh">🦌🦌🛷</div><div class="sn-santa">🎅</div>`;
  const narr = el("div", { class: "narration" });
  const ctrl = el("div", { class: "btn-row" });
  const prev = el("button", { class: "btn ghost" }, "◀ Retour"), next = el("button", { class: "btn" }, "Suivant ▶");
  const play = el("button", { class: "btn red" }, "▶ Écouter toute l’histoire");
  const tense = el("button", { class: "btn gold" }, "⏪ Passer au passé");
  const draw = () => {
    st.className = "stage st-night santa-stage s" + step;
    const t = story[step][past ? 1 : 0];
    narr.innerHTML = `<span class="pill">${step + 1}/8 · ${past ? "Au passé" : "Au présent"}</span><p>${t}</p>`;
    narr.appendChild(sayBtn(t));
  };
  prev.addEventListener("click", () => { if (step > 0) { step--; draw(); } });
  next.addEventListener("click", () => { if (step < 7) { step++; draw(); speak(story[step][past ? 1 : 0]); } });
  tense.addEventListener("click", () => { past = !past; tense.textContent = past ? "⏩ Revenir au présent" : "⏪ Passer au passé"; draw(); });
  play.addEventListener("click", () => {
    step = 0; auto = true; draw();
    const go = () => { if (!auto) return; speak(story[step][past ? 1 : 0], { onend: () => setTimeout(() => { if (step < 7 && auto) { step++; draw(); go(); } else auto = false; }, 900) }); };
    go();
  });
  ctrl.append(prev, next, play, tense);
  body.append(st, narr, ctrl); draw();
  const mg = miniGameBox("Que s’est-il passé cette nuit ?", "Le lendemain matin, les enfants racontent l’histoire. Cliquez sur les phrases dans le bon ordre. Passé composé = les actions ; imparfait = le décor. <span class=\"en\">Click the sentences in the right order.</span>");
  const pool = el("div", { class: "steps-pool" }), done = el("ol", { class: "steps-done" }), fb = el("div", { class: "fb" }); let n = 0;
  shuffle(story.map((s, i) => [s[1], i])).forEach(([s, i]) => {
    const b = el("button", { class: "step-chip" }, s);
    b.addEventListener("click", () => { if (i === n) { n++; done.appendChild(el("li", {}, s)); b.remove(); SFX.ok(); if (n === 8) { fb.className = "fb ok"; fb.textContent = "🎉 Quelle nuit magique !"; markChapter(ci); } } else { SFX.no(); b.classList.add("shake"); setTimeout(() => b.classList.remove("shake"), 400); } });
    pool.appendChild(b);
  });
  mg.append(done, pool, fb); body.appendChild(mg);
};

/* ---------- 7. Christmas morning ---------- */
CH[6] = function (h, body, ci) {
  const when = h.morning;
  body.appendChild(el("p", { class: "lead" }, `${when} Cliquez sur chaque cadeau pour l’ouvrir, puis choisissez la réaction <b>polie</b>.<span class="en"> Click each present to open it, then choose the polite reaction.</span>`));
  const st = el("div", { class: "stage st-morning" });
  st.appendChild(el("div", { class: "big-tree" }, "🎄"));
  st.appendChild(person(h.kids[0].av, h.kids[0].name, h.eveLine, { cls: "pos-left" }));
  const gifts = el("div", { class: "gifts-row" });
  const panel = el("div", { class: "gift-panel" }, "🎁 Cliquez sur un cadeau !");
  const colors = ["#c0283a", "#1f7a4a", "#d4a73c", "#22315e", "#6b3fa0", "#2aa1b8"];
  let opened = 0;
  GIFTS.forEach((g, k) => {
    const b = el("button", { class: "present", type: "button", style: `--c:${colors[k]}` }, `<span class="lid"></span><span class="box"></span><span class="inside">${g.e}</span><span class="tag">De : ${g.from}</span>`);
    b.addEventListener("click", () => {
      if (!b.classList.contains("open")) { b.classList.add("open"); SFX.pop(); }
      panel.innerHTML = `<div class="gp-head"><span class="gp-emoji">${g.e}</span><div><small>De : ${g.from}</small><b>${g.n}</b><span class="en">${g.en}</span></div></div><p><b>Qu’est-ce que vous dites ?</b></p>`;
      const o = el("div", { class: "opts col" }); const fb = el("div", { class: "fb" }); let first = true;
      shuffle(g.r).forEach(([t, ok]) => {
        const ob = el("button", { class: "opt" }, t);
        ob.addEventListener("click", () => {
          if (ok) { ob.classList.add("right"); SFX.ok(); speak(t); fb.className = "fb ok"; fb.textContent = `✅ Parfait ! ${/Père Noël/.test(g.from) ? "🎅 Ho ho ho !" : "Quelle belle réaction ! 🥰"}`; $$(".opt", o).forEach(x => x.disabled = true); if (!b.dataset.done) { b.dataset.done = 1; opened++; if (opened === GIFTS.length) markChapter(ci, "🎁 Tous les cadeaux sont ouverts !"); } }
          else { ob.classList.add("wrongpick"); SFX.no(); first = false; fb.className = "fb no"; fb.textContent = "😬 Oh là là, ce n’est pas très poli ! Essayez encore !"; }
        });
        o.appendChild(ob);
      });
      panel.append(o, fb);
    });
    gifts.appendChild(b);
  });
  st.appendChild(gifts);
  body.append(st, panel);
  body.appendChild(el("p", { class: "tiny" }, "🗣️ Utile : Il ne fallait pas ! · Comme c’est gentil ! · C’est exactement ce que je voulais ! · J’adore ! · Merci beaucoup !"));
};

/* ---------- 8. Christmas dinner ---------- */
CH[7] = function (h, body, ci) {
  const dishes = DISHES[h.key];
  body.appendChild(el("p", { class: "lead" }, `${h.dinner} Cliquez sur les plats pour les découvrir.<span class="en"> Click the dishes to discover them.</span>`));
  const st = el("div", { class: "stage st-dining" });
  const top = el("div", { class: "table-people" }), bot = el("div", { class: "table-people" });
  const ppl = [h.host, h.partner, h.grandma, h.kids[0], h.kids[1], h.guest];
  ppl.slice(0, 3).forEach(p => top.appendChild(person(p.av, p.name, "")));
  ppl.slice(3).forEach(p => bot.appendChild(person(p.av, p.name, "")));
  const table = el("div", { class: "table" });
  const info = el("div", { class: "spot-info" }, "👆 Cliquez sur un plat.");
  let passTarget = null, passN = 0, passGood = 0, firstTry = true;
  dishes.forEach(d => {
    const b = el("button", { class: "dish", type: "button" }, `<span>${d[0]}</span><small>${d[1]}</small>`);
    b.addEventListener("click", () => {
      SFX.pop();
      if (passTarget) {
        if (d === passTarget) { if (firstTry) passGood++; SFX.ok(); speak("Voilà !"); passN++; nextPass(true); } else { SFX.no(); firstTry = false; b.classList.add("shake"); setTimeout(() => b.classList.remove("shake"), 400); }
        return;
      }
      const offer = `Vous voulez ${d[4]} ?`;
      info.innerHTML = `<b>${d[0]} ${d[1]}</b> <span class="en">(${d[2]})</span> · ${d[3]} <br>🗣️ <i>${offer}</i> · <i>Oui, volontiers ! / Un tout petit peu, merci.</i> `;
      info.appendChild(sayBtn(d[1] + ". " + d[3] + " " + offer));
    });
    table.appendChild(b);
  });
  st.append(top, table, bot); body.append(st, info);
  const row = el("div", { class: "btn-row" });
  row.appendChild(el("button", { class: "btn gold", onclick: () => { st.classList.add("toast-anim"); SFX.bell(); speak(TOASTS[h.key]); info.innerHTML = "🥂 " + TOASTS[h.key]; setTimeout(() => st.classList.remove("toast-anim"), 1500); } }, "🥂 Porter un toast"));
  body.appendChild(row);
  const mg = miniGameBox("Tu peux me passer… ?", "Une personne à table vous demande un plat. Écoutez et cliquez sur le bon plat ! <span class=\"en\">Someone asks you for a dish. Listen and click the right one!</span>");
  const q = el("div", { class: "mg-q" }); const fb = el("div", { class: "fb" });
  const hide = el("label", { class: "mini-check" }, `<input type="checkbox"> 🙈 Défi d’écoute (cacher le texte)`);
  let order = [];
  const nextPass = (afterOk) => {
    firstTry = true;
    if (afterOk) { fb.className = "fb ok"; fb.textContent = "✅ « Voilà ! » « Merci ! »"; }
    if (passN >= 6) { passTarget = null; q.innerHTML = `🎉 Tout le monde est servi ! ${passGood}/6 du premier coup.`; markChapter(ci); return; }
    passTarget = order[passN];
    const asker = ppl[Math.floor(Math.random() * ppl.length)];
    const line = `Tu peux me passer ${passTarget[1]}, s’il te plaît ?`;
    q.innerHTML = `<span class="pill">${passN + 1}/6</span> ${asker.av} <b>${asker.name} :</b> ${$("input", hide).checked ? "🎧 <i>Écoutez…</i>" : line} `;
    q.appendChild(sayBtn(line)); speak(line);
  };
  const start = el("button", { class: "btn red" }, "▶ Commencer");
  start.addEventListener("click", () => { order = shuffle(dishes).slice(0, 6); passN = 0; passGood = 0; nextPass(false); });
  mg.append(el("div", { class: "btn-row" }), q, fb); $(".btn-row", mg).append(start, hide);
  body.appendChild(mg);
};

/* ---------- 9. The day after ---------- */
CH[8] = function (h, body, ci) {
  const A = AFTER[h.key];
  body.appendChild(el("h4", {}, A.title));
  const t = el("p", { class: "lead" }, A.text + " "); t.appendChild(sayBtn(A.text));
  body.append(t, el("p", { class: "en" }, A.en));
  const st = el("div", { class: "stage st-" + h.afterBg });
  const youP = person("🙂", "Vous", "", { cls: "pos-left" }), other = person(A.other, "", "", { cls: "pos-right" });
  st.append(youP, other); body.appendChild(st);
  const mg = miniGameBox("Choisissez la bonne réponse", "Lisez ou écoutez l’autre personne, puis choisissez la réponse correcte. <span class=\"en\">Read or listen, then choose the correct and natural answer.</span>");
  const o = el("div", { class: "opts col" }); const fb = el("div", { class: "fb" }); const log = el("div", { class: "dialogue-mini" });
  let k = 0;
  const setB = (p, t) => { let b = $(".p-bubble", p); if (!b) { b = el("div", { class: "p-bubble" }); p.appendChild(b); } b.textContent = t; };
  const turn = () => {
    if (k >= A.turns.length) { o.innerHTML = ""; fb.className = "fb ok"; fb.textContent = "🎉 Quelle belle conversation !"; markChapter(ci); return; }
    const [line, opts] = A.turns[k];
    setB(other, line); speak(line, { pitch: .9 }); log.appendChild(el("div", { class: "dm-line" }, `<span>${A.other}</span> ${line}`));
    o.innerHTML = "";
    shuffle(opts.map((x, i) => [x, i === 0])).forEach(([x, ok]) => {
      const b = el("button", { class: "opt" }, x);
      b.addEventListener("click", () => {
        if (ok) { SFX.ok(); setB(youP, x); speak(x); log.appendChild(el("div", { class: "dm-line you" }, `<span>🙂</span> ${x}`)); fb.textContent = ""; k++; setTimeout(turn, 1200); }
        else { SFX.no(); b.classList.add("wrongpick"); fb.className = "fb no"; fb.textContent = "❌ Cette phrase n’est pas correcte ici. Essayez une autre réponse !"; }
      });
      o.appendChild(b);
    });
  };
  mg.append(log, o, fb); body.appendChild(mg); turn();
  const lo = el("div", { class: "card" }, `<h4>🥪 On mange les restes !</h4><p>${h.left}</p>`);
  body.appendChild(lo);
};

/* ---------- 10. Thank you ---------- */
CH[9] = function (h, body, ci) {
  const guest = h.guest, host = h.host;
  body.appendChild(el("p", { class: "lead" }, `Vous êtes ${guest.name}. Écrivez un mot de remerciement à ${host.name} et envoyez-le !<span class="en"> You are ${guest.name}. Write a thank-you note to ${host.name} and send it!</span>`));
  const f = el("div", { class: "builder" });
  const opt = (cls, arr) => `<select class="${cls}">${arr.map(x => `<option>${x}</option>`).join("")}</select>`;
  const E = guest.f ? "e" : "";
  f.innerHTML = `<label>Merci pour…${opt("ty-for", ["ton accueil", "ton invitation", "ce merveilleux repas", "ce Noël magique"])}</label>
   <label>Le moment${opt("ty-time", ["J’ai passé une excellente soirée", "C’était un très beau moment", "Je me suis bien amusé" + E, "C’était un Noël inoubliable"])}</label>
   <label>J’ai aimé…${opt("ty-adj", ["J’ai adoré", "J’ai beaucoup aimé", "J’ai vraiment apprécié"])}</label>
   <label>… quel plat ?${opt("ty-dish", DISHES[h.key].map(d => d[1]))}</label>
   <label>Mon moment préféré${opt("ty-mom", ["l’ouverture des cadeaux", "quand nous avons chanté ensemble", "le toast", "les jeux avec les enfants", "la conversation à table"])}</label>
   <label>Pour finir${opt("ty-end", ["Bonne année !", "À très bientôt !", "L’année prochaine, c’est chez moi !"])}</label>`;
  const note = el("div", { class: "letter" });
  const upd = () => { note.textContent = `${dear(host)},\n\nMerci beaucoup pour ${$(".ty-for", f).value}. ${$(".ty-time", f).value} !\n\n${$(".ty-adj", f).value} ${$(".ty-dish", f).value}, et mon moment préféré, c’était ${$(".ty-mom", f).value}.\n\n${$(".ty-end", f).value}\n\nJe t’embrasse,\n${guest.name}`; };
  f.addEventListener("change", upd); upd();
  body.append(f, note);
  body.appendChild(el("div", { class: "btn-row" })); body.lastChild.appendChild(el("button", { class: "btn small", onclick: () => speak(note.textContent) }, "🔊 Écouter mon message"));
  const st = el("div", { class: "stage st-room small-stage" });
  const gP = person(guest.av, guest.name, "", { cls: "pos-left" }), hP = person(host.av, host.name, "", { cls: "pos-right" });
  st.append(gP, hP); body.appendChild(st);
  const mrow = el("div", { class: "medium-row" }); let medium = MEDIUMS[0];
  MEDIUMS.forEach((m, k) => { const b = el("button", { class: "medium" + (k === 0 ? " active" : "") }, `<span>${m.icon}</span>${m.name}`); b.addEventListener("click", () => { medium = m; $$(".medium", mrow).forEach(x => x.classList.toggle("active", x === b)); }); mrow.appendChild(b); });
  const send = el("button", { class: "btn red big" }, "📤 Envoyer mon message");
  send.addEventListener("click", () => {
    fly(st, [14, 40], [80, 40], medium.fly, 1300, () => {
      $(".p-av", hP).textContent = "🥰";
      const line = "Oh, comme c’est gentil ! Merci d’être venu" + E + ". Bonne année !";
      let b = $(".p-bubble", hP); if (!b) { b = el("div", { class: "p-bubble" }); hP.appendChild(b); } b.textContent = line; speak(line, { pitch: 1.1 });
      markChapter(ci, "💌 Message envoyé ! Votre Noël est complet !");
      fin.classList.remove("hidden");
    });
  });
  const fin = el("div", { class: "finale hidden" }, `<h3>🎉 Félicitations ! Vous avez vécu un Noël ${h.country} !</h3><p>Maintenant, visitez une autre maison et comparez les traditions.</p>`);
  fin.appendChild(el("button", { class: "btn gold", onclick: () => { state.home = null; save(); renderExperience(); $("#panel-experience").scrollIntoView({ behavior: "smooth" }); } }, "🏘️ Visiter une autre maison"));
  body.append(el("h4", {}, "Comment voulez-vous l’envoyer ?"), mrow, send, fin);
};

/* =========================================================
   3. CULTURE
   ========================================================= */
function renderCulture() {
  const root = $("#cultureArea"); root.innerHTML = "";
  // --- Where do people speak French?
  const wd = el("div", { class: "card world-card" }, `<h3>🗺️ Où parle-t-on français ?</h3><p>La France, ce n’est pas seulement l’Europe ! Et on parle français sur les cinq continents.</p><p class="en">France is not only in Europe! And people speak French on five continents.</p>`);
  const wg = el("div", { class: "world-grid" });
  WORLD.forEach(w => { const c = el("div", { class: "world-item" }, `<div class="wi-ic">${w.icon}</div><h4>${w.title}</h4><p>${w.list}</p><p class="en">${w.en}</p>`); c.appendChild(sayBtn(w.title + ". " + w.list)); wg.appendChild(c); });
  wd.appendChild(wg); root.appendChild(wd);
  const wq = el("div"); root.appendChild(wq);
  renderExercise(wq, { id: "world", title: "Métropole, outre-mer ou pays francophone ?", level: 1, instr: "Regardez les trois cartes, puis choisissez. ", en: "Look at the three cards, then choose.", type: "mcq", items: WORLD_QUIZ });
  // --- Christmas clock
  const ck = el("div", { class: "card clock-card" }, `<h3>🕰️ L’horloge de Noël</h3><p>Déplacez l’horloge : que se passe-t-il dans chaque maison à ce moment-là (heure locale) ?</p><p class="en">Move the clock: what is happening in each home at this moment (local time)?</p>`);
  const slider = el("input", { type: "range", min: 0, max: CLOCK.length - 1, value: 0, class: "clock-range" });
  const label = el("div", { class: "clock-label" });
  const ticks = el("div", { class: "clock-ticks" }, CLOCK.map((c, i) => `<span data-i="${i}">${c[0].replace(" · ", "<br>")}</span>`).join(""));
  const cols = el("div", { class: "clock-cols" });
  const homes = Object.values(HOMES);
  const cards = homes.map(h => { const c = el("div", { class: "clock-col cc-" + h.key }, `<div class="cc-top">${h.flag} ${h.family}</div><div class="cc-body"></div>`); cols.appendChild(c); return c; });
  const upd = () => {
    const r = CLOCK[slider.value];
    label.textContent = "🕰️ " + r[0];
    cards.forEach((c, k) => { const b = $(".cc-body", c); b.classList.remove("pop"); void b.offsetWidth; b.classList.add("pop"); b.innerHTML = ""; b.appendChild(el("p", {}, r[k + 1])); b.appendChild(sayBtn(r[k + 1])); });
    $$("span", ticks).forEach(s => s.classList.toggle("on", s.dataset.i === slider.value));
  };
  slider.addEventListener("input", () => { upd(); SFX.pop(); });
  $$("span", ticks).forEach(s => s.addEventListener("click", () => { slider.value = s.dataset.i; upd(); }));
  let playT = null;
  const play = el("button", { class: "btn red small" }, "▶ Lancer l’horloge");
  play.addEventListener("click", () => { clearInterval(playT); slider.value = 0; upd(); playT = setInterval(() => { if (+slider.value >= CLOCK.length - 1 || !document.body.contains(play)) { clearInterval(playT); return; } slider.value = +slider.value + 1; upd(); SFX.bell(); }, 3500); });
  ck.append(label, slider, ticks, el("div", { class: "btn-row" }), cols);
  $(".btn-row", ck).appendChild(play);
  root.appendChild(ck); upd();
  // --- Passport
  state.passport = state.passport || {};
  const pp = el("div", { class: "card passport" }, `<h3>🛂 Votre passeport de Noël</h3><p>Pour chaque thème, retournez les six cartes. Quand les six cartes sont retournées, vous gagnez un tampon ! <span class="pill" id="stampCount"></span></p><p class="en">For each topic, flip the six cards to win a stamp!</p>`);
  const grid = el("div", { class: "pp-grid" });
  const countStamps = () => { $("#stampCount").textContent = `🏅 ${Object.keys(state.passport).length}/${COMPARE.length} tampons`; };
  COMPARE.forEach((row, ti) => {
    const r = el("div", { class: "pp-row" + (state.passport[ti] ? " stamped" : "") }, `<div class="pp-topic">${row[0]}<span class="stamp">🏅</span></div>`);
    const flipped = new Set();
    homes.forEach((h, k) => {
      const f = el("button", { class: "flip", type: "button" }, `<div class="flip-in"><div class="flip-front">${h.flag}<small>${h.short}</small></div><div class="flip-back">${row[k + 1]}</div></div>`);
      f.addEventListener("click", () => { f.classList.toggle("on"); SFX.pop(); if (f.classList.contains("on")) speak(row[k + 1]); flipped.add(k); if (flipped.size === homes.length && !state.passport[ti]) { state.passport[ti] = true; r.classList.add("stamped"); SFX.ok(); save(); countStamps(); if (Object.keys(state.passport).length === COMPARE.length) { confetti(); toast("🛂 Votre passeport est complet !"); } } });
      r.appendChild(f);
    });
    grid.appendChild(r);
  });
  pp.appendChild(grid); root.appendChild(pp); countStamps();
  // --- Quiz
  const qz = el("div", {}); root.appendChild(el("h3", { class: "sub-h" }, "🧩 Quiz : dans quelle maison ?"));
  root.appendChild(qz);
  renderExercise(qz, { id: "culture", title: "C’est où ?", level: 2, instr: "Lisez chaque phrase et choisissez la bonne maison. ", en: "Read each sentence and choose the right home.", type: "mcq", items: CULTURE_QUIZ.map(([q, k]) => [q, [k, ...shuffle(HK.filter(x => x !== k)).slice(0, 3)].map(HOME_LABEL), "Regardez votre passeport et l’horloge !"]) });
  // --- summaries + cheat sheet
  const det = el("details", { class: "key-phrases" }, `<summary>📖 Lire le résumé de chaque maison</summary>`);
  const cc = el("div", { class: "country-cards" });
  Object.values(HOMES).forEach(h => { const card = el("div", { class: "country c-" + h.key }, `<div class="country-top"><h3>${h.flag} Noël ${h.country}</h3><div>${h.city}</div></div><ul>${COUNTRIES[h.key].map(p => `<li>${p}</li>`).join("")}</ul>`); cc.appendChild(card); });
  det.appendChild(cc); root.appendChild(det);
  const det2 = el("details", { class: "key-phrases" }, `<summary>📋 Le tableau complet pour comparer</summary><div class="table-wrap"><table class="compare"><tr><th></th>${Object.values(HOMES).map(h => `<th>${h.flag} ${h.short}</th>`).join("")}</tr>${COMPARE.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join("")}</tr>`).join("")}</table></div>`);
  root.appendChild(det2);
  // --- postcards
  root.appendChild(el("h3", { class: "sub-h" }, "💌 Cartes postales : Noël ailleurs en français"));
  const pc = el("div", { class: "postcards" });
  POSTCARDS.forEach(([ic, place, type, fr, en]) => { const c = el("div", { class: "postcard" }, `<div class="pc-top"><span>${ic}</span><div><b>${place}</b><small>${type}</small></div></div><p>${fr}</p><p class="en">${en}</p>`); $(".pc-top", c).appendChild(sayBtn(place + ". " + fr)); pc.appendChild(c); });
  root.appendChild(pc);
}

/* =========================================================
   SPEAKING DICE (end of each grammar unit)
   ========================================================= */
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
      t = setInterval(() => { s--; timer.textContent = s > 0 ? "⏱ " + s : "⏰ Terminé !"; if (s <= 0 || !document.body.contains(timer)) { clearInterval(t); if (s <= 0) SFX.bell(); } }, 1000);
    }, 600);
  });
  const row = el("div", { class: "dice-row" }); row.append(die, out, timer);
  box.appendChild(row); a.appendChild(box);
}

/* =========================================================
   GAME LOBBY
   ========================================================= */
const LIVE_GAMES = [
  { id: "quizshow", icon: "🏆", name: "Le grand quiz de Noël", sub: "En équipes · 30 questions", fn: liveQuizShow },
  { id: "wheel", icon: "🎡", name: "La roue", sub: "Des questions pour parler", fn: liveWheel },
  { id: "taboo", icon: "🤐", name: "Le Tabou de Noël", sub: "Décrire sans dire le mot…", fn: liveTaboo },
  { id: "rather", icon: "🤔", name: "Vous préférez… ?", sub: "Donner son opinion", fn: liveRather },
  { id: "gift", icon: "🎁", name: "Le cadeau mystère", sub: "20 questions", fn: liveGift },
  { id: "truths", icon: "🤥", name: "Deux vérités, un mensonge", sub: "Trouver le mensonge !", fn: liveTruths },
  { id: "bingo", icon: "🎯", name: "Le loto de Noël", sub: "Écouter et cocher", fn: liveBingo },
  { id: "minute", icon: "⏱️", name: "Une minute, top chrono !", sub: "Parler pendant 60 secondes", fn: liveMinute }
];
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
  sec("🧑‍🎄 Jouer seul", "Entre deux cours, gagnez jusqu’à 3 étoiles ⭐ dans chaque jeu.<span class=\"en\"> Play on your own, between lessons.</span>", GAMES, "solo");
  sec("👩‍🏫 Jouer ensemble en cours", "Des jeux en direct avec votre professeur (sur Google Meet : partagez l’écran !).<span class=\"en\"> Play live with your teacher.</span>", LIVE_GAMES, "live");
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
  const { card, pills } = liveShell("🏆 Le grand quiz de Noël", "Deux équipes : le professeur contre l’apprenant, ou deux apprenants. Choisissez une catégorie et un nombre de points. Le professeur montre la réponse et donne les points !<span class=\"en\"> Two teams. Choose a category and a value; the teacher shows the answer and gives the points.</span>");
  QS = QS || { a: "Les Lutins 🧝", b: "Les Rennes 🦌", sa: 0, sb: 0, used: {} };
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
      box.appendChild(sayBtn(q)); const ans = el("p", { class: "qs-ans hidden" }, "✅ " + a);
      const row = el("div", { class: "btn-row" });
      const give = (s) => { if (s) QS[s] += (v + 1) * 100; QS.used[key] = true; b.classList.add("used"); drawScore(); m.remove(); s ? SFX.win() : SFX.no(); if (Object.keys(QS.used).length === QUIZ_SHOW.length * 5) { award("quizshow", 3); card.appendChild(el("div", { class: "result-big" }, `🏆 ${QS.sa === QS.sb ? "Égalité !" : "Victoire : " + (QS.sa > QS.sb ? QS.a : QS.b) + " !"}`)); confetti(60); } else award("quizshow", 1); };
      row.append(el("button", { class: "btn ghost", onclick: () => ans.classList.remove("hidden") }, "👀 Montrer la réponse"), el("button", { class: "btn", onclick: () => give("sa") }, "+ " + QS.a), el("button", { class: "btn red", onclick: () => give("sb") }, "+ " + QS.b), el("button", { class: "btn ghost", onclick: () => give(null) }, "Personne"));
      box.append(ans, row); m.appendChild(box); document.body.appendChild(m);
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
        timer = setInterval(() => { s--; tp.textContent = s > 0 ? s : "⏰"; if (s <= 0 || !document.body.contains(tp)) { clearInterval(timer); if (s <= 0) SFX.bell(); } }, 1000);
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
  const { card, pills } = liveShell("🤐 Le Tabou de Noël", "Une personne voit la carte et décrit le mot, SANS dire le mot ni les 4 mots interdits. L’autre personne devine. 60 secondes par manche !<span class=\"en\"> Describe the word without saying it or the 4 forbidden words. The other person guesses.</span>");
  const deck = shuffle(TABOO); let i = 0, score = 0, time = 60, t = null, hidden = false;
  const sp = pill("✅ 0"), tp = pill("⏱ 60", "red"); pills.append(sp, tp);
  const cardEl = el("div", { class: "taboo-card" });
  const draw = () => { const [w, f] = deck[i % deck.length]; cardEl.innerHTML = hidden ? `<div class="tb-word">🙈</div><p>La carte est cachée : écoutez et devinez !</p>` : `<div class="tb-word">${w}</div><div class="tb-no">${f.map(x => `<span>🚫 ${x}</span>`).join("")}</div>`; };
  const row = el("div", { class: "btn-row", style: "justify-content:center" });
  const start = el("button", { class: "btn red" }, "▶ Commencer (60 s)");
  start.addEventListener("click", () => { clearInterval(t); time = 60; score = 0; sp.textContent = "✅ 0"; t = setInterval(() => { time--; tp.textContent = "⏱ " + time; if (time <= 0 || !document.body.contains(tp)) { clearInterval(t); if (time <= 0) { SFX.win(); cardEl.innerHTML = `<div class="tb-word">⏰ ${score} mot${score > 1 ? "s" : ""} !</div>`; award("taboo", score >= 6 ? 3 : score >= 3 ? 2 : 1); } } }, 1000); });
  row.append(start,
    el("button", { class: "btn", onclick: () => { score++; sp.textContent = "✅ " + score; SFX.ok(); i++; draw(); } }, "✅ Trouvé !"),
    el("button", { class: "btn ghost", onclick: () => { i++; draw(); } }, "⏭ Passer"),
    el("button", { class: "btn ghost", onclick: () => { SFX.no(); score = Math.max(0, score - 1); sp.textContent = "✅ " + score; i++; draw(); } }, "🚫 Mot interdit !"),
    el("button", { class: "btn ghost", onclick: () => { hidden = !hidden; draw(); } }, "🙈 Cacher / montrer la carte"));
  card.append(cardEl, row); draw();
}

/* ---- Would you rather ---- */
function liveRather() {
  const { card } = liveShell("🤔 Vous préférez… ?", "Choisissez une option et expliquez pourquoi. Puis posez la question à votre professeur ! Utilisez : Je préfère… parce que… / J’aimerais mieux… / Personnellement, je choisis…<span class=\"en\"> Choose one option and explain why. Then ask your teacher!</span>");
  const deck = shuffle(WOULD_RATHER); let i = 0;
  const area = el("div");
  const draw = () => {
    area.innerHTML = ""; const [a, b] = deck[i % deck.length];
    area.appendChild(el("h3", { class: "center" }, "Vous préférez…"));
    const r = el("div", { class: "rather" });
    const frame = el("div", { class: "spot-info" }, "👆 Choisissez !");
    [a, b].forEach((o, k) => {
      const btn = el("button", { class: "rather-opt ro" + k }, o);
      btn.addEventListener("click", () => { $$(".rather-opt", r).forEach(x => x.classList.toggle("on", x === btn)); SFX.pop(); const s = `Je préfère ${o.replace(/[\u{1F000}-\u{1FFFF}\u{2600}-\u{27BF}\u{FE0F}]/gu, "").trim()} parce que…`; frame.innerHTML = `🗣️ <b>${s}</b> <br><span class="tiny">Puis demandez : « Et vous ? Vous préférez… ou… ? »</span>`; });
      r.appendChild(btn); if (k === 0) r.appendChild(el("div", { class: "or" }, "OU"));
    });
    area.append(r, frame);
    const q = `Vous préférez ${a} ou ${b} ?`; area.appendChild(sayBtn(q));
    area.appendChild(el("button", { class: "btn gold", style: "margin-left:8px", onclick: () => { i++; draw(); award("rather", 1); } }, "Question suivante ▶"));
  };
  card.appendChild(area); draw();
}

/* ---- Guess the gift ---- */
function liveGift() {
  const { card } = liveShell("🎁 Le cadeau mystère (20 questions)", "Une personne regarde le cadeau en secret. L’autre pose des questions (réponse : oui ou non) pour deviner. Maximum 20 questions !<span class=\"en\"> One person peeks at the gift; the other asks yes/no questions to guess it.</span>");
  let gift = null, n = 0;
  const box = el("div", { class: "mystery" }, "🎁"); const info = el("div", { class: "center" });
  const counter = pill("Questions : 0/20");
  const log = el("div", { class: "gift-log" });
  const row = el("div", { class: "btn-row", style: "justify-content:center" });
  const wrapBtn = el("button", { class: "btn red" }, "🎁 Emballer un nouveau cadeau");
  const peek = el("button", { class: "btn ghost" }, "👀 Regarder (secret !)");
  wrapBtn.addEventListener("click", () => { gift = MYSTERY_GIFTS[Math.floor(Math.random() * MYSTERY_GIFTS.length)]; n = 0; counter.textContent = "Questions : 0/20"; log.innerHTML = ""; box.textContent = "🎁"; box.classList.remove("open"); info.textContent = "Un nouveau cadeau mystère est prêt !"; SFX.pop(); });
  peek.addEventListener("click", () => { if (!gift) return; box.textContent = gift[0]; info.textContent = gift[1]; setTimeout(() => { box.textContent = "🎁"; info.textContent = "Chut ! 🤫"; }, 1600); });
  const ans = (yes) => { if (!gift) return; n++; counter.textContent = `Questions : ${n}/20`; log.prepend(el("span", { class: "chip " + (yes ? "ok" : "no") }, `${n}. ${yes ? "Oui ✅" : "Non ❌"}`)); yes ? SFX.ok() : SFX.no(); if (n >= 20) { info.innerHTML = "⏰ 20 questions ! Dernière chance…"; } };
  const reveal = el("button", { class: "btn gold" }, "🎉 Montrer le cadeau");
  reveal.addEventListener("click", () => { if (!gift) return; box.textContent = gift[0]; box.classList.add("open"); info.innerHTML = `C’est <b>${gift[1]}</b> ! Trouvé en ${n} question${n > 1 ? "s" : ""}.`; speak("C’est " + gift[1] + " !"); SFX.win(); award("gift", n <= 10 ? 3 : n <= 15 ? 2 : 1); });
  row.append(wrapBtn, peek, el("button", { class: "btn", onclick: () => ans(true) }, "✅ Oui"), el("button", { class: "btn red", onclick: () => ans(false) }, "❌ Non"), reveal);
  const helpers = el("div", { class: "card" }, "<h4>💡 Des questions à poser</h4>");
  const hl = el("div", { class: "opts" });
  GIFT_QUESTIONS.forEach(q => { const b = el("button", { class: "opt" }, q); b.addEventListener("click", () => speak(q)); hl.appendChild(b); });
  helpers.appendChild(hl);
  const cRow = el("div", { class: "btn-row", style: "justify-content:center" }); cRow.appendChild(counter);
  card.append(box, info, cRow, row, log, helpers);
}

/* ---- Two truths ---- */
function liveTruths() {
  const { card } = liveShell("🤥 Deux vérités, un mensonge", "Lisez les trois phrases : deux sont vraies, une est fausse. Trouvez le mensonge ! Ensuite, dites trois phrases sur VOTRE Noël et l’autre personne devine.<span class=\"en\"> Two sentences are true, one is a lie. Find it! Then say three sentences about your own Christmas.</span>");
  const deck = shuffle(TWO_TRUTHS); let i = 0, score = 0;
  const area = el("div");
  const draw = () => {
    area.innerHTML = "";
    if (i >= deck.length) { area.innerHTML = `<div class="result-big">🎉 ${score}/${deck.length}</div>`; award("truths", score >= 5 ? 3 : score >= 3 ? 2 : 1); area.appendChild(yourTurn()); return; }
    const s = deck[i]; const o = el("div", { class: "opts col" }); const fb = el("div", { class: "fb" });
    area.appendChild(el("p", {}, `<span class="pill">${i + 1}/${deck.length}</span> Quel est le mensonge ? 🤥`));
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
  const yourTurn = () => el("div", { class: "card" }, `<h4>🗣️ À vous !</h4><p>Dites trois phrases sur votre Noël à votre professeur. Deux sont vraies, une est fausse !</p><ul><li>Tous les ans, je… / Quand j’étais enfant, je…</li><li>À Noël dernier, j’ai… / Je n’ai jamais…</li><li>Dans ma famille, on… / Le 24, nous…</li></ul><p><b>Pour deviner :</b> « Je pense que le mensonge, c’est la phrase numéro 2, parce que… »</p>`);
  card.append(area, yourTurn()); draw();
}

/* ---- Bingo ---- */
function liveBingo() {
  const { card, pills } = liveShell("🎯 Le loto de Noël", "Le professeur (ou l’ordinateur 🔊) lit une DÉFINITION. Vous avez le mot ? Cliquez dessus ! Quatre mots en ligne, en colonne ou en diagonale = LOTO !<span class=\"en\"> Listen to the definition. If you have the word, click it. Four in a row wins!</span>");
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
  const hp = pill("😶 Hésitations : 0"), rp = pill("🔁 Répétitions : 0");
  const start = el("button", { class: "btn red big" }, "▶ Commencer");
  start.addEventListener("click", () => { clearInterval(t); s = 60; hes = 0; rep = 0; hp.textContent = "😶 Hésitations : 0"; rp.textContent = "🔁 Répétitions : 0"; big.textContent = s; SFX.bell(); t = setInterval(() => { s--; big.textContent = s; if (s <= 10) big.classList.add("hot"); if (s <= 0 || !document.body.contains(big)) { clearInterval(t); big.classList.remove("hot"); if (s <= 0) { big.textContent = "⏰"; SFX.win(); award("minute", hes + rep <= 2 ? 3 : hes + rep <= 5 ? 2 : 1); } } }, 1000); });
  const row = el("div", { class: "btn-row", style: "justify-content:center" });
  row.append(start, el("button", { class: "btn ghost", onclick: () => { hes++; hp.textContent = "😶 Hésitations : " + hes; SFX.no(); } }, "+ 😶 Hésitation"), el("button", { class: "btn ghost", onclick: () => { rep++; rp.textContent = "🔁 Répétitions : " + rep; SFX.no(); } }, "+ 🔁 Répétition"), el("button", { class: "btn ghost", onclick: () => { clearInterval(t); } }, "⏸ Pause"));
  const top = el("div", { class: "btn-row", style: "justify-content:center" }); top.append(sel, rnd);
  const counts = el("div", { class: "btn-row", style: "justify-content:center" }); counts.append(hp, rp);
  card.append(top, topic, big, row, counts);
}

/* ---------- dialogue avatars ---------- */
function avatarFor(n) { return AVATARS[n] || "🙂"; }

/* =========================================================
   6. GAMES
   ========================================================= */
const GAMES = [
  { id: "advent", icon: "📅", name: "Le calendrier de l’Avent", sub: "24 cases, 24 surprises", fn: gameAdvent },
  { id: "memory", icon: "🃏", name: "Le memory", sub: "Trouver les paires", fn: gameMemory },
  { id: "scramble", icon: "🔀", name: "Les lettres mélangées", sub: "Retrouver les mots", fn: gameScramble },
  { id: "snowman", icon: "⛄", name: "Sauvez le bonhomme !", sub: "Deviner avant qu’il fonde", fn: gameSnowman },
  { id: "speed", icon: "⚡", name: "Contre la montre", sub: "60 secondes, partez !", fn: gameSpeed },
  { id: "search", icon: "🔍", name: "Les mots mêlés", sub: "Trouver 12 mots", fn: gameSearch },
  { id: "sort", icon: "🍽️", name: "Le grand buffet", sub: "Quel plat, quelle maison ?", fn: gameSort },
  { id: "papillote", icon: "🍬", name: "Les papillotes", sub: "Des blagues + parler", fn: gamePapillote },
  { id: "sleigh", icon: "🛷", name: "La course du traîneau", sub: "Vrai ou faux ?", fn: gameSleigh }
];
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

/* ---- 1. Advent calendar ---- */
function gameAdvent() {
  const { card, pills } = gameShell("📅 Le calendrier de l’Avent", "Ouvrez les cases dans l’ordre que vous voulez. Derrière chaque case, il y a une question et une info.<span class=\"en\"> Open the doors in any order. Each one hides a question and a fun fact.</span>");
  const score = pill(""); pills.appendChild(score);
  const reset = el("button", { class: "btn ghost small" }, "♻️ Fermer toutes les cases");
  pills.appendChild(reset);
  const grid = el("div", { class: "advent" }); card.appendChild(grid);
  const upd = () => {
    const vals = Object.values(state.advent); const good = vals.filter(Boolean).length;
    score.textContent = `🚪 ${vals.length}/24 · ✅ ${good}`;
    if (vals.length === 24) award("advent", good >= 22 ? 3 : good >= 16 ? 2 : 1);
    else if (vals.length >= 8) award("advent", good >= 8 ? 1 : 0);
  };
  reset.addEventListener("click", () => { state.advent = {}; save(); gameAdvent(); });
  const order = [7, 15, 2, 21, 11, 4, 18, 1, 23, 9, 13, 6, 20, 3, 16, 10, 22, 5, 12, 19, 8, 14, 17, 24];
  order.forEach(n => {
    const d = el("button", { class: "door" + (n === 24 ? " day24" : "") }, n === 24 ? "🎁 24" : String(n));
    if (state.advent[n] !== undefined) { d.classList.add("done"); d.textContent = state.advent[n] ? "⭐" : "❄️"; }
    d.addEventListener("click", () => openDoor(n, d, upd));
    grid.appendChild(d);
  });
  upd();
}
function openDoor(n, door, upd) {
  const [q, opts, fact] = ADVENT[n - 1];
  const m = el("div", { class: "modal" });
  const box = el("div", { class: "modal-box" }, `<h3>🚪 Case ${n}</h3><p class="q-text">${q}</p>`);
  const o = el("div", { class: "opts" }); const fb = el("div", { class: "fb" });
  const close = el("button", { class: "btn", style: "margin-top:14px" }, "Fermer ✖");
  close.addEventListener("click", () => m.remove());
  m.addEventListener("click", e => { if (e.target === m) m.remove(); });
  shuffleOpts(opts).forEach(op => {
    const b = el("button", { class: "opt" }, op);
    b.addEventListener("click", () => {
      const ok = op === opts[0];
      $$(".opt", o).forEach(x => { x.disabled = true; if (x.textContent === opts[0]) x.classList.add("right"); });
      if (!ok) b.classList.add("wrongpick");
      fb.className = "fb " + (ok ? "ok" : "no");
      fb.innerHTML = (ok ? "✅ Bravo ! " : `❌ Oups ! La réponse est : <b>${opts[0]}</b>. `) + `<br><span style="color:var(--ink);font-weight:600">🎄 ${fact}</span> `;
      fb.appendChild(sayBtn(fact));
      if (state.advent[n] === undefined) { state.advent[n] = ok; save(); }
      door.classList.add("done"); door.textContent = state.advent[n] ? "⭐" : "❄️";
      if (ok) confetti(12);
      upd();
    });
    o.appendChild(b);
  });
  box.append(o, fb, close); m.appendChild(box); document.body.appendChild(m);
}

/* ---- 2. Memory ---- */
function gameMemory() {
  const { card, pills } = gameShell("🃏 Le memory", "Trouvez les paires : une image et son mot en français.<span class=\"en\"> Find the pairs: a picture and its French word.</span>");
  const movesP = pill("Coups : 0"); const again = el("button", { class: "btn ghost small" }, "🔀 Nouvelle partie");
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
    body.appendChild(el("p", {}, `🇬🇧 Indice : <b>${en}</b> · ${art} …`));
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

/* ---- 4. Save the snowman ---- */
const bare = c => c.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
function snowmanSVG(lives) {
  const show = n => lives > n ? 1 : 0.08;
  return `<svg viewBox="0 0 170 210">
    <ellipse cx="85" cy="200" rx="${60 + (6 - lives) * 8}" ry="8" fill="#cfe7f5"/>
    <circle cx="85" cy="155" r="45" fill="#fff" stroke="#cbd9e3" stroke-width="3" opacity="${show(0)}"/>
    <circle cx="85" cy="88" r="32" fill="#fff" stroke="#cbd9e3" stroke-width="3" opacity="${show(1)}"/>
    <g opacity="${show(2)}"><circle cx="74" cy="82" r="4" fill="#222"/><circle cx="96" cy="82" r="4" fill="#222"/></g>
    <polygon points="85,90 110,96 85,98" fill="#ff8c1a" opacity="${show(3)}"/>
    <g opacity="${show(4)}"><rect x="55" y="112" width="60" height="12" rx="6" fill="#b3202c"/><rect x="95" y="118" width="12" height="30" rx="5" fill="#b3202c"/></g>
    <g opacity="${show(5)}"><rect x="62" y="48" width="46" height="10" fill="#1f2622"/><rect x="70" y="18" width="30" height="34" fill="#1f2622"/><rect x="70" y="42" width="30" height="6" fill="#d4a73c"/></g>
  </svg>`;
}
let snowWins = 0, snowRounds = 0;
function gameSnowman() {
  const { card, pills } = gameShell("⛄ Sauvez le bonhomme de neige !", "Devinez le mot, lettre par lettre. À chaque erreur, le bonhomme fond un peu. Vous avez 6 vies ! La lettre E montre aussi É, È et Ê.<span class=\"en\"> Guess the word letter by letter. The key E also finds É, È and Ê.</span>");
  const [word, clue] = SNOW_WORDS[Math.floor(Math.random() * SNOW_WORDS.length)];
  let lives = 6; const guessed = new Set();
  const sp = pill(`🏆 Sauvés : ${snowWins}/${snowRounds}`); pills.appendChild(sp);
  const wrap = el("div", { class: "snowman-wrap" });
  const sm = el("div", { class: "snowman" }, snowmanSVG(6));
  const right = el("div", {});
  const wordEl = el("div", { class: "hang-word" });
  const keys = el("div", { class: "keys" });
  const info = el("div", { class: "center" }, `💡 <b>Indice :</b> ${clue} · ❤️ <span id="snowLives">6</span>`);
  const fb = el("div", { class: "result-big" });
  right.append(info, wordEl, keys, fb); wrap.append(sm, right); card.appendChild(wrap);
  const drawWord = () => { wordEl.textContent = word.split("").map(c => c === " " ? " / " : !/[A-Z]/.test(bare(c)) || guessed.has(bare(c)) ? c : "_").join(" "); };
  const finish = (won) => {
    snowRounds++; if (won) snowWins++;
    sp.textContent = `🏆 Sauvés : ${snowWins}/${snowRounds}`;
    $$(".key", keys).forEach(k => k.disabled = true);
    fb.innerHTML = won ? `🎉 Vous avez sauvé le bonhomme de neige ! <b>${word}</b>` : `💧 Oh non, il a fondu ! C’était : <b>${word}</b>.`;
    speak(word.toLowerCase());
    award("snowman", snowWins >= 3 ? 3 : snowWins);
    fb.appendChild(el("div", {}, ""));
    fb.appendChild(el("button", { class: "btn", onclick: gameSnowman }, "⛄ Mot suivant"));
  };
  "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").forEach(L => {
    const k = el("button", { class: "key" }, L);
    k.addEventListener("click", () => {
      k.disabled = true; guessed.add(L);
      if (bare(word).includes(L)) { k.classList.add("hit"); drawWord(); if (bare(word).split("").every(c => !/[A-Z]/.test(c) || guessed.has(c))) finish(true); }
      else { k.classList.add("miss"); lives--; $("#snowLives").textContent = lives; sm.innerHTML = snowmanSVG(lives); if (lives <= 0) finish(false); }
    });
    keys.appendChild(k);
  });
  drawWord();
}

/* ---- 5. Speed round ---- */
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
  const { card, pills } = gameShell("🍽️ Le grand buffet", "Glissez chaque plat vers la bonne maison (3 plats par maison). Sur un téléphone : touchez un plat, puis un panier.<span class=\"en\"> Drag each dish to the right home (3 dishes each). On a phone: tap a dish, then a basket.</span>");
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
    const b = el("div", { class: "bin" }, `<h4>${HOME_LABEL(c)}</h4>`); const z = el("div", { class: "chips" }); b.appendChild(z); b._c = c;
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

/* ---- 8. Papillotes ---- */
let papOpened = 0;
function gamePapillote() {
  const { card, pills } = gameShell("🍬 Les papillotes", "Une tradition française, née à Lyon ! Une papillote est un chocolat dans un papier brillant, avec un petit message. Ouvrez-la : il y a une blague (très mauvaise !) et un défi à l’oral.<span class=\"en\"> A papillote is a chocolate in shiny paper with a little message inside. Open it for a (very bad) joke and a speaking challenge!</span>");
  const cp = pill(`🍬 ${papOpened} ouverte${papOpened > 1 ? "s" : ""}`); pills.appendChild(cp);
  const stage = el("div", { class: "cracker-stage" });
  const cr = el("div", { class: "cracker", title: "Ouvrez-moi !" }, "🍬");
  const out = el("div", { class: "cracker-out" });
  stage.append(el("p", {}, "👇 <b>Cliquez sur la papillote pour l’ouvrir !</b>"), cr, out); card.appendChild(stage);
  const sweets = ["un chocolat noir 🍫", "un chocolat au lait 🍫", "un chocolat praliné 🌰", "un caramel 🍮", "une pâte de fruits 🍓"];
  let deck = shuffle(PAPILLOTES);
  cr.addEventListener("click", () => {
    if (!deck.length) deck = shuffle(PAPILLOTES);
    const [joke, answer, why, challenge] = deck.pop();
    cr.classList.remove("bang"); void cr.offsetWidth; cr.classList.add("bang");
    papOpened++; cp.textContent = `🍬 ${papOpened} ouverte${papOpened > 1 ? "s" : ""}`;
    award("papillote", Math.min(3, Math.floor(papOpened / 3)));
    out.classList.remove("show"); void out.offsetWidth;
    out.innerHTML = `<div class="crown">✨ Et voilà ! ✨</div><p>Vous avez trouvé ${sweets[Math.floor(Math.random() * sweets.length)]} !</p><p><b>😂 La blague :</b> ${joke}</p>`;
    const ans = el("p", { class: "hidden" }, `<b>${answer}</b><br><span class="en">💡 ${why}</span>`);
    const reveal = el("button", { class: "btn ghost small" }, "🤔 Montrer la réponse");
    reveal.addEventListener("click", () => { ans.classList.remove("hidden"); reveal.remove(); speak(joke + " " + answer.replace(/\(.*\)/, "")); });
    const ch = el("p", {}, `<b>🎤 Le défi à l’oral :</b> ${challenge} `); ch.appendChild(sayBtn(challenge));
    out.append(reveal, ans, ch, el("p", { class: "tiny" }, "💡 Pour vous écouter, enregistrez-vous dans « Parler & écrire » → Discussion."));
    out.classList.add("show"); confetti(15);
  });
}

/* ---- 9. Sleigh race ---- */
function gameSleigh() {
  const { card, pills } = gameShell("🛷 La course du traîneau", "Aidez le Père Noël à arriver à la maison ! À chaque bonne réponse, le traîneau avance. Vrai ou faux ?<span class=\"en\"> Each correct answer moves the sleigh forward. True or false?</span>");
  const qs = shuffle(TRUE_FALSE).slice(0, 10);
  let i = 0, score = 0;
  const sp = pill("✅ 0/10"); pills.appendChild(sp);
  const track = el("div", { class: "sleigh-track" }, `<span class="sleigh">🦌🛷</span><span class="house">🏠</span>`);
  const q = el("p", { class: "q-text center", style: "font-size:1.2rem;min-height:60px" });
  const btns = el("div", { class: "tf-btns" });
  const fb = el("div", { class: "fb center" });
  const T = el("button", { class: "btn" }, "✅ VRAI"), F = el("button", { class: "btn red" }, "❌ FAUX");
  btns.append(T, F); card.append(track, q, btns, fb);
  const show = () => {
    if (i >= 10) {
      btns.remove(); const s = score >= 9 ? 3 : score >= 7 ? 2 : score >= 5 ? 1 : 0; award("sleigh", s);
      q.innerHTML = `<span class="result-big">${score >= 9 ? "🎉 Le Père Noël est à l’heure !" : "🎄 La course est finie !"} ${score}/10 ${"⭐".repeat(s)}</span>`;
      fb.innerHTML = ""; fb.appendChild(el("button", { class: "btn", onclick: gameSleigh }, "🛷 Rejouer")); return;
    }
    q.textContent = qs[i][0]; q.appendChild(document.createTextNode(" ")); q.appendChild(sayBtn(qs[i][0]));
  };
  const answer = (v) => {
    if (i >= 10) return;
    const ok = qs[i][1] === v;
    if (ok) { score++; $(".sleigh", track).style.left = `calc(${score * 8.5}% )`; fb.className = "fb ok center"; fb.textContent = "✅ Correct !"; }
    else { fb.className = "fb no center"; fb.textContent = `❌ Non, c’est ${qs[i][1] ? "VRAI" : "FAUX"}.`; track.classList.add("shake"); setTimeout(() => track.classList.remove("shake"), 400); }
    sp.textContent = `✅ ${score}/10`; i++; setTimeout(show, 900);
  };
  T.addEventListener("click", () => answer(true)); F.addEventListener("click", () => answer(false));
  show();
}

/* =========================================================
   7. REVIEW, SURVEY, RESULTS
   ========================================================= */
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
  lines.push("NOËL DE A À Z · SpeakEasyTisha");
  lines.push("Apprenant(e) : " + (state.name || "-"));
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
  lines.push("OÙ PARLE-T-ON FRANÇAIS ? : " + goodIn("world") + "/" + WORLD_QUIZ.length);
  lines.push(""); lines.push("JEUX");
  GAMES.concat(LIVE_GAMES).forEach(g => lines.push(`  ${g.name} : ${state.stars[g.id] !== undefined ? state.stars[g.id] + " étoile(s)" : "pas encore joué"}`));
  lines.push(""); lines.push("L’EXPÉRIENCE DE NOËL");
  Object.values(HOMES).forEach(h => lines.push(`  ${h.family} (${h.city}) : ${CHAPTERS.filter((c, i) => (state.chapDone || {})[h.key + "-" + i]).length}/10 chapitres`));
  lines.push(`  Passeport de Noël : ${Object.keys(state.passport || {}).length}/${COMPARE.length} tampons`);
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
  [["🗺️ Où parle-t-on français ?", "world", WORLD_QUIZ], ["🌍 Quiz de culture", "culture", CULTURE_QUIZ]].forEach(([n, id, list]) => r.appendChild(el("div", { class: "sum-row" }, `<span>${n}</span><b>${goodIn(id)}/${list.length}</b>`)));
  Object.values(HOMES).forEach(h => r.appendChild(el("div", { class: "sum-row" }, `<span>${h.flag} ${h.family}</span><b>${CHAPTERS.filter((c, i) => (state.chapDone || {})[h.key + "-" + i]).length}/10 chapitres</b>`)));
  r.appendChild(el("div", { class: "sum-row" }, `<span>🛂 Passeport de Noël</span><b>${Object.keys(state.passport || {}).length}/${COMPARE.length}</b>`));
  r.appendChild(el("div", { class: "sum-row" }, `<span>🎮 Étoiles gagnées</span><b>${Object.values(state.stars).reduce((a, b) => a + b, 0)}</b>`));
}
$("#copyResults").addEventListener("click", () => copyText(resultsText()));
$("#downloadResults").addEventListener("click", () => {
  const blob = new Blob(["\ufeff" + resultsText()], { type: "text/plain;charset=utf-8" });
  const a = el("a", { href: URL.createObjectURL(blob), download: `resultats-noel-${(state.name || "apprenant").replace(/\s+/g, "-")}.txt` });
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

/* =========================================================
   SNOW
   ========================================================= */
(function snow() {
  const cv = $("#snow"), ctx = cv.getContext("2d"); let W, H, flakes = [];
  const size = () => { W = cv.width = innerWidth; H = cv.height = innerHeight; };
  size(); addEventListener("resize", size);
  const reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  for (let i = 0; i < (reduce ? 0 : 70); i++) flakes.push({ x: Math.random() * W, y: Math.random() * H, r: 1 + Math.random() * 3, s: 0.3 + Math.random() * 1, d: Math.random() * 6 });
  (function loop() {
    if (!document.body.classList.contains("no-snow")) {
      ctx.clearRect(0, 0, W, H); ctx.fillStyle = "rgba(255,255,255,.85)";
      ctx.beginPath();
      flakes.forEach(f => { f.y += f.s; f.d += 0.01; f.x += Math.sin(f.d) * 0.4; if (f.y > H) { f.y = -5; f.x = Math.random() * W; } ctx.moveTo(f.x, f.y); ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2); });
      ctx.fill();
    }
    requestAnimationFrame(loop);
  })();
})();

/* =========================================================
   INIT
   ========================================================= */
renderExperience();
$("#muteToggle").checked = !state.mute;
renderVocabSelect(); renderVocab();
renderCulture();
renderGrammar();
renderDialogues(); renderPhrases(); renderWriting(); renderDiscuss();
renderGameMenu();
renderSurvey();
applyEn();
renderVoiceGuide();
updateStats();
