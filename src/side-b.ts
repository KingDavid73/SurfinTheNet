import { booklet, catalogue, schoolNotice } from "./evening-street";
import { printPhoto } from "./snapshots";
import type { GameState, PageDefinition } from "./types";

export const mix = "web://nightsignal.net/second-track";
export const board = "web://byteforge.club/party-line";
export const workOrder = "web://foldedwire.net/line-cards";
export const ledger = "web://raven.web/absent";
const desk = "web://raven.web/spare-desk";
const go = (url: string, text: string) => `<button data-nav="${url}">${text}</button>`;

export function sideBOpen(state: GameState, url: string) {
  if (state.storyPhase !== 7 || !state.flags.shift_answered) return false;
  if (url === mix) return true;
  if (url === board || url === workOrder) return !!state.flags.shift_aligned;
  return url === ledger && !!state.flags.shift_routed;
}

export function sideBNotes(state: GameState) {
  if (!sideBOpen(state,mix)) return "";
  const trace = (url:string, text:string) => `<button data-trace="${url}">${text}</button>`;
  const f = state.flags;
  return `<p><b>Side B / ${f.shift_closed ? "filed" : "The listening room"}</b></p>
    ${trace(mix,"Mira’s dubbing deck")}
    ${f.shift_closed ? trace(f.es_solved ? booklet : catalogue,schoolNotice(state)) : ""}
    ${f.shift_aligned ? trace(board,"School switchboard") + trace(workOrder,"Line cards") : ""}
    ${f.shift_routed ? trace(ledger,"Raven’s carbon") : ""}
    <p>${f.shift_closed ? "The return circuit worked in both directions. There’s still a question about the child at the other end." :
    f.shift_routed ? "A pupil at the county hospital could hear the classroom. What did the pupils in the classroom hear?" :
    f.shift_aligned ? "The voice came from the booth. Two long rings and a short one survived on the old reel. Which circuit did that reach on October 14, 1987?" :
    "Mira made a copy of the booth microphone. If those voices got onto the tape at the station, other sounds should line up too."}</p>
    ${!f.shift_routed ? `<details><summary>Need a lead?</summary>${f.shift_aligned ? "The September labels stayed put during the repair. Find the slip in effect on the 14th. Which row of rooms was connected to the cable that rang?" : "Find the falling coin on both strips. Move the bottom strip until both coins land at the same time. Check the chair and the pencil too."}</details>` : f.shift_closed ? "" : "<p>Turn over the carbon on Raven’s page. Mack needs someone on the other end for the test.</p>"}`;
}

// One cell per second. The monitor also ran before and after the transfer.
const dub = ["","coin","","chair","long","","long","short","","pencil",""];
const booth = ["","chair","","","coin","","chair","","","","","","pencil","","coin"];
export function monitorAt(offset: number) {
  return booth.slice(offset,offset+dub.length);
}
export function remainder(offset: number) {
  return dub.map((sound,i) => booth[i+offset] === sound ? "" : sound);
}
export function aligned(offset:number) {
  return Number.isInteger(offset) && offset >= 0 && offset <= booth.length-dub.length &&
    remainder(offset).every(sound => !sound || sound === "long" || sound === "short");
}
function strip(row: string[]) {
  return row.map((sound,i) => `<span class="beat ${sound}" title="${i+1} · ${sound || "quiet"}">${sound || "·"}</span>`).join("");
}

