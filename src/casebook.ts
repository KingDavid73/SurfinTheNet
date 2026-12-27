import { laterNotes } from "./second-shift";
import type { GameState } from "./types";
import { DORMANT_LEGACY_ACCOUNTS } from "./legacy-fragment-pages";

type Source = [url: string, label: string, why?: string];
interface File {
  name: string;
  board: string;
  questionAtStart: string;
  finding: string;
  update: string;
  terminal: string;
  sources: Source[];
  lead: string;
  fragment: string;
  question: string;
  options: [string, string][]; // reading, objection (empty for a supported reading)
  witness: string;
  note: string;
}

const cabinet: Source = ["web://foldedwire.net/cabinet", "Cabinet B", "The paper filing numbers tell us which records existed before the online copies appeared."];
export const files: Record<string, File> = {
  morrow_five: {
    questionAtStart: "Did a string of numbers switch five old towers on? Date the numbers separately from the tape.",
    update: "Abel • I owe Ruth an apology. Turn the tape over and look at what her son counted.",
    finding: "The numbers were spliced in years later. During the real drill the crew drove past fourteen houses twice. Two lights for the county announcer. Thirteen for Nell asking the same thing. Number eight stayed dark both times they passed. Tape GL-9.",
    name: "Morrow Five", board: "web://morrow-five.net/home", terminal: "web://morrow-five.net/decoded",
    sources: [
      ["web://morrow-five.net/transcript", "Abel’s transcript", "Count the spaces where a number belongs, including the silence. The same damaged number turns up three times."],
      ["web://gamegrid.zone/users/lagmaster99/comet-logo", "LagMaster’s box", "Forget which way the comet points for a minute. The sticker has three codes. Compare the warehouse and route with the groups on Abel’s tape."],
      ["web://rainbow.gdn/moonseed-moth", "Juniper’s cassette", "Mira counted the groups. The announcer promises one more than we can hear. That makes the blank a clue."]
    ],
    lead: "Find the collector’s reply below the tower story. Click his name and follow the comet logo story. Unfold the box flap with the shipping label. Does the warehouse / item / route sequence match any three consecutive groups?",
    fragment: "web://archive",
    question: "The voice repeats the same clipped breath. Ruth’s paper log has the music and the sign-off. What can we safely put on the air?",
    options: [
      ["The whole tape dates to the shipment.", "The sticker dates the numbers. Ruth heard the music years earlier."],
      ["Someone added a voice to an older recording.", ""],
      ["The missing command switched the lights on.", "There’s a hole in one copy. Where’s the evidence that a tower received anything?"]
    ],
    witness: "RUTH VALE  /  telephone pickup, reel two",
    note: "“My son was on the night crew. They’d promised to flash the lights for his little girl once before the place shut. I drove her up in her pajamas. Every year since, she’s asked me to do the noise the towers made. There wasn’t any noise. I had the car radio on.”"
  },
  glass_lake: {
    questionAtStart: "Did something in the sky answer the station? Check the lights against the flight log, then follow the radio contractor.",
    update: "Sam • The van lost the station. The driver could still hear somebody talking. Try the aerial.",
    finding: "The photograph shows balloons. The whistles came from the van and a repeater. The driver lost the station and kept listening. A box had switched him to a tape of Nell, GL-9. Orbit bought the same trick for shops. A customer could get an answer from a computer that was off.",
    name: "Glass Lake", board: "web://glasslake-field.gov/home", terminal: "web://glasslake-field.gov/report",
    sources: [
      ["web://glasslake-field.gov/weather", "Field log", "Track the lamps and the radio separately. Who was out beyond the ridge when the signal came back?"],
      ["web://petplanet.zone/users/catnapcarla/porch-panther", "Carla’s porch", "The date has rubbed off the log. The envelope dates the lights behind the cat."],
      cabinet, ["web://xtreme.zone/users/deckwreckerdee/curb-hum", "Dee’s street cabinet", "The plate names the people who built the radio gear. Check the contractor on the invoice against that name."]
    ],
    lead: "Match the shape in the 20:31 log entry to a tracing on the contact sheet. Click the print and check the original envelope for a date. Use the balloon recovery call to set Sam’s clock.",
    fragment: ".orbitnet.local",
    question: "The lamps went up at 20:14. All three came down. Which line would you ask the contractor about?",
    options: [
      ["20:36 — the receiver outside the expected range", ""],
      ["20:41 — the second echo", "Check the last column. They found the repeater that did it."],
      ["20:31 — three points of light", "Three lamps at three heights can account for the entire photograph."]
    ],
    witness: "GREYBRIDGE  /  driver’s mileage claim, reverse",
    note: "“Please stop taking seven miles off my sheet. Mr Bell rode with me past the quarry till we lost the station. We could still hear the lady at the annex reading the lunch menu. I had to get the cook to sign this because you wouldn’t take my word for where we’d been.” Below it, in pencil, somebody’s written ‘Tuesday. Beef tips.’"
  },
  quiet_county: {
    questionAtStart: "Could those letters have broken up the meetings? Date a sentence inside one. Check what the researchers actually collected.",
    update: "Cedar • You stopped me printing her name under those letters. She said I could show you the carbon.",
    finding: "Letter B mentions a sign four years too early. Cedar pulled the accusation. Nell Dwyer gave the university a phone list to help people get to meetings. The researchers asked whose word would keep them home. All fourteen houses named Nell. Equipment check only, GL-9.",
    name: "Quiet County", board: "web://quiet-county.org/home", terminal: "web://quiet-county.org/case",
    sources: [
      ["web://quiet-county.org/letters", "Letter scans", "Which landmark could a reader in 1992 have recognized? Check the county minutes."],
      ["web://yesterday.zone/users/bigbassbob/lake-knocker", "Bob’s survey", "The project name in the margin identifies the study. The questions show what the researchers wanted to learn."],
      cabinet, ["web://fanverse.zone/users/blipzobeliever88/cap-stripe", "Blipzo’s print sheets", "A cartoon reference sheet has the same torn edge and printer mark as the letters. Someone reused the damage."]
    ],
    lead: "Look under the letters for Cedar’s file slip. Find the missing sheet in the loose returns in Cabinet B. Do the place names in the letters agree with the dates in the county minutes?",
    fragment: "/labs/home",
    question: "Set the three suspect letters aside. What could the survey still tell a stranger who wanted to empty the hall?",
    options: [
      ["Which committee wrote the letters", "The survey asks about the listener. It doesn’t name a letter writer."],
      ["Who had already signed a private road deal", "That allegation only appears in the disputed batch."],
      ["Whose opinion could make other people stay home", ""]
    ],
    witness: "CLERK’S DESK  /  message slip, folded into the roll",
    note: "“Mrs. D called to say she can’t do the phones this week. Could I try the next house along? I asked who else had a list. She said everybody had a list. I said then why did they always wait for her to call? Long pause. She said she’d always wondered that herself.”"
  }
};


