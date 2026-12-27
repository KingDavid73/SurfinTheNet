// A print stays with the post or story milestone that owns it.
const prints = {
  "freight-1-1036": ["trestle","Simon miking a model diesel under Lenny’s watchful eye","Any closer and I’d have had to list him on the timetable. If you’ve got Simon’s little player, leave the drums and rails alone. The crossing bell rings on the first and fifth beats.",["subbass_simon"]],
  "freight-2-2319": ["pads","Lenny in Simon’s headphones working the sampler","he’s got better time than the clock on this thing. i asked how he does it. he said thirty years of trying to get home for lunch.",["railroad_lenny"]],
  "freight-4-1740": ["spokes","Cole on the stairs behind Lenny and Simon playing spoons","That’s the face you make when you hear your bike coming down the road and you’re holding both wheels.",["railroad_lenny","subbass_simon"]],
  "freight-8-1603": ["sunday","Simon and Lenny with the night freight","Simon put a delay on the light in the station office. Gives the fellow time to get his key out. For those trying to play along, I hit the spoons on two, four, six and eight.",["subbass_simon"]],
  "breakfast-2-0910": ["map","Ron unfolding a road map under Cass’s breakfast","She saved the bacon. There’s still a nice ring of coffee round the airport.",["country_cass"]],
  "breakfast-3-1129": ["pillion","Ron shows Cass the luggage space on his bike","He honestly thought the guitar would fit if I took it out of the case.",["road_hog_ron"]],
  "breakfast-8-2240": ["openmic","Iris looking back as Cass plays the Grill","That’s me turning round to see who knew all the words already.",["country_cass","road_hog_ron"]],
  "breakfast-9-0826": ["encore","Ron listening to Cass at the open mic","I told Iris I’d take this off her hands. There was a fan blowing right in my eyes.",["country_cass","iguana_iris"]],
  "borough-0-2205": ["rug","Bea and Aya planning around Maple on the cardboard map","Aya traced around the rabbit instead of asking her to move. We have a lake now.",["prismpilot_aya"]],
  "borough-3-1447": ["city","Aya stringing flags while Bea roofs the palace","I’ve drawn this street for two years. Today I got to put my chin on the floor and look down it.",["bunbrigade_bea"]],
  "borough-4-1316": ["arch","Bea and Iris with Mochi framed in an archway","On the other side of the camera is Aya crawling backwards with a sprig of parsley.",["bunbrigade_bea","prismpilot_aya"]],
  "borough-7-1955": ["republic","Maple sitting on the ruins while Aya and Bea laugh","When I picked it all up I found the missing page of Aya’s comic. It has a door in it now.",["prismpilot_aya"]],
  "supper-0-2354": ["toast", "Juniper holds Modem as Darren examines a burnt grilled cheese sandwich", "dad took this. he says all three of us are making the same face. i keep looking at modem and then at darren and then at modem again.", ["darkraven_xx"]],
  "supper-1-2210": ["triangles", "Mira and Juniper comparing sandwiches while Darren watches from the next booth", "the waitress took this for us. the first time she said smile, the guy behind us ducked. the second time she said darren, your mother’s going to want one.", ["juniper_gdn","darkraven_xx"]],
  "supper-3-2048": ["sizzle", "Rico and Mira recording a frying pan with a cassette deck", "Hear that little tick every two seconds on the dub? That’s Mira’s watch hitting the counter. I wanted her to come back and do it again for the end of a song. She left me the watch.", ["mira_917"]],
  "supper-4-0016": ["supper", "Darren and Juniper dozing at the table while Rico raises a spatula", "mira asked if she should crop rico out so i could put this one in my wallet. absolutely not. i had to fold the doorframe a little.", ["juniper_gdn","rhymetape_rico","mira_917"]],
  "spoon-1-1635": ["knot", "Evan and Maddy trying to untangle a heap of controller cords", "He blamed his sister. His sister came down and demonstrated how she winds a cord. Evan has withdrawn the allegation.", ["lagmaster_99"]],
  "spoon-2-1938": ["ports", "Valerie writing place names as Evan cuts tiny flags", "I asked him to name a town. He said he wasn’t any good at that sort of thing. He’s since phoned twice to change the spelling of Port Oblivion.", ["lagmaster_99"]],
  "spoon-3-1812": ["soda", "Valerie and Maddy playing on the floor while Rico carries an armful of soda", "Rico made it down the stairs with all six. Then he asked which one was mine and I pointed at the bottom one.", ["velvet_mage","rhymetape_rico"]],
  "spoon-3-2147": ["spoon", "Evan lifting the golden spoon while Maddy and Valerie applaud", "mom says the gold comes off in the wash so if anybody sees my dad eating cereal with this thing PLEASE STOP HIM.", ["modkit_maddy","velvet_mage"]],
  "letters-1-1425": ["portable", "Morgan leaning over Dot’s manual typewriter at the library", "That is the face I make when I’m trying to see through the TOP of the glasses. Kevin, I have the little chain you bought me. It’s in the case with the right glasses.", ["faxmoth_13"]],
  "letters-2-1206": ["chain", "Pam holds up a paper chain while Ruth cuts out a bench", "The one on the end is short a foot. I told Ruth I could start over and she said leave him alone, he’s dancing.", ["rosepatch_ruth"]],
  "letters-4-1736": ["postage", "Morgan laughing in a tiny paper hat as Pam takes a picture", "Dorothy made the hat from the envelope my electric bill came in. It says PLEASE RETAIN FOR YOUR RECORDS down the side. I have.", ["paperbird_pam","grandma_dot"]],
  "letters-7-1119": ["bench", "Dot and Ruth opening letters on the bench as Morgan passes with a box", "That’s Morgan in the back. The box is full of typewriters. I told them there’s a perfectly good shopping cart in my garage. They said that’s how they got the last lot home.", ["faxmoth_13","grandma_dot","paperbird_pam"]],
  "puppets-2-1632": ["frogs", "Mel and Tess making green sock puppets at the coffee table", "Tess can make hers wink. I’ve got to take mine off and hold him upside down to get both eyes looking the same way.", ["tapeattic_tess"]],
  "puppets-3-1514": ["wave", "Tess filming Ray and Comet in the yard", "That’s my finger telling Comet to stay. I was supposed to stand farther over. Tess says if you see it on your TV you have a better TV than we do.", ["tapeattic_tess"]],
  "puppets-5-1224": ["moon", "Carla holding Mr. Boots over Mel’s cardboard puppet theatre", "Here he is considering the offer. Note the white gloves. He brought those from home.", ["mossmunch_mel"]],
  "puppets-6-2106": ["premiere", "Mel, Tess and Ray watching their movie as Comet gets into the popcorn", "This is how we learned there was a second camera running. Ray’s mother put it on top of the TV. We’ve got seven minutes of us and a close-up of somebody’s nose turning it off.", ["mossmunch_mel","fetchquest_ray"]],
  "quarters-0-1722": ["compact", "Babs squints into a compact behind the game while Dee carries a basket past", "That girl stood watching me for ten minutes. Then she turned round, looked in the big mirror over the sinks and read me the number. Somebody tell her she left a black sock.", ["deckwrecker_dee"]],
  "quarters-0-2143": ["towels", "Babs checking Queenie’s notebook while Sid folds a pink towel behind them", "Babs spotted a seven I’d copied as a one. She made me do the page over. Meanwhile the guy behind us folded the same towel three times. I thought he was waiting to play.", ["bubble_babs","safetypin_sid"]],
  "quarters-6-1918": ["stool", "Queenie and Babs outside the laundromat, Babs perched on a red stool", "Marcy made us trade places for the second one. Turns out the minute Babs has both feet on the ground she goes back inside to work.", ["bubble_babs","marcy_flash"]],
  "quarters-10-2306": ["fries", "Queenie and Babs’s nephew laughing over fries at the bowling alley", "He’s trying to stop his mother taking a second picture. She got a lift out with the morning league. We’d been sitting there half an hour before either of us knew she was in the building."],
  "carbon-1-2216": ["curb", "Dee and Sid laughing over fries at the skate park", "dee asked if the pink towels were for the band. i told her they were for the dog. we don’t have a dog. i like the pink towels. there. tell the papers.", ["deckwrecker_dee"]],
  "carbon-5-2048": ["shades", "Nico holds the camcorder while Dee tries on the silver shades", "Dee doing me waiting for somebody to say they got it on tape. Brutal. She did the little chin thing before I knew I did the little chin thing.", ["deckwrecker_dee"]],
  "carbon-7-1005": ["spill", "Ian and Dee picking up pink and orange paper while Queenie uses the copier", "The young lady at machine two is enlarging a high score sheet. She called out three hundred and twelve. I said the machine only goes to two hundred percent. She’d counted the sheets on the floor.", ["deckwrecker_dee","quarter_queen"]],
  "carbon-11-2114": ["folding", "Sid with a pink copy of the zine while Nico and Dee fold pages behind him", "nico’s doing the orange ones in sunglasses because he says it takes the edge off. dee’s on pink. i’m reading out the classified ads in the voice of the lady who tells you your call is important.", ["neonblade_nico","deckwrecker_dee"]],
  "barrel-7-0905": ["ears", "Queenie giving Dex rabbit ears as he examines a video cassette", "For the record, I knew she was doing that. You can see practically the whole room in the little window on a tape. I was waiting to see how long she’d hold it.", ["quarter_queen"]],
  "siege-1-2011": ["lens", "Rae grins as Thane inspects a soldier through a lens. Dex is on the sofa with a mug", "Dex came to collect the magnifying glass. I said sit down, Thane’s nearly done. He’s had time to finish the crossword in the paper it came wrapped in.", ["riftscribe_thane","code_dex"]],
  "siege-4-0022": ["pizza", "Dex and Thane arguing across the river while Rae eats pizza", "Dex says you can walk through flour. Thane says try it in wet boots. That was my third slice. I took the little plastic table out of the box and put it down by the river as a tollbooth.", ["riftscribe_thane","code_dex"]],
  "siege-10-2115": ["paint", "Rae showing Thane a freshly painted miniature over takeout cartons", "He’s got a very steady hand. I let him do one eye. When I got up to put the kettle on he turned the fellow round so he could see out the window.", ["riftscribe_thane"]],
  "quarters-3-1346": ["sheet", "Queenie under a flowered sheet at the arcade cabinet", "She came out once to ask if I had anything in a solid color. Apparently the roses were coming up on the scores."],
  "weather-0-1810": ["drawer", "A drawer of cassettes and batteries under yellow Formica", "Dad says the white one is rain. I asked how he knew. He said he put the white one on top so he’d know which one it was. Dad, this drawer has been upside down twice."],
  "carbon-2-1711": ["westgate", "A skateboard at the curb under an orange streetlight", "Sid said get a shot of the light going out. Sid, I have six shots of the light being out. You owe me for six. Also, Babs, that sock’s his. Mine have little white skulls."],
  "blue-road-1-1850": ["atlas", "A finger on the map between two battered fantasy annuals", "That’s Ruth’s finger. For a whole afternoon I thought she’d been pointing at the bend. Today she asked if I’d got the biscuit crumb out of the fold."],
  "necktie-1-1218": ["silk", "Blue spotted silk and a matching handmade card beside pinking shears", "I take a picture of everything before I give it away. Jean says it spoils the surprise when I ask her to hold it up beside the window."],
  "contact-sheet-8-0631": ["linda", "Linda just leaving the frame, with the feeder above the empty chair", "We went out this morning to show Marcy how Linda did it. I said I could be out of that picture in three seconds flat. Linda says we’ll see when my roll comes back."],
  "barrel-5-2026": ["ducks", "A house key pinned to the smallest of three felt ducks", "I let him in with my key last Christmas and he went straight over and hung his up. He’s been living in that apartment for seven years. His key opens a bicycle lock now."],
  "hole-punch-2-1721": ["pocket", "A paper pocket made from a photocopy next to a red punch", "Practice one. Fold the bad print with the picture outside or somebody will spend ten minutes trying to open it to see what you saved. Somebody was me."],
  "siege-2-2340": ["flour", "Miniature soldiers at a flour-covered bridge on a kitchen table", "The four in the photograph is Rae’s roll to see which way the wind blew. I have applied for custody of the bridge until the paste dries."],
  reunion: ["lanes", "A man in a red flowered shirt bowling at a family gathering", "This one you can put up. That’s my mother over my left shoulder. She’s laughing because I just told her to watch how I do it. I’m not sending you the next one. — R. Bickford"],
  transfer: ["booth", "The booth chair, a broken pencil and a coin beside the mixing console", "i went back in to get a picture before the morning man tidied up. this is after he tidied up. he took his sandwich."],
  classroom: ["lid", "A round speaker wired to the underside of a wooden desk lid", "mack sent me this from the equipment room. i’d forgotten the little trough for your pencil. we used to roll a pencil over the edge and ask him which end hit the floor first. he always said the rubber. took me years to work out he could hear it bounce."]
} as const;

