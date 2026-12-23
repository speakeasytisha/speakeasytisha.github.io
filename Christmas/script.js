/* =========================================================
   Christmas from A to Z · SpeakEasyTisha
   script.js — data first, then the interactive engine
   ========================================================= */
"use strict";

/* ---------------------------------------------------------
   1. THE CHRISTMAS JOURNEY (timeline)
   --------------------------------------------------------- */
const JOURNEY = [
  { icon:"📩", when:"Late November – early December", title:"The invitation",
    lead:"Christmas starts with a question: <b>Where are we going to spend Christmas this year?</b> Families decide who hosts, who comes, and who brings what.",
    fr:"Noël commence par une question : où allons-nous passer Noël cette année ? On décide qui reçoit, qui vient et qui apporte quoi.",
    phrases:[
      ["Would you like to spend Christmas with us this year?","Voulez-vous passer Noël avec nous cette année ?"],
      ["We're hosting Christmas dinner on the 25th.","Nous recevons pour le dîner de Noël le 25."],
      ["I'd love to! Can I bring anything?","Avec plaisir ! Je peux apporter quelque chose ?"],
      ["I'm afraid we can't come. We're going to my in-laws'.","Je crains que nous ne puissions pas venir. Nous allons chez ma belle-famille."],
      ["Please RSVP by December 15th.","Merci de répondre avant le 15 décembre."]
    ],
    notes:{us:"Americans often say <b>Happy Holidays</b> in invitations. A <b>potluck</b> = each guest brings a dish.",
           uk:"British people often <b>host Christmas lunch</b>. You might hear: <i>“Are you doing Christmas at yours this year?”</i>",
           fr:"In France, families often decide <b>whose house</b> for the <b>réveillon</b> (24th) and whose house for <b>lunch</b> on the 25th."}},
  { icon:"🛍️", when:"December", title:"Shopping for decorations and presents",
    lead:"Time to go shopping! We buy <b>decorations</b>, <b>presents</b>, <b>wrapping paper</b> and maybe a <b>real tree</b> at a Christmas market or a tree farm.",
    fr:"C’est le moment des achats : décorations, cadeaux, papier cadeau et peut-être un vrai sapin.",
    phrases:[
      ["I still haven't finished my Christmas shopping!","Je n’ai toujours pas fini mes achats de Noël !"],
      ["Do you prefer a real tree or an artificial one?","Tu préfères un vrai sapin ou un sapin artificiel ?"],
      ["Could you gift-wrap it, please?","Pourriez-vous faire un paquet cadeau, s’il vous plaît ?"],
      ["What's on your Christmas list this year?","Qu’est-ce qu’il y a sur ta liste de Noël cette année ?"],
      ["The shops are so crowded in December!","Les magasins sont tellement bondés en décembre !"]
    ],
    notes:{us:"Many people start shopping on <b>Black Friday</b> (the day after Thanksgiving). Some families go to a <b>Christmas tree farm</b> and cut their own tree.",
           uk:"People love <b>Christmas markets</b> and <b>stocking fillers</b> (small gifts for the stocking).",
           fr:"The famous <b>marchés de Noël</b> (Strasbourg, Colmar) attract visitors from all over the world."}},
  { icon:"🎄", when:"Early December", title:"Decorating the tree and the house",
    lead:"We <b>put up</b> the tree, <b>hang</b> the ornaments, <b>string</b> the lights and put the <b>star</b> or the <b>angel</b> on top. Outside, some people decorate the whole house!",
    fr:"On installe le sapin, on accroche les boules, on met les guirlandes lumineuses et l’étoile au sommet.",
    phrases:[
      ["Let's put up the tree this weekend!","Installons le sapin ce week-end !"],
      ["Can you pass me the lights? They're all tangled!","Tu peux me passer les guirlandes ? Elles sont toutes emmêlées !"],
      ["Who wants to put the star on top?","Qui veut mettre l’étoile au sommet ?"],
      ["We hang the stockings on the fireplace.","Nous accrochons les chaussettes à la cheminée."],
      ["Mind the ornaments, they're fragile!","Attention aux boules, elles sont fragiles !"]
    ],
    notes:{us:"Many Americans put up the tree <b>right after Thanksgiving</b>. Houses often have huge <b>outdoor lights</b> and inflatable Santas.",
           uk:"British people say <b>baubles</b> (ornaments) and <b>fairy lights</b>. Many take the tree down on <b>Twelfth Night</b> (5th or 6th January).",
           fr:"Many French families set up a <b>crèche</b> (nativity scene); in Provence, with little clay figures called <b>santons</b>."}},
  { icon:"🍪", when:"The days before Christmas", title:"Getting ready: cards, baking and carols",
    lead:"We open the <b>advent calendar</b> every morning, <b>send Christmas cards</b>, <b>bake cookies</b>, wear our <b>Christmas jumpers</b> and listen to <b>carols</b>.",
    fr:"On ouvre le calendrier de l’Avent, on envoie des cartes, on fait des biscuits et on écoute des chants de Noël.",
    phrases:[
      ["Have you sent your Christmas cards yet?","As-tu déjà envoyé tes cartes de Noël ?"],
      ["The house smells of gingerbread!","La maison sent le pain d’épices !"],
      ["We're doing Secret Santa at work.","On fait un Secret Santa au travail."],
      ["Let's watch a Christmas film tonight.","Regardons un film de Noël ce soir."],
      ["I love singing carols by the fire.","J’adore chanter des chants de Noël au coin du feu."]
    ],
    notes:{us:"<b>Ugly Christmas sweater parties</b> and <b>gingerbread houses</b> are very popular. Some families bake cookies to leave for Santa.",
           uk:"<b>Christmas Jumper Day</b> raises money for charity. Families go to see a <b>pantomime</b> at the theatre.",
           fr:"Children write a <b>letter to Père Noël</b>; the French post office answers thousands of them every year."}},
  { icon:"🌙", when:"December 24th", title:"Christmas Eve",
    lead:"The night before Christmas is full of magic. Some families go to <b>midnight Mass</b>, others have a big <b>dinner</b>. Children <b>hang their stockings</b> and leave a <b>snack for Santa</b>.",
    fr:"La veille de Noël est pleine de magie : messe de minuit, grand dîner, chaussettes accrochées et petit goûter pour le Père Noël.",
    phrases:[
      ["Go to bed early, or Santa won't come!","Va te coucher tôt, sinon le Père Noël ne viendra pas !"],
      ["Let's leave some milk and cookies for Santa.","Laissons du lait et des biscuits pour le Père Noël."],
      ["Don't forget a carrot for the reindeer!","N’oublie pas une carotte pour les rennes !"],
      ["We always open one present on Christmas Eve.","Nous ouvrons toujours un cadeau la veille de Noël."],
      ["Are you going to midnight Mass?","Tu vas à la messe de minuit ?"]
    ],
    notes:{us:"Kids leave <b>milk and cookies</b>, put on matching <b>Christmas pajamas</b>, and some families <b>track Santa</b> online with NORAD.",
           uk:"Children leave a <b>mince pie</b> and a glass of <b>sherry</b> for Father Christmas, and a carrot for Rudolph.",
           fr:"This is the big night in France: the <b>réveillon</b> dinner. In many families, the presents are opened <b>this evening</b>, after dinner or after midnight."}},
  { icon:"🎅", when:"The night of the 24th", title:"The night Santa comes",
    lead:"According to the story, Santa <b>flies</b> his <b>sleigh</b> pulled by <b>reindeer</b>, <b>lands on the roof</b>, <b>comes down the chimney</b>, fills the <b>stockings</b> and puts the presents <b>under the tree</b>.",
    fr:"Selon la légende, le Père Noël vole dans son traîneau tiré par des rennes, se pose sur le toit, descend par la cheminée et dépose les cadeaux.",
    phrases:[
      ["Santa comes down the chimney.","Le Père Noël descend par la cheminée."],
      ["He knows if you've been naughty or nice!","Il sait si tu as été sage ou pas !"],
      ["Listen! I can hear the sleigh bells!","Écoute ! J’entends les clochettes du traîneau !"],
      ["Santa ate all the cookies!","Le Père Noël a mangé tous les biscuits !"],
      ["Rudolph has a shiny red nose.","Rudolph a un nez rouge brillant."]
    ],
    notes:{us:"Americans call him <b>Santa Claus</b> or <b>Santa</b>. He lives at the <b>North Pole</b> with his <b>elves</b>.",
           uk:"British people say <b>Father Christmas</b> (and also Santa). Some children send their letters <b>up the chimney</b>!",
           fr:"In France, <b>le Père Noël</b> traditionally put gifts in children's <b>shoes</b> by the fireplace."}},
  { icon:"🎁", when:"December 25th – morning", title:"Christmas morning",
    lead:"The children <b>wake up very early</b>, run to the tree and <b>open their presents</b>. Wrapping paper everywhere! We say <b>thank you</b> and enjoy a slow breakfast.",
    fr:"Les enfants se réveillent très tôt, courent vers le sapin et ouvrent leurs cadeaux.",
    phrases:[
      ["Merry Christmas! Wake up, Santa came!","Joyeux Noël ! Réveille-toi, le Père Noël est passé !"],
      ["Oh, you shouldn't have! It's beautiful!","Oh, il ne fallait pas ! C’est magnifique !"],
      ["It's exactly what I wanted!","C’est exactement ce que je voulais !"],
      ["Who is this one for?","Pour qui est celui-là ?"],
      ["Let's take a family photo by the tree.","Prenons une photo de famille devant le sapin."]
    ],
    notes:{us:"This is <b>the</b> big moment in the USA: presents and <b>stockings</b> are opened on the morning of the 25th.",
           uk:"Same in the UK: <b>stockings</b> first (sometimes in bed!), then the presents under the tree.",
           fr:"Families who didn't open presents on the 24th open them now. Others just enjoy a quiet morning."}},
  { icon:"🦃", when:"December 25th – lunch or dinner", title:"Christmas dinner",
    lead:"The whole family sits around the table for a <b>feast</b>: a <b>roast</b>, lots of <b>side dishes</b>, a special <b>dessert</b>… and conversation!",
    fr:"Toute la famille se retrouve autour d’un grand repas : un rôti, des accompagnements, un dessert spécial… et la conversation !",
    phrases:[
      ["Dinner's ready! Come and sit down!","À table ! Venez vous asseoir !"],
      ["Could you pass the gravy, please?","Pourriez-vous me passer la sauce, s’il vous plaît ?"],
      ["This turkey is delicious! What's your secret?","Cette dinde est délicieuse ! C’est quoi ton secret ?"],
      ["I couldn't eat another bite!","Je ne pourrais plus rien avaler !"],
      ["Let's raise a glass to the cook!","Levons nos verres au cuisinier / à la cuisinière !"]
    ],
    notes:{us:"<b>Turkey or ham</b>, mashed potatoes, stuffing, green bean casserole, cranberry sauce… and <b>pies</b>!",
           uk:"Christmas <b>lunch</b>: roast turkey, roast potatoes, <b>pigs in blankets</b>, Brussels sprouts, then <b>Christmas pudding</b>. Everybody pulls <b>crackers</b> and wears a paper crown.",
           fr:"The 25th is often a long <b>family lunch</b>, with leftovers from the réveillon… and the <b>bûche de Noël</b>."}},
  { icon:"🛋️", when:"December 26th", title:"Boxing Day and leftovers",
    lead:"The day after Christmas is for <b>relaxing</b>, eating <b>leftovers</b>, going for a <b>walk</b>, playing <b>board games</b>… or shopping in the <b>sales</b>.",
    fr:"Le lendemain de Noël, on se repose, on mange les restes, on se promène, on joue… ou on fait les soldes.",
    phrases:[
      ["Turkey sandwiches again!","Encore des sandwichs à la dinde !"],
      ["Let's go for a long walk to burn off the calories!","Allons faire une longue promenade pour brûler les calories !"],
      ["I need to return this sweater, it's too small.","Je dois rendre ce pull, il est trop petit."],
      ["Who wants to play a board game?","Qui veut jouer à un jeu de société ?"],
      ["What are you doing for New Year's Eve?","Que fais-tu pour le réveillon du Nouvel An ?"]
    ],
    notes:{us:"December 26th is a <b>normal working day</b> for most Americans, but many people <b>return or exchange gifts</b>.",
           uk:"<b>Boxing Day</b> is a public holiday: football matches, sales and long country walks.",
           fr:"The 26th is a normal day, except in <b>Alsace-Moselle</b> where it is a public holiday (la Saint-Étienne)."}},
  { icon:"💌", when:"After Christmas", title:"The thank-you note",
    lead:"Good manners! We send a <b>thank-you note</b> or a message to the host and to the people who gave us presents. We say what we <b>enjoyed</b> and that we <b>had a wonderful time</b>.",
    fr:"La politesse ! On envoie un petit mot de remerciement à l’hôte et à ceux qui nous ont offert des cadeaux.",
    phrases:[
      ["Thank you so much for having us!","Merci beaucoup de nous avoir reçus !"],
      ["We had a wonderful time.","Nous avons passé un moment merveilleux."],
      ["The dinner was absolutely delicious.","Le dîner était absolument délicieux."],
      ["Thank you for the lovely scarf, I wear it every day!","Merci pour la jolie écharpe, je la porte tous les jours !"],
      ["Wishing you a happy and healthy New Year!","Je vous souhaite une bonne et heureuse année !"]
    ],
    notes:{us:"American children are often asked to write <b>thank-you cards</b> for every gift.",
           uk:"A short handwritten <b>thank-you note</b> is very appreciated. You might say: <i>“Thanks ever so much!”</i>",
           fr:"In France, we often send our wishes in January: <b>les vœux</b>. In English: <i>Happy New Year!</i>"}}
];

/* ---------------------------------------------------------
   2. VOCABULARY  [icon, English, French, definition, example, tag]
   --------------------------------------------------------- */
const VOCAB = [
 { id:"invite", name:"📩 Invitations & planning", intro:"Inviting people and organising the celebration.", words:[
  ["💌","an invitation","une invitation","a message asking someone to come to an event","We received an invitation to their Christmas party."],
  ["🙋","to invite","inviter","to ask someone to come to your home or an event","I'd like to invite you for Christmas dinner."],
  ["🏠","to host","recevoir (des invités)","to have guests at your home and take care of them","My sister is hosting Christmas this year."],
  ["👋","a guest","un invité / une invitée","a person you invite to your home","We have twelve guests for dinner!"],
  ["✅","to accept","accepter","to say yes to an invitation","Thank you, I'm happy to accept."],
  ["❌","to decline","décliner, refuser poliment","to politely say no to an invitation","I'm afraid I have to decline."],
  ["📮","RSVP","répondre s’il vous plaît","to answer an invitation (from French!)","Please RSVP by Friday."],
  ["🍲","a potluck","un repas partagé","a meal where each guest brings a dish","Let's do a potluck: everyone brings something.","US"],
  ["🥂","a get-together","une petite réunion, des retrouvailles","an informal meeting of friends or family","We're having a little get-together on the 23rd."],
  ["👨‍👩‍👧‍👦","the in-laws","la belle-famille","your husband's or wife's family","We're spending Christmas Eve with my in-laws."],
  ["🗓️","to plan","prévoir, organiser","to decide what you are going to do","What are you planning for Christmas?"]
 ]},
 { id:"tree", name:"🎄 The tree & decorations", intro:"Everything you need to decorate the tree and the house.", words:[
  ["🎄","a Christmas tree","un sapin de Noël","a fir or pine tree that we decorate","We bought a real Christmas tree."],
  ["🔴","an ornament / a bauble","une boule de Noël","a decoration you hang on the tree","Be careful, the glass ornaments are fragile.","US / UK"],
  ["💡","string lights / fairy lights","une guirlande lumineuse","small electric lights for the tree","The fairy lights are all tangled!","US / UK"],
  ["✨","tinsel","les guirlandes (brillantes)","shiny strips of decoration","My grandmother loves silver tinsel."],
  ["⭐","a tree topper / a star","la cime, l’étoile du sapin","the decoration at the top of the tree","My son puts the star on top every year."],
  ["👼","an angel","un ange","a decoration that represents an angel","We have an angel on top of our tree."],
  ["🌿","a wreath","une couronne","a circle of leaves for the front door","There's a beautiful wreath on their door."],
  ["🌱","mistletoe","le gui","a plant: people kiss under it!","They kissed under the mistletoe."],
  ["🍃","holly","le houx","a plant with spiky leaves and red berries","The table is decorated with holly."],
  ["🐑","a nativity scene","une crèche","a model of the birth of Jesus","My mother sets up the nativity scene."],
  ["🕯️","a candle","une bougie","it gives light when you burn it","We light candles on the table."],
  ["🪢","a garland","une guirlande (de branches)","a long decoration of leaves or paper","We put a garland on the stairs."],
  ["⬆️","to put up / to take down","installer / enlever","to install / to remove (the tree, decorations)","We put up the tree on December 1st."]
 ]},
 { id:"gifts", name:"🛍️ Shopping & gifts", intro:"Buying, wrapping and giving presents.", words:[
  ["🎁","a present / a gift","un cadeau","something you give to someone","This present is for you!"],
  ["🧻","wrapping paper","le papier cadeau","decorative paper to cover presents","We need more wrapping paper."],
  ["🎀","a ribbon / a bow","un ruban / un nœud","decoration for a present","She tied a red bow on the box."],
  ["🏷️","a gift tag","une étiquette cadeau","a small label with the person's name","Write the name on the gift tag."],
  ["📝","a wish list / a Christmas list","une liste de Noël","a list of the presents you want","What's on your wish list?"],
  ["🧦","a stocking stuffer / filler","une petite surprise (pour la chaussette)","a small gift you put in a stocking","Chocolate is the perfect stocking stuffer.","US / UK"],
  ["🎁","to wrap / to unwrap","emballer / déballer","to cover / uncover a present","I spent all night wrapping presents!"],
  ["💳","a gift card","une carte cadeau","a card with money to spend in a shop","I got a gift card for the bookshop."],
  ["🏪","a Christmas market","un marché de Noël","an outdoor market with stalls in December","Let's go to the Christmas market in Strasbourg."],
  ["🛒","the sales","les soldes","when shops sell things cheaper","The sales start on Boxing Day."],
  ["🔄","to exchange / to return","échanger / rendre","to bring a present back to the shop","Can I exchange this sweater?"],
  ["🤫","Secret Santa","le Secret Santa (échange de cadeaux)","each person gives a gift to a person chosen by chance","We do Secret Santa at the office."]
 ]},
 { id:"santa", name:"🎅 Santa & the magic", intro:"Santa, his helpers and the magic of Christmas night.", words:[
  ["🎅","Santa Claus / Father Christmas","le Père Noël","the man who brings presents","Father Christmas came last night!","US / UK"],
  ["🧝","an elf (elves)","un lutin (des lutins)","Santa's little helpers","The elves make the toys."],
  ["🦌","a reindeer","un renne","the animals that pull Santa's sleigh","Rudolph is the most famous reindeer."],
  ["🛷","a sleigh","un traîneau","Santa's vehicle that flies in the sky","Santa's sleigh is full of presents."],
  ["🏠","a chimney","une cheminée (conduit)","the pipe above the fireplace","Santa comes down the chimney."],
  ["🔥","a fireplace","une cheminée (foyer)","the place where you make a fire inside","The stockings are hung by the fireplace."],
  ["🧦","a stocking","une chaussette de Noël","a big sock that Santa fills with small gifts","My stocking was full of chocolate."],
  ["❄️","the North Pole","le pôle Nord","where Santa lives","Santa lives at the North Pole."],
  ["📜","naughty or nice","pas sage ou sage","Santa's list: bad children or good children","Have you been naughty or nice?"],
  ["🔨","a workshop","un atelier","where the elves make toys","Santa's workshop is very busy."],
  ["🔔","sleigh bells","les grelots du traîneau","the bells on Santa's sleigh","I heard sleigh bells!"],
  ["🍪","milk and cookies / a mince pie","lait et biscuits / une mince pie","the snack children leave for Santa","We left milk and cookies by the tree.","US / UK"]
 ]},
 { id:"eve", name:"🌙 Christmas Eve (24th)", intro:"The magical night before Christmas.", words:[
  ["🌙","Christmas Eve","la veille de Noël (le 24)","December 24th","We have a big dinner on Christmas Eve."],
  ["⛪","midnight Mass","la messe de minuit","a church service at midnight","My parents go to midnight Mass."],
  ["🎶","a carol / to sing carols","un chant de Noël / chanter","a traditional Christmas song","We sang carols in the street."],
  ["🍽️","Christmas Eve dinner / the réveillon","le réveillon","the big French dinner on the 24th","The réveillon lasts until midnight."],
  ["🧦","to hang the stockings","accrocher les chaussettes","to put the stockings on the fireplace","Don't forget to hang your stocking!"],
  ["👕","Christmas pajamas / pyjamas","le pyjama de Noël","matching pajamas for the family","We all wear Christmas pajamas.","US / UK"],
  ["📖","a bedtime story","une histoire du soir","a story read before sleeping","Dad reads 'The Night Before Christmas'."],
  ["🛰️","to track Santa","suivre le Père Noël","to follow Santa's trip online","The kids track Santa on the computer.","US"],
  ["😴","to go to bed early","se coucher tôt","to go to sleep before the usual time","Go to bed early, Santa is coming!"],
  ["✨","magical","magique","full of magic","Christmas Eve is so magical."]
 ]},
 { id:"day", name:"☀️ Christmas Day (25th)", intro:"The big day: presents, family and fun.", words:[
  ["☀️","Christmas Day / morning","le jour / le matin de Noël","December 25th","We open our presents on Christmas morning."],
  ["⏰","to wake up early","se réveiller tôt","to stop sleeping very early","The kids woke up at 6 am!"],
  ["🎁","to open presents","ouvrir les cadeaux","to discover your gifts","Let's open the presents!"],
  ["🙏","to say grace","dire le bénédicité","a short prayer before eating","Grandpa says grace before dinner."],
  ["🧨","a Christmas cracker","un « cracker » (papillote surprise)","a paper tube with a joke and a paper crown inside","Let's pull the crackers!","UK"],
  ["👑","a paper crown","une couronne en papier","you find it in a cracker and wear it","Everyone wears a paper crown at lunch."],
  ["📺","the King's Speech","le discours du Roi","the King's message on TV at 3 pm","We watch the King's Speech after lunch.","UK"],
  ["🎲","a board game","un jeu de société","a game you play on a table","We played board games all afternoon."],
  ["🎬","a Christmas film / movie","un film de Noël","a film about Christmas","'Home Alone' is my favourite Christmas movie.","UK / US"],
  ["💤","to take a nap","faire une sieste","to sleep a little in the afternoon","Grandpa took a nap on the sofa."],
  ["🥂","to make a toast","porter un toast","to raise your glass and say something nice","Let's make a toast to the family!"]
 ]},
 { id:"usfood", name:"🇺🇸 American Christmas food", intro:"Typical dishes on an American Christmas table.", words:[
  ["🦃","roast turkey","la dinde rôtie","a big bird cooked in the oven","We roast the turkey for five hours."],
  ["🍖","glazed ham","le jambon glacé","ham cooked with a sweet sauce","Many Americans prefer ham at Christmas."],
  ["🥔","mashed potatoes","la purée","potatoes cooked and crushed with butter and milk","Can I have more mashed potatoes?"],
  ["🍞","stuffing / dressing","la farce","bread, herbs and vegetables cooked with the turkey","My mom's stuffing is the best."],
  ["🫘","green bean casserole","le gratin de haricots verts","green beans baked with mushroom soup and crispy onions","Green bean casserole is a classic."],
  ["🍒","cranberry sauce","la sauce aux canneberges","a sweet red sauce served with turkey","Pass the cranberry sauce, please."],
  ["🥖","dinner rolls","les petits pains","small soft breads","The dinner rolls are still warm."],
  ["🍠","sweet potato casserole","le gratin de patates douces","sweet potatoes with marshmallows on top","Kids love sweet potato casserole."],
  ["🥧","pecan pie / pumpkin pie","la tarte aux noix de pécan / au potiron","typical American pies","Would you like pecan pie or pumpkin pie?"],
  ["🥛","eggnog","le lait de poule","a creamy drink with eggs, milk, sugar and spices","Have you ever tried eggnog?"],
  ["🍬","a candy cane","un sucre d’orge","a red and white sweet in the shape of a J","There are candy canes on the tree."],
  ["🍪","Christmas cookies","les biscuits de Noël","decorated biscuits","We baked Christmas cookies with the kids."],
  ["☕","hot cocoa","le chocolat chaud","a hot chocolate drink","A cup of hot cocoa with marshmallows!"]
 ]},
 { id:"ukfood", name:"🇬🇧 British Christmas food", intro:"Typical dishes of a British Christmas lunch.", words:[
  ["🦃","roast turkey","la dinde rôtie","the star of Christmas lunch","The turkey is nearly ready."],
  ["🥔","roast potatoes","les pommes de terre rôties","potatoes cooked in the oven until crispy","The roast potatoes are perfectly crispy."],
  ["🌭","pigs in blankets","saucisses entourées de bacon","small sausages wrapped in bacon","Pigs in blankets are everyone's favourite!"],
  ["🥬","Brussels sprouts","les choux de Bruxelles","small green vegetables (people love or hate them!)","I don't like Brussels sprouts."],
  ["🥕","parsnips","les panais","a white root vegetable","Roast parsnips with honey are delicious."],
  ["🫗","gravy","la sauce (jus de viande)","a hot brown sauce made with meat juices","Could you pass the gravy?"],
  ["🍮","Christmas pudding","le Christmas pudding","a dark fruit cake, set on fire with brandy","Dad sets the Christmas pudding on fire."],
  ["🧈","brandy butter","le beurre au cognac","a sweet butter served with the pudding","Pudding with brandy butter, please!"],
  ["🥧","a mince pie","une mince pie","a small pie with dried fruit and spices","Have a mince pie with your tea."],
  ["🍰","trifle","le trifle","a dessert with cake, fruit, custard and cream","Grandma makes a huge trifle."],
  ["🍷","mulled wine","le vin chaud","hot red wine with spices","A glass of mulled wine at the market."],
  ["🍶","sherry","le xérès","a sweet wine from Spain","A glass of sherry for Father Christmas."]
 ]},
 { id:"frfood", name:"🇫🇷 The French réveillon", intro:"How to talk about French Christmas food in English.", words:[
  ["🦆","foie gras","le foie gras","a rich pâté made from duck or goose liver","We start with foie gras on toast."],
  ["🦪","oysters","les huîtres","shellfish you often eat raw","My father opens the oysters."],
  ["🐟","smoked salmon","le saumon fumé","salmon preserved with smoke","Smoked salmon with blinis."],
  ["🐚","scallops","les coquilles Saint-Jacques","shellfish with a round shell","Scallops are my favourite starter."],
  ["🐓","capon","le chapon","a big chicken for special meals","We had capon with chestnuts."],
  ["🌰","chestnuts","les marrons / les châtaignes","brown nuts often roasted in winter","Turkey stuffed with chestnuts."],
  ["🪵","a Yule log","une bûche de Noël","a cake in the shape of a log","The Yule log is chocolate and chestnut."],
  ["🍾","champagne","le champagne","sparkling wine from Champagne","Let's open the champagne!"],
  ["🧀","a cheese platter","un plateau de fromages","a selection of cheeses","Of course, there's a cheese platter!"],
  ["🍬","the thirteen desserts","les treize desserts","a Provence tradition: 13 small sweets","In Provence, they serve thirteen desserts."],
  ["🥗","a starter / an appetizer","une entrée","the first course of a meal","For the starter, we have oysters.","UK / US"],
  ["🍽️","the main course","le plat principal","the most important dish","The main course is turkey."]
 ]},
 { id:"after", name:"🎁 After Christmas & thanks", intro:"The days after Christmas and saying thank you.", words:[
  ["📦","Boxing Day","le lendemain de Noël (26 déc.)","December 26th, a holiday in the UK","We go for a walk on Boxing Day.","UK"],
  ["🥪","leftovers","les restes","food not eaten during the meal","We're eating leftovers all week!"],
  ["💌","a thank-you note / card","un mot / une carte de remerciement","a short message to say thank you","I wrote a thank-you note to my aunt."],
  ["😊","to have a wonderful time","passer un moment merveilleux","to really enjoy yourself","We had a wonderful time at your house."],
  ["🙏","grateful","reconnaissant(e)","feeling thankful","I'm so grateful for your kindness."],
  ["🎆","New Year's Eve","le réveillon du Nouvel An","December 31st","What are you doing on New Year's Eve?"],
  ["📋","a New Year's resolution","une bonne résolution","a promise to change for the new year","My resolution is to speak English every day!"],
  ["👑","Twelfth Night / Epiphany","l’Épiphanie","January 6th (in France: la galette des rois)","We eat a king cake for Epiphany."],
  ["🎄","to take down the decorations","ranger les décorations","to remove the decorations","We take down the tree in January."]
 ]},
 { id:"wishes", name:"💬 Wishes & feelings", intro:"Greetings and words to describe the Christmas atmosphere.", words:[
  ["🎄","Merry Christmas!","Joyeux Noël !","the most common greeting","Merry Christmas to you and your family!"],
  ["🇬🇧","Happy Christmas!","Joyeux Noël ! (UK)","British alternative to Merry Christmas","Happy Christmas, everyone!","UK"],
  ["🇺🇸","Happy Holidays!","Bonnes fêtes !","a neutral greeting for all the end-of-year holidays","Happy Holidays from all of us!","US"],
  ["💌","Season's Greetings","Meilleurs vœux","a formal greeting on cards","Season's Greetings from the team."],
  ["🥰","cozy / cosy","douillet, chaleureux","warm and comfortable","It's so cozy by the fire.","US / UK"],
  ["🎉","festive","festif","full of the Christmas spirit","The house looks so festive!"],
  ["😄","jolly","joyeux, jovial","happy and cheerful (like Santa)","A jolly old man with a white beard."],
  ["🤩","excited","impatient, tout excité","very happy about something that will happen","The children are so excited!"],
  ["🥺","homesick","qui a le mal du pays","sad because you are far from home","I'm a bit homesick at Christmas."],
  ["❤️","the Christmas spirit","l’esprit de Noël","feeling generous and happy at Christmas","She's really got the Christmas spirit."],
  ["🍀","All the best for the New Year!","Tous mes vœux pour la nouvelle année !","a nice wish for January","All the best for the New Year!"]
 ]},
 { id:"winter", name:"⛄ Winter fun & activities", intro:"Activities we do around Christmas.", words:[
  ["⛄","a snowman","un bonhomme de neige","a figure made of snow","Let's build a snowman!"],
  ["❄️","a snowball fight","une bataille de boules de neige","throwing snowballs at each other","The kids had a snowball fight."],
  ["🛷","sledding / sledging","faire de la luge","going down a hill on a sled","We went sledding in the park.","US / UK"],
  ["⛸️","ice skating","le patin à glace","skating on ice","Ice skating at the Christmas market!"],
  ["🧶","an ugly sweater / a Christmas jumper","un pull de Noël","a funny Christmas pullover","Wear your ugly sweater to the party!","US / UK"],
  ["🏠","a gingerbread house","une maison en pain d’épices","a little house made of cake and sweets","We decorated a gingerbread house."],
  ["📅","an advent calendar","un calendrier de l’Avent","24 little doors to open before Christmas","I open my advent calendar every morning."],
  ["🎭","a pantomime","une pantomime (spectacle)","a funny family show at the theatre","We went to see a pantomime.","UK"],
  ["💡","a Christmas lights tour","une balade pour voir les illuminations","driving or walking to see decorated houses","Let's do a Christmas lights tour tonight!","US"],
  ["🎁","a white elephant gift exchange","un échange de cadeaux rigolos","a party game: people swap and 'steal' gifts","The white elephant game was so funny!","US"]
 ]}
];

const UK_US = [
  ["Santa Claus","Father Christmas"],["ornament","bauble"],["string lights","fairy lights"],
  ["ugly sweater","Christmas jumper"],["cookies","biscuits"],["candy","sweets"],["pajamas","pyjamas"],
  ["sledding","sledging"],["stocking stuffer","stocking filler"],["movie","film"],["appetizer","starter"],
  ["dessert","pudding / dessert"],["mom","mum"],["vacation","holiday"],["Happy Holidays!","Happy Christmas!"],["cozy","cosy"]
];

/* ---------------------------------------------------------
   3. CULTURE
   --------------------------------------------------------- */
const COUNTRIES = [
  { cls:"c-us", flag:"🇺🇸", name:"The United States", sub:"Big, bright and full of lights!",
    points:["Many families put up the tree <b>right after Thanksgiving</b> (end of November).",
      "Houses are decorated <b>inside and outside</b>: lights, inflatable Santas, wreaths.",
      "On <b>Christmas Eve</b>, children leave <b>milk and cookies</b> for <b>Santa</b>.",
      "Santa comes during the night. Presents and <b>stockings</b> are opened on the <b>morning of the 25th</b>.",
      "Christmas dinner on the 25th: <b>turkey or ham</b>, side dishes and <b>pies</b>.",
      "The 26th is usually a <b>normal working day</b>."]},
  { cls:"c-uk", flag:"🇬🇧", name:"The United Kingdom", sub:"Crackers, crowns and pudding!",
    points:["Children write to <b>Father Christmas</b> and open an <b>advent calendar</b>.",
      "On Christmas Eve, they leave a <b>mince pie</b> and a glass of <b>sherry</b> (and a carrot for Rudolph).",
      "Presents are opened on the <b>morning of the 25th</b> (stockings first!).",
      "Christmas <b>lunch</b> on the 25th: roast turkey, roast potatoes, <b>pigs in blankets</b>, sprouts, <b>gravy</b>.",
      "Everyone pulls <b>crackers</b>, wears a <b>paper crown</b> and reads bad jokes. Dessert: <b>Christmas pudding</b>.",
      "At 3 pm: the <b>King's Speech</b>. The 26th is <b>Boxing Day</b>, a public holiday."]},
  { cls:"c-fr", flag:"🇫🇷", name:"France", sub:"An elegant feast on the 24th!",
    points:["Many families set up a <b>crèche</b> (nativity scene) and visit <b>Christmas markets</b>.",
      "The big moment is the <b>réveillon</b>: a long, elegant dinner on the <b>evening of the 24th</b>.",
      "Typical food: <b>foie gras</b>, <b>oysters</b>, <b>smoked salmon</b>, <b>scallops</b>, capon or turkey with chestnuts.",
      "Dessert: the <b>bûche de Noël</b> (Yule log). In Provence: the <b>thirteen desserts</b>.",
      "Depending on the family, presents are opened on the <b>night of the 24th</b> or the <b>morning of the 25th</b>.",
      "On the 25th: a family <b>lunch</b>. The 26th is a normal day (except in Alsace-Moselle)."]}
];

const COMPARE = [
  ["Name of Santa","Santa Claus (Santa)","Father Christmas (or Santa)","le Père Noël"],
  ["When are presents opened?","the morning of the 25th","the morning of the 25th","the night of the 24th or the morning of the 25th (it depends on the family)"],
  ["Where are the gifts?","under the tree + stockings on the fireplace","under the tree + stockings (fireplace or end of the bed)","under the tree (traditionally in children's shoes)"],
  ["Snack for Santa","milk and cookies (+ carrots for the reindeer)","a mince pie and a glass of sherry (+ a carrot)","not a strong tradition (some families leave a snack)"],
  ["The big meal","Christmas dinner, on the 25th","Christmas lunch, on the 25th","the réveillon (24th, evening) + lunch on the 25th"],
  ["Main dish","turkey or glazed ham","roast turkey with all the trimmings","capon or turkey with chestnuts, seafood, foie gras"],
  ["Dessert","pies: pecan, pumpkin, apple; cookies","Christmas pudding, mince pies, trifle","bûche de Noël (Yule log); 13 desserts in Provence"],
  ["Drinks","eggnog, hot cocoa, cider","mulled wine, sherry, Bucks Fizz","champagne, wine"],
  ["Special traditions","outdoor lights, ugly sweater parties, tracking Santa","crackers, paper crowns, the King's Speech, pantomimes","crèche and santons, Christmas markets, midnight Mass"],
  ["December 26th","a normal working day","Boxing Day (public holiday)","a normal day (holiday in Alsace-Moselle)"],
  ["Greeting","Merry Christmas! / Happy Holidays!","Merry Christmas! / Happy Christmas!","Joyeux Noël !"]
];

