import type { Author } from "./neighborhood.ts";

export const dates = {
  mouse: [
    "Nov 3–5",
    "Golden Mouse",
    "Best use of a household appliance on a personal page. Ian will count the votes at the copy shop.",
  ],
  snow: [
    "Nov 11–12",
    "Road check",
    "The county wants volunteers to try the new road conditions hotline. Call from a pay phone if you can.",
  ],
  thanksgiving: [
    "Nov 25",
    "Thanksgiving",
    "Dinner at the fire hall at four. Use the side entrance. The big doors let all the heat out.",
  ],
  lights: ["Dec 24", "Window tour", "Walking tour of the neighborhood lights. Meet at the bookstore at six."],
  midnight: [
    "Dec 31–Jan 1",
    "Y2K air check",
    "91.7 FM is staying up all night. Mira takes requests starting at noon on New Year’s Eve.",
  ],
};
export type Occasion = keyof typeof dates;
export function isOccasion(id: string): id is Occasion {
  return Object.hasOwn(dates, id);
}
export const polls = {
  mouse: {
    opens: "1999-11-03T17:00:00",
    closes: "1999-11-05T21:00:00",
    choices: [
      [
        "dryer",
        "Babs’s dryer",
        "I voted for Babs’s dryer in the Golden Mouse. I want to know who keeps feeding it quarters.",
      ],
      ["scanner", "Juniper’s scanner", "Gave Juniper my vote for the picture of Modem from underneath."],
    ],
  },
  midnight: {
    opens: "1999-12-31T12:00:00",
    closes: "2000-01-01T00:00:00",
    choices: [
      ["chime", "Bookshop bell", "Asked Mira to play the little bell from the bookstore at the end of 1999."],
      ["train", "Freight crossing", "Asked Mira to let Lenny’s freight train have the last word in 1999."],
    ],
  },
};
export function selection(poll: keyof typeof polls, flags: Record<string, boolean> = {}) {
  return polls[poll].choices.find(([id]) => flags["calendar_" + id]);
}