export const consoleUrl = "web://legacy.orbitos.local/admin/continuity";
const findings = "web://archive.orbitnet.local/labs/findings";
const vault = "web://raven.web/vault";
const backchannel = "web://orbitnet.local/zones/backchannel";
const link = ([url, label]: Source) => `<button type="button" data-trace="${url}">${label}</button>`;
const hint = (text: string) => `<details><summary>Need a lead?</summary><p>${text}</p></details>`;

function fileSheet(state: GameState, id: string, file: File) {
  const seen = (url: string) => state.visited.includes(url);
  const solved = state.discoveredMysteries.includes(id);
  const sources = file.sources.filter(([url]) => seen(url));
  if (!solved && !seen(file.board) && !seen(file.terminal) && !sources.some(([url]) => url !== cabinet[0])) return "";
  const started = seen(file.board) || seen(file.terminal) || seen(file.sources[0][0]);
  const ready = solved || file.sources.slice(0, 2).every(([url]) => seen(url));
  const evidence = state.flags["reading_" + id]
    ? `<blockquote><b>${file.witness}</b><p>${file.note}</p></blockquote>`
    : ready ? `<fieldset><legend>Optional · compare copies for a witness note</legend><p>${file.question}</p>
      ${file.options.map(([label], i) => `<button data-deduce="${id}" data-choice="${i}">${label}</button>`).join("")}
      <p role="status"></p></fieldset>` : "";
  return `<section><h3>${file.name} ${solved ? " / filed" : ""}</h3>
    <p>${solved ? file.finding : file.questionAtStart}</p>
    ${started ? link([file.board, "Case board & replies"]) : `<p>Look up “${file.name}” in Orbit search to find the case board.</p>`}
    ${started || solved ? link([file.terminal, solved ? "Conclusion" : seen(file.terminal) ? "Resume investigation" : "Locked report · try the check"]) : ""}
    ${!solved && started && !seen(file.sources[0][0]) ? link(file.sources[0]) : ""}
    ${!solved && started && id === "quiet_county" && !seen(cabinet[0]) ? link(cabinet) : ""}
    ${sources.map(source => `<p>${link(source)} ${source[2]}</p>`).join("")}
    ${solved ? "" : hint(file.lead)}${evidence}</section>`;
}

