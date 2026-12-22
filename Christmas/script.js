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
let state = { ex: {}, stars: {}, advent: {}, survey: {}, comments: "", name: "" };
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
  const pref = want === "en-gb" ? /daniel|serena|kate|arthur|google uk|libby|sonia|ryan|martha/i : /samantha|alex|allison|ava|google us|aria|jenny|guy|zira|david/i;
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
$("#accentSel").addEventListener("change", () => toast($("#accentSel").value === "en-GB" ? "🇬🇧 British accent selected" : "🇺🇸 American accent selected"));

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
const TOTAL_GAMES = 9;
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
  const pct = Math.min(100, Math.round((done + played) / (TOTAL_EX + TOTAL_GAMES) * 100));
  $("#progressFill").style.width = pct + "%";
  $("#progressText").textContent = pct + "%";
  $$(".unit-btn").forEach(b => {
    const u = GRAMMAR.find(g => g.id === b.dataset.unit); let s = 0, t = 0;
    ["mcq", "gap", "order", "fix"].forEach(k => { const e = state.ex[u.id + "-" + k]; t += u[k].length; if (e) s += Object.values(e.res).filter(Boolean).length; });
    b.querySelector(".u-score").textContent = s + "/" + t;
  });
  $$(".game-tile").forEach(t => { const s = state.stars[t.dataset.game] || 0; t.querySelector(".gstars").textContent = s ? "⭐".repeat(s) : ""; });
}
function award(game, stars) {
  stars = Math.max(0, Math.min(3, stars));
  const prev = state.stars[game];
  if (prev === undefined || stars > prev) state.stars[game] = stars;
  save();
  if (stars >= 2) confetti();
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
    [["🇺🇸", "us"], ["🇬🇧", "uk"], ["🇫🇷", "fr"]].forEach(([f, k]) => flags.appendChild(el("div", { class: "flag-note" }, `${f} ${s.notes[k]}`)));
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
function renderCulture() {
  const cc = $("#countryCards");
  COUNTRIES.forEach(c => {
    const card = el("div", { class: "country " + c.cls });
    const top = el("div", { class: "country-top" }, `<h3>${c.flag} ${c.name}</h3><div>${c.sub}</div>`);
    const ul = el("ul");
    c.points.forEach(p => { const li = el("li", {}, p + " "); li.appendChild(sayBtn(p)); ul.appendChild(li); });
    card.append(top, ul); cc.appendChild(card);
  });
  const t = $("#compareTable");
  t.innerHTML = "<tr><th></th><th>🇺🇸 USA</th><th>🇬🇧 UK</th><th>🇫🇷 France</th></tr>" + COMPARE.map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td></tr>`).join("");
  const opts = ["USA 🇺🇸", "UK 🇬🇧", "France 🇫🇷"];
  const items = CULTURE_QUIZ.map(([q, a]) => [q, [a, ...opts.filter(o => o !== a)], "Look at the table above!"]);
  const qbox = $("#cultureQuiz"); qbox.className = "";
  renderExercise(qbox, { id: "culture", title: "Which country is it?", level: 1, instr: "Read each sentence and choose the country. 🔊 Listen to check.", type: "mcq", items });
  const ds = $("#daySplit");
  [["eve", "eve"], ["day", "day"]].forEach(([k, cls]) => {
    const d = DAY_SPLIT[k];
    const card = el("div", { class: "day-card " + cls }, `<h3>${d.title}</h3>` + d.items.map(x => `<p>${x[0]} ${x[1]}</p>`).join("") + `<p class="fr">${d.fr}</p>`);
    ds.appendChild(card);
  });
}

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
   6. GAMES
   ========================================================= */
const GAMES = [
  { id: "advent", icon: "📅", name: "Advent Calendar", sub: "24 doors, 24 surprises", fn: gameAdvent },
  { id: "memory", icon: "🃏", name: "Memory Match", sub: "Find the pairs", fn: gameMemory },
  { id: "scramble", icon: "🔀", name: "Word Scramble", sub: "Unscramble the words", fn: gameScramble },
  { id: "snowman", icon: "⛄", name: "Save the Snowman", sub: "Guess before he melts!", fn: gameSnowman },
  { id: "speed", icon: "⚡", name: "Speed Round", sub: "60 seconds, go!", fn: gameSpeed },
  { id: "search", icon: "🔍", name: "Word Search", sub: "Find 12 words", fn: gameSearch },
  { id: "sort", icon: "🍽️", name: "Sort the Feast", sub: "USA, UK or France?", fn: gameSort },
  { id: "cracker", icon: "🧨", name: "Christmas Crackers", sub: "Jokes + speaking", fn: gameCracker },
  { id: "sleigh", icon: "🛷", name: "Santa's Sleigh Race", sub: "True or false?", fn: gameSleigh }
];
function renderGameMenu() {
  const m = $("#gameMenu");
  GAMES.forEach((g, i) => {
    const b = el("button", { class: "game-tile gt" + i, "data-game": g.id }, `<span class="gstars"></span><span class="gi">${g.icon}</span>${g.name}<small>${g.sub}</small>`);
    b.addEventListener("click", () => { $$(".game-tile").forEach(x => x.classList.toggle("active", x === b)); g.fn(); $("#gameArea").scrollIntoView({ behavior: "smooth", block: "start" }); });
    m.appendChild(b);
  });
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
  GAMES.forEach(g => lines.push(`  ${g.name}: ${state.stars[g.id] !== undefined ? state.stars[g.id] + " star(s)" : "not played"}`));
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
  r.appendChild(el("div", { class: "sum-row" }, `<span>🎮 Game stars</span><b>${Object.values(state.stars).reduce((a, b) => a + b, 0)} / ${TOTAL_GAMES * 3}</b>`));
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
renderJourney();
renderVocabSelect(); renderVocab();
renderCulture();
renderGrammar();
renderDialogues(); renderPhrases(); renderWriting(); renderDiscuss();
renderGameMenu();
renderSurvey();
applyFr();
updateStats();