const CULTURE_QUIZ = [
  ["Children leave a mince pie and a glass of sherry for Father Christmas.","UK 🇬🇧"],
  ["The big family dinner, the réveillon, is on the evening of the 24th.","France 🇫🇷"],
  ["People eat pecan pie and drink eggnog.","USA 🇺🇸"],
  ["Everyone pulls crackers and wears a paper crown at lunch.","UK 🇬🇧"],
  ["Families often eat oysters and foie gras.","France 🇫🇷"],
  ["Children leave milk and cookies for Santa.","USA 🇺🇸"],
  ["The King gives a speech on TV at 3 pm on the 25th.","UK 🇬🇧"],
  ["Traditionally, children put their shoes by the fireplace.","France 🇫🇷"],
  ["Many people put up their tree right after Thanksgiving.","USA 🇺🇸"],
  ["December 26th is a public holiday called Boxing Day.","UK 🇬🇧"],
  ["The traditional dessert is a Yule log (bûche de Noël).","France 🇫🇷"],
  ["Houses are covered with huge outdoor lights and inflatable Santas.","USA 🇺🇸"]
];

const DAY_SPLIT = {
  eve:{ title:"🌙 December 24th – Christmas Eve",
    items:[["🇺🇸","Church or a family dinner, Christmas pajamas, milk and cookies for Santa, kids go to bed early. Some families open one present."],
           ["🇬🇧","Carols, last-minute shopping, a mince pie for Father Christmas, stockings hung. Some go to midnight Mass."],
           ["🇫🇷","THE big evening: the réveillon dinner with family. In many families, presents are opened tonight!"]],
    fr:"Le 24 : en France, c’est le grand soir. Aux États-Unis et au Royaume-Uni, c’est surtout une soirée d’attente." },
  day:{ title:"☀️ December 25th – Christmas Day",
    items:[["🇺🇸","THE big morning: stockings and presents! Then Christmas dinner in the afternoon or evening."],
           ["🇬🇧","Stockings and presents in the morning, Christmas lunch, crackers, the King's Speech at 3 pm, a walk, a film."],
           ["🇫🇷","A family lunch (often long!), leftovers from the réveillon, the bûche. A calmer day."]],
    fr:"Le 25 : aux États-Unis et au Royaume-Uni, c’est le grand jour des cadeaux. En France, c’est souvent un déjeuner en famille." }
};

/* ---------------------------------------------------------
   4. GRAMMAR UNITS
   mcq:   [question, [correct, wrong, wrong], hint]
   gap:   [sentence with ___, "answer|alternative", hint]
   order: ["chunk|chunk|chunk.", "alternative order (optional)"]
   fix:   [wrong sentence, "correct|alternative", hint]
   --------------------------------------------------------- */
const GRAMMAR = [
 { id:"g1", icon:"🔁", title:"Present simple: our traditions",
   rule:`<p>We use the <b>present simple</b> to talk about <b>traditions and habits</b> — what we do <b>every year</b>.</p>
   <table class="rule-table"><tr><th>Positive</th><th>Negative</th><th>Question</th></tr>
   <tr><td>I / you / we / they <b>open</b></td><td>I <b>don't</b> open</td><td><b>Do</b> you open…?</td></tr>
   <tr><td>he / she / it <b>opens</b> ⚠️ -s</td><td>she <b>doesn't</b> open</td><td><b>Does</b> she open…?</td></tr></table>
   <p><b>Frequency adverbs</b>: always · usually · often · sometimes · rarely · never → <b>before the verb</b> (<i>We <b>always</b> eat turkey</i>) but <b>after be</b> (<i>It's <b>always</b> cold</i>).</p>`,
   fr:"Le présent simple sert à parler des traditions et des habitudes. Attention au -s à la 3e personne (he/she/it). Les adverbes de fréquence se placent avant le verbe, mais après « be ».",
   examples:["We always decorate the tree in December.","My mother cooks the turkey every year.","Do you open your presents on the 24th?","My husband doesn't like Brussels sprouts."],
   mcq:[
    ["In the USA, children ___ their presents on the morning of the 25th.",["open","opens","opening"],"Children = they → no -s."],
    ["My grandmother always ___ a Yule log.",["makes","make","making"],"Grandmother = she → add -s."],
    ["___ you decorate your tree in early December?",["Do","Does","Are"],"you → Do."],
    ["According to the story, Santa ___ down the chimney.",["comes","come","is come"],"Santa = he → -s."],
    ["We ___ eat turkey at Christmas. We prefer fish.",["don't","doesn't","aren't"],"we → don't."],
    ["Where ___ your family celebrate Christmas?",["does","do","is"],"your family = it → does."]],
   gap:[
    ["Every year, my sister ___ (send) Christmas cards to all her friends.","sends","she → verb + s."],
    ["British families usually ___ (eat) Christmas dinner at lunchtime.","eat","families = they."],
    ["My son ___ (not / believe) in Santa any more.","doesn't believe|does not believe","he → doesn't + base verb."],
    ["___ your children hang stockings on Christmas Eve?","Do","children = they → Do."],
    ["In France, many people ___ (have) a big dinner on the 24th.","have","people = they."],
    ["My husband ___ (watch) Christmas films every evening in December.","watches","watch → watches (+es after ch)."]],
   order:[["We|always|decorate|our tree|in December."],["My mother|usually|cooks|the turkey."],["When|do|you|open|your presents?"],["I|never|spend|Christmas|alone."]],
   fix:[
    ["She cook the dinner every year.","She cooks the dinner every year.","she → -s."],
    ["Do your brother like Christmas?","Does your brother like Christmas?","your brother = he."],
    ["We go always to my parents' house.","We always go to my parents' house.","The adverb goes before the verb."],
    ["He don't like Brussels sprouts.","He doesn't like Brussels sprouts.|He does not like Brussels sprouts.","he → doesn't."]]
 },
 { id:"g2", icon:"🕰️", title:"At / On / In: talking about time",
   rule:`<p>Three little words to say <b>when</b>:</p>
   <table class="rule-table"><tr><th>AT 📍 precise</th><th>ON 📅 a day / a date</th><th>IN 🗓️ longer periods</th></tr>
   <tr><td>at <b>Christmas</b> (the period)<br>at <b>midnight</b><br>at <b>8 pm</b><br>at the <b>weekend</b> 🇬🇧</td><td>on <b>Christmas Eve</b><br>on <b>Christmas Day</b><br>on <b>December 25th</b><br>on <b>Christmas morning</b> ⚠️</td><td>in <b>December</b><br>in <b>winter</b><br>in <b>the morning / the evening</b><br>in <b>2026</b></td></tr></table>
   <p>⚠️ <i>in the morning</i>, BUT <i><b>on</b> Christmas morning</i> (a specific day). 🇺🇸 Americans say <i>on the weekend</i>.</p>`,
   fr:"AT pour un moment précis ou la période de Noël, ON pour un jour ou une date, IN pour un mois, une saison, une année ou une partie de la journée.",
   examples:["What do you do at Christmas?","We open our presents on Christmas morning.","The markets open in November.","Santa arrives at midnight."],
   mcq:[
    ["We open our presents ___ Christmas morning.",["on","in","at"],"A specific day → on."],
    ["Santa arrives ___ midnight.",["at","on","in"],"A precise time → at."],
    ["The shops are very busy ___ December.",["in","on","at"],"A month → in."],
    ["What do you usually do ___ Christmas?",["at","in","on"],"The Christmas period → at."],
    ["Boxing Day is ___ December 26th.",["on","in","at"],"A date → on."],
    ["We usually go for a walk ___ the afternoon.",["in","on","at"],"Part of the day → in."]],
   gap:[
    ["The French réveillon is ___ the evening of the 24th.","on","⚠️ the evening of a specific day → on."],
    ["My birthday is ___ Christmas Eve!","on","A day → on."],
    ["Dinner starts ___ 7 o'clock.","at","A time → at."],
    ["It often snows ___ winter in New England.","in","A season → in."],
    ["I'll call you ___ Christmas Day.","on","A day → on."],
    ["Children are on holiday ___ the end of December.","at","at the end of…"]],
   order:[["We|sing carols|on|Christmas Eve."],["The King's Speech|starts|at|3 pm."],["We|put up|the tree|in|early December."],["What|do|you|do|on|Boxing Day?"]],
   fix:[
    ["We eat the Yule log in Christmas Day.","We eat the Yule log on Christmas Day.","A day → on."],
    ["Santa comes in midnight.","Santa comes at midnight.","A precise time → at."],
    ["The markets open on November.","The markets open in November.","A month → in."],
    ["We visit my aunt on Christmas.","We visit my aunt at Christmas.","The Christmas period → at."]]
 },
 { id:"g3", icon:"⏪", title:"Past simple: last Christmas",
   rule:`<p>We use the <b>past simple</b> to tell the story of <b>last Christmas</b> (a finished time: <i>last year, yesterday, in 2025, two years ago</i>).</p>
   <table class="rule-table"><tr><th>Regular: + ed</th><th>Irregular (learn them!)</th></tr>
   <tr><td>open → open<b>ed</b><br>decorate → decorat<b>ed</b><br>wrap → wra<b>pped</b> ⚠️<br>try → tr<b>ied</b></td><td>go → <b>went</b> · eat → <b>ate</b> · give → <b>gave</b> · get → <b>got</b><br>buy → <b>bought</b> · make → <b>made</b> · have → <b>had</b> · come → <b>came</b><br>sing → <b>sang</b> · wake → <b>woke</b> · send → <b>sent</b> · see → <b>saw</b></td></tr></table>
   <p>Negative: <b>didn't + base verb</b> (<i>I didn't <b>eat</b></i>). Question: <b>Did + subject + base verb</b> (<i>Did you <b>like</b> it?</i>)</p>`,
   fr:"Le prétérit raconte un Noël passé. Verbes réguliers en -ed, verbes irréguliers à apprendre. À la forme négative et interrogative, on utilise did + base verbale.",
   examples:["Last Christmas, we went to my parents' house.","The children woke up at 6 am!","I didn't get a new phone.","What did you get for Christmas?"],
   mcq:[
    ["Last Christmas, we ___ to my parents' house.",["went","go","goed"],"go is irregular."],
    ["The children ___ up at 6 am!",["woke","waked","wake"],"wake → woke."],
    ["What ___ you get for Christmas?",["did","do","was"],"Question in the past → did."],
    ["I ___ a lovely scarf from my sister.",["got","getted","get"],"get → got."],
    ["We didn't ___ turkey last year.",["eat","ate","eaten"],"didn't + base verb."],
    ["My dad ___ all the presents on Christmas Eve.",["wrapped","wraped","wrap"],"wrap → wrapped (double p)."]],
   gap:[
    ["Yesterday I ___ (buy) the last presents.","bought","buy → bought."],
    ["We ___ (sing) carols in front of the fire.","sang","sing → sang."],
    ["Grandma ___ (make) three kinds of cookies.","made","make → made."],
    ["They ___ (not / come) because of the snow.","didn't come|did not come","didn't + base verb."],
    ["My son ___ (give) me a beautiful card.","gave","give → gave."],
    ["We ___ (have) a wonderful time.","had","have → had."]],
   order:[["We|bought|a real tree|last year.","Last year|we|bought|a real tree."],["Where|did|you|spend|Christmas?"],["We|ate|too much|chocolate."],["It|didn't|snow|last Christmas.","Last Christmas|it|didn't|snow."]],
   fix:[
    ["We goed to midnight Mass.","We went to midnight Mass.","go is irregular."],
    ["Did you liked your present?","Did you like your present?","Did + base verb."],
    ["I didn't saw Santa!","I didn't see Santa!|I did not see Santa!","didn't + base verb."],
    ["She buyed a new dress for the party.","She bought a new dress for the party.","buy is irregular."]]
 },
 { id:"g4", icon:"⏩", title:"The future: going to / will",
   rule:`<table class="rule-table"><tr><th>be going to + verb</th><th>will ('ll) + verb</th><th>present continuous</th></tr>
   <tr><td>📝 a plan, already decided<br><i>We're going to host Christmas this year.</i><br>👀 a prediction with evidence<br><i>Look at the clouds! It's going to snow.</i></td>
   <td>💡 a quick decision / an offer<br><i>I'll bring the dessert!</i><br>🤝 a promise<br><i>I'll call you on Christmas Day.</i><br>🔮 an opinion: <i>I think they'll love it.</i></td>
   <td>📆 an arrangement (date, time)<br><i>My parents are arriving on the 23rd.</i></td></tr></table>
   <p>Negative: <b>isn't / aren't going to</b> · <b>won't</b> (= will not). ⚠️ Never <i>will <s>to</s></i>!</p>`,
   fr:"Going to pour un projet déjà décidé ; will pour une décision spontanée, une offre ou une promesse ; le présent continu pour un rendez-vous fixé.",
   examples:["We're going to spend Christmas in London.","Don't worry, I'll bring a pie!","I promise I'll call you.","My parents are arriving on the 23rd."],
   mcq:[
    ["We've already decided: we ___ host Christmas this year.",["are going to","will to","going to"],"A plan already decided."],
    ["Oh, you have no dessert? Don't worry, I ___ bring a pie!",["'ll","am going","going to"],"A quick decision / an offer."],
    ["Look at those clouds! It ___ snow.",["is going to","will to","goes"],"A prediction with evidence."],
    ["I promise I ___ call you on Christmas Day.",["will","am going","going to"],"A promise → will."],
    ["My parents ___ arriving on the 23rd.",["are","will","going"],"An arrangement → present continuous."],
    ["What ___ you going to cook?",["are","will","do"],"be going to → are you going to…?"]],
   gap:[
    ["We ___ going to decorate the tree on Saturday.","are|'re","we → are."],
    ["A: It's cold in here! B: Oh, I ___ close the window.","'ll|will","A quick decision."],
    ["My sister ___ going to come this year. She's working.","isn't|is not|'s not","Negative of is."],
    ["Don't worry, Santa ___ find you!","will|'ll","A promise / prediction."],
    ["What ___ you going to wear for the party?","are","you → are."],
    ["I think the children ___ love this game.","will|'ll","I think + will."]],
   order:[["We|are going to|have|a party."],["I'll|bring|the wine."],["What|are|you|going to|cook?"],["It|probably|won't|snow|this year."]],
   fix:[
    ["I will to bring a cake.","I will bring a cake.|I'll bring a cake.","No 'to' after will."],
    ["We going to visit my aunt.","We are going to visit my aunt.|We're going to visit my aunt.","Don't forget be!"],
    ["She's going to calls you.","She's going to call you.|She is going to call you.","going to + base verb."],
    ["Will you to come to our party?","Will you come to our party?","No 'to' after will."]]
 },
 { id:"g5", icon:"💌", title:"Inviting, offering & replying",
   rule:`<table class="rule-table"><tr><th>To invite</th><th>To accept 😀</th><th>To decline politely 😔</th></tr>
   <tr><td><b>Would you like to</b> come…?<br><b>Do you want to</b> come…? (informal)<br>We'd love you to join us.</td>
   <td><b>I'd love to!</b><br>That sounds <b>lovely / great</b>!<br>Thank you <b>for inviting</b> me!</td>
   <td><b>I'm afraid</b> I can't…<br>I'd love to, <b>but</b>…<br><b>Unfortunately</b>, …</td></tr>
   <tr><th>To offer</th><th>To ask politely</th><th>⚠️ Watch out</th></tr>
   <tr><td><b>Shall I</b> bring…?<br><b>Can I bring</b> anything?<br><b>Let me</b> help!</td><td><b>Could you</b> pass the salt, please?<br><b>Would you mind</b> + <b>-ing</b>?</td><td>Would you like <b>to</b> + verb<br>Thank you for + <b>-ing</b><br>mind + <b>-ing</b></td></tr></table>`,
   fr:"Would you like to… pour inviter ; I'd love to pour accepter ; I'm afraid I can't pour refuser poliment. Après « thank you for » et « would you mind », le verbe prend -ing.",
   examples:["Would you like to come for Christmas dinner?","I'd love to! Can I bring anything?","I'm afraid I can't come. We're going to my in-laws'.","Would you mind helping me in the kitchen?"],
   mcq:[
    ["___ you like to come for Christmas dinner?",["Would","Do","Will"],"Would you like to…?"],
    ["Thank you! I'd love ___!",["to","too","for"],"I'd love to."],
    ["___ I bring some wine?",["Shall","Would","Do"],"An offer → Shall I…?"],
    ["I'm ___ I can't come. We're going to my in-laws'.",["afraid","sorry for","scared"],"A polite refusal."],
    ["Could you ___ the gravy, please?",["pass","passing","to pass"],"Could you + base verb."],
    ["Would you mind ___ the door?",["opening","open","to open"],"mind + -ing."]],
   gap:[
    ["Would you like ___ join us on Christmas Eve?","to","would like + to."],
    ["That sounds ___! What time?","lovely|great|wonderful|perfect|fantastic|good|nice|amazing","A positive adjective."],
    ["Can I bring ___? Some wine, a dessert?","anything|something","A question → anything."],
    ["I'd love to, ___ I'm working that day.","but","Contrast → but."],
    ["___ you mind helping me in the kitchen?","Would|Do","___ you mind…?"],
    ["Thank you so much ___ inviting us!","for","Thank you for + -ing."]],
   order:[["Would|you|like|to|come?"],["Shall|I|bring|the dessert?"],["I'm afraid|I|can't|come."],["Could|you|pass|the salt,|please?"]],
   fix:[
    ["Would you like come to our party?","Would you like to come to our party?","would like + to."],
    ["Thank you for invite me.","Thank you for inviting me.","for + -ing."],
    ["I'd love to come, and I can't.","I'd love to come, but I can't.","Contrast → but."],
    ["Do you mind to help me?","Do you mind helping me?|Would you mind helping me?","mind + -ing."]]
 },
 { id:"g6", icon:"🛒", title:"Some, any, much, many, a lot of",
   rule:`<table class="rule-table"><tr><th></th><th>Countable 🎁 (presents, cookies, guests)</th><th>Uncountable 🍷 (wine, food, snow, time, money)</th></tr>
   <tr><td><b>How…?</b></td><td>How <b>many</b> presents?</td><td>How <b>much</b> time?</td></tr>
   <tr><td><b>a small quantity</b></td><td><b>a few</b> cookies</td><td><b>a little</b> gravy</td></tr>
   <tr><td><b>a big quantity</b></td><td colspan="2"><b>a lot of / lots of</b> presents, <b>a lot of</b> snow ✅ (both!)</td></tr></table>
   <p><b>some</b> → positive sentences and offers (<i>Would you like <b>some</b> tea?</i>) · <b>any</b> → negatives and questions (<i>Is there <b>any</b> wine left?</i>)</p>`,
   fr:"Many et a few pour ce qui se compte ; much et a little pour ce qui ne se compte pas ; a lot of pour les deux. Some dans les phrases affirmatives et les offres, any dans les négations et les questions.",
   examples:["How many guests are coming?","We don't have much time!","Would you like some more turkey?","There isn't any snow this year."],
   mcq:[
    ["How ___ presents did you buy?",["many","much","a lot"],"presents = countable."],
    ["We don't have ___ time before dinner!",["much","many","a few"],"time = uncountable."],
    ["Would you like ___ more turkey?",["some","any","many"],"An offer → some."],
    ["There isn't ___ snow this year.",["any","some","many"],"Negative → any."],
    ["I ate ___ of chocolate!",["a lot","much","many"],"a lot of."],
    ["Can I have ___ cranberry sauce, please?",["a little","a few","many"],"sauce = uncountable, small quantity."]],
   gap:[
    ["How ___ money did you spend on gifts?","much","money = uncountable."],
    ["We need ___ eggs for the cake. Six, maybe.","a few|some","A small number (countable)."],
    ["Is there ___ wine left?","any","A question → any."],
    ["I'd like ___ cookies, please.","some","A request → some."],
    ["There are ___ of people at the Christmas market.","lots|a lot","A big quantity."],
    ["There's only ___ gravy left: just one spoon!","a little","Uncountable, small quantity."]],
   order:[["How much|turkey|do|we|need?"],["There|aren't|any|candles."],["We|bought|a lot of|decorations."],["Would|you|like|some|mulled wine?"]],
   fix:[
    ["How much presents did you get?","How many presents did you get?","presents = countable."],
    ["There aren't some cookies left.","There aren't any cookies left.","Negative → any."],
    ["We have many snow this winter.","We have a lot of snow this winter.|We have lots of snow this winter.","snow = uncountable."],
    ["I'd like a few milk in my tea.","I'd like a little milk in my tea.","milk = uncountable."]]
 },
 { id:"g7", icon:"⚖️", title:"Comparing Christmases",
   rule:`<table class="rule-table"><tr><th>Adjective</th><th>Comparative (+ than)</th><th>Superlative (the…)</th></tr>
   <tr><td>short: big, cold</td><td>big<b>ger</b>, cold<b>er</b> than</td><td><b>the</b> big<b>gest</b>, <b>the</b> cold<b>est</b></td></tr>
   <tr><td>-y: happy, busy</td><td>happ<b>ier</b>, bus<b>ier</b> than</td><td><b>the</b> happ<b>iest</b>, <b>the</b> bus<b>iest</b></td></tr>
   <tr><td>long: traditional</td><td><b>more</b> traditional than</td><td><b>the most</b> traditional</td></tr>
   <tr><td>⚠️ good / bad</td><td><b>better</b> / <b>worse</b> than</td><td><b>the best</b> / <b>the worst</b></td></tr></table>
   <p>Equality: <b>as</b> + adjective + <b>as</b> → <i>It's not <b>as</b> cold <b>as</b> last year.</i></p>`,
   fr:"Adjectifs courts : -er / the -est. Adjectifs longs : more / the most. Irréguliers : good-better-the best, bad-worse-the worst. Comparatif + than ; égalité : as… as.",
   examples:["An American house is brighter than a French house at Christmas.","For me, Christmas morning is the best moment of the year.","A French dinner is more formal than an American dinner.","It's not as cold as last year."],
   mcq:[
    ["Their tree is ___ than our tree.",["bigger","more big","biggest"],"Short adjective → -er."],
    ["For me, Christmas morning is ___ moment of the year.",["the best","the better","best"],"Superlative of good."],
    ["In my opinion, French Christmas food is ___ than British food!",["more elegant","eleganter","most elegant"],"Long adjective → more."],
    ["December 24th is the ___ day of the year for Santa.",["busiest","busier","most busy"],"busy → the busiest."],
    ["This year's dinner was ___ than last year's: the turkey was dry!",["worse","worst","more bad"],"bad → worse."],
    ["A British Christmas lunch is not as long ___ a French réveillon.",["as","than","that"],"as… as."]],
   gap:[
    ["Christmas pudding is ___ (heavy) than a Yule log.","heavier","-y → -ier."],
    ["Christmas Eve is ___ (exciting) day for French children.","the most exciting","Long adjective, superlative."],
    ["It's the ___ (big) Christmas tree I've ever seen!","biggest","big → biggest (double g)."],
    ["My Christmas this year was ___ (good) than last year.","better","good → better."],
    ["American houses are often ___ (colourful) than French houses at Christmas.","more colourful|more colorful","Long adjective."],
    ["It's ___ (cold) in Strasbourg than in Nice.","colder","Short adjective."]],
   order:[["Their tree|is|bigger|than|ours."],["This|is|the best|present|ever!"],["A French dinner|is|more formal|than|an American dinner."],["It's|not|as cold|as|last year."]],
   fix:[
    ["This cake is more good than the pudding.","This cake is better than the pudding.","good → better."],
    ["It was the most happy day of my life.","It was the happiest day of my life.","happy → the happiest."],
    ["Our tree is bigger that yours.","Our tree is bigger than yours.","comparative + than."],
    ["She is the more generous person in my family.","She is the most generous person in my family.","Superlative → the most."]]
 },
 { id:"g8", icon:"🌟", title:"Present perfect: experiences",
   rule:`<p><b>have / has + past participle</b> → for <b>experiences in your life</b> (no precise time) and <b>recent news</b>.</p>
   <table class="rule-table"><tr><th>Experience</th><th>Recent news</th><th>⚠️ Precise time = past simple</th></tr>
   <tr><td>Have you <b>ever</b> eaten Christmas pudding?<br>I've <b>never</b> seen snow at Christmas.</td>
   <td>I've <b>just</b> finished the cake!<br>We've <b>already</b> decorated the tree.<br>Have you sent your cards <b>yet</b>?</td>
   <td><i>I <b>saw</b> Santa <b>yesterday</b>.</i><br><i>We <b>went</b> to London <b>last year</b>.</i></td></tr></table>
   <p>Useful participles: been · eaten · seen · tried · had · made · sent · bought · done · opened</p>`,
   fr:"Le present perfect (have/has + participe passé) sert à parler d’expériences (ever, never) ou de nouvelles récentes (just, already, yet). Avec un moment précis du passé, on utilise le prétérit.",
   examples:["Have you ever tried eggnog?","I've never spent Christmas abroad.","We've just opened our presents!","I haven't sent my cards yet."],
   mcq:[
    ["___ you ever eaten Christmas pudding?",["Have","Did","Do"],"Experience → Have you ever…?"],
    ["I've never ___ a real Christmas tree.",["had","have","having"],"have + past participle."],
    ["She ___ just finished wrapping the presents.",["has","have","is"],"she → has."],
    ["Have you sent your Christmas cards ___?",["yet","already","ever"],"Question, end of sentence → yet."],
    ["I've ___ bought the turkey. It's in the fridge!",["already","yet","ever"],"Done earlier than expected → already."],
    ["Last year we ___ to New York for Christmas.",["went","have gone","have been gone"],"last year = precise time → past simple."]],
   gap:[
    ["Have you ever ___ (be) to a Christmas market?","been","be → been."],
    ["I've never ___ (see) snow at Christmas.","seen","see → seen."],
    ["We've just ___ (open) our presents!","opened","regular → -ed."],
    ["My son ___ (not / call) yet.","hasn't called|has not called","he → hasn't + participle."],
    ["Have you ever ___ (try) eggnog?","tried","try → tried."],
    ["She ___ (make) the Yule log already.","has made|'s made","she → has + participle."]],
   order:[["Have|you|ever|tried|mulled wine?"],["I've|never|spent|Christmas|abroad."],["We've|already|decorated|the tree."],["I|haven't|sent|my cards|yet."]],
   fix:[
    ["Have you ever ate a mince pie?","Have you ever eaten a mince pie?","Past participle of eat."],
    ["I have seen Santa yesterday!","I saw Santa yesterday!","yesterday → past simple."],
    ["She has never went to London.","She has never been to London.|She has never gone to London.","Past participle!"],
    ["He haven't finished yet.","He hasn't finished yet.|He has not finished yet.","he → hasn't."]]
 }
];

/* ---------------------------------------------------------
   5. SPEAK & WRITE
   --------------------------------------------------------- */
const DIALOGUES = [
 { title:"1. 📞 The invitation (on the phone)", setting:"Emma (American) calls her French friend Julien in early December.",
   fr:"Emma (américaine) appelle son ami français Julien début décembre.",
   lines:[
    ["Emma","Hi Julien! It's Emma. How are you?","Salut Julien ! C’est Emma. Comment vas-tu ?"],
    ["Julien","Emma! I'm great, thanks. What's up?","Emma ! Très bien, merci. Quoi de neuf ?"],
    ["Emma","Listen, we're hosting Christmas this year. Would you and Claire like to join us on the 25th?","Écoute, on reçoit pour Noël cette année. Claire et toi, voulez-vous vous joindre à nous le 25 ?"],
    ["Julien","Oh, we'd love to! That's so kind of you. What time?","Oh, avec plaisir ! C’est très gentil. À quelle heure ?"],
    ["Emma","Around two o'clock. We usually eat at three.","Vers 14 h. On mange généralement à 15 h."],
    ["Julien","Perfect. Can we bring anything?","Parfait. On peut apporter quelque chose ?"],
    ["Emma","Maybe a dessert? Something French would be amazing!","Peut-être un dessert ? Quelque chose de français, ce serait génial !"],
    ["Julien","Then I'll bring a Yule log. A real bûche de Noël!","Alors j’apporterai une bûche de Noël. Une vraie !"],
    ["Emma","Fantastic! The kids are going to love it.","Génial ! Les enfants vont adorer."]]},
 { title:"2. 🎄 Choosing the tree", setting:"Mark and his daughter Lily are at a Christmas tree farm.",
   fr:"Mark et sa fille Lily sont dans une ferme de sapins de Noël.",
   lines:[
    ["Lily","Dad, look at this one! It's huge!","Papa, regarde celui-là ! Il est énorme !"],
    ["Mark","It's too big, sweetheart. It won't fit in the living room.","Il est trop grand, ma chérie. Il ne rentrera pas dans le salon."],
    ["Lily","What about this one? It's smaller but really bushy.","Et celui-là ? Il est plus petit mais bien touffu."],
    ["Mark","Perfect! Excuse me, how much is this tree?","Parfait ! Excusez-moi, combien coûte ce sapin ?"],
    ["Seller","That one's sixty dollars. We can tie it to your car roof.","Celui-ci est à 60 dollars. On peut l’attacher sur le toit de votre voiture."],
    ["Mark","Great, we'll take it. Do you sell wreaths too?","Super, on le prend. Vous vendez aussi des couronnes ?"],
    ["Seller","Yes, they're over there, next to the hot cocoa stand.","Oui, elles sont là-bas, à côté du stand de chocolat chaud."],
    ["Lily","Hot cocoa! Can we have some, please?","Du chocolat chaud ! On peut en prendre, s’il te plaît ?"]]},
 { title:"3. ✨ Decorating together", setting:"The family is decorating the tree in the living room.",
   fr:"La famille décore le sapin dans le salon.",
   lines:[
    ["Mum","Right, lights first, then the baubles.","Bon, d’abord les guirlandes, ensuite les boules."],
    ["Tom","Mum, the fairy lights are all tangled again!","Maman, les guirlandes lumineuses sont encore toutes emmêlées !"],
    ["Mum","Every year! Pass them to me, I'll do it.","Chaque année ! Passe-les-moi, je m’en occupe."],
    ["Tom","Can I hang the glass baubles?","Je peux accrocher les boules en verre ?"],
    ["Mum","Yes, but be careful, they're very fragile.","Oui, mais fais attention, elles sont très fragiles."],
    ["Tom","Who's going to put the star on top this year?","Qui va mettre l’étoile au sommet cette année ?"],
    ["Mum","It's your turn. Climb on the chair, I'll hold it.","C’est ton tour. Monte sur la chaise, je la tiens."],
    ["Tom","Done! Wow, it looks so festive!","Voilà ! Waouh, ça fait vraiment fête !"]]},
 { title:"4. 🌙 Christmas Eve: waiting for Santa", setting:"It's December 24th. Dad and his two children before bedtime.",
   fr:"C’est le 24 décembre. Papa et ses deux enfants avant le coucher.",
   lines:[
    ["Dad","OK, kids, it's nearly bedtime. Have you hung your stockings?","Bon, les enfants, c’est bientôt l’heure du coucher. Vous avez accroché vos chaussettes ?"],
    ["Sophie","Yes! And we've put the cookies and milk by the fireplace.","Oui ! Et on a mis les biscuits et le lait près de la cheminée."],
    ["Max","And a carrot for Rudolph!","Et une carotte pour Rudolph !"],
    ["Dad","Perfect. Now, straight to bed. Santa only comes when children are asleep.","Parfait. Maintenant, au lit. Le Père Noël ne passe que quand les enfants dorment."],
    ["Sophie","How does he get into houses with no chimney?","Comment il entre dans les maisons sans cheminée ?"],
    ["Dad","Ah, that's Santa's magic! Nobody knows.","Ah, c’est la magie du Père Noël ! Personne ne sait."],
    ["Max","Can we track him on the computer first?","On peut le suivre sur l’ordinateur d’abord ?"],
    ["Dad","Five minutes, then lights out. Goodnight, and Merry Christmas!","Cinq minutes, puis on éteint. Bonne nuit, et joyeux Noël !"]]},
 { title:"5. 🎁 Christmas morning: opening presents", setting:"December 25th, 7 am, around the tree.",
   fr:"Le 25 décembre, 7 h du matin, autour du sapin.",
   lines:[
    ["Anna","Merry Christmas, Grandma! This one's for you.","Joyeux Noël, Mamie ! Celui-ci est pour toi."],
    ["Grandma","Oh, thank you, darling! You shouldn't have!","Oh, merci, ma chérie ! Il ne fallait pas !"],
    ["Anna","Open it! I chose it myself.","Ouvre-le ! Je l’ai choisi moi-même."],
    ["Grandma","A cookbook! How thoughtful! It's exactly what I needed.","Un livre de cuisine ! Quelle délicate attention ! C’est exactement ce qu’il me fallait."],
    ["Anna","And look what Santa brought me: a new bike!","Et regarde ce que le Père Noël m’a apporté : un nouveau vélo !"],
    ["Grandma","Wow! You must have been very good this year.","Waouh ! Tu as dû être très sage cette année."],
    ["Anna","Can I try it outside after breakfast?","Je peux l’essayer dehors après le petit-déjeuner ?"],
    ["Grandma","Of course. But put your coat on, it's freezing!","Bien sûr. Mais mets ton manteau, il gèle !"]]},
 { title:"6. 🍽️ At the Christmas table (UK)", setting:"Christmas lunch at the Wilsons' house in Manchester. Julien is a guest.",
   fr:"Déjeuner de Noël chez les Wilson à Manchester. Julien est invité.",
   lines:[
    ["Mrs Wilson","Lunch is ready! Everybody, come and sit down.","Le déjeuner est prêt ! Tout le monde à table."],
    ["Julien","Wow, what a feast! Everything looks delicious.","Waouh, quel festin ! Tout a l’air délicieux."],
    ["Mr Wilson","First, the crackers! Julien, pull this one with me.","D’abord, les crackers ! Julien, tire celui-ci avec moi."],
    ["Julien","Bang! Oh, a paper crown and a joke!","Bang ! Oh, une couronne en papier et une blague !"],
    ["Mrs Wilson","Could you pass the roast potatoes, please?","Tu peux me passer les pommes de terre rôties, s’il te plaît ?"],
    ["Julien","Here you are. What are these little sausages?","Voilà. C’est quoi ces petites saucisses ?"],
    ["Mr Wilson","Pigs in blankets! Sausages wrapped in bacon. Try one!","Des « pigs in blankets » ! Des saucisses enroulées dans du bacon. Goûte !"],
    ["Julien","Mmm, they're amazing! Would you like some gravy?","Mmm, c’est délicieux ! Vous voulez de la sauce ?"],
    ["Mrs Wilson","Yes, please. And leave some room for the pudding!","Oui, merci. Et garde de la place pour le pudding !"]]},
 { title:"7. 🥂 Small talk: comparing Christmases", setting:"At a Christmas party, Sarah (British) talks with Claire (French).",
   fr:"À une fête de Noël, Sarah (britannique) discute avec Claire (française).",
   lines:[
    ["Sarah","So, Claire, what do you usually do for Christmas in France?","Alors, Claire, que faites-vous d’habitude pour Noël en France ?"],
    ["Claire","The big moment is Christmas Eve. We have a huge dinner called the réveillon.","Le grand moment, c’est le 24. On fait un énorme dîner qu’on appelle le réveillon."],
    ["Sarah","Really? What do you eat?","Vraiment ? Qu’est-ce que vous mangez ?"],
    ["Claire","Oysters, foie gras, smoked salmon… and a Yule log for dessert.","Des huîtres, du foie gras, du saumon fumé… et une bûche en dessert."],
    ["Sarah","That sounds very elegant! Ours is on the 25th, at lunchtime.","Ça a l’air très élégant ! Le nôtre, c’est le 25, au déjeuner."],
    ["Claire","And when do your children open their presents?","Et quand vos enfants ouvrent-ils leurs cadeaux ?"],
    ["Sarah","On Christmas morning, very early! And in your family?","Le matin de Noël, très tôt ! Et dans votre famille ?"],
    ["Claire","After the dinner, around midnight. The kids try to stay awake!","Après le dîner, vers minuit. Les enfants essaient de rester éveillés !"],
    ["Sarah","I love that. I think I'll try a French Christmas one day!","J’adore. Je crois que j’essaierai un Noël à la française un jour !"]]},
 { title:"8. 👋 Leaving and saying thank you", setting:"The evening of the 25th. Julien and Claire are leaving Emma's house.",
   fr:"Le soir du 25. Julien et Claire quittent la maison d’Emma.",
   lines:[
    ["Julien","Emma, we have to go. Thank you so much for having us.","Emma, nous devons y aller. Merci beaucoup de nous avoir reçus."],
    ["Claire","We had a wonderful time. The dinner was absolutely delicious!","Nous avons passé un moment merveilleux. Le dîner était absolument délicieux !"],
    ["Emma","Thank you for coming! And for that amazing Yule log.","Merci d’être venus ! Et pour cette bûche incroyable."],
    ["Julien","My pleasure. You must give me your recipe for pecan pie.","Avec plaisir. Tu dois me donner ta recette de tarte aux noix de pécan."],
    ["Emma","I'll send it to you tomorrow. Drive safely, it's icy!","Je te l’envoie demain. Soyez prudents, ça glisse !"],
    ["Claire","We will. Merry Christmas, and see you in the New Year!","Promis. Joyeux Noël, et à l’année prochaine !"],
    ["Emma","Merry Christmas! Take care!","Joyeux Noël ! Prenez soin de vous !"]]}
];