function connection(state: GameState) {
  const has = (id: string) => state.discoveredMysteries.includes(id);
  const morrow = has("morrow_five"), glass = has("glass_lake"), quiet = has("quiet_county");
  if (morrow && glass && quiet) return "Abel’s looking for more power. Sam’s looking for a paid announcer. Cedar thinks the tape stayed in the van. Put the three GL-9 records together and all three of them have a correction to make.";
  if (morrow && glass) return "Abel blames better reception. Sam has the November settings. Same power, same volume, same words. Why would thirteen households listen to a woman Sam thinks was hired to read a line?";
  if (morrow && quiet) return "Cedar thinks the tape stayed in a van. Abel has Nell on a broadcast. Both copies say GL-9. Can I trace that reel from the sound check to the towers?";
  if (glass && quiet) return "Sam took Nell for a paid announcer. Cedar has her permission slip. One equipment check. Why does Sam’s log say a copy went on to Morrow Ridge?";
  if (morrow) return "Abel thinks the second broadcast was louder. Who kept the transmitter settings? Check the other cases for GL-9.";
  if (glass) return "A switch that keeps a dead line sounding live. The crew sent Nell’s tape to Morrow. What did they use it for there?";
  return "Nell signed for a sound check. Did anyone keep a record of what happened to the reel? Her receipt names Glass Lake and the job number, GL-9.";
}

export function caseDebrief(state: GameState, id: string) {
  const file = files[id];
  if (!file || !state.discoveredMysteries.includes(id)) return "";
  const count = Object.keys(files).filter(key => state.discoveredMysteries.includes(key)).length;
  const lead = state.storyPhase >= 4 ? "C9 dressed up the real GL-9 file to keep us looking. The people in those records had to live with the results." :
    state.storyPhase >= 3 || state.flags.reports_compared ? "The three owners compared notes. The power stayed the same, Nell was a neighbor, and her tape went out over five towers." :
    connection(state);
  return `<aside class="case-slip"><b>MY NOTES / ${file.name} &nbsp; • &nbsp; ${count} of 3 reports</b>
    <p>${file.finding}</p><p>${lead}</p>
    <button data-casebook>${count === 3 && state.storyPhase === 2 ? "Fit the three reports together in Case Notes" : "Compare the records in Case Notes"}</button></aside>`;
}

export function reconstruction(state: GameState) {
  const route = link(["web://archive.orbitnet.local/labs/home", "Open the lab’s copy"]);
  if (state.flags.river_road || state.flags.reports_compared) return `<p>Quiet County chose Nell. Glass Lake recorded her. Morrow measured the response.</p>${route}`;
  return `<form data-reconstruct><fieldset><legend>Put the GL-9 file back together</legend>
    <p>All three owners filed a piece of the same job. Match each step to the record that proves it to recover the original file. Or join the address scraps A, B, C and type the result in Explorer.</p>
    ${["Who found out which neighbor people trusted?", "Where did the crew test the switch from live sound to tape?", "Who counted the porch lights?"].map((question, index) => `<label>${question}
      <select required name="part${index}"><option value="">Choose…</option>
        <option value="m">Morrow Five</option><option value="g">Glass Lake</option><option value="q">Quiet County</option>
      </select></label>`).join("")}
    <button>Check the file</button><p role="status"></p></fieldset></form>`;
}

