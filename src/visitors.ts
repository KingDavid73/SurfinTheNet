// Each visitor brings their own guestbook signature, response to a post, and link caption.
import type { Author } from "./neighborhood.ts";

export const topics = {
  diary: "Dear diary",
  music: "On my stereo",
  games: "Games",
  pets: "Critters",
  strange: "Weird stuff",
  town: "Around town",
  fan: "Fan club",
};

export type Topic = keyof typeof topics;
type Voice = [name: string, topic: Topic, signature: string, comment: string, caption: string];
export const voices = {
  juniper_gdn: [
    "Juniper_Gdn",
    "pets",
    "i had to type my name twice. modem walked across the return key and i thought i’d signed this thing thirteen times. if there are twelve others will you take them down please",
    "i keep a piece of masking tape on the monitor at cat height. that’s how tall modem was the day he came home. now when he sits there i can’t see the clock.",
    "a new garden to peek into. wipe your feet please",
  ],
  catnap_carla: [
    "CatNap_Carla",
    "pets",
    "I use a little star in my Favorites for pages I can read with one hand. You’ve got one. Mr. Boots presently has the other hand.",
    "Do you ever wonder what they call us? I’m pretty sure mine is the sound of a spoon hitting the side of a dish.",
    "Mr. Boots and I share this bookmark.",
  ],
  mira_917: [
    "Mira_917",
    "music",
    "hi from the booth. the printer in here puts the date on everything so i’ve got a paper copy of your page in today’s log between a tire ad and the weather.",
    "i like hearing what people actually play at home. the request line gets a lot of guys trying to impress whoever’s in the car with them.",
    "something to read during the long instrumental bit",
  ],
  subbass_simon: [
    "SubBass_Simon",
    "music",
    "Came over while I was waiting for side two to finish dubbing. Missed the stop button. You’re responsible for about 30 seconds of my landlady vacuuming.",
    "Try listening from the next room sometime. I bought a record because of the bass line I could hear through the floor. Upstairs it was mostly flute.",
    "Wait for the tape to turn over here.",
  ],
  quarter_queen: [
    "QuarterQueen",
    "games",
    "QTN. Sorry. Got to the third letter and hit enter out of habit. You’ve got a very generous name field.",
    "Put a date next to your best run. The score I’d give anything to get back is the one I set the night my brother held both our coats for forty minutes.",
    "Free play. Leave your initials.",
  ],
  modkit_maddy: [
    "ModKit_Maddy",
    "games",
    "I opened your page on the little monitor in the shop. My uncle thought I’d fixed the green gun. Sorry to report it’s still green.",
    "I used to make my sister test every level I built. Found her drawing a map last Tuesday. First time I’ve caught her playing one when she thought I was out.",
    "Tested at 640 by 480, more or less.",
  ],
  darkraven_xx: [
    "xX_DarkRaven_Xx",
    "strange",
    "You can delete my last entry. I have since determined the second pointer was a scratch on the glass. EDIT. Apparently I never pressed send.",
    "Write down who else was there BEFORE you ask them about it. I lost a whole Saturday to three witnesses who turned out to be one guy with three screen names.",
    "Independent operator. I checked.",
  ],
  railroad_lenny: [
    "Railroad_Lenny",
    "strange",
    "Got here the long way round. Wrote the address on the back of an envelope in case I want to do it again.",
    "We used to hear a train backing up at two in the morning on a siding they took out in 1958. Turned out the grocer had bought the bell for his loading dock. Took me six years.",
    "A good stop on the way home.",
  ],
  grandma_dot: [
    "Grandma_Dot",
    "diary",
    "Dear neighbor, Kevin says to double click. That brought me two of your windows. I have left the other one open for him. Love, Dot",
    "I found my old diary in the linen chest. Whole pages about boys I can’t place. Then one line about my mother taking the pins out of her hair on the bus and I could see her clear as anything.",
    "I put this one here so I can find it myself. Love, Dot",
  ],
  bubble_babs: [
    "BubbleBabs",
    "diary",
    "Somebody left a very nice silver pen here and I picked it up to sign this. I’m going home early.",
    "I used to write the day’s events on the back of the till roll. You can tell when I started seeing Frank because for six weeks all we sold was one load of whites at closing time.",
    "Reading material for the spin cycle.",
  ],
  inkmoth_ian: [
    "InkMoth_Ian",
    "town",
    "Your address is on the little slip of paper taped above machine two. My shift ends at six. If the counter goes up after that it’s the other Ian.",
    "There’s a box of flyers here going back to ’91. If you ever need to prove where something used to be, tell me the cross street. I file by pizza delivery area.",
    "From the bulletin board above the copier.",
  ],
  deckwrecker_dee: [
    "DeckWrecker_Dee",
    "town",
    "i’m at the library and the guy next to me saw your page and wanted the address. wrote it on his hand. right hand so he’ll have to get somebody else to read it.",
    "wish somebody would make a map that showed which streets got repaved. the city did half my block and now i can tell exactly where i am with my eyes closed.",
    "shortcut i found at the library",
  ],
  tapeattic_tess: [
    "TapeAttic_Tess",
    "fan",
    "I saved your page as NEWPAGE.HTM and it asked if I wanted to replace NEWPAGE.HTM. Had a look. It was my own page from March. I used to be very fond of dolphins.",
    "Somewhere I have a tape of a fan club meeting where all you can see is the carpet. Thirty people talking over one another and I can still pick every voice out.",
    "Filed under PEOPLE I MEANT TO WRITE BACK TO",
  ],
  mapmouse_mina: [
    "MapMouse_Mina",
    "fan",
    "Adding a square for you on my map. I’m out of room on the right so for the time being you live in the lake.",
    "I always want to know what’s just outside the picture. In my favorite episode you get half a second of a bus timetable. I’ve got nearly the whole route worked out.",
    "You are here. Well, one click west of here.",
  ],
} satisfies Partial<Record<Author, Voice>>;
export type Visitor = keyof typeof voices;
export const members = Object.keys(voices) as Visitor[];
export const isMember = (id: string): id is Visitor => Object.hasOwn(voices, id);