const PHRASES = [
 { icon:"🎄", title:"Greetings & wishes", items:[
  ["Merry Christmas!","Joyeux Noël !"],["Happy Christmas! (UK)","Joyeux Noël ! (UK)"],["Happy Holidays! (US)","Bonnes fêtes ! (US)"],
  ["Merry Christmas and a Happy New Year!","Joyeux Noël et bonne année !"],["Wishing you a wonderful holiday season.","Je vous souhaite de très belles fêtes."],
  ["Have a lovely Christmas with your family!","Passe un très bon Noël en famille !"],["Same to you!","Toi aussi ! / À vous aussi !"]]},
 { icon:"🚪", title:"Arriving at the door", items:[
  ["Come in, come in! Let me take your coat.","Entrez ! Je prends votre manteau."],["We brought you a little something.","Nous vous avons apporté un petit quelque chose."],
  ["Oh, you didn't have to!","Oh, il ne fallait pas !"],["Make yourselves at home.","Faites comme chez vous."],
  ["Can I get you something to drink?","Je vous sers quelque chose à boire ?"],["What a beautiful tree!","Quel beau sapin !"]]},
 { icon:"🍽️", title:"At the table", items:[
  ["Could you pass the potatoes, please?","Pourriez-vous me passer les pommes de terre ?"],["This is delicious! Did you make it yourself?","C’est délicieux ! C’est fait maison ?"],
  ["Would you like some more?","En voulez-vous encore ?"],["Just a little, thank you.","Juste un peu, merci."],
  ["I'm full, I couldn't eat another thing!","Je n’en peux plus, je ne pourrais plus rien avaler !"],["Cheers! To the cook!","Santé ! Au cuisinier !"],["Can I help you clear the table?","Je peux t’aider à débarrasser ?"]]},
 { icon:"🎁", title:"Giving & receiving presents", items:[
  ["This is for you. I hope you like it!","C’est pour toi. J’espère que ça te plaira !"],["You shouldn't have!","Il ne fallait pas !"],
  ["It's exactly what I wanted!","C’est exactement ce que je voulais !"],["How thoughtful of you!","Quelle délicate attention !"],
  ["I love it! Thank you so much.","J’adore ! Merci beaucoup."],["It's just a little something.","C’est juste un petit quelque chose."]]},
 { icon:"💬", title:"Small talk at Christmas", items:[
  ["Are you doing anything special for Christmas?","Tu fais quelque chose de spécial pour Noël ?"],["Where are you spending Christmas this year?","Où passes-tu Noël cette année ?"],
  ["Are you ready for Christmas?","Tu es prêt(e) pour Noël ?"],["Did you have a good Christmas?","Tu as passé un bon Noël ?"],
  ["What did Santa bring you?","Qu’est-ce que le Père Noël t’a apporté ?"],["Are you going away for New Year?","Tu pars pour le Nouvel An ?"]]},
 { icon:"👋", title:"Leaving & thanking", items:[
  ["Thank you so much for having us.","Merci beaucoup de nous avoir reçus."],["We had a wonderful time.","Nous avons passé un moment merveilleux."],
  ["Thanks for a lovely evening!","Merci pour cette belle soirée !"],["It was so nice to see everyone.","C’était tellement bien de voir tout le monde."],
  ["Next year, it's at our place!","L’année prochaine, c’est chez nous !"],["Get home safely!","Rentrez bien !"]]}
];

const WRITING = [
 { id:"inv", title:"📩 An invitation", fr:"Une invitation",
  tips:["Say hello and give the news (you are hosting).","Give the day, the time and the place.","Say who is coming.","Ask them to reply (RSVP) and offer information.","Finish with a warm wish."],
  models:{
   A2:"Subject: Christmas at our house! 🎄\n\nHi Sarah,\n\nWe are having Christmas dinner at our house this year and we would love you to come!\n\nIt's on Thursday 25th December at 1 pm. My parents and my sister are coming too.\n\nCan you tell me by December 15th?\n\nLove,\nClaire",
   B1:"Subject: Join us for Christmas? 🎄\n\nDear Sarah and Tom,\n\nThis year we're hosting Christmas at our place in Lyon, and we'd be delighted if you could join us.\n\nWe're planning a traditional French réveillon on the evening of Wednesday 24th December, from 7.30 pm. My parents and my brother's family will be there, so the children will have plenty of friends to play with.\n\nYou don't need to bring anything, just your appetite! Could you let me know by 15th December so I can organise everything?\n\nLooking forward to celebrating with you!\n\nWarm wishes,\nClaire"}},
 { id:"yes", title:"✅ Accepting", fr:"Accepter une invitation",
  tips:["Thank the person for the invitation.","Say yes with enthusiasm.","Confirm the details or ask a question.","Offer to bring something."],
  models:{
   A2:"Hi Claire,\n\nThank you for the invitation! We would love to come.\n\nWhat time should we arrive? Can I bring a dessert?\n\nSee you soon!\nSarah",
   B1:"Dear Claire,\n\nThank you so much for your lovely invitation. We'd be delighted to join you for the réveillon. We've never had a French Christmas, so we're really excited!\n\nWe'll arrive around 7.30. Can I bring anything? I make a very good Christmas pudding, if you'd like to try a British tradition!\n\nSee you on the 24th,\nSarah"}},
 { id:"no", title:"❌ Declining politely", fr:"Refuser poliment",
  tips:["Thank the person.","Say you are sorry and give a reason.","Suggest another moment to meet.","Send your wishes."],
  models:{
   A2:"Hi Claire,\n\nThank you very much for the invitation. I'm afraid we can't come: we are going to my parents' house in Scotland.\n\nCan we meet in January?\n\nMerry Christmas!\nSarah",
   B1:"Dear Claire,\n\nThank you so much for thinking of us. Unfortunately, we won't be able to join you this year: we've already promised Tom's parents that we'll spend Christmas with them in Edinburgh.\n\nI'm really sorry to miss your réveillon! Shall we organise a dinner in January to celebrate the New Year together?\n\nWishing you all a very merry Christmas,\nSarah"}},
 { id:"thanks", title:"💌 A thank-you note", fr:"Un mot de remerciement",
  tips:["Thank the person for having you (or for the gift).","Say what you enjoyed: the food, a moment, the atmosphere.","Use the past simple to remember the moments.","Finish with a wish for the New Year."],
  models:{
   A2:"Dear Emma,\n\nThank you for a wonderful Christmas! We had a great time with your family.\n\nThe turkey was delicious and I loved your pecan pie. The children were very happy with the games.\n\nHappy New Year!\nLove,\nJulien and Claire",
   B1:"Dear Emma and David,\n\nJust a little note to say a huge thank you for having us on Christmas Day. We had an absolutely wonderful time!\n\nThe dinner was delicious; I'm still dreaming about your pecan pie, and I'm waiting for the recipe! My favourite moment was the white elephant game: I've never laughed so much.\n\nThank you also for the lovely scarf, I've worn it every day since Christmas.\n\nWishing you a happy and healthy New Year. Next year, it's our turn to host!\n\nWith love,\nJulien and Claire"}},
 { id:"card", title:"🎴 Christmas card messages", fr:"Messages de cartes de Noël",
  tips:["Keep it short and warm.","Use a greeting + a wish + your name.","For colleagues or clients: Season's Greetings / Happy Holidays."],
  models:{
   A2:"Merry Christmas and Happy New Year! 🎄\nLove, Anna\n\n—\n\nHappy Christmas to you and your family!\nBest wishes, Paul",
   B1:"Wishing you a peaceful Christmas and a happy, healthy New Year. Thank you for your friendship this year!\nWith love, Anna\n\n—\n\nSeason's Greetings! Thank you for working with us this year. All the best for 2027.\nThe SpeakEasy team"}}
];

const DISCUSS = [
 { title:"🎄 My Christmas traditions", grammar:"present simple + adverbs of frequency",
   qs:[
    ["Where do you usually spend Christmas?","I usually spend Christmas at my parents' house.","I usually spend Christmas with my family in Brittany. We all meet at my parents' house, so there are about fifteen people!"],
    ["When do you open your presents: on the 24th or the 25th?","We open our presents on the 24th, after dinner.","In my family, we open our presents on the evening of the 24th, after the réveillon. The children always try to stay awake until midnight."],
    ["Do you have a real tree or an artificial one?","I have a real tree. I love the smell.","We always have a real tree because I love the smell of pine, even if it loses its needles everywhere!"],
    ["What is your favourite Christmas tradition?","My favourite tradition is decorating the tree.","My favourite tradition is decorating the tree with my children. We put on Christmas music and drink hot chocolate."]]},
 { title:"🍽️ Christmas food", grammar:"present simple, some / any, comparatives",
   qs:[
    ["What do you usually eat at Christmas?","We eat oysters, foie gras and turkey.","We usually start with oysters and foie gras, then we have turkey with chestnuts. And of course, a Yule log for dessert."],
    ["Who cooks in your family?","My mother cooks. I help her.","My husband does most of the cooking, and I'm in charge of the desserts. It's a team effort!"],
    ["Would you like to try an American or British Christmas dinner? Why?","Yes, I'd like to try pecan pie.","I'd love to try a British Christmas lunch, especially pigs in blankets. But I'm not sure about Christmas pudding!"],
    ["Is French Christmas food healthier than American food?","I think it's lighter.","I think French food is lighter because there's a lot of seafood, but the meal is much longer, so in the end we eat a lot!"]]},
 { title:"🎁 Presents", grammar:"past simple, present perfect",
   qs:[
    ["What was the best present you ever received?","My best present was a bike.","The best present I've ever received was a trip to London. My children organised everything. I was so surprised!"],
    ["Do you prefer giving or receiving presents?","I prefer giving presents.","I definitely prefer giving presents. I love seeing people's faces when they open something I chose for them."],
    ["Have you ever received a present you didn't like? What did you do?","Yes, I received an ugly sweater. I smiled!","Yes! Once, my aunt gave me a very strange vase. I said 'Oh, how lovely!' and I put it in the cupboard."],
    ["Do you do Secret Santa at work or with friends?","Yes, we do Secret Santa at work.","We do Secret Santa at work every year. The limit is 15 euros, so people have to be creative!"]]},
 { title:"🧒 Childhood memories", grammar:"past simple, used to",
   qs:[
    ["What did you do at Christmas when you were a child?","I went to my grandparents' house.","When I was a child, we went to my grandparents' farm. We played in the snow and my grandmother made wonderful cakes."],
    ["Did you believe in Santa? Until what age?","Yes, until I was seven.","Yes, I believed in Santa until I was eight. One night, I saw my father putting the presents under the tree!"],
    ["What was your favourite Christmas when you were young?","My favourite Christmas was in 1990. It snowed!","My favourite Christmas was the year it snowed. We built a huge snowman and had a snowball fight in our pyjamas."],
    ["Did you use to write letters to Santa?","Yes, I used to write long letters.","Yes, I used to write very long letters with drawings, and I always asked for too many presents!"]]},
 { title:"🌍 Comparing cultures", grammar:"comparatives, superlatives, while / but",
   qs:[
    ["What is the biggest difference between a French and an American Christmas?","In France, the big dinner is on the 24th.","The biggest difference is the timing: in France, the big dinner is on the 24th, while in the USA the big day is the 25th."],
    ["Which tradition from another country would you like to adopt?","I'd like to adopt Christmas crackers.","I'd love to adopt British crackers! Wearing paper crowns and reading silly jokes is a fun way to break the ice."],
    ["Do you think Christmas is more commercial today than before?","Yes, I think it's more commercial.","Yes, I think it's more commercial than before. Shops start selling decorations in October, which is far too early for me!"],
    ["Is Christmas the most important celebration in your country?","Yes, it's the most important for families.","For families, yes. But for many young people, New Year's Eve is probably more exciting!"]]},
 { title:"📆 This year's plans", grammar:"going to, will, present continuous",
   qs:[
    ["What are you going to do this Christmas?","I'm going to stay at home with my family.","This year, we're going to host Christmas for the first time. I'm a bit nervous, but very excited!"],
    ["Who are you spending Christmas Eve with?","I'm spending it with my children.","I'm spending Christmas Eve with my children and my sister's family. They're arriving on the 23rd."],
    ["Are you going to cook something special?","Yes, I'm going to make a Yule log.","Yes, I'm going to try a new recipe: a chestnut and chocolate Yule log. I hope it'll be a success!"],
    ["What are you going to do on New Year's Eve?","I'm going to have dinner with friends.","I think we'll stay at home and play board games. We're not going to party all night!"]]},
 { title:"🏠 Hosting & being a guest", grammar:"would like, shall, could, offers",
   qs:[
    ["Do you prefer hosting or being a guest? Why?","I prefer being a guest. It's less work!","I prefer hosting, because I love decorating the table and cooking for people, even if it's tiring."],
    ["What do you bring when you are invited for Christmas?","I bring a bottle of wine or chocolates.","I usually bring a bottle of champagne and something homemade, like cookies, so it's more personal."],
    ["How do you make your guests feel welcome?","I say: 'Make yourself at home!'","I take their coats, offer them a drink straight away and I always put on some Christmas music."],
    ["What do you say to your host when you leave?","Thank you for having us!","I say: 'Thank you so much for having us, we had a wonderful time.' And I send a message the next day."]]}
];

/* ---------------------------------------------------------
   6. GAME DATA
   --------------------------------------------------------- */
const ADVENT = [
 ["What do British people call Santa?",["Father Christmas","Uncle Noel","King Christmas"],"In the UK, Santa is often called Father Christmas."],
 ["Translate: une couronne (for the door)",["a wreath","a crown","a garland"],"A wreath goes on the front door. A crown goes on your head!"],
 ["Complete: Would you like ___ come?",["to","for","—"],"Would you like TO + verb."],
 ["What do American kids leave for Santa?",["milk and cookies","beer and chips","tea and cake"],"Milk and cookies… and carrots for the reindeer!"],
 ["What is 'le gui' in English?",["mistletoe","holly","ivy"],"People kiss under the mistletoe."],
 ["Past simple of 'give'?",["gave","gived","given"],"give → gave → given."],
 ["What is Boxing Day?",["December 26th","a boxing match","December 24th"],"Boxing Day is December 26th, a holiday in the UK."],
 ["What do you find in a Christmas cracker?",["a paper crown and a joke","a firework","a candy cane"],"A paper crown, a joke and a small toy!"],
 ["'Pigs in blankets' are…",["sausages wrapped in bacon","pigs in pyjamas","a dessert"],"A British favourite!"],
 ["We open presents ___ Christmas morning.",["on","in","at"],"on + a specific day."],
 ["'Le réveillon' in English is…",["Christmas Eve dinner","Christmas breakfast","Boxing Day"],"The big French dinner on the 24th."],
 ["What pulls Santa's sleigh?",["reindeer","horses","elves"],"Nine reindeer, with Rudolph at the front!"],
 ["How ___ presents did you get?",["many","much","a lot"],"presents = countable → many."],
 ["What is eggnog?",["a creamy drink with eggs and spices","an egg game","a type of bread"],"Eggnog is a typical American Christmas drink."],
 ["'Une boule de Noël' in British English?",["a bauble","a ball tree","a bubble"],"British: bauble. American: ornament."],
 ["What do you say when you receive a present?",["You shouldn't have!","You must have!","You haven't!"],"'You shouldn't have!' = Il ne fallait pas !"],
 ["Christmas pudding is set on fire with…",["brandy","water","champagne"],"Brandy, and the lights are turned off!"],
 ["Superlative of 'good'?",["the best","the goodest","the better"],"good → better → the best."],
 ["Who helps Santa in his workshop?",["the elves","the angels","the snowmen"],"The elves make the toys."],
 ["'Un pull de Noël' in American English?",["an ugly sweater","a Christmas coat","a winter shirt"],"US: ugly (Christmas) sweater. UK: Christmas jumper."],
 ["Have you ever ___ mulled wine?",["tried","try","tryed"],"Present perfect: have + past participle (tried)."],
 ["What time is the King's Speech on the 25th?",["3 pm","midnight","9 am"],"3 pm, after Christmas lunch."],
 ["'La bûche de Noël' in English?",["the Yule log","the Christmas wood","the cake tree"],"A cake shaped like a log."],
 ["What do you write after Christmas to say thanks?",["a thank-you note","a wish list","an invitation"],"Thank you for having us! 💌"]
];

const SORT_FOODS = {
  "🇺🇸 USA":["pecan pie","eggnog","green bean casserole","glazed ham","sweet potato casserole","candy canes"],
  "🇬🇧 UK":["Christmas pudding","pigs in blankets","mince pies","brandy butter","trifle","Brussels sprouts"],
  "🇫🇷 France":["foie gras","oysters","Yule log","capon with chestnuts","the thirteen desserts","champagne"]
};

const CRACKERS = [
 ["What do snowmen eat for breakfast?","Snowflakes! ❄️","What do you eat for breakfast on Christmas morning?"],
 ["Why does Santa go down the chimney?","Because it soots him! (= it suits him)","What would you do if you were Santa for one day?"],
 ["What do you call Santa's helpers?","Subordinate Clauses! (Santa Clause… 😄)","Do you prefer giving or receiving presents? Why?"],
 ["What do elves learn at school?","The elf-abet! 🔤","What did you learn this year? Name three things."],
 ["Why is it so cold at Christmas?","Because it's in Decem-brrrr! 🥶","Describe the weather at Christmas where you live."],
 ["What do reindeer hang on their Christmas trees?","Horn-aments! 🦌","Describe your Christmas tree."],
 ["What's the best Christmas present?","A broken drum: you can't beat it! 🥁","What was the best present you ever received?"],
 ["Who is Santa's favourite singer?","Elf-is Presley! 🎤","What is your favourite Christmas song or film?"],
 ["What do you get if you cross a snowman with a vampire?","Frostbite! 🧛","Tell me about a Christmas when it snowed (or didn't!)."],
 ["Why did the turkey join the band?","Because it had the drumsticks! 🍗","What is your favourite dish on Christmas Day?"],
 ["How does Santa take selfies?","With his Christmas elfie stick! 🤳","Describe a photo of your last Christmas."],
 ["What do you call a cat on the beach at Christmas?","Sandy Claws! 🐱","Would you like to spend Christmas on a beach? Why or why not?"]
];

const TRUE_FALSE = [
 ["In the UK, the big Christmas meal is usually at lunchtime on the 25th.",true],
 ["Americans usually open their presents on the evening of the 24th.",false],
 ["The French réveillon is on the evening of December 24th.",true],
 ["Boxing Day is a public holiday in the USA.",false],
 ["A 'bauble' and an 'ornament' are the same thing.",true],
 ["Eggnog is a typical British dessert.",false],
 ["'Pigs in blankets' are small sausages wrapped in bacon.",true],
 ["We say 'in Christmas Day'.",false],
 ["The past simple of 'buy' is 'bought'.",true],
 ["Mistletoe is a type of Christmas cake.",false],
 ["'You shouldn't have!' is a polite thing to say when you receive a present.",true],
 ["Santa's sleigh is pulled by horses.",false],
 ["Many Americans put up their tree after Thanksgiving.",true],
 ["'How much presents?' is correct.",false]
];

/* =========================================================
   THE CHRISTMAS EXPERIENCE — data for the four homes
   ========================================================= */
const HOMES = {
 us:{ key:"us", flag:"🇺🇸", country:"an American home", family:"The Miller family", city:"Boston, Massachusetts", house:"🏡",
   host:{name:"Emma", av:"👩🏼"}, partner:{name:"David", av:"👨🏻"}, kids:[{name:"Lily", av:"👧🏼"},{name:"Max", av:"👦🏼"}], grandma:{name:"Grandma Jean", av:"👵🏼"},
   guest:{name:"Julien", av:"🧔🏻"}, cur:"$", santa:"Santa", sweater:"ugly Christmas sweater", cookies:"cookies",
   inv:{event:"Christmas dinner", subject:"Christmas dinner at the Millers' 🎄", when:"on Friday, December 25th at 2 pm", whenShort:"on the 25th at 2", place:"our house in Boston",
        extra:"It's a potluck, so bring your favorite dish if you like!", extraShort:"Potluck, bring a dish! 🥧"},
   welcome:"Welcome to Boston! The Millers live in a big wooden house with a porch. In December, the whole street is covered in lights. Emma loves Christmas… a lot!",
   welcomeFr:"Bienvenue à Boston ! Les Miller vivent dans une grande maison en bois avec un porche. En décembre, toute la rue est illuminée."},
 uk:{ key:"uk", flag:"🇬🇧", country:"a British home", family:"The Wilson family", city:"York, England", house:"🏠",
   host:{name:"Sarah", av:"👩🏻‍🦰"}, partner:{name:"Tom", av:"👨🏼"}, kids:[{name:"Olivia", av:"👧🏻"},{name:"Harry", av:"👦🏻"}], grandma:{name:"Nana Margaret", av:"👵🏻"},
   guest:{name:"Claire", av:"👩🏽"}, cur:"£", santa:"Father Christmas", sweater:"Christmas jumper", cookies:"biscuits",
   inv:{event:"Christmas lunch", subject:"Christmas lunch at ours? 🎄", when:"on Friday 25th December at 12.30", whenShort:"on the 25th at 12.30", place:"our house in York",
        extra:"Don't bring anything, just your appetite (and maybe a Christmas jumper)!", extraShort:"Jumpers compulsory! 😉"},
   welcome:"Welcome to York! The Wilsons live in a cosy terraced house near the old city walls. The kitchen always smells of mince pies, and there's a cracker on every plate.",
   welcomeFr:"Bienvenue à York ! Les Wilson vivent dans une maison mitoyenne chaleureuse près des remparts. La cuisine sent toujours les mince pies."},
 fr:{ key:"fr", flag:"🇫🇷", country:"a French home", family:"The Martin family", city:"Lyon, France", house:"🏘️",
   host:{name:"Céline", av:"👩🏻"}, partner:{name:"Marc", av:"👨🏽"}, kids:[{name:"Léa", av:"👧🏽"},{name:"Hugo", av:"👦🏽"}], grandma:{name:"Mamie Josette", av:"👵🏼"},
   guest:{name:"Jessica", av:"👱🏻‍♀️"}, cur:"€", santa:"le Père Noël", sweater:"Christmas jumper", cookies:"biscuits",
   inv:{event:"Christmas Eve dinner (the réveillon)", subject:"Réveillon at our place! 🥂", when:"on Thursday, December 24th at 7.30 pm", whenShort:"on the 24th at 7.30", place:"our flat in Lyon",
        extra:"We're making a real French réveillon: oysters, foie gras and a homemade Yule log!", extraShort:"Oysters & champagne! 🦪🥂"},
   welcome:"Welcome to Lyon! The Martins live in a flat in the old town. In December, the city celebrates the Festival of Lights, and the family prepares a big réveillon on the 24th.",
   welcomeFr:"Bienvenue à Lyon ! Les Martin vivent dans un appartement du Vieux-Lyon. En décembre, il y a la Fête des Lumières, et la famille prépare un grand réveillon le 24."}
};

const CHAPTERS = [
 {icon:"📩", title:"The invitation"}, {icon:"🛍️", title:"Shopping"}, {icon:"🎄", title:"Decorating"},
 {icon:"🍪", title:"Getting ready"}, {icon:"🌙", title:"Christmas Eve"}, {icon:"🎅", title:"Santa's night"},
 {icon:"🎁", title:"Christmas morning"}, {icon:"🦃", title:"Christmas dinner"}, {icon:"🛋️", title:"The day after"}, {icon:"💌", title:"Thank you!"}
];

const GLOSS = {
 "hosting":"recevoir (des invités)", "delighted":"ravi(e)", "join us":"se joindre à nous", "RSVP":"répondre (s’il vous plaît)",
 "potluck":"repas où chacun apporte un plat", "let me know":"tiens-moi au courant / dis-moi", "appetite":"appétit", "compulsory":"obligatoire",
 "réveillon":"le grand dîner du 24", "at ours":"chez nous (UK)", "our place":"chez nous", "homemade":"fait maison", "Can you come":"Tu peux venir ?",
 "would love you to come":"aimerions beaucoup que tu viennes", "Yule log":"bûche de Noël", "favorite dish":"plat préféré", "Jumpers":"pulls"
};

const MEDIUMS = [
 {id:"post", icon:"📮", name:"A card by post", fly:"✉️", tip:"A card is the most traditional and formal way. Use 'Dear…' and 'With love'."},
 {id:"email", icon:"📧", name:"An email", fly:"📧", tip:"An email has a subject line. It can be friendly but complete: day, time, place, RSVP."},
 {id:"sms", icon:"📱", name:"A text (SMS)", fly:"💬", tip:"A text is short and informal: no 'Dear', short sentences, emojis, 'xx' for kisses (UK)."},
 {id:"whatsapp", icon:"🟢", name:"WhatsApp", fly:"💚", tip:"WhatsApp is informal. You can add emojis… or send a voice note!"},
 {id:"social", icon:"📸", name:"Social media (DM)", fly:"📲", tip:"A direct message (DM) on Instagram or Facebook: very informal, lots of emojis."}
];

function invitationText(h, m) {
  const i = h.inv, g = h.guest.name, host = h.host.name;
  switch (m) {
    case "post": return `Dear ${g},\n\nWe would be delighted if you could join us for ${i.event} ${i.when} at ${i.place}.\n\n${i.extra}\n\nPlease RSVP by December 15th.\n\nWith love,\n${host} & family`;
    case "email": return `Subject: ${i.subject}\n\nHi ${g},\n\nWe're hosting ${i.event} this year and we would love you to come! It's ${i.when} at ${i.place}.\n\n${i.extra}\n\nCan you let me know by the 15th?\n\nBest wishes,\n${host}`;
    case "sms": return `Hi ${g}! 🎄 ${i.event} at ours ${i.whenShort}. Can you come? ${i.extraShort} xx ${host}`;
    case "whatsapp": return `Hey ${g}!! 🎅🎄\nWe're hosting ${i.event} ${i.whenShort} 🥳\n${i.extraShort}\nCan you come? Let me know! 😘`;
    default: return `Hey ${g}! 👋 We're doing ${i.event} ${i.whenShort} 🎄✨ Would you like to join us? Let me know! 😊`;
  }
}
function replyText(h, m, yes) {
  const g = h.guest.name, host = h.host.name, formal = (m === "post" || m === "email");
  if (yes) return formal ? `Dear ${host},\n\nThank you so much for your lovely invitation. We'd be delighted to come! Can we bring anything?\n\nSee you soon,\n${g}` : `Yay!! 😍 We'd love to come! Thanks so much! Can I bring anything? xx ${g}`;
  return formal ? `Dear ${host},\n\nThank you so much for thinking of us. Unfortunately, we can't come this year: we're visiting my parents. I'm really sorry!\n\nMerry Christmas,\n${g}` : `Oh no 😢 I'm so sorry, I can't make it, I'm at my parents' that day. Have a fab time! xx ${g}`;
}

/* ---------- Shopping ---------- */
const SHOP_PLACES = {
 us:{ title:"🌲 A Christmas tree farm in New England", bg:"farm",
   intro:"Many American families drive to a Christmas tree farm on a weekend after Thanksgiving. They walk between the rows of trees, choose one, and sometimes cut it down themselves!",
   fr:"Beaucoup de familles américaines vont dans une ferme de sapins après Thanksgiving. Elles choisissent un arbre et parfois le coupent elles-mêmes !",
   spots:[["🌲","The rows of trees","You walk up and down the rows and look for the perfect tree: not too big, not too small!"],["🪚","A saw","At a 'choose and cut' farm, you cut down your own tree with a saw. Then a worker wraps it in netting."],["🚜","A hayride","A tractor pulls a trailer with bales of hay. Children love it!"],["☕","The hot cocoa stand","Hot cocoa with marshmallows and apple cider donuts. Yum!"],["🎅","Photos with Santa","Kids can sit on Santa's lap, tell him what they want and take a photo."],["🚗","On the car roof","You tie the tree to the roof of your car and drive home carefully."]],
   links:[["🔎 Photos: Christmas tree farms","https://www.google.com/search?tbm=isch&q=christmas+tree+farm+new+england"],["🔎 Photos: Rockefeller Center tree, New York","https://www.google.com/search?tbm=isch&q=rockefeller+center+christmas+tree"],["🔎 Photos: decorated houses in the USA","https://www.google.com/search?tbm=isch&q=american+house+christmas+lights"]]},
 uk:{ title:"🛖 A British Christmas market", bg:"market",
   intro:"In November and December, many British cities have a Christmas market: little wooden huts, lights, mulled wine and handmade gifts. Famous ones: Bath, Manchester, Edinburgh and Winter Wonderland in London's Hyde Park.",
   fr:"En novembre et décembre, beaucoup de villes britanniques ont un marché de Noël : chalets en bois, lumières, vin chaud et cadeaux faits main.",
   spots:[["🛖","The wooden huts (stalls)","Each little hut sells something different: decorations, cheese, candles, toys…"],["🍷","Mulled wine","Hot red wine with oranges, cinnamon and cloves. Perfect when it's cold!"],["🥧","Mince pies","Little pies full of dried fruit and spices. Have one with a cup of tea!"],["🌰","Roasted chestnuts","Hot chestnuts in a paper bag: they keep your hands warm."],["⛸️","The ice rink","At Winter Wonderland you can go ice skating, ride the big wheel… and fall over!"],["🎁","Handmade gifts","Knitted hats, wooden toys, local honey: great presents!"]],
   links:[["🔎 Photos: Bath Christmas market","https://www.google.com/search?tbm=isch&q=bath+christmas+market"],["🔎 Photos: Winter Wonderland, Hyde Park","https://www.google.com/search?tbm=isch&q=hyde+park+winter+wonderland"],["🔎 Photos: Christmas lights on Regent Street, London","https://www.google.com/search?tbm=isch&q=regent+street+christmas+lights"]]},
 fr:{ title:"🏰 The Christmas market in Strasbourg", bg:"market",
   intro:"Strasbourg calls itself the 'Capital of Christmas'. Its Christmas market dates back to 1570 and is one of the oldest in Europe. There's a giant tree on Place Kléber, and the whole city is decorated.",
   fr:"Strasbourg se dit « Capitale de Noël ». Son marché date de 1570 : c’est l’un des plus anciens d’Europe.",
   spots:[["🛖","The chalets","Hundreds of wooden chalets sell decorations, crafts and food."],["🍷","Vin chaud","Hot spiced wine. In Alsace, you can also try it with white wine!"],["🍪","Bredele","Little Alsatian Christmas biscuits in many shapes and flavours."],["🍞","Gingerbread (pain d'épices)","Soft spiced bread with honey: a speciality of Alsace."],["🎄","The great Christmas tree","A huge tree, about 30 metres tall, stands on Place Kléber."],["🥨","Pretzels","Big salty pretzels (bretzels): an Alsatian classic."]],
   links:[["🔎 Photos: Strasbourg Christmas market","https://www.google.com/search?tbm=isch&q=strasbourg+christmas+market"],["🔎 Photos: Colmar at Christmas","https://www.google.com/search?tbm=isch&q=colmar+christmas"],["🔎 Photos: Fête des Lumières, Lyon","https://www.google.com/search?tbm=isch&q=fete+des+lumieres+lyon"]]}
};

const TREES = [
 {name:"The Fraser fir", h:{us:"6 feet",uk:"6 feet",fr:"1.80 m"}, p:{us:"$70",uk:"£55",fr:"€45"}, scale:1, desc:"It's the most popular tree: soft needles and a lovely smell.", pick:"Great choice! It's the most popular tree on the farm."},
 {name:"The Nordmann fir", h:{us:"8 feet",uk:"8 feet",fr:"2.40 m"}, p:{us:"$95",uk:"£75",fr:"€60"}, scale:1.25, desc:"It's taller and more expensive, but it doesn't lose its needles.", pick:"Wow, it's the tallest one! Will it fit in your living room?"},
 {name:"The little spruce", h:{us:"4 feet",uk:"4 feet",fr:"1.20 m"}, p:{us:"$40",uk:"£30",fr:"€25"}, scale:.75, desc:"It's smaller and cheaper. Perfect for a small flat!", pick:"Perfect for a small flat! It's the cheapest one, too."}
];

const SHOP_ITEMS = [
 ["⭐","a star",12],["💡","fairy lights",18],["🔴","a box of baubles",15],["✨","tinsel",5],["🧻","wrapping paper",6],["🎀","ribbon",4],
 ["🍬","candy canes",3],["🧦","a stocking",9],["🌿","a wreath",25],["🏷️","gift tags",3],["👼","an angel",14],["🕯️","candles",8]
];

/* ---------- Decorating ---------- */
const DECOS = [
 {e:"🔴", n:"a red bauble", zone:"tree"}, {e:"🟡", n:"a gold bauble", zone:"tree"}, {e:"🔵", n:"a blue bauble", zone:"tree"},
 {e:"🍬", n:"a candy cane", zone:"tree"}, {e:"🦌", n:"a little reindeer", zone:"tree"}, {e:"⭐", n:"the star", zone:"top"},
 {e:"👼", n:"the angel", zone:"top"}, {e:"🎁", n:"a present", zone:"under"}, {e:"🧦", n:"a stocking", zone:"fireplace"},
 {e:"🌿", n:"the wreath", zone:"door"}, {e:"🕯️", n:"a candle", zone:"window"}, {e:"🐈", n:"the cat", zone:"any"}
];
const DECO_TASKS = [
 ["Put the star on top of the tree.","⭐","top"], ["Hang a stocking on the fireplace.","🧦","fireplace"], ["Put a present under the tree.","🎁","under"],
 ["Hang the wreath on the door.","🌿","door"], ["Put a candle in the window.","🕯️","window"], ["Hang a red bauble on the tree.","🔴","tree"],
 ["Put the angel on top of the tree.","👼","top"], ["Hang a candy cane on the tree.","🍬","tree"]
];
const ZONE_NAMES = { top:"on top of the tree", tree:"on the tree", under:"under the tree", fireplace:"on the fireplace", door:"on the door", window:"in the window", any:"in the room" };

const SONGS = {
 us:[["All I Want for Christmas Is You","Mariah Carey","1994","The most-played Christmas song of modern times. It goes back to the top of the charts every December!"],
     ["Jingle Bell Rock","Bobby Helms","1957","A rock 'n' roll classic, heard in many films and at every Christmas party."],
     ["White Christmas","Bing Crosby","1942","A dream of snow at Christmas. One of the best-selling singles of all time."],
     ["Rockin' Around the Christmas Tree","Brenda Lee","1958","She recorded it when she was only 13 years old!"],
     ["Have Yourself a Merry Little Christmas","Judy Garland","1944","A gentle, nostalgic song from the film 'Meet Me in St. Louis'."]],
 uk:[["Last Christmas","Wham!","1984","A pop classic about a broken heart. It finally became Number 1 in the UK in 2021!"],
     ["Fairytale of New York","The Pogues & Kirsty MacColl","1987","Often voted Britain's favourite Christmas song."],
     ["Merry Xmas Everybody","Slade","1973","A loud glam-rock song you hear in every British pub in December."],
     ["Driving Home for Christmas","Chris Rea","1986","The song for the long drive home on the 23rd, stuck in traffic!"],
     ["Do They Know It's Christmas?","Band Aid","1984","A charity song with many famous British and Irish singers."]],
 fr:[["Petit Papa Noël","Tino Rossi","1946","The most famous French Christmas song: every child in France knows it."],
     ["Vive le vent","French words by Francis Blanche","1948","The French version of 'Jingle Bells'."],
     ["Il est né le divin enfant","Traditional carol","19th century","A traditional carol often sung at midnight Mass."],
     ["Douce nuit","Traditional ('Silent Night')","1818","'Silent Night' was written in Austria in 1818 and translated into hundreds of languages."]]
};
const UK_NO1 = "🇬🇧 In the UK, everybody wants to know: who will be the <b>Christmas Number One</b>? It's the best-selling song in the week before Christmas, and people even bet money on it!";

