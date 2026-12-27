import { seasonReports } from "./season.ts";
import type { GameState } from "./types";

export const home = {
  railroad_lenny: "web://yesterday.zone/users/railroadlenny/home",
  subbass_simon: "web://soundwave.zone/users/subbasssimon/home",
  road_hog_ron: "web://yesterday.zone/users/roadhogron/home",
  country_cass: "web://soundwave.zone/users/countrycass/home",
  prismpilot_aya: "web://fanverse.zone/users/prismpilotaya/home",
  bunbrigade_bea: "web://petplanet.zone/users/bunbrigadebea/home",
  iguana_iris: "web://petplanet.zone/users/iguanairis/home",
  crankcase_cole: "web://xtreme.zone/users/crankcasecole/home",
  darkraven_xx: "web://raven.web/home",
  rhymetape_rico: "web://soundwave.zone/users/rhymetaperico/home",
  lagmaster_99: "web://gamegrid.zone/users/lagmaster99/home",
  velvet_mage: "web://gamegrid.zone/users/velvetmage/home",
  modkit_maddy: "web://gamegrid.zone/users/modkitmaddy/home",
  grandma_dot: "web://yesterday.zone/users/grandmadot/home",
  faxmoth_13: "web://foldedwire.net/home",
  catnap_carla: "web://petplanet.zone/users/catnapcarla/home",
  fetchquest_ray: "web://petplanet.zone/users/fetchquestray/home",
  bubble_babs: "web://bubbleborough.com/home",
  quarter_queen: "web://gamegrid.zone/users/quarterqueen/home",
  juniper_gdn: "web://rainbow.gdn/home",
  mira_917: "web://nightsignal.net/home",
  inkmoth_ian: "web://inkmoth.copy/home",
  safetypin_sid: "web://soundwave.zone/users/safetypinsid/home",
  deckwrecker_dee: "web://xtreme.zone/users/deckwreckerdee/home",
  neonblade_nico: "web://xtreme.zone/users/neonbladenico/home",
  dogeared_ruth: "web://dogearedmoon.books/home",
  mapmouse_mina: "web://fanverse.zone/users/mapmousemina/home",
  rosepatch_ruth: "web://rosepatch.home/garden",
  paperbird_pam: "web://paperbird.home/crafts",
  hearthside_ellen: "web://hearthside.home/welcome",
  marcy_flash: "web://marcyflash.photo/home",
  big_bass_bob: "web://yesterday.zone/users/bigbassbob/home",
  mossmunch_mel: "web://fanverse.zone/users/mossmunchmel/home",
  tapeattic_tess: "web://fanverse.zone/users/tapeattictess/home",
  code_dex: "web://gamegrid.zone/users/codedex/home",
  linklily_99: "web://freshorbit.zone/users/linklily/home",
  rookie_rayna: "web://freshorbit.zone/users/rookierayna/home",
  rerun_zack: "web://freshorbit.zone/users/rerunzack/home",
  riftscribe_thane: "web://gamegrid.zone/users/riftscribethane/home",
  minimarshal_rae: "web://gamegrid.zone/users/minimarshalrae/home"
};

export type Author = keyof typeof home;
type Entry = [day: number, time: string, author: Author, title: string, ...paragraphs: string[]];
interface Serial {
  name: string;
  startsIn: 1 | 2 | 4;
  entries: Entry[];
}

