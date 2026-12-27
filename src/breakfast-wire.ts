// The second edition is meant to be recognizable before anyone explains it.
export const cueB = "Nine in ten say it’s time to move on.";

export function breakfastWire(source: "trial" | "orbit") {
  return `<div class="breakfast-wire">
    <span class="wire-lamp">ON AIR</span><strong>${cueB}</strong>
    <span class="wire-meter" aria-hidden="true">▂▅▇▃▆▂</span>
    <span class="wire-id">${source === "trial" ? "12C / B" : "91.7 FM"}</span>
  </div>`;
}

export function trialMonitor() {
  return `<section class="room-b-monitor">
    <div class="wire-source">TRIAL 12C &nbsp; / &nbsp; ROOM B &nbsp; / &nbsp; RADIO + TERMINAL</div>
    ${breakfastWire("trial")}
    <div class="wire-contest"><b>NAME THAT TUNE!</b> Three notes could win you two tickets!</div>
    <div class="wire-tail">East Trestle • Request a second hearing on the road</div>
    <details data-exhibit="caller"><summary>◀◀ Rewind to the caller they put on hold</summary>
      <p><b>CALLER</b> &nbsp; I’ve got the petition here. Do you want me to read the names or just tell you how many?</p>
      <p><b>ANNOUNCER</b> &nbsp; Hold on, hon, I’ll put you through.</p>
      <p><b>ENGINEER’S LOG</b> &nbsp; Fade line 2. Read B. Start contest on “on.”</p>
      <p>She was still on the line when they called the winner.</p>
    </details>
  </section>`;
}

export function compareWire() {
  return `<details class="wire-compare" data-exhibit="aircheck">
    <summary>Case Notes &nbsp; ◀◀ &nbsp; Compare 91.7 with the East Trestle tape · Trial 12C</summary>
    <div class="wire-dupes">
      <div><b>FEDERAL TEST / 12C</b>East Trestle hearing<q>${cueB}</q>♪ Name That Tune</div>
      <div><b>91.7 / THIS MORNING</b>Your report on borrowed names<q>${cueB}</q>♪ Byte Barn Forever</div>
    </div>
    <p><b>Mira_917</b> &nbsp; my first sheet said “seven replies.” the replacement had that line about nine in ten. both came down the wire from orbit. who ordered the change?</p>
    <button data-audit-jump>Trace the replacement · Event 1121</button>
    <button data-nav="web://archive.orbitnet.local/labs/findings">Read the federal test</button>
  </details>`;
}
