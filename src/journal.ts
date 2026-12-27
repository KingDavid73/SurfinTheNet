import type { GameState, JournalEntry, PageDefinition } from "./types";

const visits: Record<string, string> = {
  "web://rainbow.gdn/home": "Juniper has a garden on the computer. I could almost hear the screen door.",
  "web://rainbow.gdn/modem": "Modem is a cat. This clears up several things Juniper said.",
  "web://rainbow.gdn/about": "June 14. Juniper says Raven forgot her birthday once and now has a system.",
  "web://rainbow.gdn/guestbook": "Raven promised Juniper he couldn’t forget her birthday again. Juniper thinks he used it for the Black File.",
  "web://rainbow.gdn/old/phonejack.html": "Juniper heard her old answering machine on a call at 11:17 PM. She got rid of that machine months ago. She used the same greeting on Orbit.",
  "web://nightsignal.net/home": "Found Mira’s Night Signal page. There’s a whole other town awake after midnight.",
  "web://nightsignal.net/fieldlog": "Mira timed the call on a stopwatch. Eleven seconds, but the station clock slipped back four. The caller asked for the lower room.",
  "web://nightsignal.net/archive": "There’s a gap in the Night Signal recordings. Mira left a place for the missing sound.",
  "web://raven.web/home": "Raven has a remarkable amount of purple ink for somebody who works in the shadows.",
  "web://raven.web/orbit": "Orbit welcomed Raven back with the phone cord out. He caught the address of a switchboard that keeps call slips.",
  "web://raven.web/links": "Mira’s radio, Juniper’s phone, the Orbit directory. Raven drew lines between all three.",
  "web://raven.web/vault/conclusion": "Raven’s got the right computer. What I’d like to know is why a machine that’s supposed to keep the directory running is placing calls. I’ll let him worry about the dream aliens.",
  "web://legacy.orbitos.local/home": "Found the old OrbitOS sales pitch. The Technology page might tell me what the caller meant by “lower room.”",
  "web://legacy.orbitos.local/technology": "The old Technology page puts a computer in the lower room. Its job was to count visits and keep Orbit running. Raven wanted the name under that picture.",
  "web://orbitnet.local/below": "There’s a page underneath the directory. It says it isn’t in the public index. Fair enough.",
  "web://bytebarn.com/home": "Byte Barn. I’d forgotten the name. I’m going to have a much harder time forgetting the song.",
  "web://cosmiccrust.biz/alienclub": "I looked into joining a pizza club from outer space. Mostly for the birthday pizza.",
  "web://gamegrid.zone/users/lagmaster99/rankings": "LagMaster keeps a list of who’s washed up. I checked it for my name.",
  "web://gamegrid.zone/users/lagmaster99/comet-logo": "Spent a while staring at pictures of old game boxes. Which way DID that comet point?",
  "web://xtreme.zone/users/deckwreckerdee/curb-hum": "Dee recorded a humming curb. I’ll be listening at every street corner now.",
  "web://petplanet.zone/users/catnapcarla/porch-panther": "Carla’s pictures of the porch have a lot going on in the background.",
  "web://rainbow.gdn/moonseed-moth": "Juniper has a visitor in the garden after dark. The moth has its own page now.",
  "web://yesterday.zone/users/bigbassbob/lake-knocker": "Bob went down to the lake and came back with paperwork.",
  "web://fanverse.zone/users/blipzobeliever88/cap-stripe": "Three sheets about a stripe on a cap. I caught myself comparing the corners.",
  "web://morrow-five.net/home": "Somebody dug up an old broadcast about five towers. I’d like to hear the original tape.",
  "web://glasslake-field.gov/home": "People around Glass Lake still disagree about what was in the sky that night.",
  "web://quiet-county.org/home": "Quiet County had three groups of people who used to turn up at the same meetings. Someone posted scans of three letters and claims that’s what broke them up.",
  "web://foldedwire.net/cabinet": "Looked through FaxMoth’s cabinet. Even the dullest scrap of paper has a number here.",
  "web://index-null.net/home": "Index Null keeps a dead letter office for web pages. I wonder who gets to decide a page is dead.",
  "web://archive.orbitnet.local/labs/findings": "Trial 12C. “Nine in ten say it’s time to move on.” They made that number up. Eleven people wanted another hearing. One raised her hand.",
  "web://soundwave.zone/features/byte-barn-forever": "The festival lineup is out. All those people, all that equipment, and the same old crooked clap.",
  "web://freshorbit.zone/users/bigrandy/checkingin": "Met Big Randy. He seems to be shouting all the way from his minivan.",
  "web://wideworld.online/company/silverdial-bridge": "The WideWorld paperwork goes back to SilverDial. Same bridge, different name on the bill."
};

