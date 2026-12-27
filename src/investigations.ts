import type { GameState } from "./types";

const groups = ["004??", "11209", "03174", "00666", "09170", "24008", "004??", "23117", "01995", "—", "08820", "004??"];
const stamps = ["20:14", "20:31", "20:36", "20:41", "20:47"];
const fieldLog = "web://glasslake-field.gov/weather";
const porch = "web://petplanet.zone/users/catnapcarla/porch-panther";
const letters = "web://quiet-county.org/letters";
const cabinet = "web://foldedwire.net/cabinet";
const survey = "web://yesterday.zone/users/bigbassbob/lake-knocker";
const comet = "web://gamegrid.zone/users/lagmaster99/comet-logo";

// Each owner knows a different way into the public evidence. Only show the
// shortcut to the original once the player has actually visited it.
const notices = {
  morrow_five: {
    title: "REEL 2 / OWNER’S COPY",
    question: "Did twelve numbers wake five dead towers?",
    request: "My tape club’s hunting for group ten. Ruth says she’ll turn her cassette over if we can show somebody cut into the broadcast. Check my transcript against the shipping label a game collector mentions in the replies. — Abel",
    route: '<button data-case-replies>Game collector ↓ See replies</button> Click a writer’s name to visit their site.',
    source: comet, exhibit: "Comet box",
    check: "Match the label to the numbers on either side of the middle splice.",
    update: "Please quit hunting for the missing number.",
    solved: "I sent a correction to the tape club. Somebody cut that gap for us to find. Ruth’s boy kept the sheet from two trips down River Road. One house bothers me. — Abel"
  },
  glass_lake: {
    title: "FIELD REPORT / DRIVER’S CARBON",
    question: "One van sent back our whistle. Who sent it back a second time?",
    request: "A driver says his radio kept talking after he pulled the aerial out. Which crew had the van? The date’s washed off the station log. Match the lights in the log to a neighbor’s photo and check the envelope. — Sam",
    route: `<button data-nav="${fieldLog}">Weather log &amp; contact sheet</button>`,
    source: porch, exhibit: "Porch photo",
    check: "Use the envelope to pick the crew and the last balloon call to set the clock.",
    update: "Three balloons. I owe the weather crew an apology.",
    solved: "I took the landing arrows off my map. The driver let me put his carbon up. Try pulling the plug on the receiver. Greybridge sold Orbit the same trick. — Sam"
  },
  quiet_county: {
    title: "COUNTY FILE / INTERVIEW HELD FOR VERIFICATION",
    question: "Did three letters break up a town meeting?",
    request: "I’m holding the newsletter. If I name her and these letters are fakes, she’ll be answering for them all her life. Check the wording against the county minutes, then track down the missing sheet on my file slip. — Cedar",
    route: `<button data-nav="${letters}">Three letters &amp; Cedar’s file slip</button>`,
    source: survey, exhibit: "Dock survey",
    check: "Check when the county first used each place name. Then decide what the survey proves.",
    update: "Correction to this week’s East Trestle story",
    solved: "I pulled the accusation before the newsletter went out. Mrs. Dwyer gave me leave to print her name here with the interview. The phone list stays in my desk. — Cedar"
  }
};

export function caseNotice(state: GameState, id: keyof typeof notices) {
  const item = notices[id];
  const solved = state.discoveredMysteries.includes(id);
  const seen = state.visited.includes(item.source);
  return `<section class="case-objective ${solved ? "case-complete" : ""}">
    <small>${solved ? "OPEN" : "LOCKED"} // ${item.title}</small>
    <h2>${solved ? item.update : item.question}</h2>
    <p>${solved ? item.solved : item.request}</p>
    ${solved ? '<button data-casebook>Compare reports in Case Notes</button> Original post below.' : `
      ${seen ? `<button data-nav="${item.source}">Recheck · ${item.exhibit}</button> ${item.check}` : item.route}`}
  </section>`;
}