// More specific hooks outrank the post category. Only public post text is considered.
export const hooks: [RegExp, Visitor, string][] = [
  [
    /\b(cats?|kittens?|modem)\b/i,
    "juniper_gdn",
    "modem likes to sit with one paw in an empty shoe. i’ve been reading cat books at the library and so far none of them cover this.",
  ],
  [
    /\b(dogs?|puppy|puppies)\b/i,
    "catnap_carla",
    "The dog next door comes over every morning to see if Mr. Boots has finished his breakfast. Mr. Boots eats one piece at a time in full view of the window.",
  ],
  [
    /\b(tapes?|cassette|mixtape)\b/i,
    "subbass_simon",
    "I keep the little paper inserts even after I tape over something. One of mine’s so thick with crossed-out titles the box won’t shut.",
  ],
  [
    /\b(radio|fm|station|dj)\b/i,
    "mira_917",
    "the first time i heard my own voice on the radio i called my dad. he held the phone up to the speaker so i could hear it again, half a second late.",
  ],
  [
    /\b(arcade|quarters?|high score|pinball)\b/i,
    "quarter_queen",
    "Only good thing about the arcade mirror is you can see a kid lining up a quarter behind you. I play better when somebody wants me off the machine.",
  ],
  [
    /\b(aliens?|ufo|saucers?)\b/i,
    "darkraven_xx",
    "If you’re going to watch the sky from the roof, take the screen out BEFORE you climb through. I’m still paying my mother back.",
  ],
  [
    /\b(trains?|railroad|tracks?)\b/i,
    "railroad_lenny",
    "I keep a timetable in my wallet for a line that quit running in ’82. Still use it to give directions.",
  ],
  [
    /\b(movie|vhs|episodes?|show)\b/i,
    "tapeattic_tess",
    "I used to cut the commercials out. Now they’re the only way I can date half my tapes.",
  ],
  [
    /\b(cookies?|baking|recipe|bread)\b/i,
    "grandma_dot",
    "Don’t let anybody talk you into a clean recipe card. The thumbprints tell you which ones are worth making.",
  ],
  [
    /\b(rain|snow|storm)\b/i,
    "deckwrecker_dee",
    "the bank drive thru is dry even when it’s pouring. you can skate there after six if you wave at the camera first.",
  ],
  [
    /\b(maps?|atlas)\b/i,
    "mapmouse_mina",
    "When I make a map for somebody I always draw their house bigger than the others. Even if I have to move the river.",
  ],
  [
    /\b(copies|printer|print|xerox)\b/i,
    "inkmoth_ian",
    "If you get a little black crescent in the top corner of your printout, it’s ours. Somebody shut the lid on a key.",
  ],
  [
    /\b(laundry|socks?|dryer)\b/i,
    "bubble_babs",
    "I found a ten in the dryer today. Spent it on lunch and then remembered whose pants I’d washed first thing this morning. Mine.",
  ],
  [
    /\b(controller|joystick|keyboard)\b/i,
    "modkit_maddy",
    "The space bar on my keyboard is from a machine at the bowling alley. Hit it hard enough and you can smell the fries.",
  ],
];

export const followups: Record<Visitor, string> = {
  juniper_gdn:
    "got your thank-you. good to know it only went through once. i’ve put an empty cassette case over the return key. he takes it off with his teeth.",
  catnap_carla:
    "You’re welcome! I’ve moved you up one star. Mr. Boots has decided to sleep on the warm part of the monitor and I have both hands back.",
  mira_917:
    "thanks for writing back. found today’s log folded into a paper plane in the booth. your page made it all the way to the vending machine.",
  subbass_simon: "Got your note. Played the tape for my landlady. She wants a credit on the sleeve.",
  quarter_queen:
    "You’re welcome. Tried signing my whole name at the arcade tonight. Got as far as QUE and now two guys are calling me Cue Ball.",
  modkit_maddy:
    "Got your card in glorious full color. Loose pin in the monitor cable. My uncle’s been telling people I rebuilt the thing.",
  darkraven_xx:
    "Your thank-you arrived at exactly the same minute I sent one to someone else. I checked. It happens about once a week. I’m going to keep checking.",
  railroad_lenny: "Your note reminded me where I’d put that envelope. I owe the water company twelve dollars.",
  grandma_dot: "Dear neighbor, Thank you for your thank you. Kevin says one of us has to stop. Love, Dot",
  bubble_babs:
    "You’re welcome, hon. The silver pen turned out to belong to a fellow who marks hems. I have a little blue line on my good pants now.",
  inkmoth_ian: "Other Ian got your note first. He says you’re welcome too, although I’m not sure what for.",
  deckwrecker_dee:
    "hey thanks. saw that library guy again. he wrote it on a card this time. he keeps it in the little plastic sleeve where your license goes.",
  tapeattic_tess:
    "Thanks for the note. I dug out that old page and counted. Twenty-six dolphins. Two of them were mail buttons.",
  mapmouse_mina: "Got your card! I’ve extended the shore on the map. You’ve got a little pier now.",
};