const cases: Record<string, string> = {
  morrow_five: "Morrow Five. I spent all that time counting numbers someone added to a tape. Ruth’s son was counting porch lights. Two for the county announcer. Thirteen for Nell. He still looks at number eight when he drives by. GL-9.",
  glass_lake: "Glass Lake. Take the aerial off and you can still hear a woman talking. The man in the van thought someone had handed her the mike. He was listening to GL-9. Orbit bought a version for shops. How would I know when the person at the other end went home?",
  quiet_county: "Quiet County. Cedar pulled the story in time. Nell lent them her list so everybody would know where to meet. Underneath her statement the office had worked out how to keep fourteen families home with one phone call. She signed for a sound check at Glass Lake. GL-9."
};

export function normalizeJournal(value: unknown): JournalEntry[] {
  if (!Array.isArray(value)) return [];
  const seen = new Set<string>();
  return value.filter(entry => {
    if (!entry || typeof entry.id !== "string" || !entry.id || seen.has(entry.id) ||
        typeof entry.text !== "string" || !entry.text || typeof entry.at !== "string" ||
        !/^\d{4}-\d\d-\d\dT\d\d:\d\d/.test(entry.at) || !Number.isFinite(Date.parse(entry.at))) return false;
    seen.add(entry.id);
    return true;
  });
}

// Entries use the simulated clock. Never infer a discovery from a queued reply or a guessed URL.
export function remember(state: GameState, id: string, text: string) {
  if (state.journal.some(entry => entry.id === id)) return;
  state.journal.push({ id, at: state.gameTime, text });
}

export function recordVisit(state: GameState, page: PageDefinition) {
  if (page.url === "web://raven.web/vault/conclusion" && !state.flags.darkraven_conclusion_unlocked) return;
  if (page.url === "web://archive.orbitnet.local/labs/findings" && !state.discoveredMysteries.includes("adaptive_index")) return;
  const text = visits[page.url];
  if (text) remember(state, page.url, text);
  else if (page.url === "web://raven.web/vault" && !state.flags.darkraven_vault_unlocked)
    remember(state, "vault-lock", "The Black File has a four-digit lock. Two copies of the same mail inside. What did Raven ask that made the sender repeat himself?");
  else if (page.commentsEnabled && page.url.endsWith("/home") && page.site !== "revival")
    remember(state, "first:" + page.ownerId, impressions[page.ownerId] ?? "Stopped in at “" + page.title + "”.");
}

export function recordCase(state: GameState, id: string) {
  if (cases[id]) remember(state, "case:" + id, cases[id]);
}

