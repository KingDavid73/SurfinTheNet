import { printPhoto } from "./snapshots";
import type { GameState, PageDefinition } from "./types";
import { mix, sideBPages, sideBNotes } from "./side-b";
import { zonePhoto } from "./randy-photos";
import { RANDY_FIRST_URL, RANDY_ZONE_PAGES, WIDEWORLD_URL } from "./orbit-revival";
import { BBS_EVIDENCE_IDS, PATCH_COMPONENTS } from "./byteforge-bbs";

export const rollCall = "web://byteforge.club/rollcall";
export const desk = "web://raven.web/spare-desk";
export const reel = "web://nightsignal.net/school-tapes";
export const paper = "web://foldedwire.net/attendance";
export const nightPages = [desk, reel, paper];
const link = (url: string, label: string) => `<button data-nav="${url}">${label}</button>`;
const trace = (url: string, label: string) => `<button data-trace="${url}">${label}</button>`;

function lead(question: string, where: string) {
  return `<details><summary>Need a lead?</summary><p>${question}</p>
    <details><summary>Where exactly?</summary><p>${where}</p></details></details>`;
}

function reunionNotes(state: GameState) {
  const filed = (id: string) => state.infection.evidenceIds.includes(id);
  const count = BBS_EVIDENCE_IDS.filter(filed).length;
  const pet = RANDY_ZONE_PAGES.find(page => page.zoneId === "petplanet")!.url;
  const compared = state.visited.includes(RANDY_FIRST_URL) && state.visited.includes(pet);
  return `<section><h3>Who wrote the other introductions?</h3>
    <p>${compared ? "Two copies of #441. In one he can’t have a dog in the van. In the other the dog has its own seat. Which page did the family actually pay for?" :
      "One family portrait. Nine introductions. Do the two notices sound like the same man?"}</p>
    ${trace(RANDY_FIRST_URL, "Picnic notice")} ${trace(pet, "Pet Planet edition")}
    <h3>For Mack · ${count}/3 records</h3>
    <p>${filed("accelerator-signature") ? "✓ WideWorld signed the extra panels. WW-22.6." : "Who signed the copies? Check the small print on a notice."}</p>
    <p>${filed("wideworld-acquisition") ? "✓ WideWorld bought SilverDial. Page owners pay for removal." : "What did WideWorld agree to supply, and who gets the bill?"} ${trace(WIDEWORLD_URL, "Reunion directory")}</p>
    <p>${filed("silver-thread") ? "✓ Neil’s 1996 complaint and the checker are on file." : "Has the bridge done this before? Somebody on ByteForge kept a complaint."}</p>
    ${count === BBS_EVIDENCE_IDS.length ? "<p>Mack has all three. Call ByteForge to compare the operators’ returns.</p>" :
      lead("The old bulletin board uses its own phone line. The people who first worked on the bridge still post there.",
        [!filed("accelerator-signature") && "Open a Randy page and view the signature.",
          !filed("wideworld-acquisition") && "File the memo in the Reunion Directory’s corporate archive.",
          !filed("silver-thread") && "Dial ByteForge in Orbit Terminal. Open Orbit Old-Timers and archive the SilverDial complaint."].filter(Boolean).join(" "))}
    </section>`;
}