function mixer(state: GameState) {
  return `<main class="page shift-page reel-copy transfer">
    <header>91.7 FM / DUB ROOM &nbsp; · &nbsp; SIDE B &nbsp; / &nbsp; MONO</header>
    <h1>Somebody left a fader up.</h1>
    ${state.flags.shift_aligned ? "" : "<b>TRANSFER ON HOLD / Match the two strips below to hear what’s left on the school call.</b>"}
    <p>raven called me back. “that’s the squeak my chair makes when i lean over to get my change.” yesterday he was here helping mack check the reunion sign-in sheet. i was copying the old call in the next room.</p>
    <p>the engineer keeps a separate recording of the booth mic in case the announcer talks over a record. i put that on the back of your cassette. if the mic was feeding my copy, the little noises around those voices should match, right?</p>
    ${state.flags.shift_aligned ? `<article class="mix-result"><b>TRANSFER REPORT / BOOTH MIC OPEN</b>
      <p>the coin, the chair, even the broken pencil. all in step. we found the rest of the conversation on the booth recording.</p>
      <p>MACK: Bickford said goodbye. Has he gone?<br>DARREN: He thinks so.<br>MACK: Mark him present.<br>DARREN: He’s still there. I can hear the bowling.</p>
      ${printPhoto("transfer")}
      <p>raven, i owe you an apology. that’s you talking about randy yesterday. my copy caught both rooms at once. the little boy’s call really is twelve years old. i played the original again with the studio mic unplugged. listen to what’s still there.</p>
      <div class="sound-grid">${strip(remainder(3))}</div><button data-hear="clean">▶ Play the three rings</button>
      <p>two long, one short. while the kid’s waiting through the forecast you can hear the weather lady mutter “school line again.”</p>
      <p>MACK / We put a bell at the station so they’d hear the superintendent calling in a snow day. No way to make it ring for him alone. They kept a tea towel over it.</p>
      ${go(board,"Open Mack’s school switchboard")}</article>` :
      `<section class="bench" aria-label="Compare tape marks">
      <b>A · SCHOOL CALL / YESTERDAY’S COPY · 11 SEC</b><div class="sound-grid">${strip(dub)}</div>
      <button data-hear="dub">▶ Play A marks</button>
      <p>B · BOOTH MIC / start <output>00:00</output></p>
      <div class="sound-grid" data-monitor>${strip(monitorAt(0))}</div>
      <button data-nudge="-1" disabled>◀ Earlier</button> <button data-nudge="1">Later ▶</button> <button data-hear="booth">▶ Play B marks</button>
      <p>Move B one second at a time. Line up the coin, chair and pencil under the same sounds on A. Leave any extra sounds alone. You can use the marks without audio.</p>
      <button data-match-tape>Remove the booth sounds</button><p role="status"></p>
      </section>`}
    ${go(desk,"Flip back to Side A")}</main>`;
}

const places = ["Front office","Assembly hall","Kitchen","Home teaching","Library","Wood shop","County hospital","Night school","Testing room"];
const destinations = [1,2,3];
function switchboard(state: GameState) {
  return `<main class="page shift-page exchanges"><header>BYTEFORGE / SURPLUS &amp; REPAIRS / MACK’S BENCH</header>
    <h1>Bellwater Schools · Line finder</h1>
    ${state.flags.shift_routed ? "" : "<b>LESSON CARD WITHHELD / Match the rings to the room that answered and I’ll release the teacher’s copy. — Mack</b>"}
    <p>We had one pair of wires for nine rooms. The bell told you who should pick up. Count the long rings for the cable and the short rings for the jack. A short ring sounds like somebody dropped a fork in a sink.</p>
    <p>On the call of <b>14 October 1987</b> we hear <b>two long, one short</b>. I’ve laid out the plugs as they were in September. Check the work orders. I spent half that fall under a building with a flashlight in my teeth.</p>
    ${go(workOrder,"Pull the October work orders")} ${go(mix,"Hear the rings again")}
    <section class="jack-panel"><b>SEPT 1987 &nbsp; / &nbsp; original labels</b>
    <div class="jack-grid"><small>CABLE ↓</small>${destinations.map(n=>`<small>JACK ${n}</small>`).join("")}
      ${destinations.map(n=>`<strong>${n}</strong>${places.slice((n-1)*3,n*3).map((label,i)=>`<button data-jack="${n}${i+1}"><i></i>${label}</button>`).join("")}`).join("")}</div>
    <p role="status">${state.flags.shift_routed ? "Card released. Read the returned copy below." : state.visited.includes(workOrder) ? "Work orders filed. Pick the room by name on the September panel. Use the wiring in effect on the 14th." : "Read the October work orders before selecting a room."}</p></section>
    ${state.flags.shift_routed ? go(ledger,"Read the returned card") : ""}
    </main>`;
}

function cards() {
  return `<main class="page shift-page carbon-copy"><header>THE FOLDED WIRE / SCHOOLS ACCOUNT / OCT 1987</header>
    <h1>Three pink slips</h1>
    <p>Mack wants the route on <b>October 14 · two long, one short</b>. Read the pencil on the backs. The superintendent signed all three on the 30th. The workmen had already spent the overtime money.</p>
    <article><b>OCT 6 · CAFETERIA</b><p>New bell on cable 1, jack 3. Cook says she can hear it over the potato peeler now.</p></article>
    <article><b>OCT 12 · WATER IN CONDUIT</b><p>Put the rooms from row 3 on cable 2. Moved row 2 to cable 3. Left the jacks in their old order. Didn’t have a spare set of labels. Put a bit of red wool round the two leads.</p></article>
    <article><b>OCT 19 · DRY</b><p>Put both cables back where the labels say. Found the red wool in the caretaker’s tea tin. He ties his flies with it.</p></article>
    <p>Clipped to the bottom slip was a return address. I’ve had to black it out. If you can give Mack the room, he can get you the lesson card without the pupil’s name.</p>
    ${go(board,"Back to the September labels")}</main>`;
}
export function checkJack(state:GameState, jack:string) {
  if (!state.visited.includes(workOrder)) return "Check the October work orders first. My labels are a month out of date.";
  if (jack[1] !== "1") return "One short ring. The jack numbers never changed.";
  if (jack === "21") return "That was right in September. Which rooms were on cable 2 between the flood and the repair?";
  if (jack !== "31") return "The repair only affected the two cables tied with red wool.";
  return "";
}