export function spliceDesk(state: GameState) {
  return `<h1>Mark the splices on Abel’s tape.</h1>
    <p>Someone pasted the same damaged group into three slots. Mark those slots, leaving the silence alone. Compare the groups around the middle cut with the shipping label. What five digits belong between them?</p>
    ${state.visited.includes(comet) ? `<button data-nav="${comet}">Recheck the box flap under the comet photos</button>`
      : "<p>Missing the box? Go back to the case board. Follow the game collector’s name in the replies, then look for the comet on his home page.</p>"}
    <form class="evidence-desk" data-case-unlock="morrow_five">
      <fieldset><legend>REEL 2 / mark repeated takes</legend><div class="reel-grid">
        ${groups.map((word, i) => `<label><input type="checkbox" name="take${i+1}"><span><small>${i+1}</small> ${word === "—" ? "SILENCE" : word}</span></label>`).join("")}
      </div></fieldset>
      <label>Full group on the box <input name="answer" inputmode="numeric" maxlength="5" autocomplete="off" placeholder="00000"></label>
      <button>Compare with the master tape</button>
    </form>
    <button data-nav="web://morrow-five.net/transcript">Read the transfer notes</button>`;
}

export function signalDesk(state: GameState) {
  const seen = (url: string) => state.visited.includes(url);
  const rows = [["lights","20:26","Three steady lamps over the ridge"],["first","20:31","First whistle back, loud and clear"],["echo","20:36","A thinner copy of the whistle"]];
  return `<h1>Put the two receivers on the same clock.</h1>
    <p>First date the photo and pick the crew that had the van that night. Then compare the balloon recovery call on my recorder with the station log. My recorder ran slow by the same number of minutes all evening. — Sam</p>
    <form class="evidence-desk" data-case-unlock="glass_lake">
      <fieldset><legend>FIELD COPY / date smeared</legend>
        ${seen(porch) ? `<p>Carla’s print envelope · September 12, 1994. The scanner caught the same tone her mother remembers.</p>` : ""}
        <p>Three crews signed for the same van. Whose mileage sheet belongs with the photo? The driver kept a carbon of everything he heard.</p>
        <label><input type="radio" name="van" value="east"> East depot · Sept 1–10</label>
        <label><input type="radio" name="van" value="ridge"> Ridge crew · Sept 11–14</label>
        <label><input type="radio" name="van" value="shop"> Repair shop · Sept 15–30</label>
        <p>Recorder 20:42 &nbsp; “We have all three balloons back.”</p>
        ${seen(fieldLog) ? "<p>Station log &nbsp; 20:14 launch · 20:31 sighting · 20:36 van · 20:41 repeater · 20:47 recovery</p>" : '<button type="button" data-nav="web://glasslake-field.gov/weather">Get the station log</button>'}
        ${seen(porch) && seen(fieldLog) ? "" : `<p>Match the sighting at 20:31 to the contact sheet below the weather log. Turn over the right print for its owner’s copy.</p>
          ${seen(fieldLog) ? `<button type="button" data-nav="${fieldLog}">Return to contact sheet</button>` : ""}`}
      </fieldset>
      <p><b>Pick the station time for each recorder entry.</b> The printed times below are from Sam’s tape.</p>
      ${rows.map(([key,time,event]) => `<label><select name="${key}" aria-label="Station time for ${event}"><option value="">Station time</option>${stamps.map(t => `<option>${t}</option>`).join("")}</select> ${time} · ${event}</label>`).join("")}
      <button>Synchronize logs</button>
    </form>`;
}