function repairNotes(state: GameState) {
  const inf = state.infection;
  const saved = PATCH_COMPONENTS.filter(part => inf.patchComponents.includes(part));
  const question = inf.patchDistributed ? "Mack needs the library’s last printout."
    : saved.length < PATCH_COMPONENTS.length ? "The club has a way to tell what belongs to Dot. Which files have they sent?"
    : !state.flags.randy_tested ? "Mack can run a test now. Which part of the printout should disappear?"
    : !inf.patchBuilt ? "The test worked. Mack needs a copy he can send to every operator."
    : !inf.exposureReportPublished ? "The repair’s ready. How will the other operators know why they need it?"
    : "The report is public. Has the library received the repair?";
  const where = inf.patchDistributed ? "Use the final return button on ByteForge."
    : !inf.patchComponents.includes("BRIDGE22.CHK") ? "Archive the complaint in ByteForge’s Orbit Old-Timers board for Neil’s checker."
    : saved.length < PATCH_COMPONENTS.length ? "On Computer Help, open the WW-22.6 thread. Save each missing attachment."
    : "Open Files and Shareware on ByteForge. In Patch Bay, " +
      (!state.flags.randy_tested ? "compare the library copy to the original."
        : !inf.patchBuilt ? "build ORBITFIX.PAK."
        : !inf.exposureReportPublished ? "publish the evidence report." : "distribute the patch.");
  return `<section><h3>Two copies of Dot’s page</h3>
    <p>${trace("web://yesterday.zone/users/grandmadot/home", "Dot’s kitchen")} ${question}</p>
    <p>Saved · ${saved.length}/${PATCH_COMPONENTS.length} · ${saved.join(" · ") || "No files yet"}</p>
    ${lead("Use Orbit Terminal to dial ByteForge. Mack keeps the tools under Files. Paula answers technical questions.", where)}</section>`;
}

export function laterNotes(state: GameState) {
  if (state.storyPhase < 5) return "";
  if (state.storyPhase === 5) return reunionNotes(state);
  if (state.storyPhase === 6) return repairNotes(state);
  return `<section><h3>${state.flags.shift_started ? "The Spare Desk" : "After the reunion"}</h3>
    ${trace(rollCall, "ByteForge · last roll call")}
    ${sideBNotes(state)}
    ${state.flags.shift_started ? `<p>${state.flags.shift_answered ? "Side A · The 1987 call predates the radio play." : "Which caller knew about the empty desk before the play aired? Check the date the voice went on tape, not the date on the box."}</p>
    ${trace(desk, "Raven’s desk")} ${state.visited.includes(reel) ? trace(reel, "Mira’s tapes") : ""} ${state.visited.includes(paper) ? trace(paper, "Print register") : ""}` : "<p>Mack posted the result of the vote and a letter from Randy. There’s a loose end if I want it.</p>"}
  </section>`;
}