function strips(state: GameState) {
  const accounts = DORMANT_LEGACY_ACCOUNTS.filter(account => account.recoveryStrip);
  const leads: Record<string, string> = {
    orbit_mechanic: "A repair club offered to solder a speaker for the computer store jingle.",
    nora_lamp: "Someone who signed off for good is asking for a slice at the pizza place.",
    archive_watch: "A defunct paper is asking a fax collector for dated printouts."
  };
  return `<section><h3>Who used the government script?</h3>
    <p>Eleven people privately wanted a hearing. After the fake poll only one raised a hand. Orbit bought that script. The computer in the lower room keeps a record of everything it sends out. The night shift stamped parts of its access phrase on three backup pages. Somebody just posted from all three accounts.</p>
    <h3>C9 • ${accounts.filter(account => state.flags["legacy_page_seen_" + account.id]).length}/3 strips</h3>
    <p>Follow the names marked ! in the public replies. Look for a stamp below each old page. Case Notes copies the words here.</p>
    ${accounts.map(account => {
      const strip = account.recoveryStrip!;
      const comment = state.pageComments.find(row => row.ownerId === account.id || row.id.startsWith("system-legacy-" + account.id + "-"));
      const seen = state.flags["legacy_page_seen_" + account.id];
      const target = comment && [backchannel, "web://bytebarn.com/home", "web://cosmiccrust.biz/home", "web://foldedwire.net/home"].includes(comment.pageUrl)
        ? link([comment.pageUrl, "Check replies at " + comment.pageUrl.split("/")[2]]) : "";
      return `<div>${strip.position}. ${seen ? link([account.url, account.screenName]) + " <code>" + strip.word + "</code>" : `${leads[account.id]}<details><summary>Where could I check?</summary>${target || "Check the newly restored names in the replies."}<details><summary>Which name?</summary>${target ? account.screenName : link([account.url, account.screenName + " • cached page"])}</details></details>`}</div>`;
    }).join("")}
    <h3>${state.flags.continuity_console_unlocked ? "Journal open • check entry 1041" : "Locked • controller journal"}</h3>
    <p>The path on the license belongs on the old OrbitOS site. Enter the combined address in Explorer.</p>
    ${state.visited.includes(consoleUrl) ? link([consoleUrl, "Return to console"]) : hint("Use the old OrbitOS bookmark in Explorer. Keep everything through the host name and replace /home with the path on the license notes. Index Null also kept the host.")}
    ${link([findings, "License notes"])}${link(["web://index-null.net/home", "Index Null"])}</section>`;
}

