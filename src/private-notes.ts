import type { DirectMessage } from "./types";

// The first note must make sense even if the player never visits the sender's
// site. Friends can start a small correspondence after the player writes back.
const hellos: Record<string, string> = {
  mira_917: "mira here, at the station. the phone rang while i was cueing a record and i said ‘ninety-one point seven’ into my coffee. how’s your night going?",
  darkraven_xx: "raven here. somebody printed my page at the library. they got eight sheets of solid black and my name in tiny white letters. i have been asked to come down there.",
  juniper_gdn: "Hi, it’s Juniper. Mira said you were helping with the phone call. If you heard a little clink on that tape, that’s Modem’s tag on his water dish. Dad had me crawl under the table with a spoon to make sure.",
  lagmaster_99: "hey it’s lag. did somebody put my comet box on a list? three people wrote me about the sticker today. i’ve been trying to sell the actual game since august.",
  faxmoth_13: "FaxMoth here, from Folded Wire. A copy of your notes came through the slot at the shop. On the back, in pencil, somebody’s worked out how to get here on two buses.",
  rhymetape_rico: "rico from soundwave. somebody said you know the radio girl? tell her my copy of last night’s show came out fine except my little brother keeps asking if it’s recording. three times. right on the beat."
};

const letters: Record<string, readonly string[]> = {
  mira_917: [
    "a woman just phoned to request the song behind the weather. i had to tell her it’s the belt on the fan in the booth.",
    "rico stopped by with a tape deck to get the fan. of course it ran dead quiet the whole time he was here.",
    "the belt’s squeaking again. i got it on the answering machine this time. first request i’ve ever filled with the power to the turntables off."
  ],
  darkraven_xx: [
    "i’m working on a DAYLIGHT version of the site for people who print things. having some trouble getting white skulls to show up on white paper.",
    "juniper outlined one of the skulls for me. there’s a flower growing out of its eye. i think she expects me to take it out.",
    "i left the flower. somebody at the library colored it in."
  ],
  juniper_gdn: [
    "Raven asked if I could draw something for the corner of a page. He measured the space in teeth. Four and a half, he said.",
    "I sent Raven two drawings. A plain skull and one with a little nasturtium coming through. He says he hasn’t decided. He’s downloaded the second one six times.",
    "There was a packet of nasturtium seeds in the book I lent Raven. He’d crossed out ‘full sun’ and written ‘we’ll see.’"
  ],
  lagmaster_99: [
    "rico wants me to play the menu tune off the comet game on my sister’s keyboard. i told him there’s a technical problem. the technical problem is my left hand.",
    "recorded the left hand on one cassette and played the right hand over it. my sister says that counts as two players.",
    "rico put my sister in the credits. ‘additional technical advice.’ i bet she frames it."
  ],
  faxmoth_13: [
    "Found a grocery list folded inside a meeting notice. Kept it. Only dated thing in the folder.",
    "The grocery list has tiny ticks beside everything except the candles. I’m starting to worry about the birthday.",
    "Cedar recognized the writing on the list. Candles were for a power cut. Apparently they ate the ice cream first."
  ],
  rhymetape_rico: [
    "lag sent me a keyboard version of the comet tune. if you listen close you can hear the whole family trying to be quiet.",
    "there’s a chair squeak just before the chorus on lag’s tape. took it out. now i keep coming in late.",
    "put the chair back in. gave his sister a credit too. you can hear her count him in on both takes."
  ]
};

export function privateNote(ownerId: string, mode: "introduction" | "follow-up", history: readonly DirectMessage[]) {
  if (mode === "introduction") return hellos[ownerId];
  return letters[ownerId]?.find(text => !history.some(message =>
    message.ownerId === ownerId && message.role === "owner" && message.text === text
  ));
}