// Local calendar offsets from the day the neighborhood opens. All entries are
// public from their publication time onward, including during long absences.
const serials: Serial[] = [
  {
    name: "breakfast", startsIn: 1, entries: [
      [2,"09:10","road_hog_ron","Somebody at the Grill needs a map",
        "The gal with the guitar has a song where a man leaves the county on Route 9 and ten miles later he’s eating breakfast at the Blue Bird. I told her she’s put that poor fellow in the middle of a gravel pit.",
        "She pulled out a chair with her foot and said show me."
      ],
      [3,"11:29","country_cass","Field work",
        "Ron had a better road. Out past the orchard, over the old bridge to the Blue Bird. I asked if he minded driving it so I could get down the names on the mailboxes.",
        "He took the bike. I took my car. Every time we passed something that rhymed with leaving he’d pull over and wait for me."
      ],
      [8,"22:40","iguana_iris","Thursday at the Glasswater Grill",
        "Went to hear Cass. Halfway through the new one she asked the fellow at the end of the counter how far he got before he turned around. He said as far as the sugar bowl.",
        "She fit it right in. I took a picture in case I ever need to explain what I mean when I say I like country music."
      ],
      [9,"08:26","road_hog_ron","Correction to the mileage",
        "It was me that turned back. Years ago, first time I packed up the bike. Sat at the Blue Bird half the morning moving the sugar bowl from one side of the table to the other. Finally I rang my dad and asked if he’d put the gate up for me.",
        "She sang the bit about the gate twice. I went round this morning to see if the pay phone was still there."
      ]
    ]
  },
  {
    name: "freight", startsIn: 1, entries: [
      [1,"10:36","railroad_lenny","Microphone clearance",
        "Answered a fellow’s ad for the sound of a train going over a bridge. I did specify the gauge. He came down the stairs, saw the trestle and said oh good, we can get both ends on the same tape.",
        "He lay on the floor in his good coat for nearly an hour. I put down the bath mat."
      ],
      [2,"23:19","subbass_simon","more memory please",
        "got eleven seconds free on the box. lenny wanted the whole crossing including the little gate going back up. gate alone takes nine.",
        "gave him the headphones. he found the button that makes a sound repeat for as long as you hold it down. went up for water. came back. still holding it."
      ],
      [4,"17:40","crankcase_cole","I went over for a spoke wrench",
        "Old man Kruse was doing a pretty good impression of my back wheel with two spoons. Asked me to coast from the top of his drive into the garage while Simon got it on tape.",
        "If you hear a little ping every time round, that’s where I clipped the mailbox. It was already crooked."
      ],
      [8,"16:03","railroad_lenny","Sunday timetable",
        "Simon brought the finished record over. There’s a long stretch in the middle where the music goes away and you hear the gate come up. All nine seconds.",
        "He’s asked if he can bring his father round. I’ve taken the boxes off the other chair."
      ]
    ]
  },
  {
    name: "borough", startsIn: 1, entries: [
      [0,"22:05","bunbrigade_bea","Need somebody good at drawing castles",
        "Aya offered to draw the capital for the rabbits. I sent her the dimensions of the rug. She came back with a list of questions about who gets the throne if the queen has no children.",
        "I wrote MAPLE in all the boxes. She’s coming over Saturday."
      ],
      [3,"14:47","prismpilot_aya","The treaty of the rug",
        "Bea had a stack of boxes from the shoe store. We made the capital of my comic in an afternoon. The bridge lifts up so Bea’s dad can get the vacuum through.",
        "I wanted a balcony for the coronation. Bea said the queen would eat it. Finally somebody who reads the notes at the back."
      ],
      [4,"13:16","iguana_iris","My first job in pictures",
        "They needed a low angle on the palace. Apparently my qualifications were a good camera and a willingness to put my face on the carpet.",
        "Mochi wouldn’t come out until we took down the flags. I have a whole roll of the inside of a shoe box and one perfect rabbit."
      ],
      [7,"19:55","bunbrigade_bea","We are a republic now",
        "Maple took a shortcut. The palace leaned over very slowly and sat on the opera house. Both rabbits were in the kitchen by the time it went.",
        "Aya brought the next eight pages round. Right in the middle of a speech the queen looks out at all those nice tall buildings and says she’d like to be able to see the sea again."
      ]
    ]
  },
  {
    name: "supper", startsIn: 1,
    entries: [
      [0, "23:54", "juniper_gdn", "the good plate",
        "darren came over with a loaf of bread under his arm. i thought that was so sweet i went and got the plates with the little violets on. those are for when somebody’s just had a baby or come back from overseas.",
        "he says my mother’s stove runs hot. my mother says he’s welcome to come and do the other side of the bread tomorrow."
      ],
      [1, "22:10", "mira_917", "Two orders of the usual",
        "juniper wanted to know how the diner gets the cheese to melt all the way to the corners. darren said he’d rather sit by himself than let us ask.",
        "she asked. the cook came out, sat down opposite darren and drew him a little diagram on his placemat. they were still there when i got on the bus."
      ],
      [3, "20:48", "rhymetape_rico", "Side one is all butter",
        "Darren’s got a job for me. Says you can tell when to turn it over by the sound. I said prove it.",
        "We did five takes in my kitchen. Mira put a line on the tape box every time she heard it go quiet. On the fifth one she called it from the hall with the door shut. That one I ate standing up."
      ],
      [4, "00:16", "darkraven_xx", "i owe somebody a loaf of bread",
        "the trick is a lid. the guy at the diner drew a whole pan with a handle and a burner and a little arrow pointing at the lid.",
        "juniper fell asleep on my arm. for about twenty minutes i sat there watching rico clean his mother’s stove with a toothbrush. he got all the way round one burner before he looked up and saw i was awake.",
        "we’ve got the kitchen again next thursday if anybody wants to come."
      ]
    ]
  },
  {
    name: "spoon", startsIn: 1,
    entries: [
      [1, "16:35", "modkit_maddy", "Bring a controller if you have one",
        "Evan said he had six. We appear to have caught a single adult specimen with six heads.",
        "Two work. One works if the person on the left holds very still. I’m taking the other three home. He’s got a whole tournament drawn up in four colors and I’d like him to get to use it."
      ],
      [2, "19:38", "velvet_mage", "The flags at the edge of the map",
        "If you lose in the first round you have to sit in Evan’s basement for two hours waiting for your ride. I asked if the vanquished might at least have a country of their own.",
        "He found me a box of toothpicks. By supper we had a peninsula, two rival ports and a place where you can pay a small fee to have your defeat expunged from the public record."
      ],
      [3, "18:12", "modkit_maddy", "Found the fault in player two",
        "If you sit on the loose cord you can make the other person jump by leaning back. Val figured it out on the ice level. We went all the way back to the start so she could do it again.",
        "Evan went upstairs for the soldering iron. Came back with a cushion. We played like that for an hour."
      ],
      [3, "21:47", "lagmaster_99", "OFFICIAL RESULTS pending",
        "i had the finals all set up and they were still playing the ice level. so i moved the finals to the ice level. winner gets the spoon.",
        "val says the spoon goes to whoever made it possible for everybody to play. maddy pointed at me. i pointed at maddy. val said she already gave maddy the good controller.",
        "i’m leaving it on top of the tv. it looks pretty good up there actually."
      ]
    ]
  },
  {
    name: "puppets", startsIn: 1,
    entries: [
      [2, "16:32", "mossmunch_mel", "Two vacancies in a very small boat",
        "Tess brought over her dad’s camera so we could see what our voices sounded like doing both halves of an argument. We’ve got two frogs who’ve been going round in circles in a rowboat for three weeks. They each think the other one has the other oar.",
        "We need somebody on shore to wave at them. You won’t get wet. The water is a bath towel."
      ],
      [3, "15:14", "fetchquest_ray", "COMET GOT THE PART",
        "I showed Tess he can wave with either paw. She got down on the grass to get the shot with the sky behind him so it looks like the frogs are really small.",
        "The part where he runs toward the camera and it all goes black is him coming to see why she was lying down."
      ],
      [5, "12:24", "catnap_carla", "A brief appearance by management",
        "Mr. Boots was asked to play the moon. Apparently they wanted just his face looking down over the water. I said I could promise them the back of his head.",
        "He went round behind the theatre, got in the box with Mel and stayed for both shows. I was allowed to take his coat home. By which I mean my coat."
      ],
      [6, "21:06", "tapeattic_tess", "Seven minutes with the credits",
        "We lost a whole afternoon trying to get a shot of an oar coming up out of the water. Everything we tried looked like a wooden spoon. In the end I ran the film of the dog backwards so it starts in the dark and he backs all the way down the lawn.",
        "Ray did a very small voice for him. “I’ve been to the other end. It’s the same.”",
        "Mel’s dad wants us to do one for his retirement dinner. I asked him when. He said in about eleven years."
      ]
    ]
  },
  {
    name: "letters", startsIn: 2,
    entries: [
      [1, "14:25", "grandma_dot", "Can I borrow a capital W",
        "I took my old portable along to the library. There was a young person there fixing typewriters for the price of a stamp. I said it was a shame about the W as I have two granddaughters in Wisconsin.",
        "Morgan turned it upside down over a newspaper. Out came a hairpin, a collar button and a little dried up pea. I have a fair idea whose pea that was."
      ],
      [2, "12:06", "paperbird_pam", "An idea for the long scraps",
        "There’s a strip left over when I cut down the menus for the lunch counter. Fold it up eight times and you can fit a whole family in a business envelope.",
        "Ruth asked for two ladies with room between them for a park bench. I thought I could do that freehand. I’ve made her a pair of ladies carrying a piano. Ruth did a much better bench herself. I snipped it down the middle so she and Dot could have a lady apiece."
      ],
      [4, "17:36", "faxmoth_13", "Return postage",
        "I brought a roll of stamps and set out a tray marked OUT. Fourteen people mailed something. At closing there were two envelopes left in the tray, each addressed to someone at the next table.",
        "I offered to walk them over. Both senders insisted on the full service. I dropped them in the box outside on my way to the bus."
      ],
      [7, "11:19", "rosepatch_ruth", "Dot, I have your half",
        "I wrote to ask Dorothy if she still had the photograph of us sitting outside the post office the year they put the bench in. Seems she was writing to ask me the same thing. She’d put in the left half of Pam’s paper bench. I’d sent her the right.",
        "We took the envelopes down there this morning to open them together. Pam took this for us. When I asked what we owed her she said for heaven’s sake could we please sit a little closer together."
      ]
    ]
  },
  {
    name: "quarters", startsIn: 1,
    entries: [
      [0, "17:22", "bubble_babs", "Who has the key to the game?",
        "Man came in with a hand truck while I was at the bank. Told my sister he’s collecting the video game by dryer twelve on Saturday. She said fine. She would have let him take the dryers.",
        "Is there a phone number on the back of that thing? I can get a ruler between it and the wall. I’ve got a little mirror out of my purse but I can’t read backwards."
      ],
      [0, "21:43", "quarter_queen", "The only copy of the scores",
        "Called the route guy. Graveyard Shift ’99 is going to a bowling alley two counties over. They get a different game every fall. He takes the board out of ours and puts it in the old bowling cabinet. Sometimes the scores go with it. Sometimes they don’t.",
        "So I went back with a pencil. Twenty places on the board and you get about four seconds to read each screen. There’s a dryer door in exactly the right spot to see the bottom five when somebody’s standing in your way. I copied the bottom five backwards.",
        "Ten of those names are MOP. I figured MOP was one very good player who had a lot of time between loads. Babs says check the dates on the slips under the glass. There’s a gap of almost two years between second and third.",
        "I said those could both be the same person. She said, “Second place was doing long division in my office the night third place went up.” Then she turned the key in the change machine and went home."
      ],
      [1, "08:12", "bubble_babs", "MOP",
        "My sister used to close with me. We had one of those long yellow buckets on wheels. If you came in at ten to nine you’d see her leaning on the handle waiting for me to finish a game so she could do the floor.",
        "Her boy had to sit in the office until his sums were done. By the time he was tall enough to play, his mother was doing the morning shift at the hospital. He put her letters up there so she’d see them when she did her wash.",
        "I never put my own initials in. For a while I was good enough to knock her off."
      ],
      [2, "16:05", "quarter_queen", "Need a camera that can do a TV screen",
        "My print came back with a big black bar across the scores. Marcy says bring the machine in. I explained about the machine. Marcy says she’ll come over after the last school portraits."
      ],
      [3, "13:46", "bubble_babs", "One for the window",
        "Queenie taped a sheet over her head and the camera to keep the lights off the glass. For the better part of an hour I had to explain to customers there was a person in there.",
        "The man took the game. There’s a clean square on the floor where it was. My sister came over with a bucket and we did the rest of the room to match."
      ],
      [6, "19:18", "quarter_queen", "MOP / MOP",
        "Got the enlargement. Marcy did the whole screen, right down to INSERT COIN. Babs put it in the front window at the exact height the screen used to be.",
        "Her nephew drove over to see it. He knew my initials. I was going to tell him I only got that far because the right button sticks. Instead I asked him where the bowling alley was."
      ],
      [10, "23:06", "quarter_queen", "Two counties over",
        "He drives like he plays. Takes the long way around to pick up absolutely everything. Came home with a dozen apples, a hubcap and a high score slip from the bowling alley.",
        "We took turns on one credit. Guess what we put in."
      ]
    ]
  },
  {
    name: "weather", startsIn: 1,
    entries: [
      [0, "18:10", "juniper_gdn", "Can you still buy those little white labels?",
        "I promised Mira a clean copy of my rain tape. It’s been in the kitchen drawer with the batteries and the twist ties and the label came off. There are nine other cassettes in there.",
        "Dad says to play them all. He’s got a chair pulled up already."
      ],
      [1, "01:20", "mira_917", "Side B / things you can tell from a screen door",
        "Juniper brought me a grocery sack of tapes. One had the first half of a French lesson on it, then a little click, then somebody saying in very careful English that the dog was loose again.",
        "I was listening for her dad. The station copy of his request is wearing through on the bit where he asks to come inside. He always rings about a minute before I get to it. I used to think he had the running time memorized.",
        "On the kitchen copy you get the whole afternoon. A plane goes over. A car starts, goes two houses, stops. The screen door slaps twice and a woman yells down the block that she’s got him by the collar. Then that same car goes by backwards. You can hear the gears.",
        "When I called to tell him I’d found it, he wanted to know if I could hear a piano. There’s a kid up the street who practiced the same four bars every afternoon that summer. He’d been listening for the day she got past them."
      ],
      [2, "14:30", "juniper_gdn", "I know the piano player",
        "She used to mind me when my folks went out. I walked over. Her mother still had my school picture on the side of the icebox, way down low where I’d put it.",
        "She said I could give Mira the number but please don’t play the practice tape on the air. I wish I’d asked her that in the first place."
      ],
      [4, "02:09", "mira_917", "Correction to the request list",
        "I took the long cut out of the rack. Anybody with a dub of the kitchen tape, keep it at home please.",
        "The piano player called. I offered her a spot on the show and she said she worked till one and I said funny you should mention that."
      ],
      [6, "09:08", "juniper_gdn", "We were up till two",
        "She played the rest over the phone. Dad took the little radio out to the steps to hear it from the right place. I had to go outside in my socks and tell him the door was open and we could hear the whole thing twice."
      ],
      [8, "00:44", "mira_917", "An empty chair on the request line",
        "First call tonight was her dad asking if she’d play it again. Second call was Juniper’s dad asking the same thing. The third time the phone lit up I patched them through to each other and let the record finish.",
        "They’re going halves on a piano mover."
      ]
    ]
  },
  {
    name: "carbon", startsIn: 1,
    entries: [
      [1, "12:35", "inkmoth_ian", "A correction for STAPLED NOISE readers",
        "We folded the inside sheet the wrong way. Copies with the mayor looking for a bass player can be exchanged at the counter. Sid, please come in. The mayor’s office called."
      ],
      [1, "22:16", "safetypin_sid", "the mayor’s office",
        "ian left a message on our machine saying i had to come down there. my mother played it twice. she still has the little carbon from when i promised her i wouldn’t put our home address in the zine again.",
        "it was the lady who does the typing at city hall. she wanted six copies. her kid plays bass.",
        "i said i’d give her six if she’d tell me how to get the lights at westgate left on past eight. got put on hold for a long time. the music was one of those flute versions of a song you know just well enough to go crazy. when she came back she had the number for parks and the name of the man who winds the timer."
      ],
      [2, "17:11", "deckwrecker_dee", "The guy who winds the timer",
        "That’s the guy who painted my name on the WET PAINT sign. I took Sid down to meet him. He made us stand there with him till eight.",
        "The lights in the parking lot went out at eight sharp. The lights over the curb stayed on. He pointed across the street to a second parking lot. We’ve been calling the wrong town."
      ],
      [5, "20:48", "neonblade_nico", "Two towns on one piece of tape",
        "Stand with one foot on either side of the crack by the pay phone. Roll east, pink. Roll west, orange. Two towns, two kinds of streetlight. You can see it go across Dee’s face when she turns.",
        "Sid wants a still for the next cover. I can do pink or orange. His copier makes both of them the exact same gray."
      ],
      [7, "10:05", "inkmoth_ian", "Fourteen cents",
        "Two passes. First pass on pink stock, second on orange. Cut both piles down the middle and swap the right halves. Fourteen cents a cover including the strip of tape.",
        "Dee stayed to help. She brought her board in and put it across two chairs for the finished pile. I learned something about the slope of the floor in here."
      ],
      [11, "21:14", "safetypin_sid", "issue 15 is out",
        "pink side has the number for westgate. orange side has the number for the other town. you can tear them apart and give half to somebody else.",
        "lights stayed on till nine tonight. we were all down at the shop folding."
      ]
    ]
  },
  {
    name: "blue-road", startsIn: 1,
    entries: [
      [0, "16:41", "dogeared_ruth", "For the girl who bought the two Orra annuals",
        "I put the sack of maps aside for you. I should have asked the gentleman’s name. His mother drew in blue ink and she used the same little scallops for water that you showed me in the book. Please come before Thursday if you can. Mr. Bronte has started sleeping on the sack."
      ],
      [1, "18:50", "mapmouse_mina", "The road out of the annual",
        "I took the two books to the shop and we spread everything out on the floor in Travel. The blue line leaves the Glass Orchard at the bottom right corner of one drawing. On the next sheet it runs beside a lake, under a railway bridge and straight into a printed advertisement for a radiator specialist.",
        "It’s an ordinary road map. Half the line’s on a road out of Dynamo City that I know quite well. Mum used to give us a piece of barley sugar just before the bend by the reservoir. If you got to the bridge before yours was gone you could have another.",
        "We found a little square of blue beside the bridge. There are squares by a field, a brick works and the back gate of the fairgrounds too. I was certain they were stops until Ruth found one right in the middle of the lake.",
        "At closing time I’d been kneeling on an atlas of Europe for so long I could read part of Portugal on my shin."
      ],
      [3, "11:29", "dogeared_ruth", "Map man came back",
        "He wanted to know if I’d found a pair of spectacles in the sack. I asked about the squares. He said, “Oh, those are the places we lost him.”",
        "I must have looked upset because he added, “On the radio, dear.” He’s fetching a photograph."
      ],
      [5, "20:52", "mapmouse_mina", "He brought the photograph",
        "Two brothers. One in the back seat with the annual open and one at the microphone in a little radio station up the hill. On the drive out to their gran’s they’d tune in the older boy and keep a record of where his voice went away. Their mother did the drawing. They used the car ferry before they built the bridge.",
        "I asked if he wanted the books. He wanted to know if I’d drive."
      ],
      [10, "17:23", "mapmouse_mina", "Sunday drive, a day early",
        "The ferry landing is a place to put your boat in now. We sat there in the car with the engine off and picked up a fellow reading the price of eggs.",
        "The man from the shop filled in the road where the bridge goes. I let him write in my book. I had to sit on my hands."
      ]
    ]
  },
  {
    name: "necktie", startsIn: 1,
    entries: [
      [1, "07:25", "rosepatch_ruth", "Before you cut up a necktie",
        "Please ask the lady who bought it. I gave Pam the blue silk off my tomato vine and Mrs. Bell came round this morning with a photograph. It’s the tie her husband wore when they went to the courthouse. I’ve been dialing Pam since breakfast."
      ],
      [1, "12:18", "paperbird_pam", "Urgent / blue silk",
        "Ruth, I have the wide end here, all in one piece. I used six inches of the narrow end on Jean’s thank-you card. She took the card with her on the train yesterday.",
        "Has anybody got a pattern for a bow tie? I have a perfectly good pattern for a goose in a waistcoat but I think we’re past that."
      ],
      [3, "09:51", "hearthside_ellen", "How to take a tie apart",
        "Lay it face down on the ironing board. Turn the point up gently and you’ll find a loop of silk running up the middle. Leave the scissors in the drawer. One end will pull.",
        "Pam brought me a coffee tin full of blue pieces. We took the lining out of the wide end and pinned the silk flat on a sheet of brown paper. The holes where the stitching used to be had put a neat little dotted line across the spots. We had enough to cover the face of a short tie if we made the back of something else.",
        "Mr. Bell came in while I was going through the remnants and asked if we could make a pocket instead. His wife likes the picture of the two of them, but what she’d asked him to keep was the bit of paper they got that morning. He’s carried it in his wallet so long the folds have gone white."
      ],
      [6, "16:15", "rosepatch_ruth", "I went next door with the envelope",
        "She slid the marriage licence into the little silk pocket, tucked the point down over the top and put the whole thing back in his wallet. She says now when he goes through the wash she’ll see him coming.",
        "Mrs. Bell gave me a brown tie with ducks on it. I’ve asked twice."
      ],
      [12, "11:08", "paperbird_pam", "Postcard from Jean",
        "She’s sewn a tiny tomato on the blue bit. I had to call Ruth and hold the card right up to the phone. I know how that sounds. I was excited."
      ]
    ]
  },
  {
    name: "contact-sheet", startsIn: 1,
    entries: [
      [2, "15:25", "marcy_flash", "A puzzle for the people who fish Lake Mercer",
        "Working on an anniversary order. Same man in the same boat every year, patiently holding up a bass. I’m short one year in the middle and I’ve got two marked 1987. Bob says to go by the size of the fish. Linda suggested I ask somebody else.",
        "If anybody remembers when they took the red roof off the bait shed, the shop number’s below."
      ],
      [3, "05:54", "big_bass_bob", "I can settle this myself",
        "First of all one of those is a walleye.",
        "Second, the bait shed had two roofs. The one out over the ice chest was red clear up to the year the chest went through the dock. The other one was green. The photographs are both right."
      ],
      [5, "18:03", "marcy_flash", "No charge for the extra print",
        "Bob came in today with a paper bag full of negatives. We went through them with the little glass. For about ten years Linda would take one photograph of him at the lake and then use the rest of the roll at Christmas. A very cooperative family for dating purposes.",
        "On the strip we needed there were two pictures of Bob, then twenty-two of an empty chair in a yard. I thought I’d lined the strips up wrong. Then I noticed the shadow of the telephone pole moving along the fence.",
        "Linda had bought a camera with a timer. Every ten minutes she’d try to get from the back step to the chair before the shutter went off. In the very last one you can see the heel of a white shoe. I put that one in the envelope too."
      ],
      [8, "06:31", "big_bass_bob", "Linda would like the record corrected",
        "The chair was where the camera was supposed to be pointing when the hummingbird came back. She was trying to get OUT of the picture.",
        "She wants all twenty-two prints. Marcy, tell me what I owe."
      ],
      [14, "10:17", "marcy_flash", "Pickup for Linda",
        "Put your thumb on the lower right corner and let the pages slip past. The shadow goes all the way around the chair and then a shoe kicks you. Bob’s picked it up three times this morning to show customers how it works."
      ]
    ]
  },
  {
    name: "barrel", startsIn: 1,
    entries: [
      [2, "22:04", "mossmunch_mel", "Looking for six minutes of television",
        "Episode four. The barrel song. Please check the start of your tape even if the label says baseball. Especially if the label says baseball.",
        "I can give you the rest of the episode in exchange. If your copy starts with Brindlebug already in the barrel you have the same problem I do."
      ],
      [4, "13:40", "tapeattic_tess", "What was on the end of the doubleheader",
        "Riley saved a tape for me at Rewind Harbor. There was a strip of white medical tape down the spine with two scores in blue ballpoint. Neither was the score of the game on the cassette.",
        "Here’s the order. An inning and a half. Rain on a tarp. A man selling aluminum siding. Twelve seconds of a local weatherman getting his cuff caught on the map. Then the first six minutes of MossMunch, complete with song. Whoever was at the controls hit stop right as the barrel went over.",
        "I listened again on the little TV in the kitchen. There’s a child singing a fraction of a second ahead of the cartoon the entire time. You only get that if somebody’s pointing a camera at the set. I backed the picture up and there’s a reflection of someone’s knees in the bottom corner.",
        "Mel, before I run off a copy, can you tell me what was on the wall behind your television in 1989?"
      ],
      [5, "20:26", "mossmunch_mel", "Two felt ducks and a smaller duck",
        "The little one had a hole where the eye should go. My brother used to push a thumbtack through it and hang his house key there.",
        "Tess called. I got as far as “two felt ducks” and she started laughing. I made her play me the singing. I knew all the words."
      ],
      [7, "09:05", "code_dex", "Binder correction / barrel",
        "Mel recovered the opening of episode four. This changes the tape list, not the episode count. The five-dollar bet concerns the alleged festival special and is still open.",
        "She wants the sound from the television cleaned up. I made two dubs. I put the one with both voices in a new case and gave it to her brother."
      ],
      [13, "19:57", "mossmunch_mel", "The right speed",
        "My brother brought the tape over. I was going to sing along for a joke but it takes a lot of breath to get through the part with all the vegetables. Little me does it in one go."
      ]
    ]
  },
  {
    name: "hole-punch", startsIn: 2,
    entries: [
      [0, "11:03", "linklily_99", "Trying out a lending library",
        "Zack has agreed to lend out his screen prints while I get the binder in order. Please pencil your name on the back. I’m done with the hole punch for now."
      ],
      [1, "15:34", "rookie_rayna", "HELP I HAVE LILY’S ORIGINAL",
        "I thought the papers on the library desk were free. They were free to LOOK AT. I took one home and wrote my aunt’s new phone number on the back and now she says that is private. Lily, I can bring it in tomorrow right after school."
      ],
      [2, "17:21", "rerun_zack", "An easy way to make an envelope",
        "Fold a sheet of typing paper round the print. Tape the two short sides. Write your name on the outside. Now you’ve got a pocket that fits the binder and Lily can punch all the holes she wants.",
        "Rayna tried it first. She drew the little heart coming out of the envelope on the front. On the next one she drew it a little higher. By the time I got to the library she had seven. If you flip the corners fast enough it does the whole animation."
      ],
      [4, "18:50", "linklily_99", "Change to lending rules",
        "You can take the whole binder home overnight. Leave the first eight pages together. Rayna did an eighth one where the heart hits the top of the screen and breaks in two.",
        "I’d like her to do the little picture for my index page. I was going to ask in person and then I remembered what the mail button does."
      ],
      [6, "16:37", "rookie_rayna", "I HAVE A JOB!!!",
        "Paid in paper. One whole package of the good kind that doesn’t go see-through when you use markers. I told my aunt I’m doing graphics for a lady on the Internet. She made me put Lily on the phone.",
        "They talked a lot longer than they had to. My aunt has three boxes of old church bulletins she’d like put in order."
      ]
    ]
  },
  {
    name: "siege", startsIn: 4,
    entries: [
      [0, "15:54", "riftscribe_thane", "Terms of the loan",
        "Rae has offered to return my table if I’ll come over and identify three traitors in an army of sixty-three. I have never played in this campaign. I know exactly one of these soldiers by name, and that’s because I dropped him in a heating vent last winter.",
        "I have asked for a copy of the rules."
      ],
      [1, "20:11", "minimarshal_rae", "A visitor at the siege",
        "Thane came over with a magnifying glass and turned the entire west flank upside down looking for pencil marks. He was very careful to put everyone back how he’d found them, except the fellow he dropped down the vent last year. That one he put quite a long way from the edge.",
        "He asked me what the traitors wanted. I showed him the paragraph in the book. It says to remove three figures at the end of the sixth turn and put them on the other side of the river. He asked again what they wanted."
      ],
      [2, "23:40", "riftscribe_thane", "A counteroffer",
        "The south gate is being held by a cook, a standard bearer and a man whose entire job for five turns has been to take messages to the cook. Across the river there’s a mill.",
        "I offered the cook a bag of flour. Rae made me roll for it. I rolled a two. We’ve now got flour all over the bridge and a perfectly good set of footprints showing exactly who’s been going out at night."
      ],
      [4, "00:22", "minimarshal_rae", "End of the sixth turn",
        "Half the table was arguing about whether the flour counted as difficult ground. The other half was drawing shoe soles.",
        "We’d been playing for three hours before I realized we’d moved all sixty-three figures. I could have packed it up right then. I asked Thane if he needed his table back tonight. He said he could wait till we found out what happened to the cook."
      ],
      [7, "18:32", "riftscribe_thane", "I have my table back",
        "Rae brought it over folded up with a paper sack tied to the handle. Inside was the cook. She’s painted a little white handprint on the seat of his trousers.",
        "The Storm Crown card is going back to her. I’ve written the cook’s statistics on the back of a spare land card and put him in my deck. If anybody objects they can take it up with the cook."
      ],
      [10, "21:15", "minimarshal_rae", "Painting night has moved",
        "Thane put newspaper down before I got there. He’d saved the bit with the table advertisements for me. We ate supper at opposite ends with our feet on the same crossbar.",
        "Next week I’m bringing the mill."
      ]
    ]
  }
];