/* ---------- Getting ready ---------- */
const CARD_GREETINGS = ["Merry Christmas!","Happy Christmas!","Happy Holidays!","Season's Greetings!","Merry Christmas and a Happy New Year!"];
const CARD_MESSAGES = ["Wishing you a magical Christmas with your family.","Thank you for a wonderful year. Let's meet up soon!","Have a cosy Christmas and enjoy the holidays!","Wishing you peace, joy and lots of chocolate!","Sending you lots of love this Christmas."];
const CARD_PICS = ["🎄","⛄","🦌","🎅","⭐","🔔"];

const RECIPE = {
 ingredients:[["🌾","350 g flour","farine"],["🫚","2 tsp ground ginger","gingembre moulu"],["🟤","1 tsp cinnamon","cannelle"],["🧂","1 tsp baking soda (US) / bicarbonate of soda (UK)","bicarbonate"],["🧈","125 g butter","beurre"],["🟫","175 g brown sugar","sucre roux"],["🥚","1 egg","un œuf"],["🍯","4 tbsp molasses (US) / golden syrup (UK) / honey","mélasse / sirop / miel"]],
 steps:["Preheat the oven to 180°C (350°F).","Mix the flour, the ginger, the cinnamon and the baking soda in a big bowl.","Add the butter and rub it in with your fingers.","Stir in the sugar, the egg and the syrup to make a dough.","Roll out the dough on a floured surface.","Cut out gingerbread men with a cookie cutter.","Bake them for 10 to 12 minutes.","Let them cool, then decorate them with icing."]
};
const CANDIES = ["🍬","🍭","❄️","🍫","⭐","🔴","🟢","🍒","⛄","🎀"];

const SWEATER = {
 colors:[["red","#c0283a"],["green","#1f7a4a"],["navy blue","#22315e"],["cream","#efe3c8"],["purple","#6b3fa0"]],
 motifs:[["a reindeer","🦌"],["a snowman","⛄"],["Santa","🎅"],["a Christmas tree","🎄"],["a penguin","🐧"],["a cat in a hat","🐱"]],
 patterns:[["snowflakes","❄️"],["stars","⭐"],["candy canes","🍬"],["hearts","❤️"],["no pattern",""]],
 extras:[["little bells","🔔"],["pompoms","🟡"],["flashing lights","💡"],["nothing else",""]]
};

const CAROLS = [
 { title:"Jingle Bells (chorus)", origin:"American song, 1857", lines:[
   ["Jingle {bells}, jingle bells,", ["bells","balls","bills"]], ["Jingle all the {way}.", ["way","day","night"]],
   ["Oh, what {fun} it is to ride", ["fun","sun","cold"]], ["In a one-horse open {sleigh}, hey!", ["sleigh","car","train"]] ]},
 { title:"Deck the Halls", origin:"Welsh melody, English words 1862", lines:[
   ["Deck the halls with boughs of {holly},", ["holly","jolly","lolly"]], ["Fa la la la la, la la la la.", null],
   ["'Tis the {season} to be jolly,", ["season","reason","morning"]], ["Fa la la la la, la la la la.", null] ]},
 { title:"We Wish You a Merry Christmas", origin:"English carol, 16th century", lines:[
   ["We {wish} you a Merry Christmas,", ["wish","want","give"]], ["We wish you a Merry Christmas,", null],
   ["We wish you a Merry Christmas", null], ["And a Happy New {Year}!", ["Year","Day","Week"]] ]},
 { title:"Silent Night (first verse)", origin:"Austria, 1818", lines:[
   ["Silent night, holy {night},", ["night","light","right"]], ["All is calm, all is {bright}.", ["bright","white","late"]],
   ["Round yon Virgin, mother and child,", null], ["Holy infant so tender and {mild},", ["mild","wild","cold"]],
   ["Sleep in heavenly {peace},", ["peace","sleep","snow"]], ["Sleep in heavenly peace.", null] ]}
];

/* ---------- Christmas Eve ---------- */
const EVE_PLACES = {
 us:[
  {icon:"🏠", name:"The Millers' house", bg:"night-in", chars:[["👧🏼","Can I open ONE present tonight? Please?"],["👩🏼","OK, just one! Then pajamas and bed."],["👦🏼","Don't forget the cookies for Santa!"]],
   text:"It's December 24th. The family has dinner together. The kids put on matching Christmas pajamas, open one small present, and leave milk and cookies by the fireplace, with carrots for the reindeer. Dad reads 'The Night Before Christmas'.",
   fr:"Le 24, la famille dîne ensemble. Les enfants mettent leur pyjama de Noël, ouvrent un petit cadeau et laissent du lait et des biscuits pour le Père Noël."},
  {icon:"⛪", name:"The church", bg:"church", chars:[["👨🏻","The candlelight service starts at 7."],["👵🏼","I love singing 'Silent Night' with the candles."]],
   text:"Many families go to a Christmas Eve service. Some churches have a candlelight service: everyone holds a candle and sings 'Silent Night'. Some Catholics go to midnight Mass.",
   fr:"Beaucoup de familles vont à un office la veille de Noël. Certaines églises font une veillée aux bougies."},
  {icon:"🛰️", name:"Tracking Santa", bg:"night-out", chars:[["👦🏼","Look! Santa is over Canada now!"],["👧🏼","He's coming! We have to go to sleep!"]],
   text:"Since 1955, NORAD (the North American Aerospace Defense Command) 'tracks' Santa on Christmas Eve. Children follow his journey around the world on a website and on the phone.",
   fr:"Depuis 1955, le NORAD « suit » le Père Noël : les enfants suivent son voyage autour du monde en ligne."}],
 uk:[
  {icon:"🏠", name:"The Wilsons' house", bg:"night-in", chars:[["👦🏻","Mum, can we leave a mince pie for Father Christmas?"],["👩🏻‍🦰","Of course! And a glass of sherry, he must be cold."],["👧🏻","And a carrot for Rudolph!"]],
   text:"On Christmas Eve, British children hang their stockings at the end of the bed or on the fireplace. They leave a mince pie and a glass of sherry for Father Christmas, and a carrot for Rudolph. Some families watch a Christmas film together.",
   fr:"Le 24, les enfants britanniques accrochent leur chaussette au pied du lit ou à la cheminée et laissent une mince pie et un verre de sherry."},
  {icon:"⛪", name:"The carol service", bg:"church", chars:[["👨🏼","The choir is amazing tonight."],["👵🏻","I've sung these carols for seventy years!"]],
   text:"Many people go to a carol service or to midnight Mass. On Christmas Eve afternoon, millions of people listen to the famous 'Nine Lessons and Carols' from King's College, Cambridge, on the radio.",
   fr:"Beaucoup de gens vont à un office de chants de Noël ou à la messe de minuit. La célèbre cérémonie de King's College, à Cambridge, passe à la radio."},
  {icon:"🍺", name:"The local pub", bg:"pub", chars:[["👨🏼","A pint for me, and a mulled wine for Sarah!"],["🧔🏻","Merry Christmas, mate!"]],
   text:"Before going home, some adults meet friends and neighbours at the local pub for a Christmas Eve drink. The pub is decorated, warm and full of people in Christmas jumpers.",
   fr:"Avant de rentrer, certains adultes retrouvent amis et voisins au pub du quartier pour boire un verre."}],
 fr:[
  {icon:"🍽️", name:"The réveillon", bg:"night-in", chars:[["👩🏻","À table ! The oysters are ready!"],["👨🏽","Let's open the champagne!"],["👵🏼","Hugo, don't eat all the foie gras!"]],
   text:"In France, December 24th is the big night: the réveillon. The family shares a long, elegant dinner with oysters, foie gras, smoked salmon, scallops, a capon or a turkey with chestnuts, cheese… and the Yule log. It can last until midnight!",
   fr:"En France, le 24 est le grand soir : le réveillon. Un long dîner élégant qui peut durer jusqu’à minuit."},
  {icon:"⛪", name:"Midnight Mass", bg:"church", chars:[["👵🏼","Hurry up, Mass starts at midnight!"],["👧🏽","Look at the crèche!"]],
   text:"Some families go to midnight Mass. Churches display a crèche (nativity scene). In Provence, it has little clay figures called santons.",
   fr:"Certaines familles vont à la messe de minuit. Les églises installent une crèche ; en Provence, avec des santons."},
  {icon:"🎁", name:"Presents at midnight", bg:"night-in", chars:[["👦🏽","Is it midnight yet? Can we open them now?"],["👨🏽","Look! Le Père Noël came while we were eating!"]],
   text:"In many French families, the children open their presents on the night of the 24th, after dinner or after midnight. In other families, they wait until the morning of the 25th. It depends on the family tradition!",
   fr:"Dans beaucoup de familles françaises, les enfants ouvrent leurs cadeaux le soir du 24. Dans d’autres, ils attendent le 25 au matin."}]
};
const SANTA_PLACE = {icon:"🎅", name:"The North Pole", bg:"pole", chars:[["🎅","Ho ho ho! Big night tonight!"],["🧝","The sleigh is loaded, Santa!"],["🦌","We're ready to fly!"]],
  text:"At the North Pole, December 24th is the busiest day of the year. The elves finish wrapping the presents, Santa checks his list twice, and the reindeer get ready for the longest night.",
  fr:"Au pôle Nord, le 24 est le jour le plus chargé de l’année : les lutins emballent, le Père Noël vérifie sa liste deux fois et les rennes se préparent."};
const SANTA_SCHEDULE = [
 ["7 am","___ the naughty-or-nice list twice.",["Check","Eat","Sleep"]],
 ["10 am","___ the last presents with the elves.",["Wrap","Drink","Open"]],
 ["2 pm","___ the sleigh with millions of presents.",["Load","Wash","Wear"]],
 ["4 pm","___ the reindeer: carrots and oats!",["Feed","Ride","Paint"]],
 ["5 pm","___ on the red suit and the big black boots.",["Put","Take","Make"]],
 ["6 pm","___ off from the North Pole. Ho ho ho!",["Take","Put","Get"]]
];

/* ---------- Santa's night (animated story) ---------- */
function santaStory(h) {
  const k = h.key, S = k === "uk" ? "Father Christmas" : "Santa";
  const snack = { us:["He eats the cookies and drinks the milk. The reindeer love the carrots!","He ate the cookies and drank the milk. The reindeer loved the carrots!"],
                  uk:["He eats the mince pie and drinks the sherry. Rudolph loves his carrot!","He ate the mince pie and drank the sherry. Rudolph loved his carrot!"],
                  fr:["He drinks the glass of milk and eats a biscuit. Delicious!","He drank the glass of milk and ate a biscuit. Delicious!"],
                  au:["He eats the biscuits and drinks the cold drink: it's so hot tonight! The reindeer love the carrots.","He ate the biscuits and drank the cold drink: it was so hot that night! The reindeer loved the carrots."] }[k];
  const fill = k === "fr" ? ["He puts little presents in the children's shoes by the fireplace.","He put little presents in the children's shoes by the fireplace."]
                          : ["He fills the stockings with little presents.","He filled the stockings with little presents."];
  return [
   ["It's midnight on Christmas Eve. The children are fast asleep.","It was midnight on Christmas Eve. The children were fast asleep."],
   [`${S}'s sleigh flies across the starry sky.`,`${S}'s sleigh flew across the starry sky.`],
   ["The reindeer land softly on the roof.","The reindeer landed softly on the roof."],
   [`${S} climbs down the chimney with his big sack.`,`${S} climbed down the chimney with his big sack.`],
   fill,
   ["He puts the presents under the tree.","He put the presents under the tree."],
   snack,
   ["He goes back up the chimney and flies away: 'Merry Christmas to all, and to all a good night!'","He went back up the chimney and flew away: 'Merry Christmas to all, and to all a good night!'"]
  ];
}

/* ---------- Christmas morning ---------- */
const GIFTS = [
 {from:"Grandma", e:"🧣", n:"a hand-knitted scarf", fr:"une écharpe tricotée main",
  r:[["Oh, it's beautiful! Did you knit it yourself? Thank you!",1],["It's a bit ugly, no?",0],["I already have a scarf.",0]]},
 {from:"Santa", e:"🚲", n:"a new bike", fr:"un nouveau vélo",
  r:[["Wow! A bike! It's exactly what I wanted!",1],["Is that all?",0],["I wanted a red one.",0]]},
 {from:"your sister", e:"📚", n:"a book about London", fr:"un livre sur Londres",
  r:[["How thoughtful! You know I love London!",1],["A book? Boring!",0],["I don't read.",0]]},
 {from:"Secret Santa at work", e:"☕", n:"a funny mug", fr:"une tasse rigolote",
  r:[["Ha ha, I love it! It's perfect for my coffee at work!",1],["Who bought this?",0],["I don't drink coffee, sorry.",0]]},
 {from:"Dad", e:"🧦", n:"socks… again!", fr:"des chaussettes… encore !",
  r:[["Socks! Thanks, Dad, you can never have too many!",1],["Socks again? Seriously?",0],["I'll give them to the dog.",0]]},
 {from:"your best friend", e:"🎫", n:"two concert tickets", fr:"deux places de concert",
  r:[["No way! You shouldn't have! Let's go together!",1],["Only two?",0],["Are they expensive?",0]]}
];

/* ---------- Christmas dinner ---------- */
const DISHES = {
 us:[["🦃","roast turkey","la dinde rôtie","A big turkey roasted in the oven for hours, often with stuffing inside."],
     ["🍖","glazed ham","le jambon glacé","Ham covered with a sweet glaze of honey or brown sugar."],
     ["🥔","mashed potatoes","la purée","Potatoes boiled and mashed with lots of butter and milk."],
     ["🫗","gravy","la sauce","A hot brown sauce made with the meat juices. Pour it on the potatoes!"],
     ["🍞","stuffing","la farce","Bread, onions, celery and herbs, cooked in or next to the turkey."],
     ["🫘","green bean casserole","le gratin de haricots verts","Green beans with mushroom soup and crispy fried onions on top."],
     ["🍒","cranberry sauce","la sauce aux canneberges","A sweet and sour red sauce made with cranberries."],
     ["🥖","dinner rolls","les petits pains","Small soft bread rolls, served warm with butter."],
     ["🥧","pecan pie","la tarte aux noix de pécan","A very sweet pie with pecan nuts and syrup."],
     ["🥛","eggnog","le lait de poule","A creamy drink with milk, cream, eggs, sugar and nutmeg."]],
 uk:[["🦃","roast turkey","la dinde rôtie","The star of the table, carved by the host at the table."],
     ["🥔","roast potatoes","les pommes de terre rôties","Potatoes roasted in hot fat until they're golden and crispy."],
     ["🌭","pigs in blankets","saucisses au bacon","Little sausages wrapped in bacon. Everybody's favourite!"],
     ["🥬","Brussels sprouts","les choux de Bruxelles","Small green vegetables. People love them… or hate them!"],
     ["🥕","roast parsnips","les panais rôtis","Sweet root vegetables roasted with honey."],
     ["🫗","gravy","la sauce","A rich brown sauce. In Britain, there's gravy on everything!"],
     ["🍞","bread sauce","la sauce au pain","A traditional white sauce made with bread, milk and onion."],
     ["🧨","crackers","les crackers","Pull them before eating: BANG! A paper crown, a joke and a little toy."],
     ["🍮","Christmas pudding","le Christmas pudding","A dark, heavy fruit pudding, set on fire with brandy and served with brandy butter."],
     ["🥧","mince pies","les mince pies","Small pastries filled with dried fruit and spices."]],
 fr:[["🦪","oysters","les huîtres","Served raw on ice, with lemon or shallot vinegar."],
     ["🦆","foie gras","le foie gras","A rich duck or goose liver pâté, served on toast with onion chutney or fig jam."],
     ["🐟","smoked salmon","le saumon fumé","Often served with blinis, cream and lemon."],
     ["🐚","scallops","les coquilles Saint-Jacques","Pan-fried in butter or baked in their shells."],
     ["🐓","capon with chestnuts","le chapon aux marrons","A big tender chicken roasted with chestnuts."],
     ["🧀","the cheese platter","le plateau de fromages","Of course! Comté, Brie, Roquefort… with fresh bread."],
     ["🥗","green salad","la salade verte","A light salad served with the cheese."],
     ["🍾","champagne","le champagne","Sparkling wine from Champagne, for the toast."],
     ["🍷","red wine","le vin rouge","A good bottle of wine with the main course."],
     ["🪵","the Yule log","la bûche de Noël","A rolled cake in the shape of a log: chocolate, chestnut or ice cream."]]
};
const TOASTS = { us:"Let's raise a glass: to family, friends and a wonderful Christmas! Cheers!", uk:"Right, everyone, glasses up! To the cook! Cheers, and Happy Christmas!", fr:"Let's raise a glass of champagne! To us, and to a wonderful year! Santé! Cheers!" };

/* ---------- The day after ---------- */
const AFTER = {
 us:{ title:"🛍️ December 26th: returns and exchanges", text:"In the USA, the 26th is a normal working day. Many people go back to the shops to return or exchange gifts that are the wrong size… and eat turkey sandwiches!",
   fr:"Aux États-Unis, le 26 est un jour normal. Beaucoup vont rendre ou échanger des cadeaux.", other:"🧑🏾‍💼",
   turns:[["Hi! How can I help you?",["Hi, I'd like to exchange this sweater, please. It's too small.","Give me another sweater.","Sweater small. Change it."]],
          ["Sure. Do you have the receipt?",["Yes, here's the gift receipt.","Yes, I have it yesterday.","No receipt you."]],
          ["What size would you like?",["A large, please.","I would like big.","Large is me."]],
          ["Here you go! Anything else?",["No, that's all. Thank you, have a nice day!","No. Bye.","Yes, give me money."]]]},
 uk:{ title:"🚶 Boxing Day: a walk in the countryside", text:"In the UK, December 26th is Boxing Day, a public holiday. People go for long walks, watch football, eat leftovers and go to the Boxing Day sales.",
   fr:"Au Royaume-Uni, le 26 est le Boxing Day, un jour férié : promenades, football, restes et soldes.", other:"👴🏻",
   turns:[["Morning! Did you have a nice Christmas?",["Lovely, thanks! We ate far too much. How about you?","Yes, I have a nice Christmas.","Christmas is finish."]],
          ["Off for a Boxing Day walk?",["Yes, we need to walk off the Christmas pudding!","Yes, I walk yesterday.","No, I am walk."]],
          ["Are you going to the sales later?",["Maybe! I need to exchange a jumper that's too big.","I go sales tomorrow yesterday.","Sales is good, no?"]],
          ["Well, enjoy the rest of the holidays!",["You too! Happy New Year!","OK.","Me also enjoy."]]]},
 fr:{ title:"📞 December 26th: a call from an American friend", text:"In France, the 26th is a normal day (except in Alsace-Moselle, where it's a holiday). The family eats the leftovers… and calls friends abroad.",
   fr:"En France, le 26 est un jour normal (sauf en Alsace-Moselle). On mange les restes et on appelle les amis à l’étranger.", other:"👱🏻‍♀️",
   turns:[["Hi! So, how was your French Christmas?",["It was amazing! The réveillon lasted until one in the morning!","It is amazing, the réveillon last one hour.","Good. Bye."]],
          ["Wow! What did you eat?",["Oysters, foie gras, a capon with chestnuts and a delicious Yule log.","I eat many thing.","We have eaten yesterday oysters."]],
          ["Are you working today?",["Yes, in France the 26th is a normal working day.","Yes, I am work today.","No, I work."]],
          ["Well, have a great day! Talk soon!",["Thanks, you too! Speak soon!","Yes.","I have great day."]]]}
};

/* ---------- Culture: the Christmas clock ---------- */
const CLOCK = [
 ["24th · 6 pm","🍽️ Family dinner or a church service. The kids put on their Christmas pajamas.","🎶 Carols on the radio, last-minute wrapping, a drink at the pub.","🥂 The guests arrive for the réveillon. Champagne!"],
 ["24th · 9 pm","🍪 The kids leave milk and cookies and go to bed (excited!).","🥧 The kids leave a mince pie and a sherry, hang their stockings and go to bed.","🦪 The réveillon dinner: oysters, foie gras, smoked salmon…"],
 ["24th · midnight","⛪ Midnight Mass for some. 🎅 Santa is on his way!","⛪ Midnight Mass for some. 🎅 Father Christmas is on his way!","🎁 In many families, the children open their presents now!"],
 ["25th · 6.30 am","⏰ The kids wake up and run to the tree! Stockings and presents!","⏰ Stockings first (sometimes in bed!), then presents under the tree.","😴 Everybody is asleep after the réveillon… (some open presents now)."],
 ["25th · 1 pm","🥞 A Christmas brunch, playing with new toys, calling family.","🦃 Christmas LUNCH: turkey, crackers and paper crowns!","🍽️ The family lunch: capon, cheese, the bûche… again!"],
 ["25th · 3 pm","🏀 Basketball and football games on TV, preparing dinner.","📺 The King's Speech on TV. Then a walk or a nap.","🚶 A walk, a nap or board games."],
 ["25th · 6 pm","🦃 Christmas DINNER: turkey or ham… and pies!","🎬 A Christmas film on the sofa with turkey sandwiches.","🥪 Leftovers and a quiet evening."],
 ["26th","💼 Back to work for most people. Returns and exchanges at the mall.","📦 Boxing Day: a public holiday! Sales, football, long walks.","💼 A normal working day (a holiday in Alsace-Moselle)."]
];

/* =========================================================
   LIVE GAMES (to play together in class) — data
   ========================================================= */
const QUIZ_SHOW = [
 { cat:"📚 Words", qs:[
   ["What is 'un sapin' in English?","a (Christmas) tree / a fir tree"],["What's the British word for 'ornament'?","a bauble"],
   ["Name three things you put on a Christmas tree.","e.g. lights, baubles, tinsel, a star, an angel…"],["What is 'le gui' in English?","mistletoe"],
   ["What's the difference between a chimney and a fireplace?","The chimney is the pipe on the roof; the fireplace is where you make the fire inside."]]},
 { cat:"🌍 Traditions", qs:[
   ["When do American children open their presents?","on the morning of December 25th"],["What is Boxing Day?","December 26th, a public holiday in the UK"],
   ["What do you find in a Christmas cracker?","a paper crown, a joke and a small toy"],["What is the réveillon?","the big French dinner on the evening of December 24th"],
   ["What happens at 3 pm on December 25th in the UK?","the King's Speech on TV"]]},
 { cat:"🍽️ Food", qs:[
   ["What is the American Christmas drink made with milk, eggs and nutmeg?","eggnog"],["What are 'pigs in blankets'?","little sausages wrapped in bacon"],
   ["Name a typical American Christmas pie.","pecan pie, pumpkin pie or apple pie"],["What is 'la bûche de Noël' in English?","the Yule log"],
   ["What do British people pour on the Christmas pudding before setting it on fire?","brandy"]]},
 { cat:"✏️ Grammar", qs:[
   ["Past simple of 'eat'?","ate"],["At, on or in: ___ Christmas Day?","on"],
   ["Correct the mistake: 'I will to bring a cake.'","I will bring a cake."],["Many or much: How ___ presents did you get?","many"],
   ["Superlative of 'good'?","the best"]]},
 { cat:"🎅 Santa", qs:[
   ["Where does Santa live?","at the North Pole"],["What pulls Santa's sleigh?","reindeer"],
   ["What do we call Santa's little helpers?","elves (one elf)"],["What's the name of the reindeer with a red nose?","Rudolph"],
   ["How does Santa get into the house?","He comes down the chimney."]]}
];

const TABOO = [
 ["Santa Claus",["beard","red","presents","North Pole"]],["reindeer",["Santa","animal","Rudolph","sleigh"]],["chimney",["roof","Santa","smoke","fireplace"]],
 ["stocking",["sock","fireplace","hang","small"]],["Christmas tree",["decorate","green","star","lights"]],["snowman",["snow","carrot","cold","build"]],
 ["mistletoe",["kiss","plant","hang","green"]],["turkey",["bird","eat","Thanksgiving","roast"]],["wrapping paper",["present","cover","paper","gift"]],
 ["Yule log",["cake","chocolate","French","wood"]],["carol",["song","sing","church","Christmas"]],["elf",["Santa","helper","small","toys"]],
 ["advent calendar",["December","24","chocolate","doors"]],["cracker",["British","pull","bang","crown"]],["gingerbread",["cookie","house","ginger","man"]],
 ["New Year's Eve",["December","midnight","party","fireworks"]],["ugly sweater",["jumper","wear","funny","Christmas"]],["leftovers",["food","eat","next day","fridge"]],
 ["Secret Santa",["gift","work","colleague","secret"]],["sleigh",["Santa","snow","reindeer","fly"]],["champagne",["drink","bubbles","France","bottle"]],
 ["oysters",["sea","shell","raw","eat"]],["candle",["light","fire","wax","table"]],["present",["gift","give","wrap","box"]]
];

const WOULD_RATHER = [
 ["spend Christmas on a beach 🏖️","spend Christmas in the snow ❄️"],["open your presents on the 24th","open your presents on the 25th"],
 ["eat Christmas pudding 🍮","eat a Yule log 🪵"],["give presents 🎁","receive presents 🎁"],["host Christmas dinner","be a guest"],
 ["wear an ugly sweater all day","wear a paper crown all day"],["have a real tree 🌲","have an artificial tree"],
 ["sing carols in the street 🎶","dance at a Christmas party 💃"],["get one big present","get ten small presents"],
 ["be Santa for a day 🎅","be an elf for a day 🧝"],["eat oysters 🦪","eat pigs in blankets 🌭"],
 ["have Christmas with 30 people","have Christmas with 3 people"],["watch a Christmas film 🎬","play board games 🎲"],
 ["go to a Christmas market","go ice skating ⛸️"],["receive socks 🧦","receive a gift card 💳"],["spend Christmas in New York 🗽","spend Christmas in London 💂"]
];

const MYSTERY_GIFTS = [
 ["🧸","a teddy bear"],["🚲","a bike"],["🧣","a scarf"],["📱","a smartphone"],["📚","a book"],["🍫","a box of chocolates"],
 ["🎲","a board game"],["🌸","perfume"],["🧦","socks"],["⌚","a watch"],["🎸","a guitar"],["🧩","a jigsaw puzzle"],
 ["☕","a mug"],["🎧","headphones"],["🪴","a plant"],["📖","a cookbook"],["🎮","a video game"],["🕯️","a scented candle"]
];
const GIFT_QUESTIONS = ["Is it big or small?","Is it made of wood / metal / wool / plastic?","Can you eat it?","Can you wear it?","Is it for children?","Does it need batteries?","Can you use it in the kitchen?","Is it expensive?","Can you play with it?","Is it electronic?","Do you use it every day?","Is it soft?"];

const TWO_TRUTHS = [
 ["Christmas pudding is often set on fire.","In the UK, Christmas lunch is usually on the 24th.","Boxing Day is on December 26th.",1],
 ["The French réveillon is on the evening of the 24th.","Santa's sleigh is pulled by horses.","Mistletoe is a plant.",1],
 ["'White Christmas' was sung by Bing Crosby.","Eggnog contains eggs.","The King's Speech is at midnight.",2],
 ["Advent calendars usually have 31 doors.","Rudolph has a red nose.","Candy canes are red and white.",0],
 ["In the USA, December 26th is a public holiday.","American children leave milk and cookies for Santa.","Many Americans decorate their houses with outdoor lights.",0],
 ["The Strasbourg Christmas market started in 1570.","A 'bauble' is a British word.","French children traditionally put their socks by the fireplace.",2]
];

const MINUTE_TOPICS = ["My perfect Christmas Day","The best present I ever received","Christmas food in my family","A Christmas memory from my childhood","Christmas in France vs Christmas in the USA","My favourite Christmas film or song","How to decorate a Christmas tree","My New Year's resolutions","Christmas shopping: love it or hate it?","The worst present ever","If I were Santa for one day…","How I usually spend December 24th"];

const WHEEL_SEGMENTS = [
 {name:"Traditions", color:"#b3202c", src:()=>DISCUSS[0].qs.map(q=>q[0])},
 {name:"Food", color:"#1f7a58", src:()=>DISCUSS[1].qs.map(q=>q[0])},
 {name:"Presents", color:"#d4a73c", src:()=>DISCUSS[2].qs.map(q=>q[0])},
 {name:"Memories", color:"#1d3a8a", src:()=>DISCUSS[3].qs.map(q=>q[0])},
 {name:"Cultures", color:"#6a1b4d", src:()=>DISCUSS[4].qs.map(q=>q[0])},
 {name:"Plans", color:"#145a6b", src:()=>DISCUSS[5].qs.map(q=>q[0])},
 {name:"Hosting", color:"#7a1022", src:()=>DISCUSS[6].qs.map(q=>q[0])},
 {name:"Would you rather", color:"#8a5a00", src:()=>WOULD_RATHER.map(w=>`Would you rather ${w[0]} or ${w[1]}?`)}
];

/* speaking dice: one set of prompts per grammar unit (teacher + learner) */
const SPEAK_DICE = {
 g1:["Describe what your family usually does on December 24th.","How often do you send Christmas cards?","What does your mother or father always cook at Christmas?","What do you never do at Christmas?","Ask your teacher 3 questions with 'Do you…?' about Christmas.","Describe a Christmas tradition in your town."],
 g2:["When do you put up your tree? Use in / on / at.","What do you do on Christmas morning?","What do you do at midnight on the 24th?","What's the weather like in December where you live?","What do you do on New Year's Eve?","What do you do at Christmas that you never do in summer?"],
 g3:["Tell me about last Christmas.","What did you eat last Christmas?","What did you get for Christmas last year?","Where did you spend Christmas when you were a child?","Did you believe in Santa? Until when?","What did you do yesterday?"],
 g4:["What are you going to do this Christmas?","Offer to help your teacher with 'I'll…'.","Make a prediction about next Christmas.","What are you going to cook or eat?","Make two promises for the New Year with 'I will…'.","Who are you seeing on the 24th? (present continuous)"],
 g5:["Invite your teacher to your Christmas dinner.","Accept an invitation politely.","Decline an invitation politely and give a reason.","Offer to bring something.","Ask someone to pass you something at the table.","Thank your host for inviting you."],
 g6:["How many people come to your Christmas dinner?","How much money do you spend on presents?","Is there any snow where you live in December?","Describe your fridge on December 26th (some / any / a lot of).","Offer your guest some food and drinks.","How many decorations do you have?"],
 g7:["Compare a French Christmas and an American Christmas.","What's the best Christmas present you've ever received?","Compare a real tree and an artificial tree.","Which is more fun: the 24th or the 25th? Why?","What's the worst Christmas food for you?","Compare Christmas today and Christmas when you were a child."],
 g8:["Have you ever spent Christmas abroad?","Have you ever eaten oysters, foie gras or eggnog?","What have you already prepared for Christmas?","What haven't you done yet?","Ask your teacher 3 'Have you ever…?' questions.","Have you ever received a strange present?"]
};

/* =========================================================
   🇦🇺 THE AUSTRALIAN HOME — added to every section
   ========================================================= */
HOMES.au = { key:"au", flag:"🇦🇺", country:"an Australian home", family:"The Taylor family", city:"Sydney, Australia", house:"🏖️",
  host:{name:"Chloe", av:"👩🏼"}, partner:{name:"Josh", av:"👨🏻"}, kids:[{name:"Ruby", av:"👧🏼"},{name:"Jack", av:"👦🏻"}], grandma:{name:"Nan Pat", av:"👵🏻"},
  guest:{name:"Antoine", av:"🧑🏻"}, cur:"A$", santa:"Santa", sweater:"Christmas jumper", cookies:"biscuits",
  inv:{event:"Christmas lunch", subject:"Aussie Christmas lunch at ours! 🦐☀️", when:"on Friday 25th December at 12 noon", whenShort:"on the 25th at 12", place:"our house in Sydney",
       extra:"We're having a barbie (a barbecue) in the backyard and a swim at the beach in the afternoon. Bring your swimmers and some sunscreen!", extraShort:"BBQ + beach! Bring your swimmers 🩱☀️"},
  welcome:"G'day and welcome to Sydney! The Taylors live in a bungalow ten minutes from the beach. In Australia, Christmas is in summer: it's 28°C today! There's a Christmas tree in the lounge room, a barbie in the backyard and lots of prawns in the fridge.",
  welcomeFr:"Bienvenue à Sydney ! Les Taylor vivent dans une maison de plain-pied à dix minutes de la plage. En Australie, Noël tombe en été : il fait 28 °C aujourd’hui !"};

Object.assign(GLOSS, { "barbie":"le barbecue (AU)", "swimmers":"maillot de bain (AU)", "sunscreen":"crème solaire", "backyard":"le jardin (derrière la maison)" });

/* key phrases: a note for Australia in each of the 10 steps */
["Australians say <b>Merry Christmas</b>. Invitations are relaxed: <i>“Come over for Christmas lunch, it's BYO!”</i> (BYO = bring your own drinks).",
 "It's summer! People shop in air-conditioned <b>shopping centres</b>. In Melbourne, families queue to see the famous <b>Myer Christmas windows</b> (since 1956).",
 "Many families have a real <b>pine tree</b> or an artificial one. Some decorate with <b>Christmas bush</b>, a native plant with little red flowers.",
 "Aussies bake <b>rum balls</b>, <b>shortbread</b> and <b>White Christmas</b> (a no-bake slice). On TV: <b>Carols by Candlelight</b>.",
 "On the 24th, thousands of people sing at <b>Carols by Candlelight</b>, outside, with a candle in their hand. The most famous one is in Melbourne (since 1938).",
 "Santa comes in the middle of a <b>hot summer night</b>. Kids leave biscuits, a cold drink and carrots for the reindeer.",
 "Presents on the <b>morning of the 25th</b>. Very often: a new cricket bat, a boogie board or pool toys!",
 "Christmas <b>lunch</b>, often outside: <b>prawns</b>, oysters, <b>ham</b>, salads, a <b>barbie</b>, and <b>pavlova</b> for dessert.",
 "<b>Boxing Day</b> is a public holiday: the <b>Boxing Day Test</b> (cricket) in Melbourne, the <b>Sydney to Hobart</b> yacht race, the sales… and the beach.",
 "A quick text is fine: <i>“Thanks heaps for a ripper Christmas, mate!”</i> (thanks heaps = thank you so much)."
].forEach((n, i) => { if (JOURNEY[i]) JOURNEY[i].notes.au = n; });

/* ---------- Shopping ---------- */
SHOP_PLACES.au = { title:"☀️ Christmas shopping… in the sunshine!", bg:"summer",
  intro:"In Australia, December is the start of summer and the school holidays! Families buy a real pine tree at a Christmas tree farm or a roadside stall, or they put up an artificial one. In Melbourne, crowds queue to see the famous Myer Christmas windows on Bourke Street, a tradition since 1956.",
  fr:"En Australie, décembre, c’est le début de l’été et des grandes vacances ! On achète un vrai pin dans une ferme ou au bord de la route, ou on installe un sapin artificiel.",
  spots:[["🌲","The pine trees","Real Christmas trees in Australia are usually pine trees. At a 'choose and cut' farm, you pick your tree and cut it yourself."],
         ["🧴","Sunscreen and a hat","It's 30°C! Before you go out, put on sunscreen, a hat and your sunnies (sunglasses). Slip, slop, slap!"],
         ["🍦","An icy pole","An icy pole is an ice lolly (UK) or a popsicle (US). Perfect when you're choosing a tree in the heat!"],
         ["🎅","Santa at the shopping centre","Kids take a photo with Santa in the air-conditioned shopping centre. Sometimes he wears shorts!"],
         ["🌺","Christmas bush","A native Australian plant. Its little flowers turn red in December, so people put it in a vase as a decoration."],
         ["🛻","The ute","You put the tree in the back of the ute (a small pick-up truck) and drive home. Very Aussie!"]],
  links:[["🔎 Photos: Myer Christmas windows, Melbourne","https://www.google.com/search?tbm=isch&q=myer+christmas+windows+melbourne"],
         ["🔎 Photos: Christmas at Bondi Beach","https://www.google.com/search?tbm=isch&q=bondi+beach+christmas+day"],
         ["🔎 Photos: NSW Christmas bush","https://www.google.com/search?tbm=isch&q=nsw+christmas+bush"]]};
