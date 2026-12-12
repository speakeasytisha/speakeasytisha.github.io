/* =========================================================
   THOMAS · SOMMELIER STUDIO — CONTENT
   All lesson content for the Studio lives here, so it can be
   edited without touching the game logic (sommelier.js).
   ========================================================= */
window.SOMM_DATA = {

  /* ---------- 1. THE TASTING RITUAL — six steps ---------- */
  ritual: [
    {
      icon: "👁", name: "Look", fr: "L’examen visuel · la robe",
      doIt: ["Hold the glass by the stem, not the bowl.", "Tilt it over something white — a napkin or a sheet of paper.", "Compare the centre of the wine (the core) with the edge (the rim)."],
      lookFor: ["Clarity: clear and bright, or slightly hazy?", "Intensity: pale, medium or deep?", "Colour — whites: lemon, gold, amber · reds: purple, ruby, garnet, tawny.", "The rim: purple = young · orange or brick = older."],
      levels: [
        "It’s a deep red colour.",
        "It’s a clear, deep ruby with a slightly purple rim, so it’s probably quite young.",
        "In the glass, it’s an inky, almost opaque ruby — and that violet rim tells me it’s a young wine that hasn’t spent long in bottle."
      ],
      guide: "First, hold your glass by the stem and tilt it over the white napkin. Look at the edge — can you see a hint of purple, or more of an orange tone?",
      us: "Nobody in the U.S. says “the robe”. Say “the colour” or “how it looks in the glass”. Then give the reason it matters: colour is a clue to age.",
      trap: ["The robe of this wine is deep.", "This wine has a deep colour."]
    },
    {
      icon: "🌀", name: "Swirl", fr: "Faire tourner le vin · l’aérer",
      doIt: ["Keep the base of the glass on the table.", "Draw small, quick circles so the wine climbs the sides.", "Watch the drops that run back down the glass."],
      lookFor: ["Swirling adds oxygen and releases the aromas.", "“Legs” or “tears” (les jambes / les larmes) show alcohol and sugar — not quality."],
      levels: [
        "Let’s swirl the wine.",
        "Give it a gentle swirl to open it up — that releases the aromas.",
        "Give it a good swirl and watch the legs: those slow tears tell us there’s a fair amount of alcohol. Contrary to popular belief, they say nothing about quality."
      ],
      guide: "Now keep the glass on the table and give it a gentle swirl — small circles, like this. Don’t worry, nobody is watching your technique!",
      us: "Americans love asking about “legs”. Have your answer ready: “They show alcohol and sweetness, not quality.” It’s a great conversation starter.",
      trap: ["Turn the wine in the glass.", "Swirl the wine in the glass."]
    },
    {
      icon: "👃", name: "Smell", fr: "Le nez · premier nez, second nez",
      doIt: ["First nose: a short sniff before swirling.", "Second nose: swirl, then put your nose right into the glass.", "Name the families first (fruit, flowers, spice…), then the details."],
      lookFor: ["Primary aromas (from the grape): fruit, flowers, herbs.", "Secondary aromas (from winemaking): butter, bread, yeast, vanilla, toast.", "Tertiary aromas (from ageing): leather, mushroom, forest floor, dried fruit, nuts."],
      levels: [
        "It smells of red fruit.",
        "On the nose, I’m getting ripe cherry and a hint of black pepper.",
        "The nose is quite expressive: ripe black cherry at first, then — once you swirl — a peppery, savoury side, with a touch of vanilla from the oak."
      ],
      guide: "Put your nose right into the glass and take a short sniff. What’s the first thing that comes to mind? There are no wrong answers.",
      us: "Use smells Americans grew up with: Granny Smith apple, grapefruit, black cherry, gingerbread, toasted marshmallow. See the Palate Decoder below.",
      trap: ["I feel cherry on the nose.", "I’m getting cherry on the nose."]
    },
    {
      icon: "👅", name: "Taste", fr: "La bouche · l’attaque, le milieu de bouche",
      doIt: ["Take a small sip and let it coat your whole mouth.", "Draw in a little air over the wine (yes, the slurp!).", "Check the structure, one element at a time."],
      lookFor: ["Sweetness: any sugar on the tip of the tongue?", "Acidity: does your mouth water?", "Tannin: a drying grip on your gums, like strong black tea.", "Alcohol: warmth at the back of the throat.", "Body: the weight — like skim milk, 2% milk or whole milk."],
      levels: [
        "It’s dry and smooth.",
        "On the palate, it’s dry and medium-bodied, with fresh acidity and soft, velvety tannins.",
        "The attack is juicy and bright; mid-palate, it fills out, and the tannins are fine-grained — present, but polished rather than grippy."
      ],
      guide: "Take a small sip and hold it in your mouth for a second. Does your mouth water? That’s the acidity. Now, do you feel a slight dryness on your gums? That’s the tannin.",
      us: "The milk comparison works brilliantly in the U.S.: “light body = skim milk, medium = 2%, full = whole milk.” Everyone gets it immediately.",
      trap: ["In mouth, it is supple.", "On the palate, it’s smooth."]
    },
    {
      icon: "⏳", name: "Finish", fr: "La finale · la longueur · les caudalies",
      doIt: ["Swallow — or spit, which is perfectly normal at a tasting.", "Count the seconds the flavour stays with you.", "Notice what remains: fruit, spice, bitterness, salinity."],
      lookFor: ["Length: short, medium, long — a long finish is usually a sign of quality.", "Character: what you taste at the very end.", "In English, we don’t count “caudalies” — we simply say “seconds”."],
      levels: [
        "The taste stays for a long time.",
        "It has a long finish, with spicy, savoury notes.",
        "The finish lingers beautifully — a good ten seconds of dark fruit and a slightly salty, mineral edge that makes you want another sip."
      ],
      guide: "Now swallow, and count with me: one, two, three… Is the flavour still there? That’s what we call the finish.",
      us: "Reassure people about spitting: “It’s completely fine — that’s what the professionals do, and it means you can taste everything.”",
      trap: ["It is long in mouth.", "It has a long finish."]
    },
    {
      icon: "🏁", name: "Conclude", fr: "La conclusion · équilibre, garde, accord",
      doIt: ["Put it all together: is it balanced? Complex? Typical of its grape or place?", "Is it ready to drink now, or will it improve with age?", "Suggest a food pairing, give your verdict — then ask for theirs."],
      lookFor: ["Balance: no element sticks out.", "Complexity: several layers of aroma and flavour.", "Ageing potential: “a wine for ageing / it will age well” (vin de garde)."],
      levels: [
        "I like it. It’s good with meat.",
        "It’s well balanced and ready to drink now; I’d pair it with a grilled steak.",
        "For me, it’s a beautifully balanced wine — drinking well now, but with the structure to improve over the next five years or so. I’d open it with a rib-eye. What’s your verdict?"
      ],
      guide: "So, what do you think? Would you drink this on its own, or with food? And would you buy a bottle?",
      us: "Americans appreciate a confident recommendation with a reason — and a question at the end so they can join in.",
      trap: ["It’s a wine of guard.", "It’s a wine that will age well."]
    }
  ],

  /* ---------- 2. CÉPAGE & CO. — French wine-speak → natural English ---------- */
  lexCats: ["Vineyard & grapes", "Cellar & winemaking", "Tasting & texture", "Label & bottle", "Service & tasting room"],
  lex: [
    // [French, English, category index, how to explain it to an American, example, faux-ami?]
    ["le cépage", "grape variety · (US) varietal", 0, "In the U.S., people usually choose wine by grape: Chardonnay, Cabernet, Pinot Noir. In France, we often choose by place.", "The main grape variety here is Chenin Blanc.", false],
    ["l’assemblage", "a blend", 0, "A wine made from several grape varieties, mixed together by the winemaker.", "Bordeaux is usually a blend of Merlot and Cabernet Sauvignon.", false],
    ["un monocépage", "a single-varietal wine", 0, "A wine made from just one grape.", "Most Burgundy reds are single-varietal Pinot Noir.", false],
    ["le terroir", "terroir (used in English!)", 0, "The idea that a place has its own taste: the soil, the climate, the slope and even local know-how.", "You can really taste the terroir in this wine.", false],
    ["le vigneron", "winegrower · winemaker", 0, "Someone who grows the grapes and makes the wine — the person behind the bottle.", "The winemaker farms just six hectares.", false],
    ["les vendanges", "the harvest · (California) crush", 0, "When the grapes are picked. In California wineries, the busy harvest season is called “crush”.", "The harvest started early this year because of the heat.", false],
    ["le millésime", "the vintage", 0, "The year the grapes were harvested — printed on the label.", "2019 was an excellent vintage in the Rhône.", false],
    ["le domaine / le château", "the estate · the winery", 0, "The property where the wine is grown and made. “Château” doesn’t always mean a castle!", "It’s a small family estate near Saumur.", false],
    ["les vieilles vignes", "old vines", 0, "Old vines give fewer grapes, but often more concentrated flavours.", "This cuvée comes from old vines planted in the 1950s.", false],
    ["le rendement", "the yield", 0, "How many grapes (or how much wine) a vineyard produces. Low yields often mean more concentration.", "They keep yields low to improve quality.", false],
    ["le coteau", "a hillside · a slope", 0, "Vineyards on slopes get more sun and better drainage.", "The best vines grow on the south-facing slopes.", false],

    ["l’élevage", "ageing · maturation", 1, "What happens between fermentation and bottling — the time the wine spends “growing up” in tank or barrel.", "It was aged for twelve months in oak.", true],
    ["le fût de chêne · la barrique", "an oak barrel · a barrique", 1, "New oak barrels give notes of vanilla, toast and spice.", "Part of the wine was aged in new oak barrels.", false],
    ["la cuve inox", "a stainless-steel tank", 1, "Steel keeps the wine fresh and fruity, with no oak flavour.", "This white was made in stainless steel to keep it crisp.", false],
    ["la fermentation malolactique", "malolactic fermentation · “malo”", 1, "A natural process that softens acidity — it’s what makes some Chardonnays taste “buttery”.", "Malolactic fermentation gives this wine its creamy texture.", false],
    ["le chai", "the cellar · the barrel room", 1, "The building where the wine is made and aged.", "We visited the barrel room after the tasting.", false],
    ["sur lie", "aged on the lees", 1, "The wine rests on the dead yeast cells, which gives extra texture and a bready note.", "Muscadet aged on the lees has a lovely creamy edge.", false],
    ["la cuvée", "a cuvée · a special bottling", 1, "A specific wine or blend selected by the producer — often their best.", "This is the estate’s top cuvée.", false],
    ["un vin nature", "a natural wine", 1, "Wine made with minimal intervention: native yeasts, little or no added sulphur.", "Natural wines are very popular in New York wine bars.", false],

    ["la robe", "the colour · the appearance", 2, "Don’t translate “robe”! Simply say “the colour” or “how it looks in the glass”.", "It has a lovely deep garnet colour.", true],
    ["les larmes · les jambes", "legs · tears", 2, "The drops running down the glass. They show alcohol and sweetness, not quality.", "Look at the legs on this one — it’s quite a high-alcohol wine.", false],
    ["le nez · le bouquet", "the nose · the aroma · the bouquet", 2, "“Aroma” is general; “bouquet” is used for the more complex smells of an aged wine.", "The nose is very expressive.", false],
    ["la bouche", "the palate · the mouth", 2, "Say “on the palate”, not “in mouth”.", "On the palate, it’s rich and round.", true],
    ["l’attaque", "the attack · the first impression", 2, "Professionals say “attack”; with guests, “the first impression” is friendlier.", "The first impression is juicy and fresh.", false],
    ["gras", "round · rich · mouth-coating", 2, "Never “fat”! In English, “fat” sounds negative. Say “round”, “rich” or “creamy”.", "It’s a round, rich white with a creamy texture.", true],
    ["nerveux · vif", "zesty · racy · crisp", 2, "Never “nervous”! A wine with lively acidity is “zesty”, “crisp” or “racy”.", "It’s a racy Riesling with mouth-watering acidity.", true],
    ["charpenté", "structured · firm · well-built", 2, "A wine with a solid “frame” of tannin and acidity.", "It’s a well-structured red that needs food.", false],
    ["souple", "supple · smooth · easy-going", 2, "Soft tannins, nothing harsh. “Smooth” is the great American compliment!", "It’s a smooth, easy-going red.", false],
    ["gouleyant", "easy-drinking · (US, informal) crushable", 2, "A wine that’s so pleasant it disappears quickly. Young Americans say “crushable”.", "Beaujolais is the ultimate easy-drinking red.", false],
    ["fermé", "closed · tight · shy", 2, "The wine isn’t showing much aroma yet — it needs air or time.", "It’s still a bit closed; let’s decant it.", false],
    ["minéral", "mineral · stony · saline", 2, "Explain it with images: wet stones, sea spray, chalk — a fresh, slightly salty feel.", "There’s a lovely salty, mineral finish.", false],
    ["boisé", "oaky", 2, "Notes from the barrel: vanilla, toast, coconut, spice. Not “woody”, which sounds like a fault.", "It’s quite oaky, with notes of vanilla.", true],
    ["la longueur · la persistance", "the length · the finish", 2, "How long the flavour stays after you swallow. Say “a long finish”, not “long in mouth”.", "It has a remarkably long finish.", true],
    ["tanins asséchants", "drying · grippy tannins", 2, "Explain it like strong black tea: that dry, rough feeling on the gums.", "The tannins are still quite grippy.", false],
    ["bouchonné", "corked", 2, "A fault from a contaminated cork: it smells like wet cardboard or a damp basement.", "I’m afraid this bottle is corked.", false],
    ["madérisé · oxydé", "oxidised · tired", 2, "The wine has had too much air: it smells of bruised apple or nuts and looks brownish.", "This white is a little tired — it’s past its best.", false],

    ["l’AOC · l’AOP", "an appellation", 3, "A protected place name with rules about grapes and methods — a bit like a trademark for a region.", "Sancerre is an appellation in the Loire Valley.", false],
    ["le degré · le titre alcoométrique", "ABV · the alcohol (13.5%)", 3, "Never “13 degrees” — in English, say “13.5% alcohol” or “13.5% ABV” (alcohol by volume).", "It’s a light red at only 12% ABV.", true],
    ["sec · demi-sec · moelleux · liquoreux", "dry · off-dry · sweet · lusciously sweet", 3, "A ladder of sweetness. For still wines, “demi-sec” is usually translated as “off-dry” or “medium-sweet”.", "This Vouvray is off-dry, with just a touch of sweetness.", false],
    ["brut · extra-dry", "brut · extra dry (Champagne)", 3, "A famous trap: on a Champagne label, “Extra Dry” is actually sweeter than “Brut”!", "If you want the driest style, choose Brut — or Extra Brut.", true],
    ["un vin de garde", "a wine for ageing · cellar-worthy", 3, "A wine that will improve over several years in the cellar.", "It’s delicious now, but it will age beautifully.", true],
    ["grand cru", "grand cru · a top vineyard site", 3, "In Burgundy and Alsace, the highest-ranked vineyard sites.", "It’s a grand cru from the Côte de Nuits.", false],
    ["mis en bouteille au domaine", "estate-bottled", 3, "The wine was bottled by the people who grew the grapes.", "It says “estate-bottled” on the label.", false],
    ["les sucres résiduels", "residual sugar · RS", 3, "The natural grape sugar left after fermentation.", "There’s a little residual sugar, but it doesn’t taste sweet.", false],

    ["carafer · décanter", "to decant", 4, "Pouring wine into a carafe to give it air or to separate it from sediment.", "Let’s decant it for an hour.", false],
    ["le dépôt", "sediment", 4, "Natural deposits in older red wines — harmless, but gritty.", "Pour slowly — there’s some sediment.", false],
    ["la cave · le caviste", "the cellar · a wine shop / wine merchant", 4, "In the U.S., people often buy wine at a “wine store” — or even a supermarket.", "I found this bottle at a small wine shop.", true],
    ["chambré", "at room temperature", 4, "The old rule came from cold French houses. Modern rooms are warmer, so most reds benefit from 15 minutes in the fridge.", "Serve it slightly cool, not at room temperature.", false],
    ["une dégustation", "a tasting · (US) a tasting flight", 4, "A “flight” is a set of several small pours tasted side by side.", "The winery offers a flight of four wines.", false],
    ["le crachoir", "a spittoon · a spit bucket", 4, "Totally normal at tastings — the pros use it all the time.", "Feel free to use the spit bucket.", false],
    ["un fond de verre", "a taste · a small pour", 4, "Just enough to try the wine.", "Can I pour you a taste of the white?", false],
    ["déguster", "to taste · to savour", 4, "Never “degust”! Say “taste”, “try” or “savour”.", "Let’s taste the three wines side by side.", true],
    ["trinquer · Santé !", "to toast · to clink glasses · Cheers!", 4, "In the U.S., people raise their glasses and say “Cheers!”", "Let’s raise a glass to the team. Cheers!", false]
  ],

  grapes: [
    ["Cabernet Sauvignon", "Cab — the king of Napa."],
    ["Merlot", "The final T is silent, even in English."],
    ["Pinot Noir", "Oregon, Sonoma… and Burgundy."],
    ["Chardonnay", "The most-planted white in California."],
    ["Sauvignon Blanc", "Americans often shorten it to “Sauv Blanc”."],
    ["Syrah", "Called Shiraz in Australia."],
    ["Riesling", "REES-ling, not RYES-ling."],
    ["Zinfandel", "“Zin” — California’s signature red."],
    ["Malbec", "Argentina’s star — originally from Cahors."],
    ["Grenache", "Garnacha in Spain."],
    ["Chenin Blanc", "The Loire’s chameleon grape."],
    ["Viognier", "vee-oh-NYAY — the Condrieu grape."]
  ],

  /* ---------- 3. THE AMERICAN PALATE DECODER ---------- */
  decoder: [
    { icon: "🏷", title: "Grape first, place second", text: "American labels usually name the grape (“Pinot Noir”). French labels usually name the place (“Bourgogne”). Always translate the place into a grape: “Sancerre is a place in the Loire — the grape is Sauvignon Blanc.”" },
    { icon: "🍒", title: "Fruit-forward is the default", text: "Many popular American wines — especially from California — are riper, fruitier and oakier. To them, a French wine may seem more “restrained”, “savoury” or “earthy”. Present it as a different style, not a better one." },
    { icon: "🤔", title: "“Dry” and “sweet” are slippery", text: "Many people say “dry” when they mean tannic, and “sweet” when they mean fruity. Ask a clarifying question before you recommend: “When you say dry, do you mean not sweet — or that drying feeling on your gums?”" },
    { icon: "✨", title: "“Smooth” is the magic word", text: "“Smooth” is probably the most common compliment in American wine talk. Use it — then add one precise detail: “It’s smooth, with soft tannins and a long finish.”" },
    { icon: "💯", title: "Points and scores", text: "U.S. shops often display 100-point scores from critics. If someone mentions “95 points”, take it positively, then bring it back to taste: “Critics loved it — but what do you think?”" },
    { icon: "🤝", title: "Remove the intimidation", text: "Many people feel they “don’t know enough” about wine. Your best tools: “There are no wrong answers”, “What do you usually enjoy?”, and an everyday comparison." }
  ],
  bridge: [
    // [French reference, American-friendly version, why]
    ["cassis", "black cherry · blackberry jam", "Blackcurrant is much less familiar in the U.S. than in France."],
    ["groseille", "cranberry · tart red berries", "Redcurrants are rare in U.S. stores; cranberries are everywhere."],
    ["mirabelle", "ripe yellow plum · apricot", "Mirabelle plums are almost unknown in the U.S."],
    ["coing", "baked pear · quince paste", "Quince exists, but baked pear is a safer image."],
    ["fleur de tilleul", "chamomile tea · dried flowers", "Linden-blossom tea is very French; chamomile is universal."],
    ["garrigue", "dried herbs — thyme, rosemary, sage", "Describe the herbs; “herbes de Provence” also helps."],
    ["sous-bois", "forest floor · damp leaves · mushrooms", "Paint the picture: a walk in the woods after the rain."],
    ["pierre à fusil", "struck match · flint · wet stones", "A gunflint is not an everyday image for most people."],
    ["pain d’épices", "gingerbread", "Gingerbread is the closest holiday flavour."],
    ["beurre frais", "buttery — like movie-theater popcorn", "That buttery note is famous in California Chardonnay."],
    ["vanille, boisé toasté", "vanilla · toasted marshmallow · crème brûlée", "S’mores and campfires: very American images!"],
    ["cuir", "leather — a new baseball glove", "A fun, very American image for an aged red."],
    ["pomme verte", "Granny Smith apple", "Name the apple variety: it’s instantly clear."],
    ["fruits à noyau", "stone fruit — peach, nectarine, apricot", "“Stone fruit” is a common term in the U.S."],
    ["pétrole (Riesling)", "a hint of kerosene · gasoline", "“Petrol” is British; Americans say “gas”."],
    ["poivron vert", "green bell pepper", "In the U.S., always say “bell pepper”."]
  ],
  equivalents: [
    ["Napa Cabernet Sauvignon", "Left-bank Bordeaux (Pauillac, Margaux)", "Same main grape — usually more savoury, with firmer structure and less oak."],
    ["Oregon or Sonoma Pinot Noir", "Red Burgundy (Bourgogne)", "Same grape: Burgundy is often earthier and more delicate."],
    ["Buttery California Chardonnay", "Meursault — or Chablis for a crisper change", "Meursault is rich and oaked; Chablis is the fresh, mineral side of Chardonnay."],
    ["New Zealand Sauvignon Blanc", "Sancerre · Pouilly-Fumé", "Same grape — less tropical, more citrus and stony minerality."],
    ["Australian Shiraz", "Northern Rhône Syrah (Crozes-Hermitage, Saint-Joseph)", "Same grape — more black pepper and freshness, less jammy."],
    ["Argentinian Malbec", "Cahors", "Cahors is Malbec’s original home: darker, firmer, more rustic."],
    ["Zinfandel", "Southern Rhône (Côtes du Rhône, Châteauneuf-du-Pape)", "Warm, ripe, spicy reds built on Grenache."],
    ["Prosecco", "Crémant (de Loire, d’Alsace, de Bourgogne)", "Traditional-method bubbles, like Champagne, at a friendly price."],
    ["Sweet rosé (“blush”)", "Provence rosé", "Pale and DRY — warn your guest it isn’t sweet!"]
  ],

  /* ---------- 4. GAMES ---------- */

  // Blind Tasting Detective — clues: look, nose, palate, finish/context
  detective: [
    { a: "Sauvignon Blanc (Sancerre)", opts: ["Oaked Chardonnay (California)", "Gewürztraminer (Alsace)", "Viognier (Condrieu)"],
      clues: ["Very pale lemon, with green tints.", "Grapefruit, lime, freshly cut grass and a whiff of struck flint.", "Bone-dry, light-bodied, with mouth-watering acidity.", "A chalky, stony finish. From a cool region in the Loire Valley."],
      model: "It must be Sauvignon Blanc, because the cut grass and grapefruit are classic signs of that grape. It can’t be an oaked Chardonnay — there’s no vanilla or butter at all." },
    { a: "Chardonnay (California, oaked)", opts: ["Muscadet (Loire)", "Riesling (Mosel)", "Sauvignon Blanc (New Zealand)"],
      clues: ["Deep, shiny gold.", "Ripe pineapple, melted butter, vanilla and toasted oak.", "Full-bodied and creamy, with moderate acidity and some warmth.", "A long, toasty finish. Sunshine in a glass."],
      model: "It must be an oaked Chardonnay: the butter comes from malolactic fermentation, and the vanilla and toast come from new oak. It can’t be a Muscadet, which is pale, light and never oaked." },
    { a: "Pinot Noir (Burgundy)", opts: ["Cabernet Sauvignon (Napa)", "Syrah (Northern Rhône)", "Malbec (Argentina)"],
      clues: ["Pale, translucent ruby — you can read through it.", "Red cherry, raspberry, then forest floor and mushroom.", "Light-to-medium body, fresh acidity, silky tannins.", "An elegant, earthy finish. Single grape, cool climate, famous Côte d’Or."],
      model: "It must be Pinot Noir: the pale colour, red fruit and earthy, mushroomy side are typical. It can’t be a Napa Cabernet, which would be much darker, fuller and more tannic." },
    { a: "Cabernet Sauvignon (Napa Valley)", opts: ["Gamay (Beaujolais)", "Pinot Noir (Oregon)", "Grenache rosé (Provence)"],
      clues: ["Deep, almost opaque purple-ruby.", "Blackberry, black cherry, cedar, vanilla and a hint of mint.", "Full-bodied, with firm tannins and noticeable warmth.", "A long, powerful finish. The pride of a famous Californian valley."],
      model: "It must be a Napa Cabernet: the deep colour, dark fruit, cedar and firm tannins all point that way. It might look like a Bordeaux, but the ripeness and vanilla suggest California." },
    { a: "Syrah (Northern Rhône)", opts: ["Pinot Noir (Burgundy)", "Gamay (Beaujolais)", "Zinfandel (California)"],
      clues: ["Deep purple.", "Blackberry, cracked black pepper, violets and smoked meat.", "Medium-to-full body, firm tannins, fresh acidity.", "A savoury, peppery finish. Steep granite slopes above the Rhône river."],
      model: "It must be Syrah: black pepper and smoked meat are its signature. It can’t be a Zinfandel, which would be jammier and warmer, with much less pepper." },
    { a: "Gamay (Beaujolais)", opts: ["Cabernet Sauvignon (Bordeaux)", "Syrah (Northern Rhône)", "Malbec (Cahors)"],
      clues: ["Bright purple, medium intensity.", "Fresh raspberry, red cherry, violet — even a hint of banana or bubblegum.", "Light body, very low tannin, juicy acidity.", "Short, fruity and fun. Best served slightly chilled."],
      model: "It must be a Gamay from Beaujolais: the banana and bubblegum notes come from a special fermentation called carbonic maceration. It can’t be a Cahors — that would be dark and tannic." },
    { a: "Gewürztraminer (Alsace)", opts: ["Sauvignon Blanc (Loire)", "Muscadet (Loire)", "Chablis (Burgundy)"],
      clues: ["Deep golden, almost copper.", "Lychee, rose petals, ginger and Turkish delight — very perfumed.", "Full, oily texture, low acidity, often a touch of sweetness.", "A spicy, exotic finish. A French region that labels its wines by grape!"],
      model: "It must be Gewürztraminer: lychee and rose are unmistakable. It can’t be a Chablis, which is crisp, mineral and much less aromatic." },
    { a: "Champagne", opts: ["Prosecco (Italy)", "Moscato d’Asti (Italy)", "Sweet rosé (California)"],
      clues: ["Pale gold, with fine, persistent bubbles.", "Brioche, toast, green apple and lemon.", "Crisp acidity and a creamy mousse.", "A long, toasty finish. Second fermentation in the bottle."],
      model: "It must be Champagne: the toast and brioche come from long ageing on the lees after the second fermentation in the bottle. It can’t be Prosecco, which tastes more of pear and flowers, with bigger bubbles." },
    { a: "Malbec (Argentina)", opts: ["Pinot Noir (Burgundy)", "Gamay (Beaujolais)", "Grenache rosé (Provence)"],
      clues: ["Inky purple, with a bright magenta rim.", "Ripe plum, blackberry, violet and cocoa.", "Full-bodied, with soft, round tannins.", "A smooth, chocolatey finish. High-altitude vineyards near the Andes."],
      model: "It must be Malbec: plum, violet and that soft, chocolatey finish are typical. It can’t be a Pinot Noir, which would be paler and lighter." },
    { a: "Muscadet sur lie (Loire)", opts: ["Oaked Chardonnay (California)", "Gewürztraminer (Alsace)", "Viognier (Condrieu)"],
      clues: ["Very pale, almost water-white.", "Green apple, lemon, sea spray and fresh bread dough.", "Bone-dry, light and zesty.", "A short, salty finish. Made near the Atlantic coast — perfect with oysters."],
      model: "It must be a Muscadet: the sea spray, the lightness and the bready note from ageing on the lees give it away. It can’t be a Viognier, which is full and perfumed, with apricot notes." },
    { a: "Riesling (Alsace or Mosel)", opts: ["Oaked Chardonnay (California)", "Viognier (Condrieu)", "Champagne"],
      clues: ["Pale lemon-gold.", "Lime, green apple, white flowers — and, with age, a hint of kerosene.", "Electric acidity; dry or with a touch of sweetness.", "A long, vibrant finish. Steep slate slopes or Alsace hillsides."],
      model: "It must be Riesling: the high acidity, lime and that kerosene note with age are classic. It can’t be an oaked Chardonnay — no butter, no vanilla, and much more acidity." },
    { a: "Sauternes (Bordeaux)", opts: ["Champagne", "Muscadet (Loire)", "Sancerre (Loire)"],
      clues: ["Deep gold, turning amber.", "Honey, dried apricot, orange marmalade and saffron.", "Lusciously sweet, balanced by fresh acidity; full-bodied.", "A very long finish. Made from grapes shrivelled by “noble rot”."],
      model: "It must be a Sauternes: honey, apricot and marmalade, with that luscious sweetness, come from noble rot. It can’t be a Sancerre, which is bone-dry and crisp." }
  ],

  // Level-Up Ladder — 3 steps: precise word → structure → audience & imagery
  ladder: [
    { base: "This wine is good. It smells fruity.", steps: [
      [["This wine is delicious — it smells of ripe red cherries.", 1, "✔ A precise fruit replaces the vague “fruity”."], ["This wine is very good, I feel the fruit.", 0, "“Feel” is the sentir trap — say “I smell / I’m getting”."], ["This wine possesses a marked organoleptic fruitiness.", 0, "Too technical and stiff — nobody talks like that at a table."]],
      [["It smells of ripe red cherries, but on the palate, it’s surprisingly fresh rather than sweet.", 1, "✔ A contrast (but… rather than) adds depth."], ["Although it smells of ripe cherries, but it’s fresh.", 0, "Use although OR but — never both."], ["It smells of cherries and it is fresh and it is not sweet and it is good.", 0, "Too many “and”s — use a connector like but or whereas."]],
      [["Imagine biting into a ripe cherry — that’s the nose. But taste it: it’s fresh and dry, not sweet at all. Are you getting that cherry too?", 1, "✔ An image, a surprise, and a question: your guest is now part of the tasting."], ["Its primary aromatics are dominated by notes of Prunus avium.", 0, "Latin plant names: impressive, but the guest is lost."], ["Trust me, it’s the best cherry wine ever, period.", 0, "Too pushy — invite the guest’s opinion instead."]]
    ]},
    { base: "The wine is strong.", steps: [
      [["The wine is quite full-bodied and warm.", 1, "✔ “Strong” is vague: alcohol? flavour? tannin? Now we know."], ["The wine is very fort.", 0, "Frenglish! “Fort” isn’t English."], ["The wine is hard.", 0, "“Hard” sounds negative and unclear."]],
      [["It’s full-bodied, with noticeable warmth from the alcohol, so it really needs food.", 1, "✔ Description + consequence (so…)."], ["It’s full-bodied with warm from alcohol.", 0, "“Warm” is an adjective — you need the noun “warmth”."], ["Because it’s full-bodied. It needs food.", 0, "“Because…” can’t stand alone as a sentence."]],
      [["It’s a big, warming wine — think of a heavy winter coat rather than a T-shirt. I’d definitely serve it with a steak. Would that work for you?", 1, "✔ A vivid comparison, a recommendation and a question."], ["Its alcoholic degree is elevated in mouth.", 0, "Three French structures in one sentence: degree, elevated, in mouth."], ["It’s 14.5 degrees, so it’s not for beginners.", 0, "Say “14.5% alcohol” — and never make guests feel like beginners."]]
    ]},
    { base: "It’s dry.", steps: [
      [["It’s dry — there’s no sweetness at all.", 1, "✔ You define the word immediately."], ["It’s sec.", 0, "Use the English word: dry."], ["It’s dried.", 0, "“Dried” = like dried fruit — a different meaning."]],
      [["It’s dry, meaning there’s no sugar, and the tannins also give a slight drying feeling on the gums.", 1, "✔ You separate two ideas Americans often mix up."], ["It’s dry, which it has no sugar.", 0, "Extra pronoun: “which has no sugar” — or better, “meaning there’s no sugar”."], ["It’s dry, it means no sugar, it means also tannins.", 0, "Word order: “it also means” — and the logic is confusing."]],
      [["When I say “dry”, I mean not sweet. That grippy feeling on your gums is something else — it’s tannin, like strong black tea. Can you feel the difference?", 1, "✔ Clarify, compare, check. Perfect for an American guest."], ["Dry is when the residual sugar is below four grams per litre, obviously.", 0, "Correct but cold — and “obviously” sounds condescending."], ["Dry, you know, like… dry.", 0, "This doesn’t help anyone!"]]
    ]},
    { base: "There is wood in this wine.", steps: [
      [["This wine has some oak.", 1, "✔ Oak is the word — wood sounds like a fault."], ["This wine has a wood taste.", 0, "“Wood” suggests something went wrong."], ["This wine is wooden.", 0, "“Wooden” means stiff and lifeless — not a compliment!"]],
      [["It was aged in oak barrels, which gives it notes of vanilla and toast.", 1, "✔ A relative clause explains the cause."], ["It has been aged in oak during twelve months.", 0, "Duration: “for twelve months”, not “during”."], ["It aged in barrels oak with vanilla.", 0, "Word order: oak barrels."]],
      [["It spent a year in oak barrels — that’s where those notes of vanilla and toasted marshmallow come from. If you like California Chardonnay, you’ll recognise the style.", 1, "✔ Story + American reference + bridge to what they know."], ["Élevage in barrique, 30% new French oak, medium toast, Allier forest.", 0, "A technical sheet, not a conversation."], ["The wood is very present in mouth.", 0, "Wood + in mouth: two traps at once."]]
    ]},
    { base: "This wine is fat.", steps: [
      [["This wine is round and rich.", 1, "✔ “Gras” is a compliment; “fat” is not."], ["This wine is fat.", 0, "The gras trap: “fat” sounds negative in English."], ["This wine is thick.", 0, "“Thick” suggests something heavy or syrupy."]],
      [["It’s round and rich, with a creamy texture that coats your mouth.", 1, "✔ Adjective + texture + relative clause."], ["It’s round and rich, with a texture creamy.", 0, "Adjective before the noun: a creamy texture."], ["It’s round, rich, it coats.", 0, "Too fragmented — link your ideas."]],
      [["It feels round and creamy — more like whole milk than skim. That texture comes from ageing on the lees. Does it feel rich to you?", 1, "✔ The milk comparison + a simple explanation + a question."], ["It’s gras, as we say — very unctuous, with lots of glycerol.", 0, "Too much French and chemistry for a guest."], ["It’s so thick, honestly.", 0, "Vague, and a little negative."]]
    ]},
    { base: "The wine is long in mouth.", steps: [
      [["The wine has a long finish.", 1, "✔ The natural collocation: a long finish."], ["The wine is long in mouth.", 0, "Direct translation of “long en bouche”."], ["The wine has a big length.", 0, "We don’t say “a big length”."]],
      [["It has a long finish: the flavours stay for at least ten seconds after you swallow.", 1, "✔ Statement + colon + concrete explanation."], ["It has a long finish, the flavours stay since ten seconds.", 0, "Duration: “for ten seconds”, not “since”."], ["The finish lasts during ten seconds.", 0, "“Lasts for ten seconds” — or just “lasts ten seconds”."]],
      [["Count with me after you swallow… one, two, three… the flavour’s still there, right? That’s what we call a long finish — and it’s usually a sign of quality.", 1, "✔ You turn a definition into a shared experience."], ["The caudalies exceed twelve.", 0, "“Caudalies” won’t mean anything to most English speakers."], ["The finish is long, which is how you know it’s expensive.", 0, "Length suggests quality — not price."]]
    ]},
    { base: "It’s a nervous white wine.", steps: [
      [["It’s a zesty, crisp white wine.", 1, "✔ “Nerveux” = zesty, crisp, racy."], ["It’s a nervous white wine.", 0, "A nervous wine sounds anxious!"], ["It’s an aggressive white wine.", 0, "Much too negative."]],
      [["It’s zesty and crisp, with lively acidity that makes your mouth water.", 1, "✔ Adjectives + the physical sensation."], ["It’s zesty and crisp, with acidity lively.", 0, "Adjective before the noun: lively acidity."], ["It has a lot of acid, so it is acid.", 0, "“Acidic” is the adjective — and it sounds a bit harsh."]],
      [["It’s bright and zesty — like a squeeze of fresh lemon over an oyster. That mouth-watering freshness is exactly why it works so well with seafood. Want to try it with one?", 1, "✔ An image, a reason, an invitation."], ["Its malic acid content is extremely elevated.", 0, "Chemistry lesson — the guest switches off."], ["It’s super sour, honestly.", 0, "“Sour” sounds like a fault."]]
    ]},
    { base: "The cépage is Chenin.", steps: [
      [["The grape variety is Chenin Blanc.", 1, "✔ Cépage = grape variety; give the full name."], ["The cepage is Chenin.", 0, "“Cépage” isn’t used in English."], ["The vine is Chenin.", 0, "The vine is the plant — say grape variety."]],
      [["It’s made from Chenin Blanc, a grape from the Loire Valley that can be dry, sweet or sparkling.", 1, "✔ Apposition + relative clause = rich, clear information."], ["It’s made with Chenin Blanc who comes from the Loire.", 0, "“Who” is for people — use that or which."], ["It’s made from Chenin Blanc, it can be dry, it can be sweet.", 0, "A list of short clauses — combine them."]],
      [["It’s a Chenin Blanc from Vouvray, in the Loire Valley. A U.S. label would just say “Chenin Blanc”, but in France we name the place, not the grape. It’s a real chameleon — it can be bone-dry, sweet or even sparkling.", 1, "✔ You explain the French label system AND give a memorable image."], ["Vouvray AOC, Chenin, demi-sec, tuffeau soils, obviously.", 0, "A list of codes — and “obviously” shuts people out."], ["It’s a French thing, you wouldn’t understand.", 0, "Never! Your job is to make it understandable."]]
    ]}
  ],

  // The American Table — guest says something; choose the best reply
  table: [
    { who: "🤠 A client from Texas", line: "I’m a big Napa Cab guy. Is French wine going to be too thin for me?",
      opts: [["Not at all — try this Pauillac. It’s mostly Cabernet too, so you’ll recognise the dark fruit and cedar, just a little more savoury and less oaky. I think you’ll enjoy the comparison.", 1, "✔ You start from what he loves and build a bridge."], ["French wines are more elegant. Napa is mostly alcohol and oak.", 0, "Judging his taste closes the conversation."], ["Pauillac’s Cabernet-dominant blend on gravel soils gives higher acidity and firmer tannins.", 0, "Accurate, but too technical for this moment."]] },
    { who: "🙋‍♀️ A colleague from Chicago", line: "I don’t really like dry wine. Do you have anything sweet?",
      opts: [["Of course! Just so I pick the right one — do you mean you’d like a little sweetness, or do you prefer wines that feel soft and fruity rather than grippy?", 1, "✔ A clarifying question: many people say “dry” when they mean tannic."], ["Sweet wine is for dessert, not for dinner.", 0, "A rule that makes your guest feel wrong."], ["Here, try this Sauternes.", 0, "You might be right — but check what they mean first."]] },
    { who: "🧑‍💻 A young engineer from Seattle", line: "Why does everyone swirl the glass? Isn’t it just showing off?",
      opts: [["Ha, it can look that way! Swirling adds a little air, which releases the aromas. Smell it before and after — you’ll notice the difference.", 1, "✔ Humour, a simple reason, a mini-experiment."], ["Because it oxygenates the volatile aromatic compounds.", 0, "Correct, but nobody asked for chemistry."], ["No, it’s essential — everybody knows that.", 0, "“Everybody knows” makes them feel excluded."]] },
    { who: "😅 A shy guest at your club", line: "This tastes like… I don’t know. I’m terrible at this.",
      opts: [["There’s no wrong answer — honestly, most people find it hard at first. Does it remind you more of fruit, flowers, or something like spice or wood?", 1, "✔ Reassure, then offer simple categories to choose from."], ["It’s obviously cherry.", 0, "“Obviously” makes them feel even worse."], ["It takes years of training to recognise aromas.", 0, "True for experts, discouraging for a guest."]] },
    { who: "🍖 A manager from Kansas City", line: "What does “terroir” actually mean? I keep hearing it.",
      opts: [["It’s the idea that a place has its own taste — the soil, the climate, the slope, even the local traditions. A bit like how barbecue tastes different in Texas and in Kansas City.", 1, "✔ A definition + an American comparison he’ll never forget."], ["It’s untranslatable — it’s very French.", 0, "It IS explainable — that’s your skill!"], ["It means the earth.", 0, "Too narrow: terroir is much more than soil."]] },
    { who: "🏡 Your U.S. host at a dinner", line: "Should I put this red in the fridge? It’s a Beaujolais.",
      opts: [["Actually, yes — about twenty minutes in the fridge is perfect. Light reds like Beaujolais taste fresher with a slight chill.", 1, "✔ A clear answer, a duration and a reason."], ["Never put red wine in the fridge!", 0, "Light reds really benefit from a chill."], ["Serve it chambré.", 0, "Your host won’t understand — and modern rooms are too warm anyway."]] },
    { who: "💯 A colleague in a wine store", line: "This one got 95 points. Does that mean it’s amazing?",
      opts: [["It means the critics loved it — but what really matters is whether you love it. Shall we try it and see if it lives up to the hype?", 1, "✔ Respect the score, bring it back to personal taste."], ["Points are an American thing. They mean nothing.", 0, "Dismissive — and scores do reflect critics’ opinions."], ["Yes, it’s expensive, so it must be good.", 0, "Price and quality aren’t the same thing."]] },
    { who: "🎉 A friend invited to a dinner party", line: "I have no idea what they’re cooking. Should I bring red or white?",
      opts: [["If you don’t know the menu, a good sparkling wine or a light red like Pinot Noir is a safe bet — they go with almost everything.", 1, "✔ A practical recommendation with a reason."], ["It depends.", 0, "True, but it doesn’t help!"], ["Always bring Champagne — anything else looks cheap.", 0, "Too absolute, and a bit snobbish."]] },
    { who: "🚗 A guest at a vineyard visit", line: "Is it okay to spit? It feels kind of rude.",
      opts: [["Completely fine — spitting is what the professionals do. It means you can taste everything and still drive home safely.", 1, "✔ Normalise it and give a positive reason."], ["Yes, if you can’t handle the alcohol.", 0, "This sounds like a judgement."], ["In France, we always swallow.", 0, "Not true — and not helpful!"]] }
  ],

  // Pairing Lab — American classics
  pairing: [
    { dish: "🔥 Texas BBQ brisket", opts: [["Crozes-Hermitage (Northern Rhône Syrah)", 1], ["Muscadet", 0], ["Sauternes", 0], ["Chablis", 0]],
      why: "Smoke loves pepper, and the Syrah’s tannins stand up to the rich, fatty meat.",
      model: "I’d go for a Northern Rhône Syrah: its peppery, smoky side echoes the barbecue, and the tannins are firm enough to stand up to the brisket." },
    { dish: "🦃 Thanksgiving turkey with cranberry sauce", opts: [["Red Burgundy (Pinot Noir)", 1], ["Napa Cabernet Sauvignon", 0], ["Sauternes", 0], ["Muscadet", 0]],
      why: "Light, red-fruited and fresh: Pinot Noir mirrors the cranberry and won’t overpower the turkey or the side dishes.",
      model: "I’d suggest a Pinot Noir from Burgundy: its bright red fruit mirrors the cranberry sauce, and it’s light enough not to overpower the turkey." },
    { dish: "🦀 Maryland crab cakes", opts: [["Chablis (unoaked Chardonnay)", 1], ["Cahors (Malbec)", 0], ["Châteauneuf-du-Pape red", 0], ["Sauternes", 0]],
      why: "Acid loves fried food and salt: Chablis cuts through the crispy crust and complements the sweet crab.",
      model: "A Chablis would be perfect: its crisp acidity cuts through the crispy crust, and its mineral side complements the sweetness of the crab." },
    { dish: "🌶 Spicy Buffalo wings", opts: [["Off-dry Riesling (Alsace or Germany)", 1], ["A 15% Zinfandel", 0], ["Oaked Chardonnay", 0], ["Pauillac (Bordeaux)", 0]],
      why: "A touch of sweetness tames the heat; high alcohol and big tannins make spice feel even hotter.",
      model: "I’d recommend an off-dry Riesling: the hint of sweetness tames the heat, whereas a high-alcohol red would make the wings taste even spicier." },
    { dish: "🧀 Mac and cheese", opts: [["Crémant or Champagne", 1], ["Cahors (Malbec)", 0], ["Sauternes", 0], ["Gewürztraminer", 0]],
      why: "Bubbles and acidity scrub the palate clean between rich, cheesy bites.",
      model: "Surprisingly, a Crémant works beautifully: the bubbles and acidity cut through the cheese and refresh your palate after every bite." },
    { dish: "🥩 Rib-eye steak", opts: [["Pauillac (Cabernet-based Bordeaux)", 1], ["Muscadet", 0], ["Gewürztraminer", 0], ["Prosecco", 0]],
      why: "Tannin loves protein and fat: the steak softens the tannins, and the wine refreshes the palate.",
      model: "A Pauillac is the classic choice: the protein and fat in the steak soften the tannins, so the wine feels smoother and the meat tastes juicier." },
    { dish: "🍣 Sushi and sashimi", opts: [["Champagne Brut", 1], ["Napa Cabernet Sauvignon", 0], ["Cahors (Malbec)", 0], ["Sauternes", 0]],
      why: "Delicate with delicate: bubbles and acidity cleanse the palate; big tannins with raw fish can taste metallic.",
      model: "I’d pour a Brut Champagne: it’s delicate enough for raw fish, whereas a tannic red could leave a metallic taste." },
    { dish: "🍰 New York cheesecake", opts: [["Sauternes", 1], ["Chablis", 0], ["Pauillac (Bordeaux)", 0], ["Muscadet", 0]],
      why: "The golden rule: the wine should be at least as sweet as the dessert — otherwise it tastes sour.",
      model: "A Sauternes would be lovely: it’s sweeter than the cheesecake, and its acidity balances the creaminess. A dry wine would taste sour next to it." },
    { dish: "🍕 Pepperoni pizza", opts: [["Côtes du Rhône red", 1], ["Sauternes", 0], ["Gewürztraminer", 0], ["Meursault", 0]],
      why: "Juicy, spicy and easy-going, with enough acidity for the tomato sauce.",
      model: "A Côtes du Rhône is ideal: it’s juicy and a little spicy, with enough freshness to match the tomato sauce — and it’s great value." },
    { dish: "🦞 Lobster roll with butter", opts: [["Meursault (oaked white Burgundy)", 1], ["Beaujolais", 0], ["Cahors (Malbec)", 0], ["Moscato", 0]],
      why: "Match weight: rich, buttery lobster with a rich, round, buttery white.",
      model: "I’d choose a Meursault: its round, buttery texture matches the richness of the lobster, while its acidity keeps everything fresh." }
  ],
  pairingRules: [
    ["🍋", "Acid loves fat, salt and fried food", "…cuts through the richness"],
    ["🥩", "Tannin loves protein", "…stands up to the meat"],
    ["🌶", "Sweet tames heat", "…tames the spice"],
    ["⚖️", "Match the weight", "…matches the richness"],
    ["🍰", "Wine sweeter than dessert", "…otherwise it tastes sour"],
    ["🐟", "Big tannin + delicate fish = metallic", "…would overpower the fish"],
    ["🗺", "What grows together goes together", "…a regional match"]
  ],

  // Faux-amis trap
  traps: [
    ["This wine is very fat.", "This wine is very round and rich.", ["This wine is very large.", "This wine is very greasy."], "gras ≠ fat"],
    ["It’s a nervous white.", "It’s a zesty, racy white.", ["It’s an anxious white.", "It’s an electric white wine with nerves."], "nerveux ≠ nervous"],
    ["The robe is deep ruby.", "It’s a deep ruby colour.", ["The dress is deep ruby.", "The robe of the wine is deep ruby."], "la robe = the colour"],
    ["It’s long in mouth.", "It has a long finish.", ["It stays long in the mouth.", "It has a big longness."], "long en bouche = a long finish"],
    ["It has 13 degrees.", "It’s 13% alcohol.", ["It has 13 degrees of alcohol.", "Its temperature is 13."], "le degré = ABV / % alcohol"],
    ["I feel blackberry.", "I’m getting blackberry.", ["I sense blackberry in my body.", "I feel like blackberry."], "sentir = smell / pick up"],
    ["Let’s degust the wines.", "Let’s taste the wines.", ["Let’s disgust the wines.", "Let’s make a degustation of the wines."], "déguster = taste / savour"],
    ["It’s a wine of guard.", "It’s a wine for ageing.", ["It’s a guarded wine.", "It’s a wine to keep in guard."], "vin de garde = will age well"],
    ["The wine is very woody.", "The wine is quite oaky.", ["The wine is wooden.", "The wine has much wood."], "boisé = oaky"],
    ["It’s bouchonné.", "It’s corked.", ["It’s plugged.", "It’s corky-corky."], "bouchonné = corked"],
    ["We visited the domain.", "We visited the estate.", ["We visited the domination.", "We visited the territory."], "le domaine = the estate / winery"],
    ["It was elevated in barrels.", "It was aged in barrels.", ["It was raised up in barrels.", "It was educated in barrels."], "l’élevage = ageing"],
    ["I’ll make you taste it.", "I’d like you to try it.", ["I will force you to taste it.", "I make you to taste it."], "faire goûter = let someone try"],
    ["In mouth, it’s supple.", "On the palate, it’s smooth.", ["Inside the mouth, it’s flexible.", "In the mouth, it’s gymnastic."], "en bouche = on the palate"]
  ],

  // Label decoder — appellation → main grape
  labels: [
    ["Sancerre", "Sauvignon Blanc", ["Chardonnay", "Chenin Blanc", "Riesling"]],
    ["Chablis", "Chardonnay", ["Sauvignon Blanc", "Pinot Gris", "Viognier"]],
    ["Bourgogne rouge", "Pinot Noir", ["Merlot", "Syrah", "Gamay"]],
    ["Beaujolais", "Gamay", ["Pinot Noir", "Malbec", "Grenache"]],
    ["Muscadet", "Melon de Bourgogne", ["Chardonnay", "Muscat", "Sauvignon Blanc"]],
    ["Vouvray", "Chenin Blanc", ["Sauvignon Blanc", "Chardonnay", "Sémillon"]],
    ["Pauillac", "mainly Cabernet Sauvignon", ["mainly Merlot", "mainly Syrah", "mainly Pinot Noir"]],
    ["Pomerol", "mainly Merlot", ["mainly Cabernet Sauvignon", "mainly Gamay", "mainly Malbec"]],
    ["Hermitage (red)", "Syrah", ["Grenache", "Pinot Noir", "Cabernet Franc"]],
    ["Cahors", "Malbec", ["Merlot", "Tannat", "Gamay"]],
    ["Condrieu", "Viognier", ["Chardonnay", "Marsanne", "Sauvignon Blanc"]],
    ["Châteauneuf-du-Pape (red)", "mainly Grenache", ["mainly Pinot Noir", "mainly Cabernet Sauvignon", "only Syrah"]],
    ["Sauternes", "mainly Sémillon", ["mainly Chardonnay", "mainly Riesling", "mainly Muscat"]],
    ["Champagne", "Chardonnay, Pinot Noir & Pinot Meunier", ["Glera (Prosecco grape)", "Chenin Blanc only", "Sauvignon Blanc & Merlot"]]
  ],

  // On the Spot — challenge cards
  guests: ["🤠 a client from Texas who loves Napa Cabernet", "🙋‍♀️ a colleague who “doesn’t know anything about wine”", "🧑‍💻 a young engineer who only drinks craft beer", "🏡 your American host at a dinner party", "🎤 a group of twelve people at a team event", "👵 your colleague’s mother, visiting France for the first time"],
  constraints: [
    "Use zero technical words.", "Use one American comparison (food, sport, a place).", "Use a modal of deduction: must / might / can’t.",
    "End with a genuine question.", "Include a comparison: -er than / not as … as.", "Explain one French term: cépage, terroir or élevage.",
    "Guide the guest through two steps using imperatives.", "Use one image or metaphor.", "Mention a food pairing and say why.",
    "Use a relative clause: which / that / where."
  ],

  // Host the tasting — script builder
  host: [
    { part: "1 · Welcome & set the mood", tip: "Thank people, say what’s going to happen, and remove the pressure.",
      bank: "Thanks for joining · tonight we’re going to · there are no wrong answers · just enjoy it",
      models: ["Welcome, everyone. Tonight, we’re going to taste three wines. There are no wrong answers.",
        "Welcome, and thanks for coming! Tonight, we’re going to taste three French wines side by side. Don’t worry about the vocabulary — there are no wrong answers.",
        "Welcome, everyone, and thank you for coming. Over the next half hour, we’re going on a little tour of France — three regions, three grapes, three glasses. My only rule: there are no wrong answers. If it reminds you of your grandmother’s apple pie, that counts!"] },
    { part: "2 · Introduce the wine", tip: "Place → grape → one human story. Translate the label.",
      bank: "It comes from · the grape is · the winemaker · a small family estate · on a U.S. label, it would say",
      models: ["This wine comes from Sancerre, in the Loire. The grape is Sauvignon Blanc.",
        "Our first wine comes from Sancerre, in the Loire Valley. On a U.S. label, it would just say “Sauvignon Blanc”. It’s made by a small family estate.",
        "Our first wine is a Sancerre. In France, we name the place, not the grape — so let me translate: this is Sauvignon Blanc, grown on chalky hillsides in the Loire Valley by a family that’s been making wine there for five generations."] },
    { part: "3 · Guide the look & swirl", tip: "Use imperatives and sequencing words. Do it with them.",
      bank: "First · hold your glass by the stem · tilt it · give it a gentle swirl · watch the legs",
      models: ["First, look at the colour. Then swirl the glass.",
        "First, hold your glass by the stem and tilt it over the white napkin. Then give it a gentle swirl — that opens up the aromas.",
        "Let’s start with our eyes. Tilt your glass over the napkin — see how pale it is, almost silvery green at the edge? That tells us it’s young and fresh. Now give it a gentle swirl… perfect. You’ve just woken the wine up."] },
    { part: "4 · Guide the nose", tip: "Ask first, then help with categories, then share your impression.",
      bank: "Take a short sniff · what comes to mind? · does it remind you of · I’m getting · a hint of",
      models: ["Now smell the wine. What do you notice? I smell grapefruit.",
        "Now take a short sniff. What comes to mind first? For me, it’s grapefruit and a little cut grass.",
        "Now put your nose right into the glass. What’s the very first thing that comes to mind? … Fruit? Something green? For me, it’s pink grapefruit and freshly cut grass — like mowing the lawn on a summer morning. Anyone getting something different?"] },
    { part: "5 · Guide the palate & finish", tip: "One element at a time: sweetness, acidity, body, finish.",
      bank: "Take a small sip · does your mouth water? · it feels · light / medium / full · count the seconds",
      models: ["Now taste it. It is dry and fresh. The finish is long.",
        "Take a small sip and hold it for a second. Does your mouth water? That’s the acidity. It’s light and dry, with a fairly long finish.",
        "Take a small sip and let it coat your mouth. Notice how your mouth starts to water? That’s the acidity — it’s what makes this wine so refreshing. It’s light, like skim milk rather than whole. Now swallow and count with me… still there? That’s a long finish."] },
    { part: "6 · Pairing, verdict & invitation", tip: "Recommend, give a reason, hand the conversation to them.",
      bank: "I’d pair it with · because · what’s your verdict? · which one would you take home?",
      models: ["It’s good with fish. Do you like it?",
        "I’d pair it with goat’s cheese or seafood, because the acidity balances the richness. What do you think — would you buy a bottle?",
        "This is my go-to wine for oysters or goat’s cheese: the acidity cuts through the richness like a squeeze of lemon. So — what’s your verdict? And if you could take one bottle home tonight, which would it be?"] }
  ],

  // Jargon Buster — wine → work (same skill)
  jargon: [
    ["tannin", "wine", "Tannin is what gives some red wines that dry feeling on your gums — like strong black tea. It gives the wine structure, which helps it age."],
    ["terroir", "wine", "Terroir is the idea that a place has its own taste — soil, climate and slope. It’s why the same grape tastes different in two villages."],
    ["malolactic fermentation", "wine", "It’s a natural step that softens the acidity — basically, sharp apple acid becomes something closer to the softness of milk. That’s why some Chardonnays taste buttery."],
    ["vintage", "wine", "The vintage is simply the year the grapes were picked. Like a car model year, it tells you a lot about what to expect."],
    ["tolerance", "work", "A tolerance is the acceptable margin around a target value — like a speed limit with a small buffer. Inside it, the part works; outside it, we need to act."],
    ["root cause", "work", "The root cause is the original reason a problem happens — not the symptom. Think of a leaking roof: you can mop the floor, or you can fix the tile."],
    ["throughput", "work", "Throughput is how much we produce in a given time — like the number of cars that get through a toll booth in an hour."],
    ["lead time", "work", "Lead time is the total time from the order to delivery — like the time between ordering a pizza and it arriving at your door."]
  ]
};