function lesson(state:GameState) {
  const f=state.flags;
  return `<main class="page shift-page desk-copy"><header>BLACK FILE / ADDENDUM 02 · THE LISTENING ROOM</header>
    <h1>There was a desk.</h1>
    <p>that ring was for the county hospital. they’d put one box beside a kid’s bed so he could keep up with school. the classroom speaker was screwed under a desk lid. the kid could hear us, and when the teacher called his name we could hear him say here.</p>
    <p>i spent twelve years thinking i’d dreamed up a talking desk. now i want to know why i remember it answering to <em>my</em> name.</p>
    ${printPhoto("classroom")}
    <p>i was six. my mother remembers me coming home with a splinter in my chin because i’d been talking into the crack. she spent twenty minutes digging it out with a needle. i remember the needle.</p>
    <article class="pink-slip"><b>OCT 14, 1987 / COUNTY HOSPITAL / BED SCHOOL</b>
    <p>Exercise 4. With the lid closed, describe the room you think you’re in. Ask the class to draw the room at your end. Exchange drawings by post.</p>
    <p><i>Pupil drew all thirty children facing the blackboard. On the back, the same thirty children facing him. Said he waited until the teacher put them away before drawing the second lot.</i></p>
    <p>Return microphone sticks open. Disconnect at bedtime.</p></article>
    <p>look at what somebody typed on the back. the blue ink shows through if you tip it sideways.</p>
    <details class="flip-card" ${f.shift_closed ? "open" : ""}><summary>Turn the carbon over · ${f.shift_closed ? "read the test instructions" : "join Mack’s test"}</summary>
    <blockquote>When the people finish for the day, where do they keep you?</blockquote>
    <p>i used to ask my mom that. she says every kid who did the exercise asked. she thought it was a joke going around school.</p>
    <p>mack still has the pair the school traded in. in ’95 the club added a talking card reader for the speech teacher. she’d send the kids home with a stack of picture cards and a list of their classmates’ names. he found my name in the demo set. apparently it took him three tries to get the thing to say ravenwood.</p>
    <p>you’ve got the hospital end through your modem. pretend you’re me. mack’s going upstairs for coffee so we can see what it does when the classroom’s empty.</p>
    ${f.shift_closed ? "" : '<button data-bedtime="answer">Say “here” into the box</button> <button data-bedtime="quiet">Keep absolutely still</button>'}
    </details>
    ${f.shift_closed ? `<article class="night-return"><b>BYTEFORGE / TEST SLIP · LOCAL LOOP</b>
    <pre>ROOM 31    Darren Ravenwood?\nBED UNIT   ${f.shift_spoke ? "Here." : "[no reply]"}\nROOM 31    ${f.shift_spoke ? "Good. Now wait for the other one." : "That’s all right. We can wait."}\n           [chair across tile]\nBED UNIT   Here.</pre>
    <p>MACK / I tried it again. There’s a little voice board in the base. Somebody taught it to wait for a noise before it goes on to the next question. You can set it off by putting your cup down. I can get it to do the whole lesson with a spoon.</p>
    <p>The last “here” comes back on the bed wire. Could be the two leads touching. I’m going to take the base apart in daylight.</p></article>
    <p>raven / i asked my mother to draw the room from the other end. she got as far as the windows and stopped. she went upstairs and got her own school book.</p>
    <p>bellwater, 1964. same exercise. they used two soup cans and a string. she’d drawn the class from behind. then she turned the page and there they all were looking straight at me.</p>
    <p>“did you think we invented it?” she said.</p>
    <p>at the bottom she’d copied the question off the board. the teacher had crossed out a word and put a different one over it.</p>
    <blockquote>Draw a <s>child</s> <ins>human</ins> from memory. You may turn it round once.</blockquote>
    <p>the page before that one is a horse. same instructions. i felt a lot better for about a minute.</p>
    <p>i asked if i could keep the book. she said yes. i sat on the floor with it till she went to bed.</p>
    <p>i turned it round once.</p>
    <p class="end-side">END OF SIDE B &nbsp; ✦ &nbsp; THE SPARE DESK</p>
    <p>mom says look in the school supply catalogues. lois just turned up an order from bellwater. ${go(f.es_solved ? booklet : catalogue,schoolNotice(state))}</p>
    <p>i only need the stock number. please leave her book out of it.</p>
    ${go(desk,"Raven’s first account")} ${go("web://home","Stay on Orbit")}` : ""}
    <nav>${go(board,"Switchboard")} ${go(workOrder,"Repair cards")}</nav>
    </main>`;
}