TREES[0].h.au = "1.8 m"; TREES[0].p.au = "A$95";
TREES[1].h.au = "2.4 m"; TREES[1].p.au = "A$140";
TREES[2].h.au = "1.2 m"; TREES[2].p.au = "A$55";

/* ---------- Music ---------- */
SONGS.au = [
 ["How to Make Gravy","Paul Kelly","1996","A man writes to his brother from prison: he will miss Christmas with the family. Fans call December 21st 'Gravy Day'!"],
 ["White Wine in the Sun","Tim Minchin","2009","A funny and very touching song about a hot Australian Christmas with the family."],
 ["Aussie Jingle Bells","Colin Buchanan","Kids' favourite","'Dashing through the bush in a rusty Holden ute…': the Australian words for 'Jingle Bells'."],
 ["Go Santa Go","The Wiggles","1996","The Wiggles are a famous Australian children's band. Kids dance to this every December."],
 ["Santa Wear Your Shorts","Hi-5","2001","A children's song: it's far too hot for a big red suit!"]
];

/* ---------- Christmas Eve ---------- */
EVE_PLACES.au = [
 {icon:"🏠", name:"The Taylors' house", bg:"night-in", chars:[["👧🏼","Mum, can we leave Santa a cold drink? It's so hot tonight!"],["👩🏼","Good idea! And some biscuits. Don't forget the carrots for the reindeer."],["👦🏻","Maybe kangaroos pull his sleigh in Australia!"]],
  text:"On Christmas Eve, Aussie kids hang their stockings and leave biscuits (or a piece of Christmas cake) and a cold drink for Santa, with carrots for the reindeer. Some funny Aussie songs say that six white kangaroos pull Santa's sleigh over Australia!",
  fr:"Le 24, les enfants australiens accrochent leur chaussette et laissent des biscuits et une boisson fraîche au Père Noël, et des carottes pour les rennes."},
 {icon:"🕯️", name:"Carols by Candlelight", bg:"night-out", chars:[["👵🏻","I've been coming to the carols since I was a little girl!"],["👨🏻","Grab a candle, Ruby, it's starting!"],["👧🏼","Can we sing 'Aussie Jingle Bells'?"]],
  text:"On Christmas Eve, thousands of people sit outside on picnic blankets for Carols by Candlelight. Everybody holds a candle and sings. The most famous one is at the Sidney Myer Music Bowl in Melbourne: it started in 1938 and it's on TV all over Australia. Some families also go to a church service or to midnight Mass.",
  fr:"Le 24, des milliers de personnes s’installent dehors pour les Carols by Candlelight : chacun tient une bougie et chante. Le plus célèbre a lieu à Melbourne depuis 1938."},
 {icon:"🦐", name:"The fish market", bg:"fish", chars:[["🧑🏻‍🍳","Two kilos of king prawns? No worries!"],["👨🏻","And a dozen oysters, please, mate!"],["👦🏻","Dad, look at that giant lobster!"]],
  text:"Seafood is the star of an Aussie Christmas. Just before Christmas, the Sydney Fish Market stays open day and night for its famous 36-hour 'Seafood Marathon'. Thousands of people queue for prawns, oysters and lobster for Christmas lunch.",
  fr:"Juste avant Noël, le marché aux poissons de Sydney reste ouvert 36 heures d’affilée : on fait la queue pour les crevettes, les huîtres et la langouste."}
];

/* ---------- Christmas dinner (lunch!) ---------- */
DISHES.au = [
 ["🦐","prawns","les crevettes","Cold king prawns: you peel them with your fingers and eat them with seafood sauce. The star of the table!"],
 ["🦪","oysters","les huîtres","Fresh oysters with lemon, served on ice."],
 ["🍖","glazed ham","le jambon glacé","A whole leg of ham, glazed with honey and mustard. You eat it for days!"],
 ["🦃","roast turkey","la dinde rôtie","Some families still roast a turkey… even when it's 35°C outside!"],
 ["🌭","the barbie","le barbecue","Sausages, steaks and seafood cooked on the barbecue in the backyard."],
 ["🥗","salads","les salades","Potato salad, coleslaw and green salads: perfect in the heat."],
 ["🧨","crackers","les crackers","Pull them before eating: BANG! A paper crown, a joke and a little toy."],
 ["🍰","pavlova","la pavlova","A big meringue cake with cream and fresh fruit: strawberries, kiwi fruit and passionfruit. Australia and New Zealand both say they invented it!"],
 ["🍮","Christmas pudding","le Christmas pudding","Plum pudding with custard or brandy butter: a British tradition."],
 ["🥭","mangoes and cherries","les mangues et les cerises","The fruits of an Aussie summer Christmas: sweet, cold and juicy."]
];
TOASTS.au = "Righto, everyone, glasses up! To family, to friends and to the sunshine! Cheers, and Merry Christmas!";

/* ---------- The day after ---------- */
AFTER.au = { title:"🏏 Boxing Day: cricket, boats and the beach",
  text:"In Australia, December 26th is Boxing Day, a public holiday (in South Australia, it's called Proclamation Day). Many people watch the Boxing Day Test (cricket) at the MCG in Melbourne, the Sydney to Hobart yacht race leaves Sydney Harbour, and others go to the sales… or to the beach!",
  fr:"En Australie, le 26 est le Boxing Day, un jour férié : match de cricket à Melbourne, départ de la course de voiliers Sydney-Hobart, soldes… ou plage !", other:"🧔🏽",
  turns:[["G'day! Did you have a good Christmas?",["It was great, thanks! We had prawns and a swim at the beach. How about you?","Yes, I have a good Christmas.","Christmas is finish, no?"]],
         ["Are you watching the cricket today?",["Yes! The Boxing Day Test is on TV all day.","Yes, I watch it yesterday.","Cricket is watch me."]],
         ["Are you going to watch the boats leave for Hobart?",["Maybe! The race starts at one o'clock in the harbour.","I go boats tomorrow yesterday.","Boats is good, no?"]],
         ["Well, enjoy the rest of the holidays, mate!",["Thanks, you too! Happy New Year!","OK.","Me also enjoy."]]]};

/* ---------- Culture: clock, passport, summaries, quiz ---------- */
[["🕯️ Carols by Candlelight in the park (or on TV), with a picnic. It's still light outside!"],
 ["🥤 The kids leave biscuits and a cold drink for Santa, carrots for the reindeer, and go to bed. It's still warm!"],
 ["⛪ Midnight Mass for some. 🎅 Santa is on his way… on a hot summer night!"],
 ["⏰ Stockings and presents! Dad blows up the new pool toys."],
 ["🦐 Christmas LUNCH: prawns, ham, salads and pavlova. Crackers and paper crowns!"],
 ["🏖️ A swim at the beach or in the pool, then backyard cricket."],
 ["😴 A nap in front of the fan… then ham sandwiches for dinner."],
 ["🏏 Boxing Day (public holiday): the cricket, the Sydney to Hobart race, the sales."]
].forEach((t, i) => CLOCK[i].push(t[0]));

[["Santa Claus (Santa)"],["the morning of the 25th"],["under the tree + stockings (at the end of the bed)"],
 ["biscuits and a cold drink (+ carrots for the reindeer)"],["Christmas lunch, on the 25th (often outside)"],
 ["seafood (prawns, oysters), glazed ham, turkey, a barbecue"],["pavlova, trifle, Christmas pudding, mangoes and cherries"],
 ["cold drinks, beer, sparkling wine"],["Carols by Candlelight, the beach, backyard cricket"],
 ["Boxing Day (public holiday): cricket and the Sydney to Hobart yacht race"],["Merry Christmas! (and G'day, mate!)"]
].forEach((t, i) => COMPARE[i].push(t[0]));

COUNTRIES.push({ cls:"c-au", flag:"🇦🇺", name:"Australia", sub:"Christmas in summer!",
  points:["Christmas is in <b>summer</b>, during the long school holidays. It can be 30°C or more!",
    "On Christmas Eve, people sing at <b>Carols by Candlelight</b>, outside, with candles.",
    "Children leave biscuits and a <b>cold drink</b> for <b>Santa</b>, and carrots for the reindeer.",
    "Presents and stockings are opened on the <b>morning of the 25th</b>.",
    "Christmas <b>lunch</b>: <b>prawns</b>, oysters, ham, salads, a <b>barbie</b>… and <b>pavlova</b>. Then the beach or <b>backyard cricket</b>!",
    "The 26th is <b>Boxing Day</b>, a public holiday: cricket, the <b>Sydney to Hobart</b> yacht race and the sales."]});

CULTURE_QUIZ.push(
  ["Christmas is in summer, and many families go to the beach on the 25th.","Australia 🇦🇺"],
  ["Thousands of people sing outside with candles at Carols by Candlelight.","Australia 🇦🇺"],
  ["Cold prawns and pavlova are typical at Christmas lunch.","Australia 🇦🇺"],
  ["The Boxing Day Test (cricket) starts on December 26th in Melbourne.","Australia 🇦🇺"]);

/* ---------- Vocabulary: a new category ---------- */
VOCAB.push({ id:"aussie", name:"🦘 Aussie Christmas", intro:"Words you will hear at Christmas in Australia. Aussies love short words!", words:[
  ["👋","G'day!","Bonjour !","a friendly Australian 'hello'","G'day, mate! Merry Christmas!","AU"],
  ["🧑‍🤝‍🧑","a mate","un ami, un pote","a friend","I'm spending Christmas with my mates.","AU"],
  ["🍖","a barbie","un barbecue","a barbecue","Let's put some prawns on the barbie!","AU"],
  ["🦐","prawns","les crevettes","sea animals with a shell; in the US: shrimp","We eat cold prawns at Christmas.","AU / UK"],
  ["🧊","an esky","une glacière","a box to keep drinks and food cold","Put the drinks in the esky.","AU"],
  ["🩱","swimmers (cossie)","un maillot de bain","clothes for swimming","Don't forget your swimmers!","AU"],
  ["🩴","thongs","des tongs","flip-flops (not underwear!)","I wear thongs to the beach.","AU"],
  ["🕶️","sunnies","des lunettes de soleil","sunglasses","Where are my sunnies?","AU"],
  ["🧴","sunscreen","la crème solaire","a cream that protects your skin from the sun","Put on some sunscreen before the beach.","AU"],
  ["🛻","a ute","un pick-up","a small truck with an open back","We put the tree in the back of the ute.","AU"],
  ["🍦","an icy pole","un esquimau, une glace à l’eau","a frozen sweet on a stick (UK: ice lolly; US: popsicle)","Can I have an icy pole, Mum?","AU"],
  ["🍰","a pav","une pavlova","short for 'pavlova', a meringue cake with cream and fruit","Nan made a huge pav for Christmas.","AU"],
  ["🏏","backyard cricket","le cricket dans le jardin","a family game of cricket at home","After lunch, we play backyard cricket.","AU"],
  ["🌅","this arvo","cet après-midi","this afternoon","We're going to the beach this arvo.","AU"],
  ["👍","No worries!","Pas de souci !","It's OK! / You're welcome!","Thanks for the present! – No worries!","AU"]
]});

/* ---------- Games ---------- */
SORT_FOODS["🇦🇺 Australia"] = ["pavlova","king prawns","a barbie in the backyard","mangoes and cherries","rum balls","White Christmas slice"];
TRUE_FALSE.push(["In Australia, Christmas is in winter.",false],["Carols by Candlelight is an Australian Christmas Eve tradition.",true],["In Australian English, 'thongs' are flip-flops.",true],["Australians never eat seafood at Christmas.",false]);
QUIZ_SHOW.push({ cat:"🦘 Australia", qs:[
  ["What season is it in Australia at Christmas?","summer!"],["What is a 'barbie' in Australia?","a barbecue"],
  ["What's the Aussie Christmas dessert made with meringue, cream and fruit?","pavlova"],["What sport do Australians watch on Boxing Day?","cricket (the Boxing Day Test)"],
  ["What are 'thongs' in Australian English?","flip-flops"]]});
TABOO.push(["pavlova",["meringue","cream","fruit","dessert"]],["beach",["sand","sea","swim","summer"]],["barbecue",["grill","sausages","outside","cook"]]);
WOULD_RATHER.push(["have a barbecue on the beach 🦐","have a roast by the fire 🔥"],["spend Christmas in Sydney 🦘","spend Christmas in Paris 🗼"]);
TWO_TRUTHS.push(["In Australia, Christmas is in summer.","Australians often eat prawns at Christmas.","In Australia, Boxing Day is a normal working day.",2]);
MINUTE_TOPICS.push("Christmas in summer: would you like it?","My dream Christmas in Australia");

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
  return String(s).toLowerCase().replace(/[’‘`]/g, "'").replace(/[“”]/g, '"')
    .replace(/[.,!?;:"]/g, "").replace(/\s+/g, " ").trim();
}
function matches(input, answers) { const n = norm(input); return answers.split("|").some(a => norm(a) === n); }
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
const STORE = "speakeasy-christmas-a2z-v1";
let state = { ex: {}, stars: {}, advent: {}, survey: {}, comments: "", name: "", home: null, chap: 0, chapDone: {}, passport: {}, mute: false };
try { const s = JSON.parse(localStorage.getItem(STORE)); if (s) state = Object.assign(state, s); } catch (e) { }
function save() { try { localStorage.setItem(STORE, JSON.stringify(state)); } catch (e) { } updateStats(); }

/* ---------- speech (US / UK, English voices only, never autoplay) ---------- */
let VOICES = [];
function loadVoices() { if ("speechSynthesis" in window) VOICES = speechSynthesis.getVoices(); }
if ("speechSynthesis" in window) { loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; }
function pickVoice(lang) {
  if (!VOICES.length) loadVoices();
  const L = v => (v.lang || "").replace("_", "-").toLowerCase();
  const want = lang.toLowerCase();
  let list = VOICES.filter(v => L(v) === want);
  if (!list.length) list = VOICES.filter(v => L(v).startsWith(want.slice(0, 2)) && L(v).includes(want.slice(3)));
  if (!list.length) list = VOICES.filter(v => L(v).startsWith("en"));
  const pref = want === "en-gb" ? /daniel|serena|kate|arthur|google uk|libby|sonia|ryan|martha/i : want === "en-au" ? /karen|lee|natasha|william|catherine|annette|australia/i : /samantha|alex|allison|ava|google us|aria|jenny|guy|zira|david/i;
  return list.find(v => pref.test(v.name)) || list[0] || null;
}
function speak(text, opts = {}) {
  if (!("speechSynthesis" in window)) { toast("Audio is not available on this browser."); return; }
  const clean = stripTags(text).replace(/[\u{1F000}-\u{1FFFF}\u{2600}-\u{27BF}\u{FE0F}]/gu, "").replace(/\s+/g, " ").trim();
  if (!opts.queue) speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(clean);
  const lang = $("#accentSel").value;
  u.lang = lang;
  const v = pickVoice(lang);
  if (v) u.voice = v;
  u.rate = parseFloat($("#rateSel").value) * (opts.rate || 1);
  u.pitch = opts.pitch || 1;
  if (opts.onend) u.onend = opts.onend;
  speechSynthesis.speak(u);
  return u;
}
function sayBtn(text, opts) { const b = el("button", { class: "say", title: "Listen", type: "button" }, "🔊"); b.addEventListener("click", e => { e.stopPropagation(); speak(text, opts); }); return b; }

/* ---------- global toggles ---------- */
function applyFr() { document.body.classList.toggle("no-fr", !$("#frToggle").checked); }
$("#frToggle").addEventListener("change", applyFr);
$("#snowToggle").addEventListener("change", () => document.body.classList.toggle("no-snow", !$("#snowToggle").checked));
$("#muteToggle").addEventListener("change", () => { state.mute = !$("#muteToggle").checked; save(); });
$("#accentSel").addEventListener("change", () => { const v = $("#accentSel").value; toast(v === "en-GB" ? "🇬🇧 British accent selected" : v === "en-AU" ? "🇦🇺 Australian accent selected (if your device has an Australian voice)" : "🇺🇸 American accent selected"); });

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
const TOTAL_EX = GRAMMAR.length * 4 + 1;
const TOTAL_GAMES = 17;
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
  const pct = Math.min(100, Math.round((done + played + chaptersDoneCount()) / (TOTAL_EX + TOTAL_GAMES + 10) * 100));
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
   1. JOURNEY
   ========================================================= */
function renderJourney() {
  const tl = $("#timeline");
  JOURNEY.forEach((s, i) => {
    const step = el("div", { class: "step" + (i === 0 ? " open" : "") });
    step.appendChild(el("div", { class: "step-dot" }, s.icon));
    const card = el("div", { class: "step-card" });
    const head = el("div", { class: "step-head" }, `<div><small>Step ${i + 1} · ${s.when}</small><h3>${s.title}</h3></div><span class="chev">▼</span>`);
    head.addEventListener("click", () => step.classList.toggle("open"));
    const body = el("div", { class: "step-body" });
    const lead = el("p", { class: "lead" }, s.lead + " ");
    lead.appendChild(sayBtn(s.lead));
    body.appendChild(lead);
    body.appendChild(el("p", { class: "fr" }, s.fr));
    const ul = el("ul", { class: "phr-list" });
    s.phrases.forEach(p => { const li = el("li"); li.appendChild(sayBtn(p[0])); li.appendChild(el("div", {}, `<b>${p[0]}</b><span class="fr">${p[1]}</span>`)); ul.appendChild(li); });
    body.appendChild(ul);
    const flags = el("div", { class: "flags" });
    [["🇺🇸", "us"], ["🇬🇧", "uk"], ["🇫🇷", "fr"], ["🇦🇺", "au"]].forEach(([f, k]) => flags.appendChild(el("div", { class: "flag-note" }, `${f} ${s.notes[k]}`)));
    body.appendChild(flags);
    card.append(head, body); step.appendChild(card); tl.appendChild(step);
  });
}

/* =========================================================
   2. VOCABULARY
   ========================================================= */
let vocabMode = "list", flashIdx = 0, flashList = [];
function renderVocabSelect() {
  const sel = $("#vocabCat");
  sel.appendChild(el("option", { value: "all" }, "🌟 All categories"));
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
  $("#fFrFirst").addEventListener("change", showFlash);
  const t = $("#ukUsTable");
  t.appendChild(el("div", { class: "ukus-item" }, "<b>🇺🇸 American</b><b>🇬🇧 British</b>"));
  UK_US.forEach(([us, uk]) => t.appendChild(el("div", { class: "ukus-item" }, `<span>${us}</span><span>${uk}</span>`)));
}
function currentWords() {
  const id = $("#vocabCat").value, q = norm($("#vocabSearch").value);
  let words = id === "all" ? VOCAB.flatMap(c => c.words) : VOCAB.find(c => c.id === id).words;
  if (q) words = VOCAB.flatMap(c => c.words).filter(w => norm(w[1]).includes(q) || norm(w[2]).includes(q));
  return words;
}
function renderVocab() {
  const id = $("#vocabCat").value;
  const cat = VOCAB.find(c => c.id === id);
  $("#catIntro").textContent = $("#vocabSearch").value ? "Search results" : (cat ? cat.intro : "All the Christmas words in one place!");
  const words = currentWords();
  $("#vocabList").classList.toggle("hidden", vocabMode !== "list");
  $("#flashArea").classList.toggle("hidden", vocabMode !== "cards");
  if (vocabMode === "list") {
    const list = $("#vocabList"); list.innerHTML = "";
    words.forEach(w => {
      const c = el("div", { class: "vcard" });
      if (w[5]) c.appendChild(el("span", { class: "vtag" }, w[5]));
      const top = el("div", { class: "vtop" }, `<span class="vicon">${w[0]}</span><div><div class="vword">${w[1]}</div><div class="vfr fr">${w[2]}</div></div>`);
      const b = sayBtn(w[1]); b.style.marginLeft = "auto"; top.appendChild(b);
      c.appendChild(top);
      c.appendChild(el("div", { class: "vdef" }, w[3]));
      const ex = el("div", { class: "vex" }); ex.appendChild(sayBtn(w[4])); ex.appendChild(el("i", {}, w[4])); c.appendChild(ex);
      list.appendChild(c);
    });
    if (!words.length) list.innerHTML = "<p class='center'>No word found. Try another search!</p>";
  } else { flashList = shuffle(words); flashIdx = 0; showFlash(); }
}
function showFlash() {
  const w = flashList[flashIdx]; if (!w) return;
  $("#flashcard").classList.remove("flipped");
  const frFirst = $("#fFrFirst").checked;
  setTimeout(() => {
    $("#fIcon").textContent = w[0];
    $("#fFront").textContent = frFirst ? w[2] : w[1];
    $("#fWord").textContent = frFirst ? w[1] : w[2];
    $("#fFr").textContent = frFirst ? "" : "";
    $("#fDef").textContent = w[3];
    $("#fEx").textContent = "“" + w[4] + "”";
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
    if (good === total) { confetti(30); toast("🌟 Perfect! " + good + "/" + total); }
    else toast("✅ Exercise finished: " + good + "/" + total);
  }
}
function refreshScore(id, total, box) {
  const s = state.ex[id]; const good = s ? Object.values(s.res).filter(Boolean).length : 0;
  const n = s ? Object.keys(s.res).length : 0;
  $(".ex-score", box).textContent = `Score: ${good} / ${total}` + (n && n < total ? ` · ${total - n} left` : "");
}
function fullSentence(q, ans) { return q.replace(/\s*\([^)]*\)/, "").replace("___", ans.split("|")[0]); }

function renderExercise(container, cfg) {
  const { id, title, level, instr, type, items } = cfg;
  const total = items.length;
  const box = el("div", { class: "ex-box" });
  box.appendChild(el("div", { class: "ex-head" }, `<h4>${title} <span class="level">${"⭐".repeat(level)}</span></h4><span class="ex-score"></span>`));
  box.appendChild(el("p", { class: "ex-instr" }, instr));
  const list = el("div"); box.appendChild(list);
  const draw = () => {
    list.innerHTML = "";
    items.forEach((it, i) => list.appendChild(ITEM[type](it, i, (ok) => record(id, total, i, ok, box))));
    refreshScore(id, total, box);
  };
  const foot = el("div", { class: "ex-foot" });
  foot.appendChild(el("button", { class: "btn ghost small", onclick: () => { delete state.ex[id]; save(); draw(); toast("♻️ Exercise reset"); } }, "♻️ Reset this exercise"));
  box.appendChild(foot);
  draw();
  container.appendChild(box);
}

const ITEM = {
  mcq(it, i, done) {
    const [q, opts, hint] = it, right = opts[0];
    const d = el("div", { class: "q" });
    d.appendChild(el("div", { class: "q-text" }, `<span class="q-num">${i + 1}</span>${q.replace("___", "<b>_____</b>")}`));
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
        fb.innerHTML = ok ? "✅ Correct! " : `❌ Not quite. The answer is <b>${right}</b>. ${hint ? "💡 " + hint : ""} `;
        if (q.includes("___")) fb.appendChild(sayBtn(fullSentence(q, right)));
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
    const inp = el("input", { class: "gap-input", type: "text", autocomplete: "off", autocapitalize: "off", spellcheck: "false", "aria-label": "Your answer" });
    const t = el("div", { class: "q-text" }, `<span class="q-num">${i + 1}</span>`);
    t.appendChild(document.createTextNode(parts[0])); t.appendChild(inp); t.appendChild(document.createTextNode(parts[1] || ""));
    d.appendChild(t);
    const fb = el("div", { class: "fb" }), hintBox = el("div", { class: "hint hidden" });
    let tried = false;
    const check = () => {
      if (!inp.value.trim()) { inp.classList.add("shake"); setTimeout(() => inp.classList.remove("shake"), 400); return; }
      const ok = matches(inp.value, ans);
      inp.classList.toggle("ok", ok); inp.classList.toggle("no", !ok);
      d.classList.toggle("correct", ok); d.classList.toggle("wrong", !ok);
      fb.className = "fb " + (ok ? "ok" : "no");
      fb.innerHTML = ok ? "✅ Correct! " : "❌ Try again, or click 💡 Hint.";
      if (ok) fb.appendChild(sayBtn(fullSentence(q, inp.value)));
      if (!tried) { tried = true; done(ok); }
    };
    inp.addEventListener("keydown", e => { if (e.key === "Enter") check(); });
    const act = el("div", { class: "q-actions" });
    act.appendChild(el("button", { class: "btn small", type: "button", onclick: check }, "✔ Check"));
    act.appendChild(el("button", { class: "btn ghost small", type: "button", onclick: () => { const a = ans.split("|")[0]; hintBox.innerHTML = `💡 ${hint || ""} It starts with <b>${a.slice(0, 1)}…</b> (${a.length} characters)`; hintBox.classList.remove("hidden"); } }, "💡 Hint"));
    act.appendChild(el("button", { class: "btn ghost small", type: "button", onclick: () => { inp.value = ans.split("|")[0]; if (!tried) { tried = true; done(false); } inp.classList.add("ok"); fb.className = "fb ok"; fb.innerHTML = "👀 Answer shown. "; fb.appendChild(sayBtn(fullSentence(q, inp.value))); } }, "👀 Answer"));
    d.append(act, hintBox, fb);
    return d;
  },
  order(it, i, done) {
    const [main, alt] = it;
    const punct = /[.?!]$/.test(main) ? main.slice(-1) : "";
    const chunks = (punct ? main.slice(0, -1) : main).split("|");
    const answers = [chunks.join(" ")];
    if (alt) answers.push((punct ? alt.slice(0, -1) : alt).split("|").join(" "));
    const d = el("div", { class: "q" });
    d.appendChild(el("div", { class: "q-text" }, `<span class="q-num">${i + 1}</span>Build the sentence: click the words in the right order.`));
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
      if ($$(".tile", bank).length) { fb.className = "fb no"; fb.textContent = "Use all the words first!"; return; }
      const ok = answers.some(a => norm(a) === norm(sentence()));
      d.classList.toggle("correct", ok); d.classList.toggle("wrong", !ok);
      fb.className = "fb " + (ok ? "ok" : "no"); fb.innerHTML = ok ? "✅ Perfect word order! " : "❌ Not quite. Click a word to send it back and try again.";
      if (ok) fb.appendChild(sayBtn(sentence() + punct));
      if (!tried) { tried = true; done(ok); }
    } }, "✔ Check"));
    act.appendChild(el("button", { class: "btn ghost small", type: "button", onclick: () => { reset(); fb.textContent = ""; d.classList.remove("correct", "wrong"); } }, "↺ Start again"));
    act.appendChild(el("button", { class: "btn ghost small", type: "button", onclick: () => { fb.className = "fb"; fb.innerHTML = `💡 The sentence starts with <b>${chunks[0]}</b>.`; } }, "💡 Hint"));
    act.appendChild(el("button", { class: "btn ghost small", type: "button", onclick: () => {
      built.innerHTML = ""; bank.innerHTML = ""; chunks.forEach(c => built.appendChild(tile(c))); built.appendChild(punctSpan);
      if (!tried) { tried = true; done(false); }
      fb.className = "fb ok"; fb.innerHTML = "👀 Answer shown. "; fb.appendChild(sayBtn(chunks.join(" ") + punct));
    } }, "👀 Answer"));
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
      const ok = matches(inp.value, ans);
      inp.classList.toggle("ok", ok); inp.classList.toggle("no", !ok);
      d.classList.toggle("correct", ok); d.classList.toggle("wrong", !ok);
      fb.className = "fb " + (ok ? "ok" : "no");
      fb.innerHTML = ok ? "✅ Well done, you fixed it! " : "❌ There is still a mistake. Click 💡 Hint.";
      if (ok) fb.appendChild(sayBtn(inp.value));
      if (!tried) { tried = true; done(ok); }
    };
    inp.addEventListener("keydown", e => { if (e.key === "Enter") check(); });
    const act = el("div", { class: "q-actions" });
    act.appendChild(el("button", { class: "btn small", type: "button", onclick: check }, "✔ Check"));
    act.appendChild(el("button", { class: "btn ghost small", type: "button", onclick: () => { hintBox.textContent = "💡 " + hint; hintBox.classList.remove("hidden"); } }, "💡 Hint"));
    act.appendChild(el("button", { class: "btn ghost small", type: "button", onclick: () => { inp.value = ans.split("|")[0]; inp.classList.add("ok"); if (!tried) { tried = true; done(false); } fb.className = "fb ok"; fb.innerHTML = "👀 Correct sentence: "; fb.appendChild(sayBtn(inp.value)); } }, "👀 Answer"));
    d.append(inp, act, hintBox, fb);
    return d;
  }
};

/* =========================================================
   3. CULTURE
   ========================================================= */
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
  const rc = el("div", { class: "rule-card" }, `<h3>${u.icon} ${u.title}</h3>${u.rule}<p class="fr">🇫🇷 ${u.fr}</p><p><b>Examples:</b></p>`);
  u.examples.forEach(x => { const r = el("div", { class: "rule-ex" }); r.appendChild(sayBtn(x)); r.appendChild(el("span", {}, x)); rc.appendChild(r); });
  a.appendChild(rc);
  renderExercise(a, { id: u.id + "-mcq", title: "Level 1 · Choose the right answer", level: 1, instr: "Click the correct answer. You will see the correction immediately.", type: "mcq", items: u.mcq });
  renderExercise(a, { id: u.id + "-gap", title: "Level 2 · Fill in the blanks", level: 2, instr: "Type the missing word(s). Press Enter or click Check. Need help? Click 💡 Hint.", type: "gap", items: u.gap });
  renderExercise(a, { id: u.id + "-order", title: "Level 3 · Word order", level: 3, instr: "Click the words to build the sentence. Click a word again to remove it.", type: "order", items: u.order });
  renderExercise(a, { id: u.id + "-fix", title: "Level 4 · Find and fix the mistake", level: 4, instr: "Each sentence has ONE mistake. Correct the sentence in the box.", type: "fix", items: u.fix });
  speakDice(u, a);
  const nav = el("div", { class: "btn-row", style: "justify-content:center" });
  const idx = GRAMMAR.indexOf(u);
  if (idx < GRAMMAR.length - 1) nav.appendChild(el("button", { class: "btn gold", onclick: () => { $$(".unit-btn")[idx + 1].click(); $("#unitPicker").scrollIntoView({ behavior: "smooth" }); } }, "Next unit ▶"));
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
  scene.appendChild(el("div", { class: "scene-intro" }, `🎬 <b>${d.setting}</b><br><span class="fr">${d.fr}</span>`));
  const ctrl = el("div", { class: "btn-row" });
  const roleSel = el("select", { class: "gap-select" }, `<option value="">🎭 Role-play: listen only</option>` + speakers.map(s => `<option value="${s}">🎭 I am ${s}</option>`).join(""));
  const bubbles = el("div", { class: "bubbles" });
  const playBtn = el("button", { class: "btn" }, "▶ Play the whole dialogue");
  const stopBtn = el("button", { class: "btn ghost" }, "⏹ Stop");
  const hideBtn = el("button", { class: "btn ghost" }, "🙈 Hide the text (listening challenge)");
  hideBtn.addEventListener("click", () => { bubbles.classList.toggle("hide-text"); hideBtn.textContent = bubbles.classList.contains("hide-text") ? "👀 Show the text (transcript)" : "🙈 Hide the text (listening challenge)"; });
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
    b.appendChild(el("div", {}, `<span class="who">${who}</span><span class="btext">${en}</span><span class="fr btext">${fr}</span>`));
    bubbles.appendChild(b);
  });
  scene.appendChild(el("p", { class: "tiny" }, "🎭 Role-play: choose your character. When it's your turn, the audio stops so you can say the line aloud."));
  scene.appendChild(bubbles);
  a.appendChild(scene);
}

function renderPhrases() {
  const wrap = el("div", { class: "phrase-groups" });
  PHRASES.forEach(g => {
    const c = el("div", { class: "card phrase-group" }, `<h3>${g.icon} ${g.title}</h3>`);
    const ul = el("ul", { class: "phr-list" });
    g.items.forEach(([en, fr]) => { const li = el("li"); li.appendChild(sayBtn(en)); li.appendChild(el("div", {}, `<b>${en}</b><span class="fr">${fr}</span>`)); ul.appendChild(li); });
    c.appendChild(ul); wrap.appendChild(c);
  });
  $("#phraseArea").appendChild(wrap);
}

function renderWriting() {
  const area = $("#writingArea");
  WRITING.forEach(w => {
    const c = el("div", { class: "card", style: "margin-bottom:16px" });
    c.appendChild(el("h3", {}, `${w.title} <span class="fr" style="font-size:.9rem">(${w.fr})</span>`));
    c.appendChild(el("ol", {}, w.tips.map(t => `<li>${t}</li>`).join("")));
    const showBtn = el("button", { class: "btn ghost small" }, "👀 Show the models");
    const models = el("div", { class: "models" });
    const tabs = el("div", { class: "level-tabs" });
    const txt = el("div", { class: "letter" });
    const listen = el("button", { class: "btn small" }, "🔊 Listen");
    let cur = "A2";
    ["A2", "B1"].forEach(lv => {
      const b = el("button", { class: "level-tab" + (lv === "A2" ? " active" : "") }, lv === "A2" ? "🟢 A2 model" : "🔵 B1 model");
      b.addEventListener("click", () => { cur = lv; $$(".level-tab", tabs).forEach(x => x.classList.toggle("active", x === b)); txt.textContent = w.models[lv]; });
      tabs.appendChild(b);
    });
    txt.textContent = w.models.A2;
    listen.addEventListener("click", () => speak(w.models[cur].replace(/Subject:/, "")));
    const copy = el("button", { class: "btn ghost small" }, "📋 Copy");
    copy.addEventListener("click", () => copyText(w.models[cur]));
    models.append(tabs, txt, el("div", { class: "btn-row" }));
    $(".btn-row", models).append(listen, copy);
    showBtn.addEventListener("click", () => { models.classList.toggle("show"); showBtn.textContent = models.classList.contains("show") ? "🙈 Hide the models" : "👀 Show the models"; });
    c.append(showBtn, models);
    area.appendChild(c);
  });
  // builder
  const b = el("div", { class: "card" });
  b.innerHTML = `<h3>🛠️ Write my own message</h3><p>Fill in the boxes: your message appears below. Then change it, copy it and send it!</p><p class="fr">Remplissez les cases : votre message apparaît en dessous. Modifiez-le, copiez-le et envoyez-le !</p>`;
  const f = el("div", { class: "builder" }, `
    <label>Type of message<select id="bType"><option value="thanks">💌 Thank-you note</option><option value="inv">📩 Invitation</option><option value="yes">✅ Accepting</option><option value="no">❌ Declining</option></select></label>
    <label>To (name)<input id="bTo" value="Emma"></label>
    <label>From (your name)<input id="bFrom" value="${state.name || "Julien"}"></label>
    <label>When<input id="bWhen" value="on Christmas Day"></label>
    <label class="bf-inv">Time<input id="bTime" value="1 pm"></label>
    <label class="bf-inv">Who is coming<input id="bWho" value="My parents and my sister"></label>
    <label class="bf-thanks">Food you enjoyed<input id="bFood" value="turkey"></label>
    <label class="bf-thanks">Favourite moment<input id="bMoment" value="opening the presents together"></label>
    <label class="bf-thanks">Present received<input id="bGift" value="lovely scarf"></label>
    <label class="bf-no">Your reason<input id="bReason" value="we are going to my in-laws' house"></label>`);
  const out = el("textarea", { class: "letter", rows: 12, style: "width:100%;font-family:inherit" });
  const row = el("div", { class: "btn-row" });
  row.append(el("button", { class: "btn small", onclick: () => speak(out.value) }, "🔊 Listen"), el("button", { class: "btn ghost small", onclick: () => copyText(out.value) }, "📋 Copy my message"));
  b.append(f, out, row);
  area.appendChild(b);
  const v = id => $("#" + id).value.trim();
  const build = () => {
    const t = v("bType");
    $$(".bf-inv", f).forEach(x => x.classList.toggle("hidden", t !== "inv"));
    $$(".bf-thanks", f).forEach(x => x.classList.toggle("hidden", t !== "thanks"));
    $$(".bf-no", f).forEach(x => x.classList.toggle("hidden", t !== "no"));
    const T = {
      thanks: `Dear ${v("bTo")},\n\nThank you so much for having me ${v("bWhen")}. I had a wonderful time!\n\nThe ${v("bFood")} was absolutely delicious, and my favourite moment was ${v("bMoment")}.\n\nThank you also for the ${v("bGift")}: I love it!\n\nWishing you a happy and healthy New Year.\n\nWith love,\n${v("bFrom")}`,
      inv: `Dear ${v("bTo")},\n\nI'm hosting Christmas this year and I would love you to come!\n\nIt's ${v("bWhen")}, at ${v("bTime")}, at my place. ${v("bWho")} will be there too.\n\nYou don't need to bring anything, just your appetite! Could you let me know by December 15th?\n\nMerry Christmas!\n${v("bFrom")}`,
      yes: `Dear ${v("bTo")},\n\nThank you so much for your invitation. I'd love to come ${v("bWhen")}!\n\nWhat time should I arrive? Can I bring anything? A dessert, maybe?\n\nSee you soon,\n${v("bFrom")}`,
      no: `Dear ${v("bTo")},\n\nThank you so much for thinking of me. I'm afraid I can't come ${v("bWhen")}: ${v("bReason")}.\n\nI'm really sorry! Shall we meet in January to celebrate the New Year?\n\nMerry Christmas!\n${v("bFrom")}`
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
  a.appendChild(el("p", { class: "tiny" }, `🧠 Grammar to use: <b>${d.grammar}</b>. Answer with <b>I</b>, then compare with the models.`));
  d.qs.forEach(([q, a2, b1], i) => {
    const box = el("div", { class: "discuss-q" });
    const line = el("div", { class: "qline" }); line.appendChild(sayBtn(q)); line.appendChild(el("span", {}, `${i + 1}. ${q}`));
    const btn = el("button", { class: "btn ghost small", style: "margin-top:8px" }, "👀 Show model answers");
    const m = el("div", { class: "models" });
    [["🟢 A2", a2], ["🔵 B1", b1]].forEach(([lv, t]) => { const r = el("div", { class: "rule-ex" }); r.appendChild(sayBtn(t)); r.appendChild(el("span", {}, `<b>${lv}</b> · ${t}`)); m.appendChild(r); });
    btn.addEventListener("click", () => { m.classList.toggle("show"); btn.textContent = m.classList.contains("show") ? "🙈 Hide model answers" : "👀 Show model answers"; });
    box.append(line, btn, m); a.appendChild(box);
  });
}

/* ---------- recorder ---------- */
let mediaRec = null, recChunks = [], recTimerInt = null, recCount = 0;
$("#recStart").addEventListener("click", async () => {
  if (!navigator.mediaDevices || !window.MediaRecorder) { toast("Recording is not available on this browser."); return; }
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
      const item = el("div", { class: "rec-item" }, `<b>🎙️ Recording ${recCount}</b>`);
      const au = el("audio", { controls: "", src: url });
      const dl = el("a", { class: "btn ghost small", href: url, download: `my-christmas-recording-${recCount}.${ext}` }, "⬇️ Download");
      const del = el("button", { class: "btn ghost small" }, "🗑️");
      del.addEventListener("click", () => item.remove());
      item.append(au, dl, del); $("#recList").prepend(item);
    };
    mediaRec.start();
    $("#recorder").classList.add("recording");
    $("#recStart").disabled = true; $("#recStop").disabled = false;
    const t0 = Date.now();
    recTimerInt = setInterval(() => { const s = Math.floor((Date.now() - t0) / 1000); $("#recTimer").textContent = String(Math.floor(s / 60)).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0"); }, 500);
  } catch (e) { toast("🎙️ Please allow the microphone to record."); }
});
$("#recStop").addEventListener("click", () => {
  if (mediaRec && mediaRec.state !== "inactive") mediaRec.stop();
  clearInterval(recTimerInt); $("#recorder").classList.remove("recording");
  $("#recStart").disabled = false; $("#recStop").disabled = true;
});

function copyText(t) {
  if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(t).then(() => toast("📋 Copied!"), () => fallbackCopy(t));
  else fallbackCopy(t);
}
function fallbackCopy(t) { const ta = el("textarea"); ta.value = t; document.body.appendChild(ta); ta.select(); try { document.execCommand("copy"); toast("📋 Copied!"); } catch (e) { toast("Please copy manually."); } ta.remove(); }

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
  if (first) { SFX.win(); confetti(25); toast(msg || "🏅 Chapter stamp collected!"); }
  renderChapterNav();
}
function chaptersDoneCount() { const s = new Set(Object.keys(state.chapDone || {}).map(k => k.split("-")[1])); return s.size; }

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
  $$(".gloss", root).forEach(g => g.addEventListener("click", e => { e.stopPropagation(); toast("🇫🇷 " + g.textContent + " = " + g.dataset.g); speak(g.textContent); }));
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
  const j = JOURNEY[i]; if (!j) return el("div");
  const d = el("details", { class: "key-phrases" });
  d.appendChild(el("summary", {}, "🗣️ Key phrases for this step (click to open)"));
  const ul = el("ul", { class: "phr-list" });
  j.phrases.forEach(p => { const li = el("li"); li.appendChild(sayBtn(p[0])); li.appendChild(el("div", {}, `<b>${p[0]}</b><span class="fr">${p[1]}</span>`)); ul.appendChild(li); });
  d.appendChild(ul);
  d.appendChild(el("div", { class: "flag-note" }, `${h.flag} ${j.notes[h.key]}`));
  return d;
}
function miniGameBox(title, instr) {
  const b = el("div", { class: "mini-game" }, `<div class="mg-head"><span class="mg-badge">🎮 Mini-game</span><h4>${title}</h4></div><p class="ex-instr">${instr}</p>`);
  return b;
}

