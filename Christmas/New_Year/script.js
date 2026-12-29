/* =========================================================
   Countdown! New Year Around the World
   SpeakEasyTisha, English lesson A2 to B1
   ========================================================= */
"use strict";
/* =========================================================
   Countdown! New Year Around the World · SpeakEasyTisha
   1. THE SIX CITIES  (edit the texts here)
   ========================================================= */
/* The New Year we are celebrating: changes automatically every year */
const NOW0 = new Date();
const YEAR = NOW0.getMonth() === 0 ? NOW0.getFullYear() : NOW0.getFullYear() + 1;

const CITIES = {
 nz:{ key:"nz", flag:"🇳🇿", city:"Auckland", country:"New Zealand", code:"AKL", lang:"en-NZ", tz:"Pacific/Auckland", season:"summer", temp:"22°C", cur:"NZ$", family:"The Parata family",
  host:{name:"Mia",av:"👩🏽"}, partner:{name:"Tane",av:"👨🏽"}, kid:{name:"Kaia",av:"👧🏽"}, elder:{name:"Nana Rose",av:"👵🏽"},
  tag:"First big city to party", landmark:"the Sky Tower", hello:"Kia ora! Come on in!",
  welcome:"Kia ora and welcome to Auckland! It's summer here, so everyone is outside. Mia and Tane have a small house near the harbour, with a big garden and an even bigger barbecue.",
  welcomeFr:"Kia ora et bienvenue à Auckland ! C’est l’été, alors tout le monde est dehors. Mia et Tane ont une petite maison près du port, avec un grand jardin et un encore plus grand barbecue.",
  inv:{event:"a New Year's Eve barbecue", time:"6 pm", place:"our place in Devonport", extra:"We'll eat in the garden, then walk down to the water to watch the Sky Tower fireworks. Bring a jumper for later!", short:"BBQ + fireworks by the water 🎆"},
  need:"a salad", bring:"a big green salad", other:"some strawberries for the pavlova", help:"set up the tables in the garden",
  style:"A relaxed barbecue in the garden. People eat standing up, or sit on the grass with a plate on their knees.", styleFr:"Un barbecue décontracté dans le jardin. On mange debout, ou assis dans l’herbe avec son assiette sur les genoux.",
  word:"In New Zealand, small party food is called 'nibbles'. For a shared meal, your host may say 'bring a plate': it means a plate WITH food on it!",
  venues:[["🗼","Federal Street","You stand right under the Sky Tower. A light show starts at 9 pm, and the fireworks shoot out of the tower at midnight.","Free","lively"],["⛵","The Viaduct","A harbour full of boats, bars and restaurants. You need to book a table early.","$$$","elegant"],["🌋","Mount Victoria","A small green volcano in Devonport with a view of the whole city.","Free","peaceful"],["🏖️","A beach campsite","Many Kiwis leave the city. They put up a tent near a beach and celebrate with friends.","$","peaceful"],["🎸","Rhythm and Vines","A huge music festival in a vineyard near Gisborne, one of the first cities in the world to see the sunrise.","$$$","lively"]],
  bagWhy:"You're having a picnic by the water, then watching the fireworks. Your host says: no glass, because people walk barefoot.",
  bag:[["🧺","a picnic blanket",1],["🧥","a light jacket",1],["💧","a bottle of water",1],["🔦","a small torch",1],["🍾","a glass bottle",0],["🎇","your own fireworks",0],["⛄","ski gloves",0],["🔨","a hammer",0]],
  dishes:[["🍖","lamb chops","des côtelettes d’agneau","Grilled on the barbecue with rosemary. Tane is very proud of them.","main"],["🦪","green-lipped mussels","des moules à lèvres vertes","Big mussels from New Zealand, cooked with garlic and white wine.","nibbles"],["🥣","onion dip and chips","une sauce à l’oignon et des chips","A Kiwi party classic: onion soup powder mixed with reduced cream.","nibbles"],["🍠","kūmara salad","une salade de patates douces","Kūmara is the Māori word for sweet potato.","side"],["🌭","sausages in bread","des saucisses dans du pain","A grilled sausage in a slice of bread with tomato sauce.","main"],["🍓","pavlova","une pavlova","A big meringue with cream and fruit. New Zealand and Australia both say they invented it!","sweet"],["🍨","hokey pokey ice cream","une glace vanille et éclats de caramel","Vanilla ice cream with little pieces of crunchy honeycomb toffee.","sweet"],["🥤","L&P","une limonade néo-zélandaise","A sweet lemon soft drink. It's 'world famous in New Zealand'!","drink"]],
  guests:[["Aroha","👩🏽‍🦱","Is this your first New Year in the summer?",["Yes, it is! It feels strange, but I love it.","Yes, I am the summer.","I first year since summer."]],["Ben","🧔🏼","We're going camping tomorrow. Do you like camping?",["I do! Where are you going?","Yes, I'm camping like.","I like to do the camping car."]]],
  sayMid:"Happy New Year! We're the first to say it!",
  midnight:{A2:"Auckland is the first big city in the world to start the New Year. At 9 pm, there is a light show on the Sky Tower. At midnight, people count down together. Then the fireworks start. They shoot out of the tower! People hug and say 'Happy New Year'. After that, some people dance in the bars and other people go to the beach.",
   B1:"Because of its time zone, Auckland is the first major city in the world to welcome the New Year. The evening begins with a light show on the Sky Tower, which is 328 metres tall. When the countdown reaches zero, fireworks explode from the tower itself and light up the whole harbour. While Europe is still having lunch on December 31st, New Zealanders are already hugging, singing and wishing each other a Happy New Year."},
  trad:[["🌅","Watching the first sunrise","Some people stay up all night, or get up very early, to see the first sunrise of the year on the beach."],["🏊","A midnight swim","The water is warm enough in summer, so brave friends run into the sea together."],["⛺","Camping with friends","New Year is in the middle of the summer holidays. Campsites near the beach are full."],["✨","Two New Years","Matariki, the Māori New Year, is in winter, around June or July, when a group of stars returns to the sky."]],
  luck:[["🌅 the first sunrise","a fresh start"],["✨ Matariki","the Māori New Year, in winter"],["🍽️ 'bring a plate'","bring some food to share"],["🩴 jandals","summer sandals (flip-flops)"]],
  day:[["🏖️","At the beach","The first day of the year is a beach day. Families swim, play cricket on the sand and eat ice cream."],["🔥","Leftover barbecue","Nobody wants to cook, so people finish the sausages and the salad from last night."],["😴","A second day off","January 2nd is a public holiday too, so there's time to rest!"],["🚗","A road trip","Lots of families drive to a 'bach': a small, simple holiday home near the sea."]],
  dayEvent:"we swam in the sea", foods:["lamb chops","pavlova","onion dip"] },

 au:{ key:"au", flag:"🇦🇺", city:"Sydney", country:"Australia", code:"SYD", lang:"en-AU", tz:"Australia/Sydney", season:"summer", temp:"26°C", cur:"A$", family:"The Taylor family",
  host:{name:"Chloe",av:"👩🏼"}, partner:{name:"Josh",av:"👨🏻"}, kid:{name:"Ruby",av:"👧🏼"}, elder:{name:"Nan Pat",av:"👵🏻"},
  tag:"Fireworks on the Harbour Bridge", landmark:"the Harbour Bridge", hello:"G'day! So glad you made it!",
  welcome:"G'day and welcome to Sydney! The Taylors are going to spend the whole day by the harbour. You have to arrive early to get a good spot: more than a million people come to watch the fireworks!",
  welcomeFr:"G’day et bienvenue à Sydney ! Les Taylor vont passer toute la journée au bord du port. Il faut arriver tôt pour avoir une bonne place : plus d’un million de personnes viennent voir le feu d’artifice !",
  inv:{event:"a New Year's Eve picnic", time:"2 pm", place:"the park at Cremorne Point", extra:"We're going to get there early, eat lots of prawns and stay until midnight. Don't forget your hat and your sunscreen!", short:"Picnic by the harbour + the best fireworks ever 🎆"},
  need:"some snacks", bring:"a cheese platter", other:"a big bag of ice", help:"carry the esky (the cool box)",
  style:"A long picnic by the harbour. Everyone shares cold food from the esky, from the afternoon until midnight.", styleFr:"Un long pique-nique au bord du port. Tout le monde partage des plats froids sortis de la glacière, de l’après-midi jusqu’à minuit.",
  word:"Australians say 'nibbles' for small party food. 'Snags' are sausages, 'prawns' are shrimp, and an 'esky' is a cool box.",
  venues:[["🌳","Cremorne Point","A park with a view of the bridge and the Opera House. Arrive early!","Free","peaceful"],["🎭","Near the Opera House","The most famous view in Australia. Some places here need a ticket.","$$$","lively"],["⛴️","A harbour cruise","You have dinner on a boat, right in the middle of the harbour.","$$$","elegant"],["🏙️","A rooftop bar","Cocktails, a DJ and fireworks in front of you.","$$$","elegant"],["🏡","A friend's backyard","A barbie, a pool and the fireworks on TV.","Free","peaceful"]],
  bagWhy:"The city says: at most viewing spots, no glass, no large bags and no pets. Most free spots are also alcohol-free.",
  bag:[["🧴","sunscreen",1],["🧢","a hat",1],["🧺","a picnic rug",1],["💧","a bottle of water",1],["🍷","wine glasses",0],["🐕","your dog",0],["🧳","a big suitcase",0],["🧣","a wool scarf",0]],
  dishes:[["🦐","fresh prawns","des crevettes fraîches","Cold prawns with lemon. You peel them with your fingers.","nibbles"],["🦪","oysters","des huîtres","Sydney rock oysters are small and very tasty.","nibbles"],["🧀","a cheese platter","un plateau de fromages","Cheese, crackers, grapes and olives to share.","nibbles"],["🌭","snags","des saucisses","The Aussie word for sausages, straight from the barbie.","main"],["🥗","potato salad","une salade de pommes de terre","Everybody's nan makes the best one!","side"],["🥭","fresh mango","de la mangue fraîche","Mango season is in summer: sweet, juicy and very messy.","sweet"],["🍰","pavlova","une pavlova","A meringue cake with cream, passion fruit and berries.","sweet"],["🧃","sparkling apple juice","du jus de pomme pétillant","It looks like champagne, so the kids can make a toast too.","drink"]],
  guests:[["Matt","👱🏻‍♂️","How long have you been here? We arrived at ten this morning!",["Wow! I arrived at two. You have a great spot!","I am here since two hours ago yes.","I arrive at yesterday."]],["Grace","👩🏻","Do you want some more prawns? We've got heaps!",["Yes, please! They're delicious.","Yes, I want. Give me.","No, I'm not a prawn."]]],
  sayMid:"Happy New Year, mate! Look at the bridge!",
  midnight:{A2:"In Sydney, New Year's Eve is in summer. Families bring a picnic and sit by the harbour. There are two fireworks shows. The first one is at 9 pm, so children can see it before bed. The big show is at midnight. The fireworks come from the Harbour Bridge and from boats. More than one million people watch them near the harbour.",
   B1:"Sydney's New Year's Eve is famous all over the world. Some people arrive in the morning to find a good spot around the harbour, and there are 49 official places to choose from. The evening includes a Welcome to Country, which honours the Aboriginal people of the area, and at 9 pm there is a first fireworks show called Calling Country. At midnight, the Harbour Bridge seems to explode with light while more than a million people cheer."},
  trad:[["🎆","Two fireworks shows","One at 9 pm and one at midnight. Families with young children love the early show."],["🪃","Welcome to Country","Before the fireworks, Aboriginal people welcome everyone to the land and the water."],["🧊","A whole day outside","People spend the day on the grass with an esky full of cold drinks."],["💋","A kiss at midnight","Couples kiss, friends hug, and strangers say 'Happy New Year!'"]],
  luck:[["🧊 an esky","a cool box for food and drinks"],["🕘 the 9 pm show","fireworks for families"],["🪃 Welcome to Country","a greeting from Aboriginal people"],["🔥 a barbie","a barbecue"]],
  day:[["🏊","A swim in the ocean","Sydney is covered in beaches. A swim is the best way to wake up on New Year's Day!"],["🥓","A late brunch","Avocado toast, eggs, bacon and a very big coffee: a flat white, of course."],["🏏","Cricket on TV","Early January is cricket season. Nan Pat never misses a match."],["🧹","Cleaning up","Volunteers and workers clean the parks. Take your rubbish home!"]],
  dayEvent:"we went to the beach", foods:["fresh prawns","pavlova","mango"] },

 za:{ key:"za", flag:"🇿🇦", city:"Cape Town", country:"South Africa", code:"CPT", lang:"en-ZA", tz:"Africa/Johannesburg", season:"summer", temp:"25°C", cur:"R", family:"The Dlamini family",
  host:{name:"Thandi",av:"👩🏾"}, partner:{name:"Sipho",av:"👨🏾"}, kid:{name:"Lindiwe",av:"👧🏾"}, elder:{name:"Gogo Nomsa",av:"👵🏾"},
  tag:"Two New Years in a row", landmark:"Table Mountain", hello:"Howzit! Come in, come in!",
  welcome:"Welcome to Cape Town! Thandi and Sipho live near the ocean, with a view of Table Mountain. The braai is already hot, the music is loud, and all the neighbours are invited.",
  welcomeFr:"Bienvenue au Cap ! Thandi et Sipho vivent près de l’océan, avec vue sur la montagne de la Table. Le braai (barbecue) est déjà chaud, la musique est forte et tous les voisins sont invités.",
  inv:{event:"a New Year's Eve braai", time:"5 pm", place:"our house in Sea Point", extra:"A braai is a South African barbecue. After dinner, we're going to the Waterfront for the live music and the fireworks!", short:"Braai at ours, then live music at the Waterfront 🎶"},
  need:"a dessert", bring:"a chocolate cake", other:"some fruit juice", help:"light the fire for the braai",
  style:"A braai: a barbecue that lasts for hours. People talk around the fire, then share everything at a long table.", styleFr:"Un braai : un barbecue qui dure des heures. On discute autour du feu, puis on partage tout sur une longue table.",
  word:"In South Africa, small party food is called 'snacks' or 'nibbles'. A barbecue is always a 'braai' (it rhymes with 'dry').",
  venues:[["🎶","The V&A Waterfront","Free live music by the harbour from 6 pm, then five minutes of fireworks at midnight.","Free","lively"],["⛰️","Signal Hill","A hill with a view of the ocean at sunset and the city lights at night.","Free","peaceful"],["🏖️","Camps Bay","Palm trees, white sand and smart restaurants in front of the ocean.","$$$","elegant"],["🍇","A wine farm","A long dinner in the vineyards, less than an hour from the city.","$$$","elegant"],["🔥","The neighbours' garden","Music, a fire and dancing until the sun comes up.","Free","lively"]],
  bagWhy:"You're going to the Waterfront after dinner. The organisers say: no personal fireworks, and please leave your pets at home.",
  bag:[["📱","your phone",1],["🧥","a light jacket for the wind",1],["👟","comfortable shoes",1],["🚌","some money for the bus",1],["🎇","your own fireworks",0],["🐈","your cat",0],["🧤","winter gloves",0],["🛋️","a sofa",0]],
  dishes:[["🌭","boerewors","une saucisse sud-africaine","A long, spicy sausage cooked in a spiral on the braai.","main"],["🍢","sosaties","des brochettes marinées","Meat on a stick with apricots and a sweet curry sauce.","main"],["🥟","samoosas","des samoussas","Small, crispy triangles with a spicy filling.","nibbles"],["🍅","chakalaka","un ragoût épicé de légumes","A spicy mix of beans, tomatoes, onions and peppers.","side"],["🌽","pap","une purée de maïs","A thick, white maize porridge. People eat it with meat and sauce.","side"],["🍩","koesisters","des beignets épicés à la noix de coco","Soft, spicy doughnuts covered in syrup and coconut: a Cape Malay speciality.","sweet"],["🍮","malva pudding","un gâteau chaud à l’abricot","A warm, sticky cake with apricot jam and custard.","sweet"],["🍹","rooibos iced tea","du thé glacé au rooibos","Red tea from the mountains near Cape Town, with lemon and ice.","drink"]],
  guests:[["Zanele","👩🏾‍🦱","Have you ever been to a braai before?",["No, I haven't. It smells amazing!","No, I never went before since.","Yes, I have a braai hair."]],["Pieter","👨🏼‍🦳","Are you staying for Tweede Nuwe Jaar?",["I'd love to! What happens on that day?","I stay two news.","Yes, I am a second year."]]],
  sayMid:"Happy New Year! Let's dance!",
  midnight:{A2:"In Cape Town, New Year's Eve is in summer. Many families have a braai: a South African barbecue. Then a lot of people go to the V&A Waterfront. The party there is free. There is live music from 6 pm. At midnight, everybody counts down and there are fireworks for five minutes. Then the music starts again, and people dance.",
   B1:"Cape Town celebrates between the ocean and Table Mountain. After a long braai with family and neighbours, thousands of people go to the V&A Waterfront, where bands and DJs play for free from six in the evening. At midnight there is a five-minute fireworks show over the harbour. But the city doesn't stop there: it also celebrates Tweede Nuwe Jaar, the 'Second New Year', with a carnival of singers and dancers in bright, shiny suits."},
  trad:[["🎺","The Second New Year","Tweede Nuwe Jaar is Afrikaans for 'Second New Year'. Bands of singers and dancers parade through the city in bright satin suits, on or around January 2nd."],["📜","A day of freedom","In the past, enslaved people at the Cape worked on January 1st. January 2nd was their free day, so they danced and sang."],["🔥","The fire stays lit","A good braai never ends. Friends keep talking around the fire after midnight."],["💃","Dancing until sunrise","The neighbours, the grandparents, the children: everybody dances!"]],
  luck:[["🎺 Tweede Nuwe Jaar","the Second New Year"],["🔥 a braai","a South African barbecue"],["👵🏾 gogo","grandmother (in Zulu)"],["👋 Howzit?","How are you?"]],
  day:[["🏖️","A beach picnic","New Year's Day is a big beach day. Families bring cool boxes, umbrellas and music."],["🍲","Leftovers from the braai","Cold boerewors in a bread roll: breakfast, lunch and dinner!"],["🎭","Getting ready for the carnival","The bands put on their bright costumes, paint their faces and practise their songs."],["⛰️","A walk with a view","Some people walk up Lion's Head to see the first sunset of the year."]],
  dayEvent:"we had a picnic on the beach", foods:["boerewors","samoosas","malva pudding"] },

 sc:{ key:"sc", flag:"🏴󠁧󠁢󠁳󠁣󠁴󠁿", city:"Edinburgh", country:"Scotland", code:"EDI", lang:"en-GB", tz:"Europe/London", season:"winter", temp:"3°C", cur:"£", family:"The MacLeod family",
  host:{name:"Fiona",av:"👩🏻‍🦰"}, partner:{name:"Callum",av:"👨🏻‍🦰"}, kid:{name:"Isla",av:"👧🏻"}, elder:{name:"Granny Morag",av:"👵🏼"},
  tag:"Hogmanay: the home of Auld Lang Syne", landmark:"Edinburgh Castle", hello:"Come away in, it's freezing out there!",
  welcome:"Welcome to Edinburgh! In Scotland, New Year's Eve has its own name: Hogmanay. For a long time it was even bigger than Christmas. Fiona and Callum have cleaned the whole house, and the first guest after midnight has an important job…",
  welcomeFr:"Bienvenue à Édimbourg ! En Écosse, le réveillon du Nouvel An a son propre nom : Hogmanay. Pendant longtemps, c’était même plus important que Noël. Fiona et Callum ont nettoyé toute la maison, et le premier invité après minuit a une mission importante…",
  inv:{event:"a Hogmanay party", time:"8 pm", place:"our flat in the Old Town", extra:"There'll be food, music and a ceilidh (a Scottish dance). You can see the castle from our window. Wear something warm… or a kilt!", short:"Hogmanay at ours: food, dancing + a view of the castle 🏰"},
  need:"some shortbread", bring:"a box of shortbread", other:"some music for the party", help:"clean the house before midnight",
  style:"A warm party at home, with small bites, music and dancing. The big meal is the next day: a steak pie.", styleFr:"Une fête chaleureuse à la maison, avec des petites bouchées, de la musique et de la danse. Le grand repas est le lendemain : une tourte à la viande.",
  word:"Scottish people say 'nibbles' or 'finger food'. 'Wee' means small: 'Would you like a wee bite to eat?'",
  venues:[["🎉","The street party","Live music, DJs, pipes and drums in the city centre, with the castle above you. You need a ticket.","££","lively"],["🔥","The torchlight procession","On December 29th, thousands of people walk through the city with real torches.","££","lively"],["💃","A ceilidh","A traditional dance. Somebody calls out the steps, so beginners are welcome!","££","lively"],["🍺","A cosy pub","A fire, a fiddle, and everyone singing. Book early!","££","peaceful"],["🏴","Calton Hill","A hill with a wonderful view of the castle and the fireworks. It's very windy!","Free","peaceful"]],
  bagWhy:"It's 3°C and windy, and you're going to be outside for hours. Fiona says: 'Bring layers, and leave your umbrella: the wind will break it!'",
  bag:[["🧣","a thick scarf",1],["🧤","warm gloves",1],["🎟️","your ticket",1],["🥾","waterproof boots",1],["☂️","an umbrella",0],["🩱","a swimsuit",0],["🕶️","sunglasses",0],["🩴","flip-flops",0]],
  dishes:[["🥧","steak pie","une tourte au bœuf","The traditional Scottish meal on New Year's Day: beef, gravy and pastry.","main"],["🧆","haggis bites","des bouchées de haggis","Little fried balls of haggis: spicy meat and oats. Try one before you ask!","nibbles"],["🐟","smoked salmon on oatcakes","du saumon fumé sur des galettes d’avoine","Scottish salmon on a small, dry oat biscuit.","nibbles"],["🍲","lentil soup","une soupe de lentilles","A hot soup to warm you up after the street party.","side"],["🍪","shortbread","des sablés au beurre","A rich butter biscuit. It's a lucky gift at New Year.","sweet"],["🍰","black bun","un gâteau aux fruits secs","A very dark fruit cake inside pastry, only for Hogmanay.","sweet"],["🍓","cranachan","un dessert à la framboise et à l’avoine","Raspberries, cream, oats, honey and a little whisky.","sweet"],["🥃","a wee dram","un petit verre de whisky","A small glass of whisky. No thank you is a good answer too!","drink"]],
  guests:[["Hamish","🧔🏻‍♂️","Can you dance a ceilidh?",["No, but I'd like to learn. Can you show me?","I dance not, me.","Yes, I can to dance."]],["Ailsa","👱🏻‍♀️","Did you go to the torchlight procession?",["Yes, I did. It was beautiful!","Yes, I go yesterday it's beautiful.","Yes, I was a torch."]]],
  sayMid:"Happy New Year! A guid New Year to ane an' a'!",
  midnight:{A2:"In Scotland, New Year's Eve is called Hogmanay. Before midnight, people clean the house. In Edinburgh there is a big street party with music. At midnight, there are fireworks near the castle. Everybody sings 'Auld Lang Syne' and holds hands. After midnight, people visit their friends. The first visitor of the year brings a small gift for good luck.",
   B1:"Hogmanay is the Scottish name for New Year's Eve, and in Edinburgh it lasts for days. It begins on December 29th, when thousands of people carry torches through the streets. On the 31st there is a street party below the castle, with fireworks at midnight. People join hands and sing 'Auld Lang Syne', which was written down by the Scottish poet Robert Burns in 1788. Then comes 'first-footing': the first person who walks into your home after midnight should bring a gift, and with it, good luck for the year."},
  trad:[["🚪","First-footing","The first person to enter the house after midnight brings good luck. Traditionally, it should be a tall man with dark hair!"],["🧹","Redding the house","People clean the house before midnight, to sweep out the bad luck of the old year."],["🎶","Auld Lang Syne","Everybody makes a circle and holds hands. For the last verse, they cross their arms."],["🌊","The Loony Dook","On January 1st, people in funny costumes jump into the freezing sea, often for charity."]],
  luck:[["🪨 coal","a warm house"],["🍪 shortbread","you'll never be hungry"],["🧂 salt","health and flavour"],["🥃 whisky","good cheer"]],
  day:[["🌊","The Loony Dook","Near Edinburgh, people run into the ice-cold water in fancy dress. 'Loony' means crazy!"],["🥧","Steak pie for lunch","The family sits down to a big, hot steak pie with vegetables."],["🎻","Free music in the city","There are concerts in different places in Edinburgh on New Year's Day."],["😴","One more day off","In Scotland, January 2nd is a public holiday too. In England, it isn't!"]],
  dayEvent:"we ate steak pie with the family", foods:["haggis bites","shortbread","steak pie"] },

 uk:{ key:"uk", flag:"🏴󠁧󠁢󠁥󠁮󠁧󠁿", city:"London", country:"England", code:"LHR", lang:"en-GB", tz:"Europe/London", season:"winter", temp:"6°C", cur:"£", family:"The Bennett family",
  host:{name:"Priya",av:"👩🏽"}, partner:{name:"James",av:"👨🏼"}, kid:{name:"Zoe",av:"👧🏽"}, elder:{name:"Grandad Arthur",av:"👴🏻"},
  tag:"Twelve bongs from Big Ben", landmark:"Big Ben and the London Eye", hello:"Hello, hello! Let me take your coat.",
  welcome:"Welcome to London! Priya and James are having a house party. There's a buffet in the kitchen, a dance floor in the living room, and somebody is always making a cup of tea. At midnight, everyone stops to listen to Big Ben.",
  welcomeFr:"Bienvenue à Londres ! Priya et James organisent une fête à la maison. Il y a un buffet dans la cuisine, une piste de danse dans le salon, et toujours quelqu’un qui prépare du thé. À minuit, tout le monde s’arrête pour écouter Big Ben.",
  inv:{event:"a New Year's Eve party", time:"8.30 pm", place:"our house in Greenwich", extra:"It's a house party with a buffet, silly games and dancing. The dress code is 'something that sparkles'!", short:"House party! Buffet, games + dancing. Wear sparkles ✨"},
  need:"a bottle", bring:"a bottle of fizz and some orange juice", other:"some crisps", help:"put the sausage rolls in the oven",
  style:"A buffet: lots of finger food on the kitchen table. People stand, chat and come back for more.", styleFr:"Un buffet : plein de choses à manger avec les doigts sur la table de la cuisine. On reste debout, on discute et on revient se servir.",
  word:"The British say 'nibbles' or 'finger food' at home, and 'canapés' at an elegant party. A 'bring a bottle' party means: bring something to drink!",
  venues:[["🎡","The fireworks on the Thames","The big show near the London Eye. In 2026, tickets cost from £20 to £55 and sold out early.","£££","lively"],["🏠","A house party","Food, games and the fireworks live on TV. It's the most relaxed choice.","Free","peaceful"],["🍻","The local pub","Live music and a countdown with the neighbours. Some pubs sell tickets.","££","lively"],["🚢","A boat on the river","Dinner and dancing on the Thames, with a wonderful view.","£££","elegant"],["🌳","Primrose Hill or a park with a view","A quieter place to see the skyline. Check first: some parks close at night.","Free","peaceful"]],
  bagWhy:"You have tickets for the fireworks by the river. You need your ticket, and the person who bought the tickets needs photo ID.",
  bag:[["🎟️","your ticket",1],["🪪","your photo ID",1],["🧥","a warm coat",1],["🔋","a phone charger",1],["🎇","your own fireworks",0],["🪑","a kitchen chair",0],["🧴","sunscreen",0],["🐕","your dog",0]],
  dishes:[["🥐","sausage rolls","des feuilletés à la saucisse","Hot sausage meat in pastry. They always disappear first!","nibbles"],["🥩","mini Yorkshire puddings","des mini Yorkshire puddings","Tiny puddings with roast beef and horseradish sauce.","nibbles"],["🧀","cheese and pineapple sticks","des piques fromage-ananas","A funny classic from the 1970s. Grandad's favourite.","nibbles"],["🥔","crisps and dips","des chips et des sauces","British 'crisps' are American 'chips'.","nibbles"],["🐟","smoked salmon blinis","des blinis au saumon fumé","Small, elegant pancakes with salmon and cream.","nibbles"],["🥚","mini Scotch eggs","des mini œufs écossais","An egg inside sausage meat and breadcrumbs. They're English, not Scottish!","nibbles"],["🍓","trifle","un trifle","Layers of cake, fruit, custard and cream in a big glass bowl.","sweet"],["🥂","fizz","des bulles (vin pétillant)","An informal word for sparkling wine: champagne, prosecco or English sparkling wine.","drink"]],
  guests:[["Oliver","👨🏻‍🦱","So, how do you know Priya?",["We work together. What about you?","I know Priya since the work.","I know how Priya."]],["Beth","👩🏻‍🦱","Did you find the house all right?",["Yes, thanks. The directions were very clear.","Yes, I have found it right, not left.","The house is all right, thank you."]]],
  sayMid:"Happy New Year! Come here and give me a hug!",
  midnight:{A2:"In London, a lot of people go to a party at home or in a pub. Other people buy a ticket to see the fireworks near the London Eye. At midnight, the big clock starts to ring. The sound is 'Bong!' and we hear it twelve times. Then there are fireworks over the river. People kiss, hug and sing 'Auld Lang Syne'.",
   B1:"At midnight in London, everybody waits for one sound: the first 'bong' of Big Ben. Big Ben is really the name of the bell, not the clock tower. As it strikes twelve, fireworks explode around the London Eye and light up the River Thames. You need a ticket to watch from the river, so millions of people prefer to watch the show on television at a house party. When the bells stop, guests cross their arms, hold hands and sing 'Auld Lang Syne', even if they only know the first two lines!"},
  trad:[["🕛","Twelve bongs","The TV shows Big Ben live. Everybody counts down, then listens to the bell."],["🎶","Singing in a circle","People hold hands and sing 'Auld Lang Syne'. Almost nobody knows all the words."],["🚪","Open the doors","In some old families, people open the back door to let the old year out and the front door to let the New Year in."],["🐇","White rabbits!","Some people say 'white rabbits' first thing on the first day of the month, for good luck."]],
  luck:[["🚪 the back door","let the old year out"],["🐇 'white rabbits'","words for good luck"],["🔔 Big Ben","the name of the bell"],["🍾 'bring a bottle'","bring something to drink"]],
  day:[["🥁","The New Year's Day Parade","Marching bands, dancers and giant balloons walk through the centre of London."],["🍳","A full English breakfast","Eggs, bacon, beans, toast and tea: the national cure for a late night."],["🚶","A long walk","Put on your boots, walk through a cold park and finish at the pub."],["📺","Films on the sofa","A blanket, some leftover chocolates and an old film. Perfect."]],
  dayEvent:"we watched the parade", foods:["sausage rolls","trifle","mini Yorkshire puddings"] },

 us:{ key:"us", flag:"🇺🇸", city:"New York", country:"the USA", code:"JFK", lang:"en-US", tz:"America/New_York", season:"winter", temp:"1°C", cur:"$", family:"The Johnson family",
  host:{name:"Olivia",av:"👩🏾"}, partner:{name:"Marcus",av:"👨🏾"}, kid:{name:"Noah",av:"👦🏾"}, elder:{name:"Grandma Ruth",av:"👵🏾"},
  tag:"The ball drop in Times Square", landmark:"the Times Square ball", hello:"Hey, you made it! Get in here!",
  welcome:"Welcome to New York City! Olivia and Marcus live in Brooklyn. Tonight there's a cocktail party at their apartment, with appetizers, party hats and the famous ball drop. And tomorrow, Grandma Ruth is cooking a lucky lunch from the South.",
  welcomeFr:"Bienvenue à New York ! Olivia et Marcus vivent à Brooklyn. Ce soir, il y a un cocktail dans leur appartement, avec des amuse-bouches, des chapeaux de fête et la fameuse descente de la boule. Et demain, Grandma Ruth prépare un déjeuner porte-bonheur du Sud.",
  inv:{event:"a New Year's Eve party", time:"8 pm", place:"our apartment in Brooklyn", extra:"We'll have appetizers and drinks, and we'll watch the ball drop at midnight. Dress to impress! And stay for Grandma Ruth's lucky lunch on New Year's Day.", short:"Party at our place! Apps, drinks + the ball drop 🎉"},
  need:"an appetizer", bring:"some spinach dip and chips", other:"some sparkling cider for the kids", help:"put up the balloons",
  style:"A cocktail party with appetizers. Some people go to a restaurant for a big steak or lobster dinner instead.", styleFr:"Un cocktail avec des amuse-bouches. D’autres préfèrent aller au restaurant pour un grand dîner, avec un steak ou un homard.",
  word:"Americans say 'appetizers' ('apps' for short) or 'hors d'oeuvres'. They pronounce it 'or DURVS'!",
  venues:[["🗽","Times Square","It's free and very famous. But you wait for hours, it's cold, and there are no bathrooms!","Free","lively"],["🏠","A party at home","Good food, warm feet and the ball drop on TV.","Free","peaceful"],["🍽️","A fancy restaurant","Dress up for a dinner with several courses and a champagne toast.","$$$","elegant"],["🚢","A harbor cruise","Dance on a boat and see fireworks near the Statue of Liberty.","$$$","elegant"],["🌉","The Brooklyn waterfront","A walk by the river with a view of Manhattan.","Free","peaceful"]],
  bagWhy:"You're going to Times Square! The rules say: no backpacks, no umbrellas, no folding chairs and no alcohol. And you can't come back in if you leave.",
  bag:[["🧤","warm gloves",1],["🥪","some snacks",1],["🔋","a phone charger",1],["🧦","an extra pair of socks",1],["🎒","a big backpack",0],["☂️","an umbrella",0],["🪑","a folding chair",0],["🍾","a bottle of champagne",0]],
  dishes:[["🍤","shrimp cocktail","un cocktail de crevettes","Cold shrimp with a spicy tomato sauce. A New Year's Eve classic.","nibbles"],["🥣","spinach dip","une sauce aux épinards","A warm, creamy dip with artichokes. You eat it with chips.","nibbles"],["🌭","pigs in a blanket","des mini saucisses feuilletées","Mini hot dogs in pastry. In the UK, they're wrapped in bacon!","nibbles"],["🥚","deviled eggs","des œufs mimosa","Eggs with a creamy, spicy filling.","nibbles"],["🫘","Hoppin' John","du riz aux haricots cornille","Black-eyed peas and rice. A lucky dish from the South for New Year's Day.","main"],["🥬","collard greens","des feuilles de chou vert","Green like dollar bills! They mean money in the new year.","side"],["🌽","cornbread","du pain de maïs","Yellow like gold. Another lucky food.","side"],["🥂","sparkling cider","du jus de pomme pétillant","No alcohol: perfect for Noah, and for the driver.","drink"]],
  guests:[["Jasmine","👩🏽‍🦱","I love your outfit! Where did you get it?",["Thank you! I got it at a little store near my place.","Thank you, I am an outfit.","I get it yesterday since."]],["Mike","🧔🏻","Do you have any plans for tomorrow?",["Yes, I'm having lunch with Olivia's family.","Yes, I have a plan of the city.","Tomorrow I had lunch."]]],
  sayMid:"Happy New Year! Woo-hoo!",
  midnight:{A2:"In New York, many people go to Times Square. They wait for a long time, and it is cold. At 11:59 pm, a big ball of lights starts to go down. It takes sixty seconds. Everybody counts: ten, nine, eight… At midnight, the ball stops, and a lot of confetti falls from the sky. People kiss and sing. Millions of people watch it on TV.",
   B1:"The Times Square ball drop has been a New York tradition since 1907. The new ball is 12.5 feet wide (almost four metres) and is covered with more than 5,000 crystals. At 11:59 pm, it starts to come down, and the crowd counts the last ten seconds together. At midnight, about 3,000 pounds of confetti fall on the square, and some of the pieces have people's wishes written on them. There are no bathrooms, no food stands and no chairs, but people say it's a night they will never forget."},
  trad:[["🟡","The ball drop","The ball comes down for the last sixty seconds of the year."],["💋","A kiss at midnight","People say you should kiss someone you love, so you won't be lonely in the new year."],["📯","Make some noise!","Paper horns, whistles, pots and pans… In old stories, noise frightens bad luck away."],["🫘","Lucky food","In the South, people eat black-eyed peas, greens and cornbread on January 1st."]],
  luck:[["🫘 black-eyed peas","coins"],["🥬 collard greens","paper money"],["🌽 cornbread","gold"],["📯 noisemakers","frighten bad luck away"]],
  day:[["🍲","Grandma Ruth's lucky lunch","Hoppin' John, greens and cornbread. Some people eat exactly 365 peas: one for each day!"],["🏈","Football on TV","New Year's Day means parades and college football games."],["🏃","A cold swim","At Coney Island, people run into the icy ocean for the Polar Bear Plunge."],["🏋️","The gym is full!","Everybody starts their New Year's resolutions… until February."]],
  dayEvent:"we ate Grandma Ruth's lucky lunch", foods:["shrimp cocktail","deviled eggs","Hoppin' John"] }
};
const CITY_ORDER = ["nz","au","za","sc","uk","us"];
/* =========================================================
   2. VOCABULARY  [icon, English, French, definition, example, tag]
   ========================================================= */
const VOCAB = [
 { id:"invite", name:"📩 Invitations & planning", intro:"Everything you need to invite, accept, decline and organise.", words:[
  ["💌","an invitation","une invitation","a message that asks someone to come to an event","I sent the invitations by email."],
  ["🏠","to host","recevoir, organiser chez soi","to have a party or guests at your home","We're hosting New Year's Eve this year."],
  ["👋","a guest","un invité / une invitée","a person who comes to your party","Twenty guests are coming tonight."],
  ["✅","to accept","accepter","to say yes to an invitation","She accepted our invitation immediately."],
  ["🙅","to decline","refuser poliment","to say no politely","I had to decline because I was working."],
  ["📝","to RSVP","répondre à une invitation","to say if you can come or not (from the French!)","Please RSVP by December 20th."],
  ["🎁","to bring","apporter","to take something with you to a place","Can I bring anything?"],
  ["🤝","to give someone a hand","donner un coup de main","to help someone","Can I give you a hand in the kitchen?","B1"],
  ["👔","the dress code","la tenue exigée","the type of clothes you should wear","The dress code is black and gold."],
  ["🎟️","to book a ticket","réserver un billet","to buy a place before the event","You should book your tickets early."]]},
 { id:"countdown", name:"🕛 The countdown & midnight", intro:"The most exciting minute of the year.", words:[
  ["🔟","the countdown","le compte à rebours","when people count from ten to zero","The countdown starts in one minute!"],
  ["🌃","New Year's Eve","le réveillon / la Saint-Sylvestre","the evening of December 31st","What are you doing on New Year's Eve?"],
  ["📅","New Year's Day","le jour de l’An","January 1st","The shops are closed on New Year's Day."],
  ["🕛","midnight","minuit","twelve o'clock at night","At midnight, everybody cheered."],
  ["🎆","fireworks","un feu d’artifice","colourful explosions in the sky","We watched the fireworks from the bridge."],
  ["🎇","a sparkler","un cierge magique","a small stick that burns with bright stars","The children wrote their names with sparklers."],
  ["🎊","confetti","des confettis","small pieces of coloured paper","There was confetti in my hair!"],
  ["🟡","the ball drop","la descente de la boule (à Times Square)","the ball of lights that comes down in New York","A billion people watch the ball drop on TV, they say."],
  ["📣","to cheer","acclamer, pousser des cris de joie","to shout because you are happy","The crowd cheered at midnight."],
  ["🔔","to strike midnight","sonner minuit","(a clock) to ring twelve times","When the clock strikes midnight, we kiss.","B1"],
  ["🥳","to ring in the New Year","fêter l’arrivée de la nouvelle année","to celebrate the start of the year","We rang in the New Year with old friends.","B1"]]},
 { id:"people", name:"💃 At the party", intro:"People, music and dancing.", words:[
  ["🕺","to dance","danser","to move to music","We danced until three in the morning."],
  ["🎧","a DJ","un DJ","a person who plays music at a party","The DJ played songs from the eighties."],
  ["🎉","a house party","une fête à la maison","a party in someone's home","They always have a house party."],
  ["👯","to have fun","s’amuser","to enjoy yourself","Did you have fun last night?"],
  ["💬","small talk","de la conversation légère","easy conversation with people you don't know well","I'm not very good at small talk.","B1"],
  ["🤗","to give someone a hug","prendre quelqu’un dans ses bras","to put your arms around someone","Give me a hug! Happy New Year!"],
  ["💋","a kiss at midnight","un baiser à minuit","a tradition at twelve o'clock","They shared a kiss at midnight."],
  ["🎩","a party hat","un chapeau de fête","a funny paper hat","Grandad is wearing a gold party hat."],
  ["📯","a noisemaker","une langue de belle-mère, un sifflet","a small object that makes noise","The kids love the noisemakers."],
  ["🎈","a balloon","un ballon (de baudruche)","a coloured bag full of air","We need fifty gold balloons."],
  ["😴","to stay up late","veiller tard","to go to bed very late","The children can stay up late tonight."]]},
 { id:"nibbles", name:"🥟 Nibbles & hors d'oeuvres", intro:"One idea, many names: appetizers (US), nibbles (UK, Australia, New Zealand), canapés, finger food.", words:[
  ["🥟","finger food","des bouchées à manger avec les doigts","food you eat with your hands","Finger food is perfect for a party."],
  ["🍢","an appetizer","un amuse-bouche, une entrée","small food before a meal","She made three different appetizers.","🇺🇸"],
  ["🫒","nibbles","des petites choses à grignoter","small snacks with drinks","Help yourself to some nibbles!","🇬🇧"],
  ["🥪","a canapé","un canapé","small bread with something on top, at an elegant party","Waiters were serving canapés."],
  ["🧀","a cheese board","un plateau de fromages","different cheeses on a board","Could you pass me the cheese board?"],
  ["🥐","a sausage roll","un feuilleté à la saucisse","sausage meat in pastry","I've eaten five sausage rolls!","🇬🇧"],
  ["🍤","shrimp / prawns","des crevettes","pink seafood (shrimp in the US, prawns in the UK)","The prawns are very fresh."],
  ["🥔","crisps / chips","des chips","thin fried potatoes (UK: crisps, US: chips)","There's a bowl of crisps on the table."],
  ["🥣","a dip","une sauce (pour tremper)","a thick sauce for chips or vegetables","This spinach dip is delicious."],
  ["🍽️","a buffet","un buffet","food on a big table: you serve yourself","The buffet opens at nine o'clock."]]},
 { id:"dinner", name:"🍖 Dinner & sweet things", intro:"For the people who prefer to sit down!", words:[
  ["🍖","a barbecue","un barbecue","meat and vegetables cooked outside","We have a barbecue on New Year's Eve."],
  ["🥧","a steak pie","une tourte au bœuf","beef and gravy in pastry","In Scotland, we eat steak pie on January 1st."],
  ["🫘","black-eyed peas","des haricots cornille (à œil noir)","small white beans with a black spot","Black-eyed peas bring good luck."],
  ["🌽","cornbread","du pain de maïs","yellow bread made with corn","Grandma's cornbread is the best."],
  ["🍰","a pavlova","une pavlova","a meringue with cream and fruit","I'd like a slice of pavlova."],
  ["🍪","shortbread","un sablé au beurre","a rich butter biscuit from Scotland","I brought a box of shortbread."],
  ["🍽","a three-course meal","un repas avec entrée, plat et dessert","a starter, a main course and a dessert","The restaurant is serving a three-course meal."],
  ["🍲","leftovers","les restes","food you didn't finish","We ate leftovers all day."],
  ["😋","to help yourself","se servir","to take food without asking","Please help yourself to dessert!"],
  ["🤤","to be starving","mourir de faim","(informal) to be very hungry","When do we eat? I'm starving!"]]},
 { id:"drinks", name:"🥂 Drinks & toasts", intro:"Raise your glass, with or without alcohol!", words:[
  ["🥂","to make a toast","porter un toast","to say some nice words, then drink","I'd like to make a toast."],
  ["🍾","sparkling wine","du vin pétillant","wine with bubbles","They opened a bottle of sparkling wine."],
  ["🫧","fizz","des bulles (familier)","an informal British word for sparkling wine","Would you like a glass of fizz?","🇬🇧"],
  ["🍹","a mocktail","un cocktail sans alcool","a cocktail with no alcohol","I'm driving, so I'll have a mocktail."],
  ["🍏","sparkling cider","du jus de pomme pétillant","apple juice with bubbles (US)","The kids drank sparkling cider.","🇺🇸"],
  ["🙌","Cheers!","Santé !","what you say before you drink","Cheers, everyone!"],
  ["🥃","to raise your glass","lever son verre","to hold up your glass for a toast","Please raise your glasses!"],
  ["🚗","a designated driver","le conducteur désigné (Sam)","the person who doesn't drink alcohol and drives","Tom is our designated driver tonight.","B1"],
  ["🥤","a soft drink","une boisson sans alcool","a cold drink with no alcohol","There are soft drinks in the fridge."]]},
 { id:"places", name:"🏙️ Places to celebrate", intro:"Where shall we go this year?", words:[
  ["🏙️","a rooftop bar","un bar sur le toit","a bar on top of a building","The view from the rooftop bar is amazing."],
  ["🍻","a pub","un pub","a British or Irish bar, often cosy","They're playing live music at the pub."],
  ["🚢","a boat cruise","une croisière en bateau","a trip on a boat","We had dinner on a boat cruise."],
  ["⚓","a harbour / harbor","un port","where boats stay (UK: harbour, US: harbor)","The fireworks light up the harbour."],
  ["🏞️","a viewpoint","un point de vue","a place where you can see a long way","We found a quiet viewpoint."],
  ["👥","a crowd","une foule","a lot of people together","I don't like big crowds."],
  ["🚶","a queue / a line","une file d’attente","people who are waiting (UK: queue, US: line)","The queue was very long."],
  ["🎪","a street party","une fête de rue","a party outside, in the street","The street party starts at eight."],
  ["🚕","to get a taxi","prendre un taxi","to travel in a taxi","It's hard to get a taxi after midnight."],
  ["🚧","to be closed off","être fermé à la circulation","(a street) with no cars allowed","The centre is closed off to traffic.","B1"]]},
 { id:"clothes", name:"👗 Clothes & weather", intro:"A sequin dress in London, flip-flops in Sydney!", words:[
  ["👗","a sequin dress","une robe à paillettes","a dress with small, shiny discs","She wore a gold sequin dress."],
  ["🤵","a bow tie","un nœud papillon","a tie in the shape of a butterfly","He's wearing a red bow tie."],
  ["👠","high heels","des talons hauts","shoes that make you taller","My feet hurt: I wore high heels all night."],
  ["✨","sparkly","pailleté, qui brille","with little points of light","I love your sparkly shoes!"],
  ["👕","to get dressed up","se mettre sur son trente-et-un","to wear elegant clothes","I love getting dressed up for a party.","B1"],
  ["🧥","a warm coat","un manteau chaud","you wear it outside in winter","Take a warm coat: it's freezing."],
  ["🧤","gloves","des gants","you wear them on your hands","I lost my gloves in Times Square."],
  ["🥶","It's freezing!","On gèle !","it's very, very cold","Close the door, it's freezing!"],
  ["🩴","flip-flops","des tongs","summer sandals (thongs in Australia, jandals in New Zealand)","In Sydney, you can wear flip-flops."],
  ["🧴","sunscreen","de la crème solaire","you put it on your skin in the sun","Don't forget your sunscreen!"]]},
 { id:"luck", name:"🍀 Luck & traditions", intro:"Do you believe in good luck?", words:[
  ["🍀","good luck","la chance","when good things happen to you","They say it brings good luck."],
  ["🐈‍⬛","bad luck","la malchance","when bad things happen to you","Sweep the bad luck out of the house!"],
  ["🚪","first-footing","la coutume du premier visiteur de l’année","the Scottish tradition of the first visitor","First-footing starts after midnight.","B1"],
  ["🧹","to sweep","balayer","to clean the floor with a broom","We sweep the floor before midnight."],
  ["🎶","Auld Lang Syne","« Ce n’est qu’un au revoir »","the song people sing at midnight","We sang Auld Lang Syne in a circle."],
  ["🔮","superstitious","superstitieux / superstitieuse","when you believe in luck","My grandmother is very superstitious.","B1"],
  ["🌅","the first sunrise","le premier lever de soleil","when the sun comes up on January 1st","We watched the first sunrise on the beach."],
  ["🥁","a parade","un défilé","music and dancers in the street","The parade starts at noon."],
  ["🌊","a cold-water swim","une baignade en eau froide","a swim in the winter sea","Are you brave enough for a cold-water swim?"]]},
 { id:"resolutions", name:"🎯 New Year's resolutions", intro:"This year, I'm really going to do it!", words:[
  ["🎯","a New Year's resolution","une bonne résolution","a promise you make to yourself","My New Year's resolution is to read more."],
  ["🏋️","to get fit","se remettre en forme","to become strong and healthy","I'm going to get fit this year."],
  ["🚭","to give up / to quit","arrêter (une habitude)","to stop doing something forever","He wants to give up smoking."],
  ["💰","to save money","économiser","to keep money, not spend it","We're saving money for a trip."],
  ["🗣️","to improve my English","améliorer mon anglais","to become better at English","I practise every day to improve my English."],
  ["📵","to spend less time on my phone","passer moins de temps sur mon téléphone","to use your phone less","I want to spend less time on my phone."],
  ["🌱","a healthy habit","une bonne habitude","something good you do regularly","Walking is a healthy habit."],
  ["👣","a small step","un petit pas","an easy first action","Start with one small step."],
  ["📈","to make progress","faire des progrès","to get better","You're making a lot of progress!"],
  ["🧗","to keep a resolution","tenir une résolution","to continue, not stop","It's hard to keep a resolution."],
  ["💔","to break a resolution","ne pas tenir une résolution","to stop doing it","I broke my resolution after two weeks!","B1"]]},
 { id:"wishes", name:"💛 Wishes & feelings", intro:"Kind words for the New Year.", words:[
  ["🌟","Happy New Year!","Bonne année !","the greeting for January 1st","Happy New Year to you and your family!"],
  ["🙏","All the best","Meilleurs vœux","a friendly wish","All the best for the New Year!"],
  ["💪","good health","la bonne santé","when your body is well","I wish you good health and happiness."],
  ["🤞","to look forward to","avoir hâte de","to be happy about something in the future","I'm looking forward to seeing you.","B1"],
  ["😌","grateful","reconnaissant(e)","when you want to say thank you","I'm grateful for my friends."],
  ["🤩","excited","enthousiaste, impatient(e)","very happy about something new","I'm excited about this year!"],
  ["🥹","moved","ému(e)","when you feel strong emotions","I was moved by her toast.","B1"],
  ["🧡","a fresh start","un nouveau départ","the chance to begin again","January is a fresh start."],
  ["📖","to look back on","repenser à, faire le bilan de","to think about the past","We looked back on the year together.","B1"]]},
 { id:"morning", name:"☕ The morning after", intro:"January 1st, around noon…", words:[
  ["🛌","to sleep in","faire la grasse matinée","to stay in bed late","On January 1st, I always sleep in."],
  ["🍳","brunch","un brunch","breakfast and lunch together","Let's have brunch at eleven."],
  ["🤕","a hangover","la gueule de bois","when you feel ill after too much alcohol","He drank too much, so he has a hangover."],
  ["🥱","exhausted","épuisé(e)","very, very tired","I was exhausted after the party."],
  ["🗑️","to clean up","nettoyer, ranger","to make a place clean again","Let me help you clean up."],
  ["🏦","a public holiday","un jour férié","a day when most people don't work","January 1st is a public holiday."],
  ["📱","to call your family","appeler sa famille","to phone the people you love","I call my family on New Year's Day."],
  ["💌","a thank-you note","un mot de remerciement","a short message to say thanks","I sent our hosts a thank-you note."]]},
 { id:"slang", name:"🌏 Local words", intro:"Say it like a local in our six cities!", words:[
  ["🥝","Kia ora!","Bonjour ! (Nouvelle-Zélande, maori)","hello, in Māori and New Zealand English","Kia ora! Welcome to Auckland!","NZ"],
  ["🏡","a bach","une petite maison de vacances","a simple holiday home in New Zealand (say 'batch')","They have a bach near the beach.","NZ"],
  ["🦘","G'day, mate!","Salut !","hello, in Australia","G'day, mate! How are you going?","AU"],
  ["🧊","an esky","une glacière","a cool box, in Australia","Put the drinks in the esky.","AU"],
  ["🔥","a braai","un barbecue (Afrique du Sud)","a barbecue, in South Africa","Come to our braai on Saturday!","ZA"],
  ["👌","lekker","super, délicieux (Afrique du Sud)","great or tasty, in South Africa","This food is lekker!","ZA"],
  ["🐑","wee","petit (Écosse)","small, in Scotland","Would you like a wee piece of cake?","Scot"],
  ["🏰","Hogmanay","le réveillon du 31 en Écosse","New Year's Eve, in Scotland","Hogmanay in Edinburgh is magical.","Scot"],
  ["☕","knackered","crevé(e) (familier)","very tired, in British slang","I'm knackered! I went to bed at four.","UK"],
  ["🍎","Awesome!","Génial !","great, very common in the USA","Your party was awesome!","US"]]}
];
const UK_US = [["appetizers","starters / nibbles"],["shrimp","prawns"],["chips","crisps"],["vacation","holiday"],["pants","trousers"],["sweater","jumper"],["apartment","flat"],["to stand in line","to queue"],["pigs in a blanket (pastry)","pigs in blankets (bacon)"],["January 1st (1/1)","1st January (1/1)"],["12/31 (month first)","31/12 (day first)"],["harbor · color · favorite","harbour · colour · favourite"]];
/* =========================================================
   3. GRAMMAR: 8 units x 4 levels
   mcq: [question, [correct, wrong, wrong], hint] · gap: [text, "answer|other answer", hint]
   order: "chunk|chunk|chunk." · fix: [wrong, correct, hint]
   ========================================================= */
const GRAMMAR = [
 { id:"g1", icon:"🎯", title:"Going to & will: plans and promises",
   rule:`<table class="rule-table"><tr><th>be going to + verb</th><th>will + verb</th></tr>
   <tr><td><b>A plan you already have</b><br><i>I'm going to join a gym.</i></td><td><b>A decision now, an offer, a promise</b><br><i>I'll help you! · I'll call you, I promise.</i></td></tr>
   <tr><td>I'm <b>not</b> going to smoke.</td><td>I <b>won't</b> be late.</td></tr>
   <tr><td><b>Are</b> you going to dance?</td><td><b>Will</b> you come with me?</td></tr></table>
   <p>⚠️ After <b>to</b> and after <b>will</b>, use the <b>base verb</b>: <i>I will <s>to</s> go</i> ❌ → <i>I will go</i> ✅</p>`,
   fr:"« Be going to » pour un projet déjà décidé ; « will » pour une décision immédiate, une offre ou une promesse. Après will : base verbale, sans « to ».",
   examples:["This year, I'm going to learn to cook.","Your hands are full. I'll open the door!","We're going to spend New Year's Eve in Edinburgh.","I won't forget to call you at midnight."],
   mcq:[
    ["We have our tickets! We ___ watch the fireworks in Sydney.",["are going to","will to","go to"],"The plan is already decided → going to."],
    ["“The bag is too heavy!” “Wait, I ___ help you.”",["'ll","'m going","am"],"A decision at this moment → will."],
    ["She ___ going to give up chocolate in January.",["is","will","has"],"be + going to."],
    ["I promise I ___ tell anyone your secret.",["won't","don't","am not"],"A promise → will / won't."],
    ["___ you going to stay up until midnight?",["Are","Will","Do"],"Question with going to → Are you…"],
    ["Next year, I will ___ more books.",["read","to read","reading"],"will + base verb."]],
   gap:[
    ["This year, I'm ___ to exercise twice a week.","going","be + … + to."],
    ["Don't worry about dessert. We ___ (bring) it!","will bring|'ll bring|we'll bring","An offer → will."],
    ["They ___ (be) going to host a party on the 31st.","are|'re","they → are."],
    ["He isn't going to ___ (drink), because he's driving.","drink","Base verb after to."],
    ["I promise I ___ (not / be) late.","won't be|will not be","will not = won't."],
    ["What are you going to ___ (wear) tonight?","wear","Base verb after to."]],
   order:[["I'm|going to|learn|a new language."],["We|aren't|going to|stay|at home."],["Will|you|send me|a message|at midnight?"],["What|are|you|going to|do|on New Year's Eve?"]],
   fix:[
    ["I will to stop smoking.","I will stop smoking.|I'll stop smoking.","No 'to' after will."],
    ["She going to save money.","She is going to save money.|She's going to save money.","A word is missing: be."],
    ["We are going to eating at nine.","We are going to eat at nine.|We're going to eat at nine.","Base verb after to."],
    ["He wills call you tomorrow.","He will call you tomorrow.|He'll call you tomorrow.","will never changes."]]
 },
 { id:"g2", icon:"🕛", title:"At, on, in, until, by: party time",
   rule:`<table class="rule-table"><tr><th>AT + a time</th><th>ON + a day or date</th><th>IN + a longer period</th></tr>
   <tr><td>at <b>midnight</b><br>at <b>9 pm</b><br>at <b>the end</b> of the year</td><td>on <b>New Year's Eve</b><br>on <b>January 1st</b><br>on <b>Friday night</b> ⚠️</td><td>in <b>January</b><br>in <b>${YEAR}</b><br>in <b>the evening</b></td></tr></table>
   <p><b>until</b> = the action continues to that moment: <i>We danced <b>until</b> 3 am.</i><br><b>by</b> = not later than: <i>Please answer <b>by</b> December 20th.</i></p>`,
   fr:"AT pour une heure précise, ON pour un jour ou une date, IN pour un mois, une année ou un moment de la journée. « Until » = jusqu’à ; « by » = au plus tard.",
   examples:["The fireworks start at midnight.","What are you doing on New Year's Eve?","It's summer in January in Australia.","We stayed at the party until four o'clock.","Please RSVP by December 20th."],
   mcq:[
    ["The countdown finishes ___ midnight.",["at","on","in"],"A precise time → at."],
    ["Are you working ___ New Year's Day?",["on","in","at"],"A day → on."],
    ["It's hot in Cape Town ___ December.",["in","on","at"],"A month → in."],
    ["We danced ___ five in the morning!",["until","by","on"],"The action continued → until."],
    ["Please answer ___ December 20th, not later.",["by","until","in"],"Not later than → by."],
    ["I'm going to learn to swim ___ "+YEAR+".",["in","on","at"],"A year → in."]],
   gap:[
    ["The party is ___ December 31st.","on","A date → on."],
    ["The guests are arriving ___ 8 o'clock.","at","A time → at."],
    ["Many people start going to the gym ___ January.","in","A month → in."],
    ["The children can stay up ___ midnight tonight.","until|till","The action continues to that moment."],
    ["You must buy your ticket ___ Friday. After that, it's too late.","by","Not later than."],
    ["___ the end of the evening, everyone sang together.","at","… the end of."]],
   order:[["The party|starts|at|nine o'clock."],["We|always|call Grandma|on|New Year's Day."],["They|stayed|on the beach|until|sunrise."],["What time|are|you|leaving|in|the morning?"]],
   fix:[
    ["We're having a party in December 31st.","We're having a party on December 31st.|We are having a party on December 31st.","A date → on."],
    ["The ball drops on midnight.","The ball drops at midnight.","A time → at."],
    ["Many gyms are full on January.","Many gyms are full in January.","A month → in."],
    ["We danced by three in the morning.","We danced until three in the morning.|We danced till three in the morning.","The action continued."]]
 },
 { id:"g3", icon:"📖", title:"Looking back: past simple or present perfect?",
   rule:`<table class="rule-table"><tr><th>Past simple: finished time</th><th>Present perfect: this year (not finished) / life experience</th></tr>
   <tr><td><i>I <b>went</b> to Scotland <b>in May</b>.</i><br><i>We <b>danced</b> <b>last night</b>.</i></td><td><i>I<b>'ve been</b> to three countries <b>this year</b>.</i><br><i><b>Have</b> you <b>ever seen</b> the ball drop?</i></td></tr>
   <tr><td>yesterday · last year · in 2024 · ago</td><td>ever · never · already · yet · this year</td></tr></table>
   <p>Form: <b>have / has + past participle</b> (<i>go → gone / been, see → seen, eat → eaten, make → made</i>)</p>`,
   fr:"Prétérit pour un moment terminé (yesterday, last year, ago). Present perfect (have/has + participe passé) pour une période non terminée (this year) ou une expérience de vie (ever, never).",
   examples:["I've learned a lot of English this year.","Last New Year's Eve, we stayed at home.","Have you ever celebrated New Year abroad?","She has never tried haggis."],
   mcq:[
    ["___ you ever been to Times Square?",["Have","Did","Are"],"Experience + ever → present perfect."],
    ["Last year, we ___ New Year's Eve in London.",["spent","have spent","spend"],"last year = finished → past simple."],
    ["I ___ a lot of new people this year.",["have met","met since","am meet"],"this year is not finished → present perfect."],
    ["He has never ___ oysters.",["eaten","ate","eat"],"has + past participle."],
    ["The party ___ at 4 am.",["finished","has finished","finish"],"4 am = a finished moment."],
    ["They haven't bought the drinks ___.",["yet","already","ago"],"negative → yet."]],
   gap:[
    ["I've ___ (see) the Sydney fireworks on TV many times.","seen","see → saw → …"],
    ["We ___ (sing) Auld Lang Syne at midnight last night.","sang","last night → past simple of sing."],
    ["Has she ever ___ (make) a New Year's resolution?","made","Past participle of make."],
    ["Two years ago, they ___ (go) to Cape Town.","went","ago → past simple of go."],
    ["I ___ (not / finish) my list of resolutions yet.","haven't finished|have not finished","yet → present perfect."],
    ["What ___ you do last New Year's Eve?","did","Past question."]],
   order:[["Have|you|ever|been|to Scotland?"],["I|have|never|seen|the ball drop."],["We|didn't|go|to bed|before three."],["What|have|you|learned|this year?"]],
   fix:[
    ["I have seen the fireworks yesterday.","I saw the fireworks yesterday.","yesterday → past simple."],
    ["Did you ever been to Sydney?","Have you ever been to Sydney?","ever + been → have."],
    ["She has ate all the shortbread.","She has eaten all the shortbread.|She's eaten all the shortbread.","Past participle of eat."],
    ["We didn't went to the party.","We didn't go to the party.|We did not go to the party.","didn't + base verb."]]
 },
 { id:"g4", icon:"🍀", title:"If & when: luck and superstitions",
   rule:`<p><b>If + present, … will + verb</b>: a real possibility in the future.</p>
   <table class="rule-table"><tr><th>If / When / As soon as + present</th><th>will + verb</th></tr>
   <tr><td><i>If you <b>eat</b> black-eyed peas,</i></td><td><i>you<b>'ll have</b> good luck.</i></td></tr>
   <tr><td><i>When the clock <b>strikes</b> twelve,</i></td><td><i>we<b>'ll sing</b>.</i></td></tr></table>
   <p>⚠️ No <b>will</b> after <i>if, when, as soon as</i>: <i>When I <s>will arrive</s></i> ❌ → <i>When I arrive</i> ✅. <br><b>if</b> = maybe · <b>when</b> = it's certain. <b>unless</b> = if… not.</p>`,
   fr:"Après if, when, as soon as : PRÉSENT en anglais, même si on parle du futur (« quand j’arriverai » = when I arrive). « If » = si (peut-être), « when » = quand (c’est sûr).",
   examples:["If it rains, we'll watch the fireworks on TV.","When the countdown starts, I'll hold your hand.","As soon as I get home, I'll call you.","You won't find a taxi unless you book one."],
   mcq:[
    ["If you ___ early, you'll find a good spot.",["arrive","will arrive","arrived"],"No will after if."],
    ["When the clock strikes midnight, we ___ our glasses.",["will raise","raised","raising"],"The result → will."],
    ["I'll send you a photo as soon as the fireworks ___.",["start","will start","started"],"as soon as + present."],
    ["If the first visitor brings coal, the house ___ warm all year.",["will be","is being","was"],"The result → will."],
    ["We'll miss the countdown ___ we leave now!",["unless","if","when"],"unless = if we don't."],
    ["___ it snows, the party will be inside.",["If","Unless","As"],"Maybe it will snow → if."]],
   gap:[
    ["If you make a wish, it ___ (come) true!","will come|'ll come|it'll come","The result → will + verb."],
    ["When I ___ (get) home, I'll go straight to bed.","get","Present after when."],
    ["If she ___ (not / feel) well, she'll stay at home.","doesn't feel|does not feel","she → doesn't."],
    ["We ___ (not / see) anything if we stand behind that tree.","won't see|will not see","The result, negative."],
    ["As soon as the guests ___ (arrive), I'll open the door.","arrive","Present after as soon as."],
    ["You'll be cold ___ you take a coat.","unless","= if you don't take a coat."]],
   order:[["If|it's|sunny,|we'll|go|to the beach."],["I'll|call you|when|I|arrive."],["What|will|you|do|if|it rains?"],["We|won't|be late|if|we|leave now."]],
   fix:[
    ["When I will arrive, I'll text you.","When I arrive, I'll text you.|When I arrive, I will text you.","No will after when."],
    ["If you will eat this, you'll be lucky.","If you eat this, you'll be lucky.|If you eat this, you will be lucky.","No will after if."],
    ["If it rains, we stay will at home.","If it rains, we will stay at home.|If it rains, we'll stay at home.","Look at the word order."],
    ["If she come, I'll be happy.","If she comes, I'll be happy.|If she comes, I will be happy.","she → -s."]]
 },
 { id:"g5", icon:"🚦", title:"Must, mustn't, should, can: rules and advice",
   rule:`<table class="rule-table"><tr><th></th><th>Meaning</th><th>Example</th></tr>
   <tr><td><b>must / have to</b></td><td>it's necessary</td><td><i>You must have a ticket.</i></td></tr>
   <tr><td><b>mustn't</b></td><td>🚫 it's forbidden</td><td><i>You mustn't bring fireworks.</i></td></tr>
   <tr><td><b>don't have to</b></td><td>🤷 it's not necessary</td><td><i>You don't have to bring anything.</i></td></tr>
   <tr><td><b>should / shouldn't</b></td><td>advice</td><td><i>You should wear a warm coat.</i></td></tr>
   <tr><td><b>can / can't</b></td><td>possible / not allowed</td><td><i>You can bring food.</i></td></tr></table>
   <p>⚠️ After must, should, can: base verb with <b>no to</b> (but: have <b>to</b>).</p>`,
   fr:"Attention au piège : « mustn't » = interdit ; « don't have to » = ce n’est pas obligatoire. Après must, should et can : base verbale sans « to ».",
   examples:["You must arrive before 10 pm.","You mustn't bring glass bottles.","You don't have to pay: it's free.","You should book a table early."],
   mcq:[
    ["Umbrellas are forbidden in Times Square. You ___ bring one.",["mustn't","don't have to","should"],"Forbidden → mustn't."],
    ["The concert is free. You ___ buy a ticket.",["don't have to","mustn't","must"],"Not necessary → don't have to."],
    ["It's 1°C outside. You ___ wear gloves.",["should","shouldn't","mustn't"],"Good advice → should."],
    ["To enter the viewing area, you ___ show your ticket.",["have to","has to","should to"],"Necessary → have to."],
    ["You should ___ your hosts a thank-you note.",["send","to send","sending"],"should + base verb."],
    ["Children ___ watch the 9 pm fireworks, before bed.",["can","mustn't","has to"],"It's possible → can."]],
   gap:[
    ["You ___ leave your dog at home. It's the rule.","must|have to","Necessary."],
    ["You ___ have to bring anything. Just come!","don't|do not","It's not necessary."],
    ["We ___ be late: the countdown won't wait!","mustn't|must not|can't|shouldn't","Not allowed / a bad idea."],
    ["If you want a good view, you ___ arrive early. (advice)","should","Advice."],
    ["She ___ (have) to work on New Year's Eve.","has","she → has to."],
    ["___ we bring our own drinks? Is it allowed?","can|may","Permission."]],
   order:[["You|must|show|your ticket."],["You|don't|have to|dress up."],["Should|I|bring|a dessert?"],["You|shouldn't|drive|after|the party."]],
   fix:[
    ["You must to wear a warm coat.","You must wear a warm coat.","No 'to' after must."],
    ["He have to work tonight.","He has to work tonight.","he → has."],
    ["You should to try the pavlova.","You should try the pavlova.","No 'to' after should."],
    ["It's free, so you mustn't pay.","It's free, so you don't have to pay.|It's free, so you do not have to pay.","Not necessary, not forbidden!"]]
 },
 { id:"g6", icon:"🥟", title:"Some, any, a few, a little: at the buffet",
   rule:`<table class="rule-table"><tr><th>You can count it 🥟🥟🥟</th><th>You can't count it 🥤</th></tr>
   <tr><td>a sausage roll, two crisps, <b>many</b> guests</td><td>cheese, champagne, music, <b>much</b> time</td></tr>
   <tr><td><b>a few</b> olives</td><td><b>a little</b> wine</td></tr>
   <tr><td><b>How many</b> balloons?</td><td><b>How much</b> ice?</td></tr></table>
   <p><b>some</b>: positive sentences, <b>offers and requests</b> (<i>Would you like <b>some</b> cake?</i>) · <b>any</b>: negatives and questions · <b>too much / too many</b> = more than you want · <b>enough</b> = the right quantity.</p>`,
   fr:"« Some » dans les phrases affirmatives, les offres et les demandes polies ; « any » dans les négations et les questions. « A few / many » avec ce qui se compte ; « a little / much » avec ce qui ne se compte pas.",
   examples:["Would you like some shortbread?","We don't have any ice.","There are only a few sausage rolls left.","How many people are coming?","I've eaten too much pavlova!"],
   mcq:[
    ["Would you like ___ cheese?",["some","any","many"],"An offer → some."],
    ["There aren't ___ glasses left.",["any","some","much"],"Negative → any."],
    ["How ___ guests are coming?",["many","much","any"],"You can count guests."],
    ["Could I have ___ water, please?",["a little","a few","many"],"You can't count water."],
    ["I've invited ___ friends. Four or five.",["a few","a little","much"],"You can count friends."],
    ["There's too ___ noise. I can't hear you!",["much","many","few"],"You can't count noise."]],
   gap:[
    ["How ___ champagne do we need?","much","You can't count it."],
    ["Could I have ___ more crisps, please?","some|a few","A polite request."],
    ["We haven't got ___ party hats.","any|enough|many","Negative."],
    ["There are too ___ people in this kitchen!","many","You can count people."],
    ["Just a ___ sugar in my coffee, please.","little","You can't count sugar."],
    ["Are there ___ chairs for everybody? We are ten, and there are ten chairs.","enough","The right quantity."]],
   order:[["Would|you|like|some|olives?"],["There|isn't|any|bread|left."],["How many|bottles|do|we|need?"],["I've|eaten|too many|sausage rolls."]],
   fix:[
    ["How much balloons do we need?","How many balloons do we need?","You can count balloons."],
    ["There isn't some ice.","There isn't any ice.|There is no ice.","Negative → any."],
    ["I'd like a few cheese.","I'd like a little cheese.|I'd like some cheese.","You can't count cheese."],
    ["We have too much guests.","We have too many guests.","You can count guests."]]
 },
 { id:"g7", icon:"🔗", title:"To do or doing? Verbs for resolutions",
   rule:`<table class="rule-table"><tr><th>+ TO + verb</th><th>+ verb-ING</th></tr>
   <tr><td>want <b>to</b> · would like <b>to</b> · hope <b>to</b> · plan <b>to</b> · decide <b>to</b> · learn <b>to</b> · try <b>to</b></td><td>stop · give up · quit · enjoy · finish · keep · avoid</td></tr>
   <tr><td><i>I want <b>to learn</b> Spanish.</i></td><td><i>I want to stop <b>smoking</b>.</i></td></tr></table>
   <p><b>start</b>: both are possible (<i>start to run / start running</i>). After a <b>preposition</b> → -ing: <i>I'm looking forward <b>to seeing</b> you · instead <b>of watching</b> TV</i>.</p>`,
   fr:"Certains verbes sont suivis de TO + verbe (want, hope, decide…), d’autres de -ING (stop, give up, enjoy…). Après une préposition, toujours -ING : « looking forward to seeing you ».",
   examples:["I hope to travel more this year.","She gave up eating meat in January.","We enjoy cooking together.","I'm looking forward to starting my new job."],
   mcq:[
    ["I want ___ more time with my children.",["to spend","spending","spend"],"want + to."],
    ["He has decided to stop ___.",["smoking","to smoke","smoke"],"stop + -ing."],
    ["We hope ___ you next summer.",["to see","seeing","see"],"hope + to."],
    ["I enjoy ___ to music at parties.",["dancing","to dance","dance"],"enjoy + -ing."],
    ["I'm looking forward to ___ you.",["seeing","see","saw"],"looking forward to + -ing."],
    ["She's learning ___ the guitar.",["to play","playing the","play"],"learn + to."]],
   gap:[
    ["I'd like ___ (read) one book a month.","to read","would like + to."],
    ["My brother gave up ___ (eat) sugar.","eating","give up + -ing."],
    ["We're planning ___ (visit) New Zealand.","to visit","plan + to."],
    ["You should avoid ___ (look) at your phone in bed.","looking","avoid + -ing."],
    ["I'll walk instead of ___ (drive).","driving","of = preposition."],
    ["They decided ___ (save) money for a trip.","to save","decide + to."]],
   order:[["I|want|to spend|less time|on my phone."],["She|has|given up|eating|meat."],["We're|looking forward to|seeing|you."],["What|do|you|hope|to learn|this year?"]],
   fix:[
    ["I want learn English.","I want to learn English.","want + to."],
    ["He stopped to smoke last year, and he feels better.","He stopped smoking last year, and he feels better.","He doesn't smoke now → -ing."],
    ["I'm looking forward to see you.","I'm looking forward to seeing you.|I am looking forward to seeing you.","-ing after 'looking forward to'."],
    ["We enjoy to cook for our friends.","We enjoy cooking for our friends.","enjoy + -ing."]]
 },
 { id:"g8", icon:"🏆", title:"Bigger, better, the best: comparing celebrations",
   rule:`<table class="rule-table"><tr><th></th><th>Comparing two</th><th>Number one</th></tr>
   <tr><td>short word: <b>cold</b></td><td>cold<b>er than</b></td><td><b>the</b> cold<b>est</b></td></tr>
   <tr><td>-y: <b>noisy</b></td><td>nois<b>ier than</b></td><td><b>the</b> nois<b>iest</b></td></tr>
   <tr><td>long word: <b>exciting</b></td><td><b>more</b> exciting <b>than</b></td><td><b>the most</b> exciting</td></tr>
   <tr><td><b>good / bad</b></td><td><b>better / worse</b> than</td><td><b>the best / the worst</b></td></tr></table>
   <p>The same: <b>as</b> cold <b>as</b>. Different: <b>not as</b> cold <b>as</b>.</p>`,
   fr:"Mot court : -er than / the -est. Mot long : more… than / the most… Irréguliers : good → better → the best ; bad → worse → the worst. Égalité : as… as.",
   examples:["Sydney is warmer than London in January.","It's the most famous countdown in the world.","A house party is cheaper than a restaurant.","The pub isn't as noisy as the street party."],
   mcq:[
    ["Edinburgh is ___ than Cape Town in December.",["colder","more cold","coldest"],"Short word → -er."],
    ["That was ___ party of my life!",["the best","the better","the most good"],"good → the best."],
    ["A boat cruise is ___ than a picnic.",["more expensive","expensiver","most expensive"],"Long word → more."],
    ["Times Square is ___ than our living room!",["noisier","noisyer","more noisier"],"noisy → noisier."],
    ["Midnight in Auckland is ___ than midnight in New York.",["earlier","more early","earliest"],"early → earlier."],
    ["This year's fireworks were as beautiful ___ last year's.",["as","than","like"],"as … as."]],
   gap:[
    ["The queue is ___ (long) than last year.","longer","Short word."],
    ["This is the ___ (crowded) street in the city.","most crowded","Long word → the most…"],
    ["My dancing is ___ (bad) than yours!","worse","Irregular!"],
    ["It's the ___ (big) party of the year.","biggest","big → double g."],
    ["January is ___ (quiet) than December.","quieter|more quiet","Two forms are possible."],
    ["The hotel isn't ___ comfortable as my own bed.","as","not … as."]],
   order:[["Sydney|is|warmer|than|London."],["It's|the most|exciting|night|of the year."],["Which city|has|the best|fireworks?"],["The film|wasn't|as good as|the book."]],
   fix:[
    ["Summer is more hot than winter.","Summer is hotter than winter.","Short word → -er."],
    ["It's the most big party in Scotland.","It's the biggest party in Scotland.|It is the biggest party in Scotland.","Short word → -est."],
    ["My resolution is more easy that yours.","My resolution is easier than yours.","-y → -ier, and … than."],
    ["This cake is gooder than the other one.","This cake is better than the other one.","good is irregular."]]
 }
];
const SPEAK_DICE = {
 g1:["What are you going to do on New Year's Eve?","Make one promise with 'I'll…'.","What aren't you going to do this year?","Offer to help your teacher with 'I'll…'.","Ask your teacher about their plans.","What is your family going to eat?"],
 g2:["What do you usually do at midnight?","When is your birthday? Use on or in.","What did you do on January 1st?","How late do you stay up? Use until.","What must you finish by Friday?","What's the weather like in July where you live?"],
 g3:["What have you learned this year?","What did you do last New Year's Eve?","Have you ever been to an English-speaking country?","What's the best meal you've eaten this year?","What haven't you done yet?","Ask your teacher: 'Have you ever…?'"],
 g4:["If it rains on New Year's Eve, what will you do?","What will you do when you finish work today?","Finish: If I win the lottery this year…","Say a superstition from your country with 'if'.","Finish: As soon as I get home…","Finish: I won't go to the party unless…"],
 g5:["Give three rules for your party.","What should a good guest do?","What don't you have to do on holiday?","What mustn't you do on a plane?","Give your teacher some advice for January.","What do you have to do tomorrow?"],
 g6:["What's in your fridge? Use some and any.","Offer your teacher something to eat.","How many people do you invite to a party?","What do you eat too much of?","Ask politely for three things at the buffet.","What do you need for a party of twenty?"],
 g7:["What do you want to do this year?","What would you like to stop doing?","What do you enjoy doing at the weekend?","What are you looking forward to?","What did you decide to do last year?","What do you hope to learn?"],
 g8:["Compare summer and winter celebrations.","What's the best party you've been to?","Compare a restaurant and a house party.","Who's the best cook in your family?","What's the most beautiful city you know?","Compare this year and last year."]
};
/* =========================================================
   4. THE 11 CHAPTERS: texts shared by all cities
   ========================================================= */
const CHAPTERS = [
 {icon:"📩", title:"The invitation"}, {icon:"🤝", title:"Offering to help"}, {icon:"🗺️", title:"Where to go"}, {icon:"🎈", title:"Getting ready"},
 {icon:"🍽️", title:"Food & drinks"}, {icon:"💃", title:"The party"}, {icon:"🕛", title:"The countdown"}, {icon:"🍀", title:"After midnight"},
 {icon:"☀️", title:"New Year's Day"}, {icon:"🎯", title:"Resolutions"}, {icon:"💌", title:"Thank you!"}
];
const NCH = CHAPTERS.length;
const KEY_PHRASES = [
 [["Would you like to come to our party?","Aimeriez-vous venir à notre fête ?"],["We'd love to! Thank you for inviting us.","Avec grand plaisir ! Merci de nous inviter."],["I'm afraid I can't. I already have plans.","Je crains de ne pas pouvoir. J’ai déjà quelque chose de prévu."],["Please let me know by the 20th.","Dites-le-moi avant le 20, s’il vous plaît."]],
 [["Can I bring anything?","Je peux apporter quelque chose ?"],["Would you like me to make a dessert?","Voulez-vous que je fasse un dessert ?"],["Just bring yourself!","Venez, c’est tout !"],["Let me give you a hand.","Laissez-moi vous donner un coup de main."]],
 [["Shall we go into town or stay in?","On va en ville ou on reste à la maison ?"],["Do we need to book?","Faut-il réserver ?"],["I'd rather go somewhere quiet.","Je préférerais aller dans un endroit calme."],["How are we getting home?","Comment est-ce qu’on rentre ?"]],
 [["What are you going to wear?","Qu’est-ce que tu vas mettre ?"],["Could you put up the balloons?","Tu pourrais accrocher les ballons ?"],["We've run out of ice!","On n’a plus de glaçons !"],["How do I look?","Je suis comment ?"]],
 [["Help yourself!","Servez-vous !"],["Could you pass me the olives, please?","Vous pouvez me passer les olives, s’il vous plaît ?"],["What's in this? I'm allergic to nuts.","Qu’est-ce qu’il y a dedans ? Je suis allergique aux noix."],["No, thank you. I'm full!","Non merci. Je n’ai plus faim !"]],
 [["How do you know Olivia?","Comment connais-tu Olivia ?"],["I love this song! Shall we dance?","J’adore cette chanson ! On danse ?"],["It was lovely talking to you.","C’était très agréable de parler avec vous."],["Can I get you a drink?","Je peux vous apporter quelque chose à boire ?"]],
 [["It's nearly midnight!","Il est presque minuit !"],["Let's count down together.","Comptons tous ensemble."],["Happy New Year!","Bonne année !"],["Here's to a wonderful year!","À une merveilleuse année !"]],
 [["It's good luck!","Ça porte bonheur !"],["In my country, we…","Dans mon pays, on…"],["I should probably go. It's getting late.","Je devrais y aller. Il se fait tard."],["Text me when you get home.","Envoie-moi un message quand tu es rentré(e)."]],
 [["I slept in until eleven.","J’ai fait la grasse matinée jusqu’à onze heures."],["What did you do last night?","Qu’est-ce que tu as fait hier soir ?"],["I'm exhausted, but it was worth it.","Je suis épuisé(e), mais ça valait le coup."],["Let's go for a walk.","Allons nous promener."]],
 [["Have you made any resolutions?","As-tu pris de bonnes résolutions ?"],["This year, I'm going to…","Cette année, je vais…"],["I'd like to give up…","J’aimerais arrêter…"],["One step at a time!","Un pas à la fois !"]],
 [["Thank you so much for having me.","Merci beaucoup de m’avoir reçu(e)."],["I had a wonderful time.","J’ai passé un merveilleux moment."],["Next time, it's my turn!","La prochaine fois, c’est mon tour !"],["All the best for the New Year.","Meilleurs vœux pour la nouvelle année."]]
];
/* Your turn: one speaking / writing task per chapter, with models at two levels */
const YOUR_TURN = [
 {q:"Invite a friend to your New Year's Eve party. Say when, where and what you are going to do.", A2:"Hi Anna! I'm having a party on December 31st. It starts at 8 pm at my house. We're going to eat, dance and watch the fireworks. Can you come? Please tell me before Friday.", B1:"Hi Anna! We're hosting a small New Year's Eve party at our place this year, and we'd love you to join us. It starts at eight, with a buffet and some silly games, and then we'll walk to the river to see the fireworks. You're welcome to stay the night. Could you let me know by the 20th?"},
 {q:"You are invited to a party. Offer to help your host in three different ways.", A2:"Thank you for the invitation! Can I bring a dessert? I can come early and help you in the kitchen. And I can clean up after the party.", B1:"Thanks so much for having us! Would you like me to make a dessert, or do you need something else? I could also come an hour early to help you set up. And don't worry about the washing-up: we'll give you a hand before we leave."},
 {q:"Where would you like to celebrate New Year's Eve? Explain why.", A2:"I'd like to go to Sydney because it is summer there. I want to see the fireworks on the bridge. I don't want to go to Times Square because it is too cold and there are too many people.", B1:"I'd love to celebrate in Edinburgh, because the atmosphere looks amazing and I've always wanted to try a ceilidh. I'd rather avoid huge crowds, though, so I would probably choose a cosy pub instead of the street party."},
 {q:"You're having a party tomorrow. What have you already done? What do you still have to do?", A2:"I have bought the food and the drinks. I haven't cleaned the living room yet. Tomorrow, I have to put up the balloons and choose my clothes.", B1:"I've already done most of the shopping and I've made a playlist, but I haven't decorated the living room yet. I still have to buy some ice, and I need to decide what to wear. If I start early tomorrow, everything will be ready on time."},
 {q:"What do you usually eat on New Year's Eve? Is it a big dinner or small bites?", A2:"In my family, we have a big dinner. We eat oysters, meat and cheese. We finish with a cake. I prefer small bites, because I can try many different things.", B1:"In France, we usually sit down to a long dinner with oysters, foie gras and champagne, and it can last until midnight. I like the British idea of a buffet, because you can move around and talk to everybody instead of staying in the same chair all evening."},
 {q:"You meet someone new at the party. Introduce yourself and ask three questions.", A2:"Hi, I'm Camille. I'm from France and I work in a hotel. How do you know Olivia? Where do you live? Do you like this music?", B1:"Hi, I don't think we've met. I'm Camille, a friend of Olivia's from France. I'm just here for the holidays. How do you two know each other? And have you been to one of her parties before? I've heard they're legendary!"},
 {q:"Make a toast for the New Year. Thank someone, look back, and wish something.", A2:"I'd like to make a toast. Thank you, Olivia and Marcus, for this great party. This year was good. I wish everybody good health and happiness. Happy New Year! Cheers!", B1:"Can I have your attention, please? I'd like to make a toast. First, thank you to our wonderful hosts for bringing us all together. It hasn't always been an easy year, but we've also had some beautiful moments. So here's to good friends, good health and new adventures. Happy New Year, everyone!"},
 {q:"Do you have any lucky or unlucky traditions in your country or family? Describe one.", A2:"In France, people kiss under the mistletoe at New Year. It is a green plant with small white balls. They say it brings good luck. My grandmother puts it above the door every year.", B1:"In France, it's traditional to kiss under the mistletoe at midnight, because it's supposed to bring good luck for the whole year. My grandmother is quite superstitious, so she always hangs some above the front door. I don't really believe in it, but I'd never say no to a bit of luck!"},
 {q:"It's January 1st. Tell a friend about last night.", A2:"Last night was great! We ate a lot of food and we danced. At midnight, we watched the fireworks and I kissed all my friends. I went to bed at 4 o'clock. Today I'm very tired, but I'm happy.", B1:"You should have been there! We started with a buffet, and then someone turned up the music and nobody stopped dancing. Just before midnight, we ran outside to see the fireworks, and we all sang together. I didn't get to bed until four, so I've been on the sofa all day, but it was worth it."},
 {q:"What is your resolution for this year? How are you going to keep it?", A2:"I'm going to improve my English. I'm going to study for ten minutes every day. I'm going to watch films in English on Sunday. My friend is going to help me.", B1:"My main resolution is to improve my English, because I'd like to travel with more confidence. To make it easier, I've decided to practise for ten minutes every morning with my coffee, instead of looking at social media. I'm also going to have a lesson every week. If I miss a day, I won't worry: I'll just start again the next morning."},
 {q:"Leave your hosts a voice message to say thank you.", A2:"Hi Olivia, it's Camille. Thank you for the party! I had a great time. The food was delicious and your friends are very nice. Happy New Year! See you soon!", B1:"Hi Olivia, it's Camille. I just wanted to say a huge thank you for last night. The food was incredible, and I really enjoyed meeting your friends. Please thank Grandma Ruth for the lucky lunch too! Next year, it's our turn to host, so start thinking about a trip to France. All the best to the whole family!"}
];

/* Chapter 1: what the invitation looks like */
const MEDIUMS = [
 {id:"post", icon:"📮", name:"A card by post", fly:"✉️", tip:"A card is the most traditional way. Start with 'Dear…' and finish with 'With love' or 'Best wishes'."},
 {id:"email", icon:"📧", name:"An email", fly:"📧", tip:"An email has a subject line. Give all the details: the day, the time, the place and the reply date."},
 {id:"sms", icon:"📱", name:"A text", fly:"💬", tip:"A text is short and informal: no 'Dear', short sentences and emojis. 'xx' means kisses in the UK."},
 {id:"whatsapp", icon:"🟢", name:"WhatsApp", fly:"🟢", tip:"Perfect for a group chat. You can see who is coming and share photos after the party."},
 {id:"social", icon:"📸", name:"Social media", fly:"📸", tip:"An event page is quick when you invite a lot of people. But call the people you love: it's warmer!"}
];
const GLOSS = {"hosting":"recevoir, organiser chez soi","join us":"se joindre à nous","RSVP":"répondre à l’invitation","let me know":"tiens-moi au courant","lots of love":"grosses bises","dress code":"tenue exigée","can't wait":"j’ai hâte","would love you to come":"aimerait beaucoup que tu viennes","sparkle":"briller","sparkles":"paillettes","jumper":"un pull","kilt":"un kilt","neighbours":"voisins","stay the night":"dormir sur place","fancy":"avoir envie de","New Year's Eve":"le 31 décembre","Hogmanay":"le 31 décembre en Écosse","braai":"un barbecue sud-africain","picnic":"un pique-nique","appetizers":"des amuse-bouches"};

/* Chapter 2: the chat with the host. {bring} etc. are filled in for each city. First answer = natural, the others = typical mistakes. */
const CHAT = [
 {h:"I'm so happy you're coming! 🎉", o:[["Me too! Can I bring anything?","👍 Natural and polite. It's the number one question for a guest!"],["Me too! What must I bring back?","'Bring back' = rapporter. Say: Can I bring anything?"],["Me too! I bring what?","In a question, use a question structure: What can I bring?"]]},
 {h:"That's so kind! We still need {need}.", o:[["No problem, I'll bring {bring}.","👍 You decide now, so use 'I'll'."],["No problem, I bring {bring}.","For an offer, French uses the present, but English uses will: I'll bring."],["I am agree. I will to bring it.","Two mistakes: 'I agree' (no 'am') and 'will bring' (no 'to')."]]},
 {h:"Perfect! 😍 Are you sure it's not too much trouble?", o:[["Not at all! Would you like me to get {other} too?","👍 'Would you like me to…?' is a lovely way to offer help."],["Not at all! Do you want that I get {other}?","'Want that I' is French. Say: Do you want me to… / Would you like me to…"],["Yes, it's a big trouble.","Oops! That's not very friendly. Say: Not at all!"]]},
 {h:"Yes, please, that would be great!", o:[["And do you need a hand before the party?","👍 'Need a hand' = need help."],["And do you need my hand before the party?","That sounds like a marriage proposal! 😂 Say: Do you need a hand?"],["And do you need helps?","'Help' has no plural: Do you need any help?"]]},
 {h:"Actually, yes! Could you come an hour early and {help}?", o:[["Of course! I'd be happy to.","👍 Warm and simple."],["Of course! It makes me pleasure.","'Ça me fait plaisir' = I'd be happy to. / It's a pleasure."],["If you want.","Correct words, but it sounds cold in English. Say: Of course!"]]},
 {h:"You're a star! ⭐ See you on the 31st!", o:[["See you on the 31st! I can't wait!","👍 'I can't wait' = J'ai hâte."],["See you the 31! I can't wait you!","Say 'on the 31st' and 'I can't wait' (with no 'you')."],["Good night. Yours faithfully.","That's for a formal letter, not for a friend!"]]}
];
/* Chapter 2 mini-game: offers and answers */
const OFFER_SORT = [["Shall I open the door?","O"],["No, thanks, it's all under control.","N"],["Yes, please, that would be great!","Y"],["Let me carry that for you.","O"],["You're so kind, thank you!","Y"],["Would you like me to make some coffee?","O"],["Don't worry, just sit down and relax!","N"],["I could wash the glasses, if you like.","O"],["Oh yes, I'd love some help!","Y"],["That's kind, but I can manage.","N"]];

/* Chapter 4: getting ready */
const TODO = [["🛒","buy the drinks","bought the drinks"],["🧹","clean the living room","cleaned the living room"],["🎈","blow up the balloons","blown up the balloons"],["🎶","make a playlist","made a playlist"],["🧊","put the drinks in the fridge","put the drinks in the fridge"],["🕯️","light the candles","lit the candles"],["🍽️","set the table","set the table"],["💬","tell the neighbours","told the neighbours"]];
const DECOR = [["🎈","some balloons"],["🎊","some confetti"],["✨","some fairy lights"],["🎉","a party popper"],["🕯️","a candle"],["🪩","a disco ball"],["🌟","a gold star"],["🎀","a ribbon"],["💐","some flowers"],["🥂","the glasses"]];
const DECOR_TASKS = [["Hang the disco ball from the ceiling.","🪩","ceiling"],["Put the flowers on the table.","💐","table"],["Hang the gold star on the wall.","🌟","wall"],["Put the candle on the table.","🕯️","table"],["Put the balloons in front of the window.","🎈","window"],["Throw some confetti on the floor.","🎊","floor"],["Put the fairy lights around the window.","✨","window"],["Put the glasses on the table.","🥂","table"],["Tie the ribbon to the wall.","🎀","wall"]];
const ZONE_WORDS = {ceiling:"from the ceiling",wall:"on the wall",window:"in front of the window",table:"on the table",floor:"on the floor"};
const PLAYLIST = [["Auld Lang Syne","traditional Scottish song","The song for midnight. The words are by Robert Burns."],["Happy New Year","ABBA","A Swedish group, but an English classic. It's a little sad."],["Celebration","Kool & The Gang","'Celebrate good times, come on!' Everybody can sing this one."],["Dancing Queen","ABBA","It fills every dance floor in the UK."],["The Final Countdown","Europe","Play it at 11:55 pm. You're welcome."],["What Are You Doing New Year's Eve?","Ella Fitzgerald","A soft jazz classic from the USA."],["New Year's Day","U2","An Irish rock classic."],["Raise Your Glass","P!nk","The perfect song for a toast."]];

/* Chapter 6: small talk. First answer = the natural one */
const SMALL_TALK = [
 ["Hi! I don't think we've met. I'm {n}.",["Nice to meet you! I'm a friend from France.","Nice to met you! I'm friend.","I know. I'm me."]],
 ["What do you do?",["I work in a hotel. How about you?","I'm doing a party.","I do very good, thank you."]],
 ["Can I get you a drink?",["Yes, please. Something without alcohol, if you have it.","Yes, I am drink.","You can get it yourself."]],
 ["This music is great! Do you want to dance?",["Sure, but I warn you: I'm a terrible dancer!","Yes, I want dance you.","No. Dance is finish."]],
 ["Are you having a good time?",["I'm having a great time, thanks!","I have the good time, it is ten o'clock.","I pass a good time."]],
 ["Have you tried the food? It's amazing!",["Not yet. What do you recommend?","No, I don't try since.","Yes, I try yesterday."]],
 ["Have you had a good year?",["Yes, on the whole. I started a new job. And you?","Yes, I had 38 good years old.","The year is good when it finish."]],
 ["Well, it was lovely talking to you!",["You too! Enjoy the rest of the evening.","Yes, finally it's over.","Lovely to you talking me too."]]
];
const DANCE = [["🙌","Put your hands up!","Levez les mains !"],["👏","Clap your hands!","Tapez dans vos mains !"],["🔄","Turn around!","Tournez !"],["🦘","Jump!","Sautez !"],["👈","Step to the left!","Un pas à gauche !"],["👉","Step to the right!","Un pas à droite !"],["🦶","Stamp your feet!","Tapez du pied !"],["🤝","Hold hands!","Tenez-vous la main !"],["👇","Get down low!","Baissez-vous !"]];

/* Chapter 7 */
const NUMBER_WORDS = ["zero","one","two","three","four","five","six","seven","eight","nine","ten"];
const WISHES = ["health","love","peace","joy","travel","success","laughter","friendship","courage","good luck","adventure","music","a new job","more sleep","English!"];
const TOASTS = [["To family, friends and a wonderful year!","À la famille, aux amis et à une merveilleuse année !"],["Here's to good health and happiness!","À la santé et au bonheur !"],["To new adventures, and to old friends!","Aux nouvelles aventures et aux vieux amis !"],["To the cook, and to the person who does the washing-up!","À celui qui cuisine et à celui qui fait la vaisselle !"]];
/* Auld Lang Syne (Robert Burns, 1788, public domain) */
const AULD = [
 {t:"Should auld acquaintance be forgot,", en:"Should we forget our old friends?", gap:["auld","cold","gold"]},
 {t:"and never brought to mind?", en:"Should we never think about them?", gap:["mind","wine","night"]},
 {t:"Should auld acquaintance be forgot,", en:"Should we forget our old friends,", gap:["forgot","for lunch","a lot"]},
 {t:"and days of auld lang syne?", en:"and the good times of long ago?", gap:["days","songs","nights"]},
 {t:"For auld lang syne, my dear,", en:"For the good old times, my friend,", gap:["dear","ear","beer"]},
 {t:"for auld lang syne,", en:"for the good old times,", gap:["for","four","from"]},
 {t:"we'll take a cup of kindness yet", en:"let's have a friendly drink together,", gap:["kindness","coffee","business"]},
 {t:"for days of auld lang syne.", en:"to remember the times of long ago.", gap:["syne","sign","shine"]}
];
/* Chapter 9: photos of the night: past simple */
const PHOTOS = [["💌","Mia ___ (send) me an invitation.","sent"],["🍽️","We ___ (eat) far too much!","ate"],["🎶","The DJ ___ (play) my favourite song.","played"],["💃","I ___ (dance) with everybody.","danced"],["🎆","We ___ (see) the fireworks.","saw"],["🥂","Somebody ___ (make) a funny toast.","made"],["🎤","We ___ (sing) very badly!","sang"],["🛌","I ___ (go) to bed at four in the morning.","went"]];

/* Chapter 10: resolutions and what you can actually DO */
const RESOLUTIONS = [
 {i:"🗣️",t:"improve my English",fr:"améliorer mon anglais",s:["listen to a podcast for ten minutes a day","write three sentences every evening","watch a film with English subtitles on Sundays"],no:"learn the whole dictionary by Friday",p:["I'm always tired after work.","Practise in the morning with your coffee."]},
 {i:"🏃",t:"get fit",fr:"me remettre en forme",s:["walk for twenty minutes at lunchtime","take the stairs instead of the lift","go swimming with a friend on Saturdays"],no:"run a marathon tomorrow morning",p:["I don't like the gym.","You don't have to go! Try dancing or walking."]},
 {i:"🥦",t:"eat better",fr:"mieux manger",s:["cook at home four times a week","add one vegetable to every meal","drink water instead of soda"],no:"never eat anything again",p:["I love chocolate!","Keep it: just have one small piece."]},
 {i:"💰",t:"save money",fr:"économiser",s:["put aside 20 euros every month","make a list before I go shopping","bring my lunch to work"],no:"buy a gold watch to count my money",p:["I always forget.","Set up an automatic transfer."]},
 {i:"📵",t:"spend less time on my phone",fr:"passer moins de temps sur mon téléphone",s:["leave my phone outside the bedroom","turn off my notifications","read a book before bed"],no:"throw my phone into the sea",p:["I use it as an alarm clock.","Buy a cheap alarm clock!"]},
 {i:"👨‍👩‍👧",t:"see my family more often",fr:"voir ma famille plus souvent",s:["call my parents every Sunday","organise one lunch a month","send more photos"],no:"move into my sister's bathroom",p:["We live far from each other.","Make a video call and have coffee together."]},
 {i:"🚭",t:"stop smoking",fr:"arrêter de fumer",s:["talk to my doctor","tell my friends so they can support me","go for a short walk when I want a cigarette"],no:"smoke only when I'm awake",p:["I tried last year and I failed.","Many people need more than one try. Ask for help!"]},
 {i:"😌",t:"be less stressed",fr:"être moins stressé(e)",s:["breathe slowly for five minutes a day","go to bed before eleven","say no when I'm too busy"],no:"shout at the clock",p:["I don't have time to relax.","Five minutes is enough to start."]},
 {i:"🧳",t:"travel more",fr:"voyager plus",s:["choose one destination this month","open a holiday savings account","visit a new town near my home"],no:"move to the airport",p:["Travelling is expensive.","Start with a day trip!"]},
 {i:"🌍",t:"help other people",fr:"aider les autres",s:["volunteer one afternoon a month","visit an elderly neighbour","give away clothes I don't wear"],no:"save the world before breakfast",p:["I don't know where to start.","Ask your town hall or a local charity."]}
];
const RES_WHEN = ["every morning","twice a week","every Sunday","once a month","from January 1st","before the summer"];
const RES_START = [["I'm going to","plan"],["I want to","wish"],["I'd like to","polite wish"],["I've decided to","decision"],["I'm hoping to","hope"]];
/* =========================================================
   5. THE MIDNIGHT MAP, SPEAK & WRITE, GAMES: content
   ========================================================= */
/* [place, icon, longitude, latitude, UTC hour of midnight counted from Dec 31 00:00 UTC, what happens] */
const STOPS = [
 ["Kiribati","🌺",-157.4,1.9,10,"These small islands in the Pacific Ocean are the very first to welcome the New Year. Kiritimati is also called Christmas Island!"],
 ["Auckland, New Zealand","🗼",174.8,-36.8,11,"Fireworks shoot out of the Sky Tower. It's summer, and people celebrate outside."],
 ["Fiji","🥥",178.4,-18.1,12,"There are fireworks over the water and parties on the beach. English is an official language here."],
 ["Sydney, Australia","🌉",151.2,-33.9,13,"The Harbour Bridge lights up in front of more than a million people."],
 ["Singapore","🏙️",103.8,1.3,16,"Fireworks light up the skyscrapers of Marina Bay. English is one of the four official languages."],
 ["Mumbai, India","🛺",72.9,19.1,18.5,"Friends meet at parties, in hotels and by the sea. India is five and a half hours ahead of London."],
 ["Cape Town, South Africa","⛰️",18.4,-33.9,22,"After the braai, people dance by the harbour, and the party continues until January 2nd."],
 ["Lagos, Nigeria","⛪",3.4,6.5,23,"Many families go to church for a 'Crossover Night' service with singing and prayers until midnight."],
 ["London, Edinburgh and Dublin","🔔",-0.1,51.5,24,"Big Ben rings twelve times, and people sing Auld Lang Syne. In old Irish homes, people banged bread on the door to chase away hunger."],
 ["Newfoundland, Canada","🦞",-52.7,47.6,27.5,"The first midnight in North America, half an hour before its neighbours!"],
 ["New York, USA","🟡",-74,40.7,29,"The ball drops in Times Square, and confetti fills the sky. Toronto and Jamaica celebrate at the same moment."],
 ["New Orleans, USA","🎷",-90.1,30,30,"Jazz, spicy food and fireworks over the Mississippi River."],
 ["Los Angeles and Las Vegas, USA","🎰",-115.2,36.2,32,"In Las Vegas, fireworks explode from the roofs of the big hotels."],
 ["Honolulu, Hawaii","🌴",-157.8,21.3,34,"Fireworks over Waikiki beach. In Hawaiian, you say 'Hauʻoli Makahiki Hou!'"],
 ["American Samoa","🐠",-170.7,-14.3,35,"One of the last places to say 'Happy New Year', twenty-five hours after Kiribati!"]
];
const COMPARE_TOPICS = [
 ["Weather","summer, warm evenings","summer, hot and sunny","summer, sunny and windy","winter, very cold","winter, cold and grey","winter, sometimes snow"],
 ["The countdown","the Sky Tower","the Harbour Bridge","the V&A Waterfront","below Edinburgh Castle","Big Ben and the London Eye","the ball drop in Times Square"],
 ["Typical food","a barbecue, dips and pavlova","prawns, cheese and mango","a braai with boerewors","small bites, then steak pie","a buffet with sausage rolls","appetizers and shrimp cocktail"],
 ["Style of party","a relaxed garden party","a long picnic","a braai with neighbours","a party with a ceilidh","a house party or a pub","a cocktail party"],
 ["Special tradition","watching the first sunrise","fireworks at 9 pm for children","the Second New Year","first-footing","the twelve bongs","a kiss and lots of noise"],
 ["January 1st","the beach and leftovers","a swim and brunch","a big beach picnic","a jump in the icy sea","a parade and a long walk","a lucky lunch and football"],
 ["January 2nd","a public holiday","a normal day","carnival time!","a public holiday","a normal day","a normal day"]
];
const CULTURE_QUIZ = [
 ["The first visitor after midnight brings shortbread, coal or whisky.","sc"],["A giant ball comes down for sixty seconds.","us"],["Fireworks explode from a famous bridge.","au"],["People celebrate the 'Second New Year' with a carnival.","za"],
 ["Fireworks shoot out of a tower, before any other big city.","nz"],["Everyone listens to twelve bongs.","uk"],["Some people eat 365 black-eyed peas.","us"],["The evening is called Hogmanay.","sc"],
 ["It's a warm evening, and there is hokey pokey ice cream for dessert.","nz"],["The barbecue is called a braai.","za"],["The host puts the prawns in the esky.","au"],["There are marching bands in the streets for the New Year's Day Parade.","uk"]
];

const DIALOGUES = [
 { title:"1. 📞 The invitation by phone", setting:"Olivia calls her friend Lucas in the middle of December.", fr:"Olivia appelle son ami Lucas à la mi-décembre.", lines:[
  ["Olivia","Hi Lucas! Do you have any plans for New Year's Eve?","Salut Lucas ! Tu as quelque chose de prévu pour le 31 ?"],["Lucas","Not yet. Why?","Pas encore. Pourquoi ?"],["Olivia","We're having a party at our place. Would you like to come?","On fait une fête chez nous. Tu aimerais venir ?"],["Lucas","I'd love to! What time does it start?","Avec grand plaisir ! Ça commence à quelle heure ?"],["Olivia","Around eight. We'll have some food, and then we'll watch the ball drop.","Vers 20 h. On va manger, puis on regardera la descente de la boule."],["Lucas","Great! Can I bring my sister? She's visiting from Paris.","Super ! Je peux venir avec ma sœur ? Elle est là, elle vient de Paris."],["Olivia","Of course! The more, the merrier!","Bien sûr ! Plus on est de fous, plus on rit !"]]},
 { title:"2. 😔 Saying no politely", setting:"James invites his colleague Sophie, but she isn't free.", fr:"James invite sa collègue Sophie, mais elle n’est pas libre.", lines:[
  ["James","Sophie, are you coming to our party on the 31st?","Sophie, tu viens à notre fête le 31 ?"],["Sophie","Oh, thank you so much for asking, but I'm afraid I can't.","Oh, merci beaucoup de proposer, mais malheureusement je ne peux pas."],["James","What a shame! Are you going away?","Quel dommage ! Tu pars en voyage ?"],["Sophie","Yes, I'm spending New Year with my parents in Brittany.","Oui, je passe le Nouvel An chez mes parents en Bretagne."],["James","That sounds lovely. Another time, then?","Ça a l’air très bien. Une prochaine fois, alors ?"],["Sophie","Definitely! Let's have dinner in January.","Sans faute ! Dînons ensemble en janvier."]]},
 { title:"3. 🎟️ Booking a table", setting:"Claire calls a restaurant to book a table for New Year's Eve.", fr:"Claire appelle un restaurant pour réserver une table pour le 31.", lines:[
  ["Waiter","Good evening, The Lighthouse. How can I help you?","Bonsoir, restaurant The Lighthouse. Que puis-je faire pour vous ?"],["Claire","Hello. I'd like to book a table for New Year's Eve, please.","Bonjour. Je voudrais réserver une table pour le 31 décembre, s’il vous plaît."],["Waiter","Certainly. For how many people?","Certainement. Pour combien de personnes ?"],["Claire","For four, at half past eight, if possible.","Pour quatre, à 20 h 30, si possible."],["Waiter","I'm sorry, half past eight is full. I have a table at seven or at ten.","Désolé, 20 h 30 est complet. J’ai une table à 19 h ou à 22 h."],["Claire","Ten is perfect. How much is the menu?","22 h, c’est parfait. Combien coûte le menu ?"],["Waiter","It's ninety pounds for five courses, with a glass of champagne at midnight.","90 livres pour cinq plats, avec une coupe de champagne à minuit."],["Claire","Lovely. One of my friends doesn't eat fish. Is that a problem?","Très bien. Une de mes amies ne mange pas de poisson. C’est un problème ?"],["Waiter","Not at all. What name is it, please?","Pas du tout. C’est à quel nom, s’il vous plaît ?"]]},
 { title:"4. 🛒 The last-minute panic", setting:"It's 5 pm on December 31st. Fiona and Callum check their list.", fr:"Il est 17 h le 31 décembre. Fiona et Callum vérifient leur liste.", lines:[
  ["Fiona","Right! Have you bought the drinks?","Bon ! Tu as acheté les boissons ?"],["Callum","Yes, they're already in the fridge.","Oui, elles sont déjà au frigo."],["Fiona","And have you cleaned the kitchen?","Et tu as nettoyé la cuisine ?"],["Callum","Not yet. I'll do it now!","Pas encore. Je le fais tout de suite !"],["Fiona","Oh no, we haven't got any ice!","Oh non, on n’a pas de glaçons !"],["Callum","Don't panic. It's two degrees outside. We'll put the drinks on the balcony!","Pas de panique. Il fait deux degrés dehors. On mettra les boissons sur le balcon !"],["Fiona","That's why I married you.","C’est pour ça que je t’ai épousé."]]},
 { title:"5. 🥟 At the buffet", setting:"Two guests meet next to the food.", fr:"Deux invités se rencontrent près du buffet.", lines:[
  ["Beth","Have you tried these? They're delicious!","Tu as goûté ça ? C’est délicieux !"],["Hugo","Not yet. What are they?","Pas encore. Qu’est-ce que c’est ?"],["Beth","Sausage rolls. It's sausage meat in pastry.","Des sausage rolls. De la chair à saucisse dans de la pâte feuilletée."],["Hugo","I'm sorry, I don't eat meat. Is there anything vegetarian?","Désolé, je ne mange pas de viande. Il y a quelque chose de végétarien ?"],["Beth","Of course! The cheese sticks are over there. Shall I get you some?","Bien sûr ! Les piques au fromage sont là-bas. Je t’en apporte ?"],["Hugo","That's very kind, thank you. Could I have a napkin too?","C’est très gentil, merci. Je pourrais avoir une serviette aussi ?"]]},
 { title:"6. 🕛 One minute to midnight", setting:"Sydney Harbour, 11:59 pm.", fr:"Le port de Sydney, 23 h 59.", lines:[
  ["Ruby","Mum, is it time yet?","Maman, c’est l’heure ?"],["Chloe","Nearly! One more minute.","Presque ! Encore une minute."],["Josh","Has everybody got a drink?","Tout le monde a un verre ?"],["Ruby","I've got apple juice!","J’ai du jus de pomme !"],["Chloe","Here we go! Ten, nine, eight, seven, six…","C’est parti ! Dix, neuf, huit, sept, six…"],["Josh","Five, four, three, two, one…","Cinq, quatre, trois, deux, un…"],["Ruby","Happy New Year! Wow, look at the bridge!","Bonne année ! Waouh, regardez le pont !"]]},
 { title:"7. 🚕 Getting home", setting:"It's 2 am. Lucas is looking for a taxi.", fr:"Il est 2 h du matin. Lucas cherche un taxi.", lines:[
  ["Lucas","Excuse me, is this taxi free?","Excusez-moi, ce taxi est libre ?"],["Driver","It is. Where are you going?","Oui. Vous allez où ?"],["Lucas","To Brooklyn, please. How long will it take?","À Brooklyn, s’il vous plaît. Ça prendra combien de temps ?"],["Driver","About forty minutes. A lot of streets are closed tonight.","Environ quarante minutes. Beaucoup de rues sont fermées ce soir."],["Lucas","That's fine. Have you been working all night?","Pas de problème. Vous avez travaillé toute la nuit ?"],["Driver","Yes, but I like it. Everybody is happy tonight!","Oui, mais j’aime bien. Tout le monde est heureux ce soir !"],["Lucas","Well, Happy New Year! Keep the change.","Eh bien, bonne année ! Gardez la monnaie."]]},
 { title:"8. 🎯 Talking about resolutions", setting:"January 2nd. Two colleagues are having coffee.", fr:"Le 2 janvier. Deux collègues prennent un café.", lines:[
  ["Priya","So, have you made any New Year's resolutions?","Alors, tu as pris de bonnes résolutions ?"],["Oliver","Yes, I'm going to stop eating biscuits at work.","Oui, je vais arrêter de manger des biscuits au travail."],["Priya","Oliver… what's that in your hand?","Oliver… qu’est-ce que tu as dans la main ?"],["Oliver","It's my last biscuit. I'm starting tomorrow! What about you?","C’est mon dernier biscuit. Je commence demain ! Et toi ?"],["Priya","I'd like to learn to swim. I've already booked my first lesson.","J’aimerais apprendre à nager. J’ai déjà réservé mon premier cours."],["Oliver","Good for you! If you learn to swim, I'll give up biscuits. Really.","Bravo ! Si tu apprends à nager, j’arrête les biscuits. Pour de vrai."]]}
];
const PHRASES = [
 { icon:"📩", title:"Inviting", items:[["We're having a few friends over on New Year's Eve.","On reçoit quelques amis le 31."],["Would you like to join us?","Tu aimerais te joindre à nous ?"],["Are you free on the 31st?","Tu es libre le 31 ?"],["Feel free to bring a friend.","N’hésite pas à venir avec un ami."]]},
 { icon:"✅", title:"Accepting", items:[["I'd love to!","Avec grand plaisir !"],["That sounds like fun. Count me in!","Ça a l’air sympa. Je suis partant(e) !"],["Thank you for thinking of me.","Merci d’avoir pensé à moi."],["What time should I arrive?","À quelle heure dois-je arriver ?"]]},
 { icon:"🙅", title:"Declining politely", items:[["I'd love to, but I'm working that night.","J’aimerais beaucoup, mais je travaille ce soir-là."],["I'm afraid I already have plans.","Malheureusement, j’ai déjà quelque chose de prévu."],["What a shame! Maybe next year?","Quel dommage ! L’année prochaine, peut-être ?"],["Have a wonderful evening!","Passez une merveilleuse soirée !"]]},
 { icon:"🤝", title:"Offering help", items:[["Is there anything I can do?","Je peux faire quelque chose ?"],["Shall I bring some drinks?","J’apporte des boissons ?"],["Let me help you with that.","Laisse-moi t’aider."],["I'm happy to do the washing-up.","Je veux bien faire la vaisselle."]]},
 { icon:"💛", title:"New Year wishes", items:[["Happy New Year!","Bonne année !"],["Wishing you health and happiness.","Je vous souhaite santé et bonheur."],["All the best for "+YEAR+"!","Meilleurs vœux pour "+YEAR+" !"],["May all your dreams come true.","Que tous vos rêves se réalisent."]]},
 { icon:"👋", title:"Leaving", items:[["I'd better go. It's getting late.","Je ferais mieux d’y aller. Il se fait tard."],["Thank you for having me.","Merci de m’avoir reçu(e)."],["I had a wonderful time.","J’ai passé un merveilleux moment."],["Get home safely!","Rentre bien !"]]}
];
const WRITING = [
 { title:"📩 An invitation", fr:"une invitation", tips:["Say what the event is.","Give the date, the time and the place.","Say what you are going to do and what to bring.","Ask for a reply, with a date."], models:{A2:"Hi Tom,\n\nI'm having a party on New Year's Eve. It is at my house and it starts at 8 pm.\n\nWe're going to eat, dance and watch the fireworks. Can you bring something to drink?\n\nPlease tell me before December 20th.\n\nSee you soon!\nJulie",B1:"Hi Tom,\n\nHow are you? I'm writing to invite you and Sarah to our New Year's Eve party. It will be at our place on December 31st, from 8 pm until late!\n\nThere'll be a buffet, so you don't need to eat before you come. If you'd like to bring something, a dessert would be perfect. You're welcome to stay the night, so nobody has to drive.\n\nCould you let me know by December 20th if you can make it? I really hope you can.\n\nBest wishes,\nJulie"}},
 { title:"✅ Accepting and offering to help", fr:"accepter et proposer son aide", tips:["Say thank you for the invitation.","Accept with enthusiasm.","Offer to bring something or to help.","Ask one question."], models:{A2:"Hi Julie,\n\nThank you for the invitation! Yes, we can come.\n\nI can make a chocolate cake. Do you need help before the party? We can come at 7 pm.\n\nIs there a dress code?\n\nSee you on the 31st!\nTom",B1:"Hi Julie,\n\nThank you so much for inviting us. We'd love to come!\n\nI'll make my famous chocolate cake, unless you've already got too many desserts. Would you like us to come a little early and give you a hand with the decorations? We're free from six.\n\nBy the way, is there a dress code? Sarah has just bought a gold dress, and she's looking for an excuse to wear it!\n\nWe can't wait to see you.\n\nTom"}},
 { title:"💛 New Year wishes to a friend or a client", fr:"des vœux à un ami ou à un client", tips:["Start with the greeting.","Thank the person or look back on the year.","Give one or two wishes.","Finish with something about the future."], models:{A2:"Dear Emma,\n\nHappy New Year!\n\nThank you for your help this year. I wish you good health and a lot of happiness.\n\nI hope to see you soon.\n\nBest wishes,\nMarc",B1:"Dear Ms Turner,\n\nAs the year begins, I would like to thank you for your trust. It has been a pleasure to work with you and your team.\n\nI wish you and your family good health, happiness and success in the coming year. I am looking forward to working with you again and to starting our new project in February.\n\nKind regards,\nMarc Dubois"}},
 { title:"🎯 My resolutions", fr:"mes bonnes résolutions", tips:["Say what you did or didn't do last year.","Give one or two resolutions.","Explain why.","Say exactly how you are going to do it."], models:{A2:"Last year, I didn't do much sport. This year, I'm going to walk every day. I want to feel better.\n\nI'm going to walk for 20 minutes after lunch. On Sunday, I'm going to walk with my sister.\n\nI also want to read more. I'm going to read one book a month.",B1:"Last year, I promised to exercise more, but I gave up after three weeks because my plan was too ambitious. This year, I've decided to start small.\n\nI'm going to walk for twenty minutes every day after lunch, and I've asked my sister to join me on Sundays. If we keep going until the summer, we'll sign up for a 10-kilometre walk.\n\nI'd also like to spend less time on my phone. Instead of checking my messages in bed, I'm going to read a few pages of a novel."}}
];
const DISCUSS = [
 { title:"🎉 New Year's Eve in my life", grammar:"present simple, past simple", qs:[["How do you usually celebrate New Year's Eve?","I usually have dinner with my friends.","I usually spend it with a small group of friends. We cook together, and everyone brings a dish."],["What did you do last New Year's Eve?","I stayed at home and watched a film.","Last year I stayed in because I was tired. I was asleep before midnight, and I don't regret it!"],["Who was the last person you hugged at midnight?","I hugged my daughter.","It was my daughter. She was so excited to stay up that she couldn't stop laughing."],["Do you prefer a big party or a quiet evening? Why?","I prefer a quiet evening because I don't like noise.","It depends on my mood, but these days I'd rather have a quiet evening with good food and good conversation."]]},
 { title:"🍽️ Food and drinks", grammar:"some / any, would like, comparatives", qs:[["What would you put on your perfect buffet?","I'd like some cheese, some bread and a chocolate cake.","I'd serve a mix of French and British food: a cheese board, some sausage rolls and plenty of fruit."],["Dinner or finger food: which do you prefer?","I prefer dinner because I like to sit down.","I'd say finger food, because it's more relaxed and the host can enjoy the party too."],["Which dish from this lesson would you like to try?","I'd like to try pavlova.","I'd love to taste a South African braai. I'm not so sure about haggis, but I'd try it once!"],["What can you offer guests who don't drink alcohol?","You can offer juice or water.","You could make a colourful mocktail, so that nobody feels left out during the toast."]]},
 { title:"🌍 Countries and cultures", grammar:"comparatives, should", qs:[["Which of the six cities would you choose, and why?","I'd choose Sydney because it's warm.","I'd choose Edinburgh. The torches, the castle and the singing look more magical than anywhere else."],["Would you wait ten hours in Times Square? Why or why not?","No, it's too cold and too long.","Never! I'd rather watch it on TV with a warm drink, although it must be a great memory."],["What should a foreign visitor know about New Year in your country?","They should know that people send wishes in January.","They should know that you can wish people a happy new year until the end of January."],["Is it strange to celebrate New Year in summer?","For me, yes. I like winter lights.","It would feel strange at first, but I think I'd get used to a barbecue on the beach quite quickly!"]]},
 { title:"🍀 Luck and superstitions", grammar:"if + present, will", qs:[["Are you superstitious?","No, but I don't walk under ladders.","Not really, but I still avoid walking under ladders, just in case."],["What brings good luck in your country?","A four-leaf clover brings good luck.","People say that finding a four-leaf clover brings good luck, and so does mistletoe."],["What would you give as a first-footing gift?","I'd give bread, because it's important.","I'd bring a loaf of good bread, so that the family will never be hungry, and a candle for light."],["Do you have a lucky object?","Yes, I have an old ring.","I always wear my grandmother's ring when I have something important to do."]]},
 { title:"📖 Looking back on the year", grammar:"present perfect, past simple", qs:[["What are you proud of this year?","I'm proud of my English.","I'm proud that I've started learning English again after so many years."],["What was the best moment of your year?","My best moment was my holiday in Spain.","The best moment was when my whole family got together for my mother's birthday."],["What have you learned this year?","I've learned to cook Indian food.","I've learned to be more patient, especially with myself."],["What was difficult?","My work was difficult in the spring.","Changing jobs was stressful, but it was the right decision in the end."]]},
 { title:"🎯 Resolutions and dreams", grammar:"going to, want to, stop + -ing", qs:[["Do you make New Year's resolutions?","Yes, one or two every year.","I used to make a long list, but now I choose just one and try to stick to it."],["Why do so many people break their resolutions?","Because they want to change too much.","I think people choose goals that are too big, instead of starting with small steps."],["What small habit could change your life?","I could go to bed earlier.","If I went to bed half an hour earlier, I'd have much more energy in the morning."],["Where would you like to be next New Year's Eve?","I'd like to be in New York.","I'd love to be on a beach in New Zealand, watching the first sunrise of the year."]]}
];

/* ---------- Games ---------- */
const CHIMES = [
 ["What is another name for December 31st?",["New Year's Eve","New Year's Day","Boxing Day"],"The 'eve' is the day or evening before."],
 ["Which big city celebrates first?",["Auckland","London","New York"],"Auckland's midnight is at 11 am in London!"],
 ["What comes down in Times Square?",["a ball","a clock","a star"],"It takes sixty seconds to come down."],
 ["What do you say when you raise your glass?",["Cheers!","Bless you!","Good appetite!"],"'Bless you!' is for a person who sneezes."],
 ["What's the Scottish name for New Year's Eve?",["Hogmanay","Haggis","Highland"],"Nobody is completely sure where the word comes from."],
 ["Who wrote down the words of Auld Lang Syne?",["Robert Burns","William Shakespeare","Ed Sheeran"],"He was a Scottish poet. It was in 1788."],
 ["'Auld lang syne' means…",["times long ago","a long line","old wine"],"Word for word: old long since."],
 ["What is Big Ben?",["a bell","a king","a boat"],"The tower is called the Elizabeth Tower."],
 ["In the American South, black-eyed peas represent…",["coins","eyes","children"],"And green vegetables represent paper money."],
 ["What is a braai?",["a South African barbecue","a Scottish dance","an Australian beach"],"It rhymes with 'dry'."],
 ["What is a resolution?",["a promise to yourself","a loud song","a party dress"],"Many people break it before February!"],
 ["How do you say 'compte à rebours'?",["countdown","counter","account"],"Ten, nine, eight, seven…"]
];
const SORT_FOODS = { nz:["🥣 onion dip","🍠 kūmara salad","🍨 hokey pokey ice cream"], sc:["🍰 black bun","🧆 haggis bites","🥧 steak pie"], za:["🌭 boerewors","🍩 koesisters","🍮 malva pudding"], us:["🫘 Hoppin' John","🥬 collard greens","🍤 shrimp cocktail"] };
const POPPERS = [
 ["You will meet someone who speaks English on a train.","Introduce yourself to this person in four sentences."],["You will find a coin in an old coat.","You find 1,000 euros! What will you do with it?"],["A very small animal will change your day.","Describe your favourite animal. Don't say its name!"],["You will eat something surprising this month.","Describe the strangest food you have ever eaten."],["Someone is thinking about you right now.","Leave a voice message for an old friend."],["Your next trip will start with a funny mistake.","Tell a story about a problem on a trip."],["You will dance in a kitchen before Friday.","What music makes you want to dance? Why?"],["A great idea will come to you in the shower.","Invent a useful object and sell it to your teacher."],["You will receive good news by email.","Read the email aloud: invent the good news!"],["You will laugh so much that you cry.","Tell a joke or a funny story in English."],["This year, you will learn 1,000 new words.","Teach your teacher five words from this lesson."],["You will be on time. Every time. Maybe.","Give three excuses for being late to a party."]
];
const TRUE_FALSE = [
 ["In Sydney, New Year's Eve is in summer.",true],["The ball in Times Square drops at noon.",false],["Hogmanay is a Scottish celebration.",true],["Auckland celebrates after London.",false],["'Cheers' is something you say before you drink.",true],["You can bring a big backpack to Times Square on December 31st.",false],["In Scotland, January 2nd is a public holiday.",true],["Big Ben is the name of a bell.",true],["A braai is a Scottish dance.",false],["'I will to go' is correct English.",false],["In the UK, 'crisps' are thin fried potatoes.",true],["We say 'on midnight'.",false],["Collard greens represent money.",true],["Auld Lang Syne is an Australian song.",false],["'I'm looking forward to seeing you' is correct.",true],["In Cape Town, some people celebrate a second New Year.",true]
];
const SCRAMBLE_WORDS = [["midnight","minuit"],["fireworks","un feu d’artifice"],["countdown","le compte à rebours"],["resolution","une résolution"],["confetti","des confettis"],["balloon","un ballon"],["toast","un toast"],["champagne","du champagne"],["harbour","un port"],["shortbread","un sablé écossais"],["leftovers","les restes"],["parade","un défilé"],["sunrise","le lever du soleil"],["crowd","une foule"],["guest","un invité"],["sparkler","un cierge magique"],["tradition","une tradition"],["superstitious","superstitieux"],["promise","une promesse"],["neighbour","un voisin"],["exhausted","épuisé"],["gloves","des gants"]];
const BALL_WORDS = [["FIREWORKS","They explode in the sky."],["COUNTDOWN","Ten, nine, eight…"],["MIDNIGHT","Twelve o'clock at night."],["CONFETTI","Small pieces of coloured paper."],["HOGMANAY","The Scottish New Year's Eve."],["RESOLUTION","A promise to yourself in January."],["TIMES SQUARE","The most famous place in New York on this night."],["BIG BEN","It rings twelve times in London."],["PARTY HAT","You wear it on your head."],["SHORTBREAD","A Scottish butter biscuit."],["GOOD LUCK","A four-leaf clover brings it."],["DRESS CODE","It says what you should wear."],["PUBLIC HOLIDAY","Most people don't work on this day."],["STREET PARTY","A party outside, between the houses."],["LEFTOVERS","The food you eat the next day."]];
const WS_WORDS = ["PARTY","MUSIC","DANCE","TOAST","CHEERS","GUEST","CLOCK","LUCK","KISS","WISH","SONG","CROWD"];
const POP_SETS = [
 {name:"things you can EAT", ok:["pavlova","shortbread","prawns","crisps","steak pie","cornbread","a sausage roll","cheese","a canapé","trifle"], no:["a balloon","gloves","a taxi","confetti","a bow tie","a crowd","a parade","a drum","a scarf","a clock"]},
 {name:"things you can WEAR", ok:["a sequin dress","gloves","a bow tie","high heels","a scarf","a party hat","a kilt","boots","a coat","flip-flops"], no:["a harbour","fizz","a dip","fireworks","a resolution","leftovers","a queue","midnight","a pub","ice"]},
 {name:"PLACES to celebrate", ok:["a pub","a rooftop bar","a beach","a restaurant","a boat","Times Square","a garden","a park","a hotel","a friend's house"], no:["a toast","a wish","a hug","cornbread","a sparkler","a jumper","January","a guest","a song","good luck"]},
 {name:"verbs in the PAST", ok:["went","ate","sang","danced","saw","made","drank","wore","met","kissed"], no:["go","eat","sing","dance","see","make","drink","wear","meet","kiss"]}
];
const QUIZ_SHOW = [
 { cat:"📚 Words", qs:[["What is 'un feu d'artifice' in English?","fireworks"],["What's another way to say 'to stop' a bad habit?","to give up / to quit"],["Name three things you find at a party buffet.","e.g. crisps, dips, cheese, sausage rolls…"],["What do you call food you didn't finish?","leftovers"],["What's a 'designated driver'?","the person who doesn't drink alcohol and drives the others home"]]},
 { cat:"🌍 Cities", qs:[["Which big city celebrates first?","Auckland"],["What do people call New Year's Eve in Scotland?","Hogmanay"],["How many times does Big Ben ring at midnight?","twelve"],["What is Tweede Nuwe Jaar?","the 'Second New Year' in Cape Town"],["At what time is the first fireworks show in Sydney?","at 9 pm"]]},
 { cat:"🍽️ Food", qs:[["What is a pavlova?","a meringue with cream and fruit"],["What are 'nibbles'?","small snacks with drinks"],["Which lucky vegetable represents paper money?","collard greens"],["Name a gift you can bring for first-footing.","shortbread, black bun, coal, salt or whisky"],["What does 'bring a plate' mean in New Zealand?","bring some food to share"]]},
 { cat:"✏️ Grammar", qs:[["At, on or in: ___ midnight?","at"],["Correct: 'I will to call you.'","I will call you."],["Past simple of 'sing'?","sang"],["Finish: I'm looking forward to (see) you.","seeing"],["What's the difference: 'mustn't' and 'don't have to'?","mustn't = forbidden; don't have to = not necessary"]]},
 { cat:"🎯 Resolutions", qs:[["What is a New Year's resolution?","a promise you make to yourself"],["Give one small step to improve your English.","e.g. listen to a podcast for ten minutes a day"],["Finish: I want to stop (smoke).","smoking"],["Give three common resolutions.","e.g. get fit, save money, eat better"],["Make a resolution for your teacher!","Any correct sentence with 'You should…' or 'You're going to…'"]]}
];
const TABOO = [["fireworks",["sky","explode","colours","night"]],["midnight",["twelve","night","clock","time"]],["countdown",["ten","nine","numbers","zero"]],["champagne",["drink","bubbles","France","bottle"]],["resolution",["promise","January","year","change"]],["to dance",["music","move","party","feet"]],["a balloon",["air","party","red","round"]],["Times Square",["New York","ball","America","lights"]],["a hangover",["alcohol","head","morning","drink"]],["a guest",["invite","party","house","come"]],["confetti",["paper","throw","small","colours"]],["a kiss",["love","mouth","midnight","mistletoe"]],["a taxi",["car","driver","yellow","pay"]],["Big Ben",["London","clock","bell","tower"]],["a queue",["wait","line","people","long"]],["to save money",["bank","spend","euros","keep"]],["a beach",["sea","sand","swim","sun"]],["leftovers",["food","eat","next day","fridge"]],["a neighbour",["house","next","live","door"]],["a playlist",["music","songs","phone","listen"]],["a diet",["eat","weight","food","healthy"]],["the gym",["sport","fit","exercise","machines"]],["a toast",["glass","drink","cheers","speech"]],["an invitation",["party","come","send","card"]]];
const WOULD_RATHER = [["celebrate on a beach 🏖️","celebrate in the snow ❄️"],["go to Times Square 🗽","go to a quiet cottage 🏡"],["cook for twenty people 👩‍🍳","do the washing-up for twenty people 🧽"],["go to bed at 9 pm 😴","stay up until 6 am 🥱"],["give up chocolate 🍫","give up coffee ☕"],["make a speech 🎤","sing a song 🎶"],["swim in icy water 🥶","eat haggis every day for a week 🧆"],["celebrate with 3 people","celebrate with 300 people"],["have a big dinner 🍽️","have finger food 🥟"],["celebrate New Year twice 🎆🎆","have two birthdays 🎂🎂"],["lose your phone 📱","lose your shoes 👠"],["wear a kilt","wear a gold sequin suit ✨"],["know the future 🔮","change the past ⏪"],["be the DJ 🎧","be the cook 👨‍🍳"],["save more money 💰","have more free time ⏳"],["travel to six cities in one night ✈️","sleep all day 🛌"]];
const MYSTERY_ITEMS = [["🎈","a balloon"],["🎩","a party hat"],["🎇","a sparkler"],["🥂","a champagne glass"],["🎧","headphones"],["🧤","a pair of gloves"],["⏰","an alarm clock"],["🎟️","a ticket"],["🔑","a key"],["🧦","a pair of socks"],["🍪","a box of shortbread"],["📸","a camera"],["🪩","a disco ball"],["🧴","sunscreen"],["☂️","an umbrella"],["🕯️","a candle"],["🎤","a microphone"],["🥄","a spoon"]];
const ITEM_QUESTIONS = ["Is it big or small?","Can you eat it?","Can you wear it?","Is it made of metal / paper / glass / plastic?","Do you use it at a party?","Do you find it in the kitchen?","Does it make a noise?","Is it expensive?","Do you need it in winter?","Is it electric?","Have you got one at home?","Can you hold it in one hand?"];
const TWO_TRUTHS = [["Auckland is the first big city to celebrate.","The Times Square ball takes ten minutes to come down.","In Scotland, January 2nd is a public holiday.",1],["People sing Auld Lang Syne at midnight.","Big Ben rings twelve times.","The fireworks in Sydney come from a volcano.",2],["In Cape Town, it's winter in December.","A braai is a barbecue.","Tweede Nuwe Jaar is on or around January 2nd.",0],["Cornbread represents gold.","Black-eyed peas represent coins.","Collard greens represent the sea.",2],["Umbrellas are allowed in Times Square.","There are two fireworks shows in Sydney.","The V&A Waterfront party is free.",0],["First-footing is a Scottish tradition.","Hogmanay is a type of cake.","Shortbread is made with butter.",1]];
const MINUTE_TOPICS = ["My perfect New Year's Eve","My resolutions for this year","The best party of my life","Food at parties","The best moment of last year","How to be a good guest","How to be a good host","A tradition in my family","Summer or winter celebrations?","Where I'd like to be at midnight"];
const TEN_SEC = ["Name 5 things you can eat at a party.","Name 5 things you can drink.","Name 4 clothes for a cold night.","Name 5 English-speaking countries.","Name 4 New Year's resolutions.","Name 5 verbs in the past.","Name 4 things you mustn't bring to Times Square.","Name 5 rooms or places in a house.","Name 4 polite phrases for a guest.","Name 5 things on your kitchen table.","Name 4 songs or singers for a party.","Name 5 adjectives for a party.","Name 4 things you do on January 1st.","Name 5 things in your bag.","Name 4 ways to travel home.","Count backwards from 30 to 20!"];
const ROLE_CARDS = [
 {s:"📩 The invitation",a:"You're hosting a party. Invite your friend. Explain the time, the place and the plan.",b:"Your friend invites you. Ask three questions, accept, and offer to bring something.",m:{A2:"“Would you like to come to my party?” “Yes, thank you! What time does it start? Can I bring a cake?”",B1:"“We're having a few people over on the 31st, and I'd love you to come.” “That sounds great, count me in! Would you like me to bring a dessert?”"}},
 {s:"🙅 The polite refusal",a:"Invite your colleague. You really want them to come!",b:"You can't go. Say no politely, give a reason and suggest another date.",m:{A2:"“I'm sorry, I can't come. I'm working. Can we meet in January?”",B1:"“Thank you so much for asking, but I'm afraid I'm on duty that night. How about dinner the following week instead?”"}},
 {s:"🔊 The noisy neighbour",a:"It's 1 am. You can't sleep because your neighbours are having a party. Knock on the door.",b:"You're having a party. Your neighbour knocks. Apologise and find a solution.",m:{A2:"“Hello. The music is very loud. I can't sleep.” “I'm sorry! I'll turn it down. Would you like some cake?”",B1:"“Sorry to bother you, but could you turn the music down a little? I have to get up early.” “I'm so sorry, I didn't realise it was so late. We'll turn it down right away. Why don't you join us for a drink?”"}},
 {s:"🎟️ Lost ticket",a:"You're at the entrance to the fireworks. You can't find your ticket!",b:"You're the security guard. Ask questions. Decide: can the person go in?",m:{A2:"“I can't find my ticket. It was in my bag.” “Do you have some ID? What's your name?”",B1:"“I'm terribly sorry, I must have dropped my ticket. I've got the confirmation email on my phone.” “Let me have a look. Could I see some ID as well, please?”"}},
 {s:"🎯 The resolution coach",a:"You want to change something this year. Explain your problem.",b:"You're a coach. Ask questions and suggest three small steps.",m:{A2:"“I want to do more sport, but I'm always tired.” “You should start with ten minutes a day.”",B1:"“I'd like to get fit, but I never manage to keep my resolutions.” “Have you thought about walking to work? If you start with something small, you'll be more likely to continue.”"}},
 {s:"👋 Leaving the party",a:"It's late and you want to go home. Thank your host.",b:"You're the host. Try to keep your guest a little longer!",m:{A2:"“I have to go. Thank you, it was a great party!” “Oh no, already? Have some coffee first!”",B1:"“I'd better be going, I've got a train to catch. Thanks for a wonderful evening!” “So soon? At least take some leftovers with you!”"}}
];
/* World map outline: Natural Earth (public domain) */
const LAND = "M312 383L315 385L319 385L318 387L315 387L314 386L313 387L311 388L308 387L306 387L303 386L299 385L296 383L293 380L295 381L299 383L302 384L304 382L305 380L307 379L309 380L310 381L312 383ZM337 375L340 377L339 378L335 378L334 377L331 379L330 377L333 376L336 376L337 375ZM695 371L691 372L691 370L691 369L691 368L693 369L696 370L695 371ZM904 347L907 348L908 347L910 347L912 347L912 350L911 351L911 353L910 353L908 355L907 354L906 354L904 352L904 350L902 348L902 346L904 347ZM981 347L981 348L983 347L984 348L984 349L983 351L981 353L980 354L981 355L979 355L976 356L976 358L974 361L972 362L970 363L968 363L966 362L963 362L963 361L964 359L968 356L969 355L971 354L974 353L975 351L977 349L978 349L978 347L980 346L981 347ZM985 334L987 337L987 335L988 336L989 338L991 339L993 339L994 338L996 338L995 341L994 342L992 342L991 343L992 344L991 345L990 346L989 348L987 349L986 348L985 348L987 346L986 344L983 343L983 342L985 341L985 339L985 337L984 335L983 334L981 331L980 329L981 329L982 331L984 331L985 334ZM964 295L963 296L962 295L960 294L958 292L956 290L956 289L957 289L958 290L960 291L960 292L963 294L964 295ZM995 281L996 282L996 284L994 284L993 284L992 283L994 282L995 282L995 281ZM0 279L-2 280L-4 281L-4 280L-3 279L-2 279L0 278L1 278L0 279ZM1000 279L998 280L996 281L996 280L997 279L998 279L1000 278L1001 278L1000 279ZM966 279L965 279L964 278L964 277L966 279ZM964 275L965 277L964 277L963 277L963 276L963 274L964 275ZM639 271L639 274L640 276L640 277L639 278L639 276L638 277L639 279L638 280L637 281L637 283L636 286L635 290L633 296L632 299L631 303L629 303L626 304L625 304L622 303L622 301L621 299L620 297L620 295L621 293L622 292L622 291L623 289L624 287L623 286L622 284L622 282L623 280L623 278L625 278L626 278L627 277L629 277L630 276L633 274L633 272L633 271L634 272L636 270L636 268L637 267L638 268L638 269L639 271ZM899 272L900 274L902 273L902 274L904 275L904 276L904 279L905 280L906 283L906 284L907 286L910 287L912 289L913 290L913 291L915 292L916 295L917 295L918 296L919 296L919 299L921 300L922 301L925 304L925 306L925 307L925 309L927 311L926 314L926 315L925 318L925 319L925 321L923 324L921 325L920 327L919 329L919 331L918 332L917 334L917 336L917 337L915 338L912 338L909 339L908 341L906 342L904 341L902 340L903 339L901 339L899 341L897 340L895 340L893 340L891 339L889 337L888 335L888 334L886 333L884 332L885 331L884 329L883 331L880 331L882 330L882 328L883 327L883 325L881 327L879 328L878 330L876 329L876 328L874 326L872 325L873 324L869 322L867 322L865 321L860 321L856 322L853 323L850 323L847 324L845 325L845 326L843 327L841 328L839 328L837 327L835 328L833 328L831 329L829 330L828 331L826 331L824 331L821 329L820 328L820 327L821 326L821 325L822 323L821 321L820 318L819 317L820 315L818 313L817 311L817 309L815 307L815 306L816 307L815 305L816 305L817 306L817 305L816 303L816 302L815 301L815 299L816 299L816 297L816 296L817 294L817 296L818 294L821 293L822 292L824 291L825 291L826 291L828 290L830 290L831 289L833 289L836 288L837 287L838 285L840 284L840 283L840 281L842 279L843 281L844 281L843 279L844 278L845 279L845 277L847 275L848 274L849 274L849 273L850 273L850 272L852 272L853 272L855 273L857 275L858 275L860 275L859 273L861 271L862 270L863 268L865 267L866 268L868 267L868 266L866 265L868 264L869 265L871 266L873 267L874 267L876 267L877 267L878 267L879 266L880 268L880 269L879 270L878 270L878 271L877 273L876 274L876 275L879 277L881 277L882 278L884 280L885 280L886 281L887 282L889 283L891 282L892 280L892 279L893 277L894 275L893 274L893 273L893 271L893 269L894 269L894 268L894 266L895 265L895 264L896 263L897 264L897 266L898 266L898 268L899 269L899 271L899 272ZM950 262L951 263L949 263L948 262L950 262ZM835 262L834 262L830 260L833 259L835 260L835 261L835 262ZM947 261L946 261L944 261L943 260L944 259L945 259L946 260L947 261ZM949 260L949 261L947 258L946 256L947 256L948 259L949 260ZM846 261L843 262L843 261L844 259L847 258L847 257L850 257L852 257L853 256L854 257L853 257L850 259L847 259L846 261ZM827 256L828 257L830 256L831 258L828 258L826 258L824 258L825 257L827 257L827 256ZM841 256L841 257L837 258L833 258L833 257L835 256L837 257L839 257L841 256ZM944 256L944 257L942 256L941 255L939 254L940 254L941 254L943 256L944 256ZM938 254L937 254L936 253L935 252L936 253L938 254ZM802 252L807 252L808 251L813 253L814 254L818 255L821 257L818 258L815 257L813 257L810 256L807 256L804 255L802 255L801 255L796 254L795 253L793 252L795 250L798 250L800 251L801 251L802 252ZM874 251L873 252L873 250L873 249L874 248L874 249L874 251ZM933 252L932 253L931 251L930 250L929 248L930 247L930 248L931 249L932 251L933 251L933 252ZM922 249L921 249L920 250L919 250L917 251L916 251L914 250L912 249L912 248L915 249L916 249L917 247L917 249L919 248L920 248L921 247L921 245L923 245L923 247L922 249ZM853 243L852 244L851 243L850 242L853 242L853 243ZM862 242L863 244L861 243L859 243L857 243L855 243L856 241L859 241L862 242ZM925 246L925 247L924 245L923 244L922 243L921 242L919 241L919 240L921 241L922 242L923 242L924 244L925 244L925 246ZM873 237L873 241L876 243L879 240L882 238L884 238L887 239L889 240L892 241L896 242L902 244L904 245L905 247L906 249L910 250L911 252L908 252L909 254L911 256L913 259L915 259L915 260L917 260L916 261L919 262L919 263L917 263L916 262L914 262L911 261L909 260L907 258L906 256L902 255L900 255L898 256L898 258L896 259L895 259L892 259L889 256L886 256L886 257L882 257L883 254L885 254L884 251L883 248L878 246L875 246L871 243L870 245L869 245L869 244L869 243L867 241L870 240L872 240L871 239L867 239L866 238L864 237L863 236L866 235L868 234L872 235L873 237ZM848 229L846 232L844 233L841 232L836 232L834 233L833 235L836 237L837 236L843 235L842 236L841 236L840 238L838 239L840 242L840 243L842 246L842 248L841 249L840 248L841 246L838 247L837 246L838 245L836 243L836 241L834 241L834 245L835 249L833 249L832 248L832 246L832 243L831 243L830 241L831 239L831 237L833 233L833 232L836 230L838 231L841 231L845 231L847 229L848 229ZM857 230L857 233L856 232L855 234L857 235L856 236L855 234L854 231L854 228L855 227L856 229L857 229L857 230ZM794 250L791 250L789 247L785 245L784 243L782 241L780 239L778 235L776 233L775 230L774 228L771 227L770 224L768 223L765 220L765 218L766 218L771 219L773 221L775 223L777 225L780 228L782 228L785 229L786 232L788 233L787 235L789 236L790 236L790 238L791 240L793 240L795 242L794 245L794 250ZM827 228L831 231L827 231L826 233L826 236L824 237L824 240L823 244L822 243L819 245L818 243L816 243L815 242L811 243L810 242L808 242L806 241L806 238L804 237L803 235L803 232L803 230L805 228L807 229L809 228L809 226L811 225L814 225L816 223L817 221L818 220L821 218L823 216L824 214L825 214L827 215L827 217L829 217L831 218L831 219L829 220L829 221L827 222L826 224L828 227L827 228ZM851 210L851 212L851 213L851 216L850 213L848 214L849 217L848 218L845 216L844 214L845 213L843 212L842 213L841 213L839 214L839 213L840 211L842 210L843 209L844 210L846 210L847 208L849 208L848 206L851 208L851 209L851 210ZM726 216L723 217L722 215L721 211L723 206L725 208L726 210L727 212L727 215L726 216ZM331 205L328 206L328 205L329 205L329 203L330 203L331 203L331 205ZM844 205L843 206L843 207L842 208L840 206L841 206L841 205L842 203L843 203L843 205L845 202L844 205ZM829 207L825 210L827 208L829 206L831 205L832 202L832 204L831 206L829 207ZM839 200L840 201L842 201L842 202L841 203L839 204L839 203L839 202L839 200ZM849 200L849 203L847 202L847 203L848 205L847 205L847 203L846 203L845 201L847 202L847 201L845 198L848 199L849 200ZM838 197L837 199L836 198L834 196L837 196L838 197ZM837 182L839 183L840 182L840 183L839 184L840 186L840 188L838 189L838 191L838 194L840 194L841 194L844 195L844 197L845 197L845 199L842 197L841 196L841 197L839 195L836 195L835 195L835 194L836 193L835 192L835 193L834 192L833 191L833 188L834 189L834 184L835 182L837 182ZM318 183L317 183L315 183L313 183L313 182L314 182L316 182L317 182L318 183ZM286 184L284 184L282 183L283 182L284 182L285 182L286 182L288 183L288 184L286 184ZM298 178L301 179L301 178L303 178L305 179L306 179L306 180L308 180L308 181L309 181L310 182L309 183L308 182L307 182L306 182L305 183L304 183L304 182L303 183L302 184L301 184L301 183L299 183L298 183L296 183L295 183L293 182L293 181L296 182L298 182L299 181L298 180L298 179L296 179L297 178L298 178ZM806 181L804 183L802 182L802 180L803 178L806 177L808 178L808 179L807 180L806 181ZM68 180L68 181L67 180L66 179L67 178L67 177L68 178L69 178L70 179L69 180L68 180ZM66 176L65 176L65 175L66 175L67 176L66 176ZM65 175L64 175L63 175L63 174L65 175ZM62 174L61 174L60 174L60 173L61 173L62 174ZM57 172L57 173L56 172L57 172ZM279 170L280 171L282 171L283 171L286 173L287 174L288 174L290 175L290 176L292 176L294 177L294 178L292 178L290 178L288 178L284 178L286 177L285 176L283 176L282 175L281 173L280 173L277 173L276 172L273 172L272 171L273 170L270 170L268 172L267 172L265 173L264 173L265 172L266 171L267 170L269 169L271 169L274 169L276 169L279 170ZM285 167L284 167L283 166L282 165L283 163L284 163L285 166L285 167ZM837 170L835 172L834 170L834 168L835 165L837 163L839 164L838 166L837 170ZM284 159L281 160L281 159L282 159L284 159ZM286 159L286 161L285 161L285 160L284 159L284 158L286 159ZM874 138L874 139L873 141L872 140L870 141L869 142L868 142L868 140L869 139L871 139L872 138L874 138ZM596 134L594 135L594 136L592 137L590 137L590 136L591 136L592 135L594 135L596 134ZM566 134L567 135L570 135L572 135L572 136L573 135L573 136L569 136L565 135L566 134ZM543 127L542 129L543 130L542 132L540 131L538 130L535 129L535 127L538 128L541 127L543 127ZM526 119L527 121L527 125L526 124L524 125L523 125L523 121L523 120L524 120L526 119ZM892 130L891 132L891 134L890 136L886 137L881 137L877 140L875 139L875 137L870 138L867 139L864 139L867 141L865 146L863 147L862 146L862 144L861 143L859 141L862 140L864 138L866 137L868 135L874 134L877 135L880 130L882 131L886 128L887 127L889 124L889 121L890 119L893 118L894 122L894 124L892 127L892 130ZM527 116L526 118L524 118L524 116L524 115L526 114L527 116ZM900 111L902 111L904 110L904 113L900 114L898 117L893 115L892 118L889 118L888 115L890 113L893 113L894 109L894 107L898 110L900 111ZM323 104L325 104L328 104L326 105L325 106L322 104L321 104L322 103L323 104ZM328 97L327 97L323 96L321 95L322 95L325 95L328 96L328 97ZM157 99L156 99L151 98L150 97L148 96L147 95L144 94L143 93L143 92L146 93L148 93L151 94L152 95L153 96L156 97L157 99ZM344 93L342 95L344 94L346 95L345 96L347 96L349 96L351 97L351 99L353 98L353 100L354 101L353 104L351 104L350 103L350 101L349 101L346 103L344 103L346 102L344 101L341 101L335 101L335 100L337 99L335 99L338 97L341 92L342 91L345 90L346 90L346 91L344 93ZM131 83L134 83L133 86L136 88L135 88L133 87L132 86L130 85L130 84L130 83L131 83ZM899 92L902 97L898 96L896 100L899 103L899 105L897 103L895 106L894 103L894 101L894 98L895 96L895 92L893 89L894 85L896 84L895 83L896 82L897 84L898 87L898 90L899 92ZM481 88L476 90L472 89L475 86L473 84L477 81L479 80L481 80L484 82L483 84L483 86L481 88ZM535 79L534 81L531 80L530 78L534 77L535 79ZM75 75L72 76L71 75L70 74L73 73L74 72L76 72L77 73L75 75ZM492 70L489 73L492 73L495 73L494 75L491 78L494 78L497 82L499 82L501 85L501 86L505 87L504 89L503 89L504 91L502 92L498 92L493 93L492 93L490 94L487 93L485 95L484 94L488 91L491 90L486 90L485 89L488 88L487 87L487 85L491 85L492 83L490 82L487 81L486 80L487 79L486 78L484 80L484 77L483 76L484 73L486 70L488 71L492 70ZM40 67L38 67L37 67L35 66L38 66L40 66L40 67ZM280 61L279 62L278 62L277 61L278 60L279 60L280 61ZM273 59L269 61L267 61L267 60L269 59L273 59ZM23 56L25 57L26 56L29 57L31 58L29 58L27 58L26 57L23 57L23 56ZM263 51L264 52L265 52L267 52L270 53L273 54L273 56L276 55L277 56L275 57L271 57L269 55L266 57L262 58L261 57L258 57L260 55L260 53L261 51L263 51ZM460 49L459 51L462 52L459 55L451 56L448 57L445 57L437 56L440 54L433 53L438 53L438 52L432 51L434 49L439 49L443 51L447 49L451 50L455 49L460 49ZM289 47L286 47L285 46L287 44L289 44L291 44L291 46L289 47ZM0 42L7 44L14 47L14 48L16 49L15 47L23 47L28 50L25 51L21 52L21 54L20 55L17 55L15 54L11 53L11 52L8 51L5 52L3 51L4 50L0 50L2 52L0 53L0 53L-4 54L-7 54L-5 55L-3 58L-2 58L-1 60L-2 60L-7 60L-15 62L-18 62L-22 64L-26 66L-27 67L-31 65L-38 67L-39 66L-42 67L-46 67L-47 69L-50 72L-50 73L-47 73L-47 77L-50 77L-51 80L-50 81L-55 82L-55 86L-60 86L-60 89L-64 92L-66 90L-67 86L-68 79L-67 76L-65 74L-64 73L-60 72L-55 69L-50 66L-45 63L-43 60L-47 60L-48 62L-55 65L-57 62L-65 63L-72 67L-69 69L-76 70L-80 70L-80 68L-84 68L-87 69L-96 69L-105 69L-114 75L-125 81L-120 82L-119 83L-116 84L-114 83L-111 83L-107 86L-107 88L-109 91L-110 94L-111 99L-115 103L-116 105L-120 108L-124 111L-125 113L-129 114L-131 114L-133 113L-136 115L-137 116L-138 116L-139 117L-140 118L-140 120L-141 120L-142 121L-143 122L-145 122L-146 123L-146 124L-145 125L-143 126L-141 129L-140 131L-140 134L-141 136L-144 136L-146 138L-149 138L-149 136L-148 134L-150 131L-148 131L-150 128L-151 128L-152 129L-152 128L-153 128L-154 127L-153 126L-152 126L-152 125L-152 124L-152 123L-154 123L-155 122L-159 123L-161 125L-164 125L-162 124L-163 123L-161 121L-162 120L-165 121L-168 123L-169 124L-172 124L-174 126L-172 128L-170 128L-170 129L-167 130L-164 128L-162 129L-160 129L-160 131L-164 132L-165 133L-168 134L-169 136L-166 138L-165 141L-163 143L-161 145L-161 147L-163 148L-162 150L-161 150L-161 153L-162 155L-164 155L-166 158L-168 162L-170 165L-174 168L-178 170L-181 170L-183 172L-184 171L-185 172L-189 173L-192 174L-193 177L-195 177L-195 175L-195 174L-199 173L-200 173L-204 176L-206 178L-206 180L-204 183L-202 187L-199 189L-198 191L-196 196L-197 201L-199 203L-202 205L-204 207L-208 209L-209 208L-208 206L-210 204L-213 204L-214 202L-215 199L-218 198L-220 198L-220 196L-222 196L-222 199L-224 203L-225 206L-224 208L-223 208L-221 210L-221 213L-219 214L-218 215L-216 216L-214 218L-213 220L-213 222L-213 223L-213 224L-212 226L-210 229L-210 230L-212 230L-215 228L-218 226L-219 224L-220 222L-221 220L-222 219L-221 217L-222 215L-223 214L-224 213L-225 211L-226 210L-227 212L-227 210L-227 208L-226 206L-227 204L-226 202L-227 200L-226 197L-227 195L-228 192L-229 189L-230 186L-232 188L-235 190L-237 189L-238 189L-237 185L-238 183L-240 180L-240 179L-241 178L-243 176L-244 174L-244 173L-245 172L-246 170L-249 170L-248 171L-249 173L-250 172L-251 173L-252 172L-253 172L-253 173L-255 173L-258 174L-258 176L-260 177L-264 179L-267 182L-269 184L-272 186L-272 187L-273 188L-276 189L-277 189L-278 191L-277 195L-277 197L-278 200L-278 205L-280 205L-281 207L-280 208L-283 209L-283 210L-285 211L-287 209L-289 205L-290 202L-291 201L-292 198L-293 194L-293 193L-296 189L-297 184L-298 180L-298 177L-298 174L-302 176L-304 175L-308 172L-307 171L-307 170L-311 168L-313 167L-313 165L-316 163L-321 163L-325 163L-329 164L-334 163L-337 162L-341 162L-342 158L-343 158L-345 158L-348 160L-351 159L-354 157L-357 156L-359 153L-361 150L-362 150L-364 149L-365 150L-367 150L-366 151L-366 152L-366 154L-364 156L-363 157L-363 158L-361 159L-361 160L-361 161L-360 162L-360 163L-359 164L-359 165L-359 163L-358 161L-357 162L-357 163L-357 165L-357 166L-356 166L-356 167L-354 166L-352 166L-350 166L-348 164L-346 163L-344 161L-343 160L-343 161L-344 162L-343 164L-342 166L-341 167L-339 167L-337 168L-336 169L-335 170L-334 171L-335 173L-335 174L-336 175L-338 177L-339 176L-339 177L-340 179L-339 180L-340 181L-341 181L-343 182L-343 183L-344 184L-345 184L-346 184L-346 185L-348 186L-349 186L-351 187L-352 187L-354 188L-355 189L-355 190L-358 191L-362 192L-365 194L-366 195L-367 194L-368 196L-370 196L-373 196L-374 197L-375 197L-375 198L-376 198L-377 198L-379 198L-380 197L-380 195L-380 194L-381 192L-382 191L-381 191L-381 190L-381 189L-381 188L-382 187L-382 186L-383 185L-384 184L-385 181L-386 179L-388 177L-389 177L-391 174L-392 172L-391 171L-393 168L-394 166L-396 166L-397 164L-397 162L-398 162L-399 160L-401 157L-402 155L-404 155L-403 154L-403 153L-403 152L-403 151L-404 153L-404 155L-405 156L-406 157L-407 156L-408 154L-410 150L-410 151L-409 154L-407 156L-405 161L-404 162L-403 164L-401 167L-401 169L-398 172L-397 175L-397 178L-396 182L-395 182L-393 183L-392 187L-391 189L-389 190L-386 193L-384 195L-383 196L-382 197L-380 198L-380 199L-380 200L-381 201L-380 201L-379 202L-379 203L-377 204L-376 204L-373 204L-370 203L-368 202L-367 202L-366 202L-364 202L-363 202L-362 201L-360 201L-359 200L-358 200L-358 201L-358 202L-358 204L-359 205L-360 208L-361 211L-363 214L-365 219L-367 222L-371 225L-373 228L-378 230L-380 233L-383 236L-384 237L-384 238L-386 239L-387 240L-388 240L-389 242L-389 244L-390 245L-391 246L-392 250L-392 251L-390 252L-390 253L-391 255L-391 256L-391 257L-390 259L-389 261L-388 262L-388 263L-388 266L-387 268L-387 273L-387 274L-388 276L-389 278L-390 280L-393 281L-396 282L-399 285L-400 286L-402 288L-403 288L-404 290L-402 292L-402 294L-402 295L-401 295L-401 297L-402 299L-401 299L-402 300L-403 301L-405 302L-408 304L-410 305L-409 306L-409 308L-410 310L-410 312L-411 313L-412 315L-413 315L-414 316L-415 318L-417 320L-420 323L-422 324L-424 326L-427 327L-428 327L-428 328L-430 327L-431 328L-434 327L-436 328L-437 327L-440 328L-443 329L-444 330L-446 330L-447 329L-448 329L-449 328L-449 327L-449 326L-450 324L-449 323L-449 321L-451 319L-453 316L-455 313L-457 311L-458 309L-458 306L-459 304L-460 300L-460 296L-460 295L-461 294L-463 291L-464 288L-465 286L-467 284L-467 281L-468 280L-467 277L-466 275L-466 273L-465 271L-465 270L-463 268L-462 267L-462 265L-462 263L-463 262L-464 260L-464 259L-464 258L-463 257L-464 254L-465 253L-466 251L-466 250L-466 249L-467 247L-469 244L-472 242L-474 239L-476 236L-475 235L-474 233L-474 231L-474 230L-473 227L-473 225L-474 223L-475 222L-476 221L-476 220L-479 221L-480 221L-481 222L-484 221L-485 220L-486 218L-488 216L-490 216L-493 216L-495 216L-497 217L-501 218L-503 219L-505 220L-508 219L-509 219L-511 219L-513 219L-516 219L-518 220L-521 221L-522 221L-525 220L-528 218L-530 216L-532 214L-533 214L-535 213L-536 212L-536 211L-537 209L-538 207L-539 206L-540 206L-540 205L-541 204L-541 203L-542 203L-544 202L-545 201L-545 200L-546 200L-546 199L-547 197L-546 196L-548 193L-549 192L-548 192L-546 190L-546 189L-546 187L-545 186L-545 183L-545 180L-545 179L-545 178L-546 176L-547 175L-547 174L-547 173L-546 172L-545 170L-545 169L-544 167L-543 166L-542 165L-541 164L-541 162L-540 160L-538 159L-536 157L-535 155L-532 155L-530 153L-529 153L-527 150L-527 147L-526 144L-526 143L-524 141L-521 140L-519 139L-517 136L-516 134L-514 134L-513 135L-510 135L-507 136L-506 136L-503 134L-500 134L-499 132L-496 132L-491 131L-487 131L-485 131L-483 130L-480 130L-479 131L-477 131L-474 130L-472 130L-472 131L-469 130L-469 131L-471 132L-471 133L-470 134L-470 137L-472 138L-471 139L-470 140L-469 141L-468 141L-465 142L-464 142L-461 142L-458 144L-456 146L-454 147L-450 148L-447 149L-446 149L-444 147L-445 145L-444 144L-442 142L-440 142L-436 143L-435 144L-434 144L-431 145L-430 146L-426 146L-424 146L-421 147L-420 148L-418 147L-416 146L-414 146L-412 146L-411 147L-411 146L-408 147L-406 147L-405 147L-404 146L-403 144L-403 142L-403 141L-402 141L-401 139L-400 137L-400 135L-400 134L-401 133L-400 132L-401 132L-404 131L-405 133L-410 133L-412 132L-415 131L-416 133L-418 133L-420 131L-423 132L-425 129L-427 127L-426 125L-427 124L-424 121L-420 121L-419 119L-413 119L-410 117L-407 117L-402 117L-397 119L-393 120L-390 119L-388 119L-385 118L-384 117L-385 115L-386 114L-388 114L-389 113L-393 110L-396 109L-398 108L-396 107L-394 105L-395 104L-391 103L-391 102L-394 102L-396 103L-398 104L-400 104L-403 105L-403 107L-401 107L-399 107L-399 108L-402 109L-406 110L-407 110L-407 108L-410 107L-409 107L-407 106L-408 105L-412 105L-412 104L-415 104L-416 105L-418 108L-419 109L-420 109L-421 112L-422 113L-423 115L-422 117L-422 118L-419 119L-420 119L-423 119L-424 120L-427 122L-428 121L-428 120L-429 120L-431 120L-434 120L-432 122L-434 122L-435 122L-437 121L-437 122L-437 123L-435 124L-436 125L-435 126L-433 127L-433 129L-436 128L-435 129L-437 130L-436 132L-438 132L-440 131L-441 129L-441 127L-442 126L-444 124L-444 123L-445 123L-445 122L-446 122L-446 120L-446 118L-446 117L-447 117L-448 116L-449 115L-451 114L-453 113L-456 112L-458 110L-457 110L-459 109L-459 108L-460 108L-461 109L-462 108L-462 107L-461 107L-463 106L-466 107L-466 109L-465 111L-462 112L-461 115L-458 117L-456 117L-455 117L-456 118L-453 119L-451 120L-449 121L-449 122L-449 123L-451 121L-453 121L-454 123L-452 124L-453 125L-454 125L-455 128L-456 128L-456 127L-456 126L-455 125L-456 123L-457 122L-458 122L-459 121L-461 120L-462 119L-464 119L-466 117L-469 116L-471 114L-472 111L-473 111L-475 110L-477 110L-478 112L-479 112L-482 114L-487 113L-491 114L-492 115L-492 117L-494 119L-498 119L-498 120L-500 122L-501 124L-500 126L-501 127L-502 129L-504 129L-506 131L-509 132L-512 131L-514 132L-515 133L-516 133L-517 132L-518 131L-521 130L-522 131L-523 131L-525 131L-524 129L-525 127L-526 127L-526 126L-526 124L-525 123L-525 122L-524 120L-524 119L-525 118L-525 117L-525 115L-526 114L-522 112L-519 112L-515 112L-512 113L-510 113L-505 113L-504 111L-503 106L-506 103L-508 101L-512 100L-513 98L-509 97L-504 98L-505 95L-503 96L-496 94L-495 92L-493 91L-491 91L-489 90L-487 86L-483 85L-481 85L-480 84L-478 84L-477 85L-476 83L-476 82L-476 81L-477 79L-478 76L-477 76L-476 75L-474 75L-473 74L-471 73L-471 74L-472 75L-471 76L-470 77L-470 78L-471 77L-473 79L-472 81L-472 82L-470 82L-470 83L-467 83L-465 82L-462 83L-461 84L-459 83L-455 82L-451 81L-448 81L-448 82L-445 82L-445 81L-441 80L-442 78L-441 76L-440 74L-437 73L-435 75L-433 75L-432 73L-432 71L-433 72L-435 71L-435 69L-432 68L-428 68L-425 68L-422 68L-419 67L-422 65L-427 65L-432 67L-436 67L-438 66L-441 65L-440 62L-442 59L-440 58L-438 56L-431 53L-429 52L-430 51L-434 50L-438 51L-441 53L-441 54L-445 57L-450 59L-452 63L-450 65L-448 66L-450 70L-453 70L-454 75L-456 77L-459 77L-461 79L-464 80L-465 77L-467 74L-469 70L-471 68L-477 71L-480 72L-484 71L-485 68L-486 61L-484 59L-476 57L-471 54L-466 50L-459 45L-454 43L-447 39L-441 38L-436 38L-432 36L-427 36L-422 36L-413 38L-417 38L-414 40L-411 39L-406 41L-399 41L-388 45L-386 46L-386 48L-389 49L-393 50L-406 48L-408 48L-403 50L-403 54L-399 55L-397 56L-397 55L-399 53L-397 52L-390 54L-388 53L-390 51L-383 49L-381 49L-378 50L-376 48L-379 46L-377 45L-379 43L-372 44L-370 45L-373 46L-373 47L-371 48L-367 48L-366 46L-360 44L-351 42L-349 42L-351 44L-348 44L-346 43L-341 43L-337 42L-333 44L-330 42L-333 40L-332 39L-324 40L-320 41L-310 44L-308 43L-311 41L-314 40L-313 39L-315 37L-315 36L-310 34L-308 31L-306 30L-298 31L-298 33L-300 35L-299 36L-298 38L-298 42L-295 43L-297 45L-302 49L-299 50L-298 49L-295 48L-294 46L-292 45L-293 44L-292 42L-295 41L-296 40L-293 37L-297 35L-292 33L-293 31L-291 31L-290 33L-291 35L-288 36L-289 34L-285 33L-279 32L-274 34L-276 32L-276 29L-272 28L-265 28L-259 28L-261 27L-258 25L-255 25L-249 23L-242 23L-241 22L-234 22L-231 22L-225 21L-220 21L-219 20L-217 19L-210 18L-205 18L-209 19L-203 20L-202 21L-200 20L-191 20L-185 22L-183 23L-184 24L-187 25L-194 26L-196 27L-193 28L-189 28L-186 28L-185 30L-183 29L-179 28L-170 29L-169 30L-158 31L-158 29L-152 29L-147 29L-143 30L-142 32L-143 33L-140 36L-135 37L-133 34L-128 35L-123 34L-118 35L-116 34L-111 35L-113 32L-110 31L-85 33L-82 34L-75 37L-64 36L-58 36L-56 38L-56 40L-53 40L-49 40L-44 40L-39 40L-34 40L-29 43L-26 42L-28 40L-27 39L-18 39L-12 39L-4 41L0 42ZM1000 42L1007 44L1014 47L1014 48L1016 49L1015 47L1023 47L1028 50L1025 51L1021 52L1021 54L1020 55L1017 55L1015 54L1011 53L1011 52L1008 51L1005 52L1003 51L1004 50L1000 50L1002 52L1000 53L1000 53L996 54L993 54L995 55L997 58L998 58L999 60L998 60L993 60L985 62L982 62L978 64L974 66L973 67L969 65L962 67L961 66L958 67L954 67L953 69L950 72L950 73L953 73L953 77L950 77L949 80L950 81L945 82L945 86L940 86L940 89L936 92L934 90L933 86L932 79L933 76L935 74L936 73L940 72L945 69L950 66L955 63L957 60L953 60L952 62L945 65L943 62L935 63L928 67L931 69L924 70L920 70L920 68L916 68L913 69L904 69L895 69L886 75L875 81L880 82L881 83L884 84L886 83L889 83L893 86L893 88L891 91L890 94L889 99L885 103L884 105L880 108L876 111L875 113L871 114L869 114L867 113L864 115L863 116L862 116L861 117L860 118L860 120L859 120L858 121L857 122L855 122L854 123L854 124L855 125L857 126L859 129L860 131L860 134L859 136L856 136L854 138L851 138L851 136L852 134L850 131L852 131L850 128L849 128L848 129L848 128L847 128L846 127L847 126L848 126L848 125L848 124L848 123L846 123L845 122L841 123L839 125L836 125L838 124L837 123L839 121L838 120L835 121L832 123L831 124L828 124L826 126L828 128L830 128L830 129L833 130L836 128L838 129L840 129L840 131L836 132L835 133L832 134L831 136L834 138L835 141L837 143L839 145L839 147L837 148L838 150L839 150L839 153L838 155L836 155L834 158L832 162L830 165L826 168L822 170L819 170L817 172L816 171L815 172L811 173L808 174L807 177L805 177L805 175L805 174L801 173L800 173L796 176L794 178L794 180L796 183L798 187L801 189L802 191L804 196L803 201L801 203L798 205L796 207L792 209L791 208L792 206L790 204L787 204L786 202L785 199L782 198L780 198L780 196L778 196L778 199L776 203L775 206L776 208L777 208L779 210L779 213L781 214L782 215L784 216L786 218L787 220L787 222L787 223L787 224L788 226L790 229L790 230L788 230L785 228L782 226L781 224L780 222L779 220L778 219L779 217L778 215L777 214L776 213L775 211L774 210L773 212L773 210L773 208L774 206L773 204L774 202L773 200L774 197L773 195L772 192L771 189L770 186L768 188L765 190L763 189L762 189L763 185L762 183L760 180L760 179L759 178L757 176L756 174L756 173L755 172L754 170L751 170L752 171L751 173L750 172L749 173L748 172L747 172L747 173L745 173L742 174L742 176L740 177L736 179L733 182L731 184L728 186L728 187L727 188L724 189L723 189L722 191L723 195L723 197L722 200L722 205L720 205L719 207L720 208L717 209L717 210L715 211L713 209L711 205L710 202L709 201L708 198L707 194L707 193L704 189L703 184L702 180L702 177L702 174L698 176L696 175L692 172L693 171L693 170L689 168L687 167L687 165L684 163L679 163L675 163L671 164L666 163L663 162L659 162L658 158L657 158L655 158L652 160L649 159L646 157L643 156L641 153L639 150L638 150L636 149L635 150L633 150L634 151L634 152L634 154L636 156L637 157L637 158L639 159L639 160L639 161L640 162L640 163L641 164L641 165L641 163L642 161L643 162L643 163L643 165L643 166L644 166L644 167L646 166L648 166L650 166L652 164L654 163L656 161L657 160L657 161L656 162L657 164L658 166L659 167L661 167L663 168L664 169L665 170L666 171L665 173L665 174L664 175L662 177L661 176L661 177L660 179L661 180L660 181L659 181L657 182L657 183L656 184L655 184L654 184L654 185L652 186L651 186L649 187L648 187L646 188L645 189L645 190L642 191L638 192L635 194L634 195L633 194L632 196L630 196L627 196L626 197L625 197L625 198L624 198L623 198L621 198L620 197L620 195L620 194L619 192L618 191L619 191L619 190L619 189L619 188L618 187L618 186L617 185L616 184L615 181L614 179L612 177L611 177L609 174L608 172L609 171L607 168L606 166L604 166L603 164L603 162L602 162L601 160L599 157L598 155L596 155L597 154L597 153L597 152L597 151L596 153L596 155L595 156L594 157L593 156L592 154L590 150L590 151L591 154L593 156L595 161L596 162L597 164L599 167L599 169L602 172L603 175L603 178L604 182L605 182L607 183L608 187L609 189L611 190L614 193L616 195L617 196L618 197L620 198L620 199L620 200L619 201L620 201L621 202L621 203L623 204L624 204L627 204L630 203L632 202L633 202L634 202L636 202L637 202L638 201L640 201L641 200L642 200L642 201L642 202L642 204L641 205L640 208L639 211L637 214L635 219L633 222L629 225L627 228L622 230L620 233L617 236L616 237L616 238L614 239L613 240L612 240L611 242L611 244L610 245L609 246L608 250L608 251L610 252L610 253L609 255L609 256L609 257L610 259L611 261L612 262L612 263L612 266L613 268L613 273L613 274L612 276L611 278L610 280L607 281L604 282L601 285L600 286L598 288L597 288L596 290L598 292L598 294L598 295L599 295L599 297L598 299L599 299L598 300L597 301L595 302L592 304L590 305L591 306L591 308L590 310L590 312L589 313L588 315L587 315L586 316L585 318L583 320L580 323L578 324L576 326L573 327L572 327L572 328L570 327L569 328L566 327L564 328L563 327L560 328L557 329L556 330L554 330L553 329L552 329L551 328L551 327L551 326L550 324L551 323L551 321L549 319L547 316L545 313L543 311L542 309L542 306L541 304L540 300L540 296L540 295L539 294L537 291L536 288L535 286L533 284L533 281L532 280L533 277L534 275L534 273L535 271L535 270L537 268L538 267L538 265L538 263L537 262L536 260L536 259L536 258L537 257L536 254L535 253L534 251L534 250L534 249L533 247L531 244L528 242L526 239L524 236L525 235L526 233L526 231L526 230L527 227L527 225L526 223L525 222L524 221L524 220L521 221L520 221L519 222L516 221L515 220L514 218L512 216L510 216L507 216L505 216L503 217L499 218L497 219L495 220L492 219L491 219L489 219L487 219L484 219L482 220L479 221L478 221L475 220L472 218L470 216L468 214L467 214L465 213L464 212L464 211L463 209L462 207L461 206L460 206L460 205L459 204L459 203L458 203L456 202L455 201L455 200L454 200L454 199L453 197L454 196L452 193L451 192L452 192L454 190L454 189L454 187L455 186L455 183L455 180L455 179L455 178L454 176L453 175L453 174L453 173L454 172L455 170L455 169L456 167L457 166L458 165L459 164L459 162L460 160L462 159L464 157L465 155L468 155L470 153L471 153L473 150L473 147L474 144L474 143L476 141L479 140L481 139L483 136L484 134L486 134L487 135L490 135L493 136L494 136L497 134L500 134L501 132L504 132L509 131L513 131L515 131L517 130L520 130L521 131L523 131L526 130L528 130L528 131L531 130L531 131L529 132L529 133L530 134L530 137L528 138L529 139L530 140L531 141L532 141L535 142L536 142L539 142L542 144L544 146L546 147L550 148L553 149L554 149L556 147L555 145L556 144L558 142L560 142L564 143L565 144L566 144L569 145L570 146L574 146L576 146L579 147L580 148L582 147L584 146L586 146L588 146L589 147L589 146L592 147L594 147L595 147L596 146L597 144L597 142L597 141L598 141L599 139L600 137L600 135L600 134L599 133L600 132L599 132L596 131L595 133L590 133L588 132L585 131L584 133L582 133L580 131L577 132L575 129L573 127L574 125L573 124L576 121L580 121L581 119L587 119L590 117L593 117L598 117L603 119L607 120L610 119L612 119L615 118L616 117L615 115L614 114L612 114L611 113L607 110L604 109L602 108L604 107L606 105L605 104L609 103L609 102L606 102L604 103L602 104L600 104L597 105L597 107L599 107L601 107L601 108L598 109L594 110L593 110L593 108L590 107L591 107L593 106L592 105L588 105L588 104L585 104L584 105L582 108L581 109L580 109L579 112L578 113L577 115L578 117L578 118L581 119L580 119L577 119L576 120L573 122L572 121L572 120L571 120L569 120L566 120L568 122L566 122L565 122L563 121L563 122L563 123L565 124L564 125L565 126L567 127L567 129L564 128L565 129L563 130L564 132L562 132L560 131L559 129L559 127L558 126L556 124L556 123L555 123L555 122L554 122L554 120L554 118L554 117L553 117L552 116L551 115L549 114L547 113L544 112L542 110L543 110L541 109L541 108L540 108L539 109L538 108L538 107L539 107L537 106L534 107L534 109L535 111L538 112L539 115L542 117L544 117L545 117L544 118L547 119L549 120L551 121L551 122L551 123L549 121L547 121L546 123L548 124L547 125L546 125L545 128L544 128L544 127L544 126L545 125L544 123L543 122L542 122L541 121L539 120L538 119L536 119L534 117L531 116L529 114L528 111L527 111L525 110L523 110L522 112L521 112L518 114L513 113L509 114L508 115L508 117L506 119L502 119L502 120L500 122L499 124L500 126L499 127L498 129L496 129L494 131L491 132L488 131L486 132L485 133L484 133L483 132L482 131L479 130L478 131L477 131L475 131L476 129L475 127L474 127L474 126L474 124L475 123L475 122L476 120L476 119L475 118L475 117L475 115L474 114L478 112L481 112L485 112L488 113L490 113L495 113L496 111L497 106L494 103L492 101L488 100L487 98L491 97L496 98L495 95L497 96L504 94L505 92L507 91L509 91L511 90L513 86L517 85L519 85L520 84L522 84L523 85L524 83L524 82L524 81L523 79L522 76L523 76L524 75L526 75L527 74L529 73L529 74L528 75L529 76L530 77L530 78L529 77L527 79L528 81L528 82L530 82L530 83L533 83L535 82L538 83L539 84L541 83L545 82L549 81L552 81L552 82L555 82L555 81L559 80L558 78L559 76L560 74L563 73L565 75L567 75L568 73L568 71L567 72L565 71L565 69L568 68L572 68L575 68L578 68L581 67L578 65L573 65L568 67L564 67L562 66L559 65L560 62L558 59L560 58L562 56L569 53L571 52L570 51L566 50L562 51L559 53L559 54L555 57L550 59L548 63L550 65L552 66L550 70L547 70L546 75L544 77L541 77L539 79L536 80L535 77L533 74L531 70L529 68L523 71L520 72L516 71L515 68L514 61L516 59L524 57L529 54L534 50L541 45L546 43L553 39L559 38L564 38L568 36L573 36L578 36L587 38L583 38L586 40L589 39L594 41L601 41L612 45L614 46L614 48L611 49L607 50L594 48L592 48L597 50L597 54L601 55L603 56L603 55L601 53L603 52L610 54L612 53L610 51L617 49L619 49L622 50L624 48L621 46L623 45L621 43L628 44L630 45L627 46L627 47L629 48L633 48L634 46L640 44L649 42L651 42L649 44L652 44L654 43L659 43L663 42L667 44L670 42L667 40L668 39L676 40L680 41L690 44L692 43L689 41L686 40L687 39L685 37L685 36L690 34L692 31L694 30L702 31L702 33L700 35L701 36L702 38L702 42L705 43L703 45L698 49L701 50L702 49L705 48L706 46L708 45L707 44L708 42L705 41L704 40L707 37L703 35L708 33L707 31L709 31L710 33L709 35L712 36L711 34L715 33L721 32L726 34L724 32L724 29L728 28L735 28L741 28L739 27L742 25L745 25L751 23L758 23L759 22L766 22L769 22L775 21L780 21L781 20L783 19L790 18L795 18L791 19L797 20L798 21L800 20L809 20L815 22L817 23L816 24L813 25L806 26L804 27L807 28L811 28L814 28L815 30L817 29L821 28L830 29L831 30L842 31L842 29L848 29L853 29L857 30L858 32L857 33L860 36L865 37L867 34L872 35L877 34L882 35L884 34L889 35L887 32L890 31L915 33L918 34L925 37L936 36L942 36L944 38L944 40L947 40L951 40L956 40L961 40L966 40L971 43L974 42L972 40L973 39L982 39L988 39L996 41L1000 42ZM234 41L233 42L229 41L227 42L223 41L225 40L227 38L230 39L232 40L233 40L234 41ZM0 35L0 37L-3 37L-4 36L0 35ZM1000 35L1000 37L997 37L996 36L1000 35ZM0 35L3 35L7 35L6 36L4 36L0 37L0 35ZM248 40L248 43L252 41L256 43L255 45L257 47L260 45L262 42L262 39L266 39L270 40L274 41L274 43L272 44L274 46L274 47L268 49L265 49L262 48L261 50L258 52L257 53L254 55L250 55L248 57L248 58L245 59L241 61L238 64L237 66L237 70L241 70L242 73L244 75L248 74L253 75L255 76L257 78L261 79L264 80L268 80L271 80L271 83L272 85L274 88L278 91L280 90L282 87L280 83L278 81L283 80L286 78L287 76L287 74L285 72L282 70L285 67L284 65L283 60L285 60L290 60L293 61L295 60L297 61L301 62L302 64L307 64L307 66L308 70L310 70L312 72L316 70L319 67L321 66L323 68L326 72L329 75L328 77L332 78L335 80L339 81L341 82L342 84L344 84L345 85L345 88L343 90L341 90L337 91L333 94L329 94L323 94L318 94L316 94L313 96L310 97L306 101L302 103L305 103L309 99L315 97L319 97L322 98L319 100L320 103L321 105L325 106L329 106L332 103L332 105L334 106L330 108L324 109L322 110L318 112L316 112L316 110L321 108L317 108L314 108L314 109L311 110L308 111L305 112L304 114L303 114L303 116L304 117L305 117L305 116L306 117L306 118L304 118L302 118L300 119L299 119L298 119L295 120L299 119L300 120L296 120L294 120L295 120L294 121L295 121L294 123L292 125L292 124L291 124L290 124L291 125L291 126L292 127L291 128L289 130L290 128L288 127L288 125L287 126L288 128L286 127L288 128L288 131L289 131L289 132L290 135L288 137L285 137L283 139L282 139L280 140L280 141L277 143L275 144L274 146L274 148L274 150L275 152L276 154L276 155L278 159L278 161L277 162L277 163L276 164L275 163L274 162L273 161L272 159L270 157L270 156L270 154L270 152L267 150L266 150L264 151L263 151L262 150L260 149L257 149L254 149L252 149L251 150L252 150L252 151L252 152L251 152L250 152L248 152L245 151L243 151L241 151L239 151L237 151L234 154L232 155L230 156L230 157L230 159L230 161L229 164L229 166L228 170L228 171L229 173L229 174L230 176L232 178L233 180L234 181L237 182L238 183L240 182L242 182L244 181L246 181L248 180L249 178L249 176L249 175L251 174L254 174L257 174L258 173L259 174L259 175L257 177L257 179L257 180L256 183L255 182L255 183L255 184L255 185L255 186L255 187L254 188L253 189L254 190L254 189L255 190L256 189L257 189L259 190L260 189L261 189L262 189L263 189L264 189L265 189L266 189L266 190L267 190L268 191L269 192L269 193L269 194L268 195L268 196L268 197L268 198L268 199L267 200L268 201L267 202L268 203L268 204L269 206L271 207L272 208L273 208L274 209L275 209L276 208L278 207L279 207L280 207L282 207L283 208L284 208L285 209L287 209L289 207L290 207L290 206L290 204L292 203L294 202L296 202L298 201L299 200L301 199L302 199L302 200L302 201L300 202L301 203L301 204L300 206L301 208L302 208L303 206L302 205L302 203L305 202L305 200L306 200L307 202L309 202L310 203L311 204L313 204L316 204L318 205L320 205L321 204L325 204L328 204L326 204L327 206L329 206L331 207L331 209L333 209L334 210L336 211L338 213L338 214L339 214L340 216L341 217L345 217L347 217L350 217L351 218L353 218L356 221L357 222L358 223L360 228L361 229L361 230L359 233L360 234L365 234L365 237L367 235L371 236L375 238L377 239L376 241L379 240L385 241L389 241L393 244L397 247L399 248L401 248L402 249L403 252L404 254L402 258L401 260L397 264L395 267L393 270L392 272L392 277L391 281L391 283L390 284L390 288L387 291L386 294L384 295L383 297L380 297L376 298L374 299L371 300L368 302L365 305L365 307L365 309L365 312L364 313L362 315L359 319L357 322L355 323L354 326L352 327L351 329L347 330L345 330L344 330L341 329L339 329L338 328L338 329L341 331L341 333L342 334L342 336L340 339L335 341L330 341L327 341L327 343L327 345L327 346L326 347L323 348L320 347L319 347L320 350L321 351L323 350L324 352L321 352L319 354L319 357L318 358L315 358L313 360L312 362L315 364L318 365L317 367L313 369L312 372L309 373L308 374L309 377L311 379L310 379L307 379L306 379L303 380L303 383L302 383L298 382L295 380L292 379L291 377L292 375L290 373L290 369L291 366L294 364L290 363L293 360L293 356L297 357L298 351L296 350L295 354L294 353L294 349L295 344L297 342L296 340L296 337L297 336L298 332L300 328L302 323L301 319L302 317L301 314L303 310L304 305L304 299L305 293L305 288L305 284L302 283L301 282L296 279L291 276L289 274L288 272L288 271L286 267L283 262L280 257L279 255L278 253L276 252L274 250L275 249L274 246L275 245L277 243L278 241L278 240L277 241L275 240L276 239L275 236L276 236L277 234L278 232L278 231L279 231L281 229L282 228L281 227L282 226L284 226L285 224L286 223L285 222L285 220L285 218L285 217L285 215L284 213L283 212L282 211L283 210L282 210L282 209L280 208L279 209L278 209L277 210L276 211L278 212L277 213L275 213L275 212L274 212L273 211L272 211L271 210L270 210L270 211L270 210L268 210L267 209L268 209L268 208L267 208L266 207L265 207L265 206L264 205L264 206L264 207L263 206L262 206L262 205L262 204L262 203L261 203L262 203L261 202L260 201L259 200L258 199L256 197L257 197L257 196L256 196L256 197L254 197L253 196L252 196L251 196L250 195L248 195L247 195L245 194L244 193L241 190L239 189L237 188L235 189L233 190L232 190L230 189L228 189L225 187L223 187L220 186L218 184L217 184L215 183L213 183L211 181L208 180L207 178L206 177L207 176L208 175L208 174L207 173L206 171L205 170L203 167L200 165L199 163L197 162L196 162L196 160L195 159L193 158L193 156L191 156L190 154L188 153L188 152L187 150L186 148L186 147L184 146L183 146L181 145L181 146L181 147L181 150L182 151L184 153L185 153L186 154L187 156L188 157L188 158L190 159L191 162L192 163L192 164L193 166L194 166L195 167L196 168L196 169L195 170L194 170L194 168L192 167L190 165L188 165L188 163L188 161L187 160L185 159L184 159L182 158L180 156L181 156L182 156L183 155L183 154L181 152L179 151L178 149L177 148L176 145L175 143L174 142L172 140L171 140L171 139L169 139L168 138L166 138L165 137L165 136L162 133L160 129L160 128L158 127L156 125L156 123L154 121L155 119L155 117L154 115L155 112L156 107L155 103L154 101L154 99L158 100L159 103L160 102L160 99L159 97L158 97L153 94L151 93L146 92L144 90L145 88L141 87L141 85L137 83L137 81L136 80L133 79L133 77L129 75L128 72L125 72L120 72L117 71L111 68L109 67L104 66L100 67L95 65L91 64L88 65L89 67L87 67L84 67L82 68L79 69L78 67L79 65L82 64L82 63L78 65L76 66L72 68L74 70L72 72L69 73L66 74L65 75L61 76L60 78L57 79L55 79L52 80L49 80L47 81L42 82L45 80L48 80L51 78L54 78L55 77L59 75L60 74L62 73L62 71L64 70L61 71L60 70L58 71L56 70L56 71L55 69L52 70L50 70L50 69L50 68L49 67L45 67L43 66L41 65L41 64L39 63L40 61L42 59L43 58L45 58L47 58L49 57L51 57L53 56L53 55L51 54L53 53L52 53L49 54L48 55L46 54L42 54L38 54L37 53L33 51L37 50L43 48L45 48L45 50L51 50L49 48L45 47L43 46L41 44L37 43L38 42L43 42L47 41L47 39L50 38L53 38L58 36L61 37L65 35L69 36L71 37L73 36L77 37L81 38L84 37L90 38L95 39L97 39L101 38L105 39L108 40L114 40L118 42L121 42L123 41L127 40L131 40L135 39L139 38L141 40L143 39L144 38L146 38L151 40L154 38L155 41L158 40L159 39L163 39L167 41L173 42L177 42L180 42L184 43L180 45L185 45L192 45L195 44L198 46L201 45L198 44L200 43L203 43L205 42L207 43L210 44L213 44L218 45L222 45L227 45L226 43L229 43L233 44L233 46L235 44L237 44L238 41L235 40L232 39L232 36L236 34L239 34L242 35L246 38L243 40L248 40ZM183 30L181 32L188 31L192 32L195 31L197 32L199 34L201 33L199 30L201 30L204 30L207 31L209 34L210 36L214 38L220 39L219 40L215 40L216 41L215 42L210 42L206 41L202 41L197 42L189 43L185 43L184 42L180 41L177 41L174 39L176 39L180 38L184 38L188 38L182 37L176 37L172 37L171 36L177 35L173 35L168 35L171 32L173 31L180 30L183 30ZM210 29L207 31L203 29L204 29L208 29L210 29ZM288 30L288 31L285 31L282 31L279 31L278 31L275 30L275 29L277 28L283 29L288 30ZM260 30L262 32L264 30L271 28L276 31L276 33L281 32L284 31L290 33L294 34L294 35L299 35L302 36L309 37L311 39L314 41L309 42L315 44L320 45L324 47L328 48L327 50L322 53L319 52L315 49L311 49L311 51L314 52L317 54L319 54L320 57L319 59L316 58L309 56L313 59L316 60L316 61L309 60L303 59L299 57L300 56L296 55L292 54L284 55L282 54L284 52L289 52L295 52L294 51L295 49L298 46L297 45L296 44L292 43L286 42L288 41L285 40L283 39L281 38L279 39L274 40L264 39L258 38L254 38L251 37L254 36L250 35L249 33L252 30L254 29L262 28L260 30ZM221 28L225 29L230 28L230 29L228 31L232 32L231 34L227 35L224 35L222 34L215 32L215 31L221 31L218 30L221 28ZM899 30L895 30L889 30L891 28L895 28L899 29L899 30ZM241 31L238 33L235 33L233 31L233 29L235 28L237 27L243 27L249 28L244 31L241 31ZM165 35L158 36L157 35L150 34L151 33L153 30L156 29L153 27L162 27L166 27L173 27L176 28L179 29L176 30L169 32L165 34L165 35ZM919 25L915 26L911 26L906 25L907 24L912 24L919 25ZM240 25L238 26L234 26L231 25L233 24L237 23L239 24L240 25ZM903 23L901 25L891 25L886 26L880 24L882 22L886 22L893 22L903 23ZM226 20L229 22L229 23L227 25L223 25L220 25L220 23L215 23L215 21L218 21L222 20L226 21L226 20ZM199 22L201 23L203 22L206 22L206 24L205 25L195 25L188 27L184 27L184 26L189 25L177 25L173 24L177 22L179 21L187 22L192 23L197 24L193 21L196 20L198 20L199 22ZM660 37L658 37L649 37L648 36L643 35L643 33L646 33L646 31L651 29L649 28L655 26L655 25L661 23L670 22L679 21L684 20L689 20L691 21L689 22L680 23L671 24L662 27L658 30L654 32L655 35L660 37ZM237 19L240 20L246 20L248 21L247 22L250 23L252 23L256 23L260 24L264 23L270 23L275 23L278 24L278 25L277 26L272 27L269 26L261 27L255 27L251 26L243 25L242 24L242 23L239 21L233 21L230 20L231 19L237 19ZM177 18L177 20L175 21L172 21L167 22L163 23L159 22L163 20L169 18L173 18L177 18ZM239 18L238 18L233 18L232 17L238 17L240 18L239 18ZM194 18L189 18L185 17L187 17L191 16L195 17L194 18ZM569 17L562 18L558 18L559 17L558 16L564 15L565 16L569 17ZM195 15L192 16L187 16L187 15L190 14L192 14L195 15ZM234 17L230 17L227 16L226 15L226 14L230 14L231 15L235 16L234 17ZM222 16L223 17L219 17L214 16L208 16L211 15L207 14L207 13L212 13L220 14L222 16ZM792 16L776 17L781 13L784 13L786 13L793 15L792 16ZM551 12L560 14L553 15L551 17L549 18L548 20L544 20L538 18L541 17L537 17L531 14L529 12L537 11L538 12L542 12L543 11L547 11L551 12ZM571 10L576 11L572 12L564 13L556 12L555 12L551 11L548 10L557 9L561 10L564 9L571 10ZM642 10L638 10L636 10L635 11L632 11L629 10L631 10L625 9L630 9L634 9L635 10L636 9L639 9L643 9L642 10ZM778 14L772 15L764 14L759 13L757 11L753 10L760 8L766 8L772 9L778 12L778 14ZM258 12L262 13L258 14L253 16L248 16L242 16L239 15L239 14L241 13L236 13L233 12L231 11L233 9L235 9L238 8L237 8L243 8L247 9L252 10L256 10L258 12ZM310 2L317 3L323 3L328 4L328 5L321 6L315 6L312 7L318 7L312 9L307 9L302 12L297 12L295 13L286 13L290 13L288 14L291 15L288 16L284 17L282 18L278 19L279 19L284 19L284 20L276 22L269 21L261 21L257 21L251 21L251 20L256 19L255 17L257 17L264 18L260 16L256 16L258 15L263 14L264 13L260 12L259 10L266 11L268 11L273 10L266 10L257 10L252 9L249 8L246 7L246 6L250 5L253 5L258 5L263 4L266 4L269 5L271 3L275 3L280 2L288 2L290 3L298 2L304 2L310 2ZM425 1L442 4L437 5L426 5L411 5L413 5L423 5L431 6L436 5L439 6L436 8L443 7L456 6L465 6L466 8L455 10L453 10L444 11L451 11L448 13L445 15L445 18L449 19L444 20L440 20L445 22L446 24L443 25L446 27L440 27L443 28L442 29L438 30L435 30L438 32L438 33L433 32L431 32L435 33L439 35L440 37L435 38L432 37L429 35L430 37L427 38L434 38L438 39L430 41L423 43L415 44L412 44L409 45L405 48L399 50L397 50L393 51L389 52L387 53L387 55L386 57L381 59L382 61L381 64L380 66L376 67L371 64L366 64L363 63L361 60L357 57L355 55L355 52L351 50L352 48L350 47L353 43L357 42L358 41L359 39L356 40L354 40L352 41L348 40L348 38L349 37L352 37L357 37L352 36L350 35L347 35L345 34L348 32L346 31L344 29L341 26L337 25L337 24L330 22L324 22L316 22L310 22L306 21L302 19L309 19L315 18L303 18L296 17L297 15L307 14L317 13L319 12L311 11L313 10L323 8L327 7L326 6L333 5L341 5L350 5L353 6L360 4L367 5L371 6L376 6L370 5L370 4L379 2L389 2L393 1L403 1L425 1Z";
/* =========================================================
   6. ENGINE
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
  const icons = ["🎊", "⭐", "🎉", "✨", "🌟", "🟡", "💜"];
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
const STORE = "speakeasy-newyear-countdown-v1";
let state = { ex: {}, stars: {}, chimes: {}, plan: [], survey: {}, comments: "", name: "", av: "🙂", home: null, chap: 0, chapDone: {}, passport: {}, mute: false };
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
  if (!list.length && want === "en-nz") list = VOICES.filter(v => L(v) === "en-au");
  if (!list.length && want !== "en-us") list = VOICES.filter(v => L(v) === "en-gb");
  if (!list.length) list = VOICES.filter(v => L(v).startsWith("en"));
  const pref = want === "en-gb" ? /daniel|serena|kate|arthur|google uk|libby|sonia|ryan|martha/i : want === "en-au" ? /karen|lee|natasha|william|catherine|annette|australia/i : /samantha|alex|allison|ava|google us|aria|jenny|guy|zira|david/i;
  return list.find(v => pref.test(v.name)) || list[0] || null;
}
function speak(text, opts = {}) {
  if (!("speechSynthesis" in window)) { toast("Audio is not available on this browser."); if (opts.onend) setTimeout(opts.onend, 800); return; }
  const clean = stripTags(text).replace(/[\u{1F000}-\u{1FFFF}\u{2600}-\u{27BF}\u{FE0F}]/gu, "").replace(/\s+/g, " ").trim();
  if (!opts.queue) speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(clean);
  const lang = $("#accentSel").value;
  u.lang = lang;
  const v = pickVoice(lang);
  if (v) { u.voice = v; u.lang = v.lang.replace("_", "-"); }
  else if (VOICES.length) { toast("🔊 Please install an English voice on this device to hear the audio."); if (opts.onend) setTimeout(opts.onend, 1200); return; }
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
$("#muteToggle").addEventListener("change", () => { state.mute = !$("#muteToggle").checked; save(); });
const ACCENTS = { "en-US": "American", "en-GB": "British", "en-AU": "Australian", "en-NZ": "New Zealand", "en-ZA": "South African" };
function hasVoice(lang) { loadVoices(); return VOICES.some(v => (v.lang || "").replace("_", "-").toLowerCase() === lang.toLowerCase()); }
$("#accentSel").addEventListener("change", () => { const v = $("#accentSel").value; toast(hasVoice(v) ? "🔊 " + ACCENTS[v] + " accent selected" : "🔊 No " + ACCENTS[v] + " voice on this device: you will hear another English voice."); });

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
  const pct = Math.min(100, Math.round((done + played + chaptersDoneCount()) / (TOTAL_EX + GAMES.length + LIVE_GAMES.length + NCH) * 100));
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
    b.appendChild(el("span", { class: "b-av" }, (AVATARS[who] || "🙂")));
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
    <label>When<input id="bWhen" value="on New Year's Eve"></label>
    <label class="bf-inv">Time<input id="bTime" value="8 pm"></label>
    <label class="bf-inv">Who is coming<input id="bWho" value="My parents and my sister"></label>
    <label class="bf-thanks">Food you enjoyed<input id="bFood" value="pavlova"></label>
    <label class="bf-thanks">Favourite moment<input id="bMoment" value="the countdown on the balcony"></label>
    <label class="bf-thanks">Next time<input id="bGift" value="you must come to my place"></label>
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
      thanks: `Dear ${v("bTo")},\n\nThank you so much for having me ${v("bWhen")}. I had a wonderful time!\n\nThe ${v("bFood")} was absolutely delicious, and my favourite moment was ${v("bMoment")}.\n\nNext time, ${v("bGift")}!\n\nWishing you a happy and healthy New Year.\n\nWith love,\n${v("bFrom")}`,
      inv: `Dear ${v("bTo")},\n\nI'm having a party ${v("bWhen")}, and I would love you to come!\n\nIt starts at ${v("bTime")}, at my place. ${v("bWho")} will be there too.\n\nYou don't have to bring anything, just your dancing shoes! Could you let me know by December 20th?\n\nSee you soon,\n${v("bFrom")}`,
      yes: `Dear ${v("bTo")},\n\nThank you so much for your invitation. I'd love to come ${v("bWhen")}!\n\nWhat time should I arrive? Can I bring anything? A dessert, maybe? I can also come early to help you.\n\nSee you soon,\n${v("bFrom")}`,
      no: `Dear ${v("bTo")},\n\nThank you so much for thinking of me. I'm afraid I can't come ${v("bWhen")}: ${v("bReason")}.\n\nI'm really sorry! Shall we meet in January instead?\n\nHave a wonderful party, and Happy New Year!\n${v("bFrom")}`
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
      const dl = el("a", { class: "btn ghost small", href: url, download: `my-new-year-recording-${recCount}.${ext}` }, "⬇️ Download");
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
function miniGameBox(title, instr) {
  const b = el("div", { class: "mini-game" }, `<div class="mg-head"><span class="mg-badge">🎮 Mini-game</span><h4>${title}</h4></div><p class="ex-instr">${instr}</p>`);
  return b;
}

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
   7. SCENES: flags, skylines, fireworks, clocks
   ========================================================= */
const FLAG_SVG = {
  us: `<rect width="30" height="20" fill="#fff"/><path d="M0 1.5h30M0 4.6h30M0 7.7h30M0 10.8h30M0 13.9h30M0 17h30" stroke="#b22234" stroke-width="1.55"/><rect width="13" height="10.8" fill="#3c3b6e"/><g fill="#fff"><circle cx="2.5" cy="2.5" r=".8"/><circle cx="6.5" cy="2.5" r=".8"/><circle cx="10.5" cy="2.5" r=".8"/><circle cx="4.5" cy="5.4" r=".8"/><circle cx="8.5" cy="5.4" r=".8"/><circle cx="2.5" cy="8.3" r=".8"/><circle cx="6.5" cy="8.3" r=".8"/><circle cx="10.5" cy="8.3" r=".8"/></g>`,
  uk: `<rect width="30" height="20" fill="#fff"/><path d="M15 0v20M0 10h30" stroke="#ce1124" stroke-width="4"/>`,
  sc: `<rect width="30" height="20" fill="#005eb8"/><path d="M0 0l30 20M30 0L0 20" stroke="#fff" stroke-width="4"/>`,
  au: `<rect width="30" height="20" fill="#012169"/><path d="M0 0l15 10M15 0L0 10" stroke="#fff" stroke-width="2"/><path d="M7.5 0v10M0 5h15" stroke="#fff" stroke-width="3.4"/><path d="M7.5 0v10M0 5h15" stroke="#e4002b" stroke-width="2"/><g fill="#fff"><circle cx="7.5" cy="15" r="2"/><circle cx="22.5" cy="3.5" r="1.1"/><circle cx="19" cy="9" r="1.1"/><circle cx="26" cy="8" r="1.1"/><circle cx="22.5" cy="16" r="1.1"/><circle cx="24.3" cy="11" r=".7"/></g>`,
  nz: `<rect width="30" height="20" fill="#012169"/><path d="M0 0l15 10M15 0L0 10" stroke="#fff" stroke-width="2"/><path d="M7.5 0v10M0 5h15" stroke="#fff" stroke-width="3.4"/><path d="M7.5 0v10M0 5h15" stroke="#e4002b" stroke-width="2"/><g fill="#e4002b" stroke="#fff" stroke-width=".6"><circle cx="22.5" cy="4" r="1.4"/><circle cx="19" cy="9" r="1.3"/><circle cx="26" cy="8" r="1.2"/><circle cx="22.5" cy="16" r="1.6"/></g>`,
  za: `<rect width="30" height="10" fill="#e03c31"/><rect y="10" width="30" height="10" fill="#001489"/><path d="M0 0l15 10L0 20M13 10h17" fill="none" stroke="#fff" stroke-width="6.6"/><path d="M0 2l12 8L0 18z" fill="#000" stroke="#ffb81c" stroke-width="2"/><path d="M-1 -1l15 11L-1 21M13 10h17" fill="none" stroke="#007749" stroke-width="4"/>`
};
CITY_ORDER.forEach(k => { CITIES[k].flag = `<svg class="flag" viewBox="0 0 30 20" role="img" aria-label="${CITIES[k].country}">${FLAG_SVG[k]}</svg>`; });

const SKY = {
  night: ["#070720", "#1b1650", "#4a2a7a"], dusk: ["#2b1c5c", "#a0416f", "#f7a65a"],
  day: ["#58b4ea", "#a9dcf5", "#e6f6fd"], winterday: ["#8fa9c4", "#c4d3e2", "#edf2f7"]
};
let sceneId = 0;
function citySVG(key, mode = "night", cls = "") {
  const id = "sc" + (++sceneId), day = mode === "day";
  const winter = CITIES[key].season === "winter";
  const sky = SKY[day && winter ? "winterday" : mode];
  const C = day ? { far: "#93a5bd", mid: "#6f83a0", near: "#4f6283", win: "#dbe8f5", water: winter ? "#7f97ad" : "#2f9fd0" } : mode === "dusk" ? { far: "#6b3a72", mid: "#4a2a62", near: "#2c1b4b", win: "#ffd98a", water: "#5a3270" } : { far: "#2a2560", mid: "#1d1a4a", near: "#12103a", win: "#ffd36b", water: "#141245" };
  const W = `url(#${id}w)`;
  const b = (x, w, h, c = C.mid, base = 345) => `<rect x="${x}" y="${base - h}" width="${w}" height="${h}" fill="${c}"/><rect x="${x + 3}" y="${base - h + 5}" width="${w - 6}" height="${h - 8}" fill="${W}"/>`;
  const boats = `<g fill="${day ? "#fff" : "#8c86c9"}"><path d="M90 366h34l-6 8H97zM106 340v24H90z"/><path d="M640 372h40l-7 9h-26zM660 340v30h-20z"/></g>`;
  let art = "", water = true;
  if (key === "nz") art = `<path d="M430 345Q560 292 620 286T800 345z" fill="${C.far}"/>${b(40, 46, 90)}${b(92, 38, 130)}${b(136, 50, 105, C.near)}${b(196, 40, 150)}${b(242, 52, 118, C.near)}${b(302, 42, 165)}${b(440, 44, 140)}${b(490, 52, 100, C.near)}${b(548, 40, 70)}
    <polygon points="388,345 404,345 399,140 393,140" fill="${day ? "#dfe6ee" : "#cfc8ff"}"/><polygon points="374,150 418,150 408,124 384,124" fill="${day ? "#b9c6d6" : "#ff5fa8"}"/><rect x="380" y="116" width="32" height="8" rx="3" fill="${day ? "#dfe6ee" : "#ffd36b"}"/><rect x="393" y="70" width="6" height="48" fill="${day ? "#dfe6ee" : "#cfc8ff"}"/><rect x="395" y="34" width="2.5" height="40" fill="${day ? "#8b98a8" : "#fff"}"/>`;
  if (key === "au") {
    let hang = ""; for (let x = 130; x <= 470; x += 20) { const y = 150 + Math.pow((x - 300) / 210, 2) * 160; if (y < 285) hang += `M${x} ${y.toFixed(0)}V288`; }
    const br = day ? "#5b6875" : "#8f86d8";
    art = `${b(0, 40, 80, C.far)}${b(560, 40, 130, C.far)}${b(610, 36, 170, C.far)}${b(655, 44, 145, C.far)}${b(706, 36, 185, C.far)}${b(750, 50, 120, C.far)}
    <path d="M88 312Q300 -10 512 312" fill="none" stroke="${br}" stroke-width="9"/><path d="M100 330Q300 50 500 330" fill="none" stroke="${br}" stroke-width="5"/><path d="${hang}" stroke="${br}" stroke-width="2.5"/><rect x="20" y="284" width="560" height="9" fill="${br}"/>
    <g fill="${day ? "#d8c7a5" : "#b7a6e8"}"><rect x="78" y="232" width="24" height="113"/><rect x="498" y="232" width="24" height="113"/></g>
    <g fill="${day ? "#fff" : "#f4efff"}" stroke="${day ? "#c4d0dc" : "#9d92dd"}" stroke-width="1.5"><path d="M600 345Q596 286 640 262Q650 312 636 345z"/><path d="M628 345Q628 270 682 244Q692 304 668 345z"/><path d="M664 345Q672 288 716 268Q722 316 702 345z"/><path d="M706 345Q712 306 742 294Q748 324 734 345z"/></g><rect x="586" y="342" width="170" height="10" fill="${day ? "#c7a98a" : "#5b4e9e"}"/>`;
  }
  if (key === "za") {
    let caps = ""; for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; caps += `<circle cx="${(620 + 44 * Math.cos(a)).toFixed(0)}" cy="${(290 + 44 * Math.sin(a)).toFixed(0)}" r="5" fill="${["#ff5fa8", "#ffd36b", "#6fd3ff"][i % 3]}"/>`; }
    art = `<path d="M0 345L30 300L70 262L96 190L116 176L250 172L420 175L540 172L560 186L590 246L640 276L690 230L712 214L734 232L770 292L800 306V345z" fill="${day ? "#7f8f7b" : mode === "dusk" ? "#5b2f66" : "#28235c"}"/><path d="M96 190L116 176L250 172L420 175L540 172L560 186L552 214L500 196L440 222L390 196L330 224L280 198L210 224L160 198L118 222z" fill="${day ? "#9fae98" : mode === "dusk" ? "#7a3d74" : "#342e74"}"/>
    ${b(20, 40, 46)}${b(64, 34, 64, C.near)}${b(104, 46, 50)}${b(210, 60, 44, C.near)}${b(276, 44, 60)}${b(326, 60, 40)}${b(392, 44, 58, C.near)}${b(700, 44, 52, C.near)}${b(750, 50, 40)}
    <g><polygon points="462,345 508,345 502,250 468,250" fill="#c8382e"/><polygon points="464,250 506,250 485,218" fill="${day ? "#7a4a3a" : "#f2e6d0"}"/><circle cx="485" cy="272" r="10" fill="#fff"/><path d="M485 272V265M485 272L490 275" stroke="#222" stroke-width="2"/></g>
    <g fill="none" stroke="${day ? "#fff" : "#cfc8ff"}" stroke-width="3"><circle cx="620" cy="290" r="44"/><path d="M620 290L596 345M620 290L644 345M576 290H664M620 246V334M589 259L651 321M651 259L589 321" stroke-width="1.6"/></g>${caps}`;
  }
  if (key === "sc") {
    water = false; const st = day ? "#8d8478" : mode === "dusk" ? "#8a5a86" : "#7a6cc9", ro = day ? "#5e5a52" : "#3a3180";
    const ten = (x, w, h) => `<polygon points="${x},${345 - h} ${x + w / 2},${345 - h - 26} ${x + w},${345 - h}" fill="${ro}"/>${b(x, w, h, day ? "#a79a86" : C.near)}`;
    art = `<path d="M0 345Q90 262 200 300T330 345z" fill="${day ? "#8aa07a" : "#1f1b4f"}"/><path d="M230 345L262 282L278 226L320 210L540 206L578 232L600 280L640 345z" fill="${day ? "#77705f" : "#332b78"}"/>
    <g fill="${st}"><rect x="290" y="168" width="70" height="46"/><rect x="350" y="142" width="46" height="70"/><rect x="396" y="158" width="86" height="52"/><rect x="482" y="176" width="70" height="36"/><path d="M290 168v-8h9v8h9v-8h9v8h9v-8h9v8h9v-8h9v8zM350 142v-8h8v8h8v-8h8v8h8v-8h8v8zM482 176v-8h9v8h9v-8h9v8h9v-8h9v8h9v-8h9v8z"/><polygon points="396,158 439,132 482,158"/></g><rect x="294" y="174" width="250" height="34" fill="${W}"/><path d="M373 134V96" stroke="${day ? "#555" : "#fff"}" stroke-width="2"/><path d="M373 97h26v16h-26z" fill="#005eb8"/><path d="M373 97l26 16M399 97l-26 16" stroke="#fff" stroke-width="2.6"/>
    ${ten(0, 62, 78)}${ten(62, 54, 104)}${ten(116, 60, 70)}${ten(640, 56, 96)}${ten(744, 56, 82)}<rect x="700" y="196" width="40" height="149" fill="${day ? "#998b74" : "#2f2869"}"/><polygon points="698,196 742,196 720,150" fill="${ro}"/><circle cx="720" cy="220" r="13" fill="#ffe9ad"/><path d="M720 220V211M720 220L726 223" stroke="#222" stroke-width="2"/><rect y="345" width="800" height="75" fill="${day ? "#eef3f7" : "#2e2a68"}"/><ellipse cx="210" cy="352" rx="260" ry="14" fill="${day ? "#fff" : "#4b459a"}"/><ellipse cx="640" cy="356" rx="230" ry="14" fill="${day ? "#fff" : "#4b459a"}"/>`;
  }
  if (key === "uk") {
    let sp = "", cap = ""; for (let i = 0; i < 24; i++) { const a = i * Math.PI / 12, x = 560 + 108 * Math.cos(a), y = 214 + 108 * Math.sin(a); if (i % 2 === 0) sp += `M560 214L${x.toFixed(0)} ${y.toFixed(0)}`; cap += `<ellipse cx="${(560 + 114 * Math.cos(a)).toFixed(0)}" cy="${(214 + 114 * Math.sin(a)).toFixed(0)}" rx="5.5" ry="4" fill="${day ? "#eef4fa" : "#ff7fc0"}"/>`; }
    const go = day ? "#c9a86a" : "#a98a4e";
    let spikes = ""; for (let x = 236; x < 430; x += 18) spikes += `<polygon points="${x},286 ${x + 4},266 ${x + 8},286" fill="${go}"/>`;
    art = `${b(0, 50, 70, C.far)}${b(56, 60, 95, C.far)}${b(690, 50, 110, C.far)}${b(746, 54, 76, C.far)}
    <rect x="232" y="286" width="204" height="59" fill="${go}"/><rect x="236" y="292" width="196" height="46" fill="${W}"/>${spikes}<rect x="414" y="236" width="30" height="109" fill="${go}"/>
    <rect x="162" y="150" width="50" height="195" fill="${go}"/><path d="M172 212v130M182 212v130M192 212v130M202 212v130" stroke="${day ? "#a5854b" : "#7c6236"}" stroke-width="2"/><rect x="157" y="142" width="60" height="62" fill="${day ? "#dcbd80" : "#c6a35c"}"/><polygon points="157,142 217,142 187,66" fill="${day ? "#5d6b6a" : "#3b3a74"}"/><path d="M187 66V48" stroke="${go}" stroke-width="3"/>
    <circle cx="187" cy="173" r="24" fill="#fffbe8" stroke="#2a2a2a" stroke-width="2.5"/><path d="M187 173V154" stroke="#111" stroke-width="3" stroke-linecap="round"/><path d="M187 173L184 160" stroke="#111" stroke-width="4" stroke-linecap="round"/>
    <path d="${sp}" stroke="${day ? "#fff" : "#6a62c4"}" stroke-width="1.3"/><circle cx="560" cy="214" r="108" fill="none" stroke="${day ? "#fff" : "#ff5fa8"}" stroke-width="4.5"/>${cap}<path d="M560 214L512 345M560 214L608 345" stroke="${day ? "#fff" : "#cfc8ff"}" stroke-width="6"/>`;
  }
  if (key === "us") {
    water = false;
    const ad = (x, y, w, h, c, t) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${c}"/><text x="${x + w / 2}" y="${y + h / 2 + 6}" text-anchor="middle" font-size="${Math.min(20, w / t.length * 1.5)}" font-weight="800" fill="#fff" font-family="Josefin Sans,sans-serif">${t}</text>`;
    art = `${b(0, 90, 300, C.near)}${b(96, 70, 250)}${b(172, 66, 200, C.near)}${b(246, 60, 235, C.far)}${b(490, 60, 220, C.far)}${b(556, 70, 190, C.near)}${b(632, 72, 265)}${b(710, 90, 310, C.near)}
    ${ad(12, 120, 66, 90, "#e0327c", "SHOW")}${ad(104, 170, 54, 60, "#1d9bd1", "PIZZA")}${ad(180, 210, 50, 74, "#f0912c", "JAZZ")}${ad(564, 214, 54, 70, "#7b4be0", "MUSIC")}${ad(640, 150, 56, 84, "#1aa57a", "DANCE")}${ad(722, 100, 68, 104, "#d9343f", "TAXI")}
    <rect x="360" y="128" width="80" height="217" fill="${day ? "#8ea2bc" : "#2b2670"}"/>${ad(366, 136, 68, 46, "#ff5fa8", "HAPPY")}${ad(366, 188, 68, 46, "#e0aa3e", "NEW")}${ad(366, 240, 68, 46, "#1d9bd1", "YEAR")}<rect x="366" y="292" width="68" height="36" fill="#fff"/><text x="400" y="318" text-anchor="middle" font-size="25" font-weight="800" fill="#c21d6a" font-family="Josefin Sans,sans-serif">${YEAR}</text>
    <rect x="398" y="14" width="4" height="114" fill="${day ? "#667" : "#fff"}"/><g class="ball"><circle cx="400" cy="32" r="16" fill="url(#${id}b)"/><path d="M386 25L414 25M384 33H416M387 41H413M400 16V48M391 19L396 46M409 19L404 46" stroke="#fff" stroke-width=".9" opacity=".8"/></g>
    <rect y="345" width="800" height="75" fill="${day ? "#9aa3ad" : "#17143f"}"/><g fill="#ffc72c"><path d="M250 366h70l8 16h-88zM264 352h40l12 14h-62z"/><circle cx="256" cy="384" r="7" fill="#111"/><circle cx="312" cy="384" r="7" fill="#111"/></g>`;
  }
  const star = mode === "day" ? "" : Array.from({ length: 46 }, (_, i) => `<circle cx="${(i * 173) % 800}" cy="${(i * 97) % 190}" r="${i % 5 ? 0.9 : 1.7}" fill="#fff" opacity="${mode === "dusk" ? 0.4 : 0.35 + (i % 4) * 0.18}"/>`).join("");
  const sun = mode === "day" ? `<circle cx="690" cy="66" r="${winter ? 24 : 34}" fill="${winter ? "#fff7dc" : "#ffd84d"}"/>` : mode === "dusk" ? `<circle cx="650" cy="300" r="42" fill="#ffcf6b" opacity=".9"/>` : `<path d="M716 50a24 24 0 1 0 22 34a19 19 0 1 1 -22 -34z" fill="#fff3c4"/>`;
  const wat = water ? `<rect y="345" width="800" height="75" fill="${C.water}"/><path d="M20 362h90M180 374h120M360 360h80M520 378h140M700 364h70M60 396h110M300 402h150M560 400h90" stroke="${day ? "#fff" : "#ff8ac4"}" stroke-width="2" opacity=".35"/>${boats}` : "";
  return `<svg class="city-svg ${cls}" viewBox="0 0 800 420" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><linearGradient id="${id}s" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="${sky[0]}"/><stop offset=".6" stop-color="${sky[1]}"/><stop offset="1" stop-color="${sky[2]}"/></linearGradient><pattern id="${id}w" width="11" height="15" patternUnits="userSpaceOnUse"><rect x="3" y="4" width="4" height="6" fill="${C.win}" opacity="${day ? .55 : .75}"/></pattern><radialGradient id="${id}b"><stop offset="0" stop-color="#fff"/><stop offset=".45" stop-color="#ffd0f0"/><stop offset="1" stop-color="#7b6bff"/></radialGradient></defs><rect width="800" height="420" fill="url(#${id}s)"/>${star}${sun}${art}${wat}</svg>`;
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
  if (s <= 0) return `🎉 It's ${y}!`;
  const d = Math.floor(s / 86400); s %= 86400; const p = n => String(n).padStart(2, "0");
  return `${d ? d + (d === 1 ? " day " : " days ") : ""}${p(Math.floor(s / 3600))}:${p(Math.floor(s % 3600 / 60))}:${p(s % 60)}`;
}
setInterval(() => $$("[data-tz]").forEach(e => { if (e.offsetParent) e.textContent = countdownText(e.dataset.tz); }), 1000);

/* ---------- a text at two levels: read, listen, hide ---------- */
function levelText(models, opts = {}) {
  const w = el("div", { class: "level-text" + (opts.closed ? " closed" : "") });
  const bar = el("div", { class: "level-tabs" }), txt = el("div", { class: "lt-body" }); let cur = "A2";
  ["A2", "B1"].forEach(lv => {
    const b = el("button", { class: "level-tab" + (lv === "A2" ? " active" : ""), type: "button" }, lv === "A2" ? "🟢 A2" : "🔵 B1");
    b.addEventListener("click", () => { cur = lv; $$(".level-tab", bar).forEach(x => x.classList.toggle("active", x === b)); txt.textContent = models[lv]; if (opts.onlevel) opts.onlevel(lv); });
    bar.appendChild(b);
  });
  txt.textContent = models.A2;
  bar.append(el("button", { class: "btn small", type: "button", onclick: () => speak(models[cur]) }, "🔊 Read it to me"),
    el("button", { class: "btn ghost small", type: "button", onclick: () => speechSynthesis && speechSynthesis.cancel() }, "⏹ Stop"));
  const hide = el("button", { class: "btn ghost small", type: "button" }, opts.closed ? "👀 Show the text" : "🙈 Hide the text");
  hide.addEventListener("click", () => { w.classList.toggle("closed"); hide.textContent = w.classList.contains("closed") ? "👀 Show the text" : "🙈 Hide the text"; });
  bar.appendChild(hide); w.append(bar, txt); return w;
}
function yourTurn(i) {
  const t = YOUR_TURN[i];
  const c = el("div", { class: "your-turn" }, `<div class="mg-head"><span class="mg-badge talk">🎤 Your turn</span><h4>${t.q}</h4></div>`);
  $(".mg-head", c).appendChild(sayBtn(t.q));
  const ta = el("textarea", { rows: 3, placeholder: "Say it aloud, or write your answer here…", "aria-label": "Your answer" });
  const m = levelText(t); m.classList.add("hidden");
  const b = el("button", { class: "btn small gold", type: "button" }, "👀 Show model answers (A2 and B1)");
  b.addEventListener("click", () => { m.classList.toggle("hidden"); b.textContent = m.classList.contains("hidden") ? "👀 Show model answers (A2 and B1)" : "🙈 Hide the model answers"; });
  const row = el("div", { class: "btn-row" }); row.append(b, el("button", { class: "btn ghost small", type: "button", onclick: () => ta.value.trim() ? speak(ta.value) : toast("Write something first!") }, "🔊 Listen to my text"), el("button", { class: "btn ghost small", type: "button", onclick: () => { openTab("speak"); $$(".sub-tab").find(x => x.dataset.sub === "discuss").click(); setTimeout(() => $("#recorder").scrollIntoView({ behavior: "smooth", block: "center" }), 400); } }, "🎙️ Record myself"));
  c.append(ta, row, m); return c;
}
/* a small sorting game with 2 or 3 buttons */
function sortGame(title, instr, items, buttons, onDone) {
  const mg = miniGameBox(title, instr), list = shuffle(items); let k = 0, good = 0;
  const q = el("div", { class: "mg-q" }), fb = el("div", { class: "fb" }), row = el("div", { class: "btn-row" });
  const next = () => { if (k >= list.length) { q.innerHTML = `🎉 ${good}/${list.length}! ${good >= list.length - 2 ? "Brilliant!" : "Good try!"}`; row.innerHTML = ""; row.appendChild(el("button", { class: "btn ghost small", onclick: () => { mg.replaceWith(sortGame(title, instr, items, buttons, onDone)); } }, "↺ Play again")); fb.textContent = ""; onDone && onDone(); return; } q.innerHTML = `<span class="pill">${k + 1}/${list.length}</span> <span>${list[k][0]}</span>`; q.appendChild(sayBtn(list[k][0])); };
  buttons.forEach(([v, label, cls]) => row.appendChild(el("button", { class: "btn " + (cls || ""), onclick: () => { const ok = list[k][1] === v; ok ? (good++, SFX.ok()) : SFX.no(); fb.className = "fb " + (ok ? "ok" : "no"); fb.innerHTML = (ok ? "✅ Yes! " : `❌ No: ${buttons.find(b => b[0] === list[k][1])[1]}. `) + (list[k][2] ? "💡 " + list[k][2] : ""); k++; next(); } }, label)));
  mg.append(q, row, fb); next(); return mg;
}
/* =========================================================
   7b. THE EXPERIENCE: 6 cities x 11 chapters
   ========================================================= */
const YOU = () => (state.name || "").trim() || "Camille";
function curHome() { return CITIES[state.home] || null; }
function chapDoneKey(i) { return state.home + "-" + i; }
function markChapter(i, msg) {
  const first = !state.chapDone[chapDoneKey(i)];
  state.chapDone[chapDoneKey(i)] = true; save();
  if (first) { SFX.win(); confetti(25); toast(msg || "🏅 New stamp in your passport!"); }
  renderChapterNav();
}
function chaptersDoneCount() { return new Set(Object.keys(state.chapDone || {}).map(k => k.split("-")[1])).size; }
function some(n) { return /^(an?|the) /.test(n) ? n : "some " + n; }
function goChapter(i) { state.chap = i; save(); renderChapterNav(); renderChapter(); $("#expArea").scrollIntoView({ behavior: "smooth" }); }

function renderExperience() {
  const p = $("#homePicker"); p.innerHTML = "";
  CITY_ORDER.forEach((k, n) => {
    const h = CITIES[k], done = CHAPTERS.filter((c, i) => state.chapDone[k + "-" + i]).length;
    const c = el("button", { class: "pass", type: "button", "aria-label": "Fly to " + h.city });
    c.innerHTML = `<div class="pass-view">${citySVG(k, "night")}<span class="pass-n">${n + 1}</span></div>
      <div class="pass-info"><div class="pass-top"><span class="pass-code">${h.code}</span><div><h3>${h.flag} ${h.city}</h3><small>${h.country}</small></div></div>
      <p>${h.tag}</p><div class="pass-row"><span><small>Season</small>${h.season === "summer" ? "☀️ summer" : "❄️ winter"}</span><span><small>Your hosts</small>${h.host.name} &amp; ${h.partner.name}</span></div>
      <div class="pass-clock"><small>Time until midnight there</small><b data-tz="${h.tz}">${countdownText(h.tz)}</b></div>
      <span class="btn gold">✈️ ${done ? `Go back · ${done}/${NCH}` : "Fly there"}</span></div>`;
    c.addEventListener("click", () => enterHome(k, c)); p.appendChild(c);
  });
  const showPick = !state.home;
  $("#expArea").classList.toggle("hidden", showPick); $("#homePicker").classList.toggle("hidden", !showPick); $("#pickerIntro").classList.toggle("hidden", !showPick);
  if (!showPick) showHome();
}
(function traveller() {
  const n = $("#travName"), row = $("#travAv"); n.value = state.name || "";
  n.addEventListener("input", () => { state.name = n.value; $("#learnerName").value = n.value; save(); });
  ["🙂", "👩🏻", "👩🏽", "👩🏿", "👱🏼‍♀️", "👨🏻", "👨🏽", "👨🏿", "🧔🏼", "👵🏻", "👴🏻"].forEach(a => { const b = el("button", { type: "button", class: "av-pick" + (state.av === a ? " on" : ""), "aria-label": "Choose this avatar" }, a); b.addEventListener("click", () => { state.av = a; save(); $$(".av-pick", row).forEach(x => x.classList.toggle("on", x === b)); }); row.appendChild(b); });
})();
function enterHome(key, card) {
  SFX.whoosh(); card.classList.add("boarding");
  const h = CITIES[key]; if (hasVoice(h.lang)) $("#accentSel").value = h.lang;
  setTimeout(() => { state.home = key; state.chap = 0; save(); showHome(); $("#panel-experience").scrollIntoView({ behavior: "smooth" }); }, 700);
}
function leaveHome() { speechSynthesis && speechSynthesis.cancel(); state.home = null; save(); renderExperience(); $("#panel-experience").scrollIntoView({ behavior: "smooth" }); }
function showHome() {
  const h = curHome();
  $("#homePicker").classList.add("hidden"); $("#pickerIntro").classList.add("hidden"); $("#expArea").classList.remove("hidden");
  const t = $("#expTop"); t.innerHTML = "";
  t.append(el("div", { class: "exp-family" }, `<span class="ef-flag">${h.flag}</span><div><b>${h.city}, ${h.country}</b><small>${h.family}: ${h.host.av} ${h.host.name} · ${h.partner.av} ${h.partner.name} · ${h.kid.av} ${h.kid.name} · ${h.elder.av} ${h.elder.name}</small></div>`), el("button", { class: "btn ghost small", onclick: leaveHome }, "✈️ Fly to another city"));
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
let stageRun = 0; /* changes with every chapter: stops old timers */
function renderChapter() {
  speechSynthesis && speechSynthesis.cancel(); playing = false; stageRun++;
  const h = curHome(), i = Math.min(state.chap || 0, NCH - 1), s = $("#chapterStage"), c = CHAPTERS[i];
  s.innerHTML = "";
  s.appendChild(el("div", { class: "chap-head" }, `<span class="ch-num">${i + 1} / ${NCH}</span><h3>${c.icon} ${c.title}</h3>`));
  const body = el("div", { class: "chap-body" }); s.appendChild(body);
  CH[i](h, body, i);
  s.append(yourTurn(i));
  const d = el("details", { class: "key-phrases" }, "<summary>🗣️ Key phrases for this chapter</summary>"), ul = el("ul", { class: "phr-list" });
  KEY_PHRASES[i].forEach(p => { const li = el("li"); li.appendChild(sayBtn(p[0])); li.appendChild(el("div", {}, `<b>${p[0]}</b><span class="fr">${p[1]}</span>`)); ul.appendChild(li); });
  d.appendChild(ul); s.appendChild(d);
  const nav = el("div", { class: "btn-row chap-nav-foot" });
  if (i > 0) nav.appendChild(el("button", { class: "btn ghost", onclick: () => goChapter(i - 1) }, "◀ " + CHAPTERS[i - 1].title));
  if (i < NCH - 1) nav.appendChild(el("button", { class: "btn gold", onclick: () => goChapter(i + 1) }, CHAPTERS[i + 1].title + " ▶"));
  s.appendChild(nav);
}
const lead = (en, fr) => { const d = el("div", { class: "lead-wrap" }, `<p class="lead">${en}</p>${fr ? `<p class="fr">${fr}</p>` : ""}`); $(".lead", d).prepend(sayBtn(en), " "); return d; };
function bubble(p, t, say = true, opts) { let b = $(".p-bubble", p); if (!b) { b = el("div", { class: "p-bubble" }); p.appendChild(b); } b.textContent = t; b.onclick = () => speak(t, opts); if (say) speak(t, opts); }

const IN_FR = { nz: "à Auckland", au: "à Sydney", za: "au Cap", sc: "à Édimbourg", uk: "à Londres", us: "à New York" };
const CH = [];

/* ---------- 1. The invitation: write, send, react, answer ---------- */
function inviteText(h, m) {
  const i = h.inv, who = YOU(), g = `${h.host.name} and ${h.partner.name}`;
  if (m === "post") return `Dear ${who},\n\nWe're hosting ${i.event} this year, and we would love you to come!\n\nIt's on December 31st at ${i.time}, at ${i.place}. ${i.extra}\n\nPlease RSVP by December 20th.\n\nLots of love,\n${g}`;
  if (m === "email") return `Subject: ${i.event.replace(/^an? /, "")}, December 31st\n\nHi ${who},\n\nHow are you? We're hosting ${i.event} this year. Would you like to join us?\n\nWhen: December 31st at ${i.time}\nWhere: ${i.place}\n\n${i.extra}\n\nCould you let me know by December 20th?\n\nBest wishes,\n${h.host.name}`;
  if (m === "sms") return `Hi ${who}! Any plans for NYE? ${i.short} Dec 31st, ${i.time}, at ours. Can you come? Let me know! ${h.host.name} xx`;
  if (m === "whatsapp") return `Hey ${who}! 👋\n${i.short}\n📅 31st December\n🕗 ${i.time}\n📍 ${i.place}\nSay yes!! 🙏😄`;
  return `${h.host.name} invited you to an event:\n${i.short}\n📅 December 31, ${i.time}\n📍 ${i.place}\n✅ Going   🤔 Maybe   ❌ Can't go`;
}
const REPLIES = {
  yes: { b: "😀 Accept", face: "🥰", host: "Yes! That's wonderful news! I can't wait to see you!", A2: "Hi {h},\nThank you for the invitation! Yes, I'd love to come.\nWhat can I bring?\nSee you on the 31st!\n{me}", B1: "Hi {h},\nThank you so much for inviting me. I'd be delighted to come! It sounds like a perfect evening.\nIs there anything I can bring? And would you like me to come a little early to help you set up?\nI'm really looking forward to it.\n{me}", r: ["That's great news!", "I'm so glad you can make it!", "Brilliant! See you then!"] },
  no: { b: "😔 Decline", face: "😢", host: "Oh, what a shame! We'll miss you. Let's meet in January!", A2: "Hi {h},\nThank you for the invitation. I'm sorry, but I can't come. I'm working on December 31st.\nHave a great party! Happy New Year!\n{me}", B1: "Hi {h},\nThank you so much for thinking of me. I'd love to come, but I'm afraid I'm working that night.\nI'm really disappointed! Could we meet for dinner in January instead? I'd love to hear all about the party.\nHave a wonderful evening, and Happy New Year to you all!\n{me}", r: ["Oh no, what a shame!", "Never mind. Another time!", "We'll miss you!"] },
  maybe: { b: "🤔 Not sure yet", face: "🙂", host: "No problem! Just tell me before the 20th, OK?", A2: "Hi {h},\nThank you for the invitation! I'm not sure yet. I have to ask my boss.\nCan I tell you on Friday?\n{me}", B1: "Hi {h},\nThanks so much for the invitation. I'd really like to come, but I'm waiting to hear about my holidays. Is it all right if I let you know by Friday?\nI'll keep my fingers crossed!\n{me}", r: ["No worries, take your time.", "Fingers crossed!", "Let me know when you can."] }
};
CH[0] = function (h, body, ci) {
  body.appendChild(el("div", { class: "welcome" }, `<b>${h.hello}</b> ${h.welcome}<span class="fr">${h.welcomeFr}</span>`));
  $(".welcome", body).prepend(sayBtn(h.hello + " " + h.welcome), " ");
  body.appendChild(lead(`It's the beginning of December. ${h.host.name} is thinking of you. Click the envelope to read your invitation, then decide how ${h.host.name} should send it.`, `C’est le début du mois de décembre. ${h.host.name} pense à vous. Cliquez sur l’enveloppe pour lire votre invitation, puis choisissez comment l’envoyer.`));
  let medium = "post", busy = false, sent = false;
  const stage = el("div", { class: "stage st-inv" }, citySVG(h.key, "dusk"));
  const hostP = person(h.host.av, h.host.name, `I'm inviting ${YOU()}!`, { cls: "pos-left" }), you = person(state.av || "🙂", YOU() + " (you)", "", { cls: "pos-right" });
  const env = el("div", { class: "envelope", role: "button", tabindex: "0", "aria-label": "Open the invitation" }, `<div class="env-back"></div><div class="env-card"><div class="env-text"></div></div><div class="env-front"></div><div class="env-flap"></div><div class="env-seal">🥂</div>`);
  stage.append(hostP, env, you); body.appendChild(stage);
  const text = $(".env-text", env), show = () => { text.innerHTML = glossify(inviteText(h, medium)).replace(/\n/g, "<br>"); bindGloss(text); }; show();
  const open = () => { if (!env.classList.contains("open")) { env.classList.add("open"); SFX.pop(); } };
  env.addEventListener("click", open); env.addEventListener("keydown", e => { if (e.key === "Enter") open(); });
  const tools = el("div", { class: "card inv-tools" });
  tools.append(el("h4", {}, `1. Read the invitation <span class="tiny">(click the <span class="gloss-demo">underlined words</span> for the French)</span>`));
  const rr = el("div", { class: "btn-row" }); rr.append(el("button", { class: "btn small", onclick: () => { open(); speak(inviteText(h, medium).replace("Subject:", "")); } }, "🔊 Read it to me"), el("button", { class: "btn ghost small", onclick: () => env.classList.toggle("open") }, "✉️ Open / close")); tools.appendChild(rr);
  tools.appendChild(el("h4", {}, "2. How do you want to send it?"));
  const mrow = el("div", { class: "medium-row" }), tip = el("p", { class: "medium-tip" }, "💡 " + MEDIUMS[0].tip);
  MEDIUMS.forEach(m => { const b = el("button", { class: "medium" + (m.id === medium ? " active" : ""), type: "button" }, `<span>${m.icon}</span>${m.name}`); b.addEventListener("click", () => { medium = m.id; $$(".medium", mrow).forEach(x => x.classList.toggle("active", x === b)); env.className = "envelope open fmt-" + m.id; show(); tip.textContent = "💡 " + m.tip; SFX.pop(); }); mrow.appendChild(b); });
  const send = el("button", { class: "btn red big" }, "📤 Send the invitation");
  const ans = el("div", { class: "hidden" }, `<h4>4. What do you answer?</h4>`), arow = el("div", { class: "btn-row" }), out = el("div", { class: "react-box" });
  const plane = () => MEDIUMS.find(x => x.id === medium).fly;
  send.addEventListener("click", () => {
    if (busy) return; busy = true; env.classList.remove("open"); bubble(hostP, "I hope you can come…", false);
    fly(stage, [14, 45], [80, 45], plane(), 1400, () => { busy = false; sent = true; you.classList.add("buzz"); SFX.bell(); bubble(you, medium === "post" ? "Oh! A letter for me!" : "Oh! A message for me!"); ans.classList.remove("hidden"); setTimeout(() => you.classList.remove("buzz"), 900); });
  });
  Object.keys(REPLIES).forEach((k, n) => {
    const R = REPLIES[k];
    arow.appendChild(el("button", { class: "btn " + ["", "red", "ghost"][n], onclick: () => {
      out.innerHTML = ""; const fill = t => t.replace("{h}", h.host.name).replace("{me}", YOU());
      const L = levelText({ A2: fill(R.A2), B1: fill(R.B1) }); L.prepend(el("b", {}, "Your reply: choose your level, read it, then send it."));
      const sendR = el("button", { class: "btn red" }, "📤 Send my reply");
      sendR.addEventListener("click", () => { if (busy) return; busy = true; stage.scrollIntoView({ behavior: "smooth", block: "center" }); fly(stage, [80, 45], [14, 45], plane(), 1300, () => { busy = false; $(".p-av", hostP).textContent = R.face; bubble(hostP, R.host); setTimeout(() => { if (hostP.isConnected) $(".p-av", hostP).textContent = h.host.av; }, 5000); }); });
      L.appendChild(sendR);
      const ph = el("div", { class: "react-phr" }, `<b>How ${h.host.name} can react</b>`); R.r.forEach(x => { const l = el("div", { class: "rule-ex" }); l.append(sayBtn(x), el("span", {}, x)); ph.appendChild(l); });
      out.append(L, ph); } }, R.b));
  });
  ans.append(arow, out);
  tools.append(mrow, tip, el("h4", {}, "3. Send it!"), send, ans); body.appendChild(tools);
  /* mini-game: find the details */
  const mg = miniGameBox("Invitation detective", "Look at the invitation again and find the information.");
  const others = f => shuffle(CITY_ORDER.filter(k => CITIES[k].inv[f] !== h.inv[f]).map(k => CITIES[k].inv[f])).filter((x, i, a) => a.indexOf(x) === i).slice(0, 2);
  const Q = [["What type of party is it?", [h.inv.event, ...others("event")]], ["What time does it start?", ["at " + h.inv.time, ...others("time").map(x => "at " + x)]], ["Where is it?", [h.inv.place, ...others("place")]], ["When do you have to answer?", ["by December 20th", "on December 31st", "after the party"]], ["'We would love you to come' means…", ["we really want you to come", "we are in love with you", "you have to come"]]];
  let n = 0; Q.forEach((q, i) => mg.appendChild(ITEM.mcq([q[0], q[1], "Open the envelope and read again."], i, ok => { ok ? SFX.ok() : SFX.no(); if (++n === Q.length) markChapter(ci); })));
  body.appendChild(mg);
};

/* ---------- 2. Offering to help: a phone chat ---------- */
CH[1] = function (h, body, ci) {
  const f = t => t.replace("{need}", h.need).replace("{bring}", h.bring).replace("{other}", h.other).replace("{help}", h.help);
  body.appendChild(lead(`You said yes! A good guest always offers to help. Chat with ${h.host.name}: choose the most natural answer. The other answers are typical French mistakes!`, `Vous avez dit oui ! Un bon invité propose toujours son aide. Choisissez la réponse la plus naturelle : les autres sont des erreurs typiques de francophones.`));
  const wrap = el("div", { class: "phone-wrap" }), ph = el("div", { class: "phone" }, `<div class="ph-top"><span>${h.host.av}</span><div><b>${h.host.name}</b><small>online</small></div></div>`), log = el("div", { class: "ph-log" });
  ph.appendChild(log); const side = el("div", { class: "ph-side" }); wrap.append(ph, side); body.appendChild(wrap);
  let k = 0, first = 0, miss = false; const run = stageRun;
  const msg = (t, me) => { const m = el("div", { class: "msg " + (me ? "me" : "") }, `<span>${t}</span>`); m.appendChild(sayBtn(t)); log.appendChild(m); log.scrollTop = 1e6; };
  const step = () => {
    if (run !== stageRun) return; side.innerHTML = "";
    if (k >= CHAT.length) { side.innerHTML = `<div class="result-big">🎉 ${first}/${CHAT.length} the first time!</div><p>${h.host.name} knows what you're bringing, and you've offered to help. You're a perfect guest!</p>`; const all = $$(".msg span", log).map(x => x.textContent); side.append(el("button", { class: "btn small", onclick: () => { speechSynthesis.cancel(); all.forEach((t, i) => speak(t, { queue: true, pitch: i % 2 ? .95 : 1.1 })); } }, "🔊 Listen to the whole chat"), " ", el("button", { class: "btn ghost small", onclick: () => { k = 0; first = 0; log.innerHTML = ""; step(); } }, "↺ Start again")); markChapter(ci); return; }
    const c = CHAT[k]; log.appendChild(el("div", { class: "typing" }, "<i></i><i></i><i></i>")); log.scrollTop = 1e6; miss = false;
    setTimeout(() => {
      if (run !== stageRun) return; $$(".typing", log).forEach(x => x.remove()); msg(f(c.h)); SFX.pop();
      side.appendChild(el("p", { class: "tiny" }, `Your answer (${k + 1}/${CHAT.length}):`)); const o = el("div", { class: "opts col" }), fb = el("div", { class: "fb" });
      shuffleOpts(c.o.map((x, i) => i)).forEach(i => { const [t, why] = c.o[i], b = el("button", { class: "opt big-opt" }, f(t)); b.addEventListener("click", () => {
        if (i === 0) { if (!miss) first++; SFX.ok(); $$(".opt", o).forEach(x => x.disabled = true); b.classList.add("right"); fb.className = "fb ok"; fb.textContent = why; msg(f(t), true); k++; setTimeout(step, 1500); }
        else { miss = true; SFX.no(); b.classList.add("wrongpick"); b.disabled = true; fb.className = "fb no"; fb.textContent = "❌ " + why; } }); o.appendChild(b); });
      side.append(o, fb);
    }, 900);
  };
  step();
  body.appendChild(sortGame("Offer, yes or no?", "Is this person offering help, accepting help, or politely refusing it?", OFFER_SORT, [["O", "🤝 Offering", ""], ["Y", "✅ Accepting help", "gold"], ["N", "✋ Saying no thanks", "red"]]));
};

/* ---------- 3. Where to go ---------- */
CH[2] = function (h, body, ci) {
  body.appendChild(lead(`There are many ways to spend the evening in ${h.city}. Click on the places to discover them, then choose your favourite.`, `Il y a mille façons de passer la soirée. Cliquez sur les lieux pour les découvrir, puis choisissez votre préféré.`));
  const st = el("div", { class: "stage st-tall" }, citySVG(h.key, "dusk")); st.appendChild(el("div", { class: "stage-title" }, `${h.city} · December 31st, 5 pm · ${h.temp}`));
  const sp = el("div", { class: "hotspots" }), info = el("div", { class: "spot-info" }, "👆 Click on a place."), dlg = el("div", { class: "dialogue-mini" });
  h.venues.forEach(v => { const b = el("button", { class: "hotspot", type: "button", "data-mood": v[4] }, `<span>${v[0]}</span><small>${v[1]}</small>`); b.addEventListener("click", () => {
    $$(".hotspot", sp).forEach(x => x.classList.toggle("on", x === b)); SFX.pop(); dlg.innerHTML = "";
    info.innerHTML = `<b>${v[0]} ${v[1]}</b> <span class="pill">${v[3] === "Free" ? "Free 🎉" : v[3]}</span> <p>${v[2]}</p>`; const r = el("div", { class: "btn-row" }); r.append(sayBtn(v[1] + ". " + v[2]), el("button", { class: "btn gold small", onclick: () => choose(v) }, "✨ I choose this place!")); info.appendChild(r); }); sp.appendChild(b); });
  st.appendChild(sp);
  const moods = el("div", { class: "btn-row" }, "<b class='mood-q'>What kind of evening would you like?</b>");
  [["lively", "🔥 lively"], ["elegant", "✨ elegant"], ["peaceful", "🌿 peaceful"]].forEach(([m, t]) => moods.appendChild(el("button", { class: "btn ghost small", onclick: () => { $$(".hotspot", sp).forEach(x => x.classList.toggle("glow", x.dataset.mood === m)); speak("I'd like something " + m + "."); } }, t)));
  const choose = v => {
    const free = v[3] === "Free"; dlg.innerHTML = ""; const p = h.partner, a = state.av || "🙂";
    const L = free ? [[a, YOU(), `I'd love to go to: ${v[1]}. What do you think?`], [p.av, p.name, "Great choice! And it's free, so we don't have to book."], [a, YOU(), "How early should we get there?"], [p.av, p.name, "The earlier, the better. It gets very busy!"], [a, YOU(), "And how are we getting home?"], [p.av, p.name, "Let's check the last bus and train now."]]
      : [[a, YOU(), `I'd love to try: ${v[1]}. Is it expensive?`], [p.av, p.name, "It isn't cheap, but it's a special night!"], [a, YOU(), "Do we need to book?"], [p.av, p.name, "Yes, we do. I'll call them now."], ["☎️", "Assistant", "Good afternoon! How many people is it for?"], [p.av, p.name, "Four, please. Is there anything left for the 31st?"], ["☎️", "Assistant", "You're lucky: I have four places left!"]];
    dlg.appendChild(el("b", {}, `🎭 Plan your evening: ${v[1]}`)); L.forEach(([av, n, t]) => { const r = el("div", { class: "dm-line" + (n === YOU() ? " you" : "") }, `<span>${av}</span><b>${n}:</b> <span>${t}</span>`); r.appendChild(sayBtn(t, { pitch: n === YOU() ? 1.05 : .9 })); dlg.appendChild(r); });
    const r = el("div", { class: "btn-row" }); r.appendChild(el("button", { class: "btn small", onclick: () => { speechSynthesis.cancel(); L.forEach(x => speak(x[2], { queue: true, pitch: x[1] === YOU() ? 1.05 : .9 })); } }, "🔊 Play the conversation")); dlg.appendChild(r); SFX.ok();
  };
  body.append(moods, st, info, dlg, el("div", { class: "links" }, `<b>📷 See real photos:</b> ` + [`${h.city} New Year's Eve fireworks`, `${h.landmark.replace("the ", "")} New Year's Eve`].map(t => `<a href="https://www.google.com/search?tbm=isch&q=${encodeURIComponent(t)}" target="_blank" rel="noopener">${t}</a>`).join(" · ")));
  /* pack your bag */
  const mg = miniGameBox("Pack your bag", h.bagWhy); $(".ex-instr", mg).append(" ", sayBtn(h.bagWhy)); mg.appendChild(el("p", { class: "tiny" }, "Click the four things you should take. Leave the others at home!"));
  const g = el("div", { class: "shelf" }), say = el("div", { class: "spot-info" }, "🎒 Your bag is empty."), fb = el("div", { class: "fb" }); let inb = 0;
  shuffle(h.bag).forEach(([e, n, ok]) => { const b = el("button", { class: "shelf-item", type: "button" }, `<span>${e}</span>${n}`); b.addEventListener("click", () => { if (b.classList.contains("in") || b.classList.contains("out")) return; const s = ok ? `I should take ${n}.` : `I shouldn't take ${n}.`; b.classList.add(ok ? "in" : "out"); ok ? SFX.ok() : SFX.no(); say.innerHTML = (ok ? "✅ " : "🚫 ") + `<b>${s}</b> `; say.appendChild(sayBtn(s)); speak(s); if (ok && ++inb === h.bag.filter(x => x[2]).length) { fb.className = "fb ok"; fb.textContent = "🎒 Your bag is ready!"; markChapter(ci); } }); g.appendChild(b); });
  mg.append(g, say, fb); body.appendChild(mg);
};

/* ---------- 4. Getting ready ---------- */
CH[3] = function (h, body, ci) {
  body.appendChild(lead("It's December 31st, and there's a lot to do! Visit the four stations: finish the to-do list, decorate the room, choose your outfit and make the playlist.", "C’est le 31 décembre et il y a beaucoup à faire ! Visitez les quatre ateliers."));
  const tabs = el("div", { class: "station-tabs" }), area = el("div", { class: "station-area" });
  const ST = [["📝", "To-do list", stTodo], ["🎈", "Decorations", stDecor], ["👗", "Outfit", stOutfit], ["🎶", "Playlist", stPlaylist]];
  ST.forEach(([ic, n, fn], k) => { const b = el("button", { class: "station" + (k ? "" : " active"), type: "button" }, `<span>${ic}</span>${n}`); b.addEventListener("click", () => { $$(".station", tabs).forEach(x => x.classList.toggle("active", x === b)); area.innerHTML = ""; fn(h, area, ci); SFX.pop(); }); tabs.appendChild(b); });
  body.append(tabs, area); stTodo(h, area, ci);
};
function stTodo(h, a) {
  a.appendChild(el("p", {}, "Click a task when it's done. Watch the sentences change: <b>already</b> for finished things, <b>not… yet</b> for the others."));
  const g = el("div", { class: "todo" }), out = el("div", { class: "spot-info" }); const done = new Set();
  const upd = () => { out.innerHTML = ""; TODO.forEach((t, i) => { const s = done.has(i) ? `We've already ${t[2]}.` : `We haven't ${t[2]} yet.`; const r = el("div", { class: "rule-ex" + (done.has(i) ? " is-done" : "") }); r.append(sayBtn(s), el("span", {}, (done.has(i) ? "✅ " : "⏳ ") + s)); out.appendChild(r); }); };
  TODO.forEach((t, i) => { const b = el("button", { class: "todo-item", type: "button" }, `<span>${t[0]}</span> ${t[1]}`); b.addEventListener("click", () => { done.has(i) ? done.delete(i) : done.add(i); b.classList.toggle("on", done.has(i)); SFX.pop(); upd(); if (done.has(i)) speak(`We've already ${t[2]}.`); if (done.size === TODO.length) { confetti(20); toast("🎉 Everything is ready!"); } }); g.appendChild(b); });
  a.append(el("div", { class: "todo-wrap" })); $(".todo-wrap", a).append(g, out); upd();
}
function stDecor(h, a, ci) {
  a.appendChild(el("p", {}, `Choose a decoration, then click where you want to put it in ${h.host.name}'s living room.`));
  const st = el("div", { class: "stage st-party" }, `<div class="z ceil" data-zone="ceiling"></div><div class="z wall" data-zone="wall"></div><div class="z win" data-zone="window">${citySVG(h.key, "dusk")}</div><div class="z flo" data-zone="floor"></div><div class="z tab" data-zone="table"></div>`);
  st.appendChild(person(h.kid.av, h.kid.name, "Can I help?", { cls: "pos-corner" }));
  const box = el("div", { class: "deco-box" }), say = el("div", { class: "spot-info" }, "👆 First choose a decoration."); let sel = null, task = null, n = 0, list = [], score = 0, firstTry = true;
  DECOR.forEach(d => { const b = el("button", { class: "deco", type: "button" }, `${d[0]}<small>${d[1]}</small>`); b.addEventListener("click", () => { sel = d; $$(".deco", box).forEach(x => x.classList.toggle("on", x === b)); SFX.pop(); }); box.appendChild(b); });
  const tq = el("div", { class: "mg-q" }), fb = el("div", { class: "fb" });
  st.addEventListener("click", e => {
    const z = e.target.closest("[data-zone]"); if (!z) return; if (!sel) { toast("First choose a decoration below 👇"); return; }
    const r = st.getBoundingClientRect(), it = el("span", { class: "placed" }, sel[0]); it.style.left = (e.clientX - r.left) / r.width * 100 + "%"; it.style.top = (e.clientY - r.top) / r.height * 100 + "%"; st.appendChild(it); SFX.pop();
    const zone = z.dataset.zone, s = `I'm ${zone === "ceiling" ? "hanging" : "putting"} ${sel[1]} ${ZONE_WORDS[zone]}.`; say.innerHTML = `🗣️ <b>${s}</b> `; say.appendChild(sayBtn(s));
    if (task) { if (sel[0] === task[1] && zone === task[2]) { SFX.ok(); if (firstTry) score++; n++; nextT(); } else { SFX.no(); firstTry = false; it.classList.add("wrong-place"); setTimeout(() => it.remove(), 900); fb.className = "fb no"; fb.textContent = "❌ Not quite. Listen again!"; } } else speak(s);
  });
  const mg = miniGameBox("Listen and decorate!", "Listen to the instruction, then put the right decoration in the right place."), hide = el("label", { class: "mini-check" }, `<input type="checkbox"> 🎧 Hide the text (listening challenge)`);
  const nextT = () => { firstTry = true; fb.textContent = ""; if (n >= list.length) { task = null; tq.innerHTML = `🎉 ${score}/${list.length} the first time! What a beautiful room!`; markChapter(ci); return; } task = list[n]; tq.innerHTML = `<span class="pill">${n + 1}/${list.length}</span> ${$("input", hide).checked ? "🎧 <i>Listen…</i>" : `<b>${task[0]}</b>`}`; tq.appendChild(sayBtn(task[0])); speak(task[0]); };
  const row = el("div", { class: "btn-row" }); row.append(el("button", { class: "btn red", onclick: () => { list = shuffle(DECOR_TASKS).slice(0, 6); n = 0; score = 0; nextT(); st.scrollIntoView({ behavior: "smooth", block: "center" }); } }, "▶ Start the challenge"), hide);
  mg.append(row, tq, fb); a.append(st, box, say, el("button", { class: "btn ghost small", onclick: () => $$(".placed", st).forEach(x => x.remove()) }, "🧹 Take everything down"), mg);
}
const OUTFIT = {
  hat: [["none", "no hat"], ["party", "a party hat"], ["beanie", "a woolly hat"], ["sunhat", "a sun hat"], ["tiara", "a tiara"]],
  top: [["sequin", "a gold sequin top"], ["shirt", "a white shirt and a bow tie"], ["coat", "a warm coat"], ["tee", "a T-shirt"], ["flower", "a colourful shirt"]],
  bottom: [["trousers", "black trousers"], ["skirt", "a sparkly skirt"], ["kilt", "a kilt"], ["shorts", "shorts"]],
  shoes: [["heels", "high heels"], ["trainers", "trainers"], ["boots", "boots"], ["flops", "flip-flops"]],
  extra: [["none", "nothing else"], ["scarf", "a scarf"], ["glasses", "sunglasses"], ["gloves", "gloves"], ["bag", "a small handbag"]]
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
  return `<svg viewBox="0 0 200 306" role="img" aria-label="Your outfit">${legs(skin)}${bot}${sh}<path d="M76 108L54 172M124 108L146 172" stroke="${arm}" stroke-width="16" stroke-linecap="round"/>${sleeveLong ? "" : `<path d="M77 110L67 138M123 110L133 138" stroke="${top}" stroke-width="18" stroke-linecap="round"/>`}<circle cx="53" cy="177" r="9" fill="${hand}"/><circle cx="147" cy="177" r="9" fill="${hand}"/><rect x="92" y="84" width="16" height="18" fill="${skin}"/><path d="M72 104Q100 92 128 104L126 ${o.top === "coat" ? 220 : 182}H74z" fill="${top}" stroke="#0002"/>${seq}${o.top === "shirt" ? `<path d="M100 112L88 104v16zM100 112L112 104v16z" fill="#c8382e"/><path d="M100 124v50" stroke="#ccc" stroke-dasharray="2 9" stroke-width="3"/>` : ""}${o.top === "coat" ? `<path d="M100 100V220" stroke="#6d1236" stroke-width="3"/><g fill="#ffd36b"><circle cx="107" cy="126" r="3"/><circle cx="107" cy="150" r="3"/><circle cx="107" cy="174" r="3"/></g>` : ""}<path d="M68 92Q64 26 100 26T132 92Q122 78 122 56H78Q78 78 68 92z" fill="#5a3420"/><circle cx="100" cy="62" r="27" fill="${skin}"/><path d="M74 54Q88 32 126 52Q114 24 100 26T74 54z" fill="#5a3420"/><circle cx="90" cy="62" r="3" fill="#222"/><circle cx="110" cy="62" r="3" fill="#222"/><path d="M90 74Q100 83 110 74" fill="none" stroke="#b3405a" stroke-width="3" stroke-linecap="round"/>${hat}${ex}</svg>`;
}
function stOutfit(h, a, ci) {
  const us = h.key === "us", w = n => us ? n.replace("trousers", "pants").replace("trainers", "sneakers").replace("woolly hat", "beanie").replace("colourful", "colorful").replace("handbag", "purse") : h.key === "au" ? n.replace("flip-flops", "thongs") : h.key === "nz" ? n.replace("flip-flops", "jandals") : n;
  a.appendChild(el("p", {}, `It's <b>${h.temp}</b> in ${h.city} tonight, and it's ${h.season}. What are you going to wear? Choose your clothes, then ask ${h.host.name}'s opinion.`));
  const o = { hat: "none", top: "tee", bottom: "trousers", shoes: "trainers", extra: "none" }, wrap = el("div", { class: "dress" }), doll = el("div", { class: "doll" }), f = el("div", { class: "dress-ctrl" }), out = el("div", { class: "spot-info" });
  const nm = k => w(OUTFIT[k].find(x => x[0] === o[k])[1]);
  const sentence = () => `I'm wearing ${nm("top")} with ${nm("bottom")} and ${nm("shoes")}.` + (o.hat !== "none" ? ` I've got ${nm("hat")} on my head.` : "") + (o.extra !== "none" ? ` I'm also ${o.extra === "bag" ? "carrying" : "wearing"} ${nm("extra")}.` : "");
  const upd = () => { doll.innerHTML = dollSVG(o); out.innerHTML = `🗣️ <b>${sentence()}</b> `; out.appendChild(sayBtn(sentence())); };
  const LBL = { hat: "On your head", top: "On top", bottom: "On your legs", shoes: "On your feet", extra: "Something extra" };
  Object.keys(OUTFIT).forEach(k => { const g = el("div", { class: "dress-row" }, `<small>${LBL[k]}</small>`); const r = el("div", { class: "opts" }); OUTFIT[k].forEach(([id, n]) => { const b = el("button", { class: "opt" + (o[k] === id ? " sel" : ""), type: "button" }, w(n)); b.addEventListener("click", () => { o[k] = id; $$(".opt", r).forEach(x => x.classList.toggle("sel", x === b)); upd(); SFX.pop(); }); r.appendChild(b); }); g.appendChild(r); f.appendChild(g); });
  const op = el("div", { class: "host-says" }), ask = el("button", { class: "btn red" }, `💬 “How do I look?” Ask ${h.host.name}`);
  ask.addEventListener("click", () => { const s = Object.values(o).reduce((x, v) => x + (WARM[v] || 0), 0); let t, good = false; if (h.season === "winter" && s < 3) t = "You look great, but you'll freeze! You should wear something warmer."; else if (h.season === "summer" && s >= 3) t = "You look great, but it's summer here! You'll be much too hot. You should wear something lighter."; else { t = "Wow, you look amazing! It's perfect for tonight. Let's go!"; good = true; } op.innerHTML = `<span class="p-av">${h.host.av}</span><b>“${t}”</b>`; op.appendChild(sayBtn(t)); speak(t); good ? (SFX.ok(), markChapter(ci)) : SFX.no(); });
  wrap.append(doll, f); a.append(wrap, out, ask, op); upd();
}
function stPlaylist(h, a) {
  a.appendChild(el("p", {}, "Choose three songs for the party. Then explain your choice: <i>“I've chosen… because…”</i>"));
  const g = el("div", { class: "songs" }), out = el("div", { class: "spot-info" }, "🎧 Your playlist is empty."), pl = [];
  PLAYLIST.forEach(([t, who, d]) => { const c = el("div", { class: "song" }, `<div class="vinyl">💿</div><div><b>${t}</b><small>${who}</small><p>${d}</p></div>`), r = el("div", { class: "btn-row" }), b = el("button", { class: "btn small" }, "➕ Add"); b.addEventListener("click", () => { const i = pl.indexOf(t); if (i >= 0) pl.splice(i, 1); else if (pl.length === 3) { toast("Three songs only! Remove one first."); return; } else pl.push(t); c.classList.toggle("on", pl.includes(t)); b.textContent = pl.includes(t) ? "➖ Remove" : "➕ Add"; SFX.pop(); const s = pl.length ? `I've chosen ${pl.length > 1 ? pl.slice(0, -1).join(", ") + " and " + pl[pl.length - 1] : pl[0]}, because ${pl.length > 1 ? "they're" : "it's"} perfect for dancing!` : ""; out.innerHTML = s ? `🗣️ <b>${s}</b> ` : "🎧 Your playlist is empty."; if (s) out.appendChild(sayBtn(s)); }); r.append(b, el("a", { class: "btn ghost small", target: "_blank", rel: "noopener", href: "https://www.youtube.com/results?search_query=" + encodeURIComponent(t + " " + who) }, "▶ YouTube")); c.appendChild(r); g.appendChild(c); });
  a.append(out, g);
}

/* ---------- 5. Food ---------- */
CH[4] = function (h, body, ci) {
  body.appendChild(lead(h.style, h.styleFr));
  body.appendChild(el("div", { class: "medium-tip" }, "🗣️ " + h.word));
  const st = el("div", { class: "stage st-dining" }), pe = el("div", { class: "table-people" }); pe.append(person(h.elder.av, h.elder.name, "Help yourself, dear!"), person(h.partner.av, h.partner.name, "Are you hungry?"), person(h.kid.av, h.kid.name, "I'm starving!"));
  const tb = el("div", { class: "table" }), info = el("div", { class: "spot-info" }, "👆 Click on a dish to discover it.");
  const TY = { nibbles: "🥟 nibbles", main: "🍽️ main dishes", side: "🥗 side dishes", sweet: "🍰 sweet things", drink: "🥤 drinks" };
  h.dishes.forEach(([e, n, fr, d, ty]) => { const b = el("button", { class: "dish", type: "button", "data-ty": ty }, `<span>${e}</span><small>${n}</small>`); b.addEventListener("click", () => { SFX.pop(); $$(".dish", tb).forEach(x => x.classList.toggle("on", x === b)); info.innerHTML = `<b>${e} ${n}</b> <span class="pill">${TY[ty]}</span> <span class="fr">${fr}</span><p>${d}</p>`; const r = el("div", { class: "btn-row" }); r.append(sayBtn(n + ". " + d)); [[`Could I have ${some(n)}, please?`, "🙋 Ask for it"], [`Would you like ${some(n)}?`, "🤲 Offer it"], ["No, thank you. I'm full!", "🙅 Say no politely"]].forEach(([s, l]) => r.appendChild(el("button", { class: "btn ghost small", onclick: () => { speak(s); toast("🗣️ " + s); } }, l))); info.appendChild(r); }); tb.appendChild(b); });
  const fl = el("div", { class: "btn-row" }, "<b class='mood-q'>Find the…</b>"); [...new Set(h.dishes.map(d => d[4]))].forEach(t => fl.appendChild(el("button", { class: "btn ghost small", onclick: () => $$(".dish", tb).forEach(x => x.classList.toggle("dim", x.dataset.ty !== t)) }, TY[t]))); fl.appendChild(el("button", { class: "btn ghost small", onclick: () => $$(".dish", tb).forEach(x => x.classList.remove("dim")) }, "✨ Show all"));
  st.append(pe, tb); body.append(fl, st, info);
  /* serve the guests */
  const mg = miniGameBox("Now you're the host!", `${h.host.name} needs a break. Listen to the guests and put the right things on their plate.`), hide = el("label", { class: "mini-check" }, `<input type="checkbox"> 🎧 Hide the text (listening challenge)`);
  const names = shuffle([h.elder, h.partner, h.kid, { name: h.guests[0][0], av: h.guests[0][1] }, { name: h.guests[1][0], av: h.guests[1][1] }]);
  const pat = ["Could I have A and B, please?", "I'd love A. Oh, and B too, please!", "Can I have A, please? And maybe B.", "I'm starving! Can I try A and B?", "Would it be possible to have A and B, please?"];
  let k = 0, plate = [], good = 0, first = true, ask; const q = el("div", { class: "order" }), pl = el("div", { class: "plate" }), sh = el("div", { class: "shelf" }), fb = el("div", { class: "fb" });
  h.dishes.forEach(d => { const b = el("button", { class: "shelf-item", type: "button" }, `<span>${d[0]}</span>${d[1]}`); b.addEventListener("click", () => { if (!ask) return; const i = plate.indexOf(d); i >= 0 ? plate.splice(i, 1) : plate.push(d); b.classList.toggle("in", plate.includes(d)); SFX.pop(); pl.textContent = "🍽️ " + (plate.map(x => x[0]).join(" ") || "…"); }); sh.appendChild(b); });
  const nextO = () => { plate = []; first = true; pl.textContent = "🍽️ …"; $$(".shelf-item", sh).forEach(x => x.classList.remove("in")); if (k >= 5) { ask = null; q.innerHTML = `<div class="result-big">🎉 Everyone is happy! ${good}/5 the first time.</div>`; markChapter(ci); return; } const two = shuffle(h.dishes).slice(0, 2), g = names[k]; ask = { two, t: pat[k].replace("A", some(two[0][1])).replace("B", some(two[1][1])) }; q.innerHTML = `<span class="p-av">${g.av}</span><div><b>${g.name}</b> <span class="pill">${k + 1}/5</span><p>${$("input", hide).checked ? "🎧 <i>Listen…</i>" : "“" + ask.t + "”"}</p></div>`; q.appendChild(sayBtn(ask.t)); speak(ask.t); };
  const go = el("button", { class: "btn red" }, "▶ Start serving"); go.addEventListener("click", () => { k = 0; good = 0; go.textContent = "↺ Start again"; nextO(); });
  const serve = el("button", { class: "btn" }, "🤲 “Here you are!”"); serve.addEventListener("click", () => { if (!ask) return; if (plate.length === 2 && ask.two.every(d => plate.includes(d))) { SFX.ok(); if (first) good++; fb.className = "fb ok"; fb.textContent = "✅ “Thank you, that looks delicious!”"; k++; setTimeout(nextO, 900); } else { SFX.no(); first = false; fb.className = "fb no"; fb.textContent = "❌ “Sorry, that's not what I asked for.” Listen again!"; } });
  const row = el("div", { class: "btn-row" }); row.append(go, hide); mg.append(row, q, sh, pl, serve, fb); body.appendChild(mg);
};

/* ---------- 6. The party ---------- */
CH[5] = function (h, body, ci) {
  body.appendChild(lead(`The party has started! Walk around and talk to the guests. Every good conversation moves the clock closer to midnight.`, "La fête a commencé ! Parlez avec les invités. Chaque conversation réussie vous rapproche de minuit."));
  const st = el("div", { class: "stage st-party disco" }, `<div class="z win">${citySVG(h.key, "night")}</div><div class="mirror">🪩</div>`), clock = el("div", { class: "stage-title" }, "🕘 9:00 pm"), row = el("div", { class: "people-row" }), panel = el("div", { class: "talk-panel" }, "<p>👆 Click on a guest to say hello.</p>");
  const extra = shuffle([["Sam", "🧑🏻‍🎤"], ["Lola", "👩🏻‍🦳"], ["Kofi", "👨🏿‍🦲"], ["Mei", "👩🏻"], ["Leo", "👨🏼‍🦱"]]).slice(0, 4), talks = shuffle(SMALL_TALK.slice(0, 7)).slice(0, 3);
  const G = [...h.guests.map(g => [g[0], g[1], g[2], g[3]]), ...extra.slice(0, 3).map((e, i) => [e[0], e[1], talks[i][0].replace("{n}", e[0]), talks[i][1]]), [extra[3][0], extra[3][1], ...SMALL_TALK[7]]];
  const T = ["9:00 pm", "9:30 pm", "10:00 pm", "10:30 pm", "11:00 pm", "11:30 pm", "11:55 pm"]; let n = 0;
  G.forEach(g => { const p = person(g[1], g[0], ""); p.setAttribute("role", "button"); p.tabIndex = 0; const talk = () => { if (p.classList.contains("talked")) return; $$(".person", row).forEach(x => x.classList.toggle("on", x === p)); panel.innerHTML = `<div class="order"><span class="p-av">${g[1]}</span><div><b>${g[0]}</b><p>“${g[2]}”</p></div></div><p class="tiny">What's the best answer?</p>`; $(".order", panel).appendChild(sayBtn(g[2])); speak(g[2], { pitch: .9 + Math.random() * .3 }); const o = el("div", { class: "opts col" }), fb = el("div", { class: "fb" });
      shuffleOpts(g[3]).forEach(t => { const b = el("button", { class: "opt big-opt" }, t); b.addEventListener("click", () => { if (t === g[3][0]) { SFX.ok(); $$(".opt", o).forEach(x => x.disabled = true); b.classList.add("right"); fb.className = "fb ok"; fb.textContent = "✅ Perfect small talk!"; speak(t); p.classList.add("talked"); n++; clock.textContent = "🕘 " + T[n]; if (n === G.length) { panel.appendChild(el("div", { class: "result-big" }, "🕚 It's nearly midnight! You've met everybody.")); markChapter(ci); } } else { SFX.no(); b.classList.add("wrongpick"); b.disabled = true; fb.className = "fb no"; fb.textContent = "❌ That sounds strange in English. Try another answer."; } }); o.appendChild(b); }); panel.append(o, fb); };
    p.addEventListener("click", talk); p.addEventListener("keydown", e => { if (e.key === "Enter") talk(); }); row.appendChild(p); });
  st.append(clock, row); body.append(st, panel);
  /* dance floor */
  const mg = miniGameBox("Follow the DJ!", "Listen to the DJ and click the right move. You have six seconds for each move. Stand up and dance too!");
  const d = el("div", { class: "dancer" }, "🕺💃"), call = el("div", { class: "dj" }, "🎧 Ready?"), mv = el("div", { class: "moves" }), sc = pill("✅ 0/9"); let cur = null, list = [], i = 0, ok = 0, to = null, beat = null; const run = stageRun;
  const stopD = () => { clearTimeout(to); clearInterval(beat); }; let step = 0;
  DANCE.forEach(m => { const b = el("button", { class: "move", type: "button", title: m[1] }, m[0]); b.addEventListener("click", () => { if (!cur) return; if (m === cur) { ok++; SFX.ok(); d.className = "dancer"; void d.offsetWidth; d.classList.add("mv" + DANCE.indexOf(m)); } else { SFX.no(); call.classList.add("shake"); setTimeout(() => call.classList.remove("shake"), 400); } sc.textContent = `✅ ${ok}/9`; i++; cur = null; clearTimeout(to); to = setTimeout(nextM, 700); }); mv.appendChild(b); });
  const nextM = () => { if (run !== stageRun) return stopD(); if (i >= list.length) { cur = null; stopD(); call.innerHTML = `🎉 ${ok}/9! ${ok >= 7 ? "You're the king or queen of the dance floor!" : "Nice moves! Try again?"}`; return; } cur = list[i]; call.innerHTML = `<b>${cur[1]}</b><span class="fr">${cur[2]}</span>`; speak(cur[1]); to = setTimeout(() => { i++; cur = null; SFX.no(); nextM(); }, 6000); };
  const go = el("button", { class: "btn red" }, "▶ Start the music"); go.addEventListener("click", () => { stopD(); list = shuffle(DANCE); i = 0; ok = 0; sc.textContent = "✅ 0/9"; beat = setInterval(() => { if (run !== stageRun) return stopD(); step++; tone(step % 2 ? 60 : 85, .16, "sine", .16); if (step % 2 === 0) tone(6000, .03, "square", .012); tone([220, 262, 330, 392][Math.floor(step / 2) % 4], .1, "triangle", .03); }, 300); nextM(); });
  const r2 = el("div", { class: "btn-row" }); r2.append(go, el("button", { class: "btn ghost", onclick: () => { stopD(); cur = null; call.textContent = "🎧 Ready?"; } }, "⏹ Stop"), sc); mg.append(r2, call, d, mv); body.appendChild(mg);
};

/* ---------- 7. The countdown ---------- */
CH[6] = function (h, body, ci) {
  body.appendChild(lead(`This is it! In a few seconds, it will be ${YEAR} in ${h.city}. Will you count aloud with the crowd, or will you lead the countdown?`, `Ça y est ! Dans quelques secondes, ce sera ${YEAR} ${IN_FR[h.key]}. Comptez à voix haute avec la foule, ou menez vous-même le compte à rebours.`));
  const st = el("div", { class: "stage count-stage" }, citySVG(h.key, "night")), cv = el("canvas", { class: "fw", "aria-hidden": "true" }), num = el("div", { class: "big-num" }, "11:59"), crowd = el("div", { class: "crowd" }, "🙋🏽‍♀️🙋🏻‍♂️🎉🙋🏿‍♀️🙋🏼🥳🙋🏾‍♂️🙋🏻‍♀️🎊🙋🏽");
  const hp = person(h.host.av, h.host.name, "Is everybody ready?", { cls: "pos-left" }); st.append(cv, num, crowd, hp); body.appendChild(st);
  const fw = new Fireworks(cv), run = stageRun; let busy = false, party = false, taps = 0;
  const ball = () => $(".ball", st), lower = n => { const b = ball(); if (b) b.style.transform = `translateY(${(10 - n) * 8.2}px)`; };
  const zero = () => { busy = false; party = true; num.innerHTML = `<small>Happy New Year!</small>${YEAR}`; num.classList.add("party"); st.classList.add("party"); crowd.classList.add("jump"); if (h.key === "uk") for (let i = 0; i < 12; i++) tone(164.8, 1.6, "sine", .13, i * 1.1); else SFX.win(); fw.show(16, 320); confetti(60); $(".p-av", hp).textContent = "🥳"; bubble(hp, h.sayMid); tip.innerHTML = "🎆 <b>Now it's your show: click on the sky to launch your own fireworks!</b> Each one carries a wish. Say it: “I wish you…”"; markChapter(ci, `🎆 Happy New Year from ${h.city}!`); };
  const reset = () => { party = false; num.className = "big-num"; st.classList.remove("party"); crowd.classList.remove("jump"); $(".p-av", hp).textContent = h.host.av; lower(10); };
  const tip = el("div", { class: "spot-info" }, "👇 Choose how you want to count.");
  const digits = el("div", { class: "digits hidden" });
  const auto = el("button", { class: "btn red big" }, "▶ Count down with the crowd"), lead2 = el("button", { class: "btn gold big" }, "🎤 I lead the countdown!");
  auto.addEventListener("click", () => { if (busy) return; busy = true; reset(); digits.classList.add("hidden"); tip.innerHTML = "🗣️ <b>Count aloud!</b>"; let n = 10; st.scrollIntoView({ behavior: "smooth", block: "center" }); const t = () => { if (run !== stageRun) return; if (n === 0) return zero(); num.textContent = n; num.classList.remove("beat"); void num.offsetWidth; num.classList.add("beat"); lower(n); speak(NUMBER_WORDS[n] + "!", { rate: 1.1 }); tone(n <= 3 ? 880 : 520, .1, "triangle", .08); n--; setTimeout(t, 1150); }; setTimeout(t, 600); });
  lead2.addEventListener("click", () => { if (busy) return; reset(); digits.classList.remove("hidden"); digits.innerHTML = ""; num.textContent = "?"; tip.innerHTML = "🎤 <b>Click the words in the right order, from ten to one.</b>"; let n = 10; shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]).forEach(v => { const b = el("button", { class: "digit", type: "button" }, NUMBER_WORDS[v]); b.addEventListener("click", () => { if (v === n) { b.classList.add("ok"); b.disabled = true; num.textContent = n; num.classList.remove("beat"); void num.offsetWidth; num.classList.add("beat"); lower(n); speak(NUMBER_WORDS[n] + "!"); n--; if (n === 0) setTimeout(() => { if (run === stageRun) { digits.classList.add("hidden"); zero(); } }, 900); } else { SFX.no(); b.classList.add("shake"); setTimeout(() => b.classList.remove("shake"), 400); } }); digits.appendChild(b); }); st.scrollIntoView({ behavior: "smooth", block: "start" }); });
  st.addEventListener("click", e => { if (!party || e.target.closest(".person")) return; const r = st.getBoundingClientRect(), w = WISHES[taps++ % WISHES.length]; fw.launch(e.clientX - r.left, e.clientY - r.top, w); if (taps % 3 === 1) speak(`I wish you ${w}!`); });
  const row = el("div", { class: "btn-row" }); row.append(auto, lead2); body.append(row, digits, tip);
  /* reading */
  body.appendChild(el("h4", {}, `📖 Midnight in ${h.city}: read or listen`)); body.appendChild(levelText(h.midnight));
  /* toast */
  body.appendChild(el("h4", {}, "🥂 Make a toast")); const ts = el("div", { class: "toast-box" }), gl = el("div", { class: "glasses" }, "<span>🥂</span><span>🥂</span>");
  TOASTS.forEach(([t, fr]) => { const b = el("button", { class: "opt big-opt", type: "button" }, `${t}<span class="fr">${fr}</span>`); b.addEventListener("click", () => { speak(t + " Cheers!"); gl.classList.remove("clink"); void gl.offsetWidth; gl.classList.add("clink"); setTimeout(() => { tone(2637, .5, "sine", .08); tone(3520, .4, "sine", .05, .03); }, 350); }); ts.appendChild(b); }); body.append(gl, ts);
  auldLangSyne(body);
};
/* Auld Lang Syne: the melody is generated note by note */
const N = { C: 261.6, D: 293.7, F: 349.2, G: 392, A: 440, c: 523.3, d: 587.3 };
const TUNE = [["C1 F1.5 F.5 F1 A1 G1.5 F.5 G1"], ["A1 F1.5 F.5 A1 c1 d3"], ["d1 c1.5 A.5 A1 F1 G1.5 F.5 G1"], ["A1 F1.5 D.5 D1 C1 F3"], ["d1 c1.5 A.5 A1 F1 G1.5 F.5 G1"], ["d1 c1.5 A.5 A1 c1 d3"], ["d1 c1.5 A.5 A1 F1 G1.5 F.5 G1"], ["A1 F1.5 D.5 D1 C1 F3"]].map(x => x[0].split(" ").map(n => [N[n[0]], +n.slice(1)]));
function auldLangSyne(body) {
  const mg = miniGameBox("Sing Auld Lang Syne", "Everybody sings this song at midnight. The words are in old Scots. Play the melody and read along, then complete the words. Tradition: hold hands in a circle!");
  const ly = el("div", { class: "lyrics" }), lines = AULD.map(l => { const d = el("div", { class: "ly" }); const s = el("select", { class: "gap-select", "aria-label": "Missing word" }, `<option value="">…</option>` + shuffle(l.gap).map(x => `<option>${x}</option>`).join("")); s._a = l.gap[0]; const at = l.t.indexOf(l.gap[0]); d.append(document.createTextNode(l.t.slice(0, at)), s, document.createTextNode(l.t.slice(at + l.gap[0].length)), el("small", {}, l.en)); ly.appendChild(d); return d; });
  let tk = 0; const run = stageRun, fb = el("div", { class: "fb" });
  const play = el("button", { class: "btn red" }, "🎵 Play the melody"); play.addEventListener("click", () => { if (state.mute) { toast("🔔 Turn the sounds on first (at the top)."); return; } const me = ++tk; let i = 0; const line = () => { lines.forEach((x, j) => x.classList.toggle("on", j === i)); if (me !== tk || run !== stageRun || i >= TUNE.length) { lines.forEach(x => x.classList.remove("on")); return; } let t = 0; TUNE[i].forEach(([f, d]) => { tone(f, d * .5 + .12, "triangle", .16, t); tone(f / 2, d * .5 + .1, "sine", .06, t); t += d * .5; }); i++; setTimeout(line, t * 1000); }; line(); });
  const row = el("div", { class: "btn-row" }); row.append(play, el("button", { class: "btn ghost", onclick: () => { tk++; } }, "⏹ Stop"), el("button", { class: "btn", onclick: () => { let g = 0; $$("select", ly).forEach(s => { const ok = s.value === s._a; s.style.outline = `3px solid var(--${ok ? "ok" : "bad"})`; g += ok; }); fb.className = "fb " + (g === 8 ? "ok" : "no"); fb.textContent = `${g}/8 ${g === 8 ? "🎉 You can sing it better than most British people!" : "Try again!"}`; g === 8 ? (SFX.win(), confetti(20)) : SFX.no(); } }, "✔ Check the words"), el("button", { class: "btn ghost", onclick: () => $$("select", ly).forEach(s => { s.value = s._a; s.style.outline = "3px solid var(--ok)"; }) }, "👀 Show the words"));
  mg.append(row, ly, fb); body.appendChild(mg);
}

/* ---------- 8. After midnight ---------- */
CH[7] = function (h, body, ci) {
  body.appendChild(lead("The clock has struck twelve. What do people do now? Open the cards to discover local habits and good-luck traditions.", "Minuit a sonné. Que fait-on maintenant ? Ouvrez les cartes pour découvrir les habitudes locales et les porte-bonheur."));
  const g = el("div", { class: "trads" }); h.trad.forEach(([e, t, d]) => { const b = el("button", { class: "trad", type: "button" }, `<span>${e}</span><b>${t}</b><p>${d}</p>`); b.addEventListener("click", () => { if (!b.classList.contains("on")) { b.classList.add("on"); SFX.bell(); } speak(t + ". " + d); }); g.appendChild(b); }); body.appendChild(g);
  /* match */
  const mg = miniGameBox("What does it mean?", "Click something on the left, then its meaning on the right."); const w = el("div", { class: "match" }), L = el("div"), Rr = el("div"), fb = el("div", { class: "fb" }); let sel = null, n = 0;
  shuffle(h.luck).forEach(p => { const b = el("button", { class: "opt big-opt", type: "button" }, p[0]); b._p = p; b.addEventListener("click", () => { sel = b; $$(".opt", L).forEach(x => x.classList.toggle("sel", x === b)); speak(p[0]); }); L.appendChild(b); });
  shuffle(h.luck).forEach(p => { const b = el("button", { class: "opt big-opt", type: "button" }, p[1]); b.addEventListener("click", () => { if (!sel) { toast("👈 First choose something on the left."); return; } if (sel._p === p) { [sel, b].forEach(x => { x.classList.remove("sel"); x.classList.add("right"); x.disabled = true; }); SFX.ok(); sel = null; n++; fb.className = "fb ok"; fb.textContent = "✅ Yes!"; if (n === h.luck.length) { fb.textContent = "🍀 All correct. Good luck for the whole year!"; markChapter(ci); } } else { SFX.no(); b.classList.add("shake"); setTimeout(() => b.classList.remove("shake"), 400); fb.className = "fb no"; fb.textContent = "❌ Try again!"; } }); Rr.appendChild(b); });
  w.append(L, Rr); mg.append(w, fb); body.appendChild(mg);
  body.appendChild(orderGame("Say goodbye politely", "It's late. Put the conversation in the right order to leave the party nicely.", ["You: Well, it's getting late. I'd better go.", `${h.host.name}: Already? Oh, stay a little longer!`, "You: I'd love to, but I have to get up tomorrow.", `${h.host.name}: OK. How are you getting home?`, "You: I'm taking a taxi. Thank you so much for having me!", `${h.host.name}: It was a pleasure. Text me when you get home!`]));
};
function orderGame(title, instr, lines, onDone) {
  const mg = miniGameBox(title, instr), ol = el("ol", { class: "steps-done" }), pool = el("div", { class: "steps-pool" }), fb = el("div", { class: "fb" }); let n = 0, er = 0;
  shuffle(lines.map((s, i) => [s, i])).forEach(([s, i]) => { const b = el("button", { class: "step-chip", type: "button" }, s); b.addEventListener("click", () => { if (i === n) { n++; ol.appendChild(el("li", {}, s)); b.remove(); SFX.ok(); speak(s.replace(/^[^:]{1,14}: /, "")); if (n === lines.length) { fb.className = "fb ok"; fb.textContent = `🎉 Perfect order! (${er} mistake${er === 1 ? "" : "s"})`; onDone && onDone(); } } else { er++; SFX.no(); b.classList.add("shake"); setTimeout(() => b.classList.remove("shake"), 400); } }); pool.appendChild(b); });
  mg.append(ol, pool, fb); return mg;
}

/* ---------- 9. New Year's Day ---------- */
CH[8] = function (h, body, ci) {
  body.appendChild(lead(`Good morning! It's January 1st in ${h.city}. What do people do today? Click to join in.`, `Bonjour ! C’est le 1er janvier ${IN_FR[h.key]}. Que fait-on aujourd’hui ? Cliquez pour participer.`));
  const st = el("div", { class: "stage st-tall" }, citySVG(h.key, "day")); st.appendChild(el("div", { class: "stage-title" }, `January 1st, 11 am · ${h.temp}`)); const sp = el("div", { class: "hotspots" }), info = el("div", { class: "spot-info" }, "👆 Click on an activity.");
  h.day.forEach(([e, t, d]) => { const b = el("button", { class: "hotspot", type: "button" }, `<span>${e}</span><small>${t}</small>`); b.addEventListener("click", () => { $$(".hotspot", sp).forEach(x => x.classList.toggle("on", x === b)); SFX.pop(); info.innerHTML = `<b>${e} ${t}</b><p>${d}</p>`; info.appendChild(sayBtn(t + ". " + d)); }); sp.appendChild(b); }); st.appendChild(sp); body.append(st, info);
  const mg = miniGameBox("Photos of last night", "Look at the photos on your phone and tell the story. Write each verb in the past simple."), g = el("div", { class: "photos" }); let n = 0; const done = new Set();
  PHOTOS.forEach(([e, s, a], i) => { const [p, q] = s.replace("Mia", h.host.name).split("___"), c = el("div", { class: "photo" }, `<div class="ph-pic">${e}</div>`), l = el("div", {}), inp = el("input", { class: "gap-input", autocomplete: "off", autocapitalize: "off", spellcheck: "false", "aria-label": "verb in the past" }), b = el("button", { class: "btn small", type: "button" }, "✔"), hb = el("button", { class: "btn ghost small", type: "button", title: "Show the answer" }, "👀"); const full = p + a + q.replace(/ \([^)]*\)/, "");
    const win = () => { inp.value = a; inp.classList.remove("no"); inp.classList.add("ok"); c.classList.add("ok"); if (!done.has(i)) { done.add(i); if (++n === PHOTOS.length) markChapter(ci); } speak(full); }; const check = () => { if (matches(inp.value, a)) { SFX.ok(); win(); } else { SFX.no(); inp.classList.add("no"); } };
    b.addEventListener("click", check); inp.addEventListener("keydown", x => { if (x.key === "Enter") check(); }); hb.addEventListener("click", win); l.append(p, inp, q); c.append(l, b, hb, sayBtn(full.replace(a, "blank"))); $(".say", c).remove(); g.appendChild(c); }); mg.appendChild(g); body.appendChild(mg);
  body.appendChild(orderGame("Tell the whole story", "Put the evening in the right order. Look at the linking words: first, then, just before, at, after that, finally.", [`First, ${h.host.name} welcomed us at the door.`, `Then we ate ${h.foods[0]} and ${h.foods[1]}.`, "Just before midnight, we all got ready to count.", `At midnight, we watched the fireworks and hugged.`, "After that, we danced for hours.", `Finally, on New Year's Day, ${h.dayEvent}.`]));
};

/* ---------- 10. Resolutions ---------- */
CH[9] = function (h, body, ci) {
  body.appendChild(lead("A new year, a fresh start! What would you like to change? Choose a resolution and find out what you can actually do to keep it.", "Une nouvelle année, un nouveau départ ! Choisissez une bonne résolution et découvrez ce que vous pouvez vraiment faire pour la tenir."));
  const g = el("div", { class: "res-grid" }), pan = el("div", { class: "card res-panel" }, "<p>👆 Choose a resolution.</p>"); body.append(g, pan);
  const wall = el("div", { class: "plan" });
  const drawPlan = () => { wall.innerHTML = `<h4>📌 My wishing wall</h4><p class="tiny">In New York, people write their wishes on small pieces of paper. They become part of the confetti at midnight!</p>`; if (!state.plan.length) wall.appendChild(el("p", { class: "tiny" }, "Your wall is empty. Add your first resolution!")); const w = el("div", { class: "notes" }); state.plan.forEach((t, i) => { const n = el("div", { class: "note n" + i % 4 }, ""); n.append(el("span", {}, "")); $("span", n).textContent = t; const x = el("button", { type: "button", class: "note-x", "aria-label": "Remove" }, "✕"); x.addEventListener("click", () => { state.plan.splice(i, 1); save(); drawPlan(); }); n.append(sayBtn(t), x); w.appendChild(n); }); wall.appendChild(w); if (state.plan.length) wall.appendChild(el("button", { class: "btn ghost small", onclick: () => copyText(state.plan.join("\n")) }, "📋 Copy my resolutions")); };
  RESOLUTIONS.forEach(r => { const b = el("button", { class: "res", type: "button" }, `<span>${r.i}</span><b>${r.t}</b><small class="fr">${r.fr}</small>`); b.addEventListener("click", () => {
    $$(".res", g).forEach(x => x.classList.toggle("on", x === b)); SFX.pop(); pan.innerHTML = `<h4>${r.i} How can you ${r.t.replace(/\bmy\b/g, "your")}?</h4><p>Which of these steps are realistic? Click to choose <b>one</b>. Careful: one idea isn't very serious!</p>`;
    let step = null, when = RES_WHEN[0], start = RES_START[0][0]; const o = el("div", { class: "opts col" }), fb = el("div", { class: "fb" });
    shuffle([...r.s, r.no]).forEach(s => { const x = el("button", { class: "opt big-opt", type: "button" }, s); x.addEventListener("click", () => { if (s === r.no) { SFX.no(); fb.className = "fb no"; fb.textContent = "😂 Hmm, that's not very realistic. Choose a small step!"; x.classList.add("wrongpick"); x.disabled = true; return; } step = s; $$(".opt", o).forEach(y => y.classList.toggle("sel", y === x)); SFX.ok(); fb.textContent = ""; upd(); }); o.appendChild(x); });
    const f = el("div", { class: "builder" }, `<label>How do you want to say it?<select class="r-st">${RES_START.map(x => `<option value="${x[0]}">${x[0]}… (${x[1]})</option>`).join("")}</select></label>`); const out = el("div", { class: "spot-info hidden" });
    const text = () => `${start} ${r.t}. To start, I'm going to ${step}.`;
    const upd = () => { if (!step) return; out.classList.remove("hidden"); out.innerHTML = `🗣️ <b>${text()}</b> `; const rr = el("div", { class: "btn-row" }); rr.append(sayBtn(text()), el("button", { class: "btn gold small", onclick: () => { if (!state.plan.includes(text())) state.plan.push(text()); save(); drawPlan(); SFX.win(); markChapter(ci, "🎯 Your resolution is on the wall!"); wall.scrollIntoView({ behavior: "smooth", block: "center" }); } }, "📌 Add it to my wall")); out.appendChild(rr); };
    f.addEventListener("change", () => { start = $(".r-st", f).value; upd(); });
    const pb = el("div", { class: "problem" }); [["😩", r.p[0]], ["💡", r.p[1]]].forEach(([e, t]) => { const l = el("div", { class: "dm-line" + (e === "💡" ? " you" : "") }, `<span>${e}</span><span>${t}</span>`); l.appendChild(sayBtn(t)); pb.appendChild(l); });
    pan.append(o, fb, f, out, el("h4", {}, "What if it's difficult?"), pb); }); g.appendChild(b); });
  drawPlan(); body.appendChild(wall);
  body.appendChild(sortGame("Clear plan or empty promise?", "A good resolution is clear: what, when, how often? Decide!", [["I'm going to be better.", "V", "Better at what?"], ["I'm going to walk for twenty minutes every day.", "C", "We know what, how long and how often."], ["I'd like to do some sport, maybe, one day.", "V", "When? Which sport?"], ["I've decided to save 50 euros a month.", "C", "It's easy to check."], ["I want to be a completely new person.", "V", "It's too big!"], ["I'm going to call my grandmother every Sunday.", "C", "A small and regular step."], ["I'll eat less of everything.", "V", "Less of what?"], ["I'm going to read ten pages before bed.", "C", "Small, clear and easy to remember."]], [["C", "🎯 Clear plan", ""], ["V", "☁️ Empty promise", "red"]]));
};

/* ---------- 11. Thank you ---------- */
CH[10] = function (h, body, ci) {
  body.appendChild(lead(`Your trip to ${h.city} is almost over. Write a thank-you note to ${h.host.name} and ${h.partner.name}, choose how to send it, and wish them a Happy New Year.`, `Votre séjour ${IN_FR[h.key]} touche à sa fin. Écrivez un mot de remerciement à vos hôtes et envoyez-le.`));
  const sel = (c, l, a) => `<label>${l}<select class="${c}">${a.map(x => `<option>${x}</option>`).join("")}</select></label>`;
  const f = el("div", { class: "builder" }, sel("a", "Thank you for…", ["inviting me to your party", "having me", "the wonderful evening", "making me feel at home"]) + sel("b", "I had…", ["a wonderful time", "so much fun", "an unforgettable night"]) + sel("c", "I loved…", [...h.foods.map(x => "the " + x), "the music", "the fireworks"]) + sel("d", "My favourite moment was…", ["the countdown", "dancing with everybody", "your toast", "singing Auld Lang Syne", "watching the fireworks together"]) + sel("e", "My wish for you", ["health and happiness", "success and good luck", "lots of love and laughter", "a year full of adventures"]) + sel("g", "Ending", ["Next year, it's my turn to host!", "I hope to see you in France soon!", "Let's stay in touch!"]));
  const note = el("textarea", { class: "letter", rows: 11, "aria-label": "Your note" }), v = c => $("select." + c, f).value; const upd = () => { note.value = `Dear ${h.host.name} and ${h.partner.name},\n\nThank you so much for ${v("a")}. I had ${v("b")}! I loved ${v("c")}, and my favourite moment was ${v("d")}.\n\nI wish you ${v("e")} in ${YEAR}. ${v("g")}\n\nHappy New Year!\n${YOU()}`; }; f.addEventListener("change", upd); upd();
  body.append(f, note, el("p", { class: "tiny" }, "✏️ You can change the text yourself in the box."));
  const st = el("div", { class: "stage small-stage" }, citySVG(h.key, "day")), me = person(state.av || "🙂", YOU(), "", { cls: "pos-left" }), hp = person(h.host.av, h.host.name, "", { cls: "pos-right" }); st.append(me, hp);
  let m = MEDIUMS[0], busy = false; const mrow = el("div", { class: "medium-row" }); MEDIUMS.forEach((x, k) => { const b = el("button", { class: "medium" + (k ? "" : " active"), type: "button" }, `<span>${x.icon}</span>${x.name}`); b.addEventListener("click", () => { m = x; $$(".medium", mrow).forEach(y => y.classList.toggle("active", y === b)); }); mrow.appendChild(b); });
  const fin = el("div", { class: "finale hidden" }), next = CITY_ORDER[(CITY_ORDER.indexOf(h.key) + 1) % 6];
  const send = el("button", { class: "btn red big" }, "📤 Send my note"); send.addEventListener("click", () => { if (busy) return; busy = true; fly(st, [14, 40], [80, 40], m.fly, 1300, () => { busy = false; $(".p-av", hp).textContent = "🥰"; bubble(hp, "How lovely! Thank you for coming. Happy New Year!"); fin.classList.remove("hidden"); markChapter(ci, "💌 Your trip is complete!"); confetti(40); }); });
  const row = el("div", { class: "btn-row" }); row.append(el("button", { class: "btn small", onclick: () => speak(note.value) }, "🔊 Read it to me"), el("button", { class: "btn ghost small", onclick: () => copyText(note.value) }, "📋 Copy"));
  fin.innerHTML = `<h3>🎆 You've celebrated New Year in ${h.city}!</h3><p>Midnight is still travelling around the world. Follow it!</p>`; fin.append(el("button", { class: "btn gold", onclick: () => { state.home = next; state.chap = 0; save(); if (hasVoice(CITIES[next].lang)) $("#accentSel").value = CITIES[next].lang; showHome(); $("#panel-experience").scrollIntoView({ behavior: "smooth" }); } }, `✈️ Fly to ${CITIES[next].city}`), " ", el("button", { class: "btn ghost", onclick: leaveHome }, "🌍 See all the cities"));
  body.append(row, el("h4", {}, "How do you want to send it?"), mrow, send, st, fin);
};
/* =========================================================
   7c. THE MIDNIGHT MAP, the passport and the culture quiz
   ========================================================= */
const mapX = lon => (lon + 180) * 1000 / 360, mapY = lat => (84 - lat) * 1000 / 360;
function hourLabel(h) { const day = h >= 24 ? "January 1st" : "December 31st", x = ((h % 24) + 24) % 24, m = x % 1 ? "30" : "00", n = Math.floor(x); return `${n % 12 || 12}:${m} ${n < 12 ? "am" : "pm"}, ${day}`; }
function renderCulture() {
  const a = $("#cultureArea"); a.innerHTML = "";
  /* ---- 1. map ---- */
  const c = el("div", { class: "card map-card" }, `<h3>🌐 Follow midnight around the world</h3><p>Midnight travels for more than a whole day! Move the slider, press play, or click on a light.</p><p class="fr">Minuit voyage pendant plus d’une journée ! Déplacez le curseur, appuyez sur lecture ou cliquez sur une lumière.</p>`);
  const map = el("div", { class: "worldmap" });
  map.innerHTML = `<svg viewBox="0 0 1000 395" role="img" aria-label="World map"><defs><linearGradient id="ngt" x1="0" x2="1"><stop offset="0" stop-color="#ffc94d" stop-opacity=".55"/><stop offset=".25" stop-color="#ff5fa8" stop-opacity=".22"/><stop offset="1" stop-color="#8d5cff" stop-opacity=".12"/></linearGradient></defs>
    <path class="land" d="${LAND}"/><rect class="newyear" y="0" height="395" x="1000" width="0" fill="url(#ngt)"/><line class="midline" y1="0" y2="395" x1="1000" x2="1000"/></svg>`;
  const info = el("div", { class: "map-info" }), dots = STOPS.map((s, i) => { const b = el("button", { class: "dot", type: "button", "aria-label": s[0] }, `<i></i><span>${s[1]}</span>`); b.style.left = mapX(s[2]) / 10 + "%"; b.style.top = mapY(s[3]) / 3.95 + "%"; b.addEventListener("click", () => { stop(); go(i, true); }); map.appendChild(b); return b; });
  const slide = el("input", { type: "range", min: 0, max: STOPS.length - 1, value: 0, class: "clock-range", "aria-label": "Follow midnight" });
  const play = el("button", { class: "btn red" }, "▶ Watch midnight travel"); let cur = 0, timer = null;
  const stop = () => { clearInterval(timer); timer = null; play.innerHTML = "▶ Watch midnight travel"; };
  const go = (i, talk) => {
    cur = i; slide.value = i; const s = STOPS[i], lon = Math.max(-180, Math.min(180, (24 - s[4]) * 15)), x = mapX(lon);
    $(".newyear", map).style.x = x + "px"; $(".newyear", map).setAttribute("x", x); $(".newyear", map).setAttribute("width", 1000 - x); $(".midline", map).setAttribute("x1", x); $(".midline", map).setAttribute("x2", x);
    dots.forEach((d, j) => { d.classList.toggle("lit", j <= i); d.classList.toggle("now", j === i); });
    info.innerHTML = `<div class="mi-top"><span>${s[1]}</span><div><b>${s[0]}</b><small>When it's midnight here, it's <b>${hourLabel(s[4])}</b> in London and <b>${hourLabel(s[4] + 1)}</b> in Paris.</small></div></div><p>${s[5]}</p>`; $(".mi-top", info).appendChild(sayBtn(s[0] + ". " + s[5]));
    if (talk) speak(s[0] + ". " + s[5]);
  };
  slide.addEventListener("input", () => { stop(); go(+slide.value); SFX.pop(); });
  play.addEventListener("click", () => { if (timer) return stop(); play.innerHTML = "⏸ Pause"; if (cur >= STOPS.length - 1) go(0); SFX.pop(); timer = setInterval(() => { if (!map.isConnected || !map.offsetParent) return stop(); if (cur >= STOPS.length - 1) { stop(); confetti(25); return; } go(cur + 1); tone(500 + cur * 40, .15, "triangle", .06); }, 3200); });
  const row = el("div", { class: "btn-row" }); row.append(play, el("button", { class: "btn ghost", onclick: () => { stop(); go(Math.max(0, cur - 1)); } }, "◀"), el("button", { class: "btn ghost", onclick: () => { stop(); go(Math.min(STOPS.length - 1, cur + 1)); } }, "▶"));
  c.append(map, slide, row, info); a.appendChild(c); go(0);
  /* ---- 2. live board ---- */
  const bd = el("div", { class: "board" }, `<h3>🛫 Live board: time until the next New Year</h3>`); CITY_ORDER.forEach(k => { const h = CITIES[k]; bd.appendChild(el("div", { class: "bd-row" }, `<span class="bd-code">${h.code}</span><span class="bd-city">${h.flag} ${h.city}</span><b data-tz="${h.tz}">${countdownText(h.tz)}</b>`)); }); a.appendChild(bd);
  /* ---- 3. passport ---- */
  state.passport = state.passport || {};
  const pp = el("div", { class: "card passport" }, `<h3>🛂 Your New Year passport</h3><p>For each topic, turn over the six cards. When all six are open, you get a stamp! <span class="pill" id="stampCount"></span></p>`), g = el("div", { class: "pp-grid" });
  const count = () => { $("#stampCount", pp).textContent = `🏅 ${Object.keys(state.passport).length}/${COMPARE_TOPICS.length} stamps`; };
  const IC = ["🌤️", "⏳", "🍽️", "🎉", "🍀", "📅", "🗓️"];
  COMPARE_TOPICS.forEach((t, ti) => { const r = el("div", { class: "pp-row" + (state.passport[ti] ? " stamped" : "") }, `<div class="pp-topic">${IC[ti]} ${t[0]}<span class="stamp">🏅</span></div>`), seen = new Set(); CITY_ORDER.forEach((k, n) => { const f = el("button", { class: "flip", type: "button", "aria-label": `${CITIES[k].city}: ${t[0]}` }, `<div class="flip-in"><div class="flip-front">${CITIES[k].flag}<small>${CITIES[k].city}</small></div><div class="flip-back">${t[n + 1]}</div></div>`); f.addEventListener("click", () => { f.classList.toggle("on"); SFX.pop(); if (!f.classList.contains("on")) return; speak(t[n + 1]); seen.add(k); if (seen.size === 6 && !state.passport[ti]) { state.passport[ti] = true; r.classList.add("stamped"); SFX.ok(); save(); count(); if (Object.keys(state.passport).length === COMPARE_TOPICS.length) { confetti(); toast("🛂 Your passport is complete!"); } } }); r.appendChild(f); }); g.appendChild(r); });
  pp.appendChild(g); a.appendChild(pp); count();
  /* ---- 4. table ---- */
  const det = el("details", { class: "key-phrases" }, "<summary>📊 See everything in one table (easy to print)</summary>"), tw = el("div", { class: "table-wrap" });
  tw.innerHTML = `<table class="compare"><thead><tr><th></th>${CITY_ORDER.map(k => `<th>${CITIES[k].flag} ${CITIES[k].city}</th>`).join("")}</tr></thead><tbody>${COMPARE_TOPICS.map(t => `<tr>${t.map(x => `<td>${x}</td>`).join("")}</tr>`).join("")}</tbody></table>`; det.appendChild(tw); a.appendChild(det);
  a.appendChild(el("p", { class: "tiny on-dark" }, "Every family is different! This is what many people do, not what everybody does."));
  /* ---- 5. quiz ---- */
  const q = el("div"), names = CITY_ORDER.map(k => CITIES[k].city); a.appendChild(q);
  renderExercise(q, { id: "culture", title: "Which city is it?", level: 1, instr: "Read each sentence and choose the city.", type: "mcq", items: CULTURE_QUIZ.map(([s, k], i) => { const n = CITIES[k].city; return [s, [n, ...names.filter((x, j) => x !== n).sort((x, y) => ((names.indexOf(x) + i) % 6) - ((names.indexOf(y) + i) % 6)).slice(0, 3)], "Look at your passport!"]; }) });
}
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
  $("#catIntro").textContent = $("#vocabSearch").value ? "Search results" : (cat ? cat.intro : "All the New Year words in one place!");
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
   8. GAMES
   ========================================================= */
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

function gameSort() {
  const { card, pills } = gameShell("🍽️ Sort the Party Food", "Drag each dish to the right city. On a phone or tablet: tap a dish, then tap a basket. Several dishes can go in each basket!");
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
    res.textContent = `✅ ${good}/${items.length}` + (left ? ` · ${left} dish(es) still in the bank` : "");
    if (!left) { const s = good === items.length ? 3 : good >= 9 ? 2 : good >= 6 ? 1 : 0; award("sort", s); if (good === items.length) res.textContent += " 🎉 ⭐⭐⭐"; }
  } }, "✔ Check"), el("button", { class: "btn ghost", onclick: gameSort }, "♻️ Restart"));
  pills.appendChild(pill("12 dishes"));
  card.append(bank, bins, row, res);
}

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
  sec("🧑‍💻 Play on your own", "Practise alone, between lessons. Win up to 3 stars ⭐ in each game.", GAMES, "solo");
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
  const { card, pills } = liveShell("🏆 The New Year Quiz Show", "Two teams (teacher vs learner, or two learners). Choose a category and a value. Answer correctly to win the points! The teacher clicks 'Show the answer' and gives the points.");
  QS = QS || { a: "Team Midnight 🌙", b: "Team Sunrise 🌅", sa: 0, sb: 0, used: {} };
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
      ctx.save(); ctx.translate(190, 190); ctx.rotate(wheelRot + (i + .5) * A); ctx.fillStyle = "#fff"; ctx.font = "600 15px Figtree, sans-serif"; ctx.textAlign = "right"; ctx.fillText(s.name, 168, 5); ctx.restore();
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
  const { card, pills } = liveShell("🤐 Party Taboo", "One person sees the card and describes the word WITHOUT saying it or the 4 taboo words. The other person guesses. 60 seconds per round! (On Google Meet: the learner describes, or the teacher hides the card for the guesser.)");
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
function liveBag() {
  const { card } = liveShell("🎒 What's in the Party Bag? (20 questions)", "The teacher (or the learner) secretly looks at the mystery object with 'Peek'. The other person asks yes/no questions to guess it. Maximum 20 questions!");
  let gift = null, n = 0;
  const box = el("div", { class: "mystery" }, "🎒"); const info = el("div", { class: "center" });
  const counter = pill("Questions: 0/20");
  const log = el("div", { class: "gift-log" });
  const row = el("div", { class: "btn-row", style: "justify-content:center" });
  const wrapBtn = el("button", { class: "btn red" }, "🎒 Hide a new object");
  const peek = el("button", { class: "btn ghost" }, "👀 Peek (secret!)");
  wrapBtn.addEventListener("click", () => { gift = MYSTERY_ITEMS[Math.floor(Math.random() * MYSTERY_ITEMS.length)]; n = 0; counter.textContent = "Questions: 0/20"; log.innerHTML = ""; box.textContent = "🎒"; box.classList.remove("open"); info.textContent = "A new object is in the bag!"; SFX.pop(); });
  peek.addEventListener("click", () => { if (!gift) return; box.textContent = gift[0]; info.textContent = gift[1]; setTimeout(() => { box.textContent = "🎒"; info.textContent = "Shhh! 🤫"; }, 1600); });
  const ans = (yes) => { if (!gift) return; n++; counter.textContent = `Questions: ${n}/20`; log.prepend(el("span", { class: "chip " + (yes ? "ok" : "no") }, `${n}. ${yes ? "Yes ✅" : "No ❌"}`)); yes ? SFX.ok() : SFX.no(); if (n >= 20) { info.innerHTML = "⏰ 20 questions! Last guess…"; } };
  const reveal = el("button", { class: "btn gold" }, "🎉 Open the bag");
  reveal.addEventListener("click", () => { if (!gift) return; box.textContent = gift[0]; box.classList.add("open"); info.innerHTML = `It's <b>${gift[1]}</b>! Found in ${n} questions.`; speak("It's " + gift[1] + "!"); SFX.win(); award("bag", n <= 10 ? 3 : n <= 15 ? 2 : 1); });
  row.append(wrapBtn, peek, el("button", { class: "btn", onclick: () => ans(true) }, "✅ Yes"), el("button", { class: "btn red", onclick: () => ans(false) }, "❌ No"), reveal);
  const helpers = el("div", { class: "card" }, "<h4>💡 Questions you can ask</h4>");
  const hl = el("div", { class: "opts" });
  ITEM_QUESTIONS.forEach(q => { const b = el("button", { class: "opt" }, q); b.addEventListener("click", () => speak(q)); hl.appendChild(b); });
  helpers.appendChild(hl);
  const cRow = el("div", { class: "btn-row", style: "justify-content:center" }); cRow.appendChild(counter);
  card.append(box, info, cRow, row, log, helpers);
}

/* ---- Two truths ---- */
function liveTruths() {
  const { card } = liveShell("🤥 Two Truths and a Lie", "Read the three sentences: two are true, one is a lie. Find the lie! Then play with your teacher: say 3 sentences about YOUR year (2 true, 1 false) and let the other person guess.");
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
  const yourTurn = () => el("div", { class: "card" }, `<h4>🗣️ Your turn!</h4><p>Tell your teacher three sentences about your year. Two are true, one is false!</p><ul><li>Every year, I… / When I was a child, I…</li><li>Last New Year's Eve, I… / I've never…</li><li>My family always… / On January 1st, we…</li></ul><p><b>Guesser:</b> “I think number 2 is the lie, because…”</p>`);
  card.append(area, yourTurn()); draw();
}

/* ---- Bingo ---- */
function liveBingo() {
  const { card, pills } = liveShell("🎯 New Year Bingo", "Each player has a card. The caller (the teacher, or the computer 🔊) reads a DEFINITION. If you have the word, click it! Line, column or diagonal = BINGO!");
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

/* ---- 1. The twelve chimes ---- */
function gameChimes() {
  state.chimes = state.chimes || {};
  const { card, pills } = gameShell("🔔 The Twelve Chimes", "Make the clock strike midnight! Answer the twelve questions around the clock. Each correct answer rings the bell.");
  const sp = pill(""), again = el("button", { class: "btn ghost small", onclick: () => { state.chimes = {}; save(); gameChimes(); } }, "↺ Start again"); pills.append(sp, again);
  const clock = el("div", { class: "chime-clock" }, `<div class="ch-hand"></div><div class="ch-mid"></div>`), box = el("div", { class: "chime-q" }, "<p>👆 Click on a number.</p>"), wrap = el("div", { class: "chime-wrap" }); wrap.append(clock, box); card.appendChild(wrap);
  const upd = () => { const n = Object.keys(state.chimes).length, good = Object.values(state.chimes).filter(Boolean).length; sp.textContent = `🔔 ${good}/12`; $(".ch-hand", clock).style.transform = `rotate(${n * 30}deg)`; $(".ch-mid", clock).textContent = n === 12 ? "🎆" : "🕛"; if (n === 12) { const s = good >= 11 ? 3 : good >= 8 ? 2 : 1; award("chimes", s); box.innerHTML = `<div class="result-big">🎆 It's midnight! ${good}/12 ${"⭐".repeat(s)}</div><p>Happy New Year!</p>`; for (let i = 0; i < 12; i++) tone(164.8, 1.4, "sine", .12, i * .8); } };
  CHIMES.forEach(([q, o, why], i) => { const n = i + 1, a = n * 30 * Math.PI / 180, b = el("button", { class: "ch-n" + (i in state.chimes ? (state.chimes[i] ? " ok" : " no") : ""), type: "button" }, String(n)); b.style.left = 50 + 41 * Math.sin(a) + "%"; b.style.top = 50 - 41 * Math.cos(a) + "%"; b.addEventListener("click", () => {
    if (i in state.chimes) { toast(why); return; } $$(".ch-n", clock).forEach(x => x.classList.toggle("on", x === b)); box.innerHTML = `<p class="q-text">${n}. ${q}</p>`; $(".q-text", box).appendChild(sayBtn(q)); const r = el("div", { class: "opts col" }), fb = el("div", { class: "fb" });
    shuffleOpts(o).forEach(t => { const x = el("button", { class: "opt big-opt" }, t); x.addEventListener("click", () => { const ok = t === o[0]; $$(".opt", r).forEach(y => { y.disabled = true; if (y.textContent === o[0]) y.classList.add("right"); }); if (!ok) { x.classList.add("wrongpick"); SFX.no(); } else tone(164.8, 1.6, "sine", .15); state.chimes[i] = ok; save(); b.classList.remove("on"); b.classList.add(ok ? "ok" : "no"); fb.className = "fb " + (ok ? "ok" : "no"); fb.textContent = (ok ? "🔔 Bong! " : "❌ No. ") + why; setTimeout(() => { if (box.isConnected) upd(); }, Object.keys(state.chimes).length === 12 ? 1800 : 0); }); r.appendChild(x); }); box.append(r, fb); }); clock.appendChild(b); });
  upd();
}
/* ---- 4. Ball drop: guess the word before the ball lands ---- */
let ballWon = 0, ballPlayed = 0, ballDeck = [];
function gameBall() {
  const { card, pills } = gameShell("🟡 Ball Drop", "Guess the word, letter by letter. Every wrong letter brings the ball down. Find the word before it lands!");
  if (!ballDeck.length) ballDeck = shuffle(BALL_WORDS); const [word, clue] = ballDeck.pop(); let lives = 7; const got = new Set(), sp = pill(`🏆 ${ballWon}/${ballPlayed}`); pills.appendChild(sp);
  const pole = el("div", { class: "pole" }, `<div class="pole-ball"></div><div class="pole-base">🌃</div>`), right = el("div", { class: "ball-right" }), w = el("div", { class: "hang-word" }), keys = el("div", { class: "keys" }), fb = el("div", { class: "result-big" }), info = el("p", {}, `💡 <b>Clue:</b> ${clue} <span class="pill red">❤️ <b class="bl">7</b></span>`); info.appendChild(sayBtn(clue));
  const draw = () => { w.innerHTML = word.split(" ").map(x => `<span>${x.split("").map(c => `<i>${got.has(c) ? c : ""}</i>`).join("")}</span>`).join(""); };
  const end = ok => { ballPlayed++; if (ok) ballWon++; sp.textContent = `🏆 ${ballWon}/${ballPlayed}`; $$(".key", keys).forEach(k => k.disabled = true); fb.innerHTML = (ok ? "🎉 You did it!" : `💥 The ball has landed! The word was <b>${word}</b>.`) + "<br>"; ok ? confetti(15) : 0; speak(word.toLowerCase()); award("ball", Math.min(3, ballWon)); fb.appendChild(el("button", { class: "btn", onclick: gameBall }, "🟡 Next word")); };
  "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").forEach(L => { const k = el("button", { class: "key", type: "button" }, L); k.addEventListener("click", () => { k.disabled = true; got.add(L); if (word.includes(L)) { k.classList.add("hit"); SFX.pop(); draw(); if (word.split("").every(c => c === " " || got.has(c))) end(true); } else { k.classList.add("miss"); SFX.no(); lives--; $(".bl", info).textContent = lives; $(".pole-ball", pole).style.top = (7 - lives) / 7 * 74 + "%"; if (!lives) end(false); } }); keys.appendChild(k); });
  right.append(info, w, keys, fb); const wrap = el("div", { class: "ball-wrap" }); wrap.append(pole, right); card.appendChild(wrap); draw();
}
/* ---- 8. Party poppers ---- */
let popped = 0;
function gamePoppers() {
  const { card, pills } = gameShell("🎉 Party Poppers", "Pull a party popper: you get a prediction for the New Year and a speaking challenge. Answer aloud!"), cp = pill(`🎉 ${popped} popped`); pills.appendChild(cp);
  const st = el("div", { class: "poppers" }), out = el("div", { class: "cracker-out" }); let deck = shuffle(POPPERS);
  for (let i = 0; i < 5; i++) { const b = el("button", { class: "popper", type: "button", "aria-label": "Pull the party popper" }, "🎉"); b.addEventListener("click", () => { if (!deck.length) deck = shuffle(POPPERS); const [pre, ch] = deck.pop(); b.classList.remove("bang"); void b.offsetWidth; b.classList.add("bang"); tone(120, .2, "square", .1); popped++; cp.textContent = `🎉 ${popped} popped`; award("poppers", Math.min(3, Math.floor(popped / 3))); out.innerHTML = `<p><b>🔮 Your prediction for ${YEAR}:</b><br>${pre} </p><p><b>🎤 Your challenge:</b><br>${ch} </p>`; const P = $$("p", out); P[0].appendChild(sayBtn(pre)); P[1].appendChild(sayBtn(ch)); out.classList.remove("show"); void out.offsetWidth; out.classList.add("show"); confetti(18); }); st.appendChild(b); }
  card.append(st, out);
}
/* ---- 9. Taxi race ---- */
function gameTaxi() {
  const { card, pills } = gameShell("🚕 Taxi to Midnight", "It's 11:50 pm and you're still in the taxi! Each correct answer moves you closer to the party. True or false?"), qs = shuffle(TRUE_FALSE).slice(0, 10); let i = 0, score = 0, lock = false;
  const sp = pill("✅ 0/10"); pills.appendChild(sp); const tr = el("div", { class: "taxi-track" }, `<span class="taxi">🚕</span><span class="party-end">🥳</span>`), q = el("p", { class: "q-text center taxi-q" }), bt = el("div", { class: "tf-btns" }), fb = el("div", { class: "fb center" });
  const show = () => { lock = false; if (i >= 10) { bt.remove(); const s = score >= 9 ? 3 : score >= 7 ? 2 : score >= 5 ? 1 : 0; award("taxi", s); q.innerHTML = `<span class="result-big">${score >= 7 ? "🎉 You're just in time!" : "🕛 You missed the countdown!"} ${score}/10 ${"⭐".repeat(s)}</span>`; fb.innerHTML = ""; fb.appendChild(el("button", { class: "btn", onclick: gameTaxi }, "🚕 Drive again")); return; } q.textContent = qs[i][0] + " "; q.appendChild(sayBtn(qs[i][0])); };
  const ans = v => { if (lock || i >= 10) return; lock = true; const ok = qs[i][1] === v; if (ok) { score++; $(".taxi", tr).style.left = score * 8.4 + "%"; SFX.ok(); fb.className = "fb ok center"; fb.textContent = "✅ Correct!"; } else { SFX.no(); fb.className = "fb no center"; fb.textContent = `❌ No, it's ${qs[i][1] ? "TRUE" : "FALSE"}.`; } sp.textContent = `✅ ${score}/10`; i++; setTimeout(show, 1000); };
  bt.append(el("button", { class: "btn", onclick: () => ans(true) }, "✅ TRUE"), el("button", { class: "btn red", onclick: () => ans(false) }, "❌ FALSE")); card.append(tr, q, bt, fb); show();
}
/* ---- 10. Firework pop ---- */
let popSet = 0;
function gamePop() {
  const S = POP_SETS[popSet++ % POP_SETS.length], { card, pills } = gameShell("🎆 Firework Pop", `Words are flying into the sky! Click only the <b>${S.name}</b>. Be quick, but be careful: you have three lives.`); let score = 0, lives = 3, run = false, made = 0;
  const sp = pill("🎆 0"), lp = pill("❤️❤️❤️", "red"); pills.append(sp, lp); const sky = el("div", { class: "pop-sky" }), cv = el("canvas", { class: "fw", "aria-hidden": "true" }), go = el("button", { class: "btn red big" }, `▶ Start: ${S.name}`), res = el("div", { class: "result-big" }); sky.append(cv, go); card.append(sky, res); const fw = new Fireworks(cv);
  const deck = shuffle([...S.ok.map(x => [x, 1]), ...S.no.map(x => [x, 0])]);
  const end = () => { if (!run) return; run = false; $$(".pop-w", sky).forEach(x => x.remove()); const s = score >= 9 ? 3 : score >= 6 ? 2 : score >= 3 ? 1 : 0; award("pop", s); res.innerHTML = `🎆 ${score}/10 ${"⭐".repeat(s)}<br>`; const missed = S.ok; res.appendChild(el("p", { class: "tiny" }, `The ${S.name}: ${missed.join(", ")}.`)); res.appendChild(el("button", { class: "btn", onclick: gamePop }, "🎆 Next category")); };
  const lose = () => { lives--; lp.textContent = "❤️".repeat(Math.max(0, lives)) || "💔"; SFX.no(); if (lives <= 0) end(); };
  const spawn = () => { if (!run || !sky.isConnected) return; if (made >= deck.length) { setTimeout(end, 7200); return; } const [w, ok] = deck[made++], b = el("button", { class: "pop-w", type: "button" }, w); b.style.left = 4 + Math.random() * 62 + "%"; b.style.setProperty("--h", Math.floor(Math.random() * 360)); let hit = false; b.addEventListener("click", () => { if (hit || !run) return; hit = true; const r = sky.getBoundingClientRect(), p = b.getBoundingClientRect(); if (ok) { score++; sp.textContent = "🎆 " + score; fw.fit(); fw.burst({ x: p.left - r.left + p.width / 2, y: p.top - r.top, hue: Math.random() * 360 }); fw.start(); b.remove(); } else { b.classList.add("bad"); lose(); setTimeout(() => b.remove(), 400); } }); b.addEventListener("animationend", e => { if (e.animationName === "rise") b.remove(); }); sky.appendChild(b); setTimeout(spawn, 1500); };
  go.addEventListener("click", () => { go.remove(); run = true; fw.fit(); speak("Click the " + S.name); spawn(); });
}
/* ---- Live: ten-second challenge ---- */
function liveTen() {
  const { card, pills } = liveShell("⏳ The 10-Second Challenge", "One player reads the card. The other player has ten seconds to say all the words. Did they do it? Click ✅ or ❌, then change roles."); let deck = [], t = null, s = 10, good = 0, n = 0; const sp = pill("✅ 0/0"); pills.appendChild(sp);
  const q = el("div", { class: "taboo-card" }, `<div class="tb-word">Ready?</div>`), big = el("div", { class: "big-timer huge" }, "10"), row = el("div", { class: "btn-row centered" });
  const mark = ok => { if (!n || row.dataset.done === "1") return; row.dataset.done = "1"; clearInterval(t); if (ok) { good++; SFX.win(); } else SFX.no(); sp.textContent = `✅ ${good}/${n}`; if (n >= 5) award("ten", good >= n * .7 ? 3 : good >= n * .4 ? 2 : 1); };
  row.append(el("button", { class: "btn red", onclick: () => { clearInterval(t); if (!deck.length) deck = shuffle(TEN_SEC); const c = deck.pop(); n++; row.dataset.done = "0"; q.innerHTML = `<div class="tb-word sm">${c}</div>`; speak(c); s = 10; big.textContent = s; big.classList.remove("hot"); setTimeout(() => { clearInterval(t); t = setInterval(() => { if (!big.isConnected) return clearInterval(t); s--; big.textContent = s; tone(s <= 3 ? 900 : 600, .06, "square", .05); if (s <= 3) big.classList.add("hot"); if (s <= 0) { clearInterval(t); big.textContent = "⏰"; big.classList.remove("hot"); SFX.bell(); } }, 1000); }, 2500); } }, "🃏 New card"), el("button", { class: "btn", onclick: () => mark(true) }, "✅ Yes!"), el("button", { class: "btn ghost", onclick: () => mark(false) }, "❌ Not this time")); card.append(q, big, row);
}
/* ---- Live: role-play ---- */
function liveRoles() {
  const { card, pills } = liveShell("🎭 Role-Play Cards", "Choose who is A and who is B. Read your card, then improvise for two minutes. Afterwards, look at the model answers and play again with the roles changed."); let i = 0, played = 0; const list = shuffle(ROLE_CARDS), sp = pill(""), area = el("div"); pills.appendChild(sp);
  const draw = () => { const r = list[i % list.length]; sp.textContent = `${i % list.length + 1}/${list.length}`; area.innerHTML = `<h3 class="center">${r.s}</h3><div class="roles"><div class="role ra"><b>🅰️ Player A</b><p>${r.a}</p></div><div class="role rb"><b>🅱️ Player B</b><p>${r.b}</p></div></div>`; $$(".role", area).forEach((x, k) => x.appendChild(sayBtn(k ? r.b : r.a))); const m = levelText(r.m); m.classList.add("hidden"); const row = el("div", { class: "btn-row centered" }); row.append(el("button", { class: "btn gold", onclick: () => m.classList.toggle("hidden") }, "👀 Model answers (A2 and B1)"), el("button", { class: "btn red", onclick: () => { i++; played++; award("roles", Math.min(3, played)); draw(); } }, "✅ We played it: next card ▶")); area.append(row, m); }; card.appendChild(area); draw();
}

const AVATARS = { Olivia: "👩🏼", Lucas: "👨🏻", James: "👨🏼‍💼", Sophie: "👩🏻", Waiter: "🤵🏻", Claire: "👩🏻‍🦰", Fiona: "👩🏼‍🦰", Callum: "👨🏻‍🦰", Beth: "👩🏽", Hugo: "👨🏻", Ruby: "👩🏾", Chloe: "👱🏼‍♀️", Josh: "👨🏽", Driver: "🧔🏽", Priya: "👩🏽‍💼", Oliver: "👨🏼" };
const WHEEL_COLORS = ["#c21d6a", "#4b2fb3", "#b07400", "#0f7f8c", "#7a2ea8", "#2456c7", "#c2452b", "#1b7f53"];
const WHEEL_SEGMENTS = [["My New Year", 0], ["Food", 1], ["Countries", 2], ["Luck", 3], ["The past year", 4], ["Resolutions", 5]].map(([name, k], i) => ({ name, color: WHEEL_COLORS[i], src: () => DISCUSS[k].qs.map(q => q[0]) })).concat([{ name: "Would you…?", color: WHEEL_COLORS[6], src: () => WOULD_RATHER.map(([a, b]) => `Would you rather ${a} or ${b}? Why?`) }, { name: "Challenge", color: WHEEL_COLORS[7], src: () => POPPERS.map(p => p[1]) }]);
const GAMES = [
  { id: "chimes", icon: "🔔", name: "The Twelve Chimes", sub: "Make the clock strike midnight", fn: gameChimes },
  { id: "memory", icon: "🃏", name: "Memory Match", sub: "Find the pairs", fn: gameMemory },
  { id: "scramble", icon: "🔀", name: "Word Scramble", sub: "Put the letters in order", fn: gameScramble },
  { id: "ball", icon: "🟡", name: "Ball Drop", sub: "Guess before it lands", fn: gameBall },
  { id: "speed", icon: "⚡", name: "Speed Round", sub: "60 seconds, go!", fn: gameSpeed },
  { id: "search", icon: "🔍", name: "Word Search", sub: "Find 12 words", fn: gameSearch },
  { id: "sort", icon: "🍽️", name: "Sort the Buffet", sub: "Which country is it from?", fn: gameSort },
  { id: "poppers", icon: "🎉", name: "Party Poppers", sub: "Predictions and speaking", fn: gamePoppers },
  { id: "taxi", icon: "🚕", name: "Taxi to Midnight", sub: "True or false?", fn: gameTaxi },
  { id: "pop", icon: "🎆", name: "Firework Pop", sub: "Click the right words, fast!", fn: gamePop }
];
const LIVE_GAMES = [
  { id: "quizshow", icon: "🏆", name: "New Year Quiz Show", sub: "Two teams, 25 questions", fn: liveQuizShow },
  { id: "wheel", icon: "🎡", name: "Spin the Wheel", sub: "Speaking topics", fn: liveWheel },
  { id: "taboo", icon: "🤐", name: "New Year Taboo", sub: "Describe without saying…", fn: liveTaboo },
  { id: "rather", icon: "🤔", name: "Would You Rather?", sub: "Give your opinion", fn: liveRather },
  { id: "bag", icon: "👜", name: "The Mystery Bag", sub: "20 questions", fn: liveBag },
  { id: "truths", icon: "🤥", name: "Two Truths & a Lie", sub: "Find the lie!", fn: liveTruths },
  { id: "bingo", icon: "🎯", name: "Party Bingo", sub: "Listen and mark", fn: liveBingo },
  { id: "minute", icon: "⏱️", name: "Just a Minute", sub: "Speak for 60 seconds", fn: liveMinute },
  { id: "ten", icon: "⏳", name: "10-Second Challenge", sub: "Say five things, quickly!", fn: liveTen },
  { id: "roles", icon: "🎭", name: "Role-Play Cards", sub: "Improvise, then compare", fn: liveRoles }
];
/* =========================================================
   9. RESULTS, SURVEY, START
   ========================================================= */
const SURVEY_Q = ["The lesson was clear and well organised.", "The vocabulary and grammar were useful.", "The exercises helped me practise.", "I enjoyed the games.", "I feel more confident talking about New Year in English."];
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
  lines.push("COUNTDOWN! NEW YEAR AROUND THE WORLD · SpeakEasyTisha");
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
  lines.push(""); lines.push("THE EXPERIENCE");
  Object.values(CITIES).forEach(h => lines.push(`  ${h.city} (${h.family}): ${CHAPTERS.filter((c, i) => (state.chapDone || {})[h.key + "-" + i]).length}/${NCH} chapters`));
  lines.push(`  Culture passport: ${Object.keys(state.passport || {}).length}/${COMPARE_TOPICS.length} stamps`);
  if (state.plan && state.plan.length) { lines.push(""); lines.push("MY RESOLUTIONS"); state.plan.forEach(p => lines.push("  - " + p)); }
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
  Object.values(CITIES).forEach(h => r.appendChild(el("div", { class: "sum-row" }, `<span>${h.flag} ${h.city}</span><b>${CHAPTERS.filter((c, i) => (state.chapDone || {})[h.key + "-" + i]).length}/${NCH} chapters</b>`)));
  r.appendChild(el("div", { class: "sum-row" }, `<span>🛂 Culture passport</span><b>${Object.keys(state.passport || {}).length}/${COMPARE_TOPICS.length}</b>`));
  r.appendChild(el("div", { class: "sum-row" }, `<span>🎮 Game stars</span><b>${Object.values(state.stars).reduce((a, b) => a + b, 0)}</b>`));
}
$("#copyResults").addEventListener("click", () => copyText(resultsText()));
$("#downloadResults").addEventListener("click", () => {
  const blob = new Blob(["\ufeff" + resultsText()], { type: "text/plain;charset=utf-8" });
  const a = el("a", { href: URL.createObjectURL(blob), download: `new-year-results-${(state.name || "learner").replace(/\s+/g, "-")}.txt` });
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


/* ---------- hero fireworks ---------- */
(function heroSky() {
  const cv = $("#heroSky"), fw = new Fireworks(cv), t = $("#skyToggle"); if (CALM) t.checked = false;
  const shot = () => { if (t.checked && !document.hidden && scrollY < 500) { fw.fit(); fw.launch(fw.w * (.06 + Math.random() * .88), fw.h * (.1 + Math.random() * .45), null, true); } };
  setInterval(shot, 1500); setTimeout(shot, 400);
  $(".hero").addEventListener("click", e => { if (e.target.closest("button,input,a")) return; const r = cv.getBoundingClientRect(); fw.fit(); fw.launch(e.clientX - r.left, e.clientY - r.top, null, true); });
})();
$$("[data-year]").forEach(e => { e.textContent = YEAR; });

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
