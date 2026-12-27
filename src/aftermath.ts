import { booklet, catalogue, schoolNotice } from "./evening-street";
import type { GameState, PageDefinition } from "./types";

export const reportText = "I copied the log from the computer in the lower room. It counts messages sent under borrowed names as visits. Check your sent mail. Did you write everything in there?";
export const reportUrl = "web://orbitnet.local/community/continuity-report";
export const stationUrl = "web://nightsignal.net/home";

export function awaitingFrontPage(state: GameState) {
  return state.storyPhase === 4 && !state.flags.radio_correction &&
    !state.journal?.some(entry => entry.id === "morning-bulletin");
}

export function porchAction(state: GameState) {
  if (state.storyPhase < 3) return "";
  return state.flags.nell_called
    ? "<p><b>Delivered.</b> Cedar called Nell. Fifteen minutes later, you have mail from both Cedar and Dot.</p>"
    : '<button class="mail-page-link" data-relay-dot>Stay on the line while Cedar calls Nell about number eight (15 min)</button>';
}

export const reportPage: PageDefinition = {
  url: reportUrl,
  title: "Community Notice Board / Continuity audit",
  summary: "Seven members respond to the copied operator log.",
  site: "directory", ownerId: "orbit_guide", minimumPhase: 4, listed: false, searchable: false,
  render: state => {
    const replies = [
      ["xX_DarkRaven_Xx", "typed this out once and deleted it. typing it again. if you got something from me asking you to come back to orbit, could you check the date? i was at my dad’s all july. we had one phone and it was screwed to the kitchen wall."],
      ["FaxMoth_13", "July 16. I kept the printout. You asked how the hand was. I wrote back about my surgery. Who got that letter?"],
      ["Juniper_Gdn", "Fax, mine are in Sent Mail. I found three there that I know I never wrote. Dad says print both sides of the conversation before anybody does maintenance."],
      ["StaticAbel", "I called Ruth and told her I’d been wrong about the transmitter. She said she’d known that since Thursday and when was I going to give her tape back."],
      ["CedarWren", "Nell gave permission for one equipment check. I’ve asked the archive to leave the numbers up and take her voice off the public copy. If anyone else wants to reach her, I have a telephone."],
      ["BarnBeat_Ben", "i sent the link to the first cover to everybody on my list. i’m sorry. i didn’t know where they were going to put it."],
      ["Mira_917", "ben, i requested that one myself. the song can stay. show me where they got nine out of ten. i read that line into a live microphone."]
    ];
    return `<main class="audit-thread"><header>ORBITNET / COMMUNITY NOTICE BOARD</header>
      <h1>Continuity audit confirms account impersonation</h1>
      <p><b>Your post</b> &nbsp; ${reportText}</p>
      ${awaitingFrontPage(state) ? '<button data-nav="web://home">See where Orbit put your report</button>' : ""}
      <button data-nav="web://legacy.orbitos.local/admin/continuity">Read the original log</button>
      <button data-audit-jump>Check the poll order · Event 1121</button>
      <h2>7 replies · oldest first</h2>
      ${state.flags.radio_correction ? `<article><b>Clerk’s amendment / after the second reading on 91.7</b>
        <p>The switchboard filled up. We took a vote over the phone. Keep the line open. No more messages under borrowed names. Identify the old ones where we can.</p>
        <p><b>July 16 / message to FaxMoth</b> The question about your hand went out from C9. Your answer went into Raven’s real mailbox.</p>
        <p><b>xX_DarkRaven_Xx, in the margin</b> fax, found it. i thought you were writing to the wrong person. i’m sorry i let that sit there all summer. can you play again?</p>
        <p><b>FaxMoth_13</b> Only the easy chords. Call me.</p></article>` : ""}

      ${replies.map(([name, body], i) => `<article><b>#${i+1} &nbsp; ${name}</b><p>${body}</p>${i === 4 ? (state.flags.nell_called ? "" : "<p><i>From Dot’s mail · Her sister drove home to put the porch light on after the truck went by. Nell thinks number eight never heard her.</i></p>") + porchAction(state) : ""}</article>`).join("")}
      ${state.flags.radio_correction ? `<button data-nav="${stationUrl}">Read Mira’s correction</button>` : "<button data-casebook>Choose two records for Mira</button>"}
    </main>`;
  }
};

export function correction(state: GameState) {
  if (state.storyPhase < 4) return "";
  if (!state.flags.radio_correction) return `<aside class="case-slip"><b>91.7 FM / Request from Mira</b>
    <p>i’ll hold a slot for you. take your time. i need the script with the exact words and the record showing how many people they asked.</p>
    <button data-casebook>Choose the records</button> <button data-nav="${reportUrl}">Read the seven replies</button></aside>`;
  const lines = [
    "MIRA: Before we play the request, I have a correction. I told you nine out of ten wanted to move on. I’ve got the government copy here. They even marked where I was supposed to start the music. And here’s the order from Orbit. Under polls conducted it says zero. Zero.",
    state.flags.broadcast_morrow_five ? "RUTH VALE: That bit about the little girl at the towers. She’s sitting here listening with me. She wants you to know I still make the noise." : "",
    state.flags.broadcast_glass_lake ? "CALLER: I was the cook at Greybridge. You tell that poor man I’ve still got my half of the mileage slip." : "",
    state.flags.broadcast_nell ? "NELL DWYER: Dot, I got your message about number eight. Tell your sister I know. And that’s me saying it this time." :
      state.flags.broadcast_quiet_county ? "NELL DWYER: I gave them that list so nobody would miss a meeting. You can use my name when you read this." : "",
    "CALLER: Can I still have the one with the claps?",
    "MIRA: Sure.",
    "CALLER: And when it’s over could you read that first bit again? My dad’s on his way out to the car. He thinks he’s the only one.",
    "MIRA: What’s his name?",
    "CALLER: Frank.",
    "SIDE B / AFTER THE RECORD",
    "MIRA: Frank, if you just turned us on, I owe you a correction."
  ];
  return `<section class="aircheck"><b>91.7 FM &nbsp; / &nbsp; OFF-AIR COPY &nbsp; / &nbsp; CORRECTION</b>
    ${lines.filter(Boolean).map(line => `<p>${line}</p>`).join("")}
    <footer class="tape-end"><strong>THE END</strong>
      <p>Everybody Heard Something Louder</p>
      <p>Station log • Frank called back off air. “I don’t want to go on. I just want you to count me.” Both lines lit up. The board voted to keep Orbit open and stop C9 signing other people’s names. The first sender corrections are coming through now.</p>
      <button data-nav="${reportUrl}">Read the seven replies</button>
      ${state.directMessages?.some(m => m.id === "mira-welcome-1999") ? '<button data-check-welcome>Check the sender on my first OIM</button>' : ""}
      <button data-c9-jump>What happened to C9?</button>
      <button data-nav="${state.flags.es_solved ? booklet : catalogue}">${schoolNotice(state) || "Lee’s clipping • A street with six lights"}</button>
      <button data-nav="web://soundwave.zone/features/byte-barn-forever">Stay on Orbit · Visit the festival</button>
      ${state.storyPhase !== 4 ? "" : state.flags.randy_first_page_revealed
        ? '<button data-direct-mail="reunion-ring-invitation">Ben’s mail • One more weird find</button>'
        : "<p>Still up? Ben’s at the festival looking for pictures. He’ll drop you a line if he finds anything.</p>"}
    </footer></section>`;
}