/* ---------- home picker ---------- */
function renderExperience() {
  const p = $("#homePicker"); p.innerHTML = "";
  Object.values(HOMES).forEach(h => {
    const done = CHAPTERS.filter((c, i) => (state.chapDone || {})[h.key + "-" + i]).length;
    const c = el("button", { class: "home-card hc-" + h.key, type: "button" });
    c.innerHTML = `<div class="hc-sky"><span class="hc-moon">🌙</span><div class="hc-house"><div class="hc-roof"></div><div class="hc-chimney"></div><div class="hc-body"><span class="hc-win w1"></span><span class="hc-win w2"></span><span class="hc-door">🚪</span><span class="hc-wreath">🌿</span></div><div class="hc-lights"></div></div><div class="hc-snow"></div></div>
      <div class="hc-info"><div class="hc-flag">${h.flag}</div><h3>${h.family}</h3><p>${h.city}</p><div class="hc-avs">${h.host.av}${h.partner.av}${h.kids[0].av}${h.kids[1].av}${h.grandma.av}</div>
      <div class="hc-progress">${done ? "🏅 " + done + "/10 chapters" : "Not visited yet"}</div><span class="btn red">🚪 Knock on the door</span></div>`;
    c.addEventListener("click", () => enterHome(h.key, c));
    p.appendChild(c);
  });
  if (state.home) showHome(); else { $("#expArea").classList.add("hidden"); $("#homePicker").classList.remove("hidden"); $("#pickerIntro").classList.remove("hidden"); }
}
function enterHome(key, card) {
  SFX.bell();
  card.classList.add("knock");
  speak("Knock knock! Merry Christmas!");
  setTimeout(() => { state.home = key; state.chap = 0; save(); showHome(); $("#panel-experience").scrollIntoView({ behavior: "smooth" }); }, 900);
}
function showHome() {
  const h = curHome();
  $("#homePicker").classList.add("hidden"); $("#pickerIntro").classList.add("hidden");
  $("#expArea").classList.remove("hidden"); $("#expArea").dataset.home = h.key;
  $("#expTop").innerHTML = "";
  const left = el("div", { class: "exp-family" }, `<span class="ef-flag">${h.flag}</span><div><b>${h.family}</b><small>${h.city} · ${h.host.av} ${h.host.name} · ${h.partner.av} ${h.partner.name} · ${h.kids[0].av} ${h.kids[0].name} · ${h.kids[1].av} ${h.kids[1].name} · ${h.grandma.av} ${h.grandma.name}</small></div>`);
  const change = el("button", { class: "btn ghost small" }, "🏘️ Visit another home");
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
  s.appendChild(el("div", { class: "chap-head" }, `<span class="ch-num">Chapter ${i + 1} / 10</span><h3>${c.icon} ${c.title}</h3><span class="ch-where">${h.flag} ${h.family} · ${h.city}</span>`));
  if (i === 0) s.appendChild(el("div", { class: "welcome" }, `${h.house} ${h.welcome}<span class="fr">${h.welcomeFr}</span>`));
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
CH[0] = function (h, body, ci) {
  let medium = "post", answered = false;
  const stage = el("div", { class: "stage st-room st-inv" });
  const hostP = person(h.host.av, h.host.name, `I'm writing an invitation to ${h.guest.name}!`, { cls: "pos-left" });
  const guestP = person(h.guest.av, h.guest.name, "", { cls: "pos-right" });
  const env = el("div", { class: "envelope" }, `<div class="env-back"></div><div class="env-card"><div class="env-text"></div></div><div class="env-front"></div><div class="env-flap"></div><div class="env-seal">🎄</div>`);
  stage.append(hostP, env, guestP);
  body.appendChild(el("p", { class: "lead" }, `📩 ${h.host.name} is hosting ${h.inv.event} this year. Help ${h.host.name} invite ${h.guest.name}! <b>Click the envelope</b> to open it.`));
  body.appendChild(stage);
  const text = $(".env-text", env);
  const showText = () => { text.innerHTML = glossify(invitationText(h, medium)).replace(/\n/g, "<br>"); bindGloss(text); };
  showText();
  env.addEventListener("click", () => { if (!env.classList.contains("open")) { env.classList.add("open"); SFX.pop(); } });
  const tools = el("div", { class: "card inv-tools" });
  tools.innerHTML = `<h4>1️⃣ Read the invitation <span class="tiny">(click the <span class="gloss-demo">underlined words</span> for the French)</span></h4>`;
  const readRow = el("div", { class: "btn-row" });
  readRow.append(el("button", { class: "btn small", onclick: () => { env.classList.add("open"); speak(invitationText(h, medium).replace("Subject:", "")); } }, "🔊 Read it to me"));
  tools.appendChild(readRow);
  tools.appendChild(el("h4", {}, "2️⃣ How do you want to send it?"));
  const mrow = el("div", { class: "medium-row" }); const tip = el("p", { class: "medium-tip" });
  MEDIUMS.forEach(m => {
    const b = el("button", { class: "medium" + (m.id === medium ? " active" : ""), type: "button" }, `<span>${m.icon}</span>${m.name}`);
    b.addEventListener("click", () => { medium = m.id; $$(".medium", mrow).forEach(x => x.classList.toggle("active", x === b)); env.className = "envelope open fmt-" + m.id; showText(); tip.innerHTML = "💡 " + m.tip; SFX.pop(); });
    mrow.appendChild(b);
  });
  tip.innerHTML = "💡 " + MEDIUMS[0].tip;
  tools.append(mrow, tip);
  tools.appendChild(el("h4", {}, "3️⃣ Send it!"));
  const sendBtn = el("button", { class: "btn red big" }, "📤 Send the invitation");
  const answerRow = el("div", { class: "btn-row hidden" });
  const reactBox = el("div", { class: "react-box hidden" });
  sendBtn.addEventListener("click", () => {
    env.classList.add("open");
    const m = MEDIUMS.find(x => x.id === medium);
    sendBtn.disabled = true;
    $(".p-bubble", hostP).textContent = "Sent! I hope " + h.guest.name + " can come…";
    fly(stage, [14, 45], [80, 45], m.fly, 1400, () => {
      guestP.classList.add("buzz"); SFX.bell();
      setGuestLine(`Oh! A ${m.id === "post" ? "card" : "message"} from ${h.host.name}! 😮`);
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
    setGuestLine(yes ? "Yay! I'd love to come!" : "Oh no… I can't come. 😔");
    speak(yes ? "Yay! I'd love to come!" : "Oh no. I can't come.");
    setTimeout(() => fly(stage, [80, 45], [14, 45], MEDIUMS.find(x => x.id === medium).fly, 1300, () => {
      $(".p-av", hostP).textContent = yes ? "🥰" : "😞";
      $(".p-bubble", hostP).textContent = yes ? "Great news! I can't wait!" : "Oh, what a shame! Maybe next year…";
      speak(yes ? "Great news! I can't wait!" : "Oh, what a shame! Maybe next year.", { pitch: 1.1 });
      reactBox.classList.remove("hidden");
      reactBox.innerHTML = `<div class="reply-msg"><b>${h.guest.name}'s reply:</b><div>${r.replace(/\n/g, "<br>")}</div></div>
       <div class="react-phr"><b>${yes ? "😀 Reacting to good news" : "😔 Reacting to bad news"}</b><ul>${(yes ? ["Great news!", "Fantastic! I can't wait!", "Brilliant! See you on the 25th!", "I'm so happy you can come!"] : ["Oh, what a shame!", "Never mind, maybe next year!", "We'll miss you!", "Oh no! Another time, then."]).map(x => `<li>${x}</li>`).join("")}</ul></div>`;
      const again = el("button", { class: "btn ghost small" }, "↺ Try the other answer");
      again.addEventListener("click", () => { answered = false; $(".p-av", hostP).textContent = h.host.av; $(".p-av", guestP).textContent = h.guest.av; reactBox.classList.add("hidden"); setGuestLine("Hmm… let me think."); });
      reactBox.appendChild(again);
    }), 700);
  };
  answerRow.append(el("button", { class: "btn", onclick: () => reply(true) }, `😀 ${h.guest.name} accepts`), el("button", { class: "btn red", onclick: () => reply(false) }, `😔 ${h.guest.name} declines`));
  tools.append(sendBtn, el("h4", { class: "mt" }, "4️⃣ What does " + h.guest.name + " answer?"), answerRow, reactBox);
  body.appendChild(tools);
  // mini-game: formal or informal
  const mg = miniGameBox("Card / email or text message?", "Is this phrase more typical of a card or an email (formal) or of a text / WhatsApp (informal)?");
  const items = shuffle([["We would be delighted if you could join us.", "F"], ["Can u come? xx", "I"], ["Please RSVP by December 15th.", "F"], ["Let me know! 😘", "I"], ["Dear Julien,", "F"], ["Hey!! 🎅🎄", "I"], ["Best wishes,", "F"], ["Gr8, see ya! 🥳", "I"], ["Thank you so much for your lovely invitation.", "F"], ["Soz, can't make it 😢", "I"]]);
  let k = 0, good = 0; const q = el("div", { class: "mg-q" }); const fb = el("div", { class: "fb" });
  const brow = el("div", { class: "btn-row" });
  const next = () => {
    if (k >= items.length) { q.innerHTML = `🎉 ${good}/${items.length}!`; brow.remove(); markChapter(ci); return; }
    q.innerHTML = `<span class="pill">${k + 1}/${items.length}</span> “${items[k][0]}”`;
  };
  const ans = (v) => { const ok = items[k][1] === v; ok ? (good++, SFX.ok()) : SFX.no(); fb.className = "fb " + (ok ? "ok" : "no"); fb.textContent = ok ? "✅ Yes!" : "❌ No: " + (items[k][1] === "F" ? "formal (card / email)." : "informal (text / WhatsApp)."); k++; next(); };
  brow.append(el("button", { class: "btn", onclick: () => ans("F") }, "📮📧 Card / email"), el("button", { class: "btn gold", onclick: () => ans("I") }, "📱💬 Text / WhatsApp"));
  mg.append(q, brow, fb); body.appendChild(mg); next();
};

/* ---------- 2. Shopping ---------- */
CH[1] = function (h, body, ci) {
  const P = SHOP_PLACES[h.key];
  body.appendChild(el("p", { class: "lead" }, `${P.intro}`));
  body.appendChild(el("p", { class: "fr" }, P.fr));
  const stage = el("div", { class: "stage st-" + P.bg });
  stage.appendChild(el("div", { class: "stage-title" }, P.title));
  const spots = el("div", { class: "hotspots" });
  const info = el("div", { class: "spot-info" }, "👆 Click on the things you see to discover them.");
  P.spots.forEach(([e, n, t]) => {
    const b = el("button", { class: "hotspot", type: "button" }, `<span>${e}</span><small>${n}</small>`);
    b.addEventListener("click", () => { $$(".hotspot", spots).forEach(x => x.classList.remove("on")); b.classList.add("on"); info.innerHTML = `<b>${e} ${n}</b> · ${t} `; info.appendChild(sayBtn(n + ". " + t)); SFX.pop(); });
    spots.appendChild(b);
  });
  stage.append(spots, person(h.kids[0].av, h.kids[0].name, h.key === "us" ? "Dad, can we get hot cocoa?" : h.key === "uk" ? "Mum, can I have a mince pie?" : h.key === "au" ? "Mum, can I have an icy pole? It's so hot!" : "Maman, on peut goûter les bredele ?", { cls: "pos-corner" }));
  body.append(stage, info);
  body.appendChild(el("div", { class: "links" }, `<b>📷 See real photos (opens Google Images):</b> ` + P.links.map(([t, u]) => `<a href="${u}" target="_blank" rel="noopener">${t}</a>`).join(" · ")));
  // choose a tree
  const tc = el("div", { class: "card" }, `<h4>🌲 Choose your Christmas tree</h4><p class="tiny">Compare the trees: Which one is taller? cheaper? the most popular?</p>`);
  const trees = el("div", { class: "tree-pick" }); const dlg = el("div", { class: "dialogue-mini" });
  TREES.forEach(t => {
    const b = el("button", { class: "tree-opt", type: "button" }, `<span class="tp-tree" style="font-size:${3.4 * t.scale}rem">🌲</span><b>${t.name}</b><small>${t.h[h.key]} · ${t.p[h.key]}</small><small>${t.desc}</small>`);
    b.addEventListener("click", () => {
      $$(".tree-opt", trees).forEach(x => x.classList.toggle("on", x === b)); SFX.ok();
      const lines = [["🧑‍🌾", "Seller", t.pick], [h.partner.av, h.partner.name, `I'll take it! How much is it?`], ["🧑‍🌾", "Seller", `It's ${t.p[h.key]}. Shall I wrap it in netting for you?`], [h.partner.av, h.partner.name, "Yes, please. Thank you!"]];
      dlg.innerHTML = ""; lines.forEach(([a, n, l]) => { const r = el("div", { class: "dm-line" }, `<span>${a}</span><b>${n}:</b> ${l} `); r.appendChild(sayBtn(l)); dlg.appendChild(r); });
    });
    trees.appendChild(b);
  });
  tc.append(trees, dlg); body.appendChild(tc);
  // mini-game: shopping list
  const mg = miniGameBox("The decoration shop", `Buy <b>exactly</b> what's on the shopping list. Click an item to put it in your basket, click it in the basket to remove it. Then pay!`);
  const list = shuffle(SHOP_ITEMS).slice(0, 4);
  const listEl = el("div", { class: "shop-list" }, `📝 <b>Shopping list:</b> ` + list.map(x => `${x[0]} ${x[1]}`).join(" · "));
  const shelf = el("div", { class: "shelf" }); const basket = el("div", { class: "basket" }, "<b>🧺 My basket:</b> ");
  const total = el("div", { class: "pill" }, `Total: ${h.cur}0`); const fb = el("div", { class: "fb" });
  let inBasket = [];
  const draw = () => {
    basket.innerHTML = "<b>🧺 My basket:</b> ";
    inBasket.forEach((it, idx) => { const c = el("span", { class: "chip" }, `${it[0]} ${it[1]}`); c.addEventListener("click", () => { inBasket.splice(idx, 1); draw(); }); basket.appendChild(c); });
    total.textContent = `Total: ${h.cur}${inBasket.reduce((a, b) => a + b[2], 0)}`;
  };
  SHOP_ITEMS.forEach(it => {
    const b = el("button", { class: "shelf-item", type: "button" }, `<span>${it[0]}</span>${it[1]}<small>${h.cur}${it[2]}</small>`);
    b.addEventListener("click", () => { if (!inBasket.includes(it)) { inBasket.push(it); SFX.pop(); speak(it[1]); draw(); } });
    shelf.appendChild(b);
  });
  const pay = el("button", { class: "btn red" }, "💳 Pay");
  pay.addEventListener("click", () => {
    const ok = inBasket.length === list.length && list.every(x => inBasket.includes(x));
    if (ok) { const t = inBasket.reduce((a, b) => a + b[2], 0); fb.className = "fb ok"; fb.innerHTML = `✅ Perfect! Shop assistant: “That's ${h.cur}${t}, please.” You: “Here you are.” Shop assistant: “Thank you! Merry Christmas!” `; fb.appendChild(sayBtn(`That's ${t} ${h.cur === "$" ? "dollars" : h.cur === "£" ? "pounds" : "euros"}, please. Here you are. Thank you! Merry Christmas!`)); SFX.ok(); markChapter(ci); }
    else { SFX.no(); fb.className = "fb no"; fb.textContent = "❌ Check your basket: it doesn't match the shopping list."; }
  });
  mg.append(listEl, shelf, basket, el("div", { class: "btn-row" }), fb);
  $(".btn-row", mg).append(total, pay);
  mg.appendChild(el("p", { class: "tiny" }, "🗣️ Useful: How much is it? / How much are they? / Can I pay by card? / Could you gift-wrap it, please?"));
  body.appendChild(mg); draw();
};

/* ---------- 3. Decorating ---------- */
function treeSVG() {
  let lights = ""; const pts = [[50, 28], [42, 40], [58, 42], [36, 55], [50, 52], [64, 57], [30, 70], [44, 68], [58, 70], [70, 72], [26, 84], [40, 83], [54, 85], [68, 86], [76, 84]];
  const cols = ["#ff4d5e", "#ffd44d", "#59c3ff", "#7dff8a", "#ff9ff3"];
  pts.forEach((p, i) => lights += `<circle class="light l${i % 3}" cx="${p[0]}" cy="${p[1]}" r="1.8" fill="${cols[i % 5]}"/>`);
  return `<svg viewBox="0 0 100 100" preserveAspectRatio="none"><polygon points="50,8 18,46 30,46 12,70 26,70 6,94 94,94 74,70 88,70 70,46 82,46" fill="#1f6b45"/><polygon points="50,8 18,46 30,46 12,70 26,70 6,94 50,94" fill="#185a3a"/><rect x="44" y="94" width="12" height="6" fill="#7a4a24"/><g class="tree-lights">${lights}</g></svg>`;
}
CH[2] = function (h, body, ci) {
  body.appendChild(el("p", { class: "lead" }, `Back home! It's time to decorate. Choose a decoration in the box, then click where you want to put it. Turn on the lights and put on some music! 🎶`));
  const stage = el("div", { class: "stage st-living" });
  stage.innerHTML = `<div class="lv-window" data-zone="window"><span class="snowfall">❄️ · ❄ · ❄️ · ❄<br>· ❄️ · ❄ · ❄️</span><span class="snowfall s2">❄ · ❄️ · ❄<br>❄️ · ❄ · ❄️ ·</span></div><div class="lv-door" data-zone="door"></div>
    <div class="lv-fireplace" data-zone="fireplace"><div class="fire">🔥</div></div>
    <div class="lv-tree" data-zone="tree">${treeSVG()}<div class="tree-top" data-zone="top"></div></div><div class="lv-under" data-zone="under"></div><div class="music-notes"></div><div class="now-playing hidden"></div>`;
  stage.appendChild(person(h.kids[1].av, h.kids[1].name, "Can I put the star on top?", { cls: "pos-corner" }));
  body.appendChild(stage);
  const box = el("div", { class: "deco-box" });
  let sel = null, mode = "free", task = null, tasks = [], tScore = 0, tDone = 0, firstTry = true;
  DECOS.forEach(d => {
    const b = el("button", { class: "deco", type: "button", title: d.n }, `${d.e}<small>${d.n}</small>`);
    b.addEventListener("click", () => { sel = d; $$(".deco", box).forEach(x => x.classList.toggle("on", x === b)); SFX.pop(); });
    box.appendChild(b);
  });
  const ctrl = el("div", { class: "btn-row" });
  const lightsBtn = el("button", { class: "btn gold" }, "💡 Turn on the lights");
  lightsBtn.addEventListener("click", () => { stage.classList.toggle("lights-on"); lightsBtn.textContent = stage.classList.contains("lights-on") ? "🌑 Turn off the lights" : "💡 Turn on the lights"; SFX.bell(); speak(stage.classList.contains("lights-on") ? "Wow! The lights are on!" : "The lights are off."); });
  const clearBtn = el("button", { class: "btn ghost" }, "🧹 Take everything down");
  clearBtn.addEventListener("click", () => $$(".placed", stage).forEach(x => x.remove()));
  ctrl.append(lightsBtn, clearBtn);
  body.append(box, ctrl);
  const say = el("div", { class: "spot-info" }, "👆 Choose a decoration, then click on the tree, the fireplace, the door or the window.");
  body.appendChild(say);
  stage.addEventListener("click", e => {
    const z = e.target.closest("[data-zone]"); if (!z || !sel) return;
    let zone = z.dataset.zone;
    const r = stage.getBoundingClientRect();
    const it = el("span", { class: "placed" }, sel.e);
    it.style.left = (e.clientX - r.left) / r.width * 100 + "%"; it.style.top = (e.clientY - r.top) / r.height * 100 + "%";
    stage.appendChild(it); SFX.pop();
    const verb = ["tree", "fireplace", "door"].includes(zone) ? "hanging" : "putting";
    const sentence = `I'm ${verb} ${sel.n} ${ZONE_NAMES[zone]}.`;
    say.innerHTML = `🗣️ <b>${sentence}</b> `; say.appendChild(sayBtn(sentence)); speak(sentence);
    if (mode === "task" && task) {
      const ok = sel.e === task[1] && zone === task[2];
      if (ok) { SFX.ok(); if (firstTry) tScore++; tDone++; nextTask(); }
      else { SFX.no(); firstTry = false; it.classList.add("wrong-place"); setTimeout(() => it.remove(), 900); tfb.className = "fb no"; tfb.textContent = "❌ Not quite! Listen again."; }
    }
  });
  // mini-game: listen and decorate
  const mg = miniGameBox("Listen and decorate!", "Listen to the instruction, choose the right decoration and put it in the right place.");
  const tq = el("div", { class: "mg-q" }); const tfb = el("div", { class: "fb" });
  const hideT = el("label", { class: "mini-check" }, `<input type="checkbox"> 🙈 Listening challenge (hide the text)`);
  const startT = el("button", { class: "btn red" }, "▶ Start the challenge");
  const nextTask = () => {
    firstTry = true;
    if (tDone >= tasks.length) { mode = "free"; task = null; tq.innerHTML = `🎉 Well done! ${tScore}/${tasks.length} first time!`; tfb.textContent = ""; markChapter(ci); return; }
    task = tasks[tDone];
    const hidden = $("input", hideT).checked;
    tq.innerHTML = `<span class="pill">${tDone + 1}/${tasks.length}</span> ${hidden ? "🎧 <i>Listen…</i>" : "<b>" + task[0] + "</b>"} `;
    tq.appendChild(sayBtn(task[0])); speak(task[0]); tfb.textContent = "";
  };
  startT.addEventListener("click", () => { mode = "task"; tasks = shuffle(DECO_TASKS).slice(0, 6); tScore = 0; tDone = 0; nextTask(); });
  mg.append(el("div", { class: "btn-row" }), tq, tfb);
  $(".btn-row", mg).append(startT, hideT);
  body.appendChild(mg);
  // music
  const mu = el("div", { class: "card jukebox" }, `<h4>🎶 Put on some Christmas music! <span class="tiny">What do the ${h.family.replace("The ", "")}s listen to?</span></h4>`);
  if (h.key === "uk") mu.appendChild(el("p", { class: "tiny" }, UK_NO1));
  const songs = el("div", { class: "songs" });
  const showSongs = (k) => {
    songs.innerHTML = "";
    SONGS[k].forEach(([t, a, y, d]) => {
      const c = el("div", { class: "song" }, `<div class="vinyl">💿</div><div><b>${t}</b><small>${a} · ${y}</small><p>${d}</p></div>`);
      const row = el("div", { class: "btn-row" });
      const play = el("button", { class: "btn small" }, "🎵 Put it on");
      play.addEventListener("click", () => { stage.classList.add("music"); const np = $(".now-playing", stage); np.classList.remove("hidden"); np.textContent = "🎵 Now playing: " + t + " (" + a + ")"; $$(".song", songs).forEach(x => x.classList.remove("on")); c.classList.add("on"); speak("Now playing: " + t + ", by " + a + "."); });
      row.append(play, el("a", { class: "btn ghost small", href: "https://www.youtube.com/results?search_query=" + encodeURIComponent(t + " " + a), target: "_blank", rel: "noopener" }, "▶ Listen on YouTube"));
      c.appendChild(row); songs.appendChild(c);
    });
  };
  const tabs = el("div", { class: "level-tabs" });
  [["us", "🇺🇸 American hits"], ["uk", "🇬🇧 British hits"], ["fr", "🇫🇷 French classics"], ["au", "🇦🇺 Aussie hits"]].forEach(([k, l]) => {
    const b = el("button", { class: "level-tab" + (k === h.key ? " active" : "") }, l);
    b.addEventListener("click", () => { $$(".level-tab", tabs).forEach(x => x.classList.toggle("active", x === b)); showSongs(k); });
    tabs.appendChild(b);
  });
  mu.append(tabs, songs); body.appendChild(mu); showSongs(h.key);
};

/* ---------- 4. Getting ready ---------- */
CH[3] = function (h, body, ci) {
  body.appendChild(el("p", { class: "lead" }, `The days before Christmas are busy! Visit each station: write a card, bake gingerbread, decorate a gingerbread house, design your ${h.sweater} and sing carols.`));
  const tabs = el("div", { class: "station-tabs" }); const area = el("div", { class: "station-area" });
  const ST = [["✉️", "Cards", stCards], ["🍪", "Baking", stBaking], ["🏠", "Gingerbread house", stHouse], ["🧶", h.key === "us" ? "Ugly sweater" : "Christmas jumper", stSweater], ["🎶", "Carols", stCarols]];
  ST.forEach(([ic, n, fn], k) => {
    const b = el("button", { class: "station" + (k === 0 ? " active" : "") }, `<span>${ic}</span>${n}`);
    b.addEventListener("click", () => { $$(".station", tabs).forEach(x => x.classList.toggle("active", x === b)); area.innerHTML = ""; fn(h, area, ci); SFX.pop(); });
    tabs.appendChild(b);
  });
  body.append(tabs, area); stCards(h, area, ci);
};
function stCards(h, a) {
  a.appendChild(el("p", {}, "Design a Christmas card for a friend. Choose a picture, a greeting and a message, then open the card!"));
  const wrap = el("div", { class: "card-designer" });
  const f = el("div", { class: "builder" });
  f.innerHTML = `<label>Picture<select class="cd-pic">${CARD_PICS.map(p => `<option>${p}</option>`).join("")}</select></label>
   <label>Greeting<select class="cd-gr">${CARD_GREETINGS.map(p => `<option>${p}</option>`).join("")}</select></label>
   <label>Message<select class="cd-msg">${CARD_MESSAGES.map(p => `<option>${p}</option>`).join("")}</select></label>
   <label>To<input class="cd-to" value="${h.guest.name}"></label><label>From<input class="cd-from" value="${state.name || "me"}"></label>`;
  const card = el("div", { class: "xcard" }, `<div class="xc-front"><span class="xc-pic"></span><b class="xc-gr"></b></div><div class="xc-inside"></div>`);
  const upd = () => {
    $(".xc-pic", card).textContent = $(".cd-pic", f).value; $(".xc-gr", card).textContent = $(".cd-gr", f).value;
    $(".xc-inside", card).innerHTML = `Dear ${$(".cd-to", f).value},<br><br>${$(".cd-msg", f).value}<br><br>Love,<br>${$(".cd-from", f).value}`;
  };
  f.addEventListener("input", upd); f.addEventListener("change", upd); upd();
  card.addEventListener("click", () => { card.classList.toggle("opened"); SFX.pop(); });
  const row = el("div", { class: "btn-row" });
  row.append(el("button", { class: "btn small", onclick: () => card.classList.toggle("opened") }, "📖 Open / close the card"), el("button", { class: "btn ghost small", onclick: () => speak($(".xc-gr", card).textContent + " " + $(".xc-inside", card).innerText) }, "🔊 Read it"));
  wrap.append(f, card); a.append(wrap, row);
}
function stBaking(h, a, ci) {
  a.appendChild(el("h4", {}, "🍪 Gingerbread men: the recipe"));
  const ing = el("div", { class: "ingredients" });
  RECIPE.ingredients.forEach(([e, t, fr]) => { const c = el("div", { class: "ing" }, `<span>${e}</span><div><b>${t}</b><small class="fr">${fr}</small></div>`); c.appendChild(sayBtn(t)); ing.appendChild(c); });
  a.appendChild(ing);
  if (h.key === "au") a.appendChild(el("p", { class: "tiny" }, "🇦🇺 Aussie favourites: <b>rum balls</b> (chocolate balls with a little rum), <b>shortbread</b> and <b>White Christmas</b>, a no-bake slice with rice bubbles and dried fruit. No oven: it's too hot!"));
  if (h.key === "fr") a.appendChild(el("p", { class: "tiny" }, "🇫🇷 In Alsace, families bake <b>bredele</b>: many kinds of little Christmas biscuits. In English, you can say: 'small Alsatian Christmas biscuits'."));
  const mg = miniGameBox("Put the steps in order", "Click the steps of the recipe in the right order. 🧑‍🍳 Look at the verbs: preheat, mix, add, stir, roll out, cut out, bake, decorate.");
  const order = el("ol", { class: "steps-done" }); const pool = el("div", { class: "steps-pool" }); const fb = el("div", { class: "fb" });
  let n = 0, errors = 0;
  shuffle(RECIPE.steps.map((s, i) => [s, i])).forEach(([s, i]) => {
    const b = el("button", { class: "step-chip", type: "button" }, s);
    b.addEventListener("click", () => {
      if (i === n) { n++; order.appendChild(el("li", {}, s)); b.remove(); SFX.ok(); speak(s); if (n === RECIPE.steps.length) { fb.className = "fb ok"; fb.textContent = `🎉 Your gingerbread men are ready! (${errors} mistake${errors === 1 ? "" : "s"})`; markChapter(ci); a.querySelector(".oven") && a.querySelector(".oven").classList.add("done"); } }
      else { errors++; SFX.no(); b.classList.add("shake"); setTimeout(() => b.classList.remove("shake"), 400); }
    });
    pool.appendChild(b);
  });
  mg.append(el("div", { class: "oven" }, "♨️🍪🍪🍪"), order, pool, fb); a.appendChild(mg);
}
function stHouse(h, a) {
  a.appendChild(el("p", {}, "Decorate your gingerbread house! Choose a sweet, then click on the house. Then describe it: <i>“There are three candy canes on the roof and…”</i>"));
  const st = el("div", { class: "stage st-kitchen" }, `<div class="gb-house" data-zone="house"><div class="gb-roof" data-zone="house"></div><div class="gb-body" data-zone="house"><div class="gb-door"></div><div class="gb-win"></div></div></div>`);
  const pal = el("div", { class: "deco-box" }); let cur = CANDIES[0];
  CANDIES.forEach((c, k) => { const b = el("button", { class: "deco" + (k === 0 ? " on" : "") }, c); b.addEventListener("click", () => { cur = c; $$(".deco", pal).forEach(x => x.classList.toggle("on", x === b)); }); pal.appendChild(b); });
  st.addEventListener("click", e => { if (!e.target.closest("[data-zone]")) return; const r = st.getBoundingClientRect(); const it = el("span", { class: "placed small" }, cur); it.style.left = (e.clientX - r.left) / r.width * 100 + "%"; it.style.top = (e.clientY - r.top) / r.height * 100 + "%"; st.appendChild(it); SFX.pop(); });
  a.append(st, pal, el("p", { class: "tiny" }, "🗣️ Useful: on the roof · next to the door · above the window · around the chimney · There is… / There are…"));
}
function stSweater(h, a) {
  const word = h.key === "us" ? "sweater" : "jumper";
  a.appendChild(el("p", {}, `Design the ugliest ${h.sweater} in the world! Then read the description aloud.`));
  if (h.key === "au") a.appendChild(el("p", { class: "tiny" }, "🇦🇺 In December it's 30°C in Australia! Aussies say <b>jumper</b> (like the British), but at Christmas many people prefer a funny <b>Christmas T-shirt</b>, a Santa hat… and thongs!"));
  const f = el("div", { class: "builder" });
  const sel = (cls, arr) => `<select class="${cls}">${arr.map((x, i) => `<option value="${i}">${x[0]}</option>`).join("")}</select>`;
  f.innerHTML = `<label>Colour${sel("sw-c", SWEATER.colors)}</label><label>On the front${sel("sw-m", SWEATER.motifs)}</label><label>Pattern${sel("sw-p", SWEATER.patterns)}</label><label>Extra${sel("sw-e", SWEATER.extras)}</label>`;
  const view = el("div", { class: "sweater-view" }); const desc = el("div", { class: "spot-info" });
  const upd = () => {
    const c = SWEATER.colors[$(".sw-c", f).value], m = SWEATER.motifs[$(".sw-m", f).value], p = SWEATER.patterns[$(".sw-p", f).value], x = SWEATER.extras[$(".sw-e", f).value];
    const row = p[1] ? `<text x="50" y="22" font-size="7" text-anchor="middle">${(p[1] + " ").repeat(6)}</text><text x="50" y="94" font-size="7" text-anchor="middle">${(p[1] + " ").repeat(6)}</text>` : "";
    const ex = x[1] ? `<text x="16" y="58" font-size="7">${x[1]}</text><text x="78" y="58" font-size="7">${x[1]}</text>` : "";
    view.innerHTML = `<svg viewBox="0 0 100 100"><path d="M30 8 L42 8 Q50 16 58 8 L70 8 L96 30 L86 46 L76 38 L76 98 L24 98 L24 38 L14 46 L4 30 Z" fill="${c[1]}" stroke="#0003" stroke-width="1"/><rect x="24" y="90" width="52" height="8" fill="#fff3"/>${row}${ex}<text x="50" y="66" font-size="26" text-anchor="middle">${m[1]}</text></svg>`;
    const s = `My ${word} is ${c[0]}. There's ${m[0]} on the front` + (p[1] ? `, with ${p[0]} all over it` : "") + (x[1] ? `, and it has ${x[0]}` : "") + `. I think it's hilarious!`;
    desc.innerHTML = `🗣️ <b>${s}</b> `; desc.appendChild(sayBtn(s));
  };
  f.addEventListener("change", upd); upd();
  a.append(f, view, desc);
}
function stCarols(h, a, ci) {
  a.appendChild(el("p", {}, "Carol singers go from door to door, or sing in the street and at church. Complete the lyrics of these traditional carols!"));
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
      fb.className = "fb " + (good === selects.length ? "ok" : "no"); fb.textContent = good === selects.length ? "🎉 Perfect! Now sing it! 🎤" : `${good}/${selects.length}, try again!`;
      if (good === selects.length) { SFX.win(); markChapter(ci); } else SFX.no();
    } }, "✔ Check"), el("button", { class: "btn ghost", onclick: () => speak(c.lines.map(l => l[0].replace(/[{}]/g, "")).join(" ")) }, "🔊 Read the lyrics"),
      el("a", { class: "btn ghost", href: "https://www.youtube.com/results?search_query=" + encodeURIComponent(c.title.replace(/\(.*\)/, "") + " carol lyrics"), target: "_blank", rel: "noopener" }, "▶ Sing along on YouTube"));
    box.append(lyr, row, fb);
  };
  sel.addEventListener("change", show); a.append(sel, box); show();
}