function page(url: string, title: string, ownerId: string, render: PageDefinition["render"]): PageDefinition {
  return {url, title, ownerId, site:"revival", minimumPhase:7, listed:false, searchable:false, summary:title, render};
}
const back = () => link(desk, "Back to Raven’s desk");
export const shiftPages: Record<string,PageDefinition> = {
  ...sideBPages,
  [rollCall]: page(rollCall,"ByteForge · The last roll call","orbit_guide",state => `
    <main class="page shift-page roll-call"><header>BYTEFORGE COMPUTER CLUB / PUBLIC MINUTES / 555-0144</header>
    <h1>One Randy is plenty.</h1>
    <p>We had to move the vote to the laundromat. The repair shop only has six chairs. Final count, 37 to 1. Pull the WideWorld bridge. Keep page 441.</p>
    <p>The one against was Randy. He wanted us to take his page down too. Then his mother rang from the little shelter to say the cousins from Akron had found her.</p>
    <p>The library ran off one last copy of Dot’s recipe. You can read the oven temperature. You can also read the part where Randy asks her to save him two. That was the test.</p>
    <article>${zonePhoto(0)}<b>FROM R. BICKFORD · transcribed by Mack</b>
    <p>I paid $12 to get my family together. The fellow took my picture in front of a gray curtain. I asked him could he put a nice background on it. Boy did he.</p>
    <p>I have never been on a skateboard. The man with the dog has my good jacket on. I know that dog. He was in the sample picture at the mall before I even sat down. I’d like to know how they managed the reflection in my glasses.</p>
    <p>I went back to thank the lady with the recipe. I’m glad you left my comment. I really did make those squares. — Randy</p></article>
    ${printPhoto("reunion")}
    <p><b>PAULA</b> I took my WAIT box out for good. You’ll get a blank spot for a second while the picture comes down. Let it be blank.</p>
    <p><b>NEIL</b> Mum printed the quilt pattern at the library. She’s crossed out my measurements and put her own back in.</p>
    <p><b>MACK</b> One copy of every change stays here. One goes home with whoever owns the page. Bought another box of carbon paper.</p>
    <hr><b>END OF THE REUNION RING</b><p>${link(RANDY_FIRST_URL,"Visit page 441")} ${link("web://yesterday.zone/users/grandmadot/home","Check on Dot")} ${link("web://home","Go home")}</p>
    <aside><b>ONE UNCLAIMED ITEM / Night Signal</b>
    <p>Mira lent us a box of school tapes to test the deck. Raven wants to know why somebody on the bottom tape is describing the room he sees in his sleep.</p>
    ${state.flags.shift_started ? link(desk,"Return to The Spare Desk") : '<button data-start-shift>Start the next story · The Spare Desk</button>'}</aside></main>`),
  [desk]: page(desk,"The Spare Desk / please date your copy","darkraven_xx",state => `
    <main class="page shift-page desk-copy"><header>BLACK FILE / ADDENDUM 01 &nbsp; ★ &nbsp; NO FORWARDING</header>
    <h1>The Spare Desk</h1>
    <aside class="attendance"><b>BELLWATER / ROLL</b><br>29 &nbsp; ▧ &nbsp; present<br>30 &nbsp; ▧ &nbsp; present<br>31 &nbsp; <span>?</span> &nbsp; _______<br><small>drawn from memory</small></aside>
    <p>${state.flags.raven_notes_only ? "you kept my name off that first file. so i’m going to tell you the part i left out." : "i still get mail addressed to the dream eater guy. if you’re going to send this one around, let me finish it first."}</p>
    <p>in the dream i’m sitting at the back of a class. they pass a roll book down the row. the kid in front of me keeps turning around to see if i’ve signed. i can’t. my hands are under this little wooden lid.</p>
    <p>there’s a desk up front with nobody in it. when the teacher calls my name <em>that desk says here.</em></p>
    <p>i told mira. she asked me if i used to listen to the children’s play on 91.7. that was a pretty rotten ten minutes because i did.</p>
    <p>she pulled three calls about school. if the play put that desk in my head, how come she thinks she heard it on the phone first?</p>
    ${state.flags.shift_answered ? "" : `<fieldset><legend>91.7 / UNCUT CALL · ${state.visited.includes(reel) && state.visited.includes(paper) ? "REQUEST OPEN" : "ON HOLD"}</legend>
      mira won’t run the whole reel for a hunch. find someone who heard the desk answer before the play went out. bring me the caller and a date someone else can vouch for.
      <p>${state.visited.includes(reel) ? "✓" : "□"} call slips · what did they hear? &nbsp; ${state.visited.includes(paper) ? "✓" : "□"} job 42 · when did it air?</p></fieldset>`}
    <nav>${link(reel,"91.7 / calls on the school reel")} ${link(paper,"Folded Wire / the author’s paperwork")}</nav>
    ${state.flags.shift_answered ? `<article><b>NEW MESSAGE / Mira_917</b>
      <p>october ’87. six months before the broadcast. and the woman who wrote the play worked mornings on weather. maybe what we heard on the radio started with a real kid trying to get through to us.</p>
      <p>i played the whole call. the kid waits through the weather. then he asks the woman at the desk if she could please leave the line open and go get his dad.</p>
      <p>there’s eleven seconds under the weather. it’s so quiet i thought it was print-through. then i heard the pencil.</p>
      <pre>VOICE 1   Has he gone?\nVOICE 2   He thinks so.\nVOICE 1   Mark him present.</pre>
      <p>raven, the second voice sounds exactly like you do now. even that whistle on the s. i made the engineer check the deck twice. you’d have been about six. i’m going back for the other side of the reel.</p></article>
      <p class="end-side">END OF SIDE A · THE SPARE DESK</p>${link(mix,"Turn the cassette over · Side B")} ${link(rollCall,"Back to ByteForge")}`
      : state.visited.includes(reel) && state.visited.includes(paper) ? `<form data-shift-proof>
        <fieldset><legend>Ask Mira for the uncut call</legend>
          <label>Which recording? <select name="call"><option value="">Pick one</option><option value="bus">The bus driver</option><option value="kid">The boy under the weather report</option><option value="teacher">The substitute teacher</option></select></label>
          <label>What dates the voice? <select name="proof"><option value="">Pick one</option><option value="box">The year on the carton</option><option value="dream">The year they say they had the dream</option><option value="log">The board operator’s live call slip</option></select></label>
          <button>Send the request</button><p role="status"></p></fieldset></form>` : "<p>read both, then come back here to put in the request.</p>"}
    </main>`),
  [reel]: page(reel,"91.7 FM / School reel","mira_917",() => `
    <main class="page shift-page reel-copy"><header>NIGHT SIGNAL · TAPE EXCHANGE / BOX MARKED 1985</header>
    <h1>Things kids call about when it rains</h1>
    <div class="shift-tape" aria-label="Hand-labelled cassette"><b>91.7 &nbsp; // &nbsp; SCHOOL CALLS</b><div>✳ <i></i> ✳</div><small>A &nbsp; ▸ &nbsp; NORMAL POSITION &nbsp; 60</small></div>
    <p>we used these cartons till the flaps fell off. i matched the voices to the call slips the board operator stuck inside the lid. local dates. all three went out live.</p>
    <article><b>14 OCT 1987 · 6:20 AM · weather bed still up</b><p>BOY — I don’t want to get him in trouble. It’s just that there’s no boy there. She reads the name out and the lid lifts up a little and says “here.”</p></article>
    <article><b>03 MAR 1990 · 4:05 PM</b><p>SUBSTITUTE — I had that same dream in 1972, the summer they put me on the permanent list. Thirty-one desks. Thirty children. I used to bring an extra milk.</p></article>
    <article><b>09 SEP 1986 · 7:40 AM</b><p>BUS DRIVER — We had a little fellow fall asleep in the back. Woke up three stops past his house. Said he’d been to school already. Wouldn’t take his coat off.</p></article>
    ${link(paper,"See the print dates")} ${back()}</main>`),
  [paper]: page(paper,"Folded Wire / Script receipts","faxmoth_13",() => `
    <main class="page shift-page carbon-copy"><header>THE FOLDED WIRE · JOB 42 / RETAIN BOTH COPIES</header>
    <h1>Thirty-One Desks</h1>
    <p>The date on the souvenir program is the school’s anniversary. I wish people would stop sending me the souvenir program.</p>
    <article><b>JAN 8, 1988 / AUTHOR’S RECEIPT</b><p>First draft commissioned for the spring radio fair. Six pages. Please supply your own sound effects. No children in the studio after six.</p></article>
    <article><b>MAR 21, 1988 / REVISION</b><p>Page five. The empty desk answers roll call. Try a cigar box and a teaspoon for the hinge. Mrs. Vale can do the voice if she doesn’t mind coming in again.</p></article>
    <article><b>APR 2, 1988 / FIRST BROADCAST</b><p>One transmission. Repeated every April thereafter. The writer worked mornings on the weather desk. I’d ask what she heard there before I called any of this a haunting.</p></article>
    ${link(reel,"Read the call slips")} ${back()}</main>`)
};

export function checkCall(data: FormData) {
  if (data.get("call") === "bus") return "That call is early enough. Does the driver ever mention a desk answering?";
  if (data.get("call") === "teacher") return "She remembers 1972. When did anyone else hear her account?";
  if (data.get("call") !== "kid") return "Which voice describes the empty desk answering roll call?";
  if (data.get("proof") !== "log") return "The station reused its cartons. Find a date recorded by somebody else when the caller spoke.";
  return "";
}