export function notes(state: GameState) {
  const seen = (url: string) => state.visited.includes(url);
  const flags = state.flags;
  if (state.storyPhase === 1) {
    const pages: Source[] = [
      ["web://rainbow.gdn/home", "Garden"], ["web://rainbow.gdn/about", "Juniper’s profile"],
      ["web://raven.web/orbit", "Orbit hole"], ["web://nightsignal.net/fieldlog", "Station clock"], ["web://orbitnet.local/below", "Switchboard"],
      ["web://nightsignal.net/archive", "Mira’s archive"], ["web://raven.web/home", "Raven"],
      [vault, "Black File"], ["web://legacy.orbitos.local/home", "Old OrbitOS"],
      ["web://legacy.orbitos.local/technology", "Technology"]
    ];
    const call = seen("web://rainbow.gdn/old/phonejack.html");
    const timed = seen("web://nightsignal.net/fieldlog");
    const fileOpen = flags.darkraven_vault_unlocked;
    const lead = flags.darkraven_conclusion_unlocked ? "Read the exchange with the sender. Then decide how much of Raven’s file to send Mira."
      : fileOpen ? "One lock left. What did the caller ask for? Which machine did Orbit put there?"
      : seen(vault) ? "The Black File needs four digits. Raven tied the code to a date he forgot."
      : call && timed ? "Same minute, different ends of one call. Raven says he has a fax and a missing address. Find his Black File."
      : call ? "Juniper heard her own greeting. What did Mira hear at the station that minute?"
      : "Why did Juniper get a call from her own answering machine? Compare her phone photo with Mira’s field log.";
    const tip = fileOpen ? "Read entry 042. Technology in the old OrbitOS catalog has three photos. Take the name under the right photo back to Raven."
      : seen(vault) ? "Look for Raven’s apology in Juniper’s guestbook. Her Me + Modem page has a date. Use two digits each, month first."
      : "Start with Modem in Cat Corner at Rainbow Garden. The guestbook there also has a note from Raven about his security system.";
    const trail: Source[] = [
      ["web://rainbow.gdn/old/phonejack.html", "Phone photo"], ["web://rainbow.gdn/guestbook", "Guestbook"], ...pages
    ];
    return `<section><h3>11:17 / ${flags.darkraven_conclusion_unlocked ? "File open" : fileOpen ? "Second lock" : "The call"}</h3>
      <p>${lead}</p>
      ${flags.darkraven_conclusion_unlocked ? link([vault + "/conclusion", "Read Raven’s theory"]) : hint(tip)}
      ${trail.filter(([url]) => seen(url) || url === "web://rainbow.gdn/home" || (fileOpen && url === "web://legacy.orbitos.local/home")).map(link).join("")}
      ${flags.line_test ? "<p>Call slip / Orbit credited a visit to the station even though nobody signed in. Who keeps that count?</p>"
        : seen("web://raven.web/orbit") || seen("web://orbitnet.local/below") ? "<p>Optional • The switchboard keeps a billing slip. Type the address Raven copied in Orbit Hole. Use the station clock at disconnect. This is a different lock from the Black File.</p>" : ""}</section>`;
  }
  const entries = Object.entries(files);
  const closed = entries.filter(([id]) => state.discoveredMysteries.includes(id));
  const archive = closed.length ? `<section><h3>GL-9 / folder tabs / ${closed.length} of 3</h3>
    <p>${state.storyPhase === 2 && !state.flags.reports_compared ? connection(state) : "The original field test measured how many people would follow the instructions of a familiar voice."}</p>
    ${closed.map(([, file], i) => `<p>${closed.length === 3 ? "ABC"[i] + " / " : ""}${file.name} &nbsp; <code>${file.fragment}</code></p>`).join("")}
    ${closed.length === 3 && state.storyPhase === 2 ? reconstruction(state) : ""}
    ${state.storyPhase === 2 ? hint(closed.length === 3 ? "One address. Join A, B and C as printed. Keep the dot at the start of B. Type it in Explorer, then look for the license." : "Each sealed report has one readable scrap at the bottom. Look for the other case names in Cabinet B and the Index Null node board.") : ""}</section>` : "";
  return [
    laterNotes(state),
    state.storyPhase === 2 && closed.length < 3 ? `<section><h3>Who sent the files? / ${closed.length} of 3 reports open</h3>${link([backchannel, "Backchannel"])}
      <p>Index Null logged a hit on Raven’s file. Minutes later three stories went up. Who knew what we’d been reading? Find the titles at Folded Wire or on Index Null’s Node Board. Search them one at a time in Orbit.</p>
      <p>Each site has a locked report. Abel wants a second set of eyes on a tape, Sam has a pile of undated pictures and Cedar’s missing part of a file. Start with any one of them. Come back here to reopen the check.</p></section>` : "",
    state.storyPhase === 3 ? strips(state) : "",
    state.storyPhase >= 4 ? `<section><h3>The morning edition</h3>${link(["web://home", "Front page"])}${link([findings, "Trial 12C"])}<button data-audit-jump>Live journal · Event 1121</button> ${link(["web://orbitnet.local/community/continuity-report", "Seven replies"])}
      <p>${state.flags.radio_correction ? "Mira read the correction on air. Somebody asked her to read it again after the song." : "Mira needs the exact words the government supplied and evidence of how many people Orbit polled. What can she prove on air?"}</p>
      ${!state.flags.radio_correction && !state.flags.nell_called
        ? '<p>There’s a note from Dot in the seven replies. Cedar wants to call Nell about the last porch. Mira can hold the slot.</p>' : ""}
      ${state.flags.radio_correction ? link(["web://nightsignal.net/home", "Read the broadcast"]) : !state.flags.poll_order_copied
        ? "<p>I saved the government broadcast. Open Event 1121 and clip the order. How many people did Orbit actually ask before it spoke for all of us? Bring the order back here for Mira’s broadcast.</p>"
        : `<form data-radio>
        <p>Pick one extract from each file so Mira can put the broadcasts side by side.</p>
        <fieldset><legend>Trial 12C · federal file</legend>
          <label><input type="checkbox" name="record" value="hands"> Clerk’s return · 11 wanted a hearing in private. 1 raised a hand in public.</label>
          <label><input type="checkbox" name="record" value="script"> Announcer copy · “Nine in ten say it’s time to move on.” Cue music contest.</label>
        </fieldset>
        <fieldset><legend>Orbit · campaign file</legend>
          <label><input type="checkbox" name="record" value="replies"> Community board · 7 replies to the audit. Album ranked first.</label>
          <label><input type="checkbox" name="record" value="order"> Event 1121 · 12C / “Nine in ten say it’s time to move on.” Polls conducted 0.</label>
        </fieldset>
        <button>Send two extracts to Mira</button><p role="status"></p></form>`}</section>` : "",
    archive,
    ...entries.map(([id, file]) => fileSheet(state, id, file))
  ].join("");
}