export function hearingDesk(state: GameState) {
  const seen = (url: string) => state.visited.includes(url);
  return `<h1>Which part of the story can Cedar print?</h1>
    <p>All three letters are supposed to date from 1992. Find a claim that couldn’t have been written then. Match it to an independent record. A bad photocopy alone won’t do.</p>
    <form class="evidence-desk" data-case-unlock="quiet_county">
      <fieldset><legend>1 / Challenge one passage</legend>
      ${seen(letters) ? `<label><input type="radio" name="claim" value="park"> A · “met the survey crew alone Tuesday”</label>
        <label><input type="radio" name="claim" value="sign"> B · “the new brass sign on the Harlow footbridge”</label>
        <label><input type="radio" name="claim" value="freight"> C · “open a freight road”</label>` : '<button type="button" data-nav="web://quiet-county.org/letters">Read all three letters</button>'}
      </fieldset>
      <fieldset><legend>2 / Attach one record</legend>
        <label><input type="radio" name="proof" value="scan"> Copies all printed in 1999 with the same torn corner.</label>
        <label><input type="radio" name="proof" value="minutes"> Minutes, May 1992. The three groups oppose the freight road.</label>
        ${seen(cabinet) ? '<label><input type="radio" name="proof" value="deed"> Cabinet B · The county first named the footbridge for Harlow in 1996.</label>' : '<button type="button" data-nav="web://foldedwire.net/cabinet">Pull the county records from Cabinet B</button>'}
      </fieldset>
      <fieldset><legend>3 / Decide what survives</legend>
        ${seen(survey) ? "<p>Bob’s copy asks whose word people took, what changed their minds and whether they’d come back.</p>" :
          `<p>Which page of the study went missing? Match the sheet number on the slip under the letters to a return in Cabinet B.</p>
          <button type="button" data-nav="${letters}">Cedar’s file slip</button> <button type="button" data-nav="${cabinet}">Cabinet B</button>`}
        <label><input type="radio" name="finding" value="operation"> The university wrote the letters to break up the meetings.</label>
        <label><input type="radio" name="finding" value="nothing"> Nobody studied the neighbors.</label>
        <label><input type="radio" name="finding" value="trust"> The university mapped trust. We can’t say who caused the walkout.</label>
      </fieldset>
      <button>Send the correction to Cedar</button>
    </form>`;
}

export function checkInvestigation(id: string, data: FormData, state: Pick<GameState, "visited">) {
  const seen = (url: string) => state.visited.includes(url);
  if (id === "morrow_five") {
    const takes = groups.filter((_,i) => data.has("take" + (i+1)));
    if (takes.length !== 3) return "Mark three takes. Count the silent slot when reading along, but don’t mark it.";
    if (!takes.every(word => word === "004??")) return "Compare the first three digits of your marked takes. They should be identical.";
    if (data.get("answer") !== "00417") return "The splices line up. Check the shipping sticker on the comet box and keep both leading zeroes.";
  } else if (id === "glass_lake") {
    if (!seen(fieldLog)) return "Read the station log first. Find when the last balloon came down.";
    if (!seen(porch)) return "Look below the weather log. Match the shape of the lights to a print, then check its envelope.";
    if (data.get("van") !== "ridge") return "Check the day on Carla’s envelope against the dates the crews had the van.";
    if (data.get("lights") !== "20:31") return "The station logged recovery at 20:47. Sam heard it at 20:42. Move forward by that difference.";
    if (data.get("first") !== "20:36") return "The lights line up. Which station entry mentions the mobile receiver?";
    if (data.get("echo") !== "20:41") return "The first reply is right. Find the echo before recovery.";
  } else if (id === "quiet_county") {
    if (!seen(letters)) return "Read the letters first. Which sentence gives you a date you can check?";
    if (!seen(cabinet)) return "Which county record backs you up? Pull the minutes from Cabinet B.";
    if (!seen(survey)) return "We still need the original survey. Compare Cedar’s file slip with the returns in Cabinet B.";
    if (data.get("proof") === "scan") return "An old letter could be copied yesterday. Find a date that contradicts the words themselves.";
    if (data.get("claim") !== "sign" || data.get("proof") !== "deed") return "An accusation can be a lie even in a real letter. Compare the place names with the dates in Cabinet B.";
    if (data.get("finding") !== "trust") return "That name does put the letter too late. What does the survey prove on its own?";
  } else return "Unknown file.";
  return "";
}