export interface NeighborhoodPost {
  id: string;
  serial: string;
  pageUrl: string;
  ownerId: string;
  title: string;
  paragraphs: string[];
  publishedAt: string;
}

type Calendar = Pick<GameState, "gameTime" | "storyPhase" | "phaseReachedAt"> & Partial<Pick<GameState,"flags">>;

export function publishedStories(state: Calendar) {
  const posts: NeighborhoodPost[] = [];
  if (!state.gameTime) return posts;
  for (const { name, startsIn, entries } of serials) {
    if (startsIn > state.storyPhase) continue;
    const start = startsIn === 1 ? "1999-11-03" : state.phaseReachedAt?.[startsIn]?.slice(0, 10);
    if (!start) continue;
    // Use UTC only for adding calendar days. Orbit timestamps are local strings.
    const anchor = Date.parse(start + "T00:00:00Z");
    if (!Number.isFinite(anchor)) continue;
    for (const [day, time, ownerId, title, ...paragraphs] of entries) {
      const date = new Date(anchor + day * 86400000).toISOString().slice(0, 10);
      const publishedAt = date + "T" + time + ":00";
      if (publishedAt > state.gameTime) continue;
      posts.push({ id: name + "-" + day + "-" + time.replace(":", ""), serial: name, pageUrl: home[ownerId], ownerId, title, paragraphs, publishedAt });
    }
  }
  for (const [stamp, serial, ownerId, title, ...paragraphs] of seasonReports(state.flags)) {
    const publishedAt = stamp + ":00";
    if (publishedAt <= state.gameTime) posts.push({ id: serial + "-" + stamp.replace(/\D/g, ""), serial, ownerId, title, paragraphs, publishedAt, pageUrl: home[ownerId] });
  }
  return posts.sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