type Report = [stamp: string, event: Occasion, author: Author, title: string, ...paragraphs: string[]];
export function seasonReports(flags: Record<string, boolean> = {}): Report[] {
  const vote = selection("mouse", flags)?.[0];
  const sound = selection("midnight", flags)?.[0];
  return [
    [
      "1999-11-03T17:00",
      "mouse",
      "bubble_babs",
      "Exhibit A, in permanent press",
      "My entry used to be eight pictures of a sock going round. Then a man came in with a white suit and sat with his nose up against the glass for the entire cycle.",
      "I took the pictures again. You can see his little face come and go in the reflection. He’s my dad. He wanted to know how I got the sock into the computer.",
    ],
    [
      "1999-11-03T18:14",
      "mouse",
      "juniper_gdn",
      "please judge the feet",
      "i left the lid up while i went for a piece of black paper. modem sat on the scanner and hit COPY. so now i have the undersides of four pink feet at 300 dots an inch.",
      "ian says i have to enter under my own name because the prize is an hour on the color copier and they’ve had trouble with animals.",
    ],
    [
      "1999-11-05T21:00",
      "mouse",
      "inkmoth_ian",
      "Golden Mouse • final count",
      vote
        ? (vote === "dryer" ? "Babs takes it, 18 to 17." : "Juniper takes it, 18 to 17.") +
          " I counted twice because one ballot came through on both sides of the paper. That’s our machine doing that."
        : "Seventeen each. Both get a ribbon. For the record I did offer to break the tie and both ladies said they’d prefer the half hour.",
    ],
    [
      "1999-11-06T11:05",
      "mouse",
      vote === "scanner" ? "juniper_gdn" : "bubble_babs",
      "First run off the copier",
      vote === "scanner"
        ? "i made a sheet of little pink return address labels with modem’s feet on them. babs took a strip. the lost socks are getting mailed home."
        : vote === "dryer"
          ? "Daddy’s got business cards now. They say COMPUTER MODEL and give the number here at the laundry. He’s been in twice to see if anybody called."
          : "We put the feet on one side and the socks on the other. Hold the page up to the light and that cat is dressed for winter.",
    ],

    [
      "1999-11-11T16:20",
      "snow",
      "road_hog_ron",
      "Road check number is good",
      "Recording says bare and dry. I’m calling from the booth at the Blue Bird. I can write my name in the snow on the shelf where the book goes. Will try her again after pie.",
    ],
    [
      "1999-11-11T19:05",
      "snow",
      "country_cass",
      "For anybody waiting at the Grill",
      "Last bus is sitting sideways down by the orchard. Driver walked up here with a little roll of transfers asking if we could put on coffee for eleven. The cook brought out the big blue Thermos he takes fishing.",
    ],
    [
      "1999-11-12T07:12",
      "snow",
      "railroad_lenny",
      "All clear at the bridge",
      "They got the bus out at ten past six. The driver held up three fingers to me from the cab. Took me a minute. Third time he’d gone past my kitchen window, going forward for the first time.",
    ],
    [
      "1999-11-12T12:06",
      "snow",
      "road_hog_ron",
      "Found out where they measure",
      "The fellow at the county called back. I’d been pressing ONE for Route 1. ONE is the airport. He made me listen to the whole menu while he was on the other line. I suppose I earned that.",
    ],

    [
      "1999-11-23T14:10",
      "thanksgiving",
      "hearthside_ellen",
      "Eleven more chairs",
      "The bus driver came by with that blue Thermos. Apparently he told the passengers we always do Thanksgiving at the hall. We do, so I don’t see why he looked so nervous until he told me he’d given them each a ticket.",
    ],
    [
      "1999-11-25T10:15",
      "thanksgiving",
      "paperbird_pam",
      "I need your transfers",
      "Bring them even if the ink ran. Fold on the dotted line and the punch makes a little eye. I’m doing a turkey at every place and I’ve run out of orange.",
    ],
    [
      "1999-11-25T17:40",
      "thanksgiving",
      "safetypin_sid",
      "kids table",
      "i’m 23. i’ve got a key to the building. still at the kids table. we made a ramp out of two hymnals and got one of pam’s birds to land in the gravy. four tries.",
    ],
    [
      "1999-11-26T08:30",
      "thanksgiving",
      "hearthside_ellen",
      "Head count",
      "Ten tickets came back. The eleventh fellow had to work so Sid took him a plate. I saw the two of them eating on the curb out at the toll plaza when we drove home. I’d sent one fork.",
    ],

    [
      "1999-12-22T16:50",
      "lights",
      "dogeared_ruth",
      "A shorter walk this year",
      "Mrs. Bell upstairs says she’ll give the tour a miss. Last year we waited for her at every corner and she hated it. She can see six storefronts from her front room. I’ve asked for the use of her sofa.",
    ],
    [
      "1999-12-24T18:00",
      "lights",
      "marcy_flash",
      "Exposure test, upstairs",
      "Six windows, six people with extension cords, Ruth on the phone to the first one. I’m supposed to get the whole street in one picture. Mrs. Bell keeps getting up to adjust the blind.",
    ],
    [
      "1999-12-24T20:32",
      "lights",
      "deckwrecker_dee",
      "my leg of the tour",
      "i pushed off from the bakery with the string of red lights taped to the bottom of the board. got all the way to the florist before the battery came loose. upstairs this lady was banging on the glass with BOTH HANDS.",
    ],
    [
      "1999-12-25T09:23",
      "lights",
      "dogeared_ruth",
      "The blind",
      "She was flashing the apartment across the street. He answered with a desk lamp. Apparently they’ve been doing this every Christmas Eve since his wife died. I asked what the signal meant. “That he can come over now. Move your coat.”",
    ],

    [
      "1999-12-31T12:00",
      "midnight",
      "mira_917",
      "What do we go out on?",
      "I’ve got two carts beside the deck. Ruth opening up shop and Lenny at the crossing with a freight going by. Pick the one you want to hear just before midnight. Last request in the box gets it.",
      "If the box stays empty you’re getting me opening a bottle of ginger ale. I brought a towel.",
    ],
    [
      "1999-12-31T22:47",
      "midnight",
      "subbass_simon",
      "Backup power",
      "Put fresh batteries in the portable. Pulled the plug to check it. The radio kept going and the little red numbers went out. Spent twenty minutes looking for the manual before I realized I could wear a watch.",
    ],
    [
      "2000-01-01T00:01",
      "midnight",
      "mira_917",
      "Air log, 00.01",
      sound === "train"
        ? "Rolled Lenny’s freight at 11.59.42. I pulled the fader down at midnight and the train kept going. Opened the window. Same train, right on time."
        : sound === "chime"
          ? "Played the shop bell. Heard somebody in the hall say “Just a second, honey” and come to the door. Ruth’s here. She brought the good cups."
          : "That was the ginger ale. The second pop was Simon trying to get the cap off the blue Thermos. Somebody sent us hot cider in it and it came out like a fountain.",
    ],
    [
      "2000-01-01T09:00",
      "midnight",
      "railroad_lenny",
      "Correction to the station clock",
      "I said on the air last night that the depot clock had gone back a hundred years. I was reading the inspection sticker through the glass. I apologize to the gentleman who drove over from the paper.",
      "He took my picture anyway.",
    ],
  ];
}