/* ---------- 5. Christmas Eve ---------- */
CH[4] = function (h, body, ci) {
  body.appendChild(el("p", { class: "lead" }, `It's December 24th. Take a tour! Click a place on the map to go there.`));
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
  map.appendChild(el("div", { class: "stage-title" }, "🗺️ Christmas Eve tour"));
  body.append(map, scene);
  const showPlace = (p, isSanta) => {
    scene.innerHTML = "";
    const st = el("div", { class: "stage st-" + p.bg });
    st.appendChild(el("div", { class: "stage-title" }, `${p.icon} ${p.name}`));
    const row = el("div", { class: "people-row" });
    p.chars.forEach(([a, l]) => row.appendChild(person(a, "", l)));
    st.appendChild(row);
    const t = el("p", { class: "lead" }, p.text + " "); t.appendChild(sayBtn(p.text));
    scene.append(st, t, el("p", { class: "fr" }, p.fr));
    if (isSanta) {
      const mg = miniGameBox("Santa's busy schedule", "Choose the right verb for each task on Santa's to-do list.");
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
        fb.className = "fb " + (g === sels.length ? "ok" : "no"); fb.textContent = g === sels.length ? "🎅 Ho ho ho! Santa is ready to go!" : `${g}/${sels.length}: try again!`;
        if (g === sels.length) markChapter(ci); else SFX.no();
      } }, "✔ Check"), fb);
      scene.appendChild(mg);
    } else scene.appendChild(el("p", { class: "tiny" }, "🎅 Don't forget to visit the North Pole: Santa needs your help!"));
    scene.scrollIntoView({ behavior: "smooth", block: "nearest" });
  };
  showPlace(places[0], false);
};

/* ---------- 6. Santa's night ---------- */
CH[5] = function (h, body, ci) {
  const story = santaStory(h); let step = 0, past = false, auto = false;
  body.appendChild(el("p", { class: "lead" }, `Shhh… it's the night of the 24th. Watch what happens! Click <b>Next</b>, or play the whole story. Then switch to the <b>past simple</b> to tell the story the next morning.`));
  const st = el("div", { class: "stage st-night santa-stage s0" });
  const snack = h.key === "au" ? "🥤🍪🥕" : h.key === "us" ? "🥛🍪🥕" : h.key === "uk" ? "🍷🥧🥕" : "🥛🍪";
  st.innerHTML = `<div class="moon">🌕</div><div class="stars">✦ · ✧ · ✦ · ✧ · ✦</div>
   <div class="sn-house"><div class="sn-roof"></div><div class="sn-chimney"></div><div class="sn-room"><div class="sn-fire">🔥</div><div class="sn-stock">${h.key === "fr" ? "👞👞" : "🧦🧦"}</div><div class="sn-tree">🎄</div><div class="sn-gifts">🎁🎁🎁</div><div class="sn-snack">${snack}</div><div class="sn-bed">🛏️<span class="zz">💤</span></div></div></div>
   <div class="sn-sleigh">🦌🦌🛷</div><div class="sn-santa">🎅</div>`;
  const narr = el("div", { class: "narration" });
  const ctrl = el("div", { class: "btn-row" });
  const prev = el("button", { class: "btn ghost" }, "◀ Back"), next = el("button", { class: "btn" }, "Next ▶");
  const play = el("button", { class: "btn red" }, "▶ Play the whole story");
  const tense = el("button", { class: "btn gold" }, "⏪ Switch to the past simple");
  const draw = () => {
    st.className = "stage st-night santa-stage s" + step;
    const t = story[step][past ? 1 : 0];
    narr.innerHTML = `<span class="pill">${step + 1}/8 · ${past ? "Past simple" : "Present simple"}</span><p>${t}</p>`;
    narr.appendChild(sayBtn(t));
  };
  prev.addEventListener("click", () => { if (step > 0) { step--; draw(); } });
  next.addEventListener("click", () => { if (step < 7) { step++; draw(); speak(story[step][past ? 1 : 0]); } });
  tense.addEventListener("click", () => { past = !past; tense.textContent = past ? "⏩ Switch to the present simple" : "⏪ Switch to the past simple"; draw(); });
  play.addEventListener("click", () => {
    step = 0; auto = true; draw();
    const go = () => { if (!auto) return; speak(story[step][past ? 1 : 0], { onend: () => setTimeout(() => { if (step < 7 && auto) { step++; draw(); go(); } else auto = false; }, 900) }); };
    go();
  });
  ctrl.append(prev, next, play, tense);
  body.append(st, narr, ctrl); draw();
  const mg = miniGameBox("What happened last night?", "The next morning, the children tell the story. Click the sentences in the right order (past simple!).");
  const pool = el("div", { class: "steps-pool" }), done = el("ol", { class: "steps-done" }), fb = el("div", { class: "fb" }); let n = 0;
  shuffle(story.map((s, i) => [s[1], i])).forEach(([s, i]) => {
    const b = el("button", { class: "step-chip" }, s);
    b.addEventListener("click", () => { if (i === n) { n++; done.appendChild(el("li", {}, s)); b.remove(); SFX.ok(); if (n === 8) { fb.className = "fb ok"; fb.textContent = "🎉 What a magical night!"; markChapter(ci); } } else { SFX.no(); b.classList.add("shake"); setTimeout(() => b.classList.remove("shake"), 400); } });
    pool.appendChild(b);
  });
  mg.append(done, pool, fb); body.appendChild(mg);
};

/* ---------- 7. Christmas morning ---------- */
CH[6] = function (h, body, ci) {
  const when = h.key === "fr" ? "🕛 Midnight on the 24th… or 8 am on the 25th: it depends on the family!" : h.key === "au" ? "⏰ 6 am, December 25th. It's already 24°C and the kids are awake!" : "⏰ 6.30 am, December 25th. The kids are already awake!";
  body.appendChild(el("p", { class: "lead" }, `${when} Click on each present to open it, then choose the <b>polite</b> reaction.`));
  const st = el("div", { class: "stage st-morning" });
  st.appendChild(el("div", { class: "big-tree" }, "🎄"));
  st.appendChild(person(h.kids[0].av, h.kids[0].name, h.key === "uk" ? "Wake up! Father Christmas came!" : h.key === "fr" ? "Le Père Noël est passé !" : "Wake up! Santa came!", { cls: "pos-left" }));
  const gifts = el("div", { class: "gifts-row" });
  const panel = el("div", { class: "gift-panel" }, "🎁 Click a present!");
  const colors = ["#c0283a", "#1f7a4a", "#d4a73c", "#22315e", "#6b3fa0", "#2aa1b8"];
  let opened = 0;
  GIFTS.forEach((g, k) => {
    const b = el("button", { class: "present", type: "button", style: `--c:${colors[k]}` }, `<span class="lid"></span><span class="box"></span><span class="inside">${g.e}</span><span class="tag">From ${g.from}</span>`);
    b.addEventListener("click", () => {
      if (!b.classList.contains("open")) { b.classList.add("open"); SFX.pop(); }
      panel.innerHTML = `<div class="gp-head"><span class="gp-emoji">${g.e}</span><div><small>From ${g.from}</small><b>${g.n}</b><span class="fr">${g.fr}</span></div></div><p><b>What do you say?</b></p>`;
      const o = el("div", { class: "opts col" }); const fb = el("div", { class: "fb" }); let first = true;
      shuffle(g.r).forEach(([t, ok]) => {
        const ob = el("button", { class: "opt" }, t);
        ob.addEventListener("click", () => {
          if (ok) { ob.classList.add("right"); SFX.ok(); speak(t); fb.className = "fb ok"; fb.textContent = `✅ Lovely! ${g.from === "Santa" ? "🎅 Ho ho ho!" : g.from + " is so happy! 🥰"}`; $$(".opt", o).forEach(x => x.disabled = true); if (!b.dataset.done) { b.dataset.done = 1; opened++; if (opened === GIFTS.length) markChapter(ci, "🎁 All the presents are open!"); } }
          else { ob.classList.add("wrongpick"); SFX.no(); first = false; fb.className = "fb no"; fb.textContent = "😬 Oops! That's not very polite. Try again!"; }
        });
        o.appendChild(ob);
      });
      panel.append(o, fb);
    });
    gifts.appendChild(b);
  });
  st.appendChild(gifts);
  body.append(st, panel);
  body.appendChild(el("p", { class: "tiny" }, "🗣️ Useful: You shouldn't have! · How thoughtful! · It's exactly what I wanted! · I love it! · Thank you so much!"));
};

/* ---------- 8. Christmas dinner ---------- */
CH[7] = function (h, body, ci) {
  const dishes = DISHES[h.key];
  body.appendChild(el("p", { class: "lead" }, `${h.key === "fr" ? "The réveillon is served!" : h.key === "au" ? "Lunch is ready, in the backyard!" : "Dinner is ready!"} Click on the dishes to discover what's in them.`));
  const st = el("div", { class: "stage st-dining" });
  const top = el("div", { class: "table-people" }), bot = el("div", { class: "table-people" });
  const ppl = [h.host, h.partner, h.grandma, h.kids[0], h.kids[1], h.guest];
  ppl.slice(0, 3).forEach(p => top.appendChild(person(p.av, p.name, "")));
  ppl.slice(3).forEach(p => bot.appendChild(person(p.av, p.name, "")));
  const table = el("div", { class: "table" });
  const info = el("div", { class: "spot-info" }, "👆 Click a dish.");
  let passTarget = null, passN = 0, passGood = 0, firstTry = true;
  dishes.forEach(d => {
    const b = el("button", { class: "dish", type: "button" }, `<span>${d[0]}</span><small>${d[1]}</small>`);
    b.addEventListener("click", () => {
      SFX.pop();
      if (d[1] === "crackers") { const c = CRACKERS[Math.floor(Math.random() * CRACKERS.length)]; info.innerHTML = `💥 <b>BANG!</b> You get a paper crown 👑! <b>Joke:</b> ${c[0]} … <i>${c[1]}</i> `; speak(c[0] + " " + c[1]); return; }
      if (passTarget) {
        if (d === passTarget) { if (firstTry) passGood++; SFX.ok(); speak("Here you are!"); passN++; nextPass(true); } else { SFX.no(); firstTry = false; b.classList.add("shake"); setTimeout(() => b.classList.remove("shake"), 400); }
        return;
      }
      const offer = `Would you like some ${d[1]}?`;
      info.innerHTML = `<b>${d[0]} ${d[1]}</b> <span class="fr">(${d[2]})</span> · ${d[3]} <br>🗣️ <i>${offer}</i> · <i>Yes, please! / Just a little, thank you.</i> `;
      info.appendChild(sayBtn(d[1] + ". " + d[3] + " " + offer));
    });
    table.appendChild(b);
  });
  st.append(top, table, bot); body.append(st, info);
  const row = el("div", { class: "btn-row" });
  row.appendChild(el("button", { class: "btn gold", onclick: () => { st.classList.add("toast-anim"); SFX.bell(); speak(TOASTS[h.key]); info.innerHTML = "🥂 " + TOASTS[h.key]; setTimeout(() => st.classList.remove("toast-anim"), 1500); } }, "🥂 Make a toast"));
  body.appendChild(row);
  const mg = miniGameBox("Pass the dish, please!", "Someone at the table asks you for a dish. Listen and click on the right dish!");
  const q = el("div", { class: "mg-q" }); const fb = el("div", { class: "fb" });
  const hide = el("label", { class: "mini-check" }, `<input type="checkbox"> 🙈 Listening challenge (hide the text)`);
  let order = [];
  const nextPass = (afterOk) => {
    firstTry = true;
    if (afterOk) { fb.className = "fb ok"; fb.textContent = "✅ “Here you are!” “Thank you!”"; }
    if (passN >= 6) { passTarget = null; q.innerHTML = `🎉 Everybody has everything! ${passGood}/6 first time.`; markChapter(ci); return; }
    passTarget = order[passN];
    const asker = ppl[Math.floor(Math.random() * ppl.length)];
    const line = `Could you pass the ${passTarget[1]}, please?`;
    q.innerHTML = `<span class="pill">${passN + 1}/6</span> ${asker.av} <b>${asker.name}:</b> ${$("input", hide).checked ? "🎧 <i>Listen…</i>" : line} `;
    q.appendChild(sayBtn(line)); speak(line);
  };
  const start = el("button", { class: "btn red" }, "▶ Start");
  start.addEventListener("click", () => { order = shuffle(dishes.filter(d => d[1] !== "crackers")).slice(0, 6); passN = 0; passGood = 0; nextPass(false); });
  mg.append(el("div", { class: "btn-row" }), q, fb); $(".btn-row", mg).append(start, hide);
  body.appendChild(mg);
};

/* ---------- 9. The day after ---------- */
CH[8] = function (h, body, ci) {
  const A = AFTER[h.key];
  body.appendChild(el("h4", {}, A.title));
  const t = el("p", { class: "lead" }, A.text + " "); t.appendChild(sayBtn(A.text));
  body.append(t, el("p", { class: "fr" }, A.fr));
  const st = el("div", { class: "stage st-" + (h.key === "au" ? "beach" : h.key === "uk" ? "walk" : h.key === "us" ? "mall" : "room") });
  const youP = person("🙂", "You", "", { cls: "pos-left" }), other = person(A.other, "", "", { cls: "pos-right" });
  st.append(youP, other); body.appendChild(st);
  const mg = miniGameBox("Choose the right answer", "Read (or listen to) the other person, then choose the most natural and correct answer.");
  const o = el("div", { class: "opts col" }); const fb = el("div", { class: "fb" }); const log = el("div", { class: "dialogue-mini" });
  let k = 0;
  const setB = (p, t) => { let b = $(".p-bubble", p); if (!b) { b = el("div", { class: "p-bubble" }); p.appendChild(b); } b.textContent = t; };
  const turn = () => {
    if (k >= A.turns.length) { o.innerHTML = ""; fb.className = "fb ok"; fb.textContent = "🎉 Great conversation!"; markChapter(ci); return; }
    const [line, opts] = A.turns[k];
    setB(other, line); speak(line, { pitch: .9 }); log.appendChild(el("div", { class: "dm-line" }, `<span>${A.other}</span> ${line}`));
    o.innerHTML = "";
    shuffle(opts.map((x, i) => [x, i === 0])).forEach(([x, ok]) => {
      const b = el("button", { class: "opt" }, x);
      b.addEventListener("click", () => {
        if (ok) { SFX.ok(); setB(youP, x); speak(x); log.appendChild(el("div", { class: "dm-line you" }, `<span>🙂</span> ${x}`)); fb.textContent = ""; k++; setTimeout(turn, 1200); }
        else { SFX.no(); b.classList.add("wrongpick"); fb.className = "fb no"; fb.textContent = "❌ That's not correct English. Try another answer!"; }
      });
      o.appendChild(b);
    });
  };
  mg.append(log, o, fb); body.appendChild(mg); turn();
  const lo = el("div", { class: "card" }, `<h4>🥪 Leftover ideas</h4><p>${h.key === "au" ? "Ham, ham and more ham! Ham sandwiches, ham and eggs for breakfast, cold prawns… and the last piece of pavlova." : h.key === "us" ? "Turkey sandwiches with cranberry sauce, turkey soup, pie for breakfast!" : h.key === "uk" ? "Turkey sandwiches, 'bubble and squeak' (fried leftover vegetables), cold meat with pickles." : "Cold capon, the last oysters, cheese… and the end of the Yule log!"}</p>`);
  body.appendChild(lo);
};

/* ---------- 10. Thank you ---------- */
CH[9] = function (h, body, ci) {
  const guest = h.guest, host = h.host;
  body.appendChild(el("p", { class: "lead" }, `You are ${guest.name}. Write a thank-you note to ${host.name} and send it!`));
  const f = el("div", { class: "builder" });
  const opt = (cls, arr) => `<select class="${cls}">${arr.map(x => `<option>${x}</option>`).join("")}</select>`;
  f.innerHTML = `<label>Thank you for…${opt("ty-for", ["having us", "inviting us", "the wonderful dinner", "a magical Christmas"])}</label>
   <label>We had…${opt("ty-time", ["a wonderful time", "such a lovely evening", "so much fun", "an unforgettable Christmas"])}</label>
   <label>The best dish was…${opt("ty-dish", DISHES[h.key].filter(d => d[1] !== "crackers").map(d => d[1]))}</label>
   <label>It was…${opt("ty-adj", ["absolutely delicious", "amazing", "the best I've ever had"])}</label>
   <label>My favourite moment was…${opt("ty-mom", ["opening the presents", "singing carols together", "the toast", "playing games with the kids", "the conversation at the table"])}</label>
   <label>Ending${opt("ty-end", ["Happy New Year!", "See you very soon!", "Next year, it's our turn!"])}</label>`;
  const note = el("div", { class: "letter" });
  const upd = () => { note.textContent = `Dear ${host.name},\n\nThank you so much for ${$(".ty-for", f).value}. We had ${$(".ty-time", f).value}!\n\nThe ${$(".ty-dish", f).value} was ${$(".ty-adj", f).value}, and my favourite moment was ${$(".ty-mom", f).value}.\n\n${$(".ty-end", f).value}\n\nWith love,\n${guest.name}`; };
  f.addEventListener("change", upd); upd();
  body.append(f, note);
  const st = el("div", { class: "stage st-room small-stage" });
  const gP = person(guest.av, guest.name, "", { cls: "pos-left" }), hP = person(host.av, host.name, "", { cls: "pos-right" });
  st.append(gP, hP); body.appendChild(st);
  const mrow = el("div", { class: "medium-row" }); let medium = MEDIUMS[0];
  MEDIUMS.forEach((m, k) => { const b = el("button", { class: "medium" + (k === 0 ? " active" : "") }, `<span>${m.icon}</span>${m.name}`); b.addEventListener("click", () => { medium = m; $$(".medium", mrow).forEach(x => x.classList.toggle("active", x === b)); }); mrow.appendChild(b); });
  const send = el("button", { class: "btn red big" }, "📤 Send my thank-you note");
  send.addEventListener("click", () => {
    fly(st, [14, 40], [80, 40], medium.fly, 1300, () => {
      $(".p-av", hP).textContent = "🥰";
      const line = "Aww, how lovely! Thank you for coming. Happy New Year!";
      let b = $(".p-bubble", hP); if (!b) { b = el("div", { class: "p-bubble" }); hP.appendChild(b); } b.textContent = line; speak(line, { pitch: 1.1 });
      markChapter(ci, "💌 Note sent! Christmas is complete!");
      fin.classList.remove("hidden");
    });
  });
  const fin = el("div", { class: "finale hidden" }, `<h3>🎉 Congratulations! You lived a Christmas in ${h.country}!</h3><p>Now visit another home and compare the traditions.</p>`);
  fin.appendChild(el("button", { class: "btn gold", onclick: () => { state.home = null; save(); renderExperience(); $("#panel-experience").scrollIntoView({ behavior: "smooth" }); } }, "🏘️ Visit another home"));
  body.append(el("h4", {}, "How do you want to send it?"), mrow, send, fin);
};

/* =========================================================
   3 CHRISTMASES (new interactive version)
   ========================================================= */
function renderCulture() {
  const root = $("#cultureArea"); root.innerHTML = "";
  // --- Christmas clock
  const ck = el("div", { class: "card clock-card" }, `<h3>🕰️ The Christmas Clock</h3><p>Move the clock: what is happening in each home at this moment?</p><p class="fr">Déplacez l’horloge : que se passe-t-il dans chaque maison à ce moment-là ?</p>`);
  const slider = el("input", { type: "range", min: 0, max: CLOCK.length - 1, value: 0, class: "clock-range" });
  const label = el("div", { class: "clock-label" });
  const ticks = el("div", { class: "clock-ticks" }, CLOCK.map((c, i) => `<span data-i="${i}">${c[0].replace(" · ", "<br>")}</span>`).join(""));
  const cols = el("div", { class: "clock-cols" });
  const homes = [HOMES.us, HOMES.uk, HOMES.fr, HOMES.au];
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
  const play = el("button", { class: "btn red small" }, "▶ Play the clock");
  play.addEventListener("click", () => { clearInterval(playT); slider.value = 0; upd(); playT = setInterval(() => { if (+slider.value >= CLOCK.length - 1 || !document.body.contains(play)) { clearInterval(playT); return; } slider.value = +slider.value + 1; upd(); SFX.bell(); }, 3500); });
  ck.append(label, slider, ticks, el("div", { class: "btn-row" }), cols);
  $(".btn-row", ck).appendChild(play);
  root.appendChild(ck); upd();
  // --- Passport
  state.passport = state.passport || {};
  const pp = el("div", { class: "card passport" }, `<h3>🛂 Your Christmas Passport</h3><p>For each topic, flip the four cards to discover the answer. When you have flipped all four, you get a stamp! <span class="pill" id="stampCount"></span></p>`);
  const grid = el("div", { class: "pp-grid" });
  const countStamps = () => { $("#stampCount").textContent = `🏅 ${Object.keys(state.passport).length}/${COMPARE.length} stamps`; };
  COMPARE.forEach((row, ti) => {
    const r = el("div", { class: "pp-row" + (state.passport[ti] ? " stamped" : "") }, `<div class="pp-topic">${row[0]}<span class="stamp">🏅</span></div>`);
    const flipped = new Set();
    homes.forEach((h, k) => {
      const f = el("button", { class: "flip", type: "button" }, `<div class="flip-in"><div class="flip-front">${h.flag}<small>Click!</small></div><div class="flip-back">${row[k + 1]}</div></div>`);
      f.addEventListener("click", () => { f.classList.toggle("on"); SFX.pop(); if (f.classList.contains("on")) speak(row[k + 1]); flipped.add(k); if (flipped.size === homes.length && !state.passport[ti]) { state.passport[ti] = true; r.classList.add("stamped"); SFX.ok(); save(); countStamps(); if (Object.keys(state.passport).length === COMPARE.length) { confetti(); toast("🛂 Your passport is complete!"); } } });
      r.appendChild(f);
    });
    grid.appendChild(r);
  });
  pp.appendChild(grid); root.appendChild(pp); countStamps();
  // --- Quiz
  const qz = el("div", {}); root.appendChild(el("h3", { class: "sub-h" }, "🧩 Quiz: USA, UK, France or Australia?"));
  root.appendChild(qz);
  const opts = ["USA 🇺🇸", "UK 🇬🇧", "France 🇫🇷", "Australia 🇦🇺"];
  renderExercise(qz, { id: "culture", title: "Which country is it?", level: 1, instr: "Read each sentence and choose the country.", type: "mcq", items: CULTURE_QUIZ.map(([q, a]) => [q, [a, ...opts.filter(o => o !== a)], "Look at your passport and the clock!"]) });
  // --- summaries + cheat sheet
  const det = el("details", { class: "key-phrases" }, `<summary>📖 Read the summaries for each country</summary>`);
  const cc = el("div", { class: "country-cards" });
  COUNTRIES.forEach(c => { const card = el("div", { class: "country " + c.cls }, `<div class="country-top"><h3>${c.flag} ${c.name}</h3><div>${c.sub}</div></div><ul>${c.points.map(p => `<li>${p}</li>`).join("")}</ul>`); cc.appendChild(card); });
  det.appendChild(cc); root.appendChild(det);
  const det2 = el("details", { class: "key-phrases" }, `<summary>📋 Cheat sheet: the full comparison table</summary><div class="table-wrap"><table class="compare"><tr><th></th><th>🇺🇸 USA</th><th>🇬🇧 UK</th><th>🇫🇷 France</th><th>🇦🇺 Australia</th></tr>${COMPARE.map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td><td>${r[4]}</td></tr>`).join("")}</table></div>`);
  root.appendChild(det2);
}

/* =========================================================
   SPEAKING DICE (end of each grammar unit)
   ========================================================= */
function speakDice(u, a) {
  const box = el("div", { class: "dice-box" }, `<div class="mg-head"><span class="mg-badge live">👩‍🏫 Play together</span><h4>🎲 Speaking dice: ${u.title}</h4></div><p class="ex-instr">Roll the dice and answer out loud, using the grammar of this unit. Your teacher can roll too!</p>`);
  const die = el("button", { class: "die", type: "button" }, "🎲");
  const out = el("div", { class: "dice-out" }, "Click the dice!");
  const timer = el("span", { class: "pill red" }, "");
  let t = null;
  die.addEventListener("click", () => {
    die.classList.remove("roll"); void die.offsetWidth; die.classList.add("roll"); SFX.pop();
    const p = SPEAK_DICE[u.id]; const n = Math.floor(Math.random() * p.length);
    setTimeout(() => {
      die.textContent = ["⚀", "⚁", "⚂", "⚃", "⚄", "⚅"][n];
      out.innerHTML = `<b>${p[n]}</b> `; out.appendChild(sayBtn(p[n]));
      clearInterval(t); let s = 45; timer.textContent = "⏱ " + s;
      t = setInterval(() => { s--; timer.textContent = s > 0 ? "⏱ " + s : "⏰ Time!"; if (s <= 0 || !document.body.contains(timer)) { clearInterval(t); if (s <= 0) SFX.bell(); } }, 1000);
    }, 600);
  });
  const row = el("div", { class: "dice-row" }); row.append(die, out, timer);
  box.appendChild(row); a.appendChild(box);
}

/* =========================================================
   GAME LOBBY
   ========================================================= */
const LIVE_GAMES = [
  { id: "quizshow", icon: "🏆", name: "Christmas Quiz Show", sub: "Teams · 25 questions", fn: liveQuizShow },
  { id: "wheel", icon: "🎡", name: "Spin the Wheel", sub: "Speaking topics", fn: liveWheel },
  { id: "taboo", icon: "🤐", name: "Christmas Taboo", sub: "Describe without saying…", fn: liveTaboo },
  { id: "rather", icon: "🤔", name: "Would You Rather?", sub: "Give your opinion", fn: liveRather },
  { id: "gift", icon: "🎁", name: "Guess the Gift", sub: "20 questions", fn: liveGift },
  { id: "truths", icon: "🤥", name: "Two Truths & a Lie", sub: "Find the lie!", fn: liveTruths },
  { id: "bingo", icon: "🎯", name: "Christmas Bingo", sub: "Listen and mark", fn: liveBingo },
  { id: "minute", icon: "⏱️", name: "Just a Minute", sub: "Speak for 60 seconds", fn: liveMinute }
];
function renderGameMenu() {
  const m = $("#gameMenu"); m.innerHTML = "";
  const sec = (title, sub, list, cls) => {
    m.appendChild(el("div", { class: "lobby-head" }, `<h3>${title}</h3><p>${sub}</p>`));
    const g = el("div", { class: "lobby-grid" });
    list.forEach((x, i) => {
      const b = el("button", { class: "game-tile " + cls + " gt" + (i % 9), "data-game": x.id }, `<span class="gstars"></span><span class="gi">${x.icon}</span><b>${x.name}</b><small>${x.sub}</small><span class="play-now">▶ Play</span>`);
      b.addEventListener("click", () => { $$(".game-tile").forEach(t => t.classList.toggle("active", t === b)); SFX.pop(); x.fn(); $("#gameArea").scrollIntoView({ behavior: "smooth", block: "start" }); });
      g.appendChild(b);
    });
    m.appendChild(g);
  };
  sec("🧑‍🎄 Play on your own", "Practise alone, between lessons. Win up to 3 stars ⭐ in each game.", GAMES, "solo");
  sec("👩‍🏫 Play together in class", "Games to play live with your teacher (perfect on Google Meet: share the screen!).", LIVE_GAMES, "live");
}
function liveShell(title, how) {
  const s = gameShell(title, "");
  s.card.classList.add("live-card");
  s.card.insertBefore(el("div", { class: "how-to" }, "👩‍🏫 <b>How to play:</b> " + how), s.card.children[1]);
  return s;
}

/* ---- Quiz show ---- */
let QS = null;
function liveQuizShow() {
  const { card, pills } = liveShell("🏆 The Christmas Quiz Show", "Two teams (teacher vs learner, or two learners). Choose a category and a value. Answer correctly to win the points! The teacher clicks 'Show the answer' and gives the points.");
  QS = QS || { a: "Team Santa 🎅", b: "Team Rudolph 🦌", sa: 0, sb: 0, used: {} };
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
      const give = (s) => { if (s) QS[s] += (v + 1) * 100; QS.used[key] = true; b.classList.add("used"); drawScore(); m.remove(); s ? SFX.win() : SFX.no(); if (Object.keys(QS.used).length === 25) { award("quizshow", 3); card.appendChild(el("div", { class: "result-big" }, `🏆 ${QS.sa === QS.sb ? "It's a draw!" : (QS.sa > QS.sb ? QS.a : QS.b) + " wins!"}`)); confetti(60); } else award("quizshow", 1); };
      row.append(el("button", { class: "btn ghost", onclick: () => ans.classList.remove("hidden") }, "👀 Show the answer"), el("button", { class: "btn", onclick: () => give("sa") }, "+ " + QS.a), el("button", { class: "btn red", onclick: () => give("sb") }, "+ " + QS.b), el("button", { class: "btn ghost", onclick: () => give(null) }, "Nobody"));
      box.append(ans, row); m.appendChild(box); document.body.appendChild(m);
    });
    board.appendChild(b);
  });
  pills.appendChild(el("button", { class: "btn ghost small", onclick: () => { QS = null; liveQuizShow(); } }, "♻️ New game"));
  card.append(sc, board); drawScore();
}

/* ---- Wheel ---- */
let wheelRot = 0;
function liveWheel() {
  const { card } = liveShell("🎡 Spin the Wheel", "Spin the wheel. Answer the question out loud for 30 seconds. Then the teacher asks a follow-up question. Take turns!");
  const wrap = el("div", { class: "wheel-wrap" });
  const cv = el("canvas", { width: 380, height: 380, class: "wheel" });
  const ptr = el("div", { class: "wheel-ptr" }, "▼");
  const out = el("div", { class: "wheel-out" }, "Click SPIN!");
  const spin = el("button", { class: "btn red big" }, "🎡 SPIN!");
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
  const { card, pills } = liveShell("🤐 Christmas Taboo", "One person sees the card and describes the word WITHOUT saying it or the 4 taboo words. The other person guesses. 60 seconds per round! (On Google Meet: the learner describes, or the teacher hides the card for the guesser.)");
  const deck = shuffle(TABOO); let i = 0, score = 0, time = 60, t = null, hidden = false;
  const sp = pill("✅ 0"), tp = pill("⏱ 60", "red"); pills.append(sp, tp);
  const cardEl = el("div", { class: "taboo-card" });
  const draw = () => { const [w, f] = deck[i % deck.length]; cardEl.innerHTML = hidden ? `<div class="tb-word">🙈</div><p>Card hidden: listen and guess!</p>` : `<div class="tb-word">${w}</div><div class="tb-no">${f.map(x => `<span>🚫 ${x}</span>`).join("")}</div>`; };
  const row = el("div", { class: "btn-row", style: "justify-content:center" });
  const start = el("button", { class: "btn red" }, "▶ Start (60 s)");
  start.addEventListener("click", () => { clearInterval(t); time = 60; score = 0; sp.textContent = "✅ 0"; t = setInterval(() => { time--; tp.textContent = "⏱ " + time; if (time <= 0 || !document.body.contains(tp)) { clearInterval(t); if (time <= 0) { SFX.win(); cardEl.innerHTML = `<div class="tb-word">⏰ ${score} words!</div>`; award("taboo", score >= 6 ? 3 : score >= 3 ? 2 : 1); } } }, 1000); });
  row.append(start,
    el("button", { class: "btn", onclick: () => { score++; sp.textContent = "✅ " + score; SFX.ok(); i++; draw(); } }, "✅ Got it!"),
    el("button", { class: "btn ghost", onclick: () => { i++; draw(); } }, "⏭ Skip"),
    el("button", { class: "btn ghost", onclick: () => { SFX.no(); score = Math.max(0, score - 1); sp.textContent = "✅ " + score; i++; draw(); } }, "🚫 Taboo word said!"),
    el("button", { class: "btn ghost", onclick: () => { hidden = !hidden; draw(); } }, "🙈 Hide / show the card"));
  card.append(cardEl, row); draw();
}

/* ---- Would you rather ---- */
function liveRather() {
  const { card } = liveShell("🤔 Would You Rather…?", "Choose one option and explain why. Then ask your teacher! Use: I'd rather… because… / I'd prefer to… / Personally, I'd choose…");
  const deck = shuffle(WOULD_RATHER); let i = 0;
  const area = el("div");
  const draw = () => {
    area.innerHTML = ""; const [a, b] = deck[i % deck.length];
    area.appendChild(el("h3", { class: "center" }, "Would you rather…"));
    const r = el("div", { class: "rather" });
    const frame = el("div", { class: "spot-info" }, "👆 Choose!");
    [a, b].forEach((o, k) => {
      const btn = el("button", { class: "rather-opt ro" + k }, o);
      btn.addEventListener("click", () => { $$(".rather-opt", r).forEach(x => x.classList.toggle("on", x === btn)); SFX.pop(); const s = `I'd rather ${o.replace(/[\u{1F000}-\u{1FFFF}\u{2600}-\u{27BF}\u{FE0F}]/gu, "").trim()} because…`; frame.innerHTML = `🗣️ <b>${s}</b> <br><span class="tiny">Then ask: “What about you? Would you rather… or…?”</span>`; });
      r.appendChild(btn); if (k === 0) r.appendChild(el("div", { class: "or" }, "OR"));
    });
    area.append(r, frame);
    const q = `Would you rather ${a} or ${b}?`; area.appendChild(sayBtn(q));
    area.appendChild(el("button", { class: "btn gold", style: "margin-left:8px", onclick: () => { i++; draw(); award("rather", 1); } }, "Next question ▶"));
  };
  card.appendChild(area); draw();
}