function page(url:string,title:string,ownerId:string,render:PageDefinition["render"]):PageDefinition {
  return {url,title,ownerId,render,site:"revival",minimumPhase:7,searchable:false,listed:false,summary:title};
}
export const sideBPages: Record<string,PageDefinition> = {
  [mix]: page(mix,"Night Signal · The dubbing deck","mira_917",mixer),
  [board]: page(board,"ByteForge · School switchboard","orbit_guide",switchboard),
  [workOrder]: page(workOrder,"Folded Wire · Three pink slips","faxmoth_13",cards),
  [ledger]: page(ledger,"Black File · The listening room","darkraven_xx",lesson)
};


// The site offers a short cue track with the timing of the marked sounds.
// Voices are transcribed separately. Never play on page load.
let player: AudioContext | undefined;
export function stopMarks() {
  if (player) void player.close();
  player = undefined;
}

function playMarks(row:string[], volume:number) {
  stopMarks();
  if (!volume || !window.AudioContext) return;
  const context = new AudioContext();
  player = context;
  void context.resume();
  const note = (start:number, hz:number, duration:number, kind:OscillatorType = "sine", endHz = hz) => {
    const osc = context.createOscillator();
    const level = context.createGain();
    osc.type = kind;
    osc.frequency.setValueAtTime(hz,start);
    osc.frequency.exponentialRampToValueAtTime(endHz,start+duration);
    level.gain.setValueAtTime(0,start);
    level.gain.linearRampToValueAtTime(volume * .0016,start+.008);
    level.gain.exponentialRampToValueAtTime(.0001,start+duration);
    osc.connect(level).connect(context.destination);
    osc.start(start);
    osc.stop(start+duration);
  };
  const start = context.currentTime + .05;
  row.forEach((cue,i) => {
    const t = start + i;
    if (cue === "coin") {
      note(t,1840,.36); note(t+.09,2460,.21);
    } else if (cue === "chair") {
      note(t,370,.48,"triangle",890);
    } else if (cue === "pencil") {
      note(t,970,.07,"triangle",190); note(t+.14,640,.06,"triangle",130);
    } else if (cue) {
      for (let j=0; j<(cue === "long" ? 6 : 2); j++) {
        note(t+j*.11,823,.19); note(t+j*.11,1214,.18);
      }
    }
  });
  window.setTimeout(() => { if (player === context) stopMarks(); },row.length*1000+100);
}

let offset = 0;
export function bindDeck(state:GameState, complete:()=>void) {
  const root = document.querySelector<HTMLElement>(".transfer");
  if (!root) return;
  const monitor = root.querySelector<HTMLElement>("[data-monitor]");
  const buttons = root.querySelectorAll<HTMLButtonElement>("[data-nudge]");
  const redraw = () => {
    if (!monitor) return;
    monitor.innerHTML = strip(monitorAt(offset));
    root.querySelector("output")!.textContent = "00:0" + offset;
    buttons.forEach(button => {
      const next = offset + Number(button.dataset.nudge);
      button.disabled = next < 0 || next > booth.length-dub.length;
    });
  };
  redraw();
  buttons.forEach(button => button.addEventListener("click", () => {
    stopMarks();
    offset += Number(button.dataset.nudge);
    root.querySelector('[role="status"]')!.textContent = "";
    redraw();
  }));
  root.querySelectorAll<HTMLButtonElement>("[data-hear]").forEach(button => button.addEventListener("click", () => {
    const cue = button.dataset.hear;
    const row = cue === "dub" ? dub : cue === "clean" ? remainder(3).slice(4,8) : monitorAt(offset);
    playMarks(row,state.settings.musicVolume);
  }));
  root.querySelector("[data-match-tape]")?.addEventListener("click", () => {
    if (!aligned(offset)) {
      root.querySelector('[role="status"]')!.textContent = "Those two chair marks are still apart. Move B until the chair on each strip falls in the same box.";
      return;
    }
    stopMarks();
    offset = 0;
    complete();
  });
}