export function snapshotFor(id: string) {
  return Object.hasOwn(prints, id) ? prints[id as keyof typeof prints] : undefined;
}

export function inPhoto(id: string, ownerId: string) {
  const cast: readonly string[] | undefined = snapshotFor(id)?.[3];
  return cast?.includes(ownerId) ?? false;
}

// Notes scribbled next to a scan can point to another member's copy.
const followups: Record<string, [string, string]> = {
  arch: ["breakfast-8-2240","I got off the floor in time for the show"],
  openmic: ["borough-4-1316","My other job this week"],
  pads: ["freight-1-1036","Lenny wrote down the bells"],
  trestle: ["freight-8-1603","Sunday service • where the spoons go"],
  sunday: ["freight-2-2319","Back to Simon and his player"],
  republic: ["borough-3-1447","The last picture before the revolution"],
  toast: ["supper-4-0016", "he got it right eventually :)"],
  triangles: ["supper-0-2354", "the reason we had to go out"],
  soda: ["supper-3-2048", "Rico’s other gig that night"],
  sizzle: ["spoon-3-1812", "Me on the drinks run"],
  ports: ["spoon-3-2147", "The eventual ruler of Port Oblivion"],
  portable: ["letters-4-1736", "My hat on Morgan"],
  postage: ["letters-7-1119", "Delivery confirmed"],
  frogs: ["puppets-6-2106", "Our first audience"],
  premiere: ["puppets-3-1514", "Comet’s screen test"],
  compact: ["carbon-2-1711", "Dee wrote back about the sock"],
  westgate: ["quarters-0-1722", "Babs caught me on wash day"],
  towels: ["carbon-1-2216", "Found the guy with the towel"],
  curb: ["quarters-0-2143", "yes that’s me in the back"],
  stool: ["carbon-7-1005", "Ian got me making a spare for the bowling alley"],
  spill: ["quarters-6-1918", "The original went in Babs’s window"],
  ears: ["siege-1-2011", "Rae has photographic proof I lent out my good lens"],
  lens: ["barrel-7-0905", "Dex, back when he still had time for tapes"],
  pizza: ["siege-2-2340", "Thane took a picture of the evidence"],
  shades: ["carbon-11-2114", "Got them back in time for folding duty"]
};

export function printPhoto(id: string, published: readonly {id: string}[] = [], bonus = "") {
  const print = snapshotFor(id);
  if (!print) return "";
  const [name, alt, note] = print;
  const next = followups[name];
  const link = next && published.some(post => post.id === next[0])
    ? `<nav class="orbit-bulletin"><button type="button" data-read-post="${next[0]}" data-open-print>${next[1]} »</button></nav>` : "";
  const src = new URL(`../assets/images/snapshots/${name}.jpg`, import.meta.url).href;
  return `<details class="member-print photo-${name}"><summary><img src="${src}" width="420" height="420" alt="${alt}"><span>${name}.jpg</span></summary><div>${note}</div>${bonus}${link}</details>`;
}