/* ---- Guess the gift ---- */
function liveGift() {
  const { card } = liveShell("🎁 Guess the Gift (20 questions)", "The teacher (or the learner) secretly looks at the mystery gift with 'Peek'. The other person asks yes/no questions to guess it. Maximum 20 questions!");
  let gift = null, n = 0;
  const box = el("div", { class: "mystery" }, "🎁"); const info = el("div", { class: "center" });
  const counter = pill("Questions: 0/20");
  const log = el("div", { class: "gift-log" });
  const row = el("div", { class: "btn-row", style: "justify-content:center" });
  const wrapBtn = el("button", { class: "btn red" }, "🎁 Wrap a new mystery gift");
  const peek = el("button", { class: "btn ghost" }, "👀 Peek (secret!)");
  wrapBtn.addEventListener("click", () => { gift = MYSTERY_GIFTS[Math.floor(Math.random() * MYSTERY_GIFTS.length)]; n = 0; counter.textContent = "Questions: 0/20"; log.innerHTML = ""; box.textContent = "🎁"; box.classList.remove("open"); info.textContent = "A new mystery gift is ready!"; SFX.pop(); });
  peek.addEventListener("click", () => { if (!gift) return; box.textContent = gift[0]; info.textContent = gift[1]; setTimeout(() => { box.textContent = "🎁"; info.textContent = "Shhh! 🤫"; }, 1600); });
  const ans = (yes) => { if (!gift) return; n++; counter.textContent = `Questions: ${n}/20`; log.prepend(el("span", { class: "chip " + (yes ? "ok" : "no") }, `${n}. ${yes ? "Yes ✅" : "No ❌"}`)); yes ? SFX.ok() : SFX.no(); if (n >= 20) { info.innerHTML = "⏰ 20 questions! Last guess…"; } };
  const reveal = el("button", { class: "btn gold" }, "🎉 Reveal the gift");
  reveal.addEventListener("click", () => { if (!gift) return; box.textContent = gift[0]; box.classList.add("open"); info.innerHTML = `It's <b>${gift[1]}</b>! Found in ${n} questions.`; speak("It's " + gift[1] + "!"); SFX.win(); award("gift", n <= 10 ? 3 : n <= 15 ? 2 : 1); });
  row.append(wrapBtn, peek, el("button", { class: "btn", onclick: () => ans(true) }, "✅ Yes"), el("button", { class: "btn red", onclick: () => ans(false) }, "❌ No"), reveal);
  const helpers = el("div", { class: "card" }, "<h4>💡 Questions you can ask</h4>");
  const hl = el("div", { class: "opts" });
  GIFT_QUESTIONS.forEach(q => { const b = el("button", { class: "opt" }, q); b.addEventListener("click", () => speak(q)); hl.appendChild(b); });
  helpers.appendChild(hl);
  const cRow = el("div", { class: "btn-row", style: "justify-content:center" }); cRow.appendChild(counter);
  card.append(box, info, cRow, row, log, helpers);
}

/* ---- Two truths ---- */
function liveTruths() {
  const { card } = liveShell("🤥 Two Truths and a Lie", "Read the three sentences: two are true, one is a lie. Find the lie! Then play with your teacher: say 3 sentences about YOUR Christmas (2 true, 1 false) and let the other person guess.");
  const deck = shuffle(TWO_TRUTHS); let i = 0, score = 0;
  const area = el("div");
  const draw = () => {
    area.innerHTML = "";
    if (i >= deck.length) { area.innerHTML = `<div class="result-big">🎉 ${score}/${deck.length}</div>`; award("truths", score >= 5 ? 3 : score >= 3 ? 2 : 1); area.appendChild(yourTurn()); return; }
    const s = deck[i]; const o = el("div", { class: "opts col" }); const fb = el("div", { class: "fb" });
    area.appendChild(el("p", {}, `<span class="pill">${i + 1}/${deck.length}</span> Which one is the lie? 🤥`));
    [0, 1, 2].forEach(k => {
      const b = el("button", { class: "opt big-opt" }, s[k]);
      b.addEventListener("click", () => {
        const ok = k === s[3]; if (ok) score++;
        $$(".opt", o).forEach((x, j) => { x.disabled = true; if (j === s[3]) x.classList.add("wrongpick"); else x.classList.add("right"); });
        ok ? SFX.ok() : SFX.no(); fb.className = "fb " + (ok ? "ok" : "no"); fb.textContent = ok ? "✅ Well spotted! The red one is the lie." : "❌ No! The red one is the lie; the green ones are true.";
        setTimeout(() => { i++; draw(); }, 2200);
      });
      o.appendChild(b);
    });
    area.append(o, fb);
  };
  const yourTurn = () => el("div", { class: "card" }, `<h4>🗣️ Your turn!</h4><p>Tell your teacher three sentences about your Christmas. Two are true, one is false!</p><ul><li>Every year, I… / When I was a child, I…</li><li>Last Christmas, I… / I've never…</li><li>My family always… / On the 24th, we…</li></ul><p><b>Guesser:</b> “I think number 2 is the lie, because…”</p>`);
  card.append(area, yourTurn()); draw();
}

/* ---- Bingo ---- */
function liveBingo() {
  const { card, pills } = liveShell("🎯 Christmas Bingo", "Each player has a card. The caller (the teacher, or the computer 🔊) reads a DEFINITION. If you have the word, click it! Line, column or diagonal = BINGO!");
  const seen = new Set(), pool = [];
  shuffle(allWords()).forEach(w => { if (!seen.has(w[0]) && pool.length < 24 && !/^to /i.test(w[1]) && shortEn(w).length <= 16) { seen.add(w[0]); pool.push(w); } });
  const cardWords = shuffle(pool).slice(0, 16); const called = new Set(); let order = shuffle(pool);
  const grid = el("div", { class: "bingo" });
  cardWords.forEach(w => { const c = el("button", { class: "bingo-cell" }, `<span>${w[0]}</span>${shortEn(w)}`); c._w = w; c.addEventListener("click", () => { c.classList.toggle("marked"); SFX.pop(); }); grid.appendChild(c); });
  const caller = el("div", { class: "caller" }, "📣 Click 'Call' to start!");
  const callBtn = el("button", { class: "btn red" }, "📣 Call a word");
  const reveal = el("button", { class: "btn ghost small" }, "👀 Show the word");
  let cur = null;
  callBtn.addEventListener("click", () => {
    if (!order.length) { caller.textContent = "All words called!"; return; }
    cur = order.pop(); called.add(cur); SFX.bell();
    caller.innerHTML = `<span class="pill">${called.size}</span> <b>${cur[3]}</b> `; caller.appendChild(sayBtn(cur[3])); speak(cur[3]);
  });
  reveal.addEventListener("click", () => { if (cur) { caller.innerHTML += ` → <b>${cur[1]}</b> ${cur[0]}`; } });
  const check = el("button", { class: "btn gold" }, "🎉 BINGO!");
  check.addEventListener("click", () => {
    const cells = $$(".bingo-cell", grid); const ok = i => cells[i].classList.contains("marked") && called.has(cells[i]._w);
    const lines = []; for (let r = 0; r < 4; r++) { lines.push([0, 1, 2, 3].map(c => r * 4 + c)); lines.push([0, 1, 2, 3].map(c => c * 4 + r)); }
    lines.push([0, 5, 10, 15], [3, 6, 9, 12]);
    const win = lines.find(l => l.every(ok));
    if (win) { win.forEach(i => cells[i].classList.add("win")); SFX.win(); confetti(60); award("bingo", 3); toast("🎯 BINGO!"); }
    else { SFX.no(); toast("Not yet! Check your words…"); }
  });
  pills.appendChild(el("button", { class: "btn ghost small", onclick: liveBingo }, "🔀 New card"));
  const row = el("div", { class: "btn-row" }); row.append(callBtn, reveal, check);
  card.append(caller, row, grid);
}

/* ---- Just a minute ---- */
function liveMinute() {
  const { card } = liveShell("⏱️ Just a Minute", "Speak for 60 seconds about the topic, without stopping! The listener counts the hesitations (‘euh…’) and the repetitions. Then swap!");
  const sel = el("select", { class: "gap-select" }, MINUTE_TOPICS.map(t => `<option>${t}</option>`).join(""));
  const rnd = el("button", { class: "btn ghost small" }, "🎲 Random topic");
  rnd.addEventListener("click", () => { sel.selectedIndex = Math.floor(Math.random() * MINUTE_TOPICS.length); topic.textContent = sel.value; SFX.pop(); });
  const topic = el("h3", { class: "center minute-topic" }, MINUTE_TOPICS[0]);
  sel.addEventListener("change", () => topic.textContent = sel.value);
  const big = el("div", { class: "big-timer huge" }, "60");
  let t = null, s = 60, hes = 0, rep = 0;
  const hp = pill("😶 Hesitations: 0"), rp = pill("🔁 Repetitions: 0");
  const start = el("button", { class: "btn red big" }, "▶ Start");
  start.addEventListener("click", () => { clearInterval(t); s = 60; hes = 0; rep = 0; hp.textContent = "😶 Hesitations: 0"; rp.textContent = "🔁 Repetitions: 0"; big.textContent = s; SFX.bell(); t = setInterval(() => { s--; big.textContent = s; if (s <= 10) big.classList.add("hot"); if (s <= 0 || !document.body.contains(big)) { clearInterval(t); big.classList.remove("hot"); if (s <= 0) { big.textContent = "⏰"; SFX.win(); award("minute", hes + rep <= 2 ? 3 : hes + rep <= 5 ? 2 : 1); } } }, 1000); });
  const row = el("div", { class: "btn-row", style: "justify-content:center" });
  row.append(start, el("button", { class: "btn ghost", onclick: () => { hes++; hp.textContent = "😶 Hesitations: " + hes; SFX.no(); } }, "+ 😶 Hesitation"), el("button", { class: "btn ghost", onclick: () => { rep++; rp.textContent = "🔁 Repetitions: " + rep; SFX.no(); } }, "+ 🔁 Repetition"), el("button", { class: "btn ghost", onclick: () => { clearInterval(t); } }, "⏸ Pause"));
  const top = el("div", { class: "btn-row", style: "justify-content:center" }); top.append(sel, rnd);
  const counts = el("div", { class: "btn-row", style: "justify-content:center" }); counts.append(hp, rp);
  card.append(top, topic, big, row, counts);
}

/* ---------- dialogue avatars ---------- */
const AVATARS = { Emma: "👩🏼", Julien: "🧔🏻", Lily: "👧🏼", Mark: "👨🏻", Seller: "🧑‍🌾", Mum: "👩🏻‍🦰", Tom: "👦🏻", Dad: "👨🏽", Sophie: "👧🏽", Max: "👦🏼", Anna: "👧🏻", Grandma: "👵🏼", "Mrs Wilson": "👩🏻‍🦰", "Mr Wilson": "👨🏼", Sarah: "👩🏻‍🦰", Claire: "👩🏽" };
function avatarFor(n) { return AVATARS[n] || "🙂"; }

/* =========================================================
   6. GAMES
   ========================================================= */
const GAMES = [
  { id: "advent", icon: "📅", name: "Advent Calendar", sub: "24 doors, 24 surprises", fn: gameAdvent },
  { id: "memory", icon: "🃏", name: "Memory Match", sub: "Find the pairs", fn: gameMemory },
  { id: "scramble", icon: "🔀", name: "Word Scramble", sub: "Unscramble the words", fn: gameScramble },
  { id: "snowman", icon: "⛄", name: "Save the Snowman", sub: "Guess before he melts!", fn: gameSnowman },
  { id: "speed", icon: "⚡", name: "Speed Round", sub: "60 seconds, go!", fn: gameSpeed },
  { id: "search", icon: "🔍", name: "Word Search", sub: "Find 12 words", fn: gameSearch },
  { id: "sort", icon: "🍽️", name: "Sort the Feast", sub: "USA, UK, France or Australia?", fn: gameSort },
  { id: "cracker", icon: "🧨", name: "Christmas Crackers", sub: "Jokes + speaking", fn: gameCracker },
  { id: "sleigh", icon: "🛷", name: "Santa's Sleigh Race", sub: "True or false?", fn: gameSleigh }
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
const shortEn = w => w[1].split(" / ")[0].replace(/^(a|an|the|to) /i, "");

/* ---- 1. Advent calendar ---- */
function gameAdvent() {
  const { card, pills } = gameShell("📅 The Advent Calendar", "Open the doors in any order. Each door hides a question and a fun fact. Door 24 is the big one!");
  const score = pill(""); pills.appendChild(score);
  const reset = el("button", { class: "btn ghost small" }, "♻️ Close all doors");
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
  const box = el("div", { class: "modal-box" }, `<h3>🚪 Door ${n}</h3><p class="q-text">${q}</p>`);
  const o = el("div", { class: "opts" }); const fb = el("div", { class: "fb" });
  const close = el("button", { class: "btn", style: "margin-top:14px" }, "Close ✖");
  close.addEventListener("click", () => m.remove());
  m.addEventListener("click", e => { if (e.target === m) m.remove(); });
  shuffleOpts(opts).forEach(op => {
    const b = el("button", { class: "opt" }, op);
    b.addEventListener("click", () => {
      const ok = op === opts[0];
      $$(".opt", o).forEach(x => { x.disabled = true; if (x.textContent === opts[0]) x.classList.add("right"); });
      if (!ok) b.classList.add("wrongpick");
      fb.className = "fb " + (ok ? "ok" : "no");
      fb.innerHTML = (ok ? "✅ Well done! " : "❌ Oops! ") + `<br><span style="color:var(--ink);font-weight:600">🎄 ${fact}</span> `;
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
  const { card, pills } = gameShell("🃏 Memory Match", "Find the pairs: a picture and its English word. Try to use as few moves as possible!");
  const movesP = pill("Moves: 0"); const again = el("button", { class: "btn ghost small" }, "🔀 New game");
  pills.append(movesP, again); again.addEventListener("click", gameMemory);
  const seen = new Set(); const pool = [];
  shuffle(allWords()).forEach(w => { if (!seen.has(w[0]) && shortEn(w).length < 18) { seen.add(w[0]); pool.push(w); } });
  const pick = pool.slice(0, 8);
  const cards = shuffle(pick.flatMap((w, i) => [{ k: i, html: `<span class="emo">${w[0]}</span>`, say: shortEn(w) }, { k: i, html: shortEn(w), say: shortEn(w) }]));
  const grid = el("div", { class: "mem-grid" }); card.appendChild(grid);
  let open = [], moves = 0, found = 0, lock = false;
  cards.forEach(c => {
    const b = el("button", { class: "mem" }, c.html);
    b.addEventListener("click", () => {
      if (lock || b.classList.contains("up") || b.classList.contains("matched")) return;
      b.classList.add("up"); open.push([b, c]);
      if (open.length === 2) {
        moves++; movesP.textContent = "Moves: " + moves; lock = true;
        const [[b1, c1], [b2, c2]] = open;
        if (c1.k === c2.k) {
          setTimeout(() => { b1.classList.add("matched"); b2.classList.add("matched"); speak(c1.say); open = []; lock = false; found++;
            if (found === 8) { const s = moves <= 12 ? 3 : moves <= 18 ? 2 : 1; award("memory", s); card.appendChild(el("div", { class: "result-big" }, `🎉 All pairs in ${moves} moves! ${"⭐".repeat(s)}`)); } }, 350);
        } else setTimeout(() => { b1.classList.remove("up"); b2.classList.remove("up"); open = []; lock = false; }, 900);
      }
    });
    grid.appendChild(b);
  });
}

/* ---- 3. Scramble ---- */
const SCRAMBLE_WORDS = [["reindeer", "un renne"], ["stocking", "une chaussette de Noël"], ["chimney", "une cheminée"], ["mistletoe", "le gui"], ["ornament", "une boule de Noël"], ["present", "un cadeau"], ["sleigh", "un traîneau"], ["snowman", "un bonhomme de neige"], ["turkey", "une dinde"], ["wreath", "une couronne"], ["candle", "une bougie"], ["gingerbread", "le pain d’épices"], ["carol", "un chant de Noël"], ["tinsel", "les guirlandes brillantes"], ["cracker", "une papillote surprise"], ["leftovers", "les restes"], ["invitation", "une invitation"], ["festive", "festif"], ["grateful", "reconnaissant"], ["gravy", "la sauce"], ["chestnuts", "les marrons"], ["oysters", "les huîtres"]];
function gameScramble() {
  const { card, pills } = gameShell("🔀 Word Scramble", "Put the letters in the right order. The French clue will help you!");
  const words = shuffle(SCRAMBLE_WORDS).slice(0, 10);
  let i = 0, score = 0, hintN = 0;
  const sp = pill(""); pills.appendChild(sp);
  const body = el("div", { class: "center" }); card.appendChild(body);
  const show = () => {
    sp.textContent = `Word ${Math.min(i + 1, 10)}/10 · ✅ ${score}`;
    body.innerHTML = "";
    if (i >= 10) { const s = score >= 9 ? 3 : score >= 6 ? 2 : score >= 3 ? 1 : 0; award("scramble", s); body.innerHTML = `<div class="result-big">🎉 ${score}/10 ${"⭐".repeat(s)}</div>`; body.appendChild(el("button", { class: "btn", onclick: gameScramble }, "🔀 Play again")); return; }
    const [w, fr] = words[i]; hintN = 0;
    let mix = w; while (mix === w) mix = shuffle(w.split("")).join("");
    body.appendChild(el("div", { class: "scramble-word" }, mix.toUpperCase()));
    body.appendChild(el("p", {}, `🇫🇷 Clue: <b>${fr}</b>`));
    const inp = el("input", { class: "gap-input", style: "font-size:1.3rem;text-align:center", autocomplete: "off", spellcheck: "false" });
    const fb = el("div", { class: "fb" });
    const check = () => {
      if (norm(inp.value) === w) { score++; fb.className = "fb ok"; fb.textContent = "✅ Yes! " + w; speak(w); setTimeout(() => { i++; show(); }, 900); }
      else { fb.className = "fb no"; fb.textContent = "❌ Not yet, try again!"; inp.classList.add("shake"); setTimeout(() => inp.classList.remove("shake"), 400); }
    };
    inp.addEventListener("keydown", e => { if (e.key === "Enter") check(); });
    const row = el("div", { class: "btn-row", style: "justify-content:center" });
    row.append(el("button", { class: "btn", onclick: check }, "✔ Check"),
      el("button", { class: "btn ghost", onclick: () => { hintN++; fb.className = "fb"; fb.textContent = "💡 " + w.slice(0, hintN) + "…"; } }, "💡 Hint"),
      el("button", { class: "btn ghost", onclick: () => { fb.className = "fb no"; fb.textContent = "The word was: " + w; speak(w); setTimeout(() => { i++; show(); }, 1300); } }, "⏭ Skip"));
    body.append(inp, row, fb); inp.focus();
  };
  show();
}

/* ---- 4. Save the snowman ---- */
const SNOW_WORDS = [["CHIMNEY", "Santa comes down it."], ["STOCKING", "A big sock for small gifts."], ["REINDEER", "The animal that pulls the sleigh."], ["MISTLETOE", "People kiss under it."], ["GINGERBREAD", "A spicy cake: you can make a house with it!"], ["CRACKER", "British: you pull it, BANG!"], ["WRAPPING PAPER", "You use it to cover presents."], ["CHRISTMAS EVE", "December 24th."], ["BOXING DAY", "December 26th in the UK."], ["YULE LOG", "A cake in the shape of a piece of wood."], ["SNOWBALL", "You throw it in winter."], ["NORTH POLE", "Where Santa lives."], ["THANK YOU NOTE", "You write it after Christmas."], ["ADVENT CALENDAR", "24 little doors."], ["PIGS IN BLANKETS", "Sausages wrapped in bacon."]];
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
  const { card, pills } = gameShell("⛄ Save the Snowman", "Guess the word letter by letter. Each wrong letter melts a piece of the snowman. You have 6 lives!");
  const [word, clue] = SNOW_WORDS[Math.floor(Math.random() * SNOW_WORDS.length)];
  let lives = 6; const guessed = new Set();
  const sp = pill(`🏆 Saved: ${snowWins}/${snowRounds}`); pills.appendChild(sp);
  const wrap = el("div", { class: "snowman-wrap" });
  const sm = el("div", { class: "snowman" }, snowmanSVG(6));
  const right = el("div", {});
  const wordEl = el("div", { class: "hang-word" });
  const keys = el("div", { class: "keys" });
  const info = el("div", { class: "center" }, `💡 <b>Clue:</b> ${clue} · ❤️ <span id="snowLives">6</span>`);
  const fb = el("div", { class: "result-big" });
  right.append(info, wordEl, keys, fb); wrap.append(sm, right); card.appendChild(wrap);
  const drawWord = () => { wordEl.textContent = word.split("").map(c => c === " " ? " / " : guessed.has(c) ? c : "_").join(" "); };
  const finish = (won) => {
    snowRounds++; if (won) snowWins++;
    sp.textContent = `🏆 Saved: ${snowWins}/${snowRounds}`;
    $$(".key", keys).forEach(k => k.disabled = true);
    fb.innerHTML = won ? "🎉 You saved the snowman!" : `💧 Oh no, he melted! The word was <b>${word}</b>.`;
    speak(word.toLowerCase());
    award("snowman", snowWins >= 3 ? 3 : snowWins);
    fb.appendChild(el("div", {}, ""));
    fb.appendChild(el("button", { class: "btn", onclick: gameSnowman }, "⛄ Next word"));
  };
  "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").forEach(L => {
    const k = el("button", { class: "key" }, L);
    k.addEventListener("click", () => {
      k.disabled = true; guessed.add(L);
      if (word.includes(L)) { k.classList.add("hit"); drawWord(); if (word.split("").every(c => c === " " || guessed.has(c))) finish(true); }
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
  const { card, pills } = gameShell("⚡ Speed Round", "You have 60 seconds. Look at the picture and click the right word. As many as you can!");
  const seen = new Set(); const pool = [];
  allWords().forEach(w => { if (!seen.has(w[0])) { seen.add(w[0]); pool.push(w); } });
  let score = 0, time = 60, cur = null;
  const sp = pill("✅ 0"), tp = pill("⏱ 60", "red"); pills.append(sp, tp);
  const bar = el("div", { class: "timer-bar" }, "<div style='width:100%'></div>");
  const emo = el("div", { class: "speed-emoji" }); const o = el("div", { class: "opts", style: "justify-content:center" });
  const start = el("button", { class: "btn red", style: "display:block;margin:10px auto;font-size:1.2rem" }, "▶ Start!");
  card.append(bar, start, emo, o);
  const next = () => {
    cur = pool[Math.floor(Math.random() * pool.length)];
    emo.textContent = cur[0]; o.innerHTML = "";
    const wrong = shuffle(pool.filter(w => w !== cur)).slice(0, 3);
    shuffle([cur, ...wrong]).forEach(w => {
      const b = el("button", { class: "opt" }, shortEn(w));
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
        o.innerHTML = ""; emo.innerHTML = `<div class="result-big">⏰ Time's up! ${score} words ${"⭐".repeat(s)}</div>`;
        o.appendChild(el("button", { class: "btn", onclick: gameSpeed }, "⚡ Play again"));
      }
    }, 1000);
  });
}

/* ---- 6. Word search ---- */
const WS_WORDS = ["SANTA", "SLEIGH", "REINDEER", "STOCKING", "CHIMNEY", "WREATH", "CANDLE", "TURKEY", "ELF", "GIFT", "CAROL", "SNOWMAN"];
function gameSearch() {
  const { card, pills } = gameShell("🔍 Word Search", "Click the FIRST letter of a word, then the LAST letter. Words go → ↓ or ↘.");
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
  pills.appendChild(el("button", { class: "btn ghost small", onclick: gameSearch }, "🔀 New grid"));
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
        if (found === WS_WORDS.length) { card.appendChild(el("div", { class: "result-big" }, "🎉 You found all the words! ⭐⭐⭐")); }
      } else { first.classList.add("shake"); setTimeout(() => cells.forEach(x => x.classList.remove("shake")), 400); }
      first = null;
    });
    g.appendChild(cell);
  }));
  wrap.append(g, list); card.appendChild(wrap);
}

/* ---- 7. Sort the feast ---- */
function gameSort() {
  const { card, pills } = gameShell("🍽️ Sort the Feast", "Drag each dish to the right country. On a phone or tablet: tap a dish, then tap a basket. Several dishes can go in each basket!");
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
    const b = el("div", { class: "bin" }, `<h4>${c}</h4>`); const z = el("div", { class: "chips" }); b.appendChild(z); b._c = c;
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
    res.textContent = `✅ ${good}/${items.length}` + (left ? ` · ${left} dish(es) still in the bank` : "");
    if (!left) { const s = good === items.length ? 3 : good >= 14 ? 2 : good >= 9 ? 1 : 0; award("sort", s); if (good === items.length) res.textContent += " 🎉 ⭐⭐⭐"; }
  } }, "✔ Check"), el("button", { class: "btn ghost", onclick: gameSort }, "♻️ Restart"));
  pills.appendChild(pill("18 dishes"));
  card.append(bank, bins, row, res);
}

/* ---- 8. Crackers ---- */
let crackersPulled = 0;
function gameCracker() {
  const { card, pills } = gameShell("🧨 Christmas Crackers", "A British tradition! Pull the cracker: you get a paper crown, a (very bad) joke and a speaking challenge. Answer the challenge out loud!");
  const cp = pill(`🧨 ${crackersPulled} pulled`); pills.appendChild(cp);
  const stage = el("div", { class: "cracker-stage" });
  const cr = el("div", { class: "cracker", title: "Pull me!" }, "🧨");
  const out = el("div", { class: "cracker-out" });
  stage.append(el("p", {}, "👇 <b>Click the cracker to pull it!</b>"), cr, out); card.appendChild(stage);
  const crowns = ["👑 a red crown", "👑 a green crown", "👑 a gold crown", "👑 a purple crown", "👑 a blue crown"];
  let deck = shuffle(CRACKERS);
  cr.addEventListener("click", () => {
    if (!deck.length) deck = shuffle(CRACKERS);
    const [joke, answer, challenge] = deck.pop();
    cr.classList.remove("bang"); void cr.offsetWidth; cr.classList.add("bang");
    crackersPulled++; cp.textContent = `🧨 ${crackersPulled} pulled`;
    award("cracker", Math.min(3, Math.floor(crackersPulled / 3)));
    out.classList.remove("show"); void out.offsetWidth;
    out.innerHTML = `<div class="crown">💥 BANG! 💥</div><p>You got ${crowns[Math.floor(Math.random() * crowns.length)]}!</p><p><b>😂 Joke:</b> ${joke}</p>`;
    const ans = el("p", { class: "hidden" }, `<b>${answer}</b>`);
    const reveal = el("button", { class: "btn ghost small" }, "🤔 Show the answer");
    reveal.addEventListener("click", () => { ans.classList.remove("hidden"); reveal.remove(); speak(joke + " " + answer.replace(/\(.*\)/, "")); });
    const ch = el("p", {}, `<b>🎤 Speaking challenge:</b> ${challenge} `); ch.appendChild(sayBtn(challenge));
    out.append(reveal, ans, ch, el("p", { class: "tiny" }, "💡 Record your answer in Speak & Write → Discussion if you want to listen to yourself."));
    out.classList.add("show"); confetti(15);
  });
}

/* ---- 9. Sleigh race ---- */
function gameSleigh() {
  const { card, pills } = gameShell("🛷 Santa's Sleigh Race", "Help Santa get to the house! Each correct answer moves the sleigh forward. True or false?");
  const qs = shuffle(TRUE_FALSE).slice(0, 10);
  let i = 0, score = 0;
  const sp = pill("✅ 0/10"); pills.appendChild(sp);
  const track = el("div", { class: "sleigh-track" }, `<span class="sleigh">🦌🛷</span><span class="house">🏠</span>`);
  const q = el("p", { class: "q-text center", style: "font-size:1.2rem;min-height:60px" });
  const btns = el("div", { class: "tf-btns" });
  const fb = el("div", { class: "fb center" });
  const T = el("button", { class: "btn" }, "✅ TRUE"), F = el("button", { class: "btn red" }, "❌ FALSE");
  btns.append(T, F); card.append(track, q, btns, fb);
  const show = () => {
    if (i >= 10) {
      btns.remove(); const s = score >= 9 ? 3 : score >= 7 ? 2 : score >= 5 ? 1 : 0; award("sleigh", s);
      q.innerHTML = `<span class="result-big">${score >= 9 ? "🎉 Santa arrived on time!" : "🎄 Race finished!"} ${score}/10 ${"⭐".repeat(s)}</span>`;
      fb.innerHTML = ""; fb.appendChild(el("button", { class: "btn", onclick: gameSleigh }, "🛷 Race again")); return;
    }
    q.textContent = qs[i][0]; q.appendChild(document.createTextNode(" ")); q.appendChild(sayBtn(qs[i][0]));
  };
  const answer = (v) => {
    if (i >= 10) return;
    const ok = qs[i][1] === v;
    if (ok) { score++; $(".sleigh", track).style.left = `calc(${score * 8.5}% )`; fb.className = "fb ok center"; fb.textContent = "✅ Correct!"; }
    else { fb.className = "fb no center"; fb.textContent = `❌ No, it's ${qs[i][1] ? "TRUE" : "FALSE"}.`; track.classList.add("shake"); setTimeout(() => track.classList.remove("shake"), 400); }
    sp.textContent = `✅ ${score}/10`; i++; setTimeout(show, 900);
  };
  T.addEventListener("click", () => answer(true)); F.addEventListener("click", () => answer(false));
  show();
}

/* =========================================================
   7. REVIEW, SURVEY, RESULTS
   ========================================================= */
const SURVEY_Q = ["The lesson was clear and well organised.", "The vocabulary and grammar were useful.", "The exercises helped me practise.", "I enjoyed the games.", "I feel more confident talking about Christmas in English."];
function renderSurvey() {
  const s = $("#survey");
  SURVEY_Q.forEach((q, i) => {
    const d = el("div", { class: "survey-q" }, `<div>${q}</div>`);
    const st = el("div", { class: "stars" });
    for (let n = 1; n <= 5; n++) {
      const b = el("button", { type: "button", "aria-label": n + " stars" }, "⭐");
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
function resultsText() {
  const { score, done } = exStats();
  const lines = [];
  lines.push("CHRISTMAS FROM A TO Z · SpeakEasyTisha");
  lines.push("Learner: " + (state.name || "-"));
  lines.push("Date: " + new Date().toLocaleDateString("en-GB"));
  lines.push("");
  lines.push("GRAMMAR");
  GRAMMAR.forEach((u, i) => {
    let s = 0, t = 0, a = 0;
    ["mcq", "gap", "order", "fix"].forEach(k => { const e = state.ex[u.id + "-" + k]; t += u[k].length; if (e) { s += Object.values(e.res).filter(Boolean).length; a += Object.keys(e.res).length; } });
    lines.push(`  ${i + 1}. ${u.title}: ${s}/${t}` + (a < t ? ` (${t - a} not done yet)` : ""));
  });
  const c = state.ex.culture; lines.push("");
  lines.push("CULTURE QUIZ: " + (c ? Object.values(c.res).filter(Boolean).length : 0) + "/" + CULTURE_QUIZ.length);
  lines.push(""); lines.push("GAMES");
  GAMES.concat(LIVE_GAMES).forEach(g => lines.push(`  ${g.name}: ${state.stars[g.id] !== undefined ? state.stars[g.id] + " star(s)" : "not played"}`));
  lines.push(""); lines.push("CHRISTMAS EXPERIENCE");
  Object.values(HOMES).forEach(h => lines.push(`  ${h.family} (${h.city}): ${CHAPTERS.filter((c, i) => (state.chapDone || {})[h.key + "-" + i]).length}/10 chapters`));
  lines.push(`  Culture passport: ${Object.keys(state.passport || {}).length}/${COMPARE.length} stamps`);
  lines.push(""); lines.push(`TOTAL: ${score} correct answers · ${done}/${TOTAL_EX} exercises completed · ${Object.values(state.stars).reduce((a, b) => a + b, 0)} game stars`);
  lines.push(""); lines.push("SATISFACTION (1 to 5)");
  SURVEY_Q.forEach((q, i) => lines.push(`  ${q} ${state.survey[i] ? state.survey[i] + "/5" : "-"}`));
  lines.push(""); lines.push("COMMENTS: " + (state.comments || "-"));
  return lines.join("\r\n");
}
function renderSummary() {
  const r = $("#resultsSummary"); r.innerHTML = "";
  GRAMMAR.forEach((u, i) => {
    let s = 0, t = 0;
    ["mcq", "gap", "order", "fix"].forEach(k => { const e = state.ex[u.id + "-" + k]; t += u[k].length; if (e) s += Object.values(e.res).filter(Boolean).length; });
    r.appendChild(el("div", { class: "sum-row" }, `<span>${u.icon} ${u.title}</span><b>${s}/${t}</b>`));
  });
  const c = state.ex.culture;
  r.appendChild(el("div", { class: "sum-row" }, `<span>🌍 Culture quiz</span><b>${c ? Object.values(c.res).filter(Boolean).length : 0}/${CULTURE_QUIZ.length}</b>`));
  Object.values(HOMES).forEach(h => r.appendChild(el("div", { class: "sum-row" }, `<span>${h.flag} ${h.family}</span><b>${CHAPTERS.filter((c, i) => (state.chapDone || {})[h.key + "-" + i]).length}/10 chapters</b>`)));
  r.appendChild(el("div", { class: "sum-row" }, `<span>🛂 Culture passport</span><b>${Object.keys(state.passport || {}).length}/${COMPARE.length}</b>`));
  r.appendChild(el("div", { class: "sum-row" }, `<span>🎮 Game stars</span><b>${Object.values(state.stars).reduce((a, b) => a + b, 0)}</b>`));
}
$("#copyResults").addEventListener("click", () => copyText(resultsText()));
$("#downloadResults").addEventListener("click", () => {
  const blob = new Blob(["\ufeff" + resultsText()], { type: "text/plain;charset=utf-8" });
  const a = el("a", { href: URL.createObjectURL(blob), download: `christmas-results-${(state.name || "learner").replace(/\s+/g, "-")}.txt` });
  document.body.appendChild(a); a.click(); a.remove();
});
$("#printPage").addEventListener("click", () => window.print());
$("#resetAll").addEventListener("click", () => {
  const box = el("div", { class: "modal" });
  const m = el("div", { class: "modal-box" }, "<h3>♻️ Reset the whole lesson?</h3><p>All your scores, stars and survey answers will be deleted.</p>");
  const row = el("div", { class: "btn-row" });
  row.append(el("button", { class: "btn red", onclick: () => { localStorage.removeItem(STORE); location.reload(); } }, "Yes, reset"), el("button", { class: "btn ghost", onclick: () => box.remove() }, "Cancel"));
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
applyFr();
updateStats();