export function journalView(entries: JournalEntry[], selectedDay: string, query: string) {
  const term = query.trim().toLowerCase();
  const days = [...new Set(entries.map(entry => entry.at.slice(0, 10)))];
  const index = days.includes(selectedDay) ? days.indexOf(selectedDay) : days.length - 1;
  const day = days[index];
  const visible = entries.filter(entry => term
    ? entry.text.toLowerCase().includes(term) || entry.at.slice(0, 10).includes(term)
    : entry.at.startsWith(day));
  return { day, previous: days[index - 1], next: days[index + 1], visible, searching: Boolean(term) };
}
// First impressions, separate from the site's own search description.
const impressions: Record<string, string> = {
  rocketbox_rick: "Rocketbox still makes the sort of toy I’d have asked for twice on the same Christmas list.",
  major_munch: "Moon Munch has a space program. I was just looking for breakfast.",
  kip_toonburst: "Looked up the ToonBurst schedule. I’d forgotten how early Saturday used to start.",
  king_cal: "King Cal’s Auto Kingdom is on the web. I read the whole thing in his voice.",
  honest_earl: "Honest Earl is very anxious that I know how honest he is.",
  rewind_riley: "Looked in at Rewind Harbor. I miss picking a movie just from the back of the box.",
  bubble_babs: "Bubble Borough might be the only laundromat in town with a better web page than the bank.",
  petal_pat: "Spent a little time window shopping at Snapdragon & String. Flowers look odd without the smell.",
  faraway_frankie: "The travel office is on Orbit. I got as far as imagining what I’d pack.",
  inkmoth_ian: "InkMoth does copies and faxes. Useful to know, considering the state of my printer.",
  sofa_sylvia: "Took a trip through Sofa Safari without leaving my chair.",
  dr_marlow: "Found a dentist’s office called Molar Meadow. I like the fish.",
  gurgle_gus: "Somehow ended up at Gurgle Brothers Plumbing. All the taps here are fine.",
  nest_nora: "Looked up NeighborNest. Even the credit union has a little home here.",
  halo_holly: "Browsed the Halo Comb salon. Considered doing something drastic to my hair.",
  veluna_kaye: "Ended up reading about sleep on the computer. I should probably just turn it off.",
  aureline_julian: "Looked at the new Aureline cars. The pictures are free, at least.",
  kestrel_vera: "Went through the Kestrel Electronics site. Made my machine feel its age.",
  westbell_dale: "The West Bellwater rec center has a page. Funny to find somewhere I could actually walk into.",
  bigbang_meg: "Big Bang Burger managed to make me hungry through a telephone wire.",
  nullstate_curator: "Browsed NULL/STATE. I think I’m dressed wrong to be looking at this page.",
  dogeared_ruth: "Found Dog-Eared Moon Books. I’d like to spend a rainy afternoon in there.",
  secondsunrise_mavis: "Second Sunrise sells the kind of things I thought only my family kept.",
  criticalhit_gabe: "Looked around Critical Hit. I wonder how much of the evening goes into explaining the rules.",
  marcy_flash: "Marcy Flash takes portraits. I practiced a smile in the dark part of the screen.",
  wondervale_guest: "Went as far as the gates of WonderVale without getting in a car.",
  greenstripe_ron: "Found a lawn service on Orbit. Somebody must have typed all this with grass on their shoes.",
  hank_tank: "Hank’s Tank & Field. I have now seen a septic service with a homepage.",
  pixelpetal_dana: "Dana makes pages for other people. I wonder how long she spent on her own.",
  maximart_1844: "Lost my place in Maxi-Mart. Just like being there.",
  lagmaster_99: "Found LagMaster’s Frag Shack. He talks like there’s a crowd behind him.",
  velvet_mage: "VelvetMage keeps a record of the games she plays. I usually just save over the same slot.",
  player_four: "PlayerFourEver seems to have enough room on the couch for everybody.",
  modkit_maddy: "Looked in on Maddy’s Map Lab. She’d probably find a way out of the map I’m stuck on.",
  quarter_queen: "QuarterQueen keeps track of the arcade scores. Nobody’s getting away with rounding up.",
  code_dex: "Found CodeDex’s Secret Index. There’s a very particular pleasure in a list with everything in its place.",
  riftscribe_thane: "Thane takes Riftborne very seriously. I’d hate to play him for keeps.",
  minimarshal_rae: "Rae writes up a game with friends like it happened hundreds of years ago.",
  bitbunker_burt: "Burt collects old computers. Wonder if mine would make the cut.",
  deckwrecker_dee: "Dee can find a use for a perfectly ordinary curb that never occurred to me.",
  crankcase_cole: "Looked around Cole’s BMX page. I could almost feel the grit in the chain.",
  neonblade_nico: "Found Nico’s Eight-Wheel Uplink. My ankles hurt just looking at it.",
  tiderider_ty: "Ty’s got pictures from the coast. For a few minutes this room felt a lot less small.",
  throttle_troy: "Troy races under number 317. I’ll know who to look for now.",
  scootlord_ollie: "Ollie has appointed himself lord of the scooters. I haven’t seen a rival claim yet.",
  veloce_viktor: "Viktor’s Riviera looks expensive even at this resolution.",
  catnap_carla: "Carla says Mr. Boots owns the page. I believe her.",
  fetchquest_ray: "Ray has a whole backyard’s worth of adventures with Comet.",
  bunbrigade_bea: "Looked in on Bea’s Bun Brigade. Rabbits take up more space than you’d think.",
  hamcam_hal: "Widget the hamster has a more complicated network than I do.",
  iguana_iris: "Found Gomez in the Green Room. Iris has put a lot of thought into the life of one iguana.",
  skunkuncle_sam: "Somewhere in town there’s a skunk called Pepper with a cabinet to patrol.",
  mossmunch_mel: "Mel’s saved a little bit of the Moonlings for anybody who remembers them.",
  blipzo_believer_88: "Mall Dimension Zero has a very devoted investigator. I’m still trying to work out what’s a game and what’s a rumor.",
  tapeattic_tess: "Tess put the StarThimble Weather Cabinet on the web. I remember things looking bigger on television.",
  prismpilot_aya: "Looked through Aya’s PRISM//5 shrine. She must go through a lot of paint.",
  deepdelver_dot: "Started down Dot’s Gemwell page. I shouldn’t have assumed there’d be a bottom.",
  mapmouse_mina: "Mina’s map of Orra is unfinished. So much the better for wandering.",
  road_hog_ron: "Found Ron’s Iron Horse page. I can picture him polishing the bike for its photo.",
  grandma_dot: "Found Dot’s NEW homepage. The capitals seem important.",
  colonel_hal: "Colonel Hal’s family history made me realize how few of my own great-grandparents I can name.",
  railroad_lenny: "Lenny’s got an entire railroad in his basement. I keep thinking about the little people waiting on the platforms.",
  big_bass_bob: "Bob’s fishing page has jokes on it. I suspect at least one of them has already gone around by email.",
  faxmoth_13: "The Folded Wire is full of paper. I didn’t expect to find a filing cabinet on the internet.",
  tapedeck_keesha: "Keesha saved the King Cal commercials people used to fast-forward through.",
  barnbeat_ben: "Ben went looking for a jingle and came back with a collection of strange addresses.",
  linklily_99: "Followed Lily on a little field trip through the web. I’m going to need more bookmarks.",
  rookie_rayna: "Rayna is writing down her first week online. I know the feeling.",
  rerun_zack: "Zack made a page about old pages. I wonder who’ll keep a copy of his.",
  starline_steph: "Steph is keeping the 5th Exit fans informed. There’s a lot to keep up with.",
  safetypin_sid: "Sid’s Stapled Noise looks like it ought to leave ink on my fingers.",
  flannel_mason: "Found Mason’s guitar room. I can imagine ducking under the ceiling.",
  subbass_simon: "Simon takes music apart and puts it back together in a different order.",
  country_cass: "Read Cass’s Saturday Country Notebook. Some songs come with a whole drive home attached.",
  rhymetape_rico: "Found Rico’s tape exchange. Makes me wish I’d kept my old double cassette deck.",
  toni_pizza: "Looked up Cosmic Crust. Pizza, arcade games and aliens all under one roof.",
  bev_paws: "Stopped by Paws & Claws. I can browse pet supplies for an animal I don’t even own.",
  pulsenet_jax: "PULSE/NET wants me to play against the world. I’d settle for a decent connection.",
  axiom_liaison_02: "Read the VANTA² pitch. I wonder how many people will buy one for the DVD player.",
  cubby_clover: "CUBIT has room for four controllers. I’d need more chairs."
};
